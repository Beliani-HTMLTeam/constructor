---
name: campaign-from-date
description: Use when the user gives a Newsletter production campaign date (e.g. "17.12", "zrób kampanię 17.12", "/campaign-from-date 12.09") and expects the Prologistics issue to be checked, the translation tab prepared, or the campaign (newsletter + LP) built in campaigns/KamilK.
---

# Campaign from date

One date in, exactly one of four outcomes out: **blocked**, **waiting for translators**, **tab filled (stop)**,
or **campaign built**. The issue state decides which — never the user's urgency.

Constructor rules (CLAUDE.md "Email HTML and CSS rules", date-gated header/footer, preview steps) and the
memories `feedback-reuse-regular-css`, `feedback-minimal-scope-no-tests`, `project-campaign-from-date-workflow`
apply throughout.

## 0. Preflight

- `mcp__prologistics__server_info` → `stale: true`: stop, ask the user to restart the MCP / Claude Desktop.
- Stage C needs `apply_family_lp` and `get_newsletter_family` returning `ids.lps`. Missing → stages A/B only,
  say so.

## 1. Find the issue

- "DD.MM" without year → nearest date today or later.
- `find_campaign_issue(campaign_date="DD.MM.YYYY", html_tag="HTML Kamil K.")` → exactly one issue, or an error
  listing candidates (id, title, tags, why not) → show them and ask. Never pick one yourself.
- `get_issue(id)` → `subject_line`, `translation_sheet_url`, `dropbox_url`, `figma_url`, `sa_details_url`,
  `campaign_banners_issue_url`.

## 2. Decide the state

Signals:

- **T** — `translation_sheet_url` is set.
- **K** — `get_issue_checklists(id, title_contains="Newsletter Translations")` has at least one checkpoint done.
- **W** — translators wrote in the tab (see "Reading the tab"): any non-empty market **Text** cell in a row that
  is not a standard template row.

| T | K | W | Outcome |
| --- | --- | --- | --- |
| no | – | – | **Blocked**: graphic designer has not copied the tab yet. Report, stop. |
| yes | yes | – | **Stage C** — build the campaign. |
| yes | no | yes | **Waiting**: translators started. Do not touch the tab. Report, stop. |
| yes | no | no | **Stage B** — fill the tab, then stop. |

## Reading the tab

- Tab name: `sheets_get("misc/resolveTabName/<spreadsheetId>/<gid>")` (ids from `translation_sheet_url`).
- Read/write with google-workspace (`read_sheet_values`, `modify_sheet_values`, `resize_sheet_dimensions`,
  service account has writer access). Range `'<tab>'!A1:AZ80`, `include_formulas=True`.
- Layout: row 1 = market names (F=UK, H=PL, J=DE, L=AT, N=CH, P=NL, R=FR, T=CHFR, V=ES, X=PT, Z=IT, ...);
  row 5 = headers. Column B = label, C = Max Length, **D = Original Copy**, E = `=LEN(D<row>)`, then per market a
  **Text** column followed by its **Length** column (`=LEN(<text col><row>)`).
- Standard template rows are pre-filled for every market and never count for **W**: rows 1-5, `CTA`,
  `Conditions Regular`, `Unsubscribe message`. Every other row's market Text cell counts, UK included
  (half of UK filled = translators started).

## Stage B: fill the tab (then stop)

1. Design: Dropbox → `curl -sL -o <new dir>/design.zip "<dropbox_url with dl=1>"`, unzip into its own new
   directory in the scratchpad. The newsletter is `Newsletter/*Newsletter_Final*.png`. No Dropbox → Figma
   (`figma_url`, Figma MCP must be authenticated) or ask.
2. Slice: `python .claude/skills/campaign-from-date/scripts/images.py slice <design.png> <chunks dir>` and Read
   **every** chunk. Write down every text in design order, including text baked into images (top image titles,
   category names on tiles) — these need translations too.
3. Map texts to rows: reuse matching template rows (`Subject Line`, `Top Image Title 1/2`, `Intro`, ...), insert
   rows for what is missing (`resize_sheet_dimensions(insert_rows, insert_rows_at, sheet_name)`), delete template
   placeholder rows the design does not use **only if they are empty in every market**. Never touch the Banner,
   Organics, PUSH or timer/status blocks (other teams fill them).
4. Write only column B (label for new rows), C (max length if known), D (original copy) and the Length formulas
   (E and every market Length column) of new rows, `value_input_option="USER_ENTERED"`. Never write a market
   Text column.
5. `Subject Line` D = issue `subject_line` without the `SL:` prefix.
6. Read the tab back and report: tab name, row number → label → text.

## Stage C: build the campaign

### C1. Prologistics family

- Already exists? (`get_issue_newsletters(id)`, `list_bot_newsletters`, "Newsletter Testing approved" checklist)
  → reuse its ids (`get_newsletter_family(master_id)`), never create a second family.
- Run id `c<issue>_<yyyy-mm-dd>_<HHMM>`;
  `log_run(run_id, {type: "campaign", issue_id, campaign_date: "YYYY-MM-DD", status, agent_notes})` at the
  start and after every write step.
- `create_newsletter(subject=<SL without "SL:">, seller="Beliani", run_id)` → master (CHDE) id.
- `create_newsletter_family(master_id, with_shop_content_pages=True, apply_smtp=False, run_id)`, then
  `apply_family_smtp` in batches.
- Ids: `ids.newsletters` (slug → news id, `NL_ORDER`) and `ids.lps` (slug → LP id, `LP_ORDER`, CHFR = CHDE,
  BEFR = BENL; `lp_inferred` hr/si is normal) from the create result or `get_newsletter_family(master_id)`.
  Any entry in `warnings` (gap, wrong shop, missing member) → stop and report: the constructor derives every id
  from `startId` = `ids.newsletters.chde` and `lpId` = `ids.lps.chde` (`src/helpers/incrementIds.js`).
- LP alias + dates: `apply_family_lp(master_id, campaign_date, dry_run=True)` first and show `changes`; then
  the real call in batches of up to 8 `only_slugs`. Must run **before** the LP HTML is pasted (an LP with HTML is
  `refused`). Any `alias_conflict` / `refused` / `mismatch` / `error` → report, don't retry blindly; `unchanged`
  and `ok` are fine.
- Until `apply_family_lp` has one confirmed live run (check `get_runs(type="campaign")` for an earlier
  campaign run with LPs done): before the real call, `get_shop_content(<chde lp>, shop_id=1)` and save it; after,
  read it again and compare — only name / alias / title_menu / description / dates may change. In the report ask
  the user to check category, shops, ordering and ask4email of one LP in Prologistics.
- Subjects and tags: not ours (the user has automation for them).
- SI and HR: LP only for now. Their newsletters exist in the family but are not handled — no SMTP for them
  (`apply_family_smtp` cannot reach them anyway), never in "Newsletter Testing approved". Their LPs are normal.
- Issue checklists "Newsletter Testing approved" / "LPs approved": `add_issue_checklist` only writes to the test
  issue / Sunday issues, so put paste-ready lines in the report: `<MARKET>\t<news_email.php?id=...>` in the order
  of the issue's "Sent Nslt/LP for testing" checklist (ES = `SP`), and `<MARKET>\t<shop_content.php?id=...&shop_id=...>`
  per LP (one CH line, one BE line).

### C2. Data for the file

- `campaignTranslationsSheet = '<year>::<tab name>'`; row numbers for `tableQueries` from
  `sheets_get("dynamic/<year>/<tab>")`.
- Products: `get_issue_sa_details(id)` → `master_id`, `name`, `image_white`, `image_color`. Match every product
  tile of the design to one row **visually** (crop vs SA images, name/colour), never by list order. Every id in
  the file must be on the SA list; tile count = id count. Unsure match → flag it, don't guess.
- Timer: deadline = the Sunday after the campaign date, `YYYY-MM-DD` (23:59 is implied; 26.11.2026 →
  `2026-11-29`). It usually advertises the Monday campaign of that week: `Timer_href` = Monday LP
  (`translateLink({ value: 'content/lp<yy-mm-dd>' })`), timer rows from that Monday's `Voucher - ...` tab. Copy the
  timer setup from another campaign of the same week in `campaigns/*/` when one exists; check
  `get_issue_sa_details(...).timer_deadline` and the issue comments for exceptions.

- Links with filters from the brief (e.g. `browse-by-colour/brown/?Shade=Dark_Brown,Golden_Brown&sort=newest`)
  cannot go through `getCategoryLink` (it drops the query and has no key for most of these paths). Translate them
  per shop and write them into the tab (a `Link ...` row: label in B, brief link in D, one link per market Text
  column), read them with a `categoryLinks` query (`queries.categoryLinks[i]` = category i, `add_utm` appends the
  UTMs as text, commas stay).
  - Path per language: open `https://www.beliani.<tld>/<english path>` in Chrome, the language dropdown
    (`.langs_dropdown_ul a[data-langurl]`) has the native path (CH: german/french, BE: dutch/french).
  - Filter / value names: same-origin `fetch(<native path>)`, JSON `"<filter id>":{"title":...}` and
    `{"id":"<value id>",...,"ValueText":...}` (ids are global, e.g. Shade 452, Dark Brown 8381, Golden Brown 8395).
  - URL tokens = the shop's own rule (`category_page.js`): spaces / `-` → `_`, then the `diacritics-map` table
    (ä→a, ł→l, ø→o, đ→d, ...), `sort` value untranslated.
  - Test every link live in Chrome with the newsletter UTMs (`utm_campaign` = that market's news id; HR / SI as
    LP without UTMs): path kept, filter + sort + UTMs kept, the two checkboxes `#lblValue<id>_offers-filters`
    checked, sort UI = newest, `<html lang>` = the market's language. **The shop's language cookie wins over the
    path**: CH (de/fr), BE (nl/fr) and any shop where the browser has English selected redirect to the cookie's
    language and lose the filter — switch the language in the dropdown first, test, then switch back to what the
    user had.

### C3. The file

- `campaigns/KamilK/<next number>_<yyyy-mm-dd>-<slug>.js` (next number = highest prefix in `campaigns/KamilK`
  and `campaigns/KamilK/archive` + 1).
- Start from `campaigns/KamilK/archive/075_2026-11-05-beds.js` — the canonical Thursday NSLT + LP pair. Other
  references: `080_2026-12-03-...` (image-rows tiles, intro after timer). Category layouts available:
  `src/templates/Thursday/components/category/*.js` — pick the closest, small changes in the campaign file are
  fine, a new layout file only when nothing fits.
- Campaign fields: `startId` = master id, `lpId` = CHDE LP id, `issueCardId`, `version: 'new'`, `name`, `date`
  (`dd.mm.yyyy`), `figmaUrl`.
- `Landing` entry = the newsletter's config with `type: types.LANDINGPAGE`, `css: types.CSS.LP_THURSDAY`, no
  `wrapper` / `optimizeCss`. The LP is 1:1 the newsletter minus header and unsubscribe line — verify that in the
  LP preview.
- Do not commit.

### C4. Images

- Ask for the folder of Figma exports if the user has not given one. Identify every file visually (which section /
  category it is), never trust the export name alone.
- Names as before: `<yyyymmdd>_topImage`, `<yyyymmdd>_TopImageTitle`, `ns<yyyymmdd>_Cat01`,
  `<yyyymmdd>_Pic<category><n>`...
- Kind: big photo without text (about 610 px wide or more) → `photo` (.jpg + .webp); small, text in image,
  important fine detail → `detail` (.png + .webp). Unsure → `detail` and flag it.
- Write the map JSON to the scratchpad and run
  `python .claude/skills/campaign-from-date/scripts/images.py export <map.json> <out dir>` (quality 90).
  The file references `.jpg` / `.png`; the LP swaps to `.webp` itself.

### C5. Preview

CLAUDE.md "Previewing a live campaign": Claude in Chrome, `bun run dev` on :5500, check
`localStorage.products` has the `startId` (ask the user to paste SA details if not), wait for
"Translations successfully loaded", desktop + `view=mobile`, newsletter + landing, and compare with the design
chunks section by section.

## Report (every outcome)

Issue link + state. Then, as applicable: tab rows written; newsletter ids, LP ids; campaign file path; image
table (export file → name → kind); product table (tile → master_id → SA name); flagged uncertainties; TODO for
the user (upload images, paste SA details, LP alias/dates if not set).

## Common mistakes

- Treating template-prefilled rows (CTA, Conditions, Unsubscribe) as translator work → wrongly "waiting".
- Writing into market columns, or overwriting a tab where translators started.
- Creating a second family because the first run timed out — check the registry / issue first.
- Product ids taken in SA list order instead of matched to tiles.
- Guessing between two issues or two products instead of asking / flagging.
- Two classes on one element, LP selectors without `#newsletter`, editing base CSS for one campaign.
