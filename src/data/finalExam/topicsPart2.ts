import { FinalExamTopic } from '../../types/finalExam';

export const finalExamTopicsPart2: FinalExamTopic[] = [
  // =========================================================================
  // CHỦ ĐỀ 4: ENSEMBLE LEARNING (HỌC KẾT HỢP)
  // =========================================================================
  {
    id: 'fe-ensemble',
    order: 4,
    shortTitle: 'Ensemble Learning',
    title: 'Ensemble Learning (Học Kết Hợp: Bagging, Random Forest & Voting)',
    englishTitle: 'Bootstrap, Out-of-Bag (OOB), Variance Reduction, Majority Voting & Diversity',
    badge: 'Dạng 4',
    accentColor: 'amber',
    relatedModuleIds: ['m03'],
    examWeightNote: 'Trọng tâm Ensemble Learning (thường nghe phát âm thành "unsample learning"): Bootstrap OOB, chứng minh E_COM = (1/M)E_AV, phân phối Nhị thức Majority Voting & so sánh Bagging vs Random Forest vs Boosting.',
    summary:
      'Tổng hợp đầy đủ kiến thức tự luận Ensemble Learning: lấy mẫu Bootstrap & Out-of-Bag (OOB), chứng minh toán học giảm phương sai trong Bagging (không tương quan & có tương quan ρ), cơ chế phá vỡ tương quan của Random Forest, bầu chọn đa số theo phân phối Nhị thức (Condorcet) và so sánh Bagging / Boosting / Stacking.',
    examTips: [
      String.raw`Khi $N$ nhỏ (vd $N=5, 6$), **tuyệt đối không thay ngay $0.368$** — phải tính chính xác $(1 - 1/N)^N$, sau đó mới nêu giới hạn tiệm cận $e^{-1} \approx 0.3679$ khi $N \to \infty$.`,
      String.raw`Khi chứng minh $E_{\text{COM}} = \frac{1}{M}E_{\text{AV}}$, nhớ viết rõ bước khai triển $\mathbb{E}\!\left[\left(\frac{1}{M}\sum \epsilon_m\right)^2\right] = \frac{1}{M^2}\sum \mathbb{E}[\epsilon_m^2] + \frac{1}{M^2}\sum_{m\neq l}\mathbb{E}[\epsilon_m \epsilon_l]$ rồi chỉ rõ giả thiết không tương quan làm triệt tiêu tổng chéo!`,
      String.raw`Trong bầu chọn đa số với $T$ lẻ bộ phân loại độc lập, cận dưới của tổng Nhị thức là $k = \frac{T+1}{2}$ (vd $T=5 \implies k=3,4,5$; $T=7 \implies k=4,5,6,7$).`,
    ],
    commonTraps: [
      String.raw`Nhầm hệ số $\frac{1}{M^2}$ thành $\frac{1}{M}$ khi tính $E_{\text{COM}}$ khiến $E_{\text{COM}} = E_{\text{AV}}$ (quên bình phương hệ số $\frac{1}{M}$ ngoài kỳ vọng).`,
      String.raw`Nghĩ rằng Bagging giúp giảm Bias: thực tế **Bagging giảm Variance** (phù hợp cây sâu bias thấp, variance cao), còn **Boosting giảm Bias** (phù hợp weak learners như decision stump).`,
      String.raw`Quên điều kiện $p > 0.5$ trong Định lý Condorcet: nếu mỗi bộ phân loại có $p < 0.5$, tăng số bộ $T$ sẽ kéo xác suất đúng của Ensemble tụt về **$0$**!`,
    ],
    theoryBlocks: [
      {
        id: 'fe-ens-t1',
        title: '1. Bản chất Ensemble Learning & Sức mạnh Bầu chọn Đa số (Phân phối Nhị thức)',
        intuition: String.raw`Hãy nhớ quyền trợ giúp **"Hỏi ý kiến khán giả trường quay"** trong *Ai Là Triệu Phú*! Một khán giả đơn lẻ có thể chỉ đoán đúng $60\%$ câu hỏi khó ($p = 0.6$). Nhưng nếu hỏi **100 khán giả độc lập** rồi lấy đáp án số đông, tỷ lệ đúng vọt lên gần **$98\%$**!
Tuy nhiên, phép màu này chỉ xảy ra nếu thỏa **2 điều kiện sống còn**:
1. Mỗi người phải **giỏi hơn tung đồng xu ngẫu nhiên** ($p > 0.5$) — nếu cả khán phòng toàn đoán sai ($p = 0.3$), hỏi càng đông lại càng chọn nhầm!
2. Mọi người phải **suy nghĩ độc lập / đa dạng (Diversity)** — nếu 100 người đều chép bài của đúng 1 người thì kết quả chẳng hơn gì 1 người!`,
        content: String.raw`### Công thức Bầu chọn Đa số (Majority Voting) theo Phân phối Nhị thức
Giả sử có **$T$ bộ phân loại nhị phân độc lập** (chọn $T$ lẻ như $3, 5, 7, 15$ để không bao giờ hòa phiếu), mỗi bộ có xác suất đoán đúng là $p$.
- Gọi $K$ là số bộ đoán đúng. Xác suất để **đúng $k$ bộ đoán đúng** (và $T - k$ bộ đoán sai) chính là công thức Nhị thức phổ thông:
  $$P(K = k) = \binom{T}{k} p^k (1 - p)^{T - k}$$
- Hệ thống **Ensemble đoán đúng** khi có **hơn một nửa** số bộ đồng ý đúng, tức $K \ge \dfrac{T + 1}{2}$ (vd $T=5$ cần ít nhất $3$ bộ; $T=7$ cần ít nhất $4$ bộ):
  $$P_{\text{ens}}(T, p) = \sum_{k = \frac{T+1}{2}}^{T} \binom{T}{k} p^k (1 - p)^{T - k}$$

### Định lý Condorcet (Xu hướng khi tăng số bộ $T \to \infty$)
- **Nếu $p > 0.5$:** Tăng $T$ làm $P_{\text{ens}} \to \mathbf{1}$ (tiến tới $100\%$ đúng!).
- **Nếu $p = 0.5$:** $P_{\text{ens}} = 0.5$ mãi mãi.
- **Nếu $p < 0.5$:** Tăng $T$ làm $P_{\text{ens}} \to \mathbf{0}$ (khuếch đại sai lầm!).`,
        miniExample: String.raw`Với $T = 3$ bộ phân loại độc lập, mỗi bộ chỉ đúng $p = 0.7$ ($70\%$):
- Để số đông thắng, cần có **2 bộ đúng** hoặc **cả 3 bộ đúng**:
  - Đúng 2 bộ: $\binom{3}{2}(0.7)^2(0.3)^1 = 3 \times 0.49 \times 0.3 = 0.441$
  - Đúng 3 bộ: $\binom{3}{3}(0.7)^3 = 0.343$
- Tổng xác suất đúng của Ensemble: $0.441 + 0.343 = \mathbf{0.784}$ ($78.4\%$, nhảy vọt $+8.4\%$ so với 1 mô hình!).`,
        formulas: [
          {
            label: 'Xác suất đúng của Majority Voting (Binomial)',
            latex: String.raw`P_{\text{ens}}(T, p) = \sum_{k = \frac{T+1}{2}}^{T} \binom{T}{k} p^k (1 - p)^{T - k}`,
            meaning: String.raw`Với $T$ lẻ bộ độc lập có độ chính xác $p$: chỉ tăng về $1$ khi $p > 0.5$!`,
          },
        ],
        examSummary: String.raw`Nhớ 2 trụ cột của Ensemble: **$p > 0.5$** và **Tính đa dạng (Diversity)**. Khi tính tổng Nhị thức với $T$ lẻ, luôn bắt đầu từ $k = \frac{T+1}{2}$ đến $T$.`,
      },
      {
        id: 'fe-ens-t2',
        title: '2. Bootstrap Sampling, Out-of-Bag (OOB) & Bagging giảm phương sai thế nào?',
        intuition: String.raw`Bạn chỉ có **1 tập dữ liệu duy nhất** gồm $N$ mẫu, làm sao huấn luyện ra $M$ cây quyết định *khác nhau* (có tính đa dạng)?
**Mẹo Bootstrap:** Bỏ $N$ lá phiếu vào thùng kín. Rút ngẫu nhiên 1 lá, **ghi lại rồi bỏ trả vào thùng**, lặp lại đúng $N$ lần! Vì bỏ trả lại nên có mẫu được rút 2–3 lần, còn khoảng **$36.8\%$ số mẫu chưa hề bị rút trúng lần nào**! Nhóm $36.8\%$ bị bỏ quên đó chính là tập **Out-of-Bag (OOB)** — bạn có thể dùng luôn nó làm "đề thi thử miễn phí" để chấm điểm cây đó mà không cần cắt bớt dữ liệu huấn luyện!

Còn tại sao **lấy trung bình $M$ mô hình (Bagging)** lại giảm lỗi? Hãy hình dung $5$ kỹ sư đo độc lập chiều dài 1 cây cầu: người đo dư $2\text{ cm}$, người đo thiếu $3\text{ cm}$… khi **lấy trung bình cộng**, sai số thừa/thiếu ngẫu nhiên tự triệt tiêu nhau làm sai số giảm đi gấp $M$ lần!`,
        content: String.raw`### Bước 1: Chứng minh xác suất Out-of-Bag (Hay ra ý b!)
Xét một mẫu $x_i$ cố định trong tập gốc có $N$ mẫu:
- Trong **1 lần rút**, xác suất rút trúng $x_i$ là $\frac{1}{N} \implies$ xác suất **không** rút trúng $x_i$ là $1 - \frac{1}{N}$.
- Vì rút **$N$ lần độc lập có hoàn lại**, xác suất $x_i$ **không xuất hiện lần nào** trong tập bootstrap $X_{B_m}$ là:
  $$P(x_i \notin X_{B_m}) = \left(1 - \frac{1}{N}\right)^N \xrightarrow{N \to \infty} e^{-1} \approx \mathbf{0.3679} \approx 36.8\%$$
- Suy ra mỗi tập bootstrap chứa trung bình **$1 - 36.8\% = 63.2\%$** mẫu riêng biệt.

### Bước 2: Chứng minh Bagging giảm sai số $M$ lần ($E_{\text{COM}} = \frac{1}{M}E_{\text{AV}}$)
Huấn luyện song song $M$ mô hình $y_1, \dots, y_M$ trên $M$ tập bootstrap, rồi lấy trung bình: $y_{\text{COM}}(x) = \frac{1}{M}\sum_{m=1}^M y_m(x)$.
Gọi $\epsilon_m = y_m(x) - h(x)$ là sai số của mô hình $m$ (giả sử sai số có trung bình $0$: $\mathbb{E}[\epsilon_m] = 0$):
- **Sai số bình phương trung bình của 1 mô hình đơn lẻ:** $E_{\text{AV}} = \dfrac{1}{M}\sum_{m=1}^M \mathbb{E}[\epsilon_m^2]$.
- **Sai số của hợp nhất (Committee):** Vì sai số trung bình là $\epsilon_{\text{COM}} = \frac{1}{M}\sum_{m=1}^M \epsilon_m$, bình phương lên (nhớ bình phương cả $\frac{1}{M}$ thành $\frac{1}{M^2}$!):
  $$E_{\text{COM}} = \mathbb{E}\!\left[\left(\frac{1}{M}\sum_{m=1}^M \epsilon_m\right)^2\right] = \frac{1}{M^2}\sum_{m=1}^M \mathbb{E}[\epsilon_m^2] + \frac{1}{M^2}\sum_{m \neq l} \mathbb{E}[\epsilon_m \epsilon_l]$$
  - **Trường hợp lý tưởng (không tương quan: $\mathbb{E}[\epsilon_m \epsilon_l] = 0$):** Tổng chéo bằng $0 \implies$:
    $$E_{\text{COM}} = \frac{1}{M^2}\sum_{m=1}^M \mathbb{E}[\epsilon_m^2] = \frac{1}{M}\left(\frac{1}{M}\sum_{m=1}^M \mathbb{E}[\epsilon_m^2]\right) = \mathbf{\frac{1}{M} E_{\text{AV}}}$$
  - **Trường hợp thực tế (có tương quan $\rho > 0$, cùng phương sai $\sigma^2$):**
    $$E_{\text{COM}} = \rho\sigma^2 + \frac{1 - \rho}{M}\sigma^2$$
    Khi $M \to \infty$, sai số chỉ giảm được tới sàn $\rho\sigma^2$ chứ không về $0$ được!`,
        miniExample: String.raw`Giả sử có $N = 5$ mẫu và $M = 4$ mô hình không tương quan có phương sai sai số lần lượt là $4, 6, 8, 10$:
- Xác suất OOB (không thay $0.368$ vì $N=5$ nhỏ!): $(1 - 1/5)^5 = 0.8^5 = \mathbf{0.32768}$.
- $E_{\text{AV}} = \frac{4+6+8+10}{4} = \mathbf{7.0} \implies E_{\text{COM}} = \frac{7.0}{4} = \mathbf{1.75}$ (giảm đúng 4 lần!).`,
        formulas: [
          {
            label: 'Xác suất OOB & Giảm phương sai Bagging',
            latex: String.raw`P(\text{OOB}) = \left(1 - \frac{1}{N}\right)^N \to e^{-1}, \qquad E_{\text{COM}} = \frac{1}{M}E_{\text{AV}} \;\;(\text{khi } \rho = 0)`,
            meaning: String.raw`Khi có tương quan cặp $\rho$: $E_{\text{COM}} = \rho\sigma^2 + \frac{1-\rho}{M}\sigma^2$.`,
          },
        ],
        examSummary: String.raw`Bagging huấn luyện **song song** trên các tập bootstrap để **giảm Variance**. Khi chứng minh $E_{\text{COM}} = \frac{1}{M}E_{\text{AV}}$, nhớ viết rõ bước bình phương thành $\frac{1}{M^2}$ và khử số hạng chéo $\mathbb{E}[\epsilon_m \epsilon_l] = 0$.`,
      },
      {
        id: 'fe-ens-t3',
        title: '3. Random Forest, Boosting & Stacking — Phân biệt 3 họ Ensemble lớn',
        intuition: String.raw`Nếu Bagging dùng 100 cây quyết định, tại sao vẫn có thể bị tương quan $\rho$ lớn? Vì nếu có 1 thuộc tính quá mạnh (vd "Tiền sử nợ xấu"), cả 100 cây đều chọn nó làm nút gốc giống hệt nhau! **Random Forest** giải quyết bằng cách "bịt mắt một phần" mỗi cây: tại mỗi ngã rẽ, chỉ cho cây chọn ngẫu nhiên $m \approx \sqrt{d}$ thuộc tính thay vì xem hết cả $d$ thuộc tính $\implies$ buộc các cây phải khám phá nhiều góc nhìn khác nhau $\implies$ giảm mạnh $\rho$!`,
        content: String.raw`### Bảng so sánh siêu dễ thuộc cho câu tự luận
| Tiêu chí | **Bagging / Random Forest** | **Boosting (AdaBoost / GBDT)** | **Stacking** |
| :--- | :--- | :--- | :--- |
| **Cách huấn luyện** | **Song song**, độc lập (Bootstrap) | **Tuần tự**, vòng sau sửa lỗi vòng trước | **Phân tầng**: Tầng 0 dự đoán $\to$ Tầng 1 (Meta-model) học cách gộp |
| **Mô hình cơ sở** | Cây sâu, phức tạp (Bias thấp, **Variance cao**) | Mô hình yếu đơn giản (**Bias cao**, Variance thấp, vd Stump) | Các mô hình **khác họ** (SVM + Tree + LR…) |
| **Mục tiêu chính** | **Giảm Variance** (chống Overfitting, bền với nhiễu) | **Giảm Bias** (tăng sức biểu diễn, dễ nhạy nhiễu) | Kết hợp điểm mạnh của nhiều họ mô hình |
| **Cách tổng hợp** | Trung bình đều / Bầu chọn đa số | Tổng có trọng số $\alpha_m$ theo độ chính xác | Meta-learner học trọng số tối ưu |

*(Ghi chú thêm: Trong Deep Learning — Slide Ch04 tr. 30–34, kỹ thuật **Dropout** tắt ngẫu nhiên nơ-ron mỗi bước chính là phiên bản xấp xỉ siêu gọn của Bagging!)*`,
        examSummary: String.raw`Câu chốt dễ nhớ: **Bagging/RF = Song song + Cây sâu $\to$ Giảm Variance** (RF thêm chọn ngẫu nhiên $\sqrt{d}$ đặc trưng để giảm $\rho$); **Boosting = Tuần tự + Weak Learner $\to$ Giảm Bias**; **Stacking = Nhiều mô hình khác họ + Meta-learner**.`,
      },
    ],
    theoryQA: [
      {
        id: 'fe-ens-qa1',
        tag: 'Hay ra ý a)',
        question: String.raw`Trình bày khái niệm **Ensemble Learning** và nêu **2 điều kiện bắt buộc** để tổ hợp mô hình (committee) đạt độ chính xác cao hơn từng mô hình đơn lẻ.`,
        modelAnswer: String.raw`- **Ensemble Learning:** Là phương pháp huấn luyện nhiều mô hình cơ sở (base learners) và kết hợp dự đoán của chúng (bầu chọn đa số, trung bình, hoặc tổng có trọng số) để tạo ra mô hình tổng hợp mạnh và ổn định hơn.
- **Hai điều kiện bắt buộc:**
  1. **Độ chính xác cơ sở tốt hơn ngẫu nhiên ($p > 0.5$ với phân lớp nhị phân):** Theo Định lý Condorcet, nếu $p < 0.5$ thì bầu chọn đa số sẽ khuếch đại sai lầm làm độ chính xác tiến về $0$.
  2. **Tính đa dạng (Diversity / Sai số ít tương quan):** Nếu mọi mô hình giống hệt nhau và sai trên cùng những điểm như nhau thì tổ hợp không cải thiện gì so với 1 mô hình đơn lẻ.`,
      },
      {
        id: 'fe-ens-qa2',
        tag: 'So sánh',
        question: String.raw`So sánh chi tiết **Bagging** và **Boosting** theo 4 tiêu chí: quy trình huấn luyện, loại mô hình cơ sở (base learner), cách tổng hợp dự đoán và tác động lên **Bias–Variance**.`,
        modelAnswer: String.raw`- **Quy trình huấn luyện:** Bagging huấn luyện **song song, độc lập** trên các tập bootstrap; Boosting huấn luyện **tuần tự**, vòng sau tăng trọng số sửa lỗi các mẫu bị sai ở vòng trước.
- **Loại Base Learner:** Bagging dùng mô hình **mạnh, sâu** (Bias thấp, Variance cao — vd cây quyết định chưa cắt tỉa); Boosting dùng **Weak Learner** đơn giản (Bias cao, Variance thấp — vd Decision Stump 1 tầng).
- **Cách tổng hợp:** Bagging lấy trọng số **bằng nhau** (trung bình cộng / bầu chọn đa số); Boosting dùng **tổng có trọng số $\alpha_m$** phụ thuộc độ chính xác từng vòng.
- **Bias–Variance:** Bagging chủ yếu **giảm Variance** (chống overfit, bền với nhiễu); Boosting chủ yếu **giảm Bias** (tăng sức biểu diễn phi tuyến, nhưng nhạy cảm với nhiễu nhãn).`,
      },
      {
        id: 'fe-ens-qa3',
        tag: 'Chứng minh',
        question: String.raw`Trình bày quy trình **Bootstrap Sampling** và chứng minh tỷ lệ mẫu rơi vào tập **Out-of-Bag (OOB)** tiệm cận $e^{-1} \approx 36.8\%$ khi $N \to \infty$. Tập OOB dùng để làm gì?`,
        modelAnswer: String.raw`- **Bootstrap Sampling:** Từ tập gốc $N$ mẫu, rút ngẫu nhiên **có hoàn lại** đúng $N$ lần để tạo mỗi tập bootstrap $X_{B_m}$ (cùng kích thước $N$).
- **Chứng minh xác suất OOB:** Xét một mẫu $x_i$ cố định. Trong 1 lần rút, xác suất không chọn trúng $x_i$ là $1 - \frac{1}{N}$. Vì $N$ lần rút độc lập nhau:
  $$P(x_i \notin X_{B_m}) = \left(1 - \frac{1}{N}\right)^N \xrightarrow{N\to\infty} e^{-1} \approx 0.3679 \approx 36.8\%$$
- **Ứng dụng thực tế:** Khoảng $36.8\%$ mẫu OOB chưa hề tham gia huấn luyện mô hình $m$ được dùng trực tiếp để ước lượng lỗi tổng quát hóa (**OOB Error**) mà không cần cắt riêng tập Validation.`,
      },
      {
        id: 'fe-ens-qa4',
        tag: 'Hay ra ý b)',
        question: String.raw`**Random Forest** khác gì so với **Bagging trên Decision Tree** thông thường? Giải thích cơ chế toán học dựa trên công thức $E_{\text{COM}} = \rho\sigma^2 + \frac{1-\rho}{M}\sigma^2$.`,
        modelAnswer: String.raw`- Trong Bagging thông thường, mỗi nút tách xét toàn bộ $d$ đặc trưng; nếu có vài đặc trưng quá mạnh, hầu hết các cây sẽ tách giống nhau $\implies$ sai số giữa các cây có **tương quan $\rho$ lớn**.
- Theo công thức $E_{\text{COM}} = \rho\sigma^2 + \frac{1-\rho}{M}\sigma^2$, khi $M \to \infty$ sai số bị chặn dưới bởi $\rho\sigma^2$ không thể giảm thêm.
- **Random Forest** bổ sung **Feature Subsampling**: tại mỗi nút tách chỉ xét ngẫu nhiên $m \approx \sqrt{d}$ đặc trưng (phân lớp) hoặc $d/3$ (hồi quy). Điều này phá vỡ sự giống nhau giữa các cây, **giảm mạnh hệ số tương quan $\rho$**, hạ thấp sàn $\rho\sigma^2$ và giảm mạnh phương sai tổng thể!`,
      },
      {
        id: 'fe-ens-qa5',
        tag: 'Hay ra ý b)',
        question: String.raw`So sánh **Stacking** với Bagging và Boosting. Trong Deep Learning, kỹ thuật nào được xem là xấp xỉ hiệu quả của Bagging (Slide Ch04)?`,
        modelAnswer: String.raw`- **Stacking** kết hợp các mô hình **khác họ** (heterogeneous, vd SVM + Random Forest + Logistic Regression) ở tầng 0, rồi huấn luyện một **Meta-learner** ở tầng 1 học cách gộp tối ưu đầu ra của chúng (dùng dự đoán out-of-fold để tránh overfit), thay vì chỉ lấy trung bình hay lặp cùng 1 loại mô hình.
- Trong Deep Learning (Slide *Ch04-Regularization* tr. 30–34), **Dropout** chính là xấp xỉ Bagging chi phí thấp cho một số mũ các mạng con chia sẻ trọng số.`,
      },
    ],
    subTypes: [
      {
        id: 'fe-ens-st0',
        code: 'Dạng 4.0',
        title: 'Chuẩn đề thi kết hợp: Ý a, b Lý thuyết Ensemble & OOB → Ý c, d Tính E_COM & Nhị thức',
        description:
          'Dạng chuẩn 4 ý: a, b hỏi lý thuyết Ensemble / Bagging vs Boosting / chứng minh OOB; c, d tính giảm phương sai E_COM và bầu chọn đa số Nhị thức.',
        methodSteps: [
          String.raw`Ý a), b): Nêu đủ 2 điều kiện ($p>0.5$ & Diversity), so sánh Bagging vs Boosting và viết chứng minh $(1 - 1/N)^N \to e^{-1}$.`,
          String.raw`Ý c), d): Tính $E_{\text{AV}}$, $E_{\text{COM}} = \frac{1}{M}E_{\text{AV}}$ và tổng xác suất Nhị thức cho $k \ge \frac{T+1}{2}$.`,
        ],
        exercises: [
          {
            id: 'fe-ens-ex4',
            code: 'ENS-04',
            title: 'Đề chuẩn 4 ý (a, b Lý thuyết Ensemble & OOB → c, d Tính E_COM & Majority Voting)',
            difficulty: 'medium',
            estimatedMinutes: 15,
            tags: ['Ý a,b Lý thuyết', 'Bagging vs Boosting', 'OOB Proof', 'Binomial Voting'],
            statement: String.raw`Xét các phương pháp **Học kết hợp (Ensemble Learning)** trong bài toán hồi quy và phân lớp nhị phân.
Trong các ý tính toán c) và d):
- Cho hệ thống Bagging hồi quy gồm $M = 4$ mô hình có sai số trung bình $0$, không tương quan, với $\mathbb{E}[\epsilon_1^2] = 5,\; \mathbb{E}[\epsilon_2^2] = 7,\; \mathbb{E}[\epsilon_3^2] = 11,\; \mathbb{E}[\epsilon_4^2] = 9$.
- Cho hệ thống phân lớp bầu chọn đa số gồm $T = 3$ bộ phân loại độc lập, mỗi bộ có xác suất dự đoán đúng $p = 0.8$.`,
            parts: [
              {
                id: 'fe-ens-ex4-a',
                label: 'a)',
                kind: 'theory',
                prompt: String.raw`Trình bày khái niệm **Ensemble Learning** cùng 2 điều kiện cốt lõi để hệ thống hiệu quả hơn mô hình đơn lẻ. Phân biệt **Bagging** và **Boosting** theo cách huấn luyện, base learner và mục tiêu Bias–Variance.`,
                checkType: 'self_check',
                hint: String.raw`Hai trụ cột: $p > 0.5$ và tính đa dạng (Diversity); Bagging song song giảm Variance vs Boosting tuần tự giảm Bias.`,
                solution: String.raw`1. **Ensemble Learning** kết hợp dự đoán của nhiều mô hình cơ sở nhằm tăng độ chính xác và độ ổn định. Hai điều kiện cốt lõi: (i) mỗi mô hình cơ sở phải tốt hơn đoán ngẫu nhiên ($p > 0.5$); (ii) các mô hình phải có **tính đa dạng (diversity)** (lỗi ít tương quan).
2. **So sánh Bagging vs Boosting:**
   - *Huấn luyện:* Bagging huấn luyện **song song** trên các tập bootstrap; Boosting huấn luyện **tuần tự**, vòng sau tập trung sửa mẫu sai vòng trước.
   - *Base learner:* Bagging dùng mô hình phức tạp, variance cao (cây sâu); Boosting dùng mô hình yếu, bias cao (decision stump).
   - *Bias–Variance:* Bagging giảm **Variance** (chống overfit); Boosting giảm **Bias** (tăng sức biểu diễn).`,
              },
              {
                id: 'fe-ens-ex4-b',
                label: 'b)',
                kind: 'proof',
                prompt: String.raw`Trình bày quy trình **Bootstrap Sampling**, chứng minh xác suất một mẫu rơi vào tập **Out-of-Bag (OOB)** tiệm cận $e^{-1} \approx 36.8\%$ khi $N \to \infty$, và nêu công dụng thực tế của OOB.`,
                checkType: 'self_check',
                hint: String.raw`Xác suất không được chọn trong 1 lần rút là $1 - \frac{1}{N}$, lấy lũy thừa $N$ lần rút độc lập.`,
                solution: String.raw`- **Quy trình Bootstrap:** Từ tập dữ liệu gốc $N$ phần tử, lấy mẫu ngẫu nhiên **có hoàn lại** đúng $N$ lần để tạo một tập huấn luyện $X_{B_m}$ kích thước $N$.
- **Chứng minh xác suất OOB:** Với mẫu $x_i$ cố định, xác suất không rút trúng $x_i$ trong 1 lần rút là $1 - \frac{1}{N}$. Do $N$ lần rút độc lập:
  $$P(x_i \notin X_{B_m}) = \left(1 - \frac{1}{N}\right)^N \xrightarrow{N \to \infty} e^{-1} \approx \mathbf{0.3679} \approx 36.8\%$$
- **Công dụng:** Khoảng $36.8\%$ mẫu OOB của mỗi cây đóng vai trò tập kiểm định tự nhiên để ước lượng lỗi tổng quát hóa (**OOB Error**) mà không cần cắt giảm dữ liệu huấn luyện để lập tập Validation riêng.`,
              },
              {
                id: 'fe-ens-ex4-c',
                label: 'c)',
                kind: 'calculation',
                prompt: String.raw`Tính sai số trung bình $E_{\text{AV}}$ và sai số hợp nhất $E_{\text{COM}}$ cho hệ thống Bagging $M = 4$ mô hình hồi quy ở đề bài.`,
                checkType: 'number',
                expectedValue: 2.0,
                tolerance: 0.01,
                unitOrFormatHint: 'Nhập sai số hợp nhất E_COM (số nguyên)',
                hint: String.raw`$E_{\text{AV}} = \frac{1}{4}(5+7+11+9)$ và $E_{\text{COM}} = \frac{1}{M}E_{\text{AV}}$.`,
                solution: String.raw`- **Sai số trung bình từng mô hình đơn lẻ:**
  $$E_{\text{AV}} = \frac{5 + 7 + 11 + 9}{4} = \frac{32}{4} = \mathbf{8.0}$$
- **Sai số hợp nhất (vì sai số trung bình $0$ và không tương quan):**
  $$E_{\text{COM}} = \frac{1}{M}E_{\text{AV}} = \frac{8.0}{4} = \mathbf{2.0}$$
*(Sai số giảm đúng 4 lần so với mô hình đơn lẻ!)*`,
              },
              {
                id: 'fe-ens-ex4-d',
                label: 'd)',
                kind: 'calculation',
                prompt: String.raw`Với hệ thống bầu chọn đa số gồm $T = 3$ bộ phân loại độc lập ($p = 0.8$), tính xác suất dự đoán đúng $P_{\text{ens}}(3, 0.8)$ và độ cải thiện so với 1 bộ đơn lẻ.`,
                checkType: 'number',
                expectedValue: 0.896,
                tolerance: 0.004,
                unitOrFormatHint: 'Nhập xác suất P_ens(3, 0.8) (vd: 0.896)',
                hint: String.raw`Với $T = 3$, đa số là $k = 2$ hoặc $k = 3$: $\binom{3}{2}(0.8)^2(0.2) + \binom{3}{3}(0.8)^3$.`,
                solution: String.raw`Hệ thống đúng khi có ít nhất $2$ trên $3$ bộ đoán đúng ($K \in \{2, 3\}$):
$$\begin{aligned}
P_{\text{ens}}(3, 0.8) &= \binom{3}{2}(0.8)^2(0.2)^1 + \binom{3}{3}(0.8)^3 \\
&= 3(0.64)(0.2) + 0.512 = 0.384 + 0.512 = \mathbf{0.896} \quad (89.6\%)
\end{aligned}$$
So với 1 bộ đơn lẻ ($80.0\%$), độ chính xác tăng thêm **$+9.6\%$** (giảm tỷ lệ lỗi từ $20\%$ xuống $10.4\%$, tức giảm gần một nửa!).`,
              },
            ],
          },
        ],
      },
      {
        id: 'fe-ens-st1',
        code: 'Dạng 4.1',
        title: 'Bootstrap Sampling, Xác suất OOB & Dự đoán Hợp nhất Bagging',
        description:
          'Tính xác suất OOB hữu hạn & tiệm cận, xác suất mẫu vắng mặt qua nhiều tập bootstrap, tính dự đoán Bagging và trình bày quy trình đánh giá OOB Error.',
        methodSteps: [
          String.raw`Áp dụng chính xác $P(\text{OOB}) = (1 - 1/N)^N$; không thay $e^{-1}$ cho $N$ nhỏ.`,
          String.raw`Dùng quy tắc phần bù $1 - P(\text{OOB})$ và lũy thừa độc lập $[P(\text{OOB})]^M$ cho $M$ tập bootstrap.`,
          String.raw`Tính trung bình cộng $y_{\text{COM}}(x^*) = \frac{1}{M}\sum y_m(x^*)$ cho hồi quy.`,
        ],
        exercises: [
          {
            id: 'fe-ens-ex1',
            code: 'ENS-01',
            title: 'Bootstrap Sampling, Xác suất Out-of-Bag & Ước lượng OOB Error',
            difficulty: 'medium',
            estimatedMinutes: 14,
            tags: ['Bootstrap', 'OOB', 'Bagging'],
            statement: String.raw`Cho tập dữ liệu huấn luyện gốc gồm $N = 6$ mẫu $X = \{x_1, x_2, x_3, x_4, x_5, x_6\}$. Thực hiện Bagging bằng cách sinh độc lập $M = 4$ tập bootstrap (mỗi tập rút có hoàn lại $6$ mẫu) và huấn luyện 4 mô hình hồi quy $y_1, y_2, y_3, y_4$.`,
            parts: [
              {
                id: 'fe-ens-ex1-a',
                label: 'a)',
                prompt: String.raw`Tính xác suất chính xác để một mẫu $x_i$ bất kỳ **không xuất hiện** trong một tập bootstrap cho trước (xác suất OOB với $N=6$), và chứng minh giới hạn khi $N \to \infty$.`,
                checkType: 'number',
                expectedValue: 0.3349,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập xác suất OOB với N=6 (vd: 0.3349)',
                hint: String.raw`Tính $\left(1 - \frac{1}{6}\right)^6 = \left(\frac{5}{6}\right)^6$.`,
                solution: String.raw`1. **Với $N = 6$:**
- Trong 1 lần rút ngẫu nhiên từ 6 mẫu, xác suất **không** rút trúng $x_i$ là $1 - \frac{1}{6} = \frac{5}{6}$.
- Vì 6 lần rút có hoàn lại độc lập nhau:
$$P(x_i \notin X_{B_m}) = \left(1 - \frac{1}{6}\right)^6 = \left(\frac{5}{6}\right)^6 = \frac{15625}{46656} \approx \mathbf{0.3349} \quad (33.49\%)$$

2. **Giới hạn khi $N \to \infty$:**
$$\lim_{N \to \infty} \left(1 - \frac{1}{N}\right)^N = e^{-1} \approx \mathbf{0.3679} \quad (36.79\%)$$`,
              },
              {
                id: 'fe-ens-ex1-b',
                label: 'b)',
                prompt: String.raw`Tính (i) xác suất để $x_i$ xuất hiện **ít nhất 1 lần** trong một tập bootstrap, và (ii) xác suất để $x_i$ bị bỏ sót trong **cả 4 tập** bootstrap.`,
                checkType: 'number',
                expectedValue: 0.0126,
                tolerance: 0.002,
                unitOrFormatHint: 'Nhập xác suất bị bỏ sót trong cả 4 tập bootstrap (vd: 0.0126)',
                hint: String.raw`(i) $1 - (5/6)^6$; (ii) Vì 4 tập sinh độc lập nên lũy thừa bậc 4 của kết quả câu a).`,
                solution: String.raw`1. **Xác suất $x_i$ xuất hiện ít nhất 1 lần trong 1 tập bootstrap:**
$$P(x_i \in X_{B_m}) = 1 - P(x_i \notin X_{B_m}) = 1 - 0.33490 = \mathbf{0.6651} \quad (66.51\%)$$

2. **Xác suất $x_i$ không xuất hiện trong cả $M = 4$ tập bootstrap độc lập:**
$$P\big(x_i \notin X_{B_1} \cap \dots \cap X_{B_4}\big) = \big(0.334898\big)^4 \approx \mathbf{0.0126} \quad (1.26\%)$$`,
              },
              {
                id: 'fe-ens-ex1-c',
                label: 'c)',
                prompt: String.raw`Trên một mẫu kiểm tra mới $x^*$, 4 mô hình dự đoán lần lượt là $y_1(x^*) = 12.4,\; y_2(x^*) = 10.8,\; y_3(x^*) = 11.6,\; y_4(x^*) = 13.2$. Tính dự đoán hợp nhất (Committee Prediction) $y_{\text{COM}}(x^*)$ của Bagging.`,
                checkType: 'number',
                expectedValue: 12.0,
                tolerance: 0.01,
                unitOrFormatHint: 'Nhập dự đoán hợp nhất y_COM(x*) (vd: 12)',
                hint: String.raw`Lấy trung bình cộng 4 giá trị dự đoán.`,
                solution: String.raw`Dự đoán hợp nhất Bagging cho bài toán hồi quy là trung bình cộng đầu ra của $M = 4$ mô hình:
$$y_{\text{COM}}(x^*) = \frac{1}{4}\big(12.4 + 10.8 + 11.6 + 13.2\big) = \frac{48.0}{4} = \mathbf{12.0}$$`,
              },
              {
                id: 'fe-ens-ex1-d',
                label: 'd)',
                prompt: String.raw`Trình bày quy trình tính **Out-of-Bag Error (OOB Error)** cho hệ thống Bagging và giải thích vì sao kỹ thuật này hữu ích khi tập dữ liệu có kích thước nhỏ.`,
                checkType: 'self_check',
                hint: String.raw`Với từng mẫu $x_i$, chỉ dùng tập con các mô hình $m$ mà $x_i$ **không** nằm trong $X_{B_m}$ để dự đoán $\hat{y}_{\text{OOB}}(x_i)$.`,
                solution: String.raw`**Quy trình tính Out-of-Bag Error:**
1. Với mỗi mẫu $x_i$ ($i = 1, \dots, N$), xác định tập hợp các mô hình $O_i = \{m : x_i \notin X_{B_m}\}$ (trung bình chiếm khoảng $36.8\%$ tổng số mô hình $M$).
2. Dùng **duy nhất** các mô hình trong $O_i$ để tổng hợp dự đoán $\hat{y}_{\text{OOB}}(x_i)$ cho $x_i$ (trung bình cộng nếu hồi quy, bầu chọn đa số nếu phân lớp).
3. Tính sai số trung bình trên toàn bộ $N$ mẫu:
   $$\text{OOB Error} = \frac{1}{N}\sum_{i=1}^N \mathcal{L}\big(y_i,\; \hat{y}_{\text{OOB}}(x_i)\big)$$

**Lợi ích khi dữ liệu nhỏ:**
- Không cần cắt bớt 20%–30% dữ liệu quý giá để lập tập Validation riêng — toàn bộ $100\%$ dữ liệu được tận dụng cho huấn luyện.
- Kết quả OOB Error là ước lượng **không thiên lệch** của lỗi tổng quát hóa, gần tương đương với $K$-fold Cross-Validation nhưng chỉ cần huấn luyện đúng 1 lần duy nhất!`,
              },
            ],
          },
        ],
      },
      {
        id: 'fe-ens-st2',
        code: 'Dạng 4.2',
        title: 'Chứng minh Giảm Phương Sai (E_COM) & Random Forest vs Boosting',
        description:
          'Tính E_AV, chứng minh và tính E_COM trong cả hai trường hợp không tương quan và có tương quan ρ, từ đó giải thích bản chất của Random Forest.',
        methodSteps: [
          String.raw`Tính $E_{\text{AV}} = \frac{1}{M}\sum \mathbb{E}[\epsilon_m^2]$.`,
          String.raw`Khai triển $E_{\text{COM}} = \frac{1}{M^2}\sum \mathbb{E}[\epsilon_m^2] + \frac{1}{M^2}\sum_{m\neq l}\mathbb{E}[\epsilon_m\epsilon_l]$ để suy ra $\frac{1}{M}E_{\text{AV}}$ (khi $\rho=0$) hoặc $\rho\sigma^2 + \frac{1-\rho}{M}\sigma^2$.`,
          String.raw`Liên hệ trực tiếp tham số tương quan $\rho$ với cơ chế Feature Subsampling của Random Forest.`,
        ],
        exercises: [
          {
            id: 'fe-ens-ex2',
            code: 'ENS-02',
            title: 'Chứng minh Giảm Sai Số trong Bagging (Độc lập vs Tương quan ρ) & Random Forest',
            difficulty: 'medium',
            estimatedMinutes: 16,
            tags: ['Variance Reduction', 'Correlation', 'Random Forest', 'Bias-Variance'],
            statement: String.raw`Xét hệ thống Bagging gồm $M = 5$ mô hình hồi quy có sai số trung bình bằng $0$ ($\mathbb{E}[\epsilon_m] = 0$) và phương sai sai số từng mô hình lần lượt là:
$$\mathbb{E}[\epsilon_1^2] = 6,\quad \mathbb{E}[\epsilon_2^2] = 8,\quad \mathbb{E}[\epsilon_3^2] = 4,\quad \mathbb{E}[\epsilon_4^2] = 10,\quad \mathbb{E}[\epsilon_5^2] = 7$$`,
            parts: [
              {
                id: 'fe-ens-ex2-a',
                label: 'a)',
                prompt: String.raw`Tính sai số bình phương trung bình của các mô hình đơn lẻ $E_{\text{AV}}$.`,
                checkType: 'number',
                expectedValue: 7.0,
                tolerance: 0.01,
                unitOrFormatHint: 'Nhập giá trị E_AV (vd: 7)',
                hint: String.raw`$E_{\text{AV}} = \frac{1}{5}(6 + 8 + 4 + 10 + 7)$.`,
                solution: String.raw`$$E_{\text{AV}} = \frac{1}{5}\sum_{m=1}^5 \mathbb{E}[\epsilon_m^2] = \frac{6 + 8 + 4 + 10 + 7}{5} = \frac{35}{5} = \mathbf{7.0}$$`,
              },
              {
                id: 'fe-ens-ex2-b',
                label: 'b)',
                prompt: String.raw`Chứng minh công thức $E_{\text{COM}} = \frac{1}{M}E_{\text{AV}}$ khi các sai số không tương quan ($\mathbb{E}[\epsilon_m \epsilon_l] = 0$ với $m \neq l$), rồi tính giá trị $E_{\text{COM}}$.`,
                checkType: 'number',
                expectedValue: 1.4,
                tolerance: 0.01,
                unitOrFormatHint: 'Nhập giá trị E_COM không tương quan (vd: 1.4)',
                hint: String.raw`Khai triển bình phương của $\epsilon_{\text{COM}} = \frac{1}{M}\sum_{m=1}^M \epsilon_m$.`,
                solution: String.raw`**1. Chứng minh:**
Sai số hợp nhất là $\epsilon_{\text{COM}} = y_{\text{COM}}(x) - h(x) = \frac{1}{M}\sum_{m=1}^M \epsilon_m$. Do đó:
$$\begin{aligned}
E_{\text{COM}} = \mathbb{E}[\epsilon_{\text{COM}}^2] &= \mathbb{E}\!\left[\frac{1}{M^2}\left(\sum_{m=1}^M \epsilon_m\right)^2\right] \\
&= \frac{1}{M^2}\sum_{m=1}^M \mathbb{E}[\epsilon_m^2] + \frac{1}{M^2}\sum_{m \neq l} \underbrace{\mathbb{E}[\epsilon_m \epsilon_l]}_{=\,0} \\
&= \frac{1}{M}\left(\frac{1}{M}\sum_{m=1}^M \mathbb{E}[\epsilon_m^2]\right) = \frac{1}{M}E_{\text{AV}}
\end{aligned}$$

**2. Thay số ($M = 5, E_{\text{AV}} = 7.0$):**
$$E_{\text{COM}} = \frac{7.0}{5} = \mathbf{1.40}$$`,
              },
              {
                id: 'fe-ens-ex2-c',
                label: 'c)',
                prompt: String.raw`Trong thực tế, giả sử 5 mô hình đều có cùng phương sai $\sigma^2 = 7.0$ nhưng vì học từ cùng nguồn dữ liệu nên sai số có tương quan cặp dương $\rho = 0.4$ (tức $\mathbb{E}[\epsilon_m \epsilon_l] = \rho\sigma^2$ với mọi $m \neq l$). Tính $E_{\text{COM}}$ thực tế và nhận xét giới hạn khi $M \to \infty$.`,
                checkType: 'number',
                expectedValue: 3.64,
                tolerance: 0.01,
                unitOrFormatHint: 'Nhập giá trị E_COM khi có tương quan rho = 0.4 (vd: 3.64)',
                hint: String.raw`Dùng $E_{\text{COM}} = \rho\sigma^2 + \frac{1-\rho}{M}\sigma^2$ (có $M(M-1)$ cặp $m \neq l$).`,
                solution: String.raw`Có $M$ số hạng bình phương và $M(M-1)$ số hạng chéo $m \neq l$:
$$\begin{aligned}
E_{\text{COM}} &= \frac{1}{M^2}\Big[M\sigma^2 + M(M-1)\rho\sigma^2\Big] \\
&= \frac{\sigma^2}{M} + \frac{M - 1}{M}\rho\sigma^2 = \rho\sigma^2 + \frac{1 - \rho}{M}\sigma^2
\end{aligned}$$

Thay $M = 5,\; \sigma^2 = 7.0,\; \rho = 0.4$:
$$E_{\text{COM}} = 0.4(7.0) + \frac{1 - 0.4}{5}(7.0) = 2.80 + 0.84 = \mathbf{3.64}$$

**Nhận xét khi $M \to \infty$:** Thành phần $\frac{1-\rho}{M}\sigma^2 \to 0$, nhưng $E_{\text{COM}} \to \rho\sigma^2 = 2.80 > 0$. Tức là tương quan $\rho$ tạo ra **sàn chặn dưới** khiến việc thêm hàng nghìn cây giống nhau cũng không giảm thêm phương sai!`,
              },
              {
                id: 'fe-ens-ex2-d',
                label: 'd)',
                prompt: String.raw`Từ công thức ở câu c), giải thích vì sao **Random Forest** bổ sung kỹ thuật chọn ngẫu nhiên $m \approx \sqrt{d}$ đặc trưng tại mỗi nút tách lại cải thiện mạnh so với Bagging thuần túy, và so sánh cơ chế Bias–Variance của Bagging với Boosting.`,
                checkType: 'self_check',
                hint: String.raw`Liên hệ việc có 1 đặc trưng quá mạnh làm mọi cây Bagging tách gốc giống nhau ($\rho$ cao), so với Random Forest buộc các cây phải dùng các đặc trưng khác nhau.`,
                solution: String.raw`**1. Tại sao Random Forest vượt trội Bagging thuần túy?**
- Trong Bagging thuần túy trên cây quyết định, nếu dữ liệu có 1–2 đặc trưng quá mạnh, gần như mọi cây bootstrap đều chọn tách gốc bằng cùng đặc trưng đó $\implies$ cấu trúc các cây tương tự nhau $\implies$ hệ số tương quan $\rho$ lớn, chặn dưới $\rho\sigma^2$ cao.
- **Random Forest** thêm **Feature Subsampling** (chỉ xét ngẫu nhiên $m \approx \sqrt{d}$ đặc trưng cho phân lớp, hoặc $d/3$ cho hồi quy tại mỗi nút tách) giúp buộc các cây đa dạng hơn, **giảm mạnh $\rho$**, từ đó hạ thấp sàn $\rho\sigma^2$ của $E_{\text{COM}}$!

**2. So sánh Bias–Variance của Bagging vs Boosting:**
- **Bagging / Random Forest:** Huấn luyện **song song** các mô hình phức tạp (cây sâu có Bias thấp, Variance cao) rồi lấy trung bình $\implies$ mục tiêu chính là **giảm Variance**, ít làm thay đổi Bias.
- **Boosting (AdaBoost):** Huấn luyện **tuần tự** các mô hình yếu (stump có Bias cao, Variance thấp), vòng sau tập trung sửa lỗi mẫu sai vòng trước $\implies$ mục tiêu chính là **giảm Bias** (tăng sức biểu diễn từ yếu thành mạnh).`,
              },
            ],
          },
        ],
      },
      {
        id: 'fe-ens-st3',
        code: 'Dạng 4.3',
        title: 'Bầu chọn Đa số (Majority Voting) theo Phân phối Nhị thức',
        description:
          'Tính xác suất phân lớp đúng của hệ thống Ensemble theo Binomial(T, p), phân tích ngưỡng p > 0.5 vs p < 0.5 và điều kiện tạo tính đa dạng.',
        methodSteps: [
          String.raw`Xác định ngưỡng đa số $m = \frac{T+1}{2}$ với $T$ lẻ.`,
          String.raw`Tính từng số hạng $\binom{T}{k} p^k (1-p)^{T-k}$ từ $k = m$ đến $T$ rồi cộng lại.`,
          String.raw`Nhận xét xu hướng tiệm cận $T \to \infty$ theo dấu của $(p - 0.5)$ và nêu vai trò của Diversity.`,
        ],
        exercises: [
          {
            id: 'fe-ens-ex3',
            code: 'ENS-03',
            title: 'Xác suất Đúng của Bầu chọn Đa số & Định lý Condorcet',
            difficulty: 'medium',
            estimatedMinutes: 14,
            tags: ['Majority Voting', 'Binomial', 'Condorcet', 'Diversity'],
            statement: String.raw`Xét hệ thống Ensemble phân lớp nhị phân hoạt động theo quy tắc **bầu chọn đa số (Majority Voting)** gồm $T$ bộ phân loại cơ sở hoạt động độc lập nhau, mỗi bộ có cùng xác suất phân lớp đúng là $p$.`,
            parts: [
              {
                id: 'fe-ens-ex3-a',
                label: 'a)',
                prompt: String.raw`Với $T = 5$ và $p = 0.7$, viết công thức theo phân phối Nhị thức và tính xác suất hệ thống Ensemble phân lớp đúng $P_{\text{ens}}(5, 0.7)$.`,
                checkType: 'number',
                expectedValue: 0.8369,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập xác suất P_ens(5, 0.7) (vd: 0.8369)',
                hint: String.raw`Đa số trong $T=5$ là $k \in \{3, 4, 5\}$: $\sum_{k=3}^5 \binom{5}{k}(0.7)^k(0.3)^{5-k}$.`,
                solution: String.raw`Gọi $K \sim \text{Binomial}(5, 0.7)$ là số bộ phân loại dự đoán đúng. Hệ thống đúng khi $K \ge 3$:
$$\begin{aligned}
P(K = 3) &= \binom{5}{3}(0.7)^3(0.3)^2 = 10 \times 0.343 \times 0.09 = 0.30870 \\
P(K = 4) &= \binom{5}{4}(0.7)^4(0.3)^1 = 5 \times 0.2401 \times 0.3 = 0.36015 \\
P(K = 5) &= \binom{5}{5}(0.7)^5(0.3)^0 = 1 \times 0.16807 = 0.16807
\end{aligned}$$
$$P_{\text{ens}}(5, 0.7) = 0.30870 + 0.36015 + 0.16807 = \mathbf{0.83692} \quad (83.69\%)$$`,
              },
              {
                id: 'fe-ens-ex3-b',
                label: 'b)',
                prompt: String.raw`Nếu tăng số bộ phân loại lên $T = 7$ (vẫn giữ $p = 0.7$), tính $P_{\text{ens}}(7, 0.7)$ và nhận xét độ cải thiện so với $T = 1$ và $T = 5$.`,
                checkType: 'number',
                expectedValue: 0.8740,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập xác suất P_ens(7, 0.7) (vd: 0.8740)',
                hint: String.raw`Đa số trong $T=7$ là $k \in \{4, 5, 6, 7\}$: tính từng số hạng với $\binom{7}{4}=35, \binom{7}{5}=21, \binom{7}{6}=7, \binom{7}{7}=1$.`,
                solution: String.raw`Với $T = 7$, hệ thống đúng khi $K \ge 4$:
$$\begin{aligned}
P(K = 4) &= 35 \times (0.7)^4(0.3)^3 = 35 \times 0.2401 \times 0.027 = 0.22689 \\
P(K = 5) &= 21 \times (0.7)^5(0.3)^2 = 21 \times 0.16807 \times 0.09 = 0.31765 \\
P(K = 6) &= 7 \times (0.7)^6(0.3)^1 = 7 \times 0.117649 \times 0.3 = 0.24706 \\
P(K = 7) &= 1 \times (0.7)^7 = 0.08235
\end{aligned}$$
$$P_{\text{ens}}(7, 0.7) = 0.22689 + 0.31765 + 0.24706 + 0.08235 = \mathbf{0.87396} \quad (87.40\%)$$

**Nhận xét:** Độ chính xác tăng rõ rệt từ $70.00\%$ ($T=1$) $\to$ $83.69\%$ ($T=5$) $\to$ $87.40\%$ ($T=7$), và theo Định lý Condorcet sẽ tiến tới $100\%$ khi $T \to \infty$.`,
              },
              {
                id: 'fe-ens-ex3-c',
                label: 'c)',
                prompt: String.raw`Giả sử một hệ thống bị cấu hình sai khiến mỗi bộ cơ sở chỉ có $p = 0.4$ (kém hơn đoán ngẫu nhiên). Tính $P_{\text{ens}}(5, 0.4)$ và phân tích xu hướng khi $T \to \infty$.`,
                checkType: 'number',
                expectedValue: 0.3174,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập xác suất P_ens(5, 0.4) (vd: 0.3174)',
                hint: String.raw`Tính $\sum_{k=3}^5 \binom{5}{k}(0.4)^k(0.6)^{5-k}$.`,
                solution: String.raw`Với $T = 5,\; p = 0.4$:
$$\begin{aligned}
P(K = 3) &= 10 \times (0.4)^3(0.6)^2 = 10 \times 0.064 \times 0.36 = 0.23040 \\
P(K = 4) &= 5 \times (0.4)^4(0.6)^1 = 5 \times 0.0256 \times 0.6 = 0.07680 \\
P(K = 5) &= 1 \times (0.4)^5 = 0.01024
\end{aligned}$$
$$P_{\text{ens}}(5, 0.4) = 0.23040 + 0.07680 + 0.01024 = \mathbf{0.31744} \quad (31.74\%)$$

**Phân tích:** Độ chính xác **tụt xuống** từ $40\%$ còn $31.74\%$! Khi $p < 0.5$, theo Luật số lớn, tỷ lệ bộ đoán đúng $K/T \to p < 0.5$, nên $\lim_{T\to\infty} P_{\text{ens}}(T, p) = \mathbf{0}$ — Ensemble khuếch đại sai lầm thay vì sửa sai!`,
              },
              {
                id: 'fe-ens-ex3-d',
                label: 'd)',
                prompt: String.raw`Nêu 2 điều kiện cốt lõi để một hệ thống Ensemble hiệu quả hơn mô hình đơn lẻ và trình bày ngắn gọn 4 cách tạo **tính đa dạng (Diversity)** trong thực tế.`,
                checkType: 'self_check',
                hint: String.raw`Hai trụ cột: độ chính xác cơ sở ($p > 0.5$) và tính đa dạng/độc lập lỗi (Diversity).`,
                solution: String.raw`**1. Hai điều kiện sống còn của Ensemble Learning:**
- **Mô hình cơ sở tốt hơn ngẫu nhiên ($p > 0.5$):** Nếu $p \le 0.5$, bầu chọn đa số không cải thiện hoặc làm tệ hơn.
- **Tính đa dạng (Diversity / Sai số ít tương quan):** Nếu $T$ mô hình mắc lỗi trên cùng những mẫu giống hệt nhau, tổ hợp sẽ không vượt qua được mô hình đơn lẻ.

**2. Bốn kỹ thuật tạo tính đa dạng phổ biến:**
1. **Đa dạng tập dữ liệu huấn luyện (Data resampling):** Bootstrap sampling trong *Bagging*, hoặc tái trọng số mẫu trong *AdaBoost*.
2. **Đa dạng tập đặc trưng (Feature subsampling):** Chọn ngẫu nhiên tập con đặc trưng tại mỗi nút tách trong *Random Forest*.
3. **Đa dạng họ mô hình (Heterogeneous learners):** Kết hợp nhiều thuật toán khác bản chất (SVM + Decision Tree + Logistic Regression + Naive Bayes) trong *Voting / Stacking*.
4. **Đa dạng tham số / khởi tạo ngẫu nhiên:** Thay đổi seed khởi tạo, siêu tham số, hoặc kỹ thuật *Dropout* trong mạng nơ-ron.`,
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHỦ ĐỀ 5: GIẢM CHIỀU DỮ LIỆU — PCA & LDA
  // =========================================================================
  {
    id: 'fe-ldpca',
    order: 5,
    shortTitle: 'LDA & PCA',
    title: 'Giảm Chiều Dữ Liệu — PCA & LDA',
    englishTitle: 'Principal Component Analysis & Fisher Linear Discriminant Analysis',
    badge: 'Dạng 5',
    accentColor: 'sky',
    relatedModuleIds: ['m06', 'm00'],
    examWeightNote: 'Rất thường ra 1 câu tự luận 4 ý: giải trị riêng/vector riêng ma trận 2x2 cho PCA (kèm chiếu & phục hồi) HOẶC tính S_W, S_B, w = S_W^{-1}(m_2-m_1) cho LDA + so sánh PCA vs LDA.',
    summary:
      'Trọn bộ lý thuyết & bài tập tính tay cho PCA (cực đại hóa phương sai, nhân tử Lagrange Su=λu, chiếu, phục hồi & sai số khôi phục) và LDA Fisher (2 lớp & đa lớp, S_W, S_B, hạng của S_B, số chiều tối đa C-1) cùng bảng so sánh PCA vs LDA.',
    examTips: [
      String.raw`Nhớ công thức nhanh tìm trị riêng ma trận $2\times 2$ $A = \begin{pmatrix}a & b \\ c & d\end{pmatrix}$: $\lambda^2 - \text{tr}(A)\lambda + \det(A) = 0$ (kiểm tra nhanh: $\lambda_1 + \lambda_2 = a + d$ và $\lambda_1 \lambda_2 = ad - bc$!).`,
      String.raw`Trong PCA, **bắt buộc chuẩn hóa vector riêng về độ dài đơn vị** ($\|u_i\| = 1$) trước khi chiếu $z = u^T(x - \mu)$ và phục hồi $\hat{x} = \mu + \sum z_j u_j$!`,
      String.raw`Trong LDA 2 lớp, ma trận $S_W$ trên slide tính theo **tổng không chia $N$**: $S_W = \sum_{n\in C_1}(x_n - m_1)(x_n - m_1)^T + \sum_{n\in C_2}(x_n - m_2)(x_n - m_2)^T$ và $S_B = (m_2 - m_1)(m_2 - m_1)^T$. Nhớ nghịch đảo ma trận $2\times 2$: $\begin{pmatrix}a & b\\ c & d\end{pmatrix}^{-1} = \frac{1}{ad-bc}\begin{pmatrix}d & -b\\ -c & a\end{pmatrix}$.`,
    ],
    commonTraps: [
      String.raw`Quên **trừ vector trung bình $\mu$** khi chiếu điểm $x$ sang không gian PCA ($x_u = \hat{U}^T(x - \mu)$) hoặc quên **cộng lại $\mu$** khi phục hồi ($\hat{x} = \mu + \hat{U} x_u$).`,
      String.raw`Nhầm lẫn công thức $S_B$ giữa bài toán **2 lớp** ($S_B = (m_2-m_1)(m_2-m_1)^T$) và bài toán **đa lớp $C$ lớp** ($S_B = \sum_{k=1}^C N_k (m_k - m)(m_k - m)^T$, có nhân hệ số $N_k$!).`,
      String.raw`Quên giới hạn số chiều tối đa của LDA: $M_{\max} = \min(D,\; C - 1)$ vì $\text{rank}(S_B) \le C - 1$ (trong khi PCA giảm xuống tối đa $D$ chiều).`,
    ],
    theoryBlocks: [
      {
        id: 'fe-ldpca-t1',
        title: '1. PCA (Phân tích Thành phần Chính) — Hiểu bản chất bằng chiếc đèn pin!',
        intuition: String.raw`Giả sử bạn có một chiếc ấm trà 3D và muốn chụp một bức ảnh 2D (giảm từ 3 chiều xuống 2 chiều) sao cho người xem vẫn nhận ra rõ nhất đó là chiếc ấm trà! Bạn sẽ chụp **từ bên hông** (thấy cả quai ấm, vòi ấm, chiều dài trải rộng nhất) chứ không chụp từ trên nắp xuống (mọi thứ chồng thành 1 hình tròn mất hết thông tin!).
**PCA làm đúng công việc xoay góc chụp đó!** Nó **không nhìn nhãn lớp** (Unsupervised) — nó chỉ xoay trục tọa độ sao cho khi chiếu đám mây điểm lên trục mới $u_1$, **các điểm trải dài rộng nhất (phương sai lớn nhất)**, đồng nghĩa lượng thông tin bị mất đi khi nén là **nhỏ nhất**!`,
        content: String.raw`### Bước 1: Tại sao lại xuất hiện Trị riêng & Vector riêng $S u = \lambda u$?
Cho $N$ điểm dữ liệu trong không gian $D$ chiều:
1. **Dịch tâm về gốc $0$:** Tính điểm trung bình $\mu = \frac{1}{N}\sum_{n=1}^N x_n$, rồi trừ đi $\mu$ để mọi điểm xoay quanh gốc tọa độ.
2. **Ma trận hiệp phương sai $S$ ($D \times D$, đối xứng):** Đo độ trải rộng theo từng trục và độ tương quan giữa các trục:
   $$S = \frac{1}{N}\sum_{n=1}^N (x_n - \mu)(x_n - \mu)^T$$
3. **Chiếu lên 1 hướng đơn vị $u_1$** (phải ràng buộc độ dài $u_1^T u_1 = 1$, kẻo phóng to $u_1$ lên vô cực thì phương sai tăng giả tạo!):
   Phương sai của các điểm sau khi chiếu lên trục $u_1$ bằng chính $u_1^T S u_1$.
4. **Dùng nhân tử Lagrange cực đại hóa $u_1^T S u_1$ với điều kiện $u_1^T u_1 = 1$:**
   $$\mathcal{L}(u_1, \lambda_1) = u_1^T S u_1 + \lambda_1(1 - u_1^T u_1) \xrightarrow{\frac{\partial \mathcal{L}}{\partial u_1} = 0} 2Su_1 - 2\lambda_1 u_1 = 0 \implies \mathbf{S u_1 = \lambda_1 u_1}$$
   **Ý nghĩa siêu đẹp:** Nhân trái $u_1^T$ vào hai vế $\implies u_1^T S u_1 = \lambda_1$. Tức là **mỗi trị riêng $\lambda_i$ chính bằng lượng phương sai (thông tin) chứa trên trục $u_i$!** Do đó ta chỉ việc sắp xếp $\lambda_1 \ge \lambda_2 \ge \dots \ge \lambda_D$ rồi giữ lại $M$ trục đầu tiên!

### Bước 2: Cách làm bài tập tính tay PCA (4 phép tính lặp đi lặp lại)
1. **Tìm trị riêng ma trận $2\times 2$ $S = \begin{pmatrix}a & b \\ b & d\end{pmatrix}$:** Giải phương trình bậc 2:
   $$\lambda^2 - (a + d)\lambda + (ad - b^2) = 0$$
2. **Tìm vector riêng đơn vị $u_i$:** Giải $(S - \lambda_i I)v_i = 0$ tìm 1 vector $v_i$, rồi **chia cho độ dài $\|v_i\|$** để được $u_i = \frac{v_i}{\|v_i\|}$ (nhớ kiểm tra $\|u_i\| = 1$!).
3. **Tỷ lệ phương sai giữ lại (EVR):** Giữ $M$ trục đầu tiên $\implies \text{EVR}(M) = \dfrac{\lambda_1 + \dots + \lambda_M}{\lambda_1 + \dots + \lambda_D}$.
4. **Chiếu nén ($z$) & Phục hồi ($\hat{x}$):**
   - Nén xuống $M$ chiều (ghép $M$ cột $u_1, \dots, u_M$ thành ma trận $\hat{U}$): $z = \hat{U}^T(x - \mu)$.
   - Khôi phục ngược về $D$ chiều: $\hat{x} = \mu + \hat{U} z = \mu + z_1 u_1 + \dots + z_M u_M$.
   - Sai số khôi phục: $\|x - \hat{x}\|^2$ (luôn đúng bằng tổng bình phương các tọa độ bị vứt bỏ $\sum_{j=M+1}^D z_j^2$!).`,
        miniExample: String.raw`Giả sử ma trận hiệp phương sai $S = \begin{pmatrix}5 & 2 \\ 2 & 2\end{pmatrix}$:
- Tổng đường chéo $= 5 + 2 = 7$, định thức $= 5(2) - 4 = 6 \implies \lambda^2 - 7\lambda + 6 = 0 \implies \mathbf{\lambda_1 = 6,\; \lambda_2 = 1}$.
- Nếu chỉ giữ $1$ thành phần chính $u_1$, ta giữ lại tới $\frac{6}{6 + 1} = \mathbf{85.7\%}$ tổng thông tin dữ liệu!
- Với $\lambda_1 = 6$: $(S - 6I)v_1 = \begin{pmatrix}-1 & 2 \\ 2 & -4\end{pmatrix}\begin{pmatrix}a\\b\end{pmatrix} = 0 \implies a = 2b \implies v_1 = (2, 1)^T \implies$ chuẩn hóa thành $u_1 = \frac{1}{\sqrt{5}}(2, 1)^T$.`,
        formulas: [
          {
            label: 'Phương trình Trị riêng, Chiếu & Phục hồi PCA',
            latex: String.raw`S u_i = \lambda_i u_i, \qquad z = \hat{U}^T(x - \mu), \qquad \hat{x} = \mu + \hat{U} z, \qquad \text{EVR} = \frac{\sum_{j=1}^M \lambda_j}{\sum_{j=1}^D \lambda_j}`,
            meaning: String.raw`Đừng quên trừ $\mu$ khi chiếu, cộng lại $\mu$ khi phục hồi, và chuẩn hóa $\|u_i\| = 1$!`,
          },
        ],
        examSummary: String.raw`PCA là giảm chiều **không giám sát**, cực đại phương sai chiếu $u^T S u$ (với $u^T u = 1$) $\implies Su = \lambda u$. Trị riêng $\lambda_i$ càng lớn thì trục $u_i$ giữ càng nhiều thông tin!`,
      },
      {
        id: 'fe-ldpca-t2',
        title: '2. LDA (Phân tích Biệt tuyến Tính Fisher) — Chiếu để TÁCH LỚP tốt nhất!',
        intuition: String.raw`Khác với PCA "mù màu" (không xem nhãn lớp), **LDA là trọng tài có sẵn màu áo 2 đội Xanh ($C_1$) và Đỏ ($C_2$)**! Khi chiếu tất cả cầu thủ lên 1 đường thẳng $w$, trọng tài muốn đạt **đồng thời 2 mục tiêu**:
1. **Tử số càng lớn càng tốt:** Hai đội trưởng (tâm lớp $\tilde{m}_1, \tilde{m}_2$) đứng **cách xa nhau hết cỡ**!
2. **Mẫu số càng nhỏ càng tốt:** Thành viên trong từng đội đứng **túm tụm sát nhau** (độ phân tán nội bộ $s_1^2 + s_2^2$ nhỏ nhất) để 2 đội không bị trộn lẫn vào nhau!

Lấy **Tử số chia Mẫu số** chính là hàm mục tiêu Fisher $J(w)$ huyền thoại!`,
        content: String.raw`### Bước 1: Giải mã 2 ma trận $S_B$ và $S_W$ (đọc là hiểu ngay!)
- **$S_B$ (Between-class scatter — Tán xạ GIỮA các lớp):** Đo khoảng cách giữa các tâm lớp. Ta muốn $w^T S_B w$ **LỚN NHẤT**!
  - Với **2 lớp**: $S_B = (m_2 - m_1)(m_2 - m_1)^T$ (chỉ cần hiệu 2 tâm lớp nhân chuyển vị!).
  - Với **$C$ lớp**: $S_B = \sum_{k=1}^C N_k (m_k - m)(m_k - m)^T$ (có nhân số lượng điểm $N_k$ của mỗi lớp!).
- **$S_W$ (Within-class scatter — Tán xạ TRONG từng lớp):** Đo độ loang lổ/rời rạc bên trong mỗi lớp. Ta muốn $w^T S_W w$ **NHỎ NHẤT**!
  $$S_W = \sum_{k=1}^C \sum_{n \in C_k} (x_n - m_k)(x_n - m_k)^T$$
  *(Mẹo nhớ: Chữ **B** = **Between** = Giữa các lớp $\to$ nằm trên tử; Chữ **W** = **Within** = Trong từng lớp $\to$ nằm dưới mẫu!)*

### Bước 2: Nghiệm chiếu tối ưu cho 2 lớp và $C$ lớp
Cực đại hóa tỷ số Fisher $J(w) = \dfrac{w^T S_B w}{w^T S_W w}$:
- **Bài toán 2 lớp (có công thức đóng siêu nhanh!):** Lấy đạo hàm $J'(w) = 0$ suy ra ngay:
  $$\mathbf{w \propto S_W^{-1}(m_2 - m_1)}$$
  *(Hiểu trực giác: nếu chỉ dùng $m_2 - m_1$ là nối thẳng 2 tâm lớp; nhân thêm $S_W^{-1}$ sẽ xoay nhẹ đường chiếu để né hướng đám mây điểm bị kéo dài — tránh 2 lớp đè lên nhau!)*
- **Bài toán đa lớp ($C$ lớp):** Giải phương trình trị riêng tổng quát **$S_W^{-1} S_B w = \lambda w$**, chọn các vector riêng có $\lambda$ lớn nhất.
- **Tại sao LDA chỉ giữ được tối đa $C - 1$ chiều?** Vì $C$ tâm lớp có tổng độ lệch $\sum N_k(m_k - m) = 0$ (phụ thuộc tuyến tính), nên $S_B$ có hạng tối đa là $C - 1$! Ví dụ: 2 lớp $\to$ chỉ chiếu được xuống **1 đường thẳng** ($2-1=1$); 3 lớp dù ở không gian 100 chiều $\to$ chỉ chiếu xuống tối đa **mặt phẳng 2D** ($3-1=2$)!`,
        miniExample: String.raw`Hai lớp trong 2D có $m_1 = (0, 0)^T,\; m_2 = (2, 4)^T$ và $S_W = \begin{pmatrix}2 & 0 \\ 0 & 4\end{pmatrix}$:
- Hiệu tâm lớp: $m_2 - m_1 = (2, 4)^T$.
- Nghịch đảo ma trận đường chéo $S_W^{-1} = \begin{pmatrix}1/2 & 0 \\ 0 & 1/4\end{pmatrix}$.
- Hướng chiếu Fisher tối ưu: $w = S_W^{-1}(m_2 - m_1) = \begin{pmatrix}2/2 \\ 4/4\end{pmatrix} = \mathbf{(1, 1)^T}$! (Lưu ý: trục $x_2$ bị trải rộng hơn ($4 > 2$) nên $S_W^{-1}$ tự động giảm trọng số trục $x_2$ lại để 2 lớp tách gọn hơn!).`,
        formulas: [
          {
            label: 'Tiêu chuẩn Fisher & Nghiệm LDA 2 lớp / Đa lớp',
            latex: String.raw`J(w) = \frac{w^T S_B w}{w^T S_W w}, \qquad w_{\text{2 lớp}} \propto S_W^{-1}(m_2 - m_1), \qquad S_W^{-1} S_B w = \lambda w`,
            meaning: String.raw`Số chiều tối đa LDA chiếu xuống được là $M_{\max} = \min(D,\; C - 1)$.`,
          },
        ],
        examSummary: String.raw`LDA là giảm chiều **có giám sát**, cực đại $\frac{w^T S_B w}{w^T S_W w}$ (xa tâm lớp, gom nội bộ lớp). Với 2 lớp tính ngay $w = S_W^{-1}(m_2-m_1)$; với $C$ lớp giải $S_W^{-1}S_B w = \lambda w$ và tối đa chỉ ra $C - 1$ chiều!`,
      },
      {
        id: 'fe-ldpca-t3',
        title: '3. Bảng So sánh PCA vs LDA (Thuộc bảng này là ăn chắc ý b hoặc ý d!)',
        intuition: String.raw`Hãy hình dung 2 dải điểm dài như **2 chiếc đũa đặt song song sát nhau** (đũa Xanh ở trên, đũa Đỏ ở dưới). Nếu dùng **PCA**, PCA chỉ thấy dữ liệu dài nhất dọc theo thân đũa nên chiếu dọc thân đũa $\implies$ Xanh và Đỏ đè bẹp dí lên nhau! Còn **LDA** nhìn thấy màu áo nên chiếu vuông góc cắt ngang 2 chiếc đũa $\implies$ Xanh về một cục, Đỏ về một cục tách bạch hoàn toàn!`,
        content: String.raw`| Tiêu chí so sánh | **PCA (Principal Component Analysis)** | **LDA (Linear Discriminant Analysis)** |
| :--- | :--- | :--- |
| **Loại học** | **Không giám sát (Unsupervised)** — không cần nhãn lớp | **Có giám sát (Supervised)** — bắt buộc có nhãn lớp $C_k$ |
| **Mục tiêu toán học** | Giữ lại **phương sai tổng lớn nhất** ($u^T S u$) | Tối đa **tỷ số tách biệt lớp / tán xạ nội lớp** ($\frac{w^T S_B w}{w^T S_W w}$) |
| **Phương trình giải** | Trị riêng ma trận đối xứng $S u = \lambda u$ | $w \propto S_W^{-1}(m_2-m_1)$ (2 lớp) hoặc $S_W^{-1}S_B w = \lambda w$ |
| **Số chiều tối đa $M$** | Tối đa **$D$ chiều** (tất cả chiều gốc) | Tối đa **$\min(D,\; C - 1)$ chiều** (do $\text{rank}(S_B) \le C - 1$) |
| **Khi nào dùng tốt?** | Nén dữ liệu, khử nhiễu, trực quan hóa dữ liệu không nhãn | Tiền xử lý trực tiếp cho **bài toán phân lớp** |
| **Điểm yếu cần lưu ý** | Có thể chiếu đè các lớp lên nhau (2 chiếc đũa song song) | Hỏng khi các lớp cùng trung bình ($m_1 = m_2$) hoặc $N \ll D$ ($S_W$ không nghịch đảo được $\to$ dùng PCA trước rồi mới LDA!) |`,
        examSummary: String.raw`Khi đề hỏi so sánh PCA vs LDA, chỉ cần gạch đủ 4 ý: (1) Không giám sát vs Có giám sát; (2) Tối đa phương sai vs Tối đa tách lớp $S_B/S_W$; (3) Tối đa $D$ chiều vs $C-1$ chiều; (4) Ví dụ 2 dải điểm song song!`,
      },
    ],
    theoryQA: [
      {
        id: 'fe-ldpca-qa1',
        tag: 'Hay ra ý a)',
        question: String.raw`Trình bày ý tưởng chính và các bước của thuật toán **PCA (Principal Component Analysis)**. Tại sao cần dịch tâm dữ liệu về trung bình $\mu = 0$ trước khi chiếu?`,
        modelAnswer: String.raw`- **Ý tưởng:** Tìm $M < D$ trục trực giao mới (các thành phần chính) sao cho phép chiếu dữ liệu lên không gian con này **giữ lại phương sai lớn nhất** (tương đương **sai số khôi phục bình phương trung bình nhỏ nhất**).
- **Quy trình 5 bước:** (1) Tính $\mu = \frac{1}{N}\sum x_n$ và dịch tâm $\tilde{x}_n = x_n - \mu$; (2) Tính ma trận hiệp phương sai $S = \frac{1}{N}\sum \tilde{x}_n \tilde{x}_n^T$; (3) Tìm các trị riêng $\lambda_1 \ge \dots \ge \lambda_D$ và vector riêng đơn vị trực chuẩn $u_1, \dots, u_D$ của $S$; (4) Chọn $M$ vector riêng đầu tiên lập $\hat{U}$; (5) Chiếu $z = \hat{U}^T(x - \mu)$.
- **Tại sao dịch tâm $\mu$:** Phương sai được đo quanh trung bình; nếu không trừ $\mu$, thành phần chính thứ nhất có thể bị kéo hướng thẳng từ gốc tọa độ về tâm dữ liệu thay vì hướng trải rộng thực sự của đám mây điểm.`,
      },
      {
        id: 'fe-ldpca-qa2',
        tag: 'Chứng minh',
        question: String.raw`Chứng minh ngắn gọn vì sao thành phần chính thứ nhất $u_1$ của PCA là **vector riêng ứng với trị riêng lớn nhất $\lambda_1$** của ma trận hiệp phương sai $S$, và phương sai chiếu đúng bằng $\lambda_1$.`,
        modelAnswer: String.raw`- Cần giải bài toán tối ưu có ràng buộc: $\max_{u} u^T S u$ với $u^T u = 1$.
- Lập hàm Lagrange: $\mathcal{L}(u, \lambda) = u^T S u + \lambda(1 - u^T u)$.
- Đạo hàm theo $u$ bằng $0$ (vì $S$ đối xứng nên $\nabla_u(u^T S u) = 2Su$): $2Su - 2\lambda u = 0 \iff \mathbf{Su = \lambda u}$.
- Nhân trái hai vế với $u^T$ (và dùng $u^T u = 1$): $u^T S u = \lambda u^T u = \lambda$. Vậy phương sai chiếu bằng đúng trị riêng $\lambda$, đạt cực đại khi chọn $\lambda = \lambda_1$ lớn nhất!`,
      },
      {
        id: 'fe-ldpca-qa3',
        tag: 'Hay ra ý a)',
        question: String.raw`Trình bày mục tiêu của **Fisher LDA** ($J(w)$, $S_W$, $S_B$) và chứng minh ngắn gọn hướng chiếu tối ưu 2 lớp thỏa $w \propto S_W^{-1}(m_2 - m_1)$.`,
        modelAnswer: String.raw`- **Mục tiêu:** Tìm phương chiếu $w$ sao cho phép chiếu $y = w^T x$ vừa **kéo xa khoảng cách giữa hai tâm lớp** vừa **thu nhỏ độ phân tán bên trong mỗi lớp**:
  $$J(w) = \frac{(\tilde{m}_2 - \tilde{m}_1)^2}{s_1^2 + s_2^2} = \frac{w^T S_B w}{w^T S_W w}$$
  với $S_B = (m_2 - m_1)(m_2 - m_1)^T$ và $S_W = \sum_{n\in C_1}(x_n-m_1)(x_n-m_1)^T + \sum_{n\in C_2}(x_n-m_2)(x_n-m_2)^T$.
- **Dẫn xuất nghiệm:** Lấy $\nabla_w J(w) = 0 \implies (w^T S_B w) S_W w = (w^T S_W w) S_B w$. Bỏ qua hai hệ số vô hướng và nhận xét $S_B w = (m_2 - m_1)\big[(m_2 - m_1)^T w\big]$ luôn cùng phương với $(m_2 - m_1)$, suy ra:
  $$S_W w \propto (m_2 - m_1) \implies \mathbf{w \propto S_W^{-1}(m_2 - m_1)}$$`,
      },
      {
        id: 'fe-ldpca-qa4',
        tag: 'So sánh',
        question: String.raw`So sánh **PCA** và **LDA** theo 4 tiêu chí (có giám sát, hàm mục tiêu, số chiều tối đa, ứng dụng). Tại sao LDA chỉ giảm xuống tối đa $C - 1$ chiều với bài toán $C$ lớp?`,
        modelAnswer: String.raw`- **So sánh 4 tiêu chí:**
  1. *Loại học:* PCA không giám sát (không dùng nhãn); LDA có giám sát (dùng nhãn lớp).
  2. *Hàm mục tiêu:* PCA tối đa hóa phương sai toàn cục $u^T S u$; LDA tối đa hóa tỷ số tách lớp $\frac{w^T S_B w}{w^T S_W w}$.
  3. *Số chiều tối đa:* PCA tối đa $D$ chiều; LDA tối đa $\min(D, C - 1)$ chiều.
  4. *Ứng dụng:* PCA tối ưu cho nén dữ liệu/khử nhiễu; LDA tối ưu trích xuất đặc trưng phân lớp.
- **Lý do giới hạn $C - 1$:** Trong $S_B = \sum_{k=1}^C N_k (m_k - m)(m_k - m)^T$, các vector độ lệch thỏa ràng buộc $\sum_{k=1}^C N_k(m_k - m) = 0$, nên có tối đa $C - 1$ vector độc lập tuyến tính $\implies \text{rank}(S_B) \le C - 1 \implies S_W^{-1}S_B$ có tối đa $C - 1$ trị riêng khác $0$.`,
      },
      {
        id: 'fe-ldpca-qa5',
        tag: 'Hay ra ý b)',
        question: String.raw`Trong những tình huống nào **LDA hoạt động kém hoặc gặp sự cố**, và cách khắc phục (vd PCA + LDA) là gì?`,
        modelAnswer: String.raw`1. **Bài toán cỡ mẫu nhỏ ($N \ll D$, vd ảnh khuôn mặt):** Ma trận $S_W \in \mathbb{R}^{D\times D}$ bị **suy biến (singular)**, không thể tính $S_W^{-1}$. *Khắc phục:* Áp dụng **PCA trước để giảm chiều xuống $N - C$**, rồi mới chạy **LDA** (phương pháp Fisherfaces), hoặc thêm chính quy hóa $S_W + \epsilon I$.
2. **Các lớp có cùng vector trung bình ($m_1 \approx m_2$)** nhưng khác phương sai/phân bố (vd 2 vòng tròn đồng tâm): $S_B \approx 0$ khiến LDA không tìm được hướng tách lớp! *Khắc phục:* Dùng Kernel LDA hoặc SVM với Kernel RBF.`,
      },
    ],
    subTypes: [
      {
        id: 'fe-ldpca-st0',
        code: 'Dạng 5.0',
        title: 'Chuẩn đề thi kết hợp: Ý a, b Lý thuyết PCA vs LDA → Ý c, d Tính PCA & LDA',
        description:
          'Dạng cực hay ra khi thầy muốn kiểm tra cả PCA lẫn LDA trong cùng 1 câu 4 ý: a, b lý thuyết & so sánh PCA vs LDA; c tính trị riêng PCA; d tính hướng chiếu LDA.',
        methodSteps: [
          String.raw`Ý a), b): Nêu đúng bản chất cực đại hóa phương sai (PCA) vs tỷ số Fisher (LDA) và bảng so sánh 4 tiêu chí.`,
          String.raw`Ý c): Giải $\lambda^2 - \text{tr}(S)\lambda + \det(S) = 0$, chuẩn hóa $u_1$ và tính $\frac{\lambda_1}{\lambda_1+\lambda_2}$.`,
          String.raw`Ý d): Nghịch đảo $S_W$, tính $w = S_W^{-1}(m_2 - m_1)$ và $J(w) = (m_2 - m_1)^T w$.`,
        ],
        exercises: [
          {
            id: 'fe-ldpca-ex4',
            code: 'LDPCA-04',
            title: 'Đề chuẩn 4 ý (a, b Lý thuyết & So sánh PCA vs LDA → c Tính PCA, d Tính LDA)',
            difficulty: 'medium',
            estimatedMinutes: 16,
            tags: ['Ý a,b Lý thuyết', 'PCA vs LDA', 'Eigenvalues', 'Fisher LDA'],
            statement: String.raw`Xét hai kỹ thuật giảm chiều tuyến tính kinh điển **PCA** và **LDA**.
Trong các ý tính toán c) và d):
- Cho ma trận hiệp phương sai của tập dữ liệu 2 chiều (đã dịch tâm): $S = \begin{pmatrix}6 & 2 \\ 2 & 3\end{pmatrix}$.
- Cho bài toán LDA 2 lớp trong $\mathbb{R}^2$ có trung bình hai lớp $m_1 = (1, 1)^T,\; m_2 = (3, 5)^T$ và ma trận tán xạ trong lớp $S_W = \begin{pmatrix}2 & 0 \\ 0 & 4\end{pmatrix}$.`,
            parts: [
              {
                id: 'fe-ldpca-ex4-a',
                label: 'a)',
                kind: 'theory',
                prompt: String.raw`Trình bày mục tiêu toán học và các bước chính của **PCA**. Giải thích vì sao vector riêng ứng với trị riêng lớn nhất $\lambda_1$ của ma trận hiệp phương sai $S$ cho phương chiếu có phương sai lớn nhất.`,
                checkType: 'self_check',
                hint: String.raw`Tối đa hóa $u^T S u$ với $u^T u = 1 \implies Su = \lambda u \implies u^T S u = \lambda$.`,
                solution: String.raw`- **Mục tiêu PCA:** Tìm hệ trực chuẩn $M < D$ trục chính sao cho phương sai dữ liệu sau chiếu đạt cực đại (tương đương sai số khôi phục trung bình nhỏ nhất).
- **Các bước:** (1) Dịch tâm $x_n - \mu$; (2) Tính ma trận hiệp phương sai $S = \frac{1}{N}\sum(x_n-\mu)(x_n-\mu)^T$; (3) Tìm trị riêng & vector riêng đơn vị của $S$; (4) Giữ lại $M$ vector riêng ứng với $M$ trị riêng lớn nhất để chiếu $z = \hat{U}^T(x-\mu)$.
- **Giải thích bằng Lagrange:** Cực đại hóa $\mathcal{L}(u, \lambda) = u^T S u + \lambda(1 - u^T u)$ cho điều kiện $Su = \lambda u$. Khi đó phương sai chiếu bằng $u^T S u = \lambda u^T u = \lambda$, do đó chọn vector riêng ứng với $\lambda_1$ lớn nhất sẽ tối đa hóa phương sai chiếu!`,
              },
              {
                id: 'fe-ldpca-ex4-b',
                label: 'b)',
                kind: 'theory',
                prompt: String.raw`Trình bày mục tiêu của **Fisher LDA** ($S_W, S_B, J(w)$) và so sánh **PCA vs LDA** theo 4 tiêu chí (tính giám sát, mục tiêu, giới hạn số chiều $M_{\max}$, và tình huống chọn LDA thay PCA).`,
                checkType: 'self_check',
                hint: String.raw`Nhấn mạnh $M_{\max} = \min(D, C - 1)$ của LDA do $\text{rank}(S_B) \le C - 1$ và trường hợp hai dải lớp song song.`,
                solution: String.raw`- **Mục tiêu Fisher LDA:** Tìm hướng chiếu $w$ cực đại hóa tỷ số $J(w) = \dfrac{w^T S_B w}{w^T S_W w}$ (tối đa hóa khoảng cách giữa các tâm lớp $S_B$, tối thiểu hóa độ phân tán nội bộ trong từng lớp $S_W$).
- **So sánh PCA vs LDA:**
  1. *Giám sát:* PCA không dùng nhãn (Unsupervised); LDA dùng nhãn lớp (Supervised).
  2. *Mục tiêu:* PCA giữ phương sai tổng lớn nhất; LDA tối ưu khả năng phân tách lớp.
  3. *Số chiều tối đa:* PCA giữ tối đa $D$ chiều; LDA giữ tối đa $\min(D, C - 1)$ chiều vì $\text{rank}(S_B) \le C - 1$.
  4. *Khi chọn LDA thay PCA:* Khi mục tiêu là bài toán phân lớp có nhãn và hướng có phương sai tổng lớn nhất không trùng với hướng phân tách lớp (vd hai đám mây điểm hình elip dài nằm song song nhau — PCA chiếu đè 2 lớp, LDA tách sạch).`,
              },
              {
                id: 'fe-ldpca-ex4-c',
                label: 'c)',
                kind: 'calculation',
                prompt: String.raw`Với ma trận hiệp phương sai $S = \begin{pmatrix}6 & 2 \\ 2 & 3\end{pmatrix}$, tìm các trị riêng $\lambda_1 \ge \lambda_2$, vector riêng đơn vị chính $u_1$ và tỷ lệ phương sai giữ lại (EVR) khi giảm từ 2D xuống 1D.`,
                checkType: 'number',
                expectedValue: 0.7778,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập tỷ lệ phương sai giữ lại EVR (vd: 0.7778 hoặc 7/9)',
                hint: String.raw`$\det(S - \lambda I) = \lambda^2 - 9\lambda + 14 = (\lambda - 7)(\lambda - 2) = 0$.`,
                solution: String.raw`1. **Giải phương trình đặc trưng:**
$$\det\begin{pmatrix}6-\lambda & 2 \\ 2 & 3-\lambda\end{pmatrix} = (6-\lambda)(3-\lambda) - 4 = \lambda^2 - 9\lambda + 14 = (\lambda - 7)(\lambda - 2) = 0$$
$\implies \mathbf{\lambda_1 = 7},\; \mathbf{\lambda_2 = 2}$.

2. **Vector riêng đơn vị chính $u_1$ ứng với $\lambda_1 = 7$:**
$$(S - 7I)v_1 = \begin{pmatrix}-1 & 2 \\ 2 & -4\end{pmatrix}\begin{pmatrix}a \\ b\end{pmatrix} = 0 \implies a = 2b \implies u_1 = \frac{1}{\sqrt{5}}\begin{pmatrix}2 \\ 1\end{pmatrix}$$

3. **Tỷ lệ phương sai giữ lại (EVR) với $M = 1$:**
$$\text{EVR}(1) = \frac{\lambda_1}{\lambda_1 + \lambda_2} = \frac{7}{7 + 2} = \frac{7}{9} \approx \mathbf{0.7778} \quad (77.78\%)$$`,
              },
              {
                id: 'fe-ldpca-ex4-d',
                label: 'd)',
                kind: 'calculation',
                prompt: String.raw`Với bài toán LDA 2 lớp có $m_1 = (1, 1)^T,\; m_2 = (3, 5)^T$ và $S_W = \begin{pmatrix}2 & 0 \\ 0 & 4\end{pmatrix}$, tính hướng chiếu Fisher tối ưu $w = S_W^{-1}(m_2 - m_1)$ và giá trị cực đại $J(w)$.`,
                checkType: 'number',
                expectedValue: 6,
                tolerance: 0.01,
                unitOrFormatHint: 'Nhập giá trị cực đại J(w) (số nguyên)',
                hint: String.raw`$S_W$ là ma trận đường chéo nên $S_W^{-1} = \text{diag}(1/2, 1/4)$; tính $m_2 - m_1 = (2, 4)^T$.`,
                solution: String.raw`1. **Hiệu hai tâm lớp & Nghịch đảo $S_W$:**
$$m_2 - m_1 = \begin{pmatrix}3 - 1 \\ 5 - 1\end{pmatrix} = \begin{pmatrix}2 \\ 4\end{pmatrix}, \qquad S_W^{-1} = \begin{pmatrix}1/2 & 0 \\ 0 & 1/4\end{pmatrix}$$

2. **Hướng chiếu Fisher tối ưu:**
$$w = S_W^{-1}(m_2 - m_1) = \begin{pmatrix}1/2 & 0 \\ 0 & 1/4\end{pmatrix}\begin{pmatrix}2 \\ 4\end{pmatrix} = \mathbf{\begin{pmatrix}1 \\ 1\end{pmatrix}}$$
*(Phiên bản đơn vị: $\hat{w} = \frac{1}{\sqrt{2}}(1, 1)^T$).*

3. **Giá trị cực đại tiêu chuẩn Fisher $J(w)$:**
- $w^T(m_2 - m_1) = 1(2) + 1(4) = 6 \implies w^T S_B w = 6^2 = 36$.
- $w^T S_W w = 2(1)^2 + 4(1)^2 = 6$.
$$J(w) = \frac{w^T S_B w}{w^T S_W w} = \frac{36}{6} = \mathbf{6}$$`,
              },
            ],
          },
        ],
      },
      {
        id: 'fe-ldpca-st1',
        code: 'Dạng 5.1',
        title: 'PCA toàn diện: Lagrange, Trị riêng, Chiếu & Sai số Khôi phục',
        description:
          'Dẫn xuất PCA bằng Lagrange, giải trị riêng/vector riêng trực chuẩn của ma trận hiệp phương sai S, tính EVR, chiếu, phục hồi và kiểm chứng sai số khôi phục.',
        methodSteps: [
          String.raw`Giải $\det(S - \lambda I) = 0$ để tìm $\lambda_1 \ge \lambda_2$, sau đó giải $(S - \lambda_i I)v_i = 0$ và chuẩn hóa $u_i = \frac{v_i}{\|v_i\|}$.`,
          String.raw`Tính tọa độ chiếu $z_1 = u_1^T(x - \mu)$ và tỷ lệ phương sai giữ lại $\frac{\lambda_1}{\lambda_1+\lambda_2}$.`,
          String.raw`Phục hồi $\hat{x} = \mu + z_1 u_1$ và tính $\|x - \hat{x}\|^2 = z_2^2$.`,
        ],
        exercises: [
          {
            id: 'fe-ldpca-ex1',
            code: 'PCA-01',
            title: 'Phân tích Thành phần Chính (PCA): Lagrange, Trị riêng, Chiếu & Khôi phục',
            difficulty: 'medium',
            estimatedMinutes: 16,
            tags: ['PCA', 'Eigenvalues', 'Projection', 'Reconstruction Error'],
            statement: String.raw`Cho tập dữ liệu trong không gian $\mathbb{R}^2$ có vector trung bình $\mu = (1, 1)^T$ và ma trận hiệp phương sai:
$$S = \begin{pmatrix} 7 & 2 \\ 2 & 4 \end{pmatrix}$$
Xét một điểm dữ liệu cụ thể $x = (4, 3)^T$.`,
            parts: [
              {
                id: 'fe-ldpca-ex1-a',
                label: 'a)',
                prompt: String.raw`Thiết lập bài toán tối ưu cực đại hóa phương sai chiếu $u^T S u$ với ràng buộc $u^T u = 1$ bằng nhân tử Lagrange để chứng minh phương trình trị riêng $S u = \lambda u$.`,
                checkType: 'self_check',
                hint: String.raw`Lập $\mathcal{L}(u, \lambda) = u^T S u + \lambda(1 - u^T u)$ rồi áp dụng đạo hàm ma trận với $S$ đối xứng.`,
                solution: String.raw`1. **Bài toán tối ưu:**
$$\max_{u \in \mathbb{R}^D} \; u^T S u \qquad \text{s.t.} \qquad u^T u = 1$$

2. **Hàm Lagrange:**
$$\mathcal{L}(u, \lambda) = u^T S u + \lambda(1 - u^T u)$$

3. **Lấy đạo hàm theo $u$ và cho bằng $0$** (vì $S = S^T$ đối xứng nên $\nabla_u(u^T S u) = 2Su$):
$$\frac{\partial \mathcal{L}}{\partial u} = 2 S u - 2\lambda u = 0 \iff \mathbf{S u = \lambda u}$$

4. **Ý nghĩa của $\lambda$:** Nhân trái hai vế với $u^T$ và dùng $u^T u = 1$:
$$u^T S u = \lambda u^T u = \lambda$$
Do đó phương sai sau khi chiếu đạt cực đại khi và chỉ khi chọn $u_1$ là **vector riêng đơn vị ứng với trị riêng lớn nhất $\lambda_1$** của $S$.`,
              },
              {
                id: 'fe-ldpca-ex1-b',
                label: 'b)',
                prompt: String.raw`Tìm các trị riêng $\lambda_1 \ge \lambda_2$ và các vector riêng đơn vị trực chuẩn $u_1, u_2$ của ma trận $S$.`,
                checkType: 'number',
                expectedValue: 8,
                tolerance: 0.001,
                unitOrFormatHint: 'Nhập trị riêng lớn nhất λ_1 (số nguyên)',
                hint: String.raw`Giải phương trình đặc trưng $(7-\lambda)(4-\lambda) - 4 = 0$.`,
                solution: String.raw`1. **Phương trình đặc trưng $\det(S - \lambda I) = 0$:**
$$\det\begin{pmatrix} 7 - \lambda & 2 \\ 2 & 4 - \lambda \end{pmatrix} = (7-\lambda)(4-\lambda) - 4 = \lambda^2 - 11\lambda + 24 = (\lambda - 8)(\lambda - 3) = 0$$
Suy ra hai trị riêng: $\mathbf{\lambda_1 = 8}$ và $\mathbf{\lambda_2 = 3}$.

2. **Tìm vector riêng đơn vị $u_1$ ứng với $\lambda_1 = 8$:**
$$(S - 8I)v_1 = \begin{pmatrix} -1 & 2 \\ 2 & -4 \end{pmatrix}\begin{pmatrix}a \\ b\end{pmatrix} = \begin{pmatrix}0 \\ 0\end{pmatrix} \implies a = 2b$$
Chọn $v_1 = (2, 1)^T$, chuẩn hóa ($\|v_1\| = \sqrt{5}$):
$$u_1 = \frac{1}{\sqrt{5}}\begin{pmatrix}2 \\ 1\end{pmatrix} \approx \begin{pmatrix}0.8944 \\ 0.4472\end{pmatrix}$$

3. **Tìm vector riêng đơn vị $u_2$ ứng với $\lambda_2 = 3$:**
$$(S - 3I)v_2 = \begin{pmatrix} 4 & 2 \\ 2 & 1 \end{pmatrix}\begin{pmatrix}a \\ b\end{pmatrix} = \begin{pmatrix}0 \\ 0\end{pmatrix} \implies b = -2a$$
Chọn $v_2 = (-1, 2)^T$, chuẩn hóa:
$$u_2 = \frac{1}{\sqrt{5}}\begin{pmatrix}-1 \\ 2\end{pmatrix} \approx \begin{pmatrix}-0.4472 \\ 0.8944\end{pmatrix}$$
*(Kiểm tra trực giao: $u_1^T u_2 = \frac{-2+2}{5} = 0$ ✓).*`,
              },
              {
                id: 'fe-ldpca-ex1-c',
                label: 'c)',
                prompt: String.raw`Giữ lại $M = 1$ thành phần chính đầu tiên ($u_1$). Tính **tỷ lệ phương sai giữ lại (Explained Variance Ratio)** và tính tọa độ chiếu $z_1$ của điểm $x = (4, 3)^T$.`,
                checkType: 'number',
                expectedValue: 3.5777,
                tolerance: 0.01,
                unitOrFormatHint: 'Nhập tọa độ chiếu z_1 của x lên u_1 (vd: 3.5777)',
                hint: String.raw`Dịch tâm $x - \mu = (3, 2)^T$, sau đó tính $z_1 = u_1^T(x - \mu)$.`,
                solution: String.raw`1. **Tỷ lệ phương sai giữ lại (Explained Variance Ratio):**
$$\text{EVR}(1) = \frac{\lambda_1}{\lambda_1 + \lambda_2} = \frac{8}{8 + 3} = \frac{8}{11} \approx \mathbf{72.73\%}$$

2. **Chiếu điểm $x = (4, 3)^T$ lên $u_1$:**
- Dịch tâm về trung bình: $x - \mu = \begin{pmatrix}4 \\ 3\end{pmatrix} - \begin{pmatrix}1 \\ 1\end{pmatrix} = \begin{pmatrix}3 \\ 2\end{pmatrix}$.
- Tọa độ chiếu $z_1$:
$$z_1 = u_1^T(x - \mu) = \frac{1}{\sqrt{5}}\big(2 \times 3 + 1 \times 2\big) = \frac{8}{\sqrt{5}} \approx \mathbf{3.5777}$$`,
              },
              {
                id: 'fe-ldpca-ex1-d',
                label: 'd)',
                prompt: String.raw`Phục hồi lại vector $\hat{x} = \mu + z_1 u_1$ từ biểu diễn 1 chiều và tính **sai số khôi phục bình phương** $\|x - \hat{x}\|^2$. Kiểm chứng rằng sai số này bằng đúng $z_2^2$.`,
                checkType: 'number',
                expectedValue: 0.2,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập sai số khôi phục bình phương ||x - x_hat||^2 (vd: 0.2)',
                hint: String.raw`Thay $z_1 u_1 = \frac{8}{\sqrt{5}} \cdot \frac{1}{\sqrt{5}}(2, 1)^T = \frac{8}{5}(2, 1)^T = (3.2, 1.6)^T$.`,
                solution: String.raw`1. **Phục hồi vector $\hat{x}$:**
$$z_1 u_1 = \frac{8}{\sqrt{5}} \cdot \frac{1}{\sqrt{5}}\begin{pmatrix}2 \\ 1\end{pmatrix} = \frac{8}{5}\begin{pmatrix}2 \\ 1\end{pmatrix} = \begin{pmatrix}3.2 \\ 1.6\end{pmatrix}$$
$$\hat{x} = \mu + z_1 u_1 = \begin{pmatrix}1 \\ 1\end{pmatrix} + \begin{pmatrix}3.2 \\ 1.6\end{pmatrix} = \mathbf{\begin{pmatrix}4.2 \\ 2.6\end{pmatrix}}$$

2. **Sai số khôi phục bình phương:**
$$x - \hat{x} = \begin{pmatrix}4 - 4.2 \\ 3 - 2.6\end{pmatrix} = \begin{pmatrix}-0.2 \\ 0.4\end{pmatrix}$$
$$\|x - \hat{x}\|^2 = (-0.2)^2 + (0.4)^2 = 0.04 + 0.16 = \mathbf{0.20}$$

3. **Kiểm chứng bằng tọa độ bị loại bỏ $z_2$:**
$$z_2 = u_2^T(x - \mu) = \frac{1}{\sqrt{5}}\big((-1)(3) + (2)(2)\big) = \frac{1}{\sqrt{5}} \implies z_2^2 = \frac{1}{5} = \mathbf{0.20} = \|x - \hat{x}\|^2 \quad \checkmark$$`,
              },
            ],
          },
        ],
      },
      {
        id: 'fe-ldpca-st2',
        code: 'Dạng 5.2',
        title: 'LDA Fisher 2 Lớp, LDA Đa Lớp & So sánh PCA vs LDA',
        description:
          'Tính trung bình lớp, ma trận S_W và S_B, tìm hướng chiếu tối ưu Fisher, chiếu phân lớp điểm mới, bài toán LDA đa lớp (C lớp) và so sánh PCA vs LDA.',
        methodSteps: [
          String.raw`Tính $m_1, m_2$, hiệu $m_2 - m_1$, ma trận $S_W = S_1 + S_2$ và $S_B = (m_2-m_1)(m_2-m_1)^T$.`,
          String.raw`Nghịch đảo $S_W$ (ma trận $2\times 2$) rồi tính $w = S_W^{-1}(m_2 - m_1)$ và chiếu điểm kiểm tra.`,
          String.raw`Với bài toán $C$ lớp: tính $m = \frac{1}{N}\sum N_k m_k$, $S_B = \sum N_k(m_k-m)(m_k-m)^T$ và giải $S_W^{-1}S_B w = \lambda w$.`,
        ],
        exercises: [
          {
            id: 'fe-ldpca-ex2',
            code: 'LDA-01',
            title: 'Phân tích Biệt tuyến Tính Fisher (LDA) 2 Lớp & Phân lớp Điểm Mới',
            difficulty: 'hard',
            estimatedMinutes: 18,
            tags: ['LDA', 'Fisher Criterion', 'Within-Class Scatter', 'Classification'],
            statement: String.raw`Xét bài toán phân lớp 2 chiều với 2 lớp $C_1$ và $C_2$, mỗi lớp gồm 3 điểm dữ liệu:
- **Lớp $C_1$:** $x_1 = (1, 2)^T,\quad x_2 = (2, 1)^T,\quad x_3 = (3, 3)^T$
- **Lớp $C_2$:** $x_4 = (5, 5)^T,\quad x_5 = (6, 4)^T,\quad x_6 = (7, 6)^T$

Cho một điểm kiểm tra mới $x_{\text{test}} = (4, 3)^T$.`,
            parts: [
              {
                id: 'fe-ldpca-ex2-a',
                label: 'a)',
                prompt: String.raw`Tính vector trung bình $m_1, m_2$ của hai lớp và vector hiệu $m_2 - m_1$.`,
                checkType: 'self_check',
                hint: String.raw`Cộng tọa độ 3 điểm trong từng lớp rồi chia cho $3$.`,
                solution: String.raw`$$m_1 = \frac{1}{3}\left(\begin{pmatrix}1\\2\end{pmatrix} + \begin{pmatrix}2\\1\end{pmatrix} + \begin{pmatrix}3\\3\end{pmatrix}\right) = \mathbf{\begin{pmatrix}2 \\ 2\end{pmatrix}}$$
$$m_2 = \frac{1}{3}\left(\begin{pmatrix}5\\5\end{pmatrix} + \begin{pmatrix}6\\4\end{pmatrix} + \begin{pmatrix}7\\6\end{pmatrix}\right) = \mathbf{\begin{pmatrix}6 \\ 5\end{pmatrix}}$$
$$m_2 - m_1 = \begin{pmatrix}6 - 2 \\ 5 - 2\end{pmatrix} = \mathbf{\begin{pmatrix}4 \\ 3\end{pmatrix}}$$`,
              },
              {
                id: 'fe-ldpca-ex2-b',
                label: 'b)',
                prompt: String.raw`Tính ma trận tán xạ trong lớp $S_W = S_1 + S_2$ và ma trận tán xạ giữa các lớp $S_B = (m_2 - m_1)(m_2 - m_1)^T$.`,
                checkType: 'number',
                expectedValue: 12,
                tolerance: 0.01,
                unitOrFormatHint: 'Nhập định thức det(S_W) để kiểm tra ma trận S_W (số nguyên)',
                hint: String.raw`Tính từng vector độ lệch $d = x_n - m_k$, cộng các tích ngoài $d d^T$ cho $S_1$ và $S_2$.`,
                solution: String.raw`1. **Tính $S_1$ (độ lệch của $C_1$ so với $m_1=(2,2)^T$):**
- $x_1 - m_1 = (-1, 0)^T \implies \begin{pmatrix}1 & 0 \\ 0 & 0\end{pmatrix}$
- $x_2 - m_1 = (0, -1)^T \implies \begin{pmatrix}0 & 0 \\ 0 & 1\end{pmatrix}$
- $x_3 - m_1 = (1, 1)^T \implies \begin{pmatrix}1 & 1 \\ 1 & 1\end{pmatrix}$
$$\implies S_1 = \begin{pmatrix}2 & 1 \\ 1 & 2\end{pmatrix}$$

2. **Tính $S_2$ (độ lệch của $C_2$ so với $m_2=(6,5)^T$):**
Các vector độ lệch giống hệt $C_1$: $(-1,0)^T, (0,-1)^T, (1,1)^T \implies S_2 = \begin{pmatrix}2 & 1 \\ 1 & 2\end{pmatrix}$.

3. **Ma trận tán xạ trong lớp $S_W$:**
$$S_W = S_1 + S_2 = \mathbf{\begin{pmatrix}4 & 2 \\ 2 & 4\end{pmatrix}}, \qquad \det(S_W) = 4(4) - 2(2) = \mathbf{12}$$

4. **Ma trận tán xạ giữa các lớp $S_B$:**
$$S_B = \begin{pmatrix}4 \\ 3\end{pmatrix}\begin{pmatrix}4 & 3\end{pmatrix} = \mathbf{\begin{pmatrix}16 & 12 \\ 12 & 9\end{pmatrix}}$$`,
              },
              {
                id: 'fe-ldpca-ex2-c',
                label: 'c)',
                prompt: String.raw`Tính vector hướng chiếu tối ưu $w = S_W^{-1}(m_2 - m_1)$ (và phiên bản chuẩn hóa đơn vị $\hat{w}$), cùng giá trị cực đại của hàm mục tiêu Fisher $J(w) = \frac{w^T S_B w}{w^T S_W w}$.`,
                checkType: 'number',
                expectedValue: 4.3333,
                tolerance: 0.01,
                unitOrFormatHint: 'Nhập giá trị cực đại J(w) (vd: 4.3333 hoặc 13/3)',
                hint: String.raw`$S_W^{-1} = \frac{1}{12}\begin{pmatrix}4 & -2 \\ -2 & 4\end{pmatrix}$; chú ý $J(w) = (m_2-m_1)^T S_W^{-1}(m_2-m_1) = (m_2-m_1)^T w$.`,
                solution: String.raw`1. **Nghịch đảo $S_W$:**
$$S_W^{-1} = \frac{1}{12}\begin{pmatrix}4 & -2 \\ -2 & 4\end{pmatrix}$$

2. **Vector hướng chiếu Fisher tối ưu $w$:**
$$w = S_W^{-1}(m_2 - m_1) = \frac{1}{12}\begin{pmatrix}4 & -2 \\ -2 & 4\end{pmatrix}\begin{pmatrix}4 \\ 3\end{pmatrix} = \frac{1}{12}\begin{pmatrix}10 \\ 4\end{pmatrix} = \mathbf{\begin{pmatrix}5/6 \\ 1/3\end{pmatrix}} \approx \begin{pmatrix}0.8333 \\ 0.3333\end{pmatrix}$$
Chuẩn hóa đơn vị (cùng phương với $(5, 2)^T$, $\| (5,2) \| = \sqrt{29}$):
$$\hat{w} = \frac{1}{\sqrt{29}}\begin{pmatrix}5 \\ 2\end{pmatrix} \approx \begin{pmatrix}0.9285 \\ 0.3714\end{pmatrix}$$

3. **Giá trị tiêu chuẩn Fisher $J(w)$:**
Ta có $w^T(m_2 - m_1) = \frac{5}{6}(4) + \frac{1}{3}(3) = \frac{10}{3} + 1 = \frac{13}{3}$, và $w^T S_W w = w^T(m_2 - m_1) = \frac{13}{3}$, nên:
$$J(w) = \frac{\big(w^T(m_2 - m_1)\big)^2}{w^T S_W w} = w^T(m_2 - m_1) = \frac{13}{3} \approx \mathbf{4.3333}$$`,
              },
              {
                id: 'fe-ldpca-ex2-d',
                label: 'd)',
                prompt: String.raw`Chiếu hai tâm lớp $m_1, m_2$ và điểm kiểm tra $x_{\text{test}} = (4, 3)^T$ lên vector $w = (5/6,\; 1/3)^T$, rồi phân lớp $x_{\text{test}}$ bằng ngưỡng trung điểm $y_0 = \frac{w^T m_1 + w^T m_2}{2}$.`,
                checkType: 'number',
                expectedValue: 4.3333,
                tolerance: 0.01,
                unitOrFormatHint: 'Nhập tọa độ chiếu y_test = w^T x_test (vd: 4.3333 hoặc 13/3)',
                hint: String.raw`Tính $w^T m_1$, $w^T m_2$, ngưỡng $y_0$ và so sánh với $w^T x_{\text{test}}$.`,
                solution: String.raw`- Chiếu tâm lớp $C_1$: $\tilde{m}_1 = w^T m_1 = \frac{5}{6}(2) + \frac{1}{3}(2) = \frac{7}{3} \approx 2.3333$.
- Chiếu tâm lớp $C_2$: $\tilde{m}_2 = w^T m_2 = \frac{5}{6}(6) + \frac{1}{3}(5) = \frac{20}{3} \approx 6.6667$.
- **Ngưỡng phân lớp trung điểm:**
  $$y_0 = \frac{\tilde{m}_1 + \tilde{m}_2}{2} = \frac{7/3 + 20/3}{2} = \frac{27}{6} = \mathbf{4.50}$$
- **Chiếu điểm kiểm tra $x_{\text{test}} = (4, 3)^T$:**
  $$y_{\text{test}} = w^T x_{\text{test}} = \frac{5}{6}(4) + \frac{1}{3}(3) = \frac{13}{3} \approx \mathbf{4.3333}$$

**Kết luận:** Vì $y_{\text{test}} = 4.3333 < y_0 = 4.50$ (gần $\tilde{m}_1$ hơn $\tilde{m}_2$), ta phân lớp $x_{\text{test}}$ vào **Lớp $C_1$**.`,
              },
            ],
          },
          {
            id: 'fe-ldpca-ex3',
            code: 'LDA-02',
            title: 'LDA Đa Lớp (C = 3), Giới hạn Hạng Ma trận & So sánh PCA vs LDA',
            difficulty: 'medium',
            estimatedMinutes: 15,
            tags: ['Multi-class LDA', 'Rank of SB', 'PCA vs LDA'],
            statement: String.raw`Xét bài toán LDA cho $C = 3$ lớp trong không gian $\mathbb{R}^2$ với kích thước bằng nhau $N_1 = N_2 = N_3 = 10$ và các vector trung bình từng lớp:
$$m_1 = \begin{pmatrix}1 \\ 2\end{pmatrix}, \qquad m_2 = \begin{pmatrix}4 \\ 2\end{pmatrix}, \qquad m_3 = \begin{pmatrix}4 \\ 5\end{pmatrix}$$`,
            parts: [
              {
                id: 'fe-ldpca-ex3-a',
                label: 'a)',
                prompt: String.raw`Tính vector trung bình toàn cục $m$ và ma trận tán xạ giữa các lớp $S_B = \sum_{k=1}^3 N_k (m_k - m)(m_k - m)^T$.`,
                checkType: 'number',
                expectedValue: 60,
                tolerance: 0.01,
                unitOrFormatHint: 'Nhập phần tử đường chéo S_B(1,1) (số nguyên)',
                hint: String.raw`$m = \frac{m_1 + m_2 + m_3}{3} = (3, 3)^T$. Sau đó tính từng tích ngoài nhân $10$.`,
                solution: String.raw`1. **Vector trung bình toàn cục:**
$$m = \frac{10 m_1 + 10 m_2 + 10 m_3}{30} = \frac{1}{3}\begin{pmatrix}1+4+4 \\ 2+2+5\end{pmatrix} = \mathbf{\begin{pmatrix}3 \\ 3\end{pmatrix}}$$

2. **Tính các độ lệch $m_k - m$ và tích ngoài:**
- $m_1 - m = (-2, -1)^T \implies (m_1-m)(m_1-m)^T = \begin{pmatrix}4 & 2 \\ 2 & 1\end{pmatrix}$
- $m_2 - m = (1, -1)^T \implies (m_2-m)(m_2-m)^T = \begin{pmatrix}1 & -1 \\ -1 & 1\end{pmatrix}$
- $m_3 - m = (1, 2)^T \implies (m_3-m)(m_3-m)^T = \begin{pmatrix}1 & 2 \\ 2 & 4\end{pmatrix}$

3. **Ma trận $S_B$:**
$$S_B = 10 \left[\begin{pmatrix}4 & 2 \\ 2 & 1\end{pmatrix} + \begin{pmatrix}1 & -1 \\ -1 & 1\end{pmatrix} + \begin{pmatrix}1 & 2 \\ 2 & 4\end{pmatrix}\right] = 10\begin{pmatrix}6 & 3 \\ 3 & 6\end{pmatrix} = \mathbf{\begin{pmatrix}60 & 30 \\ 30 & 60\end{pmatrix}}$$`,
              },
              {
                id: 'fe-ldpca-ex3-b',
                label: 'b)',
                prompt: String.raw`Chứng minh tổng quát rằng $\text{rank}(S_B) \le C - 1$, từ đó xác định số chiều tối đa $M_{\max}$ mà LDA có thể giữ lại cho (i) bài toán trên ($C=3, D=2$) và (ii) bài toán $C=3$ lớp trong không gian $D = 10$ chiều.`,
                checkType: 'number',
                expectedValue: 2,
                tolerance: 0.001,
                unitOrFormatHint: 'Nhập số chiều tối đa M_max khi C = 3, D = 10 (số nguyên)',
                hint: String.raw`Sử dụng ràng buộc tuyến tính $\sum_{k=1}^C N_k (m_k - m) = 0$.`,
                solution: String.raw`**1. Chứng minh $\text{rank}(S_B) \le C - 1$:**
- Ma trận $S_B = \sum_{k=1}^C N_k (m_k - m)(m_k - m)^T$ là tổng của $C$ ma trận hạng 1.
- Tuy nhiên $C$ vector $(m_k - m)$ không độc lập tuyến tính vì chúng thỏa ràng buộc:
  $$\sum_{k=1}^C N_k (m_k - m) = \sum_{k=1}^C N_k m_k - N m = 0$$
- Do đó không gian cột của $S_B$ được sinh bởi tối đa $C - 1$ vector độc lập tuyến tính $\implies \text{rank}(S_B) \le \min(D,\; C - 1)$.
- Kéo theo $S_W^{-1}S_B$ có tối đa $\min(D, C-1)$ trị riêng khác $0$, nên số chiều tối đa LDA chiếu xuống được là $M_{\max} = \min(D,\; C - 1)$.

**2. Áp dụng:**
- Khi $C = 3, D = 2$: $M_{\max} = \min(2, 3-1) = \mathbf{2}$ chiều.
- Khi $C = 3, D = 10$: $M_{\max} = \min(10, 3-1) = \mathbf{2}$ chiều (dù không gian gốc tới 10 chiều!).`,
              },
              {
                id: 'fe-ldpca-ex3-c',
                label: 'c)',
                prompt: String.raw`Giả sử ma trận tán xạ trong lớp là $S_W = 10 I_2$. Lập phương trình trị riêng tổng quát $S_W^{-1} S_B w = \lambda w$ và tìm hai trị riêng $\lambda_1 > \lambda_2$ cùng hướng chiếu phân biệt mạnh nhất $w_1$.`,
                checkType: 'number',
                expectedValue: 9,
                tolerance: 0.01,
                unitOrFormatHint: 'Nhập trị riêng lớn nhất λ_1 (số nguyên)',
                hint: String.raw`Tính $S_W^{-1} S_B = \frac{1}{10} S_B = \begin{pmatrix}6 & 3 \\ 3 & 6\end{pmatrix}$ rồi giải $\det(\cdot - \lambda I) = 0$.`,
                solution: String.raw`1. **Tính ma trận $M = S_W^{-1} S_B$:**
$$S_W^{-1} S_B = \frac{1}{10}\begin{pmatrix}60 & 30 \\ 30 & 60\end{pmatrix} = \begin{pmatrix}6 & 3 \\ 3 & 6\end{pmatrix}$$

2. **Giải phương trình trị riêng:**
$$\det\begin{pmatrix}6 - \lambda & 3 \\ 3 & 6 - \lambda\end{pmatrix} = (6 - \lambda)^2 - 9 = 0 \iff 6 - \lambda = \pm 3$$
$$\implies \mathbf{\lambda_1 = 9}, \qquad \mathbf{\lambda_2 = 3}$$

3. **Hướng chiếu phân biệt mạnh nhất $w_1$ (ứng với $\lambda_1 = 9$):**
$$\begin{pmatrix}-3 & 3 \\ 3 & -3\end{pmatrix}\begin{pmatrix}a \\ b\end{pmatrix} = 0 \implies a = b \implies w_1 = \frac{1}{\sqrt{2}}\begin{pmatrix}1 \\ 1\end{pmatrix}$$`,
              },
              {
                id: 'fe-ldpca-ex3-d',
                label: 'd)',
                prompt: String.raw`So sánh toàn diện **PCA vs LDA** theo 4 tiêu chí (có giám sát hay không, mục tiêu tối ưu, số chiều tối đa, và mô tả một tình huống hình học trong đó PCA thất bại khi phân lớp còn LDA thành công).`,
                checkType: 'self_check',
                hint: String.raw`Hình dung hai đám mây điểm hình điếu xì gà dài đặt song song sát nhau: phương dài nhất là phương PCA chọn nhưng chiếu lên đó hai lớp bị đè chồng lên nhau!`,
                solution: String.raw`**1. So sánh theo 3 tiêu chí chính:**
- **Loại học:** PCA là **Unsupervised** (bỏ qua nhãn); LDA là **Supervised** (tận dụng nhãn lớp $C_k$).
- **Mục tiêu toán học:** PCA cực đại hóa **phương sai toàn cục** $u^T S u$; LDA cực đại hóa **tỷ số tách biệt giữa lớp / tán xạ trong lớp** $\frac{w^T S_B w}{w^T S_W w}$.
- **Số chiều tối đa:** PCA giữ tối đa $D$ chiều; LDA giữ tối đa $\min(D, C - 1)$ chiều.

**2. Tình huống PCA thất bại còn LDA thành công:**
Xét hai lớp dữ liệu hình dải dài (elip dẹt) nằm **song song và rất gần nhau** (vd dọc trục $x_1$, lệch nhau nhỏ theo trục $x_2$).
- **PCA** chỉ nhìn phương sai toàn cục nên chọn trục dài $x_1$: khi chiếu lên $x_1$, toàn bộ điểm của hai lớp **chồng khít lên nhau**, mất khả năng phân lớp!
- **LDA** nhìn vào nhãn lớp nên chọn trục vuông góc $x_2$ (nơi khoảng cách tâm lớn hơn độ dày của hai dải), tách sạch hai lớp gần như hoàn hảo!`,
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHỦ ĐỀ 6: GENERATIVE MODELS (MÔ HÌNH SINH)
  // =========================================================================
  {
    id: 'fe-generative',
    order: 6,
    shortTitle: 'Generative Models',
    title: 'Generative Models (Mô Hình Sinh: Naive Bayes, Gaussian NB & HMM)',
    englishTitle: 'Joint Distribution P(X,Y), Naive Bayes + Smoothing, Gaussian NB & HMM (Forward/Viterbi)',
    badge: 'Dạng 6',
    accentColor: 'rose',
    relatedModuleIds: ['m04', 'm08'],
    examWeightNote: 'Trọng tâm Mô hình Sinh P(X, Y): Naive Bayes rời rạc + m-estimate/Laplace, Gaussian Naive Bayes liên tục, và Hidden Markov Model (Forward α_t, Viterbi v_t, học MLE/EM).',
    summary:
      'Tổng hợp đầy đủ họ Mô hình Sinh trong chương trình: cơ chế mô hình hóa phân phối đồng thời P(X,Y) = P(Y)P(X|Y) và khả năng sinh mẫu, Naive Bayes rời rạc & làm mượt Laplace/m-estimate, Gaussian Naive Bayes cho đặc trưng liên tục, và Mô hình Markov Ẩn (HMM) với Forward & Viterbi.',
    examTips: [
      String.raw`Luôn nhấn mạnh định nghĩa cốt lõi khi trả lời tự luận: **Generative Model** học **phân phối đồng thời $P(X, Y) = P(Y)P(X \mid Y)$**, từ đó vừa suy diễn $P(Y \mid X)$ bằng Bayes vừa có thể **sinh ra mẫu dữ liệu $(x, y)$ mới**!`,
      String.raw`Trong Naive Bayes rời rạc, kiểm tra xem có xác suất nào bằng $0$ không (*Zero-Frequency Problem*) để áp dụng **m-estimate** $\frac{n_c + mp}{n + m}$ (Laplace smoothing là trường hợp $p = \frac{1}{V_i}, m = V_i \implies \frac{n_c + 1}{n + V_i}$).`,
      String.raw`Trong HMM, kẻ rõ bảng $\alpha_t(s)$ cho **Forward** (dùng phép **CỘNG $\sum$**) và bảng $(v_t(s), \psi_t(s))$ cho **Viterbi** (dùng phép **MAX** kèm con trỏ truy vết ngược!).`,
    ],
    commonTraps: [
      String.raw`Khi áp dụng Laplace smoothing cho biến **nhị phân** ($V = 2$, nhận giá trị $0$ hoặc $1$), mẫu số cộng $2$ ($\frac{n_c + 1}{n + 2}$), không phải cộng số lượng đặc trưng hay số lớp!`,
      String.raw`Trong HMM Forward/Viterbi, quên nhân xác suất phát xạ $p(x_t \mid y_t)$ ở bước $t$, hoặc lấy nhầm $\arg\max_s \alpha_t(s)$ từng bước làm đường đi Viterbi.`,
      String.raw`Nhầm Naive Bayes thành Discriminative Model chỉ vì nó dùng để phân lớp — Naive Bayes là **Generative Model** vì nó ước lượng $P(C)$ và $P(X_i \mid C)$ tạo nên $P(C, X)$.`,
    ],
    theoryBlocks: [
      {
        id: 'fe-gen-t1',
        title: '1. Mô hình Sinh (Generative Model) là gì? Hiểu qua câu chuyện Họa sĩ!',
        intuition: String.raw`Giả sử bạn cần phân biệt tranh do **Van Gogh** vẽ hay **Picasso** vẽ. Cách tiếp cận của **Mô hình Sinh (Generative Model)** giống như một học trò chịu khó: nó học thuộc **cách tự vẽ tranh** theo phong cách của từng họa sĩ ($P(X \mid \text{Van Gogh})$ và $P(X \mid \text{Picasso})$), cùng tỷ lệ tranh của mỗi người ($P(Y)$).
Khi cầm một bức tranh lạ $X$, nó hỏi: *"Nếu là Van Gogh thì xác suất vẽ ra bức này là bao nhiêu? Nếu là Picasso thì bao nhiêu?"* — ai có xác suất cao hơn thì chọn người đó! Và vì đã biết quy luật vẽ tranh, **nó còn có thể tự sáng tác (sinh ra) một bức tranh giả lập mới**!`,
        content: String.raw`### Hai đặc trưng nhận diện mọi Mô hình Sinh
Một mô hình là **Generative Model** khi nó học **phân phối đồng thời $P(X, Y)$** bằng cách học hai mảnh ghép:
$$P(X, Y) = \underbrace{P(Y)}_{\text{Tỷ lệ từng lớp (Prior)}} \times \underbrace{P(X \mid Y)}_{\text{Cách mỗi lớp tạo ra dữ liệu (Likelihood)}}$$
1. **Cách phân lớp (dùng Định lý Bayes):**
   $$P(Y = y \mid X = x) = \frac{P(Y=y)\, P(X=x \mid Y=y)}{P(X)} \implies \hat{y} = \arg\max_y \; P(Y=y)\, P(X=x \mid Y=y)$$
2. **Cách sinh dữ liệu mới (Sampling):** (i) Rút ngẫu nhiên 1 nhãn lớp $y \sim P(Y)$; (ii) Từ nhãn $y$ đó, rút mẫu dữ liệu $x \sim P(X \mid Y = y)$.

*(Trong khóa học ML, 3 Mô hình Sinh tiêu biểu nhất là: **Naive Bayes**, **Bayesian Network**, và **Hidden Markov Model — HMM**!)*`,
        examSummary: String.raw`Hễ nhắc **Generative Model**, viết ngay 2 câu vàng: (1) Học **phân phối đồng thời $P(X, Y) = P(Y)P(X\mid Y)$**; (2) Vừa phân lớp được qua Bayes, vừa **sinh được dữ liệu $(x, y)$ mới**!`,
      },
      {
        id: 'fe-gen-t2',
        title: '2. Naive Bayes (Rời rạc, Làm mượt Laplace & Gaussian Liên tục)',
        intuition: String.raw`Nếu một email có $1{,}000$ từ vựng nhị phân, để đếm xác suất đồng thời $P(X_1, X_2, \dots, X_{1000} \mid \text{Spam})$ ta cần $2^{1000}$ ô nhớ — nhiều hơn số nguyên tử trong vũ trụ!
**Naive Bayes** đưa ra một giả định cực kỳ "ngây thơ" (nhưng lại chạy siêu hiệu quả!): *"Một khi đã biết email là Spam rồi, thì việc xuất hiện từ Free, từ Win hay dấu !!! coi như **độc lập nhau hoàn toàn** — chỉ cần nhân xác suất từng từ riêng rẽ lại là xong!"*`,
        content: String.raw`### Công thức Naive Bayes (Giảm từ hàm mũ xuống phép nhân đơn giản!)
Giả định độc lập có điều kiện: $X_i \perp X_{-i} \mid C \implies$
$$P(C, X_1, \dots, X_D) = P(C) \prod_{i=1}^D P(X_i \mid C)$$

### Vấn đề "Xác suất bằng 0" (Zero-Frequency) & Cách chữa bằng Làm mượt (Smoothing)
- **Lỗi chết người:** Giả sử từ "Win" chưa bao giờ xuất hiện trong các email Bình thường (Ham) ở tập huấn luyện nhỏ $\implies P(\text{Win}=1 \mid \text{Ham}) = 0/n = 0$. Khi nhân vào tích $P(\text{Ham})\prod P(x_i \mid \text{Ham})$, **chỉ 1 số 0 sẽ xóa sổ toàn bộ cả tích về 0**!
- **Cách chữa (m-estimate / Laplace smoothing):** Cộng thêm một ít "số lần xuất hiện ảo" vào tử và mẫu để không bao giờ có xác suất bằng $0$:
  $$\hat{P}(X_i = v \mid C = c) = \frac{n_{c, v} + m p}{n_c + m}$$
  - $n_{c, v}$: số mẫu lớp $c$ mang giá trị $X_i = v$; $\;n_c$: tổng số mẫu thuộc lớp $c$.
  - $V_i$: số giá trị có thể có của thuộc tính $X_i$ (vd nhị phân $0/1$ thì $V_i = 2$; thời tiết Nắng/Mưa/Mây thì $V_i = 3$).
  - **Laplace smoothing (hay dùng nhất):** Chọn $p = \frac{1}{V_i}$ và $m = V_i \implies \mathbf{\hat{P}(X_i = v \mid C = c) = \dfrac{n_{c, v} + 1}{n_c + V_i}}$ (*cộng 1 vào tử, cộng số giá trị $V_i$ vào mẫu!*).

### Khi đặc trưng là số thực liên tục: Gaussian Naive Bayes
Nếu $X_i$ là chiều cao, cân nặng, nhiệt độ (không đếm từng giá trị rời rạc được), ta giả sử trong mỗi lớp $c$, $X_i$ tuân theo **phân phối Chuẩn (hình chuông Gauss)** $\mathcal{N}(\mu_{c,i}, \sigma_{c,i}^2)$:
$$p(x_i \mid C = c) = \frac{1}{\sqrt{2\pi\sigma_{c,i}^2}} \exp\!\left(-\frac{(x_i - \mu_{c,i})^2}{2\sigma_{c,i}^2}\right)$$
*(Trong đó $\mu_{c,i}$ và $\sigma_{c,i}^2$ chỉ đơn giản là trung bình và phương sai của cột $X_i$ tính riêng trên các mẫu thuộc lớp $c$!)*`,
        miniExample: String.raw`Giả sử $P(\text{Spam}) = 0.4,\; P(\text{Ham}) = 0.6$, một email có 2 từ "Free" và "Win" với $P(\text{Free}\mid\text{Spam})=0.7,\; P(\text{Win}\mid\text{Spam})=0.6$ và $P(\text{Free}\mid\text{Ham})=0.1,\; P(\text{Win}\mid\text{Ham})=0.05$:
- Điểm Spam (chưa chuẩn hóa): $0.4 \times 0.7 \times 0.6 = \mathbf{0.168}$.
- Điểm Ham (chưa chuẩn hóa): $0.6 \times 0.1 \times 0.05 = \mathbf{0.003}$.
- Chuẩn hóa: $P(\text{Spam} \mid x) = \frac{0.168}{0.168 + 0.003} \approx \mathbf{98.2\%}$ $\implies$ chắc chắn là **Spam**!`,
        formulas: [
          {
            label: 'Naive Bayes & Laplace / m-estimate Smoothing',
            latex: String.raw`c_{\text{NB}} = \arg\max_c P(c)\prod_{i=1}^D P(x_i \mid c), \qquad \hat{P}_{\text{Laplace}}(X_i=v \mid c) = \frac{n_{c, v} + 1}{n_c + V_i}`,
            meaning: String.raw`Chú ý với thuộc tính nhị phân ($V_i = 2$), mẫu số cộng $2$: $\frac{n_{c,v}+1}{n_c + 2}$.`,
          },
        ],
        examSummary: String.raw`Naive Bayes giả định $X_i \perp X_{-i} \mid C$ nên tính cực nhanh; nhớ thuộc công thức chống Zero-Frequency $\frac{n_{c,v}+mp}{n_c+m}$ (Laplace là $\frac{n_{c,v}+1}{n_c+V_i}$).`,
      },
      {
        id: 'fe-gen-t3',
        title: '3. Hidden Markov Model (HMM) — Forward (Cộng) vs Viterbi (Max) cực dễ hiểu!',
        intuition: String.raw`Hãy tưởng tượng bạn sống ở Sài Gòn nhưng bị nhốt trong phòng kín không cửa sổ — bạn **không nhìn thấy thời tiết bên ngoài** (*trạng thái ẩn $Y$: Nắng hay Mưa*), bạn **chỉ nhìn thấy hành động của người bạn cùng phòng** mỗi ngày (*quan sát $X$: đi bộ hay ở nhà*).
- **Trạng thái ẩn $Y_t$** chuyển theo ngày (hôm nay Nắng thì mai dễ Nắng tiếp $\to$ ma trận chuyển tiếp **$A$**).
- **Quan sát $X_t$** phụ thuộc thời tiết hôm đó (trời Mưa thì bạn dễ ở nhà $\to$ ma trận phát xạ **$B$**).

**HMM chỉ có 2 thuật toán tính tay siêu giống nhau** — chỉ khác đúng **1 dấu duy nhất**:
- **Forward ($\alpha_t$):** Dùng phép **CỘNG ($\sum$)** mọi con đường đổ về để hỏi *"Tổng xác suất xảy ra chuỗi quan sát này là bao nhiêu?"*.
- **Viterbi ($v_t$):** Thay phép cộng thành phép **LẤY MAX ($\max$)** và cắm mũi tên chỉ ngược (**backpointer**) để hỏi *"Kịch bản thời tiết nào là khả dĩ nhất?"*!`,
        content: String.raw`### Bộ 3 tham số & 2 giả định đơn giản hóa của HMM $\lambda = (\pi, A, B)$
- **$\pi_s = P(y_1 = s)$:** Xác suất khởi đầu ở trạng thái $s$ ngày đầu tiên.
- **$A_{s' s} = P(y_t = s \mid y_{t-1} = s')$:** Xác suất chuyển từ trạng thái $s'$ hôm qua sang $s$ hôm nay.
- **$B_s(x_t) = P(x_t \mid y_t = s)$:** Xác suất phát ra quan sát $x_t$ khi đang ở trạng thái $s$.
- **2 giả định cốt lõi:** (1) *Markov bậc 1:* $y_t$ chỉ phụ thuộc $y_{t-1}$ ngay trước nó; (2) *Độc lập phát xạ:* $x_t$ chỉ phụ thuộc $y_t$ cùng ngày.

### Cách kẻ bảng chạy tay Forward và Viterbi (Không bao giờ nhầm!)
1. **Ngày 1 ($t = 1$) — Khởi tạo GIỐNG HỆT NHAU cho cả Forward & Viterbi:**
   $$\alpha_1(s) = v_1(s) = \pi_s \cdot B_s(x_1)$$
   *(Chỉ cần lấy xác suất khởi đầu nhân xác suất phát ra quan sát ngày 1!)*
2. **Ngày $t = 2, 3, \dots, T$ — Khác nhau duy nhất $\sum$ vs $\max$:**
   - **Forward:** $\alpha_t(s) = B_s(x_t) \times \mathbf{\sum_{s'}} \Big[\alpha_{t-1}(s') \cdot A_{s' s}\Big]$
     $\implies$ Hết ngày $T$, **CỘNG** cột cuối lại ra xác suất chuỗi quan sát: $P(X \mid \lambda) = \sum_s \alpha_T(s)$.
   - **Viterbi:** $v_t(s) = B_s(x_t) \times \mathbf{\max_{s'}} \Big[v_{t-1}(s') \cdot A_{s' s}\Big]$, và ghi lại $\psi_t(s) = s'$ thắng cuộc!
     $\implies$ Hết ngày $T$, chọn ô có $v_T(s)$ **LỚN NHẤT** rồi lần ngược mũi tên $\psi_t$ về ngày 1 ra chuỗi $Y^*$!
3. **Huấn luyện (Learning) HMM:**
   - Nếu có sẵn chuỗi gắn nhãn $(Y, X)$: chỉ việc **đếm tần suất MLE**!
   - Nếu chỉ có chuỗi quan sát $X$ (không có nhãn): dùng thuật toán lặp kiểu EM gọi là **Baum–Welch (Forward–Backward)** hoặc **Viterbi Training**.`,
        miniExample: String.raw`Trời Nắng ($S$)/Mưa ($R$) có $\pi=(0.6, 0.4)$, phát xạ Đi bộ ($W$): $P(W|S)=0.8,\; P(W|R)=0.2$.
- Ngày 1 thấy Đi bộ ($x_1 = W$):
  - $\alpha_1(S) = v_1(S) = 0.6 \times 0.8 = \mathbf{0.48}$
  - $\alpha_1(R) = v_1(R) = 0.4 \times 0.2 = \mathbf{0.08}$
- Sang ngày 2, mỗi trạng thái nhận 2 mũi tên đi tới từ $S$ và từ $R$: **Forward cộng 2 nhánh**, **Viterbi chọn nhánh lớn hơn**, rồi nhân thêm xác suất phát xạ ngày 2!`,
        formulas: [
          {
            label: 'Forward (Tổng ∑) vs Viterbi (Cực đại max) — Độ phức tạp O(N²T)',
            latex: String.raw`\alpha_t(s) = B_s(x_t)\sum_{s'} A_{s's}\alpha_{t-1}(s'), \qquad v_t(s) = B_s(x_t)\max_{s'}\big[A_{s's} v_{t-1}(s')\big]`,
            meaning: String.raw`Quy hoạch động giảm độ phức tạp từ vét cạn hàm mũ $O(T N^T)$ xuống chỉ còn đa thức $O(N^2 T)$!`,
          },
        ],
        examSummary: String.raw`Nhớ 3 điểm thi HMM: (1) 2 giả định Markov bậc 1 & độc lập phát xạ; (2) Forward dùng $\sum$ tính $P(X\mid\lambda)$, Viterbi dùng $\max$ + backpointer tìm chuỗi $Y^*$; (3) Không được lấy $\arg\max_s \alpha_t(s)$ của Forward để thay cho Viterbi!`,
      },
    ],
    theoryQA: [
      {
        id: 'fe-gen-qa1',
        tag: 'Hay ra ý a)',
        question: String.raw`Định nghĩa **Mô hình Sinh (Generative Model)** và mô tả 2 năng lực chính của nó (phân lớp qua Bayes & sinh mẫu mới). Nêu công thức phân phối đồng thời của **Naive Bayes** và **HMM**.`,
        modelAnswer: String.raw`- **Định nghĩa:** Generative Model học **phân phối xác suất đồng thời** $P(X, Y) = P(Y)\, P(X \mid Y)$ (mô tả đầy đủ cơ chế dữ liệu $X$ được sinh ra từ mỗi lớp $Y$).
- **Hai năng lực chính:**
  1. *Phân lớp (MAP via Bayes):* $\hat{y} = \arg\max_y P(Y=y \mid X=x) = \arg\max_y P(Y=y)\, P(X=x \mid Y=y)$.
  2. *Sinh dữ liệu mới (Sampling):* Lấy mẫu nhãn $y \sim P(Y)$, sau đó sinh dữ liệu $x \sim P(X \mid Y=y)$.
- **Hai ví dụ cốt lõi:**
  - *Naive Bayes:* $P(C, X_1, \dots, X_D) = P(C)\prod_{i=1}^D P(X_i \mid C)$.
  - *HMM:* $P(Y_{1:T}, X_{1:T}) = P(y_1)P(x_1 \mid y_1)\prod_{t=2}^T P(y_t \mid y_{t-1}) P(x_t \mid y_t)$.`,
      },
      {
        id: 'fe-gen-qa2',
        tag: 'Hay ra ý b)',
        question: String.raw`Giải thích giả định "ngây thơ" của **Naive Bayes**, nêu nguyên nhân gây ra **Zero-Frequency Problem** và viết công thức **m-estimate / Laplace smoothing** để khắc phục.`,
        modelAnswer: String.raw`- **Giả định ngây thơ (Conditional Independence):** Mọi đặc trưng $X_i$ độc lập có điều kiện với các đặc trưng còn lại khi đã biết nhãn lớp $C$: $X_i \perp X_{-i} \mid C$. Nhờ đó số tham số giảm từ hàm mũ $O(K\cdot V^D)$ xuống tuyến tính $O(K\cdot D\cdot V)$.
- **Zero-Frequency Problem:** Nếu một giá trị thuộc tính $x_i$ chưa từng xuất hiện cùng lớp $c$ trong tập huấn luyện ($n_{c,i} = 0$), ước lượng MLE cho $P(x_i \mid c) = 0$, làm **toàn bộ tích hậu nghiệm $P(c)\prod P(x_j\mid c)$ bị triệt tiêu về $0$** bất chấp các thuộc tính khác ủng hộ mạnh.
- **Khắc phục bằng m-estimate / Laplace smoothing:**
  $$\hat{P}(X_i = v \mid C = c) = \frac{n_{c, v} + m p}{n_c + m}$$
  Trong đó $p = 1/V_i$ là xác suất tiên nghiệm đều, $m$ là cỡ mẫu tương đương (khi $m = V_i \implies$ Laplace smoothing $\frac{n_{c,v}+1}{n_c + V_i}$).`,
      },
      {
        id: 'fe-gen-qa3',
        tag: 'Hay ra ý a)',
        question: String.raw`Phát biểu **2 giả định độc lập cốt lõi** và **3 bài toán kinh điển** (Evaluation, Decoding, Learning) của **Hidden Markov Model (HMM)** cùng thuật toán giải tương ứng.`,
        modelAnswer: String.raw`- **Hai giả định độc lập:**
  1. *Markov bậc 1:* $P(y_t \mid y_1, \dots, y_{t-1}) = P(y_t \mid y_{t-1})$ (trạng thái hiện tại chỉ phụ thuộc trạng thái ngay trước nó).
  2. *Độc lập phát xạ (Output Independence):* $P(x_t \mid y_{1:T}, x_{-t}) = P(x_t \mid y_t)$ (quan sát $x_t$ chỉ phụ thuộc trạng thái $y_t$).
- **Ba bài toán kinh điển của HMM $\lambda = (\pi, A, B)$:**
  1. *Evaluation* (tính $P(X \mid \lambda)$): **Thuật toán Forward** (độ phức tạp $O(N^2 T)$).
  2. *Decoding* (tìm chuỗi trạng thái tối ưu $Y^* = \arg\max_Y P(Y \mid X)$): **Thuật toán Viterbi** ($O(N^2 T)$).
  3. *Learning* (học $\pi, A, B$): có nhãn $\to$ đếm tần suất **MLE**; không nhãn $\to$ **Baum–Welch (EM)** dùng Forward–Backward ($\alpha_t, \beta_t$) hoặc Viterbi Training.`,
      },
      {
        id: 'fe-gen-qa4',
        tag: 'So sánh',
        question: String.raw`So sánh thuật toán **Forward** và **Viterbi** trong HMM. Tại sao **không thể dùng kết quả $\alpha_t$ của Forward** để tìm đường đi tối ưu của Viterbi?`,
        modelAnswer: String.raw`- **Giống nhau:** Cùng sử dụng Quy hoạch động với độ phức tạp $O(N^2 T)$ và bước khởi tạo giống nhau ($\alpha_1(s) = v_1(s) = \pi_s B_s(x_1)$).
- **Khác nhau cốt lõi:** Forward dùng phép **TỔNG ($\sum$)** qua mọi đường đi tiền tố để tính xác suất biên $P(X\mid \lambda)$; Viterbi dùng phép **CỰC ĐẠI ($\max$)** kèm lưu con trỏ truy vết (**backpointer $\psi_t$**) để tìm 1 đường đi mạnh nhất $Y^*$.
- **Tại sao không dùng Forward thay Viterbi:** (1) Một trạng thái gom nhiều đường đi yếu có thể có tổng $\alpha_t$ lớn hơn trạng thái chứa đường đi đơn lẻ tốt nhất $v_t$; (2) Chọn $\arg\max_s \alpha_t(s)$ độc lập ở từng bước có thể tạo ra chuyển tiếp bất khả thi $P(y_t \mid y_{t-1}) = 0$; (3) Forward không lưu backpointer để truy vết ngược.`,
      },
      {
        id: 'fe-gen-qa5',
        tag: 'Hay ra ý b)',
        question: String.raw`Khi áp dụng HMM cho bài toán **Nhận dạng thực thể tên (NER)**, **ký hiệu BIO** là gì và tại sao cần dùng BIO thay vì chỉ gắn nhãn đơn như PER, ORG, LOC?`,
        modelAnswer: String.raw`- **Ký hiệu BIO:** Mỗi loại thực thể được tách thành nhãn bắt đầu **B-** (Beginning) và nhãn bên trong **I-** (Inside), cộng thêm nhãn **O** (Outside — không phải thực thể), vd {B-PER, I-PER, B-ORG, I-ORG, B-LOC, I-LOC, O}.
- **Lý do cần BIO:** Với thực thể đa từ (vd *"John von Neumann"*: B-PER, I-PER, I-PER), nếu chỉ gắn nhãn đơn PER thì khi hai tên người đứng cạnh nhau sẽ bị gộp nhầm thành 1 thực thể duy nhất; chuẩn BIO phân tách rạch ròi ranh giới bắt đầu và phần tiếp nối của từng cụm thực thể!`,
      },
    ],
    subTypes: [
      {
        id: 'fe-gen-st0',
        code: 'Dạng 6.0',
        title: 'Chuẩn đề thi kết hợp: Ý a, b Lý thuyết Mô hình Sinh → Ý c Tính NB, Ý d Tính HMM',
        description:
          'Cấu trúc chuẩn 4 ý bao quát cả Naive Bayes và HMM: a, b lý thuyết Generative Model & Zero-Frequency/Smoothing; c tính phân lớp Naive Bayes; d chạy tay 2 bước Forward HMM.',
        methodSteps: [
          String.raw`Ý a), b): Định nghĩa rõ $P(X, Y) = P(Y)P(X\mid Y)$, viết 2 công thức joint (NB & HMM), giải thích Zero-Frequency & Laplace/m-estimate.`,
          String.raw`Ý c), d): Tính hậu nghiệm chuẩn hóa Naive Bayes; chạy quy hoạch động Forward $t=1 \to t=2$ rồi cộng tổng $P(o_1, o_2 \mid \lambda)$.`,
        ],
        exercises: [
          {
            id: 'fe-gen-ex4',
            code: 'GEN-04',
            title: 'Đề chuẩn 4 ý (a, b Lý thuyết Generative Models → c Tính Naive Bayes, d Tính HMM Forward)',
            difficulty: 'medium',
            estimatedMinutes: 16,
            tags: ['Ý a,b Lý thuyết', 'Generative Models', 'Naive Bayes', 'HMM Forward'],
            statement: String.raw`Xét họ **Mô hình Sinh (Generative Models)** với hai đại diện tiêu biểu là **Naive Bayes** và **Hidden Markov Model (HMM)**.
Trong các ý tính toán c) và d):
- **Cho ý c) (Naive Bayes chẩn đoán bệnh $D \in \{\text{Yes}, \text{No}\}$):** Tiên nghiệm $P(\text{Yes})=0.2,\; P(\text{No})=0.8$; hai triệu chứng nhị phân Sốt ($F$) và Ho ($C$) có $P(F=1\mid \text{Yes})=0.9,\; P(C=1\mid \text{Yes})=0.8$ và $P(F=1\mid \text{No})=0.1,\; P(C=1\mid \text{No})=0.2$.
- **Cho ý d) (HMM 2 trạng thái $\{A, B\}$):** $\pi(A)=0.5,\; \pi(B)=0.5$; chuyển tiếp $P(A\mid A)=0.8,\; P(B\mid A)=0.2,\; P(A\mid B)=0.3,\; P(B\mid B)=0.7$; phát xạ tại 2 bước $P(o_1\mid A)=0.6,\; P(o_1\mid B)=0.4$ và $P(o_2\mid A)=0.2,\; P(o_2\mid B)=0.8$.`,
            parts: [
              {
                id: 'fe-gen-ex4-a',
                label: 'a)',
                kind: 'theory',
                prompt: String.raw`Định nghĩa **Mô hình Sinh (Generative Model)** và mô tả cách mô hình này vừa phân lớp vừa sinh dữ liệu mới. Viết công thức phân phối đồng thời $P(X, Y)$ của **Naive Bayes** và **HMM**.`,
                checkType: 'self_check',
                hint: String.raw`Nhấn mạnh $P(X, Y) = P(Y)P(X \mid Y)$, lấy mẫu 2 bước để sinh dữ liệu, và dùng Bayes để phân lớp.`,
                solution: String.raw`- **Định nghĩa:** Mô hình Sinh ước lượng **phân phối đồng thời** $P(X, Y) = P(Y)\, P(X \mid Y)$ giữa đầu vào $X$ và nhãn $Y$.
- **Phân lớp:** Áp dụng Định lý Bayes $\hat{y} = \arg\max_y P(Y=y)\, P(X=x \mid Y=y)$.
- **Sinh mẫu mới:** Rút nhãn $y \sim P(Y)$, rồi rút dữ liệu $x \sim P(X \mid Y=y)$.
- **Hai công thức phân phối đồng thời:**
  1. *Naive Bayes:* $P(C, X_1, \dots, X_D) = P(C)\prod_{i=1}^D P(X_i \mid C)$.
  2. *HMM:* $P(Y_{1:T}, X_{1:T}) = P(y_1)P(x_1 \mid y_1)\prod_{t=2}^T P(y_t \mid y_{t-1}) P(x_t \mid y_t)$.`,
              },
              {
                id: 'fe-gen-ex4-b',
                label: 'b)',
                kind: 'theory',
                prompt: String.raw`Giải thích giả định độc lập có điều kiện trong **Naive Bayes**, nguyên nhân xảy ra **Zero-Frequency Problem**, và công thức làm mượt **m-estimate / Laplace smoothing** dùng để khắc phục.`,
                checkType: 'self_check',
                hint: String.raw`$X_i \perp X_{-i} \mid C$; một xác suất bằng $0$ kéo cả tích về $0$; công thức $\frac{n_{c,v}+mp}{n_c+m}$.`,
                solution: String.raw`- **Giả định "ngây thơ":** Khi đã biết lớp $C$, các đặc trưng $X_1, \dots, X_D$ độc lập với nhau ($X_i \perp X_{-i} \mid C$). Điều này giúp giảm bùng nổ tham số dù trong thực tế các đặc trưng thường vẫn có tương quan.
- **Zero-Frequency Problem:** Nếu một giá trị thuộc tính không xuất hiện trong tập huấn luyện của lớp $c$, ước lượng tần suất $n_{c,v}/n_c = 0$ sẽ xóa sổ toàn bộ tích hậu nghiệm $P(c)\prod P(x_i\mid c) = 0$.
- **Công thức m-estimate / Laplace smoothing:**
  $$\hat{P}(X_i = v \mid C = c) = \frac{n_{c, v} + m p}{n_c + m}$$
  với $p = 1/V_i$ (xác suất tiên nghiệm đều trên $V_i$ giá trị của thuộc tính $X_i$), $m$ là cỡ mẫu ảo; khi $m = V_i$ ta được Laplace smoothing $\dfrac{n_{c,v} + 1}{n_c + V_i}$.`,
              },
              {
                id: 'fe-gen-ex4-c',
                label: 'c)',
                kind: 'calculation',
                prompt: String.raw`Với bài toán Naive Bayes ở đề bài, một bệnh nhân có cả hai triệu chứng Sốt ($F = 1$) và Ho ($C = 1$). Tính xác suất hậu nghiệm chuẩn hóa $P(D = \text{Yes} \mid F = 1, C = 1)$ và kết luận chẩn đoán theo quy tắc MAP.`,
                checkType: 'number',
                expectedValue: 0.9,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập xác suất P(Yes | F=1, C=1) (vd: 0.9)',
                hint: String.raw`Tính $u_{\text{Yes}} = 0.2 \times 0.9 \times 0.8 = 0.144$ và $u_{\text{No}} = 0.8 \times 0.1 \times 0.2 = 0.016$.`,
                solution: String.raw`- Hậu nghiệm chưa chuẩn hóa:
  - $u_{\text{Yes}} = P(\text{Yes})\,P(F=1\mid\text{Yes})\,P(C=1\mid\text{Yes}) = 0.2 \times 0.9 \times 0.8 = 0.144$
  - $u_{\text{No}} = P(\text{No})\,P(F=1\mid\text{No})\,P(C=1\mid\text{No}) = 0.8 \times 0.1 \times 0.2 = 0.016$
- Chuẩn hóa ($P(F=1, C=1) = 0.144 + 0.016 = 0.160$):
  $$P(\text{Yes} \mid F=1, C=1) = \frac{0.144}{0.160} = \mathbf{0.90}, \qquad P(\text{No} \mid F=1, C=1) = 0.10$$
**Kết luận MAP:** Chẩn đoán bệnh nhân **mắc bệnh (Yes)** với xác suất $90\%$.`,
              },
              {
                id: 'fe-gen-ex4-d',
                label: 'd)',
                kind: 'calculation',
                prompt: String.raw`Với mô hình HMM ở đề bài, chạy tay **Thuật toán Forward** qua 2 bước $t = 1, 2$ để tính $\alpha_1, \alpha_2$ và xác suất quan sát được chuỗi $P(o_1, o_2 \mid \lambda)$.`,
                checkType: 'number',
                expectedValue: 0.22,
                tolerance: 0.004,
                unitOrFormatHint: 'Nhập xác suất P(o1, o2 | λ) (vd: 0.22)',
                hint: String.raw`$t=1$: $\alpha_1(A)=0.30, \alpha_1(B)=0.20$; sau đó áp dụng $\alpha_2(s) = P(o_2|s)\sum_{s'} P(s|s')\alpha_1(s')$.`,
                solution: String.raw`1. **Khởi tạo ($t = 1$):**
   - $\alpha_1(A) = \pi(A)\, P(o_1 \mid A) = 0.5 \times 0.6 = \mathbf{0.30}$
   - $\alpha_1(B) = \pi(B)\, P(o_1 \mid B) = 0.5 \times 0.4 = \mathbf{0.20}$

2. **Đệ quy ($t = 2$):**
   - $\alpha_2(A) = P(o_2\mid A)\big[\alpha_1(A)P(A\mid A) + \alpha_1(B)P(A\mid B)\big] = 0.2\big[0.30(0.8) + 0.20(0.3)\big] = 0.2(0.24 + 0.06) = \mathbf{0.06}$
   - $\alpha_2(B) = P(o_2\mid B)\big[\alpha_1(A)P(B\mid A) + \alpha_1(B)P(B\mid B)\big] = 0.8\big[0.30(0.2) + 0.20(0.7)\big] = 0.8(0.06 + 0.14) = \mathbf{0.16}$

3. **Kết thúc:**
   $$P(o_1, o_2 \mid \lambda) = \alpha_2(A) + \alpha_2(B) = 0.06 + 0.16 = \mathbf{0.22}$$`,
              },
            ],
          },
        ],
      },
      {
        id: 'fe-gen-st1',
        code: 'Dạng 6.1',
        title: 'Naive Bayes Rời rạc, Làm mượt Laplace & Viết lại dạng Exponential',
        description:
          'Ước lượng tham số từ bảng dữ liệu, xử lý Zero-Frequency bằng Laplace/m-estimate, suy luận MAP chuẩn hóa và phân tích bản chất Generative.',
        methodSteps: [
          String.raw`Đếm tần suất từng lớp để tính $P(C)$ và phát hiện ô $n_{c,i}=0$ gây Zero-Frequency.`,
          String.raw`Áp dụng Laplace $\frac{n_{c,i}+1}{n_c+V_i}$ (nhị phân $V_i=2$) cho tất cả đặc trưng cần suy luận.`,
          String.raw`Tính $P(C)\prod P(x_i\mid C)$ cho từng lớp rồi chuẩn hóa chia cho tổng để ra hậu nghiệm $P(C \mid x)$.`,
        ],
        exercises: [
          {
            id: 'fe-gen-ex1',
            code: 'GEN-01',
            title: 'Naive Bayes Rời rạc, Làm mượt Laplace & Bản chất Mô hình Sinh',
            difficulty: 'medium',
            estimatedMinutes: 15,
            tags: ['Naive Bayes', 'Laplace Smoothing', 'Generative Model', 'Log-Linear'],
            statement: String.raw`Cho bảng 6 email huấn luyện phân loại **Spam** vs **Ham** theo 3 đặc trưng nhị phân $X_1$ ("Free"), $X_2$ ("Win"), $X_3$ ("Link"):

| Email | $X_1$ (Free) | $X_2$ (Win) | $X_3$ (Link) | Lớp $C$ |
| :---: | :---: | :---: | :---: | :---: |
| 1 | $1$ | $1$ | $1$ | Spam |
| 2 | $1$ | $0$ | $1$ | Spam |
| 3 | $1$ | $1$ | $0$ | Spam |
| 4 | $0$ | $0$ | $1$ | Ham |
| 5 | $0$ | $0$ | $0$ | Ham |
| 6 | $1$ | $0$ | $0$ | Ham |

Cần phân loại một email mới $x_{\text{new}} = (X_1=1,\; X_2=1,\; X_3=0)$.`,
            parts: [
              {
                id: 'fe-gen-ex1-a',
                label: 'a)',
                prompt: String.raw`Ước lượng $P(\text{Spam}), P(\text{Ham})$ và các xác suất điều kiện $P(X_i \mid C)$ cần cho $x_{\text{new}}$ bằng **MLE thuần túy** (đếm tần suất). Chỉ ra vấn đề *Zero-Frequency* xảy ra.`,
                checkType: 'self_check',
                hint: String.raw`Kiểm tra số lần xuất hiện của $X_2 = 1$ trong nhóm 3 email Ham.`,
                solution: String.raw`1. **Tiên nghiệm lớp (3 Spam, 3 Ham trong 6 email):**
$$P(\text{Spam}) = \frac{3}{6} = 0.5, \qquad P(\text{Ham}) = \frac{3}{6} = 0.5$$

2. **Xác suất điều kiện theo MLE cho $x_{\text{new}} = (1, 1, 0)$:**
- Trong lớp **Spam** ($n_{\text{Spam}} = 3$):
  - $P(X_1=1 \mid \text{Spam}) = 3/3 = 1$, $\;P(X_2=1 \mid \text{Spam}) = 2/3$, $\;P(X_3=0 \mid \text{Spam}) = 1/3$.
- Trong lớp **Ham** ($n_{\text{Ham}} = 3$):
  - $P(X_1=1 \mid \text{Ham}) = 1/3$, $\;P(X_2=1 \mid \text{Ham}) = \mathbf{0/3 = 0}$, $\;P(X_3=0 \mid \text{Ham}) = 2/3$.

3. **Vấn đề Zero-Frequency:** Vì $P(X_2=1 \mid \text{Ham}) = 0$, cả tích $P(\text{Ham})\prod P(x_i\mid\text{Ham}) = 0$ bất kể các từ khác có mạnh tới đâu — khiến mô hình kết luận cực đoan $P(\text{Ham}\mid x_{\text{new}}) = 0$ chỉ vì từ "Win" chưa từng xuất hiện trong tập train nhỏ!`,
              },
              {
                id: 'fe-gen-ex1-b',
                label: 'b)',
                prompt: String.raw`Áp dụng làm mượt **Laplace smoothing** ($m$-estimate với $V_i = 2 \implies \hat{P} = \frac{n_{c,i} + 1}{n_c + 2}$) để tính lại toàn bộ 6 xác suất điều kiện cần thiết cho $x_{\text{new}} = (1, 1, 0)$.`,
                checkType: 'number',
                expectedValue: 0.2,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập xác suất làm mượt P(X2 = 1 | Ham) (vd: 0.2)',
                hint: String.raw`Mẫu số sau làm mượt cho cả Spam và Ham đều là $3 + 2 = 5$.`,
                solution: String.raw`Với đặc trưng nhị phân ($V_i = 2$, $m = 2$, $p = 0.5$), mẫu số là $n_c + 2 = 3 + 2 = 5$:

- **Lớp Spam:**
  - $\hat{P}(X_1=1 \mid \text{Spam}) = \dfrac{3+1}{5} = \dfrac{4}{5} = 0.8$
  - $\hat{P}(X_2=1 \mid \text{Spam}) = \dfrac{2+1}{5} = \dfrac{3}{5} = 0.6$
  - $\hat{P}(X_3=0 \mid \text{Spam}) = \dfrac{1+1}{5} = \dfrac{2}{5} = 0.4$

- **Lớp Ham:**
  - $\hat{P}(X_1=1 \mid \text{Ham}) = \dfrac{1+1}{5} = \dfrac{2}{5} = 0.4$
  - $\hat{P}(X_2=1 \mid \text{Ham}) = \dfrac{0+1}{5} = \dfrac{1}{5} = \mathbf{0.2}$
  - $\hat{P}(X_3=0 \mid \text{Ham}) = \dfrac{2+1}{5} = \dfrac{3}{5} = 0.6$`,
              },
              {
                id: 'fe-gen-ex1-c',
                label: 'c)',
                prompt: String.raw`Tính xác suất hậu nghiệm chuẩn hóa $P(\text{Spam} \mid x_{\text{new}})$ và $P(\text{Ham} \mid x_{\text{new}})$ (sau Laplace smoothing) rồi phân lớp $x_{\text{new}}$ theo quy tắc MAP.`,
                checkType: 'number',
                expectedValue: 0.8,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập xác suất P(Spam | x_new) (vd: 0.8)',
                hint: String.raw`Tính hai tích chưa chuẩn hóa $u_{\text{Spam}} = 0.5 \times 0.8 \times 0.6 \times 0.4$ và $u_{\text{Ham}} = 0.5 \times 0.4 \times 0.2 \times 0.6$.`,
                solution: String.raw`1. **Tính hậu nghiệm chưa chuẩn hóa:**
- $u_{\text{Spam}} = P(\text{Spam})\prod \hat{P}(x_i\mid \text{Spam}) = 0.5 \times 0.8 \times 0.6 \times 0.4 = 0.096$
- $u_{\text{Ham}} = P(\text{Ham})\prod \hat{P}(x_i\mid \text{Ham}) = 0.5 \times 0.4 \times 0.2 \times 0.6 = 0.024$

2. **Chuẩn hóa:**
$$P(x_{\text{new}}) = 0.096 + 0.024 = 0.120$$
$$P(\text{Spam} \mid x_{\text{new}}) = \frac{0.096}{0.120} = \mathbf{0.80}$$
$$P(\text{Ham} \mid x_{\text{new}}) = \frac{0.024}{0.120} = \mathbf{0.20}$$

**Kết luận MAP:** Vì $0.80 > 0.20$, phân lớp email là **Spam**.`,
              },
              {
                id: 'fe-gen-ex1-d',
                label: 'd)',
                prompt: String.raw`Giải thích vì sao Naive Bayes là một **Mô hình Sinh (Generative Model)**, mô tả quy trình dùng mô hình trên để **sinh ra một email giả lập mới**, và viết công thức phân lớp dưới dạng mô hình log-linear.`,
                checkType: 'self_check',
                hint: String.raw`Chỉ ra mô hình hóa $P(C, X) = P(C)\prod P(X_i|C)$ và cách lấy mẫu 2 bước: chọn $C$ trước $\to$ sinh từng $X_i$ độc lập theo $P(X_i|C)$.`,
                solution: String.raw`1. **Tại sao là Mô hình Sinh?**
   Naive Bayes học trực tiếp **phân phối đồng thời** $P(C, X_1, X_2, X_3) = P(C)\prod_{i=1}^3 P(X_i \mid C)$ (tức biết cả phân phối tiên nghiệm của lớp lẫn cơ chế tạo đặc trưng $X$ của mỗi lớp), chứ không chỉ ước lượng ranh giới $P(C \mid X)$.

2. **Quy trình sinh ra một email giả lập mới:**
   - *Bước 1:* Rút ngẫu nhiên nhãn lớp $c \sim \text{Bernoulli}(P(\text{Spam}) = 0.5)$.
   - *Bước 2:* Biết lớp $c$ vừa rút, lần lượt rút độc lập từng từ: $x_1 \sim \text{Bernoulli}(\hat{P}(X_1=1\mid c))$, $x_2 \sim \text{Bernoulli}(\hat{P}(X_2=1\mid c))$, $x_3 \sim \text{Bernoulli}(\hat{P}(X_3=1\mid c))$.

3. **Dạng log-linear (Exponential):**
   $$P(c \mid x) = \frac{\exp\big(\ln P(c) + \sum_{i=1}^3 \ln \hat{P}(x_i \mid c)\big)}{\sum_{c'}\exp\big(\ln P(c') + \sum_{i=1}^3 \ln \hat{P}(x_i \mid c')\big)}$$
   Như vậy Naive Bayes có biên quyết định tuyến tính giống Logistic Regression, nhưng trọng số $\lambda$ được cố định theo log xác suất dưới giả định độc lập.`,
              },
            ],
          },
        ],
      },
      {
        id: 'fe-gen-st2',
        code: 'Dạng 6.2',
        title: 'Gaussian Naive Bayes (Mô hình Sinh cho Đặc trưng Liên tục)',
        description:
          'Ước lượng tham số trung bình & phương sai cho từng lớp, tính mật độ Gauss và hậu nghiệm, chứng minh mối liên hệ giữa Gaussian NB đồng phương sai với biên quyết định tuyến tính.',
        methodSteps: [
          String.raw`Tính $\mu_{c,i}$ và $\sigma_{c,i}^2 = \frac{1}{N_c}\sum (x_{n,i} - \mu_{c,i})^2$ cho từng lớp và từng đặc trưng.`,
          String.raw`Tính mật độ đồng thời $p(x^* \mid C_k) = \prod_i \mathcal{N}(x_i^* \mid \mu_{k,i}, \sigma_{k,i}^2)$.`,
          String.raw`Tính tỷ số hậu nghiệm (các hằng số $\frac{1}{\sqrt{2\pi}}$ tự triệt tiêu khi so sánh/chuẩn hóa!).`,
        ],
        exercises: [
          {
            id: 'fe-gen-ex2',
            code: 'GEN-02',
            title: 'Gaussian Naive Bayes Liên tục & Chứng minh Biên Quyết định Tuyến tính',
            difficulty: 'medium',
            estimatedMinutes: 15,
            tags: ['Gaussian Naive Bayes', 'Continuous Generative', 'Linear Boundary'],
            statement: String.raw`Xét bài toán phân lớp nhị phân với 2 đặc trưng thực liên tục $(X_1, X_2)$ bằng mô hình **Gaussian Naive Bayes**. Tập huấn luyện gồm 8 mẫu cân bằng ($4$ mẫu lớp $C_0$, $4$ mẫu lớp $C_1$):
- **Lớp $C_0$:** $(1, 1),\; (1, 3),\; (3, 1),\; (3, 3)$
- **Lớp $C_1$:** $(4, 3),\; (4, 5),\; (6, 3),\; (6, 5)$

Xét điểm kiểm tra $x^* = (4, 3)^T$.`,
            parts: [
              {
                id: 'fe-gen-ex2-a',
                label: 'a)',
                prompt: String.raw`Ước lượng các tham số của mô hình Gaussian Naive Bayes theo MLE: xác suất tiên nghiệm $P(C_0), P(C_1)$, kỳ vọng $\mu_{k, i}$ và phương sai $\sigma_{k, i}^2 = \frac{1}{N_k}\sum_{n\in C_k}(x_{n,i}-\mu_{k,i})^2$ cho cả hai lớp.`,
                checkType: 'number',
                expectedValue: 1,
                tolerance: 0.001,
                unitOrFormatHint: 'Nhập giá trị phương sai σ^2_{0,1} (số nguyên)',
                hint: String.raw`Các giá trị $X_1$ của $C_0$ là $\{1, 1, 3, 3\}$ có trung bình $2$, độ lệch đều là $\pm 1 \implies \sigma^2 = 1$.`,
                solution: String.raw`1. **Tiên nghiệm lớp:** $P(C_0) = \frac{4}{8} = 0.5$, $\;P(C_1) = \frac{4}{8} = 0.5$.

2. **Tham số lớp $C_0$:**
- $X_1 \in \{1, 1, 3, 3\} \implies \mu_{0,1} = 2,\; \sigma_{0,1}^2 = \frac{1+1+1+1}{4} = \mathbf{1}$.
- $X_2 \in \{1, 3, 1, 3\} \implies \mu_{0,2} = 2,\; \sigma_{0,2}^2 = \frac{1+1+1+1}{4} = \mathbf{1}$.

3. **Tham số lớp $C_1$:**
- $X_1 \in \{4, 4, 6, 6\} \implies \mu_{1,1} = 5,\; \sigma_{1,1}^2 = \frac{1+1+1+1}{4} = \mathbf{1}$.
- $X_2 \in \{3, 5, 3, 5\} \implies \mu_{1,2} = 4,\; \sigma_{1,2}^2 = \frac{1+1+1+1}{4} = \mathbf{1}$.`,
              },
              {
                id: 'fe-gen-ex2-b',
                label: 'b)',
                prompt: String.raw`Tính hàm mật độ khả năng $p(x^* \mid C_0)$ và $p(x^* \mid C_1)$ tại điểm kiểm tra $x^* = (4, 3)^T$.`,
                checkType: 'number',
                expectedValue: 0.0585,
                tolerance: 0.003,
                unitOrFormatHint: 'Nhập giá trị mật độ p(x* | C1) (vd: 0.0585)',
                hint: String.raw`Với $\sigma^2 = 1$: $p(x_1, x_2 \mid C_k) = \frac{1}{2\pi}\exp\!\left(-\frac{(x_1-\mu_{k,1})^2 + (x_2-\mu_{k,2})^2}{2}\right)$.`,
                solution: String.raw`Vì $\sigma_{k,i}^2 = 1$ cho mọi $k, i$, tích hai mật độ Gauss 1 chiều có dạng:
$$p(x^* \mid C_k) = \frac{1}{\sqrt{2\pi}}e^{-\frac{(x_1^*-\mu_{k,1})^2}{2}} \cdot \frac{1}{\sqrt{2\pi}}e^{-\frac{(x_2^*-\mu_{k,2})^2}{2}} = \frac{1}{2\pi}\exp\!\left(-\frac{\|x^* - \mu_k\|^2}{2}\right)$$

- **Với $C_0$ ($\mu_0 = (2, 2)$):** $\|x^* - \mu_0\|^2 = (4-2)^2 + (3-2)^2 = 4 + 1 = 5$.
  $$p(x^* \mid C_0) = \frac{1}{2\pi} e^{-2.5} \approx 0.15915 \times 0.082085 \approx \mathbf{0.01306}$$

- **Với $C_1$ ($\mu_1 = (5, 4)$):** $\|x^* - \mu_1\|^2 = (4-5)^2 + (3-4)^2 = 1 + 1 = 2$.
  $$p(x^* \mid C_1) = \frac{1}{2\pi} e^{-1.0} \approx 0.15915 \times 0.36788 \approx \mathbf{0.05855}$$`,
              },
              {
                id: 'fe-gen-ex2-c',
                label: 'c)',
                prompt: String.raw`Tính xác suất hậu nghiệm chính xác $P(C_1 \mid x^*)$ và $P(C_0 \mid x^*)$ rồi phân lớp $x^*$.`,
                checkType: 'number',
                expectedValue: 0.8176,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập xác suất P(C1 | x*) (vd: 0.8176)',
                hint: String.raw`Rút gọn hằng số chung $\frac{0.5}{2\pi}$ ở cả tử và mẫu: $P(C_1 \mid x^*) = \frac{e^{-1}}{e^{-1} + e^{-2.5}} = \frac{1}{1 + e^{-1.5}}$.`,
                solution: String.raw`Do $P(C_0) = P(C_1) = 0.5$ và thừa số $\frac{1}{2\pi}$ giống hệt nhau ở hai lớp nên chúng triệt tiêu hoàn toàn:
$$P(C_1 \mid x^*) = \frac{0.5 \cdot \frac{1}{2\pi}e^{-1.0}}{0.5 \cdot \frac{1}{2\pi}e^{-1.0} + 0.5 \cdot \frac{1}{2\pi}e^{-2.5}} = \frac{e^{-1.0}}{e^{-1.0} + e^{-2.5}} = \frac{1}{1 + e^{-1.5}} \approx \mathbf{0.8176}$$
$$P(C_0 \mid x^*) = 1 - 0.8176 = \mathbf{0.1824}$$

**Kết luận:** Phân lớp $x^*$ vào **Lớp $C_1$**.`,
              },
              {
                id: 'fe-gen-ex2-d',
                label: 'd)',
                prompt: String.raw`Tính log-odds $\ln\frac{P(C_1 \mid x)}{P(C_0 \mid x)}$ cho điểm $x = (x_1, x_2)^T$ bất kỳ trong bài toán này để chứng minh Gaussian Naive Bayes (khi cùng phương sai $\sigma^2$) tạo ra **biên quyết định tuyến tính** tương đương dạng hàm Sigmoid của Logistic Regression!`,
                checkType: 'self_check',
                hint: String.raw`Khai triển $-\frac{1}{2}\big[(x_1-5)^2+(x_2-4)^2\big] + \frac{1}{2}\big[(x_1-2)^2+(x_2-2)^2\big]$ sẽ thấy toàn bộ số hạng bậc 2 $x_1^2, x_2^2$ tự triệt tiêu!`,
                solution: String.raw`Xét log-odds với $P(C_1) = P(C_0) = 0.5$ và $\sigma^2 = 1$:
$$\begin{aligned}
\ln\frac{P(C_1 \mid x)}{P(C_0 \mid x)} &= \ln\frac{p(x \mid C_1)}{p(x \mid C_0)} \\
&= -\frac{1}{2}\Big[(x_1 - 5)^2 + (x_2 - 4)^2\Big] + \frac{1}{2}\Big[(x_1 - 2)^2 + (x_2 - 2)^2\Big] \\
&= -\frac{1}{2}\big(x_1^2 - 10x_1 + 25 + x_2^2 - 8x_2 + 16\big) + \frac{1}{2}\big(x_1^2 - 4x_1 + 4 + x_2^2 - 4x_2 + 4\big) \\
&= \mathbf{3 x_1 + 2 x_2 - 16.5}
\end{aligned}$$

Các số hạng bậc hai $x_1^2, x_2^2$ triệt tiêu hoàn toàn! Suy ra:
$$P(C_1 \mid x) = \sigma(3x_1 + 2x_2 - 16.5)$$
Biên quyết định là đường thẳng $3x_1 + 2x_2 - 16.5 = 0$ — trùng dạng với **Logistic Regression**! *(Kiểm tra tại $x^*=(4,3)$: $3(4)+2(3)-16.5 = 1.5 \implies \sigma(1.5) = 0.8176$ ✓).*`,
              },
            ],
          },
        ],
      },
      {
        id: 'fe-gen-st3',
        code: 'Dạng 6.3',
        title: 'Hidden Markov Model (HMM): Thuật toán Forward & Viterbi',
        description:
          'Viết giả định độc lập, tính xác suất đồng thời, chạy tay trọn bảng Forward α_t và Viterbi v_t + Backpointer để giải mã chuỗi trạng thái ẩn.',
        methodSteps: [
          String.raw`Khởi tạo bước $t = 1$: $\alpha_1(s) = v_1(s) = \pi_s \cdot B_s(x_1)$.`,
          String.raw`Tính bảng Forward bằng phép **cộng** $\sum_{s'} A_{s's}\alpha_{t-1}(s')$ rồi nhân $B_s(x_t)$; cộng hàng cuối $t=T$ ra $P(X|\lambda)$.`,
          String.raw`Tính bảng Viterbi bằng phép **max** $\max_{s'} [A_{s's} v_{t-1}(s')]$ rồi nhân $B_s(x_t)$, ghi rõ $\psi_t(s)$ và truy vết ngược từ $T$ về $1$.`,
        ],
        exercises: [
          {
            id: 'fe-gen-ex3',
            code: 'GEN-03',
            title: 'Chạy Tay HMM Toàn Diện: Xác suất Đồng thời, Forward & Viterbi',
            difficulty: 'hard',
            estimatedMinutes: 18,
            tags: ['HMM', 'Forward Algorithm', 'Viterbi Algorithm', 'Sequence Generative'],
            statement: String.raw`Xét mô hình **Hidden Markov Model (HMM)** thời tiết gồm 2 trạng thái ẩn $\mathcal{S} = \{\text{Nắng } (S),\; \text{Mưa } (R)\}$ và 2 quan sát $\{\text{Đi bộ } (W),\; \text{Ở nhà } (H)\}$ với các tham số:
- **Khởi đầu $\pi$:** $\pi(S) = 0.6,\quad \pi(R) = 0.4$
- **Chuyển trạng thái $A$:** $P(S \mid S) = 0.7,\; P(R \mid S) = 0.3$; $\quad P(S \mid R) = 0.4,\; P(R \mid R) = 0.6$
- **Phát xạ $B$:** $P(W \mid S) = 0.8,\; P(H \mid S) = 0.2$; $\quad P(W \mid R) = 0.2,\; P(H \mid R) = 0.8$

Ta quan sát được chuỗi hành động trong $T = 3$ ngày: $X = (x_1, x_2, x_3) = (W,\; H,\; H)$.`,
            parts: [
              {
                id: 'fe-gen-ex3-a',
                label: 'a)',
                prompt: String.raw`Phát biểu 2 giả định độc lập cốt lõi của HMM và tính trực tiếp xác suất đồng thời $P\big(Y = (S, R, R),\; X = (W, H, H)\big)$.`,
                checkType: 'number',
                expectedValue: 0.0553,
                tolerance: 0.002,
                unitOrFormatHint: 'Nhập xác suất đồng thời (vd: 0.0553)',
                hint: String.raw`$P(Y, X) = \pi(S)P(W|S) \cdot P(R|S)P(H|R) \cdot P(R|R)P(H|R)$.`,
                solution: String.raw`1. **Hai giả định độc lập của HMM:**
   - *Markov bậc 1:* $P(y_t \mid y_1, \dots, y_{t-1}) = P(y_t \mid y_{t-1})$.
   - *Độc lập phát xạ:* $P(x_t \mid y_{1:T}, x_{-t}) = P(x_t \mid y_t)$.

2. **Xác suất đồng thời của kịch bản $Y = (S, R, R)$ và $X = (W, H, H)$:**
$$\begin{aligned}
P(Y, X) &= \pi(S) P(W \mid S) \cdot P(R \mid S) P(H \mid R) \cdot P(R \mid R) P(H \mid R) \\
&= (0.6 \times 0.8) \times (0.3 \times 0.8) \times (0.6 \times 0.8) \\
&= 0.48 \times 0.24 \times 0.48 = \mathbf{0.055296}
\end{aligned}$$`,
              },
              {
                id: 'fe-gen-ex3-b',
                label: 'b)',
                prompt: String.raw`Chạy tay **Thuật toán Forward** tính bảng $\alpha_t(S), \alpha_t(R)$ cho $t = 1, 2, 3$ và suy ra xác suất biên $P(X \mid \lambda)$ của chuỗi quan sát $(W, H, H)$.`,
                checkType: 'number',
                expectedValue: 0.1140,
                tolerance: 0.003,
                unitOrFormatHint: 'Nhập xác suất P(X | λ) (vd: 0.1140)',
                hint: String.raw`Tính lần lượt $t=1$ ($\alpha_1(S)=0.48, \alpha_1(R)=0.08$), $t=2$, $t=3$, rồi cộng $\alpha_3(S) + \alpha_3(R)$.`,
                solution: String.raw`**Bước $t = 1$ ($x_1 = W$):**
- $\alpha_1(S) = \pi(S) P(W \mid S) = 0.6 \times 0.8 = 0.48$
- $\alpha_1(R) = \pi(R) P(W \mid R) = 0.4 \times 0.2 = 0.08$

**Bước $t = 2$ ($x_2 = H$):**
- $\alpha_2(S) = P(H \mid S)\big[\alpha_1(S)P(S\mid S) + \alpha_1(R)P(S\mid R)\big] = 0.2\big[0.48(0.7) + 0.08(0.4)\big] = 0.2(0.336 + 0.032) = 0.2(0.368) = 0.0736$
- $\alpha_2(R) = P(H \mid R)\big[\alpha_1(S)P(R\mid S) + \alpha_1(R)P(R\mid R)\big] = 0.8\big[0.48(0.3) + 0.08(0.6)\big] = 0.8(0.144 + 0.048) = 0.8(0.192) = 0.1536$

**Bước $t = 3$ ($x_3 = H$):**
- $\alpha_3(S) = 0.2\big[0.0736(0.7) + 0.1536(0.4)\big] = 0.2(0.05152 + 0.06144) = 0.2(0.11296) = 0.022592$
- $\alpha_3(R) = 0.8\big[0.0736(0.3) + 0.1536(0.6)\big] = 0.8(0.02208 + 0.09216) = 0.8(0.11424) = 0.091392$

**Kết thúc:**
$$P(X \mid \lambda) = \alpha_3(S) + \alpha_3(R) = 0.022592 + 0.091392 = \mathbf{0.113984} \approx \mathbf{0.1140}$$`,
              },
              {
                id: 'fe-gen-ex3-c',
                label: 'c)',
                prompt: String.raw`Chạy tay **Thuật toán Viterbi** tính bảng $v_t(S), v_t(R)$ kèm con trỏ truy vết $\psi_t$ cho $t = 1, 2, 3$ và xác định chuỗi thời tiết ẩn tối ưu nhất $Y^* = (y_1^*, y_2^*, y_3^*)$.`,
                checkType: 'number',
                expectedValue: 0.0553,
                tolerance: 0.002,
                unitOrFormatHint: 'Nhập xác suất tối ưu v_3(y_3*) (vd: 0.0553)',
                hint: String.raw`Thay phép cộng trong Forward thành phép $\max$ và ghi lại trạng thái tiền nhiệm đạt cực đại ở mỗi ô.`,
                solution: String.raw`**Bước $t = 1$ ($x_1 = W$):**
- $v_1(S) = 0.48,\; \psi_1(S) = \text{None}$
- $v_1(R) = 0.08,\; \psi_1(R) = \text{None}$

**Bước $t = 2$ ($x_2 = H$):**
- $v_2(S) = 0.2 \cdot \max\big\{0.48(0.7) = 0.336,\; 0.08(0.4) = 0.032\big\} = 0.2(0.336) = 0.0672$, $\;\psi_2(S) = S$
- $v_2(R) = 0.8 \cdot \max\big\{0.48(0.3) = 0.144,\; 0.08(0.6) = 0.048\big\} = 0.8(0.144) = 0.1152$, $\;\psi_2(R) = S$

**Bước $t = 3$ ($x_3 = H$):**
- $v_3(S) = 0.2 \cdot \max\big\{0.0672(0.7) = 0.04704,\; 0.1152(0.4) = 0.04608\big\} = 0.2(0.04704) = 0.009408$, $\;\psi_3(S) = S$
- $v_3(R) = 0.8 \cdot \max\big\{0.0672(0.3) = 0.02016,\; 0.1152(0.6) = 0.06912\big\} = 0.8(0.06912) = \mathbf{0.055296}$, $\;\psi_3(R) = R$

**Truy vết ngược (Traceback):**
- Tại $t = 3$: $v_3(R) = 0.055296 > v_3(S) = 0.009408 \implies y_3^* = R$.
- $y_2^* = \psi_3(R) = R$; $\quad y_1^* = \psi_2(R) = S$.
- **Chuỗi thời tiết tối ưu nhất:** $\mathbf{Y^* = (S,\; R,\; R)}$ (khớp đúng xác suất đồng thời ở câu a!).`,
              },
              {
                id: 'fe-gen-ex3-d',
                label: 'd)',
                prompt: String.raw`Giải thích vì sao **không thể dùng kết quả bảng $\alpha_t$ của thuật toán Forward thay cho Viterbi** để tìm chuỗi trạng thái tối ưu (câu hỏi kinh điển trên Slide Chapter 5 tr. 48–50), và so sánh độ phức tạp với vét cạn.`,
                checkType: 'self_check',
                hint: String.raw`Nêu 3 lý do: khác phép toán ($\sum$ vs $\max$), chọn tham lam từng bước có thể tạo chuyển tiếp xác suất $0$, và Forward không lưu backpointer.`,
                solution: String.raw`**1. Ba lý do không thể dùng Forward thay cho Viterbi:**
- **Bản chất phép toán khác nhau ($\sum$ vs $\max$):** $\alpha_t(s)$ cộng tổng tất cả các đường đi tiền tố dẫn đến $s$. Một trạng thái có nhiều đường đi yếu cộng gộp lại có thể có $\alpha_t$ lớn hơn trạng thái chứa **đường đi đơn lẻ mạnh nhất** $v_t$.
- **Chọn tham lam từng bước không tối ưu toàn chuỗi (và có thể bất khả thi):** Lấy riêng lẻ $\arg\max_s \alpha_t(s)$ ở từng bước không cực đại hóa xác suất đồng thời $P(Y, X)$ của cả chuỗi, thậm chí có thể ghép ra cặp $(y_{t-1}, y_t)$ mà $P(y_t \mid y_{t-1}) = 0$!
- **Thiếu con trỏ truy vết (Backpointer):** Forward không lưu tiền nhiệm tốt nhất $\psi_t(s)$ tại mỗi bước nên không thể lần ngược đường đi.

**2. So sánh độ phức tạp:**
- **Vét cạn (Brute-force):** Duyệt toàn bộ $N^T$ chuỗi trạng thái $\implies O(T \cdot N^T)$ (bùng nổ hàm mũ).
- **Forward & Viterbi (Quy hoạch động):** Lưu bảng kích thước $N \times T$, mỗi ô duyệt qua $N$ trạng thái trước $\implies \mathbf{O(N^2 T)}$ (đa thức, chạy tức thì dù $T$ hàng nghìn bước).`,
              },
            ],
          },
        ],
      },
    ],
  },
];
