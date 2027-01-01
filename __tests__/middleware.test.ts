import { NextRequest, NextResponse } from 'next/server';
import { middleware } from '../middleware';

jest.mock('next/server', () => ({
    NextRequest: jest.fn().mockImplementation((url, options = {}) => ({
        url,
        headers: new Map(),
        method: options.method || 'GET',
    })),
    NextResponse: {
        next: jest.fn().mockImplementation((options) => ({
            headers: options.request.headers,
        })),
    },
}));

const appUrl = new URL(process.env.APP_URL || 'http://localhost:3000');

function setupMiddleware(path = '', options = {}) {
    const request = new NextRequest(new URL(path, appUrl), options);
    const response = middleware(request);
    
    return response;
}

describe('middleware', () => {
    test('ルートパスに対して、x-typeヘッダーをwebsiteに設定する', () => {
        const response = setupMiddleware('/');
        expect(response.headers.get('x-type')).toBe('website');
    });

    test('非ルートパスに対して、x-typeヘッダーをarticleに設定する', () => {
        const response = setupMiddleware('/about');
        expect(response.headers.get('x-type')).toBe('article');
    });

    test('存在しないパスに対して、x-typeヘッダーをarticleに設定する', () => {
        const response = setupMiddleware('/nonexistent-page');
        expect(response.headers.get('x-type')).toBe('article');
    });

    test('ルートパスに対して、異なるHTTPメソッドを処理する', () => {
        const methods = ['GET', 'POST', 'PUT', 'DELETE'];
        methods.forEach((method) => {
            const response = setupMiddleware('/', { method });
            expect(response.headers.get('x-type')).toBe('website');
        });
    });

    test('非ルートパスに対して、異なるHTTPメソッドを処理する', () => {
        const methods = ['GET', 'POST', 'PUT', 'DELETE'];
        methods.forEach((method) => {
            const response = setupMiddleware('/about', { method });
            expect(response.headers.get('x-type')).toBe('article');
        });
    });

    test('ルートパスに対して、クエリパラメータを処理する', () => {
        const response = setupMiddleware('/?query=param');
        expect(response.headers.get('x-type')).toBe('website');
    });

    test('非ルートパスに対して、クエリパラメータを処理する', () => {
        const response = setupMiddleware('/about?query=param');
        expect(response.headers.get('x-type')).toBe('article');
    });

    test('ルートパスに対して、エッジケースを処理する', () => {
        const response = setupMiddleware('/special-characters-!@#$%^&*()');
        expect(response.headers.get('x-type')).toBe('article');
    });

    test('非ルートパスに対して、エッジケースを処理する', () => {
        const response = setupMiddleware('/about/special-characters-!@#$%^&*()');
        expect(response.headers.get('x-type')).toBe('article');
    });
});
