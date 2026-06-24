import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

function Home({ projects }) {
  // Check if projects exists and is an array
  if (!projects || !Array.isArray(projects) || projects.length === 0) {
    return (
      <div className="home">
        <section className="hero">
          <div className="hero-content">
            <h1 className="hero-title">
              Hi, I'm <span className="highlight">Chophel Legend</span>
            </h1>
            <p className="hero-subtitle">
              BCA Graduate | Full-Stack Developer | React Enthusiast
            </p>
            <p className="hero-description">
              Building amazing web experiences with modern technologies.
              Passionate about creating beautiful, functional applications.
            </p>
            <div className="hero-buttons">
              <Link to="/projects" className="btn-primary">View My Work</Link>
              <Link to="/contact" className="btn-secondary">Contact Me</Link>
            </div>
            <div className="social-links">
              <a href="https://github.com/chophellegend" target="_blank" rel="noopener noreferrer">
                <FaGithub />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer">
                <FaLinkedin />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer">
                <FaTwitter />
              </a>
            </div>
          </div>
          <div className="hero-image">
            <div className="coding-animation">
              <span className="code-symbol">{'<'}</span>
              <span className="code-text">code</span>
              <span className="code-symbol">{'/>'}</span>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // Get first 3 projects (or all if less than 3)
  const featuredProjects = projects.slice(0, 3);

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Hi, I'm <span className="highlight">Chophel Legend</span>
          </h1>
          <p className="hero-subtitle">
            BCA Graduate | Full-Stack Developer | React Enthusiast
          </p>
          <p className="hero-description">
            Building amazing web experiences with modern technologies.
            Passionate about creating beautiful, functional applications.
          </p>
          <div className="hero-buttons">
            <Link to="/projects" className="btn-primary">View My Work</Link>
            <Link to="/contact" className="btn-secondary">Contact Me</Link>
          </div>
          <div className="social-links">
            <a href="https://github.com/chophellegend" target="_blank" rel="noopener noreferrer">
              <FaGithub />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer">
              <FaLinkedin />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer">
              <FaTwitter />
            </a>
          </div>
        </div>
        <div className="hero-image">
          <div className="coding-animation">
            <span className="code-symbol">{'<'}</span>
            <span className="code-text">code</span>
            <span className="code-symbol">{'/>'}</span>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="featured">
        <h2 className="section-title">Featured Projects</h2>
        <div className="project-grid">
          {featuredProjects.map(function(project) {
            return (
              <div key={project.id} className="project-card featured-card">
                <div className="project-icon">{project.image}</div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tech-tags">
                  {project.tech && project.tech.slice(0, 3).map(function(tech) {
                    return <span key={tech} className="tech-tag">{tech}</span>;
                  })}
                </div>
                <Link to={`/project/${project.id}`} className="btn-view">View Details →</Link>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default Home;