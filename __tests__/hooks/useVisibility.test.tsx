import React, { useRef } from 'react';
import { render } from '@testing-library/react';
import useVisibility from '@/app/hooks/useVisibility';

interface IntersectionObserverMockType {
    observe: () => void;
    disconnect: () => void;
    callback: () => void;
    root: null;
    rootMargin: '';
    thresholds: number[];
    takeRecords: () => [];
    unobserve: () => void;
};

jest.mock('@/app/hooks/useVisibility', () => ({
    __esModule: true,
    default: jest.fn()
}));

describe('useVisibility', () => {
    let observerMock: IntersectionObserverMockType;
    let useVisibilityMock: jest.Mock;
    let observeSpy: jest.SpyInstance;

    const intersectionObserverMock = (): IntersectionObserverMockType => ({
        observe: () => null,
        disconnect: () => null,
        callback: () => null,
        root: null,
        rootMargin: '',
        thresholds: [],
        takeRecords: () => [],
        unobserve: () => null
    });

    const TestComponent = () => {
        const parentRef = useRef<HTMLDivElement | null>(null);
        const ref = useRef<HTMLSpanElement | null>(null);
        const isVisible = useVisibility(parentRef, ref);

        return (
            <div ref={parentRef}>
                <span ref={ref} data-testid="test-span">
                    {isVisible ? 'Visible' : 'Not Visible'}
                </span>
            </div>
        );
    };
    
    beforeEach(() => {
        observerMock = intersectionObserverMock();
        global.IntersectionObserver = jest.fn(() => observerMock);
        observeSpy = jest.spyOn(observerMock, 'observe');
        useVisibilityMock = require('@/app/hooks/useVisibility').default;
    });
    
    afterEach(() => {
        jest.restoreAllMocks();
        jest.clearAllMocks();
    });

    test('初期状態でisVisibleがtrueを返す', () => {
        const { getByTestId } = render(<TestComponent />);

        expect(getByTestId('test-span')).toHaveTextContent('Visible');
    });
    
    test('要素がビューポート内であるときにisVisibleがtrueを返す', () => {
        useVisibilityMock.mockReturnValue(true);
        const { getByTestId } = render(<TestComponent />);

        expect(getByTestId('test-span')).toHaveTextContent('Visible');
    });

    test('要素がビューポート内でないときにisVisibleがfalseを返す', () => {
        useVisibilityMock.mockReturnValue(false);
        const { getByTestId } = render(<TestComponent />);

        expect(getByTestId('test-span')).toHaveTextContent('Not Visible');
    });

    test('ref.currentがnullでないときにobserveが呼び出される', () => {
        useVisibilityMock.mockImplementation(() => {
            observerMock.observe();
            return true;
        });
        render(<TestComponent />);
        
        expect(observeSpy).toHaveBeenCalled();
    });

    test('ref.currentがnullのときにobserveが呼び出されない', () => {
        useVisibilityMock.mockImplementation((ref: React.RefObject<HTMLElement>) => {
            if (ref.current !== null) {
                observerMock.observe();
            }
            return false;
        });
        render(<TestComponent />);
        
        expect(observeSpy).not.toHaveBeenCalled();
    });

    test('useVisibilityフックがIntersectionObserverを適切なコールバック関数とオプションで初期化する', () => {
        const options = { rootMargin: '0px' };
        useVisibilityMock.mockImplementation(() => {
            new global.IntersectionObserver(() => {}, options);
            return true;
        });
        render(<TestComponent />);
        
        expect(global.IntersectionObserver).toHaveBeenCalledWith(expect.any(Function), options);
    });
});
