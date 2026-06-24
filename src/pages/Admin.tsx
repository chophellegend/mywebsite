import { useState } from 'react';
import { motion } from 'framer-motion';
import { api } from '../services/api';

interface ProjectFormData {
  title: string;
  description: string;
  tech: string;
  image: string;
  github: string;
  live: string;
}

interface AdminProps {
  onProjectAdded?: () => void;
}

function Admin({ onProjectAdded }: AdminProps) {
  const [formData, setFormData] = useState<ProjectFormData>({
    title: '',
    description: '',
    tech: '',
    image: '🚀',
    github: '',
    live: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const techArray = formData.tech.split(',').map((t: string) => t.trim());
    const newProject = { ...formData, tech: techArray };
    
    try {
      await api.addProject(newProject);
      alert('✅ Project added successfully!');
      setFormData({
        title: '',
        description: '',
        tech: '',
        image: '🚀',
        github: '',
        live: ''
      });
      if (onProjectAdded) onProjectAdded();
    } catch (error) {
      alert('❌ Failed to add project.');
    }
  };

  return (
    <div className="admin-page">
      <h1 className="page-title">⚙️ Admin Dashboard</h1>
      <motion.form 
        className="admin-form"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={handleSubmit}
      >
        <h2>Add New Project</h2>
        <div className="form-group">
          <label>Project Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            placeholder="e.g., E-Commerce Platform"
          />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            placeholder="Describe your project"
          />
        </div>
        <div className="form-group">
          <label>Technologies (comma separated)</label>
          <input
            type="text"
            name="tech"
            value={formData.tech}
            onChange={handleChange}
            required
            placeholder="e.g., React, Node.js, MongoDB"
          />
        </div>
        <div className="form-group">
          <label>Emoji/Icon</label>
          <input
            type="text"
            name="image"
            value={formData.image}
            onChange={handleChange}
            placeholder="e.g., 🚀"
          />
        </div>
        <div className="form-group">
          <label>GitHub Link</label>
          <input
            type="url"
            name="github"
            value={formData.github}
            onChange={handleChange}
            placeholder="https://github.com/..."
          />
        </div>
        <div className="form-group">
          <label>Live Demo Link</label>
          <input
            type="url"
            name="live"
            value={formData.live}
            onChange={handleChange}
            placeholder="https://yourproject.com"
          />
        </div>
        <button type="submit" className="submit-btn">Add Project ➕</button>
      </motion.form>
    </div>
  );
}

export default Admin;