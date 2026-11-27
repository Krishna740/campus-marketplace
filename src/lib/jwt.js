import { SignJWT, jwtVerify } from 'jose';

// Shared by Node route handlers and Edge middleware, so this file must not
// import mongoose or next/headers.
const secretKey = new TextEncoder().encode(
  process.env.AUTH_SECRET || 'dev-only-insecure-secret-change-me-before-deploying'
);

export const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

export async function signSessionToken(userId) {
  return new SignJWT({ sub: String(userId) })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE}s`)
    .sign(secretKey);
}

export async function verifySessionToken(token) {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secretKey, { algorithms: ['HS256'] });
    return payload && payload.sub ? payload : null;
  } catch {
    return null;
  }
}
