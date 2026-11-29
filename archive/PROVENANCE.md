# Provenance

All files were fetched on 2026-11-29 by `scripts/fetch.mjs` with the User-Agent `datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)`. The site answered every request with HTTP 200. `scripts/fetch.mjs` finds the latest edition's time series by its `HDRnn_Composite_indices_complete_time_series.csv` link on the downloads page, so each refresh may replace these files; `archive/sources.json` lists the files of the latest fetch with their sizes and SHA-256 hashes. The table below is the first release (HDR 2025).

| File | URL | sha256 |
|---|---|---|
| `HDR25_Composite_indices_complete_time_series.csv` | https://hdr.undp.org/sites/default/files/2025_HDR/HDR25_Composite_indices_complete_time_series.csv | `61ed82e5b66c88dfca8ff9fac775c63981ecab6a254862af97acacc41c143117` |
| `HDR25_Composite_indices_metadata.xlsx` | https://hdr.undp.org/sites/default/files/2025_HDR/HDR25_Composite_indices_metadata.xlsx | `b4128881e81d208aa75920114e1189ca01dcea41c7d8e977732e9342f6de0a8d` |
| `documentation-and-downloads.html` | https://hdr.undp.org/data-center/documentation-and-downloads | `021bca0a5adc2fc1d07f6da10774d51bfbdfbda31afbcafce381d04f3f5e837b` |
| `terms-use.html` | https://hdr.undp.org/terms-use | `a0ed23533cd2d826a2eb1e8989cd2d5563269e26fbe0f4cd02c567829632966e` |

Notes:

- The downloads page links the HDR 2025 files (data to 2023) as the latest edition; the site mentions a forthcoming 2026 report but no 2026 data files were linked on 2026-11-29.
- The CSV is encoded in Windows-1252, not UTF-8 (two names: Côte d'Ivoire, Türkiye). `scripts/build.mjs` decodes it as Windows-1252 and writes UTF-8.
- The CSV has 206 rows: 195 countries and territories and 11 aggregates (UNDP codes ZZA.VHHD to ZZK.WORLD), and wide columns `<indicator>_<year>`. Missing values are empty cells. The metadata workbook gives each short name's full name and years: HDI, components, GDI, GII and PHDI 1990-2023; IHDI 2010-2023; GNI per capita in 2021 PPP$. It also notes that inequality in income uses 2022 values for 2023 and maternal mortality uses 2020 values for 2021-2023 (neither column is in this dataset, but both feed the IHDI and GII).
- This dataset keeps the HDI, its four components, the IHDI, GDI, GII and PHDI. The other columns (sex-disaggregated HDI components, GII and IHDI components, CO2 and material footprint, population, ranks other than those in `countries.csv`) are left in the archived CSV.
- Build-time checks: the HDI recomputed from the four published components with the HDR 2025 goalposts (life expectancy 20-85, expected schooling 0-18, mean schooling 0-15, GNI per capita 100-75,000, each index capped at 1, geometric mean) matches the published HDI within 0.0005 for all 5,940 country-years with all four components; IHDI and PHDI never exceed the HDI of the same year; indices lie in 0-1.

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

Recommended citation (metadata workbook): "Source: UNDP (United Nations Development Programme). 2025. Human Development Report 2025 - A matter of choice: People and possibilities in the age of AI. New York."
