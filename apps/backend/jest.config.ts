import type { Config } from 'jest';

const config: Config = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/test'],
  moduleNameMapper: {
    '^@aesthetic-mirror/shared$': '<rootDir>/../../packages/shared/src',
    '^@aesthetic-mirror/shared/(.*)$': '<rootDir>/../../packages/shared/src/$1'
  }
};

export default config;
