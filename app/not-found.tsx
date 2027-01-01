import type { Metadata } from 'next';
import Link from 'next/link';
import React from 'react';

export const metadata: Metadata = {
    title: '404 Not Found',
    description: 'お探しのページは見つかりませんでした。',
    robots: {
        index: false,
        follow: false
    }
};

const NotFound = () => {
    return (
        <div className="not-found">
            <h1>404 Not Found</h1>
            <p>お探しのページは見つかりませんでした。</p>
            <Link href="/">トップページに戻る</Link>
        </div>
    );
};

export default NotFound;
