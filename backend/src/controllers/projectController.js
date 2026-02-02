const Project = require('../models/Project');

// Create New Project (AI Generated)
const createProject = async (req, res) => {
  try {
    const { title, description, techStack, diagramCode, aiResponse } = req.body;
    const project = await Project.create({
      user: req.user._id,
      title,
      description,
      techStack,
      diagramCode,
      aiResponse,
    });
    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: 'Failed to save project' });
  }
};

// NEW: Get All Projects for the User
const getUserProjects = async (req, res) => {
  try {
    // Sort by newest first (-1)
    const projects = await Project.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch projects' });
  }
};

// NEW: Update a Project (For "Edit Mode")
const updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const { diagramCode } = req.body; // We only allow updating the diagram for now

    const project = await Project.findOneAndUpdate(
      { _id: id, user: req.user._id }, // Ensure user owns it
      { diagramCode },
      { new: true } // Return the updated version
    );

    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.json(project);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update project' });
  }
};

module.exports = { createProject, getUserProjects, updateProject };