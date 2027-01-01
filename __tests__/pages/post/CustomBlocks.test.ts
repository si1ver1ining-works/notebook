import { DOMNode } from 'html-react-parser';
import { customBlocks, customComponents, customBlockProps, defaultBlockProps, CustomBlocksType } from '@/app/(pages)/post/[slug]/CustomBlocks';
import ScrollLinks from '@/app/(pages)/post/[slug]/customs/ScrollLinks';
import TestBlock from '@/app/(pages)/post/[slug]/customs/TestBlock';

describe('CustomBlocks', () => {
    test('各カスタムブロックが正しいエントリーを持つ', () => {
        const blockNames = Object.keys(customComponents) as (keyof CustomBlocksType)[];
        blockNames.forEach(blockName => {
            expect(customComponents[blockName]).toBeDefined();
            expect(customBlockProps[blockName]).toBeDefined();
            expect(defaultBlockProps[blockName]).toBeDefined();
        });
    });

    test('各カスタムブロックがコンポーネントを正しく割り当てる', () => {
        const blockNames = Object.keys(customComponents) as (keyof CustomBlocksType)[];
        blockNames.forEach(blockName => {
            expect(customComponents[blockName]).toBeDefined();
            if (blockName === 'ScrollLinks') {
                expect(customComponents[blockName]).toBe(ScrollLinks);
            } else if (blockName === 'TestBlock') {
                expect(customComponents[blockName]).toBe(TestBlock);
            }
        });
    });

    test('ScrollLinksカスタムブロックにて、h3タグのidの配列を返す', () => {
        const mockChildren = [
            { type: 'tag', name: 'h3', attribs: { id: 'id1' } },
            { type: 'tag', name: 'h3', attribs: { id: 'id2' } },
            { type: 'tag', name: 'p', attribs: { id: 'id3' } },
        ];
        const result = customBlocks.ScrollLinks.propsGenerator(mockChildren as any);
        expect(result.h3IdAll).toEqual(['id1', 'id2']);
    });

    test('ScrollLinksカスタムブロックにて、h3タグがないときに空の配列を返す', () => {
        const mockChildren = [
            { type: 'tag', name: 'p', attribs: { id: 'id1' } },
            { type: 'tag', name: 'div', attribs: { id: 'id2' } },
        ];
        const result = customBlocks.ScrollLinks.propsGenerator(mockChildren as any);
        expect(result.h3IdAll).toEqual([]);
    });

    test('ScrollLinksカスタムブロックにて、子要素が空のときに空の配列を返す', () => {
        const children: DOMNode[] = [];
        const result = customBlocks.ScrollLinks.propsGenerator(children);
        expect(result.h3IdAll).toEqual([]);
    });
});
