"use client";
import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import Link from "next/link";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPass] = useState("");

  const router = useRouter();

  const handleClick = async () => {
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      console.log("Login success:", userCredential.user);
      router.push("/dashboard");
    } catch (error: any) {
      console.error("Error:", error.message);
    }
  };

  return (
    <div className="relative flex items-center justify-center h-screen bg-black overflow-hidden">

      {/* 🔲 Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* ✨ Glow Effect */}
      <div className="absolute w-[500px] h-[500px] bg-purple-600 opacity-20 blur-3xl rounded-full top-1/4 left-1/3" />

      {/* 📦 Glass Card */}
      <div className="relative z-10 bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl shadow-xl px-8 py-10 w-full max-w-md">

        {/* Title */}
        <h1 className="text-2xl font-semibold text-white text-center mb-2">
          Virtual Intelligent Interview Simulator
        </h1>

        <p className="text-gray-400 text-center mb-6">
          Practice job interviews with AI
        </p>

        {/* Email */}
        <input
          type="email"
          placeholder="Your email address"
          className="w-full mb-4 px-4 py-3 rounded-full bg-white/10 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-purple-500"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Enter your password"
          className="w-full mb-6 px-4 py-3 rounded-full bg-white/10 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-purple-500"
          value={password}
          onChange={(e) => setPass(e.target.value)}
        />

        {/* Button */}
        <button
          onClick={handleClick}
          className="w-full bg-gradient-to-r from-purple-400 to-indigo-400 text-black font-medium py-3 rounded-full hover:opacity-90 transition"
        >
          Sign In
        </button>

        {/* Footer */}
        <p className="text-sm text-center text-gray-400 mt-5">
          Don’t have an account?{" "}
          <Link href="/signup" className="text-purple-400 hover:underline">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;