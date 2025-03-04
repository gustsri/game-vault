"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

export default function SignUp() {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  // Image Slider State and Images
  const [imageIndex, setImageIndex] = useState(0);
  const images = ["/signup_wallpaper_bw1.jpg", "/signup_wallpaper_bw2.jpg"];

  useEffect(() => {
    const intervalId = setInterval(() => {
      setImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000);
    return () => clearInterval(intervalId);
  }, []);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    const res = await fetch("/api/auth/signup", {
      method: "POST",
      body: JSON.stringify({ name, username, email, password }),
      headers: { "Content-Type": "application/json" },
    });

    const data = await res.json();
    if (res.ok) {
      router.push("/auth/signin");
    } else {
      setError(data.error);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left side: Image */}
      <div className="relative hidden lg:flex w-1/2 h-screen bg-black">
        <Image
          src={images[imageIndex]}
          alt="Signup Background"
          fill
          className="object-cover opacity-80"
        />
        <div className="absolute top-8 left-8">
          <Link href="/" className="block">
            <Image src="/game-vault-logo-white.png" alt="Logo" width={64} height={32} />
          </Link>
        </div>
        <div className="absolute top-8 right-8">
          <Link href="/" className="text-sm font-medium text-gray-300 hover:text-white">
            ← Back to website
          </Link>
        </div>
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {images.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full ${
                index === imageIndex ? "bg-white" : "bg-gray-400 hover:bg-gray-300"
              }`}
              onClick={() => setImageIndex(index)}
            />
          ))}
        </div>
      </div>

      {/* Right side: Sign-up form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-gray-900 text-white px-8">
        <div className="max-w-md w-full">
          <h1 className="text-3xl font-bold">Create an account</h1>
          <p className="mt-2 text-gray-400">
            Already have an account?{" "}
            <Link href="/auth/signin" className="text-gray-300 hover:underline">
              Log in
            </Link>
          </p>

          <form onSubmit={handleSignUp} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg border border-gray-700 focus:ring-2 focus:ring-gray-500"
              />
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg border border-gray-700 focus:ring-2 focus:ring-gray-500"
              />
            </div>

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg border border-gray-700 focus:ring-2 focus:ring-gray-500"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg border border-gray-700 focus:ring-2 focus:ring-gray-500"
            />

            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg border border-gray-700 focus:ring-2 focus:ring-gray-500"
            />

            <div className="flex items-center">
              <input type="checkbox" className="h-5 w-5 bg-gray-800 border-gray-700 rounded" />
              <span className="ml-2 text-gray-400 text-sm">
                I agree to the{" "}
                <a href="#" className="text-gray-300 hover:underline">
                  Terms & Conditions
                </a>
              </span>
            </div>

            {error && <p className="text-red-500">{error}</p>}

            <button
              type="submit"
              className="w-full py-3 mt-4 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-300"
            >
              Create account
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
