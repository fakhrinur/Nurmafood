import { chromium } from 'playwright-core';
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
const p = await ctx.newPage();

await p.goto('http://127.0.0.1:8787/', { waitUntil: 'networkidle' });

// Add item to cart
await p.getByRole('button', { name: /racik & pesan/i }).first().click();
await p.waitForTimeout(300);
await p.getByRole('button', { name: /tambah ke keranjang/i }).click();
await p.waitForTimeout(300);
await p.getByRole('button', { name: /lihat keranjang/i }).click();
await p.waitForTimeout(300);

// Fill name and save order
await p.locator('#customer-name-input').fill('Doni Prasetyo');
await p.getByRole('button', { name: /simpan pesanan ke db/i }).click();
await p.waitForTimeout(500);

// Review modal should pop up
const reviewModalVisible = await p.locator('text=Tulis Ulasan').isVisible();
console.log('Review Modal Visible:', reviewModalVisible);

// Fill review
await p.locator('#review-comment').fill('Nasi goreng bebeknya sangat enak dan rempahnya kerasa!');
await p.getByRole('button', { name: /kirim ulasan/i }).click();
await p.waitForTimeout(500);

// Verify review appears in section
await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await p.waitForTimeout(500);

const reviewText = await p.locator('text=Nasi goreng bebeknya sangat enak').count();
console.log('Review in page count:', reviewText);

await b.close();
