import React, { ReactNode, createContext, useState, useRef, RefObject } from 'react';
import { ResponseCategoryType } from '../types/post';

export interface DrawerContextType {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
    toggleModal: () => void;
    focusOnBtn: boolean;
    setFocusOnBtn: (focusOnBtn: boolean) => void;
    naviCategories: ResponseCategoryType;
    pageRef: RefObject<HTMLDivElement | null> | null;
    openBtnRef: RefObject<HTMLButtonElement | null> | null;
}

export interface DrawerProviderType {
    children: ReactNode;
    naviCategories: ResponseCategoryType;
    pageRef: RefObject<HTMLDivElement | null> | null;
}

export const DrawerContext = createContext<DrawerContextType | undefined>(undefined);

const DrawerProvider = ({ children, naviCategories, pageRef }: DrawerProviderType) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isTransitioning, setIsTransitioning] = useState(false);
    const toggleModal = () => {
        if (isTransitioning) return;
        setIsOpen(!isOpen);
        setIsTransitioning(true);
        setTimeout(() => setIsTransitioning(false), 400);
    };
    const [focusOnBtn, setFocusOnBtn] = useState(false);
    const openBtnRef = useRef<HTMLButtonElement | null>(null);

    return (
        <DrawerContext.Provider value={{ isOpen, setIsOpen, toggleModal, focusOnBtn, setFocusOnBtn, naviCategories, pageRef, openBtnRef }}>
            {children}
        </DrawerContext.Provider>
    );
};

export default DrawerProvider;
