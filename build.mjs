// Create a self-contained GitHub Pages site. Only explicitly listed static files ship.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
for (const path of ['docs', 'docs/assets', 'docs/lib']) mkdirSync(path, { recursive: true });
const assets = [
  'index.html',
  'app.js',
  'core.js',
  'style.css',
  'assets/mark.svg',
  'assets/folder.svg',
  'assets/inter.woff2',
  'assets/OFL.txt',
];
for (const file of assets) copyFileSync('src/' + file, 'docs/' + file);
const vendors = {
  'pdf-lib.min.js': 'pdf-lib/dist/pdf-lib.min.js',
  'pdf.min.mjs': 'pdfjs-dist/build/pdf.min.mjs',
  'pdf.worker.min.mjs': 'pdfjs-dist/build/pdf.worker.min.mjs',
  'pdf.renderer.min.mjs': 'pdfjs-dist/build/pdf.renderer.min.mjs',
  'qr.mjs': 'qrcode-generator/dist/qrcode.mjs',
  'papa.min.js': 'papaparse/papaparse.min.js',
};
for (const [name, file] of Object.entries(vendors)) {
  copyFileSync('node_modules/' + file, 'docs/lib/' + name);
  assets.push('lib/' + name);
}
const notices = ['pdf-lib/LICENSE.md', 'papaparse/LICENSE', 'pdfjs-dist/LICENSE'].map(
  (file) => file + '\n' + readFileSync('node_modules/' + file, 'utf8'),
);
notices.push(
  'qrcode-generator, MIT license\n' +
    notices[0]
      .slice(notices[0].indexOf('MIT License'))
      .replace(/Copyright.*$/m, 'Copyright (c) 2009 Kazuhiko Arase'),
);
writeFileSync('docs/lib/NOTICE.txt', notices.join('\n\n'));
writeFileSync('docs/.nojekyll', '');
const worker = readFileSync('src/worker.js', 'utf8');
const hash = createHash('sha256').update(worker);
for (const file of assets) hash.update(file).update(readFileSync('docs/' + file));
writeFileSync(
  'docs/worker.js',
  worker
    .replace('__VERSION__', hash.digest('hex').slice(0, 16))
    .replace('[]/*FILES*/', JSON.stringify(assets)),
);
