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
  // Stratified pick: ensure up to 2 questions per module first, then fill randomly up to count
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
    cls: 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300',
  },
  medium: {
    label: 'Trung bình',
    cls: 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300',
  },
  hard: {
    label: 'Vận dụng cao',
    cls: 'bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300',
  },
};

export const QuizExamPage: React.FC = () => {
  const { state, recordQuizScore } = useLearning();
  const [mode, setMode] = useState<QuizMode>('practice');

  // Practice mode state
  const [moduleFilter, setModuleFilter] = useState<ModuleId | 'all'>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<QuizQuestion['difficulty'] | 'all'>('all');
  const [practiceAnswers, setPracticeAnswers] = useState<Record<string, number>>({});

  // Exam mode state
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

  // Countdown timer in running exam mode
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
          <h1 className="text-2xl font-extrabold tracking-tight flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-indigo-500" />
            Ngân Hàng Trắc Nghiệm & Thi Thử ({quizBank.length} Câu)
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Bao phủ toàn bộ 13 chương từ Toán nền tảng đến CNN & RNN/LSTM với giải thích chi tiết từng đáp án.
          </p>
        </div>

        <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1 self-start">
          <button
            type="button"
            onClick={() => setMode('practice')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors ${
              mode === 'practice'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Luyện theo chương
          </button>
          <button
            type="button"
            onClick={() => setMode('exam')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors ${
              mode === 'exam'
                ? 'bg-violet-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Timer className="w-4 h-4" />
            Thi thử tính giờ (30 câu - 45 phút)
          </button>
        </div>
      </div>

      {/* ==================== PRACTICE MODE ==================== */}
      {mode === 'practice' && (
        <div className="space-y-5">
          {/* Filters + Score Summary */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <label
                  htmlFor="quiz-mod-filter"
                  className="text-xs font-semibold text-slate-500 dark:text-slate-400"
                >
                  Chương:
                </label>
                <select
                  id="quiz-mod-filter"
                  value={moduleFilter}
                  onChange={(e) => setModuleFilter(e.target.value as ModuleId | 'all')}
                  className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-1.5 text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="all">Tất cả 13 chương ({quizBank.length} câu)</option>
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
                <label
                  htmlFor="quiz-diff-filter"
                  className="text-xs font-semibold text-slate-500 dark:text-slate-400"
                >
                  Độ khó:
                </label>
                <select
                  id="quiz-diff-filter"
                  value={difficultyFilter}
                  onChange={(e) =>
                    setDifficultyFilter(e.target.value as QuizQuestion['difficulty'] | 'all')
                  }
                  className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-1.5 text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="all">Mọi mức độ</option>
                  <option value="basic">Cơ bản</option>
                  <option value="medium">Trung bình</option>
                  <option value="hard">Vận dụng cao</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-xs sm:text-sm font-semibold px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800">
                Đã làm: <span className="text-indigo-600 dark:text-indigo-400">{practiceStats.answered}/{practiceStats.total}</span> • Đúng:{' '}
                <span className="text-emerald-600 dark:text-emerald-400">{practiceStats.correct}</span>
              </div>
              {practiceStats.answered > 0 && (
                <button
                  type="button"
                  onClick={() => setPracticeAnswers({})}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Làm lại
                </button>
              )}
            </div>
          </div>

          {/* Questions List */}
          <div className="space-y-4">
            {filteredPracticeQuestions.map((q, idx) => {
              const selected = practiceAnswers[q.id];
              const isAnswered = selected !== undefined;
              const mod = moduleMap[q.moduleId];
              const diff = difficultyBadge[q.difficulty];

              return (
                <div
                  key={q.id}
                  className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                        Câu {idx + 1}
                      </span>
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        Module {mod?.number ?? q.moduleId}
                      </span>
                      <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-md ${diff.cls}`}>
                        {diff.label}
                      </span>
                    </div>
                  </div>

                  <MathText text={q.question} className="font-medium [&>p]:my-0" />

                  <div className="grid gap-2.5">
                    {q.options.map((opt, optIdx) => {
                      const isThisSelected = selected === optIdx;
                      const isCorrectOption = q.correctIndex === optIdx;

                      let btnStyle =
                        'border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-500 bg-slate-50/50 dark:bg-slate-950/40';
                      if (isAnswered) {
                        if (isCorrectOption) {
                          btnStyle =
                            'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200';
                        } else if (isThisSelected) {
                          btnStyle =
                            'border-rose-500 bg-rose-50 dark:bg-rose-950/30 text-rose-900 dark:text-rose-200';
                        } else {
                          btnStyle =
                            'border-slate-200 dark:border-slate-800 opacity-65 bg-slate-50/30 dark:bg-slate-950/20';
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
                          <span className="font-bold text-xs px-2 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shrink-0 mt-0.5">
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          <div className="flex-1 min-w-0">
                            <MathText text={opt} className="text-sm [&>p]:my-0" />
                          </div>
                          {isAnswered && isCorrectOption && (
                            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                          )}
                          {isAnswered && isThisSelected && !isCorrectOption && (
                            <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div className="rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900 p-4 text-sm space-y-1">
                      <div className="font-bold text-indigo-800 dark:text-indigo-300 text-xs uppercase tracking-wider">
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
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 max-w-2xl mx-auto text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-violet-100 dark:bg-violet-950 text-violet-600 dark:text-violet-300 flex items-center justify-center mx-auto">
            <Timer className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-extrabold">Đề Thi Thử Tổng Hợp (30 Câu — 45 Phút)</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Hệ thống sẽ bốc ngẫu nhiên <strong>30 câu hỏi</strong> phủ đều cả 13 chương. Trong lúc làm bài sẽ chưa hiện đáp án ngay; sau khi nộp bài bạn sẽ nhận được điểm số, phân tích các chương còn yếu kèm đường dẫn ôn tập lại và lưu điểm cao nhất.
            </p>
          </div>

          {bestExamScore && (
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-amber-800 dark:text-amber-300 text-sm font-semibold">
              <Trophy className="w-4 h-4" />
              Kỷ lục cao nhất của bạn: {bestExamScore.score}/{bestExamScore.total} (
              {Math.round((bestExamScore.score / bestExamScore.total) * 100)}%)
            </div>
          )}

          <div>
            <button
              type="button"
              onClick={startNewExam}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-bold text-sm shadow-md transition-colors"
            >
              <Play className="w-4 h-4" />
              Bắt đầu tính giờ làm bài
            </button>
          </div>
        </div>
      )}

      {mode === 'exam' && examPhase === 'running' && activeExamQuestion && (
        <div className="grid lg:grid-cols-[1fr_280px] gap-6 items-start">
          {/* Active Question Panel */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-violet-600 dark:text-violet-400">
                  Câu {currentExamIdx + 1} / {examQuestions.length}
                </span>
                <span className="text-xs px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium">
                  Module {moduleMap[activeExamQuestion.moduleId]?.number}
                </span>
              </div>
              <div
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-mono font-bold ${
                  secondsLeft < 300
                    ? 'bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400 animate-pulse'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200'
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
                        ? 'border-violet-500 bg-violet-50 dark:bg-violet-950/40 ring-2 ring-violet-500/20'
                        : 'border-slate-200 dark:border-slate-800 hover:border-violet-400 bg-slate-50/40 dark:bg-slate-950/40'
                    }`}
                  >
                    <span
                      className={`font-bold text-xs px-2 py-0.5 rounded border shrink-0 mt-0.5 ${
                        selected
                          ? 'bg-violet-600 text-white border-violet-600'
                          : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700'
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

            <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                disabled={currentExamIdx === 0}
                onClick={() => setCurrentExamIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800"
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
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-sm font-semibold disabled:opacity-40"
              >
                Câu tiếp
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Navigator Grid Sidebar */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-4 lg:sticky lg:top-20">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              <span>Bảng câu hỏi</span>
              <span>
                {Object.keys(examAnswers).length}/{examQuestions.length} đã chọn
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
                    className={`h-9 rounded-lg text-xs font-bold transition-all ${
                      isCurrent
                        ? 'ring-2 ring-violet-500 bg-violet-600 text-white'
                        : answered
                        ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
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
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm transition-colors"
            >
              <Send className="w-4 h-4" />
              Nộp bài & Chấm điểm
            </button>
          </div>
        </div>
      )}

      {mode === 'exam' && examPhase === 'submitted' && examResult && (
        <div className="space-y-6">
          {/* Score & Weak Module Breakdown */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-4">
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center ${
                    examResult.pct >= 70
                      ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400'
                      : 'bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400'
                  }`}
                >
                  <Award className="w-8 h-8" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Kết quả bài thi thử
                  </div>
                  <div className="text-3xl font-extrabold">
                    {examResult.correct} / {examResult.total}{' '}
                    <span className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
                      ({examResult.pct}%)
                    </span>
                  </div>
                  {bestExamScore && (
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Kỷ lục cao nhất đã lưu: {bestExamScore.score}/{bestExamScore.total}
                    </div>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={startNewExam}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-bold text-sm self-start sm:self-auto"
              >
                <RotateCcw className="w-4 h-4" />
                Thi lại đề mới
              </button>
            </div>

            {/* Weak Modules Recommendation */}
            {examResult.weakModules.length > 0 && (
              <div className="rounded-xl bg-amber-50/80 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-900 p-4 space-y-3">
                <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300 font-bold text-sm">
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
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-amber-300 dark:border-amber-800 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:border-indigo-500 transition-colors"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-indigo-500" />
                        M{mod?.number}: {mod?.title} ({wm.correct}/{wm.total} = {wm.pct}%)
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Breakdown per module */}
            <div>
              <h3 className="text-sm font-bold mb-3">Thống kê chi tiết theo từng chương</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {examResult.breakdown.map((b) => {
                  const mod = moduleMap[b.moduleId];
                  return (
                    <Link
                      key={b.moduleId}
                      to={`/module/${b.moduleId}`}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 hover:border-indigo-500 transition-colors flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                          Module {mod?.number}: {mod?.title}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          Đúng {b.correct}/{b.total} câu
                        </div>
                      </div>
                      <span
                        className={`text-xs font-extrabold px-2 py-1 rounded-md shrink-0 ${
                          b.pct >= 70
                            ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                            : 'bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300'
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

          {/* Detailed Review of All 30 Questions */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Xem lại toàn bộ đáp án & giải thích</h3>
            {examQuestions.map((q, idx) => {
              const userChoice = examAnswers[q.id];
              const isCorrect = userChoice === q.correctIndex;
              const mod = moduleMap[q.moduleId];
              return (
                <div
                  key={q.id}
                  className={`rounded-2xl bg-white dark:bg-slate-900 border p-5 space-y-3 ${
                    isCorrect
                      ? 'border-emerald-300 dark:border-emerald-800'
                      : 'border-rose-300 dark:border-rose-800'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">
                        Câu {idx + 1} • M{mod?.number}
                      </span>
                      {isCorrect ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2 className="w-4 h-4" /> Đúng
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 dark:text-rose-400">
                          <XCircle className="w-4 h-4" />{' '}
                          {userChoice === undefined ? 'Chưa chọn' : 'Sai'}
                        </span>
                      )}
                    </div>
                    <Link
                      to={`/module/${q.moduleId}`}
                      className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline font-medium"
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
                          className={`rounded-lg px-3 py-2 border flex items-start gap-2 ${
                            isRight
                              ? 'border-emerald-400 bg-emerald-50/70 dark:bg-emerald-950/30'
                              : isPicked
                              ? 'border-rose-400 bg-rose-50/70 dark:bg-rose-950/30'
                              : 'border-slate-200 dark:border-slate-800 opacity-75'
                          }`}
                        >
                          <span className="font-bold text-xs mt-0.5">
                            {String.fromCharCode(65 + optIdx)}.
                          </span>
                          <MathText text={opt} className="text-sm [&>p]:my-0" />
                        </div>
                      );
                    })}
                  </div>

                  <div className="rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900 p-3.5 text-sm">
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
