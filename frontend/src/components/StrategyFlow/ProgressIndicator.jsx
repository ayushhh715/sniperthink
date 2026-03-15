import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import useScrollProgress from '../../hooks/useScrollProgress';
import './ProgressIndicator.css';

const ProgressIndicator = ({ steps, activeIndex }) => {
  const { scrollProgress, containerRef } = useScrollProgress();

  return (
    <div className="progress-indicator" ref={containerRef}>
      <div className="progress-track">
        <motion.div
          className="progress-fill"
          style={{
            height: `${((activeIndex + 1) / steps.length) * 100}%`,
          }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        />
      </div>
      <div className="progress-dots">
        {steps.map((step, index) => (
          <motion.div
            key={step.id}
            className={`progress-dot ${index <= activeIndex ? 'active' : ''} ${
              index === activeIndex ? 'current' : ''
            }`}
            initial={{ scale: 0 }}
            animate={{
              scale: index <= activeIndex ? 1 : 0.6,
              backgroundColor: index <= activeIndex ? step.accentColor : '#2a2a3e',
            }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            whileHover={{ scale: 1.3 }}
          >
            <span className="dot-number">{step.stepNumber}</span>
            {index === activeIndex && (
              <motion.div
                className="dot-pulse"
                style={{ borderColor: step.accentColor }}
                animate={{ scale: [1, 1.8, 1], opacity: [1, 0, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ProgressIndicator;
