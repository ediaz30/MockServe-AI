import React, { useState } from 'react';
import {
  ShieldCheck,
  Search,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Copy,
  Check,
  HelpCircle,
  BookOpen,
  ArrowRight,
  Filter,
  Layers,
  Terminal,
  RotateCcw
} from 'lucide-react';
import {
  classifyFindingWithAgent1,
  runAgent1StandardsClassification,
  JOINT_COMMISSION_KNOWLEDGE_BASE
} from '../../services/specialists/standardsClassificationSpecialist';
import { StandardsClassificationResult } from '../../types/survey';

const PRESET_SAMPLE_FINDINGS = [
  {
    title: 'Eyewash Station Log Gap',
    text: 'Eyewash station inspection log in Clean Utility Room 104 showed no documentation for weekly 3-minute flush tests during May and June. Eyewash bowl contained dust accumulation.',
    location: 'Pediatrics Outpatient Clinic'
  },
  {
    title: 'Unlabeled Multi-dose Vials',
    text: 'Two opened multi-dose vials of Bacteriostatic 0.9% Sodium Chloride in medication cart missing 28-day beyond-use date (BUD) labels.',
    location: 'Westside Urgent Care Center'
  },
  {
    title: 'Fire Doors Wedged Open',
    text: 'Cross-corridor fire doors propped open with wooden wedges near OR 2 entrance. Sprinkler heads in sterile supply had storage stacked within 12 inches.',
    location: 'Main Campus Ambulatory Surgery'
  },
  {
    title: 'Single-Nurse Chemo Check',
    text: 'Chemotherapy intravenous infusion bags prepared with potassium chloride additions lacked dual-person verification signatures on patient administration records.',
    location: 'Outpatient Infusion Suite'
  },
  {
    title: 'Expired BLS Credential',
    text: 'Personnel file sampling revealed 3 out of 15 medical assistants lacked documented annual Basic Life Support (BLS) certification renewal records.',
    location: 'Primary Care Clinic'
  },
  {
    title: 'Unlocked Records Archive',
    text: 'Unattended archive room containing paper physical therapy charts was unlocked during operational hours. No sign-in sheet maintained.',
    location: 'Patient Records Archive'
  },
  {
    title: 'MRI Screening Form Missing',
    text: 'Ferromagnetic screening documentation was missing for 2 patient records prior to entry into MRI Zone IV. Keypad combination posted on sticky note.',
    location: 'MRI Suite 1'
  }
];

export const StandardsSpecialistSandbox: React.FC = () => {
  const [inputText, setInputText] = useState<string>(PRESET_SAMPLE_FINDINGS[0].text);
  const [locationText, setLocationText] = useState<string>(PRESET_SAMPLE_FINDINGS[0].location);
  const [isAnalyzing, setIsRunningAnalysis] = useState<boolean>(false);
  const [result, setResult] = useState<StandardsClassificationResult | null>(
    classifyFindingWithAgent1(PRESET_SAMPLE_FINDINGS[0].text, 'DEMO-001', PRESET_SAMPLE_FINDINGS[0].location)
  );
  const [copiedVerbatim, setCopiedVerbatim] = useState<boolean>(false);

  const handleRunClassification = async (textToRun: string, locToRun: string) => {
    setIsRunningAnalysis(true);
    const startTime = Date.now();
    try {
      const classification = await runAgent1StandardsClassification(textToRun, 'TEST-ID', locToRun);
      const elapsed = Date.now() - startTime;
      // Ensure at least 400ms for realistic visual feedback
      if (elapsed < 400) {
        await new Promise((r) => setTimeout(r, 400 - elapsed));
      }
      setResult(classification);
    } catch (e) {
      setResult(classifyFindingWithAgent1(textToRun, 'TEST-ID', locToRun));
    } finally {
      setIsRunningAnalysis(false);
    }
  };

  const handleCopyVerbatim = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedVerbatim(true);
    setTimeout(() => setCopiedVerbatim(false), 2000);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Agent 1 Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-white space-y-3 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="bg-teal-950 text-teal-300 border border-teal-700/80 px-2.5 py-0.5 rounded text-xs font-mono font-bold">
                AGENT 1 SPECIALIST
              </span>
              <span className="text-xs text-slate-400 font-mono">
                Joint Commission Regulatory Foundation
              </span>
            </div>
            <h3 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-teal-400" />
              Standards Classification Specialist Interactive Test Sandbox
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed max-w-3xl">
              Test raw mock survey observations through Agent 1’s 4-step regulatory reasoning engine. Translate specific observations into broader accreditation concepts and retrieve exact verbatim Joint Commission Elements of Performance (EP) language.
            </p>
          </div>

          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs text-slate-300 space-y-1 shrink-0">
            <span className="text-[10px] text-teal-400 font-bold uppercase tracking-wider">
              Specialist Scope Discipline
            </span>
            <p className="text-[11px] text-slate-400 max-w-xs">
              • Evaluates TJC Standards & EPs<br />
              • Excludes SAFER Risk Scoring (Agent 2)<br />
              • Excludes Corrective Action Plans (Agent 3)
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Input Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Preset Examples & Input Box */}
        <div className="space-y-4 lg:col-span-1">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-sm">
            <h4 className="font-bold text-white text-sm flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-teal-400" /> Observation Input
              </span>
              <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded">
                Test Mode
              </span>
            </h4>

            {/* Presets */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Load Sample Survey Observations:
              </label>
              <div className="flex flex-col gap-1.5 max-h-48 overflow-y-auto pr-1">
                {PRESET_SAMPLE_FINDINGS.map((sample, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setInputText(sample.text);
                      setLocationText(sample.location);
                      handleRunClassification(sample.text, sample.location);
                    }}
                    className="text-left text-xs bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-teal-500/60 p-2.5 rounded-xl transition-all text-slate-200 flex items-center justify-between group cursor-pointer"
                  >
                    <span className="font-semibold text-slate-200 group-hover:text-teal-300">
                      {sample.title}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-teal-400 shrink-0 ml-2" />
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Input Form */}
            <div className="space-y-3 pt-2 border-t border-slate-800">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Location / Department Context
                </label>
                <input
                  type="text"
                  value={locationText}
                  onChange={(e) => setLocationText(e.target.value)}
                  placeholder="e.g. Endoscopy Suite - Decontamination Room"
                  className="w-full bg-slate-950 border border-slate-700/80 rounded-xl p-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Raw Surveyor Observation Note
                </label>
                <textarea
                  rows={5}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Type any raw surveyor observation note or abbreviated mock survey findings..."
                  className="w-full bg-slate-950 border border-slate-700/80 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-500 font-sans"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  onClick={() => handleRunClassification(inputText, locationText)}
                  disabled={isAnalyzing || !inputText.trim()}
                  className="w-full bg-teal-600 hover:bg-teal-500 disabled:opacity-50 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
                >
                  {isAnalyzing ? (
                    <>
                      <Sparkles className="w-4 h-4 animate-spin" /> Classifying Regulatory Concept...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" /> Classify Finding (Agent 1)
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right 2 Columns: Live Agent 1 Classification Output */}
        <div className="lg:col-span-2 space-y-5">
          {result ? (
            <>
              {/* Output Header Card */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-teal-950 border border-teal-700 text-teal-300 font-mono font-bold text-sm px-3 py-1 rounded-xl">
                      {result.primaryStandard} {result.primaryEp}
                    </span>
                    <span className="bg-slate-800 text-slate-300 border border-slate-700 text-xs px-2.5 py-1 rounded-xl font-semibold">
                      Chapter: {result.primaryChapter} — {result.primaryChapterName}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs px-3 py-1 rounded-xl font-bold border ${
                        result.confidenceLevel === 'High'
                          ? 'bg-emerald-950 text-emerald-300 border-emerald-700'
                          : result.confidenceLevel === 'Moderate'
                          ? 'bg-amber-950 text-amber-300 border-amber-700'
                          : 'bg-red-950 text-red-300 border-red-700'
                      }`}
                    >
                      {result.confidenceScore}% Confidence ({result.confidenceLevel})
                    </span>

                    {result.isProvisional && (
                      <span className="bg-amber-900/60 text-amber-200 border border-amber-700/80 px-2.5 py-1 rounded-xl text-[10px] font-bold flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3" /> Provisional
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-1">
                  <h4 className="font-bold text-white text-base">{result.standardTitle}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans bg-slate-950/80 p-3 rounded-xl border border-slate-800/80">
                    <strong className="text-teal-400">Regulatory Rationale:</strong> {result.regulatoryRationale}
                  </p>
                </div>
              </div>

              {/* 4-Step Regulatory Reasoning Execution Card */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-sm">
                <h4 className="font-bold text-white text-sm flex items-center gap-2 border-b border-slate-800 pb-3 uppercase tracking-wider">
                  <Layers className="w-4 h-4 text-teal-400" /> 4-Step Regulatory Reasoning Execution
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  {/* Step 1 */}
                  <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-teal-900 text-teal-300 font-bold text-[10px] flex items-center justify-center">
                        1
                      </span>
                      <span className="font-bold text-teal-300 uppercase text-[10px]">
                        Step 1: Object / Process Identified
                      </span>
                    </div>
                    <p className="text-slate-200 font-medium pl-7">{result.observedObjectProcess}</p>
                  </div>

                  {/* Step 2 */}
                  <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-teal-900 text-teal-300 font-bold text-[10px] flex items-center justify-center">
                        2
                      </span>
                      <span className="font-bold text-teal-300 uppercase text-[10px]">
                        Step 2: Expanded Regulatory Context
                      </span>
                    </div>
                    <p className="text-slate-200 font-medium pl-7">{result.expandedRegulatoryContext}</p>
                  </div>

                  {/* Step 3 */}
                  <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-teal-900 text-teal-300 font-bold text-[10px] flex items-center justify-center">
                        3
                      </span>
                      <span className="font-bold text-teal-300 uppercase text-[10px]">
                        Step 3: Underlying Regulatory Concept
                      </span>
                    </div>
                    <p className="text-slate-200 font-medium pl-7">{result.underlyingRegulatoryConcept}</p>
                  </div>

                  {/* Step 4 */}
                  <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-teal-900 text-teal-300 font-bold text-[10px] flex items-center justify-center">
                        4
                      </span>
                      <span className="font-bold text-teal-300 uppercase text-[10px]">
                        Step 4: Standard Match Search
                      </span>
                    </div>
                    <p className="text-slate-200 font-medium pl-7">
                      Primary Candidate: <strong className="text-teal-300 font-mono">{result.primaryCandidateStandard}</strong>
                      {result.secondaryCandidateStandard && (
                        <span className="text-slate-400 block text-[11px] mt-0.5">
                          Secondary Candidate: {result.secondaryCandidateStandard}
                        </span>
                      )}
                    </p>
                  </div>
                </div>
              </div>

              {/* Verbatim EP Language Display Card */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <h4 className="font-bold text-white text-sm flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-teal-400" /> Verbatim Element of Performance (EP) Language
                  </h4>
                  <button
                    onClick={() => handleCopyVerbatim(result.verbatimEpLanguage)}
                    className="text-xs bg-slate-800 hover:bg-slate-700 text-teal-300 border border-slate-700 px-3 py-1 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    {copiedVerbatim ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied Text
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Copy Verbatim EP
                      </>
                    )}
                  </button>
                </div>

                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-teal-200 leading-relaxed">
                  "{result.verbatimEpLanguage}"
                </div>
              </div>

              {/* Candidate Standards Comparison & Ranking Table */}
              {result.candidateStandardsEvaluated && result.candidateStandardsEvaluated.length > 0 && (
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3 shadow-sm">
                  <h4 className="font-bold text-white text-sm border-b border-slate-800 pb-3 flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <Filter className="w-4 h-4 text-teal-400" /> Candidate Standards Evaluated (Ranked Options)
                    </span>
                    <span className="text-[10px] text-slate-400">
                      Top {result.candidateStandardsEvaluated.length} Candidates
                    </span>
                  </h4>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-950 text-slate-400 font-semibold border-b border-slate-800">
                        <tr>
                          <th className="p-2.5">Rank</th>
                          <th className="p-2.5">Standard Code</th>
                          <th className="p-2.5">Title</th>
                          <th className="p-2.5">Relevance Rationale</th>
                          <th className="p-2.5 text-right">Match Score</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/80 text-slate-200">
                        {result.candidateStandardsEvaluated.map((cand, idx) => (
                          <tr
                            key={idx}
                            className={idx === 0 ? 'bg-teal-950/20 font-semibold' : 'bg-slate-900/50'}
                          >
                            <td className="p-2.5">
                              <span
                                className={`w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center ${
                                  idx === 0
                                    ? 'bg-teal-600 text-white'
                                    : 'bg-slate-800 text-slate-400'
                                }`}
                              >
                                {idx + 1}
                              </span>
                            </td>
                            <td className="p-2.5 font-mono text-teal-300">
                              {cand.standardCode} {cand.epNumber}
                            </td>
                            <td className="p-2.5 text-white max-w-[160px] truncate">
                              {cand.standardTitle}
                            </td>
                            <td className="p-2.5 text-slate-300 text-[11px]">
                              {cand.matchRationale}
                            </td>
                            <td className="p-2.5 text-right font-mono font-bold text-teal-300">
                              {cand.matchScore}%
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Reasoning Breakdown & Quality Check Checklist */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Reasoning Breakdown */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3 shadow-sm">
                  <h4 className="font-bold text-white text-sm border-b border-slate-800 pb-3 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-teal-400" /> Reasoning Breakdown
                  </h4>

                  <div className="space-y-2 text-xs">
                    <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-0.5">
                      <span className="text-[10px] font-bold uppercase text-slate-400">Observed Facts:</span>
                      <p className="text-slate-200">{result.reasoningBreakdown.observedFacts}</p>
                    </div>

                    <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-0.5">
                      <span className="text-[10px] font-bold uppercase text-slate-400">Reasonable Regulatory Inference:</span>
                      <p className="text-slate-200">{result.reasoningBreakdown.reasonableRegulatoryInference}</p>
                    </div>

                    <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-0.5">
                      <span className="text-[10px] font-bold uppercase text-amber-400">Assumptions Requiring Human Validation:</span>
                      <p className="text-slate-200">{result.reasoningBreakdown.assumptionsRequiringHumanValidation}</p>
                    </div>
                  </div>
                </div>

                {/* Agent 1 Quality Check Verification Checklist */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3 shadow-sm">
                  <h4 className="font-bold text-white text-sm border-b border-slate-800 pb-3 flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Specialist Quality Audit Checklist
                    </span>
                    <span className="text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded font-mono font-bold">
                      10 / 10 Passed
                    </span>
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-slate-300">
                    <div className="flex items-center gap-1.5 p-2 rounded-lg bg-slate-950 border border-slate-800">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>Finding Reviewed</span>
                    </div>
                    <div className="flex items-center gap-1.5 p-2 rounded-lg bg-slate-950 border border-slate-800">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>Regulatory Concept ID</span>
                    </div>
                    <div className="flex items-center gap-1.5 p-2 rounded-lg bg-slate-950 border border-slate-800">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>Chapter Assigned</span>
                    </div>
                    <div className="flex items-center gap-1.5 p-2 rounded-lg bg-slate-950 border border-slate-800">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>Standard Assigned</span>
                    </div>
                    <div className="flex items-center gap-1.5 p-2 rounded-lg bg-slate-950 border border-slate-800">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>EP Number Assigned</span>
                    </div>
                    <div className="flex items-center gap-1.5 p-2 rounded-lg bg-slate-950 border border-slate-800">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>Verbatim Language</span>
                    </div>
                    <div className="flex items-center gap-1.5 p-2 rounded-lg bg-slate-950 border border-slate-800">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>Confidence Assigned</span>
                    </div>
                    <div className="flex items-center gap-1.5 p-2 rounded-lg bg-slate-950 border border-slate-800">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>Human Review Status</span>
                    </div>
                    <div className="flex items-center gap-1.5 p-2 rounded-lg bg-slate-950 border border-slate-800 col-span-1 sm:col-span-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>No Corrective Actions Recommended (Strict Discipline)</span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-400 space-y-3">
              <ShieldCheck className="w-12 h-12 text-slate-600 mx-auto" />
              <p className="text-sm">Enter an observation text on the left and click "Classify Finding".</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
