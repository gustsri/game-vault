// \src\app\profile\[userId]\page.tsx
"use client";

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Navbar from "@/components/Navbar/Navbar";
import Link from 'next/link'; // ✅ Import Link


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
  favoriteGames: { // ✅ Update type for favoriteGames
    externalGameId: number;
    gameName: string;
    backgroundImage: string | null; // ✅ Add backgroundImage to type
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
    return <div>Loading profile...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!profile) {
    return <div>Profile not found.</div>;
  }

  return (
    <>
      <Navbar />
      <div className="max-w-3xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
        <div className="px-4 sm:px-0">
          <h3 className="text-lg font-medium leading-6 text-gray-900">User Profile</h3>
          <p className="mt-1 text-sm text-gray-600">
            View public profile information.
          </p>
        </div>
        <div className="mt-6 border-t border-gray-200">
          <dl className="divide-y divide-gray-200">
            <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-4">
              <dt className="text-sm font-medium text-gray-500">Name</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{profile.name}</dd>
            </div>
            <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-4">
              <dt className="text-sm font-medium text-gray-500">Username</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{profile.username}</dd>
            </div>
            <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-4">
              <dt className="text-sm font-medium text-gray-500">Bio</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{profile.bio || "No bio provided."}</dd>
            </div>
            <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-4">
              <dt className="text-sm font-medium text-gray-500">Profile Image</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                {profile.profileImage ? (
                  <img src={profile.profileImage} alt="Profile" className="rounded-full h-12 w-12" />
                ) : (
                  <span>No profile image set.</span>
                )}
              </dd>
            </div>
            <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-4">
              <dt className="text-sm font-medium text-gray-500">Social links</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                <ul className="space-y-2">
                  {profile.socialLinks?.website && (
                    <li><a href={profile.socialLinks.website} target="_blank" rel="noopener noreferrer">Website</a></li>
                  )}
                  {profile.socialLinks?.twitter && (
                    <li><a href={profile.socialLinks.twitter} target="_blank" rel="noopener noreferrer">Twitter</a></li>
                  )}
                  {profile.socialLinks?.facebook && (
                    <li><a href={profile.socialLinks.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></li>
                  )}
                  {!profile.socialLinks?.website && !profile.socialLinks?.twitter && !profile.socialLinks?.facebook && (
                    <li>No social links provided.</li>
                  )}
                </ul>
              </dd>
            </div>
            {/* ✅ Favorite Games Section - ปรับ UI แสดงรูปและชื่อเกมเป็น Link */}
            <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-4">
              <dt className="text-sm font-medium text-gray-500">Favorite Games</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                {profile.favoriteGames && profile.favoriteGames.length > 0 ? (
                  <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"> {/* ✅ ใช้ grid layout */}
                    {profile.favoriteGames.map((favGame) => (
                      <li key={favGame.externalGameId} className="relative"> {/* ✅ Container สำหรับรูปและชื่อ */}
                        <div className="aspect-w-16 aspect-h-9"> {/* ✅ Aspect ratio container */}
                          <img
                            src={favGame.backgroundImage || "/images/fallback-game-image.png"} // ✅ Use backgroundImage from API response, fallback image if null
                            alt={favGame.gameName}
                            className="object-cover rounded-md shadow-md"
                            onError={(e: any) => { e.target.src = "/images/fallback-game-image.png"; }} // Fallback image on error
                          />
                        </div>
                        <Link href={`/game/${favGame.externalGameId}`} className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 rounded-md hover:bg-opacity-75 transition-opacity duration-200"> {/* ✅ Link overlay */}
                          <h4 className="text-white font-semibold text-center">{favGame.gameName}</h4> {/* ✅ ชื่อเกมเป็น Link */}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <span>No favorite games listed.</span>
                )}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </>
  );
};

export default ProfilePage;