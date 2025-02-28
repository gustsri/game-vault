// src/app/api/users/[userId]/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { fetchGameDetails } from "@/utils/api/index"; // ✅ Import fetchGameDetails

export async function GET(
  req: Request,
  { params }: { params: { userId: string } }
) {
  const userId = params.userId;

  if (!userId) {
    return NextResponse.json({ message: "Missing userId" }, { status: 400 });
  }

  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        username: true,
        name: true,
        bio: true,
        profileImage: true,
        socialLinks: true,
        favoriteGames: { // ✅ Include favoriteGames relation
          select: {
            externalGameId: true,
            gameName: true,
          },
        },
      },
    });

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    // Fetch background images for favorite games from RAWG API
    const favoriteGamesWithImages = await Promise.all(
      user.favoriteGames.map(async (favGame) => {
        try {
          const gameDetails = await fetchGameDetails(favGame.externalGameId.toString()); // ✅ Fetch game details from RAWG API
          return {
            ...favGame,
            backgroundImage: gameDetails?.background_image || null, // ✅ Add backgroundImage from API response
          };
        } catch (error) {
          console.error(`Error fetching details for game ID ${favGame.externalGameId}:`, error);
          return {
            ...favGame,
            backgroundImage: null, // Set backgroundImage to null if fetch fails
          };
        }
      })
    );

    const profileData = {
      ...user,
      favoriteGames: favoriteGamesWithImages, // ✅ Replace favoriteGames with data including images
    };


    return NextResponse.json(profileData, { status: 200 });

  } catch (error) {
    console.error("Error fetching user profile:", error);
    return NextResponse.json(
      { message: "Error fetching user profile" },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}