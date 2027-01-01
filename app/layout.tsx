import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { Noto_Sans_JP } from 'next/font/google';
import React from 'react';
import '@fortawesome/fontawesome-svg-core/styles.css';
import { config } from '@fortawesome/fontawesome-svg-core';
import { APP_NAME, APP_DESCRIPTION } from './libs/constants';
import { getAllCategories } from './libs/api';
import { fetchSideCategories, fetchSideTags, fetchSideSelections } from './libs/fetcher';
import Page from './components/layout/page/Page';
import GoogleAnalytics from './components/GoogleAnalytics';
import './globals.css';
import './styles/common.scss';

export interface PropsType {
    children: React.ReactNode;
}

config.autoA11y = true;
config.autoAddCss = false;
const notoSansJP = Noto_Sans_JP({
    weight: ['400', '700'],
    subsets: ['latin'],
    preload: true,
    adjustFontFallback: false
});

export const metadata: Metadata = {
    metadataBase: new URL(process.env.APP_URL || 'http://localhost:3000'),
    title: {
        template: `%s | ${APP_NAME}`,
        default: APP_NAME
    },
    description: APP_DESCRIPTION,
    robots: {
        index: true,
        follow: true
    },
    alternates: {
        canonical: process.env.APP_URL
    },
    openGraph: {
        title: APP_NAME,
        description: APP_DESCRIPTION,
        url: process.env.APP_URL,
        siteName: APP_NAME,
        images: ['/img/ogp.png'],
        locale: 'ja_JP',
        type: 'website'
    },
    other: {
        'format-detection': 'telephone=no,email=no,address=no'
    }
};

export default async function RootLayout({ children }: PropsType) {
    const headersList = await headers();
    const type = headersList.get('x-type') ?? 'website'; // ミドルウェア
    
    const naviCategories = await getAllCategories();
    const sideCategories = await fetchSideCategories();
    const sideTags = await fetchSideTags();
    const sideSelections = await fetchSideSelections();

    return (
        <html
            lang="ja"
            prefix={`og: https://ogp.me/ns# fb: https://ogp.me/ns/fb# ${type}: https://ogp.me/ns/${type}#`}
            suppressHydrationWarning={true}
        >
            <body className={notoSansJP.className}>
                <Page
                    naviCategories={naviCategories}
                    sideCategories={sideCategories}
                    sideTags={sideTags}
                    sideSelections={sideSelections}
                >{children}</Page>
                {!!process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID && (
                    <GoogleAnalytics trackingId={process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID} />
                )}
            </body>
        </html>
    );
}
