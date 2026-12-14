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
          <h1 className="text-2xl font-bold tracking-tight text-ink flex items-center gap-2.5">
            <Layers className="w-6 h-6 text-accent-text" />
            Flashcards Công Thức &amp; Khái Niệm ({flashcards.length} Thẻ)
          </h1>
          <p className="text-sm text-ink-secondary mt-1">
            Nhấn thẻ hoặc phím{' '}
            <kbd className="px-1.5 py-0.5 rounded-md bg-subtle border border-line text-xs font-mono">
              Space
            </kbd>{' '}
            để lật; phím{' '}
            <kbd className="px-1.5 py-0.5 rounded-md bg-subtle border border-line text-xs font-mono">
              ←
            </kbd>{' '}
            <kbd className="px-1.5 py-0.5 rounded-md bg-subtle border border-line text-xs font-mono">
              →
            </kbd>{' '}
            để chuyển thẻ.
          </p>
        </div>

        <div className="flex items-center gap-2.5 text-xs font-semibold">
          <span className="px-3 py-1.5 rounded-xl bg-sage-soft text-sage border border-sage-border/70">
            Đã thuộc: {masteredTotal}/{flashcards.length} ({masteredPct}%)
          </span>
          <span className="px-3 py-1.5 rounded-xl bg-sand-soft text-sand border border-sand-border/70">
            Cần ôn: {reviewTotal}
          </span>
        </div>
      </div>

      {/* Mastery Progress Bar */}
      <div className="h-1.5 rounded-full bg-subtle overflow-hidden">
        <div
          className="h-full rounded-full bg-accent transition-all duration-300"
          style={{ width: `${masteredPct}%` }}
        />
      </div>

      {/* Filters */}
      <div className="surface-card p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <label htmlFor="fc-mod-filter" className="text-xs font-medium text-ink-muted">
              Chương:
            </label>
            <select
              id="fc-mod-filter"
              value={moduleFilter}
              onChange={(e) => setModuleFilter(e.target.value as ModuleId | 'all')}
              className="input-calm px-3 py-1.5 text-xs sm:text-sm font-medium"
            >
              <option value="all">
                Tất cả {modules.length} chương ({flashcards.length})
              </option>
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

          <div className="inline-flex rounded-xl bg-subtle border border-line p-1">
            {[
              { id: 'all', label: 'Tất cả' },
              { id: 'unmastered', label: 'Chưa thuộc / Cần ôn' },
              { id: 'mastered', label: 'Đã thuộc' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id as StatusFilter)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                  statusFilter === tab.id
                    ? 'bg-surface text-ink shadow-card border border-line'
                    : 'text-ink-secondary hover:text-ink border border-transparent'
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
          className="btn-secondary px-3.5 py-1.5 text-xs self-start lg:self-auto"
        >
          <Shuffle className="w-3.5 h-3.5 text-accent-text" />
          Xáo trộn bộ thẻ
        </button>
      </div>

      {/* Flashcard Stage */}
      {!currentCard ? (
        <div className="surface-card p-10 text-center space-y-3">
          <Sparkles className="w-9 h-9 text-sage mx-auto" />
          <div className="text-lg font-bold text-ink">Không có thẻ nào khớp bộ lọc hiện tại</div>
          <p className="text-sm text-ink-secondary">
            Bạn đã thuộc hết các thẻ trong bộ lọc này hoặc hãy chuyển sang tab "Tất cả".
          </p>
          <button
            type="button"
            onClick={() => {
              setModuleFilter('all');
              setStatusFilter('all');
            }}
            className="btn-primary px-4 py-2 text-xs"
          >
            Xem toàn bộ thẻ
          </button>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto space-y-5">
          <div className="flex items-center justify-between text-xs text-ink-muted">
            <div className="flex items-center gap-2">
              <span className="font-mono font-semibold text-ink">
                Thẻ {currentIndex + 1} / {filteredCards.length}
              </span>
              {currentMod && (
                <Link
                  to={`/module/${currentMod.id}`}
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-accent-soft text-accent-text border border-accent-border/60 font-medium hover:underline"
                >
                  <BookOpen className="w-3 h-3" />
                  Module {currentMod.number}
                </Link>
              )}
              {currentCardStatus === 'mastered' && (
                <span className="px-2 py-0.5 rounded-full bg-sage-soft text-sage border border-sage-border/70 font-medium">
                  Đã thuộc
                </span>
              )}
              {currentCardStatus === 'review' && (
                <span className="px-2 py-0.5 rounded-full bg-sand-soft text-sand border border-sand-border/70 font-medium">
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
                className="col-start-1 row-start-1 min-h-[340px] rounded-2xl bg-surface border border-line hover:border-accent/50 p-6 sm:p-8 shadow-card-hover flex flex-col justify-between transition-colors"
                style={{ backfaceVisibility: 'hidden' }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-subtle text-ink-secondary border border-line">
                    Mặt trước · Câu hỏi / Khái niệm
                  </span>
                  <RotateCw className="w-4 h-4 text-ink-muted" />
                </div>

                <div className="my-auto py-6 text-center space-y-4">
                  <h2 className="text-xl sm:text-2xl font-bold text-ink">
                    {currentCard.frontTitle}
                  </h2>
                  <div className="text-ink-secondary max-w-xl mx-auto">
                    <MathText text={currentCard.frontPrompt} className="[&>p]:my-0" />
                  </div>
                </div>

                <div className="text-center text-xs text-ink-muted font-medium">
                  Bấm vào thẻ để xem công thức &amp; giải thích
                </div>
              </div>

              {/* Back Face */}
              <div
                className="col-start-1 row-start-1 min-h-[340px] rounded-2xl bg-surface border border-accent-border p-6 sm:p-8 shadow-card-hover flex flex-col justify-between"
                style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-sage-soft text-sage border border-sage-border/70">
                    Mặt sau · Công thức &amp; Bản chất
                  </span>
                  <RotateCw className="w-4 h-4 text-accent-text" />
                </div>

                <div className="my-auto py-4 space-y-4">
                  {currentCard.backFormulaLatex && (
                    <div className="rounded-xl bg-subtle/80 border border-line px-4 py-3 overflow-x-auto text-center text-ink">
                      <InlineFormula latex={currentCard.backFormulaLatex} display />
                    </div>
                  )}
                  <div>
                    <MathText text={currentCard.backExplanation} className="[&>p]:my-1" />
                  </div>
                </div>

                <div className="text-center text-xs text-ink-muted font-medium">
                  Đánh dấu trạng thái bên dưới để theo dõi tiến độ ôn tập
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button type="button" onClick={goPrev} className="btn-secondary px-4 py-2.5 text-sm">
              <ChevronLeft className="w-4 h-4" />
              Trước
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleMarkStatus('review')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-sand-soft hover:bg-sand-border/50 text-sand border border-sand-border text-sm font-semibold transition-colors"
              >
                <RotateCw className="w-4 h-4" />
                Cần ôn lại
              </button>
              <button
                type="button"
                onClick={() => handleMarkStatus('mastered')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-sage-solid hover:opacity-90 text-white text-sm font-semibold transition-opacity"
              >
                <CheckCircle2 className="w-4 h-4" />
                Đã thuộc
              </button>
            </div>

            <button type="button" onClick={goNext} className="btn-secondary px-4 py-2.5 text-sm">
              Sau
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
