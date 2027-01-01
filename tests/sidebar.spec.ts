import { Page } from 'playwright';
import { test, expect } from '@playwright/test';

async function verifyLinkSidebar(page: Page, termTitle: string, expectedUrl: string) {
    const fullUrl = `${process.env.APP_URL + expectedUrl}`;
    const sidebar = page.locator('main + nav');
    const link = sidebar.getByRole('link', { name: new RegExp(termTitle, 'i') });
    await expect(link).toHaveAttribute('href', expectedUrl);
    await Promise.all([
        page.waitForURL(fullUrl),
        link.click()
    ]);
    expect(page.url()).toBe(fullUrl);

    const h1Element = await page.$('h1');
    const archiveTitle = await h1Element?.textContent();
    expect(archiveTitle).toBe(termTitle);
}

async function verifyNewTabLink(page: Page, ariaLabel: string, expectedUrl: string) {
    const link = page.getByRole('link', { name: ariaLabel });
    await expect(link).toHaveAttribute('href', expectedUrl);

    const [newPage] = await Promise.all([
        page.waitForEvent('popup'),
        link.click(),
    ]);
    const urlPattern = new RegExp(expectedUrl.replace('?', '\\?'));
    await expect(newPage).toHaveURL(urlPattern, { timeout: 15000 });
    const receivedUrl = new URL(newPage.url());
    receivedUrl.search = '';
    if (expectedUrl.startsWith('/')) {
        expect(receivedUrl.pathname).toBe(expectedUrl);
    } else {
        expect(receivedUrl.toString()).toBe(expectedUrl);
    }

    await newPage.close();
}

test.beforeEach(async ({ page }) => {
    const appUrl = process.env.APP_URL || 'http://localhost:3000';
    await page.goto(appUrl);
    await page.setViewportSize({ width: 1920, height: 1080 });
});

test('サイドバーが表示されている', async ({ page }) => {
    const sidebar = page.locator('main + nav');
    expect(sidebar).toBeTruthy();
});

test('カテゴリーリンクが正しいURLに遷移する', async ({ page }) => {
    await verifyLinkSidebar(page, 'overview', '/category/overview');
    await verifyLinkSidebar(page, 'solution', '/category/solution');
    await verifyLinkSidebar(page, 'research', '/category/research');
    await verifyLinkSidebar(page, 'thinking', '/category/thinking');
});

test('タグリンクが正しいURLに遷移する', async ({ page }) => {
    await verifyLinkSidebar(page, 'nextjs', '/tag/nextjs');
    await verifyLinkSidebar(page, 'typescript', '/tag/typescript');
    await verifyLinkSidebar(page, 'react', '/tag/react');
    await verifyLinkSidebar(page, 'tailwindcss', '/tag/tailwindcss');
});

test('おすすめ記事リンクが正しい記事に遷移する', async ({ page }) => {
    const selectionPosts = page.locator('h3:has-text("selection") + div a');
    const link = selectionPosts.first();
    const selectionTitle = await link.textContent();
    const href = await link.getAttribute('href');
    if (href) {
        const fullUrl = `${process.env.APP_URL + href}`;
        await Promise.all([
            page.waitForURL(fullUrl),
            link.click()
        ]);
        expect(page.url()).toBe(fullUrl);

        const h1Element = await page.$('h1');
        const postTitle = await h1Element?.textContent();
        expect(postTitle).toBe(selectionTitle);
    } else {
        throw new Error('The link does not have a href attribute.');
    }
});

test('各種リンク項目が新しいタブで正しいURLを開く', async ({ page }) => {
    await verifyNewTabLink(page, 'sketchbookを開く', 'https://sketchbook-220.netlify.app/');
    await verifyNewTabLink(page, 'Xをフォローする', 'https://x.com/webDesign0220');
    await verifyNewTabLink(page, 'RSSフィードを表示する', '/api/rss');
});

test('スティッキーナビがスクロールに応じて、表示・非表示を切り替える', async ({ page }) => {
    const stickyNavi = await page.$('.is-sticky');
    expect(stickyNavi).toBeFalsy();

    await page.evaluate(() => window.scrollBy(0, document.body.scrollHeight));
    await page.waitForSelector('.is-sticky');
    const stickyNaviAfterScroll = await page.$('.is-sticky');
    expect(stickyNaviAfterScroll).toBeTruthy();
});
