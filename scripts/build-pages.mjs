import { build } from 'astro';
import { rm, writeFile } from 'node:fs/promises';

const outDir = 'dist-pages';
await build({ base: '/chsrc.run/', outDir });
await rm(`${outDir}/CNAME`, { force: true });
await writeFile(`${outDir}/.nojekyll`, '');
