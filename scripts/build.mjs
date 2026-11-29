// Builds data/hdi.csv (long: country x indicator x year) and data/countries.csv
// from the UNDP Human Development Report composite indices time series that
// scripts/fetch.mjs recorded in archive/sources.json (HDR 2025 at first release).
// Run from the dataset root: node scripts/build.mjs
import { readFileSync, writeFileSync } from "node:fs";

const sources = JSON.parse(readFileSync("archive/sources.json", "utf8"));
const SRC = `archive/${sources.files.find((f) => /_Composite_indices_complete_time_series\.csv$/.test(f.name)).name}`;
// UNDP published the HDR 2025 file in Windows-1252 (Côte d'Ivoire, Türkiye), not
// UTF-8. Use UTF-8 if a later file is valid UTF-8, else Windows-1252.
const raw = readFileSync(SRC);
let text;
try { text = new TextDecoder("utf-8", { fatal: true }).decode(raw); } catch { text = new TextDecoder("windows-1252").decode(raw); }

function parseCSV(s) {
  const rows = []; let row = [], f = "", q = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (q) {
      if (c === '"') { if (s[i + 1] === '"') { f += '"'; i++; } else q = false; }
      else f += c;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(f); f = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && s[i + 1] === "\n") i++;
      row.push(f); rows.push(row); row = []; f = "";
    } else f += c;
  }
  if (f !== "" || row.length) { row.push(f); rows.push(row); }
  return rows.filter(r => r.length > 1 || r[0] !== "");
}

const [header, ...body] = parseCSV(text);
const col = Object.fromEntries(header.map((h, i) => [h, i]));
const recs = body.map(r => { if (r.length !== header.length) throw new Error(`bad row ${r[0]}`); return r; });

// UNDP short name -> our indicator name. Order is the output order.
const INDICATORS = [
  ["hdi", "hdi"],
  ["le", "life_expectancy"],
  ["eys", "expected_years_schooling"],
  ["mys", "mean_years_schooling"],
  ["gnipc", "gni_per_capita"],
  ["ihdi", "ihdi"],
  ["gdi", "gdi"],
  ["gii", "gii"],
  ["phdi", "phdi"],
];

const AGG = {
  "ZZA.VHHD": "hdi_group", "ZZB.HHD": "hdi_group", "ZZC.MHD": "hdi_group", "ZZD.LHD": "hdi_group",
  "ZZE.AS": "region", "ZZF.EAP": "region", "ZZG.ECA": "region", "ZZH.LAC": "region",
  "ZZI.SA": "region", "ZZJ.SSA": "region", "ZZK.WORLD": "world",
};

const years = [...new Set(header.map(h => h.match(/^hdi_(\d{4})$/)?.[1]).filter(Boolean))];
// Ranks and GDI groups are for the latest year in the edition (2023 in HDR 2025).
const rankYear = years.at(-1);
for (const k of [`hdi_rank_${rankYear}`, `gdi_group_${rankYear}`, `gii_rank_${rankYear}`]) if (!(k in col)) throw new Error(`no ${k} column`);
const fail = [];
const countries = [], long = [];
const seen = new Set();

for (const r of recs) {
  const iso3 = r[col.iso3], name = r[col.country];
  if (seen.has(iso3)) fail.push(`duplicate ${iso3}`); seen.add(iso3);
  let type;
  if (/^ZZ/.test(iso3)) { type = AGG[iso3]; if (!type) fail.push(`unknown aggregate ${iso3}`); }
  else if (/^[A-Z]{3}$/.test(iso3)) type = "country";
  else fail.push(`odd iso3 ${iso3}`);
  if (type !== "country" && (r[col.hdicode] || r[col.region])) fail.push(`aggregate with group ${iso3}`);
  countries.push({
    iso3, country: name, entity_type: type,
    hdi_group: r[col.hdicode], region: r[col.region],
    rank_year: rankYear, hdi_rank: r[col[`hdi_rank_${rankYear}`]], gdi_group: r[col[`gdi_group_${rankYear}`]], gii_rank: r[col[`gii_rank_${rankYear}`]],
  });
  for (const [code, ind] of INDICATORS) {
    for (const y of years) {
      const k = `${code}_${y}`;
      if (!(k in col)) continue;
      const v = r[col[k]].trim();
      if (v === "") continue;
      if (!/^-?\d+(\.\d+)?$/.test(v)) fail.push(`non-numeric ${iso3} ${k}=${v}`);
      long.push({ iso3, country: name, entity_type: type, year: y, indicator: ind, value: v });
    }
  }
}

// Checks (build fails on any).
const get = new Map(long.map(x => [`${x.iso3}|${x.indicator}|${x.year}`, +x.value]));
let hdiChecked = 0, hdiMaxDiff = 0;
for (const x of long) {
  const v = +x.value;
  if (["hdi", "ihdi", "gii", "phdi"].includes(x.indicator) && (v < 0 || v > 1)) fail.push(`${x.indicator} out of 0-1 ${x.iso3} ${x.year} ${v}`);
  if (x.indicator === "gdi" && (v <= 0 || v > 2)) fail.push(`gdi odd ${x.iso3} ${x.year} ${v}`);
  if (x.indicator === "life_expectancy" && (v < 10 || v > 95)) fail.push(`le odd ${x.iso3} ${x.year} ${v}`);
  if (x.indicator === "gni_per_capita" && v <= 0) fail.push(`gni odd ${x.iso3} ${x.year}`);
  if (["ihdi", "phdi"].includes(x.indicator)) {
    const h = get.get(`${x.iso3}|hdi|${x.year}`);
    if (h !== undefined && v > h + 1e-9) fail.push(`${x.indicator} above hdi ${x.iso3} ${x.year} ${v}>${h}`);
  }
  // Recompute the HDI from its four components (HDR 2025 technical notes; a
  // new edition that changes the goalposts fails here and needs a review:
  // goalposts LE 20-85, EYS 0-18, MYS 0-15, GNI 100-75,000 2021 PPP$, capped at 1).
  if (x.indicator === "hdi" && x.entity_type === "country") {
    const g = i => get.get(`${x.iso3}|${i}|${x.year}`);
    const le = g("life_expectancy"), eys = g("expected_years_schooling"), mys = g("mean_years_schooling"), gni = g("gni_per_capita");
    if ([le, eys, mys, gni].every(z => z !== undefined)) {
      const cap = z => Math.min(1, z);
      const hi = cap((le - 20) / 65), ei = (cap(eys / 18) + cap(mys / 15)) / 2, ii = cap((Math.log(gni) - Math.log(100)) / (Math.log(75000) - Math.log(100)));
      const d = Math.abs(Math.cbrt(hi * ei * ii) - v);
      hdiChecked++; hdiMaxDiff = Math.max(hdiMaxDiff, d);
      if (d > 0.0015) fail.push(`hdi recompute ${x.iso3} ${x.year}: ${v} vs ${Math.cbrt(hi * ei * ii).toFixed(4)}`);
    }
  }
}
if (fail.length) { console.error(fail.slice(0, 40).join("\n")); console.error(`${fail.length} failures`); process.exit(1); }

const esc = v => (/[",\n]/.test(v) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
const write = (path, rows, cols) => writeFileSync(path, [cols.join(","), ...rows.map(r => cols.map(c => esc(r[c] ?? "")).join(","))].join("\n") + "\n");

write("data/hdi.csv", long, ["iso3", "country", "entity_type", "year", "indicator", "value"]);
write("data/countries.csv", countries, ["iso3", "country", "entity_type", "hdi_group", "region", "rank_year", "hdi_rank", "gdi_group", "gii_rank"]);
console.log(`hdi.csv ${long.length} rows; countries.csv ${countries.length} rows; years ${years[0]}-${years.at(-1)}`);
console.log(`HDI recomputed from components for ${hdiChecked} country-years, max abs difference ${hdiMaxDiff.toFixed(5)}`);
const counts = {}; for (const x of long) counts[x.indicator] = (counts[x.indicator] || 0) + 1; console.log(counts);
