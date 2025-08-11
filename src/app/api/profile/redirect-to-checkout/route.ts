import { auth } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-08-16',
});

export async function POST(req: Request) {
  const { userId } = auth();
  const { plan } = await req.json();

  if (!userId) return new NextResponse('Unauthorized', { status: 401 });

  const session = await stripe.checkout.sessions.create({
    mode: 'subscription',
    line_items: [
      {
        price: plan === 'team'
          ? process.env.STRIPE_TEAM_PRICE_ID
          : process.env.STRIPE_SOLO_PRICE_ID,
        quantity: 1,
      },
    ],
    metadata: { userId, plan },
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/profile-setup`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/pricing`,
  });

  return NextResponse.json({ url: session.url });
}
