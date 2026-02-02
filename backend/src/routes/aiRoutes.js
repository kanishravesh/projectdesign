const express = require('express');
const router = express.Router();
const { generateProjectPlan } = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');

// All AI routes should be protected
router.use(protect);

router.post('/generate', generateProjectPlan);

module.exports = router;