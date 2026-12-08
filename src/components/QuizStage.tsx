import React from 'react';
import { BibleBook } from '../data/bibleBooks';
import { QuizQuestion } from '../data/quizData';

interface QuizStageProps {
  book: BibleBook;
  chapter: number;
  questions: QuizQuestion[];
  questionIndex: number;
  answers: Record<string, number>;
  onSelectAnswer: (optionIndex: number) => void;
  onPrevQuestion: () => void;
  onNextQuestion: () => void;
  onResetChapter: () => void;
  onOpenSummary: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export const QuizStage: React.FC<QuizStageProps> = ({
  book,
  chapter,
  questions,
  questionIndex,
  answers,
  onSelectAnswer,
  onPrevQuestion,
  onNextQuestion,
  onResetChapter,
  onOpenSummary,
}) => {
  const safeIndex = questionIndex < questions.length ? questionIndex : 0;
  const currentQ = questions[safeIndex];
  const answerKey = `${book.id}-${chapter}-${safeIndex}`;
  const selectedIdx = answers[answerKey];
  const hasAnswered = typeof selectedIdx === 'number';
  const isCorrect = hasAnswered && selectedIdx === currentQ.correctIndex;
  const isLastQuestion = safeIndex === questions.length - 1;

  const answeredInChapter = questions.filter(
    (_, idx) => typeof answers[`${book.id}-${chapter}-${idx}`] === 'number'
  ).length;
  const allChapterAnswered = answeredInChapter === questions.length;
  const progressPct = Math.round(((safeIndex + 1) / questions.length) * 100);

  return (
    <section className="lg:col-span-8 flex flex-col gap-gutter-lg" aria-label="Active Chapter Quiz">
      {/* Chapter Context Banner */}
      <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container-highest text-light-on-surface font-label text-label-sm">
              {book.testament === 'OT' ? 'Old Testament' : 'New Testament'}
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              {book.english} • Chapter {chapter}
            </span>
          </div>
          <h1 className="font-telugu text-telugu-headline text-light-on-surface text-balance">
            {book.telugu} — అధ్యాయం {chapter}
          </h1>
        </div>

        <div className="flex items-center gap-gutter-sm shrink-0">
          {answeredInChapter > 0 && (
            <button
              type="button"
              onClick={onOpenSummary}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs min-h-[36px] rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-primary font-label text-label-sm hover:bg-light-surface-container transition-colors duration-state-change ease-state-change whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                fact_check
              </span>
              <span>Summary</span>
            </button>
          )}
          <span
            role="status"
            className="inline-flex items-center justify-center px-gutter-sm py-gutter-xs rounded-full bg-light-surface-variant text-light-on-surface-variant font-label text-label-sm tabular-nums"
          >
            {safeIndex + 1} / {questions.length}
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div
        className="w-full h-2 rounded-full bg-light-surface-container-high overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="h-2 rounded-full bg-light-primary transition-[width] duration-surface-enter ease-surface-enter"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Active Quiz Card */}
      <article className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg sm:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
        {/* Question Header */}
        <header className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
              Question
            </span>
            {hasAnswered && (
              <span
                role="status"
                className={`inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm ${
                  isCorrect
                    ? 'bg-success-container text-on-success-container'
                    : 'bg-light-error-container text-light-on-error-container'
                }`}
              >
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                  {isCorrect ? 'check_circle' : 'cancel'}
                </span>
                <span>{isCorrect ? 'Correct Answer' : 'Incorrect'}</span>
              </span>
            )}
          </div>

          <h2
            id="question-text"
            className="font-telugu text-telugu-question text-light-on-surface text-pretty"
          >
            {currentQ.question}
          </h2>
        </header>

        {/* 4 Answer Options */}
        <div
          className="grid grid-cols-1 gap-gutter-sm"
          role="radiogroup"
          aria-labelledby="question-text"
        >
          {currentQ.options.map((optText, idx) => {
            let rowClasses =
              'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low hover:border-light-primary cursor-pointer';
            let letterClasses = 'bg-light-surface-container text-light-on-surface';
            let statusIcon: 'check_circle' | 'cancel' | null = null;
            let statusIconColor = '';

            if (hasAnswered) {
              if (idx === currentQ.correctIndex) {
                rowClasses = 'bg-success-container border-success text-on-success-container';
                letterClasses = 'bg-success text-on-success';
                statusIcon = 'check_circle';
                statusIconColor = 'text-on-success-container';
              } else if (idx === selectedIdx) {
                rowClasses =
                  'bg-light-error-container border-light-error text-light-on-error-container';
                letterClasses = 'bg-light-error text-light-on-error';
                statusIcon = 'cancel';
                statusIconColor = 'text-light-on-error-container';
              } else {
                rowClasses =
                  'bg-light-surface-container-low border-light-outline-variant text-light-on-surface-variant opacity-75';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                role="radio"
                aria-checked={selectedIdx === idx}
                disabled={hasAnswered}
                onClick={() => onSelectAnswer(idx)}
                className={`w-full text-left rounded border p-gutter-md flex items-center gap-gutter-md transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${rowClasses}`}
              >
                <span
                  className={`w-8 h-8 rounded-full font-label text-label-lg flex items-center justify-center shrink-0 ${letterClasses}`}
                >
                  {OPTION_LETTERS[idx]}
                </span>
                <span className="flex-1 font-telugu text-telugu-body text-pretty">
                  {optText}
                </span>
                {statusIcon && (
                  <span
                    className={`material-symbols-outlined text-[20px] shrink-0 ${statusIconColor}`}
                    aria-hidden="true"
                  >
                    {statusIcon}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Instant Answer & Scripture Reference Box */}
        {hasAnswered && (
          <div className="rounded bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-sm text-light-primary">
                Scripture Answer &amp; Reference
              </span>
              <span className="font-telugu text-telugu-label text-light-secondary">
                {currentQ.reference}
              </span>
            </div>
            <p className="font-telugu text-telugu-body text-light-on-surface text-pretty">
              {currentQ.explanation}
            </p>
          </div>
        )}

        {/* Quiz Card Footer Controls */}
        <footer className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              disabled={safeIndex === 0}
              onClick={onPrevQuestion}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm min-h-[40px] rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change disabled:bg-light-surface-container disabled:text-light-on-surface-variant disabled:cursor-not-allowed whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_back
              </span>
              <span>Previous</span>
            </button>

            <button
              type="button"
              onClick={onResetChapter}
              aria-label="Reset chapter quiz"
              title="Reset chapter quiz"
              className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                refresh
              </span>
            </button>
          </div>

          <button
            type="button"
            onClick={isLastQuestion ? onOpenSummary : onNextQuestion}
            className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm min-h-[40px] rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap"
          >
            <span>
              {isLastQuestion
                ? allChapterAnswered
                  ? 'Finish & Review'
                  : 'Chapter Summary'
                : 'Next Question'}
            </span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </footer>
      </article>
    </section>
  );
};
