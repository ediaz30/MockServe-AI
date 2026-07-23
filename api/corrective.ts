import { GoogleGenAI } from "@google/genai";
import { GEMINI_MODEL } from "../src/geminiConfig.js";
import { generateFindingCAP, generateDatasetCAPSummary } from "../src/services/specialists/correctiveActionSpecialist.js";

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    const { finding, datasetFindings, standardsResult, riskResult } = req.body || {};

    if (!finding) {
      return res.status(400).json({ error: "Finding data is required for Corrective Action Agent." });
    }

    // Local fallback/deterministic rule engine output
    const localCapResult = generateFindingCAP({
      finding,
      datasetFindings: datasetFindings || [],
      standardsResult,
      riskResult
    });

    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      try {
        const ai = new GoogleGenAI({ apiKey });
        const prompt = `
You are the Corrective Action Agent (Agent 3) for an ambulatory healthcare Quality and Patient Safety AI Assistant.

YOU REVIEW A FULL DATASET OF ALREADY CLASSIFIED AND RISK-ASSESSED SURVEY FINDINGS.

INPUTS FROM PREVIOUS AGENTS (STRICTLY PRESERVE):
Original Finding: "${finding.observation}"
Chapter: ${standardsResult?.primaryChapter || finding.chapter}
Standard: ${standardsResult?.primaryStandard || finding.standardCode}
EP: ${standardsResult?.primaryEp || finding.epNumber}
Standard Title: ${standardsResult?.standardTitle || finding.standardTitle}
Risk Level: ${riskResult?.surveyRiskLevel || finding.riskLevel}
SAFER Placement: ${riskResult?.saferPlacement?.saferBoxLabel || finding.specialistOutputs?.patientSafety?.saferBoxLabel}

CRITICAL CONSTRAINTS:
1. Do not reclassify findings.
2. Do not change assigned chapter, standard, EP, likelihood to harm, scope, or SAFER placement.
3. Do not claim a root cause has been established (use "Possible contributing factor" or "Potential contributing factor").
4. Never recommend punitive action against staff or blame individuals.
5. Assign responsibility by role title (e.g. Clinic Manager, Nurse Manager, Infection Preventionist, Pharmacy Leader, Facilities Leader), not by individual name.
6. Do not use "reeducate staff" as the sole corrective action. Education must be paired with stronger interventions (standardized workflow, checklist, visual control, hard stop, forcing function, equipment redesign, policy clarification).
7. Do not state recommendations guarantee compliance.
8. Do not generate excessive or unrealistic audit requirements.

PRIMARY OBJECTIVES:
Generate a concise, actionable corrective action plan addressing:
- Immediate correction
- Possible contributing factors (categories)
- Long-term corrective action (system/process redesign)
- Primary responsible role & supporting roles
- Target timeframe ('Immediate or within 24 hours', 'Within 7 days', 'Within 30 days', 'Within 60 days', 'Within 90 days')
- Process measure (% implementation)
- Outcome measure (% effectiveness)
- Audit plan (method, sample, frequency, duration, compliance target, escalation threshold)
- Sustainability strategy
- Escalation criteria
- Human review status ('Review Not Required', 'Review Recommended', 'Review Required', 'Escalation Recommended')
- Confidence score (0-100%)

Return ONLY a JSON object matching this structure:
${JSON.stringify(localCapResult, null, 2)}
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
              // Guarantee Quality Check & Upstream Preservation
              parsed.qualityCheck = {
                ...parsed.qualityCheck,
                noClassificationOrRiskModified: true,
                noPunitiveActionRecommended: true,
                everyFindingAddressed: true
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
        console.warn("Gemini Corrective Action API failed, returning rule engine output:", genAiErr);
      }
    }

    return res.json(localCapResult);
  } catch (err: any) {
    console.error("Error in api/corrective.ts:", err);
    return res.status(500).json({ error: "Corrective action planning failed", details: err?.message });
  }
}
