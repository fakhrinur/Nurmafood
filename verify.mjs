import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
let failed = false;

for (const [name, w, h] of [['desktop',1440,1000],['tablet',768,1000],['mobile',390,844],['small',360,800]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  const errs = [];
  page.on('console', m => { if (m.type()==='error') errs.push(m.text()); });
  page.on('pageerror', e => errs.push(e.message));
  await page.goto('http://127.0.0.1:8787/', { waitUntil: 'networkidle', timeout: 60000 });
  
  if (w <= 390) {
    // Racik & Pesan
    await page.getByRole('button', { name: /racik & pesan/i }).first().click();
    await page.waitForTimeout(300);
    await page.getByRole('button', { name: /tambah ke keranjang/i }).click();
    await page.waitForTimeout(300);
    await page.getByRole('button', { name: /lihat keranjang/i }).click();
    await page.waitForTimeout(300);
    
    // Fill customer name in cart
    await page.locator('#customer-name-input').fill('Ahmad Zaky');
    await page.getByRole('button', { name: /simpan pesanan ke db/i }).click();
    await page.waitForTimeout(500);
  } else if (w === 1440) {
    // Test reservation section
    await page.locator('#reservasi input').first().fill('Ahmad Zaky');
    await page.locator('#reservasi select').selectOption('02');
  }

  await page.evaluate(async () => {
    for (let y=0; y<document.body.scrollHeight; y+=500) { window.scrollTo(0,y); await new Promise(r=>setTimeout(r,120)); }
    window.scrollTo(0,0);
  });
  await page.waitForTimeout(800);
  
  const info = await page.evaluate(() => ({
    sw: document.documentElement.scrollWidth,
    cw: document.documentElement.clientWidth,
    brokenImgs: [...document.images].filter(i => !(i.complete && i.naturalWidth>0)).length,
    missingDims: [...document.images].filter(i => !i.getAttribute('width') || !i.getAttribute('height')).length,
    waLinks: [...document.querySelectorAll('a[href*="wa.me"]')].map(a => a.href),
    emDash: document.body.innerText.includes('\u2014'),
  }));
  
  const ok = info.sw === info.cw && info.missingDims === 0 && !info.emDash && errs.length === 0;
  if (!ok) failed = true;
  console.log(name, ok ? 'PASS' : 'FAIL', JSON.stringify({ ...info, waCount: info.waLinks.length, errs }));
  await page.screenshot({ path: `shots/${name}-backend.png`, fullPage: true });
  await page.close();
}

await browser.close();
process.exit(failed ? 1 : 0);
