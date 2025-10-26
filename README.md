# Mave v2 Auth - Central Authentication & RBAC Service

[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue.svg)](https://www.typescriptlang.org/)
[![NestJS](https://img.shields.io/badge/NestJS-10.0-red.svg)](https://nestjs.com/)
[![GraphQL](https://img.shields.io/badge/GraphQL-16.0-e10098.svg)](https://graphql.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791.svg)](https://www.postgresql.org/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Overview

**Mave v2 Auth** is the central authentication and RBAC (Role-Based Access Control) service for the Mave ecosystem. It provides secure authentication, user management, organization management, role and permission management, and JWT token validation for all microservices.

## Features

### Authentication
- ✅ **JWT Authentication** - Secure token-based authentication
- ✅ **Refresh Tokens** - Long-lived refresh token support
- ✅ **Password Hashing** - Argon2 password hashing
- ✅ **Two-Factor Authentication (2FA)** - TOTP and backup codes
- ✅ **Account Locking** - Protection against brute force attacks
- ✅ **Password Reset** - Secure password reset flow

### User Management
- ✅ **User CRUD Operations** - Create, read, update, delete users
- ✅ **Email Verification** - Email verification workflow
- ✅ **Profile Management** - User profile updates
- ✅ **Activity Tracking** - Last login and activity tracking
- ✅ **Status Management** - Active/inactive user states

### Organization Management
- ✅ **Multi-Tenant Support** - Complete organization isolation
- ✅ **Subdomain Routing** - Custom subdomains per organization
- ✅ **Organization Settings** - Configurable organization settings
- ✅ **Branding** - Custom branding per organization
- ✅ **Usage Tracking** - Monitor organization usage

### RBAC (Role-Based Access Control)
- ✅ **Roles** - Flexible role system with inheritance
- ✅ **Permissions** - Granular permission management
- ✅ **Role Assignment** - Assign roles to users
- ✅ **Permission Checking** - Validate user permissions
- ✅ **System Roles** - Pre-configured system roles

### Invitations
- ✅ **Email Invitations** - Send invitations via email
- ✅ **Invitation Links** - Shareable invitation links
- ✅ **Invitation Management** - Accept, resend, revoke invitations
- ✅ **Expiration** - Automatic invitation expiration
- ✅ **Role Assignment** - Assign roles during invitation

## Architecture

### Microservices Integration

Mave v2 Auth acts as the central authentication hub for all microservices:

```
┌─────────────────────────────────────────────────┐
│              Mave v2 Ecosystem                   │
└────────────────┬────────────────────────────────┘
                 │
        ┌─────────┴─────────┐
        ▼                   ▼
┌───────────────┐   ┌──────────────────┐
│  mave-2-auth  │   │  mave-2-engine   │
│  (Core Auth)  │──▶│  (Content Mgmt)  │
└───────────────┘   └──────────────────┘
        │                   │
        │                   │
        ▼                   ▼
┌──────────────────┐  ┌──────────────────┐
│  mave-2-dam-     │  │  mave-2-creator  │
│  engine          │  │  -studio-engine │
│  (Media)         │  │  (PageBuilder)   │
└──────────────────┘  └──────────────────┘
```

### Core Services

- **Auth Module**: Login, logout, registration, password reset
- **Users Module**: User CRUD and management
- **Organizations Module**: Organization management
- **Roles Module**: Role definitions and assignment
- **Permissions Module**: Permission management
- **Invitations Module**: Invitation system

## Tech Stack

- **Framework**: NestJS 10+
- **Language**: TypeScript 5.0+
- **Database**: PostgreSQL 16+
- **ORM**: Prisma
- **Auth**: JWT, Argon2, Passport.js
- **API**: GraphQL + REST
- **Validation**: class-validator, class-transformer
- **Email**: Nodemailer with Handlebars templates

## Installation

### Prerequisites

- Node.js 18+
- PostgreSQL 16+
- pnpm (recommended)

### Setup

```bash
# Install dependencies
pnpm install

# Configure environment
cp .env.example .env
# Edit .env with your configuration

# Run database migrations
pnpm prisma migrate dev

# Generate Prisma client
pnpm prisma generate

# Seed database (optional)
pnpm prisma seed

# Start development server
pnpm start:dev
```

## Environment Variables

```env
# Server Configuration
PORT=7845
NODE_ENV=development
SERVICE_NAME=mave-2-auth

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/mave_auth_db

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-min-32-chars
JWT_EXPIRES_IN=7d
JWT_REFRESH_SECRET=your-super-secret-refresh-key-min-32-chars
JWT_REFRESH_EXPIRES_IN=30d

# Rate Limiting
THROTTLE_TTL=60
THROTTLE_LIMIT=100

# Email Configuration (optional)
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USER=your-email@gmail.com
MAIL_PASS=your-app-password
MAIL_FROM=noreply@mave.io

# Mailer Service Toggle
ENABLE_MAILING_SERVICE=true

# GraphQL Playground
ENABLE_GRAPHQL_PLAYGROUND=true

# Application Configuration
APP_URL=http://localhost:7845
CLIENT_URL=http://localhost:3000
```

## API Endpoints

### GraphQL API

The service exposes a GraphQL API at `/graphql`:

#### Authentication
- `mutation register` - Register new user
- `mutation login` - Login with credentials
- `mutation refreshToken` - Refresh access token
- `mutation logout` - Logout user
- `mutation requestPasswordReset` - Request password reset
- `mutation resetPassword` - Reset password

#### Users
- `query currentUser` - Get current user
- `query users` - List users
- `query user` - Get user by ID
- `mutation updateUser` - Update user
- `mutation deleteUser` - Delete user

#### Organizations
- `query currentOrganization` - Get current organization
- `query organizations` - List organizations
- `query organization` - Get organization by ID
- `mutation createOrganization` - Create organization
- `mutation updateOrganization` - Update organization

#### Roles & Permissions
- `query roles` - List roles
- `query permissions` - List permissions
- `mutation createRole` - Create role
- `mutation updateRole` - Update role
- `mutation assignRole` - Assign role to user

#### Invitations
- `query invitations` - List invitations
- `mutation createInvitation` - Create invitation
- `mutation acceptInvitation` - Accept invitation
- `mutation resendInvitation` - Resend invitation

### REST API

#### Health Check
```http
GET /health
```

Response:
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

#### Token Validation (for microservices)
```http
POST /api/v1/auth/validate-token
Authorization: Bearer <jwt-token>
```

Response:
```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "username": "username",
    "firstName": "John",
    "lastName": "Doe",
    "roles": ["admin", "editor"],
    "permissions": ["content.create", "content.edit"]
  },
  "organization": {
    "id": "uuid",
    "name": "Organization Name",
    "slug": "org-slug"
  }
}
```

## Authentication Flow

### For Frontend Applications

1. User logs in via `mutation login`
2. Service returns JWT access token and refresh token
3. Frontend stores tokens (localStorage or httpOnly cookies)
4. Frontend includes access token in all API requests
5. When access token expires, use refresh token to get new tokens

### For Microservices

1. Microservice receives request with JWT token
2. Microservice calls `POST /api/v1/auth/validate-token` with token
3. Auth service validates token and returns user/org/permissions
4. Microservice uses returned data to check permissions and process request

### Token Structure

**Access Token** (short-lived, ~7 days):
```json
{
  "sub": "user-id",
  "type": "access",
  "email": "user@example.com",
  "organizationId": "org-id",
  "roles": ["role1", "role2"],
  "permissions": ["perm1", "perm2"]
}
```

**Refresh Token** (long-lived, ~30 days):
```json
{
  "sub": "user-id",
  "type": "refresh"
}
```

## Security Features

### Password Security
- Argon2 hashing algorithm
- Automatic salt generation
- Password strength validation

### Token Security
- HTTP-only cookies for refresh tokens (recommended)
- Short-lived access tokens
- Token rotation on refresh
- Blacklist support (can be added)

### Account Protection
- Account locking after failed attempts
- Rate limiting on authentication
- 2FA support
- Email verification

### API Security
- GraphQL query complexity limiting
- Rate limiting per IP
- CORS configuration
- Input validation

## Database Schema

The auth service manages the following models:

- **Organization**: Organizations/tenants
- **User**: Users across organizations
- **Role**: Role definitions
- **Permission**: Permission definitions
- **UserRole**: User-role assignments
- **Invitation**: User invitations

## Development

```bash
# Start development server
pnpm start:dev

# Build for production
pnpm build

# Run tests
pnpm test

# Run e2e tests
pnpm test:e2e

# Prisma Studio
pnpm prisma studio

# Generate Prisma client
pnpm prisma generate
```

## Deployment

### Production Checklist

- [ ] Set strong JWT secrets
- [ ] Configure PostgreSQL with proper indexes
- [ ] Set up SSL/TLS
- [ ] Configure rate limiting
- [ ] Set up monitoring and logging
- [ ] Configure email service
- [ ] Set up backup strategy
- [ ] Configure CORS for production domains
- [ ] Enable HTTPS
- [ ] Set up health check monitoring

### Docker Deployment

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 7845

CMD ["node", "dist/main.js"]
```

## License

MIT License - see LICENSE file

## Author

**Atiq Israk** - [@atiqisrak](https://github.com/atiqisrak)

## Support

For issues and questions:
- GitHub Issues: [Create an issue](https://github.com/atiqisrak/mave-2-auth/issues)
- Email: support@mave.io

