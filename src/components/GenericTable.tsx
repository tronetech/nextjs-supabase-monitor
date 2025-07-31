'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Database } from '@/types/story'

interface GenericTableProps {
  tableName: string
}

type TableRow = Record<string, unknown>

export default function GenericTable({ tableName }: GenericTableProps) {
  const [data, setData] = useState<TableRow[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!tableName) return
    fetchTableData()
    
    // Set up real-time subscription
    const channel = supabase
      .channel(`${tableName}_changes`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: tableName
        },
        (payload) => {
          console.log('Change received!', payload)
          fetchTableData() // Refresh data when changes occur
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [tableName])

  const fetchTableData = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from(tableName as keyof Database['public']['Tables'])
        .select('*')
        .order('created_at', { ascending: false })

      if (error) {
        throw error
      }

      setData(data || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
        <p className="text-red-800">Error: {error}</p>
      </div>
    )
  }

  if (data.length === 0) {
    return (
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
        <p className="text-gray-600">No data found in the {tableName} table.</p>
      </div>
    )
  }

  // Get all unique keys from the data
  const allKeys = new Set<string>()
  data.forEach(row => {
    Object.keys(row).forEach(key => allKeys.add(key))
  })
  const columns = Array.from(allKeys)

  return (
    <div className="overflow-x-auto">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-800">
          {tableName} Table ({data.length} rows)
        </h3>
      </div>
      <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-sm">
        <thead className="bg-gray-50">
          <tr>
            {columns.map((column) => (
              <th
                key={column}
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200"
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {data.map((row, index) => (
            <tr key={(row.id as string | number) || index} className="hover:bg-gray-50">
              {columns.map((column) => (
                <td
                  key={column}
                  className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                >
                  {(() => {
                    const value = row[column]
                    if (value === null || value === undefined) {
                      return <span className="text-gray-400">null</span>
                    }
                    if (typeof value === 'object') {
                      return (
                        <pre className="text-xs bg-gray-100 p-1 rounded">
                          {JSON.stringify(value, null, 2)}
                        </pre>
                      )
                    }
                    if (typeof value === 'boolean') {
                      return (
                        <span className={`px-2 py-1 text-xs rounded ${
                          value ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {value ? 'true' : 'false'}
                        </span>
                      )
                    }
                    return String(value)
                  })()}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
} 