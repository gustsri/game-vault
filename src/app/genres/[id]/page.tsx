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
      <div className="container mx-auto p-6">
        {/* Top section: Genre title, Recommended games, and Search */}
        <div className="mb-12">
          <h1 className="text-3xl font-bold text-center mb-6">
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
              className="p-2 border border-gray-300 rounded-lg w-1/2"
            />
          </div>
        </div>

        {/* Bottom section: Filtered games list and Load More button */}
        <div className="max-w-screen-lg mx-auto mb-12">
          {filteredGames.length > 0 ? (
            filteredGames.map((game) => (
              <Link key={game.id} href={`/game/${game.id}`} passHref>
                <div className="bg-gray-100 shadow-md rounded-lg overflow-hidden mb-4 flex items-center p-4 hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer relative">
                  <div className="w-32 h-32 flex-shrink-0">
                    <img
                      src={game.background_image || "/default-image.jpg"}
                      alt={game.name}
                      className="w-full h-full object-cover rounded-md"
                    />
                  </div>
                  <div className="ml-4 flex-grow flex flex-col">
                    {/* Game name at the top, aligned to the left */}
                    <h3 className="text-lg font-semibold text-gray-900 mt-0 mb-2">
                      {game.name}
                    </h3>

                    {/* Flex container for rating, genres, and released */}
                    <div className="flex justify-between items-center mt-2">
                      {/* Rating: Left aligned */}
                      <div className="text-sm text-gray-700">
                      <RatingStars rating={game.rating} showRatingText />
                      </div>

                      {/* Genres: Center aligned */}
                      {game.genres?.length > 0 && (
                        <div className="text-sm text-gray-600 text-center">
                          Genres: {game.genres.map(genre => genre.name).join(", ")}
                        </div>
                      )}

                      {/* Released: Right aligned */}
                      {game.released && (
                        <div className="text-sm text-gray-500 text-right">
                          Released {new Date(game.released).toLocaleDateString('en-GB', {
                            day: '2-digit', month: 'short', year: 'numeric'
                          })}
                        </div>
                      )}
                    </div>

                                        <div className="mt-4">
                      {/* Display only the first 200 characters of the description */}
                      <p className="text-sm text-gray-600">
                        {game.description ? game.description.substring(0, 200) : "No description available"}
                        {/* Add 'More details' link if the description is longer than 200 characters */}
                        {game.description && game.description.length > 200 && (
                          <span>
                            <Link href={`/game/${game.id}`} className="text-blue-500 ml-1">
                              More details
                            </Link>
                          </span>
                        )}
                      </p>
                    </div>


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
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Load More
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
