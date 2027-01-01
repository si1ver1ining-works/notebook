'use client';

import React, { useState, useEffect, useActionState } from 'react';
import { getFormProps, getTextareaProps, useForm, SubmissionResult } from '@conform-to/react';
import { comment } from './actions';
import styles from '@/app/styles/modules/_common/form.module.scss';

interface PropsType {
    slug: string;
}

type FormStateType = [SubmissionResult<string[]> | null | undefined, (payload: FormData) => void, boolean];

const CommentForm = ({ slug }: PropsType) => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [lastResult, action] = useActionState(comment, undefined) as FormStateType;
    const [form, fields] = useForm({
        lastResult
    });
    const { key: messageKey, ...messageProps } = getTextareaProps(fields['comment-message']);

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
            aria-labelledby="comment-title"
        >
            <input type="hidden" name="slug" value={slug} />
            <div className={styles.block}>
                <textarea
                    key={messageKey}
                    {...messageProps}
                    className={styles.input}
                    required
                    maxLength={1000}
                    autoComplete="off"
                    placeholder="コメントを入力してください。"
                ></textarea>
                <p
                    id={fields['comment-message'].errorId}
                    className={styles.error}
                    role="alert"
                    aria-live="polite"
                >{fields['comment-message'].errors}</p>
            </div>
            <div className={styles.submitArea}>
                <label className={styles.submitWrap} aria-label="コメント内容を送信する">
                    <input
                        type="submit"
                        name="comment-submit"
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

export default CommentForm;
