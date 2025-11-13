import React from 'react'

export default function Controls({ onRefresh, filters, setFilters }) {
  return (
    <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
      <div className="flex gap-2">
        <input value={filters.q} onChange={e => setFilters(f => ({...f, q: e.target.value}))}
        placeholder="Search by fileName, sourceUrl, company..." className="px-3 py-2 border rounded w-72" />
        <select value={filters.status} onChange={e => setFilters(f => ({...f, status: e.target.value}))} className="px-3 py-2 border rounded">
          <option value="all">All</option>
          <option value="failed">Failed &gt; 0</option>
          <option value="new">New &gt; 0</option>
        </select>
      </div>
      <div className="flex gap-2">
        <button onClick={onRefresh} className="bg-indigo-600 text-white px-3 py-2 rounded">Refresh</button>
      </div>
    </div>
  )
}
