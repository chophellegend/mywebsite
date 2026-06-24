import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

function Projects({ projects, loading }) {
  const [filter, setFilter] = useState('all');
  
  // Check if projects exists
  if (!projects || !Array.isArray(projects)) {
    return (
      <div className="projects-page">
        <h1 className="page-title">🚀 My Projects</h1>
        <p>No projects available. Check your backend connection.</p>
      </div>
    );
  }
  
  // Get all unique technologies
  let allTech = ['all'];
  for (let i = 0; i < projects.length; i++) {
    const project = projects[i];
    if (project.tech && Array.isArray(project.tech)) {
      for (let j = 0; j < project.tech.length; j++) {
        const tech = project.tech[j];
        if (!allTech.includes(tech)) {
          allTech.push(tech);
        }
      }
    }
  }
  
  // Filter projects
  let filteredProjects = projects;
  if (filter !== 'all') {
    filteredProjects = [];
    for (let i = 0; i < projects.length; i++) {
      const project = projects[i];
      if (project.tech && Array.isArray(project.tech) && project.tech.includes(filter)) {
        filteredProjects.push(project);
      }
    }
  }

  if (loading) {
    return (
      <div className="loading">
        <div className="loader"></div>
        <p>Loading amazing projects...</p>
      </div>
    );
  }

  return (
    <div className="projects-page">
      <h1 className="page-title">🚀 My Projects</h1>
      
      <div className="filter-section">
        {allTech.map(function(tech) {
          return (
            <button
              key={tech}
              className={`filter-btn ${filter === tech ? 'active' : ''}`}
              onClick={function() { setFilter(tech); }}
            >
              {tech === 'all' ? 'All Projects' : tech}
            </button>
          );
        })}
      </div>

      <div className="projects-grid">
        {filteredProjects.map(function(project) {
          return (
            <div key={project.id} className="project-card-full">
              <div className="project-header">
                <span className="project-emoji">{project.image || '🚀'}</span>
                <h2>{project.title}</h2>
              </div>
              <p className="project-desc">{project.description}</p>
              <div className="tech-tags">
                {project.tech && Array.isArray(project.tech) && project.tech.map(function(tech) {
                  return <span key={tech} className="tech-tag">{tech}</span>;
                })}
              </div>
              <div className="project-links">
                <a href={project.github || '#'} target="_blank" rel="noopener noreferrer">
                  <FaGithub /> Code
                </a>
                <a href={project.live || '#'} target="_blank" rel="noopener noreferrer">
                  <FaExternalLinkAlt /> Live Demo
                </a>
                <Link to={`/project/${project.id}`} className="btn-details">
                  View Details
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Projects;