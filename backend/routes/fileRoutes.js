const express = require('express');
const upload = require('../middleware/upload');
const { uploadFile, getUserFiles } = require('../controllers/fileController');

const router = express.Router();

router.post('/upload', upload.single('file'), uploadFile);
router.get('/', getUserFiles);

module.exports = router;
