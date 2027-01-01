import React from 'react';
import { render } from '@testing-library/react';
import SubItemLink from '@/app/components/layout/body/SubItemLink';

describe('SubItemLink', () => {
    test('クラッシュせずにレンダリングされる', () => {
        const { getByLabelText } = render(<SubItemLink />);

        expect(getByLabelText('sketchbookを開く')).toBeInTheDocument();
        expect(getByLabelText('Xをフォローする')).toBeInTheDocument();
        expect(getByLabelText('RSSフィードを表示する')).toBeInTheDocument();
    });

    test('リンクは正しいhrefを持つ', () => {
        const { getByLabelText } = render(<SubItemLink />);

        expect(getByLabelText('sketchbookを開く')).toHaveAttribute('href', 'https://sketchbook-220.netlify.app/');
        expect(getByLabelText('Xをフォローする')).toHaveAttribute('href', 'https://x.com/webDesign0220');
        expect(getByLabelText('RSSフィードを表示する')).toHaveAttribute('href', '/api/rss');
    });
});
