import { Finding, SurveyDataset, TJCStandardSummary, AnalysisPipelineStep } from '../types/survey';

export const INITIAL_FINDINGS: Finding[] = [
  {
    id: 'f-001',
    code: 'FIND-2026-001',
    location: 'Endoscopy Suite - Decontamination Room B',
    facilityUnit: 'Main Campus Ambulatory Surgery',
    surveyDate: '2026-07-14',
    surveyor: 'Patricia Miller, RN (Lead Surveyor)',
    observation: 'Observed flexible endoscope channel flushing log missing 3 consecutive days of water quality testing records. Endoscope drying cabinet held scopes without date-stamped reprocessing tags.',
    chapter: 'IC',
    chapterName: 'Infection Prevention and Control',
    standardCode: 'IC.02.02.01',
    epNumber: 'EP 4',
    standardTitle: 'Reprocessing Medical Equipment, Devices, and Supplies',
    likelihood: 'High',
    scope: 'Pattern',
    riskLevel: 'High Risk',
    saferCellId: 'high_pattern',
    specialistOutputs: {
      accreditation: {
        standardCode: 'IC.02.02.01',
        epNumber: 'EP 4',
        chapter: 'IC',
        chapterName: 'Infection Prevention and Control',
        standardTitle: 'Reprocessing Medical Equipment, Devices, and Supplies',
        rationale: 'TJC requires strict adherence to manufacturer Instructions for Use (IFU) for high-level disinfection. Omission of daily water testing logs directly violates EP 4.',
        verbatimEpLanguage: 'The organization implements infection prevention and control activities when doing the following: Storing medical equipment, devices, and supplies. Performing intermediate and high-level disinfection and sterilization of medical equipment, devices, and supplies in accordance with manufacturer Instructions for Use (IFU).',
        confidence: 0.98
      },
      patientSafety: {
        likelihood: 'High',
        scope: 'Pattern',
        saferBoxLabel: 'High Likelihood / Pattern Scope',
        isImmediateThreat: false,
        harmImpactRationale: 'Failure to verify water purity and scope drying integrity exposes multiple endoscopy patients to cross-contamination risks and bio-burden transfer.',
        confidence: 0.95
      },
      riskSpecialistResult: {
        findingId: 'f-001',
        surveyRiskLevel: 'High Risk',
        saferPlacement: {
          likelihood: 'High',
          scope: 'Pattern',
          isImmediateThreat: false,
          saferBoxLabel: 'High Likelihood / Pattern Scope',
          saferCellId: 'high_pattern'
        },
        scope: 'Pattern',
        trendClassification: 'Repeat',
        trendDomain: 'Infection Prevention & Control',
        executivePriority: 'Leadership Review',
        surveyReadiness: 'Moderate Improvement Needed',
        executiveWatchList: {
          flagged: true,
          rationale: 'Flagged for Executive Watch List due to High Risk level with Pattern scope and Repeat trend under IC.02.02.01 EP 4.'
        },
        surveyRiskRationale: 'Joint Commission SAFER Matrix Placement: High Likelihood / Pattern Scope. Water testing omissions and scope drying tag gaps create a repeat process breakdown in Gastroenterology. Executive priority designated as Leadership Review.',
        confidenceScore: 97,
        confidenceLevel: 'High',
        isProvisional: false,
        unableToDetermine: false,
        humanReviewStatus: 'Needs Review',
        reasoningBreakdown: {
          step1RegulatoryReview: 'Reviewed Agent 1 output: Chapter IC (Infection Prevention and Control), Standard IC.02.02.01 (EP 4): "Reprocessing Medical Equipment, Devices, and Supplies". Preserved without modification.',
          step2NatureEvaluation: 'Process Impact: High-significance process gap violating standardized reprocessing IFU. Safety Consequence: Direct infection risk to endoscopy patient population.',
          step3ScopeAssessment: 'Scope evaluated as "Pattern". Documented across 3 consecutive days in Endoscopy Decontamination Room B.',
          step4TrendEvaluation: 'Trend Classified: Repeat within Domain: "Infection Prevention & Control". Correlated with historical reprocessing logs.',
          step5SaferPlacement: 'SAFER Matrix Cell: [High Likelihood / Pattern Scope]. Risk Level: High Risk. Executive Priority: Leadership Review. Survey Readiness: Moderate Improvement Needed.'
        },
        qualityCheck: {
          everyFindingEvaluated: true,
          saferMatrixPlacementCompleted: true,
          scopeAssigned: true,
          trendAssigned: true,
          executivePriorityAssigned: true,
          surveyReadinessAssigned: true,
          datasetTrendsCompleted: true,
          confidenceAssigned: true,
          humanReviewCompleted: true,
          noRegulatoryClassificationsModified: true,
          noCorrectiveActionsRecommended: true
        }
      },
      capSpecialistResult: {
        findingId: 'f-001',
        findingSummary: 'Water quality logs for automated endoscope reprocessor (AER) missing for 3 consecutive days. Scope drying time tags missing on 4 hanged scopes in Decontamination Room B.',
        assignedChapter: 'IC',
        assignedStandardAndEp: 'IC.02.02.01 EP 4',
        riskPriority: 'High Risk',
        immediateCorrection: 'Immediately re-process affected endoscopes per IFU, verify water testing log parameters, and apply color-coded drying validation tags to all hanged scopes in Decontamination Room B.',
        possibleContributingFactors: [
          'Possible contributing factor: Shift handoff workflow gap without required log verification step.',
          'Potential contributing factor: Non-standardized scope hanging tags in Decontamination Room B.',
          'Requires local validation: SOP update cycle delay following recent manufacturer IFU revision.'
        ],
        longTermCorrectiveAction: 'Redesign endoscopy reprocessing workflow: Install physical scope drying timer hardware, implement mandatory visual hang-tags with date/time stamps, and embed electronic log entry in EHR reprocessing module.',
        primaryResponsibleRole: 'Infection Preventionist',
        supportingRoles: ['Nurse Manager', 'Clinic Manager', 'Department Educator'],
        targetTimeframe: 'Within 7 days',
        processMeasure: 'Percentage of scope reprocessing cycles with complete digital logs and physical drying tags applied (Target: 100%).',
        outcomeMeasure: 'Zero scope drying or water purity documentation omissions across 90 consecutive audit days.',
        auditPlan: {
          auditMethod: 'Weekly random visual sampling of Decontamination Room B scope hanging racks and digital reprocessor log entries.',
          auditSample: '15 randomly selected scope reprocessing cycles per week.',
          auditFrequency: 'Weekly for 30 days, then Monthly for 60 days.',
          auditDuration: '90 days or until 95% compliance threshold sustained.',
          complianceTarget: '100% compliance with immediate safety controls, ≥95% with process audits.',
          escalationThreshold: 'Any single weekly audit result below 90% triggers immediate escalation to Infection Control Committee.'
        },
        sustainabilityStrategy: 'Incorporate scope drying and water testing verification into daily charge nurse rounding checklists, mandate annual competency validation for reprocessing techs, and review monthly compliance in Infection Control Committee.',
        escalationCriteria: 'Two consecutive weekly audit failures below 95% or any un-tagged scope found in clinical storage triggers immediate escalation to Medical Director and Practice Administrator.',
        humanReviewStatus: 'Review Required',
        confidenceScore: 96,
        reasoningBreakdown: {
          step1UpstreamPreservation: 'Agent 3 Input Verification: Preserved Agent 1 Regulatory Classification (IC IC.02.02.01 EP 4) and Agent 2 Risk Evaluation (High Risk) without modification.',
          step2ImmediateCorrection: 'Immediate Corrective Action: Re-process affected endoscopes, log water testing parameters, and affix visual drying tags. Addresses active bio-burden risk immediately.',
          step3ContributingFactorsAndSystemicIntervention: 'Systemic Redesign: Identified shift handoff log gap and non-standardized hanging tags as potential factors. Designed physical timer forcing functions and electronic EHR logging (avoiding sole re-education).',
          step4RoleAccountabilityAndTimeframe: 'Accountability: Primary Owner: [Infection Preventionist], Supporting: [Nurse Manager, Clinic Manager, Department Educator]. Timeframe: Within 7 days (Aligned to High Risk priority).',
          step5AuditAndSustainabilityPlan: 'Audit Plan: Weekly sampling (15 cycles/wk). Compliance Target: 100%. Escalation Threshold: <90% triggers Infection Control Committee review. Review Status: Review Required.'
        },
        qualityCheck: {
          everyFindingAddressed: true,
          immediateCorrectionAssigned: true,
          contributingFactorsIdentified: true,
          longTermActionAssigned: true,
          responsibleRoleAssigned: true,
          targetTimeframeAssigned: true,
          processMeasureDefined: true,
          outcomeMeasureDefined: true,
          auditPlanDefined: true,
          sustainabilityStrategyDefined: true,
          escalationCriteriaDefined: true,
          datasetAnalysisCompleted: true,
          confidenceScoreAssigned: true,
          noClassificationOrRiskModified: true,
          noPunitiveActionRecommended: true
        }
      },
      capRemediation: {
        fiveWhysRootCause: [
          '1. Why were water logs missing? Staff skipped manual log entries during morning shift handoff.',
          '2. Why during handoff? Handoff checklist lacked explicit water quality sign-off line.',
          '3. Why no line item? IFU update 6 months ago was not reflected in local standard operating procedure.',
          '4. Why was SOP stale? Annual policy review cycle was overdue by 4 months.',
          '5. Root Cause: Inadequate policy revision workflow and absence of digital auditing controls.'
        ],
        actionPlan: 'Transition from paper log to barcoded digital verification app on handheld scanner. Mandate daily automated audit alerts to Endoscopy Nurse Lead if testing is not logged by 08:00 AM.',
        responsibleRole: 'Endoscopy Nurse Supervisor & Infection Preventionist',
        department: 'Gastroenterology / Ambulatory Surgery',
        targetDays: 14,
        verificationMethod: 'Weekly random audit of 20 scope reprocessing records for 60 consecutive days.',
        preventativeControls: 'Automated electronic stop-gate requiring water quality clearance before scope release.',
        confidence: 0.92
      }
    },
    reviewStatus: 'Needs Review',
    reviewerNotes: '',
    capStatus: 'In Progress',
    capOwner: 'Sarah Jenkins, BSN, RN',
    capDepartment: 'Gastroenterology',
    capDueDate: '2026-08-01',
    capProgress: 45,
    evidenceFiles: ['water_quality_SOP_v2.pdf', 'endoscopy_decon_audit.xlsx']
  },
  {
    id: 'f-002',
    code: 'FIND-2026-002',
    location: 'Urgent Care - Medication Prep Clean Room',
    facilityUnit: 'Westside Urgent Care Center',
    surveyDate: '2026-07-15',
    surveyor: 'Dr. Robert Vance, MD',
    observation: 'Two opened multi-dose vials of Bacteriostatic 0.9% Sodium Chloride in medication cart missing 28-day beyond-use date (BUD) labels. One expired Lidocaine 1% vial found in active medication bin.',
    chapter: 'MM',
    chapterName: 'Medication Management',
    standardCode: 'MM.01.01.01',
    epNumber: 'EP 2',
    standardTitle: 'Safely Managing and Storing Medications',
    likelihood: 'High',
    scope: 'Widespread',
    riskLevel: 'Immediate Threat',
    saferCellId: 'high_widespread',
    specialistOutputs: {
      accreditation: {
        standardCode: 'MM.01.01.01',
        epNumber: 'EP 2',
        chapter: 'MM',
        chapterName: 'Medication Management',
        standardTitle: 'Safely Managing and Storing Medications',
        rationale: 'Absence of BUD dates on opened multi-dose vials violates United States Pharmacopeia (USP <797>) and TJC MM.01.01.01 EP 2 requirements.',
        verbatimEpLanguage: 'The organization stores medications according to the manufacturers\' recommendations. Multi-dose injectable vials opened in patient care areas must be dated when opened and discarded within 28 days or per manufacturer recommendation.',
        confidence: 0.99
      },
      patientSafety: {
        likelihood: 'High',
        scope: 'Widespread',
        saferBoxLabel: 'High Likelihood / Widespread Scope (Immediate Threat Potential)',
        isImmediateThreat: true,
        harmImpactRationale: 'Administering expired or contaminated multi-dose injectable medications carries severe risk of septicemia, abscesses, and toxic reactions across multiple clinical departments.',
        confidence: 0.97
      },
      riskSpecialistResult: {
        findingId: 'f-002',
        surveyRiskLevel: 'Immediate Threat',
        saferPlacement: {
          likelihood: 'High',
          scope: 'Widespread',
          isImmediateThreat: true,
          saferBoxLabel: 'Immediate Threat to Life / Health / Safety',
          saferCellId: 'immediate_threat'
        },
        scope: 'Widespread',
        trendClassification: 'Systemic',
        trendDomain: 'Medication Safety & Management',
        executivePriority: 'Immediate Action Required',
        surveyReadiness: 'Immediate Leadership Attention',
        executiveWatchList: {
          flagged: true,
          rationale: 'CRITICAL: Immediate Threat status triggered due to unlabelled open multi-dose vials and expired active injectable drugs in Urgent Care.'
        },
        surveyRiskRationale: 'Joint Commission SAFER Matrix Placement: Immediate Threat to Life / Health / Safety. Unlabelled multi-dose vials and expired parenteral drugs in active medication bins pose immediate septicemia and toxic reaction risks across multiple departments.',
        confidenceScore: 99,
        confidenceLevel: 'High',
        isProvisional: false,
        unableToDetermine: false,
        humanReviewStatus: 'Needs Review',
        reasoningBreakdown: {
          step1RegulatoryReview: 'Reviewed Agent 1 output: Chapter MM (Medication Management), Standard MM.01.01.01 (EP 2): "Safely Managing and Storing Medications". Preserved without modification.',
          step2NatureEvaluation: 'Process Impact: Critical process breakdown presenting direct and immediate operational hazard. Safety Consequence: High probability of severe patient infection/toxicity.',
          step3ScopeAssessment: 'Scope evaluated as "Widespread". Multidose vial BUD omissions found across urgent care and clinic med rooms.',
          step4TrendEvaluation: 'Trend Classified: Systemic within Domain: "Medication Safety & Management". Repeated across multiple ambulatory sites.',
          step5SaferPlacement: 'SAFER Matrix Cell: [Immediate Threat to Life/Health/Safety]. Risk Level: Immediate Threat. Executive Priority: Immediate Action Required. Survey Readiness: Immediate Leadership Attention.'
        },
        qualityCheck: {
          everyFindingEvaluated: true,
          saferMatrixPlacementCompleted: true,
          scopeAssigned: true,
          trendAssigned: true,
          executivePriorityAssigned: true,
          surveyReadinessAssigned: true,
          datasetTrendsCompleted: true,
          confidenceAssigned: true,
          humanReviewCompleted: true,
          noRegulatoryClassificationsModified: true,
          noCorrectiveActionsRecommended: true
        }
      },
      capRemediation: {
        fiveWhysRootCause: [
          '1. Why were BUD labels missing? Staff used plain tape instead of standardized BUD stickers.',
          '2. Why plain tape? Pre-printed BUD sticker dispenser was empty for 2 weeks.',
          '3. Why empty? Stock order was not submitted by lead pharmacy tech.',
          '4. Root Cause: Lack of daily pyxis/med-cart supply checklist and automated reorder points.'
        ],
        actionPlan: 'Implement mandatory BUD pre-printed sticker dispensers attached directly to all Pyxis med stations. Conduct 100% sweep of all 8 ambulatory med rooms. Establish weekly pharmacy technician med-room audits.',
        responsibleRole: 'Lead Ambulatory Pharmacist',
        department: 'Pharmacy & Outpatient Clinics',
        targetDays: 7,
        verificationMethod: '100% inspection of medication storage areas twice weekly for 1 month, then monthly.',
        preventativeControls: 'Automated Pyxis warning requiring BUD confirmation entry upon vial retrieval.',
        confidence: 0.96
      }
    },
    reviewStatus: 'Needs Review',
    reviewerNotes: '',
    capStatus: 'Pending Review',
    capOwner: 'David Ross, PharmD',
    capDepartment: 'Ambulatory Pharmacy Services',
    capDueDate: '2026-07-25',
    capProgress: 20,
    evidenceFiles: ['med_room_sweep_checklist.pdf']
  },
  {
    id: 'f-003',
    code: 'FIND-2026-003',
    location: 'Pediatrics Outpatient Clinic - Room 104',
    facilityUnit: 'North Clinic Building',
    surveyDate: '2026-07-15',
    surveyor: 'Elena Rostova, MHA (Safety Specialist)',
    observation: 'Emergency eyewash station inspection log showed no documentation for weekly 3-minute flush tests during May and June. Eyewash bowl contained dust accumulation and blocked drainage nozzle.',
    chapter: 'EC',
    chapterName: 'Environment of Care',
    standardCode: 'EC.02.05.01',
    epNumber: 'EP 15',
    standardTitle: 'Utility Systems Inspection, Testing, and Maintenance',
    likelihood: 'Moderate',
    scope: 'Pattern',
    riskLevel: 'Moderate Risk',
    saferCellId: 'moderate_pattern',
    specialistOutputs: {
      accreditation: {
        standardCode: 'EC.02.05.01',
        epNumber: 'EP 15',
        chapter: 'EC',
        chapterName: 'Environment of Care',
        standardTitle: 'Utility Systems Inspection, Testing, and Maintenance',
        rationale: 'ANSI Z358.1 and TJC EC.02.05.01 require weekly flush testing for plumbed eyewash stations to prevent Legionella and debris accumulation.',
        confidence: 0.96
      },
      patientSafety: {
        likelihood: 'Moderate',
        scope: 'Pattern',
        saferBoxLabel: 'Moderate Likelihood / Pattern Scope',
        isImmediateThreat: false,
        harmImpactRationale: 'In the event of chemical splash to eyes, unmaintained eyewash stations can cause ocular infection or delayed emergency irrigation.',
        confidence: 0.91
      },
      capRemediation: {
        fiveWhysRootCause: [
          '1. Why was weekly flush missed? Environmental services (EVS) assumed nursing owned the test; nursing assumed EVS owned it.',
          '2. Why the confusion? Ambiguous Service Level Agreement (SLA) created during facility realignment.',
          '3. Root Cause: Lack of clear single-point accountability for ambulatory safety fixture maintenance.'
        ],
        actionPlan: 'Reassign all eyewash testing accountability to Facilities Management with QR-code scanning tags affixed to every fixture. Staff scan QR code with mobile asset app to log flush in real time.',
        responsibleRole: 'Facilities Operations Director',
        department: 'Facilities & Safety',
        targetDays: 30,
        verificationMethod: 'Monthly dashboard review of digital QR scan completion metrics (target 100%).',
        preventativeControls: 'Automated work-order generation if QR tag is not scanned by Friday 12:00 PM.',
        confidence: 0.94
      }
    },
    reviewStatus: 'Approved',
    reviewerNotes: 'Approved by Accreditation Director. Facilities QR system already deployed in main hospital.',
    reviewerName: 'Dr. Aris Thorne, VP Quality',
    reviewedAt: '2026-07-18',
    capStatus: 'In Progress',
    capOwner: 'Marcus Brody, Facilities Mgr',
    capDepartment: 'Facility Operations',
    capDueDate: '2026-08-15',
    capProgress: 75,
    evidenceFiles: ['eyewash_qr_deployment_plan.pdf']
  },
  {
    id: 'f-004',
    code: 'FIND-2026-004',
    location: 'Ambulatory Surgery Center - Operating Room 2 Corridor',
    facilityUnit: 'Main Campus Ambulatory Surgery',
    surveyDate: '2026-07-16',
    surveyor: 'Patricia Miller, RN',
    observation: 'Cross-corridor fire doors propped open with wooden wedges near OR 2 entrance. Sprinkler heads in sterile supply holding room had storage stacked within 12 inches of sprinkler deflector (minimum clearance 18 inches required).',
    chapter: 'LS',
    chapterName: 'Life Safety',
    standardCode: 'LS.02.01.20',
    epNumber: 'EP 13',
    standardTitle: 'Maintaining Fire Alarm, Means of Egress, and Extinguishing Systems',
    likelihood: 'High',
    scope: 'Limited',
    riskLevel: 'High Risk',
    saferCellId: 'high_limited',
    specialistOutputs: {
      accreditation: {
        standardCode: 'LS.02.01.20',
        epNumber: 'EP 13',
        chapter: 'LS',
        chapterName: 'Life Safety',
        standardTitle: 'Maintaining Fire Alarm, Means of Egress, and Extinguishing Systems',
        rationale: 'NFPA 101 Life Safety Code prohibits propping fire doors and requires minimum 18" clearance beneath sprinkler heads.',
        confidence: 0.99
      },
      patientSafety: {
        likelihood: 'High',
        scope: 'Limited',
        saferBoxLabel: 'High Likelihood / Limited Scope',
        isImmediateThreat: false,
        harmImpactRationale: 'Propped fire doors compromise smoke barrier compartmentation during a fire event. Obstructed sprinkler heads reduce suppression effectiveness.',
        confidence: 0.94
      },
      capRemediation: {
        fiveWhysRootCause: [
          '1. Why were doors propped? Surgical staff propped doors to transport equipment without magnetic hold-open integration.',
          '2. Why stacked high? Storage shelf height configuration allowed supply bins above the 18-inch safety mark.',
          '3. Root Cause: Lack of magnetic door releases wired to fire alarm and lack of visual red boundary line on storage shelves.'
        ],
        actionPlan: '1. Remove all wooden wedges immediately. 2. Install magnetic hold-open hardware connected to fire alarm panel. 3. Paint 18-inch red boundary clearance lines on walls in all supply rooms.',
        responsibleRole: 'Safety Officer & Surgical Services Director',
        department: 'Surgical Services / Facilities',
        targetDays: 21,
        verificationMethod: 'Weekly Life Safety environment rounding checklists for 8 weeks.',
        preventativeControls: 'Physical shelf barrier prevents stacking items above 18-inch zone.',
        confidence: 0.93
      }
    },
    reviewStatus: 'Needs Review',
    reviewerNotes: '',
    capStatus: 'In Progress',
    capOwner: 'Karen O’Connor, RN',
    capDepartment: 'Surgical Services',
    capDueDate: '2026-08-05',
    capProgress: 60,
    evidenceFiles: ['or_corridor_photos.png']
  },
  {
    id: 'f-005',
    code: 'FIND-2026-005',
    location: 'Outpatient Infusion Suite - Bay 4',
    facilityUnit: 'Cancer Care Center Ambulatory',
    surveyDate: '2026-07-16',
    surveyor: 'Dr. Robert Vance, MD',
    observation: 'Chemotherapy intravenous infusion bags prepared with potassium chloride additions lacked dual-person verification signatures on patient administration records for 4 out of 10 sampled charts.',
    chapter: 'NPSG',
    chapterName: 'National Patient Safety Goals',
    standardCode: 'NPSG.03.04.01',
    epNumber: 'EP 1',
    standardTitle: 'Labeling and High-Alert Medication Verification',
    likelihood: 'High',
    scope: 'Pattern',
    riskLevel: 'High Risk',
    saferCellId: 'high_pattern',
    specialistOutputs: {
      accreditation: {
        standardCode: 'NPSG.03.04.01',
        epNumber: 'EP 1',
        chapter: 'NPSG',
        chapterName: 'National Patient Safety Goals',
        standardTitle: 'Labeling and High-Alert Medication Verification',
        rationale: 'TJC NPSG 03.04.01 mandates standardized double-check processes for all high-risk concentrated electrolyte and chemotherapy infusions.',
        confidence: 0.97
      },
      patientSafety: {
        likelihood: 'High',
        scope: 'Pattern',
        saferBoxLabel: 'High Likelihood / Pattern Scope',
        isImmediateThreat: false,
        harmImpactRationale: 'Omission of dual-nurse verification for high-alert medications significantly increases the risk of fatal dosing calculation errors or rapid infusion toxicity.',
        confidence: 0.96
      },
      capRemediation: {
        fiveWhysRootCause: [
          '1. Why was double-check missing? EHR workstation required verbal double-check but allowed single-user override.',
          '2. Why override used? Infusion nurses bypassed dual barcode prompt during peak chemotherapy intake hour.',
          '3. Root Cause: EHR workflow design permitted single-user sign-off on high-alert medications without hard-stop block.'
        ],
        actionPlan: 'Reconfigure EHR barcode medication administration (BCMA) to enforce hard-stop dual electronic witness signatures before infusion pump integration can be initiated.',
        responsibleRole: 'Nursing Informatics & Clinical Quality Lead',
        department: 'Infusion Nursing & Pharmacy',
        targetDays: 10,
        verificationMethod: 'EHR automated daily compliance report showing 100% dual-signature completion.',
        preventativeControls: 'Infusion pump lock-out preventing start without dual barcode validation.',
        confidence: 0.95
      }
    },
    reviewStatus: 'Approved',
    reviewerNotes: 'Critical fix needed. EHR IT team engaged for immediate workflow patch.',
    reviewerName: 'Dr. Aris Thorne, VP Quality',
    reviewedAt: '2026-07-17',
    capStatus: 'Verified Compliant',
    capOwner: 'Teresa Vance, MSN, RN',
    capDepartment: 'Infusion Oncology',
    capDueDate: '2026-07-22',
    capProgress: 100,
    evidenceFiles: ['ehr_bcma_patch_notes.pdf', 'infusion_audit_log.xlsx']
  },
  {
    id: 'f-006',
    code: 'FIND-2026-006',
    location: 'Primary Care Clinic - East Wing',
    facilityUnit: 'Eastside Health Plaza',
    surveyDate: '2026-07-17',
    surveyor: 'Elena Rostova, MHA',
    observation: 'Personnel file sampling revealed 3 out of 15 medical assistants lacked documented annual Basic Life Support (BLS) certification renewal records. One MA had expired certification exceeding 90 days.',
    chapter: 'HR',
    chapterName: 'Human Resources',
    standardCode: 'HR.01.06.01',
    epNumber: 'EP 5',
    standardTitle: 'Staff Competency and Credential Verification',
    likelihood: 'Moderate',
    scope: 'Limited',
    riskLevel: 'Moderate Risk',
    saferCellId: 'moderate_limited',
    specialistOutputs: {
      accreditation: {
        standardCode: 'HR.01.06.01',
        epNumber: 'EP 5',
        chapter: 'HR',
        chapterName: 'Human Resources',
        standardTitle: 'Staff Competency and Credential Verification',
        rationale: 'Primary care clinical personnel performing direct patient care must maintain active BLS CPR credentials pursuant to TJC HR.01.06.01.',
        confidence: 0.95
      },
      patientSafety: {
        likelihood: 'Moderate',
        scope: 'Limited',
        saferBoxLabel: 'Moderate Likelihood / Limited Scope',
        isImmediateThreat: false,
        harmImpactRationale: 'Staff with expired BLS certification may exhibit delayed response or improper technique during acute clinical deterioration or cardiopulmonary arrest.',
        confidence: 0.90
      },
      capRemediation: {
        fiveWhysRootCause: [
          '1. Why was BLS expired? Staff completed external training but did not upload certificate to HR portal.',
          '2. Why no upload? No automated expiration reminder system was configured in HR software.',
          '3. Root Cause: Lack of automated license tracking integration between AHA portal and HR software.'
        ],
        actionPlan: 'Schedule immediate BLS recertification class for all 3 MAs. Connect HR credentialing system with automated 60/30-day pre-expiration email alerts to clinical managers.',
        responsibleRole: 'HR Operations Lead & Clinic Nursing Manager',
        department: 'Human Resources / Primary Care',
        targetDays: 14,
        verificationMethod: '100% audit of primary care credential files.',
        preventativeControls: 'Automated shift scheduling block when credentials pass expiration date.',
        confidence: 0.91
      }
    },
    reviewStatus: 'Edited',
    reviewerNotes: 'Target timeframe shortened from 30 to 14 days to align with internal policy.',
    reviewerName: 'Sandra Bennett, HR Director',
    reviewedAt: '2026-07-19',
    capStatus: 'In Progress',
    capOwner: 'Sandra Bennett, HR Director',
    capDepartment: 'Human Resources',
    capDueDate: '2026-07-31',
    capProgress: 80,
    evidenceFiles: ['bls_class_roster.pdf']
  },
  {
    id: 'f-007',
    code: 'FIND-2026-007',
    location: 'Imaging & Radiology Center - MRI Suite 1',
    facilityUnit: 'Imaging & Diagnostic Center',
    surveyDate: '2026-07-17',
    surveyor: 'Dr. Robert Vance, MD',
    observation: 'Ferromagnetic screening documentation was missing for 2 out of 8 non-emergent patient records prior to entry into MRI Zone IV. Zone III access door keypad combination was posted on sticky note beside door.',
    chapter: 'PC',
    chapterName: 'Provision of Care',
    standardCode: 'PC.01.02.01',
    epNumber: 'EP 3',
    standardTitle: 'Patient Safety in High-Risk Diagnostic Environments',
    likelihood: 'High',
    scope: 'Pattern',
    riskLevel: 'High Risk',
    saferCellId: 'high_pattern',
    specialistOutputs: {
      accreditation: {
        standardCode: 'PC.01.02.01',
        epNumber: 'EP 3',
        chapter: 'PC',
        chapterName: 'Provision of Care',
        standardTitle: 'Patient Safety in High-Risk Diagnostic Environments',
        rationale: 'ACR Radiology Safety Guidelines and TJC PC.01.02.01 mandate strict 4-zone MRI safety controls and written screening verification prior to Zone IV entry.',
        confidence: 0.98
      },
      patientSafety: {
        likelihood: 'High',
        scope: 'Pattern',
        saferBoxLabel: 'High Likelihood / Pattern Scope',
        isImmediateThreat: false,
        harmImpactRationale: 'Uncontrolled entry or incomplete screening in MRI Zone IV carries catastrophic projectile risk from ferromagnetic objects, leading to severe injury or death.',
        confidence: 0.97
      },
      capRemediation: {
        fiveWhysRootCause: [
          '1. Why posted keypad code? Staff struggled to remember newly rotated keypad codes.',
          '2. Why missing forms? Patient registration did not scan paper screening form into PACS before procedure.',
          '3. Root Cause: Reliance on paper screening forms instead of digital portal check-in with mandatory field stops.'
        ],
        actionPlan: '1. Remove sticky note immediately and reprogram door lock with badge proximity access. 2. Deploy tablet-based digital MRI safety questionnaire integrated into EHR radiology order.',
        responsibleRole: 'Radiology Safety Officer & Lead Tech',
        department: 'Diagnostic Imaging',
        targetDays: 7,
        verificationMethod: 'Daily random audit of MRI Zone IV entry screening forms for 30 consecutive days.',
        preventativeControls: 'Electronic door lock unlocks Zone IV door ONLY after technician confirms completed digital screening.',
        confidence: 0.94
      }
    },
    reviewStatus: 'Needs Review',
    reviewerNotes: '',
    capStatus: 'In Progress',
    capOwner: 'Greg Kowalski, RT(R)(MR)',
    capDepartment: 'Radiology',
    capDueDate: '2026-07-28',
    capProgress: 50,
    evidenceFiles: ['mri_badge_conversion.pdf']
  },
  {
    id: 'f-008',
    code: 'FIND-2026-008',
    location: 'Ambulatory Care Center - Patient Records Archive',
    facilityUnit: 'Main Campus Health Plaza',
    surveyDate: '2026-07-18',
    surveyor: 'Elena Rostova, MHA',
    observation: 'Unattended archive room containing paper physical therapy charts was unlocked during operational hours. No badge log or sign-in sheet was maintained for file retrieval.',
    chapter: 'RI',
    chapterName: 'Rights and Responsibilities',
    standardCode: 'RI.01.01.01',
    epNumber: 'EP 1',
    standardTitle: 'Patient Privacy and Health Information Security',
    likelihood: 'Low',
    scope: 'Limited',
    riskLevel: 'Low Risk',
    saferCellId: 'low_limited',
    specialistOutputs: {
      accreditation: {
        standardCode: 'RI.01.01.01',
        epNumber: 'EP 1',
        chapter: 'RI',
        chapterName: 'Rights and Responsibilities',
        standardTitle: 'Patient Privacy and Health Information Security',
        rationale: 'HIPAA Security Rule and TJC RI.01.01.01 EP 1 require safeguarding physical medical records from unauthorized access.',
        confidence: 0.94
      },
      patientSafety: {
        likelihood: 'Low',
        scope: 'Limited',
        saferBoxLabel: 'Low Likelihood / Limited Scope',
        isImmediateThreat: false,
        harmImpactRationale: 'Unrestricted archive room access poses privacy breach risk under HIPAA, though physical harm to patients is minimal.',
        confidence: 0.88
      },
      capRemediation: {
        fiveWhysRootCause: [
          '1. Why unlocked? Door latch was mechanically defective.',
          '2. Why defective? Maintenance work order was submitted 3 weeks ago but pending contractor lock hardware delivery.',
          '3. Root Cause: Delays in physical security repair escalation.'
        ],
        actionPlan: 'Replaced lock tumbler with auto-locking electronic badge handle immediately. Re-keyed archive room and audited all physical therapy chart holdings.',
        responsibleRole: 'Health Information Management Lead & Security',
        department: 'HIM / Compliance',
        targetDays: 3,
        verificationMethod: 'Weekly physical walk-through audit by Privacy Officer.',
        preventativeControls: 'Auto-door closer hardware installed.',
        confidence: 0.92
      }
    },
    reviewStatus: 'Approved',
    reviewerNotes: 'Lock repaired on 07/18. Case closed.',
    reviewerName: 'Dr. Aris Thorne, VP Quality',
    reviewedAt: '2026-07-18',
    capStatus: 'Verified Compliant',
    capOwner: 'Jessica Morales, HIM Mgr',
    capDepartment: 'HIM',
    capDueDate: '2026-07-21',
    capProgress: 100,
    evidenceFiles: ['work_order_lock_repaired.pdf']
  }
];

export const MOCK_SURVEY_DATASETS: SurveyDataset[] = [
  {
    id: 'ds-01',
    name: 'Main Campus Ambulatory Clinics - Joint Commission Mock Survey Q3 2026',
    uploadedAt: '2026-07-20 09:15 AM',
    recordCount: 8,
    facilityName: 'Main Campus Health System Ambulatory Division',
    surveyType: 'Ambulatory Health Care (AHC) Comprehensive Mock Survey',
    status: 'Valid',
    validationErrorsCount: 0,
    findings: INITIAL_FINDINGS
  },
  {
    id: 'ds-02',
    name: 'Outpatient Surgery & Endoscopy Center Pre-Accreditation Audit',
    uploadedAt: '2026-07-10 02:30 PM',
    recordCount: 14,
    facilityName: 'Outpatient Surgical Pavilion',
    surveyType: 'Unannounced Triennial Mock Survey',
    status: 'Has Warnings',
    validationErrorsCount: 2,
    findings: INITIAL_FINDINGS.slice(0, 5)
  },
  {
    id: 'ds-03',
    name: 'Urgent Care Network Safety & Medication Management Review',
    uploadedAt: '2026-06-28 11:00 AM',
    recordCount: 6,
    facilityName: 'Regional Urgent Care Clinics (5 Locations)',
    surveyType: 'Focused Safety Inspection',
    status: 'Valid',
    validationErrorsCount: 0,
    findings: [INITIAL_FINDINGS[1], INITIAL_FINDINGS[5]]
  }
];

export const CHAPTER_SUMMARIES: TJCStandardSummary[] = [
  {
    chapter: 'IC',
    chapterName: 'Infection Prevention & Control',
    totalFindings: 12,
    highRiskCount: 4,
    complianceRate: 88.2,
    topStandard: 'IC.02.02.01',
    topEp: 'EP 4 - Reprocessing High-Level Disinfection'
  },
  {
    chapter: 'MM',
    chapterName: 'Medication Management',
    totalFindings: 9,
    highRiskCount: 3,
    complianceRate: 85.0,
    topStandard: 'MM.01.01.01',
    topEp: 'EP 2 - Beyond-Use Date & Labeling'
  },
  {
    chapter: 'EC',
    chapterName: 'Environment of Care',
    totalFindings: 15,
    highRiskCount: 2,
    complianceRate: 91.4,
    topStandard: 'EC.02.05.01',
    topEp: 'EP 15 - Utility Systems Testing'
  },
  {
    chapter: 'LS',
    chapterName: 'Life Safety Code',
    totalFindings: 8,
    highRiskCount: 2,
    complianceRate: 93.1,
    topStandard: 'LS.02.01.20',
    topEp: 'EP 13 - Fire Door & Sprinkler Clearance'
  },
  {
    chapter: 'NPSG',
    chapterName: 'National Patient Safety Goals',
    totalFindings: 7,
    highRiskCount: 3,
    complianceRate: 89.6,
    topStandard: 'NPSG.03.04.01',
    topEp: 'EP 1 - Dual Verification of High-Alert Drugs'
  },
  {
    chapter: 'HR',
    chapterName: 'Human Resources & Credentialing',
    totalFindings: 6,
    highRiskCount: 1,
    complianceRate: 94.2,
    topStandard: 'HR.01.06.01',
    topEp: 'EP 5 - BLS Competency Records'
  },
  {
    chapter: 'PC',
    chapterName: 'Provision of Care',
    totalFindings: 11,
    highRiskCount: 3,
    complianceRate: 87.5,
    topStandard: 'PC.01.02.01',
    topEp: 'EP 3 - High-Risk Environment Screening'
  }
];

export const INITIAL_PIPELINE_STEPS: AnalysisPipelineStep[] = [
  {
    id: 'validate_dataset',
    title: 'Validate Dataset',
    description: 'Schema verification, data completeness check, unit location mapping, and character encoding validation.',
    status: 'Complete',
    progressPercent: 100,
    specialistAssigned: 'System Data Validator',
    logMessages: [
      'Ingested dataset: 8 mock survey observation rows.',
      'All required fields present (Location, Observation Text, Date, Surveyor Name).',
      'Location syntax matched to Ambulatory Health Care master directory.',
      'Dataset validation passed cleanly with 0 fatal schema errors.'
    ],
    executionTimeMs: 420
  },
  {
    id: 'standards_classification',
    title: 'Standards Classification Specialist',
    description: 'Executes 4-step regulatory reasoning engine (Step 1 Object ID -> Step 2 Expanded Context -> Step 3 Underlying Concept -> Step 4 Candidate Match & Verbatim EP Retrieval).',
    status: 'Complete',
    progressPercent: 100,
    specialistAssigned: 'Standards Classification Specialist (Agent 1)',
    logMessages: [
      'Step 1: Identified observed objects/processes (Endoscope IFU water quality, Multi-dose vial BUD, Plumbed eyewash flush, Fire door barrier, High-alert chemo double-check).',
      'Step 2: Expanded regulatory context to broader accreditation concepts (Disinfection, Storage/Labeling, Maintenance, Compartmentation, Safeguard enforcement).',
      'Step 3: Extracted underlying regulatory concepts and evaluated candidate TJC Ambulatory Care standards.',
      'Step 4: Mapped verbatim Elements of Performance (EP) for all 8 entries (IC.02.02.01 EP 4, MM.01.01.01 EP 2, EC.02.05.01 EP 15, LS.02.01.20 EP 13, NPSG.03.04.01 EP 1).',
      'Specialist Quality Check: 10 / 10 passed checks. Verbatim EP language attached to all records. Excluded SAFER risk scoring and CAP generation per Agent 1 scope discipline.'
    ],
    executionTimeMs: 1250
  },
  {
    id: 'safer_risk',
    title: 'SAFER™ Matrix Risk Assessment',
    description: 'Evaluating Likelihood to Harm (Low, Moderate, High) vs Scope of Harm (Limited, Pattern, Widespread) using TJC SAFER methodology.',
    status: 'Complete',
    progressPercent: 100,
    specialistAssigned: 'Patient Safety Risk Specialist AI',
    logMessages: [
      'Evaluating clinical impact vectors for 8 observations...',
      'Identified 1 Potential Immediate Threat to Life (ITL) in Urgent Care Medication Room (MM.01.01.01).',
      'Calculated SAFER Grid Distribution: 1 High/Widespread, 3 High/Pattern, 1 High/Limited, 1 Mod/Pattern, 1 Mod/Limited, 1 Low/Limited.',
      'Risk weighting index computed: 78.4 / 100 overall accreditation urgency score.'
    ],
    executionTimeMs: 1800
  },
  {
    id: 'trend_analysis',
    title: 'Trend Analysis & Cluster Detection',
    description: 'Cross-facility pattern recognition, recurring citations across ambulatory locations, and historical benchmark comparison.',
    status: 'Complete',
    progressPercent: 100,
    specialistAssigned: 'Cross-Facility Analytics Engine',
    logMessages: [
      'Clustering observations by functional process...',
      'Cluster Alert: Medication BUD labeling omissions detected in 2 distinct clinic sites.',
      'Cluster Alert: Process documentation gaps detected in Gastroenterology and Radiology.',
      'Historical trend: 15% improvement in Environment of Care compliance compared to Q2 survey.'
    ],
    executionTimeMs: 980
  },
  {
    id: 'cap_planning',
    title: 'Corrective Action Planning (CAP)',
    description: 'Synthesizing 5-Why root cause analysis, SMART remediation tasks, departmental owner assignment, and re-audit intervals.',
    status: 'Complete',
    progressPercent: 100,
    specialistAssigned: 'CAP & Remediation Specialist AI',
    logMessages: [
      'Generated 8 tailored Corrective Action Plans with 5-Why Root Cause Trees.',
      'Assigned lead clinical roles (PharmD, Infection Preventionist, Facilities Mgr, Nurse Lead).',
      'Computed recommended completion timeframes (7 to 30 days based on SAFER severity).',
      'Defined automated EHR and QR audit controls for preventative sustainability.'
    ],
    executionTimeMs: 2100
  },
  {
    id: 'dashboard_generation',
    title: 'Executive Dashboard Generation',
    description: 'Consolidating specialist outputs into master dataset powering all risk grids, standard heatmaps, and exportable reports.',
    status: 'Complete',
    progressPercent: 100,
    specialistAssigned: 'Consolidated Master Dataset Engine',
    logMessages: [
      'Synthesized findings, risk scores, and CAPs into single unified state model.',
      'Rendered executive KPI summary, SAFER matrix heatmaps, and TJC chapter scores.',
      'Master Dataset synchronized and ready for reviewer approval.'
    ],
    executionTimeMs: 650
  }
];
