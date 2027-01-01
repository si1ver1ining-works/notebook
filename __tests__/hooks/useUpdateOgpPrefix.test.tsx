import { usePathname } from 'next/navigation';
import React, { useEffect } from 'react';
import { render } from '@testing-library/react';
import useUpdateOgpPrefix from '@/app/hooks/useUpdateOgpPrefix';

jest.mock('next/navigation', () => ({
    usePathname: jest.fn(),
}));

describe('useUpdateOgpPrefix', () => {
    const TestComponent = () => {
        const type = useUpdateOgpPrefix();
        useEffect(() => {
            document.documentElement.setAttribute('data-testid', 'ogp-prefix');
        }, [type]);

        return (
            <div>
                <span data-testid="ogp-type">{type}</span>
            </div>
        );
    };

    beforeEach(() => {
        jest.clearAllMocks();
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    test('トップページにアクセスした時、OGPタイプがwebsiteを返す', () => {
        (usePathname as jest.Mock).mockReturnValue('/');
        const { getByTestId } = render(<TestComponent />);

        expect(getByTestId('ogp-type')).toHaveTextContent('website');
        expect(document.documentElement.getAttribute('prefix')).toBe('og: https://ogp.me/ns# fb: https://ogp.me/ns/fb# website: https://ogp.me/ns/website#');
    });

    test('下層ページにアクセスした時、OGPタイプがarticleを返す', () => {
        (usePathname as jest.Mock).mockReturnValue('/about');
        const { getByTestId } = render(<TestComponent />);

        expect(getByTestId('ogp-type')).toHaveTextContent('article');
        expect(document.documentElement.getAttribute('prefix')).toBe('og: https://ogp.me/ns# fb: https://ogp.me/ns/fb# article: https://ogp.me/ns/article#');
    });

    test('fetchエラーを適切に処理する', async () => {
        (usePathname as jest.Mock).mockReturnValue('/error');
        global.fetch = jest.fn(() =>
            Promise.reject(new Error('Failed to fetch'))
        ) as jest.Mock;
        const { getByTestId } = render(<TestComponent />);

        expect(getByTestId('ogp-type')).toHaveTextContent('website');
    });
});
