import { NextResponse } from 'next/server';
import { prisma, Status } from '@/lib/db';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const month = searchParams.get('month'); // yyyy-mm
    if (!month) return NextResponse.json({ error: 'month required' }, { status: 400 });
    const start = new Date(`${month}-01T00:00:00`);
    const end = new Date(start);
    end.setMonth(end.getMonth() + 1);

    const recs = await prisma.attendanceRecord.findMany({
      where: { date: { gte: start, lt: end } },
      include: { employee: true },
    });

    const map = new Map<string, { Present: number; Absent: number; Remote: number; Leave: number }>();
    for (const r of recs) {
      const key = r.employee.name;
      if (!map.has(key)) map.set(key, { Present:0, Absent:0, Remote:0, Leave:0 });
      const obj = map.get(key)!;
      if (r.status in obj) (obj as any)[r.status] += 1;
    }
    const employees = Array.from(map.keys()).sort((a,b)=>a.localeCompare(b));
    const summary = employees.map(emp => ({ emp, ...map.get(emp)! }));
    const totals = summary.reduce((acc, r) => { acc.Present+=r.Present; acc.Absent+=r.Absent; acc.Remote+=r.Remote; acc.Leave+=r.Leave; return acc; }, { Present:0, Absent:0, Remote:0, Leave:0 });
    return NextResponse.json({ summary, totals });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || 'error' }, { status: 500 });
  }
}
