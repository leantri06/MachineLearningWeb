# PCA_LDA_HW.pdf

- Pages: 2
- Type: homework

--- PAGE 1 ---
Bài tập: Principal Component Analysis & Linear Discriminant
Analysis
Câu 1: Eigenvectors và Eigenvalues (Kiến thức toán liên quan - PCA)
Cho ma trận hiệp phương sai S được tính từdữliệu:
5 2
S =
2 2
a) Tìm các eigenvalues (λ) của ma trận S.
b) Tìm các eigenvectors tương ứng cho mỗi eigenvalue tìm được ởcâu a).
c) Eigenvector nào tương ứng với phương chiếu có phương sai lớn nhất? Giá trịphương sai đó là bao
nhiêu?
Câu 2: Phép chiếu và Phương sai (Cực đại hóa variance - PCA)
Cho tập dữliệu X đã được dịch vềgốc tọa độ(zero-mean):
 −2  −1
−1  −1
  
X = −0.5 0.5
1  1
2  1
Ma trận hiệp phương sai của X là:
2.1 1.5
S =
1.5 1.3
Eigenvector chính (principal eigenvector) của S đã được tính là u = (0.81, 0.59)T.
1
a) Chiếu toàn bộtập dữliệu X lên eigenvector u1 đểthu được dữliệu mới một chiều z.
b) Tính phương sai (variance) của dữliệu đã chiếu z. So sánh kết quảvới eigenvalue tương ứng với u1
(giảsử λ1 ≈ 3.06).
Câu 3: Thu giảm sốchiều và Phục hồi (Thu giảm sốchiều - PCA)
Cho vector gốc trong không gian 3 chiều: x = [1, 2, 3]T. Giảsửsau khi phân tích PCA, ta có:
• Trung bình của dữliệu: µ = [1, 1, 1]T.
0.58  0.58  0.58 
• Ma trận eigenvectors (đã sắp xếp theo eigenvalues giảm dần): U = 0.58 −0.79  0.21 .
  
0.58  0.21  −0.79
• Ta quyết định chỉgiữlại 2 thành phần chính đầu tiên (M = 2), ma trận Uˆ là 2 cột đầu của U.
a) Biểu diễn vector x trong không gian các principal components (2 chiều), tức là tính xu.
b) Phục hồi vector x từbiểu diễn trong không gian 2 chiều ởcâu a), tức là tính xˆ.
c) Tính sai sốkhôi phục (reconstruction error) ∥x − xˆ∥2.
1

--- PAGE 2 ---
Câu 4: Phân tích Biệt tuyến Tính Fisher (Bài toán tối ưu - LDA)
Xét bài toán phân lớp 2 chiều với 2 lớp. Lớp 1 (C1) và Lớp 2 (C2) có dữliệu như sau:
C1 : x1 = (1, 2), x2 = (2, 3), x3 = (2, 2)
C2 : x4 = (4, 5), x5 = (5, 6), x6 = (5, 5)
a) Tính vector trung bình cho từng lớp (m1, m2) và trung bình chung (m).
b) Tính ma trận scatter nội tại trong lớp (Within-class scatter matrix) SW .
c) Tính ma trận scatter giữa các lớp (Between-class scatter matrix) SB.
d) Hướng của vector trọng sốtối ưu w trong LDA được cho bởi S−1(m  − m ). Tính vector w (chuẩn
W  2  1
hóa đểdễso sánh).
Câu 5: LDA cho nhiều lớp (Trường hợp có C lớp - LDA)
Xét bài toán với 3 lớp trong không gian 2 chiều. Các vector trung bình của từng lớp và trung bình chung
được tính như sau:
1  4  2  2.5
m1 =  , m2 =  , m3 =  , m =
1  3  5  3
Giảsửsốđiểm dữliệu trong mỗi lớp là N1 = 10, N2 = 15, N3 = 5.
a) Tính ma trận scatter giữa các lớp (Between-class scatter matrix) SB.
b) Dựa vào hạng (rank) của ma trận SB, sốchiều tối đa (M) mà LDA có thểgiảm xuống cho bài toán
này là bao nhiêu? Giải thích.
c) Giảsử SW là ma trận đơn vị I, hãy viết phương trình tìm eigenvalues và eigenvectors cho bài toán
LDA tổng quát (S−1S w = λw) trong trường hợp này.
W B
2

