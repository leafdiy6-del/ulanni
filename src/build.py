#!/usr/bin/env python3
"""Sestavi strani ULANNI.

Vsaka stran v src/pages/*.html ima na vrhu nekaj vrstic "ključ: vrednost",
nato vrstico "---" in nato vsebino <main>. Glava, noga, okno za hitro
naročilo in meni pridejo iz src/layout.html, zato jih spreminjaš samo tam.

Zaženi iz mape repozitorija:  python3 src/build.py
Nastale datoteke (index.html, zgodba.html, ...) so v korenu repozitorija.
"""
import html, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
SITE = 'https://ulanni.si/'

# glavni meni: (povezava, besedilo, razred)
NAV = [
    ('zgodba.html', 'Moja zgodba', ''),
    ('storitve.html', 'Storitve', ''),
    ('moja-nova-jaz.html', 'Moja nova jaz', 'nav-mnj'),
    ('ustvarjalnica.html', 'Ustvarjalnica', ''),
    ('cenik.html', 'Cenik', ''),
    ('ljubljana-dor.html', "Ljubljana D'OR", 'gold'),
    ('./#kontakt', 'Kontakt', ''),
]
ORDER = ['index.html', 'zgodba.html', 'storitve.html', 'moja-nova-jaz.html', 'ustvarjalnica.html', 'cenik.html', 'ljubljana-dor.html', 'zasebnost.html']


def read(p):
    with open(p, encoding='utf-8') as f:
        return f.read()


def parse(text):
    head, main = text.split('\n---\n', 1)
    meta = {}
    for line in head.strip().splitlines():
        k, v = line.split(':', 1)
        meta[k.strip()] = v.strip()
    return meta, main.strip('\n')


def ids_in(s):
    return set(re.findall(r'\bid="([^"]+)"', s))


def main():
    layout = read(os.path.join(HERE, 'layout.html'))
    pages = {}
    for name in ORDER:
        pages[name] = parse(read(os.path.join(HERE, 'pages', name)))

    # kateri id je na kateri strani: povezave "#id" na drugo stran se popravijo samodejno
    where = {}
    for name, (_, main_html) in pages.items():
        for i in ids_in(main_html):
            where.setdefault(i, name)

    problems = []
    for name, (meta, main_html) in pages.items():
        here = ids_in(main_html) | ids_in(layout)

        def fix(m):
            target = m.group(2)
            if not target or target in here:
                return m.group(0)
            page = where.get(target)
            if not page:
                problems.append(f'{name}: povezava na neznan #{target}')
                return m.group(0)
            prefix = './' if page == 'index.html' else page
            return f'{m.group(1)}{prefix}#{target}"'
        main_html = re.sub(r'(<a\b[^>]*?\bhref=")#([^"]*)"', fix, main_html)

        nav = '\n'.join(
            '      <a{cls} href="{h}"{cur}>{t}</a>'.format(
                cls=f' class="{c}"' if c else '', h=h, t=html.escape(t, quote=False),
                cur=' aria-current="page"' if h == name else '')
            for h, t, c in NAV)
        foot_nav = ''.join(f'<li><a href="{h}">{html.escape(t, quote=False)}</a></li>' for h, t, _ in NAV)
        url = SITE if name == 'index.html' else SITE + name
        e = lambda k: html.escape(meta[k], quote=True)
        out = (layout
               .replace('{{title}}', e('title'))
               .replace('{{description}}', e('description'))
               .replace('{{title_en}}', e('title_en'))
               .replace('{{desc_en}}', e('desc_en'))
               .replace('{{url}}', url)
               .replace('{{page}}', name[:-5])
               .replace('{{nav}}', nav)
               .replace('{{foot_nav}}', foot_nav)
               .replace('{{main}}', main_html))
        assert '{{' not in out, name
        with open(os.path.join(ROOT, name), 'w', encoding='utf-8') as f:
            f.write(out)
        print('zgrajeno', name)

    if problems:
        print('\n'.join(problems))
        sys.exit(1)


if __name__ == '__main__':
    main()
