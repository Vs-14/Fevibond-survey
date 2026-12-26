"""Run every guide persona through the preview DOM at phone width."""
from playwright.sync_api import sync_playwright

URL = "http://localhost:8080/"
with sync_playwright() as w:
    browser = w.chromium.launch(executable_path="/usr/bin/chromium", args=["--no-sandbox"])
    guide = browser.new_page()
    guide.goto(URL+"paths.html")
    fixtures = guide.evaluate("""profiles.map(([name,,,,retail],i)=>({
        name,retail:!!retail,answers:route(i).a,order:screenList(route(i).shown).map(q=>q.id)
    }))""")
    for i, case in enumerate(fixtures):
        page = browser.new_page(viewport={"width":360,"height":780},
                                reduced_motion="reduce" if i==0 else "no-preference")
        errors = []
        page.on("pageerror",lambda error:errors.append(str(error)))
        page.set_default_timeout(3000)
        page.goto(URL + ("?role=retailer" if case["retail"] else "?preview=full"))
        page.wait_for_selector("#start")
        page.evaluate("s.orders.stories=['S1','S2','S3']; questions=questionnaire(retail,s.orders.stories)")
        page.click("#start")
        original = page.evaluate("s.id")
        page.reload()
        result = page.evaluate("""({answers,order})=>{
            function fill(el,value){
              el.value=value;
              el.dispatchEvent(new Event("input",{bubbles:true}));
            }
            for(const id of order){
              if(s.current!==id)throw Error('Expected '+id+' got '+s.current);
              if(document.body.scrollWidth>innerWidth) throw Error("Overflow "+id);
              if(/^S[123]$/.test(id)){
                if(!document.querySelector(".stage svg")) throw Error("No illustration");
                if(Boolean($("replay").offsetWidth)===matchMedia("(prefers-reduced-motion:reduce)").matches) throw Error("Replay state");
                $("replay").click();
              }
              if($("text"))fill($("text"),answers[id]);
              else for(const value of [answers[id]].flat()){
                const input=[...document.querySelectorAll("[name=answer]")].find(el=>el.value===value);
                if(!input)throw Error("Missing "+id+" "+value);
                input.click();
              }
              for(const key of pairs[id]||[]){
                if(key in answers){
                  if(!$("field-"+key)||$("field-"+key).hidden) throw Error("Hidden "+key);
                  fill($(key),answers[key]);
                }
              }
              $("next").click();
              if(!s.done&&id===s.current) throw Error(id+" "+$("q-error").textContent);
            }
            return {done:s.done,a:s.answers};
        }""",case)
        assert result["done"] and not errors,(case["name"],errors)
        for key,val in case['answers'].items():
            actual=result['a'][key]
            assert (sorted(val)==sorted(actual) if isinstance(val,list) else val==actual),key
        page.reload()
        page.click("#new")
        assert page.is_visible("#start") and page.evaluate("s.id")!=original
        assert page.evaluate("s.answers")=={}
        print(case["name"],len(case["order"]),"screens OK",flush=True)
        page.close()
