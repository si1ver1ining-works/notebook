import React from 'react';
import { render, RenderResult } from '@testing-library/react';
import HeadLogo from '@/app/components/layout/head/HeadLogo';

jest.mock('next/font/google', () => ({
    Ubuntu: () => ({
        weight: '400',
        subsets: ['latin'],
        preload: true,
        adjustFontFallback: false
    })
}));

describe('HeadLogo', () => {
    describe('when pathname is "/"', () => {
        let getByRole: RenderResult['getByRole'];
        let getByText: RenderResult['getByText'];
        let getByAltText: RenderResult['getByAltText'];

        beforeEach(() => {
            const renderResult = render(<HeadLogo pathname="/" />);
            getByRole = renderResult.getByRole;
            getByText = renderResult.getByText;
            getByAltText = renderResult.getByAltText;
        });

        test('ロゴがh1タグとともにレンダリングされる', () => {
            expect(getByRole('heading', { level: 1 }).tagName).toBe('H1');
        });

        test('ロゴの画像とテキストが正しくレンダリングされる', () => {
            expect(getByText('notebook')).toBeInTheDocument();
            expect(getByAltText('notebook')).toBeInTheDocument();
        });
    });

    describe('when pathname is not "/"', () => {
        let getByText: RenderResult['getByText'];
        let getByAltText: RenderResult['getByAltText'];

        beforeEach(() => {
            const renderResult = render(<HeadLogo pathname="/test" />);
            getByText = renderResult.getByText;
            getByAltText = renderResult.getByAltText;
        });

        test('ロゴがdivタグとともにレンダリングされる', () => {
            expect(getByAltText('notebook').closest('div')).toBeInTheDocument();
        });

        test('ロゴの画像とテキストが正しくレンダリングされる', () => {
            expect(getByText('notebook')).toBeInTheDocument();
            expect(getByAltText('notebook')).toBeInTheDocument();
        });
    });
});
