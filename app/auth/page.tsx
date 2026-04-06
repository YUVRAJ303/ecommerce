'use client';

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Mail, Lock, User, Phone, Eye, EyeOff, ArrowRight, Loader2 } from "lucide-react";

export default function AuthPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [signInData, setSignInData] = useState({ email: "", password: "" });
  const [signUpData, setSignUpData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
  });

  // ✅ SIGN IN — Credentials
  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const result = await signIn("credentials", {
      email: signInData.email,
      password: signInData.password,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      setError(result.error === "CredentialsSignin"
        ? "Email ya password galat hai"
        : result.error
      );
    } else {
      router.push("/");
      router.refresh();
    }
  };

  // ✅ SIGN UP — Register API then auto sign in
  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (signUpData.password !== signUpData.confirm) {
      setError("Passwords match nahi kar rahe!");
      return;
    }

    if (signUpData.password.length < 6) {
      setError("Password kam se kam 6 characters ka hona chahiye");
      return;
    }

    setLoading(true);

    try {
      // Step 1: Register
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: signUpData.name,
          email: signUpData.email,
          password: signUpData.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Registration fail ho gayi");
        setLoading(false);
        return;
      }

      // Step 2: Auto sign in after registration
      const result = await signIn("credentials", {
        email: signUpData.email,
        password: signUpData.password,
        redirect: false,
      });

      setLoading(false);

      if (result?.error) {
        setSuccess("Account ban gaya! Ab sign in karein.");
        setMode("signin");
      } else {
        router.push("/");
        router.refresh();
      }
    } catch {
      setLoading(false);
      setError("Kuch galat ho gaya. Dobara try karein.");
    }
  };

  // ✅ GOOGLE SIGN IN
  const handleGoogleSignIn = () => {
    signIn("google", { callbackUrl: "/" });
  };

  return (
    <section className="min-h-screen font-serif bg-white flex flex-col items-center justify-center px-4 py-16 relative overflow-hidden">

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
        <div className="flex rounded-xl overflow-hidden border border-[rgb(44,95,124)] mb-6">
          <button
            onClick={() => { setMode("signin"); setError(""); setSuccess(""); }}
            className={`flex-1 py-3 font-semibold text-sm transition-colors duration-200
              ${mode === "signin"
                ? "bg-[rgb(44,95,124)] text-white"
                : "bg-white text-[rgb(44,95,124)] hover:bg-[rgba(44,95,124,0.06)]"
              }`}
          >
            Sign In
          </button>
          <button
            onClick={() => { setMode("signup"); setError(""); setSuccess(""); }}
            className={`flex-1 py-3 font-semibold text-sm transition-colors duration-200
              ${mode === "signup"
                ? "bg-[rgb(44,95,124)] text-white"
                : "bg-white text-[rgb(44,95,124)] hover:bg-[rgba(44,95,124,0.06)]"
              }`}
          >
            Sign Up
          </button>
        </div>

        {/* Error / Success Messages */}
        {error && (
          <div className="mb-4 px-4 py-3 rounded-md bg-red-50 border border-red-200 text-red-600 text-sm">
            ❌ {error}
          </div>
        )}
        {success && (
          <div className="mb-4 px-4 py-3 rounded-md bg-green-50 border border-green-200 text-green-600 text-sm">
            ✅ {success}
          </div>
        )}

        {/* ===== SIGN IN FORM ===== */}
        {mode === "signin" && (
          <form onSubmit={handleSignIn} className="space-y-5">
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
              <button type="button" onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[rgb(44,95,124)]">
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            <div className="text-right">
              <a href="#" className="text-sm text-[rgb(44,95,124)] hover:underline font-medium">
                Forgot Password?
              </a>
            </div>

            <button type="submit" disabled={loading}
              className="w-full bg-[rgb(44,95,124)] text-white py-3 rounded-md font-semibold hover:bg-[rgb(34,75,104)] transition-colors flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed">
              {loading ? <Loader2 size={16} className="animate-spin" /> : <ArrowRight size={16} />}
              {loading ? "Signing in..." : "Sign In"}
            </button>

            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-gray-200" />
              <span className="text-xs text-gray-400">or continue with</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>

            <button type="button" onClick={handleGoogleSignIn}
              className="w-full border-2 border-black rounded-md py-3 font-semibold text-black hover:border-[rgb(44,95,124)] hover:text-[rgb(44,95,124)] transition-colors flex items-center justify-center gap-2">
              <GoogleIcon />
              Sign in with Google
            </button>
          </form>
        )}

        {/* ===== SIGN UP FORM ===== */}
        {mode === "signup" && (
          <form onSubmit={handleSignUp} className="space-y-5">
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

            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="tel"
                placeholder="Phone Number (optional)"
                value={signUpData.phone}
                onChange={(e) => setSignUpData({ ...signUpData, phone: e.target.value })}
                className="w-full border-2 border-black rounded-md pl-10 pr-4 py-3 text-black placeholder-gray-400 focus:outline-none focus:border-[rgb(44,95,124)] transition-colors"
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password * (min 6 characters)"
                required
                value={signUpData.password}
                onChange={(e) => setSignUpData({ ...signUpData, password: e.target.value })}
                className="w-full border-2 border-black rounded-md pl-10 pr-10 py-3 text-black placeholder-gray-400 focus:outline-none focus:border-[rgb(44,95,124)] transition-colors"
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[rgb(44,95,124)]">
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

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
              <button type="button" onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[rgb(44,95,124)]">
                {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            <label className="flex items-start gap-2 text-sm text-gray-600 cursor-pointer">
              <input type="checkbox" required className="mt-1 accent-[rgb(44,95,124)]" />
              I agree to the{" "}
              <a href="/termsOfService" className="text-[rgb(44,95,124)] hover:underline font-medium">
                Terms & Conditions
              </a>
            </label>

            <button type="submit" disabled={loading}
              className="w-full bg-[rgb(44,95,124)] text-white py-3 rounded-md font-semibold hover:bg-[rgb(34,75,104)] transition-colors flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed">
              {loading ? <Loader2 size={16} className="animate-spin" /> : <ArrowRight size={16} />}
              {loading ? "Creating account..." : "Create Account"}
            </button>

            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-gray-200" />
              <span className="text-xs text-gray-400">or sign up with</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>

            <button type="button" onClick={handleGoogleSignIn}
              className="w-full border-2 border-black rounded-md py-3 font-semibold text-black hover:border-[rgb(44,95,124)] hover:text-[rgb(44,95,124)] transition-colors flex items-center justify-center gap-2">
              <GoogleIcon />
              Sign up with Google
            </button>
          </form>
        )}
      </div>

      {/* Footer note */}
      <p className="mt-8 text-sm text-gray-400 z-10">
        {mode === "signin" ? (
          <>Don&apos;t have an account?{" "}
            <button onClick={() => { setMode("signup"); setError(""); }} className="text-[rgb(44,95,124)] font-semibold hover:underline">
              Sign Up
            </button>
          </>
        ) : (
          <>Already have an account?{" "}
            <button onClick={() => { setMode("signin"); setError(""); }} className="text-[rgb(44,95,124)] font-semibold hover:underline">
              Sign In
            </button>
          </>
        )}
      </p>
    </section>
  );
}

// Google SVG Icon component
function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
    </svg>
  );
}