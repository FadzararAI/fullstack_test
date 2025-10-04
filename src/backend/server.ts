import dotenv from 'dotenv';
import path from 'path';

// Load .env file FIRST before any other imports
dotenv.config({ path: path.join(__dirname, '../../.env') });

import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import { UserRepository } from './domain/repositories/UserRepository';
import { ProductRepository } from './domain/repositories/ProductRepository';
import { AuthService } from './domain/services/AuthService';
import { ProductService } from './domain/services/ProductService';
import { AuthController } from './api/controllers/AuthController';
import { ProductController } from './api/controllers/ProductController';
import { createAuthRoutes } from './api/routes/authRoutes';
import { createProductRoutes } from './api/routes/productRoutes';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(cookieParser());

// Dependency injection
const userRepository = new UserRepository();
const productRepository = new ProductRepository();
const authService = new AuthService(userRepository);
const productService = new ProductService(productRepository);
const authController = new AuthController(authService);
const productController = new ProductController(productService);

// API Routes
app.use('/api/auth', createAuthRoutes(authController));
app.use('/api/products', createProductRoutes(productController));

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
