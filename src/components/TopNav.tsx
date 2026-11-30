import { Download, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface TopNavProps {
  activeChapterId: string;
  progress: number;
  onNavigate: (id: string) => void;
  onExportPdf: () => void;
}

const NAV_LINKS = [
  { id: 'evidence', label: 'Evidence' },
  { id: 'interviews', label: 'Interviews' },
  { id: 'rogerian-lens', label: 'Rogerian Lens' },
  { id: 'pathway', label: 'The Pathway' },
  { id: 'sources', label: 'Sources' },
];

export function TopNav({ activeChapterId, progress, onNavigate, onExportPdf }: TopNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F6F3EC]/95 backdrop-blur-sm border-b border-[#DFD8CA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('top');
          }}
          className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-[#132B38] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2A7B76]"
        >
          The Campus Care Gap
        </a>

        <nav
          aria-label="Primary sections"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#526068]"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeChapterId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2A7B76] ${
                  isActive
                    ? 'text-[#132B38] border-[#D96B57]'
                    : 'border-transparent hover:text-[#132B38] hover:border-[#DFD8CA]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onExportPdf}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold tracking-wide bg-[#132B38] text-[#FAF8F4] rounded-md hover:bg-[#1E4052] transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A7B76]"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#DFD8CA] text-[#132B38] hover:bg-[#FAF8F4] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A7B76]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#DFD8CA] bg-[#FAF8F4] px-4 py-4">
          <nav aria-label="Mobile sections" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                className="px-3 py-3 text-sm font-medium text-[#132B38] rounded-md hover:bg-[#F6F3EC] min-h-[44px] flex items-center"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onExportPdf();
              }}
              className="mt-2 w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold bg-[#132B38] text-[#FAF8F4] rounded-md hover:bg-[#1E4052] min-h-[44px]"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </button>
          </nav>
        </div>
      )}

      <div className="h-[2px] w-full bg-[#DFD8CA]/60" aria-hidden="true">
        <div
          className="h-full bg-[#D96B57] transition-transform duration-150 origin-left"
          style={{ transform: `scaleX(${progress / 100})` }}
        />
      </div>
    </header>
  );
}
