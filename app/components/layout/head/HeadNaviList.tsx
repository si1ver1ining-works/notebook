import Link from 'next/link';
import React from 'react';
import styles from '@/app/styles/modules/components/layout/head/HeadNaviList.module.scss';

interface HeadNaviListType {
    pathname: string;
}

const HeadNaviList = ({ pathname }: HeadNaviListType) => {
    return (
        <ul className={styles.module}>
            <li className={styles.item}>
                <Link
                    className={styles.link}
                    href="/"
                    lang="en"
                    aria-current={pathname === '/' ? 'page' : undefined}
                >blog</Link>
            </li>
            <li className={styles.item}>
                <Link
                    className={styles.link}
                    href="/about"
                    lang="en"
                    aria-current={pathname === '/about' ? 'page' : undefined}
                >about</Link>
            </li>
        </ul>
    );
};

export default HeadNaviList;
