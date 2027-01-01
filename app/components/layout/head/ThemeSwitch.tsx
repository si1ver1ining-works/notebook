import React, { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
import styles from '@/app/styles/modules/components/layout/head/ThemeSwitch.module.scss';

const ThemeSwitch = () => {
    const { theme, setTheme } = useTheme();
    const [label, setLabel] = useState('ダークモードに切り替える');
    const [pressed, setPressed] = useState(false);
    const toggleTheme = () => {
        const nextTheme = theme === 'dark' ? 'light' : 'dark';
        setTheme(nextTheme);
    };

    useEffect(() => {
        setLabel(theme === 'dark' ? 'ライトモードに切り替える' : 'ダークモードに切り替える');
        setPressed(theme === 'dark');
    }, [theme]);

    return (
        <button
            type="button"
            className={`${styles.module} HeadUtilNoscript`}
            aria-label={label}
            aria-pressed={pressed}
            onClick={toggleTheme}
        >
            <svg
                id="moon"
                className={styles.icon}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 29.24 30"
                width="29.24"
                height="30"
                aria-hidden="true"
            >
                <g role="img" aria-labelledby="title-moon desc-moon">
                    <title id="title-moon">ムーンアイコン</title>
                    <desc id="desc-moon">ダークモード切り替えスイッチのムーンアイコン</desc>
                    <g fill="#ff0">
                        <path d="m13.46,29.5c-4.8,0-9.21-2.19-12.09-5.93,1.74.62,3.58.94,5.46.94,8.98,0,16.28-7.3,16.28-16.28,0-2.42-.54-4.8-1.56-6.97,4.42,2.77,7.19,7.69,7.19,12.96,0,8.42-6.85,15.28-15.28,15.28Z"/>
                        <path d="m22.67,2.67c3.46,2.77,5.57,7.03,5.57,11.56,0,8.15-6.63,14.78-14.78,14.78-4.07,0-7.84-1.63-10.59-4.46,1.29.31,2.61.47,3.97.47,9.25,0,16.78-7.53,16.78-16.78,0-1.91-.32-3.78-.95-5.56m-2.37-2.67c1.47,2.4,2.31,5.21,2.31,8.23,0,8.71-7.06,15.78-15.78,15.78-2.45,0-4.77-.56-6.84-1.55,2.77,4.53,7.76,7.55,13.46,7.55,8.71,0,15.78-7.06,15.78-15.78,0-6.26-3.65-11.68-8.94-14.22h0Z"/>
                    </g>
                </g>
            </svg>
            <span className={styles.label} lang="en" aria-hidden="true">darkmode</span>
        </button>
    );
};

export default ThemeSwitch;
