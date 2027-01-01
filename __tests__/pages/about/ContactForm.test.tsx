import React, { useActionState } from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react';
import ContactForm from '@/app/(pages)/about/ContactForm';

jest.mock('react', () => ({
    ...jest.requireActual('react'),
    useActionState: jest.fn()
}));

jest.mock('@/app/(pages)/about/actions', () => ({
    contact: jest.fn()
}));

describe('ContactForm', () => {
    afterEach(() => {
        jest.resetAllMocks();
    });

    test('フォームを正しくレンダリングする', () => {
        const consoleError = jest.spyOn(console, 'error').mockImplementation((...args) => {
            if (typeof args[0] === 'string' && !args[0].includes('Warning: Invalid value for prop `action` on <form> tag.')) {
                console.error(...args);
            }
        });
        
        (useActionState as jest.Mock).mockReturnValue([null, jest.fn(), false]);
        const { getByPlaceholderText, getByLabelText } = render(<ContactForm />);
        
        expect(getByPlaceholderText('例：山田 太郎')).toBeInTheDocument();
        expect(getByPlaceholderText('例：sample@example.com')).toBeInTheDocument();
        expect(getByPlaceholderText('メッセージを入力してください。')).toBeInTheDocument();
        expect(getByLabelText('お問い合わせ内容を送信する')).toBeInTheDocument();

        consoleError.mockRestore();
    });

    test('フィールドが空でフォームが送信されたときにエラーを表示する', async () => {
        const consoleError = jest.spyOn(console, 'error').mockImplementation((...args) => {
            if (typeof args[0] === 'string' && !args[0].includes('Error: Not implemented: HTMLFormElement.prototype.requestSubmit')) {
                console.error(...args);
            }
        });
        
        (useActionState as jest.Mock).mockReturnValue([null, jest.fn(), false]);
        const { getByLabelText, getAllByRole } = render(<ContactForm />);
        
        const submitButton = getByLabelText('お問い合わせ内容を送信する');
        fireEvent.click(submitButton);
        await waitFor(() => {
            expect(getAllByRole('alert')).toHaveLength(3);
        });

        consoleError.mockRestore();
    });

    test('送信中にボタンが無効化される', async () => {
        (useActionState as jest.Mock).mockReturnValue([null, jest.fn(), false]);
        const { getByLabelText } = render(<ContactForm />);
        
        const submitButton = getByLabelText('お問い合わせ内容を送信する').querySelector('input[type="submit"]');
        if (submitButton) {
            const form = submitButton.closest('form');
            if (form) {
                fireEvent.submit(form);
                await waitFor(() => {
                    expect(submitButton).toBeDisabled();
                });
            }
        }
    });
    
    test('送信が完了した後にボタンが有効化される', async () => {
        const mockAction = jest.fn();
        (useActionState as jest.Mock).mockReturnValue([null, mockAction, false]);
        const { getByLabelText, rerender } = render(<ContactForm />);
        
        const submitButton = getByLabelText('お問い合わせ内容を送信する').querySelector('input[type="submit"]');
        if (submitButton) {
            const form = submitButton.closest('form');
            if (form) {
                fireEvent.submit(form);
                await waitFor(() => {
                    expect(submitButton).toBeDisabled();
                });

                const lastResult = {
                    status: 'success',
                    response: 'メッセージは正常に送信されました。'
                };
                (useActionState as jest.Mock).mockReturnValue([lastResult, mockAction, false]);
                rerender(<ContactForm />);

                await waitFor(() => {
                    expect(submitButton).not.toBeDisabled();
                });
            }
        }
    });
    
    test('送信が成功した後に成功メッセージを表示する',() => {
        const lastResult = {
            response: 'メッセージは正常に送信されました。'
        };
        (useActionState as jest.Mock).mockReturnValue([lastResult, jest.fn(), false]);
        const { getByText } = render(<ContactForm />);

        const message = getByText('メッセージは正常に送信されました。');
        expect(message).toHaveClass('is-success');
    });

    test('送信が失敗した後にエラーメッセージを表示する', () => {
        const lastResult = {
            response: 'メッセージの送信に失敗しました。'
        };
        (useActionState as jest.Mock).mockReturnValue([lastResult, jest.fn(), false]);
        const { getByText } = render(<ContactForm />);

        const message = getByText('メッセージの送信に失敗しました。');
        expect(message).toHaveClass('is-error');
    });
});
