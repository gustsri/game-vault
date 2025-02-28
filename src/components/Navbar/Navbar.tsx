"use client";

import Link from "next/link";
import Image from "next/image";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { fetchGenres } from "@/utils/api/index";
import { useEffect, useState } from "react";

import logoImage from '../../../public/game-vault-logo.png';

export default function Navbar() {
  const [genres, setGenres] = useState<any[]>([]);
  const { data: session, update } = useSession(); // เพิ่ม 'update' ตรงนี้
  const router = useRouter();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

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

  const handleLogout = async () => {
    await signOut({ redirect: false });
    router.push("/");
  };

  const handleGenreClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDropdownOpen((prev) => !prev);
  };

  // ฟังก์ชันสำหรับ Refresh Session (เรียกใช้เมื่อต้องการอัปเดตชื่อ)
  const refreshSession = async () => {
    await update(); // เรียกฟังก์ชัน update เพื่ออัปเดต Session
  };

  return (
    <nav className="bg-black text-white shadow-md">
      <div className="container mx-auto flex justify-between items-center p-4">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src={logoImage}
            alt="Game Vault Logo"
            width={40}
            height={40}
            className="mr-2"
          />
          <span className="font-bold text-xl tracking-tight">Game Vault</span>
        </Link>

        <div className="space-x-6 flex items-center">
          <Link href="/" className="hover:text-gray-300 transition duration-200">
            Home
          </Link>
          <Link href="/games" className="hover:text-gray-300 transition duration-200">
            All Games
          </Link>

          {/* Genres Dropdown */}
          <div className="relative">
            <button
              onClick={handleGenreClick}
              className="text-white hover:text-gray-300 cursor-pointer transition duration-200"
            >
              Genres
            </button>
            {isDropdownOpen && (
              <div
                className="absolute left-0 mt-2 w-48 rounded-md shadow-lg z-10 bg-gray-800 ring-1 ring-black ring-opacity-5 focus:outline-none"
                role="menu"
                aria-orientation="vertical"
                aria-labelledby="menu-button"
                tabIndex={-1}
              >
                <div className="py-1" role="none">
                  {genres.length > 0 ? (
                    genres.map((genre) => (
                      <Link
                        key={genre.id}
                        href={`/genres/${genre.slug}`}
                        className="block px-4 py-2 text-sm text-gray-200 hover:bg-gray-700 hover:text-white transition-colors"
                        role="menuitem"
                      >
                        {genre.name}
                      </Link>
                    ))
                  ) : (
                    <p className="block px-4 py-2 text-sm text-gray-500" role="menuitem">Loading...</p>
                  )}
                </div>
              </div>
            )}
          </div>

          {session && ( // แสดงชื่อและปุ่ม Logout เมื่อมี Session เท่านั้น
            <div className="flex items-center space-x-4">
              <Link href="/account" className="font-medium hover:text-gray-300 transition duration-200">
                <span className="font-bold" onClick={refreshSession}>{session.user?.name}</span> {/* เรียก refreshSession เมื่อคลิก (หรือตามต้องการ) */}
              </Link>
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline transition duration-200"
              >
                Logout
              </button>
            </div>
          )}
          {!session && ( // แสดง Login/Signup เมื่อไม่มี Session
            <div className="space-x-4">
              <Link href="/auth/signin" className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline transition duration-200">
                Login
              </Link>
              <Link href="/auth/signup" className="text-blue-500 hover:text-blue-400 font-bold transition duration-200">
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}