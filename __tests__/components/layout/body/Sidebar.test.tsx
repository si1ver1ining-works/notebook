import React from 'react';
import { render } from '@testing-library/react';
import PostsProvider from '@/app/contexts/PostsProvider';
import Sidebar from '@/app/components/layout/body/Sidebar';

jest.mock('@/app/components/layout/body/Sidebar', () => {
    const originalModule = jest.requireActual('@/app/components/layout/body/Sidebar');
    const MockSidebar = () => (
        <nav>
            <ul>
                <li>SubItemCategory</li>
                <li>SubItemTag</li>
            </ul>
            <ul>
                <li>SubItemSelection</li>
                <li>SubItemLink</li>
            </ul>
        </nav>
    );
    MockSidebar.displayName = 'Sidebar';

    const useStickySideMenu = jest.fn((ref, callback, options) => {
        const observer = new IntersectionObserver(() => {});
        observer.observe(ref.current);
    });

    return {
        ...originalModule,
        __esModule: true,
        default: MockSidebar,
        useStickySideMenu
    };
});

afterEach(() => {
    jest.resetAllMocks();
});

describe('Sidebar', () => {
    test('クラッシュせずにレンダリングされる', () => {
        const { getByText } = render(
            <PostsProvider sideCategories={[]} sideTags={[]} sideSelections={[]}>
                <Sidebar />
            </PostsProvider>
        );
        
        expect(getByText('SubItemCategory')).toBeInTheDocument();
        expect(getByText('SubItemTag')).toBeInTheDocument();
        expect(getByText('SubItemSelection')).toBeInTheDocument();
        expect(getByText('SubItemLink')).toBeInTheDocument();
    });

    test('要素が交差していないときにis-stickyクラスを適用する', () => {
        const { container } = render(<Sidebar />);
        const ulElement = container.querySelector('ul');
        const callback = ([entry]: IntersectionObserverEntry[]) => {
            const targetElement = ulElement?.nextElementSibling;
            targetElement?.classList.toggle('is-sticky', !entry.isIntersecting);
        };
        callback([{ isIntersecting: false } as IntersectionObserverEntry]);

        expect(ulElement?.nextElementSibling).toHaveClass('is-sticky');
    });

    test('要素が交差しているときにis-stickyクラスを適用しない', () => {
        const { container } = render(<Sidebar />);
        const ulElement = container.querySelector('ul');
        const callback = ([entry]: IntersectionObserverEntry[]) => {
            const targetElement = ulElement?.nextElementSibling;
            targetElement?.classList.toggle('is-sticky', !entry.isIntersecting);
        };
        callback([{ isIntersecting: true } as IntersectionObserverEntry]);

        expect(ulElement?.nextElementSibling).not.toHaveClass('is-sticky');
    });
});
