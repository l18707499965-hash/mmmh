import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const svg = await readFile(join(root, 'public/logo.svg'));

const png = (size) =>
  sharp(svg, { density: 512 }).resize(size, size).png().toBuffer();

const targets = [
  ['src/app/favicon-16x16.png', 16],
  ['src/app/favicon-32x32.png', 32],
  ['src/app/apple-icon.png', 180],
  ['src/app/icon-192.png', 192],
  ['src/app/icon-512.png', 512],
  ['public/logo-192.png', 192],
  ['public/logo-512.png', 512],
];

for (const [out, size] of targets) {
  await writeFile(join(root, out), await png(size));
  console.log('generated', out);
}

// Build a real multi-size ICO (PNG payloads, supported by all modern browsers)
const icoSizes = [16, 32, 48];
const icoPngs = await Promise.all(icoSizes.map(png));

const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(icoPngs.length, 4);

const dir = Buffer.alloc(16 * icoPngs.length);
let offset = 6 + dir.length;
icoPngs.forEach((buf, i) => {
  const o = i * 16;
  dir.writeUInt8(icoSizes[i] >= 256 ? 0 : icoSizes[i], o);
  dir.writeUInt8(icoSizes[i] >= 256 ? 0 : icoSizes[i], o + 1);
  dir.writeUInt8(0, o + 2); // palette
  dir.writeUInt8(0, o + 3); // reserved
  dir.writeUInt16LE(1, o + 4); // color planes
  dir.writeUInt16LE(32, o + 6); // bits per pixel
  dir.writeUInt32LE(buf.length, o + 8);
  dir.writeUInt32LE(offset, o + 12);
  offset += buf.length;
});

await writeFile(
  join(root, 'src/app/favicon.ico'),
  Buffer.concat([header, dir, ...icoPngs]),
);
console.log('generated src/app/favicon.ico');
