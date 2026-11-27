import { successResponse } from '@/utils/api-response';
import { clearSessionCookie } from '@/lib/auth';

export async function POST() {
  return clearSessionCookie(successResponse({ message: 'Signed out successfully' }));
}
