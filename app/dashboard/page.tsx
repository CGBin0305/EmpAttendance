'use client';
import { useEffect, useMemo, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import 'chart.js/auto';

export default function DashboardPage() {
  const [month, setMonth] = useState<string>('');
  const [data, setData] = useState<any>(null);

  const now = useMemo(() => {
    const d = new Date(); const y = d.getFullYear(); const m = String(d.getMonth()+1).padStart(2,'0');
    return `${y}-${m}`;
  }, []);

  useEffect(() => { if (!month) setMonth(now); }, [now, month]);

  useEffect(() => {
    if (!month) return;
    fetch(`/api/summary?month=${month}`).then(r=>r.json()).then(setData);
  }, [month]);

  const chart = useMemo(() => {
    if (!data?.summary) return null;
    const labels = data.summary.map((r:any)=>r.emp);
    const present = data.summary.map((r:any)=>r.Present);
    const absent = data.summary.map((r:any)=>r.Absent);
    const remote = data.summary.map((r:any)=>r.Remote);
    const leave = data.summary.map((r:any)=>r.Leave);
    return {
      labels,
      datasets: [
        { label:'Present', data:present, backgroundColor:'#22c55e' },
        { label:'Remote', data:remote, backgroundColor:'#3b82f6' },
        { label:'Leave', data:leave, backgroundColor:'#f59e0b' },
        { label:'Absent', data:absent, backgroundColor:'#ef4444' },
      ]
    };
  }, [data]);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Attendance Dashboard</h1>
      <div>
        <label className="mr-2">Month</label>
        <input type="month" value={month} onChange={e=>setMonth(e.target.value)} className="border px-3 py-2"/>
      </div>
      {chart ? (
        <div className="bg-white p-4 rounded border">
          <Bar data={chart} options={{ responsive:true, plugins:{ legend:{ position:'bottom' }}, scales:{ x:{ stacked:true }, y:{ stacked:true }}}}/>
          {data?.totals && (
            <div className="mt-3 text-sm">
              Tổng: Present {data.totals.Present} • Remote {data.totals.Remote} • Leave {data.totals.Leave} • Absent {data.totals.Absent}
            </div>
          )}
        </div>
      ) : <div>Loading…</div>}
    </div>
  );
}
