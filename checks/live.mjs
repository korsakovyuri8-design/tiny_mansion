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
    const cards = [...document.querySelectorAll('#world-strip .world-card')];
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

  /* У каждой страницы своя единственная цифра, и написана она дважды: в
     строке формата и в описании страницы для поиска. Проба не держит цену
     у себя, иначе её пришлось бы менять ещё и здесь, а сверяет два места
     между собой: разъехались, значит одно из них забыли. Цена дома может
     и отсутствовать: пока её не назвали, строки на странице нет, и это не
     ошибка. А вот стоять на странице и не стоять в описании она не может. */
  const euro = t => (String(t).match(/\u20ac\s?[\d  .,]*\d/g) || []).map(x => x.replace(/[^\d]/g, ''));
  for (const [u, what] of [['/', 'бар'], ['/residences/', 'дом']]) {
    await page.goto('http://127.0.0.1:8410' + u, { waitUntil: 'networkidle' });
    await page.waitForTimeout(300);
    const priced = await page.locator('.view-section.active .big-list-price').innerText().catch(() => '');
    const metaDesc = await page.getAttribute('meta[name="description"]', 'content');
    const onPage = euro(priced), inMeta = euro(metaDesc);
    if (!onPage.length && u === '/') no('цены бара на странице нет: ' + priced);
    else if (!onPage.length) ok('цены ' + what + 'а на странице нет, её ещё не назвали');
    else if (!inMeta.includes(onPage[0]))
      no('цена ' + what + 'а на странице ' + onPage[0] + ', а в описании ' + (inMeta.join(', ') || 'её нет'));
    else ok('цена ' + what + 'а на месте и совпадает с описанием: ' + priced.trim());
  }
  await page.goto('http://127.0.0.1:8410/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);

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
  atForm ? ok('кнопка первого экрана доводит до контактов') : no('кнопка первого экрана до контактов не доводит');

  /* Кнопка оставила в адресе якорь. Переход с «/#talk» на «/» для браузера
     отличается только фрагментом, и документ он при этом иногда не
     перезагружает: дальше проба искала кнопку языка в наполовину живой
     странице и один раз не нашла. Пустая страница между ними делает
     следующий переход обычной загрузкой. */
  await page.goto('about:blank');

  /* переключатель языка на всех видах */
  for (const u of ['/', '/residences/', '/terms/', '/privacy/']) {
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

  /* Страница резиденций: тот же набор блоков, своя лента и свой контакт. */
  await page.goto('http://127.0.0.1:8410/residences/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  const vine = await page.evaluate(() => {
    const cards = [...document.querySelectorAll('#vine-strip .world-card')];
    const bad = [];
    cards.forEach((c, i) => {
      const link = c.querySelector('a[href]');
      if (!c.querySelector('.world-name')) bad.push((i + 1) + ': нет названия');
      if (!link) { bad.push((i + 1) + ': нет ссылки'); return; }
      if (!/^https?:\/\//.test(link.getAttribute('href') || '')) bad.push((i + 1) + ': ссылка не наружу');
      if (!/noopener/.test(link.getAttribute('rel') || '')) bad.push((i + 1) + ': нет rel=noopener');
    });
    return { n: cards.length, bad };
  });
  if (vine.n < 3) no('карточек в ленте резиденций ' + vine.n);
  else if (vine.bad.length) vine.bad.forEach(m => no('резиденции, карточка ' + m));
  else ok('лента резиденций: ' + vine.n + ' карточек, у каждой название и ссылка наружу');

  const homes = await page.locator('.view-section.active .gallery-grid--two img').count();
  homes === 2 ? ok('два дома на странице: фотографии обоих') : no('фотографий домов ' + homes + ', ждали 2');

  /* Формы на сайте нет. Связаться можно тремя кнопками, и каждая обязана
     куда-то вести: пустая ссылка в мессенджер хуже, чем её отсутствие.
     Поэтому кнопка без адреса удаляется, и проба требует не трёх кнопок,
     а того, чтобы у каждой оставшейся был рабочий адрес. */
  const forms = await page.locator('form').count();
  forms === 0 ? ok('формы на сайте нет') : no('на странице осталось форм: ' + forms);

  for (const u of ['/', '/residences/']) {
    await page.goto('http://127.0.0.1:8410' + u, { waitUntil: 'networkidle' });
    await page.waitForTimeout(300);
    /* Обе страницы живут в одном документе, поэтому кнопки считаются
       только в открытой: иначе каждая находится дважды. */
    const buttons = await page.evaluate(() => [...document.querySelectorAll('.view-section.active [data-contact]')]
      .map(a => [a.getAttribute('data-contact'), a.getAttribute('href') || '', a.hasAttribute('hidden')]));
    if (!buttons.length) { no('на ' + u + ' нет ни одной кнопки связи'); continue; }
    const broken = buttons.filter(([, href, hidden]) => hidden || !href || href === '#');
    const mail = buttons.find(([k]) => k === 'email');
    if (broken.length) no('на ' + u + ' кнопка без адреса: ' + broken.map(b => b[0]).join(', '));
    else if (!mail || !mail[1].includes('yuri@korsakovgroup.com')) no('на ' + u + ' кнопка почты ведёт на ' + (mail && mail[1]));
    else ok('связь на ' + u + ': ' + buttons.map(b => b[0]).join(', '));
  }

  console.log(errs.length ? '  ✗ ошибки в консоли: ' + [...new Set(errs)].join(' | ') : '  ✓ ошибок в консоли нет');
  if (errs.length) fail.push('ошибки консоли на ' + dev);
  await page.close();
}
console.log('\nнеудач: ' + fail.length);
await b.close(); process.exit(0);
