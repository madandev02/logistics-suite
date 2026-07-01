import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import type { AuthUser } from '../middleware/auth.js';
import { query } from './db.js';

type UserRow = {
  id: string;
  full_name: string;
  email: string;
  password_hash: string;
  role_name: string;
  is_active: boolean;
};

export async function login(email: string, password: string) {
  const result = await query<UserRow>(
    `SELECT id, full_name, email, password_hash, role_name, is_active FROM users WHERE email = $1 LIMIT 1`,
    [email]
  );

  const user = result.rows[0];

  if (!user || !user.is_active) return null;

  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) return null;

  const payload: AuthUser = {
    id: user.id,
    email: user.email,
    fullName: user.full_name,
    role: user.role_name as AuthUser['role']
  };

  const token = jwt.sign(payload, env.JWT_SECRET, { expiresIn: env.JWT_EXPIRES_IN } as jwt.SignOptions);
  return { user: payload, token };
}

export async function getUserById(id: string) {
  const result = await query<UserRow>(`SELECT id, full_name, email, password_hash, role_name, is_active FROM users WHERE id = $1 LIMIT 1`, [id]);
  return result.rows[0] ?? null;
}

export async function createPasswordResetToken(userId: string) {
  const token = crypto.randomUUID().replaceAll('-', '');
  const tokenHash = await bcrypt.hash(token, 10);
  const ttlMinutes = env.RESET_TOKEN_TTL_MINUTES;

  await query(`INSERT INTO password_resets (user_id, token_hash, expires_at) VALUES ($1, $2, NOW() + ($3 || ' minutes')::interval)`, [userId, tokenHash, ttlMinutes]);
  return token;
}

export async function resetPassword(token: string, password: string) {
  const resetsResult = await query<{ id: string; user_id: string; token_hash: string }>(
    `SELECT id, user_id, token_hash FROM password_resets WHERE used_at IS NULL AND expires_at > NOW() ORDER BY created_at DESC LIMIT 10`
  );

  for (const reset of resetsResult.rows) {
    const matches = await bcrypt.compare(token, reset.token_hash);
    if (!matches) continue;

    const passwordHash = await bcrypt.hash(password, 10);
    await query(`UPDATE users SET password_hash = $1, updated_at = NOW() WHERE id = $2`, [passwordHash, reset.user_id]);
    await query(`UPDATE password_resets SET used_at = NOW() WHERE id = $1`, [reset.id]);
    return true;
  }

  return false;
}