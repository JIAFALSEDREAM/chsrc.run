import sharp from 'sharp';
import { createHash } from 'node:crypto';
import project from '../src/data/project.json' with { type: 'json' };
import { rename, rm, writeFile } from 'node:fs/promises';

async function download(url) {
  const headers = {};
  if (new URL(url).origin === 'https://api.github.com' && process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(30000) });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res;
}

const featured = [];
let count = 0;
const pageSize = 100;
const { limit, size, quality } = { limit: 6, size: 80, quality: 75 };
for (let page = 1; ; page++) {
  let entries;
  try {
    const res = await download(`https://api.github.com/repos/${project.repo}/contributors?per_page=${pageSize}&page=${page}`);
    if (res.status === 204) break;
    entries = await res.json();
  } catch (cause) {
    throw new Error(`Cannot load ${project.repo} contributors page ${page}`, { cause });
  }
  if (!Array.isArray(entries) || entries.some(person => !person?.type ||
    (person.type === 'User' && (!Number.isSafeInteger(person.id) || person.id <= 0 ||
      typeof person.login !== 'string' || !person.login.trim())))) {
    throw new Error(`Invalid contributor data on page ${page}`);
  }
  const users = entries.filter(person => person.type === 'User');
  count += users.length;
  featured.push(...users.slice(0, limit - featured.length));
  if (entries.length < pageSize) break;
}

if (!featured.length) throw new Error('No contributors returned');
const tiles = await Promise.all(featured.map(async ({id, login}, index) => {
  try {
    const res = await download(`https://avatars.githubusercontent.com/u/${id}?s=${size}`);
    const input = await sharp(await res.arrayBuffer()).resize(size, size).png().toBuffer();
    return { input, left: index * size, top: 0 };
  } catch (cause) {
    throw new Error(`Failed to prepare avatar for ${login}`, { cause });
  }
}));
const sprite = sharp({
  create: { width: size * tiles.length, height: size, channels: 3, background: 'white' },
}).composite(tiles);
const image = await sprite.webp({ quality }).toBuffer();
const hash = createHash('sha256').update(image).digest('hex').slice(0, 12);
const data = { count, logins: featured.map(person => person.login), image: `/image/contributors-${hash}.webp` };
const manifest = 'src/data/contributors.json';
async function publish(path, content) {
  const temp = `${path}.${process.pid}.tmp`;
  try {
    await writeFile(temp, content);
    await rename(temp, path);
  } finally {
    await rm(temp, { force: true });
  }
}

await publish(`public${data.image}`, image);
await publish(manifest, JSON.stringify(data, null, 2) + '\n');
console.log(`${data.count} contributors, ${image.length} bytes`);
