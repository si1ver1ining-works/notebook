import React, { RefObject } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTimes } from '@fortawesome/free-solid-svg-icons';
import styles from '@/app/styles/modules/components/layout/page/DrawerCloseButton.module.scss';

interface DrawerCloseButtonType {
    handleClose: () => void;
    firstElemRef: RefObject<HTMLButtonElement | null>;
}

const DrawerCloseButton = ({ handleClose, firstElemRef }: DrawerCloseButtonType) => {
    return (
        <button
            type="button"
            className={styles.module}
            onClick={handleClose}
            ref={firstElemRef}
            aria-label="ドロワーメニューを閉じる"
        >
            <FontAwesomeIcon
                className={styles.icon}
                icon={faTimes}
                size="2x"
                titleId="faTimes"
            />
        </button>
    );
};

export default DrawerCloseButton;
