"""Makes both share cards from the running site, so they use its own fonts, logo and kit picture.

    npx next start -p 3027 &
    python3 scripts/share-cards.py http://127.0.0.1:3027

Needs Playwright for Python. Change the words here when the headline changes, and the alt text in `src/lib/meta.ts`
and `src/app/*-image.alt.txt`.
"""

import shutil
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:3000"

CARDS = {
    "en": {
        "path": "/",
        "out": "src/app/opengraph-image.png",
        "lines": ["Always watching your", "Fridge and Freezer", "temperatures."],
        "sub": "Temperature monitoring for kitchens in Qatar",
        "css": "h1{font-size:66px;line-height:1.06;letter-spacing:-.025em;margin:54px 0 0} p{margin:30px 0 0}"
        " .words{left:80px} .kit{right:-40px;width:560px;bottom:44px}",
    },
    "ar": {
        "path": "/ar",
        "out": "public/opengraph-image-ar.png",
        "lines": ["عيننا دائمًا على حرارة", "ثلاجاتك وفريزراتك."],
        "sub": "مراقبة درجات الحرارة للمطابخ في قطر",
        "css": "h1{font-size:70px;line-height:1.3;letter-spacing:0;margin:44px 0 0} p{margin:26px 0 0}"
        " .words{right:80px} .kit{left:10px;width:560px;bottom:44px}",
    },
}

DRAW = """({lines, sub, css, rtl}) => {
  const font = getComputedStyle(document.querySelector('h1')).fontFamily;
  document.querySelectorAll('body > *').forEach((el) => el.remove());
  const card = document.createElement('div');
  card.innerHTML = `<style>
    html,body{margin:0;overflow:hidden!important;scrollbar-gutter:auto!important}
    .card{position:fixed;inset:0;z-index:9999;background:#22104f;color:#fff;overflow:hidden;font-family:${font}}
    .words{position:absolute;top:78px}
    .words img{display:block;height:35px;width:auto}
    .card h1{font-family:${font};font-weight:800;white-space:nowrap;color:#fff}
    .card h1 span{display:block} .card h1 span:nth-child(2){color:#2dd4a0}
    .card p{font-size:24px;font-weight:500;color:#cbc3e3}
    .kit{position:absolute;height:auto}
    ${css}
  </style><div class="card" dir="${rtl ? 'rtl' : 'ltr'}">
    <img class="kit" src="/photos/kit.png" alt="">
    <div class="words"><img src="/brand/natour-logo-reverse.svg" alt="">
      <h1>${lines.map((l) => `<span>${l}</span>`).join('')}</h1><p>${sub}</p></div></div>`;
  document.body.append(card);
  return Promise.all([...card.querySelectorAll('img')].map((i) => i.decode())).then(() => document.fonts.ready).then(() => {
    const box = (q) => { const r = card.querySelector(q).getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map(Math.round); };
    return {logo: box('.words img'), h1: box('h1'), p: box('p'), kit: box('.kit')};
  });
}"""

with sync_playwright() as p:
    browser = p.chromium.launch()
    for locale, card in CARDS.items():
        page = browser.new_page(viewport={"width": 1200, "height": 630})
        page.goto(BASE + card["path"], wait_until="load")
        print(locale, page.evaluate(DRAW, {**{k: card[k] for k in ("lines", "sub", "css")}, "rtl": locale == "ar"}))
        page.wait_for_timeout(300)
        page.screenshot(path=ROOT / card["out"])
    browser.close()

shutil.copy(ROOT / CARDS["en"]["out"], ROOT / "src/app/twitter-image.png")
