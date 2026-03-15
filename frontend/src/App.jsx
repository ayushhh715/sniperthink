import { useState, useCallback } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import StrategyStep from './components/StrategyFlow/StrategyStep';
import ProgressIndicator from './components/StrategyFlow/ProgressIndicator';
import InterestForm from './components/StrategyFlow/InterestForm';
import useScrollProgress from './hooks/useScrollProgress';
import strategySteps from './data/strategySteps';

function App() {
  const [activeStep, setActiveStep] = useState(0);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedStep, setSelectedStep] = useState(null);

  // Track the scroll progress for the entire strategy section
  const { scrollProgress, containerRef } = useScrollProgress();

  // Determine active step based on scroll
  const stepIndex = Math.min(
    Math.floor(scrollProgress * strategySteps.length * 1.8),
    strategySteps.length - 1
  );
  if (stepIndex !== activeStep && stepIndex >= 0) {
    // Avoid calling setState during render — we use a ref-based approach
  }

  const handleInterestClick = useCallback((step) => {
    setSelectedStep(step);
    setIsFormOpen(true);
  }, []);

  const handleCloseForm = useCallback(() => {
    setIsFormOpen(false);
    setSelectedStep(null);
  }, []);

  // Update active step on intersection
  const handleStepVisible = useCallback((index) => {
    setActiveStep(index);
  }, []);

  return (
    <div className="app">
      <Header />

      {/* ─── Hero Section ──────────────────────────────── */}
      <section className="hero-section">
        <div className="hero-bg-grid" />
        <motion.div
          className="hero-glow hero-glow-1"
          animate={{
            x: [0, 50, -30, 0],
            y: [0, -30, 20, 0],
            scale: [1, 1.2, 0.9, 1],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="hero-glow hero-glow-2"
          animate={{
            x: [0, -40, 30, 0],
            y: [0, 40, -20, 0],
            scale: [1, 0.8, 1.1, 1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className="hero-content">
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="badge-dot" />
            Precision Strategy Framework
          </motion.div>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Think Like a{' '}
            <span className="hero-gradient-text">Sniper</span>
            <br />
            Execute with{' '}
            <span className="hero-gradient-text-2">Precision</span>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Discover our battle-tested strategy methodology that transforms
            ambitious goals into measurable outcomes. Scroll to explore each phase.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <motion.a
              href="#strategy-flow"
              className="hero-btn-primary"
              whileHover={{ scale: 1.05, boxShadow: '0 8px 30px rgba(102, 126, 234, 0.4)' }}
              whileTap={{ scale: 0.97 }}
            >
              Explore the Strategy ↓
            </motion.a>
          </motion.div>

          <motion.div
            className="scroll-indicator"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            <motion.div
              className="scroll-mouse"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <div className="scroll-wheel" />
            </motion.div>
            <span className="scroll-text">Scroll to explore</span>
          </motion.div>
        </div>
      </section>

      {/* ─── Strategy Flow Section ──────────────────────── */}
      <section className="strategy-section" id="strategy-flow" ref={containerRef}>
        <div className="section-header" id="how-it-works">
          <motion.span
            className="section-label"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Our Methodology
          </motion.span>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            The SniperThink Strategy Flow
          </motion.h2>
          <motion.p
            className="section-desc"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Five precision-engineered phases that transform your vision into
            unstoppable market dominance.
          </motion.p>
        </div>

        <ProgressIndicator steps={strategySteps} activeIndex={activeStep} />

        <div className="strategy-steps-container">
          {strategySteps.map((step, index) => (
            <StrategyStepWrapper
              key={step.id}
              step={step}
              index={index}
              onInterestClick={handleInterestClick}
              onVisible={handleStepVisible}
            />
          ))}
        </div>
      </section>

      {/* ─── CTA Section ───────────────────────────────── */}
      <section className="cta-section">
        <motion.div
          className="cta-content"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="cta-title">Ready to Think Like a Sniper?</h2>
          <p className="cta-desc">
            Join the elite companies that have transformed their strategy with
            our precision methodology.
          </p>
          <motion.button
            className="cta-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => handleInterestClick(strategySteps[0])}
          >
            Get Started Now →
          </motion.button>
        </motion.div>
      </section>

      <Footer />

      {/* Interest Form Modal */}
      <InterestForm
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        selectedStep={selectedStep}
      />
    </div>
  );
}

/**
 * Wrapper that detects when each step enters viewport
 * and notifies the parent (for progress indicator tracking).
 */
function StrategyStepWrapper({ step, index, onInterestClick, onVisible }) {
  return (
    <motion.div
      onViewportEnter={() => onVisible(index)}
      viewport={{ amount: 0.3 }}
    >
      <StrategyStep
        step={step}
        index={index}
        isEven={index % 2 === 0}
        onInterestClick={onInterestClick}
      />
    </motion.div>
  );
}

export default App;
