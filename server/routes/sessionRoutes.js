const express = require('express');
const sessionController = require('../controllers/sessionController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// All routes require authentication
router.use(authMiddleware);

router.post('/start', sessionController.startSession);
router.post('/end', sessionController.endSession);
router.get('/', sessionController.getSessions);
router.get('/:session_id', sessionController.getSession);

module.exports = router;
