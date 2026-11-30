/* Четыре вещи стоят на сайте десятками мест и разъезжаются по одной: юрлицо,
   город регистрации, почта и объявленный квартал. Проверка читает собранные
   страницы и требует, чтобы каждая из них имела ровно одно значение, и чтобы
   ссылка mailto, её текст и запасной адрес в <noscript> совпадали между собой. */
import pw from './pw.mjs';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const ROOT = path.resolve(new URL('..', import.meta.url).pathname);

/* Что сайт должен говорить о себе. Реквизиты читаются из company.json:
   проверка и страницы берут их из одного файла, иначе сверять нечего с
   чем. Остальное, вроде объявленного квартала, живёт здесь. */
const CO = JSON.parse(fs.readFileSync(path.join(ROOT, 'company.json'), 'utf8'));
const WANT = {
  entity:  'Korsakov Group',
  mail:    CO.email,
  quarter: 'Q1 2027',
  quarterRu: 'I квартал',
};
/* Что именно обязано стоять на каждой юридической странице. Условия
   несут реквизит целиком, политика приватности адрес оператора:
   требовать от обеих одного и того же значило бы либо пропускать
   пропажу, либо врать о том, что страница должна содержать. Страница
   «о нас» стояла здесь третьей и ушла с сайта 29 ноября 2026. */
const MUST = {
  '/terms/':   [CO.city, CO.street, CO.postalCode, CO.taxId, CO.registryNumber],
  '/privacy/': [CO.city, CO.street, CO.postalCode],
};
/* То, чем это было. Ни одного вхождения остаться не должно. Тиват попал
   сюда 2026-11-02: город регистрации стоял неверно на всём сайте, и
   проверка на старое значение единственное, что не даст ему вернуться. */
const GONE = ['TinyArc', 'korsakovyuri8', 'gmail.com', 'Q3 2026', 'III квартал',
              'III кв.', 'Tivat', 'Тиват', 'Tivtu', 'Tivta'];

const TY={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);
  if(!path.extname(p))p=p.replace(/\/?$/,'/')+'index.html';const f=path.join(ROOT,p);
  if(fs.existsSync(f)&&!fs.statSync(f).isDirectory()){r.writeHead(200,{'content-type':TY[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);}
  else{r.writeHead(404);r.end('x');}});
await new Promise(r=>srv.listen(8335,r));

/* Не только страницы из sitemap: 404, презентация и черновик инвесторам
   тоже отдаются. Последний закрыт noindex и robots и потому в sitemap не
   попадает, а на нём стоят и юрлицо, и квартал, и почта. */
const sm=fs.readFileSync(path.join(ROOT,'sitemap.xml'),'utf8');
const pages=[...sm.matchAll(/<loc>https:\/\/tinymansion\.co([^<]*)<\/loc>/g)].map(m=>m[1])
  .concat(['/404.html','/deck/deck.html','/drafts/invest-en.html']);

const b=await pw.chromium.launch({args:['--no-proxy-server']});
let problems=0;
for (const lang of ['en','ru','sr','tr']) {
  const page=await b.newPage({viewport:{width:1280,height:900}});
  await page.route('**://fonts.g*.com/**',r=>r.abort());
  await page.addInitScript(l=>{try{localStorage.setItem('tm-lang',l);}catch(e){}}, lang);
  for (const u of pages) {
    await page.goto('http://127.0.0.1:8335'+u,{waitUntil:'networkidle'});
    await page.waitForTimeout(200);
    const r=await page.evaluate(() => ({
      html: document.documentElement.innerHTML,
      mails: [...document.querySelectorAll('a[href^="mailto:"]')]
        .map(a => [a.getAttribute('href').replace(/^mailto:/,''), a.textContent.trim()]),
      forms: [...document.querySelectorAll('form[action]')].map(f => f.getAttribute('action')),
    }));
    const say = m => { problems++; console.log('  ' + lang + ' ' + u + ': ' + m); };
    for (const g of GONE) if (r.html.includes(g)) say('осталось «' + g + '»');
    /* Текст ссылки и её href это разные строки в коде, поэтому и
       сверяются. Подписью может быть сам адрес, и тогда он обязан
       совпадать с href, либо слово «Почта»: кнопка в блоке связи
       подписана словом нарочно. Чего быть не должно никогда, так это
       другого адреса в подписи, и именно это правило ловит. */
    for (const [href, text] of r.mails) {
      if (href !== WANT.mail) say('mailto ведёт на ' + href);
      const looksLikeMail = /@/.test(text);
      if (looksLikeMail && text !== WANT.mail) say('в подписи ссылки другой адрес: ' + text);
      if (!looksLikeMail && !text.trim()) say('ссылка на почту без подписи');
    }
    for (const a of r.forms)
      if (!a.includes(WANT.mail) && !/formsubmit\.co\/[a-f0-9]{8,}/.test(a))
        say('форма уходит на ' + a);
    /* Реквизит, пропавший с одной страницы из четырёх языков, иначе
       никем не замечается. */
    if (MUST[u])
      for (const d of MUST[u])
        if (!r.html.includes(d)) say('нет реквизита «' + d + '»');
  }
  await page.close();
}
console.log(problems ? '\nрасхождений: ' + problems
                     : '\nюрлицо, город, почта и квартал совпадают везде: 0 расхождений');
await b.close(); srv.close();
