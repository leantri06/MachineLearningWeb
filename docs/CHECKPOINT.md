# Điểm Mốc Dự Án (Checkpoint) — ML Zero-to-Hero Web (`ml-learning-web`)

- **Thời điểm tạo mốc:** `2026-12-04 08:55 (+07:00)`
- **Trạng thái tổng thể:** **Đã hoàn thành 100% toàn bộ 10 Prompt** trong `PROMPTS_WEB_HOC_ML.md` (từ trích xuất dữ liệu PDF, xây dựng 13 Module + 13 trình mô phỏng + Phòng Luyện Thi, kiểm định KaTeX và build production).

---

## 1. Những gì đã hoàn thành và kiểm chứng

1. **Trích xuất dữ liệu & Đối chiếu toán học (`tools/` & `docs/extracted/`)**
   - `tools/extract_pdfs.py`: Đã trích xuất toàn bộ **22 file PDF độc nhất** trong `public/pdfs/` (loại bỏ bản trùng `Introduction_ML_HW_VN_4bbc109342e5f0b820388b8312d22919.pdf`) ra `docs/extracted/*.md` và `docs/extracted/manifest.json`.
   - `tools/verify_hw_math.py`: Đã giải và lưu đáp án chuẩn cho cả **10 file Homework gốc** vào `docs/extracted/hw_ground_truth.json`.

2. **Ứng dụng Web học tập (Repo Root)**
   - **Công nghệ:** React 18 + TypeScript + Vite 6 + Tailwind CSS v3 + KaTeX + Lucide Icons, lưu tiến độ/ghi chú/flashcards/điểm thi bằng `localStorage` (có Xuất/Nhập JSON).
   - **Tài nguyên PDF tĩnh:** Lưu 1 bản duy nhất gồm đủ 22 file PDF gốc tại `public/pdfs/`.
   - **Nội dung 13 Module (`src/data/modules/module00.ts` → `module12.ts`):**
     - `m00`: Toán Nền Tảng ML (Đại số tuyến tính, Giải tích ma trận, Tối ưu hóa, Xác suất & Covariance) + 4 bài tập khởi động.
     - `m01`–`m08` (Phần I: Học Máy Cổ Điển): Nhập môn & Độ đo, Decision Trees, Ensemble (Bagging & AdaBoost), Bayesian Learning, Genetic Algorithms, Giảm chiều dữ liệu (PCA/LDA/Feature Selection/t-SNE), SVM, Graphical Models (BN, HMM, MaxEnt, CRF).
     - `m09`–`m12` (Phần II: Học Sâu): MLP & Backpropagation, Regularization & Dropout, Optimization (SGD/Momentum/Adam/Huber/Focal/Cosine Annealing), CNN & RNN/LSTM.
     - Tổng cộng: **13 Module**, **65 mục bài giảng 4 tầng**, **73 bài tập (298 ý hỏi nhỏ)** (bao gồm 100% câu hỏi từ 10 file Homework gốc + bài tập bổ sung chuẩn Bách Khoa cho M0, HMM, Regularization, CNN, RNN/LSTM).
   - **13 Trình Mô Phỏng Trực Quan (`src/components/visualizers/Module00Visualizer.tsx` → `Module12Visualizer.tsx`):** Mỗi module đều có trình mô phỏng SVG/tương tác riêng.
   - **Phòng Luyện Thi (`src/pages/` & `src/data/` & `src/utils/`):**
     - `problemGenerators.ts` + `PracticeGeneratorPage.tsx`: **8 dạng sinh bài tập tính tay vô hạn** có chấm điểm tự động và lời giải từng bước.
     - `quizBank.ts` + `QuizExamPage.tsx`: **74 câu trắc nghiệm lý thuyết** (Luyện theo chương & Thi thử tính giờ 30 câu / 45 phút).
     - `flashcards.ts` + `FlashcardsPage.tsx`: **57 Flashcards** có phím tắt lật thẻ & lọc thẻ chưa thuộc.
     - `cheatSheet.ts` + `CheatSheetPage.tsx`: **13 nhóm công thức tổng hợp** tối ưu CSS `@media print` để in A4 / xuất PDF.

3. **Kết quả kiểm định gần nhất**
   - `npm run typecheck`: **0 lỗi TypeScript**.
   - `npm run validate` (`tools/validate_all.ts`):
     - Modules: `13` | Theory Sections: `65` | Homework Problems: `73` (`298` sub-questions)
     - Quiz Questions: `74` | Flashcards: `57` | CheatSheet Groups: `13` | Random Generators: `8` (tested x10 each)
     - **Total Errors: `0`** (0 lỗi KaTeX, 0 lỗi ký tự điều khiển, 0 file PDF thiếu).
   - `npm run build`: Thành công, kiểm thử `vite preview` trả về `HTTP 200`.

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
