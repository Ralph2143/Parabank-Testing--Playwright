# Parabank-Testing--Playwright

This repository contains **Playwright-based automation scripts** designed to test multiple functionalities of the [Parabank](https://parabank.parasoft.com/parabank/index.htm) demo banking site.  
The tests cover **user registration, funds transfer, and bill payments** across multiple accounts.

---

## Features
- Automated **user registration** with randomized account data.
- **Funds transfer** between accounts with multiple iterations per user.
- **Bill payment automation** with support for multiple payments per account.
- Results are logged into JSON files (`payments.json`, `userData.json`).
- Test reports generated under `test-result`.



## 🚀 Tests Overview
### 1. parabank-multi-register.spec.ts

Automates new user registration on Parabank.

Saves generated username and password credentials into userData.json.

Validates successful registration and login flow.

### 2. parabank-multi-billpayment.spec.ts

Logs in with pre-created accounts.

Automates multiple bill payments per account.

Records payment details (payee, amount, timestamp, etc.) into payments.json.

### 3. parabank-multi-transfer.spec.ts

Logs in with pre-created accounts.

Automates transfer of random amounts between accounts.

Retries on failure to improve stability.

---

## Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/<your-username>/Parabank-Testing--Playwright.git
   cd Parabank-Testing--Playwright


Install dependencies: npm install

Run all tests:

`npx playwright test`
`npx playwright test parabank-multi-billpayment.spec.ts`
`npx playwright show-report`

### Test Files

parabank-multi-register.spec.ts → Automates account creation.

parabank-multi-transfer.spec.ts → Automates multiple funds transfers.

parabank-multi-billpayment.spec.ts → Automates multiple bill payments.

### Output Files

payments.json → Stores bill payment data.

userData.json → Stores registered user data.

test-result/.last-run.json → Metadata for the last test run.

### Notes

Scripts are designed to handle multiple accounts sequentially.

Each account can perform multiple actions (register, transfer, pay bills).

Once limits are reached for an account, the script logs out and proceeds to the next account.


