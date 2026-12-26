from playwright.sync_api import sync_playwright
import os

with sync_playwright() as w:
    browser=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    for width,height in [(390,800),(320,568),(768,900)]:
        page=browser.new_page(viewport={'width':width,'height':height},has_touch=True,
                              reduced_motion='reduce' if width==320 else 'no-preference')
        page.set_default_timeout(20000)
        page.goto("http://127.0.0.1:8080/")
        page.tap("#start")
        for group,n in [('gender',3),('age',8),('place',4)]:
            page.wait_for_selector('.'+group)
            page.wait_for_timeout(400)
            buttons=page.locator('.pick')
            assert buttons.count()==n
            if group=='gender': assert buttons.all_inner_texts()==['Male','Female','Prefer not to say']
            if group=='age': assert page.locator('.age svg').count()==8
            if group=='place': assert buttons.last.inner_text()=='I work here'
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
            if width==390 and os.getenv("CAPTURE"):
                page.screenshot(path='/workspace/'+group+'.png')
            buttons.nth(1).tap()
        assert page.is_visible(".endline button")
        page.tap("#previous")
        assert page.locator('.age [aria-pressed=true]').inner_text()=='13–17'
        page.tap("#previous")
        page.locator(".pick").last.tap()
        page.wait_for_selector(".age")
        page.locator(".pick").last.tap()
        page.wait_for_selector(".place")
        page.locator(".pick").last.tap()
        page.tap(".endline button")
        assert page.is_visible("#start")
        assert page.evaluate('!localStorage.length')
        page.close()
        print(width,'passed',flush=True)
