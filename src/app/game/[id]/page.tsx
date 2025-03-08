"use client";

import { useState, useEffect, useCallback } from "react";
import { fetchGameDetails } from "@/utils/api/index";
import Navbar from "@/components/Navbar/Navbar";
import { useParams } from "next/navigation";
import CommentSection from "@/components/Comment/CommentSection";
import GameTrailers from "@/components/GameDetails/GameTrailers";
import GameStores from "@/components/GameDetails/GameStores";
import GameAdditions from "@/components/GameDetails/GameAdditions";
import { format } from 'date-fns';
import { enUS } from 'date-fns/locale';
import { useSession } from "next-auth/react";
// ✅ Import React Icons
import { AiOutlineHeart, AiFillHeart } from 'react-icons/ai'; // ✅ Import Star Icons
import LoadingAnimation from '@/components/LoadingAnimation'; // 📌 Import LoadingAnimation 
import RatingStars from "@/components/game/RatingStars";


export default function GameDetailPage() {
  const [game, setGame] = useState<any>(null); // 📌 Define type for game state
  const { id } = useParams() as { id: string };
  const [isExpanded, setIsExpanded] = useState(false);
  const [showAllTags, setShowAllTags] = useState(false);
  const truncatedDescription = game?.description_raw?.slice(0, 300) || "";
  const { data: session } = useSession();
  const [isFavorite, setIsFavorite] = useState(false);

  const [isLoading, setIsLoading] = useState(true); // ✅ เพิ่ม isLoading state, เริ่มต้น true

  const fetchData = useCallback(async () => {
    if (!id) return;
    try {
      const gameResponse = await fetchGameDetails(id);
      setGame(gameResponse);
      setTimeout(() => {
        setIsLoading(false);
      }, 1500);

    } catch (error) {
      console.error("Error fetching game details:", error);
      setIsLoading(false); // ✅ Set isLoading เป็น false หลัง error
    }
  }, [id]);

  const handleFavoriteToggle = async () => {
    if (!session?.user) {
      alert("You must be logged in to favorite games.");
      return;
    }

    const method = isFavorite ? "DELETE" : "POST";

    try {
      const res = await fetch('/api/favorite/favorite-game', {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ gameId: id }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData?.message || `Failed to toggle favorite: ${res.status}`);
      }

      setIsFavorite(!isFavorite);

    } catch (error: any) {
      console.error("Error toggling favorite:", error.message);
      alert(`Error toggling favorite: ${error.message}`);
    }
  };


  useEffect(() => {
    const fetchFavoriteStatus = async () => {
      if (session?.user) {
        try {
          const res = await fetch(`/api/favorite/favorite-status?gameId=${id}`);
          if (!res.ok) {
            throw new Error(`Failed to fetch favorite status: ${res.status}`);
          }
          const data = await res.json();
          setIsFavorite(data.isFavorite || false);
        } catch (error) {
          console.error("Error fetching favorite status:", error);
          setIsFavorite(false);
        }
      } else {
        setIsFavorite(false);
      }
    };

    fetchData();
    fetchFavoriteStatus();
  }, [fetchData, session, id]);

  if (isLoading) { // ✅ เพิ่มเงื่อนไข isLoading
    return <LoadingAnimation />; // 📌 Use LoadingAnimation component
  }

  if (!game) {
    return <p className="text-center text-gray-500">Error: Game details not found.</p>; // ✅ เปลี่ยน Error 
  }

  const pcPlatform = game?.platforms?.find((p) => p.platform.id === 4);
  const requirements = pcPlatform?.requirements;

  return (
    <main className="bg-white text-black min-h-screen">
      <Navbar />
      <div className="w-full px-6">
        <br></br><br></br>

        {/* Main Grid Container */}
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-6 gap-6">

          {/* Row 1: Trailer + Screenshots (Full width on small, 4 columns on medium+) | Game Image + Info (Full width on small, 2 columns on medium+) */}
          <div className="md:col-span-4">
            <GameTrailers gameId={id} />
          </div>

          <div className="md:col-span-2">
            <div className="flex md:block justify-between items-center mb-4 md:mb-0"> {/* Stack on small screens */}
              <img src={game.background_image} alt={game.name} className="w-full h-48 object-cover rounded-lg shadow-lg mb-4 md:mb-6" />

            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold my-4 md:my-6 flex items-center gap-2">
              {game.name}
              <button
                onClick={handleFavoriteToggle}
                aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                {isFavorite ? (
                  <AiFillHeart className="h-6 w-6 text-red-500 fill-current" />
                ) : (
                  <AiOutlineHeart className="h-6 w-6 text-gray-500 hover:text-red-300 transition-colors duration-200" />
                )}
              </button>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4"> {/* Stack genres and platforms on small */}
              <div>
                <h3 className="text-lg font-bold"> Ratings</h3>
                <div className="flex items-center space-x-1"> {/* ✅ Container สำหรับดาวและข้อความ */}
                  <RatingStars rating={game.rating} showRatingText />
                </div>

                <h3 className="text-lg font-bold mt-4"> Released</h3>
                <p>{format(new Date(game.released), 'dd MMM yyyy', { locale: enUS })}</p>

                <h3 className="text-lg font-bold mt-4"> Genres</h3>
                <p>{game.genres.map((genre) => genre.name).join(", ")}</p>
              </div>

              <div>
                <h3 className="text-lg font-bold"> Platforms</h3>
                <ul>{game.platforms.map((p) => <li key={p.platform.id}>{p.platform.name}</li>)}</ul>
              </div>
            </div>
          </div>


          {/* Row 2: ABOUT THIS GAME (Full width on small, 4 columns on medium+) | Tags (Full width on small, 2 columns on medium+) */}
          <div className="md:col-span-4 bg-white p-4 rounded-lg">
            <h3 className="text-lg font-bold">ABOUT THIS GAME</h3>
            <p>{isExpanded ? game.description_raw : truncatedDescription}</p>
            {game.description_raw.length > 300 && (
              <button onClick={() => setIsExpanded(!isExpanded)} className="text-blue-500">
                {isExpanded ? "Read less" : "Read more"}
              </button>
            )}
          </div>
          <div className="md:col-span-2 mt-6 md:mt-0"> {/* Add margin-top on small screens for spacing */}
            <h3 className="text-lg font-bold">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {(showAllTags ? game.tags : game.tags.slice(0, 4)).map((tag) => (
                <span key={tag.id} className="bg-gray-700 text-white px-3 py-1 rounded">{tag.name}</span>
              ))}
            </div>
            <button onClick={() => setShowAllTags(!showAllTags)} className="text-blue-500 mt-2">
              {showAllTags ? "Show less" : "Show more"}
            </button>
          </div>


          {/* Row 3: GameStores (Full width on small, 4 columns on medium+) | Empty (2 columns on medium+) */}
          <div className="md:col-span-4">
            <GameStores gameId={id} />
          </div>
          <div className="md:col-span-2"></div> {/* Empty column */}


          {/* Row 4: System Requirements (Full width on small, 3 columns on medium+) | Reddit (Full width on small, 3 columns on medium+) */}
          <div className="md:col-span-3">
            <h3 className="text-lg font-bold">System Requirements (PC)</h3>
            {requirements ? (
              <details>
                <summary className="text-blue-500 cursor-pointer">View Requirements</summary>
                {requirements.minimum && <p><strong>Min:</strong> {requirements.minimum}</p>}
                {requirements.recommended && <p><strong>Rec:</strong> {requirements.recommended}</p>}
              </details>
            ) : <p>No system requirements available</p>}
          </div>
          <div className="md:col-span-3">
            <h3 className="text-lg font-bold">Reddit</h3>
            {game.reddit_url && <a href={game.reddit_url} className="text-blue-500">Visit Reddit Community</a>}
          </div>


          {/* Row 5: GameAdditions (Full width on small, 6 columns on medium+) */}
          <div className="md:col-span-6">
            <GameAdditions />
          </div>


          {/* Row 6: Comment Section (Full width on small, 6 columns on medium+) */}
          <div className="md:col-span-6">
            <CommentSection gameId={id} />
          </div>

        </div>
      </div>
    </main>
  );
}