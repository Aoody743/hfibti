/* 把所有文件合成一个网页：node build.js [输出文件]，默认 dist/index.html */
const fs = require('fs'), path = require('path');
const rd = (f) => fs.readFileSync(path.join(__dirname, f), 'utf8');
const html = rd('index.html')
  .replace(/<link rel="stylesheet" href="([^"]+)">/, (_, f) => `<style>\n${rd(f)}</style>`)
  .replace(/<script src="([^"]+)"><\/script>/g, (_, f) => `<script>\n${rd(f)}</script>`);
const out = path.resolve(__dirname, process.argv[2] || 'dist/index.html');
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, html);
console.log(path.basename(out), Math.round(Buffer.byteLength(html) / 1024) + ' KB');
