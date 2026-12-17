import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const srcPath = path.join(root, 'src', 'theme.css');
const outPath = path.join(root, 'theme.css');

const css = fs.readFileSync(srcPath, 'utf8');
const banner = `/* Built from src/theme.css by scripts/build-theme.mjs — edit src/theme.css, not this file. */\n`;
fs.writeFileSync(outPath, banner + css, 'utf8');

console.log(`Built theme.css (${Buffer.byteLength(css, 'utf8')} bytes)`);
