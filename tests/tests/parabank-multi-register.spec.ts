import { test, expect } from '@playwright/test';
import { writeFileSync, appendFileSync } from 'fs';

const RUN_COUNT = 5; // change this to control how many accounts to create

function randomString(len = 6) {
  return Math.random().toString(36).substring(2, 2 + len);
}
function randomNumber(len = 5) {
  return Array.from({ length: len }, () => Math.floor(Math.random() * 10)).join('');
}

// A helper function that executes the full flow once
async function registerAndLogin(page) {
  const username = 'user_' + randomString(5);
  const password = 'Pw' + randomString(6) + '!';
  const firstName = 'FN' + randomString(3);
  const lastName = 'LN' + randomString(3);
  const street = `${Math.floor(Math.random() * 9999)} ${randomString(5)} St`;
  const city = 'City' + randomString(4);
  const state = 'ST' + randomString(2);
  const zip = randomNumber(5);
  const phone = randomNumber(10);
  const ssn = `${randomNumber(3)}-${randomNumber(2)}-${randomNumber(4)}`;

  await page.goto('https://parabank.parasoft.com/parabank/register.htm');

  await page.fill('input[name="customer.firstName"]', firstName);
  await page.fill('input[name="customer.lastName"]', lastName);
  await page.fill('input[name="customer.address.street"]', street);
  await page.fill('input[name="customer.address.city"]', city);
  await page.fill('input[name="customer.address.state"]', state);
  await page.fill('input[name="customer.address.zipCode"]', zip);
  await page.fill('input[name="customer.phoneNumber"]', phone);
  await page.fill('input[name="customer.ssn"]', ssn);
  await page.fill('input[name="customer.username"]', username);
  await page.fill('input[name="customer.password"]', password);
  await page.fill('input[name="repeatedPassword"]', password);

  await page.click('input[value="Register"]');
  await expect(page.locator('#rightPanel p')).toContainText('Your account was created successfully');

  // Save each username/password to a JSON lines file for later use
  appendFileSync('userData.json', JSON.stringify({ username, password }) + '\n', 'utf8');

  await page.click('a[href*="logout.htm"]');

  await page.fill('input[name="username"]', username);
  await page.fill('input[name="password"]', password);
  await page.click('input[value="Log In"]');

  await expect(page.locator('#leftPanel')).toContainText('Accounts Overview');
}

test(`Run registration ${RUN_COUNT} times`, async ({ page }) => {
  // clear file before starting
  writeFileSync('userData.json', '', 'utf8');

  for (let i = 0; i < RUN_COUNT; i++) {
    console.log(`--- Run ${i + 1} of ${RUN_COUNT} ---`);
    await registerAndLogin(page);
  }
});
