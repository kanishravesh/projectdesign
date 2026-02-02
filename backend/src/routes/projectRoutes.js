const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { createProject, getUserProjects, updateProject } = require('../controllers/projectController');

const router = express.Router();

router.post('/', protect, createProject);       // Save new
router.get('/', protect, getUserProjects);      // NEW: Get History
router.put('/:id', protect, updateProject);     // NEW: Save Edits

module.exports = router;