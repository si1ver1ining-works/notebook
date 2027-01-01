import React from 'react';
import { render } from '@testing-library/react';
import ConvertDate from '@/app/(pages)/post/[slug]/ConvertDate';

describe('ConvertDate', () => {
    test('日付が正しく変換されてレンダリングされる', () => {
        const testDate = '2024-01-01T00:00:00.000Z';
        const { getByRole } = render(<ConvertDate dateISO={testDate} />);

        const timeElement = getByRole('time');
        expect(timeElement).toBeInTheDocument();
        expect(timeElement).toHaveAttribute('dateTime', testDate);
        expect(timeElement).toHaveAttribute('content', '2024-01-01');
        expect(timeElement.textContent).toBe('2024年1月1日');
    });
});
