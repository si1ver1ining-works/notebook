import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import DrawerCloseButton from '@/app/components/layout/page/DrawerCloseButton';

describe('DrawerCloseButton', () => {
    let handleClose: jest.Mock;
    let getByRole: Function;
    
    beforeEach(() => {
        handleClose = jest.fn();
        const result = render(<DrawerCloseButton handleClose={handleClose} firstElemRef={React.createRef()} />);
        getByRole = result.getByRole;
    });
    
    afterEach(() => {
        jest.clearAllMocks();
    });
    
    test('クラッシュせずにレンダリングされる', () => {
        expect(getByRole('button', { name: 'ドロワーメニューを閉じる' })).toBeInTheDocument();
    });

    test('クリックされたときにhandleCloseが呼び出される', () => {
        fireEvent.click(getByRole('button', { name: 'ドロワーメニューを閉じる' }));
        expect(handleClose).toHaveBeenCalledTimes(1);
    });
});
