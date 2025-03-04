"use client";

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Navbar from "@/components/Navbar/Navbar";
import Link from 'next/link';
import Image from 'next/image';
import { FaFacebook, FaTwitter, FaLink } from 'react-icons/fa'; // ✅ Import React Icons for social links
import LoadingAnimation from '@/components/LoadingAnimation'; // 📌 Import LoadingAnimation 

interface UserProfile {
  id: string;
  name: string;
  username: string;
  profileImage: string | null;
  bio: string | null;
  socialLinks: {
    website?: string | null;
    twitter?: string | null;
    facebook?: string | null;
  } | null;
  favoriteGames: {
    externalGameId: number;
    gameName: string;
    backgroundImage: string | null;
  }[];
}

const ProfilePage = () => {
  const params = useParams();
  const userId = params.userId;
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`/api/users/${userId}`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const profileData: UserProfile = await response.json();
        setProfile(profileData);
      } catch (e: any) {
        console.error("Could not fetch profile:", e);
        setError("Failed to load profile.");
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchProfile();
    }
  }, [userId]);

  if (loading) {
    return <LoadingAnimation />; // 📌 Use LoadingAnimation component
  }

  if (error) {
    return <div className="text-center py-8 text-red-500">Error: {error}</div>;
  }

  if (!profile) {
    return <div className="text-center py-8">Profile not found.</div>;
  }

  return (
    <>
      <Navbar />
      {/* ✅ Add background color to the whole page */}
      <div className="bg-gray-50 py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Profile Header Section */}
          <div className="bg-white shadow overflow-hidden sm:rounded-lg mb-6">
            <div className="px-4 py-5 sm:px-6">
              <h2 className="text-2xl font-bold leading-tight text-gray-900">
                {profile.name} <span className="text-gray-500 font-normal">(@{profile.username})</span>
              </h2>
              <p className="mt-1 max-w-2xl text-sm text-gray-500">
                Public profile information.
              </p>
            </div>
            <div className="border-t border-gray-200">
              <dl>
                <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                  <dt className="text-sm font-medium text-gray-500">Bio</dt>
                  <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{profile.bio || <span className="text-gray-400 italic">No bio provided.</span>}</dd>
                </div>
                <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                  <dt className="text-sm font-medium text-gray-500">Social Links</dt>
                  <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                    <ul className="flex space-x-4">
                      {profile.socialLinks?.website && (
                        <li>
                          <Link href={profile.socialLinks.website} target="_blank" rel="noopener noreferrer" aria-label="Website" className="text-gray-500 hover:text-gray-700">
                            <FaLink className="h-6 w-6" />
                          </Link>
                        </li>
                      )}
                      {profile.socialLinks?.twitter && (
                        <li>
                          <Link href={profile.socialLinks.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="text-blue-500 hover:text-blue-700">
                            <FaTwitter className="h-6 w-6" />
                          </Link>
                        </li>
                      )}
                      {profile.socialLinks?.facebook && (
                        <li>
                          <Link href={profile.socialLinks.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-blue-600 hover:text-blue-800">
                            <FaFacebook className="h-6 w-6" />
                          </Link>
                        </li>
                      )}
                      {!profile.socialLinks?.website && !profile.socialLinks?.twitter && !profile.socialLinks?.facebook && (
                        <li><span className="text-gray-400 italic">No social links provided.</span></li>
                      )}
                    </ul>
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Favorite Games Section */}
          <div className="bg-white shadow overflow-hidden sm:rounded-lg">
            <div className="px-4 py-5 sm:px-6">
              <h3 className="text-lg font-medium leading-tight text-gray-900">
                Favorite Games
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Games that {profile.name} has marked as favorites.
              </p>
            </div>
            <div className="border-t border-gray-200 px-4 py-5 sm:px-6">
              {profile.favoriteGames && profile.favoriteGames.length > 0 ? (
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {profile.favoriteGames.map((favGame) => (
                    <li key={favGame.externalGameId} className="relative rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
                      <div className="aspect-w-16 aspect-h-9">
                        <img
                          src={favGame.backgroundImage || "/images/fallback-game-image.png"}
                          alt={favGame.gameName}
                          className="object-cover rounded-t-lg"
                          onError={(e: any) => { e.target.src = "/images/fallback-game-image.png"; }}
                        />
                      </div>
                      <Link href={`/game/${favGame.externalGameId}`} className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-0 hover:bg-opacity-60 transition-opacity duration-600 rounded-lg">
                        <h4 className="text-white font-semibold text-lg text-center px-4">{favGame.gameName}</h4>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="py-6 text-center text-gray-500">No favorite games listed.</div>
              )}
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default ProfilePage;