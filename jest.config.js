const nextJest = require('next/jest.js');

const createJestConfig = nextJest({ dir: './' });

/** @type {import('jest').Config} */
const config = {
  testEnvironment: 'jsdom',
  roots: ['<rootDir>/test'],
  moduleDirectories: ['node_modules', 'src'],
};

module.exports = createJestConfig(config);
