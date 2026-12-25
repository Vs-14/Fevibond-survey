"""Run against a preview served on localhost:8080."""
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path="/usr/bin/chromium", args=["--no-sandbox"])
    for route in ["current", "unaware", "retailer", "lapsed", "never"]:
        page = browser.new_page(viewport={"width": 360, "height": 800},
                                reduced_motion="reduce" if route == "unaware" else "no-preference")
        page.set_default_timeout(3000)
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto("http://localhost:8080/?role=" + route)
        page.click("#start")
        original = page.evaluate("s.id")
        seen = []
        choices = {"F01": "Fevibond", "B02": "Stationery shop", "B05": "No",
                   "B07": "Changed my mind", "F16": "Couldn’t find it"}
        if route == "unaware":
            choices.update(F01="None of these", U01="No", B01="No")
        if route == "lapsed":
            choices.update(F02="Used it, but more than 12 months ago")
        if route == "never":
            choices.update(F02="Never used it", F07="No")
        while page.locator("#next").count():
            q = page.evaluate("s.current")
            assert q not in seen and page.evaluate("document.body.scrollWidth <= innerWidth"), q
            seen.append(q)
            if q in ("S1", "S2", "S3"):
                assert page.is_visible(".stage")
                assert page.is_visible("#replay") == (route != "unaware")
                if route != "unaware":
                    page.dispatch_event("#replay", "click")
            if q == "P04":
                for i in range(4):
                    page.locator("label").nth(i).evaluate("el => el.click()")
                assert page.locator(".placed").count() == 3
            elif q in choices:
                page.get_by_text(choices[q], exact=True).evaluate("el=>el.closest('label').click()")
            elif page.locator("label").count():
                page.locator("label").first.evaluate("el=>el.click()")
            page.dispatch_event("#next", "click")
        assert page.evaluate("s.done")
        if route != "retailer":
            assert {"S1", "S2", "S3", "P05", "X04"} <= set(seen)
            assert ("F10" in seen) == (route in ("current", "lapsed"))
            assert ("F14" in seen) == (route == "lapsed")
            assert ("B08" in seen) == (route != "unaware")
            assert ("F06" in seen) == (route == "never")
        else:
            assert "T10" in seen and "D00" not in seen
        page.reload()
        page.click("#new")
        assert page.is_visible("#start") and page.evaluate("s.id") != original
        assert page.evaluate("s.answers") == {}
        page.click("#start")
        assert page.evaluate("s.current") == seen[0]
        assert not errors, errors
        print(route, len(seen), "OK", flush=True)
        page.close()
