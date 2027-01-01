import React from 'react';
import { render, fireEvent, RenderResult } from '@testing-library/react';
import { DrawerContext } from '@/app/contexts/DrawerProvider';
import DrawerOpenButton from '@/app/components/layout/head/DrawerOpenButton';

const setIsOpen = jest.fn();
const toggleModal = jest.fn();
const setFocusOnBtn = jest.fn();
const naviCategories = {
    contents: [],
    totalCount: 0,
    offset: 0,
    limit: 0
};
const pageRef = React.createRef<HTMLDivElement>();
const openBtnRef = React.createRef<HTMLButtonElement>();
const mockContext = {
    isOpen: false,
    setIsOpen,
    toggleModal,
    focusOnBtn: false,
    setFocusOnBtn,
    naviCategories,
    pageRef,
    openBtnRef
};

describe('usePageFixed', () => {
    test('inert属性の追加と削除が正しく行われる', () => {
        const div = document.createElement('div');
        document.body.appendChild(div);
        const pageRef = { current: div };

        const { rerender } = render(
            <DrawerContext.Provider value={{ ...mockContext, pageRef }}>
                <DrawerOpenButton />
            </DrawerContext.Provider>
        );

        expect(div.getAttribute('inert')).toBeNull();

        rerender(
            <DrawerContext.Provider value={{ ...mockContext, isOpen: true, pageRef }}>
                <DrawerOpenButton />
            </DrawerContext.Provider>
        );

        expect(div.getAttribute('inert')).not.toBeNull();

        document.body.removeChild(div);
    });
});

describe('DrawerOpenButton', () => {
    let button: HTMLButtonElement;
    let rerender: RenderResult['rerender'];

    beforeEach(() => {
        const result = render(
            <DrawerContext.Provider value={mockContext}>
                <DrawerOpenButton />
            </DrawerContext.Provider>
        );
        button = result.getByRole('button', { name: 'ドロワーメニューを開く' }) as HTMLButtonElement;
        rerender = result.rerender;
    });
    
    afterEach(() => {
        jest.clearAllMocks();
    });

    test('クラッシュせずにレンダリングされる', () => {
        expect(button).toBeInTheDocument();
    });

    test('ボタンが正確なaria-labelとaria-haspopupとaria-expanded属性を持つ', () => {
        expect(button).toHaveAttribute('aria-label', 'ドロワーメニューを開く');
        expect(button).toHaveAttribute('aria-haspopup', 'true');
        expect(button).toHaveAttribute('aria-expanded', 'false');
    });

    test('クリック時にaria-expanded属性が切り替わる', () => {
        expect(button.getAttribute('aria-expanded')).toBe('false');

        fireEvent.click(button);
        expect(mockContext.toggleModal).toHaveBeenCalled();

        rerender(
            <DrawerContext.Provider value={{ ...mockContext, isOpen: true }}>
                <DrawerOpenButton />
            </DrawerContext.Provider>
        );

        expect(button.getAttribute('aria-expanded')).toBe('true');
    });
});

describe('DrawerOpenButton with focusOnBtn', () => {
    test('focusOnBtnがtrueのとき、ボタンにフォーカスを当ててfocusOnBtnをリセットする', () => {
        let focusOnBtn = true;
        const setFocusOnBtn = jest.fn((value) => {
            focusOnBtn = value;
        });

        const { getByRole } = render(
            <DrawerContext.Provider value={{ ...mockContext, focusOnBtn, setFocusOnBtn }}>
                <DrawerOpenButton />
            </DrawerContext.Provider>
        );

        const button = getByRole('button', { name: 'ドロワーメニューを開く' });

        expect(document.activeElement).toBe(button);
        expect(setFocusOnBtn).toHaveBeenCalledWith(false);
    });
});
