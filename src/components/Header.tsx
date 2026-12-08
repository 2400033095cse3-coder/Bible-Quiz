import React from 'react';

interface HeaderProps {
  scoreCorrect: number;
  scoreTotal: number;
  showMobileChaptersToggle: boolean;
  mobileRailOpen: boolean;
  onToggleMobileRail: () => void;
  onNavigateHome: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  scoreCorrect,
  scoreTotal,
  showMobileChaptersToggle,
  mobileRailOpen,
  onToggleMobileRail,
  onNavigateHome,
}) => {
  return (
    <header className="sticky top-0 z-20 bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin py-gutter-md flex items-center justify-between gap-gutter-md">
        <button
          type="button"
          onClick={onNavigateHome}
          className="flex items-center gap-gutter-sm text-left rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <div className="w-10 h-10 rounded bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              menu_book
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-headline-md text-light-on-surface leading-none">
              Vakyam
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Telugu Bible Chapter Quiz
            </span>
          </div>
        </button>

        <div className="flex items-center gap-gutter-md">
          <div className="hidden sm:flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full bg-light-surface-container border border-light-outline-variant">
            <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
            <span className="font-label text-label-sm text-light-on-surface-variant whitespace-nowrap">
              Session Score:
            </span>
            <span className="font-label text-label-sm text-light-primary tabular-nums whitespace-nowrap">
              {scoreCorrect} / {scoreTotal}
            </span>
          </div>

          {showMobileChaptersToggle && (
            <button
              type="button"
              onClick={onToggleMobileRail}
              aria-expanded={mobileRailOpen}
              aria-controls="book-selector-rail"
              className="lg:hidden inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm min-h-[44px] rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-lg whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                library_books
              </span>
              <span>Chapters</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
