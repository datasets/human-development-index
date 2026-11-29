// Finds the latest Human Development Report composite indices time series on
// UNDP's downloads page and downloads it, its metadata workbook, the downloads
// page and the terms of use into archive/, recording each file in
// archive/sources.json. A new edition (e.g. HDR26_...) is picked up
// automatically: the highest HDRnn edition linked on the page wins.
// Run from the dataset root: node scripts/fetch.mjs
// Detection only, on a saved page: node scripts/fetch.mjs --detect <page.html>
import { readFileSync, writeFileSync, readdirSync, unlinkSync } from "node:fs";
import { createHash } from "node:crypto";

const UA = "datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)";
const BASE = "https://hdr.undp.org";
const DOWNLOADS = `${BASE}/data-center/documentation-and-downloads`;
const TERMS = `${BASE}/terms-use`;

/** Latest edition's time-series CSV and metadata workbook linked from the downloads page. */
function detect(html) {
  const re = /href="((?:https:\/\/hdr\.undp\.org)?\/sites\/default\/files\/[^"]*?\/HDR(\d{2})_Composite_indices_complete_time_series\.csv)"/g;
  const found = [...html.matchAll(re)].map((m) => ({ url: new URL(m[1], BASE).href, edition: +m[2] }));
  if (!found.length) throw new Error("no HDRnn_Composite_indices_complete_time_series.csv link on the downloads page");
  const latest = found.sort((a, b) => b.edition - a.edition)[0];
  const csv = latest.url;
  const metadata = csv.replace(/_complete_time_series\.csv$/, "_metadata.xlsx");
  return { edition: `HDR ${2000 + latest.edition}`, csv, metadata };
}

async function get(url) {
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return { buf: Buffer.from(await res.arrayBuffer()), lastModified: res.headers.get("last-modified") };
}

if (process.argv[2] === "--detect") {
  console.log(JSON.stringify(detect(readFileSync(process.argv[3], "utf8"))));
} else {
  const page = await get(DOWNLOADS);
  const { edition, csv, metadata } = detect(page.buf.toString("utf8"));
  const base = (u) => u.split("/").at(-1);
  // Drop files from any other edition so archive/ holds only the current one.
  for (const f of readdirSync("archive")) {
    if (/^HDR\d{2}_Composite_indices_/.test(f) && f !== base(csv) && f !== base(metadata)) unlinkSync(`archive/${f}`);
  }
  const files = [];
  const save = (name, url, { buf, lastModified }) => {
    writeFileSync(`archive/${name}`, buf);
    files.push({ name, url, bytes: buf.length, sha256: createHash("sha256").update(buf).digest("hex"), lastModified });
    console.log(name, buf.length);
  };
  save(base(csv), csv, await get(csv));
  save(base(metadata), metadata, await get(metadata));
  save("documentation-and-downloads.html", DOWNLOADS, page);
  save("terms-use.html", TERMS, await get(TERMS));
  writeFileSync("archive/sources.json", JSON.stringify({ edition, retrieved: new Date().toISOString().slice(0, 10), files }, null, 2) + "\n");
}
