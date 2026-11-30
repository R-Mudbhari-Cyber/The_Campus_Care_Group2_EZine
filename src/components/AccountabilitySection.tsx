import { useState } from 'react';
import {
  PILOT_ROADMAP,
  RISK_MITIGATIONS,
  SCORECARD_METRICS,
  STAKEHOLDER_ROLES,
  type StakeholderRole,
} from '../data/ezineContent';
import { filterStakeholders } from '../utils/ezineLogic';

const ROLE_FILTERS: Array<'All' | StakeholderRole['badgeRole']> = [
  'All',
  'Deliver',
  'Enable',
  'Support',
  'Connect',
  'Co-Design',
];

const BORDER_ACCENT: Record<'teal' | 'coral' | 'ochre' | 'slate', string> = {
  teal: 'border-t-[#2A7B76]',
  coral: 'border-t-[#D96B57]',
  ochre: 'border-t-[#C29338]',
  slate: 'border-t-[#132B38]',
};

export function AccountabilitySection() {
  const [roleFilter, setRoleFilter] = useState<'All' | StakeholderRole['badgeRole']>('All');
  const visibleStakeholders = filterStakeholders(STAKEHOLDER_ROLES, roleFilter);

  return (
    <section id="accountability" className="scroll-mt-16 py-16 lg:py-20 border-b border-[#DFD8CA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-xs font-mono tracking-wide text-[#526068]">
          <span>06 / Shared Ownership &amp; Three-Year Test</span>
          <span className="mx-2" aria-hidden="true">·</span>
          <span>Accountability Without Illusion</span>
        </div>

        <div className="mt-3 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#132B38] max-w-2xl">
              A pathway needs more than one owner.
            </h2>
            <p className="mt-3 text-base text-[#526068] max-w-2xl leading-relaxed">
              The student-facing front door belongs on campus, but sustainable capacity, common definitions, and
              off-campus housing and aid bridges require coordinated responsibility across four levels of government
              and students themselves.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 bg-[#FAF8F4] p-1 rounded-md border border-[#DFD8CA] self-start" role="group" aria-label="Filter owners by role">
            {ROLE_FILTERS.map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => setRoleFilter(role)}
                className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap min-h-[36px] ${
                  roleFilter === role
                    ? 'bg-[#132B38] text-[#FAF8F4]'
                    : 'text-[#526068] hover:text-[#132B38]'
                }`}
              >
                {role}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 space-y-4">
          {visibleStakeholders.map((item) => (
            <div
              key={item.id}
              className={`rounded-lg border border-[#DFD8CA] border-t-4 ${BORDER_ACCENT[item.accent]} bg-[#FAF8F4] p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start`}
            >
              <div className="lg:col-span-4">
                <span className="text-xs font-mono tracking-wide text-[#216662]">
                  Role · {item.badgeRole}
                </span>
                <h3 className="mt-1 font-serif text-xl font-semibold text-[#132B38]">{item.actor}</h3>
              </div>
              <div className="lg:col-span-5">
                <p className="text-sm text-[#1A252B] leading-relaxed">{item.responsibilities}</p>
              </div>
              <div className="lg:col-span-3 lg:border-l lg:border-[#DFD8CA] lg:pl-4">
                <span className="text-xs font-mono tracking-wide text-[#526068]">Evidence Anchor</span>
                <p className="mt-1 text-xs text-[#526068] leading-relaxed">{item.evidenceAnchor}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-12 border-t border-[#DFD8CA]">
          <div className="text-xs font-mono tracking-wide text-[#526068]">
            Measure What Matters · Innovation Fund Design
          </div>
          <h3 className="mt-2 font-serif text-3xl font-semibold text-[#132B38]">
            A three-year test, not a blank cheque.
          </h3>
          <p className="mt-2 text-base text-[#526068] max-w-2xl leading-relaxed">
            Because one-time grants cannot sustain permanent care and page views do not prove better mental health,
            the Pathway is structured as a phased three-year pilot with independent evaluation.
          </p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {PILOT_ROADMAP.map((stage) => (
              <div
                key={stage.year}
                className={`rounded-lg border border-[#DFD8CA] border-t-4 ${BORDER_ACCENT[stage.accent]} bg-[#FFFFFF] p-6 flex flex-col justify-between`}
              >
                <div>
                  <div className="text-xs font-mono tracking-wide text-[#526068]">{stage.year}</div>
                  <h4 className="mt-1.5 font-serif text-xl font-semibold text-[#132B38]">{stage.phase}</h4>
                  <p className="mt-2 text-sm font-medium text-[#1A252B]">{stage.summary}</p>
                  <ul className="mt-4 space-y-2 text-sm text-[#526068] leading-relaxed">
                    {stage.deliverables.map((del) => (
                      <li key={del}>· {del}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-[#DFD8CA]">
              <h4 className="font-serif text-xl font-semibold text-[#132B38]">
                A Shared Provincial Reporting Scorecard
              </h4>
              <span className="text-xs font-mono text-[#526068]">Aggregate-only · OHRC privacy-compliant</span>
            </div>

            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {SCORECARD_METRICS.map((metric) => (
                <div
                  key={metric.id}
                  className={`rounded-md border p-5 ${
                    metric.tone === 'teal'
                      ? 'bg-[#EEF6F5] border-[#C6DFDC]'
                      : 'bg-[#FBF2EF] border-[#E7CFC8]'
                  }`}
                >
                  <div
                    className={`text-xs font-mono tracking-wide font-semibold ${
                      metric.tone === 'teal' ? 'text-[#1F635F]' : 'text-[#B34B38]'
                    }`}
                  >
                    {metric.title}
                  </div>
                  <p className="mt-2 text-sm text-[#1A252B] leading-relaxed">{metric.definition}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 pt-12 border-t border-[#DFD8CA]">
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#132B38]">
            Make access easier. Keep the promise honest.
          </h3>
          <p className="mt-2 text-base text-[#526068] max-w-2xl">
            Five real-world failure modes — and how our proposal builds safeguards against each before scaling.
          </p>

          <div className="mt-6 divide-y divide-[#DFD8CA] rounded-lg border border-[#DFD8CA] bg-[#FFFFFF]">
            {RISK_MITIGATIONS.map((item, idx) => (
              <div key={item.id} className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-3 items-baseline">
                <div className="md:col-span-5 flex items-baseline gap-3">
                  <span className="font-mono text-xs text-[#D96B57] tabular-nums">0{idx + 1}</span>
                  <span className="font-semibold text-sm text-[#132B38]">{item.risk}</span>
                </div>
                <p className="md:col-span-7 text-sm text-[#526068] leading-relaxed">{item.mitigation}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-lg bg-[#132B38] text-[#FAF8F4] p-6 sm:p-8">
            <div className="text-xs font-mono tracking-wide text-[#D96B57]">
              The Fair Rogerian Compromise
            </div>
            <p className="mt-3 font-serif text-lg sm:text-xl leading-relaxed text-[#FAF8F4] max-w-4xl">
              Students should not need to become experts in the service system before asking for help. Institutions
              should not be asked to promise unlimited clinical capacity. The shared commitment is a clear route,
              meaningful referrals, transparent access measures, and multi-year learning about what works.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
