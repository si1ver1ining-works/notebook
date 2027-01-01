import nodemailer from 'nodemailer';
import { parseWithZod } from '@conform-to/zod';
import logger from '@/app/libs/logger';
import { contact } from '@/app/(pages)/about/actions';

jest.mock('nodemailer', () => ({
    createTransport: () => ({
        sendMail: jest.fn()
    })
}));

jest.mock('@conform-to/zod', () => ({
    parseWithZod: jest.fn()
}));

describe('actions(contact)', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    const setupMocks = (
        formData: FormData,
        parseResult: { status: string, value?: { [key: string]: any }, reply: () => any },
        sendMailImplementation: () => Promise<any> | void
    ) => {
        (parseWithZod as jest.Mock).mockReturnValue(parseResult);

        const sendMailMock = jest.fn().mockImplementation(sendMailImplementation);
        const createTransportMock = jest.fn(() => ({ sendMail: sendMailMock }));
        (nodemailer as any).createTransport = createTransportMock;

        return { sendMailMock };
    };

    test('送信が成功したときにメールを送信し、成功のレスポンスを返す', async () => {
        const mockFormData = new FormData();
        mockFormData.append('contact-name', 'Test Name');
        mockFormData.append('contact-email', 'test@example.com');
        mockFormData.append('contact-message', 'Test Message');

        const parseResult = {
            status: 'success',
            value: {
                'contact-name': 'Test Name',
                'contact-email': 'test@example.com',
                'contact-message': 'Test Message',
            },
            reply: jest.fn()
        };
        const { sendMailMock } = setupMocks(mockFormData, parseResult, () => Promise.resolve());
        const result = await contact(undefined, mockFormData);

        expect(sendMailMock).toHaveBeenCalledTimes(2);
        expect(result).toEqual({ response: 'メッセージは正常に送信されました。' });
    });

    test('送信が成功しなかったときにメールを送信せず、失敗のレスポンスを返す', async () => {
        const mockFormData = new FormData();

        const parseResult = {
            status: 'error',
            reply: () => ({ response: 'メッセージの送信に失敗しました。' })
        };
        const { sendMailMock } = setupMocks(mockFormData, parseResult, () => Promise.resolve());
        const result = await contact(undefined, mockFormData);

        expect(sendMailMock).not.toHaveBeenCalled();
        expect(result).toEqual({ response: 'メッセージの送信に失敗しました。' });
    });

    test('sendMailがエラーをスローしたときにエラーをログに記録し、失敗のレスポンスを返す', async () => {
        const mockFormData = new FormData();
        mockFormData.append('contact-name', 'Test Name');
        mockFormData.append('contact-email', 'test@example.com');
        mockFormData.append('contact-message', 'Test Message');

        const parseResult = {
            status: 'success',
            value: {
                'contact-name': 'Test Name',
                'contact-email': 'test@example.com',
                'contact-message': 'Test Message',
            },
            reply: jest.fn()
        };
        const { sendMailMock } = setupMocks(mockFormData, parseResult, () => {
            throw new Error('Test error');
        });
        const loggerErrorSpy = jest.spyOn(logger, 'error');
        const result = await contact(undefined, mockFormData);

        expect(sendMailMock).toHaveBeenCalledTimes(1);
        expect(loggerErrorSpy).toHaveBeenCalledWith('Error in contact: Test error');
        expect(result).toEqual({ response: 'メッセージの送信に失敗しました。' });

        loggerErrorSpy.mockRestore();
    });

    test('sendMailが予期しないエラーをスローしたときにUnknown errorをログに記録し、失敗のレスポンスを返す', async () => {
        const mockFormData = new FormData();
        mockFormData.append('contact-name', 'Test Name');
        mockFormData.append('contact-email', 'test@example.com');
        mockFormData.append('contact-message', 'Test Message');

        const parseResult = {
            status: 'success',
            value: {
                'contact-name': 'Test Name',
                'contact-email': 'test@example.com',
                'contact-message': 'Test Message',
            },
            reply: jest.fn()
        };
        const { sendMailMock } = setupMocks(mockFormData, parseResult, () => {
            throw 'Unknown error';
        });
        const loggerErrorSpy = jest.spyOn(logger, 'error');
        const result = await contact(undefined, mockFormData);
        
        expect(sendMailMock).toHaveBeenCalledTimes(1);
        expect(loggerErrorSpy).toHaveBeenCalledWith('Unknown error in contact');
        expect(result).toEqual({ response: 'メッセージの送信に失敗しました。' });

        loggerErrorSpy.mockRestore();
    });    
});
