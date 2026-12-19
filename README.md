# Bài tập Tuần 7 - Backend API Trung tâm Đào tạo Tin học

Ứng dụng Backend xây dựng bằng **Node.js** và **Express** cung cấp thông tin trung tâm đào tạo tin học và danh sách các khóa học.

## Cài đặt & Chạy Local

```bash
npm install
npm start
```

Mặc định server chạy tại `http://localhost:3000` (hoặc biến môi trường `PORT` khi deploy lên Render).

## Danh sách API

1. `GET /health` — Kiểm tra trạng thái hoạt động của server.
2. `GET /api/center` — Lấy thông tin trung tâm (`name`, `address`, `phone`, `email`).
3. `GET /api/courses` — Lấy toàn bộ danh sách khóa học. Hỗ trợ lọc khóa học đang mở bằng `?status=true`.
4. `GET /api/courses/:id` — Xem chi tiết khóa học theo `id` (trả về `404` nếu không tồn tại).
5. `GET /api/courses/search?name=React` — Tìm kiếm khóa học theo tên (không phân biệt chữ hoa/thường).

## Kiểm thử bằng Postman

Import file `baitaptuan7.postman_collection.json` vào Postman. Khi đã deploy lên Render, chỉ cần đổi biến `baseUrl` trong Collection từ `http://localhost:3000` sang URL Render (ví dụ `https://ten-app.onrender.com`).

## Triển khai lên GitHub & Render

1. Đưa mã nguồn thư mục `baitaptuan7` lên một repository GitHub.
2. Trên [Render](https://render.com), chọn **New +** -> **Web Service**, kết nối tới repo GitHub.
3. Cấu hình:
   - **Root Directory**: (để trống nếu push riêng `baitaptuan7`, hoặc nhập `baitaptuan7` nếu push cả repo cha)
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
4. Sau khi deploy thành công, kiểm tra các API trực tiếp qua URL của Render.
