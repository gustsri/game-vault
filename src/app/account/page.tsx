// src\app\account\page.tsx
"use client";

import { useSession, signOut } from "next-auth/react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar/Navbar";

export default function AccountPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [bio, setBio] = useState<string | null>(null);
  const [socialLinks, setSocialLinks] = useState<any>({ website: "", twitter: "", facebook: "" });
  const [favoriteGames, setFavoriteGames] = useState<string[]>([]);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (status === "authenticated") {
      // Fetch account data from API
      const fetchAccountData = async () => {
        try {
          const res = await fetch('/api/account/get'); // ✅ เรียก API /api/account/get
          if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
          }
          const data = await res.json(); // ✅ Parse JSON response
          console.log("API Response Data:", data); // ✅ Log API response เพื่อตรวจสอบ
          // ✅ Set state variables ด้วยข้อมูลจาก API response
          setName(data.name || "");
          setUsername(data.username || "");
          setEmail(data.email || "");
          setProfileImage(data.profileImage || null);
          setBio(data.bio || null);
          setSocialLinks(data.socialLinks || { website: "", twitter: "", facebook: "" });
          setFavoriteGames(data.favoriteGames || []); // Adjust if needed based on API response
        } catch (error) {
          console.error("Error fetching account data:", error);
          setMessage("Failed to load account information."); // Handle error appropriately
        }
      };
      fetchAccountData();
    } else if (status === "unauthenticated") {
      router.push("/auth/signin");
    }
  }, [status, router]); // ✅ Dependency array คือ status และ router (เอา session ออก)


  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");

    if (password && password !== confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }

    const res = await fetch("/api/account/update", {
      method: "POST",
      body: JSON.stringify({ name, username, email, password, profileImage, bio, socialLinks, favoriteGames }),
      headers: { "Content-Type": "application/json" },
    });

    const data = await res.json();
    setMessage(data.message);
    if (res.ok && password) {
      setPassword("");
      setConfirmPassword("");
    }
    setIsEditing(false);
  };

  const handleEditClick = () => {
    setIsEditing(true); // ✅ Enable editing mode
  };


  return (
    <>
      <Navbar />
      <div className="max-w-3xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-3 lg:gap-8">
          <div className="lg:col-span-1">
            <div className="px-4 sm:px-0">
              <h3 className="text-lg font-medium leading-6 text-gray-900">Account Information</h3>
              <p className="mt-1 text-sm text-gray-600">
                Manage your account settings and update your profile.
              </p>
            </div>
          </div>
          <div className="mt-5 lg:col-span-2 lg:mt-0">
            <form onSubmit={handleUpdate} className="shadow sm:rounded-md sm:overflow-hidden">
              <div className="px-4 py-5 bg-white space-y-6 sm:p-6">
                <div>
                  {message && <p className="text-red-500">{message}</p>}
                </div>

                <div className="grid grid-cols-6 gap-6">
                  {/* Name, Username, Email, Password fields */}
                  <div className="col-span-6 sm:col-span-3">
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      disabled={!isEditing} // ✅ Disable input based on isEditing state
                    />
                  </div>

                  <div className="col-span-6 sm:col-span-3">
                    <label htmlFor="username" className="block text-sm font-medium text-gray-700">
                      Username
                    </label>
                    <input
                      type="text"
                      id="username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      disabled={!isEditing} // ✅ Disable input based on isEditing state
                    />
                  </div>

                  <div className="col-span-6 sm:col-span-3">
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      disabled={!isEditing} // ✅ Disable input based on isEditing state
                    />
                  </div>

                  <div className="col-span-6 sm:col-span-3">
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                      New Password (leave blank to keep current)
                    </label>
                    <input
                      type="password"
                      id="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      placeholder="Leave blank to keep current"
                      disabled={!isEditing} // ✅ Disable input based on isEditing state
                    />
                  </div>

                  <div className="col-span-6 sm:col-span-3">
                    <label htmlFor="confirm-password" className="block text-sm font-medium text-gray-700">
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      id="confirm-password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      disabled={!isEditing} // ✅ Disable input based on isEditing state
                    />
                  </div>

                  {/* Profile Image, Bio, Social Links fields */}

                  <div className="col-span-6">
                    <label htmlFor="profileImage" className="block text-sm font-medium text-gray-700">
                      Profile Image URL
                    </label>
                    <input
                      type="url"
                      id="profileImage"
                      value={profileImage || ""}
                      onChange={(e) => setProfileImage(e.target.value)}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      placeholder="URL to your profile image"
                      disabled={!isEditing} // ✅ Disable input based on isEditing state
                    />
                  </div>

                  <div className="col-span-6">
                    <label htmlFor="bio" className="block text-sm font-medium text-gray-700">
                      Bio
                    </label>
                    <textarea
                      id="bio"
                      value={bio || ""}
                      onChange={(e) => setBio(e.target.value)}
                      rows={3}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      placeholder="Write a short bio about yourself"
                      disabled={!isEditing} // ✅ Disable input based on isEditing state
                    />
                  </div>

                  <div className="col-span-6">
                    <label className="block text-sm font-medium text-gray-700">Social Links</label>
                    <div className="mt-1 space-y-2">
                      <div>
                        <label htmlFor="website" className="block text-sm font-gray-500">Website</label>
                        <input
                          type="url"
                          id="website"
                          value={socialLinks.website || ""}
                          onChange={(e) => setSocialLinks({ ...socialLinks, website: e.target.value })}
                          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                          placeholder="Your website URL"
                          disabled={!isEditing} // ✅ Disable input based on isEditing state
                        />
                      </div>
                      <div>
                        <label htmlFor="twitter" className="block text-sm font-gray-500">Twitter</label>
                        <input
                          type="url"
                          id="twitter"
                          value={socialLinks.twitter || ""}
                          onChange={(e) => setSocialLinks({ ...socialLinks, twitter: e.target.value })}
                          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                          placeholder="Your Twitter profile URL"
                          disabled={!isEditing} // ✅ Disable input based on isEditing state
                        />
                      </div>
                      <div>
                        <label htmlFor="facebook" className="block text-sm font-gray-500">Facebook</label>
                        <input
                          type="url"
                          id="facebook"
                          value={socialLinks.facebook || ""}
                          onChange={(e) => setSocialLinks({ ...socialLinks, facebook: e.target.value })}
                          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                          placeholder="Your Facebook profile URL"
                          disabled={!isEditing} // ✅ Disable input based on isEditing state
                        />
                      </div>
                    </div>
                  </div>

                  {/* Favorite Games Input */}
                  <div className="col-span-6">
                    <label htmlFor="favoriteGames" className="block text-sm font-medium text-gray-700">
                      Favorite Games (IDs - comma separated)
                    </label>
                    <input
                      type="text"
                      id="favoriteGames"
                      value={favoriteGames.join(", ") || ""}
                      onChange={(e) => setFavoriteGames(e.target.value.split(",").map(id => id.trim()))}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      placeholder="Enter your favorite game IDs, separated by commas"
                      disabled={!isEditing} // ✅ Disable input based on isEditing state
                    />
                  </div>
                </div>
              </div>
              <div className="px-4 py-3 bg-gray-50 text-right sm:px-6 flex justify-between"> {/* ✅ Flex container for buttons */}
                <button
                  type="button" // ✅ Change type to "button" to prevent form submission
                  onClick={isEditing ? handleUpdate : handleEditClick} // ✅ Call handleUpdate if editing, else handleEditClick
                  className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-500 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  {isEditing ? "Update Account" : "Edit Account"} {/* ✅ Conditional button text */}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}