import Link from 'next/link';
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleLeft, faAngleRight, faAngleDoubleLeft, faAngleDoubleRight } from '@fortawesome/free-solid-svg-icons';
import styles from '@/app/styles/modules/pages/archive/Pagination.module.scss';

interface PaginationPropsType {
    totalCount: number;
    offset: number;
    limit: number;
}

interface PaginationType extends PaginationPropsType {
    baseUrl: string;
    term?: string;
    keyword?: string;
    pageNum: number;
}

const Pagination = ({ baseUrl, term, keyword, pageNum, totalCount, offset, limit }: PaginationType) => {
    const currentPage = pageNum;
    const totalPages = Math.ceil(totalCount / limit);
    const startPost = offset + 1;
    const endPost = Math.min(offset + limit, totalCount);
    const keywordQuery = keyword ? `?keyword=${keyword}` : '';
    const pageQuery = (p: number) => p > 1 ? `${keyword ? '&' : '?'}page=${p}` : '';
    const rootUrl = `${baseUrl}${term ? `/${term}` : ''}${keywordQuery}`;
    const buildUrl = (p: number) => `${rootUrl}${pageQuery(p)}`;
    const firstPage = rootUrl;
    const previousPage = buildUrl(currentPage > 2 ? pageNum - 1 : 1);
    const nextPage = buildUrl(Math.min(pageNum + 1, totalPages));
    const lastPage = buildUrl(totalPages);

    return (
        <nav className={styles.module}>
            <ul className={styles.list}>
                <li className={`${styles.item} is-first`} title="first">
                    <Link
                        className={styles.link}
                        href={firstPage}
                        aria-label="最初のページを表示する"
                    >
                        <FontAwesomeIcon
                            className={styles.icon}
                            icon={faAngleDoubleLeft}
                            titleId="faAngleDoubleLeft"
                        />
                    </Link>
                </li>
                <li className={`${styles.item} is-previous`} title="previous">
                    <Link
                        className={styles.link}
                        href={previousPage}
                        aria-label="前のページを表示する"
                    >
                        <FontAwesomeIcon
                            className={styles.icon}
                            icon={faAngleLeft}
                            titleId="faAngleLeft"
                        />
                    </Link>
                </li>
                <li className={`${styles.item} is-current`}>
                    <span className={styles.label} aria-current="page">{currentPage}</span>
                </li>
                <li className={`${styles.item} is-next`} title="next">
                    <Link
                        className={styles.link}
                        href={nextPage}
                        aria-label="次のページを表示する"
                    >
                        <FontAwesomeIcon
                            className={styles.icon}
                            icon={faAngleRight}
                            titleId="faAngleRight"
                        />
                    </Link>
                </li>
                <li className={`${styles.item} is-last`} title="last">
                    <Link
                        className={styles.link}
                        href={lastPage}
                        aria-label="最後のページを表示する"
                    >
                        <FontAwesomeIcon
                            className={styles.icon}
                            icon={faAngleDoubleRight}
                            titleId="faAngleDoubleRight"
                        />
                    </Link>
                </li>
            </ul>
            <p className={styles.result} lang="en">
                {`Showing ${startPost} to ${endPost} of ${totalCount} results`}
            </p>
        </nav>
    );
};

export default Pagination;
