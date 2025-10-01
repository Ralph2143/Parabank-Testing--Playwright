# TEST_PLAN.md

## Project: Parabank-Testing--Playwright  
**Scope:** Automated functional testing of the [Parabank](https://parabank.parasoft.com/parabank/index.htm) demo site using Playwright.  
**Objective:** Ensure critical banking features (registration, transfers, and bill payments) work reliably across multiple user accounts.  

---

## 1. Introduction
Parabank is a demo online banking application. This test plan outlines the automated test coverage implemented in this repository.  
The automation simulates realistic user interactions such as creating accounts, transferring funds, and paying bills.  
Test results are captured in structured output files (`payments.json`, `userData.json`, and `test-result` reports) for analysis.

---

## 2. Scope of Testing

### In Scope
- **Registration Flow**  
  Validate that new users can register successfully with valid data.  
  Ensure generated accounts can be used in subsequent transactions.

- **Funds Transfer**  
  Validate that funds can be transferred between accounts.  
  Ensure transfers handle multiple iterations per account.  
  Confirm balances update correctly after transfers.

- **Bill Payments**  
  Validate that registered users can pay bills successfully.  
  Ensure multiple bill payments per account are processed correctly.  
  Confirm payment data is recorded in `payments.json`.

### Out of Scope
- Non-functional testing (performance, load, security).  
- Backend database validation.  
- Manual regression coverage.  

---

## 3. Test Environment
- **Application Under Test:** [Parabank Demo](https://parabank.parasoft.com/parabank/index.htm)  
- **Test Framework:** [Playwright](https://playwright.dev/)  
- **Language:** TypeScript  
- **Execution:** Local machine or CI/CD pipelines  
- **Reports:** Playwright HTML test reports + JSON logs  

---

## 4. Test Data
- **User Accounts**  
  - Generated dynamically during registration (`userData.json`).  
  - Each account is unique to avoid conflicts.  

- **Transactions**  
  - Transfers executed between active accounts.  
  - Payment details stored in `payments.json`.  

- **Constraints**  
  - Each account can only perform a limited number of transactions (set in script).  
  - Once limits are reached, the account logs out and next account is used.  

---

## 5. Test Scenarios

### A. Registration Tests (`parabank-multi-register.spec.ts`)
**Objective:** Verify that new users can register successfully.  
**Steps:**
1. Navigate to registration page.  
2. Fill out all required fields (first name, last name, username, password, etc.).  
3. Submit the form.  
4. Validate that the confirmation page displays correctly.  
5. Save generated credentials in `userData.json`.  

**Expected Results:**
- User is successfully registered.  
- Credentials are saved for future tests.  
- User can log in with the new account.  

---

### B. Funds Transfer Tests (`parabank-multi-transfer.spec.ts`)
**Objective:** Validate that funds can be transferred between accounts.  
**Steps:**
1. Log in with an existing registered user.  
2. Navigate to the "Transfer Funds" page.  
3. Input valid transfer amount and source/destination accounts.  
4. Submit the transfer request.  
5. Repeat multiple times based on script settings.  
6. Validate balances and success messages.  

**Expected Results:**
- Transfer completes successfully.  
- Confirmation message is displayed.  
- Account balances reflect transferred amount.  
- Multiple transfers execute without error.  

---

### C. Bill Payment Tests (`parabank-multi-billpayment.spec.ts`)
**Objective:** Verify that users can pay bills successfully.  
**Steps:**
1. Log in with a registered user.  
2. Navigate to "Bill Pay" page.  
3. Fill in required fields (payee name, address, account number, amount).  
4. Submit payment request.  
5. Perform multiple payments as configured.  
6. Log results into `payments.json`.  

**Expected Results:**
- Payment request is processed successfully.  
- Confirmation message is displayed.  
- Payment data is recorded in JSON file.  
- User can perform multiple payments until limit is reached.  

---

## 6. Test Execution Strategy
- **Execution Flow**  
  1. Register accounts → Save details.  
  2. Use accounts for transfers and bill payments.  
  3. Stop testing once account transaction limit is reached.  

- **Logging & Reporting**  
  - JSON files (`userData.json`, `payments.json`) store persistent test data.  
  - Playwright generates HTML and JSON reports under `test-result`.  

---

## 7. Risks & Mitigations
- **Risk:** Demo site downtime → **Mitigation:** Use retries in test scripts.  
- **Risk:** Flaky selectors due to UI changes → **Mitigation:** Use stable locators and periodic maintenance.  
- **Risk:** Data conflicts (duplicate users) → **Mitigation:** Generate randomized user details.  

---

## 8. Entry & Exit Criteria
- **Entry Criteria**  
  - Playwright environment is set up (`npm install`).  
  - Application under test is accessible.  

- **Exit Criteria**  
  - All scripts executed successfully.  
  - Reports and logs generated without errors.  

---

## 9. Deliverables
- **Automated Test Scripts** (`*.spec.ts`)  
- **Test Reports** (`test-result`)  
- **Test Data Logs** (`userData.json`, `payments.json`)  
- **Test Plan** (this document)  

---

## 10. Conclusion
This test plan ensures core banking functionalities of Parabank (registration, transfers, bill payments) are validated through automation. The approach guarantees repeatable, scalable, and reliable testing, making it suitable for continuous integration and ongoing quality assurance.
