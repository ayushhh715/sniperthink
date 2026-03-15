import { motion } from 'framer-motion';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="footer-logo-icon">◆</span>
          <span className="footer-logo-text">SniperThink</span>
          <p className="footer-tagline">
            Precision strategies for the thinkers who dare to lead.
          </p>
        </div>

        <div className="footer-links">
          <div className="footer-col">
            <h4>Company</h4>
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Blog</a>
          </div>
          <div className="footer-col">
            <h4>Services</h4>
            <a href="#">Strategy</a>
            <a href="#">Consulting</a>
            <a href="#">Analytics</a>
          </div>
          <div className="footer-col">
            <h4>Connect</h4>
            <a href="#">LinkedIn</a>
            <a href="#">Twitter</a>
            <a href="#">Email</a>
          </div>
        </div>

        <div className="footer-divider" />

        <div className="footer-bottom">
          <p>© 2026 SniperThink. All rights reserved.</p>
          <p className="footer-credits">Crafted with precision ◆</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
