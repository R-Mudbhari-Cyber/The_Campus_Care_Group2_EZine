import {
  AFFORDABILITY_STATS,
  APA_REFERENCES,
  BARRIERS_DATA,
  BUILDING_BLOCKS,
  INSTITUTIONAL_PERSPECTIVES,
  ISSUE_CHAPTERS,
  NEWS_DISPATCH,
  PATHWAY_STEPS,
  PILOT_ROADMAP,
  RIGHTS_INFO_CARDS,
  RISK_MITIGATIONS,
  SCORECARD_METRICS,
  STAKEHOLDER_INTERVIEWS,
  STAKEHOLDER_ROLES,
  STUDENT_PERSPECTIVES,
  STUDY_COMPARISONS,
  SUPPORT_COMMITMENTS,
  TEAM_MEMBERS,
  VISUAL_CITATIONS,
  WICKED_TRAITS,
} from '../data/ezineContent';

export interface PdfIssuePayload {
  filename: string;
  title: string;
  subtitle: string;
  authorsLine: string;
  issueMeta: string;
  toc: typeof ISSUE_CHAPTERS;
  sections: Array<{
    pageLabel: string;
    heading: string;
    blocks: string[];
  }>;
  barriers: typeof BARRIERS_DATA;
  affordability: typeof AFFORDABILITY_STATS;
  newsDispatch: typeof NEWS_DISPATCH;
  studies: typeof STUDY_COMPARISONS;
  wickedTraits: typeof WICKED_TRAITS;
  interviews: typeof STAKEHOLDER_INTERVIEWS;
  studentPerspectives: typeof STUDENT_PERSPECTIVES;
  institutionalPerspectives: typeof INSTITUTIONAL_PERSPECTIVES;
  buildingBlocks: typeof BUILDING_BLOCKS;
  rightsInfo: typeof RIGHTS_INFO_CARDS;
  pathwaySteps: typeof PATHWAY_STEPS;
  stakeholders: typeof STAKEHOLDER_ROLES;
  pilotRoadmap: typeof PILOT_ROADMAP;
  scorecard: typeof SCORECARD_METRICS;
  risks: typeof RISK_MITIGATIONS;
  commitments: typeof SUPPORT_COMMITMENTS;
  team: typeof TEAM_MEMBERS;
  visualCitations: typeof VISUAL_CITATIONS;
  references: typeof APA_REFERENCES;
}

export function buildPdfIssuePayload(backedPledgeIds: string[] = []): PdfIssuePayload {
  const backedLabels = SUPPORT_COMMITMENTS.filter((c) => backedPledgeIds.includes(c.id)).map(
    (c) => c.dimension
  );

  return {
    filename: 'The_Campus_Care_Gap_Group2_EZine.pdf',
    title: 'The Campus Care Gap',
    subtitle: 'Mental health support at Ontario colleges and universities — and how to make access easier.',
    authorsLine: 'Ridesh Mudbhari · Abdullah Massraf · Sirui Huang (Group 2 · Sheridan College)',
    issueMeta: 'A Student-Led Special Issue · Ontario · Vol. 01 · Fall 2026',
    toc: ISSUE_CHAPTERS,
    sections: [
      {
        pageLabel: '00 / Opening Note, Contributors & Rhetorical Purpose',
        heading: 'The problem is not only finding the door.',
        blocks: [
          'Student mental health is often discussed as a single uniform crisis. Our collaborative research points to two connected questions: what students carry into the classroom (CASA, 2024; CASA & MHCC, 2022), and whether campus support is reachable when needed (Moghimi et al., 2023).',
          'The Central Claim: Students and institutions share an interest in early, appropriate support. The challenge is to improve access while acknowledging real limits in staffing, funding, and service capacity.',
          'Purpose & Course Synthesis: Written for a general post-secondary audience, this Rogerian e-zine blends Ethos (peer-reviewed studies, Bill 166, OHRC 2018), Pathos (composite stakeholder voices, rent and meal strain), and Logos (comparative NCHA II vs. CCHS datasets and Rittel & Webber wicked-problem theory) to invite hypothetical emotional, institutional, political, and financial support.',
          backedLabels.length > 0
            ? `Active Reader Endorsements Recorded: ${backedLabels.join(', ')}.`
            : 'Reader Endorsement Options: Emotional & Peer, Institutional, Political & Policy, Financial & Pilot.',
        ],
      },
    ],
    barriers: BARRIERS_DATA,
    affordability: AFFORDABILITY_STATS,
    newsDispatch: NEWS_DISPATCH,
    studies: STUDY_COMPARISONS,
    wickedTraits: WICKED_TRAITS,
    interviews: STAKEHOLDER_INTERVIEWS,
    studentPerspectives: STUDENT_PERSPECTIVES,
    institutionalPerspectives: INSTITUTIONAL_PERSPECTIVES,
    buildingBlocks: BUILDING_BLOCKS,
    rightsInfo: RIGHTS_INFO_CARDS,
    pathwaySteps: PATHWAY_STEPS,
    stakeholders: STAKEHOLDER_ROLES,
    pilotRoadmap: PILOT_ROADMAP,
    scorecard: SCORECARD_METRICS,
    risks: RISK_MITIGATIONS,
    commitments: SUPPORT_COMMITMENTS,
    team: TEAM_MEMBERS,
    visualCitations: VISUAL_CITATIONS,
    references: APA_REFERENCES,
  };
}
