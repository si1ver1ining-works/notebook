import Link from 'next/link';
import Image from 'next/image';
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFolderOpen, faTags, faCalendarAlt, faSyncAlt } from '@fortawesome/free-solid-svg-icons';
import { PostType } from '@/app/types/post';
import ConvertDate from './ConvertDate';
import styles from '@/app/styles/modules/pages/post/PostIntro.module.scss';

export type PostIntroType = Omit<PostType, 'id' | 'createdAt' | 'revisedAt' | 'selection' | 'slug' | 'title' | 'content'>;

const PostIntro = ({ updatedAt, publishedAt, category, tags, eyecatch, eyecatchAlt, summary }: PostIntroType) => {
    const uniqueTags = tags.filter((tag, index, self) => {
        return self.findIndex(item => item.name === tag.name) === index;
    });

    return (
        <div className={styles.module}>
            <div className={styles.meta}>
                <div className={styles.dates}>
                    <span className={styles.date} title="公開日">
                        <span className="u-visually-hidden">公開日</span>
                        <FontAwesomeIcon
                            className={styles.icon}
                            icon={faCalendarAlt}
                            titleId="faCalendarAlt"
                        />
                        <ConvertDate dateISO={publishedAt} />
                    </span>
                    <span className={styles.date} title="更新日">
                        <span className="u-visually-hidden">更新日</span>
                        <FontAwesomeIcon
                            className={styles.icon}
                            icon={faSyncAlt}
                            titleId="faSyncAlt"
                        />
                        <ConvertDate dateISO={updatedAt} />
                    </span>
                </div>
                <div className={styles.taxonomy}>
                    <div className={styles.category}>
                        <FontAwesomeIcon
                            className={styles.icon}
                            icon={faFolderOpen}
                            titleId="faFolderOpen"
                        />
                        <Link
                            className={styles.link}
                            href={`/category/${category.slug}`}
                            lang="en"
                            aria-label={`カテゴリー「${category.name}」`}
                        >{category.name}</Link>
                    </div>
                    <div className={styles.tag}>
                        <FontAwesomeIcon
                            className={styles.icon}
                            icon={faTags}
                            titleId="faTags"
                        />
                        <div className={styles.links}>
                            {uniqueTags.map(({ id, slug, name }) => (
                                <span className={styles.linkWrap} key={id}>
                                    <Link
                                        className={styles.link}
                                        href={`/tag/${slug}`}
                                        lang="en"
                                        aria-label={`タグ「${name}」`}
                                    >{name}</Link>
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <div className={styles.summary}>
                <div className={styles.image}>
                    {eyecatch && eyecatch.url ? (
                        <Image
                            src={eyecatch.url}
                            width="150"
                            height="150"
                            alt={eyecatchAlt ?? ''}
                            priority
                        />
                    ) : (
                        <Image
                            src={'/img/default.png'}
                            width="150"
                            height="150"
                            alt="デフォルト画像"
                            priority
                        />
                    )}
                </div>
                {summary && summary.length > 0 ? (
                    <div className={styles.textWrap}>
                        {summary.map(({ fieldId, textarea }, index) => (
                            <p className={styles.text} key={fieldId + `-${index}`}>{textarea}</p>
                        ))}
                    </div>
                ): null}
            </div>
        </div>
    );
};

export default PostIntro;
