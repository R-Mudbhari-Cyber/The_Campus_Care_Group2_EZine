import { ArrowRight, Download } from 'lucide-react';

interface CoverHeroProps {
  onNavigate: (id: string) => void;
  onExportPdf: () => void;
}

export function CoverHero({ onNavigate, onExportPdf }: CoverHeroProps) {
  return (
    <section id="top" className="scroll-mt-16 bg-[#132B38] text-[#FAF8F4] border-b border-[#254556]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-14 lg:pb-20">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#FAF8F4]/15 text-xs tracking-wide text-[#CBD5D9] font-mono">
          <span>A Student-Led Special Issue · Ontario</span>
          <span>Vol. 01 · Fall 2026 · Group 2 Research E&#8209;Zine</span>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.06] text-[#FAF8F4]">
                The Campus Care Gap
              </h1>
              <div className="mt-4 w-16 h-[3px] bg-[#D96B57]" aria-hidden="true" />

              <p className="mt-6 font-serif italic text-xl sm:text-2xl text-[#E3DDD1] leading-relaxed max-w-2xl">
                Mental health support at Ontario colleges and universities — and how to make access easier.
              </p>

              <p className="mt-4 text-base text-[#CBD5D9] leading-relaxed max-w-xl">
                One problem. Many pressures. A Rogerian search for shared ground between what students carry and what
                institutions can realistically deliver.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('opening')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#D96B57] text-[#FAF8F4] rounded-md hover:bg-[#C65B47] transition-colors min-h-[44px] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F4]"
                >
                  <span>Open Issue (Page 02)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('pathway')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold border border-[#FAF8F4]/30 text-[#FAF8F4] rounded-md hover:bg-[#FAF8F4]/10 transition-colors min-h-[44px] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F4]"
                >
                  <span>Walk the Care Pathway</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onExportPdf}
                  className="no-print inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#CBD5D9] hover:text-[#FAF8F4] underline underline-offset-4 transition-colors min-h-[44px] whitespace-nowrap"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Issue PDF</span>
                </button>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[#FAF8F4]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs tracking-wide text-[#9EB2BC] font-mono">
                  Group 2 · Sheridan College Research Team
                </p>
                <p className="mt-1 text-sm font-medium text-[#FAF8F4]">
                  Ridesh Mudbhari · Abdullah Massraf · Sirui Huang
                </p>
              </div>
              <p className="text-xs text-[#9EB2BC] max-w-xs">
                Collaborative Research Project (Rogerian Multimedia E&#8209;Zine) · Due December 11, 2026
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <div className="flex-1 rounded-lg border border-[#FAF8F4]/15 bg-[#0E212B] p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs font-mono text-[#9EB2BC] tracking-wide">
                <span>Fig. 01 · System Topology</span>
                <span>5-Step Navigation</span>
              </div>

              <svg
                viewBox="0 0 380 310"
                className="w-full h-auto my-5"
                role="img"
                aria-label="Editorial architectural diagram illustrating students navigating from scattered pressures through one clear campus front door to matched stepped care and community referrals"
              >
                <rect x="12" y="12" width="356" height="286" rx="8" fill="#132B38" stroke="#2D4E5E" strokeWidth="1" />

                <text x="32" y="42" fill="#9EB2BC" fontSize="10" fontFamily="monospace" letterSpacing="1.2">
                  PRESSURES CROSSING CAMPUS BORDERS
                </text>

                <rect x="30" y="56" width="96" height="36" rx="4" fill="#1A3949" stroke="#D96B57" strokeWidth="1.2" />
                <text x="78" y="78" textAnchor="middle" fill="#FAF8F4" fontSize="10.5" fontWeight="600">
                  Rent &amp; Food
                </text>

                <rect x="142" y="56" width="96" height="36" rx="4" fill="#1A3949" stroke="#C29338" strokeWidth="1.2" />
                <text x="190" y="78" textAnchor="middle" fill="#FAF8F4" fontSize="10.5" fontWeight="600">
                  Waitlists
                </text>

                <rect x="254" y="56" width="96" height="36" rx="4" fill="#1A3949" stroke="#2A7B76" strokeWidth="1.2" />
                <text x="302" y="78" textAnchor="middle" fill="#FAF8F4" fontSize="10.5" fontWeight="600">
                  Stigma &amp; Fit
                </text>

                <path d="M78 92 L190 132 M190 92 L190 132 M302 92 L190 132" stroke="#5E7B88" strokeWidth="1.2" strokeDasharray="3 3" />

                <rect x="70" y="132" width="240" height="44" rx="6" fill="#2A7B76" />
                <text x="190" y="151" textAnchor="middle" fill="#FAF8F4" fontSize="11.5" fontWeight="700">
                  ONE CLEAR CAMPUS FRONT DOOR
                </text>
                <text x="190" y="166" textAnchor="middle" fill="#E3F2F1" fontSize="9.5">
                  Plain-language · Privacy · Wait times · Languages
                </text>

                <path d="M190 176 L78 214 M190 176 L190 214 M190 176 L302 214" stroke="#CBD5D9" strokeWidth="1.4" />

                <rect x="28" y="214" width="100" height="44" rx="4" fill="#1A3949" stroke="#FAF8F4" strokeOpacity="0.25" />
                <text x="78" y="234" textAnchor="middle" fill="#FAF8F4" fontSize="10" fontWeight="600">
                  Self &amp; Peer
                </text>
                <text x="78" y="248" textAnchor="middle" fill="#9EB2BC" fontSize="9">
                  SMHN / Campus
                </text>

                <rect x="140" y="214" width="100" height="44" rx="4" fill="#1A3949" stroke="#FAF8F4" strokeOpacity="0.25" />
                <text x="190" y="234" textAnchor="middle" fill="#FAF8F4" fontSize="10" fontWeight="600">
                  Clinical Care
                </text>
                <text x="190" y="248" textAnchor="middle" fill="#9EB2BC" fontSize="9">
                  Campus / OHRC
                </text>

                <rect x="252" y="214" width="100" height="44" rx="4" fill="#1A3949" stroke="#D96B57" strokeWidth="1.2" />
                <text x="302" y="234" textAnchor="middle" fill="#FAF8F4" fontSize="10" fontWeight="600">
                  Warm Referral
                </text>
                <text x="302" y="248" textAnchor="middle" fill="#F2B5AA" fontSize="9">
                  Community / 24-7
                </text>

                <text x="190" y="282" textAnchor="middle" fill="#CBD5D9" fontSize="9.5" fontFamily="monospace">
                  CHECK THE CONNECTION · NOT JUST PAGE VIEWS
                </text>
              </svg>

              <p className="text-xs font-serif italic text-[#CBD5D9] leading-relaxed">
                Editorial synthesis diagram: connecting existing Ontario campus and community supports without promising
                unlimited clinical capacity on demand.
              </p>
              <p className="mt-2 text-[11px] font-mono text-[#9EB2BC]">
                Source: Original diagram by Group 2 (2026), synthesized from Government of Ontario (2024a), Ecclestone et
                al. (2025), and OHRC (2018).
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
