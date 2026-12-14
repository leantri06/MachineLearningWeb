import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  Clock,
  FileCheck2,
  FileText,
  GraduationCap,
  Layers,
  PlayCircle,
} from 'lucide-react';
import { modules } from '../data/modules';
import { useLearning } from '../context/LearningContext';
import { getModuleCompletion } from '../components/layout/AppLayout';
import { quizBank } from '../data/quizBank';
import { flashcards } from '../data/flashcards';
import { generatorTypes } from '../utils/problemGenerators';
import { allFinalExamExercises, finalExamTopics } from '../data/finalExam';

export const DashboardPage: React.FC = () => {
  const { state } = useLearning();

  const stats = useMemo(() => {
    let secDone = 0;
    let secTotal = 0;
    let hwDone = 0;
    let hwTotal = 0;
    for (const m of modules) {
      secTotal += m.sections.length;
      secDone += m.sections.filter((s) => state.completedSections[`${m.id}:${s.id}`]).length;
      const subs = m.homework.flatMap((h) => h.subQuestions);
      hwTotal += subs.length;
      hwDone += subs.filter((q) => state.solvedSubQuestions[q.id]?.correct).length;
    }
    const masteredCards = flashcards.filter(
      (f) => state.flashcardStatus[f.id] === 'mastered'
    ).length;
    return { secDone, secTotal, hwDone, hwTotal, masteredCards };
  }, [state]);

  const lastMod = modules.find((m) => m.id === state.lastVisitedModule) ?? modules[0];

  const partGroups = [
    {
      key: 'foundation',
      code: '00',
      badge: 'Khởi động',
      title: 'Toán Nền Tảng Cho Machine Learning',
      desc: 'Trang bị trực giác ma trận, đạo hàm vector, trị riêng và định lý Bayes trước khi vào thuật toán.',
    },
    {
      key: 'classical',
      code: '01',
      badge: 'Phần I',
      title: 'Học Máy Cổ Điển (Classical Machine Learning)',
      desc: 'Cây quyết định, Ensemble, Hồi quy Tuyến tính/Logistic, Bayes & Gaussian NB, GA, PCA/LDA, SVM và Mô hình Đồ thị (Factors, HMM, CRF).',
    },
    {
      key: 'deeplearning',
      code: '02',
      badge: 'Phần II',
      title: 'Học Sâu (Deep Learning)',
      desc: 'MLP & Backpropagation, Regularization (Dropout, BatchNorm, Label Smoothing), Optimization (AdamW, SAM) đến CNN & RNN/LSTM.',
    },
  ] as const;

  return (
    <div className="space-y-9">
      {/* Calm Editorial Hero */}
      <section className="surface-card relative overflow-hidden p-6 sm:p-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-accent/10 blur-3xl"
        />
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-soft text-accent-text border border-accent-border/70 text-xs font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            Lộ trình tự học Machine Learning · HCMUT
          </div>

          <h1 className="text-2xl sm:text-[32px] font-bold tracking-tight text-ink leading-[1.22]">
            Học hiểu bản chất, luyện thi tự luận trọn bộ 22 Slide &amp; 10 Đề Bài Tập
          </h1>

          <p className="text-ink-secondary text-sm sm:text-[15px] leading-relaxed max-w-2xl">
            Thiết kế tối giản để đọc lâu không mỏi mắt: giải thích trực giác tiếng Việt đối chiếu thuật ngữ tiếng Anh, mô phỏng kéo-thả trực quan, bài tập kiểm tra đáp số từng ý và kho ôn thi cuối kỳ 9 chuyên đề.
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <Link to="/final-exam" className="btn-primary px-4 py-2.5 text-sm">
              <FileCheck2 className="w-4 h-4" />
              Ôn Thi Cuối Kỳ Tự Luận (9 Dạng · 5×4)
            </Link>
            <Link to={`/module/${lastMod.id}`} className="btn-secondary px-4 py-2.5 text-sm">
              <PlayCircle className="w-4 h-4 text-accent-text" />
              Tiếp tục: M{lastMod.number} — {lastMod.title}
            </Link>
            <Link to="/generator" className="btn-soft px-4 py-2.5 text-sm">
              <Calculator className="w-4 h-4" />
              Sinh bài tính tay
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Final Exam Strip (Calm, Clear, Non-Neon) */}
      <section>
        <Link
          to="/final-exam"
          className="group block rounded-2xl bg-accent-soft/55 hover:bg-accent-soft/80 border border-accent-border p-5 sm:p-6 transition-all"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-accent-text">
                <FileCheck2 className="w-4 h-4" />
                Trọng tâm thi cuối kỳ · Cấu trúc 5 câu × 4 ý nhỏ
              </div>
              <div className="text-lg sm:text-xl font-bold text-ink">
                Tổng ôn {finalExamTopics.length} chuyên đề tự luận ({allFinalExamExercises.length} bài × 4 ý = {allFinalExamExercises.length * 4} ý)
              </div>
              <p className="text-xs sm:text-sm text-ink-secondary">
                Lý thuyết viết cực dễ hiểu kèm ví dụ số nhỏ · 45 câu lý thuyết hay ra ý a, b · 36 bài tập chia theo dạng &amp; 4 đề thi thử 90 phút.
              </p>
            </div>
            <span className="btn-primary px-4 py-2.5 text-xs sm:text-sm shrink-0 self-start sm:self-center">
              Vào ôn ngay
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
        </Link>
      </section>

      {/* Stats Grid */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        {[
          {
            label: 'Mục lý thuyết đã xong',
            value: stats.secDone,
            sub: `/ ${stats.secTotal}`,
            icon: BookOpen,
            tone: 'text-accent-text bg-accent-soft',
          },
          {
            label: 'Ý bài tập tính đúng',
            value: stats.hwDone,
            sub: `/ ${stats.hwTotal}`,
            icon: CheckCircle2,
            tone: 'text-sage bg-sage-soft',
          },
          {
            label: 'Flashcards đã thuộc',
            value: stats.masteredCards,
            sub: `/ ${flashcards.length}`,
            icon: Layers,
            tone: 'text-mist bg-mist-soft',
          },
          {
            label: 'Ngân hàng trắc nghiệm',
            value: quizBank.length,
            sub: 'câu hỏi',
            icon: GraduationCap,
            tone: 'text-sand bg-sand-soft',
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="surface-card p-4 sm:p-5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-ink-secondary">{item.label}</span>
                <span
                  className={`w-7 h-7 rounded-lg flex items-center justify-center ${item.tone}`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </span>
              </div>
              <div className="text-2xl font-bold font-display tabular-nums text-ink">
                {item.value}{' '}
                <span className="text-sm font-normal text-ink-muted">{item.sub}</span>
              </div>
            </div>
          );
        })}
      </section>

      {/* Learning Roadmap by Part */}
      {partGroups.map((group) => {
        const partMods = modules.filter((m) => m.part === group.key);
        return (
          <section key={group.key} className="space-y-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded-md bg-subtle text-ink-secondary border border-line">
                  {group.code} · {group.badge}
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-ink">{group.title}</h2>
              <p className="text-sm text-ink-secondary max-w-3xl">{group.desc}</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {partMods.map((mod) => {
                const comp = getModuleCompletion(
                  mod,
                  state.completedSections,
                  state.solvedSubQuestions
                );
                return (
                  <Link
                    key={mod.id}
                    to={`/module/${mod.id}`}
                    className="group surface-card hover:border-accent/50 hover:shadow-card-hover p-5 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-md bg-subtle text-ink-secondary group-hover:bg-accent-soft group-hover:text-accent-text transition-colors">
                          Module {mod.number}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-ink-muted">
                          <Clock className="w-3.5 h-3.5" />~{mod.estimatedMinutes}p
                        </span>
                      </div>
                      <h3 className="font-bold text-[15px] text-ink group-hover:text-accent-text transition-colors leading-snug">
                        {mod.title}
                      </h3>
                      <div className="text-xs text-ink-muted mt-0.5 mb-2">{mod.englishTitle}</div>
                      <p className="text-xs text-ink-secondary line-clamp-2 leading-relaxed">
                        {mod.subtitle}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-line/80 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-ink-muted">
                          {mod.sections.length} mục giảng · {mod.homework.length} bài tập
                        </span>
                        <span className="font-mono font-semibold text-accent-text">{comp.pct}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-subtle overflow-hidden">
                        <div
                          className="h-full rounded-full bg-accent transition-all duration-300"
                          style={{ width: `${comp.pct}%` }}
                        />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}

      {/* Quick Study Tools */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-bold text-ink">Công Cụ Ôn Tập Bổ Trợ</h2>
          <p className="text-sm text-ink-secondary">
            Luyện tốc độ bấm máy, ôn công thức nhanh và in tờ phao tóm tắt.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {[
            {
              to: '/generator',
              icon: Calculator,
              title: 'Sinh Bài Tập Vô Hạn',
              desc: `${generatorTypes.length} dạng bài tính tay tự đổi số & chấm điểm`,
            },
            {
              to: '/quiz',
              icon: GraduationCap,
              title: 'Trắc Nghiệm & Thi Thử',
              desc: `${quizBank.length} câu lý thuyết, chế độ thi thử 45 phút`,
            },
            {
              to: '/flashcards',
              icon: Layers,
              title: 'Flashcards Công Thức',
              desc: `${flashcards.length} thẻ lật ghi nhớ công thức cốt lõi`,
            },
            {
              to: '/cheatsheet',
              icon: FileText,
              title: 'Tờ Phao Cheat-Sheet',
              desc: `Tổng hợp ${modules.length} chương, tối ưu in A4 / PDF`,
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.to}
                to={card.to}
                className="group surface-card hover:border-accent/50 hover:shadow-card-hover p-5 transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="w-9 h-9 rounded-xl bg-subtle group-hover:bg-accent-soft text-ink-secondary group-hover:text-accent-text flex items-center justify-center transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-sm text-ink">{card.title}</div>
                    <div className="text-xs text-ink-secondary mt-1 leading-relaxed">
                      {card.desc}
                    </div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent-text">
                  Mở ngay
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
};
