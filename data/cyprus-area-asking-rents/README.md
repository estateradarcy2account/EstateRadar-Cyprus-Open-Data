# Cyprus Asking Rents per Square Metre by Area

Median monthly asking rent per square metre of long-term rental homes listed on EstateRadar, by area.

| | |
|---|---|
| Canonical page | https://estateradar.cy/en/radar |
| Analysis | [EstateRadar by Synrea](https://estateradar.cy) |
| Source | Long-term rental listings in EstateRadar's own listings base, published only as aggregates. |
| Updated | 2026-12-23 |
| Observation period | 2026-12-23 |
| Geography | Agios Athanasios, Limassol; Agios Tychonas, Limassol; Germasogeia, Limassol; Kato Polemidia, Limassol; Mesa Geitonia, Limassol; Parekklisia, Limassol; Chloraka, Paphos; Universal, Paphos |
| Sample | 135 (homes behind the medians of the published areas) |
| Price basis | Asking prices. No transaction prices |
| Reliability | low. Most areas have fewer than 20 homes for rent. |
| Method | `er-area-asking-rent-sqm@1`, https://github.com/estateradarcy2account/EstateRadar-Cyprus-Open-Data/blob/main/docs/METHODOLOGY.md#asking-rents |
| Status | Active, one row per area and date |
| Files | [CSV](cyprus-area-asking-rents.csv), [JSON](cyprus-area-asking-rents.json) |

## Method

Rent divided by internal area for every home for long-term rent with both figures, then the median per area, rounded to a whole euro. Commercial premises and listings without a stated type are excluded. An area needs at least 8 such homes. Reliability is medium from 20 homes, otherwise low.

## Limitations

- Asking rents of listed homes, not rents agreed in contracts.
- Small samples: with 8 to 19 homes one building can move the median.
- One date only. It shows no trend.
- Areas missing from the file have too few listings. Their rent is unknown, not zero.
- Do not divide these rents by sale prices to state a rental yield: the homes for rent and for sale are different homes.

## Data

| as_of | city | area | median_asking_rent_eur_per_sqm_month | rent_listings | sample_size | reliability |
|---|---|---|---|---|---|---|
| 2026-12-23 | Limassol | Agios Athanasios | 17 | 19 | 19 | low |
| 2026-12-23 | Limassol | Agios Tychonas | 26 | 8 | 8 | low |
| 2026-12-23 | Limassol | Germasogeia | 22 | 56 | 56 | medium |
| 2026-12-23 | Limassol | Kato Polemidia | 13 | 9 | 9 | low |
| 2026-12-23 | Limassol | Mesa Geitonia | 17 | 10 | 10 | low |
| 2026-12-23 | Limassol | Parekklisia | 24 | 13 | 13 | low |
| 2026-12-23 | Paphos | Chloraka | 25 | 12 | 12 | low |
| 2026-12-23 | Paphos | Universal | 27 | 8 | 8 | low |

Source: EstateRadar by Synrea, https://estateradar.cy, CC BY 4.0
