import Link from 'next/link';
import Image from 'next/image';
import React, { useContext } from 'react';
import { PostsContext } from '@/app/contexts/PostsProvider';
import stylesSubItem from '@/app/styles/modules/_common/subItem.module.scss';
import styles from '@/app/styles/modules/components/layout/body/SubItemSelection.module.scss';

const SubItemSelection = () => {
    const postsContext = useContext(PostsContext);
    if (!postsContext) {
        throw new Error('SubItemSelection must be used within a PostsProvider.');
    }
    const { sideSelections } = postsContext;

    return (sideSelections && sideSelections.length > 0 ? (
        <li className={stylesSubItem.module}>
            <h3 className={stylesSubItem.title} lang="en">selection</h3>
            <div className={styles.module}>
                <ul className={styles.list}>
                    {sideSelections.map(post => (
                        <li className={styles.item} key={post.id}>
                            <Link className={styles.link} href={`/post/${post.slug}`}>
                                <span className={styles.image}>
                                    {post.eyecatch && post.eyecatch.url ? (
                                        <Image
                                            src={post.eyecatch.url}
                                            width="60"
                                            height="60"
                                            alt={post.eyecatchAlt ?? ''}
                                        />
                                    ) : (
                                        <Image
                                            src='/img/default.png'
                                            width="60"
                                            height="60"
                                            alt='デフォルト画像'
                                        />
                                    )}
                                </span>
                                <span className={`${styles.text} u-multi-clamp-2`}>{post.title}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </li>
    ) : null);
};

export default SubItemSelection;
