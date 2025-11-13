import React from 'react'
import fmt from './fmt'

export default function Row({ log, onOpen }) {
  return (
    <tr className="hover:bg-gray-50">
      <td className="px-4 py-3 max-w-xs truncate">
        <div className="font-medium">{log.fileName}</div>
        <div className="text-xs text-gray-500 truncate">{log.sourceUrl}</div>
      </td>
      <td className="px-4 py-3 text-center">{log.totalFetched}</td>
      <td className="px-4 py-3 text-center text-emerald-600 font-semibold">{log.newJobs}</td>
      <td className="px-4 py-3 text-center text-sky-600">{log.updatedJobs}</td>
      <td className={`px-4 py-3 text-center ${log.failedJobs ? 'text-red-600 font-semibold' : 'text-gray-500'}`}>{log.failedJobs}</td>
      <td className="px-4 py-3 text-sm text-gray-600">{fmt(log.timestamp)}</td>
      <td className="px-4 py-3 text-right">
        <button onClick={() => onOpen(log)} className="px-3 py-1 rounded bg-white border shadow-sm text-sm">Details</button>
      </td>
    </tr>
  )
}
