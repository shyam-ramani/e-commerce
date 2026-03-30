import express from 'express';
import { registerUser,loginUser,adminLogin } from '../controllers/user.controller.js';
const userRouter = express.Router();

// Register User
userRouter.post('/signup', registerUser);

// Login User
userRouter.post('/login', loginUser);

// Admin Login
userRouter.post('/adminlogin', adminLogin);

export default userRouter;