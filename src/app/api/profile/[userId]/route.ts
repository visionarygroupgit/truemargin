// src/app/api/profile/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@clerk/nextjs";

export async function POST(req: Request) {
  try {
    const { userId } = auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { fullName, institution, email } = await req.json();

    const existing = await prisma.userProfile.findUnique({
      where: { clerkId: userId },
    });

    if (existing) {
      return NextResponse.json({ message: "Profile already exists" }, { status: 200 });
    }

    const profile = await prisma.userProfile.create({
      data: {
        clerkId: userId,
        fullName,
        institution,
        email,
      },
    });

    return NextResponse.json(profile, { status: 201 });
  } catch (error) {
    console.error("Profile creation error:", error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
