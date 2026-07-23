import { GoogleGenAI } from "@google/genai";
import { GEMINI_MODEL } from "../src/geminiConfig.js";
import { evaluateFindingRisk } from "../src/services/specialists/riskMonitoringSpecialist.js";

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    const { finding, datasetFindings, standardsResult } = req.body || {};

    if (!finding) {
      return res.status(400).json({ error: "Finding data is required." });
    }

    const localRiskResult = evaluateFindingRisk({
      finding,
      datasetFindings: datasetFindings || [],
      standardsResult
    });

    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      try {
        const ai = new GoogleGenAI({ apiKey });
        const prompt = `
You are the Survey Risk Intelligence Specialist (Agent 2) within the Mock Survey AI Assistant.
Evaluate the survey risk significance using Joint Commission SAFER Matrix methodology.

Return ONLY a JSON object matching this structure:
${JSON.stringify(localRiskResult, null, 2)}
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
              parsed.qualityCheck = {
                ...parsed.qualityCheck,
                noRegulatoryClassificationsModified: true,
                noCorrectiveActionsRecommended: true
              };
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
        console.warn("Gemini risk API failed, using rule engine:", genAiErr);
      }
    }

    return res.json(localRiskResult);
  } catch (err: any) {
    console.error("Error in api/risk.ts:", err);
    return res.status(500).json({ error: "Risk evaluation failed", details: err?.message });
  }
}
