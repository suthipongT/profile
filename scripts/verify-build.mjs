import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { resolveContactMode } from '../src/utils/contact-mode.ts';
import { featuredProjects, projectAnchor, validateProjectSlugs } from '../src/content/projects.ts';

assert.deepEqual(featuredProjects([{ featured: false, id: 0 }, { featured: true, id: 1 }, { featured: true, id: 2 }, { featured: true, id: 3 }]).map((p) => p.id), [1, 2]);
assert.deepEqual(featuredProjects([{ featured: false }]), []);
assert.equal(featuredProjects([{ featured: true }]).length, 1);
assert.throws(() => validateProjectSlugs([{ slug: 'same' }, { slug: 'same' }]));
assert.throws(() => validateProjectSlugs([{ slug: 'bad slug' }]));
assert.equal(projectAnchor('demo-crm'), 'project-demo-crm');

const preview = process.env.PUBLIC_PORTFOLIO_PREVIEW === 'true';
const conceptPreview = preview && process.env.PUBLIC_PORTFOLIO_WORK_REVIEW !== 'true';
const projectSlugs = ['ahf-thailand', 'kutsunskill', 'test-2-day', 'kulthorn-electric', 'happy-test-day', 'nesco', 'diamond-brand'];
const site = preview ? process.env.PUBLIC_PORTFOLIO_PREVIEW_SITE : 'https://suthipongt.github.io';
assert.ok(site, 'preview verification requires PUBLIC_PORTFOLIO_PREVIEW_SITE');
const base = preview ? `${(process.env.PUBLIC_PORTFOLIO_PREVIEW_BASE ?? '/profile').replace(/\/$/, '')}/` : '/profile/';
const contact = resolveContactMode({
  development: false, preview, origin: new URL(site).origin, base,
  mode: process.env.PUBLIC_CONTACT_MODE,
  previewLive: process.env.PUBLIC_CONTACT_PREVIEW_LIVE,
  productionLive: process.env.PUBLIC_CONTACT_PRODUCTION_LIVE,
  previewKey: process.env.PUBLIC_WEB3FORMS_ACCESS_KEY,
  productionKey: process.env.PUBLIC_WEB3FORMS_PRODUCTION_ACCESS_KEY,
});
const pageNames = ['home', 'portfolio', 'about', 'contact'];
const pages = ['en', 'th'].flatMap((lang) => pageNames.map((name) => {
  const segment = name === 'home' ? '' : `${name}/`;
  const locale = lang === 'en' ? 'en/' : '';
  return { lang, name, path: `${base}${locale}${segment}`, file: `dist/${locale}${segment}index.html` };
}));

for (const page of pages) {
  const html = readFileSync(page.file, 'utf8');
  if (!conceptPreview && page.name === 'portfolio') {
    assert.match(html, /<dialog class="portfolio-lightbox" aria-labelledby="portfolio-lightbox-title">/, `${page.file}: accessible gallery dialog`);
    assert.match(html, /data-lightbox-view="0".*data-lightbox-view="1"/s, `${page.file}: both screenshot choices`);
  } else {
    assert.ok(!html.includes('<dialog class="portfolio-lightbox"'), `${page.file}: lightbox is confined to the real-work Portfolio`);
  }
  if (!conceptPreview && page.name === 'home') {
    const showcase = html.match(/<div class="hero-project-preview"[^>]*>[\s\S]*?(?=<\/section>)/)?.[0] ?? '';
    assert.ok(showcase.includes('aria-hidden="true"'), `${page.file}: Hero artwork is decorative`);
    for (const device of ['desktop', 'mobile']) {
      assert.ok(showcase.includes(`data-device="${device}"`), `${page.file}: Hero artwork ${device} view`);
    }
    assert.doesNotMatch(showcase, /<(?:a|button|img|video)\b|\btabindex=|project-images\//, `${page.file}: Hero artwork does not use real project media or controls`);
  } else {
    assert.ok(!html.includes('class="hero-project-preview"'), `${page.file}: device artwork is confined to the real-work Home`);
  }
  assert.match(html, new RegExp(`<html lang="${page.lang}"`), `${page.file}: language`);
  if (page.lang === 'th') assert.doesNotMatch(html, /ซอฟต์แวร์|เลย์เอาต์/, `${page.file}: Thai terminology`);
  if (page.name === 'about') assert.ok(!html.includes('class="eyebrow"'), `${page.file}: about eyebrow removed`);
  assert.ok(html.includes('content="A27DEV"') && html.includes('<title>') && html.includes('A27DEV'), `${page.file}: brand metadata`);
  assert.equal((html.match(/Suthipong Toonritsa/g) ?? []).length, 1, `${page.file}: name only in footer`);
  assert.ok(html.includes('<main id="main">'), `${page.file}: main landmark`);
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `${page.file}: one h1`);
  assert.ok(html.includes('fonts.googleapis.com/css2?family=Prompt'), `${page.file}: Prompt font`);
  assert.ok(html.includes(preview ? 'content="noindex, nofollow, noarchive"' : 'content="index, follow"'), `${page.file}: robots metadata`);
  assert.ok(html.includes(`rel="canonical" href="${site}${page.path}"`), `${page.file}: canonical`);
  assert.ok(html.includes(`property="og:url" content="${site}${page.path}"`), `${page.file}: Open Graph URL`);
  for (const locale of ['en', 'th']) {
    const localePath = `${base}${locale === 'en' ? 'en/' : ''}${page.name === 'home' ? '' : `${page.name}/`}`;
    assert.ok(html.includes(`hreflang="${locale}" href="${site}${localePath}"`), `${page.file}: ${locale} alternate`);
    assert.ok(html.includes(`href="${localePath}"`), `${page.file}: ${locale} switch`);
  }
  const thaiPath = `${base}${page.name === 'home' ? '' : `${page.name}/`}`;
  assert.ok(html.includes(`hreflang="x-default" href="${site}${thaiPath}"`), `${page.file}: Thai x-default`);
  const demoCount = (html.match(/data-demo-project=/g) ?? []).length;
  if (conceptPreview && page.name === 'home') assert.ok(demoCount <= 2, `${page.file}: at most two featured concepts`);
  else assert.equal(demoCount, conceptPreview && page.name === 'portfolio' ? 4 : 0, `${page.file}: demo isolation`);
  assert.ok(!html.includes('class="preview-banner"'), `${page.file}: visible preview banner`);
  assert.ok(!html.includes('class="demo-label"'), `${page.file}: repeated demo label`);
  if (conceptPreview && page.name === 'portfolio') {
    assert.ok(html.includes(page.lang === 'en' ? 'The images and descriptions below are illustrative, not verified client deliveries.' : 'ภาพและคำอธิบายต่อไปนี้จัดทำเพื่อประกอบการนำเสนอ ไม่ใช่ผลงานที่ยืนยันว่าได้ส่งมอบให้ลูกค้า'), `${page.file}: concept disclosure`);
  }
  if (conceptPreview) {
    for (const slug of projectSlugs) assert.ok(!html.includes(`project-${slug}`), `${page.file}: real project in concept preview`);
  }
  if (page.name === 'portfolio') {
    assert.ok(!html.includes('class="tile-facts"'), `${page.file}: no technical fact rows`);
    if (preview) {
      const cards = html.match(/<article\b[\s\S]*?<\/article>/g) ?? [];
      for (const card of cards) {
        const visible = card.replace(/<[^>]*>/g, ' ');
        assert.doesNotMatch(visible, /\b(?:concept|sample|demo|TypeScript|Astro)\b|แนวคิด|ตัวอย่าง/i, `${page.file}: card labels or technology`);
      }
    }
  }
  if (!preview) {
    assert.ok(!html.includes('data-demo-project='), `${page.file}: demo project in production`);
    for (const name of ['Fieldnote', 'Relay', 'Commonplace', 'Ledgerway']) assert.ok(!html.includes(name), `${page.file}: concept project in production`);
  }
  assert.ok(!/href=["']https?:\/\/(?:[^/]+\.)?github\.com(?:[/:?#]|["'])/i.test(html), `${page.file}: GitHub navigation`);
  const liveForm = page.name === 'contact' && contact.accessKey;
  if (!liveForm) assert.doesNotMatch(html, /data-access-key=|class="h-captcha"/, `${page.file}: live configuration absent`);
  const inactiveKey = (preview ? process.env.PUBLIC_WEB3FORMS_PRODUCTION_ACCESS_KEY : process.env.PUBLIC_WEB3FORMS_ACCESS_KEY)?.trim();
  if (inactiveKey) assert.ok(!html.includes(inactiveKey), `${page.file}: other environment’s key absent`);
  if (page.name === 'contact') {
    if (contact.mode === 'off') {
      assert.doesNotMatch(html, /<form\b|data-contact-form/, `${page.file}: cannot submit in off mode`);
      assert.ok(html.includes('role="form"') && html.includes('aria-describedby="contact-unavailable"'), `${page.file}: off state described`);
      assert.match(html, /<p id="contact-unavailable"[^>]*>[^<]+<\/p>/, `${page.file}: visible off notice`);
      assert.match(html, /<button\b[^>]*type="button"[^>]*disabled/, `${page.file}: disabled button`);
    } else {
      const form = html.match(/<form\b[^>]*data-contact-form[\s\S]*?<\/form>/)?.[0] ?? '';
      assert.ok(form.includes(`data-contact-mode="${contact.mode}"`), `${page.file}: mode matches build`);
      assert.ok(form.includes('id="contact-form-notice"') && form.includes('role="status"'), `${page.file}: notice and submission status`);
      assert.match(form, /data-contact-botcheck[^>]*hidden/, `${page.file}: hidden honeypot`);
      assert.doesNotMatch(form, /\s(?:action|formaction|name)=/, `${page.file}: no native submission payload`);
      assert.doesNotMatch(form, /<select[^>]*\brequired\b/, `${page.file}: project type is optional`);
      if (liveForm) {
        assert.ok(form.includes(`data-access-key="${contact.accessKey}"`), `${page.file}: correct environment identifier`);
        assert.match(form, /class="h-captcha"[^>]*data-sitekey=/, `${page.file}: CAPTCHA widget`);
      }
      if (contact.mode === 'production-live') {
        assert.match(form, page.lang === 'th' ? /7 วัน/ : /7 days/, `${page.file}: data retention notice`);
        assert.ok(form.includes('https://web3forms.com/privacy') && form.includes('https://www.hcaptcha.com/privacy'), `${page.file}: privacy policies`);
        assert.doesNotMatch(form, /Preview test form|แบบฟอร์มทดสอบบน Preview/, `${page.file}: public inquiry form`);
      }
    }
    assert.match(html, /<fieldset class="contact-fields" disabled(?:\s[^>]*)?>/, `${page.file}: disabled until JS initialization`);
    if (page.lang === 'th') assert.ok(html.includes('ประเภทโปรเจกต์งาน') && html.includes('รายละเอียดโปรเจกต์งาน'), `${page.file}: Thai terminology`);
    for (const id of ['contact-name', 'contact-email', 'contact-type', 'contact-message']) {
      assert.ok(html.includes(`for="${id}"`) && html.includes(`id="${id}"`), `${page.file}: labeled ${id}`);
    }
  }
  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const url = match[1];
    if (!url || url.startsWith('#') || /^https?:/.test(url) || url.startsWith('mailto:')) continue;
    assert.ok(url.startsWith(base), `${page.file}: path outside ${base}: ${url}`);
    const relative = url.slice(base.length).split('#')[0];
    if (!relative) continue;
    const asset = /\.[a-z0-9]+$/i.test(relative) ? resolve('dist', relative) : resolve('dist', relative, 'index.html');
    assert.ok(existsSync(asset), `${page.file}: missing path ${url}`);
  }
  console.log(`PASS ${page.file}: route, localization, metadata, links, isolation`);
}

for (const name of pageNames) {
  const segment = name === 'home' ? '' : `${name}/`;
  const html = readFileSync(`dist/th/${segment}index.html`, 'utf8');
  const robots = preview ? 'noindex, nofollow, noarchive' : 'noindex, follow';
  assert.ok(html.includes(`<meta name="robots" content="${robots}"`), `legacy ${name}: robots ${robots}`);
  assert.ok(html.includes(`rel="canonical" href="${site}${base}${segment}"`), `legacy ${name}: canonical`);
  assert.ok(html.includes(`content="0;url=${base}${segment}"`), `legacy ${name}: redirect`);
  assert.ok(html.includes(`href="${base}${segment}"`), `legacy ${name}: fallback link`);
  console.log(`PASS legacy ${name}: robots, canonical, redirect and fallback`);
}

for (const lang of ['en', 'th']) {
  const locale = lang === 'en' ? 'en/' : '';
  const home = readFileSync(`dist/${locale}index.html`, 'utf8');
  const portfolio = readFileSync(`dist/${locale}portfolio/index.html`, 'utf8');
  const ids = [...portfolio.matchAll(/\bid="(project-[a-z0-9-]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length, `${lang}: unique project anchors`);
  const links = [...home.matchAll(new RegExp(`href="${base}${locale}portfolio/#(project-[a-z0-9-]+)"`, 'g'))].map((m) => m[1]);
  for (const id of links) assert.ok(ids.includes(id), `${lang}: featured link target ${id}`);
  if (!conceptPreview) {
    assert.deepEqual(ids, projectSlugs.map(projectAnchor), `${lang}: all seven review projects`);
    assert.deepEqual([...new Set(links)], projectSlugs.slice(0, 2).map(projectAnchor), `${lang}: approved Home selection`);
    assert.equal((portfolio.match(/class="tile-image-pair"/g) ?? []).length, projectSlugs.length, `${lang}: desktop and mobile pair for each review project`);
    for (const slug of projectSlugs) {
      assert.ok(portfolio.includes(`href="${base}project-images/${slug}.jpg"`), `${lang}: ${slug} desktop screenshot link`);
      assert.ok(portfolio.includes(`href="${base}project-images/${slug}-mobile.jpg"`), `${lang}: ${slug} mobile screenshot link`);
    }
    for (const slug of projectSlugs.slice(0, 2)) {
      assert.ok(home.includes(`src="${base}project-images/${slug}.jpg"`), `${lang}: ${slug} desktop screenshot on Home`);
      assert.ok(home.includes(`src="${base}project-images/${slug}-mobile.jpg"`), `${lang}: ${slug} mobile screenshot on Home`);
    }
    assert.doesNotMatch(home + portfolio, /-tablet\.jpg/, `${lang}: tablet screenshots are omitted`);
    assert.doesNotMatch(portfolio, /class="tile-links"/, `${lang}: no outbound project links`);
  } else if (conceptPreview) {
    const featuredCount = (home.match(/data-demo-project=/g) ?? []).length;
    assert.equal(new Set(links).size, featuredCount, `${lang}: each featured concept links to its target`);
  }
}

const css = readdirSync('dist/_astro').filter((name) => name.endsWith('.css')).map((name) => readFileSync(`dist/_astro/${name}`, 'utf8')).join('');
assert.ok(css.includes('position:sticky'), 'sticky header CSS missing');
assert.ok(css.includes('#01388e') && css.includes('#fbfcfe') && css.includes('#e3edfc'), 'required blue palette missing');
const robots = readFileSync('dist/robots.txt', 'utf8');
assert.ok(!existsSync('dist/hero-media') && !existsSync('dist/work-review'), 'experimental media must stay unpublished');
if (conceptPreview) {
  assert.ok(!existsSync('dist/project-images'), 'real screenshots must be absent from concept preview');
  for (const name of ['corporate', 'crm', 'cms', 'erp']) assert.ok(existsSync(`dist/demo/${name}.svg`), `missing preview artwork: ${name}`);
} else {
  const screenshots = readdirSync('dist/project-images');
  assert.equal(screenshots.length, projectSlugs.length * 2, 'desktop and mobile files for all approved projects');
  assert.ok(screenshots.every((file) => !file.endsWith('-tablet.jpg')), 'tablet files are omitted');
  assert.ok(!existsSync('dist/demo'), 'fictional artwork must be absent when showing real work');
}
if (preview) {
  assert.ok(robots.includes('Disallow: /'), 'preview robots must disallow crawling');
  assert.ok(!existsSync('dist/sitemap-index.xml'), 'preview sitemap must be absent');
  console.log('PASS preview robots, sitemap exclusion, and artwork isolation');
} else {
  assert.ok(!existsSync('dist/demo'), 'demo artwork must be absent from production');
  const sitemap = readFileSync('dist/sitemap-0.xml', 'utf8');
  assert.ok(!sitemap.includes(`${site}${base}th/`), 'sitemap: legacy Thai URLs excluded');
  for (const page of pages) assert.ok(sitemap.includes(`<loc>${site}${page.path}</loc>`), `sitemap: ${page.path}`);
  assert.ok(robots.includes(`${site}${base}sitemap-index.xml`), 'robots: sitemap URL');
  console.log('PASS production sitemap, robots, and demo exclusion');
}
