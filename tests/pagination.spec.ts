import { Page } from 'playwright';
import { test, expect } from '@playwright/test';
import { APP_NAME } from '@/app/libs/constants';

async function verifyLinkPagination(page: Page, ariaLabel: string, expectedTitle: string) {
    const appUrl = process.env.APP_URL || 'http://localhost:3000';
    const link = page.locator(`a[aria-label="${ariaLabel}"]`);
    const expectedUrl = await link.getAttribute('href');
    const fullUrl = new URL(appUrl + expectedUrl).toString();
    await link.click();
    await page.waitForURL(fullUrl, { timeout: 10000 });
    await expect(page).toHaveURL(fullUrl);

    const pageParam = new URL(fullUrl).searchParams.get('page');
    const pagination = page.locator('main nav');
    const currentPage = await pagination.locator('[aria-current="page"]').textContent();
    if (currentPage === '1') {
        expect(pageParam).toBe(null);
    } else {
        expect(pageParam).toBe(currentPage);
    }

    const h1Element = page.locator('h1');
    const archiveTitle = await h1Element.textContent();
    expect(archiveTitle).toBe(expectedTitle);
}

async function testPagination(page: Page, expectedTitle: string) {
    const paginationLabels = [
        '次のページを表示する',
        '前のページを表示する',
        '最後のページを表示する',
        '最初のページを表示する'
    ];
    for (const label of paginationLabels) {
        await verifyLinkPagination(page, label, expectedTitle);
    }
}

test.beforeEach(async ({ page }) => {
    const appUrl = process.env.APP_URL || 'http://localhost:3000';
    await page.goto(appUrl);
    await page.setViewportSize({ width: 1920, height: 1080 });
});

test('ページネーションのリンクが正しく機能する（トップページ）', async ({ page }) => {
    const siteName = APP_NAME;
    await testPagination(page, siteName);
});

test('ページネーションのリンクが正しく機能する（カテゴリーページ）', async ({ page }) => {
    const categoryName = 'overview';
    const categoryUrl = `${process.env.APP_URL}/category/${categoryName}`;
    await page.goto(categoryUrl);
    await testPagination(page, categoryName);
});

test('ページネーションのリンクが正しく機能する（タグページ）', async ({ page }) => {
    const tagName = 'typescript';
    const tagUrl = `${process.env.APP_URL}/tag/${tagName}`;
    await page.goto(tagUrl);
    await testPagination(page, tagName);
});

test('ページネーションのリンクが正しく機能する（検索結果ページ）', async ({ page }) => {
    const searchName = '紙面';
    const searchUrl = `${process.env.APP_URL}/search?keyword=${searchName}`;
    await page.goto(searchUrl);
    await testPagination(page, searchName);
});
