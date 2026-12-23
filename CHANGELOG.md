# Changelog

Versions follow [Semantic Versioning](https://semver.org/). A changed or removed column is a major version, a new dataset or column is a minor version, and a new date or a correction is a patch. Corrections name the rows and the reason. Published versions stay available as releases.

## 0.1.1 (2026-12-23)

Correction. A median that one development decides describes that development, not the place, so it is no longer published: more than 50% of the homes in one development, or a move of the median of more than 25% without any one development. EstateRadar applies the same rule on its pages.

- `cyprus-area-asking-prices`: six rows removed. More than half of the homes in one development: Kato Polemidia, Mackenzie, Oroklini, Parekklisia. One development moves the median too much: Ayia Napa, Kissonerga. Please do not use their figures from 0.1.0.
- `cyprus-asking-prices`: the median per square metre of the `townhouse` row is empty for the same reason. Its median asking price stays.
- All other figures were calculated again on 23 December 2026 and did not change. The rent and index figures did not change either.
- Checked before release: the area figures equal EstateRadar Radar, and the asking-price file equals the CSV on estateradar.cy.

## 0.1.0 (2026-12-23)

- Asking prices by city, type, construction stage, bedrooms and price band, 22 December 2026.
- Asking prices per square metre of homes by area, 22 December 2026, with the exact sample.
- Asking rents per square metre of homes by area, 22 December 2026, with the exact sample.
- New-build asking-price index, September to November 2026 (closed series).
- Checked before release: the medians of all 22 areas and all rents were calculated from the single listings, not copied from a page. The area figures equal EstateRadar Radar and the asking-price file equals the CSV on estateradar.cy, both calculated on 22 December 2026.
