'use client'

import { useState } from 'react'
import TableSelector from '@/components/TableSelector'
import GenericTable from '@/components/GenericTable'

export default function Home() {
  const [selectedTable, setSelectedTable] = useState<string | null>(null)

  const handleTableSelect = (tableName: string) => {
    setSelectedTable(tableName || null)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Supabase Database Monitor
          </h1>
          <p className="text-lg text-gray-600">
            Monitor your Supabase database content in real-time
          </p>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <TableSelector 
              onTableSelect={handleTableSelect}
              selectedTable={selectedTable}
            />
          </div>
          
          {selectedTable && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <GenericTable tableName={selectedTable} />
            </div>
          )}

          {!selectedTable && (
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <p className="text-gray-600">
                Select a table from the dropdown above to view its content.
              </p>
            </div>
          )}
        </div>

        <div className="mt-12 text-center text-sm text-gray-500">
          <p>
            This application monitors all tables in your Supabase database.
            <br />
            Make sure your environment variables are set up properly.
          </p>
        </div>
      </div>
    </div>
  )
}
