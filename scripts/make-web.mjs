// app/ (원본) → 데스크톱 앱에 넣을 파일. 사용: node scripts/make-web.mjs <출력폴더>
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.resolve(process.argv[2] || path.join(root, 'web-dist'));
const cp = (a, b) => fs.cpSync(path.join(root, a), path.join(out, b), { recursive: true });

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
cp('app/ff', 'ff');
cp('app/core', 'core');
cp('app/mediabunny.min.mjs', 'mediabunny.min.js');
cp('assets/favicon.png', 'favicon.png');

let html = fs.readFileSync(path.join(root, 'app/index.html'), 'utf8');
html = html
  .replace("import('./mediabunny.min.mjs')", "import('./mediabunny.min.js')");
if (!html.includes('mediabunny.min.js')) throw new Error('index.html 변환 실패');
fs.writeFileSync(path.join(out, 'index.html'), html);
console.log('웹 파일 생성:', out);
