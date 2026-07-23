import React, { useState } from 'react';
import {
  Download,
  Printer,
  FileSpreadsheet,
  CheckCircle2,
  ShieldCheck,
  Building,
  FileText,
  Calendar,
  Sparkles,
  UserCheck
} from 'lucide-react';
import { Finding, TJCStandardSummary } from '../../types/survey';

interface ExportReportingProps {
  findings: Finding[];
  chapterSummaries: TJCStandardSummary[];
}

export const ExportReporting: React.FC<ExportReportingProps> = ({
  findings,
  chapterSummaries,
}) => {
  const [includeExecutiveSummary, setIncludeExecutiveSummary] = useState(true);
  const [includeSaferMatrix, setIncludeSaferMatrix] = useState(true);
  const [includeCAP, setIncludeCAP] = useState(true);
  const [includeChapterScorecard, setIncludeChapterScorecard] = useState(true);
  const [downloadToast, setDownloadToast] = useState<string | null>(null);

  const handleSimulatedDownload = (format: string) => {
    setDownloadToast(`Generating and downloading ${format}...`);
    setTimeout(() => {
      setDownloadToast(null);
    }, 3000);
  };

  const highRiskCount = findings.filter(
    (f) => f.riskLevel === 'High Risk' || f.riskLevel === 'Immediate Threat'
  ).length;

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-white space-y-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-teal-400">
          <Download className="w-4 h-4" /> Workflow Step 6: Export & Reporting
        </div>
        <h2 className="text-2xl font-bold tracking-tight">Joint Commission Executive Report Builder</h2>
        <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
          Generate formal accreditation compliance reports formatted for Quality Committees, Clinical Department Chairs, and Joint Commission Mock Survey Leaders.
        </p>
      </div>

      {/* Toast Feedback */}
      {downloadToast && (
        <div className="bg-teal-950 border border-teal-600 text-teal-200 p-4 rounded-xl flex items-center justify-between text-xs animate-fade-in shadow-lg">
          <div className="flex items-center gap-2 font-semibold">
            <CheckCircle2 className="w-4 h-4 text-teal-400 animate-spin" />
            {downloadToast}
          </div>
          <span className="text-teal-400 font-mono">100% Rendered</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Customization Controls */}
        <div className="space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-sm">
            <h3 className="font-bold text-white text-base flex items-center gap-2 border-b border-slate-800 pb-3">
              <FileText className="w-4 h-4 text-teal-400" /> Report Section Configuration
            </h3>

            <div className="space-y-3 text-xs">
              <label className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 cursor-pointer">
                <span className="font-semibold text-slate-200">1. Executive Summary & KPIs</span>
                <input
                  type="checkbox"
                  checked={includeExecutiveSummary}
                  onChange={(e) => setIncludeExecutiveSummary(e.target.checked)}
                  className="rounded bg-slate-800 border-slate-700 text-teal-500 focus:ring-0 cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 cursor-pointer">
                <span className="font-semibold text-slate-200">2. SAFER™ Risk Matrix Analysis</span>
                <input
                  type="checkbox"
                  checked={includeSaferMatrix}
                  onChange={(e) => setIncludeSaferMatrix(e.target.checked)}
                  className="rounded bg-slate-800 border-slate-700 text-teal-500 focus:ring-0 cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 cursor-pointer">
                <span className="font-semibold text-slate-200">3. Corrective Action Plans (CAP)</span>
                <input
                  type="checkbox"
                  checked={includeCAP}
                  onChange={(e) => setIncludeCAP(e.target.checked)}
                  className="rounded bg-slate-800 border-slate-700 text-teal-500 focus:ring-0 cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 cursor-pointer">
                <span className="font-semibold text-slate-200">
                  4. TJC Chapter Compliance Scorecard
                </span>
                <input
                  type="checkbox"
                  checked={includeChapterScorecard}
                  onChange={(e) => setIncludeChapterScorecard(e.target.checked)}
                  className="rounded bg-slate-800 border-slate-700 text-teal-500 focus:ring-0 cursor-pointer"
                />
              </label>
            </div>
          </div>

          {/* Export Action Buttons */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3 shadow-sm">
            <h3 className="font-bold text-white text-base border-b border-slate-800 pb-3">
              Export Formats
            </h3>

            <button
              onClick={() => handleSimulatedDownload('Official PDF Executive Brief')}
              className="w-full bg-teal-600 hover:bg-teal-500 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
            >
              <Download className="w-4 h-4" /> Download PDF Report
            </button>

            <button
              onClick={() => handleSimulatedDownload('Excel Findings Master Log (.xlsx)')}
              className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <FileSpreadsheet className="w-4 h-4 text-emerald-400" /> Export Excel Master Dataset
            </button>

            <button
              onClick={() => window.print()}
              className="w-full bg-slate-950 hover:bg-slate-900 text-teal-300 border border-teal-800 font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Printer className="w-4 h-4" /> Print Formatted Brief
            </button>
          </div>
        </div>

        {/* Right 2 Columns: Live Formal Report Document Preview */}
        <div className="lg:col-span-2 bg-slate-950 border border-slate-800 rounded-2xl p-8 text-slate-200 space-y-6 shadow-2xl">
          {/* Official Document Header */}
          <div className="border-b-2 border-teal-600 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-teal-400" />
                <h1 className="font-extrabold text-xl text-white tracking-tight">
                  JOINT COMMISSION AMBULATORY MOCK SURVEY REPORT
                </h1>
              </div>
              <p className="text-xs text-slate-400 font-mono">
                CONFIDENTIAL — HEALTHCARE QUALITY & ACCREDITATION AUDIT
              </p>
            </div>

            <div className="text-right text-xs">
              <p className="font-bold text-white">Main Campus Health System</p>
              <p className="text-slate-400">Survey Cycle: Q3 2026</p>
            </div>
          </div>

          {/* Section 1: Executive Summary */}
          {includeExecutiveSummary && (
            <div className="space-y-3">
              <h3 className="font-bold text-teal-300 text-sm border-b border-slate-800 pb-1 uppercase tracking-wider">
                1. Executive Summary & Readiness Overview
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-sans">
                During the July 2026 Joint Commission Ambulatory Health Care (AHC) mock survey, 8 total clinical observations were recorded across 5 ambulatory units. The overall Accreditation Readiness Index is evaluated at <strong className="text-white">88.4%</strong>.
              </p>

              <div className="grid grid-cols-3 gap-2 text-center text-xs pt-1">
                <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-400">Total Observations</span>
                  <p className="font-bold text-white text-base mt-0.5">{findings.length}</p>
                </div>
                <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-400">High Risk / ITL</span>
                  <p className="font-bold text-amber-400 text-base mt-0.5">{highRiskCount}</p>
                </div>
                <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-400">Compliance Index</span>
                  <p className="font-bold text-teal-300 text-base mt-0.5">88.4%</p>
                </div>
              </div>
            </div>
          )}

          {/* Section 2: SAFER Matrix Breakdown */}
          {includeSaferMatrix && (
            <div className="space-y-3">
              <h3 className="font-bold text-teal-300 text-sm border-b border-slate-800 pb-1 uppercase tracking-wider">
                2. SAFER™ Risk Profile Summary
              </h3>
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-2 text-xs">
                <div className="flex justify-between font-bold text-white">
                  <span>High Likelihood / Pattern Scope:</span>
                  <span className="text-amber-400">3 Observations</span>
                </div>
                <div className="flex justify-between font-bold text-white">
                  <span>High Likelihood / Widespread Scope (ITL):</span>
                  <span className="text-red-400">1 Observation</span>
                </div>
                <p className="text-slate-400 text-[11px] leading-relaxed pt-1">
                  Primary clinical risk vectors center around medication BUD labeling in Urgent Care and endoscopy scope decontamination flushing verification.
                </p>
              </div>
            </div>
          )}

          {/* Section 3: CAP Table */}
          {includeCAP && (
            <div className="space-y-3">
              <h3 className="font-bold text-teal-300 text-sm border-b border-slate-800 pb-1 uppercase tracking-wider">
                3. Corrective Action Plan (CAP) Assignments
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-[11px] text-slate-300">
                  <thead className="bg-slate-900 text-slate-400 font-semibold border-b border-slate-800">
                    <tr>
                      <th className="p-2">Code</th>
                      <th className="p-2">Standard</th>
                      <th className="p-2">Action Owner</th>
                      <th className="p-2">Due Date</th>
                      <th className="p-2">Progress</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80">
                    {findings.map((f) => (
                      <tr key={f.id}>
                        <td className="p-2 font-bold text-white">{f.code}</td>
                        <td className="p-2 font-mono text-teal-300">{f.standardCode}</td>
                        <td className="p-2">{f.capOwner}</td>
                        <td className="p-2">{f.capDueDate}</td>
                        <td className="p-2 font-bold text-emerald-400">{f.capProgress}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Official Sign-off Block */}
          <div className="pt-6 border-t-2 border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-400">
              <div className="space-y-1">
                <p className="font-semibold text-slate-200">Prepared by: 3 AI Specialist Pipeline</p>
                <p>Validated by Accreditation Leadership Committee</p>
              </div>
              <div className="space-y-1 text-right">
                <p className="font-semibold text-white">Dr. Aris Thorne, MD, VP Quality</p>
                <p>Digital Signature Verification: 0x94A...2026</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
