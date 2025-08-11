'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from '@clerk/nextjs';

const APP_ROUTES = ['/dashboard', '/crm', '/rates', '/deals', '/admin', '/settings'];

export default function AppNavbar() {
  const pathname = usePathname();
  const isAppRoute = APP_ROUTES.some((route) => pathname.startsWith(route));

  if (isAppRoute) {
    return (
      <header className="bg-gray-100 border-b px-6 py-4 flex justify-between items-center">
        {/* Left side: Logo + New Deal */}
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="text-lg font-bold">
            TrueMargin
          </Link>
          <Link href="/deals/new">
            <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-md transition">
              + New Deal
            </button>
          </Link>
        </div>

        {/* Right side: Nav links + user */}
        <nav className="flex items-center space-x-6">
          <Link href="/dashboard" className="text-gray-700 hover:text-black">Dashboard</Link>
          <Link href="/crm" className="text-gray-700 hover:text-black">CRM</Link>
          <Link href="/rates" className="text-gray-700 hover:text-black">Rate Sheets</Link>
          <Link href="/admin" className="text-gray-700 hover:text-black">Admin</Link>
          <Link href="/settings" className="text-gray-700 hover:text-black">Settings</Link>
          <SignedIn>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
        </nav>
      </header>
    );
  }

  // Public site navbar
  return (
    <header className="bg-white border-b px-6 py-4 flex justify-between items-center">
      <Link href="/" className="text-xl font-bold">
        TrueMargin
      </Link>
      <nav className="flex space-x-4 items-center">
        <Link href="/about" className="text-gray-700 hover:text-black">About</Link>
        <Link href="/pricing" className="text-gray-700 hover:text-black">Pricing</Link>
        <Link href="/contact" className="text-gray-700 hover:text-black">Contact</Link>
        <SignedOut>
          <SignInButton mode="modal">
            <button className="text-blue-600 hover:underline">Sign In</button>
          </SignInButton>
        </SignedOut>
        <SignedIn>
          <UserButton afterSignOutUrl="/" />
        </SignedIn>
      </nav>
    </header>
  );
}
