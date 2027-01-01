import { PostType } from '../types/post';
import { getAllPosts, getPostsByCategory, getPostsByTag, getAllCategories, getAllTags } from './api';

export type SideCategoriesType = {
    slug: string,
    name: string,
    count: number
}[];
export type SideTagsType = SideCategoriesType;
export type SideSelectionsType = PostType[];

export const fetchSideCategories = async (): Promise<SideCategoriesType> => {
    const getPostCountByCategory = async (catID: string): Promise<number> => {
        const postsResponse = await getPostsByCategory(catID);
        return postsResponse.totalCount;
    };
    const categoriesResponse = await getAllCategories();
    const sideCategories = await Promise.all(categoriesResponse.contents.map(async (category) => {
        const count = await getPostCountByCategory(category.id);
        return {
            slug: category.slug,
            name: category.name,
            count: count
        };
    }));

    return sideCategories;
};

export const fetchSideTags = async (): Promise<SideTagsType> => {
    const getPostCountByTag = async (tagID: string): Promise<number> => {
        const postsResponse = await getPostsByTag(tagID);
        return postsResponse.totalCount;
    };
    const tagsResponse = await getAllTags();
    const sideTags = await Promise.all(tagsResponse.contents.map(async (tag) => {
        const count = await getPostCountByTag(tag.id);
        return {
            slug: tag.slug,
            name: tag.name,
            count: count
        };
    }));

    for (let i = sideTags.length - 1; i > 0; i--) { // Fisher-Yates シャッフル
        const j = Math.floor(Math.random() * (i + 1));
        [sideTags[i], sideTags[j]] = [sideTags[j], sideTags[i]];
    }

    return sideTags;
};

export const fetchSideSelections = async (): Promise<SideSelectionsType> => {
    let pageNum = 1;
    let allPosts: SideSelectionsType = [];
    let hasMore = true;

    while (hasMore) {
        const postsResponse = await getAllPosts(pageNum);
        allPosts = [...allPosts, ...postsResponse.contents];
        hasMore = postsResponse.offset + postsResponse.limit < postsResponse.totalCount;
        pageNum++;
    }

    const selectedPosts = allPosts.filter(post => post.selection);
    const sideSelections = selectedPosts.sort(() => 0.5 - Math.random()).slice(0, 4);

    return sideSelections;
};
