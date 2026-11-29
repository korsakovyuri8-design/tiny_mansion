# The calculator and the country pages, as they stood on 29 November 2026

The site was rebuilt on 29 November 2026 as a single page: what we build,
that the format works elsewhere, and a form. These came off:

| Route | What it was |
| --- | --- |
| `/calculator/` | Country, place, one or two seasons, demand, pitch and unit price, with every figure editable and labelled fact or assumption |
| `/countries/` | The four countries with a year of two seasons beside each |
| `/country/georgia/`, `/azerbaijan/`, `/uzbekistan/`, `/armenia/` | Cocktail prices, season lengths, tax, pitch costs, red flags |
| `/method/` | Sources, what is excluded, how the day is counted |
| `/bars/`, `/bars/spec/`, `/bars/permits/` | The unit overview, the specification and the permits page |
| `/bar/bar-draft/`, `/bar/bar-espresso/` | The two unit pages with their galleries |
| `/salons/`, `/salons/economics/` | The salon line and its economics |
| `/about/` | The team and the company |
| `/enquiry/` | The enquiry form, now on the home page |

**`src-index-before.html`** is the complete source as it was. **`data.json`**
is every figure the calculator ran on, each labelled fact or assumption,
with its sources in `meta`. **`gen_data.py`** wrote it into the page and
**`model.mjs`** drove the shipped calculator against the owner's reference
results: seven payback figures to the tenth, four annual figures to within a
third of a percent.

The arithmetic, if it is ever wanted again:

```
margin a drink = 0.75 x cocktail x (1 - cogs - acquiring - tax) - consumables
profit a day   = drinks x margin - labour - running - pitch
two seasons    = water + mountain - one move
payback        = unit price / (season or year)
```

**The translations were not deleted.** `lang/ru.js`, `lang/sr.js` and
`lang/tr.js` still carry every string of every removed page in all three
languages, so a restored page comes back translated.

`model.mjs` beside this file left `checks/` with the calculator, and
`checks/all.mjs` no longer lists it. `data.json` and `gen_data.py` left the
repository root the same day: nothing on the site counts with them any more,
and `build.mjs` no longer copies the file to `/public-data.json`.

The Montenegro side of the site is archived separately in
`archive/montenegro-2026-11/`.
