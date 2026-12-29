/**
 * Serves the static site, routes partner referral links (/r/<code>)
 * to the small redirect page that resolves the code in the browser,
 * and tells the download buttons which ZainaApp desktop version is published.
 */
export interface Env { ASSETS: Fetcher }

const ZAINA_FILES = 'https://updates.zainaapp.com/desktop';

/** The desktop release writes latest.json last, so its answer means the installers are there. */
async function zainaDesktop(): Promise<Response> {
  let body: { ready: boolean; version?: string; windows?: string; mac?: string } = { ready: false };
  try {
    const res = await fetch(`${ZAINA_FILES}/latest.json`, { signal: AbortSignal.timeout(4000), cf: { cacheTtlByStatus: { '200-299': 300, '300-599': 60 } } } as RequestInit);
    if (res.ok) {
      const latest = (await res.json()) as { version?: unknown; platforms?: Record<string, unknown> };
      const version = String(latest.version ?? '').replace(/^v/, '');
      const has = (name: string) => Object.keys(latest.platforms ?? {}).some((p) => p.startsWith(name));
      if (/^\d+\.\d+\.\d+$/.test(version) && has('windows')) {
        body = { ready: true, version, windows: `${ZAINA_FILES}/ZainaApp-Windows.exe`, ...(has('darwin') && { mac: `${ZAINA_FILES}/ZainaApp-Mac.dmg` }) };
      }
    }
  } catch {
    // Not published yet or not reachable: the page keeps its "coming soon" text.
  }
  return Response.json(body, { headers: { 'Cache-Control': 'public, max-age=60', 'X-Content-Type-Options': 'nosniff' } });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === '/downloads/zainaapp.json') return zainaDesktop();
    if (url.pathname === '/r' || url.pathname.startsWith('/r/')) {
      return env.ASSETS.fetch(new Request(new URL('/r/', url), request));
    }
    return env.ASSETS.fetch(request);
  },
};
