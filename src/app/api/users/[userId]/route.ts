// src\app\api\users\[userId]\route.ts
import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(req: NextRequest, { params }: { params: { userId: string } }) {
  const { userId } = params;

  if (!userId) {
    return NextResponse.json({ error: "Missing userId" }, { status: 400 });
  }

  try {
    const userProfile = await prisma.user.findUnique({
      where: { id: userId },
      select: { // ✅ เลือก fields ที่ต้องการ return (profile info)
        id: true,
        name: true,
        username: true,
        profileImage: true,
        bio: true,
        socialLinks: true,
        favoriteGames: true, // หรือจะ fetch ชื่อเกมจาก gameIds อีกทีก็ได้
      },
    });

    if (!userProfile) {
      return NextResponse.json({ error: "User profile not found" }, { status: 404 });
    }

    return NextResponse.json(userProfile);
  } catch (error) {
    console.error("Error fetching user profile:", error);
    return NextResponse.json({ error: "Error fetching user profile" }, { status: 500 });
  }
}