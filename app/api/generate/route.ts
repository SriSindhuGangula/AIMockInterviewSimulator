import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import { db } from "@/lib/firebase";
import { collection, addDoc } from "firebase/firestore";

const genAI = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { role, experience, type, tech, userId } = await req.json();

    if (!userId) {
      throw new Error("User not authenticated");
    }

    const prompt = `
    Generate 5 interview questions only for:
    Role: ${role}
    Experience: ${experience}
    Type: ${type}
    Tech: ${tech}
    `;

    // ✅ NEW SDK WAY
    const result = await genAI.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });

    const text = result.text;

    if (!text) {
  throw new Error("No response from AI");
}
    // convert to array
    const questions = text
      .split("\n")
      .map((q) => q.replace(/^\d+\.\s*/, "").trim())
      .filter((q) => q.length > 0);

    // save to Firestore
    const docRef = await addDoc(collection(db, "interviews"), {
      role,
      experience,
      type,
      tech,
      questions,
      userId,
      createdAt: new Date(),
    });

    return NextResponse.json({
      id: docRef.id,
      questions,
    });

  } catch (error: any) {
    console.error("API ERROR:", error);

    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}