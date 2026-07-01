import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import type { RoleName } from '../config/permissions.js';
import { sendError } from '../utils/apiResponse.js';

export type AuthUser = {
  id: string;
  email: string;
  fullName: string;
  role: RoleName;
};

export type AuthenticatedRequest = Request & { user?: AuthUser };

export function requireAuth(request: AuthenticatedRequest, response: Response, next: NextFunction) {
  const authorizationHeader = request.headers.authorization;

  if (!authorizationHeader?.startsWith('Bearer ')) {
    return sendError(response, 401, 'Authentication required');
  }

  const token = authorizationHeader.slice(7);

  try {
    const decoded = jwt.verify(token, env.JWT_SECRET) as AuthUser;
    request.user = decoded;
    return next();
  } catch {
    return sendError(response, 401, 'Invalid or expired token');
  }
}

export function requireRole(roles: RoleName[]) {
  return (request: AuthenticatedRequest, response: Response, next: NextFunction) => {
    if (!request.user) {
      return sendError(response, 401, 'Authentication required');
    }

    if (!roles.includes(request.user.role)) {
      return sendError(response, 403, 'You do not have permission to access this resource');
    }

    return next();
  };
}