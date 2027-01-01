import React from 'react';
import { render, screen } from '@testing-library/react';
import { TagType } from '@/app/types/post';
import PostIntro from '@/app/(pages)/post/[slug]/PostIntro';
import mockPostResponseData from '../../__mocks__/mockPostResponseData';

describe('PostIntro', () => {
    const mockPost = mockPostResponseData.contents[0];

    describe('Rendering in initial state', () => {
        beforeEach(() => {
            render(<PostIntro {...mockPost} />);
        });

        test('公開日と更新日のConvertDateが正しくレンダリングされる', () => {
            const publishedAtDate = screen.getByText(/公開日/);
            expect(publishedAtDate).toBeInTheDocument();

            const updatedAtDate = screen.getByText(/更新日/);
            expect(updatedAtDate).toBeInTheDocument();
        });

        test('カテゴリが正しくレンダリングされる', () => {
            expect(screen.getByText(mockPost.category.name)).toBeInTheDocument();
        });
        
        test('すべてのタグが正しくレンダリングされる', () => {
            mockPost.tags.forEach((tag: TagType) => {
                expect(screen.getByText(tag.name)).toBeInTheDocument();
            });
        });

        test('アイキャッチ画像が登録されているときに、画像が正しくレンダリングされる', () => {
            const image = screen.getByRole('img');
            expect(image).toHaveAttribute('alt', mockPost.eyecatchAlt ?? '');
        });

        test('サマリーが正しくレンダリングされる', () => {
            const summary = mockPost.summary;
            if (summary && summary[0]?.textarea) {
                const summaryElement = screen.getByText(summary[0].textarea).parentElement;
                const summaryTexts = summaryElement?.querySelectorAll('p');
                expect(summaryTexts?.length).toBe(summary.length);
                summaryTexts?.forEach((textElement, index) => {
                    expect(textElement.textContent).toBe(summary[index].textarea);
                });
            }
        });
    });

    describe('Rendering after changes', () => {
        test('重複したタグが削除される', () => {
            const mockPostWithDuplicateTags = {
                ...mockPost,
                tags: [
                    ...mockPost.tags,
                    ...mockPost.tags
                ]
            };
            const { getAllByRole } = render(<PostIntro {...mockPostWithDuplicateTags} />);
            
            const tagNames = mockPostWithDuplicateTags.tags.map((tag: { name: string }) => tag.name);
            const uniqueTagNames = Array.from(new Set(tagNames));
            
            const links = getAllByRole('link', { name: /^タグ「.*」$/ });
            expect(links).toHaveLength(uniqueTagNames.length);
        });

        test('アイキャッチ画像が登録されていないときに、デフォルト画像がレンダリングされる', () => {
            const mockPostWithoutEyecatch = { ...mockPost, eyecatch: undefined };
            const { getByRole } = render(<PostIntro {...mockPostWithoutEyecatch} />);
            
            const image = getByRole('img');
            expect(image).toHaveAttribute('alt', 'デフォルト画像');
        });
    });
});
