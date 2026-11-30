import { useState } from 'react';
import {
  AFFORDABILITY_STATS,
  BARRIERS_DATA,
  NEWS_DISPATCH,
  STUDY_COMPARISONS,
  WICKED_SYSTEM_NODES,
  WICKED_TRAITS,
} from '../data/ezineContent';

const ACCENT_BG: Record<'coral' | 'teal' | 'ochre' | 'slate', string> = {
  coral: 'bg-[#D96B57]',
  teal: 'bg-[#2A7B76]',
  ochre: 'bg-[#C29338]',
  slate: 'bg-[#132B38]',
};

const ACCENT_TOP_BORDER: Record<'coral' | 'teal' | 'ochre' | 'slate', string> = {
  coral: 'border-t-[#D96B57]',
  teal: 'border-t-[#2A7B76]',
  ochre: 'border-t-[#C29338]',
  slate: 'border-t-[#132B38]',
};

const ACCENT_TEXT: Record<'coral' | 'teal' | 'ochre' | 'slate', string> = {
  coral: 'text-[#C25440]',
  teal: 'text-[#216662]',
  ochre: 'text-[#9A7120]',
  slate: 'text-[#132B38]',
};

interface EvidenceSectionProps {
  sectionMode?: 'evidence' | 'wicked-problem' | 'both';
}

export function EvidenceSection({ sectionMode = 'both' }: EvidenceSectionProps) {
  const [selectedBarrierId, setSelectedBarrierId] = useState<string>(BARRIERS_DATA[0].id);
  const [activeStudyId, setActiveStudyId] = useState<'linden' | 'wiens'>('linden');
  const [selectedNodeId, setSelectedNodeId] = useState<string>(WICKED_SYSTEM_NODES[0].id);
  const [selectedTraitId, setSelectedTraitId] = useState<string>(WICKED_TRAITS[0].id);

  const activeBarrier = BARRIERS_DATA.find((b) => b.id === selectedBarrierId) ?? BARRIERS_DATA[0];
  const activeStudy = STUDY_COMPARISONS.find((s) => s.id === activeStudyId) ?? STUDY_COMPARISONS[0];
  const activeNode = WICKED_SYSTEM_NODES.find((n) => n.id === selectedNodeId) ?? WICKED_SYSTEM_NODES[0];
  const activeTrait = WICKED_TRAITS.find((t) => t.id === selectedTraitId) ?? WICKED_TRAITS[0];

  const showEvidence = sectionMode === 'both' || sectionMode === 'evidence';
  const showWicked = sectionMode === 'both' || sectionMode === 'wicked-problem';

  return (
    <>
      {showEvidence && (
      <section id="evidence" className="scroll-mt-16 py-16 lg:py-20 border-b border-[#DFD8CA]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-mono tracking-wide text-[#526068]">
            <span>01 / The Evidence &amp; Wider Context</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>Ontario &amp; National Surveys</span>
          </div>

          <div className="mt-3 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#132B38] max-w-2xl">
                The barriers are not abstract.
              </h2>
              <p className="mt-3 text-base text-[#526068] max-w-2xl leading-relaxed">
                An Ontario cross-sectional study (Moghimi et al., 2023; <span className="font-mono tabular-nums">n = 448</span>)
                asked post-secondary students what blocked mental health care. Click any barrier bar below to inspect what
                it means for pathway design.
              </p>
            </div>
            <div className="rounded-md bg-[#132B38] text-[#FAF8F4] px-5 py-3.5 shrink-0">
              <span className="font-mono text-2xl font-semibold tabular-nums">448</span>
              <span className="ml-3 text-xs text-[#CBD5D9]">Ontario survey respondents · non-exclusive categories</span>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 rounded-lg border border-[#DFD8CA] bg-[#FAF8F4] p-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#DFD8CA]">
                <h3 className="font-serif text-lg font-semibold text-[#132B38]">
                  Reported Barriers to Mental Health Care
                </h3>
                <span className="text-xs font-mono text-[#526068]">Select a bar</span>
              </div>

              <div className="mt-5 space-y-3" role="listbox" aria-label="Reported barriers to care">
                {BARRIERS_DATA.map((barrier) => {
                  const isSelected = barrier.id === activeBarrier.id;
                  return (
                    <button
                      key={barrier.id}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => setSelectedBarrierId(barrier.id)}
                      className={`w-full text-left p-3 rounded-md border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A7B76] ${
                        isSelected
                          ? 'bg-[#FFFFFF] border-[#132B38]'
                          : 'bg-transparent border-transparent hover:bg-[#F6F3EC] hover:border-[#DFD8CA]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4 text-sm">
                        <span className="font-medium text-[#1A252B]">{barrier.label}</span>
                        <span className="font-mono font-semibold text-[#132B38] tabular-nums">
                          {barrier.percentage.toFixed(1)}%
                        </span>
                      </div>
                      <div className="mt-2 h-2.5 w-full rounded-full bg-[#E8E2D5] overflow-hidden">
                        <div
                          className={`h-full rounded-full ${ACCENT_BG[barrier.accent]}`}
                          style={{ width: `${barrier.percentage}%` }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              <p className="mt-5 pt-4 border-t border-[#DFD8CA] text-xs text-[#526068] leading-relaxed">
                <strong className="text-[#132B38]">Fig. 02 · Barriers to Care (n = 448):</strong> Visualized by Group 2
                (2026) from Moghimi et al. (2023), <em>BMC Public Health</em>, 23, Article 655. Provincial sample
                evidence rather than a census of every Ontario student.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-lg bg-[#132B38] text-[#FAF8F4] p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-xs font-mono tracking-wide text-[#D96B57]">
                    Selected Barrier Analysis
                  </span>
                  <span className="font-mono text-2xl font-semibold tabular-nums text-[#FAF8F4]">
                    {activeBarrier.percentage.toFixed(1)}%
                  </span>
                </div>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#FAF8F4]">{activeBarrier.label}</h3>
                <p className="mt-3 text-sm text-[#CBD5D9] leading-relaxed">{activeBarrier.evidenceNote}</p>
                <div className="mt-5 pt-4 border-t border-[#FAF8F4]/15">
                  <p className="text-xs font-mono tracking-wide text-[#8CD1CB]">
                    How the Pathway Responds
                  </p>
                  <p className="mt-1.5 text-sm text-[#FAF8F4] leading-relaxed">{activeBarrier.pathwayResponse}</p>
                </div>
              </div>

              <div className="rounded-lg border border-[#DFD8CA] bg-[#FAF8F4] p-6">
                <h3 className="font-serif text-lg font-semibold text-[#132B38]">
                  A mental health response cannot ignore rent.
                </h3>
                <p className="mt-2 text-sm text-[#526068] leading-relaxed">
                  In CASA’s 2024 national survey (CASA, 2025), basic living costs directly shaped student stability, and
                  two-thirds worked during the school year. HEQCO adds that food-insecure students show{' '}
                  <span className="font-semibold text-[#132B38] font-mono tabular-nums">67%</span> psychological distress
                  versus <span className="font-semibold text-[#132B38] font-mono tabular-nums">37%</span> among food-secure peers.
                </p>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  {AFFORDABILITY_STATS.map((stat) => (
                    <div
                      key={stat.id}
                      className={`rounded-md border border-[#DFD8CA] border-t-4 ${ACCENT_TOP_BORDER[stat.accent]} bg-[#FFFFFF] p-4`}
                    >
                      <div className={`font-serif text-3xl font-semibold tabular-nums ${ACCENT_TEXT[stat.accent]}`}>
                        {stat.percentage}%
                      </div>
                      <div className="mt-1 text-sm font-semibold text-[#1A252B]">{stat.headline}</div>
                      <div className="mt-0.5 text-xs text-[#526068]">{stat.context}</div>
                    </div>
                  ))}
                </div>

                <p className="mt-4 pt-3 border-t border-[#DFD8CA] text-xs text-[#526068] leading-relaxed">
                  <strong className="text-[#132B38]">Fig. 03 · Affordability Strain Indicators:</strong> Adapted by
                  Group 2 (2026) from Canadian Alliance of Student Associations (2025) and Chatoor et al. (2023).
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {showWicked && (
      <section id="wicked-problem" className="scroll-mt-16 py-16 lg:py-20 border-b border-[#DFD8CA] bg-[#FAF8F4]/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-mono tracking-wide text-[#526068]">
            <span>02 / Policy News Dispatch &amp; Wicked Systems</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>Rittel &amp; Webber (1973)</span>
          </div>

          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#132B38] max-w-3xl">
            Different studies, competing budgets — one wicked system.
          </h2>
          <p className="mt-3 text-base text-[#526068] max-w-3xl leading-relaxed">
            Before choosing a response, readers need both the latest Ontario policy dispatches and a disciplined reading
            of why major Canadian studies ask different questions.
          </p>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {NEWS_DISPATCH.map((item) => (
              <article
                key={item.id}
                className="rounded-lg border border-[#DFD8CA] border-t-4 border-t-[#D96B57] bg-[#FFFFFF] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#526068]">
                    <span className="text-[#B34B38]">{item.dateLabel}</span>
                    <span>{item.jurisdiction}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-[#132B38] leading-snug">
                    {item.headline}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-[#1A252B] leading-relaxed">{item.deck}</p>
                  <p className="mt-3 text-sm text-[#526068] leading-relaxed">{item.body}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#DFD8CA] space-y-1.5">
                  <p className="text-xs text-[#132B38] leading-relaxed">
                    <strong>Policy Trade-Off:</strong> {item.policyTension}
                  </p>
                  <p className="text-[11px] font-mono text-[#526068]">Sources: {item.citation}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-lg border border-[#DFD8CA] bg-[#FFFFFF] p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#DFD8CA]">
              <div>
                <h3 className="font-serif text-xl font-semibold text-[#132B38]">
                  Comparative Study Explorer
                </h3>
                <p className="text-sm text-[#526068]">
                  These findings do not cancel each other out — they measure different questions.
                </p>
              </div>
              <div className="inline-flex rounded-md bg-[#F6F3EC] p-1 border border-[#DFD8CA] self-start">
                <button
                  type="button"
                  onClick={() => setActiveStudyId('linden')}
                  className={`px-3.5 py-2 text-xs font-semibold rounded transition-colors whitespace-nowrap min-h-[38px] ${
                    activeStudyId === 'linden'
                      ? 'bg-[#132B38] text-[#FAF8F4]'
                      : 'text-[#526068] hover:text-[#132B38]'
                  }`}
                >
                  Linden et al. (2021)
                </button>
                <button
                  type="button"
                  onClick={() => setActiveStudyId('wiens')}
                  className={`px-3.5 py-2 text-xs font-semibold rounded transition-colors whitespace-nowrap min-h-[38px] ${
                    activeStudyId === 'wiens'
                      ? 'bg-[#132B38] text-[#FAF8F4]'
                      : 'text-[#526068] hover:text-[#132B38]'
                  }`}
                >
                  Wiens et al. (2020)
                </button>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 space-y-4">
                <div className="text-xs font-mono tracking-wide text-[#526068]">
                  {activeStudy.authors} · {activeStudy.year}
                </div>
                <p className="text-sm font-semibold text-[#132B38]">
                  Question asked: <span className="font-normal text-[#1A252B]">{activeStudy.questionAsked}</span>
                </p>
                <p className="text-sm leading-relaxed text-[#1A252B]">{activeStudy.keyFinding}</p>
                <p className="text-xs text-[#526068] border-t border-[#DFD8CA] pt-3">
                  <strong className="text-[#132B38]">Dataset &amp; Caveat:</strong> {activeStudy.dataset} — {activeStudy.caveat}
                </p>
              </div>

              <div className="lg:col-span-5 rounded-md bg-[#F6F3EC] border border-[#DFD8CA] p-5">
                <p className="text-xs font-mono tracking-wide text-[#526068]">
                  Key Figures ({activeStudy.timeframe})
                </p>
                <div className="mt-4 space-y-3">
                  {activeStudy.historicalStats?.map((stat) => (
                    <div key={stat.label} className="flex items-baseline justify-between gap-4 border-b border-[#DFD8CA]/70 pb-2 last:border-b-0 last:pb-0">
                      <span className="text-sm text-[#1A252B]">{stat.label}</span>
                      <span className="font-mono font-semibold text-base text-[#132B38] tabular-nums">{stat.value}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-3 border-t border-[#DFD8CA] text-xs text-[#526068]">
                  <strong className="text-[#132B38]">Synthesis:</strong> The case for action is not that every student
                  is worse off than every non-student; it is that students report real distress and access barriers that
                  institutions can reduce.
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 rounded-lg border border-[#DFD8CA] bg-[#FFFFFF] p-6">
              <h3 className="font-serif text-xl font-semibold text-[#132B38]">
                One Student, Four Connected Systems
              </h3>
              <p className="mt-1 text-sm text-[#526068]">
                Click any pressure quadrant surrounding student well-being to see how off-campus systems land on campus.
              </p>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {WICKED_SYSTEM_NODES.map((node) => {
                  const isSelected = node.id === activeNode.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedNodeId(node.id)}
                      className={`text-left p-4 rounded-md border border-t-4 ${ACCENT_TOP_BORDER[node.accent]} transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A7B76] ${
                        isSelected
                          ? 'bg-[#132B38] text-[#FAF8F4] border-[#132B38]'
                          : 'bg-[#FAF8F4] text-[#1A252B] border-[#DFD8CA] hover:bg-[#F6F3EC]'
                      }`}
                    >
                      <div className="font-semibold text-sm">{node.title}</div>
                      <ul className={`mt-2 space-y-1 text-xs ${isSelected ? 'text-[#CBD5D9]' : 'text-[#526068]'}`}>
                        {node.factors.map((f) => (
                          <li key={f}>· {f}</li>
                        ))}
                      </ul>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-md bg-[#F6F3EC] border border-[#DFD8CA] p-4">
                <div className="text-xs font-mono tracking-wide text-[#526068]">
                  System Impact · {activeNode.title}
                </div>
                <p className="mt-1 text-sm text-[#1A252B] leading-relaxed">{activeNode.impact}</p>
              </div>
              <p className="mt-4 text-xs text-[#526068] leading-relaxed">
                <strong className="text-[#132B38]">Fig. 04 · Wicked System Matrix:</strong> Adapted by Group 2 (2026)
                from Rittel &amp; Webber (1973), Chatoor et al. (2023), and CASA (2025).
              </p>
            </div>

            <div className="lg:col-span-6 rounded-lg border border-[#DFD8CA] bg-[#FFFFFF] p-6">
              <h3 className="font-serif text-xl font-semibold text-[#132B38]">
                Five Reasons This Is a Wicked Problem
              </h3>
              <p className="mt-1 text-sm text-[#526068]">
                Select any criterion from Rittel &amp; Webber (1973) to view the Ontario evidence and policy trade-offs.
              </p>

              <div className="mt-5 space-y-2">
                {WICKED_TRAITS.map((trait) => {
                  const isOpen = trait.id === activeTrait.id;
                  return (
                    <div key={trait.id} className="rounded-md border border-[#DFD8CA] overflow-hidden">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setSelectedTraitId(trait.id)}
                        className={`w-full px-4 py-3 flex items-center justify-between gap-4 text-left transition-colors min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A7B76] ${
                          isOpen ? 'bg-[#132B38] text-[#FAF8F4]' : 'bg-[#FAF8F4] text-[#1A252B] hover:bg-[#F6F3EC]'
                        }`}
                      >
                        <span className="flex items-baseline gap-3">
                          <span className={`font-mono text-xs tabular-nums ${isOpen ? 'text-[#D96B57]' : 'text-[#526068]'}`}>
                            {trait.index}
                          </span>
                          <span className="text-sm font-semibold">{trait.title}</span>
                        </span>
                        <span className="text-xs font-mono shrink-0">{isOpen ? 'Open' : 'Inspect'}</span>
                      </button>

                      {isOpen && (
                        <div className="p-4 bg-[#FFFFFF] space-y-2 border-t border-[#DFD8CA]">
                          <p className="text-sm font-medium text-[#132B38]">{trait.summary}</p>
                          <p className="text-sm text-[#526068] leading-relaxed">{trait.evidenceDetail}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
      )}
    </>
  );
}
