import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const config = (await import('../astro.config.mjs')).default;
const base = (config.base ?? '/').replace(/\/?$/, '/');
const origin = config.site;
const errors = [];
let refs = 0;
const files = fs.readdirSync(dist,{recursive:true}).filter(p => p.endsWith('.html'));
const ids = new Map();
const read = f => fs.readFileSync(f,'utf8');
for(const file of files){
  const full = path.join(dist,file);
  const html = read(full);
  ids.set(full,new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1])));
  if(!file.startsWith(`play${path.sep}`)) {
    if((html.match(/<h1\b/g)||[]).length !== 1) errors.push(`${file}: expected one h1`);
    if(!html.includes('name="description"')) errors.push(`${file}: missing description`);
    for(const tag of html.matchAll(/<img\b[^>]*>/g)) if(!/\balt="[^"]+"/.test(tag[0])) errors.push(`${file}: missing image alt text`);
  }
}
for(const file of files){
  const html=read(path.join(dist,file));
  const publicPath=base+file.split(path.sep).join('/').replace(/index\.html$/,'');
  const current=new URL(publicPath,origin);
  for(const m of html.matchAll(/\b(?:href|src)="([^"]+)"/g)){
    const ref=m[1].replaceAll('&amp;','&');
    if(/^(?:mailto:|tel:|data:|javascript:)/.test(ref)) continue;
    const url=new URL(ref,current);
    if(url.origin !== new URL(origin).origin) continue;
    refs++;
    if(!url.pathname.startsWith(base)){errors.push(`${file}: outside base ${ref}`);continue;}
    const relative=decodeURIComponent(url.pathname.slice(base.length));
    let target=path.resolve(dist,relative);
    if(fs.existsSync(target)&&fs.statSync(target).isDirectory()) target=path.join(target,'index.html');
    if(!fs.existsSync(target)){errors.push(`${file}: missing ${ref}`);continue;}
    if(url.hash && target.endsWith('.html')){
      const targetIds=ids.get(target) ?? new Set([...read(target).matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]));
      if(!targetIds.has(decodeURIComponent(url.hash.slice(1)))) errors.push(`${file}: missing anchor ${ref}`);
    }
  }
}
// Unity paths live in JS configuration rather than HTML attributes.
const game=path.join(dist,'play/gdim33');
for(const suffix of ['data','framework.js','loader.js','wasm']) if(!fs.existsSync(path.join(game,`Build/GDIM33 Final.${suffix}`))) errors.push(`Unity export missing ${suffix}`);
if(errors.length){console.error(errors.join('\n'));process.exit(1);}
console.log(`PASS: ${files.length} HTML files, ${refs} internal references, anchors, metadata, image alt text and Unity assets. Base: ${base}`);
