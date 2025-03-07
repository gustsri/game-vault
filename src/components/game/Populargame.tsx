"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { fetchGames } from "@/utils/api/index";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

export default function PopularGames() {
  const [games, setGames] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadPopularGames = async () => {
      setLoading(true);
      try {
        const allGames = await fetchGames(1, 10);
        const sortedGames = allGames.sort((a: any, b: any) => b.rating - a.rating);
        setGames(sortedGames);
      } catch (error) {
        console.error("Error fetching games:", error);
      } finally {
        setLoading(false);
      }
    };

    loadPopularGames();
  }, []);

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold text-left mb-6 text-gray-900">Top 10 Games</h1>
      {loading ? (
        <p className="text-center text-lg text-gray-600">Loading...</p>
      ) : games.length > 0 ? (
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          slidesPerView={1}
          spaceBetween={20}
          loop={true}
          navigation={true}
          breakpoints={{
            375: { slidesPerView: 1, spaceBetween: 10 },
            640: { slidesPerView: 2, spaceBetween: 10 },
            768: { slidesPerView: 3, spaceBetween: 15 },
            1024: { slidesPerView: 4, spaceBetween: 20 },
          }}
          className="rounded-lg overflow-hidden"
        >
          {games.map((game) => (
            <SwiperSlide key={game.id} className="p-2">
              <div className="bg-white shadow-lg rounded-xl overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl h-[450px] flex flex-col">
                <Link href={`/game/${game.id}`} className="block h-full">
                  <img
                    src={game.background_image || "/default-image.jpg"}
                    alt={game.name}
                    className="w-full h-64 object-cover rounded-t-xl"
                  />
                  <div className="p-4 flex flex-col flex-grow justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2 truncate">{game.name}</h3>
                      <div className="flex items-center mb-2">
                              <span className="font-semibold text-gray-500">Rating : </span>
                              <span className="text-yellow-500 font-bold">{game.rating || "No rating"}</span>
                            </div>
                      <div className="text-sm text-gray-600">
                        <span className="font-semibold">Platforms : </span> {game.platforms?.map((p: any) => p.platform.name).join(", ") || "Unknown"}
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      ) : (
        <p className="text-center text-lg text-gray-600">No games found</p>
      )}
    </div>
  );
}