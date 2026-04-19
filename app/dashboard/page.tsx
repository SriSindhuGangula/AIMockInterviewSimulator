"use client";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { useRouter } from "next/navigation";
import { auth, db } from "@/lib/firebase";
import { useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import useAuthGuard from "@/hooks/useAuthGuard"
export default function Dashboard() {
  const [interviews, setInterviews] = useState<any[]>([]);
  const [user, setUser] = useState<any>(null);
  const router = useRouter();
const loading = useAuthGuard();
  useEffect(() => {
  const fetchData = async () => {
    const currentUser = auth.currentUser;

    if (!currentUser) return;

    setUser(currentUser);

    const q = query(
      collection(db, "interviews"),
      where("userId", "==", currentUser.uid)
    );

    const dataSnapshot = await getDocs(q);

    const data = await Promise.all(
      dataSnapshot.docs.map(async (docItem) => {
        const interviewData = {
          id: docItem.id,
          ...docItem.data(),
        };

        const attemptsRef = collection(
          db,
          "interviews",
          docItem.id,
          "attempts"
        );

        const attemptsSnap = await getDocs(attemptsRef);
        const attempts = attemptsSnap.docs.map((doc) => doc.data());

        const getTime = (t: any) =>
          t?.toDate ? t.toDate().getTime() : new Date(t).getTime();

        attempts.sort(
          (a, b) => getTime(a.createdAt) - getTime(b.createdAt)
        );

        const latest = attempts[attempts.length - 1];
        const prev = attempts[attempts.length - 2];

        return {
          ...interviewData,
          latestScore: latest?.feedback?.score ?? null,
          prevScore: prev?.feedback?.score ?? null,
        };
      })
    );

    setInterviews(data);
  };

  if (!loading) {
    fetchData();
  }
}, [loading]);
  const handleLogout = async () => {
    await signOut(auth);
    router.push("/login");
  };



  return (
    <div className="relative min-h-screen bg-black overflow-hidden text-white">

      {/* 🔲 Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* ✨ Glow */}
      <div className="absolute w-[500px] h-[500px] bg-purple-600 opacity-20 blur-3xl rounded-full top-20 left-1/3" />

      {/* 🧠 Main Container */}
      <div className="relative z-10 max-w-6xl mx-auto p-6">

        {/* 🔝 Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-semibold">
            Welcome to Dashboard
          </h1>

          <div className="flex gap-3">
            {/* Create Interview */}
            <button
              onClick={() => router.push("/create")}
              className="bg-gradient-to-r from-purple-400 to-indigo-400 text-black px-4 py-2 rounded-lg font-medium hover:opacity-90"
            >
              + Create Interview
            </button>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="bg-red-500/80 px-4 py-2 rounded-lg hover:bg-red-600"
            >
              Logout
            </button>
          </div>
        </div>

        {/* 📦 Glass Section */}
        <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 shadow-lg">

          <h2 className="text-xl mb-6 text-gray-300">Your Interviews</h2>

          {interviews.length === 0 ? (
            <p className="text-gray-500 text-center">
              No interviews yet. Create one 🚀
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

              {interviews.map((item) => (
                <div
                  key={item.id}
                  className="bg-white/5 border border-white/10 rounded-xl p-5 hover:border-purple-400 transition"
                >
                  <h3 className="text-lg font-semibold mb-1">
                    {item.role}
                  </h3>

                  <p className="text-sm text-gray-400 mb-3">
                    {item.tech}
                  </p>

                  <p className="text-sm text-gray-300">
                    Score: {item.latestScore ?? "N/A"}
                  </p>

                  {item.prevScore !== null && (
                    <p className="text-sm text-green-400">
                      Improvement: {item.prevScore} → {item.latestScore} (
                      {item.latestScore - item.prevScore > 0 ? "+" : ""}
                      {item.latestScore - item.prevScore})
                    </p>
                  )}

                  {/* Buttons */}
                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={() => router.push(`/feedback/${item.id}`)}
                      className="flex-1 bg-blue-500/80 py-2 rounded-lg text-sm hover:bg-blue-600"
                    >
                      Feedback
                    </button>

                    <button
                      onClick={() => router.push(`/interview/${item.id}`)}
                      className="flex-1 bg-green-500/80 py-2 rounded-lg text-sm hover:bg-green-600"
                    >
                      Retake
                    </button>
                  </div>
                </div>
              ))}

            </div>
          )}
        </div>
      </div>
    </div>
  );
}