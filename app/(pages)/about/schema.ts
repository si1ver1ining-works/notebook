import { z } from 'zod';

export const schema = z.object({
    'contact-name':
        z.string({
            required_error: 'お名前は必須です。'
        })
        .max(100, 'お名前は最大100文字までです。'),
    'contact-email':
        z.string({
            required_error: 'メールアドレスは必須です。'
        })
        .email('メールアドレスの形式が正しくありません。')
        .max(255, 'メールアドレスは最大255文字までです。'),
    'contact-message':
        z.string({
            required_error: 'メッセージは必須です。'
        })
        .max(1000, 'メッセージは最大1000文字までです。')
});
