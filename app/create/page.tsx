"use client";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";

function CreateInterview() {
  const [role, setRole] = useState("");
  const [experience, setExperience] = useState("");
  const [type, setType] = useState("");
  const [tech, setTech] = useState("");
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });
    return () => unsubscribe();
  }, []);

  const handleGenerate = async () => {
    const user = auth.currentUser;

    if (!user) {
      alert("Please login first");
      return;
    }

    const res = await fetch("/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        role,
        experience,
        type,
        tech,
        userId: user.uid,
      }),
    });

    if (!res.ok) {
      const text = await res.text();
      console.error("API ERROR:", text);
      return;
    }

    const data = await res.json();
    router.push(`/interview/${data.id}`);
  };

  return (
    <div className="relative min-h-screen bg-black overflow-hidden text-white">

      {/* 🔲 Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* ✨ Glow */}
      <div className="absolute w-[500px] h-[500px] bg-purple-600 opacity-20 blur-3xl rounded-full top-20 left-1/3" />

      {/* 📦 Center Container */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4">

        <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl shadow-xl p-8 w-full max-w-lg">

          {/* Title */}
          <h1 className="text-2xl font-semibold text-center mb-2">
            Create Interview
          </h1>

          <p className="text-gray-400 text-center mb-6">
            Customize your AI interview experience
          </p>

          {/* Inputs */}
          <input
            placeholder="Role (e.g. Frontend Developer)"
            onChange={(e) => setRole(e.target.value)}
            className="w-full mb-4 px-4 py-3 rounded-full bg-white/10 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-purple-500"
          />

          <input
            placeholder="Experience (e.g. 2 years)"
            onChange={(e) => setExperience(e.target.value)}
            className="w-full mb-4 px-4 py-3 rounded-full bg-white/10 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-purple-500"
          />

          <input
            placeholder="Interview Type (e.g. Technical / HR)"
            onChange={(e) => setType(e.target.value)}
            className="w-full mb-4 px-4 py-3 rounded-full bg-white/10 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-purple-500"
          />

          <input
            placeholder="Tech Stack (e.g. React, Node, MongoDB)"
            onChange={(e) => setTech(e.target.value)}
            className="w-full mb-6 px-4 py-3 rounded-full bg-white/10 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-purple-500"
          />

          {/* Button */}
          <button
            onClick={handleGenerate}
            className="w-full bg-gradient-to-r from-purple-400 to-indigo-400 text-black font-medium py-3 rounded-full hover:opacity-90 transition"
          >
            Generate Interview
          </button>
        </div>
      </div>
    </div>
  );
}

export default CreateInterview;