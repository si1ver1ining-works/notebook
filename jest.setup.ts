import '@testing-library/jest-dom';

if (typeof window !== 'undefined') {
    window.matchMedia = window.matchMedia || function () {
        return {
            matches: false,
            addListener: function () {},
            removeListener: function () {}
        };
    };
}

const originalConsoleError = console.error;

/**
 * next-themesのscriptタグに対する警告の除外（React 19のテスト環境でのみ発生）
 */
console.error = (...args: unknown[]) => {
    if (
        typeof args[0] === 'string' &&
        args[0].startsWith('Encountered a script tag while rendering React component.')
    ) return;
    originalConsoleError(...args);
};
