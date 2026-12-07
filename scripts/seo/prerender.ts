/**
 * Runs after `vite build`. Gives every page a real HTML file so the server answers 200 (not 404)
 * and search engines see that page's own title, description, canonical address and share preview.
 * Also writes sitemap.xml, robots.txt and standalone error pages.
 *
 * Page metadata comes from src/seo/routeMeta.ts, the same module the site uses in the browser.
 * Node runs it directly; the hooks below resolve extensionless imports and turn asset imports
 * (images, PDFs) into plain strings, since only text is needed here.
 *
 *   node scripts/seo/prerender.ts
 */
import { registerHooks } from "node:module";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ASSET = /\.(webp|png|jpe?g|gif|svg|pdf|mp4)$/i;

registerHooks({
  resolve(specifier, context, nextResolve) {
    try {
      return nextResolve(specifier, context);
    } catch (err) {
      if (!specifier.startsWith(".") || /\.[a-z]+$/i.test(specifier)) throw err;
      for (const candidate of [`${specifier}.ts`, `${specifier}/index.ts`]) {
        try {
          return nextResolve(candidate, context);
        } catch {
          /* try the next form */
        }
      }
      throw err;
    }
  },
  load(url, context, nextLoad) {
    if (ASSET.test(url)) return { format: "module", source: `export default ${JSON.stringify(url)};`, shortCircuit: true };
    return nextLoad(url, context);
  },
});

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const dist = join(root, "dist");
const { CANONICAL_PAGES, SERVED_PATHS, SITE_NAME, SITE_URL, urlFor, isConfirmationPath } = await import("../../src/seo/routeMeta.ts");
const { pgDetailFor, pgJsonLd, pgStaticHtml, pgMeta } = await import("../../src/seo/pgProgrammeSeo.ts");
const { PG_PROGRAMME_DETAILS } = await import("../../src/data/pgProgrammeDetails.ts");
const { staticPageHtml } = await import("../../src/seo/staticPageHtml.ts");
type Meta = (typeof CANONICAL_PAGES)[number];

// The tags sit between markers, so running this again (dist/index.html is also the home page it
// writes) replaces the previous set instead of adding a second one.
const START = "<!-- seo:start -->";
const END = "<!-- seo:end -->";
const SEO_BLOCK = /<!-- seo:start -->[\s\S]*?<!-- seo:end -->|<title>[^<]*<\/title>/;
const template = readFileSync(join(dist, "index.html"), "utf8");
if (!SEO_BLOCK.test(template)) throw new Error("dist/index.html has no <title> to replace");

const OG_IMAGE = `${SITE_URL}/images/og-aims.jpg`;
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function headTags(meta: Meta, robots?: string): string {
  const url = urlFor(meta.path);
  return [
    START,
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    robots ? `<meta name="robots" content="${robots}" />` : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(SITE_NAME)}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    END,
  ].join("\n    ");
}

/**
 * Put a readable version of each page in #root. Programme pages also get structured data.
 * React replaces this HTML when the app starts.
 */
function page(meta: Meta, robots?: string): string {
  let html = template.replace(SEO_BLOCK, () => headTags(meta, robots));
  const pg = robots ? undefined : pgDetailFor(meta.path);
  if (pg) {
    const ld = JSON.stringify(pgJsonLd(pg)).replace(/</g, "\\u003c");
    html = html
      .replace("</head>", () => `  <script type="application/ld+json">${ld}</script>\n  </head>`);
  }
  const content = robots ? "" : pg ? pgStaticHtml(pg) : staticPageHtml(meta);
  return html.replace(/<div id="root">(?:<!-- page:start -->[\s\S]*?<!-- page:end -->)?<\/div>/, () =>
    `<div id="root"><!-- page:start -->${content}<!-- page:end --></div>`
  );
}

// One folder per address. Case-only variants (/Faculty, /faculty) share a folder on Windows and
// carry the same page, so each is written once.
const written = new Set<string>();
for (const [path, meta] of SERVED_PATHS) {
  const key = path.toLowerCase();
  if (written.has(key)) continue;
  written.add(key);
  const file = path === "/" ? join(dist, "index.html") : join(dist, ...path.split("/").filter(Boolean), "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, page(meta, isConfirmationPath(path) ? "noindex" : undefined));
}

function errorPage(code: 404 | 500, title: string, message: string) {
  const links = [
    ["/", "AIMS homepage"],
    ["/admissions/", "Admissions"],
    ["/patient-care/opd-timings/", "OPD timings"],
    ["/services/emergency-trauma/", "Emergency care"],
    ["/contact/", "Contact AIMS"],
  ];
  return `<!doctype html>
<html lang="en-IN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>${esc(title)} | AIMS Hyderabad</title>
  <style>
    body { margin: 0; padding: 2rem 1rem; background: #eef3f8; color: #0d2346; font: 1rem/1.6 system-ui, sans-serif; }
    main { max-width: 40rem; margin: 8vh auto; padding: clamp(1.25rem, 5vw, 3rem); background: #fff; border-radius: 1rem; }
    h1 { font-size: clamp(2rem, 6vw, 3rem); line-height: 1.15; margin: .5rem 0; }
    a { color: #164e80; text-underline-offset: .18em; }
    ul { padding-left: 1.25rem; }
  </style>
</head>
<body>
  <main>
    <p>Arundathi Institute of Medical Sciences &amp; Hospital · Error ${code}</p>
    <h1>${esc(title)}</h1>
    <p>${esc(message)}</p>
    <nav aria-label="Useful pages">
      <ul>${links.map(([path, label]) => `<li><a href="${path}">${label}</a></li>`).join("")}</ul>
    </nav>
  </main>
</body>
</html>
`;
}

writeFileSync(join(dist, "404.html"), errorPage(404, "Page not found", "This page may have moved or the address may be incorrect. Choose a page below to continue."));
writeFileSync(join(dist, "500.html"), errorPage(500, "Something went wrong", "Try again in a moment. If you need help now, use the contact or emergency care links below."));

writeFileSync(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${CANONICAL_PAGES.map((p) => `  <url><loc>${esc(urlFor(p.path))}</loc></url>`).join("\n")}
</urlset>
`
);

writeFileSync(join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

// llms.txt: a plain-text guide to the site for AI assistants (https://llmstxt.org).
const keyPage = (path: string) => {
  const m = CANONICAL_PAGES.find((p) => p.path === path);
  return m ? `- [${m.title.replace(/ \| AIMS Hyderabad$/, "")}](${urlFor(path)}): ${m.description}` : "";
};
writeFileSync(
  join(dist, "llms.txt"),
  [
    `# ${SITE_NAME}`,
    "",
    "> Arundathi Institute of Medical Sciences (AIMS), Dundigal, Hyderabad, Telangana: an NMC-recognised medical college affiliated to Kaloji Narayana Rao University of Health Sciences (KNRUHS), with its own NABH-accredited teaching hospital offering free treatment and 24x7 emergency care. Counselling college code: AIMD.",
    "",
    "## Postgraduate programmes (MD / MS)",
    ...Object.values(PG_PROGRAMME_DETAILS).map(
      (d) => `- [${d.programmeName}](${urlFor(`/academics/postgraduate/${d.slug}`)}): ${pgMeta(d).description}`
    ),
    "",
    "## Key pages",
    ...["/", "/about-institution", "/about-hospital", "/admissions/apply", "/admissions/apply/enquire", "/departments", "/contact"]
      .map(keyPage)
      .filter(Boolean),
    "",
  ].join("\n")
);

if (!existsSync(join(dist, "images", "og-aims.jpg"))) console.warn("[seo] public/images/og-aims.jpg is missing; share previews will have no image");
console.log(`[seo] ${written.size} page files, ${CANONICAL_PAGES.length} sitemap URLs, robots.txt, 404.html, 500.html`);
