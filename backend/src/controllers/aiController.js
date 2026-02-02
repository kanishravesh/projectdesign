const { generateArchitecture } = require('../services/aiService');
const Project = require('../models/Project'); 

// @desc    Generate a new Architecture
// @route   POST /api/ai/generate
// @access  Private
const generateProjectPlan = async (req, res) => {
  try {
    const { description } = req.body;

    if (!description) {
      return res.status(400).json({ message: 'Description is required' });
    }

    // 1. Call Gemini
    const aiData = await generateArchitecture(description);


    const newProject = await Project.create({
      user: req.user.id,
      title: aiData.title,
      description: aiData.description,
      techStack: aiData.techStack,
      diagramCode: aiData.diagramCode,
      aiResponse: aiData.explanation,
    });

    res.status(200).json(newProject);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'AI Generation Failed' });
  }
};

module.exports = { generateProjectPlan };