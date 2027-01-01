import { ResponsePostType } from '@/app/types/post';

const mockPostResponseData: ResponsePostType = {
    contents: [
        {
            id: 'id-1',
            createdAt: '2024-01-01T00:00:00.000Z',
            updatedAt: '2024-01-01T00:00:00.000Z',
            publishedAt: '2024-01-01T00:00:00.000Z',
            revisedAt: '2024-01-01T00:00:00.000Z',
            selection: true,
            slug: 'slug-1',
            title: 'title-1',
            category: {
                id: 'category-id-A',
                createdAt: '2024-01-01T00:00:00.000Z',
                updatedAt: '2024-01-01T00:00:00.000Z',
                publishedAt: '2024-01-01T00:00:00.000Z',
                revisedAt: '2024-01-01T00:00:00.000Z',
                slug: 'category-slug-A',
                name: 'category-name-A'
            },
            tags: [
                {
                    id: 'tag-id-A',
                    createdAt: '2024-01-01T00:00:00.000Z',
                    updatedAt: '2024-01-01T00:00:00.000Z',
                    publishedAt: '2024-01-01T00:00:00.000Z',
                    revisedAt: '2024-01-01T00:00:00.000Z',
                    slug: 'tag-slug-A',
                    name: 'tag-name-A'
                },
                {
                    id: 'tag-id-B',
                    createdAt: '2024-01-01T00:00:00.000Z',
                    updatedAt: '2024-01-01T00:00:00.000Z',
                    publishedAt: '2024-01-01T00:00:00.000Z',
                    revisedAt: '2024-01-01T00:00:00.000Z',
                    slug: 'tag-slug-B',
                    name: 'tag-name-B'
                }
            ],
            eyecatch: {
                url: 'http://example.com/mock.png',
                height: 150,
                width: 150
            },
            eyecatchAlt: 'eyecatch-alt-1',
            summary: [
                {
                    fieldId: 'paragraph',
                    textarea: 'summary-textarea-1-1'
                },
                {
                    fieldId: 'paragraph',
                    textarea: 'summary-textarea-1-2'
                }
            ],
            content: 'content-1'
        }
    ],
    totalCount: 1,
    offset: 0,
    limit: 10
};

export default mockPostResponseData;
