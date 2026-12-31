#!/usr/bin/env node
/**
 * Generate a new static clinic preview folder at /<slug>/index.html
 * from a JSON config file. Zero external dependencies.
 *
 * Usage:
 *   node scripts/new-clinic.mjs path/to/clinic.json
 *   node scripts/new-clinic.mjs path/to/clinic.json custom-slug
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");

const THEME_COLORS = {
  dental: "#0f5c59",
  physiotherapy: "#1d4e6d",
  dermatology: "#2d5a46"
};

function toSlug(input) {
  return String(input || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function escapeAttr(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function main() {
  const configPathArg = process.argv[2];
  const slugArg = process.argv[3];

  if (!configPathArg) {
    console.error("Usage: node scripts/new-clinic.mjs <clinic-config.json> [slug]");
    process.exit(1);
  }

  const resolvedConfigPath = path.resolve(process.cwd(), configPathArg);
  if (!fs.existsSync(resolvedConfigPath)) {
    console.error("Config file not found:", resolvedConfigPath);
    process.exit(1);
  }

  const raw = fs.readFileSync(resolvedConfigPath, "utf8");
  const config = JSON.parse(raw);

  const specialty = String(config.specialty || config.category || "dental").toLowerCase();
  const slug = toSlug(slugArg || config.slug || config.name);

  if (!slug) {
    console.error("Could not determine clinic slug. Add \"slug\" or \"name\" to the JSON file.");
    process.exit(1);
  }

  const outputDir = path.join(repoRoot, slug);
  const outputFile = path.join(outputDir, "index.html");
  const themeColor = THEME_COLORS[specialty] || THEME_COLORS.dental;
  const pageTitle = (config.name || "Clinic") + " | Book on WhatsApp";
  const areaCity = [config.area, config.city].filter(Boolean).join(", ");
  const metaDesc =
    "Book an appointment at " +
    (config.name || "our clinic") +
    (areaCity ? ", " + areaCity : "") +
    ". Pick your treatment, choose a time slot, and confirm directly on WhatsApp.";

  const cleanConfig = { ...config };
  delete cleanConfig.slug;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${escapeAttr(pageTitle)}</title>
  <meta name="description" content="${escapeAttr(metaDesc)}">
  <meta name="theme-color" content="${escapeAttr(themeColor)}">
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='${encodeURIComponent(themeColor)}'/%3E%3Cpath d='M16 8v16M8 16h16' stroke='%23fff' stroke-width='4' stroke-linecap='round'/%3E%3C/svg%3E">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">

  <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
  <link rel="stylesheet" href="../shared/styles.css">
</head>
<body>
  <div id="clinic-app"></div>
  <noscript>
    <div style="max-width:440px;margin:24px auto;padding:16px;font-family:system-ui,sans-serif;">
      Please enable JavaScript to use the quick WhatsApp booking form${cleanConfig.phoneDisplay ? ", or call " + escapeAttr(cleanConfig.phoneDisplay) : ""}.
    </div>
  </noscript>

  <script>
    window.CLINIC_CONFIG = ${JSON.stringify(cleanConfig, null, 2).replace(/<\//g, "<\\/")};
  </script>
  <script src="../shared/presets.js"></script>
  <script src="../shared/booking.js"></script>
</body>
</html>
`;

  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(outputFile, html, "utf8");
  console.log("Created clinic page:", outputFile);
  console.log("GitHub Pages URL: https://odoct.github.io/" + slug + "/");
}

main();
