import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer container section">
      <div className="footer-wrapper card-dark">
        <div className="footer-top">
          <div className="footer-links-grid">
            <div className="footer-col">
              <h4>Company</h4>
              <a href="#">About Rotar AI</a>
              <a href="#">Pricing</a>
              <a href="#">Demo</a>
            </div>
            <div className="footer-col">
              <h4>Resources</h4>
              <a href="#">Blog</a>
              <a href="#">Events</a>
              <a href="#">Tool Library</a>
            </div>
            <div className="footer-col">
              <h4>Legal</h4>
              <a href="#">Terms of Use</a>
              <a href="#">Privacy Policy</a>
            </div>
          </div>
          
          <div className="footer-info">
            <p>
              We are at the forefront of AI chatbot development, revolutionizing the way businesses engage with their customers.
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-socials">
            <a href="#" className="social-pill">Instagram</a>
            <a href="#" className="social-pill">LinkedIn</a>
            <a href="#" className="social-pill">Twitter</a>
            <a href="#" className="social-pill">Github</a>
          </div>
          
          <div className="footer-copyright">
            <div className="copyright-pill">
              <span className="copyright-icon">
                <span className="dot"></span>
                <span className="dot"></span>
              </span>
              Rotar AI. All Rights Reserved
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
