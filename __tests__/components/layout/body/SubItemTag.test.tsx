import React from 'react';
import { render } from '@testing-library/react';
import { TagType } from '@/app/types/post';
import { SideTagsType } from '@/app/libs/fetcher';
import { PostsContext } from '@/app/contexts/PostsProvider';
import SubItemTag from '@/app/components/layout/body/SubItemTag';
import mockTagsResponseData from '../../../__mocks__/mockTagsResponseData';

describe('SubItemTag', () => {
    const sideTags = mockTagsResponseData.contents.map((tag: TagType, index: number) => ({
        ...tag,
        count: index
    }));
    const mockContext = {
        sideCategories: [],
        sideTags,
        sideSelections: []
    };

    test('クラッシュせずにレンダリングされる', () => {
        const { getByRole, queryByRole } = render(
            <PostsContext.Provider value={mockContext}>
                <SubItemTag pathname="/tag/test-slug" />
            </PostsContext.Provider>
        );

        sideTags.forEach((tag: SideTagsType[0])  => {
            expect(getByRole('link', { name: `タグ「${tag.name}」` })).toBeInTheDocument();
        });
        expect(queryByRole('link', { name: 'タグ「tag-name-nonexistent」' })).not.toBeInTheDocument();
    });

    test('記事数に応じたfontSizeの計算が正しく行われる', () => {
        const { getByRole } = render(
            <PostsContext.Provider value={mockContext}>
                <SubItemTag pathname="/tag/test-slug" />
            </PostsContext.Provider>
        );

        sideTags.forEach((tag: SideTagsType[0]) => {
            const minCount = Math.min(...sideTags.map((tag: SideTagsType[0]) => tag.count));
            const maxCount = Math.max(...sideTags.map((tag: SideTagsType[0]) => tag.count));
            const minFontSize = 0.5;
            const maxFontSize = 1.5;

            const normalizedCount = (tag.count - minCount) / (maxCount - minCount);
            const expectedFontSize = normalizedCount * (maxFontSize - minFontSize) + minFontSize;

            const fontSize = parseFloat(getComputedStyle(getByRole('link', { name: `タグ「${tag.name}」` })).fontSize);
            expect(fontSize).toBeCloseTo(expectedFontSize);
        });
    });

    test('PostsProvider内でないときにエラーをスローする', () => {
        console.error = jest.fn();

        expect(() => render(
            <SubItemTag pathname="/tag/test-slug" />
        )).toThrow('SubItemTag must be used within a PostsProvider.');

        jest.clearAllMocks();
    });
});
