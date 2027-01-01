import React, { useContext, RefObject } from 'react';
import { DrawerContext } from '@/app/contexts/DrawerProvider';
import DrawerLink from './DrawerLink';
import styles from '@/app/styles/modules/components/layout/page/DrawerNaviList.module.scss';

interface DrawerNaviListType {
    lastElemRef: RefObject<HTMLAnchorElement | null>;
}

const DrawerNaviList = ({ lastElemRef }: DrawerNaviListType) => {
    const drawerContext = useContext(DrawerContext);
    const { naviCategories } = drawerContext || {};

    return (
        <ul className={styles.module}>
            <li className={styles.item}>
                <DrawerLink className={styles.link} href="/">blog</DrawerLink>
                <ul className={styles.childList}>
                    {naviCategories?.contents.map((category) => (
                        <li className={styles.childItem} key={category.slug}>
                            <DrawerLink className={styles.childLink} href={`/category/${category.slug}`}>{category.name}</DrawerLink>
                        </li>
                    ))}
                </ul>
            </li>
            <li className={styles.item}>
                <DrawerLink className={styles.link} href="/about" ref={lastElemRef}>about</DrawerLink>
            </li>
        </ul>
    );
};

export default DrawerNaviList;
