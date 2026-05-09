import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const url = new URL('/login', req.url);
  const response = NextResponse.redirect(url, 302);
  response.cookies.delete('token');
  return response;
}