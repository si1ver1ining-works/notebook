import React from 'react';
import { render } from '@testing-library/react';
import { PostType, CategoryType, TagType } from '@/app/types/post';
import { SideCategoriesType, SideTagsType, SideSelectionsType } from '@/app/libs/fetcher';
import PostsProvider, { PostsContextType, PostsContext } from '@/app/contexts/PostsProvider';
import mockPostsResponseData from '../__mocks__/mockPostsResponseData';
import mockCategoriesResponseData from '../__mocks__/mockCategoriesResponseData';
import mockTagsResponseData from '../__mocks__/mockTagsResponseData';

describe('PostsProvider', () => {
    test('sideCategories、sideTags、sideSelectionsがコンテキストに渡される', () => {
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

        const { getByText } = render(
            <PostsProvider sideCategories={sideCategories} sideTags={sideTags} sideSelections={sideSelections}>
                <PostsContext.Consumer>
                    {(context: PostsContextType | undefined) => {
                        if (context) {
                            const { sideCategories, sideTags, sideSelections } = context;

                            return (
                                <>
                                    <div>{sideCategories.map((category: SideCategoriesType[0]) => category.name).join(', ')}</div>
                                    <div>{sideTags.map((tag: SideTagsType[0]) => tag.name).join(', ')}</div>
                                    <div>{sideSelections.map((selection: PostType) => selection.title).join(', ')}</div>
                                </>
                            );
                        } else {
                            return <div>Context is undefined</div>;
                        }
                    }}
                </PostsContext.Consumer>
            </PostsProvider>
        );

        const categoriesText = getByText(sideCategories.map((category: SideCategoriesType[0]) => category.name).join(', '));
        expect(categoriesText).toBeInTheDocument();

        const tagsText = getByText(sideTags.map((tag: SideTagsType[0]) => tag.name).join(', '));
        expect(tagsText).toBeInTheDocument();
        
        const selectionsText = getByText(sideSelections.map((selection: PostType) => selection.title).join(', '));
        expect(selectionsText).toBeInTheDocument();
    });

    test('コンテキストが未定義のときに「Context is undefined」を返す', () => {
        const { getByText } = render(
            <PostsContext.Provider value={undefined}>
                <PostsContext.Consumer>
                    {(context: PostsContextType | undefined) => {
                        if (context) {
                            const { sideCategories, sideTags, sideSelections } = context;

                            return (
                                <>
                                    <div>{sideCategories.map((category: SideCategoriesType[0]) => category.name).join(', ')}</div>
                                    <div>{sideTags.map((tag: SideTagsType[0]) => tag.name).join(', ')}</div>
                                    <div>{sideSelections.map((selection: PostType) => selection.title).join(', ')}</div>
                                </>
                            );
                        } else {
                            return <div>Context is undefined</div>;
                        }
                    }}
                </PostsContext.Consumer>
            </PostsContext.Provider>
        );

        expect(getByText('Context is undefined')).toBeInTheDocument();
    });

    test('未定義のコンテキスト値を処理する', () => {
        const dummySideCategories: SideCategoriesType = [];
        const dummySideTags: SideTagsType = [];
        const dummySideSelections: SideSelectionsType = [];

        const { getByText } = render(
            <PostsProvider sideCategories={dummySideCategories} sideTags={dummySideTags} sideSelections={dummySideSelections}>
                <PostsContext.Consumer>
                    {(context: PostsContextType | undefined) => {
                        if (context) {
                            const { sideCategories, sideTags, sideSelections } = context;

                            return (
                                <>
                                    <div>{sideCategories.length > 0 ? sideCategories.map((category: SideCategoriesType[0]) => category.name).join(', ') : 'No categories'}</div>
                                    <div>{sideTags.length > 0 ? sideTags.map((tag: SideTagsType[0]) => tag.name).join(', ') : 'No tags'}</div>
                                    <div>{sideSelections.length > 0 ? sideSelections.map((selection: PostType) => selection.title).join(', ') : 'No selections'}</div>
                                </>
                            );
                        } else {
                            return <div>Context is undefined</div>;
                        }
                    }}
                </PostsContext.Consumer>
            </PostsProvider>
        );

        expect(getByText('No categories')).toBeInTheDocument();
        expect(getByText('No tags')).toBeInTheDocument();
        expect(getByText('No selections')).toBeInTheDocument();
    });

    test('プロパティが変更されたときにコンテキストが更新される', () => {
        const initialSideCategories: SideCategoriesType = [
            {
                slug: 'initial',
                name: 'Initial Category',
                count: 0
            }
        ];
        const updatedSideCategories: SideCategoriesType = [
            {
                slug: 'updated',
                name: 'Updated Category',
                count: 1
            }
        ];

        const { rerender, getByText } = render(
            <PostsProvider sideCategories={initialSideCategories} sideTags={[]} sideSelections={[]}>
                <PostsContext.Consumer>
                    {(context: PostsContextType | undefined) => <div>{context?.sideCategories.map((category: SideCategoriesType[0]) => category.name).join(', ')}</div>}
                </PostsContext.Consumer>
            </PostsProvider>
        );

        expect(getByText('Initial Category')).toBeInTheDocument();

        rerender(
            <PostsProvider sideCategories={updatedSideCategories} sideTags={[]} sideSelections={[]}>
                <PostsContext.Consumer>
                    {(context: PostsContextType | undefined) => <div>{context?.sideCategories.map((category: SideCategoriesType[0]) => category.name).join(', ')}</div>}
                </PostsContext.Consumer>
            </PostsProvider>
        );

        expect(getByText('Updated Category')).toBeInTheDocument();
    });
});
