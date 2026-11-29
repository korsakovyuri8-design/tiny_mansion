# Tiny Mansion

The site at [tinymansion.co](https://tinymansion.co). Served by GitHub Pages
from `main`, on the domain named in `CNAME`.

## Where to edit

**`src/index.html`** holds the whole site: markup, styles, data and script.
This is the only page file to edit by hand. The translations live beside it in
`lang/`, one file per language.

The site is **one page**. A visitor should understand in half a minute that
we build a bar on wheels for a named owner, see that the format already
works elsewhere, and leave an enquiry. Eight blocks, each at most two lines
of copy: the first screen, the format, how it works in the world, why it is
interesting, two ways to work, how it goes, the countries, the form. Behind
it sit `/residences/` and the two residence pages, which are the earlier
business, plus `/terms/`, `/privacy/` and `/thanks/`.

**One figure on the site is ours: `from €25,000`.** The numbers in the
"how this works in the world" strip are facts about other people's
projects, with the date of the sources under the strip. Nothing on the
site calculates payback, profit or market size; what used to is in
`archive/calculator-2026-11/`.

**No em dash anywhere**, in copy or in code. `checks/dashes.mjs` enforces it.

Everything with an `index.html` in it (`/`, `residences/`,
`residence/residence-21/`, …) is **generated**. Editing those files is
wasted work: the next build overwrites them.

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
| `gen_invest.py` | Wrote all four investor pages out of `club.py`. They are off the site, so it refuses to write without `--publish`. |
| `bars.py` | The commercial line: build cost from named components, retail at a fixed margin, and payback per market. Off the site, and **no longer the source of the price the site shows**: see **The price** below. |
| `gen_bars.py` | Wrote `/bars/economics/`, which is off the site. It exits with a message rather than doing nothing quietly. |
| `gen_deck.py` | Rewrites the money slides of `deck/deck.html` out of `club.py` and `bars.py`. |
| `company.json` | The legal entity: name, registered address, tax and registry numbers. The only place they are written. |
| `gen_company.py` | Lays `company.json` out across the site and checks every language has the words for it. |
| `relaunch.py` | Changes the advertised launch quarter everywhere at once. |
| `checks/` | Eighteen browser checks that run against the built site. See **The checks** below. |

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

## The one page, block by block

| Block | What it is for | Where the words came from |
| --- | --- | --- |
| First screen | The one sentence: a bar that moves with the season | Owner's brief, verbatim |
| The format | Five lines, ending in the only figure of ours on the site | Owner's brief, the price set by the owner on 30 November 2026 |
| What yours could look like | Six renders of units, full width, no copy | Images already in the repository |
| How this works in the world | Eight named projects in a strip you push sideways, each linking out to its own source | Owner's research, November 2026 |
| Why it is interesting | Two columns, owners and investors, under a line about where a bar can work | Owner's brief; the line rewritten 30 November 2026 |
| Two ways to work | Your own bar, or a joint project with a local operator | Rewritten 30 November 2026 |
| How it goes | Four steps, one line each | Owner's brief, verbatim |
| Countries | Four names and "others on request", nothing else | Owner's brief, verbatim |
| The form | Name, country, WhatsApp or Telegram, one free field | Owner's brief, verbatim |

The strip is `.world-strip`: a flex row with `scroll-snap-type: x mandatory`
and cards at 78% of the width on a phone, so the next card always shows and
the gesture is discoverable without an arrow. It is the only horizontally
scrolling thing on the site, and `checks/ovf.mjs` is told it is allowed to
be wider than the screen because it is its own scroll container.

**The page is centred.** The site's measure is 1560px, which eight short
blocks cannot fill: the copy hung on the left with half the screen empty
beside it. Under `#view-home` the measure is 1180px, the blocks sit in the
middle of it and every line of display copy is centred. Two things do not
follow that rule, both on purpose: what a person types stays left-aligned,
because a centred caret is unpleasant to write into, and the gallery and the
examples strip run full width, edge to edge.

A centred column needs its width in **px, not `ch`**. `ch` is measured
against the element's own font size, and a `<ul>` inherits the page's small
sans while its `<li>` carry a large serif, so `max-width: 54ch` on
`.big-list` came out about half the width intended and broke every Russian
line into three. The measure there is px for that reason.

The gallery is six renders in a full-bleed grid, two columns on a phone and
three above 820px, with the line that they are renders under it. Its alt
text was already written and already translated: those images were on the
unit pages before the rebuild, and the dictionaries kept every string.

**Other companies' names appear as text and nothing else.** Tap Truck, The
Wandering Druid, Pull Up Pubs, The Hidden Naggin, Hayloft Cafe, Masi Wines,
Aperol, Treehouse Hotel: no logos, no photographs of theirs, none of their
colours. Where a photograph would go there is a flat colour plate carrying
the name in our own typeface, the colour coming from a `--plate` custom
property set per card in the markup. Every one of the eight is dark enough
to carry cream text at AA, which `checks/contrast.mjs` re-checks. The names
are in `KEEP` in `checks/keep.mjs` so the translation checks stop asking why
they are still in Latin on a Russian page.

Each card ends in a **Project story** link to that project's own page,
`target="_blank" rel="noopener"`. `internalPath()` returns null for anything
with `target="_blank"`, so the router leaves those clicks to the browser.
Those eight addresses are the one thing on the site nobody here controls: a
project that closes or moves takes its link with it. Check them when the
date under the strip starts to look old.

The line under the strip is a date on the reading, not on the facts.

Straight after the strip, before the fine print, is the **Talk about your
bar** button. The examples are the strongest part of the page and the point
is to catch a reader there rather than make them scroll on.

## The price

`from €25,000` is the only figure of ours anywhere on the site. It is set by
the owner, it is not computed, and nothing in the repository derives it.

That matters because it used to look derived. `bars.py` prices a build from
named components and retails it at a fixed margin, which gave €52,000 to
€79,500 with €66,000 as the working build, and the site's old €52,000 was the
bottom of that range. The figure on the site is now €25,000, which is below
everything that model produces. One of the two has to move: either the
component prices are far above what the units will actually cost to build,
or €25,000 is an entry price rather than a build cost. **Until that is
settled, do not quote `bars.py` to anyone as the working behind the price.**

To change the figure, change it in five places and nowhere else: the
`big-list-price` line and the home page description in `src/index.html`, and
the two strings in each of `lang/ru.js`, `lang/sr.js` and `lang/tr.js`. The
English string is the dictionary key, so changing the English without
changing the key drops the translation silently; `checks/untranslated.mjs`
is what catches that. Each language groups thousands its own way, and
`checks/money.mjs` is what catches getting that wrong.

## Two things the copy deliberately does not say

**It does not claim the region is empty.** The line under the two columns
read "Almost nobody in our region has one yet." It came off on 30 November
2026 for two reasons. It cannot be supported: there are mobile bars working
in these countries, and nothing here counts them. And it reads two ways at
once, either as an open market or as a market that has already decided, and
the second reading is the one a careful buyer takes. What stands there now
says what the owner gets rather than what the competition does not: one bar,
many venues, and the choice of where to work.

**It does not offer a share of profit, and it does not mention PORT.** The
second way of working used to say "we help launch the bar for a share",
which is a promise about money with nothing behind it on the page. It now
says we can **co-own** the bar with a local operator in selected countries,
and that terms are discussed one-on-one, which is true and commits to
nothing. Selling a unit, co-owning one, and raising money through PORT are
three different offers to three different people: keep them on three
different pages, or the reader cannot tell which one they are being made.
Nothing about PORT or about investing in the company is on this site, and
the investor pages are still off it.

One question is open and only the owner can close it: **in a joint project,
does Korsakov Group put in money, or only work and the product?** The copy
above holds either way, which is why it could ship before the answer
exists. It cannot survive the first real conversation with an operator.

## What the site no longer does

Three briefs built up a site with a payback calculator, per-country economics,
a commercial line of bars, coffee units and salons, a page of permits and four
investor pages. The owner's brief of 29 November 2026 took all of it off.

| Gone | Where it is |
| --- | --- |
| `/calculator/`, `/countries/`, `/country/*/`, `/method/` | `archive/calculator-2026-11/` with `data.json`, `gen_data.py` and `model.mjs` |
| `/bars/`, `/bars/spec/`, `/bars/permits/`, `/bar/*/`, `/salons/*`, `/about/`, `/enquiry/` | same archive, inside `src-index-before.html` |
| `/farms/`, `/farm/*/`, `/host/`, the Montenegro country pages | `archive/montenegro-2026-11/` |
| `/invest/` in four languages | not published since 29 November 2026; `club.py` and `gen_invest.py --publish` write them again |

**No translation was deleted.** `lang/ru.js`, `lang/sr.js` and `lang/tr.js`
still carry every string of every removed page in all three languages, which
is the expensive part: a restored page comes back translated.

`checks/model.mjs` went with the calculator and `checks/invest.mjs` with the
investor pages; both are in the archive folders rather than in `checks/`.

## Type on the narrowest phones

The type scale's lower bound was set against English. Russian words are longer
and «Конфиденциальность» is longer than the whole measure at 320px, so below
340px the scale steps down (`--t-hero`, `--t-display`, `--t-section`). Every
heading also carries `overflow-wrap: break-word` and `hyphens: auto`, which do
nothing until a word genuinely will not fit: the guard for the next long word
rather than a fix for this one. `checks/longword.mjs` is what notices.

## Adding a residence

Add the record to `RESIDENCES` in `src/index.html` and run the build. Its
page, its entry in `sitemap.xml`, and its title and description all follow
from the record, and there is no second place to update. `build.mjs` reads
the route list out of the page's own data, so nothing in the build needs
touching either.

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

## The icon in a search result

The small round icon Google puts beside a result is the site's favicon, and
it was a line drawing of a house, left over from when the site sold
residences. It is the TM monogram now.

`logo-tm.png` is the source, 864px square: the monogram trimmed out of the
artwork and set on the brand cream with a little room around it. Everything
else is cut from that file, so a new size is one command and never a
redraw:

```
convert logo-tm.png -resize 192x192 -strip favicon.png
convert logo-tm.png -resize 180x180 -strip apple-touch-icon.png
convert logo-tm.png -define icon:auto-resize=48,32,16 -strip favicon.ico
convert logo-tm.png -resize 512x512 -strip logo-tm-512.png
```

Why those sizes. Google asks for a square whose side is a multiple of 48px,
so the PNG is 192 (48x4) rather than the 512 it used to be, which is not.
180 is what Apple's home screen wants. The `.ico` carries 48, 32 and 16 in
one file because a browser asks for `/favicon.ico` at the root whether or
not the page says to, and that request was a 404 before. `logo-tm-512.png`
is the `logo` in the structured data, which used to point at `og.jpg`: that
is the sharing photograph, not a logo, and Google reads this field for a
knowledge panel.

A changed favicon does not appear in search the moment it is deployed.
Google fetches it on its own schedule, and it can be days or weeks.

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

## The checks

`node checks/all.mjs` runs all eighteen in turn. Each starts its own static
server and prints its own summary, so a failure is read from the output rather
than an exit code. **Build first**: they read the built pages, not `src/`. The
whole set takes around half an hour; `devices` and `clip` are most of that.

| | |
| --- | --- |
| `routes` | addresses, the language round-trip, the reveal |
| `links` | internal links and subresources |
| `dashes` | the em dash, which is not used on this site |
| `identity` | company, city, mailbox and the advertised quarter |
| `live` | the strip, the price, the form and the language switch, actually clicked |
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
a comma (`€25,000`), Russian a space (`€25 000`), Serbian and Turkish a dot
(`€25.000`); `calcMoney()` does that in script, but a figure written straight
into markup needs its own dictionary key or it stays comma-grouped in every
translation, which is how the salon economics tables first shipped, with
`€10,770` in a table above prose reading `€10 770`. The site now carries one
figure of its own, so there is one key per language to get right and no
excuse for missing it.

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
count the cards in the strip and push it sideways, read the one price off
the page, click the first-screen button and check the form actually comes
into view, switch into each of the three translations and back on four
views, open a gallery thumbnail, read the form's action and `_next`. Then
the same site with JavaScript off, with `/ru.js` blocked, and with the back
button. Both probes have reported failures that were bugs in the probe
rather than in the site, `form[data-mailform]` matching two forms among
them. Read a failure here twice before believing it.

## Still to do

- The Serbian and the Turkish were translated without a native reviewer.
  The terms, the privacy notice and the company details state things
  someone could rely on, and a wrong word there is not a typo. Have each
  language read by someone who works in it before it is used to sell
  anything. The brief for the one page asks for English and Russian only;
  the switcher still offers four, because the two extra languages are
  already written and paid for. Say the word and the switcher drops to two
  without losing a single dictionary.
- The eight cards in the strip are other people's claims about themselves,
  taken from their own sites and from their builders' case studies. Tap
  Truck's "100+ licensees by 2023" is the figure in a founder interview, not
  an audited one. Read them again before the date under the strip looks old.
- **The eight outbound links in the examples strip were never opened from
  this repository.** The network this site is built in reaches
  tinymansion.co and nothing else, so every one of them went in on the
  owner's word. The line under the strip says the projects were checked in
  November 2026, which is the owner's claim, not a check made here. Open
  all eight before that line is a year old, and whenever one of those
  businesses looks like it has moved or closed.
- `analytics.js` needs an account: fill in `SRC` and `ID`.
- FormSubmit needs its one-time activation: send the form once from the
  live site and confirm the email it sends back, or submissions are not
  forwarded.
- `/privacy/` says the mail runs through Google. That was true of the Gmail
  address; confirm it is still true of the mailbox on the company domain, or
  the privacy notice names the wrong processor.
- Terms: the cancellation terms still have to be decided before booking
  opens on the residences.
- `from €25,000` is the only figure of ours on the site and it is the one
  number a buyer will hold us to. It is an owner's decision, not a derived
  figure: see **The price** above.
- The bar imagery is renders, not photographs: no unit has been built to
  production specification. Keep that in mind before the pictures are used
  anywhere that implies a delivered unit.
- The investor pages are off the site and describe the residence model.
  Rewriting them around a share of a bar is a separate job; until then
  `gen_invest.py` refuses to publish.
- The residences still advertise Q1 2027. `python3 relaunch.py --check`
  says where that stands, and `build.mjs` warns when the quarter is close
  to over.
