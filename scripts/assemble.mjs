// Maintainer-only reproducible assembly; users install the included main.js.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Script } from 'node:vm';
import path from 'node:path';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const src=path.join(root,'src');
const read=n=>readFileSync(path.join(src,n),'utf8');
const a=JSON.parse(read('assembly.json'));
const extension=read(a.entry)+a.modules.map(n=>`// BEGIN MODULE ${n}\n${read(n).trimEnd()}\n// END MODULE ${n}\n\n`).join('')+a.fragments.map(read).join('');
const main=Buffer.concat([readFileSync(path.join(src,'legacy-bundle.js')),Buffer.from(extension)]);
new Script(main.toString('utf8'),{filename:'main.js'});
writeFileSync(path.join(root,'goodtime-extension.js'),extension);
writeFileSync(path.join(root,'main.js'),main);
console.log('Assembled main.js');
