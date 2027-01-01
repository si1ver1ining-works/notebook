import React from 'react';
import { render } from '@testing-library/react';
import NotFound from '@/app/not-found';

describe('not-found', () => {
    test('404 Not Foundメッセージが表示される', () => {
        const { getByRole, getByText } = render(<NotFound />);
        
        const headingElement = getByRole('heading', { level: 1 });
        expect(headingElement).toHaveTextContent('404 Not Found');
        
        const paragraphElement = getByText('お探しのページは見つかりませんでした。');
        expect(paragraphElement).toBeInTheDocument();
        
        const linkElement = getByRole('link', { name: 'トップページに戻る' });
        expect(linkElement).toHaveAttribute('href', '/');
    });
});
