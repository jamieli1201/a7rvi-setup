"""Inline src/ into a single offline HTML file: dist/index.html"""
import re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
src = root / 'src'
html = (src / 'index.html').read_text()
html = html.replace('<link rel="stylesheet" href="styles.css">', '<style>\n' + (src / 'styles.css').read_text() + '</style>')
def inline(m):
    return '<script>\n' + (src / m.group(1)).read_text().replace('</script', '<\\/script') + '</script>'
html = re.sub(r'<script src="([^"]+)"></script>', inline, html)
out = root / 'dist' / 'index.html'
out.write_text(html)
print(out, len(html))
