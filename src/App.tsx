import { useEffect, useMemo, useState } from 'react';
import { BookSelectorRail } from './components/BookSelectorRail';
import { ChapterSummaryView } from './components/ChapterSummaryView';
import { Header } from './components/Header';
import { QuizStage } from './components/QuizStage';
import { BIBLE_BOOKS, Testament } from './data/bibleBooks';
import { getChapterQuestions } from './data/quizData';

type AppView = 'quiz' | 'summary';

interface PersistedState {
  testament: Testament;
  bookId: string;
  chapter: number;
  answers: Record<string, number>;
}

const STORAGE_KEY = 'vakyam_quiz_state_v1';

function loadPersistedState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { testament: 'OT', bookId: 'genesis', chapter: 1, answers: {} };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const validBook = BIBLE_BOOKS.find((b) => b.id === parsed.bookId);
    const book = validBook ?? BIBLE_BOOKS[0];
    const chapter =
      typeof parsed.chapter === 'number' &&
      parsed.chapter >= 1 &&
      parsed.chapter <= book.chapters
        ? parsed.chapter
        : 1;
    const answers =
      parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {};
    return {
      testament: book.testament,
      bookId: book.id,
      chapter,
      answers,
    };
  } catch {
    return { testament: 'OT', bookId: 'genesis', chapter: 1, answers: {} };
  }
}

export default function App() {
  const initial = useMemo(() => loadPersistedState(), []);
  const [testament, setTestament] = useState<Testament>(initial.testament);
  const [bookId, setBookId] = useState<string>(initial.bookId);
  const [chapter, setChapter] = useState<number>(initial.chapter);
  const [questionIndex, setQuestionIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, number>>(initial.answers);
  const [view, setView] = useState<AppView>('quiz');
  const [mobileRailOpen, setMobileRailOpen] = useState<boolean>(false);

  const currentBook = useMemo(
    () => BIBLE_BOOKS.find((b) => b.id === bookId) ?? BIBLE_BOOKS[0],
    [bookId]
  );

  const questions = useMemo(
    () => getChapterQuestions(currentBook.id, chapter),
    [currentBook.id, chapter]
  );

  // Derive accurate session score directly from stored answers
  const { scoreCorrect, scoreTotal } = useMemo(() => {
    let correct = 0;
    let total = 0;
    for (const [key, selectedIdx] of Object.entries(answers)) {
      if (typeof selectedIdx !== 'number') continue;
      const lastDash = key.lastIndexOf('-');
      const secondLastDash = key.lastIndexOf('-', lastDash - 1);
      if (lastDash === -1 || secondLastDash === -1) continue;

      const bId = key.slice(0, secondLastDash);
      const ch = Number(key.slice(secondLastDash + 1, lastDash));
      const qIdx = Number(key.slice(lastDash + 1));

      const chapterQs = getChapterQuestions(bId, ch);
      const q = chapterQs[qIdx];
      if (!q) continue;

      total += 1;
      if (selectedIdx === q.correctIndex) {
        correct += 1;
      }
    }
    return { scoreCorrect: correct, scoreTotal: total };
  }, [answers]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ testament, bookId, chapter, answers })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [testament, bookId, chapter, answers]);

  const handleSelectTestament = (nextTestament: Testament) => {
    setTestament(nextTestament);
    const firstBook = BIBLE_BOOKS.find((b) => b.testament === nextTestament);
    if (firstBook) {
      setBookId(firstBook.id);
      setChapter(1);
      setQuestionIndex(0);
    }
  };

  const handleSelectBook = (nextBookId: string) => {
    const targetBook = BIBLE_BOOKS.find((b) => b.id === nextBookId);
    if (targetBook) {
      setTestament(targetBook.testament);
      setBookId(targetBook.id);
      setChapter(1);
      setQuestionIndex(0);
    }
  };

  const handleSelectChapter = (nextChapter: number) => {
    setChapter(nextChapter);
    setQuestionIndex(0);
    setMobileRailOpen(false);
  };

  const handleSelectAnswer = (optionIndex: number) => {
    const safeIdx = questionIndex < questions.length ? questionIndex : 0;
    const key = `${currentBook.id}-${chapter}-${safeIdx}`;
    if (typeof answers[key] === 'number') return;
    setAnswers((prev) => ({
      ...prev,
      [key]: optionIndex,
    }));
  };

  const handlePrevQuestion = () => {
    setQuestionIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNextQuestion = () => {
    if (questionIndex < questions.length - 1) {
      setQuestionIndex((prev) => prev + 1);
    }
  };

  const handleResetChapter = () => {
    setAnswers((prev) => {
      const next = { ...prev };
      questions.forEach((_, idx) => {
        delete next[`${currentBook.id}-${chapter}-${idx}`];
      });
      return next;
    });
    setQuestionIndex(0);
    setView('quiz');
  };

  const nextChapterTarget = useMemo(() => {
    if (chapter < currentBook.chapters) {
      return {
        book: currentBook,
        chapter: chapter + 1,
        label: `Start Chapter ${chapter + 1}`,
      };
    }
    const currentIndex = BIBLE_BOOKS.findIndex((b) => b.id === currentBook.id);
    const nextBook = BIBLE_BOOKS[(currentIndex + 1) % BIBLE_BOOKS.length];
    return {
      book: nextBook,
      chapter: 1,
      label: `Start ${nextBook.english} 1`,
    };
  }, [currentBook, chapter]);

  const handleStartNextChapter = () => {
    setTestament(nextChapterTarget.book.testament);
    setBookId(nextChapterTarget.book.id);
    setChapter(nextChapterTarget.chapter);
    setQuestionIndex(0);
    setView('quiz');
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      <Header
        scoreCorrect={scoreCorrect}
        scoreTotal={scoreTotal}
        showMobileChaptersToggle={view === 'quiz'}
        mobileRailOpen={mobileRailOpen}
        onToggleMobileRail={() => setMobileRailOpen((prev) => !prev)}
        onNavigateHome={() => setView('quiz')}
      />

      {view === 'quiz' ? (
        <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md sm:px-page-margin py-gutter-lg lg:py-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
            <BookSelectorRail
              testament={testament}
              selectedBookId={currentBook.id}
              selectedChapter={chapter}
              answers={answers}
              mobileOpen={mobileRailOpen}
              onSelectTestament={handleSelectTestament}
              onSelectBook={handleSelectBook}
              onSelectChapter={handleSelectChapter}
            />

            <QuizStage
              book={currentBook}
              chapter={chapter}
              questions={questions}
              questionIndex={questionIndex}
              answers={answers}
              onSelectAnswer={handleSelectAnswer}
              onPrevQuestion={handlePrevQuestion}
              onNextQuestion={handleNextQuestion}
              onResetChapter={handleResetChapter}
              onOpenSummary={() => setView('summary')}
            />
          </div>
        </main>
      ) : (
        <ChapterSummaryView
          book={currentBook}
          chapter={chapter}
          questions={questions}
          answers={answers}
          nextChapterLabel={nextChapterTarget.label}
          onBackToQuiz={() => setView('quiz')}
          onRetryChapter={handleResetChapter}
          onStartNextChapter={handleStartNextChapter}
        />
      )}
    </div>
  );
}
