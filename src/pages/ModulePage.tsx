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

  const [selectedPdfIdx, setSelectedPdfIdx] = useState(0);
  const [pdfPage, setPdfPage] = useState(1);

  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<Record<string, { checked: boolean; correct: boolean }>>(
    {}
  );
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
      const ok = targets.some(
        (t) => Math.abs(numVal - t) <= Math.max(tol, Math.abs(t) * 0.015)
      );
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
      <div className="surface-card p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md text-xs font-mono font-semibold bg-accent-soft text-accent-text border border-accent-border/70">
                Module {mod.number}
              </span>
              <span className="text-xs text-ink-muted font-medium">{mod.englishTitle}</span>
              <span className="text-xs text-ink-muted">· ~{mod.estimatedMinutes} phút</span>
            </div>
            <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-ink">
              {mod.title}
            </h1>
            <p className="text-sm text-ink-secondary max-w-3xl leading-relaxed">{mod.subtitle}</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setNotesOpen((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                notesOpen
                  ? 'bg-sand-soft text-sand border-sand-border'
                  : 'bg-subtle text-ink-secondary border-line hover:text-ink'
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
                    ? 'bg-accent text-white border-accent'
                    : 'bg-subtle text-ink-secondary border-line hover:text-ink'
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
          <div className="mt-4 pt-4 border-t border-line">
            <label className="block text-xs font-semibold uppercase tracking-wider text-sand mb-1.5">
              Ghi chú cá nhân cho Module {mod.number} (Tự động lưu trên trình duyệt)
            </label>
            <textarea
              rows={3}
              value={state.moduleNotes[mod.id] ?? ''}
              onChange={(e) => setModuleNote(mod.id, e.target.value)}
              placeholder="Ghi lại mẹo nhớ công thức, câu hỏi thắc mắc hoặc điểm hay bị nhầm ở chương này..."
              className="input-calm w-full p-3 text-sm"
            />
          </div>
        )}

        {/* 4 Clean Segmented Tabs */}
        <div className="mt-5 pt-4 border-t border-line">
          <div className="inline-flex flex-wrap gap-1.5 rounded-xl bg-subtle p-1 border border-line">
            {[
              {
                key: 'lecture' as TabKey,
                icon: BookOpen,
                label: `Bài Giảng (${secDoneCount}/${mod.sections.length})`,
              },
              { key: 'visualizer' as TabKey, icon: Play, label: 'Mô Phỏng Trực Quan' },
              {
                key: 'homework' as TabKey,
                icon: FileText,
                label: `Bài Tập & Lời Giải (${mod.homework.length})`,
              },
              {
                key: 'pdf' as TabKey,
                icon: Sparkles,
                label: `Slide & Đề PDF (${mod.pdfResources.length})`,
              },
            ].map((t) => {
              const Icon = t.icon;
              const active = activeTab === t.key;
              return (
                <button
                  key={t.key}
                  onClick={() => handleTabChange(t.key)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                    active
                      ? 'bg-surface text-ink shadow-card border border-line'
                      : 'text-ink-secondary hover:text-ink border border-transparent'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? 'text-accent-text' : ''}`} />
                  {t.label}
                </button>
              );
            })}
          </div>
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
                  className="surface-card overflow-hidden"
                >
                  {/* Section header */}
                  <div className="px-5 py-4 bg-subtle/50 border-b border-line flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-xs font-mono font-semibold text-accent-text">
                          Phần {sIdx + 1}
                        </span>
                        {sec.slidePages && (
                          <span className="text-[11px] px-2 py-0.5 rounded-md bg-surface border border-line text-ink-muted">
                            Slide: {sec.slidePages}
                          </span>
                        )}
                      </div>
                      <h2 className="text-lg sm:text-xl font-bold text-ink">{sec.title}</h2>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {sec.englishTerms.map((term) => (
                          <span
                            key={term}
                            className="text-[11px] px-2 py-0.5 rounded-md bg-accent-soft/80 text-accent-text border border-accent-border/60"
                          >
                            {term}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => toggleSectionComplete(secKey)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                        isDone
                          ? 'bg-sage-solid text-white'
                          : 'bg-surface border border-line-strong text-ink-secondary hover:border-sage hover:text-sage'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      {isDone ? 'Đã hiểu phần này' : 'Đánh dấu đã hiểu'}
                    </button>
                  </div>

                  {/* 4-layer pedagogical body */}
                  <div className="p-5 sm:p-7 space-y-5">
                    <div className="callout-sand">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sand mb-1.5">
                        <HelpCircle className="w-4 h-4" />
                        1. Tại sao cần học phần này?
                      </div>
                      <MathText text={sec.whyItMatters} />
                    </div>

                    <div className="callout-mist">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-mist mb-1.5">
                        <Lightbulb className="w-4 h-4" />
                        2. Trực giác đời thường
                      </div>
                      <MathText text={sec.intuition} />
                    </div>

                    <div className="space-y-3">
                      <div className="text-xs font-semibold uppercase tracking-wider text-accent-text">
                        3. Cơ chế &amp; Công thức toán học chi tiết
                      </div>
                      <MathText text={sec.mathContent} />

                      {sec.formulas && sec.formulas.length > 0 && (
                        <div className="grid sm:grid-cols-2 gap-3 pt-2">
                          {sec.formulas.map((f, fIdx) => (
                            <div
                              key={fIdx}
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
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4 pt-3 border-t border-line">
                      <div className="callout-sage">
                        <div className="text-xs font-semibold uppercase tracking-wider text-sage mb-2">
                          Chốt lại cốt lõi
                        </div>
                        <ul className="space-y-1.5 text-sm">
                          {sec.keyTakeaways.map((kt, kIdx) => (
                            <li key={kIdx} className="flex items-start gap-2">
                              <Check className="w-4 h-4 text-sage flex-shrink-0 mt-0.5" />
                              <MathText text={kt} className="text-sm" />
                            </li>
                          ))}
                        </ul>
                      </div>

                      {sec.commonPitfalls && sec.commonPitfalls.length > 0 && (
                        <div className="callout-clay">
                          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-clay mb-2">
                            <AlertTriangle className="w-3.5 h-3.5" />
                            Bẫy hay sai khi làm bài
                          </div>
                          <ul className="space-y-1.5 text-sm">
                            {sec.commonPitfalls.map((pf, pIdx) => (
                              <li key={pIdx} className="flex items-start gap-2">
                                <span className="text-clay font-bold">•</span>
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
            <div className="hidden xl:block xl:col-span-5 sticky top-20 surface-card overflow-hidden">
              <div className="p-3 bg-subtle/60 border-b border-line flex items-center justify-between gap-2">
                <select
                  value={selectedPdfIdx}
                  onChange={(e) => {
                    setSelectedPdfIdx(Number(e.target.value));
                    setPdfPage(1);
                  }}
                  className="input-calm text-xs font-medium px-2.5 py-1.5 flex-1 min-w-0"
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
                  className="input-calm w-16 text-xs text-center py-1.5"
                  title="Tới trang"
                />
              </div>
              <iframe
                title={selectedPdf.title}
                src={pdfUrl}
                className="w-full h-[78vh] bg-subtle"
              />
            </div>
          )}
        </div>
      )}

      {/* TAB 2: VISUALIZER */}
      {activeTab === 'visualizer' && (
        <div className="surface-card p-5 sm:p-6">
          <VisualizerRegistry moduleId={mod.id as ModuleId} />
        </div>
      )}

      {/* TAB 3: HOMEWORK */}
      {activeTab === 'homework' && (
        <div className="space-y-6">
          {mod.homework.map((hw, hIdx) => (
            <section key={hw.id} className="surface-card overflow-hidden">
              <div className="px-5 py-4 bg-subtle/50 border-b border-line flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded-md bg-accent text-white">
                      Bài {hIdx + 1}
                    </span>
                    {hw.isSupplemental ? (
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-accent-soft text-accent-text border border-accent-border/60">
                        Bài tập bổ sung chuẩn Bách Khoa
                      </span>
                    ) : (
                      hw.sourcePdf && (
                        <span className="text-[11px] font-medium text-ink-muted">
                          Nguồn: {hw.sourcePdf}
                        </span>
                      )
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-ink mt-1">{hw.title}</h3>
                </div>
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                <div className="rounded-xl bg-subtle/60 border border-line p-4">
                  <MathText text={hw.statement} />
                </div>

                <div className="space-y-3.5">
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
                        className={`rounded-xl border p-4 space-y-3 transition-colors ${
                          isCorrect ? 'border-sage-border bg-sage-soft/35' : 'border-line bg-surface'
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <span className="px-2 py-0.5 rounded-md bg-subtle border border-line text-xs font-mono font-semibold text-ink flex-shrink-0 mt-0.5">
                            {sub.label}
                          </span>
                          <div className="flex-1 min-w-0">
                            <MathText text={sub.prompt} />
                          </div>
                        </div>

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
                                className="input-calm flex-1 min-w-[210px] max-w-sm px-3 py-1.5 text-sm font-mono"
                              />
                              <button
                                onClick={() => checkSubQuestion(sub)}
                                className="btn-primary px-3.5 py-1.5 text-xs"
                              >
                                Kiểm tra
                              </button>
                            </>
                          ) : (
                            <button
                              onClick={() => checkSubQuestion(sub)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-sage-solid hover:opacity-90 text-white text-xs font-semibold transition-opacity"
                            >
                              Đánh dấu đã tự giải xong
                            </button>
                          )}

                          <button
                            onClick={() =>
                              setOpenHints((p) => ({ ...p, [sub.id]: !p[sub.id] }))
                            }
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-sand-soft/80 text-sand border border-sand-border/80 text-xs font-medium hover:bg-sand-soft transition-colors"
                          >
                            <Lightbulb className="w-3.5 h-3.5" />
                            {hintOpen ? 'Ẩn gợi ý' : 'Gợi ý công thức'}
                          </button>

                          <button
                            onClick={() =>
                              setOpenSolutions((p) => ({ ...p, [sub.id]: !p[sub.id] }))
                            }
                            className="btn-soft px-3 py-1.5 text-xs"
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
                            className={`flex items-center gap-2 text-xs font-medium ${
                              isCorrect ? 'text-sage' : 'text-clay'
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
                                Chưa khớp đáp số chuẩn. Hãy xem gợi ý công thức hoặc đối chiếu lời giải từng bước nhé.
                              </>
                            )}
                          </div>
                        )}

                        {hintOpen && (
                          <div className="callout-sand text-sm">
                            <div className="text-[11px] font-semibold uppercase tracking-wider text-sand mb-1">
                              Gợi ý công thức
                            </div>
                            <MathText text={sub.formulaHint} />
                          </div>
                        )}

                        {solOpen && (
                          <div className="callout-sage text-sm">
                            <div className="text-[11px] font-semibold uppercase tracking-wider text-sage mb-1.5">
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
        <div className="surface-card overflow-hidden">
          {mod.pdfResources.length === 0 ? (
            <div className="p-8 text-center text-ink-muted">
              Module này là phần kiến thức nền tảng tổng hợp, không có file PDF riêng.
            </div>
          ) : (
            <>
              <div className="p-4 bg-subtle/60 border-b border-line flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {mod.pdfResources.map((res, idx) => (
                    <button
                      key={res.filename}
                      onClick={() => {
                        setSelectedPdfIdx(idx);
                        setPdfPage(1);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                        selectedPdfIdx === idx
                          ? 'bg-accent text-white'
                          : 'bg-surface border border-line text-ink-secondary hover:text-ink'
                      }`}
                    >
                      {res.type === 'slide' ? 'Slide: ' : 'Đề HW: '}
                      {res.title} ({res.pageCount} trang)
                    </button>
                  ))}
                </div>

                {selectedPdf && (
                  <div className="flex items-center gap-2">
                    <label className="text-xs text-ink-muted">Trang:</label>
                    <input
                      type="number"
                      min={1}
                      max={selectedPdf.pageCount}
                      value={pdfPage}
                      onChange={(e) => setPdfPage(Math.max(1, Number(e.target.value)))}
                      className="input-calm w-16 px-2 py-1 text-xs text-center font-mono"
                    />
                    <a
                      href={pdfUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-secondary px-3 py-1.5 text-xs"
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
                  className="w-full h-[78vh] bg-subtle"
                />
              )}
            </>
          )}
        </div>
      )}

      {/* Prev / Next Footer Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-line">
        {prevMod ? (
          <Link to={`/module/${prevMod.id}`} className="btn-secondary px-4 py-2.5 text-sm">
            <ChevronLeft className="w-4 h-4" />
            <span>
              Module {prevMod.number}: {prevMod.title}
            </span>
          </Link>
        ) : (
          <div />
        )}

        {nextMod ? (
          <Link to={`/module/${nextMod.id}`} className="btn-primary px-4 py-2.5 text-sm">
            <span>
              Tiếp theo — Module {nextMod.number}: {nextMod.title}
            </span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        ) : (
          <Link to="/final-exam" className="btn-primary px-4 py-2.5 text-sm">
            <span>Hoàn tất lộ trình — Vào Ôn Thi Cuối Kỳ</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        )}
      </div>
    </div>
  );
};
