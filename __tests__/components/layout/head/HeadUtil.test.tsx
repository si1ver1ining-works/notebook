import React from 'react';
import { render } from '@testing-library/react';
import HeadUtil from '@/app/components/layout/head/HeadUtil';

describe('HeadUtil', () => {
    test('クラッシュせずにレンダリングされる', () => {
        const { getByRole } = render(<HeadUtil pathname="/" />);
        expect(getByRole('button', { name: 'ダークモードに切り替える' })).toBeInTheDocument();
    });
});
