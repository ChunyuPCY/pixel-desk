import babel from '@rolldown/plugin-babel';
import tailwindcss from '@tailwindcss/vite';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import { defineConfig } from 'waku/config';

// GitHub Pages project site: https://<user>.github.io/pixel-desk/
// Set WAKU_BASE_PATH=/ when using a custom domain.
export const basePath = process.env.WAKU_BASE_PATH || '/pixel-desk/';

/**
 * Vite's dev server rejects `/pixel-desk` (missing trailing slash) with a plain
 * text hint. Redirect it to `/pixel-desk/` so opening the bare URL just works.
 */
function devBaseRedirect(base: string) {
  const noSlash = base.replace(/\/+$/, '');
  if (!noSlash) return null;
  return {
    name: 'pixel-desk-dev-base-redirect',
    configureServer(server: {
      middlewares: {
        use: (
          handler: (
            req: { url?: string },
            res: {
              statusCode: number;
              setHeader: (name: string, value: string) => void;
              end: () => void;
            },
            next: () => void,
          ) => void,
        ) => void;
      };
    }) {
      server.middlewares.use((req, res, next) => {
        const url = req.url;
        if (url === noSlash || url?.startsWith(`${noSlash}?`)) {
          res.statusCode = 302;
          res.setHeader('Location', `${noSlash}/${url.slice(noSlash.length)}`);
          res.end();
          return;
        }
        next();
      });
    },
  };
}

const redirectPlugin = devBaseRedirect(basePath);

export default defineConfig({
  basePath,
  vite: {
    resolve: {
      tsconfigPaths: true,
    },
    plugins: [
      ...(redirectPlugin ? [redirectPlugin] : []),
      tailwindcss(),
      react(),
      babel({ presets: [reactCompilerPreset()] }),
    ],
  },
});
