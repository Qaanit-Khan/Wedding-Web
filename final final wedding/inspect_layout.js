const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  const htmlFile = path.resolve(__dirname, 'index.html.html');
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  const page = await browser.newPage();
  
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(`file:///${htmlFile.replace(/\\/g, '/')}`, { waitUntil: 'networkidle0' });
  
  // Wait a bit
  await new Promise(r => setTimeout(r, 2000));
  
  // Click enter button to close loading screen
  await page.click('#enter-btn');
  await new Promise(r => setTimeout(r, 1000));

  const layout = await page.evaluate(() => {
    const sections = ['hero', 'countdown', 'invitation', 'events', 'timeline', 'blessings'];
    const results = {};
    
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        const rect = el.getBoundingClientRect();
        const style = window.getComputedStyle(el);
        results[id] = {
          id: id,
          offsetTop: el.offsetTop,
          offsetHeight: el.offsetHeight,
          getBoundingClientRect: {
            top: rect.top,
            bottom: rect.bottom,
            height: rect.height,
            width: rect.width
          },
          display: style.display,
          visibility: style.visibility,
          opacity: style.opacity,
          heightStyle: style.height,
          minHeightStyle: style.minHeight
        };
      } else {
        results[id] = 'not found';
      }
    });
    
    // Also get loading screen status
    const loader = document.getElementById('loading-screen');
    if (loader) {
      results['loading-screen'] = {
        className: loader.className,
        display: window.getComputedStyle(loader).display,
        opacity: window.getComputedStyle(loader).opacity,
        visibility: window.getComputedStyle(loader).visibility
      };
    }
    
    return results;
  });
  
  console.log('Layout Analysis:');
  console.log(JSON.stringify(layout, null, 2));
  
  await browser.close();
})();
