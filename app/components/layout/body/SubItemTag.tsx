import Link from 'next/link';
import React, { useContext } from 'react';
import { PostsContext } from '@/app/contexts/PostsProvider';
import stylesSubItem from '@/app/styles/modules/_common/subItem.module.scss';
import styles from '@/app/styles/modules/components/layout/body/SubItemTag.module.scss';

interface SubItemTagType {
    pathname: string;
}

const SubItemTag = React.memo(({ pathname }: SubItemTagType) => {
    const postsContext = useContext(PostsContext);
    if (!postsContext) {
        throw new Error('SubItemTag must be used within a PostsProvider.');
    }
    const { sideTags } = postsContext;
    const minCount = Math.min(...sideTags?.map(tag => tag.count) || []);
    const maxCount = Math.max(...sideTags?.map(tag => tag.count) || []);
    const minFontSize = 0.5;
    const maxFontSize = 1.5;

    return (sideTags && sideTags.length > 0 ? (
        <li className={stylesSubItem.module}>
            <h3 className={stylesSubItem.title} lang="en">tag</h3>
            <div className={styles.module}>
                <ul className={styles.list}>
                    {sideTags.map((tag) => {
                        const normalizedCount = (tag.count - minCount) / (maxCount - minCount);
                        const fontSize = normalizedCount * (maxFontSize - minFontSize) + minFontSize;

                        return (
                            <li className={styles.item} key={tag.slug}>
                                <Link
                                    className={styles.link}
                                    href={`/tag/${tag.slug}`}
                                    lang="en"
                                    aria-label={`タグ「${tag.name}」`}
                                    aria-current={pathname === `/tag/${tag.slug}` ? 'page' : undefined}
                                    style={{ fontSize: `${fontSize}em` }}
                                >{tag.name}</Link>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </li>
    ): null);
});
SubItemTag.displayName = 'SubItemTag';


export default SubItemTag;
