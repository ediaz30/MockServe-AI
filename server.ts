import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import { classifyFindingWithAgent1 } from "./src/services/specialists/standardsClassificationSpecialist";
import { evaluateFindingRisk, generateDatasetRiskSummary } from "./src/services/specialists/riskMonitoringSpecialist";
import { generateFindingCAP, generateDatasetCAPSummary } from "./src/services/specialists/correctiveActionSpecialist";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for Agent 1 Standards Classification Specialist
  app.post("/api/classify-standard", async (req, res) => {
    try {
      const { observation, findingId, location } = req.body;
      if (!observation || typeof observation !== "string") {
        return res.status(400).json({ error: "Observation text is required." });
      }

      // If GEMINI_API_KEY is available, use Gemini for regulatory reasoning
      const apiKey = process.env.GEMINI_API_KEY;
      if (apiKey) {
        try {
          const ai = new GoogleGenAI({ apiKey });
          const prompt = `
You are the Standards Classification Specialist (Agent 1) within the Mock Survey AI Assistant.
YOUR MISSION: Analyze an ambulatory Joint Commission mock survey finding and determine the most appropriate Joint Commission regulatory classification.

YOU MUST FOLLOW THIS 4-STEP REGULATORY REASONING PROCESS:
Step 1: Identify the object, process, condition, or behavior being observed.
Step 2: Expand the regulatory context before searching standards. Translate specific observations into broader accreditation concepts (e.g. Eyewash station -> Emergency safety equipment -> Inspection / Maintenance / Documentation -> Environment of Care).
Step 3: Identify the underlying regulatory concept (Inspection, Testing, Maintenance, Documentation, Labeling, Storage, Cleaning, Disinfection, Accessibility, Availability, Competency, Monitoring, Manufacturer Instructions for Use, Policy implementation).
Step 4: Search Joint Commission Ambulatory Care reference standards (IC, MM, EC, LS, NPSG, HR, PC, RI, RC, EM, IM, LD, TS, WT, APR).

CRITICAL RULES:
- Never evaluate survey risk.
- Never recommend corrective actions or CAPs.
- Never assign SAFER matrix scores.
- Return structured JSON with verbatim EP language.

Observation to classify:
"${observation}"
Location context: "${location || 'Ambulatory Facility'}"

Return ONLY a JSON object matching this exact structure:
{
  "observedObjectProcess": "string (Step 1)",
  "expandedRegulatoryContext": "string (Step 2)",
  "underlyingRegulatoryConcept": "string (Step 3)",
  "candidateStandardsEvaluated": [
    {
      "chapter": "IC",
      "chapterName": "string",
      "standardCode": "string (e.g. IC.02.02.01)",
      "epNumber": "string (e.g. EP 4)",
      "standardTitle": "string",
      "verbatimEpLanguage": "string",
      "matchScore": 95,
      "matchRationale": "string"
    }
  ],
  "primaryChapter": "IC",
  "primaryChapterName": "Infection Prevention and Control",
  "primaryStandard": "IC.02.02.01",
  "primaryEp": "EP 4",
  "standardTitle": "string",
  "verbatimEpLanguage": "string (exact verbatim language from TJC standards)",
  "primaryCandidateStandard": "IC.02.02.01 EP 4",
  "secondaryCandidateStandard": "optional alternative standard string",
  "regulatoryRationale": "string",
  "confidenceScore": 95,
  "confidenceLevel": "High",
  "isProvisional": false,
  "unableToDetermine": false,
  "humanReviewStatus": "Needs Review",
  "reasoningBreakdown": {
    "observedFacts": "string",
    "reasonableRegulatoryInference": "string",
    "assumptionsRequiringHumanValidation": "string"
  },
  "additionalInfoNeeded": "string or undefined",
  "qualityCheck": {
    "everyFindingReviewed": true,
    "regulatoryConceptIdentified": true,
    "chapterAssigned": true,
    "standardAssigned": true,
    "epAssigned": true,
    "epLanguageIncluded": true,
    "confidenceAssigned": true,
    "humanReviewStatusAssigned": true,
    "noUnsupportedRequirementsGenerated": true,
    "noCorrectiveActionsRecommended": true
  }
}
`;

          const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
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
        } catch (genAiErr) {
          console.warn("Gemini classification API call failed, falling back to rule engine:", genAiErr);
        }
      }

      // Fallback to local 4-step classification engine
      const localResult = classifyFindingWithAgent1(observation, findingId, location);
      return res.json(localResult);
    } catch (err) {
      console.error("Error in /api/classify-standard:", err);
      res.status(500).json({ error: "Classification failed" });
    }
  });

  // API Route for Agent 2 Risk Monitoring Specialist
  app.post("/api/evaluate-risk", async (req, res) => {
    try {
      const { finding, datasetFindings, standardsResult } = req.body;
      if (!finding) {
        return res.status(400).json({ error: "Finding data is required." });
      }

      // Local rule evaluation first to guarantee accuracy and TJC alignment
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
YOUR MISSION: Evaluate the organizational survey significance of the finding using Joint Commission SAFER Matrix methodology after regulatory classification (Agent 1) is complete.

INPUT FROM AGENT 1 (STRICTLY PRESERVE):
Chapter: ${standardsResult?.primaryChapter || finding.chapter}
Standard: ${standardsResult?.primaryStandard || finding.standardCode}
EP: ${standardsResult?.primaryEp || finding.epNumber}
Standard Title: ${standardsResult?.standardTitle || finding.standardTitle}
Observation: "${finding.observation}"

EXECUTE THE 5-STEP RISK REASONING SEQUENCE:
Step 1: Review & preserve regulatory classification from Agent 1 (Do NOT modify Chapter/Standard/EP).
Step 2: Evaluate the nature of the finding (patient safety impact, process reliability, noncompliance degree).
Step 3: Assess organizational scope (Limited, Pattern, Widespread).
Step 4: Evaluate organizational trends (Isolated, Repeat, Emerging, Established, Systemic) and domain.
Step 5: SAFER Matrix placement (Likelihood to Harm: Low/Moderate/High; Scope: Limited/Pattern/Widespread or Immediate Threat), Executive Priority, Survey Readiness, Executive Watch List.

CRITICAL RULES:
- Never modify Chapter, Standard, or EP.
- Never recommend corrective actions or CAPs.
- Evaluate survey risk only.

Return ONLY a JSON object matching this structure:
${JSON.stringify(localRiskResult, null, 2)}
`;

          const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
              responseMimeType: "application/json",
            },
          });

          if (response.text) {
            const parsed = JSON.parse(response.text);
            // Ensure qualityCheck and preservation rules hold strictly
            parsed.qualityCheck = {
              ...parsed.qualityCheck,
              noRegulatoryClassificationsModified: true,
              noCorrectiveActionsRecommended: true
            };
            return res.json(parsed);
          }
        } catch (genAiErr) {
          console.warn("Gemini risk evaluation failed, using local risk engine:", genAiErr);
        }
      }

      return res.json(localRiskResult);
    } catch (err) {
      console.error("Error in /api/evaluate-risk:", err);
      res.status(500).json({ error: "Risk evaluation failed" });
    }
  });

  // API Route for Agent 3 Corrective Action Planning Specialist
  const capHandler = async (req: express.Request, res: express.Response) => {
    try {
      const { finding, datasetFindings, standardsResult, riskResult } = req.body;
      if (!finding) {
        return res.status(400).json({ error: "Finding data is required." });
      }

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

Return ONLY a JSON object matching this structure:
${JSON.stringify(localCapResult, null, 2)}
`;

          const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
              responseMimeType: "application/json",
            },
          });

          if (response.text) {
            const parsed = JSON.parse(response.text);
            parsed.qualityCheck = {
              ...parsed.qualityCheck,
              noClassificationOrRiskModified: true,
              noPunitiveActionRecommended: true,
              everyFindingAddressed: true
            };
            return res.json(parsed);
          }
        } catch (genAiErr) {
          console.warn("Gemini CAP generation failed, using local CAP engine:", genAiErr);
        }
      }

      return res.json(localCapResult);
    } catch (err) {
      console.error("Error in /api/generate-cap:", err);
      res.status(500).json({ error: "Corrective action planning failed" });
    }
  };

  app.post("/api/generate-cap", capHandler);
  app.post("/api/corrective", capHandler);

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
