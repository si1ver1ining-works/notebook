import type { Metadata, ResolvingMetadata } from 'next';
import { notFound } from 'next/navigation';
import Script from 'next/script';
import React from 'react'; 
import { APP_NAME } from '@/app/libs/constants';
import { getPostBySlug } from '@/app/libs/api';
import parseContent from './parseContent';
import PostIntro from './PostIntro';
import ShareButton from './ShareButton';
import CommentForm from './CommentForm';
import stylesContent from '@/app/styles/modules/_libs/content.module.scss';
import styles from '@/app/styles/modules/pages/post/page.module.scss';

interface PropsType {
    params: Promise<{
        slug: string;
    }>
}

export async function generateMetadata(
    props: PropsType,
    parentPromise: ResolvingMetadata
): Promise<Metadata> {
    const params = await props.params;
    const slug = params.slug;
    const postResponse = await getPostBySlug(slug);
    const post = postResponse.contents[0];
    if (!post) notFound();
    const { title, summary, eyecatch } = post;
    const parent = await parentPromise;
    const fullDescription = summary ? summary.map(({ textarea }) => textarea?.replace(/\r?\n/g, '')).filter(Boolean).join('') : '';
    const truncatedDescription = fullDescription.length > 150 ? fullDescription.slice(0, 150) + '…' : fullDescription;
    const description = truncatedDescription || parent.description || '';
    const currentUrl = `${process.env.APP_URL}/post/${slug}`;
    const eyecatchUrl = eyecatch?.url || '/img/ogp.png';

    return {
        title: title,
        description: description,
        openGraph: {
            title: title,
            description: description,
            url: currentUrl,
            siteName: APP_NAME,
            images: [eyecatchUrl],
            locale: 'ja_JP',
            type: 'article'
        },
        alternates: {
            canonical: currentUrl
        }
    };
}

export default async function Post(props: PropsType) {
    const params = await props.params;
    const slug = params.slug;
    const postResponse = await getPostBySlug(slug);
    const post = postResponse.contents[0];
    if (!post) notFound();
    const { updatedAt, publishedAt, title, category, tags, eyecatch, eyecatchAlt, summary, content = '' } = post;
    const contentReact = parseContent(content);
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": title,
        "image": {
            "@type": "ImageObject",
            "url": eyecatch?.url || `${process.env.NEXT_PUBLIC_APP_URL}/img/default.png`,
            "caption": eyecatch && eyecatch.url ? (eyecatchAlt ?? '') : 'デフォルト画像'
        },
        "datePublished": publishedAt,
        "dateModified": updatedAt,
        "author": {
            "@type": "Person",
            "name": "silverLining",
            "url": "https://si1ver1ining.com/"
        },
        "publisher": {
            "@type": "Organization",
            "name": APP_NAME,
            "logo": {
                "@type": "ImageObject",
                "url": `${process.env.NEXT_PUBLIC_APP_URL}/img/logo.svg`
            }
        },
        "description": summary ? summary.map(({ textarea }) => textarea?.replace(/\r?\n/g, '')).filter(Boolean).join('') : '',
        "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": `${process.env.NEXT_PUBLIC_APP_URL}/post/${slug}`
        }
    };
    
    return (
        <>
            <Script
                type="application/ld+json"
                id={`json-ld-post-${slug}`}
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <article className={styles.module}>
                <h1 className={styles.title}>{title}</h1>
                <PostIntro 
                    updatedAt={updatedAt} 
                    publishedAt={publishedAt} 
                    category={category} 
                    tags={tags} 
                    eyecatch={eyecatch} 
                    eyecatchAlt={eyecatchAlt} 
                    summary={summary} 
                />
                {React.Children.count(contentReact) > 0 ? (
                    <div className={`${styles.content} ${stylesContent.module}`}>
                        {contentReact}
                    </div>
                ): null}
            </article>
            <aside className={styles.aside}>
                <div className={styles.share}>  
                    <ShareButton />
                </div>
                <section className={styles.comment}>
                    <h2 id="comment-title" className={styles.commentTitle} lang="en">comment</h2>
                    <CommentForm slug={slug} />
                </section>
            </aside>
        </>
    );
}
