import Link from 'next/link';
import React, { useContext } from 'react';
import { PostsContext } from '@/app/contexts/PostsProvider';
import stylesSubItem from '@/app/styles/modules/_common/subItem.module.scss';
import styles from '@/app/styles/modules/components/layout/body/SubItemCategory.module.scss';

interface SubItemCategoryType {
    pathname: string;
}

const SubItemCategory = React.memo(({ pathname }: SubItemCategoryType) => {
    const postsContext = useContext(PostsContext);
    if (!postsContext) {
        throw new Error('SubItemCategory must be used within a PostsProvider.');
    }
    const { sideCategories } = postsContext;

    return (sideCategories && sideCategories.length > 0 ? (
        <li className={stylesSubItem.module}>
            <h3 className={stylesSubItem.title} lang="en">category</h3>
            <div className={styles.module}>
                <ul className={styles.list}>
                    {sideCategories.map(({ slug, name, count }) => (
                        <li className={styles.item} key={slug}>
                            <Link
                                className={styles.link}
                                href={`/category/${slug}`}
                                lang="en"
                                aria-label={`カテゴリー「${name}」（総記事数${count}）`}
                                aria-current={pathname === `/category/${slug}` ? 'page' : undefined}
                            >
                                <span className="label" aria-hidden="true">{name}</span>
                                <span className="count" aria-hidden="true">({count})</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </li>
    ): null);
});
SubItemCategory.displayName = 'SubItemCategory';

export default SubItemCategory;
