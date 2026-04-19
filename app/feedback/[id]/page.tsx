"use client";
import { db } from "@/lib/firebase";
import { collection, getDocs, query, orderBy, limit } from "firebase/firestore";
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";

export default function FeedbackPage() {
  const { id } = useParams();
  const [feedback, setFeedback] = useState<any>(null);

  useEffect(() => {
    const fetchFeedback = async () => {
      const attemptsRef = collection(db, "interviews", id as string, "attempts");

      const q = query(attemptsRef, orderBy("createdAt", "desc"), limit(1));
      const snapshot = await getDocs(q);

      if (!snapshot.empty) {
        const latestAttempt = snapshot.docs[0].data();
        setFeedback(latestAttempt.feedback);
      }
    };

    fetchFeedback();
  }, [id]);

  if (!feedback) {
    return (
      <div className="relative min-h-screen bg-black flex items-center justify-center text-gray-400">
        <p className="animate-pulse text-lg">Generating AI Feedback...</p>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-black overflow-hidden text-white">

      {/* 🔲 Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* ✨ Glow */}
      <div className="absolute w-[500px] h-[500px] bg-purple-600 opacity-20 blur-3xl rounded-full top-20 left-1/3" />

      {/* 📦 Container */}
      <div className="relative z-10 max-w-3xl mx-auto p-6">

        {/* 🧠 Score Card */}
        <div className="bg-gradient-to-r from-purple-500 to-indigo-500 p-6 rounded-2xl mb-8 shadow-lg text-center">
          <h2 className="text-lg text-gray-200">Overall Score</h2>
          <p className="text-5xl font-bold mt-2">
            {feedback.score}/10
          </p>
        </div>

        {/* 📦 Glass Content */}
        <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 space-y-6">

          {/* Strengths */}
          <div>
            <h2 className="text-lg font-semibold mb-2 text-green-400">
              Strengths
            </h2>
            <ul className="space-y-1 text-gray-300">
              {feedback.strengths.map((s: string, i: number) => (
                <li key={i}>• {s}</li>
              ))}
            </ul>
          </div>

          {/* Weaknesses */}
          <div>
            <h2 className="text-lg font-semibold mb-2 text-red-400">
              Weaknesses
            </h2>
            <ul className="space-y-1 text-gray-300">
              {feedback.weaknesses.map((w: string, i: number) => (
                <li key={i}>• {w}</li>
              ))}
            </ul>
          </div>
          {/* Suggestions */}
          <div>
            <h2 className="text-lg font-semibold mb-2 text-blue-400">
              Suggestions
            </h2>
            <ul className="space-y-1 text-gray-300">
              {feedback.suggestions.map((s: string, i: number) => (
                <li key={i}>• {s}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}