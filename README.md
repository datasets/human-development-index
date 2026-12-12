In 2020 human development went backwards in two out of three countries, the only year since 1990 that the world's score fell. UNDP's Human Development Index, which combines life expectancy, schooling and income into one score from 0 to 1, with its parts and related inequality and gender indices, for 193 countries from 1990 to 2025.

## Coverage and sources

The Human Development Index (HDI) and its parts for every country UNDP covers, 1990 to 2023, from the Human Development Report 2025 (HDR 2025). The HDI combines a long and healthy life (life expectancy at birth), knowledge (expected and mean years of schooling) and a decent standard of living (gross national income per capita, 2021 PPP dollars) into one number between 0 and 1. Alongside it are UNDP's inequality-adjusted HDI (IHDI), Gender Development Index (GDI), Gender Inequality Index (GII) and planetary pressures-adjusted HDI (PHDI). It covers 195 countries and territories (193 with an HDI), UNDP's four human development groups, its six developing regions and the world. In 2023 the world HDI was 0.756.

**One edition at a time.** UNDP recalculates the whole series back to 1990 in every report, with revised data. These are the HDR 2025 values: do not mix them with HDI values or ranks from other reports. When UNDP publishes a new edition, this dataset replaces the whole series with it.

## What stands out

In 2020 the HDI fell in 129 of the 192 countries with a value for both 2019 and 2020, and in 2021 it fell in 76. In no other year from 1991 to 2025 did it fall in more than 38 countries (2009); in 2025 it fell in 7. The world HDI dropped from 0.744 in 2019 to 0.741 in 2020, its only fall since 1990, and reached 0.764 in 2025. A decline means a strictly lower published HDI at three-decimal precision than in the preceding year. Counts include only countries and territories with values in both years and exclude aggregates. All comparisons use HDR 2026's recalculated series; do not compare values or ranks across editions.

In 2025 Iceland had the highest HDI (0.975) and South Sudan the lowest (0.41).

## Data

`data/hdi.csv`: one row per country (or aggregate), indicator and year with a published value (51,089 rows). Missing country-years have no row.

- `iso3`: ISO 3166-1 alpha-3 code; aggregates use UNDP's codes (ZZA.VHHD, ..., ZZK.WORLD).
- `country`: UNDP's name, e.g. "Korea (Republic of)".
- `entity_type`: `country` (country or territory), `hdi_group`, `region` or `world`. Filter to `country` before counting or ranking.
- `year`: 1990-2023.
- `indicator`, with UNDP's short name in brackets:

| indicator | Meaning | Unit | Years |
|---|---|---|---|
| `hdi` (hdi) | Human Development Index | 0-1 | 1990-2023 |
| `life_expectancy` (le) | Life expectancy at birth | years | 1990-2023 |
| `expected_years_schooling` (eys) | Expected years of schooling | years | 1990-2023 |
| `mean_years_schooling` (mys) | Mean years of schooling | years | 1990-2023 |
| `gni_per_capita` (gnipc) | Gross national income per capita | 2021 PPP $ | 1990-2023 |
| `ihdi` (ihdi) | Inequality-adjusted HDI | 0-1 | 2010-2023 |
| `gdi` (gdi) | Gender Development Index: female HDI / male HDI | ratio | 1990-2023 |
| `gii` (gii) | Gender Inequality Index (higher = more unequal) | 0-1 | 1990-2023 |
| `phdi` (phdi) | Planetary pressures-adjusted HDI | 0-1 | 1990-2023 |

- `value`: copied at UNDP's published precision, without additional rounding (HDI-type indices have three decimals; components carry more). Indicator years do not necessarily identify the observation year of every underlying input; see the caveats below.

`data/countries.csv`: one row per country, territory or aggregate (206 rows): `iso3`, `country`, `entity_type`, `hdi_group` (Very High, High, Medium, Low, or Other Countries or Territories for the two with no HDI: North Korea and Monaco), `region` (UNDP developing region: AS, EAP, ECA, LAC, SA, SSA; empty for countries outside them), `rank_year` (the latest year in the edition, 2023 in HDR 2025), and for that year `hdi_rank`, `gdi_group` (1-5, 1 = closest to equal) and `gii_rank` (these three are empty for aggregates).

## Caveats

- Not comparable across editions: UNDP's terms say "The entire series of Human Development Index (HDI) values and rankings are recalculated every year", and that HDI rankings and values in one report "cannot therefore be compared directly to indices published in previous Reports".
- Coverage changes over time: 141 countries have an HDI in 1990, 192 or 193 from 2011. Group, region and world aggregates are UNDP's, computed by UNDP; do not recompute them from the country rows.
- Some inputs are carried forward: UNDP's metadata says income inequality (an IHDI input) repeats 2022 for 2023 and maternal mortality (a GII input) repeats 2020 for 2021-2023.
- These are UNDP's published statistical series and derived indices; some inputs are estimated or carried forward, rather than independently observed in the labelled year.
- Published HDI values have three-decimal precision, so small differences can disappear at the displayed precision and countries can share a published value.
- GNI per capita is in 2021 purchasing power parity dollars, as UNDP states.

## Source and licence

UNDP Human Development Report Office, Human Development Report 2025 composite indices complete time series, https://hdr.undp.org/sites/default/files/2025_HDR/HDR25_Composite_indices_complete_time_series.csv, with definitions from https://hdr.undp.org/sites/default/files/2025_HDR/HDR25_Composite_indices_metadata.xlsx, both listed at https://hdr.undp.org/data-center/documentation-and-downloads (retrieved 2026-11-29).

Licence: Creative Commons Attribution 3.0 IGO (CC BY 3.0 IGO), https://creativecommons.org/licenses/by/3.0/igo/. UNDP's terms of use (https://hdr.undp.org/terms-use): "All materials provided on this website are copyrighted under the Creative Commons Attribution 3.0 IGO license." Citation: UNDP (United Nations Development Programme). 2025. Human Development Report 2025 - A matter of choice: People and possibilities in the age of AI. New York. Changes: reshaped to long format, a subset of indicators, re-encoded to UTF-8, aggregates flagged.

This is a living dataset, updated annually: it is refreshed for each new UNDP Human Development Report edition (about once a year) and for revisions within an edition. A monthly job (`.github/workflows/update.yml`) checks UNDP's downloads page for the latest composite indices time series, replaces the complete recalculated series and rebuilds both CSVs, committing only when the data change; a new edition also opens an issue to update this README, the promotion pack and the metadata. Earlier editions remain in the git history. The current edition is HDR 2025, covering 1990-2023, retrieved on 2026-11-29. `scripts/fetch.mjs` downloads the source files into `archive/` (listed with their hashes in `archive/sources.json`) and `scripts/build.mjs` rebuilds both CSVs from them.
