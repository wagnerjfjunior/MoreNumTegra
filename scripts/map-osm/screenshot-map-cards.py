from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for slug,sel in (('ampere-brooklin','.map-card'),('claris-casa-e-clube','.mnt-map-card')):
        pg=b.new_page(viewport={'width':1280,'height':900})
        pg.goto(f'http://localhost:8099/src-greenn/empreendimentos/{slug}/index.html',wait_until='domcontentloaded')
        pg.wait_for_timeout(1500)
        el=pg.locator(sel).first; el.scroll_into_view_if_needed(); pg.wait_for_timeout(500)
        el.screenshot(path=f'/tmp/card-{slug}.png')
        print(slug, el.locator('a[href^="https://wa.me"]').count(), el.inner_text().replace('\n',' | ')[:200])
    b.close()
