import type { Metadata } from 'next';
import Image from 'next/image';
import { APP_NAME, APP_DESCRIPTION } from '@/app/libs/constants';
import ContactForm from './ContactForm';
import styles from '@/app/styles/modules/pages/about/page.module.scss';

export const metadata: Metadata = {
    title: 'about',
    description: APP_DESCRIPTION,
    openGraph: {
        title: 'about',
        description: APP_DESCRIPTION,
        url: `${process.env.APP_URL}/about`,
        siteName: APP_NAME,
        images: ['/img/ogp.png'],
        locale: 'ja_JP',
        type: 'article'
    },
    alternates: {
        canonical: `${process.env.APP_URL}/about`
    }
};

export default function About() {
    return (
        <section className={styles.module}>
            <h1 className="u-visually-hidden" lang="en">about</h1>
            <div className={styles.content}>
                <div className={styles.textWrap}>
                    <p className={styles.text}>ブログサイト「notebook」は、主にWeb技術に関する記事を扱います。</p>
                    <p className={styles.text}>ノートブックのようにラフで自由な使い方をコンセプトとしており、書き綴ることで形にしていくウェブサイトです。「overview」「solution」「research」「thinking」の視点を設け、タグでその輪郭を象った内容となっています。書きながら理解を深めることを一つの目標とし、備忘録の役割を果たし、それを公開することで何かの役に立てば嬉しいです。</p>
                </div>
                <div className={styles.image}>
                    <Image
                        src="/img/notebook.svg"
                        width="950"
                        height="652"
                        title={APP_NAME}
                        alt={`${APP_NAME}イラスト`}
                        priority
                    />
                </div>
                <div className={styles.textWrap}>
                    <p className={styles.text}>姉妹サイトに、ポートフォリオサイト「<a href="https://sketchbook-220.netlify.app/" rel="external noopener" target="_blank">sketchbook</a>」があります。<br />こちらも併せて、よろしくお願いします。</p>
                </div>
            </div>
            <section className={`${styles.section} viewport`}>
                <h2 className={styles.title} lang="en">viewport</h2>
                <div className={styles.textWrap}>
                    <p className={styles.text}>本ブログサイトでは、「category」として4つの視点で記事の方針を定めています。<br />それぞれの内容は次のとおりです。</p>
                    <p className={styles.text}>「overview」は技術情報全般に関する手順や方法等の説明や概要、技術解説の記事を扱います。「solution」は技術上の問題やバグ対応等、問題解決に至る過程について触れていきます。「research」は研究した内容、調査内容や調査結果等についてレポートをまとめます。「thinking」は技術内容に関する個人的な考え方や思考プロセスについて書き綴ります。</p>
                </div>
            </section>
            <section className={`${styles.section} disclaimer`}>
                <h2 className={styles.title} lang="en">disclaimer</h2>
                <div className={styles.textWrap}>
                    <p className={styles.text}>本ブログサイトでは、掲載された全ての情報の正確性、安全性等について保証するものではありません。掲載された全ての情報に関連して生じたあらゆる損害等について一切責任は負いかねます。予告無しで掲載した情報の変更、運営を中断または中止させていただく場合がありますこと予めご了承ください。</p>
                </div>
            </section>
            <section className={`${styles.section} contact`}>
                <h2 id="contact-title" className={styles.title} lang="en">contact</h2>
                <ContactForm />
            </section>
        </section>
    );
}
