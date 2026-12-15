import babel from '@rolldown/plugin-babel';
import tailwindcss from '@tailwindcss/vite';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import { defineConfig } from 'waku/config';

// GitHub Pages project site: https://<user>.github.io/pixel-desk/
// Set WAKU_BASE_PATH=/ when using a custom domain.
export const basePath = process.env.WAKU_BASE_PATH || '/pixel-desk/';

export default defineConfig({
  basePath,
  vite: {
    resolve: {
      tsconfigPaths: true,
    },
    plugins: [tailwindcss(), react(), babel({ presets: [reactCompilerPreset()] })],
  },
});
