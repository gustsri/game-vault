"use client";

import Link from "next/link";
import Image from "next/image";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
// import { fetchGenres } from "@/utils/api/index";
import { useEffect, useState } from "react";

import logoImage from '../../../public/game-vault-logo.png';

export default function Navbar() {
  const [genres, setGenres] = useState<any[]>([]);
  const { data: session, update } = useSession();
  const router = useRouter();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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

  const refreshSession = async () => {
    await update();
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

        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-6 items-center">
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
                <div className="py-1 max-h-60 overflow-y-auto" role="none">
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
                    <p className="block px-4 py-2 text-sm text-gray-500" role="menuitem">
                      Loading...
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* User Session Links */}
          {session && (
            <div className="flex items-center space-x-4">
              <Link
                href="/account"
                className="font-medium hover:text-gray-300 transition duration-200"
              >
                <span className="font-bold" onClick={refreshSession}>
                  {session.user?.name}
                </span>
              </Link>
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline transition duration-200"
              >
                Logout
              </button>
            </div>
          )}
          {!session && (
            <div className="space-x-4">
              <Link
                href="/auth/signin"
                className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline transition duration-200"
              >
                Login
              </Link>
              <Link
                href="/auth/signup"
                className="text-blue-500 hover:text-blue-400 font-bold transition duration-200"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Hamburger Menu */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-white focus:outline-none"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-black text-white shadow-md p-4 space-y-4">
          <Link href="/" className="block hover:text-gray-300 transition duration-200">
            Home
          </Link>
          <Link href="/games" className="block hover:text-gray-300 transition duration-200">
            All Games
          </Link>

          {/* Genres Dropdown for Mobile */}

          <div className="relative flex justify-start md:block">
            <button
              onClick={handleGenreClick}
              className="text-white hover:text-gray-300 cursor-pointer transition duration-200"
            >
              Genres
            </button>

            {isDropdownOpen && (
              <div
                className="absolute left-0 mt-6 w-full rounded-md shadow-lg z-10 bg-gray-800 ring-1 ring-black ring-opacity-5 focus:outline-none"
                role="menu"
                aria-orientation="vertical"
                aria-labelledby="menu-button"
                tabIndex={-1}
              >
                <div className="py-1 max-h-60 overflow-y-auto" role="none">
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
                    <p className="block px-4 py-2 text-sm text-gray-500" role="menuitem">
                      Loading...
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* User Session Links for Mobile */}
          {session && (
            <div className="flex flex-col space-y-4">
              <Link
                href="/account"
                className="font-medium text-white hover:text-gray-300 transition duration-200"
              >
                <span className="font-bold">{session.user?.name}</span>
              </Link>
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline transition duration-200"
              >
                Logout
              </button>
            </div>
          )}
          {!session && (
            <div className="space-y-4">
              <Link
                href="/auth/signin"
                className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline transition duration-200"
              >
                Login
              </Link>
              <Link
                href="/auth/signup"
                className="text-blue-500 hover:text-blue-400 font-bold transition duration-200"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
