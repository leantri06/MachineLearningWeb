# SVM_HW.pdf

- Pages: 2
- Type: homework

--- PAGE 1 ---
Bài tập: Support Vector Machines
Câu 1: Khoảng cách đến đường phân cách
Cho bài toán phân lớp với đường phân cách có phương trình:
y(x) = 2x1 + 3x2 − 6 = 0
và vector trọng số w = (2, 3)T.
a) Tính khoảng cách có dấu từđiểm A(1, 2) đến đường phân cách.
b) Tính khoảng cách tuyệt đối từđiểm A(1, 2) đến đường phân cách.
c) Nếu nhãn của điểm A là tA = +1, điểm A có được phân lớp đúng không?
Câu 2: Bài toán tối ưu cho SVM
Xét bài toán phân lớp với tập dữliệu:
{(1, 1), (2, 3), (3, 2)}
với nhãn tương ứng
{+1, −1, +1}
a) Viết các ràng buộc cho bài toán SVM cứng.
b) Viết hàm mục tiêu cần tối ưu.
c) Giảsửcác điểm (1,1) và (3,2) là các support vectors, ước tính giá trịcủa b.
Câu 3: Phép nhân kernel
Xét kernel đa thức bậc 2:
K(u, v) = (1 + u · v)2
với u = (u1, u2), v = (v1, v2).
a) Khai triển K(u, v) thành tổng các tích của các thành phần.
b) Tìm ánh xạ Φ(x) tương ứng với kernel này.
c) Tính K(u, v) khi u = (1, 2), v = (3, 4).
Câu 4: SVM biên mềm
Xét bài toán SVM biên mềm với tham số C = 0.1. Giảsửta có 3 điểm dữliệu với các giá trị ξn và tny(xn)
như sau:
Điểm tny(xn)  ξn  an
1  1.5  0.0  0.0
2  0.8  0.2 0.05
3  0.3  0.7  0.1
1

--- PAGE 2 ---
a) Điểm nào nằm trong lề? Điểm nào nằm trong vùng biên? Điểm nào bịphân lớp sai?
b) Tính giá trịhàm mục tiêu 1∥w∥2 + C PN ξ giảsử ∥w∥2 = 0.5.
2  n=1 n
c) Kiểm tra điều kiện KKT an(tny(xn) − 1 + ξn) = 0 cho từng điểm.
Câu 5: Biểu diễn đối ngẫu
Cho bài toán SVM với 3 support vectors:
x1 = (1, 2), t1 = +1, a1 = 0.3
x2 = (2, 1), t2 = −1, a2 = 0.3
x3 = (0, 1), t3 = +1, a3 = 0.4
a) Tính vector trọng số w.
b) Tính giá trị b từsupport vector thứnhất.
c) Viết hàm quyết định y(x).
d) Phân lớp điểm x = (1, 1) sửdụng hàm quyết định.
2

