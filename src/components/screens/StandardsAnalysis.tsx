import React, { useState } from 'react';
import {
  ShieldCheck,
  Search,
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
  Sparkles,
  Terminal,
  Layers,
  FileSpreadsheet
} from 'lucide-react';
import { TJCStandardSummary, ScreenId, Finding } from '../../types/survey';
import { StandardsSpecialistSandbox } from './StandardsSpecialistSandbox';
import { classifyFindingWithAgent1 } from '../../services/specialists/standardsClassificationSpecialist';

interface StandardsAnalysisProps {
  chapterSummaries: TJCStandardSummary[];
  findings: Finding[];
  onNavigate: (screen: ScreenId) => void;
  onSelectFinding: (finding: Finding) => void;
}

export const StandardsAnalysis: React.FC<StandardsAnalysisProps> = ({
  chapterSummaries,
  findings,
  onNavigate,
  onSelectFinding,
}) => {
  const [activeTab, setActiveTab] = useState<'scorecard' | 'specialist_sandbox' | 'audit_log'>('scorecard');
  const [activeChapter, setActiveChapter] = useState<string>('ALL');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const filteredSummaries = chapterSummaries.filter((c) => {
    const matchesChapter = activeChapter === 'ALL' || c.chapter === activeChapter;
    const matchesSearch =
      c.chapterName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.topStandard.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.chapter.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesChapter && matchesSearch;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-white space-y-3 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-teal-400">
              <ShieldCheck className="w-4 h-4" /> Agent 1: Standards Classification Specialist
            </div>
            <h2 className="text-2xl font-bold tracking-tight">Ambulatory Health Care Standards Analysis</h2>
            <p className="text-sm text-slate-300 leading-relaxed max-w-3xl mt-1">
              Authoritative regulatory interpretation across Joint Commission Ambulatory Care chapters. Maps raw mock survey observations to verbatim Elements of Performance (EP) via 4-step regulatory reasoning.
            </p>
          </div>

          {/* Sub-view Navigation Tabs */}
          <div className="flex items-center gap-1 bg-slate-950 p-1.5 rounded-xl border border-slate-800 shrink-0">
            <button
              onClick={() => setActiveTab('scorecard')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'scorecard'
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Chapter Scorecard
            </button>
            <button
              onClick={() => setActiveTab('specialist_sandbox')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'specialist_sandbox'
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-teal-300" />
              Specialist Test Sandbox
            </button>
            <button
              onClick={() => setActiveTab('audit_log')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'audit_log'
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Master Audit Log
            </button>
          </div>
        </div>
      </div>

      {/* RENDER VIEW TAB 1: CHAPTER SCORECARD */}
      {activeTab === 'scorecard' && (
        <>
          {/* Filter and Search Bar */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-sm">
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Filter standards by chapter code, name, or top standard (e.g. IC.02.02.01)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-950 border border-slate-700/80 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-500"
              />
            </div>

            <div className="flex items-center gap-1 overflow-x-auto max-w-full py-1">
              {['ALL', 'IC', 'MM', 'EC', 'LS', 'NPSG', 'HR', 'PC'].map((ch) => (
                <button
                  key={ch}
                  onClick={() => setActiveChapter(ch)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    activeChapter === ch
                      ? 'bg-teal-600 text-white shadow-sm'
                      : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {ch}
                </button>
              ))}
            </div>
          </div>

          {/* Chapter Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredSummaries.map((summary) => {
              const chapterFindings = findings.filter((f) => f.chapter === summary.chapter);

              return (
                <div
                  key={summary.chapter}
                  className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 hover:border-slate-700 transition-all flex flex-col justify-between shadow-sm"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="w-8 h-8 rounded-lg bg-teal-950 border border-teal-800 text-teal-300 font-bold text-xs flex items-center justify-center">
                          {summary.chapter}
                        </span>
                        <div>
                          <h3 className="font-bold text-sm text-white">{summary.chapterName}</h3>
                          <p className="text-[10px] text-slate-400">Joint Commission AHC Standard</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-xl font-black text-teal-300">
                          {summary.complianceRate}%
                        </span>
                        <p className="text-[10px] text-slate-400">Compliance Rate</p>
                      </div>
                    </div>

                    {/* Progress bar */}
                    <div className="space-y-1">
                      <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                        <div
                          className={`h-full ${
                            summary.complianceRate > 90
                              ? 'bg-emerald-400'
                              : summary.complianceRate > 85
                              ? 'bg-teal-400'
                              : 'bg-amber-400'
                          }`}
                          style={{ width: `${summary.complianceRate}%` }}
                        ></div>
                      </div>
                    </div>

                    {/* Metrics */}
                    <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                      <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                        <span className="text-[10px] text-slate-400">Total Observations</span>
                        <p className="font-bold text-white mt-0.5">{summary.totalFindings}</p>
                      </div>
                      <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                        <span className="text-[10px] text-slate-400">High Risk Count</span>
                        <p className="font-bold text-amber-400 mt-0.5">{summary.highRiskCount}</p>
                      </div>
                    </div>

                    {/* Top Cited Standard */}
                    <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 space-y-1">
                      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                        Most Frequent Citation:
                      </span>
                      <div className="font-mono text-xs font-bold text-teal-300 flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-teal-400" />
                        {summary.topStandard}
                      </div>
                      <p className="text-[11px] text-slate-300 line-clamp-1">{summary.topEp}</p>
                    </div>
                  </div>

                  {/* Related Observations List preview */}
                  {chapterFindings.length > 0 && (
                    <div className="pt-2 border-t border-slate-800 space-y-1.5">
                      <span className="text-[10px] text-slate-400 font-semibold uppercase">
                        Sample Finding in Dataset:
                      </span>
                      <div
                        onClick={() => onSelectFinding(chapterFindings[0])}
                        className="p-2 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800/80 text-xs text-slate-200 cursor-pointer flex items-center justify-between transition-colors"
                      >
                        <span className="font-bold text-teal-300">{chapterFindings[0].code}</span>
                        <span className="text-[10px] text-slate-400 truncate max-w-[140px]">
                          {chapterFindings[0].location}
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* RENDER VIEW TAB 2: SPECIALIST TEST SANDBOX */}
      {activeTab === 'specialist_sandbox' && <StandardsSpecialistSandbox />}

      {/* RENDER VIEW TAB 3: MASTER CLASSIFICATION AUDIT LOG */}
      {activeTab === 'audit_log' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="font-bold text-white text-base flex items-center gap-2">
              <FileSpreadsheet className="w-5 h-5 text-teal-400" /> Agent 1 Classification Audit Trail (Master Dataset)
            </h3>
            <span className="text-xs text-slate-400 font-mono">
              {findings.length} Records Verified
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-400 font-semibold border-b border-slate-800">
                <tr>
                  <th className="p-3">Code</th>
                  <th className="p-3">Location</th>
                  <th className="p-3">TJC Standard & EP</th>
                  <th className="p-3">Observed Object / Process</th>
                  <th className="p-3">Underlying Regulatory Concept</th>
                  <th className="p-3 text-right">Confidence</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-200">
                {findings.map((finding) => {
                  const agent1Result = classifyFindingWithAgent1(finding.observation, finding.id, finding.location);

                  return (
                    <tr
                      key={finding.id}
                      onClick={() => onSelectFinding(finding)}
                      className="hover:bg-slate-800/60 cursor-pointer transition-colors"
                    >
                      <td className="p-3 font-bold text-white font-mono">{finding.code}</td>
                      <td className="p-3 text-slate-300 max-w-[140px] truncate">{finding.location}</td>
                      <td className="p-3 font-mono text-teal-300 font-bold">
                        {agent1Result.primaryStandard} {agent1Result.primaryEp}
                      </td>
                      <td className="p-3 text-slate-300 text-[11px]">
                        {agent1Result.observedObjectProcess}
                      </td>
                      <td className="p-3 text-slate-400 text-[11px]">
                        {agent1Result.underlyingRegulatoryConcept}
                      </td>
                      <td className="p-3 text-right">
                        <span className="bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded font-mono font-bold text-[10px]">
                          {agent1Result.confidenceScore}%
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

