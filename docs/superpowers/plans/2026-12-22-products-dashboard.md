# Products dashboard: plan

Spec: `docs/superpowers/specs/2026-12-22-products-dashboard-design.md`.
Updated on 2026-12-23. The original tasks were replaced when fetching through
the extension became the main path.

## Code

- [x] Extension: status in `products.json`, bridge for the constructor
- [x] Fetching and the 24 h cache: `src/main/products/`
- [x] Dashboard instead of the old modal: `src/main/ui/productsDashboard/`
- [x] Undo keeps JSON saved after the removal
- [x] One request per render when the session has expired
- [x] Fetch timeout
- [x] Linked JSON
- [x] Editing in the preview: `src/main/ui/productEditor/`,
  `plugins/replace-product-ids-plugin.js`
- [x] Products from SA details in the preview editor

## Left

- [x] Browser check on 2026-12-23: fetch, expired session, timeout, import,
  remove and undo, linking, replacing and swapping, newsletter and LP
- [x] Extension: release with the SA list (v1.7.0)

## Rules

- No test files in the constructor.
- Never test remove, clear or import on the user's real `localStorage`.
- Commit only when the user asks.
