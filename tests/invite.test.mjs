import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { invitesApiBase, lookup, redeem } from '../src/lib/invites.mjs';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const token = 'A'.repeat(43);
const reply = (status, body) => async () => new Response(JSON.stringify(body), { status });

test('without PUBLIC_INVITES_API the page is unavailable and no request is made', async () => {
  assert.equal(invitesApiBase({}), null);
  assert.equal(invitesApiBase({ PUBLIC_INVITES_API: '  ' }), null);
  let calls = 0;
  const fetchImpl = async () => { calls++; throw new Error('must not be called'); };
  assert.deepEqual(await lookup({ api: null, hash: `#${token}`, fetchImpl }), { state: 'unavailable' });
  assert.equal(calls, 0);
});

test('the API origin must be https (http only on localhost) and a bare origin', () => {
  assert.equal(invitesApiBase({ PUBLIC_INVITES_API: 'https://api.example.org' }), 'https://api.example.org');
  assert.equal(invitesApiBase({ PUBLIC_INVITES_API: 'http://localhost:8787' }), 'http://localhost:8787');
  for (const bad of ['http://api.example.org', 'https://api.example.org/v1', 'https://api.example.org/?x=1', 'api.example.org', 'https://api.example.org/#t']) {
    assert.throws(() => invitesApiBase({ PUBLIC_INVITES_API: bad }), /PUBLIC_INVITES_API/);
  }
});

test('malformed or missing fragments never reach the network', async () => {
  const fetchImpl = async () => { throw new Error('must not be called'); };
  assert.deepEqual(await lookup({ api: 'https://x', hash: '', fetchImpl }), { state: 'missing' });
  assert.deepEqual(await lookup({ api: 'https://x', hash: '#short', fetchImpl }), { state: 'invalid' });
});

test('a valid fragment posts the token in the body, never in the URL', async () => {
  let seen;
  const fetchImpl = async (url, init) => { seen = { url, init }; return new Response(JSON.stringify({ status: 'pending', expires_at: '2026-12-05T00:00:00Z', remaining_uses: 1 })); };
  assert.deepEqual(await lookup({ api: 'https://api.example.org', hash: `#${token}`, fetchImpl }), { state: 'pending', expiresAt: '2026-12-05T00:00:00Z' });
  assert.equal(seen.url, 'https://api.example.org/v1/invites/check');
  assert.ok(!seen.url.includes(token));
  assert.deepEqual(JSON.parse(seen.init.body), { token });
  assert.equal(seen.init.referrerPolicy, 'no-referrer');
  assert.equal(seen.init.credentials, 'omit');
  assert.ok(seen.init.signal instanceof AbortSignal);
});

test('server answers map to page states', async () => {
  const hash = `#${token}`;
  for (const status of ['used', 'expired', 'revoked', 'invalid']) assert.equal((await lookup({ api: 'https://x', hash, fetchImpl: reply(200, { status }) })).state, status);
  assert.equal((await lookup({ api: 'https://x', hash, fetchImpl: reply(429, {}) })).state, 'busy');
  assert.equal((await lookup({ api: 'https://x', hash, fetchImpl: reply(400, {}) })).state, 'invalid');
  assert.equal((await lookup({ api: 'https://x', hash, fetchImpl: reply(500, {}) })).state, 'error');
  assert.equal((await lookup({ api: 'https://x', hash, fetchImpl: reply(200, { status: 'weird' }) })).state, 'error');
  assert.equal((await lookup({ api: 'https://x', hash, fetchImpl: reply(200, { status: 'pending' }) })).state, 'error');
  assert.equal((await lookup({ api: 'https://x', hash, fetchImpl: reply(200, { status: 'used', expires_at: 'not a date' }) })).state, 'used');
  assert.equal((await lookup({ api: 'https://x', hash, fetchImpl: async () => { throw new TypeError('offline'); } })).state, 'error');
});

test('invitation pages are noindex and no-referrer, and use the translated states', async () => {
  for (const page of ['../src/pages/invite/index.astro', '../src/pages/es/invitacion/index.astro']) {
    assert.match(await read(page), /\bnoindex\b[^>]*\bnoReferrer\b/);
  }
  const layout = await read('../src/components/SiteLayout.astro');
  assert.match(layout, /<meta name="referrer" content="no-referrer"\/>/);
  const component = await read('../src/components/Invite.astro');
  assert.doesNotMatch(component, /https?:\/\//, 'no third-party or hard-coded origins');
  assert.match(component, /data-invite-retry/);
  const inviteEn = JSON.parse(await read('../src/i18n/en.json')).invite;
  const inviteEs = JSON.parse(await read('../src/i18n/es.json')).invite;
  const en = inviteEn.states;
  const es = inviteEs.states;
  assert.deepEqual(Object.keys(en), Object.keys(es));
  assert.equal(inviteEn.retry, 'Try again');
  assert.equal(inviteEs.retry, 'Intentar de nuevo');
});

test('the waitlist does not depend on the invitation settings', async () => {
  for (const file of ['../src/components/WaitlistForm.astro', '../src/lib/waitlist.mjs']) {
    assert.doesNotMatch(await read(file), /INVITES|invites|invite/i, file);
  }
});

test('redeem posts the token in the body only, and returns a permit link only when it is well formed', async () => {
  let seen; const hash = `#${token}`;
  const permit = { registration: { uri: 'xmpp:blobi.dev?register;preauth=abcdefghijklmnop1234', expires_at: '2026-12-05T00:00:00Z' } };
  const ok = async (url, init) => { seen = { url, init }; return new Response(JSON.stringify(permit), { status: 201 }); };
  assert.deepEqual(await redeem({ api: 'https://api.example.org', hash, fetchImpl: ok }), { state: 'redeemed', uri: permit.registration.uri, expiresAt: permit.registration.expires_at });
  assert.equal(seen.url, 'https://api.example.org/v1/invites/redeem');
  assert.ok(!seen.url.includes(token));
  assert.deepEqual(JSON.parse(seen.init.body), { token });
  assert.equal(seen.init.referrerPolicy, 'no-referrer');
  for (const uri of ['javascript:alert(1)', 'https://evil.example/?register;preauth=abcdefghijklmnop1234', 'xmpp:a.b?register;preauth=<script>', 'xmpp:blobi.dev?register;preauth=short']) {
    assert.equal((await redeem({ api: 'https://x', hash, fetchImpl: reply(201, { registration: { uri, expires_at: '2026-12-05T00:00:00Z' } }) })).state, 'redeemFailed', uri);
  }
});

test('redeem maps every server answer, never sends a malformed token and never runs on its own', async () => {
  const hash = `#${token}`;
  const state = async (status, body = {}) => (await redeem({ api: 'https://x', hash, fetchImpl: reply(status, body) })).state;
  assert.equal(await state(410), 'gone');
  assert.equal(await state(404), 'invalid');
  assert.equal(await state(429), 'busy');
  for (const status of [502, 503, 500]) assert.equal(await state(status), 'redeemFailed');
  assert.equal((await redeem({ api: 'https://x', hash, fetchImpl: async () => { throw new TypeError('offline'); } })).state, 'redeemFailed');
  const never = async () => { throw new Error('must not be called'); };
  assert.equal((await redeem({ api: 'https://x', hash: '#short', fetchImpl: never })).state, 'invalid');
  assert.equal((await redeem({ api: null, hash, fetchImpl: never })).state, 'invalid');
  // Opening or reloading the page only checks; redeeming is wired to the button alone.
  const script = await read('../src/scripts/invite.ts');
  assert.equal(script.match(/redeem\(\{/g).length, 1);
  assert.match(script, /redeemBtn\?\.addEventListener\('click'/);
});

test('the Redeem button and the permit panel exist only when the build enables them, in both languages', async () => {
  const component = await read('../src/components/Invite.astro');
  assert.match(component, /PUBLIC_INVITES_REDEEM === 'true'/);
  assert.match(component, /\{redeem && <button[^>]*data-invite-redeem/);
  const en = JSON.parse(await read('../src/i18n/en.json')).invite, es = JSON.parse(await read('../src/i18n/es.json')).invite;
  assert.equal(en.redeem, 'Redeem');
  assert.equal(es.redeem, 'Canjear');
  assert.deepEqual(Object.keys(en), Object.keys(es));
});
