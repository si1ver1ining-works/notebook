import React from 'react';
import { render, RenderResult } from '@testing-library/react';
import Body from '@/app/components/layout/body/Body';

jest.mock('@/app/components/layout/body/Sidebar', () => {
    const MockSidebar = () => <nav>Sidebar</nav>;
    MockSidebar.displayName = 'Sidebar';
    
    return MockSidebar;
});

describe('Body', () => {
    let getByRole: RenderResult['getByRole'];
    let getByText: RenderResult['getByText']

    beforeEach(() => {
        const result = render(<Body><p>Test children</p></Body>);
        getByRole = result.getByRole;
        getByText = result.getByText;
    });

    test('クラッシュせずにレンダリングされる', () => {
        expect(getByRole('main')).toBeInTheDocument();
    });

    test('子要素を正しくレンダリングする', () => {
        expect(getByText('Test children')).toBeInTheDocument();
    });

    test('Sidebarコンポーネントをレンダリングする', () => {
        expect(getByText('Sidebar')).toBeInTheDocument();
    });
});
