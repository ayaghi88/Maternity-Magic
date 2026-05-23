import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { generateMaternityPhotoServer } from './services/geminiService.server';

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Increase payload limit to allow large base64 image data to be uploaded
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ limit: '10mb', extended: true }));

  // Handlers
  app.post('/api/generate-photo', async (req, res) => {
    try {
      const { base64Image, prompt } = req.body;
      
      if (!base64Image) {
        return res.status(400).json({ error: 'Missing base64Image in request body.' });
      }
      if (!prompt) {
        return res.status(400).json({ error: 'Missing prompt in request body.' });
      }

      const generatedBase64 = await generateMaternityPhotoServer(base64Image, prompt);
      res.json({ url: generatedBase64 });
    } catch (error: any) {
      console.error('Server Gemini API Error:', error);
      res.status(500).json({ 
        error: error.message || 'Error occurred during generation. Please try again.' 
      });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
