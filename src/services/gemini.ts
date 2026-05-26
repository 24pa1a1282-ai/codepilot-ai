import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

const genAI = new GoogleGenerativeAI(apiKey);

const model = genAI.getGenerativeModel({
  model: "gemini-1.5-flash-latest",
});

export async function analyzeCode(code: string) {
  const prompt = `
Analyze the following code.

Explain what it does.
Find bugs if any.
Suggest improvements.

Code:
${code}
`;

  const result = await model.generateContent(prompt);

  return result.response.text();
}