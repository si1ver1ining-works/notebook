import React, { useActionState } from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react';
import CommentForm from '@/app/(pages)/post/[slug]/CommentForm';

jest.mock('react', () => ({
    ...jest.requireActual('react'),
    useActionState: jest.fn()
}));

jest.mock('@/app/(pages)/post/[slug]/actions', () => ({
    comment: jest.fn()
}));

describe('CommentForm', () => {
    const slug = 'test-slug';
    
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
        const { getByPlaceholderText, getByLabelText } = render(<CommentForm slug={slug} />);
        
        expect(getByPlaceholderText('コメントを入力してください。')).toBeInTheDocument();
        expect(getByLabelText('コメント内容を送信する')).toBeInTheDocument();

        consoleError.mockRestore();
    });

    test('テキストエリアが空でフォームが送信されたときにエラーを表示する', async () => {
        const consoleError = jest.spyOn(console, 'error').mockImplementation((...args) => {
            if (typeof args[0] === 'string' && !args[0].includes('Error: Not implemented: HTMLFormElement.prototype.requestSubmit')) {
                console.error(...args);
            }
        });
        
        (useActionState as jest.Mock).mockReturnValue([null, jest.fn(), false]);
        const { getByLabelText, getByRole } = render(<CommentForm slug={slug} />);
        
        const submitButton = getByLabelText('コメント内容を送信する');
        fireEvent.click(submitButton);
        await waitFor(() => {
            expect(getByRole('alert')).toBeInTheDocument();
        });

        consoleError.mockRestore();
    });

    test('送信中にボタンが無効化される', async () => {
        (useActionState as jest.Mock).mockReturnValue([null, jest.fn(), false]);
        const { getByLabelText } = render(<CommentForm slug={slug} />);
        
        const submitButton = getByLabelText('コメント内容を送信する').querySelector('input[type="submit"]');
        if (submitButton) {
            const form = submitButton.closest('form');
            if (form) {
                fireEvent.submit(form);
                expect(submitButton).toBeDisabled();
            }
        }
    });

    test('送信が完了した後にボタンが有効化される', async () => {
        const mockAction = jest.fn();
        (useActionState as jest.Mock).mockReturnValue([null, mockAction, false]);
        const { getByLabelText, rerender } = render(<CommentForm slug={slug} />);
        
        const submitButton = getByLabelText('コメント内容を送信する').querySelector('input[type="submit"]');
        if (submitButton) {
            const form = submitButton.closest('form');
            if (form) {
                fireEvent.submit(form);
                expect(submitButton).toBeDisabled();

                const lastResult = {
                    status: 'success',
                    response: 'メッセージは正常に送信されました。'
                };
                (useActionState as jest.Mock).mockReturnValue([lastResult, mockAction, false]);
                rerender(<CommentForm slug={slug} />);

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
        const { getAllByRole } = render(<CommentForm slug={slug} />);

        const alerts = getAllByRole('alert');
        const successAlert = alerts.find(alert => alert.textContent === 'メッセージは正常に送信されました。');
        expect(alerts).toHaveLength(2);
        expect(successAlert).toHaveClass('is-success');
    });

    test('送信が失敗した後にエラーメッセージを表示する', () => {
        const lastResult = {
            response: 'メッセージの送信に失敗しました。'
        };
        (useActionState as jest.Mock).mockReturnValue([lastResult, jest.fn(), false]);
        const { getAllByRole } = render(<CommentForm slug={slug} />);

        const alerts = getAllByRole('alert');
        const errorAlert = alerts.find(alert => alert.textContent === 'メッセージの送信に失敗しました。');
        expect(alerts).toHaveLength(2);
        expect(errorAlert).toHaveClass('is-error');
    });
});
