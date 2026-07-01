import { Router } from 'express';
import { handleForgotPassword, handleLogin, handleLogout, handleMe, handleResetPassword } from '../controllers/authController.js';
import { requireAuth } from '../middleware/auth.js';

export const authRouter = Router();

authRouter.post('/login', handleLogin);
authRouter.post('/logout', handleLogout);
authRouter.post('/forgot-password', handleForgotPassword);
authRouter.post('/reset-password', handleResetPassword);
authRouter.get('/me', requireAuth, handleMe);