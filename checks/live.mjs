/* Всё, что на сайте нажимается и считает: калькулятор, формы, галереи,
   переключатель языка, вкладки. Пальцем, на телефоне, на обоих языках. */
import pw from './pw.mjs';
import { serve } from './srv.mjs';
await serve(8410);
const b = await pw.chromium.launch({ args: ['--no-proxy-server'] });
const fail = [];
const ok = m => console.log('  ✓ ' + m);
const no = m => { fail.push(m); console.log('  ✗ ' + m); };

for (const [w, h, dev] of [[390, 844, 'телефон'], [1280, 900, 'компьютер']]) {
  console.log('\n═══ ' + dev + ' ' + w + '×' + h);
  const page = await b.newPage({ viewport: { width: w, height: h }, isMobile: w < 700, hasTouch: w < 700 });
  const errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 120)));
  page.on('console', m => { const t = m.text();
    if (m.type() === 'error' && !/ERR_FAILED/.test(t)) errs.push('console: ' + t.slice(0, 120)); });
  await page.route('**://fonts.g*.com/**', r => r.abort());

  /* калькулятор: выбор случая, правка поля, слабый сценарий рядом */
  await page.goto('http://127.0.0.1:8410/calculator/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  const choices = await page.locator('.calc-choice').count();
  choices >= 5 ? ok('калькулятор: строк выбора ' + choices) : no('калькулятор: выбор не отрисован');

  const answer0 = await page.locator('.calc-answer-num').innerText();
  await page.locator('.calc-tab[data-choice="country"][data-value="uzbekistan"]').click();
  await page.waitForTimeout(250);
  const answer1 = await page.locator('.calc-answer-num').innerText();
  answer1 !== answer0 ? ok('смена страны меняет ответ: ' + answer0 + ' → ' + answer1)
                      : no('смена страны ничего не меняет');

  /* Правка любой цифры обязана пересчитать: в этом весь смысл страницы. */
  const drinks = page.locator('.calc-in[data-line="drinks"]').first();
  await drinks.fill('300'); await drinks.dispatchEvent('input'); await page.waitForTimeout(250);
  const answer2 = await page.locator('.calc-answer-num').innerText();
  answer2 !== answer1 ? ok('правка поля меняет ответ: ' + answer1 + ' → ' + answer2)
                      : no('правка поля не пересчитывает');

  await page.locator('.calc-tab[data-choice="mode"][data-value="two"]').click();
  await page.waitForTimeout(250);
  const cols = await page.locator('#calc-lines tr').first().locator('td').count();
  cols >= 3 ? ok('два сезона: в таблице две колонки') : no('два сезона: колонок ' + cols);

  const low = await page.locator('#calc-low').innerText();
  low.length > 10 ? ok('слабый сценарий рядом: ' + low.slice(0, 60)) : no('слабого сценария нет');

  /* Страница страны обязана показывать метку источника у каждого числа. */
  await page.goto('http://127.0.0.1:8410/country/georgia/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  const tags = await page.locator('.src-tag').count();
  tags >= 9 ? ok('метки источника на странице страны: ' + tags) : no('меток источника всего ' + tags);

  /* переключатель языка на всех видах */
  for (const u of ['/', '/calculator/', '/countries/', '/salons/economics/']) {
    await page.goto('http://127.0.0.1:8410' + u, { waitUntil: 'networkidle' });
    await page.waitForTimeout(300);
    const en = await page.locator('main').innerText();
    for (const l of ['ru', 'sr', 'tr']) {
      await page.locator('.lang-btn[data-lang="' + l + '"]').click(); await page.waitForTimeout(400);
      const other = await page.locator('main').innerText();
      await page.locator('.lang-btn[data-lang="en"]').click(); await page.waitForTimeout(400);
      const back = await page.locator('main').innerText();
      if (other === en) no('язык ' + l + ' не переключается на ' + u);
      else if (back !== en) no('обратно на английский возвращается не тем же текстом: ' + l + ' ' + u);
      else ok('язык туда-обратно: ' + l + ' ' + u);
    }
  }

  /* галерея резиденции */
  await page.goto('http://127.0.0.1:8410/residence/residence-21/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  const thumbs = page.locator('.res-thumb');
  const n = await thumbs.count();
  if (n > 1) {
    const src0 = await page.locator('.res-main img, .res-hero img').first().getAttribute('src').catch(() => null);
    await thumbs.nth(2).click(); await page.waitForTimeout(400);
    const src1 = await page.locator('.res-main img, .res-hero img').first().getAttribute('src').catch(() => null);
    src1 && src1 !== src0 ? ok('галерея: миниатюра меняет большое фото')
                          : no('галерея: миниатюра не меняет фото (' + src0 + ' → ' + src1 + ')');
  } else no('миниатюр в галерее нет');

  /* форма заявки */
  await page.goto('http://127.0.0.1:8410/enquiry/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  const form = page.locator('form[data-mailform]').first();
  const action = await form.getAttribute('action');
  action && action.includes('yuri@korsakovgroup.com') ? ok('форма уходит на рабочий адрес')
    : no('форма уходит на ' + action);
  const req = await form.locator('[required]').count();
  req > 0 ? ok('обязательные поля размечены: ' + req) : no('обязательных полей нет, форма уйдёт пустой');
  const next = await form.locator('input[name="_next"]').first().inputValue().catch(e => 'ошибка: ' + e.message.slice(0, 60));
  next && next.endsWith('/thanks/') ? ok('после отправки ведёт на /thanks/') : no('_next = ' + next);

  console.log(errs.length ? '  ✗ ошибки в консоли: ' + [...new Set(errs)].join(' | ') : '  ✓ ошибок в консоли нет');
  if (errs.length) fail.push('ошибки консоли на ' + dev);
  await page.close();
}
console.log('\nнеудач: ' + fail.length);
await b.close(); process.exit(0);
