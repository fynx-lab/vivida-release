import { readFileSync, existsSync } from 'node:fs';

const root = new URL('../dist/', import.meta.url);
const locales = ['en', 'zh-CN', 'zh-TW', 'ja', 'ko', 'fr', 'de', 'es'];
const pages = ['home', 'guide', 'privacy', 'changelog'];
const origin = 'https://vivida.fynxlab.com/';
const release = 'https://github.com/fynx-lab/vivida-release/releases/download/v0.0.9/vivida-0.0.9-windows-x64-setup.exe';
const gitee = 'https://gitee.com/z4none/vivida-release/releases/download/v0.0.9/vivida-0.0.9-windows-x64-setup.exe';
const route = (locale, page) => `${locale === 'en' ? '' : `${locale}/`}${page === 'home' ? '' : `${page}/`}`;
const expected = (locale, page) => origin + route(locale, page);
const local = (locale, page) => '/' + route(locale, page);
const out = (file) => new URL(file, root);
const assert = (condition, detail) => { if (!condition) throw new Error(detail); };
const escapeHtml = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

// Every locale has its own changelog content and must list the same versions.
const changelogOrders = new Set();
for (const locale of locales) {
  const content = JSON.parse(readFileSync(new URL(`../src/content/changelog/${locale}.json`, import.meta.url), 'utf8'));
  for (const key of ['title', 'description', 'eyebrow', 'intro', 'latest', 'added', 'fixed'])
    assert(typeof content[key] === 'string' && content[key].trim(), `changelog ${locale}: ${key}`);
  assert(Array.isArray(content.versions) && content.versions.length > 0, `changelog ${locale}: versions`);
  for (const entry of content.versions) {
    assert(/^\d+\.\d+\.\d+$/.test(entry.version), `changelog ${locale}: version format`);
    assert(/^\d{4}-\d{2}-\d{2}$/.test(entry.date), `changelog ${locale}: date ${entry.version}`);
    assert(Array.isArray(entry.added) && entry.added.length > 0 && entry.added.every((x) => typeof x === 'string' && x.trim()), `changelog ${locale}: added ${entry.version}`);
    assert(Array.isArray(entry.fixed) && entry.fixed.every((x) => typeof x === 'string' && x.trim()), `changelog ${locale}: fixed ${entry.version}`);
  }
  changelogOrders.add(content.versions.map((entry) => entry.version).join(','));
}
assert(changelogOrders.size === 1, 'changelog: all locales must list the same versions');

// Every locale has a translated guide with the same section ids, images and shortcut groups.
const guideShapes = new Set();
for (const locale of locales) {
  const guide = JSON.parse(readFileSync(new URL(`../src/content/guide/${locale}.json`, import.meta.url), 'utf8'));
  for (const key of ['title', 'description', 'eyebrow', 'intro', 'contents', 'shortcuts_title', 'shortcuts_intro', 'keys', 'action'])
    assert(typeof guide[key] === 'string' && guide[key].trim(), `guide ${locale}: ${key}`);
  assert(Array.isArray(guide.sections) && guide.sections.length >= 8, `guide ${locale}: sections`);
  for (const section of guide.sections) {
    assert(typeof section.id === 'string' && section.id, `guide ${locale}: section id`);
    assert(typeof section.title === 'string' && section.title, `guide ${locale}: section title`);
    assert(Array.isArray(section.body) && section.body.length > 0 && section.body.every((x) => typeof x === 'string' && x.trim()), `guide ${locale}: body ${section.id}`);
    if (section.image) {
      assert(section.image.startsWith('/'), `guide ${locale}: image path ${section.id}`);
      assert(typeof section.image_alt === 'string' && section.image_alt.trim(), `guide ${locale}: image alt ${section.id}`);
      assert(typeof section.caption === 'string' && section.caption.trim(), `guide ${locale}: caption ${section.id}`);
      assert(existsSync(out(section.image.slice(1))), `guide ${locale}: missing image ${section.image}`);
    }
  }
  assert(Array.isArray(guide.groups) && guide.groups.length === 3, `guide ${locale}: shortcut groups`);
  for (const group of guide.groups) {
    assert(typeof group.title === 'string' && group.title.trim(), `guide ${locale}: group title`);
    assert(Array.isArray(group.items) && group.items.length > 0, `guide ${locale}: group items`);
    for (const item of group.items) assert(Array.isArray(item) && item.length === 2 && item.every((x) => typeof x === 'string' && x.trim()), `guide ${locale}: shortcut row`);
  }
  guideShapes.add(JSON.stringify({ sections: guide.sections.map((s) => [s.id, s.image ?? '']), groups: guide.groups.map((g) => g.items.length) }));
}
assert(guideShapes.size === 1, 'guide: all locales must use the same section ids, images and shortcut row counts');

for (const locale of locales) for (const page of pages) {
  const id = `${locale}/${page}`;
  const html = readFileSync(out(`${route(locale, page)}index.html`), 'utf8');
  assert(html.includes(`<html lang="${locale}"`), `${id}: lang attribute`);
  assert(html.includes(`rel="canonical" href="${expected(locale, page)}"`), `${id}: canonical`);
  assert(html.includes(`property="og:url" content="${expected(locale, page)}"`), `${id}: OG URL`);
  assert(html.includes('href="/favicon.ico"'), `${id}: favicon path`);
  assert(!/(?:href|src)="\/vivida-release\//.test(html), `${id}: stale project base in asset or navigation link`);
  assert(/<title>[^<]+<\/title>/.test(html), `${id}: title`);
  assert(/<meta name="description" content="[^\"]+"/.test(html), `${id}: description`);
  for (const other of locales) {
    assert(html.includes(`hreflang="${other}" href="${expected(other, page)}"`), `${id}: alternate ${other}`);
    assert(html.includes(`href="${local(other, page)}"`), `${id}: language link ${other}`);
  }
  assert(html.includes(`hreflang="x-default" href="${expected('en', page)}"`), `${id}: default alternate`);
  assert(html.includes(`href="${local(locale, 'guide')}"`), `${id}: guide link`);
  assert(html.includes(`href="${local(locale, 'privacy')}"`), `${id}: policy link`);
  const feedback = JSON.parse(readFileSync(new URL(`../src/i18n/${locale}.json`, import.meta.url), 'utf8')).footer_issues;
  assert(html.includes(`class="nav-link feedback-link" href="https://github.com/fynx-lab/vivida-release/issues">${feedback}</a>`), `${id}: localized feedback link in top navigation`);
  const docs = JSON.parse(readFileSync(new URL(`../src/i18n/docs/${locale}.json`, import.meta.url), 'utf8'));
  assert(html.includes(`class="nav-link changelog-link" href="${local(locale, 'changelog')}"`), `${id}: changelog top navigation link`);
  assert(html.includes(`<a href="${local(locale, 'changelog')}">${docs.nav_changelog}</a>`), `${id}: changelog footer link`);
  assert(html.includes('https://github.com/fynx-lab/vivida-release/issues'), `${id}: issue link`);
  assert(html.includes('https://github.com/fynx-lab/vivida-release/releases/latest'), `${id}: release link`);
  if (page === 'home') {
    assert(html.includes(`href="${release}"`), `${id}: installer link`);
    assert(html.split(`href="${release}"`).length === 2, `${id}: must have one download CTA`);
    const text = JSON.parse(readFileSync(new URL(`../src/i18n/${locale}.json`, import.meta.url), 'utf8'));
    if (gitee) {
      const giteeLink = `class="gitee-download" href="${gitee}">${text.download_gitee}</a>`;
      assert(html.includes(giteeLink) === (locale === 'zh-CN'), `${id}: Gitee download is Simplified Chinese only`);
    } else {
      assert(!html.includes('class="gitee-download"'), `${id}: Gitee download hidden until its mirror is published`);
    }
    assert(!html.includes('class="mirror-download"') && !html.includes('data-mirror-status='), `${id}: no public mirror download link`);
    assert(html.includes('src="/hero.png"'), `${id}: first screenshot path`);
    assert(html.includes('/hero-2.png'), `${id}: second screenshot path`);
    assert(html.includes('src="/huge.png"') && html.includes('src="/animate.png"'), `${id}: 0.0.6 viewer screenshots`);
    assert(html.includes(text.viewer_stories_title) && html.includes(text.viewer_large_alt) &&
      html.includes(text.viewer_animate_alt), `${id}: localized viewer section`);
    assert(html.includes('src="/map.png"'), `${id}: map screenshot`);
    assert(html.includes('data-screenshots') && html.includes('<dialog'), `${id}: slideshow and lightbox`);
    assert(/<dialog[^>]*><button class="lightbox-close"/.test(html), `${id}: close button must not be inside image layout`);
    if (locale === 'zh-CN') assert(html.includes('目录秒开，图像即刻就位。'), 'zh-CN/home: approved hero copy');
    assert(/<img data-lightbox-image[^>]*draggable="false"/.test(html), `${id}: enlarged image must not be draggable`);
    assert(/<button class="screenshot-trigger"[^>]* disabled/.test(html), `${id}: no-script screenshot fallback`);
    assert(/<div class="screen-pagination" hidden/.test(html), `${id}: no-script controls hidden`);
    assert(!html.includes('href="/hero.png"'), `${id}: screenshot must not open a new page`);
    for (const key of ['screen_alt_2', 'screen_previous', 'screen_next', 'screen_close'])
      assert(html.includes(text[key]), `${id}: localized ${key}`);
    assert(html.includes('id="features"') && html.includes('HEIC / HEIF'), `${id}: homepage sections`);
  } else {
    assert(!html.includes(release), `${id}: no extra installer CTA`);
    if (page === 'privacy') assert(!html.includes('src="/hero.png"') && !html.includes('/hero-2.png'), `${id}: no homepage slideshow`);
    assert(html.includes(`pageKind = "${page}"`), `${id}: root-only redirect must be disabled`);
    if (page === 'guide') {
      const guide = JSON.parse(readFileSync(new URL(`../src/content/guide/${locale}.json`, import.meta.url), 'utf8'));
      assert(html.includes(`<h1>${escapeHtml(guide.title)}</h1>`), `${id}: localized guide title`);
      assert(html.includes('class="guide-toc"'), `${id}: guide contents`);
      assert(html.includes('id="shortcuts"'), `${id}: guide shortcuts`);
      for (const section of guide.sections) {
        assert(html.includes(`id="${section.id}"`), `${id}: guide section ${section.id}`);
        if (section.image) assert(html.includes(`src="${section.image}"`), `${id}: guide image ${section.image}`);
      }
      assert(html.includes('Ctrl + C') && html.includes('Shift + R'), `${id}: shortcuts`);
    } else if (page === 'privacy') {
      for (const section of ['privacy', 'local', 'updates', 'website', 'terms', 'changes']) assert(html.includes(`id="${section}"`), `${id}: policy ${section}`);
      assert(html.includes('vivida.fynxlab.com') && html.includes('state.txt') && !html.includes('api.github.com'), `${id}: privacy facts`);
    } else if (page === 'changelog') {
      const content = JSON.parse(readFileSync(new URL(`../src/content/changelog/${locale}.json`, import.meta.url), 'utf8'));
      assert(html.includes('class="changelog-list"'), `${id}: changelog list`);
      assert(html.includes(`<h1>${escapeHtml(content.title)}</h1>`), `${id}: localized changelog title`);
      assert(html.includes(`<span class="release-badge">${content.latest}</span>`), `${id}: latest version badge`);
      assert(html.includes(`>${content.added}</h3>`), `${id}: changelog added heading`);
      if (content.versions.some((entry) => entry.fixed.length > 0))
        assert(html.includes(`>${content.fixed}</h3>`), `${id}: changelog fixed heading`);
      for (const entry of content.versions) assert(html.includes(`id="v${entry.version}"`), `${id}: release ${entry.version}`);
    }
  }
  for (const match of html.matchAll(/(?:src|href)="(\/(?:_astro\/[^"?#]+|hero(?:-2)?\.png|huge\.png|animate\.png|map\.png|icon\.png|favicon\.ico|guide\/[a-z0-9-]+\.(?:png|webp)))"/g)) {
    const file = match[1].slice(1);
    assert(existsSync(out(file)), `${id}: missing asset ${file}`);
  }
}
for (const file of ['CNAME', 'hero.png', 'hero-2.png', 'huge.png', 'animate.png', 'map.png', 'icon.png', 'favicon.ico', 'sitemap-index.xml', 'sitemap-0.xml', 'update.json']) assert(existsSync(out(file)), `missing ${file}`);
const manifest = JSON.parse(readFileSync(out('update.json'), 'utf8'));
assert(/^v\d+\.\d+\.\d+$/.test(manifest.tag_name), 'update manifest: stable version tag');
assert(typeof manifest.body === 'string', 'update manifest: release notes');
assert(manifest.download_url === release, 'update manifest: same installer as home page');
assert(manifest.download_url.includes(`/releases/download/${manifest.tag_name}/`), 'update manifest: download tag must match version');
const mirror = process.env.VIVIDA_MIRROR_URL ?? '';
if (mirror) {
  assert(mirror === 'https://download.fynxlab.com/fynx-lab/vivida-release/v0.0.9/vivida-0.0.9-windows-x64-setup.exe', 'update manifest: four-segment release mirror');
  assert(manifest.github_download_url === release, 'update manifest: GitHub source');
  assert(manifest.mirror_download_url === mirror, 'update manifest: mirror source');
  assert(manifest.sha256 === process.env.VIVIDA_INSTALLER_SHA256, 'update manifest: installer hash');
  assert(manifest.size_bytes === Number(process.env.VIVIDA_INSTALLER_SIZE), 'update manifest: installer size');
} else {
  assert(!('mirror_download_url' in manifest), 'update manifest: unexpected mirror');
}
assert(!JSON.stringify(manifest).includes('gitee.com'), 'update manifest: Gitee stays on the website');
assert(readFileSync(out('CNAME'), 'utf8').trim() === 'vivida.fynxlab.com', 'CNAME must preserve custom Pages domain');
const sitemapIndex = readFileSync(out('sitemap-index.xml'), 'utf8');
assert(sitemapIndex.includes(origin + 'sitemap-0.xml'), 'sitemap index URL');
const sitemap = readFileSync(out('sitemap-0.xml'), 'utf8');
for (const locale of locales) for (const page of pages)
  assert(sitemap.includes(`<loc>${expected(locale, page)}</loc>`), `sitemap missing ${locale}/${page}`);
console.log(`Validated ${locales.length * pages.length} generated pages, assets, alternates, and sitemap.`);
