# Daily Tet Law Question Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** From 31/12/2026 to 20/2/2027 the empty Search screen shows one everyday Tet question a day, answered by a passage found in the phone's own library, and a tap opens the right page.

**Architecture:** A fixed list of 32 questions carries the unit label and the exact words to look for. One pure function finds them in the search index already in memory, another picks the question of the day. `SearchPage` keeps only the small result, never the index, and draws it in place of the "Gõ để tìm" block.

**Tech Stack:** Ionic React 8, TypeScript, Vite, vitest with Testing Library, plain CSS.

**Spec:** `Docs/superpowers/specs/2027-01-01-luat-noi-chuyen-tet-design.md`

## Global Constraints

- Branch `feat/tet-laws`, cut from `main` at 1.48.0. Do not touch `feat/holiday-theme`.
- No new dependency, no network call, no write to the kho. No change to Android code, the holiday calendar, the sidecar schema or the stored index format.
- Code, identifiers and commit messages in English; on-screen text in Vietnamese; no em dash in anything written.
- Add no comments to code. Existing comments stay, except one this change makes false: correct it.
- The repo is public: no file name, folder name or text from Gú's kho beyond the quotes in the spec.
- Season and switch come from `useActiveSeason()` only. Out of season or switched off, the Search screen is exactly the 1.48.0 one.
- `SearchPage` state must never hold a `SearchIndex`, an `IndexUnit` or an `IndexDoc`: releasing the index (1.43.1) must still free it.
- Write each test first and watch it fail. Before each code commit: `npm test`, `npx tsc -b`, `npm run lint` (0 errors, no new warnings).
- Commits stay local. Push, merge, version bump, `notes.ts`, `CHANGELOG.md` and release wait for huynh. No device date change without huynh's permission.

## Review Focus

1. The first build fails, so the screen is ready with no index at all. Expected: the ordinary "Gõ để tìm" block, not a blank space. Test in Task 2.
2. The index is released while the question is on screen, then reloaded. Expected: the question stays, with no flash of the ordinary block. Test in Task 2.
3. The app sleeps past midnight and is resumed on the Search screen. Expected: the new day's question. Test in Task 2.
4. The same article is matched in a table comparing two codes, or in two copies of one law. Expected: the table is skipped and the first copy opens. Test in Task 1.
5. The keyboard is open on UBS1. Expected: the question and its article line can be read, and nothing overlaps the lanterns or the field. Browser check in Task 3, phone check in Task 4.

---

### Task 1: The list, the lookup and the question of the day

**Files:**
- Create: `src/season/tetLaws.ts`
- Test: `src/season/tetLaws.test.ts`

**Interfaces:**
- Consumes: `SearchIndex`, `indexDoc`, `mergeShards` from `src/search/invertedIndex.ts`; `tokenize` from `src/search/tokenize.ts`; `seasonForDate` from `src/season/season.ts` (tests only).
- Produces:

```ts
export interface TetLaw {
  id: string;
  question: string;
  at: string;
  law: string;
  lead?: string;
  quote: string[];
  pinned?: string;
}
export interface FoundLaw { law: TetLaw; pdfUri: string; page: number }
export const TET_LAWS: readonly TetLaw[];
export function findTetLaws(ix: SearchIndex): FoundLaw[];
export function lawOfDay(found: readonly FoundLaw[], year: number, month: number, day: number): FoundLaw | null;
```

`month` is 1 to 12. `pinned` is `YYYY-MM-DD`.

- [ ] **Step 1: Write the list tests.** In `describe('TET_LAWS')`:
  - 32 entries, unique `id`s.
  - Every `question` ends with `?`; no field contains `\u2014`.
  - Every `at` matches `/^(Khoản \d+ · )?Điều \d+$/`; every `quote` has at least one part and no part is blank.
  - The pinned entries are exactly `{ fish: '2027-01-30', cracker: '2027-02-05', 'gift-back': '2027-02-06' }`, and `seasonForDate` gives `'tet'` for each date.

- [ ] **Step 2: Write the lookup tests.** Build indexes with `mergeShards([indexDoc(doc, { units }), ...])`. The base unit is the `tree` article: `{ label: 'Khoản 2', path: ['Chương XI', 'Điều 175'], page: 43, text: '… nếu rễ cây, cành cây vượt quá ranh giới thì phải xén rễ,\ncắt; tỉa cành phần vượt quá, trừ trường hợp có thỏa thuận khác.' }`.

| Test | Expected |
|---|---|
| finds the article across line breaks and other punctuation | one result: `law.id` `'tree'`, `pdfUri` of that document, `page` 43 |
| same text under `Điều 176` | `[]` |
| text ends at `phần vượt quách` in place of `phần vượt quá` | `[]` |
| `cracker` (`Khoản 1`, `Điều 6`) with both quote parts apart in the text | found |
| `cracker` with only its first part | `[]` |
| one document holding the `tree` unit twice, then a second document holding it once | the second document |
| two documents holding it once each | the first document |
| only the document holding it twice | `[]` |
| units given as `hen` first, `tree` second | ids in list order: `['tree', 'hen']` |
| `emptyIndex()` | `[]` |

- [ ] **Step 3: Write the day tests.** `const all = TET_LAWS.map((law) => ({ law, pdfUri: 'u:' + law.id, page: 1 }))`.

| Found laws | Date | Expected id |
|---|---|---|
| all | 2026-12-31 | `tree` |
| all | 2027-01-01 | `hen` |
| all | 2027-01-29 | `tree` |
| all | 2027-01-30 | `fish` |
| all | 2027-01-31 | `hen` |
| all | 2027-02-04 | `promise` |
| all | 2027-02-05 | `cracker` |
| all | 2027-02-06 | `gift-back` |
| all | 2027-02-07 | `gift-cond` |
| all | 2027-02-20 | `pay` |
| all without `fish` | 2027-01-30 | `hen` |
| all without `fish` | 2027-01-31 | `deadline` |
| only `tree` | 2027-02-06 | `tree` |
| only `fish` | 2027-01-10 | `null` |
| none | 2027-02-06 | `null` |
| all | 2026-12-30 | `null` |

  Also: the 37 days from 2027-01-15 to 2027-02-20 show all 32 ids.

- [ ] **Step 4: Run** `npx vitest run src/season/tetLaws.test.ts`. Expected: FAIL, `./tetLaws` cannot be resolved.

- [ ] **Step 5: Implement `tetLaws.ts`.**
  - `TET_LAWS`: the 32 rows of spec section 7, in order and word for word. "Nhãn" is `at`, "Chữ dẫn" is `lead` (left out when empty), "Câu trích" is `quote`, split at ` … `. "Ghim" 30/1, 5/2 and 6/2 become the 2027 dates above. The page column is not stored.
  - `findTetLaws`: one pass over `ix.units`, with a `Map` from `at` to its laws, so the quote is compared only for units whose `label` is listed. A unit matches when `u.n + ' '` contains `' ' + tokenize(part).join(' ') + ' '` for every part. Count matches per law and document, drop documents with more than one, take the lowest document number, and return results in list order.
  - `lawOfDay`, the exact rule: a date before 2026-12-31 gives `null`. A found law pinned to the date wins. Otherwise take the found laws without `pinned`; none left gives `null`. The position is the number of days since 2026-12-31, minus the earlier days whose pinned law is among the found ones, modulo that list's length. Count days with `Date.UTC`, never local time.

- [ ] **Step 6: Run the test file.** Expected: PASS.

- [ ] **Step 7: Check the list against the spec.** Write a throwaway `src/season/tetLaws.spec-table.test.ts` that reads the spec with `node:fs`, parses the 32 table rows and compares `id`, `question`, `at`, `law`, `lead` and `quote.join(' … ')` with `TET_LAWS`. Expected: PASS. Delete the file.

- [ ] **Step 8: Prove the tests bite.** One at a time, then restore: drop the trailing space in the quote comparison (the `vượt quách` case must fail); keep documents with two matches (the comparison table cases must fail); stop subtracting pinned days (`2027-01-31` must fail).

- [ ] **Step 9: Run the gates and commit** `feat(season): find the Tet law question of the day in the search index`.

### Task 2: The question on the Search screen

**Files:**
- Create: `src/season/TetLawCard.tsx`, `src/season/TetLawCard.test.tsx`
- Modify: `src/pages/SearchPage.tsx`, `src/theme/seasonDecor.css`, `src/components/SnippetText.tsx`
- Test: `src/pages/SearchPage.test.tsx`

**Interfaces:**
- Consumes: `FoundLaw`, `findTetLaws`, `lawOfDay` from Task 1; `useActiveSeason`; `openPage(pdfUri, page)` already in `SearchPage`.
- Produces: `TetLawCard({ found, onOpen }: { found: FoundLaw; onOpen: () => void })`. The mark style shared with search results: `MARK_STYLE: CSSProperties` in `src/components/markStyle.ts`, holding the three properties now written inside `SnippetText` (`background: 'rgba(231,197,110,.55)'`, `color: 'inherit'`, `padding: 0`).

- [ ] **Step 1: Write `TetLawCard.test.tsx`.**
  - For `maid`: one `button` whose text holds, in this order, the question, the lead `Trừ khi nghỉ trước hạn hợp đồng, chủ nhà phải:`, the quote, and `Khoản 6 · Điều 163 · Bộ luật Lao động 2019`. The lead is outside `mark`; the `mark` text equals the quote; the answer span's text is exactly lead, one space, quote. For `tree` without its lead, the answer starts with the quote, with no leading space.
  - For `cracker`: one `mark`, `Cấm các hoạt động đầu tư kinh doanh sau đây … Kinh doanh pháo nổ`.
  - The `›` sign is in an element with `aria-hidden="true"`. The button is not inside an `aria-hidden` element.
  - A click calls `onOpen` once.

- [ ] **Step 2: Write the page tests.** Add `prefs.clear()` (from `../test/fakePreferences`) to the file's `beforeEach`, since the switch test would otherwise leak into later tests. In the existing "waits for the index to be built", also assert that no `.gu-law` is drawn. The rest goes in a new `describe('SearchPage: the Tet law question')`, reusing the mocks of the file and the fixed date of 6/2/2027. The index holds `gift-back` (Khoản 1, Điều 458, page 99) and `tree` (Khoản 2, Điều 175, page 43) in one document.
  - On 6/2 the `gift-back` question shows and `Gõ để tìm trong toàn bộ kho` does not.
  - A tap moves the router to the Viewer of that document: compare the path with `viewerUrl(pdfUri, { page: 99 })` up to `?`, and `readViewerParams(search).page` is 99.
  - One letter typed hides the question; clearing the field brings it back.
  - With `holiday_decor` set to `off`, and on 2027-03-01, the ordinary block shows and the question does not.
  - With an index that holds none of the 32, the ordinary block shows.
  - The first build fails (`loadIndex` gives `null`, `refreshIndex` rejects): the ordinary block shows.
  - `app.pause()` then `app.resume()` with the next load held: the question is still there and the ordinary block never appears, before and after the load resolves.
  - Between the index arriving and the lookup finishing, neither block is drawn: no frame shows the ordinary block first. Assert on every DOM change with a `MutationObserver` during the first load.
  - On 5/2 the index shows `tree`, since `cracker` is missing; after `vi.setSystemTime` to 6/2 and `app.resume()`, it shows `gift-back`. The same change shows through `life.enter()`.

- [ ] **Step 3: Run** `npx vitest run src/season/TetLawCard.test.tsx src/pages/SearchPage.test.tsx`. Expected: the new tests fail, the existing ones pass.

- [ ] **Step 4: Move the mark style** to `src/components/markStyle.ts` and use it in `SnippetText`. It is a file of its own because `react-refresh` lint allows only components in a component file.

- [ ] **Step 5: Implement `TetLawCard`.** One `<button type="button" className="gu-law">` with spans inside, since block elements are not allowed in a button: an empty `gu-law-room` with `aria-hidden` (keeps the first lines clear of the lanterns), `gu-law-question`, `gu-law-answer` (lead, then `<mark style={MARK_STYLE}>`), `gu-law-source`.

- [ ] **Step 6: Add the styles** to `seasonDecor.css`:

```css
.gu-law { display: block; width: 100%; margin: 24px 0 0; padding: 0 2px; border: 0; background: none; text-align: left; font-family: inherit; cursor: pointer; }
.gu-law > span { display: block; }
.gu-law > .gu-law-room { float: right; width: 118px; height: 74px; }
.gu-law-question { font-family: var(--gu-serif); font-weight: 700; font-size: 30px; line-height: 41px; color: var(--gu-brown-deep); text-wrap: balance; }
.gu-law-answer { margin-top: 14px; font-family: var(--gu-serif); font-size: 16px; line-height: 27px; color: var(--gu-brown-deep); }
.gu-law-source { padding: 12px 0; font-size: 14px; font-weight: 600; color: var(--gu-brown); }
@media (max-height: 599px) {
  .gu-law { margin-top: 16px; }
  .gu-law > .gu-law-room { height: 82px; }
  .gu-law-question { font-size: 20px; line-height: 28px; }
  .gu-law-answer { margin-top: 6px; font-size: 14px; line-height: 22px; }
}
```

- [ ] **Step 7: Wire `SearchPage`.**
  - State `found: FoundLaw[] | null`, starting `null`. An effect on `[ix, season]` returns early without an index or outside Tet, and otherwise sets `findTetLaws(ix)` from a zero-delay timer cleared on cleanup, the same shape as the debounce effect above it (setting state straight in an effect adds a lint warning).
  - State `today: { year, month, day }` from the local clock, set again in `useIonViewWillEnter` and inside the existing `resume` listener. Do not add a second `resume` listener: the test double keeps one callback per event.
  - With the field empty: during Tet, draw `TetLawCard` when `lawOfDay(found ?? [], …)` gives one; during Tet, and only then, draw nothing while `ix` is set and `found` is still `null`; draw the ordinary `Empty` in every other case.
  - Releasing the index leaves `found` alone.

- [ ] **Step 8: Run both files, then the gates.** Expected: all pass, and the three lantern tests from 1.48.0 are unchanged.

- [ ] **Step 9: Prove the tests bite.** One at a time, then restore: clear `found` when `ix` becomes `null` (the pause test must fail); drop the "draw nothing" case (the first-frame test must fail); stop updating `today` on resume (the midnight test must fail).

- [ ] **Step 10: Commit** `feat(search): a Tet law question on the empty Search screen`.

### Task 3: Real text, memory and browser check, then huynh's look

**Files:** none committed. Throwaway tests are deleted after the run; screenshots go to `~/Dev/art/gu-library/theme-tet/luat-tet/`.

- [ ] **Step 1: Run the real code on real text.** A throwaway `src/season/tetLaws.real.test.ts` reads every sidecar under the folder named by `KHO_DIR`, builds the index with `indexDoc` and `mergeShards`, and prints id and page for each result. Skip `*.print.json`, `*.display.json` and files without `units`. Run it on huynh's copy of Gú's sidecars and on the QA copy. Expected: 32 of 32 and 21 of 32, each page one of the pages in the spec table (`cracker` may also be 7, in the copy with a table of contents). Print the time of `findTetLaws`; above 30 ms on the Mac, stop and look for the cause. Delete the file; print no document text.

- [ ] **Step 2: Check that the index is still freed.** A throwaway test renders `SearchPage` with `createRoot` from `react-dom/client` and real waits, without importing `@testing-library/react` (its `act` does not exist in production React), on 6/2/2027 with the question showing, keeps a `WeakRef` to the index, drops every other reference (mocks included), fires `pause`, runs `gc()` and expects `deref()` to be `undefined`. Run it with `NODE_ENV=production npx vitest run <file> --execArgv=--expose-gc`; development React keeps closures and cannot show this. Then keep `ix` in the `found` state for a moment: the test must fail. Restore and delete.

- [ ] **Step 3: Screenshots in the browser**, mobile emulation, clock set inside the page to the Tet window, with an index made only of the spec's quotes. Sizes 360x800, 393x873 and 360x440 (keyboard open). Questions: `drink` (longest, two parts), `maid` (longest at the small size), `days` (shortest), `gift-back` (mùng 1), and the ordinary block on 1/3/2027. Once more with `maid` at 130% text size, by scaling the four font sizes and line heights by 1.3 in injected CSS. For `found` and `gift-back`, also one shot with `text-wrap: wrap` on the question, side by side with the balanced one, so huynh can choose. Check: no letter under a lantern, the source line on one row at normal text size, heights no more than 300 px at full size and 205 px at the small one, measured from the first line of the question to the end of the source row.

- [ ] **Step 4: Run the full gates again**, `npm run build` included.

- [ ] **Step 5: Stop.** Send huynh one sheet with the screenshots and wait for approval.

### Task 4: Phones

Needs huynh: both test phones plugged in. To see a labour or trade question on a phone, huynh first adds the Labour Code and the Commercial Law to the QA kho.

- [ ] **Step 1: Build** the release APK locally and install it over 1.48.0 on UBS1 and Redmi Note 9S. It stays out of `releases/`: it is a feature branch build.

- [ ] **Step 2: Look.** On both phones: today's question is the one `lawOfDay` gives for the laws in the QA kho; a tap opens the right document at the right page, and Back returns to the question. Open the keyboard, type, clear. Turn "Trang trí dịp lễ" off and on, and leave it on. Put the app in the background for a minute and return.

- [ ] **Step 3: Measure the keyboard case on UBS1.** Read the visible height between the status line and the tab bar. If the small card does not fit in it, report the numbers and screenshots to huynh with one proposal: hide the quote at that size. Do not change it alone.

- [ ] **Step 4: Measure speed.** Three times each on 1.48.0 and this build, same phone: time from tapping the Tìm tab to the ready line, and janky frames while typing `hop dong`. Expected: within the spread of the 1.48.0 runs.

- [ ] **Step 5: Run e2e and JUnit.** `npm run e2e` on UBS1: 10/10. `cd /Users/lavopavden/Dev/projects/Gu-Library/android && ./gradlew testReleaseUnitTest`: all pass.

- [ ] **Step 6: Record.** Add to `Docs/claude/lessons.md`, one line each: the list is for Tet 2027 only and every article must be checked again before Tet 2028; the lookup goes by label and quote, so a changed law hides its question instead of showing a wrong one. Commit `docs: lessons from the Tet law question`.

- [ ] **Step 7: Stop.** Report to huynh. The 1.49.0 release (version, "Có gì mới", changelog, acceptance APK, merge, tag, push) follows `CLAUDE.md` and starts only when huynh says so.
