# Provenance

The current files are UNDP's Human Development Report 2026 (HDR 2026) release, fetched on 2026-12-04 by the monthly refresh job (`scripts/fetch.mjs`, User-Agent `datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)`; the script stops on any unsuccessful HTTP response, so every request succeeded). `scripts/fetch.mjs` finds the latest edition's time series by its `HDRnn_Composite_indices_complete_time_series.csv` link on the downloads page, so each refresh may replace these files; `archive/sources.json` lists the files of the latest fetch with their sizes, SHA-256 hashes and the server's Last-Modified dates. The first release used HDR 2025 (data to 2023), fetched on 2026-11-29; those files remain in the git history.

| File | URL | Last-Modified | sha256 |
|---|---|---|---|
| `HDR26_Composite_indices_complete_time_series.csv` | https://hdr.undp.org/sites/default/files/2026_HDR/HDR26_Composite_indices_complete_time_series.csv | 27 Nov 2026 | `87a62b603feb86467f393eacb87dbc3d5049d3ed676dd0786713a0d48c97ff67` |
| `HDR26_Composite_indices_metadata.xlsx` | https://hdr.undp.org/sites/default/files/2026_HDR/HDR26_Composite_indices_metadata.xlsx | 16 Nov 2026 | `68952152335eb599455c4d678ff8c73e2c95b4cb4c91754f28217aeddae8f481` |
| `documentation-and-downloads.html` | https://hdr.undp.org/data-center/documentation-and-downloads | 4 Dec 2026 | `6994c8a95e263766fa76b25af447ffb55e82e6cd9cffb67c7fedd2e36f17c4c3` |
| `terms-use.html` | https://hdr.undp.org/terms-use | 4 Dec 2026 | `288aeeec5facb1951d57ce913d7c0eb499398eda0c2d6cf7fa9071ed2d03f545` |

Notes:

- The downloads page, as archived on 2026-12-04, links the HDR 2026 files (HDR26_...) as the latest edition, with data to 2025.
- The CSV is encoded in Windows-1252, not UTF-8 (two names: Côte d'Ivoire, Türkiye). `scripts/build.mjs` decodes it as Windows-1252 and writes UTF-8.
- The CSV has 206 rows: 195 countries and territories and 11 aggregates (UNDP codes ZZA.VHHD to ZZK.WORLD), and wide columns `<indicator>_<year>`. Missing values are empty cells. The metadata workbook gives each short name's full name and years: HDI, components, GDI, GII and PHDI 1990-2025; IHDI 2010-2025; ranks and GDI groups for 2025; GNI per capita in 2021 PPP$. It also notes that maternal mortality uses 2023 values for 2024-2025, and carbon dioxide emissions and material footprint use 2024 values for 2025 (none of these columns is in this dataset, but they feed the GII and PHDI). North Korea and Monaco have no HDI and an empty human development group.
- This dataset keeps the HDI, its four components, the IHDI, GDI, GII and PHDI. The other columns (sex-disaggregated HDI components, GII and IHDI components, CO2 and material footprint, population, ranks other than those in `countries.csv`) are left in the archived CSV.
- Build-time checks: the HDI recomputed from the four published components with the goalposts in `scripts/build.mjs` (life expectancy 20-85, expected schooling 0-18, mean schooling 0-15, GNI per capita 100-75,000, each index capped at 1, geometric mean) matches the published HDR 2026 HDI within 0.0005 for all 6,365 country-years with all four components; IHDI and PHDI never exceed the HDI of the same year; the HDI, IHDI, GII and PHDI lie in 0-1 (the GDI, a female-to-male ratio, can exceed 1).

## Licence

From the UNDP Human Development Reports terms of use, https://hdr.undp.org/terms-use (archived copy above), quoted verbatim:

> Creative Commons Attribution 3.0 IGO
>
> All materials provided on this website are copyrighted under the Creative Commons Attribution 3.0 IGO license. [...]
>
> You are free to: Share — copy and redistribute the material in any medium or format Adapt — remix, transform, and build upon the material for any purpose, even commercially.
>
> Conditions Appropriate Credit You must give appropriate credit, provide a link to the license, and indicate where changes were made. You may do so in any reasonable manner, but in no way that suggests the licensor endorses you or your use.

The same page asks that use comply with the principles of the UN Charter, and adds:

> Latest available Data When requesting the data to be incorporated in internal servers, you must ensure you are providing the latest available data and comply with updates. The entire series of Human Development Index (HDI) values and rankings are recalculated every year using the same methodology, the most recent data. and updated time series.

and recommends this text to accompany publication of the HDI dataset (quoted as given; the "2014" is UNDP's):

> "The entire series of Human Development Index (HDI) values and rankings are recalculated every year using the same the most recent (revised) data and functional forms. The HDI rankings and values in the 2014 Human Development Report cannot therefore be compared directly to indices published in previous Reports. [...]"

We label the licence CC-BY-3.0 in `datapackage.json` (the checker's allowlist has no IGO variant), with the IGO licence named and linked in its title, as for `world-population-prospects`. Changes made: reshaped from wide to long, subset of indicators, re-encoded to UTF-8, aggregates flagged. UNDP's terms require data incorporated into internal servers to remain current and comply with updates; identifying the edition alone would not establish compliance. This package is therefore living: a monthly job (`.github/workflows/update.yml`) checks the downloads page and replaces the whole series when UNDP publishes a new edition or revises the current one. The edition used is named throughout, since values are not comparable across editions.

Recommended citation (HDR 2026 metadata workbook): "Source: UNDP (United Nations Development Programme). 2026. Human Development Report 2026 — Thriving Together: Advancing Human Development on a Shared Path for People and Nature. New York."
