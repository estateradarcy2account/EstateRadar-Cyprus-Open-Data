# Methodology

[Русская версия](METHODOLOGY.ru.md)

## Principles

1. **Asking prices only.** Every figure comes from listings. Prices agreed in contracts are not in the data, and the two are never mixed. Each row carries `price_basis = asking`.
2. **Medians, not averages.** A few very expensive homes do not move a median much.
3. **Sample size next to the figure.** A figure with too small a sample is left out, not estimated.
4. **Unknown is not zero.** Missing values stay empty.
5. **Nothing is extrapolated.** There are no backfilled months and no forecasts.
6. **Only aggregates.** The files contain no listing, project, developer, agent or person.

## Sources

Sale figures combine two sources shown on EstateRadar: a third-party catalogue of new-build homes, release of 7 December 2026, and EstateRadar's own listings base, read on 23 December 2026. Rents come only from the own listings base. The price index uses new-build listings that EstateRadar recorded daily in autumn 2026, a different set of listings.

New-build asking prices are generally quoted without VAT.

## Reliability

| Level | Meaning |
|---|---|
| high | At least 100 homes, at least 12 months of observations, and listings that are repriced regularly. No dataset has this level today |
| medium | At least 20 homes, and no known defect that could change the conclusion |
| low | A smaller sample, a short period for a time series, or a known defect. Use as an indication only |

## One development does not set a figure

A figure is left out when more than 50% of the homes behind it belong to one development, or when leaving out any one development moves the median by more than 25%. It would describe that development, not the place. The rule applies to asking prices since version 0.1.1. A median per square metre that fails it stays empty; a row whose median price fails it is left out. EstateRadar uses the same rule on its own pages.

## Asking prices

Method `market-report-v1`. Every property counts once. The most extreme 1% of prices at each end is limited before the median is taken. A row needs at least 20 properties. The rule on one development above applies to every row by city, type, stage or number of bedrooms. Price per square metre uses internal area and excludes land. Price bands count properties and have no median.

## Asking prices by area

Method `er-area-asking-price-sqm@1`. The asking price of each home is divided by its internal area. The figure is the median of the area, rounded to a whole euro. An area needs at least 8 such homes in at least two developments. `sample_size` is the number of homes behind the median.

Homes only: land, commercial premises and listings without a stated type are left out. If one development supplies 40% to 50% of the homes, the row is marked low. Above 50% there is no figure, see the rule on one development.

Areas follow the EstateRadar area guides. They are not official administrative boundaries. A home whose listing names only the city is placed by the locations of its neighbours, so a new listing can move a development to another area.

## Asking rents

Method `er-area-asking-rent-sqm@1`. The monthly asking rent of each home for long-term rent is divided by its internal area. The figure is the median of the area, rounded to a whole euro. An area needs at least 8 such homes. Commercial premises and listings without a stated type are left out. All sizes and furnishing levels are mixed, and small flats usually ask more per square metre than large ones.

## Why figures on EstateRadar can differ

| Where | What is counted | Compare with |
|---|---|---|
| Market report and `cyprus-asking-prices` | All properties for sale. Country and city rows include commercial premises; price per square metre excludes land; the extreme 1% at each end is limited | Each other. They are the same figures |
| Radar areas | The same method as the two datasets by area since the calculation of 22 December 2026. Earlier Radar figures also included commercial premises | The datasets by area, on the same date |
| Area guides | Apartments and villas of the new-build catalogue only. No penthouses, townhouses or own listings | Other area guides only. Agios Tychonas: €7,684 in the guide, €7,670 in the dataset |
| Price index | Matched groups of off-plan and under-construction homes, September to November 2026, from another set of listings | Nothing else. It is an index, not a price level |

## New-build price index

Method `er-newbuild-asking-index@1`. It shows how the asking prices of comparable new homes moved from month to month.

1. Homes for sale in euro that are off-plan or under construction are grouped by city, property type, number of bedrooms and construction stage.
2. Each day the median asking price of a group is recorded, if the group has at least 8 homes.
3. The value of a group for a month is the median of its daily medians. The group needs at least 14 days of records in that month.
4. The monthly change is the mean logarithmic change of the groups present in both months, weighted by the number of homes. A group that moved above +50% or below −33% is treated as a data break and left out.
5. A month is published from 5 groups and 100 homes nationally, and from 3 groups and 50 homes for a city.
6. The index starts at 100 and chains the monthly changes.

New, more expensive listings do not raise the index by themselves, because like is compared with like.

The series covers September to November 2026 and is closed. Reliability is low: the period is short, and many listings kept the price they were first uploaded with. That is the likely reason for the 0.0% in Limassol and Larnaca.

## What the data cannot tell you

- The price at which a home was sold or rented.
- The state of the whole market: the sample is what EstateRadar lists, and new-build homes are over-represented.
- The value of a particular home.
- The future direction of prices.
