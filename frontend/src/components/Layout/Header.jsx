import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './Header.css';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  const headerBg = useTransform(
    scrollY,
    [0, 100],
    ['rgba(10, 10, 20, 0)', 'rgba(10, 10, 20, 0.9)']
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      className={`site-header ${isScrolled ? 'scrolled' : ''}`}
      style={{ backgroundColor: headerBg }}
    >
      <div className="header-inner">
        <motion.div
          className="logo"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="logo-icon">◆</span>
          <span className="logo-text">SniperThink</span>
        </motion.div>

        <nav className="header-nav">
          <motion.a
            href="#strategy-flow"
            className="nav-link"
            whileHover={{ color: '#667eea' }}
          >
            Strategy
          </motion.a>
          <motion.a
            href="#how-it-works"
            className="nav-link"
            whileHover={{ color: '#f093fb' }}
          >
            How It Works
          </motion.a>
          <motion.a
            href="#contact"
            className="nav-link"
            whileHover={{ color: '#4facfe' }}
          >
            Contact
          </motion.a>
        </nav>

        <motion.button
          className="header-cta"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          Get Started
        </motion.button>
      </div>
    </motion.header>
  );
};

export default Header;
