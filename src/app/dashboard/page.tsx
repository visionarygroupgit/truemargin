'use client';

import { useUser, RedirectToSignIn } from '@clerk/nextjs';

export default function DashboardPage() {
  const { isSignedIn, isLoaded } = useUser();

  if (!isLoaded) return null;
  if (!isSignedIn) return <RedirectToSignIn />;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Welcome to your dashboard</h1>
    </div>
  );
}
