import React from 'react';
import { ShieldCheck, AlertTriangle, FileText, Sparkles, Lock } from 'lucide-react';

export const SpecialistBadge: React.FC = () => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-sm text-slate-100">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3 mb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-teal-600/30 border border-teal-500/50 flex items-center justify-center text-teal-300">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              Coordinated AI Specialist Architecture
              <span className="text-[10px] bg-teal-950 text-teal-300 border border-teal-800 px-2 py-0.5 rounded-full font-medium">
                Integrated Pipeline
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              Three specialized healthcare AI agents operate automatically as one synchronized workflow into a single master dataset.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-slate-400 bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-lg">
          <Lock className="w-3.5 h-3.5 text-slate-400" />
          <span>Unified Execution — Individual specialists cannot be disabled</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Agent 1 */}
        <div className="bg-slate-950/70 border border-slate-800 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1.5">
            <div className="w-6 h-6 rounded bg-teal-900/60 text-teal-400 flex items-center justify-center text-xs font-bold border border-teal-700/50">
              1
            </div>
            <span className="text-xs font-bold text-slate-200 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-teal-400" />
              Accreditation & Standards Specialist
            </span>
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Classifies findings against Joint Commission Ambulatory Standards (IC, MM, EC, LS, NPSG) & Elements of Performance (EP).
          </p>
        </div>

        {/* Agent 2 */}
        <div className="bg-slate-950/70 border border-slate-800 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1.5">
            <div className="w-6 h-6 rounded bg-amber-900/60 text-amber-400 flex items-center justify-center text-xs font-bold border border-amber-700/50">
              2
            </div>
            <span className="text-xs font-bold text-slate-200 flex items-center gap-1">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
              Patient Safety Risk Specialist
            </span>
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Calculates SAFER™ Matrix placement (Likelihood vs Scope of Harm) and flags Immediate Threat to Life (ITL) hazards.
          </p>
        </div>

        {/* Agent 3 */}
        <div className="bg-slate-950/70 border border-slate-800 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1.5">
            <div className="w-6 h-6 rounded bg-blue-900/60 text-blue-400 flex items-center justify-center text-xs font-bold border border-blue-700/50">
              3
            </div>
            <span className="text-xs font-bold text-slate-200 flex items-center gap-1">
              <FileText className="w-3.5 h-3.5 text-blue-400" />
              CAP & Remediation Specialist
            </span>
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Generates 5-Why root cause analyses, SMART corrective action plans, owner assignments, and audit control metrics.
          </p>
        </div>
      </div>
    </div>
  );
};
