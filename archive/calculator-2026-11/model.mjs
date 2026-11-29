/* Опорные результаты из брифа владельца, проверенные на той странице,
   которая уходит в сеть, а не на копии формулы. Если data.json, разметка
   или расчёт разъедутся, ломается здесь, а не в разговоре с покупателем.

   Базовый случай: юнит €66 000, площадка подешевле на окраине, один
   сезон. Для двух сезонов сверяется прибыль за год. */
import pw from './pw.mjs';
import { serve } from './srv.mjs';

const ONE = [
  ['georgia', 'mountain', 1.4], ['azerbaijan', 'water', 1.1],
  ['azerbaijan', 'mountain', 1.3], ['uzbekistan', 'mountain', 1.4],
  ['armenia', 'mountain', 1.8], ['georgia', 'water', 2.4],
  ['georgia', 'city', 3.5],
];
/* Годовая прибыль в брифе округлена, поэтому допуск полпроцента. */
const TWO = [['georgia', 73200], ['azerbaijan', 107800],
             ['uzbekistan', 71700], ['armenia', 61600]];

await serve(8550);
const b = await pw.chromium.launch({ args: ['--no-proxy-server'] });
const page = await b.newPage({ viewport: { width: 1280, height: 1400 } });
await page.route('**://fonts.g*.com/**', r => r.abort());
const errs = [];
page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
await page.goto('http://127.0.0.1:8550/calculator/', { waitUntil: 'networkidle' });

const pick = async (choice, value) => {
  const sel = `.calc-tab[data-choice="${choice}"][data-value="${value}"]`;
  const el = await page.$(sel);
  if (!el) throw new Error('нет кнопки ' + choice + '=' + value);
  await el.click();
  await page.waitForTimeout(60);
};
/* Ответ стоит числом в шапке: «1.4 seasons». */
const payback = () => page.$eval('.calc-answer-num', el => parseFloat(el.innerText));
const total = () => page.$eval('#calc-out .calc-row:last-child .n',
  el => Number(el.innerText.replace(/[^\d]/g, '')));

let bad = 0;
const say = (ok, line) => { if (!ok) bad++; console.log((ok ? '  ok   ' : '  ✗    ') + line); };

console.log('один сезон, базовый, юнит €66 000');
for (const [country, place, want] of ONE) {
  await pick('mode', 'one');
  await pick('country', country);
  await pick('place', place);
  await pick('level', 'base');
  await pick('venue', 'edge');
  await pick('price', '66000');
  const got = await payback();
  say(Math.abs(got - want) < 0.06, `${country}/${place}: ${got} против ${want}`);
}

console.log('\nдва сезона, прибыль за год');
for (const [country, want] of TWO) {
  await pick('country', country);
  await pick('mode', 'two');
  await pick('level', 'base');
  await pick('venue', 'edge');
  const got = await total();
  const off = 100 * (got - want) / want;
  say(Math.abs(off) < 0.5, `${country}: €${got} против €${want}, расхождение ${off.toFixed(2)}%`);
}

/* Низкий сценарий обязан стоять рядом с ответом на каждом случае. */
const low = await page.$eval('#calc-low', el => el.innerText.trim());
say(low.length > 10, 'слабый сценарий показан: ' + low.slice(0, 70));

if (errs.length) { bad++; console.log('  ✗    ошибки скрипта: ' + errs.join(' | ')); }
console.log('\nнесходящихся: ' + bad);
await b.close();
process.exit(bad ? 1 : 0);
