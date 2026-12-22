# Cyprus Asking Prices per Square Metre by Area

Median asking price per square metre of homes for sale on EstateRadar, by area.

| | |
|---|---|
| Canonical page | https://estateradar.cy/en/areas |
| Analysis | [EstateRadar by Synrea](https://estateradar.cy) |
| Source | Homes for sale shown on EstateRadar: a third-party catalogue of new-build homes and EstateRadar's own listings base, published only as aggregates. |
| Updated | 2026-12-16 |
| Observation period | 2026-12-07 to 2026-12-16 |
| Geography | Ayia Napa, Famagusta; Paralimni, Famagusta; Protaras, Famagusta; Aradippou, Larnaca; Livadia, Larnaca; Mackenzie, Larnaca; Oroklini, Larnaca; Agios Athanasios, Limassol; Agios Tychonas, Limassol; Germasogeia, Limassol; Kato Polemidia, Limassol; Mesa Geitonia, Limassol; Mouttagiaka, Limassol; Parekklisia, Limassol; Ypsonas, Limassol; Zakaki, Limassol; Chloraka, Paphos; Coral Bay, Paphos; Geroskipou, Paphos; Kissonerga, Paphos; Peyia, Paphos; Universal, Paphos |
| Sample | 3732 (sale listings in the published areas) |
| Price basis | Asking prices. No transaction prices |
| Reliability | medium. One date, mostly new-build homes; areas with fewer than 20 listings, or where one development dominates, are marked low. |
| Method | `er-area-asking-price-sqm@1`, https://github.com/estateradarcy2account/EstateRadar-Cyprus-Open-Data/blob/main/docs/METHODOLOGY.md#asking-prices-by-area |
| Status | Active, one row per area and date |
| Files | [CSV](cyprus-area-asking-prices.csv), [JSON](cyprus-area-asking-prices.json) |

## Method

Asking price divided by internal area for every home for sale with both figures, then the median per area, rounded to a whole euro. Land is excluded. An area needs at least 8 such homes in at least two developments. Reliability is medium from 20 homes if no development supplies 40% or more of them, otherwise low.

## Limitations

- Asking prices of listed homes, not transaction prices and not valuations.
- New-build homes are over-represented: the figures do not describe the whole Cyprus market or the resale market.
- New-build asking prices are generally quoted without VAT, so the amount a buyer pays can be higher.
- Calculated on 2026-12-16; the new-build catalogue behind most of the rows is dated 2026-12-07.
- In Mackenzie, Oroklini, Kato Polemidia, Mouttagiaka, Parekklisia one development supplies 40% or more of the catalogue homes and can set the median, so these rows are marked low.
- All homes except land are counted. The area guides on EstateRadar state a median of apartments and villas only, so the two figures can differ, most of all in areas with few homes.
- Areas missing from the file have too few listings. Their price is unknown, not zero.

## Data

| as_of | city | area | median_asking_price_eur_per_sqm | sale_listings | reliability |
|---|---|---|---|---|---|
| 2026-12-16 | Famagusta | Ayia Napa | 11465 | 51 | medium |
| 2026-12-16 | Famagusta | Paralimni | 4112 | 142 | medium |
| 2026-12-16 | Famagusta | Protaras | 4972 | 65 | medium |
| 2026-12-16 | Larnaca | Aradippou | 3119 | 145 | medium |
| 2026-12-16 | Larnaca | Livadia | 4208 | 347 | medium |
| 2026-12-16 | Larnaca | Mackenzie | 5117 | 37 | low |
| 2026-12-16 | Larnaca | Oroklini | 4835 | 36 | low |
| 2026-12-16 | Limassol | Agios Athanasios | 5921 | 530 | medium |
| 2026-12-16 | Limassol | Agios Tychonas | 7670 | 152 | medium |
| 2026-12-16 | Limassol | Germasogeia | 6565 | 625 | medium |
| 2026-12-16 | Limassol | Kato Polemidia | 4596 | 240 | low |
| 2026-12-16 | Limassol | Mesa Geitonia | 6262 | 83 | medium |
| 2026-12-16 | Limassol | Mouttagiaka | 7765 | 48 | low |
| 2026-12-16 | Limassol | Parekklisia | 4000 | 31 | low |
| 2026-12-16 | Limassol | Ypsonas | 3632 | 116 | medium |
| 2026-12-16 | Limassol | Zakaki | 5467 | 176 | medium |
| 2026-12-16 | Paphos | Chloraka | 5179 | 161 | medium |
| 2026-12-16 | Paphos | Coral Bay | 4982 | 61 | medium |
| 2026-12-16 | Paphos | Geroskipou | 5000 | 377 | medium |
| 2026-12-16 | Paphos | Kissonerga | 3806 | 72 | medium |
| 2026-12-16 | Paphos | Peyia | 5556 | 180 | medium |
| 2026-12-16 | Paphos | Universal | 5103 | 57 | medium |

Source: EstateRadar by Synrea, https://estateradar.cy, CC BY 4.0
