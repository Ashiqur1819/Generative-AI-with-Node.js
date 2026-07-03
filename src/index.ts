import "dotenv/config";

import { GoogleGenAI } from "@google/genai";

const geminiApiKey = process.env.GEMINI_API_KEY;

const ai = new GoogleGenAI({ apiKey: geminiApiKey });

async function main() {
  const interaction = await ai.interactions.create({
    model: "gemini-3.5-flash",
    input: "what is node.js?",
  });
  console.log(interaction.output_text);
}

main();
