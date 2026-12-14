from pathlib import Path
import json
import os
import re
import sys
import pymupdf

sys.stdout.reconfigure(encoding="utf-8")

REPO_ROOT = Path(__file__).resolve().parent.parent
SLIDE_DIR = str(REPO_ROOT / "public" / "pdfs")
OUT_DIR = str(REPO_ROOT / "docs" / "extracted")
SKIP_FILES = {"Introduction_ML_HW_VN_4bbc109342e5f0b820388b8312d22919.pdf"}


def safe_slug(filename: str) -> str:
    stem = os.path.splitext(filename)[0]
    slug = re.sub(r"[^a-zA-Z0-9]+", "_", stem).strip("_").lower()
    return slug


def clean_control_chars(s: str) -> str:
    return re.sub(r"[\x00-\x08\x0b\x0c\x0e-\x1f]", "", s)


def extract_page_ordered(page: pymupdf.Page) -> str:
    """Extract text preserving row-major visual order for matrices and tables."""
    data = page.get_text("dict")
    spans = []
    for block in data.get("blocks", []):
        if block.get("type") != 0:
            continue
        for line in block.get("lines", []):
            for span in line.get("spans", []):
                txt = span.get("text", "")
                if not txt.strip():
                    continue
                x0, y0, x1, y1 = span["bbox"]
                spans.append((y0, x0, x1, txt))

    if not spans:
        return ""

    # Group spans into visual rows if their y0 centers are within 4.5 points
    spans.sort(key=lambda s: (s[0], s[1]))
    rows = []
    current_row = [spans[0]]
    current_y = spans[0][0]
    for sp in spans[1:]:
        if abs(sp[0] - current_y) <= 4.5:
            current_row.append(sp)
        else:
            rows.append(sorted(current_row, key=lambda r: r[1]))
            current_row = [sp]
            current_y = sp[0]
    rows.append(sorted(current_row, key=lambda r: r[1]))

    lines_out = []
    for row in rows:
        parts = []
        prev_x1 = None
        for _, x0, x1, txt in row:
            if prev_x1 is not None and (x0 - prev_x1) > 12:
                parts.append("  ")
            elif prev_x1 is not None and (x0 - prev_x1) > 2:
                parts.append(" ")
            parts.append(txt)
            prev_x1 = x1
        lines_out.append("".join(parts).rstrip())
    return "\n".join(lines_out)


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    files = sorted(
        f for f in os.listdir(SLIDE_DIR)
        if f.lower().endswith(".pdf") and f not in SKIP_FILES
    )

    manifest = []
    for fname in files:
        fpath = os.path.join(SLIDE_DIR, fname)
        doc = pymupdf.open(fpath)
        slug = safe_slug(fname)
        md_name = f"{slug}.md"
        md_path = os.path.join(OUT_DIR, md_name)
        toc = doc.get_toc()
        num_pages = len(doc)
        is_hw = ("hw" in slug) or ("homework" in slug)

        with open(md_path, "w", encoding="utf-8") as f:
            f.write(f"# {fname}\n\n")
            f.write(f"- Pages: {num_pages}\n")
            f.write(f"- Type: {'homework' if is_hw else 'slide'}\n\n")
            if toc:
                f.write("## Table of Contents\n")
                for level, title, page_num in toc:
                    f.write(f"{'  ' * (level - 1)}- {clean_control_chars(title)} (p.{page_num})\n")
                f.write("\n")

            for i, page in enumerate(doc):
                f.write(f"--- PAGE {i + 1} ---\n")
                ordered = clean_control_chars(extract_page_ordered(page))
                raw = clean_control_chars(page.get_text("text").strip())
                # Use ordered text (preserving matrix rows cleanly); if empty, fallback
                f.write(ordered if ordered else raw)
                f.write("\n\n")

        manifest.append({
            "filename": fname,
            "slug": slug,
            "mdFile": md_name,
            "pages": num_pages,
            "type": "homework" if is_hw else "slide",
            "toc": [{"level": lv, "title": t, "page": p} for lv, t, p in toc],
        })
        print(f"Extracted {fname} -> {md_name} ({num_pages} pages)")

    manifest_path = os.path.join(OUT_DIR, "manifest.json")
    with open(manifest_path, "w", encoding="utf-8") as mf:
        json.dump(manifest, mf, ensure_ascii=False, indent=2)

    print(f"\nTotal extracted PDFs: {len(manifest)} (skipped {len(SKIP_FILES)} duplicate)")


if __name__ == "__main__":
    main()
