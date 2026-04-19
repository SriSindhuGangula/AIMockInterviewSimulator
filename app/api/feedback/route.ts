import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { questions, answers } = await req.json();

    const prompt = `
Evaluate the following interview:

Questions:
${questions.join("\n")}

Answers:
${answers.join("\n")}

Give:
- Score out of 10
- Strengths
- Weaknesses
- Suggestions

Return ONLY JSON:
{
  "score": number,
  "strengths": [],
  "weaknesses": [],
  "suggestions": []
}
`;

    // ✅ NEW SDK WAY
    const result = await genAI.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });

    const text = result.text ?? "";

    // clean markdown if any
    const clean = text.replace(/```json|```/g, "").trim();

    let feedback;

    try {
      feedback = JSON.parse(clean);
    } catch {
      console.error("JSON parse failed:", clean);
      throw new Error("Invalid AI response format");
    }

    return NextResponse.json({ feedback });

  } catch (error: any) {
    console.error("FEEDBACK API ERROR:", error);

    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}