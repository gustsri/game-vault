// src\app\api\account\update\route.ts
import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import bcrypt from "bcryptjs";

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const userEmail = session.user.email;
  if (!userEmail) {
    return new NextResponse("Unauthorized", { status: 401 });
  }
  const user = await prisma.user.findUnique({ where: { email: userEmail } });
  const userId = user?.id;
  const { name, username, email, password, profileImage, bio, socialLinks, favoriteGames } = await req.json(); // ✅ รับ fields ใหม่

  try {
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser && existingUser.id !== userId) {
      return NextResponse.json({ message: "Email already in use" }, { status: 400 });
    }

    const updatedData: any = { name, email, username }; // ✅ username included

    if (password) {
      const hashedPassword = await bcrypt.hash(password, 12);
      updatedData.password = hashedPassword;
    }

    // ✅ เพิ่ม fields ใหม่ใน updatedData
    if (profileImage) updatedData.profileImage = profileImage;
    if (bio) updatedData.bio = bio;
    if (socialLinks) updatedData.socialLinks = socialLinks;
    if (favoriteGames) updatedData.favoriteGames = {
      connect: favoriteGames.map((gameId: string) => ({ id: gameId })), // Connect to existing FavoriteGame records
    };


    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: updatedData,
    });

    return NextResponse.json({ message: "Account updated successfully", user: updatedUser });
  } catch (error) {
    console.error("Account update error:", error);
    return NextResponse.json({ message: "Error updating account" }, { status: 500 });
  }
}