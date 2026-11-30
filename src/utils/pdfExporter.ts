import { jsPDF } from 'jspdf';
import { buildPdfIssuePayload } from './pdfStructure';

export interface GeneratedPdfResult {
  blobUrl: string;
  filename: string;
}

const COLORS = {
  slateDeep: [19, 43, 56] as const,
  paper: [246, 243, 236] as const,
  white: [255, 255, 255] as const,
  ink: [26, 37, 43] as const,
  muted: [82, 96, 104] as const,
  hairline: [223, 216, 202] as const,
  coral: [217, 107, 87] as const,
  teal: [42, 123, 118] as const,
  ochre: [194, 147, 56] as const,
};

function drawPageHeader(doc: jsPDF, sectionLabel: string) {
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  doc.setFillColor(...COLORS.paper);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');

  doc.setFillColor(...COLORS.slateDeep);
  doc.rect(0, 0, pageWidth, 12, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(250, 248, 244);
  doc.text(sectionLabel.toUpperCase(), 16, 8);
}

function stampFooters(doc: jsPDF) {
  const totalPages = doc.getNumberOfPages();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  for (let i = 2; i <= totalPages; i += 1) {
    doc.setPage(i);
    doc.setDrawColor(...COLORS.hairline);
    doc.line(16, pageHeight - 14, pageWidth - 16, pageHeight - 14);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...COLORS.muted);
    doc.text('THE CAMPUS CARE GAP  ·  GROUP 2 ROGERIAN RESEARCH E-ZINE', 16, pageHeight - 8);
    doc.text(
      `Page ${String(i).padStart(2, '0')} / ${String(totalPages).padStart(2, '0')}`,
      pageWidth - 16,
      pageHeight - 8,
      { align: 'right' }
    );
  }
}

function writeWrapped(
  doc: jsPDF,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const lines = doc.splitTextToSize(text, maxWidth) as string[];
  doc.text(lines, x, y);
  return y + lines.length * lineHeight;
}

export function generateEzinePdf(backedPledgeIds: string[] = []): GeneratedPdfResult {
  const data = buildPdfIssuePayload(backedPledgeIds);
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'letter' });
  const pw = doc.internal.pageSize.getWidth();
  const ph = doc.internal.pageSize.getHeight();
  const margin = 16;
  const contentW = pw - margin * 2;

  // PAGE 1: COVER
  doc.setFillColor(...COLORS.slateDeep);
  doc.rect(0, 0, pw, ph, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(203, 213, 217);
  doc.text('A STUDENT-LED SPECIAL ISSUE  ·  ONTARIO', margin, 22);
  doc.text('VOL. 01  ·  FALL 2026', pw - margin, 22, { align: 'right' });

  doc.setDrawColor(60, 92, 108);
  doc.line(margin, 27, pw - margin, 27);

  doc.setFont('times', 'bold');
  doc.setFontSize(38);
  doc.setTextColor(250, 248, 244);
  doc.text('THE CAMPUS', margin, 60);
  doc.text('CARE GAP', margin, 75);

  doc.setFillColor(...COLORS.coral);
  doc.rect(margin, 81, 24, 2, 'F');

  doc.setFont('times', 'italic');
  doc.setFontSize(17);
  doc.setTextColor(227, 221, 209);
  let y = writeWrapped(doc, data.subtitle, margin, 97, contentW, 7.2);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(203, 213, 217);
  y = writeWrapped(
    doc,
    'One problem. Many pressures. A Rogerian search for shared ground between what students carry and what Ontario institutions can realistically deliver.',
    margin,
    y + 4,
    contentW,
    5.2
  );

  // Fig. 01 Topology diagram on cover
  doc.setFillColor(14, 33, 43);
  doc.setDrawColor(45, 78, 94);
  doc.roundedRect(margin, 138, contentW, 72, 3, 3, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(158, 178, 188);
  doc.text('FIG. 01  ·  ONTARIO CAMPUS CARE PATHWAY SYSTEM TOPOLOGY', margin + 8, 148);

  const boxW = (contentW - 28) / 3;
  const topLabels = ['Rent & Food', 'Long Waitlists', 'Stigma & Fit'];
  topLabels.forEach((lbl, idx) => {
    const bx = margin + 8 + idx * (boxW + 6);
    doc.setFillColor(26, 57, 73);
    doc.roundedRect(bx, 154, boxW, 11, 2, 2, 'F');
    doc.setFontSize(8.5);
    doc.setTextColor(250, 248, 244);
    doc.text(lbl, bx + boxW / 2, 161, { align: 'center' });
  });

  doc.setFillColor(...COLORS.teal);
  doc.roundedRect(margin + 24, 171, contentW - 48, 13, 2, 2, 'F');
  doc.setFontSize(9.5);
  doc.setTextColor(250, 248, 244);
  doc.text('ONE CLEAR CAMPUS FRONT DOOR (PLAIN-LANGUAGE & PRIVACY)', pw / 2, 179, { align: 'center' });

  const botLabels = ['Self & Peer (SMHN)', 'Clinical & OHRC', 'Warm Referral (24/7)'];
  botLabels.forEach((lbl, idx) => {
    const bx = margin + 8 + idx * (boxW + 6);
    doc.setFillColor(26, 57, 73);
    doc.roundedRect(bx, 189, boxW, 10, 2, 2, 'F');
    doc.setFontSize(8);
    doc.setTextColor(203, 213, 217);
    doc.text(lbl, bx + boxW / 2, 195.5, { align: 'center' });
  });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(158, 178, 188);
  doc.text(
    'Source: Original diagram by Group 2 (2026), synthesized from Government of Ontario (2024a), Ecclestone et al. (2025), & OHRC (2018).',
    margin + 8,
    205
  );

  doc.setDrawColor(60, 92, 108);
  doc.line(margin, 228, pw - margin, 228);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(158, 178, 188);
  doc.text('CONTRIBUTORS  ·  GROUP 2 (SHERIDAN COLLEGE)', margin, 238);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(250, 248, 244);
  doc.text('Ridesh Mudbhari (Representative)  ·  Abdullah Massraf (Logistics)  ·  Sirui Huang (Quality)', margin, 246);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(158, 178, 188);
  doc.text('Special-Issue Rogerian Research E-Zine  ·  Fall 2026', margin, 254);

  // PAGE 2: OPENING NOTE, TABLE OF CONTENTS & COURSE SYNTHESIS
  doc.addPage();
  drawPageHeader(doc, '00 / Opening Note, Table of Contents & Course Synthesis');
  y = 24;
  doc.setFont('times', 'bold');
  doc.setFontSize(21);
  doc.setTextColor(...COLORS.slateDeep);
  doc.text('The problem is not only finding the door.', margin, y);
  y += 7;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(...COLORS.muted);
  y = writeWrapped(
    doc,
    'It is getting through it — and reaching the right support without being passed from one place to another.',
    margin,
    y,
    contentW,
    4.6
  );

  y += 4;
  doc.setFont('times', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(...COLORS.ink);
  y = writeWrapped(doc, data.sections[0].blocks[0], margin, y, contentW, 4.9) + 3;

  doc.setFillColor(...COLORS.slateDeep);
  doc.roundedRect(margin, y, contentW, 24, 2, 2, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...COLORS.coral);
  doc.text('THE CENTRAL CLAIM', margin + 5, y + 6.5);
  doc.setFont('times', 'normal');
  doc.setFontSize(10.2);
  doc.setTextColor(250, 248, 244);
  writeWrapped(
    doc,
    'Students and institutions share an interest in early, appropriate support. The challenge is to improve access while acknowledging real limits in staffing, funding, and service capacity.',
    margin + 5,
    y + 12.5,
    contentW - 10,
    4.6
  );
  y += 29;

  // Table of Contents box
  doc.setFillColor(...COLORS.white);
  doc.setDrawColor(...COLORS.hairline);
  doc.roundedRect(margin, y, contentW, 66, 2, 2, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...COLORS.slateDeep);
  doc.text('TABLE OF CONTENTS  ·  10-SPREAD SPECIAL ISSUE', margin + 5, y + 7.5);
  let ty = y + 14;
  for (const ch of data.toc) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.3);
    doc.setTextColor(...COLORS.coral);
    doc.text(ch.number, margin + 5, ty);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...COLORS.ink);
    doc.text(`${ch.title}  —  [${ch.genre}]`, margin + 14, ty);
    ty += 5.4;
  }
  y += 71;

  // Course concepts synthesis
  doc.setFillColor(...COLORS.white);
  doc.setDrawColor(...COLORS.hairline);
  doc.roundedRect(margin, y, contentW, 66, 2, 2, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...COLORS.teal);
  doc.text('PURPOSE, AUDIENCE & COURSE CONCEPTS SYNTHESIS', margin + 5, y + 7.5);

  const courseBullets = [
    'Purpose & Audience: Inform general post-secondary readers, build Rogerian common ground, and invite hypothetical emotional, institutional, political, and financial support.',
    'Rogerian Argumentation: Validates Student needs and Institutional constraints fairly before proposing the testable Ontario Campus Care Pathway.',
    'Wicked Problems (Rittel & Webber, 1973): Maps housing, food, workload, immigration, and provincial budget trade-offs across 4 governance levels.',
    'Rhetorical Appeals: Blends Ethos (peer-reviewed & Bill 166 authority), Logos (Moghimi et al. n=448 & NCHA II vs. CCHS), and Pathos (composite student & staff voices).',
    'CRAAP & Source Verification: Separates primary statutes and surveys from secondary peer-reviewed research, news dispatches, and advocacy reports.',
  ];
  let cy = y + 14;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...COLORS.ink);
  for (const item of courseBullets) {
    cy = writeWrapped(doc, `• ${item}`, margin + 5, cy, contentW - 10, 4.1) + 1.5;
  }

  // PAGE 3: EVIDENCE & AFFORDABILITY INFOGRAPHIC
  doc.addPage();
  drawPageHeader(doc, '01 / Feature Infographic: Barriers & Affordability Context');
  y = 25;
  doc.setFont('times', 'bold');
  doc.setFontSize(21);
  doc.setTextColor(...COLORS.slateDeep);
  doc.text('The barriers are not abstract.', margin, y);
  y += 6.5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...COLORS.muted);
  y = writeWrapped(
    doc,
    'Fig. 02 · Ontario cross-sectional study (Moghimi et al., 2023; n = 448 respondents; categories non-exclusive):',
    margin,
    y,
    contentW,
    4.6
  );

  y += 5;
  doc.setFillColor(...COLORS.white);
  doc.setDrawColor(...COLORS.hairline);
  doc.roundedRect(margin, y, contentW, 84, 2.5, 2.5, 'FD');

  let by = y + 10;
  for (const b of data.barriers) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...COLORS.ink);
    doc.text(b.label, margin + 6, by);
    doc.text(`${b.percentage.toFixed(1)}%`, pw - margin - 6, by, { align: 'right' });

    const barX = margin + 46;
    const barMaxW = contentW - 68;
    doc.setFillColor(232, 226, 213);
    doc.roundedRect(barX, by - 3.5, barMaxW, 4, 1.5, 1.5, 'F');
    const fillCol: readonly [number, number, number] =
      b.accent === 'coral'
        ? COLORS.coral
        : b.accent === 'teal'
          ? COLORS.teal
          : b.accent === 'ochre'
            ? COLORS.ochre
            : COLORS.slateDeep;
    doc.setFillColor(fillCol[0], fillCol[1], fillCol[2]);
    doc.roundedRect(barX, by - 3.5, (barMaxW * b.percentage) / 100, 4, 1.5, 1.5, 'F');
    by += 11.5;
  }
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(7.6);
  doc.setTextColor(...COLORS.muted);
  doc.text('Citation: Visualized by Group 2 (2026) from Moghimi et al. (2023), BMC Public Health, 23, Article 655.', margin + 6, y + 80);

  y += 91;
  doc.setFont('times', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(...COLORS.slateDeep);
  doc.text('A mental health response cannot ignore rent.', margin, y);
  y += 6;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.3);
  doc.setTextColor(...COLORS.muted);
  y = writeWrapped(
    doc,
    'Fig. 03 · CASA (2025) 2024 national survey: two-thirds of students worked during the school year. HEQCO notes food-insecure students report 67% psychological distress vs. 37% among food-secure peers (Chatoor et al., 2023).',
    margin,
    y,
    contentW,
    4.4
  );

  y += 4;
  const cardW = (contentW - 6) / 2;
  data.affordability.forEach((stat, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const cx = margin + col * (cardW + 6);
    const cyPos = y + row * 26;
    doc.setFillColor(...COLORS.white);
    doc.setDrawColor(...COLORS.hairline);
    doc.roundedRect(cx, cyPos, cardW, 22, 2, 2, 'FD');
    doc.setFont('times', 'bold');
    doc.setFontSize(19);
    doc.setTextColor(...COLORS.coral);
    doc.text(`${stat.percentage}%`, cx + 6, cyPos + 10.5);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...COLORS.ink);
    doc.text(stat.headline, cx + 27, cyPos + 9.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...COLORS.muted);
    doc.text(stat.context, cx + 6, cyPos + 18);
  });

  // PAGE 4: POLICY NEWS DISPATCH, STUDIES & WICKED SYSTEM
  doc.addPage();
  drawPageHeader(doc, '02 / Policy News Dispatch, Comparative Studies & Wicked Systems');
  y = 24;
  doc.setFont('times', 'bold');
  doc.setFontSize(19);
  doc.setTextColor(...COLORS.slateDeep);
  doc.text('Policy News Dispatch & Competing Evidence', margin, y);
  y += 6;

  const halfW = (contentW - 6) / 2;
  data.newsDispatch.forEach((news, idx) => {
    const nx = margin + idx * (halfW + 6);
    doc.setFillColor(...COLORS.white);
    doc.setDrawColor(...COLORS.hairline);
    doc.roundedRect(nx, y, halfW, 59, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(...COLORS.coral);
    doc.text(news.dateLabel, nx + 4, y + 6.5);
    doc.setFont('times', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(...COLORS.slateDeep);
    let ny = writeWrapped(doc, news.headline, nx + 4, y + 12, halfW - 8, 4.2);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(...COLORS.ink);
    ny = writeWrapped(doc, news.body, nx + 4, ny + 1.5, halfW - 8, 3.5);
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(7.2);
    doc.setTextColor(...COLORS.muted);
    doc.text(`Sources: ${news.citation}`, nx + 4, y + 56);
  });

  y += 64;
  data.studies.forEach((study, idx) => {
    const sx = margin + idx * (halfW + 6);
    doc.setFillColor(...COLORS.white);
    doc.setDrawColor(...COLORS.hairline);
    doc.roundedRect(sx, y, halfW, 42, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...COLORS.slateDeep);
    doc.text(study.authors, sx + 4, y + 7);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...COLORS.ink);
    const sy = writeWrapped(doc, study.keyFinding, sx + 4, y + 13, halfW - 8, 3.8);
    doc.setFontSize(7.4);
    doc.setTextColor(...COLORS.muted);
    writeWrapped(doc, `Caveat: ${study.caveat}`, sx + 4, sy + 1.5, halfW - 8, 3.4);
  });

  y += 48;
  doc.setFont('times', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(...COLORS.slateDeep);
  doc.text('Five Reasons Student Mental Health Is a Wicked Problem (Rittel & Webber, 1973)', margin, y);
  y += 6;

  for (const trait of data.wickedTraits) {
    doc.setFillColor(...COLORS.white);
    doc.setDrawColor(...COLORS.hairline);
    doc.roundedRect(margin, y, contentW, 20, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(...COLORS.slateDeep);
    doc.text(`${trait.index}  ${trait.title}`, margin + 4, y + 6);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(...COLORS.ink);
    writeWrapped(doc, `${trait.summary} ${trait.evidenceDetail}`, margin + 4, y + 10.5, contentW - 8, 3.5);
    y += 22;
  }

  // PAGE 5: COMPOSITE STAKEHOLDER INTERVIEWS
  doc.addPage();
  drawPageHeader(doc, '03 / Voices Across the Desk: Composite Stakeholder Interviews');
  y = 24;
  doc.setFont('times', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(...COLORS.slateDeep);
  doc.text('Two sides of the same intake counter.', margin, y);
  y += 6;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...COLORS.muted);
  y = writeWrapped(
    doc,
    'Composite Q&A interviews synthesized from Ontario research (Moghimi et al., 2023; CASA, 2025; Chatoor et al., 2023; OHRC, 2018; MHCC, 2021).',
    margin,
    y,
    contentW,
    4.2
  ) + 4;

  for (const interview of data.interviews) {
    const isCoral = interview.accent === 'coral';
    doc.setFillColor(...COLORS.white);
    doc.setDrawColor(...COLORS.hairline);
    doc.roundedRect(margin, y, contentW, 107, 2.5, 2.5, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    const labelColor = isCoral ? COLORS.coral : COLORS.teal;
    doc.setTextColor(labelColor[0], labelColor[1], labelColor[2]);
    doc.text(`${interview.personaRole.toUpperCase()}  ·  ${interview.compositeName}`, margin + 5, y + 7);
    doc.setFont('times', 'italic');
    doc.setFontSize(10.2);
    doc.setTextColor(...COLORS.slateDeep);
    let iy = writeWrapped(doc, interview.headline, margin + 5, y + 13, contentW - 10, 4.3) + 2;

    for (const item of interview.qa) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(...COLORS.slateDeep);
      iy = writeWrapped(doc, `Q: ${item.question}`, margin + 5, iy, contentW - 10, 3.6);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.8);
      doc.setTextColor(...COLORS.ink);
      iy = writeWrapped(doc, `A: ${item.answer} (${item.evidenceCitation})`, margin + 5, iy + 0.5, contentW - 10, 3.55) + 1.8;
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(...COLORS.teal);
    writeWrapped(doc, `Rogerian Overlap: ${interview.sharedGroundTakeaway}`, margin + 5, Math.max(iy + 1, y + 99), contentW - 10, 3.5);
    y += 111;
  }

  // PAGE 6: ROGERIAN MODEL, RIGHTS BRIEF & BUILDING BLOCKS
  doc.addPage();
  drawPageHeader(doc, '04 / The Rogerian Model, Rights & Existing Foundation');
  y = 25;
  doc.setFont('times', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(...COLORS.slateDeep);
  doc.text('Two perspectives. One shared interest.', margin, y);
  y += 7;

  const colW = (contentW - 6) / 2;
  doc.setFillColor(251, 242, 239);
  doc.setDrawColor(231, 207, 200);
  doc.roundedRect(margin, y, colW, 74, 2, 2, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(179, 75, 56);
  doc.text('THE STUDENT PERSPECTIVE', margin + 5, y + 7.5);
  let py = y + 14;
  for (const pt of data.studentPerspectives) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...COLORS.ink);
    doc.text(pt.title, margin + 5, py);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(...COLORS.muted);
    py = writeWrapped(doc, pt.description, margin + 5, py + 3.8, colW - 10, 3.5) + 2.5;
  }

  doc.setFillColor(238, 246, 245);
  doc.setDrawColor(198, 223, 220);
  doc.roundedRect(margin + colW + 6, y, colW, 74, 2, 2, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(31, 99, 95);
  doc.text('THE INSTITUTIONAL PERSPECTIVE', margin + colW + 11, y + 7.5);
  py = y + 14;
  for (const pt of data.institutionalPerspectives) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...COLORS.ink);
    doc.text(pt.title, margin + colW + 11, py);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(...COLORS.muted);
    py = writeWrapped(doc, pt.description, margin + colW + 11, py + 3.8, colW - 10, 3.5) + 2.5;
  }

  y += 80;
  doc.setFillColor(...COLORS.slateDeep);
  doc.roundedRect(margin, y, contentW, 25, 2.5, 2.5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...COLORS.coral);
  doc.text('MUTUAL CONCESSIONS (ROGERIAN COMMON GROUND)', margin + 5, y + 6.5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(250, 248, 244);
  writeWrapped(
    doc,
    'Students accept stepped non-clinical options when appropriate instead of demanding instant 1-on-1 therapy for every concern; institutions commit to one plain-language front door, transparent wait definitions, and verified community referrals.',
    margin + 5,
    y + 12,
    contentW - 10,
    4
  );

  y += 31;
  doc.setFont('times', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(...COLORS.slateDeep);
  doc.text('Information Brief: Campus Rights, Bill 166 & Stepped Care Tiers', margin, y);
  y += 6;

  const infoW = (contentW - 8) / 3;
  data.rightsInfo.forEach((info, idx) => {
    const ix = margin + idx * (infoW + 4);
    doc.setFillColor(...COLORS.white);
    doc.setDrawColor(...COLORS.hairline);
    doc.roundedRect(ix, y, infoW, 56, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.4);
    doc.setTextColor(...COLORS.teal);
    doc.text(info.title, ix + 4, y + 7);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.6);
    doc.setTextColor(...COLORS.ink);
    const nextY = writeWrapped(doc, info.summary, ix + 4, y + 12, infoW - 8, 3.5);
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(7);
    doc.setTextColor(...COLORS.muted);
    writeWrapped(doc, info.citation, ix + 4, Math.min(nextY + 2, y + 51), infoW - 8, 3.2);
  });

  y += 62;
  doc.setFont('times', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(...COLORS.slateDeep);
  doc.text('Existing Ontario Building Blocks (Policy, $35.6M Grants, Helplines & SMHN)', margin, y);
  y += 5;
  data.buildingBlocks.forEach((blk, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const bx = margin + col * (colW + 6);
    const byPos = y + row * 22;
    doc.setFillColor(...COLORS.white);
    doc.setDrawColor(...COLORS.hairline);
    doc.roundedRect(bx, byPos, colW, 19, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...COLORS.slateDeep);
    doc.text(blk.title, bx + 4, byPos + 6.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.4);
    doc.setTextColor(...COLORS.muted);
    doc.text(blk.sourceRef, bx + 4, byPos + 13);
  });

  // PAGE 7: ONTARIO CAMPUS CARE PATHWAY & THREE PILLARS
  doc.addPage();
  drawPageHeader(doc, '05 / The Group Proposal: Ontario Campus Care Pathway & Wellness Hubs');
  y = 25;
  doc.setFont('times', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(...COLORS.slateDeep);
  doc.text('One clear front door. Several appropriate routes.', margin, y);
  y += 6;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...COLORS.muted);
  y = writeWrapped(
    doc,
    'Fig. 05 · Five-step navigation grounded in Bill 166 KPIs, a multi-year Student Mental Health Innovation Fund, and Campus Wellness Hubs.',
    margin,
    y,
    contentW,
    4.3
  ) + 4;

  for (const step of data.pathwaySteps) {
    doc.setFillColor(...COLORS.white);
    doc.setDrawColor(...COLORS.hairline);
    doc.roundedRect(margin, y, contentW, 29, 2, 2, 'FD');
    doc.setFillColor(...COLORS.teal);
    doc.circle(margin + 8, y + 10, 4.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(250, 248, 244);
    doc.text(step.stepNumber, margin + 8, y + 11.2, { align: 'center' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(...COLORS.slateDeep);
    doc.text(step.title, margin + 16, y + 8);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(...COLORS.ink);
    writeWrapped(doc, `${step.studentView} (${step.campusAction})`, margin + 16, y + 13.5, contentW - 21, 3.8);
    y += 32;
  }

  y += 2;
  doc.setFillColor(...COLORS.slateDeep);
  doc.roundedRect(margin, y, contentW, 38, 2.5, 2.5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...COLORS.coral);
  doc.text('A PATHWAY IS A MAP — NOT A CLINICIAN', margin + 6, y + 8);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.6);
  doc.setTextColor(250, 248, 244);
  writeWrapped(
    doc,
    'What It Can Do: Clarify options, reduce dead-end navigation, connect campus & community supports via Wellness Hubs, and reveal wait-time bottlenecks. What It Cannot Promise: It cannot diagnose, guarantee appointments, replace 9-8-8 / Good2Talk, or create qualified clinicians overnight.',
    margin + 6,
    y + 15,
    contentW - 12,
    4.3
  );

  // PAGE 8: SHARED OWNERSHIP, 3-YEAR TEST & COMPROMISE
  doc.addPage();
  drawPageHeader(doc, '06 / Shared Ownership, Scorecard & Honest Compromise');
  y = 25;
  doc.setFont('times', 'bold');
  doc.setFontSize(19);
  doc.setTextColor(...COLORS.slateDeep);
  doc.text('A pathway needs more than one owner.', margin, y);
  y += 7;

  for (const role of data.stakeholders) {
    doc.setFillColor(...COLORS.white);
    doc.setDrawColor(...COLORS.hairline);
    doc.roundedRect(margin, y, contentW, 19, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(...COLORS.teal);
    doc.text(`${role.actor.toUpperCase()}  (${role.badgeRole})`, margin + 5, y + 6.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.9);
    doc.setTextColor(...COLORS.ink);
    writeWrapped(doc, role.responsibilities, margin + 5, y + 11.5, contentW - 10, 3.6);
    y += 21.5;
  }

  y += 3;
  doc.setFont('times', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(...COLORS.slateDeep);
  doc.text('A Three-Year Test, Not a Blank Cheque  ·  Shared Reporting Scorecard', margin, y);
  y += 6;

  const yrW = (contentW - 8) / 3;
  data.pilotRoadmap.forEach((yr, idx) => {
    const yx = margin + idx * (yrW + 4);
    doc.setFillColor(...COLORS.white);
    doc.setDrawColor(...COLORS.hairline);
    doc.roundedRect(yx, y, yrW, 34, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...COLORS.coral);
    doc.text(`${yr.year}: ${yr.phase}`, yx + 4, y + 7);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.7);
    doc.setTextColor(...COLORS.ink);
    writeWrapped(doc, `${yr.summary} ${yr.deliverables[0]}`, yx + 4, y + 12.5, yrW - 8, 3.6);
  });

  y += 40;
  doc.setFillColor(...COLORS.slateDeep);
  doc.roundedRect(margin, y, contentW, 30, 2.5, 2.5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...COLORS.coral);
  doc.text('THE FAIR ROGERIAN COMPROMISE', margin + 6, y + 8);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.7);
  doc.setTextColor(250, 248, 244);
  writeWrapped(
    doc,
    'Students should not need to become experts in the service system before asking for help. Institutions should not be asked to promise unlimited clinical capacity. The shared commitment is a clear route, meaningful referrals, transparent aggregate measures, and multi-year learning.',
    margin + 6,
    y + 14.5,
    contentW - 12,
    4.3
  );

  // PAGE 9: CALL TO ACTION, ENDORSEMENTS & GROUP COLOPHON
  doc.addPage();
  drawPageHeader(doc, '07 / Call to Action, Hypothetical Support & Group 2 Colophon');
  y = 25;
  doc.setFont('times', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(...COLORS.slateDeep);
  doc.text('A more connected campus is possible.', margin, y);
  y += 8;

  for (const c of data.commitments) {
    const isSelected = backedPledgeIds.includes(c.id);
    doc.setFillColor(...COLORS.white);
    const borderCol = isSelected ? COLORS.teal : COLORS.hairline;
    doc.setDrawColor(borderCol[0], borderCol[1], borderCol[2]);
    doc.roundedRect(margin, y, contentW, 21.5, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(...COLORS.teal);
    doc.text(`${c.dimension}  —  ${c.targetAudience}${isSelected ? '  [ENDORSED]' : ''}`, margin + 5, y + 6.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...COLORS.ink);
    writeWrapped(doc, `${c.specificAsk} (Boundary: ${c.realisticBoundary})`, margin + 5, y + 12, contentW - 10, 3.7);
    y += 24;
  }

  y += 4;
  doc.setFont('times', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(...COLORS.slateDeep);
  doc.text('Group 2 Collaborative Contract & Contributions (Sheridan College)', margin, y);
  y += 6;

  for (const member of data.team) {
    doc.setFillColor(...COLORS.white);
    doc.setDrawColor(...COLORS.hairline);
    doc.roundedRect(margin, y, contentW, 21.5, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(...COLORS.slateDeep);
    doc.text(`${member.name}  ·  ${member.role}`, margin + 5, y + 6.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.9);
    doc.setTextColor(...COLORS.ink);
    writeWrapped(doc, member.contribution, margin + 5, y + 12, contentW - 10, 3.6);
    y += 24;
  }

  y += 2;
  doc.setFillColor(...COLORS.slateDeep);
  doc.roundedRect(margin, y, contentW, 20, 2, 2, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(140, 209, 203);
  doc.text('CURRENT ONTARIO 24/7 STUDENT SUPPORT OPTIONS (FREE & CONFIDENTIAL)', margin + 5, y + 7);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(250, 248, 244);
  doc.text(
    'Good2Talk Ontario: Call 1-866-925-5454 · Text GOOD2TALKON to 686868 · good2talk.ca/ontario · Crisis: Call/Text 9-8-8',
    margin + 5,
    y + 14
  );

  // PAGES 10+: APA 7TH REFERENCES & VISUAL CITATIONS
  doc.addPage();
  drawPageHeader(doc, '08 / APA 7th Edition References & Visual Citations (Part 1)');
  y = 25;
  doc.setFont('times', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(...COLORS.slateDeep);
  doc.text('Research, Policy & Legal References (APA 7th)', margin, y);
  y += 6.5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.6);
  doc.setTextColor(...COLORS.muted);
  y = writeWrapped(
    doc,
    'Evaluated using the CRAAP framework across peer-reviewed studies, legislation, news dispatches, and advocacy reports.',
    margin,
    y,
    contentW,
    4
  ) + 4;

  let refPart = 1;
  for (const ref of data.references) {
    if (y > ph - 32) {
      refPart += 1;
      doc.addPage();
      drawPageHeader(doc, `08 / APA 7th Edition References & Visual Citations (Part ${refPart})`);
      y = 25;
    }
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.1);
    doc.setTextColor(...COLORS.ink);
    y = writeWrapped(doc, ref.citation, margin, y, contentW, 3.8);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.6);
    doc.setTextColor(...COLORS.teal);
    doc.textWithLink(ref.url, margin, y + 0.4, { url: ref.url });
    y += 6.2;
  }

  if (y > ph - 62) {
    refPart += 1;
    doc.addPage();
    drawPageHeader(doc, `08 / APA 7th Edition References & Visual Citations (Part ${refPart})`);
    y = 25;
  } else {
    y += 4;
  }

  doc.setFont('times', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(...COLORS.slateDeep);
  doc.text('Visual & Infographic Citations (APA 7th)', margin, y);
  y += 5.5;
  for (const fig of data.visualCitations) {
    if (y > ph - 24) {
      refPart += 1;
      doc.addPage();
      drawPageHeader(doc, `08 / Visual & Infographic Citations (Part ${refPart})`);
      y = 25;
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...COLORS.teal);
    doc.text(`${fig.figureNumber} · ${fig.title} [${fig.typeLabel}]`, margin, y);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(...COLORS.ink);
    y = writeWrapped(doc, fig.sourceCitation, margin, y + 4, contentW, 3.6) + 2;
  }

  stampFooters(doc);
  const blob = doc.output('blob');
  const blobUrl = URL.createObjectURL(blob);
  return { blobUrl, filename: data.filename };
}
