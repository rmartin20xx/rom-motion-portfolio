"""Local browser QA. Requires Python playwright and a Chromium browser."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os, json, re
ROOT = Path(__file__).resolve().parents[1]

def inline(path):
    # Inline local resources for sandboxed browser testing; deployed site uses separate files.
    page = ROOT / path
    html = page.read_text()
    html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', lambda m: '<style>' + (page.parent / m[1]).read_text() + '</style>', html)
    return re.sub(r'<script defer src="([^"]+)">\s*</script>', lambda m: '<script type="text/plain" data-inline>'+(page.parent / m[1]).read_text()+'</script>', html)

def load(page, path):
    html = inline(path).replace('<head>', '<head><base href="https://motion.test/">', 1)
    page.set_content(html, wait_until='domcontentloaded')
    # Evaluate as classic script tags after parsing, preserving shared global lexical bindings.
    for code in page.locator('script[data-inline]').all_text_contents():
        page.add_script_tag(content=code)

results = []
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'), args=['--no-sandbox','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    for width, height in [(1440,900),(768,1024),(390,844)]:
        page = browser.new_page(viewport={'width':width,'height':height}, device_scale_factor=1)
        errors=[]
        page.on('pageerror', lambda error: errors.append(str(error)))
        # Deliberate offline test: unavailable images must fail gracefully.
        page.route('**/*', lambda route: route.abort())
        load(page, 'index.html')
        page.wait_for_timeout(1800)
        assert page.locator('#projects .project').count()==12, (errors, page.locator('script[data-inline]').count())
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        engine=page.evaluate("document.documentElement.classList.contains('webgl-ready')?'WebGL':document.documentElement.classList.contains('canvas-ready')?'Canvas':'CSS'")
        if os.environ.get('MOTION_SCREENSHOTS'):
            page.screenshot(path=f'/mnt/data/ROM-Motion-Final-{width}.png')
        page.locator('[data-filter="Games"]').click(); assert page.locator('#projects .project').count()==4
        page.locator('#search').fill('Snake'); assert page.locator('#projects .project').count()==1
        page.locator('#projects .case-trigger').click(); assert page.locator('#case-dialog').evaluate('(d)=>d.open')
        page.keyboard.press('Escape'); assert not page.locator('#case-dialog').evaluate('(d)=>d.open')
        page.locator('[data-filter="All"]').click(); page.locator('#search').fill('Akuma'); assert page.locator('#projects .project').count()==1
        assert page.locator('#projects .project-action').count()==0
        page.locator('#search').fill('no such project'); assert page.locator('#projects .empty').count()==1
        page.locator('#search').fill(''); assert page.locator('#projects .project').count()==12, (errors, page.locator('script[data-inline]').count())
        page.locator('#show-next').click(); page.wait_for_timeout(900); assert page.locator('#show-index').inner_text().startswith('02')
        page.locator('#show-track').focus(); page.keyboard.press('Home'); page.wait_for_timeout(900); assert page.locator('#show-index').inner_text().startswith('01')
        page.locator('.motion-toggle').click(); assert page.locator('.motion-toggle').get_attribute('aria-pressed')=='true'
        page.locator('.motion-toggle').click(); assert page.locator('.motion-toggle').get_attribute('aria-pressed')=='false'
        page2=browser.new_page(viewport={'width':width,'height':height}); page2.route('**/*', lambda route: route.abort()); load(page2, 'resume/index.html'); page.close(); page=page2; assert page.locator('h1').inner_text().replace('\n',' ').startswith('Richard Oliver Martin')
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        assert page.locator('#print-resume').count()==1
        assert not errors, errors
        results.append({'viewport':width,'engine':engine,'status':'PASS'})
        page.close()
    page=browser.new_page(viewport={'width':390,'height':844},reduced_motion='reduce')
    page.route('**/*', lambda route: route.abort())
    load(page, 'index.html'); assert page.locator('.motion-toggle').is_disabled(); assert page.locator('.motion-toggle').get_attribute('aria-pressed')=='true'; results.append({'reduced_motion':'PASS'})
    browser.close()
print(json.dumps(results,indent=2))
