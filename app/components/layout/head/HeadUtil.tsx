import Link from 'next/link';
import React from 'react';
import ThemeSwitch from './ThemeSwitch';
import DrawerOpenButton from './DrawerOpenButton';
import styles from '@/app/styles/modules/components/layout/head/HeadUtil.module.scss';

interface HeadUtilType {
    pathname: string;
}

const HeadUtil = ({ pathname }: HeadUtilType) => {
    return (
        <div className={styles.module}>
            <noscript>
                {/* JavaScript無効時に対応するため、文法違反だがstyle要素を適用 */}
                <style>{`
.HeadUtilNoscript {
    display: none;
}
                `}</style>
                <nav className={styles.nav}>
                    <ul className={styles.list}>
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
                </nav>
            </noscript>
            <ThemeSwitch />
            <DrawerOpenButton />
        </div>
    );
};

export default HeadUtil;
