import Link from 'next/link';
import React, { useRef, RefObject } from 'react';
import { TagType } from '@/app/types/post';
import useVisibility from '@/app/hooks/useVisibility';
import styles from '@/app/styles/modules/pages/archive/TagLinks.module.scss';

interface TagLinkType {
    children: React.ReactNode;
    href: string;
    parentRef: RefObject<HTMLDivElement | null>;
}

interface TagLinksType {
    tags: TagType[];
}

export const TagLink = ({ children, href, parentRef }: TagLinkType) => {
    const ref = useRef<HTMLSpanElement | null>(null);
    const options = {
        root: parentRef.current,
        rootMargin: '0px',
        threshold: 1
    };
    const isVisible = useVisibility(parentRef, ref, options);
    
    return (
        <span
            className={styles.module}
            ref={ref}
            style={{ visibility: isVisible ? 'visible' : 'hidden' }}
        >
            <Link
                className={styles.link}
                href={href}
                lang="en"
                aria-label={`タグ「${children}」`}
            >
                {children}
            </Link>
        </span>
    );
};

const TagLinks = ({ tags }: TagLinksType) => {
    const parentRef = useRef<HTMLDivElement | null>(null);
    const uniqueTags = tags.filter((tag, index, self) => {
        return self.findIndex(item => item.name === tag.name) === index;
    });

    return (
        <div className={`${styles.links} u-line-clamp`} ref={parentRef}>
            {uniqueTags.map((tag, index) => (
                <TagLink href={`/tag/${tag.slug}`} key={index} parentRef={parentRef}>
                    {tag.name}
                </TagLink>
            ))}
        </div>
    );
};

export default TagLinks;
