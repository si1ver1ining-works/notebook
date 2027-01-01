'use server'

import nodemailer from 'nodemailer';
import { parseWithZod } from '@conform-to/zod';
import { APP_NAME } from '@/app/libs/constants';
import logger from '@/app/libs/logger';
import { schema } from './schema';

export const comment = async (prevState: unknown, formData: FormData) => {
    const submission = parseWithZod(formData, {
        schema: schema
    });

    if (submission.status !== 'success') {
        return submission.reply();
    }

    const smtpConfig = {
        host: process.env.SMTP_SERVER,
        port: process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT, 10) : undefined,
        secure: process.env.SMTP_PORT === '465',
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASSWORD
        }
    };
    const transporter = nodemailer.createTransport(smtpConfig);

    const slug = formData.get('slug');
    const message = submission.value['comment-message'];
    
    /**
     * 管理者通知メール（フィードバック用）
     */
    const mailOptionsAdmin = {
        from: `"${APP_NAME} 通知システム" <${process.env.SMTP_USER}>`,
        to: `"管理者" <${process.env.SMTP_USER}>`,
        subject: `記事コメント：${slug}`,
        text: `
以下の内容でコメント（フィードバック）を受け付けました。
送信日時：${new Date().toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' })}

■ 受付内容
--------------------------------------------------

● 対象記事スラッグ
${slug}

● コメント内容
${message}

--------------------------------------------------

※本メールは ${APP_NAME} 管理システムより自動送信されています。
※このメッセージはフィードバック専用のため、返信機能は提供されていません。
        `
    };

    try {
        await transporter.sendMail(mailOptionsAdmin);
        return { response: 'メッセージは正常に送信されました。' };
    } catch (error: unknown) {
        if (error instanceof Error) {
            logger.error(`Error in comment: ${error.message}`);
            logger.error(`Stack trace: ${error.stack}`);
        } else {
            logger.error('Unknown error in comment');
        }
        return { response: 'メッセージの送信に失敗しました。' };
    }
};
