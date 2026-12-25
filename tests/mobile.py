from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for arm in ['B','A','reduced']:
  p=b.new_page(viewport={'width':360,'height':800},reduced_motion='reduce' if arm=='reduced' else 'no-preference')
  p.on('pageerror',lambda e:print(e))
  p.set_default_timeout(2000)
  p.goto('http://localhost:8080')
  p.wait_for_selector('#start')
  p.evaluate("s.arm='"+arm[0].replace('r','B')+"'")
  p.click('#start')
  seen=[]
  while p.locator('#next').count():
   q=p.evaluate('s.current')
   seen.append(q)
   assert p.evaluate('document.body.scrollWidth <= innerWidth'),q
   if q in ['S1','S2','S3']:
    assert bool(p.locator('.stage').count())==(arm!='A')
    assert p.locator('label').count()>=9
    if arm=='B':
     p.click('#replay')
    if arm=='reduced': assert not p.is_visible('#replay')
   if q=='F01': p.get_by_text('Fevibond' if arm!='A' else 'None of these',exact=True).click()
   elif q=='U01' and arm=='A': p.get_by_text('No',exact=True).click()
   elif p.locator('label').count(): p.locator('label').first.click()
   p.click('#next')
  print(arm,seen)
  assert p.evaluate('s.done') and seen.index('F01')<seen.index('S1')
