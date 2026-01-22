import { NextRequest, NextResponse } from 'next/server';

export function middleware(req: NextRequest): NextResponse | null {
  // Rewrite Next.js internal assets
  if (req.nextUrl.pathname.startsWith('/_next-web/_next/')) {
    const url = req.nextUrl.clone();
    url.pathname = url.pathname.replace('/_next-web/_next/', '/_next/');
    return NextResponse.rewrite(url);
  }

  // Rewrite static assets from public folder
  if (req.nextUrl.pathname.startsWith('/_next-web/icons/')) {
    const url = req.nextUrl.clone();
    url.pathname = url.pathname.replace('/_next-web/icons/', '/icons/');
    return NextResponse.rewrite(url);
  }

  if (req.nextUrl.pathname.startsWith('/_next-web/images/')) {
    const url = req.nextUrl.clone();
    url.pathname = url.pathname.replace('/_next-web/images/', '/images/');
    return NextResponse.rewrite(url);
  }

  if (req.nextUrl.pathname.startsWith('/_next-web/static/')) {
    const url = req.nextUrl.clone();
    url.pathname = url.pathname.replace('/_next-web/static/', '/static/');
    return NextResponse.rewrite(url);
  }

  return null;
}

export const config = {
  matcher: [
    '/_next-web/_next/:path*',
    '/_next-web/icons/:path*',
    '/_next-web/images/:path*',
    '/_next-web/static/:path*',
  ],
};
