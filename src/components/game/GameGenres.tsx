"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { fetchPopularGames } from "@/utils/api/index";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const GENRES = [
  { key: "action", label: "Action" },
  { key: "adventure", label: "Adventure" },
  { key: "role-playing-games-rpg", label: "RPG" },
  { key: "strategy", label: "Strategy" },
  { key: "sports", label: "Sports" },
];

export default function PopularGames() {
  const [gamesByGenre, setGamesByGenre] = useState<{ [key: string]: any[] }>({});
  const [loading, setLoading] = useState<boolean>(true);
  const loadedGenres = useRef(new Set());

  useEffect(() => {
    const loadAllGenres = async () => {
      setLoading(true);
      const data = await Promise.all(
        GENRES.map(async ({ key }) => {
          if (loadedGenres.current.has(key)) return { genre: key, results: gamesByGenre[key] };
          const { results } = await fetchPopularGames(key);
          loadedGenres.current.add(key);
          return { genre: key, results };
        })
      );

      setGamesByGenre((prev) => {
        const newData = { ...prev };
        data.forEach(({ genre, results }) => {
          newData[genre] = results;
        });
        return newData;
      });

      setLoading(false);
    };

    loadAllGenres();
  }, []);

  return (
    <div>
      <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold text-left mb-6 text-gray-900">
          Popular Games by Genre
        </h1>

        {loading ? (
          <p className="text-center text-lg text-gray-700 animate-pulse">Loading...</p>
        ) : (
          GENRES.map(({ key, label }) => (
            <div key={key} className="mb-16">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-4 border-gray-300 inline-block px-2">
                {label}
              </h2>

              {gamesByGenre[key] && gamesByGenre[key].length > 0 ? (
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
                  {gamesByGenre[key].map((game) => (
                    <SwiperSlide key={game.id} className="p-2">
                      <div className="bg-white shadow-lg rounded-xl overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl h-80 flex flex-col">
                        <Link href={`/game/${game.id}`} className="block h-full">
                          <img
                            src={game.background_image || "/default-image.jpg"}
                            alt={game.name}
                            className="w-full h-40 object-cover rounded-t-xl"
                          />
                          <div className="p-4 flex flex-col flex-grow">
                            <h3 className="text-lg font-bold text-gray-900 mb-1">{game.name}</h3>
                            <div className="flex items-center mb-2">
                              <span className="font-semibold text-gray-500">Rating : </span>
                              <span className="text-yellow-500 font-bold">{game.rating || "No rating"}</span>
                            </div>
                            <p className="text-xs text-gray-500 flex-grow">
                              <span className="font-semibold">Platforms : </span>{" "}
                              {game.platforms?.map((p: any) => p.platform.name).join(", ") || "Unknown"}
                            </p>
                          </div>
                        </Link>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              ) : (
                <p className="text-center text-lg text-gray-700">No popular games found</p>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
