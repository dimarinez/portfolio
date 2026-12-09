/*
 * Project-specific sharing cards.
 * Run: node scripts/generate-project-social.cjs
 *
 * Reads the same project facts, titles, and hero selection used by the website.
 * Each SVG is a self-contained, editable master: text remains text, the local
 * site font and source screenshot are embedded, and the identity stays vector.
 */
const fs = require("node:fs");
const path = require("node:path");
const sharp = require("sharp");
const ts = require("typescript");

const root = path.resolve(__dirname, "..");
const destination = path.join(root, "public/brand/projects");
const fontPath = path.join(root, "public/fonts/PPNeueMontreal-Medium.woff");
const fontFamily = "PP Neue Montreal Medium";
const palette = {
  paper: "#f1f2ec",
  ink: "#20211e",
  muted: "#62645c",
  line: "#c6c9be",
  acid: "#d9f275",
  orange: "#fa4b2b",
};

function readData(relativePath) {
  const filename = path.join(root, relativePath);
  const { outputText } = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  });
  const module = { exports: {} };
  // These local, data-only modules contain no imports or side effects.
  new Function("exports", "module", outputText)(module.exports, module);
  return module.exports;
}

function escapeXml(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&apos;",
    }[character];
  });
}

function svgContents(relativePath) {
  return fs
    .readFileSync(path.join(root, relativePath), "utf8")
    .replace(/^.*?<svg\b[^>]*>/s, "")
    .replace(/<\/svg>\s*$/, "");
}

const titleBreaks = {
  inkfire: ["From roster", "to ready."],
  pga: ["Three systems.", "One booking."],
  asics: ["Different markets.", "Shared", "foundations."],
  "groove-motive": ["A catalogue", "you can enter."],
  ugg: ["One platform.", "Many storefronts."],
  prana: ["Commerce through", "a transition."],
  disney: ["The details", "before payment."],
  "there-is-a-light": ["From mission", "to application."],
  sackcloth: ["A storefront", "with purpose."],
};

async function textWidth(text, size) {
  const metadata = await sharp({
    text: {
      text: escapeXml(text),
      font: `${fontFamily} ${size}`,
      fontfile: fontPath,
      rgba: true,
      dpi: 72,
    },
  }).metadata();
  return metadata.width;
}

async function fitTitle(title, id) {
  let lines = titleBreaks[id];
  if (!lines || lines.join(" ") !== title) {
    lines = [];
    let line = "";
    for (const word of title.split(/\s+/)) {
      const proposed = line ? `${line} ${word}` : word;
      if (line && (await textWidth(proposed, 52)) > 406) {
        lines.push(line);
        line = word;
      } else {
        line = proposed;
      }
    }
    if (line) lines.push(line);
  }
  let size = 52;
  while (
    size > 38 &&
    (await Promise.all(lines.map((line) => textWidth(line, size)))).some(
      (width) => width > 406,
    )
  ) {
    size -= 1;
  }
  if (lines.length > 4) {
    throw new Error(`${id}: title needs an editorial line-break adjustment`);
  }
  return { lines, size };
}

async function main() {
  fs.mkdirSync(destination, { recursive: true });
  const { projects } = readData("src/app/data.ts");
  const { caseStudies } = readData("src/app/case-studies.ts");
  const { projectPresentation } = readData("src/app/project-presentation.ts");
  const font = fs.readFileSync(fontPath).toString("base64");
  const wordmark = svgContents("public/brand/wordmark.svg");
  const mark = svgContents("public/brand/mark.svg");
  const generated = [];

  for (const [index, id] of Object.keys(projectPresentation).entries()) {
    const project = projects.find((item) => item.id === id);
    const study = caseStudies[id];
    if (!project || !study) throw new Error(`Missing project content for ${id}`);
    const source = projectPresentation[id].hero;
    const sourcePath = path.join(root, "public", source);
    const screenshot = await sharp(sourcePath)
      .resize({ width: 1280, height: 800, fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: 90, chromaSubsampling: "4:4:4" })
      .toBuffer();
    const { lines, size } = await fitTitle(study.title, id);
    const titleY = lines.length > 2 ? 258 : 282;
    const title = lines
      .map(
        (line, lineIndex) =>
          `<tspan x="56" y="${titleY + lineIndex * 60}">${escapeXml(line)}</tspan>`,
      )
      .join("");
    const clientSize = project.name.length > 24 ? 16 : 18;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630" viewBox="0 0 1200 630" role="img" aria-label="${escapeXml(`${project.name}: ${study.title} A project by Dillon Marinez.`)}">
  <title>${escapeXml(`${project.name} — ${study.title}`)}</title>
  <desc>Project sharing card for Dillon Marinez. The editable text uses the embedded portfolio typeface. The embedded screenshot is the approved project hero: ${escapeXml(source)}.</desc>
  <defs>
    <style>@font-face{font-family:'${fontFamily}';src:url(data:font/woff;base64,${font}) format('woff');font-weight:400 500;font-style:normal}text{font-family:'${fontFamily}',Arial,sans-serif;font-weight:400}</style>
    <clipPath id="artifact-frame"><path d="M510 158H1118L1144 184V534H510Z"/></clipPath>
  </defs>
  <rect width="1200" height="630" fill="${palette.paper}"/>
  <svg x="51" y="32" width="298" height="57" viewBox="0 0 210 40">${wordmark}</svg>
  <text x="1144" y="68" text-anchor="end" font-size="18" fill="${palette.ink}">Senior full-stack engineer.</text>
  <path d="M56 112H1144M56 566H1144" fill="none" stroke="${palette.line}"/>
  <rect x="56" y="164" width="10" height="10" fill="${palette.orange}"/>
  <text x="81" y="175" font-size="${clientSize}" letter-spacing=".6" fill="${palette.ink}">${escapeXml(project.name.toUpperCase())}</text>
  <text font-size="${size}" letter-spacing="-1.6" fill="${palette.ink}">${title}</text>
  <text x="56" y="482" font-size="17" fill="${palette.muted}">The work. And the workings.</text>
  <path d="M56 505H83V532" fill="none" stroke="${palette.orange}" stroke-width="5"/>
  <text x="103" y="527" font-size="15" letter-spacing="1.3" fill="${palette.ink}">CASE STUDY ${String(index + 1).padStart(2, "0")}</text>
  <path d="M530 142H1144V158H530Z" fill="${palette.acid}"/>
  <g clip-path="url(#artifact-frame)">
    <rect x="510" y="158" width="634" height="376" fill="${palette.ink}"/>
    <image x="526" y="174" width="602" height="344" preserveAspectRatio="xMidYMid meet" xlink:href="data:image/jpeg;base64,${screenshot.toString("base64")}"/>
  </g>
  <path d="M1120 142H1144V166" fill="none" stroke="${palette.orange}" stroke-width="5"/>
  <text x="56" y="604" font-size="16" letter-spacing="1" fill="${palette.ink}">DILLONMARINEZ.COM</text>
  <text x="1038" y="604" text-anchor="end" font-size="16" fill="${palette.ink}">Interfaces. Integrations. Decisions.</text>
  <svg x="1095" y="582" width="45" height="40" viewBox="0 0 36 32">${mark}</svg>
</svg>`;
    const svgFile = path.join(destination, `${id}.svg`);
    const pngFile = path.join(destination, `${id}.png`);
    fs.writeFileSync(svgFile, svg);
    await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(pngFile);
    const metadata = await sharp(pngFile).metadata();
    if (metadata.width !== 1200 || metadata.height !== 630) {
      throw new Error(`Incorrect image dimensions for ${id}`);
    }
    generated.push({
      project: id,
      png: fs.statSync(pngFile).size,
      svg: fs.statSync(svgFile).size,
      dimensions: `${metadata.width}×${metadata.height}`,
    });
  }
  console.table(generated);
  console.log(`Generated ${generated.length} editable masters and 1200×630 PNGs.`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
