import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Calculator,
  CheckCircle2,
  Compass,
  Download,
  FileCheck2,
  FileText,
  GraduationCap,
  Layers,
  Menu,
  Moon,
  Search,
  Sun,
  Upload,
  X,
} from 'lucide-react';
import { modules } from '../../data/modules';
import { useLearning } from '../../context/LearningContext';
import { CourseModule } from '../../types/course';
import { flashcards } from '../../data/flashcards';
import { finalExamTopics } from '../../data/finalExam';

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

    for (const topic of finalExamTopics) {
      if (
        topic.title.toLowerCase().includes(q) ||
        topic.englishTitle.toLowerCase().includes(q) ||
        topic.shortTitle.toLowerCase().includes(q) ||
        topic.summary.toLowerCase().includes(q) ||
        topic.examWeightNote.toLowerCase().includes(q)
      ) {
        results.push({
          type: `Ôn Cuối Kỳ • ${topic.badge}`,
          title: topic.title,
          subtitle: topic.englishTitle,
          to: `/final-exam?topic=${topic.id}`,
        });
      }
      for (const qa of topic.theoryQA) {
        if (
          qa.question.toLowerCase().includes(q) ||
          qa.modelAnswer.toLowerCase().includes(q)
        ) {
          results.push({
            type: `Lý Thuyết Ý a,b • ${topic.shortTitle}`,
            title: qa.question.replace(/\*\*|\$/g, '').slice(0, 72),
            subtitle: `${qa.tag} • ${topic.title}`,
            to: `/final-exam?topic=${topic.id}`,
          });
        }
      }
      for (const st of topic.subTypes) {
        for (const ex of st.exercises) {
          if (
            ex.title.toLowerCase().includes(q) ||
            ex.statement.toLowerCase().includes(q) ||
            ex.tags.some((t) => t.toLowerCase().includes(q))
          ) {
            results.push({
              type: `Bài Tự Luận • ${ex.code}`,
              title: ex.title,
              subtitle: `${topic.shortTitle} • ${st.code}`,
              to: `/final-exam?topic=${topic.id}`,
            });
          }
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
      setImportMsg(ok ? 'Đã khôi phục tiến độ.' : 'File JSON không hợp lệ.');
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
        className={`group flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[13.5px] transition-colors ${
          active
            ? 'bg-accent-soft text-accent-text font-semibold border border-accent-border/70'
            : 'text-ink-secondary hover:bg-subtle hover:text-ink border border-transparent'
        }`}
      >
        <span
          className={`flex-shrink-0 w-6 h-6 rounded-lg flex items-center justify-center text-[11px] font-mono font-semibold transition-colors ${
            active
              ? 'bg-accent text-white'
              : comp.pct === 100
              ? 'bg-sage-soft text-sage'
              : 'bg-subtle text-ink-muted group-hover:text-ink'
          }`}
        >
          {comp.pct === 100 ? <CheckCircle2 className="w-3.5 h-3.5" /> : mod.number}
        </span>
        <div className="min-w-0 flex-1">
          <div className="truncate leading-snug">{mod.title}</div>
          <div
            className={`text-[11px] truncate ${
              active ? 'text-accent-text/75' : 'text-ink-muted'
            }`}
          >
            {comp.pct}% · {mod.englishTitle}
          </div>
        </div>
      </Link>
    );
  };

  return (
    <div className="min-h-screen flex bg-canvas text-ink">
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-ink/30 backdrop-blur-[2px] lg:hidden no-print"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`no-print fixed lg:sticky top-0 left-0 z-50 h-screen w-[276px] flex-shrink-0 bg-surface border-r border-line flex flex-col transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="px-4 h-14 border-b border-line flex items-center justify-between">
          <Link to="/" onClick={() => setSidebarOpen(false)} className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center text-white font-display font-bold text-xs tracking-tight">
              ML
            </div>
            <div>
              <div className="font-display font-bold text-sm leading-tight text-ink">
                ML Zero-to-Hero
              </div>
              <div className="text-[11px] text-ink-muted">HCMUT · {modules.length} Modules</div>
            </div>
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-ink-secondary hover:bg-subtle"
            aria-label="Đóng menu"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Overall progress bar */}
        <div className="px-4 py-3 border-b border-line bg-canvas/50">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-medium text-ink-secondary">Tiến độ toàn khóa</span>
            <span className="font-mono font-semibold text-accent-text">{overallStats.pct}%</span>
          </div>
          <div className="h-1.5 rounded-full bg-subtle overflow-hidden">
            <div
              className="h-full rounded-full bg-accent transition-all duration-300"
              style={{ width: `${overallStats.pct}%` }}
            />
          </div>
        </div>

        {/* Nav links */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-5">
          <div className="space-y-1">
            <Link
              to="/"
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[13.5px] transition-colors ${
                location.pathname === '/'
                  ? 'bg-accent-soft text-accent-text font-semibold border border-accent-border/70'
                  : 'text-ink-secondary hover:bg-subtle hover:text-ink border border-transparent font-medium'
              }`}
            >
              <Compass className="w-4 h-4" />
              Tổng quan & Lộ trình
            </Link>

            <Link
              to="/final-exam"
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-[13.5px] transition-colors ${
                location.pathname === '/final-exam'
                  ? 'bg-accent text-white font-semibold'
                  : 'bg-accent-soft/65 text-accent-text border border-accent-border/70 hover:bg-accent-soft font-semibold'
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <FileCheck2 className="w-4 h-4 flex-shrink-0" />
                <span className="truncate">Ôn Thi Cuối Kỳ (9 Dạng)</span>
              </span>
              <span
                className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-md flex-shrink-0 ${
                  location.pathname === '/final-exam'
                    ? 'bg-white/20 text-white'
                    : 'bg-surface text-accent-text border border-accent-border/70'
                }`}
              >
                5×4
              </span>
            </Link>
          </div>

          <div>
            <div className="px-2.5 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
              Phòng Luyện Thi
            </div>
            <div className="space-y-0.5">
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
                    className={`flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[13.5px] transition-colors ${
                      active
                        ? 'bg-accent-soft text-accent-text font-semibold border border-accent-border/70'
                        : 'text-ink-secondary hover:bg-subtle hover:text-ink border border-transparent font-medium'
                    }`}
                  >
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          <div>
            <div className="px-2.5 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
              Nền tảng Toán học
            </div>
            <div className="space-y-0.5">{foundationMods.map(renderModuleNav)}</div>
          </div>

          <div>
            <div className="px-2.5 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
              Phần I · Học Máy Cổ Điển
            </div>
            <div className="space-y-0.5">{classicalMods.map(renderModuleNav)}</div>
          </div>

          <div>
            <div className="px-2.5 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
              Phần II · Học Sâu (DL)
            </div>
            <div className="space-y-0.5">{dlMods.map(renderModuleNav)}</div>
          </div>
        </nav>

        {/* Backup / Restore footer */}
        <div className="p-3 border-t border-line space-y-2 bg-canvas/40">
          {importMsg && (
            <div className="text-xs text-center text-sage font-medium">{importMsg}</div>
          )}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleExport}
              className="btn-soft px-2.5 py-1.5 text-xs"
              title="Xuất tiến độ học tập ra file JSON"
            >
              <Download className="w-3.5 h-3.5" />
              Xuất JSON
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="btn-soft px-2.5 py-1.5 text-xs"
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
        {/* Minimalist Top Bar */}
        <header className="no-print sticky top-0 z-30 h-14 bg-canvas/85 backdrop-blur-md border-b border-line px-4 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl text-ink-secondary hover:bg-subtle"
              aria-label="Mở menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-surface border border-line hover:border-line-strong text-sm text-ink-muted hover:text-ink-secondary transition-colors w-52 sm:w-80 shadow-card"
            >
              <Search className="w-4 h-4 flex-shrink-0" />
              <span className="truncate flex-1 text-left text-[13px]">
                Tìm khái niệm, công thức, dạng bài...
              </span>
              <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono rounded-md bg-subtle text-ink-muted border border-line">
                Ctrl K
              </kbd>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/final-exam"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-accent-soft text-accent-text border border-accent-border/80 hover:bg-accent hover:text-white transition-colors"
            >
              <FileCheck2 className="w-3.5 h-3.5" />
              Ôn cuối kỳ (9 dạng)
            </Link>
            <button
              onClick={toggleTheme}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface border border-line hover:border-line-strong text-xs font-medium text-ink-secondary hover:text-ink transition-colors"
              aria-label="Chuyển giao diện Sáng / Tối"
              title="Chuyển giao diện Sáng dịu / Tối dịu"
            >
              {state.theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-sand" />
                  <span className="hidden sm:inline">Sáng dịu</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-ink-secondary" />
                  <span className="hidden sm:inline">Tối dịu</span>
                </>
              )}
            </button>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-8 max-w-6xl w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Global Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-ink/35 backdrop-blur-sm flex items-start justify-center pt-20 px-4 no-print"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl bg-surface border border-line-strong shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-line">
              <Search className="w-4 h-4 text-ink-muted" />
              <input
                autoFocus
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Gõ từ khóa (vd: SVM, MAP, AdaBoost, Bayes, LDA, PCA, MaxEnt, CRF...)"
                className="flex-1 bg-transparent outline-none text-sm text-ink placeholder:text-ink-muted"
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-subtle text-ink-muted border border-line hover:text-ink"
              >
                ESC
              </button>
            </div>
            <div className="max-h-96 overflow-y-auto p-2">
              {!searchQuery.trim() ? (
                <div className="p-8 text-center text-sm text-ink-muted">
                  Nhập thuật ngữ tiếng Anh, khái niệm tiếng Việt hoặc tên dạng bài để tìm nhanh trên toàn bộ {modules.length} Module, 9 chuyên đề cuối kỳ và {flashcards.length} Flashcards.
                </div>
              ) : searchResults.length === 0 ? (
                <div className="p-8 text-center text-sm text-ink-muted">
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
                      className="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-subtle flex items-center justify-between gap-3 transition-colors"
                    >
                      <div className="min-w-0">
                        <div className="font-semibold text-sm text-ink truncate">{res.title}</div>
                        <div className="text-xs text-ink-muted truncate mt-0.5">{res.subtitle}</div>
                      </div>
                      <span className="flex-shrink-0 text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-accent-soft text-accent-text border border-accent-border/60">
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
