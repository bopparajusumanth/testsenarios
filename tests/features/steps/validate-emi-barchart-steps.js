

const { When, Then } = require('@cucumber/cucumber');
const assert = require('assert');

When('I navigate to the Personal Loan tab', async function () {
    // Select Personal Loan Tab
    await this.page.click('li#personal-loan a');
});

When('I set Personal Loan Amount to {int}, Interest Rate to {int}, and Tenure to {int} years', async function (amount, rate, tenure) {
    // Interacting with input boxes (connected to sliders)
    await this.page.fill('#loanamount', amount.toString());
    await this.page.fill('#loaninterest', rate.toString());
    await this.page.fill('#loanterm', tenure.toString());
    await this.page.keyboard.press('Enter');
});

When('I modify the start month using the calendar widget', async function () {
    // Click the calendar input
    await this.page.click('#startmonthyear');
    // Select a month (e.g., June) - adjust selector based on actual widget structure
    await this.page.click('.month.available:has-text("Jun")'); 
});

Then('I should see the EMI bar chart', async function () {
    const barChart = this.page.locator('#emibarchart');
    await barChart.waitFor({ state: 'visible' });
    assert(await barChart.isVisible(), 'Bar chart is not visible');
});

Then('I count the total number of bars in the chart', async function () {
    // Highcharts bars are usually rect elements with class 'highcharts-point'
    const bars = await this.page.$$('.highcharts-series-group rect.highcharts-point');
    console.log(`Total bars found: ${bars.length}`);
    assert(bars.length > 0, 'No bars found in the chart');
});

Then('I validate the values displayed in a bar tooltip', async function () {
    // 1. Hover over the first bar to trigger tooltip
    const firstBar = this.page.locator('.highcharts-series-group rect.highcharts-point').first();
    await firstBar.hover();

    // 2. Wait for tooltip to appear
    const tooltip = this.page.locator('.highcharts-tooltip');
    await tooltip.waitFor({ state: 'visible' });

    // 3. Extract and validate text
    const tooltipText = await tooltip.innerText();
    console.log(`Tooltip Content: ${tooltipText}`);
    
    // Validate that tooltip contains numbers (greater than 0 logic)
    const hasNumbers = /\d/.test(tooltipText);
    assert(hasNumbers, 'Tooltip does not contain numerical data');
});