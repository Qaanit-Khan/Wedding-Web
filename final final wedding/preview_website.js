const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  const htmlFile = path.resolve(__dirname, 'index.html.html');
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  const page = await browser.newPage();

  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  await page.goto(`file:///${htmlFile.replace(/\\/g, '/')}`, { waitUntil: 'networkidle0', timeout: 30000 });
  await new Promise(r => setTimeout(r, 3000));

  // Loading screen
  await page.screenshot({ path: path.resolve(__dirname, 'new_loading.png'), type: 'png' });
  console.log('1. Loading screen');

  // Enter
  await page.click('#enter-btn');
  await new Promise(r => setTimeout(r, 1500));
  await page.screenshot({ path: path.resolve(__dirname, 'new_hero.png'), type: 'png' });
  console.log('2. Hero section');

  // Scroll to countdown
  await page.evaluate(() => { window.scrollTo(0, window.innerHeight); });
  await new Promise(r => setTimeout(r, 1200));
  await page.screenshot({ path: path.resolve(__dirname, 'new_countdown.png'), type: 'png' });
  console.log('3. Countdown');

  // Scroll to couple
  await page.evaluate(() => document.getElementById('invitation').scrollIntoView());
  await new Promise(r => setTimeout(r, 1200));
  await page.screenshot({ path: path.resolve(__dirname, 'new_couple.png'), type: 'png' });
  console.log('4. Couple');

  // Scroll to events
  await page.evaluate(() => document.getElementById('events').scrollIntoView());
  await new Promise(r => setTimeout(r, 1200));
  await page.screenshot({ path: path.resolve(__dirname, 'new_events.png'), type: 'png' });
  console.log('5. Events');

  // Scroll to blessings
  await page.evaluate(() => document.getElementById('blessings').scrollIntoView());
  await new Promise(r => setTimeout(r, 1200));
  await page.screenshot({ path: path.resolve(__dirname, 'new_blessings.png'), type: 'png' });
  console.log('6. Blessings');

  await browser.close();
  console.log('\nDone!');
})();
