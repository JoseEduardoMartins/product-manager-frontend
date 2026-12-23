import { NextRequest, NextResponse } from 'next/server';

const TOKEN_COOKIE = 'productManager.token';

/** Área do cliente exige sessão; sem token vai para o login e volta depois. */
export function middleware(request: NextRequest) {
  if (request.cookies.get(TOKEN_COOKIE)?.value) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = '/sign-in';
  url.search = `?redirect=${encodeURIComponent(request.nextUrl.pathname)}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/customer/:path*', '/cart']
};
