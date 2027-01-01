import { NextResponse } from 'next/server';

export function middleware(request: Request) {
    const requestHeaders = new Headers(request.headers);
    const { pathname } = new URL(request.url);
    const type = pathname === '/' ? 'website' : 'article';
    requestHeaders.set('x-type', type);
    
    return NextResponse.next({
        request: {
            headers: requestHeaders
        }
    });
}
