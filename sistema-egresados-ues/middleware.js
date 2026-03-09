// middleware.js
import { NextResponse } from 'next/server';

export function middleware(request) {
  // Obtener la cookie de sesión
  const session = request.cookies.get('session');
  const { pathname } = request.nextUrl;

  // Si intenta acceder al dashboard sin sesión, redirigir a login
  if (pathname.startsWith('/dashboard') && !session) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // Si tiene sesión y intenta ir a login, redirigir a dashboard
  if (pathname === '/login' && session) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

// Configurar en qué rutas se ejecuta el middleware
export const config = {
  matcher: ['/dashboard/:path*', '/login']
};