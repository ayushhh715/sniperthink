const { Job, File } = require('../models');

/**
 * GET /api/jobs/:jobId
 * Get job status and progress
 */
const getJobStatus = async (req, res) => {
  try {
    const { jobId } = req.params;

    const job = await Job.findByPk(jobId, {
      include: [{ model: File, as: 'file', attributes: ['original_name'] }],
    });

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found.',
      });
    }

    return res.json({
      success: true,
      data: {
        jobId: job.id,
        status: job.status,
        progress: job.progress,
        fileName: job.file?.original_name,
        attempts: job.attempts,
        maxAttempts: job.max_attempts,
        errorMessage: job.error_message,
        createdAt: job.created_at,
      },
    });
  } catch (error) {
    console.error('Get job status error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve job status.',
    });
  }
};

/**
 * GET /api/jobs
 * List all jobs (for admin/debugging)
 */
const getAllJobs = async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;

    const where = {};
    if (status) where.status = status;

    const { count, rows: jobs } = await Job.findAndCountAll({
      where,
      include: [{ model: File, as: 'file', attributes: ['original_name'] }],
      order: [['created_at', 'DESC']],
      limit: parseInt(limit, 10),
      offset: parseInt(offset, 10),
    });

    return res.json({
      success: true,
      data: {
        jobs: jobs.map((job) => ({
          jobId: job.id,
          status: job.status,
          progress: job.progress,
          fileName: job.file?.original_name,
          attempts: job.attempts,
          createdAt: job.created_at,
        })),
        pagination: {
          total: count,
          page: parseInt(page, 10),
          totalPages: Math.ceil(count / limit),
        },
      },
    });
  } catch (error) {
    console.error('Get all jobs error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve jobs.',
    });
  }
};

module.exports = { getJobStatus, getAllJobs };
