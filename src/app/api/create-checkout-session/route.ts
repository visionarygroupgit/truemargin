import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { auth } from '@clerk/nextjs/server';
import { prisma } from '@/lib/prisma';
import { clerkClient } from '@clerk/nextjs'; // Required to pull full user info

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-07-30.basil',
});

const PRICE_IDS = {
  solo: process.env.STRIPE_SOLO_PRICE_ID!,
  team: process.env.STRIPE_TEAM_PRICE_ID!,
  enterprise: process.env.STRIPE_ENTERPRISE_PRICE_ID!,
};

export async function POST(req: NextRequest) {
  const { userId } = auth();

  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { plan, quantity, email } = await req.json();

  if (!plan || !quantity || !email) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  const priceId = PRICE_IDS[plan as keyof typeof PRICE_IDS];
  if (!priceId) {
    return NextResponse.json({ error: 'Invalid plan type' }, { status: 400 });
  }

  try {
    // Create Stripe customer
    const customer = await stripe.customers.create({ email });

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      payment_method_types: ['card'],
      customer: customer.id,
      line_items: [
        {
          price: priceId,
          quantity,
        },
      ],
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/profile-setup?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/pricing`,
    });

    // 🔍 Check if user exists in DB
    const existingUser = await prisma.userProfile.findUnique({
      where: { clerkId: userId },
    });

    // 🧠 Get Clerk user info
    const clerkUser = await clerkClient.users.getUser(userId);
    const fullName = `${clerkUser.firstName || ''} ${clerkUser.lastName || ''}`.trim();

    if (!existingUser) {
      // ⬇️ Insert new user
      await prisma.userProfile.create({
        data: {
          clerkId: userId,
          email,
          fullName,
          institution: '', // Placeholder; user fills this out on profile setup
          plan,
          stripeCustomerId: customer.id,
          stripeSessionId: session.id,
          role: 'user',
          loanGoal: 0,
          depositGoal: 0,
        },
      });
    } else {
      // 🔁 Update existing user
      await prisma.userProfile.update({
        where: { clerkId: userId },
        data: {
          plan,
          stripeCustomerId: customer.id,
          stripeSessionId: session.id,
        },
      });
    }

    return NextResponse.json({ url: session.url });
  } catch (err: any) {
    console.error('[STRIPE_CHECKOUT_ERROR]', err.message || err);
    return NextResponse.json({ error: 'Stripe error' }, { status: 500 });
  }
}
