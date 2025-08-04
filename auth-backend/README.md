# Authentication Backend System

A complete authentication system built with Node.js, Express, MongoDB, and Redis. Features JWT authentication, email verification, role-based access control, and token blacklisting.

## Features

- ✅ **4 Authentication Endpoints**: Register, Login, Refresh, Logout
- ✅ **Complete JWT Implementation**: Access and refresh tokens with blacklisting
- ✅ **Password Hashing**: Secure bcrypt implementation
- ✅ **Email Verification**: Complete workflow with resend functionality
- ✅ **Role-based Access Control**: Admin and user roles with proper authorization
- ✅ **Account Security**: Login attempt limiting, account locking
- ✅ **Token Blacklisting**: Redis-based token revocation
- ✅ **Rate Limiting**: Protection against brute force attacks
- ✅ **Input Validation**: Comprehensive request validation
- ✅ **Error Handling**: Proper error responses and logging

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Cache**: Redis (for token blacklisting)
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Email**: Nodemailer
- **Security**: Helmet, CORS, Rate Limiting

## Prerequisites

- Node.js (v14 or higher)
- MongoDB
- Redis (optional, for token blacklisting)

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd auth-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   # Server Configuration
   PORT=3000
   NODE_ENV=development

   # Database Configuration
   MONGODB_URI=mongodb://localhost:27017/auth-system
   REDIS_URL=redis://localhost:6379

   # JWT Configuration
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   JWT_REFRESH_SECRET=your-super-secret-refresh-key-change-this-in-production
   JWT_ACCESS_EXPIRES_IN=15m
   JWT_REFRESH_EXPIRES_IN=7d

   # Email Configuration (Gmail example)
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password
   EMAIL_FROM=noreply@yourapp.com

   # Application Configuration
   APP_URL=http://localhost:3000
   CLIENT_URL=http://localhost:3001

   # Rate Limiting
   RATE_LIMIT_WINDOW_MS=900000
   RATE_LIMIT_MAX_REQUESTS=100

   # Optional: Require email verification
   REQUIRE_EMAIL_VERIFICATION=false
   ```

4. **Start the server**
   ```bash
   # Development mode
   npm run dev

   # Production mode
   npm start
   ```

## API Endpoints

### Authentication Endpoints

#### 1. Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### 2. Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### 3. Refresh Token
```http
POST /api/auth/refresh
Content-Type: application/json

{
  "refreshToken": "your-refresh-token"
}
```

#### 4. Logout User
```http
POST /api/auth/logout
Authorization: Bearer your-access-token
Content-Type: application/json

{
  "refreshToken": "your-refresh-token"
}
```

#### 5. Verify Email
```http
GET /api/auth/verify-email?token=verification-token
```

#### 6. Resend Verification Email
```http
POST /api/auth/resend-verification
Content-Type: application/json

{
  "email": "john@example.com"
}
```

### User Management Endpoints

#### Get User Profile
```http
GET /api/users/profile
Authorization: Bearer your-access-token
```

#### Update User Profile
```http
PUT /api/users/profile
Authorization: Bearer your-access-token
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Smith",
  "email": "john.smith@example.com"
}
```

#### Change Password
```http
PUT /api/users/change-password
Authorization: Bearer your-access-token
Content-Type: application/json

{
  "currentPassword": "oldpassword",
  "newPassword": "newpassword123"
}
```

### Admin Endpoints (Admin Only)

#### Get All Users
```http
GET /api/users?page=1&limit=10&role=user&search=john
Authorization: Bearer your-admin-access-token
```

#### Get User by ID
```http
GET /api/users/:id
Authorization: Bearer your-admin-access-token
```

#### Update User
```http
PUT /api/users/:id
Authorization: Bearer your-admin-access-token
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "role": "admin",
  "isActive": true,
  "isEmailVerified": true
}
```

#### Delete User
```http
DELETE /api/users/:id
Authorization: Bearer your-admin-access-token
```

## Role-based Access Control

### User Roles
- **user**: Regular user with limited access
- **admin**: Administrator with full access

### Authorization Levels
- **Public**: No authentication required
- **Private**: Requires valid access token
- **Admin**: Requires admin role

## Security Features

### Password Security
- Passwords are hashed using bcrypt with salt rounds of 12
- Minimum password length of 8 characters
- Password validation and strength requirements

### Account Protection
- Login attempt limiting (5 attempts before lockout)
- Account locking for 2 hours after failed attempts
- Account deactivation capability

### Token Security
- Access tokens expire in 15 minutes
- Refresh tokens expire in 7 days
- Token blacklisting for secure logout
- Redis-based token revocation

### Rate Limiting
- 100 requests per 15 minutes per IP
- Protection against brute force attacks

## Email Verification Workflow

1. User registers with email and password
2. System generates verification token
3. Verification email sent to user
4. User clicks verification link
5. Email is marked as verified
6. Welcome email sent to user

## Error Handling

The API returns consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error (development only)"
}
```

## Development

### Project Structure
```
src/
├── config/
│   ├── database.js
│   └── redis.js
├── controllers/
│   ├── authController.js
│   └── userController.js
├── middleware/
│   └── auth.js
├── models/
│   └── User.js
├── routes/
│   ├── auth.js
│   └── user.js
└── utils/
    ├── email.js
    └── jwt.js
```

### Scripts
- `npm start`: Start production server
- `npm run dev`: Start development server with nodemon

## Testing

You can test the API using tools like:
- Postman
- Insomnia
- curl
- Thunder Client (VS Code extension)

## Production Deployment

1. Set `NODE_ENV=production`
2. Use strong JWT secrets
3. Configure proper email settings
4. Set up MongoDB and Redis in production
5. Use HTTPS in production
6. Configure proper CORS settings

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the ISC License. 