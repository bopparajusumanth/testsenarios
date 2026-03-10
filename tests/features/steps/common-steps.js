const { Given, When, Then } = require('@cucumber/cucumber');

Given('I launch the EMI calculator application', async function () {
    // We use 'this.page' which is initialized in your hooks.js Before hook
    await this.page.goto('https://emicalculator.net/');
});
