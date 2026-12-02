import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = 'out';
const requiredFiles = ['index.html', 'robots.txt', 'sitemap.xml'];
const requiredImages = ['opengraph-image', 'apple-icon'];
const metadataImageNames = new Set([...requiredImages, 'twitter-image', 'icon']);
const pngSignature = Buffer.from('89504e470d0a1a0a', 'hex');

function hasFile(path) {
  return statSync(join(root, path), { throwIfNoEntry: false })?.isFile();
}

function collectPngImages(directory = '') {
  const images = [];
  for (const entry of readdirSync(join(root, directory), { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (path === '_next') continue;

    if (entry.isDirectory()) {
      images.push(...collectPngImages(path));
    } else if (entry.isFile() && metadataImageNames.has(entry.name)) {
      const signature = readFileSync(join(root, path)).subarray(0, pngSignature.length);
      if (signature.equals(pngSignature)) images.push(path);
    }
  }
  return images;
}

for (const path of requiredFiles) {
  if (!hasFile(path)) throw new Error(`Missing export file: ${join(root, path)}`);
}

// Next emits one <loc> per page in this sitemap. Its URLs use the static
// export conventions: /page.html or /page/index.html (with trailingSlash).
const sitemap = readFileSync(join(root, 'sitemap.xml'), 'utf8');
const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)];
if (locations.length === 0) throw new Error('The exported sitemap has no page URLs');

for (const [, location] of locations) {
  const url = new URL(location.replaceAll('&amp;', '&'));
  const route = decodeURIComponent(url.pathname).slice(1);
  const pages = [join(route, 'index.html')];
  if (route && !route.endsWith('/')) pages.push(route.endsWith('.html') ? route : `${route}.html`);

  if (!pages.some(hasFile)) throw new Error(`No exported HTML file for sitemap URL: ${url.href}`);
}

const images = collectPngImages();
for (const path of requiredImages) {
  if (!images.includes(path)) throw new Error(`Missing export PNG: ${join(root, path)}`);
}

// Only write the image paths to stdout. The release script uses them both
// to exclude these files from the general sync and to upload them as PNGs.
console.log(images.sort().join('\n'));
