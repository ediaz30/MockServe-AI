export type ScreenId =
  | 'dashboard'
  | 'upload'
  | 'analysis'
  | 'findings'
  | 'standards'
  | 'risk'
  | 'cap'
  | 'detail'
  | 'export';

export type WorkflowStepId =
  | 'upload'
  | 'validate'
  | 'analysis'
  | 'review'
  | 'approve'
  | 'export';

export type AnalysisSubStepId =
  | 'validate_dataset'
  | 'standards_classification'
  | 'safer_risk'
  | 'trend_analysis'
  | 'cap_planning'
  | 'dashboard_generation';

export type WorkflowStatus =
  | 'Waiting'
  | 'Processing'
  | 'Complete'
  | 'Needs Review'
  | 'Error';

export type TJCChapter =
  | 'IC'   // Infection Prevention and Control
  | 'MM'   // Medication Management
  | 'EC'   // Environment of Care
  | 'LS'   // Life Safety
  | 'NPSG' // National Patient Safety Goals
  | 'HR'   // Human Resources
  | 'PC'   // Provision of Care
  | 'RI'   // Rights and Responsibilities
  | 'LD'   // Leadership
  | 'RC'   // Record of Care
  | 'EM'   // Emergency Management
  | 'WT'   // Waived Testing
  | 'TS'   // Transplant Safety
  | 'IM'   // Information Management
  | 'APR'; // Accreditation Participation Requirements

export type HarmLikelihood = 'High' | 'Moderate' | 'Low';
export type HarmScope = 'Widespread' | 'Pattern' | 'Limited';

export type ReviewStatus = 'Needs Review' | 'Approved' | 'Edited' | 'Rejected';

export type CAPStatus =
  | 'Draft'
  | 'Pending Review'
  | 'In Progress'
  | 'Verified Compliant'
  | 'Overdue';

export interface StandardsCandidate {
  chapter: TJCChapter;
  chapterName: string;
  standardCode: string;
  epNumber: string;
  standardTitle: string;
  verbatimEpLanguage: string;
  matchScore: number; // 0 - 100
  matchRationale: string;
}

export interface Agent1ReasoningBreakdown {
  observedFacts: string;
  reasonableRegulatoryInference: string;
  assumptionsRequiringHumanValidation: string;
}

export interface Agent1QualityCheck {
  everyFindingReviewed: boolean;
  regulatoryConceptIdentified: boolean;
  chapterAssigned: boolean;
  standardAssigned: boolean;
  epAssigned: boolean;
  epLanguageIncluded: boolean;
  confidenceAssigned: boolean;
  humanReviewStatusAssigned: boolean;
  noUnsupportedRequirementsGenerated: boolean;
  noCorrectiveActionsRecommended: boolean;
}

export type TrendClassification = 'Isolated' | 'Repeat' | 'Emerging' | 'Established' | 'Systemic';

export type ExecutivePriority =
  | 'Routine Monitoring'
  | 'Department Review'
  | 'Leadership Review'
  | 'Executive Escalation'
  | 'Immediate Action Required';

export type SurveyReadiness =
  | 'Survey Ready'
  | 'Minor Improvement Needed'
  | 'Moderate Improvement Needed'
  | 'Significant Improvement Needed'
  | 'Immediate Leadership Attention';

export interface Agent2ReasoningBreakdown {
  step1RegulatoryReview: string;
  step2NatureEvaluation: string;
  step3ScopeAssessment: string;
  step4TrendEvaluation: string;
  step5SaferPlacement: string;
}

export interface Agent2QualityCheck {
  everyFindingEvaluated: boolean;
  saferMatrixPlacementCompleted: boolean;
  scopeAssigned: boolean;
  trendAssigned: boolean;
  executivePriorityAssigned: boolean;
  surveyReadinessAssigned: boolean;
  datasetTrendsCompleted: boolean;
  confidenceAssigned: boolean;
  humanReviewCompleted: boolean;
  noRegulatoryClassificationsModified: boolean;
  noCorrectiveActionsRecommended: boolean;
}

export type CAPHumanReviewStatus =
  | 'Review Not Required'
  | 'Review Recommended'
  | 'Review Required'
  | 'Escalation Recommended';

export type CAPTimeframe =
  | 'Immediate or within 24 hours'
  | 'Within 7 days'
  | 'Within 30 days'
  | 'Within 60 days'
  | 'Within 90 days';

export interface Agent3ReasoningBreakdown {
  step1UpstreamPreservation: string;
  step2ImmediateCorrection: string;
  step3ContributingFactorsAndSystemicIntervention: string;
  step4RoleAccountabilityAndTimeframe: string;
  step5AuditAndSustainabilityPlan: string;
}

export interface Agent3QualityCheck {
  everyFindingAddressed: boolean;
  immediateCorrectionAssigned: boolean;
  contributingFactorsIdentified: boolean;
  longTermActionAssigned: boolean;
  responsibleRoleAssigned: boolean;
  targetTimeframeAssigned: boolean;
  processMeasureDefined: boolean;
  outcomeMeasureDefined: boolean;
  auditPlanDefined: boolean;
  sustainabilityStrategyDefined: boolean;
  escalationCriteriaDefined: boolean;
  datasetAnalysisCompleted: boolean;
  confidenceScoreAssigned: boolean;
  noClassificationOrRiskModified: boolean;
  noPunitiveActionRecommended: boolean;
}

export interface CAPAuditPlan {
  auditMethod: string;
  auditSample: string;
  auditFrequency: string;
  auditDuration: string;
  complianceTarget: string;
  escalationThreshold: string;
}

export interface CAPSpecialistResult {
  findingId?: string;
  findingSummary: string;
  assignedChapter: TJCChapter;
  assignedStandardAndEp: string;
  riskPriority: 'Immediate Threat' | 'High Risk' | 'Moderate Risk' | 'Low Risk';
  immediateCorrection: string;
  possibleContributingFactors: string[];
  longTermCorrectiveAction: string;
  primaryResponsibleRole: string;
  supportingRoles: string[];
  targetTimeframe: CAPTimeframe;
  processMeasure: string;
  outcomeMeasure: string;
  auditPlan: CAPAuditPlan;
  sustainabilityStrategy: string;
  escalationCriteria: string;
  humanReviewStatus: CAPHumanReviewStatus;
  confidenceScore: number; // 0 - 100
  reasoningBreakdown: Agent3ReasoningBreakdown;
  qualityCheck: Agent3QualityCheck;
}

export interface HighestPriorityAction {
  findingId: string;
  findingCode: string;
  standardCode: string;
  immediateAction: string;
  owner: string;
  timeframe: string;
}

export interface SharedCAPTheme {
  theme: string;
  description: string;
  affectedChapters: TJCChapter[];
}

export interface SystemLevelIntervention {
  title: string;
  category: string;
  description: string;
  expectedImpact: string;
}

export interface OpportunityToConsolidate {
  consolidatedTitle: string;
  findingCodes: string[];
  sharedIntervention: string;
}

export interface DatasetCAPSummary {
  totalFindingsReviewed: number;
  highestPriorityCorrectiveActions: HighestPriorityAction[];
  sharedCorrectiveActionThemes: SharedCAPTheme[];
  recommendedSystemLevelInterventions: SystemLevelIntervention[];
  findingsRequiringImmediateAction: string[];
  findingsRequiringMultidisciplinaryReview: string[];
  opportunitiesToConsolidate: OpportunityToConsolidate[];
  recommendedLeadershipPriorities: string[];
  overallImplementationConsiderations: string[];
  executiveSummary: string;
}

export interface RiskMonitoringResult {
  findingId?: string;
  surveyRiskLevel: 'Immediate Threat' | 'High Risk' | 'Moderate Risk' | 'Low Risk';
  saferPlacement: {
    likelihood: HarmLikelihood;
    scope: HarmScope;
    isImmediateThreat: boolean;
    saferBoxLabel: string;
    saferCellId: string;
  };
  scope: HarmScope;
  trendClassification: TrendClassification;
  trendDomain: string;
  executivePriority: ExecutivePriority;
  surveyReadiness: SurveyReadiness;
  executiveWatchList: {
    flagged: boolean;
    rationale: string;
  };
  surveyRiskRationale: string;
  confidenceScore: number; // 0 - 100
  confidenceLevel: 'High' | 'Moderate' | 'Low';
  isProvisional: boolean;
  unableToDetermine: boolean;
  unableToDetermineRationale?: string;
  humanReviewStatus: ReviewStatus;
  reasoningBreakdown: Agent2ReasoningBreakdown;
  qualityCheck: Agent2QualityCheck;
}

export interface OrganizationalHotspot {
  location: string;
  riskCount: number;
  highestRisk: string;
  primaryChapter: TJCChapter;
}

export interface RepeatFindingTrend {
  standardCode: string;
  count: number;
  locations: string[];
  description: string;
}

export interface SystemicRiskIssue {
  domain: string;
  description: string;
  riskImpact: string;
}

export interface ExecutivePrioritySummary {
  priority: ExecutivePriority;
  title: string;
  count: number;
  actionSummary: string;
}

export interface DatasetRiskSummary {
  organizationalHotspots: OrganizationalHotspot[];
  repeatFindings: RepeatFindingTrend[];
  systemicIssues: SystemicRiskIssue[];
  topStandards: { standardCode: string; title: string; count: number }[];
  topChapters: { chapter: TJCChapter; name: string; count: number }[];
  executivePriorities: ExecutivePrioritySummary[];
}

export interface StandardsClassificationResult {
  findingId?: string;
  originalFinding: string;
  observedObjectProcess: string; // Step 1
  expandedRegulatoryContext: string; // Step 2
  underlyingRegulatoryConcept: string; // Step 3
  candidateStandardsEvaluated: StandardsCandidate[]; // Step 4
  primaryChapter: TJCChapter;
  primaryChapterName: string;
  primaryStandard: string;
  primaryEp: string;
  standardTitle: string;
  verbatimEpLanguage: string;
  primaryCandidateStandard: string;
  secondaryCandidateStandard?: string;
  regulatoryRationale: string;
  confidenceScore: number; // 0 - 100
  confidenceLevel: 'High' | 'Moderate' | 'Low';
  isProvisional: boolean;
  unableToDetermine: boolean;
  unableToDetermineRationale?: string;
  humanReviewStatus: ReviewStatus;
  reasoningBreakdown: Agent1ReasoningBreakdown;
  additionalInfoNeeded?: string;
  qualityCheck: Agent1QualityCheck;
}

export interface AISpecialistOutput {
  accreditation: {
    standardCode: string;
    epNumber: string;
    chapter: TJCChapter;
    chapterName: string;
    standardTitle: string;
    rationale: string;
    confidence: number;
    verbatimEpLanguage?: string;
  };
  standardsSpecialistResult?: StandardsClassificationResult;
  patientSafety: {
    likelihood: HarmLikelihood;
    scope: HarmScope;
    saferBoxLabel: string;
    isImmediateThreat: boolean;
    harmImpactRationale: string;
    confidence: number;
  };
  riskSpecialistResult?: RiskMonitoringResult;
  capSpecialistResult?: CAPSpecialistResult;
  capRemediation: {
    fiveWhysRootCause: string[];
    actionPlan: string;
    responsibleRole: string;
    department: string;
    targetDays: number;
    verificationMethod: string;
    preventativeControls: string;
    confidence: number;
  };
}

export interface Finding {
  id: string;
  code: string;
  location: string;
  facilityUnit: string;
  surveyDate: string;
  surveyor: string;
  observation: string;
  chapter: TJCChapter;
  chapterName: string;
  standardCode: string;
  epNumber: string;
  standardTitle: string;
  likelihood: HarmLikelihood;
  scope: HarmScope;
  riskLevel: 'Immediate Threat' | 'High Risk' | 'Moderate Risk' | 'Low Risk';
  saferCellId: string; // e.g. "high_widespread", "moderate_pattern"
  trendClassification?: TrendClassification;
  trendDomain?: string;
  executivePriority?: ExecutivePriority;
  surveyReadiness?: SurveyReadiness;
  executiveWatchList?: boolean;
  watchListRationale?: string;
  specialistOutputs: AISpecialistOutput;
  reviewStatus: ReviewStatus;
  reviewerNotes: string;
  reviewerName?: string;
  reviewedAt?: string;
  editedObservation?: string;
  editedActionPlan?: string;
  capStatus: CAPStatus;
  capOwner: string;
  capDepartment: string;
  capDueDate: string;
  capProgress: number; // 0-100
  evidenceFiles?: string[];
}

export interface AnalysisPipelineStep {
  id: AnalysisSubStepId;
  title: string;
  description: string;
  status: WorkflowStatus;
  progressPercent: number;
  specialistAssigned: string;
  logMessages: string[];
  executionTimeMs?: number;
}

export interface SurveyDataset {
  id: string;
  name: string;
  uploadedAt: string;
  recordCount: number;
  facilityName: string;
  surveyType: string;
  status: 'Valid' | 'Has Warnings' | 'Invalid';
  validationErrorsCount: number;
  findings: Finding[];
}

export interface TJCStandardSummary {
  chapter: TJCChapter;
  chapterName: string;
  totalFindings: number;
  highRiskCount: number;
  complianceRate: number; // e.g., 84.5%
  topStandard: string;
  topEp: string;
}
