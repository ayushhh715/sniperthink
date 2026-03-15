import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';
import './StrategyStep.css';

/**
 * Animation variants for each step type.
 * Each step uses a unique entry animation.
 */
const animationVariants = {
  slideFromLeft: {
    hidden: { opacity: 0, x: -120, rotateY: 15 },
    visible: {
      opacity: 1,
      x: 0,
      rotateY: 0,
      transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  },
  slideFromRight: {
    hidden: { opacity: 0, x: 120, rotateY: -15 },
    visible: {
      opacity: 1,
      x: 0,
      rotateY: 0,
      transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  },
  scaleUp: {
    hidden: { opacity: 0, scale: 0.6, rotate: -5 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: { duration: 0.7, ease: [0.34, 1.56, 0.64, 1] },
    },
  },
  rotateIn: {
    hidden: { opacity: 0, rotate: -15, y: 80, scale: 0.85 },
    visible: {
      opacity: 1,
      rotate: 0,
      y: 0,
      scale: 1,
      transition: { duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  },
  slideFromBottom: {
    hidden: { opacity: 0, y: 100, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  },
};

const highlightVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.3 + i * 0.12, duration: 0.5 },
  }),
};

const StrategyStep = ({ step, index, onInterestClick, isEven }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const { isVisible, elementRef } = useIntersectionObserver({
    threshold: 0.15,
    triggerOnce: true,
  });

  // Scroll-based parallax for the icon
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });
  const iconY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const bgRotate = useTransform(scrollYProgress, [0, 1], [0, 15]);

  const variant = animationVariants[step.animation] || animationVariants.scaleUp;

  return (
    <div
      className={`strategy-step ${isEven ? 'even' : 'odd'}`}
      ref={elementRef}
      id={`step-${step.id}`}
    >
      <motion.div
        className="step-card"
        ref={cardRef}
        variants={variant}
        initial="hidden"
        animate={isVisible ? 'visible' : 'hidden'}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ y: -8, transition: { duration: 0.3 } }}
      >
        {/* Gradient Background Orb */}
        <motion.div
          className="step-bg-orb"
          style={{
            background: step.gradient,
            rotate: bgRotate,
          }}
          animate={{
            scale: isHovered ? 1.15 : 1,
            opacity: isHovered ? 0.25 : 0.12,
          }}
          transition={{ duration: 0.5 }}
        />

        {/* Step Header */}
        <div className="step-header">
          <motion.div
            className="step-icon-wrapper"
            style={{ y: iconY }}
            animate={{ rotate: isHovered ? 10 : 0 }}
            transition={{ duration: 0.4, type: 'spring' }}
          >
            <div
              className="step-icon"
              style={{ background: step.gradient }}
            >
              <span className="icon-emoji">{step.icon}</span>
            </div>
          </motion.div>

          <div className="step-meta">
            <motion.span
              className="step-number-badge"
              style={{ background: step.gradient }}
              animate={{ scale: isHovered ? 1.1 : 1 }}
            >
              Step {step.stepNumber}
            </motion.span>
            <h2 className="step-title">{step.title}</h2>
            <p className="step-subtitle">{step.subtitle}</p>
          </div>
        </div>

        {/* Divider */}
        <motion.div
          className="step-divider"
          style={{ background: step.gradient }}
          initial={{ width: 0 }}
          animate={isVisible ? { width: '100%' } : { width: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        />

        {/* Description */}
        <p className="step-description">{step.description}</p>

        {/* Highlights */}
        <div className="step-highlights">
          {step.highlights.map((highlight, i) => (
            <motion.div
              key={i}
              className="highlight-item"
              custom={i}
              variants={highlightVariants}
              initial="hidden"
              animate={isVisible ? 'visible' : 'hidden'}
            >
              <motion.span
                className="highlight-check"
                style={{ color: step.accentColor }}
                animate={{ rotate: isHovered ? 360 : 0 }}
                transition={{ duration: 0.6 }}
              >
                ✦
              </motion.span>
              <span className="highlight-text">{highlight}</span>
            </motion.div>
          ))}
        </div>

        {/* Expand toggle (click interaction) */}
        <motion.button
          className="expand-btn"
          onClick={() => setIsExpanded(!isExpanded)}
          whileTap={{ scale: 0.95 }}
          style={{ borderColor: step.accentColor }}
        >
          <motion.span
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            ▼
          </motion.span>
          {isExpanded ? 'Show Less' : 'Learn More'}
        </motion.button>

        <motion.div
          className="expanded-content"
          initial={false}
          animate={{
            height: isExpanded ? 'auto' : 0,
            opacity: isExpanded ? 1 : 0,
          }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
        >
          <div className="expanded-inner">
            <p className="expanded-text">
              Our <strong>{step.title}</strong> phase is designed with precision and
              adaptability in mind. We leverage cutting-edge tools and battle-tested
              methodologies to ensure that every aspect of <em>{step.subtitle.toLowerCase()}</em> is
              handled with the utmost care and strategic foresight.
            </p>
            <motion.button
              className="interest-btn"
              style={{ background: step.gradient }}
              whileHover={{ scale: 1.05, boxShadow: `0 8px 30px ${step.accentColor}40` }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onInterestClick(step)}
            >
              I'm Interested in This Step →
            </motion.button>
          </div>
        </motion.div>

        {/* Floating particles on hover */}
        {isHovered && (
          <div className="step-particles">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="particle"
                style={{ background: step.accentColor }}
                initial={{
                  x: 0,
                  y: 0,
                  scale: 0,
                  opacity: 1,
                }}
                animate={{
                  x: (Math.random() - 0.5) * 200,
                  y: (Math.random() - 0.5) * 200,
                  scale: Math.random() * 1.5 + 0.5,
                  opacity: 0,
                }}
                transition={{
                  duration: 1.5 + Math.random(),
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default StrategyStep;
