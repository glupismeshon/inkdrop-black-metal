from pathlib import Path
import json,re,zipfile
import os, subprocess
os.chdir(Path(__file__).resolve().parent)
data=json.loads(Path('schemes.json').read_text())
license_text=data.pop('MIT-LICENSE')+'\n'+Path('default-dark-LICENSE').read_text()
base=json.loads(Path('default-dark-palette.json').read_text())
html="""<!doctype html><html lang=ru><meta charset=utf-8><meta name=viewport content="width=device-width, initial-scale=1"><title>Black Metal · Inkdrop 6</title>
<style>body{background:#101010;color:#eee;font:16px/1.6 system-ui;margin:5vw}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr));gap:20px}article{border:1px solid #333;border-radius:14px;overflow:hidden}header,section{padding:18px 24px}header{background:#191919;font-weight:600}span{float:right;font:12px monospace;margin-top:7px;color:#aaa}section{background:black;color:#c1c1c1}h2{color:var(--b);margin:0;font-size:21px}u{color:var(--b)}blockquote{margin:14px 0;border-left:4px solid var(--a);padding-left:14px;color:#999}code{background:#121212;color:var(--b);padding:4px}footer{height:8px;background:linear-gradient(90deg,var(--a) 50%,var(--b) 50%)}</style>
<h1>Black Metal / Inkdrop 6</h1><p>Макеты Markdown · 11 вариантов · Цвета base0A и base0B</p><main>"""
for file,source in data.items():
 name=file[:-5]
 colors=['#'+x for x in re.findall(r'base0[0-9A-F]: "([0-9a-fA-F]{6})"',source)]
 assert len(colors)==16
 bg,panel,raised,line,muted,fg,_,_,teal,soft,a,b,*_=colors
 tokens={}
 def setcolor(c,keys):
  for key in keys.split():
   assert '--'+key in base,key
   tokens['--'+key]=c
 setcolor(bg,'page-background editor-background editor-background-color editor-gutter-background-solid-color')
 setcolor(panel,'sidebar-background note-list-bar-background note-list-bar-section-header-background note-list-bar-pinned-section-header-background editor-panel-background-color editor-tooltip-background-color mde-preview-codeblock-background-color')
 setcolor(raised,'input-background secondary-color mde-preview-inline-code-background-color note-list-view-item-selected-background')
 setcolor(line,'editor-gutter-border-right-color mde-preview-table-border-color mde-preview-heading-border-color')
 setcolor(fg,'text-color input-color editor-foreground-color sidebar-menu-item-color note-list-view-item-header-color mde-preview-codeblock-text-color')
 setcolor(muted,'sidebar-menu-section-color note-list-view-item-date-color note-list-view-item-color editor-gutter-color mde-preview-blockquote-text-color')
 setcolor(b,'light-primary-color link-color link-hover-color sidebar-menu-active-item-color editor-caret-color mde-preview-heading-color mde-preview-link-color mde-preview-inline-code-text-color mde-preview-strong-color')
 setcolor(a,'mde-preview-blockquote-border-color mde-preview-list-marker-color')
 setcolor(a+'44','sidebar-menu-item-active-background note-list-view-item-active-background editor-selection-background')
 setcolor(a+'66','editor-focused-selection-background')
 setcolor('#ffffff09','editor-active-line-background-color')
 for k in base:
  if k.startswith('--syntax-') and k.endswith('-color'):
   tokens[k]=b if re.search('heading|string|link|url|keyword|strong|monospace|function',k) else muted if re.search('comment|punctuation|meta|quote',k) else teal if re.search('number|integer|float|bool|atom|list',k) else soft if 'operator' in k else fg
  if k.startswith('--primary-color'):
   tokens[k]=b if k=='--primary-color' else fg
 root=Path('packages')/name
 (root/'styles').mkdir(parents=True,exist_ok=True)
 def save(path,obj): (root/path).write_text(json.dumps(obj,indent=2)+'\n')
 sheets={'ui':[],'syntax':[],'preview':[]}
 for k,v in tokens.items():
  layer='syntax' if k.startswith(('--editor-','--syntax-','--md-')) else 'preview' if k.startswith('--mde-preview-') else 'ui'
  sheets[layer].append(f'    {k}: {v};')
 for layer,lines in sheets.items():
  (root/'styles'/(layer+'.css')).write_text('@layer theme.'+layer+' {\n  :root {\n'+'\n'.join(lines)+'\n  }\n}\n')
 save('package.json',dict(name=name,version='1.0.0',description=name.replace('-',' ').title()+' for Inkdrop 6',license='MIT',author='glupismeshon',repository='https://github.com/glupismeshon/inkdrop-black-metal',keywords=['inkdrop','theme','dark','base16'],files=['styles','palette.json','README.md','LICENSE'],scripts={'prepublishOnly':'generate-palette'},devDependencies={'@inkdropapp/theme-dev-helpers':'0.7.3'},theme=True,themeAppearance='dark',engines={'inkdrop':'^6.0.0'},styleSheets=[l+'.css' for l in sheets]))
 subprocess.run(['npm','run','prepublishOnly'],cwd=root,check=True)
 (root/'LICENSE').write_text(license_text)
 (root/'README.md').write_text('# '+name.replace('-', ' ').title()+' for Inkdrop 6\n\n[Installation and variants](https://github.com/glupismeshon/inkdrop-black-metal#installation)\n\nBase16 by metalelf0 https://github.com/metalelf0/base16-black-metal-scheme\nInkdrop Default Dark 3.0.0 https://github.com/inkdropapp/default-dark\n')
 html+=f'<article style="--a:{a};--b:{b}"><header><span>{a} {b}</span>{name.replace("black-metal-","").replace("-"," ").title()}</header><section><h2>Волатильность</h2>Доходность за период <code>rₜ</code><blockquote>Ликвидность меняется во времени.</blockquote><u>Данные торгов</u></section><footer></footer></article>'
Path('preview.html').write_text(html+'</main></html>')
with zipfile.ZipFile('black-metal-inkdrop.zip','w',zipfile.ZIP_DEFLATED) as z:
 for root in sorted(Path('packages').glob('black-metal*')):
  for item in ['package.json','LICENSE','README.md','palette.json','styles/ui.css','styles/preview.css','styles/syntax.css']:
   z.write(root/item,root.name+'/'+item)
