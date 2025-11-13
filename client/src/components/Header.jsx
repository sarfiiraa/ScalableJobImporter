import React from 'react'

export default function Header({onRefresh}) {
  return (
    <header className="fixed top-0 left-0 w-full bg-gradient-to-r from-indigo-600 to-indigo-400 text-white p-4 shadow-md z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-md bg-white/20 flex items-center justify-center font-bold">JI</div>
          <div>
            <h1 className="text-lg font-semibold">Job Importer — Admin</h1>
            <p className="text-sm opacity-90">Import history & status dashboard</p>
          </div>
        </div>
        <div className="flex gap-3 items-center">
          <button onClick={onRefresh} className="bg-white/10 hover:bg-white/20 px-3 py-1 rounded">Refresh</button>
          <div className="text-sm opacity-90">Connected</div>
        </div>
      </div>
    </header>
  )
}
