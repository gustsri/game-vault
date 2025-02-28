// src/app/api/account/favorite-games/route.ts

import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET() {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
        return new NextResponse("Unauthorized", { status: 401 });
    }

    const userId = session.user.id;

    try {
        const favoriteGames = await prisma.favoriteGame.findMany({
            where: { userId: userId },
            select: {
                externalGameId: true, // ✅ ดึง externalGameId
                gameName: true,       // ✅ ดึง gameName
            },
        });

        return NextResponse.json(favoriteGames, { status: 200 });

    } catch (error) {
        console.error("Error fetching favorite games:", error);
        return NextResponse.json({ message: "Error fetching favorite games" }, { status: 500 });
    } finally {
        await prisma.$disconnect();
    }
}