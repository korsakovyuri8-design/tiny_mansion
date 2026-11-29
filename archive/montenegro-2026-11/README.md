# The Montenegro side of the site, as it stood on 29 November 2026

The site turned from residences on Montenegrin farms to mobile bars in
Georgia, Azerbaijan, Uzbekistan and Armenia. These pages came off:

| Route | What it was |
| --- | --- |
| `/farms/` | The network page, eight working farms with filters by region |
| `/farm/f-djedovina/` … `/farm/f-ekooaza/` | Eight farm pages |
| `/host/` | The page for farm owners, with its own form |
| `/country/montenegro/`, `/croatia/`, `/greece/`, `/switzerland/` | The four country pages and the deployment timeline |
| the country chooser on the home page | "Choose a country", the same four with their dates |
| `/bars/economics/` | Payback per market at €1,450 an outing |
| `/bars/calculator/` | The menu builder that worked off the same per-outing model |
| `/invest/`, `/invest/en/`, `/invest/sr/`, `/invest/tr/` | Taken off the site pending a rewrite around bars, not deleted |

**`src-index-before.html` is the complete source as it was before the cut.**
Everything above is in it, word for word: the markup of every removed view,
the `DATA` object with the four countries and the eight farms, and the
functions that rendered them. To bring a page back, lift its section and its
render function out of this file and put the route back in `VIEW_PATH` and
`HEAD_META`.

**The translations were not deleted.** `lang/ru.js`, `lang/sr.js` and
`lang/tr.js` still carry every string of every removed page, in all three
languages. That is the expensive part and it is intact: a restored page comes
back translated.

The photographs are untouched in the repository root (`montenegro.jpg`,
`montenegro-north.jpg` and the rest), and git history holds the built pages.

The investor pages are a separate case: `club.py` and `gen_invest.py` are
still in the repository and still work. Running
`python3 gen_invest.py --publish` writes all four pages again; without the
flag the script refuses, so that one absent-minded run does not put the
section back on the live site. They were taken off because they describe the
residence model, €138,000 to €188,000 of entry at a 17% target, while the
site now offers a share of a bar's profit instead.

`invest.mjs` beside this file is the check that read those four pages. It
left `checks/` on 29 November 2026, when the site became one page; put it
back there if the pages ever return.
