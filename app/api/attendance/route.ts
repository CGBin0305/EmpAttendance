import { NextResponse } from 'next/server';
import { prisma, todayYmd, Status } from '@/lib/db';

export async function GET() {
  try {
    const rows = await prisma.attendanceRecord.findMany({
      include: { employee: true },
      orderBy: [{ date: 'desc' }, { createdAt: 'desc' }],
      take: 1000,
    });
    return NextResponse.json({ rows });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || 'error' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const { emp, status, date } = await req.json();
    if (!emp || !status) return NextResponse.json({ error: 'emp/status required' }, { status: 400 });
    const d = new Date(date || todayYmd());
    const empRow = await prisma.employee.upsert({ where: { name: emp }, update: { active: true }, create: { name: emp } });
    const rec = await prisma.attendanceRecord.create({
      data: {
        employeeId: empRow.id,
        status: status as Status,
        date: new Date(d.getFullYear(), d.getMonth(), d.getDate()),
      }
    });
    return NextResponse.json({ ok: true, record: rec });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || 'error' }, { status: 500 });
  }
}
