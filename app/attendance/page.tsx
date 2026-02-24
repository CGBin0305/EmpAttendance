'use client';
import { useEffect, useState } from 'react';

export default function AttendancePage() {
  const [employees, setEmployees] = useState<string[]>([]);
  const [statuses] = useState<string[]>(['Present','Absent','Remote','Leave']);
  const [emp, setEmp] = useState('');
  const [status, setStatus] = useState('');
  const [date, setDate] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);
  const [ok, setOk] = useState<string>('');

  useEffect(() => {
    fetch('/api/employees').then(r=>r.json()).then(d=>{
      setEmployees(d.employees || []);
    });
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth()+1).padStart(2,'0');
    const dd = String(now.getDate()).padStart(2,'0');
    setDate(`${y}-${m}-${dd}`);
  }, []);

  async function submit() {
    if (!emp || !status) return;
    setSubmitting(true);
    const res = await fetch('/api/attendance', {
      method: 'POST',
      headers: { 'content-type':'application/json' },
      body: JSON.stringify({ emp, status, date }),
    });
    setSubmitting(false);
    if (res.ok) { setOk('Saved'); } else { setOk('Error'); }
  }

  return (
    <div className="p-6 max-w-xl bg-white rounded border">
      <h1 className="text-2xl font-semibold mb-4">Attendance</h1>
      <div className="space-y-4">
        <div>
          <label className="block text-sm mb-1">Emp</label>
          <select className="border px-3 py-2 w-full" value={emp} onChange={e=>setEmp(e.target.value)}>
            <option value="">-- chọn --</option>
            {employees.map(e => <option key={e} value={e}>{e}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm mb-1">Status</label>
          <select className="border px-3 py-2 w-full" value={status} onChange={e=>setStatus(e.target.value)}>
            <option value="">-- chọn --</option>
            {statuses.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm mb-1">Date</label>
          <input type="date" className="border px-3 py-2 w-full" value={date} onChange={e=>setDate(e.target.value)} />
        </div>
        <button disabled={submitting || !emp || !status}
                className="bg-black text-white px-4 py-2 rounded disabled:opacity-50"
                onClick={submit}>
          {submitting ? 'Saving...' : 'Save'}
        </button>
        {ok && <div className="text-sm">{ok}</div>}
      </div>
    </div>
  );
}
