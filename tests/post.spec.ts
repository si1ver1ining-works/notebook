import { Page, Locator } from 'playwright';
import { test, expect } from '@playwright/test';

let textareaInput: Locator;

async function verifyLinkPost(page: Page, ariaLabel: string) {
    const appUrl = process.env.APP_URL || 'http://localhost:3000';
    const article = page.getByRole('article');
    const link = article.getByRole('link', { name: ariaLabel });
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

async function fillAndSubmitComment(page: Page, comment: string) {
    textareaInput = page.getByRole('textbox', { name: /コメントを入力してください。/ });
    const submitButton = page.getByRole('button', { name: '送信' });
    await textareaInput.evaluate((textarea: HTMLTextAreaElement, value) => {
        textarea.value = value;
    }, comment);
    await submitButton.click();
}

async function verifyAlertMessage(page: Page, expectedMessage: string) {
    const alert = '[role="alert"][aria-live="polite"]';
    await page.waitForSelector(alert);    
    const errorMessage = await page.evaluate((alert) => {
        const errorMessageElement = document.querySelector(alert);
        return errorMessageElement?.textContent;
    }, alert);
    expect(errorMessage).toBe(expectedMessage);
}

test.beforeEach(async ({ page }) => {
    await page.goto(`${process.env.APP_URL}/post/paper-1`);
    await page.setViewportSize({ width: 1920, height: 1080 });
});

test('記事のタイトルが正しい', async ({ page }) => {
    const h1Element = await page.$('h1');
    const postTitle = await h1Element?.textContent();
    expect(postTitle).toBe('紙面１');
});

test('カテゴリーリンクが正しいURLに遷移する', async ({ page }) => {
    await verifyLinkPost(page, 'カテゴリー「solution」');
});

test('タグリンクが正しいURLに遷移する', async ({ page }) => {
    await verifyLinkPost(page, 'タグ「javascript」');
});

test.describe('SNSシェア', () => {
    let XLink: Locator;
    let facebookLink: Locator;
    test.beforeEach(async ({ page }) => {
        XLink = page.getByRole('link', { name: 'Xでシェアする' });
        facebookLink = page.getByRole('link', { name: 'Facebookでシェアする' });
    });

    test('リンクが存在する', async () => {
        expect(XLink).toBeTruthy();
        expect(facebookLink).toBeTruthy();
    });

    test('リンクが正しいURLに遷移する', async () => {
        const XUrl = await XLink?.getAttribute('href');
        expect(XUrl).toBe('https://x.com/share?url=current-url&via=webDesign0220&related=webDesign0220&text=title');

        const facebookUrl = await facebookLink?.getAttribute('href');
        expect(facebookUrl).toBe('https://www.facebook.com/share.php?u=current-url');
    });

    test('リンクが新しいタブで開く', async () => {
        const XTarget = await XLink?.getAttribute('target');
        expect(XTarget).toBe('_blank');

        const facebookTarget = await facebookLink?.getAttribute('target');
        expect(facebookTarget).toBe('_blank');
    });
});

test.describe('comment', () => {
    test('コメントフォームが存在する', async ({ page }) => {
        const formElement = page.getByRole('form', { name: 'comment' });
        expect(formElement).toBeTruthy();
    });

    test('コメントを送信した後に、成功メッセージが表示される', async ({ page }) => {
        await fillAndSubmitComment(page, 'これはテストコメントです。')
        const successMessage = await page.textContent('.is-success');
        expect(successMessage).toBe('メッセージは正常に送信されました。');
    });

    test('コメントを送信した後に、テキストエリアがリセットされる', async ({ page }) => {
        await fillAndSubmitComment(page, 'これはテストコメントです。')
        const textareaContent = await textareaInput.textContent();
        expect(textareaContent).toBe('');
    });

    test('空のコメントを送信すると、エラーメッセージが表示される', async ({ page }) => {
        await fillAndSubmitComment(page, '')
        await verifyAlertMessage(page, 'メッセージは必須です。');
    });

    test('最大文字数を超えるコメントを送信すると、エラーメッセージが表示される', async ({ page }) => {
        let longComment = 'a'.repeat(1001);
        await fillAndSubmitComment(page, longComment);
        await verifyAlertMessage(page, 'メッセージは最大1000文字までです。');
    });
});
