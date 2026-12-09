#!/usr/bin/env node
/**
 * Preserve the decoded pixels in supplied PNG/JPEG screenshots as full-resolution
 * lossless WebP masters. No resizing, cropping, or added lossy encoding.
 * Run from any directory: node scripts/prepare-case-images.cjs
 */
const fs = require("node:fs/promises");
const path = require("node:path");
const crypto = require("node:crypto");
const vm = require("node:vm");
const ts = require("typescript");
const sharp = require("sharp");

const root = path.resolve(__dirname, "..");
const manifestPath = path.join(root, "src/app/image-manifest.ts");

async function main() {
  const source = await fs.readFile(manifestPath, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  });
  const context = { exports: {} };
  vm.runInNewContext(outputText, context, { timeout: 1000 });
  const manifest = context.exports.imageManifest;
  const entries = Object.entries(manifest).filter(([original]) =>
    /\.(png|jpe?g)$/i.test(original),
  );
  const results = [];
  let cursor = 0;
  await fs.mkdir(path.join(root, "public/images/cases"), { recursive: true });

  // Bound concurrent encodes so large source captures do not spike memory use.
  await Promise.all(
    Array.from({ length: 3 }, async () => {
      while (cursor < entries.length) {
        const [original, previous] = entries[cursor++];
        const originalBytes = await fs.readFile(
          path.join(root, "public", original),
        );
        const previousBytes = await fs.stat(
          path.join(root, "public", previous.src),
        );
        const metadata = await sharp(originalBytes).metadata();
        const expectedFormat = /\.png$/i.test(original) ? "png" : "jpeg";
        if (
          metadata.format !== expectedFormat ||
          !metadata.width ||
          !metadata.height
        ) {
          throw new Error(
            `Expected a decodable ${expectedFormat} screenshot: ${original}`,
          );
        }
        const hash = crypto
          .createHash("sha256")
          .update(originalBytes)
          .digest("hex")
          .slice(0, 10);
        const stem = original
          .replace(/^\//, "")
          .replace(/\.(png|jpe?g)$/i, "")
          .replaceAll("/", "-");
        const destination = `/images/cases/${stem}-${hash}-master.webp`;
        const output = await sharp(originalBytes)
          .webp({ lossless: true, effort: 6 })
          .toBuffer();
        const rendered = await sharp(output).metadata();
        if (
          rendered.width !== metadata.width ||
          rendered.height !== metadata.height
        ) {
          throw new Error(
            `Unexpected pixel dimensions while encoding ${original}`,
          );
        }
        await fs.writeFile(path.join(root, "public", destination), output);
        manifest[original] = {
          src: destination,
          width: metadata.width,
          height: metadata.height,
        };
        results.push({
          original,
          width: metadata.width,
          height: metadata.height,
          originalBytes: originalBytes.length,
          previousBytes: previousBytes.size,
          masterBytes: output.length,
        });
      }
    }),
  );

  const header = `/** Full-resolution lossless masters of the original screenshot pixels.\n * Generated entries: node scripts/prepare-case-images.cjs\n * Originals remain available for full-resolution inspection. */\n`;
  const declaration =
    "export const imageManifest: Record<string, { src: string; width: number; height: number }> = ";
  await fs.writeFile(
    manifestPath,
    header + declaration + JSON.stringify(manifest, null, 2) + ";\n",
  );
  const totals = results.reduce(
    (sum, row) => ({
      originalBytes: sum.originalBytes + row.originalBytes,
      previousBytes: sum.previousBytes + row.previousBytes,
      masterBytes: sum.masterBytes + row.masterBytes,
    }),
    { originalBytes: 0, previousBytes: 0, masterBytes: 0 },
  );
  console.log(
    JSON.stringify(
      {
        encoded: results.length,
        retainedOtherEntries: Object.keys(manifest).length - results.length,
        totals,
        images: results.sort((a, b) => a.original.localeCompare(b.original)),
      },
      null,
      2,
    ),
  );
}
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
