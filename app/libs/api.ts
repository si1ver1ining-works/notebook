import { z } from 'zod';
import { createClient } from 'microcms-js-sdk';
import { ResponsePostSchema, ResponseCategorySchema, ResponseTagSchema, ResponsePostType, ResponseCategoryType, ResponseTagType } from '../types/post';
import logger from './logger';

interface QueriesType {
    q?: string;
    filters?: string;
    fields?: string;
    orders?: string;
    offset?: number;
    limit?: number;
}

if (!process.env.SERVICE_DOMAIN || !process.env.API_KEY) {
    const errorMessage = 'Environment variables SERVICE_DOMAIN and API_KEY must be set.';
    logger.error(errorMessage);
    throw new Error(errorMessage);
}

export const client = createClient({
    serviceDomain: process.env.SERVICE_DOMAIN,
    apiKey: process.env.API_KEY
});

export const fetchData = async <T>(
    endpoint: string,
    queries: QueriesType,
    schema: z.ZodSchema<T>,
    errorMessage: string = 'An error occurred.'
): Promise<T> => {
    try {
        const response = await client.get({
            endpoint,
            queries,
            customRequestInit: {
                next: {
                    revalidate: 300
                }
            }
        });
        const result = schema.safeParse(response);
        if (!result.success) {
            throw new Error(errorMessage);
        }
        return result.data;
    } catch (error: unknown) {
        if (error instanceof Error) {
            logger.error(`Error in fetchData: ${error.message}`);
            if (error.message === errorMessage) {
                throw error;
            }
        }
        return {
            contents: [],
            totalCount: 0,
            offset: 0,
            limit: 0
        } as T;
    }
};

export const getAllPosts = (pageNum = 1, limit = 10): Promise<ResponsePostType> => {
    const offset = (pageNum - 1) * limit;

    return fetchData(
        'posts',
        {
            fields: 'id,createdAt,updatedAt,publishedAt,revisedAt,selection,slug,title,eyecatch,eyecatchAlt,summary,category,tags',
            orders: '-publishedAt',
            offset: offset,
            limit: limit
        },
        ResponsePostSchema,
        'Failed to get posts in getAllPosts.'
    );
};

export const getPostsByCategory = (catID: string, pageNum = 1, limit = 10): Promise<ResponsePostType> => {
    const offset = (pageNum - 1) * limit;

    return fetchData(
        'posts',
        {
            filters: `category[equals]${catID}`,
            fields: 'id,createdAt,updatedAt,publishedAt,revisedAt,selection,slug,title,eyecatch,eyecatchAlt,summary,category,tags',
            orders: '-publishedAt',
            offset: offset,
            limit: limit
        },
        ResponsePostSchema,
        'Failed to get posts in getPostsByCategory.'
    );
};

export const getPostsByTag = (tagID: string, pageNum = 1, limit = 10): Promise<ResponsePostType> => {
    const offset = (pageNum - 1) * limit;

    return fetchData(
        'posts',
        {
            filters: `tags[contains]${tagID}`,
            fields: 'id,createdAt,updatedAt,publishedAt,revisedAt,selection,slug,title,eyecatch,eyecatchAlt,summary,category,tags',
            orders: '-publishedAt',
            offset: offset,
            limit: limit
        },
        ResponsePostSchema,
        'Failed to get posts in getPostsByTag.'
    );
};

export const getPostsByKeyword = (keyword: string, pageNum = 1, limit = 10): Promise<ResponsePostType> => {
    const offset = (pageNum - 1) * limit;
    
    return fetchData(
        'posts',
        {
            q: keyword,
            fields: 'id,createdAt,updatedAt,publishedAt,revisedAt,selection,slug,title,eyecatch,eyecatchAlt,summary,category,tags',
            orders: '-publishedAt',
            offset: offset,
            limit: limit
        },
        ResponsePostSchema,
        'Failed to get posts in getPostsByKeyword.'
    );
};

export const getPostBySlug = (slug: string): Promise<ResponsePostType> => {
    return fetchData(
        'posts',
        {
            filters: `slug[equals]${slug}`
        },
        ResponsePostSchema,
        `Failed to get post: "${slug}" in getPostBySlug.`
    );
};

export const getAllCategories = (limit = 4): Promise<ResponseCategoryType> => {
    return fetchData(
        'categories',
        {
            limit: limit
        },
        ResponseCategorySchema,
        'Failed to get categories in getAllCategories.'
    );
};

export const getAllTags = (limit = 100): Promise<ResponseTagType> => {
    return fetchData(
        'tags',
        {
            limit: limit
        },
        ResponseTagSchema,
        'Failed to get Tags in getAllTags.'
    );
};
