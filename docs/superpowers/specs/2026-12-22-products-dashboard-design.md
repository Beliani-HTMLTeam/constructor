# Products dashboard: design

Approved on 2026-12-22, updated on 2026-12-23 to match the code. Branch:
`feat/new-products-dashboard`.

## Why

Less manual JSON pasting, and problems (inactive or missing products) visible
before a campaign goes out.

## Fetching

- Selecting a campaign fetches its products from Prologistics through the Prolo
  extension. The render waits for them. Each product is cached for 24 h and
  shared by all campaigns.
- IDs written only in a template are fetched after the first render.
- When a fetch fails, the same render does not ask again. The next one does.
- After 90 s without any answer from the extension the fetch fails with an error.
- Saved JSON is a fallback for products that were not fetched.

## Dashboard

- Left: campaigns sorted by date, favorites first. Opens on the selected one.
- Right: products of the picked campaign: picture (from the campaign file),
  name, master ID, price, discount and markets. Expand a row for all markets.
- Search by names or IDs. Filters: All, Problems, Discounted, Full price, Not
  fetched.
- **Inactive:** the product is inactive in at least one market.
- **Missing:** Prologistics has no such product.
- **Problems:** inactive, missing, or absent from a market that other products
  of the campaign have.
- JSON without a status shows "unknown", never "active".
- Import by paste or file, remove, clear all. Undo brings back what was removed
  and keeps everything saved in the meantime.

## Linked JSON (stage 2)

Fetched products are shared anyway, so links only concern saved JSON.

- A campaign can use the JSON of another campaign instead of holding a copy.
- "Unlink and keep a copy" copies the JSON.
- Removing a JSON that others use names them and asks first. The links go with
  it.
- Campaigns named `... A` and `... B` with the same date get a suggestion.
- No chains: only a campaign with its own JSON can be a source, and a source
  can't be linked.
- Importing into a linked campaign replaces the link.

## Editing in the preview (stage 3)

- Only under `bun run dev`. Turn it on with the button above "Manage Products",
  then click a product.
- Pick another product or swap two tiles. The list shows products from the
  issue's SA details that the campaign does not use yet, with pictures and with
  inactive ones last. Any other product can be fetched by typing its ID.
- The SA list comes through the extension (field "SA Details link" of
  `issueCardId`) and is read again every time the window opens.
- The changed lines are shown before saving. Only IDs change, so pictures, names
  and comments may need a manual fix. The dialog says so.
- An ID that is in the file more than once, or not at all, is not saved. The
  dialog shows the lines instead.
- Tiles that link to a category instead of the product are not recognised.

## Out of scope

Sharing products between people's browsers, editing names and prices.
