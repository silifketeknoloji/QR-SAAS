import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const PUBLIC_FILE = /\.(.*)$/;

function extractSubdomain(hostname: string): string | null {
  // Remove port
  const host = hostname.split(':')[0] || '';

  // Skip IP addresses (e.g., 127.0.0.1, 192.168.1.1)
  if (/^\d+\.\d+\.\d+\.\d+$/.test(host)) {
    return null;
  }

  // Skip plain localhost
  if (host === 'localhost') {
    return null;
  }

  // Local development: handle *.localhost patterns
  if (host.endsWith('.localhost') || host.endsWith('.local')) {
    const parts = host.split('.');
    if (parts.length >= 2) {
      return parts[0] || null;
    }
    return null;
  }

  // Skip known platform domains (Vercel, Railway, etc.)
  if (host.endsWith('.vercel.app') || host.endsWith('.railway.app')) {
    return null;
  }

  // Production: handle *.yourdomain.com patterns (custom domains only)
  const parts = host.split('.');
  if (parts.length >= 3) {
    return parts[0] || null;
  }

  return null;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip public files and API routes
  if (PUBLIC_FILE.test(pathname) || pathname.startsWith('/api/')) {
    return NextResponse.next();
  }

  const hostname = request.headers.get('host') || '';
  const subdomain = extractSubdomain(hostname);

  // No subdomain or www -> main site (auth, marketing)
  if (!subdomain || subdomain === 'www') {
    return NextResponse.next();
  }

  // Dashboard/App subdomain -> dashboard routes
  if (subdomain === 'app' || subdomain === 'dashboard') {
    const url = request.nextUrl.clone();
    url.pathname = `/dashboard${pathname === '/' ? '' : pathname}`;
    return NextResponse.rewrite(url);
  }

  // Admin subdomain -> admin routes
  if (subdomain === 'admin') {
    const url = request.nextUrl.clone();
    url.pathname = `/admin${pathname === '/' ? '' : pathname}`;
    return NextResponse.rewrite(url);
  }

  // Any other subdomain -> public menu for that business
  const url = request.nextUrl.clone();
  url.pathname = `/menu${pathname === '/' ? '' : pathname}`;

  const response = NextResponse.rewrite(url);
  response.headers.set('x-tenant-slug', subdomain);
  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
