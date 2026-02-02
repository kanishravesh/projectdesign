const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  diagramCode: { type: String, default: '' },
  aiResponse: { type: String, default: '' },
  techStack: [{ type: String }],
}, { timestamps: true });

module.exports = mongoose.model('Project', ProjectSchema);