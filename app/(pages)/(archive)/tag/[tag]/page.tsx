import type { Metadata } from 'next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTags } from '@fortawesome/free-solid-svg-icons';
import { PostType, TagType } from '@/app/types/post';
import { APP_NAME } from '@/app/libs/constants';
import { getPostsByTag, getAllTags } from '@/app/libs/api';
import PostListItem from '@/app/(pages)/(archive)/PostListItem';
import Pagination from '@/app/(pages)/(archive)/Pagination';
import styles from '@/app/styles/modules/pages/archive/page.module.scss';

interface PropsType {
    params: Promise<{
        tag: string;
    }>;
    searchParams: Promise<{
        page: string;
    }>;
}

export async function generateMetadata(props: PropsType): Promise<Metadata> {
    const params = await props.params;
    const searchParams = await props.searchParams;
    const tagsResponse = await getAllTags();
    const tags = tagsResponse.contents;
    const tag = tags.find((tag: TagType) => tag.slug === params.tag);
    const tagSlug = tag ? tag.slug : params.tag;
    const tagName = tag ? tag.name : params.tag;
    const pageNum = parseInt(searchParams.page, 10) || 1;
    const description = `タグ「${tagName}」の一覧ページ${pageNum > 1 ? `（${pageNum}ページ目）` : ''}です。`;
    const currentUrl = `${process.env.APP_URL}/tag/${tagSlug}${pageNum > 1 ? `?page=${pageNum}` : ''}`;

    return {
        title: `${tagName} | tag`,
        description: description,
        openGraph: {
            title: tagName,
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

export default async function Tag(props: PropsType) {
    const params = await props.params;
    const searchParams = await props.searchParams;
    const tagsResponse = await getAllTags();
    const tags = tagsResponse.contents;
    const tag = tags.find((tag: TagType) => tag.slug === params.tag);
    const tagSlug = tag ? tag.slug : params.tag;
    const tagName = tag ? tag.name : params.tag;
    const pageNum = parseInt(searchParams.page, 10) || 1;
    let posts: PostType[] = [];
    let paginationProps;
    if (tag) {
        const postsResponse = await getPostsByTag(tag.id, pageNum);
        ({ contents: posts, ...paginationProps } = postsResponse);
    }

    return (
        <section className={`${styles.module} tag`}>
            <h1 className={styles.title}>
                <FontAwesomeIcon
                    className={styles.icon}
                    icon={faTags}
                    titleId="faTags"
                />
                <span lang="en">{tagName}</span>
            </h1>
            {posts && posts.length > 0 ? (
                <>
                    <ul className={styles.list}>
                        {posts.map((post: PostType) => (
                            <PostListItem key={post.slug} {...post} />
                        ))}
                    </ul>
                    <Pagination
                        baseUrl="/tag"
                        term={tagSlug}
                        pageNum={pageNum}
                        {...paginationProps}
                    />
                </>
            ) : (
                <p className={styles.error}>{tag ? '記事が見つかりませんでした。' : '該当するタグが見つかりませんでした。'}</p>
            )}
        </section>
    );
}
