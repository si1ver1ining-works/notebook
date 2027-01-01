'use client'

import Link from 'next/link';
import Image from 'next/image';
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFolderOpen, faTags, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { PostType } from '@/app/types/post';
import TagLinks from './TagLinks';
import styles from '@/app/styles/modules/pages/archive/PostListItem.module.scss';

type PostListItemType = Omit<PostType, 'content'>;

const PostListItem = ({ slug, title, category, tags, eyecatch, eyecatchAlt, summary }: PostListItemType) => {
    return (
        <li className={styles.module}>
            <Link className={styles.link} href={`/post/${slug}`}>
                <div className={styles.titleWrap}>
                    <h2 className={`${styles.title} u-multi-clamp-2`}>{title}</h2>
                </div>
                <div className={styles.content}>
                    <span className={styles.image}>
                        {eyecatch && eyecatch.url ? (
                            <Image
                                src={eyecatch.url}
                                width="150"
                                height="150"
                                alt={eyecatchAlt ?? ''}
                            />
                        ): (
                            <Image
                                src='/img/default.png'
                                width="150"
                                height="150"
                                alt='デフォルト画像'
                            />
                        )}
                    </span>
                    <p className={`${styles.text} u-multi-clamp-4`}>
                        {summary?.map(item => item.textarea).join('')}
                    </p>
                </div>
                <p className={styles.more}>
                    <span>続きを読む</span>
                    <FontAwesomeIcon
                        className={styles.moreIcon}
                        icon={faChevronRight}
                        titleId="faChevronRight"
                    />
                </p>
            </Link>
            <div className={styles.meta}>
                <div className={styles.category}>
                    <FontAwesomeIcon
                        className={styles.categoryIcon}
                        icon={faFolderOpen}
                        titleId="faFolderOpen"
                    />
                    <Link
                        className={styles.categoryLink}
                        href={`/category/${category.slug}`}
                        lang="en"
                        aria-label={`カテゴリー「${category.name}」`}
                    >
                        {category.name}
                    </Link>
                </div>
                <div className={styles.tag}>
                    <FontAwesomeIcon
                        className={styles.tagIcon}
                        icon={faTags}
                        titleId="faTags"
                    />
                    <TagLinks tags={tags} />
                </div>
            </div>
        </li>
    );
};

export default PostListItem;
