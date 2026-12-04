#!/usr/bin/env node
/**
 * Read-only production acceptance check for marotodiego-portfolio PR #21.
 * Node >= 22; no dependencies, credentials, subprocesses or automatic repairs.
 * Sources: scripts/check-export.mjs, scripts/release.sh,
 * seo/improvements/05-apex-redirect-path.md, terraform/portfolio-routes.js.tftpl.
 * Run: node check-publication.mjs --report-dir ./reports
 * Exit 0 = pass (warnings allowed), 1 = failed checks, 2 = incomplete/tool error.
 * --strict-warnings promotes warnings to exit 1. See --help.
 */
import { mkdirSync, writeFileSync, renameSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { randomUUID } from 'node:crypto';
import { performance } from 'node:perf_hooks';
import { parseArgs } from 'node:util';

const APEX = 'https://marotodiego.com';
const WWW = 'https://www.marotodiego.com';
const CASE = '/work/github-migration';
const PAGES = ['/', CASE];
const PNG = Buffer.from('89504e470d0a1a0a', 'hex');
const HELP = `Usage: node check-publication.mjs [options]
  --report-dir PATH     Report directory (default: ./reports)
  --timeout-ms N        Per-request timeout, including body (default: 8000; 100-30000)
  --deadline-ms N       Total network run budget (default: 90000; 100-180000)
  --max-requests N      Maximum HTTP requests (default: 40; 1-60)
  --strict-warnings     Warnings also produce exit 1
  --help                Show this help
Only GET and HEAD; only marotodiego.com and www.marotodiego.com.
No redirect is automatically followed; no retries. Max 4 MiB/response, 32 MiB/run.
Exit: 0 pass, 1 regression, 2 incomplete/configuration/report error.`;

function settings(argv) {
  const { values: v } = parseArgs({ args: argv, options: {
    'report-dir': { type: 'string', default: './reports' },
    'timeout-ms': { type: 'string', default: '8000' },
    'deadline-ms': { type: 'string', default: '90000' },
    'max-requests': { type: 'string', default: '40' },
    'strict-warnings': { type: 'boolean', default: false }, help: { type: 'boolean' },
  }, strict: true });
  const integer = (key, min, max) => {
    const n = Number(v[key]);
    if (!/^\d+$/.test(v[key]) || !Number.isSafeInteger(n) || n < min || n > max) throw Error(`Invalid --${key}: expected ${min}..${max}`);
    return n;
  };
  return { help: v.help, dir: resolve(v['report-dir']), timeout: integer('timeout-ms', 100, 30000),
    deadline: integer('deadline-ms', 100, 180000), maxRequests: integer('max-requests', 1, 60), strict: v['strict-warnings'] };
}

class BudgetError extends Error {}
const clean = s => String(s ?? 'missing').replace(/[\x00-\x1f\x7f]/g, ' ').slice(0, 900);
const md = s => clean(s).replace(/[\\`*_{}\[\]<>|]/g, '\\$&');
const decode = s => s.replace(/&(?:amp|quot|apos|lt|gt|#\d+|#x[0-9a-f]+);/gi, x => {
  const k = x.slice(1, -1).toLowerCase();
  if (k.startsWith('#')) { const n = k[1] === 'x' ? parseInt(k.slice(2), 16) : Number(k.slice(1)); return n <= 0x10ffff ? String.fromCodePoint(n) : x; }
  return ({ amp: '&', quot: '"', apos: "'", lt: '<', gt: '>' })[k] ?? x;
});
// A small parser for Next's static metadata; not a general-purpose HTML parser.
function tags(html, name) {
  const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head\s*>/i)?.[1] ?? '';
  const safe = head.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style|title)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, '');
  return [...safe.matchAll(new RegExp(`<${name}\\b((?:"[^"]*"|'[^']*'|[^'">])*)>`, 'gi'))].map(m => {
    const result = Object.create(null);
    for (const a of m[1].matchAll(/([^\s=/'"<>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) {
      result[a[1].toLowerCase()] = decode(a[2] ?? a[3] ?? a[4] ?? '');
    }
    return result;
  });
}
function meta(html, key) { return tags(html, 'meta').filter(a => (a.property ?? a.name ?? '').toLowerCase() === key).map(a => a.content ?? ''); }
function queryMap(url) {
  const map = new Map();
  for (const [k, v] of url.searchParams) { if (!map.has(k)) map.set(k, []); map.get(k).push(v); }
  return JSON.stringify([...map].sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0));
}
function sameDestination(actual, expected) {
  return actual.origin === expected.origin && actual.pathname === expected.pathname && !actual.hash && !actual.username && !actual.password && queryMap(actual) === queryMap(expected);
}
function approved(url) {
  const u = new URL(url);
  if (![APEX, WWW, APEX.replace('https:', 'http:'), WWW.replace('https:', 'http:')].includes(u.origin) || u.username || u.password || u.hash) throw Error(`Out-of-scope URL: ${u.origin}`);
  return u;
}
const cacheTokens = h => (h ?? '').toLowerCase().split(',').map(s => s.trim());
const stableCache = h => ['max-age=0', 'no-cache', 'no-store', 'must-revalidate'].every(s => cacheTokens(h).includes(s));
const immutableCache = h => ['max-age=31536000', 'immutable'].every(s => cacheTokens(h).includes(s));
const noindex = s => /\b(?:noindex|none)\b/i.test(s ?? '');

async function run(cfg) {
  mkdirSync(cfg.dir, { recursive: true });
  const stamp = new Date().toISOString();
  const report = join(cfg.dir, `publication-${stamp.replace(/[:.]/g, '-')}-${randomUUID().slice(0,8)}.md`);
  const start = performance.now();
  const checks = [], requests = [];
  let bytes = 0, incomplete = '', finished = false;
  const maxBody = 4 * 1024 * 1024, maxBytes = 32 * 1024 * 1024;
  const controller = new AbortController();
  const elapsed = () => Math.round(performance.now() - start);
  const record = (state, name, detail) => { checks.push({ state, name, detail: clean(detail) }); };
  const assert = (ok, name, detail, severity = 'FAIL') => record(ok ? 'PASS' : severity, name, detail);
  const warn = (ok, name, detail) => assert(ok, name, detail, 'WARN');
  function budget() {
    if (controller.signal.aborted || elapsed() >= cfg.deadline) throw new BudgetError('Total time budget exhausted');
    if (requests.length >= cfg.maxRequests) throw new BudgetError('Request budget exhausted');
  }
  // Synchronous report write also preserves completed checks on deadline/signals.
  function finish(reason = '') {
    if (finished) return;
    finished = true;
    clearTimeout(watchdog);
    controller.abort();
    incomplete ||= reason;
    const counts = Object.fromEntries(['PASS','FAIL','WARN','SKIP'].map(k => [k, checks.filter(c => c.state === k).length]));
    const code = incomplete ? 2 : counts.FAIL || (cfg.strict && counts.WARN) ? 1 : 0;
    const lines = ['# Portfolio publication check', '', `- Started (UTC): ${stamp}`, `- Target: ${WWW}`,
      `- Result: **${code === 2 ? 'INCOMPLETE' : code === 1 ? 'FAIL' : 'PASS'}** (exit ${code})`,
      `- PASS: ${counts.PASS} | FAIL: ${counts.FAIL} | WARN: ${counts.WARN} | SKIP: ${counts.SKIP}`,
      `- Duration: ${elapsed()} ms | Requests: ${requests.length}/${cfg.maxRequests} | Body bytes: ${bytes}/${maxBytes}`,
      `- Limits: ${cfg.timeout} ms/request; ${cfg.deadline} ms/run; 4 MiB/response; no retries; sequential`,
      `- Strict warnings: ${cfg.strict}`, `- Incomplete reason: ${md(incomplete || 'none')}`, '',
      '## Checks', '', '| Result | Check | Evidence |', '| --- | --- | --- |',
      ...checks.map(c => `| ${c.state} | ${md(c.name)} | ${md(c.detail)} |`), '', '## HTTP evidence', '',
      '| Method | URL | Status | ms | Content-Type | Cache-Control | Location | CloudFront / other |',
      '| --- | --- | --- | ---: | --- | --- | --- | --- |',
      ...requests.map(r => `| ${r.method} | ${md(r.url)} | ${md(r.error || r.status)} | ${r.ms ?? '?'} | ${md(r.type)} | ${md(r.cache)} | ${md(r.location)} | ${md(r.extra)} |`), '',
      '## Interpretation', '', 'A single external observation, not an SLA, DNS propagation proof, browser test, or Search Console validation.',
      'Only selected headers are logged; no cookies, credentials or response bodies. No external redirect is followed.',
      'Warnings: optional security/CDN headers, latency, or other non-contractual checks. SKIP means a prerequisite failed.',
      'Cache contract: scripts/release.sh. Redirect contract: PR #21 / seo/improvements/05-apex-redirect-path.md.', ''];
    try {
      writeFileSync(`${report}.tmp`, lines.join('\n'), { flag: 'wx', mode: 0o600 });
      renameSync(`${report}.tmp`, report);
      console.log(`REPORT=${report}\nRESULT=${code === 2 ? 'INCOMPLETE' : code === 1 ? 'FAIL' : 'PASS'} PASS=${counts.PASS} FAIL=${counts.FAIL} WARN=${counts.WARN} SKIP=${counts.SKIP} EXIT=${code}`);
    } catch (e) { console.error(`Report write failed: ${clean(e.message)}`); process.exit(2); }
    process.exit(code);
  }
  const watchdog = setTimeout(() => finish('Total time budget exhausted (watchdog)'), cfg.deadline);
  process.once('SIGINT', () => finish('Interrupted by SIGINT'));
  process.once('SIGTERM', () => finish('Interrupted by SIGTERM'));

  async function request(url, method = 'GET') {
    budget();
    const u = approved(url);
    const row = { method, url: u.href };
    requests.push(row);
    const t = performance.now();
    const timer = AbortSignal.timeout(Math.max(1, Math.min(cfg.timeout, cfg.deadline - elapsed())));
    let reader;
    try {
      const res = await fetch(u, { method, redirect: 'manual', signal: AbortSignal.any([controller.signal, timer]),
        headers: { 'User-Agent': 'PortfolioPublicationCheck/1.0', Accept: '*/*' }, credentials: 'omit' });
      const h = res.headers;
      Object.assign(row, { status: res.status, type: h.get('content-type'), cache: h.get('cache-control'), location: h.get('location'),
        extra: ['server','via','x-cache','age','x-amz-cf-pop','strict-transport-security','x-content-type-options','content-security-policy','x-frame-options','referrer-policy','x-robots-tag','content-encoding'].map(k => `${k}=${h.get(k) ?? '-'}`).join('; ') });
      const chunks = []; let size = 0;
      if (res.body && method !== 'HEAD') {
        if (res.status >= 300 && res.status < 400) { await res.body.cancel(); }
        else {
          reader = res.body.getReader();
          for (;;) {
            const { done, value } = await reader.read();
            if (done) break;
            size += value.byteLength; bytes += value.byteLength;
            if (bytes > maxBytes) throw new BudgetError('Aggregate response byte budget exhausted');
            if (size > maxBody) throw Error('Response exceeds 4 MiB limit');
            chunks.push(Buffer.from(value));
          }
        }
      }
      row.ms = Math.round(performance.now() - t);
      return { status: res.status, h, body: Buffer.concat(chunks), ms: row.ms };
    } catch (e) {
      if (reader) void reader.cancel().catch(() => {});
      row.ms = Math.round(performance.now() - t);
      row.error = clean(`${e.message}${e.cause?.code ? ` (${e.cause.code})` : ''}`);
      if (e instanceof BudgetError) throw e;
      if (elapsed() >= cfg.deadline) throw new BudgetError('Total time budget exhausted');
      return { error: row.error };
    }
  }
  async function redirect(label, from, to, method = 'GET') {
    const r = await request(from, method);
    let ok = false, actual = r.h?.get('location');
    try { ok = r.status === 301 && !!actual && sameDestination(new URL(actual, from), new URL(to)); } catch {}
    assert(ok, `${label} (${method})`, r.error ?? `${r.status} Location=${actual ?? '-'}; expected 301 ${to}`);
  }
  async function direct(label, url, type, cache = 'stable', method = 'GET') {
    const r = await request(url, method);
    assert(r.status === 200, `${label}: availability (${method})`, r.error ?? `HTTP ${r.status}; ${r.ms} ms; expected 200, no redirect`);
    if (r.status !== 200 || r.error) { record('SKIP', `${label}: dependent checks`, 'Unavailable or incomplete response'); return null; }
    const ct = (r.h.get('content-type') ?? '').split(';')[0].trim().toLowerCase();
    assert(type.includes(ct), `${label}: Content-Type`, `${ct || '-'}; expected ${type.join(' or ')}`);
    const cc = r.h.get('cache-control');
    assert(cache === 'stable' ? stableCache(cc) : immutableCache(cc), `${label}: Cache-Control`, cc ?? 'missing');
    warn(r.ms <= 3000, `${label}: latency`, `${r.ms} ms (warning threshold 3000 ms; not an SLA)`);
    return r;
  }
  const imageURLs = new Set();
  let asset = null;
  function pageMetadata(label, r, path, collect = true) {
    const html = r.body.toString('utf8');
    const expected = WWW + path;
    const canonical = tags(html, 'link').filter(a => (a.rel ?? '').toLowerCase().split(/\s+/).includes('canonical')).map(a => a.href ?? '');
    assert(canonical.length === 1 && canonical[0] === expected, `${label}: canonical`, `${canonical.join(', ') || '-'}; expected ${expected}`);
    const og = meta(html, 'og:url');
    assert(og.length === 1 && og[0] === expected, `${label}: og:url`, `${og.join(', ') || '-'}; expected ${expected}`);
    assert(![...meta(html, 'robots'), ...meta(html, 'googlebot'), r.h.get('x-robots-tag')].some(noindex), `${label}: indexability`, 'No noindex/none in robots or X-Robots-Tag');
    assert(meta(html, 'og:title').some(Boolean) && meta(html, 'og:description').some(Boolean), `${label}: OG title/description`, 'Nonempty Open Graph metadata expected');
    assert(meta(html, 'twitter:card').includes('summary_large_image'), `${label}: Twitter card`, meta(html, 'twitter:card').join(', ') || '-');
    const expectedImage = path === '/' ? '/opengraph-image' : `${path}/opengraph-image`;
    const images = meta(html, 'og:image');
    function validImage(s) { try { const u = approved(s); return u.origin === WWW && u.pathname === expectedImage; } catch { return false; } }
    assert(images.length > 0 && images.every(validImage), `${label}: og:image URL`, `${images.join(', ') || '-'}; expected ${WWW + expectedImage} (query allowed)`);
    const twitter = meta(html, 'twitter:image');
    warn(twitter.length > 0, `${label}: twitter:image explicit`, twitter.join(', ') || 'missing; platform may use OG fallback');
    if (twitter.length) assert(twitter.every(validImage), `${label}: twitter:image URL`, twitter.join(', '));
    if (collect) {
      for (const u of [...images, ...twitter].filter(validImage).slice(0, 4)) imageURLs.add(u);
      if (!asset) {
        const candidates = [...tags(html,'link').map(a=>a.href), ...tags(html,'script').map(a=>a.src)];
        // scripts are removed by the metadata parser; stylesheet/preload links suffice.
        for (const s of candidates) { try { const u = new URL(s, expected); if (u.origin === WWW && u.pathname.startsWith('/_next/static/') && !u.hash && !u.username && !u.password) { asset = u.href; break; } } catch {} }
      }
    }
  }
  try {
    const q = '?utm_source=linkedin&utm_medium=post';
    const repeated = '?utm_source=linkedin&utm_source=devto&utm_campaign=cloud%20%26%20devops&utm_content=a%2Bb%3D%25&utm_term=&ref=check';
    for (const [label, from, to] of [
      ['Apex root', APEX+'/', WWW+'/'], ['Apex case + UTMs', APEX+CASE+q, WWW+CASE+q],
      ['Apex sitemap', APEX+'/sitemap.xml', WWW+'/sitemap.xml'], ['Apex case slash', APEX+CASE+'/'+q, WWW+CASE+q],
      ['Apex case .html + encoded/repeated query', APEX+CASE+'.html'+repeated, WWW+CASE+repeated],
      ['WWW case slash', WWW+CASE+'/', WWW+CASE], ['WWW case slash + UTMs', WWW+CASE+'/'+q, WWW+CASE+q],
      ['WWW case .html + encoded/repeated query', WWW+CASE+'.html'+repeated, WWW+CASE+repeated],
      ['HTTP apex case', APEX.replace('https:', 'http:')+CASE+q, WWW+CASE+q],
      ['HTTP www case', WWW.replace('https:', 'http:')+CASE+q, WWW+CASE+q],
    ]) await redirect(label, from, to);
    // The documented curl -I checks, independently of GET behavior.
    await redirect('Documented apex case + UTMs', APEX+CASE+q, WWW+CASE+q, 'HEAD');
    await redirect('Documented WWW case slash', WWW+CASE+'/', WWW+CASE, 'HEAD');
    await redirect('Documented apex sitemap', APEX+'/sitemap.xml', WWW+'/sitemap.xml', 'HEAD');
    await direct('Documented WWW case + UTM', WWW+CASE+'?utm_source=linkedin', ['text/html'], 'stable', 'HEAD');

    for (const path of PAGES) {
      const label = path === '/' ? 'Home' : 'Migration case';
      const r = await direct(label, WWW+path, ['text/html']);
      if (r) {
        pageMetadata(label, r, path);
        if (path === '/') {
          const html = r.body.toString('utf8');
          assert(/href\s*=\s*["'](?:https:\/\/www\.marotodiego\.com)?\/work\/github-migration["']/i.test(html), 'Home links to migration case', 'Expected clean case URL in HTML');
          for (const [header, expected] of [['strict-transport-security', /max-age\s*=\s*[1-9]\d*/i], ['x-content-type-options', /^nosniff$/i], ['referrer-policy', /\S/], ['content-security-policy', /\S/]]) warn(expected.test(r.h.get(header) ?? ''), `Home: ${header}`, r.h.get(header) ?? 'missing (not required by PR #21)');
          warn(!!r.h.get('x-cache') || /cloudfront/i.test(r.h.get('via') ?? ''), 'Home: CloudFront evidence', `x-cache=${r.h.get('x-cache') ?? '-'}; via=${r.h.get('via') ?? '-'}`);
        }
      }
      const campaign = await direct(`${label} + campaign query`, WWW+path+q, ['text/html']);
      if (campaign) pageMetadata(`${label} + campaign query`, campaign, path, false);
    }
    const encoded = await direct('Case + repeated/encoded query', WWW+CASE+repeated, ['text/html']);
    if (encoded) pageMetadata('Case + repeated/encoded query', encoded, CASE, false);
    const sitemap = await direct('Sitemap', WWW+'/sitemap.xml', ['application/xml','text/xml']);
    if (sitemap) {
      const xml = sitemap.body.toString('utf8');
      const locs = [...xml.matchAll(/<loc\b[^>]*>\s*([^<]+?)\s*<\/loc\s*>/gi)].map(m=>decode(m[1].trim()));
      assert(/<urlset\b/i.test(xml) && /<\/urlset\s*>/i.test(xml) && locs.length > 0, 'Sitemap structure', `${locs.length} loc elements in urlset`);
      for (const p of PAGES) assert(locs.filter(s=>s===WWW+p).length===1, `Sitemap includes ${p}`, `Expected exactly one ${WWW+p}`);
      assert(new Set(locs).size===locs.length && locs.every(s=>{try {const u=new URL(s);return u.origin===WWW && !u.search && !u.hash && !u.username && !u.password && !/\.html$/.test(u.pathname) && (u.pathname==='/' || !u.pathname.endsWith('/'));}catch{return false;}}), 'Sitemap canonical URLs', 'Unique HTTPS www URLs, no queries, fragments or HTML suffixes');
      // Fixed-scope monitor, not an unbounded crawler; flag unexpected entries for review.
      warn(locs.every(s=>PAGES.some(p=>s===WWW+p)), 'Sitemap scope', `Expected two pages; got ${locs.length}; extra entries are not crawled`);
    }
    const robots = await direct('Robots', WWW+'/robots.txt', ['text/plain']);
    if (robots) {
      const body = robots.body.toString('utf8').replace(/#[^\n]*/g,'');
      assert(/^\s*Sitemap:\s*https:\/\/www\.marotodiego\.com\/sitemap\.xml\s*$/im.test(body), 'Robots sitemap reference', WWW+'/sitemap.xml');
      assert(/^\s*User-agent:\s*\*\s*$/im.test(body) && /^\s*Allow:\s*\/\s*$/im.test(body) && !/^\s*Disallow:\s*\S/im.test(body), 'Robots crawler access', 'Expected wildcard Allow: / and no nonempty Disallow (current repository contract)');
    }
    // Always check both known stable PNG paths, even if metadata is absent.
    imageURLs.add(WWW+'/opengraph-image'); imageURLs.add(WWW+CASE+'/opengraph-image');
    for (const url of imageURLs) {
      const r = await direct(`Social image ${new URL(url).pathname}${new URL(url).search}`, url, ['image/png']);
      if (!r) continue;
      const b = r.body;
      const valid = b.length >= 33 && b.subarray(0,8).equals(PNG) && b.readUInt32BE(8)===13 && b.toString('ascii',12,16)==='IHDR';
      assert(valid, `PNG signature / IHDR ${url}`, `${b.length} bytes`);
      if (valid) assert(b.readUInt32BE(16)===1200 && b.readUInt32BE(20)===630, `Social dimensions ${url}`, `${b.readUInt32BE(16)} × ${b.readUInt32BE(20)}; expected 1200 × 630`);
    }
    if (asset) await direct('Sample Next static asset', asset, ['text/css','application/javascript','text/javascript','application/x-javascript','font/woff2','font/woff','application/font-woff','image/png','image/webp','image/svg+xml','application/octet-stream'], 'immutable');
    else record('WARN','Sample Next static asset','No eligible preload/stylesheet found; immutable cache not verified');
    const missing = await request(WWW+'/work/publication-check-nonexistent-8c37f1');
    assert([403,404].includes(missing.status), 'Missing route must not be a soft 200', missing.error ?? `HTTP ${missing.status}; S3 private origin may return 403`);
    if (missing.status===403) record('WARN','Missing route status','403 accepted for private S3 origin; explicit 404 would be preferable');
  } catch (e) {
    incomplete = clean(e.message);
    record('SKIP', 'Remaining checks', incomplete);
  }
  finish();
}

try {
  const cfg = settings(process.argv.slice(2));
  if (cfg.help) console.log(HELP);
  else await run(cfg);
} catch (e) { console.error(`check-publication: ${clean(e.message)}\n${HELP}`); process.exitCode = 2; }
