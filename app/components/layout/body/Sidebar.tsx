'use client'

import { usePathname } from 'next/navigation';
import React, { useState, useEffect, useRef, RefObject, MutableRefObject, useCallback } from 'react';
import SubItemCategory from './SubItemCategory';
import SubItemTag from './SubItemTag';
import SubItemSelection from './SubItemSelection';
import SubItemLink from './SubItemLink';
import styles from '@/app/styles/modules/components/layout/body/Sidebar.module.scss';

interface StickySideMenuType {
    (
        ref: RefObject<HTMLUListElement> | MutableRefObject<HTMLUListElement | null> | null,
        callback: (entries: IntersectionObserverEntry[]) => void,
        options?: IntersectionObserverInit
    ): void;
}

export const useStickySideMenu: StickySideMenuType = (ref, callback, options) => {
    const memoizedCallback = useCallback(callback, [callback]);
    const [matches, setMatches] = useState(false);

    useEffect(() => {
        const mq = window.matchMedia('(min-width: 1024px)');
        setMatches(mq.matches);

        const handleResize = () => setMatches(mq.matches);
        window.addEventListener('resize', handleResize);
        
        return () => {
            window.removeEventListener('resize', handleResize);
        }
    }, []);

    useEffect(() => {
        if (matches) {
            const observer = new IntersectionObserver(memoizedCallback, options);
            const currentRef = ref?.current;
            currentRef && observer.observe(currentRef);

            return () => {
                currentRef && observer.unobserve(currentRef);
            };
        }
    }, [ref, options, memoizedCallback, matches]);
};

const Sidebar = () => {
    const ulRef = useRef<HTMLUListElement | null>(null);
    const callback = ([entry]: IntersectionObserverEntry[]) => {
        const targetElement = ulRef.current?.nextElementSibling;
        targetElement?.classList.toggle('is-sticky', !entry.isIntersecting);
    };
    const options = {
        root: null,
        rootMargin: '40px 0px',
        threshold: 0
    };
    useStickySideMenu(ulRef, callback, options);

    let pathname = usePathname();
    if (pathname === null) {
        pathname = '/';
    }

    return (
        <nav className={styles.module}>
            <ul className={styles.list} ref={ulRef}>
                <SubItemCategory pathname={pathname} />
                <SubItemTag pathname={pathname} />
            </ul>
            <ul className={styles.list}>
                <SubItemSelection />
                <SubItemLink />
            </ul>
        </nav>
    );
};

export default Sidebar;
