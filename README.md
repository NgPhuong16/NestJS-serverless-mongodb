# NestJS Serverless MongoDB Base Project

A robust serverless base application built with NestJS, MongoDB, and AWS Lambda. This project provides a solid foundation with authentication, user management, and best practices for building scalable serverless applications.

## 🚀 Features

- **Serverless Architecture**: Optimized for AWS Lambda deployment with Serverless Framework
- **JWT Authentication**: Secure authentication with cookie-based token management
- **Role-Based Access Control**: Multi-level access control (Admin, Manager, Employee)
- **MongoDB Integration**: Scalable NoSQL database with Mongoose ODM
- **Docker Support**: Complete development environment with MongoDB and Mongo Express
- **API Documentation**: Auto-generated Swagger documentation
- **Security Features**: Helmet security middleware, validation pipes, and sanitization
- **Standardized Responses**: Consistent API response format across all endpoints
- **Development Tools**: ESLint, Prettier, Husky, and comprehensive testing setup

## 🛠️ Tech Stack

- **Framework**: NestJS (Node.js framework)
- **Runtime**: Node.js 22.x
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT with Passport strategies
- **Deployment**: AWS Lambda with Serverless Framework
- **Documentation**: Swagger/OpenAPI
- **Development**: TypeScript, ESLint, Prettier
- **Testing**: Jest
- **Package Manager**: Bun

## 📋 Prerequisites

- Node.js (v18+ recommended)
- Bun package manager
- Docker and Docker Compose
- AWS CLI (for deployment)
- MongoDB (or use provided Docker setup)

## 🚀 Quick Start

### 1. Clone and Install

```bash
git clone <repository-url>
cd Nestjs-serverless-mongodb
bun install
```

### 2. Environment Setup

Create a `.env` file in the root directory:

```env
# Database
MONGODB_URI=mongodb://root:root123@localhost:27017/base-project?authSource=admin

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=24h

# Application
PORT=3000
NODE_ENV=development

# AWS Configuration (for deployment)
AWS_REGION=ap-northeast-1
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
```

### 3. Start Development Environment

#### Option A: Using Docker (Recommended)

```bash
# Start MongoDB and Mongo Express
docker-compose up -d

# Start the application
bun run start:dev
```

#### Option B: Local MongoDB

```bash
# Make sure MongoDB is running locally
bun run start:dev
```

### 4. Access the Application

- **API**: http://localhost:3000
- **API Documentation**: http://localhost:3000/docs
- **Mongo Express** (if using Docker): http://localhost:8088
  - Username: `mongoexpressuser`
  - Password: `mongoexpresspass`

## 📊 Database Setup

The application uses MongoDB with the following collections:

### Users Collection

```javascript
{
  _id: ObjectId,
  email: String (unique),
  password: String (hashed),
  name: String,
  role: Enum ['employee', 'manager', 'admin'],
  department: String,
  position: String,
  isActive: Boolean (default: true),
  createdAt: Date,
  updatedAt: Date
}
```

## 🔐 Authentication

The system uses JWT-based authentication with the following flow:

1. **Login**: POST `/auth/login` with email/password
2. **Token Storage**: JWT token stored in httpOnly cookie
3. **Protected Routes**: Require valid JWT token in cookie
4. **Role-based Access**: Different endpoints require specific roles

### User Roles

- **Employee**: Basic user access
- **Manager**: Enhanced access for team management
- **Admin**: Full system access including user management

## 📚 API Endpoints

### Authentication

```http
POST /auth/login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "password123"
}
```

### User Management (Admin only)

```http
GET /users              # Get all users with pagination
POST /users             # Create new user
GET /users/:id          # Get user by ID
PUT /users/:id          # Update user
DELETE /users/:id       # Delete user
```

### Query Parameters for User List

- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)

## 🏗️ Project Structure

```
src/
├── app.controller.ts          # Root controller
├── app.module.ts             # Root module
├── app.ts                    # Application setup and middleware
├── lambda.ts                 # AWS Lambda handler
├── main.ts                   # Application entry point
├── collection-schemas/       # MongoDB schemas
│   └── user.schema.ts
├── common/                   # Shared utilities
│   ├── decorators/          # Custom decorators
│   ├── dto/                 # Data transfer objects
│   ├── filters/             # Exception filters
│   ├── guard/               # Authentication guards
│   ├── interceptors/        # Response interceptors
│   ├── passport/            # Passport strategies
│   ├── schemas/             # Response schemas
│   └── utils/               # Utility functions
├── modules/                  # Feature modules
│   ├── auth/                # Authentication module
│   ├── config/              # Configuration module
│   ├── database/            # Database module
│   └── users/               # User management module
├── repositories/             # Data access layer
│   ├── base.repository.ts
│   └── user.repository.ts
└── utils/                    # Application utilities
```

## 🔧 Development Commands

```bash
# Development
bun run start:dev         # Start with hot reload
bun run start:debug       # Start with debug mode

# Building
bun run build            # Build for production

# Testing
bun run test             # Run unit tests
bun run test:watch       # Run tests in watch mode
bun run test:cov         # Run tests with coverage
bun run test:e2e         # Run end-to-end tests

# Linting and Formatting
bun run lint             # Run ESLint
bun run lint:fix         # Fix ESLint issues
bun run format           # Format code with Prettier
bun run format:check     # Check code formatting

# Serverless
bun run start:sls        # Start serverless offline
bun run sls:package      # Package for deployment
```

## 🚀 Deployment

### AWS Lambda Deployment

1. **Configure AWS credentials**:

```bash
aws configure
```

2. **Deploy to development**:

```bash
serverless deploy --stage dev
```

3. **Deploy to production**:

```bash
serverless deploy --stage prod
```

### Infrastructure

The serverless configuration includes:

- **VPC Setup**: Private subnets with NAT Gateway
- **Security Groups**: Restricted Lambda access
- **S3 VPC Endpoint**: Optimized S3 access
- **Auto-scaling**: Built-in Lambda scaling

## 🔒 Security Features

- **Helmet**: Security headers middleware
- **Input Validation**: Class-validator with sanitization
- **Password Hashing**: Bcrypt with salt rounds
- **JWT Security**: HttpOnly cookies with SameSite protection
- **CORS**: Configurable cross-origin requests
- **Rate Limiting**: Built-in request throttling
- **SQL Injection Protection**: MongoDB native protection

## 📈 Performance Optimizations

- **Connection Pooling**: MongoDB connection reuse
- **Lean Queries**: Optimized database queries
- **Index Optimization**: Strategic database indexing
- **Lambda Cold Start**: Optimized for minimal cold starts
- **Bundle Size**: Efficient dependency packaging

## 🧪 Testing

The project includes comprehensive testing setup:

```bash
# Unit tests
bun run test

# E2E tests
bun run test:e2e

# Coverage report
bun run test:cov
```

Test files are located in:

- Unit tests: Alongside source files (\*.spec.ts)
- E2E tests: `/test` directory

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**:
   - Ensure MongoDB is running
   - Check connection string in `.env`
   - Verify network connectivity

2. **JWT Token Issues**:
   - Check JWT_SECRET in environment
   - Verify token expiration settings
   - Clear browser cookies

3. **AWS Deployment Errors**:
   - Verify AWS credentials
   - Check IAM permissions
   - Review CloudFormation logs

### Debug Mode

Enable debug logging:

```bash
bun run start:debug
```

## 📝 Environment Variables

| Variable         | Description               | Default        | Required |
| ---------------- | ------------------------- | -------------- | -------- |
| `MONGODB_URI`    | MongoDB connection string | -              | ✅       |
| `JWT_SECRET`     | JWT signing secret        | -              | ✅       |
| `JWT_EXPIRES_IN` | JWT expiration time       | 24h            | ❌       |
| `PORT`           | Application port          | 3000           | ❌       |
| `NODE_ENV`       | Environment mode          | development    | ❌       |
| `AWS_REGION`     | AWS deployment region     | ap-northeast-1 | ❌       |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Code Style

- Follow ESLint configuration
- Use Prettier for formatting
- Write meaningful commit messages
- Add tests for new features

## 📄 License

This project is licensed under the UNLICENSED License.

## 📞 Support

For support and questions:

- Create an issue in the repository
- Check existing documentation
- Review error logs for debugging

---

**Made with ❤️ using NestJS and serverless technologies**
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://coveralls.io/github/nestjs/nest?branch=master" target="_blank"><img src="https://coveralls.io/repos/github/nestjs/nest/badge.svg?branch=master#9" alt="Coverage" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
<a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
<a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
<a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>

</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ bun install
```

## Compile and run the project

```bash
# development

```
