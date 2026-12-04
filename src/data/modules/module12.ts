import { CourseModule } from '../../types/course';

export const module12: CourseModule = {
  id: 'm12',
  number: 12,
  part: 'deeplearning',
  title: 'Mạng Tích Chập (CNN) & Mạng Hồi Quy (RNN / LSTM)',
  englishTitle: 'Convolutional & Recurrent Neural Networks (CNN & RNN / LSTM)',
  subtitle:
    'Kiến trúc xử lý dữ liệu lưới (CNN): tích chập rời rạc, 3 động lực cốt lõi, công thức kích thước/tham số/bộ nhớ, Pooling, biến thể & AlexNet/ZFNet/VGG/GoogLeNet; cùng kiến trúc xử lý chuỗi (RNN/LSTM): trải đồ thị tính toán, Teacher Forcing, BPTT, Bidirectional, Encoder–Decoder, Recursive Net và cổng Forget/Input/Output của LSTM.',
  estimatedMinutes: 150,
  prerequisites: ['m09', 'm11'],
  pdfResources: [
    {
      title: 'Ch06 - Convolutional Networks',
      filename: 'Ch06-Convolutional Networks (1).pdf',
      type: 'slide',
      pageCount: 59,
    },
    {
      title: 'Ch07 - Recursive Nets (RNN & LSTM)',
      filename: 'Ch07-Recursive Nets (1).pdf',
      type: 'slide',
      pageCount: 54,
    },
  ],
  sections: [
    {
      id: 'm12-s1',
      title: '1. [CNN] Phép Tích Chập Rời Rạc & Ba Động Lực Cốt Lõi',
      englishTerms: [
        'Discrete Convolution vs Cross-Correlation',
        'Sparse Interactions',
        'Parameter Sharing',
        'Equivariant Representations',
        'Receptive Field',
      ],
      slidePages: '3–24 (Ch06-Convolutional Networks (1).pdf)',
      whyItMatters: String.raw`Một bức ảnh màu $224 \times 224 \times 3$ có tới $150{,}528$ đầu vào. Nếu nối đầy đủ (Fully Connected) sang một lớp ẩn $1000$ nơ-ron, ta đã tốn hơn $150$ triệu trọng số chỉ cho tầng đầu tiên — vừa bùng nổ bộ nhớ, vừa đánh mất hoàn toàn cấu trúc không gian 2D! **CNN** thay phép nhân ma trận dày đặc bằng **phép tích chập** để xử lý dữ liệu dạng lưới (âm thanh 1D, ảnh 2D, video/CT 3D) cực kỳ hiệu quả.`,
      intuition: String.raw`Hãy tưởng tượng bạn dùng một chiếc **kính lúp $3 \times 3$** (kernel) trượt từ trái sang phải, từ trên xuống dưới bức ảnh để tìm một đặc trưng nhỏ như "cạnh dọc" hay "đốm sáng":
1. **Tương tác thưa (Sparse interactions):** Tại mỗi điểm ảnh đầu ra, kính lúp chỉ nhìn một vùng lân cận nhỏ $3 \times 3$ thay vì toàn bộ bức ảnh.
2. **Chia sẻ tham số (Parameter sharing):** Bạn dùng **cùng một chiếc kính lúp** đó cho mọi vị trí trên ảnh — không cần chế riêng kính lúp cho góc trên trái và góc dưới phải!
3. **Đồng biến tịnh tiến (Equivariance):** Nếu con mèo trong ảnh dịch sang phải $5$ pixel, thì bản đồ đặc trưng kích hoạt "tai mèo" cũng dịch sang phải đúng $5$ pixel.`,
      mathContent: String.raw`### 1.1 Tích chập 1D/2D và Tương quan chéo (Cross-Correlation — Slide trang 5–12)

- **Tích chập rời rạc 1D:**
  $$s(t) = (x * w)(t) = \sum_{\tau=-\infty}^{\infty} x(\tau)\, w(t - \tau)$$
- **Tích chập rời rạc 2D** cho ảnh $I$ và kernel $K$ (có tính giao hoán nhờ lật kernel):
  $$S(i, j) = (I * K)(i, j) = \sum_m \sum_n I(m, n)\, K(i - m, j - n) = \sum_m \sum_n I(i - m, j - n)\, K(m, n)$$
- **Cross-Correlation trong các thư viện Deep Learning (Slide trang 12):** PyTorch, TensorFlow và Keras cài đặt tầng **Conv2D** thực chất là **cross-correlation** (không lật kernel $180^\circ$):
  $$S(i, j) = \sum_m \sum_n I(i + m, j + n)\, K(m, n)$$
  Vì mạng tự học giá trị của $K$ từ dữ liệu, thuật toán dựa trên tích chập thuần túy chỉ đơn giản học ra một kernel bị lật ngược so với cross-correlation mà hiệu năng tương đương nhau.

### 1.2 Ba động lực cốt lõi của CNN (Slide trang 13–24)

1. **Tương tác thưa (Sparse Interactions / Sparse Connectivity):**
   - Trong MLP truyền thống, mỗi đầu ra kết nối với toàn bộ $m$ đầu vào ($O(m \times n)$ tham số và phép nhân).
   - CNN dùng kernel kích thước $k \ll m$: mỗi đầu ra chỉ phụ thuộc vào vùng lân cận kích thước $k$, giảm bộ nhớ và số phép tính xuống $O(k \times n)$.
   - Tuy kết nối trực tiếp ở mỗi tầng là cục bộ, các nơ-ron ở **tầng sâu hơn vẫn tương tác gián tiếp với vùng ảnh lớn hơn** (Receptive Field mở rộng dần theo độ sâu).
2. **Chia sẻ tham số (Parameter Sharing):**
   - Dùng chung một bộ trọng số kernel cho mọi vị trí không gian thay vì học bộ trọng số riêng cho từng tọa độ.
   - **Lưu ý tinh tế (Slide trang 18):** Chia sẻ tham số **không làm giảm thời gian chạy forward propagation** (vẫn tính tại mọi vị trí), nhưng **giảm cực mạnh dung lượng lưu trữ tham số** (từ $O(m \times n)$ xuống còn $k$ tham số cho mỗi kernel) và tăng hiệu quả thống kê.
3. **Biểu diễn đồng biến (Equivariant Representations):**
   - Hàm $f$ đồng biến (equivariant) với phép biến đổi $g$ nếu $f(g(x)) = g(f(x))$.
   - Phép tích chập **đồng biến với phép tịnh tiến (translation)**, nhưng **KHÔNG tự nhiên đồng biến với phép co giãn (scale) hay phép xoay (rotation)** — để xử lý xoay/tỷ lệ ta cần Data Augmentation hoặc cơ chế chuyên biệt.`,
      formulas: [
        {
          label: 'Tích chập 2D vs Cross-Correlation (Deep Learning)',
          latex: String.raw`S_{\text{conv}}(i,j) = \sum_m \sum_n I(i-m,j-n)K(m,n) \quad\text{vs.}\quad S_{\text{xcorr}}(i,j) = \sum_m \sum_n I(i+m,j+n)K(m,n)`,
          meaning: String.raw`Deep Learning dùng cross-correlation (trượt trực tiếp không lật kernel); hai phép tương đương sau khi học trọng số.`,
        },
        {
          label: 'Tính đồng biến (Equivariance)',
          latex: String.raw`f(g(x)) = g(f(x))`,
          meaning: String.raw`Nếu dịch chuyển ảnh đầu vào $x$ bởi phép tịnh tiến $g$, bản đồ đặc trưng $f(x)$ cũng dịch chuyển y hệt.`,
        },
      ],
      keyTakeaways: [
        String.raw`Conv2D trong PyTorch/TensorFlow thực chất là Cross-Correlation (không lật kernel $180^\circ$).`,
        String.raw`Ba trụ cột của CNN: Sparse interactions (giảm FLOPs + bộ nhớ), Parameter sharing (giảm số tham số), Translation equivariance.`,
        String.raw`CNN không tự nhiên đồng biến với phép xoay hoặc phóng to/thu nhỏ.`,
      ],
      commonPitfalls: [
        String.raw`Nhầm lẫn rằng Parameter sharing làm giảm số phép toán khi forward — thực chất chính Sparse interactions (kích thước kernel nhỏ) mới giảm số phép toán, còn Parameter sharing giảm số tham số cần lưu và học.`,
        String.raw`Nhầm **Equivariance** (đầu vào dịch $\implies$ đầu ra dịch theo) với **Invariance** (đầu vào dịch $\implies$ đầu ra giữ nguyên không đổi).`,
      ],
    },
    {
      id: 'm12-s2',
      title: '2. [CNN] Kích Thước Tensor, Tham Số, Pooling & Các Biến Thể',
      englishTerms: [
        'Output Volume Dimensions',
        'Valid / Same / Full Padding',
        'Stride & 1x1 Convolution',
        'Max & Average Pooling',
        'Translation Invariance',
        'Locally Connected & Tiled Convolution',
      ],
      slidePages: '25–42 (Ch06-Convolutional Networks (1).pdf)',
      whyItMatters: String.raw`Tính chính xác kích thước tensor đầu ra, số lượng tham số (có và không có bias) và dung lượng bộ nhớ kích hoạt (activation memory) là dạng bài tập kinh điển trong đề thi và khi thiết kế kiến trúc mạng không bị tràn VRAM GPU.`,
      intuition: String.raw`Tầng Conv nhận một khối hộp 3D ($W_1 \times H_1 \times D_1$) và trượt $K$ bộ lọc 3D kích thước $F \times F \times D_1$ (mỗi bộ lọc luôn **xuyên suốt toàn bộ chiều sâu $D_1$**!) để tạo ra khối hộp đầu ra có chiều sâu mới đúng bằng $K$. Sau đó, **Pooling** đóng vai trò "tóm tắt cục bộ": chỉ quan tâm đặc trưng đó **có xuất hiện hay không** trong vùng lân cận thay vì quan tâm nó nằm lệch 1–2 pixel ở đâu.`,
      mathContent: String.raw`### 2.1 Công thức Tầng Tích Chập (Slide trang 25–28)

Nhận khối đầu vào kích thước $W_1 \times H_1 \times D_1$ và $4$ siêu tham số: số bộ lọc $K$, kích thước không gian bộ lọc $F$, bước trượt (stride) $S$, lề đệm số 0 (zero padding) $P$:

- **Kích thước đầu ra $W_2 \times H_2 \times D_2$:**
  $$W_2 = \left\lfloor \frac{W_1 - F + 2P}{S} \right\rfloor + 1, \qquad H_2 = \left\lfloor \frac{H_1 - F + 2P}{S} \right\rfloor + 1, \qquad D_2 = K$$
- **Số tham số học được:** Mỗi bộ lọc cần $F \cdot F \cdot D_1$ trọng số và $1$ bias:
  $$\text{Params}_{\text{with bias}} = (F \cdot F \cdot D_1 + 1) \cdot K, \qquad \text{Params}_{\text{no bias}} = (F \cdot F \cdot D_1) \cdot K$$
- **Bộ nhớ kích hoạt (Activation memory, float32 = 4 bytes):**
  $$\text{Memory}_{\text{forward}} = W_2 \times H_2 \times D_2 \times 4\text{ bytes}$$

**Ví dụ từ Slide trang 25–26:** Đầu vào $32 \times 32 \times 3$, dùng $K = 10$ bộ lọc $5 \times 5$, $S = 1$, $P = 2$:
- $W_2 = H_2 = \frac{32 - 5 + 2(2)}{1} + 1 = 32 \implies$ Đầu ra $32 \times 32 \times 10$.
- Số tham số $= (5 \times 5 \times 3 + 1) \times 10 = 76 \times 10 = 760$ tham số (nếu bỏ bias: $750$).

### 2.2 Tầng Gộp (Pooling — Slide trang 29–34)

Pooling thay giá trị đầu ra tại một vị trí bằng **thống kê tóm tắt** (Max hoặc Average) của vùng lân cận kích thước $F \times F$, bước trượt $S$:
- Kích thước đầu ra: $W_2 = \lfloor (W_1 - F)/S \rfloor + 1$, giữ nguyên chiều sâu $D_2 = D_1$, và có **$0$ tham số học được**.
- **Tiên nghiệm bất biến dịch chuyển cục bộ (Local Translation Invariance):** Giúp biểu diễn xấp xỉ bất biến với các dịch chuyển nhỏ của đầu vào ("quan tâm đặc trưng có mặt hay không hơn là vị trí chính xác").
- **Xử lý đầu vào kích thước thay đổi:** Global Pooling thu gọn mọi bản đồ $H \times W \times C$ về $1 \times 1 \times C$.
- **Nhược điểm:** Phức tạp hóa các mô hình cần thông tin vị trí chính xác từ trên xuống (như Autoencoder giải mã hoặc Boltzmann Machine).

### 2.3 Các biến thể Padding, Stride & Convolution (Slide trang 35–42)

1. **Ba chế độ Padding (với $S = 1$):**
   - **Valid ($P = 0$):** Không đệm $\implies$ đầu ra thu nhỏ $W_2 = W_1 - F + 1$.
   - **Same ($P = \frac{F - 1}{2}$ với $F$ lẻ):** Giữ nguyên kích thước không gian $W_2 = W_1$.
   - **Full ($P = F - 1$):** Mọi phần tử đầu vào chạm kernel đủ $F^2$ lần $\implies$ đầu ra phình to $W_2 = W_1 + F - 1$.
2. **Tích chập $1 \times 1$:** Không trộn lân cận không gian mà trộn tuyến tính theo **chiều sâu (channels)** tại mỗi pixel — dùng để giảm/tăng số kênh (bottleneck trong GoogLeNet, ResNet).
3. **Locally Connected Layers (Unshared Convolutions):** Giữ tương tác thưa (local kernel) nhưng **không chia sẻ tham số** giữa các vị trí — dùng khi đặc trưng gắn chặt với vị trí cố định (ví dụ nhận diện khuôn mặt căn thẳng).
4. **Tiled Convolution:** Trung gian giữa Conv chuẩn và Locally Connected — luân phiên sử dụng tuần hoàn một nhóm nhỏ $t$ bộ trọng số thay vì $1$ bộ duy nhất.`,
      formulas: [
        {
          label: 'Kích thước đầu ra Conv2D',
          latex: String.raw`W_2 = \left\lfloor \frac{W_1 - F + 2P}{S} \right\rfloor + 1, \qquad D_2 = K`,
          meaning: String.raw`Áp dụng tương tự cho chiều cao $H_2$; lưu ý Pool thường có $P=0$ và giữ nguyên $D_2 = D_1$.`,
        },
        {
          label: 'Số tham số tầng Conv2D',
          latex: String.raw`\text{Params} = (F \cdot F \cdot D_1 + 1) \cdot K`,
          meaning: String.raw`Mỗi bộ lọc trong $K$ bộ lọc có $F^2 D_1$ trọng số nối hết toàn bộ $D_1$ kênh vào và $1$ bias.`,
        },
      ],
      keyTakeaways: [
        String.raw`Một bộ lọc 2D thực chất là khối 3D $F \times F \times D_1$ quét qua không gian $(W_1, H_1)$ để cho ra 1 lát cắt đầu ra.`,
        String.raw`Valid ($P=0$) làm co ảnh; Same ($P=(F-1)/2, S=1$) giữ nguyên kích thước; Full ($P=F-1$) làm nở ảnh.`,
        String.raw`Pooling giúp bất biến tịnh tiến cục bộ và giảm kích thước không gian với $0$ tham số.`,
      ],
      commonPitfalls: [
        String.raw`Quên nhân thêm chiều sâu kênh đầu vào $D_1$ khi tính số tham số của tầng Conv: phải là $F \times F \times D_1 \times K$, KHÔNG phải $F \times F \times K$!`,
        String.raw`Nhầm lẫn cho rằng tầng Pooling làm thay đổi số kênh $D_1$ — Pooling tác động độc lập trên từng kênh nên $D_2 = D_1$.`,
      ],
    },
    {
      id: 'm12-s3',
      title: '3. [CNN] Nghiên Cứu Điển Hình: AlexNet, ZFNet, VGGNet & GoogLeNet',
      englishTerms: [
        'AlexNet (2012)',
        'ZFNet (2013)',
        'VGGNet (2014)',
        'Effective Receptive Field',
        'Forward Memory Bottleneck',
        'GoogLeNet & Inception',
      ],
      slidePages: '49–59 (Ch06-Convolutional Networks (1).pdf)',
      whyItMatters: String.raw`Bốn kiến trúc kinh điển trên ImageNet thể hiện rõ dòng tiến hóa tư duy thiết kế CNN: từ bộ lọc lớn $11 \times 11$ của AlexNet sang chuỗi bộ lọc nhỏ $3 \times 3$ của VGGNet (ít tham số hơn, sâu hơn), và cuối cùng loại bỏ hoàn toàn các tầng Fully Connected cồng kềnh bằng Inception + Global Average Pooling trong GoogLeNet.`,
      intuition: String.raw`Tại sao VGGNet thay một kính lúp $5 \times 5$ bằng **hai kính lúp $3 \times 3$ xếp chồng**?
- Nhìn từ đầu vào, hai lớp $3 \times 3$ vẫn bao phủ vùng nhìn $5 \times 5$ y hệt!
- Nhưng tổng số trọng số giảm từ $25 C^2$ xuống còn $2 \times 9 C^2 = 18 C^2$ (tiết kiệm **$28\%$** tham số), lại kẹp thêm **2 hàm ReLU** thay vì 1 để biểu diễn phi tuyến mạnh hơn!`,
      mathContent: String.raw`### 3.1 AlexNet (2012 — Slide trang 50–52)

Kiến trúc đột phá đưa Deep Learning trở lại tâm điểm (top-5 error giảm từ $26\%$ xuống $15.4\%$ với ensemble 7 CNN):
- **Luồng tensor chính:** Input $227\times 227\times 3 \xrightarrow{\text{CONV1 } 11\times 11, S=4} 55\times 55\times 96 \xrightarrow{\text{POOL1 } 3\times 3, S=2} 27\times 27\times 96 \xrightarrow{\text{CONV2 } 5\times 5, P=2} 27\times 27\times 256 \xrightarrow{\text{POOL2}} 13\times 13\times 256 \xrightarrow{\text{CONV3,4,5 } 3\times 3} 13\times 13\times 256 \xrightarrow{\text{POOL3}} 6\times 6\times 256 \xrightarrow{\text{FC6,7,8}} 4096 \to 4096 \to 1000$.
- **Đóng góp kỹ thuật:** Lần đầu dùng **ReLU**, Dropout $0.5$, Local Response Normalization (LRN — ngày nay ít dùng), Data Augmentation mạnh, SGD Momentum $0.9$, Weight Decay $5\times 10^{-4}$.

### 3.2 ZFNet (2013 — Slide trang 53)

Cải tiến trực tiếp từ AlexNet nhờ trực quan hóa bộ lọc:
- Sửa CONV1 từ $11\times 11$ stride $4$ xuống **$7\times 7$ stride $2$** (giữ thông tin mịn hơn ở tầng đầu).
- Tăng số bộ lọc CONV3, 4, 5 từ $(384, 384, 256)$ lên $(512, 1024, 512)$.
- Hạ ImageNet top-5 error từ $15.4\%$ xuống $14.8\%$.

### 3.3 VGGNet (2014 — Slide trang 54–56)

Chuẩn hóa kiến trúc đồng nhất: **chỉ dùng $3\times 3$ CONV ($S=1, P=1$) và $2\times 2$ MAX POOL ($S=2$)**, giảm top-5 error xuống $7.3\%$.

**Phân tích Bộ nhớ & Tham số của VGG-16 (Slide trang 55–56):**
- **Nghịch lý bộ nhớ (Memory nằm ở tầng đầu!):** Tầng CONV3-64 đầu tiên có kích thước $224\times 224\times 64 \approx 3.2\text{M}$ activations ($\approx 12.25\text{ MiB}$ ở float32), chỉ tính riêng hai tầng CONV3-64 đã chiếm hơn $25\%$ tổng bộ nhớ toàn mạng. Tổng cộng toàn bộ một lượt forward có $\approx 24\text{M}$ activations:
  $$\text{Forward Memory} \approx 24\text{M} \times 4\text{ bytes} \approx 93\text{ MB / ảnh}$$
  *(Khi huấn luyện cần lưu cả gradient cho backward nên tốn gấp đôi: $\approx 186\text{ MB / ảnh}$!)*
- **Nghịch lý tham số (Params nằm ở tầng FC cuối!):** Tổng tham số $\approx 138\text{M}$, trong đó **riêng tầng FC đầu tiên** nối $7\times 7\times 512 = 25{,}088$ vào $4096$ nơ-ron đã ngốn $7 \times 7 \times 512 \times 4096 = 102{,}760{,}448$ tham số ($\approx 74.5\%$ toàn mạng!).

### 3.4 GoogLeNet (2014 — Slide trang 57–59)

Vô địch ILSVRC 2014 ($6.67\%$ top-5 error) với **Module Inception** (chạy song song các nhánh $1\times 1$, $3\times 3$, $5\times 5$ và MaxPool rồi nối theo chiều sâu, dùng $1\times 1$ conv làm cổ chai giảm kênh) và **loại bỏ hoàn toàn các tầng FC cồng kềnh** ở cuối bằng Global Average Pooling:
- Chỉ còn **$5$ triệu tham số** ($12\times$ ít hơn AlexNet và $27\times$ ít hơn VGGNet)!`,
      formulas: [
        {
          label: 'So sánh trọng số hai tầng 3×3 vs một tầng 5×5 (C kênh)',
          latex: String.raw`\text{Params}_{2 \times (3\times 3)} = 2(3^2 C^2) = 18 C^2 \quad\text{vs.}\quad \text{Params}_{5\times 5} = 25 C^2`,
          meaning: String.raw`Hai tầng $3\times 3$ có cùng receptive field $5\times 5$ nhưng tiết kiệm $28\%$ trọng số và có thêm 1 lớp phi tuyến.`,
        },
        {
          label: 'Tổng bộ nhớ kích hoạt Forward của VGG-16',
          latex: String.raw`24\text{M activations} \times 4\text{ bytes} \approx 93\text{ MB / ảnh} \quad (\times 2 \text{ khi Backward})`,
          meaning: String.raw`Phần lớn bộ nhớ tập trung ở các tầng Conv đầu tiên do kích thước không gian $224\times 224$ còn rất lớn.`,
        },
      ],
      keyTakeaways: [
        String.raw`Trong CNN cổ điển (VGG/AlexNet), **bộ nhớ activation** tập trung ở các tầng Conv đầu, còn **số lượng tham số** tập trung áp đảo ở các tầng FC cuối.`,
        String.raw`Chồng nhiều kernel $3\times 3$ thay kernel lớn ($5\times 5, 7\times 7$) vừa giữ nguyên receptive field vừa giảm tham số và tăng độ sâu phi tuyến.`,
        String.raw`GoogLeNet bỏ FC layers giúp giảm tham số xuống chỉ còn $5\text{M}$ nhưng đạt $6.67\%$ top-5 error.`,
      ],
      commonPitfalls: [
        String.raw`Nhầm kích thước đầu vào của AlexNet trong slide là $224\times 224$ — thực tế với CONV1 $11\times 11, S=4, P=0$ để ra đúng $55\times 55$, đầu vào phải là **$227 \times 227 \times 3$** ($\frac{227 - 11}{4} + 1 = 55$).`,
      ],
    },
    {
      id: 'm12-s4',
      title: '4. [RNN] Trải Đồ Thị Tính Toán, Các Mẫu Thiết Kế, Teacher Forcing & BPTT',
      englishTerms: [
        'Unfolding Computational Graphs',
        'Hidden-to-Hidden Recurrence',
        'Output-to-Hidden Recurrence',
        'Teacher Forcing',
        'Exposure Bias',
        'Back-Propagation Through Time (BPTT)',
      ],
      slidePages: '3–28 (Ch07-Recursive Nets (1).pdf)',
      whyItMatters: String.raw`CNN xử lý tuyệt vời dữ liệu lưới kích thước cố định, nhưng văn bản, giọng nói hay chuỗi thời gian có **độ dài biến thiên** và **ngữ cảnh phụ thuộc thứ tự**. RNN giải quyết bằng cách chia sẻ cùng một bộ tham số $(U, W, V)$ qua từng bước thời gian $t$, cho phép tổng quát hóa sang chuỗi có độ dài chưa từng gặp khi huấn luyện.`,
      intuition: String.raw`Hãy tưởng tượng bạn đọc một cuốn sách từng chữ một: khi đọc tới chữ thứ $t$, trí nhớ ngắn hạn của bạn ($h^{(t)}$) được cập nhật bằng cách **trộn ký ức cũ ($h^{(t-1)}$) với từ mới vừa đọc ($x^{(t)}$)** theo cùng một quy tắc não bộ không đổi theo thời gian. Khi cần học từ sai lầm ở cuối câu, thuật toán **BPTT** lần ngược từng bước thời gian để quy trách nhiệm cho $U, W, V$ ở mọi vị trí.`,
      mathContent: String.raw`### 4.1 Trải đồ thị tính toán (Unfolding Computational Graphs — Slide trang 3–7)

Hệ động lực cổ điển có dạng $s^{(t)} = f(s^{(t-1)}; \theta)$, với đầu vào $x^{(t)}$ trở thành:

$$h^{(t)} = f(h^{(t-1)}, x^{(t)}; \theta)$$

Khi **trải (unfold)** đồ thị hồi quy theo thời gian $t = 1, \dots, \tau$, mạng hồi quy tương đương một mạng truyền thẳng rất sâu với **tham số chia sẻ** $\theta$ ở mọi bước. Nhờ chia sẻ tham số, mô hình học được từ ít mẫu hơn và xử lý được chuỗi độ dài bất kỳ.

### 4.2 Ba mẫu thiết kế RNN & Teacher Forcing (Slide trang 11–19)

1. **Hidden-to-Hidden Recurrence (xuất đầu ra ở mỗi bước):**
   $$a^{(t)} = b + W h^{(t-1)} + U x^{(t)}, \qquad h^{(t)} = \tanh(a^{(t)}), \qquad o^{(t)} = c + V h^{(t)}, \qquad \hat{y}^{(t)} = \mathrm{softmax}(o^{(t)})$$
   Mạnh về tính toán (Turing-complete): trạng thái ẩn $h^{(t)}$ lưu giữ thông tin phong phú về quá khứ.
2. **Output-to-Hidden Recurrence (chỉ nối từ $o^{(t-1)}$ sang $h^{(t)}$):** Ít năng lực hơn (không thể mô phỏng máy Turing tổng quát) vì đầu ra $o^{(t-1)}$ bị ép khớp nhãn thực nên khó giữ toàn bộ lịch sử ẩn. Tuy nhiên, nó cho phép huấn luyện song song từng bước bằng **Teacher Forcing**:
   - **Teacher Forcing:** Xuất phát từ cực đại hợp lý có điều kiện:
     $$\log p(y^{(1)}, y^{(2)} \mid x^{(1)}, x^{(2)}) = \log p(y^{(2)} \mid y^{(1)}, x^{(1)}, x^{(2)}) + \log p(y^{(1)} \mid x^{(1)}, x^{(2)})$$
     Khi **train**, thay vì đưa dự đoán $\hat{y}^{(t-1)}$ của chính mạng quay lại làm đầu vào cho bước $t$, ta đưa **nhãn đúng $y^{(t-1)}$**.
   - **Nhược điểm (Slide trang 19):** Ở chế độ sinh tự do khi **test** (open-loop mode), không có nhãn đúng nên mạng phải dùng lại dự đoán $\hat{y}^{(t-1)}$ của chính nó — gây sai lệch phân phối đầu vào giữa Train và Test (**Exposure Bias**), sai số ở bước đầu có thể kéo dây chuyền sai các bước sau.
3. **Many-to-One:** Nối ẩn-sang-ẩn, đọc hết toàn bộ chuỗi $x^{(1)}, \dots, x^{(\tau)}$ rồi chỉ xuất một đầu ra ở cuối (ví dụ phân loại cảm xúc câu).

### 4.3 Lan truyền ngược theo thời gian (BPTT — Slide trang 20–26)

Với loss tổng $L = \sum_{t=1}^{\tau} L^{(t)}$ (trong đó $\frac{\partial L}{\partial L^{(t)}} = 1$) và softmax + cross-entropy tại mỗi bước:
1. **Gradient tại đầu ra $o^{(t)}$:**
   $$\left(\nabla_{o^{(t)}} L\right)_i = \hat{y}_i^{(t)} - \mathbf{1}_{i, y^{(t)}}$$
2. **Lan truyền ngược qua trạng thái ẩn (từ $t = \tau$ ngược về $1$):**
   Tại bước cuối $\tau$, $\nabla_{h^{(\tau)}} L = V^\top \nabla_{o^{(\tau)}} L$. Với $t < \tau$:
   $$\nabla_{h^{(t)}} L = W^\top \mathrm{diag}\left(1 - \left(h^{(t+1)}\right)^2\right) \nabla_{h^{(t+1)}} L + V^\top \nabla_{o^{(t)}} L$$
3. **Gradient của các tham số chia sẻ (cộng dồn qua mọi bước thời gian $t$):**
   $$\nabla_c L = \sum_t \nabla_{o^{(t)}} L, \qquad \nabla_b L = \sum_t \mathrm{diag}\left(1 - (h^{(t)})^2\right) \nabla_{h^{(t)}} L$$
   $$\nabla_V L = \sum_t (\nabla_{o^{(t)}} L)\,(h^{(t)})^\top$$
   $$\nabla_W L = \sum_t \mathrm{diag}\left(1 - (h^{(t)})^2\right) (\nabla_{h^{(t)}} L)\,(h^{(t-1)})^\top$$
   $$\nabla_U L = \sum_t \mathrm{diag}\left(1 - (h^{(t)})^2\right) (\nabla_{h^{(t)}} L)\,(x^{(t)})^\top$$`,
      formulas: [
        {
          label: 'Phương trình Forward của Vanilla RNN',
          latex: String.raw`h^{(t)} = \tanh\left(b + W h^{(t-1)} + U x^{(t)}\right), \qquad o^{(t)} = c + V h^{(t)}`,
          meaning: String.raw`Trạng thái ẩn $h^{(t)}$ kết hợp thông tin quá khứ $h^{(t-1)}$ và đầu vào hiện tại $x^{(t)}$ qua bộ trọng số dùng chung $(W, U, b)$.`,
        },
        {
          label: 'Đệ quy BPTT cho trạng thái ẩn h⁽ᵗ⁾',
          latex: String.raw`\nabla_{h^{(t)}} L = W^\top \mathrm{diag}\left(1 - (h^{(t+1)})^2\right) \nabla_{h^{(t+1)}} L + V^\top \nabla_{o^{(t)}} L`,
          meaning: String.raw`Vì $\frac{d}{da}\tanh(a) = 1 - \tanh^2(a) = 1 - (h)^2$, gradient từ tương lai đi ngược qua $W^\top$ và bị nhân thêm $(1 - (h^{(t+1)})^2)$.`,
        },
        {
          label: 'Gradient của ma trận hồi quy W',
          latex: String.raw`\nabla_W L = \sum_{t=1}^{\tau} \mathrm{diag}\left(1 - (h^{(t)})^2\right) (\nabla_{h^{(t)}} L)\,(h^{(t-1)})^\top`,
          meaning: String.raw`Vì $W$ được dùng chung ở mọi bước, gradient tổng bằng tổng đóng góp từ từng bước thời gian $t$.`,
        },
      ],
      keyTakeaways: [
        String.raw`Unfolding biến đồ thị hồi quy thành mạng sâu với trọng số dùng chung qua thời gian.`,
        String.raw`Teacher Forcing dùng nhãn thật $y^{(t-1)}$ thay vì $\hat{y}^{(t-1)}$ khi train, giúp hội tụ nhanh nhưng dễ gặp Exposure Bias ở chế độ open-loop lúc test.`,
        String.raw`BPTT lan truyền gradient ngược từ $t=\tau$ về $t=1$ và cộng dồn gradient cho $U, W, V, b, c$ qua mọi bước thời gian.`,
      ],
      commonPitfalls: [
        String.raw`Quên cộng dồn gradient qua **tất cả** các bước thời gian $t=1\dots\tau$ khi tính $\nabla_W L$ hoặc $\nabla_U L$ trong BPTT.`,
        String.raw`Quên nhân hệ số đạo hàm $\tanh'(a^{(t)}) = 1 - (h^{(t)})^2$ khi lùi từ $h^{(t)}$ về $a^{(t)}$ hoặc về $h^{(t-1)}$.`,
      ],
    },
    {
      id: 'm12-s5',
      title: '5. [RNN] Bidirectional RNN, Encoder–Decoder, Recursive Net & LSTM',
      englishTerms: [
        'Bidirectional RNN',
        'Encoder-Decoder (Seq2Seq)',
        'Recursive Neural Networks',
        'Long-Term Dependencies',
        'Vanishing & Exploding Gradients',
        'LSTM (Forget, Input, Output Gates)',
      ],
      slidePages: '32–54 (Ch07-Recursive Nets (1).pdf)',
      whyItMatters: String.raw`Vanilla RNN gặp vấn đề chết người khi chuỗi dài hơn 10–20 bước: phép nhân lặp qua $W^\top$ khiến gradient hoặc **tắt lịm về 0 (vanishing)** nên quên mất ngữ cảnh xa, hoặc **bùng nổ lên vô cùng (exploding)**. **LSTM** (và các biến thể kiến trúc như Bidirectional RNN, Seq2Seq, Recursive Net) chính là lời giải lịch sử cho phụ thuộc dài hạn.`,
      intuition: String.raw`Tại sao **LSTM** nhớ được thông tin từ đầu đoạn văn tới tận cuối đoạn văn?
Hãy tưởng tượng bên cạnh sổ nháp ngắn hạn $h^{(t)}$, LSTM có một **băng chuyền cao tốc $s^{(t)}$ (Cell State)** chạy thẳng xuyên suốt thời gian:
- **Cổng Quên ($f_t$ — Forget Gate):** Quyết định giữ lại bao nhiêu $\%$ ký ức cũ trên băng chuyền ($f_t \approx 1 \implies$ thông tin và gradient đi thẳng qua không bị suy hao!).
- **Cổng Nhập ($g_t$ — External Input Gate):** Quyết định nạp thêm bao nhiêu thông tin mới vào băng chuyền.
- **Cổng Xuất ($q_t$ — Output Gate):** Quyết định đọc phần nào từ băng chuyền $s^{(t)}$ ra thành trạng thái ẩn $h^{(t)}$.`,
      mathContent: String.raw`### 5.1 Các mở rộng kiến trúc RNN (Slide trang 32–46)

1. **Bidirectional RNNs (Slide trang 32–35):**
   - RNN chuẩn chỉ có tính nhân quả (causal: chỉ nhìn quá khứ $1 \dots t$).
   - Nhiều bài toán (gán nhãn từ loại, nhận diện giọng nói) cần ngữ cảnh cả **tương lai** $t \dots \tau$. Bidirectional RNN kết hợp hai luồng độc lập: $h^{(t)}$ chạy xuôi từ trái sang phải và $g^{(t)}$ chạy ngược từ phải sang trái để cùng dự đoán $y^{(t)}$.
2. **Encoder–Decoder / Sequence-to-Sequence (Slide trang 36–41):**
   - Ánh xạ chuỗi đầu vào $X = (x^{(1)}, \dots, x^{(n_x)})$ sang chuỗi đầu ra $Y = (y^{(1)}, \dots, y^{(n_y)})$ có **độ dài khác nhau** (dịch máy, hỏi đáp, nhận diện tiếng nói).
   - **Encoder** nén toàn bộ $X$ thành vector/chuỗi ngữ cảnh $C$; **Decoder** sinh $Y$ có điều kiện trên $C$. **Hạn chế:** Nếu $C$ là một vector cố định có chiều quá nhỏ, nó trở thành nút thắt cổ chai khi chuỗi đầu vào rất dài (tiền đề cho cơ chế Attention sau này).
3. **Deep RNNs & Recursive Neural Networks (Slide trang 42–46):**
   - **Deep RNNs:** Chồng nhiều tầng ẩn theo chiều sâu (giữa $x\to h$, $h\to h$, hoặc $h\to o$).
   - **Recursive Neural Networks:** Tổng quát hóa RNN từ đồ thị dạng chuỗi (chain) sang **đồ thị dạng cây sâu (tree)** (ví dụ cây cú pháp trong NLP). **Ưu điểm lớn:** Với chuỗi độ dài $\tau$, độ sâu lan truyền giảm mạnh từ $\tau$ xuống còn **$O(\log \tau)$**, giúp rút ngắn quãng đường xử lý phụ thuộc dài hạn!

### 5.2 Thách thức phụ thuộc dài hạn & LSTM (Slide trang 47–54)

Khi nhân lặp ma trận $W$ qua $T$ bước thời gian ($W^T$), nếu giá trị riêng $\lambda_i$ của $W$:
- $|\lambda_i| < 1 \implies \lambda_i^T \to 0$ (**Vanishing gradient** — rất thường gặp do cả $\tanh' \le 1$).
- $|\lambda_i| > 1 \implies \lambda_i^T \to \infty$ (**Exploding gradient** — xử lý bằng **Gradient Clipping**).

**Kiến trúc Long Short-Term Memory — LSTM (Hochreiter & Schmidhuber, 1997 — Slide trang 52–53):**

LSTM đưa vào **vòng tự lặp tuyến tính (self-loop)** trên trạng thái nội bộ $s^{(t)}$ với trọng số tự lặp **được điều khiển động bởi ngữ cảnh** thông qua các cổng sigmoid $\sigma(\cdot) \in (0, 1)$:

- **Forget gate ($f_i^{(t)}$):**
  $$f_i^{(t)} = \sigma\left(b_i^f + \sum_j U_{i,j}^f x_j^{(t)} + \sum_j W_{i,j}^f h_j^{(t-1)}\right)$$
- **External input gate ($g_i^{(t)}$):**
  $$g_i^{(t)} = \sigma\left(b_i^g + \sum_j U_{i,j}^g x_j^{(t)} + \sum_j W_{i,j}^g h_j^{(t-1)}\right)$$
- **Internal / Cell state ($s_i^{(t)}$):**
  $$s_i^{(t)} = f_i^{(t)} s_i^{(t-1)} + g_i^{(t)} \sigma\left(b_i + \sum_j U_{i,j} x_j^{(t)} + \sum_j W_{i,j} h_j^{(t-1)}\right)$$
  *(Lưu ý: Slide Ch07 theo sách Goodfellow dùng $\sigma(\cdot)$ cho thành phần ứng viên đầu vào; nhiều framework hiện đại như PyTorch/TensorFlow dùng $\tanh(\cdot)$ để giá trị ứng viên nằm trong $(-1, 1)$).*
- **Output gate ($q_i^{(t)}$) và Hidden state ($h_i^{(t)}$):**
  $$q_i^{(t)} = \sigma\left(b_i^o + \sum_j U_{i,j}^o x_j^{(t)} + \sum_j W_{i,j}^o h_j^{(t-1)}\right), \qquad h_i^{(t)} = \tanh\left(s_i^{(t)}\right)\, q_i^{(t)}$$

**Vì sao Forget Gate giải quyết Vanishing Gradient?**
Đạo hàm trực tiếp dọc theo cell state từ $t$ về $t-1$ là:
$$\frac{\partial s_i^{(t)}}{\partial s_i^{(t-1)}} = f_i^{(t)} + \text{(các nhánh gián tiếp qua } h^{(t-1)}\text{)}$$
Khi mạng học cách giữ cổng quên mở ($f_i^{(t)} \approx 1$), đạo hàm dọc đường cao tốc $s^{(t)}$ gần bằng $1^T = 1$, giúp tín hiệu sai số chảy ngược qua hàng trăm bước thời gian mà không bị suy giảm lũy thừa như $W^T$ trong Vanilla RNN!`,
      formulas: [
        {
          label: 'Cập nhật Cell State của LSTM (Slide Ch07 p.52)',
          latex: String.raw`s_i^{(t)} = f_i^{(t)} s_i^{(t-1)} + g_i^{(t)} \sigma\left(b_i + \sum_j U_{i,j} x_j^{(t)} + \sum_j W_{i,j} h_j^{(t-1)}\right)`,
          meaning: String.raw`Phép CỘNG tuyến tính giữa ký ức cũ (nhân $f_i^{(t)}$) và thông tin mới (nhân $g_i^{(t)}$) tạo đường cao tốc cho gradient.`,
        },
        {
          label: 'Output Gate & Hidden State của LSTM',
          latex: String.raw`h_i^{(t)} = \tanh\left(s_i^{(t)}\right)\, q_i^{(t)}`,
          meaning: String.raw`Cổng xuất $q_i^{(t)} \in (0, 1)$ điều tiết mức độ bộc lộ thông tin từ cell state $s_i^{(t)}$ ra ngoài.`,
        },
        {
          label: 'Độ sâu chuỗi Recursive Neural Network',
          latex: String.raw`\text{Depth}_{\text{RNN}} = \tau \quad\longrightarrow\quad \text{Depth}_{\text{Recursive Tree}} = O(\log \tau)`,
          meaning: String.raw`Cấu trúc cây nhị phân rút ngắn quãng đường lan truyền phụ thuộc từ tuyến tính xuống logarit.`,
        },
      ],
      keyTakeaways: [
        String.raw`Bidirectional RNN dùng cả quá khứ và tương lai; Encoder–Decoder ánh xạ hai chuỗi độ dài khác nhau qua context $C$.`,
        String.raw`Recursive Neural Network dùng đồ thị cây giúp giảm độ sâu phụ thuộc từ $\tau$ xuống $O(\log \tau)$.`,
        String.raw`LSTM giải quyết vanishing gradient nhờ phép cộng tuyến tính trên cell state $s_t = f_t \odot s_{t-1} + \dots$, trong đó forget gate $f_t$ tự điều chỉnh thang thời gian nhớ/quên theo ngữ cảnh.`,
      ],
      commonPitfalls: [
        String.raw`Cho rằng LSTM **miễn nhiễm hoàn toàn** với Exploding Gradient: LSTM chống tốt Vanishing Gradient nhờ đường cộng tuyến tính, nhưng vẫn có thể bị Exploding Gradient nên trong thực tế vẫn kết hợp **Gradient Clipping** (Slide trang 54).`,
        String.raw`Dùng nhầm Bidirectional RNN cho bài toán sinh văn bản thời gian thực (autoregressive decoding) — khi sinh từ tiếp theo, tương lai chưa tồn tại!`,
      ],
    },
  ],
  homework: [
    // ==================== PART A: 5 CNN PROBLEMS ====================
    {
      id: 'm12-hw1',
      title: 'Bài tập bổ sung 1 (CNN): Tính tay Tích chập 2D, ReLU & Max Pooling 2×2',
      isSupplemental: true,
      statement: String.raw`Cho ảnh đầu vào $1$ kênh kích thước $4 \times 4$ và bộ lọc $3 \times 3$ (cross-correlation chuẩn trong Deep Learning, bias $b = 0$, Stride $S = 1$, Padding $P = 0$):

$$X = \begin{bmatrix} 1 & 2 & 0 & 1 \\ 3 & 1 & 2 & 0 \\ 0 & 4 & 5 & 2 \\ 2 & 1 & 3 & 1 \end{bmatrix}, \qquad K = \begin{bmatrix} 1 & 0 & -1 \\ 1 & 0 & -1 \\ 0 & 1 & 0 \end{bmatrix}$$

Sau tầng Conv2D, áp dụng kích hoạt **ReLU** rồi qua tầng **Max Pooling $2 \times 2$** ($S = 2, P = 0$).`,
      subQuestions: [
        {
          id: 'm12-hw1-a',
          label: '1a (Kích thước)',
          prompt: String.raw`Tính chiều rộng (bằng chiều cao) $W_2$ của bản đồ đặc trưng sau tầng Conv2D.`,
          checkType: 'number',
          expectedValue: 2,
          tolerance: 0.01,
          unitOrFormatHint: 'Số nguyên (vd: 2)',
          formulaHint: String.raw`$W_2 = \lfloor (W_1 - F + 2P)/S \rfloor + 1$`,
          stepByStepSolution: String.raw`$$W_2 = \frac{4 - 3 + 2(0)}{1} + 1 = 2 \implies \text{Bản đồ đặc trưng } 2 \times 2$$`,
        },
        {
          id: 'm12-hw1-b',
          label: '1b (Y[0,0])',
          prompt: String.raw`Tính giá trị tại ô góc trên trái $Y_{0,0}$ của đầu ra Conv2D (trước ReLU).`,
          checkType: 'number',
          expectedValue: 6,
          tolerance: 0.01,
          unitOrFormatHint: 'Số nguyên (vd: 6)',
          formulaHint: String.raw`Nhân từng phần tử cửa sổ $3\times 3$ góc trên trái với $K$ rồi cộng lại.`,
          stepByStepSolution: String.raw`Cửa sổ tại $(0,0)$ gồm hàng $0..2$, cột $0..2$:
$$\begin{bmatrix} 1 & 2 & 0 \\ 3 & 1 & 2 \\ 0 & 4 & 5 \end{bmatrix} \odot \begin{bmatrix} 1 & 0 & -1 \\ 1 & 0 & -1 \\ 0 & 1 & 0 \end{bmatrix}$$
$$Y_{0,0} = (1\cdot 1 + 2\cdot 0 + 0\cdot (-1)) + (3\cdot 1 + 1\cdot 0 + 2\cdot (-1)) + (0\cdot 0 + 4\cdot 1 + 5\cdot 0) = 1 + 1 + 4 = 6$$`,
        },
        {
          id: 'm12-hw1-c',
          label: '1c (Y[1,0])',
          prompt: String.raw`Tính giá trị tại ô góc dưới trái $Y_{1,0}$ của đầu ra Conv2D (trước ReLU).`,
          checkType: 'number',
          expectedValue: -3,
          tolerance: 0.01,
          unitOrFormatHint: 'Số nguyên (vd: -3)',
          formulaHint: String.raw`Trượt cửa sổ xuống hàng $1..3$, cột $0..2$ và nhân chập với $K$.`,
          stepByStepSolution: String.raw`Tính toàn bộ 4 ô của ma trận $Y$:
- $Y_{0,0} = 6$
- $Y_{0,1}$ (hàng $0..2$, cột $1..3$): $(2\cdot 1 - 1) + (1\cdot 1 - 0) + (5\cdot 1) = 1 + 1 + 5 = 7$
- $Y_{1,0}$ (hàng $1..3$, cột $0..2$):
$$\begin{bmatrix} 3 & 1 & 2 \\ 0 & 4 & 5 \\ 2 & 1 & 3 \end{bmatrix} \odot K = (3 - 2) + (0 - 5) + (1) = 1 - 5 + 1 = -3$$
- $Y_{1,1}$ (hàng $1..3$, cột $1..3$): $(1 - 0) + (4 - 2) + (3) = 1 + 2 + 3 = 6$

Vậy $Y = \begin{bmatrix} 6 & 7 \\ -3 & 6 \end{bmatrix}$.`,
        },
        {
          id: 'm12-hw1-d',
          label: '1d (MaxPool)',
          prompt: String.raw`Sau khi áp dụng ReLU rồi Max Pooling $2 \times 2$ ($S = 2$), tính giá trị đầu ra cuối cùng.`,
          checkType: 'number',
          expectedValue: 7,
          tolerance: 0.01,
          unitOrFormatHint: 'Số nguyên (vd: 7)',
          formulaHint: String.raw`ReLU biến $-3 \to 0$, sau đó lấy $\max$ trên toàn khối $2\times 2$.`,
          stepByStepSolution: String.raw`1. Áp dụng $\mathrm{ReLU}(Y) = \max(0, Y)$:
$$\mathrm{ReLU}(Y) = \begin{bmatrix} 6 & 7 \\ 0 & 6 \end{bmatrix}$$
2. Áp dụng Max Pooling $2 \times 2$ ($S = 2$):
$$\mathrm{MaxPool} = \max(6, 7, 0, 6) = 7$$`,
        },
      ],
    },
    {
      id: 'm12-hw2',
      title: 'Bài tập bổ sung 2 (CNN): Kích thước Tensor & Số Tham Số (AlexNet)',
      isSupplemental: true,
      statement: String.raw`Xét $3$ tầng đầu tiên trong kiến trúc **AlexNet** (Slide Ch06 trang 51):
- **INPUT:** $227 \times 227 \times 3$
- **CONV1:** $K_1 = 96$ bộ lọc, kích thước $11 \times 11$, Stride $S = 4$, Padding $P = 0$ *(có bias)*
- **MAX POOL1:** kích thước $3 \times 3$, Stride $S = 2$, Padding $P = 0$
- **CONV2:** $K_2 = 256$ bộ lọc, kích thước $5 \times 5$, Stride $S = 1$, Padding $P = 2$ *(có bias)*`,
      subQuestions: [
        {
          id: 'm12-hw2-a',
          label: '2a (W_CONV1)',
          prompt: String.raw`Tính chiều rộng (bằng chiều cao) đầu ra sau tầng **CONV1**.`,
          checkType: 'number',
          expectedValue: 55,
          tolerance: 0.01,
          unitOrFormatHint: 'Số nguyên (vd: 55)',
          formulaHint: String.raw`$W_2 = \lfloor(227 - 11 + 0)/4\rfloor + 1$`,
          stepByStepSolution: String.raw`$$W_{\text{CONV1}} = \frac{227 - 11 + 0}{4} + 1 = \frac{216}{4} + 1 = 54 + 1 = 55$$
Khối đầu ra CONV1 có kích thước $55 \times 55 \times 96$.`,
        },
        {
          id: 'm12-hw2-b',
          label: '2b (Params CONV1)',
          prompt: String.raw`Tính tổng số tham số (tính cả bias) của tầng **CONV1**.`,
          checkType: 'number',
          expectedValue: 34944,
          alternateValues: [34848],
          tolerance: 1,
          unitOrFormatHint: 'Số nguyên (vd: 34944)',
          formulaHint: String.raw`$(F \cdot F \cdot D_1 + 1) \cdot K_1$`,
          stepByStepSolution: String.raw`Mỗi bộ lọc có $11 \times 11 \times 3 = 363$ trọng số và $1$ bias $\implies 364$ tham số/bộ lọc.
$$\text{Params}_{\text{CONV1}} = (11 \times 11 \times 3 + 1) \times 96 = 364 \times 96 = 34{,}944$$
*(Nếu không tính bias: $363 \times 96 = 34{,}848$).*`,
        },
        {
          id: 'm12-hw2-c',
          label: '2c (W_POOL1)',
          prompt: String.raw`Tính chiều rộng đầu ra sau tầng **MAX POOL1**.`,
          checkType: 'number',
          expectedValue: 27,
          tolerance: 0.01,
          unitOrFormatHint: 'Số nguyên (vd: 27)',
          formulaHint: String.raw`$W_{\text{POOL1}} = \lfloor(55 - 3)/2\rfloor + 1$`,
          stepByStepSolution: String.raw`$$W_{\text{POOL1}} = \frac{55 - 3}{2} + 1 = \frac{52}{2} + 1 = 27$$
Khối đầu ra MAX POOL1 có kích thước $27 \times 27 \times 96$ (tầng Pool có $0$ tham số).`,
        },
        {
          id: 'm12-hw2-d',
          label: '2d (Params CONV2)',
          prompt: String.raw`Tính tổng số tham số (tính cả bias) của tầng **CONV2**.`,
          checkType: 'number',
          expectedValue: 614656,
          alternateValues: [614400],
          tolerance: 1,
          unitOrFormatHint: 'Số nguyên (vd: 614656)',
          formulaHint: String.raw`Đầu vào của CONV2 có $D_1 = 96$ kênh: $(5 \times 5 \times 96 + 1) \times 256$.`,
          stepByStepSolution: String.raw`Đầu vào của CONV2 là $27 \times 27 \times 96$ ($D_1 = 96$):
$$\text{Params}_{\text{CONV2}} = (5 \times 5 \times 96 + 1) \times 256 = (2400 + 1) \times 256 = 614{,}656$$
*(Không gian đầu ra vẫn là $(27 - 5 + 4)/1 + 1 = 27 \implies 27 \times 27 \times 256$. Nếu bỏ bias: $614{,}400$).*`,
        },
      ],
    },
    {
      id: 'm12-hw3',
      title: 'Bài tập bổ sung 3 (CNN): So sánh hai tầng 3×3 với một tầng 5×5 (VGGNet)',
      isSupplemental: true,
      statement: String.raw`Giả sử một bản đồ đặc trưng đầu vào có số kênh $C = 64$ ($H \times W \times 64$) và ta muốn xuất ra $C = 64$ kênh với cùng kích thước không gian ($H \times W \times 64$). So sánh hai thiết kế *(bỏ qua bias để so sánh tỷ lệ trọng số)*:
- **Phương án A:** $1$ tầng Conv $5 \times 5$, $S = 1, P = 2$.
- **Phương án B:** $2$ tầng Conv $3 \times 3$ nối tiếp nhau, đều có $S = 1, P = 1$.`,
      subQuestions: [
        {
          id: 'm12-hw3-a',
          label: '3a (Receptive Field)',
          prompt: String.raw`Trường tiếp nhận hiệu dụng (Effective Receptive Field) của $2$ tầng $3 \times 3$ nối tiếp là kích thước $R \times R$. Tìm $R$.`,
          checkType: 'number',
          expectedValue: 5,
          tolerance: 0.01,
          unitOrFormatHint: 'Số nguyên (vd: 5)',
          formulaHint: String.raw`$R_k = R_{k-1} + (F_k - 1)$ với $R_1 = 3, F_2 = 3$.`,
          stepByStepSolution: String.raw`Mỗi điểm ở đầu ra tầng 2 nhìn $3\times 3$ điểm ở tầng 1; hai đầu biên của vùng $3\times 3$ đó vươn thêm $(3-1)/2 = 1$ pixel sang mỗi phía trên ảnh gốc:
$$R = 3 + (3 - 1) = 5 \implies \text{Trường tiếp nhận } 5 \times 5$$`,
        },
        {
          id: 'm12-hw3-b',
          label: '3b (Params A: 5×5)',
          prompt: String.raw`Tính tổng số trọng số (không tính bias) của Phương án A ($1$ tầng $5 \times 5$).`,
          checkType: 'number',
          expectedValue: 102400,
          alternateValues: [102464],
          tolerance: 1,
          unitOrFormatHint: 'Số nguyên (vd: 102400)',
          formulaHint: String.raw`$5 \times 5 \times 64 \times 64$`,
          stepByStepSolution: String.raw`$$\text{Params}_A = 5 \times 5 \times 64 \times 64 = 25 \times 4096 = 102{,}400$$`,
        },
        {
          id: 'm12-hw3-c',
          label: '3c (Params B: 2×3×3)',
          prompt: String.raw`Tính tổng số trọng số (không tính bias) của Phương án B ($2$ tầng $3 \times 3$).`,
          checkType: 'number',
          expectedValue: 73728,
          alternateValues: [73856],
          tolerance: 1,
          unitOrFormatHint: 'Số nguyên (vd: 73728)',
          formulaHint: String.raw`$2 \times (3 \times 3 \times 64 \times 64)$`,
          stepByStepSolution: String.raw`$$\text{Params}_B = 2 \times (3 \times 3 \times 64 \times 64) = 18 \times 4096 = 73{,}728$$`,
        },
        {
          id: 'm12-hw3-d',
          label: '3d (% Giảm)',
          prompt: String.raw`Phương án B giảm được bao nhiêu tỷ lệ số trọng số so với Phương án A? *(Nhập số thập phân 0.28 hoặc phần trăm 28)*`,
          checkType: 'number',
          expectedValue: 0.28,
          alternateValues: [28],
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (0.28) hoặc % (28)',
          formulaHint: String.raw`$(25 - 18) / 25$`,
          stepByStepSolution: String.raw`$$\text{Tỷ lệ giảm} = \frac{102{,}400 - 73{,}728}{102{,}400} = \frac{25 - 18}{25} = \frac{7}{25} = 0.28 \; (28\%)$$
**Kết luận VGGNet:** Hai tầng $3\times 3$ có cùng receptive field $5\times 5$, ít hơn $28\%$ trọng số, và thêm $1$ lớp kích hoạt phi tuyến ReLU giúp mô hình phân biệt đặc trưng tốt hơn!`,
        },
      ],
    },
    {
      id: 'm12-hw4',
      title: 'Bài tập bổ sung 4 (CNN): Bộ nhớ Kích hoạt & Tham số trong VGG-16 (Slide p.55–56)',
      isSupplemental: true,
      statement: String.raw`Xét mạng **VGG-16** (Slide Ch06 trang 55–56) xử lý ảnh đầu vào $224 \times 224 \times 3$ ở độ chính xác đơn (**float32 = 4 bytes / số**):
- Tầng Conv đầu tiên **CONV3-64 (1)** cho khối kích hoạt kích thước $224 \times 224 \times 64$.
- Khối đặc trưng trước khi vào FC đầu tiên có kích thước $7 \times 7 \times 512$, nối đầy đủ sang tầng **FC1** gồm $4096$ nơ-ron.
- Tổng toàn bộ activations của 1 ảnh qua lượt forward là khoảng $24\text{M}$ ($\approx 93\text{ MB}$ theo slide).`,
      subQuestions: [
        {
          id: 'm12-hw4-a',
          label: '4a (Activations)',
          prompt: String.raw`Tính chính xác số lượng phần tử kích hoạt (activations) của riêng tầng **CONV3-64 (1)** ($224 \times 224 \times 64$).`,
          checkType: 'number',
          expectedValue: 3211264,
          alternateValues: [3200000],
          tolerance: 100,
          unitOrFormatHint: 'Số nguyên (vd: 3211264)',
          formulaHint: String.raw`$224 \times 224 \times 64$`,
          stepByStepSolution: String.raw`$$224 \times 224 \times 64 = 50{,}176 \times 64 = 3{,}211{,}264 \approx 3.2\text{M phần tử}$$`,
        },
        {
          id: 'm12-hw4-b',
          label: '4b (Memory MB)',
          prompt: String.raw`Tính bộ nhớ (đơn vị **MiB**, với $1\text{ MiB} = 1024^2 = 1{,}048{,}576$ bytes) để lưu riêng activations của tầng **CONV3-64 (1)** ở float32.`,
          checkType: 'number',
          expectedValue: 12.25,
          alternateValues: [12.845],
          tolerance: 0.05,
          unitOrFormatHint: 'Số thập phân (vd: 12.25)',
          formulaHint: String.raw`$\frac{3{,}211{,}264 \times 4}{1024^2}$`,
          stepByStepSolution: String.raw`Số bytes: $3{,}211{,}264 \times 4 = 12{,}845{,}056\text{ bytes}$.
Đổi sang MiB ($1024^2\text{ bytes}$):
$$\frac{12{,}845{,}056}{1{,}048{,}576} = 12.25\text{ MiB}$$
*(Nếu quy đổi theo hệ thập phân $10^6$ bytes là $12.845\text{ MB}$).*`,
        },
        {
          id: 'm12-hw4-c',
          label: '4c (Params FC1)',
          prompt: String.raw`Tính số trọng số (không tính bias) của tầng **FC1** nối từ $7 \times 7 \times 512$ sang $4096$ nơ-ron.`,
          checkType: 'number',
          expectedValue: 102760448,
          alternateValues: [102764544],
          tolerance: 100,
          unitOrFormatHint: 'Số nguyên (vd: 102760448)',
          formulaHint: String.raw`$(7 \times 7 \times 512) \times 4096$`,
          stepByStepSolution: String.raw`Số chiều sau khi làm phẳng (flatten) khối $7 \times 7 \times 512$ là $25{,}088$:
$$\text{Params}_{\text{FC1}} = 25{,}088 \times 4096 = 102{,}760{,}448 \approx 102.8\text{M tham số}$$
Riêng tầng FC1 này đã chiếm hơn $74\%$ trong tổng $138\text{M}$ tham số của VGG-16!`,
        },
        {
          id: 'm12-hw4-d',
          label: '4d (Batch 32)',
          prompt: String.raw`Theo Slide p.56, $1$ ảnh tốn $93\text{ MB}$ forward và gấp đôi ($\times 2$) cho cả forward + backward. Nếu huấn luyện với minibatch size $B = 32$, cần bao nhiêu **MB** bộ nhớ GPU chỉ riêng cho activations?`,
          checkType: 'number',
          expectedValue: 5952,
          tolerance: 50,
          unitOrFormatHint: 'Số nguyên MB (vd: 5952)',
          formulaHint: String.raw`$93 \times 2 \times 32$`,
          stepByStepSolution: String.raw`Mỗi ảnh trong quá trình huấn luyện tốn $93 \times 2 = 186\text{ MB}$.
Với minibatch $B = 32$ ảnh:
$$186\text{ MB/ảnh} \times 32\text{ ảnh} = 5{,}952\text{ MB} \approx 5.81\text{ GB}$$`,
        },
      ],
    },
    {
      id: 'm12-hw5',
      title: 'Bài tập bổ sung 5 (CNN): Equivariance (Tích chập) vs Invariance (Pooling)',
      isSupplemental: true,
      statement: String.raw`Cho tín hiệu 1D $x = [0, 0, 1, 3, 2, 0, 0]$ (chỉ số $0 \dots 6$) và phiên bản dịch phải $1$ bước $x' = [0, 0, 0, 1, 3, 2, 0]$.
Áp dụng bộ lọc 1D $k = [1, 2]$ theo phép cross-correlation Valid ($P=0, S=1$):
$$S(i) = x_i \cdot 1 + x_{i+1} \cdot 2, \qquad i = 0, 1, 2, 3, 4, 5$$`,
      subQuestions: [
        {
          id: 'm12-hw5-a',
          label: '5a (S(x)[2])',
          prompt: String.raw`Tính giá trị tại chỉ số $i = 2$ của bản đồ đặc trưng $S(x)$ ($S(x)_2$).`,
          checkType: 'number',
          expectedValue: 7,
          tolerance: 0.01,
          unitOrFormatHint: 'Số nguyên (vd: 7)',
          formulaHint: String.raw`$S(x)_2 = x_2 \cdot 1 + x_3 \cdot 2$`,
          stepByStepSolution: String.raw`Tính toàn bộ $S(x)$ cho $i = 0 \dots 5$:
- $S(x)_0 = 0(1)+0(2) = 0$
- $S(x)_1 = 0(1)+1(2) = 2$
- $S(x)_2 = 1(1)+3(2) = 7$
- $S(x)_3 = 3(1)+2(2) = 7$
- $S(x)_4 = 2(1)+0(2) = 2$
- $S(x)_5 = 0(1)+0(2) = 0$
Vậy $S(x) = [0, 2, 7, 7, 2, 0]$.`,
        },
        {
          id: 'm12-hw5-b',
          label: '5b (S(x\')[3])',
          prompt: String.raw`Tính giá trị tại chỉ số $i = 3$ của bản đồ đặc trưng sau dịch chuyển $S(x')$ ($S(x')_3$).`,
          checkType: 'number',
          expectedValue: 7,
          tolerance: 0.01,
          unitOrFormatHint: 'Số nguyên (vd: 7)',
          formulaHint: String.raw`$S(x')_3 = x'_3 \cdot 1 + x'_4 \cdot 2$`,
          stepByStepSolution: String.raw`Tính $S(x')$ cho $x' = [0, 0, 0, 1, 3, 2, 0]$:
$$S(x') = [0, 0, 2, 7, 7, 2]$$
Ta thấy $S(x')$ chính là $S(x)$ dịch phải đúng $1$ vị trí — đây là tính chất **Translation Equivariance**!`,
        },
        {
          id: 'm12-hw5-c',
          label: '5c (Global MaxPool)',
          prompt: String.raw`Áp dụng **Global Max Pooling** ($\max_i S_i$) lên cả $S(x)$ và $S(x')$. Giá trị thu được là bao nhiêu?`,
          checkType: 'number',
          expectedValue: 7,
          tolerance: 0.01,
          unitOrFormatHint: 'Số nguyên (vd: 7)',
          formulaHint: String.raw`$\max([0, 2, 7, 7, 2, 0])$`,
          stepByStepSolution: String.raw`$$\mathrm{GlobalMaxPool}(S(x)) = \max(0, 2, 7, 7, 2, 0) = 7$$
$$\mathrm{GlobalMaxPool}(S(x')) = \max(0, 0, 2, 7, 7, 2) = 7$$
Đầu ra hoàn toàn không đổi khi tín hiệu dịch chuyển — đây là tính chất **Translation Invariance**!`,
        },
        {
          id: 'm12-hw5-d',
          label: '5d (Khái niệm)',
          prompt: String.raw`Phân biệt **Equivariance** của Conv với **Invariance** của Pooling, và giải thích tại sao tích chập chuẩn KHÔNG đồng biến với phép xoay.`,
          checkType: 'self_check',
          formulaHint: String.raw`Equivariance: $f(g(x)) = g(f(x))$; Invariance: $f(g(x)) = f(x)$.`,
          stepByStepSolution: String.raw`- **Equivariance (Tích chập):** Đầu vào tịnh tiến $\implies$ bản đồ đặc trưng tịnh tiến theo y hệt ($f(T(x)) = T(f(x))$), bảo toàn vị trí tương đối.
- **Invariance (Pooling):** Đầu vào dịch nhẹ $\implies$ đầu ra tóm tắt gần như giữ nguyên ($f(T(x)) \approx f(x)$), tập trung vào câu hỏi "đặc trưng có xuất hiện hay không".
- **Tại sao Conv không đồng biến phép xoay:** Kernel $K$ trượt theo lưới Descartes $(x, y)$ với định hướng cố định (ví dụ bộ lọc phát hiện cạnh dọc sẽ không khớp cạnh ngang khi ảnh xoay $90^\circ$ trừ khi kernel đó đối xứng tròn hoặc ta dùng phép xoay ảnh lúc train/Group-Equivariant CNN).`,
        },
      ],
    },
    // ==================== PART B: 5 RNN / LSTM PROBLEMS ====================
    {
      id: 'm12-hw6',
      title: 'Bài tập bổ sung 6 (RNN): Forward Pass qua 2 bước thời gian',
      isSupplemental: true,
      statement: String.raw`Xét một mạng **Vanilla RNN** vô hướng ($1$ nơ-ron ẩn) với trạng thái ban đầu $h^{(0)} = 0$ và các tham số:
$$U = 0.5, \qquad W = 0.8, \qquad b = 0, \qquad V = 2.0, \qquad c = 0.1$$

Công thức tại bước $t$:
$$a^{(t)} = U x^{(t)} + W h^{(t-1)} + b, \qquad h^{(t)} = \tanh(a^{(t)}), \qquad o^{(t)} = V h^{(t)} + c$$

Cho chuỗi đầu vào $x^{(1)} = 1.0, \; x^{(2)} = 0.5$.`,
      subQuestions: [
        {
          id: 'm12-hw6-a',
          label: '6a (h⁽¹⁾)',
          prompt: String.raw`Tính trạng thái ẩn $h^{(1)} = \tanh(a^{(1)})$ ở bước $t = 1$.`,
          checkType: 'number',
          expectedValue: 0.4621,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (vd: 0.4621)',
          formulaHint: String.raw`$a^{(1)} = 0.5(1.0) + 0.8(0) + 0 = 0.5 \implies h^{(1)} = \tanh(0.5)$`,
          stepByStepSolution: String.raw`$$a^{(1)} = 0.5(1.0) + 0.8(0) + 0 = 0.5$$
$$h^{(1)} = \tanh(0.5) = \frac{e^{0.5} - e^{-0.5}}{e^{0.5} + e^{-0.5}} \approx 0.4621$$`,
        },
        {
          id: 'm12-hw6-b',
          label: '6b (o⁽¹⁾)',
          prompt: String.raw`Tính đầu ra $o^{(1)}$ ở bước $t = 1$.`,
          checkType: 'number',
          expectedValue: 1.0242,
          tolerance: 0.004,
          unitOrFormatHint: 'Số thập phân (vd: 1.0242)',
          formulaHint: String.raw`$o^{(1)} = V h^{(1)} + c$`,
          stepByStepSolution: String.raw`$$o^{(1)} = 2.0 \times 0.462117 + 0.1 = 1.024234 \approx 1.0242$$`,
        },
        {
          id: 'm12-hw6-c',
          label: '6c (h⁽²⁾)',
          prompt: String.raw`Tính trạng thái ẩn $h^{(2)} = \tanh(a^{(2)})$ ở bước $t = 2$.`,
          checkType: 'number',
          expectedValue: 0.5509,
          tolerance: 0.003,
          unitOrFormatHint: 'Số thập phân (vd: 0.5509)',
          formulaHint: String.raw`$a^{(2)} = 0.5(0.5) + 0.8 h^{(1)} + 0$`,
          stepByStepSolution: String.raw`$$a^{(2)} = 0.5(0.5) + 0.8(0.462117) + 0 = 0.25 + 0.369694 = 0.619694$$
$$h^{(2)} = \tanh(0.619694) \approx 0.5509$$`,
        },
        {
          id: 'm12-hw6-d',
          label: '6d (o⁽²⁾)',
          prompt: String.raw`Tính đầu ra $o^{(2)}$ ở bước $t = 2$.`,
          checkType: 'number',
          expectedValue: 1.2018,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 1.2018)',
          formulaHint: String.raw`$o^{(2)} = 2.0 h^{(2)} + 0.1$`,
          stepByStepSolution: String.raw`$$o^{(2)} = 2.0 \times 0.550915 + 0.1 \approx 1.2018$$`,
        },
      ],
    },
    {
      id: 'm12-hw7',
      title: 'Bài tập bổ sung 7 (RNN): So sánh Teacher Forcing vs Chế độ Open-Loop',
      isSupplemental: true,
      statement: String.raw`Xét mạng RNN có **liên kết hồi quy từ đầu ra (Output-to-Hidden Recurrence)**:
$$h^{(t)} = \mathrm{ReLU}\left(U x^{(t)} + W_y \tilde{y}^{(t-1)}\right), \qquad \hat{y}^{(t)} = V h^{(t)}$$
Cho $U = 1.0, \; W_y = 0.5, \; V = 1.0$, giá trị ban đầu $\tilde{y}^{(0)} = 0$.
Chuỗi đầu vào $x^{(1)} = 1, \; x^{(2)} = 1$; nhãn thực tế $y^{(1)} = 2, \; y^{(2)} = 3$.`,
      subQuestions: [
        {
          id: 'm12-hw7-a',
          label: '7a (ŷ⁽¹⁾)',
          prompt: String.raw`Tính dự đoán của mô hình tại bước $t = 1$ ($\hat{y}^{(1)}$).`,
          checkType: 'number',
          expectedValue: 1,
          tolerance: 0.01,
          unitOrFormatHint: 'Số thực (vd: 1)',
          formulaHint: String.raw`$h^{(1)} = \mathrm{ReLU}(1\cdot 1 + 0.5\cdot 0)$`,
          stepByStepSolution: String.raw`$$h^{(1)} = \mathrm{ReLU}(1.0(1) + 0.5(0)) = 1 \implies \hat{y}^{(1)} = 1.0 \times 1 = 1$$`,
        },
        {
          id: 'm12-hw7-b',
          label: '7b (Teacher Forcing)',
          prompt: String.raw`Khi **huấn luyện dùng Teacher Forcing** (đưa nhãn thật $\tilde{y}^{(1)} = y^{(1)} = 2$ vào bước $t=2$), tính $\hat{y}^{(2)}_{\text{TF}}$.`,
          checkType: 'number',
          expectedValue: 2,
          tolerance: 0.01,
          unitOrFormatHint: 'Số thực (vd: 2)',
          formulaHint: String.raw`Thay $\tilde{y}^{(1)} = y^{(1)} = 2$ vào công thức $h^{(2)}$.`,
          stepByStepSolution: String.raw`$$h^{(2)}_{\text{TF}} = \mathrm{ReLU}(1.0(1) + 0.5(2)) = \mathrm{ReLU}(2) = 2 \implies \hat{y}^{(2)}_{\text{TF}} = 2$$`,
        },
        {
          id: 'm12-hw7-c',
          label: '7c (Open-Loop Test)',
          prompt: String.raw`Khi **kiểm thử không có Teacher Forcing** (chế độ open-loop, đưa chính dự đoán $\tilde{y}^{(1)} = \hat{y}^{(1)} = 1$ vào bước $t=2$), tính $\hat{y}^{(2)}_{\text{free}}$.`,
          checkType: 'number',
          expectedValue: 1.5,
          tolerance: 0.01,
          unitOrFormatHint: 'Số thập phân (vd: 1.5)',
          formulaHint: String.raw`Thay $\tilde{y}^{(1)} = \hat{y}^{(1)} = 1$ vào công thức $h^{(2)}$.`,
          stepByStepSolution: String.raw`$$h^{(2)}_{\text{free}} = \mathrm{ReLU}(1.0(1) + 0.5(1)) = 1.5 \implies \hat{y}^{(2)}_{\text{free}} = 1.5$$
Khoảng chênh lệch giữa hai chế độ ngay tại bước $2$ đã là $|2 - 1.5| = 0.5$!`,
        },
        {
          id: 'm12-hw7-d',
          label: '7d (Exposure Bias)',
          prompt: String.raw`Giải thích vấn đề thực tế bộc lộ qua sự chênh lệch $\hat{y}^{(2)}_{\text{TF}} = 2$ vs $\hat{y}^{(2)}_{\text{free}} = 1.5$.`,
          checkType: 'self_check',
          formulaHint: String.raw`Liên hệ thuật ngữ Exposure Bias (Slide Ch07 trang 19).`,
          stepByStepSolution: String.raw`Đây chính là nhược điểm kinh điển của Teacher Forcing (**Exposure Bias**, Slide p.19):
- Lúc **train**, mạng luôn được "mớm" đầu vào chuẩn xác $y^{(t-1)}$ nên không bao giờ được học cách tự sửa sai khi bước trước dự đoán lệch.
- Lúc **test** ở chế độ sinh tự do (open-loop), mạng buộc phải ăn lại chính dự đoán $\hat{y}^{(t-1)}$ có sai số của mình. Sai số nhỏ ban đầu bị khuếch đại dần qua các bước sau, khiến chuỗi sinh ra trôi xa khỏi quỹ đạo đúng.`,
        },
      ],
    },
    {
      id: 'm12-hw8',
      title: 'Bài tập bổ sung 8 (RNN): Tính tay Gradient BPTT qua 2 bước thời gian',
      isSupplemental: true,
      statement: String.raw`Tiếp tục mạng RNN ở Bài tập 6 ($U = 0.5, \; W = 0.8, \; b = 0, \; V = 2.0, \; c = 0.1$, $h^{(0)} = 0$, $x^{(1)} = 1.0, \; x^{(2)} = 0.5$).
Các giá trị từ bước forward pass đã biết:
$$h^{(1)} \approx 0.4621, \qquad h^{(2)} \approx 0.5509, \qquad o^{(2)} \approx 1.2018$$
Giả sử hàm mất mát chỉ đánh giá ở bước cuối cùng $t = 2$ với nhãn $y^{(2)} = 2.0$:
$$L = \frac{1}{2}\left(o^{(2)} - y^{(2)}\right)^2$$`,
      subQuestions: [
        {
          id: 'm12-hw8-a',
          label: '8a (∂L/∂o⁽²⁾)',
          prompt: String.raw`Tính gradient tại đầu ra bước cuối: $\frac{\partial L}{\partial o^{(2)}}$.`,
          checkType: 'number',
          expectedValue: -0.7982,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: -0.7982)',
          formulaHint: String.raw`$\frac{\partial L}{\partial o^{(2)}} = o^{(2)} - y^{(2)}$`,
          stepByStepSolution: String.raw`$$\frac{\partial L}{\partial o^{(2)}} = 1.201829 - 2.0 = -0.798171 \approx -0.7982$$`,
        },
        {
          id: 'm12-hw8-b',
          label: '8b (∂L/∂h⁽²⁾)',
          prompt: String.raw`Tính gradient tại trạng thái ẩn bước cuối: $\frac{\partial L}{\partial h^{(2)}}$.`,
          checkType: 'number',
          expectedValue: -1.5963,
          tolerance: 0.008,
          unitOrFormatHint: 'Số thập phân (vd: -1.5963)',
          formulaHint: String.raw`$\frac{\partial L}{\partial h^{(2)}} = V \cdot \frac{\partial L}{\partial o^{(2)}}$`,
          stepByStepSolution: String.raw`$$\frac{\partial L}{\partial h^{(2)}} = 2.0 \times (-0.798171) = -1.596341 \approx -1.5963$$`,
        },
        {
          id: 'm12-hw8-c',
          label: '8c (∂L/∂h⁽¹⁾)',
          prompt: String.raw`Lùi về bước $t = 1$, tính $\frac{\partial L}{\partial h^{(1)}}$ (lưu ý không có loss tại $t=1$).`,
          checkType: 'number',
          expectedValue: -0.8895,
          tolerance: 0.008,
          unitOrFormatHint: 'Số thập phân (vd: -0.8895)',
          formulaHint: String.raw`$\frac{\partial L}{\partial h^{(1)}} = W \left(1 - (h^{(2)})^2\right) \frac{\partial L}{\partial h^{(2)}}$`,
          stepByStepSolution: String.raw`Vì $h^{(2)} = \tanh(a^{(2)})$, ta có $\frac{\partial h^{(2)}}{\partial a^{(2)}} = 1 - (h^{(2)})^2 = 1 - (0.550915)^2 \approx 0.696493$:
$$\frac{\partial L}{\partial h^{(1)}} = 0.8 \times 0.696493 \times (-1.596341) \approx -0.8895$$`,
        },
        {
          id: 'm12-hw8-d',
          label: '8d (∂L/∂W)',
          prompt: String.raw`Áp dụng quy tắc chuỗi BPTT, tính gradient của trọng số hồi quy $\frac{\partial L}{\partial W}$.`,
          checkType: 'number',
          expectedValue: -0.5138,
          tolerance: 0.008,
          unitOrFormatHint: 'Số thập phân (vd: -0.5138)',
          formulaHint: String.raw`$\frac{\partial L}{\partial W} = \sum_{t=1}^{2} (1 - (h^{(t)})^2)\frac{\partial L}{\partial h^{(t)}} h^{(t-1)}$`,
          stepByStepSolution: String.raw`Cộng đóng góp từ cả $t = 1$ và $t = 2$:
- Tại $t = 1$: vì $h^{(0)} = 0 \implies (1 - (h^{(1)})^2)\frac{\partial L}{\partial h^{(1)}} h^{(0)} = 0$.
- Tại $t = 2$: $(1 - (h^{(2)})^2)\frac{\partial L}{\partial h^{(2)}} h^{(1)} = 0.696493 \times (-1.596341) \times 0.462117 \approx -0.5138$.

Vậy $\frac{\partial L}{\partial W} \approx -0.5138$.
*(Tham khảo thêm: $\frac{\partial L}{\partial U} = (1-(h^{(2)})^2)\frac{\partial L}{\partial h^{(2)}} x^{(2)} + (1-(h^{(1)})^2)\frac{\partial L}{\partial h^{(1)}} x^{(1)} \approx -0.5559 - 0.6995 = -1.2554$).*`,
        },
      ],
    },
    {
      id: 'm12-hw9',
      title: 'Bài tập bổ sung 9 (LSTM): Tính tay 1 bước Cell State & Hidden State',
      isSupplemental: true,
      statement: String.raw`Xét $1$ nơ-ron **LSTM** vô hướng theo đúng bộ phương trình Slide Ch07 trang 52–53:
- $f^{(t)} = \sigma(b^f + U^f x^{(t)} + W^f h^{(t-1)})$
- $g^{(t)} = \sigma(b^g + U^g x^{(t)} + W^g h^{(t-1)})$
- $s^{(t)} = f^{(t)} s^{(t-1)} + g^{(t)} \sigma(b + U x^{(t)} + W h^{(t-1)})$
- $q^{(t)} = \sigma(b^o + U^o x^{(t)} + W^o h^{(t-1)})$, $\qquad h^{(t)} = \tanh(s^{(t)}) \cdot q^{(t)}$

Cho trạng thái trước $h^{(t-1)} = 0.5, \; s^{(t-1)} = 1.0$, đầu vào $x^{(t)} = 1.0$, và các tham số:
- Forget gate: $U^f = 1.0, \; W^f = 1.0, \; b^f = 0.5$
- External input gate: $U^g = 0.5, \; W^g = 0.5, \; b^g = -0.75$
- Candidate state: $U = 1.0, \; W = 1.0, \; b = -0.5$
- Output gate: $U^o = 0.5, \; W^o = 1.0, \; b^o = 0.0$`,
      subQuestions: [
        {
          id: 'm12-hw9-a',
          label: '9a (f⁽ᵗ⁾)',
          prompt: String.raw`Tính giá trị Forget gate $f^{(t)}$.`,
          checkType: 'number',
          expectedValue: 0.8808,
          tolerance: 0.003,
          unitOrFormatHint: 'Số thập phân (vd: 0.8808)',
          formulaHint: String.raw`$f^{(t)} = \sigma(0.5 + 1.0(1.0) + 1.0(0.5)) = \sigma(2.0)$`,
          stepByStepSolution: String.raw`$$z_f = 0.5 + 1.0(1.0) + 1.0(0.5) = 2.0$$
$$f^{(t)} = \sigma(2.0) = \frac{1}{1 + e^{-2}} \approx 0.8808$$`,
        },
        {
          id: 'm12-hw9-b',
          label: '9b (g⁽ᵗ⁾)',
          prompt: String.raw`Tính giá trị External Input gate $g^{(t)}$.`,
          checkType: 'number',
          expectedValue: 0.5,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (vd: 0.5)',
          formulaHint: String.raw`$g^{(t)} = \sigma(-0.75 + 0.5(1.0) + 0.5(0.5))$`,
          stepByStepSolution: String.raw`$$z_g = -0.75 + 0.5(1.0) + 0.5(0.5) = 0 \implies g^{(t)} = \sigma(0) = 0.5$$`,
        },
        {
          id: 'm12-hw9-c',
          label: '9c (s⁽ᵗ⁾)',
          prompt: String.raw`Tính giá trị Cell state mới $s^{(t)}$.`,
          checkType: 'number',
          expectedValue: 1.2463,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 1.2463)',
          formulaHint: String.raw`$s^{(t)} = f^{(t)} \cdot 1.0 + g^{(t)} \cdot \sigma(1.0)$`,
          stepByStepSolution: String.raw`Tính giá trị ứng viên:
$$z_c = -0.5 + 1.0(1.0) + 1.0(0.5) = 1.0 \implies \sigma(1.0) \approx 0.7311$$
Cập nhật cell state:
$$s^{(t)} = 0.880797 \times 1.0 + 0.5 \times 0.731059 = 0.880797 + 0.365529 \approx 1.2463$$`,
        },
        {
          id: 'm12-hw9-d',
          label: '9d (h⁽ᵗ⁾)',
          prompt: String.raw`Tính Output gate $q^{(t)}$ và Hidden state mới $h^{(t)}$.`,
          checkType: 'number',
          expectedValue: 0.6194,
          tolerance: 0.004,
          unitOrFormatHint: 'Số thập phân (vd: 0.6194)',
          formulaHint: String.raw`$q^{(t)} = \sigma(0 + 0.5(1.0) + 1.0(0.5)) = \sigma(1.0)$, $h^{(t)} = \tanh(s^{(t)}) q^{(t)}$`,
          stepByStepSolution: String.raw`$$q^{(t)} = \sigma(1.0) \approx 0.7311$$
$$\tanh(s^{(t)}) = \tanh(1.246326) \approx 0.84725$$
$$h^{(t)} = 0.84725 \times 0.731059 \approx 0.6194$$`,
        },
      ],
    },
    {
      id: 'm12-hw10',
      title: 'Bài tập bổ sung 10 (LSTM): Tại sao Forget Gate chống Vanishing Gradient?',
      isSupplemental: true,
      statement: String.raw`Xét bài toán lan truyền gradient ngược qua $T = 20$ bước thời gian từ $t = 20$ về $t = 0$:
1. **Vanilla RNN:** Trọng số hồi quy $W = 0.5$ và đạo hàm hàm kích hoạt ở mỗi bước bằng $\tanh'(a^{(t)}) = 0.8$. Hệ số truyền dẫn gradient qua $20$ bước là $(W \cdot \tanh')^{20}$.
2. **LSTM:** Dọc theo đường cao tốc Cell State $s^{(t)}$, cổng quên luôn mở với $f^{(t)} = 0.95$ ở mọi bước. Hệ số truyền dẫn trực tiếp dọc cell state qua $20$ bước là $\prod_{t=1}^{20} f^{(t)} = 0.95^{20}$.`,
      subQuestions: [
        {
          id: 'm12-hw10-a',
          label: '10a (LSTM flow)',
          prompt: String.raw`Tính hệ số truyền dẫn gradient dọc Cell State của LSTM sau $T = 20$ bước: $0.95^{20}$.`,
          checkType: 'number',
          expectedValue: 0.3585,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 0.3585)',
          formulaHint: String.raw`$0.95^{20}$`,
          stepByStepSolution: String.raw`- Với **LSTM ($f_t = 0.95$):**
$$0.95^{20} \approx 0.3585 \quad (\text{vẫn giữ được } 35.85\% \text{ tín hiệu gradient!})$$
- Trong khi đó với **Vanilla RNN:**
$$(0.5 \times 0.8)^{20} = 0.4^{20} \approx 1.10 \times 10^{-8} \quad (\text{suy giảm hơn } 30\text{ triệu lần so với LSTM!})$$`,
        },
        {
          id: 'm12-hw10-b',
          label: '10b (Giải thích)',
          prompt: String.raw`Giải thích cơ chế toán học giúp Forget Gate và phép cộng tuyến tính trên Cell State ngăn chặn Vanishing Gradient (và lưu ý về Exploding Gradient).`,
          checkType: 'self_check',
          formulaHint: String.raw`So sánh phép nhân liên tiếp trong $h^{(t)} = \tanh(Wh^{(t-1)} + \dots)$ với phép cộng $s^{(t)} = f^{(t)}s^{(t-1)} + \dots$`,
          stepByStepSolution: String.raw`1. **Trong Vanilla RNN:** Mỗi bước lùi phải nhân cả ma trận trọng số $W^\top$ lẫn đạo hàm bão hòa $\mathrm{diag}(1 - (h^{(t)})^2) \le 1$, tạo ra tích lũy thừa $W^T$ khiến gradient nhanh chóng triệt tiêu về $0$ nếu bán kính phổ nhỏ hơn $1$.
2. **Trong LSTM:** Trạng thái $s^{(t)} = f^{(t)} \odot s^{(t-1)} + g^{(t)} \odot \tilde{c}^{(t)}$ có cấu trúc **tự lặp cộng tuyến tính (additive self-loop)** không bị ép qua $\tanh$ hay nhân với ma trận $W$ trên đường đi chính. Đạo hàm $\frac{\partial s^{(t)}}{\partial s^{(t-1)}} = f^{(t)}$ hoàn toàn có thể xấp xỉ $1$ khi thông tin cần được ghi nhớ dài hạn (và đóng về $0$ khi cần xóa sạch ngữ cảnh cũ).
3. **Lưu ý về Exploding Gradient:** Tuy giải quyết tốt Vanishing Gradient, LSTM vẫn có thể gặp Exploding Gradient trên các nhánh cổng nên thực tế vẫn dùng **Gradient Clipping** (Slide Ch07 p.54).`,
        },
      ],
    },
  ],
};
