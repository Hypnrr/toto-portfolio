import React from 'react';
import './Skills.css';

const Skills: React.FC = () => {
  return (
    <section className="skills" id="skills">
      <div className="section-container">
        <h2 className="section-title">My Stack</h2>
        <div className="skills-container">
          <div className="skills-orbit">
            <div className="skills-center">
              <svg className="center-logo" viewBox="0 0 128 128" width="50" height="50">
                <path fill="#EA7600" d="M106.88 88.76L75.63 53.23C78.59 52.22 82.12 53.03 84.06 55.93C86.01 58.83 85.84 62.85 83.62 65.59L92.73 79.06L106.88 88.76Z"/>
                <path fill="#EA7600" d="M71.38 90.37L52.38 66.62C55.34 65.61 58.87 66.42 60.81 69.32C62.76 72.22 62.59 76.24 60.37 78.98L69.48 92.45L71.38 90.37Z"/>
                <path fill="#EA7600" d="M64 64L32 96L0 64L32 32L64 64Z"/>
              </svg>
              <span className="center-text">3D</span>
            </div>
            <div className="blender-orbit-item">
              <div className="orbit-ring"></div>
              <div className="skill-orbit-card">
                <svg className="blender-icon" viewBox="0 0 128 128" width="60" height="60">
                  <path fill="#EA7600" d="M106.88 88.76L75.63 53.23C78.59 52.22 82.12 53.03 84.06 55.93C86.01 58.83 85.84 62.85 83.62 65.59L92.73 79.06L106.88 88.76Z"/>
                  <path fill="#EA7600" d="M71.38 90.37L52.38 66.62C55.34 65.61 58.87 66.42 60.81 69.32C62.76 72.22 62.59 76.24 60.37 78.98L69.48 92.45L71.38 90.37Z"/>
                  <path fill="#EA7600" d="M83.24 39.64C83.24 39.64 90.24 37.74 95.76 43.26L83.24 39.64Z"/>
                  <path fill="#EA7600" d="M102.97 31.19C102.97 31.19 109.97 29.29 115.49 34.81L102.97 31.19Z"/>
                  <path fill="#EA7600" d="M102.97 31.19C102.97 31.19 102.97 24.19 97.45 18.67L102.97 31.19Z"/>
                  <path fill="#EA7600" d="M83.24 39.64C83.24 39.64 83.24 32.64 77.72 27.12L83.24 39.64Z"/>
                  <path fill="#EA7600" d="M21.16 31.19C21.16 31.19 14.16 33.09 8.64 27.57L21.16 31.19Z"/>
                  <path fill="#EA7600" d="M1.43 39.64C1.43 39.64 -5.57 41.54 -11.09 36.02L1.43 39.64Z"/>
                  <path fill="#EA7600" d="M1.43 39.64C1.43 39.64 1.43 46.64 6.95 52.16L1.43 39.64Z"/>
                  <path fill="#EA7600" d="M21.16 31.19C21.16 31.19 21.16 38.19 26.68 43.71L21.16 31.19Z"/>
                  <path fill="#EA7600" d="M21.16 31.19C21.16 31.19 30.17 27.07 38.68 35.58L21.16 31.19Z"/>
                  <path fill="#EA7600" d="M43.71 7.45C43.71 7.45 50.71 5.55 56.23 11.07L43.71 7.45Z"/>
                  <path fill="#EA7600" d="M63.44 0C63.44 0 70.44 -1.9 75.96 3.62L63.44 0Z"/>
                  <path fill="#EA7600" d="M63.44 0C63.44 0 63.44 7 68.96 12.52L63.44 0Z"/>
                  <path fill="#EA7600" d="M43.71 7.45C43.71 7.45 43.71 14.45 49.23 19.97L43.71 7.45Z"/>
                  <path fill="#EA7600" d="M43.71 7.45C43.71 7.45 35.58 4.22 27.57 12.23L43.71 7.45Z"/>
                  <path fill="#EA7600" d="M64 64L32 96L0 64L32 32L64 64Z"/>
                  <path fill="#F5D0A9" d="M52 52L52 64L64 64L64 52L52 52Z"/>
                </svg>
                <div className="orbit-glow"></div>
              </div>
            </div>
            <div className="orbit-particles">
              {[...Array(8)].map((_, i) => (
                <div key={i} className={`orbit-particle op-${i + 1}`}></div>
              ))}
            </div>
          </div>
          <div className="blender-showcase">
            <div className="showcase-badge">
              <svg className="badge-icon" viewBox="0 0 128 128" width="40" height="40">
                <path fill="#EA7600" d="M64 64L32 96L0 64L32 32L64 64Z"/>
              </svg>
              <div className="badge-info">
                <span className="badge-title">Blender</span>
                <span className="badge-subtitle">Primary Tool</span>
              </div>
              <div className="badge-rings">
                <div className="badge-ring ring-1"></div>
                <div className="badge-ring ring-2"></div>
              </div>
            </div>
            <p className="showcase-text">Creating cars, maps, and immersive 3D worlds</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;