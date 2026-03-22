"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    setTimeout(() => {
      if (email === "admin@marcscuisine.com" && password === "MarcAdmin2024!") {
        router.push("/admin/dashboard");
      } else {
        setError("Invalid email or password. Please try again.");
        setLoading(false);
      }
    }, 600);
  }

  return (
    <div className="fixed inset-0 z-[9999] bg-midnight flex items-center justify-center">
      <div className="w-full max-w-sm mx-4">
        <div className="bg-midnight border border-gold/15 rounded p-8">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <Image
              src="/images/logo.png"
              alt="Marc's Cuisine"
              width={64}
              height={64}
              className="object-contain"
            />
          </div>

          <h1 className="font-display text-gold text-2xl text-center mb-1">
            Marc&apos;s Cuisine Admin
          </h1>
          <p className="text-ivory/40 text-sm font-body text-center mb-8">
            Sign in to manage your restaurant
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-ivory/50 text-xs font-body uppercase tracking-wider mb-1.5">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/5 border border-gold/15 rounded px-3 py-2.5 text-ivory font-body text-sm outline-none focus:border-gold/40 transition-colors placeholder:text-ivory/20"
                placeholder="admin@marcscuisine.com"
                required
              />
            </div>

            <div>
              <label className="block text-ivory/50 text-xs font-body uppercase tracking-wider mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/5 border border-gold/15 rounded px-3 py-2.5 text-ivory font-body text-sm outline-none focus:border-gold/40 transition-colors placeholder:text-ivory/20"
                placeholder="Enter password"
                required
              />
            </div>

            {error && (
              <p className="text-crimson text-sm font-body">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gold text-midnight font-body font-medium text-sm py-2.5 rounded hover:bg-gold/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </div>

        <p className="text-ivory/20 text-xs font-body text-center mt-4">
          Demo credentials: admin@marcscuisine.com / MarcAdmin2024!
        </p>
      </div>
    </div>
  );
}
