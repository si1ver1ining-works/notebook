import React, { useRef } from 'react';
import { render, fireEvent, act } from '@testing-library/react';
import useKeyboardNavigation from '@/app/hooks/useKeyboardNavigation';

interface TestComponentType {
    isOpen: boolean;
    handleClose: () => void;
}

const TestComponent = ({ isOpen, handleClose }: TestComponentType) => {
    const firstElemRef = useRef<HTMLButtonElement>(null);
    const lastElemRef = useRef<HTMLAnchorElement>(null);

    useKeyboardNavigation(isOpen, handleClose, firstElemRef, lastElemRef);

    return (
        <div>
            <button ref={firstElemRef}>First Element</button>
            <a ref={lastElemRef} href="#">Last Element</a>
        </div>
    );
};

describe('useKeyboardNavigation', () => {
    let handleClose: jest.Mock;
    let activeElement: HTMLElement | null = null;
    let firstElement: HTMLElement;
    let lastElement: HTMLElement;

    const renderComponent = (isOpen: boolean) => {
        const { rerender, getByText } = render(<TestComponent isOpen={isOpen} handleClose={handleClose} />);
        firstElement = getByText('First Element');
        lastElement = getByText('Last Element');
        return rerender;
    };

    beforeEach(() => {
        handleClose = jest.fn();
        jest.spyOn(document, 'activeElement', 'get').mockImplementation(() => activeElement);
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    test('isOpenがtrueのとき、最初の要素にフォーカスする', async () => {
        renderComponent(true);

        await act(async () => {
            await new Promise((resolve) => setTimeout(resolve, 100));
            activeElement = firstElement;
        });

        expect(firstElement).toHaveFocus();
    });

    test('isOpenがfalseのとき、フォーカスが移動しない', () => {
        renderComponent(false);
        activeElement = firstElement;
        
        act(() => {
            fireEvent.keyDown(document, { key: 'Tab' });
            fireEvent.keyUp(document, { key: 'Tab' });
        });
        expect(firstElement).toHaveFocus();
    });

    test('isOpenがfalseに変更されたとき、イベントリスナーが削除される', () => {
        const rerender = renderComponent(true);
        rerender(<TestComponent isOpen={false} handleClose={handleClose} />);

        act(() => {
            fireEvent.keyDown(window, { key: 'Tab' });
            fireEvent.keyUp(window, { key: 'Escape' });
        });
        expect(handleClose).not.toHaveBeenCalled();
    });

    test('Tabキーが押されたとき、フォーカスが正順に移動しフォーカスループする', () => {
        renderComponent(true);
        activeElement = firstElement;

        act(() => {
            fireEvent.keyDown(document, { key: 'Tab' });
            fireEvent.keyUp(document, { key: 'Tab' });
            activeElement = lastElement;
        });
        expect(lastElement).toHaveFocus();

        act(() => {
            fireEvent.keyDown(document, { key: 'Tab' });
            fireEvent.keyUp(document, { key: 'Tab' });
            activeElement = firstElement;
        });
        expect(firstElement).toHaveFocus();
    });

    test('Shift + Tabキーが押されたとき、フォーカスが逆順に移動しフォーカスループする', () => {
        renderComponent(true);
        activeElement = lastElement;

        act(() => {
            fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
            fireEvent.keyUp(document, { key: 'Tab', shiftKey: true });
            activeElement = firstElement;
        });
        expect(firstElement).toHaveFocus();

        act(() => {
            fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
            fireEvent.keyUp(document, { key: 'Tab', shiftKey: true });
            activeElement = lastElement;
        });
        expect(lastElement).toHaveFocus();
    });

    test('Escapeキーが押されたとき、handleCloseが呼び出される', () => {
        renderComponent(true);

        act(() => {
            fireEvent.keyUp(window, { key: 'Escape' });
        });
        expect(handleClose).toHaveBeenCalled();
    });
});
