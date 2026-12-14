import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, FileText, Printer, Search } from 'lucide-react';
import { cheatSheet } from '../data/cheatSheet';
import { modules } from '../data/modules';
import { ModuleId } from '../types/course';
import { InlineFormula, MathText } from '../components/common/MathText';

export const CheatSheetPage: React.FC = () => {
  const [moduleFilter, setModuleFilter] = useState<ModuleId | 'all'>('all');
  const [query, setQuery] = useState('');

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cheatSheet
      .filter((g) => moduleFilter === 'all' || g.moduleId === moduleFilter)
      .map((g) => {
        if (!q) return g;
        const matchedItems = g.items.filter(
          (it) =>
            it.name.toLowerCase().includes(q) ||
            it.note.toLowerCase().includes(q) ||
            it.latex.toLowerCase().includes(q)
        );
        if (g.title.toLowerCase().includes(q)) return g;
        return { ...g, items: matchedItems };
      })
      .filter((g) => g.items.length > 0);
  }, [moduleFilter, query]);

  return (
    <div className="space-y-6">
      {/* Header & Print Button */}
      <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-ink flex items-center gap-2.5">
            <FileText className="w-6 h-6 text-accent-text" />
            Tờ Phao Công Thức Toàn Bộ {modules.length} Chương (Cheat-Sheet)
          </h1>
          <p className="text-sm text-ink-secondary mt-1">
            Tổng hợp cô đọng công thức trọng tâm cho ôn thi cuối kỳ — bố cục 2 cột tối ưu khi in A4 hoặc xuất PDF.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="btn-primary px-4 py-2.5 text-sm self-start sm:self-auto"
        >
          <Printer className="w-4 h-4" />
          In / Xuất PDF (Ctrl+P)
        </button>
      </div>

      {/* Print-only Compact Title */}
      <div className="hidden print:block border-b-2 border-black pb-2 mb-3">
        <h1 className="text-lg font-bold text-black">
          Machine Learning (HCMUT) — Bảng Tổng Hợp Công Thức {modules.length} Chương
        </h1>
      </div>

      {/* Filter Bar */}
      <div className="no-print surface-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="cs-mod-filter" className="text-xs font-medium text-ink-muted">
            Lọc chương:
          </label>
          <select
            id="cs-mod-filter"
            value={moduleFilter}
            onChange={(e) => setModuleFilter(e.target.value as ModuleId | 'all')}
            className="input-calm px-3 py-1.5 text-xs sm:text-sm font-medium"
          >
            <option value="all">
              Tất cả {modules.length} chương ({cheatSheet.length} nhóm)
            </option>
            {modules.map((m) => (
              <option key={m.id} value={m.id}>
                Module {m.number}: {m.title}
              </option>
            ))}
          </select>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm nhanh công thức (vd: Adam, Bayes)..."
            className="input-calm w-full pl-9 pr-3 py-1.5 text-xs sm:text-sm"
          />
        </div>
      </div>

      {/* Multi-column Print-friendly Cards */}
      {filteredGroups.length === 0 ? (
        <div className="surface-card p-8 text-center text-sm text-ink-muted">
          Không tìm thấy công thức nào khớp với từ khóa "{query}".
        </div>
      ) : (
        <div className="columns-1 lg:columns-2 print:columns-2 gap-4 space-y-4">
          {filteredGroups.map((group) => (
            <section
              key={group.moduleId}
              className="print-break-inside-avoid surface-card print:bg-white print:border-slate-300 p-4 sm:p-5 print:p-3 print:shadow-none"
            >
              <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-line print:border-slate-300">
                <h2 className="font-bold text-sm sm:text-base text-accent-text print:text-black">
                  {group.title}
                </h2>
                <Link
                  to={`/module/${group.moduleId}`}
                  className="no-print inline-flex items-center gap-1 text-[11px] font-medium text-ink-muted hover:text-accent-text shrink-0"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  Chi tiết
                </Link>
              </div>

              <div className="space-y-3 print:space-y-2">
                {group.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-subtle/70 print:bg-slate-50 border border-line print:border-slate-200 p-3 print:p-2 space-y-1.5"
                  >
                    <div className="text-xs font-semibold text-ink print:text-black">
                      {item.name}
                    </div>
                    <div className="overflow-x-auto py-1 text-ink print:text-black text-xs sm:text-sm">
                      <InlineFormula latex={item.latex} display />
                    </div>
                    <div className="text-xs text-ink-secondary print:text-slate-700">
                      <MathText text={item.note} className="text-xs [&>p]:my-0" />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};
