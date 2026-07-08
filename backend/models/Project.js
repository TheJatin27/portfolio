const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    extendedDescription: { type: String },
    techStack: [{ type: String, required: true }],
    image: { type: String, required: true },
    videoPreview: { type: String },
    liveDemoUrl: { type: String },
    githubUrl: { type: String },
    features: [{ type: String }],
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Project', projectSchema);