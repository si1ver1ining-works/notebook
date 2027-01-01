import { usePathname } from 'next/navigation';
import Link from 'next/link';
import React from 'react';
import { Link as Scroll } from 'react-scroll';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowCircleUp } from '@fortawesome/free-solid-svg-icons';
import { APP_NAME } from '@/app/libs/constants';
import styles from '@/app/styles/modules/components/layout/foot/Footer.module.scss';

const Footer = () => {
    const currentYear = new Date().getFullYear();
    let pathname = usePathname();
    if (pathname === null) {
        pathname = '/';
    }

    return (
        <footer className={`${styles.module} u-container`}>
            <div className={styles.inner}>
                <Scroll
                    className={styles.scroll}
                    href={pathname}
                    to="page"
                    smooth={true}
                    duration={500}
                    aria-label="ページトップへ戻る"
                >
                    <FontAwesomeIcon
                        className={styles.icon}
                        icon={faArrowCircleUp}
                        titleId="faArrowCircleUp"
                    />
                    <span lang="en" aria-hidden="true">pagetop</span>
                </Scroll>
                <p className={styles.text} lang="en" translate="no">
                    <small>
                        <span className="shift" aria-hidden="true">Copyright </span>
                        <span className="base">&copy; 2016-{currentYear} <Link className="link" href="/">{APP_NAME}</Link></span>
                        <span className="shift">, All Rights Reserved.</span>
                    </small>
                </p>
            </div>
        </footer>
    );
};

export default Footer;
