import React from 'react';
import { render } from '@testing-library/react';
import { APP_NAME } from '@/app/libs/constants';
import Footer from '@/app/components/layout/foot/Footer';

describe('Footer', () => {
    test('クラッシュせずにレンダリングされる', () => {
        const { getByLabelText, getByRole, getByText } = render(<Footer />);

        expect(getByLabelText('ページトップへ戻る')).toBeInTheDocument();
        expect(getByRole('link', { name: APP_NAME })).toBeInTheDocument();
        expect(getByText('Copyright')).toBeInTheDocument();
    });
});
