import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import { successResponse, errorResponse } from '@/utils/api-response';
import { hashPassword, publicUser, setSessionCookie } from '@/lib/auth';
import { signSessionToken } from '@/lib/jwt';
import { isValidEmail } from '@/utils/validation';

export async function POST(request) {
  try {
    await dbConnect();
    const body = await request.json();
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const password = typeof body.password === 'string' ? body.password : '';

    const errors = [];
    if (!name) errors.push('Name is required');
    if (!isValidEmail(email)) errors.push('Valid email is required');
    if (password.length < 8) errors.push('Password must be at least 8 characters long');
    if (errors.length) return errorResponse('Validation failed', 400, errors);

    const existing = await User.findOne({ email });
    if (existing) return errorResponse('An account with this email already exists', 409);

    const user = await User.create({
      name,
      email,
      passwordHash: await hashPassword(password),
    });

    const token = await signSessionToken(user._id);
    const response = successResponse({ user: publicUser(user) }, { status: 201 });
    return setSessionCookie(response, token);
  } catch (error) {
    console.error('Error registering user:', error);
    return errorResponse(error.message || 'Failed to create account', 500);
  }
}
