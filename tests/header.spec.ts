import { Page } from 'playwright';
import { test, expect } from '@playwright/test';
import { APP_NAME } from '@/app/libs/constants';

type RoleType = 'link' | 'searchbox' | 'button';

async function verifyLinkHeader(page: Page, name: string, expectedUrl: string) {
    const fullUrl = `${process.env.APP_URL + expectedUrl}`;
    const header = page.getByRole('banner');
    const link = header.getByRole('link', { name });
    await expect(link).toHaveAttribute('href', expectedUrl);
    await Promise.all([
        page.waitForURL(fullUrl),
        link.click()
    ]);
    expect(page.url()).toBe(fullUrl);
}

async function verifySearchResults(page: Page, searchQuery: string) {
    const encodedSearchQuery = encodeURIComponent(searchQuery);
    const appUrl = process.env.APP_URL || 'http://localhost:3000';
    const fullUrl = searchQuery === '' ? appUrl : `${appUrl}/search?keyword=${encodedSearchQuery}`;
    const searchInput = page.getByRole('searchbox');
    await searchInput.fill(searchQuery);
    await searchInput.press('Enter');
    await page.waitForURL(fullUrl);
    expect(page.url().replace(/\/$/, '')).toBe(fullUrl.replace(/\/$/, ''));

    const h1Element = await page.$('h1');
    const archiveTitle = await h1Element?.textContent();
    expect(archiveTitle).toBe(searchQuery === '' ? APP_NAME : searchQuery);

    if (searchQuery === 'nonexistent') {
        await page.waitForSelector('h1 + p');
        const noResultsText = await page.$('h1 + p');
        const noResultsTextContent = await noResultsText?.textContent();
        expect(noResultsTextContent).toBe('記事が見つかりませんでした。');
    }
}

async function isVisibleRole(page: Page, role: RoleType, name: string) {
    const element = page.getByRole(role, { name: name });
    return await element.isVisible();
}

test.beforeEach(async ({ page }) => {
    const appUrl = process.env.APP_URL || 'http://localhost:3000';
    await page.goto(appUrl);
    await page.setViewportSize({ width: 1920, height: 1080 });
});

test('ヘッダーコンポーネントがページ上に存在する', async ({ page }) => {
    const header = page.getByRole('banner');
    expect(header).toBeTruthy();
});

test('ロゴリンクが存在し、ホームページに正しくリンクする', async ({ page }) => {
    await verifyLinkHeader(page, APP_NAME, '/');
});

test('ナビゲーションリンクが存在し、各々のリンクが正しいページにリンクする', async ({ page }) => {
    await verifyLinkHeader(page, 'blog', '/');
    await verifyLinkHeader(page, 'about', '/about');
});

test('サイト内検索が正しく機能する', async ({ page }) => {
    await verifySearchResults(page, '紙面');
});

test('サイト内検索が正しく機能する（該当なし）', async ({ page }) => {
    await verifySearchResults(page, 'nonexistent');
});

test('検索フォームが空の場合にトップページを表示する', async ({ page }) => {
    await verifySearchResults(page, '');
});

test('テーマ切り替えボタンが正しく機能する', async ({ page }) => {
    const themeSwitch = page.getByRole('button', { name: /ダークモードに切り替える|ライトモードに切り替える/ });
    const initialTheme = await page.getAttribute('html', 'data-theme');

    await themeSwitch.click();
    const finalTheme = await page.getAttribute('html', 'data-theme');
    expect(finalTheme).not.toBe(initialTheme);
});

test('デスクトップサイズのビューポートでは、ドロワーボタンが非表示になる', async ({ page }) => {
    const isDrawerButtonVisible = await isVisibleRole(page, 'button', 'ドロワーメニューを開く');
    expect(isDrawerButtonVisible).toBe(false);
});

test.describe('モバイルサイズのビューポート', () => {
    test.beforeEach(async ({ page }) => {
        await page.setViewportSize({ width: 375, height: 667 });
    });

    test('ナビゲーションリンクが非表示になる', async ({ page }) => {
        const isBlogLinkVisible = await isVisibleRole(page, 'link', 'blog');
        expect(isBlogLinkVisible).toBe(false);

        const isAboutLinkVisible = await isVisibleRole(page, 'link', 'about');
        expect(isAboutLinkVisible).toBe(false);
    });

    test('サイト内検索フォームが非表示になる', async ({ page }) => {
        const isSearchBoxVisible = await isVisibleRole(page, 'searchbox', '');
        expect(isSearchBoxVisible).toBe(false);
    });

    test('ドロワーボタンを表示する', async ({ page }) => {
        const isDrawerButtonVisible = await isVisibleRole(page, 'button', 'ドロワーメニューを開く');
        expect(isDrawerButtonVisible).toBe(true);
    });
});
