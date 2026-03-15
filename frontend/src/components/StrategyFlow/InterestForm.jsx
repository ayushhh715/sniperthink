import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { submitInterest } from '../../services/api';
import './InterestForm.css';

const InterestForm = ({ isOpen, onClose, selectedStep }) => {
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      await submitInterest({
        name: formData.name,
        email: formData.email,
        selectedStep: selectedStep?.title || 'Unknown',
      });
      setStatus('success');
      setFormData({ name: '', email: '' });
    } catch (err) {
      setStatus('error');
      const msg =
        err.response?.data?.message ||
        err.response?.data?.errors?.[0]?.msg ||
        'Something went wrong. Please try again.';
      setErrorMessage(msg);
    }
  };

  const handleClose = () => {
    setStatus('idle');
    setErrorMessage('');
    setFormData({ name: '', email: '' });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="interest-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
        >
          <motion.div
            className="interest-modal"
            initial={{ opacity: 0, scale: 0.85, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 40 }}
            transition={{ type: 'spring', damping: 25, stiffness: 400 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button className="modal-close" onClick={handleClose}>
              ✕
            </button>

            {/* Header */}
            <div className="modal-header">
              {selectedStep && (
                <div
                  className="modal-step-badge"
                  style={{ background: selectedStep.gradient }}
                >
                  <span>{selectedStep.icon}</span>
                  <span>{selectedStep.title}</span>
                </div>
              )}
              <h2 className="modal-title">I'm Interested!</h2>
              <p className="modal-subtitle">
                Drop your details and we'll reach out about our{' '}
                <strong>{selectedStep?.title}</strong> approach.
              </p>
            </div>

            {/* Success State */}
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="success"
                  className="success-state"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <motion.div
                    className="success-icon"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', delay: 0.2 }}
                  >
                    ✓
                  </motion.div>
                  <h3>Thank You!</h3>
                  <p>We've received your interest. Our team will reach out shortly.</p>
                  <button className="success-close-btn" onClick={handleClose}>
                    Close
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  className="interest-form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="form-group">
                    <label htmlFor="interest-name">Full Name</label>
                    <input
                      id="interest-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      required
                      minLength={2}
                      disabled={status === 'loading'}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="interest-email">Email Address</label>
                    <input
                      id="interest-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      required
                      disabled={status === 'loading'}
                    />
                  </div>

                  {/* Error message */}
                  <AnimatePresence>
                    {status === 'error' && (
                      <motion.div
                        className="form-error"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                      >
                        <span>⚠️</span> {errorMessage}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <motion.button
                    type="submit"
                    className="submit-btn"
                    style={{ background: selectedStep?.gradient || 'linear-gradient(135deg, #667eea, #764ba2)' }}
                    disabled={status === 'loading'}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {status === 'loading' ? (
                      <div className="loading-spinner">
                        <motion.div
                          className="spinner"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        />
                        Submitting...
                      </div>
                    ) : (
                      'Submit Interest'
                    )}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default InterestForm;
