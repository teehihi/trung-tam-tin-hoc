import { Router } from 'express';
import { courses } from '../data/centerData.js';

const router = Router();

/**
 * Chức năng 3: Hiển thị danh sách khóa học
 * Hỗ trợ lọc khóa học đang mở qua query ?status=true (hoặc ?status=false)
 */
router.get('/', (req, res) => {
  const { status } = req.query;

  if (status !== undefined) {
    if (status !== 'true' && status !== 'false') {
      return res.status(400).json({
        success: false,
        message: 'Tham số status chỉ nhận giá trị true hoặc false',
      });
    }

    const isOpen = status === 'true';
    const filteredCourses = courses.filter((course) => course.status === isOpen);

    return res.json({
      success: true,
      total: filteredCourses.length,
      data: filteredCourses,
    });
  }

  return res.json({
    success: true,
    total: courses.length,
    data: courses,
  });
});

/**
 * Chức năng 5: Tìm kiếm khóa học theo tên (không phân biệt hoa thường)
 * Lưu ý: đặt trước route /:id để không bị khớp nhầm "search" thành id
 */
router.get('/search', (req, res) => {
  const name = typeof req.query.name === 'string' ? req.query.name.trim() : '';

  if (!name) {
    return res.status(400).json({
      success: false,
      message: 'Vui lòng nhập từ khóa tìm kiếm (query ?name=...)',
    });
  }

  const keyword = name.toLowerCase();
  const matchedCourses = courses.filter((course) =>
    course.courseName.toLowerCase().includes(keyword)
  );

  if (matchedCourses.length === 0) {
    return res.status(404).json({
      success: false,
      message: `Không tìm thấy khóa học nào phù hợp với từ khóa "${name}"`,
      data: [],
    });
  }

  return res.json({
    success: true,
    total: matchedCourses.length,
    data: matchedCourses,
  });
});

/**
 * Chức năng 4: Xem chi tiết khóa học theo id
 */
router.get('/:id', (req, res) => {
  const courseId = Number(req.params.id);

  if (!Number.isInteger(courseId) || courseId <= 0) {
    return res.status(400).json({
      success: false,
      message: 'Mã khóa học không hợp lệ',
    });
  }

  const course = courses.find((item) => item.id === courseId);

  if (!course) {
    return res.status(404).json({
      success: false,
      message: `Không tìm thấy khóa học với mã id = ${courseId}`,
    });
  }

  return res.json({
    success: true,
    data: course,
  });
});

export default router;
