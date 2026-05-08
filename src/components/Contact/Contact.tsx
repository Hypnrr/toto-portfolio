import React, { useState, useEffect } from 'react';
import './Contact.css';

const Contact: React.FC = () => {
  const [copied, setCopied] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    const section = document.getElementById('contact');
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-glow"></div>
      <div className="section-container">
        <div className={`contact-header ${visible ? 'animate' : ''}`}>
          <h2 className="section-title">Let's Connect</h2>
          <p className="contact-subtitle">Feel free to reach out anytime</p>
        </div>
        <div className="contact-content">
          <p className={`contact-intro ${visible ? 'animate' : ''}`}>
            I'm always open to discussing new projects, creative ideas,
            or opportunities to be part of something amazing.
          </p>
          <div className="contact-links">
            <a
              href="mailto:jawwadtashrif@gmail.com"
              className={`contact-card ${visible ? 'animate' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                copyToClipboard('jawwadtashrif@gmail.com', 'email');
              }}
              style={{ '--card-color': '#4a4a4a' } as React.CSSProperties}
            >
              <div className="card-inner-glow"></div>
              <div className="contact-icon">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <div className="contact-info">
                <span className="contact-label">Email</span>
                <span className="contact-value">jawwadtashrif@gmail.com</span>
              </div>
              <div className="contact-action">
                <span className="action-icon">
                  {copied === 'email' ? (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  ) : (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                    </svg>
                  )}
                </span>
                <span className="action-text">{copied === 'email' ? 'Copied!' : 'Copy'}</span>
              </div>
              <div className="card-shine-effect"></div>
            </a>

            <a
              href="https://instagram.com/tashrif_jawad"
              target="_blank"
              rel="noopener noreferrer"
              className={`contact-card ${visible ? 'animate' : ''}`}
              style={{ animationDelay: '0.15s', '--card-color': '#E1306C' } as React.CSSProperties}
            >
              <div className="card-inner-glow"></div>
              <div className="contact-icon instagram">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </div>
              <div className="contact-info">
                <span className="contact-label">Instagram</span>
                <span className="contact-value">@tashrif_jawad</span>
              </div>
              <div className="contact-action">
                <span className="action-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                    <polyline points="15 3 21 3 21 9"/>
                    <line x1="10" y1="14" x2="21" y2="3"/>
                  </svg>
                </span>
                <span className="action-text">Visit</span>
              </div>
              <div className="card-shine-effect"></div>
            </a>

            <div
              className={`contact-card ${visible ? 'animate' : ''}`}
              style={{ animationDelay: '0.3s', '--card-color': '#5865F2' } as React.CSSProperties}
              onClick={() => copyToClipboard('Me.toto', 'discord')}
            >
              <div className="card-inner-glow"></div>
              <div className="contact-icon discord">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/>
                </svg>
              </div>
              <div className="contact-info">
                <span className="contact-label">Discord</span>
                <span className="contact-value">Me.toto</span>
              </div>
              <div className="contact-action">
                <span className="action-icon">
                  {copied === 'discord' ? (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  ) : (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                    </svg>
                  )}
                </span>
                <span className="action-text">{copied === 'discord' ? 'Copied!' : 'Copy'}</span>
              </div>
              <div className="card-shine-effect"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;