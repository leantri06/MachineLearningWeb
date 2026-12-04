# Hướng dẫn đóng góp (Contributing)

Cảm ơn bạn đã quan tâm đóng góp cho **ML Zero-to-Hero — HCMUT Machine Learning Studio**!

## Quy trình đề xuất thay đổi

1. **Fork** repository và tạo nhánh mới từ `main`:
   ```bash
   git checkout -b fix/module02-typo
   ```
2. Cài đặt thư viện và chạy server phát triển:
   ```bash
   npm install
   npm run dev
   ```
3. Thực hiện chỉnh sửa (bài giảng trong `src/data/modules/`, câu hỏi trong `src/data/quizBank.ts`, flashcards trong `src/data/flashcards.ts`, hoặc trình mô phỏng trong `src/components/visualizers/`).
4. **Bắt buộc kiểm định trước khi tạo Pull Request:**
   ```bash
   npm run check
   ```
   Lệnh này sẽ chạy `tsc --noEmit`, `tools/validate_all.ts` (kiểm tra 100% cú pháp KaTeX, ký tự điều khiển bị escape sai, tồn tại file PDF, bộ sinh bài tập) và `vite build`.
5. Commit rõ ràng và mở **Pull Request** mô tả ngắn gọn nội dung thay đổi.

## Lưu ý khi viết công thức LaTeX / KaTeX trong file `.ts`

- Trong chuỗi template literal hoặc string thường của TypeScript, luôn escape dấu gạch chéo ngược (`\\frac`, `\\beta`, `\\theta`, `\\sum`) để tránh `\f`, `\b`, `\t` biến thành ký tự điều khiển.
- Dùng `$...$` cho công thức inline và `$$...$$` cho công thức block.
- Luôn chạy `npm run validate` để đảm bảo **0 lỗi KaTeX**.
