import { NextResponse } from 'next/server';
import { verifySessionToken } from '@/lib/jwt';

const SESSION_COOKIE = 'campus_marketplace_2o_session';

// Only page routes are redirected here. API routes do their own auth checks
// and return JSON 401/403 responses.
export async function middleware(request) {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const session = await verifySessionToken(token);

  if (!session) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('next', request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/sell/:path*', '/edit/:path*', '/my-listings/:path*', '/enquiries/:path*', '/dashboard/:path*'],
};
