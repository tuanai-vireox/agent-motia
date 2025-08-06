# Motia Backend

A modern, scalable backend API built with Node.js, TypeScript, Express, and MongoDB.

## Features

- 🔐 **Authentication & Authorization** - JWT-based authentication with role-based access control
- 🛡️ **Security** - Helmet, CORS, rate limiting, and input validation
- 📝 **Logging** - Structured logging with Winston
- 🧪 **Testing** - Jest testing framework with TypeScript support
- 🔧 **Code Quality** - ESLint, Prettier, and TypeScript for code quality
- 📊 **Database** - MongoDB with Mongoose ODM
- 🚀 **Performance** - Compression, caching, and optimized queries
- 📈 **Monitoring** - Health checks and error tracking

## Tech Stack

- **Runtime**: Node.js 18+
- **Language**: TypeScript
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Joi
- **Logging**: Winston
- **Testing**: Jest
- **Code Quality**: ESLint, Prettier

## Prerequisites

- Node.js 18 or higher
- MongoDB (local or cloud instance)
- npm or yarn package manager

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd motia-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp env.example .env
   ```
   
   Edit `.env` file with your configuration:
   ```env
   NODE_ENV=development
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/motia
   JWT_SECRET=your-super-secret-jwt-key-here
   JWT_EXPIRES_IN=7d
   ```

4. **Start MongoDB** (if using local instance)
   ```bash
   # macOS with Homebrew
   brew services start mongodb-community
   
   # Or start manually
   mongod
   ```

## Development

### Start Development Server
```bash
npm run dev
```

The server will start on `http://localhost:3000` with hot reload enabled.

### Build for Production
```bash
npm run build
npm start
```

### Code Quality

**Linting**
```bash
npm run lint
npm run lint:fix
```

**Formatting**
```bash
npm run format
```

**Type Checking**
```bash
npm run type-check
```

### Testing

**Run Tests**
```bash
npm test
```

**Run Tests in Watch Mode**
```bash
npm run test:watch
```

## API Documentation

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Current User
```http
GET /api/auth/me
Authorization: Bearer <token>
```

#### Refresh Token
```http
POST /api/auth/refresh
Content-Type: application/json

{
  "refreshToken": "<refresh-token>"
}
```

#### Logout
```http
POST /api/auth/logout
Authorization: Bearer <token>
```

### User Management Endpoints

#### Get All Users (Admin Only)
```http
GET /api/users?page=1&limit=10
Authorization: Bearer <token>
```

#### Get User by ID (Admin Only)
```http
GET /api/users/:id
Authorization: Bearer <token>
```

#### Create User (Admin Only)
```http
POST /api/users
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "password123",
  "role": "user"
}
```

#### Update User (Admin Only)
```http
PUT /api/users/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Updated Name",
  "role": "admin"
}
```

#### Delete User (Admin Only)
```http
DELETE /api/users/:id
Authorization: Bearer <token>
```

#### Update Profile (Authenticated Users)
```http
PUT /api/users/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Updated Name",
  "email": "updated@example.com"
}
```

### Health Check Endpoints

#### API Health
```http
GET /api/health
```

#### Database Health
```http
GET /api/health/db
```

## Project Structure

```
src/
├── config/          # Configuration files
│   └── database.ts  # Database connection
├── controllers/     # Route controllers
│   ├── authController.ts
│   └── userController.ts
├── middleware/      # Custom middleware
│   ├── auth.ts      # Authentication middleware
│   ├── errorHandler.ts
│   └── notFound.ts
├── models/          # Database models
│   └── User.ts
├── routes/          # API routes
│   ├── auth.ts
│   ├── health.ts
│   └── users.ts
├── utils/           # Utility functions
│   ├── jwt.ts
│   └── logger.ts
├── __tests__/       # Test files
│   └── setup.ts
└── index.ts         # Application entry point
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment mode | `development` |
| `PORT` | Server port | `3000` |
| `MONGODB_URI` | MongoDB connection string | - |
| `MONGODB_URI_TEST` | Test database connection string | - |
| `JWT_SECRET` | JWT signing secret | - |
| `JWT_EXPIRES_IN` | JWT expiration time | `7d` |
| `JWT_REFRESH_SECRET` | JWT refresh secret | - |
| `JWT_REFRESH_EXPIRES_IN` | JWT refresh expiration | `30d` |
| `RATE_LIMIT_WINDOW_MS` | Rate limit window | `900000` |
| `RATE_LIMIT_MAX_REQUESTS` | Rate limit max requests | `100` |
| `LOG_LEVEL` | Logging level | `info` |
| `CORS_ORIGIN` | CORS allowed origin | `http://localhost:3000` |

## Error Handling

The API uses a centralized error handling mechanism with custom error classes. All errors are logged and returned in a consistent format:

```json
{
  "success": false,
  "error": {
    "message": "Error description",
    "stack": "Error stack trace (development only)"
  },
  "timestamp": "2023-01-01T00:00:00.000Z",
  "path": "/api/endpoint"
}
```

## Security Features

- **Helmet**: Security headers
- **CORS**: Cross-origin resource sharing
- **Rate Limiting**: Request throttling
- **Input Validation**: Request data validation
- **Password Hashing**: bcrypt for password security
- **JWT**: Secure token-based authentication
- **Role-based Access Control**: User authorization

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support, email support@motia.com or create an issue in the repository. 