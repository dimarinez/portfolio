import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import ts from "typescript";

const base = process.env.PORTFOLIO_URL || "http://localhost:3000";
const origin = "https://www.dillonmarinez.com";
const publicRoot = new URL("../public/", import.meta.url);
const assetsOnly = process.argv.includes("--assets-only");

// Read the real content modules, including their types, without requiring a TS loader.
async function contentModule(path) {
  const source = await readFile(new URL(path, import.meta.url), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2020,
    },
  });
  return import(
    `data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`
  );
}

const [
  { projects },
  { imageManifest },
  { caseStudies },
  { projectPresentation },
] = await Promise.all([
  contentModule("../src/app/data.ts"),
  contentModule("../src/app/image-manifest.ts"),
  contentModule("../src/app/case-studies.ts"),
  contentModule("../src/app/project-presentation.ts"),
]);
const slugs = projects.map((project) => project.id);
assert.equal(new Set(slugs).size, slugs.length, "Project slugs must be unique");
assert.deepEqual(
  new Set(Object.keys(projectPresentation)),
  new Set(slugs),
  "Every project needs an image sequence and next-project handoff",
);
const pages = ["/", ...slugs.map((slug) => `/work/${slug}`)];
const imageMetadata = new Map();

function publicFile(path) {
  assert.ok(
    path.startsWith("/") && !path.includes(".."),
    `Invalid public asset path: ${path}`,
  );
  return new URL(`.${path}`, publicRoot);
}

async function inspectImage(path) {
  if (!imageMetadata.has(path)) {
    imageMetadata.set(path, sharp(fileURLToPath(publicFile(path))).metadata());
  }
  const metadata = await imageMetadata.get(path);
  assert.ok(
    metadata.width > 0 && metadata.height > 0,
    `${path}: undecodable image dimensions`,
  );
  return metadata;
}

await Promise.all(
  Object.entries(imageManifest).map(async ([original, rendition]) => {
    const [source, optimized] = await Promise.all([
      inspectImage(original),
      inspectImage(rendition.src),
    ]);
    assert.equal(
      optimized.format,
      "webp",
      `${rendition.src}: expected a WebP rendition`,
    );
    assert.equal(
      optimized.width,
      rendition.width,
      `${rendition.src}: manifest width is stale`,
    );
    assert.equal(
      optimized.height,
      rendition.height,
      `${rendition.src}: manifest height is stale`,
    );
    assert.ok(
      Math.abs(
        source.width / source.height / (optimized.width / optimized.height) - 1,
      ) < 0.01,
      `${rendition.src}: rendition distorts the original aspect ratio`,
    );
  }),
);

for (const project of projects) {
  assert.ok(
    caseStudies[project.id],
    `${project.id}: missing case-study narrative`,
  );
  for (const field of [
    "title",
    "premise",
    "problem",
    "decisionTitle",
    "decision",
    "result",
  ]) {
    assert.ok(
      caseStudies[project.id][field]?.trim(),
      `${project.id}: missing ${field}`,
    );
  }
  for (const path of new Set([project.image, ...project.galleryImages])) {
    assert.ok(
      imageManifest[path],
      `${project.id}: ${path} has no optimized rendition`,
    );
    assert.ok(
      caseStudies[project.id].captions[path]?.trim(),
      `${project.id}: ${path} has no specific caption`,
    );
  }
  for (const [path, caption] of Object.entries(
    caseStudies[project.id].captions,
  )) {
    assert.ok(caption.trim(), `${project.id}: ${path} has an empty caption`);
    await inspectImage(path);
  }
  const presentation = projectPresentation[project.id];
  assert.ok(
    slugs.includes(presentation.next) && presentation.next !== project.id,
    `${project.id}: next-project link must lead to another project`,
  );
  assert.ok(
    presentation.outcome?.trim(),
    `${project.id}: outcome heading missing`,
  );
  for (const path of [presentation.hero, ...presentation.gallery]) {
    assert.ok(
      imageManifest[path],
      `${project.id}: curated image has no rendition: ${path}`,
    );
    assert.ok(
      caseStudies[project.id].captions[path]?.trim(),
      `${project.id}: curated image has no caption: ${path}`,
    );
  }
  const social = await inspectImage(`/brand/projects/${project.id}.png`);
  assert.equal(
    social.width,
    1200,
    `${project.id}: social image must be 1200px wide`,
  );
  assert.equal(
    social.height,
    630,
    `${project.id}: social image must be 630px high`,
  );
}
const visited = new Set();
let next = slugs[0];
while (!visited.has(next)) {
  visited.add(next);
  next = projectPresentation[next].next;
}
assert.deepEqual(
  visited,
  new Set(slugs),
  "Next-project links must form one complete journey through the work",
);
const social = await inspectImage("/brand/social.png");
assert.equal(social.width, 1200, "Social image must be 1200px wide");
assert.equal(social.height, 630, "Social image must be 630px high");
for (const path of [
  "/brand/wordmark.svg",
  "/brand/mark.svg",
  "/brand/favicon.svg",
  "/apple-touch-icon.png",
]) {
  await inspectImage(path);
}
const resumeBytes = await readFile(
  publicFile("/Dillon_Marinez_Resume_2026.pdf"),
);
assert.equal(
  resumeBytes.subarray(0, 4).toString(),
  "%PDF",
  "Local résumé is not a PDF",
);
console.log(
  `Assets passed: ${slugs.length} project narratives, ${Object.keys(imageManifest).length} original/rendition pairs, captions, dimensions, identity assets, social image and résumé.`,
);
if (assetsOnly) process.exit(0);

const decode = (value) =>
  value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
const attributes = (tag) =>
  Object.fromEntries(
    [...tag.matchAll(/([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'))?/g)].map(
      (match) => [match[1], decode(match[2] ?? match[3] ?? "")],
    ),
  );
const tags = (html, name) =>
  [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, "gi"))].map((match) =>
    attributes(match[0]),
  );
const cleanHTML = (html) =>
  html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "");

async function request(path) {
  return fetch(new URL(path, base), { signal: AbortSignal.timeout(30000) });
}

const documents = new Map();
const titles = new Set();
const descriptions = new Set();
const localLinks = new Set();
for (const path of pages) {
  const response = await request(path);
  assert.equal(response.status, 200, `${path}: expected 200`);
  const html = cleanHTML(await response.text());
  const title = decode(html.match(/<title>([^<]+)<\/title>/)?.[1] || "");
  const metadata = new Map(
    tags(html, "meta").map((tag) => [tag.name || tag.property, tag.content]),
  );
  const canonical = tags(html, "link").find(
    (tag) => tag.rel === "canonical",
  )?.href;
  assert.ok(
    title.includes("Dillon Marinez"),
    `${path}: page title must include the identity`,
  );
  assert.ok(!titles.has(title), `${path}: duplicate page title`);
  titles.add(title);
  const description = metadata.get("description");
  assert.ok(description?.trim(), `${path}: description missing`);
  assert.ok(!descriptions.has(description), `${path}: duplicate description`);
  descriptions.add(description);
  assert.equal(
    canonical && new URL(canonical).href,
    new URL(path, origin).href,
    `${path}: wrong canonical`,
  );
  assert.equal(
    metadata.get("og:url") && new URL(metadata.get("og:url")).href,
    new URL(path, origin).href,
    `${path}: wrong sharing URL`,
  );
  assert.ok(metadata.get("og:title")?.trim(), `${path}: sharing title missing`);
  assert.ok(
    metadata.get("og:description")?.trim(),
    `${path}: sharing description missing`,
  );
  assert.equal(
    metadata.get("twitter:card"),
    "summary_large_image",
    `${path}: wrong Twitter card`,
  );
  const sharingImage =
    path === "/"
      ? "/brand/social.png"
      : `/brand/projects/${path.split("/").at(-1)}.png`;
  assert.ok(
    metadata.get("og:image")?.endsWith(sharingImage),
    `${path}: wrong sharing image`,
  );
  assert.ok(
    metadata.get("twitter:image")?.endsWith(sharingImage),
    `${path}: wrong Twitter image`,
  );
  assert.ok(
    !metadata.get("robots")?.includes("noindex"),
    `${path}: public page is accidentally noindex`,
  );
  assert.equal(tags(html, "h1").length, 1, `${path}: expected one h1`);
  assert.equal(
    tags(html, "main").length,
    1,
    `${path}: expected one main landmark`,
  );
  assert.equal(
    tags(html, "main")[0].id,
    "main",
    `${path}: skip-link target missing`,
  );
  assert.equal(
    tags(html, "html")[0]?.lang,
    "en",
    `${path}: document language missing`,
  );
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(new Set(ids).size, ids.length, `${path}: duplicate DOM ids`);
  if (path.startsWith("/work/")) {
    const projectImages = tags(html, "img").filter((image) =>
      /(?:_next\/image|\/images\/|\/projects\/)/.test(image.src || ""),
    );
    assert.equal(
      projectImages.length,
      path === "/work/groove-motive" ? 1 : 0,
      `${path}: project screenshots must stay on demand, except the Groove hero`,
    );
    assert.ok(
      html.includes("Original screens"),
      `${path}: supporting source material is missing`,
    );
  }
  const anchors = tags(html, "a");
  assert.ok(
    anchors.some((anchor) => anchor.href === "#main"),
    `${path}: skip link missing`,
  );
  assert.ok(
    anchors.some((anchor) => anchor.href === "mailto:dillonmarinez@gmail.com"),
    `${path}: contact missing`,
  );
  assert.ok(
    anchors.some((anchor) => anchor.href === "/Dillon_Marinez_Resume_2026.pdf"),
    `${path}: résumé link missing`,
  );
  for (const anchor of anchors) {
    if (anchor.target === "_blank")
      assert.match(
        anchor.rel || "",
        /noopener|noreferrer/,
        `${path}: external tab link lacks safe rel`,
      );
    if (anchor.href?.startsWith("/") || anchor.href?.startsWith("#"))
      localLinks.add(new URL(anchor.href, new URL(path, base)).href);
  }
  for (const img of tags(html, "img")) {
    assert.ok(
      Object.hasOwn(img, "alt"),
      `${path}: image without alt attribute`,
    );
    const fillsContainer = img["data-nimg"] === "fill";
    assert.ok(
      fillsContainer || (Number(img.width) > 0 && Number(img.height) > 0),
      `${path}: image lacks intrinsic dimensions: ${img.src}`,
    );
    if (fillsContainer)
      assert.ok(
        img.sizes,
        `${path}: fill image lacks responsive sizes: ${img.src}`,
      );
    const url = new URL(img.src, base);
    const source =
      url.pathname === "/_next/image"
        ? url.searchParams.get("url")
        : url.pathname;
    if (source?.startsWith("/")) {
      const actual = await inspectImage(source);
      if (!fillsContainer) {
        assert.ok(
          Math.abs(
            Number(img.width) /
              Number(img.height) /
              (actual.width / actual.height) -
              1,
          ) < 0.015,
          `${path}: incorrect intrinsic image aspect ratio: ${source}`,
        );
      }
    }
  }
  documents.set(path, { html, ids: new Set(ids) });
}

for (const href of localLinks) {
  const url = new URL(href);
  const page = documents.get(url.pathname);
  if (page) {
    if (url.hash)
      assert.ok(
        page.ids.has(decodeURIComponent(url.hash.slice(1))),
        `${href}: missing anchor target`,
      );
  } else {
    assert.ok(
      /\.[a-z0-9]+$/i.test(url.pathname),
      `${href}: internal route is not in the project registry`,
    );
    const bytes = await readFile(publicFile(decodeURIComponent(url.pathname)));
    assert.ok(bytes.length > 0, `${href}: local linked asset is empty`);
  }
}

for (const path of [
  "/brand/wordmark.svg",
  "/brand/mark.svg",
  "/brand/favicon.svg",
  "/brand/social.png",
  "/favicon.ico",
  "/apple-touch-icon.png",
  "/fonts/PPNeueMontreal-Book.woff2",
  "/fonts/PPNeueMontreal-Medium.woff2",
  ...slugs.map((slug) => `/brand/projects/${slug}.png`),
]) {
  const response = await request(path);
  assert.equal(response.status, 200, `${path}: missing public asset`);
  assert.ok(
    (await response.arrayBuffer()).byteLength > 0,
    `${path}: empty response`,
  );
}
const resume = await request("/Dillon_Marinez_Resume_2026.pdf");
assert.equal(resume.status, 200, "résumé: expected 200");
assert.equal(
  Buffer.from(await resume.arrayBuffer())
    .subarray(0, 4)
    .toString(),
  "%PDF",
  "Served résumé is not a PDF",
);
const sitemap = await request("/sitemap.xml");
assert.equal(sitemap.status, 200, "Sitemap missing");
const locations = [
  ...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g),
].map((match) => new URL(decode(match[1])).href);
assert.deepEqual(
  new Set(locations),
  new Set(pages.map((path) => new URL(path, origin).href)),
  "Sitemap must include exactly the public pages",
);
const robots = await request("/robots.txt");
assert.equal(robots.status, 200, "Robots file missing");
assert.ok(
  (await robots.text()).includes(`${origin}/sitemap.xml`),
  "Robots file must point to the sitemap",
);
for (const path of ["/__qa_missing__", "/work/__qa_missing__"]) {
  const response = await request(path);
  assert.equal(response.status, 404, `${path}: expected 404`);
  const html = cleanHTML(await response.text());
  assert.match(html, /This piece/, `${path}: branded 404 missing`);
  assert.ok(
    tags(html, "meta").some(
      (tag) => tag.name === "robots" && tag.content?.includes("noindex"),
    ),
    `${path}: 404 must be noindex`,
  );
  assert.ok(
    tags(html, "a").some((anchor) => anchor.href === "/"),
    `${path}: 404 needs a route home`,
  );
}
console.log(
  `HTTP passed: ${pages.length} pages, unique titles/descriptions, canonical/OG/Twitter metadata, landmarks, image dimensions, local links/anchors, fonts, identity assets, PDF bytes, sitemap/robots and 2 branded 404 routes.`,
);
