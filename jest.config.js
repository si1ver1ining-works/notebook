module.exports = {
    preset: 'ts-jest',
    setupFiles: ['./jest.setEnv.js'],
    setupFilesAfterEnv: ['./jest.setup.ts'],
    collectCoverage: true,
    coverageDirectory: 'coverage',
    testEnvironment: 'jest-environment-jsdom',
    testPathIgnorePatterns: [
        '<rootDir>/node_modules/',
        '<rootDir>/tests/',
        '<rootDir>/__tests__/__mocks__/'
    ],
    collectCoverageFrom: [
        "<rootDir>/app/**/*.{ts,tsx}",
        "!<rootDir>/app/layout.tsx",
        "!<rootDir>/app/**/page.tsx",
        "!<rootDir>/app/styles/**/*"
    ],
    transform: {
        '^.+\\.(ts|tsx)$': ['ts-jest', {
            tsconfig: 'tsconfig.test.json'
        }],
        '^.+\\.jsx?$': 'babel-jest',
        '^.+\\.scss$': 'jest-css-modules-transform'
    },
    moduleNameMapper: {
        '^@/(.*)$': '<rootDir>/$1',
        '\\.(css|less|scss|sass)$': '<rootDir>/__tests__/__mocks__/styleMock.js'
    },
    reporters: [
        'default',
        [
            'jest-html-reporters',
            {
                publicPath: '__reports__',
                filename: 'jest.html'
            }
        ]
    ]
};
