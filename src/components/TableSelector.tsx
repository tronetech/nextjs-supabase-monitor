'use client'

import { useState } from 'react'

interface TableSelectorProps {
  onTableSelect: (tableName: string) => void
  selectedTable: string | null
}

// Tables from your database schema
const AVAILABLE_TABLES = [
  'Boosts',
  'Chains', 
  'Customers',
  'CustomerWallets',
  'Dexes',
  'EventLogs',
  'Logs',
  'Packages',
  'Referrals',
  'Rents'
]

export default function TableSelector({ onTableSelect, selectedTable }: TableSelectorProps) {
  return (
    <div className="mb-6">
      <label htmlFor="table-select" className="block text-sm font-medium text-gray-700 mb-2">
        Select Table to Monitor
      </label>
      <select
        id="table-select"
        value={selectedTable || ''}
        onChange={(e) => onTableSelect(e.target.value)}
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      >
        <option value="">Choose a table...</option>
        {AVAILABLE_TABLES.map((table) => (
          <option key={table} value={table}>
            {table}
          </option>
        ))}
      </select>
    </div>
  )
} 