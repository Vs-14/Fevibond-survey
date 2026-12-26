from playwright.sync_api import sync_playwright
import os

def play_game(page, game):
    pad=page.locator(".glue-pad")
    pad.wait_for()
    assert page.locator(".game-clock strong").inner_text()=="3.0 s"
    r=pad.bounding_box()
    assert page.locator('.'+game+'-game').count()==1
    if game=="photo":
        for x,y in [(0.05,0.05),(.95,.05),(.05,.95),(.95,.95)]:
            page.touchscreen.tap(r['x']+r['width']*x,r['y']+r['height']*y)
    else:
        for x,y in [(.02,.02),(.16,.58),(.5,.5),(.5,.26)]:
            page.touchscreen.tap(r['x']+r['width']*x,r['y']+r['height']*y)
            assert page.locator('#back').is_enabled()
            assert not page.locator('#glue-bead').get_attribute('d')
        curve=page.locator('#toe-edge').evaluate("""edge=>Array.from({length:31},(_,i)=>{
            const p=edge.getPointAtLength(edge.getTotalLength()*i/30).matrixTransform(edge.getScreenCTM());
            return [p.x,p.y];
        })""")
        page.mouse.move(*curve[0])
        page.mouse.down()
        for point in curve[1:]: page.mouse.move(*point)
        assert page.locator('#glue-bead').evaluate('p=>p.getTotalLength()>300')
        page.mouse.up()
    assert page.locator("#glue-bead").get_attribute("d")
    page.wait_for_selector('.finished')
    page.wait_for_selector('.apply-game',state='detached')
    assert page.evaluate('!("application" in s) && !document.querySelector("#glue-bead")')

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
            buttons.nth((0 if width==320 else 2 if width==768 else 1) if group=="gender" else 1).tap()
        page.wait_for_selector(".glue-scene")
        page.tap("#previous")
        page.tap("#previous")
        assert page.locator('.age [aria-pressed=true]').inner_text()=='13–17'
        page.locator(".age .pick").nth({320:0,390:5,768:7}[width]).tap()
        page.locator(".place .pick").last.tap()
        page.locator(".glue .pick").first.tap()
        page.wait_for_selector("#prompt")
        assert page.evaluate('s.current==="L01" && s.answers.U01==="Yes"')
        page.tap('#back')
        page.locator(".glue .pick").last.tap()
        page.wait_for_selector("#prompt")
        assert page.evaluate('s.current==="S1" && s.answers.U01==="No"')
        if width==320:
            for idx in [0,1]:
                page.locator('.shoe-actions .pick').nth(idx).tap()
                page.wait_for_selector('.shoe-follow')
                assert page.evaluate('s.current')==['S1why','S1new'][idx]
                page.locator('.shoe-follow .pick').first.tap()
                page.wait_for_selector('.album-film')
                page.tap('#back')
                page.tap('#back')
            page.locator('.shoe-actions .pick').last.tap()
            page.wait_for_selector('.packs')
            assert page.locator('.packs img').count()==7
            for idx in (-1,0):
                page.locator('.packs .pick').nth(idx).tap()
                if idx==-1: play_game(page,'shoe')
                page.wait_for_selector('.methods')
                assert page.evaluate('s.current==="S1alt"')
                page.locator('.methods .pick').first.tap()
                page.tap('#next')
                page.wait_for_selector('.album-film')
                if idx==-1:
                    page.tap('#back')
                    page.tap('#back')
            assert page.evaluate('!s.answers.S1why && !s.answers.S1new')
            page.locator('.packs .pick').last.tap()
            play_game(page,'photo')
            page.wait_for_selector('.methods')
            assert page.locator('.methods .pick').count()==6
            page.locator('.methods .pick').last.tap()
            page.tap('#next')
            assert page.evaluate('s.current==="F01" && s.answers.S2alt[0]==="Nothing else"')
        if width!=320:
            page.tap('#back')
            page.locator(".glue .pick").first.tap()
            page.wait_for_selector("#prompt")
        if width!=320:
            for pos,i in enumerate([0,2,1] if width==768 else [2,1,0]):
                page.wait_for_selector('.projects')
                assert page.locator('.projects .pick').count()==3
                assert not page.locator('select').count()
                if i==0 and width==390:
                    page.wait_for_timeout(420)
                    page.screenshot(path='/workspace/project.png')
                page.locator('.projects .pick').nth(i).tap()
                if i==0:
                    page.wait_for_selector('.people')
                    assert page.locator('.people .pick').count()==6
                    page.locator('.people .pick').first.tap()
                page.wait_for_selector('#next')
                assert page.evaluate('s.current==="L02" && !("L06" in s.answers)')
                if pos<2:
                    page.tap('#back')
                    if i==0: page.tap('#back')
                    assert page.locator('.projects .pick').nth(i).get_attribute('aria-pressed')=='true'
            assert page.evaluate('"L09" in s.answers') == (width==390)
            samples=page.locator('.samples .pick')
            assert samples.count()==9 and "Not sure" not in samples.all_inner_texts()
            samples.first.tap()
            samples.last.tap()
            assert page.locator('.samples [aria-pressed=true]').count()==2
            samples.first.tap()
            samples.last.tap()
            for idx in (0,1): samples.nth(idx).tap()
            page.tap('#next')
            assert page.evaluate("s.answers.L02.length===2")
            assert page.locator('.packs .pick').count()==10
            page.wait_for_function("[...document.querySelectorAll('.packs img')].filter(i=>i.naturalWidth>0).length===7")
            order=page.locator('.packs .pick span').all_inner_texts()
            assert order[-3:]==['Hot glue','Loose glue','Other']
            assert set(order[:7])=={'Fevibond','Camel Paste','Araldite','Fevicol MR','Fevikwik','Loctite 495','Dendrite'}
            page.locator('.packs .pick').first.tap()
            play_game(page,'shoe' if width==768 else 'photo')
            page.wait_for_selector('.people')
            page.tap('#back')
            assert order==page.locator('.packs .pick span').all_inner_texts()
            page.locator('.packs .pick').last.tap()
            page.wait_for_selector('.people')
            page.locator('.people .pick').nth(1).tap()
            page.wait_for_selector('#next')
            assert page.evaluate('s.current==="L08" && s.answers.L07==="Shopkeeper"')
            choices=page.locator('.alternatives .pick')
            assert choices.count()==6
            choices.first.tap()
            choices.nth(2).tap()
            page.tap('#next')
            assert page.evaluate('s.current==="L05" && s.answers.L08.length===2')
            assert page.locator('.outcomes .reaction').count()==4
            page.tap('#back')
            assert page.locator('.alternatives [aria-pressed=true]').count()==2
            choices.last.tap()
            assert page.locator('.alternatives [aria-pressed=true]').count()==1
            choices.nth(1).tap()
            page.tap('#next')
            assert page.evaluate('s.answers.L08.join()==="Tape"')
            page.locator('.outcomes .pick').first.tap()
            page.wait_for_selector('#next')
            assert page.evaluate('s.current==="F01" && s.answers.L05==="Still holding" && !("L04" in s.answers)')
        def advance_forms():
            return page.evaluate("""()=>{
            let seen=[];
            while(!s.done && !document.querySelector('.occasion')){
              if(seen.includes(s.current))throw Error(s.current);
              seen.push(s.current);
              const labels=[...document.querySelectorAll('input[name=answer]')];
              if(labels.length)labels[0].click();
              for(const select of document.querySelectorAll('.detail select')){
                if(!select.closest('.detail').hidden){
                  select.selectedIndex=1;
                  select.dispatchEvent(new Event('input',{bubbles:true}));
                }
              }
              $('next').click();
            }
            return seen;
        }""")
        brands=page.locator('.brands .pick')
        assert brands.count()==8
        brands.first.tap()
        brands.last.tap()
        assert page.locator('.brands [aria-pressed=true]').count()==1
        if width!=320:
            assert brands.first.inner_text().strip()==''
            page.get_by_role('button',name='Fevibond',exact=True).tap()
        page.tap('#next')
        if width!=320:
            page.locator('.shoe-actions .pick').last.tap()
            page.wait_for_selector('.packs')
            page.locator('.packs .pick').first.tap()
            if width==390: play_game(page,'shoe')
            page.wait_for_selector('.methods')
            page.locator('.methods .pick').first.tap()
            page.tap('#next')
            page.wait_for_selector('.album-film')
            page.locator('.packs .pick').first.tap()
            if width==768: play_game(page,'photo')
            page.wait_for_selector('.methods')
            page.locator('.methods .pick').nth(1).tap()
            page.tap('#next')
        assert page.evaluate('shownGames.size===2')
        page.locator('.recap .pick').nth({390:0,768:1,320:2}[width]).tap()
        page.wait_for_function('s.current!=="S04"')
        seen=[]
        if width!=320:
            reasons=page.locator('.story-reasons .pick')
            assert reasons.count()==6
            assert ('Quick drying' if width==390 else 'Clean finish') in [tile.get_attribute('aria-label') for tile in reasons.all()]
            reasons.first.tap()
        if width==320:
            assert page.locator('.recency .pick').count()==3
            assert page.evaluate('questions.every(q=>!["F04","F19","X02","C01"].includes(q.id))')
        page.locator('.recency .pick').nth({390:0,768:1,320:1}[width]).tap()
        page.wait_for_function('s.current!=="F02"')
        if width!=320:
            page.locator('.sources .pick').first.tap()
            materials=page.locator('.expected .pick')
            materials.first.tap()
            materials.last.tap()
            assert page.locator('.expected [aria-pressed=true]').count()==1
            materials.first.tap()
            materials.nth(1).tap()
            page.tap('#next')
            assert page.evaluate('s.answers.F03.length===2')
            page.locator('.confidence .pick').first.tap()
            page.locator('.purchase .pick').first.tap()
            page.wait_for_selector('.outlets')
            if width==390:
                page.locator('.outlets .pick').first.tap()
                page.wait_for_function('s.current!=="F15"')
                assert page.evaluate('!!s.answers.F15')
            else:
                page.tap('#back')
                page.locator('.purchase .pick').nth(1).tap()
                page.wait_for_function('s.current!=="F07"')
                assert page.evaluate('s.current!=="F15" && !s.answers.F15')
        seen+=advance_forms()
        if width==768:
            page.locator('.last-use .pick').first.tap()
            page.locator('.use-reasons .pick').first.tap()
        if width!=320:
            page.locator('.satisfaction .pick').first.tap()
            if width==768:
                page.locator('.lapse .pick').first.tap()
        page.locator('.trial .pick').first.tap()
        page.wait_for_function('s.current!=="X04"')
        seen+=advance_forms()
        picks=page.locator('.priorities .pick')
        assert picks.count()==6
        picks.first.tap()
        if width!=320:
            for i in [1,2,3]: picks.nth(i).tap()
            assert picks.nth(3).get_attribute('aria-pressed')=='false'
            picks.first.tap()
            picks.nth(3).tap()
        page.tap('#next')
        if width!=320:
            assert page.locator('.finalists .pick').count()==3
            page.locator('.finalists .pick').first.tap()
            page.wait_for_function('s.current!=="P05"')
        seen+=advance_forms()
        assert page.locator(".stamp").count()==2
        assert page.evaluate('s.done && !s.answers.S3 && s.answers.S2p && s.answers.S1')
        assert ('C01' in seen)==(width!=320)
        assert page.evaluate('questions.every(q=>q.sec!=="shop" && !["D03","D04","U05","F08","F11"].includes(q.id))')
        page.tap("#new")
        assert page.is_visible("#start")
        assert page.evaluate('!localStorage.length')
        page.close()
        print(width,'passed',flush=True)
