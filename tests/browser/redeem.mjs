// Browser check of the Redeem flow on a build made with PUBLIC_INVITES_REDEEM=true (default dir: dist-redeem).
// Opening and reloading must never spend a use; the button spends exactly one; the permit survives a reload of the tab.
import { createServer } from 'node:http';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
import { spawn } from 'node:child_process';
import { tmpdir } from 'node:os';
import { once } from 'node:events';

const apiPort = 18788;
const token = 'A'.repeat(43);
const permit = 'xmpp:blobi.dev?register;preauth=abcdefghijklmnop1234';
const build = resolve(process.env.REDEEM_BUILD ?? 'dist-redeem');
const calls = { check: 0, redeem: 0 };
const api = createServer(async (req, res) => {
  res.setHeader('access-control-allow-origin', '*');
  res.setHeader('access-control-allow-headers', 'content-type');
  if (req.method === 'OPTIONS') { res.writeHead(204).end(); return; }
  for await (const _ of req); // drain
  if (req.url === '/v1/invites/check') { calls.check++; res.writeHead(200).end(JSON.stringify({ status: 'pending', expires_at: '2027-01-01T00:00:00Z' })); return; }
  if (req.url === '/v1/invites/redeem') { calls.redeem++; res.writeHead(201).end(JSON.stringify({ registration: { uri: permit, expires_at: '2027-01-01T00:00:00Z' } })); return; }
  res.writeHead(404).end();
});
const types = { '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.webp': 'image/webp' };
const site = createServer(async (req, res) => {
  let path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  if (path.endsWith('/')) path += 'index.html';
  const file = resolve(build, `.${path}`);
  if (!file.startsWith(`${build}/`)) { res.writeHead(404).end(); return; }
  try { const content = await readFile(file); res.writeHead(200, { 'content-type': types[extname(file)] ?? 'text/html' }).end(content); }
  catch { res.writeHead(404).end(); }
});
await Promise.all([once(api.listen(apiPort, '127.0.0.1'), 'listening'), once(site.listen(0, '127.0.0.1'), 'listening')]);
const sitePort = site.address().port;
const profile = await mkdtemp(join(tmpdir(), 'redeem-browser-'));
const chrome = spawn(process.env.CHROME_BIN ?? 'google-chrome', ['--headless=new', '--no-sandbox', '--disable-gpu', `--user-data-dir=${profile}`, '--remote-debugging-port=0', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const chromeClosed = new Promise((r) => chrome.once('close', r));
let ws;
const wait = async (cond, what) => { for (let i = 0; i < 60; i++) { if (await cond()) return; await new Promise((r) => setTimeout(r, 100)); } throw new Error(`timeout: ${what}`); };
try {
  const wsUrl = await new Promise((resolve, reject) => {
    let output = ''; const timer = setTimeout(() => reject(new Error('Chrome did not start')), 15000);
    chrome.stderr.on('data', (c) => { output += c; const m = output.match(/ws:\/\/\S+/); if (m) { clearTimeout(timer); resolve(m[0]); } });
    chrome.once('error', (e) => { clearTimeout(timer); reject(e); });
  });
  ws = new WebSocket(wsUrl); await new Promise((r) => { ws.onopen = r; });
  let id = 0; const pending = new Map();
  ws.onmessage = (e) => { const m = JSON.parse(e.data); if (pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } };
  const send = (method, params = {}, sessionId) => new Promise((r) => { const n = ++id; pending.set(n, r); ws.send(JSON.stringify({ id: n, method, params, sessionId })); });
  const { result: { targetId } } = await send('Target.createTarget', { url: `http://127.0.0.1:${sitePort}/invite/#${token}` });
  const { result: { sessionId } } = await send('Target.attachToTarget', { targetId, flatten: true });
  const ev = async (expression) => { const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }, sessionId); if (r.result.exceptionDetails) throw new Error(r.result.exceptionDetails.text); return r.result.result.value; };
  const visible = (sel) => ev(`!!document.querySelector('${sel}') && !document.querySelector('${sel}').hidden`);

  await wait(() => visible('[data-invite-redeem]'), 'Redeem button after the check');
  if (calls.redeem !== 0) throw new Error('opening the link spent a use');
  await send('Page.reload', {}, sessionId);
  await new Promise((r) => setTimeout(r, 800));
  if (calls.redeem !== 0) throw new Error('reloading spent a use');

  // The fragment is gone after the first load, so a reload shows "missing", not a second check or redeem. Open the link again.
  await ev(`location.href = '/invite/#${token}'; location.reload()`);
  await wait(() => visible('[data-invite-redeem]'), 'Redeem button again');
  await ev(`document.querySelector('[data-invite-redeem]').click(); document.querySelector('[data-invite-redeem]').click()`);
  await wait(() => visible('[data-invite-permit]'), 'permit panel');
  const shown = await ev(`({ href: document.querySelector('[data-invite-open]').getAttribute('href'), text: document.querySelector('[data-invite-permit-text]').value, hash: location.hash, redeem: document.querySelector('[data-invite-redeem]').hidden })`);
  if (shown.href !== permit || shown.text !== permit || shown.hash || !shown.redeem) throw new Error(`permit panel wrong: ${JSON.stringify(shown)}`);
  if (calls.redeem !== 1) throw new Error(`expected exactly one redeem call, got ${calls.redeem}`);

  await send('Page.reload', {}, sessionId);
  await wait(() => visible('[data-invite-permit]'), 'permit after reload');
  if (calls.redeem !== 1) throw new Error('reload after redeeming spent another use');

  const { result: { targetId: t2 } } = await send('Target.createTarget', { url: `http://127.0.0.1:${sitePort}/es/invitacion/#${token}` });
  const { result: { sessionId: s2 } } = await send('Target.attachToTarget', { targetId: t2, flatten: true });
  const es = async (x) => (await send('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true }, s2)).result.result.value;
  await wait(async () => (await es(`document.querySelector('[data-invite-redeem]')?.hidden === false`)), 'Spanish button');
  if ((await es(`document.querySelector('[data-invite-redeem]').textContent.trim()`)) !== 'Canjear') throw new Error('Spanish button is not "Canjear"');
  console.log('PASS Redeem: open and reload spend nothing, one press spends one use, the permit survives a reload, Spanish button says Canjear');
} finally {
  ws?.close(); chrome.kill(); await chromeClosed;
  await rm(profile, { recursive: true, force: true });
  await Promise.all([new Promise((r) => api.close(r)), new Promise((r) => site.close(r))]);
}
