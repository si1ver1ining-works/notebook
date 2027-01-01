'use client'

import React, { useRef } from 'react';
import { ThemeProvider } from 'next-themes';
import { ResponseCategoryType } from '@/app/types/post';
import { SideCategoriesType, SideTagsType, SideSelectionsType } from '@/app/libs/fetcher';
import DrawerProvider from '@/app/contexts/DrawerProvider';
import PostsProvider from '@/app/contexts/PostsProvider';
import useUpdateOgpPrefix from '@/app/hooks/useUpdateOgpPrefix';
import DrawerModal from './DrawerModal';
import Header from '../head/Header';
import Body from '../body/Body';
import Footer from '../foot/Footer';
import styles from '@/app/styles/modules/components/layout/page/Page.module.scss';

interface PageType {
    children: React.ReactNode;
    naviCategories: ResponseCategoryType;
    sideCategories: SideCategoriesType;
    sideTags: SideTagsType;
    sideSelections: SideSelectionsType;
}

const Page = ({ children, naviCategories, sideCategories, sideTags, sideSelections }: PageType) => {
    const pageRef = useRef<HTMLDivElement | null>(null);
    useUpdateOgpPrefix();

    return (
        <ThemeProvider>
            <DrawerProvider naviCategories={naviCategories} pageRef={pageRef}>
                <div id="page" className={styles.module} ref={pageRef}>
                    <Header />
                    <PostsProvider sideCategories={sideCategories} sideTags={sideTags} sideSelections={sideSelections}>
                        <Body>{children}</Body>
                    </PostsProvider>
                    <Footer />
                </div>
                <DrawerModal />
            </DrawerProvider>
        </ThemeProvider>
    );
};

export default Page;
