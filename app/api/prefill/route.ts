import { NextResponse } from 'next/server';
import { prisma, isWeekend, todayYmd, Status } from '@/lib/db';

export async function POST(req: Request) {
  try {
    const auth = req.headers.get('authorization') || '';
    const token = auth.replace(/^Bearer\s+/i, '');
    if (token !== process.env.CRON_SECRET) {
      return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
    }
    if (isWeekend()) return NextResponse.json({ added: 0, skipped: 'weekend' });

    const employees = await prisma.employee.findMany({ where: { active: true } });
    if (!employees.length) return NextResponse.json({ added: 0, skipped: 'no-employees' });

    const t = todayYmd();
    const start = new Date(`${t}T00:00:00`);
    const end = new Date(`${t}T23:59:59.999`);
    const todays = await prisma.attendanceRecord.findMany({ where: { date: { gte: start, lte: end } } });
    const has = new Set(todays.map(r => r.employeeId));

    const toCreate = employees.filter(e => !has.has(e.id)).map(e => ({ employeeId: e.id, status: 'Present' as Status, date: start }));
    // Default prefill status có thể để "" (null) nếu muốn, nhưng Prisma enum cần giá trị → dùng Present mặc định, bạn có thể đổi Absent/Remote tùy quy trình.

    if (toCreate.length) await prisma.attendanceRecord.createMany({ data: toCreate });
    return NextResponse.json({ added: toCreate.length });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || 'error' }, { status: 500 });
  }
}
