/** @type {import('jest').Config} */
const config = {
  preset: "ts-jest",
  testEnvironment: "node",
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
  },
  testMatch: ["**/__tests__/**/*.test.ts", "**/*.test.ts"],
  transform: {
    "^.+\\.tsx?$": [
      "ts-jest",
      {
        tsconfig: {
          module: "commonjs",
          esModuleInterop: true,
          moduleResolution: "node",
        },
      },
    ],
  },
  collectCoverageFrom: [
    "src/lib/**/*.ts",
    "!src/lib/db/**",
    "!**/*.d.ts",
  ],
};

module.exports = config;
