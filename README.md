
ITPM Playwright assignment 1



Singlish to Sinhala Translator – Playwright Automation



This project automates the testing of a "Singlish to Sinhala transliteration web application" using "Playwright" with "Excel-driven test cases".



Application under test:  

https://www.swifttranslator.com/



All tests are performed at the "UI level", in accordance with the assignment scope.




Objective

Validate the accuracy of Singlish to Sinhala conversion

Identify robustness issues using negative test cases

Verify UI behavior, including real-time Sinhala output updates

Execute all test scenarios automatically using Playwright








Environment Setup

1. Open Project in VS Code
Go to your project folder in terminal

2. Install npm : npm install

3.Install Playwright : npx playwright install

4.Run the project using :npx playwright test

After these test cases will run automatically in browser and finally wii give a  playwright report



Functional Test Flow

	For each Singlish test case:



		1.Navigate to https://www.swifttranslator.com/
		2.Enter Singlish input into the input textbox
		3.Wait for automatic Sinhala output generation
		4.Capture the Sinhala output
		5.Compare the actual output with the expected output from Excel









