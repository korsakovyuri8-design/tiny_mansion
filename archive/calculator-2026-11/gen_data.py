# -*- coding: utf-8 -*-
"""Кладёт data.json внутрь src/index.html, между маркерами data:numbers.

Цифры живут в data.json и больше нигде. Калькулятор и страницы стран
считают по этому объекту, сборка печатает результат в статические файлы,
поэтому посетитель без скрипта и поисковый робот видят те же числа.

    python3 gen_data.py
    python3 gen_data.py --check   # сверить, ничего не трогая

После: node build.mjs

Служебные ключи, те что начинаются с подчёркивания, в страницу не едут:
это комментарии для того, кто правит данные, а не для браузера.
"""
import io, json, os, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, 'src', 'index.html')
OPEN, CLOSE = '/* data:numbers */', '/* /data:numbers */'


def strip_comments(x):
    if isinstance(x, dict):
        return {k: strip_comments(v) for k, v in x.items() if not k.startswith('_')}
    if isinstance(x, list):
        return [strip_comments(v) for v in x]
    return x


def block():
    raw = json.load(io.open(os.path.join(ROOT, 'data.json'), encoding='utf-8'))
    data = strip_comments(raw)
    body = json.dumps(data, ensure_ascii=False, separators=(',', ':'), sort_keys=False)
    return '\n' + OPEN + '\nconst NUM = ' + body + ';\n' + CLOSE


def main(check_only):
    text = io.open(SRC, encoding='utf-8').read()
    a = text.index(OPEN)
    b = text.index(CLOSE) + len(CLOSE)
    want = block()
    if text[a - 1:b] == want:
        print('Числа в странице совпадают с data.json.')
        return 0
    if check_only:
        print('РАСХОЖДЕНИЕ: src/index.html не совпадает с data.json, нужен запуск gen_data.py')
        return 1
    io.open(SRC, 'w', encoding='utf-8').write(text[:a - 1] + want + text[b:])
    print('Записано в src/index.html: %d знаков данных.' % (len(want) - len(OPEN) - len(CLOSE)))
    print('Теперь: node build.mjs')
    return 0


if __name__ == '__main__':
    sys.exit(main(len(sys.argv) == 2 and sys.argv[1] == '--check'))
