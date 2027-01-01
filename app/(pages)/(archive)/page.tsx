import type { Metadata } from 'next';
import React from 'react';
import { PostType } from '@/app/types/post';
import { getAllPosts } from '@/app/libs/api';
import PostListItem from '@/app/(pages)/(archive)/PostListItem';
import Pagination from '@/app/(pages)/(archive)/Pagination';
import styles from '@/app/styles/modules/pages/archive/page.module.scss';

interface PropsType {
    searchParams: Promise<{
        page: string;
    }>
}

export const metadata: Metadata = {
    icons: {
        shortcut: '/favicon.ico',
        icon: '/img/logo.svg',
        apple: '/img/favicon.png'
    }
};

export default async function Home({ searchParams }: PropsType) {
    const params = await searchParams;
    const pageNum = parseInt(params.page, 10) || 1;
    const postsResponse = await getAllPosts(pageNum);
    const { contents: posts, ...paginationProps } = postsResponse;

    return (
        <div className={`${styles.module} home`}>
            {posts && posts.length > 0 ? (
                <>
                    <ul className={styles.list}>
                        {posts.map((post: PostType) => (
                            <PostListItem key={post.slug} {...post} />
                        ))}
                    </ul>
                    <Pagination
                        baseUrl="/"
                        pageNum={pageNum}
                        {...paginationProps}
                    />
                </>
            ) : (
                <p className={styles.error}>記事が見つかりませんでした。</p>
            )}
        </div>
    );
}
