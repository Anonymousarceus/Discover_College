'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";

import Link from "next/link";
import { ArrowRight, Mail, Lock } from "lucide-react";

export default function SignInPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();

    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      alert("No account found. Please sign up first.");
      return;
    }

    const parsedUser = JSON.parse(storedUser);

    if (parsedUser.email !== email) {
      alert("Invalid email.");
      return;
    }

    localStorage.setItem("isLoggedIn", "true");

    router.push("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black p-6 relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Card */}
      <div className="w-full max-w-md p-8 md:p-10 rounded-[2rem] liquid-glass-strong relative z-10">

        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-medium text-white mb-2">
            Welcome{" "}
            <span className="hero-title text-white/80">
              back
            </span>
          </h1>

          <p className="text-sm text-white/50 font-light">
            Enter your credentials to access your account.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSignIn}
          className="space-y-4"
        >

          {/* Email */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-white/70 ml-1">
              Email
            </label>

            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />

              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/30 transition-colors"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-white/70 ml-1">
              Password
            </label>

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />

              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/30 transition-colors"
                required
              />
            </div>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-white text-black font-medium rounded-xl px-4 py-3 mt-4 hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2"
          >
            Sign In

            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-xs text-white/50 mt-8">
          Don&apos;t have an account?{" "}

          <Link
            href="/sign-up"
            className="text-white hover:text-blue-400 transition-colors font-medium"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}