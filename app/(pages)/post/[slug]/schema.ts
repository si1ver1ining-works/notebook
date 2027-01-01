import { z } from 'zod';

export const schema = z.object({
    'comment-message':
        z.string({
            required_error: 'メッセージは必須です。'
        })
        .max(1000, 'メッセージは最大1000文字までです。')
});
