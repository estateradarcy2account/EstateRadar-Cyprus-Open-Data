# Cyprus Asking Prices per Square Metre by Area

Median asking price per square metre of homes for sale on EstateRadar, by area.

| | |
|---|---|
| Canonical page | https://estateradar.cy/en/areas |
| Analysis | [EstateRadar by Synrea](https://estateradar.cy) |
| Source | Homes for sale shown on EstateRadar: a third-party catalogue of new-build homes and EstateRadar's own listings base, published only as aggregates. |
| Updated | 2026-12-22 |
| Observation period | 2026-12-07 to 2026-12-22 |
| Geography | Ayia Napa, Famagusta; Paralimni, Famagusta; Protaras, Famagusta; Aradippou, Larnaca; Livadia, Larnaca; Mackenzie, Larnaca; Oroklini, Larnaca; Agios Athanasios, Limassol; Agios Tychonas, Limassol; Germasogeia, Limassol; Kato Polemidia, Limassol; Mesa Geitonia, Limassol; Mouttagiaka, Limassol; Parekklisia, Limassol; Ypsonas, Limassol; Zakaki, Limassol; Chloraka, Paphos; Coral Bay, Paphos; Geroskipou, Paphos; Kissonerga, Paphos; Peyia, Paphos; Universal, Paphos |
| Sample | 3119 (homes behind the medians of the published areas) |
| Price basis | Asking prices. No transaction prices |
| Reliability | medium. One date, mostly new-build homes; areas with fewer than 20 homes, or where one development dominates, are marked low. |
| Method | `er-area-asking-price-sqm@1`, https://github.com/estateradarcy2account/EstateRadar-Cyprus-Open-Data/blob/main/docs/METHODOLOGY.md#asking-prices-by-area |
| Status | Active, one row per area and date |
| Files | [CSV](cyprus-area-asking-prices.csv), [JSON](cyprus-area-asking-prices.json) |

## Method

Asking price divided by internal area for every home for sale with both figures, then the median per area, rounded to a whole euro. Land, commercial premises and listings without a stated type are excluded. An area needs at least 8 such homes in at least two developments. Reliability is medium from 20 homes if no development supplies 40% or more of them, otherwise low.

## Limitations

- Asking prices of listed homes, not transaction prices and not valuations.
- New-build homes are over-represented: the figures do not describe the whole Cyprus market or the resale market.
- New-build asking prices are generally quoted without VAT, so the amount a buyer pays can be higher.
- Calculated on 2026-12-22; the new-build catalogue behind most of the rows is dated 2026-12-07.
- In Kato Polemidia, Mackenzie, Oroklini, Parekklisia, Universal, Zakaki one development supplies 40% or more of the homes and can set the median, so these rows are marked low.
- Homes only: land, commercial premises and listings without a stated type are left out. The area guides on EstateRadar state a median of apartments and villas from the new-build catalogue only, so the two figures can differ, most of all in areas with few homes.
- Areas missing from the file have too few listings. Their price is unknown, not zero.

## Data

| as_of | city | area | median_asking_price_eur_per_sqm | sale_listings | sample_size | reliability |
|---|---|---|---|---|---|---|
| 2026-12-22 | Famagusta | Ayia Napa | 11465 | 51 | 51 | medium |
| 2026-12-22 | Famagusta | Paralimni | 4167 | 140 | 137 | medium |
| 2026-12-22 | Famagusta | Protaras | 4972 | 65 | 65 | medium |
| 2026-12-22 | Larnaca | Aradippou | 3119 | 144 | 136 | medium |
| 2026-12-22 | Larnaca | Livadia | 3963 | 326 | 235 | medium |
| 2026-12-22 | Larnaca | Mackenzie | 5117 | 37 | 28 | low |
| 2026-12-22 | Larnaca | Oroklini | 4835 | 36 | 25 | low |
| 2026-12-22 | Limassol | Agios Athanasios | 5930 | 520 | 436 | medium |
| 2026-12-22 | Limassol | Agios Tychonas | 7670 | 151 | 121 | medium |
| 2026-12-22 | Limassol | Germasogeia | 6575 | 621 | 511 | medium |
| 2026-12-22 | Limassol | Kato Polemidia | 4596 | 238 | 202 | low |
| 2026-12-22 | Limassol | Mesa Geitonia | 5938 | 64 | 41 | medium |
| 2026-12-22 | Limassol | Mouttagiaka | 7765 | 48 | 38 | medium |
| 2026-12-22 | Limassol | Parekklisia | 4000 | 30 | 25 | low |
| 2026-12-22 | Limassol | Ypsonas | 3653 | 114 | 58 | medium |
| 2026-12-22 | Limassol | Zakaki | 5467 | 174 | 172 | low |
| 2026-12-22 | Paphos | Chloraka | 5179 | 161 | 108 | medium |
| 2026-12-22 | Paphos | Coral Bay | 4982 | 61 | 56 | medium |
| 2026-12-22 | Paphos | Geroskipou | 5100 | 357 | 347 | medium |
| 2026-12-22 | Paphos | Kissonerga | 3806 | 72 | 72 | medium |
| 2026-12-22 | Paphos | Peyia | 5556 | 180 | 171 | medium |
| 2026-12-22 | Paphos | Universal | 5394 | 95 | 84 | low |

Source: EstateRadar by Synrea, https://estateradar.cy, CC BY 4.0
