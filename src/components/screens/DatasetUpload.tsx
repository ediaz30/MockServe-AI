import React, { useState } from 'react';
import {
  Upload,
  FileSpreadsheet,
  CheckCircle2,
  AlertCircle,
  FileText,
  Sparkles,
  ArrowRight,
  Database,
  RefreshCw,
  Info
} from 'lucide-react';
import { SurveyDataset, ScreenId } from '../../types/survey';
import { MOCK_SURVEY_DATASETS } from '../../data/mockData';

interface DatasetUploadProps {
  currentDataset: SurveyDataset;
  onSelectDataset: (dataset: SurveyDataset) => void;
  onNavigate: (screen: ScreenId) => void;
  onRunAnalysis: () => void;
}

export const DatasetUpload: React.FC<DatasetUploadProps> = ({
  currentDataset,
  onSelectDataset,
  onNavigate,
  onRunAnalysis,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const handleSimulatedUpload = (fileName: string) => {
    setSelectedFile(fileName);
    setUploadSuccess(true);
    setTimeout(() => setUploadSuccess(false), 3000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      {/* Header banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-white space-y-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-teal-400">
          <Database className="w-4 h-4" /> Workflow Step 1: Upload Findings
        </div>
        <h2 className="text-2xl font-bold tracking-tight">Dataset Ingestion & Field Mapping</h2>
        <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
          Import mock survey observations in Excel (.xlsx), CSV, or JSON format. The system automatically validates schema compliance, normalizes healthcare unit terminology, and prepares records for the 3 coordinated AI specialists.
        </p>
      </div>

      {/* Main Drag-and-Drop Dropzone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          const files = e.dataTransfer.files;
          if (files.length > 0) {
            handleSimulatedUpload(files[0].name);
          }
        }}
        className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all cursor-pointer ${
          isDragging
            ? 'border-teal-500 bg-teal-950/30 ring-2 ring-teal-500/20'
            : 'border-slate-700 bg-slate-900/80 hover:border-slate-600 hover:bg-slate-900'
        }`}
      >
        <div className="max-w-md mx-auto space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center mx-auto text-teal-400 shadow-inner">
            <Upload className="w-8 h-8 animate-bounce" />
          </div>

          <div>
            <h3 className="font-bold text-white text-base">Drag & Drop Mock Survey File Here</h3>
            <p className="text-xs text-slate-400 mt-1">
              Supports .csv, .xlsx, or .json exported from healthcare accreditation management tools
            </p>
          </div>

          <div className="flex items-center justify-center gap-3 pt-2">
            <label className="bg-teal-600 hover:bg-teal-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl cursor-pointer shadow-md transition-all">
              Browse Local Computer
              <input
                type="file"
                accept=".csv,.xlsx,.json"
                className="hidden"
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    handleSimulatedUpload(e.target.files[0].name);
                  }
                }}
              />
            </label>
          </div>

          <p className="text-[11px] text-slate-400">
            Maximum file size: 25MB • Recommended format: Standard Joint Commission Observation Export
          </p>
        </div>
      </div>

      {/* Upload Toast Feedback */}
      {uploadSuccess && (
        <div className="bg-emerald-950 border border-emerald-700 text-emerald-200 p-4 rounded-xl flex items-center justify-between text-xs animate-fade-in">
          <div className="flex items-center gap-2 font-semibold">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            File "{selectedFile}" successfully parsed and validated!
          </div>
          <span className="text-emerald-400">8 Observation rows loaded</span>
        </div>
      )}

      {/* Pre-loaded Sample Datasets Selector */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div>
            <h3 className="font-bold text-white text-base flex items-center gap-2">
              <FileSpreadsheet className="w-5 h-5 text-teal-400" /> Pre-loaded Ambulatory Mock Survey Datasets
            </h3>
            <p className="text-xs text-slate-400">
              Select a benchmark survey dataset to test the 3 AI specialists workflow
            </p>
          </div>
          <span className="text-xs text-teal-400 font-semibold bg-teal-950 border border-teal-800 px-3 py-1 rounded-full">
            Ready for Analysis
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {MOCK_SURVEY_DATASETS.map((dataset) => {
            const isSelected = dataset.id === currentDataset.id;
            return (
              <div
                key={dataset.id}
                onClick={() => onSelectDataset(dataset)}
                className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 ${
                  isSelected
                    ? 'bg-teal-950/60 border-teal-500 ring-1 ring-teal-500/40 shadow-md'
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700 hover:bg-slate-900/90'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase bg-slate-800 text-slate-300 px-2 py-0.5 rounded font-bold">
                      {dataset.recordCount} Records
                    </span>
                    {isSelected && (
                      <span className="text-[10px] bg-teal-500 text-slate-950 font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Active Dataset
                      </span>
                    )}
                  </div>
                  <h4 className="font-bold text-sm text-white line-clamp-2">{dataset.name}</h4>
                  <p className="text-[11px] text-slate-400">{dataset.facilityName}</p>
                </div>

                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                  <span>{dataset.surveyType}</span>
                  <span className="font-semibold text-teal-400">{dataset.status}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Dataset Validation & Field Mapping Overview */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div>
            <h3 className="font-bold text-white text-base flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-teal-400" /> Active Dataset Validation & Field Schema
            </h3>
            <p className="text-xs text-slate-400">
              Active: <span className="text-teal-300 font-semibold">{currentDataset.name}</span>
            </p>
          </div>
          <span className="text-xs text-emerald-400 bg-emerald-950 border border-emerald-800 px-3 py-1 rounded-full font-semibold">
            ✓ 100% Valid Schema
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <span className="text-xs text-slate-400">Total Observations</span>
            <p className="text-xl font-bold text-white mt-1">{currentDataset.recordCount}</p>
          </div>
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <span className="text-xs text-slate-400">Target Facility</span>
            <p className="text-xs font-bold text-teal-300 mt-2 truncate">Ambulatory Surgery & Clinics</p>
          </div>
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <span className="text-xs text-slate-400">Validation Errors</span>
            <p className="text-xl font-bold text-emerald-400 mt-1">0</p>
          </div>
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <span className="text-xs text-slate-400">Mandatory Fields</span>
            <p className="text-xs font-bold text-slate-200 mt-2">5/5 Verified</p>
          </div>
        </div>

        {/* Mapped Fields List */}
        <div className="space-y-2 pt-2">
          <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
            Detected Column Mappings:
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 text-xs">
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 flex items-center justify-between">
              <span className="text-slate-400">Observation Text</span>
              <span className="text-teal-400 font-mono text-[11px]">→ `observation`</span>
            </div>
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 flex items-center justify-between">
              <span className="text-slate-400">Location / Room</span>
              <span className="text-teal-400 font-mono text-[11px]">→ `location`</span>
            </div>
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 flex items-center justify-between">
              <span className="text-slate-400">Surveyor Name</span>
              <span className="text-teal-400 font-mono text-[11px]">→ `surveyor`</span>
            </div>
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 flex items-center justify-between">
              <span className="text-slate-400">Survey Date</span>
              <span className="text-teal-400 font-mono text-[11px]">→ `surveyDate`</span>
            </div>
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 flex items-center justify-between">
              <span className="text-slate-400">Clinical Unit</span>
              <span className="text-teal-400 font-mono text-[11px]">→ `facilityUnit`</span>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Info className="w-4 h-4 text-teal-400" />
            Clicking below executes the 6-stage AI analysis pipeline.
          </div>
          <button
            onClick={() => {
              onRunAnalysis();
              onNavigate('analysis');
            }}
            className="bg-teal-600 hover:bg-teal-500 text-white font-bold px-6 py-3 rounded-xl text-xs flex items-center gap-2 shadow-lg transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4" /> Run 3 AI Specialists Workflow <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
