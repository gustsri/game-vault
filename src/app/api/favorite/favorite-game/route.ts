// src/app/api/favorite/favorite-game/route.ts

import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { fetchGameDetails } from "@/utils/api/index"; // ✅ Import fetchGameDetails

export async function POST(req: Request) { // ✅ POST for adding favorite
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
        return new NextResponse("Unauthorized", { status: 401 });
    }

    const userId = session.user.id;
    const { gameId } = await req.json();

    if (!gameId) {
        return NextResponse.json({ message: "Missing gameId" }, { status: 400 });
    }

    try {
        // Check if already favorited to avoid duplicates (optional, but good practice)
        const existingFavorite = await prisma.favoriteGame.findUnique({
            where: {
                userId_externalGameId: { // Assuming unique index on userId + externalGameId
                    userId: userId,
                    externalGameId: parseInt(gameId), // Assuming externalGameId is Int in DB
                },
            },
        });

        if (existingFavorite) {
            return NextResponse.json({ message: "Game already in favorites" }, { status: 400 }); // Or just succeed silently
        }


        const gameDetails = await fetchGameDetails(gameId); // ⚠️ Assuming fetchGameDetails function exists and works
        const fetchedGameName = gameDetails?.name || "Unknown Game Name"; // Get game name from API response, or default

        const favoriteGame = await prisma.favoriteGame.create({
            data: {
                userId: userId,
                externalGameId: parseInt(gameId),
                gameName: fetchedGameName, // ✅ Use fetched game name here (not placeholder)
            },
        });

        return NextResponse.json({ message: "Game added to favorites", favoriteGame }, { status: 201 });

    } catch (error) {
        console.error("Error adding to favorites:", error);
        return NextResponse.json({ message: "Error adding to favorites" }, { status: 500 });
    } finally {
        await prisma.$disconnect();
    }
}


export async function DELETE(req: Request) { // ✅ DELETE for removing favorite
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
        return new NextResponse("Unauthorized", { status: 401 });
    }

    const userId = session.user.id;
    const { gameId } = await req.json();

    if (!gameId) {
        return NextResponse.json({ message: "Missing gameId" }, { status: 400 });
    }


    try {
        const favoriteGame = await prisma.favoriteGame.delete({
            where: {
                userId_externalGameId: { // Assuming unique index on userId + externalGameId
                    userId: userId,
                    externalGameId: parseInt(gameId), // Assuming externalGameId is Int in DB
                },
            },
        });

        return NextResponse.json({ message: "Game removed from favorites", favoriteGame }, { status: 200 });

    } catch (error) {
        console.error("Error removing from favorites:", error);
        return NextResponse.json({ message: "Error removing from favorites" }, { status: 500 });
    } finally {
        await prisma.$disconnect();
    }
}