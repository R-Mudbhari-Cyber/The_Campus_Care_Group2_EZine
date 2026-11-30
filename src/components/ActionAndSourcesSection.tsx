import { Check, Download, ExternalLink, Phone, Search } from 'lucide-react';
import { useState } from 'react';
import {
  APA_REFERENCES,
  SUPPORT_COMMITMENTS,
  TEAM_MEMBERS,
  VISUAL_CITATIONS,
  type ReferenceCategory,
} from '../data/ezineContent';
import { filterReferences } from '../utils/ezineLogic';

const CATEGORY_OPTIONS: Array<{ id: ReferenceCategory; label: string }> = [
  { id: 'all', label: 'All Sources' },
  { id: 'peer-reviewed', label: 'Peer-Reviewed' },
  { id: 'government-law', label: 'Government & Law' },
  { id: 'advocacy-sector', label: 'Advocacy & Sector' },
];

interface ActionAndSourcesSectionProps {
  selectedPledges: string[];
  onTogglePledge: (id: string) => void;
  onExportPdf: () => void;
  sectionMode?: 'cta' | 'sources' | 'both';
}

export function ActionAndSourcesSection({
  selectedPledges,
  onTogglePledge,
  onExportPdf,
  sectionMode = 'both',
}: ActionAndSourcesSectionProps) {
  const [audiencePerspective, setAudiencePerspective] = useState<string>('Student / Peer Reviewer');
  const [refCategory, setRefCategory] = useState<ReferenceCategory>('all');
  const [refQuery, setRefQuery] = useState<string>('');

  const filteredReferences = filterReferences(APA_REFERENCES, refCategory, refQuery);
  const showCta = sectionMode === 'both' || sectionMode === 'cta';
  const showSources = sectionMode === 'both' || sectionMode === 'sources';

  return (
    <>
      {showCta && (
      <section id="call-to-action" className="scroll-mt-16 py-16 lg:py-20 bg-[#132B38] text-[#FAF8F4]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-mono tracking-wide text-[#D96B57]">
            <span>07 / Call to Action &amp; Hypothetical Support</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>Three-Pillar Way Forward</span>
          </div>

          <div className="mt-3 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FAF8F4] leading-tight">
                A more connected campus is possible.
              </h2>
              <p className="text-base text-[#CBD5D9] leading-relaxed">
                The goal is not a perfect system. It is a system that is easier to navigate, more honest about its
                limits, and accountable for whether students actually reach support.
              </p>

              <div className="space-y-4 pt-2">
                <div className="p-4 rounded-md bg-[#0E212B] border border-[#FAF8F4]/15">
                  <div className="text-xs font-mono text-[#D96B57]">01 · Make the Front Door Clear</div>
                  <p className="mt-1 text-sm text-[#FAF8F4]">
                    Expand Bill 166 directive templates into one plain-language, multilingual campus entry point.
                  </p>
                </div>
                <div className="p-4 rounded-md bg-[#0E212B] border border-[#FAF8F4]/15">
                  <div className="text-xs font-mono text-[#8CD1CB]">02 · Make Referrals Real</div>
                  <p className="mt-1 text-sm text-[#FAF8F4]">
                    Build Campus Wellness Hubs that bridge counselling with food, housing, transit, and community partners.
                  </p>
                </div>
                <div className="p-4 rounded-md bg-[#0E212B] border border-[#FAF8F4]/15">
                  <div className="text-xs font-mono text-[#E8C06B]">03 · Fund Learning Over Time</div>
                  <p className="mt-1 text-sm text-[#FAF8F4]">
                    Establish a multi-year Student Mental Health Innovation Fund tied to independent 3-year evaluation.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-lg bg-[#FAF8F4] text-[#1A252B] p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#DFD8CA]">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#132B38]">
                    Endorse the Compromise
                  </h3>
                  <p className="text-sm text-[#526068]">
                    Select which forms of hypothetical support (emotional, institutional, political, or financial) you
                    would back as a peer or professor. Your choices also appear in your downloaded PDF.
                  </p>
                </div>
                <span className="font-mono text-xs font-semibold text-[#132B38] bg-[#E8E2D5] px-3 py-1.5 rounded whitespace-nowrap self-start tabular-nums">
                  {selectedPledges.length} / {SUPPORT_COMMITMENTS.length} backed
                </span>
              </div>

              <div className="mt-4">
                <label htmlFor="reviewer-role" className="block text-xs font-mono tracking-wide text-[#526068]">
                  Your Perspective Role
                </label>
                <select
                  id="reviewer-role"
                  value={audiencePerspective}
                  onChange={(e) => setAudiencePerspective(e.target.value)}
                  className="mt-1.5 w-full sm:w-auto px-3 py-2 text-sm bg-[#FFFFFF] border border-[#DFD8CA] rounded-md text-[#132B38] focus-visible:outline-2 focus-visible:outline-[#2A7B76]"
                >
                  <option value="Student / Peer Reviewer">Student / Peer Reviewer</option>
                  <option value="Course Professor / Evaluator">Course Professor / Evaluator</option>
                  <option value="Campus Wellness Administrator">Campus Wellness Administrator</option>
                  <option value="Policy / Community Partner">Policy / Community Partner</option>
                </select>
              </div>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SUPPORT_COMMITMENTS.map((item) => {
                  const isBacked = selectedPledges.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={isBacked}
                      onClick={() => onTogglePledge(item.id)}
                      className={`text-left p-4 rounded-md border transition-colors flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A7B76] ${
                        isBacked
                          ? 'bg-[#132B38] text-[#FAF8F4] border-[#132B38]'
                          : 'bg-[#FFFFFF] text-[#1A252B] border-[#DFD8CA] hover:bg-[#F6F3EC]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className={`text-xs font-mono tracking-wide ${isBacked ? 'text-[#8CD1CB]' : 'text-[#216662]'}`}>
                            {item.dimension}
                          </span>
                          <span
                            className={`w-5 h-5 rounded flex items-center justify-center border ${
                              isBacked
                                ? 'bg-[#2A7B76] border-[#2A7B76] text-[#FAF8F4]'
                                : 'border-[#DFD8CA] text-transparent'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5" />
                          </span>
                        </div>
                        <div className="mt-1.5 text-sm font-semibold">{item.targetAudience}</div>
                        <p className={`mt-1.5 text-xs leading-relaxed ${isBacked ? 'text-[#CBD5D9]' : 'text-[#526068]'}`}>
                          {item.specificAsk}
                        </p>
                      </div>
                      <div className={`mt-3 pt-2.5 border-t text-[11px] leading-snug ${isBacked ? 'border-[#FAF8F4]/15 text-[#9EB2BC]' : 'border-[#DFD8CA] text-[#526068]'}`}>
                        Boundary: {item.realisticBoundary}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 p-4 rounded-md bg-[#F6F3EC] border border-[#DFD8CA] text-xs text-[#1A252B] leading-relaxed">
                <strong className="text-[#132B38]">Active Endorsement Summary ({audiencePerspective}):</strong>{' '}
                {selectedPledges.length === 0
                  ? 'Select one or more support dimensions above to record your hypothetical endorsement.'
                  : `Backing ${selectedPledges.length} of ${SUPPORT_COMMITMENTS.length} pillars (${SUPPORT_COMMITMENTS.filter((c) => selectedPledges.includes(c.id)).map((c) => c.dimension).join(', ')}).`}
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {showSources && (
      <>
      <section id="sources" className="scroll-mt-16 py-16 lg:py-20 bg-[#F6F3EC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-mono tracking-wide text-[#526068]">
            <span>08 / APA 7th References, Visual Citations &amp; Method Notes</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>Primary &amp; Secondary Synthesis</span>
          </div>

          <div className="mt-3 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#132B38]">
                Research, policy, and legal sources.
              </h2>
              <p className="mt-2 text-base text-[#526068] max-w-2xl">
                Every source was vetted with the CRAAP test (currency, relevance, authority, accuracy, purpose) and
                distinguishes primary statutes and surveys from secondary peer-reviewed syntheses and advocacy reports.
              </p>
            </div>

            <div className="text-xs font-mono text-[#526068] tabular-nums">
              Showing {filteredReferences.length} of {APA_REFERENCES.length} references
            </div>
          </div>

          <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#DFD8CA]">
            <div className="flex flex-wrap gap-1.5 bg-[#FAF8F4] p-1 rounded-md border border-[#DFD8CA]" role="group" aria-label="Filter references by source type">
              {CATEGORY_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setRefCategory(opt.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap min-h-[38px] ${
                    refCategory === opt.id
                      ? 'bg-[#132B38] text-[#FAF8F4]'
                      : 'text-[#526068] hover:text-[#132B38]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <label htmlFor="ref-search" className="sr-only">
                Search APA references
              </label>
              <Search className="w-4 h-4 text-[#526068] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="ref-search"
                type="search"
                value={refQuery}
                onChange={(e) => setRefQuery(e.target.value)}
                placeholder="Filter by author, year, or topic..."
                className="w-full pl-9 pr-3 py-2 text-sm bg-[#FFFFFF] border border-[#DFD8CA] rounded-md text-[#132B38] placeholder:text-[#526068]/70 min-h-[40px] focus-visible:outline-2 focus-visible:outline-[#2A7B76]"
              />
            </div>
          </div>

          {filteredReferences.length === 0 ? (
            <div className="mt-6 p-8 text-center rounded-lg border border-[#DFD8CA] bg-[#FAF8F4]">
              <p className="text-sm font-medium text-[#132B38]">No references match that filter.</p>
              <button
                type="button"
                onClick={() => {
                  setRefCategory('all');
                  setRefQuery('');
                }}
                className="mt-3 px-4 py-2 text-xs font-semibold bg-[#132B38] text-[#FAF8F4] rounded-md hover:bg-[#1E4052]"
              >
                Reset Reference Filters
              </button>
            </div>
          ) : (
            <ul className="mt-6 divide-y divide-[#DFD8CA] rounded-lg border border-[#DFD8CA] bg-[#FFFFFF]">
              {filteredReferences.map((ref) => (
                <li key={ref.id} className="p-5 sm:p-6 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#526068]">
                    <span className="tracking-wide text-[#216662]">
                      {ref.category === 'peer-reviewed'
                        ? 'Peer-Reviewed Research · Secondary/Empirical'
                        : ref.category === 'government-law'
                          ? 'Government & Law · Primary Source'
                          : 'Advocacy & Sector Report · Stakeholder Context'}
                    </span>
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#132B38] hover:text-[#D96B57] underline underline-offset-4"
                    >
                      <span>{ref.urlLabel}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <p className="text-sm text-[#1A252B] leading-relaxed pl-6 -indent-6">{ref.citation}</p>
                  <p className="text-xs text-[#526068]">{ref.evidenceRole}</p>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-10 rounded-lg border border-[#DFD8CA] bg-[#FAF8F4] p-6">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-[#DFD8CA]">
              <h3 className="font-serif text-lg font-semibold text-[#132B38]">
                Visual &amp; Infographic Citations (APA 7th)
              </h3>
              <span className="text-xs font-mono text-[#526068]">All Figures Appropriately Cited</span>
            </div>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {VISUAL_CITATIONS.map((fig) => (
                <div key={fig.figureNumber} className="rounded bg-[#FFFFFF] border border-[#DFD8CA] p-4">
                  <div className="flex items-center justify-between gap-2 font-mono text-[#216662]">
                    <span>{fig.figureNumber}</span>
                    <span className="text-[#526068]">{fig.typeLabel}</span>
                  </div>
                  <div className="mt-1 font-semibold text-sm text-[#132B38]">{fig.title}</div>
                  <p className="mt-1 text-[#526068] leading-relaxed">{fig.sourceCitation}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 rounded-lg border border-[#DFD8CA] bg-[#E9E4D8] p-6">
            <h3 className="font-serif text-lg font-semibold text-[#132B38]">How to Read This E-Zine (Method Notes)</h3>
            <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-[#1A252B] leading-relaxed">
              <div>
                <strong className="text-[#132B38]">Sample Scope:</strong> Moghimi et al. (2023) reflects 448 Ontario
                respondents; CASA (2025) reports 2024 Canada-wide affordability survey results.
              </div>
              <div>
                <strong className="text-[#132B38]">Historical Datasets:</strong> Linden et al. (2021) analyzes 2013–2019
                NCHA II waves; Wiens et al. (2020) uses 2011–2017 CCHS data.
              </div>
              <div>
                <strong className="text-[#132B38]">Proposal Status:</strong> The Ontario Campus Care Pathway is Group 2’s
                student-researched pilot proposal, not an implemented provincial service or clinical guide.
              </div>
            </div>
          </div>

          <div className="mt-12 pt-10 border-t border-[#DFD8CA]">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h3 className="font-serif text-2xl font-semibold text-[#132B38]">
                Group 2 Colophon &amp; Collaborative Contract
              </h3>
              <span className="text-xs font-mono text-[#526068]">Sheridan College · Fall 2026</span>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              {TEAM_MEMBERS.map((member) => (
                <div key={member.name} className="rounded-lg border border-[#DFD8CA] bg-[#FAF8F4] p-5 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-mono tracking-wide text-[#D96B57]">{member.role}</div>
                    <h4 className="mt-1 font-serif text-xl font-semibold text-[#132B38]">{member.name}</h4>
                    <p className="mt-2.5 text-xs text-[#526068] leading-relaxed">{member.contribution}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#DFD8CA]">
                    <div className="text-[11px] font-mono tracking-wide text-[#132B38]">
                      Sources Compiled
                    </div>
                    <ul className="mt-1.5 space-y-1 text-xs text-[#526068]">
                      {member.sourcesReviewed.map((src) => (
                        <li key={src}>· {src}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#0E212B] text-[#FAF8F4] border-t border-[#254556]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="rounded-lg border border-[#FAF8F4]/15 bg-[#132B38] p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="text-xs font-mono tracking-wide text-[#8CD1CB]">
                Current Ontario Student Support Options · Free, Confidential, 24/7
              </div>
              <div className="mt-2 font-serif text-xl font-semibold text-[#FAF8F4]">
                Good2Talk Ontario &amp; 9-8-8 Suicide Crisis Helpline
              </div>
              <p className="mt-1 text-sm text-[#CBD5D9]">
                Call <span className="font-mono font-semibold text-[#FAF8F4]">1-866-925-5454</span> · Text{' '}
                <span className="font-mono font-semibold text-[#FAF8F4]">GOOD2TALKON</span> to{' '}
                <span className="font-mono font-semibold text-[#FAF8F4]">686868</span> · Call or text{' '}
                <span className="font-mono font-semibold text-[#FAF8F4]">9-8-8</span> anytime.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="https://good2talk.ca/ontario/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#2A7B76] text-[#FAF8F4] rounded-md hover:bg-[#236964] transition-colors min-h-[42px]"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>good2talk.ca/ontario</span>
              </a>
              <button
                type="button"
                onClick={onExportPdf}
                className="no-print inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border border-[#FAF8F4]/25 text-[#FAF8F4] rounded-md hover:bg-[#FAF8F4]/10 transition-colors min-h-[42px]"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#9EB2BC]">
            <span>The Campus Care Gap · Group 2 Research E-Zine (Ridesh Mudbhari, Abdullah Massraf, Sirui Huang)</span>
            <span>Research-based student proposal · Not a clinical guide or province-wide audit</span>
          </div>
        </div>
      </footer>
      </>
      )}
    </>
  );
}
