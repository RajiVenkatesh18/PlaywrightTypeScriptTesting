# Toolshop End-to-End Tests with Playwright and TypeScript

End-to-end UI and API tests for [Practice Software Testing (Toolshop)](https://practicesoftwaretesting.com), a public demo shop built for test automation practice. The main test places a full order, from choosing a product to receiving an invoice number.

## Tech used

- [Playwright Test](https://playwright.dev)
- TypeScript
- dotenv for local settings

## What this project shows

- **Page Object Model:** locators and actions live in `pages/`, so the specs read as user steps.
- **Custom fixtures:** `pageFixtures.ts` hands each test ready-made page objects.
- **Saved login:** `auth.setup.ts` signs in once and saves the session. The Chromium tests start already signed in.
- **API testing:** Playwright's built-in `request` fixture calls the shop's REST API directly, with no extra library.
- **Debugging evidence:** the HTML report includes screenshots, with video kept for failed tests and a trace recorded on the first retry.

## What is tested

| Spec | Checks |
|---|---|
| `HomePageTest.spec.ts` | The shop logo is visible |
| `LoginPageTest.spec.ts` | The logo is visible and the saved session opens the account page |
| `AccountPageTest.spec.ts` | The account page shows the user's name, Invoices and Messages |
| `PlaceOrderTest.spec.ts` | The logo is visible and an order can be placed from start to finish |
| `ProductsApiTest.spec.ts` | The product list and a single product can be fetched from the API |

**Order flow:** open the Pliers product → add to cart → check out → enter postal code and house number → pay with Cash on Delivery → confirm → verify the invoice number message

### API tests

These run against `https://api.practicesoftwaretesting.com`.

| Request | Checks |
|---|---|
| `GET /products` | Returns status 200 and 9 products |
| `GET /products/{id}` | Takes an id from the product list, then returns status 200 and the matching product |

## Folder structure

```text
├── docs/
│   ├── api-test-report.png
│   └── test-report.png
├── fixtures/
│   └── pageFixtures.ts
├── pages/
│   ├── AccountPage.ts
│   ├── HomePage.ts
│   ├── LoginPage.ts
│   ├── PlaceOrderPage.ts
│   └── utils/
│       └── testData.ts
├── tests/
│   ├── auth.setup.ts
│   ├── AccountPageTest.spec.ts
│   ├── HomePageTest.spec.ts
│   ├── LoginPageTest.spec.ts
│   ├── PlaceOrderTest.spec.ts
│   └── ProductsApiTest.spec.ts
├── .env                  # local only, not committed
├── .gitignore
├── package.json
├── playwright.config.ts
└── README.md
```

## Getting started

You need [Node.js](https://nodejs.org) (a current LTS version) and Git.

1. Clone the repository and install the dependencies:

   ```bash
   git clone <https://github.com/RajiVenkatesh18/PlaywrightTypeScriptTesting.git>
   cd <PlaywrightTypescriptTesting>
   npm install
   npx playwright install chromium
   ```

2. Create a `.env` file in the project root:

   ```env
   URL=https://practicesoftwaretesting.com/account
   ```

3. Run the tests:

   ```bash
   npx playwright test --project=chromium
   ```

The login step runs automatically before the tests.

### Other useful commands

| Command | What it does |
|---|---|
| `npx playwright test PlaceOrderTest --project=chromium` | Runs only the order spec |
| `npx playwright test ProductsApiTest --project=chromium` | Runs only the API tests |
| `npx playwright test --project=chromium --headed` | Runs with the browser visible |
| `npx playwright test --ui` | Opens Playwright UI mode |
| `npx playwright show-report` | Opens the last HTML report |

## Test reports

### UI tests

![Passing Playwright HTML report for the UI tests](docs/test-report.png)

### API tests

![Passing Playwright HTML report for the API tests](docs/api-test-report.png)

## GitHub Actions

The UI and API tests run locally, because the demo site shows a captcha to GitHub's servers. The GitHub Action only checks that the test files load, using `npx playwright test --list`.

## Notes

- The login in `testData.ts` is a [public demo account](https://github.com/testsmith-io/practice-software-testing#readme) published by the site's authors. No private credentials are used.
- The tests run against a shared public site, so an outage or a change to its data can affect results.
