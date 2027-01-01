import { test, chromium, firefox, webkit } from '@playwright/test';
import { URL } from 'url';

test('異なるブラウザとデバイスサイズで、ウェブサイトのスクリーンショットを撮影する', async () => {
    test.setTimeout(600000);

    const urls = [
        `${process.env.APP_URL}`,
        `${process.env.APP_URL}/post/paper-1`,
        `${process.env.APP_URL}/about`
    ];
    const browsers = [
        { name: 'chromium', instance: chromium },
        { name: 'firefox', instance: firefox },
        { name: 'webkit', instance: webkit }
    ];
    const viewports = [
        { width: 375, height: 667 },
        { width: 1920, height: 1080 }
    ];
    
    for (const { name, instance } of browsers) {
        const browser = await instance.launch();
        for (const viewport of viewports) {
            const context = await browser.newContext({
                viewport: viewport,
                deviceScaleFactor: 1
            });
            const page = await context.newPage();
            const viewportSize = `${viewport.width}x${viewport.height}`;
            const excludeUpperList = 'main + nav ul:first-child > li:last-child ul';
            const excludeLowerList = 'main + nav ul:last-child > li:first-child ul';
            const excludeSidebarLists = `${excludeUpperList}, ${excludeLowerList}`; // タグクラウドやランダム表示など動的要素を含むリストの除外

            for (const url of urls) {
                await page.goto(url, { waitUntil: 'load' });
                await page.addStyleTag({ content: '* { transition: none !important; animation: none !important; }' }); // アニメーションの無効化
                await page.waitForSelector(excludeSidebarLists);
                await page.$$eval(excludeSidebarLists, (lists) => { // 動的要素の除外
                    lists.forEach((list) => {
                        if (list instanceof HTMLElement) {
                            list.style.display = 'none';
                        }
                    });
                });
                await page.evaluate(async () => { // スクロール処理
                    await new Promise<void>((resolve) => {
                        let totalHeight = 0;
                        const distance = 100;
                        const timer = setInterval(() => {
                            const scrollHeight = document.body.scrollHeight;
                            window.scrollBy(0, distance);
                            totalHeight += distance;

                            if (totalHeight >= scrollHeight){
                                clearInterval(timer);
                                resolve();
                            }
                        }, 100);
                    });
                });
                await page.evaluate(() => window.scrollTo(0, 0)); // スクロール処理の戻し
                
                /**
                 * 各種ページのスクリーンショット
                 */
                const pathname = new URL(url).pathname;
                let filename = pathname === '/' ? 'index' : pathname.replace(/\//g, '');
                if (filename === 'postpaper-1') {
                    filename = 'post';
                }
                await page.screenshot({ path: `screenshots/${name}/${viewportSize}/${filename}.png`, fullPage: true });

                /**
                 * ダークモードのスクリーンショット
                 */
                let themeSwitchButton = page.getByRole('button', { name: 'ダークモードに切り替える' });
                await themeSwitchButton.click();
                await page.screenshot({ path: `screenshots/${name}/${viewportSize}/${filename}-dark.png`, fullPage: true });

                themeSwitchButton = page.getByRole('button', { name: 'ライトモードに切り替える' });
                await themeSwitchButton.click();
            }

            /**
             * ドロワーモーダルのスクリーンショット
             */
            if (viewport.width === 375 && viewport.height === 667) {
                await page.goto(`${process.env.APP_URL}`);
                const drawerOpenButton = page.getByRole('button', { name: 'ドロワーメニューを開く' });
                await drawerOpenButton.click();
                await page.waitForTimeout(500);
                await page.waitForFunction(() => document.querySelector('#drawer-modal.is-open'));
                await page.screenshot({ path: `screenshots/${name}/${viewportSize}/modal.png` });

                const drawerCloseButton = page.getByRole('button', { name: 'ドロワーメニューを閉じる' });
                await drawerCloseButton.click();
            }
        }
    }
});
