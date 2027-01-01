import React from 'react';
import { render, fireEvent, RenderResult } from '@testing-library/react';
import SearchForm from '@/app/components/layout/page/SearchForm';

describe('SearchForm', () => {
    const componentNames = ['Header', 'DrawerModal'];

    componentNames.forEach((componentName, index) => {
        let renderResult: RenderResult;
        let formElement: HTMLElement;
        let inputElement: HTMLInputElement;
        let buttonElement: HTMLButtonElement;

        beforeEach(() => {
            renderResult = render(<SearchForm componentName={componentName} />);
            const formElements = renderResult.getAllByRole('search');
            formElement = formElements[index];
            inputElement = renderResult.getAllByRole('searchbox')[index] as HTMLInputElement;
            buttonElement = renderResult.getAllByRole('button')[index] as HTMLButtonElement;
        });

        test(`${componentName} - クラッシュせずにレンダリングされる`, () => {
            expect(formElement).toBeInTheDocument();
            expect(inputElement).toBeInTheDocument();
            expect(inputElement).toHaveAttribute('name', 'keyword');
            expect(inputElement).toHaveAttribute('placeholder', 'サイト内検索');
            expect(buttonElement).toBeInTheDocument();
            expect(buttonElement).toHaveAttribute('type', 'submit');
        });

        test(`${componentName} - componentNameプロパティがクラス名に適切に反映される`, () => {
            expect(formElement.className).toContain(`${componentName}`);
        });
        
        test(`${componentName} - ユーザーが入力フィールドに何かを入力すると、その値が適切に反映される`, () => {
            fireEvent.change(inputElement, { target: { value: 'test query' } });
            expect(inputElement.value).toBe('test query');
        });

        test(`${componentName} - 送信ボタンをクリックすると、submitイベントが発生する`, () => {
            const handleSubmit = jest.fn();
            formElement.onsubmit = handleSubmit;

            fireEvent.submit(formElement);
            expect(handleSubmit).toHaveBeenCalled();

            handleSubmit.mockReset();
        });
    });
});
