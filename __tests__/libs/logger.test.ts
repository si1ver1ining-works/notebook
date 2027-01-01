import pino from 'pino';
import fs from 'fs';

jest.mock('pino');
jest.mock('fs');

describe('logger', () => {
    let originalNodeEnv: string | undefined;
    
    beforeEach(() => {
        jest.resetAllMocks();
        (pino.destination as jest.Mock).mockReturnValue('destination');
        originalNodeEnv = process.env.NODE_ENV;
    });
    
    afterEach(() => {
        jest.clearAllMocks();
        Object.defineProperty(process, 'env', {
            value: { NODE_ENV: originalNodeEnv }
        });
    });

    test('非テスト環境では、infoレベルのログがpinoの出力先に出力される', () => {
        Object.defineProperty(process, 'env', {
            value: { NODE_ENV: 'production' }
        });
        jest.isolateModules(() => {
            require('@/app/libs/logger');
        });

        expect(pino).toHaveBeenCalledWith({ level: 'info' }, 'destination');
    });

    test('テスト環境では、infoレベルのログが「/dev/null」に出力される', () => {
        Object.defineProperty(process, 'env', {
            value: { NODE_ENV: 'test' }
        });
        jest.isolateModules(() => {
            require('@/app/libs/logger');
        });

        expect(fs.createWriteStream).toHaveBeenCalledWith('/dev/null');
        expect(pino).toHaveBeenCalledWith({ level: 'info' }, fs.createWriteStream('/dev/null'));
    });
});
