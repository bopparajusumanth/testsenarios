const { test, expect } = require('@playwright/test');

// const scenarios = [
//   { amount: 2500000, rate: 10, tenure: 10 }, 
//   { amount: 5000000, rate: 7.5, tenure: 15 }, 
// ];

// function calculateEMI(P, R, N) {
//   // P = principal, R = monthly interest rate, N = number of months
//   return Math.round((P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1));
// }

// test.describe('EMI Calculator Home Loan Pie Chart', () => {
//   for (const { amount, rate, tenure } of scenarios) {
//     test(`Validate EMI and Pie Chart for amount: ${amount}, rate: ${rate}, tenure: ${tenure}`, async ({ page }) => {
//       await page.goto('https://emicalculator.net/');
//       // Ensure Home Loan tab is selected
//       await page.click('a[href="#home-loan"]');
//       await page.waitForSelector('#home-loan-calculator');

//       // Fill values (amount in lakhs)
//       await page.fill('#loanamount', (amount / 100000).toString());
//       await page.fill('#loaninterest', rate.toString());
//       await page.fill('#loanterm', tenure.toString());
//       await page.click('body'); // Trigger calculation
//       await page.waitForSelector('#emiamount');

//       // Calculate expected EMI
//       const P = amount;
//       const R = rate / 12 / 100;
//       const N = tenure * 12;
//       const expectedEMI = calculateEMI(P, R, N);

//       // Validate EMI
//       const displayedEMI = await page.textContent('#emiamount');
//       const displayedEMINum = Number(displayedEMI.replace(/[^\d.]/g, ''));
//       expect(Math.abs(displayedEMINum - expectedEMI)).toBeLessThanOrEqual(2);

//       // Validate pie chart is visible
//       const pieChart = await page.$('#emipiechart');
//       expect(pieChart).not.toBeNull();
//       expect(await pieChart.isVisible()).toBe(true);

//       // Extract values from summary table
//       const summaryRows = await page.$$('#emipiechart_summary tbody tr');
//       let principal = 0, interest = 0;
//       for (const row of summaryRows) {
//         const label = (await row.$eval('td:first-child', el => el.textContent)).trim().toLowerCase();
//         const value = Number((await row.$eval('td:last-child', el => el.textContent)).replace(/[^\d.]/g, ''));
//         if (label.includes('principal')) principal = value;
//         if (label.includes('interest')) interest = value;
//       }
//       expect(principal).toBeGreaterThan(0);
//       expect(interest).toBeGreaterThan(0);
//     });
//   }
// });


const scenarios = [
    { name: 'Scenario A', amount: '2500000', rate: '10', tenure: '10' },
    { name: 'Scenario B', amount: '5000000', rate: '7.5', tenure: '15' }
];

test.describe('EMI Calculator Validation', () => {
    
    test('Calculate and Validate Home Loan EMI', async ({ page }) => {
        await page.goto('https://emicalculator.net/');
        
        // 1. Navigate to Home Loan Tab
        await page.getByLabel('Home Loan Amount').click();
     
    
        // ('li#home-loan a');

        for (const scenario of scenarios) {
            console.log(`Running ${scenario.name}...`);

            // 2. Input Values (Home Loan Amount, Interest Rate, Tenure)
            // We use fill() on the text inputs associated with the sliders
            await page.fill('#loanamount', scenario.amount);
            await page.fill('#loaninterest', scenario.rate);
            await page.fill('#loanterm', scenario.tenure);
            
            // Trigger calculation by pressing Enter or clicking elsewhere
            await page.keyboard.press('Enter');

            // 3. Extract UI Result
            const uiEmiText = await page.locator('#emiamount span').innerText();
            const uiEmiValue = parseFloat(uiEmiText.replace(/,/g, ''));

            // 4. Manual Calculation for Validation
            const P = parseFloat(scenario.amount);
            const annualRate = parseFloat(scenario.rate);
            const n = parseFloat(scenario.tenure) * 12;
            const r = annualRate / 12 / 100;

            const calculatedEmi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
            
            // 5. Validation (Allowing for small rounding differences)
            console.log(`UI EMI: ${uiEmiValue}, Calculated: ${calculatedEmi.toFixed(2)}`);
            expect(Math.abs(uiEmiValue - calculatedEmi)).toBeLessThan(1);

            // 6. Pie Chart Visibility
            const pieChart = page.locator('#emipiechart');
            await expect(pieChart).toBeVisible();

            // 7. Extract Pie Chart Values (Total Interest & Principal)
            // These are usually found in the highcharts-data-label-color sections
            const totalInterestText = await page.locator('#emitotalinterest span').innerText();
            const totalPrincipalText = await page.locator('#emiamount span').innerText(); // Or specific total field

            const totalInterest = parseFloat(totalInterestText.replace(/,/g, ''));
            
            // Validation: Pass if values > 0
            expect(totalInterest).toBeGreaterThan(0);
            console.log(`${scenario.name} Passed: Pie chart values are valid.`);
        }
    });
});