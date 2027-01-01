import { Page } from 'playwright';
import { test, expect } from '@playwright/test';

const fieldNames: { [fieldName: string]: string } = {
    name: 'お名前',
    email: 'メールアドレス',
    message: 'メッセージ'
};
const defaultFields = {
    name: 'テストユーザー',
    email: 'test@example.com',
    message: 'これはテストメッセージです。'
};

async function fillAndSubmitContact(page: Page, fields: { [fieldName: string]: string } = defaultFields) {
    await page.waitForLoadState('domcontentloaded');
    
    for (const [fieldName, label] of Object.entries(fields)) {
        const input = page.getByRole('textbox', { name: new RegExp(fieldNames[fieldName]) });
        await input.evaluate((el: HTMLInputElement | HTMLTextAreaElement, inputValue) => {
            el.value = inputValue
        }, label);
    }
    const submitButton = page.getByRole('button', { name: '送信' });
    await submitButton.click();
}

async function verifyAlertMessage(page: Page, expectedMessage: string) {
    const alertExists = await page.waitForFunction((expected) => {
        const alerts = Array.from(document.querySelectorAll('[role="alert"][aria-live="polite"]'));
        return alerts.some(alert => alert.textContent === expected);
    }, expectedMessage);
    expect(alertExists).toBeTruthy();
}

test.beforeEach(async ({ page }) => {
    await page.goto(`${process.env.APP_URL}/about`);
    await page.setViewportSize({ width: 1920, height: 1080 });
});

test('コンタクトフォームが存在する', async ({ page }) => {
    const formElement = page.getByRole('form', { name: 'contact' });
    expect(formElement).toBeTruthy();
});

test('全てのフィールドを適切に入力して送信すると、成功メッセージが表示される', async ({ page }) => {
    await fillAndSubmitContact(page, {
        ...defaultFields
    });
    const successMessage = await page.textContent('.is-success');
    expect(successMessage).toBe('メッセージは正常に送信されました。');
});

test('フォームを送信した後に、テキストエリアがリセットされる', async ({ page }) => {
    await fillAndSubmitContact(page, {
        ...defaultFields
    });
    const textareaInput = page.getByRole('textbox', { name: new RegExp(fieldNames.message) });
    const textareaContent = await textareaInput.textContent();
    expect(textareaContent).toBe('');
});

test('空のお名前を送信すると、エラーメッセージが表示される', async ({ page }) => {
    await fillAndSubmitContact(page, {
        ...defaultFields,
        name: ''
    });
    await verifyAlertMessage(page, 'お名前は必須です。');
});

test('最大文字数を超えるお名前を送信すると、エラーメッセージが表示される', async ({ page }) => {
    let longName = 'a'.repeat(101);
    await fillAndSubmitContact(page, {
        ...defaultFields,
        name: longName
    });
    await verifyAlertMessage(page, 'お名前は最大100文字までです。');
});

test('空のメールアドレスを送信すると、エラーメッセージが表示される', async ({ page }) => {
    await fillAndSubmitContact(page, {
        ...defaultFields,
        email: ''
    });
    await verifyAlertMessage(page, 'メールアドレスは必須です。');
});

test('無効なメールアドレスを送信すると、エラーメッセージが表示される', async ({ page }) => {
    await fillAndSubmitContact(page, {
        ...defaultFields,
        email: 'invalid email'
    });
    await verifyAlertMessage(page, 'メールアドレスの形式が正しくありません。');
});

test('最大文字数を超えるメールアドレスを送信すると、エラーメッセージが表示される', async ({ page }) => {
    const longUserName = 'a'.repeat(256);
    const longEmail = `${longUserName}@example.com`;
    await fillAndSubmitContact(page, {
        ...defaultFields,
        email: longEmail
    });
    await verifyAlertMessage(page, 'メールアドレスは最大255文字までです。');
});

test('空のメッセージを送信すると、エラーメッセージが表示される', async ({ page }) => {
    await fillAndSubmitContact(page, {
        ...defaultFields,
        message: ''
    });
    await verifyAlertMessage(page, 'メッセージは必須です。');
});

test('最大文字数を超えるメッセージを送信すると、エラーメッセージが表示される', async ({ page }) => {
    const longMessage = 'a'.repeat(1001);
    await fillAndSubmitContact(page, {
        ...defaultFields,
        message: longMessage
    });
    await verifyAlertMessage(page, 'メッセージは最大1000文字までです。');
});
