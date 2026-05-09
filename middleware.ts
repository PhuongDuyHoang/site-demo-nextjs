import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyJwt } from './lib/jwt';

export async function middleware(req: NextRequest) {
  const token = req.cookies.get('token')?.value;
  const { pathname } = req.nextUrl;

  // LUÔN BỎ QUA CÁC ROUTE API ĐỂ TRÁNH LỖI 404 VÀ REDIRECT SAI
  if (pathname.startsWith('/api')) {
    return NextResponse.next();
  }

  const isAuthPage = pathname.startsWith('/login') || pathname.startsWith('/register');

  // Nếu đã đăng nhập thì không cho vào trang Login/Register nữa
  if (isAuthPage) {
    if (token && await verifyJwt(token)) {
      return NextResponse.redirect(new URL('/', req.url));
    }
    return NextResponse.next();
  }

  // Nếu chưa đăng nhập thì đẩy ra Login
  if (!token) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  const payload = await verifyJwt(token);
  if (!payload) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  // RBAC: Chặn USER thường truy cập vào trang Quản lý nhân viên
  if (pathname.startsWith('/manage-users') && payload.role === 'USER') {
    return NextResponse.redirect(new URL('/', req.url));
  }

  return NextResponse.next();
}

// Áp dụng middleware cho tất cả các route ngoại trừ static files và API công khai
export const config = { matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'] };