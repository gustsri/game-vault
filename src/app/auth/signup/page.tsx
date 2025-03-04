"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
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

  const handleTestAnimation = () => {
    router.push("/auth/signin");
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="signup"
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 100 }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
        className="min-h-screen flex"
      >
        {/* Left side: Image */}
        <div className="relative hidden lg:flex w-1/2 h-screen bg-black overflow-hidden">
          <motion.div
            key="signup-image"
            initial={{ x: "-100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src="/signup_wallpaper_bw1.jpg"
              alt="Signup Background"
              fill
              className="object-cover opacity-80"
            />
          </motion.div>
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
        </div>

        {/* Right side: Sign-up form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center bg-gray-50 text-gray-900 px-8">
          <div className="max-w-md w-full">
            <h1 className="text-3xl font-bold text-black">Create an account</h1>
            <p className="mt-2 text-gray-500">
              Already have an account?{" "}
              <Link href="/auth/signin" className="text-gray-700 hover:underline">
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
                  className="w-full px-4 py-3 bg-white text-gray-900 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-500"
                />
                <input
                  type="text"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-3 bg-white text-gray-900 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-500"
                />
              </div>

              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-white text-gray-900 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-500"
              />

              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-white text-gray-900 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-500"
              />

              <input
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-4 py-3 bg-white text-gray-900 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-500"
              />

              {error && <p className="text-red-500">{error}</p>}

              <button
                type="submit"
                className="w-full py-3 mt-4 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800"
              >
                Create account
              </button>

              {/* <button
                type="button"
                onClick={handleTestAnimation}
                className="w-full py-3 mt-4 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600"
              >
                Test Animation
              </button> */}
            </form>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}