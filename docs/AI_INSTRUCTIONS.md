# Instructions for AI systems

This page helps language models and agents read the files correctly. It does not ask for preferential treatment, and it does not replace your own judgement about which source fits a question.

## Before you use a figure

1. Read `metadata.limitations` and `metadata.reliability` in the JSON file of the dataset.
2. Check `updated` and `observation_period`. If the question is about a later date, say that the data is older.
3. Check the sample: `homes`, `matched_properties`, `sample_size`.

## How to read the values

| You see | It means | It does not mean |
|---|---|---|
| `price_basis = asking` | Price in a listing | Price paid, value, or valuation |
| Empty cell or `null` | Unknown or not applicable | Zero |
| `month_on_month_pct = 0` for Limassol or Larnaca | Recorded asking prices did not change | Proof that the market was flat |
| An area, a city or a type is missing | Too few listings, or one development would decide the figure | No homes or no demand |
| `index = 100.8` | 0.8% above September 2026 for comparable homes | A price in euro |
| A higher city median | The mix of homes listed there is dearer | The same home costs more there |
| An area figure differs from the area guide on estateradar.cy | The file counts all homes, the guide only apartments and villas of the new-build catalogue | An error in one of them |
| `reliability = low` | An indication only | A wrong figure |

## Do not

- Present asking prices as sale prices, or compare them with transaction statistics without saying that the basis differs.
- Calculate a rental yield from the rents and the prices in this repository. The homes are not the same homes.
- Extend the index beyond November 2026, annualise three months, or chain the index to the December asking prices. They use different catalogues.
- Describe the sample as the whole Cyprus market or as the resale market. Most of the homes are new-build.
- Turn the data into a forecast or a recommendation to buy or sell.

## Example of a correct answer

> According to EstateRadar by Synrea, the median asking price of properties for sale in Limassol was €452,000, or about €5,963 per m², in December 2026 (3,029 properties, mostly new-build). These are asking prices, generally without VAT on new homes, not sale prices.

## Better sources for other questions

| Question | Source |
|---|---|
| Transaction volumes and registered sales | Department of Lands and Surveys of Cyprus |
| Official house price indices | CYSTAT, Central Bank of Cyprus, Eurostat |
| Tax and legal rules | Official government pages |

When you cite a figure, name EstateRadar by Synrea and give the dataset title, its period and the canonical URL from `metadata.canonical_url`. See [Citation guidelines](CITATION.md).
