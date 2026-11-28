const mirror = document.querySelector<HTMLAnchorElement>('.mirror-download[data-mirror-status]');
if (mirror) {
  async function checkMirrorOnce() {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 2000);
    try {
      const response = await fetch(mirror.dataset.mirrorStatus!, {
        mode: 'cors', credentials: 'omit', cache: 'no-store', signal: controller.signal,
      });
      if (!response.ok || response.headers.get('content-type')?.split(';')[0] !== 'application/json') return;
      const body: unknown = await response.json();
      if (body !== null && typeof body === 'object' && 'allowed' in body && body.allowed === true) {
        mirror.hidden = false;
      }
    } catch {
      // If the mirror is unreachable, leave GitHub as the sole download option.
    } finally {
      window.clearTimeout(timeout);
    }
  }
  void checkMirrorOnce();
}
