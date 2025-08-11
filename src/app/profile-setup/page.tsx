'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ProfileSetupPage() {
  const [name, setName] = useState('');
  const [institution, setInstitution] = useState('');
  const router = useRouter();

  const handleSubmit = async () => {
    await fetch('/api/save-profile', {
      method: 'POST',
      body: JSON.stringify({ name, institution }),
    });

    router.push('/dashboard');
  };

  return (
    <div className="max-w-md mx-auto">
      <h1>Set up your profile</h1>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Full name" />
      <input value={institution} onChange={e => setInstitution(e.target.value)} placeholder="Institution" />
      <button onClick={handleSubmit}>Continue</button>
    </div>
  );
}
