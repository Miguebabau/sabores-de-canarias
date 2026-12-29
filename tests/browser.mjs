import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
const root = 'dist/sabores-de-canarias/browser/';
const prefix = '/sabores-de-canarias/';
const server = createServer(async (req, res) => {
  const file = req.url.slice(prefix.length) || 'index.html';
  if (!req.url.startsWith(prefix) || !/^[\w./-]+$/.test(file) || file.includes('..')) {
    res.writeHead(404);
    res.end();
    return;
  }
  const types = {
    js: 'text/javascript',
    html: 'text/html',
    css: 'text/css',
    webp: 'image/webp',
    svg: 'image/svg+xml',
  };
  try {
    const buffer = await readFile(root + file);
    res.setHeader('Content-Type', types[file.split('.').pop()]);
    res.end(buffer);
  } catch {
    res.writeHead(404);
    res.end();
  }
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const browser = await chromium.launch({ channel: 'chrome', headless: true }).catch((error) => {
  server.close();
  throw error;
});
try {
  console.log(browser.version());
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  page.setDefaultTimeout(4000);
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(response.url());
  });
  const url = 'http://127.0.0.1:' + server.address().port + prefix;
  await page.goto(url);
  const loc = (selector) => page.locator(selector);
  const click = async (selector) => {
    await loc(selector).first().click();
    await page.evaluate(
      () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
    );
  };
  await loc('article').first().waitFor();
  for (const [width, columns] of [
    [1440, 4],
    [1024, 3],
    [768, 2],
    [390, 1],
    [320, 1],
  ]) {
    await page.setViewportSize({ width, height: 900 });
    assert.equal(
      await loc('.grid').evaluate(
        (el) => getComputedStyle(el).gridTemplateColumns.split(' ').length,
      ),
      columns,
    );
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);

    console.log(width, columns);
  }
  await page.setViewportSize({ width: 1280, height: 900 });
  for (const image of await loc('article img').all()) {
    await image.scrollIntoViewIfNeeded();
    await image.evaluate((img) => img.decode());
  }
  assert.equal(await loc('article img').count(), 12);
  assert.equal(await loc('.provisional').count(), 0);
  const images = await loc('article img').evaluateAll((items) => items.map((item) => item.src));
  assert.equal(new Set(images).size, 12);
  assert.ok(images.every((src) => src.startsWith(url + 'images/tarjetas/') && src.endsWith('.webp')));
  for (const src of images) {
    const full = src.replace('/tarjetas/', '/');
    await page.evaluate(async (url) => {
      const image = new Image();
      image.src = url;
      await image.decode();
    }, full);
  }
  console.log('12 imágenes cargadas');
  await click('.like');
  await page.reload();
  await click('nav a:last-child');
  assert.equal(await loc('article').count(), 1);
  await click('.like');
  await click('.reset');
  assert.equal(await loc('article').count(), 12);
  console.log('Favoritos y recarga');
  await loc('input').fill('ESCALDON');
  await loc('article:has-text("Escaldón")').waitFor();
  await page.waitForFunction(() => document.querySelectorAll('article').length === 1);
  assert.equal(await loc('article').count(), 1);
  await click('.categories button:nth-child(4)');
  await loc('.empty').waitFor();
  await click('.reset');
  await click('.categories button:nth-child(3)');
  await click('.open');
  await loc('dialog.detail[open]').waitFor();
  assert.equal(await loc(':focus').getAttribute('aria-label'), 'Cerrar receta');
  await click('.portions button:last-child');
  assert.match(await loc('.ingredients li').first().innerText(), /500 g/);
  assert.match(await loc('.ingredients li').last().innerText(), /al gusto/);
  await click('.zoom');
  await loc('.viewer[open]').waitFor();
  await page.keyboard.press('ArrowLeft');
  await loc('figcaption:has-text("Potaje")').waitFor();
  assert.match(await loc('figcaption').innerText(), /Potaje/);
  await click('.next');
  await page.keyboard.press('ArrowRight');
  await loc('figcaption:has-text("Sancocho")').waitFor();
  assert.match(await loc('figcaption').innerText(), /Sancocho/);
  await page.keyboard.press('Escape');
  await loc('.viewer[open]').waitFor({ state: 'hidden' });
  assert.equal(await loc(':focus').getAttribute('aria-label'), 'Ampliar imagen');
  await page.keyboard.press('Escape');
  await loc('.detail').waitFor({ state: 'detached' });
  assert.equal(await loc(':focus').innerText(), 'Ropa vieja canaria');
  console.log('Modal, navegación, cantidades y foco');
  await click('.reset');
  await page.setViewportSize({ width: 320, height: 680 });
  await click('article:has-text("Quesillo") .open');

  await click('.zoom');
  await loc('.viewer img').evaluate((img) => img.decode());
  assert.doesNotMatch(await loc('.viewer').innerText(), /provisional/i);
  await click('.viewer .close');
  await click('.detail .close');
  await click('footer a');
  await loc('h1').waitFor();
  assert.equal(await loc('a[href*="commons.wikimedia.org"]').count(), 7);
  assert.match(await loc('main').innerText(), /ChatGPT/);
  assert.deepEqual(errors, []);
  console.log('Cierre por botones, créditos y consola');
} finally {
  await browser.close();
  server.close();
}
