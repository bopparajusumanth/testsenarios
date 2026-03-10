
const { test, expect } = require('@playwright/test');

test.describe('EMI Bar Chart Validation', () => {
	test('Validate EMI Bar Chart for Personal Loan', async ({ page }) => {
		// 1. Launch the application URL
		await page.goto('https://emicalculator.net/');

		// 2. Navigate to the Personal Loan tab
		await page.click('//a[normalize-space()= "Personal Loan"]');
     
		await page.waitForSelector('#personal-loan-calculator');
        await page.waitForTimeout(2000);

		// 3. Set values using sliders or input fields
		// Set Personal Loan Amount: 10L (1000000)
		await page.fill('#loanamount', '1000000');
		// Set Interest Rate: 12%
		await page.fill('#loaninterest', '12');
		// Set Tenure: 5 Years
		await page.fill('#loanterm', '5');
		// Trigger calculation
		await page.click('body');
		await page.waitForTimeout(1000);

		// 4. Modify the month using the calendar widget
		// (Assuming the widget has selector '#loanstartmonth' and a dropdown or calendar)
		await page.click('#loanstartmonth');  //input[@id='startmonthyear']
		// Select the next month (example, adjust as needed)
		const monthOptions = await page.$$('#loanstartmonth option');
		if (monthOptions.length > 1) {
			await monthOptions[1].click();
		}

		// 5. Verify the visibility and availability of the bar chart
		const barChart = await page.$('#emibarchart');
		expect(barChart).not.toBeNull();
		await expect(barChart).toBeVisible();

		// 6. Count the total number of bars available in the chart
		// (Assuming bars are SVG rects inside #emibarchart svg)
		const bars = await page.$$('#emibarchart svg rect');
		console.log('Total bars in chart:', bars.length);
		expect(bars.length).toBeGreaterThan(0);

		// 7. Retrieve and validate the values displayed in the tooltip of any single bar
		// Hover over the first bar
		if (bars.length > 0) {
			await bars[0].hover();
			// Wait for tooltip to appear (assuming selector '.highcharts-tooltip')
			const tooltip = await page.waitForSelector('.highcharts-tooltip', { timeout: 2000 });
			const tooltipText = await tooltip.textContent();
			console.log('Tooltip text:', tooltipText);
			expect(tooltipText).not.toBeNull();
			expect(tooltipText).toContain('EMI'); // Adjust as per actual tooltip content
		}
	});
});
