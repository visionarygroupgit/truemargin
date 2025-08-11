'use client';
import { SignUp } from '@clerk/nextjs';

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-bold">Create Your Account</h1>
        <p className="text-gray-600 mt-2">Sign up to see pricing and start your subscription.</p>
      </div>
      {/* <SignUp redirectUrl="/pricing" /> */}
    </div>
  );
}
