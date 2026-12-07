import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const baseUrl = 'https://videodownloaderprivacypolicy.vercel.app';

const routes = [
  {
    path: '/',
    outFile: 'index.html',
    title: 'Video Downloader (com.brixtor.videodownloader) – Legal Center | Brixtor Solutions',
    description:
      'Official Privacy Policy and Terms & Conditions for Video Downloader (com.brixtor.videodownloader), developed and published by Brixtor Solutions.',
    canonical: `${baseUrl}/`
  },
  {
    path: '/privacy',
    outFile: 'privacy.html',
    title: 'Privacy Policy – Video Downloader (com.brixtor.videodownloader) | Brixtor Solutions',
    description:
      'Privacy Policy for the Video Downloader mobile application (com.brixtor.videodownloader), developed and published by Brixtor Solutions.',
    canonical: `${baseUrl}/privacy`
  },
  {
    path: '/privacy-policy',
    outFile: 'privacy-policy.html',
    title: 'Privacy Policy – Video Downloader (com.brixtor.videodownloader) | Brixtor Solutions',
    description:
      'Privacy Policy for the Video Downloader mobile application (com.brixtor.videodownloader), developed and published by Brixtor Solutions.',
    canonical: `${baseUrl}/privacy`
  },
  {
    path: '/terms',
    outFile: 'terms.html',
    title: 'Terms & Conditions – Video Downloader (com.brixtor.videodownloader) | Brixtor Solutions',
    description:
      'Terms & Conditions for the Video Downloader mobile application (com.brixtor.videodownloader), developed and published by Brixtor Solutions.',
    canonical: `${baseUrl}/terms`
  },
  {
    path: '/terms-and-conditions',
    outFile: 'terms-and-conditions.html',
    title: 'Terms & Conditions – Video Downloader (com.brixtor.videodownloader) | Brixtor Solutions',
    description:
      'Terms & Conditions for the Video Downloader mobile application (com.brixtor.videodownloader), developed and published by Brixtor Solutions.',
    canonical: `${baseUrl}/terms`
  }
];

function escapeAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

async function run() {
  const templatePath = path.join(distDir, 'index.html');
  const template = fs.readFileSync(templatePath, 'utf-8');
  const entryModule = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);

  for (const route of routes) {
    const appHtml = entryModule.render(route.path);
    const safeTitle = escapeAttr(route.title);
    const safeDesc = escapeAttr(route.description);

    let html = template
      .replace(/<title>.*?<\/title>/s, `<title>${safeTitle}</title>`)
      .replace(
        /<meta name="description" content=".*?"\s*\/?>/,
        `<meta name="description" content="${safeDesc}" />`
      )
      .replace(
        /<meta property="og:title" content=".*?"\s*\/?>/,
        `<meta property="og:title" content="${safeTitle}" />`
      )
      .replace(
        /<meta property="og:description" content=".*?"\s*\/?>/,
        `<meta property="og:description" content="${safeDesc}" />`
      )
      .replace(
        '</head>',
        `    <link rel="canonical" href="${route.canonical}" />\n  </head>`
      )
      .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

    const outputPath = path.join(distDir, route.outFile);
    fs.writeFileSync(outputPath, html, 'utf-8');
    console.log(`Prerendered ${route.path} -> ${path.relative(rootDir, outputPath)}`);
  }

  fs.rmSync(ssrDir, { recursive: true, force: true });
}

run().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
