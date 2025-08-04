const redis = require('redis');

let redisClient = null;

const connectRedis = async () => {
  try {
    redisClient = redis.createClient({
      url: process.env.REDIS_URL || 'redis://localhost:6379'
    });

    redisClient.on('error', (err) => {
      console.error('❌ Redis Client Error:', err);
    });

    redisClient.on('connect', () => {
      console.log('✅ Redis Connected');
    });

    redisClient.on('ready', () => {
      console.log('🚀 Redis Ready');
    });

    redisClient.on('end', () => {
      console.log('⚠️ Redis Connection Ended');
    });

    await redisClient.connect();

    // Graceful shutdown
    process.on('SIGINT', async () => {
      if (redisClient) {
        await redisClient.quit();
        console.log('🔄 Redis connection closed through app termination');
      }
      process.exit(0);
    });

  } catch (error) {
    console.error('❌ Redis connection failed:', error.message);
    // Don't exit process, Redis is optional for development
    if (process.env.NODE_ENV === 'production') {
      process.exit(1);
    }
  }
};

const getRedisClient = () => {
  return redisClient;
};

module.exports = { connectRedis, getRedisClient }; 