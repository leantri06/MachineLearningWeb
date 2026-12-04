import React, { useMemo } from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

function renderLatex(expr: string, displayMode: boolean): string {
  try {
    return katex.renderToString(expr.trim(), {
      displayMode,
      throwOnError: false,
      strict: false,
    });
  } catch {
    return expr;
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Renders rich educational text containing:
 * - Display math: $$...$$
 * - Inline math: $...$
 * - Markdown-style **bold**, *italic*, `code`, bullet lists (- / *), numbered lists, and markdown tables.
 */
function formatInlineSegment(segment: string): string {
  // Extract inline math $...$ first so markdown formatting doesn't touch LaTeX symbols like * or _
  const mathPlaceholders: string[] = [];
  let text = segment.replace(/(?<!\\)\$(?!\$)((?:[^$\\]|\\.)+?)\$/g, (_, expr) => {
    const idx = mathPlaceholders.length;
    mathPlaceholders.push(renderLatex(expr, false));
    return `@@MATH_${idx}@@`;
  });

  // Extract inline code `...`
  const codePlaceholders: string[] = [];
  text = text.replace(/`([^`]+)`/g, (_, code) => {
    const idx = codePlaceholders.length;
    codePlaceholders.push(
      `<code class="px-1.5 py-0.5 rounded bg-slate-200/80 dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 font-mono text-[0.88em]">${escapeHtml(code)}</code>`
    );
    return `@@CODE_${idx}@@`;
  });

  text = escapeHtml(text);

  // Bold **...** and italic *...*
  text = text.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-semibold text-slate-900 dark:text-white">$1</strong>');
  text = text.replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s).,;:!?]|$)/g, '$1<em class="italic">$2</em>');

  // Restore code and math
  text = text.replace(/@@CODE_(\d+)@@/g, (_, i) => codePlaceholders[Number(i)] ?? '');
  text = text.replace(/@@MATH_(\d+)@@/g, (_, i) => mathPlaceholders[Number(i)] ?? '');

  return text;
}

function parseBlocksToHtml(rawText: string): string {
  // Step 1: Extract display math blocks $$...$$
  const displayBlocks: string[] = [];
  const normalized = rawText.replace(/\r\n/g, '\n');
  const withDisplayTokens = normalized.replace(/\$\$([\s\S]+?)\$\$/g, (_, expr) => {
    const idx = displayBlocks.length;
    displayBlocks.push(
      `<div class="my-3 overflow-x-auto rounded-lg bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 px-4 py-2.5 text-center">${renderLatex(expr, true)}</div>`
    );
    return `\n\n@@DISPLAY_${idx}@@\n\n`;
  });

  const blocks = withDisplayTokens.split(/\n{2,}/);
  const htmlParts: string[] = [];

  for (const rawBlock of blocks) {
    const block = rawBlock.trim();
    if (!block) continue;

    // Display math token
    const dispMatch = block.match(/^@@DISPLAY_(\d+)@@$/);
    if (dispMatch) {
      htmlParts.push(displayBlocks[Number(dispMatch[1])] ?? '');
      continue;
    }

    const lines = block.split('\n').map((l) => l.trimEnd());

    // Markdown table detection
    if (
      lines.length >= 2 &&
      lines[0].trim().startsWith('|') &&
      lines[1].trim().match(/^\|[\s:-]+\|/)
    ) {
      const headers = lines[0]
        .trim()
        .replace(/^\||\|$/g, '')
        .split('|')
        .map((c) => c.trim());
      const rows = lines.slice(2).map((ln) =>
        ln
          .trim()
          .replace(/^\||\|$/g, '')
          .split('|')
          .map((c) => c.trim())
      );
      htmlParts.push(
        `<div class="my-3 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
          <table class="min-w-full text-sm text-left border-collapse">
            <thead class="bg-slate-100 dark:bg-slate-800/90 text-slate-800 dark:text-slate-200">
              <tr>${headers.map((h) => `<th class="px-3 py-2 font-semibold border-b border-slate-200 dark:border-slate-700">${formatInlineSegment(h)}</th>`).join('')}</tr>
            </thead>
            <tbody class="divide-y divide-slate-200 dark:divide-slate-800">
              ${rows
                .map(
                  (r) =>
                    `<tr class="hover:bg-slate-50 dark:hover:bg-slate-800/40">${r
                      .map((c) => `<td class="px-3 py-2 text-slate-700 dark:text-slate-300">${formatInlineSegment(c)}</td>`)
                      .join('')}</tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>`
      );
      continue;
    }

    // Bullet list
    if (lines.every((l) => /^\s*[-*•]\s+/.test(l))) {
      const items = lines.map((l) => l.replace(/^\s*[-*•]\s+/, ''));
      htmlParts.push(
        `<ul class="my-2 ml-5 list-disc space-y-1.5 text-slate-700 dark:text-slate-300">${items
          .map((it) => `<li>${formatInlineSegment(it)}</li>`)
          .join('')}</ul>`
      );
      continue;
    }

    // Ordered list
    if (lines.every((l) => /^\s*\d+[.)]\s+/.test(l))) {
      const items = lines.map((l) => l.replace(/^\s*\d+[.)]\s+/, ''));
      htmlParts.push(
        `<ol class="my-2 ml-5 list-decimal space-y-1.5 text-slate-700 dark:text-slate-300">${items
          .map((it) => `<li>${formatInlineSegment(it)}</li>`)
          .join('')}</ol>`
      );
      continue;
    }

    // Heading ### or ##
    if (lines.length === 1 && /^#{2,4}\s+/.test(lines[0])) {
      const headingText = lines[0].replace(/^#{2,4}\s+/, '');
      htmlParts.push(
        `<h4 class="mt-4 mb-2 text-base font-bold text-slate-900 dark:text-white">${formatInlineSegment(headingText)}</h4>`
      );
      continue;
    }

    // Mixed lines inside a paragraph (preserve line breaks and inline display tokens)
    const renderedLines = lines.map((ln) => {
      const m = ln.trim().match(/^@@DISPLAY_(\d+)@@$/);
      if (m) return displayBlocks[Number(m[1])] ?? '';
      if (/^\s*[-*•]\s+/.test(ln)) {
        return `<div class="flex gap-2 ml-2 my-1"><span class="text-indigo-500 font-bold">•</span><span>${formatInlineSegment(
          ln.replace(/^\s*[-*•]\s+/, '')
        )}</span></div>`;
      }
      return formatInlineSegment(ln);
    });

    htmlParts.push(
      `<p class="my-2 leading-relaxed text-slate-700 dark:text-slate-300">${renderedLines.join('<br />')}</p>`
    );
  }

  return htmlParts.join('\n');
}

export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const html = useMemo(() => parseBlocksToHtml(text), [text]);
  return (
    <div
      className={`math-content text-[15px] leading-relaxed ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

export const InlineFormula: React.FC<{ latex: string; display?: boolean; className?: string }> = ({
  latex,
  display = false,
  className = '',
}) => {
  const html = useMemo(() => renderLatex(latex, display), [latex, display]);
  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
