import React from 'react';
import { render, screen } from '@testing-library/react';
import Pagination from '@/app/(pages)/(archive)/Pagination';

describe('Pagination', () => {
    const baseUrl = '/test';
    const totalCount = 100;
    const offset = 10;
    const limit = 10;

    const setupProps = (pageNum: number) => {
        const props = { baseUrl, pageNum, totalCount, offset, limit };
        render(<Pagination {...props} />);
        
        return props;
    }
    
    test('最初のページが正しくレンダリングされる', () => {
        const props = setupProps(1);

        expect(screen.getByRole('link', { name: '最初のページを表示する' })).toHaveAttribute('href', props.baseUrl);
        expect(screen.getByRole('link', { name: '前のページを表示する' })).toHaveAttribute('href', props.baseUrl);
        expect(screen.getByRole('link', { name: '次のページを表示する' })).toHaveAttribute('href', `${props.baseUrl}?page=2`);
        expect(screen.getByRole('link', { name: '最後のページを表示する' })).toHaveAttribute('href', `${props.baseUrl}?page=10`);
        expect(screen.getByText(props.pageNum.toString())).toBeInTheDocument();
        expect(screen.getByText(`Showing ${props.offset + 1} to ${Math.min(props.offset + props.limit, props.totalCount)} of ${props.totalCount} results`)).toBeInTheDocument();
    });

    test('中間のページが正しくレンダリングされる', () => {
        const props = setupProps(5);

        expect(screen.getByRole('link', { name: '最初のページを表示する' })).toHaveAttribute('href', props.baseUrl);
        expect(screen.getByRole('link', { name: '前のページを表示する' })).toHaveAttribute('href', `${props.baseUrl}?page=4`);
        expect(screen.getByRole('link', { name: '次のページを表示する' })).toHaveAttribute('href', `${props.baseUrl}?page=6`);
        expect(screen.getByRole('link', { name: '最後のページを表示する' })).toHaveAttribute('href', `${props.baseUrl}?page=10`);
        expect(screen.getByText(props.pageNum.toString())).toBeInTheDocument();
        expect(screen.getByText(`Showing ${props.offset + 1} to ${Math.min(props.offset + props.limit, props.totalCount)} of ${props.totalCount} results`)).toBeInTheDocument();
    });

    test('最後のページが正しくレンダリングされる', () => {
        const props = setupProps(10);

        expect(screen.getByRole('link', { name: '最初のページを表示する' })).toHaveAttribute('href', props.baseUrl);
        expect(screen.getByRole('link', { name: '前のページを表示する' })).toHaveAttribute('href', `${props.baseUrl}?page=9`);
        expect(screen.getByRole('link', { name: '次のページを表示する' })).toHaveAttribute('href', `${props.baseUrl}?page=10`);
        expect(screen.getByRole('link', { name: '最後のページを表示する' })).toHaveAttribute('href', `${props.baseUrl}?page=10`);
        expect(screen.getByText(props.pageNum.toString())).toBeInTheDocument();
        expect(screen.getByText(`Showing ${props.offset + 1} to ${Math.min(props.offset + props.limit, props.totalCount)} of ${props.totalCount} results`)).toBeInTheDocument();
    });
});
