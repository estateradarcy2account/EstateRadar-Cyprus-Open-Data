# EstateRadar Cyprus Open Data

Aggregated statistics of **asking prices and asking rents** on the Cyprus property market, with sample sizes, method and limitations. Analysis and publication: [EstateRadar by Synrea](https://estateradar.cy/en).

[Русская версия](README.ru.md)

> These are asking prices, not transaction prices. Nothing here is a valuation, a forecast or investment advice.

## Datasets

| Dataset | Period | Sample | Reliability | Files | Canonical page |
|---|---|---|---|---|---|
| [Asking prices by city, type and construction stage](data/cyprus-asking-prices/README.md) | 7 to 23 December 2026 | 6,351 properties | medium | [CSV](data/cyprus-asking-prices/cyprus-asking-prices.csv), [JSON](data/cyprus-asking-prices/cyprus-asking-prices.json) | [Market report](https://estateradar.cy/en/market-reports) |
| [Asking prices per m² by area](data/cyprus-area-asking-prices/README.md) | 7 to 23 December 2026 | 2,716 homes | medium, 2 of 16 areas low | [CSV](data/cyprus-area-asking-prices/cyprus-area-asking-prices.csv), [JSON](data/cyprus-area-asking-prices/cyprus-area-asking-prices.json) | [Areas](https://estateradar.cy/en/areas) |
| [Asking rents per m² by area](data/cyprus-area-asking-rents/README.md) | 23 December 2026 | 135 homes | low, Germasogeia medium | [CSV](data/cyprus-area-asking-rents/cyprus-area-asking-rents.csv), [JSON](data/cyprus-area-asking-rents/cyprus-area-asking-rents.json) | [Radar](https://estateradar.cy/en/radar) |
| [New-build asking-price index](data/cyprus-new-build-price-index/README.md) | September to November 2026, closed | 1,328 homes in November | low | [CSV](data/cyprus-new-build-price-index/cyprus-new-build-price-index.csv), [JSON](data/cyprus-new-build-price-index/cyprus-new-build-price-index.json) | [Price index](https://estateradar.cy/en/market-reports/new-build-price-index) |

[datapackage.json](datapackage.json) describes every file and column in the [Data Package](https://datapackage.org/) format.

### Not published

| Topic | Why |
|---|---|
| Rental yields | Homes for rent and homes for sale in our sample are different homes. A yield from them would be misleading |
| Commercial property by city or type | Only one national row passes our rules, and it mixes offices, shops and other premises |
| Transaction prices | EstateRadar does not hold them. Official figures come from the Department of Lands and Surveys, CYSTAT and the Central Bank of Cyprus |

## Use it

```python
import pandas as pd
prices = pd.read_csv("data/cyprus-asking-prices/cyprus-asking-prices.csv")
print(prices.query("section == 'city'")[["segment", "median_asking_price_eur", "median_asking_price_eur_per_sqm", "homes"]])
```

**Updates:** at most once a month, by hand, and only when the source data changed. Every update is a new version in the [changelog](CHANGELOG.md).

An empty cell means **unknown or not applicable**. It never means zero. A figure that one development would decide is left out, see the [methodology](docs/METHODOLOGY.md#one-development-does-not-set-a-figure).

## Documentation

- [Methodology](docs/METHODOLOGY.md): how the figures are made and what "reliability" means
- [Data dictionary](docs/DATA_DICTIONARY.md): every column
- [AI instructions](docs/AI_INSTRUCTIONS.md): how language models should read these files
- [Citation guidelines](docs/CITATION.md)
- [Changelog](CHANGELOG.md): versions and corrections

## Licence

Data and documentation: [CC BY 4.0](LICENSE). You may use them for any purpose, commercial included, if you credit **EstateRadar by Synrea**, link to [estateradar.cy](https://estateradar.cy) and say what you changed. Scripts: [MIT](LICENSE-CODE).

> Source: EstateRadar by Synrea, https://estateradar.cy, CC BY 4.0

The licence covers the aggregates in this repository. It does not cover individual listings, source catalogues, photos, texts or the EstateRadar and Synrea names and logos.

## Corrections

Found an error? [Open an issue](https://github.com/estateradarcy2account/EstateRadar-Cyprus-Open-Data/issues) with the file, the row and your source. Corrections are released as a new version and listed in the changelog.
