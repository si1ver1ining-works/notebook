import { Page } from 'playwright';
import { test, expect } from '@playwright/test';
import { APP_NAME, APP_DESCRIPTION } from '@/app/libs/constants';

type TransitionType = 'top-to-bottom' | 'bottom-to-bottom' | 'bottom-to-top';

interface PageMetaType {
    label: string;
    url: string;
    title: string;
    description: string;
    robots: string;
    canonical: string;
    og: Record<string, string>;
    twitter: Record<string, string>;
}

const retries = 3;
const appUrl = process.env.APP_URL || 'http://localhost:3000';

const checkMetaTags = async (page: Page, expected: PageMetaType) => {
    await page.waitForFunction(() => document.querySelector('title') !== null);
    const title = await page.title();
    expect(title).toBe(expected.title);

    const metaTags = [
        { selector: 'meta[name="description"]', expected: expected.description },
        { selector: 'meta[name="robots"]', expected: expected.robots },
        { selector: 'link[rel="canonical"]', expected: expected.canonical, attribute: 'href' },
        { selector: 'meta[property="og:title"]', expected: expected.og.title },
        { selector: 'meta[property="og:description"]', expected: expected.og.description },
        { selector: 'meta[property="og:url"]', expected: expected.og.url },
        { selector: 'meta[property="og:site_name"]', expected: expected.og.siteName },
        { selector: 'meta[property="og:image"]', expected: expected.og.image },
        { selector: 'meta[property="og:locale"]', expected: expected.og.locale },
        { selector: 'meta[property="og:type"]', expected: expected.og.type },
        { selector: 'meta[name="twitter:card"]', expected: expected.twitter.card },
        { selector: 'meta[name="twitter:title"]', expected: expected.twitter.title },
        { selector: 'meta[name="twitter:description"]', expected: expected.twitter.description },
        { selector: 'meta[name="twitter:image"]', expected: expected.twitter.image }
    ];

    for (const { selector, expected, attribute = 'content' } of metaTags) {
        await page.waitForFunction((selector) => document.querySelector(selector), selector);
        const content = await page.getAttribute(selector, attribute);
        expect(content).toBe(expected);
    }
};

const checkPrefixAfterTransition = async (page: Page, currentLabel: string, pattern: TransitionType) => {
    const nextPageMeta = getNextPage(currentLabel, pattern);
    if (nextPageMeta) {
        for (let i = 0; i < retries; i++) {
            try {
                await page.goto(nextPageMeta.url);
                await page.waitForLoadState('networkidle');
                const htmlPrefix = await page.getAttribute('html', 'prefix');
                expect(htmlPrefix).toBe(`og: https://ogp.me/ns# fb: https://ogp.me/ns/fb# ${nextPageMeta.og.type}: https://ogp.me/ns/${nextPageMeta.og.type}#`);
                break;
            } catch (error) {
                if (i === retries - 1) throw error;
            }
        }
    }
};

const getNextPage = (currentLabel: string, pattern: TransitionType): PageMetaType | undefined => {
    const filteredPages = pages.filter(p => p.label !== currentLabel);
    let nextPage: PageMetaType | undefined;

    switch (pattern) {
        case 'top-to-bottom':
            nextPage = filteredPages.find(p => p.label !== 'home');
            break;
        case 'bottom-to-bottom':
            nextPage = filteredPages.find(p => p.label !== 'home');
            break;
        case 'bottom-to-top':
            nextPage = filteredPages.find(p => p.label === 'home');
            break;
        default:
            nextPage = undefined;
    }

    return nextPage;
};

const pages: PageMetaType[] = [
    {
        label: 'home',
        url: appUrl,
        title: APP_NAME,
        description: APP_DESCRIPTION,
        robots: 'index, follow',
        canonical: appUrl,
        og: {
            title: APP_NAME,
            description: APP_DESCRIPTION,
            url: appUrl,
            siteName: APP_NAME,
            image: `${appUrl}/img/ogp.png`,
            locale: 'ja_JP',
            type: 'website',
        },
        twitter: {
            card: 'summary_large_image',
            title: APP_NAME,
            description: APP_DESCRIPTION,
            image: `${appUrl}/img/ogp.png`,
        },
    },
    {
        label: 'category(overview)',
        url: `${appUrl}/category/overview`,
        title: 'overview | category | notebook',
        description: 'カテゴリー「overview」の一覧ページです。',
        robots: 'noindex, follow',
        canonical: `${appUrl}/category/overview`,
        og: {
            title: 'overview',
            description: 'カテゴリー「overview」の一覧ページです。',
            url: `${appUrl}/category/overview`,
            siteName: APP_NAME,
            image: `${appUrl}/img/ogp.png`,
            locale: 'ja_JP',
            type: 'article',
        },
        twitter: {
            card: 'summary_large_image',
            title: 'overview',
            description: 'カテゴリー「overview」の一覧ページです。',
            image: `${appUrl}/img/ogp.png`,
        },
    },
    {
        label: 'post(paper-1)',
        url: `${appUrl}/post/paper-1`,
        title: '紙面１ | notebook',
        description: 'カテゴリー「solution」の紙面です。',
        robots: 'index, follow',
        canonical: `${appUrl}/post/paper-1`,
        og: {
            title: '紙面１',
            description: 'カテゴリー「solution」の紙面です。',
            url: `${appUrl}/post/paper-1`,
            siteName: APP_NAME,
            image: `${appUrl}/img/ogp.png`,
            locale: 'ja_JP',
            type: 'article',
        },
        twitter: {
            card: 'summary_large_image',
            title: '紙面１',
            description: 'カテゴリー「solution」の紙面です。',
            image: `${appUrl}/img/ogp.png`,
        },
    },
    {
        label: 'about',
        url: `${appUrl}/about`,
        title: 'about | notebook',
        description: 'ブログサイト「notebook」は、主にWeb技術に関する記事を扱います。ノートブックのようにラフで自由な使い方をコンセプトとしており、書き綴ることで形にしていくウェブサイトです。',
        robots: 'index, follow',
        canonical: `${appUrl}/about`,
        og: {
            title: 'about',
            description: 'ブログサイト「notebook」は、主にWeb技術に関する記事を扱います。ノートブックのようにラフで自由な使い方をコンセプトとしており、書き綴ることで形にしていくウェブサイトです。',
            url: `${appUrl}/about`,
            siteName: APP_NAME,
            image: `${appUrl}/img/ogp.png`,
            locale: 'ja_JP',
            type: 'article',
        },
        twitter: {
            card: 'summary_large_image',
            title: 'about',
            description: 'ブログサイト「notebook」は、主にWeb技術に関する記事を扱います。ノートブックのようにラフで自由な使い方をコンセプトとしており、書き綴ることで形にしていくウェブサイトです。',
            image: `${appUrl}/img/ogp.png`,
        },
    },
];

pages.forEach(pageMeta => {
    test.describe(pageMeta.label, () => {
        test.beforeEach(async ({ page }) => {
            await page.goto(pageMeta.url);
            await page.waitForLoadState('networkidle');
        });

        test('htmlタグのprefix属性値が正しく設定されている', async ({ page }) => {
            test.setTimeout(360000);
            
            for (let i = 0; i < retries; i++) {
                try {
                    const htmlPrefix = await page.getAttribute('html', 'prefix');
                    expect(htmlPrefix).toBe(`og: https://ogp.me/ns# fb: https://ogp.me/ns/fb# ${pageMeta.og.type}: https://ogp.me/ns/${pageMeta.og.type}#`);
                    break;
                } catch (error) {
                    if (i === retries - 1) throw error;
                    await page.waitForTimeout(1000);
                }
            }
        });
        
        test('メタデータが正しく設定されている', async ({ page }) => {
            await checkMetaTags(page, pageMeta);
        });

        test('ページ遷移時のprefix属性値が正しく更新されている', async ({ page }) => {
            test.setTimeout(360000);

            for (let i = 0; i < retries; i++) {
                try {
                    const htmlPrefix = await page.getAttribute('html', 'prefix');
                    expect(htmlPrefix).toBe(`og: https://ogp.me/ns# fb: https://ogp.me/ns/fb# ${pageMeta.og.type}: https://ogp.me/ns/${pageMeta.og.type}#`);
                    break;
                } catch (error) {
                    if (i === retries - 1) throw error;
                    await page.waitForTimeout(1000);
                }
            }
            
            const transitionPatterns: TransitionType[] = ['top-to-bottom', 'bottom-to-bottom', 'bottom-to-top'];

            for (const pattern of transitionPatterns) {
                await checkPrefixAfterTransition(page, pageMeta.label, pattern);
            }
        });
    });
});

test.describe('not-found', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(`${appUrl}/nonexistent-page`);
    });

    test('404ページのメタデータが正しく設定されている', async ({ page }) => {
        const title = await page.title();
        expect(title).toBe('404 Not Found | notebook');

        const description = await page.getAttribute('meta[name="description"]', 'content');
        expect(description).toBe('お探しのページは見つかりませんでした。');

        const robots = await page.getAttribute('meta[name="robots"]', 'content');
        expect(robots).toContain('noindex');
    });
});
