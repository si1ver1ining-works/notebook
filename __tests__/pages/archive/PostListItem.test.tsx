import React from 'react';
import { render, screen } from '@testing-library/react';
import { PostType, TagType } from '@/app/types/post';
import PostListItem from '@/app/(pages)/(archive)/PostListItem';
import mockPostResponseData from '../../__mocks__/mockPostResponseData';

describe('PostListItem', () => {
    let observe = jest.fn();
    let unobserve = jest.fn();
    const mockPost = mockPostResponseData.contents[0];

    beforeEach(() => {
        global.IntersectionObserver = jest.fn(() => ({
            observe,
            unobserve,
            disconnect: jest.fn(),
            takeRecords: jest.fn(),
            root: null,
            rootMargin: '',
            thresholds: []
        }));

        observe.mockClear();
        unobserve.mockClear();
    });
    
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('Rendering in initial state', () => {
        beforeEach(() => {
            render(<PostListItem {...mockPost} />);
        });

        test('タイトルが正しくレンダリングされる', () => {
            expect(screen.getByText(mockPost.title)).toBeInTheDocument();
        });

        test('アイキャッチ画像が登録されているときに、画像が正しくレンダリングされる', () => {
            const image = screen.getByRole('img');
            expect(image).toHaveAttribute('alt', mockPost.eyecatchAlt ?? '');
        });

        test('サマリーが正しくレンダリングされる', () => {
            if (mockPost.summary && mockPost.summary.length > 0 && mockPost.summary[0].textarea) {
                const expectedSummary = mockPost.summary.map((item: NonNullable<PostType['summary']>[0]) => item.textarea).join('');
                expect(screen.getByText(expectedSummary)).toBeInTheDocument();
            }
        });

        test('カテゴリが正しくレンダリングされる', () => {
            expect(screen.getByText(mockPost.category.name)).toBeInTheDocument();
        });

        test('すべてのタグが正しくレンダリングされる', () => {
            mockPost.tags.forEach((tag: TagType) => {
                expect(screen.getByText(tag.name)).toBeInTheDocument();
            });
        });

        test('IntersectionObserverが呼び出される', () => {
            expect(observe).toHaveBeenCalled();
            expect(unobserve).not.toHaveBeenCalled();
        });
    });

    describe('Rendering after changes', () => {
        test('アイキャッチ画像が登録されていないときに、デフォルト画像がレンダリングされる', () => {
            const mockPostWithoutEyecatch = { ...mockPost, eyecatch: undefined };
            const { getByRole } = render(<PostListItem {...mockPostWithoutEyecatch} />);

            const image = getByRole('img');
            expect(image).toHaveAttribute('alt', 'デフォルト画像');
        });
    });
});
