'use client';

import Header from '../components/Header';
import Footer from '../components/Footer';
import { useRouter } from 'next/navigation';
import { useUser } from '@clerk/nextjs';
import { useEffect, useState } from 'react';

export default function PricingPage() {
  const { isSignedIn, user, isLoaded } = useUser();
  const router = useRouter();

  const [selectedPlan, setSelectedPlan] = useState<'solo' | 'team' | 'enterprise' | null>(null);
  const [quantity, setQuantity] = useState<number>(2);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      router.push('/signup');
    }
  }, [isLoaded, isSignedIn, router]);

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = parseInt(e.target.value) || 0;

    if (selectedPlan === 'team') {
      value = Math.max(2, Math.min(24, value));
    } else if (selectedPlan === 'enterprise') {
      value = Math.max(25, value);
    }

    setQuantity(value);
  };

  const handlePlanSelect = (plan: 'solo' | 'team' | 'enterprise') => {
    setSelectedPlan(plan);

    if (plan === 'team') {
      setQuantity(2);
    } else if (plan === 'enterprise') {
      setQuantity(25);
    } else {
      setQuantity(1);
    }
  };

  const handleCheckout = async () => {
    if (!selectedPlan) return alert('Please select a plan.');
    if (!user) return alert('User not signed in');

    setIsLoading(true);

    const res = await fetch('/api/create-checkout-session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        plan: selectedPlan,
        quantity,
        email: user.primaryEmailAddress?.emailAddress,
        userId: user.id,
      }),
    });

    const data = await res.json();

    if (data?.url) {
      window.location.href = data.url;
    } else {
      alert('Failed to create Stripe session');
    }

    setIsLoading(false);
  };

  return (
    <>
      <Header />
      <div className="max-w-3xl mx-auto py-12 px-6">
        <h1 className="text-3xl font-bold mb-6 text-center">Choose a Plan</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {['solo', 'team', 'enterprise'].map((plan) => (
            <div
              key={plan}
              onClick={() => handlePlanSelect(plan as 'solo' | 'team' | 'enterprise')}
              className={`border rounded-lg p-6 cursor-pointer transition ${
                selectedPlan === plan ? 'border-blue-600 bg-blue-50' : 'border-gray-300'
              }`}
            >
              <h2 className="text-xl font-semibold capitalize">{plan}</h2>
              <p className="mt-2 text-sm text-gray-600">
                {plan === 'solo' && '1 user — $99/month'}
                {plan === 'team' && '2–24 users — $89/seat/month'}
                {plan === 'enterprise' && '25+ users — $79/seat/month'}
              </p>

              {(plan === 'team' || plan === 'enterprise') && selectedPlan === plan && (
                <div className="mt-4">
                  <label className="block text-sm font-medium mb-1">Number of seats:</label>
                  <input
                    type="number"
                    min={plan === 'team' ? 2 : 25}
                    max={plan === 'team' ? 24 : undefined}
                    value={quantity}
                    onChange={handleQuantityChange}
                    className="border px-4 py-2 rounded-md w-full"
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        <button
          onClick={handleCheckout}
          disabled={isLoading || !selectedPlan}
          className="mt-8 w-full bg-blue-600 text-white py-3 rounded-md font-semibold hover:bg-blue-700 disabled:opacity-50"
        >
          {isLoading ? 'Processing...' : 'Continue'}
        </button>
      </div>
      <Footer />
    </>
  );
}
