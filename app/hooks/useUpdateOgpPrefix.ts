/**
 * 当該Reactカスタムフックは、ミドルウェアの処理の捕捉として使用（実際はミドルウェアの処理でprefix属性によるOGPの処理は解決済み）
 * layout.tsxのReact要素はRSCであり、ページ遷移時にデータの更新を伴わないため、RCCによる見かけ上の更新処理を行うのが当該カスタムフックの役割
 */

import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

const useUpdateOgpPrefix = () => {
    const pathname = usePathname();
    const [type, setType] = useState('website');

    useEffect(() => {
        const ogpType = (pathname === '/' || pathname === '/error') ? 'website' : 'article';
        setType(ogpType);
    }, [pathname]);

    useEffect(() => {
        document.documentElement.setAttribute('prefix', `og: https://ogp.me/ns# fb: https://ogp.me/ns/fb# ${type}: https://ogp.me/ns/${type}#`);
    }, [type]);

    return type;
};

export default useUpdateOgpPrefix;
