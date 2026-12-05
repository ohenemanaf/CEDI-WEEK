# CediWeek 1.0.0
Your money, your week. A personal Ghanaian student finance tracker, mobile-first and designed to work offline. No dependencies, login, server database or paid APIs.

## Start on Windows
1. Extract this ZIP into a folder (not inside the ZIP viewer).
2. Double-click `START-CEDIWEEK.bat` if Python is installed. Or open PowerShell in this folder and run `python -m http.server 8000`.
3. Open http://localhost:8000 in Chrome or Edge. Keep the terminal running while testing. Do not open index.html directly: service workers need localhost or HTTPS.

## Install on your Android phone
Deploy the contents of this folder to a static HTTPS host such as Vercel, GitHub Pages or Cloudflare Pages. For Vercel: create a repository with these files at the root, import it into Vercel, choose Other/no framework, leave build command unset and serve the project root. Open the resulting HTTPS URL in Chrome on the phone, wait for the initial page to load, then use Chrome menu → Install app / Add to Home screen. Launch from the home screen. Test airplane mode after the first online visit. Hosting and installation have not been performed for you.

## First use
- The expected weekly allowance is GH₵300; your real balances start at zero. Record actual funds (GH₵200, GH₵300 or any amount) from Auntie, Dad or another source. For existing money use Cash/Mobile Money reconciliation on Home.
- Select Cash or MoMo before using one-tap expense presets. For a different actual price or quantity, use Add expense (or select the recorded transaction to edit). For a planned item with a different actual amount, edit its logged transaction so it retains its preset link.
- Transfer/withdraw moves money between wallets; record the actual fee separately in the transfer form. It does not double-count withdrawals. The app can record a negative balance so missing transactions or corrections are visible; reconcile as needed.
- Planner: set each campus day, meals, water, snacks, dinner and extras. The forecast subtracts matching logged preset quantities from the remaining schedule. It is only an estimate: unplanned purchases and unentered campus days are not inferred. The week runs Monday to Sunday; balance carries forward.
- Manage: change expense presets, see historical price changes, add sources. Prior transaction amounts stay intact. New custom presets are quick expenses; the built-in planner uses the original routine presets and the extra budget field for other planned costs.
- Insights: view weekly/monthly/yearly activity, basic achievements and a visual savings target (not a separate savings account).
- Settings: export JSON backup and restore, export CSV, set expected allowance, change theme, hide balances and adjust feedback. Hiding balances is a visual privacy feature, not authentication or encryption. Use one device/tab at a time; no cross-device sync. Keep backups before clearing site data or changing the hosting URL.

## Currency illustrations
Banknote and coin graphics are original, stylised digital artwork, not official currency images. No actual Mobile Money or bank integration. No automatic fund transfers. Your transaction records are manually maintained.

## Minimalist interface
The redesigned interface uses a Classflow-inspired sky-to-mint palette, translucent white cards, blue controls, a simplified balance card, desktop sidebar navigation and mobile bottom navigation. `ui.css` supplies the shared layout and typography over the original component styles. Manrope Regular with Medium headings is bundled in `fonts/` under the SIL Open Font License; the official Tabler SVG paths are bundled in `tabler-icons.js` under the MIT license in `icons/TABLER-LICENSE.txt`. Both assets are included in the offline cache.

Run `node verify-ui.cjs` to check that all six screens render for empty and funded wallets and that the app shell and cached assets exist. This does not replace a visual browser check.

## Verification
`node test-engine.js` checks integer pesewa parsing, Monday week boundaries, transfer and fee accounting, forecast deduction, price changes, carryover and denomination sums. `node --check app.js` and `node --check engine.js` check JavaScript syntax. These passed. The palette update was also checked in headless Chrome: all six screens at 320, 390, 768 and 1440px in light and dark themes, with no horizontal overflow or runtime errors. Home screenshots were inspected. Device installation and offline reload still need the checklist below.

## Manual acceptance checklist
1. Record GH₵200 income into MoMo. Wallet should show GH₵200.
2. Transfer GH₵100 to cash with GH₵1 fee. Total GH₵199; cash GH₵100 and MoMo GH₵99.
3. Record GH₵30 rice from cash. Total GH₵169. Check the money animation.
4. Edit rice preset to GH₵35. Prior expense stays GH₵30, new preset displays GH₵35.
5. Plan remaining campus days. Forecast reflects unpaid transport and planned meals.
6. Refresh, check persistence; install, switch to airplane mode, reopen and log a GH₵0.50 water expense. Total should be GH₵168.50.
7. Export a backup; verify it contains the recorded transactions. Try restoring into a separate browser profile before trusting backups.

## Source
- index.html — app shell
- style.css — responsive UI, animations and themes
- engine.js — financial calculations, date handling and validation
- app.js — screens, interactions, IndexedDB and export
- sw.js — service worker cache
- manifest.webmanifest and icons/ — PWA install metadata
- test-engine.js — pure financial-engine tests
