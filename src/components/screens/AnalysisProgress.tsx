import React, { useState, useEffect } from 'react';
import {
  Cpu,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  ShieldCheck,
  FileText,
  Lock,
  ArrowRight,
  Terminal
} from 'lucide-react';
import { AnalysisPipelineStep, WorkflowStatus, ScreenId } from '../../types/survey';
import { INITIAL_PIPELINE_STEPS } from '../../data/mockData';

interface AnalysisProgressProps {
  onNavigate: (screen: ScreenId) => void;
}

export const AnalysisProgress: React.FC<AnalysisProgressProps> = ({ onNavigate }) => {
  const [steps, setSteps] = useState<AnalysisPipelineStep[]>(INITIAL_PIPELINE_STEPS);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [currentRunningIndex, setCurrentRunningIndex] = useState<number>(-1);
  const [activeLogTab, setActiveLogTab] = useState<string>('all');

  // Simulator effect
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isRunning && currentRunningIndex >= 0 && currentRunningIndex < steps.length) {
      timer = setTimeout(() => {
        setSteps((prevSteps) => {
          const newSteps = [...prevSteps];
          newSteps[currentRunningIndex] = {
            ...newSteps[currentRunningIndex],
            status: 'Complete',
            progressPercent: 100,
          };
          return newSteps;
        });

        if (currentRunningIndex + 1 < steps.length) {
          const nextIdx = currentRunningIndex + 1;
          setCurrentRunningIndex(nextIdx);
          setSteps((prevSteps) => {
            const newSteps = [...prevSteps];
            newSteps[nextIdx] = {
              ...newSteps[nextIdx],
              status: 'Processing',
              progressPercent: 50,
            };
            return newSteps;
          });
        } else {
          setIsRunning(false);
          setCurrentRunningIndex(-1);
        }
      }, 1500);
    }
    return () => clearTimeout(timer);
  }, [isRunning, currentRunningIndex, steps.length]);

  const handleStartPipeline = () => {
    // Reset all steps
    const resetSteps: AnalysisPipelineStep[] = steps.map((s, idx) => ({
      ...s,
      status: idx === 0 ? 'Processing' : 'Waiting',
      progressPercent: idx === 0 ? 30 : 0,
    }));
    setSteps(resetSteps);
    setCurrentRunningIndex(0);
    setIsRunning(true);
  };

  const handleReset = () => {
    setIsRunning(false);
    setCurrentRunningIndex(-1);
    setSteps(INITIAL_PIPELINE_STEPS);
  };

  const completedCount = steps.filter((s) => s.status === 'Complete').length;
  const overallProgress = Math.round((completedCount / steps.length) * 100);

  const getStatusBadge = (status: WorkflowStatus) => {
    switch (status) {
      case 'Complete':
        return (
          <span className="bg-emerald-950 text-emerald-300 border border-emerald-700/80 px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Complete
          </span>
        );
      case 'Processing':
        return (
          <span className="bg-teal-950 text-teal-300 border border-teal-600 px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 animate-pulse">
            <Clock className="w-3 h-3 text-teal-400 animate-spin" /> Processing...
          </span>
        );
      case 'Needs Review':
        return (
          <span className="bg-amber-950 text-amber-300 border border-amber-700 px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1">
            <AlertTriangle className="w-3 h-3 text-amber-400" /> Needs Review
          </span>
        );
      case 'Error':
        return (
          <span className="bg-red-950 text-red-300 border border-red-700 px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1">
            <AlertTriangle className="w-3 h-3 text-red-400" /> Error
          </span>
        );
      case 'Waiting':
      default:
        return (
          <span className="bg-slate-800 text-slate-400 border border-slate-700 px-2.5 py-1 rounded-full text-[10px] font-medium flex items-center gap-1">
            <Clock className="w-3 h-3 text-slate-500" /> Waiting
          </span>
        );
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-white space-y-3 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-teal-400">
              <Cpu className="w-4 h-4" /> Workflow Step 3: Run AI Analysis
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-white mt-1">
              Coordinated AI Specialist Sequential Execution
            </h2>
            <p className="text-xs text-slate-300 max-w-3xl leading-relaxed mt-1">
              Three specialized healthcare AI agents operate automatically in a single synchronized pipeline. All outputs feed into one consolidated master dataset powering every dashboard and Joint Commission report.
            </p>
          </div>

          {/* Control buttons */}
          <div className="flex flex-wrap items-center gap-2">
            {!isRunning ? (
              <button
                onClick={handleStartPipeline}
                className="bg-teal-600 hover:bg-teal-500 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 transition-all shadow-md cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" /> Run Pipeline Simulation
              </button>
            ) : (
              <button
                onClick={() => setIsRunning(false)}
                className="bg-amber-600 hover:bg-amber-500 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 transition-all shadow-md cursor-pointer"
              >
                <Pause className="w-4 h-4" /> Pause Simulation
              </button>
            )}
            <button
              onClick={handleReset}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          </div>
        </div>

        {/* Overall Progress Bar */}
        <div className="pt-2">
          <div className="flex items-center justify-between text-xs text-slate-300 mb-1">
            <span className="font-semibold">Pipeline Overall Completion: {overallProgress}%</span>
            <span>{completedCount} of 6 Steps Completed</span>
          </div>
          <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden border border-slate-800">
            <div
              className="bg-gradient-to-r from-teal-500 to-emerald-400 h-full transition-all duration-500"
              style={{ width: `${overallProgress}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Mandatory Specialist Architecture Notice Banner */}
      <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 text-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-teal-900/60 border border-teal-700 text-teal-300 flex items-center justify-center shrink-0 font-bold">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-sm text-white flex items-center gap-2">
              Integrated Multi-Agent Collaboration
              <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700">
                Single Master Dataset
              </span>
            </h4>
            <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
              Three AI specialists work together automatically as one coordinated workflow. Users should not enable or disable individual specialists to ensure complete accreditation analysis.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl text-[11px] text-slate-400">
            <Lock className="w-3.5 h-3.5 text-teal-400" />
            <span>3 / 3 Specialists Active</span>
          </div>
        </div>
      </div>

      {/* 6 Sequential Steps List */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-teal-400" /> Sequential Analysis Stages:
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {steps.map((step, idx) => (
            <div
              key={step.id}
              className={`bg-slate-900 border rounded-2xl p-4 space-y-3 transition-all ${
                step.status === 'Processing'
                  ? 'border-teal-500 ring-1 ring-teal-500/50 shadow-lg bg-teal-950/20'
                  : step.status === 'Complete'
                  ? 'border-slate-800 hover:border-slate-700'
                  : 'border-slate-800/80 opacity-75'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-lg bg-slate-800 text-slate-300 text-xs font-bold flex items-center justify-center border border-slate-700">
                    {idx + 1}
                  </span>
                  <div>
                    <h4 className="font-bold text-sm text-white">{step.title}</h4>
                    <span className="text-[10px] text-teal-400 font-medium">
                      Assigned: {step.specialistAssigned}
                    </span>
                  </div>
                </div>
                {getStatusBadge(step.status)}
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">{step.description}</p>

              {/* Progress Bar per step */}
              <div className="space-y-1">
                <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className={`h-full transition-all duration-300 ${
                      step.status === 'Complete'
                        ? 'bg-emerald-400'
                        : step.status === 'Processing'
                        ? 'bg-teal-400'
                        : 'bg-slate-800'
                    }`}
                    style={{ width: `${step.progressPercent}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live AI Specialist Terminal / Output Log */}
      <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-3 font-mono text-xs">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 font-sans">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-teal-400" />
            <h3 className="font-bold text-white text-sm">Live Specialist Execution Terminal</h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveLogTab('all')}
              className={`px-2.5 py-1 rounded text-[11px] font-semibold cursor-pointer ${
                activeLogTab === 'all'
                  ? 'bg-teal-900 text-teal-200 border border-teal-700'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              All Logs
            </button>
            <button
              onClick={() => setActiveLogTab('standards')}
              className={`px-2.5 py-1 rounded text-[11px] font-semibold cursor-pointer ${
                activeLogTab === 'standards'
                  ? 'bg-teal-900 text-teal-200 border border-teal-700'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Standards AI
            </button>
            <button
              onClick={() => setActiveLogTab('safety')}
              className={`px-2.5 py-1 rounded text-[11px] font-semibold cursor-pointer ${
                activeLogTab === 'safety'
                  ? 'bg-amber-900 text-amber-200 border border-amber-700'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              SAFER Risk AI
            </button>
            <button
              onClick={() => setActiveLogTab('cap')}
              className={`px-2.5 py-1 rounded text-[11px] font-semibold cursor-pointer ${
                activeLogTab === 'cap'
                  ? 'bg-blue-900 text-blue-200 border border-blue-700'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              CAP AI
            </button>
          </div>
        </div>

        <div className="bg-slate-900/90 rounded-xl p-4 space-y-2 max-h-56 overflow-y-auto border border-slate-800/80 text-slate-300">
          {steps.flatMap((step) =>
            step.logMessages.map((msg, i) => (
              <div key={`${step.id}-${i}`} className="flex items-start gap-2">
                <span className="text-teal-400 shrink-0 font-bold">[AGENT-1 SPECIALIST]</span>
                <span className="text-slate-400 font-semibold">{step.title}:</span>
                <span className="text-slate-200">{msg}</span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Bottom CTA to Findings Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="font-bold text-white text-sm">AI Analysis Complete & Master Dataset Ready</h4>
          <p className="text-xs text-slate-400">
            Review findings, edit recommendations, and sign off on corrective action plans.
          </p>
        </div>
        <button
          onClick={() => onNavigate('findings')}
          className="bg-teal-600 hover:bg-teal-500 text-white font-bold px-5 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow-md transition-all cursor-pointer"
        >
          Review Consolidated Findings <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
