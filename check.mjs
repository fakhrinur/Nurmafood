import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
for (const [name, w, h] of [['desktop',1440,1000],['tablet',768,1000],['mobile',390,844],['small',360,800]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  const errs = [];
  page.on('console', m => { if (m.type()==='error') errs.push(m.text()); });
  page.on('pageerror', e => errs.push(e.message));
  await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle', timeout: 60000 });
  await page.evaluate(async () => {
    for (let y=0; y<document.body.scrollHeight; y+=500) { window.scrollTo(0,y); await new Promise(r=>setTimeout(r,120)); }
    window.scrollTo(0,0);
  });
  await page.waitForTimeout(1500);
  const info = await page.evaluate(() => ({
    sw: document.documentElement.scrollWidth,
    cw: document.documentElement.clientWidth,
    imgs: [...document.images].map(i => ({ok: i.complete && i.naturalWidth>0, alt: i.alt})),
    h1: document.querySelector('h1')?.innerText,
  }));
  console.log(name, JSON.stringify(info), 'errors:', errs);
  await page.screenshot({ path: `shots/${name}.png`, fullPage: true });
  await page.close();
}
await browser.close();
