"use client";
import Navbar from "@/components/Navbar/Navbar";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { fetchGamesgenre } from "@/utils/api/gamegenres";
import TopGenresgame from "@/components/game/TopGenresgame";
import LoadingAnimation from '@/components/LoadingAnimation';
import RatingStars from "@/components/game/RatingStars";

export default function Gamesgenre() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const { id } = useParams();
  const selectedGenre = id || "action";

  useEffect(() => {
    const loadGames = async () => {
      setLoading(true);
      try {
        const { results } = await fetchGamesgenre(selectedGenre.toLowerCase(), page);
        if (results.length === 0) setHasMore(false);

        setGames((prevGames) => {
          const newGames = [...prevGames, ...results];
          return Array.from(new Map(newGames.map(game => [game.id, game])).values());
        });
      } catch (error) {
        console.error("Error fetching games:", error);
      } finally {
        setLoading(false);
      }
    };

    if (selectedGenre) loadGames();
  }, [selectedGenre, page]);

  const topRecommendedGames = games.slice(0, 5);
  const filteredGames = games.filter(game =>
    game.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading && games.length === 0) return <div className="text-center"><LoadingAnimation /></div>;

  return (
    <div>
      <Navbar />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Top section */}
        <div className="mb-10">
          <h1 className="text-2xl sm:text-3xl font-bold text-center mb-6">
            Popular {selectedGenre.toUpperCase()} Games
          </h1>

          {topRecommendedGames.length > 0 && (
            <TopGenresgame games={topRecommendedGames} />
          )}

          <div className="mb-6 flex justify-center">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search games by name"
              className="w-full sm:w-2/3 md:w-1/2 p-2 border border-gray-300 rounded-lg"
            />
          </div>
        </div>

        {/* Game List */}
        <div className="max-w-6xl mx-auto mb-12">
          {filteredGames.length > 0 ? (
            filteredGames.map((game) => (
              <Link key={game.id} href={`/game/${game.id}`} className="block">
                <div className="bg-gray-100 shadow-md rounded-lg overflow-hidden mb-6 flex flex-col md:flex-row items-center p-4 hover:shadow-lg hover:scale-[1.01] transition-all duration-300 cursor-pointer">
                  <div className="w-full md:w-32 h-48 md:h-32 flex-shrink-0 mb-4 md:mb-0">
                    <img
                      src={game.background_image || "/default-image.jpg"}
                      alt={game.name}
                      className="w-full h-full object-cover rounded-md"
                    />
                  </div>

                  <div className="md:ml-4 w-full">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 text-center md:text-left">
                      {game.name}
                    </h3>

                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 text-sm text-gray-700 mb-2">
                      <div className="text-center sm:text-left">
                        <RatingStars rating={game.rating} showRatingText />
                      </div>

                      {game.genres?.length > 0 && (
                        <div className="text-center sm:text-left text-gray-600">
                          Genres: {game.genres.map(genre => genre.name).join(", ")}
                        </div>
                      )}

                      {game.released && (
                        <div className="text-center sm:text-right text-gray-500">
                          Released {new Date(game.released).toLocaleDateString('en-GB', {
                            day: '2-digit', month: 'short', year: 'numeric'
                          })}
                        </div>
                      )}
                    </div>

                    <p className="text-sm text-gray-600 text-justify">
                      {game.description ? game.description.substring(0, 200) : "No description available"}
                      {game.description && game.description.length > 200 && (
                        <span className="text-blue-500 ml-1">More details</span>
                      )}
                    </p>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <p className="text-center text-lg text-gray-600">No games found</p>
          )}
        </div>

        {hasMore && (
          <div className="flex justify-center mt-6">
            <button
              onClick={() => setPage((prevPage) => prevPage + 1)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Load More
            </button>
          </div>
        )}
      </div>
    </div>
  );
}