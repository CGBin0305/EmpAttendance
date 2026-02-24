# Attendance App (Next.js + PostgreSQL)

Features
- Attendance form: Emp, Status, Date
- Monthly dashboard (stacked chart)
- PostgreSQL via Prisma (Employee, AttendanceRecord)
- Daily prefill at 10:00 GMT+7 (skip weekends) via cron (/api/prefill)

Setup
1) Provision PostgreSQL (Supabase/Neon/Railway)
2) Copy .env.example to .env.local and fill DATABASE_URL, TIMEZONE, CRON_SECRET
3) Install deps: `npm i` (or `pnpm i`)
4) Migrate: `npm run prisma:migrate`
5) Seed employees: `npm run seed`
6) Dev: `npm run dev`

API
- GET /api/employees → { employees, statuses }
- POST /api/employees { name }
- GET /api/attendance → last 1000 rows
- POST /api/attendance { emp, status, date? }
- GET /api/summary?month=YYYY-MM → { summary:[{emp,Present,Absent,Remote,Leave}], totals }
- POST /api/prefill (Authorization: Bearer CRON_SECRET)

Deploy (Vercel)
- Add env: DATABASE_URL, TIMEZONE, CRON_SECRET
- Add scheduled call at 03:00 UTC to POST /api/prefill with header Authorization: Bearer $CRON_SECRET
