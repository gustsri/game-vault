// src/app/api/account/get/route.ts

import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET() { //  Export named function GET for GET requests
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    return new NextResponse("Unauthorized", { status: 401 }); 
  }

  const userId = session.user.id;

  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      //  Select fields you want to return to frontend (optional, for security/performance)
      select: {
        id: true,
        name: true,
        username: true,
        email: true,
        profileImage: true,
        bio: true,
        socialLinks: true,
        createdAt: true,
        updatedAt: true,
       
      },
    });

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    return NextResponse.json(user, { status: 200 }); 
  } catch (error) {
    console.error("Error fetching account details:", error);
    return NextResponse.json({ message: "Error fetching account details" }, { status: 500 }); //  Handle errors and return 500
  } finally {
    await prisma.$disconnect(); 
  }
}