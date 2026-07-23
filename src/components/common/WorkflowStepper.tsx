import React from 'react';
import {
  Upload,
  CheckCircle,
  Cpu,
  FileSearch,
  CheckSquare,
  Download,
  ArrowRight
} from 'lucide-react';
import { ScreenId, WorkflowStepId } from '../../types/survey';

interface WorkflowStepperProps {
  currentStep: WorkflowStepId;
  onNavigateScreen: (screen: ScreenId) => void;
  needsReviewCount: number;
}

export const WorkflowStepper: React.FC<WorkflowStepperProps> = ({
  currentStep,
  onNavigateScreen,
  needsReviewCount,
}) => {
  const steps: {
    id: WorkflowStepId;
    label: string;
    screen: ScreenId;
    icon: React.ReactNode;
    description: string;
  }[] = [
    {
      id: 'upload',
      label: 'Upload Findings',
      screen: 'upload',
      icon: <Upload className="w-4 h-4" />,
      description: 'Import observation datasets',
    },
    {
      id: 'validate',
      label: 'Validate Dataset',
      screen: 'upload',
      icon: <CheckCircle className="w-4 h-4" />,
      description: 'Check schema & completeness',
    },
    {
      id: 'analysis',
      label: 'Run AI Analysis',
      screen: 'analysis',
      icon: <Cpu className="w-4 h-4" />,
      description: '3 AI specialists collaborate',
    },
    {
      id: 'review',
      label: 'Review Results',
      screen: 'findings',
      icon: <FileSearch className="w-4 h-4" />,
      description: 'Inspect SAFER risk & standards',
    },
    {
      id: 'approve',
      label: 'Approve or Edit',
      screen: 'cap',
      icon: <CheckSquare className="w-4 h-4" />,
      description: `${needsReviewCount} items pending approval`,
    },
    {
      id: 'export',
      label: 'Export',
      screen: 'export',
      icon: <Download className="w-4 h-4" />,
      description: 'Generate Joint Commission reports',
    },
  ];

  const getStepIndex = (id: WorkflowStepId) => steps.findIndex((s) => s.id === id);
  const currentIndex = getStepIndex(currentStep);

  return (
    <div className="bg-slate-900 border-b border-slate-800 py-3 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-400">
            <span>Joint Commission Mock Survey Workflow</span>
            <span className="text-slate-600">•</span>
            <span className="text-slate-400 normal-case font-normal">
              Unified Single Master Dataset Pipeline
            </span>
          </div>
          <div className="text-[11px] text-slate-400 flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-teal-400 animate-ping inline-block"></span>
            3 AI Specialists Active
          </div>
        </div>

        {/* Stepper bar */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
          {steps.map((step, idx) => {
            const isCompleted = idx < currentIndex;
            const isCurrent = idx === currentIndex;

            return (
              <button
                key={step.id}
                onClick={() => onNavigateScreen(step.screen)}
                className={`flex flex-col p-2.5 rounded-lg border transition-all text-left cursor-pointer relative ${
                  isCurrent
                    ? 'bg-teal-950/70 border-teal-500/80 ring-1 ring-teal-500/50 shadow-md'
                    : isCompleted
                    ? 'bg-slate-800/60 border-slate-700/80 hover:bg-slate-800 text-slate-200'
                    : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:bg-slate-800/40'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-1">
                  <div className="flex items-center gap-1.5 font-semibold text-xs">
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                        isCurrent
                          ? 'bg-teal-500 text-slate-950'
                          : isCompleted
                          ? 'bg-teal-900 text-teal-300 border border-teal-700'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <span
                      className={
                        isCurrent
                          ? 'text-white'
                          : isCompleted
                          ? 'text-slate-200'
                          : 'text-slate-400'
                      }
                    >
                      {step.label}
                    </span>
                  </div>
                  {idx < steps.length - 1 && (
                    <ArrowRight className="w-3 h-3 text-slate-600 hidden md:block" />
                  )}
                </div>
                <p className="text-[10px] text-slate-400 line-clamp-1">{step.description}</p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
