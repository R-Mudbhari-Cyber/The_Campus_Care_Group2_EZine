import { useState } from 'react';
import {
  BUILDING_BLOCKS,
  INSTITUTIONAL_PERSPECTIVES,
  RIGHTS_INFO_CARDS,
  STUDENT_PERSPECTIVES,
} from '../data/ezineContent';

const TOP_BORDER_BY_ACCENT: Record<'teal' | 'ochre' | 'coral' | 'slate', string> = {
  teal: 'border-t-[#2A7B76]',
  ochre: 'border-t-[#C29338]',
  coral: 'border-t-[#D96B57]',
  slate: 'border-t-[#132B38]',
};

const ROGERIAN_STAGES = [
  {
    step: 'Stage 01',
    title: 'Neutral Problem Framing',
    detail: 'Avoid blaming either “demanding students” or “uncaring campuses”; examine structural access barriers first.',
  },
  {
    step: 'Stage 02',
    title: 'Fair Validation of Both Sides',
    detail: 'Represent student distress and institutional staffing/funding constraints in their strongest, fairest terms.',
  },
  {
    step: 'Stage 03',
    title: 'Shared Ground & Values',
    detail: 'Both sides want earlier, better-matched help that keeps students enrolled without burning out campus clinics.',
  },
  {
    step: 'Stage 04',
    title: 'Mutual-Concession Compromise',
    detail: 'Students embrace stepped/community routing; institutions commit to plain-language entry and honest metrics.',
  },
];

type LensView = 'both' | 'student' | 'institution';

export function RogerianSection() {
  const [lensView, setLensView] = useState<LensView>('both');

  return (
    <section id="rogerian-lens" className="scroll-mt-16 py-16 lg:py-20 border-b border-[#DFD8CA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-xs font-mono tracking-wide text-[#526068]">
          <span>04 / The Rogerian Model, Rights &amp; Foundation</span>
          <span className="mx-2" aria-hidden="true">·</span>
          <span>Four-Stage Argumentation</span>
        </div>

        <div className="mt-3 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#132B38] max-w-2xl">
              Two perspectives. One shared interest.
            </h2>
            <p className="mt-3 text-base text-[#526068] max-w-2xl leading-relaxed">
              Rather than adversarial debate, Rogerian argument validates both sides’ real constraints first, then
              builds a mutually acceptable compromise around shared goals.
            </p>
          </div>

          <div
            className="inline-flex rounded-md bg-[#FAF8F4] p-1 border border-[#DFD8CA] self-start shrink-0"
            role="group"
            aria-label="Filter perspective view"
          >
            {[
              { id: 'both', label: 'Side by Side' },
              { id: 'student', label: 'Student View' },
              { id: 'institution', label: 'Institutional View' },
            ].map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setLensView(option.id as LensView)}
                className={`px-3.5 py-2 text-xs font-semibold rounded transition-colors whitespace-nowrap min-h-[38px] ${
                  lensView === option.id
                    ? 'bg-[#132B38] text-[#FAF8F4]'
                    : 'text-[#526068] hover:text-[#132B38]'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {ROGERIAN_STAGES.map((stage) => (
            <div key={stage.step} className="rounded-md border border-[#DFD8CA] bg-[#FAF8F4] p-4">
              <div className="text-xs font-mono text-[#D96B57]">{stage.step}</div>
              <div className="mt-1 font-semibold text-sm text-[#132B38]">{stage.title}</div>
              <p className="mt-1.5 text-xs text-[#526068] leading-relaxed">{stage.detail}</p>
            </div>
          ))}
        </div>

        <div
          className={`mt-8 grid gap-6 ${
            lensView === 'both' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1 max-w-3xl'
          }`}
        >
          {(lensView === 'both' || lensView === 'student') && (
            <div className="rounded-lg border border-[#E7CFC8] bg-[#FBF2EF] p-6 sm:p-7">
              <div className="text-xs font-mono tracking-wide text-[#B34B38]">
                The Student Perspective
              </div>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-[#132B38]">What students need</h3>
              <dl className="mt-6 space-y-5">
                {STUDENT_PERSPECTIVES.map((item, idx) => (
                  <div key={item.title} className="pt-4 border-t border-[#E7CFC8]/80 first:border-t-0 first:pt-0">
                    <dt className="font-semibold text-sm text-[#132B38]">
                      <span className="font-mono text-xs text-[#C25440] mr-2 tabular-nums">0{idx + 1}</span>
                      {item.title}
                    </dt>
                    <dd className="mt-1 text-sm text-[#3F4A50] leading-relaxed">{item.description}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {(lensView === 'both' || lensView === 'institution') && (
            <div className="rounded-lg border border-[#C6DFDC] bg-[#EEF6F5] p-6 sm:p-7">
              <div className="text-xs font-mono tracking-wide text-[#1F635F]">
                The Institutional Perspective
              </div>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-[#132B38]">What institutions must manage</h3>
              <dl className="mt-6 space-y-5">
                {INSTITUTIONAL_PERSPECTIVES.map((item, idx) => (
                  <div key={item.title} className="pt-4 border-t border-[#C6DFDC]/80 first:border-t-0 first:pt-0">
                    <dt className="font-semibold text-sm text-[#132B38]">
                      <span className="font-mono text-xs text-[#1F635F] mr-2 tabular-nums">0{idx + 1}</span>
                      {item.title}
                    </dt>
                    <dd className="mt-1 text-sm text-[#3F4A50] leading-relaxed">{item.description}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>

        <div className="mt-6 rounded-lg bg-[#132B38] text-[#FAF8F4] p-6 sm:p-8">
          <div className="text-xs font-mono tracking-wide text-[#D96B57]">
            The Rogerian Overlap · Common Ground &amp; Mutual Concessions
          </div>
          <p className="mt-3 font-serif text-lg sm:text-xl leading-relaxed text-[#FAF8F4] max-w-4xl">
            Students and institutions both benefit when students find suitable help earlier, understand their options,
            stay connected to education, and avoid bouncing between services without a clear next step.
          </p>
          <div className="mt-5 pt-5 border-t border-[#FAF8F4]/15 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="rounded bg-[#0E212B] p-4 border border-[#FAF8F4]/10">
              <div className="text-xs font-mono text-[#F2B5AA]">Student Concession</div>
              <p className="mt-1 text-[#E3DDD1] leading-relaxed">
                Accepts stepped care (self-guided, peer, and vetted community options) matched to need rather than
                expecting immediate 1-on-1 clinical therapy for every concern.
              </p>
            </div>
            <div className="rounded bg-[#0E212B] p-4 border border-[#FAF8F4]/10">
              <div className="text-xs font-mono text-[#8CD1CB]">Institutional Concession</div>
              <p className="mt-1 text-[#E3DDD1] leading-relaxed">
                Commits to one plain-language entry page, standardized wait-time definitions, and tracking whether
                referrals actually complete—not just counting clicks.
              </p>
            </div>
          </div>
          <p className="mt-4 text-xs text-[#9EB2BC]">
            Note: Perspectives are synthesized from barrier research (CASA &amp; MHCC, 2022; Chatoor et al., 2023/2024),
            not presented as verbatim quotations.
          </p>
        </div>

        <div className="mt-14">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-[#DFD8CA]">
            <h3 className="font-serif text-2xl font-semibold text-[#132B38]">
              Ontario already has building blocks — the gap is coordination
            </h3>
            <span className="text-xs font-mono text-[#526068]">Provincial &amp; Federal Landscape</span>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {BUILDING_BLOCKS.map((block) => (
              <article
                key={block.id}
                className={`rounded-lg border border-[#DFD8CA] border-t-4 ${TOP_BORDER_BY_ACCENT[block.accent]} bg-[#FAF8F4] p-6 flex flex-col justify-between`}
              >
                <div>
                  <div className="text-xs font-mono tracking-wide text-[#526068]">{block.kicker}</div>
                  <h4 className="mt-2 font-serif text-xl font-semibold text-[#132B38]">{block.title}</h4>
                  <p className="mt-2.5 text-sm text-[#1A252B] leading-relaxed">{block.description}</p>
                </div>
                <p className="mt-4 pt-3 border-t border-[#DFD8CA] text-xs font-mono text-[#526068]">
                  {block.sourceRef}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-14">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-[#DFD8CA]">
            <h3 className="font-serif text-2xl font-semibold text-[#132B38]">
              Information Brief: Know Your Campus Rights &amp; Care Tiers
            </h3>
            <span className="text-xs font-mono text-[#526068]">Practical Student Reference</span>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {RIGHTS_INFO_CARDS.map((card) => (
              <article
                key={card.id}
                className="rounded-lg border border-[#DFD8CA] bg-[#FFFFFF] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono tracking-wide text-[#216662]">{card.kicker}</div>
                  <h4 className="mt-2 font-serif text-lg font-semibold text-[#132B38]">{card.title}</h4>
                  <p className="mt-2.5 text-sm text-[#1A252B] leading-relaxed">{card.summary}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#DFD8CA] space-y-1.5">
                  <p className="text-xs text-[#526068] leading-relaxed">{card.practicalTakeaway}</p>
                  <p className="text-[11px] font-mono text-[#526068]">Source: {card.citation}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
