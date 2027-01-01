'use client';

import React, { useState, useEffect, useActionState } from 'react';
import { getFormProps, getInputProps, getTextareaProps, useForm, SubmissionResult } from '@conform-to/react';
import { contact } from './actions';
import styles from '@/app/styles/modules/_common/form.module.scss';

type FormStateType = [SubmissionResult<string[]> | null | undefined, (payload: FormData) => void, boolean];

const ContactForm = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [lastResult, action] = useActionState(contact, undefined) as FormStateType;
    const [form, fields] = useForm({
        lastResult
    });
    const { key: nameKey, ...nameProps } = getInputProps(fields['contact-name'], { type: 'text' });
    const { key: emailKey, ...emailProps } = getInputProps(fields['contact-email'], { type: 'email' });
    const { key: messageKey, ...messageProps } = getTextareaProps(fields['contact-message']);

    useEffect(() => {
        if (
            lastResult &&
            (
                lastResult.status === 'success' ||
                lastResult.status === 'error' ||
                ('response' in lastResult && lastResult.response)
            )
        ) {
            setIsSubmitting(false);
        }
    }, [lastResult]);

    const handleSubmit = () => {
        setIsSubmitting(true);
    };

    return (
        <form
            {...getFormProps(form)}
            className={styles.module}
            action={action}
            onSubmit={handleSubmit}
            aria-labelledby="contact-title"
        >
            <div className={styles.block}>
                <label htmlFor={fields['contact-name'].id} className={styles.label}>お名前</label>
                <input
                    key={nameKey}
                    {...nameProps}
                    className={styles.input}
                    required
                    maxLength={100}
                    autoComplete="name"
                    placeholder="例：山田 太郎"
                />
                <p
                    id={fields['contact-name'].errorId}
                    className={styles.error}
                    role="alert"
                    aria-live="polite"
                >{fields['contact-name'].errors}</p>
            </div>
            <div className={styles.block}>
                <label htmlFor={fields['contact-email'].id} className={styles.label}>メールアドレス</label>
                <input
                    key={emailKey}
                    {...emailProps}
                    className={styles.input}
                    required
                    maxLength={255}
                    autoComplete="email"
                    placeholder="例：sample@example.com"
                />
                <p
                    id={fields['contact-email'].errorId}
                    className={styles.error}
                    role="alert"
                    aria-live="polite"
                >{fields['contact-email'].errors}</p>
            </div>
            <div className={styles.block}>
                <label htmlFor={fields['contact-message'].id} className={styles.label}>メッセージ</label>
                <textarea
                    key={messageKey}
                    {...messageProps}
                    className={styles.input}
                    required
                    maxLength={1000}
                    autoComplete="off"
                    placeholder="メッセージを入力してください。"
                ></textarea>
                <p
                    id={fields['contact-message'].errorId}
                    className={styles.error}
                    role="alert"
                    aria-live="polite"
                >{fields['contact-message'].errors}</p>
            </div>
            <div className={styles.submitArea}>
                <label className={styles.submitWrap} aria-label="お問い合わせ内容を送信する">
                    <input
                        type="submit"
                        name="contact-submit"
                        className={styles.submit}
                        defaultValue="送信"
                        disabled={isSubmitting}
                    />
                    {isSubmitting && (
                        <span className={styles.loading} role="status" aria-live="polite">Loading...</span>
                    )}
                </label>
            </div>
            {
                lastResult &&
                'response' in lastResult &&
                typeof lastResult.response === 'string' &&
                <p
                    className={`${styles.result} ${lastResult.response.includes('正常') ? 'is-success' : 'is-error'}`}
                    role="alert"
                    aria-live="polite"
                >{lastResult.response}</p>
            }
        </form>
    );
};

export default ContactForm;
