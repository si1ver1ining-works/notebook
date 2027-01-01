import React from 'react';
import { render } from '@testing-library/react';
import { TagType } from '@/app/types/post';
import TagLinks from '@/app/(pages)/(archive)/TagLinks';
import mockTagsResponseData from '../../__mocks__/mockTagsResponseData';

describe('TagLinks', () => {
    const mockTags = mockTagsResponseData.contents;

    beforeEach(() => {
        const observe = jest.fn();
        const unobserve = jest.fn();
        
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

    test('タグリンクが正しくレンダリングされる', () => {
        const { getAllByRole } = render(<TagLinks tags={mockTags} />);

        mockTags.forEach((tag: TagType) => {
            const links = getAllByRole('link', { name: `タグ「${tag.name}」` });
            expect(links.length).toBeGreaterThan(0);
            links.forEach(link => {
                expect(link).toHaveAttribute('href', `/tag/${tag.slug}`);
            });
        });
    });

    test('重複したタグが削除される', () => {
        const mockTagsWithDuplicateTags = [
            ...mockTags,
            ...mockTags
        ];
        const { getAllByRole } = render(<TagLinks tags={mockTagsWithDuplicateTags} />);
        
        const tagNames = mockTagsWithDuplicateTags.map((tag: TagType) => tag.name);
        const uniqueTagNames = Array.from(new Set(tagNames));
        
        const links = getAllByRole('link', { name: /^タグ「.*」$/ });
        expect(links).toHaveLength(uniqueTagNames.length);
    });
});
