import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  GraduationCap,
  Play,
  RotateCcw,
  Send,
  Timer,
  Trophy,
  XCircle,
} from 'lucide-react';
import { quizBank } from '../data/quizBank';
import { modules, moduleMap } from '../data/modules';
import { ModuleId, QuizQuestion } from '../types/course';
import { MathText } from '../components/common/MathText';
import { useLearning } from '../context/LearningContext';

type QuizMode = 'practice' | 'exam';
type ExamPhase = 'ready' | 'running' | 'submitted';

const EXAM_QUESTION_COUNT = 30;
const EXAM_DURATION_SECONDS = 45 * 60;

function shuffleArray<T>(arr: readonly T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickExamQuestions(count: number): QuizQuestion[] {
  const selected: QuizQuestion[] = [];
  const usedIds = new Set<string>();

  for (const mod of modules) {
    const pool = shuffleArray(quizBank.filter((q) => q.moduleId === mod.id));
    for (const q of pool.slice(0, 2)) {
      if (selected.length < count) {
        selected.push(q);
        usedIds.add(q.id);
      }
    }
  }

  const remaining = shuffleArray(quizBank.filter((q) => !usedIds.has(q.id)));
  for (const q of remaining) {
    if (selected.length >= count) break;
    selected.push(q);
  }

  return shuffleArray(selected);
}

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

const difficultyBadge: Record<QuizQuestion['difficulty'], { label: string; cls: string }> = {
  basic: {
    label: 'Cơ bản',
    cls: 'bg-sage-soft text-sage border-sage-border/70',
  },
  medium: {
    label: 'Trung bình',
    cls: 'bg-sand-soft text-sand border-sand-border/70',
  },
  hard: {
    label: 'Vận dụng cao',
    cls: 'bg-clay-soft text-clay border-clay-border/70',
  },
};

export const QuizExamPage: React.FC = () => {
  const { state, recordQuizScore } = useLearning();
  const [mode, setMode] = useState<QuizMode>('practice');

  const [moduleFilter, setModuleFilter] = useState<ModuleId | 'all'>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<QuizQuestion['difficulty'] | 'all'>(
    'all'
  );
  const [practiceAnswers, setPracticeAnswers] = useState<Record<string, number>>({});

  const [examPhase, setExamPhase] = useState<ExamPhase>('ready');
  const [examQuestions, setExamQuestions] = useState<QuizQuestion[]>([]);
  const [examAnswers, setExamAnswers] = useState<Record<string, number>>({});
  const [currentExamIdx, setCurrentExamIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(EXAM_DURATION_SECONDS);

  const filteredPracticeQuestions = useMemo(() => {
    return quizBank.filter((q) => {
      if (moduleFilter !== 'all' && q.moduleId !== moduleFilter) return false;
      if (difficultyFilter !== 'all' && q.difficulty !== difficultyFilter) return false;
      return true;
    });
  }, [moduleFilter, difficultyFilter]);

  const practiceStats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    for (const q of filteredPracticeQuestions) {
      if (practiceAnswers[q.id] !== undefined) {
        answered++;
        if (practiceAnswers[q.id] === q.correctIndex) correct++;
      }
    }
    return { answered, correct, total: filteredPracticeQuestions.length };
  }, [filteredPracticeQuestions, practiceAnswers]);

  const submitExam = (questionsToGrade = examQuestions, answersToGrade = examAnswers) => {
    let correct = 0;
    for (const q of questionsToGrade) {
      if (answersToGrade[q.id] === q.correctIndex) correct++;
    }
    if (questionsToGrade.length > 0) {
      recordQuizScore('mock_exam_30', correct, questionsToGrade.length);
    }
    setExamPhase('submitted');
  };

  useEffect(() => {
    if (mode !== 'exam' || examPhase !== 'running') return;
    if (secondsLeft <= 0) {
      submitExam();
      return;
    }
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [mode, examPhase, secondsLeft]);

  const startNewExam = () => {
    const picked = pickExamQuestions(Math.min(EXAM_QUESTION_COUNT, quizBank.length));
    setExamQuestions(picked);
    setExamAnswers({});
    setCurrentExamIdx(0);
    setSecondsLeft(EXAM_DURATION_SECONDS);
    setExamPhase('running');
  };

  const examResult = useMemo(() => {
    if (examPhase !== 'submitted') return null;
    let correct = 0;
    const byModule: Record<string, { moduleId: ModuleId; correct: number; total: number }> = {};
    for (const q of examQuestions) {
      if (!byModule[q.moduleId]) {
        byModule[q.moduleId] = { moduleId: q.moduleId, correct: 0, total: 0 };
      }
      byModule[q.moduleId].total += 1;
      if (examAnswers[q.id] === q.correctIndex) {
        correct += 1;
        byModule[q.moduleId].correct += 1;
      }
    }
    const breakdown = Object.values(byModule)
      .map((item) => ({
        ...item,
        pct: Math.round((item.correct / item.total) * 100),
      }))
      .sort((a, b) => a.pct - b.pct);
    const weakModules = breakdown.filter((b) => b.pct < 70);
    const total = examQuestions.length;
    const pct = total === 0 ? 0 : Math.round((correct / total) * 100);
    return { correct, total, pct, breakdown, weakModules };
  }, [examPhase, examQuestions, examAnswers]);

  const bestExamScore = state.quizBestScores['mock_exam_30'];
  const activeExamQuestion = examQuestions[currentExamIdx];

  return (
    <div className="space-y-6">
      {/* Header & Mode Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-ink flex items-center gap-2.5">
            <GraduationCap className="w-6 h-6 text-accent-text" />
            Ngân Hàng Trắc Nghiệm &amp; Thi Thử ({quizBank.length} Câu)
          </h1>
          <p className="text-sm text-ink-secondary mt-1">
            Bao phủ toàn bộ {modules.length} chương từ Toán nền tảng đến CNN &amp; RNN/LSTM kèm giải thích chi tiết từng đáp án.
          </p>
        </div>

        <div className="inline-flex rounded-xl bg-subtle border border-line p-1 self-start">
          <button
            type="button"
            onClick={() => setMode('practice')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
              mode === 'practice'
                ? 'bg-surface text-ink shadow-card border border-line'
                : 'text-ink-secondary hover:text-ink border border-transparent'
            }`}
          >
            Luyện theo chương
          </button>
          <button
            type="button"
            onClick={() => setMode('exam')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
              mode === 'exam'
                ? 'bg-surface text-ink shadow-card border border-line'
                : 'text-ink-secondary hover:text-ink border border-transparent'
            }`}
          >
            <Timer className="w-4 h-4 text-accent-text" />
            Thi thử tính giờ (30 câu · 45p)
          </button>
        </div>
      </div>

      {/* ==================== PRACTICE MODE ==================== */}
      {mode === 'practice' && (
        <div className="space-y-5">
          <div className="surface-card p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <label htmlFor="quiz-mod-filter" className="text-xs font-medium text-ink-muted">
                  Chương:
                </label>
                <select
                  id="quiz-mod-filter"
                  value={moduleFilter}
                  onChange={(e) => setModuleFilter(e.target.value as ModuleId | 'all')}
                  className="input-calm px-3 py-1.5 text-xs sm:text-sm font-medium"
                >
                  <option value="all">
                    Tất cả {modules.length} chương ({quizBank.length} câu)
                  </option>
                  {modules.map((m) => {
                    const count = quizBank.filter((q) => q.moduleId === m.id).length;
                    return (
                      <option key={m.id} value={m.id}>
                        Module {m.number}: {m.title} ({count})
                      </option>
                    );
                  })}
                </select>
              </div>

              <div className="flex items-center gap-2">
                <label htmlFor="quiz-diff-filter" className="text-xs font-medium text-ink-muted">
                  Độ khó:
                </label>
                <select
                  id="quiz-diff-filter"
                  value={difficultyFilter}
                  onChange={(e) =>
                    setDifficultyFilter(e.target.value as QuizQuestion['difficulty'] | 'all')
                  }
                  className="input-calm px-3 py-1.5 text-xs sm:text-sm font-medium"
                >
                  <option value="all">Mọi mức độ</option>
                  <option value="basic">Cơ bản</option>
                  <option value="medium">Trung bình</option>
                  <option value="hard">Vận dụng cao</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-xs sm:text-sm font-medium px-3 py-1.5 rounded-xl bg-subtle border border-line text-ink-secondary">
                Đã làm:{' '}
                <span className="font-mono font-semibold text-accent-text">
                  {practiceStats.answered}/{practiceStats.total}
                </span>{' '}
                · Đúng: <span className="font-mono font-semibold text-sage">{practiceStats.correct}</span>
              </div>
              {practiceStats.answered > 0 && (
                <button
                  type="button"
                  onClick={() => setPracticeAnswers({})}
                  className="btn-secondary px-3 py-1.5 text-xs"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Làm lại
                </button>
              )}
            </div>
          </div>

          <div className="space-y-4">
            {filteredPracticeQuestions.map((q, idx) => {
              const selected = practiceAnswers[q.id];
              const isAnswered = selected !== undefined;
              const mod = moduleMap[q.moduleId];
              const diff = difficultyBadge[q.difficulty];

              return (
                <div key={q.id} className="surface-card p-5 space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono font-semibold px-2.5 py-0.5 rounded-md bg-accent-soft text-accent-text border border-accent-border/70">
                      Câu {idx + 1}
                    </span>
                    <span className="text-xs font-medium px-2.5 py-0.5 rounded-md bg-subtle text-ink-secondary border border-line">
                      Module {mod?.number ?? q.moduleId}
                    </span>
                    <span className={`text-xs font-medium px-2.5 py-0.5 rounded-md border ${diff.cls}`}>
                      {diff.label}
                    </span>
                  </div>

                  <MathText text={q.question} className="font-medium [&>p]:my-0" />

                  <div className="grid gap-2.5">
                    {q.options.map((opt, optIdx) => {
                      const isThisSelected = selected === optIdx;
                      const isCorrectOption = q.correctIndex === optIdx;

                      let btnStyle =
                        'border-line hover:border-accent/50 bg-subtle/40 hover:bg-subtle/75';
                      if (isAnswered) {
                        if (isCorrectOption) {
                          btnStyle = 'border-sage-border bg-sage-soft/75 text-ink';
                        } else if (isThisSelected) {
                          btnStyle = 'border-clay-border bg-clay-soft/75 text-ink';
                        } else {
                          btnStyle = 'border-line opacity-60 bg-subtle/20';
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => {
                            if (!isAnswered) {
                              setPracticeAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                            }
                          }}
                          className={`w-full text-left rounded-xl border px-4 py-3 flex items-start gap-3 transition-colors ${btnStyle}`}
                        >
                          <span className="font-mono font-semibold text-xs px-2 py-0.5 rounded-md bg-surface border border-line text-ink shrink-0 mt-0.5">
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          <div className="flex-1 min-w-0">
                            <MathText text={opt} className="text-sm [&>p]:my-0" />
                          </div>
                          {isAnswered && isCorrectOption && (
                            <CheckCircle2 className="w-5 h-5 text-sage shrink-0 mt-0.5" />
                          )}
                          {isAnswered && isThisSelected && !isCorrectOption && (
                            <XCircle className="w-5 h-5 text-clay shrink-0 mt-0.5" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div className="callout-accent text-sm space-y-1">
                      <div className="font-semibold text-accent-text text-xs uppercase tracking-wider">
                        Giải thích chi tiết
                      </div>
                      <MathText text={q.explanation} className="text-sm [&>p]:my-1" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== TIMED MOCK EXAM MODE ==================== */}
      {mode === 'exam' && examPhase === 'ready' && (
        <div className="surface-card p-6 sm:p-9 max-w-2xl mx-auto text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-accent-soft text-accent-text border border-accent-border flex items-center justify-center mx-auto">
            <Timer className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-ink">Đề Thi Thử Tổng Hợp (30 Câu — 45 Phút)</h2>
            <p className="text-sm text-ink-secondary leading-relaxed">
              Hệ thống bốc ngẫu nhiên <strong>30 câu hỏi</strong> phủ đều cả {modules.length} chương. Sau khi nộp bài, bạn sẽ nhận điểm số và danh sách các chương cần củng cố kèm link ôn tập.
            </p>
          </div>

          {bestExamScore && (
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sand-soft border border-sand-border text-sand text-sm font-semibold">
              <Trophy className="w-4 h-4" />
              Kỷ lục cao nhất: {bestExamScore.score}/{bestExamScore.total} (
              {Math.round((bestExamScore.score / bestExamScore.total) * 100)}%)
            </div>
          )}

          <div>
            <button
              type="button"
              onClick={startNewExam}
              className="btn-primary px-6 py-3 text-sm"
            >
              <Play className="w-4 h-4" />
              Bắt đầu tính giờ làm bài
            </button>
          </div>
        </div>
      )}

      {mode === 'exam' && examPhase === 'running' && activeExamQuestion && (
        <div className="grid lg:grid-cols-[1fr_280px] gap-6 items-start">
          <div className="surface-card p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-line">
              <div className="flex items-center gap-2">
                <span className="text-sm font-mono font-bold text-accent-text">
                  Câu {currentExamIdx + 1} / {examQuestions.length}
                </span>
                <span className="text-xs px-2 py-0.5 rounded-md bg-subtle text-ink-secondary border border-line font-medium">
                  Module {moduleMap[activeExamQuestion.moduleId]?.number}
                </span>
              </div>
              <div
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-mono font-semibold border ${
                  secondsLeft < 300
                    ? 'bg-clay-soft text-clay border-clay-border'
                    : 'bg-subtle text-ink border-line'
                }`}
              >
                <Clock className="w-4 h-4" />
                {formatTimer(secondsLeft)}
              </div>
            </div>

            <MathText text={activeExamQuestion.question} className="font-medium [&>p]:my-0" />

            <div className="grid gap-2.5">
              {activeExamQuestion.options.map((opt, optIdx) => {
                const selected = examAnswers[activeExamQuestion.id] === optIdx;
                return (
                  <button
                    key={optIdx}
                    type="button"
                    onClick={() =>
                      setExamAnswers((prev) => ({ ...prev, [activeExamQuestion.id]: optIdx }))
                    }
                    className={`w-full text-left rounded-xl border px-4 py-3 flex items-start gap-3 transition-colors ${
                      selected
                        ? 'border-accent bg-accent-soft/75 ring-1 ring-accent/20'
                        : 'border-line hover:border-accent/50 bg-subtle/35'
                    }`}
                  >
                    <span
                      className={`font-mono font-semibold text-xs px-2 py-0.5 rounded-md border shrink-0 mt-0.5 ${
                        selected
                          ? 'bg-accent text-white border-accent'
                          : 'bg-surface border-line text-ink'
                      }`}
                    >
                      {String.fromCharCode(65 + optIdx)}
                    </span>
                    <div className="flex-1 min-w-0">
                      <MathText text={opt} className="text-sm [&>p]:my-0" />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-line">
              <button
                type="button"
                disabled={currentExamIdx === 0}
                onClick={() => setCurrentExamIdx((i) => Math.max(0, i - 1))}
                className="btn-secondary px-3.5 py-2 text-sm disabled:opacity-40"
              >
                <ChevronLeft className="w-4 h-4" />
                Câu trước
              </button>
              <button
                type="button"
                disabled={currentExamIdx === examQuestions.length - 1}
                onClick={() =>
                  setCurrentExamIdx((i) => Math.min(examQuestions.length - 1, i + 1))
                }
                className="btn-primary px-3.5 py-2 text-sm disabled:opacity-40"
              >
                Câu tiếp
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="surface-card p-4 space-y-4 lg:sticky lg:top-20">
            <div className="flex items-center justify-between text-xs font-semibold text-ink-muted uppercase tracking-wider">
              <span>Bảng câu hỏi</span>
              <span className="font-mono">
                {Object.keys(examAnswers).length}/{examQuestions.length}
              </span>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {examQuestions.map((q, idx) => {
                const answered = examAnswers[q.id] !== undefined;
                const isCurrent = idx === currentExamIdx;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentExamIdx(idx)}
                    className={`h-9 rounded-lg text-xs font-mono font-semibold transition-all border ${
                      isCurrent
                        ? 'bg-accent text-white border-accent'
                        : answered
                        ? 'bg-sage-soft text-sage border-sage-border'
                        : 'bg-subtle text-ink-secondary border-line hover:border-line-strong'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => submitExam()}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sage-solid hover:opacity-90 text-white font-semibold text-sm transition-opacity"
            >
              <Send className="w-4 h-4" />
              Nộp bài &amp; Chấm điểm
            </button>
          </div>
        </div>
      )}

      {mode === 'exam' && examPhase === 'submitted' && examResult && (
        <div className="space-y-6">
          <div className="surface-card p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-line">
              <div className="flex items-center gap-4">
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${
                    examResult.pct >= 70
                      ? 'bg-sage-soft text-sage border-sage-border'
                      : 'bg-sand-soft text-sand border-sand-border'
                  }`}
                >
                  <Award className="w-7 h-7" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Kết quả bài thi thử
                  </div>
                  <div className="text-3xl font-bold font-display text-ink">
                    {examResult.correct} / {examResult.total}{' '}
                    <span className="text-lg font-mono text-accent-text">({examResult.pct}%)</span>
                  </div>
                  {bestExamScore && (
                    <div className="text-xs text-ink-muted mt-0.5">
                      Kỷ lục cao nhất đã lưu: {bestExamScore.score}/{bestExamScore.total}
                    </div>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={startNewExam}
                className="btn-primary px-4 py-2.5 text-sm self-start sm:self-auto"
              >
                <RotateCcw className="w-4 h-4" />
                Thi lại đề mới
              </button>
            </div>

            {examResult.weakModules.length > 0 && (
              <div className="callout-sand space-y-3">
                <div className="flex items-center gap-2 text-sand font-semibold text-sm">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  Các chương cần củng cố thêm (dưới 70%)
                </div>
                <div className="flex flex-wrap gap-2">
                  {examResult.weakModules.map((wm) => {
                    const mod = moduleMap[wm.moduleId];
                    return (
                      <Link
                        key={wm.moduleId}
                        to={`/module/${wm.moduleId}`}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface border border-sand-border text-xs font-medium text-ink hover:border-accent transition-colors"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-accent-text" />
                        M{mod?.number}: {mod?.title} ({wm.correct}/{wm.total} = {wm.pct}%)
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            <div>
              <h3 className="text-sm font-bold text-ink mb-3">Thống kê chi tiết theo từng chương</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {examResult.breakdown.map((b) => {
                  const mod = moduleMap[b.moduleId];
                  return (
                    <Link
                      key={b.moduleId}
                      to={`/module/${b.moduleId}`}
                      className="rounded-xl border border-line bg-subtle/35 hover:border-accent/50 p-3 transition-colors flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-ink truncate">
                          Module {mod?.number}: {mod?.title}
                        </div>
                        <div className="text-[11px] text-ink-muted">
                          Đúng {b.correct}/{b.total} câu
                        </div>
                      </div>
                      <span
                        className={`text-xs font-mono font-semibold px-2 py-0.5 rounded-md border shrink-0 ${
                          b.pct >= 70
                            ? 'bg-sage-soft text-sage border-sage-border'
                            : 'bg-clay-soft text-clay border-clay-border'
                        }`}
                      >
                        {b.pct}%
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-ink">Xem lại toàn bộ đáp án &amp; giải thích</h3>
            {examQuestions.map((q, idx) => {
              const userChoice = examAnswers[q.id];
              const isCorrect = userChoice === q.correctIndex;
              const mod = moduleMap[q.moduleId];
              return (
                <div
                  key={q.id}
                  className={`rounded-2xl bg-surface border p-5 space-y-3 shadow-card ${
                    isCorrect ? 'border-sage-border' : 'border-clay-border'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-semibold px-2.5 py-0.5 rounded-md bg-subtle text-ink border border-line">
                        Câu {idx + 1} · M{mod?.number}
                      </span>
                      {isCorrect ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-sage">
                          <CheckCircle2 className="w-4 h-4" /> Đúng
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-clay">
                          <XCircle className="w-4 h-4" />{' '}
                          {userChoice === undefined ? 'Chưa chọn' : 'Sai'}
                        </span>
                      )}
                    </div>
                    <Link
                      to={`/module/${q.moduleId}`}
                      className="text-xs text-accent-text hover:underline font-medium"
                    >
                      Xem bài M{mod?.number} →
                    </Link>
                  </div>

                  <MathText text={q.question} className="font-medium [&>p]:my-0" />

                  <div className="grid gap-1.5 text-sm">
                    {q.options.map((opt, optIdx) => {
                      const isRight = optIdx === q.correctIndex;
                      const isPicked = optIdx === userChoice;
                      return (
                        <div
                          key={optIdx}
                          className={`rounded-xl px-3 py-2 border flex items-start gap-2 ${
                            isRight
                              ? 'border-sage-border bg-sage-soft/70'
                              : isPicked
                              ? 'border-clay-border bg-clay-soft/70'
                              : 'border-line opacity-70'
                          }`}
                        >
                          <span className="font-mono font-semibold text-xs mt-0.5 text-ink">
                            {String.fromCharCode(65 + optIdx)}.
                          </span>
                          <MathText text={opt} className="text-sm [&>p]:my-0" />
                        </div>
                      );
                    })}
                  </div>

                  <div className="callout-accent text-sm">
                    <MathText text={q.explanation} className="text-sm [&>p]:my-0" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
