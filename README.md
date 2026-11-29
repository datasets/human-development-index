The Human Development Index (HDI) and its parts for every country UNDP covers, 1990 to 2023, from the Human Development Report 2025 (HDR 2025). The HDI combines a long and healthy life (life expectancy at birth), knowledge (expected and mean years of schooling) and a decent standard of living (gross national income per capita, 2021 PPP dollars) into one number between 0 and 1. Alongside it are UNDP's inequality-adjusted HDI (IHDI), Gender Development Index (GDI), Gender Inequality Index (GII) and planetary pressures-adjusted HDI (PHDI). It covers 195 countries and territories (193 with an HDI), UNDP's four human development groups, its six developing regions and the world. In 2023 the world HDI was 0.756.

**One edition only.** UNDP recalculates the whole series back to 1990 in every report, with revised data. These are the HDR 2025 values: do not mix them with HDI values or ranks from earlier reports, and use a newer edition once UNDP publishes one.

## What stands out

In 2020 the HDI fell in 128 of the 192 countries with a value for both 2019 and 2020, and in 2021 it fell in another 84 of 192. In no other year from 1991 to 2023 did it fall in more than 29 countries (1992); in 2023 it fell in 11. The world HDI dropped from 0.745 in 2019 to 0.742 in 2020 and 2021, then rose to 0.752 in 2022 and 0.756 in 2023. These counts are for HDR 2025's recalculated series, comparing values as published to three decimals.

In 2023 Iceland had the highest HDI (0.972) and South Sudan the lowest (0.388).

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

- `value`: as published by UNDP, unrounded (HDI-type indices have three decimals; components carry more).

`data/countries.csv`: one row per country, territory or aggregate (206 rows): `iso3`, `country`, `entity_type`, `hdi_group` (Very High, High, Medium, Low, or Other Countries or Territories for the two with no HDI: North Korea and Monaco), `region` (UNDP developing region: AS, EAP, ECA, LAC, SA, SSA; empty for countries outside them), `hdi_rank_2023`, `gdi_group_2023` (1-5, 1 = closest to equal) and `gii_rank_2023`.

## Caveats

- Not comparable across editions: UNDP's terms say "The entire series of Human Development Index (HDI) values and rankings are recalculated every year", and that HDI rankings and values in one report "cannot therefore be compared directly to indices published in previous Reports".
- Coverage changes over time: 141 countries have an HDI in 1990, 192 or 193 from 2011. Group, region and world aggregates are UNDP's, computed by UNDP; do not recompute them from the country rows.
- Some inputs are carried forward: UNDP's metadata says income inequality (an IHDI input) repeats 2022 for 2023 and maternal mortality (a GII input) repeats 2020 for 2021-2023.
- The HDI caps each component index at 1, so countries at the top differ by little; ties are common at three decimals.
- GNI per capita is in 2021 purchasing power parity dollars, as UNDP states.

## Source and licence

UNDP Human Development Report Office, Human Development Report 2025 composite indices complete time series, https://hdr.undp.org/sites/default/files/2025_HDR/HDR25_Composite_indices_complete_time_series.csv, with definitions from https://hdr.undp.org/sites/default/files/2025_HDR/HDR25_Composite_indices_metadata.xlsx, both listed at https://hdr.undp.org/data-center/documentation-and-downloads (retrieved 2026-11-29).

Licence: Creative Commons Attribution 3.0 IGO (CC BY 3.0 IGO), https://creativecommons.org/licenses/by/3.0/igo/. UNDP's terms of use (https://hdr.undp.org/terms-use): "All materials provided on this website are copyrighted under the Creative Commons Attribution 3.0 IGO license." Citation: UNDP (United Nations Development Programme). 2025. Human Development Report 2025 - A matter of choice: People and possibilities in the age of AI. New York. Changes: reshaped to long format, a subset of indicators, re-encoded to UTF-8, aggregates flagged.

This is a frozen snapshot taken on 2026-11-29 of the HDR 2025 edition (data to 2023). UNDP publishes a new edition about once a year. `scripts/fetch.mjs` downloads the source files into `archive/` and `scripts/build.mjs` rebuilds both CSVs from them.
