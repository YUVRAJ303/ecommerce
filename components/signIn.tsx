'use client';

import { useState } from "react";
import { Mail, Lock, User, Phone, Eye, EyeOff, ArrowRight } from "lucide-react";

export default function AuthPage() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [signInData, setSignInData] = useState({ email: "", password: "" });
  const [signUpData, setSignUpData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
  });

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`✅ Signed in as ${signInData.email}`);
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    if (signUpData.password !== signUpData.confirm) {
      alert("❌ Passwords do not match!");
      return;
    }
    alert(`✅ Account created for ${signUpData.name}`);
  };

  return (
    <section
      className="min-h-screen font-serif bg-white flex flex-col items-center justify-center px-4 py-16 relative overflow-hidden"
    >
      {/* Decorative background blobs */}
      <div className="pointer-events-none absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-[rgba(44,95,124,0.08)]" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 w-[400px] h-[400px] rounded-full bg-[rgba(44,95,124,0.06)]" />

      {/* ===== HEADER ===== */}
      <div className="text-center mb-10 z-10">
        <h1 className="text-4xl md:text-5xl font-bold text-[rgb(44,95,124)] mb-3 tracking-tight">
          Aryam Adamcraft
        </h1>
        <p className="text-gray-500 text-lg">
          {mode === "signin"
            ? "Welcome back! Sign in to your account."
            : "Create a new account and get started."}
        </p>
      </div>

      {/* ===== CARD ===== */}
      <div className="w-full max-w-md bg-white rounded-2xl border border-[rgb(44,95,124)] shadow-[0_20px_60px_rgba(44,95,124,0.15)] p-8 z-10">

        {/* Tab Toggle */}
        <div className="flex rounded-xl overflow-hidden border border-[rgb(44,95,124)] mb-8">
          <button
            onClick={() => setMode("signin")}
            className={`flex-1 py-3 font-semibold text-sm transition-colors duration-200
              ${mode === "signin"
                ? "bg-[rgb(44,95,124)] text-white"
                : "bg-white text-[rgb(44,95,124)] hover:bg-[rgba(44,95,124,0.06)]"
              }`}
          >
            Sign In
          </button>
          <button
            onClick={() => setMode("signup")}
            className={`flex-1 py-3 font-semibold text-sm transition-colors duration-200
              ${mode === "signup"
                ? "bg-[rgb(44,95,124)] text-white"
                : "bg-white text-[rgb(44,95,124)] hover:bg-[rgba(44,95,124,0.06)]"
              }`}
          >
            Sign Up
          </button>
        </div>

        {/* ===== SIGN IN FORM ===== */}
        {mode === "signin" && (
          <form onSubmit={handleSignIn} className="space-y-5">
            {/* Email */}
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="email"
                placeholder="Email Address *"
                required
                value={signInData.email}
                onChange={(e) => setSignInData({ ...signInData, email: e.target.value })}
                className="w-full border-2 border-black rounded-md pl-10 pr-4 py-3 text-black placeholder-gray-400 focus:outline-none focus:border-[rgb(44,95,124)] transition-colors"
              />
            </div>

            {/* Password */}
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password *"
                required
                value={signInData.password}
                onChange={(e) => setSignInData({ ...signInData, password: e.target.value })}
                className="w-full border-2 border-black rounded-md pl-10 pr-10 py-3 text-black placeholder-gray-400 focus:outline-none focus:border-[rgb(44,95,124)] transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[rgb(44,95,124)]"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            {/* Forgot Password */}
            <div className="text-right">
              <a href="#" className="text-sm text-[rgb(44,95,124)] hover:underline font-medium">
                Forgot Password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full bg-[rgb(44,95,124)] text-white py-3 rounded-md font-semibold hover:bg-[rgb(34,75,104)] transition-colors flex items-center justify-center gap-2"
            >
              Sign In
              <ArrowRight size={16} />
            </button>

            {/* Divider */}
            <div className="flex items-center gap-3 my-2">
              <div className="flex-1 h-px bg-gray-200" />
              <span className="text-xs text-gray-400">or continue with</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>

            {/* Google */}
            <button
              type="button"
              className="w-full border-2 border-black rounded-md py-3 font-semibold text-black hover:border-[rgb(44,95,124)] hover:text-[rgb(44,95,124)] transition-colors flex items-center justify-center gap-2"
            >
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Sign in with Google
            </button>
          </form>
        )}

        {/* ===== SIGN UP FORM ===== */}
        {mode === "signup" && (
          <form onSubmit={handleSignUp} className="space-y-5">
            {/* Name */}
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Full Name *"
                required
                value={signUpData.name}
                onChange={(e) => setSignUpData({ ...signUpData, name: e.target.value })}
                className="w-full border-2 border-black rounded-md pl-10 pr-4 py-3 text-black placeholder-gray-400 focus:outline-none focus:border-[rgb(44,95,124)] transition-colors"
              />
            </div>

            {/* Email */}
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="email"
                placeholder="Email Address *"
                required
                value={signUpData.email}
                onChange={(e) => setSignUpData({ ...signUpData, email: e.target.value })}
                className="w-full border-2 border-black rounded-md pl-10 pr-4 py-3 text-black placeholder-gray-400 focus:outline-none focus:border-[rgb(44,95,124)] transition-colors"
              />
            </div>

            {/* Phone */}
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="tel"
                placeholder="Phone Number"
                value={signUpData.phone}
                onChange={(e) => setSignUpData({ ...signUpData, phone: e.target.value })}
                className="w-full border-2 border-black rounded-md pl-10 pr-4 py-3 text-black placeholder-gray-400 focus:outline-none focus:border-[rgb(44,95,124)] transition-colors"
              />
            </div>

            {/* Password */}
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password *"
                required
                value={signUpData.password}
                onChange={(e) => setSignUpData({ ...signUpData, password: e.target.value })}
                className="w-full border-2 border-black rounded-md pl-10 pr-10 py-3 text-black placeholder-gray-400 focus:outline-none focus:border-[rgb(44,95,124)] transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[rgb(44,95,124)]"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            {/* Confirm Password */}
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type={showConfirm ? "text" : "password"}
                placeholder="Confirm Password *"
                required
                value={signUpData.confirm}
                onChange={(e) => setSignUpData({ ...signUpData, confirm: e.target.value })}
                className="w-full border-2 border-black rounded-md pl-10 pr-10 py-3 text-black placeholder-gray-400 focus:outline-none focus:border-[rgb(44,95,124)] transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[rgb(44,95,124)]"
              >
                {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            {/* Terms */}
            <label className="flex items-start gap-2 text-sm text-gray-600 cursor-pointer">
              <input type="checkbox" required className="mt-1 accent-[rgb(44,95,124)]" />
              I agree to the{" "}
              <a href="#" className="text-[rgb(44,95,124)] hover:underline font-medium">
                Terms & Conditions
              </a>
            </label>

            <button
              type="submit"
              className="w-full bg-[rgb(44,95,124)] text-white py-3 rounded-md font-semibold hover:bg-[rgb(34,75,104)] transition-colors flex items-center justify-center gap-2"
            >
              Create Account
              <ArrowRight size={16} />
            </button>

            {/* Divider */}
            <div className="flex items-center gap-3 my-2">
              <div className="flex-1 h-px bg-gray-200" />
              <span className="text-xs text-gray-400">or sign up with</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>

            {/* Google */}
            <button
              type="button"
              className="w-full border-2 border-black rounded-md py-3 font-semibold text-black hover:border-[rgb(44,95,124)] hover:text-[rgb(44,95,124)] transition-colors flex items-center justify-center gap-2"
            >
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Sign up with Google
            </button>
          </form>
        )}
      </div>

      {/* Footer note */}
      <p className="mt-8 text-sm text-gray-400 z-10">
        {mode === "signin" ? (
          <>Don't have an account?{" "}
            <button onClick={() => setMode("signup")} className="text-[rgb(44,95,124)] font-semibold hover:underline">
              Sign Up
            </button>
          </>
        ) : (
          <>Already have an account?{" "}
            <button onClick={() => setMode("signin")} className="text-[rgb(44,95,124)] font-semibold hover:underline">
              Sign In
            </button>
          </>
        )}
      </p>
    </section>
  );
}