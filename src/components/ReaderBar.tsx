import { BookOpen, ChevronLeft, ChevronRight, ScrollText } from 'lucide-react';
import { formatSpreadCounter } from '../utils/ezineLogic';

export interface SpreadMeta {
  id: string;
  shortLabel: string;
  title: string;
}

interface ReaderBarProps {
  readerMode: 'paged' | 'scroll';
  onModeChange: (mode: 'paged' | 'scroll') => void;
  spreads: SpreadMeta[];
  currentSpreadIndex: number;
  onSelectSpread: (index: number) => void;
  onPrevSpread: () => void;
  onNextSpread: () => void;
}

export function ReaderBar({
  readerMode,
  onModeChange,
  spreads,
  currentSpreadIndex,
  onSelectSpread,
  onPrevSpread,
  onNextSpread,
}: ReaderBarProps) {
  const activeSpread = spreads[currentSpreadIndex] ?? spreads[0];

  return (
    <div className="no-print bg-[#FAF8F4] border-b border-[#DFD8CA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div
            className="inline-flex rounded-md bg-[#F6F3EC] p-1 border border-[#DFD8CA]"
            role="group"
            aria-label="E-zine reading mode"
          >
            <button
              type="button"
              onClick={() => onModeChange('paged')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap min-h-[34px] ${
                readerMode === 'paged'
                  ? 'bg-[#132B38] text-[#FAF8F4]'
                  : 'text-[#526068] hover:text-[#132B38]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Page-by-Page</span>
            </button>
            <button
              type="button"
              onClick={() => onModeChange('scroll')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap min-h-[34px] ${
                readerMode === 'scroll'
                  ? 'bg-[#132B38] text-[#FAF8F4]'
                  : 'text-[#526068] hover:text-[#132B38]'
              }`}
            >
              <ScrollText className="w-3.5 h-3.5" />
              <span>Full Scroll</span>
            </button>
          </div>

          <div className="text-xs font-mono text-[#526068] tabular-nums flex items-center min-w-0">
            <span className="font-semibold text-[#132B38] shrink-0">
              Page {formatSpreadCounter(currentSpreadIndex, spreads.length)}
            </span>
            <span className="mx-2 shrink-0" aria-hidden="true">·</span>
            <span className="font-sans font-medium text-[#1A252B] truncate max-w-[180px] sm:max-w-[240px] xl:max-w-sm">
              {activeSpread.title}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between md:justify-end gap-2 shrink-0">
          <div className="hidden lg:flex items-center gap-1" role="tablist" aria-label="Jump to spread">
            {spreads.map((spread, idx) => {
              const isCurrent = idx === currentSpreadIndex;
              return (
                <button
                  key={spread.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Page ${idx + 1}: ${spread.title}`}
                  onClick={() => onSelectSpread(idx)}
                  className={`w-7 h-7 xl:w-8 xl:h-8 rounded text-xs font-mono font-medium transition-colors tabular-nums shrink-0 ${
                    isCurrent
                      ? 'bg-[#D96B57] text-[#FAF8F4]'
                      : 'text-[#526068] hover:bg-[#E8E2D5] hover:text-[#132B38]'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 ml-1">
            <button
              type="button"
              onClick={onPrevSpread}
              disabled={readerMode === 'paged' && currentSpreadIndex === 0}
              aria-label="Previous page"
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-md border border-[#DFD8CA] bg-[#FFFFFF] text-[#132B38] hover:bg-[#F6F3EC] disabled:opacity-40 disabled:cursor-not-allowed transition-colors min-h-[36px]"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Prev</span>
            </button>
            <button
              type="button"
              onClick={onNextSpread}
              disabled={readerMode === 'paged' && currentSpreadIndex === spreads.length - 1}
              aria-label="Next page"
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-md bg-[#132B38] text-[#FAF8F4] hover:bg-[#1E4052] disabled:opacity-40 disabled:cursor-not-allowed transition-colors min-h-[36px]"
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
