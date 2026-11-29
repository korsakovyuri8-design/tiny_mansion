# Tiny Mansion

The site at [tinymansion.co](https://tinymansion.co). Served by GitHub Pages
from `main`, on the domain named in `CNAME`.

## Where to edit

**`src/index.html`** holds the whole site: markup, styles, data and script.
This is the only page file to edit by hand. The translations live beside it in
`lang/`, one file per language, and the figures in `data.json`.

The site sells **mobile bars, coffee units and salons**: a trailer that works
by the water in summer and in the mountains in winter, in Georgia,
Azerbaijan, Uzbekistan and Armenia. The calculator at `/calculator/` is the
point of the whole thing. The residences, which the site used to be about,
are one block at the foot of the home page and their own pages behind it.

Everything else with an `index.html` in it (`/`, `about/`, `farm/f-pony/`, …)
is **generated**. Editing those files is wasted work: the next build
overwrites them.

Also hand-written:

| File | What it is |
| --- | --- |
| `lang/ru.js` `lang/sr.js` `lang/tr.js` | The dictionaries: Russian, Serbian and Turkish. One file per language, keyed by the English source string. |
| `invest/invest.css` | Styles shared by all four investor pages. The pages themselves are generated, see below. |
| `404.html` | What GitHub Pages serves for an address that does not exist. |
| `analytics.js` | Inert until `SRC` and `ID` are filled in. See the comment at the top of it. |
| `build.mjs` | The build described below. |
| `images.py` | Makes the WebP derivatives that `<picture>` offers. |
| `club.py` | The club offer: what a buyer pays, what the house earns, what the network takes. Run it to see the whole working. |
| `gen_invest.py` | Writes all four investor pages out of `club.py`. Run it after any change there. |
| `bars.py` | The commercial line: build cost from named components, retail at a fixed margin, and payback per market. |
| `gen_bars.py` | Rewrites `/bars/economics/` out of `bars.py`. Replaces the section rather than appending, so it is safe to re-run. |
| `gen_deck.py` | Rewrites the money slides of `deck/deck.html` out of `club.py` and `bars.py`. |
| `data.json` | Every figure the calculator and the country pages count with, each one labelled fact or assumption. The only place they are written. |
| `gen_data.py` | Writes `data.json` into the page between the `data:numbers` markers. |
| `company.json` | The legal entity: name, registered address, tax and registry numbers. The only place they are written. |
| `gen_company.py` | Lays `company.json` out across the site and checks every language has the words for it. |
| `relaunch.py` | Changes the advertised launch quarter everywhere at once. |
| `checks/` | Twenty browser checks that run against the built site. See **The checks** below. |

## Building

After any edit to `src/index.html`:

```
node build.mjs
```

This opens `src/index.html` in a real browser once per address, and writes
what it renders to a static file at that address. It also writes
`sitemap.xml` and `robots.txt` from the same list of addresses.

Commit the generated files along with the source, because GitHub Pages serves what
is in the repository, there is no build step on their side.

Then run the checks:

```
node checks/all.mjs
```

## Why the build exists

Every view lives in one document and the browser swaps between them without
a reload, which is fast. On its own that leaves the whole site sharing one
address: a shared link, a reload and a search engine all get the home page.

The build gives each view a real address that a server answers by itself:
its own file, its own title, description and canonical, while the site
still moves between them in the browser without a reload. Addresses shared
back when the site used `#/` still work; they rewrite themselves to the real
one.

## The calculator, and the figures behind it

`data.json` holds every number: the model constants, the demand levels, the
unit prices, and for each country and each kind of place the cocktail price,
the season length, the tax rate and the fixed costs a day. Each one carries
`src`, **fact** or **assumption**, and the page prints that label beside the
number. A figure with no label is a figure nobody can argue with, which is
the opposite of what this site is for.

```
python3 gen_data.py && node build.mjs      # after any edit to data.json
node checks/model.mjs                      # does the page still agree with the brief
```

`gen_data.py` writes the whole file into `src/index.html` between the
`data:numbers` markers, so the calculator and the country pages read one
object and the build bakes the rendered numbers into static files. A copy
goes to `/public-data.json` so anyone can check the figures without reading
the page source.

**The arithmetic**, in one place in the script, used by the calculator, the
country pages and the home page alike:

```
margin a drink = 0.75 × cocktail × (1 − cogs − acquiring − tax) − consumables
profit a day   = drinks × margin − labour − running costs − pitch
a season       = profit a day × days
two seasons    = water + mountain − one move
payback        = unit price ÷ (season or year)
break-even     = (labour + running + pitch) ÷ margin a drink
```

`fixedPerDay` in `data.json` is the **whole** of the cost side. The
calculator splits it into three editable lines: labour from `labourPerDay`,
a pitch at `defaultVenuePerDay`, and running costs as whatever is left.
Choosing another kind of pitch replaces the pitch line only, which is what
keeps the owner's reference results reproducible on the defaults.

`checks/model.mjs` drives the shipped page, not a copy of the formula: it
clicks the real buttons and reads the real answer. The seven payback figures
match to the tenth and the four annual ones to within a third of a percent,
the difference being rounding in the reference, not in the model.

Two rules the pages are held to and the checks look for: **no figure appears
without its label**, and **the weak case is printed beside the base one**
rather than hidden behind a tab. Payback moves three to ten times across the
demand range, so a page that shows only the base case is selling a daydream.

## The investor pages, off the site for now

**They are not published.** They describe the residence model, €138,000 to
€188,000 of entry at a 17% target, while the site now offers a share of a
bar's profit on quite different terms. They came off on 29 November 2026 and
will come back rewritten around bars. Nothing was deleted: `club.py` and
`gen_invest.py` are untouched, one command writes all four pages again, and
`checks/invest.mjs` switches itself back on as soon as it sees them.

`/invest/` (Russian), `/invest/en/`, `/invest/sr/` and `/invest/tr/` are
**generated**, not hand-written:

```
python3 club.py        # see the model and check it
python3 gen_invest.py  # write all four pages from it
```

All four languages come out of one pass over one model, so no two versions can
drift apart and none can drift from the arithmetic. To change a figure, change
it in `club.py` and re-run. A string is written once for every language at
its own call site, `T(ru=…, en=…, sr=…, tr=…)`; a missing language is a
`KeyError` at generation time rather than an English paragraph on a Serbian
page. The three label tables in `club.py` carry their translations the same
way, as a dict beside the English label. The deck reads the same
model, so `python3 gen_deck.py && node deck/mkpdf.mjs` follows.

### The order the model computes in

This is the part worth understanding before touching `club.py`, because the
order is the whole design:

```
entry   = house price + onboarding fee
payout  = TARGET × entry          (the target, fixed)
share   = payout / revenue        (derived, different per model)
```

It used to run the other way: the owner's share of revenue was the fixed
thing, and the yield fell out of it. That breaks as soon as the price is a
range: at a 30.6% share the €120,000 house returns 17.0% a year and the
€170,000 house returns 14.3%, and a page quoting one number for both is
wrong about one of them. Fixing the target instead and deriving the share
gives 30.6% and 36.5% respectively, and both come out at 17.0%.

Two things follow, and both are on the page rather than hidden:

- **The return is a target, not a promise.** It is reached by sizing the
  share in advance at 75% occupancy. Less revenue, less paid out, and nobody
  tops it up. `break_occ()` in `gen_invest.py` computes where the payment
  eats everything left after costs: 44.2% and 47.9% occupancy. Below that
  the target cannot be met by anything except paying out less.
- **Every return figure is on the entry sum, not the house price.** The
  €18,000 onboarding fee is part of what the buyer pays, so leaving it out
  of the denominator would flatter the yield by two points.

Occupancy is one number for the whole year on purpose: a policy, not a
forecast. The house is not tied to a site, so a farm that does not reach it
is replaced during the season.

The booking commission is a percentage of the rate rather than a figure per
night. It used to be €33.60, which is 12% of €280 and of nothing else; with
two models at two rates it was wrong for one of them.

## The bar economics page

Each component row in `bars.py` is `(english, russian, cheap, dear)`. The
English name is not decoration: `gen_bars.py` puts it in the markup and the
Russian one in the dictionary. When the rows were Russian-only the English
page showed Cyrillic in its own cost tables: a chassis, a glycol chiller and
an espresso machine, in Russian, to a German buyer. Keep both names on the
row: that way they can only drift together with the price.


`/bars/economics/` is generated:

```
python3 bars.py       # see the model
python3 gen_bars.py   # rewrite the page in src/index.html
node build.mjs
```

`gen_bars.py` replaces everything between the `MOBILE BARS: the working`
comment and `ALL FARMS`, and everything in the RU dictionary between the
`Финмодель` and `Мобильные бары` markers. Do not put unrelated dictionary
entries in that range, because it ate a batch once and the entries for the home
page's trade band now live above the first marker for that reason.

## The commercial line

Three pages behind /bars/: `/bars/economics/` is generated by `gen_bars.py`,
`/bars/spec/` and `/bars/permits/` are hand-written views in `src/index.html`
like every other page. They are separate views because the trade buyer reads
them at different moments: what it is, then what it costs, then what the
paperwork is, and because one page carrying all of it was three thousand
words before anyone reached a price.

There is one platform, `PLATFORM` in `src/index.html`: 18 ft, 5.5 m body.
It replaced a 4/6/8 m offering, so anything that names a bar's length is
reading from that constant or from the `inside` list on each unit.

## The mobile salons

`/salons/` and `/salons/economics/` are the second commercial line: a
four-station nail studio and a three-chair barbershop on the same 18 ft
platform as the bars. Both are hand-written views in `src/index.html`.

The one thing worth knowing before editing them: a salon is **off-grid as
standard and the bars are not**, and that is a load argument rather than a
positioning one. An espresso machine and a keg fridge draw continuously, so
those units expect a socket; a salon's load is light and comes in pulses, so
it can carry its own. The recirculating water system is what buys the
budget: 60/80 litre tanks instead of 400/500 saves about 700 kg, which is
what lets the off-grid pack fit under 3,500 kg. Change one of those numbers
and the weight section stops adding up.

`€45,000` for a salon is a **price point, not a derived figure**. The
€66,000 bar and coffee retail comes out of the component model in
`bars.py`; nothing in the repo builds up a salon from parts yet. When a
salon bill of materials exists it belongs in a model file like the others.

The owner's-profit table on `/salons/economics/` deliberately runs three
rows rather than one number. Four technicians on 45% leaves €3,140 a month;
nobody on a share leaves €7,990, but one person cannot work four stations,
so the last row only holds where the others are family or partners. It is
the ceiling of the model, not its expected case, and the caption says so.

## The payback calculator

`/bars/calculator/` lets an operator type their own menu in and get the
payback on a unit. It runs the same sum as `/bars/economics/`: takings,
less what is served, less staff, fuel and running, with the first two
lines coming from their menu instead of our estimate. The cost lines start
at the figures in `bars.py` and are editable.

Two things to keep straight. The published economics are a **hire**: an
organiser pays a fixed fee for the outing and on a draft bar often brings
the stock. The calculator is **the till**: guests buy, the stock is the
operator's. Both are real, they give different paybacks, and the page says
so before the first field.

Everything on the page is composed in script, so the language walk cannot
reach it: `drawCalc()` runs again on a language switch. A seeded menu
follows the language; an edited one never gets overwritten, which is what
`calc.dirty` is for. The menu is kept in `localStorage` under `tm-calc`
and never leaves the browser.

## Type on the narrowest phones

The type scale's lower bound was set against English. Russian words are longer
and «Конфиденциальность» is longer than the whole measure at 320px, so below
340px the scale steps down (`--t-hero`, `--t-display`, `--t-section`). Every
heading also carries `overflow-wrap: break-word` and `hyphens: auto`, which do
nothing until a word genuinely will not fit: the guard for the next long word
rather than a fix for this one. `checks/longword.mjs` is what notices.

## Wide tables on a phone

`.fig` scrolls its table sideways rather than pushing the page, with a
right-hand shade attached to the scroll position so a phone reader can see
there is another column. Right-aligned cells carry a left padding: without
one, two numeric columns side by side touch exactly, which showed up as
fused headers ("ВЫРУЧКАРАСХОДЫ") on the salon economics page.

Where the last columns are the ones that matter, scrolling to reach them is
not good enough. `.fig--cards` turns each row into a card below 620px; the
labels come off `data-label`, which is in `I18N_ATTRS` and so translates
like any other attribute. Only the five-column occupancy table uses it, because a
matrix like the bars payback grid does not card usefully and stays a scroll.

## Adding a farm, a country or a residence

Add the record to `DATA` in `src/index.html` and run the build. Its page,
its entry in `sitemap.xml`, and its title and description all follow from
the record, and there is no second place to update.

## Translation

The site is in four languages: English, Russian, Serbian (Latin) and Turkish.
English is the source. `applyLang()` walks the document and swaps text against
the dictionary of the chosen language, keyed by the English source string. So
**changing an English string means changing its dictionary key too**, in every
language file, or that string stops being translated.

Page titles and descriptions live in `HEAD_META` and go through the same
dictionaries.

### Where the dictionaries live

One file per language in `lang/`, each declaring its own branch of one global:

```
window.DICT = window.DICT || {};
window.DICT.sr = { text: { … }, html: { … } };
```

`text` holds the text nodes and the translated attributes (`placeholder`,
`alt`, `aria-label`, `title`, `data-label`). `html` holds the two headings
whose word order differs enough to need the markup itself.

`build.mjs` copies every file in `lang/` to the site root, so a new language is
a new file there and nothing else: the build picks it up, and the duplicate-key
guard runs over it like the others. Adding it to the switcher is two lines in
`src/index.html`, `LANGS` and a button, plus its number formatting in `NUM` and
its address in `INVEST`.

A bootstrap in `<head>` decides the language before anything paints: a
remembered choice, else the browser's, and for anything but English it pulls
`/{lang}.js` in synchronously, so a Russian, Serbian or Turkish reader never
sees a flash of English. An English reader never downloads a byte of any of
them: 350 KB a page became 209 KB, and 96 KB gzipped became 52 KB. When a
reader clicks another language, `withDict` fetches that file then; if the fetch
fails the page simply stays in English.

The language is not in the address: one URL serves all four and the switch
changes the text, not the path. So the `hreflang` block in `<head>` points
every language at the same address, which is a self-reference rather than a
set of alternatives, and `setHead()` keeps it pointing at whichever view is
open. A crawler is always served the English build. Separate addresses per
language would be the thing to build if the translations ever need to rank on
their own; the investor pages, which are real files, already have them.

`node.__en` keeps the original English on the node, so switching back is
byte-identical rather than a translation of a translation. `routes`, `live`
and `resilient` all assert that round trip, now for each of the three
translations.

### The Turkish i

`text-transform: uppercase` is not the same operation in every language. Under
`lang="tr"` the browser applies Turkish casing, where `i` becomes `İ`, which is
right for Turkish words and wrong for English names: the wordmark came out
`TİNY MANSİON`, the breadcrumb `RESİDENCE 21FT`, the investor table
`GRAND RESİDENCE 24FT`. The fix is `lang="en"` on the name itself, so the
browser knows which language's rules to cap it by. `checks/cyr.mjs` looks for
the dotted capital inside the English names it knows, so a new one is caught
rather than shipped.

A translation is not review: the Serbian and the Turkish were written without
a native reviewer, and the pages that carry legal or regulatory claims
(`/terms/`, `/privacy/`, the permits pages, the residence-permit section of
the investor page) should be read by someone who works in that language
before anyone is asked to rely on them.

A key that looks unused usually is not. Three ways a string reaches the
dictionary without appearing in the markup, all of which have caught me:
it is composed at render time (`${r.specs[2][1]} guests · ${r.specs[3][1]}`
on the residence cards), it is a `HEAD_META` title or description and so
never becomes a text node, or the data writes it escaped (`city:
'Nik\u0161i\u0107'`) while the key is written plainly. Before deleting one,
check that its replacement is actually on the page and run the translation
check, because deleting two "dead" keys turned two Russian cards English, and only
the check noticed. The build runs in English, which is what a crawler reads; a
visitor who switches language gets the translation of the same strings.

## The launch date

The whole site turns on one promise, "first residences deploy Q1 2027",
written out in about a hundred and ten places: markup, dictionary keys,
dictionary values in three languages, the footer, all four investor pages. A
dictionary key is the English string, so editing the English by hand and
forgetting the key silently drops the translation. Hence a script rather than
find-and-replace:

    python3 relaunch.py --check                 # where it stands today
    python3 relaunch.py 2 2027                  # quarter and year, everywhere
    node build.mjs && python3 gen_invest.py     # then rebuild
    node deck/mkpdf.mjs                         # and the pitch PDF

It takes the quarter as a number because every language writes it its own way
and the script builds the forms itself: Russian declines ("I квартал 2027", "в
I квартале 2027", "с I квартала 2027", "I кв. 2027"), Serbian declines and also
abbreviates ("prvi kvartal", "prvog kvartala", "prvom kvartalu", "I kv."), and
Turkish takes both spellings of the number with both suffixes ("2027 ilk
çeyrek", "2027 1. çeyrekte"). Fifteen forms in all, replaced longest first, or
a long form loses its tail to a short one.

An earlier version took the strings by hand and knew only two of the Russian
cases. It missed the other two on the Q3-to-Q1 move and left two English keys
pointing at Russian values a quarter behind, which is what `--check` looks for:
any date on the site that is not the advertised one is printed with its line
and exits non-zero. A round trip is byte-identical, which is the cheapest way
to test the script: move the date and move it back.

`files()` is the list it edits: the source, the generators, the deck, the
unpublished investor draft, and every dictionary in `lang/`. The deck and the
draft are in it because GitHub Pages serves both and both carried the date.
After a run the script rewrites its own `CURRENT`, because forgetting that by
hand is exactly how the forms drifted apart the first time.

A date like this rots without anything breaking: no test fails, and one day
the site is advertising a quarter that has already ended. So `build.mjs`
reads the quarter back out of the source and says so when it is past or
within sixty days of ending.

## Who the site says it is

**`company.json` is the only place the legal entity is written down.** Name,
registered address, tax number, registry number, date of registration and
contact mailbox live there, and `gen_company.py` lays them out across the
site:

```
python3 gen_company.py          # write them out
python3 gen_company.py --check  # compare, change nothing
node build.mjs && python3 gen_invest.py
```

The pieces it owns are fenced off in `src/index.html` with
`<!-- company:about -->`, `company:terms`, `company:privacy`,
`company:footer` and `/* company:ld */`. Editing inside a fence is wasted
work. It also rewrites the registered city in `deck/deck.html` and the
investor draft, `gen_invest.py` reads `company.json` for its own footer, and
`checks/identity.mjs` reads it to know what the pages must say.

This exists because of what happened without it. The company is registered in
**Budva**, and for months every page of the site said Tivat: the About page,
Terms, Privacy, the footer, the structured data, both investor pages, the
deck and the draft. Nine places, one wrong fact, and no check could see it,
because there was nothing to compare a page against. The pitch PDF is built
from `deck.html` and gitignored, so it does not go stale in the repository,
but a copy already sent to someone does: rebuild it with `node deck/mkpdf.mjs`.

The English string is the dictionary key, so a changed registry number
changes the key and the translation silently falls back to English.
`gen_company.py` refuses to finish quietly when that happens: it checks every
string it emits against all three dictionaries and names the ones with no
translation.

`checks/identity.mjs` reads `company.json`, keeps the retired values in
`GONE`, and reads every served page in all four languages: nothing from
`GONE` may survive (Tivat is in that list now), every page that carries legal
detail must carry all of it, every `mailto:` href must equal its own link
text (they are separate strings in the code), and every form must post to the
current address.

What the registry extract does **not** prove is listed in `notConfirmed` in
`company.json`: VAT registration (a PIB is not a VAT number), bank details,
any hospitality or manufacturing licence, insurance on the residences, and
residence permits. The registered activity is 6210, computer programming.
None of that may be claimed on the site without its own evidence.

The mailbox is also the one thing the site says about a third party it cannot
check: `/privacy/` names the mail provider. Confirm that line still describes
the truth whenever the mailbox moves.

## The contact address

`siteMail()` is the only place it is written. Everywhere it appears on the
site is a `<span data-mail></span>` that `initForms()` turns into a link at
boot, which the build then bakes into the static files, so a crawler and a
visitor with no script both get a real address.

The one exception is the `<noscript>` notice, which by definition cannot run
script and spells the address out by hand. Moving to a mailbox on the domain
means those two places and nothing else.

## The deck

`deck/` renders the NTPCG PDF, and its money slides are generated by
`gen_deck.py` from `club.py` and `bars.py`, the same models the site reads.
It had drifted: months after the model became an outright house sale it was
still offering entry from €50,000 into a pool, and running an occupancy
ladder the site does not use. A slide has no test, so nothing caught it.

    python3 gen_deck.py && node deck/mkpdf.mjs

## One rate for the commercial line

€1,610 an outing is the North American figure: what two working operators
publish, converted from dollars. €1,450 is our middle estimate for Europe.
The unit pages used to call €1,610 "the published European rate" and quote
figures from it, while /bars/economics/ modelled €1,450, so the two halves
of the same site answered the same question differently. Everything models
at €1,450 now, and the North American rate appears only as the thing we can
actually cite, above what we model at.

## The checks

`node checks/all.mjs` runs all twenty in turn. Each starts its own static
server and prints its own summary, so a failure is read from the output rather
than an exit code. **Build first**: they read the built pages, not `src/`. The
whole set takes around forty minutes; `devices` and `clip` are most of that.

| | |
| --- | --- |
| `routes` | addresses, the language round-trip, the reveal |
| `links` | internal links and subresources |
| `identity` | company, city, mailbox and the advertised quarter |
| `live` | the calculator, forms, gallery and language switch, actually clicked |
| `resilient` | no JavaScript, no dictionary, back and forward |
| `cyr` `latin` `untranslated` | one language leaking into another |
| `money` | thousands grouped the wrong way round |
| `meta` | titles and descriptions |
| `a11y` | landmarks, focus rings, alt text |
| `contrast` | text against its background |
| `tap` | touch targets against WCAG 2.5.8 |
| `anchors` | in-page anchors clearing the sticky header |
| `clip` `longword` `ovf` `devices` | anything that does not fit the screen |

They need Playwright with Chromium; `checks/pw.mjs` resolves it normally and
falls back to a global install. `checks/srv.mjs` is the shared static server.

Several of them exist because they caught something, and those are worth
knowing about.

`checks/latin.mjs` flags any Latin letter left in the Russian rendering, text
and translated attributes alike, including single words: `11 m²` sat
untranslated on a Russian page for a while, along with three `aria-label`s.
The vocabulary that is meant to stay Latin (Victron, LiFePO₄, PIR, CE, Morsko
dobro, the farm names) is struck out by the shared `KEEP` list in
`checks/keep.mjs`, so **the target is zero**: a new hit is either a missing
dictionary key or a term that belongs on that list. Run against the English
build it reports around 1,245, which is the check proving it is looking.

Letters cannot do that job for Serbian or Turkish, where Latin *is* the
language, so `untranslated.mjs` compares strings instead of scripts. It
snapshots the text nodes and translated attributes of every page in English,
then in each translation, and flags a node that came back identical to the
English and reads as prose. The same `KEEP` list exempts the names that are
supposed to match. That makes it the coverage check for all three
translations, and the reason the dictionaries were built key-for-key against
the English rather than by eye.

`checks/money.mjs` catches thousands grouped the wrong way round. English uses
a comma (`€36,000`), Russian a space (`€36 000`), Serbian and Turkish a dot
(`€36.000`); `calcMoney()` does that in script, but a figure written straight
into markup needs its own dictionary key or it stays comma-grouped in every
translation, which is how the salon economics tables first shipped, with
`€10,770` in a table above prose reading `€10 770`.

`checks/longword.mjs` walks text nodes with a `Range`, not elements. A word
too long for the screen overflows its block while the block's own box stays
put, so an element scan cannot see it: «Конфиденциальность» hung 21px past
the edge of a 320px screen and dragged the whole page sideways. It also has to
stop its clipping walk at `<body>`: `overflow-x: hidden` there does not clip,
it propagates to the viewport, and a check that believes it reports zero while
the page slides. The fix was a type step below 340px, plus `overflow-wrap` and
`hyphens` on headings as the general guard.

`checks/tap.mjs` measures every control at 390px against **WCAG 2.5.8 (AA),
which is 24×24**, not the 44×44 of 2.5.5 (AAA), which on a phone would make
the sticky header eat a third of the screen. It found 46 controls under the
line, the language switch among them at 20×20 on every page. Links inside
prose are exempt: there the line of text is the target, not a button. It also
lists neighbours sitting close together, which is a note rather than a
failure: the four language buttons are 3px apart so the switch still fits a
360px header, and each is 27×26, over the 24×24 minimum, which is what the
success criterion actually asks for.

`checks/clip.mjs` and `checks/longword.mjs` run in all four languages, and
`checks/devices.mjs`, which is most of the suite's running time, runs in
English and Russian only. Russian is the longest of the four: Serbian and
Turkish sit between it and the English, so Russian is the binding case for a
layout, while the per-language overflow checks still read every page in every
language at 320, 360 and 390.

`checks/anchors.mjs` clicks every in-page anchor and checks where it lands
relative to the header. Raising those tap targets made the header eighteen
pixels taller and put seven anchors behind it, because `scroll-margin-top` was
two hand-written numbers. The header now measures itself into `--header-h`
with a `ResizeObserver`, so the numbers left in the stylesheet are only the
fallback for the first paint and for no script.

`checks/live.mjs` and `checks/resilient.mjs` are the ones that click things:
add and delete a calculator row, switch units, edit a price and watch the
payback move, switch into each of the three translations and back on four
views, open a gallery thumbnail, read the form's action and `_next`. Then the
same site with JavaScript off, with `/ru.js` blocked, and with the back
button. Two of the
three failures they first reported were bugs in the probe, not the site:
`form[data-mailform]` matches two forms on every page, and an edited menu is
not supposed to be overwritten when you switch units. Read a failure here
twice before believing it.

## Still to do

- The Serbian and the Turkish were translated without a native reviewer.
  Around ten thousand words of commercial, technical and legal copy: the
  terms, the privacy notice, the permits pages and the residence-permit
  section all state things someone could rely on, and a wrong word there is
  not a typo. Have each language read by someone who works in it before it
  is used to sell anything.
- `/bars/permits/` still covers Montenegro, Croatia and Georgia. Two of
  those three are no longer markets the site talks about, and the countries
  it does talk about are not on the page. It wants rewriting against the
  four countries in `data.json`.
- The salon price of €45,000 has no bill of materials behind it, and the
  home page line-up therefore cannot honestly be ordered by price: the
  coffee unit and the bar are the same money and the salon is cheaper than
  both. The order on the page is the one the owner asked for, not an
  ascending one, and the page does not claim otherwise.
- Not one of the eight farms has a photograph. Every farm page is a colour
  block, and /farms/ is a page about farms with no farm on it.
- `analytics.js` needs an account: fill in `SRC` and `ID`.
- FormSubmit needs its one-time activation: send the form once from the
  live site and confirm the email it sends back, or submissions are not
  forwarded.
- The residence-permit section on the investor page states Montenegrin
  immigration rules, namely the €150,000 cadastral threshold, the €5,000 a year in
  taxes and contributions, the EU/EEA/Swiss exemption, and that a
  property-based permit neither allows work nor counts toward permanent
  residence. None of that has been checked against a source in this
  repository. Have the Montenegrin lawyer confirm it before the page is shown
  to a buyer; the page already says it is not legal advice, which is not the
  same as being right.
- The one-off cost of setting up the buyer's own Montenegrin company is the
  only figure on the investor page still written as "quoted to you before you
  commit". Fill it in when the lawyer gives a number.
- `/privacy/` says the mail runs through Google. That was true of the Gmail
  address; confirm it is still true of the mailbox on the company domain, or
  the privacy notice names the wrong processor.
- Terms still has no registration number or postal address, and the
  cancellation terms have to be decided before booking opens.
- The bar figures rest on two North American operators. They want checking
  against European ones before anyone is quoted against them.
- `bars.py` prices the build from market estimates, not from a bill of
  materials or supplier quotes. Every figure in it moves once real ones
  exist.
- The bar and cafe imagery is renders, not photographs: no unit has been
  built to production specification. The pages say so beside the pictures;
  keep that note wherever the renders are used.
- The internal dimensions in `inside` on each unit are read off those
  renders, not off an engineering drawing. Internal width and ridge height
  are carried across from the cafe renders to the bar because it is the
  same shell; nothing in the bar renders states them. Confirm the whole
  list against the manufacturer's drawing before it is quoted to anyone.
- The salon pages have no imagery at all, not even renders. Both layouts
  are described in words and a table.
- `€45,000` for a salon has no bill of materials behind it, unlike the
  €66,000 bar. It is the figure the economics page is built on, so it is
  the first thing to replace when real component prices exist.
- The salon revenue model assumes eighteen shifts a month and an average
  ticket at current Montenegrin pricing. Neither has been checked against
  an operating salon.
- The mint cafe render has "Exterior tch" lettered into it where it should
  read "Exterior hatch". It has to be fixed in the render, not in markup.
- Every page carries every view, so each file is around 250 KB (68 KB
  gzipped) and grows with each section added. If the commercial line keeps
  growing, it wants its own document, the way `invest/` has one.
