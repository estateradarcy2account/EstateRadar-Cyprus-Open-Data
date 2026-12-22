# Cyprus New-Build Asking-Price Index, September to November 2026

Monthly like-for-like index of asking prices of off-plan and under-construction homes in Cyprus. Closed historical series: it is not extended.

| | |
|---|---|
| Canonical page | https://estateradar.cy/en/market-reports/new-build-price-index |
| Analysis | [EstateRadar by Synrea](https://estateradar.cy) |
| Source | Asking prices of new-build listings recorded daily by EstateRadar in 2026, published only as aggregates. |
| Updated | 2026-12-16 |
| Observation period | 2026-09 to 2026-11 |
| Geography | Cyprus; Larnaca; Limassol; Paphos |
| Sample | 1328 (distinct homes in the latest national month) |
| Price basis | Asking prices. No transaction prices |
| Reliability | low. Three months only, and many listings kept the price they were first uploaded with. |
| Method | `er-newbuild-asking-index@1`, https://estateradar.cy/en/market-reports/new-build-price-index#methodology |
| Status | Closed series, not extended |
| Files | [CSV](cyprus-new-build-price-index.csv), [JSON](cyprus-new-build-price-index.json) |

## Method

Groups are city x property type x bedrooms x construction stage. A group needs at least 8 homes a day and 14 days in a month. A month of a group is the median of its daily medians. The monthly change is the mean log change of the same groups in both months, weighted by homes, then chained from 100. A month is published from 5 groups and 100 homes nationally, 3 groups and 50 homes for a city.

## Limitations

- Asking prices of listed homes, not transaction prices and not valuations.
- Limassol and Larnaca show 0.0% in every month. This can mean that listings were not repriced; it is not evidence of a flat market.
- Moves of 1 to 2 percent over a period this short can be noise.
- The sample is what EstateRadar listed, not the whole market. There is no Nicosia or Famagusta series, because their samples did not pass the publication rules.
- Do not chain this index to figures of the current market report: they use a different catalogue.

## Data

| geography_level | geography | metric | month | index | month_on_month_pct | matched_groups | matched_properties | excluded_groups | base_month | reliability |
|---|---|---|---|---|---|---|---|---|---|---|
| country | Cyprus | median_price | 2026-09 | 100 |  | 34 | 1322 | 0 | 2026-09 | low |
| country | Cyprus | median_price | 2026-10 | 100.3 | 0.3 | 34 | 1323 | 0 | 2026-09 | low |
| country | Cyprus | median_price | 2026-11 | 100.8 | 0.5 | 34 | 1328 | 0 | 2026-09 | low |
| country | Cyprus | median_price_per_sqm | 2026-09 | 100 |  | 34 | 1322 | 0 | 2026-09 | low |
| country | Cyprus | median_price_per_sqm | 2026-10 | 100.2 | 0.2 | 34 | 1323 | 0 | 2026-09 | low |
| country | Cyprus | median_price_per_sqm | 2026-11 | 100 | -0.2 | 34 | 1328 | 0 | 2026-09 | low |
| city | Larnaca | median_price | 2026-09 | 100 |  | 7 | 173 | 0 | 2026-09 | low |
| city | Larnaca | median_price | 2026-10 | 100 | 0 | 7 | 173 | 0 | 2026-09 | low |
| city | Larnaca | median_price | 2026-11 | 100 | 0 | 7 | 173 | 0 | 2026-09 | low |
| city | Larnaca | median_price_per_sqm | 2026-09 | 100 |  | 7 | 173 | 0 | 2026-09 | low |
| city | Larnaca | median_price_per_sqm | 2026-10 | 100 | 0 | 7 | 173 | 0 | 2026-09 | low |
| city | Larnaca | median_price_per_sqm | 2026-11 | 100 | 0 | 7 | 173 | 0 | 2026-09 | low |
| city | Limassol | median_price | 2026-09 | 100 |  | 9 | 671 | 0 | 2026-09 | low |
| city | Limassol | median_price | 2026-10 | 100 | 0 | 9 | 671 | 0 | 2026-09 | low |
| city | Limassol | median_price | 2026-11 | 100 | 0 | 9 | 671 | 0 | 2026-09 | low |
| city | Limassol | median_price_per_sqm | 2026-09 | 100 |  | 9 | 671 | 0 | 2026-09 | low |
| city | Limassol | median_price_per_sqm | 2026-10 | 100 | 0 | 9 | 671 | 0 | 2026-09 | low |
| city | Limassol | median_price_per_sqm | 2026-11 | 100 | 0 | 9 | 671 | 0 | 2026-09 | low |
| city | Paphos | median_price | 2026-09 | 100 |  | 9 | 327 | 0 | 2026-09 | low |
| city | Paphos | median_price | 2026-10 | 99.6 | -0.4 | 9 | 328 | 0 | 2026-09 | low |
| city | Paphos | median_price | 2026-11 | 100.4 | 0.8 | 9 | 333 | 0 | 2026-09 | low |
| city | Paphos | median_price_per_sqm | 2026-09 | 100 |  | 9 | 327 | 0 | 2026-09 | low |
| city | Paphos | median_price_per_sqm | 2026-10 | 99.7 | -0.3 | 9 | 328 | 0 | 2026-09 | low |
| city | Paphos | median_price_per_sqm | 2026-11 | 98.2 | -1.5 | 9 | 333 | 0 | 2026-09 | low |

Source: EstateRadar by Synrea, https://estateradar.cy, CC BY 4.0
