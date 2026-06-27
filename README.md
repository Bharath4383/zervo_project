# Backend Task

## Submitted By

**Bharath M**

---

# Project Overview

This project is developed using **Node.js**, **Express.js**, **MySQL**, **Sequelize**, **JWT Authentication**, **Redis**, **Multer**, and **Sharp**.

The application includes:

- User Registration
- User Login
- JWT Authentication
- Author CRUD Operations
- Book CRUD Operations
- MySQL One-to-Many Relationship
- Redis Rate Limiter
- Image Upload and Processing

---

# Technologies Used

- Node.js
- Express.js
- MySQL
- Sequelize ORM
- JWT
- bcrypt
- Redis
- Multer
- Sharp

---

# Project Structure

```
backend-task/
│
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── uploads/
├── utils/
├── app.js
├── server.js
├── package.json
└── README.md
```

---

# Installation

Clone the project

```bash
git clone <repository-url>
```

Move to project folder

```bash
cd backend-task
```

Install dependencies

```bash
npm install
```

Create a `.env` file using `.env.example`

Run the server

```bash
npm run dev
```

---

# Environment Variables

```
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=library_db

JWT_SECRET=your_secret

REDIS_HOST=127.0.0.1
REDIS_PORT=6379
```

---

# API Endpoints

## Authentication

| Method | Endpoint |
|---------|----------|
| POST | /api/auth/register |
| POST | /api/auth/login |

---

## Authors

| Method | Endpoint |
|---------|----------|
| GET | /api/authors |
| GET | /api/authors/:id |
| POST | /api/authors |
| PUT | /api/authors/:id |
| DELETE | /api/authors/:id |

---

## Books

| Method | Endpoint |
|---------|----------|
| GET | /api/books |
| GET | /api/books/:id |
| POST | /api/books |
| PUT | /api/books/:id |
| DELETE | /api/books/:id |

---

## Upload

| Method | Endpoint |
|---------|----------|
| POST | /api/upload |

---

# Authentication

Protected APIs require JWT Token.

Example

```
Authorization: Bearer <your_token>
```

---

# Features

- JWT Authentication
- Password Hashing
- Author CRUD
- Book CRUD
- MySQL Integration
- Redis Rate Limiter
- Image Upload
- Image Validation
- Image Compression

---

# Developed By

**Bharath M**