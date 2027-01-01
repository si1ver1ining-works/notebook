import React from 'react';
import { render } from '@testing-library/react';
import { PostType } from '@/app/types/post';
import { PostsContext } from '@/app/contexts/PostsProvider';
import SubItemSelection from '@/app/components/layout/body/SubItemSelection';
import mockPostsResponseData from '../../../__mocks__/mockPostsResponseData';

describe('SubItemSelection', () => {
    const sideSelections = mockPostsResponseData.contents
        .filter((post: PostType) => post.selection === true)
        .sort(() => 0.5 - Math.random())
        .slice(0, 4);
    
    const mockContext = {
        sideCategories: [],
        sideTags: [],
        sideSelections
    };

    test('クラッシュせずにレンダリングされる', () => {
        const { getByText } = render(
            <PostsContext.Provider value={mockContext}>
                <SubItemSelection />
            </PostsContext.Provider>
        );

        for (const selection of sideSelections) {
            expect(getByText(selection.title)).toBeInTheDocument();
        }
    });

    test('アイキャッチ画像が登録されているときに、画像を正しくレンダリングする', () => {
        const { getAllByRole } = render(
            <PostsContext.Provider value={mockContext}>
                <SubItemSelection />
            </PostsContext.Provider>
        );

        const images = getAllByRole('img');
        images.forEach((image, index) => {
            expect(image).toHaveAttribute('alt', sideSelections[index].eyecatchAlt);
        });
    });

    test('アイキャッチ画像が登録されていないときに、デフォルトの画像をレンダリングする', () => {
        const mockPostWithoutEyecatch = { ...sideSelections[0], eyecatch: undefined };
        const mockContextWithoutEyecatch = { ...mockContext, sideSelections: [mockPostWithoutEyecatch] };

        const { getByAltText } = render(
            <PostsContext.Provider value={mockContextWithoutEyecatch}>
                <SubItemSelection />
            </PostsContext.Provider>
        );

        const image = getByAltText('デフォルト画像');
        expect(image).toBeInTheDocument();
    });
    
    test('PostsProvider内でないときにエラーをスローする', () => {
        console.error = jest.fn();

        expect(() => render(
            <SubItemSelection />
        )).toThrow('SubItemSelection must be used within a PostsProvider.');
        
        jest.clearAllMocks();
    });
});
