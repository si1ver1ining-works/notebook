import React from 'react';
import { render } from '@testing-library/react';
import ScrollLinks, { images } from '@/app/(pages)/post/[slug]/customs/ScrollLinks';

interface imageType {
    src: string,
    alt: string
}

describe('ScrollLinks', () => {
    const h3IdAll = ['id1', 'id2', 'id3', 'id4'];

    test('与えられたプロパティを用いて、期待する画像要素がDOMに存在することを確認する', () => {
        const { getByAltText } = render(<ScrollLinks h3IdAll={h3IdAll} />);

        images.forEach((image: imageType) => {
            const element = getByAltText(image.alt);
            expect(element).toBeInTheDocument();
        });
    });

    test('h3IdAllが空配列の場合、ScrollLinksは何もレンダリングしない', () => {
        const { container } = render(<ScrollLinks h3IdAll={[]} />);
        expect(container.firstChild).toBeNull();
    });
});
