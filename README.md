# Fullstack Product Manager

A simple fullstack web application built with React + TypeScript (frontend) and Node.js + Express (backend) using PostgreSQL database.

## Features

- User Registration & Login
- Add Product (name, description)
- Product Pagination
- Product Detail View
- Edit Product
- Delete Product

## Architecture

- **Frontend**: React + TypeScript (Vite)
- **Backend**: Express + TypeScript (Domain Driven Design, no ORM)
- **Database**: PostgreSQL
- **Shared Models**: TypeScript interfaces shared between frontend and backend

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Database Setup

Create PostgreSQL database and run schema:

```bash
psql -U postgres
CREATE DATABASE fullstack_db;
\c fullstack_db
\i db/schema.sql
```

### 3. Environment Variables

Copy `.env.example` to `.env` and update with your database credentials:

```bash
cp .env.example .env
```

Update the values in `.env`:
- DB_HOST=localhost
- DB_PORT=5432
- DB_NAME=fullstack_db
- DB_USER=postgres
- DB_PASSWORD=your_password
- PORT=3000

### 4. Run Development

```bash
npm run dev
```

This will start:
- Backend server on http://localhost:3000
- Frontend dev server on http://localhost:5173


## Project Structure

```
├── src/
│   ├── backend/
│   │   ├── api/
│   │   │   ├── controllers/
│   │   │   ├── middleware/
│   │   │   └── routes/
│   │   ├── domain/
│   │   │   ├── repositories/
│   │   │   └── services/
│   │   ├── infrastructure/
│   │   └── server.ts
│   ├── frontend/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── App.tsx
│   └── shared/
│       └── models.ts
├── db/
│   └── schema.sql
└── package.json
```

## API Endpoints

### Auth
- POST /api/auth/register - Register new user
- POST /api/auth/login - Login user
- POST /api/auth/logout - Logout user

### Products (Protected)
- GET /api/products - Get paginated products
- GET /api/products/:id - Get product by ID
- POST /api/products - Create new product
- PUT /api/products/:id - Update product
- DELETE /api/products/:id - Delete product
