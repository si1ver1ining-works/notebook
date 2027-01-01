import { Page } from 'playwright';
import { test, expect } from '@playwright/test';
import { APP_NAME } from '@/app/libs/constants';

async function openDrawer(page: Page) {
    await page.waitForLoadState('networkidle');
    const openButton = page.getByRole('button', { name: 'ドロワーメニューを開く' });
    await openButton.click();
    await page.waitForTimeout(1000);
    await page.waitForFunction(() => document.querySelector('#drawer-modal.is-open'));
}

async function closeDrawer(page: Page) {
    const closeButton = page.getByRole('button', { name: 'ドロワーメニューを閉じる' });
    await closeButton.click();
    await page.waitForTimeout(1000);
    await page.waitForFunction(() => document.querySelector('#drawer-modal:not(.is-open)'));
}

async function getActiveElement(page: Page) {
    return await page.evaluateHandle(() => document.activeElement);
}

async function getActiveAttribute(page: Page, attribute: string) {
    return await page.evaluate((attribute) => document.activeElement ? document.activeElement.getAttribute(attribute) : null, attribute);
}

async function verifyLink(page: Page, name: string, expectedUrl: string) {
    const fullUrl = `${process.env.APP_URL + expectedUrl}`;
    await page.waitForFunction(() => document.querySelector('link') !== null);
    const link = page.getByRole('link', { name: name });
    await expect(link).toHaveAttribute('href', expectedUrl);
    await Promise.all([
        page.waitForURL(fullUrl, { waitUntil: 'networkidle' }),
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

async function checkFocusedAttribute(page: Page, expectedAttribute: string, key = 'Tab') {
    await page.keyboard.press(key);
    const focusedAttribute = await getActiveAttribute(page, 'type');
    expect(focusedAttribute).toBe(expectedAttribute);
}

async function checkFocusedLinks(page: Page, key = 'Tab') {
    let expectedLinks = ['/', '/category/overview', '/category/solution', '/category/research', '/category/thinking', '/about'];
    if (key === 'Shift+Tab') {
        expectedLinks = [...expectedLinks].reverse();
    }
    for (let i = 0; i < expectedLinks.length; i++) {
        await page.keyboard.press(key);
        const focusedElement = await getActiveElement(page);
        const focusedLink = await focusedElement.evaluate((node: Element) => node?.getAttribute('href'));
        expect(focusedLink).toBe(expectedLinks[i]);
    }
}

test.beforeEach(async ({ page }) => {
    const appUrl = process.env.APP_URL || 'http://localhost:3000';
    await page.goto(appUrl);
    await page.waitForLoadState('networkidle');
    await page.setViewportSize({ width: 375, height: 667 });
    await openDrawer(page);
});

test('ドロワーメニューを開閉する', async ({ page }) => {
    const drawerModalOpen = await page.$('#drawer-modal.is-open');
    expect(drawerModalOpen).toBeTruthy();

    const navLinks = await page.$$('#drawer-modal a');
    expect(navLinks.length).toBeGreaterThan(0);

    await closeDrawer(page);
    const drawerModalClose = await page.$('#drawer-modal:not(.is-open)');
    expect(drawerModalClose).toBeTruthy();

    const activeElementAriaLabel = await getActiveAttribute(page, 'aria-label');
    expect(activeElementAriaLabel).toBe('ドロワーメニューを開く');
});

test('ドロワーメニュー内のサイト内検索が正しく機能する', async ({ page }) => {
    await verifySearchResults(page, '紙面');
});

test('ドロワーメニュー内のサイト内検索が正しく機能する（該当なし）', async ({ page }) => {
    await verifySearchResults(page, 'nonexistent');
});

test('ドロワーメニュー内の検索フォームが空の場合にトップページを表示する', async ({ page }) => {
    await verifySearchResults(page, '');
});

test('ドロワーメニュー内のナビゲーションリンクが正しくリンクする', async ({ page }) => {
    await verifyLink(page, 'about', '/about');

    const image = page.getByRole('img', { name: 'notebookイラスト' });
    expect(image).toBeTruthy();
});

test('ドロワーメニュー内の各種キーボード操作が機能する', async ({ page }) => {
    await checkFocusedAttribute(page, 'search');
    await checkFocusedAttribute(page, 'button', 'Shift+Tab');

    await page.keyboard.press('Escape');
    await page.waitForTimeout(1000);
    await page.waitForFunction(() => document.querySelector('#drawer-modal:not(.is-open)'));
});

test('ドロワーメニュー内のTabキー操作とフォーカスループが機能する', async ({ page }) => {
    await checkFocusedAttribute(page, 'search');
    await checkFocusedAttribute(page, 'submit');
    await checkFocusedLinks(page);
    await checkFocusedAttribute(page, 'button');
    await checkFocusedAttribute(page, 'search');
});

test('ドロワーメニュー内のShift+Tabキー操作とフォーカスループが機能する', async ({ page }) => {
    await checkFocusedLinks(page, 'Shift+Tab');
    await checkFocusedAttribute(page, 'submit', 'Shift+Tab');
    await checkFocusedAttribute(page, 'search', 'Shift+Tab');
    await checkFocusedAttribute(page, 'button', 'Shift+Tab');
    await checkFocusedLinks(page, 'Shift+Tab');
});
