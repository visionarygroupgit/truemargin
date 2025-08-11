'use client';

import Link from 'next/link';

export default function Header() {
  return (
    <header className="w-full border-b border-gray-200 bg-white">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-lg font-bold text-black">
          TrueMargin
        </Link>
        <nav className="space-x-6 text-sm text-gray-700 font-medium">
          <Link href="/about">About</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/sign-in" className="text-blue-600 hover:underline">Sign In</Link>
        </nav>
      </div>
    </header>
  );
}
