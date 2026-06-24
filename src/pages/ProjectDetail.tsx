import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { api } from '../services/api';
import { FaGithub, FaExternalLinkAlt, FaArrowLeft } from 'react-icons/fa';

const ProjectDetail = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const response = await api.getProject(parseInt(id));
        setProject(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching project:', error);
        setLoading(false);
      }
    };
    fetchProject();
  }, [id]);

  if (loading) {
    return (
      <div className="loading">
        <div className="loader"></div>
        <p>Loading project details...</p>
      </div>
    );
  }

  if (!project) {
    return <div className="error">Project not found</div>;
  }

  return (
    <motion.div 
      className="project-detail"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <Link to="/projects" className="back-btn">
        <FaArrowLeft /> Back to Projects
      </Link>
      
      <div className="detail-card">
        <div className="detail-header">
          <span className="detail-emoji">{project.image}</span>
          <h1>{project.title}</h1>
        </div>
        
        <p className="detail-description">{project.description}</p>
        
        <div className="detail-tech">
          <h3>Technologies Used:</h3>
          <div className="tech-tags">
            {project.tech.map(tech => (
              <span key={tech} className="tech-tag">{tech}</span>
            ))}
          </div>
        </div>
        
        <div className="detail-links">
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <FaGithub /> View Code
          </a>
          <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-secondary">
            <FaExternalLinkAlt /> Live Demo
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectDetail;