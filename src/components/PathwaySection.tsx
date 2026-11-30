import { useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { PATHWAY_STEPS, STUDENT_SCENARIOS } from '../data/ezineContent';
import { getScenarioStepSummary } from '../utils/ezineLogic';

const STEP_BADGE_BG: Record<'teal' | 'coral' | 'ochre' | 'slate', string> = {
  teal: 'bg-[#2A7B76] text-[#FAF8F4]',
  coral: 'bg-[#D96B57] text-[#FAF8F4]',
  ochre: 'bg-[#C29338] text-[#FAF8F4]',
  slate: 'bg-[#132B38] text-[#FAF8F4]',
};

export function PathwaySection() {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(STUDENT_SCENARIOS[0].id);
  const [routeMode, setRouteMode] = useState<'pathway' | 'status-quo'>('pathway');

  const activeStep = PATHWAY_STEPS[activeStepIndex] ?? PATHWAY_STEPS[0];
  const activeScenario = STUDENT_SCENARIOS.find((s) => s.id === selectedScenarioId) ?? STUDENT_SCENARIOS[0];
  const scenarioSummary = getScenarioStepSummary(activeScenario, routeMode);

  return (
    <section id="pathway" className="scroll-mt-16 py-16 lg:py-20 border-b border-[#DFD8CA] bg-[#FAF8F4]/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-xs font-mono tracking-wide text-[#526068]">
          <span>05 / The Group Proposal · Three-Pillar Framework</span>
          <span className="mx-2" aria-hidden="true">·</span>
          <span>Ontario Campus Care Pathway &amp; Wellness Hubs</span>
        </div>

        <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#132B38] max-w-3xl">
          One clear front door. Several appropriate routes.
        </h2>
        <p className="mt-3 text-base text-[#526068] max-w-3xl leading-relaxed">
          Anchored in Group 2’s three-pillar framework—(1) standardized Bill 166 reporting indicators, (2) a multi-year
          Student Mental Health Innovation Fund, and (3) Campus Wellness Hubs linking counselling with housing and food
          referrals—the Pathway connects existing Ontario services through five guided steps.
        </p>

        <div className="mt-8 rounded-lg border border-[#DFD8CA] bg-[#FFFFFF] p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#DFD8CA]">
            <div>
              <h3 className="font-serif text-xl font-semibold text-[#132B38]">
                Five-Step Architecture
              </h3>
              <p className="text-sm text-[#526068]">
                Select any step to inspect the student experience, campus staff action, and provincial enabler.
              </p>
            </div>
            <span className="text-xs font-mono text-[#526068]">
              Step {activeStep.stepNumber} of 05
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-2.5" role="tablist" aria-label="Pathway steps">
              {PATHWAY_STEPS.map((step, index) => {
                const isSelected = index === activeStepIndex;
                return (
                  <button
                    key={step.stepNumber}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveStepIndex(index)}
                    className={`w-full text-left p-4 rounded-md border flex items-start gap-3.5 transition-colors min-h-[56px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A7B76] ${
                      isSelected
                        ? 'bg-[#132B38] text-[#FAF8F4] border-[#132B38]'
                        : 'bg-[#FAF8F4] text-[#1A252B] border-[#DFD8CA] hover:bg-[#F6F3EC]'
                    }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono font-semibold shrink-0 tabular-nums ${
                        isSelected ? 'bg-[#D96B57] text-[#FAF8F4]' : STEP_BADGE_BG[step.accent]
                      }`}
                    >
                      {step.stepNumber}
                    </span>
                    <div>
                      <div className="font-semibold text-sm">{step.title}</div>
                      <div className={`mt-0.5 text-xs leading-relaxed ${isSelected ? 'text-[#CBD5D9]' : 'text-[#526068]'}`}>
                        {step.shortDesc}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 rounded-lg border border-[#DFD8CA] bg-[#F6F3EC] p-6 space-y-5">
              <div className="flex items-baseline justify-between gap-4 border-b border-[#DFD8CA] pb-4">
                <div>
                  <span className="text-xs font-mono tracking-wide text-[#D96B57]">
                    Step {activeStep.stepNumber}
                  </span>
                  <h4 className="font-serif text-2xl font-semibold text-[#132B38] mt-1">{activeStep.title}</h4>
                </div>
              </div>

              <div>
                <div className="text-xs font-mono tracking-wide text-[#526068]">
                  What the Student Sees
                </div>
                <p className="mt-1.5 text-sm text-[#1A252B] leading-relaxed">{activeStep.studentView}</p>
              </div>

              <div className="pt-4 border-t border-[#DFD8CA]">
                <div className="text-xs font-mono tracking-wide text-[#216662]">
                  Campus &amp; Staff Workflow
                </div>
                <p className="mt-1.5 text-sm text-[#1A252B] leading-relaxed">{activeStep.campusAction}</p>
              </div>

              <div className="pt-4 border-t border-[#DFD8CA]">
                <div className="text-xs font-mono tracking-wide text-[#132B38]">
                  Provincial / System Enabler
                </div>
                <p className="mt-1.5 text-sm text-[#1A252B] leading-relaxed">{activeStep.systemEnabler}</p>
              </div>
            </div>
          </div>

          <p className="mt-6 pt-4 border-t border-[#DFD8CA] text-xs text-[#526068] leading-relaxed">
            <strong className="text-[#132B38]">Fig. 05 · Five-Step Campus Care Pathway Workflow:</strong> Original
            process design by Group 2 (2026), integrating Bill 166 (Government of Ontario, 2024a, 2024b), Stepped Care
            2.0 (MHCC, 2021), Student Mental Health Network (Ecclestone et al., 2025), and Good2Talk (n.d.).
          </p>
        </div>

        <div className="mt-10 rounded-lg border border-[#DFD8CA] bg-[#132B38] text-[#FAF8F4] p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#FAF8F4]/15">
            <div>
              <div className="text-xs font-mono tracking-wide text-[#8CD1CB]">
                Interactive Scenario Walkthrough
              </div>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-[#FAF8F4]">
                Walk the Pathway: Status Quo vs. Guided Route
              </h3>
            </div>

            <div className="inline-flex rounded-md bg-[#0E212B] p-1 border border-[#FAF8F4]/20 self-start">
              <button
                type="button"
                onClick={() => setRouteMode('pathway')}
                className={`px-3.5 py-2 text-xs font-semibold rounded transition-colors whitespace-nowrap min-h-[38px] ${
                  routeMode === 'pathway'
                    ? 'bg-[#2A7B76] text-[#FAF8F4]'
                    : 'text-[#CBD5D9] hover:text-[#FAF8F4]'
                }`}
              >
                Campus Care Pathway
              </button>
              <button
                type="button"
                onClick={() => setRouteMode('status-quo')}
                className={`px-3.5 py-2 text-xs font-semibold rounded transition-colors whitespace-nowrap min-h-[38px] ${
                  routeMode === 'status-quo'
                    ? 'bg-[#D96B57] text-[#FAF8F4]'
                    : 'text-[#CBD5D9] hover:text-[#FAF8F4]'
                }`}
              >
                Current Fragmented Route
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Select student scenario">
            {STUDENT_SCENARIOS.map((scenario) => {
              const isSelected = scenario.id === activeScenario.id;
              return (
                <button
                  key={scenario.id}
                  type="button"
                  onClick={() => setSelectedScenarioId(scenario.id)}
                  className={`px-4 py-2 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap min-h-[40px] ${
                    isSelected
                      ? 'bg-[#FAF8F4] text-[#132B38] border-[#FAF8F4]'
                      : 'bg-transparent text-[#CBD5D9] border-[#FAF8F4]/25 hover:border-[#FAF8F4]/60 hover:text-[#FAF8F4]'
                  }`}
                >
                  {scenario.label}
                </button>
              );
            })}
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 rounded-md bg-[#0E212B] border border-[#FAF8F4]/15 p-5 space-y-3">
              <div className="text-xs font-mono tracking-wide text-[#D96B57]">
                Student Context
              </div>
              <div className="font-serif text-lg font-semibold text-[#FAF8F4]">{activeScenario.profile}</div>
              <p className="text-sm text-[#CBD5D9] leading-relaxed">{activeScenario.presentingPressure}</p>
              <div className="pt-3 border-t border-[#FAF8F4]/15 text-xs text-[#9EB2BC] leading-relaxed">
                <strong className="text-[#FAF8F4]">Honest Limit:</strong> {activeScenario.realisticLimit}
              </div>
            </div>

            <div className="lg:col-span-8 rounded-md bg-[#0E212B] border border-[#FAF8F4]/15 p-5">
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#FAF8F4]/15">
                <span className="text-sm font-semibold text-[#FAF8F4]">{scenarioSummary.headline}</span>
                <span className="text-xs font-mono text-[#9EB2BC] tabular-nums">{scenarioSummary.count} stages</span>
              </div>

              {routeMode === 'pathway' ? (
                <ol className="mt-4 space-y-3">
                  {activeScenario.pathwaySteps.map((item) => (
                    <li
                      key={item.step}
                      className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4 p-3 rounded bg-[#132B38] border border-[#FAF8F4]/10"
                    >
                      <span className="inline-flex items-center gap-2 text-xs font-mono text-[#8CD1CB] shrink-0 sm:w-44">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span>{item.step}</span>
                      </span>
                      <span className="text-sm text-[#FAF8F4] leading-relaxed flex-1">{item.outcome}</span>
                      <span className="text-xs font-mono text-[#9EB2BC] shrink-0">{item.routeType}</span>
                    </li>
                  ))}
                </ol>
              ) : (
                <ol className="mt-4 space-y-3">
                  {activeScenario.statusQuoSteps.map((friction, idx) => (
                    <li
                      key={friction}
                      className="flex items-start gap-3 p-3 rounded bg-[#132B38] border border-[#D96B57]/40"
                    >
                      <AlertCircle className="w-4 h-4 text-[#D96B57] shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-mono text-[#F2B5AA]">Friction Point 0{idx + 1}</div>
                        <p className="mt-0.5 text-sm text-[#FAF8F4] leading-relaxed">{friction}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-lg border border-[#DFD8CA] border-t-4 border-t-[#2A7B76] bg-[#FFFFFF] p-6">
            <h3 className="font-serif text-xl font-semibold text-[#132B38]">What a Pathway Can Do</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#1A252B] leading-relaxed">
              <li className="flex items-start gap-2.5">
                <ArrowRight className="w-4 h-4 text-[#2A7B76] shrink-0 mt-1" />
                <span>Make campus and community options plain-language and easier to compare.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <ArrowRight className="w-4 h-4 text-[#2A7B76] shrink-0 mt-1" />
                <span>Reduce dead-end bouncing between counselling, accessibility, and financial aid.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <ArrowRight className="w-4 h-4 text-[#2A7B76] shrink-0 mt-1" />
                <span>Reveal real wait-time bottlenecks and underserved student groups via shared metrics.</span>
              </li>
            </ul>
          </div>

          <div className="rounded-lg border border-[#DFD8CA] border-t-4 border-t-[#D96B57] bg-[#FFFFFF] p-6">
            <h3 className="font-serif text-xl font-semibold text-[#132B38]">What It Cannot Promise</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#1A252B] leading-relaxed">
              <li className="flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-[#D96B57] shrink-0 mt-1" />
                <span>It cannot diagnose students, determine clinical urgency, or guarantee an appointment.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-[#D96B57] shrink-0 mt-1" />
                <span>It cannot replace crisis responders (9-8-8 / Good2Talk) or create qualified clinicians on its own.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-[#D96B57] shrink-0 mt-1" />
                <span>The Design Test: if every partner is full, a referral merely shifts a waitlist—real community capacity is mandatory.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
