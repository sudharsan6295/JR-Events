#!/usr/bin/env node
/* Keeps the header and footer identical on every page of the JR Events site.

   Edit the header or footer in site/index.html only, then run:
       node tools/sync-partials.mjs          copy them to every other page
       node tools/sync-partials.mjs --check  report pages that are out of step (exit 1), change nothing

   Per page it keeps:
     - aria-current="page" on the nav link for that page (none on 404 and privacy)
     - the page's own header button (<div class="header-cta">), e.g. "WhatsApp us" on contact
     - root-relative links (/contact.html) in 404.html, which can be served from any folder
   No dependencies: plain Node 18+. */
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const SITE = join(dirname(fileURLToPath(import.meta.url)), "..", "site");
const SOURCE = "index.html";
const check = process.argv.includes("--check");

const HEADER = /<header class="site-header">[\s\S]*?<\/header>/;
const FOOTER = /<footer class="site-footer">[\s\S]*?<\/footer>/;
const CTA = /<div class="header-cta">[\s\S]*?<\/div>/;

const src = readFileSync(join(SITE, SOURCE), "utf8");
const header = src.match(HEADER)?.[0].replace(/ aria-current="page"/g, "");
const footer = src.match(FOOTER)?.[0];
if (!header || !footer) { console.error(`Header or footer not found in ${SOURCE}`); process.exit(2); }

const rootRelative = html => html.replace(/(href|src)="(?!https?:|#|mailto:|tel:|\/)([^"]+)"/g, '$1="/$2"');

let stale = 0;
for (const file of readdirSync(SITE).filter(f => f.endsWith(".html")).sort()) {
  const page = readFileSync(join(SITE, file), "utf8");
  const oldHeader = page.match(HEADER)?.[0], oldFooter = page.match(FOOTER)?.[0];
  if (!oldHeader || !oldFooter) { console.warn(`skip ${file}: no site header/footer`); continue; }

  let h = header.replace(`<a href="${file}">`, `<a href="${file}" aria-current="page">`);
  const ownCta = oldHeader.match(CTA)?.[0];
  if (ownCta) h = h.replace(CTA, () => ownCta);
  let f = footer;
  if (file === "404.html") { h = rootRelative(h); f = rootRelative(f); }

  const eol = page.includes("\r\n") ? "\r\n" : "\n";           // keep the page's own line endings
  const fix = s => s.replace(/\r?\n/g, eol);
  const next = page.replace(HEADER, () => fix(h)).replace(FOOTER, () => fix(f));
  if (next === page) continue;
  stale++;
  if (check) console.log(`out of step: ${file}`);
  else { writeFileSync(join(SITE, file), next); console.log(`updated: ${file}`); }
}
if (check && stale) process.exit(1);
if (!stale) console.log("All pages match index.html.");
