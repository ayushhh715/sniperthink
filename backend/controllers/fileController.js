const { User, File, Job } = require('../models');
const { addFileProcessingJob } = require('../services/queueService');

/**
 * POST /api/files/upload
 * Upload a file and create a processing job
 */
const uploadFile = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded. Please upload a PDF or TXT file.',
      });
    }

    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: 'Name and email are required.',
      });
    }

    // Find or create user
    const [user] = await User.findOrCreate({
      where: { email },
      defaults: { name, email },
    });

    // Create file record
    const file = await File.create({
      user_id: user.id,
      original_name: req.file.originalname,
      file_path: req.file.path,
      file_size: req.file.size,
      mime_type: req.file.mimetype,
    });

    // Create job record
    const job = await Job.create({
      file_id: file.id,
      status: 'pending',
      progress: 0,
    });

    // Add to processing queue
    await addFileProcessingJob({
      jobId: job.id,
      fileId: file.id,
      filePath: file.file_path,
      mimeType: file.mime_type,
    });

    return res.status(201).json({
      success: true,
      message: 'File uploaded successfully. Processing has been queued.',
      data: {
        jobId: job.id,
        fileId: file.id,
        fileName: file.original_name,
        status: job.status,
      },
    });
  } catch (error) {
    console.error('File upload error:', error);
    return res.status(500).json({
      success: false,
      message: 'File upload failed. Please try again.',
    });
  }
};

/**
 * GET /api/files
 * List all files for a user by email
 */
const getUserFiles = async (req, res) => {
  try {
    const { email } = req.query;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Email query parameter is required.',
      });
    }

    const user = await User.findOne({
      where: { email },
      include: [
        {
          model: File,
          as: 'files',
          include: [{ model: Job, as: 'job' }],
        },
      ],
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found.',
      });
    }

    return res.json({
      success: true,
      data: user.files.map((f) => ({
        fileId: f.id,
        fileName: f.original_name,
        fileSize: f.file_size,
        uploadedAt: f.uploaded_at,
        jobId: f.job?.id,
        jobStatus: f.job?.status,
        jobProgress: f.job?.progress,
      })),
    });
  } catch (error) {
    console.error('Get files error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve files.',
    });
  }
};

module.exports = { uploadFile, getUserFiles };
