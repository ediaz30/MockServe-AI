/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ScreenId, SurveyDataset, Finding, CAPStatus, WorkflowStepId } from './types/survey';
import { MOCK_SURVEY_DATASETS, INITIAL_FINDINGS, CHAPTER_SUMMARIES } from './data/mockData';
import { Header } from './components/common/Header';
import { WorkflowStepper } from './components/common/WorkflowStepper';

import { ExecutiveDashboard } from './components/screens/ExecutiveDashboard';
import { DatasetUpload } from './components/screens/DatasetUpload';
import { AnalysisProgress } from './components/screens/AnalysisProgress';
import { FindingsTable } from './components/screens/FindingsTable';
import { StandardsAnalysis } from './components/screens/StandardsAnalysis';
import { RiskDashboard } from './components/screens/RiskDashboard';
import { CAPDashboard } from './components/screens/CAPDashboard';
import { ExportReporting } from './components/screens/ExportReporting';
import { FindingDetailModal } from './components/screens/FindingDetailModal';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('dashboard');
  const [currentDataset, setCurrentDataset] = useState<SurveyDataset>(MOCK_SURVEY_DATASETS[0]);
  const [findings, setFindings] = useState<Finding[]>(INITIAL_FINDINGS);
  const [selectedFinding, setSelectedFinding] = useState<Finding | null>(null);

  const pendingReviewCount = findings.filter((f) => f.reviewStatus === 'Needs Review').length;

  // Map screen to current workflow step
  const getWorkflowStep = (): WorkflowStepId => {
    switch (currentScreen) {
      case 'upload':
        return 'upload';
      case 'analysis':
        return 'analysis';
      case 'findings':
      case 'standards':
      case 'risk':
        return 'review';
      case 'cap':
      case 'detail':
        return 'approve';
      case 'export':
        return 'export';
      case 'dashboard':
      default:
        return 'review';
    }
  };

  const handleSaveFinding = (updated: Finding) => {
    setFindings((prev) => prev.map((f) => (f.id === updated.id ? updated : f)));
    if (selectedFinding?.id === updated.id) {
      setSelectedFinding(updated);
    }
  };

  const handleApproveFinding = (id: string) => {
    setFindings((prev) =>
      prev.map((f) =>
        f.id === id
          ? {
              ...f,
              reviewStatus: 'Approved',
              reviewerName: 'Dr. Aris Thorne, VP Quality',
              reviewedAt: new Date().toISOString().split('T')[0],
            }
          : f
      )
    );
  };

  const handleRejectFinding = (id: string) => {
    setFindings((prev) =>
      prev.map((f) =>
        f.id === id
          ? {
              ...f,
              reviewStatus: 'Rejected',
              reviewerName: 'Dr. Aris Thorne, VP Quality',
              reviewedAt: new Date().toISOString().split('T')[0],
            }
          : f
      )
    );
  };

  const handleUpdateCAPStatus = (id: string, capStatus: CAPStatus, progress: number) => {
    setFindings((prev) =>
      prev.map((f) => (f.id === id ? { ...f, capStatus, capProgress: progress } : f))
    );
  };

  const handleSelectDataset = (dataset: SurveyDataset) => {
    setCurrentDataset(dataset);
    setFindings(dataset.findings);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased flex flex-col selection:bg-teal-500 selection:text-white">
      {/* Top Header */}
      <Header
        currentScreen={currentScreen}
        onNavigate={setCurrentScreen}
        totalFindingsCount={findings.length}
        needsReviewCount={pendingReviewCount}
      />

      {/* Workflow Stepper Bar */}
      <WorkflowStepper
        currentStep={getWorkflowStep()}
        onNavigateScreen={setCurrentScreen}
        needsReviewCount={pendingReviewCount}
      />

      {/* Main Screen Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {currentScreen === 'dashboard' && (
          <ExecutiveDashboard
            findings={findings}
            chapterSummaries={CHAPTER_SUMMARIES}
            onNavigate={setCurrentScreen}
            onSelectFinding={setSelectedFinding}
          />
        )}

        {currentScreen === 'upload' && (
          <DatasetUpload
            currentDataset={currentDataset}
            onSelectDataset={handleSelectDataset}
            onNavigate={setCurrentScreen}
            onRunAnalysis={() => setCurrentScreen('analysis')}
          />
        )}

        {currentScreen === 'analysis' && (
          <AnalysisProgress onNavigate={setCurrentScreen} />
        )}

        {currentScreen === 'findings' && (
          <FindingsTable
            findings={findings}
            onSelectFinding={setSelectedFinding}
            onApproveFinding={handleApproveFinding}
            onRejectFinding={handleRejectFinding}
          />
        )}

        {currentScreen === 'standards' && (
          <StandardsAnalysis
            chapterSummaries={CHAPTER_SUMMARIES}
            findings={findings}
            onNavigate={setCurrentScreen}
            onSelectFinding={setSelectedFinding}
          />
        )}

        {currentScreen === 'risk' && (
          <RiskDashboard
            findings={findings}
            onSelectFinding={setSelectedFinding}
            onNavigate={setCurrentScreen}
          />
        )}

        {currentScreen === 'cap' && (
          <CAPDashboard
            findings={findings}
            onSelectFinding={setSelectedFinding}
            onUpdateCAPStatus={handleUpdateCAPStatus}
          />
        )}

        {currentScreen === 'export' && (
          <ExportReporting findings={findings} chapterSummaries={CHAPTER_SUMMARIES} />
        )}
      </main>

      {/* Individual Finding Detail Slide-Over / Modal */}
      <FindingDetailModal
        finding={selectedFinding}
        onClose={() => setSelectedFinding(null)}
        onSaveFinding={handleSaveFinding}
      />

      {/* Enterprise Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            Mock Survey AI Assistant • Joint Commission Ambulatory Health Care (AHC) Accreditation
            Compliance
          </span>
          <span className="text-slate-400 font-medium">
            3 AI Specialists Integrated • Single Master Dataset
          </span>
        </div>
      </footer>
    </div>
  );
}
