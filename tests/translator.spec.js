import { test, expect } from '@playwright/test';
import { testCases } from './testCases';

test.describe('Swift Translator Live Tests', () => {

  // Run before each test
  test.beforeEach(async ({ page }) => {
    // Navigate to the live Swift Translator site
    await page.goto('https://www.swifttranslator.com/');

    // Wait for the main textarea to be visible
    await page.locator('textarea').first().waitFor({ state: 'visible', timeout: 30000 });
  });

  // Loop through all test cases dynamically
  for (const tc of testCases) {
    test(`${tc.id} - ${tc.description}`, async ({ page }) => {
      // Remove any S/M prefix if present
      const inputText = tc.input.replace(/^[SM]\s/, '');

      const singlishInput = page.locator('textarea').first();
      const sinhalaOutput = page.locator('div.h-80.whitespace-pre-wrap');

      // Clear previous input and type new input
      await singlishInput.fill(inputText);

      // Wait for the output div to populate with non-empty text
      await page.waitForFunction(() => {
        const div = document.querySelector('div.h-80.whitespace-pre-wrap');
        return div && div.textContent.trim().length > 0;
      }, { timeout: 90000 });

      // Get the output text
      const outputText = (await sinhalaOutput.textContent()).trim();

      // Log the details
      console.log(`\nTestCase: ${tc.id}`);
      console.log(`Input: ${inputText}`);
      console.log(`Expected: ${tc.expected}`);
      console.log(`Actual: ${outputText}`);

      // Assertion
      expect(outputText).toBe(tc.expected);
    });
  }
});
