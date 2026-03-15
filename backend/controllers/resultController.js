const { Result, Job } = require('../models');

/**
 * GET /api/results/:jobId
 * Get processed results for a completed job
 */
const getResult = async (req, res) => {
  try {
    const { jobId } = req.params;

    const job = await Job.findByPk(jobId);
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found.',
      });
    }

    if (job.status !== 'completed') {
      return res.status(400).json({
        success: false,
        message: `Job is not completed yet. Current status: ${job.status}`,
        data: {
          jobId: job.id,
          status: job.status,
          progress: job.progress,
        },
      });
    }

    const result = await Result.findOne({
      where: { job_id: jobId },
    });

    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'Results not found for this job.',
      });
    }

    return res.json({
      success: true,
      data: {
        jobId: job.id,
        wordCount: result.word_count,
        paragraphCount: result.paragraph_count,
        topKeywords: result.keywords,
      },
    });
  } catch (error) {
    console.error('Get result error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve results.',
    });
  }
};

module.exports = { getResult };
