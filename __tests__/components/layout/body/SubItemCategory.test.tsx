import React from 'react';
import { render } from '@testing-library/react';
import { CategoryType } from '@/app/types/post';
import { PostsContext } from '@/app/contexts/PostsProvider';
import SubItemCategory from '@/app/components/layout/body/SubItemCategory';
import mockCategoriesResponseData from '../../../__mocks__/mockCategoriesResponseData';

describe('SubItemCategory', () => {
    const sideCategories = mockCategoriesResponseData.contents.map((category: CategoryType, index: number) => ({
        ...category,
        count: index
    }));
    const mockContext = {
        sideCategories,
        sideTags: [],
        sideSelections: []
    };

    test('クラッシュせずにレンダリングされる', () => {
        const { getByRole, queryByRole } = render(
            <PostsContext.Provider value={mockContext}>
                <SubItemCategory pathname="/category/test-slug" />
            </PostsContext.Provider>
        );

        sideCategories.forEach((category: CategoryType, index: number) => {
            expect(getByRole('link', { name: `カテゴリー「${category.name}」（総記事数${index}）` })).toBeInTheDocument();
        });
        expect(queryByRole('link', { name: 'カテゴリー「category-name-nonexistent」（総記事数4）' })).not.toBeInTheDocument();
    });

    test('PostsProvider内でないときにエラーをスローする', () => {
        console.error = jest.fn();
        
        expect(() => render(
            <SubItemCategory pathname="/category/test-slug" />
        )).toThrow('SubItemCategory must be used within a PostsProvider.');

        jest.clearAllMocks();
    });
});
