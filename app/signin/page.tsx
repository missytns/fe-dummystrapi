"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SignInPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError("Please fill in both fields.");
      return;
    }
    router.push("/");
  }

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#CBE4E8] items-center justify-center relative overflow-hidden">
        <div className="text-center z-10 px-12">
          <Link href="/" className="text-3xl font-bold text-black block mb-6">
            Exclusive
          </Link>
          <p className="text-gray-600 text-lg leading-relaxed max-w-xs mx-auto">
            Discover the best deals on the latest products — all in one place.
          </p>
          {/* Decorative shopping bag shape */}
          <div className="mt-12 flex justify-center">
            <svg viewBox="0 0 200 200" className="w-48 h-48 text-white/60" fill="currentColor">
              <rect x="60" y="80" width="80" height="90" rx="8" />
              <path d="M75 80 C75 55 125 55 125 80" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
              <rect x="85" y="110" width="12" height="12" rx="2" fill="white/40" />
              <rect x="103" y="110" width="12" height="12" rx="2" fill="white/40" />
            </svg>
          </div>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center px-8 bg-white">
        <div className="w-full max-w-sm">
          <h2 className="text-3xl font-bold text-black mb-2">Log in to Exclusive</h2>
          <p className="text-muted text-sm mb-8">Enter your details below</p>

          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            <div className="border-b border-border pb-2">
              <input
                type="text"
                placeholder="Email or Username"
                value={username}
                onChange={(e) => { setUsername(e.target.value); setError(""); }}
                className="w-full outline-none text-sm placeholder:text-muted bg-transparent"
              />
            </div>

            <div className="border-b border-border pb-2">
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(""); }}
                className="w-full outline-none text-sm placeholder:text-muted bg-transparent"
              />
            </div>

            {error && (
              <p className="text-primary text-xs">{error}</p>
            )}

            <div className="flex items-center justify-between pt-1">
              <button
                type="submit"
                className="px-10 py-3 bg-primary text-white rounded text-sm font-medium hover:bg-[#c83b3b] transition-colors"
              >
                Log In
              </button>
              <button type="button" className="text-primary text-sm hover:underline">
                Forgot Password?
              </button>
            </div>
          </form>

          <p className="mt-8 text-sm text-muted text-center">
            Don&apos;t have an account?{" "}
            <Link href="#" className="text-black font-medium underline underline-offset-2">
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
