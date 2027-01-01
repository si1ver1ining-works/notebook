import React from 'react';
import { render } from '@testing-library/react';
import { PostType, CategoryType, TagType } from '@/app/types/post';
import Page from '@/app/components/layout/page/Page';
import mockPostsResponseData from '../../../__mocks__/mockPostsResponseData';
import mockCategoriesResponseData from '../../../__mocks__/mockCategoriesResponseData';
import mockTagsResponseData from '../../../__mocks__/mockTagsResponseData';

jest.mock('next/font/google', () => ({
    Ubuntu: () => ({
        weight: '400',
        subsets: ['latin'],
        preload: true,
        adjustFontFallback: false
    })
}));

describe('Page', () => {
    test('クラッシュせずにレンダリングされる', () => {
        const naviCategories = mockCategoriesResponseData;
        const sideCategories = mockCategoriesResponseData.contents.map((category: CategoryType, index: number) => ({
            ...category,
            count: index
        }));
        const sideTags = mockTagsResponseData.contents.map((tag: TagType, index: number) => ({
            ...tag,
            count: index
        }));
        const sideSelections = mockPostsResponseData.contents
            .filter((post: PostType) => post.selection === true)
            .sort(() => 0.5 - Math.random())
            .slice(0, 4);

        const { container, getByText } = render(
            <Page
                naviCategories={naviCategories}
                sideCategories={sideCategories}
                sideTags={sideTags}
                sideSelections={sideSelections}
            >
                <div>Test Children</div>
            </Page>
        );

        expect(container.querySelector('#page')).toBeInTheDocument();
        expect(getByText('Test Children')).toBeInTheDocument();
    });
});
