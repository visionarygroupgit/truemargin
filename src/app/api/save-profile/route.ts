import { auth } from '@clerk/nextjs/server';
import prisma from '@/lib/prisma';

export async function POST(req: Request) {
  const { userId } = auth();
  const { name, institution } = await req.json();

  if (!userId) return new Response('Unauthorized', { status: 401 });

  await prisma.user.update({
    where: { clerkId: userId },
    data: { name, institution, setupComplete: true },
  });

  return new Response('OK');
}
