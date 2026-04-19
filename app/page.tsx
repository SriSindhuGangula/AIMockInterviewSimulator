import Link from "next/link";

export default function Home() {
  return (
    <div className="relative flex items-center justify-center h-screen bg-black overflow-hidden">
      
      {/* 🔲 Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* ✨ Glow Effect */}
      <div className="absolute w-[500px] h-[500px] bg-purple-600 opacity-20 blur-3xl rounded-full top-1/4 left-1/3" />

      {/* 📦 Main Card */}
      <div className="relative z-10 bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl shadow-xl px-10 py-12 text-center max-w-xl w-full">
        
        <h1 className="text-3xl font-semibold text-white mb-4">
          Virtual Intelligent Interview Simulator
        </h1>

        <p className="text-gray-400 mb-8">
          Practice job interviews with AI and boost your confidence
        </p>

        <Link
          href="/login"
          className="inline-block bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition"
        >
          Get Started
        </Link>
      </div>
    </div>
  );
}