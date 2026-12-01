import { lookup, redeem } from '../lib/invites.mjs';

const root = document.querySelector<HTMLElement>('[data-invite]');
if (root) {
  const hash = location.hash;
  // Drop the token from the address bar, history and any later copy of the URL as soon as it is read.
  if (hash) history.replaceState(null, '', location.pathname + location.search);
  const states = root.querySelectorAll<HTMLElement>('[data-state]');
  const redeemBtn = root.querySelector<HTMLButtonElement>('[data-invite-redeem]');
  const permit = root.querySelector<HTMLElement>('[data-invite-permit]');
  const show = (state: string, expiresAt?: string) => {
    if (expiresAt) {
      const el = root.querySelector<HTMLElement>(`[data-state="${state}"]`);
      const date = new Intl.DateTimeFormat(root.dataset.lang, { dateStyle: 'long' }).format(new Date(expiresAt));
      if (el) el.textContent = (el.dataset.template ??= el.textContent ?? '').replace('{date}', date);
    }
    states.forEach((p) => { p.hidden = p.dataset.state !== state; });
  };
  // A permit survives a reload of this tab only (never the invitation link): redeeming again would spend another use.
  const showPermit = (uri: string, expiresAt: string) => {
    show('redeemed', expiresAt);
    if (!permit) return;
    permit.querySelector<HTMLAnchorElement>('[data-invite-open]')!.href = uri;
    permit.querySelector<HTMLInputElement>('[data-invite-permit-text]')!.value = uri;
    permit.hidden = false;
    if (redeemBtn) redeemBtn.hidden = true;
  };
  const kept = (() => { try { return JSON.parse(sessionStorage.getItem('blobi-permit') ?? 'null') as { uri: string; expiresAt: string } | null; } catch { return null; } })();
  const retry = root.querySelector<HTMLButtonElement>('[data-invite-retry]');
  const check = async () => {
    if (retry?.getAttribute('aria-disabled') === 'true') return;
    retry?.setAttribute('aria-disabled', 'true');
    states.forEach((p) => { p.hidden = p.dataset.state !== 'checking'; });

    const { state, expiresAt } = await lookup({ api: root.dataset.api, hash, fetchImpl: fetch });
    const canRedeem = state === 'pending' && Boolean(redeemBtn);
    show(canRedeem ? 'pendingRedeem' : state, expiresAt);
    if (redeemBtn) redeemBtn.hidden = !canRedeem;

    if (retry) {
      const hideRetry = state !== 'busy' && state !== 'error';
      if (hideRetry && document.activeElement === retry) {
        root.parentElement?.querySelector<HTMLAnchorElement>('a.invite-back')?.focus();
      }
      retry.hidden = hideRetry;
      retry.removeAttribute('aria-disabled');
    }
  };
  redeemBtn?.addEventListener('click', async () => {
    if (redeemBtn.getAttribute('aria-disabled') === 'true') return;
    redeemBtn.setAttribute('aria-disabled', 'true');
    show('working');
    const r = await redeem({ api: root.dataset.api, hash, fetchImpl: fetch });
    redeemBtn.removeAttribute('aria-disabled');
    if (r.state === 'redeemed') {
      try { sessionStorage.setItem('blobi-permit', JSON.stringify({ uri: r.uri, expiresAt: r.expiresAt })); } catch { /* private mode: the page still shows it once */ }
      showPermit(r.uri, r.expiresAt);
    } else {
      show(r.state);
      redeemBtn.hidden = r.state !== 'redeemFailed' && r.state !== 'busy';
    }
  });
  const copy = root.querySelector<HTMLButtonElement>('[data-invite-copy]');
  copy?.addEventListener('click', () => {
    const text = root.querySelector<HTMLInputElement>('[data-invite-permit-text]')?.value ?? '';
    void navigator.clipboard?.writeText(text).then(() => { const label = copy.textContent; copy.textContent = copy.dataset.copied ?? label; setTimeout(() => { copy.textContent = label; }, 2000); });
  });
  retry?.addEventListener('click', () => void check());
  if (kept && redeemBtn && !hash) showPermit(kept.uri, kept.expiresAt); else void check();
}
