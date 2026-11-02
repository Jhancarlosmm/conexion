import { APP_BASE_HREF } from '@angular/common';
import { CommonEngine } from '@angular/ssr';
import express from 'express';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';
import bootstrap from './src/main.server';
import {
  createRecord,
  deleteRecord,
  getAllRecords,
  getRecordById,
  updateRecord,
} from './src/data/db';

// The Express app is exported so that it can be used by serverless Functions.
export function app(): express.Express {
  const server = express();
  const serverDistFolder = dirname(fileURLToPath(import.meta.url));
  const browserDistFolder = resolve(serverDistFolder, '../browser');
  const indexHtml = join(serverDistFolder, 'index.server.html');

  const commonEngine = new CommonEngine();

  server.set('view engine', 'html');
  server.set('views', browserDistFolder);
  server.use(express.json());

  server.get('/api/conexion', async (_req, res) => {
    res.json(await getAllRecords());
  });

  server.get('/api/conexion/:id', async (req, res) => {
    const record = await getRecordById(Number(req.params['id']));

    if (!record) {
      res.status(404).json({ message: 'Registro no encontrado' });
      return;
    }

    res.json(record);
  });

  server.post('/api/conexion', async (req, res) => {
    const newRecord = await createRecord(req.body);
    res.status(201).json(newRecord);
  });

  server.put('/api/conexion/:id', async (req, res) => {
    const updatedRecord = await updateRecord(Number(req.params['id']), req.body);

    if (!updatedRecord) {
      res.status(404).json({ message: 'Registro no encontrado' });
      return;
    }

    res.json(updatedRecord);
  });

  server.delete('/api/conexion/:id', async (req, res) => {
    const deleted = await deleteRecord(Number(req.params['id']));

    if (!deleted) {
      res.status(404).json({ message: 'Registro no encontrado' });
      return;
    }

    res.status(204).send();
  });

  // Serve static files from /browser
  server.get('*.*', express.static(browserDistFolder, {
    maxAge: '1y'
  }));

  // All regular routes use the Angular engine
  server.get('*', (req, res, next) => {
    const { protocol, originalUrl, baseUrl, headers } = req;

    commonEngine
      .render({
        bootstrap,
        documentFilePath: indexHtml,
        url: `${protocol}://${headers.host}${originalUrl}`,
        publicPath: browserDistFolder,
        providers: [{ provide: APP_BASE_HREF, useValue: baseUrl }],
      })
      .then((html) => res.send(html))
      .catch((err) => next(err));
  });

  return server;
}

function run(): void {
  const port = process.env['PORT'] || 4000;

  // Start up the Node server
  const server = app();
  server.listen(port, () => {
    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

run();
