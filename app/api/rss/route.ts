import { NextRequest, NextResponse } from 'next/server';
import { PostType } from '@/app/types/post';
import { APP_NAME, APP_DESCRIPTION } from '@/app/libs/constants';
import { getAllPosts } from '@/app/libs/api';
import logger from '@/app/libs/logger';

export const revalidate = 300;

export async function GET(_req: NextRequest): Promise<NextResponse> {
    try {
        let pageNum = 1;
        let allPosts: PostType[] = [];
        let hasMore = true;
        
        while (hasMore && allPosts.length < 100) {
            const postsResponse = await getAllPosts(pageNum);
            allPosts = [...allPosts, ...postsResponse.contents];
            hasMore = postsResponse.offset + postsResponse.limit < postsResponse.totalCount;
            pageNum++;
        }
        allPosts = allPosts.slice(0, 100);

        const items = allPosts.map(post => {
            const title = post.title;
            const link = `${process.env.APP_URL}/post/${post.slug}`;
            const pubDate = new Date(post.publishedAt).toUTCString();
            const category = post.category.name;
            const thumbnail = post.eyecatch?.url ? post.eyecatch.url : `${process.env.APP_URL}/img/default.png`;
            const description = post.summary?.map(({ textarea }) => textarea).join('') || '';
            
            return (
                `<item>
                    <title>${title}</title>
                    <link>${link}</link>
                    <pubDate>${pubDate}</pubDate>
                    <category>${category}</category>
                    <media:thumbnail url="${thumbnail}" />
                    <description>${description}</description>
                </item>`
            );
        }).join('');

        let xml = `<?xml version="1.0" encoding="UTF-8"?>
            <rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/">
                <channel>
                    <title>${APP_NAME}</title>
                    <description>${APP_DESCRIPTION}</description>
                    <link>${process.env.APP_URL}</link>
                    <language>ja</language>
                    ${items}
                </channel>
            </rss>`;

        return new NextResponse(xml, {
            status: 200,
            headers: { 'Content-Type': 'text/xml' }
        });
    } catch (error: unknown) {
        if (error instanceof Error) {
            logger.error(`Error in GET: ${error.message}`);
        }
        
        return new NextResponse(JSON.stringify({ error: 'Error fetching data' }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}
