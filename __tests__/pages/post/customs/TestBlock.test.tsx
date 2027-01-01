import React from 'react';
import { render } from '@testing-library/react';
import TestBlock from '@/app/(pages)/post/[slug]/customs/TestBlock';

describe('TestBlock', () => {
    test('与えられたプロパティを用いて正しくレンダリングする', () => {
        const { getByText } = render(<TestBlock />);

        const element = getByText('TestBlockContent');
        expect(element).toBeInTheDocument();
        expect(element).toHaveClass('testBlock');
    });
});
