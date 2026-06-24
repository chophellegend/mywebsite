import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { FaGithub, FaExternalLinkAlt, FaArrowLeft } from 'react-icons/fa';

interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  image: string;
  github: string;
  live: string;
}

interface Params {
  id: string;
}

function ProjectDetail() {
  const { id } = useParams<Params>();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function fetchProject() {
      if (!id) return;
      try {
        const response = await api.getProject(parseInt(id));
        setProject(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching project:', error);
        setLoading(false);
      }
    }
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
    <div className="project-detail">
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
            {project.tech && project.tech.map((tech: string) => (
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
    </div>
  );
}

export default ProjectDetail;