import { cookies } from 'next/headers';
import bcrypt from 'bcryptjs';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import { verifySessionToken, SESSION_MAX_AGE } from '@/lib/jwt';

export const SESSION_COOKIE = 'campus_marketplace_2o_session';

export async function hashPassword(plain) {
  return bcrypt.hash(plain, 10);
}

export async function verifyPassword(plain, hashed) {
  return bcrypt.compare(plain, hashed || '');
}

export function publicUser(user) {
  if (!user) return null;
  const source = typeof user.toObject === 'function' ? user.toObject() : user;
  return {
    _id: source._id,
    name: source.name,
    email: source.email,
    createdAt: source.createdAt,
  };
}

export function setSessionCookie(response, token) {
  response.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: SESSION_MAX_AGE,
  });
  return response;
}

export function clearSessionCookie(response) {
  response.cookies.set(SESSION_COOKIE, '', {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 0,
  });
  return response;
}

// Returns the signed-in user document (without password hash), or null.
export async function getCurrentUser() {
  const token = cookies().get(SESSION_COOKIE)?.value;
  const payload = await verifySessionToken(token);
  if (!payload) return null;

  try {
    await dbConnect();
    return await User.findById(payload.sub).select('-passwordHash').lean();
  } catch {
    return null;
  }
}
