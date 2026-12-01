import { lookup } from '../lib/invites.mjs';

const root = document.querySelector<HTMLElement>('[data-invite]');
if (root) {
  const hash = location.hash;
  // Drop the token from the address bar, history and any later copy of the URL as soon as it is read.
  if (hash) history.replaceState(null, '', location.pathname + location.search);
  const states = root.querySelectorAll<HTMLElement>('[data-state]');
  const retry = root.querySelector<HTMLButtonElement>('[data-invite-retry]');
  const check = async () => {
    if (retry?.getAttribute('aria-disabled') === 'true') return;
    retry?.setAttribute('aria-disabled', 'true');
    states.forEach((p) => { p.hidden = p.dataset.state !== 'checking'; });

    const { state, expiresAt } = await lookup({ api: root.dataset.api, hash, fetchImpl: fetch });
    if (state === 'pending' && expiresAt) {
      const pending = root.querySelector<HTMLElement>('[data-state="pending"]');
      const date = new Intl.DateTimeFormat(root.dataset.lang, { dateStyle: 'long' }).format(new Date(expiresAt));
      if (pending) pending.textContent = (pending.textContent ?? '').replace('{date}', date);
    }
    states.forEach((p) => { p.hidden = p.dataset.state !== state; });

    if (retry) {
      const hideRetry = state !== 'busy' && state !== 'error';
      if (hideRetry && document.activeElement === retry) {
        root.parentElement?.querySelector<HTMLAnchorElement>('a.invite-back')?.focus();
      }
      retry.hidden = hideRetry;
      retry.removeAttribute('aria-disabled');
    }
  };
  retry?.addEventListener('click', () => void check());
  void check();
}
