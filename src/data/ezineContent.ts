export type ReferenceCategory = 'all' | 'peer-reviewed' | 'government-law' | 'advocacy-sector';

export interface BarrierMetric {
  id: string;
  label: string;
  percentage: number;
  accent: 'coral' | 'teal' | 'slate' | 'ochre';
  evidenceNote: string;
  pathwayResponse: string;
}

export interface AffordabilityStat {
  id: string;
  percentage: number;
  headline: string;
  context: string;
  accent: 'coral' | 'teal' | 'ochre' | 'slate';
}

export interface StudyComparison {
  id: 'linden' | 'wiens';
  authors: string;
  year: string;
  dataset: string;
  timeframe: string;
  questionAsked: string;
  keyFinding: string;
  historicalStats?: Array<{ label: string; value: string }>;
  caveat: string;
  accent: 'teal' | 'coral';
}

export interface WickedTrait {
  id: string;
  index: string;
  title: string;
  summary: string;
  evidenceDetail: string;
}

export interface WickedSystemNode {
  id: string;
  title: string;
  factors: string[];
  accent: 'coral' | 'teal' | 'ochre' | 'slate';
  impact: string;
}

export interface PerspectivePoint {
  title: string;
  description: string;
}

export interface ExistingBuildingBlock {
  id: string;
  kicker: string;
  title: string;
  description: string;
  sourceRef: string;
  accent: 'teal' | 'ochre' | 'coral' | 'slate';
}

export interface PathwayStep {
  stepNumber: string;
  title: string;
  shortDesc: string;
  studentView: string;
  campusAction: string;
  systemEnabler: string;
  accent: 'teal' | 'coral' | 'ochre' | 'slate';
}

export interface StudentScenario {
  id: string;
  label: string;
  profile: string;
  presentingPressure: string;
  statusQuoSteps: string[];
  pathwaySteps: Array<{
    step: string;
    outcome: string;
    routeType: string;
  }>;
  realisticLimit: string;
}

export interface StakeholderRole {
  id: string;
  actor: string;
  badgeRole: 'Deliver' | 'Enable' | 'Support' | 'Connect' | 'Co-Design';
  responsibilities: string;
  evidenceAnchor: string;
  accent: 'teal' | 'coral' | 'ochre' | 'slate';
}

export interface PilotYear {
  year: string;
  phase: string;
  summary: string;
  deliverables: string[];
  accent: 'teal' | 'coral' | 'ochre';
}

export interface ScorecardMetric {
  id: string;
  title: string;
  definition: string;
  tone: 'teal' | 'coral';
}

export interface RiskMitigation {
  id: string;
  risk: string;
  mitigation: string;
  accent: 'coral' | 'teal' | 'ochre' | 'slate';
}

export interface SupportCommitment {
  id: string;
  dimension: 'Emotional & Peer' | 'Institutional' | 'Political & Policy' | 'Financial & Pilot';
  targetAudience: string;
  specificAsk: string;
  realisticBoundary: string;
}

export interface ApaReference {
  id: string;
  category: Exclude<ReferenceCategory, 'all'>;
  citation: string;
  url: string;
  urlLabel: string;
  evidenceRole: string;
}

export interface TeamMember {
  name: string;
  role: string;
  contribution: string;
  sourcesReviewed: string[];
}

export interface NewsDispatchItem {
  id: string;
  dateLabel: string;
  jurisdiction: string;
  headline: string;
  deck: string;
  body: string;
  policyTension: string;
  citation: string;
}

export interface StakeholderInterview {
  id: string;
  personaRole: string;
  compositeName: string;
  setting: string;
  headline: string;
  disclosureNote: string;
  qa: Array<{
    question: string;
    answer: string;
    evidenceCitation: string;
  }>;
  sharedGroundTakeaway: string;
  accent: 'coral' | 'teal';
}

export interface RightsInfoItem {
  id: string;
  kicker: string;
  title: string;
  summary: string;
  practicalTakeaway: string;
  citation: string;
}

export interface VisualCitationItem {
  figureNumber: string;
  title: string;
  typeLabel: string;
  sourceCitation: string;
}

export const ISSUE_CHAPTERS = [
  { id: 'opening', number: '00', title: 'Opening Note, Contributors & Rhetorical Frame', genre: 'Editorial', navLabel: 'Overview' },
  { id: 'evidence', number: '01', title: 'Barriers & Affordability Context', genre: 'Infographic Feature', navLabel: 'Evidence' },
  { id: 'wicked-problem', number: '02', title: 'Policy News Dispatch & Wicked Systems', genre: 'News & Analysis', navLabel: 'Wicked Problem' },
  { id: 'interviews', number: '03', title: 'Voices Across the Desk: Composite Interviews', genre: 'Q&A Interviews', navLabel: 'Interviews' },
  { id: 'rogerian-lens', number: '04', title: 'The Rogerian Lens, Rights & Building Blocks', genre: 'Rogerian & Info Guide', navLabel: 'Rogerian Lens' },
  { id: 'pathway', number: '05', title: 'The Ontario Campus Care Pathway & Wellness Hubs', genre: 'Proposal Feature', navLabel: 'The Pathway' },
  { id: 'accountability', number: '06', title: 'Shared Ownership & Three-Year Pilot Test', genre: 'Governance Plan', navLabel: 'Accountability' },
  { id: 'call-to-action', number: '07', title: 'Call to Action & Hypothetical Support Pledge', genre: 'Call to Action', navLabel: 'Support' },
  { id: 'sources', number: '08', title: 'APA 7th References, Visual Citations & Colophon', genre: 'References', navLabel: 'Sources' },
] as const;

export const BARRIERS_DATA: BarrierMetric[] = [
  {
    id: 'financial',
    label: 'Financial barriers',
    percentage: 50.5,
    accent: 'coral',
    evidenceNote:
      'Over half of Ontario respondents cited cost—off-campus therapy fees, lost wages from missed shifts, and basic living strain—as a primary obstacle.',
    pathwayResponse:
      'Highlight zero-fee campus, provincial (Good2Talk / 9-8-8), and community options upfront alongside links to student financial aid and bursaries.',
  },
  {
    id: 'waits',
    label: 'Long wait times',
    percentage: 47.6,
    accent: 'teal',
    evidenceNote:
      'Nearly half of respondents encountered waits that delayed timely support when academic deadlines and distress were peaking.',
    pathwayResponse:
      'Publish honest wait-time ranges, route urgent vs. non-urgent needs via stepped care, and trigger warm referrals to community partners when campus lists are full.',
  },
  {
    id: 'resources',
    label: 'Insufficient resources',
    percentage: 38.9,
    accent: 'slate',
    evidenceNote:
      'Students reported limited appointment availability, session caps, and unclear alternatives once initial campus intake slots filled up.',
    pathwayResponse:
      'Connect existing campus counselling with vetted local community agencies and peer networks, while reporting unmet capacity transparently to the ministry.',
  },
  {
    id: 'time',
    label: 'Time constraints',
    percentage: 34.9,
    accent: 'ochre',
    evidenceNote:
      'Two-thirds of students work during the academic year (CASA, 2025); rigid 9-to-5 booking windows conflict with shifts, labs, and caregiving.',
    pathwayResponse:
      'Surface asynchronous, evening, and 24/7 services (Good2Talk, keep.meSAFE, Student Mental Health Network) on the same plain-language front door.',
  },
  {
    id: 'stigma',
    label: 'Stigma',
    percentage: 31.4,
    accent: 'coral',
    evidenceNote:
      'Fear of judgment, academic consequences, or unclear confidentiality rules keeps students from stepping through the first door.',
    pathwayResponse:
      'State privacy boundaries in plain language before intake—clarifying what stays confidential vs. what is shared for academic accommodations.',
  },
  {
    id: 'cultural',
    label: 'Cultural barriers',
    percentage: 25.5,
    accent: 'teal',
    evidenceNote:
      'Language mismatches and services unattuned to international, Indigenous, or racialized student contexts reduce trust and follow-through.',
    pathwayResponse:
      'Display language options, culturally responsive groups, Indigenous counselling, and multilingual supports like keep.meSAFE directly on the entry page.',
  },
];

export const AFFORDABILITY_STATS: AffordabilityStat[] = [
  {
    id: 'meals',
    percentage: 40,
    headline: 'skipped meals',
    context: 'because of cost (CASA 2024 national survey)',
    accent: 'coral',
  },
  {
    id: 'textbooks',
    percentage: 31,
    headline: 'did not buy textbooks',
    context: 'because of cost (CASA 2024 national survey)',
    accent: 'teal',
  },
  {
    id: 'rent',
    percentage: 24,
    headline: 'struggled to pay rent',
    context: 'reported housing affordability strain',
    accent: 'ochre',
  },
  {
    id: 'food-bank',
    percentage: 19,
    headline: 'used a food bank',
    context: 'relied on emergency food support',
    accent: 'slate',
  },
];

export const STUDY_COMPARISONS: StudyComparison[] = [
  {
    id: 'linden',
    authors: 'Linden, Boyes & Stuart (2021)',
    year: '2013–2019 Trend',
    dataset: 'ACHA-NCHA II Canadian Reference Group (38,000–55,000 responses/yr)',
    timeframe: 'Repeated cross-sections in 2013, 2016, and 2019',
    questionAsked: 'Did self-reported distress, mental illness diagnoses, and help-seeking among students increase over time?',
    keyFinding:
      'Yes—with few exceptions, self-reported psychological distress, diagnosed conditions, and help-seeking rose across survey waves, with female students reporting higher distress and nearly double the diagnoses of male students.',
    historicalStats: [
      { label: 'Felt depressed (Spring 2019)', value: '52%' },
      { label: 'Overwhelming anxiety (Spring 2019)', value: '70%' },
      { label: 'Seriously considered suicide (2019)', value: '16%' },
    ],
    caveat: 'Tracks trends within student samples up to 2019; historical self-reports are not a 2026 prevalence census.',
    accent: 'teal',
  },
  {
    id: 'wiens',
    authors: 'Wiens et al. (2020)',
    year: '2011–2017 Comparison',
    dataset: 'Canadian Community Health Survey (CCHS)',
    timeframe: 'Pooled data comparing 18–25-year-old students vs. non-students',
    questionAsked: 'Do post-secondary students show worse mental health outcomes than same-age non-students?',
    keyFinding:
      'Except for perceived stress, the odds of the measured mental health outcomes were lower among students than among same-age non-students in that analysis.',
    historicalStats: [
      { label: 'Age cohort compared', value: '18–25 yrs' },
      { label: 'Distinct student elevation', value: 'Perceived stress' },
      { label: 'Interpretation', value: 'Cautions against simple crisis labels' },
    ],
    caveat: 'Compares population groups rather than campus waitlists; lower relative odds do not mean campus services meet current demand.',
    accent: 'coral',
  },
];

export const WICKED_SYSTEM_NODES: WickedSystemNode[] = [
  {
    id: 'money',
    title: 'Money & Basic Needs',
    factors: ['Tuition and aid grants', 'Rent and housing security', 'Food insecurity (67% distress vs 37%)', 'Transit and paid work shifts'],
    accent: 'coral',
    impact: 'HEQCO notes counsellors sometimes cannot begin trauma work until a student has safe housing.',
  },
  {
    id: 'academic',
    title: 'Academic Pressure',
    factors: ['Course workload & deadlines', 'OHRC accommodation delays', 'Two-thirds working while studying', 'Fear of academic penalty'],
    accent: 'teal',
    impact: 'Untreated distress disrupts concentration, attendance, and program completion during peak onset years (ages 16–24).',
  },
  {
    id: 'belonging',
    title: 'Belonging & Access',
    factors: ['Language & cultural safety', 'Mental health disability rights', 'Stigma & privacy uncertainty', 'Confusion over where to start'],
    accent: 'ochre',
    impact: 'International students face compounded housing, transit, and health-navigation gaps compared with domestic peers (Chatoor et al., 2023; OHRC, 2018).',
  },
  {
    id: 'life',
    title: 'Life Outside Campus',
    factors: ['Family & childcare duties', 'Post-COVID transition strain', 'Stress from war & global conflicts', 'Community clinic capacity'],
    accent: 'slate',
    impact: 'Campuses absorb pressures originating outside institutional walls—meaning campus counselling alone cannot fix every root cause (Chatoor et al., 2023).',
  },
];

export const WICKED_TRAITS: WickedTrait[] = [
  {
    id: 'multiple-definitions',
    index: '01',
    title: 'Multiple competing definitions',
    summary: 'Seen simultaneously as a clinical shortage, an affordability crisis, an immigration settlement gap, or an administrative navigation problem.',
    evidenceDetail: 'Researchers even interpret the same rise in help-seeking two ways: growing distress or lower stigma (Linden et al., 2021; Wiens et al., 2020).',
  },
  {
    id: 'no-finish-line',
    index: '02',
    title: 'No clear finish line',
    summary: 'Increased spending does not automatically produce a final “solved” state.',
    evidenceDetail: 'Ontario university spending on student services grew from $1.2B (2017–18) to $1.4B (2021–22), plus $35.6M in 2024–25 provincial mental-health grants—yet HEQCO still found systems struggling to keep pace.',
  },
  {
    id: 'symptom-of-others',
    index: '03',
    title: 'A symptom of connected pressures',
    summary: 'Housing, food, transit, and employment pressures sit outside campus jurisdiction but land directly in campus counselling queues.',
    evidenceDetail: 'Food-insecure students report 67% psychological distress compared to 37% among food-secure peers (Chatoor et al., 2023).',
  },
  {
    id: 'trade-offs',
    index: '04',
    title: 'Solutions carry real trade-offs',
    summary: 'Fixing one pressure can inadvertently intensify another.',
    evidenceDetail: 'Ontario’s $1.3B stabilization package (below an expert panel’s $2.5B recommendation) paired new campus funding with tighter fiscal trade-offs, while Bill 166 increased compliance duties without adding new clinical staff (Global News, 2024b; Strengthening Accountability and Student Supports Act, 2024).',
  },
  {
    id: 'every-attempt-counts',
    index: '05',
    title: 'Every intervention has consequences',
    summary: 'Because real students rely on these pathways during peak mental health onset (ages 16–24), poorly designed pilots waste trust and scarce staff time.',
    evidenceDetail: 'Our proposal treats access as a modest, measurable three-year pilot rather than promising a universal cure.',
  },
];

export const STUDENT_PERSPECTIVES: PerspectivePoint[] = [
  {
    title: 'A clear starting point',
    description: 'Plain-language information and simple entry steps—without needing to decode institutional bureaucracy first.',
  },
  {
    title: 'Timely, honest access',
    description: 'Realistic wait-time expectations and immediate backup options when campus counselling is full.',
  },
  {
    title: 'Trust, privacy & cultural fit',
    description: 'Clear confidentiality rules, disability accessibility, multilingual options, and culturally safe care.',
  },
  {
    title: 'Whole-life navigation',
    description: 'Direct bridges to food banks, housing aid, transit subsidies, financial bursaries, and academic accommodations.',
  },
];

export const INSTITUTIONAL_PERSPECTIVES: PerspectivePoint[] = [
  {
    title: 'Finite clinical capacity',
    description: 'Counsellors and staff face recruitment bottlenecks, fixed budgets, and heavy caseload demands.',
  },
  {
    title: 'Clinical quality & safety',
    description: 'Referrals must match student acuity, respect PHIPA/privacy boundaries, and avoid unsafe automated triage.',
  },
  {
    title: 'Long-term funding stability',
    description: 'One-time or short-term provincial grants cannot responsibly fund permanent full-time clinical positions.',
  },
  {
    title: 'Diverse campus realities',
    description: 'Large urban universities and smaller regional or northern colleges operate with very different local partner networks.',
  },
];

export const BUILDING_BLOCKS: ExistingBuildingBlock[] = [
  {
    id: 'bill-166',
    kicker: 'Policy · Bill 166 (2024)',
    title: 'Strengthening Accountability & Student Supports Act',
    description:
      'Requires publicly assisted Ontario colleges and universities to publish, implement, and review a student mental-health policy at least once every five years, with a central resource requirement and annual reporting.',
    sourceRef: 'S.O. 2024, c. 11 · Minister’s Directive (Jan 2025 / Jan 2026)',
    accent: 'teal',
  },
  {
    id: 'provincial-investment',
    kicker: 'Provincial Funding · $35.6M',
    title: '2024–25 Ontario Mental Health Grants',
    description:
      'Ontario allocated $35.6M across grant streams for publicly assisted colleges, universities, and Indigenous Institutes—alongside $23M announced in Feb 2024 including an $8M Action Plan Grant.',
    sourceRef: 'MCURES (2025); Government of Ontario (2024)',
    accent: 'ochre',
  },
  {
    id: 'helplines',
    kicker: '24/7 Crisis & Helpline Infrastructure',
    title: 'Good2Talk Ontario & 9-8-8 Suicide Crisis Helpline',
    description:
      'Good2Talk provides free, confidential 24/7 phone, text, and peer support for Ontario students; 9-8-8 adds bilingual 24/7 crisis call/text capacity funded federally via CAMH.',
    sourceRef: 'Good2Talk (n.d.); CICMH; PHAC (2023)',
    accent: 'coral',
  },
  {
    id: 'stepped-care-network',
    kicker: 'Care Models & Youth Funding',
    title: 'Stepped Care 2.0, SMHN & Federal $500M Youth Fund',
    description:
      'Stepped Care 2.0 matches intensity to need (68% wait drop in NL demo, though not automatically transferable to every Ontario campus). Canada’s Student Mental Health Network reached ~1,200 users (66% engagement).',
    sourceRef: 'MHCC (2021); Ecclestone et al. (2025); Dept. of Finance (2024)',
    accent: 'slate',
  },
];

export const PATHWAY_STEPS: PathwayStep[] = [
  {
    stepNumber: '01',
    title: 'Find the Front Door',
    shortDesc: 'One plain-language campus entry page explains support options and how to begin.',
    studentView:
      'Instead of hunting across five disconnected college portals, the student lands on a single mobile-friendly page written in clear everyday language.',
    campusAction:
      'Colleges and universities consolidate campus counselling, accessibility, peer groups, after-hours helplines, and basic-needs links on one maintained hub.',
    systemEnabler:
      'Ministry directive adds a standardized page structure so students across Ontario see consistent core navigation.',
    accent: 'teal',
  },
  {
    stepNumber: '02',
    title: 'Understand the Options',
    shortDesc: 'Compare privacy rules, eligibility, hours, languages, and realistic wait expectations.',
    studentView:
      'Before booking or sharing personal details, the student sees whether a service is confidential, free, evening-accessible, and available in their language.',
    campusAction:
      'Publish honest average wait windows and clearly distinguish clinical counselling from academic accommodation offices and peer support.',
    systemEnabler:
      'Common provincial definitions ensure “wait time” means the same thing across institutions.',
    accent: 'coral',
  },
  {
    stepNumber: '03',
    title: 'Match a Route',
    shortDesc: 'Stepped options align support intensity to need—self-guided, peer/community, or clinical.',
    studentView:
      'A student needing study-stress coping or peer connection does not sit in the same months-long queue as a student needing clinical intervention.',
    campusAction:
      'Frontline staff use a consistent stepped-care routing guide linking to Student Mental Health Network tools, peer hubs, and clinical intake.',
    systemEnabler:
      'Multi-year Innovation Fund supports tailored stepped models (e.g., international student hubs or commuter-campus evening clinics).',
    accent: 'ochre',
  },
  {
    stepNumber: '04',
    title: 'Make a Warm Referral',
    shortDesc: 'When campus care is full or unsuitable, connect actively to vetted community partners.',
    studentView:
      'Rather than receiving a generic PDF list of phone numbers when campus slots are full, the student gets a guided hand-off to a confirmed partner or multilingual service.',
    campusAction:
      'Formalize referral agreements with local health units, food/housing agencies, keep.meSAFE, and Good2Talk so “where to turn” leads to an open door.',
    systemEnabler:
      'Federal Youth Mental Health Fund and municipal partners strengthen local community agencies linked to campuses.',
    accent: 'slate',
  },
  {
    stepNumber: '05',
    title: 'Check the Connection',
    shortDesc: 'Track whether referrals are completed—not simply whether a webpage was opened.',
    studentView:
      'With consent, a lightweight check-in verifies whether the student actually reached support or hit a dead end—and offers an immediate backup route if needed.',
    campusAction:
      'Replace vanity “page-view” metrics with aggregate referral-completion and equity checks while strictly suppressing small-cell identifying data.',
    systemEnabler:
      'MCURES publishes annual aggregate sector scorecards so gaps in capacity become visible rather than hidden.',
    accent: 'teal',
  },
];

export const STUDENT_SCENARIOS: StudentScenario[] = [
  {
    id: 'international',
    label: 'International Student',
    profile: 'First-year college student in Mississauga · Housing instability & language barrier',
    presentingPressure:
      'Struggling with off-campus rent spikes, isolation, and anxiety affecting coursework; hesitant to book campus counselling due to stigma and uncertainty about confidentiality or language fit.',
    statusQuoSteps: [
      'Searches college site; finds separate pages for counselling, international office, and student union food bank.',
      'Faces a 3-week campus intake wait with no explanation of evening or multilingual alternatives.',
      'Receives an unverified external link list; gives up before reaching housing or culturally responsive support.',
    ],
    pathwaySteps: [
      { step: '01 Front Door', outcome: 'Lands on one plain-language page with translated guides and privacy assurance.', routeType: 'Entry' },
      { step: '02 Options', outcome: 'Sees campus wait (~14 days) plus immediate 24/7 multilingual support (keep.meSAFE) and Good2Talk.', routeType: 'Transparency' },
      { step: '03 Match Route', outcome: 'Starts same-day peer/multilingual support while booking academic check-in.', routeType: 'Stepped Care' },
      { step: '04 Warm Referral', outcome: 'Staff connect student directly to municipal housing/transit aid and campus food support.', routeType: 'Community Link' },
      { step: '05 Check Connection', outcome: 'Aggregate follow-up confirms student reached both housing advisor and culturally matched counsellor.', routeType: 'Accountability' },
    ],
    realisticLimit: 'The Pathway cannot lower Mississauga rent or change visa work rules—it prevents the student from getting lost between services while those structural pressures persist.',
  },
  {
    id: 'commuter',
    label: 'Working Commuter',
    profile: 'Domestic undergraduate working 22 hrs/week · Financial stress & panic before midterms',
    presentingPressure:
      'Skipped meals to cover transit and rent; works daytime shifts that clash with 9-to-4 counselling intake hours.',
    statusQuoSteps: [
      'Campus phone line only operates during afternoon shifts; misses callback twice.',
      'Does not know emergency bursary and food bank referrals exist alongside wellness services.',
      'Condition escalates until midterms are missed without academic support.',
    ],
    pathwaySteps: [
      { step: '01 Front Door', outcome: 'Accesses single page at 10:30 PM after work shift.', routeType: 'Entry' },
      { step: '02 Options', outcome: 'Filters immediately by after-hours, zero-cost, and virtual availability.', routeType: 'Transparency' },
      { step: '03 Match Route', outcome: 'Uses Good2Talk text/phone tonight + schedules early-morning stepped intake.', routeType: 'Stepped Care' },
      { step: '04 Warm Referral', outcome: 'Linked directly to financial-aid emergency bursary and campus food hub.', routeType: 'Whole-Life Aid' },
      { step: '05 Check Connection', outcome: 'System records successful virtual first contact within 48 hours and flags evening-demand gap.', routeType: 'Accountability' },
    ],
    realisticLimit: 'A pathway cannot add paid sick days or replace student grants—it makes after-hours care and financial-aid bridges reachable in one workflow.',
  },
  {
    id: 'disability',
    label: 'Disability & Accommodations',
    profile: 'Second-year student with recurring depression · Needs OHRC academic accommodations',
    presentingPressure:
      'Needs deadline flexibility and long-term care continuity, worried that disclosing mental health struggles to counsellors will expose records to instructors.',
    statusQuoSteps: [
      'Confuses clinical counselling records with Accessibility Services documentation.',
      'Bounces between advisor, clinic, and registrar to gather forms while falling further behind.',
      'Delays requesting legal accommodation out of privacy fear.',
    ],
    pathwaySteps: [
      { step: '01 Front Door', outcome: 'Clear explanation separates confidential clinical care from OHRC academic accommodations.', routeType: 'Entry' },
      { step: '02 Options', outcome: 'Shows exact documentation needed for accommodation without forcing diagnosis disclosure to professors.', routeType: 'Privacy Clarity' },
      { step: '03 Match Route', outcome: 'Pairs clinical assessment with streamlined Accessibility Services booking.', routeType: 'Dual Track' },
      { step: '04 Warm Referral', outcome: 'If campus therapy is capped, coordinates warm transfer to OHIP/community clinic.', routeType: 'Continuity' },
      { step: '05 Check Connection', outcome: 'Tracks accommodation + care hand-off completion without exposing individual health records.', routeType: 'OHRC Equity' },
    ],
    realisticLimit: 'Does not eliminate medical documentation requirements or clinician shortages, but removes preventable administrative friction.',
  },
  {
    id: 'after-hours',
    label: 'Immediate / After-Hours',
    profile: 'Student experiencing acute distress at 1:00 AM during exam week',
    presentingPressure:
      'Campus clinic is closed; student needs immediate human crisis support rather than a future appointment waitlist.',
    statusQuoSteps: [
      'Encounters a “Clinic Closed Until 8:30 AM” banner with buried emergency phone numbers.',
      'Unsure whether calling campus security triggers unwanted disciplinary or police intervention.',
    ],
    pathwaySteps: [
      { step: '01 Front Door', outcome: 'Prominent, calm top-of-page immediate crisis option visible without scrolling.', routeType: 'Immediate Access' },
      { step: '02 Options', outcome: 'Clearly states 24/7 free, confidential call/text choices: 9-8-8 and Good2Talk.', routeType: 'Clarity' },
      { step: '03 Match Route', outcome: 'Direct one-tap call or SMS connection to trained 24/7 responder.', routeType: 'Crisis Response' },
      { step: '04 Warm Referral', outcome: 'Next-day optional campus follow-up pathway offered with clear consent.', routeType: 'Continuity' },
      { step: '05 Check Connection', outcome: 'Logs aggregate after-hours demand patterns to guide campus evening staffing.', routeType: 'Learning' },
    ],
    realisticLimit: 'The Pathway is a navigation map, not a clinical crisis team—it routes immediately to dedicated 24/7 human responders (9-8-8 and Good2Talk).',
  },
];

export const STAKEHOLDER_ROLES: StakeholderRole[] = [
  {
    id: 'institutions',
    actor: 'Colleges & Universities',
    badgeRole: 'Deliver',
    responsibilities:
      'Maintain the single plain-language resource page; train frontline staff on stepped & warm referrals; clarify privacy and OHRC accommodation steps; publish honest access and wait-time expectations where feasible.',
    evidenceAnchor: 'Bill 166 (2024) already mandates a central resource and annual reporting; Sheridan & Ontario campuses own local delivery.',
    accent: 'teal',
  },
  {
    id: 'ontario',
    actor: 'Government of Ontario',
    badgeRole: 'Enable',
    responsibilities:
      'Standardize reporting definitions across publicly assisted institutions; publish comparable aggregate sector indicators; fund a multi-year Student Mental Health Innovation Fund for evaluated pilots.',
    evidenceAnchor: 'MCURES ($35.6M in 2024–25) oversees sector compliance and can replace fragmented one-time grants with multi-year learning.',
    accent: 'coral',
  },
  {
    id: 'canada',
    actor: 'Government of Canada',
    badgeRole: 'Support',
    responsibilities:
      'Use student financial-aid grants and the $500M Youth Mental Health Fund to relieve underlying cost stress and strengthen community mental-health agencies partnered with campuses.',
    evidenceAnchor: 'CASA (2025) links affordability directly to distress; Dept. of Finance (2024) focuses youth funds on community capacity.',
    accent: 'ochre',
  },
  {
    id: 'municipalities',
    actor: 'Municipalities & Local Agencies',
    badgeRole: 'Connect',
    responsibilities:
      'Strengthen off-campus links to housing, public transit, food security, and regional health units; maintain vetted community referral capacity so warm hand-offs do not stall.',
    evidenceAnchor: 'Housing and transit pressures directly undermine campus care stability (Chatoor et al., 2023; MCURES, 2025); realistic municipal scope remains an active pilot test.',
    accent: 'slate',
  },
  {
    id: 'students',
    actor: 'Students & Associations',
    badgeRole: 'Co-Design',
    responsibilities:
      'Audit whether campus front doors are genuinely plain-language, accessible, culturally safe, and inclusive; report broken links and referral quality gaps back to campus governance.',
    evidenceAnchor: 'Bill 166 Directive expects student consultation; student associations are established CICMH partners.',
    accent: 'teal',
  },
];

export const PILOT_ROADMAP: PilotYear[] = [
  {
    year: 'Year 1',
    phase: 'Baseline & Co-Design',
    summary: 'Map what currently exists before building anything new.',
    deliverables: [
      'Audit existing campus mental-health pages and Bill 166 (Jan 2025/2026) compliance.',
      'Standardize definitions for first contact, wait time, and completed referral.',
      'Co-design plain-language page prototypes with domestic, international, and accessibility-registered students.',
    ],
    accent: 'teal',
  },
  {
    year: 'Year 2',
    phase: 'Pilot & Refine',
    summary: 'Test tailored Pathway models across varied campus sizes.',
    deliverables: [
      'Run Innovation Fund pilots across large urban universities, commuter colleges, and smaller regional campuses.',
      'Test warm referral hand-offs with local community agencies, food hubs, and keep.meSAFE.',
      'Monitor equity metrics (domestic vs. international, accessibility services) using privacy-safe aggregate rules.',
    ],
    accent: 'coral',
  },
  {
    year: 'Year 3',
    phase: 'Evaluate & Decide',
    summary: 'Independent review determines what worked—and what did not.',
    deliverables: [
      'Publish independent evaluations measuring whether distress and access actually improved (beyond mere page views).',
      'Identify where community capacity bottlenecks remain despite clearer routing.',
      'Scale only verified components across Ontario; sunset or redesign ineffective steps.',
    ],
    accent: 'ochre',
  },
];

export const SCORECARD_METRICS: ScorecardMetric[] = [
  {
    id: 'time-to-contact',
    title: 'Time to First Contact',
    definition: 'Typical (median) and longest wait time from initial request to first meaningful support contact, using one province-wide definition.',
    tone: 'teal',
  },
  {
    id: 'referral-completion',
    title: 'Referral Completion Rate',
    definition: 'Share of warm referrals (campus or community) that result in a confirmed completed connection—not just a clicked URL.',
    tone: 'coral',
  },
  {
    id: 'service-use',
    title: 'Service Use & Session Limits',
    definition: 'Percentage of students accessing each tier and transparent disclosure of any annual caps on counselling sessions.',
    tone: 'teal',
  },
  {
    id: 'student-experience',
    title: 'Student Experience & Clarity',
    definition: 'Student-reported clarity of options, privacy confidence, cultural safety, and ease of navigation.',
    tone: 'coral',
  },
  {
    id: 'equity-check',
    title: 'Equity & Accommodation Check',
    definition: 'Aggregate comparisons across domestic/international status and accessibility registration, suppressing small cells to protect privacy (OHRC, 2018).',
    tone: 'teal',
  },
  {
    id: 'pilot-outcomes',
    title: 'Independent Pilot Outcomes',
    definition: 'Third-party evidence on whether Innovation Fund pilots reduced barriers and student distress over time.',
    tone: 'coral',
  },
];

export const RISK_MITIGATIONS: RiskMitigation[] = [
  {
    id: 'dead-end',
    risk: 'A directory can become a dead end',
    mitigation: 'A webpage view is not a completed referral. Track confirmed hand-offs and audit community partner waitlists monthly.',
    accent: 'coral',
  },
  {
    id: 'gaming',
    risk: 'Metrics can be gamed',
    mitigation: 'Define “intake” vs. “first clinical/support contact” uniformly across Ontario, and read wait times alongside utilization and student satisfaction.',
    accent: 'teal',
  },
  {
    id: 'small-campuses',
    risk: 'Smaller institutions may be stretched',
    mitigation: 'Phase in reporting obligations and allow local partner adaptation while preserving consistent core definitions.',
    accent: 'ochre',
  },
  {
    id: 'privacy',
    risk: 'Disaggregated data can expose students',
    mitigation: 'Publish aggregate-only public scorecards, suppress small demographic cells, and uphold strict OHRC disability privacy duties.',
    accent: 'slate',
  },
  {
    id: 'unequal-access',
    risk: 'Access is not equal for everyone',
    mitigation: 'Test every pathway prototype for language access, screen-reader/WCAG usability, cultural safety, and international-student fit before scaling.',
    accent: 'teal',
  },
];

export const SUPPORT_COMMITMENTS: SupportCommitment[] = [
  {
    id: 'emotional',
    dimension: 'Emotional & Peer',
    targetAudience: 'Students, Peers & Student Associations',
    specificAsk: 'Normalize early stepped care, participate in plain-language usability testing, and share honest feedback when referrals feel confusing or unsafe.',
    realisticBoundary: 'Peer support complements—never replaces—qualified clinical care for acute distress.',
  },
  {
    id: 'institutional',
    dimension: 'Institutional',
    targetAudience: 'College & University Leadership / Wellness Staff',
    specificAsk: 'Adopt a single plain-language front door, integrate basic-needs & OHRC accommodation links, and log completed warm referrals.',
    realisticBoundary: 'Institutions are asked for clearer navigation and honest capacity data—not unlimited on-demand therapy.',
  },
  {
    id: 'political',
    dimension: 'Political & Policy',
    targetAudience: 'Ministry (MCURES) & Municipal Partners',
    specificAsk: 'Revise Bill 166 directive guidelines to establish shared reporting indicators and publish comparable annual aggregate scorecards.',
    realisticBoundary: 'Requires administrative coordination under existing statutory authority rather than brand-new legislation.',
  },
  {
    id: 'financial',
    dimension: 'Financial & Pilot',
    targetAudience: 'Provincial Innovation Fund & Federal Youth Fund',
    specificAsk: 'Shift from fragmented one-time grants to a multi-year Student Mental Health Innovation Fund tied to independent 3-year evaluations.',
    realisticBoundary: 'Scales only verified models that demonstrate real improvement in access and distress.',
  },
];

export const APA_REFERENCES: ApaReference[] = [
  {
    id: 'acha-2019',
    category: 'advocacy-sector',
    citation: 'American College Health Association. (2019). American College Health Association-National College Health Assessment II: Canadian Reference Group Executive Summary, Spring 2019.',
    url: 'https://www.acha.org/wp-content/uploads/2024/07/NCHA-II_SPRING_2019_CANADIAN_REFERENCE_GROUP_EXECUTIVE_SUMMARY.pdf',
    urlLabel: 'acha.org (PDF)',
    evidenceRole: 'Historical Canadian student self-report snapshot (52% depression, 70% anxiety, 16% suicidal ideation).',
  },
  {
    id: 'casa-2024',
    category: 'advocacy-sector',
    citation: 'Canadian Alliance of Student Associations. (2024). Moving mountains: Student resilience against the cost of living pressures.',
    url: 'https://www.casa-acae.com/moving_mountains',
    urlLabel: 'casa-acae.com',
    evidenceRole: 'Links cost-of-living strain, demographic inequities, and the $50B economic cost of mental illness.',
  },
  {
    id: 'casa-2025',
    category: 'advocacy-sector',
    citation: "Canadian Alliance of Student Associations. (2025). Walking the tightrope: Students struggle for balance in Canada's precarious post-secondary landscape.",
    url: 'https://www.casa-acae.com/pse-students-struggle-2025',
    urlLabel: 'casa-acae.com',
    evidenceRole: '2024 national survey data on skipped meals (40%), textbooks (31%), rent strain (24%), and food banks (19%).',
  },
  {
    id: 'casa-mhcc-2022',
    category: 'advocacy-sector',
    citation: 'Canadian Alliance of Student Associations, & Mental Health Commission of Canada. (2022). The new abnormal: New study finds post-secondary students struggling to manage mental health [News release]. Education News Canada.',
    url: 'https://educationnewscanada.com/article/education/level/university/1/981387/the-new-abnormal-new-study-finds-post-secondary-students-struggling-to-manage-mental-health-.html',
    urlLabel: 'educationnewscanada.com',
    evidenceRole: 'Identifies wait times, stigma, confidentiality concerns, and cultural fit barriers.',
  },
  {
    id: 'cicmh-good2talk',
    category: 'advocacy-sector',
    citation: 'Centre for Innovation in Campus Mental Health. (n.d.). Good2Talk / Allo j’écoute.',
    url: 'https://campusmentalhealth.ca/resources/good2talk/',
    urlLabel: 'campusmentalhealth.ca',
    evidenceRole: 'Documents Ontario 24/7 post-secondary helpline partnership infrastructure.',
  },
  {
    id: 'chatoor-2023',
    category: 'government-law',
    citation: 'Chatoor, K., Pilla, N., Balata, L., Shah, H., & Kaufman, A. (2023). Supporting student mental health in Ontario: Exploring best practices and identifying gaps. Higher Education Quality Council of Ontario (HEQCO).',
    url: 'https://heqco.ca/pub/supporting-student-mental-health-in-ontario-exploring-best-practices-and-identifying-gaps/',
    urlLabel: 'heqco.ca',
    evidenceRole: 'Core Ontario agency research on stepped care, $1.2B–$1.4B service spending, housing/food distress (67% vs. 37%), and short-term grant limits.',
  },
  {
    id: 'cicmh-georgian',
    category: 'advocacy-sector',
    citation: 'Centre for Innovation in Campus Mental Health. (n.d.-a). Georgian College [Stepped care case study].',
    url: 'https://campusmentalhealth.ca/toolkits/stepped-care/case-studies/georgian-college/',
    urlLabel: 'campusmentalhealth.ca',
    evidenceRole: 'Ontario college case study illustrating campus stepped-care triage and navigation redesign.',
  },
  {
    id: 'finance-2024',
    category: 'government-law',
    citation: 'Department of Finance Canada. (2024, April 22). Fairness for younger generations (Budget 2024: $500M Youth Mental Health Fund). Government of Canada.',
    url: 'https://www.canada.ca/en/department-finance/news/2024/04/fairness-for-younger-generations.html',
    urlLabel: 'canada.ca',
    evidenceRole: 'Federal funding lever aimed at community youth mental-health organizations.',
  },
  {
    id: 'ecclestone-2025',
    category: 'peer-reviewed',
    citation: "Ecclestone, A., Linden, B., Rose, J., & Kullar, K. (2025). Mobilizing health promotion through Canada's Student Mental Health Network: Concurrent, mixed methods process evaluation. JMIR Formative Research, 9, Article e58992.",
    url: 'https://doi.org/10.2196/58992',
    urlLabel: 'doi.org/10.2196/58992',
    evidenceRole: 'Evaluates upstream student-led web promotion (~1,200 users, 66% engagement) and need for outcome measurement.',
  },
  {
    id: 'global-news-2024a',
    category: 'advocacy-sector',
    citation: 'Global News. (2024a, April 9). Liberals launching $500M fund for youth mental health.',
    url: 'https://globalnews.ca/news/10411493/budget-2024-mental-health-youth-liberals/',
    urlLabel: 'globalnews.ca',
    evidenceRole: 'Reports federal decision to channel the $500M Youth Mental Health Fund primarily through community organizations.',
  },
  {
    id: 'global-news-2024b',
    category: 'advocacy-sector',
    citation: 'Global News. (2024b, February 26). Ontario unveils $1B-plus in colleges, universities funding and new legislation.',
    url: 'https://globalnews.ca/news/10317011/ontario-post-secondary-funding-increase/',
    urlLabel: 'globalnews.ca',
    evidenceRole: 'Reports Ontario’s $1.3B post-secondary stabilization package (vs. $2.5B panel recommendation) and Bill 166 scrutiny.',
  },
  {
    id: 'good2talk',
    category: 'advocacy-sector',
    citation: 'Good2Talk. (n.d.). Good2Talk Ontario: Free, confidential support 24/7.',
    url: 'https://good2talk.ca/ontario/',
    urlLabel: 'good2talk.ca/ontario',
    evidenceRole: 'Active provincial 24/7 phone, text, and peer support service referenced in Pathway.',
  },
  {
    id: 'ontario-directive-2024',
    category: 'government-law',
    citation: "Government of Ontario. (2024a). Minister's directive on student mental health for publicly assisted colleges and universities.",
    url: 'https://www.ontario.ca/page/ministers-directive-student-mental-health-publicly-assisted-colleges-and-universities',
    urlLabel: 'ontario.ca',
    evidenceRole: 'Sets minimum policy content, central resource requirement, and Jan 2025 / Jan 2026 reporting timeline.',
  },
  {
    id: 'bill-166-2024',
    category: 'government-law',
    citation: 'Government of Ontario. (2024b). Strengthening Accountability and Student Supports Act, 2024, S.O. 2024, c. 11.',
    url: 'https://www.ontario.ca/laws/statute/s24011',
    urlLabel: 'ontario.ca/laws',
    evidenceRole: 'Statutory mandate requiring published and 5-year reviewed campus mental health policies.',
  },
  {
    id: 'mcures-2025',
    category: 'government-law',
    citation: 'Government of Ontario, Ministry of Colleges, Universities, Research Excellence and Security (MCURES). (2025). Published plans and annual reports 2025–2026.',
    url: 'https://www.ontario.ca/page/published-plans-and-annual-reports-2025-2026-ministry-colleges-universities-research-excellence-and-security',
    urlLabel: 'ontario.ca',
    evidenceRole: 'Reports $35.6M (2024–25) campus mental health investment and housing/planning rules.',
  },
  {
    id: 'linden-2021',
    category: 'peer-reviewed',
    citation: 'Linden, B., Boyes, R., & Stuart, H. (2021). Cross-sectional trend analysis of the NCHA II survey data on Canadian post-secondary student mental health and wellbeing from 2013 to 2019. BMC Public Health, 21, Article 590.',
    url: 'https://doi.org/10.1186/s12889-021-10622-1',
    urlLabel: 'doi.org/10.1186/s12889-021-10622-1',
    evidenceRole: 'Peer-reviewed multi-year trend showing rising self-reported distress, diagnoses, and help-seeking.',
  },
  {
    id: 'mhcc-standard',
    category: 'advocacy-sector',
    citation: 'Mental Health Commission of Canada. (n.d.). About the National Standard for Mental Health and Well-Being for Post-Secondary Students.',
    url: 'https://mentalhealthcommission.ca/resource/national-standard-for-mental-health-and-well-being-for-post-secondary-students/',
    urlLabel: 'mentalhealthcommission.ca',
    evidenceRole: 'World-first voluntary framework treating campus well-being as shared responsibility.',
  },
  {
    id: 'mhcc-stepped-2021',
    category: 'advocacy-sector',
    citation: 'Mental Health Commission of Canada. (2021, November 16). Stepped Care 2.0: What makes it different?',
    url: 'https://mentalhealthcommission.ca/resource/what-is-stepped-care-2-0-4-pager/',
    urlLabel: 'mentalhealthcommission.ca',
    evidenceRole: 'Documents Stepped Care 2.0 principles and 68% wait-time reduction in NL 18-month pilot.',
  },
  {
    id: 'moghimi-2023',
    category: 'peer-reviewed',
    citation: 'Moghimi, E., Stephenson, C., Gutierrez, G., Jagayat, J., Layzell, G., Patel, C., McCart, A., Gibney, C., Langstaff, C., Ayonrinde, O., Khalid-Khan, S., Milev, R., Snelgrove-Clarke, E., Soares, C., Omrani, M., & Alavi, N. (2023). Mental health challenges, treatment experiences, and care needs of post-secondary students: A cross-sectional mixed-methods study. BMC Public Health, 23, Article 655.',
    url: 'https://doi.org/10.1186/s12889-023-15452-x',
    urlLabel: 'doi.org/10.1186/s12889-023-15452-x',
    evidenceRole: 'Ontario-specific n=448 survey quantifying financial (50.5%), wait-time (47.6%), resource (38.9%), time, stigma, and cultural barriers.',
  },
  {
    id: 'ohrc-2018',
    category: 'government-law',
    citation: 'Ontario Human Rights Commission. (2018). Policy on accessible education for students with disabilities.',
    url: 'https://www.ohrc.on.ca/en/policy-accessible-education-students-disabilities',
    urlLabel: 'ohrc.on.ca',
    evidenceRole: 'Establishes legal duty to accommodate mental health disabilities and protect student privacy.',
  },
  {
    id: 'rittel-1973',
    category: 'peer-reviewed',
    citation: 'Rittel, H. W. J., & Webber, M. M. (1973). Dilemmas in a general theory of planning. Policy Sciences, 4(2), 155–169.',
    url: 'https://doi.org/10.1007/BF01405730',
    urlLabel: 'doi.org/10.1007/BF01405730',
    evidenceRole: 'Foundational theoretical framework defining “wicked problems” with contested causes and trade-offs.',
  },
  {
    id: 'wiens-2020',
    category: 'peer-reviewed',
    citation: 'Wiens, K., Bhattarai, A., Dores, A., Pedram, P., Williams, J. V. A., Bulloch, A. G. M., & Patten, S. B. (2020). Mental health among Canadian postsecondary students: A mental health crisis? The Canadian Journal of Psychiatry, 65(1), 30–35.',
    url: 'https://doi.org/10.1177/0706743719874178',
    urlLabel: 'doi.org/10.1177/0706743719874178',
    evidenceRole: 'Comparative CCHS study (18–25 students vs. non-students) preventing oversimplified prevalence claims.',
  },
];

export const NEWS_DISPATCH: NewsDispatchItem[] = [
  {
    id: 'news-bill166',
    dateLabel: 'Provincial Policy Watch · 2024–2026',
    jurisdiction: 'Ontario · Bill 166',
    headline: 'Mandatory Campus Policies Arrive — But Consistency Stops at the Front Door',
    deck: 'Ontario’s Strengthening Accountability and Student Supports Act, 2024 requires every public college and university to maintain a central resource page and submit annual reports.',
    body: 'Under the Minister’s Directive, institutions faced policy deadlines on January 31, 2025 and first annual reporting by January 31, 2026 (Government of Ontario, 2024a, 2024b). While the directive creates a legal anchor for campus visibility, each institution chooses its own web layout and metric definitions—leaving students guessing what “wait time” actually measures.',
    policyTension: 'Legal transparency now exists on paper, yet comparable sector-wide benchmarks and confirmed community referral tracking are still missing.',
    citation: 'Government of Ontario (2024a, 2024b); MCURES (2025)',
  },
  {
    id: 'news-funding',
    dateLabel: 'Funding & Affordability Dispatch · 2024–2025',
    jurisdiction: 'Ontario & Federal Budgets',
    headline: '$35.6M in Ontario Campus Grants Meets $500M Federal Community Youth Fund',
    deck: 'Provincial stabilization dollars ($1.3B vs. $2.5B expert panel target) and federal community grants pull student mental health across competing budget priorities.',
    body: 'Ontario reported $35.6 million in campus mental health support for 2024–25 alongside a $1.3 billion institutional stabilization package that drew criticism for falling short of panel benchmarks (Global News, 2024b; MCURES, 2025). Federally, Ottawa directed its $500 million Youth Mental Health Fund primarily toward community organizations rather than campus clinics (Department of Finance Canada, 2024; Global News, 2024a).',
    policyTension: 'Without formal Campus Wellness Hubs linking campus triage to funded community clinics, federal community dollars and provincial campus mandates operate in parallel silos.',
    citation: 'Department of Finance Canada (2024); Global News (2024a, 2024b); MCURES (2025)',
  },
];

export const STAKEHOLDER_INTERVIEWS: StakeholderInterview[] = [
  {
    id: 'student-interview',
    personaRole: 'Composite Student Perspective',
    compositeName: 'Priya Nair (Composite Profile)',
    setting: 'Second-year college commuter · Peel Region · Working 22 hrs/week',
    headline: '“I did not need a lecture on resilience — I needed one page that told me what was open after my 6 p.m. shift.”',
    disclosureNote: 'Fictionalized editorial interview synthesized from Moghimi et al. (2023), CASA (2025), and CASA & MHCC (2022).',
    qa: [
      {
        question: 'When stress started affecting your classes this term, what happened when you looked for campus help?',
        answer: 'I found three different portals—one for academic advising, one for wellness, and another for financial bursaries. By the time I read two PDFs, the campus phone line was already closed for the day because I work retail until 6:00 p.m.',
        evidenceCitation: 'CASA (2025) notes two-thirds of students work during the school year; 34.9% cite time constraints (Moghimi et al., 2023).',
      },
      {
        question: 'What made you hesitate even after finding the intake link?',
        answer: 'I worried that telling a college counsellor about anxiety and missing rent would show up on my academic file, or that an off-campus therapist would cost money I barely have for groceries.',
        evidenceCitation: 'Financial barriers (50.5%) and stigma/confidentiality concerns (31.4%) lead reported obstacles (CASA & MHCC, 2022; Moghimi et al., 2023).',
      },
      {
        question: 'If the campus could change one thing without hiring ten new therapists tomorrow, what would actually help?',
        answer: 'Put plain privacy rules, after-hours options like Good2Talk, peer groups, and food/bursary links on one mobile page—and let someone follow up if a referral hits a full clinic.',
        evidenceCitation: 'Aligns with Bill 166 central-resource goals and warm referral design (Government of Ontario, 2024a; Chatoor et al., 2023).',
      },
    ],
    sharedGroundTakeaway: 'Students are open to stepped, peer, and community options when privacy is clear and options fit work schedules.',
    accent: 'coral',
  },
  {
    id: 'clinician-interview',
    personaRole: 'Composite Campus Wellness Perspective',
    compositeName: 'Marcus Reid, MSW (Composite Profile)',
    setting: 'Ontario College Counselling & Accessibility Coordinator',
    headline: '“We are not turning students away out of indifference — every triage slot is juggling acute crisis care and fixed budgets.”',
    disclosureNote: 'Fictionalized editorial interview synthesized from Chatoor et al. (2023), MHCC (2021), and OHRC (2018).',
    qa: [
      {
        question: 'Students often see a three-week wait and assume campus clinics simply are not doing enough. What happens behind the desk?',
        answer: 'Counsellors want fast access too. But one-time provincial grants do not let us sign permanent full-time clinical contracts, and many students arrive carrying housing, food, and visa stress that talk therapy alone cannot resolve.',
        evidenceCitation: 'HEQCO found one-time grants cannot sustain permanent staffing and housing crises delay trauma work (Chatoor et al., 2023).',
      },
      {
        question: 'Why do privacy and accommodation workflows feel so fragmented from the outside?',
        answer: 'Clinical health records follow strict privacy rules, while Accessibility Services administers legal academic accommodations under the Ontario Human Rights Code. Keeping them separate protects students, even if we explain the hand-off poorly.',
        evidenceCitation: 'OHRC (2018) establishes the legal duty to accommodate disabilities while protecting personal medical details.',
      },
      {
        question: 'What would make a sector-wide pathway fair for campus teams as well as students?',
        answer: 'Give us common definitions under Bill 166, let Stepped Care 2.0 and peer hubs like the Student Mental Health Network handle upstream needs, and fund multi-year community partnerships instead of expecting clinics to absorb everything alone.',
        evidenceCitation: 'MHCC (2021) Stepped Care 2.0 and Ecclestone et al. (2025) upstream health promotion reduce clinical queue pressure.',
      },
    ],
    sharedGroundTakeaway: 'Campus teams welcome standardized navigation and multi-year Innovation Fund evaluation that reduces mismatched intake queues.',
    accent: 'teal',
  },
];

export const RIGHTS_INFO_CARDS: RightsInfoItem[] = [
  {
    id: 'info-ohrc',
    kicker: 'Information Guide · Legal Rights',
    title: 'Your Privacy & Duty to Accommodate',
    summary: 'Under the Ontario Human Rights Code, colleges and universities have a legal duty to accommodate documented mental health disabilities up to undue hardship—without forcing you to disclose diagnoses to course instructors.',
    practicalTakeaway: 'What to look for: Accessibility Services handles academic extensions and accommodations; Clinical Counselling keeps medical notes confidential.',
    citation: 'Ontario Human Rights Commission (2018)',
  },
  {
    id: 'info-bill166',
    kicker: 'Information Guide · Policy Mandate',
    title: 'Bill 166 Central Resource Rule',
    summary: 'The Strengthening Accountability and Student Supports Act, 2024 requires publicly assisted Ontario campuses to maintain a published mental health policy, central service directory, and annual board reports reviewed every five years.',
    practicalTakeaway: 'What to ask for: Students and student associations have a formal right to be consulted on whether campus pages are clear and inclusive.',
    citation: 'Government of Ontario (2024a, 2024b)',
  },
  {
    id: 'info-stepped',
    kicker: 'Information Guide · Care Tiers',
    title: 'How Stepped Care & Peer Hubs Work',
    summary: 'Stepped Care 2.0 matches intensity to urgency—offering self-guided tools (like Canada’s Student Mental Health Network), peer groups, and rapid workshops immediately while reserving 1-on-1 clinical therapy for higher acuity.',
    practicalTakeaway: 'Evidence nuance: An 18-month Newfoundland & Labrador project saw a 68% wait drop, though transferability varies across Ontario campuses.',
    citation: 'MHCC (2021); Ecclestone et al. (2025); CICMH (n.d.-a)',
  },
];

export const VISUAL_CITATIONS: VisualCitationItem[] = [
  {
    figureNumber: 'Fig. 01',
    title: 'Ontario Campus Care Pathway System Topology',
    typeLabel: 'Editorial Diagram',
    sourceCitation: 'Original vector diagram created by Group 2 (2026), synthesized from Government of Ontario (2024a), Ecclestone et al. (2025), and OHRC (2018).',
  },
  {
    figureNumber: 'Fig. 02',
    title: 'Reported Barriers to Mental Health Care Among Ontario Students (n = 448)',
    typeLabel: 'Interactive Bar Chart',
    sourceCitation: 'Data visualized by Group 2 (2026) from Moghimi et al. (2023), BMC Public Health, 23, Article 655.',
  },
  {
    figureNumber: 'Fig. 03',
    title: 'Student Cost-of-Living & Food/Housing Strain Indicators',
    typeLabel: 'Stat Infographic',
    sourceCitation: 'Data adapted by Group 2 (2026) from Canadian Alliance of Student Associations (2025) and Chatoor et al. (2023).',
  },
  {
    figureNumber: 'Fig. 04',
    title: 'Four Connected Systems Surrounding Student Well-Being',
    typeLabel: 'Wicked System Matrix',
    sourceCitation: 'Original systems matrix by Group 2 (2026), adapted from Rittel & Webber (1973), Chatoor et al. (2023), and CASA (2025).',
  },
  {
    figureNumber: 'Fig. 05',
    title: 'Five-Step Campus Care Pathway & Wellness Hub Workflow',
    typeLabel: 'Process Diagram',
    sourceCitation: 'Original workflow model by Group 2 (2026), integrating Bill 166 (2024), MHCC (2021), and Good2Talk Ontario (n.d.).',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Ridesh Mudbhari',
    role: 'Group Representative',
    contribution:
      'Primary liaison with professor, timeline accountability, drafted initial proposal outline, Definition & Explanation, Context/Scope, and Literature Review synthesis.',
    sourcesReviewed: [
      'CASA (2024) · CASA & MHCC (2022)',
      'Linden et al. (2021) · Wiens et al. (2020)',
      'Rittel & Webber (1973) · Bill 166 (2024)',
      'Dept. of Finance (2024) · Global News (2024b)',
    ],
  },
  {
    name: 'Abdullah Massraf',
    role: 'Logistics Coordinator',
    contribution:
      'Organized group coordination, tracked milestones and internal deadlines, balanced workload distribution, and reviewed institutional stepped-care case studies.',
    sourcesReviewed: [
      'CICMH Georgian College Stepped Care',
      'CICMH Good2Talk / Allo j’écoute',
      'Council of Ontario Universities',
      'Govt. of Ontario (2024) · Memorial Univ.',
    ],
  },
  {
    name: 'Sirui Huang',
    role: 'Record Keeper & Quality Director',
    contribution:
      'Maintained shared records, action items, APA citation consistency, quality verification, and legal/human-rights & federal policy review.',
    sourcesReviewed: [
      'MHCC National Standard',
      'MHCC Stepped Care 2.0',
      'OHRC Systemic Barriers & 2018 Policy',
      'Global News (2024a)',
    ],
  },
];
