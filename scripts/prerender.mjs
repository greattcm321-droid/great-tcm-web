import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildHeadTags(seo, baseUrl) {
  const tags = [];
  const title = seo.title || '杞子中醫診所 Great TCM';
  const description = seo.description || '';
  const canonicalHref = seo.canonicalHref || `${baseUrl}/`;
  const ogImage = seo.ogImage || `${baseUrl}/images/clinic-reishi-desk.jpg`;
  const ogType = seo.ogType || 'website';

  tags.push(`<title>${escapeHtml(title)}</title>`);
  tags.push(`<meta name="description" content="${escapeHtml(description)}" />`);

  if (Array.isArray(seo.keywords) && seo.keywords.length > 0) {
    tags.push(`<meta name="keywords" content="${escapeHtml(seo.keywords.join(', '))}" />`);
  }

  if (seo.noindex) {
    tags.push('<meta name="robots" content="noindex, nofollow" />');
  }

  tags.push(`<link rel="canonical" href="${escapeHtml(canonicalHref)}" />`);
  tags.push('<meta property="og:site_name" content="杞子中醫診所 Great TCM" />');
  tags.push(`<meta property="og:type" content="${escapeHtml(ogType)}" />`);
  tags.push(`<meta property="og:url" content="${escapeHtml(canonicalHref)}" />`);
  tags.push(`<meta property="og:title" content="${escapeHtml(title)}" />`);
  tags.push(`<meta property="og:description" content="${escapeHtml(description)}" />`);
  tags.push(`<meta property="og:image" content="${escapeHtml(ogImage)}" />`);

  if (seo.clinicJsonLd) {
    tags.push(
      `<script id="great-tcm-structured-data" type="application/ld+json">${JSON.stringify(seo.clinicJsonLd)}</script>`
    );
  }
  if (seo.physicianJsonLd) {
    tags.push(
      `<script id="great-tcm-physician-structured-data" type="application/ld+json">${JSON.stringify(seo.physicianJsonLd)}</script>`
    );
  }
  if (seo.articleJsonLd) {
    tags.push(
      `<script id="great-tcm-article-structured-data" type="application/ld+json">${JSON.stringify(seo.articleJsonLd)}</script>`
    );
  }

  return tags.join('\n    ');
}

function stripBaseSeoTags(template) {
  return template
    .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
    .replace(/<meta\s+name=["']description["'][\s\S]*?\/>\s*/gi, '')
    .replace(/<link\s+rel=["']canonical["'][\s\S]*?\/>\s*/gi, '')
    .replace(/<meta\s+property=["']og:[^"']+["'][\s\S]*?\/>\s*/gi, '');
}

function writeRouteHtml(routePath, fullHtml) {
  const cleanRel = routePath.replace(/^\/+/, '');
  const targetFile =
    cleanRel === ''
      ? path.join(distDir, 'index.html')
      : path.join(distDir, cleanRel, 'index.html');
  fs.mkdirSync(path.dirname(targetFile), { recursive: true });
  fs.writeFileSync(targetFile, fullHtml, 'utf-8');
}

function buildLegacyRedirectHtml(targetPath, baseUrl) {
  const canonicalUrl = `${baseUrl}${targetPath}`;
  return `<!doctype html>
<html lang="zh-HK">
  <head>
    <meta charset="utf-8" />
    <title>杞子中醫診所 Great TCM</title>
    <meta name="robots" content="noindex, follow" />
    <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
    <meta http-equiv="refresh" content="0; url=${escapeHtml(targetPath)}" />
    <script>
      (function () {
        var l = window.location;
        window.location.replace('${targetPath}' + (l.search || '') + (l.hash || ''));
      })();
    </script>
  </head>
  <body></body>
</html>
`;
}

function buildSitemapXml(entries, baseUrl) {
  const urlItems = entries
    .map((entry) => {
      const loc = `${baseUrl}${entry.path}`;
      const lines = [
        '  <url>',
        `    <loc>${escapeHtml(loc)}</loc>`,
        ...(entry.lastmod ? [`    <lastmod>${escapeHtml(entry.lastmod)}</lastmod>`] : []),
        `    <priority>${escapeHtml(entry.priority)}</priority>`,
        '  </url>',
      ];
      return lines.join('\n');
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlItems}
</urlset>
`;
}

async function main() {
  const templatePath = path.join(distDir, 'index.html');
  const rawTemplate = fs.readFileSync(templatePath, 'utf-8');
  const cleanTemplate = stripBaseSeoTags(rawTemplate);

  const serverEntryUrl = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href;
  const {
    render,
    PUBLIC_PRERENDER_ROUTES,
    NOINDEX_ROUTES,
    SITEMAP_ENTRIES,
    LEGACY_REDIRECTS,
    SITE_BASE_URL,
  } = await import(serverEntryUrl);

  const allRoutesToPrerender = [...PUBLIC_PRERENDER_ROUTES, ...NOINDEX_ROUTES];

  for (const route of allRoutesToPrerender) {
    const { html, seo } = render(route);
    const headTags = buildHeadTags(seo, SITE_BASE_URL);
    const finalHtml = cleanTemplate
      .replace('</head>', `    ${headTags}\n  </head>`)
      .replace('<div id="root"></div>', `<div id="root">${html}</div>`);

    writeRouteHtml(route, finalHtml);
  }

  for (const redirect of LEGACY_REDIRECTS) {
    const redirectHtml = buildLegacyRedirectHtml(redirect.to, SITE_BASE_URL);
    writeRouteHtml(redirect.from, redirectHtml);
  }

  const sitemapXml = buildSitemapXml(SITEMAP_ENTRIES, SITE_BASE_URL);
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');

  // Clean temporary SSR bundle directory
  fs.rmSync(ssrDir, { recursive: true, force: true });

  console.log(
    `[prerender] Generated ${allRoutesToPrerender.length} HTML routes, ${LEGACY_REDIRECTS.length} legacy redirects, and dist/sitemap.xml (${SITEMAP_ENTRIES.length} URLs).`
  );
}

main().catch((err) => {
  console.error('[prerender] Failed:', err);
  process.exit(1);
});
