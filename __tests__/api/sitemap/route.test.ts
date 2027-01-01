/**
 * @jest-environment jest-environment-node
 */

import { NextRequest } from 'next/server';
import fs from 'fs';
import path from 'path';
import { GET } from '@/app/api/sitemap/route';
import { PostType, ResponsePostType } from '@/app/types/post';
import { getAllPosts } from '@/app/libs/api';
import mockPostsResponseData from '../../__mocks__/mockPostsResponseData';

jest.mock('fs');
jest.mock('@/app/libs/api', () => ({
    getAllPosts: jest.fn()
}));

function setupMockPosts(mockData: ResponsePostType) {
    const perPage = 10;
    const count = 3;
    for (let i = 0; i < count; i++) {
        (getAllPosts as jest.MockedFunction<typeof getAllPosts>)
            .mockResolvedValueOnce({
                ...mockData,
                totalCount: count * perPage,
                offset: i * perPage,
                limit: perPage
            });
    }
}

describe('route(sitemap):GET', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    test('投稿の取得が成功したときにサイトマップを返す', async () => {
        setupMockPosts(mockPostsResponseData);
        
        const result = await GET(new NextRequest(`${process.env.APP_URL}/api/sitemap`));
        expect(result.status).toEqual(200);
        expect(result.headers.get('Content-Type')).toEqual('application/xml');

        const responseText = await result.text();
        expect(responseText).toContain(`<loc>${process.env.APP_URL}/post/slug-1</loc>`);
        expect(responseText).toContain(`<loc>${process.env.APP_URL}/post/slug-30</loc>`);
        expect(responseText).not.toContain(`<loc>${process.env.APP_URL}/post/slug-31</loc>`);
    });

    test('複数の投稿ページを含むサイトマップを返す', async () => {
        setupMockPosts(mockPostsResponseData);
        
        const result = await GET(new NextRequest(`${process.env.APP_URL}/api/sitemap`));
        expect(result.status).toEqual(200);
        expect(result.headers.get('Content-Type')).toEqual('application/xml');
        expect(getAllPosts).toHaveBeenCalledTimes(3);
    });

    test('XMLファイルが正しく生成される', async () => {
        setupMockPosts(mockPostsResponseData);

        const result = await GET(new NextRequest(`${process.env.APP_URL}/api/sitemap`));
        expect(result.status).toEqual(200);

        const filePath = path.join(process.cwd(), 'public', 'sitemap.xml');
        expect(fs.writeFileSync).toHaveBeenCalledWith(filePath, expect.any(String));

        const writtenXml = (fs.writeFileSync as jest.Mock).mock.calls[0][1];
        expect(writtenXml).toContain('<?xml version="1.0" encoding="UTF-8"?>');
        expect(writtenXml).toContain('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">');
        expect(writtenXml).toContain(`<loc>${process.env.APP_URL}/post/slug-1</loc>`);
    });

    test('タイトルに「紙面」が含まれる投稿は除外する', async () => {
        setupMockPosts(mockPostsResponseData);
        
        const result = await GET(new NextRequest(`${process.env.APP_URL}/api/sitemap`));
        expect(result.status).toEqual(200);
        expect(result.headers.get('Content-Type')).toEqual('application/xml');

        const responseText = await result.text();
        mockPostsResponseData.contents.forEach((post: PostType) => {
            if (post.title.includes('紙面')) {
                expect(responseText).not.toContain(`<loc>${process.env.APP_URL}/post/${post.slug}</loc>`);
            }
        });
    });

    test('投稿の取得が失敗したときにエラーレスポンスを返す', async () => {
        (getAllPosts as jest.MockedFunction<typeof getAllPosts>)
            .mockRejectedValueOnce(new Error('Fetch failed'));

        const result = await GET(new NextRequest(`${process.env.APP_URL}/api/sitemap`));
        expect(result.status).toEqual(500);
        expect(result.headers.get('Content-Type')).toEqual('application/json');

        const responseBody = JSON.parse(await result.text());
        expect(responseBody.error).toEqual('Error fetching data');
    });
});
