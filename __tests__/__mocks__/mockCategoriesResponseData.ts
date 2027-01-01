import { ResponseCategoryType } from '@/app/types/post';

const mockCategoriesResponseData: ResponseCategoryType = {
    contents: [
        {
            id: 'category-id-A',
            createdAt: '2024-01-01T00:00:00.000Z',
            updatedAt: '2024-01-01T00:00:00.000Z',
            publishedAt: '2024-01-01T00:00:00.000Z',
            revisedAt: '2024-01-01T00:00:00.000Z',
            slug: 'category-slug-A',
            name: 'category-name-A'
        },
        {
            id: 'category-id-B',
            createdAt: '2024-01-01T00:00:00.000Z',
            updatedAt: '2024-01-01T00:00:00.000Z',
            publishedAt: '2024-01-01T00:00:00.000Z',
            revisedAt: '2024-01-01T00:00:00.000Z',
            slug: 'category-slug-B',
            name: 'category-name-B'
        },
        {
            id: 'category-id-C',
            createdAt: '2024-01-01T00:00:00.000Z',
            updatedAt: '2024-01-01T00:00:00.000Z',
            publishedAt: '2024-01-01T00:00:00.000Z',
            revisedAt: '2024-01-01T00:00:00.000Z',
            slug: 'category-slug-C',
            name: 'category-name-C'
        },
        {
            id: 'category-id-D',
            createdAt: '2024-01-01T00:00:00.000Z',
            updatedAt: '2024-01-01T00:00:00.000Z',
            publishedAt: '2024-01-01T00:00:00.000Z',
            revisedAt: '2024-01-01T00:00:00.000Z',
            slug: 'category-slug-D',
            name: 'category-name-D'
        }
    ],
    totalCount: 4,
    offset: 0,
    limit: 10
};

export default mockCategoriesResponseData;
