import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';
import dotenv from 'dotenv';
import fs from 'fs';

dotenv.config();

let mockProjects = [
  { id: '1', title: 'Local Mock Project 1', category: 'Branding', image_url: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2000' }
];
let nextProjectId = 2;

let mockMessages: any[] = [];
let nextMessageId = 1;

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

      if (req.url === '/api/projects' || req.url?.startsWith('/api/projects/')) {
        if (req.method === 'GET') {
          res.statusCode = 200;
          res.end(JSON.stringify(mockProjects));
          return;
        }

        if (req.method === 'POST') {
          getBody().then((body: any) => {
            const newProj = { id: String(nextProjectId++), ...body };
            mockProjects.push(newProj);
            res.statusCode = 201;
            res.end(JSON.stringify(newProj));
          });
          return;
        }

        if (req.method === 'DELETE') {
          const id = req.url.split('/').pop();
          mockProjects = mockProjects.filter((p: any) => p.id !== id);
          res.statusCode = 200;
          res.end(JSON.stringify({ success: true }));
          return;
        }

        if (req.method === 'PUT') {
          const id = req.url.split('/').pop();
          getBody().then((body: any) => {
            mockProjects = mockProjects.map((p: any) => p.id === id ? { ...p, ...body } : p);
            res.statusCode = 200;
            res.end(JSON.stringify(mockProjects.find((p: any) => p.id === id)));
          });
          return;
        }
      }

      if (req.url === '/api/messages' || req.url?.startsWith('/api/messages/')) {
        if (req.method === 'GET') {
          res.statusCode = 200;
          res.end(JSON.stringify(mockMessages));
          return;
        }

        if (req.method === 'POST') {
          getBody().then((body: any) => {
            const newMsg = { 
              id: String(nextMessageId++), 
              ...body, 
              created_at: new Date().toISOString() 
            };
            mockMessages.unshift(newMsg); // add to top
            res.statusCode = 201;
            res.end(JSON.stringify(newMsg));
          });
          return;
        }

        if (req.method === 'DELETE') {
          const id = req.url.split('/').pop();
          mockMessages = mockMessages.filter(m => m.id !== id);
          res.statusCode = 200;
          res.end(JSON.stringify({ success: true }));
          return;
        }
      }

      if (req.url === '/api/health') {
        res.statusCode = 200;
        res.end(JSON.stringify({ status: 'ok', mock: true }));
        return;
      }

      if (req.url?.startsWith('/api/upload')) {
        const urlParams = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
        const filename = urlParams.searchParams.get('filename') || `upload-${Date.now()}.png`;
        const uploadDir = path.resolve(__dirname, 'public/uploads');
        if (!fs.existsSync(uploadDir)) {
          fs.mkdirSync(uploadDir, { recursive: true });
        }
        const filePath = path.join(uploadDir, filename);
        
        const fileStream = fs.createWriteStream(filePath);
        req.pipe(fileStream);
        
        req.on('end', () => {
          res.statusCode = 200;
          res.end(JSON.stringify({ url: `/uploads/${filename}` }));
        });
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
