/**
 * @jest-environment jest-environment-node
 */

import { NextRequest } from 'next/server';
import { GET } from '@/app/api/rss/route';
import { PostType, ResponsePostType } from '@/app/types/post';
import { getAllPosts } from '@/app/libs/api';
import mockPostsResponseData from '../../__mocks__/mockPostsResponseData';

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

describe('route(rss):GET', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    test('投稿の取得が成功したときにRSSを返す', async () => {
        setupMockPosts(mockPostsResponseData);

        const result = await GET(new NextRequest(`${process.env.APP_URL}/api/rss`));
        expect(result.status).toEqual(200);
        expect(result.headers.get('Content-Type')).toEqual('text/xml');

        const responseText = await result.text();
        expect(responseText).toContain(`<link>${process.env.APP_URL}/post/slug-1</link>`);
        expect(responseText).toContain(`<link>${process.env.APP_URL}/post/slug-30</link>`);
        expect(responseText).not.toContain(`<link>${process.env.APP_URL}/post/slug-31</link>`);
    });

    test('複数の投稿ページを含むRSSを返す', async () => {
        setupMockPosts(mockPostsResponseData);

        const result = await GET(new NextRequest(`${process.env.APP_URL}/api/rss`));
        expect(result.status).toEqual(200);
        expect(result.headers.get('Content-Type')).toEqual('text/xml');
        expect(getAllPosts).toHaveBeenCalledTimes(3);
    });

    test('アイキャッチ画像が登録されていないときに、デフォルト画像を含むRSSを返す', async () => {
        setupMockPosts(mockPostsResponseData);

        const result = await GET(new NextRequest(`${process.env.APP_URL}/api/rss`));
        expect(result.status).toEqual(200);
        expect(result.headers.get('Content-Type')).toEqual('text/xml');

        const responseText = await result.text();
        mockPostsResponseData.contents.forEach((post: PostType) => {
            if (!post.eyecatch) {
                expect(responseText).toContain(`<media:thumbnail url="${process.env.APP_URL}/img/default.png" />`);
            }
        });
    });

    test('投稿が100件以上あるときに、最新の投稿から最大100件のRSSを返す', async () => {
        const mockPostsResponseData101 = {
            ...mockPostsResponseData,
            contents: Array.from({ length: 101 }, (_, i) => ({
                ...mockPostsResponseData.contents[0],
                id: `id-${i + 1}`,
                slug: `slug-${i + 1}`,
                title: `title-${i + 1}`,
            })).reverse(),
            totalCount: 101,
        };

        (getAllPosts as jest.MockedFunction<typeof getAllPosts>)
            .mockResolvedValueOnce(mockPostsResponseData101);

        const result = await GET(new NextRequest(`${process.env.APP_URL}/api/rss`));
        expect(result.status).toEqual(200);
        expect(result.headers.get('Content-Type')).toEqual('text/xml');

        const responseText = await result.text();
        expect(responseText).not.toContain(`<link>${process.env.APP_URL}/post/slug-1</link>`);
        expect(responseText).toContain(`<link>${process.env.APP_URL}/post/slug-2</link>`);
        expect(responseText).toContain(`<link>${process.env.APP_URL}/post/slug-101</link>`);
        expect(responseText).not.toContain(`<link>${process.env.APP_URL}/post/slug-102</link>`);
    });

    test('投稿の取得が失敗したときにエラーレスポンスを返す', async () => {
        (getAllPosts as jest.MockedFunction<typeof getAllPosts>)
            .mockRejectedValueOnce(new Error('Fetch failed'));

        const result = await GET(new NextRequest(`${process.env.APP_URL}/api/rss`));
        expect(result.status).toEqual(500);
        expect(result.headers.get('Content-Type')).toEqual('application/json');

        const responseBody = JSON.parse(await result.text());
        expect(responseBody.error).toEqual('Error fetching data');
    });
});
