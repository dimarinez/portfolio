/*
 * Project-specific sharing cards.
 * Run: node scripts/generate-project-social.cjs
 *
 * Reads the same project facts, titles, and presentation used by the website.
 * Each SVG is a self-contained, editable master: text remains text, the local
 * site font is embedded, and the identity and work illustrations stay vector.
 * Groove Motive alone retains its approved real-world gallery capture.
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

const label = (x, y, value, size = 18, fill = palette.ink, extra = "") =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${extra}>${escapeXml(value)}</text>`;
const rule = (x1, y1, x2, y2, color = palette.line) =>
  `<path d="M${x1} ${y1}H${x2}" stroke="${color}"/>`;
const surface = (fill = palette.paper) =>
  `<rect width="634" height="376" fill="${fill}"/>`;
const smallLabel = (value) =>
  label(28, 35, value, 12, palette.ink, 'letter-spacing="1"');

/** Editorial maps of verified work, not reconstructions of client interfaces. */
function illustratedWork(id) {
  switch (id) {
    case "inkfire":
      return `${surface(palette.acid)}
        <defs><pattern id="study-grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="${palette.ink}" stroke-opacity=".1"/></pattern></defs>
        <rect width="634" height="376" fill="url(#study-grid)"/>
        ${smallLabel("ARTWORK / PERSONALIZATION")}
        <path d="M144 82l39-19q24 24 48 0l39 19q-6 48 22 77l-14 177H134l-14-177q30-29 24-77Z" fill="${palette.ink}" stroke="${palette.ink}" stroke-width="2"/>
        <path d="M150 87q14 20 8 47m104-47q-14 20-8 47M136 316h141" fill="none" stroke="${palette.paper}" stroke-width="3"/>
        ${label(207, 176, "MARINEZ", 21, palette.paper, 'text-anchor="middle" letter-spacing="2"')}
        ${label(207, 265, "08", 94, palette.paper, 'text-anchor="middle" letter-spacing="-6"')}
        <path d="M290 154h50m-50 78h50m-50 77h50" stroke="${palette.ink}" stroke-width="1"/>
        ${label(359, 143, "Player data", 15)}
        ${label(359, 171, "Name + number", 21)}
        ${label(359, 221, "Artwork", 15)}
        ${label(359, 249, "Live preview", 21)}
        ${label(359, 298, "Production", 15)}
        ${label(359, 326, "SVG + PDF", 21)}`;
    case "pga": {
      const stages = ["Service", "Availability", "Review", "Confirmation"];
      return `${surface("#e5e8de")}${smallLabel("ILLUSTRATED BOOKING JOURNEY")}
        <path d="M72 124H562" fill="none" stroke="${palette.ink}"/>
        ${stages
          .map((name, index) => {
            const x = 27 + index * 151;
            return `<circle cx="${x + 45}" cy="124" r="23" fill="${index === 3 ? palette.acid : palette.ink}" stroke="${palette.ink}"/>
              ${label(x + 45, 131, String(index + 1).padStart(2, "0"), 17, index === 3 ? palette.ink : palette.paper, 'text-anchor="middle"')}
              ${label(x, 190, name, 20)}
              <path d="M${x} 217h104m-104 17h${index === 3 ? 64 : 83}" fill="none" stroke="${palette.ink}" stroke-width="2"/>
              ${index === 3 ? `<path d="m${x + 19} 264 11 11 24-25" fill="none" stroke="${palette.ink}" stroke-width="3"/>` : ""}`;
          })
          .join("")}
        <rect y="312" width="634" height="64" fill="${palette.ink}"/>
        ${label(28, 352, "SFCC", 23, palette.paper)}
        ${label(242, 352, "React", 23, palette.acid)}
        ${label(449, 352, "uSchedule", 23, palette.paper)}
        <path d="M110 345h88m139 0h70" stroke="${palette.paper}" stroke-opacity=".5"/>`;
    }
    case "asics":
      return `${surface("#e5e8de")}${smallLabel("CONTENT VARIES / THE PATTERN HOLDS")}
        ${label(30, 105, "Contentstack", 17)}
        ${label(30, 161, "Contact.", 40)}
        ${label(30, 207, "Warranty.", 40)}
        <path d="M30 242h197m-12-10 12 10-12 10" fill="none" stroke="${palette.ink}"/>
        <rect x="285" y="69" width="319" height="214" fill="${palette.acid}"/>
        ${label(308, 103, "SHARED FIELDS", 12, palette.ink, 'letter-spacing="1"')}
        ${["Name", "Email", "Message"].map((name, index) => `${label(308, 147 + index * 49, name, 24)}${rule(308, 162 + index * 49, 580, 162 + index * 49, "#8b9c55")}`).join("")}
        <rect y="312" width="634" height="64" fill="${palette.ink}"/>
        ${label(28, 351, "Next.js + Material UI", 22, palette.paper)}
        ${label(606, 351, "Shared validation", 18, palette.acid, 'text-anchor="end"')}`;
    case "ugg":
      return `${surface("#e5e8de")}${smallLabel("DECKERS / SHARED COMMERCE FEATURES")}
        <rect x="28" y="81" width="166" height="219" fill="${palette.acid}"/>
        ${label(49, 180, "SFRA", 42)}
        ${label(49, 211, "Shared platform", 15)}
        <path d="M194 190h47M241 110v160m0-160h34m-34 80h34m-34 80h34" fill="none" stroke="${palette.ink}"/>
        ${label(294, 119, "StoreConnect pickup", 25)}
        ${label(294, 199, "Back-in-stock notifications", 23)}
        ${label(294, 279, "TerraCycle features", 25)}
        ${rule(28, 325, 606, 325)}
        ${label(28, 353, "Reusable implementation across the Deckers portfolio.", 16)}`;
    case "prana":
      return `${surface("#e5e8de")}
        <rect x="317" width="317" height="310" fill="${palette.acid}"/>
        ${label(28, 36, "CUSTOMER EXPERIENCE", 12, palette.ink, 'letter-spacing="1"')}
        ${label(345, 36, "PUBLISHING + TESTING", 12, palette.ink, 'letter-spacing="1"')}
        ${label(28, 111, "For the", 45)}${label(28, 159, "shopper.", 45)}
        ${label(345, 111, "Behind", 45)}${label(345, 159, "the page.", 45)}
        ${label(28, 221, "Shopping tools", 20)}${label(28, 252, "Fit guides + editorial", 20)}
        ${label(345, 221, "AEM publishing tools", 20)}${label(345, 252, "Optimizely experiments", 20)}
        <rect y="310" width="634" height="66" fill="${palette.ink}"/>
        ${label(28, 351, "SFRA", 23, palette.acid)}
        ${label(606, 351, "A shared commerce foundation", 19, palette.paper, 'text-anchor="end"')}`;
    case "disney":
      return `${surface("#e5e8de")}
        <rect x="317" width="317" height="376" fill="${palette.ink}"/>
        ${label(28, 37, "THE INTERFACE", 12, palette.ink, 'letter-spacing="1"')}
        ${label(344, 37, "THE INTEGRATION", 12, palette.paper, 'letter-spacing="1"')}
        ${label(28, 107, "SFRA", 42)}${label(28, 141, "Reusable components", 21)}
        <rect x="28" y="183" width="258" height="29" fill="${palette.ink}"/>
        <rect x="28" y="229" width="194" height="29" fill="${palette.acid}"/>
        <rect x="28" y="275" width="230" height="29" fill="${palette.ink}"/>
        ${label(344, 107, "Apple Pay", 42, palette.paper)}
        ${label(344, 164, "Requests", 22, palette.paper)}
        <path d="M344 190h238m-15-12 15 12-15 12M582 227H344m15-12-15 12 15 12" fill="none" stroke="${palette.acid}" stroke-width="2"/>
        ${label(582, 263, "Responses", 22, palette.paper, 'text-anchor="end"')}
        ${label(28, 348, "Shared frontend standards", 16)}
        ${label(344, 348, "Validated with Postman", 17, palette.acid)}`;
    case "there-is-a-light":
      return `${surface("#e5e8de")}
        ${smallLabel("PAYLOAD CMS / CONTENT MODELS")}
        ${["Programs", "Reports", "Profiles", "Testimonials"].map((name, index) => `${label(29, 100 + index * 56, String(index + 1).padStart(2, "0"), 12, palette.muted)}${label(65, 103 + index * 56, name, 29)}${rule(28, 117 + index * 56, 291, 117 + index * 56)}`).join("")}
        <rect x="317" y="0" width="317" height="311" fill="${palette.acid}"/>
        ${label(345, 36, "NEXT.JS", 12, palette.ink, 'letter-spacing="1"')}
        ${label(345, 125, "Public", 56)}${label(345, 184, "stories.", 56)}
        <path d="M346 257h229m-19-19 19 19-19 19" fill="none" stroke="${palette.ink}" stroke-width="2"/>
        <rect y="311" width="634" height="65" fill="${palette.ink}"/>
        ${label(28, 351, "Applications / Video submissions / Donations", 21, palette.paper)}`;
    case "sackcloth":
      return `${surface("#e5e8de")}${smallLabel("REUSABLE PUBLISHING SECTIONS")}
        <rect x="29" y="74" width="229" height="198" fill="${palette.paper}" stroke="${palette.ink}"/>
        ${label(49, 106, "01", 12)}${label(49, 167, "Product.", 37)}${label(49, 196, "Shopping", 15)}
        <rect x="197" y="113" width="231" height="198" fill="${palette.acid}" stroke="${palette.ink}"/>
        ${label(217, 145, "02", 12)}${label(217, 206, "Story.", 37)}${label(217, 235, "Room for editorial", 15)}
        <rect x="367" y="153" width="238" height="180" fill="${palette.ink}"/>
        ${label(387, 185, "03", 12, palette.paper)}${label(387, 246, "Mission.", 37, palette.paper)}${label(387, 275, "The local-impact message", 15, palette.paper)}
        ${label(28, 355, "Shopify / Liquid + JavaScript", 18)}`;
    default:
      throw new Error(`No vector illustration defined for ${id}`);
  }
}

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
    if (!project || !study)
      throw new Error(`Missing project content for ${id}`);
    const source = projectPresentation[id].hero;
    let artifact;
    if (id === "groove-motive") {
      const screenshot = await sharp(path.join(root, "public", source))
        .resize({
          width: 1280,
          height: 800,
          fit: "inside",
          withoutEnlargement: true,
        })
        .jpeg({ quality: 90, chromaSubsampling: "4:4:4" })
        .toBuffer();
      artifact = `<rect width="634" height="376" fill="${palette.ink}"/><image x="16" y="16" width="602" height="344" preserveAspectRatio="xMidYMid meet" xlink:href="data:image/jpeg;base64,${screenshot.toString("base64")}"/>`;
    } else {
      artifact = illustratedWork(id);
    }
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
  <desc>Project sharing card for Dillon Marinez. The editable text uses the embedded portfolio typeface. ${id === "groove-motive" ? `The embedded screenshot is the approved project hero: ${escapeXml(source)}.` : "The vector illustration summarizes the project contribution; it does not reproduce a client interface or architecture."}</desc>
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
    <g transform="translate(510 158)">${artifact}</g>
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
  console.log(
    `Generated ${generated.length} editable masters and 1200×630 PNGs.`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
