import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faRss } from '@fortawesome/free-solid-svg-icons';
import { faXTwitter } from '@fortawesome/free-brands-svg-icons';
import stylesSubItem from '@/app/styles/modules/_common/subItem.module.scss';
import styles from '@/app/styles/modules/components/layout/body/SubItemLink.module.scss';

const SubItemLink = () => {
    return (
        <li className={stylesSubItem.module}>
            <h3 className={stylesSubItem.title} lang="en">link</h3>
            <aside className={styles.module}>
                <ul className={styles.list}>
                    <li className={`${styles.item} sketchbook`}>
                        <a
                            className={styles.link}
                            href="https://sketchbook-220.netlify.app/"
                            rel="external noopener"
                            target="_blank"
                            aria-label="sketchbookを開く"
                        >
                            <svg
                                id="sketchbook"
                                className={styles.icon}
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 500 500"
                                width="500"
                                height="500"
                                aria-hidden="true"
                            >
                                <g role="img" aria-labelledby="title-sketchbook desc-sketchbook">
                                    <title id="title-sketchbook" lang="en">sketchbook</title>
                                    <desc id="desc-sketchbook">sketchbookロゴ</desc>
                                    <g>
                                        <rect width="500" height="500" />
                                        <g>
                                            <path
                                                fill="none"
                                                stroke="#fff"
                                                strokeLinecap="round"
                                                strokeMiterlimit="10"
                                                strokeWidth="35px"
                                                d="m329.2,66.08c-3.59.72-260.15,62.79-246.54,122.42,15.09,66.13,511.76-19.41,261.63,132.25-37.68,22.84-77.9,36.76-121.44,42.93-20.48,2.9-55.83.76-70.67-15.71-18.79-20.85-11.35-55.63,9.31-72.21,23.15-18.58,62.97-15.89,76.94,12.71,9.31,19.06,2.21,42.5-10.27,59.65-30.31,41.63-77.13,60.12-122.9,78.36-16.49,6.57-26.58,10.62-43.38,16.35"
                                            />
                                            <line
                                                fill="none"
                                                stroke="#fff"
                                                strokeLinecap="round"
                                                strokeMiterlimit="10"
                                                strokeWidth="35px"
                                                x1="382.79"
                                                y1="160.87"
                                                x2="340.52"
                                                y2="257.9"
                                            />
                                            <line
                                                fill="none"
                                                stroke="#fff"
                                                strokeLinecap="round"
                                                strokeMiterlimit="10"
                                                strokeWidth="35px"
                                                x1="88.07"
                                                y1="57.16"
                                                x2="438.11"
                                                y2="432.1"
                                            />
                                        </g>
                                    </g>
                                </g>
                            </svg>
                        </a>
                    </li>
                    <li className={`${styles.item} x-twitter`}>
                        <a
                            className={styles.link}
                            href="https://x.com/webDesign0220"
                            rel="external noopener nofollow noreferrer"
                            target="_blank"
                            aria-label="Xをフォローする"
                        >
                            <FontAwesomeIcon
                                className={styles.icon}
                                icon={faXTwitter}
                                size="3x"
                                title="X"
                                titleId="faXTwitter"
                                aria-hidden="true"
                            />
                        </a>
                    </li>
                    <li className={`${styles.item} rss`}>
                        <a
                            className={styles.link}
                            href="/api/rss"
                            rel="noopener"
                            target="_blank"
                            aria-label="RSSフィードを表示する"
                        >
                            <FontAwesomeIcon
                                className={styles.icon}
                                icon={faRss}
                                size="3x"
                                title="RSS"
                                titleId="faRss"
                                aria-hidden="true"
                            />
                        </a>
                    </li>
                </ul>
            </aside>
        </li>
    );
};

export default SubItemLink;
