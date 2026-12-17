# Screenshots de página inteira em 3 larguras + erros de console/CSP + checagens simples.
import sys, json
from playwright.sync_api import sync_playwright
url = sys.argv[1]; out = sys.argv[2]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome")
    for w in (1440, 768, 390):
        pg = b.new_page(viewport={"width": w, "height": 900})
        erros = []
        pg.on("console", lambda m: erros.append(f"{m.type}: {m.text}") if m.type in ("error", "warning") else None)
        pg.on("pageerror", lambda e: erros.append(f"pageerror: {e}"))
        pg.goto(url, wait_until="networkidle")
        pg.evaluate("document.fonts.ready")
        # rola até o fim para disparar as revelações
        h = pg.evaluate("document.body.scrollHeight")
        y = 0
        while y < h:
            pg.mouse.wheel(0, 700); y += 700; pg.wait_for_timeout(60)
            h = pg.evaluate("document.body.scrollHeight")
        pg.wait_for_timeout(1200)
        pg.evaluate("window.scrollTo(0,0)"); pg.wait_for_timeout(300)
        info = pg.evaluate("""() => {
          const r = {};
          r.overflowX = document.documentElement.scrollWidth > innerWidth;
          r.h1 = [...document.querySelectorAll('h1')].map(e=>e.textContent);
          const heads=[...document.querySelectorAll('h1,h2,h3')].map(e=>{const lh=parseFloat(getComputedStyle(e).lineHeight)||parseFloat(getComputedStyle(e).fontSize);return {t:e.textContent.slice(0,40),lines:Math.round(e.getBoundingClientRect().height/lh)}}).filter(x=>x.lines>2);
          r.headlinesOver2 = heads;
          r.fonts=[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family).filter((v,i,a)=>a.indexOf(v)===i);
          r.imgsNoAlt=[...document.images].filter(i=>!i.hasAttribute('alt')).length;
          r.hidden=[...document.querySelectorAll('.revelar')].filter(e=>!e.classList.contains('visivel')).length;
          return r;}""")
        pg.screenshot(path=f"{out}-{w}.png", full_page=True)
        print(w, json.dumps(info, ensure_ascii=False)); print("  console:", erros[:8])
        pg.close()
    b.close()
