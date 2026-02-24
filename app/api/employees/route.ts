import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET() {
  const emps = await prisma.employee.findMany({ where: { active: true }, orderBy: { name: 'asc' } });
  return NextResponse.json({ employees: emps.map(e=>e.name), statuses: ['Present','Absent','Remote','Leave'] });
}

export async function POST(req: Request) {
  const { name } = await req.json();
  if (!name) return NextResponse.json({ error: 'name required' }, { status: 400 });
  const emp = await prisma.employee.upsert({ where: { name }, update: { active: true }, create: { name } });
  return NextResponse.json({ ok: true, employee: emp });
}
