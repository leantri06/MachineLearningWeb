# ML Zero-to-Hero — HCMUT Machine Learning Studio

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

Trang web học tập và ôn thi tương tác toàn diện cho môn **Machine Learning & Deep Learning (ĐH Bách Khoa TP.HCM — HCMUT)**. Dự án hệ thống hóa toàn bộ kiến thức từ **Toán nền tảng (Module 0)** đến **Học máy cổ điển (Module 1–9)** và **Học sâu (Module 10–13)**, tích hợp trực tiếp **32 tài liệu PDF gốc** (22 bộ slide + 10 đề bài tập), **14 trình mô phỏng trực quan**, **82 bài tập lời giải chi tiết** và **Phòng Luyện Thi**.

---

## Tính năng nổi bật

- **14 Module học tập theo lộ trình 4 tab:**
  1. **Bài Giảng Từ Đầu**: Trình bày 4 tầng (*Tại sao cần học → Trực giác → Công thức KaTeX chi tiết → Thuật ngữ tiếng Anh & trang slide đối chiếu*), hỗ trợ xem song song với slide PDF (**Split-screen**) và **Ghi chú cá nhân** (lưu `localStorage`).
  2. **Mô Phỏng Trực Quan**: 14 trình mô phỏng tương tác riêng cho từng chương (Eigenvectors, ROC / Bias–Variance, Decision Tree Split, AdaBoost, Polynomial Ridge & Logistic IRLS, Bayes Beta–Bernoulli, GA Crossover/Roulette, PCA vs LDA, SVM SMO Playground, HMM Forward/Viterbi Trellis, MLP Backprop Tracer, L1/L2 & Dropout, Optimizer Race, CNN 2D Convolution & Memory Calculator).
  3. **Bài Tập & Lời Giải Từng Bước**: **82 bài tập (323 ý nhỏ)** bao phủ 100% 10 đề Homework gốc + bài tập bổ sung chuẩn Bách Khoa, có ô tự kiểm tra đáp số, gợi ý và lời giải từng dòng.
  4. **Slide & Đề PDF Gốc**: Trình xem trực tiếp **32 file PDF gốc** ngay trong ứng dụng.
- **Phòng Luyện Thi:**
  - **Sinh Bài Tập Vô Hạn**: 10 dạng bài tính tay tự đổi số & chấm điểm tự động.
  - **Trắc Nghiệm & Thi Thử**: 90 câu lý thuyết (chế độ *Luyện theo chương* và *Thi thử 30 câu / 45 phút*).
  - **Flashcards Công Thức**: 70 thẻ lật nhanh kèm phím tắt (`Space`, `←`, `→`).
  - **Tờ Phao Cheat-Sheet**: Tổng hợp công thức 14 chương, tối ưu in ấn A4 / xuất PDF (`Ctrl+P`).
- **Tiện ích người học**: Dark/Light mode, tìm kiếm toàn khóa (`Ctrl+K`), xuất/nhập tiến độ học tập dạng JSON để sao lưu hoặc chuyển máy.

---

## Lộ trình 14 Module

| Module | Chủ đề | Nội dung chính |
| :---: | :--- | :--- |
| **M00** | Toán Nền Tảng ML | Đại số tuyến tính, Giải tích ma trận, Tối ưu hóa, Xác suất & Covariance |
| **M01** | Nhập Môn & Độ Đo | Confusion Matrix, Precision/Recall/F1, ROC/AUC, MSE/R², Bias–Variance |
| **M02** | Cây Quyết Định | Entropy, Information Gain, Gain Ratio, Gini Index, ID3/C4.5/CART, Pruning |
| **M03** | Học Tập Hợp (Ensemble) | Bagging, Random Forest, Out-of-Bag, AdaBoost |
| **M04** | Hồi Quy Tuyến Tính & Logistic | MLE ($w_{\text{ML}}, \beta_{\text{ML}}$), Basis Functions, Ridge/LASSO, Multi-target, Sigmoid/BCE, IRLS |
| **M05** | Học Bayes & Naive Bayes | MAP/ML, Beta–Bernoulli, Gaussian Naive Bayes, Laplace Smoothing, Decision Theory |
| **M06** | Giải Thuật Di Truyền | Mã hóa, Chọn lọc Roulette/Tournament, Crossover, Mutation, Schema Theorem |
| **M07** | Giảm Chiều Dữ Liệu | PCA, Eigenfaces, LDA, Feature Selection, t-SNE |
| **M08** | Máy Vector Hỗ Trợ (SVM) | Hard/Soft Margin, Đối ngẫu Lagrange, Điều kiện KKT, Kernel Trick, SMO |
| **M09** | Mô Hình Đồ Thị & Phân Biệt | Bayesian Networks, Factors & Variable Elimination, HMM (Forward/Viterbi/Backward/Baum–Welch), MaxEnt, CRF |
| **M10** | Mạng Nơ-ron (MLP) | Feature Transformer `[FC+A]`, SiLU/ReLU/Maxout, Forward/Backward Propagation, Loss MLE |
| **M11** | Điều Chuẩn Hóa | L1/L2 Weight Decay, Early Stopping, Dropout, BatchNorm/LayerNorm, Label Smoothing |
| **M12** | Tối Ưu Hóa Học Sâu | SGD, Momentum, Nesterov, AdaGrad, RMSProp, Adam, AdamW, SAM/Adafactor/LAMB/Lion, Huber/Focal |
| **M13** | Mạng Tích Chập & Hồi Quy | CNN (Conv2D, Pooling, Receptive Field), RNN, BPTT, LSTM, GRU |

---

## Cài đặt & Chạy trên máy cá nhân

### Yêu cầu
- **Node.js 18+** (khuyến nghị bản LTS từ [nodejs.org](https://nodejs.org/)).

### Cách 1: Khởi chạy nhanh 1 chạm
- **Windows:** Nhấp đúp file `start.bat` (hoặc chạy `start.ps1` bằng PowerShell).
- **macOS / Linux:**
  ```bash
  chmod +x start.sh
  ./start.sh
  ```

### Cách 2: Chạy bằng Terminal
```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
npm install
npm run dev
```
Sau đó mở trình duyệt tại `http://localhost:5173`.

---

## Triển khai công khai miễn phí lên GitHub Pages

Repo đã tích hợp sẵn GitHub Actions workflow tại `.github/workflows/deploy.yml` và cấu hình tương thích subpath (`base: './'` + `HashRouter`):

1. Đẩy mã nguồn lên nhánh `main` của repository GitHub.
2. Vào **Settings → Pages → Build and deployment → Source**, chọn **GitHub Actions**.
3. Workflow sẽ tự động chạy kiểm tra TypeScript, kiểm định toàn bộ công thức KaTeX/PDF, build bản production và xuất bản lên:
   ```text
   https://<your-username>.github.io/<your-repo>/
   ```
   (Bạn cũng có thể deploy 1 chạm lên **Vercel**, **Netlify** hoặc **Cloudflare Pages** với lệnh build `npm run build` và thư mục output `dist`.)

---

## Cấu trúc thư mục

```text
.
├── .github/workflows/deploy.yml   # CI/CD: Typecheck + Validate + Build + GitHub Pages
├── docs/                          # Tài liệu phát triển & dữ liệu kiểm chứng
│   ├── extracted/                 # Văn bản trích xuất từ 32 PDF & đáp án chuẩn hw_ground_truth.json
│   ├── CHECKPOINT.md              # Điểm mốc dự án
│   └── PROMPTS_WEB_HOC_ML.md      # Đặc tả thiết kế nội dung khóa học
├── public/
│   └── pdfs/                      # 32 file PDF gốc (22 bộ slide + 10 đề bài tập, 1 bản duy nhất)
├── src/                           # Mã nguồn ứng dụng React + TypeScript
│   ├── components/                # UI chung, Layout & 14 trình mô phỏng (visualizers/)
│   ├── context/                   # Quản lý tiến độ học tập (localStorage + JSON Export/Import)
│   ├── data/                      # Nội dung 14 modules/, quizBank, flashcards, cheatSheet
│   ├── pages/                     # Dashboard, ModulePage, PracticeGenerator, QuizExam, Flashcards, CheatSheet
│   ├── types/                     # Định nghĩa kiểu TypeScript
│   └── utils/                     # Bộ sinh bài tập ngẫu nhiên (10 dạng bài tính tay)
├── tools/                         # Công cụ kiểm định & trích xuất dữ liệu
│   ├── validate_all.ts            # Kiểm định KaTeX, ký tự lỗi, file PDF & bộ sinh đề
│   ├── extract_pdfs.py            # Trích xuất văn bản từ public/pdfs/ -> docs/extracted/
│   ├── verify_hw_math.py          # Tính & đối chiếu đáp án 10 đề Homework bằng NumPy
│   └── requirements.txt           # Thư viện Python cho các script trong tools/
├── start.bat / start.ps1 / start.sh
├── package.json
├── vite.config.ts
└── README.md
```

---

## Lệnh kiểm định & phát triển

```bash
npm run typecheck   # Kiểm tra lỗi TypeScript (tsc --noEmit)
npm run validate    # Kiểm định 100% công thức KaTeX, bài tập, bộ sinh đề và 32 PDF
npm run build       # Build bản production vào dist/
npm run preview     # Xem thử bản production tại http://localhost:4173
npm run check       # Chạy đầy đủ: typecheck + validate + build
```

*(Tùy chọn — chỉ cần nếu muốn chạy lại script Python đối chiếu toán học hoặc trích xuất PDF)*:
```bash
pip install -r tools/requirements.txt
python tools/verify_hw_math.py
python tools/extract_pdfs.py
```

---

## Đóng góp

Mọi góp ý sửa lỗi chính tả, bổ sung lời giải, câu hỏi trắc nghiệm hoặc cải tiến trình mô phỏng đều rất hoan nghênh! Xem chi tiết tại [CONTRIBUTING.md](CONTRIBUTING.md).

## Giấy phép

Phát hành theo giấy phép [MIT License](LICENSE). Các tài liệu slide và bài tập trong `public/pdfs/` thuộc về giảng viên/môn học Machine Learning (HCMUT) và được lưu trữ phục vụ mục đích học tập, ôn thi.
