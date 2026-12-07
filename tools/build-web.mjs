import { build as vite } from 'vite';
import fs from 'node:fs/promises';
import path from 'node:path';
const root = process.cwd();
await vite({ root: path.join(root, 'apps/web'), configFile: path.join(root, 'apps/web/vite.config.ts'), logLevel: 'warn' });
await fs.copyFile('node_modules/pdfjs-dist/build/pdf.worker.min.mjs', 'apps/web/dist/pdf.worker.min.mjs');
console.log('WEB-BUILD-OK');
