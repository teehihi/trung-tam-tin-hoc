import express from 'express';
import cors from 'cors';
import { centerInfo } from './data/centerData.js';
import courseRoutes from './routes/courses.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (_req, res) => {
  res.json({
    message: 'Backend API Trung tâm Đào tạo Tin học',
    endpoints: {
      health: 'GET /health',
      center: 'GET /api/center',
      courses: 'GET /api/courses',
      openCourses: 'GET /api/courses?status=true',
      searchCourses: 'GET /api/courses/search?name=React',
      courseDetail: 'GET /api/courses/:id',
    },
  });
});

// Chức năng 1: Kiểm tra trạng thái Server
app.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    message: 'Server đang hoạt động bình thường',
    timestamp: new Date().toISOString(),
  });
});

// Chức năng 2: Lấy thông tin trung tâm
app.get('/api/center', (_req, res) => {
  res.json({
    success: true,
    data: centerInfo,
  });
});

// Chức năng 3, 4, 5: Quản lý & tra cứu khóa học
app.use('/api/courses', courseRoutes);

// Xử lý endpoint không tồn tại
app.use((_req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint không tồn tại',
  });
});

app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
