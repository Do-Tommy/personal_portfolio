import { createRequire } from 'node:module'
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

// Use installed Chrome for the same local variable fonts and pixel rendering as the site.
const { chromium } = createRequire(import.meta.url)('playwright-core')
const asset = async (file, type) => {
  const bytes = await readFile(new URL('../' + file, import.meta.url))
  return 'data:' + type + ';base64,' + bytes.toString('base64')
}
const font = (name, axis) => asset(
  `node_modules/@fontsource-variable/${name}/files/${name}-latin-${axis}-normal.woff2`, 'font/woff2'
)
const output = fileURLToPath(new URL('../public/metaImage.jpg', import.meta.url))
const browser = await chromium.launch({ channel: 'chrome' })
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
  await page.setContent(`<!doctype html><html lang="en"><meta charset="utf-8">
    <style>
      @font-face {font-family:Fraunces;src:url(${await font('fraunces','opsz')});font-weight:100 900}
      @font-face {font-family:Lexend;src:url(${await font('lexend','wght')});font-weight:100 900}
      body {margin:0;color:#142f28;font-family:Lexend;background:radial-gradient(ellipse at 86% 43%,#ddf2cf,transparent 63%),#fafbf5}
      body:before {content:'';position:absolute;inset:0;background:radial-gradient(#73976455 1.4px,transparent 1.6px) 0 0/22px 22px;mask-image:linear-gradient(90deg,transparent 20%,black 65%)}
      .portrait {position:absolute;right:45px;top:42px;width:448px;height:546px;object-fit:cover;object-position:42% center;border-radius:36px;box-shadow:0 12px 28px #143c241c}
      .brand {position:absolute;top:69px;left:70px;display:flex;align-items:center;gap:14px;font-size:29px;font-weight:550;letter-spacing:-1px}
      main {position:absolute;left:70px;top:218px}
      h1 {font:530 132px/1.1 Fraunces;letter-spacing:-.065em;word-spacing:.065em;margin:0}
      span,h2 {color:#287151}
      h2 {font:500 54px/1.2 Lexend;letter-spacing:-.055em;margin:10px 0 0}
      .cat {position:absolute;left:440px;top:194px;width:86px;image-rendering:pixelated}
      .location {position:absolute;left:74px;bottom:80px;display:flex;align-items:center;gap:12px;color:#345f4a;font:600 23px monospace;letter-spacing:2px}
    </style>
    <svg width="1200" height="630" fill="none">
      <path d="M358 92H466L510 48H698M528 584H356L318 546H304M0 490H240L275 455H510L553 498H685" stroke="#c8ddc4" stroke-width="2"/>
      <path d="M396 92h22M122 490h24" stroke="#509267" stroke-width="6" stroke-linecap="round"/>
      <path d="M568 498h23" stroke="#dc9131" stroke-width="6" stroke-linecap="round"/>
    </svg>
    <div class="brand"><svg viewBox="0 0 36 36" width="53" height="53" shape-rendering="crispEdges">
      <path fill="#194b3c" d="M2 12h32v21H2zM16 6h3v7h-3z"/>
      <path fill="#5d9c4e" d="M7 3h7v2h3v5h-7V8H7zM19 4h3V2h8v5h-3v2h-8z"/>
      <path stroke="#e3fbc3" stroke-width="2.5" fill="none" d="m9 18 5 4-5 4m8 0h9"/>
    </svg>tommydo.dev</div>
    <img class="portrait" src="${await asset('public/DSC00639.jpg','image/jpeg')}" alt="Tommy Do">
    <main><h1>Tommy Do<span>.</span></h1><h2>Network Engineer</h2></main>
    <img class="cat" src="${await asset('public/tabby.png','image/png')}" alt="">
    <div class="location"><svg width="24" height="28" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2">
      <path d="M20 10Q20 15 12 22Q4 15 4 10A8 8 0 1 1 20 10Z"/><circle cx="12" cy="10" r="3"/>
    </svg>SAN JOSE, CA</div></html>`)
  await page.evaluate(async () => {
    await document.fonts.ready
    await Promise.all([...document.images].map(image => image.decode()))
  })
  await page.screenshot({ path: output, type: 'jpeg', quality: 95 })

  // Compact previews need their own composition. A center crop loses the name and face.
  await page.setViewportSize({ width: 800, height: 800 })
  await page.addStyleTag({ content: `
    body>svg, .brand, .location {display:none}
    body:before {mask-image:none}
    .portrait {inset:32px auto auto 32px;width:736px;height:480px;object-position:50% 20%}
    main {top:530px;left:0;width:100%;text-align:center}
    h1 {font-size:124px}
    h2 {font-size:56px;margin-top:0}
    .cat {top:481px;left:88px;width:100px}
  ` })
  await page.screenshot({
    path: fileURLToPath(new URL('../public/share-square.jpg', import.meta.url)),
    type: 'jpeg', quality: 92
  })
} finally {
  await browser.close()
}
