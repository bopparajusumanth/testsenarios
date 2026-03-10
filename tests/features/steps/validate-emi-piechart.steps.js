

const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

// Standard mathematical formula for calculating EMI
function calculateEMI(principal, annualRate, tenureYears) {
    const r = annualRate / 12 / 100;
    const n = tenureYears * 12;
    const emi = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return Math.round(emi);
}


When('I navigate to the {string} tab', async function (tabName) {
    await this.page.locator(`text=${tabName}`).click();
});

When('I manually input Home Loan Amount as {string}, Interest Rate as {string}, and Tenure as {string} Years', async function (amount, rate, tenure) {

    this.page.fill('#loanamount', amount);
    this.page.fill('#loaninterest', rate);
    this.page.fill('#loanterm', tenure);

    // Function to mimic a human clearing the field and typing slowly
    const typeLikeHuman = async (page, selector, value) => {
        const input = page.locator(selector);
        
        // Triple-click highlights all text natively
        await input.click({ clickCount: 3 });
        await page.keyboard.press('Backspace');
        await page.waitForTimeout(2000); // Brief pause to register the empty field
        
        // Type characters one by one so the site's comma-formatting script triggers
        await input.pressSequentially(value, { delay: 100 });
        
        // Tab away to lock in the value
        await page.keyboard.press('Tab');
        await page.waitForTimeout(1000); 
    };

    // Apply to all three input fields
    await typeLikeHuman(this.page, '#loanamount', amount);
    await typeLikeHuman(this.page, '#loaninterest', rate);
    await typeLikeHuman(this.page, '#loanterm', tenure);
    
    // Final wait for the pie chart rendering animation to complete
    await this.page.waitForTimeout(5000); 
});

Then('I calculate the EMI and validate it matches the application output', async function () {
    const calculatedEMI = calculateEMI(this.currentAmount, this.currentRate, this.currentTenure);
    
    const uiEmiText = await this.page.locator('#emiamount').innerText();
    const uiEmiValue = parseFloat(uiEmiText.replace(/,/g, ''));

    // Validate (allowing a margin of error of +/- 2 for standard rounding differences)
    expect(Math.abs(uiEmiValue - calculatedEMI)).toBeLessThanOrEqual(2);
});

Then('I verify the visibility of the pie chart', async function () {
    const pieChart = this.page.locator('.highcharts-pie-series');
    await expect(pieChart).toBeVisible();
});

Then('I extract values from the pie chart and verify they are greater than zero', async function () {
    const pieValues = await this.page.locator('.highcharts-data-label text').allInnerTexts();
    
    for (const val of pieValues) {
        // Strip commas and percentage signs before converting to a number
        const numVal = parseFloat(val.replace(/,/g, '').replace(/%/g, ''));
        expect(numVal).toBeGreaterThan(0);
    }
});
