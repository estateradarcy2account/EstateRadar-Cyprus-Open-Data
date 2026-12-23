# Data dictionary

Generated from the schemas in [datapackage.json](../datapackage.json). An empty cell means unknown or not applicable, never zero.

## Cyprus Asking Prices by City, Property Type and Construction Stage

File: `data/cyprus-asking-prices/cyprus-asking-prices.csv`. One row per `as_of`, `section`, `segment`.

| Column | Type | Can be empty | Description |
|---|---|---|---|
| `as_of` | date | no | Date of the calculation |
| `section` | string | no | How homes are grouped |
| `segment` | string | no | The group: a city, a type, a stage, a number of bedrooms or a price band in euro (lt200 is under 200,000; 200to350 is 200,000 to 350,000; gte1m is 1,000,000 and above) |
| `median_asking_price_eur` | number | yes | Median asking price, euro. Empty in price bands |
| `p25_asking_price_eur` | number | yes | 25th percentile of asking prices, euro. Empty in price bands |
| `p75_asking_price_eur` | number | yes | 75th percentile of asking prices, euro. Empty in price bands |
| `median_asking_price_eur_per_sqm` | number | yes | Median asking price per square metre of internal area, euro. Empty in price bands and where one development would decide the figure. Empty is not zero |
| `homes` | integer | no | Distinct properties in the group; outside the property type and bedroom rows this includes commercial premises |
| `homes_with_area` | integer | yes | Properties that also state an internal area. Empty in price bands |
| `share_of_homes` | number | yes | Share of all properties, 0 to 1. Only in price bands |
| `price_basis` | string | no | Always asking |
| `reliability` | string | no | low, medium or high; see the methodology |

## Cyprus Asking Prices per Square Metre by Area

File: `data/cyprus-area-asking-prices/cyprus-area-asking-prices.csv`. One row per `as_of`, `city`, `area`.

| Column | Type | Can be empty | Description |
|---|---|---|---|
| `as_of` | date | no | Date of the calculation |
| `city` | string | no | City |
| `area` | string | no | Area as named on EstateRadar; not an official administrative boundary |
| `median_asking_price_eur_per_sqm` | number | no | Median asking price, euro per square metre of internal area |
| `sale_listings` | integer | no | Homes for sale in the area on that date, without commercial premises, land and listings of unstated type |
| `sample_size` | integer | no | Homes with both price and internal area: the median is calculated from them |
| `price_basis` | string | no | Always asking |
| `reliability` | string | no | low, medium or high; see the methodology |
| `url` | string | no | EstateRadar page of the area |

## Cyprus Asking Rents per Square Metre by Area

File: `data/cyprus-area-asking-rents/cyprus-area-asking-rents.csv`. One row per `as_of`, `city`, `area`.

| Column | Type | Can be empty | Description |
|---|---|---|---|
| `as_of` | date | no | Date of the calculation |
| `city` | string | no | City |
| `area` | string | no | Area as named on EstateRadar; not an official administrative boundary |
| `median_asking_rent_eur_per_sqm_month` | number | no | Median asking rent, euro per square metre of internal area per month |
| `rent_listings` | integer | no | Homes for rent in the area on that date, without commercial premises and listings of unstated type |
| `sample_size` | integer | no | Homes with both rent and internal area: the median is calculated from them |
| `price_basis` | string | no | Always asking |
| `reliability` | string | no | low, medium or high; see the methodology |
| `url` | string | no | EstateRadar page of the area |

## Cyprus New-Build Asking-Price Index, September to November 2026

File: `data/cyprus-new-build-price-index/cyprus-new-build-price-index.csv`. One row per `geography_level`, `geography`, `metric`, `month`.

| Column | Type | Can be empty | Description |
|---|---|---|---|
| `geography_level` | string | no | country or city |
| `geography` | string | no | Cyprus, or a city as named on EstateRadar |
| `metric` | string | no | What the index follows: the median asking price, or the median asking price per square metre |
| `month` | yearmonth | no | Calendar month, YYYY-MM |
| `index` | number | no | Index value, first published month = 100 |
| `month_on_month_pct` | number | yes | Change on the previous month, percent. Empty in the base month: there is nothing to compare with. Empty is not zero |
| `matched_groups` | integer | no | Groups of comparable homes behind the value |
| `matched_properties` | integer | no | Homes behind the value |
| `excluded_groups` | integer | no | Groups left out as data breaks (change above +50% or below -33%) |
| `base_month` | yearmonth | no | Month in which the index equals 100 |
| `price_basis` | string | no | Always asking: no transaction prices are used |
| `reliability` | string | no | low, medium or high; see the methodology |
