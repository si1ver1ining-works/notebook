import React from 'react';
import { render } from '@testing-library/react';
import { DrawerContext } from '@/app/contexts/DrawerProvider';
import DrawerNaviList from '@/app/components/layout/page/DrawerNaviList';
import mockCategoriesResponseData from '@/__tests__/__mocks__/mockCategoriesResponseData';

describe('DrawerNaviList', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    test('クラッシュせずにレンダリングされる', () => {
        const { getByRole, queryByRole } = render(
            <DrawerContext.Provider value={{
                isOpen: false,
                setIsOpen: jest.fn(),
                toggleModal: jest.fn(),
                focusOnBtn: false,
                setFocusOnBtn: jest.fn(),
                naviCategories: mockCategoriesResponseData,
                pageRef: React.createRef<HTMLDivElement>(),
                openBtnRef: React.createRef<HTMLButtonElement>()
            }}>
                <DrawerNaviList lastElemRef={React.createRef()} />
            </DrawerContext.Provider>
        );

        expect(getByRole('link', { name: 'blog' })).toBeInTheDocument();
        
        const existingCategories = ['A', 'B', 'C', 'D'];
        const nonExistingCategory = 'E';
        for (let category of existingCategories) {
            expect(getByRole('link', { name: `カテゴリー「category-name-${category}」` })).toBeInTheDocument();
        }
        expect(queryByRole('link', { name: `カテゴリー「category-name-${nonExistingCategory}」` })).not.toBeInTheDocument();
        
        expect(getByRole('link', { name: 'about' })).toBeInTheDocument();
    });
});
