export const dynamic = 'force-dynamic';

import { successResponse, errorResponse } from '@/utils/api-response';
import { getCurrentUser } from '@/lib/auth';

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return errorResponse('Not signed in', 401);
  return successResponse(user);
}
