import React, { useEffect, useState } from 'react';
import './Hero.css';

const Hero: React.FC = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  const scrollToPortfolio = () => {
    const element = document.getElementById('portfolio');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero">
      <div className="hero-glow"></div>
      <div className="hero-grid"></div>
      <div className="hero-content">
        <div className={`hero-badge ${loaded ? 'animate' : ''}`}>
          <span className="badge-dot"></span>
          <span className="badge-text">3D Designer</span>
        </div>
        <div className={`hero-name-container ${loaded ? 'animate' : ''}`}>
          <div className="name-wrapper">
            <span className="name-line"></span>
            <h1 className="hero-name">
              <span className="name-main">TOTO</span>
            </h1>
          </div>
          <div className="name-sub-wrapper">
            <span className="name-line"></span>
            <span className="name-sub">aka JAWAD</span>
          </div>
        </div>
        <div className={`hero-tagline-container ${loaded ? 'animate' : ''}`}>
          <span className="tagline-text">Still Learning, Always Creating</span>
          <div className="tagline-glow"></div>
        </div>
        <p className={`hero-subtitle ${loaded ? 'animate' : ''}`}>
          <span className="subtitle-icon">◆</span>
          Cars
          <span className="subtitle-divider">•</span>
          Maps
          <span className="subtitle-divider">•</span>
          3D Worlds
          <span className="subtitle-icon">◆</span>
        </p>
        <button className={`hero-cta ${loaded ? 'animate' : ''}`} onClick={scrollToPortfolio}>
          <span className="cta-text">View My Work</span>
          <span className="cta-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14M19 12l-7 7-7-7"/>
            </svg>
          </span>
          <span className="cta-glow"></span>
        </button>
        <div className="scroll-indicator">
          <div className="scroll-line">
            <div className="scroll-dot"></div>
          </div>
          <span className="scroll-text">Scroll</span>
        </div>
      </div>
      <div className="hero-decoration">
        <div className="deco-ring ring-1"></div>
        <div className="deco-ring ring-2"></div>
        <div className="deco-ring ring-3"></div>
        <div className="deco-particles">
          {[...Array(6)].map((_, i) => (
            <div key={i} className={`deco-particle dp-${i + 1}`}></div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;