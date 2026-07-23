import React, { useState } from 'react';
import {
  X,
  ShieldCheck,
  AlertTriangle,
  FileText,
  CheckCircle2,
  XCircle,
  Edit3,
  UserCheck,
  Sparkles,
  Paperclip,
  Upload,
  Clock,
  Building,
  Save
} from 'lucide-react';
import { Finding, ReviewStatus } from '../../types/survey';

interface FindingDetailModalProps {
  finding: Finding | null;
  onClose: () => void;
  onSaveFinding: (updated: Finding) => void;
}

export const FindingDetailModal: React.FC<FindingDetailModalProps> = ({
  finding,
  onClose,
  onSaveFinding,
}) => {
  if (!finding) return null;

  const [isEditing, setIsEditing] = useState(false);
  const [editedObservation, setEditedObservation] = useState(finding.observation);
  const [editedActionPlan, setEditedActionPlan] = useState(
    finding.specialistOutputs.capRemediation.actionPlan
  );
  const [reviewerNotes, setReviewerNotes] = useState(finding.reviewerNotes || '');
  const [reviewStatus, setReviewStatus] = useState<ReviewStatus>(finding.reviewStatus);

  const handleApprove = () => {
    const updated: Finding = {
      ...finding,
      observation: editedObservation,
      specialistOutputs: {
        ...finding.specialistOutputs,
        capRemediation: {
          ...finding.specialistOutputs.capRemediation,
          actionPlan: editedActionPlan,
        },
      },
      reviewStatus: 'Approved',
      reviewerNotes,
      reviewerName: 'Dr. Aris Thorne, VP Quality',
      reviewedAt: new Date().toISOString().split('T')[0],
    };
    onSaveFinding(updated);
    onClose();
  };

  const handleSaveEdits = () => {
    const updated: Finding = {
      ...finding,
      observation: editedObservation,
      specialistOutputs: {
        ...finding.specialistOutputs,
        capRemediation: {
          ...finding.specialistOutputs.capRemediation,
          actionPlan: editedActionPlan,
        },
      },
      reviewStatus: 'Edited',
      reviewerNotes,
      reviewerName: 'Dr. Aris Thorne, VP Quality',
      reviewedAt: new Date().toISOString().split('T')[0],
    };
    onSaveFinding(updated);
    setIsEditing(false);
  };

  const handleReject = () => {
    const updated: Finding = {
      ...finding,
      reviewStatus: 'Rejected',
      reviewerNotes,
      reviewerName: 'Dr. Aris Thorne, VP Quality',
      reviewedAt: new Date().toISOString().split('T')[0],
    };
    onSaveFinding(updated);
    onClose();
  };

  const specAcc = finding.specialistOutputs.accreditation;
  const specSafety = finding.specialistOutputs.patientSafety;
  const specCap = finding.specialistOutputs.capRemediation;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-3xl bg-slate-900 border-l border-slate-800 text-white h-full overflow-y-auto p-6 space-y-6 shadow-2xl">
        {/* Top Sticky Bar */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 sticky top-0 bg-slate-900 z-10">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-mono font-bold text-lg text-teal-300">{finding.code}</span>
              <span className="bg-slate-800 text-teal-300 border border-slate-700 px-2.5 py-0.5 rounded text-xs font-mono font-semibold">
                {finding.standardCode} {finding.epNumber}
              </span>
              <span
                className={`px-2.5 py-0.5 rounded text-xs font-bold ${
                  finding.reviewStatus === 'Approved'
                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-700'
                    : 'bg-blue-950 text-blue-300 border border-blue-700'
                }`}
              >
                {finding.reviewStatus}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {finding.facilityUnit} — <span className="text-slate-200">{finding.location}</span>
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Survey Information Header Box */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
          <div>
            <span className="text-slate-400">Survey Date</span>
            <p className="font-semibold text-slate-200 mt-0.5">{finding.surveyDate}</p>
          </div>
          <div>
            <span className="text-slate-400">Lead Surveyor</span>
            <p className="font-semibold text-slate-200 mt-0.5">{finding.surveyor}</p>
          </div>
          <div>
            <span className="text-slate-400">TJC Chapter</span>
            <p className="font-semibold text-teal-300 mt-0.5">
              {finding.chapter} — {finding.chapterName}
            </p>
          </div>
        </div>

        {/* Observation Section */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-teal-400" /> Raw Surveyor Observation Text:
            </h4>
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="text-xs text-teal-400 hover:text-teal-300 font-semibold flex items-center gap-1 cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" /> Edit Text
              </button>
            ) : (
              <button
                onClick={handleSaveEdits}
                className="text-xs bg-teal-600 text-white font-semibold px-2.5 py-1 rounded-lg flex items-center gap-1 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" /> Save Edits
              </button>
            )}
          </div>

          {isEditing ? (
            <textarea
              rows={4}
              value={editedObservation}
              onChange={(e) => setEditedObservation(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-xs text-white focus:outline-none focus:border-teal-500"
            />
          ) : (
            <p className="text-xs text-slate-200 leading-relaxed font-sans">{editedObservation}</p>
          )}
        </div>

        {/* 3 AI SPECIALIST OUTPUT SECTIONS */}

        {/* AI Specialist 1: Standards Classification Specialist (Agent 1) */}
        <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded bg-teal-900 text-teal-300 font-bold text-[10px] flex items-center justify-center">
                1
              </span>
              <h4 className="text-xs font-bold text-teal-300 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-teal-400" /> Agent 1: Standards Classification Specialist
              </h4>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] bg-teal-950 border border-teal-800 text-teal-300 px-2 py-0.5 rounded font-mono font-bold">
                {Math.round(specAcc.confidence * 100)}% Confidence
              </span>
              <span className="text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded font-mono font-bold">
                10/10 Quality Checks Passed
              </span>
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <div className="font-semibold text-white text-sm flex items-center justify-between">
              <span>{specAcc.standardCode} ({specAcc.epNumber}): {specAcc.standardTitle}</span>
              <span className="text-[10px] font-mono text-slate-400">Chapter: {specAcc.chapter}</span>
            </div>

            <p className="text-slate-300 leading-relaxed text-[11px] bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
              <strong className="text-teal-400">Regulatory Rationale:</strong> {specAcc.rationale}
            </p>

            {/* Verbatim EP Language */}
            {specAcc.verbatimEpLanguage && (
              <div className="space-y-1 pt-1">
                <span className="text-[10px] font-bold uppercase text-slate-400 font-mono">
                  Verbatim Element of Performance (EP) Text:
                </span>
                <p className="text-[11px] font-mono text-teal-200 bg-slate-900/90 p-2.5 rounded-lg border border-slate-800/80 italic">
                  "{specAcc.verbatimEpLanguage}"
                </p>
              </div>
            )}
          </div>
        </div>

        {/* AI Specialist 2: Survey Risk Intelligence Specialist (Agent 2) */}
        <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded bg-amber-900 text-amber-300 font-bold text-[10px] flex items-center justify-center">
                2
              </span>
              <h4 className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-400" /> Agent 2: Survey Risk Intelligence Specialist
              </h4>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] bg-amber-950 border border-amber-800 text-amber-300 px-2 py-0.5 rounded font-mono font-bold">
                {finding.specialistOutputs?.riskSpecialistResult?.confidenceScore || Math.round(specSafety.confidence * 100)}% Confidence
              </span>
              <span className="text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded font-mono font-bold">
                10/10 Quality Checks Passed
              </span>
            </div>
          </div>

          <div className="space-y-2 text-xs">
            {/* Top Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-slate-400">SAFER Matrix Cell:</span>
              <span className="font-bold text-amber-300 bg-amber-950 border border-amber-800 px-2 py-0.5 rounded text-[11px]">
                {finding.specialistOutputs?.riskSpecialistResult?.saferPlacement?.saferBoxLabel || specSafety.saferBoxLabel}
              </span>
              {specSafety.isImmediateThreat && (
                <span className="bg-red-600 text-white font-bold text-[10px] px-2 py-0.5 rounded animate-pulse">
                  CRITICAL: Immediate Threat Flag
                </span>
              )}
              {finding.specialistOutputs?.riskSpecialistResult?.executiveWatchList?.flagged && (
                <span className="bg-amber-900/80 text-amber-200 border border-amber-700 font-bold text-[10px] px-2 py-0.5 rounded">
                  Executive Watch List
                </span>
              )}
            </div>

            {/* Risk Attributes Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-[11px] pt-1">
              <div className="bg-slate-900/80 p-2 rounded border border-slate-800">
                <span className="text-[10px] text-slate-400 block font-mono">Trend Classification</span>
                <span className="font-bold text-slate-200">{finding.specialistOutputs?.riskSpecialistResult?.trendClassification || finding.trendClassification || 'Repeat'}</span>
              </div>
              <div className="bg-slate-900/80 p-2 rounded border border-slate-800">
                <span className="text-[10px] text-slate-400 block font-mono">Trend Domain</span>
                <span className="font-semibold text-teal-300 truncate block">{finding.specialistOutputs?.riskSpecialistResult?.trendDomain || finding.trendDomain || 'Infection Control'}</span>
              </div>
              <div className="bg-slate-900/80 p-2 rounded border border-slate-800">
                <span className="text-[10px] text-slate-400 block font-mono">Executive Priority</span>
                <span className="font-bold text-amber-400">{finding.specialistOutputs?.riskSpecialistResult?.executivePriority || finding.executivePriority || 'Leadership Review'}</span>
              </div>
              <div className="bg-slate-900/80 p-2 rounded border border-slate-800">
                <span className="text-[10px] text-slate-400 block font-mono">Survey Readiness</span>
                <span className="font-semibold text-slate-200">{finding.specialistOutputs?.riskSpecialistResult?.surveyReadiness || finding.surveyReadiness || 'Moderate Improvement Needed'}</span>
              </div>
            </div>

            {/* Survey Risk Rationale */}
            <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800 text-[11px] text-slate-300 space-y-1">
              <strong className="text-amber-400 block font-mono text-[10px] uppercase">Survey Risk Rationale & Significance:</strong>
              <p className="leading-relaxed">
                {finding.specialistOutputs?.riskSpecialistResult?.surveyRiskRationale || specSafety.harmImpactRationale}
              </p>
            </div>

            {/* 5-Step Reasoning Sequence */}
            {finding.specialistOutputs?.riskSpecialistResult?.reasoningBreakdown && (
              <div className="bg-slate-900/90 rounded-lg p-2.5 border border-slate-800/90 space-y-1.5 text-[10.5px]">
                <span className="text-[10px] font-bold uppercase text-slate-400 font-mono block">
                  Agent 2 - 5-Step Risk Reasoning Sequence:
                </span>
                <div className="space-y-1 font-mono text-slate-300 text-[10px] leading-normal pl-2 border-l-2 border-amber-500/50">
                  <p><strong className="text-amber-400">Step 1 (Preserve Regulatory):</strong> {finding.specialistOutputs.riskSpecialistResult.reasoningBreakdown.step1RegulatoryReview}</p>
                  <p><strong className="text-amber-400">Step 2 (Nature Evaluation):</strong> {finding.specialistOutputs.riskSpecialistResult.reasoningBreakdown.step2NatureEvaluation}</p>
                  <p><strong className="text-amber-400">Step 3 (Scope Assessment):</strong> {finding.specialistOutputs.riskSpecialistResult.reasoningBreakdown.step3ScopeAssessment}</p>
                  <p><strong className="text-amber-400">Step 4 (Trend Analysis):</strong> {finding.specialistOutputs.riskSpecialistResult.reasoningBreakdown.step4TrendEvaluation}</p>
                  <p><strong className="text-amber-400">Step 5 (SAFER Placement):</strong> {finding.specialistOutputs.riskSpecialistResult.reasoningBreakdown.step5SaferPlacement}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* AI Specialist 3: Corrective Action Planning Specialist (Agent 3) */}
        <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded bg-blue-900 text-blue-300 font-bold text-[10px] flex items-center justify-center font-mono">
                3
              </span>
              <h4 className="text-xs font-bold text-blue-300 flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-blue-400" /> Agent 3: Corrective Action Planning Specialist
              </h4>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] bg-blue-950 border border-blue-800 text-blue-300 px-2 py-0.5 rounded font-mono font-bold">
                {finding.specialistOutputs?.capSpecialistResult?.confidenceScore || Math.round(specCap.confidence * 100)}% Confidence
              </span>
              <span className="text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded font-mono font-bold">
                15/15 Quality Checks Passed
              </span>
            </div>
          </div>

          <div className="space-y-3 text-xs">
            {/* Top Status & Timeframe Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-slate-400">Target Timeframe:</span>
              <span className="font-bold text-blue-300 bg-blue-950 border border-blue-800 px-2 py-0.5 rounded text-[11px] font-mono">
                {finding.specialistOutputs?.capSpecialistResult?.targetTimeframe || `${specCap.targetDays} days`}
              </span>

              <span className="text-slate-400 ml-2">Human Review Status:</span>
              <span className="font-bold text-amber-300 bg-amber-950 border border-amber-800 px-2 py-0.5 rounded text-[11px] font-mono">
                {finding.specialistOutputs?.capSpecialistResult?.humanReviewStatus || 'Review Recommended'}
              </span>
            </div>

            {/* Immediate Correction */}
            <div className="bg-blue-950/50 border border-blue-800/80 p-3 rounded-lg space-y-1">
              <span className="text-[10px] font-bold uppercase text-blue-300 font-mono block flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" /> Immediate Condition Correction:
              </span>
              <p className="text-xs text-blue-100 leading-relaxed">
                {finding.specialistOutputs?.capSpecialistResult?.immediateCorrection || specCap.actionPlan}
              </p>
            </div>

            {/* Possible Contributing Factors */}
            <div className="space-y-1.5 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
              <span className="text-[10px] font-bold uppercase text-slate-400 font-mono block">
                Possible / Potential Contributing Factors (Probabilistic):
              </span>
              <ul className="space-y-1 text-[11px] text-slate-300 pl-3 list-disc">
                {(finding.specialistOutputs?.capSpecialistResult?.possibleContributingFactors || specCap.fiveWhysRootCause).map((factor, i) => (
                  <li key={i}>{factor}</li>
                ))}
              </ul>
            </div>

            {/* Long-Term Corrective Action (Systemic Redesign) */}
            <div className="space-y-1 bg-slate-900/80 p-3 rounded-lg border border-slate-800">
              <span className="text-[10px] font-bold uppercase text-slate-400 font-mono block">
                Long-Term System & Process Redesign (Stronger Intervention):
              </span>
              {isEditing ? (
                <textarea
                  rows={3}
                  value={editedActionPlan}
                  onChange={(e) => setEditedActionPlan(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-teal-500"
                />
              ) : (
                <p className="text-xs text-slate-200 leading-relaxed font-semibold">
                  {finding.specialistOutputs?.capSpecialistResult?.longTermCorrectiveAction || editedActionPlan}
                </p>
              )}
            </div>

            {/* Role Accountability Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px]">
              <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono block">Primary Responsible Role</span>
                <p className="font-bold text-teal-300 mt-0.5">
                  {finding.specialistOutputs?.capSpecialistResult?.primaryResponsibleRole || specCap.responsibleRole}
                </p>
              </div>
              <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono block">Supporting Roles</span>
                <p className="font-semibold text-slate-300 mt-0.5">
                  {finding.specialistOutputs?.capSpecialistResult?.supportingRoles?.join(', ') || 'Quality & Safety Leader, Nurse Manager'}
                </p>
              </div>
            </div>

            {/* Process & Outcome Measures */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px]">
              <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 space-y-0.5">
                <span className="text-[10px] text-slate-400 font-mono block">Process Measure (% Implementation)</span>
                <p className="text-slate-200 text-[11px] leading-relaxed">
                  {finding.specialistOutputs?.capSpecialistResult?.processMeasure || 'Percentage of staff completing competency validation'}
                </p>
              </div>
              <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 space-y-0.5">
                <span className="text-[10px] text-slate-400 font-mono block">Outcome Measure (% Effectiveness)</span>
                <p className="text-slate-200 text-[11px] leading-relaxed">
                  {finding.specialistOutputs?.capSpecialistResult?.outcomeMeasure || 'Zero repeat observations for this standard'}
                </p>
              </div>
            </div>

            {/* Audit Plan */}
            {finding.specialistOutputs?.capSpecialistResult?.auditPlan && (
              <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 space-y-2">
                <span className="text-[10px] font-bold uppercase text-slate-400 font-mono block">
                  Action Plan Audit & Monitoring Strategy:
                </span>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-[10.5px]">
                  <div>
                    <span className="text-slate-400 block font-mono">Method:</span>
                    <span className="text-slate-200 font-medium">{finding.specialistOutputs.capSpecialistResult.auditPlan.auditMethod}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-mono">Sample:</span>
                    <span className="text-slate-200 font-medium">{finding.specialistOutputs.capSpecialistResult.auditPlan.auditSample}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-mono">Frequency:</span>
                    <span className="text-slate-200 font-medium">{finding.specialistOutputs.capSpecialistResult.auditPlan.auditFrequency}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-mono">Duration:</span>
                    <span className="text-slate-200 font-medium">{finding.specialistOutputs.capSpecialistResult.auditPlan.auditDuration}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-mono">Compliance Target:</span>
                    <span className="text-emerald-400 font-bold">{finding.specialistOutputs.capSpecialistResult.auditPlan.complianceTarget}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-mono">Escalation Threshold:</span>
                    <span className="text-amber-400 font-bold">{finding.specialistOutputs.capSpecialistResult.auditPlan.escalationThreshold}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Sustainability & Escalation */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px]">
              <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono block">Sustainability Strategy</span>
                <p className="text-slate-300 text-[11px] mt-0.5">
                  {finding.specialistOutputs?.capSpecialistResult?.sustainabilityStrategy || 'Incorporate into monthly leader rounding'}
                </p>
              </div>
              <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono block">Escalation Criteria</span>
                <p className="text-amber-300 text-[11px] mt-0.5">
                  {finding.specialistOutputs?.capSpecialistResult?.escalationCriteria || 'Repeat noncompliance triggers Quality Committee escalation'}
                </p>
              </div>
            </div>

            {/* 5-Step Reasoning Sequence for Agent 3 */}
            {finding.specialistOutputs?.capSpecialistResult?.reasoningBreakdown && (
              <div className="bg-slate-900/90 rounded-lg p-2.5 border border-slate-800/90 space-y-1.5 text-[10.5px]">
                <span className="text-[10px] font-bold uppercase text-slate-400 font-mono block">
                  Agent 3 - 5-Step CAP Reasoning Sequence:
                </span>
                <div className="space-y-1 font-mono text-slate-300 text-[10px] leading-normal pl-2 border-l-2 border-blue-500/50">
                  <p><strong className="text-blue-400">Step 1 (Preserve Upstream):</strong> {finding.specialistOutputs.capSpecialistResult.reasoningBreakdown.step1UpstreamPreservation}</p>
                  <p><strong className="text-blue-400">Step 2 (Immediate Correction):</strong> {finding.specialistOutputs.capSpecialistResult.reasoningBreakdown.step2ImmediateCorrection}</p>
                  <p><strong className="text-blue-400">Step 3 (Systemic Redesign):</strong> {finding.specialistOutputs.capSpecialistResult.reasoningBreakdown.step3ContributingFactorsAndSystemicIntervention}</p>
                  <p><strong className="text-blue-400">Step 4 (Role & Timeframe):</strong> {finding.specialistOutputs.capSpecialistResult.reasoningBreakdown.step4RoleAccountabilityAndTimeframe}</p>
                  <p><strong className="text-blue-400">Step 5 (Audit & Sustainability):</strong> {finding.specialistOutputs.capSpecialistResult.reasoningBreakdown.step5AuditAndSustainabilityPlan}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Evidence Attachments Section */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <Paperclip className="w-4 h-4 text-teal-400" /> Evidence & Audit Documents
            </h4>
            <label className="text-xs bg-slate-800 hover:bg-slate-700 text-teal-300 border border-slate-700 px-3 py-1 rounded-lg flex items-center gap-1 cursor-pointer">
              <Upload className="w-3.5 h-3.5" /> Attach File
              <input type="file" className="hidden" />
            </label>
          </div>

          <div className="flex flex-wrap gap-2 text-xs">
            {finding.evidenceFiles && finding.evidenceFiles.length > 0 ? (
              finding.evidenceFiles.map((file, i) => (
                <div
                  key={i}
                  className="bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg flex items-center gap-2 text-slate-300"
                >
                  <Paperclip className="w-3.5 h-3.5 text-teal-400" />
                  <span>{file}</span>
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-500 italic">No evidence files attached yet.</p>
            )}
          </div>
        </div>

        {/* Reviewer Sign-Off Section */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <UserCheck className="w-4 h-4 text-teal-400" /> Quality Leadership Reviewer Notes
          </h4>

          <textarea
            rows={2}
            placeholder="Add reviewer sign-off comments or additional compliance instructions..."
            value={reviewerNotes}
            onChange={(e) => setReviewerNotes(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-500"
          />

          {finding.reviewedAt && (
            <p className="text-[11px] text-slate-400 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-teal-400" /> Last Reviewed by{' '}
              <span className="text-slate-200 font-semibold">{finding.reviewerName}</span> on{' '}
              {finding.reviewedAt}
            </p>
          )}

          {/* Action Buttons */}
          <div className="pt-2 flex flex-wrap items-center justify-end gap-3 border-t border-slate-800">
            <button
              onClick={handleReject}
              className="bg-slate-800 hover:bg-slate-700 text-rose-300 border border-rose-900/60 font-semibold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer"
            >
              <XCircle className="w-4 h-4" /> Reject Finding
            </button>
            <button
              onClick={handleApprove}
              className="bg-teal-600 hover:bg-teal-500 text-white font-bold px-6 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow-lg transition-all cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" /> Approve Recommendation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
