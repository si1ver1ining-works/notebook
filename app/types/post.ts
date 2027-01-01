import { z } from 'zod';

const CategorySchema = z.object({
    id: z.string(),
    createdAt: z.string(),
    updatedAt: z.string(),
    publishedAt: z.string(),
    revisedAt: z.string(),
    slug: z.string(),
    name: z.string()
});

export const ResponseCategorySchema = z.object({
    contents: z.array(CategorySchema),
    totalCount: z.number(),
    offset: z.number(),
    limit: z.number()
});

const TagSchema = CategorySchema;

export const ResponseTagSchema = z.object({
    contents: z.array(TagSchema),
    totalCount: z.number(),
    offset: z.number(),
    limit: z.number()
});

const EyecatchSchema = z.object({
    url: z.string().optional(),
    height: z.number().optional(),
    width: z.number().optional()
});

const SummarySchema = z.object({
    fieldId: z.string().optional(),
    textarea: z.string().optional()
});

const PostSchema = z.object({
    id: z.string(),
    createdAt: z.string(),
    updatedAt: z.string(),
    publishedAt: z.string(),
    revisedAt: z.string(),
    selection: z.boolean(),
    slug: z.string(),
    title: z.string(),
    category: CategorySchema,
    tags: z.array(TagSchema),
    eyecatch: EyecatchSchema.optional(),
    eyecatchAlt: z.string().optional(),
    summary: z.array(SummarySchema).nullable(),
    content: z.string().optional()
});

export const ResponsePostSchema = z.object({
    contents: z.array(PostSchema),
    totalCount: z.number(),
    offset: z.number(),
    limit: z.number()
});

export type PostType = z.infer<typeof PostSchema>;
export type CategoryType = z.infer<typeof CategorySchema>;
export type TagType = z.infer<typeof TagSchema>;

export type ResponsePostType = z.infer<typeof ResponsePostSchema>;
export type ResponseCategoryType = z.infer<typeof ResponseCategorySchema>;
export type ResponseTagType = z.infer<typeof ResponseTagSchema>;
