import React, { ReactNode, createContext } from 'react';
import { SideCategoriesType, SideTagsType, SideSelectionsType } from '../libs/fetcher';

export interface PostsContextType {
    sideCategories: SideCategoriesType;
    sideTags: SideTagsType;
    sideSelections: SideSelectionsType;
}

interface PostsProviderType extends PostsContextType {
    children: ReactNode;
}

export const PostsContext = createContext<PostsContextType | undefined>(undefined);

const PostsProvider = ({ children, sideCategories, sideTags, sideSelections }: PostsProviderType) => {
    return (
        <PostsContext.Provider value={{ sideCategories, sideTags, sideSelections }}>
            {children}
        </PostsContext.Provider>
    );
};

export default PostsProvider;
