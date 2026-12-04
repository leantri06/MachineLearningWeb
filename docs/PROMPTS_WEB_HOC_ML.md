# Chuỗi Prompt Xây Dựng Trang Web Học Môn Machine Learning Từ Đầu (HCMUT)

Tài liệu này chứa **bản phân tích tổng quan toàn bộ kho học liệu** trong thư mục hiện tại và **chuỗi 10 câu Prompt thực chiến** được chia nhỏ theo từng giai đoạn để bạn copy-paste lần lượt cho AI Coding Agent (như Antigravity, Cursor, Claude Code...).

> **Tại sao phải chia thành chuỗi 10 câu Prompt thay vì 1 câu duy nhất?**
> Kho tài liệu gồm **12 bộ slide (hơn 550 trang)** và **10 bộ bài tập tính tay chuyên sâu (hơn 50 câu hỏi nhỏ)**. Nếu yêu cầu làm tất cả trong 1–2 prompt, AI chắc chắn sẽ bị giới hạn độ dài đầu ra (output token limit), dẫn đến viết tóm tắt sơ sài hoặc bỏ trống lời giải (`TODO`). Việc chia thành 10 bước ép AI ở mỗi bước chỉ tập trung đọc kỹ 2–3 file PDF cụ thể, giải thích cặn kẽ cho người học từ con số 0, viết đủ từng dòng biến đổi toán học và làm công cụ mô phỏng trực quan cho đúng chương đó.

---

## Phần 1: Bản Đồ Kho Học Liệu & Các Điểm Cần Lưu Ý (Kết Quả Khảo Sát 23 File)

Qua khảo sát toàn bộ 23 file PDF trong thư mục `Slide`, môn học được chia thành **2 phần lớn (12 Module)** theo trình tự sư phạm từ cơ bản đến nâng cao (thay vì thứ tự tên file lộn xộn):

### A. Danh mục ánh xạ Slide & Bài tập theo lộ trình chuẩn

| Thứ tự học | Chủ đề (Module) | File Slide bài giảng (Tiếng Anh) | File Bài tập đi kèm (Tiếng Việt) |
| :--- | :--- | :--- | :--- |
| **Module 0** | Toán nền tảng cho ML (Tự bổ sung cho người mới) | Trích phần đầu của `Dimensionality Reduction.pdf` (Matrix Calculus, Eigenvalues) + bổ sung Xác suất & Đạo hàm | Lồng ghép vào bài tập nền tảng |
| **Module 1** | Nhập môn Học Máy & Các chỉ số đánh giá | `Chapter 1 - Introduction.pdf` (32 trang) | `Introduction_ML_HW_VN.pdf` *(Lưu ý: File `Introduction_ML_HW_VN_4bbc109342e5f0b820388b8312d22919.pdf` bị trùng 100%, bỏ qua)* |
| **Module 2** | Cây Quyết Định (Decision Trees) | `Chapter 2 - Decision Tree.pdf` (41 trang) | `DecisionTree_HW_aac86366eaed8af62d48fc3e7fe9d26d.pdf` |
| **Module 3** | Học Kết Hợp (Ensemble: Bagging & AdaBoost) | *(Slide chỉ nhắc nhẹ Bagging trong `Ch04-Regularization.pdf` — cần AI biên soạn thêm bài giảng)* | `Ensemble_HW.pdf` |
| **Module 4** | Hồi quy Tuyến tính & Học Bayes (Bayesian Learning) | `Chapter 3 - Bayesian Learning.pdf` (40 trang) | `BayesianLearning_HW_4fc87e4b7c045c945b8a0f2ad22012f4.pdf` |
| **Module 5** | Giải Thuật Di Truyền (Genetic Algorithms) | `Chapter 4 - Genetic Algorithms.pdf` (22 trang) | `HW_VN_4f6664ab9e769726973eca3314ccd286.pdf` |
| **Module 6** | Giảm Chiều Dữ Liệu & Chọn Đặc Trưng (PCA, LDA, t-SNE) | `Dimensionality Reduction.pdf` (74 trang) | `PCA_LDA_HW.pdf` |
| **Module 7** | Máy Vector Hỗ Trợ (Support Vector Machines - SVM) | `Chapter 6 - SVM.pdf` (44 trang) | `SVM_HW.pdf` |
| **Module 8** | Mô Hình Đồ Thị (BN, HMM) & Mô Hình Phân Biệt (MaxEnt, CRF) | `Chapter 5 - Graphical Models.pdf` (65 trang) | `HW.pdf` *(Đề về Logistic Regression, MaxEnt, Linear-Chain CRF)* |
| **Module 9** | Mạng Nơ-ron Truyền Thẳng (MLP & Backpropagation) | `Ch03-Deep Learning Network (1).pdf` (36 trang) | `ANN_Part1_Homework_6cb5d5b3328ff0d7b5778cbcdc8e688e.pdf` + Câu 6 của `ANN_Part2_Homework...pdf` |
| **Module 10** | Chính Quy Hóa Trong Học Sâu (Regularization & Dropout) | `Ch04-Regularization.pdf` (37 trang) | Liên kết Câu 3 `ANN_Part1`, Câu 5 `BayesianLearning_HW` + Tự sinh bài tập Dropout/Early Stopping |
| **Module 11** | Tối Ưu Hóa Huấn Luyện Mô Hình Sâu (Optimization) | `Ch05-Optimization for Training Deep Models.pdf` (52 trang) | `ANN_Part2_Homework_152085bc03d34a8451b229629365d6e9.pdf` (Câu 1–5) |
| **Module 12** | Mạng Tích Chập (CNN) & Mạng Hồi Quy (RNN / LSTM) | `Ch06-Convolutional Networks (1).pdf` (59 trang) & `Ch07-Recursive Nets (1).pdf` (54 trang) | *(Chưa có file HW riêng — Prompt sẽ yêu cầu AI biên soạn 2 bộ đề chuẩn phong cách Bách Khoa)* |

### B. 4 "Khoảng trống" quan trọng đã được xử lý sẵn trong chuỗi Prompt bên dưới
1. ** Rào cản ngôn ngữ & nền tảng**: Slide gốc bằng tiếng Anh học thuật, bài tập bằng tiếng Việt. Các prompt yêu cầu giảng bằng **tiếng Việt trực quan dễ hiểu** (đi từ ví dụ đời thực -> hình ảnh trực quan -> công thức toán) nhưng luôn mở ngoặc giữ nguyên **thuật ngữ tiếng Anh gốc** để đối chiếu slide.
2. **Lệch pha giữa Slide và Bài tập ở 3 chỗ**:
   - `Ensemble_HW.pdf` hỏi sâu về Bootstrap, phương sai hợp nhất, AdaBoost, đa số phiếu nhị thức nhưng thiếu slide riêng.
   - `HW.pdf` hỏi về Mô hình Phân biệt (Feature functions, MaxEnt, Linear-Chain CRF), trong khi `Chapter 5 - Graphical Models.pdf` chỉ dạy Mô hình Sinh (Bayesian Network, Naive Bayes, HMM).
   - `ANN_Part2_Homework...pdf` hỏi thêm **Huber Loss, Focal Loss, Cosine Annealing** ngoài nội dung chính của `Ch05`.
3. **Thiếu bài tập thực hành cho CNN, RNN/LSTM và tính tay HMM (Forward/Viterbi)**: Đã cài lệnh trong Prompt 6 và Prompt 8 để AI tự biên soạn bộ bài tập bổ sung đúng chuẩn đề Bách Khoa.
4. **File trùng lặp**: Tự động loại bỏ bản sao `Introduction_ML_HW_VN_4bbc109342e5f0b820388b8312d22919.pdf`.

---

## Phần 2: Hướng Dẫn Sử Dụng Chuỗi Prompt

1. Mở công cụ AI Agent (Antigravity / Cursor / Claude Code) ngay tại thư mục chứa các file PDF này (hoặc thư mục cha của dự án).
2. Copy lần lượt từ **Prompt 1** đến **Prompt 10**.
3. **Quan trọng**: Chờ AI thực thi xong hoàn toàn từng Prompt, kiểm tra nhanh kết quả trên trình duyệt rồi mới gửi Prompt tiếp theo. Nếu dùng Antigravity và thấy ngữ cảnh hội thoại quá dài sau 4–5 prompt, bạn có thể gõ `/compact` để nén ngữ cảnh hoặc tạo cuộc trò chuyện mới (vì toàn bộ code và dữ liệu đã nằm sẵn trong thư mục dự án).

---

## Phần 3: Chuỗi 10 Câu Prompt Thực Hiện Trang Web

### Prompt 1: Trích xuất dữ liệu PDF & Khởi tạo kiến trúc nền tảng Web học tập

```text
Tôi muốn xây dựng một trang web học tập tương tác toàn diện (Zero-to-Hero) cho môn Machine Learning (ĐH Bách Khoa TP.HCM - HCMUT) dành cho người học lại từ đầu, dựa trên toàn bộ các file PDF slide bài giảng và bài tập đang có trong thư mục hiện tại.

Ở Bước 1 này, hãy thực hiện 2 nhiệm vụ sau:

1. TRÍCH XUẤT NỘI DUNG CHUẨN XÁC TỪ PDF:
- Viết và chạy một script Python (dùng pymupdf / pypdf) để trích xuất toàn bộ nội dung văn bản theo từng trang của tất cả các file PDF trong thư mục ra một thư mục dữ liệu trung gian (ví dụ `extracted_docs/` dưới dạng JSON hoặc Markdown) để các bước sau bạn có thể đọc chính xác 100% từng công thức, ví dụ trên slide và từng con số trong đề bài tập.
- Lưu ý: Bỏ qua file trùng lặp `Introduction_ML_HW_VN_4bbc109342e5f0b820388b8312d22919.pdf` (giữ lại `Introduction_ML_HW_VN.pdf`).
- Copy hoặc cấu hình phục vụ tĩnh (static assets) toàn bộ các file PDF gốc để người học có thể mở xem trực tiếp slide và đề gốc ngay trên trang web.

2. KHỞI TẠO DỰ ÁN WEB & KHUNG SƯỜN UI/UX:
- Khởi tạo ứng dụng web hiện đại trong thư mục con `ml-learning-web` sử dụng: React + TypeScript + Vite + Tailwind CSS + KaTeX (hiển thị công thức toán LaTeX sắc nét) + Lucide Icons. Không dùng backend phức tạp; lưu trữ tiến độ học tập, ghi chú cá nhân và kết quả làm bài bằng `localStorage` (có nút Xuất/Nhập dữ liệu JSON để sao lưu).
- Thiết kế giao diện học tập hiện đại, hỗ trợ Dark/Light mode, bố cục rõ ràng gồm:
  + Sidebar Lộ Trình Học Tập (13 Module từ Module 0: Toán nền tảng -> Module 12: CNN & RNN/LSTM, chia rõ Phần I: Classical ML và Phần II: Deep Learning), hiển thị % hoàn thành của từng chương.
  + Trang Tổng Quan (Dashboard): Thống kê tiến độ tổng thể, Sơ đồ tư duy (Learning Roadmap) thể hiện mối liên hệ giữa các chương, tính năng Tìm kiếm nhanh khái niệm/công thức trên toàn khóa.
  + Trang Học Từng Module với 4 Tab chuẩn hóa:
    * Tab 1 - "Bài Giảng Từ Đầu" (Giải thích tiếng Việt cực kỳ dễ hiểu theo cấu trúc 4 tầng: Tại sao cần học? -> Trực giác đời thường -> Công thức toán học giải nghĩa từng ký hiệu -> Thuật ngữ tiếng Anh & chỉ mục trang đối chiếu Slide gốc).
    * Tab 2 - "Mô Phỏng Trực Quan" (Interactive Playground để kéo thả tham số và nhìn thuật toán hoạt động).
    * Tab 3 - "Bài Tập & Lời Giải Từng Bước" (Hiển thị đầy đủ từng câu trong file Homework PDF tương ứng: có ô tự nháp/kiểm tra đáp số từng ý a, b, c; nút "Gợi ý công thức" mở trước; nút "Lời giải chi tiết từng bước tính tay" mở sau).
    * Tab 4 - "Xem Slide & Đề PDF Gốc" (Trình xem PDF nhúng trực tiếp hoặc mở song song Split-screen với bài giảng để vừa đọc giải thích vừa nhìn hình vẽ gốc trên slide).

Ở bước này, hãy dựng hoàn chỉnh kiến trúc code, giao diện, định tuyến cho toàn bộ 13 Module (dữ liệu các Module từ 0 đến 12 có thể để khung tiêu đề chờ điền chi tiết ở các prompt tiếp theo), và đảm bảo `npm run build` / dev server chạy mượt mà không có lỗi.
```

---

### Prompt 2: Xây dựng Module 0 (Toán Nền Tảng ML) & Module 1 (Nhập Môn Học Máy)

```text
Tiếp tục phát triển dự án `ml-learning-web`. Trước khi viết nội dung, hãy đọc kỹ dữ liệu đã trích xuất của:
- Phần đầu "Matrix calculus" (trang 1–21) của `Dimensionality Reduction.pdf`
- Toàn bộ `Chapter 1 - Introduction.pdf`
- Toàn bộ `Introduction_ML_HW_VN.pdf`

Hãy xây dựng đầy đủ, chi tiết không tóm tắt cho **Module 0** và **Module 1**:

1. MODULE 0 - TOÁN NỀN TẢNG CHO NGƯỜI HỌC TỪ ĐẦU (Math Foundations):
- Bài giảng dễ hiểu, có ví dụ số cụ thể cho 3 trụ cột sẽ dùng xuyên suốt môn học:
  + Đại số tuyến tính & Giải tích ma trận (bám sát trang 3–21 của `Dimensionality Reduction.pdf`): Tích vô hướng (dot product), độ dài vector, phép chiếu vector a lên b, đạo hàm theo vector/ma trận ($\nabla_x (a^T x)$, $\nabla_x (x^T A x)$ khi $A$ đối xứng), Trị riêng & Vector riêng (Eigenvalues & Eigenvectors) và ý nghĩa hình học (phương co giãn không đổi hướng).
  + Giải tích tối ưu cơ bản: Đạo hàm riêng, Gradient chỉ hướng tăng nhanh nhất, quy tắc mắt xích (Chain rule), cực trị có ràng buộc (ý tưởng nhân tử Lagrange).
  + Xác suất thống kê cốt lõi: Xác suất có điều kiện, công thức xác suất đầy đủ, định lý Bayes, Kỳ vọng (Expectation), Phương sai (Variance), Ma trận hiệp phương sai (Covariance matrix), phân phối Bernoulli & Gaussian.
- Mô phỏng trực quan (Tab 2): Công cụ biến đổi tuyến tính 2D & trực quan hóa Eigenvector/Eigenvalue của ma trận đối xứng 2x2 khi người học chỉnh các phần tử ma trận.
- Bài tập khởi động (Tab 3): Tạo 4 bài tập tính tay ngắn có lời giải từng bước (tính tích vô hướng & hình chiếu, đạo hàm vector, tìm trị riêng ma trận 2x2, xác suất có điều kiện).

2. MODULE 1 - NHẬP MÔN HỌC MÁY & ĐÁNH GIÁ MÔ HÌNH (`Chapter 1 - Introduction.pdf` + `Introduction_ML_HW_VN.pdf`):
- Bài giảng chi tiết toàn bộ nội dung Slide Chương 1 + mở rộng các chỉ số có trong bài tập:
  + Định nghĩa Học máy của Arthur Samuel và định nghĩa hình thức T-P-E (Task - Performance - Experience) của Tom Mitchell kèm các ví dụ phân tích T, P, E.
  + Phân biệt rõ Supervised Learning (Classification vs Regression), Unsupervised Learning, Reinforcement Learning.
  + Quy trình (Phases) của một hệ thống ML, chia tập Train/Val/Test, K-fold Cross Validation, kiểm định ý nghĩa thống kê (Statistical significance test).
  + Overfitting vs Underfitting, Phân rã Độ chệch - Phương sai (Bias-Variance Decomposition: $\text{Error} = \text{Bias}^2 + \text{Variance} + \sigma^2$), và Thiên kiến quy nạp (Inductive Bias - tại sao không có giả định tiên nghiệm thì không thể tổng quát hóa).
  + Toàn bộ hệ thống độ đo đánh giá: Confusion Matrix (TP, FP, FN, TN), Accuracy, Precision, Recall, F1-Score; Đa lớp (Macro-averaging vs Weighted-averaging vs Micro); ROC & ý nghĩa xác suất của AUC = $P(s^+ > s^-)$; Các độ đo Hồi quy (MAE, MSE, RMSE, hệ số xác định $R^2$).
- Mô phỏng trực quan (Tab 2):
  + Bảng điều khiển Confusion Matrix & Ngưỡng phân lớp (Threshold slider): Kéo ngưỡng phân loại xem TP/FP/FN/TN, Precision, Recall, F1 và điểm trên đường cong ROC thay đổi theo thời gian thực.
  + Biểu đồ trực quan hóa Bias-Variance Tradeoff (bậc đa thức từ bậc 1 đến bậc 10 khớp dữ liệu nhiễu).
- Bài tập & Lời giải từng bước (Tab 3):
  + Số hóa nguyên văn 100% cả 5 câu hỏi trong `Introduction_ML_HW_VN.pdf` (Câu 1: Ma trận nhầm lẫn 2 lớp; Câu 2: MAE, MSE, RMSE, $R^2$; Câu 3: Phân rã Bias² - Variance; Câu 4: Ma trận nhầm lẫn 3 lớp Macro-Precision & Weighted-Recall; Câu 5: Ước tính ROC-AUC qua đếm cặp $s^+ > s^-$).
  + Có tính năng nhập đáp số kiểm tra tự động cho từng ý nhỏ, nút Gợi ý công thức, và lời giải chi tiết thay số từng bước.

Kiểm tra build không lỗi trước khi hoàn tất.
```

---

### Prompt 3: Xây dựng Module 2 (Decision Trees) & Module 3 (Ensemble Learning)

```text
Tiếp tục phát triển `ml-learning-web`. Hãy đọc kỹ dữ liệu đã trích xuất của:
- `Chapter 2 - Decision Tree.pdf`
- `DecisionTree_HW_aac86366eaed8af62d48fc3e7fe9d26d.pdf`
- `Ensemble_HW.pdf` (và phần Bagging ở trang 28–29 của `Ch04-Regularization.pdf`)

Hãy xây dựng đầy đủ, chi tiết cho **Module 2** và **Module 3**:

1. MODULE 2 - CÂY QUYẾT ĐỊNH (`Chapter 2 - Decision Tree.pdf` + `DecisionTree_HW`):
- Bài giảng chi tiết cho người mới bắt đầu:
  + Cấu trúc cây quyết định, tư tưởng Chia để trị (TDIDT) và giải thuật ID3 từng bước trên tập dữ liệu Play Tennis.
  + Giải thích trực giác "Độ hỗn loạn" (Entropy) cho 2 lớp và tổng quát $c$ lớp, các tính chất toán học của Entropy, Information Gain (IG).
  + Tại sao IG thiên vị thuộc tính nhiều giá trị (ví dụ cột Mã ID / Ngày tháng)? Giải pháp của C4.5: Intrinsic Information (SplitInfo) và Gain Ratio.
  + Chỉ số Gini Index (Gini Impurity) và độ giảm $\Delta\text{Gini}$ trong thuật toán CART; so sánh Entropy vs Gini vs Misclassification Error.
  + Xử lý dữ liệu thực tế: Thuộc tính số liên tục (sắp xếp và thử ngưỡng trung bình cộng để tách nhị phân), tách nhị phân vs tách đa nhánh, xử lý giá trị bị khuyết (Missing values).
  + Chống Overfitting bằng Cắt tỉa cây (Pruning): Pre-pruning vs Post-pruning (Subtree replacement, Subtree raising), Reduced Error Pruning, Pessimistic Error Pruning và Cost-Complexity Pruning ($R_\alpha(T) = R(T) + \alpha |T|$).
  + Chuyển cây thành tập luật (Rules vs Trees) và Cây hồi quy (Regression Trees - dùng phương sai thay cho Entropy).
- Mô phỏng trực quan (Tab 2):
  + "Decision Tree Split Explorer": Cho phép người học bấm chọn thuộc tính tách (Outlook, Humidity, hoặc kéo thanh trượt ngưỡng Temperature) và xem ngay các giỏ nút con được chia ra kèm phép tính tự động Entropy, IG, SplitInfo, Gain Ratio, Gini Index.
- Bài tập & Lời giải từng bước (Tab 3):
  + Số hóa trọn vẹn cả 5 Bài tập trong `DecisionTree_HW_aac86366eaed8af62d48fc3e7fe9d26d.pdf` (Bài 1: IG & Gain Ratio trên Play Tennis; Bài 2: Tìm ngưỡng tối ưu cho Temperature; Bài 3: Gini Index & $\Delta\text{Gini}$; Bài 4: Pessimistic Pruning; Bài 5: Cost-Complexity Pruning CART) kèm kiểm tra đáp án số, gợi ý và lời giải từng dòng.

2. MODULE 3 - HỌC KẾT HỢP - ENSEMBLE LEARNING (`Ensemble_HW.pdf`):
- Lưu ý quan trọng: Kho tài liệu có file bài tập `Ensemble_HW.pdf` rất hay nhưng không có file slide riêng. Hãy biên soạn một bài giảng lý thuyết đầy đủ, mạch lạc nối tiếp ngay sau Decision Tree để người học nắm vững 100% kiến thức trước khi làm bài:
  + Tư tưởng "Trí tuệ đám đông" (Wisdom of the Crowd) & điều kiện để hợp nhất tốt hơn cá thể (các bộ phân loại cơ sở tốt hơn đoán mò $p > 0.5$ và đa dạng/ít tương quan) — giải thích bằng phân phối Nhị thức (Binomial distribution majority voting).
  + Bootstrap Sampling (lấy mẫu có hoàn lại, chứng minh xác suất một mẫu bị bỏ sót $(1 - \frac{1}{N})^N \to e^{-1} \approx 36.8\%$ — Out-of-Bag).
  + Bagging (Bootstrap Aggregating) & Random Forest: Toán học giảm phương sai sai số ($E_{COM} = \frac{1}{M} E_{AV}$ khi sai số độc lập không tương quan).
  + Boosting & Giải thuật AdaBoost từng bước: Khởi tạo trọng số mẫu $w_n^{(1)} = 1/N$, tính lỗi có trọng số $\epsilon_m$, tính tiếng nói của mô hình $\alpha_m = \ln\frac{1-\epsilon_m}{\epsilon_m}$ (lưu ý chỉ rõ cả quy ước có hoặc không có hệ số $\frac{1}{2}$ tùy giáo trình và bám sát công thức trong đề `Ensemble_HW.pdf`), cập nhật trọng số mẫu bị phân loại sai $w_n^{(m+1)}$ & chuẩn hóa, hàm quyết định cuối cùng $Y_M(x) = \text{sign}(\sum \alpha_m y_m(x))$.
- Mô phỏng trực quan (Tab 2):
  + Trình mô phỏng từng vòng lặp AdaBoost (bấm qua từng vòng $m = 1, 2, 3$ thấy các điểm bị đoán sai phóng to kích thước trọng số $w_n$) + Máy tính xác suất bỏ phiếu đa số Nhị thức khi kéo thanh trượt số lượng mô hình $T$ và độ chính xác đơn lẻ $p$.
- Bài tập & Lời giải từng bước (Tab 3):
  + Số hóa trọn vẹn cả 5 câu trong `Ensemble_HW.pdf` kèm ô kiểm tra đáp số, gợi ý và lời giải chi tiết từng bước.

Kiểm tra build không lỗi trước khi hoàn tất.
```

---

### Prompt 4: Xây dựng Module 4 (Bayesian Learning) & Module 5 (Genetic Algorithms)

```text
Tiếp tục phát triển `ml-learning-web`. Hãy đọc kỹ dữ liệu đã trích xuất của:
- `Chapter 3 - Bayesian Learning.pdf` & `BayesianLearning_HW_4fc87e4b7c045c945b8a0f2ad22012f4.pdf`
- `Chapter 4 - Genetic Algorithms.pdf` & `HW_VN_4f6664ab9e769726973eca3314ccd286.pdf`

Hãy xây dựng đầy đủ, chi tiết cho **Module 4** và **Module 5**:

1. MODULE 4 - DỰ ĐOÁN TUYẾN TÍNH & HỌC BAYES (`Chapter 3 - Bayesian Learning.pdf` + `BayesianLearning_HW`):
- Bài giảng chi tiết từ đầu:
  + Phần 1 - Linear Prediction (bám sát đầu slide Ch3): Mô hình dự đoán tuyến tính có giám sát, các ví dụ thực tế trên slide (Energy demand, Teen Birth Rate, Lung Function), hàm mục tiêu bình phương sai số và cách tiếp cận tối ưu hóa.
  + Phần 2 - Định lý Bayes trong Học máy: Giải nghĩa trực quan Prior $P(h)$, Likelihood $P(D|h)$, Evidence $P(D)$ và Posterior $P(h|D)$. Phân tích kỹ nghịch lý xét nghiệm bệnh hiếm (Base-rate fallacy - tại sao xét nghiệm chính xác 95–98% nhưng dương tính vẫn có xác suất mắc bệnh thấp!).
  + Phần 3 - Ước lượng MAP vs MLE: So sánh trực diện công thức, ý nghĩa khi prior đều (Uniform prior $\Rightarrow$ MAP $\equiv$ MLE), ước lượng tham số đồng xu Bernoulli với Prior liên hợp Beta($\alpha, \beta$) & kỳ vọng hậu nghiệm, và chứng minh mối liên hệ tuyệt đẹp: **Hồi quy tuyến tính với nhiễu Gauss + Prior Gauss trên trọng số $w \sim \mathcal{N}(0, \tau^2)$ chính là Ridge Regression!**
  + Phần 4 - Lý thuyết Quyết định Bayes tối ưu (Bayesian Decision Theory & Expected Utility - bổ sung kỹ để làm Câu 3 HW) & Bộ phân loại Bayes Tối Ưu (Bayes Optimal Classifier - kết hợp mọi giả thuyết).
  + Phần 5 - Bộ phân loại Naive Bayes: Giả định độc lập có điều kiện ("ngây thơ"), công thức phân loại, kỹ thuật làm trơn Laplace (Laplace / m-estimate smoothing để tránh xác suất bằng 0) và ứng dụng phân loại văn bản / lọc email Spam.
- Mô phỏng trực quan (Tab 2):
  + Trình mô phỏng cập nhật niềm tin Bayes (Beta-Bernoulli Coin Toss & Medical Test Calculator): Kéo chỉnh Prior Beta($\alpha, \beta$) và số lần tung Ngửa/Sấp để thấy đường cong Posterior, điểm cực đại $\hat{p}_{MLE}$, $\hat{p}_{MAP}$ và $E[p|D]$ dịch chuyển trực quan.
- Bài tập & Lời giải từng bước (Tab 3):
  + Số hóa trọn vẹn 5 câu hỏi trong `BayesianLearning_HW_4fc87e4b7c045c945b8a0f2ad22012f4.pdf` với đầy đủ gợi ý, kiểm tra đáp số và lời giải chi tiết.

2. MODULE 5 - GIẢI THUẬT DI TRUYỀN (`Chapter 4 - Genetic Algorithms.pdf` + `HW_VN_4f6664ab9e769726973eca3314ccd286.pdf`):
- Bài giảng chi tiết từ đầu:
  + Động lực từ tiến hóa tự nhiên, góc nhìn học máy như tìm kiếm song song trên không gian giả thuyết (tránh kẹt cực trị địa phương tốt hơn leo đồi đơn lẻ).
  + Lưu đồ giải thuật GA chuẩn (Prototypical GA): Khởi tạo quần thể $P$, đánh giá hàm thích nghi $\text{Fitness}(h)$, tỉ lệ thay thế $r$, tỉ lệ đột biến $m$.
  + Cách mã hóa tập luật phân lớp thành chuỗi bit (Bit-string representation cho từng thuộc tính và nhãn mục tiêu — giải thích thật kỹ quy tắc mã hóa trên slide để người học biết cách giải mã chuỗi bit như trong Câu 3 HW!).
  + Các phương pháp Chọn lọc (Selection): Fitness-Proportionate (Roulette Wheel) & vấn đề Crowding (sự thống trị sớm của cá thể siêu việt, cách co giãn hàm Fitness), Tournament Selection, Rank Selection.
  + Các toán tử Lai ghép (Crossover): Single-point, Two-point, Uniform Crossover (dùng mặt nạ bit $M$), và Lai ghép độ dài thay đổi (Variable-length bit strings cho tập nhiều quy tắc).
  + Đột biến (Mutation) và Thiên kiến quy nạp (Inductive Bias) của GA.
- Mô phỏng trực quan (Tab 2):
  + "GA Bit-String Crossover & Roulette Wheel Lab": Nhập hoặc chọn 2 chuỗi bit cha mẹ, bấm chọn điểm cắt (1-point, 2-point, hoặc mask Uniform) để xem màu sắc từng đoạn gen truyền sang 2 con, kèm vòng quay Roulette hiển thị phần trăm diện tích theo Fitness.
- Bài tập & Lời giải từng bước (Tab 3):
  + Số hóa trọn vẹn 5 câu hỏi trong `HW_VN_4f6664ab9e769726973eca3314ccd286.pdf` kèm kiểm tra đáp số, gợi ý và lời giải chi tiết từng bit.

Kiểm tra build không lỗi trước khi hoàn tất.
```

---

### Prompt 5: Xây dựng Module 6 (Giảm Chiều Dữ Liệu PCA/LDA/t-SNE) & Module 7 (SVM)

```text
Tiếp tục phát triển `ml-learning-web`. Hãy đọc kỹ dữ liệu đã trích xuất của:
- `Dimensionality Reduction.pdf` & `PCA_LDA_HW.pdf`
- `Chapter 6 - SVM.pdf` & `SVM_HW.pdf`

Hãy xây dựng đầy đủ, chi tiết cho **Module 6** và **Module 7**:

1. MODULE 6 - GIẢM CHIỀU DỮ LIỆU & CHỌN ĐẶC TRƯNG (`Dimensionality Reduction.pdf` + `PCA_LDA_HW.pdf`):
- Bài giảng chi tiết từ đầu:
  + Tại sao cần giảm chiều dữ liệu? Lời nguyền số chiều (Curse of dimensionality), nén dữ liệu, trực quan hóa và khử nhiễu. Phân biệt Feature Extraction (PCA, LDA, t-SNE) vs Feature Selection.
  + PCA (Principal Component Analysis - Không giám sát): Trực giác tìm trục có phương sai dữ liệu chiếu lên lớn nhất; chứng minh bài toán tối ưu $\max u^T S u$ với ràng buộc $u^T u = 1$ dùng Lagrange dẫn tới bài toán trị riêng $S u = \lambda u$; quy trình 5 bước tính PCA bằng tay (trừ trung bình $\mu$, tính ma trận hiệp phương sai $S$, tìm trị riêng/vector riêng chuẩn hóa, chiếu giảm chiều $z = \hat{U}^T(x - \mu)$, và phục hồi xấp xỉ $\hat{x} = \mu + \hat{U} z$).
  + LDA (Linear Discriminant Analysis / Fisher's LDA - Có giám sát): Tại sao PCA đôi khi làm trộn lẫn 2 lớp? Trực giác Fisher: cực đại hóa độ xa tâm giữa các lớp ($S_B$ - Between-class scatter) đồng thời cực tiểu hóa độ phân tán nội bộ từng lớp ($S_W$ - Within-class scatter). Công thức cho 2 lớp $w \propto S_W^{-1}(m_2 - m_1)$ và mở rộng đa lớp $C$ lớp ($S_W^{-1} S_B w = \lambda w$, giải thích rõ tại sao hạng của $S_B$ tối đa là $C - 1$).
  + Chọn đặc trưng cho phân loại văn bản (Feature Selection for Text Classification - trang 49–66 slide): Biểu diễn văn bản, lọc từ dừng, dùng Gini Index cải tiến, Information Gain, và Mutual Information để xếp hạng từ vựng.
  + t-SNE (trang 67–74 slide): Tư tưởng giữ cấu trúc lân cận cục bộ phi tuyến bằng phân phối xác suất (Gaussian ở chiều cao, Student-t bậc tự do 1 ở chiều thấp tránh crowding problem, tối ưu KL divergence), bảng so sánh khi nào dùng PCA, LDA, hay t-SNE.
- Mô phỏng trực quan (Tab 2):
  + "PCA vs LDA Interactive 2D Projection": Hiển thị đám mây điểm 2 lớp trên mặt phẳng 2D (có nút đổi hình dạng dữ liệu sao cho trục phương sai lớn nhất vuông góc với trục phân lớp!), vẽ trực tiếp trục chiếu PCA và trục chiếu LDA cùng biểu đồ phân bố 1D sau khi chiếu để người học "ngộ" ra ngay sự khác biệt cốt lõi giữa PCA và LDA.
- Bài tập & Lời giải từng bước (Tab 3):
  + Số hóa trọn vẹn cả 5 câu trong `PCA_LDA_HW.pdf` kèm kiểm tra đáp số, gợi ý và lời giải ma trận từng bước.

2. MODULE 7 - MÁY VECTOR HỖ TRỢ - SVM (`Chapter 6 - SVM.pdf` + `SVM_HW.pdf`):
- Bài giảng chi tiết từ đầu:
  + Ôn tập hình học giải tích của siêu phẳng $y(x) = w^T x + b = 0$: tại sao $w$ vuông góc với đường phân cách, công thức khoảng cách có dấu và khoảng cách hình học từ 1 điểm đến siêu phẳng $\frac{t_n (w^T x_n + b)}{\|w\|}$.
  + Hard-Margin SVM: Tại sao chọn lề cực đại (Maximum Margin) giúp tổng quát hóa tốt nhất? Cách chuẩn hóa lề chính tắc $t_n(w^T x_n + b) \ge 1$ để suy ra độ rộng lề $\frac{2}{\|w\|}$ và bài toán tối ưu gốc (Primal): $\min \frac{1}{2}\|w\|^2$. Khái niệm Support Vectors.
  + Nhân tử Lagrange & Bài toán Đối ngẫu (Dual Problem): Từng bước lập hàm Lagrange, lấy đạo hàm theo $w, b$ suy ra $w = \sum a_n t_n x_n$, điều kiện KKT (tại sao chỉ các Support Vectors nằm trên biên mới có $a_n > 0$ — tính thưa của SVM!), và cách tính $b$.
  + Dữ liệu không khả tách tuyến tính & Kernel Trick: Ánh xạ $\Phi(x)$ lên không gian chiều cao (ví dụ giải bài toán XOR trên slide), tại sao biểu diễn đối ngẫu chỉ phụ thuộc tích vô hướng $K(u, v) = \Phi(u)^T \Phi(v)$ giúp không cần tính trực tiếp $\Phi(x)$; các Kernel phổ biến (Linear, Polynomial, Gaussian RBF).
  + Soft-Margin SVM: Biến bù lỏng lẻo $\xi_n \ge 0$, ý nghĩa hình học của 3 trường hợp ($\xi_n = 0$, $0 < \xi_n \le 1$, $\xi_n > 1$), vai trò tham số phạt $C$ (đánh đổi giữa lề rộng và lỗi huấn luyện) và điều kiện ràng buộc hộp $0 \le a_n \le C$ cùng KKT biên mềm.
- Mô phỏng trực quan (Tab 2):
  + "Interactive SVM Margin Playground": Cho phép thêm/kéo điểm dữ liệu (+1 / -1) trên mặt phẳng, kéo thanh trượt hằng số $C$ để thấy đường phân cách, 2 đường biên lề $\pm 1$, và vòng tròn đánh dấu các Support Vectors tự động cập nhật.
- Bài tập & Lời giải từng bước (Tab 3):
  + Số hóa trọn vẹn 5 câu trong `SVM_HW.pdf` kèm kiểm tra đáp số, gợi ý và lời giải chi tiết từng bước.

Kiểm tra build không lỗi trước khi hoàn tất.
```

---

### Prompt 6: Xây dựng Module 8 (Graphical Models: BN, HMM & Discriminative Models: MaxEnt, CRF)

```text
Tiếp tục phát triển `ml-learning-web`. Hãy đọc kỹ dữ liệu đã trích xuất của:
- `Chapter 5 - Graphical Models.pdf`
- `HW.pdf` (Bài tập: Mô hình Phân biệt - Discriminative Models)

LƯU Ý QUAN TRỌNG VỀ NỘI DUNG:
Slide `Chapter 5 - Graphical Models.pdf` tập trung vào nhánh **Mô hình Sinh (Generative Graphical Models)** gồm Bayesian Networks, Naive Bayes và đặc biệt là Hidden Markov Models (HMM: Forward, Viterbi, huấn luyện HMM, ứng dụng NER). Trong khi đó, file bài tập `HW.pdf` lại kiểm tra nhánh đối trọng là **Mô hình Phân biệt / Log-linear (Discriminative Models)** gồm Feature-based Logistic Regression, Maximum Entropy (MaxEnt) và Linear-Chain Conditional Random Fields (CRF), cũng như cách viết lại Naive Bayes thành dạng Exponential Model!

Vì vậy, ở **Module 8** này, hãy thiết kế bài giảng thật xuất sắc để kết nối hoàn chỉnh cả hai mảnh ghép:

1. BÀI GIẢNG CHI TIẾT TỪ ĐẦU (Tab 1):
- Phần A - Bayesian Networks & Naive Bayes dưới góc nhìn Đồ thị: Biểu diễn phân phối đồng thời $p(x_1, \dots, x_n) = \prod p(x_i | \text{Parents}(x_i))$, tính độc lập có điều kiện, tại sao Naive Bayes là mô hình sinh (Generative: mô hình hóa $p(x, y) = p(y)p(x|y)$).
- Phần B - Hidden Markov Models (HMM) cho dữ liệu chuỗi:
  + Các thành phần $\lambda = (\pi, A, B)$: xác suất khởi đầu, ma trận chuyển trạng thái ẩn, ma trận phát xạ quan sát; 2 giả định độc lập Markov & Output independence.
  + Bài toán 1 (Evaluation - Tính $P(O|\lambda)$): Tại sao duyệt vét cạn tốn $O(N^T)$? Giải thuật **Forward** quy hoạch động từng bước ($\alpha_t(i)$) giảm xuống $O(N^2 T)$.
  + Bài toán 2 (Decoding - Tìm chuỗi trạng thái ẩn tốt nhất): Giải thuật **Viterbi** (thay tổng $\sum$ của Forward bằng $\max$ và lưu vết backpointer), so sánh trực diện Forward vs Viterbi (trả lời câu hỏi trên slide trang 50!).
  + Bài toán 3 (Learning): Huấn luyện có giám sát bằng đếm tần suất (ứng dụng gán nhãn thực thể NER / POS tagging) và giới thiệu ý tưởng không giám sát Baum-Welch (EM).
- Phần C - Cầu nối sang Mô hình Phân biệt (Generative vs Discriminative - Phục vụ trực tiếp `HW.pdf`):
  + Sơ đồ đối xứng kinh điển (Sutton & McCallum):
    * Phân lớp điểm đơn: **Naive Bayes** (Generative) $\longleftrightarrow$ **Logistic Regression / MaxEnt** (Discriminative). Chứng minh cách viết lại Naive Bayes dưới dạng mô hình hàm mũ (Log-linear / Exponential model) với các hàm đặc trưng $f_k(y, x)$.
    * Dữ liệu chuỗi: **HMM** (Generative) $\longleftrightarrow$ **Linear-Chain CRF** (Discriminative).
  + Giải thích chi tiết Feature Functions $f_k(y, x)$ (indicator features), trọng số $\lambda_k$, nguyên lý Cực đại hóa Entropy (Maximum Entropy với ràng buộc kỳ vọng mô hình bằng kỳ vọng thực nghiệm $\hat{E}[f_k] = E_p[f_k]$), và công thức phân phối có điều kiện của Linear-Chain CRF: $p(y|x) = \frac{1}{Z(x)} \exp\left(\sum_{t} \sum_k \lambda_k f_k(y_t, y_{t-1}, x_t)\right)$ (giải thích cách tính hằng số chuẩn hóa $Z(x)$ qua mọi chuỗi nhãn khả dĩ).

2. MÔ PHỎNG TRỰC QUAN (Tab 2):
- "HMM Forward & Viterbi Step-by-Step Trellis Visualizer": Cho một ví dụ HMM kinh điển (như Thời tiết Nắng/Mưa và hoạt động Đi dạo/Mua sắm/Dọn phòng qua 3 ngày), cho phép bấm nút "Bước tiếp theo" để xem từng ô lưới quy hoạch động Trellis được tính bằng tổng (Forward) hoặc bằng cực đại kèm mũi tên truy vết (Viterbi).

3. BÀI TẬP & LỜI GIẢI TỪNG BƯỚC (Tab 3):
- Phần 1 (Đề gốc `HW.pdf`): Số hóa trọn vẹn 100% cả 5 bài tập trong `HW.pdf` (Bài 1: Logistic Regression & Feature Functions; Bài 2: MaxEnt với Constraints; Bài 3: Linear-Chain CRF; Bài 4: Feature-Based Linear Classifier; Bài 5: Naive Bayes như Exponential Model) kèm kiểm tra đáp số, gợi ý và lời giải chi tiết.
- Phần 2 (Bài tập bổ sung chuẩn Bách Khoa cho HMM): Biên soạn thêm 3 bài tập tính tay cực sát slide Ch5 (Câu 6: Ước lượng ma trận chuyển tiếp & phát xạ HMM có giám sát từ câu gán nhãn; Câu 7: Tính xác suất chuỗi quan sát bằng thuật toán Forward; Câu 8: Giải mã chuỗi trạng thái ẩn tối ưu bằng thuật toán Viterbi) kèm lời giải từng bước.

Kiểm tra build không lỗi trước khi hoàn tất.
```

---

### Prompt 7: Xây dựng Module 9 (Deep Feedforward Networks & Backprop) & Module 10 (Regularization)

```text
Tiếp tục phát triển `ml-learning-web` sang **Phần II: Deep Learning**. Hãy đọc kỹ dữ liệu đã trích xuất của:
- `Ch03-Deep Learning Network (1).pdf`
- `Ch04-Regularization.pdf`
- `ANN_Part1_Homework_6cb5d5b3328ff0d7b5778cbcdc8e688e.pdf`
- Câu 6 (Backpropagation) của `ANN_Part2_Homework_152085bc03d34a8451b229629365d6e9.pdf`

Hãy xây dựng đầy đủ, chi tiết cho **Module 9** và **Module 10**:

1. MODULE 9 - MẠNG NƠ-RON SÂU & LAN TRUYỀN NGƯỢC (`Ch03-Deep Learning Network (1).pdf` + `ANN_Part1_Homework` + Câu 6 `ANN_Part2`):
- Bài giảng chi tiết từ đầu:
  + Từ mô hình tuyến tính (nghiệm đóng hồi quy tuyến tính $w = (X^T X)^{-1} X^T t$ và Logistic Regression) đến giới hạn không giải được bài toán phi tuyến XOR, và cách MLP biến đổi không gian đặc trưng để biến XOR thành khả tách tuyến tính!
  + Học dựa trên Gradient & Hàm mất mát (Cost Functions) từ nguyên lý Maximum Likelihood (MLE): Tại sao ghép cặp **Linear Output + MSE** (phân phối Gauss), **Sigmoid Output + Binary Cross-Entropy** (phân phối Bernoulli - giải thích tại sao MSE + Sigmoid bị bão hòa đạo hàm còn log trong Cross-Entropy khử hàm mũ giúp đạo hàm luôn mạnh!), và **Softmax Output + Categorical Cross-Entropy** (phân phối Multinoulli).
  + Các đơn vị lớp ẩn (Hidden Units): ReLU (ưu điểm tính toán nhanh, không bão hòa miền dương; nhược điểm Dying ReLU), các biến thể Leaky ReLU / PReLU / Maxout, so sánh với Sigmoid & Tanh.
  + Thiết kế kiến trúc & Định lý Xấp xỉ Phổ quát (Universal Approximation Theorem): Ý nghĩa của chiều rộng (Width) vs chiều sâu (Depth).
  + Giải thuật Lan truyền ngược (Backpropagation): Giải thích đồ thị tính toán (Computational Graph), quy tắc đạo hàm hàm hợp (Chain Rule) cả dạng vô hướng và dạng ma trận/vector để người học tự tin tính tay đạo hàm từng lớp $W^{(2)}, b^{(2)}, W^{(1)}, b^{(1)}$ mà không bị nhầm chiều ma trận!
- Mô phỏng trực quan (Tab 2):
  + "Interactive MLP Forward & Backprop Tracer + XOR Visualizer": Sơ đồ mạng MLP 2 lớp (có nút nạp sẵn bộ trọng số của Câu 4 `ANN_Part1` / Câu 6 `ANN_Part2` hoặc bộ trọng số giải bài toán XOR), cho phép bấm xem giá trị truyền thuận $z^{(1)} \to a^{(1)} \to \hat{y} \to L$ và truyền ngược các đạo hàm $\frac{\partial L}{\partial \dots}$ sáng lên trên từng cạnh kết nối!
- Bài tập & Lời giải từng bước (Tab 3):
  + Số hóa trọn vẹn cả 5 câu trong `ANN_Part1_Homework_6cb5d5b3328ff0d7b5778cbcdc8e688e.pdf` VÀ Câu 6 (tính tay trọn vẹn Forward & Backward pass) từ `ANN_Part2_Homework...pdf` kèm kiểm tra đáp số, gợi ý và lời giải chi tiết từng ma trận.

2. MODULE 10 - CHÍNH QUY HÓA TRONG HỌC SÂU (`Ch04-Regularization.pdf`):
- Bài giảng chi tiết toàn bộ nội dung Slide Ch04:
  + Bản chất Regularization: Đánh đổi tăng nhẹ Bias để giảm mạnh Variance, hạn chế dung lượng mô hình (Model Capacity).
  + Phạt chuẩn tham số (Parameter Norm Penalties): So sánh chi tiết $L_2$ Regularization (Ridge / Weight Decay - co trọng số tỉ lệ thuận, mạnh hơn theo phương trị riêng nhỏ của Hessian) vs $L_1$ Regularization (LASSO - đạo hàm hằng số $\text{sign}(w)$ đẩy trọng số yếu về đúng bằng 0 tạo tính thưa!).
  + Tối ưu có ràng buộc (Constrained Optimization & KKT): Khác biệt giữa phạt chuẩn $\Omega(\theta)$ và ép trọng số nằm trong hình cầu/đa diện bán kính $k$ (tránh kẹt trọng số chết khi learning rate lớn).
  + Tăng cường dữ liệu (Dataset Augmentation) & Tiêm nhiễu (Noise Injection vào đầu vào, lớp ẩn hoặc trọng số).
  + Học bán giám sát (Semi-supervised), Học đa tác vụ (Multitask Learning), Dừng sớm (Early Stopping - đóng vai trò như giới hạn vùng không gian tham số tương tự $L_2$), Chia sẻ & Ràng buộc tham số (Parameter Tying & Sharing - tiền đề cho CNN/RNN).
  + Dropout: Trực giác huấn luyện tổ hợp mũ $2^n$ mạng con chia sẻ trọng số (so sánh với Bagging), quy tắc nhân xác suất giữ lại $p$ lúc suy luận (Weight scaling inference rule) hoặc chia cho $p$ lúc huấn luyện (Inverted Dropout).
- Mô phỏng trực quan (Tab 2):
  + Trực quan hóa hình học $L_1$ (hình thoi chạm đường đồng mức tại trục tọa độ tạo nghiệm 0) vs $L_2$ (hình tròn) + Mô phỏng mạng nơ-ron bật/tắt ngẫu nhiên các nút với tỉ lệ Dropout $p$.
- Bài tập & Lời giải từng bước (Tab 3):
  + Biên soạn bộ 4 bài tập tự luyện chuẩn phong cách đề thi Bách Khoa cho Ch04 (Câu 1: Tính bước cập nhật Weight Decay $L_2$ vs Subgradient $L_1$; Câu 2: Tính toán Inverted Dropout lúc Train vs Test trên một lớp ẩn cụ thể; Câu 3: Phân tích Early Stopping qua bảng Train/Val loss theo epoch; Câu 4: Ràng buộc KKT và Parameter Sharing) kèm lời giải từng bước.

Kiểm tra build không lỗi trước khi hoàn tất.
```

---

### Prompt 8: Xây dựng Module 11 (Optimization) & Module 12 (CNN & RNN/LSTM)

```text
Tiếp tục phát triển `ml-learning-web`. Hãy đọc kỹ dữ liệu đã trích xuất của:
- `Ch05-Optimization for Training Deep Models.pdf` & `ANN_Part2_Homework_152085bc03d34a8451b229629365d6e9.pdf`
- `Ch06-Convolutional Networks (1).pdf`
- `Ch07-Recursive Nets (1).pdf`

Hãy xây dựng đầy đủ, chi tiết cho **Module 11** và **Module 12**:

1. MODULE 11 - TỐI ƯU HÓA HUẤN LUYỆN MÔ HÌNH SÂU (`Ch05-Optimization...pdf` + `ANN_Part2_Homework`):
- Bài giảng chi tiết từ đầu:
  + Khác biệt giữa Học máy (gián tiếp qua Empirical Risk & Surrogate Loss trên Minibatch) và Tối ưu hóa thuần túy; các yếu tố quyết định kích thước Minibatch.
  + Các thách thức tối ưu mạng sâu: Ma trận Hessian xấu (Ill-conditioning), Cực tiểu địa phương (Local Minima), Điểm yên ngựa & Vùng phẳng (Saddle Points & Plateaus - tại sao trong không gian nhiều chiều Saddle Point phổ biến hơn Local Minima rất nhiều!), Vách đá & Bùng nổ đạo hàm (Cliffs, Exploding Gradients & giải pháp Gradient Clipping).
  + Nhóm thuật toán cơ bản & Động lượng: SGD (lịch giảm learning rate), Momentum (trực giác quả bóng lăn tích lũy vận tốc giảm dao động ngang), Nesterov Momentum (nhìn trước bước đà rồi mới tính gradient).
  + Chiến lược khởi tạo tham số (Parameter Initialization: phá vỡ tính đối xứng - symmetry breaking, ý tưởng Xavier/He).
  + Nhóm thuật toán Tốc độ học Thích nghi (Adaptive Learning Rates): AdaGrad (nhược điểm cộng dồn bình phương gradient làm tốc độ học tắt sớm), RMSProp (trung bình trượt mũ), và **Adam** (kết hợp moment bậc 1 và bậc 2 kèm hiệu chỉnh độ chệch đầu kỳ Bias Correction $\hat{m}_t, \hat{v}_t$, vai trò hằng số $\epsilon$).
  + Sơ lược các phương pháp bậc hai xấp xỉ: Newton's Method, Conjugate Gradients, BFGS.
  + **Mục bổ sung đặc biệt phục vụ `ANN_Part2_Homework`**: Giảng giải đầy đủ công thức, đạo hàm và trực giác của **Hàm mất mát Huber (Huber Loss - kháng nhiễu outliers)**, **Focal Loss (tập trung mẫu khó trong dữ liệu mất cân bằng)** và **Lịch trình tốc độ học Cosine Annealing**.
- Mô phỏng trực quan (Tab 2):
  + "Optimizer Race Visualizer": Trực quan hóa đường đi của SGD, Momentum, RMSProp và Adam cùng xuất phát trên một bề mặt đường đồng mức hẻm núi hẹp (elongated valley / saddle point) + Biểu đồ so sánh đường cong MSE vs Huber Loss và Cross-Entropy vs Focal Loss.
- Bài tập & Lời giải từng bước (Tab 3):
  + Số hóa trọn vẹn toàn bộ 6 câu trong `ANN_Part2_Homework_152085bc03d34a8451b229629365d6e9.pdf` (Momentum, Huber Loss, Adam Optimizer, Focal Loss, Cosine Annealing, Backpropagation) kèm kiểm tra đáp số, gợi ý và lời giải chi tiết từng con số.

2. MODULE 12 - MẠNG TÍCH CHẬP (CNN) & MẠNG HỒI QUY (RNN / LSTM) (`Ch06` + `Ch07`):
- Vì đây là 2 kiến trúc trụ cột rất dài (hơn 110 trang slide), hãy trình bày thật mạch lạc thành 2 phần lớn rõ ràng trong bài giảng (hoặc tách sub-tabs CNN và RNN/LSTM):
  + **Phần CNN (`Ch06-Convolutional Networks (1).pdf`)**:
    * Phép tích chập rời rạc 1D/2D vs Tương quan chéo (Cross-correlation).
    * 3 động lực vàng giúp CNN vượt trội MLP trên dữ liệu lưới: Tương tác thưa (Sparse interactions), Chia sẻ tham số (Parameter sharing) và Tính đẳng biến với phép dịch chuyển (Equivariance to translation).
    * Công thức vàng tính kích thước đầu ra qua lớp Conv & Pooling: $W_{out} = \lfloor \frac{W_{in} - K + 2P}{S} \rfloor + 1$, cách tính chính xác **Số lượng tham số học được** (nhớ tính cả bias mỗi filter!) và bộ nhớ kích hoạt (Activation memory).
    * Lớp Pooling (Max/Average Pooling - tạo tính bất biến cục bộ Invariance), các biến thể Convolution (Valid/Same/Full padding, Strided, 1x1 Conv, Locally connected, Tiled).
    * Phân tích 4 kiến trúc kinh điển trong Case Study của slide: **AlexNet** (227x227x3, ReLU, Dropout), **ZFNet**, **VGGNet** (triết lý chồng nhiều lớp 3x3 nhỏ thay cho 7x7 lớn, bài toán tính bộ nhớ 93MB/ảnh trên slide trang 56!), và **GoogLeNet** (Inception module & bỏ lớp FC khổng lồ giảm tham số).
  + **Phần RNN & LSTM (`Ch07-Recursive Nets (1).pdf`)**:
    * Mở trải đồ thị tính toán theo thời gian (Unfolding Computational Graphs), chia sẻ tham số qua các bước thời gian.
    * Các mẫu kiến trúc RNN trên slide: (1) Hồi quy ẩn-ẩn ra đầu ra mỗi bước, (2) Hồi quy từ đầu ra bước trước $o^{(t-1)} \to h^{(t)}$ & kỹ thuật **Teacher Forcing** (ưu/nhược điểm lệch phân phối lúc test), (3) Đọc cả chuỗi rồi xuất 1 kết quả ở cuối (Many-to-One).
    * Giải thuật **Backpropagation Through Time (BPTT)**, Bidirectional RNN, Kiến trúc **Encoder-Decoder (Seq2Seq)** cho chuỗi độ dài khác nhau, Deep RNN và Recursive Neural Networks (cây nhị phân giảm độ sâu từ $\tau$ xuống $O(\log \tau)$).
    * Vấn đề Triệt tiêu / Bùng nổ Gradient (Vanishing / Exploding Gradients) khi nhân lặp ma trận $W^t$ và cơ chế giải quyết của **LSTM (Long Short-Term Memory)**: Giải thích vai trò và phương trình từng cổng (Forget gate $f_t$, External Input gate $g_t$, Output gate $q_t$) cùng đường truyền trạng thái tế bào tuyến tính tự lặp (Cell state $s_t$).
- Mô phỏng trực quan (Tab 2):
  + "2D Convolution & Architecture Calculator": Lưới ma trận ảnh đầu vào 5x5 hoặc 7x7 cho phép bấm trượt bộ lọc Kernel 3x3 (chỉnh được Padding $P$ và Stride $S$) xem phép nhân cộng từng ô và Max Pooling 2x2, kèm công cụ tính tự động Output Shape & Số tham số của chuỗi lớp CNN bất kỳ.
- Bài tập & Lời giải từng bước (Tab 3):
  + Vì thư mục chưa có file HW riêng cho Ch06 và Ch07, hãy biên soạn **2 bộ đề tự luyện chuẩn phong cách đề thi HCMUT** (5 câu cho CNN + 5 câu cho RNN/LSTM):
    * CNN: (1) Tính tay ma trận đầu ra phép tích chập 2D & Max Pooling; (2) Tính kích thước Tensor & tổng số tham số qua từng tầng kiểu AlexNet/VGG; (3) So sánh số tham số và Receptive Field của 2 lớp Conv 3x3 so với 1 lớp Conv 5x5; (4) Tính dung lượng RAM cần cho 1 ảnh truyền thuận kiểu VGG trên slide; (5) Phân tích Equivariance vs Invariance.
    * RNN/LSTM: (1) Tính truyền thuận (Forward pass) mạng RNN chuẩn qua $t=1, 2$ bước thời gian; (2) So sánh mạng ẩn-ẩn vs mạng hồi tiếp đầu ra có Teacher Forcing; (3) Viết chuỗi đạo hàm BPTT cho $\frac{\partial L}{\partial W}$ qua 2 bước thời gian; (4) Tính tay 1 bước cập nhật Cell state & Hidden state của tế bào LSTM (Forget, Input, Output gate); (5) Phân tích tại sao cổng Forget giúp chống Vanishing Gradient.

Kiểm tra build không lỗi trước khi hoàn tất.
```

---

### Prompt 9: Xây dựng Phòng Luyện Thi ( Sinh Đề Tự Động, Trắc Nghiệm & Flashcards )

```text
Tiếp tục phát triển `ml-learning-web`. Bây giờ toàn bộ 13 Module lý thuyết, mô phỏng và bài tập gốc đã hoàn thành. Hãy xây dựng hệ thống **Ôn Tập & Luyện Thi Toàn Diện** trên thanh điều hướng chính gồm 3 tính năng đột phá:

1. TRÌNH SINH BÀI TẬP TÍNH TAY VÔ HẠN (Infinite Practice Problem Generator):
- Dựa trên đúng các dạng bài tập tính tay cốt lõi trong các file Homework của thầy cô Bách Khoa, hãy viết thuật toán sinh ngẫu nhiên bộ số liệu mới (số đẹp, dễ bấm máy tính bỏ túi) kèm lời giải tự động từng bước cho 8 dạng bài chắc chắn gặp khi thi:
  1) Tính Accuracy, Precision, Recall, F1 từ Confusion Matrix ngẫu nhiên.
  2) Tính Entropy, Information Gain, SplitInfo, Gain Ratio và Gini Index cho một nút tách.
  3) Tính xác suất hậu nghiệm Bayes (bài toán xét nghiệm y tế) và ước lượng MLE / MAP với Beta Prior.
  4) Thực hiện Single-point, Two-point, Uniform Crossover và tính xác suất chọn lọc Fitness-proportionate trên quần thể GA ngẫu nhiên.
  5) Tính bước cập nhật trọng số AdaBoost ($\epsilon_m, \alpha_m, w_n^{(m+1)}$).
  6) Tính khoảng cách từ điểm đến siêu phẳng SVM và kiểm tra phân loại / lề mềm.
  7) Tính 1 bước Forward + ReLU trên MLP nhỏ và 1 bước cập nhật Momentum / Adam.
  8) Tính Output Shape và số lượng tham số của một tầng Conv2D.
- Người học có thể bấm "Đổi đề mới", tự tính bằng máy tính cầm tay, nhập kết quả vào ô trống để hệ thống chấm đúng/sai ngay lập tức (cho phép sai số làm tròn $\pm 0.01$) và xem lời giải chi tiết.

2. NGÂN HÀNG CÂU HỎI TRẮC NGHIỆM LÝ THUYẾT (Concept Quiz & Mock Exam):
- Biên soạn ít nhất 60 câu hỏi trắc nghiệm 4 lựa chọn chất lượng cao phủ đều toàn bộ 12 chương slide (tập trung vào câu hỏi hiểu bản chất, bẫy lý thuyết hay ra thi giữa kỳ/cuối kỳ như: Inductive bias, Bias-Variance, ID3 vs C4.5 vs CART, MAP vs MLE, PCA vs LDA, vai trò Support Vectors & hằng số $C$, Generative vs Discriminative, Dying ReLU, Dropout scaling, Saddle points, CNN Parameter Sharing, LSTM Forget Gate...).
- Có 2 chế độ: "Luyện theo từng chương" (hiển thị giải thích vì sao đáp án đúng/sai ngay sau mỗi câu) và "Thi thử tính giờ" (chọn ngẫu nhiên 30 câu làm trong 45 phút, nộp bài chấm điểm và thống kê chương nào còn yếu để quay lại ôn).

3. BỘ FLASHCARDS ÔN CÔNG THỨC & SỔ TAY TỔNG HỢP (Formula Cheat-Sheet):
- Tạo trang Flashcards lật mặt trước/sau (có đánh dấu "Đã thuộc" / "Cần ôn lại" lưu vào `localStorage`) cho hơn 50 công thức & khái niệm quan trọng nhất toàn môn.
- Tạo trang "Tờ Phao Tổng Hợp (Cheat-Sheet)" trình bày cô đọng toàn bộ công thức cốt lõi của 12 chương trên một trang sạch đẹp, tối ưu CSS `@media print` để tôi có thể in ra giấy hoặc xuất PDF ôn trước giờ thi.

Kiểm tra build không lỗi trước khi hoàn tất.
```

---

### Prompt 10: Kiểm định chất lượng, Chuẩn hóa Công thức Toán & Hoàn thiện Trải nghiệm

```text
Đây là bước hoàn thiện cuối cùng cho dự án `ml-learning-web`. Hãy rà soát tổng thể toàn bộ mã nguồn và nội dung dữ liệu để đảm bảo chất lượng cao nhất:

1. KIỂM ĐỊNH ĐỘ CHÍNH XÁC TOÁN HỌC & HIỂN THỊ KATEX:
- Viết một script kiểm tra hoặc rà soát toàn bộ các chuỗi công thức LaTeX trong tất cả các Module, bài tập, flashcards và câu hỏi trắc nghiệm để đảm bảo không có bất kỳ công thức nào bị lỗi cú pháp KaTeX (như thiếu dấu ngoặc nhọn, lỗi ký tự `\`, hoặc tràn khung trên màn hình nhỏ).
- Đối chiếu lại đáp số của các bài tập trong 10 bộ đề Homework gốc (`Introduction_ML_HW_VN`, `DecisionTree_HW`, `Ensemble_HW`, `BayesianLearning_HW`, `HW_VN` [GA], `PCA_LDA_HW`, `SVM_HW`, `HW` [Discriminative], `ANN_Part1_Homework`, `ANN_Part2_Homework`) bằng một script Python kiểm thử độc lập để chắc chắn 100% không có sai sót tính toán số học nào trong lời giải mẫu!

2. TỐI ƯU TRẢI NGHIỆM HỌC TẬP TỪ ĐẦU:
- Thêm tính năng "Ghi chú cá nhân" (Personal Notes) ở mỗi Module lưu tự động vào `localStorage` để tôi có thể ghi lại những chỗ tâm đắc khi học.
- Bổ sung thanh điều hướng "Bài trước / Bài tiếp theo" cuối mỗi trang, phím tắt tiện lợi (ví dụ mũi tên lật Flashcard, Ctrl+K mở ô tìm kiếm nhanh thuật ngữ/công thức).
- Đảm bảo giao diện Responsive mượt mà trên cả màn hình laptop chia đôi cửa sổ và máy tính bảng, cả ở chế độ Sáng (Light) và Tối (Dark).

3. TÀI LIỆU HƯỚNG DẪN CHẠY WEB:
- Tạo file `README.md` ngắn gọn hướng dẫn cách chạy trang web chỉ với 1–2 câu lệnh (hoặc tạo sẵn một file script `start_learning.bat` / `start_learning.ps1` trên Windows để mỗi lần muốn học tôi chỉ cần nhấp đúp chuột là mở trình duyệt vào học ngay).
- Chạy `npm run build` để xác nhận toàn bộ dự án biên dịch sạch 100% không có lỗi TypeScript hay cảnh báo nghiêm trọng.
```
