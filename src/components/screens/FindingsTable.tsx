import React, { useState } from 'react';
import {
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  Edit3,
  Layers,
  ArrowUpDown,
  Download,
  Eye,
  CheckSquare,
  Sparkles,
  AlertTriangle
} from 'lucide-react';
import { Finding, ReviewStatus, TJCChapter } from '../../types/survey';

interface FindingsTableProps {
  findings: Finding[];
  onSelectFinding: (finding: Finding) => void;
  onApproveFinding: (id: string) => void;
  onRejectFinding: (id: string) => void;
}

export const FindingsTable: React.FC<FindingsTableProps> = ({
  findings,
  onSelectFinding,
  onApproveFinding,
  onRejectFinding,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedChapter, setSelectedChapter] = useState<string>('ALL');
  const [selectedRisk, setSelectedRisk] = useState<string>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [selectedRowIds, setSelectedRowIds] = useState<string[]>([]);
  const [sortField, setSortField] = useState<'risk' | 'code' | 'date'>('risk');
  const [sortAsc, setSortAsc] = useState(false);

  // Filter logic
  const filteredFindings = findings.filter((f) => {
    const matchesSearch =
      f.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.observation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.standardCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.capOwner.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesChapter = selectedChapter === 'ALL' || f.chapter === selectedChapter;
    const matchesRisk = selectedRisk === 'ALL' || f.riskLevel === selectedRisk;
    const matchesStatus = selectedStatus === 'ALL' || f.reviewStatus === selectedStatus;

    return matchesSearch && matchesChapter && matchesRisk && matchesStatus;
  });

  // Sort logic
  const sortedFindings = [...filteredFindings].sort((a, b) => {
    if (sortField === 'risk') {
      const weightMap: Record<string, number> = {
        'Immediate Threat': 4,
        'High Risk': 3,
        'Moderate Risk': 2,
        'Low Risk': 1,
      };
      const diff = weightMap[b.riskLevel] - weightMap[a.riskLevel];
      return sortAsc ? -diff : diff;
    }
    if (sortField === 'code') {
      return sortAsc ? a.code.localeCompare(b.code) : b.code.localeCompare(a.code);
    }
    return sortAsc
      ? a.surveyDate.localeCompare(b.surveyDate)
      : b.surveyDate.localeCompare(a.surveyDate);
  });

  const toggleSelectAll = () => {
    if (selectedRowIds.length === sortedFindings.length) {
      setSelectedRowIds([]);
    } else {
      setSelectedRowIds(sortedFindings.map((f) => f.id));
    }
  };

  const toggleSelectRow = (id: string) => {
    if (selectedRowIds.includes(id)) {
      setSelectedRowIds(selectedRowIds.filter((r) => r !== id));
    } else {
      setSelectedRowIds([...selectedRowIds, id]);
    }
  };

  const handleBulkApprove = () => {
    selectedRowIds.forEach((id) => onApproveFinding(id));
    setSelectedRowIds([]);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-white space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold text-teal-400">
            <Layers className="w-4 h-4" /> Consolidated Findings Master Dataset
          </div>
          <span className="text-xs bg-teal-950 text-teal-300 border border-teal-800 px-3 py-1 rounded-full font-semibold">
            {sortedFindings.length} / {findings.length} Observations Shown
          </span>
        </div>
        <h2 className="text-2xl font-bold tracking-tight">Survey Findings Review & Management</h2>
        <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
          Search, filter, edit, and approve findings enriched by the 3 AI Specialists. Expand any finding row to view standard citations, SAFER risk matrices, and 5-Why root cause action plans.
        </p>
      </div>

      {/* Toolbar: Search + Filters */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-4 shadow-sm">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          {/* Search Bar */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by location, observation text, standard code (e.g. IC.02.02.01), or owner..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-950 border border-slate-700/80 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-500 transition-all"
            />
          </div>

          {/* Filter Dropdowns */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 bg-slate-950 border border-slate-700/80 rounded-xl px-2.5 py-1.5 text-xs text-slate-300">
              <Filter className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={selectedChapter}
                onChange={(e) => setSelectedChapter(e.target.value)}
                className="bg-transparent text-white focus:outline-none cursor-pointer"
              >
                <option value="ALL" className="bg-slate-900">All TJC Chapters</option>
                <option value="IC" className="bg-slate-900">IC - Infection Control</option>
                <option value="MM" className="bg-slate-900">MM - Medication Mgmt</option>
                <option value="EC" className="bg-slate-900">EC - Environment of Care</option>
                <option value="LS" className="bg-slate-900">LS - Life Safety Code</option>
                <option value="NPSG" className="bg-slate-900">NPSG - Patient Safety Goals</option>
                <option value="HR" className="bg-slate-900">HR - Human Resources</option>
                <option value="PC" className="bg-slate-900">PC - Provision of Care</option>
              </select>
            </div>

            <div className="flex items-center gap-1 bg-slate-950 border border-slate-700/80 rounded-xl px-2.5 py-1.5 text-xs text-slate-300">
              <select
                value={selectedRisk}
                onChange={(e) => setSelectedRisk(e.target.value)}
                className="bg-transparent text-white focus:outline-none cursor-pointer"
              >
                <option value="ALL" className="bg-slate-900">All SAFER Risk Levels</option>
                <option value="Immediate Threat" className="bg-slate-900">Immediate Threat (ITL)</option>
                <option value="High Risk" className="bg-slate-900">High Risk</option>
                <option value="Moderate Risk" className="bg-slate-900">Moderate Risk</option>
                <option value="Low Risk" className="bg-slate-900">Low Risk</option>
              </select>
            </div>

            <div className="flex items-center gap-1 bg-slate-950 border border-slate-700/80 rounded-xl px-2.5 py-1.5 text-xs text-slate-300">
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="bg-transparent text-white focus:outline-none cursor-pointer"
              >
                <option value="ALL" className="bg-slate-900">All Review Statuses</option>
                <option value="Needs Review" className="bg-slate-900">Needs Review</option>
                <option value="Approved" className="bg-slate-900">Approved</option>
                <option value="Edited" className="bg-slate-900">Edited</option>
                <option value="Rejected" className="bg-slate-900">Rejected</option>
              </select>
            </div>
          </div>
        </div>

        {/* Bulk Actions Bar if items selected */}
        {selectedRowIds.length > 0 && (
          <div className="bg-teal-950 border border-teal-700 p-3 rounded-xl flex items-center justify-between text-xs text-teal-200 animate-fade-in">
            <span className="font-semibold">{selectedRowIds.length} findings selected</span>
            <div className="flex items-center gap-2">
              <button
                onClick={handleBulkApprove}
                className="bg-teal-600 hover:bg-teal-500 text-white font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" /> Bulk Approve
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Main Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 font-semibold uppercase tracking-wider text-[10px] border-b border-slate-800">
              <tr>
                <th className="py-3.5 px-4 w-10">
                  <input
                    type="checkbox"
                    checked={
                      selectedRowIds.length === sortedFindings.length && sortedFindings.length > 0
                    }
                    onChange={toggleSelectAll}
                    className="rounded bg-slate-800 border-slate-700 text-teal-500 focus:ring-0 cursor-pointer"
                  />
                </th>
                <th
                  className="py-3.5 px-4 cursor-pointer hover:text-white"
                  onClick={() => {
                    setSortField('code');
                    setSortAsc(!sortAsc);
                  }}
                >
                  <div className="flex items-center gap-1">
                    Code / Unit <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="py-3.5 px-4">TJC Standard</th>
                <th className="py-3.5 px-4 max-w-sm">Survey Observation</th>
                <th
                  className="py-3.5 px-4 cursor-pointer hover:text-white"
                  onClick={() => {
                    setSortField('risk');
                    setSortAsc(!sortAsc);
                  }}
                >
                  <div className="flex items-center gap-1">
                    SAFER Matrix <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="py-3.5 px-4">AI Confidence</th>
                <th className="py-3.5 px-4">Review Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-800/80">
              {sortedFindings.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-500">
                    No findings match the selected filter criteria.
                  </td>
                </tr>
              ) : (
                sortedFindings.map((f) => {
                  const isChecked = selectedRowIds.includes(f.id);
                  return (
                    <tr
                      key={f.id}
                      onClick={() => onSelectFinding(f)}
                      className={`hover:bg-slate-800/60 transition-colors cursor-pointer ${
                        isChecked ? 'bg-teal-950/30' : ''
                      }`}
                    >
                      <td className="py-3.5 px-4" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleSelectRow(f.id)}
                          className="rounded bg-slate-800 border-slate-700 text-teal-500 focus:ring-0 cursor-pointer"
                        />
                      </td>

                      <td className="py-3.5 px-4 font-medium">
                        <div className="font-bold text-white flex items-center gap-1.5">
                          {f.code}
                          {f.specialistOutputs.patientSafety.isImmediateThreat && (
                            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping inline-block"></span>
                          )}
                        </div>
                        <div className="text-[11px] text-slate-400 max-w-[180px] truncate">
                          {f.location}
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="inline-flex flex-col">
                          <span className="bg-slate-800 text-teal-300 border border-slate-700 px-2 py-0.5 rounded text-[11px] font-mono font-semibold">
                            {f.standardCode} {f.epNumber}
                          </span>
                          <span className="text-[10px] text-slate-400 mt-0.5 font-sans">
                            {f.chapterName}
                          </span>
                        </div>
                      </td>

                      <td className="py-3.5 px-4 max-w-sm">
                        <p className="line-clamp-2 text-slate-300 text-[11px] leading-relaxed">
                          {f.observation}
                        </p>
                      </td>

                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold inline-block whitespace-nowrap ${
                            f.riskLevel === 'Immediate Threat'
                              ? 'bg-red-950 text-red-300 border border-red-700'
                              : f.riskLevel === 'High Risk'
                              ? 'bg-amber-950 text-amber-300 border border-amber-700'
                              : f.riskLevel === 'Moderate Risk'
                              ? 'bg-yellow-950 text-yellow-300 border border-yellow-700'
                              : 'bg-emerald-950 text-emerald-300 border border-emerald-700'
                          }`}
                        >
                          {f.likelihood} / {f.scope}
                        </span>
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-1 text-[11px]">
                          <Sparkles className="w-3.5 h-3.5 text-teal-400" />
                          <span className="font-bold text-slate-200">
                            {Math.round(f.specialistOutputs.accreditation.confidence * 100)}%
                          </span>
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2.5 py-1 rounded text-[10px] font-bold inline-block ${
                            f.reviewStatus === 'Approved'
                              ? 'bg-emerald-950 text-emerald-300 border border-emerald-700'
                              : f.reviewStatus === 'Needs Review'
                              ? 'bg-blue-950 text-blue-300 border border-blue-700'
                              : f.reviewStatus === 'Edited'
                              ? 'bg-purple-950 text-purple-300 border border-purple-700'
                              : 'bg-rose-950 text-rose-300 border border-rose-700'
                          }`}
                        >
                          {f.reviewStatus}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => onSelectFinding(f)}
                            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs flex items-center gap-1 cursor-pointer"
                            title="Inspect Details"
                          >
                            <Eye className="w-3.5 h-3.5 text-teal-400" />
                          </button>
                          {f.reviewStatus !== 'Approved' && (
                            <button
                              onClick={() => onApproveFinding(f.id)}
                              className="p-1.5 rounded-lg bg-emerald-950 hover:bg-emerald-900 border border-emerald-700 text-emerald-300 text-xs flex items-center gap-1 cursor-pointer"
                              title="Quick Approve"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
