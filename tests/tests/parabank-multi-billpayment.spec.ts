import { test, expect, Page } from "@playwright/test";
import fs from "fs";

// Accounts
const accounts = [
  {"username":"user_tpup5","password":"Pw0sy6uh!"},
  {"username":"user_2awby","password":"Pwyv3z7n!"},
  {"username":"user_bfhvt","password":"Pwa15xgy!"},
  {"username":"user_y9bi3","password":"Pwjt1gkh!"},
  {"username":"user_6spbu","password":"Pwlzlxro!"},

];

const BASE_URL = "https://parabank.parasoft.com/parabank/index.htm";
const PAYMENTS_PER_ACCOUNT = 2; // set how many payments per account

// Storage file
const PAYMENT_FILE = "payments.json";

// Load or init payments file
function loadPayments() {
  if (fs.existsSync(PAYMENT_FILE)) {
    return JSON.parse(fs.readFileSync(PAYMENT_FILE, "utf-8"));
  }
  return [];
}

// Save to file
function savePayments(data: any) {
  fs.writeFileSync(PAYMENT_FILE, JSON.stringify(data, null, 2));
}

// Login
async function login(page: Page, username: string, password: string) {
  await page.goto(BASE_URL);
  await page.fill('input[name="username"]', username);
  await page.fill('input[name="password"]', password);
  await page.click('input[value="Log In"]');
  await expect(page.getByRole("link", { name: "Log Out" })).toBeVisible({ timeout: 20000 });
}

// Logout
async function logout(page: Page) {
  await page.click('a[href*="logout.htm"]');
  await expect(page.getByRole("button", { name: "Log In" })).toBeVisible({ timeout: 15000 });
}

// Perform a bill payment
async function payBill(page: Page, username: string, index: number) {
  await page.goto("https://parabank.parasoft.com/parabank/billpay.htm");

  // Fill in bill payment form (dummy data)
  const payeeName = `Payee_${index}`;
  const address = "123 Test Street";
  const city = "Metro City";
  const state = "CA";
  const zip = "12345";
  const phone = "1234567890";
  const accountNum = "123456";
  const verifyAccount = "123456";
  const amount = (Math.floor(Math.random() * 500) + 50).toString();

  await page.fill('input[name="payee.name"]', payeeName);
  await page.fill('input[name="payee.address.street"]', address);
  await page.fill('input[name="payee.address.city"]', city);
  await page.fill('input[name="payee.address.state"]', state);
  await page.fill('input[name="payee.address.zipCode"]', zip);
  await page.fill('input[name="payee.phoneNumber"]', phone);
  await page.fill('input[name="payee.accountNumber"]', accountNum);
  await page.fill('input[name="verifyAccount"]', verifyAccount);
  await page.fill('input[name="amount"]', amount);

  // Submit payment and wait for confirmation
  await Promise.all([
    page.waitForSelector("h1.title:has-text('Bill Payment Complete')", { state: "visible", timeout: 30000 }),
    page.click('input[value="Send Payment"]'),
  ]);

  console.log(`Bill payment complete for ${username}, amount: $${amount}`);

  // Save record to file
  const payments = loadPayments();
  payments.push({
    username,
    payeeName,
    amount,
    address,
    city,
    state,
    zip,
    phone,
    accountNum,
    timestamp: new Date().toISOString(),
  });
  savePayments(payments);
}

// Main test
test("Login each account and perform bill payments", async ({ page }) => {
  for (let i = 0; i < accounts.length; i++) {
    const { username, password } = accounts[i];
    console.log(`\n=== Account ${i + 1} (${username}) ===`);
    await login(page, username, password);

    for (let p = 0; p < PAYMENTS_PER_ACCOUNT; p++) {
      console.log(` -> Payment #${p + 1}`);
      await payBill(page, username, p + 1);
    }

    await logout(page);
  }
});
