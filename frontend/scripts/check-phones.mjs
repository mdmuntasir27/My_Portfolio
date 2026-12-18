import { readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';

const distDir = join(process.cwd(), 'dist');

// Match any 10-11 digit Bangladeshi mobile number pattern (01XXXXXXXXX or 1XXXXXXXXX)
// without embedding literal phone numbers in frontend source.
const PHONE_PATTERN = /(?<!\d)(?:0?1[3-9]\d{8})(?!\d)/g;

const BINARY_EXTENSIONS = new Set([
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.gif',
  '.ico',
  '.woff',
  '.woff2',
  '.ttf',
  '.eot',
]);

function walk(dir) {
  const entries = readdirSync(dir);
  const files = [];
  for (const entry of entries) {
    const fullPath = join(dir, entry);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      files.push(...walk(fullPath));
    } else if (!BINARY_EXTENSIONS.has(extname(entry).toLowerCase())) {
      files.push(fullPath);
    }
  }
  return files;
}

const files = walk(distDir);
let foundLeak = false;

for (const file of files) {
  const content = readFileSync(file, 'utf8');
  const matches = content.match(PHONE_PATTERN);
  if (matches) {
    console.error(`Phone-like digits found in ${file}: ${matches.join(', ')}`);
    foundLeak = true;
  }
}

if (foundLeak) {
  process.exit(1);
}

console.log(`Phone leak check passed across ${files.length} text assets.`);
