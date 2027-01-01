import React from 'react';
import Sidebar from './Sidebar';
import styles from '@/app/styles/modules/components/layout/body/Body.module.scss';

interface PropsType {
    children: React.ReactNode;
}

const Body = ({ children }: PropsType) => {
    return (
        <div className={`${styles.module} u-container`}>
            <div className={styles.inner}>
                <main className={styles.main}>
                    {children}
                </main>
                <Sidebar />
            </div>
        </div>
    );
};

export default Body;
