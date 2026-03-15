const express = require('express');
const { getJobStatus, getAllJobs } = require('../controllers/jobController');

const router = express.Router();

router.get('/', getAllJobs);
router.get('/:jobId', getJobStatus);

module.exports = router;
