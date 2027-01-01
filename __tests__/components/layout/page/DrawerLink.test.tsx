import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import DrawerLink from '@/app/components/layout/page/DrawerLink';

const mockToggleModal = jest.fn();

jest.mock('@/app/components/layout/page/DrawerModal', () => ({
    useDrawerTransition: () => ({
        toggleModal: mockToggleModal,
        pathname: '/current-page'
    })
}));

describe('DrawerLink', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    test('同一ページリンクがレンダリングされたときに、aria-current属性がpageに設定される', () => {
        const { getByRole } = render(<DrawerLink className="" href="/current-page">Test</DrawerLink>);
        
        expect(getByRole('link', { name: 'Test' })).toHaveAttribute('aria-current', 'page');
    });

    test('別のページリンクがレンダリングされたときに、aria-current属性が設定されない', () => {
        const { getByRole } = render(<DrawerLink className="" href="/another-page">Test</DrawerLink>);
        
        expect(getByRole('link', { name: 'Test' })).not.toHaveAttribute('aria-current');
    });

    test('同一ページへのリンクがクリックされたときに、toggleModalが呼び出される', () => {
        const { getByRole } = render(<DrawerLink className="" href="/current-page">Test</DrawerLink>);

        fireEvent.click(getByRole('link', { name: 'Test' }));
        expect(mockToggleModal).toHaveBeenCalledTimes(1);
    });
    
    test('別のページへのリンクがクリックされたときに、toggleModalが呼び出されない', () => {
        const { getByRole } = render(<DrawerLink className="" href="/another-page">Test</DrawerLink>);

        fireEvent.click(getByRole('link', { name: 'Test' }));
        expect(mockToggleModal).toHaveBeenCalledTimes(0);
    });
});
