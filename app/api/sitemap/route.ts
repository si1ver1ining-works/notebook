import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { PostType } from '@/app/types/post';
import { getAllPosts } from '@/app/libs/api';
import logger from '@/app/libs/logger';

export async function GET(request: NextRequest) {
    try {
        let pageNum = 1;
        let allPosts: PostType[] = [];
        let hasMore = true;

        while (hasMore) {
            const postsResponse = await getAllPosts(pageNum);
            allPosts = [...allPosts, ...postsResponse.contents];
            hasMore = postsResponse.offset + postsResponse.limit < postsResponse.totalCount;
            pageNum++;
        }

        let xml = `<?xml version="1.0" encoding="UTF-8"?>`;
        xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">`;
        xml += `
            <url>
                <loc>${process.env.APP_URL}</loc>
                <changefreq>weekly</changefreq>
                <priority>0.6</priority>
            </url>
        `;
        allPosts.forEach((post) => {
            if (post.title.includes('紙面')) return;
            xml += `
                <url>
                    <loc>${process.env.APP_URL}/post/${post.slug}</loc>
                    <lastmod>${post.updatedAt}</lastmod>
                    <changefreq>always</changefreq>
                    <priority>1</priority>
                </url>
            `;
        });
        xml += `
            <url>
                <loc>${process.env.APP_URL}/about</loc>
                <changefreq>monthly</changefreq>
                <priority>0.8</priority>
            </url>
        `;
        xml += `</urlset>`;

        const filePath = path.join(process.cwd(), 'public', 'sitemap.xml');
        fs.writeFileSync(filePath, xml);

        return new NextResponse(xml, {
            status: 200,
            headers: { 'Content-Type': 'application/xml' }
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
