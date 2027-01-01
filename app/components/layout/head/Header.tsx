import { usePathname } from 'next/navigation';
import React from 'react';
import HeadLogo from './HeadLogo';
import HeadNaviList from './HeadNaviList';
import HeadUtil from './HeadUtil';
import SearchForm from '../page/SearchForm';
import styles from '@/app/styles/modules/components/layout/head/Header.module.scss';

const Header = () => {
    let pathname = usePathname();
    if (pathname === null) {
        pathname = '/';
    }
    
    return (
        <header className={`${styles.module} u-container`}>
            <div className={styles.inner}>
                <HeadLogo pathname={pathname} />
                <nav className={styles.nav}>
                    <HeadNaviList pathname={pathname} />
                    <SearchForm componentName="Header" />
                </nav>
                <HeadUtil pathname={pathname} />
            </div>
        </header>
    );
};

export default Header;
