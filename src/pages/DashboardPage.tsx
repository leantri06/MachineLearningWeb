import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  Clock,
  FileText,
  GraduationCap,
  Layers,
  PlayCircle,
  Sparkles,
} from 'lucide-react';
import { modules } from '../data/modules';
import { useLearning } from '../context/LearningContext';
import { getModuleCompletion } from '../components/layout/AppLayout';
import { quizBank } from '../data/quizBank';
import { flashcards } from '../data/flashcards';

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
      badge: 'Khởi động',
      title: 'Phần 0: Toán Nền Tảng Cho Machine Learning',
      desc: 'Trang bị trực giác ma trận, đạo hàm vector, trị riêng và định lý Bayes trước khi vào thuật toán.',
      color: 'from-amber-500 to-orange-600',
    },
    {
      key: 'classical',
      badge: 'Phần I',
      title: 'Học Máy Cổ Điển (Classical Machine Learning)',
      desc: 'Từ khái niệm nền tảng, Cây quyết định, Ensemble, Bayes, GA, Giảm chiều PCA/LDA, SVM đến Mô hình Đồ thị & CRF.',
      color: 'from-indigo-500 to-blue-600',
    },
    {
      key: 'deeplearning',
      badge: 'Phần II',
      title: 'Học Sâu (Deep Learning)',
      desc: 'Từ MLP & Backpropagation, Regularization/Dropout, Optimization (Adam/Focal/Huber) đến CNN & RNN/LSTM.',
      color: 'from-violet-500 to-purple-600',
    },
  ] as const;

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 text-white p-6 sm:p-8 shadow-lg">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold backdrop-blur">
            <Sparkles className="w-3.5 h-3.5" />
            Lộ trình tự học toàn bộ môn Machine Learning (HCMUT) từ con số 0
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Học Hiểu Bản Chất, Chinh Phục Trọn Vẹn 12 Bộ Slide & 10 Đề Bài Tập
          </h1>
          <p className="text-indigo-100 text-sm sm:text-base leading-relaxed">
            Mỗi chương được thiết kế theo 4 bước: <strong>Giải thích trực quan bằng tiếng Việt</strong> (đối chiếu thuật ngữ slide tiếng Anh) → <strong>Mô phỏng kéo-thả tương tác</strong> → <strong>Bài tập tính tay kiểm tra đáp số từng ý</strong> → <strong>Xem Slide & Đề PDF gốc</strong>.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to={`/module/${lastMod.id}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-indigo-700 font-bold text-sm shadow hover:bg-indigo-50 transition-colors"
            >
              <PlayCircle className="w-4 h-4" />
              Tiếp tục: Module {lastMod.number} — {lastMod.title}
            </Link>
            <Link
              to="/generator"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm backdrop-blur transition-colors"
            >
              <Calculator className="w-4 h-4" />
              Sinh đề tính tay vô hạn
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-medium mb-1">
            <span>Mục lý thuyết đã xong</span>
            <BookOpen className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="text-2xl font-bold">
            {stats.secDone} <span className="text-sm font-normal text-slate-400">/ {stats.secTotal}</span>
          </div>
        </div>
        <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-medium mb-1">
            <span>Ý bài tập tính đúng</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-bold">
            {stats.hwDone} <span className="text-sm font-normal text-slate-400">/ {stats.hwTotal}</span>
          </div>
        </div>
        <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-medium mb-1">
            <span>Flashcards đã thuộc</span>
            <Layers className="w-4 h-4 text-violet-500" />
          </div>
          <div className="text-2xl font-bold">
            {stats.masteredCards}{' '}
            <span className="text-sm font-normal text-slate-400">/ {flashcards.length}</span>
          </div>
        </div>
        <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-medium mb-1">
            <span>Ngân hàng trắc nghiệm</span>
            <GraduationCap className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-bold">
            {quizBank.length} <span className="text-sm font-normal text-slate-400">câu hỏi</span>
          </div>
        </div>
      </section>

      {/* Learning Roadmap by Part */}
      {partGroups.map((group) => {
        const partMods = modules.filter((m) => m.part === group.key);
        return (
          <section key={group.key} className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <span
                  className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold text-white bg-gradient-to-r ${group.color} mb-1.5`}
                >
                  {group.badge}
                </span>
                <h2 className="text-xl font-bold">{group.title}</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">{group.desc}</p>
              </div>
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
                    className="group rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 dark:hover:border-indigo-500 p-5 flex flex-col justify-between transition-all hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400">
                          Module {mod.number}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                          <Clock className="w-3.5 h-3.5" />~{mod.estimatedMinutes}p
                        </span>
                      </div>
                      <h3 className="font-bold text-base group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {mod.title}
                      </h3>
                      <div className="text-xs font-medium text-slate-400 mb-2">{mod.englishTitle}</div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                        {mod.subtitle}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-500 dark:text-slate-400">
                          {mod.sections.length} mục giảng • {mod.homework.length} bài tập
                        </span>
                        <span className="font-bold text-indigo-600 dark:text-indigo-400">
                          {comp.pct}%
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className="h-full bg-indigo-500 transition-all duration-300"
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

      {/* Exam Center Quick Access */}
      <section className="rounded-2xl bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 p-6">
        <h2 className="text-lg font-bold mb-4">Khu Vực Ôn Tập & Kiểm Tra Kiến Thức</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            {
              to: '/generator',
              icon: Calculator,
              title: 'Sinh Bài Tập Vô Hạn',
              desc: '8 dạng bài tính tay tự đổi số & chấm điểm',
            },
            {
              to: '/quiz',
              icon: GraduationCap,
              title: 'Trắc Nghiệm & Thi Thử',
              desc: `${quizBank.length}+ câu hỏi lý thuyết, chế độ thi 45 phút`,
            },
            {
              to: '/flashcards',
              icon: Layers,
              title: 'Flashcards Công Thức',
              desc: `${flashcards.length}+ thẻ lật ghi nhớ công thức cốt lõi`,
            },
            {
              to: '/cheatsheet',
              icon: FileText,
              title: 'Tờ Phao Cheat-Sheet',
              desc: 'Tổng hợp 13 chương, tối ưu in A4 / xuất PDF',
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.to}
                to={card.to}
                className="rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 hover:border-violet-500 transition-colors flex flex-col justify-between gap-3"
              >
                <div>
                  <Icon className="w-6 h-6 text-violet-600 dark:text-violet-400 mb-2" />
                  <div className="font-bold text-sm">{card.title}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{card.desc}</div>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-violet-600 dark:text-violet-400">
                  Mở ngay <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
};
