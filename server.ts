import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import apiRouter from './marketplace-platform/backend/src/routes/api';

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Primary API requests parsed as JSON
  app.use(express.json());

  // Mount backend API modular system
  app.use('/api', apiRouter);

  // Health root-level check
  app.get('/health', (req, res) => {
    res.status(200).json({
      status: 'ok',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
      api: 'LGS Marketplace Platform SaaS API'
    });
  });

  // Hot module replacement or static built delivery
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[LGS Server] running successfully on port ${PORT}`);
  });
}

startServer();
