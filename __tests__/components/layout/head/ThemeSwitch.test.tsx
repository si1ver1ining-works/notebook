import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import { ThemeProvider } from 'next-themes';
import ThemeSwitch from '@/app/components/layout/head/ThemeSwitch';

describe('ThemeSwitch', () => {
    let button: HTMLButtonElement;

    beforeEach(() => {
        const { getByRole } = render(
            <ThemeProvider>
                <ThemeSwitch />
            </ThemeProvider>
        );
        button = getByRole('button', { name: 'ダークモードに切り替える' }) as HTMLButtonElement;
    });

    test('クラッシュせずにレンダリングされる', () => {
        expect(button).toBeInTheDocument();
    });

    test('ボタンが正しいaria-labelとaria-pressed属性を持つ', () => {
        expect(button).toHaveAttribute('aria-label', 'ダークモードに切り替える');
        expect(button).toHaveAttribute('aria-pressed', 'false');
    });

    test('クリック時にテーマが切り替わる', () => {
        fireEvent.click(button);
        expect(button).toHaveAttribute('aria-label', 'ライトモードに切り替える');
        expect(button).toHaveAttribute('aria-pressed', 'true');

        fireEvent.click(button);
        expect(button).toHaveAttribute('aria-label', 'ダークモードに切り替える');
        expect(button).toHaveAttribute('aria-pressed', 'false');
    });
});
