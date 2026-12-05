<p align="center">
  <img src="icons/icon.svg" alt="CediWeek logo" width="64" height="64">
</p>

<h1 align="center">CediWeek</h1>

<p align="center"><strong>Your money, your week.</strong></p>

<p align="center">
  A personal budget companion for Ghanaian students.<br>
  Track cash and Mobile Money, plan campus expenses, and understand what remains for the week.
</p>

<p align="center">
  <a href="#getting-started">Getting started</a> ·
  <a href="#features">Features</a> ·
  <a href="#installation--deployment">Installation</a> ·
  <a href="#development--verification">Development</a>
</p>

---

## Overview

CediWeek brings everyday student spending into one view: allowances, transport, meals, water, and the small purchases that add up. Separate Cash and Mobile Money wallets make it easier to reconcile recorded balances with the money you actually have.

Built with HTML, CSS, and JavaScript, the app runs on a static web server with **no build step, account, backend database, or paid API**. Records stay in your browser, and the app is designed to work offline after its initial load and service worker installation.

## Features

| Area | What you can do |
| --- | --- |
| **Wallet** | Track Cash and Mobile Money balances, record income and expenses, transfer between wallets, and reconcile existing funds. |
| **Cash visualization** | See your Cash balance illustrated with the supplied GH₵1–GH₵200 note images, with currency artwork in received/spent animations. Images are available offline and hidden by the balance privacy setting. |
| **Quick expenses** | Tap a preset to record a purchase immediately, or enter a custom amount. The selected Cash or MoMo wallet is remembered, with Undo available after recording. |
| **Automatic dates** | New transactions use your phone's local date, with automatic refresh at the day change and when you return to the app. |
| **Optional planner** | Open directly on today to plan campus days, transport, meals, water, snacks, dinner, and additional expenses. Other dates are available under an optional calendar. |
| **Forecasts** | Estimate remaining essentials, available funds, and potential top-up needs. |
| **Activity & insights** | Review transactions, edit records, explore weekly to yearly spending, and set a visual savings target. |
| **Data management** | Export JSON backups, restore records, and download transaction history as CSV. |
| **Appearance** | Switch between light, dark, and system themes; hide balances; and adjust animation, sound, and vibration settings. |
| **Offline access** | Cache the app, icons, and fonts locally, with installation support through the web app manifest. |

## Getting started

### Requirements

- A modern browser with IndexedDB and service worker support.
- Python 3 for the included local server launcher, or another static web server.
- Node.js only if you want to run the development checks.

### Run locally

Clone the repository and open the project directory:

```sh
git clone https://github.com/ohenemanaf/CEDI-WEEK.git
cd CEDI-WEEK
```

Start a local server:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open **[http://localhost:8000](http://localhost:8000)** and keep the server running while you use the app.

On Windows, you can also double-click [`START-CEDIWEEK.bat`](START-CEDIWEEK.bat) when Python is on your `PATH`. If your installation uses the Python launcher, use `py -m http.server 8000 --bind 127.0.0.1` instead.

> Serve the project through localhost or HTTPS. Opening `index.html` directly does not provide the secure context required for service workers.

### Set up your wallet

1. **Record your funds.** Balances start at zero. Add money received from an income source, or select a wallet balance on Home to reconcile money you already have.
2. **Record a purchase.** Select Cash or MoMo once, then tap a quick expense. Alternatively, choose **Add expense** to pick an item or enter a custom amount. Dates are automatic; use **Undo** to reverse a mistaken tap.
3. **Personalize your presets.** Update routine prices and income sources under Manage.
4. **Plan ahead if useful.** The Planner opens on your phone's current day. Planning is optional and is never required to record a purchase.
5. **Save a backup.** Export your records from Settings after adding important transactions.

The default expected allowance is **GH₵300 per week**. This is a planning reference; it does not add money to your wallet.

## How budgeting works

| Rule | Behavior |
| --- | --- |
| **Currency precision** | Calculations use integer pesewas, with amounts displayed in Ghanaian cedis. |
| **Transaction dates** | New income, expenses, and transfers use the device's local date at submission. Existing transactions retain their recorded date when edited, with a date field available for historical corrections. |
| **Week boundaries** | Weeks run from Monday to Sunday. Existing balances carry forward. |
| **Transfers** | Moving money between wallets preserves the total balance. Only the recorded transfer fee counts as spending. |
| **Reconciliation** | Balance corrections are recorded separately from expenses and allowances. Negative balances remain visible so missing records can be corrected. |
| **Forecasts** | Matching logged preset quantities reduce the remaining scheduled purchases. Unplanned spending and campus days you have not entered are not inferred. |
| **Price changes** | Editing a preset changes future purchases and estimates while preserving previously recorded transaction amounts. |
| **Custom planning** | Custom presets are available as quick expenses. Use the Planner's additional expense field for costs outside the built-in routine. |
| **Savings targets** | A target tracks progress visually; it does not reserve money in a separate account. |

To record a different actual price or quantity, use **Add expense** or edit the transaction. Edit an existing planned purchase to retain its preset link for forecast calculations.

The cash illustration shows a possible denomination mix for the **Cash wallet only**; it does not include MoMo or track the exact notes you carry. Pesewa change is shown as text. The numeric balance remains the source of truth, and reduced-motion preferences disable transaction animations.

## Installation & deployment

CediWeek can be served by any static host that supports HTTPS. Publish the project files with `index.html` at the site root and preserve the relative paths to scripts, styles, fonts, and icons. No build command is required.

To install on a phone:

1. Open the deployed HTTPS URL and allow the first load to finish.
2. On Android Chrome, choose **Install app** or **Add to Home screen** from the browser menu.
3. On iPhone Safari, choose **Share → Add to Home Screen**.
4. Launch from the home screen and verify that the app reopens without a network connection.

Installation options depend on the browser. Device installation and offline reopening should be verified on the target phone.

## Local data & backups

Records are stored in **IndexedDB for the current browser and site address**. There is no cross-device synchronization. Use one device and tab at a time.

- **JSON backup:** export and restore a copy of your app records.
- **CSV export:** download transaction history for review in a spreadsheet.
- **Before restoring:** export your current records; restoring replaces the local state.
- **Before clearing browser data or changing the hosting URL:** save a backup and verify that it can be restored in a separate browser profile.

Hiding balances is a display preference, not authentication or encryption. CediWeek records transactions manually; it does not connect to banks or Mobile Money providers or move actual funds.

## Design & implementation

The interface uses a Classflow-inspired sky-to-mint palette, translucent white cards, and blue controls. Manrope Regular and Medium typography, locally bundled Tabler icons, desktop sidebar navigation, and mobile bottom navigation provide a consistent experience across screen sizes.

| File | Responsibility |
| --- | --- |
| [`index.html`](index.html) | App shell, accessible landmarks, dialogs, and asset loading. |
| [`app.js`](app.js) | Screens, interaction handlers, IndexedDB persistence, and import/export workflows. |
| [`engine.js`](engine.js) | Money calculations, date handling, forecasts, and data validation. |
| [`style.css`](style.css) | Shared component styles, animations, and reduced-motion support. |
| [`ui.css`](ui.css) | Current layouts, typography, color tokens, and light/dark themes. |
| [`sw.js`](sw.js) | App shell caching, cache cleanup, and offline navigation fallback. |
| [`manifest.webmanifest`](manifest.webmanifest) | PWA identity, launch settings, colors, and installation icons. |
| [`fonts/`](fonts/) · [`icons/`](icons/) · [`tabler-icons.js`](tabler-icons.js) | Locally served visual assets and icon paths. |
| [`currency/`](currency/) | Eight supplied WebP currency images, used for cash illustrations and transaction animations and included in the offline cache. |
| [`test-engine.js`](test-engine.js) | Financial calculation checks. |
| [`verify-ui.cjs`](verify-ui.cjs) | Screen rendering and local asset checks. |
| [`preview-palette.cjs`](preview-palette.cjs) | Responsive browser checks and screenshot generation. |
| [`test-purchases.cjs`](test-purchases.cjs) | Purchase workflows, automatic dates, wallet persistence, Undo, and day-change regression checks. |
| [`test-currency.cjs`](test-currency.cjs) | Cash-only imagery, animation behavior, privacy, reduced motion, responsive layouts, and offline image loading. |
| [`fetch-ui-assets.cjs`](fetch-ui-assets.cjs) | Font and icon asset download utility. |

## Development & verification

### Core checks

Run from the repository root. These checks use Node.js built-in modules and require no package installation:

```sh
node test-engine.js
node verify-ui.cjs
node --check engine.js
node --check app.js
node --check sw.js
node --check tabler-icons.js
```

The financial checks cover currency precision, week boundaries, transfers and fees, forecast deductions, historical price invariance, carryover, and denomination totals. The UI checks render all six screens with empty and funded wallets and verify local asset references and cache entries.

### Optional browser checks

[`preview-palette.cjs`](preview-palette.cjs) requires **Google Chrome** and **`playwright-core`**. It starts its own loopback server, checks all six screens at **320, 390, 768, and 1440px** in light and dark modes, and saves screenshots to the ignored `screenshots/` directory.

```sh
npm install --no-save --package-lock=false playwright-core
node preview-palette.cjs
node test-purchases.cjs
node test-currency.cjs
```

If Playwright is installed elsewhere, set `PLAYWRIGHT_MODULE` to its module path before running the script. It is a development tool and is not required to use or deploy CediWeek.

The purchase checks cover one-tap presets, custom amounts, insufficient recorded balances, Undo, remembered wallets, local time zones, midnight and week rollover, unfinished purchase drafts, historical edits, and resuming after a device clock change.

Currency checks also verify that MoMo does not appear as physical cash, hiding balances removes active money overlays, reduced motion suppresses animations, and all eight images remain available after an offline reload.

The core and browser checks passed for the current interface, and Home, purchase-picker, and currency-view screenshots were visually inspected. Physical device installation and offline reopening remain manual checks.

### Manual acceptance checks

Start with an empty wallet and confirm the following sequence:

| Action | Cash | MoMo | Total |
| --- | ---: | ---: | ---: |
| Receive GH₵200 into MoMo | GH₵0.00 | GH₵200.00 | GH₵200.00 |
| Move GH₵100 to Cash with a GH₵1 fee | GH₵100.00 | GH₵99.00 | GH₵199.00 |
| Record a GH₵30 rice expense from Cash | GH₵70.00 | GH₵99.00 | GH₵169.00 |
| Record GH₵0.50 water from Cash while offline | GH₵69.50 | GH₵99.00 | GH₵168.50 |

Also verify that changing the rice preset to GH₵35 preserves the earlier GH₵30 expense, planned purchases affect the forecast, records survive a refresh, and a JSON backup restores correctly in a separate browser profile.

## Third-party assets

| Asset | License |
| --- | --- |
| Manrope variable font | [SIL Open Font License](fonts/OFL.txt) |
| Tabler outline icons | [MIT License](icons/TABLER-LICENSE.txt) |
