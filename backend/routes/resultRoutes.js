const express = require('express');
const { getResult } = require('../controllers/resultController');

const router = express.Router();

router.get('/:jobId', getResult);

module.exports = router;
