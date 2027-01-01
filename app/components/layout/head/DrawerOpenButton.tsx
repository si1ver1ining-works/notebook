import React, { useContext, useEffect, RefObject } from 'react';
import { DrawerContext } from '@/app/contexts/DrawerProvider';
import styles from '@/app/styles/modules/components/layout/head/DrawerOpenButton.module.scss';

interface UsePageFixedType {
    (
        isOpen: boolean,
        pageRef: RefObject<HTMLDivElement | null> | null | undefined
    ): void;
}

const usePageFixed: UsePageFixedType = (isOpen, pageRef) => {
    useEffect(() => {
        const current = pageRef?.current;
        current?.toggleAttribute('inert', isOpen);

        return () => {
            current?.removeAttribute('inert');
        };
    }, [isOpen, pageRef]);
};

const DrawerOpenButton = () => {
    const drawerContext = useContext(DrawerContext);
    const { isOpen, toggleModal, focusOnBtn, setFocusOnBtn, pageRef, openBtnRef } = drawerContext || {};

    useEffect(() => {
        if (focusOnBtn) {
            openBtnRef?.current?.focus();
            if (setFocusOnBtn) {
                setFocusOnBtn(false);
            }
        }
    }, [focusOnBtn, setFocusOnBtn, openBtnRef]);

    usePageFixed(isOpen ?? false, pageRef);
    
    return drawerContext ? (
        <button
            type="button"
            className={`${styles.module} HeadUtilNoscript`}
            aria-label="ドロワーメニューを開く"
            aria-controls="drawer-modal"
            aria-haspopup="true"
            aria-expanded={isOpen}
            onClick={toggleModal}
            ref={openBtnRef}
        >
            <svg
                id="hamburger"
                className={styles.icon}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 40 40"
                width="40"
                height="40"
                aria-hidden="true"
            >
                <g role="img" aria-labelledby="title-hamburger desc-hamburger">
                    <title id="title-hamburger">ハンバーガーアイコン</title>
                    <desc id="desc-hamburger">ドロワーのハンバーガーアイコン</desc>
                    <g stroke="#555" strokeWidth="2">
                        <path d="M9,12 L31,12"></path>
                        <path d="M9,20 L31,20"></path>
                        <path d="M9,28 L31,28"></path>
                    </g>
                </g>
            </svg>
        </button>
    ): null;
};

export default DrawerOpenButton;
