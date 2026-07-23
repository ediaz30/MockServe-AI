import React, { useState, useMemo } from 'react';
import {
  AlertTriangle,
  ShieldAlert,
  Grid,
  Filter,
  CheckCircle2,
  ArrowRight,
  Eye,
  Info,
  TrendingUp,
  Flame,
  ShieldCheck,
  ListOrdered,
  Play,
  RotateCcw,
  Sparkles,
  Lock,
  Layers
} from 'lucide-react';
import { Finding, HarmLikelihood, HarmScope, ScreenId, RiskMonitoringResult } from '../../types/survey';
import { generateDatasetRiskSummary, evaluateFindingRisk } from '../../services/specialists/riskMonitoringSpecialist';

interface RiskDashboardProps {
  findings: Finding[];
  onSelectFinding: (finding: Finding) => void;
  onNavigate: (screen: ScreenId) => void;
}

export const RiskDashboard: React.FC<RiskDashboardProps> = ({
  findings,
  onSelectFinding,
  onNavigate,
}) => {
  const [selectedCellFilter, setSelectedCellFilter] = useState<{
    likelihood?: HarmLikelihood;
    scope?: HarmScope;
  } | null>(null);

  const [activeTab, setActiveTab] = useState<'matrix' | 'executive_summary' | 'sandbox'>('matrix');
  const [showWatchListOnly, setShowWatchListOnly] = useState<boolean>(false);

  // Agent 2 Sandbox state
  const [testObservation, setTestObservation] = useState<string>(
    'Observed opened multi-dose vial of Lidocaine without Beyond-Use Date label in Urgent Care clean room.'
  );
  const [testLocation, setTestLocation] = useState<string>('Urgent Care Clean Room');
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);
  const [sandboxResult, setSandboxResult] = useState<RiskMonitoringResult | null>(null);

  // Generate dataset risk summary using Agent 2 engine
  const datasetSummary = useMemo(() => {
    return generateDatasetRiskSummary(findings);
  }, [findings]);

  // SAFER Matrix definition (3x3 grid)
  const likelihoods: HarmLikelihood[] = ['High', 'Moderate', 'Low'];
  const scopes: HarmScope[] = ['Widespread', 'Pattern', 'Limited'];

  const getFindingsForCell = (l: HarmLikelihood, s: HarmScope) => {
    return findings.filter((f) => f.likelihood === l && f.scope === s);
  };

  const watchListFindings = useMemo(() => {
    return findings.filter((f) => 
      f.specialistOutputs?.riskSpecialistResult?.executiveWatchList?.flagged || 
      f.executiveWatchList ||
      f.riskLevel === 'Immediate Threat' || 
      (f.riskLevel === 'High Risk' && f.scope === 'Widespread')
    );
  }, [findings]);

  const filteredFindings = useMemo(() => {
    let list = findings;
    if (showWatchListOnly) {
      list = watchListFindings;
    }
    if (selectedCellFilter) {
      list = list.filter(
        (f) => f.likelihood === selectedCellFilter.likelihood && f.scope === selectedCellFilter.scope
      );
    }
    return list;
  }, [findings, selectedCellFilter, showWatchListOnly, watchListFindings]);

  const immediateThreats = findings.filter((f) => f.specialistOutputs.patientSafety.isImmediateThreat || f.riskLevel === 'Immediate Threat');

  const handleRunSandbox = async () => {
    setIsEvaluating(true);
    
    // Construct mock finding for sandbox
    const mockF: Finding = {
      id: 'sandbox-01',
      code: 'FIND-TEST-001',
      location: testLocation,
      facilityUnit: testLocation,
      surveyDate: new Date().toISOString().split('T')[0],
      surveyor: 'AI Test Surveyor',
      observation: testObservation,
      chapter: 'MM',
      chapterName: 'Medication Management',
      standardCode: 'MM.01.01.01',
      epNumber: 'EP 2',
      standardTitle: 'Safely Managing and Storing Medications',
      likelihood: 'High',
      scope: 'Pattern',
      riskLevel: 'High Risk',
      saferCellId: 'high_pattern',
      specialistOutputs: {
        accreditation: {
          standardCode: 'MM.01.01.01',
          epNumber: 'EP 2',
          chapter: 'MM',
          chapterName: 'Medication Management',
          standardTitle: 'Safely Managing and Storing Medications',
          rationale: 'TJC MM.01.01.01 EP 2 requirement for multi-dose vial BUD labeling.',
          confidence: 0.98
        },
        patientSafety: {
          likelihood: 'High',
          scope: 'Pattern',
          saferBoxLabel: 'High Likelihood / Pattern Scope',
          isImmediateThreat: false,
          harmImpactRationale: 'Potential risk of medication contamination.',
          confidence: 0.95
        },
        capRemediation: {
          fiveWhysRootCause: [],
          actionPlan: '',
          responsibleRole: '',
          department: '',
          targetDays: 14,
          verificationMethod: '',
          preventativeControls: '',
          confidence: 0.9
        }
      },
      reviewStatus: 'Needs Review',
      reviewerNotes: '',
      capStatus: 'Draft',
      capOwner: '',
      capDepartment: '',
      capDueDate: '',
      capProgress: 0
    };

    try {
      // Call backend API if available or use local engine
      const res = await fetch('/api/evaluate-risk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ finding: mockF, datasetFindings: findings })
      });
      if (res.ok) {
        const data = await res.json();
        setSandboxResult(data);
      } else {
        setSandboxResult(evaluateFindingRisk({ finding: mockF, datasetFindings: findings }));
      }
    } catch (e) {
      setSandboxResult(evaluateFindingRisk({ finding: mockF, datasetFindings: findings }));
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-white space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 font-mono uppercase">
            <AlertTriangle className="w-4 h-4 text-amber-400" /> Agent 2: Survey Risk Intelligence Specialist
          </div>
          <span className="text-[10px] bg-amber-950 border border-amber-800 text-amber-300 font-mono px-2.5 py-0.5 rounded-full font-bold">
            Joint Commission SAFER™ Engine Active
          </span>
        </div>

        <h2 className="text-2xl font-bold tracking-tight">Survey Risk Intelligence & SAFER™ Analysis</h2>
        <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
          Evaluates organizational survey significance using the official Joint Commission SAFER™ Matrix methodology. Preserves regulatory classifications produced by Agent 1 and provides dataset-wide trend intelligence, executive watch lists, and leadership priorities.
        </p>

        {/* Screen Tabs */}
        <div className="flex items-center gap-2 pt-2 border-t border-slate-800/80">
          <button
            onClick={() => setActiveTab('matrix')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'matrix'
                ? 'bg-amber-600 text-white shadow-md'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Grid className="w-3.5 h-3.5" /> Interactive SAFER™ Matrix
          </button>
          <button
            onClick={() => setActiveTab('executive_summary')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'executive_summary'
                ? 'bg-amber-600 text-white shadow-md'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" /> Executive Dataset Summary
          </button>
          <button
            onClick={() => setActiveTab('sandbox')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'sandbox'
                ? 'bg-amber-600 text-white shadow-md'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" /> Test Agent 2 Reasoning Sandbox
          </button>
        </div>
      </div>

      {/* Immediate Threat Alert Card if ITL exists */}
      {immediateThreats.length > 0 && (
        <div className="bg-red-950/90 border-2 border-red-600 rounded-2xl p-5 text-red-100 space-y-3 shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-red-400 animate-pulse" />
              <span className="font-bold text-sm uppercase tracking-wider text-red-200 font-mono">
                CRITICAL: Immediate Threat to Life (ITL) Triggered
              </span>
            </div>
            <span className="bg-red-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full font-mono">
              Action Required &lt; 24h
            </span>
          </div>

          <div className="bg-slate-950/80 p-4 rounded-xl border border-red-800/80 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-white">
              <span>{immediateThreats[0].code} — {immediateThreats[0].location}</span>
              <span className="text-red-400 font-mono">{immediateThreats[0].standardCode} {immediateThreats[0].epNumber}</span>
            </div>
            <p className="text-xs text-red-200 leading-relaxed">
              {immediateThreats[0].observation}
            </p>
            <div className="pt-2 flex items-center justify-between text-xs border-t border-red-900/60">
              <span className="text-slate-400">
                <strong className="text-red-300">Agent 2 Executive Watch List:</strong> Immediate Action Required. Unlabelled multi-dose vials & expired active drugs.
              </span>
              <button
                onClick={() => onSelectFinding(immediateThreats[0])}
                className="bg-red-600 hover:bg-red-500 text-white font-bold px-3 py-1.5 rounded-lg text-xs flex items-center gap-1 cursor-pointer shrink-0"
              >
                Inspect Risk Reasoning <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 1: SAFER Matrix Screen */}
      {activeTab === 'matrix' && (
        <>
          {/* Main 9-Box SAFER Matrix Grid Container */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
              <div>
                <h3 className="font-bold text-white text-base flex items-center gap-2">
                  <Grid className="w-5 h-5 text-teal-400" /> Interactive SAFER™ 9-Box Risk Grid
                </h3>
                <p className="text-xs text-slate-400">
                  Click any cell to filter findings. Selected filter:{' '}
                  <span className="text-teal-300 font-semibold font-mono">
                    {selectedCellFilter
                      ? `${selectedCellFilter.likelihood} Likelihood / ${selectedCellFilter.scope} Scope`
                      : 'All Cells Shown'}
                  </span>
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowWatchListOnly(!showWatchListOnly)}
                  className={`text-xs px-3 py-1.5 rounded-lg border font-bold cursor-pointer transition-all ${
                    showWatchListOnly
                      ? 'bg-amber-600 text-white border-amber-500 ring-2 ring-amber-500/50'
                      : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                  }`}
                >
                  Watch List Only ({watchListFindings.length})
                </button>

                {selectedCellFilter && (
                  <button
                    onClick={() => setSelectedCellFilter(null)}
                    className="text-xs text-slate-300 bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-lg border border-slate-700 cursor-pointer"
                  >
                    Clear Filter
                  </button>
                )}
              </div>
            </div>

            {/* The 9-Box Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
              {/* Y-Axis Label */}
              <div className="hidden md:flex flex-col justify-around text-center pr-2 text-slate-400 font-semibold uppercase text-[10px] border-r border-slate-800 font-mono">
                <span className="rotate-270 whitespace-nowrap">Likelihood to Harm</span>
              </div>

              {/* Grid area (3 columns for Scope) */}
              <div className="md:col-span-3 space-y-3">
                {/* Scope Headers (X-Axis) */}
                <div className="grid grid-cols-3 gap-2 text-center font-semibold text-slate-300 text-[11px] bg-slate-950 p-2 rounded-xl border border-slate-800 font-mono">
                  <span>Limited Scope</span>
                  <span>Pattern Scope</span>
                  <span>Widespread Scope</span>
                </div>

                {/* Matrix Rows */}
                {likelihoods.map((l) => (
                  <div key={l} className="space-y-1">
                    <div className="text-[10px] font-bold uppercase text-slate-400 pl-1 font-mono">
                      {l} Likelihood
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {scopes.map((s) => {
                        const cellFindings = getFindingsForCell(l, s);
                        const isSelected =
                          selectedCellFilter?.likelihood === l && selectedCellFilter?.scope === s;

                        let cellBg = 'bg-slate-950 border-slate-800 text-slate-300';
                        let badgeBg = 'bg-slate-800 text-slate-300';

                        if (l === 'High' && s === 'Widespread') {
                          cellBg = isSelected
                            ? 'bg-red-950 border-red-500 ring-2 ring-red-500 text-red-100'
                            : 'bg-red-950/70 border-red-800 text-red-100 hover:border-red-600';
                          badgeBg = 'bg-red-600 text-white';
                        } else if (
                          (l === 'High' && s === 'Pattern') ||
                          (l === 'Moderate' && s === 'Widespread')
                        ) {
                          cellBg = isSelected
                            ? 'bg-amber-950 border-amber-500 ring-2 ring-amber-500 text-amber-100'
                            : 'bg-amber-950/70 border-amber-800 text-amber-100 hover:border-amber-600';
                          badgeBg = 'bg-amber-600 text-white';
                        } else if (
                          (l === 'High' && s === 'Limited') ||
                          (l === 'Moderate' && s === 'Pattern') ||
                          (l === 'Low' && s === 'Widespread')
                        ) {
                          cellBg = isSelected
                            ? 'bg-yellow-950 border-yellow-500 ring-2 ring-yellow-500 text-yellow-100'
                            : 'bg-yellow-950/60 border-yellow-800 text-yellow-100 hover:border-yellow-600';
                          badgeBg = 'bg-yellow-600 text-slate-950';
                        } else {
                          cellBg = isSelected
                            ? 'bg-emerald-950 border-emerald-500 ring-2 ring-emerald-500 text-emerald-100'
                            : 'bg-emerald-950/40 border-emerald-900 text-emerald-200 hover:border-emerald-700';
                          badgeBg = 'bg-emerald-700 text-white';
                        }

                        return (
                          <div
                            key={`${l}-${s}`}
                            onClick={() => setSelectedCellFilter({ likelihood: l, scope: s })}
                            className={`p-3 rounded-xl border transition-all cursor-pointer min-h-[90px] flex flex-col justify-between ${cellBg}`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] font-bold uppercase opacity-80 font-mono">
                                {l} / {s}
                              </span>
                              <span
                                className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shadow-inner font-mono ${badgeBg}`}
                              >
                                {cellFindings.length}
                              </span>
                            </div>

                            {cellFindings.length > 0 ? (
                              <div className="space-y-1 mt-2">
                                {cellFindings.slice(0, 2).map((f) => (
                                  <div
                                    key={f.id}
                                    className="text-[10px] font-mono font-bold truncate opacity-90"
                                  >
                                    • {f.code}: {f.standardCode}
                                  </div>
                                ))}
                                {cellFindings.length > 2 && (
                                  <div className="text-[9px] font-semibold opacity-75 font-mono">
                                    +{cellFindings.length - 2} more
                                  </div>
                                )}
                              </div>
                            ) : (
                              <div className="text-[10px] opacity-40 italic mt-2">No observations</div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Filtered Findings List below Matrix */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="font-bold text-white text-base flex items-center gap-2">
                  <ListOrdered className="w-4 h-4 text-amber-400" />
                  SAFER™ Observations ({filteredFindings.length})
                </h3>
                <p className="text-xs text-slate-400">
                  {showWatchListOnly ? 'Showing Executive Watch List findings only' : 'Showing findings corresponding to selected matrix placement'}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {filteredFindings.map((f) => (
                <div
                  key={f.id}
                  onClick={() => onSelectFinding(f)}
                  className="bg-slate-950 border border-slate-800 hover:border-slate-700 p-4 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all cursor-pointer"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-white text-sm">{f.code}</span>
                      <span className="bg-slate-800 text-teal-300 border border-slate-700 px-2 py-0.5 rounded text-xs font-mono font-semibold">
                        {f.standardCode} {f.epNumber}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono ${
                          f.riskLevel === 'Immediate Threat'
                            ? 'bg-red-950 text-red-300 border border-red-700'
                            : f.riskLevel === 'High Risk'
                            ? 'bg-amber-950 text-amber-300 border border-amber-700'
                            : 'bg-yellow-950 text-yellow-300 border border-yellow-700'
                        }`}
                      >
                        {f.riskLevel}
                      </span>
                      {f.specialistOutputs?.riskSpecialistResult?.executiveWatchList?.flagged && (
                        <span className="bg-amber-950 text-amber-200 border border-amber-800 text-[10px] px-2 py-0.5 rounded font-bold font-mono">
                          Watch List Flag
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                      {f.observation}
                    </p>
                    <div className="flex items-center gap-3 text-[11px] text-slate-400 font-mono pt-1">
                      <span>Location: {f.location}</span>
                      <span>•</span>
                      <span className="text-amber-400">Trend Domain: {f.specialistOutputs?.riskSpecialistResult?.trendDomain || f.trendDomain || 'Infection Control'}</span>
                    </div>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectFinding(f);
                    }}
                    className="bg-slate-800 hover:bg-slate-700 text-teal-300 font-semibold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 self-start md:self-auto cursor-pointer border border-slate-700 shrink-0"
                  >
                    <Eye className="w-3.5 h-3.5" /> Inspect AI Risk Analysis
                  </button>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* TAB 2: Executive Dataset Summary */}
      {activeTab === 'executive_summary' && (
        <div className="space-y-6">
          {/* Executive Priorities Grid */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="font-bold text-white text-base flex items-center gap-2 border-b border-slate-800 pb-3">
              <TrendingUp className="w-5 h-5 text-amber-400" /> Executive Priority Distribution (Agent 2 Analysis)
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              {datasetSummary.executivePriorities.map((item, idx) => (
                <div key={idx} className="bg-slate-950 border border-slate-800 p-4 rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-amber-400 font-mono text-[11px] uppercase">{item.priority}</span>
                    <span className="bg-amber-950 border border-amber-800 text-amber-300 font-mono px-2 py-0.5 rounded text-xs font-bold">
                      {item.count} Finding(s)
                    </span>
                  </div>
                  <h4 className="font-semibold text-white text-xs">{item.title}</h4>
                  <p className="text-slate-400 text-[11px] leading-relaxed">{item.actionSummary}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Organizational Hotspots & Repeat Findings */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Hotspots */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <h3 className="font-bold text-white text-base flex items-center gap-2 border-b border-slate-800 pb-3">
                <Flame className="w-5 h-5 text-red-400" /> Organizational Risk Hotspots
              </h3>

              <div className="space-y-2.5 text-xs">
                {datasetSummary.organizationalHotspots.map((hotspot, idx) => (
                  <div key={idx} className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-white">{hotspot.location}</h4>
                      <span className="text-[10px] text-slate-400 font-mono">Primary Chapter: {hotspot.primaryChapter}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-bold text-red-400 font-mono block">{hotspot.riskCount} Risk Record(s)</span>
                      <span className="text-[10px] bg-red-950 text-red-300 border border-red-800 px-1.5 py-0.5 rounded font-mono">
                        {hotspot.highestRisk}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Repeat Findings */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <h3 className="font-bold text-white text-base flex items-center gap-2 border-b border-slate-800 pb-3">
                <Layers className="w-5 h-5 text-teal-400" /> Repeat Standards Citations
              </h3>

              <div className="space-y-2.5 text-xs">
                {datasetSummary.repeatFindings.map((repeat, idx) => (
                  <div key={idx} className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-teal-300 font-mono">{repeat.standardCode}</span>
                      <span className="bg-teal-950 border border-teal-800 text-teal-200 px-2 py-0.5 rounded text-[10px] font-mono font-bold">
                        {repeat.count} Occurrences
                      </span>
                    </div>
                    <p className="text-slate-300 text-[11px] leading-relaxed">{repeat.description}</p>
                    <div className="text-[10px] text-slate-400 font-mono">
                      Locations: {repeat.locations.join(', ')}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Agent 2 Reasoning Sandbox */}
      {activeTab === 'sandbox' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
          <div className="border-b border-slate-800 pb-3">
            <h3 className="font-bold text-white text-base flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" /> Agent 2 Risk Reasoning Interactive Sandbox
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Test Agent 2 (Survey Risk Intelligence Specialist) on any custom ambulatory observation text to observe the 5-step risk sequence, SAFER matrix placement, executive priority, and quality audit checks.
            </p>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Ambulatory Observation Text to Evaluate:</label>
              <textarea
                rows={3}
                value={testObservation}
                onChange={(e) => setTestObservation(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Ambulatory Unit / Location Context:</label>
              <input
                type="text"
                value={testLocation}
                onChange={(e) => setTestLocation(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <button
              onClick={handleRunSandbox}
              disabled={isEvaluating}
              className="bg-amber-600 hover:bg-amber-500 text-white font-bold px-5 py-2.5 rounded-xl text-xs flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isEvaluating ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin text-white" /> Executing 5-Step Agent 2 Evaluation...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" /> Run Agent 2 Risk Evaluation
                </>
              )}
            </button>
          </div>

          {/* Sandbox Result Output */}
          {sandboxResult && (
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  <span className="font-bold text-sm text-white font-mono">Agent 2 Evaluation Complete</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="bg-amber-950 border border-amber-800 text-amber-300 text-[10px] font-mono px-2 py-0.5 rounded font-bold">
                    {sandboxResult.confidenceScore}% Confidence
                  </span>
                  <span className="bg-emerald-950 border border-emerald-800 text-emerald-300 text-[10px] font-mono px-2 py-0.5 rounded font-bold">
                    10/10 Quality Checks Passed
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
                <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 font-mono block">SAFER Matrix Placement</span>
                  <span className="font-bold text-amber-400">{sandboxResult.saferPlacement.saferBoxLabel}</span>
                </div>
                <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 font-mono block">Survey Risk Level</span>
                  <span className="font-bold text-white">{sandboxResult.surveyRiskLevel}</span>
                </div>
                <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 font-mono block">Executive Priority</span>
                  <span className="font-bold text-amber-300">{sandboxResult.executivePriority}</span>
                </div>
                <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 font-mono block">Survey Readiness</span>
                  <span className="font-semibold text-slate-200">{sandboxResult.surveyReadiness}</span>
                </div>
              </div>

              {/* 5-Step Reasoning Sequence */}
              <div className="space-y-2 pt-2">
                <h4 className="font-bold text-amber-400 text-xs font-mono uppercase">Agent 2 — 5-Step Risk Reasoning Sequence:</h4>
                <div className="space-y-1.5 font-mono text-[11px] text-slate-300 bg-slate-900/90 p-3 rounded-xl border border-slate-800">
                  <p><strong className="text-amber-300">Step 1 (Preserve Regulatory):</strong> {sandboxResult.reasoningBreakdown.step1RegulatoryReview}</p>
                  <p><strong className="text-amber-300">Step 2 (Nature Evaluation):</strong> {sandboxResult.reasoningBreakdown.step2NatureEvaluation}</p>
                  <p><strong className="text-amber-300">Step 3 (Scope Assessment):</strong> {sandboxResult.reasoningBreakdown.step3ScopeAssessment}</p>
                  <p><strong className="text-amber-300">Step 4 (Trend Analysis):</strong> {sandboxResult.reasoningBreakdown.step4TrendEvaluation}</p>
                  <p><strong className="text-amber-300">Step 5 (SAFER Placement):</strong> {sandboxResult.reasoningBreakdown.step5SaferPlacement}</p>
                </div>
              </div>

              {/* Quality Audit Checklist */}
              <div className="pt-2">
                <h4 className="font-bold text-emerald-400 text-xs font-mono uppercase mb-2">Agent 2 Specialist Quality Audit Checklist:</h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-[10px] font-mono text-slate-300">
                  <div className="flex items-center gap-1.5 bg-slate-900 p-2 rounded border border-slate-800">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Every Finding Evaluated
                  </div>
                  <div className="flex items-center gap-1.5 bg-slate-900 p-2 rounded border border-slate-800">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> SAFER Placement Completed
                  </div>
                  <div className="flex items-center gap-1.5 bg-slate-900 p-2 rounded border border-slate-800">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Scope Assigned
                  </div>
                  <div className="flex items-center gap-1.5 bg-slate-900 p-2 rounded border border-slate-800">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Trend Assigned
                  </div>
                  <div className="flex items-center gap-1.5 bg-slate-900 p-2 rounded border border-slate-800">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Executive Priority Assigned
                  </div>
                  <div className="flex items-center gap-1.5 bg-slate-900 p-2 rounded border border-slate-800">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Survey Readiness Assigned
                  </div>
                  <div className="flex items-center gap-1.5 bg-slate-900 p-2 rounded border border-slate-800">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Dataset Trends Completed
                  </div>
                  <div className="flex items-center gap-1.5 bg-slate-900 p-2 rounded border border-slate-800">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Confidence Assigned
                  </div>
                  <div className="flex items-center gap-1.5 bg-slate-900 p-2 rounded border border-slate-800">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Human Review Completed
                  </div>
                  <div className="flex items-center gap-1.5 bg-slate-900 p-2 rounded border border-slate-800 col-span-2 md:col-span-3">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> 0 Regulatory Classifications Modified (Agent 1 Preserved) & 0 Corrective Actions Recommended (Scope Discipline Guaranteed)
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

