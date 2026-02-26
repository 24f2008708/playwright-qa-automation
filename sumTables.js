const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  const seeds = [49,50,51,52,53,54,55,56,57,58];
  let grandTotal = 0;

  for (let seed of seeds) {
    const url = `https://sanand0.github.io/tdsdata/js_table/?seed=${seed}`;
    console.log(`Visiting ${url}`);

    await page.goto(url);

    const numbers = await page.$$eval('table td', cells =>
      cells.map(td => parseFloat(td.innerText))
           .filter(num => !isNaN(num))
    );

    const sum = numbers.reduce((a, b) => a + b, 0);
    grandTotal += sum;
  }

  console.log("FINAL TOTAL:", grandTotal);

  await browser.close();
})();
