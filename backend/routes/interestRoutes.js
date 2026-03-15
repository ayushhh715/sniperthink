const express = require('express');
const { body } = require('express-validator');
const { submitInterest } = require('../controllers/interestController');

const router = express.Router();

router.post(
  '/',
  [
    body('name')
      .trim()
      .notEmpty()
      .withMessage('Name is required')
      .isLength({ min: 2, max: 255 })
      .withMessage('Name must be 2-255 characters'),
    body('email')
      .trim()
      .isEmail()
      .withMessage('Valid email is required')
      .normalizeEmail(),
    body('selectedStep')
      .trim()
      .notEmpty()
      .withMessage('Selected step is required'),
  ],
  submitInterest
);

module.exports = router;
