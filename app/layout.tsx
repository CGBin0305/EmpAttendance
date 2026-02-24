import './globals.css';
import type { ReactNode } from 'react';

export const metadata = { title: 'Attendance', description: 'Attendance tracking app' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900">
        <div className="max-w-5xl mx-auto py-6">
          <nav className="mb-6 flex items-center gap-4">
            <a className="font-semibold" href="/attendance">Attendance</a>
            <a className="font-semibold" href="/dashboard">Dashboard</a>
          </nav>
          {children}
        </div>
      </body>
    </html>
  );
}
