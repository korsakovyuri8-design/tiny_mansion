# -*- coding: utf-8 -*-
"""Разносит реквизиты из company.json по сайту.

До этого скрипта юридическое лицо было записано литералами в девяти местах:
разметка About, Terms и Privacy, подвал, разметка данных, обе страницы
инвесторам, презентация и черновик. Город регистрации был неверен во всех
девяти сразу, и ни одна проверка этого не видела, потому что сверять было
не с чем. Теперь источник один, а здесь его раскладывают по местам.

    python3 gen_company.py          # разложить
    python3 gen_company.py --check  # сверить, ничего не трогая

После него, как всегда: node build.mjs && python3 gen_invest.py

Куски размечены комментариями company:<имя> ... /company:<имя>. Внутри
них править руками нечего: правка живёт до следующего запуска.

Английская строка служит ключом словаря, поэтому скрипт заодно требует,
чтобы для каждой выданной им строки перевод был во всех языках. Нет
перевода, значит на сербской странице молча встанет английский реквизит,
и лучше это узнать здесь.
"""
import glob, io, json, os, re, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
C = json.load(io.open(os.path.join(ROOT, 'company.json'), encoding='utf-8'))

ADDRESS = '%s, %s %s, %s' % (C['street'], C['postalCode'], C['city'], C['country'])
SHORT = '%s, %s' % (C['city'], C['country'])

# Строки, которые уходят на страницу и потому обязаны иметь перевод.
TRANSLATED = [
    'Tiny Mansion is a project of %s, a company registered in %s.' % (C['legalName'], SHORT),
    'Tiny Mansion is a project of %s, a %s registered in %s.' % (C['legalName'], C['legalForm'], C['country']),
    'Registered office',
    ADDRESS,
    'Company registration number (%s)' % C['registryLabel'],
    'Tax identification number (%s)' % C['taxIdLabel'],
    'Date of registration',
    C['registeredOnEnglish'],
    'Contact',
    ('These details are taken from a %s extract dated %s. The entry as it stands '
     'today can be looked up by tax number in the Montenegrin business register.'
     % (C['registryLabel'], C['extractDateEnglish'])),
    'Montenegro business register',
    '%s, %s,' % (C['legalName'], ADDRESS),
    '\u00a9 %d %s \u00b7 %s \u00b7 %s %s' % (C['copyrightYear'], C['legalName'], SHORT,
                                             C['taxIdLabel'], C['taxId']),
]


def blocks():
    """Что встаёт между парами маркеров, по файлам."""
    t = TRANSLATED
    terms = (
        '\n          <p>%s</p>\n'
        '          <dl class="res-specs" style="max-width:none;">\n' % t[1])
    for label, value in [(t[2], ADDRESS), (t[4], C['registryNumber']),
                         (t[5], C['taxId']), (t[6], C['registeredOnEnglish']),
                         (t[8], '<span data-mail></span>')]:
        terms += '            <div class="res-spec"><dt>%s</dt><dd>%s</dd></div>\n' % (label, value)
    terms += (
        '          </dl>\n'
        '          <p class="fineprint" style="margin-top:26px;">%s</p>\n'
        '          <p style="margin-top:14px;"><a href="%s">%s</a></p>\n          '
        % (t[9], C['registryLookup'], t[10]))

    ld = (
        "\n  const LEGAL_NAME = '%s';\n"
        "  const TAX_ID = '%s';\n"
        "  const REGISTERED_ON = '%s';\n"
        "  const ADDRESS = {\n"
        "    '@type': 'PostalAddress',\n"
        "    streetAddress: '%s',\n"
        "    postalCode: '%s',\n"
        "    addressLocality: '%s',\n"
        "    addressCountry: '%s'\n"
        "  };\n"
        "  const REGISTRY_ID = {\n"
        "    '@type': 'PropertyValue',\n"
        "    propertyID: '%s %s',\n"
        "    value: '%s'\n"
        "  };\n  "
        % (C['officialName'], C['taxId'], C['registeredOn'], C['street'],
           C['postalCode'], C['city'], C['countryCode'], C['country'],
           C['registryLabel'], C['registryNumber']))

    return {
        'src/index.html': {
            # Страница «о нас» ушла с сайта 29 ноября 2026, и вместе с ней
            # маркер company:about. Строка t[0] осталась в TRANSLATED: она
            # всё ещё должна быть переведена, если страница вернётся.
            'terms':   terms,
            'privacy': '<p>%s <span data-mail></span>, decides how your data is used on this site.</p>' % t[11],
            'footer':  '<span>%s</span>' % t[12],
            'ld':      ld,
        },
    }


def splice(text, name, body, path):
    """Заменить то, что лежит между маркерами. Маркеры в html и в скрипте
    пишутся по-разному, поэтому ищутся оба вида."""
    for open_m, close_m in (('<!-- company:%s -->', '<!-- /company:%s -->'),
                            ('/* company:%s */', '/* /company:%s */')):
        o, c = open_m % name, close_m % name
        if o in text and c in text:
            a = text.index(o) + len(o)
            b = text.index(c)
            if text[a:b] == body:
                return text, False
            return text[:a] + body + text[b:], True
    sys.exit('%s: не нашёл маркеров company:%s' % (path, name))


def untranslated():
    """Английские строки, для которых нет перевода хотя бы в одном языке."""
    PAIR = re.compile(r"^\s{2,}(['\"])((?:(?!\1)[^\\]|\\.)*)\1:\s*\n?\s*"
                      r"(['\"])((?:(?!\3)[^\\]|\\.)*)\3", re.M)
    missing = []
    for path in sorted(glob.glob(os.path.join(ROOT, 'lang', '*.js'))):
        code = os.path.basename(path)[:-3]
        body = io.open(path, encoding='utf-8').read()
        keys = set(m.group(2) for m in PAIR.finditer(body))
        for s in TRANSLATED:
            if s.replace('\u00a9', '\\u00a9').replace('\u00b7', '\\u00b7') in keys or s in keys:
                continue
            missing.append((code, s))
    return missing


def run(check_only):
    changed = []
    for rel, parts in blocks().items():
        path = os.path.join(ROOT, rel)
        text = before = io.open(path, encoding='utf-8').read()
        for name, body in parts.items():
            text, hit = splice(text, name, body, rel)
            if hit:
                changed.append('%s: company:%s' % (rel, name))
        if text != before and not check_only:
            io.open(path, 'w', encoding='utf-8').write(text)

    # Файлы, которые держат ту же дату и тот же город своим текстом.
    for rel in ('deck/deck.html', 'drafts/invest-en.html'):
        path = os.path.join(ROOT, rel)
        if not os.path.exists(path):
            continue
        text = before = io.open(path, encoding='utf-8').read()
        for old, new in (('Tivat, Montenegro', SHORT),
                         ('%s, Tivat.' % C['legalName'], '%s, %s.' % (C['legalName'], C['city'])),
                         ('%s, Tivat,' % C['legalName'], '%s, %s,' % (C['legalName'], C['city']))):
            text = text.replace(old, new)
        if text != before:
            changed.append('%s: город регистрации' % rel)
            if not check_only:
                io.open(path, 'w', encoding='utf-8').write(text)

    miss = untranslated()
    if miss:
        print('НЕТ ПЕРЕВОДА, на этих языках реквизит встанет английским:')
        for code, s in miss:
            print('  %-3s %s' % (code, s[:88]))

    if check_only:
        if changed:
            print('Разошлось с company.json:')
            for c in changed:
                print('  ' + c)
        else:
            print('Реквизиты на страницах совпадают с company.json.')
        sys.exit(1 if (changed or miss) else 0)

    if changed:
        print('Обновлено:')
        for c in changed:
            print('  ' + c)
    else:
        print('Всё уже совпадает с company.json.')
    print('\nТеперь: node build.mjs && python3 gen_invest.py')
    sys.exit(1 if miss else 0)


if __name__ == '__main__':
    run(len(sys.argv) == 2 and sys.argv[1] == '--check')
