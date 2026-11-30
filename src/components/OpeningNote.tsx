import { ISSUE_CHAPTERS, TEAM_MEMBERS } from '../data/ezineContent';

interface OpeningNoteProps {
  onNavigate: (id: string) => void;
}

export function OpeningNote({ onNavigate }: OpeningNoteProps) {
  return (
    <section id="opening" className="scroll-mt-16 py-16 lg:py-20 border-b border-[#DFD8CA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-xs font-mono tracking-wide text-[#526068]">
          <span>00 / Opening Note &amp; Table of Contents</span>
          <span className="mx-2" aria-hidden="true">·</span>
          <span>Contributors &amp; Rhetorical Frame</span>
        </div>

        <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#132B38] leading-tight max-w-3xl">
          The problem is not only finding the door.
        </h2>
        <p className="mt-3 text-lg text-[#526068] max-w-2xl leading-relaxed">
          It is getting through it — and reaching the right support without being passed from one place to another.
        </p>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-5 text-base leading-[1.78] text-[#1A252B] max-w-prose">
            <p className="first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:text-[#132B38] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
              Student mental health is often discussed as a single, uniform crisis. Our collaborative research at Sheridan
              College points to two connected questions: what students are carrying into the classroom, and whether the
              support around them is reachable when it is needed (Canadian Alliance of Student Associations [CASA], 2024;
              CASA &amp; Mental Health Commission of Canada [MHCC], 2022).
            </p>
            <p>
              Students across Ontario balance classes, paid employment, family and childcare duties, rent spikes, food
              insecurity, disability accommodation needs, language barriers, and uncertainty about where to begin (CASA,
              2025; Moghimi et al., 2023). A college or university may list services online, yet a static list of links
              is not the same as a completed connection to help.
            </p>
            <p>
              Our Rogerian position is deliberately practical: make the campus front door clear, link existing campus
              and community supports through warm referrals, and measure whether students actually reach a suitable next
              step (Chatoor et al., 2023; Government of Ontario, 2024a). We do not claim that one navigation pathway can
              eliminate mental illness or conjure new clinical staffing overnight.
            </p>

            <div className="mt-6 rounded-lg bg-[#132B38] text-[#FAF8F4] p-6">
              <p className="text-xs font-mono tracking-wide text-[#D96B57]">
                The Central Claim
              </p>
              <p className="mt-2 font-serif text-lg sm:text-xl leading-relaxed text-[#FAF8F4]">
                Students and institutions share an interest in early, appropriate support. The challenge is to improve
                access while acknowledging real limits in staffing, funding, and service capacity.
              </p>
            </div>

            <div className="rounded-lg border border-[#DFD8CA] bg-[#FFFFFF] p-6 space-y-4">
              <div className="text-xs font-mono tracking-wide text-[#216662]">
                Purpose, Audience &amp; Course Concepts Synthesis
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm leading-relaxed">
                <div>
                  <div className="font-semibold text-[#132B38]">Purpose &amp; Audience</div>
                  <p className="mt-1 text-xs text-[#526068]">
                    Written for a general post-secondary audience to inform, persuade via shared ground, and invite
                    hypothetical emotional, institutional, political, and financial support.
                  </p>
                </div>
                <div>
                  <div className="font-semibold text-[#132B38]">Rhetorical Appeals</div>
                  <p className="mt-1 text-xs text-[#526068]">
                    Pairs <strong>Ethos</strong> (peer-reviewed &amp; Bill 166 authority) and <strong>Logos</strong>{' '}
                    (comparative NCHA II vs. CCHS data) with grounded <strong>Pathos</strong> (student rent &amp; meal strain).
                  </p>
                </div>
                <div>
                  <div className="font-semibold text-[#132B38]">Theoretical Models</div>
                  <p className="mt-1 text-xs text-[#526068]">
                    Applies <strong>Rogerian Argument</strong> (fair representation + mutual concessions) alongside{' '}
                    <strong>Rittel &amp; Webber (1973)</strong> Wicked Problems theory.
                  </p>
                </div>
                <div>
                  <div className="font-semibold text-[#132B38]">Evidence &amp; CRAAP Discipline</div>
                  <p className="mt-1 text-xs text-[#526068]">
                    Synthesizes primary legislation and surveys with secondary studies while explicitly separating
                    advocacy reports from provincial census estimates.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="rounded-lg border border-[#DFD8CA] bg-[#FAF8F4] p-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#DFD8CA]">
                <h3 className="font-serif text-xl font-semibold text-[#132B38]">Table of Contents</h3>
                <span className="text-xs font-mono text-[#526068]">10 Spreads</span>
              </div>

              <ol className="mt-4 divide-y divide-[#DFD8CA]/70">
                {ISSUE_CHAPTERS.map((chapter) => (
                  <li key={chapter.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate(chapter.id)}
                      className="w-full py-2.5 flex items-baseline justify-between gap-3 text-left group hover:bg-[#F6F3EC] px-2 -mx-2 rounded transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A7B76]"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="text-xs font-mono text-[#D96B57] tabular-nums">{chapter.number}</span>
                        <span>
                          <span className="block text-sm font-medium text-[#1A252B] group-hover:text-[#132B38] group-hover:underline underline-offset-4">
                            {chapter.title}
                          </span>
                          <span className="block text-[11px] font-mono text-[#526068]">{chapter.genre}</span>
                        </span>
                      </span>
                      <span className="text-xs font-mono text-[#526068] shrink-0">Read</span>
                    </button>
                  </li>
                ))}
              </ol>

              <p className="mt-5 pt-4 border-t border-[#DFD8CA] text-xs text-[#526068] leading-relaxed">
                Scope note: Focuses on publicly assisted Ontario colleges and universities using research from 2019–2026
                (with foundational theory from Rittel &amp; Webber, 1973), excluding K–12 schools, private career colleges,
                and clinical treatment protocols.
              </p>
            </div>

            <div className="rounded-lg border border-[#DFD8CA] bg-[#FFFFFF] p-6">
              <div className="flex items-center justify-between pb-3 border-b border-[#DFD8CA]">
                <h3 className="font-serif text-lg font-semibold text-[#132B38]">Issue Contributors</h3>
                <span className="text-xs font-mono text-[#526068]">Group 2 · Sheridan</span>
              </div>
              <ul className="mt-4 divide-y divide-[#DFD8CA]/70 text-xs">
                {TEAM_MEMBERS.map((member) => (
                  <li key={member.name} className="py-2.5 first:pt-0 last:pb-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-semibold text-sm text-[#132B38]">{member.name}</span>
                      <span className="font-mono text-[#216662]">{member.role}</span>
                    </div>
                    <p className="mt-1 text-[#526068] leading-relaxed">{member.contribution}</p>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
