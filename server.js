import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;
const HOST = '0.0.0.0';

const publicDir = path.join(__dirname, 'public');

app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/soliter-klasik.html', (_req, res) => {
  res.sendFile(path.join(publicDir, 'soliter-klasik.html'));
});

app.get('/esportbos-listener.js', (_req, res) => {
  res.sendFile(path.join(publicDir, 'esportbos-listener.js'));
});

app.get('/index.html', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/index1.html', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index1.html'));
});

app.get('/{*splat}', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});
