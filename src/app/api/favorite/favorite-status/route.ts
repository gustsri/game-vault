// src/app/api/favorite/favorite-status/route.ts

import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET(req: Request) { // ✅ GET for checking favorite status
    const session = await getServerSession(authOptions);
    const searchParams = req.nextUrl.searchParams;
    const gameId = searchParams.get('gameId');
    const userId = session?.user?.id;


    if (!gameId) {
        return NextResponse.json({ message: "Missing gameId" }, { status: 400 });
    }

    if (!userId) {
        return NextResponse.json({ isFavorite: false }, { status: 200 }); // Not logged in, default not favorite
    }


    try {
        const favoriteGame = await prisma.favoriteGame.findUnique({
            where: {
                userId_externalGameId: { // Assuming unique index on userId + externalGameId
                    userId: userId,
                    externalGameId: parseInt(gameId), // Assuming externalGameId is Int in DB
                },
            },
        });

        return NextResponse.json({ isFavorite: !!favoriteGame }, { status: 200 }); // Return boolean isFavorite status

    } catch (error) {
        console.error("Error checking favorite status:", String(error));
        return NextResponse.json({ message: "Error checking favorite status", isFavorite: false }, { status: 500 }); // Default to not favorite on error
    } finally {
        await prisma.$disconnect();
    }
}