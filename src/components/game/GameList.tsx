"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { fetchGames, fetchGenres } from "@/utils/api/index";
import LoadingSkeleton from "@/components/layout/LoadingSkeleton";

export default function GameList() {
  const [games, setGames] = useState<any[]>([]);
  const [genres, setGenres] = useState<any[]>([]);
  const [searchInput, setSearchInput] = useState<string>("");
  const [search, setSearch] = useState<string>("");
  const [selectedGenre, setSelectedGenre] = useState<string>("");
  const [page, setPage] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(true);
  const [hasMore, setHasMore] = useState<boolean>(true);

  const pageSize = 20;

  useEffect(() => {
    const loadGames = async () => {
      setLoading(true);
      try {
        const newGames = await fetchGames(page, pageSize);
        if (newGames.length < pageSize) setHasMore(false);

        setGames((prevGames) => {
          const allGames = [...prevGames, ...newGames];
          return Array.from(new Set(allGames.map((game) => game.id))).map((id) =>
            allGames.find((game) => game.id === id)
          );
        });
      } catch (error) {
        console.error("Error fetching games:", error);
      }
      setLoading(false);
    };

    loadGames();
  }, [page]);

  useEffect(() => {
    const loadGenres = async () => {
      try {
        const genreData = await fetchGenres();
        setGenres(genreData);
      } catch (error) {
        console.error("Error fetching genres:", error);
      }
    };

    loadGenres();
  }, []);

  return loading ? (
    <LoadingSkeleton />
  ) : (
    <GameListContent 
      games={games} 
      genres={genres} 
      hasMore={hasMore} 
      setPage={setPage}
      searchInput={searchInput}
      setSearchInput={setSearchInput}
      search={search}
      setSearch={setSearch}
      selectedGenre={selectedGenre}
      setSelectedGenre={setSelectedGenre}
    />
  );
}

function GameListContent({ 
  games, 
  genres, 
  hasMore, 
  setPage,
  searchInput,
  setSearchInput,
  search,
  setSearch,
  selectedGenre,
  setSelectedGenre
}: { 
  games: any[]; 
  genres: any[]; 
  hasMore: boolean; 
  setPage: (value: any) => void;
  searchInput: string;
  setSearchInput: (value: string) => void;
  search: string;
  setSearch: (value: string) => void;
  selectedGenre: string;
  setSelectedGenre: (value: string) => void;
}) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const filteredGames = games.filter((game) => {
    const matchesSearch = game.name.toLowerCase().includes(search.toLowerCase());
    const matchesGenre = selectedGenre
      ? game.genres?.some((genre: any) => genre.name.toLowerCase() === selectedGenre.toLowerCase())
      : true;
    return matchesSearch && matchesGenre;
  });

  const handleGenreSelect = (genreName: string) => {
    setSelectedGenre(genreName);
    setIsDropdownOpen(false);
  };

  return (
    <div className="container mx-auto p-6 bg-gray-100 rounded-lg shadow-md">
      <h1 className="text-3xl font-bold text-center mb-4">List of all games</h1>

      <div className="max-w-3xl mx-auto flex space-x-4 mb-6">
        {/* Search Form - แยกออกมาจาก dropdown */}
        <div className="flex-grow">
          <form onSubmit={(e) => {
            e.preventDefault();
            setSearch(searchInput);
          }}>
            <div className="flex space-x-4">
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="block w-full p-4 text-sm border border-gray-300 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-500"
                placeholder="Search games..."
              />
              
              <button
                type="submit"
                className="text-white bg-gray-900 hover:bg-gray-700 font-medium rounded-lg text-sm px-4 py-2"
              >
                Search
              </button>
            </div>
          </form>
        </div>

        {/* Genre Dropdown - แยกออกมาจาก form */}
        <div className="relative">
          <button
            id="dropdownHoverButton"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium rounded-lg text-sm px-4 py-2 h-full inline-flex items-center"
            type="button"
          >
            {selectedGenre || 'All Genres'} 
            <svg className="w-2.5 h-2.5 ms-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 4 4 4-4" />
            </svg>
          </button>

          {/* Dropdown Menu */}
          <div
            id="dropdownHover"
            className={`${isDropdownOpen ? 'block' : 'hidden'} absolute z-10 bg-white divide-y divide-gray-100 rounded-lg shadow-md w-44`}
          >
            <ul className="py-2 text-sm text-gray-700" aria-labelledby="dropdownHoverButton">
              <li>
                <button
                  onClick={() => handleGenreSelect("")}
                  className="block px-4 py-2 hover:bg-gray-100 w-full text-left"
                  type="button"
                >
                  All Genres
                </button>
              </li>
              {genres.length > 0 ? (
                genres.map((genre) => (
                  <li key={genre.id}>
                    <button
                      onClick={() => handleGenreSelect(genre.name)}
                      className="block px-4 py-2 hover:bg-gray-100 w-full text-left"
                      type="button"
                    >
                      {genre.name}
                    </button>
                  </li>
                ))
              ) : (
                <li>
                  <button disabled className="block px-4 py-2 w-full text-left text-gray-400 cursor-not-allowed">
                    Loading Genres...
                  </button>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-6">
        {filteredGames.length > 0 ? (
          filteredGames.map((game) => (
            <div key={game.id} className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:scale-105">
              <Link href={`/game/${game.id}`}>
                <div className="relative">
                  <img
                    src={game.background_image || "/default-image.jpg"}
                    alt={game.name}
                    className="w-full h-48 object-cover rounded-t-lg transition duration-300 hover:brightness-75"
                  />
                </div>
                <h3 className="text-center font-bold mt-2 text-gray-900">{game.name}</h3>
              </Link>
            </div>
          ))
        ) : (
          <p className="col-span-4 text-center text-gray-500">No games found</p>
        )}
      </div>

      {hasMore && (
        <div className="flex justify-center mt-6">
          <button
            onClick={() => setPage((prev: number) => prev + 1)}
            className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700"
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
}