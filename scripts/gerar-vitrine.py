# Gera os placeholders da vitrine a partir da rota temporária /render-vitrine.
import sys
from playwright.sync_api import sync_playwright

base = sys.argv[1]
out = sys.argv[2]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome")
    pg = b.new_page(viewport={"width": 1200, "height": 1400}, device_scale_factor=1)
    pg.goto(base + "/render-vitrine", wait_until="networkidle")
    pg.evaluate("document.fonts.ready")
    pg.wait_for_timeout(800)
    for el in pg.query_selector_all("[data-shot]"):
        path = el.get_attribute("data-shot")
        el.screenshot(path=out + path, type="jpeg", quality=86)
        print(path)
    b.close()
