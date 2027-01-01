import React from 'react';
import { render } from '@testing-library/react';
import HeadNaviList from '@/app/components/layout/head/HeadNaviList';

describe('HeadNaviList', () => {
    test('クラッシュせずにレンダリングされる', () => {
        const { getByRole } = render(<HeadNaviList pathname="/" />);
        expect(getByRole('list')).toBeInTheDocument();
    });

    test('blogリンクのaria-current属性が「/」パスで正しく設定される', () => {
        const { getByRole } = render(<HeadNaviList pathname="/" />);
        expect(getByRole('link', { name: 'blog' })).toHaveAttribute('aria-current', 'page');
        expect(getByRole('link', { name: 'about' })).not.toHaveAttribute('aria-current');
    });
    
    test('aboutリンクのaria-current属性が「/about」パスで正しく設定される', () => {
        const { getByRole } = render(<HeadNaviList pathname="/about" />);
        expect(getByRole('link', { name: 'blog' })).not.toHaveAttribute('aria-current');
        expect(getByRole('link', { name: 'about' })).toHaveAttribute('aria-current', 'page');
    });
});
