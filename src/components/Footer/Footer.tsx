import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo">TOTO</div>
        <p className="footer-text">
          &copy; {new Date().getFullYear()} Toto / JAWAD. All rights reserved.
        </p>
        <p className="footer-subtext">
          3D Designer | Still Learning, Always Creating
        </p>
        <div className="footer-credit">
          <span className="credit-line"></span>
          <span className="credit-text">Made by <span className="credit-name">Hypnr</span></span>
          <span className="credit-line"></span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;