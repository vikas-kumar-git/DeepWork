const express = require('express');
const analyticsController = require('../controllers/analyticsController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// All routes require authentication
router.use(authMiddleware);

router.get('/', analyticsController.getAnalytics);
router.get('/dashboard', analyticsController.getDashboard);
router.post('/reset-streak', analyticsController.resetStreak);

module.exports = router;
