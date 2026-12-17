import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';

export default defineConfig([
  ...nextVitals,
  globalIgnores([
    '.next/**',
    'node_modules/**',
    'amplify/**',
    'cypress/**',
    '.storybook/**',
    'src/stories/**',
    '**/*.stories.tsx',
    // 認証・投稿機能の停止に伴う旧コード（削除は後続PR）
    'src/API.ts',
    'src/graphql/**',
    'src/components/PostCard/**',
  ]),
]);
