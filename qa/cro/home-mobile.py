"""Run from the repository root. All requests stay local."""
import os
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

root = Path.cwd()
def serve(route):
    url = urlsplit(route.request.url)
    file = (root / (url.path.lstrip('/') or 'src-greenn/preview/index.html')).resolve()
    if (url.hostname == 'www.moretegra.com.br' and route.request.method == 'GET'
            and file.is_relative_to(root) and file.is_file()):
        route.fulfill(path=file)
    else:
        route.abort()

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),
                                 proxy={'server': 'http://127.0.0.1:9', 'bypass': '<-loopback>,127.0.0.1,localhost'})  # rede morta: teste nunca vira visita
    for width in (360, 390, 1280):
        page = browser.new_page(viewport={'width':width,'height':844}, has_touch=True)
        page.set_default_timeout(3500)
        page.route('**/*', serve)
        page.goto('https://www.moretegra.com.br/')
        loc = page.locator
        loc('[data-mnt-v3-reject]').tap()
        assert loc('h1').count() == 1
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        cards = loc('[data-project-grid] > *')
        total = cards.count()
        loc('[data-quick-zone="Zona Oeste"]').tap()
        assert 0 < cards.count() < total
        if width < 760:
            loc('[data-status-mobile]').select_option('entregue')
        else:
            loc('[data-filter-status="entregue"]').click()
        assert loc('[data-filter-status="entregue"]').get_attribute('aria-pressed') == 'true'
        loc('[data-clear-filters]').tap()
        assert cards.count() == total
        video = loc('[data-hero-video]')
        assert not video.locator('iframe').count()
        assert video.evaluate('e=>getComputedStyle(e).cursor') == 'pointer'
        if width < 760:
            video.tap()
        else:
            video.press('Enter')
        assert video.locator('iframe').count() == 1
        assert not video.locator('.mt-video-overlay').is_visible()
        link = loc('.mt-video-note a')
        assert link.is_visible() and link.get_attribute('href').endswith('watch?v='+video.get_attribute('data-video-id'))
        print('PASS', width, total)
        page.close()
    browser.close()
