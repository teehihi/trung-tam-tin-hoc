<div align="center">

# 🎓 Trung Tâm Đào Tạo Tin Học — Backend API

**RESTful API cung cấp thông tin trung tâm đào tạo tin học và danh sách khóa học, xây dựng bằng Node.js & Express.**

[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express-4.x-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](./LICENSE)
[![Postman](https://img.shields.io/badge/Postman-Collection-FF6C37?style=for-the-badge&logo=postman&logoColor=white)](./baitaptuan7.postman_collection.json)

</div>

---

## ✨ Tính năng chính

- **Kiểm tra trạng thái Server** (`GET /health`) — Xác nhận hệ thống đang hoạt động bình thường kèm timestamp.
- **Thông tin trung tâm** (`GET /api/center`) — Trả về tên, địa chỉ, số điện thoại và email liên hệ của trung tâm.
- **Danh sách khóa học** (`GET /api/courses`) — Hiển thị toàn bộ khóa học, hỗ trợ lọc khóa học đang mở với `?status=true` (hoặc `?status=false`).
- **Chi tiết khóa học** (`GET /api/courses/:id`) — Tra cứu khóa học theo mã `id`, trả về `404` nếu không tồn tại.
- **Tìm kiếm khóa học** (`GET /api/courses/search?name=...`) — Tìm kiếm theo tên khóa học không phân biệt chữ hoa/thường.

---

## 🗂️ Cấu trúc dự án

```text
trung-tam-tin-hoc/
├── src/
│   ├── data/
│   │   └── centerData.js              # Dữ liệu thông tin trung tâm & mảng khóa học
│   ├── routes/
│   │   └── courses.js                 # Định nghĩa các route /api/courses/*
│   └── index.js                       # Khởi tạo Express server & các endpoint chính
├── baitaptuan7.postman_collection.json # Postman collection để kiểm thử API
├── .gitignore
├── LICENSE                            # Giấy phép MIT
├── package.json
└── README.md
```

---

## 📡 Danh sách API Endpoints

| Chức năng | Method | Endpoint | Mô tả |
| :--- | :---: | :--- | :--- |
| Trang chủ API | `GET` | `/` | Liệt kê thông tin và các endpoint có sẵn |
| Kiểm tra trạng thái | `GET` | `/health` | Kiểm tra server đang hoạt động |
| Thông tin trung tâm | `GET` | `/api/center` | Lấy tên, địa chỉ, SĐT, email trung tâm |
| Danh sách khóa học | `GET` | `/api/courses` | Lấy toàn bộ danh sách khóa học |
| Lọc khóa học đang mở | `GET` | `/api/courses?status=true` | Chỉ hiển thị các khóa học có `status: true` |
| Chi tiết khóa học | `GET` | `/api/courses/:id` | Lấy thông tin chi tiết theo mã khóa học |
| Tìm kiếm khóa học | `GET` | `/api/courses/search?name=React` | Tìm theo tên (không phân biệt hoa/thường) |

<details>
<summary><b>📦 Xem cấu trúc dữ liệu mẫu (JSON Response)</b></summary>

#### `GET /api/center`
```json
{
  "success": true,
  "data": {
    "name": "Trung tâm Đào tạo Tin học Công nghệ Mới",
    "address": "01 Võ Văn Ngân, Phường Linh Chiểu, Thành phố Thủ Đức, TP.HCM",
    "phone": "028 3896 8641",
    "email": "lienhe@trungtamtinhoc.edu.vn"
  }
}
```

#### `GET /api/courses/1`
```json
{
  "success": true,
  "data": {
    "id": 1,
    "courseName": "Lập trình ReactJS từ cơ bản đến nâng cao",
    "duration": 48,
    "tuition": 3500000,
    "description": "Xây dựng ứng dụng web hiện đại với React, Hooks, React Router và quản lý state.",
    "status": true
  }
}
```

#### `GET /api/courses/999` (Không tìm thấy)
```json
{
  "success": false,
  "message": "Không tìm thấy khóa học với mã id = 999"
}
```

</details>

---

## 🚀 Cài đặt & Chạy Local

### Yêu cầu môi trường
- **Node.js** phiên bản `18+`

### Các bước thực hiện

```bash
# 1. Clone repository
git clone https://github.com/teehihi/trung-tam-tin-hoc.git
cd trung-tam-tin-hoc

# 2. Cài đặt dependencies
npm install

# 3. Khởi chạy server
npm start
# Hoặc chạy ở chế độ dev (tự động reload khi sửa code):
npm run dev
```

Server mặc định chạy tại: `http://localhost:3000` (hoặc theo biến môi trường `PORT`).

---

## 🧪 Kiểm thử bằng Postman

1. Mở **Postman** -> chọn **Import**.
2. Chọn file [`baitaptuan7.postman_collection.json`](./baitaptuan7.postman_collection.json).
3. Chạy thử các request có sẵn ở local (`http://localhost:3000`).
4. Sau khi deploy lên Render, cập nhật biến `baseUrl` trong Collection thành URL Render của bạn (ví dụ `https://trung-tam-tin-hoc.onrender.com`) để kiểm thử trực tuyến.

---

## ☁️ Triển khai lên Render

1. Đăng nhập [Render](https://render.com) -> chọn **New +** -> **Web Service**.
2. Kết nối tới repository `teehihi/trung-tam-tin-hoc`.
3. Điền cấu hình:
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
4. Nhấn **Create Web Service** và chờ triển khai hoàn tất.

---

## 📄 Giấy phép

Dự án được phát hành theo giấy phép **MIT** — xem chi tiết tại file [LICENSE](./LICENSE).

---

<div align="center">
  Thực hiện bởi <b>Nguyễn Nhật Thiên</b> (<a href="https://github.com/teehihi">@teehihi</a>)
</div>
