# BayesianLearning_HW_4fc87e4b7c045c945b8a0f2ad22012f4.pdf

- Pages: 2
- Type: homework

--- PAGE 1 ---
Bài tập: Bayesian Learning
Câu 1: Tính toán Bayes’ Rule cơ bản
Giảsửmột bác sĩ sửdụng một xét nghiệm đểphát hiện bệnh hiếm gặp. Tỉlệmắc bệnh trong cộng đồng là
P(D) = 0.01. Xét nghiệm có:
- Độnhạy: P(T+|D) = 0.95
- Độđặc hiệu: P(T−|Dc) = 0.90
a) Tính xác suất P(T+) (xác suất xét nghiệm dương tính).
b) Một bệnh nhân có kết quảxét nghiệm dương tính. Tính P(D|T+) (xác suất mắc bệnh sau khi xét
nghiệm dương).
c) Giải thích tại sao P(D|T+) lại thấp mặc dù xét nghiệm có độnhạy cao.
Câu 2: So sánh MLE và MAP cho Bernoulli
Một đồng xu được tung 10 lần, thu được 7 mặt ngửa (H) và 3 mặt sấp (T). Xét tham số p (xác suất mặt
ngửa).
a) Tính ước lượng pˆMLE.
b) Giảsửsửdụng prior Beta(α = 2, β = 2). Tính ước lượng pˆMAP .
c) Tính kỳvọng hậu nghiệm E[p|D].
d) So sánh và giải thích sựkhác biệt giữa MLE và MAP trong trường hợp này.
Câu 3: Dựđoán Bayes và Quyết định tối ưu
Một hệthống dựbáo thời tiết có:
- P(Mưa) = 0.3
- P(Nắng) = 0.7
- Dựbáo "Mưa" có P(Dựbáo mưa|Mưa) = 0.8, P(Dựbáo mưa|Nắng) = 0.1
a) Tính P(Mưa|Dựbáo mưa).
b) Giảsửlợi ích (utility) khi mang ô là:
- Mưa: +10
- Nắng: –2
Không mang ô:
- Mưa: –10
- Nắng: +5
Tính kỳvọng lợi ích cho hai hành động "Mang ô" và "Không mang ô".
c) Quyết định tối ưu là gì?
1

--- PAGE 2 ---
Câu 4: Naive Bayes Classifier
Xét bài toán phân loại email Spam/Not Spam với hai từ: "FREE" và "WIN".
Prior: P(Spam) = 0.4, P(Not Spam) = 0.6
Likelihood:
P(FREE = 1|Spam) = 0.7,  P(FREE = 1|Not Spam) = 0.1
P(WIN = 1|Spam) = 0.6,  P(WIN = 1|Not Spam) = 0.05
a) Một email có cảhai từ"FREE" và "WIN". Tính xác suất posterior P(Spam|FREE = 1, WIN = 1).
b) Phân loại email này dựa trên quy tắc MAP.
c) Giải thích giảđịnh "naive" và ảnh hưởng của nó.
Câu 5: Ridge Regression như MAP với Gaussian Prior
Cho bài toán hồi quy tuyến tính với dữliệu (x , y ), nhiễu Gauss ϵ ∼N(0, σ2), và prior trên trọng số:
i i
w ∼N(0, τ2).
a) Viết công thức log-posterior log P(w|D) (bỏqua hằng số).
b) Chứng minh rằng MAP estimation tương đương với việc cực tiểu hóa hàm mất mát Ridge:
N
L(w) = X(y  − wx )2 + λ∥w∥2
i  i
i=1
với λ = σ2 .
τ2
c) Nếu τ2 rất lớn (prior rất rộng), điều gì xảy ra với ước lượng MAP?
2

