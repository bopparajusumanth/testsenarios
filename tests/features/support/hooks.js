const { Before, After, setDefaultTimeout} = require('@cucumber/cucumber');
const { chromium } = require('playwright');

setDefaultTimeout(80 * 1000);

Before(async function () {
 this.browser = await chromium.launch({ headless: false });
 this.page = await this.browser.newPage();
});

After(async function () {
  if (this.page) await this.page.close();
  if (this.browser) await this.browser.close();
});

