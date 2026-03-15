const Interest = require('../models/Interest');
const { validationResult } = require('express-validator');

/**
 * POST /api/interest
 * Handle interest form submissions from the frontend
 */
const submitInterest = async (req, res) => {
  try {
    // Validate input
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array(),
      });
    }

    const { name, email, selectedStep } = req.body;

    // Create interest record
    const interest = await Interest.create({
      name,
      email,
      selected_step: selectedStep,
    });

    return res.status(201).json({
      success: true,
      message: 'Thank you for your interest! We will get back to you soon.',
      data: {
        id: interest.id,
        name: interest.name,
        email: interest.email,
        selectedStep: interest.selected_step,
      },
    });
  } catch (error) {
    console.error('Interest submission error:', error);

    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: error.errors.map((e) => ({ field: e.path, message: e.message })),
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Something went wrong. Please try again later.',
    });
  }
};

module.exports = { submitInterest };
