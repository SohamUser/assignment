# Zorvyn Assignment Backend API

Node.js + Express backend with MongoDB, Mongoose, JWT authentication, role-based authorization, records management, dashboard aggregation APIs, and admin user management.

## Overview

This project was built for the Zorvyn Finance Data Processing and Access Control Backend assignment. The implementation focuses on correctness, maintainability, clear separation of concerns, and backend-enforced role behavior.

## Stack

- Node.js
- Express
- MongoDB + Mongoose
- JWT authentication
- bcrypt password hashing

## Project Structure

```text
config/
controllers/
middleware/
models/
routes/
services/
utils/
scripts/
app.js
server.js
```

## Run Locally

```bash
npm install
npm run dev
```

## Environment Variables

Create a `.env` file with:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/zorvyn-assignment
JWT_SECRET=your-jwt-secret
ADMIN_NAME=Admin User
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=secret123
```

## Bootstrap Admin

Public registration always creates a `viewer` user. To create the initial admin account safely, run:

```bash
npm run seed:admin
```

This script creates or updates the admin user using `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` from `.env`.

## Base URL

```text
http://localhost:5000/api
```

## Roles

- `viewer`: can read dashboard summary and records
- `analyst`: can read records and dashboard insights
- `admin`: full access to records and user management

## JWT Usage

Login or register returns a token.
Send it in the `Authorization` header:

```http
Authorization: Bearer <your-jwt-token>
```

Example:

```bash
curl -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." http://localhost:5000/api/records
```

## Standard Error Responses

### 400 Bad Request

```json
{
  "success": false,
  "message": "Amount must be a valid number"
}
```

### 401 Unauthorized

```json
{
  "success": false,
  "message": "Unauthorized: invalid token"
}
```

### 403 Forbidden

```json
{
  "success": false,
  "message": "Forbidden: insufficient role"
}
```

### 404 Not Found

```json
{
  "success": false,
  "message": "Record not found"
}
```

## Endpoints

### Health

#### `GET /health`

Role: Public

Response:

```json
{
  "success": true,
  "message": "Health check successful",
  "data": {
    "message": "Service is healthy",
    "timestamp": "2026-04-02T12:00:00.000Z"
  }
}
```

### Auth

#### `POST /auth/register`

Role: Public

Notes:
- Public registration creates users with `role: viewer`
- Public registration creates users with `status: active`

Request:

```json
{
  "name": "Soham Kulkarni",
  "email": "soham@example.com",
  "password": "secret123"
}
```

Response:

```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "token": "jwt-token-here",
    "user": {
      "id": "67ecf1d8b8f1c2a001234567",
      "name": "Soham Kulkarni",
      "email": "soham@example.com",
      "role": "viewer",
      "status": "active",
      "createdAt": "2026-04-02T12:00:00.000Z"
    }
  }
}
```

#### `POST /auth/login`

Role: Public

Notes:
- Inactive users cannot log in

Request:

```json
{
  "email": "soham@example.com",
  "password": "secret123"
}
```

Response:

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "jwt-token-here",
    "user": {
      "id": "67ecf1d8b8f1c2a001234567",
      "name": "Soham Kulkarni",
      "email": "soham@example.com",
      "role": "viewer",
      "status": "active",
      "createdAt": "2026-04-02T12:00:00.000Z"
    }
  }
}
```

### Records

#### `POST /records`

Role: `admin`

Notes:
- `userId` must belong to an existing user

Request:

```json
{
  "userId": "67ecf1d8b8f1c2a001234567",
  "amount": 2500,
  "type": "income",
  "category": "Salary",
  "date": "2026-04-01T00:00:00.000Z",
  "note": "Monthly salary"
}
```

Response:

```json
{
  "success": true,
  "message": "Record created successfully",
  "data": {
    "_id": "67ecf2bdb8f1c2a001234568",
    "userId": "67ecf1d8b8f1c2a001234567",
    "amount": 2500,
    "type": "income",
    "category": "Salary",
    "date": "2026-04-01T00:00:00.000Z",
    "note": "Monthly salary",
    "isDeleted": false,
    "createdAt": "2026-04-02T12:05:00.000Z"
  }
}
```

#### `GET /records`

Role: `viewer`, `analyst`, `admin`

Query params:

- `startDate`
- `endDate`
- `category`
- `type`
- `keyword` for note search
- `page`
- `limit`
- `sortBy` = `date` or `amount`
- `sortOrder` = `asc` or `desc`

Example request:

```http
GET /records?type=expense&category=Food&keyword=lunch&page=1&limit=10&sortBy=amount&sortOrder=desc
```

Response:

```json
{
  "success": true,
  "message": "Records fetched successfully",
  "data": {
    "records": [
      {
        "_id": "67ecf2bdb8f1c2a001234568",
        "userId": {
          "_id": "67ecf1d8b8f1c2a001234567",
          "name": "Admin User",
          "email": "admin@example.com",
          "role": "admin"
        },
        "amount": 320,
        "type": "expense",
        "category": "Food",
        "date": "2026-04-01T00:00:00.000Z",
        "note": "Team lunch",
        "isDeleted": false,
        "createdAt": "2026-04-02T12:05:00.000Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "totalRecords": 1,
      "totalPages": 1
    }
  }
}
```

#### `PUT /records/:id`

Role: `admin`

Notes:
- Supports partial updates
- If `userId` is updated, it must reference an existing user

Request:

```json
{
  "amount": 2800,
  "note": "Updated monthly salary"
}
```

Response:

```json
{
  "success": true,
  "message": "Record updated successfully",
  "data": {
    "_id": "67ecf2bdb8f1c2a001234568",
    "amount": 2800,
    "type": "income",
    "category": "Salary",
    "date": "2026-04-01T00:00:00.000Z",
    "note": "Updated monthly salary",
    "isDeleted": false
  }
}
```

#### `DELETE /records/:id`

Role: `admin`

Soft delete endpoint.

Response:

```json
{
  "success": true,
  "message": "Record deleted successfully",
  "data": {
    "_id": "67ecf2bdb8f1c2a001234568",
    "isDeleted": true
  }
}
```

### Dashboard

#### `GET /dashboard/summary`

Role: `viewer`, `analyst`, `admin`

Response:

```json
{
  "success": true,
  "message": "Dashboard summary fetched successfully",
  "data": {
    "totalIncome": 12000,
    "totalExpense": 4200,
    "netBalance": 7800
  }
}
```

#### `GET /dashboard/category`

Role: `analyst`, `admin`

Response:

```json
{
  "success": true,
  "message": "Dashboard category breakdown fetched successfully",
  "data": [
    {
      "category": "Food",
      "total": 1200
    },
    {
      "category": "Salary",
      "total": 10000
    }
  ]
}
```

#### `GET /dashboard/trends`

Role: `analyst`, `admin`

Response:

```json
{
  "success": true,
  "message": "Dashboard trends fetched successfully",
  "data": [
    {
      "year": 2026,
      "month": 1,
      "income": 5000,
      "expense": 1500
    },
    {
      "year": 2026,
      "month": 2,
      "income": 7000,
      "expense": 2700
    }
  ]
}
```

### Users

#### `GET /users`

Role: `admin`

Response:

```json
{
  "success": true,
  "message": "Users fetched successfully",
  "data": [
    {
      "name": "Admin User",
      "email": "admin@example.com",
      "role": "admin",
      "status": "active",
      "createdAt": "2026-04-02T12:00:00.000Z"
    }
  ]
}
```

#### `PATCH /users/:id/role`

Role: `admin`

Request:

```json
{
  "role": "analyst"
}
```

Response:

```json
{
  "success": true,
  "message": "User role updated successfully",
  "data": {
    "name": "Admin User",
    "email": "admin@example.com",
    "role": "analyst",
    "status": "active",
    "createdAt": "2026-04-02T12:00:00.000Z"
  }
}
```

#### `PATCH /users/:id/status`

Role: `admin`

Request:

```json
{
  "status": "inactive"
}
```

Response:

```json
{
  "success": true,
  "message": "User status updated successfully",
  "data": {
    "name": "Admin User",
    "email": "admin@example.com",
    "role": "analyst",
    "status": "inactive",
    "createdAt": "2026-04-02T12:00:00.000Z"
  }
}
```

## Assumptions

- Public sign-up is allowed for regular users only.
- Administrative privileges should not be granted directly from public request payloads.
- Soft-deleted financial records should not appear in list or dashboard APIs.
- Dashboard analytics are computed from active, non-deleted financial records.
- User deactivation should immediately block future authenticated access.

## Tradeoffs

- JWT authentication is stateless for simplicity, so token revocation is not implemented.
- Search is implemented with case-insensitive regex on the `note` field for lightweight text search.
- MongoDB aggregation is used for dashboard APIs instead of precomputed summary tables.
- A seed script is used for bootstrapping the first admin account rather than exposing a public admin-registration flow.

## Notes

- All protected routes require a valid JWT.
- Passwords are hashed with `bcrypt` before being stored.
- Records use soft delete via `isDeleted: true`.
- `GET /records` supports filtering, pagination, note search, and sorting.
- Dashboard APIs use MongoDB aggregation.
- Inactive users are blocked from login and protected endpoints.
