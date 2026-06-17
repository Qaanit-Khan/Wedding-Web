const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  const htmlFile = path.resolve('c:\\Users\\qaani\\OneDrive\\Desktop\\final final wedding\\index.html.html');
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  const page = await browser.newPage();
  
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(`file:///${htmlFile.replace(/\\/g, '/')}`, { waitUntil: 'networkidle0' });
  
  // Click enter button to close loading screen
  await page.click('#enter-btn');
  await new Promise(r => setTimeout(r, 1000));

  const aosStatus = await page.evaluate(() => {
    const elNames = [
      '.hero-bismillah', '.hero-bismillah-en', '.hero-pre', 
      '.hero-bride', '.hero-ampersand', '.hero-groom-line1', '.hero-groom-line2'
    ];
    
    return elNames.map(selector => {
      const el = document.querySelector(selector);
      if (el) {
        return {
          selector: selector,
          className: el.className,
          opacity: window.getComputedStyle(el).opacity,
          transform: window.getComputedStyle(el).transform,
          visibility: window.getComputedStyle(el).visibility
        };
      }
      return { selector: selector, status: 'not found' };
    });
  });
  
  console.log('AOS Classes and computed styles:');
  console.log(JSON.stringify(aosStatus, null, 2));
  
  await browser.close();
})();
