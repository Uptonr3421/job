
import { NextRequest, NextResponse } from 'next/server';

export const config = {
  matcher: ['/api/chat'],
};

export default function middleware(req: NextRequest) {
  // The main orchestration logic will go here. For now, we will just log
  // the request and pass it through.
  console.log('Middleware is running, intercepting request to /api/chat');
  return NextResponse.next();
}
