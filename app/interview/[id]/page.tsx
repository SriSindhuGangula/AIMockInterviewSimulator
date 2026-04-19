"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { doc, getDoc, collection, addDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useRouter } from "next/navigation";

export default function InterviewPage() {
  const { id } = useParams();
  const [questions, setQuestions] = useState<string[]>([]);
  const [currQues, setCurrQues] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [currAns, setCurrAnswer] = useState("");
  const router = useRouter();

  useEffect(() => {
    const fetchInterview = async () => {
      const refDoc = doc(db, "interviews", id as string);
      const docSnapshot = await getDoc(refDoc);

      if (docSnapshot.exists()) {
        setQuestions(docSnapshot.data().questions);
      }
    };

    fetchInterview();
  }, [id]);

  const handleFinish = async () => {
    const finalAnswers = [...answers, currAns];

    const res = await fetch("/api/feedback", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        questions,
        answers: finalAnswers,
      }),
    });

    if (!res.ok) {
      console.error(await res.text());
      return;
    }

    const data = await res.json();

    const attemptsRef = collection(db, "interviews", id as string, "attempts");

    await addDoc(attemptsRef, {
      answers: finalAnswers,
      feedback: data.feedback,
      createdAt: new Date(),
    });

    router.push(`/feedback/${id}`);
  };

  return (
    <div className="relative min-h-screen bg-black overflow-hidden text-white">

      {/* 🔲 Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* ✨ Glow */}
      <div className="absolute w-[500px] h-[500px] bg-purple-600 opacity-20 blur-3xl rounded-full top-20 left-1/3" />

      {/* 📦 Main Container */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4">

        <div className="w-full max-w-2xl bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 shadow-xl">

          {/* Header */}
          <div className="mb-6">
            <h1 className="text-xl font-semibold">
              AI Interview Session
            </h1>
            <p className="text-gray-400 text-sm">
              Question {currQues + 1} of {questions.length}
            </p>

            {/* Progress bar */}
            <div className="w-full h-2 bg-white/10 rounded mt-3">
              <div
                className="h-2 bg-gradient-to-r from-purple-400 to-indigo-400 rounded"
                style={{
                  width: `${
                    ((currQues + 1) / questions.length) * 100
                  }%`,
                }}
              />
            </div>
          </div>

          {/* Question */}
          <div className="mb-6">
            <p className="text-lg leading-relaxed">
              {questions[currQues] || "Loading question..."}
            </p>
          </div>

          {/* Answer Box */}
          <textarea
            value={currAns}
            onChange={(e) => setCurrAnswer(e.target.value)}
            placeholder="Type your answer here..."
            className="w-full h-32 px-4 py-3 rounded-xl bg-white/10 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-purple-500 resize-none"
          />

          {/* Buttons */}
          <div className="flex justify-between mt-6">

            <button
              onClick={() => {
                setAnswers((prev) => [...prev, currAns]);
                setCurrAnswer("");
                setCurrQues((prev) => prev + 1);
              }}
              disabled={currQues === questions.length - 1}
              className="bg-blue-500/80 px-5 py-2 rounded-lg hover:bg-blue-600 disabled:opacity-40"
            >
              Next
            </button>

            <button
              onClick={handleFinish}
              className="bg-gradient-to-r from-purple-400 to-indigo-400 text-black px-5 py-2 rounded-lg font-medium hover:opacity-90"
            >
              Finish Interview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}