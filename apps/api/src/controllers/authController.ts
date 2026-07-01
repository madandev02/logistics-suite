import type { Request, Response } from 'express';
import { z } from 'zod';
import { env } from '../config/env.js';
import { sendSuccess, sendError } from '../utils/apiResponse.js';
import { createPasswordResetToken, getUserById, login, resetPassword } from '../services/authService.js';

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

const forgotPasswordSchema = z.object({ email: z.string().email() });

const resetPasswordSchema = z.object({ token: z.string().min(8), password: z.string().min(8) });

export async function handleLogin(request: Request, response: Response) {
  const { email, password } = loginSchema.parse(request.body);
  const authResult = await login(email, password);

  if (!authResult) return sendError(response, 401, 'Invalid email or password');

  return sendSuccess(response, 200, 'Authenticated successfully', authResult);
}

export async function handleLogout(request: Request, response: Response) {
  void request;
  return sendSuccess(response, 200, 'Logged out successfully');
}

export async function handleForgotPassword(request: Request, response: Response) {
  const { email } = forgotPasswordSchema.parse(request.body);
  const userResult = await getUserById(await resolveUserIdByEmail(email));

  if (!userResult) return sendSuccess(response, 200, 'If the email exists, a reset link will be generated');

  const token = await createPasswordResetToken(userResult.id);
  const payload = env.NODE_ENV === 'production' ? undefined : { resetToken: token };

  return sendSuccess(response, 200, 'If the email exists, a reset link will be generated', payload);
}

export async function handleResetPassword(request: Request, response: Response) {
  const { token, password } = resetPasswordSchema.parse(request.body);
  const success = await resetPassword(token, password);

  if (!success) return sendError(response, 400, 'Reset token is invalid or expired');

  return sendSuccess(response, 200, 'Password updated successfully');
}

export async function handleMe(request: Request, response: Response) {
  const user = (request as Request & { user?: unknown }).user;
  return sendSuccess(response, 200, 'Current user fetched successfully', { user });
}

async function resolveUserIdByEmail(email: string) {
  const result = await (await import('../services/db.js')).query<{ id: string }>(`SELECT id FROM users WHERE email = $1 LIMIT 1`, [email]);
  return result.rows[0]?.id ?? '';
}