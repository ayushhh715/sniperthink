require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const { Worker } = require('bullmq');
const { redisConfig } = require('../config/redis');
const { connectDB } = require('../config/database');
const { Job, Result, File } = require('../models');
const { processFile } = require('../services/fileProcessingService');

const startWorker = async () => {
  // Connect to database
  await connectDB();

  const worker = new Worker(
    'file-processing',
    async (bullJob) => {
      const { jobId, fileId } = bullJob.data;
      console.log(`🔄 Worker started processing job: ${jobId}`);

      // Fetch the DB job and file info
      const dbJob = await Job.findByPk(jobId);
      if (!dbJob) {
        throw new Error(`Job ${jobId} not found in database`);
      }

      const file = await File.findByPk(fileId);
      if (!file) {
        throw new Error(`File ${fileId} not found in database`);
      }

      // Update status to processing
      await dbJob.update({
        status: 'processing',
        progress: 0,
        attempts: dbJob.attempts + 1,
      });

      // Progress callback to update database
      const onProgress = async (progress) => {
        await dbJob.update({ progress });
        await bullJob.updateProgress(progress);
        console.log(`📊 Job ${jobId}: ${progress}%`);
      };

      // Process the file
      const result = await processFile(file.file_path, file.mime_type, onProgress);

      // Store the result
      await Result.create({
        job_id: jobId,
        word_count: result.wordCount,
        paragraph_count: result.paragraphCount,
        keywords: result.topKeywords,
      });

      // Mark job as completed
      await dbJob.update({
        status: 'completed',
        progress: 100,
      });

      console.log(`✅ Job ${jobId} completed successfully`);
      return result;
    },
    {
      connection: redisConfig,
      concurrency: 3, // Process up to 3 jobs simultaneously
      limiter: {
        max: 10,
        duration: 1000,
      },
    }
  );

  worker.on('completed', (job) => {
    console.log(`✅ BullMQ Job ${job.id} completed`);
  });

  worker.on('failed', async (job, err) => {
    console.error(`❌ BullMQ Job ${job?.id} failed:`, err.message);

    if (job) {
      try {
        const dbJob = await Job.findByPk(job.data.jobId);
        if (dbJob) {
          // Check if all retries exhausted
          if (job.attemptsMade >= (job.opts?.attempts || 3)) {
            await dbJob.update({
              status: 'failed',
              error_message: err.message,
              progress: 0,
            });
            console.log(`💀 Job ${job.data.jobId} permanently failed after ${job.attemptsMade} attempts`);
          } else {
            // Reset to pending for retry
            await dbJob.update({
              status: 'pending',
              error_message: `Attempt ${job.attemptsMade} failed: ${err.message}`,
              progress: 0,
            });
            console.log(`🔄 Job ${job.data.jobId} will be retried (attempt ${job.attemptsMade}/${job.opts?.attempts || 3})`);
          }
        }
      } catch (updateErr) {
        console.error('Failed to update job status:', updateErr.message);
      }
    }
  });

  worker.on('error', (err) => {
    console.error('Worker error:', err);
  });

  console.log('🚀 Worker is running and waiting for jobs...');
  return worker;
};

// Start the worker
startWorker().catch((err) => {
  console.error('Failed to start worker:', err);
  process.exit(1);
});
