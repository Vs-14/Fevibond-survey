from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 p=b.new_page(viewport={'width':360,'height':800})
 p.on("pageerror",lambda e: print('ERROR',e))
 p.goto('http://localhost:8080/paths.html')
 print(p.evaluate('profiles.map((x,i)=>[x[0],route(i).shown.length])'))
 assert p.evaluate('schemas.flat().filter(q=>!profiles.some((_,i)=>route(i).shown.includes(q))||q.show&&!gates[q.id]).map(q=>q.id)')==["K01"]
 for i in range(13):
  p.evaluate(f'choose({i});expand(true)')
  assert p.evaluate('document.body.scrollWidth<=innerWidth'),i
 p.evaluate('choose(1);jump("F01")')
 p.locator('#fF01 button').first.click()
 assert p.locator('#fF02').count()
 p.evaluate('go(2)')
 p.evaluate('go(3)')
 assert p.evaluate('document.body.scrollWidth<=innerWidth')
 assert "simulation only" in p.locator("body").inner_text().lower()
 p.evaluate('choose(7);jump("B01")')
 p.locator("#fB01 .answers button").nth(1).click()
 assert p.locator("#fB08").count()==0
