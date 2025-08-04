const axios = require('axios');

const BASE_URL = 'http://localhost:3000/api';

// Test data
const testUser = {
  firstName: 'Test',
  lastName: 'User',
  email: 'test@example.com',
  password: 'password123'
};

const adminUser = {
  firstName: 'Admin',
  lastName: 'User',
  email: 'admin@example.com',
  password: 'admin123'
};

let accessToken = '';
let refreshToken = '';

// Helper function to make requests
const makeRequest = async (method, endpoint, data = null, token = null) => {
  try {
    const config = {
      method,
      url: `${BASE_URL}${endpoint}`,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    if (data) {
      config.data = data;
    }

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    const response = await axios(config);
    return response.data;
  } catch (error) {
    console.error(`❌ ${method} ${endpoint} failed:`, error.response?.data || error.message);
    return null;
  }
};

// Test functions
const testHealthCheck = async () => {
  console.log('\n🔍 Testing health check...');
  const result = await makeRequest('GET', '/health');
  if (result) {
    console.log('✅ Health check passed');
  }
};

const testRegister = async () => {
  console.log('\n🔍 Testing user registration...');
  const result = await makeRequest('POST', '/auth/register', testUser);
  if (result && result.success) {
    accessToken = result.data.tokens.accessToken;
    refreshToken = result.data.tokens.refreshToken;
    console.log('✅ User registration successful');
    console.log(`   User ID: ${result.data.user._id}`);
    console.log(`   Email: ${result.data.user.email}`);
    console.log(`   Role: ${result.data.user.role}`);
  }
};

const testLogin = async () => {
  console.log('\n🔍 Testing user login...');
  const result = await makeRequest('POST', '/auth/login', {
    email: testUser.email,
    password: testUser.password
  });
  if (result && result.success) {
    accessToken = result.data.tokens.accessToken;
    refreshToken = result.data.tokens.refreshToken;
    console.log('✅ User login successful');
  }
};

const testGetProfile = async () => {
  console.log('\n🔍 Testing get profile...');
  const result = await makeRequest('GET', '/users/profile', null, accessToken);
  if (result && result.success) {
    console.log('✅ Get profile successful');
    console.log(`   User: ${result.data.user.firstName} ${result.data.user.lastName}`);
  }
};

const testRefreshToken = async () => {
  console.log('\n🔍 Testing token refresh...');
  const result = await makeRequest('POST', '/auth/refresh', { refreshToken });
  if (result && result.success) {
    accessToken = result.data.tokens.accessToken;
    refreshToken = result.data.tokens.refreshToken;
    console.log('✅ Token refresh successful');
  }
};

const testLogout = async () => {
  console.log('\n🔍 Testing logout...');
  const result = await makeRequest('POST', '/auth/logout', { refreshToken }, accessToken);
  if (result && result.success) {
    console.log('✅ Logout successful');
  }
};

// Run all tests
const runTests = async () => {
  console.log('🚀 Starting API tests...\n');
  
  await testHealthCheck();
  await testRegister();
  await testLogin();
  await testGetProfile();
  await testRefreshToken();
  await testLogout();
  
  console.log('\n✨ All tests completed!');
};

// Run tests if this file is executed directly
if (require.main === module) {
  runTests().catch(console.error);
}

module.exports = { runTests }; 