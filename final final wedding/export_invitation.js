const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  const htmlFile = path.resolve(__dirname, 'wedding_invitation_final.html');
  const outputFile = path.resolve(__dirname, 'wedding_invitation_1080x1920.png');

  console.log('Launching browser...');
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();

  // Set viewport to exactly 1080×1920
  await page.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });

  // Load the local HTML file
  await page.goto(`file:///${htmlFile.replace(/\\/g, '/')}`, {
    waitUntil: 'networkidle0',
    timeout: 30000
  });

  // Wait for fonts to load
  await new Promise(r => setTimeout(r, 2500));

  // Take full-page screenshot clipped to 1080×1920
  await page.screenshot({
    path: outputFile,
    type: 'png',
    clip: { x: 0, y: 0, width: 1080, height: 1920 }
  });

  await browser.close();
  console.log(`✅ Exported: ${outputFile}`);
})();
