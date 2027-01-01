import React from 'react';
import { render } from '@testing-library/react';
import parseContent from '@/app/(pages)/post/[slug]/parseContent';

interface MockedTestBlockType {
    testProp: string;
}

jest.mock('@/app/(pages)/post/[slug]/customs/TestBlock', () => {
    const MockedTestBlock = ({ testProp }: MockedTestBlockType) => <p className="custom-block">MockedContent</p>;
    MockedTestBlock.displayName = 'MockedTestBlock';

    return MockedTestBlock;
});

describe('parseContent', () => {
    test('ショートコードをHTMLに変換する（シングル）', () => {
        const content = `
            <p>[shortcode /]</p>
        `;
        const { container } = render(<div>{parseContent(content)}</div>);

        expect(container.innerHTML).toContain('<div class="shortcode"></div>');
    });

    test('ショートコードをHTMLに変換する（ラップ）', () => {
        const content = `
            <p>[shortcode]</p>
                <p>content</p>
            <p>[/shortcode]</p>
        `;
        const { container } = render(<div>{parseContent(content)}</div>);

        expect(container.innerHTML).toContain(`
            <div class="shortcode">
                <p>content</p>
            </div>
        `);
    });

    test('登録済みカスタムブロックのショートコードをReactコンポーネントに変換する（シングル）', () => {
        const content = `
            <p>[TestBlock customBlock /]</p>
        `;
        const { container } = render(<div>{parseContent(content)}</div>);

        expect(container.innerHTML).toContain('<p class="custom-block">MockedContent</p>');
    });

    test('登録済みカスタムブロックのショートコードをReactコンポーネントに変換する（ラップ）', () => {
        const content = `
            <p>[TestBlock customBlock]</p>
                <p>content</p>
            <p>[/TestBlock]</p>
        `;
        const { container } = render(<div>{parseContent(content)}</div>);

        expect(container.innerHTML).toContain('<p class="custom-block">MockedContent</p><p>content</p>');
    });

    test('「customBlock」の引数を指定せずに、登録済みカスタムブロックを処理するとHTMLに変換する（シングル）', () => {
        const content = `
            <p>[TestBlock /]</p>
        `;
        const { container } = render(<div>{parseContent(content)}</div>);

        expect(container.innerHTML).toContain('<div class="TestBlock"></div>');
    });

    test('「customBlock」の引数を指定せずに、登録済みカスタムブロックを処理するとHTMLに変換する（ラップ）', () => {
        const content = `
            <p>[TestBlock]</p>
                <p>content</p>
            <p>[/TestBlock]</p>
        `;
        const { container } = render(<div>{parseContent(content)}</div>);

        expect(container.innerHTML).toContain(`
            <div class="TestBlock">
                <p>content</p>
            </div>
        `);
    });

    test('未登録のカスタムブロックのショートコードを処理するとHTMLに変換する（シングル）', () => {
        const content = `
            <p>[NoCustomBlock customBlock /]</p>
        `;
        const { container } = render(<div>{parseContent(content)}</div>);

        expect(container.innerHTML).toContain('<div class="NoCustomBlock customBlock"></div>');
    });

    test('未登録のカスタムブロックのショートコードを処理するとHTMLに変換する（ラップ）', () => {
        const content = `
            <p>[NoCustomBlock customBlock]</p>
                <p>content</p>
            <p>[/NoCustomBlock]</p>
        `;
        const { container } = render(<div>{parseContent(content)}</div>);

        expect(container.innerHTML).toContain(`
            <div class="NoCustomBlock customBlock">
                <p>content</p>
            </div>
        `);
    });

    test('ネストされた登録済みカスタムブロックを処理するとReactコンポーネントに変換する（シングル＋ラップ）', () => {
        const content = `
            <p>[TestBlock customBlock]</p>
                <p>content1</p>
                <p>[TestBlock customBlock /]</p>
                <p>[TestBlock customBlock]</p>
                    <p>content2</p>
                <p>[/TestBlock]</p>
            <p>[/TestBlock]</p>
        `;
        const { container } = render(<div>{parseContent(content)}</div>);

        expect(container.innerHTML).toContain('<p class="custom-block">MockedContent</p><p>content1</p>');
        expect(container.innerHTML).toContain('<p class="custom-block">MockedContent</p><p class="custom-block">MockedContent</p><p>content2</p>');
    });
    
    test('終了タグなしの登録済みカスタムブロックを処理すると、自動的に補完したReactコンポーネントに変換する（ラップ）', () => {
        const content = `
            <p>[TestBlock customBlock]</p>
                <p>content</p>
        `;
        const { container } = render(<div>{parseContent(content)}</div>);

        expect(container.innerHTML).toContain('<p class="custom-block">MockedContent</p><p>content</p>');
    });

    test('ラップショートコードを改行（各要素にpタグを指定）せずに処理すると、ショートコードを変換せずにそのまま返す（ラップ）', () => {
        const content = `
            <p>[shortcode]content1[/shortcode]</p>
            <p>[TestBlock customBlock]content2[/TestBlock]</p>
            <p>[TestBlock]content3[/TestBlock]</p>
            <p>[NoCustomBlock customBlock]content4[/NoCustomBlock]</p>
        `;
        const { container } = render(<div>{parseContent(content)}</div>);

        expect(container.innerHTML).toContain('<p>[shortcode]content1[/shortcode]</p>');
        expect(container.innerHTML).toContain('<p>[TestBlock customBlock]content2[/TestBlock]</p>');        
        expect(container.innerHTML).toContain('<p>[TestBlock]content3[/TestBlock]</p>');
        expect(container.innerHTML).toContain('<p>[NoCustomBlock customBlock]content4[/NoCustomBlock]</p>');
    });

    test('空のコンテンツを処理すると空のHTMLに変換する', () => {
        const content = '';
        const { container } = render(<div>{parseContent(content)}</div>);

        expect(container.innerHTML).toContain('<div></div>');
    });
});
