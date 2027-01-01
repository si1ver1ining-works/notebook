import { PostType, TagType, ResponsePostSchema, ResponsePostType } from '@/app/types/post';
import { client, fetchData, getAllPosts, getPostsByCategory, getPostsByTag, getPostsByKeyword, getPostBySlug, getAllCategories, getAllTags } from '@/app/libs/api';
import mockPostsResponseData from '../__mocks__/mockPostsResponseData';
import mockPostResponseData from '../__mocks__/mockPostResponseData';
import mockCategoriesResponseData from '../__mocks__/mockCategoriesResponseData';
import mockTagsResponseData from '../__mocks__/mockTagsResponseData';

type ApiFunctionType = typeof fetchData
    | typeof getAllPosts
    | typeof getPostsByCategory
    | typeof getPostsByTag
    | typeof getPostsByKeyword
    | typeof getPostBySlug
    | typeof getAllCategories
    | typeof getAllTags
;

jest.mock('microcms-js-sdk', () => ({
    createClient: () => ({
        get: jest.fn()
    })
}));

describe('api', () => {
    const defaultValue: ResponsePostType = {
        contents: [],
        totalCount: 0,
        offset: 0,
        limit: 0
    };
    const testApiCallFailure = async (apiFunction: Function, ...args: Parameters<ApiFunctionType>) => {
        (client.get as jest.Mock).mockRejectedValue(new Error('API call failed'));
        
        const data = await apiFunction(...args);
        expect(data).toEqual(defaultValue);
    };
    
    beforeEach(() => {
        (client.get as jest.Mock).mockClear();
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('process.env', () => {
        let originalEnv: NodeJS.ProcessEnv;
        
        beforeEach(() => {
            originalEnv = process.env;
        });
        
        afterEach(() => {
            process.env = originalEnv;
        });
        
        test('SERVICE_DOMAINが設定されていないときにエラーをスローする', async () => {
            process.env = { ...originalEnv, SERVICE_DOMAIN: undefined };
            await expect(fetchData('endpoint', {}, ResponsePostSchema)).rejects.toThrow('An error occurred.');
        });

        test('API_KEYが設定されていないときにエラーをスローする', async () => {
            process.env = { ...originalEnv, API_KEY: undefined };
            await expect(fetchData('endpoint', {}, ResponsePostSchema)).rejects.toThrow('An error occurred.');
        });
    });

    describe('fetchData', () => {
        test('API呼び出しが成功し、レスポンスがスキーマと一致するときにデータを返す', async () => {
            const mockData = mockPostsResponseData;

            (client.get as jest.Mock).mockResolvedValue(mockData);
            
            const data = await fetchData('endpoint', {}, ResponsePostSchema, 'Error message');
            expect(data).toEqual(mockData);
        });

        test('API呼び出しが失敗したときにデフォルト値を返す', async () => {
            await testApiCallFailure(fetchData, 'endpoint', {}, ResponsePostSchema, 'Error message');
        });
    });

    describe('getAllPosts', () => {
        test('API呼び出しが成功したときにデータを返す', async () => {
            const mockData = mockPostsResponseData;

            (client.get as jest.Mock).mockResolvedValue(mockData);

            const data = await getAllPosts();
            expect(data).toEqual(mockData);
        });

        test('API呼び出しが失敗したときにデフォルト値を返す', async () => {
            await testApiCallFailure(getAllPosts);
        });
    });

    describe('getPostsByCategory', () => {
        const catTypes = ['A', 'B', 'C', 'D'];
        test.each(catTypes)('カテゴリーID「category-id-%s」の投稿を返す', async (catType) => {
            const mockDataForCategory = {
                ...mockPostsResponseData,
                contents: mockPostsResponseData.contents.filter((post: PostType) => post.category.id === `category-id-${catType}`)
            };

            (client.get as jest.Mock).mockImplementation(({ endpoint, queries }) => {
                const match = queries.filters.match(/category\[equals\](.+)/);
                if (endpoint === 'posts' && match) {
                    const categoryId = match[1];
                    if (categoryId === `category-id-${catType}`) {
                        return Promise.resolve(mockDataForCategory);
                    }
                } else {
                    return Promise.resolve(defaultValue);
                }
            });

            const data = await getPostsByCategory(`category-id-${catType}`);
            expect(data).toEqual(mockDataForCategory);
        });

        test('API呼び出しが失敗したときにデフォルト値を返す', async () => {
            await testApiCallFailure(getPostsByCategory, 'category-id');
        });
    });

    describe('getPostsByTag', () => {
        const tagTypes = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
        test.each(tagTypes)('タグID「tag-id-%s」の投稿を返す', async (tagType) => {
            const mockDataForTag = {
                ...mockPostsResponseData,
                contents: mockPostsResponseData.contents.filter((post: PostType) => post.tags.some((t: TagType) => t.id === `tag-id-${tagType}`))
            };

            (client.get as jest.Mock).mockImplementation(({ endpoint, queries }) => {
                const match = queries.filters.match(/tags\[contains\](.+)/);
                if (endpoint === 'posts' && match) {
                    const tagId = match[1];
                    if (tagId === `tag-id-${tagType}`) {
                        return Promise.resolve(mockDataForTag);
                    }
                }
                return Promise.resolve(defaultValue);
            });

            const data = await getPostsByTag(`tag-id-${tagType}`);
            expect(data).toEqual(mockDataForTag);
        });

        test('API呼び出しが失敗したときにデフォルト値を返す', async () => {
            await testApiCallFailure(getPostsByTag, 'tag-id');
        });
    });

    describe('getPostsByKeyword', () => {
        const keyword = 'testKeyword';

        test('API呼び出しが成功したときにデータを返す', async () => {
            const mockDataForKeyword = {
                ...mockPostsResponseData,
                contents: mockPostsResponseData.contents // 外部API（microCMS）の検索システムで得られたデータにより上書きすることを想定
            };

            (client.get as jest.Mock).mockImplementation(({ endpoint, queries }) => {
                if (endpoint === 'posts' && queries.q === keyword) {
                    return Promise.resolve(mockDataForKeyword);
                }
                return Promise.resolve(defaultValue);
            });

            const data = await getPostsByKeyword(keyword);
            expect(data).toEqual(mockDataForKeyword);
            expect(client.get).toHaveBeenCalledWith({
                endpoint: 'posts',
                queries: expect.objectContaining({ q: keyword }),
                customRequestInit: {
                    next: {
                        revalidate: 300
                    }
                }
            });
        });
        
        test('getPostsByKeyword関数が、外部API（microCMS）の検索システムを模倣して投稿を取得する', async () => {
            const mockDataForKeyword = {
                ...mockPostsResponseData,
                contents: mockPostsResponseData.contents.filter((post: PostType) =>
                    post.title.includes(keyword)
                        || (post.content && post.content.includes(keyword))
                        || post.slug.includes(keyword))
            };

            (client.get as jest.Mock).mockImplementation(({ endpoint, queries }) => {
                if (endpoint === 'posts' && queries.q === keyword) {
                    return Promise.resolve(mockDataForKeyword);
                }
                return Promise.resolve(defaultValue);
            });

            const data = await getPostsByKeyword(keyword);
            expect(data).toEqual(mockDataForKeyword);
        });

        test('API呼び出しが失敗したときにデフォルト値を返す', async () => {
            await testApiCallFailure(getPostsByKeyword, keyword);
        });
    });

    describe('getPostBySlug', () => {
        test('API呼び出しが成功したときにデータを返す', async () => {
            const mockData = mockPostResponseData;

            (client.get as jest.Mock).mockResolvedValue(mockData);

            const data = await getPostBySlug('slug-1');
            expect(data).toEqual(mockData);
            expect(data.contents[0].slug).toEqual('slug-1');
            expect(data.contents[0].slug).not.toEqual('slug-2');
        });
        
        test('API呼び出しが失敗したときにデフォルト値を返す', async () => {
            await testApiCallFailure(getPostBySlug, 'slug');
        });
    });

    describe('getAllCategories', () => {
        test('API呼び出しが成功したときにデータを返す', async () => {
            const mockData = mockCategoriesResponseData;

            (client.get as jest.Mock).mockResolvedValue(mockData);

            const data = await getAllCategories();
            expect(data).toEqual(mockData);
        });

        test('API呼び出しが失敗したときにデフォルト値を返す', async () => {
            await testApiCallFailure(getAllCategories);
        });
    });

    describe('getAllTags', () => {
        test('API呼び出しが成功したときにデータを返す', async () => {
            const mockData = mockTagsResponseData;

            (client.get as jest.Mock).mockResolvedValue(mockData);

            const data = await getAllTags();
            expect(data).toEqual(mockData);
        });

        test('API呼び出しが失敗したときにデフォルト値を返す', async () => {
            await testApiCallFailure(getAllTags);
        });
    });
});
