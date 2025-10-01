import { test, expect, Page } from '@playwright/test';

const BASE_URL = 'https://parabank.parasoft.com/parabank/index.htm';
const TRANSFER_PER_ACCOUNT = 1; // number of transfers per account

// Pre-created accounts
const accounts = [

{"username":"user_u9xf2","password":"Pwbx6mex!"},
{"username":"user_lx779","password":"Pw2ex977!"},
{"username":"user_ggtis","password":"Pw91qacz!"},
{"username":"user_oxa65","password":"Pws5lvvu!"},
{"username":"user_lj938","password":"Pwr73ner!"},

];

// Login helper
async function login(page: Page, username: string, password: string) {
  await page.goto(BASE_URL);
  await page.fill('input[name="username"]', username);
  await page.fill('input[name="password"]', password);
  await page.click('input[value="Log In"]');
  await expect(page.getByRole('link', { name: 'Log Out' })).toBeVisible({ timeout: 30000 });
} 

// Perform a single transfer
// Perform a single transfer
async function transferFunds(page: Page, retries = 5) {
  for (let attempt = 1; attempt <= retries + 1; attempt++) {
    try {
      await page.goto('https://parabank.parasoft.com/parabank/transfer.htm');
      const amountField = page.locator('#amount');
      await expect(amountField).toBeVisible({ timeout: 20000 });
      const randomAmount = (Math.floor(Math.random() * 100) + 1).toString();
      await amountField.fill(randomAmount);
      await page.waitForTimeout(1000);
      await Promise.all([
        page.waitForSelector('h1.title:has-text("Transfer Complete!")', { state: 'visible', timeout: 60000 }),
        page.click('input[type="submit"][value="Transfer"]'),
      ]);
      console.log(`Transferred $${randomAmount}`);
      break; // success
    } catch (err) {
      if (attempt > retries) throw err;
      console.log(`Retrying transfer (${attempt}) due to error...`);
    }
  }
}



// Logout helper
async function logout(page: Page) {
  await page.click('a[href*="logout.htm"]');
  await expect(page.getByRole('button', { name: 'Log In' })).toBeVisible({ timeout: 15000 });
}

// Main test
test(
  'Login each account and transfer funds multiple times',
  async ({ page }) => {
    for (let i = 0; i < accounts.length; i++) {
      const { username, password } = accounts[i];
      console.log(`\n=== Account ${i + 1} (${username}) ===`);
      await login(page, username, password);

      for (let t = 0; t < TRANSFER_PER_ACCOUNT; t++) {
        console.log(` -> Transfer #${t + 1}`);
        await transferFunds(page);
      }

      await logout(page);
    }
  },
  { timeout: 5 * 60 * 1000 }
);
