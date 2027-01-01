'use server'

import nodemailer from 'nodemailer';
import { parseWithZod } from '@conform-to/zod';
import { APP_NAME } from '@/app/libs/constants';
import logger from '@/app/libs/logger';
import { schema } from './schema';

export const contact = async (prevState: unknown, formData: FormData) => {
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

    const name = submission.value['contact-name'];
    const email = submission.value['contact-email'];
    const message = submission.value['contact-message'];

    /**
     * 管理者通知メール
     */
    const mailOptionsAdmin = {
        from: `"${APP_NAME} 通知システム" <${process.env.SMTP_USER}>`,
        to: `"管理者" <${process.env.SMTP_USER}>`,
        replyTo: email,
        subject: `お問い合わせ：${name} 様`,
        text: `
以下の内容でお問い合わせを受け付けました。
送信日時：${new Date().toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' })}

■ 受付内容
--------------------------------------------------

● お名前
${name} 様

● メールアドレス
${email}

● メッセージ内容
${message}

--------------------------------------------------

※本メールは ${APP_NAME} 管理システムより自動送信されています。
※本メールへの返信は、送信者（${name} 様）のメールアドレス宛に直接送信されます。
`
    };

    /**
     * ユーザー自動返信メール
     */
    const mailOptionsUser = {
        from: `"${APP_NAME}" <${process.env.SMTP_SYSTEM}>`,
        to: `"${name}" <${email}>`,
        subject: `【${APP_NAME}】お問い合わせを受け付けました`,
        text: `
${name} 様

この度は、お問い合わせいただき誠にありがとうございます。
以下の内容でお問い合わせを受け付けました。

■ 受付内容
--------------------------------------------------

● お名前
${name} 様

● メールアドレス
${email}

● メッセージ内容
${message}

--------------------------------------------------

※本メールはシステムによる自動返信です。
※もしもお心当たりのない場合は、お手数ですが破棄していただきますようお願いいたします。

**************************************************
■ ${APP_NAME}
${process.env.APP_URL}
**************************************************
`
    };

    try {
        await transporter.sendMail(mailOptionsAdmin);
        await transporter.sendMail(mailOptionsUser);
        return { response: 'メッセージは正常に送信されました。' };
    } catch (error: unknown) {
        if (error instanceof Error) {
            logger.error(`Error in contact: ${error.message}`);
            logger.error(`Stack trace: ${error.stack}`);
        } else {
            logger.error('Unknown error in contact');
        }
        return { response: 'メッセージの送信に失敗しました。' };
    }
};
