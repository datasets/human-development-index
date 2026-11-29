// Downloads the UNDP HDR 2025 composite indices time series, its metadata,
// and the terms-of-use and downloads pages into archive/.
// Run from the dataset root: node scripts/fetch.mjs
import { writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";

const UA = "datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)";
const FILES = [
  ["HDR25_Composite_indices_complete_time_series.csv", "https://hdr.undp.org/sites/default/files/2025_HDR/HDR25_Composite_indices_complete_time_series.csv"],
  ["HDR25_Composite_indices_metadata.xlsx", "https://hdr.undp.org/sites/default/files/2025_HDR/HDR25_Composite_indices_metadata.xlsx"],
  ["terms-use.html", "https://hdr.undp.org/terms-use"],
  ["documentation-and-downloads.html", "https://hdr.undp.org/data-center/documentation-and-downloads"],
];

for (const [name, url] of FILES) {
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(`archive/${name}`, buf);
  console.log(name, buf.length, createHash("sha256").update(buf).digest("hex"));
}
