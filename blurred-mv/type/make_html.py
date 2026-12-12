import json
scenes = open('scenes.json', encoding='utf-8').read()
tpl = open('template.html', encoding='utf-8').read()
open('index.html', 'w', encoding='utf-8').write(tpl.replace('__SCENES__', scenes))
print('index.html written')
