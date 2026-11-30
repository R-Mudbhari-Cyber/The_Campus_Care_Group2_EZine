import { ChevronLeft, ChevronRight, Download, FileCheck2, X } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { AccountabilitySection } from './components/AccountabilitySection';
import { ActionAndSourcesSection } from './components/ActionAndSourcesSection';
import { CoverHero } from './components/CoverHero';
import { EvidenceSection } from './components/EvidenceSection';
import { InterviewsSection } from './components/InterviewsSection';
import { OpeningNote } from './components/OpeningNote';
import { PathwaySection } from './components/PathwaySection';
import { ReaderBar, type SpreadMeta } from './components/ReaderBar';
import { RogerianSection } from './components/RogerianSection';
import { TopNav } from './components/TopNav';
import {
  calculateScrollProgress,
  calculateSpreadProgress,
  formatSpreadCounter,
  getNextSpreadIndex,
  getPrevSpreadIndex,
  togglePledgeId,
} from './utils/ezineLogic';
import { generateEzinePdf, type GeneratedPdfResult } from './utils/pdfExporter';

const SPREADS: SpreadMeta[] = [
  { id: 'top', shortLabel: 'Cover', title: 'Cover Spread · Special Issue' },
  { id: 'opening', shortLabel: '00', title: 'Opening Note, Contributors & Table of Contents' },
  { id: 'evidence', shortLabel: '01', title: 'Evidence & Affordability Infographic' },
  { id: 'wicked-problem', shortLabel: '02', title: 'Policy News Dispatch & Wicked Systems' },
  { id: 'interviews', shortLabel: '03', title: 'Voices Across the Desk · Composite Interviews' },
  { id: 'rogerian-lens', shortLabel: '04', title: 'The Rogerian Lens, Rights & Foundation' },
  { id: 'pathway', shortLabel: '05', title: 'Ontario Campus Care Pathway & Wellness Hubs' },
  { id: 'accountability', shortLabel: '06', title: 'Shared Ownership & Three-Year Test' },
  { id: 'call-to-action', shortLabel: '07', title: 'Call to Action & Hypothetical Support' },
  { id: 'sources', shortLabel: '08', title: 'APA 7th References, Visual Citations & Colophon' },
];

export default function App() {
  const [readerMode, setReaderMode] = useState<'paged' | 'scroll'>('paged');
  const [currentSpreadIndex, setCurrentSpreadIndex] = useState<number>(0);
  const [scrollChapterId, setScrollChapterId] = useState<string>('opening');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [selectedPledges, setSelectedPledges] = useState<string[]>(['institutional']);
  const [pdfDownload, setPdfDownload] = useState<GeneratedPdfResult | null>(null);

  const selectSpread = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(SPREADS.length - 1, index));
    setCurrentSpreadIndex(clamped);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigate = useCallback(
    (id: string) => {
      if (readerMode === 'paged') {
        const spreadIdx = SPREADS.findIndex((s) => s.id === id);
        if (spreadIdx !== -1) {
          selectSpread(spreadIdx);
          return;
        }
      }

      if (id === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [readerMode, selectSpread]
  );

  const handlePrevSpread = useCallback(() => {
    if (readerMode === 'scroll') {
      setReaderMode('paged');
    }
    setCurrentSpreadIndex((prev) => getPrevSpreadIndex(prev, SPREADS.length));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [readerMode]);

  const handleNextSpread = useCallback(() => {
    if (readerMode === 'scroll') {
      setReaderMode('paged');
    }
    setCurrentSpreadIndex((prev) => getNextSpreadIndex(prev, SPREADS.length));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [readerMode]);

  const handleTogglePledge = useCallback((id: string) => {
    setSelectedPledges((prev) => togglePledgeId(prev, id));
  }, []);

  const handleExportPdf = useCallback(() => {
    const result = generateEzinePdf(selectedPledges);
    setPdfDownload((prev) => {
      if (prev?.blobUrl) {
        URL.revokeObjectURL(prev.blobUrl);
      }
      return result;
    });

    const anchor = document.createElement('a');
    anchor.href = result.blobUrl;
    anchor.download = result.filename;
    anchor.rel = 'noopener';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  }, [selectedPledges]);

  const handleDismissPdfBanner = useCallback(() => {
    setPdfDownload((prev) => {
      if (prev?.blobUrl) {
        URL.revokeObjectURL(prev.blobUrl);
      }
      return null;
    });
  }, []);

  useEffect(() => {
    return () => {
      if (pdfDownload?.blobUrl) {
        URL.revokeObjectURL(pdfDownload.blobUrl);
      }
    };
  }, [pdfDownload]);

  useEffect(() => {
    if (readerMode !== 'scroll') {
      return;
    }

    const updateScroll = () => {
      setScrollProgress(
        calculateScrollProgress(
          window.scrollY,
          document.documentElement.scrollHeight,
          window.innerHeight
        )
      );
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, [readerMode]);

  useEffect(() => {
    if (readerMode !== 'scroll') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setScrollChapterId(entry.target.id);
          }
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
    );

    for (const spread of SPREADS) {
      const el = document.getElementById(spread.id);
      if (el) {
        observer.observe(el);
      }
    }
    const cta = document.getElementById('call-to-action');
    if (cta) {
      observer.observe(cta);
    }

    return () => observer.disconnect();
  }, [readerMode]);

  useEffect(() => {
    if (readerMode !== 'paged') {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') {
        return;
      }
      if (event.key === 'ArrowRight') {
        handleNextSpread();
      } else if (event.key === 'ArrowLeft') {
        handlePrevSpread();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [readerMode, handleNextSpread, handlePrevSpread]);

  const activeChapterId =
    readerMode === 'paged' ? SPREADS[currentSpreadIndex]?.id ?? 'top' : scrollChapterId;
  const activeProgress =
    readerMode === 'paged'
      ? calculateSpreadProgress(currentSpreadIndex, SPREADS.length)
      : scrollProgress;

  const isSpreadVisible = (spreadIndex: number) =>
    readerMode === 'scroll' || currentSpreadIndex === spreadIndex;

  return (
    <div className="min-h-screen bg-[#F6F3EC] text-[#1A252B] flex flex-col">
      <TopNav
        activeChapterId={activeChapterId}
        progress={activeProgress}
        onNavigate={handleNavigate}
        onExportPdf={handleExportPdf}
      />

      <ReaderBar
        readerMode={readerMode}
        onModeChange={(mode) => {
          setReaderMode(mode);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        spreads={SPREADS}
        currentSpreadIndex={currentSpreadIndex}
        onSelectSpread={(idx) => {
          if (readerMode === 'scroll') {
            handleNavigate(SPREADS[idx].id);
          } else {
            selectSpread(idx);
          }
        }}
        onPrevSpread={handlePrevSpread}
        onNextSpread={handleNextSpread}
      />

      {pdfDownload && (
        <div
          role="status"
          aria-live="polite"
          className="no-print bg-[#FAF8F4] border-b border-[#2A7B76]/35"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-sm text-[#132B38]">
              <FileCheck2 className="w-4 h-4 text-[#2A7B76] shrink-0" />
              <span>
                <strong className="font-semibold">PDF Ready:</strong>{' '}
                <span className="font-mono text-xs text-[#526068]">{pdfDownload.filename}</span>
              </span>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={pdfDownload.blobUrl}
                download={pdfDownload.filename}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-md bg-[#2A7B76] text-[#FAF8F4] hover:bg-[#236964] transition-colors min-h-[36px]"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Save PDF File</span>
              </a>
              <button
                type="button"
                aria-label="Dismiss PDF ready notification"
                onClick={handleDismissPdfBanner}
                className="inline-flex items-center justify-center w-8 h-8 rounded-md text-[#526068] hover:text-[#132B38] hover:bg-[#E8E2D5] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="flex-1">
        <div className={isSpreadVisible(0) ? 'print-spread block' : 'print-spread hidden'}>
          <CoverHero onNavigate={handleNavigate} onExportPdf={handleExportPdf} />
        </div>

        <div className={isSpreadVisible(1) ? 'print-spread block' : 'print-spread hidden'}>
          <OpeningNote onNavigate={handleNavigate} />
        </div>

        <div className={isSpreadVisible(2) ? 'print-spread block' : 'print-spread hidden'}>
          <EvidenceSection sectionMode="evidence" />
        </div>

        <div className={isSpreadVisible(3) ? 'print-spread block' : 'print-spread hidden'}>
          <EvidenceSection sectionMode="wicked-problem" />
        </div>

        <div className={isSpreadVisible(4) ? 'print-spread block' : 'print-spread hidden'}>
          <InterviewsSection />
        </div>

        <div className={isSpreadVisible(5) ? 'print-spread block' : 'print-spread hidden'}>
          <RogerianSection />
        </div>

        <div className={isSpreadVisible(6) ? 'print-spread block' : 'print-spread hidden'}>
          <PathwaySection />
        </div>

        <div className={isSpreadVisible(7) ? 'print-spread block' : 'print-spread hidden'}>
          <AccountabilitySection />
        </div>

        <div className={isSpreadVisible(8) ? 'print-spread block' : 'print-spread hidden'}>
          <ActionAndSourcesSection
            sectionMode="cta"
            selectedPledges={selectedPledges}
            onTogglePledge={handleTogglePledge}
            onExportPdf={handleExportPdf}
          />
        </div>

        <div className={isSpreadVisible(9) ? 'print-spread block' : 'print-spread hidden'}>
          <ActionAndSourcesSection
            sectionMode="sources"
            selectedPledges={selectedPledges}
            onTogglePledge={handleTogglePledge}
            onExportPdf={handleExportPdf}
          />
        </div>

        {readerMode === 'paged' && (
          <nav
            aria-label="Spread pagination"
            className="no-print bg-[#FAF8F4] border-t border-[#DFD8CA] py-5"
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={handlePrevSpread}
                disabled={currentSpreadIndex === 0}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-md border border-[#DFD8CA] bg-[#FFFFFF] text-[#132B38] hover:bg-[#F6F3EC] disabled:opacity-40 disabled:cursor-not-allowed transition-colors min-h-[44px]"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>
                  {currentSpreadIndex > 0
                    ? `Prev: ${SPREADS[currentSpreadIndex - 1].shortLabel}`
                    : 'Cover'}
                </span>
              </button>

              <span className="text-xs font-mono text-[#526068] tabular-nums">
                Page {formatSpreadCounter(currentSpreadIndex, SPREADS.length)}
              </span>

              <button
                type="button"
                onClick={handleNextSpread}
                disabled={currentSpreadIndex === SPREADS.length - 1}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-md bg-[#132B38] text-[#FAF8F4] hover:bg-[#1E4052] disabled:opacity-40 disabled:cursor-not-allowed transition-colors min-h-[44px]"
              >
                <span>
                  {currentSpreadIndex < SPREADS.length - 1
                    ? `Next: ${SPREADS[currentSpreadIndex + 1].title}`
                    : 'End of Issue'}
                </span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </nav>
        )}
      </main>
    </div>
  );
}
