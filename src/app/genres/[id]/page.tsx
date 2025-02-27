"use client";
import Navbar from "@/components/Navbar/Navbar";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { fetchGamesgenre } from "@/utils/api/gamegenres";
import TopGenresgame from "@/components/game/TopGenresgame";

export default function Gamesgenre() {
  const [games, setGames] = useState([]); // เก็บข้อมูลเกมทั้งหมด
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
          const uniqueGames = Array.from(new Set(newGames.map(game => game.id)))
            .map(id => newGames.find(game => game.id === id));
          return uniqueGames;
        });
      } catch (error) {
        console.error("Error fetching games:", error);
      } finally {
        setLoading(false);
      }
    };

    if (selectedGenre) loadGames();
  }, [selectedGenre, page]);

  // ดึง 5 เกมแรกเป็นเกมแนะนำ
  const topRecommendedGames = games.slice(0, 5);

  // กรองเกมตามคำค้นหา
  const filteredGames = games.filter(game =>
    game.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading && games.length === 0) return <p className="text-center">Loading...</p>;

  return (
    <div>
      {/* Navbar */}
      <Navbar />

      <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold text-center mb-6">
          Popular {selectedGenre.toUpperCase()} Games
        </h1>

        {/* **เพิ่ม Top Recommended Games ด้านบน** */}
        {topRecommendedGames.length > 0 && (
          <TopGenresgame games={topRecommendedGames} />
        )}

        {/* Search Bar */}
        <div className="mb-6 flex justify-center">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search games by name"
            className="p-2 border border-gray-300 rounded-lg w-1/2"
          />
        </div>

        {/* Vertical List of Games */}
        <div>
          {filteredGames.length > 0 ? (
            filteredGames.map((game) => (
              <div key={game.id} className="bg-white shadow-xl rounded-lg overflow-hidden mb-6 flex items-center">
                <Link href={`/game/${game.id}`} className="flex w-full">
                  {/* Game Image on Left */}
                  <div className="flex-shrink-0 w-32 h-32">
                    <img
                      src={game.background_image || "/default-image.jpg"}
                      alt={game.name}
                      className="w-full h-full object-cover rounded-l-lg"
                    />
                  </div>

                  {/* Game Details on Right */}
                  <div className="p-4 flex-grow">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{game.name}</h3>
                    <p className="text-md text-gray-700 mt-2">
                      ⭐ Rating: {game.rating ? game.rating.toFixed(1) : "N/A"} / 5
                    </p>

                    {/* Game Genre */}
                    {game.genres && game.genres.length > 0 && (
                      <div className="text-sm text-gray-600 mt-2">
                        <strong>Genres: </strong>
                        {game.genres.map((genre, index) => (
                          <span key={genre.id}>
                            {genre.name}
                            {index < game.genres.length - 1 && ", "}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Game Description */}
                    {game.description && (
                      <p className="text-gray-600 mt-3">{game.description}</p>
                    )}

                    {/* Game Release Date */}
                    {game.released && (
                      <p className="text-sm text-gray-500 mt-3">
                        <strong>Release Date: </strong>
                        {new Date(game.released).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                </Link>
              </div>
            ))
          ) : (
            <p className="text-center text-lg text-gray-600">No games found</p>
          )}
        </div>

        {/* Load More Button */}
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
