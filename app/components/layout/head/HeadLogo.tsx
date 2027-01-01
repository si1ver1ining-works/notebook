import Link from 'next/link';
import Image from 'next/image';
import Script from 'next/script';
import { Ubuntu } from 'next/font/google';
import React from 'react';
import { APP_NAME } from '@/app/libs/constants';
import styles from '@/app/styles/modules/components/layout/head/HeadLogo.module.scss';

const ubuntu = Ubuntu({
    weight: '400',
    subsets: ['latin'],
    preload: true,
    adjustFontFallback: false
});

interface HeadLogoType {
    pathname: string;
}

const HeadLogo = ({ pathname }: HeadLogoType) => {
    const Tag = pathname === '/' ? 'h1' : 'div';
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Organization",
        "url": process.env.NEXT_PUBLIC_APP_URL,
        "logo": `${process.env.NEXT_PUBLIC_APP_URL}/img/logo.svg`,
        "name": APP_NAME
    };

    return (
        <>
            <Script
                type="application/ld+json"
                id="json-ld-logo"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />        
            <Tag className={styles.module}>
                <Link className={styles.link} href="/">
                    <span className={styles.image}>
                        <Image
                            src="/img/logo.svg"
                            width="30"
                            height="30"
                            alt={APP_NAME}
                            aria-hidden="true"
                        />
                    </span>
                    <span className={`${styles.text} ${ubuntu.className}`} lang="en">{APP_NAME}</span>
                </Link>
            </Tag>
        </>
    );
};

export default HeadLogo;
