import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const source=path.join(root,'game-assets/gdim33');
const dest=path.join(root,'public/play/gdim33/Build');
fs.mkdirSync(dest,{recursive:true});
for(const suffix of ['data','framework.js','wasm']) {
  const input=path.join(source,`${suffix}.br`);
  const output=path.join(dest,`GDIM33 Final.${suffix}`);
  if(fs.existsSync(output) && fs.statSync(output).mtimeMs >= fs.statSync(input).mtimeMs) continue;
  fs.writeFileSync(output,zlib.brotliDecompressSync(fs.readFileSync(input)));
}
console.log('Unity assets ready for static hosting.');
