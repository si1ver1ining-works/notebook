import { Page } from 'playwright';
import { test, expect } from '@playwright/test';

const retries = 3;

async function verifyLinkArchive(page: Page, selector: string) {
    const appUrl = process.env.APP_URL || 'http://localhost:3000';
    const link = page.locator(selector).first();
    const expectedTitle = await link.textContent();
    const expectedUrl = await link.getAttribute('href');
    const fullUrl = `${appUrl + expectedUrl}`;
    await Promise.all([
        page.waitForURL(fullUrl),
        link.click()
    ]);
    expect(page.url()).toBe(fullUrl);

    const h1Element = await page.$('h1');
    const archiveTitle = await h1Element?.textContent();
    expect(archiveTitle).toBe(expectedTitle);
}

async function isVisibleElement(page: Page) {
    const pagination = page.locator('main nav');
    return await pagination.isVisible();
}

test.beforeEach(async ({ page }) => {
    const appUrl = process.env.APP_URL || 'http://localhost:3000';
    await page.goto(appUrl);
    await page.waitForLoadState('networkidle');
    await page.setViewportSize({ width: 1920, height: 1080 });
});

test('1ページ内に1個以上10個以下の記事が表示されている', async ({ page }) => {
    await page.waitForSelector('main ul:not(nav ul) a[href^="/post/"]');
    const posts = await page.$$('main ul:not(nav ul) a[href^="/post/"]');
    expect(posts.length).toBeGreaterThanOrEqual(1);
    expect(posts.length).toBeLessThanOrEqual(10);
});

test('記事が存在しない場合、適切なメッセージが表示される', async ({ page }) => {
    const posts = await page.$$('main ul:not(nav ul) a[href^="/post/"]');
    if (posts.length === 0) { // 記事が存在しない一覧ページは用意していないため仕様として記述
        await page.waitForSelector('h1 + p');
        const noPostsMessage = await page.$('h1 + p');
        const message = await noPostsMessage?.textContent();
        expect(message).toBe('記事が見つかりませんでした。');
    }
});

test('カテゴリーが存在しない場合、適切なメッセージが表示される', async ({ page }) => {
    const nonexistentUrl = `${process.env.APP_URL}/category/nonexistent-category`;
    for (let i = 0; i < retries; i++) {
        try {
            await page.goto(nonexistentUrl);
            await page.waitForLoadState('networkidle');

            await page.waitForSelector('h1 + p');
            const noCategoryMessage = await page.$('h1 + p');
            const message = await noCategoryMessage?.textContent();
            expect(message).toBe('該当するカテゴリーが見つかりませんでした。');
            break;
        } catch (error) {
            if (i === retries - 1) throw error;
            await page.waitForTimeout(1000);
        }
    }
});

test('タグが存在しない場合、適切なメッセージが表示される', async ({ page }) => {
    const nonexistentUrl = `${process.env.APP_URL}/tag/nonexistent-tag`;
    for (let i = 0; i < retries; i++) {
        try {
            await page.goto(nonexistentUrl);
            await page.waitForLoadState('networkidle');

            await page.waitForSelector('h1 + p');
            const noTagMessage = await page.$('h1 + p');
            const message = await noTagMessage?.textContent();
            expect(message).toBe('該当するタグが見つかりませんでした。');
            break;
        } catch (error) {
            if (i === retries - 1) throw error;
            await page.waitForTimeout(1000);
        }
    }
});

test('記事リンクが正しいURLに遷移する', async ({ page }) => {
    const posts = await page.$$('main ul:not(nav ul) a[href^="/post/"]');
    const link = posts[0];
    const h2Element = await link.$('h2');
    const archivePostTitle = h2Element ? await h2Element.textContent() : '';
    const href = await link.getAttribute('href');
    if (href) {
        const fullUrl = `${process.env.APP_URL + href}`;
        await Promise.all([
            page.waitForURL(fullUrl),
            link.click()
        ]);
        expect(page.url()).toBe(fullUrl);

        await page.waitForSelector('h1');
        const h1Element = await page.$('h1');
        const postTitle = await h1Element?.textContent();
        expect(postTitle).toBe(archivePostTitle);
    } else {
        throw new Error('The link does not have a href attribute.');
    }
});

test('カテゴリーリンクが正しいURLに遷移する', async ({ page }) => {
    await verifyLinkArchive(page, 'main ul:not(nav ul) a[href^="/category/"]');
});

test('タグリンクが正しいURLに遷移する', async ({ page }) => {
    await verifyLinkArchive(page, 'main ul:not(nav ul) a[href^="/tag/"]');
});

test('ページネーションが表示されている', async ({ page }) => {
    await page.waitForTimeout(500);
    await page.waitForSelector('main nav');
    const isPaginationVisible = await isVisibleElement(page);
    expect(isPaginationVisible).toBe(true);
});
