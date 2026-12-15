import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite-plus';

// Vite+ owns the quality gates (format / lint / typecheck / test).
// Waku keeps its own `waku.config.ts` for dev + static build.
export default defineConfig({
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  fmt: {
    singleQuote: true,
    semi: true,
    ignorePatterns: [
      'dist/**',
      'node_modules/**',
      'public/**',
      'private/content/**',
      'assets-src/**',
      'design/**',
      'docs/**',
      'README.md',
      'src/pages.gen.ts',
    ],
  },
  lint: {
    ignorePatterns: [
      'dist/**',
      'public/**',
      'assets-src/**',
      'design/**',
      'docs/**',
      'src/pages.gen.ts',
    ],
  },
  test: {
    include: ['src/**/*.test.ts'],
  },
});
