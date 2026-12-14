import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Eye,
  EyeOff,
  FileCheck2,
  HelpCircle,
  Layers,
  Lightbulb,
  ListChecks,
  Pause,
  Play,
  Printer,
  RotateCcw,
  Shuffle,
  Sparkles,
  Target,
  Timer,
  XCircle,
} from 'lucide-react';
import {
  allFinalExamExercises,
  finalExamExerciseMap,
  finalExamTopics,
  presetMockExams,
} from '../data/finalExam';
import { moduleMap } from '../data/modules';
import { FinalExamExercise, FinalExamPart } from '../types/finalExam';
import { InlineFormula, MathText } from '../components/common/MathText';
import { useLearning } from '../context/LearningContext';

type PageTab = 'topics' | 'mock';

function parseNumericAnswer(raw: string): number | null {
  const normalized = raw.trim().replace(/\s+/g, '').replace(',', '.');
  if (!normalized) return null;
  if (normalized.includes('/')) {
    const [aStr, bStr] = normalized.split('/');
    const a = Number(aStr);
    const b = Number(bStr);
    if (!Number.isNaN(a) && !Number.isNaN(b) && b !== 0) {
      return a / b;
    }
    return null;
  }
  const n = Number(normalized);
  return Number.isNaN(n) ? null : n;
}

function formatClock(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

interface EssayExerciseCardProps {
  exercise: FinalExamExercise;
  questionPrefix?: string;
  topicLabel?: string;
  subTypeLabel?: string;
  forceHideSolutions?: boolean;
}

const EssayExerciseCard: React.FC<EssayExerciseCardProps> = ({
  exercise,
  questionPrefix,
  topicLabel,
  subTypeLabel,
  forceHideSolutions = false,
}) => {
  const { state, recordSubQuestionResult } = useLearning();
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<Record<string, { checked: boolean; correct: boolean }>>(
    {}
  );
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (forceHideSolutions) {
      setOpenSolutions({});
      setOpenHints({});
    }
  }, [forceHideSolutions]);

  const allSolutionsOpen = exercise.parts.every((p) => Boolean(openSolutions[p.id]));

  const toggleAllSolutions = () => {
    const next = !allSolutionsOpen;
    const map: Record<string, boolean> = {};
    for (const p of exercise.parts) {
      map[p.id] = next;
    }
    setOpenSolutions(map);
  };

  const checkPart = (part: FinalExamPart) => {
    const raw = (inputs[part.id] ?? state.solvedSubQuestions[part.id]?.answer ?? '').trim();

    if (part.checkType === 'self_check') {
      const alreadyDone = Boolean(state.solvedSubQuestions[part.id]?.correct);
      const nextCorrect = !alreadyDone;
      setFeedback((p) => ({ ...p, [part.id]: { checked: true, correct: nextCorrect } }));
      recordSubQuestionResult(part.id, nextCorrect ? 'Đã tự giải tự luận' : '', nextCorrect);
      return;
    }

    if (part.checkType === 'number') {
      const numVal = parseNumericAnswer(raw);
      if (numVal === null) {
        setFeedback((p) => ({ ...p, [part.id]: { checked: true, correct: false } }));
        return;
      }
      const tol = part.tolerance ?? 0.01;
      const targets = [
        ...(part.expectedValue !== undefined ? [part.expectedValue] : []),
        ...(part.alternateValues ?? []),
      ];
      const ok = targets.some(
        (t) => Math.abs(numVal - t) <= Math.max(tol, Math.abs(t) * 0.015)
      );
      setFeedback((p) => ({ ...p, [part.id]: { checked: true, correct: ok } }));
      recordSubQuestionResult(part.id, raw, ok);
      return;
    }

    if (part.checkType === 'text') {
      const clean = (s: string) => s.toLowerCase().replace(/\s+/g, '');
      const ok = part.expectedText ? clean(raw) === clean(part.expectedText) : raw.length > 0;
      setFeedback((p) => ({ ...p, [part.id]: { checked: true, correct: ok } }));
      recordSubQuestionResult(part.id, raw, ok);
    }
  };

  const solvedCount = exercise.parts.filter((p) => state.solvedSubQuestions[p.id]?.correct).length;

  return (
    <article className="surface-card overflow-hidden">
      {/* Exercise Header */}
      <div className="px-5 py-4 bg-subtle/50 border-b border-line flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1.5 min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md text-xs font-mono font-semibold bg-accent text-white">
              {questionPrefix ?? exercise.code}
            </span>
            {topicLabel && (
              <span className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-accent-soft text-accent-text border border-accent-border/60">
                {topicLabel}
              </span>
            )}
            {subTypeLabel && (
              <span className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-subtle text-ink-secondary border border-line">
                {subTypeLabel}
              </span>
            )}
            <span
              className={`px-2 py-0.5 rounded-md text-[11px] font-medium border ${
                exercise.difficulty === 'hard'
                  ? 'bg-clay-soft text-clay border-clay-border/70'
                  : 'bg-sand-soft text-sand border-sand-border/70'
              }`}
            >
              {exercise.difficulty === 'hard' ? 'Vận dụng cao' : 'Chuẩn đề thi'}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-ink-muted">
              <Clock className="w-3.5 h-3.5" />~{exercise.estimatedMinutes}p
            </span>
            <span className="text-xs font-medium text-sage">
              · {solvedCount}/4 ý hoàn thành
            </span>
          </div>
          <h4 className="text-base sm:text-[17px] font-bold text-ink">{exercise.title}</h4>
          <div className="flex flex-wrap gap-1.5">
            {exercise.tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] px-2 py-0.5 rounded-md bg-surface text-ink-muted border border-line"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={toggleAllSolutions}
          className="no-print btn-secondary px-3 py-1.5 text-xs shrink-0"
        >
          {allSolutionsOpen ? (
            <>
              <EyeOff className="w-3.5 h-3.5" />
              Ẩn toàn bộ lời giải
            </>
          ) : (
            <>
              <Eye className="w-3.5 h-3.5" />
              Mở toàn bộ lời giải (4 ý)
            </>
          )}
        </button>
      </div>

      {/* Statement + 4 Parts */}
      <div className="p-5 sm:p-6 space-y-5">
        <div className="rounded-xl bg-subtle/60 border border-line p-4 sm:p-5">
          <MathText text={exercise.statement} />
        </div>

        <div className="space-y-3.5">
          {exercise.parts.map((part) => {
            const saved = state.solvedSubQuestions[part.id];
            const fb = feedback[part.id];
            const isCorrect = fb ? fb.correct : Boolean(saved?.correct);
            const showChecked = fb?.checked || Boolean(saved?.correct);
            const hintOpen = Boolean(openHints[part.id]);
            const solOpen = Boolean(openSolutions[part.id]);

            const resolvedKind =
              part.kind ?? (part.checkType === 'number' ? 'calculation' : 'theory');
            const badgeMeta =
              resolvedKind === 'calculation'
                ? {
                    label: 'Tính toán',
                    cls: 'bg-mist-soft text-mist border-mist-border/70',
                  }
                : resolvedKind === 'proof'
                ? {
                    label: 'Chứng minh',
                    cls: 'bg-sand-soft text-sand border-sand-border/70',
                  }
                : {
                    label: 'Lý thuyết',
                    cls: 'bg-accent-soft text-accent-text border-accent-border/70',
                  };

            return (
              <div
                key={part.id}
                className={`rounded-xl border p-4 space-y-3 transition-colors ${
                  isCorrect
                    ? 'border-sage-border bg-sage-soft/35'
                    : 'border-line bg-surface'
                }`}
              >
                {/* Part prompt */}
                <div className="flex items-start gap-2.5">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 flex-shrink-0 mt-0.5">
                    <span
                      className={`px-2 py-0.5 rounded-md text-xs font-mono font-bold text-center ${
                        isCorrect
                          ? 'bg-sage-solid text-white'
                          : 'bg-subtle text-ink border border-line'
                      }`}
                    >
                      {part.label}
                    </span>
                    <span
                      className={`px-1.5 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wide border ${badgeMeta.cls}`}
                    >
                      {badgeMeta.label}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <MathText text={part.prompt} />
                  </div>
                </div>

                {/* Controls */}
                <div className="no-print flex flex-wrap items-center gap-2 pt-1">
                  {part.checkType !== 'self_check' ? (
                    <>
                      <input
                        type="text"
                        value={inputs[part.id] ?? saved?.answer ?? ''}
                        onChange={(e) =>
                          setInputs((prev) => ({ ...prev, [part.id]: e.target.value }))
                        }
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') checkPart(part);
                        }}
                        placeholder={
                          part.unitOrFormatHint ?? 'Nhập đáp số kiểm tra (vd: 0.75 hoặc 3/4)'
                        }
                        className="input-calm flex-1 min-w-[210px] max-w-sm px-3 py-1.5 text-sm font-mono"
                      />
                      <button
                        type="button"
                        onClick={() => checkPart(part)}
                        className="btn-primary px-3.5 py-1.5 text-xs"
                      >
                        Kiểm tra đáp số
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => checkPart(part)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                        isCorrect
                          ? 'bg-sage-solid text-white hover:opacity-90'
                          : 'bg-accent text-white hover:bg-accent-hover'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {isCorrect ? 'Đã tự giải xong (Bỏ đánh dấu)' : 'Đánh dấu đã tự trình bày xong'}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      setOpenHints((prev) => ({ ...prev, [part.id]: !prev[part.id] }))
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-sand-soft/80 text-sand border border-sand-border/80 text-xs font-medium hover:bg-sand-soft transition-colors"
                  >
                    <Lightbulb className="w-3.5 h-3.5" />
                    {hintOpen ? 'Ẩn gợi ý' : 'Gợi ý hướng làm'}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setOpenSolutions((prev) => ({ ...prev, [part.id]: !prev[part.id] }))
                    }
                    className="btn-soft px-3 py-1.5 text-xs"
                  >
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform ${solOpen ? 'rotate-180' : ''}`}
                    />
                    {solOpen ? 'Ẩn hướng dẫn giải' : 'Hướng dẫn giải chi tiết'}
                  </button>
                </div>

                {/* Feedback */}
                {showChecked && part.checkType !== 'self_check' && (
                  <div
                    className={`no-print flex items-center gap-2 text-xs font-medium ${
                      isCorrect ? 'text-sage' : 'text-clay'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        Chính xác! Đáp số khớp hoàn toàn với hướng dẫn chấm.
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" />
                        Chưa khớp đáp số chuẩn. Hãy xem gợi ý công thức hoặc mở hướng dẫn giải từng bước để đối chiếu.
                      </>
                    )}
                  </div>
                )}

                {/* Hint Drawer */}
                {hintOpen && (
                  <div className="callout-sand text-sm">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-sand mb-1">
                      Gợi ý công thức &amp; hướng làm
                    </div>
                    <MathText text={part.hint} />
                  </div>
                )}

                {/* Step-by-Step Solution Drawer */}
                {solOpen && (
                  <div className="callout-sage text-sm">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-sage mb-1.5">
                      Hướng dẫn giải chi tiết từng bước
                    </div>
                    <MathText text={part.solution} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </article>
  );
};

function generateRandom5x4Ids(): [string, string, string, string, string] {
  const shuffledTopics = [...finalExamTopics].sort(() => Math.random() - 0.5).slice(0, 5);
  const picked = shuffledTopics.map((topic) => {
    const pool = topic.subTypes.flatMap((st) => st.exercises);
    return pool[Math.floor(Math.random() * pool.length)].id;
  });
  return picked as [string, string, string, string, string];
}

export const FinalExamPage: React.FC = () => {
  const { state, toggleSectionComplete } = useLearning();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialTab = searchParams.get('mode') === 'mock' ? 'mock' : 'topics';
  const [activeTab, setActiveTab] = useState<PageTab>(initialTab);

  const urlTopicId = searchParams.get('topic');
  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    finalExamTopics.some((t) => t.id === urlTopicId) ? String(urlTopicId) : finalExamTopics[0].id
  );
  const [subTypeFilter, setSubTypeFilter] = useState<string>('all');
  const [openTheoryQAs, setOpenTheoryQAs] = useState<Record<string, boolean>>({});

  // Mock Exam state
  const [selectedPresetId, setSelectedPresetId] = useState<string>(presetMockExams[0].id);
  const [mockExerciseIds, setMockExerciseIds] = useState<string[]>(presetMockExams[0].exerciseIds);
  const [isRandomMock, setIsRandomMock] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(90 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [hideSignal, setHideSignal] = useState(false);

  useEffect(() => {
    const t = searchParams.get('topic');
    if (t && finalExamTopics.some((item) => item.id === t)) {
      setSelectedTopicId(t);
      setActiveTab('topics');
      setSubTypeFilter('all');
    }
    if (searchParams.get('mode') === 'mock') {
      setActiveTab('mock');
    }
  }, [searchParams]);

  useEffect(() => {
    if (!timerRunning || secondsLeft <= 0) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, secondsLeft]);

  const activeTopic = useMemo(
    () => finalExamTopics.find((t) => t.id === selectedTopicId) ?? finalExamTopics[0],
    [selectedTopicId]
  );

  const topicStats = useMemo(() => {
    const map: Record<string, { done: number; total: number; pct: number }> = {};
    let grandDone = 0;
    let grandTotal = 0;

    for (const topic of finalExamTopics) {
      const parts = topic.subTypes.flatMap((st) => st.exercises.flatMap((ex) => ex.parts));
      const done = parts.filter((p) => state.solvedSubQuestions[p.id]?.correct).length;
      const total = parts.length;
      grandDone += done;
      grandTotal += total;
      map[topic.id] = {
        done,
        total,
        pct: total === 0 ? 0 : Math.round((done / total) * 100),
      };
    }

    return {
      byTopic: map,
      grandDone,
      grandTotal,
      grandPct: grandTotal === 0 ? 0 : Math.round((grandDone / grandTotal) * 100),
    };
  }, [state.solvedSubQuestions]);

  const visibleSubTypes = useMemo(() => {
    if (subTypeFilter === 'all') return activeTopic.subTypes;
    return activeTopic.subTypes.filter((st) => st.id === subTypeFilter);
  }, [activeTopic, subTypeFilter]);

  const handleSelectTopic = (topicId: string) => {
    setSelectedTopicId(topicId);
    setSubTypeFilter('all');
    setSearchParams({ topic: topicId }, { replace: true });
  };

  const handleSelectPreset = (presetId: string) => {
    const preset = presetMockExams.find((p) => p.id === presetId) ?? presetMockExams[0];
    setSelectedPresetId(preset.id);
    setMockExerciseIds(preset.exerciseIds);
    setIsRandomMock(false);
    setSecondsLeft(preset.durationMinutes * 60);
    setTimerRunning(false);
    setHideSignal((v) => !v);
  };

  const handleGenerateRandomMock = () => {
    setMockExerciseIds(generateRandom5x4Ids());
    setIsRandomMock(true);
    setSecondsLeft(90 * 60);
    setTimerRunning(false);
    setHideSignal((v) => !v);
  };

  const mockItems = useMemo(
    () =>
      mockExerciseIds
        .map((id) => finalExamExerciseMap[id])
        .filter((item): item is NonNullable<typeof item> => Boolean(item)),
    [mockExerciseIds]
  );

  const mockScore = useMemo(() => {
    const parts = mockItems.flatMap((it) => it.exercise.parts);
    const done = parts.filter((p) => state.solvedSubQuestions[p.id]?.correct).length;
    return {
      done,
      total: parts.length,
      score10: ((done / Math.max(1, parts.length)) * 10).toFixed(1),
    };
  }, [mockItems, state.solvedSubQuestions]);

  return (
    <div className="space-y-7">
      {/* Calm Studio Header */}
      <section className="surface-card relative overflow-hidden p-6 sm:p-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-accent/10 blur-3xl"
        />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-3xl space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-soft text-accent-text border border-accent-border/70 text-xs font-semibold">
              <FileCheck2 className="w-3.5 h-3.5" />
              Ôn Thi Cuối Kỳ Tự Luận · Đề 5 Câu × 4 Ý Nhỏ (20 Ý)
            </div>
            <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-ink">
              Tổng Ôn Cuối Kỳ Machine Learning — 9 Chuyên Đề Trọng Tâm
            </h1>
            <p className="text-ink-secondary text-sm sm:text-[15px] leading-relaxed">
              Bao phủ trọn bộ <strong>9 dạng câu hỏi có thể ra</strong> (SVM, Logistic &amp; MaxEnt, MAP Tung đồng xu, Ensemble Learning, LDA &amp; PCA, Generative, Discriminative, Xác suất – Bayesian Network, AdaBoost) với lý thuyết dễ hiểu, câu hỏi lý thuyết ý a, b và bài tập tự luận kèm hướng dẫn giải chi tiết.
            </p>
          </div>

          <div className="rounded-xl bg-subtle/80 border border-line p-4 min-w-[235px] space-y-2.5">
            <div className="flex items-center justify-between text-xs font-medium text-ink-secondary">
              <span>Tiến độ ôn thi cuối kỳ</span>
              <span className="font-mono font-bold text-accent-text text-sm">
                {topicStats.grandPct}%
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-surface border border-line overflow-hidden">
              <div
                className="h-full rounded-full bg-accent transition-all duration-300"
                style={{ width: `${topicStats.grandPct}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-xs text-ink-muted pt-0.5">
              <span>
                <strong className="text-ink font-mono">{topicStats.grandDone}</strong> /{' '}
                {topicStats.grandTotal} ý
              </span>
              <span>
                <strong className="text-ink font-mono">{allFinalExamExercises.length}</strong> bài × 4 ý
              </span>
            </div>
          </div>
        </div>

        {/* Mode Switcher */}
        <div className="no-print relative z-10 mt-5 pt-4 border-t border-line flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-xl bg-subtle p-1 border border-line">
            <button
              type="button"
              onClick={() => {
                setActiveTab('topics');
                setSearchParams({ topic: selectedTopicId }, { replace: true });
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'topics'
                  ? 'bg-surface text-ink shadow-card border border-line'
                  : 'text-ink-secondary hover:text-ink border border-transparent'
              }`}
            >
              <BookOpen className="w-4 h-4 text-accent-text" />
              Ôn Theo 9 Dạng Câu Hỏi
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('mock');
                setSearchParams({ mode: 'mock' }, { replace: true });
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'mock'
                  ? 'bg-surface text-ink shadow-card border border-line'
                  : 'text-ink-secondary hover:text-ink border border-transparent'
              }`}
            >
              <FileCheck2 className="w-4 h-4 text-accent-text" />
              Đề Thi Thử Tự Luận (5 Câu × 4 Ý)
            </button>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="btn-secondary px-3.5 py-2 text-xs"
          >
            <Printer className="w-3.5 h-3.5" />
            In / Lưu PDF trang này
          </button>
        </div>
      </section>

      {/* =================================================================== */}
      {/* TAB 1: ÔN THEO 9 DẠNG CÂU HỎI                                       */}
      {/* =================================================================== */}
      {activeTab === 'topics' && (
        <div className="space-y-7">
          {/* 9-Topic Selector Grid (Unified Calm Palette) */}
          <section className="no-print space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Chọn 1 trong 9 chuyên đề ôn thi cuối kỳ
              </h2>
              <span className="text-xs text-ink-muted">
                Mỗi chuyên đề gồm Lý thuyết dễ hiểu · Câu hỏi ý a, b · Bài tập 4 ý
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {finalExamTopics.map((topic) => {
                const active = topic.id === activeTopic.id;
                const st = topicStats.byTopic[topic.id];
                const exCount = topic.subTypes.reduce((acc, s) => acc + s.exercises.length, 0);

                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => handleSelectTopic(topic.id)}
                    className={`text-left rounded-xl p-3.5 border transition-all flex items-start justify-between gap-3 ${
                      active
                        ? 'bg-accent-soft border-accent shadow-card ring-1 ring-accent/20'
                        : 'bg-surface border-line hover:border-accent/45 hover:bg-subtle/40'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={`text-[11px] font-mono font-semibold px-2 py-0.5 rounded-md ${
                            active
                              ? 'bg-accent text-white'
                              : 'bg-subtle text-ink-secondary border border-line'
                          }`}
                        >
                          {topic.badge}
                        </span>
                        <span className="text-[11px] text-ink-muted">
                          {topic.subTypes.length} tiểu dạng · {exCount} bài
                        </span>
                      </div>
                      <div
                        className={`font-bold text-sm truncate ${
                          active ? 'text-accent-text' : 'text-ink'
                        }`}
                      >
                        {topic.shortTitle}
                      </div>
                      <div className="text-[11px] mt-1 text-ink-muted">
                        Hoàn thành{' '}
                        <span className="font-mono font-medium text-ink-secondary">
                          {st.done}/{st.total}
                        </span>{' '}
                        ý ({st.pct}%)
                      </div>
                    </div>
                    {st.pct === 100 && (
                      <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-sage mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Active Topic Overview Card */}
          <section className="surface-card p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1.5 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-md text-xs font-mono font-semibold bg-accent-soft text-accent-text border border-accent-border/70">
                    {activeTopic.badge} / 9
                  </span>
                  <span className="text-xs text-ink-muted font-medium">
                    {activeTopic.englishTitle}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-ink">
                  {activeTopic.title}
                </h2>
                <p className="text-sm text-ink-secondary leading-relaxed">{activeTopic.summary}</p>
              </div>

              <div className="no-print flex flex-wrap items-center gap-2">
                {activeTopic.relatedModuleIds.map((mId) => {
                  const mod = moduleMap[mId];
                  if (!mod) return null;
                  return (
                    <Link
                      key={mId}
                      to={`/module/${mId}`}
                      className="btn-soft px-3 py-1.5 text-xs"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-accent-text" />
                      Xem bài giảng M{mod.number}
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Weight / Scope Note */}
            <div className="callout-accent flex items-start gap-2.5">
              <Target className="w-4 h-4 flex-shrink-0 mt-0.5 text-accent-text" />
              <div className="text-sm leading-relaxed">
                <span className="font-semibold text-accent-text">Trọng tâm đề thi: </span>
                <span className="text-ink-secondary">{activeTopic.examWeightNote}</span>
              </div>
            </div>

            {/* Tips & Traps Grid */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="callout-sage">
                <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sage mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  Chiến lược ăn trọn điểm tự luận
                </div>
                <ul className="space-y-2 text-sm">
                  {activeTopic.examTips.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-sage flex-shrink-0 mt-0.5" />
                      <MathText text={tip} className="text-sm" />
                    </li>
                  ))}
                </ul>
              </div>

              <div className="callout-clay">
                <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-clay mb-2">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  Bẫy mất điểm hay gặp trong phòng thi
                </div>
                <ul className="space-y-2 text-sm">
                  {activeTopic.commonTraps.map((trap, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-clay font-bold mt-0.5">•</span>
                      <MathText text={trap} className="text-sm" />
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Quick Section Jump Anchors */}
            <div className="no-print flex flex-wrap gap-2 pt-3 border-t border-line">
              <a
                href="#final-theory-section"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('final-theory-section')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-soft px-3.5 py-1.5 text-xs"
              >
                <BookOpen className="w-3.5 h-3.5 text-accent-text" />
                I. Lý Thuyết Dễ Hiểu ({activeTopic.theoryBlocks.length} phần)
              </a>
              <a
                href="#final-theory-qa-section"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('final-theory-qa-section')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-soft px-3.5 py-1.5 text-xs"
              >
                <HelpCircle className="w-3.5 h-3.5 text-accent-text" />
                II. Câu Hỏi Lý Thuyết Ý a, b ({activeTopic.theoryQA.length} câu)
              </a>
              <a
                href="#final-exercises-section"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('final-exercises-section')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-soft px-3.5 py-1.5 text-xs"
              >
                <ListChecks className="w-3.5 h-3.5 text-accent-text" />
                III. Bài Tập Chia Theo Dạng ({activeTopic.subTypes.length} tiểu dạng ·{' '}
                {activeTopic.subTypes.reduce((a, s) => a + s.exercises.length, 0)} bài × 4 ý)
              </a>
            </div>
          </section>

          {/* SECTION I: LÝ THUYẾT TRỌNG TÂM DỄ HIỂU */}
          <section id="final-theory-section" className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-accent-soft text-accent-text border border-accent-border flex items-center justify-center font-display font-bold text-sm">
                I
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-ink">
                  Lý Thuyết Trọng Tâm Dễ Hiểu — {activeTopic.shortTitle}
                </h3>
                <p className="text-xs text-ink-muted">
                  Trực giác đời thường → giải mã từng ký hiệu &amp; công thức → ví dụ số nhỏ tính nhẩm → câu chốt viết vào giấy thi.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              {activeTopic.theoryBlocks.map((block) => (
                <div key={block.id} className="surface-card p-5 sm:p-7 space-y-5">
                  <h4 className="text-base sm:text-lg font-bold text-ink pb-3 border-b border-line">
                    {block.title}
                  </h4>

                  {block.intuition && (
                    <div className="callout-mist">
                      <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-mist mb-1.5">
                        <Lightbulb className="w-4 h-4" />
                        Hiểu nhanh trong 30 giây (Trực giác đời thường)
                      </div>
                      <MathText text={block.intuition} />
                    </div>
                  )}

                  <div className="space-y-2">
                    <MathText text={block.content} />
                  </div>

                  {block.miniExample && (
                    <div className="callout-sand">
                      <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sand mb-1.5">
                        <Sparkles className="w-4 h-4" />
                        Ví dụ minh họa số nhỏ (Đọc là hiểu ngay)
                      </div>
                      <MathText text={block.miniExample} />
                    </div>
                  )}

                  {block.formulas && block.formulas.length > 0 && (
                    <div className="grid sm:grid-cols-2 gap-3 pt-1">
                      {block.formulas.map((f, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl bg-subtle/70 border border-line p-4 space-y-1.5"
                        >
                          <div className="text-xs font-semibold text-ink">{f.label}</div>
                          <div className="overflow-x-auto py-1 text-center text-ink">
                            <InlineFormula latex={f.latex} display />
                          </div>
                          <div className="text-xs text-ink-secondary">
                            <MathText text={f.meaning} className="text-xs" />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {block.examSummary && (
                    <div className="callout-sage flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-sage flex-shrink-0 mt-1" />
                      <div className="text-sm flex-1 min-w-0">
                        <span className="font-semibold text-sage uppercase text-xs tracking-wider block mb-0.5">
                          Chốt ngắn gọn để viết vào giấy thi
                        </span>
                        <MathText text={block.examSummary} className="text-sm" />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* SECTION II: NGÂN HÀNG CÂU HỎI LÝ THUYẾT HAY RA Ở Ý a), b) */}
          <section id="final-theory-qa-section" className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-accent-soft text-accent-text border border-accent-border flex items-center justify-center font-display font-bold text-sm">
                  II
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-ink">
                    Câu Hỏi Lý Thuyết Hay Ra Ở Ý a), b) ({activeTopic.theoryQA.length} Câu)
                  </h3>
                  <p className="text-xs text-ink-muted">
                    Tự nhẩm khung ý chính trước rồi bấm mở đáp án mẫu để luyện tốc độ viết phần lý thuyết đầu câu.
                  </p>
                </div>
              </div>

              {(() => {
                const allQaOpen = activeTopic.theoryQA.every((qa) => Boolean(openTheoryQAs[qa.id]));
                return (
                  <button
                    type="button"
                    onClick={() => {
                      const next = !allQaOpen;
                      setOpenTheoryQAs((prev) => {
                        const copy = { ...prev };
                        for (const qa of activeTopic.theoryQA) copy[qa.id] = next;
                        return copy;
                      });
                    }}
                    className="no-print btn-secondary px-3 py-1.5 text-xs self-start sm:self-auto"
                  >
                    {allQaOpen ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        Ẩn tất cả đáp án mẫu
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        Mở tất cả đáp án mẫu
                      </>
                    )}
                  </button>
                );
              })()}
            </div>

            <div className="space-y-3">
              {activeTopic.theoryQA.map((qa, qIdx) => {
                const isOpen = Boolean(openTheoryQAs[qa.id]);
                const masteredKey = `feqa:${qa.id}`;
                const isMastered = Boolean(state.completedSections[masteredKey]);
                const tagCls =
                  qa.tag === 'Hay ra ý a)'
                    ? 'bg-accent-soft text-accent-text border-accent-border/70'
                    : qa.tag === 'Hay ra ý b)'
                    ? 'bg-mist-soft text-mist border-mist-border/70'
                    : qa.tag === 'Chứng minh'
                    ? 'bg-sand-soft text-sand border-sand-border/70'
                    : 'bg-sage-soft text-sage border-sage-border/70';

                return (
                  <div
                    key={qa.id}
                    className={`rounded-2xl bg-surface border overflow-hidden shadow-card transition-colors ${
                      isMastered ? 'border-sage-border' : 'border-line'
                    }`}
                  >
                    <div className="p-4 sm:p-5 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2 py-0.5 rounded-md text-xs font-mono font-semibold bg-subtle text-ink border border-line">
                            LT-{qIdx + 1}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-md text-[11px] font-medium border ${tagCls}`}
                          >
                            {qa.tag}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleSectionComplete(masteredKey)}
                          className={`no-print inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                            isMastered
                              ? 'bg-sage-solid text-white'
                              : 'bg-subtle text-ink-secondary hover:bg-sage-soft hover:text-sage'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {isMastered ? 'Đã thuộc ý này' : 'Đánh dấu đã thuộc'}
                        </button>
                      </div>

                      <div className="font-medium text-ink">
                        <MathText text={qa.question} />
                      </div>

                      <div className="no-print">
                        <button
                          type="button"
                          onClick={() =>
                            setOpenTheoryQAs((prev) => ({ ...prev, [qa.id]: !prev[qa.id] }))
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-accent-soft/80 text-accent-text border border-accent-border/80 text-xs font-semibold hover:bg-accent-soft transition-colors"
                        >
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                          {isOpen ? 'Ẩn khung trả lời mẫu' : 'Xem khung trả lời ăn trọn điểm'}
                        </button>
                      </div>

                      {isOpen && (
                        <div className="callout-sage text-sm">
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-sage mb-1.5">
                            Khung trả lời chuẩn chấm điểm tự luận
                          </div>
                          <MathText text={qa.modelAnswer} />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* SECTION III: BÀI TẬP CHIA THEO DẠNG (KÈM HƯỚNG DẪN GIẢI) */}
          <section id="final-exercises-section" className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-accent-soft text-accent-text border border-accent-border flex items-center justify-center font-display font-bold text-sm">
                  III
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-ink">
                    Bài Tập Tự Luận Chia Theo Dạng (Mỗi Câu 4 Ý Nhỏ)
                  </h3>
                  <p className="text-xs text-ink-muted">
                    Gồm cả dạng chuẩn phòng thi (a, b lý thuyết → c, d tính toán), ô tự kiểm tra đáp số và lời giải từng bước.
                  </p>
                </div>
              </div>

              {/* Sub-type Filter */}
              {activeTopic.subTypes.length > 1 && (
                <div className="no-print flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSubTypeFilter('all')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                      subTypeFilter === 'all'
                        ? 'bg-accent text-white'
                        : 'bg-surface border border-line text-ink-secondary hover:border-accent/50 hover:text-ink'
                    }`}
                  >
                    Tất cả ({activeTopic.subTypes.length} dạng)
                  </button>
                  {activeTopic.subTypes.map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setSubTypeFilter(st.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                        subTypeFilter === st.id
                          ? 'bg-accent text-white'
                          : 'bg-surface border border-line text-ink-secondary hover:border-accent/50 hover:text-ink'
                      }`}
                    >
                      {st.code}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-6">
              {visibleSubTypes.map((st) => (
                <div key={st.id} className="space-y-4">
                  {/* Sub-type Method Header */}
                  <div className="rounded-2xl bg-subtle/60 border border-line p-5 space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-md text-xs font-mono font-semibold bg-accent text-white">
                        {st.code}
                      </span>
                      <h4 className="font-bold text-base sm:text-lg text-ink">{st.title}</h4>
                    </div>
                    <p className="text-sm text-ink-secondary leading-relaxed">{st.description}</p>
                    <div className="rounded-xl bg-surface border border-line p-4">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-accent-text mb-2 flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5" />
                        Quy trình giải tay nhanh cho {st.code}
                      </div>
                      <ol className="space-y-1.5 text-sm list-decimal ml-5 text-ink-secondary">
                        {st.methodSteps.map((step, sIdx) => (
                          <li key={sIdx}>
                            <MathText text={step} className="text-sm" />
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  {/* Exercises inside this sub-type */}
                  <div className="space-y-4">
                    {st.exercises.map((ex) => (
                      <EssayExerciseCard key={ex.id} exercise={ex} subTypeLabel={st.code} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 2: ĐỀ THI THỬ TỰ LUẬN (5 CÂU × 4 Ý = 20 Ý, 90 PHÚT)             */}
      {/* =================================================================== */}
      {activeTab === 'mock' && (
        <div className="space-y-6">
          {/* Preset Picker & Timer Control Bar */}
          <section className="no-print surface-card p-5 sm:p-6 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-ink flex items-center gap-2">
                  <Award className="w-5 h-5 text-accent-text" />
                  Phòng Thi Thử Tự Luận (Chuẩn 5 Câu × 4 Ý Nhỏ — 90 Phút)
                </h2>
                <p className="text-xs sm:text-sm text-ink-secondary mt-0.5">
                  Chọn 1 trong {presetMockExams.length} đề tuyển chọn (gồm <strong>Đề #4 chuẩn ý a, b lý thuyết → c, d tính toán</strong>) hoặc bốc ngẫu nhiên 5 câu từ 9 chuyên đề. Mỗi ý = <strong>0.5 điểm</strong>.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-subtle border border-line font-mono text-sm font-semibold text-ink">
                  <Timer
                    className={`w-4 h-4 ${
                      secondsLeft < 10 * 60 ? 'text-clay' : 'text-accent-text'
                    }`}
                  />
                  <span>{formatClock(secondsLeft)}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setTimerRunning((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors ${
                    timerRunning
                      ? 'bg-sand-solid text-white hover:opacity-90'
                      : 'bg-accent hover:bg-accent-hover text-white'
                  }`}
                >
                  {timerRunning ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      Tạm dừng
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      Bắt đầu tính giờ
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTimerRunning(false);
                    setSecondsLeft(90 * 60);
                  }}
                  className="btn-soft p-2"
                  title="Đặt lại đồng hồ 90 phút"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Preset Cards + Random Generator */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
              {presetMockExams.map((preset, idx) => {
                const active = !isRandomMock && selectedPresetId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectPreset(preset.id)}
                    className={`text-left rounded-xl p-3.5 border transition-all space-y-1.5 ${
                      active
                        ? 'bg-accent-soft border-accent ring-1 ring-accent/20'
                        : 'bg-subtle/40 border-line hover:border-accent/50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-[11px] font-mono font-semibold px-2 py-0.5 rounded-md ${
                          active
                            ? 'bg-accent text-white'
                            : 'bg-surface text-ink-secondary border border-line'
                        }`}
                      >
                        Đề #{idx + 1}
                      </span>
                      <span className="text-[11px] text-ink-muted">90 phút</span>
                    </div>
                    <div
                      className={`font-bold text-xs sm:text-sm line-clamp-2 ${
                        active ? 'text-accent-text' : 'text-ink'
                      }`}
                    >
                      {preset.title}
                    </div>
                    <div className="text-[11px] line-clamp-2 text-ink-secondary">
                      {preset.description}
                    </div>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={handleGenerateRandomMock}
                className={`text-left rounded-xl p-3.5 border border-dashed transition-all flex flex-col justify-between gap-2 ${
                  isRandomMock
                    ? 'bg-accent-soft border-accent ring-1 ring-accent/20'
                    : 'bg-subtle/30 border-accent-border hover:bg-accent-soft/45'
                }`}
              >
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-accent-text">
                    <Shuffle className="w-4 h-4" />
                    Bốc Đề Ngẫu Nhiên 5×4
                  </div>
                  <div className="text-xs text-ink-secondary">
                    Chọn ngẫu nhiên 5 chuyên đề khác nhau từ 9 dạng, mỗi câu 4 ý nhỏ.
                  </div>
                </div>
                <span className="text-xs font-semibold text-accent-text">Bấm để xáo đề mới →</span>
              </button>
            </div>

            {/* Live Mock Score Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-line">
              <div className="flex items-center gap-3 text-xs sm:text-sm">
                <span className="text-ink-secondary">
                  Tiến độ đề đang làm:{' '}
                  <strong className="text-ink font-mono">
                    {mockScore.done}/{mockScore.total} ý
                  </strong>
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-sage-soft text-sage border border-sage-border/70 font-mono font-semibold">
                  Điểm tự chấm: {mockScore.score10} / 10.0
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {mockItems.map((it, idx) => (
                  <span
                    key={it.exercise.id}
                    className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-subtle text-ink-secondary border border-line"
                  >
                    Câu {idx + 1}: {it.topic.shortTitle}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* The 5 Essay Questions (each 4 parts) */}
          <div className="space-y-5">
            {mockItems.map((item, idx) => (
              <EssayExerciseCard
                key={`${item.exercise.id}-${hideSignal ? 'a' : 'b'}`}
                exercise={item.exercise}
                questionPrefix={`Câu ${idx + 1} (2.0 điểm)`}
                topicLabel={item.topic.shortTitle}
                subTypeLabel={item.subTypeCode}
                forceHideSolutions={hideSignal}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
