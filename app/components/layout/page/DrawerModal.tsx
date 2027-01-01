import { usePathname } from 'next/navigation';
import React, { useContext, useState, useEffect, useRef, useCallback } from 'react';
import { DrawerContext } from '@/app/contexts/DrawerProvider';
import useKeyboardNavigation from '@/app/hooks/useKeyboardNavigation';
import DrawerCloseButton from './DrawerCloseButton';
import DrawerNaviList from './DrawerNaviList';
import SearchForm from './SearchForm';
import styles from '@/app/styles/modules/components/layout/page/DrawerModal.module.scss';

export const useFocusOnBtn = () => {
    const drawerContext = useContext(DrawerContext);
    const { setFocusOnBtn } = drawerContext || {};

    return { setFocusOnBtn };
};

export const useDrawerTransition = () => {
    const drawerContext = useContext(DrawerContext);
    const { isOpen, toggleModal } = drawerContext || {};
    const pathname = usePathname();
    const [lastPathname, setLastPathname] = useState(pathname);

    useEffect(() => {
        setLastPathname(pathname);
    }, [pathname]);

    return { drawerContext, isOpen, toggleModal, pathname, lastPathname, setLastPathname };
};

const DrawerModal = () => {
    const { drawerContext, isOpen, toggleModal, pathname, lastPathname, setLastPathname } = useDrawerTransition();
    const { setFocusOnBtn } = useFocusOnBtn();
    const firstElemRef = useRef<HTMLButtonElement | null>(null);
    const lastElemRef = useRef<HTMLAnchorElement | null>(null);

    const handleClose = useCallback(() => {
        if (toggleModal) {
            toggleModal();
        }
        if (setFocusOnBtn) {
            setFocusOnBtn(true);
        }
    }, [toggleModal, setFocusOnBtn]);
    
    useEffect(() => {
        if (!drawerContext || !isOpen) {
            return;
        }
        if (!toggleModal) {
            return;
        }
        if (pathname !== lastPathname) {
            toggleModal();
            setLastPathname(pathname);
        }
    }, [drawerContext, isOpen, toggleModal, pathname, lastPathname, setLastPathname]);

    useKeyboardNavigation(isOpen, handleClose, firstElemRef, lastElemRef);

    return (drawerContext ? (
        <dialog
            id="drawer-modal"
            className={`${styles.module}${isOpen ? ' is-open' : ''}`}
            role="dialog"
            aria-label="ドロワーメニュー"
            aria-modal="true"
            aria-hidden={!isOpen}
            tabIndex={isOpen ? 0 : -1}
            open
        >
            <div className={styles.overlay} onClick={handleClose}>
                <span className="u-scott-kellum" aria-hidden="true">ドロワーオーバーレイ</span>
            </div>
            <div className={styles.content}>
                <DrawerCloseButton handleClose={handleClose} firstElemRef={firstElemRef} />
                <nav className={styles.nav}>
                    <div className={styles.navInner}>
                        <SearchForm componentName="DrawerModal" />
                        <DrawerNaviList lastElemRef={lastElemRef} />
                    </div>
                </nav>
            </div>
        </dialog>
    ): null);
};

export default DrawerModal;
