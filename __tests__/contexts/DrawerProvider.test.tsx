import React, { useContext } from 'react';
import { render, act, fireEvent, Matcher, SelectorMatcherOptions } from '@testing-library/react';
import { CategoryType } from '@/app/types/post';
import DrawerProvider, { DrawerContext } from '@/app/contexts/DrawerProvider';
import mockCategoriesResponseData from '../__mocks__/mockCategoriesResponseData';

describe('DrawerProvider', () => {
    describe('naviCategories / pageRef / openBtnRef', () => {
        test('naviCategoriesがコンテキストに渡される', () => {
            const TestComponent = () => {
                const drawerContext = useContext(DrawerContext);
                if (!drawerContext) {
                    return null;
                }
                const { naviCategories } = drawerContext;

                return (
                    <div>
                        {naviCategories.contents.map((category: CategoryType, index: number) => (
                            <div key={index}>{category.name}</div>
                        ))}
                    </div>
                );
            };

            const naviCategoriesValue = mockCategoriesResponseData;
            const { getByText } = render(
                <DrawerProvider naviCategories={naviCategoriesValue} pageRef={null}>
                    <TestComponent />
                </DrawerProvider>
            );

            naviCategoriesValue.contents.forEach((category: CategoryType) => {
                expect(getByText(category.name)).toBeInTheDocument();
            });
        });

        test('pageRefがコンテキストに渡される', () => {
            const TestComponent = () => {
                const drawerContext = useContext(DrawerContext);
                if (!drawerContext) {
                    return null;
                }
                const { pageRef } = drawerContext;

                return (
                    <div>
                        <div ref={pageRef}>Page</div>
                        <button>Open</button>
                    </div>
                );
            };

            const naviCategoriesValue = mockCategoriesResponseData;
            const pageRef = React.createRef<HTMLDivElement>();
            const { getByText } = render(
                <DrawerProvider naviCategories={naviCategoriesValue} pageRef={pageRef}>
                    <TestComponent />
                </DrawerProvider>
            );

            expect(pageRef.current).toEqual(getByText('Page'));
        });

        test('openBtnRefがコンテキストに渡される', () => {
            let testOpenBtnRef = React.createRef<HTMLButtonElement>();
            
            const TestComponent = () => {
                const drawerContext = useContext(DrawerContext);
                if (!drawerContext || !drawerContext.openBtnRef) {
                    return null;
                }
                const { openBtnRef } = drawerContext;
                testOpenBtnRef = openBtnRef;
                expect(openBtnRef).not.toBeNull();
                
                return <button ref={openBtnRef} data-testid="test-button" />;
            };

            const naviCategoriesValue = mockCategoriesResponseData;
            const pageRef = React.createRef<HTMLDivElement>();

            const { getByTestId }  = render(
                <DrawerProvider naviCategories={naviCategoriesValue} pageRef={pageRef}>
                    <TestComponent />
                </DrawerProvider>
            );

            const button = getByTestId('test-button');
            expect(button).toBeInTheDocument();
            expect(button).toEqual(testOpenBtnRef.current);
        });
    });

    describe('isOpen / toggleModal', () => {
        let getByText: (id: Matcher, options?: SelectorMatcherOptions | undefined) => HTMLElement;

        const TestComponent = () => {
            const drawerContext = useContext(DrawerContext);
            if (!drawerContext) {
                return null;
            }
            const { isOpen, toggleModal } = drawerContext;

            return (
                <div>
                    <div>{isOpen ? 'Open' : 'Close'}</div>
                    <button onClick={toggleModal}>Toggle</button>
                </div>
            );
        };

        beforeEach(() => {
            const naviCategoriesValue = mockCategoriesResponseData;
            const result = render(
                <DrawerProvider naviCategories={naviCategoriesValue} pageRef={null}>
                    <TestComponent />
                </DrawerProvider>
            );
            getByText = result.getByText;
        });

        test('toggleModalが呼び出されたときに、isOpenの状態が切り替わる', () => {
            expect(getByText('Close')).toBeInTheDocument();

            fireEvent.click(getByText('Toggle'));
            expect(getByText('Open')).toBeInTheDocument();
        });

        test('toggleModal遷移中で新たにtoggleModalが呼び出されたときに、isOpenの状態が切り替わらない', async () => {
            expect(getByText('Close')).toBeInTheDocument();

            fireEvent.click(getByText('Toggle'));
            fireEvent.click(getByText('Toggle'));
            await act(() => new Promise(r => setTimeout(r, 500)));
            expect(getByText('Open')).toBeInTheDocument();

            fireEvent.click(getByText('Toggle'));
            expect(getByText('Close')).toBeInTheDocument();
        });
    });

    describe('focusOnBtn', () => {
        test('setFocusOnBtnが呼び出されたときに、focusOnBtnの状態が設定される', () => {
            const TestComponent = () => {
                const drawerContext = useContext(DrawerContext);
                if (!drawerContext) {
                    return null;
                }
                const { focusOnBtn, setFocusOnBtn } = drawerContext;
                const handleClick = () => setFocusOnBtn(true);

                return (
                    <div>
                        <div>{focusOnBtn ? 'Focused' : 'Not Focused'}</div>
                        <button onClick={handleClick}>Set Focus</button>
                    </div>
                );
            };

            const naviCategoriesValue = mockCategoriesResponseData;
            const { getByText } = render(
                <DrawerProvider naviCategories={naviCategoriesValue} pageRef={null}>
                    <TestComponent />
                </DrawerProvider>
            );

            expect(getByText('Not Focused')).toBeInTheDocument();

            fireEvent.click(getByText('Set Focus'));
            expect(getByText('Focused')).toBeInTheDocument();
        });
    });
});
