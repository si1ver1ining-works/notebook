import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import styles from '@/app/styles/modules/components/layout/page/SearchForm.module.scss';

interface SearchFormType {
    componentName: string;
}

const SearchForm = ({ componentName }: SearchFormType) => {
    return (
        <form
            className={`${styles.module} ${componentName}`}
            action="/search"
            method="get"
            noValidate
            role="search"
        >
            <label className={styles.inputWrap} aria-label="サイト内検索入力欄">
                <input
                    type="search"
                    name="keyword"
                    className={styles.input}
                    maxLength={100}
                    autoComplete="on"
                    placeholder="サイト内検索"
                    defaultValue=""
                />
            </label>
            <button type="submit" className={styles.submit} aria-label="サイト内検索を実行する">
                <FontAwesomeIcon
                    className={styles.icon}
                    icon={faSearch}
                    titleId="faSearch"
                />
            </button>
        </form>
    );
};

export default SearchForm;
