import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Columns,
  ExternalLink,
  FileText,
  HelpCircle,
  Lightbulb,
  NotebookPen,
  Play,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { modules } from '../data/modules';
import { useLearning } from '../context/LearningContext';
import { MathText, InlineFormula } from '../components/common/MathText';
import { VisualizerRegistry } from '../components/visualizers/VisualizerRegistry';
import { HomeworkSubQuestion, ModuleId } from '../types/course';

type TabKey = 'lecture' | 'visualizer' | 'homework' | 'pdf';

export const ModulePage: React.FC = () => {
  const { moduleId } = useParams<{ moduleId: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    state,
    toggleSectionComplete,
    recordSubQuestionResult,
    setModuleNote,
    setLastVisitedModule,
  } = useLearning();

  const modIndex = modules.findIndex((m) => m.id === moduleId);
  const mod = modules[modIndex >= 0 ? modIndex : 0];
  const prevMod = modIndex > 0 ? modules[modIndex - 1] : null;
  const nextMod = modIndex >= 0 && modIndex < modules.length - 1 ? modules[modIndex + 1] : null;

  const initialTab = (searchParams.get('tab') as TabKey) || 'lecture';
  const [activeTab, setActiveTab] = useState<TabKey>(initialTab);
  const [splitPdfOpen, setSplitPdfOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);

  // Selected PDF state
  const [selectedPdfIdx, setSelectedPdfIdx] = useState(0);
  const [pdfPage, setPdfPage] = useState(1);

  // Homework interactive states
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<Record<string, { checked: boolean; correct: boolean }>>({});
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setLastVisitedModule(mod.id);
    setSelectedPdfIdx(0);
    setPdfPage(1);
    const tabParam = searchParams.get('tab') as TabKey | null;
    if (tabParam && ['lecture', 'visualizer', 'homework', 'pdf'].includes(tabParam)) {
      setActiveTab(tabParam);
    } else {
      setActiveTab('lecture');
    }
  }, [mod.id, searchParams, setLastVisitedModule]);

  // Scroll to section if ?sec=...
  useEffect(() => {
    const secId = searchParams.get('sec');
    if (secId && activeTab === 'lecture') {
      const el = document.getElementById(`sec-${secId}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [searchParams, activeTab]);

  const handleTabChange = (tab: TabKey) => {
    setActiveTab(tab);
    setSearchParams({ tab }, { replace: true });
  };

  const checkSubQuestion = (sub: HomeworkSubQuestion) => {
    const raw = (inputs[sub.id] ?? state.solvedSubQuestions[sub.id]?.answer ?? '').trim();
    if (sub.checkType === 'self_check') {
      setFeedback((p) => ({ ...p, [sub.id]: { checked: true, correct: true } }));
      recordSubQuestionResult(sub.id, raw || 'Đã tự kiểm tra', true);
      return;
    }

    if (sub.checkType === 'number') {
      // Allow fractions like "3/4" or comma decimals "0,75"
      const normalized = raw.replace(',', '.');
      let numVal = Number(normalized);
      if (Number.isNaN(numVal) && normalized.includes('/')) {
        const [a, b] = normalized.split('/').map(Number);
        if (!Number.isNaN(a) && !Number.isNaN(b) && b !== 0) numVal = a / b;
      }
      if (raw === '' || Number.isNaN(numVal)) {
        setFeedback((p) => ({ ...p, [sub.id]: { checked: true, correct: false } }));
        return;
      }
      const tol = sub.tolerance ?? 0.02;
      const targets = [
        ...(sub.expectedValue !== undefined ? [sub.expectedValue] : []),
        ...(sub.alternateValues ?? []),
      ];
      const ok = targets.some((t) => Math.abs(numVal - t) <= Math.max(tol, Math.abs(t) * 0.015));
      setFeedback((p) => ({ ...p, [sub.id]: { checked: true, correct: ok } }));
      recordSubQuestionResult(sub.id, raw, ok);
      return;
    }

    if (sub.checkType === 'text') {
      const clean = (s: string) => s.toLowerCase().replace(/\s+/g, '');
      const ok = sub.expectedText ? clean(raw) === clean(sub.expectedText) : raw.length > 0;
      setFeedback((p) => ({ ...p, [sub.id]: { checked: true, correct: ok } }));
      recordSubQuestionResult(sub.id, raw, ok);
    }
  };

  const selectedPdf = mod.pdfResources[selectedPdfIdx] ?? mod.pdfResources[0];
  const pdfUrl = selectedPdf
    ? `${import.meta.env.BASE_URL}pdfs/${encodeURIComponent(selectedPdf.filename)}#page=${pdfPage}`
    : '';

  const secDoneCount = useMemo(
    () => mod.sections.filter((s) => state.completedSections[`${mod.id}:${s.id}`]).length,
    [mod, state.completedSections]
  );

  return (
    <div className="space-y-6">
      {/* Module Header */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                Module {mod.number}
              </span>
              <span className="text-xs text-slate-400 font-medium">{mod.englishTitle}</span>
              <span className="text-xs text-slate-400">• ~{mod.estimatedMinutes} phút</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{mod.title}</h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-3xl">{mod.subtitle}</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setNotesOpen((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                notesOpen
                  ? 'bg-amber-500 text-white border-amber-500'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              <NotebookPen className="w-4 h-4" />
              Ghi chú riêng
            </button>
            {activeTab === 'lecture' && mod.pdfResources.length > 0 && (
              <button
                onClick={() => setSplitPdfOpen((v) => !v)}
                className={`hidden xl:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                  splitPdfOpen
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <Columns className="w-4 h-4" />
                {splitPdfOpen ? 'Đóng Slide song song' : 'Mở Slide song song'}
              </button>
            )}
          </div>
        </div>

        {/* Personal Notes Drawer */}
        {notesOpen && (
          <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <label className="block text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-1.5">
              Ghi chú cá nhân cho Module {mod.number} (Tự động lưu trên trình duyệt)
            </label>
            <textarea
              rows={3}
              value={state.moduleNotes[mod.id] ?? ''}
              onChange={(e) => setModuleNote(mod.id, e.target.value)}
              placeholder="Ghi lại mẹo nhớ công thức, câu hỏi thắc mắc hoặc điểm hay bị nhầm ở chương này..."
              className="w-full rounded-xl bg-amber-50/50 dark:bg-slate-950 border border-amber-200 dark:border-slate-700 p-3 text-sm outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>
        )}

        {/* 4 Tabs */}
        <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 dark:border-slate-800 pt-4">
          {[
            {
              key: 'lecture' as TabKey,
              icon: BookOpen,
              label: `Bài Giảng Từ Đầu (${secDoneCount}/${mod.sections.length})`,
            },
            { key: 'visualizer' as TabKey, icon: Play, label: 'Mô Phỏng Trực Quan' },
            {
              key: 'homework' as TabKey,
              icon: FileText,
              label: `Bài Tập & Lời Giải (${mod.homework.length} bài)`,
            },
            {
              key: 'pdf' as TabKey,
              icon: Sparkles,
              label: `Slide & Đề PDF Gốc (${mod.pdfResources.length})`,
            },
          ].map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.key;
            return (
              <button
                key={t.key}
                onClick={() => handleTabChange(t.key)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                  active
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: LECTURE */}
      {activeTab === 'lecture' && (
        <div className={splitPdfOpen ? 'grid xl:grid-cols-12 gap-6 items-start' : 'space-y-6'}>
          <div className={splitPdfOpen ? 'xl:col-span-7 space-y-6' : 'space-y-6'}>
            {mod.sections.map((sec, sIdx) => {
              const secKey = `${mod.id}:${sec.id}`;
              const isDone = Boolean(state.completedSections[secKey]);
              return (
                <article
                  key={sec.id}
                  id={`sec-${sec.id}`}
                  className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm"
                >
                  {/* Section header */}
                  <div className="px-5 py-4 bg-slate-50/80 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                          Phần {sIdx + 1}
                        </span>
                        {sec.slidePages && (
                          <span className="text-[11px] px-2 py-0.5 rounded bg-slate-200/70 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                            Slide: {sec.slidePages}
                          </span>
                        )}
                      </div>
                      <h2 className="text-lg sm:text-xl font-bold">{sec.title}</h2>
                      <div className="flex flex-wrap gap-1.5 mt-1.5">
                        {sec.englishTerms.map((term) => (
                          <span
                            key={term}
                            className="text-[11px] px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800/60"
                          >
                            {term}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => toggleSectionComplete(secKey)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                        isDone
                          ? 'bg-emerald-500 text-white'
                          : 'bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-emerald-500'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      {isDone ? 'Đã hiểu phần này' : 'Đánh dấu đã hiểu'}
                    </button>
                  </div>

                  {/* 4-layer pedagogical body */}
                  <div className="p-5 sm:p-6 space-y-5">
                    {/* Layer 1: Why it matters */}
                    <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/50 p-4">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-1.5">
                        <HelpCircle className="w-4 h-4" />
                        1. Tại sao cần học phần này?
                      </div>
                      <MathText text={sec.whyItMatters} />
                    </div>

                    {/* Layer 2: Intuition */}
                    <div className="rounded-xl bg-sky-50/70 dark:bg-sky-950/20 border border-sky-200/80 dark:border-sky-900/50 p-4">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400 mb-1.5">
                        <Lightbulb className="w-4 h-4" />
                        2. Trực giác đời thường
                      </div>
                      <MathText text={sec.intuition} />
                    </div>

                    {/* Layer 3: Math & Mechanics */}
                    <div className="space-y-3">
                      <div className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                        3. Cơ chế & Công thức toán học chi tiết
                      </div>
                      <MathText text={sec.mathContent} />

                      {sec.formulas && sec.formulas.length > 0 && (
                        <div className="grid sm:grid-cols-2 gap-3 pt-2">
                          {sec.formulas.map((f, fIdx) => (
                            <div
                              key={fIdx}
                              className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3.5"
                            >
                              <div className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                                {f.label}
                              </div>
                              <div className="overflow-x-auto py-1 text-center">
                                <InlineFormula latex={f.latex} display />
                              </div>
                              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                                <MathText text={f.meaning} className="text-xs" />
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Layer 4: Takeaways & Pitfalls */}
                    <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100 dark:border-slate-800">
                      <div className="rounded-xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200/70 dark:border-emerald-900/50 p-4">
                        <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-2">
                          Chốt lại cốt lõi
                        </div>
                        <ul className="space-y-1.5 text-sm">
                          {sec.keyTakeaways.map((kt, kIdx) => (
                            <li key={kIdx} className="flex items-start gap-2">
                              <Check className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                              <MathText text={kt} className="text-sm" />
                            </li>
                          ))}
                        </ul>
                      </div>

                      {sec.commonPitfalls && sec.commonPitfalls.length > 0 && (
                        <div className="rounded-xl bg-rose-50/60 dark:bg-rose-950/20 border border-rose-200/70 dark:border-rose-900/50 p-4">
                          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-400 mb-2">
                            <AlertTriangle className="w-3.5 h-3.5" />
                            Bẫy hay sai khi làm bài
                          </div>
                          <ul className="space-y-1.5 text-sm">
                            {sec.commonPitfalls.map((pf, pIdx) => (
                              <li key={pIdx} className="flex items-start gap-2">
                                <span className="text-rose-500 font-bold">•</span>
                                <MathText text={pf} className="text-sm" />
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {splitPdfOpen && selectedPdf && (
            <div className="hidden xl:block xl:col-span-5 sticky top-20 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
              <div className="p-3 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
                <select
                  value={selectedPdfIdx}
                  onChange={(e) => {
                    setSelectedPdfIdx(Number(e.target.value));
                    setPdfPage(1);
                  }}
                  className="text-xs font-medium bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-2 py-1.5 flex-1 min-w-0"
                >
                  {mod.pdfResources.map((p, idx) => (
                    <option key={p.filename} value={idx}>
                      {p.title}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  min={1}
                  max={selectedPdf.pageCount}
                  value={pdfPage}
                  onChange={(e) => setPdfPage(Math.max(1, Number(e.target.value)))}
                  className="w-16 text-xs text-center bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg py-1.5"
                  title="Tới trang"
                />
              </div>
              <iframe title={selectedPdf.title} src={pdfUrl} className="w-full h-[78vh] bg-slate-100" />
            </div>
          )}
        </div>
      )}

      {/* TAB 2: VISUALIZER */}
      {activeTab === 'visualizer' && (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm">
          <VisualizerRegistry moduleId={mod.id as ModuleId} />
        </div>
      )}

      {/* TAB 3: HOMEWORK */}
      {activeTab === 'homework' && (
        <div className="space-y-6">
          {mod.homework.map((hw, hIdx) => (
            <section
              key={hw.id}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm"
            >
              <div className="px-5 py-4 bg-slate-50/90 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-600 text-white">
                      Bài {hIdx + 1}
                    </span>
                    {hw.isSupplemental ? (
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-violet-100 dark:bg-violet-950 text-violet-700 dark:text-violet-300">
                        Bài tập bổ sung chuẩn Bách Khoa
                      </span>
                    ) : (
                      hw.sourcePdf && (
                        <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                          Nguồn: {hw.sourcePdf}
                        </span>
                      )
                    )}
                  </div>
                  <h3 className="text-lg font-bold mt-1">{hw.title}</h3>
                </div>
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4">
                  <MathText text={hw.statement} />
                </div>

                <div className="space-y-4">
                  {hw.subQuestions.map((sub) => {
                    const saved = state.solvedSubQuestions[sub.id];
                    const fb = feedback[sub.id];
                    const isCorrect = fb ? fb.correct : saved?.correct;
                    const showChecked = fb?.checked || Boolean(saved);
                    const hintOpen = Boolean(openHints[sub.id]);
                    const solOpen = Boolean(openSolutions[sub.id]);

                    return (
                      <div
                        key={sub.id}
                        className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3"
                      >
                        <div className="flex items-start gap-2.5">
                          <span className="px-2 py-0.5 rounded-md bg-slate-200/80 dark:bg-slate-800 text-xs font-bold flex-shrink-0 mt-0.5">
                            {sub.label}
                          </span>
                          <div className="flex-1 min-w-0">
                            <MathText text={sub.prompt} />
                          </div>
                        </div>

                        {/* Interactive Answer Input / Check */}
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          {sub.checkType !== 'self_check' ? (
                            <>
                              <input
                                type="text"
                                value={inputs[sub.id] ?? saved?.answer ?? ''}
                                onChange={(e) =>
                                  setInputs((p) => ({ ...p, [sub.id]: e.target.value }))
                                }
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') checkSubQuestion(sub);
                                }}
                                placeholder={
                                  sub.unitOrFormatHint ??
                                  (sub.checkType === 'number'
                                    ? 'Nhập đáp số (vd: 0.75 hoặc 3/4)'
                                    : 'Nhập câu trả lời...')
                                }
                                className="flex-1 min-w-[210px] max-w-sm rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                              />
                              <button
                                onClick={() => checkSubQuestion(sub)}
                                className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors"
                              >
                                Kiểm tra
                              </button>
                            </>
                          ) : (
                            <button
                              onClick={() => checkSubQuestion(sub)}
                              className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
                            >
                              Đánh dấu đã tự giải xong
                            </button>
                          )}

                          <button
                            onClick={() =>
                              setOpenHints((p) => ({ ...p, [sub.id]: !p[sub.id] }))
                            }
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60 text-xs font-semibold"
                          >
                            <Lightbulb className="w-3.5 h-3.5" />
                            {hintOpen ? 'Ẩn gợi ý' : 'Gợi ý công thức'}
                          </button>

                          <button
                            onClick={() =>
                              setOpenSolutions((p) => ({ ...p, [sub.id]: !p[sub.id] }))
                            }
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold"
                          >
                            <ChevronDown
                              className={`w-3.5 h-3.5 transition-transform ${
                                solOpen ? 'rotate-180' : ''
                              }`}
                            />
                            {solOpen ? 'Ẩn lời giải' : 'Lời giải từng bước'}
                          </button>
                        </div>

                        {showChecked && (
                          <div
                            className={`flex items-center gap-2 text-xs font-semibold ${
                              isCorrect
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : 'text-rose-600 dark:text-rose-400'
                            }`}
                          >
                            {isCorrect ? (
                              <>
                                <CheckCircle2 className="w-4 h-4" />
                                Chính xác! Bạn đã nắm vững ý này.
                              </>
                            ) : (
                              <>
                                <XCircle className="w-4 h-4" />
                                Chưa khớp đáp số chuẩn. Hãy xem gợi ý công thức hoặc đối chiếu lời giải từng bước nhé!
                              </>
                            )}
                          </div>
                        )}

                        {hintOpen && (
                          <div className="rounded-lg bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50 p-3 text-sm">
                            <div className="text-[11px] font-bold uppercase text-amber-700 dark:text-amber-400 mb-1">
                              Gợi ý công thức
                            </div>
                            <MathText text={sub.formulaHint} />
                          </div>
                        )}

                        {solOpen && (
                          <div className="rounded-lg bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 p-4 text-sm">
                            <div className="text-[11px] font-bold uppercase text-emerald-700 dark:text-emerald-400 mb-1.5">
                              Lời giải chi tiết từng bước tính tay
                            </div>
                            <MathText text={sub.stepByStepSolution} />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          ))}
        </div>
      )}

      {/* TAB 4: ORIGINAL PDF VIEWER */}
      {activeTab === 'pdf' && (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
          {mod.pdfResources.length === 0 ? (
            <div className="p-8 text-center text-slate-500">
              Module này là phần kiến thức nền tảng tổng hợp, không có file PDF riêng.
            </div>
          ) : (
            <>
              <div className="p-4 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {mod.pdfResources.map((res, idx) => (
                    <button
                      key={res.filename}
                      onClick={() => {
                        setSelectedPdfIdx(idx);
                        setPdfPage(1);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                        selectedPdfIdx === idx
                          ? 'bg-indigo-600 text-white'
                          : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {res.type === 'slide' ? 'Slide: ' : 'Đề HW: '}
                      {res.title} ({res.pageCount} trang)
                    </button>
                  ))}
                </div>

                {selectedPdf && (
                  <div className="flex items-center gap-2">
                    <label className="text-xs text-slate-500">Trang:</label>
                    <input
                      type="number"
                      min={1}
                      max={selectedPdf.pageCount}
                      value={pdfPage}
                      onChange={(e) => setPdfPage(Math.max(1, Number(e.target.value)))}
                      className="w-16 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-2 py-1 text-xs text-center"
                    />
                    <a
                      href={pdfUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-700 text-xs font-semibold hover:opacity-90"
                    >
                      Mở tab mới <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>
              {selectedPdf && (
                <iframe
                  title={selectedPdf.title}
                  src={pdfUrl}
                  className="w-full h-[78vh] bg-slate-200 dark:bg-slate-950"
                />
              )}
            </>
          )}
        </div>
      )}

      {/* Prev / Next Footer Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
        {prevMod ? (
          <Link
            to={`/module/${prevMod.id}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 text-sm font-semibold transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>
              Module {prevMod.number}: {prevMod.title}
            </span>
          </Link>
        ) : (
          <div />
        )}

        {nextMod ? (
          <Link
            to={`/module/${nextMod.id}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-sm transition-colors"
          >
            <span>
              Tiếp theo — Module {nextMod.number}: {nextMod.title}
            </span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        ) : (
          <Link
            to="/quiz"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-sm transition-colors"
          >
            <span>Hoàn tất lộ trình! Vào Phòng Thi Thử</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        )}
      </div>
    </div>
  );
};
