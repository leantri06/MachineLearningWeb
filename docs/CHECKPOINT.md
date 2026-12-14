# Điểm Mốc Dự Án (Checkpoint) — ML Zero-to-Hero Web (`ml-learning-web`)

- **Thời điểm tạo mốc:** `2026-12-05 08:25 (+07:00)`
- **Trạng thái tổng thể:** **Đã cập nhật 100% với 10 bộ slide bài giảng mới (2026)**, nâng tổng cộng lên **32 file PDF gốc** (22 bộ slide + 10 đề bài tập), **14 Module**, **14 trình mô phỏng tương tác**, **74 mục bài giảng**, **82 bài tập (323 ý nhỏ)**, **90 câu trắc nghiệm**, **70 flashcards** và **10 dạng sinh bài tập tính tay**.

---

## 1. Những gì đã hoàn thành và kiểm chứng

1. **Trích xuất dữ liệu & Đối chiếu toán học (`tools/` & `docs/extracted/`)**
   - `tools/extract_pdfs.py`: Đã làm sạch ký tự điều khiển và trích xuất toàn bộ **32 file PDF độc nhất** trong `public/pdfs/` (bao gồm 10 slide 2026 mới: `C3-LinearRegression`, `C3-LogisticRegression`, `C3-MLP`, `C3-TrainingANN`, `BayesianLearning`, `NaiveBayes`, `BayesNetIntroduction`, `GA`, `HMM`, `SVM`) ra `docs/extracted/*.md` và `docs/extracted/manifest.json`.
   - `tools/verify_hw_math.py`: Đã giải và lưu đáp án chuẩn cho cả **10 file Homework gốc** vào `docs/extracted/hw_ground_truth.json`.

2. **Ứng dụng Web học tập (Repo Root)**
   - **Công nghệ:** React 18 + TypeScript + Vite 6 + Tailwind CSS v3 + KaTeX + Lucide Icons, lưu tiến độ/ghi chú/flashcards/điểm thi bằng `localStorage` (có Xuất/Nhập JSON).
   - **Tài nguyên PDF tĩnh:** Lưu 1 bản duy nhất gồm đủ 32 file PDF gốc tại `public/pdfs/`.
   - **Nội dung 14 Module (`src/data/modules/module00.ts` → `module13.ts`):**
     - `m00` (Module 0): Toán Nền Tảng ML + 4 bài tập khởi động.
     - `m01`–`m03` (Module 1–3): Nhập môn & Độ đo, Decision Trees, Ensemble (Bagging & AdaBoost).
     - `m13` (Module 4 — Mới): Hồi quy Tuyến tính & Hồi quy Logistic (`C3-LinearRegression`, `C3-LogisticRegression`) + 5 bài tập bổ sung (MLE $w_{\text{ML}}, \beta_{\text{ML}}$, Basis Functions, Multi-target $W$, Ridge vs GD, BCE & IRLS Hessian).
     - `m04`–`m08` (Module 5–9): Học Bayes & Gaussian Naive Bayes (`BayesianLearning`, `NaiveBayes`), Giải thuật Di truyền (`GA`), Giảm chiều dữ liệu, SVM (`SVM`), Mô hình Đồ thị & Phân biệt (`BayesNetIntroduction` — Factors & Variable Elimination; `HMM` — Backward $\beta_t$ & Baum–Welch $\gamma_t, \xi_t$; MaxEnt & CRF).
     - `m09`–`m12` (Module 10–13 — Phần II: Học Sâu): MLP (`C3-MLP` Feature Transformer + SiLU), Regularization (`BatchNorm/LayerNorm`, `Label Smoothing`), Optimization (`C3-TrainingANN` — `AdamW`, `Nadam`, `Adafactor`, `LAMB`, `SAM`, `Lion`, `BCE-with-Logits`), CNN & RNN/LSTM.
     - Tổng cộng: **14 Module**, **74 mục bài giảng 4 tầng**, **82 bài tập (323 ý hỏi nhỏ)**.
   - **14 Trình Mô Phỏng Trực Quan (`src/components/visualizers/Module00Visualizer.tsx` → `Module13Visualizer.tsx`):** Mỗi module đều có trình mô phỏng SVG/tương tác riêng (bao gồm `Module13Visualizer` mới cho Polynomial Ridge & Logistic 2D GD/IRLS).
   - **Phòng Luyện Thi (`src/pages/` & `src/data/` & `src/utils/`):**
     - `problemGenerators.ts` + `PracticeGeneratorPage.tsx`: **10 dạng sinh bài tập tính tay vô hạn** (bổ sung Ridge/Logistic IRLS và HMM Forward/Viterbi).
     - `quizBank.ts` + `QuizExamPage.tsx`: **90 câu trắc nghiệm lý thuyết**.
     - `flashcards.ts` + `FlashcardsPage.tsx`: **70 Flashcards**.
     - `cheatSheet.ts` + `CheatSheetPage.tsx`: **14 nhóm công thức tổng hợp** tối ưu in A4 / xuất PDF.

3. **Kết quả kiểm định gần nhất**
   - `npm run typecheck`: **0 lỗi TypeScript**.
   - `npm run validate` (`tools/validate_all.ts`):
     - Modules: `14` | Referenced PDFs: `32` | Theory Sections: `74` | Homework Problems: `82` (`323` sub-questions)
     - Quiz Questions: `90` | Flashcards: `70` | CheatSheet Groups: `14` | Random Generators: `10` (tested x20 each)
     - **Total Errors: `0`** (0 lỗi KaTeX, 0 lỗi ký tự điều khiển, 0 file PDF thiếu hoặc mồ côi).
   - `npm run build`: Thành công (`dist/`).

4. **File khởi chạy nhanh (Repo Root)**
   - `start.bat` (Windows), `start.ps1` (PowerShell), `start.sh` (macOS / Linux)
   - `README.md`

---

## 2. Cách mở trang web để học ngay

- **Windows:** Nhấp đúp `start.bat` (hoặc chạy `start.ps1`).
- **macOS / Linux:** Chạy `./start.sh`.
- **Hoặc chạy bằng terminal:**
  ```bash
  npm install
  npm run dev
  ```
  Sau đó truy cập `http://localhost:5173`.

---

## 3. Gợi ý điểm mốc để tiếp tục nâng cấp vào lần tới (nếu muốn)

Dự án đã hoàn chỉnh để học và ôn thi ngay. Trong phiên làm việc sau, nếu bạn muốn mở rộng thêm, hãy copy câu prompt dưới đây gửi lại cho AI:

```text
Hãy đọc file docs/CHECKPOINT.md và tiếp tục nâng cấp dự án:
1. Tách code-splitting (React.lazy cho các Module và Visualizer) để giảm kích thước bundle chính dưới 500 kB.
2. Mở rộng thêm đề thi mẫu giữa kỳ / cuối kỳ hoặc bổ sung thêm bài tập / hình minh họa theo yêu cầu mới của tôi.
3. Chạy lại `npm run check` để đảm bảo mọi thứ vẫn sạch 100%.
```
