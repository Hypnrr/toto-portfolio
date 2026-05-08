import React, { useState, useEffect } from 'react';
import './Portfolio.css';

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  description?: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Porsche 911',
    category: 'cars',
    image: '/assets/images/Porsche 911.jpg',
    description: 'High-poly 3D render',
  },
  {
    id: 2,
    title: 'BMW M3',
    category: 'cars',
    image: '/assets/images/BMW M3.jpg',
    description: 'Detailed exterior modeling',
  },
  {
    id: 3,
    title: 'Porsche Backside',
    category: 'cars',
    image: '/assets/images/Porsche Backside.jpg',
    description: 'Rear angle showcase',
  },
];

const categories = ['all', 'cars', 'maps', 'other'];

const Portfolio: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [visible, setVisible] = useState(false);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    const section = document.getElementById('portfolio');
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const filteredProjects = activeCategory === 'all'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section className="portfolio" id="portfolio">
      <div className="portfolio-glow"></div>
      <div className="section-container">
        <div className={`portfolio-header ${visible ? 'animate' : ''}`}>
          <h2 className="section-title">My Work</h2>
          <p className="portfolio-subtitle">Hover to explore my 3D creations</p>
        </div>
        <div className="portfolio-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              <span className="filter-text">{category.charAt(0).toUpperCase() + category.slice(1)}</span>
              <span className="filter-glow"></span>
            </button>
          ))}
        </div>
        <div className="portfolio-grid">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className={`portfolio-card ${visible ? 'animate' : ''}`}
              style={{ animationDelay: `${index * 0.15}s` }}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="card-shine"></div>
              <div className={`card-image-container ${hoveredId === project.id ? 'hovered' : ''}`}>
                <img src={project.image} alt={project.title} className="card-image" />
                <div className="card-shimmer"></div>
              </div>
              <div className={`card-content ${hoveredId === project.id ? 'show' : ''}`}>
                <div className="card-category-tag">{project.category}</div>
                <h3 className="card-title">{project.title}</h3>
                <p className="card-description">{project.description}</p>
                <div className="card-hover-effect"></div>
              </div>
              <div className="card-border-glow"></div>
            </div>
          ))}
        </div>
        <div className={`portfolio-footer ${visible ? 'animate' : ''}`}>
          <div className="footer-line"></div>
          <span className="footer-text">More projects coming soon</span>
          <div className="footer-line"></div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;