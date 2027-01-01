import React from 'react';
import { parseISO, format } from 'date-fns';
import { ja } from 'date-fns/locale/ja';
import styles from '@/app/styles/modules/pages/post/ConvertDate.module.scss';

interface ConvertDateType {
    dateISO: string;
}

const ConvertDate = ({ dateISO }: ConvertDateType) => {
    const date1 = format(parseISO(dateISO), 'yyyy-MM-dd');
    const date2 = format(parseISO(dateISO), 'yyyy年M月d日', {
        locale: ja
    });

    return (
        <time className={styles.module} dateTime={dateISO} content={date1}>{date2}</time>
    );
};

export default ConvertDate;
