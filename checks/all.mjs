/* Runs every check in turn. Each one starts its own static server on its own
   port and prints its own summary, so a failure is read from the output rather
   than an exit code. Build first: the checks read the built pages, not src/. */
import { execFileSync } from 'node:child_process';
import path from 'node:path';
const HERE = path.resolve(new URL('.', import.meta.url).pathname);
const ORDER = [
  ['model',        'the calculator against the reference results'],
  ['routes',       'addresses, the language round-trip and the reveal'],
  ['links',        'internal links and subresources'],
  ['dashes',       'the em dash, which is not used on this site'],
  ['identity',     'company, city, mailbox and the advertised quarter'],
  ['invest',       'the two investor pages, which no other check reaches'],
  ['live',         'the calculator, forms, gallery and language switch, clicked'],
  ['resilient',    'no JavaScript, no dictionary, back and forward'],
  ['cyr',          'Cyrillic left in the English, Serbian and Turkish versions'],
  ['latin',        'Latin left in the Russian version'],
  ['untranslated', 'English prose left in any of the three translations'],
  ['money',        'thousands grouped the wrong way round'],
  ['meta',         'titles and descriptions'],
  ['a11y',         'landmarks, focus rings, alt text'],
  ['contrast',     'text against its background, every language'],
  ['tap',          'touch targets against WCAG 2.5.8'],
  ['anchors',      'in-page anchors clearing the sticky header'],
  ['clip',         'text clipped at 390 and 1280, every language'],
  ['longword',     'a word too long for the screen, at 320, 360 and 390'],
  ['devices',      'ten real screen sizes, both orientations'],
  ['ovf',          'anything pushing the page sideways'],
];
for (const [name, what] of ORDER) {
  console.log('\n\n═══ ' + name + ': ' + what + ' ═══');
  try {
    console.log(execFileSync('node', [path.join(HERE, name + '.mjs')],
      { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }));
  } catch (e) {
    console.log('FAILED TO RUN: ' + e.message);
  }
}
