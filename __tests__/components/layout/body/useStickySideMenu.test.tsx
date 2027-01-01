import React from 'react';
import { render } from '@testing-library/react';
import { useStickySideMenu } from '@/app/components/layout/body/Sidebar';

describe('useStickySideMenu', () => {
    let observe = jest.fn();
    let unobserve = jest.fn();
    let ref: React.RefObject<HTMLUListElement>;
    let callback: () => void;
    let options: IntersectionObserverInit;
    
    const setupTest = (matches: boolean) => {
        const TestComponent = () => {
            useStickySideMenu(ref, callback, options);
            return null;
        };
        
        window.matchMedia = jest.fn().mockImplementation(query => ({
            matches,
            media: query,
            onchange: null,
            addListener: jest.fn(),
            removeListener: jest.fn()
        }));

        return render(<TestComponent />);        
    }

    beforeEach(() => {
        global.IntersectionObserver = jest.fn(() => ({
            observe,
            unobserve,
            disconnect: jest.fn(),
            takeRecords: jest.fn(),
            root: null,
            rootMargin: '',
            thresholds: []
        }));

        observe.mockClear();
        unobserve.mockClear();

        ref = { current: document.createElement('ul') };
        callback = jest.fn();
        options = {};
    });
    
    afterEach(() => {
        jest.clearAllMocks();
    });

    test('matchesがtrue（ウィンドウ幅が1024px以上）のときにobserveを呼び出す', () => {
        setupTest(true);
        expect(observe).toHaveBeenCalledWith(ref.current);
    });
    
    test('matchesがfalse（ウィンドウ幅が1024px未満）のときにobserveを呼び出さない', () => {
        setupTest(false);
        expect(observe).not.toHaveBeenCalled();
    });

    test('クリーンアップ時にunobserveを呼び出す', () => {
        const { unmount } = setupTest(true);
        
        unmount();
        expect(unobserve).toHaveBeenCalledWith(ref.current);
    });
});
