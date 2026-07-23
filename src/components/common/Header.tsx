import React from 'react';
import {
  ShieldCheck,
  Sparkles,
  FileSpreadsheet,
  Layers,
  BarChart3,
  CheckCircle2,
  AlertTriangle,
  UserCheck,
  Download,
  Building2,
  Cpu
} from 'lucide-react';
import { ScreenId } from '../../types/survey';

interface HeaderProps {
  currentScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  totalFindingsCount: number;
  needsReviewCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentScreen,
  onNavigate,
  totalFindingsCount,
  needsReviewCount,
}) => {
  const navItems: { id: ScreenId; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'dashboard', label: 'Executive Dashboard', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'upload', label: 'Dataset Upload', icon: <FileSpreadsheet className="w-4 h-4" /> },
    { id: 'analysis', label: 'Analysis Progress', icon: <Cpu className="w-4 h-4" /> },
    {
      id: 'findings',
      label: 'Findings Table',
      icon: <Layers className="w-4 h-4" />,
      badge: totalFindingsCount,
    },
    { id: 'standards', label: 'Standards Analysis', icon: <ShieldCheck className="w-4 h-4" /> },
    { id: 'risk', label: 'Risk Dashboard', icon: <AlertTriangle className="w-4 h-4" /> },
    {
      id: 'cap',
      label: 'Corrective Actions',
      icon: <CheckCircle2 className="w-4 h-4" />,
      badge: needsReviewCount > 0 ? needsReviewCount : undefined,
    },
    { id: 'export', label: 'Export & Reporting', icon: <Download className="w-4 h-4" /> },
  ];

  return (
    <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-40 shadow-md">
      {/* Top Enterprise Branding Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-4">
        {/* Left: Brand & Active Survey */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-teal-600 flex items-center justify-center text-white font-bold shadow-inner">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-lg tracking-tight text-white flex items-center gap-2">
                Mock Survey AI Assistant
                <span className="text-[10px] uppercase font-bold tracking-widest bg-teal-950 text-teal-300 border border-teal-700/60 px-2 py-0.5 rounded-full">
                  Joint Commission Ambulatory (AHC)
                </span>
              </h1>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400 mt-0.5">
              <Building2 className="w-3.5 h-3.5 text-teal-400" />
              <span className="font-medium text-slate-200">Main Campus Ambulatory Surgery & Outpatient Clinics</span>
              <span className="text-slate-600">•</span>
              <span className="text-slate-400">Mock Survey Cycle Q3 2026</span>
            </div>
          </div>
        </div>

        {/* Center/Right: 3 AI Specialists Coordinated Workflow Banner */}
        <div className="hidden lg:flex items-center gap-3 bg-slate-800/90 border border-slate-700/80 rounded-xl px-3.5 py-1.5 text-xs">
          <div className="flex items-center gap-1.5 font-semibold text-teal-300">
            <Sparkles className="w-4 h-4 text-teal-400 animate-pulse" />
            <span>3 AI Specialists</span>
          </div>
          <span className="text-slate-600">|</span>
          <div className="flex items-center gap-2 text-slate-300 font-medium">
            <span className="inline-flex items-center gap-1 bg-slate-900/80 px-2 py-0.5 rounded border border-slate-700/60 text-slate-200 text-[11px]">
              1. Standards Classification
            </span>
            <span className="text-slate-500">→</span>
            <span className="inline-flex items-center gap-1 bg-slate-900/80 px-2 py-0.5 rounded border border-slate-700/60 text-slate-200 text-[11px]">
              2. SAFER Risk Assessment
            </span>
            <span className="text-slate-500">→</span>
            <span className="inline-flex items-center gap-1 bg-slate-900/80 px-2 py-0.5 rounded border border-slate-700/60 text-slate-200 text-[11px]">
              3. CAP Remediation
            </span>
          </div>
        </div>

        {/* User Info & Quick Action */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 text-right">
            <div>
              <p className="text-xs font-semibold text-slate-200">Dr. Aris Thorne</p>
              <p className="text-[11px] text-slate-400">VP Quality & Accreditation</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-slate-700 border border-slate-600 flex items-center justify-center text-teal-300 font-bold text-xs">
              AT
            </div>
          </div>
        </div>
      </div>

      {/* Primary Navigation Tabs */}
      <div className="bg-slate-950 border-t border-slate-800/80 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-1 overflow-x-auto py-1 scrollbar-none">
          {navItems.map((item) => {
            const isActive = currentScreen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-md transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-teal-600 text-white font-semibold shadow-sm'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span
                    className={`ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                      isActive
                        ? 'bg-teal-900 text-teal-100'
                        : 'bg-slate-800 text-slate-300 border border-slate-700'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
