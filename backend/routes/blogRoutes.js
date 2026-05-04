const router = require('express').Router();
const { getAllBlogs, getBlogById } = require('../controllers/blogController');

router.get('/', getAllBlogs);
router.get('/:id', getBlogById);

module.exports = router;