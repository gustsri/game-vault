// "use client";
// import Navbar from "@/components/Navbar/Navbar";
// import { useEffect, useState } from "react";
// import { useParams } from "next/navigation";
// import Link from "next/link";
// import { fetchGamesgenre } from "@/utils/api/gamegenres";
// import TopGenresgame from "@/components/game/TopGenresgame";

// export default function Gamesgenre() {
//   const [games, setGames] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [page, setPage] = useState(1);
//   const [hasMore, setHasMore] = useState(true);
//   const [searchQuery, setSearchQuery] = useState("");
//   const { id } = useParams();
//   const selectedGenre = id || "action";

//   useEffect(() => {
//     const loadGames = async () => {
//       setLoading(true);
//       try {
//         const { results } = await fetchGamesgenre(selectedGenre.toLowerCase(), page);
//         if (results.length === 0) setHasMore(false);

//         setGames((prevGames) => {
//           const newGames = [...prevGames, ...results];
//           const uniqueGames = Array.from(new Set(newGames.map(game => game.id)))
//             .map(id => newGames.find(game => game.id === id));
//           return uniqueGames;
//         });
//       } catch (error) {
//         console.error("Error fetching games:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (selectedGenre) loadGames();
//   }, [selectedGenre, page]);

//   const topRecommendedGames = games.slice(0, 5);
//   const filteredGames = games.filter(game =>
//     game.name.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   if (loading && games.length === 0) return <p className="text-center">Loading...</p>;

//   return (
//     <div>
//       <Navbar />
//       <div className="container mx-auto p-6">
//         <h1 className="text-3xl font-bold text-center mb-6">
//           Popular {selectedGenre.toUpperCase()} Games
//         </h1>

//         {topRecommendedGames.length > 0 && (
//           <TopGenresgame games={topRecommendedGames} />
//         )}

//         <div className="mb-6 flex justify-center">
//           <input
//             type="text"
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             placeholder="Search games by name"
//             className="p-2 border border-gray-300 rounded-lg w-1/2"
//           />
//         </div>

//         <div>
//           {filteredGames.length > 0 ? (
//             filteredGames.map((game) => (
//               <div key={game.id} className="bg-gray-100 shadow-md rounded-lg overflow-hidden mb-4 flex items-center p-4">
//                 <div className="w-24 h-24 flex-shrink-0">
//                   <img
//                     src={game.background_image || "/default-image.jpg"}
//                     alt={game.name}
//                     className="w-full h-full object-cover rounded-md"
//                   />
//                 </div>
//                 <div className="ml-4 flex-grow">
//                   <h3 className="text-lg font-semibold text-gray-900">{game.name}</h3>
//                   <p className="text-sm text-gray-700">⭐ Rating: {game.rating ? game.rating.toFixed(2) : "N/A"}</p>
//                   {game.genres && game.genres.length > 0 && (
//                     <p className="text-sm text-gray-600">Genres: {game.genres.map(genre => genre.name).join(", ")}</p>
//                   )}
//                 </div>
//                 <div className="text-sm text-gray-500 ml-auto">
//                   {game.released && <p>Released {new Date(game.released).toLocaleDateString('en-GB', {
//                     day: '2-digit', month: 'short', year: 'numeric'
//                   })}</p>}
//                 </div>
//               </div>
//             ))
//           ) : (
//             <p className="text-center text-lg text-gray-600">No games found</p>
//           )}
//         </div>

//         {hasMore && (
//           <div className="flex justify-center mt-6">
//             <button
//               onClick={() => setPage((prevPage) => prevPage + 1)}
//               className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//             >
//               Load More
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

"use client";
import Navbar from "@/components/Navbar/Navbar";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { fetchGamesgenre } from "@/utils/api/gamegenres";
import TopGenresgame from "@/components/game/TopGenresgame";
import LoadingAnimation from '@/components/LoadingAnimation';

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

  const topRecommendedGames = games.slice(0, 5);
  const filteredGames = games.filter(game =>
    game.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading && games.length === 0) return <div className="text-center"><LoadingAnimation /></div>;

  return (
    <div>
      <Navbar />
      <div className="container mx-auto p-6">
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

        <div>
          {filteredGames.length > 0 ? (
            filteredGames.map((game) => (
              <Link key={game.id} href={`/game/${game.id}`} passHref>
                <div
                  className="bg-gray-100 shadow-md rounded-lg overflow-hidden mb-4 flex items-center p-4 hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer"
                >
                  <div className="w-32 h-32 flex-shrink-0">
                    <img
                      src={game.background_image || "/default-image.jpg"}
                      alt={game.name}
                      className="w-full h-full object-cover rounded-md"
                    />
                  </div>
                  <div className="ml-4 flex-grow">
                    <h3 className="text-lg font-semibold text-gray-900">{game.name}</h3>
                    <div className="max-w-screen-lg mx-auto">
                      {filteredGames.length > 0 ? (
                        filteredGames.map((game) => (
                          <Link key={game.id} href={`/game/${game.id}`} passHref>
                            <div
                              className="bg-gray-100 shadow-md rounded-lg overflow-hidden mb-4 flex items-center p-4 hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer"
                            >
                              <div className="w-32 h-32 flex-shrink-0">
                                <img
                                  src={game.background_image || "/default-image.jpg"}
                                  alt={game.name}
                                  className="w-full h-full object-cover rounded-md"
                                />
                              </div>
                              <div className="ml-4 flex-grow">
                                <h3 className="text-lg font-semibold text-gray-900">{game.name}</h3>

                                {/* Rating */}
                                <p className="text-sm text-gray-700">⭐ Rating: {game.rating ? game.rating.toFixed(2) : "N/A"}</p>

                                {/* Genres */}
                                {game.genres && game.genres.length > 0 && (
                                  <p className="text-sm text-gray-600">Genres: {game.genres.map(genre => genre.name).join(", ")}</p>
                                )}

                                {/* Released Date */}
                                {game.released && (
                                  <p className="text-sm text-gray-500 mt-2">
                                    Released {new Date(game.released).toLocaleDateString('en-GB', {
                                      day: '2-digit', month: 'short', year: 'numeric'
                                    })}
                                  </p>
                                )}

                                {/* Description */}
                                {game.description && (
                                  <p className="text-sm text-gray-600 mt-2">
                                    {game.description.length > 300 ? game.description.slice(0, 300) + "..." : game.description}
                                  </p>
                                )}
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
