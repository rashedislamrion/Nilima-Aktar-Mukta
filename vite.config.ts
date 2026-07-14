import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

// Custom plugin to mock Vercel API routes when running standard `vite dev`
const mockVercelApi = () => ({
  name: 'mock-vercel-api',
  configureServer(server: any) {
    server.middlewares.use((req: any, res: any, next: any) => {
      if (!req.url?.startsWith('/api/')) return next();

      const getBody = () => new Promise((resolve) => {
        let body = '';
        req.on('data', (chunk: any) => body += chunk.toString());
        req.on('end', () => resolve(body ? JSON.parse(body) : {}));
      });

      res.setHeader('Content-Type', 'application/json');

      if (req.url === '/api/auth/login' && req.method === 'POST') {
        getBody().then((body: any) => {
          if (body.password === (process.env.ADMIN_PASSWORD || 'mock_password')) {
            res.setHeader('Set-Cookie', 'admin_session=mock_token; HttpOnly; Path=/; SameSite=Lax');
            res.statusCode = 200;
            res.end(JSON.stringify({ success: true }));
          } else {
            res.statusCode = 401;
            res.end(JSON.stringify({ success: false, message: 'Incorrect password' }));
          }
        });
        return;
      }

      if (req.url === '/api/auth/check') {
        if (req.headers.cookie?.includes('admin_session=mock_token')) {
          res.statusCode = 200;
          res.end(JSON.stringify({ authenticated: true }));
        } else {
          res.statusCode = 401;
          res.end(JSON.stringify({ authenticated: false }));
        }
        return;
      }

      if (req.url === '/api/auth/logout') {
        res.setHeader('Set-Cookie', 'admin_session=; HttpOnly; Path=/; Max-Age=0; SameSite=Lax');
        res.statusCode = 200;
        res.end(JSON.stringify({ success: true }));
        return;
      }

      if (req.url === '/api/projects') {
        res.statusCode = 200;
        res.end(JSON.stringify([
          { id: '1', title: 'Local Mock Project 1', category: 'Branding', image_url: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2000' }
        ]));
        return;
      }

      if (req.url === '/api/messages') {
        res.statusCode = 200;
        res.end(JSON.stringify([]));
        return;
      }

      if (req.url === '/api/health') {
        res.statusCode = 200;
        res.end(JSON.stringify({ status: 'ok', mock: true }));
        return;
      }

      // Default mock fallback
      res.statusCode = 200;
      res.end(JSON.stringify({ success: true, message: 'Mocked API endpoint' }));
    });
  }
});

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), mockVercelApi()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
