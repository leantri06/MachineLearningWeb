# HW.pdf

- Pages: 2
- Type: homework

--- PAGE 1 ---
Bài tập: Mô hình Phân biệt (Discriminative Models)
Bài tập 1: Logistic Regression và Feature Functions
Cho mô hình logistic regression với các feature functions:
f1(y, x) = y · x1 và f2(y, x) = y · x2,
và trọng số λ1 = 0.5, λ2 = −0.2. Giảsử Y = {−1, +1} và x = (2, 3).
a) Tính xác suất p(y = +1 | x).
b) Tính xác suất p(y = −1 | x).
c) Phân lớp y cho x theo mô hình logistic regression.
Bài tập 2: Maximum Entropy Model với Constraints
Cho tập dữliệu gồm 2 điểm:
(x1, y1) = (1, A), (x2, y2) = (2, B).
Với các feature functions:
f1(y, x) = 1(y = A) · x, f2(y, x) = 1(y = B) · x.
a) Tính giá trịthực nghiệm Eˆ(f ) và Eˆ(f ).
1  2
b) Viết ràng buộc cho mô hình maximum entropy.
c) Viết công thức xác suất p(y | x) dưới dạng exponential model.
Bài tập 3: Conditional Random Fields (Linear Chain CRF)
Cho chuỗi x = (x1, x2) = (5, 10) và nhãn y = (y1, y2) = (0, 1). Các feature functions:
f1(yt, yt−1, xt) = yt · xt, f2(yt, yt−1, xt) = (yt̸ = yt−1).
Với λ1 = 0.1, λ2 = −0.5, giảsử y0 = 0.
a) Tính p(y | x) theo công thức CRF.
b) Tính xác suất cho một chuỗi nhãn khác y′ = (1, 1) và so sánh với y.
1

--- PAGE 2 ---
Bài tập 4: Feature-Based Linear Classifier với Indicator Features
Cho bài toán phân lớp C = {NUMBER, TEXT}. Các feature functions:
f1(c, x) = 1(c = NUMBER) · 1(x chỉchứa chữsố),
f2(c, x) = 1(c = TEXT) · 1(x chứa chữcái).
Với trọng số λ1 = 2, λ2 = 1.
a) Tính điểm sốcho x = ”123”.
b) Tính điểm sốcho x = ”abc123”.
c) Phân lớp cho mỗi x.
Bài tập 5: Na¨ıve Bayes như Exponential Model
Cho mô hình Na¨ıve Bayes với:
p(c) = 0.6, p(x1 | c) = 0.7, p(x2 | c) = 0.3,
p(¯c) = 0.4, p(x1 | ¯c) = 0.2, p(x2 | ¯c) = 0.8.
Với x = (x1, x2) = (1, 1) và c là lớp tích cực.
a) Viết lại cNB dưới dạng exponential model với các feature functions thích hợp.
b) Tính log-probability cho mỗi lớp.
c) Phân lớp cho x.
2

