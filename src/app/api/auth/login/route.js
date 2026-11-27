import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import { successResponse, errorResponse } from '@/utils/api-response';
import { verifyPassword, publicUser, setSessionCookie } from '@/lib/auth';
import { signSessionToken } from '@/lib/jwt';

export async function POST(request) {
  try {
    await dbConnect();
    const body = await request.json();
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const password = typeof body.password === 'string' ? body.password : '';

    if (!email || !password) {
      return errorResponse('Email and password are required', 400);
    }

    const user = await User.findOne({ email }).select('+passwordHash');
    if (!user || !(await verifyPassword(password, user.passwordHash))) {
      return errorResponse('Invalid email or password', 401);
    }

    const token = await signSessionToken(user._id);
    const response = successResponse({ user: publicUser(user) });
    return setSessionCookie(response, token);
  } catch (error) {
    console.error('Error logging in:', error);
    return errorResponse(error.message || 'Failed to log in', 500);
  }
}
