'use client'

import Image from 'next/image';
import React from 'react';
import { Button as Scroll } from 'react-scroll';

interface ScrollLinksType {
    h3IdAll: string[];
}

export const images = [
    {
        src: '/img/posts/navi-layout/navigation_top.png',
        alt: '上部ナビゲーション型'
    },
    {
        src: '/img/posts/navi-layout/navigation_bottom.png',
        alt: '下部ナビゲーション型'
    },
    {
        src: '/img/posts/navi-layout/navigation_left.png',
        alt: '左袖ナビゲーション型'
    },
    {
        src: '/img/posts/navi-layout/navigation_right.png',
        alt: '右袖ナビゲーション型'
    }
];

const ScrollLinks = ({ h3IdAll }: ScrollLinksType) => {
    return (
        h3IdAll.length > 0 && (
            <div className="scroll">
                <div>
                    {h3IdAll.map((id, index) => (
                        <Scroll
                            type="button"
                            to={id}
                            smooth={true}
                            duration={500}
                            offset={-15}
                            key={id}
                        >
                            <Image
                                src={images[index].src}
                                width="150"
                                height="150"
                                alt={images[index].alt}
                            />
                        </Scroll>
                    ))}
                </div>
            </div>
        )
    );
};

export default ScrollLinks;
