import Link from 'next/link';
import React, { ReactNode } from 'react';
import { useDrawerTransition } from './DrawerModal';

interface DrawerLinkType {
    children: ReactNode;
    className: string;
    href: string;
}

const DrawerLink = React.forwardRef<HTMLAnchorElement | null, DrawerLinkType>(({ children, className, href }, ref) => {
    const { toggleModal, pathname } = useDrawerTransition();
    const isEqualPage = pathname === href;
    const isCategoryLink = href.startsWith('/category');

    return (
        <Link
            className={className}
            href={href}
            lang="en"
            aria-label={isCategoryLink ? `カテゴリー「${children}」` : undefined}
            aria-current={isEqualPage ? 'page' : undefined}
            onClick={isEqualPage ? toggleModal : undefined}
            ref={ref}
        >
            {children}
        </Link>
    );
});
DrawerLink.displayName = 'DrawerLink';

export default DrawerLink;
