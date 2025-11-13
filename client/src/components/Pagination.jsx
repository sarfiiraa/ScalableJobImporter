import React from 'react'

export default function Pagination({ page, setPage, total, limit }) {
    const pages = Math.max(1, Math.ceil(total / limit));
  return (
    <div className="flex items-center justify-between">
    <div className="text-sm text-gray-600">Showing page {page} of {pages}</div>
    <div className="flex gap-2">
        <button onClick={() => setPage(p => Math.max(1, p-1))} className="px-3 py-1 border rounded">Prev</button>
        <button onClick={() => setPage(p => Math.min(pages, p+1))} className="px-3 py-1 border rounded">Next</button>
    </div>
    </div>
  )
}
