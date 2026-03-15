const { Queue } = require('bullmq');
const { redisConfig } = require('../config/redis');

let fileProcessingQueue = null;
let queueAvailable = false;

try {
  fileProcessingQueue = new Queue('file-processing', {
    connection: redisConfig,
    defaultJobOptions: {
      attempts: 3,
      backoff: {
        type: 'exponential',
        delay: 2000,
      },
      removeOnComplete: {
        age: 3600 * 24,
        count: 1000,
      },
      removeOnFail: {
        age: 3600 * 48,
      },
    },
  });

  // Test the connection
  fileProcessingQueue.on('error', (err) => {
    console.warn('⚠️  Redis/Queue not available:', err.message);
    queueAvailable = false;
  });

  queueAvailable = true;
} catch (err) {
  console.warn('⚠️  Could not initialize queue:', err.message);
  queueAvailable = false;
}

const addFileProcessingJob = async (jobData) => {
  if (!fileProcessingQueue || !queueAvailable) {
    console.warn('⚠️  Queue not available. Job will not be processed until Redis is running.');
    return null;
  }

  const job = await fileProcessingQueue.add('process-file', jobData, {
    jobId: jobData.jobId,
  });
  console.log(`📋 Job ${job.id} added to queue`);
  return job;
};

const isQueueAvailable = () => queueAvailable;

module.exports = { fileProcessingQueue, addFileProcessingJob, isQueueAvailable };
