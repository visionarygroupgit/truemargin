// app/dashboard/client-layout.tsx
'use client';

import AppNavbar from '../components/AppNavbar';

export default function DashboardClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AppNavbar />
      <main className="p-6">{children}</main>
    </>
  );
}
