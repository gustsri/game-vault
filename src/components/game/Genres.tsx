"use client";

import { useEffect, useState } from "react";
import { fetchGenres } from "@/utils/api/index";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

export default function PopularGames() {
  const [genres, setGenres] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadPopularGenres = async () => {
      setLoading(true);
      try {
        const allGenres = await fetchGenres();
        setGenres(allGenres);
      } catch (error) {
        console.error("Error fetching genres:", error);
      } finally {
        setLoading(false);
      }
    };

    loadPopularGenres();
  }, []);

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-4xl font-bold text-center mb-8 text-black">
        Genres
      </h1>

      {loading ? (
        <p className="text-center text-lg text-gray-400">Loading...</p>
      ) : genres.length > 0 ? (
        <Swiper
              modules={[Autoplay, Pagination, Navigation]}
              slidesPerView={1} // เริ่มต้นแสดง 1 อัน
              spaceBetween={20}
              loop={true}
              autoplay={{ delay: 3000, disableOnInteraction: false }}
              pagination={{ clickable: true }}
              navigation={true}
              breakpoints={{
                375: { slidesPerView: 1, spaceBetween: 10 },  // สำหรับหน้าจอ 375px (iPhone SE)
                640: { slidesPerView: 2, spaceBetween: 10 },  // สำหรับหน้าจอ 640px ขึ้นไป
                768: { slidesPerView: 3, spaceBetween: 15 },  // สำหรับหน้าจอ 768px ขึ้นไป
                1024: { slidesPerView: 4, spaceBetween: 20 }, // สำหรับหน้าจอ 1024px ขึ้นไป
              }}
              className="rounded-lg overflow-hidden"
            >

          {genres.map((genre) => (
            <SwiperSlide key={genre.id} className="p-2">
              <div className="relative rounded-lg overflow-hidden aspect-square">
                {/* Background Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center scale-110"
                  style={{
                    backgroundImage: `url(${genre.screenshots?.[0]?.image || "/default-image.jpg"})`,
                  }}
                ></div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-blue-900 bg-opacity-70"></div>

                {/* Genre Name */}
                <div className="relative flex items-center justify-center h-full">
                  <span className="px-4 py-2 text-lg font-bold text-black bg-white bg-opacity-80 rounded-lg">
                    {genre.name}
                  </span>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      ) : (
        <p className="text-center text-lg text-gray-400">No genres found</p>
      )}
    </div>
  );
}
