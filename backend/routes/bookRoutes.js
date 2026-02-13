const express = require('express');
const router = express.Router();
const {
  getBooks,
  getBook,
  createBook,
  updateBook,
  deleteBook,
  getBooksByCategory,
  getCategories,
  getFeaturedBooks,
  getAdminStats
} = require('../controllers/bookController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', getBooks);
router.get('/categories', getCategories);
router.get('/featured', getFeaturedBooks);
router.get('/category/:category', getBooksByCategory);
router.get('/admin/stats', protect, authorize('admin'), getAdminStats);
router.get('/:id', getBook);

// Admin routes
router.post('/', protect, authorize('admin'), createBook);
router.put('/:id', protect, authorize('admin'), updateBook);
router.delete('/:id', protect, authorize('admin'), deleteBook);

module.exports = router;

