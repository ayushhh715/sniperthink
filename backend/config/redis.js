require('dotenv').config();
const IORedis = require('ioredis');

const redisConfig = {
  host: process.env.REDIS_HOST || 'localhost',
  port: parseInt(process.env.REDIS_PORT, 10) || 6379,
  password: process.env.REDIS_PASSWORD || undefined,
  maxRetriesPerRequest: null,
  enableReadyCheck: false,
  retryStrategy: (times) => {
    if (times > 3) {
      console.warn('⚠️  Redis connection failed after 3 retries. Queue features disabled.');
      return null; // Stop retrying
    }
    return Math.min(times * 500, 3000);
  },
};

const createRedisConnection = () => {
  const conn = new IORedis(redisConfig);
  conn.on('error', (err) => {
    // Silently handle — no crash
  });
  return conn;
};

module.exports = { redisConfig, createRedisConnection };
