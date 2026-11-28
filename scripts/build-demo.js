import { readFileSync, writeFileSync } from 'node:fs';

const build = new URL('../dist/', import.meta.url);
const page = readFileSync(new URL('index.html', build), 'utf8');
const script = page.match(/<script\b[^>]*\bsrc="([^"]+)"[^>]*><\/script>/);
const style = page.match(/<link\b[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/);
if (!script || !style) {
  throw new Error('Could not find the application script and stylesheet in the Vite build.');
}

const js = readFileSync(new URL(script[1], build), 'utf8');
const css = readFileSync(new URL(style[1], build), 'utf8');
const licenses = readFileSync(new URL('.vite/license.md', build), 'utf8');
const demo = page
  .replace(script[0], () => `<script type="module">${js.replace(/<\/script/gi, '<\\/script')}</script>`)
  .replace(style[0], () => `<style>${css}</style>`)
  .replace('</body>', () => `<script type="text/plain" id="third-party-licenses">${licenses.replace(/<\/script/gi, '<\\/script')}</script>\n  </body>`);

writeFileSync(new URL('../Demo.html', import.meta.url), demo);
