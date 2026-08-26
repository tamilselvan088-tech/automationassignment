Amazon India UI Automation – Playwright TypeScript
Overview:

This project contains UI automation tests for Amazon India using Playwright with TypeScript.

The automation validates:
1.Home page verification
2.Category navigation
3.Product search functionality
4.Screenshot capture for verification

Framework & Technologies used :
Playwright
TypeScript

Test Scenarios:
1. Home Page Verification

The test navigates to Amazon India and verifies:

1.Page title contains "Amazon"
2.Search box is visible
3.Cart link is visible
4.Full-page screenshot is captured

The test also handles the optional "Continue Shopping" prompt if it appears.

2. Category Navigation

1.Opens the Amazon hamburger menu.
2.Selects the Electronics category.
3.Waits for the page to load.
4.Verifies that the page contains "electronics".
5.Captures a screenshot.

This scenario is implemented in the 02 - Category Navigation test.

3. Search Functionality

1.Opens Amazon India.
2.Searches for laptop.
3.Presses Enter.
4.Verifies that the URL contains the search path.
5.Verifies that the page contains the search term.
6.Captures a screenshot.

The search scenario is implemented in the 03 - Search Functionality test.

Install Dependencies:
Clone the repository and navigate to the project directory:

Install the required npm packages:
npm install

Install Playwright browsers:
npx playwright install

Execute Tests:
Run all tests:
npx playwright test

Screenshots:
Screenshots are captured during the test execution saved in verification folder.

2. Petstore API Automation – Playwright TypeScript
Overview

This project contains API tests for the Petstore REST API using Playwright and TypeScript.

The test validates the complete CRUD lifecycle of a Pet:

Create a Pet
Retrieve the created Pet
Update the Pet
Delete the Pet
Verify the Pet is no longer available after deletion

API Used:
Swagger Petstore:
https://petstore.swagger.io/

Base URL:
https://petstore.swagger.io/v2

Framework and Technologies:
Playwright
TypeScript
Node.js
npm
Playwright API Request (request)

Test Scenario
1. Create a Pet
A POST request is sent to:
POST /pet
The request contains the dynamically generated Pet ID and name.

The test verifies:
HTTP status code is 200
Response Pet ID matches the generated ID
Response Pet name matches the generated name

2. Read the Pet:
A GET request is sent using the generated Pet ID:

GET /pet/{petId}

The test verifies:
HTTP status code is 200
Pet ID matches the created Pet
Pet name matches the created Pet

3. Update the Pet:
A PUT request is used to update the Pet name.
A new name is generated dynamically:
const updatedPetName = `UpdatedPet_${Date.now()}`;

The test verifies:
HTTP status code is 200
Pet ID remains the same
Pet name is updated successfully

4. Delete the Pet:
A DELETE request is sent using the Pet ID:
DELETE /pet/{petId}
The test verifies that the response status code is 200.

5. Confirm Deletion:
After deletion, another GET request is sent for the same Pet ID.

The test expects:
404 Not Found

This confirms that the Pet has been successfully deleted and is no longer retrievable.

Setup

Clone the repository:
git clone <your-github-repository-url>

Navigate to the project directory:

Install dependencies:
npm install

Install Playwright:
npx playwright install

Execute Tests

Run the test:
npx playwright test