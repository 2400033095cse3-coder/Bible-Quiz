import React from 'react';
import { BIBLE_BOOKS, BibleBook, Testament } from '../data/bibleBooks';
import { QUIZ_DATA, getChapterQuestions } from '../data/quizData';

interface BookSelectorRailProps {
  testament: Testament;
  selectedBookId: string;
  selectedChapter: number;
  answers: Record<string, number>;
  mobileOpen: boolean;
  onSelectTestament: (testament: Testament) => void;
  onSelectBook: (bookId: string) => void;
  onSelectChapter: (chapter: number) => void;
}

export const BookSelectorRail: React.FC<BookSelectorRailProps> = ({
  testament,
  selectedBookId,
  selectedChapter,
  answers,
  mobileOpen,
  onSelectTestament,
  onSelectBook,
  onSelectChapter,
}) => {
  const filteredBooks = BIBLE_BOOKS.filter((book) => book.testament === testament);
  const currentBook: BibleBook =
    BIBLE_BOOKS.find((b) => b.id === selectedBookId) ?? BIBLE_BOOKS[0];

  const isChapterCompleted = (bookId: string, ch: number) => {
    const questions = getChapterQuestions(bookId, ch);
    return questions.every((_, idx) => typeof answers[`${bookId}-${ch}-${idx}`] === 'number');
  };

  return (
    <aside
      id="book-selector-rail"
      aria-label="Bible Book and Chapter Selector"
      className={`${
        mobileOpen ? 'block' : 'hidden'
      } lg:block lg:col-span-4 rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg`}
    >
      <div className="flex flex-col gap-gutter-lg">
        <div className="flex items-center justify-between gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Browse Chapters
          </h2>
          <span className="font-label text-label-sm text-light-on-surface-variant whitespace-nowrap">
            66 Books
          </span>
        </div>

        {/* Testament Tabs */}
        <div>
          <div
            role="tablist"
            aria-label="Bible Testaments"
            className="grid grid-cols-2 gap-gutter-xs p-gutter-xs rounded bg-light-surface-container border border-light-outline-variant"
          >
            <button
              role="tab"
              type="button"
              id="tab-old-testament"
              aria-selected={testament === 'OT'}
              aria-controls="panel-books"
              onClick={() => onSelectTestament('OT')}
              className={`px-gutter-sm py-gutter-sm min-h-[40px] rounded-sm font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                testament === 'OT'
                  ? 'bg-light-surface-container-lowest text-light-primary shadow-sm'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              Old Testament
            </button>
            <button
              role="tab"
              type="button"
              id="tab-new-testament"
              aria-selected={testament === 'NT'}
              aria-controls="panel-books"
              onClick={() => onSelectTestament('NT')}
              className={`px-gutter-sm py-gutter-sm min-h-[40px] rounded-sm font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                testament === 'NT'
                  ? 'bg-light-surface-container-lowest text-light-primary shadow-sm'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              New Testament
            </button>
          </div>
        </div>

        {/* Book Selector List */}
        <div
          id="panel-books"
          role="tabpanel"
          aria-labelledby={testament === 'OT' ? 'tab-old-testament' : 'tab-new-testament'}
          className="flex flex-col gap-gutter-sm"
        >
          <div className="flex items-center justify-between">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Select Book (Telugu)
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
              {testament === 'OT' ? '39 Books' : '27 Books'}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-gutter-xs max-h-[240px] overflow-y-auto pr-gutter-xs">
            {filteredBooks.map((book) => {
              const active = book.id === selectedBookId;
              return (
                <button
                  key={book.id}
                  type="button"
                  onClick={() => onSelectBook(book.id)}
                  className={`w-full text-left px-gutter-md py-gutter-sm rounded border transition-colors duration-state-change ease-state-change flex items-center justify-between gap-gutter-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                    active
                      ? 'bg-light-primary text-light-on-primary border-light-primary'
                      : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:bg-light-surface-container'
                  }`}
                >
                  <div className="flex flex-col min-w-0">
                    <span className="font-telugu text-telugu-label truncate">
                      {book.telugu}
                    </span>
                    <span
                      className={`font-body text-body-sm truncate ${
                        active ? 'text-light-on-primary opacity-90' : 'text-light-on-surface-variant'
                      }`}
                    >
                      {book.english}
                    </span>
                  </div>
                  <span
                    className={`font-label text-label-sm tabular-nums shrink-0 ${
                      active ? 'text-light-on-primary' : 'text-light-on-surface-variant'
                    }`}
                  >
                    {book.chapters} Ch
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Chapter Number Grid */}
        <div className="flex flex-col gap-gutter-sm pt-gutter-md border-t border-light-outline-variant">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Select Chapter
            </span>
            <span className="font-label text-label-sm text-light-primary tabular-nums">
              {currentBook.chapters} {currentBook.chapters === 1 ? 'Chapter' : 'Chapters'}
            </span>
          </div>

          <div className="grid grid-cols-6 sm:grid-cols-8 lg:grid-cols-6 gap-gutter-xs max-h-[220px] overflow-y-auto pr-gutter-xs">
            {Array.from({ length: currentBook.chapters }, (_, i) => i + 1).map((ch) => {
              const active = ch === selectedChapter;
              const completed = isChapterCompleted(currentBook.id, ch);
              const hasCuratedQuiz = Boolean(QUIZ_DATA[`${currentBook.id}-${ch}`]);

              return (
                <button
                  key={ch}
                  type="button"
                  onClick={() => onSelectChapter(ch)}
                  title={
                    hasCuratedQuiz
                      ? `${currentBook.english} Chapter ${ch} (Featured Quiz)`
                      : `${currentBook.english} Chapter ${ch}`
                  }
                  className={`relative h-9 rounded-sm font-label text-label-sm tabular-nums border transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                    active
                      ? 'bg-light-primary text-light-on-primary border-light-primary'
                      : completed
                      ? 'bg-success-container text-on-success-container border-success'
                      : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:border-light-primary hover:bg-light-surface-container'
                  }`}
                >
                  {ch}
                  {hasCuratedQuiz && !active && (
                    <span
                      className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </aside>
  );
};
