import { CourseModule } from '../../types/course';

export const module05: CourseModule = {
  id: 'm05',
  number: 6,
  part: 'classical',
  title: 'Giải Thuật Di Truyền (Genetic Algorithms)',
  englishTitle: 'Genetic Algorithms',
  subtitle:
    'Tìm kiếm song song trong không gian giả thuyết phức tạp bằng chọn lọc tự nhiên, mã hóa chuỗi bit, lai ghép và đột biến.',
  estimatedMinutes: 75,
  prerequisites: ['m01', 'm02'],
  pdfResources: [
    {
      title: 'Slide 2026: Genetic Algorithms (GA)',
      filename: 'GA.pdf',
      type: 'slide',
      pageCount: 19,
    },
    {
      title: 'Slide gốc: Chapter 4 - Genetic Algorithms',
      filename: 'Chapter 4 - Genetic Algorithms.pdf',
      type: 'slide',
      pageCount: 22,
    },
    {
      title: 'Bài tập về nhà: Genetic Algorithms',
      filename: 'HW_VN_4f6664ab9e769726973eca3314ccd286.pdf',
      type: 'homework',
      pageCount: 2,
    },
  ],
  sections: [
    {
      id: 'ga-motivation-loop',
      title: 'Động Lực Tiến Hóa & Vòng Lặp GA Chuẩn (p, r, m)',
      englishTerms: ['Evolutionary Computation', 'Prototypical GA', 'Population', 'Crossover Rate', 'Mutation Rate'],
      slidePages: 'GA.pdf p.3–9 & Chapter 4 p.3–12',
      whyItMatters:
        'Khi không gian giả thuyết gồm nhiều bộ phận tương tác chằng chịt khiến ta khó mô hình hóa tác động riêng lẻ của từng phần (và không thể đi tuần tự từ tổng quát đến cụ thể hay đơn giản đến phức tạp), Giải thuật Di truyền (GA) cung cấp một cơ chế tìm kiếm song song lấy cảm hứng từ tiến hóa sinh học.',
      intuition: String.raw`Thay vì một nhà thám hiểm dò dẫm từng bước trên địa hình đồi núi gồ ghề (như leo đồi dễ mắc kẹt ở đỉnh cục bộ), GA thả cả một đội gồm $p$ nhà thám hiểm xuống khắp bản đồ. Sau mỗi thế hệ, những người tìm được vị trí cao nhất có cơ hội truyền lại "bản đồ con đường" cao hơn, rồi trao đổi từng đoạn ghi chép với nhau (lai ghép) và thỉnh thoảng thử đổi ngẫu nhiên một chi tiết (đột biến) để khám phá vùng đất mới.`,
      mathContent: String.raw`**1. Học máy như bài toán tìm kiếm (Learning as Searching):**
- Tiến hóa tự nhiên = phương pháp tìm kiếm mạnh mẽ qua nhiều thế hệ.
- Tính toán tiến hóa (Evolutionary Computation) gồm **Giải thuật Di truyền (GA)** và **Lập trình Di truyền (Genetic Programming)**.
- Không khuyến nghị chỉ tìm từ tổng quát-đến-cụ thể hoặc đơn giản-đến-phức tạp khi các thành phần giả thuyết tương tác phức tạp; thế hệ sau được sinh ra bằng cách **tái tổ hợp (recombine)** và **đột biến (mutate)** các phần tốt của thế hệ hiện tại.

**2. Vòng lặp GA nguyên mẫu (Prototypical GA) với bộ tham số $(p, r, m)$:**
- **Khởi tạo:** Tạo ngẫu nhiên quần thể $P$ gồm $p$ giả thuyết ban đầu.
- **Đánh giá:** Tính độ thích nghi $\text{Fitness}(h)$ cho mọi $h \in P$.
- **Lặp** khi $\max_{h \in P} \text{Fitness}(h) < \text{Fitness}_{\text{threshold}}$:
  1. **Chọn lọc (Selection):** Chọn xác suất $(1 - r) \cdot p$ giả thuyết từ $P$ đưa trực tiếp sang thế hệ mới $P_s$.
  2. **Lai ghép (Crossover):** Chọn xác suất $\frac{r}{2} \cdot p$ cặp $(h_1, h_2)$ từ $P$ theo $\Pr(h_i)$; mỗi cặp sinh $2$ cá thể con, đưa tổng cộng $r \cdot p$ con vào $P_s$ (tổng cộng $P_s$ có đúng $(1-r)p + rp = p$ cá thể).
  3. **Đột biến (Mutation):** Chọn ngẫu nhiên đều $m$ phần trăm (tỉ lệ $m$) các giả thuyết trong $P_s$; với mỗi giả thuyết được chọn, **đảo $1$ bit ngẫu nhiên** trong biểu diễn chuỗi bit của nó.
  4. **Cập nhật & đánh giá lại:** $P \leftarrow P_s$, tính $\text{Fitness}(h)$ cho thế hệ mới.`,
      formulas: [
        {
          label: 'Phân bổ quần thể thế hệ mới',
          latex: String.raw`N_{\text{select}} = (1 - r)p, \quad N_{\text{pairs}} = \frac{r}{2}p \implies N_{\text{offspring}} = r p`,
          meaning: 'Tổng số cá thể mới sau Chọn lọc và Lai ghép giữ nguyên kích thước quần thể p.',
        },
        {
          label: 'Số cá thể đột biến kỳ vọng',
          latex: String.raw`N_{\text{mutated}} = m \cdot p`,
          meaning: 'Với mỗi cá thể được chọn đột biến (tỉ lệ m), đảo ngẫu nhiên 1 bit.',
        },
      ],
      keyTakeaways: [
        'GA tìm kiếm song song trên một quần thể gồm p giả thuyết thay vì duy trì một giả thuyết đơn lẻ.',
        'Tham số r kiểm soát tỉ lệ cá thể sinh từ lai ghép (rp) so với tái sinh trực tiếp ((1-r)p).',
        'Trong mô hình GA chuẩn của slide, đột biến chọn m·p giả thuyết và đảo đúng 1 bit ngẫu nhiên trên mỗi giả thuyết được chọn.',
      ],
      commonPitfalls: [
        String.raw`Nhầm số cặp lai ghép $\frac{r}{2}p$ với số con sinh ra $r p$: mỗi cặp $(h_1, h_2)$ tạo ra $2$ cá thể con!`,
        String.raw`Nhầm $m$ là xác suất đột biến trên từng bit (bit-wise mutation rate $p_m$): theo slide Chương 4 trang 12 và Bài tập Câu 4, $m$ là tỉ lệ phần trăm **giả thuyết** trong thế hệ mới bị đột biến (mỗi giả thuyết bị đảo $1$ bit).`,
      ],
    },
    {
      id: 'bitstring-rule-encoding',
      title: 'Biểu Diễn Giả Thuyết & Mã Hóa Luật Thành Chuỗi Bit',
      englishTerms: ['Bit-String Representation', 'Rule Encoding', 'Disjunctive Value Bits', 'Rule Set'],
      slidePages: 'GA.pdf p.10–12 & Chapter 4 p.13–15',
      whyItMatters: String.raw`Để các toán tử lai ghép và đột biến thao tác thống nhất trên chuỗi nhị phân, ta phải chuyển các luật phân loại logic (IF ... THEN ...) thành chuỗi bit có cấu trúc cố định. Hiểu cách mã hóa $k$-bit cho thuộc tính $k$ giá trị là chìa khóa giải quyết trọn vẹn bài tập giải mã luật và lai ghép độ dài thay đổi.`,
      intuition:
        'Thay vì gán mã nhị phân thu gọn (như 00, 01, 10) dễ làm hỏng ngữ nghĩa khi đảo bit, GA dành riêng **1 công tắc (bit) cho mỗi giá trị có thể** của thuộc tính: bật bit 1 nghĩa là chấp nhận giá trị đó, tắt 0 nghĩa là loại bỏ. Nếu mọi công tắc của một thuộc tính đều bật (11 hay 111), nghĩa là thuộc tính nào cũng được — tương đương bỏ qua điều kiện trên thuộc tính đó (don’t care)!',
      mathContent: String.raw`Một luật phân loại dạng:

$$\text{IF } \text{expr}(A_1) \land \text{expr}(A_2) \land \dots \land \text{expr}(A_n) \text{ THEN } C = c$$

**Quy tắc mã hóa chuỗi bit:**
- Nếu thuộc tính $A_i$ có $k_i$ giá trị rời rạc $\{v_{i,1}, v_{i,2}, \dots, v_{i,k_i}\}$, ta dùng đúng **$k_i$ bit** cho $A_i$.
  - Bit thứ $j$ bằng **1** nghĩa là cho phép $A_i = v_{i,j}$; các bit bằng $1$ trong cùng nhóm nối với nhau bằng phép **OR ($\lor$)**.
  - Toàn bộ là **1** (ví dụ **11** hoặc **111**): chấp nhận mọi giá trị $\implies$ *don't care* (không ràng buộc $A_i$).
  - Toàn bộ là **0** (ví dụ **00**): không giá trị nào thỏa mãn $\implies$ luật vô hiệu (không khớp mẫu nào).
- Lớp mục tiêu $C$: dùng **1 bit** nếu $C \in \{0, 1\}$ (như Bài tập Câu 3), hoặc $k_C$ bit nếu biểu diễn giống thuộc tính đa trị (như ví dụ trong slide).

**Ví dụ trong Slide (trang 14–15):**
- Giả sử luật **IF Wind = Strong THEN PlayTennis = Yes** được mã hóa thành 7 bit: **1 1 1  1 0  1 0**
  - **1 1 1** (3 bit đầu): thuộc tính 3 giá trị (ví dụ Outlook) ở trạng thái *don't care* nên không xuất hiện trong mệnh đề IF.
  - **1 0** (2 bit giữa): Wind chỉ bật bit đầu tiên (Strong = 1, Weak = 0).
  - **1 0** (2 bit cuối): PlayTennis = Yes (Yes = 1, No = 0).
- **Tập nhiều luật (Rule Set):** Ghép nối (concatenate) các chuỗi bit của từng luật liên tiếp nhau:

$$1\ 1\ 1\ 1\ 0\ 1\ 0\ \mid\ 1\ 0\ 0\ 0\ 1\ 0\ 1 \quad \text{(2 luật, tổng } 14 \text{ bit)}$$

**Liên hệ trực tiếp Bài tập Câu 3:**
Với $A_1$ có $3$ giá trị ($3$ bit), $A_2$ có $2$ giá trị ($2$ bit), $A_3$ có $2$ giá trị ($2$ bit) và $C \in \{0,1\}$ ($1$ bit), mỗi luật đơn lẻ cần:

$$L_{\text{rule}} = 3 + 2 + 2 + 1 = 8\text{ bit}$$`,
      formulas: [
        {
          label: 'Độ dài chuỗi bit cho một luật đơn lẻ',
          latex: String.raw`L_{\text{rule}} = \sum_{i=1}^{n} k_i + b_C`,
          meaning: String.raw`Tổng số giá trị của từng thuộc tính cộng số bit mã hóa lớp mục tiêu ($b_C = 1$ cho nhãn nhị phân $\{0,1\}$).`,
        },
      ],
      keyTakeaways: [
        'Một thuộc tính có k giá trị dùng k bit độc lập (không phải log₂(k) bit), trong đó bit 1 biểu thị giá trị được phép xuất hiện (OR).',
        'Chuỗi toàn bit 1 trên một thuộc tính (11 hoặc 111) tương đương bỏ qua thuộc tính đó trong mệnh đề IF.',
        'Một giả thuyết gồm nhiều luật được biểu diễn bằng cách nối liên tiếp chuỗi bit của từng luật.',
      ],
      commonPitfalls: [
        'Nhầm lẫn dùng log₂(k) bit thay vì k bit: nếu dùng 2 bit mã hóa 3 giá trị theo nhị phân thông thường thì không thể biểu diễn phép OR như "v₁ hoặc v₃" (101) hay "don’t care" (111).',
        'Quên cộng bit cho lớp mục tiêu C khi tính tổng độ dài bit của một luật.',
        'Thứ tự bit phụ thuộc vào thứ tự liệt kê giá trị của từng bài: ví dụ trong GA.pdf p.11 quy ước Wind = {Weak, Strong} nên Strong = 01, còn Chapter 4 p.14 quy ước {Strong, Weak} nên Strong = 10. Luôn kiểm tra kỹ thứ tự giá trị được khai báo!',
      ],
    },
    {
      id: 'selection-crowding',
      title: 'Toán Tử Chọn Lọc, Bánh Xe Roulette & Vấn Đề Crowding',
      englishTerms: ['Fitness-Proportionate Selection', 'Roulette Wheel', 'Crowding', 'Tournament Selection', 'Rank Selection'],
      slidePages: 'GA.pdf p.7, 18 & Chapter 4 p.10, 21',
      whyItMatters:
        'Chọn lọc quyết định ai được quyền truyền gen sang thế hệ sau. Nếu áp lực chọn lọc quá yếu, thuật toán lang thang vô định; nếu áp lực quá mạnh, một cá thể trội nhất sẽ nhanh chóng lấn át toàn quần thể (crowding) làm mất đa dạng di truyền.',
      intuition: String.raw`Hãy tưởng tượng một chiếc bánh xe Roulette được chia thành $p$ miếng bánh: giả thuyết có độ thích nghi cao được chia miếng bánh rộng hơn nên kim quay dễ rơi vào hơn. Khi ta bình phương độ thích nghi $(\text{Fitness}(h))^2$, miếng bánh của người dẫn đầu phình to ra đáng kể so với phần còn lại — đẩy nhanh hội tụ nhưng cũng tăng nguy cơ "độc quyền" quần thể.`,
      mathContent: String.raw`**1. Chọn lọc tỉ lệ theo độ thích nghi (Fitness-Proportionate / Roulette Wheel Selection):**
Xác suất một giả thuyết $h_i \in P$ được chọn trong mỗi lần rút:

$$\Pr(h_i) = \frac{\text{Fitness}(h_i)}{\sum_{h \in P} \text{Fitness}(h)}$$

Nếu rút $p$ cá thể độc lập từ quần thể, số lần kỳ vọng $h_i$ được chọn là:

$$E[\text{count}(h_i)] = p \cdot \Pr(h_i)$$

**2. Hàm độ thích nghi bình phương (Slide trang 21) & Tác động:**
Ví dụ hàm độ thích nghi phổ biến cho bài toán phân loại luật:

$$\text{Fitness}(h) = (\text{correct}(h))^2$$

trong đó $\text{correct}(h)$ là **tỉ lệ phần trăm (%)** mẫu huấn luyện được $h$ phân loại đúng.
Việc bình phương $\text{Fitness}_{\text{new}}(h) = (\text{Fitness}(h))^2$ làm tăng chênh lệch tương đối: nếu $h_2$ gấp đôi $h_1$ ban đầu ($20$ so với $10$), sau khi bình phương $h_2$ gấp **4 lần** $h_1$ ($400$ so với $100$), khuếch đại mạnh lợi thế chọn lọc của giả thuyết tốt nhất và triệt tiêu các giả thuyết yếu.

**3. Vấn đề Crowding & các phương pháp thay thế:**
- **Crowding (Quá đông / Hội tụ sớm):** Khi một vài giả thuyết vượt trội chiếm gần hết các khe chọn lọc ở những thế hệ đầu, bản sao giống hệt nhau tràn ngập quần thể khiến lai ghép mất tác dụng khám phá.
- **Giải pháp khắc phục:**
  - **Rank Selection:** Xếp hạng cá thể từ $1$ đến $p$ và gán xác suất theo thứ hạng thay vì giá trị thô của Fitness.
  - **Tournament Selection:** Chọn ngẫu nhiên một nhóm nhỏ $k$ cá thể rồi lấy cá thể tốt nhất trong nhóm đó (kiểm soát trực tiếp áp lực chọn lọc qua $k$).`,
      formulas: [
        {
          label: 'Xác suất chọn lọc Roulette Wheel',
          latex: String.raw`\Pr(h_i) = \frac{\text{Fitness}(h_i)}{\sum_{h \in P} \text{Fitness}(h)}`,
          meaning: 'Tỉ lệ diện tích lát cắt của h_i trên bánh xe Roulette.',
        },
        {
          label: 'Hàm độ thích nghi bình phương',
          latex: String.raw`\text{Fitness}(h) = (\text{correct}(h))^2`,
          meaning: 'Khuếch đại phần thưởng cho độ chính xác cao, tăng lợi thế tương đối của cá thể đầu bảng.',
        },
      ],
      keyTakeaways: [
        'Tổng xác suất Pr(h_i) trên toàn quần thể luôn bằng 1, và tổng số lần kỳ vọng p·Pr(h_i) luôn bằng p.',
        'Bình phương hóa độ thích nghi làm tăng mạnh xác suất chọn lọc của giả thuyết tốt nhất và giảm mạnh xác suất của các giả thuyết yếu.',
        'Tournament và Rank Selection giúp giảm hiện tượng crowding so với Roulette Wheel thuần túy.',
      ],
      commonPitfalls: [
        'Quên đổi correct(h) sang đơn vị phần trăm (ví dụ 80 thay vì 0.8) khi đề định nghĩa "tỷ lệ phần trăm các mẫu đúng" dẫn tới bình phương ra 0.64 thay vì 6400.',
        'Nghĩ rằng bình phương mọi Fitness sẽ giữ nguyên xác suất chọn lọc: chỉ phép nhân tất cả Fitness với cùng một hằng số dương mới giữ nguyên Pr(h_i), còn phép bình phương phi tuyến sẽ làm phình tỉ trọng của các giá trị lớn.',
      ],
    },
    {
      id: 'crossover-operators',
      title: 'Các Toán Tử Lai Ghép (Crossover Operators)',
      englishTerms: ['Single-Point Crossover', 'Two-Point Crossover', 'Uniform Crossover', 'Crossover Mask', 'Variable-Length Crossover'],
      slidePages: 'GA.pdf p.13–17 & Chapter 4 p.11, 16–20',
      whyItMatters: String.raw`Nếu chọn lọc chỉ sao chép cá thể cũ, không bao giờ xuất hiện lời giải mới vượt trội. Lai ghép là động cơ sáng tạo chính của GA: ghép phần tốt của cha $h_1$ với phần tốt của mẹ $h_2$ để tạo ra con thừa hưởng ưu điểm của cả hai.`,
      intuition: String.raw`Hãy coi chuỗi bit như dãy mã gen gồm nhiều tính trạng: lai ghép 1 điểm giống như cắt đôi hai băng ghi âm tại cùng một mốc thời gian rồi tráo nửa sau cho nhau; lai ghép 2 điểm cắt ở hai mốc và tráo đoạn ở giữa; còn lai ghép đồng nhất tung đồng xu (theo mặt nạ $M$) ở từng vị trí bit để quyết định con đầu lấy gen của cha hay mẹ.`,
      mathContent: String.raw`Cho hai chuỗi cha mẹ độ dài $L$: $h_1 = (a_1, \dots, a_L)$ và $h_2 = (b_1, \dots, b_L)$.

**1. Lai ghép điểm đơn (Single-point Crossover):**
Chọn $1$ điểm cắt sau vị trí bit $k$ ($1 \le k < L$). Con 1 lấy $k$ bit đầu của $h_1$ ghép với $L-k$ bit cuối của $h_2$; Con 2 làm ngược lại:

$$c_1 = (a_1,\dots,a_k \mid b_{k+1},\dots,b_L), \qquad c_2 = (b_1,\dots,b_k \mid a_{k+1},\dots,a_L)$$

**2. Lai ghép hai điểm (Two-point Crossover):**
Chọn $2$ điểm cắt sau bit $k_1$ và sau bit $k_2$ ($k_1 < k_2$), **hoán đổi đoạn ở giữa** $(k_1+1 \dots k_2)$:

$$c_1 = (a_1,\dots,a_{k_1} \mid b_{k_1+1},\dots,b_{k_2} \mid a_{k_2+1},\dots,a_L)$$
$$c_2 = (b_1,\dots,b_{k_1} \mid a_{k_1+1},\dots,a_{k_2} \mid b_{k_2+1},\dots,b_L)$$

**3. Lai ghép đồng nhất (Uniform Crossover) với mặt nạ $M = (m_1, \dots, m_L)$:**
Tại vị trí $j$:
- Nếu $m_j = 1$: $c_1[j] = h_1[j]$, $c_2[j] = h_2[j]$.
- Nếu $m_j = 0$: $c_1[j] = h_2[j]$, $c_2[j] = h_1[j]$.

**4. Lai ghép chuỗi bit độ dài thay đổi (Variable-length Crossover, Slide trang 20):**
Khi giả thuyết mã hóa một **tập gồm nhiều luật** (mỗi cá thể có số luật khác nhau), điểm cắt được chọn độc lập hoặc căn theo ranh giới luật trên $h_1$ và $h_2$. Ví dụ nếu $h_1$ có $2$ luật ($16$ bit, cắt sau luật 1 ở bit 8) và $h_2$ có $1$ luật ($8$ bit, cắt sau luật 1 ở bit 8):
- $c_1$ = (Luật 1 của $h_1$) + (phần sau điểm cắt của $h_2$, rỗng) $\implies$ **1 luật** ($8$ bit).
- $c_2$ = (Luật 1 của $h_2$) + (Luật 2 của $h_1$) $\implies$ **2 luật** ($16$ bit).`,
      formulas: [
        {
          label: 'Quy tắc mặt nạ Uniform Crossover',
          latex: String.raw`c_1[j] = \begin{cases} h_1[j] & \text{nếu } M[j] = 1 \\ h_2[j] & \text{nếu } M[j] = 0 \end{cases}`,
          meaning: 'Con 2 nhận bit đối xứng ngược lại: từ h₂ khi M[j]=1 và từ h₁ khi M[j]=0.',
        },
      ],
      keyTakeaways: [
        'Single-point giữ nguyên tốt các khối gen liền kề gần đầu/cuối, Two-point tráo đoạn giữa linh hoạt hơn.',
        'Uniform crossover có khả năng trộn bit tự do nhất nhưng phá vỡ sự liên kết vị trí của các khối gen dài.',
        'Variable-length crossover cho phép tập luật tự động co giãn số lượng luật trong quá trình tiến hóa.',
      ],
      commonPitfalls: [
        'Đếm nhầm chỉ số 1-based vs 0-based: "sau bit thứ 4" nghĩa là giữ nguyên 4 bit đầu (vị trí 1, 2, 3, 4) và cắt giữa bit 4 và bit 5.',
        'Trong Uniform crossover, đảo ngược quy ước của bit 1 và bit 0 của mặt nạ M (luôn đọc kỹ định nghĩa M=1 lấy từ h1 hay h2).',
      ],
    },
    {
      id: 'mutation-inductive-bias',
      title: 'Đột Biến & Thiên Kiến Quy Nạp (Inductive Bias) của GA',
      englishTerms: ['Mutation', 'Inductive Bias', 'Schema', 'Exploration vs Exploitation'],
      slidePages: 'GA.pdf p.9, 19 & Chapter 4 p.12, 21–22',
      whyItMatters:
        'Nếu một vị trí bit trong toàn bộ quần thể đều đã mang giá trị 0, không phép lai ghép nào có thể tự tạo ra giá trị 1 tại vị trí đó! Đột biến là cơ chế bảo hiểm duy nhất khôi phục vật liệu di truyền bị mất, đồng thời hiểu rõ Inductive Bias của GA giúp ta biết GA thực sự thiên vị những giả thuyết nào.',
      intuition: String.raw`Lai ghép giống như xáo trộn những lá bài đã có sẵn trên tay; đột biến giống như lật ngẫu nhiên một lá bài mới. Khi tỷ lệ đột biến $m$ nhỏ (như 5%), GA giữ được cấu trúc tốt đã tiến hóa nhưng vẫn đủ sức thoát khỏi các điểm cực trị cục bộ.`,
      mathContent: String.raw`**1. Phép toán Đột biến (Mutation, Slide trang 12):**
- Chọn ngẫu nhiên đều $m$ phần trăm các giả thuyết vừa được đưa vào thế hệ mới $P_s$.
- Trên mỗi giả thuyết được chọn, chọn ngẫu nhiên $1$ vị trí bit và **đảo bit** ($0 \leftrightarrow 1$).
- Mục tiêu: duy trì đa dạng quần thể (tránh hội tụ sớm ở tối ưu cục bộ) và thăm dò các vùng không gian giả thuyết chưa được phủ.

**2. Thiên kiến quy nạp (Inductive Bias) của GA là gì? (Slide trang 22):**
Khác với Cây quyết định (thiên vị rõ ràng cây ngắn — Occam's razor) hay Candidate Elimination (chỉ mô tả không gian phiên bản nhất quán), thiên kiến quy nạp của GA **ẩn và phụ thuộc vào ba thành phần thiết kế**:
1. **Cách biểu diễn (Representation):** Cấu trúc chuỗi bit quy định không gian giả thuyết nào biểu diễn được (ví dụ tập luật ngắn dễ tạo và duy trì hơn tập luật quá dài).
2. **Hàm độ thích nghi (Fitness Function):** Định nghĩa hướng tiến hóa (ví dụ $\text{Fitness}(h) = (\text{correct}(h))^2$, có thể cộng thêm phạt độ dài để ưu tiên giả thuyết gọn).
3. **Các toán tử di truyền (Operators):** Single-point / Two-point crossover thiên vị việc bảo tồn các khối bit ngắn nằm sát nhau (building blocks / *schemas*) có Fitness cao; trong khi Uniform crossover không thiên vị vị trí kề nhau.`,
      formulas: [
        {
          label: 'Số bit bị đảo kỳ vọng ở thế hệ mới',
          latex: String.raw`\mathbb{E}[\text{bit flips}] = m \cdot p \times 1 = m \cdot p`,
          meaning: 'Với p giả thuyết, tỉ lệ m được chọn đột biến và mỗi giả thuyết được chọn đảo đúng 1 bit.',
        },
      ],
      keyTakeaways: [
        'Đột biến là nguồn duy nhất đưa các giá trị bit mới vào vị trí đã bị đồng nhất hoàn toàn trong quần thể.',
        'Tỉ lệ đột biến quá cao biến GA thành tìm kiếm ngẫu nhiên (random search), phá hủy các lời giải tốt.',
        'Inductive Bias của GA không cố định như cây quyết định mà được định hình bởi Representation + Fitness + Crossover/Mutation.',
      ],
      commonPitfalls: [
        'Nhầm lẫn tổng số bit của quần thể (p × L) với số bit bị đảo kỳ vọng khi áp dụng quy tắc "chọn m% giả thuyết, mỗi giả thuyết đảo 1 bit".',
        'Cho rằng một đột biến làm tăng False Positive thì luôn bị loại: nếu số False Negative giảm nhiều hơn khiến tổng độ chính xác correct(h) tăng, Fitness vẫn tăng và đột biến đó vẫn được ưu tiên!',
      ],
    },
  ],
  homework: [
    {
      id: 'm05-hw1',
      title: 'Câu 1: Chọn lọc Tỉ lệ theo Độ thích nghi (Fitness-Proportionate Selection)',
      sourcePdf: 'HW_VN_4f6664ab9e769726973eca3314ccd286.pdf',
      statement: String.raw`Xét một quần thể Giải thuật Di truyền gồm $p = 4$ giả thuyết với các giá trị độ thích nghi tương ứng:
- $h_1: \text{Fitness}(h_1) = 10$
- $h_2: \text{Fitness}(h_2) = 20$
- $h_3: \text{Fitness}(h_3) = 5$
- $h_4: \text{Fitness}(h_4) = 15$`,
      subQuestions: [
        {
          id: 'm05-hw1-a1',
          label: 'a1) Tính xác suất chọn lọc Pr(h₁)',
          prompt: String.raw`Tính $\Pr(h_1) = \frac{\text{Fitness}(h_1)}{\sum_{h \in P}\text{Fitness}(h)}$.`,
          checkType: 'number',
          expectedValue: 0.2,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (vd 0.2)',
          formulaHint: String.raw`Tổng độ thích nghi $\sum \text{Fitness}(h) = 10 + 20 + 5 + 15 = 50$.`,
          stepByStepSolution: String.raw`Tổng độ thích nghi toàn quần thể là $10 + 20 + 5 + 15 = 50$.
$$\Pr(h_1) = \frac{10}{50} = 0.2$$`,
        },
        {
          id: 'm05-hw1-a2',
          label: 'a2) Tính xác suất chọn lọc Pr(h₂)',
          prompt: String.raw`Tính $\Pr(h_2)$.`,
          checkType: 'number',
          expectedValue: 0.4,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (vd 0.4)',
          formulaHint: String.raw`$\Pr(h_2) = \frac{20}{50}$.`,
          stepByStepSolution: String.raw`$$\Pr(h_2) = \frac{20}{50} = 0.4$$`,
        },
        {
          id: 'm05-hw1-a3',
          label: 'a3) Tính xác suất chọn lọc Pr(h₃)',
          prompt: String.raw`Tính $\Pr(h_3)$.`,
          checkType: 'number',
          expectedValue: 0.1,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (vd 0.1)',
          formulaHint: String.raw`$\Pr(h_3) = \frac{5}{50}$.`,
          stepByStepSolution: String.raw`$$\Pr(h_3) = \frac{5}{50} = 0.1$$`,
        },
        {
          id: 'm05-hw1-a4',
          label: 'a4) Tính xác suất chọn lọc Pr(h₄)',
          prompt: String.raw`Tính $\Pr(h_4)$.`,
          checkType: 'number',
          expectedValue: 0.3,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (vd 0.3)',
          formulaHint: String.raw`$\Pr(h_4) = \frac{15}{50}$.`,
          stepByStepSolution: String.raw`$$\Pr(h_4) = \frac{15}{50} = 0.3$$`,
        },
        {
          id: 'm05-hw1-b1',
          label: 'b1) Số lần kỳ vọng h₁ được chọn (p = 4)',
          prompt: String.raw`Tính số lần kỳ vọng $h_1$ được chọn khi chọn $p = 4$ phần tử.`,
          checkType: 'number',
          expectedValue: 0.8,
          tolerance: 0.01,
          unitOrFormatHint: 'Số thập phân (vd 0.8)',
          formulaHint: String.raw`$E[\text{count}(h_1)] = p \cdot \Pr(h_1) = 4 \times 0.2$.`,
          stepByStepSolution: String.raw`$$E[\text{count}(h_1)] = 4 \times 0.2 = 0.8$$`,
        },
        {
          id: 'm05-hw1-b2',
          label: 'b2) Số lần kỳ vọng h₂ được chọn (p = 4)',
          prompt: String.raw`Tính số lần kỳ vọng $h_2$ được chọn khi chọn $p = 4$ phần tử.`,
          checkType: 'number',
          expectedValue: 1.6,
          tolerance: 0.01,
          unitOrFormatHint: 'Số thập phân (vd 1.6)',
          formulaHint: String.raw`$E[\text{count}(h_2)] = 4 \times 0.4$.`,
          stepByStepSolution: String.raw`$$E[\text{count}(h_2)] = 4 \times 0.4 = 1.6$$`,
        },
        {
          id: 'm05-hw1-b3',
          label: 'b3) Số lần kỳ vọng h₃ được chọn (p = 4)',
          prompt: String.raw`Tính số lần kỳ vọng $h_3$ được chọn khi chọn $p = 4$ phần tử.`,
          checkType: 'number',
          expectedValue: 0.4,
          tolerance: 0.01,
          unitOrFormatHint: 'Số thập phân (vd 0.4)',
          formulaHint: String.raw`$E[\text{count}(h_3)] = 4 \times 0.1$.`,
          stepByStepSolution: String.raw`$$E[\text{count}(h_3)] = 4 \times 0.1 = 0.4$$`,
        },
        {
          id: 'm05-hw1-b4',
          label: 'b4) Số lần kỳ vọng h₄ được chọn (p = 4)',
          prompt: String.raw`Tính số lần kỳ vọng $h_4$ được chọn khi chọn $p = 4$ phần tử.`,
          checkType: 'number',
          expectedValue: 1.2,
          tolerance: 0.01,
          unitOrFormatHint: 'Số thập phân (vd 1.2)',
          formulaHint: String.raw`$E[\text{count}(h_4)] = 4 \times 0.3$.`,
          stepByStepSolution: String.raw`$$E[\text{count}(h_4)] = 4 \times 0.3 = 1.2$$`,
        },
        {
          id: 'm05-hw1-c1',
          label: 'c1) Xác suất mới Pr_new(h₁) khi bình phương Fitness',
          prompt: String.raw`Cập nhật $\text{Fitness}_{\text{new}}(h) = (\text{Fitness}(h))^2$. Tính lại $\Pr_{\text{new}}(h_1)$.`,
          checkType: 'number',
          expectedValue: 0.13333333333333333,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (vd 0.1333) hoặc phân số (2/15)',
          formulaHint: String.raw`Các giá trị mới là $100, 400, 25, 225$, tổng $= 750$.`,
          stepByStepSolution: String.raw`$$\text{Fitness}_{\text{new}} = \{100, 400, 25, 225\} \implies \sum = 750$$
$$\Pr_{\text{new}}(h_1) = \frac{100}{750} = \frac{2}{15} \approx 0.1333$$`,
        },
        {
          id: 'm05-hw1-c2',
          label: 'c2) Xác suất mới Pr_new(h₂) khi bình phương Fitness',
          prompt: String.raw`Tính $\Pr_{\text{new}}(h_2)$.`,
          checkType: 'number',
          expectedValue: 0.5333333333333333,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (vd 0.5333) hoặc phân số (8/15)',
          formulaHint: String.raw`$\Pr_{\text{new}}(h_2) = \frac{400}{750}$.`,
          stepByStepSolution: String.raw`$$\Pr_{\text{new}}(h_2) = \frac{400}{750} = \frac{8}{15} \approx 0.5333$$`,
        },
        {
          id: 'm05-hw1-c3',
          label: 'c3) Xác suất mới Pr_new(h₃) khi bình phương Fitness',
          prompt: String.raw`Tính $\Pr_{\text{new}}(h_3)$.`,
          checkType: 'number',
          expectedValue: 0.03333333333333333,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (vd 0.0333) hoặc phân số (1/30)',
          formulaHint: String.raw`$\Pr_{\text{new}}(h_3) = \frac{25}{750}$.`,
          stepByStepSolution: String.raw`$$\Pr_{\text{new}}(h_3) = \frac{25}{750} = \frac{1}{30} \approx 0.0333$$`,
        },
        {
          id: 'm05-hw1-c4',
          label: 'c4) Xác suất mới Pr_new(h₄) khi bình phương Fitness',
          prompt: String.raw`Tính $\Pr_{\text{new}}(h_4)$.`,
          checkType: 'number',
          expectedValue: 0.3,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (vd 0.3)',
          formulaHint: String.raw`$\Pr_{\text{new}}(h_4) = \frac{225}{750}$.`,
          stepByStepSolution: String.raw`$$\Pr_{\text{new}}(h_4) = \frac{225}{750} = \frac{3}{10} = 0.3$$`,
        },
        {
          id: 'm05-hw1-c5',
          label: 'c5) Giải thích ảnh hưởng tới lợi thế tương đối của h₂',
          prompt: 'Giải thích sự thay đổi xác suất này ảnh hưởng như thế nào đến lợi thế tương đối của giả thuyết tốt nhất h₂.',
          checkType: 'self_check',
          formulaHint: 'So sánh Pr(h₂) và tỉ lệ Pr(h₂)/Pr(h₃) trước và sau khi bình phương.',
          stepByStepSolution: String.raw`- Xác suất chọn lọc của giả thuyết tốt nhất $h_2$ tăng vọt từ $40\%$ ($0.40$) lên $53.33\%$ ($0.5333$) — chiếm hơn một nửa toàn bộ bánh xe Roulette!
- Trong khi đó, xác suất của giả thuyết yếu nhất $h_3$ tụt từ $10\%$ xuống chỉ còn $3.33\%$. Tỉ lệ lợi thế $h_2 / h_3$ tăng từ $4$ lần ($0.4/0.1$) lên **$16$ lần** ($400/25$).
- Phép bình phương làm tăng áp lực chọn lọc, giúp cá thể mạnh nhanh chóng nhân bản và áp đảo, nhưng cũng tăng nguy cơ hội tụ sớm (crowding) nếu dùng sớm trên quần thể nhỏ.`,
        },
      ],
    },
    {
      id: 'm05-hw2',
      title: 'Câu 2: Các Toán tử Lai ghép (Crossover Operators)',
      sourcePdf: 'HW_VN_4f6664ab9e769726973eca3314ccd286.pdf',
      statement: String.raw`Xét hai chuỗi bit cha mẹ có độ dài $11$:
- $h_1 = (1, 1, 1, 0, 1, 0, 0, 1, 0, 0, 0)$
- $h_2 = (0, 0, 0, 0, 1, 0, 1, 0, 1, 0, 1)$`,
      subQuestions: [
        {
          id: 'm05-hw2-a1',
          label: 'a1) Lai ghép điểm đơn (sau bit thứ 4) — Con 1',
          prompt: 'Viết chuỗi bit Con 1 (bắt đầu bằng phần đầu của h₁) khi lai ghép điểm đơn sau vị trí bit thứ 4.',
          checkType: 'text',
          expectedText: '11101010101',
          unitOrFormatHint: 'Chuỗi 11 bit liền nhau (vd 11101010101)',
          formulaHint: String.raw`Lấy $4$ bit đầu của $h_1$ ($1110$) ghép với $7$ bit cuối của $h_2$ ($1010101$).`,
          stepByStepSolution: String.raw`Cắt sau bit thứ 4:
- $h_1 = 1110 \mid 1001000$
- $h_2 = 0000 \mid 1010101$
- Con 1 $= 1110 + 1010101 = \mathbf{11101010101}$`,
        },
        {
          id: 'm05-hw2-a2',
          label: 'a2) Lai ghép điểm đơn (sau bit thứ 4) — Con 2',
          prompt: 'Viết chuỗi bit Con 2 (bắt đầu bằng phần đầu của h₂) khi lai ghép điểm đơn sau vị trí bit thứ 4.',
          checkType: 'text',
          expectedText: '00001001000',
          unitOrFormatHint: 'Chuỗi 11 bit liền nhau (vd 00001001000)',
          formulaHint: String.raw`Lấy $4$ bit đầu của $h_2$ ($0000$) ghép với $7$ bit cuối của $h_1$ ($1001000$).`,
          stepByStepSolution: String.raw`Con 2 $= 0000 + 1001000 = \mathbf{00001001000}$.`,
        },
        {
          id: 'm05-hw2-b1',
          label: 'b1) Lai ghép hai điểm (sau bit 3 và bit 8) — Con 1',
          prompt: 'Viết chuỗi bit Con 1 (giữ đầu và cuối của h₁, hoán đổi đoạn giữa) khi cắt sau bit thứ 3 và sau bit thứ 8.',
          checkType: 'text',
          expectedText: '11101010000',
          unitOrFormatHint: 'Chuỗi 11 bit liền nhau',
          formulaHint: String.raw`$h_1 = 111 \mid 01001 \mid 000$, $h_2 = 000 \mid 01010 \mid 101$. Tráo đoạn giữa (bit 4 đến 8).`,
          stepByStepSolution: String.raw`Cắt sau bit 3 và bit 8:
- $h_1 = 111 \mid 01001 \mid 000$
- $h_2 = 000 \mid 01010 \mid 101$
- Con 1 $= 111 + 01010 + 000 = \mathbf{11101010000}$`,
        },
        {
          id: 'm05-hw2-b2',
          label: 'b2) Lai ghép hai điểm (sau bit 3 và bit 8) — Con 2',
          prompt: 'Viết chuỗi bit Con 2 (giữ đầu và cuối của h₂, hoán đổi đoạn giữa) khi cắt sau bit thứ 3 và sau bit thứ 8.',
          checkType: 'text',
          expectedText: '00001001101',
          unitOrFormatHint: 'Chuỗi 11 bit liền nhau',
          formulaHint: String.raw`Đoạn đầu và cuối của $h_2$ ($000$ và $101$), đoạn giữa lấy từ $h_1$ ($01001$).`,
          stepByStepSolution: String.raw`Con 2 $= 000 + 01001 + 101 = \mathbf{00001001101}$.`,
        },
        {
          id: 'm05-hw2-c1',
          label: 'c1) Lai ghép đồng nhất (Mặt nạ M) — Con 1',
          prompt: String.raw`Với mặt nạ $M = (1, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0)$ (bit $1$ lấy từ $h_1$ cho Con 1, bit $0$ lấy từ $h_2$ cho Con 1), viết chuỗi bit Con 1.`,
          checkType: 'text',
          expectedText: '10101000101',
          unitOrFormatHint: 'Chuỗi 11 bit liền nhau',
          formulaHint: String.raw`So khớp từng vị trí $j = 1 \dots 11$: nếu $M_j=1$ chọn $h_1[j]$, nếu $M_j=0$ chọn $h_2[j]$.`,
          stepByStepSolution: String.raw`Đối chiếu từng vị trí $1 \dots 11$:
- $h_1$: ` + String.raw`$1\ 1\ 1\ 0\ 1\ 0\ 0\ 1\ 0\ 0\ 0$` + String.raw`
- $h_2$: ` + String.raw`$0\ 0\ 0\ 0\ 1\ 0\ 1\ 0\ 1\ 0\ 1$` + String.raw`
- $M$:   ` + String.raw`$1\ 0\ 1\ 0\ 0\ 1\ 1\ 0\ 0\ 1\ 0$` + String.raw`
- Con 1 ($M=1 \to h_1$, $M=0 \to h_2$): $\mathbf{10101000101}$`,
        },
        {
          id: 'm05-hw2-c2',
          label: 'c2) Lai ghép đồng nhất (Mặt nạ M) — Con 2',
          prompt: 'Viết chuỗi bit Con 2 với cùng mặt nạ M (bit 1 lấy từ h₂, bit 0 lấy từ h₁).',
          checkType: 'text',
          expectedText: '01001011000',
          unitOrFormatHint: 'Chuỗi 11 bit liền nhau',
          formulaHint: 'Ở mỗi vị trí j, Con 2 lấy bit từ cha mẹ còn lại so với Con 1.',
          stepByStepSolution: String.raw`Con 2 ($M=1 \to h_2$, $M=0 \to h_1$):
$\mathbf{01001011000}$`,
        },
      ],
    },
    {
      id: 'm05-hw3',
      title: 'Câu 3: Biểu diễn Quy tắc và Lai ghép Độ dài Thay đổi',
      sourcePdf: 'HW_VN_4f6664ab9e769726973eca3314ccd286.pdf',
      statement: String.raw`Xét bài toán phân loại với $3$ thuộc tính $(A_1, A_2, A_3)$ và một lớp mục tiêu nhị phân $C \in \{0, 1\}$. Thuộc tính $A_1$ có $3$ giá trị có thể, $A_2$ có $2$ giá trị có thể, và $A_3$ có $2$ giá trị có thể.`,
      subQuestions: [
        {
          id: 'm05-hw3-a',
          label: 'a) Độ dài (số bit) của một quy tắc đơn lẻ',
          prompt: String.raw`Xác định số bit cần thiết để biểu diễn một quy tắc dạng $\text{IF } \text{expr}(A_1) \land \text{expr}(A_2) \land \text{expr}(A_3) \text{ THEN } C = c$.`,
          checkType: 'number',
          expectedValue: 8,
          tolerance: 0,
          unitOrFormatHint: 'Số nguyên (số bit)',
          formulaHint: String.raw`Mỗi thuộc tính $k$-giá trị dùng $k$ bit, cộng $1$ bit cho nhãn nhị phân $C \in \{0,1\}$.`,
          stepByStepSolution: String.raw`- Thuộc tính $A_1$ ($3$ giá trị) $\to 3$ bit.
- Thuộc tính $A_2$ ($2$ giá trị) $\to 2$ bit.
- Thuộc tính $A_3$ ($2$ giá trị) $\to 2$ bit.
- Lớp mục tiêu $C \in \{0,1\} \to 1$ bit.

Tổng độ dài một quy tắc đơn lẻ: $3 + 2 + 2 + 1 = \mathbf{8}$ bit.`,
        },
        {
          id: 'm05-hw3-b',
          label: 'b) Giải mã Quy tắc 1 và Quy tắc 2 của h₁',
          prompt: String.raw`Cho $h_1 = \underbrace{101\ 11\ 10\ 1}_{\text{Quy tắc 1}}\ \underbrace{110\ 01\ 01\ 0}_{\text{Quy tắc 2}}$ và $h_2 = \underbrace{011\ 10\ 11\ 0}_{\text{Quy tắc 1}}$. Hãy giải mã điều kiện và lớp mục tiêu $C$ cho Quy tắc 1 và Quy tắc 2 của $h_1$.`,
          checkType: 'self_check',
          formulaHint: String.raw`Bit $1$ ở vị trí $j$ cho phép giá trị thứ $j$; cụm toàn bit $1$ (như $11$) là "don't care" (bỏ qua thuộc tính đó).`,
          stepByStepSolution: String.raw`Gọi tập giá trị các thuộc tính lần lượt là $A_1 \in \{v_{1,1}, v_{1,2}, v_{1,3}\}$, $A_2 \in \{v_{2,1}, v_{2,2}\}$, $A_3 \in \{v_{3,1}, v_{3,2}\}$.

- **Quy tắc 1 của $h_1$ ($101\ 11\ 10\ 1$):**
  - $A_1 = 101 \implies A_1 \in \{v_{1,1}, v_{1,3}\}$ (giá trị 1 hoặc 3)
  - $A_2 = 11 \implies$ *don't care* (chấp nhận cả $v_{2,1}$ và $v_{2,2}$, không cần ghi trong điều kiện)
  - $A_3 = 10 \implies A_3 = v_{3,1}$ (giá trị 1)
  - $C = 1$
  - $\implies$ **IF** $(A_1 = v_{1,1} \lor A_1 = v_{1,3}) \land (A_3 = v_{3,1})$ **THEN** $C = 1$.

- **Quy tắc 2 của $h_1$ ($110\ 01\ 01\ 0$):**
  - $A_1 = 110 \implies A_1 \in \{v_{1,1}, v_{1,2}\}$ (giá trị 1 hoặc 2)
  - $A_2 = 01 \implies A_2 = v_{2,2}$ (giá trị 2)
  - $A_3 = 01 \implies A_3 = v_{3,2}$ (giá trị 2)
  - $C = 0$
  - $\implies$ **IF** $(A_1 = v_{1,1} \lor A_1 = v_{1,2}) \land (A_2 = v_{2,2}) \land (A_3 = v_{3,2})$ **THEN** $C = 0$.`,
        },
        {
          id: 'm05-hw3-c1',
          label: 'c1) Lai ghép độ dài thay đổi — Chuỗi con 1 (sau bit 8)',
          prompt: String.raw`Thực hiện lai ghép độ dài thay đổi khi cắt sau Quy tắc 1 trong $h_1$ (bit 8) và sau Quy tắc 1 trong $h_2$ (bit 8). Viết chuỗi giả thuyết Con 1 (bắt đầu từ phần đầu của $h_1$).`,
          checkType: 'text',
          expectedText: '10111101',
          unitOrFormatHint: 'Chuỗi 8 bit (1 quy tắc)',
          formulaHint: String.raw`Phần đầu của $h_1$ là Quy tắc 1 ($10111101$), phần sau điểm cắt của $h_2$ là rỗng.`,
          stepByStepSolution: String.raw`- $h_1 = \underbrace{10111101}_{\text{Quy tắc 1}} \mid \underbrace{11001010}_{\text{Quy tắc 2}}$
- $h_2 = \underbrace{01110110}_{\text{Quy tắc 1}} \mid \varnothing$
- **Con 1** $= 10111101 + \varnothing = \mathbf{10111101}$ (gồm **1 quy tắc**, dài 8 bit).`,
        },
        {
          id: 'm05-hw3-c2',
          label: 'c2) Lai ghép độ dài thay đổi — Chuỗi con 2 (sau bit 8)',
          prompt: String.raw`Viết chuỗi giả thuyết Con 2 (bắt đầu từ phần đầu của $h_2$).`,
          checkType: 'text',
          expectedText: '0111011011001010',
          unitOrFormatHint: 'Chuỗi 16 bit (2 quy tắc)',
          formulaHint: String.raw`Phần đầu của $h_2$ ($01110110$) ghép với phần sau điểm cắt của $h_1$ ($11001010$).`,
          stepByStepSolution: String.raw`- **Con 2** $= 01110110 + 11001010 = \mathbf{0111011011001010}$ (gồm **2 quy tắc**, dài 16 bit).`,
        },
      ],
    },
    {
      id: 'm05-hw4',
      title: 'Câu 4: Tính toán Bước Tiến hóa Quần thể',
      sourcePdf: 'HW_VN_4f6664ab9e769726973eca3314ccd286.pdf',
      statement: String.raw`Xét một thiết lập Giải thuật Di truyền với kích thước quần thể $p = 10$, tỷ lệ lai ghép $r = 0.8$, và tỷ lệ đột biến $m = 0.05$ ($5\%$ các giả thuyết thêm vào thế hệ mới sẽ bị đột biến).`,
      subQuestions: [
        {
          id: 'm05-hw4-a1',
          label: 'a1) Số giả thuyết chọn qua tái sinh trực tiếp',
          prompt: String.raw`Tính số lượng chính xác các giả thuyết được chọn thông qua tái sinh trực tiếp $(1 - r)\cdot p$.`,
          checkType: 'number',
          expectedValue: 2,
          tolerance: 0,
          unitOrFormatHint: 'Số nguyên',
          formulaHint: String.raw`$(1 - 0.8) \times 10$.`,
          stepByStepSolution: String.raw`$$(1 - r) \cdot p = (1 - 0.8) \times 10 = 0.2 \times 10 = 2\text{ giả thuyết}$$`,
        },
        {
          id: 'm05-hw4-a2',
          label: 'a2) Số giả thuyết con thu được qua lai ghép',
          prompt: String.raw`Tính số lượng con thu được qua lai ghép $(r/2)\cdot p \times 2$.`,
          checkType: 'number',
          expectedValue: 8,
          tolerance: 0,
          unitOrFormatHint: 'Số nguyên',
          formulaHint: String.raw`Số cặp lai ghép là $\frac{0.8}{2} \times 10 = 4$ cặp, mỗi cặp sinh $2$ con.`,
          stepByStepSolution: String.raw`$$\frac{r}{2} \cdot p \times 2 = 0.4 \times 10 \times 2 = 8\text{ giả thuyết con}$$
(Tổng số cá thể của thế hệ mới vẫn đúng bằng $2 + 8 = 10$.)`,
        },
        {
          id: 'm05-hw4-b',
          label: 'b) Số lượng giả thuyết ở thế hệ mới trải qua đột biến',
          prompt: String.raw`Tính số lượng giả thuyết (kỳ vọng) ở thế hệ mới sẽ trải qua đột biến với $m = 0.05$.`,
          checkType: 'number',
          expectedValue: 0.5,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd 0.5)',
          formulaHint: String.raw`$m \times p = 0.05 \times 10$.`,
          stepByStepSolution: String.raw`Tổng số giả thuyết thêm vào thế hệ mới là $p = 10$. Số giả thuyết bị đột biến kỳ vọng:
$$m \cdot p = 0.05 \times 10 = 0.5\text{ giả thuyết}$$
(Trong thực thi ngẫu nhiên trên $10$ cá thể, trung bình cứ $2$ thế hệ sẽ có $1$ cá thể bị đột biến.)`,
        },
        {
          id: 'm05-hw4-c1',
          label: 'c1) Tổng số vị trí bit sẵn có ở thế hệ mới (L = 14)',
          prompt: String.raw`Nếu mỗi giả thuyết dài $L = 14$ bit, tổng số vị trí bit trong toàn quần thể thế hệ mới là bao nhiêu?`,
          checkType: 'number',
          expectedValue: 140,
          tolerance: 0,
          unitOrFormatHint: 'Số nguyên (tổng số bit)',
          formulaHint: String.raw`$p \times L = 10 \times 14$.`,
          stepByStepSolution: String.raw`Tổng số vị trí bit $= p \times L = 10 \times 14 = 140$ bit.`,
        },
        {
          id: 'm05-hw4-c2',
          label: 'c2) Số lượng bit bị đảo kỳ vọng trên toàn quần thể mới',
          prompt: 'Theo quy tắc đột biến của GA (mỗi giả thuyết được chọn sẽ đảo 1 bit ngẫu nhiên), số lượng bit bị đảo kỳ vọng trên toàn bộ quần thể mới là bao nhiêu?',
          checkType: 'number',
          expectedValue: 0.5,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd 0.5)',
          formulaHint: String.raw`Mỗi giả thuyết bị đột biến chỉ đảo $1$ bit ngẫu nhiên, nên số bit bị đảo kỳ vọng bằng $N_{\text{mutated}} \times 1$.`,
          stepByStepSolution: String.raw`Vì mỗi giả thuyết trải qua đột biến chỉ đảo đúng $1$ bit được chọn ngẫu nhiên trong $14$ vị trí của nó, số bit bị đảo kỳ vọng trên toàn quần thể mới bằng:
$$0.5 \times 1 = 0.5\text{ bit}$$`,
        },
      ],
    },
    {
      id: 'm05-hw5',
      title: 'Câu 5: Đánh giá Độ thích nghi của Quy tắc',
      sourcePdf: 'HW_VN_4f6664ab9e769726973eca3314ccd286.pdf',
      statement: String.raw`Một giả thuyết $h$ gồm một quy tắc đơn lẻ phân loại trên $N = 50$ mẫu huấn luyện với ma trận nhầm lẫn sau:

| | Dương tính Thực tế | Âm tính Thực tế |
| :--- | :--- | :--- |
| **Dự đoán Dương tính** | $28$ (TP) | $4$ (FP) |
| **Dự đoán Âm tính** | $6$ (FN) | $12$ (TN) |

Hàm độ thích nghi được định nghĩa là $\text{Fitness}(h) = (\text{correct}(h))^2$, trong đó $\text{correct}(h)$ là tỷ lệ phần trăm ($\%$) mẫu huấn luyện được phân loại đúng.`,
      subQuestions: [
        {
          id: 'm05-hw5-a1',
          label: 'a1) Tổng số dự đoán đúng của h',
          prompt: 'Tính tổng số mẫu được giả thuyết h dự đoán đúng (TP + TN).',
          checkType: 'number',
          expectedValue: 40,
          tolerance: 0,
          unitOrFormatHint: 'Số nguyên',
          formulaHint: String.raw`$\text{Số mẫu đúng} = TP + TN = 28 + 12$.`,
          stepByStepSolution: String.raw`Số dự đoán đúng $= TP + TN = 28 + 12 = 40$ (trên tổng $50$ mẫu).`,
        },
        {
          id: 'm05-hw5-a2',
          label: 'a2) Giá trị correct(h) (%)',
          prompt: String.raw`Tính giá trị $\text{correct}(h)$ (tính theo phần trăm $\%$).`,
          checkType: 'number',
          expectedValue: 80,
          alternateValues: [0.8],
          tolerance: 0.1,
          unitOrFormatHint: 'Nhập theo đơn vị % (ví dụ 80)',
          formulaHint: String.raw`$\text{correct}(h) = \frac{40}{50} \times 100$.`,
          stepByStepSolution: String.raw`$$\text{correct}(h) = \frac{40}{50} \times 100\% = 80\%$$`,
        },
        {
          id: 'm05-hw5-b',
          label: 'b) Tính giá trị độ thích nghi Fitness(h)',
          prompt: String.raw`Tính $\text{Fitness}(h) = (\text{correct}(h))^2$.`,
          checkType: 'number',
          expectedValue: 6400,
          tolerance: 1,
          unitOrFormatHint: 'Số nguyên (theo thang % bình phương)',
          formulaHint: String.raw`$80^2$.`,
          stepByStepSolution: String.raw`$$\text{Fitness}(h) = 80^2 = 6400$$`,
        },
        {
          id: 'm05-hw5-c1',
          label: 'c1) Giá trị độ thích nghi mới Fitness(h_mutated)',
          prompt: String.raw`Một đột biến làm thay đổi bit điều kiện khiến tăng thêm $2$ trường hợp dương tính giả (FP) nhưng khắc phục được $4$ trường hợp âm tính giả (FN). Tính $\text{Fitness}(h_{\text{mutated}})$.`,
          checkType: 'number',
          expectedValue: 7056,
          tolerance: 1,
          unitOrFormatHint: 'Số nguyên',
          formulaHint: String.raw`Tăng $2$ FP làm giảm $2$ TN ($12 \to 10$); giảm $4$ FN làm tăng $4$ TP ($28 \to 32$). Tính lại $\text{correct}$ rồi bình phương.`,
          stepByStepSolution: String.raw`Khi một đột biến làm tăng $2$ FP (từ $4 \to 6$) và giảm $4$ FN (từ $6 \to 2$), số lượng mẫu đúng thay đổi trên hai lớp thực tế như sau:
- $TP_{\text{new}} = 28 + 4 = 32$
- $TN_{\text{new}} = 12 - 2 = 10$
- Tổng số mẫu đúng mới $= 32 + 10 = 42$ (tăng ròng $+2$ mẫu đúng).
- $\text{correct}(h_{\text{mutated}}) = \frac{42}{50} \times 100 = 84\%$
- $\text{Fitness}(h_{\text{mutated}}) = 84^2 = \mathbf{7056}$`,
        },
        {
          id: 'm05-hw5-c2',
          label: 'c2) Đột biến này có được ưu tiên chọn lọc không?',
          prompt: 'Cho biết đột biến này có được ưu tiên bởi phương pháp chọn lọc tỉ lệ theo độ thích nghi hay không và giải thích ngắn gọn.',
          checkType: 'self_check',
          formulaHint: String.raw`So sánh $\text{Fitness}(h_{\text{mutated}}) = 7056$ với $\text{Fitness}(h) = 6400$.`,
          stepByStepSolution: String.raw`**Có.** Vì $\text{Fitness}(h_{\text{mutated}}) = 7056 > \text{Fitness}(h) = 6400$ (tăng thêm $\approx 10.25\%$), xác suất được chọn trên bánh xe Roulette của $h_{\text{mutated}}$ sẽ cao hơn $h$ ban đầu.`,
        },
      ],
    },
  ],
};
