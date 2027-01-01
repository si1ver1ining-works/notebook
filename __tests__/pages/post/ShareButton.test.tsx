import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import ShareButton from '@/app/(pages)/post/[slug]/ShareButton';

describe('ShareButton', () => {
    test('クラッシュせずにレンダリングする', () => {
        const { getByLabelText } = render(<ShareButton />);
        expect(getByLabelText('Xでシェアする')).toBeInTheDocument();
        expect(getByLabelText('Facebookでシェアする')).toBeInTheDocument();
    });

    test('クリックすると新しいウィンドウが開く', () => {
        const { getByLabelText } = render(<ShareButton />);
        const XLink = getByLabelText('Xでシェアする');
        const facebookLink = getByLabelText('Facebookでシェアする');

        const mockWindowOpen = jest.fn();
        global.window.open = mockWindowOpen;

        fireEvent.click(XLink);
        expect(mockWindowOpen).toHaveBeenCalled();

        fireEvent.click(facebookLink);
        expect(mockWindowOpen).toHaveBeenCalled();

        mockWindowOpen.mockClear();
    });
});
