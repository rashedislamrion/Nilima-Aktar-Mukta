import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('BROWSER CONSOLE:', msg.type(), msg.text()));
  page.on('pageerror', error => console.log('BROWSER ERROR:', error.message, error.stack));
  
  page.on('response', response => {
    if (!response.ok()) {
      console.log('RESPONSE NOT OK:', response.status(), response.url());
    }
  });

  await page.goto('http://localhost:3000/admin', { waitUntil: 'networkidle0' });
  
  const bodyHTML = await page.evaluate(() => document.body.innerHTML);
  console.log('BODY HTML FOR /admin:\\n', bodyHTML);
  
  await browser.close();
})();
