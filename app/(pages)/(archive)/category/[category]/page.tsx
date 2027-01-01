import type { Metadata } from 'next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFolderOpen } from '@fortawesome/free-solid-svg-icons';
import { PostType, CategoryType } from '@/app/types/post';
import { APP_NAME } from '@/app/libs/constants';
import { getPostsByCategory, getAllCategories } from '@/app/libs/api';
import PostListItem from '@/app/(pages)/(archive)/PostListItem';
import Pagination from '@/app/(pages)/(archive)/Pagination';
import styles from '@/app/styles/modules/pages/archive/page.module.scss';

interface PropsType {
    params: Promise<{
        category: string;
    }>;
    searchParams: Promise<{
        page: string;
    }>;
}

export async function generateMetadata(props: PropsType): Promise<Metadata> {
    const params = await props.params;
    const searchParams = await props.searchParams;
    const categoriesResponse = await getAllCategories();
    const categories = categoriesResponse.contents;
    const category = categories.find((category: CategoryType) => category.slug === params.category);
    const categorySlug = category ? category.slug : params.category;
    const categoryName = category ? category.name : params.category;
    const pageNum = parseInt(searchParams.page, 10) || 1;
    const description = `カテゴリー「${categoryName}」の一覧ページ${pageNum > 1 ? `（${pageNum}ページ目）` : ''}です。`;
    const currentUrl = `${process.env.APP_URL}/category/${categorySlug}${pageNum > 1 ? `?page=${pageNum}` : ''}`;

    return {
        title: `${categoryName} | category`,
        description: description,
        openGraph: {
            title: categoryName,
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

export default async function Category(props: PropsType) {
    const params = await props.params;
    const searchParams = await props.searchParams;
    const categoriesResponse = await getAllCategories();
    const categories = categoriesResponse.contents;
    const category = categories.find((category: CategoryType) => category.slug === params.category);
    const categorySlug = category ? category.slug : params.category;
    const categoryName = category ? category.name : params.category;
    const pageNum = parseInt(searchParams.page, 10) || 1;
    let posts: PostType[] = [];
    let paginationProps;
    if (category) {
        const postsResponse = await getPostsByCategory(category.id, pageNum);
        ({ contents: posts, ...paginationProps } = postsResponse);
    }

    return (
        <section className={`${styles.module} category`}>
            <h1 className={styles.title}>
                <FontAwesomeIcon
                    className={styles.icon}
                    icon={faFolderOpen}
                    titleId="faFolderOpen"
                />
                <span lang="en">{categoryName}</span>
            </h1>
            {posts && posts.length > 0 ? (
                <>
                    <ul className={styles.list}>
                        {posts.map((post: PostType) => (
                            <PostListItem key={post.slug} {...post} />
                        ))}
                    </ul>
                    <Pagination
                        baseUrl="/category"
                        term={categorySlug}
                        pageNum={pageNum}
                        {...paginationProps}
                    />
                </>
            ) : (
                <p className={styles.error}>{category ? '記事が見つかりませんでした。' : '該当するカテゴリーが見つかりませんでした。'}</p>
            )}
        </section>
    );
}
