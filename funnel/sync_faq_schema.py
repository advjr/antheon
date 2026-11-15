"""Rebuild the FAQPage node of the funnel page's JSON-LD from the visible FAQ.

Run after editing any FAQ question or answer so the schema always matches the page:
    python funnel/sync_faq_schema.py
"""
import html
import io
import json
import re
import sys

PAGE = sys.argv[1] if len(sys.argv) > 1 else 'tour-operator-crm-dashboard.htm'
URL = 'https://www.antheonph.com/tour-operator-crm-dashboard.htm'

src = io.open(PAGE, encoding='utf8').read()
text = lambda frag: re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', frag))).strip()

items = []
for block in re.findall(r'<div class="faq-i">(.*?)</div>\s*</div>', src, re.S):
    q = re.search(r'<button[^>]*>(.*?)<svg', block, re.S)
    a = re.findall(r'<p>(.*?)</p>', block, re.S)
    if q and a:
        items.append({'@type': 'Question', 'name': text(q.group(1)),
                      'acceptedAnswer': {'@type': 'Answer', 'text': ' '.join(text(p) for p in a)}})
if not items:
    sys.exit('No FAQ items found')

m = re.search(r'(<script type="application/ld\+json">)(.*?)(</script>)', src, re.S)
raw = m.group(2).replace('FAQ_JSON_PLACEHOLDER', '{}')
data = json.loads(raw)
data['@graph'] = [n for n in data['@graph'] if n and n.get('@type') != 'FAQPage']
data['@graph'].append({'@type': 'FAQPage', '@id': URL + '#faq', 'mainEntity': items})
out = '\n  ' + json.dumps(data, indent=2, ensure_ascii=False).replace('\n', '\n  ') + '\n  '
src = src[:m.start(2)] + out + src[m.end(2):]
io.open(PAGE, 'w', encoding='utf8', newline='\n').write(src)
print(f'FAQPage synced: {len(items)} questions')
