import React, { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import Header from './components/Header'
import Controls from './components/Controls';
import Row from './components/Row';
import JobModal from './components/JobModal';
import Pagination from './components/Pagination';
import './App.css'

function App() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(null);
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [total, setTotal] = useState(0);
  const [filters, setFilters] = useState({ q: '', status: 'all' });

  const API = axios.create({ baseURL: 'http://localhost:5000' });


  const load = async () => {
    setLoading(true);
    try {
      const res = await API.get('/api/imports/history', { params: { page, limit } });
      
      const data = res.data.data || res.data;
      setLogs(data);
      setTotal(res.data.total || data.length);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [page, limit]);

  const openLog = (l) => { setSelected(l); setOpen(true); };

  const filtered = useMemo(() => {
    const q = filters.q.toLowerCase().trim();
    return logs.filter(l => {
      if (filters.status === 'failed' && (!l.failedJobs || l.failedJobs === 0)) return false;
      if (filters.status === 'new' && (!l.newJobs || l.newJobs === 0)) return false;
      if (!q) return true;
      return (l.fileName || '').toLowerCase().includes(q) || (l.sourceUrl || '').toLowerCase().includes(q);
    });
  }, [logs, filters]);

  return (
    <div className="w-full h-full bg-gray-50 text-gray-800 pt-10">
      <Header onRefresh={load}/>
      <main className="max-w-6xl mx-auto p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Import History</h2>
          <div className="text-sm text-gray-600">Total records: {total}</div>
        </div>


        <div className="bg-white p-4 rounded shadow">
          <Controls onRefresh={load} filters={filters} setFilters={setFilters} />


          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left">
              <thead className="text-xs text-gray-500 uppercase">
                <tr>
                  <th className="px-4 py-2">Source</th>
                  <th className="px-4 py-2">Total</th>
                  <th className="px-4 py-2">New</th>
                  <th className="px-4 py-2">Updated</th>
                  <th className="px-4 py-2">Failed</th>
                  <th className="px-4 py-2">Time</th>
                  <th className="px-4 py-2"></th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                <tr><td colSpan={7} className="p-8 text-center">Loading...</td></tr>
                ) : (
                filtered.map((l,i) => <Row key={i} log={l} onOpen={openLog} />)
                )}
              </tbody>
            </table>
          </div>


          <div className="mt-4 flex items-center justify-between">
            <Pagination page={page} setPage={setPage} total={total} limit={limit} />
              <div className="text-sm text-gray-500">Batch size: {limit}</div>
          </div>
        </div>
      </main>


      <JobModal open={open} onClose={() => setOpen(false)} log={selected} />
    </div>
  )
}

export default App
