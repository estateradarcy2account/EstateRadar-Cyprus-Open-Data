# Cyprus Asking Prices by City, Property Type and Construction Stage

Median asking prices and prices per square metre of homes for sale in Cyprus by city, type, construction stage and apartment bedrooms, with the distribution by price band.

| | |
|---|---|
| Canonical page | https://estateradar.cy/en/market-reports |
| Analysis | [EstateRadar by Synrea](https://estateradar.cy) |
| Source | Homes for sale shown on EstateRadar: a third-party catalogue of new-build homes and EstateRadar's own listings base, published only as aggregates. |
| Updated | 2026-12-23 |
| Observation period | 2026-12-07 to 2026-12-23 |
| Geography | Cyprus; Limassol; Paphos; Larnaca; Nicosia; Famagusta |
| Sample | 6351 (distinct properties for sale) |
| Price basis | Asking prices. No transaction prices |
| Reliability | medium. Large sample, but one date and mostly new-build homes. |
| Method | `market-report-v1`, https://estateradar.cy/en/market-reports#methodology |
| Status | Active, one row per area and date |
| Files | [CSV](cyprus-asking-prices.csv), [JSON](cyprus-asking-prices.json) |

## Method

Every property counts once. The most extreme 1% of prices at each end is limited before the median is taken. A row needs at least 20 properties. A figure that one development decides is left out: more than 50% of the properties, or a move of the median of more than 25% without it. Price per square metre uses internal area and excludes land.

## Limitations

- Asking prices of listed homes, not transaction prices and not valuations.
- New-build homes are over-represented: the figures do not describe the whole Cyprus market or the resale market.
- New-build asking prices are generally quoted without VAT, so the amount a buyer pays can be higher.
- Calculated on 2026-12-23; the new-build catalogue behind most of the rows is dated 2026-12-07.
- City medians mix very different districts and property types. Do not read a difference between cities as a difference for the same home.
- Country, city and stage rows also count commercial premises (206 in total). For homes only, read the property type rows or the dataset by area.
- The commercial row mixes offices, shops and other premises, so it is marked low.

## Data

| as_of | section | segment | median_asking_price_eur | p25_asking_price_eur | p75_asking_price_eur | median_asking_price_eur_per_sqm | homes | homes_with_area | share_of_homes | reliability |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-23 | overall | Cyprus | 435000 | 297000 | 671000 | 5358.76 | 6351 | 6219 |  | medium |
| 2026-12-23 | city | Limassol | 452000 | 316000 | 700000 | 5962.62 | 3029 | 2959 |  | medium |
| 2026-12-23 | city | Paphos | 475000 | 339487.5 | 765000 | 5259.74 | 2032 | 2001 |  | medium |
| 2026-12-23 | city | Larnaca | 300000 | 230000 | 483500 | 3984.92 | 815 | 806 |  | medium |
| 2026-12-23 | city | Nicosia | 235000 | 165000 | 330000 | 3085.94 | 262 | 245 |  | medium |
| 2026-12-23 | city | Famagusta | 613000 | 305000 | 750000 | 4092.26 | 213 | 208 |  | medium |
| 2026-12-23 | property_type | apartment | 371700 | 275000 | 530000 | 5300 | 4663 | 4624 |  | medium |
| 2026-12-23 | property_type | villa | 829350 | 575000 | 1500000 | 5028.28 | 1092 | 1065 |  | medium |
| 2026-12-23 | property_type | penthouse | 559500 | 449250 | 905000 | 6265.63 | 274 | 272 |  | medium |
| 2026-12-23 | property_type | commercial | 610252.5 | 375454 | 1737500 | 6660.76 | 206 | 200 |  | low |
| 2026-12-23 | property_type | townhouse | 417000 | 343625 | 502500 |  | 51 | 51 |  | medium |
| 2026-12-23 | completion_status | off_plan | 380000 | 276000 | 555000 | 5126.74 | 2881 | 2854 |  | medium |
| 2026-12-23 | completion_status | under_construction | 495000 | 328007.25 | 785500 | 5783.46 | 2620 | 2584 |  | medium |
| 2026-12-23 | completion_status | completed | 625000 | 391250 | 1382500 | 5602.08 | 548 | 531 |  | medium |
| 2026-12-23 | apartment_bedrooms | 1 | 269700 | 219000 | 319000 | 5091.56 | 1391 | 1388 |  | medium |
| 2026-12-23 | apartment_bedrooms | 2 | 417000 | 325000 | 540750 | 5211.76 | 2286 | 2281 |  | medium |
| 2026-12-23 | apartment_bedrooms | 3 | 638000 | 463000 | 1029250 | 5912.78 | 692 | 691 |  | medium |
| 2026-12-23 | apartment_bedrooms | 4 | 1625000 | 782500 | 2512500 | 6836.98 | 40 | 39 |  | medium |
| 2026-12-23 | budget_band | lt200 |  |  |  |  | 394 |  | 0.062 | medium |
| 2026-12-23 | budget_band | 200to350 |  |  |  |  | 1863 |  | 0.2933 | medium |
| 2026-12-23 | budget_band | 350to500 |  |  |  |  | 1516 |  | 0.2387 | medium |
| 2026-12-23 | budget_band | 500to1m |  |  |  |  | 1675 |  | 0.2637 | medium |
| 2026-12-23 | budget_band | gte1m |  |  |  |  | 903 |  | 0.1422 | medium |

Source: EstateRadar by Synrea, https://estateradar.cy, CC BY 4.0
