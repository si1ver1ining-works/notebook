import React from 'react';
import { render } from '@testing-library/react';
import Header from '@/app/components/layout/head/Header';

jest.mock('next/font/google', () => ({
    Ubuntu: () => ({
        weight: '400',
        subsets: ['latin'],
        preload: true,
        adjustFontFallback: false
    })
}));

describe('Header', () => {
    test('クラッシュせずにレンダリングされる', () => {
        const { getByRole, getByAltText } = render(<Header />);

        expect(getByRole('banner')).toBeInTheDocument();
        expect(getByAltText('notebook')).toBeInTheDocument();
    });
});
