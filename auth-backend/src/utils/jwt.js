const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const { getRedisClient } = require('../config/redis');

// Generate access token
const generateAccessToken = (userId, role) => {
  return jwt.sign(
    { 
      userId, 
      role,
      type: 'access'
    },
    process.env.JWT_SECRET,
    { 
      expiresIn: process.env.JWT_ACCESS_EXPIRES_IN || '15m'
    }
  );
};

// Generate refresh token
const generateRefreshToken = (userId) => {
  return jwt.sign(
    { 
      userId,
      type: 'refresh'
    },
    process.env.JWT_REFRESH_SECRET,
    { 
      expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d'
    }
  );
};

// Verify access token
const verifyAccessToken = (token) => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    throw new Error('Invalid access token');
  }
};

// Verify refresh token
const verifyRefreshToken = (token) => {
  try {
    return jwt.verify(token, process.env.JWT_REFRESH_SECRET);
  } catch (error) {
    throw new Error('Invalid refresh token');
  }
};

// Blacklist token (add to Redis)
const blacklistToken = async (token, expiresIn) => {
  const redisClient = getRedisClient();
  if (!redisClient) {
    console.warn('Redis not available, token blacklisting disabled');
    return;
  }

  try {
    // Calculate time until token expires
    const decoded = jwt.decode(token);
    const timeToExpire = decoded.exp - Math.floor(Date.now() / 1000);
    
    if (timeToExpire > 0) {
      await redisClient.setEx(`blacklist:${token}`, timeToExpire, '1');
    }
  } catch (error) {
    console.error('Error blacklisting token:', error);
  }
};

// Check if token is blacklisted
const isTokenBlacklisted = async (token) => {
  const redisClient = getRedisClient();
  if (!redisClient) {
    return false; // If Redis is not available, assume token is not blacklisted
  }

  try {
    const result = await redisClient.get(`blacklist:${token}`);
    return result === '1';
  } catch (error) {
    console.error('Error checking token blacklist:', error);
    return false;
  }
};

// Generate random token for email verification
const generateEmailVerificationToken = () => {
  return crypto.randomBytes(32).toString('hex');
};

// Generate random token for password reset
const generatePasswordResetToken = () => {
  return crypto.randomBytes(32).toString('hex');
};

// Extract token from authorization header
const extractTokenFromHeader = (authHeader) => {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new Error('Authorization header must start with Bearer');
  }
  return authHeader.substring(7);
};

module.exports = {
  generateAccessToken,
  generateRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
  blacklistToken,
  isTokenBlacklisted,
  generateEmailVerificationToken,
  generatePasswordResetToken,
  extractTokenFromHeader
}; 