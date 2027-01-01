'use client'

import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXTwitter, faFacebookSquare } from '@fortawesome/free-brands-svg-icons';
import styles from '@/app/styles/modules/pages/post/ShareButton.module.scss';

const ShareButton = () => {
    return (
        <>
            <a
                className={`${styles.module} x-twitter`}
                href={`https://x.com/share?url=${'current-url'}&via=webDesign0220&related=webDesign0220&text=${'title'}`}
                rel="external noopener nofollow noreferrer"
                target="_blank"
                aria-label="Xでシェアする"
                onClick={(event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
                    window.open(event.currentTarget.href, 'SNS', 'width=1200, height=675, menubar=no, toolbar=no, scrollbars=yes');
                    return false;
                }}
            >
                <FontAwesomeIcon
                    className={styles.icon}
                    icon={faXTwitter}
                    title="X"
                    titleId="faXTwitter"
                    aria-hidden="true"
                />
            </a>
            <a
                className={`${styles.module} facebook`}
                href={`https://www.facebook.com/share.php?u=${'current-url'}`}
                rel="external noopener nofollow noreferrer"
                target="_blank"
                aria-label="Facebookでシェアする"
                onClick={(event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
                    window.open(event.currentTarget.href, 'SNS', 'width=1200, height=630, menubar=no, toolbar=no, scrollbars=yes');
                    return false;
                }}
            >
                <FontAwesomeIcon
                    className={styles.icon}
                    icon={faFacebookSquare}
                    title="Facebook"
                    titleId="faFacebookSquare"
                    aria-hidden="true"
                />
            </a>
        </>
    );
};

export default ShareButton;
