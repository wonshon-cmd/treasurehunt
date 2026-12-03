// Bundles dist-web into one self-contained page (CSS + JS inline) for static hosting.
// Images stay as files next to it in dist-web/img.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const dir = 'dist-web';
const assets = readdirSync(`${dir}/assets`);
const css = assets.filter((f) => f.endsWith('.css')).map((f) => readFileSync(`${dir}/assets/${f}`, 'utf8')).join('\n');
const js = assets.filter((f) => f.endsWith('.js')).map((f) => readFileSync(`${dir}/assets/${f}`, 'utf8')).join('\n');
const safeJs = js.replace(/<\/script/gi, '<\\/script');

const page = `<title>Treasure Hunt</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,400;0,500;0,700;0,900;1,800;1,900&family=Playfair+Display:ital,wght@0,700;0,900;1,500;1,600&family=Anton&family=Permanent+Marker&display=swap">
<style>${css}</style>
<div id="root"></div>
<script type="module">${safeJs}</script>
`;
writeFileSync(`${dir}/treasure-hunt.html`, page);
console.log(`wrote ${dir}/treasure-hunt.html (${(page.length / 1024).toFixed(0)} KB)`);
