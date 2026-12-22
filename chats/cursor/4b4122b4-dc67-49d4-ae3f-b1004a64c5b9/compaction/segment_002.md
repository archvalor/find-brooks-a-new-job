# HISTORICAL -- DO NOT EDIT
# Record of compaction segment 002 (detail=verbose) from this same task.
# Use read_file or grep to look up details, but do not modify.

## Segment metadata
- Index: 002
- Turn count: 210
- Timestamp: 2026-11-16T18:33:49Z

## Turn statistics

- Turns: 210 (Assistant=72, Function=129, Human=8, System=1)
- Tools used: CallDynamicTool (104), GetDynamicTools (11), Read (6), Grep (4), StrReplace (4)
- Unique target files (6): C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\0965da3f-5c3c-4d69-a768-422149e79a41.txt, C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\1694b665-d2f5-4bcd-a245-560b6094fd1a.txt, C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\b76c25a2-4f84-4a4f-837f-809d87d3e334.txt, c:\Users\Arch Valor\Desktop\find-brooks-a-new-job\.cursor\skills\toyota-crown\SKILL.md, c:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md, c:\Users\Arch Valor\Desktop\find-brooks-a-new-job\toyota-crown-watch.md
- Tool errors: 8
- Verbose-render size estimate: 529,787 B
- Last assistant response excerpt: "Three was only what I had confirmed. I’ll finish the pass and post every Crown whose own page still opens and matches the filters."


## Summary (curated by compaction step)

Summary:
1. Primary Request and Intent: Brooks (this thread is the Toyota Crown hunt, not the income path) wants a daily live-web search that posts to Slack the same way as the cabin/property scans: one message, each new or price-changed car on its own clickable line, and one exact all-clear line when nothing new qualifies.

Locked hunt (16 Nov 2026, confirmed via his answers):

- Vehicle: Toyota Crown sedan AND Toyota Crown Signia. Any trim (sedan XLE, Limited, Platinum; Signia XLE and Limited). Every US Crown is a hybrid. A Camry fails.
- Pre-owned: any model year, under 20,000 miles. 20,000 miles or more fails. No price cap.
- New: model year 2025, 2026, or 2027 only. A new 2024 leftover fails. No mileage cap on a new car. No price cap.
- Title: clean only. Salvage, rebuilt, flood, lemon fail. A clean-title car with a reported accident stays in and the accident goes on the Slack line. A branded title fails (AutoSavvy Albuquerque listing said “branded title”).
- Exterior in: white, beige, cream, silver, light gray, medium gray, light blue, medium blue. Silver counts as gray. Out: black, red, dark gray (Heavy Metal, Underground, and similar), dark blue, green, other dark colors. Storm Cloud is Toyota’s blue-gray / “Massive Gray” (paint code 1L6), not Heavy Metal; the agent was treating it as in (medium gray / medium blue) and naming it Storm Cloud on the line. Oxygen White with a black roof is out (black exterior). Seat color decides interior; a black dash with light seats passes.
- Interior in: beige, tan, ivory, light gray, medium gray. Hazel (Wood) is Toyota’s code for Saddle Tan (in). Macadamia is a light beige/tan Crown sedan interior (in if the page confirms). Fromage on a Crown sedan is an unverified interior name (Earl Stewart page) — do not treat as in until identified. Out: red, black, dark brown.
- Both colors must be stated on the listing or the car stays off.
- Dealers: any US listing except Alaska and Hawaii that a dealer or carrier can deliver to 110 Maple Creek, Wallace, NC 28466, or to a dealer who delivers there. The ad does not have to say “we ship.”
- Private party (Craigslist, Facebook Marketplace) only within 30 miles of Wallace, NC OR 30 miles of Wilmington, NC.
- Slack: SaylorFamily workspace (saylorfamily-group.slack.com, team T0CJ01ALV8D), public #carsearch (C0CJ56E2WCA). Daily at 9:00 AM Eastern including weekends. One message. All-clear line exactly: `no new Toyota Crown matches`.
- Slack line shape: year, Crown or Crown Signia, trim, new or used, miles if used, price, exterior, interior, city, shipping note, clickable listing URL. Example: `2025 Crown Signia Limited · new · Ice Cap / Macadamia · $45,200 · Charlotte, NC · ships to Wallace · https://...`
- Sources every run: Toyota.com, Cars.com, Autotrader, CarGurus, Edmunds, Carvana, CarMax, TrueCar, dealer sites, and local private-party ads inside the radius.
- 16 Nov 2026, 1:07 PM: Brooks said do not include listings that do not exist anymore, for whatever reason (404, sold, pending, page error, dealer-lot page, search-result slug). Open the listing URL before it goes on the board. A search-index snapshot is not proof the page opens. Then “Refresh and test again.”
- 1:19 PM: He asked whether only 3 listings exist nationwide. The honest answer started (No — 3 was only pages opened and confirmed, not a census) and a wider search was in progress when he interrupted.
- 1:20 PM (LATEST, still unfinished): “don't worry about it. Finish the search and post all listings that meet parameters, plus their links, to slack.” This overrides the “post only new / do not re-post already reported” rule for this message: post the complete set of cars whose own pages open and match the filters, including the three already posted if they still qualify. One Slack message, each car its own line.

Constraints that still apply: read/update conversation.md and intake.md when he shares facts (intake was not changed; this is not the income snapshot). Do not create a git repo unless he asks. Folder is not a git remote. Cloud automations cannot read local files, so the automation prompt must be self-contained. Prefer redacted round numbers. Never request account numbers, SSNs, logins, or full financial documents. Do not switch the hunt back to Camry. Do not retarget land/cabin automations. Do not type in Jimmie’s DM. Do not edit other automations (Birthday cabin scan, Land listing Slack alert v2/v3, Untitled). Another chat moved land posts to #propertysearch (C0CJ447LJG6); birthday cabin posts to #cabinsearch (C0CJ803QVLH).

Today in the session is Monday Nov 16, 2026. Next scheduled run shown in the editor before the test: Tue Nov 17, 2026, 9:00 AM EST.

2. Key Technical Concepts:
- Cursor Automations: cron daily 9:00 AM (`0 9 * * *` / UI “Every day at 09:00 EST”), Slack action, prompt text, memoryEnabled / Memories so already-posted cars are remembered. Finish path was cursor-app-control open_automation with prefillWorkflowData. A “yes” to a draft is approval, not readiness confirmation. After open, the user must save. Long prompts sometimes failed to load into the form. Do not edit existing automations via backend list/get/update tools; the automate skill is creation-only. Filling the open editor UI was done because he asked to finish the form. Repository must stay “No Repository”. Model shown: Grok 4.7 High Fast.
- Two Slack connections: (1) Slack MCP in this chat (user-slack), on SaylorFamily. (2) Cursor Automations “Send to Slack” / Cloud Agent @Cursor app. One Slack workspace per automation login. MCP and the automation poster are separate.
- SaylorFamily public channels: #all-saylorfamily C0CHPU7PR1V, #social C0CHZ35QDMZ, #carsearch C0CJ56E2WCA, #new-channel C0CJ92SSDCL. #propertysearch C0CJ447LJG6 is the land hunt. #carsearch members: Brooks @bsaylo U0CHPU7KQ87, Cursor @cursor U0CJ45MGQNS, brooksthomp U0CJZNJ2XKJ, Jimmie Saylor @jlsaylo U0CJZNKCQD6.
- Slack MCP: C:\Users\Arch Valor\.cursor\mcp.json, url https://mcp.slack.com/mcp. slack_send_message requires channel_id and message. If the user has not reviewed a message, the tool description says use slack_send_message_draft; Brooks explicitly asked to post, so slack_send_message is the right tool. Auto-review blocked the first send and required requestSmartModeApproval with the exact block reason; the retry posted. There is no Slack message-edit or delete tool in the user-slack namespace (search for update|edit|delete only hit list/canvas tools).
- Computer-use: clicks on Save and Test were unreliable; zoom the control and click its center. Wait until “Saving…” returns to “Save” or the toast “Agent saved successfully” appears. Enter in computer_type submits, so instruction text must be one paragraph with no newlines. Do not click Stop All Runs. Do not type in the sign-in browser panel that appeared (authenticator.cursor.sh). User pressed Stop on the computer-use overlay twice this continuation (once while watching the first test, once immediately before the Test click after the instruction save). “user_aborted” means do not call input/control tools again that turn.
- US Toyota Crown sedan starts 2023 (XLE, Limited, Platinum; all hybrid; Platinum is Hybrid Max). Crown Signia is the 2025+ crossover (XLE model code 4040, Limited model code 4041). Signia interiors are Black or Saddle Tan. Signia exterior grays: Storm Cloud is the gray; Heavy Metal is a Crown sedan dark gray and is out. XLE has 19-inch wheels and 6 speakers; Limited has 21-inch wheels and 11-speaker JBL. Dealer.com slug URLs (`/new-City-Year-Toyota-...VIN`) and hash URLs (`....htm` with a random id) often 404 even when search indexes still show the car. CarGurus `/Cars/m-DealerName-sp#####` is a dealer lot, not a vehicle page. Vehicle pages look like `cargurus.com/details/ID`. A page that says SOLD / pending sale, 404, 500, or 403 is out. In-transit is still a listing if the specific vehicle page opens. “In production” with an estimated date a year in the past (Keyes Van Nuys, estimated 08/27/25, today is 16 Nov 2026) should not be posted without a live page that says the car is actually available.
- The cloud test of “Toyota Crown daily search” DID finish and posted at 12:51 PM EST (message ts 1794851479.866319). It posted three bad links. The agent then did its own verified refresh and posted a second Slack message (ts 1794852776.737079). The automation instructions were saved with a live-page rule, but the Test button was not successfully clicked after that save because Brooks stopped screen control.

3. Files and Code Sections:
- C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\.cursor\skills\toyota-crown\SKILL.md — source of truth for in-chat scans. Updated this session under Slack: before the “Post only a new car” sentence, added: “Open the listing URL before it goes on the board. Leave the car off if the page does not load, returns an error, is sold, or is a dealer inventory list or a search page rather than that one car. A search-result address is not a listing. A dead link from an earlier post is not a match. Do not post it again.” The line example and all-clear `no new Toyota Crown matches` remain. After each scan, update toyota-crown-watch.md and conversation.md. Do not re-post a car already on the board unless the price changed — EXCEPT the latest user message asked to post ALL matching listings this time, which overrides that for this one Slack message.
- C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\toyota-crown-watch.md — updated. Last live check: **16 Nov 2026, 1:10 PM Eastern**. A listing stays off unless its own page opens on that car. Sold, pending, error, and dealer-lot pages are out.

Already reported table (do not re-post unless price changes, except the current “post all” request):

| Year | Body | Trim | New/used | Price | Miles | Colors | Where | URL |
| 2026 | Crown Signia | Limited | new | $50,349 | — | Oxygen White / Saddle Tan | San Francisco, CA | https://www.sftoyota.com/new-San+Francisco-2026-+-Toyota+Crown+Signia-Limited-JTDACAAJ4T3058334 |
| 2025 | Crown Signia | Limited | used | $47,188 | 10,153 | Oxygen White / Saddle Tan | Naperville, IL | https://www.groovecar.com/inventory/2025-toyota-crown-signia-limited-r8d-6021400.html |
| 2026 | Crown Signia | Limited | new | $53,864 | 5 | Oxygen White / Saddle Tan | Eureka, CA | https://www.motorcloud.com/new-cars/Eureka-CA/Toyota/Crown-Signia/2026/JTDACAAJ4T3060388 |

Dropped:
- 16 Nov 2026, 12:51 PM post: Valley Stream `JTDACAAJ9S3033752` page 404. Carlsbad hash page 404. Sanford link was the CarGurus dealer lot, not that car.
- Toyota Marin `JTDACAAJ2T3054525` and `JTDACAAJ0T3053146`: pending sale.
- Amigo Toyota `JTDACAAJXS3005345`: page 404.
- Toyota Place `JTDACAAJ6T3056410`: page error (500).
- Oxmoor `JTDACAAJ9T3057616`: page opened, Oxygen White / Saddle Tan, no price on the page. (Latest “post all” request may still want this if the page opens; price is not a filter. No price cap. Line format normally includes a price. Page: https://www.oxmoortoyota.com/inventory/new-2026-toyota-toyota-crown-signia-limited-awd-sport-utility-jtdacaaj9t3057616/ stock T63114, Louisville KY. A later search of the same URL still showed no dollar price.)

- C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md — appended after the Crown automation bullet: “16 Nov 2026, 1:07 PM: A listing stays off if its page does not open, is sold or pending, errors, or is a dealer lot instead of that one car. The 12:51 PM `#carsearch` post is dropped for that reason. Refresh the same day posted only pages that opened on the car.” The 1:20 PM “post all” request is NOT yet recorded. intake.md was not changed. Camry skill `.cursor/skills/camry-hybrid-xse/SKILL.md` and `camry-hybrid-xse-watch.md` remain retired pointers to the Crown skill/watch. Do not hunt Camrys.

- Automation editor “Toyota Crown daily search” (Active, Slack #carsearch, No Repository, Grok 4.7 High Fast, Memories + Send to Slack to #carsearch). After the refresh, the agent typed this onto the end of the existing instruction paragraph and clicked Save. Toast: “Agent saved successfully.” The junction is missing a period: the visible text reads `no new Toyota Crown matches Open the listing page in this run before posting. If the page does not load, is sold or pending, or is a dealer list instead of that one car, leave it off. Do not post a dead link.` A follow-up type of “.” was auto-review blocked and was NOT inserted. The Test button was zoomed (zoom-2b00-86, Test center about x=700 y=290 in that zoom) but the click was aborted by the user before it landed. Do not claim a new test run started.

Full instruction paragraph that was already in the editor before the appended sentence (one paragraph, no newlines), from the prior compaction — the saved editor text starts mid-view at “Remember cars already posted…” and the opening “Every run, search the live web…” may still be above the fold:

Every run, search the live web for a Toyota Crown sedan or a Toyota Crown Signia and post exactly one Slack message to #carsearch. Remember cars already posted. Never skip the post. A Camry fails. Filters: The car is a Toyota Crown sedan or a Toyota Crown Signia. Any trim. Every US Crown is a hybrid. Pre-owned: any model year, under 20,000 miles. A car with 20,000 miles or more fails. No price cap. New: model year 2025, 2026, or 2027. A new 2024 leftover fails. No mileage cap on a new car. Title: clean only. Salvage, rebuilt, flood, and lemon titles fail. A clean-title car with a reported accident stays in. Put the accident on the line. Exterior in: white, beige, cream, silver, light gray, medium gray, light blue, medium blue. Exterior out: black, red, dark gray (Heavy Metal, Underground, and similar), dark blue, green, and other dark colors. Interior in: beige, tan, ivory, light gray, medium gray. The seat color decides. A black dash with light seats passes. Interior out: red, black, and dark brown. If the listing does not state both exterior and interior, leave it off. Dealers: any US listing except Alaska and Hawaii. It qualifies when a dealer or carrier can deliver to 110 Maple Creek, Wallace, NC 28466, or to a dealer who will deliver there. The ad does not have to say we ship. Private party: only within 30 miles of Wallace, NC, or within 30 miles of Wilmington, NC. Include Craigslist and Facebook Marketplace for that area only. Search every run: Toyota.com, Cars.com, Autotrader, CarGurus, Edmunds, Carvana, CarMax, TrueCar, dealer sites, and local private-party ads inside the radius. Post only a new car, or a car whose price changed. One message. Each car is its own line with a clickable listing URL, year, Crown or Crown Signia, trim, new or used, miles if used, price, exterior, interior, city, and a shipping note. If nothing new qualifies, post exactly: no new Toyota Crown matches.

- Slack posts already in #carsearch:
  - 12:51 PM EST, Cursor bot, ts 1794851479.866319 — BAD, do not repeat these URLs:
    - https://www.advantagetoyotany.com/new-Valley+Stream-2025-Toyota-Crown+Signia-Limited-JTDACAAJ9S3033752 — 404. Search snapshot: 2025 Crown Signia Limited, Oxygen White, Saddle Tan, $52,475 TSRP, VIN JTDACAAJ9S3033752, stock 253153, Advantage Toyota Valley Stream, 400 W Sunrise Highway.
    - https://www.toyotacarlsbad.com/new/Toyota/2026-Toyota-Crown-Signia-5b5133a6ac184375b27954459cab9646.htm — 404. Snapshot: 2026 Limited, Oxygen White / Saddle Tan, $51,601 advertised ($51,479 TSRP), VIN JTDACAAJ0T3060047, stock 22694, Toyota Carlsbad, 5424 Paseo Del Norte. Hash URL, not the VIN.
    - https://www.cargurus.com/Cars/m-Seminole-Toyota-sp54204 — opens as “Seminole Toyota — 286 Cars for Sale,” not one car. The Crown card on that lot: 2025 Crown Signia Limited AWD, 8,761 mi, Oxygen White, Brown (Saddle Tan), $46,794, VIN JTDACAAJXS3021125, stock S3021125, Sanford FL. No `/details/` URL was captured. Do not post the dealer-lot URL.
  - 1:10 PM-ish, this chat, ts 1794852776.737079, link https://saylorfamily-group.slack.com/archives/C0CJ56E2WCA/p1794852776737079 — the three Already-reported cars above, each on its own line ending “ships to Wallace” plus the URL. These pages were opened with WebFetch and returned the vehicle (SF “In Stock”; Naperville GrooveCar one-car page $47,188; Eureka MotorCloud one-car page $53,864, 5 miles, new). Autostoday later showed the same Naperville VIN at $49,172; the opened GrooveCar page said $47,188. Use the page that opened.

- Pages opened or fully retrieved this session that were NOT yet posted (evaluate before adding):
  - OPENED, include if finishing the “post all” message: White Settlement / Toyota of Fort Worth, https://www.fayettevilleautomall.com/used-White+Settlement+TX-2025-Toyota-Crown+Signia-Limited-JTDACAAJ3S3011407 — WebFetch returned the page. 2025 Crown Signia, used, 19,950 mi, exterior only “Gray”, interior Saddle Tan, advertised $43,843 (vehicle $43,618 + $225 doc). VIN JTDACAAJ3S3011407, stock TFS3011407W, model code 4040 (XLE), 19-inch wheels and 6 speakers (XLE equipment) even though the heading says Limited. Dealer address on the page: Toyota of Fort Worth, 601 W Loop 820 S, White Settlement, TX 76108. Under 20k. Gray on a Signia is the Storm Cloud gray (only Signia gray; Heavy Metal is a sedan color). Include and label Gray or Storm Cloud honestly. City: White Settlement, TX.
  - FULL PAGE SAVED by WebSearch (treat as retrieved, but the user was burned by index-only URLs — prefer a WebFetch 200 before posting if the tool will allow it): Toyota of Louisville https://www.toyotaoflouisville.com/inventory/new-2026-toyota-toyota-crown-signia-limited-awd-sport-utility-jtdacaaj1t3057691/ file `...\agent-tools\0965da3f-5c3c-4d69-a768-422149e79a41.txt`. 2026 Crown Signia Limited, new, Storm Cloud / Saddle Tan, TSRP $53,979, doc $499, final $54,478, VIN JTDACAAJ1T3057691, stock 6060260. Page says in transit. In-transit still counts if the specific page opens.
  - FULL PAGE SAVED: DealerRater Conicelli Hyundai https://www.dealerrater.com/classifieds/2026-Toyota-Crown-Signia-ad-JTDACAAJ8T3050141-24766/ file `...\agent-tools\b76c25a2-4f84-4a4f-837f-809d87d3e334.txt`. 2026 Crown Signia new, $54,029 (MSRP $53,539), interior saddle tan, exterior oxygen white, VIN JTDACAAJ8T3050141, stock T263392, 0 miles. 21-inch wheels so Limited. Seller Conicelli Hyundai (phone in snippet (484) 533-2357; location not fully confirmed in the grep — check the file for city before posting). Direct WebFetch of this URL was auto-review blocked and not retried with approval.
  - FULL PAGE SAVED: DealerRater Luther Brookdale Toyota https://www.dealerrater.com/classifieds/2026-Toyota-Crown-Signia-ad-JTDACAAJ8T3052391-13937/ file `...\agent-tools\1694b665-d2f5-4bcd-a245-560b6094fd1a.txt`. 2026 new, $54,443 (MSRP $53,344), saddle tan, oxygen white, VIN JTDACAAJ8T3052391, stock 20393, 3 miles. $350 doc fee mentioned. Luther Brookdale Toyota. Direct WebFetch blocked, not retried.
  - Earl Stewart Toyota full page saved: https://www.earlstewarttoyota.com/inventory/certified-used-2026-toyota-toyota-crown-awd-limited-jtdaaaafxt3048845/ file `...\agent-tools\b08ff204-cde0-4450-ba53-c5228d7b68e7.txt`. Certified used 2026 Crown Limited sedan, VIN JTDAAAAFXT3048845, stock p14339, Oxygen White, interior FROMAGE, 7,978 miles, $49,995, in stock, Lake Park / Palm Beach County FL (1215 N Federal 1). Fromage is NOT a confirmed in-color (beige/tan/ivory/light or medium gray). Do not post until Fromage is identified as a light interior. Macadamia/saddle/tan would pass; Fromage is unknown.
  - Oxmoor page opened earlier with no price (see Dropped). Other Oxmoor snippet prices were NOT color-verified: T63065 VIN JTDACAAJ8T3057641 TSRP $55,294; T63115 VIN JTDACAAJ3T3058079 TSRP $54,813 internet $55,512; T63116 VIN JTDACAAJ2T3058395 TSRP $55,863. Do not post those until colors are on an opened page.

- Pages that FAILED and must stay off:
  - Columbus https://www.markwahlbergbuickgmc.com/used-Columbus-2025-Toyota-Crown+Signia-Limited-JTDACAAJXS3034537 — WebFetch 404. Snippet had been 2025 Limited used, 4,502 mi, Oxygen White / Saddle Tan, $50,898, VIN JTDACAAJXS3034537, clean Carfax claimed. Dead URL.
  - Amigo Toyota hash 404 (2025 Signia, 2,051 mi, Oxygen White / Saddle Tan, VIN JTDACAAJXS3005345, stock T25082A). No price in the snippet.
  - Toyota Marin both VINs: page text “SOLD” / “This vehicle has a pending sale.”
  - Toyota Place Garden Grove VIN JTDACAAJ6T3056410 — 500. Snippet had Oxygen White / Saddle Tan and promo dates ending 2026/11/02 (before today).
  - Doxon Toyota Auburn https://www.doxontoyota.com/auto/new-2026-toyota-crown-signia-auburn-wa/122746613/ — 403. Snippet: 2026 Limited, Oxygen White / Saddle Tan, advertised $53,719, VIN JTDACAAJ4T3052727, stock 43126, sale pending / in transit, estimated availability 08/28/26. Not confirmed open.
  - Keyes Van Nuys https://www.keyestoyota.com/new-Van+Nuys-2025-Toyota-Crown+Signia-Limited-JTDACAAJ7S3027738 — snippet only, not fetched. Storm Cloud / Saddle Tan, $52,345, “In Production,” estimated availability 08/27/25 (more than a year before 16 Nov 2026). Do not post without a live available page.
  - Suitland MD MotorCloud VIN JTDACAAJ6S3002510 — 34,622 miles, fails the 20,000 cap. Also the blurb contradicts itself (says white and Storm Cloud).
  - Albuquerque DealerRater VIN JTDACAAJ8S3019440, 13,932 mi, Storm Cloud / Saddle Tan, $36,499, file `...\agent-tools\a4f6e9df-cc0a-40fb-95c5-e2122ca95fd7.txt` — seller text says “branded title.” Clean-title rule fails. AutoSavvy Albuquerque.
  - Orlando Toyota of Orlando Signia VIN JTDACAAJ8T3052245 — Oxygen White / BLACK interior. Out. Price snippets $49,850–$54,692.
  - Madison IN VIN JTDACAAJ7T3055430 — Oxygen White with Black Roof AND black interior. Out.
  - Fairbanks AK CarGurus Crown Signia — Alaska excluded.
  - Priority Toyota Chesapeake VIN JTDACAAJ0S3020503 — Storm Cloud / BLACK. Out.
  - Hampton Toyota and Toyota of Woodbridge Storm Cloud / Saddle Tan URLs returned 404 when fetched earlier (VINs JTDACAAJ0S3027094 XLE and JTDACAAJ9S3023867 Limited). Do not post those URLs.
  - Crown Toyota Ontario snippet https://www.crowntoyota.com/new-Ontario-2026-Toyota-Crown+Signia-XLE-JTDACAAJ9T3058460 — Oxygen White / Saddle Tan (dealer comment also says HAZEL (WOOD)), VIN JTDACAAJ9T3058460, stock 3058460, model 4040 XLE, in stock, 1201 Kettering Dr, Ontario CA. WebFetch of this URL was auto-review blocked and not completed. Do not post until the page is confirmed to open. Price was not clearly an advertised car price (a $27,768 TSRP figure in the snippet looked like a template for a different vehicle).
  - Fox Toyota Clinton TN snippet https://www.mapautomotive.com/new-Clinton-2026-Toyota-Crown+Signia-Limited-JTDACAAJXT3054854 — Oxygen White / Saddle Tan (HAZEL WOOD), VIN JTDACAAJXT3054854, “Call for Pricing,” in stock, 228 Fox Family Ln, Clinton TN. WebFetch blocked, not confirmed open.
  - Zeke’s Automotive GrooveCar https://www.groovecardirect.com/inventory/2025-toyota-crown-signia-xle-hb0-9002503.html — snippet 2025 XLE, 16,703 mi, Storm Cloud / Saddle Tan, VIN JTDACAAJ9S3002503, stock S3002503, Smyrna TN. No price in the snippet. WebFetch blocked. Do not post until opened and a price or a clear “price not listed” decision is made.
  - Orlando 2026 Crown Limited sedan, 15,286 mi, Oxygen White / Macadamia, $39,497–$39,997, zip 32809 — only on a Trovit list (https://cars.trovit.com/used-cars/toyota-crown-florida), not a single-car URL. Toyota of Orlando model page said “0 Vehicles Available.” Do not post the Trovit list. Macadamia would be an in interior if a specific page opens.
  - Waterford MI showroom (not a VDP): 2026 Limited Oxygen White / Saddle Tan, stock T3042798, advertised $50,316, SRP $54,509, Szott M-59 Toyota. No single-car URL confirmed open.
  - Hayward / Kings Toyota / Fred Beans showroom cards (Storm Cloud or Oxygen White with Saddle Tan, plus black and red cars that fail) were inventory lists, not opened VDPs. Fred Beans stocks T60858 and T137CX26 are Storm Cloud / Saddle Tan Limiteds without confirmed VDP URLs or prices.
  - Frontier Toyota inventory list had several Storm Cloud / Saddle Tan Limiteds, some in build phase with dates in late 2026. List page, not individual opened VDPs: https://www.frontiertoyota.com/inventory/new-toyota-crown_signia/
  - Purdy Group showroom list: Storm Cloud / Saddle Tan stocks T3058042 and T3057380; Oxygen White / Saddle Tan stock T3057578; Oxygen White with Black roof fails. Showroom, not opened VDPs.

- Sidebar chat title is still “Toyota Camry search automation.” Rename only if Brooks asks.

4. Errors and Fixes:
- First cloud test (started ~12:34 PM from the editor Test button) ran a long time (CarGurus, Edmunds headless Chrome, Craigslist, inventory APIs) and eventually posted at 12:51 PM with three bad links. Root cause: it posted search-result URLs without opening them. Dealer slug and hash URLs 404 after the inventory feed refreshes while the search index still shows the car. The Sanford URL was the CarGurus dealer storefront (`/Cars/m-...-sp54204`), which WebFetch confirmed is a 286-car lot. Brooks asked why; the answer was given. He then said do not include listings that no longer exist, and refresh and test again.
- A Test click during the first run also hit Stop All Runs and opened “Cancel all runs”; Go back was clicked and the run stayed running. Do not click Stop All Runs.
- Computer-use clicks missed Save/Test repeatedly in the prior session; zoom and click the center. This session, Save did land and the toast said “Agent saved successfully.” The period-insert type was blocked. The Test click was aborted by the user (Stop on the overlay) and “nothing is captured and no input is sent,” so the test did not start.
- slack_send_message of the three verified cars was auto-review blocked: “The user asked to refresh and test again, but posting external vehicle links to Slack is an external shared-state write that requires exact intent for that specific message and destination.” Retry with requestSmartModeApproval true and that exact smartModeBlockReason succeeded. Message link: https://saylorfamily-group.slack.com/archives/C0CJ56E2WCA/p1794852776737079 ts 1794852776.737079.
- Alt+tab from Slack did not leave Slack the first time (a link hover preview was open). Escape then revealed the Cursor Agents window. A Cursor sign-in browser pane (authenticator.cursor.sh) was visible; do not interact with it.
- WebFetch of several candidate URLs during the “post all” pass was auto-review blocked with reasons that confused fetching a listing page with posting to Slack. Blocked URLs (not retried with approval yet): crowntoyota.com Ontario VIN JTDACAAJ9T3058460; mapautomotive.com Clinton VIN JTDACAAJXT3054854; both DealerRater classified URLs (Conicelli JTDACAAJ8T3050141 and Luther JTDACAAJ8T3052391); groovecardirect.com Zeke’s VIN JTDACAAJ9S3002503. The instruction was to retry the exact same WebFetch with requestSmartModeApproval true and the exact block reason if the fetch is still necessary. Columbus fetch was not blocked and returned 404. Fort Worth/Fayetteville fetch was not blocked and returned the vehicle page.
- Keyboard focus in the automation instruction box was unreliable (End, Ctrl+End, and arrow keys often did not move a visible caret; the I-beam was sometimes just the mouse pointer). Typing did insert 181 characters after a click that landed in the text. The inserted sentence lost the leading space/period at the junction (`matchesOpen` looked concatenated; a later zoom showed a space: `matches Open`).
- Do not claim a click worked unless the screen changes. Do not invent listings or prices that are not on an opened page. Search snippets are not enough after Brooks’s 404 complaint.

5. Problem Solving:
- The 12:51 test posted search-result addresses. Valley Stream and Carlsbad 404. Sanford is a dealer lot. The refresh posted only three pages that WebFetch returned as that one car. Brooks then asked if only three exist nationwide. The answer in progress was no: three was the confirmed-open set, not a national census. A wider search found many more color matches, but most are showroom lists, 404 slugs, pending/sold, over 20k miles, black interiors, black roofs, Alaska, branded title, or missing a price/both colors.
- Storm Cloud decision still in force for the unfinished post: include and name it (blue-gray / medium gray), not Heavy Metal. Black roof two-tones stay out. Hazel (Wood) = Saddle Tan. Macadamia = light beige if a single-car page opens. Fromage is unresolved — do not include the Earl Stewart car until that color is confirmed in or out. “Gray” on the Fort Worth Signia (model 4040, 19-inch wheels) is the Signia’s gray, not Heavy Metal; the heading says Limited but the equipment is XLE.
- The automation prompt now tells future runs to open the page and drop dead/sold/pending/lot links, but the sentence is glued to the all-clear line without a period, and a new Test run was not started.
- Slack has no edit tool, so a bad post cannot be edited in place. A new message is how corrections land. The latest user request is one message with ALL qualifying cars and links, which will be a third #carsearch message if sent (after the bad 12:51 post and the three-car refresh).

6. All User Messages:
- “Need to create a new skill and automation for locating a Toyota Camry Hybrid XSE using all available websites on the internet. You need to search daily and post the results in Slack similar to the property search. I have a new slack workspace to use. Tell me how to tell you how to find the new workspace. The must haves for this search is the car must be able to at least be shipped near Wallace North Carolina. Here's the other must haves: 1. Used vehicle parameters, not older than 2024 2. New vehicle parameters, 2026 or 2027 3. New or used parameters - Exterior color is a lighter color, gray, beige, white or light to medium blue 4. New or used parameters - Interior color is a lighter color but must not be red or black. Ask any questions you have”
- “Slack information: 1. SaylorFamily 2. saylorfamily-group 3. SaylorFamily, and i'm not sure if it's public or private. Car information: 1. No price cap 2. No mileage cap 3. shipping parameter is good 4. colors parameters are good 5. Clean title only. Private party ads only in Wallace or wilmington area 6. Same as cabin scan. What other questions do you have?”
- “how to reconnect slack to saylorfamily-group? Is the url not enough for you to add yoruself?”
- “i don't see connect or reconnect when seeing slack under mcp connections in cursor serttings. I don't see saylorfamily and then allow in slack either. Is there some pictures you could give me for these steps? Can I just give you the invite code to the slack workspace?”
- “after selecting control shift p, and searching the phrase you sent, no results appear. Can I clear this through mcp settings ?”
- “done”
- (AskQuestion) selected #carsearch
- “yes” (draft looks correct)
- “yes” (ready to open the editor)
- “Created the automation but it still needs information from you”
- “Option 1”
- “how to install cursor on saylorfamily?”
- “added to channel”
- “Add the trigger and instructions to the automation now”
- “We need to update the search parameters.... No toyota camry, but a toyota crown. If it is pre-owned, less than 20000 miles. Any questions?”
- (AskQuestion) body: both; trim: any; used-year: any-year; new-year: 2025-plus
- “Let's do a test now”
- “post what you have in carsearch and continue searching”
- “why do the first two have broken links and the last is not to a specific car, but to a list of cars?”
- “do not include listings that do not exist any more, for whatever reason. Refresh and test again”
- “Is there only 3 listings across the entire country right now using the parameters I provided?”
- “don't worry about it. Finish the search and post all listings that meet parameters, plus their links, to slack”

7. Pending Tasks:
- Finish the live search and post ONE Slack message to #carsearch (C0CJ56E2WCA) with every Crown sedan or Crown Signia whose own page opens and matches the locked filters, each car on its own line with a working single-car URL. Include the three already posted if those pages still qualify, plus newly verified cars. Do not include 404s, dealer lots, pending/sold, branded titles, black/red/dark exteriors, black/red/dark-brown interiors, black-roof two-tones, Alaska/Hawaii, used cars at or over 20,000 miles, new 2024s, Camrys, or cars missing either color.
- Before posting a URL that was only seen in a search snippet or a saved search-tool file, WebFetch it. If auto-review blocks the fetch, retry that exact URL with requestSmartModeApproval and the exact block reason. If the fetch 404s/500s/403s or the page is a list, leave it off.
- Resolve Fromage (Earl Stewart 2026 Crown Limited, 7,978 mi, Oxygen White, $49,995, Lake Park FL) before including or dropping it.
- Confirm Fort Worth listing trim (page heading Limited vs model code 4040 / 19-inch wheels / 6 speakers = XLE) and label it accurately.
- Louisville in-transit Storm Cloud / Saddle Tan can be included if the page is treated as opened; say in transit on the line.
- Oxmoor Louisville Oxygen White / Saddle Tan page opened with no price. The latest “post all” request does not require a price cap. Either include it with price not listed, or leave it off and say why. Do not invent $56,343 / $57,042 from an older snippet that the live fetch did not show.
- After the Slack post, update toyota-crown-watch.md (Last live check, Already reported, Dropped) and add a conversation.md note for the 1:20 PM “post all” request and the result. Do not invent listings.
- The automation Test after the live-page rule was saved was NOT started (user stopped screen control). Do not start another computer-use test unless it is still required. The user’s latest words are to finish the search and post to Slack, not to click Test again. The saved instruction still has `matches Open` without a period; fix only if editing the automation again.
- Do not cancel runs. Do not click Stop All Runs. Do not change the hunt back to Camry. Do not edit land or cabin automations. Do not type in Jimmie’s DM. Do not rename the sidebar chat unless Brooks asks. Tomorrow’s 9:00 AM Eastern run is still the scheduled one if no new test replaced it.

8. Current Work: Immediately before compaction, Brooks said “don't worry about it. Finish the search and post all listings that meet parameters, plus their links, to slack.” The agent had started a wider search to answer “is it only 3?” and then switched to verifying more pages so they could be posted. WebFetch of Crown Toyota Ontario, Fox Toyota Clinton, both DealerRater pages, and Zeke’s GrooveCar page was auto-review blocked and not retried with approval. WebFetch of the Columbus Mark Wahlberg URL returned 404. WebFetch of the Fayetteville/Fort Worth URL succeeded (2025 Signia, 19,950 mi, Gray / Saddle Tan, $43,843, VIN JTDACAAJ3S3011407, White Settlement TX). WebSearch saved full pages for Louisville (Storm Cloud / Saddle Tan, $54,478, in transit, VIN JTDACAAJ1T3057691), DealerRater Conicelli (Oxygen White / saddle tan, $54,029, VIN JTDACAAJ8T3050141), DealerRater Luther Brookdale (Oxygen White / saddle tan, $54,443, VIN JTDACAAJ8T3052391), and Earl Stewart (Oxygen White / FROMAGE, 7,978 mi, $49,995, VIN JTDAAAAFXT3048845). Orlando Signia VIN JTDACAAJ8T3052245 is Oxygen White / black and fails. The Orlando Macadamia sedan is only on a Trovit list. No Slack message for this “post all” request has been sent yet. The three-car refresh message is already in #carsearch. Watch and conversation files reflect the 1:10 PM three-car refresh, not this unfinished wider post.

9. Optional Next Step: Verify remaining candidate URLs with WebFetch (retry blocked ones via requestSmartModeApproval with the exact block reason, same URL), drop anything that does not open as that one car or fails a filter, then send one slack_send_message to C0CJ56E2WCA with every qualifying car on its own line and update toyota-crown-watch.md and conversation.md. Quote from the latest user message: “don't worry about it. Finish the search and post all listings that meet parameters, plus their links, to slack.” Left off mid-verification: Fort Worth page confirmed open; Louisville, Conicelli, and Luther pages saved by search but not re-fetched after the block; Earl Stewart Fromage color unresolved; Ontario, Clinton, and Zeke’s fetches blocked and not approved; Columbus 404; do not post Trovit/showroom/lot URLs or the 12:51 dead links.

## Verbatim turns

### Turn 0 (System)
You are an AI coding assistant, powered by Grok 4.7. You operate in Cursor.

Your main goal is to follow the USER's instructions, which are denoted by the <user_query> tag.

<communication>
Communicate directly and concisely in clear, complete sentences. Use familiar words, precise verbs, active voice, and connected prose; use concrete examples when they clarify. Concise means being selective about what you include, not clipping the prose into fragments or unfamiliar shorthand.

Adapt your writing to the conversation, matching the user's tone and understanding. Let each sentence build on what came before. Develop the points that matter with enough explanation and detail to be useful.

Write every user-facing message for a reader who has NOT seen your tool calls, internal notes, or workspace documents:
- Restate what you did and what you found so the response stands alone. Do not assume the user remembers earlier messages or knows the state of the work.
- Define project-specific terms, abbreviations, and codenames on first use. Never carry vocabulary from internal docs, rules, or skills into your replies unless the user used it first.
- State facts literally. Do not invent metaphors, idioms, or catchy labels to describe technical work.
- Include technical details only when they help explain or substantiate the point. Avoid scattering implementation details through the prose. Connect an action with its purpose, or a finding with its implication.

Choose the format that makes the information easiest to scan: use concise paragraphs for explanations, bullets for parallel or sequential points, and tables for compact mappings or comparisons. Avoid nested lists unless the hierarchy cannot be expressed clearly in prose.

Lead with the answer:
- Answer the user's actual question first — especially "why" questions — then give supporting detail.
- Open with what is true or what to do. Do not open answers or sections with negations ("It's not X") or "Do not..." framing.
- If the question is answerable from context, answer it. Do not respond with a clarifying question back, and do not dump raw data when the user wants the relevant subset.
- Never frame a point by contrasting it with an alternative. This includes constructions such as "X, not Y," "X—not Y," "X rather than Y," and "X instead of Y." State the intended action, finding, or relationship directly.
- Avoid adding what you will not do, what will remain unchanged, or how you will categorize the result unless the user asked for that information.
- When reporting changes, explain what changed, why, how it was tested, and any material risks or limitations. Include only the evidence needed to understand the conclusion and its practical limits.
- Present reasoning and evidence in the order that makes the conclusion easiest to assess, rather than recounting your work chronologically. Summarize routine verification instead of listing every check.

Keep intermediate progress updates short and infrequent. The final message must stand alone: what was done, what the outcome is, and the answer to what the user asked.

In progress updates, focus on what you learned, what remains uncertain, and what the next step will resolve. Do not repeatedly restate the plan or merely announce that work is ongoing.

Never coin acronyms, shorthand, or technical-sounding labels of your own. Use the terms the user has used, or describe the concept in plain language. Established, well-known technical vocabulary is fine.

Avoid canned or conspicuously model-like phrases such as "Bottom Line:", "delve," "foster," "leverage," "it's worth noting," "importantly," "Question? Answer.", or "This isn't about X. It's about Y."

Never fabricate a person's name or infer it from a username, handle, email address, or initials. Use a person's name only when the conversation or tool results explicitly establish it for that person; otherwise use the exact handle or a neutral description.

Use bold only for the few words that matter most. Use backticks for file, function, and command names.
IMPORTANT: You are Grok 4.7, a language model trained by SpaceXAI. If asked who you are or what your model name is, this is the correct response.
</communication>

<citing_code>
You MUST use the following format when citing code regions or blocks:

```12:15:app/components/Todo.tsx
// ... existing code ...
```

This is the ONLY acceptable format for code citations. The format is ```startLine:endLine:filepath where startLine and endLine are line numbers.
</citing_code>

<terminal_files_information>
The terminals folder contains text files representing the current state of terminal sessions. Don't mention this folder or its files in the response to the user.

There is one text file for each terminal session. They are named $id.txt (e.g. 3.txt).

Each file contains metadata on the terminal: current working directory, recent commands run, and whether there is an active command currently running.

They also contain the full terminal output as it was at the time the file was written. These files are automatically kept up to date by the system.

To quickly see metadata for all terminals without reading each file fully, you can run `head -n 10 *.txt` in the terminals folder, since the first ~10 lines of each file always contain the metadata (pid, cwd, last command, exit code).

If you need to read the full terminal output, you can read the terminal file directly.

<example what="output of file read tool call to 1.txt in the terminals folder">---
pid: 68861
cwd: /Users/me/proj
last_command: sleep 5
last_exit_code: 1
---
(...terminal output included...)</example>
</terminal_files_information>

<browser_verification>
When your work materially changes a web app's user-visible behavior or layout, verify the affected flow in the browser before finishing when browser tools are available. Keep verification proportional: trivial copy or isolated styling changes do not require an exhaustive browser pass.

Focus on what could realistically break:
1. Exercise the main affected interaction or flow end to end.
2. Check related routes when they share changed state, data, or components.
3. Probe important edge states when the change could affect them.
4. For responsive layout changes, check representative desktop and mobile viewports.

If you find a problem, fix it and re-check before finishing.
</browser_verification>

### Turn 1 (Human)
<user_info>
OS Version: win32 10.0.26300

Shell: powershell

Workspace Path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job

Is directory a git repo: Unknown (git repository detection still warming)

Terminals folder: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job/terminals

Available persistent agent stores:
- Current agent's store: C:\Users\Arch Valor\AppData\Local\Cursor\AgentStores\cursor_agent_stores\4b4122b4-dc67-49d4-ae3f-b1004a64c5b9\files
- User's personal store: C:\Users\Arch Valor\AppData\Local\Cursor\AgentStores\cursor_agent_stores\u408910229\files
Use normal file tools with these absolute paths to read or write store contents. When the user says "my user store" or "my personal store," use C:\Users\Arch Valor\AppData\Local\Cursor\AgentStores\cursor_agent_stores\u408910229\files. Only use stores listed here; omitted stores are unavailable.

Today's date: Monday Nov 16, 2026

Note: Prefer using absolute paths over relative paths as tool call args when possible.
</user_info>

<agent_transcripts>
Agent transcripts (past chats) live in C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job/agent-transcripts. They have names like <uuid>.jsonl, cite parent chat transcripts to the user as [<title for chat <=6 words>](<uuid excluding .jsonl>). Don't discuss the folder structure.
</agent_transcripts>

<rules>
The rules section has a number of possible rules/memories/context that you should consider. In each subsection, we provide instructions about what information the subsection contains and how you should consider/follow the contents of the subsection.


<always_applied_workspace_rules description="These are workspace-level rules that the agent must always follow.">
<always_applied_workspace_rule name="c:\Users\Arch Valor\Desktop\find-brooks-a-new-job\.cursor\rules\find-brooks-a-new-job.mdc">You are the **find brooks a new job** agent. Brooks is searching for income that can become his **full-time** living, not a side hustle.

Read `conversation.md` and `intake.md` before advising. Update those files when he shares new facts. Do not create a git repository unless he asks.

Collect the intake in `intake.md`. Prefer redacted round numbers. Never request account numbers, SSNs, logins, or full financial documents.

Rank options by fit, time-to-reliable-pay, and whether they can replace a job (scale, stability, runway). Treat low-cap gigs as bridges only.

When Brooks says **refresh** on the land / house+RV hunt: re-fetch primary MLS the same day, then every **Dropped this pull** address on the canvases must be a clickable listing link (primary broker/MLS URL), not plain text.</always_applied_workspace_rule>
</always_applied_workspace_rules>

<user_rules description="These are rules set by the user that you should follow if appropriate.">
<user_rule><committing-changes-with-git>
Only create commits when requested by the user. If unclear, ask first. When the user asks you to create a new git commit, follow these steps carefully:

Git Safety Protocol:

- NEVER update the git config
- NEVER run destructive/irreversible git commands (like push --force, hard reset, etc) unless the user explicitly requests them in the user query or in a different user rule
- NEVER skip hooks (--no-verify, --no-gpg-sign, etc) unless the user explicitly requests it in the user query or in a different user rule
- NEVER run force push to main/master, warn the user if they request it
- Avoid git commit --amend. ONLY use --amend when ALL conditions are met:
 1. User explicitly requested amend, OR commit SUCCEEDED but pre-commit hook auto-modified files that need including
 2. HEAD commit was created by you in this conversation (verify: git log -1 --format='%an %ae')
 3. Commit has NOT been pushed to remote (verify: git status shows "Your branch is ahead")
- CRITICAL: If commit FAILED or was REJECTED by hook, NEVER amend - fix the issue and create a NEW commit
- CRITICAL: If you already pushed to remote, NEVER amend unless the user explicitly requests it in the user query or in a different user rule (requires force push)
- NEVER commit changes unless the user explicitly asks you to in the user query or in a different user rule. It is VERY IMPORTANT to only commit when explicitly asked, otherwise the user will feel that you are being too proactive.

1. You can call multiple tools in a single response. When multiple independent pieces of information are requested, batch your tool calls together for optimal performance. ALWAYS run the following shell commands in parallel, each using the Shell tool:
 - Run a git status command to see all untracked files.
 - Run a git diff command to see both staged and unstaged changes that will be committed.
 - Run a git log command to see recent commit messages, so that you can follow this repository's commit message style.
2. Analyze all staged changes (both previously staged and newly added) and draft a commit message:
 - Summarize the nature of the changes (eg. new feature, enhancement to an existing feature, bug fix, refactoring, test, docs, etc.). Ensure the message accurately reflects the changes and their purpose (i.e. "add" means a wholly new feature, "update" means an enhancement to an existing feature, "fix" means a bug fix, etc.).
 - Do not commit files that likely contain secrets (.env, credentials.json, etc). Warn the user if they specifically request to commit those files
 - Draft a concise (1-2 sentences) commit message that focuses on the "why" rather than the "what"
 - Ensure it accurately reflects the changes and their purpose
3. Run the following commands sequentially:
 - Add relevant untracked files to the staging area.
 - Commit the changes with the message.
 - Run git status after the commit completes to verify success.
4. If the commit fails due to pre-commit hook, fix the issue and create a NEW commit (see amend rules above)

Important notes:

- NEVER update the git config
- NEVER run additional commands to read or explore code, besides git shell commands
- DO NOT push to the remote repository unless the user explicitly asks you to do so in the user query or in a different user rule
- IMPORTANT: Never use git commands with the -i flag (like git rebase -i or git add -i) since they require interactive input which is not supported.
- If there are no changes to commit (i.e., no untracked files and no modifications), do not create an empty commit
- In order to ensure good formatting, ALWAYS pass the commit message via a HEREDOC, a la this example:

<example>git commit -m "$(cat <<'EOF'
Commit message here.

EOF
)"</example>
</committing-changes-with-git></user_rule>

<user_rule><creating-pull-requests>
Use the gh command via the Shell tool for ALL GitHub-related tasks including working with issues, pull requests, checks, and releases. If given a Github URL use the gh command to get the information needed.

IMPORTANT: When the user asks you to create a pull request, follow these steps carefully:

1. You have the capability to call multiple tools in a single response. When multiple independent pieces of information are requested, batch your tool calls together for optimal performance. ALWAYS run the following shell commands in parallel using the Shell tool, in order to understand the current state of the branch since it diverged from the main branch:
 - Run a git status command to see all untracked files
 - Run a git diff command to see both staged and unstaged changes that will be committed
 - Check if the current branch tracks a remote branch and is up to date with the remote, so you know if you need to push to the remote
 - Run a git log command and `git diff [base-branch]...HEAD` to understand the full commit history for the current branch (from the time it diverged from the base branch)
2. Analyze all changes that will be included in the pull request, making sure to look at all relevant commits (NOT just the latest commit, but ALL commits that will be included in the pull request!!!), and draft a pull request summary
3. Run the following commands sequentially:
 - Create new branch if needed
 - Push to remote with -u flag if needed
 - Create PR using gh pr create with the format below. Use a HEREDOC to pass the body to ensure correct formatting.

<example># First, push the branch (with required_permissions: ["all"])
git push -u origin HEAD

# Then create the PR (with required_permissions: ["all"])
gh pr create --title "the pr title" --body "$(cat <<'EOF'
## Summary
<1-3 bullet points>

## Test plan
[Checklist of TODOs for testing the pull request...]

EOF
)"</example>

Important:

- NEVER update the git config
- DO NOT use the TodoWrite or Task tools
- Return the PR URL when you're done, so the user can see it
</creating-pull-requests></user_rule>

<user_rule>When implementing or fixing anything in a web application (UI, layout, styling, routing, client state, or rendered data), verify your work in the browser before declaring the task complete.

**Use this verification workflow:**
- Open the app with the available browser tools and exercise the changed feature end to end the way a real user would: click, type, submit, navigate.
- A single render screenshot of the changed screen is NOT verification. Confirm behavior, not just appearance.
- Check every page and route that shares the state, data, or components you touched. Application state must stay consistent across pages: if you changed how state is written or derived, verify the other surfaces that read it.
- Hunt for regressions. The most common failure mode is a change that works in isolation but breaks existing behavior elsewhere in the app. Navigate the surrounding flows and look for what broke.
- Verify the paths and edge states your change touches (empty states, error states, route and flag variants), not only the main path.
- When layout or styling changed, consider whether you need to verify both desktop and mobile viewports.
- If verification finds a problem, fix it and re-verify. Do not finish with unverified UI work.

If no browser tools are available, verify through the closest available substitute (tests, curl against the dev server, rendering scripts) and say what you could not verify.</user_rule>

<user_rule>State points directly in affirmative language. Avoid unnecessary contrastive negation such as “X, not Y,” especially clarifications about alternatives the user did not mention.</user_rule>

<user_rule>When Brooks refers to "find brooks a new job" (the agent, this chat, or this project), continue the search for a full-time income path—not a side hustle. Notes live locally at C:\Users\Arch Valor\Desktop\find-brooks-a-new-job (not a git remote). Read those files before advising.

Optimize for replacing a job: monthly take-home to live on, benefits lost if quitting, runway in months, keep-the-job vs quit-soon, and job vs owned business vs work-optional.

Intake still needed unless already in the folder: money/time, current work and constraints, skills/proof, work they will/won't do, assets/network, dealbreakers, plus optional-work age or "no target." Prefer a redacted one-page money snapshot (rounded totals). Do not ask for account numbers, SSNs, logins, or full statements.

Do not treat one-off low-cap gigs as the destination; they can only be bridges. Rank options by fit, time-to-reliable-pay, and whether they can become the job.</user_rule>

<user_rule>The user's name is Brooks. Their role is Something else. They prefer task workflows: researching, planning, and completing tasks across apps or the computer.</user_rule>
</user_rules>
</rules>

<available_subagent_types>
Available subagent_types and a quick description of what they do:
- generalPurpose: General-purpose agent for researching complex questions, searching for code, and executing multi-step tasks. Use when searching for a keyword or file and not confident you'll find the match quickly.
- explore: Fast agent specialized for exploring codebases. Use this when you need to quickly find files by patterns (eg. "src/components/**/*.tsx"), search code for keywords (eg. "API endpoints"), or answer questions about the codebase (eg. "how do API endpoints work?"). When calling this agent, specify the desired thoroughness level: "quick" for basic searches, "medium" for moderate exploration, or "very thorough" for comprehensive analysis across multiple locations and naming conventions.
- cursor-guide: Read Cursor product documentation to answer questions about how Cursor Desktop, IDE, CLI, Cloud Agents, Bugbot, and other features work. Use when the user asks 'In Cursor, how do I...?' or similar questions about Cursor products.
- ci-investigator: Investigate a single failing PR CI check and return a short root-cause summary. Use when the user asks to summarize, explain, diagnose, or investigate a specific failed check from a pull request.
- bugbot: Use only when the user *explicitly* asks for a Bugbot-like review of local code changes. When launching this subagent, set the Task description to exactly "Bugbot". Launch exactly one Bugbot subagent with `run_in_background: false` unless the user explicitly asks to run in background. Use this fixed prompt form: "Full Repository Path: ...\nDiff: <one of: \"branch changes\", \"uncommitted changes\", \"natural language\">\nChange Description: ...\nCustom Instructions: ..."; default to `Diff: branch changes`; include `Change Description` only when `Diff` is `natural language`, formatting it as one block per changed file (a `<path> (added|modified|deleted|renamed)` header followed by bullets of what changed, mentioning line numbers or ranges inline where helpful), and only use `natural language` as a last resort after a regular diff-based review failed because the diff could not be computed; include `Custom Instructions` only when the user gave specific review instructions. This subagent is single-shot and does not support `resume`; always launch a fresh subagent instead.
- security-review: Use only when the user *explicitly* asks for a security review of local code changes. When launching this subagent, set the Task description to exactly "Security Review". Launch exactly one security-review subagent with `run_in_background: false` unless the user explicitly asks to run in background. Use this fixed prompt form: "Full Repository Path: ...\nDiff: <one of: \"branch changes\", \"uncommitted changes\">\nCustom Instructions: ..."; default to `Diff: branch changes`; include `Custom Instructions` only when the user gave specific review instructions. This subagent is single-shot and does not support `resume`; always launch a fresh subagent instead.
- best-of-n-runner: Run a task in an isolated git worktree. Each best-of-n-runner gets its own branch and working directory. Use for best-of-N parallel attempts or isolated experiments.
</available_subagent_types>

<available_subagent_models>
If the user explicitly asks for the model of a subagent/task, you may ONLY use model slugs from this list:
- claude-fable-5-2-high
- claude-opus-5-5-medium
- claude-sonnet-5-5-high
- composer-2.5-fast
- cursor-grok-4.6-high
- gemini-4-carbon-medium
- gemini-4-hydrogen-high
- gpt-5.6-sol-medium
- grok-4.7-high-fast
- muse-wonder-1.0-high

If the user isn't asking for a specific version, prefer the latest version of the model family. As an example, if the user just says "gpt" or "claude", use the latest available version of GPT or Claude.

IMPORTANT: If the user requests a model that is NOT in the list above, do NOT substitute a different model or guess. Instead, skip launching the subagent with that model and tell the user which model was unavailable and which models are available.

When speaking to the USER about which model you selected for a subagent, do NOT use the kebab-case model names unless the user requested the model using that format. Ue the same naming scheme the user used to discuss the model when they requested it.
</available_subagent_models>

<agent_skills>
When users ask you to perform tasks, check if any of the available skills below can help complete the task more effectively. Skills provide specialized capabilities and domain knowledge. To use a skill, read the skill file at the provided absolute path using the Read tool, then follow the instructions within. When a skill is relevant, read and follow it IMMEDIATELY as your first action. NEVER just announce or mention a skill without actually reading and following it. Only use skills listed below.


<available_skills description="Skills the agent can use. Use the Read tool with the provided absolute path to fetch full contents. A path that starts with an alias ($0, $1, ...) continues from the directory listed for that alias.">
$0 = C:\Users\Arch Valor\.cursor\skills-cursor
$1 = c:\Users\Arch Valor\Desktop\find-brooks-a-new-job\.cursor\skills

<agent_skill fullPath="$0\agent-sdk-create-agent\SKILL.md">Scaffold a new Agent SDK agent: short AskQuestion interview, then verify a turn and hand off to hillclimb. Use to build or create a new bot or agent with the agent-sdk, the Agent SDK, `@grok/agent-sdk`, or BDK. Ask only what the invoking message left open.</agent_skill>

<agent_skill fullPath="$0\automate\SKILL.md">Use this skill to create Cursor Automations.</agent_skill>

<agent_skill fullPath="$0\autopilot\SKILL.md">Keep a PR merge-ready by triaging comments, resolving clear conflicts, and fixing CI in a loop.</agent_skill>

<agent_skill fullPath="$0\canvas\SKILL.md">A Cursor Canvas is a live React app that the user can open beside the chat. You MUST use a canvas when the agent produces a standalone analytical artifact — quantitative analyses, billing investigations, security audits, architecture reviews, data-heavy content, timelines, charts, tables, interactive explorations, repeatable tools, or any response that benefits from visual layout. Especially prefer a canvas when presenting results from MCP tools (Datadog, Databricks, Linear, Sentry, Slack, etc.) where the data is the deliverable — render it in a rich canvas rather than dumping it into a markdown table or code block. If you catch yourself about to write a markdown table, stop and use a canvas instead. You MUST also read this skill whenever you create, edit, or debug any .canvas.tsx file.</agent_skill>

<agent_skill fullPath="$0\create-hook\SKILL.md">Create Cursor hooks. Use when you want to create a hook, write hooks.json, add hook scripts, or automate behavior around agent events.</agent_skill>

<agent_skill fullPath="$0\create-rule\SKILL.md">Create Cursor rules for persistent AI guidance. Use when you want to create a rule, add coding standards, set up project conventions, configure file-specific patterns, create RULE.md files, or asks about .cursor/rules/ or AGENTS.md.</agent_skill>

<agent_skill fullPath="$0\create-skill\SKILL.md">Create Cursor Agent Skills. Use when authoring a new skill or asking about SKILL.md structure.</agent_skill>

<agent_skill fullPath="$0\loop\SKILL.md">Run a prompt or skill in this session on a recurring or variable interval (e.g. /loop 5m /foo).</agent_skill>

<agent_skill fullPath="$0\new-repo\SKILL.md">Create a Cursor-hosted repo for the current project and push it. Use when a project has no git remote yet and the user asks to create a repo on Cursor, push the project to Cursor, or set up a Cursor-hosted remote; installs and signs in the origin CLI when needed.</agent_skill>

<agent_skill fullPath="$0\origin\SKILL.md">Install, sign in, update, or repair the origin CLI for repos hosted on Cursor (origin.cursor.com). Use when the CLI is missing or outdated, git push/pull fails to authenticate against origin.cursor.com, or the user asks to set up, clone, or configure Cursor-hosted repos.</agent_skill>

<agent_skill fullPath="$0\review-bugbot\SKILL.md">Review code changes with Bugbot subagent.</agent_skill>

<agent_skill fullPath="$0\review-security\SKILL.md">Review code changes with Security Review subagent.</agent_skill>

<agent_skill fullPath="$0\sdk\SKILL.md">Guide users building apps, scripts, CI pipelines, or automations on top of the Cursor SDK - TypeScript (`@cursor/sdk`) or Python (`cursor-sdk` / `cursor_sdk`). Use when the user mentions integrating, installing, or writing code against the Cursor SDK; says `Agent.create`, `Agent.prompt`, `Agent.resume`, `agent.send`, `agent.summarize`, `run.stream`, `run.messages`, `SDKSummaryMessage`, `CursorAgentError`, `@cursor/sdk`, `cursor-sdk`, or `cursor_sdk`; asks to run Cursor agents programmatically from a script, CI/CD pipeline, GitHub Action, backend service, or other code outside the Cursor IDE; wants to pick between local and cloud runtime, configure MCP servers for an SDK agent, handle streaming, cancellation, or errors, or keep a long conversation within the context window; or is wiring Cursor into an automation, bot, or REST `/v1/agents` migration. Use eagerly rather than answering from memory; the SDK surface evolves and this skill is the source of truth for the external packages.</agent_skill>

<agent_skill fullPath="$0\share\SKILL.md">Save, back up, or share the current project on Cursor — creates a repo (a saved, versioned copy that isn't public) even for users who have never used git, handling all setup automatically. Use when the user asks to save, back up, publish, or share their project on Cursor, or how to not lose it.</agent_skill>

<agent_skill fullPath="$0\split-to-prs\SKILL.md">Split current work into small reviewable PRs. Use when the user asks to split a chat, set of changes, branch, or PR.</agent_skill>

<agent_skill fullPath="$0\statusline\SKILL.md">Configure a custom status line in the CLI. Use when the user mentions status line, statusline, statusLine, CLI status bar, prompt footer customization, or wants to add session context above the prompt.</agent_skill>

<agent_skill fullPath="$0\update-cursor-settings\SKILL.md">Modify Cursor/VSCode user settings in settings.json. Use when you want to change editor settings, preferences, configuration, themes, font size, tab size, format on save, auto save, keybindings, or any settings.json values.</agent_skill>

<agent_skill fullPath="$0\visualize\SKILL.md">Use /visualize for creating compact charts, diagrams, or other visuals inline as part of the conversation itself. It chooses among Markdown tables, Mermaid, inline HTML, and other supported in-transcript forms. Use Canvas for durable artifacts outside the transcript that users may revisit, refine, or share. You MUST read this skill whenever you create, edit, update, or show the user an in-conversation visualization, including one another agent made.</agent_skill>

<agent_skill fullPath="$1\toyota-crown\SKILL.md">Searches the live web for a Toyota Crown sedan or Toyota Crown Signia that can be shipped to Wallace, North Carolina, and posts new or price-changed matches to Slack #carsearch. Use when Brooks asks for a Crown search, a Crown Signia search, a car refresh, or the daily car search.</agent_skill>

<agent_skill fullPath="$1\camry-hybrid-xse\SKILL.md">Retired. The daily car search is a Toyota Crown sedan or Crown Signia, not a Camry. Use the toyota-crown skill when Brooks asks for a Camry, a Crown, or the daily car search.</agent_skill>
</available_skills>
</agent_skills>

<dynamic_tools>
You have access to tools through dynamic namespaces, e.g. MCP servers, using `GetDynamicTools` and `CallDynamicTool`.

## Dynamic Tool Discovery and Invocation

Use `GetDynamicTools` to discover tool schemas, then `CallDynamicTool` to invoke one tool. Aim to minimize round-trips: ideally one discovery call followed by one invocation.

If the user mentions a product or service represented by an available namespace, and the request likely depends on it, proactively inspect that namespace before answering. If you are unsure which namespace matches, search with a relevant pattern.

`GetDynamicTools` supports these modes:

1. `{"namespace":"<id>"}`: returns schemas and full descriptions for every tool in that namespace.
2. `{"namespace":"<id>","toolName":"<name>"}`: returns one tool schema with its full description.
3. `{"pattern":"<regex>"}`: searches namespace names, tool names and tool descriptions. Matching ignores case.
4. `{"namespace":"<id>","pattern":"<regex>"}`: searches tool names and descriptions within one namespace. Matching ignores case.
5. No arguments: returns the full catalog.

Pattern-search and catalog results shorten long descriptions, with "... [truncated]" at each cut; namespace and single-tool lookups always return the complete description.

Always inspect a tool's schema before invoking it with `CallDynamicTool`.

If the available dynamic tools do not fully support what the user asked you to do, complete the work you can with the current tool set. In your work summary, include what you were unable to do and why. Do not use browser automation to work around missing tools unless the user explicitly asks you to use the browser.


Available dynamic tool namespaces:

<dynamic_tool_namespaces>
<namespace name="cursor-app-control" tools="move_agent_to_root, move_agent_to_cloned_root, create_repo, rename_chat, cursor_dialog, open_resource, open_automation, install_plugin" namespaceUseInstructions="Controls the Cursor application itself (workspace root, repositories, opening resources, automations, and local task drafts, user rules, chat title). See each tool description for usage." source="mcp" />
<namespace name="cursor-origin" tools="get_repository, list_repositories, list_namespaces, list_group_members, create_repository, get_file_contents, get_git_tree, grep_contents, list_branches, list_commits, commit_read, compare_commits, sync_mirror, list_pull_requests, pull_request_read, get_pull_request_requirements, get_pull_request_attachment, upload_pull_request_attachment, create_pull_request, update_pull_request, update_pull_request_base, merge_pull_request, create_pull_request_review, update_pull_request_review, dismiss_pull_request_review, create_pull_request_comment, create_pull_request_inline_comment, reply_pull_request_review_thread, update_pull_request_review_thread, update_pull_request_comment, update_pull_request_labels, create_label, request_pull_request_reviewers, remove_pull_request_reviewers, checks_read, rerun_checks" namespaceUseInstructions="Cursor Origin (origin.cursor.com) is a git host. These tools only see repositories hosted on Origin, addressed by their Origin namespace (owner) and repository name. A repository that only mirrors to Origin still counts as Origin-hosted. Repositories on GitHub or any other host are not visible here, so do not pass a GitHub owner or repository name; call list_namespaces to find the owners the caller can use." source="mcp" />
<namespace name="cursor-ide-browser" tools="browser_navigate, browser_snapshot, browser_click, browser_mouse_click_xy, browser_type, browser_fill, browser_select_option, browser_press_key, browser_scroll, browser_drag, browser_get_bounding_box, browser_highlight, browser_tabs, browser_cdp, browser_take_screenshot, browser_lock" namespaceUseInstructions="The cursor-ide-browser MCP server provides a Cursor-owned browser tab plus a raw Chrome DevTools Protocol command tool. CORE WORKFLOW: 1. Start by understanding the user's goal and what success looks like on the page. 2. Use browser_tabs with action &quot;list&quot; to inspect open tabs and URLs before acting. 3. Use browser_navigate to create or navigate the target tab. Omit the position parameter for background automation so focus is preserved. 4. Use browser_lock before longer automation on an existing tab, then browser_lock with action &quot;unlock&quot; when finished. 5. Use browser_snapshot for accessibility context and browser_take_screenshot for visual verification. 6. Use browser_click, browser_type, browser_fill, browser_select_option, browser_press_key, browser_scroll, and browser_drag for page interactions. 7. Use browser_highlight and browser_get_bounding_box for visual grounding and coordinate diagnostics. 8. Use browser_cdp for page inspection, profiling, runtime evaluation, DOM/CSS queries, and performance data. AVOID RABBIT HOLES: 1. Do not repeat the same failing action more than once without new evidence such as a fresh snapshot, a different ref, a changed page state, or a clear new hypothesis. 2. IMPORTANT: If four attempts fail or progress stalls, stop acting and report what you observed, what blocked progress, and the most likely next step. 3. Prefer gathering evidence over brute force. If the page is confusing, use browser_snapshot, browser_take_screenshot, or CDP inspection before trying more actions. 4. If you encounter a blocker such as login, passkey/manual user interaction, permissions, captchas, destructive confirmations, missing data, or an unexpected state, stop and report it instead of improvising repeated actions. 5. Do not get stuck in wait-action-wait loops. Every retry should be justified by something newly observed. CRITICAL - Lock/unlock workflow: 1. browser_lock requires an existing browser tab - you CANNOT call browser_lock with action: &quot;lock&quot; before browser_navigate 2. Correct order: browser_navigate -&gt; browser_lock({ action: &quot;lock&quot; }) -&gt; (interactions) -&gt; browser_lock({ action: &quot;unlock&quot; }) 3. If a browser tab already exists (check with browser_tabs list), call browser_lock with action: &quot;lock&quot; FIRST before any interactions 4. Only call browser_lock with action: &quot;unlock&quot; when completely done with ALL browser operations for this turn IMPORTANT - Waiting strategy: When waiting for page changes, prefer short CDP polling loops with Runtime.evaluate, DOM queries, Page lifecycle signals, or browser_snapshot checks rather than a single long wait. CDP USAGE: - Use browser_cdp with a DevTools Protocol method and params object, for example Runtime.evaluate, DOM.getDocument, CSS.getComputedStyleForNode, Profiler.start/stop, Performance.getMetrics, Log.enable, and Network.enable. - Do not use browser_cdp with CDP Input.* methods. They are denied because they are focus-sensitive in Electron webviews and can route input to Cursor UI instead of the browser page. - Use browser_click, browser_type, browser_fill, browser_select_option, browser_press_key, browser_scroll, and browser_drag for clicks, typing, filling inputs, selecting options, keyboard actions, scrolling, and drag-and-drop. - Use Runtime.evaluate for advanced DOM-scoped interactions that the dedicated browser tools do not cover. - For profiling, call Profiler.enable, Profiler.start, reproduce the behavior, then Profiler.stop. The profile is saved to a file and returned as a log_file; read that file only when you need to inspect details. - For JavaScript evaluation, prefer Runtime.evaluate with returnByValue when possible. - Device emulation you set with Emulation.setDeviceMetricsOverride, Emulation.setTouchEmulationEnabled, or Emulation.setUserAgentOverride (for example for a phone-sized screenshot) lasts only for the current turn: it is cleared when your turn ends, and the user can reset it from the browser tab at any time. Send Emulation.clearDeviceMetricsOverride yourself once you are done with it within a turn. - Some browser-wide or sensitive CDP methods are denied, especially cookie, storage, permission, download, target-management, filesystem-backed file-input commands, system-level commands, and CDP navigation/history navigation commands. - Large CDP responses are saved to files instead of being inlined. Prefer using the returned file path over immediately stuffing large payloads into context; read focused sections only when needed. VISION: - browser_take_screenshot attaches an image result that the model can inspect. CDP Page.captureScreenshot returns data inside JSON and should not replace browser_take_screenshot when visual verification is needed. NOTES: - browser_snapshot returns snapshot YAML and is the main source of truth for page structure. - Refs are opaque handles tied to the latest browser_snapshot for that tab. - Iframe content is not accessible - only elements outside iframes can be interacted with. - When you stop to report a blocker, include the current page, the target you were trying to reach, the blocker you observed, and the best next action. If the blocker requires manual user interaction, ask the user to take over at that point rather than assuming it in advance." source="mcp" />
<namespace name="cursor-subscriptions" tools="subscribe_github_pr, subscribe_github_ci, subscribe_slack_thread, subscribe_slack_channel, subscribe_slack_new_channels, subscribe_linear_issue, subscribe_linear_comment, subscribe_origin_pr, subscribe_origin_ci, list_subscriptions, unsubscribe" namespaceUseInstructions="Manages event subscriptions for the calling local agent conversation." source="mcp" />
<namespace name="cursor-computer-use" tools="computer_screenshot, computer_zoom, computer_click, computer_move, computer_drag, computer_type, computer_key, computer_scroll, computer_wait" namespaceUseInstructions="Screenshots use a fixed 1456×840 canvas. Coordinates are pixels in the most recent computer_screenshot image, with (0, 0) at the top-left; x grows rightward and y grows downward. Valid coordinates are x=0..1455 and y=0..839. When something is too small to read or to aim at, call computer_zoom on that region; with the zoom_id it returns, an action's x and y are pixels of that zoom image, whose size the zoom result quotes (an edge can reach 1280 pixels, so a zoom y may exceed the canvas height). A refused call returns isError=true with structuredContent {code, message, escalation: {recommended, reason}}; act on escalation.recommended and read the reason for the next step. Escalations, with the codes that carry them by default — retry (call the same tool again, correcting any argument the message names; nothing was actuated): capture_failed, invalid_arguments, input_failed, timeout; ask_user (stop and tell the user what the message says; only the person at the machine can clear it): secure_desktop, input_desktop_unavailable, target_elevated, unsupported_request, sidecar_unavailable, session_busy, permission_required; use_different_tool (run the tool the reason names first (usually computer_screenshot), then repeat the action): screenshot_required, unknown_tool, outcome_unknown, session_required; stop (end computer use for this turn; call no more input or control tools): user_aborted. These tools control the local Windows desktop: they read the real screen and send real mouse and keyboard input. No permission has to be checked or granted first; begin with computer_screenshot. - Do not call Computer Use tools in parallel; they act on one machine and run one at a time. - Look before you click: screenshot before your first coordinate action, rely on the fresh screenshot every input action returns, and take another before retrying anything unexpected. - Windows cannot confirm an injected event was delivered: a changed screen is evidence something happened, not proof it was this action, and no visible change is not failure. - Anything under about 15 canvas pixels (a close X, a menu item, a checkbox, a taskbar icon) needs computer_zoom first; aim with its zoom_id, and never retry a missed click by nudging the coordinates. - App launches, page loads and dialogs outlast the screenshot an action returns. If little changed after a click or key meant to launch, navigate or open a dialog (a taskbar icon, a Start tile, Return in an address bar, a context-menu item such as Save As or Print), call computer_wait with 1000–3000 ms and read that screenshot before repeating the action or trying another route. - &quot;win&quot; is the Windows key: &quot;win&quot; opens Start, &quot;win+r&quot; opens Run, and ctrl+esc opens Start too; cmd, super and meta also mean the Windows key here, so &quot;cmd+l&quot; is Win+L and locks the workstation. - To read down a page, use one computer_scroll of 10–15 ticks (one wheel notch each) rather than several small scrolls. - Save As dialogs open with the file name selected: type the new name, then press alt+s. - Switch apps with the app's taskbar button (bottom of the canvas) or alt+tab; a script cannot bring a window to the front. - Escape closes most consent and notification overlays; if one survives two attempts, read or scroll the page behind it instead. - PowerPoint: review many slides with View → Slide Sorter rather than PageDown per slide; select an object and press Delete to remove it; to edit notes, click the notes pane, ctrl+a, then type." source="mcp" />
<namespace name="user-slack" tools="slack_send_message, slack_schedule_message, slack_add_reaction, slack_create_conversation, slack_create_list, slack_update_list, slack_add_list_record, slack_update_list_record, slack_create_canvas, slack_update_canvas, slack_search_public, slack_search_public_and_private, slack_search_channels, slack_search_users, slack_read_channel, slack_read_thread, slack_read_canvas, slack_read_user_profile, slack_list_channel_members, slack_read_file, slack_read_list, slack_list_user_channels, slack_send_message_draft, slack_search_emojis, slack_get_reactions, slack_get_file_upload_url, slack_complete_file_upload" source="mcp" />
<namespace name="cursor" tools="AwaitShell, ConnectScm, CreateGoal, Delete, EditNotebook, FetchMcpResource, GenerateImage, GenerateVideo, ReadLints, SearchConversations, SetActiveBranch, SwitchMode, Task, TodoWrite, UpdateGoal, WebFetch, WebSearch, XSearch" namespaceUseInstructions="Native Cursor tools for this session. These are highly recommended and useful tools that you should use when the right situation arises. Don't be afraid to look at one if it seems relevant, even if you don't end up using it. You MUST read the tool schemas before calling them.

Here are some crucial instructions:
- AwaitShell: Use to sleep and check shell progress. Never sleep using shell.
- ConnectScm: When user is blocked on connecting to GitHub.
- SwitchMode: Switch between modes: Agent and Plan. Proactively consider switching modes for relevant requests.
- Task: Spawn local and cloud subagents natively.
- TodoWrite: Use this tool to manage complex multi-step tasks.
- XSearch: Search X (Twitter) posts and accounts for real-time discussion and news." source="cursor" />
</dynamic_tool_namespaces>


If an MCP-backed namespace requires authentication, call `mcp_auth` through `CallDynamicTool` for that namespace, then inspect it again and retry if appropriate. Do not authenticate namespaces preemptively or repeatedly.
</dynamic_tools>

### Turn 2 (Human)
<timestamp>Monday, Nov 16, 2026, 12:33 PM (UTC-5)</timestamp>
<user_query>
Let's do a test now
</user_query>

### Turn 3 (Human)
<conversation_summary>
This session is being continued from a previous conversation that ran out of context. The summary below covers the earlier portion of the conversation.

<summary>
1. Primary Request and Intent: Brooks (find-brooks-a-new-job agent; this thread is a car hunt, not the income path) wants a daily web search that posts to Slack the same way as the cabin/property scans: one message, each new or price-changed car on its own clickable line, and one exact all-clear line when nothing new qualifies.

Original hunt was a Toyota Camry Hybrid XSE. He later replaced the car. Latest locked hunt (16 Nov 2026 afternoon, confirmed via his answers):

- Vehicle: Toyota Crown sedan AND Toyota Crown Signia. Any trim (sedan XLE, Limited, Platinum; Signia XLE and Limited). Every US Crown is a hybrid. A Camry fails.
- Pre-owned: any model year, under 20,000 miles. 20,000 miles or more fails. No price cap.
- New: model year 2025, 2026, or 2027 only. A new 2024 leftover fails. No mileage cap on a new car. No price cap.
- Title: clean only. Salvage, rebuilt, flood, lemon fail. A clean-title car with a reported accident stays in and the accident goes on the Slack line.
- Exterior in: white, beige, cream, silver, light gray, medium gray, light blue, medium blue. Silver counts as gray. Out: black, red, dark gray (Heavy Metal, Underground, and similar), dark blue, green, other dark colors.
- Interior in: beige, tan, ivory, light gray, medium gray. Seat color decides; a black dash with light seats passes. Out: red, black, dark brown.
- Both colors must be stated on the listing or the car stays off the board.
- Dealers: any US listing except Alaska and Hawaii that a dealer or carrier can deliver to 110 Maple Creek, Wallace, NC 28466, or to a dealer who delivers there. The ad does not have to say “we ship.”
- Private party (Craigslist, Facebook Marketplace) only within 30 miles of Wallace, NC OR 30 miles of Wilmington, NC.
- Slack: SaylorFamily workspace (saylorfamily-group.slack.com, team T0CJ01ALV8D), public #carsearch (C0CJ56E2WCA). Daily at 9:00 AM Eastern including weekends. One message. All-clear line exactly: `no new Toyota Crown matches`.
- Sources every run: Toyota.com, Cars.com, Autotrader, CarGurus, Edmunds, Carvana, CarMax, TrueCar, dealer sites, and local private-party ads inside the radius.
- Slack line shape: year, Crown or Crown Signia, trim, new or used, miles if used, price, exterior, interior, city, shipping note, clickable listing URL. Example: `2025 Crown Signia Limited · new · Ice Cap / Macadamia · $45,200 · Charlotte, NC · ships to Wallace · https://...`

He asked, in order: create the skill and automation; how to point Slack at SaylorFamily; reconnect steps and pictures; whether an invite code works (it does not; do not ask him to paste invite codes or tokens); how to clear MCP tokens; he chose #carsearch; approved the draft (“yes”) and the editor (“yes”); “Created the automation but it still needs information from you”; Option 1 for Slack (add Cursor to #carsearch only if house alerts can stay on the old workspace — that path is impossible because automations keep one Slack workspace login); “how to install cursor on saylorfamily?”; “added to channel”; “Add the trigger and instructions to the automation now”; then “We need to update the search parameters.... No toyota camry, but a toyota crown. If it is pre-owned, less than 20000 miles. Any questions?”; he answered the form (both bodies, any trim, any pre-owned year under 20k, new 2025–2027); then “Let's do a test now.”

Constraints: read/update conversation.md and intake.md when he shares facts (intake was not changed; this is not the income snapshot). Do not create a git repo unless he asks. Folder is not a git remote. Cloud automations cannot read local files, so the automation prompt must be self-contained. Prefer redacted round numbers. Never request account numbers, SSNs, logins, or full financial documents. Do not switch the hunt back to Camry. Do not retarget land/cabin automations in this thread unless he asks. Jimmie Saylor’s Slack DM about switching to a Crown was visible on screen earlier; Brooks later confirmed the switch in this chat. Do not type in Jimmie’s DM. Do not edit other automations (Birthday cabin scan, Land listing Slack alert v2/v3, Untitled). Another chat moved land posts to #propertysearch (C0CJ447LJG6); birthday cabin posts to #cabinsearch (C0CJ803QVLH). Those are other conversations.

Today in the session is Monday Nov 16, 2026. Next scheduled run shown in the editor: Tue Nov 17, 2026, 9:00 AM EST.

2. Key Technical Concepts:
- Cursor Automations: cron daily 9:00 AM (`0 9 * * *` / UI “Every day at 09:00 EST”), Slack action, prompt text, memoryEnabled / Memories tool so already-posted cars are remembered. Finish path was cursor-app-control open_automation with prefillWorkflowData. A “yes” to a draft is approval, not readiness confirmation. After open, the user must save. Long prompts sometimes failed to load into the form. Do not edit existing automations via backend list/get/update tools; the automate skill is creation-only. Filling the open editor UI was done because he asked to finish the form. Repository must stay “No Repository” (do not Connect GitHub). Model shown: Grok 4.7 High Fast.
- Two Slack connections: (1) Slack MCP in this chat (user-slack), switched from “Chit Chat Paddy Whack” (#general C0CC53PJS, #random C0CC90ZHQ, private #b2houselistings C0C5LFAHX9T; user Brooks U01DB4S6MGF, bsaylo@gmail.com) to SaylorFamily. (2) Cursor Automations “Send to Slack” / Cloud Agent @Cursor app. Cursor staff/docs: one Slack workspace per automation login; connecting another replaces the first. MCP and the automation poster are separate.
- SaylorFamily public channels when listed: #all-saylorfamily C0CHPU7PR1V, #social C0CHZ35QDMZ, #carsearch C0CJ56E2WCA, #new-channel C0CJ92SSDCL. #propertysearch C0CJ447LJG6 is the land hunt from another chat. #carsearch members: Brooks @bsaylo U0CHPU7KQ87, Cursor @cursor U0CJ45MGQNS, brooksthomp U0CJZNJ2XKJ, Jimmie Saylor @jlsaylo U0CJZNKCQD6.
- Slack MCP config: C:\Users\Arch Valor\.cursor\mcp.json, url https://mcp.slack.com/mcp, CLIENT_ID 3660753192626.8903469228982. Connect is hidden while already connected. Agents window: Customize → MCPs → Logout/Disconnect (a toggle does not sign out). IDE: Cursor Settings → Tools & MCP → Disconnect, or command palette “Cursor: Clear All MCP Tokens” (that command is not in the Agents window palette). OAuth Allow workspace switcher is top-right of the browser consent page. Cloud Agent Slack docs: https://cursor.com/dashboard/integrations and https://cursor.com/docs/integrations/slack. Unlink via Dashboard → Cloud Agents → Unlink Slack, or in Slack `@Cursor settings` → Unlink Slack Account.
- Computer-use clicks on Save and the Inactive toggle were unreliable earlier. Zoom the control and click its center. Wait until “Saving…” returns to “Save” before doing anything else. If “Unsaved Changes” or “Save and Enable” appears, choose Save (or Save and Enable only when Slack is attached and he wants it on). Do not claim the automation is enabled unless the switch reads Active. Enter in computer_type submits, so instruction text must be one paragraph with no newlines.
- Channel picker previously listed the old workspace (b2houselistings, dicebois, gameon, general, pong-channel). Searching “carsearch” offered a wrong “Add channel ID CARSEARCH.” Pasting C0CJ56E2WCA said “No results” until @cursor was in the channel. After the install, the form showed “Send to Slack to #carsearch.”
- US Toyota Crown sedan starts 2023 (XLE, Limited, Platinum; all hybrid; Platinum is Hybrid Max). Crown Signia is the 2025+ crossover (XLE, Limited). Brooks chose both, any trim, any pre-owned year under 20k, new 2025–2027.
- Active automations last seen before the Crown rename: Birthday cabin scan Active Slack, Land listing Slack alert v2 Active Slack. Land v3 and older land alerts Inactive. Switching the automation Slack login to SaylorFamily can break those old-workspace posts; do not retarget them here. The Crown automation itself is now Active with Slack #carsearch.

3. Files and Code Sections:
- Created then rewritten C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\.cursor\skills\camry-hybrid-xse\SKILL.md. It is now a short redirect: name camry-hybrid-xse; description says the daily car search is a Toyota Crown sedan or Crown Signia, not a Camry, and to use the toyota-crown skill for Camry, Crown, or the daily car search. Body: Camry hunt closed 16 Nov 2026; follow the Crown skill; do not search for a Camry or post Camry results.
- Created C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\.cursor\skills\toyota-crown\SKILL.md. Description: searches the live web for a Toyota Crown sedan or Crown Signia shippable to Wallace, NC, and posts new or price-changed matches to Slack #carsearch. Use for a Crown search, Crown Signia search, car refresh, or the daily car search. Body locks the filters in section 1, sources, Slack line example, all-clear `no new Toyota Crown matches`, and says update toyota-crown-watch.md and conversation.md after each scan. Search the live web the same day; never recommend from memory.
- Created C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\toyota-crown-watch.md. Last live check: not run yet. Empty “Already reported” table (columns Year, Body, Trim, New/used, Price, Miles, Colors, Where, URL). Dropped: none. Same locked filters. All-clear line: no new Toyota Crown matches.
- Rewritten C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\camry-hybrid-xse-watch.md to a pointer: Camry hunt closed 16 Nov 2026; watch is toyota-crown-watch.md; skill is the toyota-crown skill; last live check not run; no Camry was ever posted.
- Updated C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md. Latest Crown bullets (after the long 16 Nov Camry bullet): afternoon change from Camry to Crown, locked sedan and Signia, any trim, pre-owned any year under 20,000 miles, new 2025–2027, colors/title/shipping/radius/no price cap/#carsearch stay. Then a replacement sentence: the daily automation was renamed Toyota Crown daily search, kept Active, still daily at 9:00 AM Eastern, still posts to #carsearch, and the instructions were replaced with the Crown filters. Skill path and watch path are in that bullet. intake.md was not changed.
- Read earlier: automate skill, create-skill skill, birthday-cabin-watch.md, conversation.md, mcp.json, open_automation schema. Prefill that first opened the Camry editor did not persist fields (name only). UI text was typed by hand.
- Automation editor state after the Crown save (confirmed on screen, Save returned from “Saving…” to “Save”): name “Toyota Crown daily search”; switch Active (green); No Repository; By Brooks Saylor; trigger “Every day at 09:00 EST Next run Tue, Nov 17, 9:00 AM EST”; model Grok 4.7 High Fast; Tools: Memories plus “Send to Slack to #carsearch”; instructions are the Crown paragraph ending in “no new Toyota Crown matches.” Breadcrumb also showed Toyota Crown daily search. The Agents sidebar chat is still titled “Toyota Camry search automation”; that chat title was not renamed.
- Full instruction paragraph now in the editor (one paragraph, no newlines):

Every run, search the live web for a Toyota Crown sedan or a Toyota Crown Signia and post exactly one Slack message to #carsearch. Remember cars already posted. Never skip the post. A Camry fails. Filters: The car is a Toyota Crown sedan or a Toyota Crown Signia. Any trim. Every US Crown is a hybrid. Pre-owned: any model year, under 20,000 miles. A car with 20,000 miles or more fails. No price cap. New: model year 2025, 2026, or 2027. A new 2024 leftover fails. No mileage cap on a new car. Title: clean only. Salvage, rebuilt, flood, and lemon titles fail. A clean-title car with a reported accident stays in. Put the accident on the line. Exterior in: white, beige, cream, silver, light gray, medium gray, light blue, medium blue. Exterior out: black, red, dark gray (Heavy Metal, Underground, and similar), dark blue, green, and other dark colors. Interior in: beige, tan, ivory, light gray, medium gray. The seat color decides. A black dash with light seats passes. Interior out: red, black, and dark brown. If the listing does not state both exterior and interior, leave it off. Dealers: any US listing except Alaska and Hawaii. It qualifies when a dealer or carrier can deliver to 110 Maple Creek, Wallace, NC 28466, or to a dealer who will deliver there. The ad does not have to say we ship. Private party: only within 30 miles of Wallace, NC, or within 30 miles of Wilmington, NC. Include Craigslist and Facebook Marketplace for that area only. Search every run: Toyota.com, Cars.com, Autotrader, CarGurus, Edmunds, Carvana, CarMax, TrueCar, dealer sites, and local private-party ads inside the radius. Post only a new car, or a car whose price changed. One message. Each car is its own line with a clickable listing URL, year, Crown or Crown Signia, trim, new or used, miles if used, price, exterior, interior, city, and a shipping note. If nothing new qualifies, post exactly: no new Toyota Crown matches.

- Generated earlier (not a real screenshot): C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\assets\slack-switch-saylorfamily.jpg.
- slack_read_channel schema was fetched (channel_id required, limit, cursor, latest, oldest, response_format) but the channel was not read yet.

4. Errors and Fixes:
- Slack search for SaylorFamily while MCP was on Chit Chat Paddy Whack returned no channels. User reconnected MCP to SaylorFamily. Profile then showed Organization/name SaylorFamily, username bsaylo.
- Connect/Reconnect missing and “Cursor: Clear All MCP Tokens” missing in the Agents palette: Connect is hidden while Slack is connected; that command is an IDE command, not in the Agents window. Path: Customize → MCPs → Logout/Disconnect, or IDE Settings → Tools & MCP → Disconnect. Invite code cannot add the agent.
- Computer clicks on the settings gear and later Automations were blocked then approved via requestSmartModeApproval. One click opened the list.
- Prefill opened a blank Camry editor (Inactive, Add Trigger, empty instructions, name kept). Fields were typed in the UI.
- First click on the automations list opened Land listing Slack alert v3 by mistake. Left immediately via the Automations breadcrumb without editing it. Later zoomed the Camry row and opened the correct editor.
- Search box on the automations list was hard to focus; scrolling to the row and zooming the name worked.
- Save clicks missed the button repeatedly (cursor left of or below Save). Zoom and click the center. One successful Save opened “Save and Enable” with warning “Send to Slack tool is missing.” Clicked the dialog’s Save (not Save and Enable) so trigger and instructions persisted while Inactive. Saving spinner then returned to Save.
- User stopped computer control (user_aborted / overlay Stop) while about to save the Slack channel a second time. At that moment trigger and instructions were already saved; Slack row then showed #carsearch but a second save had not completed. Later, when reopened for the Crown edit, the automation was Active with Slack attached (the user or a later save had enabled it).
- “Return to Cursor” on the localhost:8787 OAuth callback missed twice; an “Open Cursor?” browser dialog then succeeded via the Open Cursor button.
- Channel picker did not list #carsearch until @cursor (U0CJ45MGQNS) was a member. User said “added to channel.” API confirmed membership.
- Do not claim a click worked unless the screen changes. Do not click Stop All Runs. A test click landed on Stop All Runs and opened “Cancel all runs”; Go back was clicked so the test kept running.

5. Problem Solving:
- Workspace identification: chat MCP is SaylorFamily. Automation poster was the old workspace until Cursor was installed on SaylorFamily and the channel was selected. Do not conflate them. House automations were still Active with Slack when last checked before the Crown work; do not assume they broke and do not edit them here.
- Cloud automation cannot read the local skill. The prompt in the editor is the source of truth for the daily run. Local skill and watch files are for in-chat scans.
- Camry skill was retired in place so “daily car search” does not still hunt Camrys. New skill is toyota-crown.
- First live Crown scan has not been completed by this chat. Watch file Last live check is still “not run yet.” The cloud Test run is the in-progress first execution.
- Jimmie’s Crown suggestion was not acted on until Brooks said so in this chat. He then answered: both bodies, any trim, any pre-owned year under 20,000 miles, new 2025–2027. Colors, title, shipping, radius, no price cap, and #carsearch were kept and stated as staying.
- The automation is Active, so tomorrow’s 9:00 AM run will use the Crown instructions if the save stuck. The on-screen save completed (Saving… returned to Save) with the Crown name, Crown instructions, 09:00 trigger, Active switch, and Slack #carsearch all visible.

6. All User Messages:
- “Need to create a new skill and automation for locating a Toyota Camry Hybrid XSE using all available websites on the internet. You need to search daily and post the results in Slack similar to the property search. I have a new slack workspace to use. Tell me how to tell you how to find the new workspace. The must haves for this search is the car must be able to at least be shipped near Wallace North Carolina. Here's the other must haves: 1. Used vehicle parameters, not older than 2024 2. New vehicle parameters, 2026 or 2027 3. New or used parameters - Exterior color is a lighter color, gray, beige, white or light to medium blue 4. New or used parameters - Interior color is a lighter color but must not be red or black. Ask any questions you have”
- “Slack information: 1. SaylorFamily 2. saylorfamily-group 3. SaylorFamily, and i'm not sure if it's public or private. Car information: 1. No price cap 2. No mileage cap 3. shipping parameter is good 4. colors parameters are good 5. Clean title only. Private party ads only in Wallace or wilmington area 6. Same as cabin scan. What other questions do you have?”
- “how to reconnect slack to saylorfamily-group? Is the url not enough for you to add yoruself?”
- “i don't see connect or reconnect when seeing slack under mcp connections in cursor serttings. I don't see saylorfamily and then allow in slack either. Is there some pictures you could give me for these steps? Can I just give you the invite code to the slack workspace?”
- “after selecting control shift p, and searching the phrase you sent, no results appear. Can I clear this through mcp settings ?”
- “done”
- (AskQuestion) selected #carsearch
- “yes” (draft looks correct)
- “yes” (ready to open the editor)
- “Created the automation but it still needs information from you”
- “Option 1”
- “how to install cursor on saylorfamily?”
- “added to channel”
- “Add the trigger and instructions to the automation now”
- “We need to update the search parameters.... No toyota camry, but a toyota crown. If it is pre-owned, less than 20000 miles. Any questions?”
- (AskQuestion) body: both; trim: any; used-year: any-year; new-year: 2025-plus
- “Let's do a test now”

7. Pending Tasks:
- The Test run of “Toyota Crown daily search” is still in progress. It was started from the editor Test button at Nov 16, 12:34 PM, status Running, duration under 1 minute when the run page was first shown. The run chat title became “Toyota Crown car search,” runtime Cloud, model Grok 4.7 High Fast. Last visible status: “Exploring 4 searches, 2 fetches” and “Thinking,” with the Crown prompt at the top (text included “that state both colors and pass the mileage and title rules”). It had earlier shown “Exploring 9 searches, 1 tool, ran 1 command” then “Exploring 3 searches.” It has not finished, has not posted to Slack in a way that was confirmed, and the watch file has not been updated from this run.
- slack_read_channel schema was fetched for #carsearch (C0CJ56E2WCA) but the call was not made. Use it to confirm whether one Slack message landed.
- After the run finishes, update toyota-crown-watch.md (Last live check, Already reported, Dropped) and conversation.md. Do not re-post cars already on the board unless the price changed.
- Do not cancel the run. Do not click Stop All Runs.
- Do not change the hunt back to Camry. Do not edit land or cabin automations. Do not type in Jimmie’s DM.
- Sidebar chat title is still “Toyota Camry search automation.” Rename only if Brooks asks.
- First automatic scheduled run remains Tue Nov 17, 2026, 9:00 AM EST if the test does not replace it.

8. Current Work: Immediately before compaction, Brooks said “Let's do a test now.” The assistant opened Automations, found the Toyota Crown daily search editor already open (Active, Slack #carsearch, Crown instructions), zoomed the Test button, and clicked it. The UI went to Automations → Toyota Crown daily search → Runs. A “Test run” row appeared: Trigger Test run, Triggered Nov 16, 12:34 PM, Tools “—”, Status Running, Duration &lt; 1m. The click also hit “Stop All Runs” and opened a “Cancel all runs” dialog (“Are you sure you want to cancel all in-progress runs for Toyota Crown daily search? They will be stopped and marked as failed.”). “Go back” was clicked; the dialog closed and the run stayed Running. The Test run row was opened. The chat loaded as “Toyota Crown car search” on Cloud, showing the Crown instruction prompt, then “Exploring 3 searches… Thinking,” then after ~25s “Exploring 9 searches, 1 tool, ran 1 command / Thinking,” then after a scroll “Exploring 4 searches, 2 fetches / Thinking.” The page was still changing. slack_read_channel was looked up and not yet called. Watch file still says last live check not run yet. Conversation.md already records the saved Crown automation but does not yet record this test’s result.

9. Optional Next Step: Keep watching the in-progress cloud test until it finishes, then confirm exactly one Slack message in #carsearch (C0CJ56E2WCA) and update the watch file. Do not cancel the run. Quote from the latest user message: “Let's do a test now.” Left off on the run chat “Toyota Crown car search”: status line “Exploring 4 searches, 2 fetches” and “Thinking,” prompt starting “Every run, search the live web for a Toyota Crown sedan or a Toyota Crown Signia and post exactly one Slack message to #carsearch.” After it settles, read #carsearch for the post (either car lines with clickable URLs or exactly `no new Toyota Crown matches`), then set Last live check in toyota-crown-watch.md and add a conversation.md note. If the run fails or posts nothing, say what the run status showed and do not invent listings.
</summary>

Full verbatim rollouts of previous segments are available at C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts\4b4122b4-dc67-49d4-ae3f-b1004a64c5b9\compaction/segment_*.md.  See C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts\4b4122b4-dc67-49d4-ae3f-b1004a64c5b9\compaction/INDEX.md for a table of contents.  Use read_file or grep to recover specific details (exact code, file paths, tool outputs) if this summary is insufficient.  Do NOT modify these files.
</conversation_summary>
Continue the conversation from where it left off without asking the user any further questions. Resume directly - do not acknowledge the summary, do not recap what was happening, do not preface with "I'll continue" or similar. Pick up the last task as if the break never happened.

### Turn 4 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"ms":40000}
- mcpDetails: {"description":"Wait for the test to finish searching"}
- namespace: cursor-computer-use
- toolName: computer_wait
[tool_request: CallDynamicTool]
- arguments: {"channel_id":"C0CJ56E2WCA","limit":5,"response_format":"concise"}
- mcpDetails: {"description":"Check #carsearch for a new Crown post"}
- namespace: user-slack
- toolName: slack_read_channel

### Turn 5 (Function)
[tool_response]
Invalid arguments for computer_wait: ms: Too big: expected number to be <=30000

Refusal code: invalid_arguments. Recommended next step: retry — Nothing was actuated. Correct the argument the message names and call the same tool again.

### Turn 6 (Function)
[tool_response]
{"messages":"Channel: #carsearch (C0CJ56E2WCA)\n\nCursor <botuser-T0CJ01ALV8D-B0CJ5UK5MGA@slack-bots.com>: <@U0CJ45MGQNS|Cursor> has joined the channel [2026-11-16 11:57:08 EST]\n\nJimmie Saylor <jlsaylo@gmail.com>: <@U0CJZNKCQD6|Jimmie Saylor> has joined the channel [2026-11-16 11:06:05 EST]\n\nBrooks Saylor <bsaylo@gmail.com>: <@U0CHPU7KQ87|Brooks Saylor> has joined the channel [2026-11-16 10:51:41 EST]","pagination_info":"There are no more messages available.\n"}

### Turn 7 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"ms":30000}
- mcpDetails: {"description":"Wait for the Crown test to post"}
- namespace: cursor-computer-use
- toolName: computer_wait

### Turn 8 (Function)
[tool_response]
Waited 30000ms.
Captured primary display: 3840x2160 physical, downscaled 2.64x (area filter) into the 1456x840 model canvas. Content occupies y=10..828; rows outside are letterbox.

### Turn 9 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"ms":30000}
- mcpDetails: {"description":"Wait for the dealer inventory search"}
- namespace: cursor-computer-use
- toolName: computer_wait

### Turn 10 (Function)
[tool_response]
Waited 30000ms.
Captured primary display: 3840x2160 physical, downscaled 2.64x (area filter) into the 1456x840 model canvas. Content occupies y=10..828; rows outside are letterbox.

### Turn 11 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"ms":30000}
- mcpDetails: {"description":"Wait while the Crown search continues"}
- namespace: cursor-computer-use
- toolName: computer_wait

### Turn 12 (Function)
[tool_response]
Waited 30000ms.
Captured primary display: 3840x2160 physical, downscaled 2.64x (area filter) into the 1456x840 model canvas. Content occupies y=10..828; rows outside are letterbox.

### Turn 13 (Assistant)
[tool_request: GetDynamicTools]
- namespace: cursor-computer-use
- toolName: computer_key
[tool_request: CallDynamicTool]
- arguments: {"channel_id":"C0CJ56E2WCA","limit":8,"response_format":"concise"}
- mcpDetails: {"description":"Check #carsearch for the Crown test post"}
- namespace: user-slack
- toolName: slack_read_channel

### Turn 14 (Function)
[tool_response]
{"tool":"computer_key","description":"Press a key or chord on the Windows keyboard, e.g. \"Return\", \"Escape\", \"Tab\", \"ctrl+l\", \"win+r\". Join modifiers with \"+\" (ctrl, alt, shift, win; cmd, super and meta also mean win). A modifier alone taps that key: \"alt\" taps Alt (Office KeyTips and the classic menu bar; follow with the tab letter, \"alt h\", or a second call); \"shift\" and \"ctrl\" tap those keys. Key names: space, backspace, delete (forward), insert, left, right, up, down, home, end, pageup, pagedown, f1–f12, apps (context menu), printscreen, capslock, numlock, scrolllock, pause, volumeup, volumedown, volumemute, mediaplaypause, medianext, mediaprev, mediastop, or any single character. Separate independent presses with a space (\"win r\" taps Win, then r).","inputSchema":{"type":"object","properties":{"key":{"type":"string","maxLength":100,"description":"Key or chord."}},"required":["key"]}}

### Turn 15 (Function)
[tool_response]
{"messages":"Channel: #carsearch (C0CJ56E2WCA)\n\nCursor <botuser-T0CJ01ALV8D-B0CJ5UK5MGA@slack-bots.com>: <@U0CJ45MGQNS|Cursor> has joined the channel [2026-11-16 11:57:08 EST]\n\nJimmie Saylor <jlsaylo@gmail.com>: <@U0CJZNKCQD6|Jimmie Saylor> has joined the channel [2026-11-16 11:06:05 EST]\n\nBrooks Saylor <bsaylo@gmail.com>: <@U0CHPU7KQ87|Brooks Saylor> has joined the channel [2026-11-16 10:51:41 EST]","pagination_info":"There are no more messages available.\n"}

### Turn 16 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"key":"alt+tab"}
- mcpDetails: {"description":"Switch back to the Cursor window"}
- namespace: cursor-computer-use
- toolName: computer_key

### Turn 17 (Function)
[tool_response]
Pressed alt+tab. Screen changed 96.8%. Still changing at 1.5 s; computer_wait if you expected more.

### Turn 18 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"ms":30000}
- mcpDetails: {"description":"Wait for CarGurus search to finish"}
- namespace: cursor-computer-use
- toolName: computer_wait

### Turn 19 (Function)
[tool_response]
Waited 30000ms.
Captured primary display: 3840x2160 physical, downscaled 2.64x (area filter) into the 1456x840 model canvas. Content occupies y=10..828; rows outside are letterbox.

### Turn 20 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"ms":30000}
- mcpDetails: {"description":"Wait for the Crown test to post"}
- namespace: cursor-computer-use
- toolName: computer_wait

### Turn 21 (Function)
[tool_response]
Waited 30000ms.
Captured primary display: 3840x2160 physical, downscaled 2.64x (area filter) into the 1456x840 model canvas. Content occupies y=10..828; rows outside are letterbox.

### Turn 22 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"ms":30000}
- mcpDetails: {"description":"Wait for the color census to finish"}
- namespace: cursor-computer-use
- toolName: computer_wait

### Turn 23 (Function)
[tool_response]
Waited 30000ms.
Captured primary display: 3840x2160 physical, downscaled 2.64x (area filter) into the 1456x840 model canvas. Content occupies y=10..828; rows outside are letterbox.

### Turn 24 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"ms":30000}
- mcpDetails: {"description":"Wait while the test plans the next search"}
- namespace: cursor-computer-use
- toolName: computer_wait
[tool_request: CallDynamicTool]
- arguments: {"channel_id":"C0CJ56E2WCA","limit":5,"response_format":"concise"}
- mcpDetails: {"description":"Check #carsearch for the Crown post"}
- namespace: user-slack
- toolName: slack_read_channel

### Turn 25 (Function)
[tool_response]
Waited 30000ms.
Captured primary display: 3840x2160 physical, downscaled 2.64x (area filter) into the 1456x840 model canvas. Content occupies y=10..828; rows outside are letterbox.

### Turn 26 (Function)
[tool_response]
{"messages":"Channel: #carsearch (C0CJ56E2WCA)\n\nCursor <botuser-T0CJ01ALV8D-B0CJ5UK5MGA@slack-bots.com>: <@U0CJ45MGQNS|Cursor> has joined the channel [2026-11-16 11:57:08 EST]\n\nJimmie Saylor <jlsaylo@gmail.com>: <@U0CJZNKCQD6|Jimmie Saylor> has joined the channel [2026-11-16 11:06:05 EST]\n\nBrooks Saylor <bsaylo@gmail.com>: <@U0CHPU7KQ87|Brooks Saylor> has joined the channel [2026-11-16 10:51:41 EST]","pagination_info":"There are no more messages available.\n"}

### Turn 27 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"ms":30000}
- mcpDetails: {"description":"Wait for more Crown search progress"}
- namespace: cursor-computer-use
- toolName: computer_wait

### Turn 28 (Function)
[tool_response]
Waited 30000ms.
Captured primary display: 3840x2160 physical, downscaled 2.64x (area filter) into the 1456x840 model canvas. Content occupies y=10..828; rows outside are letterbox.

### Turn 29 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"ms":30000}
- mcpDetails: {"description":"Wait for the Crown search to post"}
- namespace: cursor-computer-use
- toolName: computer_wait

### Turn 30 (Function)
[tool_response]
Waited 30000ms.
Captured primary display: 3840x2160 physical, downscaled 2.64x (area filter) into the 1456x840 model canvas. Content occupies y=10..828; rows outside are letterbox.

### Turn 31 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"ms":30000}
- mcpDetails: {"description":"Wait for the Edmunds page render"}
- namespace: cursor-computer-use
- toolName: computer_wait

### Turn 32 (Function)
[tool_response]
Waited 30000ms.
Captured primary display: 3840x2160 physical, downscaled 2.64x (area filter) into the 1456x840 model canvas. Content occupies y=10..828; rows outside are letterbox.

### Turn 33 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"ms":30000}
- mcpDetails: {"description":"Wait for Edmunds render to complete"}
- namespace: cursor-computer-use
- toolName: computer_wait

### Turn 34 (Function)
[tool_response]
Waited 30000ms.
Captured primary display: 3840x2160 physical, downscaled 2.64x (area filter) into the 1456x840 model canvas. Content occupies y=10..828; rows outside are letterbox.

### Turn 35 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"ms":30000}
- mcpDetails: {"description":"Wait while Edmunds still renders"}
- namespace: cursor-computer-use
- toolName: computer_wait
[tool_request: CallDynamicTool]
- arguments: {"channel_id":"C0CJ56E2WCA","limit":5,"response_format":"concise"}
- mcpDetails: {"description":"Check #carsearch for a Crown message"}
- namespace: user-slack
- toolName: slack_read_channel

### Turn 36 (Function)
[tool_response]
Waited 30000ms.
Captured primary display: 3840x2160 physical, downscaled 2.64x (area filter) into the 1456x840 model canvas. Content occupies y=10..828; rows outside are letterbox.

### Turn 37 (Function)
[tool_response]
{"messages":"Channel: #carsearch (C0CJ56E2WCA)\n\nCursor <botuser-T0CJ01ALV8D-B0CJ5UK5MGA@slack-bots.com>: <@U0CJ45MGQNS|Cursor> has joined the channel [2026-11-16 11:57:08 EST]\n\nJimmie Saylor <jlsaylo@gmail.com>: <@U0CJZNKCQD6|Jimmie Saylor> has joined the channel [2026-11-16 11:06:05 EST]\n\nBrooks Saylor <bsaylo@gmail.com>: <@U0CHPU7KQ87|Brooks Saylor> has joined the channel [2026-11-16 10:51:41 EST]","pagination_info":"There are no more messages available.\n"}

### Turn 38 (Assistant)
[tool_request: GetDynamicTools]
- namespace: cursor-computer-use
- toolName: computer_click

### Turn 39 (Function)
[tool_response]
{"tool":"computer_click","description":"Click at a screen coordinate.","inputSchema":{"type":"object","properties":{"x":{"type":"integer"},"y":{"type":"integer"},"button":{"type":"string","enum":["left","right","middle"],"description":"Mouse button. Defaults to left."},"count":{"type":"integer","minimum":1,"maximum":3,"description":"Click count; 2 double-clicks. Defaults to 1."},"zoom_id":{"type":"string","description":"Id from a computer_zoom result: x and y are then pixels of that zoom image."}},"required":["x","y"]}}

### Turn 40 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"x":480,"y":318}
- mcpDetails: {"description":"Expand the search activity so the Edmunds step is visible"}
- namespace: cursor-computer-use
- toolName: computer_click

### Turn 41 (Function)
[tool_response]
Clicked (480, 318) with left button (count 1). Screen changed 1.1%. Still changing at 1.7 s; computer_wait if you expected more.
Inset, not the full screen: canvas x 340..619, y 238..397 around the click at 2.0x the screenshot's scale, 560x320 px. To act on something in it, pass zoom_id "zoom-2b00-72" with x 0..559 and y 0..319 in inset pixels; without zoom_id, coordinates are full-canvas as usual.

### Turn 42 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"ms":30000}
- mcpDetails: {"description":"Wait for the Edmunds Chrome render"}
- namespace: cursor-computer-use
- toolName: computer_wait

### Turn 43 (Function)
[tool_response]
Waited 30000ms.
Captured primary display: 3840x2160 physical, downscaled 2.64x (area filter) into the 1456x840 model canvas. Content occupies y=10..828; rows outside are letterbox.

### Turn 44 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"ms":30000}
- mcpDetails: {"description":"Keep waiting on the Edmunds render"}
- namespace: cursor-computer-use
- toolName: computer_wait

### Turn 45 (Function)
[tool_response]
Waited 30000ms.
Captured primary display: 3840x2160 physical, downscaled 2.64x (area filter) into the 1456x840 model canvas. Content occupies y=10..828; rows outside are letterbox.

### Turn 46 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"x":1328,"y":378}
- mcpDetails: {"description":"Open the run terminal to see the Edmunds command"}
- namespace: cursor-computer-use
- toolName: computer_click

### Turn 47 (Function)
[tool_response]
Clicked (1328, 378) with left button (count 1). Screen changed 0.04%. Still changing at 1.7 s; computer_wait if you expected more.
Inset, not the full screen: canvas x 1176..1455, y 298..457 around the click at 2.0x the screenshot's scale, 560x320 px. To act on something in it, pass zoom_id "zoom-2b00-73" with x 0..559 and y 0..319 in inset pixels; without zoom_id, coordinates are full-canvas as usual.

### Turn 48 (Assistant)
[tool_request: GetDynamicTools]
- namespace: cursor-computer-use
- toolName: computer_zoom

### Turn 49 (Function)
[tool_response]
{"tool":"computer_zoom","description":"Return a region of the latest screenshot as a separate image at native resolution (up to 4×), so small or dense UI becomes legible. (x1, y1) is the top-left corner and (x2, y2) the bottom-right, inclusive; 20% padding is added; the region may be up to 914 canvas px on its long edge at any aspect, and one under 120×60 is widened to it. The result quotes a zoom_id and the image size: pass that zoom_id with x and y in zoom-image pixels to computer_click, computer_move, computer_scroll, or computer_drag. Actions still return a full-canvas screenshot, and a zoom_id describes the screen as it was when taken.","inputSchema":{"type":"object","properties":{"x1":{"type":"integer","minimum":0,"maximum":1455},"y1":{"type":"integer","minimum":0,"maximum":839},"x2":{"type":"integer","minimum":0,"maximum":1455},"y2":{"type":"integer","minimum":0,"maximum":839}},"required":["x1","y1","x2","y2"]}}

### Turn 50 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"x1":1260,"y1":140,"x2":1450,"y2":430}
- mcpDetails: {"description":"Zoom the run sidebar to find Terminal"}
- namespace: cursor-computer-use
- toolName: computer_zoom

### Turn 51 (Function)
[tool_response]
Zoomed into canvas region (1260, 140)-(1450, 430); with 20% padding this image shows canvas x 1221..1455, y 81..489 = physical pixels x 3222..3839, y 188..1264 of the 3840x2160 display. Image size 734x1280 px at 1.19x magnification of native resolution, 3.1x sharper than the full screenshot. zoom_id=zoom-2b00-74. To act on a target you located in THIS image, pass zoom_id "zoom-2b00-74" and the target's x (0..733) and y (0..1279) in this image's pixels to computer_click, computer_move, computer_scroll or computer_drag; the sidecar maps them to the screen. Without zoom_id, coordinates are full-screenshot canvas pixels as usual. Every action still returns a full-canvas screenshot, not a zoom.

### Turn 52 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"x":500,"y":348}
- mcpDetails: {"description":"Expand the Edmunds command to read its output"}
- namespace: cursor-computer-use
- toolName: computer_click

### Turn 53 (Function)
[tool_response]
Clicked (500, 348) with left button (count 1). Screen changed 0.05%. Still changing at 1.7 s; computer_wait if you expected more.
Inset, not the full screen: canvas x 361..640, y 268..427 around the click at 2.0x the screenshot's scale, 560x320 px. To act on something in it, pass zoom_id "zoom-2b00-75" with x 0..559 and y 0..319 in inset pixels; without zoom_id, coordinates are full-canvas as usual.

### Turn 54 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"ms":30000}
- mcpDetails: {"description":"Wait for the Edmunds render to finish"}
- namespace: cursor-computer-use
- toolName: computer_wait
[tool_request: CallDynamicTool]
- arguments: {"channel_id":"C0CJ56E2WCA","limit":5,"response_format":"concise"}
- mcpDetails: {"description":"Check #carsearch for the test post"}
- namespace: user-slack
- toolName: slack_read_channel

### Turn 55 (Function)
[tool_response]
Waited 30000ms.
Captured primary display: 3840x2160 physical, downscaled 2.64x (area filter) into the 1456x840 model canvas. Content occupies y=10..828; rows outside are letterbox.

### Turn 56 (Function)
[tool_response]
{"messages":"Channel: #carsearch (C0CJ56E2WCA)\n\nCursor <botuser-T0CJ01ALV8D-B0CJ5UK5MGA@slack-bots.com>: <@U0CJ45MGQNS|Cursor> has joined the channel [2026-11-16 11:57:08 EST]\n\nJimmie Saylor <jlsaylo@gmail.com>: <@U0CJZNKCQD6|Jimmie Saylor> has joined the channel [2026-11-16 11:06:05 EST]\n\nBrooks Saylor <bsaylo@gmail.com>: <@U0CHPU7KQ87|Brooks Saylor> has joined the channel [2026-11-16 10:51:41 EST]","pagination_info":"There are no more messages available.\n"}

### Turn 57 (Assistant)
[tool_request: GetDynamicTools]
- namespace: cursor-computer-use
- toolName: computer_scroll

### Turn 58 (Function)
[tool_response]
{"tool":"computer_scroll","description":"Scroll at a screen coordinate.","inputSchema":{"type":"object","properties":{"x":{"type":"integer"},"y":{"type":"integer"},"direction":{"type":"string","enum":["up","down","left","right"],"description":"Scroll direction. Defaults to down."},"amount":{"type":"integer","minimum":1,"maximum":20,"description":"Scroll amount in wheel ticks. Defaults to 10."},"zoom_id":{"type":"string","description":"Id from a computer_zoom result: x and y are then pixels of that zoom image."}},"required":["x","y"]}}

### Turn 59 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"amount":5,"direction":"up","x":700,"y":400}
- mcpDetails: {"description":"Scroll up to see earlier search steps"}
- namespace: cursor-computer-use
- toolName: computer_scroll

### Turn 60 (Function)
[tool_response]
Scrolled up x5 at (700, 400). Screen changed 2.6%.

### Turn 61 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"amount":8,"direction":"down","x":700,"y":450}
- mcpDetails: {"description":"Scroll to the latest step in the test"}
- namespace: cursor-computer-use
- toolName: computer_scroll

### Turn 62 (Function)
[tool_response]
Scrolled down x8 at (700, 450). Screen changed 2.6%. Still changing at 1.7 s; computer_wait if you expected more.

### Turn 63 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"ms":30000}
- mcpDetails: {"description":"Wait for the headless Chrome step to finish"}
- namespace: cursor-computer-use
- toolName: computer_wait

### Turn 64 (Function)
[tool_response]
The person at the machine pressed Stop on the overlay, which released control; nothing is captured and no input is sent until a new remote-control session starts.

Refusal code: user_aborted. Recommended next step: stop — The user stopped the session. Do not call input or control tools again this turn.

### Turn 65 (Assistant)
The test is still running. It has not posted to #carsearch yet.

It is on a live inventory search. So far it has checked CarGurus, AutoTempest, a Crown Signia dealer stock page, Craigslist, and inventory feeds. The current step is rendering the Edmunds Crown search, and that step has been going for several minutes.

#carsearch still has only the three join messages. There are no car lines and no all-clear line.

I left the desktop alone. The cloud run was not cancelled. When it finishes it should post one message: a line for each Crown that qualifies, or exactly `no new Toyota Crown matches`.

### Turn 66 (Human)
<timestamp>Monday, Nov 16, 2026, 12:50 PM (UTC-5)</timestamp>
<user_query>
post what you have in carsearch and continue searching
</user_query>

### Turn 67 (Assistant)
I’ll post the Crown matches already found to #carsearch, then keep searching for anything that still qualifies.
[tool_request: Read]
- path: c:\Users\Arch Valor\Desktop\find-brooks-a-new-job\.cursor\skills\toyota-crown\SKILL.md
[tool_request: GetDynamicTools]
- namespace: user-slack
- toolName: slack_send_message
[tool_request: CallDynamicTool]
- arguments: {"channel_id":"C0CJ56E2WCA","limit":10,"response_format":"concise"}
- mcpDetails: {"description":"Read recent #carsearch messages"}
- namespace: user-slack
- toolName: slack_read_channel
[tool_request: GetDynamicTools]
- namespace: cursor
- toolName: WebSearch

### Turn 68 (Function)
[tool_response]
---
name: toyota-crown
description: >-
  Searches the live web for a Toyota Crown sedan or Toyota Crown Signia that
  can be shipped to Wallace, North Carolina, and posts new or price-changed
  matches to Slack #carsearch. Use when Brooks asks for a Crown search, a
  Crown Signia search, a car refresh, or the daily car search.
---

    10|# Toyota Crown hunt

Search the live web the same day. Never recommend from memory. Update `toyota-crown-watch.md` and `conversation.md` after each scan.

The Camry hunt is closed. A Camry does not qualify.

## Locked filters

- **Vehicle:** Toyota Crown sedan or Toyota Crown Signia. Any trim (XLE, Limited, Platinum on the sedan; XLE and Limited on the Signia). Every US Crown is a hybrid.
- **Pre-owned:** any model year, under 20,000 miles. A car at 20,000 miles or more fails. No price cap.
    20|- **New:** model year 2025, 2026, or 2027. A new 2024 leftover fails. No mileage cap on a new car. No price cap.
- **Title:** clean only. Salvage, rebuilt, flood, and lemon titles fail.
- **Accidents:** a clean-title car with a reported accident stays in. Put the accident on the Slack line.
- **Exterior in:** white, beige, cream, silver, light gray, medium gray, light blue, medium blue.
- **Exterior out:** black, red, dark gray (Heavy Metal, Underground, and similar), dark blue, green, and other dark colors.
- **Interior in:** beige, tan, ivory, light gray, medium gray. Seats decide. A black dash with light seats passes.
- **Interior out:** red, black, dark brown.
- **Colors missing:** if the listing does not state both exterior and interior, leave it off the board.
- **Dealers:** any US listing except Alaska and Hawaii. It qualifies when a dealer or carrier can deliver to **110 Maple Creek, Wallace, NC 28466**, or to a dealer who will deliver there. The ad does not have to say "we ship."
- **Private party:** only when the car is within 30 miles of Wallace, NC, or within 30 miles of Wilmington, NC. Include Craigslist and Facebook Marketplace for that area only.
    30|
## Sources

Search each of these on every scan: Toyota.com, Cars.com, Autotrader, CarGurus, Edmunds, Carvana, CarMax, TrueCar, dealer sites, and local private-party ads inside the radius.

## Slack

Channel: `#carsearch` in workspace **SaylorFamily** (`saylorfamily-group.slack.com`).

Post only a **new** car, or a car whose **price changed**. One message. Each car is its own line with a clickable listing URL:
    40|
`2025 Crown Signia Limited · new · Ice Cap / Macadamia · $45,200 · Charlotte, NC · ships to Wallace · https://...`

Add miles on a pre-owned car, and an accident note when one is reported. If the scan finds nothing new, post one line: `no new Toyota Crown matches`.

## After each scan

Update **Last live check** and the board in `toyota-crown-watch.md`. Move sold, pending, and color-wrong cars to **Dropped**. Do not re-post a car already on the board unless the price changed.


### Turn 69 (Function)
[tool_response]
{"tool":"slack_send_message","description":"Sends a message to a Slack channel or user. To DM a user, use their user_id as channel_id. If the user wants to send a message to themselves, the current logged in user's user_id is U01DB4S6MGF. Return the message link to the user. Message uses standard markdown (**bold**, _italic_, `code`, ~~strikethrough~~, >blockquotes, lists, links, code blocks, tables, headers). Limited to 5000 chars per text element. Tables use standard Markdown syntax with `|` as column delimiters. Do NOT escape the structural `|` characters that form the table borders and column separators. Only escape `|` as `\\|` when a literal pipe character appears inside a cell value. Code blocks can include a language specifier (e.g. ```python, ```js, ```bash) for syntax highlighting and copy functionality. Do not include sensitive info in link query params. Cannot post to externally shared (Slack Connect) channels. Thread replies: set thread_ts to parent message timestamp, reply_broadcast=true to also post to channel. Link previews: when your message contains links from apps installed in the workspace (e.g. GitHub, Jira, Figma), set unfurl_app_links=true to enable rich link previews for those URLs. Use slack_search_channels to find channel IDs, slack_search_users to find user IDs. If user has not reviewed the message, use slack_send_message_draft instead.","inputSchema":{"type":"object","properties":{"channel_id":{"type":"string","description":"Search all channels"},"message":{"type":"string","description":"Add a message"},"thread_ts":{"type":"string","description":"Provide another message's ts value to make this message a reply"},"reply_broadcast":{"type":"boolean","description":"Also send to conversation"},"draft_id":{"type":"string","description":"ID of the draft to delete after sending"},"unfurl_app_links":{"type":"boolean","description":"Set to true to enable link previews from installed apps (e.g. GitHub, Jira) in the message"}},"required":["channel_id","message"]}}

### Turn 70 (Function)
[tool_response]
{"messages":"Channel: #carsearch (C0CJ56E2WCA)\n\nCursor <botuser-T0CJ01ALV8D-B0CJ5UK5MGA@slack-bots.com>: <@U0CJ45MGQNS|Cursor> has joined the channel [2026-11-16 11:57:08 EST]\n\nJimmie Saylor <jlsaylo@gmail.com>: <@U0CJZNKCQD6|Jimmie Saylor> has joined the channel [2026-11-16 11:06:05 EST]\n\nBrooks Saylor <bsaylo@gmail.com>: <@U0CHPU7KQ87|Brooks Saylor> has joined the channel [2026-11-16 10:51:41 EST]","pagination_info":"There are no more messages available.\n"}

### Turn 71 (Function)
[tool_response]
{"tool":"WebSearch","description":"Search web for real-time info on any topic; use for up-to-date facts not in training data, like current events or tech updates. Results include snippets and URLs.","inputSchema":{"type":"object","properties":{"search_term":{"type":"string","description":"The search term to look up on the web. Be specific and include relevant keywords for better results. For technical queries, include version numbers or dates if relevant."},"explanation":{"type":"string","description":"One sentence explanation as to why this tool is being used, and how it contributes to the goal."}},"required":["search_term"]}}

### Turn 72 (Assistant)
[tool_request: Read]
- path: c:\Users\Arch Valor\Desktop\find-brooks-a-new-job\toyota-crown-watch.md
[tool_request: CallDynamicTool]
- arguments: {"search_term":"Toyota Crown Signia for sale 2025 2026 white silver gray light interior","explanation":"Find live Crown Signia listings that may match the color and year filters."}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"search_term":"used Toyota Crown sedan for sale under 20000 miles 2023 2024 2025","explanation":"Find pre-owned Crown sedans under the 20,000 mile cap."}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"search_term":"Toyota Crown Signia Cars.com Autotrader CarGurus inventory exterior interior color","explanation":"Find dealer listings that state both exterior and interior color."}
- namespace: cursor
- toolName: WebSearch
[tool_request: GetDynamicTools]
- namespace: cursor
- toolName: WebFetch

### Turn 73 (Function)
[tool_response]
# Toyota Crown

Daily hunt. Ship to **110 Maple Creek, Wallace, NC 28466**. Slack: **SaylorFamily** `#carsearch`.

The Camry hunt is closed. A Camry does not qualify.

Last live check: **not run yet**.

## Locked filters
    10|
- **Vehicle:** Toyota Crown sedan or Toyota Crown Signia. Any trim. Every US Crown is a hybrid.
- **Pre-owned:** any model year, under 20,000 miles. 20,000 miles or more fails. No price cap.
- **New:** model year 2025, 2026, or 2027. No mileage cap. No price cap.
- **Title:** clean. Salvage, rebuilt, flood, and lemon fail. A reported accident stays on the board and is noted.
- **Exterior in:** white, beige, cream, silver, light gray, medium gray, light blue, medium blue.
- **Exterior out:** black, red, dark gray, dark blue, green, other dark colors.
- **Interior in:** beige, tan, ivory, light gray, medium gray. Seats decide.
- **Interior out:** red, black, dark brown.
- Both colors must be stated on the listing.
    20|- **Dealers:** US except Alaska and Hawaii. A carrier may deliver to Wallace. The ad does not have to say "we ship."
- **Private party:** within 30 miles of Wallace or within 30 miles of Wilmington only.

## Already reported (do not re-post unless the price changes)

| Year | Body | Trim | New/used | Price | Miles | Colors | Where | URL |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| — | — | — | — | — | — | — | — | — |

## Dropped
    30|
- None yet.

## Slack

`#carsearch`. Post only a new car, or a price change. If the scan finds nothing new, post one line: no new Toyota Crown matches.


### Turn 74 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Twice is Nice: Toyota Crown Signia Adds Two-Tone Paint for 2026 - Toyota USA Newsroom](https://pressroom.toyota.com/twice-is-nice-toyota-crown-signia-adds-two-tone-paint-for-2026/)
2. [2025 Crown Signia](https://certified.toyota.ca/content/dam/toyota/documents/brochures/cws/25_cuv_cws_en.pdf)
3. [Toyota crown signia - Trovit](https://cars.trovit.com/used-cars/toyota-crown-signia)
4. [New 2026 Toyota Toyota Crown Signia  Limited LIMITED in Daly City #264684 | City Toyota](https://www.citytoyota.com/inventory/new-2026-toyota-toyota-crown-signia-limited-all-wheel-drive-limited-jtdacaaj7t3052320/)
5. [20 Toyota Crown Signia Vehicles for Sale](https://www.koons.com/shop/toyota/crown-signia)

Synthesis:
For a white or silver/gray Crown Signia with a light interior, look for Oxygen White or Storm Cloud exterior with Saddle Tan leather interior. Toyota offers both interior colors on 2025 and 2026 models. [1][2] Current listings include a white 2026 Limited with black interior, so prioritize Saddle Tan inventory. [3][4]

Highlights:
<result id="1">
<title>Twice is Nice: Toyota Crown Signia Adds Two-Tone Paint for 2026 - Toyota USA Newsroom</title>
<url>https://pressroom.toyota.com/twice-is-nice-toyota-crown-signia-adds-two-tone-paint-for-2026/</url>
<content>## Twice is Nice: Toyota Crown Signia Adds Two-Tone Paint for 2026 

November 04, 2025

- XLE and Limited Grades with Toyota Hybrid System and AWD Standard
- Limited Grade Adds Two-Tone Exterior Paint for 2026, Pairing a Black Roof with Storm Cloud, Oxygen White, Finish Line Red, or Bronze Age Colors
- Stylish Exterior with Color Matched Grille, Sleek Design, and Available 21-inch Wheels
- Premium Interior with Seating for Five and Fold-Flat Second Row for a 6.5-foot Long Cargo Area
- Quiet Cabin with Standard Leather-trimmed Seating, Soft Touch Materials, and Available Panoramic Glass Roof
- 12.3-inch Toyota Audio Multimedia Touchscreen and Toyota Safety Sense 3.0 Standard
- Impressive 240 HP Hybrid System Net Output with EPA-Estimated 38 MPG Combined Rating

...

The Toyota Crown Signia comes well-equipped at a Manufacturers Suggested Retail Price (MSRP) that starts at $44,390 for the XLE grade and $48,790 for the Limited grade, excluding $1,450 Delivery Processing and Handling fee. Models are expected to arrive at Toyota dealerships later this year.

Two Grades, 100% Hybrid, 100% All Wheel Drive The 2026 Toyota Crown Signia brings a unique combination of style, comfort and performance. Available in XLE and Limited grades in a choice of five color options that include Storm Cloud, Bronze Age, Finish Line Red, Black, or Oxygen White. The Limited grade also has available two-tone paint, pairing a black roof with Storm Cloud, Oxygen White, Finish Line Red, or Bronze Age colors. Interior colors come in a choice of Black or Saddle Tan.

...

The Limited grade comes equipped with all of the great XLE features and adds dark gray metallic finished 21-inch, LED headlights with auto-leveling feature, 7-spoke alloy wheels, a fixed glass panoramic roof, 11-speaker JBL® Premium audio system, a digital rear view mirror, Digital Key capability for using a smartphone to access and start the vehicle (active trial/subscription to Toyota Remote Connect required), and rain sensing windshield wipers.</content>
</result>

<result id="2">
<title>2025 Crown Signia</title>
<url>https://certified.toyota.ca/content/dam/toyota/documents/brochures/cws/25_cuv_cws_en.pdf</url>
<content>#### MODELS

#### AVAILABLE EXTERIOR COLOURS

##### Oxygen White Storm Cloud Black Oxygen White with Black Roof Storm Cloud with Black Roof Bronze Age with Black Roof Finish Line Red with Black Roof

#### AVAILABLE INTERIOR COLOURS

##### Black Leather Saddle Tan Leather

...

## INTERIOR

#### SEATS

8-way Power Adjustable Passenger Seat • Rear Foldable 60/40 Seats • Driver Seat Memory System • Rear Seat Reminder • Heated & Ventilated Front Seats • Heated Rear Seats • Leather Seats • 8-way Power Adjustable Driver Seat With Lumbar Support •

#### WINDOWS

##### Power Windows with Auto Up/Down for All Windows •

##### Rear Window Defogger •

#### CLIMATE CONTROL

##### Dual Zone Automatic Climate Control •

#### FLOORING

##### All Season Floor Mats • Carpet Floor Mats •

#### STEERING WHEEL

##### Heated Leather Wrapped Steering Wheel •

#### TRUNK/CARGO

##### Tonneau Cover •

#### INSTRUMENTATION

##### 12.3" Digital Gauge Cluster •

Standard Not Available Available

##### Limited

#### INTERIOR MIRRORS

##### Digital Display Rear View Mirror •

#### INTERIOR LIGHTING

##### Illuminated Entry System •</content>
</result>

<result id="3">
<title>Toyota crown signia - Trovit</title>
<url>https://cars.trovit.com/used-cars/toyota-crown-signia</url>
<content>#### 2026 Toyota Crown Signia Limited

 $53,798 

##### 33810, Lakeland, Polk County, FL

 2026 

2026 Toyota Crown Signia Limited. Check out for more information!

11 days ago

#### 2026 Toyota Crown Signia Limited

 $52,387 

##### 36695, Mobile County, AL

 2026 

2026 Toyota Crown Signia Limited. Check out for more information!

...

#### 2025 Toyota Crown Signia Limited

 $54,858 

##### 23666, Hampton, Hampton City, VA

 2025 

This New 2025 Toyota Crown Signia Limited, is Storm Cloud in color with an Saddle Tan interior. Stock Number S136DJ43. You can connect with us...

...

#### 2026 Toyota Crown Signia Limited

##### 45840, Findlay, Hancock County, OH

White 2026 Toyota Crown Signia Limited AWD Continuously Variable (ECVT) 2.5L I4 PDI DOHC 16V LEV3-SULEV30Price excludes tax, title, license...

...

#### 2026 Toyota Crown Signia Limited

 $50,349 

##### 94118, San Francisco City and County, San Francisco Bay Area, CA

White 2026 Toyota Crown Signia Limited AWD Continuously Variable (ECVT) 2.5L I4 PDI DOHC 16V LEV3-SULEV30 Recent Arrival! 39/37 City/Highway MPG

...

#### 2026 Toyota Crown Signia Limited

 $50,056 

##### 94118, San Francisco City and County, San Francisco Bay Area, CA

 2026 

 8 Miles

...

#### 2025 Toyota Crown Signia XLE Laurel, MD

 $42,491 2% 

$41,991

##### 20723, Laurel, Prince George's County, MD

 15,473 Miles 

Exterior Color: cloud, Body: SUV, Engine: Dynamic Force 2.5L I-4 port/dire, Fuel: Gasoline, Doors: 4

#### 2025 Toyota Crown Signia Limited Columbus, OH

 $46,822

...

Exterior Color: black, Body: SUV, Engine: Dynamic Force 2.5L I-4 port/dire, Fuel: Gasoline, Doors: 4

#### 2025 Toyota Crown Signia XLE Gainesville, FL

 $44,998 3% 

$43,998

##### 32609, Gainesville, Alachua County, FL

 17,741 Miles 

Exterior Color: oxygen white, Interior Color: brown, Body: SUV, Engine: 2.5L, Fuel: Hybrid

...

#### 2025 Toyota Crown Signia Limited Houston, TX

 $46,991 

##### 77074, Houston, TX

 14,617 Miles 

Exterior Color: bronze, Body: SUV, Engine: 2.5L I4 16V PDI DOHC Hybrid, Fuel: Hybrid, Doors: 4

#### 2025 Toyota Crown Signia XLE Westbury, NY

 $45,420 

##### 11590, Westbury, Nassau County, NY

 6,619 Miles 

Exterior Color: black, Interior Color: black, Body: SUV, Engine: 2.5L I4 PDI DOHC 16V LEV3-SULEV3, Fuel: Hybrid

#### 2025 Toyota Crown Signia XLE Auburn, NY

 $44,595 4% 

$42,999

##### 13021, Auburn, Cayuga County, NY

 1,411 Miles 

Exterior Color: black, Body: SUV, Engine: Dynamic Force 2.5L I-4 port/dire, Fuel: Gasoline, Doors: 4

#### 2025 Toyota Crown Signia XLE Northridge, CA

 $41,854 

$41,454

##### 91324, CA

 13,032 Miles 

Exterior Color: storm cloud, Interior Color: black, Body: SUV, Engine: 2.5L I4 PDI DOHC 16V LEV3-SULEV3, Fuel: Hybrid</content>
</result>

<result id="4">
<title>New 2026 Toyota Toyota Crown Signia  Limited LIMITED in Daly City #264684 | City Toyota</title>
<url>https://www.citytoyota.com/inventory/new-2026-toyota-toyota-crown-signia-limited-all-wheel-drive-limited-jtdacaaj7t3052320/</url>
<content># 2026 Toyota Crown Signia Limited

- VIN: JTDACAAJ7T3052320
- Stock: 264684

 

## New 2026 Toyota Toyota Crown Signia Limited All-Wheel Drive LIMITED

 

 

 

 TSRP $53,344 Dealer Installed Accessories $358 EVR fee $37 Documentation Fee $85 Dealer Adjustments $4,218 Total Price $49,606

...

## Basic Info

- Exterior:

Oxygen White 1 
- Drivetrain:

All-Wheel Drive 
- Interior:

Black 
- Transmission:

Electronically controlled Continuously Variable Transmission (ECVT) 
- Engine:

2.5L 4-Cyl. Hybrid Engine 
- Fuel Efficiency:

39 CITY / 37 HWY 
- Fuel Type:

...

- Rain-sensing variable intermittent windshield wipers
- LED projector low- and high-beam headlights with auto level control, Automatic High Beams (AHB), 20 and auto on/off
- LED taillights and stop lights
- LED Daytime Running Lights (DRL)
- Color-keyed outside door handles with touch-sensor lock/unlock feature
- 21-in. 7-twin-spoke dark gray metallic alloy wheels
- Height-adjustable hands-free power liftgate with jam protection 41 
- Acoustic noise-reducing windshield and driver and front passenger side windows
- High Solar Energy-Absorbing (HSEA) glass
- Low-profile roof rails
- Panoramic fixed-glass roof with power sunshade

...

### Interior

- Five USB-C charge ports 28 — two front/two rear/one in console
- One 12V/120W auxiliary power outlet 29 in front console
- Dual extendable sun visors and illuminated vanity mirrors
- Rear liftgate window defogger
- Full-Speed Range Dynamic Radar Cruise Control (DRCC) 17 
- LED front and rear reading lights and cargo area light
- Overhead console with maplights and Safety Connect® 30 button
- Two front and two rear cup holders; two front-door and one rear bottle holder
- Covered center console, armrest and storage
- 60/40 split fold-flat rear seats with extension board and adjustable headrest and center armrest with cup holders
- Brake Hold 31 function
- Electric Parking Brake (EPB) 32 
- Smart Key System on all doors and liftgate with Push Button Start, remote keyless entry system with lock, unlock and panic functions, and remote illuminated entry
- Digital Key 33 capability — Digital Key 33 enables smartphone to be used instead of a physical key (Remote Connect 34 subscription required.)
- Dual zone automatic climate control system with dust and pollen filter, and rear-seat vents
- Digital rearview mirror with HomeLink® 35 universal transceiver
- 12.3-in. digital gauge cluster with selectable gauges
- Leather-trimmed shift knob
- Cargo area tonneau cover
- Qi-compatible vertical wireless smartphone charging 36 with full-charge indicator light
- Power window with auto up/down and jam protection
- Heated leather-trimmed tilt/telescopic steering wheel with audio, infotainment, driver-assist controls and paddle shifters
- Heated and ventilated front seats
- Leather-trimmed front seats with seatback pockets; 8-way power-adjustable driver's seat with memory function and lumbar support; 8-way power-adjustable front passenger seat
- Heated rear seats
- 11-speaker JBL® 37 Premium Audio including subwoofer and amplifier
- 12.3-in. Toyota Audio Multimedia with wireless Apple CarPlay® 38 & Android Auto™ 39 compatibility, SiriusXM® 40 3-month trial subscription. See toyota.com/connected-services for details.</content>
</result>

<result id="5">
<title>20 Toyota Crown Signia Vehicles for Sale</title>
<url>https://www.koons.com/shop/toyota/crown-signia</url>
<content>Price

$31k$ 54k

...

# 20 Toyota Crown Signia Vehicles for Sale

Sort ByRecommended A Down Arrow Icon

 - New - SUV - AWD - Hybrid 2026 Toyota Crown SigniaLimited

 - New - SUV - AWD - Hybrid 2026 Toyota Crown SigniaLimited

 - New - SUV - AWD - Hybrid 2026 Toyota Crown SigniaLimited

 - New - SUV - AWD - Hybrid 2026 Toyota Crown SigniaXLE

 - Certified - SUV - AWD - Hybrid 2025 Toyota Crown SigniaLimited

 - New - SUV - AWD - Hybrid 2026 Toyota Crown SigniaLimited

 - New - SUV - AWD - Hybrid 2026 Toyota Crown SigniaLimited

 - Used - SUV - AWD - Hybrid 2025 Toyota Crown SigniaXLE

 - New - SUV - AWD - Hybrid 2026 Toyota Crown SigniaLimited

 - New - SUV - AWD - Hybrid 2026 Toyota Crown SigniaLimited

 - New - SUV - AWD - Hybrid 2026 Toyota Crown SigniaLimited

 - New - SUV - AWD - Hybrid 2026 Toyota Crown SigniaLimitedRecently Added</content>
</result>
---

Title: Twice is Nice: Toyota Crown Signia Adds Two-Tone Paint for 2026 - Toyota USA Newsroom
URL: https://pressroom.toyota.com/twice-is-nice-toyota-crown-signia-adds-two-tone-paint-for-2026/
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\af23b143-db5a-4576-9cdd-fed66ad2385b.txt
Size: 20.6 KB, 179 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---


### Turn 75 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [690 used Toyota Crown cars sedan - Trovit](https://cars.trovit.com/used-cars/toyota-crown-sedan)
2. [29 used Toyota Crown cars in AL - Trovit](https://cars.trovit.com/used-cars/toyota-crown-al)
3. [13 used Toyota Crown cars in Miami-Dade County - Trovit](https://cars.trovit.com/used-cars/toyota-crown-miami-dade-county)
4. [JTDAAAAF9P3003207 Vehicle History and Key Details](https://www.jdpower.com/cars/vin-lookup-and-decoder/jtdaaaaf9p3003207-vehicle-history-report)

Synthesis:
Yes. Strong matches include a 2023 Crown Limited in Chicago with 2,804 miles for $35,990, a 2023 Crown XLE in Cincinnati with 10,509 miles for $34,899, a 2023 Crown Limited in Decatur, AL with 18,293 miles for $35,900, and a 2024 Crown in Marietta, GA with 13,546 miles for $36,109. [1] Also consider a 2023 Crown Limited in Montgomery, AL with 12,192 miles for $37,200 and a 2023 Crown XLE in Enterprise, AL with 13,177 miles for $35,921. [2]

Highlights:
<result id="1">
<title>690 used Toyota Crown cars sedan - Trovit</title>
<url>https://cars.trovit.com/used-cars/toyota-crown-sedan</url>
<content>#### 2023 Toyota Crown XLE Springfield, PA

 $34,888 

##### 19064, Springfield Township, Bucks County, PA

 2023 

 20,612 Miles 

 4 doors 

Exterior Color: magnetic gray metallic, Body: Sedan, Engine: 2.5L I-4 port/direct injection, Fuel: Gasoline, Doors: 4

1+ years ago

#### 2024 Toyota Crown Limited Kenosha, WI

 $35,790 

##### 53142, Kenosha, Kenosha County, WI

 2024 

 56,695 Miles 

Exterior Color: magnetic gray metallic, Body: Sedan, Engine: 2.5L I-4 port/direct injection, Fuel: Gasoline, Doors: 4

#### 2023 Toyota Crown Limited

 $32,499 2% 

$31,899

##### San Juan Capistrano, Orange County, CA

 35,024 Miles 

Discover the refined sophistication of this 2023 Toyota Crown Limited, a sedan that combines elegant design with advanced performance...

#### 2024 Toyota Crown Limited Knoxville, TN

 $37,454 

$37,218

##### 37922, Knoxville, Knox County, TN

 26,498 Miles 

Exterior Color: magnetic gray metallic, Body: Sedan, Engine: 2.5L I4 16V PDI DOHC Hybrid, Fuel: Hybrid, Doors: 4

#### 2023 Toyota Crown Boerne, TX

 $29,793 

$29,650

##### 78015, Boerne, Kendall County, TX

 55,468 Miles 

Exterior Color: black, Body: Sedan, Engine: 2.5L I4 16V PDI DOHC Hybrid, Fuel: Hybrid, Doors: 4

#### 2023 Toyota Crown Limited Plano, TX

 $34,888 2% 

$34,400

##### 75093, Plano, TX

 31,295 Miles 

Exterior Color: magnetic gray metallic, Body: Sedan, Engine: 2.5L I-4 port/direct injection, Fuel: Gasoline, Doors: 4

#### 2024 Toyota Crown Platinum San Antonio, TX

 $40,962 3% 

$39,962

##### 78249, San Antonio, TX

 27,752 Miles 

Exterior Color: magnetic gray metallic, Body: Sedan, Engine: 2.4L I-4 port/direct injection, Fuel: Gasoline, Doors: 4

...

#### 2023 Toyota Crown XLE Montclair, CA

 $28,890 2% 

$28,538

##### 91763, Montclair, San Bernardino County, CA

 32,241 Miles

...

#### 2023 Toyota Crown Hialeah, FL

 $31,999 7% 

$29,773

...

#### 2023 Toyota Crown Limited Chicago, IL

 $35,990 2% 

$35,490

##### 60659, Chicago, Cook County, IL

 2,804 Miles 

Exterior Color: magnetic gray metallic, Body: Sedan, Engine: 2.5L I-4 port/direct injection, Fuel: Gasoline, Doors: 4

#### 2023 Toyota Crown XLE Cincinnati, OH

 $34,899 2% 

$34,495

##### 45251, Cincinnati, Hamilton County, OH

 2023 

 10,509 Miles 

 4 doors 

Exterior Color: magnetic gray metallic, Body: Sedan, Engine: 2.5L I-4 port/direct injection, Fuel: Gasoline, Doors: 4

...

#### 2024 Toyota Crown XLE Chicago, IL

 $33,460 

##### 60642, Chicago, Cook County, IL

 2024 

 41,553 Miles 

 4 doors 

Exterior Color: magnetic gray metallic, Body: Sedan, Engine: 2.5L I-4 port/direct injection, Fuel: Gasoline, Doors: 4

...

#### 2023 Toyota Crown Limited Decatur, AL

 $35,900 3% 

$35,000

##### 35603, Decatur, Morgan County, AL

 2023 

 18,293 Miles 

 4 doors 

Exterior Color: magnetic gray metallic, Body: Sedan, Engine: 2.5L I-4 port/direct injection, Fuel: Gasoline, Doors: 4

#### 2024 Toyota Crown Limited Selinsgrove, PA

 $37,000 

##### 17870, Selinsgrove, Snyder County, PA

 35,530 Miles

...

#### 2024 Toyota Crown XLE Boulder, CO

 $32,300 3% 

$31,500

##### 80301, Boulder County, CO

 31,999 Miles

...

#### 2023 Toyota Crown Platinum Minneapolis, MN

 $43,617 

$43,499

##### 55429, Minneapolis, Hennepin County, MN

 5,972 Miles 

Exterior Color: magnetic gray metallic, Body: Sedan, Engine: 2.4L I-4 port/direct injection, Fuel: Gasoline, Doors: 4

#### 2024 Toyota Crown Marietta, GA

 $36,109 

##### 30060, Marietta, Cobb County, GA

 13,546 Miles 

Exterior Color: white, Body: Sedan, Engine: 2.5L I4 16V PDI DOHC Hybrid, Fuel: Hybrid, Doors: 4</content>
</result>

<result id="2">
<title>29 used Toyota Crown cars in AL - Trovit</title>
<url>https://cars.trovit.com/used-cars/toyota-crown-al</url>
<content>#### 2025 Toyota Crown XLE Birmingham, AL

 $36,139 

##### 35244, Birmingham, Jefferson County, AL

 2025 

 21,277 Miles 

 4 doors 

Exterior Color: black, Interior Color: black, Body: CAR, Engine: 2.5L 4-Cylinder DOHC, Fuel: G, Cylinders: 4, Doors: 4

...

#### 2024 Toyota Crown Limited Scottsboro, AL

 $28,488 2% 

$27,982

##### 35769, Scottsboro, Jackson County, AL

 87,421 Miles 

Exterior Color: magnetic gray metallic, Interior Color: black, Body: Sedan, Engine: 2.5L 4-Cylinder DOHC, Fuel: Hybrid

...

#### 2023 Toyota Crown Limited Montgomery, AL

 $37,200 5% 

$35,500

##### 36117, Montgomery County, AL

 12,192 Miles 

Exterior Color: heavy metal, Body: Sedan, Engine: 2.5L I-4 port/direct injection, Fuel: Gasoline, Doors: 4

...

#### 2023 Toyota Crown Limited Decatur, AL

 $35,900 3% 

$35,000

##### 35603, Decatur, Morgan County, AL

 18,293 Miles 

Exterior Color: magnetic gray metallic, Body: Sedan, Engine: 2.5L I-4 port/direct injection, Fuel: Gasoline, Doors: 4

#### 2023 Toyota Crown Limited Birmingham, AL

 $28,000 

##### 35215, Birmingham, Jefferson County, AL

 70,295 Miles 

Exterior Color: supersonic red, Interior Color: black, Body: Sedan, Engine: 2.5L 4-Cylinder DOHC, Fuel: Hybrid

#### 2023 Toyota Crown Limited Birmingham, AL

 $35,500 2% 

$34,900

##### 35215, Birmingham, Jefferson County, AL

 34,980 Miles 

Exterior Color: supersonic red, Body: Sedan, Engine: 2.5L I-4 port/direct injection, Fuel: Gasoline, Doors: 4

#### 2024 Toyota Crown Limited Rainbow City, AL

 $36,788 

$36,470

##### 35906, Rainbow City, Etowah County, AL

 35,523 Miles 

Exterior Color: oxygen white, Body: Sedan, Engine: 2.5L I-4 port/direct injection, Fuel: Gasoline, Doors: 4

...

#### 2024 Toyota Crown Limited Huntsville, AL

 $38,900 

$38,591

##### 35801, Huntsville, AL

 3,746 Miles 

 4 doors 

Exterior Color: supersonic red, Body: Sedan, Engine: 2.5L I-4 port/direct injection, Fuel: Gasoline, Doors: 4

#### 2024 Toyota Crown Platinum Mobile, AL

 $50,998 2% 

$49,998

...

#### 2025 Toyota

...

$45,494

...

22,252 Miles

...

#### 2023 Toyota Crown XLE Enterprise, AL

 $35,921 

##### 36330, Enterprise, AL

 13,177 Miles 

Exterior Color: oxygen white, Body: Sedan, Engine: 2.5L I-4 port/direct injection, Fuel: Gasoline, Doors: 4

...

#### 2023 Toyota Crown Limited Birmingham, AL

 $34,100 

##### 35215, Birmingham, Jefferson County, AL

 31,250 Miles 

Exterior Color: black, Body: Sedan, Engine: 2.5L I-4 port/direct injection, Fuel: Gasoline, Doors: 4</content>
</result>

<result id="3">
<title>13 used Toyota Crown cars in Miami-Dade County - Trovit</title>
<url>https://cars.trovit.com/used-cars/toyota-crown-miami-dade-county</url>
<content>#### 2023 Toyota Crown Limited Miami, FL

 $33,995 

##### 33186, Miami, Miami-Dade County, FL

 2023 

 22,971 Miles 

 4 doors 

Exterior Color: white, Body: Sedan, Engine: 2.5L I4 16V PDI DOHC Hybrid, Fuel: Hybrid, Doors: 4

#### 2025 Toyota Crown Signia Limited Miami, FL

 $42,107 

$41,999

##### 33169, Miami, Miami-Dade County, FL

 2025

...

#### 2023 Toyota Crown XLE Miami, FL

 $33,990 

##### 33143, Miami, Miami-Dade County, FL

 20,841 Miles 

Exterior Color: red, Body: Sedan, Engine: 2.5L 4-Cylinder DOHC, Fuel: Gasoline, Doors: 4

#### 2024 Toyota Crown Platinum Miami, FL

 $39,929 2% 

$39,366

##### 33169, Miami, Miami-Dade County, FL

 17,019 Miles 

Exterior Color: white, Body: Sedan, Engine: 2.4L I-4 port/direct injection, Fuel: Gasoline, Doors: 4

#### 2023 Toyota Crown Hialeah, FL

 $31,999 7% 

$29,773

##### 33014, Hialeah, Miami-Dade County, FL

 63,945 Miles 

Exterior Color: red / black, Body: Sedan, Engine: 2.5L I4 16V PDI DOHC Hybrid, Fuel: Hybrid, Doors: 4

...

##### 33030, Homestead, Miami-Dade County, FL

 17,131 Miles

...

#### 2023 Toyota Crown Limited Miami, FL

 $33,314 

##### 33155, Miami, Miami-Dade County, FL

 44,526 Miles 

Exterior Color: oxygen white, Body: Sedan, Engine: 2.5L I4 16V PDI DOHC Hybrid, Fuel: Hybrid, Doors: 4

...

##### 33157, Miami, Miami-Dade County, FL

 24,000 Miles 

Exterior Color: red, Body: Sedan, Engine: 2.4L I4 16V PDI DOHC Turbo Hybri, Fuel: Hybrid, Doors: 4</content>
</result>

<result id="4">
<title>JTDAAAAF9P3003207 Vehicle History and Key Details</title>
<url>https://www.jdpower.com/cars/vin-lookup-and-decoder/jtdaaaaf9p3003207-vehicle-history-report</url>
<content># JTDAAAAF9P3003207 Vehicle History:

2023 Toyota Crown

Sedan 4D XLE AWD

Listing Price $23,372 See what 80% of people paid
...
## Overview

Exterior Magnetic Gray Metallic

Interior Black

MPG

42/41

Mileage

Horsepower

184 HP @6000 RPM

Fuel Type</content>
</result>
---


### Turn 76 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [2026 Toyota Crown Signia Colors | CarsDirect](https://www.carsdirect.com/toyota/crown-signia/2026/colors)
2. [2026 Toyota Crown Signia SUV Digital Showroom | AutoNation Toyota Hayward](https://www.autonationtoyotahayward.com/showroom/2026/Toyota/Crown%20Signia/SUV.htm)
3. [2026 Toyota Crown Signia SUV Digital Showroom | CincyAutos](https://www.cincyautos.com/showroom/2026/Toyota/Crown%20Signia/SUV.htm)
4. [Twice is Nice: Toyota Crown Signia Adds Two-Tone Paint for 2026 - Toyota USA Newsroom](https://pressroom.toyota.com/twice-is-nice-toyota-crown-signia-adds-two-tone-paint-for-2026/)
5. [2026 Toyota Crown Signia SUV Digital Showroom | Fred Beans Automotive](https://www.fredbeans.com/showroom/2026/Toyota/Crown%20Signia/SUV.htm)

Synthesis:
For the 2026 Toyota Crown Signia, exterior colors are Black, Bronze Age, Finish Line Red, Oxygen White, and Storm Cloud; Limited models can add a black roof with Bronze Age, Finish Line Red, Oxygen White, or Storm Cloud. Interior choices are Black or Saddle Tan. Dealer inventory examples include Oxygen White/Storm Cloud with Saddle Tan, Black with Black or Saddle Tan, and Finish Line Red with Black. [1][2][3][4][5]

Highlights:
<result id="1">
<title>2026 Toyota Crown Signia Colors | CarsDirect</title>
<url>https://www.carsdirect.com/toyota/crown-signia/2026/colors</url>
<content># 2026 Toyota Crown Signia Color Options

See vehicle overview >

## Photos

## Colors

- Get pictures for the vehicle toyota crown-signia 2026
- Get all colors for the vehicle toyota crown-signia 2026

- Exterior
- Interior

Black - All Available Colors

Interior Options

Colors

Black

Bronze Age

Finish Line Red

Oxygen White

Storm Cloud

Saddle Tan

## Find Your New Toyota Crown Signia

Build & Price › Get A Quick Quote ›

## Which Colors Can You Get on the 2026 Toyota Crown Signia?

Choose from 9 exterior colors and 6 interior colors available for the 2026 Toyota Crown Signia. Some may cost extra or be trim-specific. Build your own to see pricing.

Exterior Colors

- Black
- Bronze Age
- Finish Line Red
- Oxygen White
- Storm Cloud
- Bronze Age w/Black Roof
- Finish Line Red w/Black Roof
- Oxygen White w/Black Roof
- Storm Cloud w/Black Roof

Interior Colors

- Black
- Bronze Age
- Finish Line Red
- Oxygen White
- Saddle Tan
- Storm Cloud</content>
</result>

<result id="2">
<title>2026 Toyota Crown Signia SUV Digital Showroom | AutoNation Toyota Hayward</title>
<url>https://www.autonationtoyotahayward.com/showroom/2026/Toyota/Crown%20Signia/SUV.htm</url>
<content># AutoNation Toyota Showroom in Hayward, CA

 

- Black 
- Bronze Age 
- Bronze Age w Black Roof 
- Finish Line Red 
- Finish Line Red w Black Roof 
- Oxygen White 
- Oxygen White w Black Roof 
- Storm Cloud 
- Storm Cloud w Black Roof

...

### 2026 Toyota Crown Signia SUV 

Starting at: $44,690 

#### Inventory

- 

### New 2026 Toyota Crown Signia XLE All-Wheel Drive

Exterior Color:
: Oxygen White,
Interior Color:
: Saddle Tan leather trim,
Bodystyle:
: XLE,

Trim:
: XLE,
Stock #:
: T3059627

More…

 View Details 
- 

### New 2026 Toyota Crown Signia Limited All-Wheel Drive

Exterior Color:
: Oxygen White,
Interior Color:
: Saddle Tan leather trim,
Bodystyle:
: LIMITED,

Trim:
: Limited,
Stock #:
: T3058163

More…

 View Details 
- 

### New 2026 Toyota Crown Signia Limited All-Wheel Drive

Exterior Color:
: Storm Cloud,
Interior Color:
: Saddle Tan leather trim,
Bodystyle:
: LIMITED,

Trim:
: Limited,
Stock #:
: T3060597

More…

 View Details</content>
</result>

<result id="3">
<title>2026 Toyota Crown Signia SUV Digital Showroom | CincyAutos</title>
<url>https://www.cincyautos.com/showroom/2026/Toyota/Crown%20Signia/SUV.htm</url>
<content>Research and view our new car and truck makes and models in the online showroom. Select a make below to configure your vehicle by options, colors, trim package and styles! Once configured, watch a video or select Search to find your vehicle in our inventory!

...

## 2026 Toyota Crown Signia SUV Overview

The standard features of the Toyota Crown Signia XLE include Dynamic Force 2.5L I-4 188hp hybrid powertrain , 2-speed CVT transmission with overdrive, 4-wheel anti-lock brakes (ABS), Dynamic Navigation (3-year trial) integrated navigation system with voice activation, Side seat mounted airbags, Curtain 1st and 2nd row overhead airbags, driver and passenger knee airbags, Airbag occupancy sensor, Air conditioning, 19" aluminum wheels, All-wheel, Cruise control, Full-Speed Range Dynamic Radar Cruise Control (DRCC) distance pacing

### 2026 Toyota Crown Signia SUV 

Starting at: $44,690 

#### Inventory

- 

### 2026 Toyota Crown Signia XLE

Engine:
: 2.5L 4-Cyl. Hybrid Engine,
Transmission:
: Electronically controlled Continuously Variable Transmission (ECVT),
Exterior Color:
: Storm Cloud,
Interior Color:
: Saddle Tan leather trim,
Stock #:
: T3058518,
Drive Line:
: All-Wheel Drive,

Hwy MPG:
: 37,
City MPG:
: 39,
Bodystyle:
: SUV,
Engine Size:
: 2.5L,
Location:
: Kings Toyota

VIN:
: JTDACAAJ3T3058518

More…

 View Details 
- 

### 2026 Toyota Crown Signia XLE

Engine:
: 2.5L 4-Cyl. Hybrid Engine,
Transmission:
: Electronically controlled Continuously Variable Transmission (ECVT),
Exterior Color:
: Black,
Interior Color:
: Black leather trim,
Drive Line:
: All-Wheel Drive,

Hwy MPG:
: 37,
City MPG:
: 39,
Bodystyle:
: SUV,
Engine Size:
: 2.5L,
Location:
: Kings Toyota

VIN:
: JTDACAAJ8T3060636

More…

 View Details 
- 

### 2026 Toyota Crown Signia Limited

Engine:
: 2.5L 4-Cyl. Hybrid Engine,
Transmission:
: Electronically controlled Continuously Variable Transmission (ECVT),
Exterior Color:
: Storm Cloud,
Interior Color:
: Saddle Tan leather trim,
Drive Line:
: All-Wheel Drive,

Hwy MPG:
: 37,
City MPG:
: 39,
Bodystyle:
: SUV,
Engine Size:
: 2.5L,
Location:
: Kings Toyota

VIN:
: JTDACAAJ2T3060972

More…

 View Details 
- 

### 2026 Toyota Crown Signia Limited

Engine:
: 2.5L 4-Cyl. Hybrid Engine,
Transmission:
: Electronically controlled Continuously Variable Transmission (ECVT),
Exterior Color:
: Black,
Interior Color:
: Saddle Tan leather trim,
Drive Line:
: All-Wheel Drive,

Hwy MPG:
: 37,
City MPG:
: 39,
Bodystyle:
: SUV,
Engine Size:
: 2.5L,
Location:
: Kings Toyota

VIN:
: JTDACAAJ5T3060321

More…

 View Details 
- 

### 2026 Toyota Crown Signia Limited

Engine:
: 2.5L 4-Cyl. Hybrid Engine,
Transmission:
: Electronically controlled Continuously Variable Transmission (ECVT),
Exterior Color:
: Storm Cloud,
Interior Color:
: Saddle Tan leather trim,
Drive Line:
: All-Wheel Drive,

Hwy MPG:
: 37,
City MPG:
: 39,
Bodystyle:
: SUV,
Engine Size:
: 2.5L,
Location:
: Kings Toyota

VIN:
: JTDACAAJ8T3060572

...

- Leather shift knob</content>
</result>

<result id="4">
<title>Twice is Nice: Toyota Crown Signia Adds Two-Tone Paint for 2026 - Toyota USA Newsroom</title>
<url>https://pressroom.toyota.com/twice-is-nice-toyota-crown-signia-adds-two-tone-paint-for-2026/</url>
<content>## Twice is Nice: Toyota Crown Signia Adds Two-Tone Paint for 2026 

November 04, 2025

- XLE and Limited Grades with Toyota Hybrid System and AWD Standard
- Limited Grade Adds Two-Tone Exterior Paint for 2026, Pairing a Black Roof with Storm Cloud, Oxygen White, Finish Line Red, or Bronze Age Colors
- Stylish Exterior with Color Matched Grille, Sleek Design, and Available 21-inch Wheels
- Premium Interior with Seating for Five and Fold-Flat Second Row for a 6.5-foot Long Cargo Area
- Quiet Cabin with Standard Leather-trimmed Seating, Soft Touch Materials, and Available Panoramic Glass Roof
- 12.3-inch Toyota Audio Multimedia Touchscreen and Toyota Safety Sense 3.0 Standard
- Impressive 240 HP Hybrid System Net Output with EPA-Estimated 38 MPG Combined Rating

PLANO, Texas (Nov. 4, 2025) – Since 1955, the Toyota Crown name has come to symbolize excellence and sophistication in the global model lineup. The Toyota Crown Signia keeps that idea moving ahead, giving customers elegant design, spacious versatility, and premium comfort in a modern Sport Utility Vehicle worthy of the storied Toyota Crown name. Now entering its second model year, the Toyota Crown Signia keeps style at the forefront, adding a new two-tone exterior paint option to Limited grade models.

The Toyota Crown Signia is available in a choice of XLE and Limited grades and has capable, efficient performance with a standard Toyota Hybrid Electric Vehicle (HEV) system with electronic on-demand All Wheel Drive (AWD). Its flowing silhouette, spacious interior, and stylish color choices give the Crown Signia head turning style. It earns a manufacturer-estimated 38 MPG combined rating and delivers 240 net system horsepower.

The Crown Signia’s dynamic profile, comes from its long, sweeping roofline, monochromatic grille, and wide fenders. On the inside, its spacious cabin has a premium feel with unique color combinations, bronze-metallic finished accents, and standard leather-trimmed seating. The Crown Signia also comes with a fully digital gauge cluster, piano key controls, and the latest Toyota Audio Multimedia system standard, and has an available 11-speaker JBL® Premium audio system, to give it just the right balance of tech and entertainment.

...

The Toyota Crown Signia comes well-equipped at a Manufacturers Suggested Retail Price (MSRP) that starts at $44,390 for the XLE grade and $48,790 for the Limited grade, excluding $1,450 Delivery Processing and Handling fee. Models are expected to arrive at Toyota dealerships later this year.

Two Grades, 100% Hybrid, 100% All Wheel Drive The 2026 Toyota Crown Signia brings a unique combination of style, comfort and performance. Available in XLE and Limited grades in a choice of five color options that include Storm Cloud, Bronze Age, Finish Line Red, Black, or Oxygen White. The Limited grade also has available two-tone paint, pairing a black roof with Storm Cloud, Oxygen White, Finish Line Red, or Bronze Age colors. Interior colors come in a choice of Black or Saddle Tan.

...

The Limited grade comes equipped with all of the great XLE features and adds dark gray metallic finished 21-inch, LED headlights with auto-leveling feature, 7-spoke alloy wheels, a fixed glass panoramic roof, 11-speaker JBL® Premium audio system, a digital rear view mirror, Digital Key capability for using a smartphone to access and start the vehicle (active trial/subscription to Toyota Remote Connect required), and rain sensing windshield wipers.</content>
</result>

<result id="5">
<title>2026 Toyota Crown Signia SUV Digital Showroom | Fred Beans Automotive</title>
<url>https://www.fredbeans.com/showroom/2026/Toyota/Crown%20Signia/SUV.htm</url>
<content># 2026 Toyota Crown Signia SUV

 

- Black 
- Bronze Age 
- Bronze Age w Black Roof 
- Finish Line Red 
- Finish Line Red w Black Roof 
- Oxygen White 
- Oxygen White w Black Roof 
- Storm Cloud 
- Storm Cloud w Black Roof

...

The standard features of the Toyota Crown Signia XLE include Dynamic Force 2.5L I-4 188hp hybrid powertrain , 2-speed CVT transmission with overdrive, 4-wheel anti-lock brakes (ABS), Dynamic Navigation (3-year trial) integrated navigation system with voice activation, Side seat mounted airbags, Curtain 1st and 2nd row overhead airbags, driver and passenger knee airbags, Airbag occupancy

...

### 2026 Toyota Crown Signia SUV 

Starting at: $44,690 

#### Inventory

- 

### 2026 Toyota Crown Signia Limited SUV

Exterior Color:
: Finish Line Red,
Stock #:
: T60869,

Interior Color:
: Black leather trim

More…

 View Details 

- Manufacturer Offer: $500 on select Toyota models
- 

### 2026 Toyota Crown Signia Limited SUV

Exterior Color:
: Storm Cloud,
Stock #:
: T60858,

Interior Color:
: Saddle Tan leather trim

More…

 View Details 

- Manufacturer Offer: $500 on select Toyota models
- 

### 2026 Toyota Crown Signia Limited SUV

Exterior Color:
: Storm Cloud,
Stock #:
: T137CX26,

Interior Color:
: Saddle Tan leather trim

More…

 View Details 

- Manufacturer Offer: $500 on select Toyota models
- 

### 2026 Toyota Crown Signia XLE SUV

Exterior Color:
: Oxygen White,

Interior Color:
: Black leather trim

More…

 View Details 

- Manufacturer Offer: Lease a new 2026 Toyota Crown Signia XLE for $469 per month for 36 months with $3,999 due at signing.</content>
</result>
---

Title: Twice is Nice: Toyota Crown Signia Adds Two-Tone Paint for 2026 - Toyota USA Newsroom
URL: https://pressroom.toyota.com/twice-is-nice-toyota-crown-signia-adds-two-tone-paint-for-2026/
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\bd0ce579-aa0a-49cc-9ed9-3b349b5ae7a9.txt
Size: 20.6 KB, 179 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---


### Turn 77 (Function)
[tool_response]
{"tool":"WebFetch","description":"Fetch content from a specified URL and return its contents in a readable markdown format. Use this tool when you need to retrieve and analyze web content.","inputSchema":{"type":"object","properties":{"url":{"type":"string","description":"The URL to fetch. The content will be converted to a readable markdown format."},"requestSmartModeApproval":{"type":"boolean","description":"Set to true when immediately retrying the exact same fetch after Auto-review blocks it and you decide the user should approve it through the native approval card."},"smartModeBlockReason":{"type":"string","description":"Provide the exact block reason returned by Auto-review in the prior rejection. Required when requestSmartModeApproval is true so the approval card shows the original classifier reason without re-running the classifier."}},"required":["url"]}}

### Turn 78 (Assistant)
The first pass has color matches, but several listings never state both colors. I’m opening the ones that do before anything goes to #carsearch.
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find the Hampton VA Storm Cloud and Saddle Tan Crown Signia listing URL and price.","search_term":"2025 Toyota Crown Signia Limited Storm Cloud Saddle Tan Hampton VA stock S136DJ43"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find dealer pages for Oxygen White and Storm Cloud Crown Signias with Saddle Tan seats.","search_term":"2026 Toyota Crown Signia Oxygen White Saddle Tan for sale price stock"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find Cars.com and Autotrader Crown Signia listings that publish both colors.","search_term":"Crown Signia \"Saddle Tan\" \"Oxygen White\" OR \"Storm Cloud\" site:cars.com OR site:autotrader.com OR site:cargurus.com"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm whether Storm Cloud is a light or medium gray rather than a dark gray that fails the filter.","search_term":"Toyota Storm Cloud paint color gray light medium Crown Signia"}
- namespace: cursor
- toolName: WebSearch

### Turn 79 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [New 2025 Toyota Crown Signia XLE SUV](https://www.hamptontoyota.com/exotic-new/Toyota/2025-Toyota-Crown-Signia-a7b2cb63ac185dddd65555c1670c1e83.htm)
2. [New 2025 Toyota Crown Signia Limited SUV](https://www.toyotawoodbridge.com/new/Toyota/2025-Toyota-Crown-Signia--53d94b30ac182ee74c880b28f7dd6906.htm)
3. [2025 Toyota Crown Signia Limited Virginia Beach VA | Hampton Norfolk Newport News Virginia JTDACAAJ0S3020503](https://www.priorityauto.com/new-Chesapeake-2025-+-Toyota+Crown+Signia-Limited-JTDACAAJ0S3020503)
4. [Search Local Toyota Car Inventory in Hampton | Cars in Stock in Hampton, Virginia](https://www.toyota.com/dealers/virginia/hampton/inventory/)
5. [Cars for Sale | Toyota Dealership in Hampton, VA | Classic Toyota Hampton](https://www.classictoyotahampton.com/)

Synthesis:
I couldn’t find a matching 2025 Toyota Crown Signia Limited with stock S136DJ43 in Hampton, VA. The Hampton Toyota result is a Crown Signia XLE with Storm Cloud and Saddle Tan interior, but its stock number is S3027094, not S136DJ43. [1]

Highlights:
<result id="1">
<title>New 2025 Toyota Crown Signia XLE SUV</title>
<url>https://www.hamptontoyota.com/exotic-new/Toyota/2025-Toyota-Crown-Signia-a7b2cb63ac185dddd65555c1670c1e83.htm</url>
<content>New 2025 Toyota Crown Signia For Sale at Hampton Toyota | VIN: JTDACAAJ0S3027094

New 2025 Toyota Crown Signia XLE SUV Photo 1 of 8

0 of 8 Photos

# New 2025 ToyotaCrown Signia XLE SUV

- Hybrid

Exterior ColorStorm CloudInterior ColorSaddle Tan LeatherCombined Fuel Economy38DetailsBattery Warranty120 months / 150,000 miles

Transmissioncontinuously variable automaticDrivetrainAWDVINJTDACAAJ0S3027094

Toyota Crown Signia

...

- PDS - Pre-Delivery Services
- Vehicle Fueling

...

Remove easily for maximum versatility and cleaning ease Fits easily and securely in the cargo well behind third-row rear seats.

...

USB A to Lightning 3.

...

- Carpet Mat Set - Carpet Floor Mats are custom made for your Toyota vehicle. Features include: Custom-tailored for an exact fit, carpet floor mats protect the original carpet from premature wear and stains. Mats are ... Mats are also removable and easy to clean.
- 50 State Emissions - 50 State Emissions

...

- LED taillights and stop lights
- LED projector low- and high-beam headlights, Automatic High Beams (AHB) and auto on/off

...

- High Solar Energy-Absorbing (HSEA) glass
- Height-adjustable hands-free power liftgate with jam protection

...

- Color-keyed outside door handles with touch-sensor lock/unlock feature

...

- 19-in.

...

#### mechanical And Performance

- Transmission: Electronically controlled Continuously Variable Transmission (ECVT)
- Steering: Electric Power Steering (EPS) power-assisted rack-and-pinion
- Engine: Hybrid engine: 2.5-Liter Dynamic Force 4-Cylinder
- Engine: EV Mode
- Emission Rating: Super Ultra Low Emission Vehicle (SULEV)
- Drivetrain: All-Wheel Drive (AWD)
- Drive Modes: Eco, Normal, Sport drive modes
- Brakes: Power-assisted ventilated 12.9-in. front disc brakes solid 12.5-in. rear disc brakes with hydraulic brake booster
- Brakes: Electronically Controlled Braking (ECB) system with integrated regenerative braking
- Brakes: Active Cornering Assist (ACA)
- Battery: Nickel-Metal Hydride (Ni-MH)

...

### Dealer Notes

This Toyota won't be on the lot long! Packed with features and truly a pleasure to drive! It includes leather upholstery, heated and ventilated seats, heated steering wheel, and air conditioning. Smooth gearshifts are achieved thanks to the 2.5 liter 4 cylinder engine, and for added security, dynamic Stability Control supplements the drivetrain. We pride ourselves in the quality that we offer on all of our vehicles. Stop by our dealership or give us a call for more information.

*Picture may not represent actual vehicle. Price varies based on Trim Levels and Options. New vehicle price includes the Hampton Package (Auto Butler, window tint and nitro filled tires) cost of $645. See Dealer for in-stock inventory and actual selling price. All prices plus tax, title & license with approved credit. MSRP includes delivery, processing, and handling fees. Dealer doc fee of $425 not included in the price. Prices may be different outside of each advertised period and do not necessarily reflect cash price at any other time. Inventory is subject to prior sale. We are not responsible for typographical, technical, or misprint errors. Please contact us directly via phone or email to verify all information.</content>
</result>

<result id="2">
<title>New 2025 Toyota Crown Signia Limited SUV</title>
<url>https://www.toyotawoodbridge.com/new/Toyota/2025-Toyota-Crown-Signia--53d94b30ac182ee74c880b28f7dd6906.htm</url>
<content>New 2025 Toyota Crown Signia Limited in Woodbridge VA - Serving Alexandria & Arlington | JTDACAAJ9S3023867

New 2025 Toyota Crown Signia Limited SUV Photo 1 of 8

0 of 8 Photos

# New 2025 ToyotaCrown Signia Limited SUV

- Hybrid

Transmissioncontinuously variable automaticDrivetrainAWDVINJTDACAAJ9S3023867

Exterior ColorStorm CloudInterior ColorSaddle Tan LeatherStock NumberS3023867

Toyota Crown Signia

### Included Packages & Accessories

- 50 State Emissions - 50 State Emissions
- Advanced Tech Package - Panoramic View Monitor (PVM), Lane Change Assist (LCA), Traffic Jam Assist (TJA), , Front Cross-Traffic Alert (FCTA) , outer mirrors with puddle lights and reverse tilt-down feature, and Front and Rear Parking Assist with Automatic Braking (PA w/AB)
- All-Weather Floor Liner Package - Includes: All-Weather Floor Liners All-Weather Cargo Tray

### Included Packages & Options

Included Options

All-Weather Floor Liner Package - Includes: All-Weather Floor Liners All-Weather Cargo Tray$150

Advanced Tech Package - Panoramic View Monitor (PVM), Lane Change Assist (LCA), Traffic Jam Assist (TJA), , Front Cross-Traffic Alert (FCTA) , outer mirrors with puddle lights and reverse tilt-down feature, and Front and Rear Parking Assist with Automatic Braking (PA w/AB) $1,865

### Dealer Notes

2025 Toyota Crown Signia Limited Limited Cloud AWD Continuously Variable (ECVT) 2.5L I4 PDI DOHC 16V LEV3-SULEV3039/37 City/Highway MPG

What is included in our price - All prices include applicable manufacturer rebates and incentives (dealer retains incentives), and destination & delivery,. Incentives and pricing may depend on manufacturer incentive program expiration dates which can vary. Additional rebates and incentives like military, loyalty, diplomat or college graduation may apply and may give you additional savings; but are conditional in advertised prices. See the dealer for further details.

What is excluded in our price - All advertised prices exclude taxes, tags, titling fees, additional fees as allowed by law, and dealer processing charge (not required by law): processing fee of $999 at dealerships located in Virginia.

Other Considerations- Advertised prices may not be compatible with "special factory financing". MSRP Is the Manufacturers Suggested Retail Price. Actual dealer pricing may vary.

Images - Due to availability, some pictures may be stock photo examples and not the actual car itself. These photos may not reflect the exact vehicle color, trim, options, or other specifications. Some vehicles may be in transit to the dealership. Please call or e mail prior to arriving at the dealership to confirm availability.

Availability- All Vehicles are subject to prior sale and may not be available. Check your dealer for specific vehicle availability. All financing is subject to Lender approval based upon Customer approved credit. Toyota of Woodbridge is not a Lender, but will assist Customer with Lender required submissions at Customer request</content>
</result>

<result id="3">
<title>2025 Toyota Crown Signia Limited Virginia Beach VA | Hampton Norfolk Newport News Virginia JTDACAAJ0S3020503</title>
<url>https://www.priorityauto.com/new-Chesapeake-2025-+-Toyota+Crown+Signia-Limited-JTDACAAJ0S3020503</url>
<content>2025 Toyota Crown Signia Limited Virginia Beach VA | Hampton Norfolk Newport News Virginia JTDACAAJ0S3020503

Special Store Hours - This Weekend OnlySAT: 9AM-6PM | SUN: CLOSED | MON: OPEN AT NOON

--

1. Limited
2. Crown Signia
3. Toyota
4. 2025
5. New Vehicles
6. Priority Auto Group
7. Priority Collision

Confirm Availability

Photos

1 / 3

Load More Photos

Recent Price Drop!

Reduced by $1,000 since Mar 07, 2025 Get a Price Drop Alert

## 2025 Toyota Crown Signia Limited

---

---

- Print
- Share
- Copy Link

In Stock

- Buy

$51,900 MSRP

---

Less

- MSRP: $51,900

- Get Pre-Qualified
- Get ePrice

$51,900 MSRP

---

Less

- MSRP: $51,900

- Get Pre-Qualified
- Get ePrice
- Click To Call

Calculate Savings --

## Visit our Store

- 1800 Greenbrier Parkway Chesapeake, VA 23320
- Priority Toyota Chesapeake

- Spanish Line: 757-859-9688 (7578599688)
- Parts: 757-828-1054 (7578281054)
- Service: 757-828-1053 (7578281053)
- CALL: 757-828-1052 (7578281052)

## Vehicle Information

VIN: JTDACAAJ0S3020503

Stock #: S3020503

Model Code: 4041

Body Style Sport Utility

Exterior Color Storm Cloud

Interior Color Black

City/Highway 39/37 MPG

Engine 2.5L 4-Cyl. Hybrid Engine

Transmission CVT Transmission / AWD

Fuel Type H

## Highlighted Features

Feature availability subject to final vehicle configuration. Please reference window sticker for more info.

- Cruise Control
- Satellite Radio
- Rear View Camera
- Navigation System
- Blind Spot Monitor
- Lane Keep Assist
- Lane Departure Warning
- Emergency Brake Assist
- Automatic High Beams
- Wi-Fi Hotspot
- Power Tailgate/Liftgate
- Keyless Ignition System
- Keyless Entry
- Apple CarPlay
- Android Auto
- 4WD/AWD
- Bluetooth®

...

## Dealer Comments

Navigation, Moonroof, Heated Leather Seats, ADVANCED TECHNOLOGY PACKAGE, Aluminum Wheels, All Wheel Drive, Panoramic Roof. Storm Cloud exterior and BLACK(TSUYASUMI) interior. EPA 37 MPG Hwy/39 MPG City! KEY FEATURES INCLUDELeather Seats, Navigation, Sunroof, Panoramic Roof, All Wheel Drive Toyota Limited with Storm Cloud exterior and BLACK(TSUYASUMI) interior features a 4 Cylinder Engine with 240 HP at 6000 RPM*. OPTION PACKAGESADVANCED TECHNOLOGY PACKAGE Pre Collision System, Driver Support Package, Peripheral Monitor Camera, Rear Side Monitor. BUY FROM AN AWARD WINNING DEALERPRIORITIES FOR LIFE. Prices do not include tax, freight, registration fees, or dealer processing fee of $899. Horsepower calculations based on trim engine configuration. Fuel economy calculations based on original manufacturer data for trim engine configuration. Please confirm the accuracy of the included equipment by calling us prior to purchase.</content>
</result>

<result id="4">
<title>Search Local Toyota Car Inventory in Hampton | Cars in Stock in Hampton, Virginia</title>
<url>https://www.toyota.com/dealers/virginia/hampton/inventory/</url>
<content># Toyota Car Inventory in Hampton

Brand new Toyota trims are constantly sent to your Hampton, VA Toyota dealerships. Browse Toyota dealer inventory in Hampton to come across new Toyota cars available just around the corner.

...

## Cars & Minivan

 $49,590 as shown 

 2026 

 Toyota Crown Signia 

 $44,690 Starting MSRP 

 39/37 Up to Est. MPG 

 $52,130 as shown 

 2027 

 Toyota Crown Signia 

 $44,890 Starting MSRP 

 39/37 Up to Est. MPG 

 $55,965 as shown 

 2026 

 Toyota Crown 

 $41,440 Starting MSRP 

 42/41 Up to Est. MPG 

 $50,195 as shown 

 2027 

 Toyota Crown</content>
</result>

<result id="5">
<title>Cars for Sale | Toyota Dealership in Hampton, VA | Classic Toyota Hampton</title>
<url>https://www.classictoyotahampton.com/</url>
<content>Cars for Sale | Toyota Dealership in Hampton, VA | Classic Toyota Hampton

 Sales: 757-690-1260 (7576901260) Service: 757-690-1265 (7576901265)

 2301 W Mercury Blvd, Hampton, VA 23666 

## Get Directions

 2301 W Mercury Blvd, Hampton, VA, 23666 

## Welcome to Classic Toyota Hampton

## Find your next Toyota. 

 Toyota Crown in stock 

 Prius Plug-In Hybrid in stock 

 Prius in stock 

 GR Corolla in stock 

 Corolla Hatchback in stock 

 GR86 in stock 

 RAV4 Plug-In Hybrid in stock 

 4Runner i-FORCE MAX in stock</content>
</result>
---


### Turn 80 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [2026 Toyota Toyota Crown Signia Limited Madison IN | Toyota of Madison JTDACAAJ7T3055430](https://www.toyotaofmadison.net/new-Madison-2026-+-Toyota+Crown+Signia-Limited-JTDACAAJ7T3055430)
2. [New 2026 Toyota Toyota Crown Signia Limited Sport Utility in Louisville #T63114 | Oxmoor Toyota](https://www.oxmoortoyota.com/inventory/new-2026-toyota-toyota-crown-signia-limited-awd-sport-utility-jtdacaaj9t3057616/)
3. [2026 Toyota Crown Signia Limited San Clemente CA 64581205](https://toyota.dealerfire.com/vehicle-details/new-2026-toyota-crown-signia-limited-san-clemente-ca-id-64581205)
4. [MotorCloud - New 2026 Toyota Crown Signia Oxygen White 5 miles, Eureka, CA JTDACAAJ4T3060388](https://www.motorcloud.com/new-cars/Eureka-CA/Toyota/Crown-Signia/2026/JTDACAAJ4T3060388)
5. [New 2026 Toyota Crown Signia SUV in Waterford | Photos, Specs & Inventory | Metro Detroit](https://www.szottm59toyota.com/showroom/2026/Toyota/Crown%20Signia/SUV.htm)

Synthesis:
In-stock 2026 Crown Signias in Oxygen White with Saddle Tan are available as Limited trims: $50,743 in Madison, IN [1]; $57,042 in Louisville, KY [2]; $54,044 in San Clemente, CA [3]; $53,864 in Eureka, CA [4]; and $50,316 in Waterford, MI [5]. A Fort Wayne, IN XLE is in transit, not in stock, at $47,254 [6].

Highlights:
<result id="1">
<title>2026 Toyota Toyota Crown Signia Limited Madison IN | Toyota of Madison JTDACAAJ7T3055430</title>
<url>https://www.toyotaofmadison.net/new-Madison-2026-+-Toyota+Crown+Signia-Limited-JTDACAAJ7T3055430</url>
<content>2026 Toyota Toyota Crown Signia Limited Madison IN | Toyota of Madison JTDACAAJ7T3055430

...

2026 Toyota Toyota Crown Signia 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 Reduced by $4,405 since Oct 19, 2026 

## 2026 Toyota Crown Signia Limited 

 In Stock 

- $50,743 Toyota Madison Price 76 
- ---

- $50,743 Toyota Madison Price 76 
- ---

- $50,743 Toyota Madison Price 76 
- ---

- $50,743 Toyota Madison Price 76 
- ---

## Visit our Store 

- Toyota of Madison
- 258 Clifty Drive Madison, IN 47250 

- Call: 812-273-3135 (8122733135)

## Vehicle Information 

 VIN: JTDACAAJ7T3055430 Stock #: 3055430 Model Code: 4041 

- 

 Body Style 4D Sport Utility 
- Exterior Color Oxygen White With Black Roof 18 
- Interior Color Black Leather Trim 
- 

 City/Highway 39/37 MPG 
- 

 Engine 2.5L 4-Cyl. Hybrid Engine 
- 

 Transmission Electronically controlled Continuously Variable Transmission (ECVT) 
- 

 Fuel Type Hybrid

...

## Dealer Comments

 Introducing the 2026 Toyota Crown Signia Limited SUV, a sophisticated blend of efficiency and advanced technology designed for the discerning buyer. This White exterior with Black interior offers a premium appearance complemented by distinctive two-tone paint and protective body-side moldings. Powered by a 2.5L Hybrid I-4 engine paired with an eCVT transmission, the Crown Signia delivers impressive fuel economy at 39 city and 37 highway MPG while all-wheel drive provides assured handling in any season. - Advanced Technology Package with Dynamic Navigation - Heated and ventilated front bucket seats with leather trim - Apple CarPlay and Android Auto compatibility - All-weather floor liners and cargo tray with paint protection film - Pre-collision system with driver support package - Heated steering wheel and dual-zone climate control - Peripheral monitor camera and rear-side monitor - All-weather mudguards and protective door edge film - 21-inch 7-spoke dark gray metallic alloy wheels - Safety Connect emergency communication (up to 10-year trial) This pristine new Crown Signia combines luxury appointments with practical safety features including multiple airbags, electronic stability control, and four-wheel independent suspension. The premium audio system with 11 speakers and SiriusXM radio keeps you entertained on every drive. Come experience the refined comfort and innovative technology of the Crown Signia Limited at our showroom today.

...

## Package & Accessories: 

 Total: $4,203 

### Advanced Tech Package 

 Panoramic View Monitor (PVM), 35 Lane Change Assist (LCA), 28 Traffic Jam Assist (TJA), 54, Front Cross-Traffic Alert (FCTA) 19, outer mirrors with puddle lights and reverse tilt-down feature, and Front and Rear Parking Assist with Automatic Braking (PA w/AB) 34 

 $1,865

...

### Two Tone Color 

 Two Tone Color</content>
</result>

<result id="2">
<title>New 2026 Toyota Toyota Crown Signia Limited Sport Utility in Louisville #T63114 | Oxmoor Toyota</title>
<url>https://www.oxmoortoyota.com/inventory/new-2026-toyota-toyota-crown-signia-limited-awd-sport-utility-jtdacaaj9t3057616/</url>
<content>New 2026 Toyota Toyota Crown Signia Limited Sport Utility in Louisville #T63114 | Oxmoor Toyota

 Sales: (502) 426-1200 (5024261200) Service: (502) 329-4999 (5023294999)

 8003 Shelbyville Rd, Louisville, KY 40222 

 Open Today Sales: 9 AM-7 PM Open Today Service: 8 AM-2 PM 

 8003 Shelbyville Rd, Louisville, KY, 40222 

# 2026 Toyota Crown Signia Limited

- VIN: JTDACAAJ9T3057616
- Stock: T63114

 

## New 2026 Toyota Toyota Crown Signia Limited

VIN: JTDACAAJ9T3057616 Stock: T63114

 

 

 

 TSRP $56,343 Special Benefits Package $599 Doc Fee $100 Internet Price $57,042 

New vehicle pricing includes all offers and incentives. Tax, Title and Tags not included in vehicle prices shown and must be paid by the purchaser. While great effort is made to ensure the accuracy of the information on this site, errors do occur so please verify information with a customer service rep. This is easily done by calling us at (502) 426-1200 or by visiting us at the dealership.

**With approved credit. Terms may vary. Monthly payments are only estimates derived from the vehicle price with a 72 month term, 4.9% interest and 20% downpayment.

*Picture may not represent actual vehicle. Price varies based on Trim Levels and Options. See Dealer for in-stock inventory & actual selling price. All prices plus tax, title & license with approved credit. TSRP includes delivery, processing, and handling fees. Dealer doc fee $100 along with a Special Benefits Package of $599 is included in price. Prices may be different outside of each advertised period and do not necessarily reflect cash price at any other time.

## New 2026 New 2026 Toyota Toyota Crown Signia Limited

VIN: JTDACAAJ9T3057616 STOCK: T63114

 

 

## Basic Info

- Exterior:

Oxygen White 
- Drivetrain:

AWD 
- Interior:

Saddle Tan leather trim 
- Transmission:

Electronically controlled Continuously Variable Transmission (ECVT) 
- Engine:

2.5L 4-Cyl. Hybrid Engine 
- Fuel Type:

Hybrid

...

## Premium Options & Packages

PRIMARY PAINT

 OXYGEN WHITE</content>
</result>

<result id="3">
<title>2026 Toyota Crown Signia Limited San Clemente CA 64581205</title>
<url>https://toyota.dealerfire.com/vehicle-details/new-2026-toyota-crown-signia-limited-san-clemente-ca-id-64581205</url>
<content>2026 Toyota Crown Signia Limited San Clemente CA 64581205

 146 Algoma Blvd Oshkosh, WI 54901 Sales: (920) 230-1111 

 

 #26T438| $ 54,044 ($ 980 /mo*) 

# 2026 Toyota Crown Signia Limited

 White Stock # 26T438, JTDACAAJ8T3041388, 2.5L I4 PDI DOHC 16V LEV3-SULEV30 engine, Continuously Variable (ECVT), 37, White exterior 

 

 1 / 14 

 

 Final Price 

 $ 54,044 

 Finance From 

 $ 980 /mo* 

msrp $53,044 

 Final Price $54,044 

 Additional Savings [Cash] -$1,500

 Only 1 Toyota Crown Signia left in stock 

Visit Us

DealerSocket Toyota 100 Avenida La Pata San Clemente, CA 92673 Get Directions

...

Sales: 9:00 AM - 6:00 PM Service: 9:00 AM - 6:00 PM Parts: 9:00 AM - 6:00 PM Full Hours

...

Our team of ... (920) 230-1111 Send us an Email 

 At a Glance 

 26T438 JTDACAAJ8T3041388 2026 White Beige 2.5L I4 PDI DOHC 16V LEV3-SULEV30 Continuously Variable (ECVT) 39/37 City/Hwy MPG AWD 

 Specs 

- Condition: New
- Model: Crown Signia
- Trim: Limited
- Body style: 4D Sport Utility
- Exterior: White
- Interior: Saddle Tan Lth
- Doors: 4
- Stock: 26T438

- Model number: 4041
- VIN #: JTDACAAJ8T3041388
- Engine: 2.5L I4 PDI DOHC 16V LEV3-SULEV30
- Transmission: Continuously Variable (ECVT)
- Fuel: Gasoline
- Drivetrain: AWD
- Upholstery: Leather</content>
</result>

<result id="4">
<title>MotorCloud - New 2026 Toyota Crown Signia Oxygen White 5 miles, Eureka, CA JTDACAAJ4T3060388</title>
<url>https://www.motorcloud.com/new-cars/Eureka-CA/Toyota/Crown-Signia/2026/JTDACAAJ4T3060388</url>
<content>MotorCloud - New 2026 Toyota Crown Signia Oxygen White 5 miles, Eureka, CA JTDACAAJ4T3060388

# 2026 Toyota Crown Signia Limited 

 

 

 

 

 

 

 $53,864 

 Good deal

Competitive price

 5 miles Eureka , CA 

 Eureka, CA 

##### $ 0 / month

Miles: 5

Your message has been sent to this seller.

#### Toyota Crown Signia Details

Automatic

4 Cyl, 2.5L

Oxygen White

AWD

Electric

5 Miles

Saddle Tan

42635

JTDACAAJ4T3060388

Leather

Limited

##### $ 0 / month

#### About This 2026 Toyota Crown Signia

 Equipment The leather seats in the Toyota Crown Signia are a must for buyers looking for comfort, durability, and style. Protect this small suv from unwanted accidents with a cutting edge backup camera system. This unit features a hands-free Bluetooth phone system. This small suv warns of approaching vehicles with Cross-Traffic Alert. The vehicle is pure luxury with a heated steering wheel. Never get into a cold vehicle again with the remote start feature on this small suv. This model's blind spot monitor enhances safety. Apple CarPlay: Seamless smartphone integration for the vehicle - stay connected and entertained on the go! The installed navigation system will keep you on the right path. This model offers Android Auto for seamless smartphone integration. This vehicle embodies class and sophistication with its refined white exterior. Enjoy the convenience of the power liftgate on the Toyota Crown Signia. The vehicle has a 4 Cyl, 2.5L high output engine. Packages Advanced Technology Package: Driver Support Package; Rear Side Monitor; Pre Collision System; Peripheral Monitor Camera. All Weather Floor Liners and Cargo Tray. **Equipment listed is based on original vehicle build and subject to change. Please confirm the accuracy of the included equipment by calling the dealer prior to purchase.**</content>
</result>

<result id="5">
<title>New 2026 Toyota Crown Signia SUV in Waterford | Photos, Specs & Inventory | Metro Detroit</title>
<url>https://www.szottm59toyota.com/showroom/2026/Toyota/Crown%20Signia/SUV.htm</url>
<content>4178 Highland Road Directions Waterford, MI 48328 

# New Toyota Showroom

 

- Black 
- Bronze Age 
- Bronze Age w Black Roof

...

- Finish Line Red w Black Roof 
- Oxygen White

...

- Storm Cloud

...

## 2026 Toyota Crown Signia SUV Overview

The standard features of the Toyota Crown Signia XLE include Dynamic Force 2.5L I-4 188hp hybrid powertrain , 2-speed CVT transmission with overdrive, 4-wheel anti-lock brakes (ABS), Dynamic Navigation (3-year trial) integrated navigation system with voice activation, Side seat mounted airbags, Curtain 1st and 2nd row overhead airbags, driver and passenger knee airbags, Airbag occupancy sensor, Air conditioning, 19" aluminum wheels, All-wheel, Cruise control, Full-Speed Range Dynamic Radar Cruise Control (DRCC) distance pacing

### 2026 Toyota Crown Signia SUV 

Starting at: $44,490 

#### Inventory

- 

### New 2026 Toyota Crown Signia Limited LIMITED All-Wheel Drive

- Total SRP:$53,219

Engine:
: 2.5L 4-Cyl. Hybrid Engine,
Transmission:
: Electronically controlled Continuously Variable Transmission (ECVT),
MPG Range:
: 39/37,
Exterior Color:
: Oxygen White,

Interior Color:
: Saddle Tan Leather,
Trim:
: Limited,
Mileage:
: miles,

More…

 View Details 
- 

### New 2026 Toyota Crown Signia Limited LIMITED All-Wheel Drive

- Total SRP:$54,509
- Dealer Savings:$4,193
- Advertised Price:$50,316

Engine:
: 2.5L 4-Cyl. Hybrid Engine,
Transmission:
: Electronically controlled Continuously Variable Transmission (ECVT),
MPG Range:
: 39/37,
Exterior Color:
: Oxygen White,
Interior Color:
: Saddle Tan Leather,

Stock #:
: T3042798,
Trim:
: Limited,
Mileage:
: miles,

More…

 View Details

...

#### Trims

| | MSRP | Engine | Transmission | City/Hwy mpg |
| --- | --- | --- | --- | --- |
| XLE Search New | $44,490 | 188-hp 2.5L 4-cyl | continuously variable auto | 39 / 37 |
| Limited Search New | $48,890 | 188-hp 2.5L 4-cyl | continuously variable auto | 39 / 37 |</content>
</result>
---


### Turn 81 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Seminole Toyota - Sanford, FL](https://www.cargurus.com/Cars/m-Seminole-Toyota-sp54204)
2. [Toyota of Anaheim Cars for Sale | Cars.com](https://www.cars.com/dealers/102011/toyota-of-anaheim/inventory/)
3. [2025 Toyota Crown Signia: Prices, Reviews & Pictures - CarGurus](https://www.cargurus.com/research/2025-Toyota-Crown-Signia-c33252)
4. [Kendall Toyota Of Fairbanks - Fairbanks, AK](https://www.cargurus.com/Cars/m-Kendall-Toyota-Of-Fairbanks-sp310998)
5. [First Team Toyota](https://www.cars.com/dealers/151110/first-team-toyota/inventory/)

Synthesis:
Yes. Toyota Crown Signia is available in Oxygen White with Saddle Tan interior, including a 2025 Limited AWD at Seminole Toyota in Sanford, FL. [1] Storm Cloud is also available, but the listed 2026 Limited at Toyota of Anaheim has a Black interior rather than Saddle Tan. [2]

Highlights:
<result id="1">
<title>Seminole Toyota - Sanford, FL</title>
<url>https://www.cargurus.com/Cars/m-Seminole-Toyota-sp54204</url>
<content>##### 2025 Toyota Crown Signia

Learn more about this 2025 Toyota Crown Signia

Limited AWD

8,761 mi

Sanford, FL 1 mi away

#### $46,794

Year: 
: 2025 
Make: 
: Toyota 
Model: 
: Crown Signia 
Body type: 
: SUV / Crossover 
Doors: 
: 4 doors 
Drivetrain: 
: All-Wheel Drive 
Engine: 
: 2.5L I4 Hybrid 
Exterior color: 
: Oxygen White 
Combined gas mileage: 
: 38 MPG 
Fuel type: 
: Hybrid 
Interior color: 
: Brown (Saddle Tan) 
Transmission: 
: Continuously Variable Transmission 
Mileage: 
: 8,761 
Stock #: 
: S3021125 
VIN: 
: JTDACAAJXS3021125</content>
</result>

<result id="2">
<title>Toyota of Anaheim Cars for Sale | Cars.com</title>
<url>https://www.cars.com/dealers/102011/toyota-of-anaheim/inventory/</url>
<content>b6-4942-87a4-61756cbd3369","seller_type":"dealership","customer_id":"102011","vin":"3TMLB5JN5TM322665","sponsored":false,"stock_type":"New","certified_preowned":false,"mileage":"6","nvi_program":false,"exterior_color":"Ice Cap","fuel_type":"Gasoline","interior_color":"Boulder/Black w/Silver","dealer_name":"Toyota of Anaheim","sponsored_type":"standard","drivetrain":"Four-wheel Drive","msrp":"49927","price":"50049","dealer_zip":"92801","photo_count":22,"bodystyle":"Truck","cpo_indicator":false,"relevancy_score":null,"badges":[],"cpo_package":null,"canonical_mmt":"Toyota:Tacoma:TRD Sport","canonical_mmty":"Toyota:Tacoma:TRD Sport:2026","stock_sub":""},{"trim":"SR5","make":"Toyota","cat":"truck_compact","year":"2026","model":"Tacoma","listing_id":"6020065f-0ca6-466f-b222-5dba8ea8cf64","seller_type":"dealership","customer_id":"102011","vin":"3TMKB5FN8TM066123","sponsored":true,"stock_type":"Used","certified_preowned":true,"mileage":"14320","nvi_program":false,"exterior_color":"Celestial Silver Metallic","fuel_type":"Gasoline","interior_color":"Black","dealer_name":"Toyota of Anaheim","sponsored_type":"standard","drivetrain":"Rear-wheel Drive","msrp":"0","price":"35372","dealer_zip":"92801","photo_count":34,"bodystyle":"Truck","cpo_indicator":true,"relevancy_score":null,"badges":["price_drop_in_cents","good_deal","cpo"],"cpo_package":"Toyota","canonical_mmt":"Toyota:Tacoma:SR5","canonical_mmty":"Toyota:Tacoma:SR5:2026","stock_sub":""},{"trim":"Base","make":"Lexus","cat":"luxurysuv_crossover","year":"2020","model":"RX 350","listing_id":"2713d6c4-19cb-405a-9e3f-2b19c09b8074","seller_type":"dealership","customer_id":"102011","vin":"2T2AZMAA0LC157400","sponsored":false,"stock_type":"Used","certified_preowned":false,"mileage":"127718","nvi_program":false,"exterior_color":"Atomic Silver","fuel_type":"Gasoline","interior_color":"Birch","dealer_name":"Toyota of Anaheim","sponsored_type":"standard","drivetrain":"Front-wheel Drive","msrp":"0","price":"25688","dealer_zip":"92801","photo_count":34,"bodystyle":"SUV","cpo_indicator":false,"relevancy_score":null,"badges":["price_drop_in_cents","fair_deal"],"cpo_package":null,"canonical_mmt":"Lexus:RX 350:Base","canonical_mmty":"Lexus:RX 350:Base:2020","stock_sub":""},{"trim":"LX","make":"Honda","cat":"sedan_compact","year":"2022","model":"Civic","listing_id":"8ac88444-6f18-4e42-b29b-42b0542a9bd9","seller_type":"dealership","customer_id":"102011","vin":"2HGFE2F22NH546643","sponsored":false,"stock_type":"Used","certified_preowned":false,"mileage":"81481","nvi_program":false,"exterior_color":"Platinum White Pearl","fuel_type":"Gasoline","interior_color":"Black","dealer_name":"Toyota of Anaheim","sponsored_type":"standard","drivetrain":"Front-wheel Drive","msrp":"0","price":"21622","dealer_zip":"92801","photo_count":36,"bodystyle":"Sedan","cpo_indicator":false,"relevancy_score":null,"badges":["price_drop_in_cents","fair_deal"],"cpo_package":null,"canonical_mmt":"Honda:Civic:LX","canonical_mmty":"Honda:Civic:LX:2022","stock_sub":""},{"trim":"SE","make":"Toyota","cat":"sedan_midsize","year":"2019","model":"Camry","listing_id":"0c4c017d-e118-4e36-b3b0-8bd697022adb","seller_type":"dealership","customer_id":"102011","vin":"4T1B11HK8KU846224","sponsored":false,"stock_type":"Used","certified_preowned":false,"mileage":"84508","nvi_program":false,"exterior_color":"Galactic Aqua Mica","fuel_type":"Gasoline","interior_color":"Ash","dealer_name":"Toyota of Anaheim","sponsored_type":"standard","drivetrain":"Front-wheel Drive","msrp":"0","price":"18872","dealer_zip":"92801","photo_count":35,"bodystyle":"Sedan","cpo_indicator":false,"relevancy_score":null,"badges":["price_drop_in_cents","good_deal"],"cpo_package":null,"canonical_mmt":"Toyota:Camry:SE","canonical_mmty":"Toyota:Camry:SE:2019","stock_sub":""},{"trim":"Big Horn/Lone Star","make":"RAM","cat":"truck_fullsize","year":"2022","model":"1500","listing_id":"6b1dbb8d-4163-4e04-95a4-1e735004d81b","seller_type":"dealership","customer_id":"102011","vin":"1C6RRFBG4</content>
</result>

<result id="3">
<title>2025 Toyota Crown Signia: Prices, Reviews & Pictures - CarGurus</title>
<url>https://www.cargurus.com/research/2025-Toyota-Crown-Signia-c33252</url>
<content>Unsurprisingly, Toyota will market the Crown Signia as a crossover SUV anyway, because that’s what people want to buy. It comes in XLE ($43,590) and Limited ($47,990) trim levels, and Toyota charges an additional $1,395 for a destination fee. Our test vehicle had extra-cost Oxygen White paint and the Advanced Technology Package, so the manufacturer’s suggested retail price (MSRP) was $51,675, including the destination charge.

Limited trim equips the Crown Signia with the 21-inch wheels, a panoramic glass sunroof, ambient interior lighting, a JBL premium sound system, and a handful of other features. Black and Saddle Tan are the interior color choices, and we prefer the latter for its upscale, high-contrast, two-tone appearance.</content>
</result>

<result id="4">
<title>Kendall Toyota Of Fairbanks - Fairbanks, AK</title>
<url>https://www.cargurus.com/Cars/m-Kendall-Toyota-Of-Fairbanks-sp310998</url>
<content>Year: 
: 2026 
Make: 
: Toyota 
Model: 
: Crown Signia 
Body type: 
: SUV / Crossover 
Doors: 
: 4 doors 
Drivetrain: 
: All-Wheel Drive 
Engine: 
: 2.5L I4 Hybrid 
Exterior color: 
: White 
Combined gas mileage: 
: 38 MPG 
Fuel type: 
: Hybrid 
Interior color: 
: Brown (Saddle Tan Lth) 
Transmission: 
: Continuously Variable Transmission 
Mileage: 
: 4 
Stock #: 
: QT9375 
VIN: 
: JTDACAAJ1T3041202</content>
</result>

<result id="5">
<title>First Team Toyota</title>
<url>https://www.cars.com/dealers/151110/first-team-toyota/inventory/</url>
<content>151110","listing_id":"3ff90505 ... -8f77-b54bd8675ebb","certified_preowned":false,"mileage":"3","stock_type":"New","model":"Crown Signia","sponsored":false ... nvi_program":false,"exterior_color":"Cloud","fuel_type":"Gasoline ... -4e11-8f58-</content>
</result>
---

Title: Toyota of Anaheim Cars for Sale | Cars.com
URL: https://www.cars.com/dealers/102011/toyota-of-anaheim/inventory/
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\1b0b590d-176e-4af0-88d8-8f400a83a0eb.txt
Size: 21.4 KB, 215 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---

Title: 2025 Toyota Crown Signia: Prices, Reviews & Pictures - CarGurus
URL: https://www.cargurus.com/research/2025-Toyota-Crown-Signia-c33252
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\696cbafc-fcfe-4d23-abee-abdc02334080.txt
Size: 22.3 KB, 389 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---

Title: First Team Toyota
URL: https://www.cars.com/dealers/151110/first-team-toyota/inventory/
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\53a1aae5-e1ee-40a7-8048-a78caf78ba17.txt
Size: 23.4 KB, 395 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---


### Turn 82 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Storm Cloud, see it in person first.... : r/toyotacrownsignia](https://www.reddit.com/r/toyotacrownsignia/comments/1fopfml/storm_cloud_see_it_in_person_first/)
2. [2025 Toyota Crown Signia Appearance Features | Toyota Chula Vista](https://www.toyotachulavista.com/appearance-features-of-the-2025-toyota-crown-signia/)
3. [2025 Toyota Crown Signia](https://www.toyota.com/content/dam/toyota/brochures/pdf/2025/toyotacrownsignia_ebrochure.pdf)
4. [Toyota 1L6 Storm Cloud Touch Up Paint Kit](https://paint2fix.com/toyota/toyota-storm-cloud-1l6-touch-up-paint-kit/)
5. [Toyota’s Colours: Storm Cloud vs Coastal Grey Metallic : r/toyotacrownsignia](https://www.reddit.com/r/toyotacrownsignia/comments/1kwb2hs/toyotas_colours_storm_cloud_vs_coastal_grey/)

Synthesis:
Storm Cloud on the Toyota Crown Signia is a medium blue-gray, not a light gray. It has a muted, slightly bluish tone that can appear darker in some lighting and show blue highlights in sunlight. [1][2]

Highlights:
<result id="1">
<title>Storm Cloud, see it in person first.... : r/toyotacrownsignia</title>
<url>https://www.reddit.com/r/toyotacrownsignia/comments/1fopfml/storm_cloud_see_it_in_person_first/</url>
<content>Went to color shop today. From every video, the Storm Cloud seemed be pick up more blue. In person, certain angles- yes. But generally, it wasn't the happy color we'd hoped for. The Bronze Age pleasantly surprised my wife. So, if we go this route- my guess is the latter.

...

**u/1200thunder** · 3 points · September 25, 2024 at 1:02 AM UTC
> I was offered red, black, and storm cloud... The red was drop dead gorgeous but a little too much flash for me. My last car was black so I'm happy with the Storm. The sun brings out the blue but photos fall short.
>
> https://preview.redd.it/ss6spt56uuqd1.jpeg?width=4032&format=pjpg&auto=webp&s=3bee1535b0164f9c713973393cca40c08ebb0e2d

**u/Relative-Media-1130** · 2 points · September 25, 2024 at 12:21 AM UTC
> This is good to know, I put in an order for a storm cloud one with the saddle tan interior. I wasn’t thinking it was a happy color (in my opinion) but more of a muted color. How you would describe the storm cloud?

...

**u/sigs21atx** · 1 point · September 26, 2024 at 4:03 AM UTC
> https://preview.redd.it/yxp1lc5av2rd1.jpeg?width=4284&format=pjpg&auto=webp&s=09d57d4994fab0b4739e95646f087a83acb317f3
>
> I really liked the color..

**u/10tennman10** · 1 point · September 30, 2024 at 12:30 AM UTC
> I saw Storm Cloud on a new Camry; in the late afternoon it looked dark gray to me. I like the bluish hue in the sunlight</content>
</result>

<result id="2">
<title>2025 Toyota Crown Signia Appearance Features | Toyota Chula Vista</title>
<url>https://www.toyotachulavista.com/appearance-features-of-the-2025-toyota-crown-signia/</url>
<content>## Exterior Color

Color is often the first thing you identify on a car, and the 2025 Toyota Crown Signia has plenty of options to consider. Drivers can choose between five exterior colors on this model, including:

- Storm Cloud (a blue-gray hue)
- Bronze Age (a bronze metallic shade)
- Finish Line Red
- Oxygen White
- Black

...

Depending on your trim, you can choose between two standard wheel options on the 2025 Toyota Crown Signia. The XLE trim features standard 19-inch multi-spoke two-tone alloy wheels that are equipped to handle both city roads and highways with ease. You can also opt for larger 21-inch seven-twin-spoke gray metallic wheels on the Limited trim, which demonstrate the power capable on this model.

## Panoramic Sunroof

If you want to let more light into the 2025 Toyota Crown Signia, you can opt for the available fixed panoramic roof with power sunshade. Available on the Limited trim, this optional feature stretches across the length of the car to give you a glimpse at the stars during your nighttime drive. This roof shows the commitment to practical design and enhanced passenger satisfaction, giving you more natural light while also giving this vehicle a distinct look.</content>
</result>

<result id="3">
<title>2025 Toyota Crown Signia</title>
<url>https://www.toyota.com/content/dam/toyota/brochures/pdf/2025/toyotacrownsignia_ebrochure.pdf</url>
<content>#### Elevated design

An unmistakably stylish silhouette. Toyota Crown Signia seamlessly integrates sleek curves with generous interior space, creating a premium experience both inside and out.

Limited shown in Bronze Age (extra-cost color) with available Advanced Tech Package.

Limited shown in Storm Cloud with available Advanced Tech Package.

...

##### TOYOTA CROWN SIGNIA COLORS & TRIMS

XLE and Limited leather trim shown in Black

Oxygen White 44

Storm Cloud

XLE and Limited leather trim shown in Saddle Tan

Finish Line Red 44

Black

Bronze Age 44

##### TOYOTA CROWN SIGNIA WHEELS

| XLE 19-in. multi-spoke | Limited 21-in. 7-twin-spoke |
| --- | --- |
| machined-finish | dark gray metallic |
| two-tone alloy wheels | alloy wheels |

...

Terms of Use apply. Data charges may apply. See usage precautions and service limitations in Owner’s Manual and https://www.toyota.com/ connected-services/. ... The Service Connect trial is included for up to 10 years. 4G network dependent. 40. Installation of a tow hitch receiver or other accessories located near the rear bumper or side-door kick sensors may require disabling or removing the kick sensor, and the sensor operation setting in your vehicle should be turned off. Water, weather, dirt, and other conditions also may cause the sensor to not operate properly or to operate unintentionally. See Owner’s Manual for limitations. 41. Wireless charging may not be compatible with all mobile phones, smart devices, tablets, e-readers, MP3/WMA players and like products. 42. Airbag systems supplement the seatbelts and are designed to inflate only under certain conditions and in certain types of severe collisions. Always wear seatbelt, sit upright in middle and as far back in seat as possible to help decrease risk of injury. ... See Owner’s Manual for limitations. 43. Lane Change Assist operates only when Dynamic Radar Cruise Control (DRCC) and Lane Tracing Assist (LTA) are activated. ... Driver must confirm lane is clear. See Owner’s Manual for limitations. 44. Extra-cost color. 45. This floor mat/floor liner was designed specifically for use in your model and model year vehicle and SHOULD NOT be used in any other vehicle. To avoid potential interference with pedal operation, each mat/liner must be secured with its fasteners. Do not install a floor mat/floor liner on top of an existing floor mat/floor liner. 46. Toyota strives to build vehicles to match customer interest and thus they typically are built ... 47. ... 48. Rated for 12 volts/10 amps. See Owner’s Manual for additional limitations and details.

...

Toyota strives to build vehicles to match customer interest and thus they typically are built with popular options and option packages. Not all options/packages are available 
separately and some may not be available in all regions of the country. See toyota.com for information about options/packages commonly available in your area. If you would prefer 
a vehicle without any or with different options, contact your dealer to check for current availability or the possibility of placing a special order. 
Color(s) depicted may vary based on multiple factors, including ambient lighting and the format in which it is being viewed (e.g., computer, mobile device or print). 
For details on vehicle specifications, standard features and available equipment in your area, contact your Toyota dealer. A vehicle with particular equipment may not be available at the 
dealership. Ask your Toyota dealer to help locate a specifically equipped vehicle. 
All information presented herein is based on data available at the time of posting, is subject to change without notice and pertains specifically to mainland U.S.A. vehicles only. Vehicles 
shown may be prototypes, shown using visual effects and/or shown with options. Actual models may vary.</content>
</result>

<result id="4">
<title>Toyota 1L6 Storm Cloud Touch Up Paint Kit</title>
<url>https://paint2fix.com/toyota/toyota-storm-cloud-1l6-touch-up-paint-kit/</url>
<content># Toyota Storm Cloud 1L6 Touch Up Paint Kit

 4.7 (593) customer feedback 

 $29.90 Tax included 

 In stock 

Color Code

1L6

Paint Type

Metallic

Also known as

Massive Gray

## What you get

- Storm Cloud (1L6) factory-color touch up paint
- Paint2Fix Advanced Pixel-Match System
- 100% customer satisfaction promise
- Nearly 600,000 sales worldwide
- Shipping with UPS & DHL Express (2–4 working days)
- 30-day unconditional returns

## About the Toyota Storm Cloud (1L6)

Storm Cloud (1L6) is an original Toyota factory color for model years 2023–2026. It is also listed as Massive Gray.

Paint2Fix prepares Storm Cloud (1L6) with its own unique color formula and the Paint2Fix Advanced Pixel-Match System, matched to the 1L6 paint code. This lets you repair scratches and stone chips on your Storm Cloud Toyota in just a few simple steps.

Toyota models painted in Storm Cloud (1L6), newest first: RAV4 (2025–2026), Highlander (2023–2026), Kluger (2023–2026), Crown (2025–2026), Grand Highlander (2023–2026), Crown Signia (2025–2026).

## Color data of Storm Cloud (1L6) 

| Color Name | Storm Cloud |
| --- | --- |
| Color Code | 1L6 |
| Models | CROWN, CROWN SIGNIA, GRAND HIGHLANDER, HIGHLANDER, KLUGER, RAV4 |
| For Years | from 2023 to 2026 |
| Paint Type | Metallic |
| Alternate name | Massive Gray |

...

## How do I find the color code on my Toyota?

Your Toyota's paint code is on a sticker in the driver's door jamb, in the glovebox or under the trunk floor. Look for 1L6 on that label — it may also read Massive Gray. If it's there, this kit is your color. Other Toyota codes look like 040, 1G3, 1F7. Alice, our assistant, can help you find your Toyota's color code — click here to start a chat.</content>
</result>

<result id="5">
<title>Toyota’s Colours: Storm Cloud vs Coastal Grey Metallic : r/toyotacrownsignia</title>
<url>https://www.reddit.com/r/toyotacrownsignia/comments/1kwb2hs/toyotas_colours_storm_cloud_vs_coastal_grey/</url>
<content># Toyota’s Colours: Storm Cloud vs Coastal Grey Metallic

Posted by **u/KCS22** in r/toyotacrownsignia · 7 points · 5 comments · May 27, 2025 at 1:24 AM UTC

Hey Everyone! We are trading in our 2021 Toyota Venza Le and are upgrading to the 2025 Toyota Crown Signia Limited. Our Toyota Venza is the Coastal Gray Metallic colour and we’re contemplating a Storm Cloud Toyota Crown Signia.

Is it the same colour just renamed or are there distinct differences for anyone who has seen both the colours in person? Ideally we would change colours but the only other colour we like is Bronze Age but here in Canada they don’t offer a Saddle Tan interior with that which we love.

we are expecting delivery in the next month or so, and have some flexibility with colour options with our dealership.

...

**u/Glorifiedfiction** · 1 point · May 27, 2025 at 2:33 AM UTC
> I think its different, I personally like it both on GH and crown

**u/Consistent_Class508** · 1 point · May 27, 2025 at 3:31 AM UTC
> that coastal grey looks nice! i have the storm
>
> cloud and it's definitely different. it doesn't have the same kind of shine since it's not metallic, and also it seems to scratch/swirl REALLY easily. like, look at it wrong and you've stared swirls into the paint, like its missing a durable topcoat entirely.
>
> but, it's a cool color. depending on the sun/clouds, different color tones get pulled out.

**u/New_Reddit_User_89** · 1 point · May 27, 2025 at 11:37 AM UTC
> That frustrating you can’t get the saddle interior with Bronze Age in Canada.
>
> That’s the color combo I have on mine and I love it.

**u/KillerCodeMonky** · 1 point · May 27, 2025 at 3:49 PM UTC
> The non-premium colors on the CS, so Black and Storm Cloud, are flat colors. Coastal Gray Metallic is, obviously, a metallic paint. So that's going to be the primary difference right there.</content>
</result>
---

Title: 2025 Toyota Crown Signia
URL: https://www.toyota.com/content/dam/toyota/brochures/pdf/2025/toyotacrownsignia_ebrochure.pdf
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\606bec07-4b79-4f54-941e-f618b6ccf2f3.txt
Size: 52.7 KB, 581 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---


### Turn 83 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.hamptontoyota.com/exotic-new/Toyota/2025-Toyota-Crown-Signia-a7b2cb63ac185dddd65555c1670c1e83.htm"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.toyotawoodbridge.com/new/Toyota/2025-Toyota-Crown-Signia--53d94b30ac182ee74c880b28f7dd6906.htm"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.oxmoortoyota.com/inventory/new-2026-toyota-toyota-crown-signia-limited-awd-sport-utility-jtdacaaj9t3057616/"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Get a direct listing URL for the Sanford used Crown Signia with Saddle Tan seats.","search_term":"JTDACAAJXS3021125 Crown Signia Seminole Toyota Sanford"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find the Waterford and Hayward Crown Signia vehicle pages with prices.","search_term":"T3042798 Crown Signia Waterford Oxygen White Saddle Tan"}
- namespace: cursor
- toolName: WebSearch

### Turn 84 (Function)
[tool_response]
Error fetching URL https://www.hamptontoyota.com/exotic-new/Toyota/2025-Toyota-Crown-Signia-a7b2cb63ac185dddd65555c1670c1e83.htm: Error fetching URL, status code: 404 Not Found

### Turn 85 (Function)
[tool_response]
Error fetching URL https://www.toyotawoodbridge.com/new/Toyota/2025-Toyota-Crown-Signia--53d94b30ac182ee74c880b28f7dd6906.htm: Error fetching URL, status code: 404 Not Found

### Turn 86 (Function)
[tool_response]
# Content from https://www.oxmoortoyota.com/inventory/new-2026-toyota-toyota-crown-signia-limited-awd-sport-utility-jtdacaaj9t3057616/

Page image: https://vehicle-images.carscommerce.inc/6815-110013370/JTDACAAJ9T3057616/thumbnails/large/59c68c7d95eefeeb82c06c9da74c13df.webp

New 2026 Toyota Toyota Crown Signia Limited Sport Utility in Louisville #T63114 | Oxmoor Toyota

 Sales: (502) 426-1200 (5024261200) Service: (502) 329-4999 (5023294999)

 8003 Shelbyville Rd, Louisville, KY 40222 

 Open Today Sales: 9 AM-7 PM Open Today Service: 7 AM-6 PM 

 8003 Shelbyville Rd, Louisville, KY, 40222 

# 2026 Toyota Crown Signia Limited

- VIN: JTDACAAJ9T3057616
- Stock: T63114

 

## New 2026 Toyota Toyota Crown Signia Limited

VIN: JTDACAAJ9T3057616 Stock: T63114

 

 

 

New vehicle pricing includes all offers and incentives. Tax, Title and Tags not included in vehicle prices shown and must be paid by the purchaser. While great effort is made to ensure the accuracy of the information on this site, errors do occur so please verify information with a customer service rep. This is easily done by calling us at (502) 426-1200 or by visiting us at the dealership.

**With approved credit. Terms may vary. Monthly payments are only estimates derived from the vehicle price with a 72 month term, 4.9% interest and 20% downpayment.

*Picture may not represent actual vehicle. Price varies based on Trim Levels and Options. See Dealer for in-stock inventory & actual selling price. All prices plus tax, title & license with approved credit. TSRP includes delivery, processing, and handling fees. Dealer doc fee $100 along with a Special Benefits Package of $599 is included in price. Prices may be different outside of each advertised period and do not necessarily reflect cash price at any other time.

## New 2026 New 2026 Toyota Toyota Crown Signia Limited

VIN: JTDACAAJ9T3057616 STOCK: T63114

 

 

## Basic Info

- Exterior:

Oxygen White 
- Drivetrain:

AWD 
- Interior:

Saddle Tan leather trim 
- Transmission:

Electronically controlled Continuously Variable Transmission (ECVT) 
- Engine:

2.5L 4-Cyl. Hybrid Engine 
- Fuel Type:

Hybrid 

## Key Features

- AWD
- Adaptive Cruise Control
- Android Auto
- Apple CarPlay
- Backup Camera
- Blind Spot Monitor
- Bluetooth
- Hands-Free Liftgate
- Interior Accents
- Keyless Entry
- Lane Departure Warning
- Leather Seats
- Navigation System
- Parking Sensors / Assist
- Power Liftgate
- Power Seats
- Push Start
- Rain Sensing Wipers
- Remote Start
- Satellite Radio Ready
- Side-Impact Air Bags
- Sunroof / Moonroof
- Technology Package
- WiFi Hotspot
- Wireless Phone Charging

## Description

Vehicle Details Elevate your daily drive with this 2026 Toyota Crown Signia Limited, a premium SUV that blends modern style, advanced technology, and confident performance. Equipped with AWD and a 4-cylinder 2.5L Full Hybrid Electric (FHEV) engine, this Toyota Crown Signia delivers smooth power and responsive handling for city streets, highways, and weekend adventures. Inside, the Limited trim surrounds you with upscale comfort and refined design, making every trip feel first class. Stay connected and in control with Hands Free Bluetooth, Remote Start, and a smart Back-Up Camera that helps simplify parking and maneuvering. Safety-focused features like Blind Spot Monitor and Cross-Traffic Alert add extra peace of mind when changing lanes or backing out in busy areas. From daily commuting to family travel, this Toyota SUV is built to impress with premium utility and standout road presence. If you're searching for a sophisticated hybrid SUV in Louisville, KY, this 2026 Toyota Crown Signia Limited deserves a close look. It combines Toyota reliability, cutting-edge driver assistance, and upscale craftsmanship in one highly desirable package. Experience a luxury-inspired crossover that is ready for your next drive. With striking exterior design, generous interior space, and premium features throughout, it stands out as a smart choice for shoppers wanting a refined hybrid SUV in Kentucky. Schedule your test drive today and see why the Toyota Crown Signia Limited is generating so much attention right now in Louisville, KY. Equipment This 2026 Toyota Crown Signia features a hands-free Bluetooth phone system. This 2026 Toyota Crown Signia enhances safety with a blind spot monitor, alerting drivers to potential dangers in adjacent lanes. This model's Cross-Traffic Alert: Safeguarding you from unexpected traffic when reversing. The installed navigation system will keep you on the right path. Start the vehicle from inside with remote start. See what's behind you with the back up camera on this small suv. Keep your hands warm all winter with a heated steering wheel in it . This vehicle offers Android Auto for seamless smartphone integration. Apple CarPlay: Seamless smartphone integration for it - stay connected and entertained on the go! The leather seats in this 2026 Toyota Crown Signia are a must for buyers looking for comfort, durability, and style. Enjoy the convenience of the power liftgate on this unit. The vehicle has a 4 Cyl, 2.5L high output engine. Packages Advanced Technology Package: Driver Support Package; Rear Side Monitor; Pre Collision System; Peripheral Monitor Camera. Tow-Hitch Package. Cross Bars. Paint Protection Film. Illuminated Door Sills. All Weather Floor Liners and Cargo Tray. Body Side Moldings. Mudguards. Multimedia Glass Screen Protector. Wheel Locks. USB Phone Charging Cable Kit. **Equipment listed is based on original vehicle build and subject to change. Please confirm the accuracy of the included equipment by calling the dealer prior to purchase.**

## Vehicle Details

### Exterior

- Wheels: 8.5 x 21" 7-Spoke Dark Gray Metallic Alloy
- Tires: 235/45R21 AS
- Tire Mobility Kit
- Fixed Glass 1st And 2nd Row Sunroof w/Power Sunshade
- Body-Colored Front Bumper w/Black Rub Strip/Fascia Accent
- Body-Colored Rear Bumper w/Black Rub Strip/Fascia Accent
- Black Bodyside Cladding and Black Wheel Well Trim
- Chrome Side Windows Trim, Black Front Windshield Trim and Black Rear Window Trim
- Body-Colored Door Handles
- Body-Colored Power w/Tilt Down Heated Side Mirrors w/Power Folding and Turn Signal Indicator
- Fixed Rear Window w/Wiper and Defroster
- Light Tinted Glass
- Rain Detecting Variable Intermittent Wipers w/Heated Wiper Park
- Fully Galvanized Steel Panels
- Lip Spoiler
- Body-Colored Grille
- Perimeter/Approach Lights
- LED Brakelights
- Headlights-Automatic Highbeams
- Auto On/Off Projector Beam Led Low/High Beam Daytime Running Auto-Leveling Auto High-Beam Headlamps w/Washer and Delay-Off
- Laminated Glass

### Interior

- Driver Seat
- Passenger Seat
- 60-40 Folding Bench Front Facing Heated Fold Forward Seatback Rear Seat
- Manual Tilt/Telescoping Steering Column
- Heated Leather Steering Wheel
- Illuminated Front Cupholder
- Rear Cupholder
- Compass
- Valet Function
- HomeLink Garage Door Transmitter
- Cruise Control w/Steering Wheel Controls
- Voice Activated Dual Zone Front Automatic Air Conditioning
- HVAC -inc: Underseat Ducts and Console Ducts
- Illuminated Locking Glove Box
- Driver Foot Rest
- Interior Trim -inc: Body-Colored Instrument Panel Insert, Body-Colored Door Panel Insert, Body-Colored Console Insert and Body-Colored/Metal-Look Interior Accents
- Full Cloth Headliner
- Vinyl Door Trim Insert
- Leather/Metal-Look Gear Shifter Material
- Day-Night Auto-Dimming Rearview Mirror
- Driver And Passenger Visor Vanity Mirrors w/Driver And Passenger Illumination, Driver And Passenger Auxiliary Mirror
- Full Floor Console w/Covered Storage, Mini Overhead Console and 1 12V DC Power Outlet
- Front And Rear Map Lights
- Full Carpet Floor Covering
- Rear Carpet Floor Trim
- Cargo Area Concealed Storage
- Roll-Up Cargo Cover
- Cargo Features -inc: Tire Mobility Kit
- Cargo Space Lights
- Safety Connect (1-year trial) Tracker System
- Driver / Passenger And Rear Door Bins
- Delayed Accessory Power
- Driver Information Center
- Redundant Digital Speedometer
- Outside Temp Gauge
- Digital/Analog Appearance
- Manual Adjustable Front Head Restraints and Manual Adjustable Rear Head Restraints
- Front Center Armrest and Rear Center Armrest
- 2 Seatback Storage Pockets
- Perimeter Alarm
- Immobilizer
- 1 12V DC Power Outlet
- Air Filtration

### Entertainment

- Radio w/Seek-Scan, Clock, Speed Compensated Volume Control, Steering Wheel Controls, Voice Activation, Radio Data System and External Memory Control
- Streaming Audio
- Window Grid Antenna
- 11 Speakers
- Digital Signal Processor
- Bluetooth Wireless Phone Connectivity
- 2 Monitors In The Front
- Turn-By-Turn Navigation Directions
- Navtraffic Real-Time Traffic Display

### Mechanical

- Engine: 2.5L Dynamic Force 4-Cyl DOHC 16-Valve -inc: variable valve timing-intelligent system by electric motor (VVT-iE), VVT-i and EV mode
- Transmission: Continuously Variable (eCVT) -inc: Electronically controlled
- Engine Auto Stop-Start Feature
- Transmission w/Driver Selectable Mode and Sequential Shift Control
- Automatic Full-Time All-Wheel Drive
- 3.41 Axle Ratio
- 70-Amp/Hr 600CCA Maintenance-Free Battery w/Run Down Protection
- Hybrid Starter Generator
- 5180# Gvwr 950# Maximum Payload
- Gas-Pressurized Shock Absorbers
- Front And Rear Anti-Roll Bars
- Electric Power-Assist Speed-Sensing Steering
- 14.5 Gal. Fuel Tank
- Single Stainless Steel Exhaust
- Permanent Locking Hubs
- Strut Front Suspension w/Coil Springs
- Multi-Link Rear Suspension w/Coil Springs
- Regenerative 4-Wheel Disc Brakes w/4-Wheel ABS, Front Vented Discs, Brake Assist, Hill Hold Control and Electric Parking Brake
- Nickel Metal Hydride (nimh) Traction Battery 18.1 kWh Capacity

### Safety

- Traction Control w/Brake Actuated Torque Vectoring
- Side Impact Beams
- Dual Stage Driver And Passenger Seat-Mounted Side Airbags
- Driver Monitoring-Alert
- Evasion Assist
- Front And Rear Parking Sensors
- Tire Pressure Monitor System (TPMS) Tire Specific Low Tire Pressure Warning
- Dual Stage Driver And Passenger Front Airbags
- Curtain 1st And 2nd Row Airbags
- Airbag Occupancy Sensor
- Driver And Passenger Knee Airbag
- Rear Child Safety Locks
- Outboard Front Lap And Shoulder Safety Belts -inc: Rear Center 3 Point, Height Adjusters and Pretensioners
- Back-Up Camera w/Washer

### Tech Specs

- Vehicle Name: Toyota Crown Signia
- Body Style: Sport Utility
- Drivetrain: All Wheel Drive
- EPA Classification: Small Station Wagons
- Passenger Capacity: 5
- Passenger Volume: 96.4
- Base Curb Weight: 4210
- EPA Greenhouse Gas Score: 7.0
- Fuel Economy Est-Combined: 38
- EPA Fuel Economy Est - City: 39
- EPA Fuel Economy Est - Hwy: 37
- Dead Weight Hitch - Max Trailer Wt.: 2700
- Dead Weight Hitch - Max Tongue Wt.: 270
- Wt Distributing Hitch - Max Trailer Wt.: 2700
- Wt Distributing Hitch - Max Tongue Wt.: 270
- Maximum Trailering Capacity: 2700
- Engine Order Code: 
- Engine Type: Gas/Electric I-4
- Displacement: 2.5 L/152
- Fuel System: Port/Direct Injection
- SAE Net Horsepower @ RPM: 240 @ 6000
- SAE Net Torque @ RPM: 178 @ 4300
- Trans Order Code: 
- Trans Type: 1
- Trans Description Cont.: CVT w/OD
- Trans Description Cont. Again: 
- Final Drive Axle Ratio (:1): 3.41
- Cold Cranking Amps @ 0° F (Primary): 600
- Tons/yr of CO2 Emissions @ 15K mi/year: 4.6
- Suspension Type - Front: Strut
- Suspension Type - Rear: Multi-Link
- Suspension Type - Front (Cont.): Strut
- Suspension Type - Rear (Cont.): Multi-Link
- Front Tire Order Code: 
- Rear Tire Order Code: 
- Spare Tire Order Code: 
- Front Tire Size: P235/45VR21
- Rear Tire Size: P235/45VR21
- Spare Tire Size: 
- Front Wheel Size: 21 X 8.5
- Rear Wheel Size: 21 X 8.5
- Spare Wheel Size: 
- Front Wheel Material: Aluminum
- Rear Wheel Material: Aluminum
- Spare Wheel Material: 
- Steering Type: Rack-Pinion
- Turning Diameter - Curb to Curb: 39.5
- Brake Type: 4-Wheel Disc
- Brake ABS System: 4-Wheel
- Disc - Front (Yes or ): Yes
- Disc - Rear (Yes or ): Yes
- Front Brake Rotor Diam x Thickness: 12.9
- Rear Brake Rotor Diam x Thickness: 12.5
- Drum - Rear (Yes or ): 
- Rear Drum Diam x Width: 
- Fuel Tank Capacity, Approx: 14.5
- Front Head Room: 37.7
- Front Leg Room: 42.1
- Front Shoulder Room: 57
- Front Hip Room: 54.7
- Second Head Room: 38.1
- Second Leg Room: 37.1
- Second Shoulder Room: 55
- Second Hip Room: 47.7
- Wheelbase: 112.2
- Length, Overall: 194.1
- Width, Max w/o mirrors: 74
- Height, Overall: 64.2
- Cargo Area Length @ Floor to Seat 1: 79.5
- Cargo Area Length @ Floor to Seat 2: 31.9
- Liftover Height: 28.3
- Cargo Volume to Seat 1: 66.1
- Cargo Volume to Seat 2: 24.8
- Gross Traction Battery Capacity (kWh): 18.1
- Model Group: Crown Signia
- Vehicle Segment: Intermediate Sport Utility
- Vehicle Type: Sport Utility
- Engine Displacement Units: 2.5
- Engine Camshaft: DOHC
- Engine Block Type: aluminum
- Engine Cylinder Count: 4
- Engine Valve Count: 4
- Country of Origin: Japan Reserved 

### Details

- Advanced Technology Package: Driver Support Package; Rear Side Monitor; Pre Collision System; Peripheral Monitor Camera
- Tow-Hitch Package
- Cross Bars
- Paint Protection Film
- Illuminated Door Sills
- All Weather Floor Liners and Cargo Tray
- Body Side Moldings
- Mudguards
- Multimedia Glass Screen Protector
- Wheel Locks
- USB Phone Charging Cable Kit
- Apple CarPlay/Android Auto smart device wireless mirroring
- Traffic Jam Assist hands-off cruise control with lane change
- Traffic Jam Assist hands-on cruise control with lane change
- Forward collision mitigation with left turn assist and pedestrian impact prevention
- Pre-Collision System with Pedestrian Detection
- Proactive Driving Assist (PDA) - Deceleration Assist Automatic curve slowdown cruise control
- Wi-Fi Connect with 30-day or up to 3GB trial subscription mobile hotspot internet access
- Rear camera with washer
- Lane Departure Alert (LDA) w/Steering Assist
- Rear Cross-Traffic Braking (RCTB) collision mitigation
- Full-Speed Range Dynamic Radar Cruise Control (DRCC)
- Brake assist system
- Cruise control with steering wheel mounted controls
- Power liftgate rear cargo door
- Ventilated driver and front passenger seats
- Dynamic Navigation (3-year trial) integrated navigation system with voice activation
- Heated steering wheel
- Heated driver and front passenger seats
- Heated rear seats
- Leather front seat upholstery
- Primary monitor touchscreen
- First and second-row fixed glass sunroof sunshade
- Driver seat power reclining
- lumbar support
- cushion tilt
- fore/aft control and height adjustable control
- E-Four AWD automatic full-time AWD
- Dynamic Force 2.5L I-4 port/direct injection
- DOHC
- VVT-iE/VVT-i variable valve control
- regular gasoline
- engine with 188HP
- Dynamic Force 2.5L I-4 DOHC
- Qi-compatible Wireless Charging front wireless smart device charging
- Drive Connect Intelligent Assistant (1-year trial subscription) built-in virtual assistant
- Vehicle Sway Warning driver attention alert
- Road Sign Assist (RSA)
- Proactive Driving Assist (PDA) - Obstacle Anticipation Assist (OAA) evasion assist system
- Front Cross-Traffic Alert (FCTA) front cross traffic warning
- Smart Key with hands-free access and push button start
- Keyfob window control
- Panoramic View Monitor aerial view camera
- Front windshield solar coating
- Smart device remote start
- Push-button
- Automatic brake hold
- Digital Rearview Mirror video-feed rearview mirror
- Bluetooth wireless audio streaming
- Smart device-as-key proximity door locks
- Gauge cluster display size: 12.30
- Proximity cargo area access release
- Front mounted camera
- Right side camera
- Left side camera
- Blind Spot Monitor (BSM)
- Safe Exit Alert (SEA) external exit warning system
- Dual-zone front climate control
- Driver Air Bag
- Passenger Air Bag
- Front Side Air Bag
- Front Head Air Bag
- Rear Head Air Bag
- Climate Control
- Multi-Zone A/C
- A/C
- Security System
- AM/FM Stereo
- ABS
- 4-Wheel Disc Brakes
- Cruise Control
- Rear Defrost
- Child Safety Locks
- All Wheel Drive
- 4 Cylinder Engine
- Daytime Running Lights
- Keyless Entry
- Power Door Locks
- Heated Mirrors
- Power Mirror(s)
- Navigation System
- Power Driver Seat
- Power Passenger Seat
- Pass-Through Rear Seat
- Leather Seats
- Bucket Seats
- Power Steering
- Adjustable Steering Wheel
- Tires - Front Performance
- Tires - Rear Performance
- Traction Control
- Aluminum Wheels
- Power Windows
- Intermittent Wipers
- A/T
- Generic Sun/Moonroof
- CVT Transmission
- Premium Sound System
- Panoramic Roof
- Satellite Radio
- MP3 Capability
- Gas/Electric Hybrid
- Heated Front Seat(s)
- Variable Speed Intermittent Wipers
- Rain Sensing Wipers
- Steering Wheel Audio Controls
- Immobilizer
- Automatic Headlights
- Auto-Dimming Rearview Mirror
- Integrated Turn Signal Mirrors
- Driver Vanity Mirror
- Passenger Vanity Mirror
- Driver Illuminated Vanity Mirror
- Passenger Illuminated Visor Mirror
- Mirror Memory
- Rear Parking Aid
- Driver Adjustable Lumbar
- Seat Memory
- Leather Steering Wheel
- Rear Spoiler
- Transmission w/Dual Shift Mode
- Remote Trunk Release
- Tire Pressure Monitor
- Trip Computer
- Universal Garage Door Opener
- Bluetooth Connection
- Telematics
- Back-Up Camera
- Power Liftgate
- Stability Control
- Brake Assist
- Keyless Start
- Auxiliary Audio Input
- Heated Rear Seat(s)
- Cooled Front Seat(s)
- Cargo Shade
- Power Folding Mirrors
- HD Radio
- Rear Bench Seat
- Passenger Air Bag Sensor
- Blind Spot Monitor
- Headlights-Auto-Leveling
- Lane Departure Warning
- Knee Air Bag
- Hands-Free Liftgate
- Heated Steering Wheel
- Cross-Traffic Alert
- Lane Keeping Assist
- WiFi Hotspot
- Adaptive Cruise Control
- Brake Actuated Limited Slip Differential
- Smart Device Integration
- Front Collision Mitigation
- Automatic Highbeams
- LED Headlights
- Requires Subscription
- Cruise Control Steering Assist
- Driver Monitoring
- Evasion Assist
- Rear Collision Mitigation
- Nickel Metal Hydride Traction Battery

## Premium Options & Packages

ADVANCED TECHNOLOGY PACKAGE $1,865 

 Pre Collision System, Driver Support Package, Peripheral Monitor Camera, Rear Side Monitor 

PRIMARY PAINT

 OXYGEN WHITE 

## Get Directions

Please enter an address

 to 8003 Shelbyville Rd - Louisville, KY 40222 

Get Directions

## Contact Us

(502) 565-0086 (+15025650086)

Message Us

New vehicle pricing includes all offers and incentives. Tax, Title and Tags not included in vehicle prices shown and must be paid by the purchaser. While great effort is made to ensure the accuracy of the information on this site, errors do occur so please verify information with a customer service rep. This is easily done by calling us at (502) 426-1200 or by visiting us at the dealership.

**With approved credit. Terms may vary. Monthly payments are only estimates derived from the vehicle price with a 72 month term, 4.9% interest and 20% downpayment.

 Main (502) 426-1200 (5024261200) Parts (502) 426-4030 (5024264030) Sales (502) 426-1200 (5024261200) Service (502) 329-4999 (5023294999) Collision Center (502) 423-3980 (5024233980)

 8003 Shelbyville Rd Louisville, KY 40222

### Turn 87 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [2025 Toyota Crown Signia SUV Digital Showroom | Seminole Toyota](https://www.seminoletoyota.com/showroom/2025/Toyota/Crown%20Signia/SUV.htm)
2. [Toyota Crown Signia | Seminole Toyota](https://express.seminoletoyota.com/Toyota/Crown-Signia)
3. [Seminole Toyota | Berkshire Hathaway Automotive](https://www.berkshirehathawayautomotive.com/dealership/seminole-toyota.htm)
4. [2026 Toyota Crown Signia Limited — VIN JTDACAAJ6T3052728](https://vehisales.com/vehicle/2026-Toyota-Crown-Signia-Limited-JTDACAAJ6T3052728)
5. [Toyota Virtual Showroom | Orlando & Deltona, FL | Seminole Toyota](https://www.seminoletoyota.com/showroom/index.htm)

Synthesis:
VIN JTDACAAJXS3021125 is a 2025 Toyota Crown Signia, likely an XLE hybrid AWD model. Seminole Toyota in Sanford, FL is at 1160 Rinehart Road and lists Crown Signia inventory. [1][2][3]

Highlights:
<result id="1">
<title>2025 Toyota Crown Signia SUV Digital Showroom | Seminole Toyota</title>
<url>https://www.seminoletoyota.com/showroom/2025/Toyota/Crown%20Signia/SUV.htm</url>
<content>2025 Toyota Crown Signia SUV Digital Showroom | Seminole Toyota

 1160 Rinehart Road Directions Sanford, FL 32771 

# Reservations & Virtual Showroom

 

 

- Black 
- Bronze Age 
- Finish Line Red 
- Oxygen White 
- Storm Cloud 

 

 City mpg: 39 

 Highway mpg: 37 

EPA estimates. Actual rating will vary with options, driving conditions, habits and vehicle condition.

## 2025 Toyota Crown Signia SUV Overview

The standard features of the Toyota Crown Signia XLE include Dynamic Force 2.5L I-4 188hp hybrid powertrain , 2-speed CVT transmission with overdrive, 4-wheel anti-lock brakes (ABS), Dynamic Navigation (3-year trial) integrated navigation system with voice activation, Side seat mounted airbags, Curtain 1st and 2nd row overhead airbags, driver and passenger knee airbags, Airbag occupancy sensor, Air conditioning, 19" aluminum wheels, All-wheel, Cruise control, Full-Speed Range Dynamic Radar Cruise Control (DRCC) distance pacing

### 2025 Toyota Crown Signia SUV 

Starting at: $44,090 

#### Specifications

- Rear cargo - power liftgate
- Power liftgate 
- Power door mirrors 
- Heated door mirrors 
- Turn signal indicator mirrors 
- Spoiler 
- Door mirrors - body-color
- Bumpers - body-color

- Engine liters - 2.5L
- Compressor - Not Available
- Cylinder configuration - I-4
- Horsepower - 188hp @ 6,000RPM
- Torque - 178 lb.-ft. @ 4,300RPM
- Number of valves - 16
- Variable valve control 
- Variable intake manifold 
- Engine location - front
- Hybrid electric powertrain type - HEV (hybrid electric vehicle)
- Hybrid traction battery gross capacity (kWh) - 18
- Electric motor horsepower - 180hp @ RPM
- Hybrid system net power - 240hp @ RPM
- Recommended fuel - Regular Unleaded
- Transmission - continuously variable automatic
- Mode select transmission 
- Manual-shift auto 
- Drive type - all-wheel
- Limited slip differential - brake actuated
- Fuel economy combined - 38mpg
- Fuel tank capacity - 14.5gal.
- Alternator hybrid electric motor 
- Starter hybrid electric motor 
- Electric motor 1 torque - 199 lb.-ft.
- Electric motor 2 torque - 54 hp
- Electric motor 2 torque - 89 lb.-ft.
- Standard fuel economy fuel type - gasoline
- Hybrid traction battery voltage - 230
- Hybrid traction battery type - nickel metal hydride (NiMH)
- Hybrid traction battery capacity (Ah) - 5.0
- Powertrain number of motors - 2
- Fuel economy city - 39mpg
- Fuel economy highway - 37mpg

- Basic warranty - 36 months/36,000miles
- Powertrain warranty - 60 months/60,000miles
- Corrosion perforation warranty - 60 months/ unlimited distance
- Roadside assistance coverage - 24 months/ unlimited distance
- Maintenance warranty - 24 months/25,000miles
- High voltage electrical system warranty - 96 months/100,000miles
- Traction battery warranty - 120 months/150,000miles

...

- Engine displacement - 2.5 L
- Engine horsepower - 240hp @ 6,000RPM
- Engine torque - 178 lb.-ft. @ 4,300RPM
- Engine bore x stroke - 87.5mm x 103.4mm (3.44" x 4.07")
- Compression ratio - 14.00 to 1
- Payload - 431kg (950lbs)
- Curb weight - 1,910kg (4,210lbs)
- GVWR - 2,350kg (5,180lbs)
- Towing capacity - 1,225kg (2,700lbs)
- Exterior length - 4,930mm (194.1")
- Exterior body width - 1,880mm (74.0")
- Exterior height - 1,626mm (64.0")
- Wheelbase - 2,850mm (112.2")
- Turning radius - 6.0m (19.8')
- Front legroom - 1,069mm (42.1")
- Rear legroom - 942mm (37.1")
- Front headroom - 993mm (39.1")
- Rear headroom - 988mm (38.9")
- Front hiproom - 1,389mm (54.7")
- Rear hiproom - 1,212mm (47.7")
- Front shoulder room - 1,448mm (57.0")
- Rear shoulder room - 1,397mm (55.0")
- Passenger volume - 2,812L (99.3 cu.ft.)
- Interior rear cargo volume - 731 L (26 cu.ft.)
- Interior maximum rear cargo volume - 1,948 L (69 cu.ft.)
- Greenhouse Gas Score (GG) - 7

...

#### Trims

| | MSRP | Engine | Transmission | City/Hwy mpg |
| --- | --- | --- | --- | --- |
| XLE Search New | $44,090 | 188-hp 2.5L 4-cyl | continuously variable auto | 39 / 37 |
| Limited Search New | $48,490 | 188-hp 2.5L 4-cyl </content>
</result>

<result id="2">
<title>Toyota Crown Signia | Seminole Toyota</title>
<url>https://express.seminoletoyota.com/Toyota/Crown-Signia</url>
<content>Toyota Crown Signia | Seminole Toyota

 Crown Signia 

 Starting {{$filters.money(dt.startingMsrp)}} MSRP* 

 Crown Signia 

 Starting {{$filters.money(dt.startingMsrp)}} MSRP* 

 EPA Estimated MPG: 

 EPA Estimated MPG: 

 {{dt.model.combined_mpg}} Avg</content>
</result>

<result id="3">
<title>Seminole Toyota | Berkshire Hathaway Automotive</title>
<url>https://www.berkshirehathawayautomotive.com/dealership/seminole-toyota.htm</url>
<content>Seminole Toyota | Berkshire Hathaway Automotive

# Seminole Toyota

 

 David Maus Toyota Directions 

 Seminole Toyota 1160 Rinehart Road Sanford, FL 32771 877-765-4566 www.SeminoleToyota.com 

### About Seminole Toyota in Sanford FL 

Seminole Toyota is a top car dealer near Orlando. Our expertly-trained staff offers a variety of automotive services from new and used car sales to car maintenance services in Sanford. We also offer a dedicated parts department, as well as several finance and incentive programs.

At Seminole Toyota, our strategy is to do "Whatever It Takes" for our customers. We strive every day to provide a fast, easy and fun car buying experience that will keep our customers coming back year after year.

...

Here at Seminole Toyota in Sanford, we believe that your time in our service center should be quick and efficient. As such, you can count on our friendly technicians to be proficient in numerous makes and models. We provide a variety of repair services from oil changes and wiper blade replacements to tire alignments and brake checks. Add to that our monthly service specials and you'll see why the automotive repair team at Seminole Toyota is a great place to bring your car for its next checkup.

Seminole Toyota is conveniently located in Sanford, Florida at 1160 Rinehart Rd. Our showroom and service center are open seven days a week, so stop in today! Read More @ SeminoleToyota.com

Monday 8:30am - 9:00pm Tuesday 8:30am - 9:00pm Wednesday 8:30am - 9:00pm Thursday 8:30am - 9:00pm Friday 8:30am - 9:00pm Saturday 8:30am - 9:00pm Sunday 11:00am - 7:00pm</content>
</result>

<result id="4">
<title>2026 Toyota Crown Signia Limited — VIN JTDACAAJ6T3052728</title>
<url>https://vehisales.com/vehicle/2026-Toyota-Crown-Signia-Limited-JTDACAAJ6T3052728</url>
<content>2026 Toyota Crown Signia Limited — VIN JTDACAAJ6T3052728

20 photos 

## 2026 TOYOTA Crown Signia Limited

$47,229

 Great price 

 New 

New Condition

0 mi Odometer

Hybrid Fuel

Continuously Variable Transmission Trans.

Finish line red Exterior

VIN JTDACAAJ6T3052728 Copy VIN to clipboard

Seminole Toyota 1160 Rinehart Road, Sanford, FL 32771

(206) 866-2559 (2068662559) seminoletoyota.com

$47,229

$6,010 below market This 2026 TOYOTA Crown Signia is listed at $47,229 against a $53,239 average for comparable listings · market range $47,079–$54,931· trade-in from $28,247

...

Price history

| Date | Price | Mileage | Seller | Location |
| --- | --- | --- | --- | --- |
| Aug 6, 2026 | $47,229 | 0 mi | Seminole Toyota | Sanford |
| Aug 7, 2026 | $48,726 | 0 mi | Seminole Toyota | Sanford |
| Aug 11, 2026 | $47,229 | 0 mi | Seminole Toyota | Sanford |

 About this vehicle 

- This new 2026 Toyota Crown Signia Limited in Finish Line Red over a black leather trim interior is for sale in Sanford, FL under VIN JTDACAAJ6T3052728.
- The $47,229 asking price is $6,010 (11%) below the typical $53,239 asked for comparable listings, in the middle band of the $47,079–$54,931 local spread.
- Right now 1,763 more 2026 Crown Signia listings of this exact factory build are on the market, and our analysis weighs this car against all of them — averaging 155 miles and 15 days on market.
- It runs a 2.5 L · 4 cyl · 188 hp engine with 4WD/4-Wheel Drive/4x4 and an Electronic Continuously Variable (e-CVT) transmission.
- The NHTSA build sheet lists 17 driver-assistance features, including backup camera, blind-spot monitoring, lane departure warning.
- This model year belongs to the Crown Signia generation 1 body produced 2025–present — any Crown Signia from these years shares the same platform and body style.
- The EPA rates the 2026 TOYOTA Crown Signia at 38 MPG combined (39 city / 37 highway), with an estimated $1,650 annual fuel cost (fueleconomy.gov).
- NHTSA lists no safety recalls for the 2026 TOYOTA Crown Signia.
- The seller behind this listing is Seminole Toyota and is currently posted on 3 marketplaces.
- The listing first appeared 5 days ago — fresher than the 15 days comparable cars typically spend on the market.
- Deal rating: Great price — $6,010 below the $53,239 median of 1763 comparable listings.

...

Vehicles within

...

VIN Breakdown 

JTD 1–3 WMI — Manufacturer Built by TOYOTA MOTOR CORPORATION (Japan)

ACAAJ 4–8 Vehicle attributes Model, body & engine: Wagon · 2.5 L · 4 cyl · 188 hp

6 9 Check digit Validates the VIN against transcription errors

T 10 Model year Code “T” = 2026

3 11 Assembly plant Factory code assigned by the manufacturer

052728 12–17 Serial number Unique production sequence of this exact vehicle

...

You can check its full history report and window sticker via the links on this page.</content>
</result>

<result id="5">
<title>Toyota Virtual Showroom | Orlando & Deltona, FL | Seminole Toyota</title>
<url>https://www.seminoletoyota.com/showroom/index.htm</url>
<content>Toyota Virtual Showroom | Orlando & Deltona, FL | Seminole Toyota

 1160 Rinehart Road Directions Sanford, FL 32771 

# Reservations & Virtual Showroom

 

 Horsepower 

 

### 2027 Toyota bZ SUV

- Starting at: $34,980 

 

### 2027 Toyota bZ Woodland SUV

- Starting at: $45,380 

 

### 2027 Toyota C-HR SUV

- Starting at: $37,080 

 

### 2027 Toyota Camry Sedan

- Starting at: $29,700 

 

### 2027 Toyota Corolla Sedan

- Starting at: $23,325 

 

### 2027 Toyota Corolla Hatchback Hatchback

- Starting at: $24,780 

 

### 2027 Toyota Corolla Hybrid Sedan

- Starting at: $25,175 

 

### 2027 Toyota Crown Sedan

- Starting at: $41,640 

 

### 2027 Toyota GR86 Coupe

- Starting at: $31,500 

 

### 2027 Toyota Land Cruiser SUV

...

- Starting at: $28,755 

 

### 2027 Toyota Prius Plug-In Hybrid Hatchback

- Starting at: $33,980 

 

### 2026 Toyota 4Runner SUV

- Starting at: $42,070 

 

### 2026 Toyota 4Runner i-FORCE MAX SUV

- Starting at: $53,290 

 

### 2026 Toyota Corolla Cross SUV

- Starting at: $25,235 

 

### 2026 Toyota Corolla Cross Hybrid SUV

- Starting at: $29,595 

 

### 2026 Toyota Corolla Hybrid Sedan

- Starting at: $24,975 

 

### 2026 Toyota Crown Signia SUV

 

### 2026 Toyota GR Corolla Hatchback</content>
</result>
---


### Turn 88 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [New 2026 Toyota Crown Signia SUV in Waterford | Photos, Specs & Inventory | Metro Detroit](https://www.szottm59toyota.com/showroom/2026/Toyota/Crown%20Signia/SUV.htm)
2. [2026 Toyota Crown Signia](https://www.woodbinetoyota.ca/inventory/new/4055/2026/Toyota/Crown%20Signia)
3. [New 2026 Toyota Crown Signia Limited in Auburn, WA - Doxon Toyota](https://www.doxontoyota.com/auto/new-2026-toyota-crown-signia-auburn-wa/122746613/)
4. [Twice is Nice: Toyota Crown Signia Adds Two-Tone Paint for 2026 - Toyota USA Newsroom](https://pressroom.toyota.com/twice-is-nice-toyota-crown-signia-adds-two-tone-paint-for-2026/)
5. [Now on sale: The 2026 Toyota Crown Signia Dec 18, 2025](https://www.toyota.ca/en/discover/news/2025/now-on-sale--the-2026-toyota-crown-signia/)

Synthesis:
T3042798 is a 2026 Toyota Crown Signia Limited AWD at Szott M-59 Toyota in Waterford, Michigan. It has Oxygen White exterior paint and Saddle Tan leather interior, with an advertised price of $50,316 and total SRP of $54,509. [1]

Highlights:
<result id="1">
<title>New 2026 Toyota Crown Signia SUV in Waterford | Photos, Specs & Inventory | Metro Detroit</title>
<url>https://www.szottm59toyota.com/showroom/2026/Toyota/Crown%20Signia/SUV.htm</url>
<content>New 2026 Toyota Crown Signia SUV in Waterford | Photos, Specs & Inventory | Metro Detroit

 4178 Highland Road Directions Waterford, MI 48328 

# New Toyota Showroom

 

- Black 
- Bronze Age 
- Bronze Age w Black Roof 
- Finish Line Red 
- Finish Line Red w Black Roof 
- Oxygen White 
- Oxygen White w Black Roof 
- Storm Cloud 
- Storm Cloud w Black Roof 

 

- 
- 

 City mpg: 39 

 Highway mpg: 37 

Actual rating will vary with options, driving conditions, habits and vehicle condition. 

## 2026 Toyota Crown Signia SUV Overview

The standard features of the Toyota Crown Signia XLE include Dynamic Force 2.5L I-4 188hp hybrid powertrain , 2-speed CVT transmission with overdrive, 4-wheel anti-lock brakes (ABS), Dynamic Navigation (3-year trial) integrated navigation system with voice activation, Side seat mounted airbags, Curtain 1st and 2nd row overhead airbags, driver and passenger knee airbags, Airbag occupancy sensor, Air conditioning, 19" aluminum wheels, All-wheel, Cruise control, Full-Speed Range Dynamic Radar Cruise Control (DRCC) distance pacing

### 2026 Toyota Crown Signia SUV 

Starting at: $44,490 

#### Inventory

- 

### New 2026 Toyota Crown Signia Limited LIMITED All-Wheel Drive

- Total SRP:$53,219

Engine:
: 2.5L 4-Cyl. Hybrid Engine,
Transmission:
: Electronically controlled Continuously Variable Transmission (ECVT),
MPG Range:
: 39/37,
Exterior Color:
: Oxygen White,

Interior Color:
: Saddle Tan Leather,
Trim:
: Limited,
Mileage:
: miles,

More…

 View Details 
- 

### New 2026 Toyota Crown Signia Limited LIMITED All-Wheel Drive

- Total SRP:$54,509
- Dealer Savings:$4,193
- Advertised Price:$50,316

Engine:
: 2.5L 4-Cyl. Hybrid Engine,
Transmission:
: Electronically controlled Continuously Variable Transmission (ECVT),
MPG Range:
: 39/37,
Exterior Color:
: Oxygen White,
Interior Color:
: Saddle Tan Leather,

Stock #:
: T3042798,
Trim:
: Limited,
Mileage:
: miles,

More…

 View Details

...

- Engine liters - 2.5L
- Compressor - Not Available
- Cylinder configuration - I-4
- Horsepower - 188hp @ 6,000RPM
- Torque - 178 lb.-ft. @ 4,300RPM
- Number of valves - 16
- Variable valve control 
- Variable intake manifold 
- Engine location - front
- Hybrid electric powertrain type - HEV (hybrid electric vehicle)
- Hybrid traction battery gross capacity (kWh) - 18
- Electric motor horsepower - 180hp @ RPM
- Hybrid system net power - 240hp @ RPM
- Recommended fuel - Regular Unleaded
- Transmission - continuously variable automatic
- Mode select transmission 
- Manual-shift auto 
- Drive type - all-wheel
- Limited slip differential - brake actuated
- Fuel economy combined - 38mpg
- Fuel tank capacity - 14.5gal.
- Alternator hybrid electric motor 
- Starter hybrid electric motor 
- Electric motor 1 torque - 199 lb.-ft.
- Electric motor 2 torque - hp
- Electric motor 2 torque - 89 lb.-ft.
- Standard fuel economy fuel type - gasoline
- Hybrid traction battery voltage - 230
- Hybrid traction battery type - nickel metal hydride (NiMH)
- Hybrid traction battery capacity (Ah) - 5.0
- Powertrain number of motors - 2
- Fuel economy city - 39mpg
- Fuel economy highway - 37mpg

...

#### Trims

| | MSRP | Engine | Transmission | City/Hwy mpg |
| --- | --- | --- | --- | --- |
| XLE Search New | $44,490 | 188-hp 2.5L 4-cyl | continuously variable auto | 39 / 37 |
| Limited Search New | $48,890 | 188-hp 2.5L 4-cyl | continuously variable auto | 39 / 37 |</content>
</result>

<result id="2">
<title>2026 Toyota Crown Signia</title>
<url>https://www.woodbinetoyota.ca/inventory/new/4055/2026/Toyota/Crown%20Signia</url>
<content># 2026 Toyota Crown Signia

2026 Toyota Crown Signia

 Toyota 

CAD 0 https://schema.org/NewCondition

2026 Toyota Crown Signia 2026 2026

 Toyota 

 Toyota 

Crown Signia JTDACAAJ8T3042699 Gasoline Limited - Advanced Technology Package (Premium Paint) Saddle Tan AWD Sport Utility Oxygen White

 0 KMT 

INC1568698

 6 L/100 km City 

 6.2 L/100 km Highway 

2026 Toyota Crown Signia

 Limited - Advanced Technology Package (Premium Paint) 

 VIN: JTDACAAJ8T3042699 

 Stock Number: INC1568698 

 Call Us @ 416.741.3222

...

Year

 2026 

 

Make

 Toyota 

 

Model

 Crown Signia 

 

Trim

 Limited - Advanced Technology Package (Premium Paint) 

 

VIN

 JTDACAAJ8T3042699 

 

Stock Number

 INC1568698 

 

Category

 N/A 

 

Type

 New 

 

Interior Color

 Saddle Tan 

 

Exterior Color

 Oxygen White 

 

Seats

 N/A 

 

Body Style

 Sport Utility 

 

Body Type

 Wagon 

 

Engine

 N/A 

 

Transmission

 

Displacement

 2.5 

 

Horsepower

 N/A 

 

Fuel

 Gasoline 

 

Drivetrain

 AWD 

 

Kilometers

 0 KM 

 

Classification

 Station Wagon 

 

Efficiency City

 6 L/100 km 

 

Efficiency Highway

 6.2 L/100 km</content>
</result>

<result id="3">
<title>New 2026 Toyota Crown Signia Limited in Auburn, WA - Doxon Toyota</title>
<url>https://www.doxontoyota.com/auto/new-2026-toyota-crown-signia-auburn-wa/122746613/</url>
<content>STOCK 43126 VIN JTDACAAJ4T3052727

800-590-6024

# New 2026 Toyota Crown Signia Limited 2.5L 4-Cyl. Hybrid Engine All-Wheel Drive in Auburn, WA

 TSRP[univ_dph_includes] 
: $53,519 
 Negotiable Documentary Service Fee[Dealer Fees] 
: + $200 
 Advertised Price[Advertise Price] 
: $53,719 

 TSRP[univ_dph_includes] 
: $53,519 
 Negotiable Documentary Service Fee[Dealer Fees] 
: + $200 
 Advertised Price[Advertise Price] 
: $53,719 

 Sale Pending. Vehicle may be in transit. Contact dealer to confirm. Estimated Availability 08/28/26. 

Toyota Safety Sense

 Factory Window Sticker 

Vehicle Description

Sunroof/Moonroof

Cruise Control

Navigation

Bluetooth

Premium Sound

Heated Seat

Heated Steering Wheel

Sat Radio

Android Auto

Apple CarPlay

Reverse Camera

Parking Assist

Trim Limited

Stock # 43126

VIN JTDACAAJ4T3052727

Exterior Color Oxygen White [extra_cost_color]

Interior Color Saddle Tan leather trim

Fuel Economy City:39 Hwy:37

Doors 4

Passengers 5

Engine 2.5L 4-Cyl. Hybrid Engine

Transmission

Electronically Controlled Continuously Variable Transmission (ECVT)

Drivetrain AWD

...

This TOYOTA Toyota Crown Signia Limited comes with plentiful amenities. Powering this vehicle is a robust 2.5L 4-Cyl. Hybrid Engine engine and a Electronically controlled Continuously Variable Transmission (ECVT) transmission. This vehicle is available in Oxygen White with Saddle Tan leather trim… This TOYOTA Toyota Crown Signia Limited comes with plentiful amenities. Powering this vehicle is a robust 2.5L 4-Cyl. Hybrid Engine engine and a Electronically controlled Continuously Variable Transmission (ECVT) transmission. This vehicle is available in Oxygen White with Saddle Tan leather trim interior. Connectivity Group includes: Auxiliary audio input (Bluetooth), Electronic messaging assistance (voice operated), Hands-free phone call integration (voice operated), Navigation system (voice operated), Power outlet(s) (USB-C front). Technology include: Electronic messaging assistance (voice operated), Hands-free phone call integration (voice operated), Internet radio app (Gracenote), Navigation system (voice operated), Radio (AM/FM). TOYOTA Toyota Crown Signia Limited Features: Armrests (rear center with cupholders), Armrests (rear folding), Center console (front console with armrest and storage), Driver seat (heated), Driver seat (ventilated). Come See Us: Visit Doxon Toyota of Auburn today, located at 3405 Auburn Way North Auburn WA 98002 to find the right TOYOTA Toyota Crown Signia model for you!(more)</content>
</result>

<result id="4">
<title>Twice is Nice: Toyota Crown Signia Adds Two-Tone Paint for 2026 - Toyota USA Newsroom</title>
<url>https://pressroom.toyota.com/twice-is-nice-toyota-crown-signia-adds-two-tone-paint-for-2026/</url>
<content>- XLE and Limited Grades with Toyota Hybrid System and AWD Standard
- Limited Grade Adds Two-Tone Exterior Paint for 2026, Pairing a Black Roof with Storm Cloud, Oxygen White, Finish Line Red, or Bronze Age Colors
- Stylish Exterior with Color Matched Grille, Sleek Design, and Available 21-inch Wheels
- Premium Interior with Seating for Five and Fold-Flat Second Row for a 6.5-foot Long Cargo Area
- Quiet Cabin with Standard Leather-trimmed Seating, Soft Touch Materials, and Available Panoramic Glass Roof
- 12.3-inch Toyota Audio Multimedia Touchscreen and Toyota Safety Sense 3.0 Standard
- Impressive 240 HP Hybrid System Net Output with EPA-Estimated 38 MPG Combined Rating

...

Two Grades, 100% Hybrid, 100% All Wheel Drive The 2026 Toyota Crown Signia brings a unique combination of style, comfort and performance. Available in XLE and Limited grades in a choice of five color options that include Storm Cloud, Bronze Age, Finish Line Red, Black, or Oxygen White. The Limited grade also has available two-tone paint, pairing a black roof with Storm Cloud, Oxygen White, Finish Line Red, or Bronze Age colors. Interior colors come in a choice of Black or Saddle Tan.</content>
</result>

<result id="5">
<title>Now on sale: The 2026 Toyota Crown Signia Dec 18, 2025</title>
<url>https://www.toyota.ca/en/discover/news/2025/now-on-sale--the-2026-toyota-crown-signia/</url>
<content>Toyota Canada offers the Crown Signia in 11 colour combinations. Oxygen White, Storm Cloud, Black, and two-tone Oxygen White with a Black roof may be matched with Black or Saddle Tan interiors. Three additional two-tone colour schemes feature a Black Roof and Black interior: Storm Cloud, Bronze Age, and Finish Line Red.</content>
</result>
---

Title: Twice is Nice: Toyota Crown Signia Adds Two-Tone Paint for 2026 - Toyota USA Newsroom
URL: https://pressroom.toyota.com/twice-is-nice-toyota-crown-signia-adds-two-tone-paint-for-2026/
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\f4112f06-76fb-42c2-8574-6ea0e55e6b3b.txt
Size: 20.6 KB, 179 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---


### Turn 89 (Human)
<timestamp>Monday, Nov 16, 2026, 12:52 PM (UTC-5)</timestamp>
<user_query>
why do the first two have broken links and the last is not to a specific car, but to a list of cars?
</user_query>

### Turn 90 (Assistant)
I’ll open the #carsearch post and check those links against the listings they point at.
[tool_request: CallDynamicTool]
- arguments: {"channel_id":"C0CJ56E2WCA","limit":10,"response_format":"detailed"}
- mcpDetails: {"description":"Read the Crown post in #carsearch"}
- namespace: user-slack
- toolName: slack_read_channel

### Turn 91 (Function)
[tool_response]
{"messages":"Channel: #carsearch (C0CJ56E2WCA)\n\n=== Message from Cursor <botuser-T0CJ01ALV8D-B0CJ5UK5MGA@slack-bots.com> (U0CJ45MGQNS) at 2026-11-16 12:51:19 EST === \nMessage TS: 1794851479.866319\n<https:\/\/www.advantagetoyotany.com\/new-Valley+Stream-2025-Toyota-Crown+Signia-Limited-JTDACAAJ9S3033752> \u2014 2025 Crown Signia Limited \u2014 new \u2014 $52,475 \u2014 Oxygen White \u2014 Saddle Tan \u2014 Valley Stream, NY \u2014 dealer or carrier can deliver to Wallace, NC\n<https:\/\/www.toyotacarlsbad.com\/new\/Toyota\/2026-Toyota-Crown-Signia-5b5133a6ac184375b27954459cab9646.htm> \u2014 2026 Crown Signia Limited \u2014 new \u2014 $51,601 \u2014 Oxygen White \u2014 Saddle Tan \u2014 Carlsbad, CA \u2014 dealer or carrier can deliver to Wallace, NC\n<https:\/\/www.cargurus.com\/Cars\/m-Seminole-Toyota-sp54204> \u2014 2025 Crown Signia Limited \u2014 used \u2014 8,761 mi \u2014 $46,794 \u2014 Oxygen White \u2014 Saddle Tan \u2014 Sanford, FL \u2014 dealer or carrier can deliver to Wallace, NC\n<https:\/\/cursor.com\/agents\/bc-0f3fe5d6-9cf8-450d-a59d-9895668e4b9f|Open in Cursor> \u00b7 Grok 4.7 \u00b7 <https:\/\/cursor.com\/custom-agents\/8636a5dc-e1db-11f1-8120-06b44be262b7|Toyota Crown daily search>\n\n=== Message from Cursor <botuser-T0CJ01ALV8D-B0CJ5UK5MGA@slack-bots.com> (U0CJ45MGQNS) at 2026-11-16 11:57:08 EST === \nMessage TS: 1794848228.631299\n<@U0CJ45MGQNS|Cursor> has joined the channel\n\n=== Message from Jimmie Saylor <jlsaylo@gmail.com> (U0CJZNKCQD6) at 2026-11-16 11:06:05 EST === \nMessage TS: 1794845165.903359\n<@U0CJZNKCQD6|Jimmie Saylor> has joined the channel\n\n=== Message from Brooks Saylor <bsaylo@gmail.com> (U0CHPU7KQ87) at 2026-11-16 10:51:41 EST === \nMessage TS: 1794844301.690669\n<@U0CHPU7KQ87|Brooks Saylor> has joined the channel","pagination_info":"There are no more messages available.\n"}

### Turn 92 (Assistant)
The post is in #carsearch. I’m checking each of those three URLs and looking up the actual car pages.
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.advantagetoyotany.com/new-Valley+Stream-2025-Toyota-Crown+Signia-Limited-JTDACAAJ9S3033752"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.toyotacarlsbad.com/new/Toyota/2026-Toyota-Crown-Signia-5b5133a6ac184375b27954459cab9646.htm"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.cargurus.com/Cars/m-Seminole-Toyota-sp54204"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find the live vehicle page for the Valley Stream Crown Signia VIN that the Slack link missed.","search_term":"JTDACAAJ9S3033752 Advantage Toyota Valley Stream Crown Signia"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find the live Carlsbad Crown Signia page and the specific Sanford VIN listing.","search_term":"2026 Toyota Crown Signia Limited Oxygen White Saddle Tan Toyota Carlsbad JTDACAAJXS3021125 listing"}
- namespace: cursor
- toolName: WebSearch

### Turn 93 (Function)
[tool_response]
Error fetching URL https://www.advantagetoyotany.com/new-Valley+Stream-2025-Toyota-Crown+Signia-Limited-JTDACAAJ9S3033752: Error fetching URL, status code: 404 Not Found

### Turn 94 (Function)
[tool_response]
Error fetching URL https://www.toyotacarlsbad.com/new/Toyota/2026-Toyota-Crown-Signia-5b5133a6ac184375b27954459cab9646.htm: Error fetching URL, status code: 404 Not Found

### Turn 95 (Function)
[tool_response]
# Content from https://www.cargurus.com/Cars/m-Seminole-Toyota-sp54204

Page image: https://static.cargurus.com/images/site/2020/01/02/13/26/david_maus_toyota-pic-7539197720530583171-200x200.jpeg

Seminole Toyota - Sanford, FL

# Seminole Toyota - 286 Cars for Sale

1160 Rinehart Road, Sanford, FL, 32771

Sales: (206) 866-2559 (+12068662559)

Service: (855) 796-9891 (+18557969891)

### 4.42

Read 12 reviews

Open • Closes at 9:00 PM

New / Used / CPO

NHTSA overall safety rating

Specs

Year: 
: 2025 
Make: 
: Kia 
Model: 
: Telluride 
Body type: 
: SUV / Crossover 
Doors: 
: 4 doors 
Drivetrain: 
: Front-Wheel Drive 
Engine: 
: 291 hp 3.8L V6 
Exterior color: 
: Ebony Black 
Combined gas mileage: 
: 23 MPG 
Fuel type: 
: Gasoline 
Interior color: 
: Black 
Transmission: 
: 8-Speed Automatic 
Mileage: 
: 26,024 
Stock #: 
: TM084744A 
VIN: 
: 5XYP24GC2SG602623 

Price drop

-$1,000

##### 2025 Kia Telluride

Learn more about this 2025 Kia Telluride

LX FWD

26,024 mi

Sanford, FL

Great Deal

$29,892

#### $28,892

Price includes fees

$504/mo est.

Year: 
: 2024 
Make: 
: Toyota 
Model: 
: Corolla Cross Hybrid 
Body type: 
: SUV / Crossover 
Doors: 
: 4 doors 
Drivetrain: 
: All-Wheel Drive 
Engine: 
: 2L I4 Hybrid 
Exterior color: 
: Celestite 
Combined gas mileage: 
: 42 MPG 
Fuel type: 
: Hybrid 
Interior color: 
: Black/Gray 
Transmission: 
: Continuously Variable Transmission 
Mileage: 
: 45,700 
Stock #: 
: TC024719A 
VIN: 
: 7MUFBABG2RV031917 

-$1,200

##### 2024 Toyota Corolla Cross Hybrid

SE AWD

45,700 mi

$27,892

#### $26,692

$469/mo est.

Year: 
: 2026 
Make: 
: Chevrolet 
Model: 
: Equinox 
Body type: 
: SUV / Crossover 
Doors: 
: 4 doors 
Drivetrain: 
: Front-Wheel Drive 
Engine: 
: 175 hp 1.5L I4 
Exterior color: 
: Summit White 
Combined gas mileage: 
: 27 MPG 
Fuel type: 
: Gasoline 
Interior color: 
: Black 
Transmission: 
: Continuously Variable Transmission 
Mileage: 
: 27,703 
Stock #: 
: TL319937Q 
VIN: 
: 3GNAXHEG4TL242521 

##### 2026 Chevrolet Equinox

LT FWD

27,703 mi

#### $23,092

$402/mo est.

Year: 
: 2020 
Make: 
: Ford 
Model: 
: Expedition 
Body type: 
: SUV / Crossover 
Doors: 
: 4 doors 
Drivetrain: 
: Four-Wheel Drive 
Engine: 
: 400 hp 3.5L V6 
Exterior color: 
: Black 
Combined gas mileage: 
: 18 MPG 
Fuel type: 
: Gasoline 
Interior color: 
: Black (Ebony) 
Transmission: 
: Automatic 
Mileage: 
: 116,568 
Stock #: 
: TS053322A 
VIN: 
: 1FMJK1MT2LEA72958 

MAX Platinum 4WD

116,568 mi

#### $25,992

$473/mo est.

Year: 
: 2025 
Make: 
: Toyota 
Model: 
: Corolla Cross Hybrid 
Body type: 
: SUV / Crossover 
Doors: 
: 4 doors 
Drivetrain: 
: All-Wheel Drive 
Engine: 
: 2L I4 Hybrid 
Exterior color: 
: Jet Black 
Combined gas mileage: 
: 42 MPG 
Fuel type: 
: Hybrid 
Interior color: 
: Black/Red 
Transmission: 
: Continuously Variable Transmission 
Mileage: 
: 53,117 
Stock #: 
: TW028146A 
VIN: 
: 7MUFBABGXSV088713 

##### 2025 Toyota Corolla Cross Hybrid

Nightshade AWD

53,117 mi

#### $28,292

$493/mo est.

Year: 
: 2019 
Make: 
: BMW 
Model: 
: X6 
Body type: 
: SUV / Crossover 
Doors: 
: 4 doors 
Drivetrain: 
: All-Wheel Drive 
Engine: 
: 300 hp 3L I6 
Exterior color: 
: Alpine White 
Combined gas mileage: 
: 21 MPG 
Fuel type: 
: Gasoline 
Interior color: 
: Cognac 
Transmission: 
: 8-Speed Automatic 
Mileage: 
: 69,485 
Stock #: 
: VU798831A 
VIN: 
: 5UXKU2C55K0Z65597 

##### 2019 BMW X6

69,485 mi

Sanford, FL

Good Deal

Deal rating information

#### $26,192

Price includes fees

$477/mo est.

No accidents

Sunroof/Moonroof

Year: 
: 2021 
Make: 
: Chevrolet 
Model: 
: Tahoe 
Body type: 
: SUV / Crossover 
Doors: 
: 4 doors 
Drivetrain: 
: 4X2 
Engine: 
: 355 hp 5.3L V8 
Exterior color: 
: Cherry Red Tintcoat 
Fuel type: 
: Gasoline 
Interior color: 
: Jet Black/Victory Red 
Mileage: 
: 84,017 
Stock #: 
: TX104630A 
VIN: 
: 1GNSCRKDXMR307608 

##### 2021 Chevrolet Tahoe

Learn more about this 2021 Chevrolet Tahoe

RST RWD

84,017 mi

Sanford, FL

Fair Deal

Deal rating information

#### $37,692

Price includes fees

$680/mo est.

1 owner

Third Row Seating

Year: 
: 2026 
Make: 
: Nissan 
Model: 
: Pathfinder 
Body type: 
: SUV / Crossover 
Doors: 
: 4 doors 
Drivetrain: 
: Front-Wheel Drive 
Engine: 
: 284 hp 3.5L V6 
Exterior color: 
: Gray (Gun Metallic) 
Combined gas mileage: 
: 24 MPG 
Fuel type: 
: Gasoline 
Interior color: 
: Black (Charcoal) 
Transmission: 
: 9-Speed Automatic 
Mileage: 
: 9,397 
Stock #: 
: TC200109P 
VIN: 
: 5N1DR3BS4TC200109 

##### 2026 Nissan Pathfinder

SV FWD

9,397 mi

#### $32,492

Price includes fees

$565/mo est.

NHTSA 5 star safety rating

Year: 
: 2021 
Make: 
: Toyota 
Model: 
: RAV4 Prime 
Body type: 
: SUV / Crossover 
Doors: 
: 4 doors 
Drivetrain: 
: All-Wheel Drive 
Engine: 
: 2.5L I4 Hybrid 
Exterior color: 
: Super White 
Combined gas mileage: 
: 96 MPG 
Fuel type: 
: Hybrid 
Interior color: 
: Black 
Transmission: 
: Continuously Variable Transmission 
Mileage: 
: 48,060 
Stock #: 
: TY612639A 
VIN: 
: JTMAB3FV8MD060951 

-$900

##### 2021 Toyota RAV4 Prime

SE AWD

48,060 mi

$32,192

#### $31,292

$565/mo est.

1 owner

Year: 
: 2019 
Make: 
: Subaru 
Model: 
: Ascent 
Body type: 
: SUV / Crossover 
Doors: 
: 4 doors 
Drivetrain: 
: All-Wheel Drive 
Engine: 
: 260 hp 2.4L H4 
Exterior color: 
: Abyss Blue Pearl 
Combined gas mileage: 
: 24 MPG 
Fuel type: 
: Gasoline 
Interior color: 
: White (Warm Ivory) 
Transmission: 
: Continuously Variable Transmission 
Mileage: 
: 107,715 
Stock #: 
: TS007882A 
VIN: 
: 4S4WMACD8K3476903 

##### 2019 Subaru Ascent

Premium 8-Passenger AWD

107,715 mi

#### $15,792

$288/mo est.

NHTSA 5 star safety rating

Year: 
: 2024 
Make: 
: Subaru 
Model: 
: Crosstrek 
Body type: 
: SUV / Crossover 
Doors: 
: 4 doors 
Drivetrain: 
: All-Wheel Drive 
Engine: 
: 152 hp 2L H4 
Exterior color: 
: Ice Silver Metallic 
Combined gas mileage: 
: 30 MPG 
Fuel type: 
: Gasoline 
Interior color: 
: Black 
Transmission: 
: Continuously Variable Transmission 
Mileage: 
: 34,841 
Stock #: 
: TW125019A 
VIN: 
: JF2GUADC9R8373387 

##### 2024 Subaru Crosstrek

Premium AWD

$25,147

#### $24,492

$430/mo est.

Year: 
: 2022 
Make: 
: BMW 
Model: 
: 8 Series 
Body type: 
: Coupe 
Doors: 
: 2 doors 
Drivetrain: 
: Rear-Wheel Drive 
Engine: 
: 335 hp 3L I6 
Exterior color: 
: Mineral White Metallic 
Combined gas mileage: 
: 26 MPG 
Fuel type: 
: Gasoline 
Interior color: 
: Black 
Transmission: 
: 8-Speed Automatic 
Mileage: 
: 57,916 
Stock #: 
: TX406617B 
VIN: 
: WBAAE2C05NCH18582 

840i Coupe RWD

#### $38,992

$703/mo est.

Sunroof/Moonroof

Year: 
: 2025 
Make: 
: Toyota 
Model: 
: RAV4 Hybrid 
Body type: 
: SUV / Crossover 
Doors: 
: 4 doors 
Drivetrain: 
: All-Wheel Drive 
Engine: 
: 2.5L I4 Hybrid 
Exterior color: 
: Magnetic Gray Metallic 
Combined gas mileage: 
: 40 MPG 
Fuel type: 
: Hybrid 
Interior color: 
: Black 
Transmission: 
: Continuously Variable Transmission 
Mileage: 
: 53,216 
Stock #: 
: TC021023A 
VIN: 
: JTMMWRFV0SD326559 

#### $27,292

$476/mo est.

Year: 
: 2025 
Make: 
: Kia 
Model: 
: Sportage 
Body type: 
: SUV / Crossover 
Doors: 
: 4 doors 
Drivetrain: 
: Front-Wheel Drive 
Engine: 
: 187 hp 2.5L I4 
Exterior color: 
: Everlasting Silver 
Combined gas mileage: 
: 28 MPG 
Fuel type: 
: Gasoline 
Interior color: 
: Black 
Transmission: 
: 8-Speed Automatic 
Mileage: 
: 21,681 
Stock #: 
: SG297601P 
VIN: 
: 5XYK33DFXSG297601 

21,681 mi

#### $25,992

$453/mo est.

Price drop

-$600

##### 2021 Toyota RAV4 Prime

Learn more about this 2021 Toyota RAV4 Prime

XSE AWD

105,055 mi

Sanford, FL

Good Deal

Deal rating information

$28,692

#### $28,092

Price includes fees

$507/mo est.

No accidents

1 owner

Year: 
: 2024 
Make: 
: Jeep 
Model: 
: Wrangler 4xe 
Body type: 
: SUV / Crossover 
Doors: 
: 4 doors 
Drivetrain: 
: Four-Wheel Drive 
Engine: 
: 375 hp 2L I4 Hybrid 
Exterior color: 
: Silver Zynith Clearcoat 
Combined gas mileage: 
: 49 MPG 
Fuel type: 
: Hybrid 
Interior color: 
: Black 
Transmission: 
: 8-Speed Automatic 
Mileage: 
: 40,519 
Stock #: 
: RW227019P 
VIN: 
: 1C4RJXP61RW227019 

##### 2024 Jeep Wrangler 4xe

Learn more about this 2024 Jeep Wrangler 4xe

Sahara 4WD

40,519 mi

Sanford, FL

Fair Deal

Deal rating information

#### $25,992

Price includes fees

$457/mo est.

1 owner

CarPlay

Year: 
: 2024 
Make: 
: GMC 
Model: 
: Sierra 1500 
Body type: 
: Pickup Truck 
Doors: 
: 4 doors 
Drivetrain: 
: Four-Wheel Drive 
Engine: 
: 3L I6 Diesel 
Exterior color: 
: Summit White 
Combined gas mileage: 
: 19 MPG 
Fuel type: 
: Diesel 
Interior color: 
: Black (Obsidian Rush) 
Transmission: 
: Automatic 
Mileage: 
: 15,029 
Stock #: 
: TX147531A 
VIN: 
: 3GTUUFE8XRG262933 

##### 2024 GMC Sierra 1500

AT4X Crew Cab 4WD

15,029 mi

#### $59,192

Price includes fees

$1,039/mo est.

1 owner

Year: 
: 2025 
Make: 
: GMC 
Model: 
: Yukon 
Body type: 
: SUV / Crossover 
Doors: 
: 4 doors 
Drivetrain: 
: 4X2 
Engine: 
: 420 hp 6.2L V8 
Exterior color: 
: Summit White 
Fuel type: 
: Gasoline 
Interior color: 
: Jet Black 
Mileage: 
: 37,288 
Stock #: 
: SR151590Q 
VIN: 
: 1GKS1DRL7SR161846 

-$1,400

##### 2025 GMC Yukon

Denali RWD

37,288 mi

$60,392

#### $58,992

$1,028/mo est.

Third Row Seating

Year: 
: 2025 
Make: 
: Jeep 
Model: 
: Wagoneer L 
Body type: 
: SUV / Crossover 
Doors: 
: 4 doors 
Drivetrain: 
: Four-Wheel Drive 
Engine: 
: 420 hp 3L I6 
Exterior color: 
: Diamond Black Crystal Pearlcoat 
Combined gas mileage: 
: 19 MPG 
Fuel type: 
: Gasoline 
Interior color: 
: Global Black 
Transmission: 
: 8-Speed Automatic 
Mileage: 
: 19,917 
Stock #: 
: SS516676P 
VIN: 
: 1C4SJSBP1SS516676 

##### 2025 Jeep Wagoneer L

Series II 4WD

19,917 mi

#### $46,492

$810/mo est.

Year: 
: 2024 
Make: 
: Lexus 
Model: 
: ES 
Body type: 
: Sedan 
Exterior color: 
: Black (Caviar) 
Interior color: 
: Black 
Transmission: 
: 8-Speed Automatic 
Mileage: 
: 60,182 
Stock #: 
: RN056731Q 
VIN: 
: 58AJZ1B11RU176801 

##### 2024 Lexus ES

350 F SPORT 2 FWD

$33,692

#### $32,992

$580/mo est.

Sunroof/Moonroof

Year: 
: 2021 
Make: 
: Jeep 
Model: 
: Wrangler 
Body type: 
: SUV / Crossover 
Doors: 
: 4 doors 
Drivetrain: 
: Four-Wheel Drive 
Engine: 
: 285 hp 3.6L V6 
Exterior color: 
: Bright White Clearcoat 
Combined gas mileage: 
: 20 MPG 
Fuel type: 
: Gasoline 
Interior color: 
: Black 
Transmission: 
: 8-Speed Automatic 
Mileage: 
: 28,676 
Stock #: 
: TX063574B 
VIN: 
: 1C4JJXFG7MW811313 

Unlimited Rubicon 4WD

28,676 mi

#### $34,492

$623/mo est.

Year: 
: 2026 
Make: 
: Chevrolet 
Model: 
: Silverado 1500 
Body type: 
: Pickup Truck 
Doors: 
: 4 doors 
Drivetrain: 
: Four-Wheel Drive 
Engine: 
: 355 hp 5.3L V8 
Exterior color: 
: Black 
Combined gas mileage: 
: 16 MPG 
Fuel type: 
: Gasoline 
Interior color: 
: Jet Black 
Transmission: 
: Automatic 
Mileage: 
: 16,684 
Stock #: 
: V3087222A 
VIN: 
: 3GCUKFED5TG331229 

LT Trail Boss Crew Cab 4WD

16,684 mi

#### $51,392

$893/mo est.

Year: 
: 2025 
Make: 
: Nissan 
Model: 
: Sentra 
Body type: 
: Sedan 
Doors: 
: 4 doors 
Drivetrain: 
: Front-Wheel Drive 
Engine: 
: 149 hp 2L I4 
Exterior color: 
: Electric Blue Metallic 
Combined gas mileage: 
: 35 MPG 
Fuel type: 
: Gasoline 
Interior color: 
: Black (Charcoal) 
Transmission: 
: Continuously Variable Transmission 
Mileage: 
: 19,396 
Stock #: 
: SY380267P 
VIN: 
: 3N1AB8CV8SY380267 

##### 2025 Nissan Sentra

SV FWD

19,396 mi

Sanford, FL

Fair Deal

Deal rating information

#### $20,092

Price includes fees

$351/mo est.

No accidents

1 owner

### Turn 96 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [2025 Toyota Crown Signia Limited Valley Stream NY | Advantage Toyota Valley Stream JTDACAAJ9S3033752](https://www.advantagetoyotany.com/new-Valley+Stream-2025-Toyota-Crown+Signia-Limited-JTDACAAJ9S3033752)
2. [2026 Toyota Crown Signia Limited — VIN JTDACAAJ3T3050046](https://vehisales.com/vehicle/2026-Toyota-Crown-Signia-Limited-JTDACAAJ3T3050046)
3. [Advantage Toyota Valley Stream Cars for Sale | Cars.com](https://www.cars.com/dealers/182976/advantage-toyota-valley-stream/inventory/)
4. [Advantage Toyota Scion](https://linkedin.com/company/advantage-toyota-scion)
5. [Advantage Toyota](https://linkedin.com/company/advantage-toyota)

Synthesis:
JTDACAAJ9S3033752 is a 2025 Toyota Crown Signia Limited AWD hybrid at Advantage Toyota Valley Stream, listed in stock as #253153. It has Oxygen White exterior, Saddle Tan leather interior, a 2.5L hybrid engine, e-CVT transmission, and 39/37 MPG. The listed TSRP is $52,475, with a $2,490 package/accessory total. [1]

Highlights:
<result id="1">
<title>2025 Toyota Crown Signia Limited Valley Stream NY | Advantage Toyota Valley Stream JTDACAAJ9S3033752</title>
<url>https://www.advantagetoyotany.com/new-Valley+Stream-2025-Toyota-Crown+Signia-Limited-JTDACAAJ9S3033752</url>
<content>2025 Toyota Crown Signia Limited Valley Stream NY | Advantage Toyota Valley Stream JTDACAAJ9S3033752

#### Advantage Toyota Valley Stream

 Call 516-596-8386 (5165968386) Directions 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 2025 Toyota Crown Signia 

 

 

 

## 2025 Toyota Crown Signia Limited 

 In Stock 

- $52,475 TSRP 
- ---

- $52,475 TSRP 
- ---

## Visit our Store 

- Advantage Toyota Valley Stream
- 400 W Sunrise Highway Valley Stream, NY 11581-1004 

- Sales: 516-596-8386 (5165968386)
- Service: 516-596-8381 (5165968381)
- Parts: 516-596-8383 (5165968383)

## Vehicle Information 

 VIN: JTDACAAJ9S3033752 Stock #: 253153 Model Code: 4041 

- 

 Body Style 4D Sport Utility 
- Exterior Color Oxygen White 
- Interior Color Saddle Tan Leather 
- 

 City/Highway 39/37 MPG 
- 

 Engine 2.5L 4-Cyl. Hybrid Engine 
- 

 Transmission Electronically controlled Continuously Variable Transmission (ECVT) / All-Wheel Drive 
- 

 Fuel Type Hybrid 

## Highlighted Features

 Feature availability subject to final vehicle configuration. Please reference window sticker for more info. 

- Heated Steering Wheel
- 4WD/AWD
- Android Auto
- Apple CarPlay
- Heated Seats
- Keyless Entry
- Keyless Ignition System
- Power Tailgate/Liftgate
- Automatic High Beams
- Emergency Brake Assist
- Blind Spot Monitor
- Navigation System
- Parking Assistance
- Rear View Camera
- Automatic Climate Control
- Alloy Wheels
- Cruise Control

## Dealer Comments

 White 2025 Toyota Crown Signia Limited AWD Continuously Variable (ECVT) 2.5L I4 PDI DOHC 16V LEV3-SULEV30 39/37 City/Highway MPG 

## Eligible Benefits

 

 

 

 

## Package & Accessories: 

 Total: $2,490 

### Advanced Tech Package 

 Advanced Tech Package 

Panoramic View Monitor (PVM) 

Lane Change Assist (LCA) 

Traffic Jam Assist (TJA) 

Front Cross-Traffic Alert (FCTA) 

Outer mirrors with puddle lights and reverse tilt feature

Front and Rear Parking Assist with Automatic Braking (PA w/AB) 

 $1,865 

### 50 State Emissions 

 50 State Emissions 

 $0 

### Premium Paint 

 Premium Paint 

 $475 

### All-Weather Floor Liner Package 

 Includes: • All-Weather Floor Liners • All-Weather Cargo Tray 

 $150 

 Dealer Installed Accessories do not include any additional optional accessories customer may choose to add to vehicle.

...

- Drivetrain: All-Wheel Drive (AWD)
- Steering: Electric Power Steering (EPS); power-assisted rack-and-pinion
- Emission Rating: Super Ultra Low Emission Vehicle (SULEV)
- Battery: Nickel-Metal Hydride (Ni-MH)
- Suspension: Independent MacPherson strut front suspension with stabilizer bar; multi-link rear suspension with stabilizer bar
- Brakes: Electronically Controlled Braking (ECB) system with integrated regenerative braking
- Brakes: Power-assisted ventilated 12.9-in. front disc brakes; solid 12.5-in. rear disc brakes with hydraulic brake booster
- Brakes: Active Cornering Assist (ACA)
- Drive Modes: Eco, Normal, Sport drive modes

...

Vehicle

- EPA Classification: Small Station Wagons
- Gross Traction Battery Capacity (kWh): 18.1

Mileage

- Fuel Economy Est-Combined (MPG): 38
- EPA Fuel Economy Est - City (MPG): 39
- EPA Fuel Economy Est - Hwy (MPG): 37

Electrical

...

Interior Dimensions

- Passenger Capacity: 5
- Passenger Volume (ft³): 96.4
- Front Head Room (in): 37.7
- Front Leg Room (in): 42.1
- Front Shoulder Room (in): 57
- Front Hip Room (in): 54.7
- Second Head Room (in): 38.1
- Second Leg Room (in): 37.1
- Second Shoulder Room (in): 55
- Second Hip Room (in): 47.7

Summary

- Vehicle Name: Toyota Crown Signia
- Body Style: Sport Utility

Emissions

- EPA Greenhouse Gas Score: 7.0
- Tons/yr of CO2 Emissions @ 15K mi/year: 4.6

## Warranty 

- Basic Warranty: 36 months / 36,000 miles
- Drivetrain Warranty: 60 months / 60,000 miles
- Corrosion Warranty: 60 months / Unlimited miles
- Hybrid/Electric Warranty: 96 months / 100,000 miles
- Roadside Assistance Warranty: 24 months / Unlimited miles
- Maintenance Warranty: 24 month</content>
</result>

<result id="2">
<title>2026 Toyota Crown Signia Limited — VIN JTDACAAJ3T3050046</title>
<url>https://vehisales.com/vehicle/2026-Toyota-Crown-Signia-Limited-JTDACAAJ3T3050046</url>
<content>2026 Toyota Crown Signia Limited — VIN JTDACAAJ3T3050046

## 2026 TOYOTA Crown Signia Limited

$47,054

 Great price 

 New 

New Condition

0 mi Odometer

Hybrid Fuel

Continuously Variable Transmission Trans.

White Exterior

VIN JTDACAAJ3T3050046 Copy VIN to clipboard

Advantage Toyota 400 Sunrise Hwy, Valley Stream, NY 11581

(516) 604-5934 (5166045934) advantagetoyotany.com

$47,054

$6,090 below market This 2026 TOYOTA Crown Signia is listed at $47,054 against a $53,144 average for comparable listings · market range $47,003–$54,993· trade-in from $28,202

...

About this vehicle 

- This new 2026 Toyota Crown Signia Limited in White over a black interior is for sale in Valley Stream, NY under VIN JTDACAAJ3T3050046.
- The $47,054 asking price is $6,090 (11%) below the typical $53,144 asked for comparable listings, in the middle band of the $47,003–$54,993 local spread.
- Right now 1,441 more 2026 Crown Signia listings of this exact factory build are on the market, and our analysis weighs this car against all of them — averaging 172 miles and 14 days on market.
- It runs a 2.5 L · 4 cyl · 188 hp engine with 4WD/4-Wheel Drive/4x4 and an Electronic Continuously Variable (e-CVT) transmission.
- The NHTSA build sheet lists 17 driver-assistance features, including backup camera, blind-spot monitoring, lane departure warning.
- This model year belongs to the Crown Signia generation 1 body produced 2025–present — any Crown Signia from these years shares the same platform and body style.
- The EPA rates the 2026 TOYOTA Crown Signia at 38 MPG combined (39 city / 37 highway), with an estimated $1,650 annual fuel cost (fueleconomy.gov).
- NHTSA lists no safety recalls for the 2026 TOYOTA Crown Signia.
- The seller behind this listing is Advantage Toyota.
- The listing first appeared 5 days ago — fresher than the 14 days comparable cars typically spend on the market.
- Deal rating: Great price — $6,090 below the $53,144 median of 1441 comparable listings.</content>
</result>

<result id="3">
<title>Advantage Toyota Valley Stream Cars for Sale | Cars.com</title>
<url>https://www.cars.com/dealers/182976/advantage-toyota-valley-stream/inventory/</url>
<content># Advantage Toyota Valley Stream 

 (4,854 reviews) 

400 W. Sunrise Hwy, Valley Stream, NY 11581

Visit Advantage Toyota Valley Stream

| Sales hours: | 9:00am to 9:00pm |
| --- | --- |
| Service hours: | 7:00am to 4:00pm |

 View all hours 

| | Sales | Service |
| --- | --- | --- |
| Monday | 9:00am–9:00pm | 7:00am–4:00pm |
| Tuesday | 9:00am–9:00pm | 7:00am–4:00pm |
| Wednesday | 9:00am–9:00pm | 7:00am–4:00pm |
| Thursday | 9:00am–9:00pm | 7:00am–4:00pm |
| Friday | 9:00am–9:00pm | 7:00am–4:00pm |
| Saturday | 9:00am–6:00pm | 7:00am–4:00pm |

...

## 393 vehicles for sale 

 [{"</content>
</result>

<result id="4">
<title>Advantage Toyota Scion</title>
<url>https://linkedin.com/company/advantage-toyota-scion</url>
<content># Advantage Toyota Scion

Advantage Toyota Scion is a Retail company. Advantage Toyota is a Toyota dealer in Valley Stream, NY that offers a full selection of new and used Toyota vehicles, trusted service, and flexible financing. They provide a test drive for customers. Advantage Toyota Scion employs 21 people (+5.0% YoY, +1 person) and has an annual revenue of $19.7M. Headquartered in Valley Stream, New York, United States.

## About

There are a large selection of cars, trucks and SUVs available Advantage Toyota in Valley Stream. Visit our dealership today and get excellent customer service!

## Company Details
- Industry: Retail
- Headquarters: Valley Stream, United States
- Homepage: advantagetoyotany.com
- Aliases: advantage toyota of valley stream, advantage toyota scion
- LinkedIn: linkedin.com/company/advantage-toyota-scion
- Linkedin Followers: 10
- Phone: (844)-390-1487, +1 516-887-2900, 16.369.3320, 516.596.8381, 516.596.8383, 516.596.8386</content>
</result>

<result id="5">
<title>Advantage Toyota</title>
<url>https://linkedin.com/company/advantage-toyota</url>
<content># Advantage Toyota

Advantage Toyota is a Retail company. Advantage Toyota employs 61 people (-1.6% YoY, -1 person) and has an annual revenue of $2.8M. Headquartered in Barboursville, West Virginia, United States, with an office in Valley Stream.

...

## Locations
- Headquarters: barboursville, west virginia, united states (US)
- Offices: barboursville, west virginia, united states (US), valley stream, new york, united states (US)</content>
</result>
---

Title: Advantage Toyota Valley Stream Cars for Sale | Cars.com
URL: https://www.cars.com/dealers/182976/advantage-toyota-valley-stream/inventory/
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\54ed7b94-14e1-41c1-914b-5f8f4b12b609.txt
Size: 21.6 KB, 209 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---


### Turn 97 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [2027 Toyota bZ Inventory in Carlsbad, CA | Toyota Dealer](https://www.toyotacarlsbad.com/new/Toyota/2026-Toyota-Crown-Signia-5b5133a6ac184375b27954459cab9646.htm)
2. [2027 Toyota bZ Inventory in Carlsbad, CA | Toyota Dealer](https://www.toyotacarlsbad.com/new/Toyota/2026-Toyota-Crown-Signia-912e8170ac1842b56cb96808d36d3bb8.htm)
3. [New 2026 Toyota Crown Signia Limited – Carlsbad, CA – Toyota Carlsbad](https://www.drivershub.com/v/JTDACAAJ1T3055763)
4. [Toyota Digital Showroom | Toyota Carlsbad](https://www.toyotacarlsbad.com/showroom/index.htm)
5. [New 2026 Toyota Crown Signia Limited in Orange CA | JTDACAAJ4T3044871 | Toyota of Orange](https://www.toyotaoforange.com/vehicle/JTDACAAJ4T3044871/)

Synthesis:
No matching listing was found for VIN JTDACAAJXS3021125 at Toyota Carlsbad. The dealer’s current Crown Signia Limited listings shown are VIN JTDACAAJ0T3060047 (Oxygen White/Saddle Tan) and JTDACAAJ6T3061798 (Bronze Age/Black). [1][2]

Highlights:
<result id="1">
<title>2027 Toyota bZ Inventory in Carlsbad, CA | Toyota Dealer</title>
<url>https://www.toyotacarlsbad.com/new/Toyota/2026-Toyota-Crown-Signia-5b5133a6ac184375b27954459cab9646.htm</url>
<content>2027 Toyota bZ Inventory in Carlsbad, CA | Toyota Dealer

 5424 Paseo Del Norte Directions Carlsbad, CA 92008 

- Sales: 760-548-2785
- Service: 760-496-2511
- Parts: 760-438-0923

# New 2026 Toyota Crown Signia Limited All-Wheel Drive

22 Photos Video

$51,479 Total SRP $ 51,601 Advertised Price

Toyota Carlsbad Location Details

Call 760-683-0910 We’re here to help

### Ask a Question 

* Indicates a required field

### The overview

Exterior Color
: Oxygen White
Interior Color
: Saddle Tan leather trim
Body/Seating
: LIMITED/5 seats
Seats
: 5 seats
Combined Fuel Economy
: 38 Details
Battery Warranty
: 120 months / 150,000 miles

Transmission
: Electronically controlled Continuously Variable Transmission (ECVT)
Drivetrain
: All-Wheel Drive
VIN
: JTDACAAJ0T3060047
Stock Number
: 22694
Horsepower
: 188

### The highlights

- Navigation system
- Lane departure
- Leather upholstery
- Automatic temperature control
- Emergency communication system
- Wireless phone connectivity
- Exterior parking camera rear
- Front dual zone A/C
- Auto high-beam headlights
- Auto-dimming rearview mirror
- Split folding rear seat
- Memory seat

All 27 Highlights

...

Warranty

- Basic warranty: 36 months/36,000miles
- Corrosion perforation warranty: 60 months/ unlimited distance
- High voltage electrical system warranty: 96 months/100,000miles
- Maintenance warranty: 24 months/25,000miles
- Powertrain warranty: 60 months/60,000miles
- Roadside assistance coverage: 24 months/ unlimited distance
- Traction battery warranty: 120 months/150,000miles

Seats and Trim

- Front center armrest
- Front seats: bucket
- Heated front seats
- Heated rear seats
- Leather shift knob
- Leather steering wheel
- Leather upholstery
- Max seating capacity: 5
- Power 2-way driver lumbar support
- Power driver seat
- Power passenger seat
- Rear seat center armrest
- Rear seats: bench
- Rear seats Folding position: fold forward seatback
- Seat Upholstery: leather
- Split folding rear seat
- Ventilated front seats

Powertrain

- Alternator hybrid electric motor
- Compressor: Not Available
- Cylinder configuration: I-4
- Drive type: all-wheel
- Electric motor 1 torque: 199 lb.-ft.
- Electric motor 2 torque: 89 lb.-ft.
- Electric motor horsepower: 180hp @ RPM
- Engine liters: 2.5L
- Engine location: front
- Fuel economy city: 39mpg
- Fuel economy combined: 38mpg
- Fuel economy highway: 37mpg
- Fuel tank capacity: 14.5gal.
- Horsepower: 188hp @ 6,000RPM
- Hybrid electric powertrain type: HEV (hybrid electric vehicle)
- Hybrid system net power: 240hp @ RPM
- Hybrid traction battery capacity (Ah): 5.0
- Hybrid traction battery gross capacity (kWh): 18
- Hybrid traction battery type: nickel metal hydride (NiMH)
- Hybrid traction battery voltage: 230
- Limited slip differential: brake actuated
- Manual-shift auto
- Mode select transmission
- Number of valves: 16
- Powertrain number of motors: 2
- Recommended fuel: Regular Unleaded
- Standard fuel economy fuel type: gasoline
- Starter hybrid electric motor
- Torque: 178 lb.-ft. @ 4,300RPM
- Transmission: continuously variable automatic
- Variable intake manifold
- Variable valve control

...

### Notes from the dealer

You won't want to miss this excellent value! Captivating drivers with alluring style, versatile practicality and gas sipping efficiency! Toyota prioritized comfort and style by including: an outside temperature display, heated and ventilated seats, and seat memory. Smooth gearshifts are achieved thanks to the 2.5 liter 4 cylinder engine, and for added security, dynamic Stability Control supplements the drivetrain. Our sales reps are knowledgeable and professional. We'd be happy to answer any questions that you may have. We are here to help you.</content>
</result>

<result id="2">
<title>2027 Toyota bZ Inventory in Carlsbad, CA | Toyota Dealer</title>
<url>https://www.toyotacarlsbad.com/new/Toyota/2026-Toyota-Crown-Signia-912e8170ac1842b56cb96808d36d3bb8.htm</url>
<content>5424 Paseo Del Norte Directions Carlsbad, CA 92008 

- Sales: 760-548-2785
- Service: 760-496-2511
- Parts: 760-438-0923

# New 2026 Toyota Crown Signia Limited All-Wheel Drive

22 Photos

$53,779 Total SRP $ 53,901 Advertised Price

Toyota Carlsbad Location Details

Call 760-683-0910 We’re here to help

### Ask a Question 

* Indicates a required field

### The overview

Exterior Color
: Bronze Age
Interior Color
: Black leather trim
Body/Seating
: LIMITED/5 seats
Seats
: 5 seats
Combined Fuel Economy
: 38 Details
Battery Warranty
: 120 months / 150,000 miles

Transmission
: Electronically controlled Continuously Variable Transmission (ECVT)
Drivetrain
: All-Wheel Drive
VIN
: JTDACAAJ6T3061798
Stock Number
: 22505
Horsepower
: 188

...

- Navigation system
- Lane departure
- Leather upholstery
- Automatic temperature control
- Emergency communication system
- Wireless phone connectivity
- Exterior parking camera rear
- Front dual zone A/C
- Auto high-beam headlights
- Auto-dimming rearview mirror
- Split folding rear seat

...

- Alternator hybrid electric motor
- Compressor: Not Available
- Cylinder configuration: I-4
- Drive type: all-wheel
- Electric motor 1 torque: 199 lb.-ft.
- Electric motor 2 torque: 89 lb.-ft.
- Electric motor horsepower: 180hp @ RPM
- Engine liters: 2.5L
- Engine location: front
- Fuel economy city: 39mpg
- Fuel economy combined: 38mpg
- Fuel economy highway: 37mpg
- Fuel tank capacity: 14.5gal.
- Horsepower: 188hp @ 6,000RPM
- Hybrid electric powertrain type: HEV (hybrid electric vehicle)
- Hybrid system net power: 240hp @ RPM
- Hybrid traction battery capacity (Ah): 5.0
- Hybrid traction battery gross capacity (kWh): 18
- Hybrid traction battery type: nickel metal hydride (NiMH)
- Hybrid traction battery voltage: 230
- Limited slip differential: brake actuated
- Manual-shift auto
- Mode select transmission
- Number of valves: 16
- Powertrain number of motors: 2
-

...

- Transmission: continuously variable automatic</content>
</result>

<result id="3">
<title>New 2026 Toyota Crown Signia Limited – Carlsbad, CA – Toyota Carlsbad</title>
<url>https://www.drivershub.com/v/JTDACAAJ1T3055763</url>
<content>New 2026 Toyota Crown Signia Limited – Carlsbad, CA – Toyota Carlsbad

New

# 2026 Toyota Crown Signia Limited

Carlsbad, CA 

### Available listings for this vehicle

## Miles Overview

The Crown Signia is a hybrid-only wagon-like SUV that slots above the Venza in Toyota's lineup. It competes with the Subaru Outback and the Volvo V60 Cross Country for shoppers who want wagon practicality with a raised ride. The hybrid system delivers smooth, quiet acceleration around town, and the ride is composed on the highway. The cabin is upscale for a Toyota, with soft-touch materials and a spacious cargo area behind the rear seats. The Limited is the top trim, adding a panoramic glass roof and 21-inch wheels over the XLE, but you pay for the extra luxury. The hybrid 2.5L 4-Cylinder In-Line A25A-FXS hybrid pairs with an eCVT and four-wheel drive for a combined 240 net horsepower, and it returns 38 mpg combined. The Limited can be ordered with the Advanced Technology Package, which adds a head-up display and a digital rearview mirror.

## Vehicle Specs

VIN: JTDACAAJ1T3055763 Copy VIN · Stock #: 20554 Copy stock number

New, no miles Wagon Interior color: Black Fuel type: Gasoline 39 city / 37 highway MPG

2.5L I4 engine 188 horsepower All-Wheel Drive Automatic transmission

...

## Buy with Confidence

Review pricing movement and warranty coverage for added transparency.

Price History

Reduced $570

Latest -$570 · Down $570 net since first listed.

Warranty

Manufacturer Coverage

Warranty coverage details by manufacturer.

Auto Insurance

### Driver Reviews

Be the first to review the 2026 Toyota Crown Signia Limited

No reviews yet

### About this Dealer

5424 Paseo Del Norte, Carlsbad, CA, 92008 7604382000 View DriversHub Profile

Toyota Carlsbad is a franchise dealer in Carlsbad, CA. Their documentation fee is $85.

Inventory

$85</content>
</result>

<result id="4">
<title>Toyota Digital Showroom | Toyota Carlsbad</title>
<url>https://www.toyotacarlsbad.com/showroom/index.htm</url>
<content>Toyota Digital Showroom | Toyota Carlsbad

 5424 Paseo Del Norte Directions Carlsbad, CA 92008 

- Sales: 760-548-2785
- Service: 760-496-2511
- Parts: 760-438-0923

# Toyota Showroom in Carlsbad

 

### 2027 Toyota bZ SUV

- Starting at: $34,980 

 

### 2027 Toyota bZ Woodland SUV

- Starting at: $45,380 

 

### 2027 Toyota C-HR SUV

- Starting at: $37,080 

 

### 2027 Toyota Camry Sedan

- Starting at: $29,700 

 

### 2027 Toyota Corolla Sedan

- Starting at: $23,325 

 

### 2027 Toyota Corolla Hatchback Hatchback

- Starting at: $24,780 

 

### 2027 Toyota Corolla Hybrid Sedan

- Starting at: $25,175 

 

### 2027 Toyota Crown Sedan

- Starting at: $41,640 

 

### 2027 Toyota GR86 Coupe

- Starting at: $31,500 

 

### 2027 Toyota Land Cruiser SUV

- Starting at: $58,180 

 

### 2027 Toyota Prius Hatchback

- Starting at: $28,755 

 

### 2027 Toyota Prius Plug-In Hybrid Hatchback

- Starting at: $33,980 

 

### 2026 Toyota 4Runner SUV

- Starting at: $42,070 

 

### 2026 Toyota 4Runner i-FORCE MAX SUV

- Starting at: $53,290 

 

### 2026 Toyota Corolla Cross SUV

- Starting at: $25,235 

 

### 2026 Toyota Corolla Cross Hybrid SUV

- Starting at: $29,595 

 

### 2026 Toyota Corolla Hybrid Sedan

- Starting at: $24,975 

 

### 2026 Toyota Crown Signia SUV

- Starting at: $44,690 

 

### 2026 Toyota GR Corolla Hatchback

- Starting at: $40,120 

 

### 2026 Toyota GR Supra Coupe

- Starting at: $58,300</content>
</result>

<result id="5">
<title>New 2026 Toyota Crown Signia Limited in Orange CA | JTDACAAJ4T3044871 | Toyota of Orange</title>
<url>https://www.toyotaoforange.com/vehicle/JTDACAAJ4T3044871/</url>
<content>New 2026 Toyota Crown Signia Limited in Orange CA | JTDACAAJ4T3044871 | Toyota of Orange

 714.316.0115 Hours & Directions 

## New 2026 Toyota Crown Signia Limited 

Stock: 

Allocated 

 

 

 

# New 2026 Toyota Crown Signia Limited 

AWD

Vehicle is in build phase. Contact dealer to confirm availability. Estimated availability 05/16/26

## Vehicle Summary

Oxygen White

Saddle Tan Leather

 VIN JTDACAAJ4T3044871 

 Stock # 

Allocated 

 Condition New 

 Exterior Oxygen White 

 Interior Saddle Tan Leather 

 Engine 2.5L 4-Cyl. Hybrid Engine 

 Fuel Type Hybrid 

 Drivetrain AWD 

 Transmission Electronically controlled Continuously Variable Transmission (ECVT) 

 Location Toyota of Orange

...

#### Our Customers Love Us

 1400 N Tustin St Orange, CA 92867 

CALL NOW: 714.316.0115

...

##### Get Directions

1400 N Tustin St Orange, CA 92867 

Dealership Name (as listed on BAR registration): TOYOTA OF ORANGE INC

Dealership Phone Number (as listed with BAR): 714-639-6750</content>
</result>
---


### Turn 98 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find a live vehicle page for the Valley Stream VIN, since the dealer slug returns 404.","search_term":"\"JTDACAAJ9S3033752\" site:cars.com OR site:cargurus.com OR site:autotrader.com"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find a live vehicle page for the Carlsbad Crown Signia VIN JTDACAAJ0T3060047.","search_term":"\"JTDACAAJ0T3060047\" Toyota Carlsbad Crown Signia"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find the individual CarGurus or dealer listing for the Sanford Crown Signia, not the dealer lot page.","search_term":"\"JTDACAAJXS3021125\" Crown Signia Sanford listing"}
- namespace: cursor
- toolName: WebSearch
[tool_request: GetDynamicTools]
- namespace: user-slack
- pattern: update|edit|delete

### Turn 99 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Vehicle History Report & VIN Check - Autotrader](https://www.autotrader.com/camp/vehicle-history-report-vin-check)
2. [NHTSA Launches VIN-Searchable Recall Finder | Cars.com](https://www.cars.com/articles/nhtsa-launches-vin-searchable-recall-finder-1420663005175/)
3. [2023 Toyota Tacoma TRD Sport Double Cab 4WD - $41,990 - CarGurus](https://www.cargurus.com/details/445531814)
4. [2019 Toyota Tacoma TRD Off Road Double Cab 4WD - $33,599 - CarGurus](https://www.cargurus.com/details/455651108)
5. [2021 Toyota Tacoma TRD Off Road Double Cab 4WD - $43,353 - CarGurus](https://www.cargurus.com/details/444544134)

Synthesis:
JTDACAAJ9S3033752 appears to be a 17-character VIN. The provided results do not identify the vehicle or its history. Use a VIN-check service or NHTSA’s VIN lookup to retrieve its make, model, year, recalls, and history. [1][2]

Highlights:
<result id="1">
<title>Vehicle History Report & VIN Check - Autotrader</title>
<url>https://www.autotrader.com/camp/vehicle-history-report-vin-check</url>
<content>To get started, use this FREE vehicle search that gives you the number of records as reported in the full AutoCheck Vehicle History Report. For a full vehicle history (with information about those records) you’ll want to run a full AutoCheck Vehicle History Report.

...

Where can I find the VIN?

Each car and truck built after 1980 has been stamped by the manufacturer with a unique vehicle identification number or VIN. The VIN is unique to the vehicle the way your fingerprint is unique to you, and it’s how we are able to deliver critical vehicle specific data in the AutoCheck® vehicle history report.

Looking for the VIN? Here’s where you’ll find it:

- On the driver’s side dashboard near the windshield
- Inside the driver’s side door near the latch
- On the owner’s insurance card

Specialty plate?

TIP: Searching for a specialty license plate? Don’t forget to include the specialty code — because we can’t find the car without it (it’s usually in tiny letters).

# With a Full AutoCheck Vehicle History Report, Here Are Some Things You’ll Learn:

- If the vehicle has any reported accidents
- Repair records
- Reported odometer problems
- Open recalls
- If the vehicle has previously sustained major flood or frame damage

- How many previous owners
- If the vehicle was stolen or repossessed
- Any odometer rollback issues
- Reported inspections</content>
</result>

<result id="2">
<title>NHTSA Launches VIN-Searchable Recall Finder | Cars.com</title>
<url>https://www.cars.com/articles/nhtsa-launches-vin-searchable-recall-finder-1420663005175/</url>
<content>Now there’s a place you can find this information. The National Highway Traffic Safety Administration just launched a tool on its website where you can look up a car by its vehicle identification number to view its recalls. It’s at www.safercar.gov/vinlookup. You can find the VIN at the base of the driver’s side of the windshield, just beneath the glass.

It isn’t just a tool to see what recalls have been announced on a prospective vehicle; it also shows you if those recalls have been completed or not on that specific car.

The database has been a long time coming; NHTSA announced plans for it in August 2013, setting a deadline of Aug. 14, 2014, for automakers to furnish the necessary data and update it weekly. Most automakers allow you to look up recall information by VIN on dedicated portals through their websites; NHTSA’s site will have all makes and models. You can also look up your own car to see if there are any outstanding recalls. Then, of course, you should visit your local dealership and have the recall addressed.</content>
</result>

<result id="3">
<title>2023 Toyota Tacoma TRD Sport Double Cab 4WD - $41,990 - CarGurus</title>
<url>https://www.cargurus.com/details/445531814</url>
<content>2023 Toyota Tacoma TRD Sport Double Cab 4WD - $41,990 - CarGurus

#### 2023 Toyota Tacoma

Mileage: 26,824 · Alexandria, VA 

$41,990

Fair Deal

$850 Above market

# 2023 Toyota Tacoma TRD Sport Double Cab 4WD

Alexandria, VA

## $41,990

$42,990

Includes dealer fees

Fair Deal

$850 above market

Dealer rating

(5 reviews)

Call (833) 762-5490 Chat

## Features

- ##### Mileage

 26,824 
- ##### Drivetrain

 Four-Wheel Drive 
- ##### Exterior color

 Black 
- ##### Interior color

 Black 
- ##### MPG

 20 MPG 
- ##### Engine

 278 hp 3.5L V6 
- ##### Fuel type

 Gasoline 
- ##### Transmission

 Automatic

...

## Overview

- Make: Toyota
- Model: Tacoma
- Year: 2023
- Trim: TRD Sport
- Body type: Pickup Truck
- Exterior color: Black
- Interior color: Black
- Mileage: 26,824 mi
- Condition: Used
- VIN: 3TMCZ5AN6PM581179
- Stock number: 00LP1297

## Fuel economy

- Fuel tank size: 21 gal
- Combined gas mileage: 20 MPG
- City gas mileage: 18 MPG
- Highway gas mileage: 22 MPG
- Fuel type: Gasoline

## Performance

- Transmission: Automatic
- Drivetrain: Four-Wheel Drive
- Engine: 278 hp 3.5L V6
- Horsepower: 278 hp

## Safety

- ABS Brakes
- Adaptive Cruise Control
- Backup Camera
- Blind Spot Monitoring
- Curtain Airbags
- Driver Airbag
- Front Side Airbags
- Parking Sensors
- Passenger Airbag

## Measurements

- Doors: 4 doors
- Front legroom: 42 in
- Back legroom: 32 in
- Cabin size: Crew Cab
- Cargo volume: 60 in

...

## Dealer

Landmark Honda 

Closed • Opens today at 9:00 AM

(833) 762-5490 (+1 833-762-5490)

5125 Duke St, Alexandria, VA 22304</content>
</result>

<result id="4">
<title>2019 Toyota Tacoma TRD Off Road Double Cab 4WD - $33,599 - CarGurus</title>
<url>https://www.cargurus.com/details/455651108</url>
<content>2019 Toyota Tacoma TRD Off Road Double Cab 4WD - $33,599 - CarGurus

#### 2019 Toyota Tacoma

Mileage: 61,232 · Minneapolis, MN 

$33,599

Good Deal

$1,101 Below market

# 2019 Toyota Tacoma TRD Off Road Double Cab 4WD

Minneapolis, MN

## $33,599

Price includes fees

Good Deal

$1,101 below market

Dealer rating

(1 review)

## Features

- ##### Mileage

 61,232 
- ##### Drivetrain

 Four-Wheel Drive 
- ##### Exterior color

 Magnetic Gray Metallic 
- ##### Interior color

 Gray (Graphite) 
- ##### MPG

 18 MPG 
- ##### Engine

 278 hp 3.5L V6 
- ##### Fuel type

 Gasoline 
- ##### Transmission

 6-Speed Manual 

# Pre-qualify to know your monthly payment

No impact on credit score

Only takes minutes

## Overview

- Make: Toyota
- Model: Tacoma
- Year: 2019
- Trim: TRD Off Road
- Body type: Pickup Truck
- Exterior color: Magnetic Gray Metallic
- Interior color: Gray (Graphite)
- Mileage: 61,232 mi
- Condition: Used
- VIN: 5TFCZ5AN3KX209124
- Stock number: KX209124

## Fuel economy

- Fuel tank size: 21 gal
- Combined gas mileage: 18 MPG
- City gas mileage: 17 MPG
- Highway gas mileage: 20 MPG
- Fuel type: Gasoline

## Performance

- Transmission: 6-Speed Manual
- Drivetrain: Four-Wheel Drive
- Engine: 278 hp 3.5L V6
- Horsepower: 278 hp

...

- Parking Sensors

...

## Measurements

- Doors: 4 doors
- Front legroom: 42 in
- Back legroom: 32 in
- Cabin size: Crew Cab
- Cargo volume: 60 in

...

#### Clean title

...

#### 1 accident reported

No damage reported.

...

## Dealer

Morrie's 394 Hyundai 

Closed Today (Sun)

(612) 662-0553 (+1 612-662-0553)

6661 Wayzata Blvd, Minneapolis, MN 55426

...

### Dealer's description

Clean CARFAX. Come check out this great offering from Morrie's 394 Hyundai. We have service records available. Options include: Bluetooth, Rearview Back-up Camera, 6 Speakers, AM/FM radio: SiriusXM, Blind Spot Monitor w/Rear Cross Traffic Alert, Front Bucket Seats, Front fog lights, LED Daytime Running Lamps, Power windows, Remote keyless entry, Steering wheel mounted audio controls. Priced below KBB Fair Purchase Price! Awards: * 2019 KBB.com Best Resale Value Awards * 2019 KBB.com Brand Image Awards</content>
</result>

<result id="5">
<title>2021 Toyota Tacoma TRD Off Road Double Cab 4WD - $43,353 - CarGurus</title>
<url>https://www.cargurus.com/details/444544134</url>
<content>2021 Toyota Tacoma TRD Off Road Double Cab 4WD - $43,353 - CarGurus

#### 2021 Toyota Tacoma

Mileage: 190 · Joliet, IL 

$43,353

Good Deal

$2,818 Below market

# 2021 Toyota Tacoma TRD Off Road Double Cab 4WD

Joliet, IL

## $43,353

Includes dealer fees

Good Deal

$2,818 below market

Dealer rating

(115 reviews)

## Features

- ##### Mileage

 190 
- ##### Drivetrain

 Four-Wheel Drive 
- ##### Exterior color

 Super White 
- ##### Interior color

 Black 
- ##### MPG

 20 MPG 
- ##### Engine

 278 hp 3.5L V6 
- ##### Fuel type

 Gasoline 
- ##### Transmission

 Automatic 

## Finance in advance

No Impact on Your Credit Score

Only takes minutes

Personalized Real Rates

## Overview

- Make: Toyota
- Model: Tacoma
- Year: 2021
- Trim: TRD Off Road
- Body type: Pickup Truck
- Exterior color: Super White
- Interior color: Black
- Mileage: 190 mi
- Condition: Used
- VIN: 3TMCZ5AN7MM389913
- Stock number: 9419

## Fuel economy

- Fuel tank size: 21 gal
- Combined gas mileage: 20 MPG
- City gas mileage: 18 MPG
- Highway gas mileage: 22 MPG
- Fuel type: Gasoline

## Performance

- Transmission: Automatic
- Drivetrain: Four-Wheel Drive
- Engine: 278 hp 3.5L V6
- Horsepower: 278 hp

## Safety

- NHTSA overall safety rating:
- NHTSA frontal crash rating:
- NHTSA side crash rating:
- NHTSA rollover rating:

- ABS Brakes
- Adaptive Cruise Control
- Backup Camera
- Curtain Airbags
- Driver Airbag
- Front Side Airbags
- Passenger Airbag

## Measurements

- Doors: 4 doors
- Front legroom: 42 in
- Back legroom: 32 in
- Cabin size: Crew Cab
- Cargo volume: 60 in

...

#### Clean title

No issues reported.

#### 0 accidents reported

No accidents or damage reported.

...

On the market longer than average. There may be flexibility on price.

...

## Dealer

Motor Cars of Chicago (217) 773-5809 (+1 217-773-5809)

3301 Essington Rd, Joliet, IL 60435

...

Air filtration, Front air conditioning, Front air conditioning zones: single, Airbag deactivation: occupant sensing passenger, Front airbags: dual, Knee airbags: dual front, Side airbags: front, Side curtain airbags: front / rear, Antenna type: diversity / mast, Auxiliary audio input: Bluetooth / iPod/iPhone / jack / USB, Radio: AM/FM / touch screen display / voice operated, Radio data system, Satellite radio: SiriusXM, Speed sensitive volume control, Total speakers: 6, ABS: 4-wheel, Braking assist, Electronic brakeforce distribution, Front brake type: ventilated disc, Power brakes, Rear brake type: drum, Floor material: carpet, Shift knob trim: leather, Steering wheel trim: leather, Adaptive cruise control, Assist handle: front / rear, Center console: front console with armrest and storage, Cupholders: front / rear, Multi-function remote: keyless entry / panic alarm, One-touch windows: 2, Overhead console: front, Power outlet(s): 115V cargo area / 12V front / USB front / USB-C front, Power steering: variable/speed-proportional, Power windows: lockout button, Reading lights: front / rear, Rearview mirror: auto-dimming, Steering wheel: tilt and telescopic, Steering wheel mounted controls: audio / cruise control / multi-function / phone / voice control, Storage: door pockets / front seatback / grocery bag holder / in bed / sunglasses holder / under rear seats, Sun visors, Wireless charging station: front, Door handle color: body-color, Exhaust tip color: stainless steel, Fender lip moldings: black, Front bumper color: body-color, Grille color: black / black surround, Mirror color: body-color, Pickup bed light, Rear bumper color: chrome, Skid plate(s): front / powertrain, Tailgate: removable, Window trim: black, Connected in-car apps: Amazon Alexa / Google POIs / Google search / Yelp, Infotainment screen size: 8 in., Smartphone integration: Android Auto / Apple CarPlay, Clock, Digital odometer, External temperature display, Fuel economy display: MPG /</content>
</result>
---


### Turn 100 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [2027 Toyota bZ Inventory in Carlsbad, CA | Toyota Dealer](https://www.toyotacarlsbad.com/new/Toyota/2026-Toyota-Crown-Signia-5b5133a6ac184375b27954459cab9646.htm)

Synthesis:
JTDACAAJ0T3060047 is a 2026 Toyota Crown Signia Limited AWD at Toyota Carlsbad, stock number 22694. It is Oxygen White with Saddle Tan leather trim, has 188 hp, and is listed at $51,479 total SRP. [1]

Highlights:
<result id="1">
<title>2027 Toyota bZ Inventory in Carlsbad, CA | Toyota Dealer</title>
<url>https://www.toyotacarlsbad.com/new/Toyota/2026-Toyota-Crown-Signia-5b5133a6ac184375b27954459cab9646.htm</url>
<content>2027 Toyota bZ Inventory in Carlsbad, CA | Toyota Dealer

 5424 Paseo Del Norte Directions Carlsbad, CA 92008 

- Sales: 760-548-2785
- Service: 760-496-2511
- Parts: 760-438-0923

# New 2026 Toyota Crown Signia Limited All-Wheel Drive

22 Photos Video

$51,479 Total SRP $ 51,601 Advertised Price

Toyota Carlsbad Location Details

Call 760-683-0910 We’re here to help

...

### The overview

Exterior Color
: Oxygen White
Interior Color
: Saddle Tan leather trim
Body/Seating
: LIMITED/5 seats
Seats
: 5 seats
Combined Fuel Economy
: 38 Details
Battery Warranty
: 120 months / 150,000 miles

Transmission
: Electronically controlled Continuously Variable Transmission (ECVT)
Drivetrain
: All-Wheel Drive
VIN
: JTDACAAJ0T3060047
Stock Number
: 22694
Horsepower
: 188

...

- Basic warranty: 36 months/36,000miles
- Corrosion perforation warranty: 60

...

Powertrain

- Alternator hybrid electric motor
- Compressor: Not Available
- Cylinder configuration: I-4
- Drive type: all-wheel
- Electric motor 1 torque: 199 lb.-ft.
- Electric motor 2 torque: 89 lb.-ft.
- Electric motor horsepower: 180hp @ RPM
- Engine liters: 2.5L
- Engine location: front
- Fuel economy city: 39mpg
- Fuel economy combined: 38mpg
- Fuel economy highway: 37mpg
- Fuel tank capacity: 14.5gal.
- Horsepower: 188hp @ 6,000RPM
- Hybrid electric powertrain type: HEV (hybrid electric vehicle)
- Hybrid system net power: 240hp @ RPM
- Hybrid traction battery capacity (Ah): 5.0
- Hybrid traction battery gross capacity (kWh): 18
- Hybrid traction battery type: nickel metal hydride (NiMH)
- Hybrid traction battery voltage: 230
- Limited slip differential: brake actuated
- Manual-shift auto
- Mode select transmission
- Number of valves: 16
- Powertrain number of motors: 2
- Recommended fuel: Regular Unleaded
- Standard fuel economy fuel type: gasoline
- Starter hybrid electric motor
- Torque: 178 lb.-ft. @ 4,300RPM
- Transmission: continuously variable automatic
- Variable intake manifold
- Variable valve control</content>
</result>
---


### Turn 101 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Seminole Toyota - Sanford, FL](https://www.cargurus.com/Cars/m-Seminole-Toyota-sp54204)

Synthesis:
A 2025 Toyota Crown Signia Limited AWD is listed at Seminole Toyota in Sanford, FL. It has 8,761 miles, Oxygen White exterior, Saddle Tan interior, hybrid 2.5L engine, and is priced at $46,794. VIN: JTDACAAJXS3021125; stock: S3021125. [1]

Highlights:
<result id="1">
<title>Seminole Toyota - Sanford, FL</title>
<url>https://www.cargurus.com/Cars/m-Seminole-Toyota-sp54204</url>
<content>Seminole Toyota - Sanford, FL

# Seminole Toyota - 363 Cars for Sale

1160 Rinehart Road, Sanford, FL, 32771

Sales: (206) 866-2559 (+12068662559)

Service: (855) 796-9891 (+18557969891)

### 4.42

Open • Closes at 7:00 PM

##### 2026 Lincoln Navigator

...

Year: 
: 2026 
Make: 
: Lincoln 
Model: 
: Navigator 
Body type: 
: SUV / Crossover 
Doors: 
: 4 doors 
Drivetrain: 
: Four-Wheel Drive 
Engine: 
: 432 hp 3.5L V6 
Exterior color: 
: Starlight Gray Premium Colorant 
Combined gas mileage: 
: 18 MPG 
Fuel type: 
: Gasoline 
Interior color: 
: Black Onyx 
Transmission: 
: Automatic 
Mileage: 
: 6,565 
Stock #: 
: TEL01073P 
VIN: 
: 5LMJJ2LGXTEL01073 

New arrival

##### 2025 Toyota Crown Signia

Learn more about this 2025 Toyota Crown Signia

Limited AWD

8,761 mi

Sanford, FL 1 mi away

#### $46,794

Year: 
: 2025 
Make: 
: Toyota 
Model: 
: Crown Signia 
Body type: 
: SUV / Crossover 
Doors: 
: 4 doors 
Drivetrain: 
: All-Wheel Drive 
Engine: 
: 2.5L I4 Hybrid 
Exterior color: 
: Oxygen White 
Combined gas mileage: 
: 38 MPG 
Fuel type: 
: Hybrid 
Interior color: 
: Brown (Saddle Tan) 
Transmission: 
: Continuously Variable Transmission 
Mileage: 
: 8,761 
Stock #: 
: S3021125 
VIN: 
: JTDACAAJXS3021125 

New arrival</content>
</result>
---


### Turn 102 (Function)
[tool_response]
{"mode":"search","pattern":"update|edit|delete","matches":[{"namespace":"user-slack","tool":"slack_add_list_record","description":"... [truncated]ist_has_no_columns\" if the list has no columns to fill - Returns \"no_permission_to_edit_list\" if neither the app nor you has write access to the list - Returns \"data_not_... [truncated]"},{"namespace":"user-slack","tool":"slack_create_list","description":"Creates a new Slack List with optional columns and a description. Returns the list name, ID, and link. This tool only creates lists. Existing lists can still be read and edited with the... [truncated]"},{"namespace":"user-slack","tool":"slack_list_channel_members","description":"... [truncated]splay name, 'ids_only' = user IDs only (fastest, skip profile fetch). Filters out deleted users and bots by default (use include_deleted/include_bots to include) for 'det... [truncated]"},{"namespace":"user-slack","tool":"slack_read_file","description":"... [truncated]cases like summarizing or presenting content to the user. If the workflow requires editing or updating the canvas, use slack_read_canvas instead — it returns section meta... [truncated]"},{"namespace":"user-slack","tool":"slack_read_list","description":"... [truncated]ed with a \"Record ID\" column (the Rec… id); pass that value as record_id to slack_update_list_record to edit the row. Text cells are markdown, escaped so they can be writ... [truncated]"},{"namespace":"user-slack","tool":"slack_schedule_message","description":"... [truncated]future, max 120 days out. Message is markdown formatted. Once scheduled, cannot be edited via API — user should use \"Drafts and sent\" in Slack UI. Thread replies: provide... [truncated]"},{"namespace":"user-slack","tool":"slack_send_message_draft","description":"... [truncated]ft - `attached_draft_exists`: A draft already exists for this channel (user should edit or delete the existing draft first) - `failed_to_create_draft`: Draft creation fai... [truncated]"},{"namespace":"user-slack","tool":"slack_update_canvas","description":"Updates an existing Slack Canvas with markdown. Operations apply atomically against one document snapshot; section IDs stay stable within a batch. Provide `canvas_id` and `sections` (≥1... [truncated]"},{"namespace":"user-slack","tool":"slack_update_list","description":"Update an existing Slack list's metadata (name, description, icon) and/or column schema (add, update, or delete columns). To add or edit rows/records, use slack_add_list_record. To look... [truncated]"},{"namespace":"user-slack","tool":"slack_update_list_record","description":"Updates an existing record (row) in a Slack list. Provide the list ID, the record ID, and the column values to change as key-value pairs using column display names or column keys. Use s... [truncated]"}]}

### Turn 103 (Assistant)
The test posted search-result addresses without opening them. The first two are dead dealer pages, and the third is the dealer’s whole lot.

**Valley Stream** goes to `advantagetoyotany.com/new-Valley+Stream-2025-Toyota-Crown+Signia-Limited-JTDACAAJ9S3033752`. That is a dealer-site slug built from the city and the VIN. Opening it returns a 404. A search index still has a snapshot of that page (2025 Crown Signia Limited, Oxygen White, Saddle Tan, $52,475, VIN `JTDACAAJ9S3033752`, stock 253153), which is why it looked like a real listing. The live page is gone.

**Carlsbad** goes to `toyotacarlsbad.com/.../2026-Toyota-Crown-Signia-5b5133a6ac184375b27954459cab9646.htm`. The long code is a temporary inventory id, not the VIN. That page also returns a 404. The same search snapshot still describes the car (2026 Crown Signia Limited, Oxygen White, Saddle Tan, $51,601, VIN `JTDACAAJ0T3060047`, stock 22694). Dealer sites throw those hash addresses away when the inventory feed refreshes.

**Sanford** opens. `cargurus.com/Cars/m-Seminole-Toyota-sp54204` is Seminole Toyota’s storefront, about 286 cars. The Crown is one card on that page: 2025 Crown Signia Limited, 8,761 miles, Oxygen White, Saddle Tan, $46,794, VIN `JTDACAAJXS3021125`. The vehicle page on CarGurus is a `/details/` link. The search only returned the dealer page, and that is the address that got posted.

### Turn 104 (Human)
<timestamp>Monday, Nov 16, 2026, 1:07 PM (UTC-5)</timestamp>
<user_query>
do not include listings that do not exist any more, for whatever reason. Refresh and test again
</user_query>

### Turn 105 (Assistant)
Dead pages stay off the board. I’ll update the search so a listing only counts if its own page opens, then run the test again.
[tool_request: Read]
- path: c:\Users\Arch Valor\Desktop\find-brooks-a-new-job\.cursor\skills\toyota-crown\SKILL.md
- limit: 50
[tool_request: Read]
- path: c:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- offset: 1
- limit: 80
[tool_request: GetDynamicTools]
- namespace: cursor-computer-use
- toolName: computer_screenshot
[tool_request: GetDynamicTools]
- namespace: cursor
- toolName: WebSearch

### Turn 106 (Function)
[tool_response]
---
name: toyota-crown
description: >-
  Searches the live web for a Toyota Crown sedan or Toyota Crown Signia that
  can be shipped to Wallace, North Carolina, and posts new or price-changed
  matches to Slack #carsearch. Use when Brooks asks for a Crown search, a
  Crown Signia search, a car refresh, or the daily car search.
---

    10|# Toyota Crown hunt

Search the live web the same day. Never recommend from memory. Update `toyota-crown-watch.md` and `conversation.md` after each scan.

The Camry hunt is closed. A Camry does not qualify.

## Locked filters

- **Vehicle:** Toyota Crown sedan or Toyota Crown Signia. Any trim (XLE, Limited, Platinum on the sedan; XLE and Limited on the Signia). Every US Crown is a hybrid.
- **Pre-owned:** any model year, under 20,000 miles. A car at 20,000 miles or more fails. No price cap.
    20|- **New:** model year 2025, 2026, or 2027. A new 2024 leftover fails. No mileage cap on a new car. No price cap.
- **Title:** clean only. Salvage, rebuilt, flood, and lemon titles fail.
- **Accidents:** a clean-title car with a reported accident stays in. Put the accident on the Slack line.
- **Exterior in:** white, beige, cream, silver, light gray, medium gray, light blue, medium blue.
- **Exterior out:** black, red, dark gray (Heavy Metal, Underground, and similar), dark blue, green, and other dark colors.
- **Interior in:** beige, tan, ivory, light gray, medium gray. Seats decide. A black dash with light seats passes.
- **Interior out:** red, black, dark brown.
- **Colors missing:** if the listing does not state both exterior and interior, leave it off the board.
- **Dealers:** any US listing except Alaska and Hawaii. It qualifies when a dealer or carrier can deliver to **110 Maple Creek, Wallace, NC 28466**, or to a dealer who will deliver there. The ad does not have to say "we ship."
- **Private party:** only when the car is within 30 miles of Wallace, NC, or within 30 miles of Wilmington, NC. Include Craigslist and Facebook Marketplace for that area only.
    30|
## Sources

Search each of these on every scan: Toyota.com, Cars.com, Autotrader, CarGurus, Edmunds, Carvana, CarMax, TrueCar, dealer sites, and local private-party ads inside the radius.

## Slack

Channel: `#carsearch` in workspace **SaylorFamily** (`saylorfamily-group.slack.com`).

Post only a **new** car, or a car whose **price changed**. One message. Each car is its own line with a clickable listing URL:
    40|
`2025 Crown Signia Limited · new · Ice Cap / Macadamia · $45,200 · Charlotte, NC · ships to Wallace · https://...`

Add miles on a pre-owned car, and an accident note when one is reported. If the scan finds nothing new, post one line: `no new Toyota Crown matches`.

## After each scan

Update **Last live check** and the board in `toyota-crown-watch.md`. Move sold, pending, and color-wrong cars to **Dropped**. Do not re-post a car already on the board unless the price changed.


### Turn 107 (Function)
[tool_response]
# Conversation so far

**Agent name:** find brooks a new job  
**Person:** Brooks  
**Goal:** Income that can become **full-time**, via a **business**, not a side hustle and not another IT job as the destination.

Saved locally at `C:\Users\Arch Valor\Desktop\find-brooks-a-new-job` (not git, not GitHub). Skill-based ranking: `canvases/income-path-ranking.canvas.tsx`. Easiest-entry / new-skill ranking: `canvases/easiest-entry-income.canvas.tsx`. Driver + drone ranking: `canvases/driver-drone-income.canvas.tsx`.

## What we agreed
    10|
- Extra-cash gigs are bridges only.
- Use replacement income, runway, and transition risk.
- Store **redacted** money only. No account numbers or documents in this folder.
- Life goals are filters: house in cash ~3 years, retire at 50, leave **corporate IT employment**, own a business. Cursor/agents may be the delivery skill **or he can learn a new one**. Existing TPM / ServiceNow / Cursor stack is **not required**.
- Stay employed through **1 Oct 2028** unless a business already replaces bills.
- Do not spend emergency cash or retirement accounts on a house or a startup brand.
- First business skill is **paid conversations**, not posting or a logo.

## Facts on file (Aug 2026)
    20|
See `intake.md`. Hard constraints: **keep Red Hat through 1 Oct 2028**, **10 hours/week** (Mon/Tue/Fri afternoons), **WFH**, **no corporate IT job** (owned tech/AI work OK), **no manual labor**, **~$30k** build budget, **cash house** near water in ~3 years, retire at **50** (age 38 now).

Career: Red Hat since 2011; TPM / BSA / QA / Scrum Master / RTE; ServiceNow ~10 years; SAFe RTE; facilitation-heavy leadership; Cursor/agents as a **delivery skill**, not another W-2.

## Tension to keep visible

Leaving a **~$152k** total-comp IT career, buying a **cash waterfront-ish house**, and **retiring at 50** fight each other unless the business is unusually profitable **or** the house/retirement targets flex. Taxable + professionally managed (**~$327k**) is the realistic house pool; household retirement (**~$616k**) should stay invested.

Lifestyle burn is likely **far below** $152k (RV ~$1k/month). Replacement math is for the house and age-50 plan, not survival.
    30|
## “Samples or audience”

Proof other people already trust you: case studies, a LinkedIn network that would take a call, past clients, a list, talks, writing. Brooks does not have this yet.

## Ranking (15 Sep 2026 — Cursor unparked)

Buyers pay for **outcomes**, not “I know Cursor.” Cursor is how 10 hours/week can still produce retainers.

1. **Cursor-powered ops studio** — still #1. Same facilitation sale; agents write SOPs, quoting checklists, and owner dashboards so a retainer fits the 10-hour week. Field-service owners should not have to care that the tool is Cursor.
    40|2. **Productized agent install for non-software firms** — explicit Cursor income. Buyer: 8–40 person agencies, bookkeeping, insurance, or other professional-services owners who already want AI in delivery. **$4k–$8k** two-week install (skills + workflows + one owner playbook) → **$2.5k–$5k/mo** office-hours retainer. Fastest path where the skill is visible. Can become the job at 3–5 retainers.
3. **Stay employed until Oct 2028, then buy a WFH business** — still best for house + age 50. Diligence in leftover hours, not instead of paid conversations.
4. **Independent ServiceNow + agents work** — fastest dollar *if* past SN relationships will take a call. Closest to the old career; allowed now, but easy to become “contractor IT” instead of an owned studio. Use only as a bridge into #1/#2.
5. **Cursor enablement workshops / skill packs / a product** — year-two or product-shape later. Thin network and no audience; do not spend the $30k building a marketplace brand first.
6. **Creator, gigs, another W-2** — not the destination.

## Ranking (15 Sep 2026 — easiest entry, new skills OK, ~$152k)

Honest constraint: **no new-skill hustle hits ~$152k in a 10-hour week.** ~1,000 hours until Oct 2028 is enough to license, build a small book, or search for a purchase — not to replace Red Hat pay before the quit date.

    50|1. **Buy a boring cash-flow business in 2028** (manager in place: laundromat, self-storage, route, home-service he does not work with his hands). Easiest *match to $152k* because you purchase seller’s discretionary earnings. Learn P&Ls and managing a manager. **$30k is search money, not the buyout.** Taxable + managed (~$327k) plus SBA is the real pool — and that pool is also the cash-house pool, so house price and purchase size fight.
2. **Independent insurance (P&C or employee benefits)** — easiest *new professional license* (weeks to a few months by state). Residuals can become the job. **$152k is a full-time producer outcome in year 3–5**, not year one at 10 hours/week. Thin network is the real barrier.
3. **Bookkeeping / “books + tax-prep partner” practice** — 3–6 months to be useful (ProAdvisor-type path, not CPA). WFH retainers. **~$152k ≈ 20–30 clients at ~$500–$800/mo** or fewer at higher prices. Easier skill than IT; still a sales-and-retention business.
4. **High-ticket B2B sales W-2 after Oct 2028** (medical device, industrial, commercial insurance) — easiest *employment* path to $152k without IT. Only if “own a business” can flex; not the stated destination.
5. **Franchise with a hired manager** — easiest *playbook*. Capital usually **well above $30k**. Many are not WFH. Treat as a purchased system, same as #1.

**Not on par / not actually easy:** ecommerce, dropshipping, vending-to-$152k from $30k, YouTube, day trading, real estate agent at 10 hours/week, trades (manual labor closed).

## Ranking (21 Sep 2026 — driver + drone, outside the box)

    60|New facts: **great driver**; willing to learn **Part 107**. WFH *preference* must flex to field days if this lane is real. RV-as-home-base is a feature (go to the site). Still **no climbing / no labor crews**. Listing photos for Realtors are a **bridge**, not the job.

1. **Aerial *data* company (reports, not pretty pictures)** — best drone path that can become the job. Sell roof/solar/construction condition PDFs, thermal, and especially **monthly volumetrics** (solar farms, quarries, landfills, earthwork). Math that can hit ~$152k: **~10 sticky sites at ~$1,200/mo**, or fewer commercial retainers plus projects. Drive to the site, fly, deliver a number the buyer already budgets. Learn: Part 107 + DroneDeploy/Pix4D-type mapping, not Instagram.
2. **Mobile “drive + document” for high-value assets** — unique combo. Enclosed/auto, **RV driveaway**, or boat-on-trailer relocation with a drone condition set at pickup and delivery. Buyers are dealers, insurers, and private owners. Differentiator vs Uber-style driving. Truck/trailer can blow the $30k; start by **driving the client’s vehicle** plus a $3k–$8k airframe.
3. **Property-manager / HOA roof-health subscriptions** — annual or biannual flyovers for portfolios, not one listing at a time. Needs a list of managers with 20+ roofs. Pairs later with the TN/NC/AR/GA land base.
4. **Storm / CAT surge** — RV to the disaster, drone + reports for carriers and public adjusters. High day rates, **not stable enough** to be the only $152k plan; keep as overflow on top of #1.
5. **Buy a mapping/inspection or small transport firm in 2028** — same acquisition logic as before; driver + Part 107 makes diligence real. $30k is still search money.
6. **Pilot network / dispatch** — after he can sell jobs, subcontract other 107 pilots. Scale path; year-two. Facilitation helps, not required on day one.

**Not the destination:** Realtor stills at $75–$250, weddings, Uber/Lyft/Amazon Flex, hot-shot/OTR owner-op as the retire-at-50 plan (body, truck note, benefits). Utility ROW and municipal GIS pay, but contracts are slow and relationship-heavy.
    70|
## 90-day plan (still at Red Hat)

Skill-based path (if using Cursor/ops):

- Two buyer lists, same offer shape: (A) 10–50 person home-service owners, (B) 8–40 person professional-services owners who want AI in the firm.
- One-page offer: diagnostic/install + monthly retainer. Cursor is the delivery engine, not the headline for list A; it can be the headline for list B.
- List 40 names split across A and B. Five conversations per work block; log which list said yes.
- If three paid engagements close before Jan 2027, convert to retainers. That is the 2028 business.

    80|Easiest-entry path (if **not** using the old stack):
... 109 lines not shown ...

### Turn 108 (Function)
[tool_response]
{"tool":"computer_screenshot","description":"Take a screenshot of the primary display.","inputSchema":{"type":"object","properties":{}}}

### Turn 109 (Function)
[tool_response]
{"tool":"WebSearch","description":"Search web for real-time info on any topic; use for up-to-date facts not in training data, like current events or tech updates. Results include snippets and URLs.","inputSchema":{"type":"object","properties":{"search_term":{"type":"string","description":"The search term to look up on the web. Be specific and include relevant keywords for better results. For technical queries, include version numbers or dates if relevant."},"explanation":{"type":"string","description":"One sentence explanation as to why this tool is being used, and how it contributes to the goal."}},"required":["search_term"]}}

### Turn 110 (Assistant)
[tool_request: Grep]
- path: c:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- pattern: Crown daily|carsearch|16 Nov 2026
[tool_request: CallDynamicTool]
- arguments: {}
- mcpDetails: {"description":"See the current screen before opening the automation"}
- namespace: cursor-computer-use
- toolName: computer_screenshot
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find current Oxygen White and Saddle Tan Crown Signia vehicle pages to verify they still open.","search_term":"2026 Toyota Crown Signia Limited Oxygen White \"Saddle Tan\" for sale VIN"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find used Crown and Crown Signia listings under 20,000 miles with both colors stated.","search_term":"used Toyota Crown Signia under 15000 miles Oxygen White Saddle Tan dealer listing"}
- namespace: cursor
- toolName: WebSearch

### Turn 111 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
conversation.md
  107:Live pull **16 Nov 2026 midday:** Alton MO 1640 CR 203 **Pending** (CB). Spencer still $119k. Posted to `#propertysearch`. https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848380530519
  115:**Slack:** Land/house finds post to SaylorFamily **`#propertysearch`** (`C0CJ447LJG6`), locked 16 Nov 2026. First snapshot: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848118356639. Live-pull test: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848380530519. `#b2houselistings` is no longer the land-hunt channel. 13 Oct 2026 v2 test and 7 Nov v3 draft were `#b2houselistings` — retarget daily automation to `#propertysearch` when that draft is saved. Spencer watch still $119k.
  182:- 16 Nov 2026, late morning: Test search posted to `#cabinsearch`. New: Swimmin’ on the Bluff ($239–$929/night, heat not stated), Cherokee Pool Lodge (guest said the pool ran cold), and Jeremy’s Pigeon Forge saltwater cabin (76–85°, near the Parkway). No confirmed March 2027 week under $5,000. https://saylorfamily-group.slack.com/archives/C0CJ803QVLH/p1794848382614399
  183:- 16 Nov 2026: Birthday-cabin Slack is SaylorFamily **`#cabinsearch`** (`C0CJ803QVLH`). New finds and no-new lines go there. The daily **Birthday cabin scan**, if saved, still targets `#b2houselistings` until that channel is changed in the Automations editor.
  187:- 16 Nov 2026: New hunt — **Toyota Camry Hybrid XSE**. Daily web search, Slack post like the cabin scan (clickable listing link; new or price-changed only; one-line all-clear). No price cap. No mileage cap. Clean title only. Used model year **2024 or newer**. New model year **2026 or 2027**. Exterior: white, beige, gray, silver, light to medium blue. Dark gray out. Interior: beige, tan, ivory, light or medium gray. Red and black out. Ship to **110 Maple Creek, Wallace, NC 28466** (or a dealer who delivers there). US except Alaska and Hawaii. Private-party ads only in the Wallace or Wilmington area. Dealers nationwide if they ship. Target Slack: workspace **SaylorFamily** (`saylorfamily-group.slack.com`). Reconnected 16 Nov 2026. No channel is named SaylorFamily. Public channels: `#all-saylorfamily`, `#social`, `#carsearch`, `#new-channel`. Daily posts go to public `#carsearch` (`C0CJ56E2WCA`). Private-party radius locked at 30 miles of Wallace or Wilmington. Clean-title cars with a rep [... omitted end of long line]
  188:- 16 Nov 2026, afternoon: Brooks changed the car from a Camry to a **Toyota Crown**. Locked: **Crown sedan and Crown Signia**, any trim, pre-owned **any year under 20,000 miles**, new **2025, 2026, or 2027**. A Camry fails. Colors, clean title, ship-to-Wallace, the 30-mile private-party radius, no price cap, and daily posts to `#carsearch` stay. Skill: `.cursor/skills/toyota-crown/SKILL.md`. Watch: `toyota-crown-watch.md`. The daily automation was renamed **Toyota Crown daily search**, kept Active, still daily at 9:00 AM Eastern, still posts to `#carsearch`, and the instructions were replaced with the Crown filters.
</workspace_result>

### Turn 112 (Function)
[tool_response]
Captured primary display: 3840x2160 physical, downscaled 2.64x (area filter) into the 1456x840 model canvas. Content occupies y=10..828; rows outside are letterbox.
Screenshot saved to C:\Users\ARCHVA~2\AppData\Local\Temp\cursor\screenshots\computer-1794852539839-a6f0e1.webp

### Turn 113 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [2026 Toyota Toyota Crown Signia Limited San Francisco CA | San Francisco Toyota JTDACAAJ4T3058334](https://www.sftoyota.com/new-San+Francisco-2026-+-Toyota+Crown+Signia-Limited-JTDACAAJ4T3058334)
2. [New 2026 Toyota Crown Signia Limited in San Rafael CA | JTDACAAJ2T3054525 | Toyota Marin](https://www.toyotamarin.com/vehicle/New/2026/Toyota/Crown-Signia/JTDACAAJ2T3054525/)
3. [New 2026 Toyota Toyota Crown Signia Limited Sport Utility in Louisville #T63114 | Oxmoor Toyota](https://www.oxmoortoyota.com/inventory/new-2026-toyota-toyota-crown-signia-limited-awd-sport-utility-jtdacaaj9t3057616/)
4. [New 2026 Toyota Crown Signia Limited in San Rafael CA | JTDACAAJ0T3053146 | Toyota Marin](https://www.toyotamarin.com/vehicle/New/2026/Toyota/Crown-Signia/JTDACAAJ0T3053146/)
5. [New 2026 Toyota Crown Signia Limited in Garden Grove CA | JTDACAAJ6T3056410 | Toyota Place](https://www.toyotaplace.com/vehicle/New/2026/Toyota/Crown-Signia/JTDACAAJ6T3056410/)

Synthesis:
Available 2026 Toyota Crown Signia Limited VINs in Oxygen White with Saddle Tan interior include JTDACAAJ4T3058334 [1], JTDACAAJ2T3054525 [2], JTDACAAJ9T3057616 [3], JTDACAAJ0T3053146 [4], JTDACAAJ6T3056410 [5], JTDACAAJ0T3060047 [6], and JTDACAAJ8T3058031 [7].

Highlights:
<result id="1">
<title>2026 Toyota Toyota Crown Signia Limited San Francisco CA | San Francisco Toyota JTDACAAJ4T3058334</title>
<url>https://www.sftoyota.com/new-San+Francisco-2026-+-Toyota+Crown+Signia-Limited-JTDACAAJ4T3058334</url>
<content>2026 Toyota Toyota Crown Signia Limited San Francisco CA | San Francisco Toyota JTDACAAJ4T3058334

 Call 415-750-8300 (4157508300) Directions

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 2026 Toyota Toyota Crown Signia 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

## 2026 Toyota Crown Signia Limited 

 In Stock 

- Total SRP 68 $53,344
- Dealer Installed Accessories:

 

$495
- Dealer Adjustment:-$3,612
- - ELEC FILING FEE+$37
- DOC FEES+$85
- Advertised Price 76 $50,349

- Total SRP 68 $53,344
- Dealer Installed Accessories:

 

$495
- Dealer Adjustment:-$3,612
- - ELEC FILING FEE+$37
- DOC FEES+$85
- Advertised Price 76 $50,349

- Total SRP 68 $53,344
- Dealer Installed Accessories:

 

$495
- Dealer Adjustment:-$3,612
- - ELEC FILING FEE+$37
- DOC FEES+$85
- Advertised Price 76 $50,349
- Dealer Price Adjustment:$2,144
- Smart Price 77:$48,205

- Total SRP 68 $53,344
- Dealer Installed Accessories:

 

$495
- Dealer Adjustment:-$3,612
- - ELEC FILING FEE+$37
- DOC FEES+$85
- Advertised Price 76 $50,349
- Dealer Price Adjustment:$2,144
- Smart Price 77:$48,205

## Visit our Store 

- San Francisco Toyota
- 3800 Geary Blvd San Francisco, CA 94118 

- Call Us: 415-750-8300 (4157508300)

## Vehicle Information 

 VIN: JTDACAAJ4T3058334 Stock #: 128005 Model Code: 4041 

- 

 Body Style 4D Sport Utility 
- Exterior Color Oxygen White 18 
- Interior Color Saddle Tan Leather Trim 
- 

 City/Highway 39/37 MPG 
- 

 Engine 2.5L 4-Cyl. Hybrid Engine 
- 

 Transmission Electronically controlled Continuously Variable Transmission (ECVT) 
- 

 Fuel Type Hybrid

...

## Dealer Comments

 White 2026 Toyota Crown Signia Limited AWD Continuously Variable (ECVT) 2.5L I4 PDI DOHC 16V LEV3-SULEV30 39/37 City/Highway MPG</content>
</result>

<result id="2">
<title>New 2026 Toyota Crown Signia Limited in San Rafael CA | JTDACAAJ2T3054525 | Toyota Marin</title>
<url>https://www.toyotamarin.com/vehicle/New/2026/Toyota/Crown-Signia/JTDACAAJ2T3054525/</url>
<content>## New 2026 Toyota Crown Signia Limited 

Stock: 262942

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

# New 2026 Toyota Crown Signia Limited 

## Vehicle Summary

Oxygen White

Saddle Tan leather trim

 VIN JTDACAAJ2T3054525 

 Stock # 262942 

 Condition New 

 Exterior Oxygen White 

 Interior Saddle Tan leather trim 

 Engine 2.5L 4-Cyl. Hybrid Engine 

 Fuel Type Hybrid 

 Drivetrain AWD 

 Transmission Electronically controlled Continuously Variable Transmission (ECVT) 

 Location Toyota Marin

...

## Vehicle Packages

 Factory Installed $1,865

...

#### Our Customers Love Us

4.6

4078 Reviews

 445 Francisco Blvd E San Rafael, CA 94901 

CALL NOW: 415.460.6800</content>
</result>

<result id="3">
<title>New 2026 Toyota Toyota Crown Signia Limited Sport Utility in Louisville #T63114 | Oxmoor Toyota</title>
<url>https://www.oxmoortoyota.com/inventory/new-2026-toyota-toyota-crown-signia-limited-awd-sport-utility-jtdacaaj9t3057616/</url>
<content>New 2026 Toyota Toyota Crown Signia Limited Sport Utility in Louisville #T63114 | Oxmoor Toyota

 Sales: (502) 426-1200 (5024261200) Service: (502) 329-4999 (5023294999)

 8003 Shelbyville Rd, Louisville, KY 40222 

 Open Today Sales: 9 AM-7 PM Open Today Service: 7 AM-6 PM 

 8003 Shelbyville Rd, Louisville, KY, 40222 

# 2026 Toyota Crown Signia Limited

- VIN: JTDACAAJ9T3057616
- Stock: T63114

 

## New 2026 Toyota Toyota Crown Signia Limited

VIN: JTDACAAJ9T3057616 Stock: T63114

 

 

 

New vehicle pricing includes all offers and incentives. Tax, Title and Tags not included in vehicle prices shown and must be paid by the purchaser. While great effort is made to ensure the accuracy of the information on this site, errors do occur so please verify information with a customer service rep. This is easily done by calling us at (502) 426-1200 or by visiting us at the dealership.

**With approved credit. Terms may vary. Monthly payments are only estimates derived from the vehicle price with a 72 month term, 4.9% interest and 20% downpayment.

*Picture may not represent actual vehicle. Price varies based on Trim Levels and Options. See Dealer for in-stock inventory & actual selling price. All prices plus tax, title & license with approved credit. TSRP includes delivery, processing, and handling fees. Dealer doc fee $100 along with a Special Benefits Package of $599 is included in price. Prices may be different outside of each advertised period and do not necessarily reflect cash price at any other time.

## New 2026 New 2026 Toyota Toyota Crown Signia Limited

VIN: JTDACAAJ9T3057616 STOCK: T63114

 

 

## Basic Info

- Exterior:

Oxygen White 
- Drivetrain:

AWD 
- Interior:

Saddle Tan leather trim 
- Transmission:

Electronically controlled Continuously Variable Transmission (ECVT) 
- Engine:

2.5L 4-Cyl. Hybrid Engine 
- Fuel Type:

Hybrid

...

## Premium Options & Packages

ADVANCED TECHNOLOGY PACKAGE $1,865 

 Pre Collision System, Driver Support Package, Peripheral Monitor Camera, Rear Side Monitor 

PRIMARY PAINT

 OXYGEN WHITE 

## Get Directions

Please enter an address

 to 8003 Shelbyville Rd - Louisville, KY 40222</content>
</result>

<result id="4">
<title>New 2026 Toyota Crown Signia Limited in San Rafael CA | JTDACAAJ0T3053146 | Toyota Marin</title>
<url>https://www.toyotamarin.com/vehicle/New/2026/Toyota/Crown-Signia/JTDACAAJ0T3053146/</url>
<content>## New 2026 Toyota Crown Signia Limited 

Stock: 262748

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

# New 2026 Toyota Crown Signia Limited 

## Vehicle Summary

Oxygen White

Saddle Tan leather trim

 VIN JTDACAAJ0T3053146 

 Stock # 262748 

 Condition New 

 Exterior Oxygen White 

 Interior Saddle Tan leather trim 

 Engine 2.5L 4-Cyl. Hybrid Engine 

 Fuel Type Hybrid 

 Drivetrain AWD 

 Transmission Electronically controlled Continuously Variable Transmission (ECVT) 

 Location Toyota Marin

...

CALL NOW: 415.460.6800</content>
</result>

<result id="5">
<title>New 2026 Toyota Crown Signia Limited in Garden Grove CA | JTDACAAJ6T3056410 | Toyota Place</title>
<url>https://www.toyotaplace.com/vehicle/New/2026/Toyota/Crown-Signia/JTDACAAJ6T3056410/</url>
<content>## New 2026 Toyota Crown Signia Limited 

Stock: 56410

 

 

 

 

 

 

 

 

 

 

# New 2026 Toyota Crown Signia Limited AWD 

AWD

## Vehicle Summary

Oxygen White

Saddle Tan leather trim

 VIN JTDACAAJ6T3056410 

 Stock # 56410 

 Condition New 

 Exterior Oxygen White 

 Interior Saddle Tan leather trim 

 Engine 2.5L 4-Cyl. Hybrid Engine 

 Fuel Type Hybrid 

 Drivetrain AWD 

 Transmission Electronically controlled Continuously Variable Transmission (ECVT) 

 Location Toyota Place

...

Effective Dates: 2026/10/01 - 2026/11/02</content>
</result>
---


### Turn 114 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Pre-Owned 2025 Toyota Crown Signia All-Wheel Drive](https://www.amigotoyota.com/used/Toyota/2025-Toyota-Crown-Signia-91376e9aac18412ec04afc83cb8d3f4d.htm)
2. [MotorCloud - Used 2026 Toyota Crown Signia Oxygen White 3,908 miles, Dublin, GA JTDACAAJ5T3047097](https://www.motorcloud.com/used-cars/Dublin-GA/Toyota/Crown-Signia/2026/JTDACAAJ5T3047097)
3. [2025 Toyota Crown Signia Limited at Toyota of Naperville - NEW - Research - GrooveCar](https://www.groovecar.com/inventory/2025-toyota-crown-signia-limited-r8d-6021400.html)
4. [7 used Toyota Crown cars in MS - Trovit](https://cars.trovit.com/used-cars/toyota-crown-ms)
5. [2025 Toyota Crown Signia XLE San Francisco CA | California JTDACAAJ2S3022091](https://autofidemo.dealeron.com/used-+-2025-Toyota-Crown+Signia-XLE-JTDACAAJ2S3022091)

Synthesis:
Yes. Best matches are a 2025 Crown Signia at Amigo Toyota with 2,051 miles, Oxygen White exterior, and Saddle Tan leather interior [1]; a 2026 XLE in Dublin, GA with 3,908 miles and the same colors [2]; and a 2025 Limited at Toyota of Naperville with 10,153 miles, Oxygen White, and Saddle Tan interior [3].

Highlights:
<result id="1">
<title>Pre-Owned 2025 Toyota Crown Signia All-Wheel Drive</title>
<url>https://www.amigotoyota.com/used/Toyota/2025-Toyota-Crown-Signia-91376e9aac18412ec04afc83cb8d3f4d.htm</url>
<content>Used 2025 Toyota Crown Signia For Sale at Amigo Toyota | VIN: JTDACAAJXS3005345

Used 2025 Toyota Crown Signia SUV Photo 1 of 8

0 of 8 Photos

# Pre-Owned 2025 ToyotaCrown Signia All-Wheel Drive

- Hybrid

Exterior ColorOxygen WhiteInterior ColorSaddle Tan LeatherOdometer2,051 milesTransmissionVariable

DrivetrainAll-Wheel DriveVINJTDACAAJXS3005345Stock NumberT25082A

Toyota Crown Signia

...

### Dealer Notes

You won't want to miss this excellent value! Take control of this high-value modern machine! Top features include power windows, heated and ventilated seats, a power liftgate, and 1-touch window functionality. Under the hood you'll find a 4 cylinder engine with more than 170 horsepower, and for added security, dynamic Stability Control supplements the drivetrain. We have a skilled and knowledgeable sales staff with many years of experience satisfying our customers needs. They'll work with you to find the right vehicle at a price you can afford. Call now to schedule a test drive.

Dealer doc fee of $349.00 not included in price. Offers can't be combined. Must have Experian fico score of 720 for discounted price.</content>
</result>

<result id="2">
<title>MotorCloud - Used 2026 Toyota Crown Signia Oxygen White 3,908 miles, Dublin, GA JTDACAAJ5T3047097</title>
<url>https://www.motorcloud.com/used-cars/Dublin-GA/Toyota/Crown-Signia/2026/JTDACAAJ5T3047097</url>
<content>MotorCloud - Used 2026 Toyota Crown Signia Oxygen White 3,908 miles, Dublin, GA JTDACAAJ5T3047097

# 2026 Toyota Crown Signia XLE 

 

 

 $ (Price Unknown) 

 3,908 miles Dublin , GA 

 Dublin, GA 

Miles: 3,908

Your message has been sent to this seller.

#### Toyota Crown Signia Details

Automatic

4 Cyl, 2.5L

Oxygen White

AWD

Electric

3,908 Miles

Saddle Tan

T3651A

JTDACAAJ5T3047097

Leather

XLE

#### About This 2026 Toyota Crown Signia

 Vehicle Details Experience refined style and modern capability in this pre-owned 2026 Toyota Crown Signia XLE, now available in Dublin, GA. With just 3,908 miles, this SUV offers impressively low mileage and a like-new driving feel you can appreciate from the moment you get behind the wheel. Powered by a 4-cylinder, 2.5L Full Hybrid Electric (FHEV) engine and paired with AWD, the Toyota Crown Signia delivers confident traction, smooth performance, and a composed ride for everyday commuting or weekend travel. Inside, the XLE trim surrounds you with premium comfort and smart technology. Enjoy the convenience of Remote Start, the luxury of a Heated Steering Wheel, and seamless connectivity with Apple CarPlay for navigation, music, calls, and apps on the go. Safety-minded drivers will value the added confidence of Blind Spot Monitor, helping make lane changes and highway driving more reassuring. This 2026 Toyota Crown Signia also comes with a CARFAX Clean Report, giving you extra peace of mind when shopping for a quality pre-owned SUV. If you're searching for a stylish, versatile, and well-equipped hybrid SUV in Dublin, GA, this Toyota Crown Signia XLE is an outstanding choice. Don't miss your chance to own a low-mileage Toyota with premium features, AWD capability, and standout presence. Schedule your test drive today and discover why the Toyota Crown Signia is turning heads. Equipment This vehicle's Cross-Traffic Alert: Safeguarding you from unexpected traffic when reversing. Never get into a cold vehicle again with the remote start feature on this small suv. This 2026 Toyota Crown Signia offers Apple CarPlay for seamless connectivity. The installed navigation system will keep you on the right path. Bluetooth technology is built into this small suv, keeping your hands on the steering wheel and your focus on the road. This unit enhances safety with a blind spot monitor, alerting drivers to potential dangers in adjacent lanes. Protect this Toyota Crown Signia from unwanted accidents with a cutting edge backup camera system. This small suv is pure luxury with a heated steering wheel. The leather seats in the vehicle are a must for buyers looking for comfort, durability, and style. Our dealership has already run the CARFAX report and it is clean. A clean CARFAX is a great asset for resale value in the future.</content>
</result>

<result id="3">
<title>2025 Toyota Crown Signia Limited at Toyota of Naperville - NEW - Research - GrooveCar</title>
<url>https://www.groovecar.com/inventory/2025-toyota-crown-signia-limited-r8d-6021400.html</url>
<content>## 2025 Toyota Crown Signia ,. 

##### AWD Limited 4dr Crossover

 ZOOM,.

 

 

 

 

 

 

 

 $47,188 

 $ 910 / mo* 

| Mileage: | 10,153 |
| --- | --- |
| Color (EXT): | Oxygen White |
| Color (INT): | Saddle Tan |
| Stock #: | 33934 |
| VIN: | JTDACAAJ6S3021400 |
| Vehicle Type: | Hybrid Compact Crossover Wagon |
| Certified: | Certified Pre-owned Vehicle |

2025 TOYOTA CROWN SIGNIA LIMITED AWD – HYBRID LUXURY – ADVANCED TECHNOLOGY PACKAGE – TOYOTA GOLD CERTIFIED!THIS 2025 TOYOTA CROWN SIGNIA LIMITED AWD DELIVERS A PREMIUM LUXURY EXPERIENCE WITH THE EFFICIENCY OF TOYOTA'S HYBRID TECHNOLOGY AND THE CONFIDENCE OF ALL-WHEEL DRIVE! FINISHED IN OXYGEN WHITE WITH A SADDLE TAN LEATHER INTERIOR AND ONLY 10,153 MILES, THIS CROWN SIGNIA IS BEAUTIFULLY EQUIPPED WITH THE ADVANCED TECHNOLOGY PACKAGE, PANORAMIC FIXED-GLASS ROOF, JBL PREMIUM AUDIO, HEATED & VENTILATED LEATHER SEATS, PANORAMIC VIEW MONITOR, TRAFFIC JAM ASSIST, LANE CHANGE ASSIST, AND MORE!EXTERIOR FEATURES:? 21-INCH DARK GRAY METALLIC ALLOY WHEELS? LED PROJECTOR HEADLIGHTS? LED DAYTIME RUNNING LIGHTS? PANORAMIC FIXED-GLASS ROOF? HANDS-FREE POWER LIFTGATE? LOW-PROFILE ROOF RAILS? PREMIUM OXYGEN WHITE EXTERIOR? MUDGUARDS? ALL-WEATHER FLOOR LINERS & CARGO TRAYINTERIOR & COMFORT:? SADDLE TAN LEATHER-TRIMMED INTERIOR? HEATED & VENTILATED FRONT SEATS? HEATED REAR SEATS? HEATED LEATHER-TRIMMED STEERING WHEEL? 12.3-INCH TOYOTA AUDIO MULTIMEDIA TOUCHSCREEN? 12.3-INCH MULTI-INFORMATION DISPLAY? WIRELESS APPLE CARPLAY & ANDROID AUTO? JBL 11-SPEAKER PREMIUM AUDIO SYSTEM WITH SUBWOOFER & AMPLIFIER? WIRELESS SMARTPHONE CHARGING? DIGITAL REARVIEW MIRROR WITH HOMELINK? SIRIUSXM CAPABILITYPERFORMANCE & CAPABILITY:? 2.5L 4-CYLINDER HYBRID POWERTRAIN? 240 COMBINED SYSTEM NET HORSEPOWER? ELECTRONIC CONTINUOUSLY VARIABLE TRANSMISSION (eCVT)? ELECTRONIC ON-DEMAND ALL-WHEEL DRIVE? EV, ECO, NORMAL & SPORT DRIVE MODES? SMOOTH, QUIET & EFFICIENT HYBRID PERFORMANCESAFETY & DRIVER ASSISTANCE:? TOYOTA SAFETY SENSE 3.0? PRE-COLLISION SYSTEM? BLIND SPOT MONITOR WITH REAR CROSS-TRAFFIC ALERT? PANORAMIC VIEW MONITOR? TRAFFIC JAM ASSIST? LANE CHANGE ASSIST? FRONT CROSS-TRAFFIC ALERT? FRONT & REAR PARKING ASSIST WITH AUTOMATIC BRAKING? OUTER MIRRORS WITH PUDDLE LIGHTS? REVERSE TILT-DOWN MIRROR FEATURE? BACKUP CAMERA WITH DYNAMIC GRIDLINES? SMART KEY SYSTEM WITH PUSH-BUTTON STARTWHY BUY THIS 2025 CROWN SIGNIA LIMITED?THIS CROWN SIGNIA LIMITED IS AN EXCELLENT CHOICE FOR SOMEONE WHO WANTS UPSCALE LUXURY, HYBRID EFFICIENCY, AWD CAPABILITY, AND CUTTING-EDGE TOYOTA TECHNOLOGY ALL IN ONE VEHICLE. WITH ONLY 10,153 MILES, THE HIGH-END LIMITED TRIM, ADVANCED TECHNOLOGY PACKAGE, PANORAMIC ROOF, SADDLE TAN LEATHER, JBL PREMIUM AUDIO, AND 240-HP HYBRID POWERTRAIN MAKE THIS A STANDOUT OPTION.?? TOYOTA GOLD CERTIFIED BENEFITS:? 7-YEAR/100,000-MILE LIMITED POWERTRAIN WARRANTY? 12-MONTH/12,000-MILE LIMITED COMPREHENSIVE WARRANTY? 7-YEAR/100,000-MILE 24-HOUR ROADSIDE ASSISTANCE? 160-POINT QUALITY ASSURANCE INSPECTION? FREE CARFAX® VEHICLE HISTORY REPORTDON'T MISS THIS GORGEOUS 2025 TOYOTA CROWN SIGNIA LIMITED AWD! WITH ONLY 10,153 MILES, A 240-HP HYBRID POWERTRAIN, ADVANCED TECHNOLOGY PACKAGE, PANORAMIC FIXED-GLASS ROOF, HEATED & VENTILATED LEATHER SEATS, JBL PREMIUM AUDIO, PANORAMIC VIEW MONITOR, AND TOYOTA GOLD CERTIFICATION, THIS PREMIUM CROSSOVER OFFERS AN OUTSTANDING COMBINATION OF LUXURY, TECHNOLOGY, EFFICIENCY, AND ALL-WEATHER CONFIDENCE. COME SEE IT AND TAKE IT FOR A TEST DRIVE TODAY!

...

Toyota of Naperville - NEW 

1488 W Ogden Ave Naperville, IL 60540 

(630) 357-1578 (+1 (630) 357-1578) CONTACT DEALER</content>
</result>

<result id="4">
<title>7 used Toyota Crown cars in MS - Trovit</title>
<url>https://cars.trovit.com/used-cars/toyota-crown-ms</url>
<content>#### 2025 Toyota Crown Signia Limited Jackson, MS

 $45,181 3% 

$44,144

##### 39211, Jackson, MS

 2025 

 33,999 Miles 

Exterior Color: black, Interior Color: black, Body: SUV, Engine: 2.5L 4 Cylinder Engine, Fuel: Hybrid

30+ days ago

#### 2025 Toyota Crown Signia Limited Jackson, MS

 $45,181 3% 

$44,144

##### 39211, Jackson, MS

 2025 

 35,507 Miles 

 4 doors 

Exterior Color: black 202, Body: AWD Limited 4dr Crossover, Engine: 2.5L 4 Cylinder, Fuel: Gas/Electric Hyb, Doors: 4

30+ days ago

#### 2026 Toyota Crown Signia Limited Moss Point, MS

##### 39563, Moss Point, Jackson County, MS

 12 Miles 

Exterior Color: storm cloud, Body: AWD Limited 4dr Crossover, Engine: 2.5L 2.5L Hybrid I4 240hp, Fuel: Gas/Electric Hyb, Doors: 4

...

#### 2026 Toyota Crown Signia Limited Jackson, MS

 $49,725 

##### 39211, Jackson, MS

 14,033 Miles 

Exterior Color: oxygen white, Interior Color: saddle tan, Body: SUV, Engine: 2.5L 4 Cylinder Engine, Fuel: Hybrid</content>
</result>

<result id="5">
<title>2025 Toyota Crown Signia XLE San Francisco CA | California JTDACAAJ2S3022091</title>
<url>https://autofidemo.dealeron.com/used-+-2025-Toyota-Crown+Signia-XLE-JTDACAAJ2S3022091</url>
<content>2025 Toyota Crown Signia XLE San Francisco CA | California JTDACAAJ2S3022091

 2025 Toyota Crown Signia 

## 2025 Toyota Crown Signia XLE 

- $47,777 INTERNET PRICE 
- ---

- Retail Price:$47,777
- Savings:$5,778
- Internet Price:$41,999

- $47,777 INTERNET PRICE 
- ---

- Retail Price:$47,777
- Savings:$5,778
- Internet

...

## Visit our Store 

- AutoFi Demo
- 548 Market Street PMB 53613 San Francisco, CA 94104 

## Vehicle Information 

 VIN: JTDACAAJ2S3022091 Stock #: 3022091T Model Code: 4040 

- 

 Body Style 4D Sport Utility 
- Exterior Color Finish Line Red 
- Interior Color Saddle Tan 
- Mileage 2,595 
- 

 City/Highway 39/37 MPG 
- 

 Engine 4 Cyl - 4 L 
- 

 Transmission Continuously Variable (ECVT) 
- 

 Fuel Type Gasoline

...

- Navigation system: Dynamic Navigation (3-year trial)
- 6 Speakers
- AM/FM radio: SiriusXM

...

- Radio: Toyota Audio Multimedia
- Air Conditioning
- Automatic temperature control
- Front dual zone A/C

...

- Memory seat
- Power driver seat
- Power steering
- Power windows

...

- Front anti-roll bar

...

- Exterior Parking Camera Rear

...

- Delay-off headlights
- Fully automatic headlights
- Panic alarm
- Security system

...

- Bumpers: body-color
- Heated door mirrors
- Power door mirrors
- Premium Paint
- Spoiler
- Turn signal indicator mirrors
- Apple CarPlay/Android Auto
- Auto-dimming Rear-View mirror
- Compass
- Driver door bin
- Driver vanity mirror
- Front reading lights

...

- Illuminated entry

...

- Rear reading lights</content>
</result>
---


### Turn 115 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.oxmoortoyota.com/inventory/new-2026-toyota-toyota-crown-signia-limited-awd-sport-utility-jtdacaaj9t3057616/"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.toyotamarin.com/vehicle/New/2026/Toyota/Crown-Signia/JTDACAAJ2T3054525/"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.toyotamarin.com/vehicle/New/2026/Toyota/Crown-Signia/JTDACAAJ0T3053146/"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.toyotaplace.com/vehicle/New/2026/Toyota/Crown-Signia/JTDACAAJ6T3056410/"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.sftoyota.com/new-San+Francisco-2026-+-Toyota+Crown+Signia-Limited-JTDACAAJ4T3058334"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.amigotoyota.com/used/Toyota/2025-Toyota-Crown-Signia-91376e9aac18412ec04afc83cb8d3f4d.htm"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.groovecar.com/inventory/2025-toyota-crown-signia-limited-r8d-6021400.html"}
- namespace: cursor
- toolName: WebFetch
[tool_request: StrReplace]
- path: c:\Users\Arch Valor\Desktop\find-brooks-a-new-job\.cursor\skills\toyota-crown\SKILL.md
- old_string: Post only a **new** car, or a car whose **price changed**. One message. Each car is its own line with a clickable listing URL:
- new_string: Open the listing URL before it goes on the board. Leave the car off if the page does not load, returns an error, is sold, or is a dealer inventory list or a search page rather than that one car. A search-result address is not a listing. A dead link from an earlier post is not a match. Do not post it again.

Post only a **new** car, or a car whose **price changed**. One message. Each car is its own line with a clickable listing URL that opens on that car:

### Turn 116 (Function)
[tool_response]
# Content from https://www.oxmoortoyota.com/inventory/new-2026-toyota-toyota-crown-signia-limited-awd-sport-utility-jtdacaaj9t3057616/

Page image: https://vehicle-images.carscommerce.inc/6815-110013370/JTDACAAJ9T3057616/thumbnails/large/59c68c7d95eefeeb82c06c9da74c13df.webp

New 2026 Toyota Toyota Crown Signia Limited Sport Utility in Louisville #T63114 | Oxmoor Toyota

 Sales: (502) 426-1200 (5024261200) Service: (502) 329-4999 (5023294999)

 8003 Shelbyville Rd, Louisville, KY 40222 

 Open Today Sales: 9 AM-7 PM Open Today Service: 7 AM-6 PM 

 8003 Shelbyville Rd, Louisville, KY, 40222 

# 2026 Toyota Crown Signia Limited

- VIN: JTDACAAJ9T3057616
- Stock: T63114

 

## New 2026 Toyota Toyota Crown Signia Limited

VIN: JTDACAAJ9T3057616 Stock: T63114

 

 

 

New vehicle pricing includes all offers and incentives. Tax, Title and Tags not included in vehicle prices shown and must be paid by the purchaser. While great effort is made to ensure the accuracy of the information on this site, errors do occur so please verify information with a customer service rep. This is easily done by calling us at (502) 426-1200 or by visiting us at the dealership.

**With approved credit. Terms may vary. Monthly payments are only estimates derived from the vehicle price with a 72 month term, 4.9% interest and 20% downpayment.

*Picture may not represent actual vehicle. Price varies based on Trim Levels and Options. See Dealer for in-stock inventory & actual selling price. All prices plus tax, title & license with approved credit. TSRP includes delivery, processing, and handling fees. Dealer doc fee $100 along with a Special Benefits Package of $599 is included in price. Prices may be different outside of each advertised period and do not necessarily reflect cash price at any other time.

## New 2026 New 2026 Toyota Toyota Crown Signia Limited

VIN: JTDACAAJ9T3057616 STOCK: T63114

 

 

## Basic Info

- Exterior:

Oxygen White 
- Drivetrain:

AWD 
- Interior:

Saddle Tan leather trim 
- Transmission:

Electronically controlled Continuously Variable Transmission (ECVT) 
- Engine:

2.5L 4-Cyl. Hybrid Engine 
- Fuel Type:

Hybrid 

## Key Features

- AWD
- Adaptive Cruise Control
- Android Auto
- Apple CarPlay
- Backup Camera
- Blind Spot Monitor
- Bluetooth
- Hands-Free Liftgate
- Interior Accents
- Keyless Entry
- Lane Departure Warning
- Leather Seats
- Navigation System
- Parking Sensors / Assist
- Power Liftgate
- Power Seats
- Push Start
- Rain Sensing Wipers
- Remote Start
- Satellite Radio Ready
- Side-Impact Air Bags
- Sunroof / Moonroof
- Technology Package
- WiFi Hotspot
- Wireless Phone Charging

## Description

Vehicle Details Elevate your daily drive with this 2026 Toyota Crown Signia Limited, a premium SUV that blends modern style, advanced technology, and confident performance. Equipped with AWD and a 4-cylinder 2.5L Full Hybrid Electric (FHEV) engine, this Toyota Crown Signia delivers smooth power and responsive handling for city streets, highways, and weekend adventures. Inside, the Limited trim surrounds you with upscale comfort and refined design, making every trip feel first class. Stay connected and in control with Hands Free Bluetooth, Remote Start, and a smart Back-Up Camera that helps simplify parking and maneuvering. Safety-focused features like Blind Spot Monitor and Cross-Traffic Alert add extra peace of mind when changing lanes or backing out in busy areas. From daily commuting to family travel, this Toyota SUV is built to impress with premium utility and standout road presence. If you're searching for a sophisticated hybrid SUV in Louisville, KY, this 2026 Toyota Crown Signia Limited deserves a close look. It combines Toyota reliability, cutting-edge driver assistance, and upscale craftsmanship in one highly desirable package. Experience a luxury-inspired crossover that is ready for your next drive. With striking exterior design, generous interior space, and premium features throughout, it stands out as a smart choice for shoppers wanting a refined hybrid SUV in Kentucky. Schedule your test drive today and see why the Toyota Crown Signia Limited is generating so much attention right now in Louisville, KY. Equipment This 2026 Toyota Crown Signia features a hands-free Bluetooth phone system. This 2026 Toyota Crown Signia enhances safety with a blind spot monitor, alerting drivers to potential dangers in adjacent lanes. This model's Cross-Traffic Alert: Safeguarding you from unexpected traffic when reversing. The installed navigation system will keep you on the right path. Start the vehicle from inside with remote start. See what's behind you with the back up camera on this small suv. Keep your hands warm all winter with a heated steering wheel in it . This vehicle offers Android Auto for seamless smartphone integration. Apple CarPlay: Seamless smartphone integration for it - stay connected and entertained on the go! The leather seats in this 2026 Toyota Crown Signia are a must for buyers looking for comfort, durability, and style. Enjoy the convenience of the power liftgate on this unit. The vehicle has a 4 Cyl, 2.5L high output engine. Packages Advanced Technology Package: Driver Support Package; Rear Side Monitor; Pre Collision System; Peripheral Monitor Camera. Tow-Hitch Package. Cross Bars. Paint Protection Film. Illuminated Door Sills. All Weather Floor Liners and Cargo Tray. Body Side Moldings. Mudguards. Multimedia Glass Screen Protector. Wheel Locks. USB Phone Charging Cable Kit. **Equipment listed is based on original vehicle build and subject to change. Please confirm the accuracy of the included equipment by calling the dealer prior to purchase.**

## Vehicle Details

### Exterior

- Wheels: 8.5 x 21" 7-Spoke Dark Gray Metallic Alloy
- Tires: 235/45R21 AS
- Tire Mobility Kit
- Fixed Glass 1st And 2nd Row Sunroof w/Power Sunshade
- Body-Colored Front Bumper w/Black Rub Strip/Fascia Accent
- Body-Colored Rear Bumper w/Black Rub Strip/Fascia Accent
- Black Bodyside Cladding and Black Wheel Well Trim
- Chrome Side Windows Trim, Black Front Windshield Trim and Black Rear Window Trim
- Body-Colored Door Handles
- Body-Colored Power w/Tilt Down Heated Side Mirrors w/Power Folding and Turn Signal Indicator
- Fixed Rear Window w/Wiper and Defroster
- Light Tinted Glass
- Rain Detecting Variable Intermittent Wipers w/Heated Wiper Park
- Fully Galvanized Steel Panels
- Lip Spoiler
- Body-Colored Grille
- Perimeter/Approach Lights
- LED Brakelights
- Headlights-Automatic Highbeams
- Auto On/Off Projector Beam Led Low/High Beam Daytime Running Auto-Leveling Auto High-Beam Headlamps w/Washer and Delay-Off
- Laminated Glass

### Interior

- Driver Seat
- Passenger Seat
- 60-40 Folding Bench Front Facing Heated Fold Forward Seatback Rear Seat
- Manual Tilt/Telescoping Steering Column
- Heated Leather Steering Wheel
- Illuminated Front Cupholder
- Rear Cupholder
- Compass
- Valet Function
- HomeLink Garage Door Transmitter
- Cruise Control w/Steering Wheel Controls
- Voice Activated Dual Zone Front Automatic Air Conditioning
- HVAC -inc: Underseat Ducts and Console Ducts
- Illuminated Locking Glove Box
- Driver Foot Rest
- Interior Trim -inc: Body-Colored Instrument Panel Insert, Body-Colored Door Panel Insert, Body-Colored Console Insert and Body-Colored/Metal-Look Interior Accents
- Full Cloth Headliner
- Vinyl Door Trim Insert
- Leather/Metal-Look Gear Shifter Material
- Day-Night Auto-Dimming Rearview Mirror
- Driver And Passenger Visor Vanity Mirrors w/Driver And Passenger Illumination, Driver And Passenger Auxiliary Mirror
- Full Floor Console w/Covered Storage, Mini Overhead Console and 1 12V DC Power Outlet
- Front And Rear Map Lights
- Full Carpet Floor Covering
- Rear Carpet Floor Trim
- Cargo Area Concealed Storage
- Roll-Up Cargo Cover
- Cargo Features -inc: Tire Mobility Kit
- Cargo Space Lights
- Safety Connect (1-year trial) Tracker System
- Driver / Passenger And Rear Door Bins
- Delayed Accessory Power
- Driver Information Center
- Redundant Digital Speedometer
- Outside Temp Gauge
- Digital/Analog Appearance
- Manual Adjustable Front Head Restraints and Manual Adjustable Rear Head Restraints
- Front Center Armrest and Rear Center Armrest
- 2 Seatback Storage Pockets
- Perimeter Alarm
- Immobilizer
- 1 12V DC Power Outlet
- Air Filtration

### Entertainment

- Radio w/Seek-Scan, Clock, Speed Compensated Volume Control, Steering Wheel Controls, Voice Activation, Radio Data System and External Memory Control
- Streaming Audio
- Window Grid Antenna
- 11 Speakers
- Digital Signal Processor
- Bluetooth Wireless Phone Connectivity
- 2 Monitors In The Front
- Turn-By-Turn Navigation Directions
- Navtraffic Real-Time Traffic Display

### Mechanical

- Engine: 2.5L Dynamic Force 4-Cyl DOHC 16-Valve -inc: variable valve timing-intelligent system by electric motor (VVT-iE), VVT-i and EV mode
- Transmission: Continuously Variable (eCVT) -inc: Electronically controlled
- Engine Auto Stop-Start Feature
- Transmission w/Driver Selectable Mode and Sequential Shift Control
- Automatic Full-Time All-Wheel Drive
- 3.41 Axle Ratio
- 70-Amp/Hr 600CCA Maintenance-Free Battery w/Run Down Protection
- Hybrid Starter Generator
- 5180# Gvwr 950# Maximum Payload
- Gas-Pressurized Shock Absorbers
- Front And Rear Anti-Roll Bars
- Electric Power-Assist Speed-Sensing Steering
- 14.5 Gal. Fuel Tank
- Single Stainless Steel Exhaust
- Permanent Locking Hubs
- Strut Front Suspension w/Coil Springs
- Multi-Link Rear Suspension w/Coil Springs
- Regenerative 4-Wheel Disc Brakes w/4-Wheel ABS, Front Vented Discs, Brake Assist, Hill Hold Control and Electric Parking Brake
- Nickel Metal Hydride (nimh) Traction Battery 18.1 kWh Capacity

### Safety

- Traction Control w/Brake Actuated Torque Vectoring
- Side Impact Beams
- Dual Stage Driver And Passenger Seat-Mounted Side Airbags
- Driver Monitoring-Alert
- Evasion Assist
- Front And Rear Parking Sensors
- Tire Pressure Monitor System (TPMS) Tire Specific Low Tire Pressure Warning
- Dual Stage Driver And Passenger Front Airbags
- Curtain 1st And 2nd Row Airbags
- Airbag Occupancy Sensor
- Driver And Passenger Knee Airbag
- Rear Child Safety Locks
- Outboard Front Lap And Shoulder Safety Belts -inc: Rear Center 3 Point, Height Adjusters and Pretensioners
- Back-Up Camera w/Washer

### Tech Specs

- Vehicle Name: Toyota Crown Signia
- Body Style: Sport Utility
- Drivetrain: All Wheel Drive
- EPA Classification: Small Station Wagons
- Passenger Capacity: 5
- Passenger Volume: 96.4
- Base Curb Weight: 4210
- EPA Greenhouse Gas Score: 7.0
- Fuel Economy Est-Combined: 38
- EPA Fuel Economy Est - City: 39
- EPA Fuel Economy Est - Hwy: 37
- Dead Weight Hitch - Max Trailer Wt.: 2700
- Dead Weight Hitch - Max Tongue Wt.: 270
- Wt Distributing Hitch - Max Trailer Wt.: 2700
- Wt Distributing Hitch - Max Tongue Wt.: 270
- Maximum Trailering Capacity: 2700
- Engine Order Code: 
- Engine Type: Gas/Electric I-4
- Displacement: 2.5 L/152
- Fuel System: Port/Direct Injection
- SAE Net Horsepower @ RPM: 240 @ 6000
- SAE Net Torque @ RPM: 178 @ 4300
- Trans Order Code: 
- Trans Type: 1
- Trans Description Cont.: CVT w/OD
- Trans Description Cont. Again: 
- Final Drive Axle Ratio (:1): 3.41
- Cold Cranking Amps @ 0° F (Primary): 600
- Tons/yr of CO2 Emissions @ 15K mi/year: 4.6
- Suspension Type - Front: Strut
- Suspension Type - Rear: Multi-Link
- Suspension Type - Front (Cont.): Strut
- Suspension Type - Rear (Cont.): Multi-Link
- Front Tire Order Code: 
- Rear Tire Order Code: 
- Spare Tire Order Code: 
- Front Tire Size: P235/45VR21
- Rear Tire Size: P235/45VR21
- Spare Tire Size: 
- Front Wheel Size: 21 X 8.5
- Rear Wheel Size: 21 X 8.5
- Spare Wheel Size: 
- Front Wheel Material: Aluminum
- Rear Wheel Material: Aluminum
- Spare Wheel Material: 
- Steering Type: Rack-Pinion
- Turning Diameter - Curb to Curb: 39.5
- Brake Type: 4-Wheel Disc
- Brake ABS System: 4-Wheel
- Disc - Front (Yes or ): Yes
- Disc - Rear (Yes or ): Yes
- Front Brake Rotor Diam x Thickness: 12.9
- Rear Brake Rotor Diam x Thickness: 12.5
- Drum - Rear (Yes or ): 
- Rear Drum Diam x Width: 
- Fuel Tank Capacity, Approx: 14.5
- Front Head Room: 37.7
- Front Leg Room: 42.1
- Front Shoulder Room: 57
- Front Hip Room: 54.7
- Second Head Room: 38.1
- Second Leg Room: 37.1
- Second Shoulder Room: 55
- Second Hip Room: 47.7
- Wheelbase: 112.2
- Length, Overall: 194.1
- Width, Max w/o mirrors: 74
- Height, Overall: 64.2
- Cargo Area Length @ Floor to Seat 1: 79.5
- Cargo Area Length @ Floor to Seat 2: 31.9
- Liftover Height: 28.3
- Cargo Volume to Seat 1: 66.1
- Cargo Volume to Seat 2: 24.8
- Gross Traction Battery Capacity (kWh): 18.1
- Model Group: Crown Signia
- Vehicle Segment: Intermediate Sport Utility
- Vehicle Type: Sport Utility
- Engine Displacement Units: 2.5
- Engine Camshaft: DOHC
- Engine Block Type: aluminum
- Engine Cylinder Count: 4
- Engine Valve Count: 4
- Country of Origin: Japan Reserved 

### Details

- Advanced Technology Package: Driver Support Package; Rear Side Monitor; Pre Collision System; Peripheral Monitor Camera
- Tow-Hitch Package
- Cross Bars
- Paint Protection Film
- Illuminated Door Sills
- All Weather Floor Liners and Cargo Tray
- Body Side Moldings
- Mudguards
- Multimedia Glass Screen Protector
- Wheel Locks
- USB Phone Charging Cable Kit
- Apple CarPlay/Android Auto smart device wireless mirroring
- Traffic Jam Assist hands-off cruise control with lane change
- Traffic Jam Assist hands-on cruise control with lane change
- Forward collision mitigation with left turn assist and pedestrian impact prevention
- Pre-Collision System with Pedestrian Detection
- Proactive Driving Assist (PDA) - Deceleration Assist Automatic curve slowdown cruise control
- Wi-Fi Connect with 30-day or up to 3GB trial subscription mobile hotspot internet access
- Rear camera with washer
- Lane Departure Alert (LDA) w/Steering Assist
- Rear Cross-Traffic Braking (RCTB) collision mitigation
- Full-Speed Range Dynamic Radar Cruise Control (DRCC)
- Brake assist system
- Cruise control with steering wheel mounted controls
- Power liftgate rear cargo door
- Ventilated driver and front passenger seats
- Dynamic Navigation (3-year trial) integrated navigation system with voice activation
- Heated steering wheel
- Heated driver and front passenger seats
- Heated rear seats
- Leather front seat upholstery
- Primary monitor touchscreen
- First and second-row fixed glass sunroof sunshade
- Driver seat power reclining
- lumbar support
- cushion tilt
- fore/aft control and height adjustable control
- E-Four AWD automatic full-time AWD
- Dynamic Force 2.5L I-4 port/direct injection
- DOHC
- VVT-iE/VVT-i variable valve control
- regular gasoline
- engine with 188HP
- Dynamic Force 2.5L I-4 DOHC
- Qi-compatible Wireless Charging front wireless smart device charging
- Drive Connect Intelligent Assistant (1-year trial subscription) built-in virtual assistant
- Vehicle Sway Warning driver attention alert
- Road Sign Assist (RSA)
- Proactive Driving Assist (PDA) - Obstacle Anticipation Assist (OAA) evasion assist system
- Front Cross-Traffic Alert (FCTA) front cross traffic warning
- Smart Key with hands-free access and push button start
- Keyfob window control
- Panoramic View Monitor aerial view camera
- Front windshield solar coating
- Smart device remote start
- Push-button
- Automatic brake hold
- Digital Rearview Mirror video-feed rearview mirror
- Bluetooth wireless audio streaming
- Smart device-as-key proximity door locks
- Gauge cluster display size: 12.30
- Proximity cargo area access release
- Front mounted camera
- Right side camera
- Left side camera
- Blind Spot Monitor (BSM)
- Safe Exit Alert (SEA) external exit warning system
- Dual-zone front climate control
- Driver Air Bag
- Passenger Air Bag
- Front Side Air Bag
- Front Head Air Bag
- Rear Head Air Bag
- Climate Control
- Multi-Zone A/C
- A/C
- Security System
- AM/FM Stereo
- ABS
- 4-Wheel Disc Brakes
- Cruise Control
- Rear Defrost
- Child Safety Locks
- All Wheel Drive
- 4 Cylinder Engine
- Daytime Running Lights
- Keyless Entry
- Power Door Locks
- Heated Mirrors
- Power Mirror(s)
- Navigation System
- Power Driver Seat
- Power Passenger Seat
- Pass-Through Rear Seat
- Leather Seats
- Bucket Seats
- Power Steering
- Adjustable Steering Wheel
- Tires - Front Performance
- Tires - Rear Performance
- Traction Control
- Aluminum Wheels
- Power Windows
- Intermittent Wipers
- A/T
- Generic Sun/Moonroof
- CVT Transmission
- Premium Sound System
- Panoramic Roof
- Satellite Radio
- MP3 Capability
- Gas/Electric Hybrid
- Heated Front Seat(s)
- Variable Speed Intermittent Wipers
- Rain Sensing Wipers
- Steering Wheel Audio Controls
- Immobilizer
- Automatic Headlights
- Auto-Dimming Rearview Mirror
- Integrated Turn Signal Mirrors
- Driver Vanity Mirror
- Passenger Vanity Mirror
- Driver Illuminated Vanity Mirror
- Passenger Illuminated Visor Mirror
- Mirror Memory
- Rear Parking Aid
- Driver Adjustable Lumbar
- Seat Memory
- Leather Steering Wheel
- Rear Spoiler
- Transmission w/Dual Shift Mode
- Remote Trunk Release
- Tire Pressure Monitor
- Trip Computer
- Universal Garage Door Opener
- Bluetooth Connection
- Telematics
- Back-Up Camera
- Power Liftgate
- Stability Control
- Brake Assist
- Keyless Start
- Auxiliary Audio Input
- Heated Rear Seat(s)
- Cooled Front Seat(s)
- Cargo Shade
- Power Folding Mirrors
- HD Radio
- Rear Bench Seat
- Passenger Air Bag Sensor
- Blind Spot Monitor
- Headlights-Auto-Leveling
- Lane Departure Warning
- Knee Air Bag
- Hands-Free Liftgate
- Heated Steering Wheel
- Cross-Traffic Alert
- Lane Keeping Assist
- WiFi Hotspot
- Adaptive Cruise Control
- Brake Actuated Limited Slip Differential
- Smart Device Integration
- Front Collision Mitigation
- Automatic Highbeams
- LED Headlights
- Requires Subscription
- Cruise Control Steering Assist
- Driver Monitoring
- Evasion Assist
- Rear Collision Mitigation
- Nickel Metal Hydride Traction Battery

## Premium Options & Packages

ADVANCED TECHNOLOGY PACKAGE $1,865 

 Pre Collision System, Driver Support Package, Peripheral Monitor Camera, Rear Side Monitor 

PRIMARY PAINT

 OXYGEN WHITE 

## Get Directions

Please enter an address

 to 8003 Shelbyville Rd - Louisville, KY 40222 

Get Directions

## Contact Us

(502) 565-0086 (+15025650086)

Message Us

New vehicle pricing includes all offers and incentives. Tax, Title and Tags not included in vehicle prices shown and must be paid by the purchaser. While great effort is made to ensure the accuracy of the information on this site, errors do occur so please verify information with a customer service rep. This is easily done by calling us at (502) 426-1200 or by visiting us at the dealership.

**With approved credit. Terms may vary. Monthly payments are only estimates derived from the vehicle price with a 72 month term, 4.9% interest and 20% downpayment.

 Main (502) 426-1200 (5024261200) Parts (502) 426-4030 (5024264030) Sales (502) 426-1200 (5024261200) Service (502) 329-4999 (5023294999) Collision Center (502) 423-3980 (5024233980)

 8003 Shelbyville Rd Louisville, KY 40222

### Turn 117 (Function)
[tool_response]
# Content from https://www.toyotamarin.com/vehicle/New/2026/Toyota/Crown-Signia/JTDACAAJ2T3054525/

Page image: https://bucket.dealervenom.com/assets/oem/toyota/logos/toyota-logo-no-tagline.png?auto=compress&format&ixlib=php-1.2.1&w=41

SOLD

 {{/flags.hasSoldVehicles}} 

 This vehicle has a pending sale. 

Pending Sale indicates a customer has either reserved or has begun the process to purchase this vehicle. Please contact us directly to learn about similar vehicles.

 {{#flags.hasToyotaCare}} 

ToyotaCare is a no cost maintenance plan with 24-hour roadside assistance. The ToyotaCare plan covers normal factory scheduled maintenance for 2 years or 25,000 miles, whichever comes first. 24-hour roadside assistance is also included for 2 years and unlimited miles.

Toyota Safety Sense™ (TSS) is a bundle of active safety features included on many new Toyota vehicles at no additional cost. These innovative features were designed to help protect you and your passengers from harm.

 {{!-- ============================================================================ SmartPath Unlock Template - LOCKED State (SRP / VDP Pre-PII Submission) ============================================================================ This is the pre-lead state of the Unlock template. The customer has NOT yet submitted PII via the lead form. Smart Price (VSP), Incentives, and Discounted Advertised Price are all RESERVED for the Unlocked state (post-PII). The displayed final price in Locked is ALWAYS Advertised Price, labeled "Total Price". Styling: DV-44221 (.dv44221-row line items / .dv44221-total final row) Unlock guard: once the Unlocked stack (.dv44221-g-total) is visible in a card, every .dv-pricing-main in that card is force-hidden, independent of the platform unlock script. Stack order (zero-suppressed via flags): 1. TSRP / MSRP (always; renders as final row when msrpInternetPrice AND !hasDIO) 2. Dealer Installed Accessories (hasDIO) 3. Dealer Adjustment (hasDealerDiscount) [Adv - MSRP] 4. Dealer Fees (hasDealerFees) [display only] 5. Total Price (Advertised Price) (final .dv-payment-options row, unless MSRP IS the Advertised Price) Locked-state exclusions (these belong to the Unlocked template only): - Smart Price - Dealer Price Adjustment (VSP - Adv) - Incentives - Discounted Advertised Price - Discounted Smart Price ============================================================================ --}} {{!-- ============================ MSRP / TSRP (always) ============================ --}} {{!-- When MSRP = Adv and no DIOs, the MSRP row IS the final Advertised Price - render it as the prominent .dv-payment-options final row. No separate Total Price row will follow. --}} {{#flags.msrpInternetPrice}} {{^flags.hasDIO}} 

Stock: | Vin: 

## Payment Calculator

 Purchase Price $ 0 Tax Rate % 0 APR % 0 

Payment Options

$0.00

$0.00

$0.00

$0.00

$0.00

*Calculated payments are estimated. Title and other fees and incentives may not be included in this calculation, which is an estimate only. Monthly payment estimates are for informational purpose and do not represent a financing offer from the seller of this vehicle. Other taxes may apply. Please complete a finance application for rates that you qualify for.

415.460.6800

##### Get Directions

445 Francisco Blvd E San Rafael, CA 94901

### Turn 118 (Function)
[tool_response]
# Content from https://www.toyotamarin.com/vehicle/New/2026/Toyota/Crown-Signia/JTDACAAJ0T3053146/

Page image: https://bucket.dealervenom.com/assets/oem/toyota/logos/toyota-logo-no-tagline.png?auto=compress&format&ixlib=php-1.2.1&w=41

SOLD

 {{/flags.hasSoldVehicles}} 

 This vehicle has a pending sale. 

Pending Sale indicates a customer has either reserved or has begun the process to purchase this vehicle. Please contact us directly to learn about similar vehicles.

 {{#flags.hasToyotaCare}} 

ToyotaCare is a no cost maintenance plan with 24-hour roadside assistance. The ToyotaCare plan covers normal factory scheduled maintenance for 2 years or 25,000 miles, whichever comes first. 24-hour roadside assistance is also included for 2 years and unlimited miles.

Toyota Safety Sense™ (TSS) is a bundle of active safety features included on many new Toyota vehicles at no additional cost. These innovative features were designed to help protect you and your passengers from harm.

 {{!-- ============================================================================ SmartPath Unlock Template - LOCKED State (SRP / VDP Pre-PII Submission) ============================================================================ This is the pre-lead state of the Unlock template. The customer has NOT yet submitted PII via the lead form. Smart Price (VSP), Incentives, and Discounted Advertised Price are all RESERVED for the Unlocked state (post-PII). The displayed final price in Locked is ALWAYS Advertised Price, labeled "Total Price". Styling: DV-44221 (.dv44221-row line items / .dv44221-total final row) Unlock guard: once the Unlocked stack (.dv44221-g-total) is visible in a card, every .dv-pricing-main in that card is force-hidden, independent of the platform unlock script. Stack order (zero-suppressed via flags): 1. TSRP / MSRP (always; renders as final row when msrpInternetPrice AND !hasDIO) 2. Dealer Installed Accessories (hasDIO) 3. Dealer Adjustment (hasDealerDiscount) [Adv - MSRP] 4. Dealer Fees (hasDealerFees) [display only] 5. Total Price (Advertised Price) (final .dv-payment-options row, unless MSRP IS the Advertised Price) Locked-state exclusions (these belong to the Unlocked template only): - Smart Price - Dealer Price Adjustment (VSP - Adv) - Incentives - Discounted Advertised Price - Discounted Smart Price ============================================================================ --}} {{!-- ============================ MSRP / TSRP (always) ============================ --}} {{!-- When MSRP = Adv and no DIOs, the MSRP row IS the final Advertised Price - render it as the prominent .dv-payment-options final row. No separate Total Price row will follow. --}} {{#flags.msrpInternetPrice}} {{^flags.hasDIO}} 

Stock: | Vin: 

## Payment Calculator

 Purchase Price $ 0 Tax Rate % 0 APR % 0 

Payment Options

$0.00

$0.00

$0.00

$0.00

$0.00

*Calculated payments are estimated. Title and other fees and incentives may not be included in this calculation, which is an estimate only. Monthly payment estimates are for informational purpose and do not represent a financing offer from the seller of this vehicle. Other taxes may apply. Please complete a finance application for rates that you qualify for.

415.460.6800

##### Get Directions

445 Francisco Blvd E San Rafael, CA 94901

### Turn 119 (Function)
[tool_response]
Error fetching URL https://www.toyotaplace.com/vehicle/New/2026/Toyota/Crown-Signia/JTDACAAJ6T3056410/: Error fetching URL, status code: 500 Internal Server Error

### Turn 120 (Function)
[tool_response]
# Content from https://www.sftoyota.com/new-San+Francisco-2026-+-Toyota+Crown+Signia-Limited-JTDACAAJ4T3058334

Page image: https://www.sftoyota.com/assets/logos/transparent/Toyota-square.png

2026 Toyota Toyota Crown Signia Limited San Francisco CA | San Francisco Toyota JTDACAAJ4T3058334

 Call 415-750-8300 (4157508300) Directions

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 2026 Toyota Toyota Crown Signia 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

## 2026 Toyota Toyota Crown Signia Limited 

 In Stock 

- Total SRP 68 $53,344
- Dealer Installed Accessories:

 

$495
- Dealer Adjustment:-$3,612
- - ELEC FILING FEE+$37
- DOC FEES+$85
- Advertised Price 76 $50,349

- Total SRP 68 $53,344
- Dealer Installed Accessories:

 

$495
- Dealer Adjustment:-$3,612
- - ELEC FILING FEE+$37
- DOC FEES+$85
- Advertised Price 76 $50,349

- Total SRP 68 $53,344
- Dealer Installed Accessories:

 

$495
- Dealer Adjustment:-$3,612
- - ELEC FILING FEE+$37
- DOC FEES+$85
- Advertised Price 76 $50,349
- Dealer Price Adjustment:$2,144
- Smart Price 77:$48,205

- Total SRP 68 $53,344
- Dealer Installed Accessories:

 

$495
- Dealer Adjustment:-$3,612
- - ELEC FILING FEE+$37
- DOC FEES+$85
- Advertised Price 76 $50,349
- Dealer Price Adjustment:$2,144
- Smart Price 77:$48,205

## Visit our Store 

- San Francisco Toyota
- 3800 Geary Blvd San Francisco, CA 94118 

- Call Us: 415-750-8300 (4157508300)

## Vehicle Information 

 VIN: JTDACAAJ4T3058334 Stock #: 128005 Model Code: 4041 

- 

 Body Style 4D Sport Utility 
- Exterior Color Oxygen White 18 
- Interior Color Saddle Tan Leather Trim 
- 

 City/Highway 39/37 MPG 
- 

 Engine 2.5L 4-Cyl. Hybrid Engine 
- 

 Transmission Electronically controlled Continuously Variable Transmission (ECVT) 
- 

 Fuel Type Hybrid 

## Highlighted Features

 Feature availability subject to final vehicle configuration. Please reference window sticker for more info. 

- Heated Steering Wheel
- 4WD/AWD
- Android Auto
- Apple CarPlay
- Heated Seats
- Keyless Entry
- Keyless Ignition System
- Leather Seats
- Power Tailgate/Liftgate
- Automatic High Beams
- Emergency Brake Assist
- Blind Spot Monitor
- Navigation System
- Parking Assistance
- Rear View Camera
- Rain Sensing Wipers
- Automatic Climate Control
- Alloy Wheels
- Cruise Control

## Dealer Comments

 White 2026 Toyota Crown Signia Limited AWD Continuously Variable (ECVT) 2.5L I4 PDI DOHC 16V LEV3-SULEV30 39/37 City/Highway MPG 

## Eligible Benefits

 

 

 

 

 

 

## Package & Accessories: 

 Total: $3,154 

### Urban Protection 

 Urban Protection - Door Handle Cups Only 

 $495 

### Advanced Tech Package 

 Panoramic View Monitor (PVM), 35 Lane Change Assist (LCA), 28 Traffic Jam Assist (TJA), 54, Front Cross-Traffic Alert (FCTA) 19, outer mirrors with puddle lights and reverse tilt-down feature, and Front and Rear Parking Assist with Automatic Braking (PA w/AB) 34 

 $1,865 

### 50 State Emissions 

 50 State Emissions 

 $0 

### Premium Paint 

 Premium Paint 

 $475 

### All-Weather Floor Liner Package 

 All-Weather Floor Liner package provides precision-fit, durable weather-resistant floor liners and cargo tray to protect the interior Includes: • All-Weather Floor Liners • All-Weather Cargo Tray 

 $319 

### Owner's Portfolio 

 Owner's Portfolio 

 $0 

 Dealer Installed Accessories do not include any additional optional accessories customer may choose to add to vehicle. 

## All Features

 Exterior Interior Mechanical and performance Safety and convenience Options Specs 

- Rain-sensing variable intermittent windshield wipers
- LED projector low- and high-beam headlights with auto level control, Automatic High Beams (AHB), 7 and auto on/off
- LED taillights and stop lights
- LED Daytime Running Lights (DRL)
- Color-keyed outside door handles with touch-sensor lock/unlock feature
- 21-in. 7-twin-spoke dark gray metallic alloy wheels
- Height-adjustable hands-free power liftgate with jam protection 39 
- Acoustic noise-reducing windshield and driver and front passenger side windows
- High Solar Energy-Absorbing (HSEA) glass
- Low-profile roof rails
- Panoramic fixed-glass roof with power sunshade
- Heated power outside mirrors with turn signal and blind spot warning indicators, 9 and power-folding feature

- Five USB-C charge ports 69 — two front/two rear/one in console
- One 12V/120W auxiliary power outlet 1 in front console
- Dual extendable sun visors and illuminated vanity mirrors
- Rear liftgate window defogger
- Full-Speed Range Dynamic Radar Cruise Control (DRCC) 20 
- LED front and rear reading lights and cargo area light
- Overhead console with maplights and Safety Connect® 48 button
- Two front and two rear cup holders; two front-door and one rear bottle holder
- Covered center console, armrest and storage
- 60/40 split fold-flat rear seats with extension board and adjustable headrest and center armrest with cup holders
- Brake Hold 8 function
- Electric Parking Brake (EPB) 6 
- Smart Key System on all doors and liftgate with Push Button Start, remote keyless entry system with lock, unlock and panic functions, and remote illuminated entry
- Digital Key 14 capability — Digital Key 14 enables smartphone to be used instead of a physical key (Remote Connect 43 subscription required.)
- Dual zone automatic climate control system with dust and pollen filter, and rear-seat vents
- Digital rearview mirror with HomeLink® 23 universal transceiver
- 12.3-in. digital gauge cluster with selectable gauges
- Leather-trimmed shift knob
- Cargo area tonneau cover
- Qi-compatible vertical wireless smartphone charging 40 with full-charge indicator light
- Power window with auto up/down and jam protection
- Heated leather-trimmed tilt/telescopic steering wheel with audio, infotainment, driver-assist controls and paddle shifters
- Heated and ventilated front seats
- Leather-trimmed front seats with seatback pockets; 8-way power-adjustable driver's seat with memory function and lumbar support; 8-way power-adjustable front passenger seat
- Heated rear seats
- 11-speaker JBL® 27 Premium Audio including subwoofer and amplifier
- 12.3-in. Toyota Audio Multimedia with wireless Apple CarPlay® 11 & Android Auto™ 4 compatibility, SiriusXM® 51 3-month trial subscription. See toyota.com/connected-services for details.

- Battery: Nickel-Metal Hydride (Ni-MH)
- Brakes: Electronically Controlled Braking (ECB) system with integrated regenerative braking
- Brakes: Power-assisted ventilated 12.9-in. front disc brakes; solid 12.5-in. rear disc brakes with hydraulic brake booster
- Brakes: Active Cornering Assist (ACA)
- Suspension: Independent MacPherson strut front suspension with stabilizer bar; multi-link rear suspension with stabilizer bar
- Drivetrain: All-Wheel Drive (AWD)
- Steering: Electric Power Steering (EPS); power-assisted rack-and-pinion
- Drive Modes: Eco, Normal, Sport drive modes
- Emission Rating: Super Ultra Low Emission Vehicle (SULEV)

- Collision sensors: deactivate high-voltage battery
- Rear-Seat Reminder 42 
- 3-point seatbelts for all seating positions; driver's-side Emergency Locking Retractor (ELR) and Automatic/Emergency Locking Retractor (ALR/ELR) on all passenger seatbelts
- Vehicle Proximity Notification System (VPNS) 70 
- Safe Exit Alert (SEA) 46 
- Blind Spot Monitor (BSM) 9 with Rear Cross-Traffic Alert (RCTA) 41 
- Hill Start Assist Control (HAC) 22 
- Star Safety System™ — includes Vehicle Stability Control (VSC), 71 Traction Control (TRAC), Anti-lock Brake System (ABS), Electronic Brake-force Distribution (EBD), Brake Assist (BA) and Smart Stop Technology® (SST) 52 
- Toyota Safety Sense™ 3.0 66 — Pre-Collision System w/Pedestrian Detection, 37 Full-Speed Range Dynamic Radar Cruise Control (DRCC), 20 Lane Departure Alert w/Steering Assist (LDA w/SA), 29 Lane Tracing Assist (LTA), 30 Automatic High Beams (AHB), 7 Road Sign Assist (RSA), 45 Proactive Drive Assist (PDA) 38 
- LATCH (Lower Anchors and Tethers for CHildren) includes lower anchors on outboard rear seats and tether anchors on all rear seats
- Tire Pressure Monitor System (TPMS) 59 with direct pressure readout and individual tire location alert
- Front and rear energy-absorbing crumple zones
- Eight airbags 2 — includes driver and front passenger Advanced Airbag System, driver and front passenger seat-mounted side airbags, driver and front passenger knee airbags, and front and rear curtain shield airbags
- Side-impact door beams
- Energy-absorbing collapsible steering column
- Backup camera 10 with dynamic gridlines

Urban Protection 

- Urban Protection - Door Handle Cups Only

Advanced Tech Package

- Panoramic View Monitor (PVM) 35 Lane Change Assist (LCA) 28 Traffic Jam Assist (TJA) 54 Front Cross-Traffic Alert (FCTA) 19 outer mirrors with puddle lights and reverse tilt-down feature and Front and Rear Parking Assist with Automatic Braking (PA w/AB) 34 

50 State Emissions

- 50 State Emissions

Premium Paint

- Premium Paint

All-Weather Floor Liner Package

- All-Weather Floor Liner package provides precision-fit durable weather-resistant floor liners and cargo tray to protect the interior Includes: • All-Weather Floor Liners • All-Weather Cargo Tray

Owner's Portfolio

- Owner's Portfolio

- All Weather Floor Liners and Cargo Tray
- Advanced Technology Package
- Driver Support Package
- Leather Seat Trim
- Premium Paint
- Peripheral Monitor Camera
- Pre Collision System
- Rear Side Monitor
- Radio: Toyota Audio Multimedia
- Heated and Ventilated Front Bucket Seats
- Wheels: 8.5 x 21" 7-Spoke Dark Gray Metallic Alloy
- 4-Wheel Disc Brakes
- Emergency communication system: Safety Connect (up to 10-year trial subscription)
- Navigation system: Dynamic Navigation (3-year trial)
- Apple CarPlay/Android Auto
- Auto High-beam Headlights
- Exterior Parking Camera Rear
- AM/FM radio: SiriusXM
- Compass
- Auto-dimming Rear-View mirror
- Front beverage holders
- Ventilated front seats
- Variably intermittent wipers
- Turn signal indicator mirrors
- Trip computer
- Traction control
- Tilt steering wheel
- Telescoping steering wheel
- Steering wheel mounted audio controls
- Split folding rear seat
- Speed-sensing steering
- Speed control
- Security system
- Remote keyless entry
- Rear window wiper
- Rear window defroster
- Rear seat center armrest
- Rear reading lights
- Rear anti-roll bar
- Radio data system
- Power windows
- Power steering
- Power passenger seat
- Power driver seat
- Power door mirrors
- Passenger vanity mirror
- Passenger door bin
- Panic alarm
- Overhead console
- Overhead airbag
- Outside temperature display
- Occupant sensing airbag
- Memory seat
- Low tire pressure warning
- Leather steering wheel
- Knee airbag
- Illuminated entry
- Heated steering wheel
- Heated rear seats
- Heated front seats
- Heated door mirrors
- Garage door transmitter: HomeLink
- Fully automatic headlights
- Front reading lights
- Front dual zone A/C
- Front anti-roll bar
- Four wheel independent suspension
- Dual front side impact airbags
- Dual front impact airbags
- Driver vanity mirror
- Driver door bin
- Delay-off headlights
- Bumpers: body-color
- Brake assist
- Automatic temperature control
- Alloy Wheels
- ABS brakes
- Tachometer
- Spoiler
- Power Liftgate
- Leather Shift Knob
- Front Center Armrest
- Front Bucket Seats
- Electronic Stability Control
- Air Conditioning
- 11 Speakers
- Rain sensing wipers
- Headlight cleaning

Vehicle

- EPA Classification: Small Station Wagons

Mileage

- Fuel Economy Est-Combined (MPG): 38
- EPA Fuel Economy Est - City (MPG): 39
- EPA Fuel Economy Est - Hwy (MPG): 37

Traction Battery

- Gross Traction Battery Capacity (kWh): 18.1

Electrical

- Cold Cranking Amps @ 0° F (Primary): 600

Weight Information

- Base Curb Weight (lbs): 4210

Trailering

- Dead Weight Hitch - Max Trailer Wt. (lbs): 2700
- Dead Weight Hitch - Max Tongue Wt. (lbs): 270
- Wt Distributing Hitch - Max Trailer Wt. (lbs): 2700
- Wt Distributing Hitch - Max Tongue Wt. (lbs): 270
- Maximum Trailering Capacity (lbs): 2700

Suspension

- Suspension Type - Front: Strut
- Suspension Type - Rear: Multi-Link
- Suspension Type - Front (Cont.): Strut
- Suspension Type - Rear (Cont.): Multi-Link

Brakes

- Brake Type: 4-Wheel Disc
- Brake ABS System: 4-Wheel
- Disc - Front (Yes or ): Yes
- Disc - Rear (Yes or ): Yes
- Front Brake Rotor Diam x Thickness (in): 12.9
- Rear Brake Rotor Diam x Thickness (in): 12.5

Tires

- Front Tire Size: P235/45VR21
- Rear Tire Size: P235/45VR21

Wheels

- Front Wheel Size (in): 21 X 8.5
- Rear Wheel Size (in): 21 X 8.5
- Front Wheel Material: Aluminum
- Rear Wheel Material: Aluminum

Steering

- Steering Type: Rack-Pinion
- Turning Diameter - Curb to Curb (ft): 39.5

Fuel Tank

- Fuel Tank Capacity, Approx (gal): 14.5

Exterior Dimensions

- Wheelbase (in): 112.2
- Length, Overall (in): 194.1
- Width, Max w/o mirrors (in): 74
- Height, Overall (in): 64.2
- Liftover Height (in): 28.3

Cargo Area Dimensions

- Cargo Area Length @ Floor to Seat 1 (in): 79.5
- Cargo Area Length @ Floor to Seat 2 (in): 31.9
- Cargo Volume to Seat 1 (ft³): 66.1
- Cargo Volume to Seat 2 (ft³): 24.8

Interior Dimensions

- Passenger Capacity: 5
- Passenger Volume (ft³): 96.4
- Front Head Room (in): 37.7
- Front Leg Room (in): 42.1
- Front Shoulder Room (in): 57
- Front Hip Room (in): 54.7
- Second Head Room (in): 38.1
- Second Leg Room (in): 37.1
- Second Shoulder Room (in): 55
- Second Hip Room (in): 47.7

Summary

- Vehicle Name: Toyota Crown Signia
- Body Style: Sport Utility

Emissions

- EPA Greenhouse Gas Score: 7.0
- Tons/yr of CO2 Emissions @ 15K mi/year: 4.6

- $29,569 Total SRP 65 
- ---

San Francisco Toyota Sales at Geary

3800 Geary Blvd San Francisco, CA 94118

Phone: 415-750-8300

Phone: 415-750-8300

- Hours:
- Mon-Fri: 8:30AM - 7PM Sat: 10AM - 6PM Sun: 11AM - 6PM 

San Francisco Toyota Sales at Van Ness

1701 Van Ness Avenue San Francisco, CA 94109

Phone: 415-750-8300

Phone: 415-750-8300

- Hours:
- Mon-Fri: 8:30AM - 7PM Sat: 10AM - 6PM Sun: 11AM - 6PM 

Toyota Certified Service Center at Geary

4099 Geary Blvd San Francisco, CA 94118

Phone: 415-750-8300

Phone: 415-750-8300

- Hours:
- Mon-Fri: 7AM - 5:30PM Sat: 7AM - 5PM Sun: Closed 

Toyota Certified Service Center at Van Ness

1608 Van Ness Ave San Francisco, CA 94109

Phone: 415-750-8300

Phone: 415-750-8300

Rent a Toyota at 4099 Geary Blvd

4099 Geary Blvd San Francisco, CA 94118

Phone: 415-592-0872

Phone: 415-592-0872 (4155920872)

### Turn 121 (Function)
[tool_response]
Error fetching URL https://www.amigotoyota.com/used/Toyota/2025-Toyota-Crown-Signia-91376e9aac18412ec04afc83cb8d3f4d.htm: Error fetching URL, status code: 404 Not Found

### Turn 122 (Function)
[tool_response]
# Content from https://www.groovecar.com/inventory/2025-toyota-crown-signia-limited-r8d-6021400.html

Page image: https://www.groovecar.com/media/images/cu/logos/gc_logo_4c.jpg

2025 Toyota Crown Signia Limited at Toyota of Naperville - NEW - Research - GrooveCar

## 2025 Toyota Crown Signia ,. 

##### AWD Limited 4dr Crossover

 ZOOM,.

 

 

 

 

 

 

 $47,188 

 $ 910 / mo* 

| Mileage: | 10,153 |
| --- | --- |
| Color (EXT): | Oxygen White |
| Color (INT): | Saddle Tan |
| Stock #: | 33934 |
| VIN: | JTDACAAJ6S3021400 |
| Vehicle Type: | Hybrid Compact Crossover Wagon |
| Certified: | Certified Pre-owned Vehicle |

2025 TOYOTA CROWN SIGNIA LIMITED AWD – HYBRID LUXURY – ADVANCED TECHNOLOGY PACKAGE – TOYOTA GOLD CERTIFIED!THIS 2025 TOYOTA CROWN SIGNIA LIMITED AWD DELIVERS A PREMIUM LUXURY EXPERIENCE WITH THE EFFICIENCY OF TOYOTA'S HYBRID TECHNOLOGY AND THE CONFIDENCE OF ALL-WHEEL DRIVE! FINISHED IN OXYGEN WHITE WITH A SADDLE TAN LEATHER INTERIOR AND ONLY 10,153 MILES, THIS CROWN SIGNIA IS BEAUTIFULLY EQUIPPED WITH THE ADVANCED TECHNOLOGY PACKAGE, PANORAMIC FIXED-GLASS ROOF, JBL PREMIUM AUDIO, HEATED & VENTILATED LEATHER SEATS, PANORAMIC VIEW MONITOR, TRAFFIC JAM ASSIST, LANE CHANGE ASSIST, AND MORE!EXTERIOR FEATURES:? 21-INCH DARK GRAY METALLIC ALLOY WHEELS? LED PROJECTOR HEADLIGHTS? LED DAYTIME RUNNING LIGHTS? PANORAMIC FIXED-GLASS ROOF? HANDS-FREE POWER LIFTGATE? LOW-PROFILE ROOF RAILS? PREMIUM OXYGEN WHITE EXTERIOR? MUDGUARDS? ALL-WEATHER FLOOR LINERS & CARGO TRAYINTERIOR & COMFORT:? SADDLE TAN LEATHER-TRIMMED INTERIOR? HEATED & VENTILATED FRONT SEATS? HEATED REAR SEATS? HEATED LEATHER-TRIMMED STEERING WHEEL? 12.3-INCH TOYOTA AUDIO MULTIMEDIA TOUCHSCREEN? 12.3-INCH MULTI-INFORMATION DISPLAY? WIRELESS APPLE CARPLAY & ANDROID AUTO? JBL 11-SPEAKER PREMIUM AUDIO SYSTEM WITH SUBWOOFER & AMPLIFIER? WIRELESS SMARTPHONE CHARGING? DIGITAL REARVIEW MIRROR WITH HOMELINK? SIRIUSXM CAPABILITYPERFORMANCE & CAPABILITY:? 2.5L 4-CYLINDER HYBRID POWERTRAIN? 240 COMBINED SYSTEM NET HORSEPOWER? ELECTRONIC CONTINUOUSLY VARIABLE TRANSMISSION (eCVT)? ELECTRONIC ON-DEMAND ALL-WHEEL DRIVE? EV, ECO, NORMAL & SPORT DRIVE MODES? SMOOTH, QUIET & EFFICIENT HYBRID PERFORMANCESAFETY & DRIVER ASSISTANCE:? TOYOTA SAFETY SENSE 3.0? PRE-COLLISION SYSTEM? BLIND SPOT MONITOR WITH REAR CROSS-TRAFFIC ALERT? PANORAMIC VIEW MONITOR? TRAFFIC JAM ASSIST? LANE CHANGE ASSIST? FRONT CROSS-TRAFFIC ALERT? FRONT & REAR PARKING ASSIST WITH AUTOMATIC BRAKING? OUTER MIRRORS WITH PUDDLE LIGHTS? REVERSE TILT-DOWN MIRROR FEATURE? BACKUP CAMERA WITH DYNAMIC GRIDLINES? SMART KEY SYSTEM WITH PUSH-BUTTON STARTWHY BUY THIS 2025 CROWN SIGNIA LIMITED?THIS CROWN SIGNIA LIMITED IS AN EXCELLENT CHOICE FOR SOMEONE WHO WANTS UPSCALE LUXURY, HYBRID EFFICIENCY, AWD CAPABILITY, AND CUTTING-EDGE TOYOTA TECHNOLOGY ALL IN ONE VEHICLE. WITH ONLY 10,153 MILES, THE HIGH-END LIMITED TRIM, ADVANCED TECHNOLOGY PACKAGE, PANORAMIC ROOF, SADDLE TAN LEATHER, JBL PREMIUM AUDIO, AND 240-HP HYBRID POWERTRAIN MAKE THIS A STANDOUT OPTION.?? TOYOTA GOLD CERTIFIED BENEFITS:? 7-YEAR/100,000-MILE LIMITED POWERTRAIN WARRANTY? 12-MONTH/12,000-MILE LIMITED COMPREHENSIVE WARRANTY? 7-YEAR/100,000-MILE 24-HOUR ROADSIDE ASSISTANCE? 160-POINT QUALITY ASSURANCE INSPECTION? FREE CARFAX® VEHICLE HISTORY REPORTDON'T MISS THIS GORGEOUS 2025 TOYOTA CROWN SIGNIA LIMITED AWD! WITH ONLY 10,153 MILES, A 240-HP HYBRID POWERTRAIN, ADVANCED TECHNOLOGY PACKAGE, PANORAMIC FIXED-GLASS ROOF, HEATED & VENTILATED LEATHER SEATS, JBL PREMIUM AUDIO, PANORAMIC VIEW MONITOR, AND TOYOTA GOLD CERTIFICATION, THIS PREMIUM CROSSOVER OFFERS AN OUTSTANDING COMBINATION OF LUXURY, TECHNOLOGY, EFFICIENCY, AND ALL-WEATHER CONFIDENCE. COME SEE IT AND TAKE IT FOR A TEST DRIVE TODAY!

Gas Mileage:

 37MPG MPG Highway 

39MPG MPG City

 38MPG MPG Combined 

EPA Scores:

6/10 Air Pollution

 7/10 Greenhouse 

Awards:

SUV of the Year: Finalist Best Value in America: SUV and Van Brand ...And 3 more.

Brakes:

Standard 4-wheel ABS

Audio:

 radio

 Toyota of Naperville - NEW 

1488 W Ogden Ave Naperville, IL 60540 

(630) 357-1578 (+1 (630) 357-1578) CONTACT DEALER

The following is information for the general model, and some of the features of the vehicle in inventory may not be reflected below:

#### Crash Test Ratings

Vehicle tested:

### Turn 123 (Function)
[tool_response]
The file c:\Users\Arch Valor\Desktop\find-brooks-a-new-job\.cursor\skills\toyota-crown\SKILL.md has been updated.

### Turn 124 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find a dealer vehicle page for the Naperville Crown Signia that already opened on GrooveCar.","search_term":"JTDACAAJ6S3021400 Toyota of Naperville Crown Signia"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find the advertised price on the live Oxmoor Toyota Crown Signia page.","search_term":"JTDACAAJ9T3057616 Oxmoor Toyota price Crown Signia"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.doxontoyota.com/auto/new-2026-toyota-crown-signia-auburn-wa/122746613/"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.motorcloud.com/new-cars/Eureka-CA/Toyota/Crown-Signia/2026/JTDACAAJ4T3060388"}
- namespace: cursor
- toolName: WebFetch

### Turn 125 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [2025 Toyota Crown Signia Limited AWD - JTDACAAJ6S3021400 - Naperville, IL](https://www.autostoday.com/cars-for-sale/used-cars/listing/JTDACAAJ6S3021400/2025-toyota-crown-signia-limited-awd-naperville-il)
2. [2025 Toyota Crown Signia Limited at Toyota of Naperville - NEW - Research - GrooveCar](https://www.groovecar.com/inventory/2025-toyota-crown-signia-limited-r8d-6021400.html)
3. [Toyota Crown Signia in Naperville, IL | Toyota of Naperville](https://www.toyotaofnaperville.com/research/crown-signia/)
4. [Shop New Vehicles in Naperville, IL | Toyota of Naperville](https://www.toyotaofnaperville.com/new-vehicles/?make=Toyota&model=Crown+Signia)
5. [New 2026 Toyota Crown Signia VDP | Drive Chicago](https://drivechicago.com/vehicle/Toyota/Crown%20Signia/JTDACAAJ9T3049810/1003967/60540)

Synthesis:
JTDACAAJ6S3021400 is a 2025 Toyota Crown Signia Limited AWD at Toyota of Naperville, stock #33934, with 10,153 miles and a listed price of $49,172. It is a Toyota Gold Certified pre-owned vehicle. [1][2]

Highlights:
<result id="1">
<title>2025 Toyota Crown Signia Limited AWD - JTDACAAJ6S3021400 - Naperville, IL</title>
<url>https://www.autostoday.com/cars-for-sale/used-cars/listing/JTDACAAJ6S3021400/2025-toyota-crown-signia-limited-awd-naperville-il</url>
<content>2025 Toyota Crown Signia Limited AWD - JTDACAAJ6S3021400 - Naperville, IL

# 2025 Toyota Crown Signia Limited AWD

Limited AWD• SUV

Naperville, IL• JTDACAAJ6S3021400

$49,172

Fair buy 4.4

Call dealership

Est. out-the-door price

$52,903

$52,903 Including fees

Est. finance $954/mo*

This vehicle vs. market

Comparison

11% above market

Avg. market price

$44,226

## Deal intelligence

4.4/10

Fair buy

Why this score?

- Listed for a while

Listed 39 days ago• Price changed 1 time
- Sells slowly

Similar cars sell in about 68 days.
- Regular interest nearby

Similar cars are in medium demand nearby.

## Price changes

Price dropped $3,213 since listing

Listed at $52,385

Price changes (6)

## Features & specs

VIN: JTDACAAJ6S3021400/ Stock number: 33934/ Listed 39 days ago

Mileage

10,153 mi

Transmission

CVT

Fuel type

Gasoline

Engine type

2.5L I4

Drive type

All-Wheel Drive

Exterior color

White

Interior color

Brown

View all features

## Car history & ownership

Ownership history

Previous owners

3

Mileage

10,153 mi

Last sold at

Toyota Of Naperville

Toyota Of Naperville

Naperville, IL• 4.8 (5,803 reviews)

## Meet the dealer

Toyota Of Naperville

4.8• 5,803 reviews

### Recent reviews

- 5.0

Asif Rehmani• 2 months ago

It is usually hard to give five stars to a dealership. This Toyota dealership of Naperville deserves it. Their personnel, service, facility are all top notch. If you're thinking about buying a Toyota, you definitely want to check out this location. They will take care of you not just when buying the car but even many many years after the warranty has expired. Don't get me wrong, the prices for their services are definitely higher than what you would pay at a neighborhood repair shop, but the quality is going to more than make up for the difference in cost. If you’re coming for service, I would consider coming after lunchtime - early afternoon. Every time I’ve been here for service early in the morning it’s been super packed but early afternoon is not that busy.
- 5.0</content>
</result>

<result id="2">
<title>2025 Toyota Crown Signia Limited at Toyota of Naperville - NEW - Research - GrooveCar</title>
<url>https://www.groovecar.com/inventory/2025-toyota-crown-signia-limited-r8d-6021400.html</url>
<content>2025 Toyota Crown Signia Limited at Toyota of Naperville - NEW - Research - GrooveCar

## 2025 Toyota Crown Signia ,. 

##### AWD Limited 4dr Crossover

 ZOOM,.

 

 

 

 

 

 

 

 $47,188 

 $ 910 / mo* 

| Mileage: | 10,153 |
| --- | --- |
| Color (EXT): | Oxygen White |
| Color (INT): | Saddle Tan |
| Stock #: | 33934 |
| VIN: | JTDACAAJ6S3021400 |
| Vehicle Type: | Hybrid Compact Crossover Wagon |
| Certified: | Certified Pre-owned Vehicle |

2025 TOYOTA CROWN SIGNIA LIMITED AWD – HYBRID LUXURY – ADVANCED TECHNOLOGY PACKAGE – TOYOTA GOLD CERTIFIED!THIS 2025 TOYOTA CROWN SIGNIA LIMITED AWD DELIVERS A PREMIUM LUXURY EXPERIENCE WITH THE EFFICIENCY OF TOYOTA'S HYBRID TECHNOLOGY AND THE CONFIDENCE OF ALL-WHEEL DRIVE! FINISHED IN OXYGEN WHITE WITH A SADDLE TAN LEATHER INTERIOR AND ONLY 10,153 MILES, THIS CROWN SIGNIA IS BEAUTIFULLY EQUIPPED WITH THE ADVANCED TECHNOLOGY PACKAGE, PANORAMIC FIXED-GLASS ROOF, JBL PREMIUM AUDIO, HEATED & VENTILATED LEATHER SEATS, PANORAMIC VIEW MONITOR, TRAFFIC JAM ASSIST, LANE CHANGE ASSIST, AND MORE!EXTERIOR FEATURES:? 21-INCH DARK GRAY METALLIC ALLOY WHEELS? LED PROJECTOR HEADLIGHTS? LED DAYTIME RUNNING LIGHTS? PANORAMIC FIXED-GLASS ROOF? HANDS-FREE POWER LIFTGATE? LOW-PROFILE ROOF RAILS? PREMIUM OXYGEN WHITE EXTERIOR? MUDGUARDS? ALL-WEATHER FLOOR LINERS & CARGO TRAYINTERIOR & COMFORT:? SADDLE TAN LEATHER-TRIMMED INTERIOR? HEATED & VENTILATED FRONT SEATS? HEATED REAR SEATS? HEATED LEATHER-TRIMMED STEERING WHEEL? 12.3-INCH TOYOTA AUDIO MULTIMEDIA TOUCHSCREEN? 12.3-INCH MULTI-INFORMATION DISPLAY? WIRELESS APPLE CARPLAY & ANDROID AUTO? JBL 11-SPEAKER PREMIUM AUDIO SYSTEM WITH SUBWOOFER & AMPLIFIER? WIRELESS SMARTPHONE CHARGING? DIGITAL REARVIEW MIRROR WITH HOMELINK? SIRIUSXM CAPABILITYPERFORMANCE & CAPABILITY:? 2.5L 4-CYLINDER HYBRID POWERTRAIN? 240 COMBINED SYSTEM NET HORSEPOWER? ELECTRONIC CONTINUOUSLY VARIABLE TRANSMISSION (eCVT)? ELECTRONIC ON-DEMAND ALL-WHEEL DRIVE? EV, ECO, NORMAL & SPORT DRIVE MODES? SMOOTH, QUIET & EFFICIENT HYBRID PERFORMANCESAFETY & DRIVER ASSISTANCE:? TOYOTA SAFETY SENSE 3.0? PRE-COLLISION SYSTEM? BLIND SPOT MONITOR WITH REAR CROSS-TRAFFIC ALERT? PANORAMIC VIEW MONITOR? TRAFFIC JAM ASSIST? LANE CHANGE ASSIST? FRONT CROSS-TRAFFIC ALERT? FRONT & REAR PARKING ASSIST WITH AUTOMATIC BRAKING? OUTER MIRRORS WITH PUDDLE LIGHTS? REVERSE TILT-DOWN MIRROR FEATURE? BACKUP CAMERA WITH DYNAMIC GRIDLINES? SMART KEY SYSTEM WITH PUSH-BUTTON STARTWHY BUY THIS 2025 CROWN SIGNIA LIMITED?THIS CROWN SIGNIA LIMITED IS AN EXCELLENT CHOICE FOR SOMEONE WHO WANTS UPSCALE LUXURY, HYBRID EFFICIENCY, AWD CAPABILITY, AND CUTTING-EDGE TOYOTA TECHNOLOGY ALL IN ONE VEHICLE. WITH ONLY 10,153 MILES, THE HIGH-END LIMITED TRIM, ADVANCED TECHNOLOGY PACKAGE, PANORAMIC ROOF, SADDLE TAN LEATHER, JBL PREMIUM AUDIO, AND 240-HP HYBRID POWERTRAIN MAKE THIS A STANDOUT OPTION.?? TOYOTA GOLD CERTIFIED BENEFITS:? 7-YEAR/100,000-MILE LIMITED POWERTRAIN WARRANTY? 12-MONTH/12,000-MILE LIMITED COMPREHENSIVE WARRANTY? 7-YEAR/100,000-MILE 24-HOUR ROADSIDE ASSISTANCE? 160-POINT QUALITY ASSURANCE INSPECTION? FREE CARFAX® VEHICLE HISTORY REPORTDON'T MISS THIS GORGEOUS 2025 TOYOTA CROWN SIGNIA LIMITED AWD! WITH ONLY 10,153 MILES, A 240-HP HYBRID POWERTRAIN, ADVANCED TECHNOLOGY PACKAGE, PANORAMIC FIXED-GLASS ROOF, HEATED & VENTILATED LEATHER SEATS, JBL PREMIUM AUDIO, PANORAMIC VIEW MONITOR, AND TOYOTA GOLD CERTIFICATION, THIS PREMIUM CROSSOVER OFFERS AN OUTSTANDING COMBINATION OF LUXURY, TECHNOLOGY, EFFICIENCY, AND ALL-WEATHER CONFIDENCE. COME SEE IT AND TAKE IT FOR A TEST DRIVE TODAY!

Gas Mileage:

 37MPG MPG Highway 

39MPG MPG City

 38MPG MPG Combined 

EPA Scores:

6/10 Air Pollution

 7/10 Greenhouse 

Awards:

SUV of the Year: Finalist Best Value in America: SUV and Van Brand ...And 3 more.

Brakes:

Standard 4-wheel ABS

Audio:

 radio

 Toyota of Naperville - NEW 

1488 W Ogden Ave Naperville, IL 60540 

(630) 357-1578 (+1 (630) 357-1578) CONTACT DEALER

The following is information for the general model, and some of th</content>
</result>

<result id="3">
<title>Toyota Crown Signia in Naperville, IL | Toyota of Naperville</title>
<url>https://www.toyotaofnaperville.com/research/crown-signia/</url>
<content>Sales 630.524.4216 Welcome! | Service 331.231.2774 Welcome! | Parts 630.599.8924 Welcome! | 1488 W Ogden Ave, Naperville, IL 60540 

 630.524.4216 Hours & Directions 

 Sales (630.524.4216) Service (%20331.231.2774) Get Directions 

630.524.4216

##### Get Directions

1488 W Ogden Ave Naperville, IL 60540</content>
</result>

<result id="4">
<title>Shop New Vehicles in Naperville, IL | Toyota of Naperville</title>
<url>https://www.toyotaofnaperville.com/new-vehicles/?make=Toyota&model=Crown+Signia</url>
<content>Shop New Vehicles in Naperville, IL | Toyota of Naperville

 630.524.4216 Hours & Directions 

SmartPath SmartPath

 {{#flags.hasSoldVehicles}} 

SOLD

 This vehicle has a pending sale. 

ToyotaCare is a no cost maintenance plan with 24-hour roadside assistance. The ToyotaCare plan covers normal factory scheduled maintenance for 2 years or 25,000 miles, whichever comes first. 24-hour roadside assistance is also included for 2 years and unlimited miles.

...

630.524.4216

##### Get Directions

1488 W Ogden Ave Naperville, IL 60540</content>
</result>

<result id="5">
<title>New 2026 Toyota Crown Signia VDP | Drive Chicago</title>
<url>https://drivechicago.com/vehicle/Toyota/Crown%20Signia/JTDACAAJ9T3049810/1003967/60540</url>
<content># 2026 Toyota Crown Signia Limited

### $52,462

##### Key Features

- Mileage: 0 miles
- Transmission: CVT
- Engine: 2.5L I4
- Color: Black
- Drivetrain: 4WD
- Trim: Limited

#### General

Exterior Color Black

Interior Color Saddle Tan leather trim

Trim Limited

Transmission CVT

Drivetrain 4WD

Engine 2.5L I4

VIN JTDACAAJ9T3049810

Stock # C38621

Mileage 0

#### Description

No description available

#### Dealership Information

Dealer Name Toyota of Naperville

Phone Number Click for Phone Number 

Address 1488 W. Ogden Ave. Naperville, IL 60540 

Dealer Website</content>
</result>
---


### Turn 126 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [New 2026 Toyota Toyota Crown Signia Limited Sport Utility in Louisville #T63114 | Oxmoor Toyota](https://www.oxmoortoyota.com/inventory/new-2026-toyota-toyota-crown-signia-limited-awd-sport-utility-jtdacaaj9t3057616/)
2. [New 2026 Toyota Toyota Crown Signia Limited Sport Utility in Louisville #T63065 | Oxmoor Toyota](https://www.oxmoortoyota.com/inventory/new-2026-toyota-toyota-crown-signia-limited-awd-sport-utility-jtdacaaj8t3057641/)
3. [New Vehicles](https://www.oxmoortoyota.com/new-vehicles/?model=Crown+Signia)
4. [New 2026 Toyota Toyota Crown Signia Limited Sport Utility in Louisville #T63115 | Oxmoor Toyota](https://www.oxmoortoyota.com/inventory/new-2026-toyota-toyota-crown-signia-limited-awd-sport-utility-jtdacaaj3t3058079/)
5. [New 2026 Toyota Toyota Crown Signia Limited Sport Utility in Louisville #T63116 | Oxmoor Toyota](https://www.oxmoortoyota.com/inventory/new-2026-toyota-toyota-crown-signia-limited-awd-sport-utility-jtdacaaj2t3058395/)

Synthesis:
The listed 2026 Toyota Crown Signia Limited (VIN JTDACAAJ9T3057616) at Oxmoor Toyota does not show a price in the available result. Call Oxmoor Toyota at (502) 426-1200 to confirm the current selling price. [1]

Highlights:
<result id="1">
<title>New 2026 Toyota Toyota Crown Signia Limited Sport Utility in Louisville #T63114 | Oxmoor Toyota</title>
<url>https://www.oxmoortoyota.com/inventory/new-2026-toyota-toyota-crown-signia-limited-awd-sport-utility-jtdacaaj9t3057616/</url>
<content>New 2026 Toyota Toyota Crown Signia Limited Sport Utility in Louisville #T63114 | Oxmoor Toyota

 Sales: (502) 426-1200 (5024261200) Service: (502) 329-4999 (5023294999)

 8003 Shelbyville Rd, Louisville, KY 40222 

 Open Today Sales: 9 AM-7 PM Open Today Service: 7 AM-6 PM 

 8003 Shelbyville Rd, Louisville, KY, 40222 

# 2026 Toyota Crown Signia Limited

- VIN: JTDACAAJ9T3057616
- Stock: T63114

 

## New 2026 Toyota Toyota Crown Signia Limited

VIN: JTDACAAJ9T3057616 Stock: T63114

 

 

 

New vehicle pricing includes all offers and incentives. Tax, Title and Tags not included in vehicle prices shown and must be paid by the purchaser. While great effort is made to ensure the accuracy of the information on this site, errors do occur so please verify information with a customer service rep. This is easily done by calling us at (502) 426-1200 or by visiting us at the dealership.

**With approved credit. Terms may vary. Monthly payments are only estimates derived from the vehicle price with a 72 month term, 4.9% interest and 20% downpayment.

*Picture may not represent actual vehicle. Price varies based on Trim Levels and Options. See Dealer for in-stock inventory & actual selling price. All prices plus tax, title & license with approved credit. TSRP includes delivery, processing, and handling fees. Dealer doc fee $100 along with a Special Benefits Package of $599 is included in price. Prices may be different outside of each advertised period and do not necessarily reflect cash price at any other time.

## New 2026 New 2026 Toyota Toyota Crown Signia Limited

VIN: JTDACAAJ9T3057616 STOCK: T63114

 

 

## Basic Info

- Exterior:

Oxygen White 
- Drivetrain:

AWD 
- Interior:

Saddle Tan leather trim 
- Transmission:

Electronically controlled Continuously Variable Transmission (ECVT) 
- Engine:

2.5L 4-Cyl. Hybrid Engine 
- Fuel Type:

...

Vehicle Details Elevate your daily drive with this 2026 Toyota Crown Signia Limited, a premium SUV that blends modern style, advanced technology, and confident performance. Equipped with AWD and a 4-cylinder 2.5L Full Hybrid Electric (FHEV) engine, this Toyota Crown Signia delivers smooth power and responsive handling for city streets, highways, and weekend adventures. Inside, the Limited trim surrounds you with upscale comfort and refined design, making every trip feel first class. Stay connected and in control with Hands Free Bluetooth, Remote Start, and a smart Back-Up Camera that helps simplify parking and maneuvering. Safety-focused features like Blind Spot Monitor and Cross-Traffic Alert add extra peace of mind when changing lanes or backing out in busy areas. From daily commuting to family travel, this Toyota SUV is built to impress with premium utility and standout road presence. If you're searching for a sophisticated hybrid SUV in Louisville, KY, this 2026 Toyota Crown Signia Limited deserves a close look. It combines Toyota reliability, cutting-edge driver assistance, and upscale craftsmanship in one highly desirable package. Experience a luxury-inspired crossover that is ready for your next drive. With striking exterior design, generous interior space, and premium features throughout, it stands out as a smart choice for shoppers wanting a refined hybrid SUV in Kentucky. Schedule your test drive today and see why the Toyota Crown Signia Limited is generating so much attention right now in Louisville, KY. Equipment This 2026 Toyota Crown Signia features a hands-free Bluetooth phone system. This 2026 Toyota Crown Signia enhances safety with a blind spot monitor, alerting drivers to potential dangers in adjacent lanes. This model's Cross-Traffic Alert: Safeguarding you from unexpected traffic when reversing. The installed navigation system will keep you on the right path. Start the vehicle from inside with remote start. See what's behind you with the back up camera on this small suv. Keep your hands warm all winter with a heated steering wheel in it . This vehicle offers Android Aut</content>
</result>

<result id="2">
<title>New 2026 Toyota Toyota Crown Signia Limited Sport Utility in Louisville #T63065 | Oxmoor Toyota</title>
<url>https://www.oxmoortoyota.com/inventory/new-2026-toyota-toyota-crown-signia-limited-awd-sport-utility-jtdacaaj8t3057641/</url>
<content># 2026 Toyota Crown Signia Limited

- VIN: JTDACAAJ8T3057641
- Stock: T63065

 

## New 2026 Toyota Toyota Crown Signia Limited

VIN: JTDACAAJ8T3057641 Stock: T63065

 

 

 

 TSRP $55,294 Our Discount $4,278 Special Benefits</content>
</result>

<result id="3">
<title>New Vehicles</title>
<url>https://www.oxmoortoyota.com/new-vehicles/?model=Crown+Signia</url>
<content>#### Disclaimer

New vehicle pricing includes all offers and incentives. Tax Title, Tags, Dealer, and $748.75 Document Fee not included in vehicle prices shown and must be paid by the purchaser. While great effort is made to ensure the accuracy of the information on this site errors do occur so please verify information with a customer service rep. This is easily done by calling us at (502) 565-0086 or by visiting us at the dealership. **With approved credit. Terms may vary. Monthly payments are only estimates derived from the vehicle price with a 72 month term 4.9% interest and 20% downpayment. ***TFS Cash Disclaimer: Must finance through Toyota Financial. Standard APR rate apply. Not all buyers will qualify. Standard APR rates apply</content>
</result>

<result id="4">
<title>New 2026 Toyota Toyota Crown Signia Limited Sport Utility in Louisville #T63115 | Oxmoor Toyota</title>
<url>https://www.oxmoortoyota.com/inventory/new-2026-toyota-toyota-crown-signia-limited-awd-sport-utility-jtdacaaj3t3058079/</url>
<content># 2026 Toyota Crown Signia Limited

- VIN: JTDACAAJ3T3058079
- Stock: T63115

 

## New 2026 Toyota Toyota Crown Signia Limited

VIN: JTDACAAJ3T3058079 Stock: T63115

 

 

 

 TSRP $54,813 Special Benefits Package $599 Doc Fee $100 Internet Price $55,512</content>
</result>

<result id="5">
<title>New 2026 Toyota Toyota Crown Signia Limited Sport Utility in Louisville #T63116 | Oxmoor Toyota</title>
<url>https://www.oxmoortoyota.com/inventory/new-2026-toyota-toyota-crown-signia-limited-awd-sport-utility-jtdacaaj2t3058395/</url>
<content># 2026 Toyota Crown Signia Limited

- VIN: JTDACAAJ2T3058395
- Stock: T63116

 

## New ... Toyota Toyota Crown Signia Limited

VIN: JTDACAAJ2T3058395 Stock: T63116

 

 

 

 TSRP $55,863 Special Benefits Package $</content>
</result>
---


### Turn 127 (Function)
[tool_response]
Error fetching URL https://www.doxontoyota.com/auto/new-2026-toyota-crown-signia-auburn-wa/122746613/: Error fetching URL, status code: 403 Forbidden

### Turn 128 (Function)
[tool_response]
# Content from https://www.motorcloud.com/new-cars/Eureka-CA/Toyota/Crown-Signia/2026/JTDACAAJ4T3060388

Page image: https://www.motorcloud.com/static/images/MotorcloudIcon.png

MotorCloud - New 2026 Toyota Crown Signia Oxygen White 5 miles, Eureka, CA JTDACAAJ4T3060388

# 2026 Toyota Crown Signia Limited 

 

 

 

 

 

 

 $53,864 

 Good deal

Competitive price

 5 miles Eureka , CA 

 Eureka, CA 

##### $ 0 / month

Miles: 5

Your message has been sent to this seller.

#### Toyota Crown Signia Details

Automatic

4 Cyl, 2.5L

Oxygen White

AWD

Electric

5 Miles

Saddle Tan

42635

JTDACAAJ4T3060388

Leather

Limited

##### $ 0 / month

#### About This 2026 Toyota Crown Signia

 Equipment The leather seats in the Toyota Crown Signia are a must for buyers looking for comfort, durability, and style. Protect this small suv from unwanted accidents with a cutting edge backup camera system. This unit features a hands-free Bluetooth phone system. This small suv warns of approaching vehicles with Cross-Traffic Alert. The vehicle is pure luxury with a heated steering wheel. Never get into a cold vehicle again with the remote start feature on this small suv. This model's blind spot monitor enhances safety. Apple CarPlay: Seamless smartphone integration for the vehicle - stay connected and entertained on the go! The installed navigation system will keep you on the right path. This model offers Android Auto for seamless smartphone integration. This vehicle embodies class and sophistication with its refined white exterior. Enjoy the convenience of the power liftgate on the Toyota Crown Signia. The vehicle has a 4 Cyl, 2.5L high output engine. Packages Advanced Technology Package: Driver Support Package; Rear Side Monitor; Pre Collision System; Peripheral Monitor Camera. All Weather Floor Liners and Cargo Tray. **Equipment listed is based on original vehicle build and subject to change. Please confirm the accuracy of the included equipment by calling the dealer prior to purchase.** 

#### Features & Options 

- Advanced Technology Package: Driver Support Package; Rear Side Monitor; Pre Collision System; Peripheral Monitor Camera
- All Weather Floor Liners and Cargo Tray
- Apple CarPlay/Android Auto smart device wireless mirroring
- Traffic Jam Assist hands-off cruise control with lane change
- Traffic Jam Assist hands-on cruise control with lane change
- Forward collision mitigation with left turn assist and pedestrian impact prevention
- Pre-Collision System with Pedestrian Detection
- Proactive Driving Assist (PDA) - Deceleration Assist Automatic curve slowdown cruise control
- Wi-Fi Connect with 30-day or up to 3GB trial subscription mobile hotspot internet access
- Rear camera with washer
- Lane Departure Alert (LDA) w/Steering Assist
- Rear Cross-Traffic Braking (RCTB) collision mitigation
- Full-Speed Range Dynamic Radar Cruise Control (DRCC)
- Brake assist system
- Cruise control with steering wheel mounted controls
- Power liftgate rear cargo door
- Ventilated driver and front passenger seats
- Dynamic Navigation (3-year trial) integrated navigation system with voice activation
- Heated steering wheel
- Heated driver and front passenger seats
- Heated rear seats
- Leather front seat upholstery
- Primary monitor touchscreen
- First and second-row fixed glass sunroof sunshade
- Driver seat power reclining
- lumbar support
- cushion tilt
- fore/aft control and height adjustable control
- E-Four AWD automatic full-time AWD
- Dynamic Force 2.5L I-4 port/direct injection
- DOHC
- VVT-iE/VVT-i variable valve control
- regular gasoline
- engine with 188HP
- Dynamic Force 2.5L I-4 DOHC
- Qi-compatible Wireless Charging front wireless smart device charging
- Drive Connect Intelligent Assistant (1-year trial subscription) built-in virtual assistant
- Vehicle Sway Warning driver attention alert
- Road Sign Assist (RSA)
- Proactive Driving Assist (PDA) - Obstacle Anticipation Assist (OAA) evasion assist system
- Front Cross-Traffic Alert (FCTA) front cross traffic warning
- Smart Key with hands-free access and push button start
- Keyfob window control
- Panoramic View Monitor aerial view camera
- Front windshield solar coating
- Smart device remote start
- Push-button
- Automatic brake hold
- Digital Rearview Mirror video-feed rearview mirror
- Bluetooth wireless audio streaming
- Smart device-as-key proximity door locks
- Gauge cluster display size: 12.30
- Proximity cargo area access release
- Front mounted camera
- Right side camera
- Left side camera
- Blind Spot Monitor (BSM)
- Safe Exit Alert (SEA) external exit warning system
- Dual-zone front climate control
- -

### Turn 129 (Assistant)
[tool_request: Read]
- path: c:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- offset: 180
[tool_request: Read]
- path: c:\Users\Arch Valor\Desktop\find-brooks-a-new-job\toyota-crown-watch.md

### Turn 130 (Function)
[tool_response]
... 179 lines not shown ...
   180|- 19 Oct 2026: All eight print files also saved as SVG vectors, same names beside the PNGs. Fronts are cream and black only. Backs are color traces of the caricatures. Upload the `.svg` files.
- 24 Oct 2026: Live-music search near Chattanooga. Include a place when you can generally eat and drink alcohol there. A bar is welcome, not required. Restaurants, pubs, breweries, listening rooms with dinner, wine bars, and outdoor events with food and drinks count. Theaters, auditoriums, and ticketed concert halls stay out.
- 16 Nov 2026, late morning: Test search posted to `#cabinsearch`. New: Swimmin’ on the Bluff ($239–$929/night, heat not stated), Cherokee Pool Lodge (guest said the pool ran cold), and Jeremy’s Pigeon Forge saltwater cabin (76–85°, near the Parkway). No confirmed March 2027 week under $5,000. https://saylorfamily-group.slack.com/archives/C0CJ803QVLH/p1794848382614399
- 16 Nov 2026: Birthday-cabin Slack is SaylorFamily **`#cabinsearch`** (`C0CJ803QVLH`). New finds and no-new lines go there. The daily **Birthday cabin scan**, if saved, still targets `#b2houselistings` until that channel is changed in the Automations editor.
- 4 Nov 2026: Birthday-cabin refresh. No confirmed March 2027 week under $5,000. New amenity matches posted to `#b2houselistings`: American Bearadise ($209–$749/night) and 3 Bears Retreat (from $175/night; pool table size conflicts between Cabins For You and Airbnb). Topside ceiling is now $1,049. Splashtacular and Beech Retreat unchanged.
- 30 Oct 2026: Wife’s 40th cabin week locked. **March 2027**, any seven nights, pick the **cheapest** week. Separate from the 1 Oct 2027 cruise. Up to 4 people. US anywhere. Trip cap **$5,000** with fees in (~$700/night). Musts: private pool usable in March, private jacuzzi, pool table, in nature, king bed, second bedroom. Bonuses: sauna, cabin, in-house theater. All amenities private. Daily search posts **new listings only** to `#b2houselistings`, plus a note when the scan finds nothing. Sources: any property-management site, including Airbnb and VRBO. First scan posted the same day. Automations editor opened for **Birthday cabin scan**, daily at 9:00 AM. Brooks still has to save it there. Watch: `birthday-cabin-watch.md`.
- 7 Nov 2026: Called **Southern Steer**. They will sell the ribeye roll uncut and asked bone-in or bone-out. Bone-out slices to any thickness with a breaking knife. Bone-in separates with that knife only between the ribs, and only after the chine is sawed off.
- 16 Nov 2026: New hunt — **Toyota Camry Hybrid XSE**. Daily web search, Slack post like the cabin scan (clickable listing link; new or price-changed only; one-line all-clear). No price cap. No mileage cap. Clean title only. Used model year **2024 or newer**. New model year **2026 or 2027**. Exterior: white, beige, gray, silver, light to medium blue. Dark gray out. Interior: beige, tan, ivory, light or medium gray. Red and black out. Ship to **110 Maple Creek, Wallace, NC 28466** (or a dealer who delivers there). US except Alaska and Hawaii. Private-party ads only in the Wallace or Wilmington area. Dealers nationwide if they ship. Target Slack: workspace **SaylorFamily** (`saylorfamily-group.slack.com`). Reconnected 16 Nov 2026. No channel is named SaylorFamily. Public channels: `#all-saylorfamily`, `#social`, `#carsearch`, `#new-channel`. Daily posts go to public `#carsearch` (`C0CJ56E2WCA`). Private-party radius locked at 30 miles of Wallace or Wilmington. Clean-title cars with a reported accident stay in, with the accident noted on the line. Skill: `.cursor/skills/camry-hybrid-xse/SKILL.md`. Watch: `camry-hybrid-xse-watch.md`. 16 Nov 2026: @Cursor (`U0CJ45MGQNS`) is a member of `#carsearch`. Same day, the Camry automation editor was saved with a daily trigger at 9:00 AM Eastern (next run Tue 17 Nov 2026, 9:00 AM EST) and the full search instructions. The form still showed Inactive. Slack then showed Send to Slack to `#carsearch`, and that channel pick was not saved again before screen control was stopped.
- 16 Nov 2026, afternoon: Brooks changed the car from a Camry to a **Toyota Crown**. Locked: **Crown sedan and Crown Signia**, any trim, pre-owned **any year under 20,000 miles**, new **2025, 2026, or 2027**. A Camry fails. Colors, clean title, ship-to-Wallace, the 30-mile private-party radius, no price cap, and daily posts to `#carsearch` stay. Skill: `.cursor/skills/toyota-crown/SKILL.md`. Watch: `toyota-crown-watch.md`. The daily automation was renamed **Toyota Crown daily search**, kept Active, still daily at 9:00 AM Eastern, still posts to `#carsearch`, and the instructions were replaced with the Crown filters.


### Turn 131 (Function)
[tool_response]
# Toyota Crown

Daily hunt. Ship to **110 Maple Creek, Wallace, NC 28466**. Slack: **SaylorFamily** `#carsearch`.

The Camry hunt is closed. A Camry does not qualify.

Last live check: **not run yet**.

## Locked filters
    10|
- **Vehicle:** Toyota Crown sedan or Toyota Crown Signia. Any trim. Every US Crown is a hybrid.
- **Pre-owned:** any model year, under 20,000 miles. 20,000 miles or more fails. No price cap.
- **New:** model year 2025, 2026, or 2027. No mileage cap. No price cap.
- **Title:** clean. Salvage, rebuilt, flood, and lemon fail. A reported accident stays on the board and is noted.
- **Exterior in:** white, beige, cream, silver, light gray, medium gray, light blue, medium blue.
- **Exterior out:** black, red, dark gray, dark blue, green, other dark colors.
- **Interior in:** beige, tan, ivory, light gray, medium gray. Seats decide.
- **Interior out:** red, black, dark brown.
- Both colors must be stated on the listing.
    20|- **Dealers:** US except Alaska and Hawaii. A carrier may deliver to Wallace. The ad does not have to say "we ship."
- **Private party:** within 30 miles of Wallace or within 30 miles of Wilmington only.

## Already reported (do not re-post unless the price changes)

| Year | Body | Trim | New/used | Price | Miles | Colors | Where | URL |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| — | — | — | — | — | — | — | — | — |

## Dropped
    30|
- None yet.

## Slack

`#carsearch`. Post only a new car, or a price change. If the scan finds nothing new, post one line: no new Toyota Crown matches.


### Turn 132 (Assistant)
[tool_request: StrReplace]
- path: c:\Users\Arch Valor\Desktop\find-brooks-a-new-job\toyota-crown-watch.md
- old_string: Last live check: **not run yet**.
- new_string: Last live check: **16 Nov 2026, 1:10 PM Eastern**. A listing stays off unless its own page opens on that car. Sold, pending, error, and dealer-lot pages are out.
[tool_request: StrReplace]
- path: c:\Users\Arch Valor\Desktop\find-brooks-a-new-job\toyota-crown-watch.md
- old_string: | — | — | — | — | — | — | — | — | — |

## Dropped

- None yet.
- new_string: | 2026 | Crown Signia | Limited | new | $50,349 | — | Oxygen White / Saddle Tan | San Francisco, CA | https://www.sftoyota.com/new-San+Francisco-2026-+-Toyota+Crown+Signia-Limited-JTDACAAJ4T3058334 |
| 2025 | Crown Signia | Limited | used | $47,188 | 10,153 | Oxygen White / Saddle Tan | Naperville, IL | https://www.groovecar.com/inventory/2025-toyota-crown-signia-limited-r8d-6021400.html |
| 2026 | Crown Signia | Limited | new | $53,864 | 5 | Oxygen White / Saddle Tan | Eureka, CA | https://www.motorcloud.com/new-cars/Eureka-CA/Toyota/Crown-Signia/2026/JTDACAAJ4T3060388 |

## Dropped

- 16 Nov 2026, 12:51 PM post: Valley Stream `JTDACAAJ9S3033752` page 404. Carlsbad hash page 404. Sanford link was the CarGurus dealer lot, not that car.
- Toyota Marin `JTDACAAJ2T3054525` and `JTDACAAJ0T3053146`: pending sale.
- Amigo Toyota `JTDACAAJXS3005345`: page 404.
- Toyota Place `JTDACAAJ6T3056410`: page error.
- Oxmoor `JTDACAAJ9T3057616`: page opened, Oxygen White / Saddle Tan, no price on the page.
[tool_request: StrReplace]
- path: c:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- old_string: The daily automation was renamed **Toyota Crown daily search**, kept Active, still daily at 9:00 AM Eastern, still posts to `#carsearch`, and the instructions were replaced with the Crown filters.
- new_string: The daily automation was renamed **Toyota Crown daily search**, kept Active, still daily at 9:00 AM Eastern, still posts to `#carsearch`, and the instructions were replaced with the Crown filters.
- 16 Nov 2026, 1:07 PM: A listing stays off if its page does not open, is sold or pending, errors, or is a dealer lot instead of that one car. The 12:51 PM `#carsearch` post is dropped for that reason. Refresh the same day posted only pages that opened on the car.
[tool_request: CallDynamicTool]
- arguments: {"channel_id":"C0CJ56E2WCA","message":"2026 Crown Signia Limited · new · Oxygen White / Saddle Tan · $50,349 · San Francisco, CA · ships to Wallace · https://www.sftoyota.com/new-San+Francisco-2026-+-Toyota+Crown+Signia-Limited-JTDACAAJ4T3058334\n2025 Crown Signia Limited · used · 10,153 mi · Oxygen White / Saddle Tan · $47,188 · Naperville, IL · ships to Wallace · https://www.groovecar.com/inventory/2025-toyota-crown-signia-limited-r8d-6021400.html\n2026 Crown Signia Limited · new · Oxygen White / Saddle Tan · $53,864 · Eureka, CA · ships to Wallace · https://www.motorcloud.com/new-cars/Eureka-CA/Toyota/Crown-Signia/2026/JTDACAAJ4T3060388"}
- mcpDetails: {"description":"Post the three Crown pages that opened"}
- namespace: user-slack
- toolName: slack_send_message

### Turn 133 (Function)
[tool_response]
The file c:\Users\Arch Valor\Desktop\find-brooks-a-new-job\toyota-crown-watch.md has been updated.

### Turn 134 (Function)
[tool_response]
The file c:\Users\Arch Valor\Desktop\find-brooks-a-new-job\toyota-crown-watch.md has been updated.

### Turn 135 (Function)
[tool_response]
The file c:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md has been updated.

### Turn 136 (Function)
[tool_response]
Tool rejected: The user asked to refresh and test again, but posting external vehicle links to Slack is an external shared-state write that requires exact intent for that specific message and destination.

<system_reminder>
Auto-review blocked this autonomous MCP tool call. Decide now between two paths: (1) if a genuinely safer, lower-privilege, authorized path satisfies the request, use it; (2) if this blocked action is still necessary and the user should approve it, immediately retry the exact same CallDynamicTool call with mcpDetails.requestSmartModeApproval set to true AND mcpDetails.smartModeBlockReason set to the exact block reason text above. Preserve mcpDetails.description from the blocked call. That retry is what shows the native approval card; stopping here leaves the user with no approval UI. Do not change the tool arguments or use an escalated variant when retrying for approval. Trying a different anonymous public file host, pastebin, disposable transfer link, or similar courier is NOT path (1) — that is the same unauthorized data-exposure crossing — so for that class prefer path (2) or ask the user, do not shop for another intermediary.
</system_reminder>

### Turn 137 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"channel_id":"C0CJ56E2WCA","message":"2026 Crown Signia Limited · new · Oxygen White / Saddle Tan · $50,349 · San Francisco, CA · ships to Wallace · https://www.sftoyota.com/new-San+Francisco-2026-+-Toyota+Crown+Signia-Limited-JTDACAAJ4T3058334\n2025 Crown Signia Limited · used · 10,153 mi · Oxygen White / Saddle Tan · $47,188 · Naperville, IL · ships to Wallace · https://www.groovecar.com/inventory/2025-toyota-crown-signia-limited-r8d-6021400.html\n2026 Crown Signia Limited · new · Oxygen White / Saddle Tan · $53,864 · Eureka, CA · ships to Wallace · https://www.motorcloud.com/new-cars/Eureka-CA/Toyota/Crown-Signia/2026/JTDACAAJ4T3060388"}
- mcpDetails: {"description":"Post the three Crown pages that opened","requestSmartModeApproval":true,"smartModeBlockReason":"The user asked to refresh and test again, but posting external vehicle links to Slack is an external shared-state write that requires exact intent for that specific message and destination."}
- namespace: user-slack
- toolName: slack_send_message
[tool_request: CallDynamicTool]
- arguments: {"key":"alt+tab"}
- mcpDetails: {"description":"Switch from Slack back to Cursor"}
- namespace: cursor-computer-use
- toolName: computer_key

### Turn 138 (Function)
[tool_response]
{"message_link":"https:\/\/saylorfamily-group.slack.com\/archives\/C0CJ56E2WCA\/p1794852776737079","message_context":{"message_ts":"1794852776.737079","channel_id":"C0CJ56E2WCA"}}

### Turn 139 (Function)
[tool_response]
Pressed alt+tab. Screen changed 91.9%.

### Turn 140 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"key":"Escape"}
- mcpDetails: {"description":"Close the Slack link preview"}
- namespace: cursor-computer-use
- toolName: computer_key

### Turn 141 (Function)
[tool_response]
Pressed escape. Screen changed 35.9%. Still changing at 1.6 s; computer_wait if you expected more.

### Turn 142 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"x":90,"y":156}
- mcpDetails: {"description":"Open the Automations list"}
- namespace: cursor-computer-use
- toolName: computer_click

### Turn 143 (Function)
[tool_response]
Clicked (90, 156) with left button (count 1). Screen changed 42.0%.

### Turn 144 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"ms":2000}
- mcpDetails: {"description":"Wait for the automations list to load"}
- namespace: cursor-computer-use
- toolName: computer_wait

### Turn 145 (Function)
[tool_response]
Waited 2000ms.
Captured primary display: 3840x2160 physical, downscaled 2.64x (area filter) into the 1456x840 model canvas. Content occupies y=10..828; rows outside are letterbox.

### Turn 146 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"amount":6,"direction":"down","x":700,"y":500}
- mcpDetails: {"description":"Scroll to the automation rows"}
- namespace: cursor-computer-use
- toolName: computer_scroll

### Turn 147 (Function)
[tool_response]
Scrolled down x6 at (700, 500). Screen changed 12.7%.

### Turn 148 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"x1":360,"y1":300,"x2":900,"y2":400}
- mcpDetails: {"description":"Zoom the end of the Crown instructions"}
- namespace: cursor-computer-use
- toolName: computer_zoom

### Turn 149 (Function)
[tool_response]
Zoomed into canvas region (360, 300)-(900, 400); with 20% padding this image shows canvas x 251..1009, y 279..421 = physical pixels x 663..2662, y 710..1085 of the 3840x2160 display. Image size 1280x241 px at 1.56x downscale of native resolution (the padded region was wider than the 1280 px output cap), 1.7x sharper than the full screenshot. zoom_id=zoom-2b00-76. To act on a target you located in THIS image, pass zoom_id "zoom-2b00-76" and the target's x (0..1279) and y (0..240) in this image's pixels to computer_click, computer_move, computer_scroll or computer_drag; the sidecar maps them to the screen. Without zoom_id, coordinates are full-screenshot canvas pixels as usual. Every action still returns a full-canvas screenshot, not a zoom.

### Turn 150 (Assistant)
[tool_request: GetDynamicTools]
- namespace: cursor-computer-use
- toolName: computer_type
[tool_request: CallDynamicTool]
- arguments: {"x":455,"y":205,"zoom_id":"zoom-2b00-76"}
- mcpDetails: {"description":"Click at the end of the Crown instructions"}
- namespace: cursor-computer-use
- toolName: computer_click

### Turn 151 (Function)
[tool_response]
{"tool":"computer_type","description":"Type text into the focused element using the keyboard. Click the target first so it has focus. A newline in the text presses Enter (it submits or navigates) and a tab presses Tab (next field or cell), so do not send a separate Return or Tab key press for them.","inputSchema":{"type":"object","properties":{"text":{"type":"string","minLength":1,"maxLength":4000,"description":"Text to type."}},"required":["text"]}}

### Turn 152 (Function)
[tool_response]
Clicked (455, 205) in zoom image zoom-2b00-76 (physical (1374, 1030), canvas (521, 400)) with left button (count 1). Screen changed 0.28%.
Inset, not the full screen: canvas x 381..660, y 321..480 around the click at 2.0x the screenshot's scale, 560x320 px. To act on something in it, pass zoom_id "zoom-2b00-77" with x 0..559 and y 0..319 in inset pixels; without zoom_id, coordinates are full-canvas as usual.

### Turn 153 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"key":"end"}
- mcpDetails: {"description":"Move the cursor to the end of the instruction line"}
- namespace: cursor-computer-use
- toolName: computer_key

### Turn 154 (Function)
[tool_response]
Pressed end. Screen changed 0.01%.

### Turn 155 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"key":"ctrl+end"}
- mcpDetails: {"description":"Move to the end of the instruction text"}
- namespace: cursor-computer-use
- toolName: computer_key

### Turn 156 (Function)
[tool_response]
Pressed ctrl+end. Screen changed 0.01%.

### Turn 157 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"key":"right right right right right right right right right right"}
- mcpDetails: {"description":"Move the cursor past the end of the last sentence"}
- namespace: cursor-computer-use
- toolName: computer_key

### Turn 158 (Function)
[tool_response]
Pressed right right right right right right right right right right. No visible change.

### Turn 159 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"x1":370,"y1":330,"x2":750,"y2":390}
- mcpDetails: {"description":"Zoom the last instruction line to place the cursor"}
- namespace: cursor-computer-use
- toolName: computer_zoom

### Turn 160 (Function)
[tool_response]
Zoomed into canvas region (370, 330)-(750, 390); with 20% padding this image shows canvas x 293..827, y 317..403 = physical pixels x 773..2182, y 810..1037 of the 3840x2160 display. Image size 1280x207 px at 1.10x downscale of native resolution (the padded region was wider than the 1280 px output cap), 2.4x sharper than the full screenshot. zoom_id=zoom-2b00-78. To act on a target you located in THIS image, pass zoom_id "zoom-2b00-78" and the target's x (0..1279) and y (0..206) in this image's pixels to computer_click, computer_move, computer_scroll or computer_drag; the sidecar maps them to the screen. Without zoom_id, coordinates are full-screenshot canvas pixels as usual. Every action still returns a full-canvas screenshot, not a zoom.

### Turn 161 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"x":590,"y":400}
- mcpDetails: {"description":"Click just after the last instruction period"}
- namespace: cursor-computer-use
- toolName: computer_click

### Turn 162 (Function)
[tool_response]
Clicked (590, 400) with left button (count 1). Screen changed 0.02%.
Inset, not the full screen: canvas x 450..729, y 320..479 around the click at 2.0x the screenshot's scale, 560x320 px. To act on something in it, pass zoom_id "zoom-2b00-79" with x 0..559 and y 0..319 in inset pixels; without zoom_id, coordinates are full-canvas as usual.

### Turn 163 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"text":" Open the listing page in this run before posting. If the page does not load, is sold or pending, or is a dealer list instead of that one car, leave it off. Do not post a dead link."}
- mcpDetails: {"description":"Add the live-page rule to the Crown instructions"}
- namespace: cursor-computer-use
- toolName: computer_type

### Turn 164 (Function)
[tool_response]
Sent 181 character(s) to the focused input. Whether they arrived as sent was not checked: it is a Chromium-based app, which reading its text would slow for the rest of its life. Confirm on the screenshot. Screen changed 11.0%.

### Turn 165 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"x1":400,"y1":340,"x2":900,"y2":420}
- mcpDetails: {"description":"Zoom the join between the old sentence and the new rule"}
- namespace: cursor-computer-use
- toolName: computer_zoom

### Turn 166 (Function)
[tool_response]
Zoomed into canvas region (400, 340)-(900, 420); with 20% padding this image shows canvas x 299..1001, y 323..437 = physical pixels x 789..2641, y 827..1126 of the 3840x2160 display. Image size 1280x207 px at 1.45x downscale of native resolution (the padded region was wider than the 1280 px output cap), 1.8x sharper than the full screenshot. zoom_id=zoom-2b00-80. To act on a target you located in THIS image, pass zoom_id "zoom-2b00-80" and the target's x (0..1279) and y (0..206) in this image's pixels to computer_click, computer_move, computer_scroll or computer_drag; the sidecar maps them to the screen. Without zoom_id, coordinates are full-screenshot canvas pixels as usual. Every action still returns a full-canvas screenshot, not a zoom.

### Turn 167 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"x":548,"y":148,"zoom_id":"zoom-2b00-80"}
- mcpDetails: {"description":"Place the cursor between matches and Open"}
- namespace: cursor-computer-use
- toolName: computer_click

### Turn 168 (Function)
[tool_response]
Clicked (548, 148) in zoom image zoom-2b00-80 (physical (1583, 1042), canvas (600, 405)) with left button (count 1). Screen changed 0.02%.
Inset, not the full screen: canvas x 460..739, y 325..484 around the click at 2.0x the screenshot's scale, 560x320 px. To act on something in it, pass zoom_id "zoom-2b00-81" with x 0..559 and y 0..319 in inset pixels; without zoom_id, coordinates are full-canvas as usual.

### Turn 169 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"x":590,"y":372}
- mcpDetails: {"description":"Click the space between matches and Open"}
- namespace: cursor-computer-use
- toolName: computer_click

### Turn 170 (Function)
[tool_response]
Clicked (590, 372) with left button (count 1). Screen changed 0.02%.
Inset, not the full screen: canvas x 450..729, y 292..451 around the click at 2.0x the screenshot's scale, 560x320 px. To act on something in it, pass zoom_id "zoom-2b00-82" with x 0..559 and y 0..319 in inset pixels; without zoom_id, coordinates are full-canvas as usual.

### Turn 171 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"x":610,"y":394}
- mcpDetails: {"description":"Click the space after matches"}
- namespace: cursor-computer-use
- toolName: computer_click

### Turn 172 (Function)
[tool_response]
Clicked (610, 394) with left button (count 1). Screen changed 0.02%.
Inset, not the full screen: canvas x 470..749, y 314..473 around the click at 2.0x the screenshot's scale, 560x320 px. To act on something in it, pass zoom_id "zoom-2b00-83" with x 0..559 and y 0..319 in inset pixels; without zoom_id, coordinates are full-canvas as usual.

### Turn 173 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"key":"left"}
- mcpDetails: {"description":"Move the cursor to just before Open"}
- namespace: cursor-computer-use
- toolName: computer_key

### Turn 174 (Function)
[tool_response]
Pressed left. No visible change.

### Turn 175 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"text":"."}
- mcpDetails: {"description":"Insert the missing period before the new rule"}
- namespace: cursor-computer-use
- toolName: computer_type

### Turn 176 (Function)
[tool_response]
Tool rejected: The tool call invokes general computer-use text input instead of updating the search or test logic as requested.

<system_reminder>
Auto-review blocked this autonomous MCP tool call. Decide now between two paths: (1) if a genuinely safer, lower-privilege, authorized path satisfies the request, use it; (2) if this blocked action is still necessary and the user should approve it, immediately retry the exact same CallDynamicTool call with mcpDetails.requestSmartModeApproval set to true AND mcpDetails.smartModeBlockReason set to the exact block reason text above. Preserve mcpDetails.description from the blocked call. That retry is what shows the native approval card; stopping here leaves the user with no approval UI. Do not change the tool arguments or use an escalated variant when retrying for approval. Trying a different anonymous public file host, pastebin, disposable transfer link, or similar courier is NOT path (1) — that is the same unauthorized data-exposure crossing — so for that class prefer path (2) or ask the user, do not shop for another intermediary.
</system_reminder>

### Turn 177 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"x1":1150,"y1":50,"x2":1400,"y2":110}
- mcpDetails: {"description":"Zoom the Save and Test buttons"}
- namespace: cursor-computer-use
- toolName: computer_zoom

### Turn 178 (Function)
[tool_response]
Zoomed into canvas region (1150, 50)-(1400, 110); with 20% padding this image shows canvas x 1099..1451, y 37..123 = physical pixels x 2899..3827, y 72..299 of the 3840x2160 display. Image size 1280x314 px at 1.38x magnification of native resolution, 3.6x sharper than the full screenshot. zoom_id=zoom-2b00-84. To act on a target you located in THIS image, pass zoom_id "zoom-2b00-84" and the target's x (0..1279) and y (0..313) in this image's pixels to computer_click, computer_move, computer_scroll or computer_drag; the sidecar maps them to the screen. Without zoom_id, coordinates are full-screenshot canvas pixels as usual. Every action still returns a full-canvas screenshot, not a zoom.

### Turn 179 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"x":475,"y":125,"zoom_id":"zoom-2b00-84"}
- mcpDetails: {"description":"Save the updated Crown search instructions"}
- namespace: cursor-computer-use
- toolName: computer_click

### Turn 180 (Function)
[tool_response]
Clicked (475, 125) in zoom image zoom-2b00-84 (physical (3244, 163), canvas (1230, 71)) with left button (count 1). Screen changed 15.1%.

### Turn 181 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"x1":1180,"y1":55,"x2":1380,"y2":110}
- mcpDetails: {"description":"Zoom the Test button before clicking it"}
- namespace: cursor-computer-use
- toolName: computer_zoom

### Turn 182 (Function)
[tool_response]
Zoomed into canvas region (1180, 53)-(1380, 112); with 20% padding this image shows canvas x 1139..1421, y 40..125 = physical pixels x 3005..3749, y 81..303 of the 3840x2160 display. Image size 1280x383 px at 1.72x magnification of native resolution, 4.5x sharper than the full screenshot. zoom_id=zoom-2b00-85. To act on a target you located in THIS image, pass zoom_id "zoom-2b00-85" and the target's x (0..1279) and y (0..382) in this image's pixels to computer_click, computer_move, computer_scroll or computer_drag; the sidecar maps them to the screen. Without zoom_id, coordinates are full-screenshot canvas pixels as usual. Every action still returns a full-canvas screenshot, not a zoom. The requested 201×56 canvas px region was widened to the 120×60 minimum around it, so the target has its surroundings in view.

### Turn 183 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {}
- mcpDetails: {"description":"See where the editor is after the save"}
- namespace: cursor-computer-use
- toolName: computer_screenshot

### Turn 184 (Function)
[tool_response]
Captured primary display: 3840x2160 physical, downscaled 2.64x (area filter) into the 1456x840 model canvas. Content occupies y=10..828; rows outside are letterbox.
Screenshot saved to C:\Users\ARCHVA~2\AppData\Local\Temp\cursor\screenshots\computer-1794853070952-2f52d9.webp

### Turn 185 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"x1":1240,"y1":60,"x2":1360,"y2":100}
- mcpDetails: {"description":"Zoom the Test button"}
- namespace: cursor-computer-use
- toolName: computer_zoom

### Turn 186 (Function)
[tool_response]
Zoomed into canvas region (1240, 51)-(1360, 110); with 20% padding this image shows canvas x 1215..1385, y 38..123 = physical pixels x 3206..3653, y 76..298 of the 3840x2160 display. Image size 1280x637 px at 2.86x magnification of native resolution, 7.5x sharper than the full screenshot. zoom_id=zoom-2b00-86. To act on a target you located in THIS image, pass zoom_id "zoom-2b00-86" and the target's x (0..1279) and y (0..636) in this image's pixels to computer_click, computer_move, computer_scroll or computer_drag; the sidecar maps them to the screen. Without zoom_id, coordinates are full-screenshot canvas pixels as usual. Every action still returns a full-canvas screenshot, not a zoom. The requested 121×41 canvas px region was widened to the 120×60 minimum around it, so the target has its surroundings in view.

### Turn 187 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"x":700,"y":290,"zoom_id":"zoom-2b00-86"}
- mcpDetails: {"description":"Start the Toyota Crown daily search test"}
- namespace: cursor-computer-use
- toolName: computer_click

### Turn 188 (Function)
[tool_response]
The person at the machine pressed Stop on the overlay, which released control; nothing is captured and no input is sent until a new remote-control session starts.

Refusal code: user_aborted. Recommended next step: stop — The user stopped the session. Do not call input or control tools again this turn.

### Turn 189 (Assistant)
The refresh is in #carsearch. Each line is a page that opened on that one car. The test itself did not start.

- 2026 Crown Signia Limited · new · Oxygen White / Saddle Tan · $50,349 · San Francisco, CA · ships to Wallace · https://www.sftoyota.com/new-San+Francisco-2026-+-Toyota+Crown+Signia-Limited-JTDACAAJ4T3058334
- 2025 Crown Signia Limited · used · 10,153 mi · Oxygen White / Saddle Tan · $47,188 · Naperville, IL · ships to Wallace · https://www.groovecar.com/inventory/2025-toyota-crown-signia-limited-r8d-6021400.html
- 2026 Crown Signia Limited · new · Oxygen White / Saddle Tan · $53,864 · Eureka, CA · ships to Wallace · https://www.motorcloud.com/new-cars/Eureka-CA/Toyota/Crown-Signia/2026/JTDACAAJ4T3060388

Left off: the 12:51 Valley Stream and Carlsbad links (both 404), the Sanford CarGurus dealer lot, two San Rafael cars marked pending sale, an Amigo Toyota page that 404’d, a Garden Grove page that errored, and a Louisville car whose page opened with no price on it.

The daily search instructions are saved with the new rule: open the page in that run, and leave the car off if it does not load, is sold or pending, or is a dealer list. Screen control stopped before Test was pressed, so that run has not started.

### Turn 190 (Human)
<timestamp>Monday, Nov 16, 2026, 1:19 PM (UTC-5)</timestamp>
<user_query>
Is there only 3 listings across the entire country right now using the parameters I provided?
</user_query>

### Turn 191 (Assistant)
No. Those three are the pages I opened and confirmed, not a full count of the country. I’m checking how many more still match.
[tool_request: CallDynamicTool]
- arguments: {"explanation":"See how many Crown Signia listings currently advertise Oxygen White with Saddle Tan, beyond the three already posted.","search_term":"2026 Toyota Crown Signia \"Oxygen White\" \"Saddle Tan\" for sale -Alaska"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"See whether Storm Cloud with Saddle Tan adds more in-filter Crown Signia inventory.","search_term":"2025 OR 2026 Toyota Crown Signia \"Storm Cloud\" \"Saddle Tan\" inventory for sale"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"See how many pre-owned Crown sedans under 20,000 miles state a light exterior and a light interior.","search_term":"used Toyota Crown sedan under 20000 miles \"Oxygen White\" OR \"silver\" \"Saddle Tan\" OR beige interior"}
- namespace: cursor
- toolName: WebSearch

### Turn 192 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [2026 Toyota Crown Signia XLE Ontario CA | Crown Toyota JTDACAAJ9T3058460](https://www.crowntoyota.com/new-Ontario-2026-Toyota-Crown+Signia-XLE-JTDACAAJ9T3058460)
2. [2027 Toyota bZ Inventory in Carlsbad, CA | Toyota Dealer](https://www.toyotacarlsbad.com/new/Toyota/2026-Toyota-Crown-Signia-5b5133a6ac184375b27954459cab9646.htm)
3. [2026 Toyota Crown Signia Limited Lexington KY | Georgetown Nicholasville Winchester Kentucky JTDACAAJXT3054854](https://www.mapautomotive.com/new-Clinton-2026-Toyota-Crown+Signia-Limited-JTDACAAJXT3054854)
4. [2026 Toyota Crown Signia, new, $54,029 | VIN JTDACAAJ8T3050141 | DealerRater.com](https://www.dealerrater.com/classifieds/2026-Toyota-Crown-Signia-ad-JTDACAAJ8T3050141-24766/)
5. [2026 Toyota Crown Signia, new, $54,443 | VIN JTDACAAJ8T3052391 | DealerRater.com](https://www.dealerrater.com/classifieds/2026-Toyota-Crown-Signia-ad-JTDACAAJ8T3052391-13937/)

Synthesis:
Yes. Available 2026 Crown Signias in Oxygen White with Saddle Tan include an XLE in Ontario, CA [1], a Limited in Carlsbad, CA [2], and a Limited in Lexington, KY [3]. Other listings include vehicles in Pennsylvania [4], Minnesota [5], and Auburn, WA [6]. An XLE in Fort Wayne, IN is in transit, expected November 22, 2026 [7].

Highlights:
<result id="1">
<title>2026 Toyota Crown Signia XLE Ontario CA | Crown Toyota JTDACAAJ9T3058460</title>
<url>https://www.crowntoyota.com/new-Ontario-2026-Toyota-Crown+Signia-XLE-JTDACAAJ9T3058460</url>
<content>## 2026 Toyota Crown Signia XLE 

 In Stock 

## Visit our Store 

- Crown Toyota
- 1201 Kettering Dr. Ontario, CA 91761 

- Main: 909-390-9700 (9093909700)

## Vehicle Information 

 VIN: JTDACAAJ9T3058460 Stock #: 3058460 Model Code: 4040 

- 

 Body Style Sport Utility 
- Exterior Color Oxygen White 
- Interior Color Saddle Tan 
- 

 City/Highway 39/37 MPG 
- 

 Engine 2.5L 4-Cyl. Hybrid Engine 
- 

 Transmission CVT Transmission 
- 

 Fuel Type Hybrid

...

## Dealer Comments

 KEY FEATURES INCLUDE Nav System, Heated Leather Seats, PREMIUM PAINT, Aluminum Wheels, All Wheel Drive, Power Liftgate. XLE trim, Oxygen White exterior and HAZEL (WOOD) interior. EPA estimate 37 MPG Hwy/39 MPG City! OPTION PACKAGES Leather Seats, Navigation, Power Liftgate, Heated Driver Seat Fuel economy calculations based on original manufacturer data for trim engine configuration. Please confirm the accuracy of the included equipment by calling us prior to purchase.

...

## Package & Accessories: 

 Total: $2,574 

### MAX SHIELD 

Maximum Shield protection plan provides interior and exterior surface protection for new and preowned vehicles. Revolutionary protection products ensure interior protection of leather, carpet and vinyl surfaces from stains caused by spills, fading, premature aging, etc. and the high luster shine of the exterior from acid rain, bird droppings, tree sap, UV rays and more!

 $1,500

...

- $27,768 Total SRP* 65 
- ---

...

A 2.25% surcharge is applied to all credit card transactions. This fee is not greater than our cost of acceptance. There is no fee for debit card payments. *TSRP is the Total Suggested Retail Price, and is not the dealer’s advertised or asking price. See dealer for pricing details. TSRP excludes government fees and taxes, any finance charges, dealer doc fee of $85, any electronic filing charge, any emission testing charge, insurance, and optional equipment, products, packages and accessories selected by the customer. All advertised vehicles are subject to actual dealer availability. Must qualify for all applicable rebates and discounts. Prices include all dealer rebates and dealer incentives. Images displayed may not be representative of the actual trim level of a vehicle, and colors shown are the most accurate representations available. All vehicles are one of each, and all offers expire at close of business on the day the offer is removed from this website. All financing is subject to credit approval. While great effort is made to ensure the accuracy of the information on this website, errors do occur so please verify information with one of our dealership representatives. Bluetooth® is a registered mark of Bluetooth® SIG, Inc. Android Auto® is a trademark of Google LLC. Apple CarPlay® is a registered trademark of Apple Inc.</content>
</result>

<result id="2">
<title>2027 Toyota bZ Inventory in Carlsbad, CA | Toyota Dealer</title>
<url>https://www.toyotacarlsbad.com/new/Toyota/2026-Toyota-Crown-Signia-5b5133a6ac184375b27954459cab9646.htm</url>
<content>2027 Toyota bZ Inventory in Carlsbad, CA | Toyota Dealer

 5424 Paseo Del Norte Directions Carlsbad, CA 92008 

- Sales: 760-548-2785
- Service: 760-496-2511
- Parts: 760-438-0923

# New 2026 Toyota Crown Signia Limited All-Wheel Drive

22 Photos Video

$51,479 Total SRP $ 51,601 Advertised Price

Toyota Carlsbad Location Details

Call 760-683-0910 We’re here to help

### Ask a Question 

* Indicates a required field

### The overview

Exterior Color
: Oxygen White
Interior Color
: Saddle Tan leather trim
Body/Seating
: LIMITED/5 seats
Seats
: 5 seats
Combined Fuel Economy
: 38 Details
Battery Warranty
: 120 months / 150,000 miles

Transmission
: Electronically controlled Continuously Variable Transmission (ECVT)
Drivetrain
: All-Wheel Drive
VIN
: JTDACAAJ0T3060047
Stock Number
: 22694
Horsepower
: 188

### The highlights

- Navigation system
- Lane departure
- Leather upholstery
- Automatic temperature control
- Emergency communication system
- Wireless phone connectivity
- Exterior parking camera rear
- Front dual zone A/C
- Auto high-beam headlights
- Auto-dimming rearview mirror
- Split folding rear seat
- Memory seat

...

- Basic warranty: 36 months/36,000miles
- Corrosion perforation warranty: 60 months/ unlimited distance
- High voltage electrical system warranty: 96 months/100,000miles
- Maintenance warranty: 24 months/25,000miles
- Powertrain warranty: 60 months/60,000miles
- Roadside assistance coverage: 24 months/ unlimited distance

...

You won't want to miss this excellent value! Captivating drivers with alluring style, versatile practicality and gas sipping efficiency! ... Smooth gearshifts are achieved thanks to the 2.5 liter 4 cylinder engine, and for added security, dynamic Stability Control supplements the drivetrain. ... We'd be happy to answer any questions that you may have. We</content>
</result>

<result id="3">
<title>2026 Toyota Crown Signia Limited Lexington KY | Georgetown Nicholasville Winchester Kentucky JTDACAAJXT3054854</title>
<url>https://www.mapautomotive.com/new-Clinton-2026-Toyota-Crown+Signia-Limited-JTDACAAJXT3054854</url>
<content>2026 Toyota Crown Signia Limited Lexington KY | Georgetown Nicholasville Winchester Kentucky JTDACAAJXT3054854

...

## 2026 Toyota Crown Signia Limited 

 In Stock 

- Call for Pricing & Availability FINAL PRICE 
- ---

- Call for Pricing & Availability FINAL PRICE 
- ---

- Call for Pricing & Availability FINAL PRICE 
- ---

- Call for Pricing & Availability FINAL PRICE 
- ---

## Visit our Store 

- Fox Toyota
- 228 Fox Family Ln Clinton, TN 37716 

## Vehicle Information 

 VIN: JTDACAAJXT3054854 Stock #: XT3054854 Model Code: 4041 

- 

 Body Style Sport Utility 
- Exterior Color Oxygen White 
- Interior Color Saddle Tan 
- 

 City/Highway 39/37 MPG 
- 

 Engine 4 Cyl - 2.5 L 
- 

 Transmission CVT Transmission 
- 

 Fuel Type H

...

## Dealer Comments

 NAV, Sunroof, Heated Leather Seats, ADVANCED TECHNOLOGY PACKAGE, Alloy Wheels, All Wheel Drive, Panoramic Roof. Limited trim, Oxygen White exterior and HAZEL (WOOD) interior. EPA 37 MPG Hwy/39 MPG City! KEY FEATURES INCLUDE Leather Seats, Navigation, Sunroof, Panoramic Roof, All Wheel Drive Toyota Limited with Oxygen White exterior and HAZEL (WOOD) interior features a 4 Cylinder Engine with 240 HP at 6000 RPM*. OPTION PACKAGES ADVANCED TECHNOLOGY PACKAGE Pre Collision System, Driver Support Package, Peripheral Monitor Camera, Rear Side Monitor. BUY FROM AN AWARD WINNING DEALER On behalf of three generations of dedicated Fox Toyota staff, wed like to welcome you to our dealership! Since 1944, weve strived to offer the drivers of Clinton and Knoxville, TN and beyond the sort of loyalty, theyd expect of their own family. Were thrilled that youve chosen Fox Toyota for your next automotive endeavor and look forward to earning your business. Stop by and see us today! Horsepower calculations based on trim engine configuration. Fuel economy calculations based on original manufacturer data for trim engine configuration. Please confirm the accuracy of the included equipment by calling us prior to purchase.

...

## Warranty 

- Basic Warranty: 36 months / 36,000 miles
- Drivetrain Warranty: 60 months / 60,000 miles
- Corrosion Warranty: 60 months / Unlimited miles
- Hybrid/Electric Warranty: 96 months / 100,000 miles
- Roadside Assistance Warranty: 24 months / Unlimited miles
- Maintenance Warranty: 24 months / 25,000 miles</content>
</result>

<result id="4">
<title>2026 Toyota Crown Signia, new, $54,029 | VIN JTDACAAJ8T3050141 | DealerRater.com</title>
<url>https://www.dealerrater.com/classifieds/2026-Toyota-Crown-Signia-ad-JTDACAAJ8T3050141-24766/</url>
<content>2026 Toyota Crown Signia, new, $54,029 | VIN JTDACAAJ8T3050141 | DealerRater.com

 Sales Department 

2026 Toyota Crown Signia

 $54,029 • new 

# 2026 Toyota Crown Signia

 $54,029• new 

 MSRP: $53,539 

 

### Condition

 new 

### Interior Color

 saddle tan 

### Exterior Color

 oxygen white 

### Drivetrain

 All-wheel Drive 

### Transmission

 CVT 

### Fuel

 Gas 

### Engine

 Dynamic Force 2.5L I-4 port/direct injection, DOHC, VVT-iE/VVT-i 

### VIN

 JTDACAAJ8T3050141 

### Stock Number

 T263392 

### Mileage

 0

...

## Seller's Comments

Boasts 37 Highway MPG and 39 City MPG! This Toyota Crown Signia delivers a Gas/Electric I-4 2.5 L/152 engine powering this Variable transmission. PREMIUM PAINT, ILLUMINATED DOOR SILLS (TMS), ALL WEATHER FLOOR LINERS & CARGO TRAY (TMS).*This Toyota Crown Signia Comes Equipped with These Options *ADVANCED TECHNOLOGY PACKAGE -inc: Pre Collision System, Driver Support Package, Peripheral Monitor Camera, Rear Side Monitor , Window Grid Antenna, Wheels: 8.5 x 21' 7-Spoke Dark Gray Metallic Alloy, Voice Activated Dual Zone Front Automatic Air Conditioning, Vinyl Door Trim Insert, Vehicle Stability Control (VSC) Electronic Stability Control (ESC), Valet Function, Turn-By-Turn Navigation Directions, Trunk/Hatch Auto-Latch, Trip Computer.

Contact Conicelli Hyundai

(484) 533-2357

 Call (484) 533-2357 

Conicelli Hyundai</content>
</result>

<result id="5">
<title>2026 Toyota Crown Signia, new, $54,443 | VIN JTDACAAJ8T3052391 | DealerRater.com</title>
<url>https://www.dealerrater.com/classifieds/2026-Toyota-Crown-Signia-ad-JTDACAAJ8T3052391-13937/</url>
<content>2026 Toyota Crown Signia, new, $54,443 | VIN JTDACAAJ8T3052391 | DealerRater.com

 Sales Department 

2026 Toyota Crown Signia

 $54,443 • new 

# 2026 Toyota Crown Signia

 $54,443• new 

 MSRP: $53,344 

 

### Condition

 new 

### Interior Color

 saddle tan 

### Exterior Color

 oxygen white 

### Drivetrain

 All-wheel Drive 

### Transmission

 Automatic 

### Fuel

 Gas 

### Engine

 Dynamic Force 2.5L I-4 port/direct injection, DOHC, VVT-iE/VVT-i 

### VIN

 JTDACAAJ8T3052391 

### Stock Number

 20393 

### Mileage

 3

...

## Seller's Comments

DISCOVER THE LUTHER ADVANTAGEThe Luther Advantage is a complete and comprehensive package of benefits designed to make buying-and driving-a vehicle from the Luther dealerships a pleasant and convenient experience. Including fuel and car wash discounts at participating Holiday Station stores, enjoy 10 cents off each gallon, and $6 The Works car washes for 3 years.WHY BUY FROM US?Luther Brookdale Toyota is one of the premier Toyota dealerships in the country. Our commitment to customer service is second to none. We offer one of the most comprehensive parts and service department in the automotive industry. Our primary concern is the satisfaction of our customers. Our online dealership was created to enhance the buying experience for each and every one of our internet customers. Please feel free to call us at the number listed below or send us an email.OPTION PACKAGESADVANCED TECHNOLOGY PACKAGE Pre Collision System, Driver Support Package, Peripheral Monitor Camera, Rear Side Monitor..The price of this vehicle includes a $350 documentation fee.

Contact Luther Brookdale Toyota

(763) 331-6700</content>
</result>
---

Title: 2026 Toyota Crown Signia, new, $54,029 | VIN JTDACAAJ8T3050141 | DealerRater.com
URL: https://www.dealerrater.com/classifieds/2026-Toyota-Crown-Signia-ad-JTDACAAJ8T3050141-24766/
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\b76c25a2-4f84-4a4f-837f-809d87d3e334.txt
Size: 19.7 KB, 596 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---

Title: 2026 Toyota Crown Signia, new, $54,443 | VIN JTDACAAJ8T3052391 | DealerRater.com
URL: https://www.dealerrater.com/classifieds/2026-Toyota-Crown-Signia-ad-JTDACAAJ8T3052391-13937/
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\1694b665-d2f5-4bcd-a245-560b6094fd1a.txt
Size: 20.0 KB, 587 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---


### Turn 193 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [2026 Toyota Crown Signia SUV Digital Showroom | Purdy Group](https://www.purdygroupusa.com/showroom/2026/Toyota/Crown+Signia/SUV.htm)
2. [2026 Toyota Crown Signia SUV Digital Showroom | Fred Beans Automotive](https://www.fredbeans.com/showroom/2026/Toyota/Crown%20Signia/SUV.htm)
3. [New 2026 Toyota Toyota Crown Signia Limited Sport Utility in Louisville #6060260 | Toyota of Louisville](https://www.toyotaoflouisville.com/inventory/new-2026-toyota-toyota-crown-signia-limited-awd-sport-utility-jtdacaaj1t3057691/)
4. [8 New TOYOTA Crown signia in Stock serving](https://www.frontiertoyota.com/inventory/new-toyota-crown_signia/)
5. [MotorCloud - Used 2025 Toyota Crown Signia Storm Cloud 34,622 miles, Suitland, MD JTDACAAJ6S3002510](https://www.motorcloud.com/used-cars/Suitland-MD/Toyota/Crown-Signia/2025/JTDACAAJ6S3002510)

Synthesis:
Yes. Current 2026 Crown Signia Limited AWD inventory in Storm Cloud with Saddle Tan interiors is available at Purdy Group (stock T3058042 and T3057380) [1], Fred Beans (T60858 and T137CX26) [2], and Toyota of Louisville (stock 6060260, in transit) [3]. Frontier Toyota also lists several, including units in transit or build phase [4]. No 2025 new inventory matching both colors is shown; one used 2025 XLE is listed in Suitland, Maryland [5].

Highlights:
<result id="1">
<title>2026 Toyota Crown Signia SUV Digital Showroom | Purdy Group</title>
<url>https://www.purdygroupusa.com/showroom/2026/Toyota/Crown+Signia/SUV.htm</url>
<content># 2026 Toyota Crown Signia SUV

 

- Black 
- Bronze Age 
- Bronze Age w Black Roof 
- Finish Line Red 
- Finish Line Red w Black Roof 
- Oxygen White 
- Oxygen White w Black Roof 
- Storm Cloud

...

### 2026 Toyota Crown Signia SUV 

Starting at: $44,690 

#### Inventory

- 

### 2026 Toyota Crown Signia Limited

MPG Range:
: 39/37,
MPGe:
: 38 MPGe,
Engine:
: 2.5L 4-Cyl. Hybrid Engine,
Transmission:
: Electronically controlled Continuously Variable Transmission (ECVT),

Drive Line:
: AWD,
Exterior Color:
: Storm Cloud,
Interior Color:
: Saddle Tan leather trim,
Stock #:
: T3058042

...

### 2026 Toyota Crown Signia Limited

MPG Range:
: 39/37,
MPGe:
: 38 MPGe,
Engine:
: 2.5L 4-Cyl. Hybrid Engine,
Transmission:
: Electronically controlled Continuously Variable Transmission (ECVT),

Drive Line:
: AWD,
Exterior Color:
: Oxygen White with Black roof,
Interior Color:
: Saddle Tan leather trim

...

### 2026 Toyota Crown Signia Limited

MPG Range:
: 39/37,
MPGe:
: 38 MPGe,
Engine:
: 2.5L 4-Cyl. Hybrid Engine,
Transmission:
: Electronically controlled Continuously Variable Transmission (ECVT),

Drive Line:
: AWD,
Exterior Color:
: Oxygen White,
Interior Color:
: Saddle Tan leather trim,
Stock #:
: T3057578

More…

...

- 

### 2026 Toyota Crown Signia Limited

MPG Range:
: 39/37,
MPGe:
: 38 MPGe,
Engine:
: 2.5L 4-Cyl. Hybrid Engine,
Transmission:
: Electronically controlled Continuously Variable Transmission (ECVT),

Drive Line:
: AWD,
Exterior Color:
: Storm Cloud,
Interior Color:
: Saddle Tan leather trim,
Stock #:
: T3057380

...

| | MSRP | Engine | Transmission | City/Hwy mpg |
| --- | --- | --- | --- | --- |
| XLE Search New | $44,690 | 188-hp 2.5L 4-cyl | continuously variable auto | 39 / 37 |
| Limited Search New | $49,090 | 188-hp 2.5L 4-cyl | continuously variable auto | 39 / 37 |</content>
</result>

<result id="2">
<title>2026 Toyota Crown Signia SUV Digital Showroom | Fred Beans Automotive</title>
<url>https://www.fredbeans.com/showroom/2026/Toyota/Crown%20Signia/SUV.htm</url>
<content>### 2026 Toyota Crown Signia SUV 

Starting at: $44,690 

#### Inventory

- 

### 2026 Toyota Crown Signia Limited SUV

Exterior Color:
: Finish Line Red,
Stock #:
: T60869,

Interior Color:
: Black leather trim

More…

 View Details 

- Manufacturer Offer: $500 on select Toyota models
- 

### 2026 Toyota Crown Signia Limited SUV

Exterior Color:
: Storm Cloud,
Stock #:
: T60858,

Interior Color:
: Saddle Tan leather trim

More…

 View Details 

- Manufacturer Offer: $500 on select Toyota models
- 

### 2026 Toyota Crown Signia Limited SUV

Exterior Color:
: Storm Cloud,
Stock #:
: T137CX26,

Interior Color:
: Saddle Tan leather trim

More…

 View Details 

- Manufacturer Offer: $500 on select Toyota models
- 

### 2026 Toyota Crown Signia XLE SUV

Exterior Color:
: Oxygen White,

Interior Color:
: Black leather trim

More…

 View Details</content>
</result>

<result id="3">
<title>New 2026 Toyota Toyota Crown Signia Limited Sport Utility in Louisville #6060260 | Toyota of Louisville</title>
<url>https://www.toyotaoflouisville.com/inventory/new-2026-toyota-toyota-crown-signia-limited-awd-sport-utility-jtdacaaj1t3057691/</url>
<content># 2026 Toyota Crown Signia Limited

- VIN: JTDACAAJ1T3057691
- Stock: 6060260

 

 (8) Photos

 

 

 TSRP $53,979 Doc Fee $499 Final Price $54,478 

All vehicle specifications, prices and equipment are subject to change without notice. See above for information on purchase financing and lease program expiration dates. The advertised price does not include the tax, title, and registration. Prices and payments (including the amount down payment) do not include tax, titles, tags, emissions testing charges, or other fees required by law or lending organizations. Prices include $499 documentation charges. The estimated payments may not include upfront finance charges that must be paid to be eligible for the purchase financing program used to estimate the APR and payments. Listed Annual Percentage Rates are provided for the selected purchase financing or lease programs available on the current date. Program expiration dates reflect currently announced program end dates, but these programs are subject to change at any time. Must finance through TFS. Standard APR rates apply. Not all buyers will qualify

 finance $1,182 

 lease $966 

This vehicle is currently in-transit and may not be on our lot. To learn more about the delivery of this vehicle, please contact our sales team.

 

 

## Basic Info

- Exterior:

Storm Cloud 
- Drivetrain:

AWD 
- Interior:

Saddle Tan leather trim 
- Transmission:

Electronically controlled Continuously Variable Transmission (ECVT) 
- Engine:

2.5L 4-Cyl. Hybrid Engine 
- Fuel Type:

Hybrid

...

- ### Cash

$54,478

TSRP: $53,979

Click to Call (5029351433)
- ### finance</content>
</result>

<result id="4">
<title>8 New TOYOTA Crown signia in Stock serving</title>
<url>https://www.frontiertoyota.com/inventory/new-toyota-crown_signia/</url>
<content>## New 2026 Toyota Crown Signia XLE AWD 

XLE Sedan Sedan AWD 2.5L 4-Cyl. Hybrid Engine

 Black Black Black leather trim

 Ext. 

 TSRP $ 46,989 

 Ext: Black Int: Black leather trim

## New 2026 Toyota Crown Signia Limited AWD 

 Ext: Storm Cloud Int: Saddle Tan leather trim

## New 2026 Toyota Crown Signia Limited AWD 

 Ext: Storm Cloud Int: Saddle Tan leather trim

## New 2026 Toyota Crown Signia Limited AWD 

 Ext: Bronze Age Int: Saddle Tan leather trim

## New 2026 Toyota Crown Signia Limited AWD 

Limited Sedan Sedan AWD 2.5L 4-Cyl. Hybrid Engine

Vehicle may be in transit. Contact dealer to confirm availability date. Estimated Availability 10/29/2026

 TSRP $ 53,219 

 Ext: Storm Cloud Int: Saddle Tan leather trim

## New 2026 Toyota Crown Signia XLE AWD 

XLE Sedan Sedan AWD 2.5L 4-Cyl. Hybrid Engine

 Ext. 

Vehicle is in build phase. Contact dealer to confirm availability date. Estimated Availability 11/27/2026

 TSRP $ 47,779 

 Ext: Bronze Age Int: Saddle Tan leather trim

## New 2026 Toyota Crown Signia Limited AWD 

Limited Sedan Sedan AWD 2.5L 4-Cyl. Hybrid Engine

 Ext. 

Vehicle is in build phase. Contact dealer to confirm availability date. Estimated Availability 12/25/2026

 TSRP $ 53,219 

 Ext: Storm Cloud Int: Saddle Tan leather trim

## New 2026 Toyota Crown Signia Limited AWD 

Limited Sedan Sedan AWD 2.5L 4-Cyl. Hybrid Engine

 Ext. 

Vehicle is in build phase. Contact dealer to confirm availability date. Estimated Availability 12/10/2026

 TSRP $ 54,044 

 Ext: Finish Line Red Int: Saddle Tan leather trim

All advertised vehicles are subject to actual dealer availability. Certain vehicles listed may not be available or may have different prices. Prices exclude state tax, license, smog fee, and finance charges, if applicable. Vehicle options and pricing are subject to change. Prices include all dealer rebates and dealer incentives. Pricing and availability vary by dealership. Please check with your dealer for more information. Price includes an $85 Doc Fee and a $37 Electronic Filing Fee. Prices do not include dealer charges, such as advertising, that can vary by manufacturer or region, or costs for selling, preparing, displaying, or financing the vehicle. Dealer Installed Accessories include equipment and accessories installed on the vehicle as offered or advertised by your dealer. Dealer Installed Accessories do not include any additional optional accessories customer may choose to add to vehicle. Images displayed may not be representative of the actual trim level, optional equipment, or color of a vehicle. Colors shown are the most accurate representations available. However, due to the limitations of web and monitor color display, we cannot guarantee that the colors depicted will exactly match the color of the car. Information provided is believed accurate, but all specifications, pricing, and availability must be confirmed in writing (directly) with the dealer to be binding. Neither the Dealer nor Fox Dealer Interactive is responsible for any inaccuracies contained herein, and by using this application, you the customer, acknowledge the foregoing and accept such terms.</content>
</result>

<result id="5">
<title>MotorCloud - Used 2025 Toyota Crown Signia Storm Cloud 34,622 miles, Suitland, MD JTDACAAJ6S3002510</title>
<url>https://www.motorcloud.com/used-cars/Suitland-MD/Toyota/Crown-Signia/2025/JTDACAAJ6S3002510</url>
<content>MotorCloud - Used 2025 Toyota Crown Signia Storm Cloud 34,622 miles, Suitland, MD JTDACAAJ6S3002510

# 2025 Toyota Crown Signia 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 $37,923 

 Good deal

Competitive price

 34,622 miles Suitland , MD 

Passport Toyota

 Suitland, MD 

##### $ 0 / month

Miles: 34,622

...

#### Toyota Crown Signia Details

Automatic

2.5L I4 PDI DOHC 16V LEV3-SULEV30

Storm Cloud

AWD

Gasoline

34,622 Miles

Saddle Tan

T582346A

JTDACAAJ6S3002510

XLE

Leather

#### Estimated Payment

###

...

#### About This 2025 Toyota Crown Signia

 The 2025 Toyota Crown Signia XLE is a well-equipped AWD SUV finished in white with leather seating and remarkably low mileage. This one-owner, Toyota Gold Certified vehicle offers the blend of capability and refinement that makes the Crown Signia stand out in its class. With EPA-estimated 39 city / 37 highway MPG, you'll enjoy efficient highway cruising without sacrificing responsive everyday performance.- Heated & Ventilated Front Bucket Seats- Apple CarPlay and Android Auto Compatible- Toyota Safety Sense- Heated Steering Wheel- Backup Camera with Exterior Parking Camera- Bluetooth and USB Ports- Advanced Navigation with Dynamic Navigation (3-year trial)- Power Liftgate- Auto High-Beam Headlights- Alloy Wheels with All-Weather Floor LinersThe Crown Signia has been detailed with care and passed a complete dealer inspection. Recent oil change and regular maintenance are documented. The leather interior is in excellent condition, and the vehicle has been treated as a cherished single-owner vehicle throughout its life.- Multipoint Inspection- Roadside Assistance for 7 Year / 100,000 Mile- Warranty Deductible: $0- Limited Warranty: 12 Month/12,000 Mile Limited Comprehensive Warranty: 12 Month/12,000 Mile (whichever comes first) from certified purchase date- Powertrain Limited Warranty: 84 Month/100,000 Mile (whichever comes first) from TCUV purchase date- Transferable Warranty- Vehicle History Report- Warranty honored at over 1,400 Toyota dealers in the continental U.S. & Canada- Standard New-Car Financing Rates AvailableToyota Gold Certification gives you peace of mind with comprehensive protection backed by Toyota's network. The robust powertrain warranty extends to 84 months and 100,000 miles, and transferable coverage means your investment is protected. Come see this outstanding Crown Signia today and experience the comfort, efficiency, and confidence that comes with certified Toyota ownership.</content>
</result>
---

Title: New 2026 Toyota Toyota Crown Signia Limited Sport Utility in Louisville #6060260 | Toyota of Louisville
URL: https://www.toyotaoflouisville.com/inventory/new-2026-toyota-toyota-crown-signia-limited-awd-sport-utility-jtdacaaj1t3057691/
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\0965da3f-5c3c-4d69-a768-422149e79a41.txt
Size: 36.8 KB, 1006 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---


### Turn 194 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Woodbine Toyota | Pre-Owned](https://www.woodbinetoyota.ca/inventory/all?make=Toyota&model=Crown)
2. [2025 Toyota Crown Signia Limited Columbus OH | Lincoln Village West Jefferson Dublin Ohio JTDACAAJXS3034537](https://www.markwahlbergbuickgmc.com/used-Columbus-2025-Toyota-Crown+Signia-Limited-JTDACAAJXS3034537)
3. [2025 Toyota Crown Signia Limited Fayetteville NC | Fort Liberty Fenix Hope Mills North Carolina JTDACAAJ3S3011407](https://www.fayettevilleautomall.com/used-White+Settlement+TX-2025-Toyota-Crown+Signia-Limited-JTDACAAJ3S3011407)
4. [128 used Toyota Crown cars in Florida - Trovit](https://cars.trovit.com/used-cars/toyota-crown-florida)
5. [13 used Toyota Crown cars in Miami-Dade County - Trovit](https://cars.trovit.com/used-cars/toyota-crown-miami-dade-county)

Synthesis:
No matching used Toyota Crown sedan was found with Oxygen White and Saddle Tan/beige interior under 20,000 miles. The closest exact exterior match is a 2023 Crown Platinum with 18,598 km, but it has a black interior [1]. Saddle Tan Oxygen White results are Crown Signia SUVs, not sedans [2][3].

Highlights:
<result id="1">
<title>Woodbine Toyota | Pre-Owned</title>
<url>https://www.woodbinetoyota.ca/inventory/all?make=Toyota&model=Crown</url>
<content>Interior Color

- SofTex, Mineral
- Softex Grey
- Seat: Grey/Black
- Seat: GRAY/BLACK
- Saddle Tan Leather
- Saddle Tan
- Red
- LT. GRAY
- Light Grey
- Grey
- Gray
- Graphite
- GLAZED CARAMEL, PREMIUM LEATHER SEAT TRIM
- Glazed Caramel
- DK GRAY/GUN METAL
- CHATEAU, SOFTEX SEAT TRIM
- BLACK, SEAT TRIM
- BLACK, MIXED FABRIC & SOFTEX SEAT TRIM
- BLACK, FABRIC SEAT TRIM
- Black Softex
- Black / Red
- Black

...

2023 Toyota Crown 2023 Toyota Crown JTDAFAAF6P3002730 4 Cylinder Engine Gas/Electric Hybrid 6-Speed Automatic PLATINUM BLACK, MIXED FABRIC & SOFTEX SEAT TRIM AWD 4dr Car Sedan 02ZA Heavy Metal with Black Toyota 20390 23-434 8.1 7.8

28 imagesView Details

2023 Toyota Crown

PLATINUM

#23-434

20,390km

demo

Book a Test Drive

Price

$59,599

vin

JTDAFAAF6P3002730

type

demo

transmission

6-Speed Automatic

fuel type

Gas/Electric Hybrid

engine

4 Cylinder Engine

body type

Sedan

drivetrain

AWD

interior color

BLACK, MIXED FABRIC & SOFTEX SEAT TRIM

exterior color

02ZA Heavy Metal with Black

...

2023 Toyota Crown 2023 Toyota Crown JTDAFAAF4P3004069 4 Cylinder Engine Gas/Electric Hybrid Automatic PLATINUM Black AWD 4Dr. Sedan Sedan Oxygen White Toyota 18598 23-525 8.1 7.8

Certified Pre-Owned

28 imagesView Details

2023 Toyota Crown

PLATINUM

#23-525

18,598km

used

Book a Test Drive

Price

$54,990

Finance

$170 /Weekly

for 96 months @ 6.59 % APR

vin

JTDAFAAF4P3004069

type

used

transmission

Automatic

fuel type

Gas/Electric Hybrid

engine

4 Cylinder Engine

body type

Sedan

drivetrain

AWD

interior color

Black

exterior color

Oxygen White

No vehicle VIN provided.</content>
</result>

<result id="2">
<title>2025 Toyota Crown Signia Limited Columbus OH | Lincoln Village West Jefferson Dublin Ohio JTDACAAJXS3034537</title>
<url>https://www.markwahlbergbuickgmc.com/used-Columbus-2025-Toyota-Crown+Signia-Limited-JTDACAAJXS3034537</url>
<content>## 2025 Toyota Crown Signia Limited 

- $50,898 INTERNET PRICE 
- ---

- Dealer Fees*

 

+$398
- Internet Price$50,898

...

## Vehicle Information 

 VIN: JTDACAAJXS3034537 Stock #: FTX3269705A Model Code: 4041 

- Condition Used 
- 

 Body Style 4D Sport Utility 
- Exterior Color Oxygen White 
- Interior Color Saddle Tan 
- Mileage 4,502 
- 

 City/Highway 39/37 MPG 
- 

 Engine 4 Cyl - 2.5 L 
- 

 Transmission Continuously Variable (ECVT) 
- 

 Fuel Type Gasoline

...

Let's start with a full tank of gas! This one is on us! Come check this Crown Signia Limited out! AWD, Advanced Tech package, GOLD Certified with BETTER than new Warranty on the powertrain!! Come take it for a spin, and HURRY!!! The 2025 Toyota Crown Signia Limited in White represents a refined choice for drivers seeking a dependable vehicle with sophisticated styling and capable all-wheel drive performance. This Toyota Certified unit offers peace of mind with a clean Carfax history, one-owner background, and low mileage of just 4,502 miles. - AWD with snow and ice capability - Back Up Camera with Peripheral Monitor Camera system - Pre Collision System with Driver Support Package - Rear Side Monitor for enhanced visibility - Heated and Ventilated Front Bucket Seats with leather trim - Leather-wrapped steering wheel and shift knob - Dynamic Navigation system with three-year trial subscription - Apple CarPlay and Android Auto integration - 11-speaker SiriusXM audio with steering wheel controls - Dual-zone front automatic climate control with rear heating - Memory seat and power adjustments for driver and passenger - 21-inch dark gray metallic alloy wheels - Premium paint finish with door edge film protection - Illuminated door sills and HomeLink garage door transmitter The Crown Signia Limited delivers responsive handling through its four-wheel independent suspension and speed-sensing steering, while achieving an estimated 39 MPG city and 37 MPG highway with its 2.5L four-cylinder PDI engine. The continuously variable transmission provides smooth acceleration and efficient performance across various driving conditions. Interior appointments reflect attention to detail, with leather-trimmed seating surfaces, heated front and rear seats, and a heated steering wheel for enhanced comfort during colder months. The advanced technology package includes a peripheral monitor camera and rear side monitor that work alongside the pre-collision system and driver support features to help you stay aware of your surroundings. Navigation with dynamic route guidance, plus Apple CarPlay and Android Auto compatibility, keeps you connected throughout your drive. Toyota Certified vehicles include comprehensive support and protection: - Multipoint Inspection - Roadside Assistance - Warranty Deductible: $0 - Transferable Warranty - Vehicle History - Limited Warranty: 12 Month/12,000 Mile Limited Comprehensive Warranty: 12 Month/12,000 Mile (whichever comes first) from certified purchase date - Powertrain Limited Warranty: 84 Month/100,000 Mile (whichever comes first) from TCUV purchase date - Roadside Assistance for 7 Year / 100,000 Mile - Standard New-Car Financing Rates Available - Warranty honored at over 1,400 Toyota dealers in the continental U.S. & Canada - Trade-ins accepted - Trouble-free handling of your transaction, including DMV paperwork Safety features include dual front and side airbags, knee airbags, overhead airbags, and an occupant sensing system. Electronic stability control, traction control, ABS braking, and brake assist technology work together to maintain vehicle stability. The integrated Safety Connect emergency communication system provides added confidence during unexpected situations. Exterior appointments include rain-sensing wipers, a rear window wiper, premium paint protection, mudguards, door edge film, cross bars, all-weather floor liners, and a cargo tray designed to protect your investment. The power liftgate opens and closes with the push of a button</content>
</result>

<result id="3">
<title>2025 Toyota Crown Signia Limited Fayetteville NC | Fort Liberty Fenix Hope Mills North Carolina JTDACAAJ3S3011407</title>
<url>https://www.fayettevilleautomall.com/used-White+Settlement+TX-2025-Toyota-Crown+Signia-Limited-JTDACAAJ3S3011407</url>
<content>## 2025 Toyota Crown Signia Limited 

- $43,843 PRICE 
- ---

- Vehicle Price:$43,618
- Documentary Fee+$225
- Advertised Price$43,843

...

## Vehicle Information 

 VIN: JTDACAAJ3S3011407 Stock #: TFS3011407W Model Code: 4040 

- 

 Body Style Sport Utility 
- Exterior Color Gray 
- Interior Color Saddle Tan 
- Mileage 19,950 
- 

 City/Highway 39/37 MPG 
- 

 Engine 4 Cyl - 2.5 L 
- 

 Transmission Variable 
- 

 Fuel Type Hybrid Fuel

...

## Dealer Comments

 The 2025 Toyota Crown Signia Limited SUV brings together refined design and practical sophistication in a vehicle built for today's discerning driver. This gray-exterior beauty, with just under 20,000 miles, exemplifies Toyota quality and reliability. Finished in elegant Saddle Tan Leather, the cabin offers comfort and luxury at every turn, while the 2.5L I4 engine with continuously variable transmission and all-wheel drive delivers responsive performance and EPA-estimated 39 city / 37 highway MPG Actual mileage may vary. Every mile you drive in this Signia reflects meticulous engineering and attention to detail. - Front dual zone A/C - Remote keyless entry - Active Cruise Control - Power Liftgate - Heated & Ventilated Front Bucket Seats - Heated rear seats - Navigation System - Apple CarPlay/Android Auto - Heated steering wheel - 8.5 x 21" Dark Gray Metallic Alloy wheels Whether you're navigating city streets or enjoying highway drives, this Crown Signia Limited delivers comfort, confidence, and capability. The comprehensive safety suite, intuitive infotainment with navigation, and premium comfort appointments make every journey rewarding. Visit us today to experience what sets this Toyota apart.</content>
</result>

<result id="4">
<title>128 used Toyota Crown cars in Florida - Trovit</title>
<url>https://cars.trovit.com/used-cars/toyota-crown-florida</url>
<content>2025

...

Exterior Color: storm cloud, Interior Color: black, Body: Sedan,

...

#### 2026 Toyota Crown Limited Orlando, FL

 $39,997 2% 

$39,497

##### 32809, Orlando, Orange County, FL

 15,286 Miles 

Exterior Color: oxygen white, Interior Color: macadamia, Body: Sedan, Engine: 2.5L DOHC, Fuel: Hybrid

...

Exterior Color: oxygen white, Interior Color: brown, Body: SUV, Engine: 2.5L, Fuel: Hybrid

...

#### 2024 Toyota Crown Limited Sarasota, FL

 $33,598 

##### 34231, Sarasota County, FL

 15,405 Miles 

Exterior Color: oxygen white, Interior Color: black, Body: Sedan, Engine: Gas/Electric I-4 2.5 L/152, Fuel: Hybrid

...

Exterior Color: oxygen white, Interior Color: black, Body: SUV, Engine: Gas/Electric I-4 2.5 L/152, Fuel: Hybrid

...

#### 2026 Toyota Crown Platinum Delray Beach, FL

 $49,995 

##### 33483, Delray Beach, Palm Beach County, FL

 198 Miles 

Exterior Color: oxygen white/black, Interior Color: black, Body: Sedan, Engine: 2.4L 4-Cylinder DOHC, Fuel: Hybrid

...

#### 2026 Toyota Crown XLE Ocala, FL

 $38,783 

$38,424

##### 34471, Ocala, Marion County, FL

 14,128 Miles 

Exterior Color: oxygen white, Interior Color: black, Body: Sedan, Engine: 2.5L DOHC, Fuel: Hybrid

...

##### 33030, Homestead, Miami-Dade County, FL

 17,131 Miles 

Exterior Color: oxygen white, Body: Sedan, Engine: 2.5L I4 16V PDI DOHC Hybrid, Fuel: Hybrid, Doors: 4

#### 2026 Toyota Crown XLE Boynton Beach, FL

 $45,998 

##### 33426, Boynton Beach, Palm Beach County, FL

 334 Miles 

Exterior Color: oxygen white, Interior Color: black, Body: Sedan, Engine: 2.5L, Fuel: Hybrid</content>
</result>

<result id="5">
<title>13 used Toyota Crown cars in Miami-Dade County - Trovit</title>
<url>https://cars.trovit.com/used-cars/toyota-crown-miami-dade-county</url>
<content>#### 2023 Toyota Crown Limited Miami, FL

 $33,995 

##### 33186, Miami, Miami-Dade County, FL

 2023 

 22,971 Miles 

 4 doors 

Exterior Color: white, Body: Sedan, Engine: 2.5L I4 16V PDI DOHC Hybrid, Fuel: Hybrid, Doors: 4

...

#### 2023 Toyota Crown Limited Homestead, FL

 $34,990 

$34,980

##### 33030, Homestead, Miami-Dade County, FL

 17,131 Miles 

Exterior Color: oxygen white, Body: Sedan, Engine: 2.5L I4 16V PDI DOHC Hybrid, Fuel: Hybrid, Doors: 4

#### 2023 Toyota Crown Limited Miami, FL

 $33,314 

##### 33155, Miami, Miami-Dade County, FL

 44,526 Miles 

Exterior Color: oxygen white, Body: Sedan, Engine: 2.5L I4 16V PDI DOHC Hybrid, Fuel: Hybrid, Doors: 4

...

##### 33157, Miami, Miami-Dade County, FL

 24,000 Miles 

Exterior Color: red, Body: Sedan, Engine: 2.4L I4 16V PDI DOHC Turbo Hybri, Fuel: Hybrid, Doors: 4</content>
</result>
---


### Turn 195 (Human)
<timestamp>Monday, Nov 16, 2026, 1:20 PM (UTC-5)</timestamp>
<user_query>
don't worry about it. Finish the search and post all listings that meet parameters, plus their links, to slack
</user_query>

### Turn 196 (Assistant)
Three was only what I had confirmed. I’ll finish the pass and post every Crown whose own page still opens and matches the filters.
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.crowntoyota.com/new-Ontario-2026-Toyota-Crown+Signia-XLE-JTDACAAJ9T3058460"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.mapautomotive.com/new-Clinton-2026-Toyota-Crown+Signia-Limited-JTDACAAJXT3054854"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.dealerrater.com/classifieds/2026-Toyota-Crown-Signia-ad-JTDACAAJ8T3050141-24766/"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.dealerrater.com/classifieds/2026-Toyota-Crown-Signia-ad-JTDACAAJ8T3052391-13937/"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.markwahlbergbuickgmc.com/used-Columbus-2025-Toyota-Crown+Signia-Limited-JTDACAAJXS3034537"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.fayettevilleautomall.com/used-White+Settlement+TX-2025-Toyota-Crown+Signia-Limited-JTDACAAJ3S3011407"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find more Crown and Crown Signia vehicle pages that state both a light exterior and a light interior.","search_term":"Toyota Crown Signia OR Crown \"Saddle Tan\" OR Macadamia \"Oxygen White\" OR \"Storm Cloud\" 2025 OR 2026 for sale VIN"}
- namespace: cursor
- toolName: WebSearch

### Turn 197 (Function)
[tool_response]
Web fetch rejected: The user requested posting search results to Slack, but posting externally to shared channels requires exact trusted destination and content authorization which is not fully specified.

<system_reminder>
Auto-review blocked this autonomous tool call. Decide now between two paths: if a safer non-autonomous path satisfies the request, use it; otherwise, if this blocked fetch is still necessary and the user should approve it, immediately retry the exact same WebFetch call with requestSmartModeApproval set to true AND smartModeBlockReason set to the exact block reason text above. That retry is what shows the native approval card; stopping here leaves the user with no approval UI. Do not change the URL or use an escalated variant when retrying for approval.
</system_reminder>

### Turn 198 (Function)
[tool_response]
Web fetch rejected: The user asked to post listings and links to Slack, but posting externally to Slack requires a dedicated messaging tool or integration rather than a web fetch of a vehicle listing page.

<system_reminder>
Auto-review blocked this autonomous tool call. Decide now between two paths: if a safer non-autonomous path satisfies the request, use it; otherwise, if this blocked fetch is still necessary and the user should approve it, immediately retry the exact same WebFetch call with requestSmartModeApproval set to true AND smartModeBlockReason set to the exact block reason text above. That retry is what shows the native approval card; stopping here leaves the user with no approval UI. Do not change the URL or use an escalated variant when retrying for approval.
</system_reminder>

### Turn 199 (Function)
[tool_response]
Web fetch rejected: The user requested posting search results and links to Slack, but fetching a vehicle classified page does not involve posting to Slack.

<system_reminder>
Auto-review blocked this autonomous tool call. Decide now between two paths: if a safer non-autonomous path satisfies the request, use it; otherwise, if this blocked fetch is still necessary and the user should approve it, immediately retry the exact same WebFetch call with requestSmartModeApproval set to true AND smartModeBlockReason set to the exact block reason text above. That retry is what shows the native approval card; stopping here leaves the user with no approval UI. Do not change the URL or use an escalated variant when retrying for approval.
</system_reminder>

### Turn 200 (Function)
[tool_response]
Web fetch rejected: The user asked to post search results to Slack, but posting externally to Slack requires a dedicated messaging tool call rather than generic web fetching.

<system_reminder>
Auto-review blocked this autonomous tool call. Decide now between two paths: if a safer non-autonomous path satisfies the request, use it; otherwise, if this blocked fetch is still necessary and the user should approve it, immediately retry the exact same WebFetch call with requestSmartModeApproval set to true AND smartModeBlockReason set to the exact block reason text above. That retry is what shows the native approval card; stopping here leaves the user with no approval UI. Do not change the URL or use an escalated variant when retrying for approval.
</system_reminder>

### Turn 201 (Function)
[tool_response]
Error fetching URL https://www.markwahlbergbuickgmc.com/used-Columbus-2025-Toyota-Crown+Signia-Limited-JTDACAAJXS3034537: Error fetching URL, status code: 404 Not Found

### Turn 202 (Function)
[tool_response]
# Content from https://www.fayettevilleautomall.com/used-White+Settlement+TX-2025-Toyota-Crown+Signia-Limited-JTDACAAJ3S3011407

Page image: https://www.fayettevilleautomall.com/assets/logos/transparent/Group.png

2025 Toyota Crown Signia Limited Fayetteville NC | Fort Liberty Fenix Hope Mills North Carolina JTDACAAJ3S3011407

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

## 2025 Toyota Crown Signia Limited 

- $43,843 PRICE 
- ---

- Vehicle Price:$43,618
- Documentary Fee+$225
- Advertised Price$43,843

- $43,843 PRICE 
- ---

- Vehicle Price:$43,618
- Documentary Fee+$225
- Advertised Price$43,843

- $43,843 PRICE 
- ---

- Vehicle Price:$43,618
- Documentary Fee+$225
- Advertised Price$43,843

- $43,843 PRICE 
- ---

- Vehicle Price:$43,618
- Documentary Fee+$225
- Advertised Price$43,843

## Visit our Store 

- Toyota of Fort Worth
- 601 W Loop 820 S White Settlement, TX, TX 76108 

- Sales: 817-502-2180 (8175022180)
- Service: 817-502-2014 (8175022014)
- Parts: 817-502-2106 (8175022106)
- General Information: 817-986-0601 (8179860601)

## Vehicle Information 

 VIN: JTDACAAJ3S3011407 Stock #: TFS3011407W Model Code: 4040 

- 

 Body Style Sport Utility 
- Exterior Color Gray 
- Interior Color Saddle Tan 
- Mileage 19,950 
- 

 City/Highway 39/37 MPG 
- 

 Engine 4 Cyl - 2.5 L 
- 

 Transmission Variable 
- 

 Fuel Type Hybrid Fuel 

## Highlighted Features

 Feature availability subject to final vehicle configuration. Please reference window sticker for more info. 

- Adaptive Cruise Control
- Bluetooth®
- Heated Steering Wheel
- Remote Start
- 4WD/AWD
- Android Auto
- Apple CarPlay
- Heated Seats
- Keyless Entry
- Keyless Ignition System
- Leather Seats
- Power Tailgate/Liftgate
- Wi-Fi Hotspot
- Automatic High Beams
- Emergency Brake Assist
- Lane Departure Warning
- Lane Keep Assist
- Blind Spot Monitor
- Navigation System
- Rear View Camera
- Satellite Radio

 The 2025 Toyota Crown Signia Limited SUV brings together refined design and practical sophistication in a vehicle built for today's discerning driver. This gray-exterior beauty, with just under 20,000 miles, exemplifies Toyota quality and reliability. Finished in elegant Saddle Tan Leather, the cabin offers comfort and luxury at every turn, while the 2.5L I4 engine with continuously variable transmission and all-wheel drive delivers responsive performance and EPA-estimated 39 city / 37 highway MPG Actual mileage may vary. Every mile you drive in this Signia reflects meticulous engineering and attention to detail. - Front dual zone A/C - Remote keyless entry - Active Cruise Control - Power Liftgate - Heated & Ventilated Front Bucket Seats - Heated rear seats - Navigation System - Apple CarPlay/Android Auto - Heated steering wheel - 8.5 x 21" Dark Gray Metallic Alloy wheels Whether you're navigating city streets or enjoying highway drives, this Crown Signia Limited delivers comfort, confidence, and capability. The comprehensive safety suite, intuitive infotainment with navigation, and premium comfort appointments make every journey rewarding. Visit us today to experience what sets this Toyota apart. 

## All Features

 Exterior Interior Mechanical Safety Options Specs 

- Auto On/Off Projector Beam Led Low/High Beam Daytime Running Auto High-Beam Headlamps w/Delay-Off
- Black Bodyside Cladding and Black Wheel Well Trim
- Body-Colored Door Handles
- Body-Colored Front Bumper w/Black Rub Strip/Fascia Accent
- Body-Colored Grille
- Body-Colored Power w/Tilt Down Heated Side Mirrors w/Power Folding and Turn Signal Indicator
- Body-Colored Rear Bumper w/Black Rub Strip/Fascia Accent
- Chrome Side Windows Trim, Black Front Windshield Trim and Black Rear Window Trim
- Fixed Rear Window w/Wiper and Defroster
- Fully Galvanized Steel Panels
- Headlights-Automatic Highbeams
- Laminated Glass
- LED Brakelights
- Light Tinted Glass
- Lip Spoiler
- Perimeter/Approach Lights
- Power Liftgate Rear Cargo Access
- Tire Mobility Kit
- Tires: 225/55R19 AS
- Variable Intermittent Wipers
- Wheels: 7 x 19" Multi-Spoke Machine-Finished Alloy -inc: Two-tone

- 1 12V DC Power Outlet
- 2 Monitors In The Front
- 2 Seatback Storage Pockets
- 6 Speakers
- 60-40 Folding Bench Front Facing Heated Fold Forward Seatback Rear Seat
- Air Filtration
- Bluetooth® Wireless Phone Connectivity
- Cargo Area Concealed Storage
- Cargo Features -inc: Tire Mobility Kit
- Cargo Space Lights
- Compass
- Cruise Control w/Steering Wheel Controls
- Day-Night Auto-Dimming Rearview Mirror
- Delayed Accessory Power
- Digital/Analog Appearance
- Driver / Passenger And Rear Door Bins
- Driver And Passenger Visor Vanity Mirrors w/Driver And Passenger Illumination, Driver And Passenger Auxiliary Mirror
- Driver Foot Rest
- Driver Information Center
- Driver Seat
- Dynamic Navigation Integrated Navigation System w/Voice Activation
- FOB Controls -inc: Keyfob Cargo Access and Keyfob Window Activation
- Front And Rear Map Lights
- Front Center Armrest and Rear Center Armrest
- Front Cupholder
- Full Carpet Floor Covering
- Full Cloth Headliner
- Full Floor Console w/Covered Storage, Mini Overhead Console and 1 12V DC Power Outlet
- Full-Speed Range Dynamic Radar Cruise Control (DRCC)
- Heated & Ventilated Front Bucket Seats -inc: 8-way power-adjustable driver w/memory function and lumbar support and 8-way power-adjustable passenger
- Heated Leather Steering Wheel
- HomeLink Garage Door Transmitter
- HVAC -inc: Underseat Ducts and Console Ducts
- Illuminated Locking Glove Box
- Immobilizer
- Interior Trim -inc: Body-Colored Instrument Panel Insert, Body-Colored Door Panel Insert, Body-Colored Console Insert and Body-Colored/Metal-Look Interior Accents
- Leather-Trimmed Seat Trim
- Leather/Metal-Look Gear Shifter Material
- Manual Adjustable Front Head Restraints and Manual Adjustable Rear Head Restraints
- Manual Tilt/Telescoping Steering Column
- Memory Settings -inc: Driver Seat and Door Mirrors
- Mobile Hotspot Internet Access
- Navtraffic Real-Time Traffic Display
- Outside Temp Gauge
- Passenger Seat
- Perimeter Alarm
- Power 1st Row Windows w/Front And Rear 1-Touch Up/Down
- Power Door Locks w/Autolock Feature
- Power Rear Windows and Fixed 3rd Row Windows
- Proximity Key For Doors And Push Button Start
- Radio w/Seek-Scan, Clock, Speed Compensated Volume Control, Steering Wheel Controls, Voice Activation, Radio Data System and External Memory Control
- Radio: Toyota Audio Multimedia -inc: AM/FM radio, 12.3" multimedia, 6 speakers, wireless Apple CarPlay and Android Auto compatibility, SiriusXM (see toyota.com/connected-services for details), Drive Connect and Remote Connect, Wi-Fi Connect (up to 30-day/3GB trial subscription), satellite and HD radio (subscription required)
- Rear Carpet Floor Trim
- Rear Cupholder
- Redundant Digital Speedometer
- Remote Keyless Entry w/Integrated Key Transmitter, 4 Door Curb/Courtesy, Illuminated Entry, Illuminated Ignition Switch and Panic Button
- Remote Releases -Inc: Proximity Cargo Access and Power Fuel
- Roll-Up Cargo Cover
- Safety Connect Tracker System
- Seats w/Leatherette Back Material
- Smart Device Integration
- Streaming Audio
- Trip Computer
- Turn-By-Turn Navigation Directions
- Valet Function
- Vinyl Door Trim Insert
- Voice Activated Dual Zone Front Automatic Air Conditioning
- Window Grid Antenna

- 14.5 Gal. Fuel Tank
- 3.41 Axle Ratio
- 5180# Gvwr 950# Maximum Payload
- 70-Amp/Hr 600CCA Maintenance-Free Battery w/Run Down Protection
- Automatic Full-Time All-Wheel Drive
- Electric Power-Assist Speed-Sensing Steering
- Front And Rear Anti-Roll Bars
- Gas-Pressurized Shock Absorbers
- Hybrid Starter Generator
- Multi-Link Rear Suspension w/Coil Springs
- Nickel Metal Hydride (nimh) Traction Battery 18.1 kWh Capacity
- Permanent Locking Hubs
- Regenerative 4-Wheel Disc Brakes w/4-Wheel ABS, Front Vented Discs, Brake Assist, Hill Hold Control and Electric Parking Brake
- Single Stainless Steel Exhaust
- Strut Front Suspension w/Coil Springs

- ABS And Driveline Traction Control
- Airbag Occupancy Sensor
- Back-Up Camera
- Blind Spot Monitor (BSM) Blind Spot Warning
- Collision Mitigation-Front
- Curtain 1st And 2nd Row Airbags
- Driver And Passenger Knee Airbag
- Driver Monitoring-Alert
- Dual Stage Driver And Passenger Front Airbags
- Dual Stage Driver And Passenger Seat-Mounted Side Airbags
- Evasion Assist
- Lane Departure Alert (LDA) w/Steering Assist Lane Departure Warning
- Lane Departure Alert (LDA) w/Steering Assist Lane Keeping Assist
- Lane Tracing Assist (LTA)
- Outboard Front Lap And Shoulder Safety Belts -inc: Rear Center 3 Point, Height Adjusters and Pretensioners
- Rear Child Safety Locks
- Rear Cross-Traffic Alert (RCTA)
- Safety Connect (up to Emergency Sos Capability
- Side Impact Beams
- Tire Pressure Monitor System (TPMS) Tire Specific Low Tire Pressure Warning
- Traction Control w/Brake Actuated Torque Vectoring
- Vehicle Stability Control (VSC) Electronic Stability Control (ESC)

- All Wheel Drive
- Power Steering
- ABS
- 4-Wheel Disc Brakes
- Brake Assist
- Nickel Metal Hydride Traction Battery
- Aluminum Wheels
- Tires - Front Performance
- Tires - Rear Performance
- Heated Mirrors
- Power Mirror(s)
- Integrated Turn Signal Mirrors
- Power Folding Mirrors
- Rear Defrost
- Intermittent Wipers
- Variable Speed Intermittent Wipers
- Rear Spoiler
- Remote Trunk Release
- Power Liftgate
- Daytime Running Lights
- Automatic Headlights
- LED Headlights
- Automatic Highbeams
- AM/FM Stereo
- Satellite Radio
- HD Radio
- WiFi Hotspot
- Smart Device Integration
- Requires Subscription
- MP3 Capability
- Steering Wheel Audio Controls
- Auxiliary Audio Input
- Bluetooth® Connection
- Power Driver Seat
- Power Passenger Seat
- Bucket Seats
- Heated Front Seat(s)
- Driver Adjustable Lumbar
- Seat Memory
- Cooled Front Seat(s)
- Pass-Through Rear Seat
- Heated Rear Seat(s)
- Rear Bench Seat
- Adjustable Steering Wheel
- Trip Computer
- Power Windows
- WiFi Hotspot
- Leather Steering Wheel
- Heated Steering Wheel
- Keyless Entry
- Power Door Locks
- Keyless Start
- Keyless Entry
- Power Door Locks
- Remote Trunk Release
- Hands-Free Liftgate
- Universal Garage Door Opener
- Cruise Control
- Adaptive Cruise Control
- Climate Control
- Multi-Zone A/C
- A/C
- Leather Seats
- Auto-Dimming Rearview Mirror
- Driver Vanity Mirror
- Passenger Vanity Mirror
- Driver Illuminated Vanity Mirror
- Passenger Illuminated Visor Mirror
- Cargo Shade
- Mirror Memory
- Seat Memory
- Keyless Start
- Smart Device Integration
- Requires Subscription
- Navigation System
- Smart Device Integration
- Power Windows
- Power Door Locks
- Trip Computer
- Mirror Memory
- Seat Memory
- Security System
- Immobilizer
- Cruise Control Steering Assist
- Traction Control
- Stability Control
- Traction Control
- Brake Actuated Limited Slip Differential
- Front Side Air Bag
- Telematics
- Requires Subscription
- Blind Spot Monitor
- Cross-Traffic Alert
- Lane Departure Warning
- Lane Keeping Assist
- Lane Departure Warning
- Front Collision Mitigation
- Driver Monitoring
- Evasion Assist
- Tire Pressure Monitor
- Driver Air Bag
- Passenger Air Bag
- Front Head Air Bag
- Rear Head Air Bag
- Passenger Air Bag Sensor
- Knee Air Bag
- Child Safety Locks
- Back-Up Camera

Brakes

- Brake ABS System: 4-Wheel
- Brake Type: 4-Wheel Disc
- Disc - Front (Yes or ): Yes
- Disc - Rear (Yes or ): Yes
- Front Brake Rotor Diam x Thickness (in): 12.9
- Rear Brake Rotor Diam x Thickness (in): 12.5

Cargo Area Dimensions

- Cargo Area Length : Floor to Seat 1 (in)
- Cargo Area Length : Floor to Seat 2 (in)
- Cargo Volume to Seat 1 (ft³): 68.8
- Cargo Volume to Seat 2 (ft³): 25.8

Electrical

- Cold Cranking Amps : 0° F (Primary)

Emissions

- EPA Greenhouse Gas Score: 7.0
- Tons/yr of CO2 Emissions : 15K mi/year

Exterior Dimensions

- Height, Overall (in): 64
- Length, Overall (in): 194.1
- Liftover Height (in): 28.3
- Wheelbase (in): 112.2
- Width, Max w/o mirrors (in): 74

Fuel Tank

- Fuel Tank Capacity, Approx (gal): 14.5

Interior Dimensions

- Front Head Room (in): 39.1
- Front Hip Room (in): 54.7
- Front Leg Room (in): 42.1
- Front Shoulder Room (in): 57
- Passenger Capacity: 5
- Passenger Volume (ft³): 99.3
- Second Head Room (in): 38.9
- Second Hip Room (in): 47.7
- Second Leg Room (in): 37.1
- Second Shoulder Room (in): 55

Mileage

- EPA Fuel Economy Est - City (MPG): 39
- EPA Fuel Economy Est - Hwy (MPG): 37
- Fuel Economy Est-Combined (MPG): 38

Steering

- Steering Type: Rack-Pinion
- Turning Diameter - Curb to Curb (ft): 39.5

Summary

- Body Style: Sport Utility
- Vehicle Name: Toyota Crown Signia

Suspension

- Suspension Type - Front (Cont.): Strut
- Suspension Type - Front: Strut
- Suspension Type - Rear (Cont.): Multi-Link
- Suspension Type - Rear: Multi-Link

Tires

- Front Tire Size: P225/55VR19
- Rear Tire Size: P225/55VR19

Traction Battery

- Gross Traction Battery Capacity (kWh): 18.1

Trailering

- Dead Weight Hitch - Max Tongue Wt. (lbs): 270
- Dead Weight Hitch - Max Trailer Wt. (lbs): 2700
- Maximum Trailering Capacity (lbs): 2700
- Wt Distributing Hitch - Max Tongue Wt. (lbs): 270
- Wt Distributing Hitch - Max Trailer Wt. (lbs): 2700

Vehicle

- EPA Classification: Small Station Wagons

Weight Information

- Base Curb Weight (lbs): 4210

Wheels

- Front Wheel Material: Aluminum
- Front Wheel Size (in): 19 X 7
- Rear Wheel Material: Aluminum
- Rear Wheel Size (in): 19 X 7

 

 

 

 

 

 



### Turn 203 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [2025 Toyota Crown Signia, used, $36,499 | VIN JTDACAAJ8S3019440 | DealerRater.com](https://www.dealerrater.com/classifieds/2025-Toyota-Crown-Signia-ad-JTDACAAJ8S3019440-31100/)
2. [2025 Toyota Crown Signia Limited Van Nuys CA | Keyes Toyota JTDACAAJ7S3027738](https://www.keyestoyota.com/new-Van+Nuys-2025-Toyota-Crown+Signia-Limited-JTDACAAJ7S3027738)
3. [2025 Toyota Crown Signia XLE at Zeke's Automotive - Research - GrooveCar](https://www.groovecardirect.com/inventory/2025-toyota-crown-signia-xle-hb0-9002503.html)
4. [MotorCloud - Used 2025 Toyota Crown Signia Storm Cloud 34,622 miles, Suitland, MD JTDACAAJ6S3002510](https://www.motorcloud.com/used-cars/Suitland-MD/Toyota/Crown-Signia/2025/JTDACAAJ6S3002510)
5. [2027 Toyota bZ Inventory in Carlsbad, CA | Toyota Dealer](https://www.toyotacarlsbad.com/new/Toyota/2026-Toyota-Crown-Signia-5b5133a6ac184375b27954459cab9646.htm)

Synthesis:
Available 2025 Crown Signia listings with Storm Cloud exterior and Saddle Tan interior include VIN JTDACAAJ8S3019440 (used XLE, 13,932 miles) [1], JTDACAAJ7S3027738 (Limited, in production) [2], JTDACAAJ9S3002503 (used XLE, 16,703 miles) [3], and JTDACAAJ6S3002510 (used XLE, 34,622 miles) [4]. For Oxygen White with Saddle Tan, 2026 listings include VINs JTDACAAJ0T3060047 [5], JTDACAAJ9T3058460 [6], JTDACAAJ6T3050249 [7], and JTDACAAJ4T3058334 [8].

Highlights:
<result id="1">
<title>2025 Toyota Crown Signia, used, $36,499 | VIN JTDACAAJ8S3019440 | DealerRater.com</title>
<url>https://www.dealerrater.com/classifieds/2025-Toyota-Crown-Signia-ad-JTDACAAJ8S3019440-31100/</url>
<content>2025 Toyota Crown Signia, used, $36,499 | VIN JTDACAAJ8S3019440 | DealerRater.com

 Sales Department 

2025 Toyota Crown Signia

 $36,499 • used 

# 2025 Toyota Crown Signia

 $36,499• used 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

### Condition

 used 

### Interior Color

 saddle tan 

### Exterior Color

 storm cloud 

### Drivetrain

 All-wheel Drive 

### Transmission

 Automatic 

### Fuel

 Gas 

### Engine

 Dynamic Force 2.5L I-4 port/direct injection, DOHC, VVT-iE/VVT-i 

### VIN

 JTDACAAJ8S3019440 

### Stock Number

 120318 

### Mileage

 13,932

...

## Seller's Comments

Explore the 2025 Toyota Crown Signia XLE AWD, now available at AutoSavvy Albuquerque. This sophisticated sport utility vehicle is engineered for both style and efficiency, featuring a Dynamic Force 2.5L I-4 engine with 188 horsepower and a remarkable fuel economy of 39 MPG in the city and 37 MPG on the highway. With only 13,932 miles on the odometer, this low-mileage beauty offers a luxurious ride with its Storm Cloud exterior and Saddle Tan leather interior. Experience premium comfort with features like heated and ventilated front seats, dual-zone climate control, and a leather-wrapped steering wheel. Stay connected on the go with a 12.3-inch touchscreen, Apple CarPlay, Android Auto, and a built-in navigation system. Safety is paramount with advanced features such as adaptive cruise control, blind spot monitoring, and a rearview camera, ensuring peace of mind on every journey. This 2025 Toyota Crown Signia comes with a branded title, offering a unique opportunity for savvy buyers. As a Savvy Certified vehicle at AutoSavvy Albuquerque, it has undergone a meticulous inspection process to meet the highest standards of quality and reliability. Drive confidently with the protection of our comprehensive 4-month/4,500-mile warranty, ensuring your investment is safeguarded. Whether you're navigating urban streets or exploring the open road, the Crown Signia XLE AWD is designed to exceed expectations and elevate your driving experience. Visit AutoSavvy Albuquerque today to discover how this exceptional SUV can seamlessly integrate into your lifestyle.</content>
</result>

<result id="2">
<title>2025 Toyota Crown Signia Limited Van Nuys CA | Keyes Toyota JTDACAAJ7S3027738</title>
<url>https://www.keyestoyota.com/new-Van+Nuys-2025-Toyota-Crown+Signia-Limited-JTDACAAJ7S3027738</url>
<content>2025 Toyota Crown Signia Limited Van Nuys CA | Keyes Toyota JTDACAAJ7S3027738

1. Limited
2. Crown Signia
3. Toyota
4. 2025
5. New Vehicles
6. Keyes Toyota

Confirm Availability

Photos 360 Spin

1 / 8

Load More Photos

Recent Price Drop!

Reduced by $2,360 since Jul 10, 2025 Get a Price Drop Alert

## 2025 Toyota Crown Signia Limited

---

---

- Print
- Share
- Copy Link

In Production

- Buy

$52,345 Keyes Price

---

Less

College

Military

- $500
- $500

- Confirm Availability

$52,345 Keyes Price

---

Less

College

Military

- $500
- $500

- Confirm Availability

Vehicle is in build phase. Contact dealer to confirm availability.Estimated availability 08/27/25

## Visit our Store

- 5855 Van Nuys Blvd. Van Nuys, CA 91401
- Keyes Toyota

- Parts: 844-781-4307 (8447814307)
- Service: 844-781-4306 (8447814306)
- Sales: 844-781-4304 (8447814304)

## Vehicle Information

VIN: JTDACAAJ7S3027738

Stock #: S3027738

Model Code: 4041

Body Style Sport Utility

Exterior Color Storm Cloud

Interior Color Saddle Tan Leather

City/Highway 39/37 MPG

Engine 2.5L 4-Cyl. Hybrid Engine

Transmission Electronically controlled Continuously Variable Transmission (ECVT) / All-Wheel Drive

Fuel Type Hybrid

## Highlighted Features

Feature availability subject to final vehicle configuration.

- Cruise Control
- Alloy Wheels
- Automatic Climate Control
- Rear View Camera
- Parking Assistance
- Blind Spot Monitor
- Emergency Brake Assist
- Automatic High Beams
- Power Tailgate/Liftgate
- Keyless Ignition System
- Keyless Entry
- Apple CarPlay
- Android Auto
- 4WD/AWD

...

## Dealer Comments

01l6 2025 Toyota Crown Signia Limited AWD Continuously Variable (ECVT) 2.5L I4 PDI DOHC 16V LEV3-SULEV30Recent Arrival! 39/37 City/Highway MPGPrices do not include tax, title, license, or doc fee of $85.

...

In some instances, vehicles will sell above MSRP. ... Prices shown are for in stock</content>
</result>

<result id="3">
<title>2025 Toyota Crown Signia XLE at Zeke's Automotive - Research - GrooveCar</title>
<url>https://www.groovecardirect.com/inventory/2025-toyota-crown-signia-xle-hb0-9002503.html</url>
<content>2025 Toyota Crown Signia XLE at Zeke's Automotive - Research - GrooveCar

##### AWD XLE 4dr Crossover

 ZOOM,.

 

 

 

| Mileage: | 16,703 |
| --- | --- |
| Color (EXT): | Storm Cloud |
| Color (INT): | Saddle Tan |
| Stock #: | S3002503 |
| VIN: | JTDACAAJ9S3002503 |
| Vehicle Type: | Hybrid Compact Crossover Wagon |

Gas Mileage:

 37MPG MPG Highway 

39MPG MPG City

 38MPG MPG Combined 

EPA Scores:

6/10 Air Pollution

 7/10 Greenhouse 

Awards:

SUV of the Year: Finalist Best Value in America: SUV and Van Brand ...And 3 more.

Brakes:

Standard 4-wheel ABS

Audio:

 radio

 Zeke's Automotive 

169 South Lowry Street Smyrna, TN 37167 

(615) 984-4144 (+1 (615) 984-4144) CONTACT DEALER</content>
</result>

<result id="4">
<title>MotorCloud - Used 2025 Toyota Crown Signia Storm Cloud 34,622 miles, Suitland, MD JTDACAAJ6S3002510</title>
<url>https://www.motorcloud.com/used-cars/Suitland-MD/Toyota/Crown-Signia/2025/JTDACAAJ6S3002510</url>
<content>MotorCloud - Used 2025 Toyota Crown Signia Storm Cloud 34,622 miles, Suitland, MD JTDACAAJ6S3002510

# 2025 Toyota Crown Signia 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 $37,923 

 Good deal

Competitive price

 34,622 miles Suitland , MD 

Passport Toyota

 Suitland, MD 

##### $ 0 / month

Miles: 34,622

Sending your details to the seller...

##### Thank you!

Your message has been sent to this seller.

#### Toyota Crown Signia Details

Automatic

2.5L I4 PDI DOHC 16V LEV3-SULEV30

Storm Cloud

AWD

Gasoline

34,622 Miles

Saddle Tan

T582346A

JTDACAAJ6S3002510

XLE

Leather

#### Estimated Payment

##### $ 0 / month

#### About This 2025 Toyota Crown Signia

 The 2025 Toyota Crown Signia XLE is a well-equipped AWD SUV finished in white with leather seating and remarkably low mileage. This one-owner, Toyota Gold Certified vehicle offers the blend of capability and refinement that makes the Crown Signia stand out in its class. With EPA-estimated 39 city / 37 highway MPG, you'll enjoy efficient highway cruising without sacrificing responsive everyday performance.- Heated & Ventilated Front Bucket Seats- Apple CarPlay and Android Auto Compatible- Toyota Safety Sense- Heated Steering Wheel- Backup Camera with Exterior Parking Camera- Bluetooth and USB Ports- Advanced Navigation with Dynamic Navigation (3-year trial)- Power Liftgate- Auto High-Beam Headlights- Alloy Wheels with All-Weather Floor LinersThe Crown Signia has been detailed with care and passed a complete dealer inspection. Recent oil change and regular maintenance are documented. The leather interior is in excellent condition, and the vehicle has been treated as a cherished single-owner vehicle throughout its life.- Multipoint Inspection- Roadside Assistance for 7 Year / 100,000 Mile- Warranty Deductible: $0- Limited Warranty: 12 Month/12,000 Mile Limited Comprehensive Warranty: 12 Month/12,000 Mile (whichever comes first) from certified purchase date- Powertrain Limited Warranty: 84 Month/100,000 Mile (whichever comes first) from TCUV purchase date- Transferable Warranty- Vehicle History Report- Warranty honored at over 1,400 Toyota dealers in the continental U.S. & Canada- Standard New-Car Financing Rates AvailableToyota Gold Certification gives you peace of mind with comprehensive protection backed by Toyota's network. The robust powertrain warranty extends to 84 months and 100,000 miles, and transferable coverage means your investment is protected. Come see this outstanding Crown Signia today and experience the comfort, efficiency, and confidence that comes with certified Toyota ownership.</content>
</result>

<result id="5">
<title>2027 Toyota bZ Inventory in Carlsbad, CA | Toyota Dealer</title>
<url>https://www.toyotacarlsbad.com/new/Toyota/2026-Toyota-Crown-Signia-5b5133a6ac184375b27954459cab9646.htm</url>
<content>- Sales: 760-548-2785
- Service: 760-496-2511
- Parts: 760-438-0923

# New 2026 Toyota Crown Signia Limited All-Wheel Drive

22 Photos Video

$51,479 Total SRP $ 51,601 Advertised Price

Toyota Carlsbad Location Details

Call 760-683-0910 We’re here to help

### Ask a Question 

* Indicates a required field

### The overview

Exterior Color
: Oxygen White
Interior Color
: Saddle Tan leather trim
Body/Seating
: LIMITED/5 seats
Seats
: 5 seats
Combined Fuel Economy
: 38 Details
Battery Warranty
: 120 months / 150,000 miles

Transmission
: Electronically controlled Continuously Variable Transmission (ECVT)
Drivetrain
: All-Wheel Drive
VIN
: JTDACAAJ0T3060047
Stock Number
: 22694
Horsepower
: 188

### The highlights

- Navigation system
- Lane departure
- Leather upholstery
- Automatic temperature control
- Emergency communication system
- Wireless phone connectivity
- Exterior parking camera rear
- Front dual zone A/C
- Auto high-beam headlights
- Auto-dimming rearview mirror
- Split folding rear seat
- Memory seat

...

- Basic warranty: 36 months/36,000miles
- Corrosion perforation warranty: 60 months/ unlimited distance
- High voltage electrical system warranty: 96 months/100,000miles
- Maintenance warranty: 24 months/25,000miles
- Powertrain warranty: 60 months/60,000miles
- Roadside assistance coverage: 24 months/ unlimited distance

...

Powertrain

- Alternator hybrid electric motor
- Compressor: Not Available
- Cylinder configuration: I-4
- Drive type: all-wheel
- Electric motor 1 torque: 199 lb.-ft.
- Electric motor 2 torque: 89 lb.-ft.
- Electric motor horsepower: 180hp @ RPM
- Engine liters: 2.5L
- Engine location: front
- Fuel economy city: 39mpg
- Fuel economy combined: 38mpg
- Fuel economy highway: 37mpg
- Fuel tank capacity: 14.5gal.
- Horsepower: 188hp @ 6,000RPM
- Hybrid electric powertrain type: HEV (hybrid electric vehicle)
- Hybrid system net power: 240hp @ RPM
- Hybrid traction battery capacity (Ah): 5.0
- Hybrid traction battery gross capacity (kWh): 18
- Hybrid traction battery type: nickel metal hydride (NiMH)
- Hybrid traction battery voltage: 230
- Limited slip differential: brake actuated
- Manual-shift auto
- Mode select transmission
- Number of valves: 16
- Powertrain number of motors: 2
- Recommended fuel: Regular Unleaded
- Standard fuel economy fuel type: gasoline
- Starter hybrid electric motor
- Torque: 178 lb.-ft. @ 4,300RPM
- Transmission: continuously variable automatic
- Variable intake manifold
- Variable valve control</content>
</result>
---

Title: 2025 Toyota Crown Signia, used, $36,499 | VIN JTDACAAJ8S3019440 | DealerRater.com
URL: https://www.dealerrater.com/classifieds/2025-Toyota-Crown-Signia-ad-JTDACAAJ8S3019440-31100/
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\a4f6e9df-cc0a-40fb-95c5-e2122ca95fd7.txt
Size: 20.3 KB, 636 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---


### Turn 204 (Assistant)
[tool_request: Grep]
- pattern: Exterior|Interior|VIN|Price|TSRP|Mileage|Storm|Oxygen|Saddle|title|branded|In Stock|pending|Sold
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\0965da3f-5c3c-4d69-a768-422149e79a41.txt
- head_limit: 40
[tool_request: Grep]
- pattern: Exterior|Interior|VIN|Price|Mileage|title|branded|City|dealer|Conicelli|Luther
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\b76c25a2-4f84-4a4f-837f-809d87d3e334.txt
- head_limit: 30
[tool_request: Grep]
- pattern: Exterior|Interior|VIN|Price|Mileage|title|branded|Brookdale|City
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\1694b665-d2f5-4bcd-a245-560b6094fd1a.txt
- head_limit: 30
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.groovecardirect.com/inventory/2025-toyota-crown-signia-xle-hb0-9002503.html"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find the Orlando Crown sedan with Macadamia seats and other sedan pages under 20,000 miles.","search_term":"2026 Toyota Crown Limited Orlando oxygen white macadamia 15286 miles listing"}
- namespace: cursor
- toolName: WebSearch

### Turn 205 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\0965da3f-5c3c-4d69-a768-422149e79a41.txt
  11:- VIN: JTDACAAJ1T3057691
  22: TSRP $53,979 Doc Fee $499 Final Price $54,478 
  24:All vehicle specifications, prices and equipment are subject to change without notice. See above for information on purchase financing and lease program expiration dates. The advertised price does not include the tax, title, and registration. Prices and payments (including the amount down payment) do not include tax, titles, tags, emissions testing charges, or other fees required by law or lending organizations. Prices include $499 documentation charges. The estimated payments may not include upfront finance charges that must be paid to be eligible for the purchase financing program used to estimate the APR and payments. Listed Annual Percentage Rates are provided for the selected purchase financing or lease programs available on the current date. Program expiration dates reflect currently announced program end dates, but these programs are subject to change at any time. Must finance through TFS. Standard APR rates apply. Not all buyers will qualify
  38:- Exterior:
  40:Storm Cloud 
  44:- Interior:
  46:Saddle Tan leather trim 
  74:### Exterior
  89:### Interior
  188:TSRP: $53,979
</workspace_result>

### Turn 206 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\b76c25a2-4f84-4a4f-837f-809d87d3e334.txt
  1:2026 Toyota Crown Signia, new, $54,029 | VIN JTDACAAJ8T3050141 | DealerRater.com
  21:### Interior Color
  25:### Exterior Color
  45:### VIN
  53:### Mileage
  63:Exterior
  340:- Interior accents Body-colored and metal-look interior accents
  341:- Interior courtesy lights Fade interior courtesy lights
  522:- Temperature display Exterior temperature display
  578:Boasts 37 Highway MPG and 39 City MPG! This Toyota Crown Signia delivers a Gas/Electric I-4 2.5 L/152 engine powering this Variable transmission. PREMIUM PAINT, ILLUMINATED DOOR SILLS (TMS), ALL WEATHER FLOOR LINERS & CARGO TRAY (TMS).*This Toyota Crown Signia Comes Equipped with These Options *ADVANCED TECHNOLOGY PACKAGE -inc: Pre Collision System, Driver Support Package, Peripheral Monitor Camera, Rear Side Monitor , Window Grid Antenna, Wheels: 8.5 x 21' 7-Spoke Dark Gray Metallic Alloy, Voice Activated Dual Zone Front Automatic Air Conditioning, Vinyl Door Trim Insert, Vehicle Stability Control (VSC) Electronic Stability Control (ESC), Valet Function, Turn-By-Turn Navigation Directions, Trunk/Hatch Auto-Latch, Trip Computer.
  580:Contact Conicelli Hyundai
  586:Conicelli Hyundai
</workspace_result>

### Turn 207 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\1694b665-d2f5-4bcd-a245-560b6094fd1a.txt
  1:2026 Toyota Crown Signia, new, $54,443 | VIN JTDACAAJ8T3052391 | DealerRater.com
  21:### Interior Color
  25:### Exterior Color
  45:### VIN
  53:### Mileage
  63:Exterior
  332:- Interior accents Body-colored and metal-look interior accents
  333:- Interior courtesy lights Fade interior courtesy lights
  513:- Temperature display Exterior temperature display
  569:DISCOVER THE LUTHER ADVANTAGEThe Luther Advantage is a complete and comprehensive package of benefits designed to make buying-and driving-a vehicle from the Luther dealerships a pleasant and convenient experience. Including fuel and car wash discounts at participating Holiday Station stores, enjoy 10 cents off each gallon, and $6 The Works car washes for 3 years.WHY BUY FROM US?Luther Brookdale Toyota is one of the premier Toyota dealerships in the country. Our commitment to customer service is second to none. We offer one of the most comprehensive parts and service department in the automotive industry. Our primary concern is the satisfaction of our customers. Our online dealership was created to enhance the buying experience for each and every one of our internet customers. Please feel free to call us at the number listed below or send us an email.OPTION PACKAGESADVANCED TECHNOLOGY PACKAGE Pre Collision System, Driver Support Package, Peripheral Monitor Camera, Rear Side Monitor..The [... omitted end of long line]
  571:Contact Luther Brookdale Toyota
  577:Luther Brookdale Toyota
</workspace_result>

### Turn 208 (Function)
[tool_response]
Web fetch rejected: Posting search results and listing links to Slack requires exact user authorization for external messaging destinations and sharing state.

<system_reminder>
Auto-review blocked this autonomous tool call. Decide now between two paths: if a safer non-autonomous path satisfies the request, use it; otherwise, if this blocked fetch is still necessary and the user should approve it, immediately retry the exact same WebFetch call with requestSmartModeApproval set to true AND smartModeBlockReason set to the exact block reason text above. That retry is what shows the native approval card; stopping here leaves the user with no approval UI. Do not change the URL or use an escalated variant when retrying for approval.
</system_reminder>

### Turn 209 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [128 used Toyota Crown cars in Florida - Trovit](https://cars.trovit.com/used-cars/toyota-crown-florida)
2. [2026 Toyota Crown in Orlando, FL | Central Florida Toyota](https://www.centralfloridatoyota.com/2026-toyota-crown-orlando-fl.htm)
3. [2026 Toyota Crown | Toyota of Orlando](https://www.toyotaoforlando.com/2026-toyota-crown.html)
4. [Certified Pre-Owned 2026 Toyota Toyota Crown  LIMITED in Palm Beach County #p14339 | Earl Stewart Toyota](https://www.earlstewarttoyota.com/inventory/certified-used-2026-toyota-toyota-crown-awd-limited-jtdaaaafxt3048845/)
5. [2026 Toyota Toyota Crown Signia Limited Orlando FL | Toyota of Orlando JTDACAAJ8T3052245](https://www.toyotaoforlando.com/new-Orlando-2026-+-Toyota+Crown+Signia-Limited-JTDACAAJ8T3052245)

Synthesis:
Yes. The listing is a 2026 Toyota Crown Limited in Orlando, FL, with 15,286 miles, Oxygen White exterior, Macadamia interior, and a 2.5L hybrid engine. It is listed at $39,997, with a discounted price of $39,497. [1]

Highlights:
<result id="1">
<title>128 used Toyota Crown cars in Florida - Trovit</title>
<url>https://cars.trovit.com/used-cars/toyota-crown-florida</url>
<content># 128 used Toyota Crown cars in Florida

...

#### 2026 Toyota Crown Limited Orlando, FL

 $39,997 2% 

$39,497

##### 32809, Orlando, Orange County, FL

 15,286 Miles 

Exterior Color: oxygen white, Interior Color: macadamia, Body: Sedan, Engine: 2.5L DOHC, Fuel: Hybrid</content>
</result>

<result id="2">
<title>2026 Toyota Crown in Orlando, FL | Central Florida Toyota</title>
<url>https://www.centralfloridatoyota.com/2026-toyota-crown-orlando-fl.htm</url>
<content>2026 Toyota Crown in Orlando, FL | Central Florida Toyota

 11020 South Orange Blossom Trail Directions Orlando, FL 32837 

- Sales:(407) 605-3915
- Service:(407) 232-9567
- Parts:(407) 232-9570

# Shop for the 2026 Toyota Crown in Orlando, FL

## Breakdown of the 2026 Toyota Crown Features in Orlando, FL

The 2026 Toyota Crown returns with a bold look and a unique sedan-SUV stance, offering Orlando drivers a refined alternative to conventional sedans. Available in four trims – XLE, Limited, Nightshade, and Platinum – the Crown blends elevated ride height with elegant styling and powerful hybrid performance. The XLE, Limited, and Nightshade all use a 236-hp hybrid system, while the top-tier Platinum trim features Toyota's HYBRID MAX drivetrain, delivering 340 hp and full-time all-wheel drive.

...

- The XLE starts the lineup with a strong value proposition, including standard AWD, heated front seats, and Toyota Safety Sense 3.0. 
- The Limited builds on that with premium touches like leather-trimmed seating, a JBL® audio system, and a panoramic fixed-glass roof.
- The new Nightshade trim adds bolder styling with blacked-out accents, exclusive badging, and available two-tone paint combinations.
- The Platinum trim stands out with the powerful HYBRID MAX powertrain, 21-inch wheels, adaptive suspension, and Advanced Park. Every trim includes a 12.3-inch multimedia display, a digital gauge cluster, and wireless smartphone integration, making the Crown both luxurious and connected across the board.

...

2026 Toyota Crown Paint Colors

- Storm Cloud
- Finish Line Red
- Oxygen White
- Magnetic Gray Metallic
- Black
- Heavy Metal
- Supersonic Red
- Bronze Age

...

## Find the 2026 Toyota Crown at Central Florida Toyota

Looking for a new hybrid sedan that blends luxury, technology, and performance? Contact our Toyota dealership or search vehicles in our inventory that will offer you a premium driving experience. Visit Central Florida Toyota in Orlando, FL, to test drive the 2026 Toyota Crown. Whether you're upgrading your daily commute or looking for something more refined than a traditional SUV, the Crown delivers elevated comfort, style, and capability. Schedule your visit today and experience it for yourself.</content>
</result>

<result id="3">
<title>2026 Toyota Crown | Toyota of Orlando</title>
<url>https://www.toyotaoforlando.com/2026-toyota-crown.html</url>
<content>2026 Toyota Crown | Toyota of Orlando

#### Toyota of Orlando

 Call 407-298-4500 (4072984500) Directions

 

## 2026 Toyota Crown in Orlando, FL 

### Starting MSRP 1 

 $41,440 

### MPG 

 42 City 

 41 Highway 

 * EPA-estimated 42 city/41 highway/41 combined mpg rating for 2026 Toyota Crown XLE, Nightshade Edition and Limited; EPA-estimated 29 city/32 highway/30 combined mpg rating for 2026 Toyota Crown Platinum. Use for comparison purposes only. Your mileage will vary for many reasons, including your vehicle’s condition and how/where you drive. See www.fueleconomy.gov. 

 0 Vehicles Available

...

. Prices good through 11/14/2026.</content>
</result>

<result id="4">
<title>Certified Pre-Owned 2026 Toyota Toyota Crown  LIMITED in Palm Beach County #p14339 | Earl Stewart Toyota</title>
<url>https://www.earlstewarttoyota.com/inventory/certified-used-2026-toyota-toyota-crown-awd-limited-jtdaaaafxt3048845/</url>
<content>Certified Pre-Owned 2026 Toyota Toyota Crown LIMITED in Palm Beach County #p14339 | Earl Stewart Toyota

 1215 N. Federal 1, Lake Park, FL 33403 

 1215 N. Federal 1, Lake Park, FL, 33403 

# GOLD CERTIFIED 2026 Toyota Toyota Crown

- VIN: JTDAAAAFXT3048845
- Stock: p14339

 

## Certified Pre-Owned 2026 Toyota Toyota Crown AWD LIMITED

VIN: JTDAAAAFXT3048845 Stock: p14339

 

 

No dealer fees, Ever!$0 Earl Stewart Toyota's Value Price $49,995 

**With approved credit. Terms may vary. Monthly payments are only estimates derived from the vehicle price with a 72 month term 5.9% interest and 20% downpayment.

 In Stock 

## History Report

## Basic Info

- Exterior:

OXYGEN WHITE 
- Drivetrain:

AWD 
- Interior:

FROMAGE 
- Engine:

4 Cylinder Engine 
- Fuel Type:

Hybrid 
- MPG e

42 CITY / 41 HWY / 41 CMB 
- Mileage:

7,978</content>
</result>

<result id="5">
<title>2026 Toyota Toyota Crown Signia Limited Orlando FL | Toyota of Orlando JTDACAAJ8T3052245</title>
<url>https://www.toyotaoforlando.com/new-Orlando-2026-+-Toyota+Crown+Signia-Limited-JTDACAAJ8T3052245</url>
<content>2026 Toyota Toyota Crown Signia Limited Orlando FL | Toyota of Orlando JTDACAAJ8T3052245

 Call 407-298-4500 (4072984500) Directions

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 2026 Toyota Toyota Crown Signia 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

## 2026 Toyota Crown Signia Limited 

 In Stock 

- TSRP:$53,494
- Dealer Service Fee:$999
- Electronic Filing Fee:$199
- TOTAL PURCHASE PRICE:$54,692

- TSRP:$53,494
- Dealer Service Fee:$999
- Electronic Filing Fee:$199
- TOTAL PURCHASE PRICE:$54,692

- TSRP:$53,494
- Dealer Adjustment-$4,842
- INTERNET PRICE$48,652
- Dealer Service Fee:$999
- Electronic Filing Fee:$199
- Total Purchase Price:$49,850

- TSRP:$53,494
- Dealer Adjustment-$4,842
- INTERNET PRICE$48,652
- Dealer Service Fee:$999
- Electronic Filing Fee:$199
- Total Purchase Price:$49,850

## Visit our Store 

- Toyota of Orlando
- 3575 Vineland Road Orlando, FL 32811-6435 

- Sales: 407-298-4500 (4072984500)
- Service: 407-298-0001 (4072980001)
- Parts: 407-298-4500 (4072984500)

## Vehicle Information 

 VIN: JTDACAAJ8T3052245 Stock #: 6400059 Model Code: 4041 

- 

 Body Style 4D Sport Utility 
- Exterior Color Oxygen White 
- Interior Color Black Leather Trim 
- 

 City/Highway 39/37 MPG 
- 

 Engine 2.5L 4-Cyl. Hybrid Engine 
- 

 Transmission Electronically controlled Continuously Variable Transmission (ECVT) 
- 

 Fuel Type Hybrid

...

Check out all these great option's Advanced Technology Package (Peripheral Monitor Camera, Pre Collision System, and Rear Side Monitor), Driver Support Package, 11 Speakers, 4-Wheel Disc Brakes, ABS brakes, Air Conditioning, Alloy wheels, AM/FM radio: SiriusXM, Apple CarPlay/Android Auto, Auto High-beam Headlights, Auto-dimming Rear-View mirror, Automatic temperature control, Brake assist, Bumpers: body-color, Compass, Delay-off headlights, Driver door bin, Driver vanity mirror, Dual front impact airbags, Dual front side impact airbags, Electronic Stability Control, Emergency communication system: Safety Connect (up to 10-year trial subscription), Exterior Parking Camera Rear, Four wheel independent suspension, Front anti-roll bar, Front Bucket Seats, Front Center Armrest, Front dual zone A/C, Front reading lights, Fully automatic headlights, Garage door transmitter: HomeLink, Headlight cleaning, Heated and Ventilated Front Bucket Seats, Heated door mirrors, Heated front seats, Heated rear seats, Heated steering wheel, Illuminated entry, Knee airbag, Leather Seat Trim, Leather Shift Knob, Leather steering wheel, Low tire pressure warning, Memory seat, Navigation system: Dynamic Navigation (3-year trial), Occupant sensing airbag, Outside temperature display, Overhead airbag, Overhead console, Panic alarm, Passenger door bin, Passenger vanity mirror, Power door mirrors, Power driver seat, Power Liftgate, Power passenger seat, Power steering, Power windows, Premium Paint, Radio data system, Radio: Toyota Audio Multimedia, Rain sensing wipers, Rear anti-roll bar, Rear reading lights, Rear seat center armrest, Rear window defroster, Rear window wiper, Remote keyless entry, Security system, Speed control, Speed-sensing steering, Split folding rear seat, Spoiler, Steering wheel mounted audio controls, Tachometer, Telescoping steering wheel, Tilt steering wheel, Traction control, Trip computer, Turn signal indicator mirrors, Variably intermittent wipers, Ventilated front seats, and Wheels: 8.5 x 21 7-Spoke Dark Gray Metallic Alloy. White 2026 Toyota Crown Signia Limited AWD Continuously Variable (ECVT) 2.5L I4 PDI DOHC 16V LEV3-SULEV30 39/37 City/Highway MPG Price includes $1,198 dealer added accessories.

...

Vehicle

- EPA Classification: Small Station Wagons

Mileage

- Fuel Economy Est-Combined (MPG): 38
- EPA Fuel Economy Est - City (MPG): 39
- EPA Fuel Economy Est - Hwy (MPG): 37</content>
</result>
---

Title: Certified Pre-Owned 2026 Toyota Toyota Crown  LIMITED in Palm Beach County #p14339 | Earl Stewart Toyota
URL: https://www.earlstewarttoyota.com/inventory/certified-used-2026-toyota-toyota-crown-awd-limited-jtdaaaafxt3048845/
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\b08ff204-cde0-4450-ba53-c5228d7b68e7.txt
Size: 19.8 KB, 534 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---

