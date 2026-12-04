import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  RotateCw,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import { flashcards } from '../data/flashcards';
import { modules, moduleMap } from '../data/modules';
import { FlashcardItem, ModuleId } from '../types/course';
import { useLearning } from '../context/LearningContext';
import { InlineFormula, MathText } from '../components/common/MathText';

type StatusFilter = 'all' | 'unmastered' | 'mastered';

export const FlashcardsPage: React.FC = () => {
  const { state, setFlashcardStatus } = useLearning();
  const [moduleFilter, setModuleFilter] = useState<ModuleId | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [shuffledOrder, setShuffledOrder] = useState<string[] | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const filteredCards = useMemo(() => {
    let list = flashcards.filter((card) => {
      if (moduleFilter !== 'all' && card.moduleId !== moduleFilter) return false;
      const st = state.flashcardStatus[card.id];
      if (statusFilter === 'unmastered' && st === 'mastered') return false;
      if (statusFilter === 'mastered' && st !== 'mastered') return false;
      return true;
    });

    if (shuffledOrder) {
      const rank = new Map(shuffledOrder.map((id, idx) => [id, idx]));
      list = [...list].sort((a, b) => (rank.get(a.id) ?? 0) - (rank.get(b.id) ?? 0));
    }
    return list;
  }, [moduleFilter, statusFilter, state.flashcardStatus, shuffledOrder]);

  // Keep currentIndex within bounds when filter changes
  useEffect(() => {
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [moduleFilter, statusFilter]);

  useEffect(() => {
    if (filteredCards.length > 0 && currentIndex >= filteredCards.length) {
      setCurrentIndex(filteredCards.length - 1);
      setIsFlipped(false);
    }
  }, [filteredCards.length, currentIndex]);

  const currentCard: FlashcardItem | undefined = filteredCards[currentIndex];

  const goPrev = () => {
    if (filteredCards.length === 0) return;
    setIsFlipped(false);
    setCurrentIndex((i) => (i - 1 + filteredCards.length) % filteredCards.length);
  };

  const goNext = () => {
    if (filteredCards.length === 0) return;
    setIsFlipped(false);
    setCurrentIndex((i) => (i + 1) % filteredCards.length);
  };

  // Keyboard shortcuts: Space / Enter to flip, Left / Right arrows to navigate
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || tag === 'button') {
        if (e.key === ' ' || e.key === 'Enter') return;
      }
      if (e.key === ' ' || e.key === 'Enter') {
        if (filteredCards.length > 0) {
          e.preventDefault();
          setIsFlipped((f) => !f);
        }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [filteredCards.length]);

  const handleShuffle = () => {
    const ids = flashcards.map((c) => c.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setShuffledOrder(ids);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const masteredTotal = flashcards.filter(
    (c) => state.flashcardStatus[c.id] === 'mastered'
  ).length;
  const reviewTotal = flashcards.filter(
    (c) => state.flashcardStatus[c.id] === 'review'
  ).length;
  const masteredPct =
    flashcards.length === 0 ? 0 : Math.round((masteredTotal / flashcards.length) * 100);

  const handleMarkStatus = (status: 'mastered' | 'review') => {
    if (!currentCard) return;
    setFlashcardStatus(currentCard.id, status);
    // Advance smoothly to next card if still available
    if (filteredCards.length > 1) {
      setIsFlipped(false);
      setCurrentIndex((i) => (i + 1) % filteredCards.length);
    }
  };

  const currentMod = currentCard ? moduleMap[currentCard.moduleId] : undefined;
  const currentCardStatus = currentCard ? state.flashcardStatus[currentCard.id] : undefined;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight flex items-center gap-2">
            <Layers className="w-6 h-6 text-violet-500" />
            Flashcards Công Thức & Khái Niệm ({flashcards.length} Thẻ)
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Nhấn vào thẻ hoặc phím <kbd className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-xs font-mono">Space</kbd> / <kbd className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-xs font-mono">Enter</kbd> để lật; phím mũi tên <kbd className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-xs font-mono">←</kbd> <kbd className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-xs font-mono">→</kbd> để chuyển thẻ.
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs font-semibold">
          <span className="px-3 py-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
            Đã thuộc: {masteredTotal}/{flashcards.length} ({masteredPct}%)
          </span>
          <span className="px-3 py-1.5 rounded-lg bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300">
            Cần ôn: {reviewTotal}
          </span>
        </div>
      </div>

      {/* Mastery Progress Bar */}
      <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-violet-500 to-emerald-500 transition-all duration-300"
          style={{ width: `${masteredPct}%` }}
        />
      </div>

      {/* Filters */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <label
              htmlFor="fc-mod-filter"
              className="text-xs font-semibold text-slate-500 dark:text-slate-400"
            >
              Chương:
            </label>
            <select
              id="fc-mod-filter"
              value={moduleFilter}
              onChange={(e) => setModuleFilter(e.target.value as ModuleId | 'all')}
              className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-1.5 text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-violet-500"
            >
              <option value="all">Tất cả 13 chương ({flashcards.length})</option>
              {modules.map((m) => {
                const cnt = flashcards.filter((c) => c.moduleId === m.id).length;
                return (
                  <option key={m.id} value={m.id}>
                    Module {m.number}: {m.title} ({cnt})
                  </option>
                );
              })}
            </select>
          </div>

          <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-1">
            {[
              { id: 'all', label: 'Tất cả' },
              { id: 'unmastered', label: 'Chưa thuộc / Cần ôn' },
              { id: 'mastered', label: 'Đã thuộc' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id as StatusFilter)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                  statusFilter === tab.id
                    ? 'bg-violet-600 text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={handleShuffle}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 self-start lg:self-auto"
        >
          <Shuffle className="w-3.5 h-3.5 text-violet-500" />
          Xáo trộn bộ thẻ
        </button>
      </div>

      {/* Flashcard Stage */}
      {!currentCard ? (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-10 text-center space-y-3">
          <Sparkles className="w-10 h-10 text-emerald-500 mx-auto" />
          <div className="text-lg font-bold">Không có thẻ nào khớp bộ lọc hiện tại!</div>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Bạn đã thuộc hết các thẻ trong bộ lọc này hoặc hãy chuyển sang tab "Tất cả".
          </p>
          <button
            type="button"
            onClick={() => {
              setModuleFilter('all');
              setStatusFilter('all');
            }}
            className="px-4 py-2 rounded-xl bg-violet-600 text-white text-xs font-bold"
          >
            Xem toàn bộ thẻ
          </button>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto space-y-5">
          {/* Card Counter & Link */}
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-800 dark:text-slate-200">
                Thẻ {currentIndex + 1} / {filteredCards.length}
              </span>
              {currentMod && (
                <Link
                  to={`/module/${currentMod.id}`}
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 font-semibold hover:underline"
                >
                  <BookOpen className="w-3 h-3" />
                  Module {currentMod.number}
                </Link>
              )}
              {currentCardStatus === 'mastered' && (
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-semibold">
                  Đã thuộc
                </span>
              )}
              {currentCardStatus === 'review' && (
                <span className="px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 font-semibold">
                  Cần ôn lại
                </span>
              )}
            </div>
            <span className="hidden sm:inline">Nhấp vào thẻ để lật mặt sau</span>
          </div>

          {/* 3D Flip Card */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => setIsFlipped((f) => !f)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setIsFlipped((f) => !f);
              }
            }}
            className="cursor-pointer select-none focus:outline-none"
            style={{ perspective: '1200px' }}
          >
            <div
              className="grid transition-transform duration-500 ease-out"
              style={{
                transformStyle: 'preserve-3d',
                transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
              }}
            >
              {/* Front Face */}
              <div
                className="col-start-1 row-start-1 min-h-[340px] rounded-2xl bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-950 border-2 border-slate-200 dark:border-slate-800 hover:border-violet-400 dark:hover:border-violet-600 p-6 sm:p-8 shadow-md flex flex-col justify-between"
                style={{ backfaceVisibility: 'hidden' }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-violet-100 dark:bg-violet-950/70 text-violet-700 dark:text-violet-300">
                    Mặt trước • Câu hỏi / Khái niệm
                  </span>
                  <RotateCw className="w-4 h-4 text-slate-400" />
                </div>

                <div className="my-auto py-6 text-center space-y-4">
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                    {currentCard.frontTitle}
                  </h2>
                  <div className="text-slate-700 dark:text-slate-300 max-w-xl mx-auto">
                    <MathText text={currentCard.frontPrompt} className="[&>p]:my-0" />
                  </div>
                </div>

                <div className="text-center text-xs text-slate-400 font-medium">
                  Bấm để xem công thức & giải thích
                </div>
              </div>

              {/* Back Face */}
              <div
                className="col-start-1 row-start-1 min-h-[340px] rounded-2xl bg-gradient-to-br from-indigo-50 via-white to-violet-50 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/40 border-2 border-violet-400 dark:border-violet-700 p-6 sm:p-8 shadow-md flex flex-col justify-between"
                style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300">
                    Mặt sau • Công thức & Bản chất
                  </span>
                  <RotateCw className="w-4 h-4 text-violet-400" />
                </div>

                <div className="my-auto py-4 space-y-4">
                  {currentCard.backFormulaLatex && (
                    <div className="rounded-xl bg-white dark:bg-slate-950/90 border border-indigo-200 dark:border-indigo-900 px-4 py-3 overflow-x-auto text-center">
                      <InlineFormula latex={currentCard.backFormulaLatex} display />
                    </div>
                  )}
                  <div className="text-slate-700 dark:text-slate-200">
                    <MathText text={currentCard.backExplanation} className="[&>p]:my-1" />
                  </div>
                </div>

                <div className="text-center text-xs text-slate-400 font-medium">
                  Đánh dấu trạng thái bên dưới để theo dõi tiến độ ôn tập
                </div>
              </div>
            </div>
          </div>

          {/* Controls: Prev / Status Buttons / Next */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={goPrev}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <ChevronLeft className="w-4 h-4" />
              Trước
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleMarkStatus('review')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 dark:bg-amber-950/60 dark:hover:bg-amber-900/60 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-800 text-sm font-bold transition-colors"
              >
                <RotateCw className="w-4 h-4" />
                Cần ôn lại
              </button>
              <button
                type="button"
                onClick={() => handleMarkStatus('mastered')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-sm transition-colors"
              >
                <CheckCircle2 className="w-4 h-4" />
                Đã thuộc
              </button>
            </div>

            <button
              type="button"
              onClick={goNext}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              Sau
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
