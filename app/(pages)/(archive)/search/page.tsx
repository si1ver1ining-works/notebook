import { redirect } from 'next/navigation';
import type { Metadata } from 'next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import { PostType } from '@/app/types/post';
import { APP_NAME } from '@/app/libs/constants';
import { getPostsByKeyword } from '@/app/libs/api';
import PostListItem from '@/app/(pages)/(archive)/PostListItem';
import Pagination from '@/app/(pages)/(archive)/Pagination';
import styles from '@/app/styles/modules/pages/archive/page.module.scss';

interface PropsType {
    searchParams: Promise<{
        page: string;
        keyword: string;
    }>;
}

export async function generateMetadata(props: PropsType): Promise<Metadata> {
    const searchParams = await props.searchParams;
    const keyword = searchParams.keyword;
    const pageNum = parseInt(searchParams.page, 10) || 1;
    const description = `サイト内検索「${keyword}」の一覧ページ${pageNum > 1 ? `（${pageNum}ページ目）` : ''}です。`;
    const currentUrl = `${process.env.APP_URL}/search/${keyword}${pageNum > 1 ? `?page=${pageNum}` : ''}`;

    return {
        title: `${keyword} | category`,
        description: description,
        openGraph: {
            title: keyword,
            description: description,
            url: currentUrl,
            siteName: APP_NAME,
            images: ['/img/ogp.png'],
            locale: 'ja_JP',
            type: 'article'
        },
        robots: {
            index: false,
            follow: true
        },
        alternates: {
            canonical: currentUrl
        }
    };
}

export default async function SearchResults(props: PropsType) {
    const searchParams = await props.searchParams;
    const keyword = searchParams.keyword;
    if (!keyword) {
        redirect('/');
        return null;
    }
    const pageNum = parseInt(searchParams.page, 10) || 1;
    const postsResponse = await getPostsByKeyword(keyword, pageNum);
    const { contents: posts, ...paginationProps } = postsResponse;

    return (
        <section className={`${styles.module} search`}>
            <h1 className={styles.title}>
                <FontAwesomeIcon
                    className={styles.icon}
                    icon={faSearch}
                    titleId="faSearch"
                />
                <span>{keyword}</span>
            </h1>
            {posts && posts.length > 0 ? (
                <>
                    <ul className={styles.list}>
                        {posts.map((post: PostType) => (
                            <PostListItem key={post.slug} {...post} />
                        ))}
                    </ul>
                    <Pagination
                        baseUrl="/search"
                        keyword={keyword}
                        pageNum={pageNum}
                        {...paginationProps}
                    />
                </>
            ) : (
                <p className={styles.error}>記事が見つかりませんでした。</p>
            )}
        </section>
    );
}
