import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');
const script = [...html.matchAll(/<script type="module"[^>]*>([\s\S]*?)<\/script>/g)]
  .map((match) => match[1]).find((code) => code.includes('.mirror-download[data-mirror-status]'));
if (!script) throw new Error('Missing compiled mirror availability script');

const settle = () => new Promise((resolve) => setImmediate(resolve));
async function scenario(response, expected) {
  const mirror = { hidden: true, dataset: { mirrorStatus: 'https://download.fynxlab.com/api/mirror/status/fynx-lab/vivida-release/v0.0.3/vivida.exe' } };
  let calls = 0;
  const window = { setTimeout, clearTimeout, setInterval() { throw new Error('Unexpected polling'); }, addEventListener() { throw new Error('Unexpected page listener'); } };
  const document = { querySelector: () => mirror, addEventListener() { throw new Error('Unexpected visibility listener'); }, hidden: false };
  const fetch = () => { calls++; return response === 'offline' ? Promise.reject(new Error('network failure')) :
    Promise.resolve({ ok: true, headers: { get: () => 'application/json; charset=utf-8' }, json: async () => response }); };
  vm.runInNewContext(script, { window, document, fetch, AbortController });
  await settle(); await settle();
  if (mirror.hidden !== !expected) throw new Error(`Mirror visibility incorrect for ${JSON.stringify(response)}`);
  if (calls !== 1) throw new Error(`Expected one status request, got ${calls}`);
}
await scenario({ allowed: true }, true);
await scenario({ allowed: false }, false);
await scenario({ allowed: 'true' }, false);
await scenario('offline', false);
console.log('Verified one status request per page load and mirror visibility on allowed, denied, malformed and offline responses.');
