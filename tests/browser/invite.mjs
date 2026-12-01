// Browser check of the built invitation routes; requires the CI build setting and Chrome on PATH.
import { createServer } from 'node:http';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
import { spawn } from 'node:child_process';
import { tmpdir } from 'node:os';
import { once } from 'node:events';

const apiPort = 18787;
const token = 'A'.repeat(43);
const otherToken = 'B'.repeat(43);
const build = resolve('dist');
const calls = new Map();
const api = createServer(async (req, res) => {
  res.setHeader('access-control-allow-origin', '*');
  res.setHeader('access-control-allow-methods', 'POST, OPTIONS');
  res.setHeader('access-control-allow-headers', 'content-type');
  if (req.method === 'OPTIONS') { res.writeHead(204).end(); return; }
  if (req.method !== 'POST' || req.url !== '/v1/invites/check') { res.writeHead(404).end(); return; }
  let body = '';
  for await (const chunk of req) body += chunk;
  const { token: received } = JSON.parse(body);
  const count = (calls.get(received) ?? 0) + 1;
  calls.set(received, count);
  if ((received === token || received === otherToken) && count === 1) { res.writeHead(429).end('{}'); return; }
  res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({ status: 'pending', expires_at: '2027-01-01T00:00:00Z' }));
});
const types = { '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.webp': 'image/webp' };
const site = createServer(async (req, res) => {
  let path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  if (path === '/') path = '/index.html';
  else if (path.endsWith('/')) path += 'index.html';
  const file = resolve(build, `.${path}`);
  if (!file.startsWith(`${build}/`)) { res.writeHead(404).end(); return; }
  try { const content = await readFile(file); res.writeHead(200, { 'content-type': types[extname(file)] ?? 'text/html' }).end(content); }
  catch { res.writeHead(404).end(); }
});
await Promise.all([once(api.listen(apiPort, '127.0.0.1'), 'listening'), once(site.listen(0, '127.0.0.1'), 'listening')]);
const sitePort = site.address().port;

const profile = await mkdtemp(join(tmpdir(), 'invite-browser-'));
const chrome = spawn(process.env.CHROME_BIN ?? 'google-chrome', ['--headless=new', '--no-sandbox', '--disable-gpu', `--user-data-dir=${profile}`, '--remote-debugging-port=0', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const chromeClosed = new Promise((resolve) => chrome.once('close', resolve));
let ws;
try {
  const wsUrl = await new Promise((resolve, reject) => {
    let output = '';
    const timer = setTimeout(() => reject(new Error('Chrome did not start')), 15000);
    chrome.stderr.on('data', (chunk) => { output += chunk; const match = output.match(/ws:\/\/\S+/); if (match) { clearTimeout(timer); resolve(match[0]); } });
    chrome.once('error', (error) => { clearTimeout(timer); reject(error); });
  });
  ws = new WebSocket(wsUrl);
  await new Promise((resolve) => { ws.onopen = resolve; });
  let id = 0;
  const pending = new Map();
  ws.onmessage = (event) => { const message = JSON.parse(event.data); if (pending.has(message.id)) { pending.get(message.id)(message); pending.delete(message.id); } };
  const send = (method, params = {}, sessionId) => new Promise((resolve) => { const next = ++id; pending.set(next, resolve); ws.send(JSON.stringify({ id: next, method, params, sessionId })); });
  const open = async (path) => {
    const { result: { targetId } } = await send('Target.createTarget', { url: `http://127.0.0.1:${sitePort}${path}` });
    const { result: { sessionId } } = await send('Target.attachToTarget', { targetId, flatten: true });
    const evaluate = async (expression) => {
      const response = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }, sessionId);
      if (response.result.exceptionDetails) throw new Error(response.result.exceptionDetails.text);
      return response.result.result.value;
    };
    return evaluate;
  };
  const en = await open(`/invite/#${token}`);
  for (let i = 0; i < 50 && !(await en(`!!document.querySelector('[data-invite-retry]:not([hidden])')`)); i++) await new Promise((r) => setTimeout(r, 100));
  const first = await en(`({ hash: location.hash, retry: document.querySelector('[data-invite-retry]').textContent.trim(), state: document.querySelector('[data-state="busy"]').hidden })`);
  if (first.hash || !first.retry || first.state) throw new Error(`English route failed to strip fragment or offer retry: ${JSON.stringify(first)}`);
  await en(`document.querySelector('[data-invite-retry]').focus()`);
  await en(`document.querySelector('[data-invite-retry]').click()`);
  for (let i = 0; i < 50 && !(await en(`!document.querySelector('[data-state="pending"]').hidden`)); i++) await new Promise((r) => setTimeout(r, 100));
  const recovered = await en(`({ hash: location.hash, pending: !document.querySelector('[data-state="pending"]').hidden, retry: document.querySelector('[data-invite-retry]').hidden, focus: document.activeElement.matches('.invite-inner > a.invite-back') })`);
  if (recovered.hash || !recovered.pending || !recovered.retry || !recovered.focus || calls.get(token) !== 2) throw new Error(`English retry failed: ${JSON.stringify(recovered)}`);
  const es = await open(`/es/invitacion/#${otherToken}`);
  for (let i = 0; i < 50 && !(await es(`!!document.querySelector('[data-invite-retry]:not([hidden])')`)); i++) await new Promise((r) => setTimeout(r, 100));
  const spanish = await es(`({ hash: location.hash, busy: !document.querySelector('[data-state="busy"]').hidden, retry: document.querySelector('[data-invite-retry]').textContent.trim() })`);
  if (spanish.hash || !spanish.busy || spanish.retry !== 'Intentar de nuevo') throw new Error(`Spanish route failed: ${JSON.stringify(spanish)}`);
  await es(`document.querySelector('[data-invite-retry]').click()`);
  for (let i = 0; i < 50 && !(await es(`!document.querySelector('[data-state="pending"]').hidden`)); i++) await new Promise((r) => setTimeout(r, 100));
  if (!(await es(`!document.querySelector('[data-state="pending"]').hidden`)) || calls.get(otherToken) !== 2) throw new Error('Spanish retry failed');
  console.log('PASS built invitation routes strip fragments, check successfully, and retry after 429');
} finally {
  ws?.close();
  chrome.kill();
  await chromeClosed;
  await rm(profile, { recursive: true, force: true });
  await Promise.all([new Promise((resolve) => api.close(resolve)), new Promise((resolve) => site.close(resolve))]);
}
