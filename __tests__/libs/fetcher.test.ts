import { PostType, CategoryType, TagType } from '@/app/types/post';
import { getAllPosts, getPostsByCategory, getPostsByTag, getAllCategories, getAllTags } from '@/app/libs/api';
import { SideTagsType, fetchSideCategories, fetchSideTags, fetchSideSelections } from '@/app/libs/fetcher';
import mockPostsResponseData from '../__mocks__/mockPostsResponseData';
import mockCategoriesResponseData from '../__mocks__/mockCategoriesResponseData';
import mockTagsResponseData from '../__mocks__/mockTagsResponseData';

jest.mock('@/app/libs/api');

const mockedGetPostsByCategory = getPostsByCategory as jest.MockedFunction<typeof getPostsByCategory>;
const mockedGetAllCategories = getAllCategories as jest.MockedFunction<typeof getAllCategories>;
const mockedGetPostsByTag = getPostsByTag as jest.MockedFunction<typeof getPostsByTag>;
const mockedGetAllTags = getAllTags as jest.MockedFunction<typeof getAllTags>;
const mockedGetAllPosts = getAllPosts as jest.MockedFunction<typeof getAllPosts>;

describe('fetcher', () => {
    const perPage = 10;

    beforeEach(() => {
        jest.resetAllMocks();
    });

    describe('fetchSideCategories', () => {
        test('各カテゴリーに対して、正しい投稿数を含むデータを返す', async () => {
            const categories = mockCategoriesResponseData.contents;
            categories.forEach((category: CategoryType, index: number) => {
                mockedGetPostsByCategory.mockResolvedValueOnce({
                    contents: [],
                    totalCount: (index + 1) * 10,
                    offset: 0,
                    limit: perPage
                });
            });
            mockedGetAllCategories.mockResolvedValue(mockCategoriesResponseData);

            const result = await fetchSideCategories();
            expect(result).toEqual(categories.map((category: CategoryType, index: number) => ({
                slug: category.slug,
                name: category.name,
                count: (index + 1) * 10
            })));
            
            expect(mockedGetPostsByCategory).toHaveBeenCalledTimes(categories.length);
            expect(mockedGetAllCategories).toHaveBeenCalledTimes(1);
        });
    });

    describe('fetchSideTags', () => {
        test('各タグに対して、正しい投稿数を含むデータを返す', async () => {
            const tags = mockTagsResponseData.contents;
            tags.forEach((tag: TagType, index: number) => {
                mockedGetPostsByTag.mockResolvedValueOnce({
                    contents: [],
                    totalCount: (index + 1) * 10,
                    offset: 0,
                    limit: perPage
                });
            });
            mockedGetAllTags.mockResolvedValue(mockTagsResponseData);

            const result = await fetchSideTags();
            expect(result.length).toEqual(tags.length);
            expect(new Set(result)).toEqual(new Set(tags.map((tag: TagType, index: number) => ({
                slug: tag.slug,
                name: tag.name,
                count: (index + 1) * 10
            }))));
            
            expect(mockedGetPostsByTag).toHaveBeenCalledTimes(tags.length);
            expect(mockedGetAllTags).toHaveBeenCalledTimes(1);
        });

        test('シャッフルが行われていることを確認する', async () => {
            const results: SideTagsType[] = [];
            for (let i = 0; i < 10; i++) {
                mockedGetPostsByTag.mockResolvedValue({
                    contents: [],
                    totalCount: 10,
                    offset: 0,
                    limit: perPage
                });
                mockedGetAllTags.mockResolvedValue(mockTagsResponseData);
                
                const result = await fetchSideTags();
                results.push(result);
            }

            const uniqueResults = new Set(results.map(result => JSON.stringify(result)));
            expect(uniqueResults.size).toBe(results.length);
        });
    });

    describe('fetchSideSelections', () => {
        test('おすすめ記事に対し、適切にフィルタリングとランダム選択を経て、正しい投稿数を含むデータを返す', async () => {
            let callCount = 0;
            const contentsCopy = [...mockPostsResponseData.contents];
            mockedGetAllPosts.mockImplementation(async (pageNum: number = 1) => {
                callCount++;
                const contents = contentsCopy.splice(0, perPage);

                return {
                    contents: contents,
                    totalCount: 30,
                    offset: (pageNum - 1) * perPage,
                    limit: callCount < 4 ? perPage : 0
                }
            });

            const result = await fetchSideSelections();
            expect(result.length).toEqual(4);
            result.forEach((post: PostType) => {
                expect(mockPostsResponseData.contents.filter((p: PostType) => p.selection)).toContainEqual(post);
            });
            
            expect(mockedGetAllPosts).toHaveBeenCalledTimes(Math.ceil(mockPostsResponseData.totalCount / perPage));
        });
    });
});
