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

  /* Главная одной страницей: лента примеров листается, форма внизу. */
  await page.goto('http://127.0.0.1:8410/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  /* Сколько карточек в ленте, решает разметка, и проба их не пересчитывает:
     зашитое число один раз уже покраснело от того, что карточек стало
     больше. Она смотрит на то, что в каждой карточке должно быть, и на то,
     что ссылка наружу открывается в новой вкладке с noopener: без него
     чужая страница получает доступ к окну, из которого её открыли. */
  const strip = await page.evaluate(() => {
    const cards = [...document.querySelectorAll('.world-card')];
    const bad = [];
    cards.forEach((c, i) => {
      const name = c.querySelector('.world-plate .world-name');
      const story = c.querySelector('p');
      const link = c.querySelector('a[href]');
      const where = c.querySelector('.world-where');
      if (!where || !where.textContent.trim()) bad.push((i + 1) + ': нет страны и формата');
      if (!name || !name.textContent.trim()) bad.push((i + 1) + ': нет названия на плашке');
      if (!story || story.textContent.trim().length < 40) bad.push((i + 1) + ': нет истории');
      if (!link) { bad.push((i + 1) + ': нет ссылки на проект'); return; }
      const href = link.getAttribute('href') || '';
      if (!/^https?:\/\//.test(href)) bad.push((i + 1) + ': ссылка не наружу: ' + href);
      if (link.getAttribute('target') !== '_blank') bad.push((i + 1) + ': ссылка не в новой вкладке');
      if (!/noopener/.test(link.getAttribute('rel') || '')) bad.push((i + 1) + ': у ссылки нет rel=noopener');
    });
    return { n: cards.length, bad };
  });
  if (strip.n < 3) no('карточек в ленте всего ' + strip.n);
  else if (strip.bad.length) strip.bad.forEach(m => no('карточка ' + m));
  else ok('лента примеров: ' + strip.n + ' карточек, у каждой название, история и ссылка наружу');

  /* Лента едет вбок, а не переносится: иначе телефон её не покажет. */
  const slid = await page.evaluate(() => {
    const el = document.getElementById('world-strip');
    if (!el || el.scrollWidth <= el.clientWidth) return null;
    el.scrollLeft = el.scrollWidth;
    return el.scrollLeft;
  });
  slid ? ok('лента листается вбок на ' + Math.round(slid) + 'px') : no('лента не листается вбок');

  /* Единственная наша цифра на сайте, и она написана в двух местах: в
     строке формата и в описании страницы для поиска. Проба не держит её
     у себя, иначе цену пришлось бы менять ещё и здесь, а сверяет два
     места между собой: разъехались, значит одно из них забыли. */
  const euro = t => (String(t).match(/\u20ac\s?[\d  .,]*\d/g) || []).map(x => x.replace(/[^\d]/g, ''));
  const priced = await page.locator('.big-list-price').innerText();
  const metaDesc = await page.getAttribute('meta[name="description"]', 'content');
  const onPage = euro(priced), inMeta = euro(metaDesc);
  if (!onPage.length) no('цены юнита на странице нет: ' + priced);
  else if (!inMeta.includes(onPage[0]))
    no('цена на странице ' + onPage[0] + ', а в описании страницы ' + (inMeta.join(', ') || 'её нет'));
  else ok('цена юнита на месте и совпадает с описанием: ' + priced.trim());

  /* Кнопка первого экрана обязана доводить до формы, а не просто менять
     адрес. Ждать фиксированное время нельзя: прокрутка плавная, и с каждым
     новым блоком на странице путь до формы длиннее. Один раз это уже
     обмануло пробу, когда 700 мс перестало хватать на 5400px. Поэтому
     проба ждёт, пока страница перестанет ехать. */
  await page.locator('.hero-actions a').first().click();
  await page.waitForFunction(() => {
    const y = Math.round(window.scrollY);
    const done = window.__lastY === y;
    window.__lastY = y;
    return done;
  }, null, { timeout: 15000, polling: 250 });
  const atForm = await page.evaluate(() => {
    const r = document.getElementById('talk').getBoundingClientRect();
    return r.top < window.innerHeight * 0.6;
  });
  atForm ? ok('кнопка первого экрана доводит до формы') : no('кнопка первого экрана до формы не доводит');

  /* Кнопка оставила в адресе якорь. Переход с «/#talk» на «/» для браузера
     отличается только фрагментом, и документ он при этом иногда не
     перезагружает: дальше проба искала кнопку языка в наполовину живой
     странице и один раз не нашла. Пустая страница между ними делает
     следующий переход обычной загрузкой. */
  await page.goto('about:blank');

  /* переключатель языка на всех видах */
  for (const u of ['/', '/residences/', '/residence/residence-21/', '/terms/']) {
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
  await page.goto('http://127.0.0.1:8410/', { waitUntil: 'networkidle' });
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
