import { GoogleGenAI } from "@google/genai";
import { GEMINI_MODEL } from "../src/geminiConfig.js";
import { classifyFindingWithAgent1 } from "../src/services/specialists/standardsClassificationSpecialist.js";

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    const { observation, findingId, location } = req.body || {};

    if (!observation) {
      return res.status(400).json({ error: "Observation text is required." });
    }

    const localResult = classifyFindingWithAgent1(observation, findingId, location);

    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      try {
        const ai = new GoogleGenAI({ apiKey });
        const prompt = `
You are the Standards Classification Specialist (Agent 1) within the Mock Survey AI Assistant.
Analyze an ambulatory Joint Commission mock survey finding and determine the most appropriate regulatory classification.

Observation to classify: "${observation}"
Location context: "${location || 'Ambulatory Facility'}"

Return ONLY a JSON object matching this structure:
${JSON.stringify(localResult, null, 2)}
`;

        let retries = 2;
        while (retries >= 0) {
          try {
            const response = await ai.models.generateContent({
              model: GEMINI_MODEL,
              contents: prompt,
              config: {
                responseMimeType: "application/json",
              },
            });

            if (response.text) {
              const parsed = JSON.parse(response.text);
              parsed.findingId = findingId;
              parsed.originalFinding = observation;
              return res.json(parsed);
            }
            break;
          } catch (e) {
            if (retries === 0) throw e;
            retries--;
            await new Promise((r) => setTimeout(r, 500));
          }
        }
      } catch (genAiErr) {
        console.warn("Gemini classify API failed, using rule engine:", genAiErr);
      }
    }

    return res.json(localResult);
  } catch (err: any) {
    console.error("Error in api/classify.ts:", err);
    return res.status(500).json({ error: "Classification failed", details: err?.message });
  }
}
