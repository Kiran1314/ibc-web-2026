import { NextResponse } from 'next/server';

export function middleware(req) {
  const basicAuth = req.headers.get('authorization');

  if (basicAuth) {
    const authValue = basicAuth.split(' ')[1];
    // Decode base64 credentials
    const [user, pwd] = atob(authValue).split(':');

    // Check against your requested credentials
    if (user === 'ibcadmin' && pwd === 'admin@ibc26#') {
      return NextResponse.next();
    }
  }

  // If unauthorized, prompt the browser's built-in login modal
  return new NextResponse('Authentication required', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="Secure Admin Area"',
    },
  });
}

// Apply this middleware ONLY to /admin and its sub-routes
export const config = {
  matcher: ['/admin/:path*'],
};