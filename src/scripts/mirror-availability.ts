const mirror = document.querySelector<HTMLAnchorElement>('.mirror-download[data-mirror-status]');
if (mirror) {
  let active: AbortController | undefined;
  async function refreshMirror() {
    if (!mirror) return;
    mirror.hidden = true;
    active?.abort();
    const controller = new AbortController();
    active = controller;
    const timeout = window.setTimeout(() => controller.abort(), 2000);
    try {
      const response = await fetch(mirror.dataset.mirrorStatus!, {
        mode: 'cors', credentials: 'omit', cache: 'no-store', signal: controller.signal,
      });
      if (!response.ok || response.headers.get('content-type')?.split(';')[0] !== 'application/json') return;
      const body: unknown = await response.json();
      if (active === controller && body !== null && typeof body === 'object' && 'allowed' in body && body.allowed === true) {
        mirror.hidden = false;
      }
    } catch {
      // If the mirror is unreachable, leave GitHub as the sole download option.
    } finally {
      window.clearTimeout(timeout);
    }
  }
  void refreshMirror();
  window.addEventListener('pageshow', (event) => { if (event.persisted) void refreshMirror(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) void refreshMirror(); });
  window.setInterval(() => { if (!document.hidden) void refreshMirror(); }, 30_000);
}
