const nextJest = require('next/jest');

const createJestConfig = nextJest({ dir: './' });

module.exports = createJestConfig({
  testEnvironment: 'node',
  moduleNameMapper: {
    '^@(app|components|services|content)/(.*)$': '<rootDir>/src/$1/$2',
  },
});
