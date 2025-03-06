"use client";

import { useEffect, useState } from "react";
import { fetchGenres } from "@/utils/api/index";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import Link from "next/link";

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
      <h1 className="text-2xl font-bold text-left mb-6 text-gray-900">
        Genres
      </h1>

      {loading ? (
        <p className="text-center text-lg text-gray-400">Loading...</p>
      ) : genres.length > 0 ? (
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          slidesPerView={1}
          spaceBetween={20}
          loop={true}
          // autoplay={{ delay: 10000, disableOnInteraction: false }}
          // pagination={{ clickable: true }}
          navigation={true}
          breakpoints={{
            375: { slidesPerView: 1, spaceBetween: 10 },
            640: { slidesPerView: 2, spaceBetween: 10 },
            768: { slidesPerView: 3, spaceBetween: 15 },
            1024: { slidesPerView: 4, spaceBetween: 20 },
          }}
          className="rounded-lg overflow-hidden"
        >
          {genres.map((genre) => (
            <SwiperSlide key={genre.id} className="p-2">
  <Link href={`/genres/${genre.slug}`}>
    <div className="relative rounded-lg overflow-hidden aspect-square cursor-pointer transition-transform duration-300 hover:scale-105">
      {/* พื้นหลังของภาพ */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-110 transition-transform duration-300 hover:scale-100"
        style={{
          backgroundImage: `url(${genre.screenshots?.[0]?.image || "/default-image.jpg"})`,
        }}
      ></div>

      {/* เอฟเฟกต์สีเทาเมื่อ hover */}
      <div className="absolute inset-0 bg-gray-900 opacity-0 transition-opacity duration-300 hover:opacity-50 z-10"></div>

      {/* ข้อความ Genre */}
      <div className="relative flex items-center justify-center h-full ">
        <span className="px-4 py-2 text-lg font-bold text-black bg-white bg-opacity-80 rounded-lg transition-all duration-300 hover:bg-opacity-100 hover:text-blue-900">
          {genre.name}
        </span>
      </div>
    </div>
  </Link>
</SwiperSlide>

          


          ))}
        </Swiper>
      ) : (
        <p className="text-center text-lg text-gray-400">No genres found</p>
      )}
    </div>
  );
}
