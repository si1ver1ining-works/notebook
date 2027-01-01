import { useEffect, RefObject } from 'react';

export interface UseKeyboardNavigationType {
    (
        isOpen: boolean | undefined,
        handleClose: () => void,
        firstElemRef: RefObject<HTMLButtonElement | null>,
        lastElemRef: RefObject<HTMLAnchorElement | null>
    ): void;
}

const useKeyboardNavigation: UseKeyboardNavigationType = (
    isOpen = false,
    handleClose = () => {},
    firstElemRef = { current: null },
    lastElemRef = { current: null }
) => {
    useEffect(() => {
        if (!isOpen) {
            return;
        }
        setTimeout(() => {
            firstElemRef.current?.focus();
        }, 100);

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Tab') {
                if (event.shiftKey) {
                    if (document.activeElement === firstElemRef.current) {
                        lastElemRef.current?.focus();
                        event.preventDefault();
                    }
                } else {
                    if (document.activeElement === lastElemRef.current) {
                        firstElemRef.current?.focus();
                        event.preventDefault();
                    }
                }
            }
        };
        const handleKeyUp = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                if (handleClose) {
                    handleClose();
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);
        
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
        };
    }, [isOpen, handleClose, firstElemRef, lastElemRef]);
};

export default useKeyboardNavigation;
