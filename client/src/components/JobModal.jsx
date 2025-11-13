import React from 'react'

export default function JobModal({ open, onClose, log }) {
    if (!open || !log) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
    <div className="bg-white rounded-lg shadow-xl w-[90%] md:w-3/4 lg:w-2/3 max-h-[90vh] overflow-auto">
      <div className="p-4 border-b flex items-center justify-between">
        <h3 className="font-semibold">Import Details</h3>
        <button onClick={onClose} className="text-gray-600 hover:text-gray-900">Close</button>
      </div>
      <div className="p-4 space-y-3">
        <div className="grid grid-cols-2 gap-4">
          <div><div className="text-xs text-gray-500">Source URL</div><div className="break-words">{log.sourceUrl}</div></div>
          <div><div className="text-xs text-gray-500">File</div><div>{log.fileName}</div></div>
          <div><div className="text-xs text-gray-500">Total</div><div>{log.totalFetched}</div></div>
          <div><div className="text-xs text-gray-500">Imported</div><div>{log.totalImported}</div></div>
        </div>


        <div className="grid grid-cols-3 gap-4">
          <div className="p-3 bg-green-50 rounded">New<br/><span className="text-2xl font-semibold">{log.newJobs}</span></div>
          <div className="p-3 bg-blue-50 rounded">Updated<br/><span className="text-2xl font-semibold">{log.updatedJobs}</span></div>
          <div className="p-3 bg-red-50 rounded">Failed<br/><span className="text-2xl font-semibold">{log.failedJobs}</span></div>
        </div>


      <div>
      <div className="text-xs text-gray-500">Failed reasons (sample)</div>
      <div className="mt-2 max-h-44 overflow-auto bg-gray-50 p-3 rounded text-sm">
        {log.failedReasons && log.failedReasons.length ? (
          <ul className="list-disc pl-4">
            {log.failedReasons.slice(0, 50).map((r,i) => <li key={i} className="text-xs text-red-600">{r}</li>)}
          </ul>
        ) : (
          <div className="text-sm text-gray-500">No failures</div>
        )}
      </div>
    </div>


    <div className="pt-3 text-right">
      <button onClick={onClose} className="px-4 py-2 rounded bg-indigo-600 text-white">Close</button>
    </div>
  </div>
  </div>
  </div>
  )
}
