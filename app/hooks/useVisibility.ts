import { useState, useEffect, RefObject } from 'react';

interface VisibilityType {
    (
        parentRef: RefObject<HTMLDivElement | null>,
        ref: RefObject<HTMLSpanElement | null>,
        options?: IntersectionObserverInit
    ): boolean;
}

const useVisibility: VisibilityType = (parentRef, ref, options) => {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            setIsVisible(entries[0].isIntersecting);
        }, options);

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => {
            observer.disconnect();
        };
    }, [parentRef, ref, options]);

    return isVisible;
};

export default useVisibility;
