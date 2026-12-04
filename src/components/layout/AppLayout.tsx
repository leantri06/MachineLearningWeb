import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Download,
  FileText,
  GraduationCap,
  Layers,
  Menu,
  Moon,
  Search,
  Sparkles,
  Sun,
  Upload,
  X,
} from 'lucide-react';
import { modules } from '../../data/modules';
import { useLearning } from '../../context/LearningContext';
import { CourseModule, ModuleId } from '../../types/course';
import { flashcards } from '../../data/flashcards';

interface AppLayoutProps {
  children: React.ReactNode;
}

export function getModuleCompletion(
  mod: CourseModule,
  completedSections: Record<string, boolean>,
  solvedSubQuestions: Record<string, { answer: string; correct: boolean }>
): { done: number; total: number; pct: number } {
  const secTotal = mod.sections.length;
  const secDone = mod.sections.filter((s) => completedSections[`${mod.id}:${s.id}`]).length;
  const hwSubs = mod.homework.flatMap((h) => h.subQuestions);
  const hwTotal = hwSubs.length;
  const hwDone = hwSubs.filter((q) => solvedSubQuestions[q.id]?.correct).length;
  const total = secTotal + hwTotal;
  const done = secDone + hwDone;
  return {
    done,
    total,
    pct: total === 0 ? 0 : Math.round((done / total) * 100),
  };
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const { state, toggleTheme, exportProgressJson, importProgressJson } = useLearning();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [importMsg, setImportMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Ctrl+K shortcut for global search
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results: { type: string; title: string; subtitle: string; to: string }[] = [];

    for (const mod of modules) {
      if (
        mod.title.toLowerCase().includes(q) ||
        mod.englishTitle.toLowerCase().includes(q) ||
        mod.subtitle.toLowerCase().includes(q)
      ) {
        results.push({
          type: `Module ${mod.number}`,
          title: mod.title,
          subtitle: mod.englishTitle,
          to: `/module/${mod.id}`,
        });
      }
      for (const sec of mod.sections) {
        const hit =
          sec.title.toLowerCase().includes(q) ||
          sec.englishTerms.some((t) => t.toLowerCase().includes(q)) ||
          sec.whyItMatters.toLowerCase().includes(q) ||
          sec.mathContent.toLowerCase().includes(q);
        if (hit) {
          results.push({
            type: `M${mod.number} Bài giảng`,
            title: sec.title,
            subtitle: sec.englishTerms.slice(0, 3).join(' • '),
            to: `/module/${mod.id}?sec=${sec.id}`,
          });
        }
      }
      for (const hw of mod.homework) {
        if (hw.title.toLowerCase().includes(q) || hw.statement.toLowerCase().includes(q)) {
          results.push({
            type: `M${mod.number} Bài tập`,
            title: hw.title,
            subtitle: hw.sourcePdf ?? 'Bài tập tự luyện',
            to: `/module/${mod.id}?tab=homework`,
          });
        }
      }
    }

    for (const fc of flashcards) {
      if (
        fc.frontTitle.toLowerCase().includes(q) ||
        fc.frontPrompt.toLowerCase().includes(q) ||
        fc.backExplanation.toLowerCase().includes(q)
      ) {
        results.push({
          type: 'Flashcard',
          title: fc.frontTitle,
          subtitle: fc.frontPrompt,
          to: '/flashcards',
        });
      }
    }
    return results.slice(0, 18);
  }, [searchQuery]);

  const handleExport = () => {
    const blob = new Blob([exportProgressJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hcmut-ml-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = importProgressJson(String(reader.result ?? ''));
      setImportMsg(ok ? 'Đã khôi phục tiến độ!' : 'File JSON không hợp lệ.');
      setTimeout(() => setImportMsg(null), 3000);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const foundationMods = modules.filter((m) => m.part === 'foundation');
  const classicalMods = modules.filter((m) => m.part === 'classical');
  const dlMods = modules.filter((m) => m.part === 'deeplearning');

  const overallStats = useMemo(() => {
    let done = 0;
    let total = 0;
    for (const m of modules) {
      const c = getModuleCompletion(m, state.completedSections, state.solvedSubQuestions);
      done += c.done;
      total += c.total;
    }
    return { done, total, pct: total === 0 ? 0 : Math.round((done / total) * 100) };
  }, [state.completedSections, state.solvedSubQuestions]);

  const renderModuleNav = (mod: CourseModule) => {
    const active = location.pathname === `/module/${mod.id}`;
    const comp = getModuleCompletion(mod, state.completedSections, state.solvedSubQuestions);
    return (
      <Link
        key={mod.id}
        to={`/module/${mod.id}`}
        onClick={() => setSidebarOpen(false)}
        className={`group flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors ${
          active
            ? 'bg-indigo-600 text-white shadow-sm'
            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
        }`}
      >
        <span
          className={`flex-shrink-0 w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold ${
            active
              ? 'bg-white/20 text-white'
              : comp.pct === 100
              ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
              : 'bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
          }`}
        >
          {comp.pct === 100 ? <CheckCircle2 className="w-3.5 h-3.5" /> : mod.number}
        </span>
        <div className="min-w-0 flex-1">
          <div className="truncate font-medium">{mod.title}</div>
          <div
            className={`text-[11px] truncate ${
              active ? 'text-indigo-100' : 'text-slate-400 dark:text-slate-500'
            }`}
          >
            {comp.pct}% • {mod.englishTitle}
          </div>
        </div>
      </Link>
    );
  };

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden no-print"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`no-print fixed lg:sticky top-0 left-0 z-50 h-screen w-72 flex-shrink-0 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <Link to="/" onClick={() => setSidebarOpen(false)} className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center text-white font-bold shadow">
              ML
            </div>
            <div>
              <div className="font-bold text-sm leading-tight">ML Zero-to-Hero</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">HCMUT • 13 Modules</div>
            </div>
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Đóng menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Overall progress bar */}
        <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-medium text-slate-600 dark:text-slate-400">Tiến độ toàn khóa</span>
            <span className="font-bold text-indigo-600 dark:text-indigo-400">{overallStats.pct}%</span>
          </div>
          <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all duration-300"
              style={{ width: `${overallStats.pct}%` }}
            />
          </div>
        </div>

        {/* Nav links */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-5">
          <div>
            <Link
              to="/"
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium ${
                location.pathname === '/'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Compass className="w-4 h-4" />
              Tổng quan & Lộ trình
            </Link>
          </div>

          <div>
            <div className="px-3 mb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Nền tảng Toán học
            </div>
            <div className="space-y-1">{foundationMods.map(renderModuleNav)}</div>
          </div>

          <div>
            <div className="px-3 mb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Phần I: Học Máy Cổ Điển
            </div>
            <div className="space-y-1">{classicalMods.map(renderModuleNav)}</div>
          </div>

          <div>
            <div className="px-3 mb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Phần II: Học Sâu (Deep Learning)
            </div>
            <div className="space-y-1">{dlMods.map(renderModuleNav)}</div>
          </div>

          <div>
            <div className="px-3 mb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Phòng Luyện Thi
            </div>
            <div className="space-y-1">
              {[
                { to: '/generator', icon: Calculator, label: 'Sinh bài tập vô hạn' },
                { to: '/quiz', icon: GraduationCap, label: 'Trắc nghiệm & Thi thử' },
                { to: '/flashcards', icon: Layers, label: 'Flashcards công thức' },
                { to: '/cheatsheet', icon: FileText, label: 'Tờ phao Cheat-Sheet' },
              ].map((item) => {
                const Icon = item.icon;
                const active = location.pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      active
                        ? 'bg-violet-600 text-white shadow-sm'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </nav>

        {/* Backup / Restore footer */}
        <div className="p-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
          {importMsg && (
            <div className="text-xs text-center text-emerald-600 dark:text-emerald-400 font-medium">
              {importMsg}
            </div>
          )}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleExport}
              className="flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              title="Xuất tiến độ học tập ra file JSON"
            >
              <Download className="w-3.5 h-3.5" />
              Xuất JSON
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              title="Nhập lại tiến độ từ file JSON"
            >
              <Upload className="w-3.5 h-3.5" />
              Nhập JSON
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportFile}
              className="hidden"
            />
          </div>
        </div>
      </aside>

      {/* Main Content Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="no-print sticky top-0 z-30 h-14 bg-white/85 dark:bg-slate-900/85 backdrop-blur border-b border-slate-200 dark:border-slate-800 px-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Mở menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/80 dark:hover:bg-slate-700/80 text-sm text-slate-500 dark:text-slate-400 transition-colors w-56 sm:w-80"
            >
              <Search className="w-4 h-4" />
              <span className="truncate flex-1 text-left">Tìm khái niệm, công thức, bài tập...</span>
              <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono rounded bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700">
                Ctrl+K
              </kbd>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/generator"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Luyện đề nhanh
            </Link>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              aria-label="Chuyển giao diện Sáng / Tối"
              title="Chuyển giao diện Sáng / Tối"
            >
              {state.theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-700" />
              )}
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">{children}</main>
      </div>

      {/* Global Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center pt-20 px-4 no-print"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-800">
              <Search className="w-5 h-5 text-slate-400" />
              <input
                autoFocus
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Gõ từ khóa (vd: Entropy, AdaBoost, Bayes, KKT, Dropout, LSTM, Backprop...)"
                className="flex-1 bg-transparent outline-none text-sm text-slate-900 dark:text-white"
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="text-xs px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-500"
              >
                ESC
              </button>
            </div>
            <div className="max-h-96 overflow-y-auto p-2">
              {!searchQuery.trim() ? (
                <div className="p-6 text-center text-sm text-slate-500">
                  Nhập thuật ngữ tiếng Anh, khái niệm tiếng Việt hoặc tên thuật toán để tìm nhanh trên toàn bộ 13 Module và 50+ Flashcards.
                </div>
              ) : searchResults.length === 0 ? (
                <div className="p-6 text-center text-sm text-slate-500">
                  Không tìm thấy kết quả phù hợp cho "{searchQuery}".
                </div>
              ) : (
                <div className="space-y-1">
                  {searchResults.map((res, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchQuery('');
                        navigate(res.to);
                      }}
                      className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-950/40 flex items-center justify-between gap-3 transition-colors"
                    >
                      <div className="min-w-0">
                        <div className="font-semibold text-sm text-slate-900 dark:text-white truncate">
                          {res.title}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                          {res.subtitle}
                        </div>
                      </div>
                      <span className="flex-shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400">
                        {res.type}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
