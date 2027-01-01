import React, { ReactNode } from 'react';
import { render, fireEvent } from '@testing-library/react';
import { DrawerContextType, DrawerContext } from '@/app/contexts/DrawerProvider';
import DrawerModal, { useFocusOnBtn, useDrawerTransition } from '@/app/components/layout/page/DrawerModal';
import useKeyboardNavigation from '@/app/hooks/useKeyboardNavigation';

interface TestComponentType {
    isOpen: boolean;
}

interface wrapperType {
    children: ReactNode;
}

const setupTestContext = () => {
    let isOpen = false;
    const setIsOpen = jest.fn().mockImplementation((newIsOpen: boolean) => {
        isOpen = newIsOpen;
    });
    const toggleModal = jest.fn();
    const focusOnBtn = false;
    const setFocusOnBtn = jest.fn();
    const naviCategories = {
        contents: [],
        totalCount: 0,
        offset: 0,
        limit: 0
    };
    const pageRef = React.createRef<HTMLDivElement>();
    const openBtnRef = React.createRef<HTMLButtonElement>();

    const wrapper = ({ children }: wrapperType) => (
        <DrawerContext.Provider value={{ isOpen, setIsOpen, toggleModal, focusOnBtn, setFocusOnBtn, naviCategories, pageRef, openBtnRef }}>
            {children}
        </DrawerContext.Provider>
    );

    return { setIsOpen, setFocusOnBtn, wrapper };
};

let focusMock: jest.Mock<void, []>;
const useTestKeyboardNavigation = () => {
    focusMock = jest.fn();
    const firstElemRef = {
        current: {
            ...document.createElement('button'),
            focus: focusMock
        }
    };
    useKeyboardNavigation(true, jest.fn(), firstElemRef, { current: null });
    return focusMock;
};

afterEach(() => {
    jest.restoreAllMocks();
    jest.clearAllMocks();
});

describe('useKeyboardNavigation', () => {
    let handleClose: jest.Mock;
    let map: { [key: string]: (event: KeyboardEvent) => void };

    const TestComponent = ({ isOpen }: TestComponentType) => {
        const handleClose = jest.fn();
        const button = document.createElement('button');
        const anchor = document.createElement('a');
        const firstElemRef = {
            current: {
                ...button,
                focus: jest.fn()
            } as HTMLButtonElement
        };
        const lastElemRef = {
            current: {
                ...anchor,
                focus: jest.fn()
            } as HTMLAnchorElement
        };

        useKeyboardNavigation(isOpen, handleClose, firstElemRef, lastElemRef);
        
        return null;
    };

    beforeEach(() => {
        handleClose = jest.fn();
        map = {};
        window.addEventListener = jest.fn((event, cb) => {
            map[event] = cb as (event: KeyboardEvent) => void;
        });
        window.removeEventListener = jest.fn((event, cb) => {
            if (map[event] === cb) {
                delete map[event];
            }
        });
    });
    
    afterEach(() => {
        handleClose.mockReset();
    });

    test('isOpenがtrueに変更されたときにkeydownとkeyupのイベントリスナーが追加されることを確認する', () => {
        const { rerender } = render(<TestComponent isOpen={false} />);
        rerender(<TestComponent isOpen={true} />);

        expect(map.keydown).toBeDefined();
        expect(map.keyup).toBeDefined();
    });

    test('isOpenがfalseに変更されたときにkeydownとkeyupのイベントリスナーが削除されることを確認する', () => {
        const { rerender } = render(<TestComponent isOpen={true} />);
        rerender(<TestComponent isOpen={false} />);

        expect(map.keydown).toBeUndefined();
        expect(map.keyup).toBeUndefined();
    });
});

describe('useKeyboardNavigation with focus', () => {
    test('isOpenがtrueのとき、フォーカスは最初の要素に設定される', () => {
        jest.useFakeTimers();

        const TestComponent = () => {
            focusMock = useTestKeyboardNavigation();
            return null;
        };

        render(<TestComponent />);

        jest.runAllTimers();

        expect(focusMock).toHaveBeenCalled();

        jest.useRealTimers();
    });
});

describe('useFocusOnBtn', () => {
    const TestComponent = () => {
        const { setFocusOnBtn } = useFocusOnBtn();
        const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
            event.preventDefault();
            if (setFocusOnBtn) {
                setFocusOnBtn(true);
            }
        };

        return <button onClick={handleClick}>Test Button</button>;
    };

    test('コンテキストからsetFocusOnBtnを返す', () => {
        const { setFocusOnBtn, wrapper } = setupTestContext();
        const { getByText } = render(<TestComponent />, { wrapper });

        fireEvent.click(getByText('Test Button'));
        expect(setFocusOnBtn).toHaveBeenCalledWith(true);
    });
});

jest.mock('next/navigation', () => ({
    usePathname: jest.fn(),
}));

describe('useDrawerTransition', () => {
    const TestComponent = () => {
        const { isOpen, lastPathname } = useDrawerTransition();
        return <div>{isOpen ? lastPathname : 'closed'}</div>;
    };

    test('isOpenがtrueに変更されたとき、TestComponentはlastPathnameを表示する', () => {
        const { setIsOpen, wrapper } = setupTestContext();
        const pathname = '/test';
        require('next/navigation').usePathname.mockReturnValue(pathname);
        
        const { rerender, getByText } = render(<TestComponent />, { wrapper });

        expect(getByText('closed')).toBeInTheDocument();

        setIsOpen(true);
        rerender(<TestComponent />);

        expect(getByText(pathname)).toBeInTheDocument();
    });

    test('pathnameが変更されたときにモーダルが閉じられ、lastPathnameが更新される', () => {
        const toggleModalMock: jest.Mock = jest.fn();
        const setFocusOnBtnMock: jest.Mock = jest.fn();
        const providerProps: DrawerContextType = {
            isOpen: true,
            setIsOpen: jest.fn(),
            toggleModal: toggleModalMock,
            focusOnBtn: false,
            setFocusOnBtn: setFocusOnBtnMock,
            naviCategories: {
                contents: [],
                totalCount: 0,
                offset: 0,
                limit: 0
            },
            pageRef: { current: null },
            openBtnRef: { current: null }
        }

        const { rerender } = render(
            <DrawerContext.Provider value={providerProps}>
                <DrawerModal />
            </DrawerContext.Provider>
        );

        require('next/navigation').usePathname.mockReturnValue('/new-path');
        rerender(
            <DrawerContext.Provider value={providerProps}>
                <DrawerModal />
            </DrawerContext.Provider>
        );

        expect(toggleModalMock).toHaveBeenCalled();
    });
});

describe('DrawerModal', () => {
    const TestComponent = () => <DrawerModal />;

    test('isOpenがtrueのときにレンダリングされる', () => {
        jest.spyOn(React, 'useContext').mockImplementation(() => ({ isOpen: true }));
        const { queryByRole } = render(<TestComponent />);
        
        expect(queryByRole('dialog')).toBeInTheDocument();
    });

    test('isOpenがfalseのときにレンダリングされない', () => {
        jest.spyOn(React, 'useContext').mockImplementation(() => ({ isOpen: false }));
        const { queryByRole } = render(<TestComponent />);

        expect(queryByRole('dialog')).not.toBeInTheDocument();
    });

    test('オーバーレイがクリックされたときに、handleClose（toggleModalとsetFocusOnBtn）が呼び出される', () => {
        const toggleModalMock: jest.Mock = jest.fn();
        const setFocusOnBtnMock: jest.Mock = jest.fn();
        const providerProps: DrawerContextType = {
            isOpen: true,
            setIsOpen: jest.fn(),
            toggleModal: toggleModalMock,
            focusOnBtn: false,
            setFocusOnBtn: setFocusOnBtnMock,
            naviCategories: {
                contents: [],
                totalCount: 0,
                offset: 0,
                limit: 0
            },
            pageRef: { current: null },
            openBtnRef: { current: null }
        }

        const { getByText } = render(
            <DrawerContext.Provider value={providerProps}>
                <DrawerModal />
            </DrawerContext.Provider>
        );

        expect(toggleModalMock).not.toHaveBeenCalled();

        fireEvent.click(getByText('ドロワーオーバーレイ'));
        expect(toggleModalMock).toHaveBeenCalled();
        expect(setFocusOnBtnMock).toHaveBeenCalledWith(true);
    });
});
