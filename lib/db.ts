import { PrismaClient, Status } from '@prisma/client';

export const prisma = new PrismaClient();

export function todayYmd(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth()+1).padStart(2,'0');
  const d = String(now.getDate()).padStart(2,'0');
  return `${y}-${m}-${d}`;
}

export function isWeekend(d = new Date()) {
  const day = d.getDay();
  return day === 0 || day === 6;
}

export { Status };
