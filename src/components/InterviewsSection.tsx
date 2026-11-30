import { useState } from 'react';
import { STAKEHOLDER_INTERVIEWS } from '../data/ezineContent';

type InterviewFilter = 'both' | 'student-interview' | 'clinician-interview';

export function InterviewsSection() {
  const [viewMode, setViewMode] = useState<InterviewFilter>('both');

  const visibleInterviews =
    viewMode === 'both'
      ? STAKEHOLDER_INTERVIEWS
      : STAKEHOLDER_INTERVIEWS.filter((item) => item.id === viewMode);

  return (
    <section id="interviews" className="scroll-mt-16 py-16 lg:py-20 border-b border-[#DFD8CA] bg-[#F6F3EC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-xs font-mono tracking-wide text-[#526068]">
          <span>03 / Voices Across the Desk</span>
          <span className="mx-2" aria-hidden="true">·</span>
          <span>Composite Stakeholder Q&amp;A Interviews</span>
        </div>

        <div className="mt-3 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#132B38] max-w-2xl">
              Two sides of the same intake counter.
            </h2>
            <p className="mt-3 text-base text-[#526068] max-w-2xl leading-relaxed">
              To understand why well-intended policies still feel frustrating in practice, these composite Q&amp;As pair a
              working commuter student perspective with an Ontario campus wellness coordinator—each grounded in published
              provincial evidence.
            </p>
          </div>

          <div
            className="inline-flex rounded-md bg-[#FAF8F4] p-1 border border-[#DFD8CA] self-start shrink-0"
            role="group"
            aria-label="Filter interview voices"
          >
            {[
              { id: 'both', label: 'Both Voices' },
              { id: 'student-interview', label: 'Student Voice' },
              { id: 'clinician-interview', label: 'Campus Coordinator' },
            ].map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setViewMode(option.id as InterviewFilter)}
                className={`px-3.5 py-2 text-xs font-semibold rounded transition-colors whitespace-nowrap min-h-[38px] ${
                  viewMode === option.id
                    ? 'bg-[#132B38] text-[#FAF8F4]'
                    : 'text-[#526068] hover:text-[#132B38]'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`mt-10 grid gap-8 ${
            viewMode === 'both' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1 max-w-3xl'
          }`}
        >
          {visibleInterviews.map((interview) => {
            const isCoral = interview.accent === 'coral';
            return (
              <article
                key={interview.id}
                className={`rounded-lg border border-[#DFD8CA] border-t-4 ${
                  isCoral ? 'border-t-[#D96B57] bg-[#FFFFFF]' : 'border-t-[#2A7B76] bg-[#FFFFFF]'
                } p-6 sm:p-8 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#526068]">
                    <span className={isCoral ? 'text-[#B34B38]' : 'text-[#1F635F]'}>
                      {interview.personaRole}
                    </span>
                    <span>Composite Q&amp;A</span>
                  </div>

                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[#132B38]">
                    {interview.compositeName}
                  </h3>
                  <p className="mt-1 text-xs font-mono text-[#526068]">{interview.setting}</p>

                  <blockquote className="mt-5 py-4 border-y border-[#DFD8CA] font-serif italic text-lg sm:text-xl text-[#132B38] leading-relaxed">
                    {interview.headline}
                  </blockquote>

                  <div className="mt-6 space-y-6">
                    {interview.qa.map((item, idx) => (
                      <div key={item.question} className="space-y-2">
                        <p className="text-sm font-semibold text-[#132B38]">
                          <span className={`font-mono text-xs mr-2 ${isCoral ? 'text-[#D96B57]' : 'text-[#2A7B76]'}`}>
                            Q{idx + 1}
                          </span>
                          {item.question}
                        </p>
                        <p className="text-sm text-[#1A252B] leading-[1.72]">{item.answer}</p>
                        <p className="text-xs font-mono text-[#526068]">{item.evidenceCitation}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-[#DFD8CA] space-y-2">
                  <div className="rounded-md bg-[#F6F3EC] p-4 border border-[#DFD8CA]">
                    <div className="text-xs font-mono text-[#132B38]">Rogerian Overlap Identified</div>
                    <p className="mt-1 text-sm text-[#1A252B] leading-relaxed">
                      {interview.sharedGroundTakeaway}
                    </p>
                  </div>
                  <p className="text-[11px] text-[#526068] leading-snug">{interview.disclosureNote}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
