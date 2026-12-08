import React, { useState } from 'react';
import { BibleBook } from '../data/bibleBooks';
import { QuizQuestion } from '../data/quizData';

interface ChapterSummaryViewProps {
  book: BibleBook;
  chapter: number;
  questions: QuizQuestion[];
  answers: Record<string, number>;
  nextChapterLabel: string;
  onBackToQuiz: () => void;
  onRetryChapter: () => void;
  onStartNextChapter: () => void;
}

type ReviewFilter = 'all' | 'correct' | 'incorrect';

export const ChapterSummaryView: React.FC<ChapterSummaryViewProps> = ({
  book,
  chapter,
  questions,
  answers,
  nextChapterLabel,
  onBackToQuiz,
  onRetryChapter,
  onStartNextChapter,
}) => {
  const [activeFilter, setActiveFilter] = useState<ReviewFilter>('all');

  const reviewItems = questions.map((q, idx) => {
    const selectedIdx = answers[`${book.id}-${chapter}-${idx}`];
    const isAnswered = typeof selectedIdx === 'number';
    const isCorrect = isAnswered && selectedIdx === q.correctIndex;
    return {
      number: idx + 1,
      question: q.question,
      yourAnswer: isAnswered ? q.options[selectedIdx] : 'సమాధానం ఎంచుకోలేదు (Not answered)',
      correctAnswer: q.options[q.correctIndex],
      isAnswered,
      isCorrect,
      reference: q.reference,
      explanation: q.explanation,
    };
  });

  const correctCount = reviewItems.filter((item) => item.isCorrect).length;
  const incorrectCount = reviewItems.filter((item) => !item.isCorrect).length;
  const totalCount = reviewItems.length;
  const accuracyPct = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
  const allAnswered = reviewItems.every((item) => item.isAnswered);

  const filteredItems = reviewItems.filter((item) => {
    if (activeFilter === 'correct') return item.isCorrect;
    if (activeFilter === 'incorrect') return !item.isCorrect;
    return true;
  });

  return (
    <main className="flex-1 max-w-5xl w-full mx-auto px-gutter-md sm:px-page-margin py-gutter-lg lg:py-gutter-xl flex flex-col gap-gutter-lg">
      {/* Contextual Back Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-gutter-md">
        <button
          type="button"
          onClick={onBackToQuiz}
          className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:text-light-primary-container transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            arrow_back
          </span>
          <span>Back to Chapter Quiz</span>
        </button>

        <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container-highest text-light-on-surface font-label text-label-sm">
          {book.testament === 'OT' ? 'Old Testament' : 'New Testament'} • {book.english} {chapter}
        </span>
      </div>

      {/* Summary Hero Card */}
      <section
        aria-label="Chapter Completion Summary"
        className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg sm:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-secondary uppercase">
              {allAnswered ? 'Chapter Completed' : 'Chapter Review'}
            </span>
            <h1 className="font-telugu text-telugu-headline text-light-on-surface text-balance">
              {book.telugu} — అధ్యాయం {chapter}
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {book.english} Chapter {chapter} • Review your answers and Telugu scripture references below.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={onRetryChapter}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm min-h-[40px] rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                refresh
              </span>
              <span>Retry Chapter</span>
            </button>

            <button
              type="button"
              onClick={onStartNextChapter}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm min-h-[40px] rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap"
            >
              <span>{nextChapterLabel}</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>

        {/* 3-Column Metrics Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
          <div className="rounded bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Correct Answers
            </span>
            <span className="font-headline text-headline-lg text-light-primary tabular-nums">
              {correctCount} / {totalCount}
            </span>
          </div>

          <div className="rounded bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Chapter Accuracy
            </span>
            <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
              {accuracyPct}%
            </span>
          </div>

          <div className="rounded bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Verses Covered
            </span>
            <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
              {totalCount} {totalCount === 1 ? 'Verse' : 'Verses'}
            </span>
          </div>
        </div>
      </section>

      {/* Answer Review Filter & List */}
      <section className="flex flex-col gap-gutter-md" aria-label="Question by Question Answer Review">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Answer Review
          </h2>

          {/* Filter Tabs */}
          <div>
            <div
              role="tablist"
              aria-label="Filter reviewed questions"
              className="inline-flex gap-gutter-xs p-gutter-xs rounded bg-light-surface-container border border-light-outline-variant"
            >
              <button
                role="tab"
                type="button"
                aria-selected={activeFilter === 'all'}
                onClick={() => setActiveFilter('all')}
                className={`px-gutter-md py-gutter-xs rounded-sm font-label text-label-sm whitespace-nowrap transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                  activeFilter === 'all'
                    ? 'bg-light-surface-container-lowest text-light-primary shadow-sm'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                All ({totalCount})
              </button>
              <button
                role="tab"
                type="button"
                aria-selected={activeFilter === 'correct'}
                onClick={() => setActiveFilter('correct')}
                className={`px-gutter-md py-gutter-xs rounded-sm font-label text-label-sm whitespace-nowrap transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                  activeFilter === 'correct'
                    ? 'bg-light-surface-container-lowest text-light-primary shadow-sm'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                Correct ({correctCount})
              </button>
              <button
                role="tab"
                type="button"
                aria-selected={activeFilter === 'incorrect'}
                onClick={() => setActiveFilter('incorrect')}
                className={`px-gutter-md py-gutter-xs rounded-sm font-label text-label-sm whitespace-nowrap transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                  activeFilter === 'incorrect'
                    ? 'bg-light-surface-container-lowest text-light-primary shadow-sm'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                Needs Review ({incorrectCount})
              </button>
            </div>
          </div>
        </div>

        {/* Review Cards Stack */}
        {filteredItems.length === 0 ? (
          <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl text-center">
            <p className="font-body text-body-md text-light-on-surface-variant">
              {activeFilter === 'correct'
                ? 'No correct answers recorded in this chapter yet.'
                : 'Every question in this chapter was answered correctly.'}
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-gutter-md">
            {filteredItems.map((item) => (
              <article
                key={item.number}
                className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
              >
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                    Question {item.number}
                  </span>

                  <span
                    role="status"
                    className={`inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm ${
                      item.isCorrect
                        ? 'bg-success-container text-on-success-container'
                        : 'bg-light-error-container text-light-on-error-container'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                      {item.isCorrect ? 'check_circle' : 'cancel'}
                    </span>
                    <span>{item.isCorrect ? 'Correct' : 'Needs Review'}</span>
                  </span>
                </div>

                <h3 className="font-telugu text-telugu-question text-light-on-surface text-pretty">
                  {item.question}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                  <div
                    className={`rounded p-gutter-sm border flex flex-col gap-gutter-xs ${
                      item.isCorrect
                        ? 'bg-success-container border-success text-on-success-container'
                        : 'bg-light-error-container border-light-error text-light-on-error-container'
                    }`}
                  >
                    <span className="font-label text-label-sm">Your Answer</span>
                    <span className="font-telugu text-telugu-body">{item.yourAnswer}</span>
                  </div>

                  <div className="rounded p-gutter-sm border bg-light-surface-container-low border-light-outline-variant text-light-on-surface flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Correct Answer
                    </span>
                    <span className="font-telugu text-telugu-body">{item.correctAnswer}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-xs pt-gutter-sm border-t border-light-outline-variant">
                  <span className="font-telugu text-telugu-body text-light-on-surface-variant text-pretty">
                    {item.explanation}
                  </span>
                  <span className="font-telugu text-telugu-label text-light-secondary shrink-0">
                    {item.reference}
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
};
