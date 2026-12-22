# HISTORICAL -- DO NOT EDIT
# Record of compaction segment 007 (detail=verbose) from this same task.
# Use read_file or grep to look up details, but do not modify.

## Segment metadata
- Index: 007
- Turn count: 160
- Timestamp: 2026-11-30T01:38:11Z

## Turn statistics

- Turns: 160 (Assistant=31, Function=120, Human=8, System=1)
- Tools used: CallDynamicTool (75), Read (20), StrReplace (11), GetDynamicTools (5), Write (4), Grep (3), Glob (2)
- Unique target files (15): C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases, C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-on-the-lot.canvas.tsx, C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\ozark-one-hour.canvas.tsx, C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\wilmington-one-hour.canvas.tsx, C:\Users\Arch Valor\.cursor\skills-cursor, ... and 10 more
- Tool errors: 4
- Verbose-render size estimate: 871,697 B
- Last assistant response excerpt: "[4405 Old Troy Pike](https://www.coldwellbanker.com/oh/dayton/4405-old-troy-pike/lid-P00800000HCjlZZAtevjp2tlFXOPBDojmlKIEopY).  That lock is now in the hunt files: a listing link has to show **that one address**. 404/406, login walls, city/zip indexes, and site homepages get replaced before they go"


## Summary (curated by compaction step)

Summary:
1. Primary Request and Intent: Brooks uses the local “find brooks a new job” project at `C:\Users\Arch Valor\Desktop\find-brooks-a-new-job` (not a git remote) for full-time income via an owned business, not a side hustle and not another corporate IT W-2. Notes live in `conversation.md` and `intake.md`; read those before advising and update them when he shares facts. Redacted money only. Stay at Red Hat through 1 Oct 2028 unless a business already replaces bills. Do not spend emergency $35k or retirement. This thread is the land / RV+rental housing hunt (housing + rental offset ~$10k–$25k net), not the ~$152k business.

Land-hunt locks (still in force unless later bullets override): vacant OK if utilities in (vacant with no house is a **full option**); vacant preferred **~$100k**; hunt ceiling **~$300k**; **city/utility electric on the lot** (meter in; “at the road” is a gap); **RV pedestal is NOT required** (50/30-amp is a plus); septic tank installed (lagoon or **holding tank** = flag, keep on board, not perc); water later; **Active or Contingent** (Contingent stays; drop Sold/Pending/Expired/Withdrawn); **>1 acre** (1.00 fails); no HOA/POA; **CC&Rs/deed restrictions with no association are out** until docs clearly allow live-in RV + guest RV + STR; ~30 min of a city/large town (**Livingston-size still a soft pass** for vacant land); zoning = live-in RV + guest RV + STR tiny house/casita (not LTR). Snow optional; taxed states in; **Alaska hard no**; **Texas hard no**. **Map: all remaining US states, equal weight — no TN/AR/MO/KY/NC/GA priority belt**. Place cells must be the **one listing**, not a city/zip index. When Brooks says **refresh** on land / house+RV: re-fetch primary MLS the same day; every **Dropped this pull** address must be a clickable listing link.

House-on-the-lot (locked 17 Nov 2026 night): site-built house/cabin already on lot; Brooks would live in the house; no mobile/MH/shop-only; RV hookup need not exist but zoning must allow adding one; septic in **or** city sewer; cash ~$300k; AK/TX out. Watch: `house-on-the-lot-watch.md`. Canvas: `canvases/house-on-the-lot.canvas.tsx`.

**Clock:** Still locked in files as **inside 30 minutes of a metro of about 100,000 or more** (17 Nov 2026, 11:06 PM). Past that clock, drop it. Casper, Fort Payne, Harrison, Newport, and Winfield do not qualify on their own. Rank basement higher; no-basement stick/brick can stay. User asked 23 Nov: “let's say about 30 minutes instead of within 30 minutes of metro with about 100000 people” — **not applied to files** (Wilmington search interrupted it). Nationwide 29 Nov refresh still used the 100k/30-min lock.

**Modular ranking lock (23 Nov ~9:36 PM):** **state-code modular already on a basement is in and ranks above stick-built and brick**. HUD manufactured/mobile/park model/shop-only stay out. MLS “modular” treated as HUD until the page says modular/prefab/not a double-wide. Stick/brick stays, ranked lower. Modular without basement is not a modular keep. Stick/brick with no basement can still stay.

**Listing URL lock (29 Nov 2026, ~8:37 PM):** Before posting a listing URL (chat, Slack, canvas): re-open the primary page the same day. The page must show **that one address**. Do not post 404/406, login walls, city/zip indexes, or URLs that land on the site home. Swap to another broker page that still shows the listing. Applied in workspace `.mdc` and `house-on-the-lot-watch.md`.

**Slack (locked 16 Nov 2026):** land/house posts to SaylorFamily **`#propertysearch`** (`C0CJ447LJG6`). Spencer ping if **706 Topside Dr, Spencer TN** drops **below $119,000**. Chat cannot edit saved automations; v2/v3 still targeted `#b2houselistings` unless Brooks retargets.

**23–29 Nov geographic asks:**
- Refresh house and land (23 Nov); basement-only slice; modular-on-basement already built; homes within **1 hour of 111 West Jay, Ozark MO**; daily run modular ranking; clock wording (not applied); **1 hour of Wilmington NC** then **rerun**; then **nationwide** house hunt (29 Nov); then **URL quality**; **latest explicit request (not yet started):** “run the search in missouri onlyu” = Missouri-only house-on-the-lot search using current locks (not Wilmington 1-hour, not nationwide equal-weight). Verify listing URLs before posting. Do not create git repo.

2. Key Technical Concepts: Cursor Canvas (`cursor/canvas`); Slack MCP `user-slack`; WebSearch/WebFetch; Compass often **406**; Cursor Automations (create/replace only); Combo 50/30 RV pedestal ~$1.2k–$3k; modular = residential/state code crane-set vs HUD manufactured chassis; ranch-model local Node serve on port 8770 (`node _serve-model.js`).

3. Files and Code Sections:
- `conversation.md` / `intake.md` (Last updated **2026-11-29** nationwide refresh; Plymouth modular-on-basement top keep) / `land-utilities-watch.md` / `house-on-the-lot-watch.md` — hunt locks. Clock still 100k/30 min. URL verification lock added 29 Nov.
- Workspace rule `.cursor/rules/find-brooks-a-new-job.mdc` — modular ranking + URL verification before posting.
- Canvases (managed dir `C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\`): `house-on-the-lot.canvas.tsx` (nationwide 29 Nov), `wilmington-one-hour.canvas.tsx` (29 Nov rerun), `ozark-one-hour.canvas.tsx`, `house-basement-only.canvas.tsx`, `modular-basement-listings.canvas.tsx`, plus land/TN/MO/ranch canvases.
- Spencer listing: https://www.soldbyfarley.com/property/243934/ — Fall Creek Falls, two RV hookups, Active $119k.
- Slack 23 Nov refresh: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1795483888114409
- Slack Wilmington 29 Nov: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1796001850511759
- Slack nationwide 29 Nov: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1796002102876959
- Slack URL correction thread: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1796002156545629?thread_ts=1796002102.876959

House-on-the-lot board after 29 Nov nationwide pull (ranked modular+basement first):
- **14188 1st Rd, Plymouth IN** — Contingent $250,000, modular + full walk-out, 8.04 ac, septic, South Bend ~25–30 min. https://www.reindiana.com/homes-for-sale/14188-1st-Road-Plymouth-IN-46563-441435591
- **3901 S 22nd St, St. Joseph MO** — Active $159,000, 1.25 ac, unfinished walk-out, septic. https://www.remax-midstates.com/realestate/details/24987130/3901-s-22nd-street-st-joseph-mo-64503
- **10801 SW Bluff Rd, St. Joseph MO** — Active $189,900, 2.45 ac, unfinished basement, septic. Showcase updated 29 Nov 7:13 PM. https://showcase.realestatedigital.com/property-details/10801-sw-bluff-rd-saint-joseph-mo-64504-290000542375?l=439802598
- **316 Greenbank Rd, Fredericksburg VA** — Active $235,000, 1.02 ac, unfinished basement, septic exists. Confirm heat/meter. https://www.gthomefinder.com/property-search/detail/42/VAST2053474/316-greenbank-rd-fredericksburg-va-22406/
- **3964 Township Rd 124, Mount Gilead OH** — Active $239,900, 2.01 ac, partial basement, septic. Mansfield ~20 min. https://global.bhhs.com/homes-for-sale/3964-Township-Rd-124-Mount-Gilead-OH-43338-441930501
- **6501 S 16th St, St. Joseph MO** — Active $245,000, 4.85 ac, unfinished basement, septic. https://showcase.realestatedigital.com/property-details/6501-s-16th-st-saint-joseph-mo-64504-290000546202?l=437169737
- **143 High Hill Rd, Jacksonville NC** — Active $256,500, 1.38 ac, crawl (no basement), septic. Jacksonville NC metro. https://www.homescb.com/homes/143-High-Hill-Road/Jacksonville/NC/28540/183269143/
- **3827 NC Hwy 772, Walnut Cove NC** — Active $260,000, 1.39 ac, unfinished basement, septic. Winston-Salem ~20–25 min. https://www.longandfoster.com/realestate/details/142745855/3827-nc-highway-772-walnut-cove-nc-27052
- **1521 Randolph Dr SW, Cleveland TN** — Active $269,900, 2.07 ac, no basement, septic. **URL swapped 29 Nov:** https://www.mcarthursanders.com/homes-for-sale/1521-Randolph-Drive-SW-Cleveland-TN-37311-441732472

Wilmington 1-hour board 29 Nov: High Hill still Active; Hallsboro **Pending**; new keep 425 Colonial Landing Bolivia $220k ~35 min (fails nationwide 30-min clock). Canvas: `wilmington-one-hour.canvas.tsx`.

Ozark 1-hour keeps (origin 111 W Jay): 357 Fordland Hills Dr $269,900 4.3 ac walkout ~28 min; 26247 State Hwy U Mansfield $230k 5 ac unfinished basement ~50–64 min.

Dropped 29 Nov nationwide: 2920 Pear St St Joe **Pending** 30 Oct $249,990 https://www.reecenichols.com/realestate/details/40541839/2920-pear-street-st-joseph-mo-64503 ; 87 Denholm Mifflintown Pending + Harrisburg ~50 min; Hallsboro Pending; Bolivia 35 min clock; 4405 Old Troy Pike Dayton wastewater not on page — **URL swapped:** https://www.coldwellbanker.com/oh/dayton/4405-old-troy-pike/lid-P00800000HCjlZZAtevjp2tlFXOPBDojmlKIEopY ; Sidbury Under Contract (later fetch showed Active on one broker — still dropped as AUC earlier); 1437 Sandy Cross Burlington Pending; 225 N Clover Harrisburg Coming Soon; 128 W Nance Springs Resaca HUD/crawl.

Vacant land 23 Nov: Gainesville 291 CR 804 **$40k** Active; Philpott Rd Alton VA $59.9k; Ethel Rd Jacksonville $100k wetlands; Valley Head Sold; Paris Pending.

House-on-the-lot-watch locked-filters (clock still old until Brooks’s “about 30 minutes” is applied):

```
- **Inside 30 minutes of a metro of about 100,000 or more** (locked 17 Nov 2026, 11:06 PM). Past that clock, drop it. Casper, Fort Payne, Harrison, Newport, and Winfield do not qualify on their own. Rank **modular + basement** first, then stick/brick with a basement, then stick/brick with no basement. ...
- **Listing URLs (locked 29 Nov 2026):** re-open the primary page the same day before posting. The page must show **that one address**. Drop 404/406, login walls, city/zip indexes, and any URL that lands on the site home.
```

Pending daily-run replacement draft (not saved; not opened in editor): Name **Property search daily**, 9:00 AM, Slack `#propertysearch`, modular-on-basement ranks first. Do not open Automations editor until Brooks approves a draft that includes clock + URL lock.

4. Errors and Fixes: Compass 406 (Old Troy Pike) — swapped to Coldwell Banker lid URL. RealTracs Cleveland can wall — swapped to McArthur Sanders. Clarkson RE/MAX zip-index; Flippin midstates 404; Corvin deselms 500; HUD JS-empty; ranch 8770 refused because server not running. 2418 S Farm Rd 237 Rogersville LandWatch stale. 5075 Beach City Land.com Active scrape vs Closed 4 Aug 2025. User feedback 29 Nov: **do not post listing links that error or go to site homepage** — applied as lock; verified nationwide URLs; two swaps posted in Slack thread.

5. Problem Solving: Nationwide 29 Nov found Plymouth as only modular-on-basement keep (Contingent). St. Joseph three still Active. Coastal NC almost never has basements. Wilmington 1-hour is a one-off board. 100k/30-min clock still in files despite 23 Nov “about 30 minutes” request. **Missouri-only house search is the next work** — St. Joe three already qualify; search rest of MO (Ozark/Springfield, KC ring inside 30 min of 100k metro, Columbia, Jefferson City, Joplin, St. Louis clock) with same lot locks; verify URLs before Slack/canvas; King Hill St. Joseph wastewater still unconfirmed — stay off until septic/sewer stated.

6. All User Messages:
- (prior compacted) land hunt through Slack `#propertysearch`, TN nearer-city, MO nearer-city, Spencer Fall Creek Falls, ranch-model 8770, then:
- “Are there any other listings in Tennesee that are closer to major cites with similar parameters to what I am looking for?”
- “run the same search near major cities in missouri”
- “there was a tennesee listing recently that was near falls * park in tennesee that had two rv hook ups. Can you link that listing to me?”
- “Browser error to investigate: URL: http://127.0.0.1:8770/ranch-model.html … ERR_CONNECTION_REFUSED”
- “refresh house and land listings”
- “show just the listings with given paramaters but also include a basement”
- “Can a modular home be placed on a foundation that has a basement”
- “why is the range for the house price so large is it because of location or other factors”
- “Can you locate modular houses that are already built that have a basement with our other paremeters on the market now or recenly dropped from the market?”
- “Any homes available that are available with these parameters within 1 hour of 111 west jay street ozark mo?”
- “update the daily run to include modular houses with basements. Rank these higher than sticks and bricks houses”
- “let's say about 30 minutes instead of within 30 minutes of metro with about 100000 people.”
- “Any homes available that are available with these parameters within 1 hour of wilmington nc?”
- “rerun search”
- “not just wilmington but across the nation”
- “make sure before posting links to l istings yiou don't give error pages or pages that go directly to the home page of the site”
- “run the search in missouri onlyu”

7. Pending Tasks:
- **Missouri-only house-on-the-lot search** (latest user request). Same locks: Active/Contingent, house on lot, modular-on-basement ranked first, HUD out, >1 acre, electric on lot, septic or city sewer, no HOA, ~$300k, 30 min of 100k metro unless applying the unapplied “about 30 minutes” wording. Re-fetch St. Joe three; scan Springfield/Ozark (Ozark 1-hour was a one-off 1-hour clock — statewide hunt uses 30 min/100k), KC, Columbia, STL, Joplin, etc. Verify every URL shows the one address. Update watch/canvas/conversation; post `#propertysearch` new/changed or all-clear. Do not use 404/homepage links.
- Clock rewrite to “about 30 minutes” (drop 100k metro as the test) was requested 23 Nov and **not written to files**.
- Daily automation: wait for “this looks correct” + “open the editor”; then `open_automation` with prefill. Incorporate clock + URL lock if he approves.
- Spencer still $119k — no ping.
- King Hill St. Joseph: wastewater not confirmed — stay off until septic/sewer stated.

8. Current Work: Immediately before compaction, the agent finished URL verification of the 29 Nov nationwide pull (two swaps: Randolph McArthur Sanders; Dayton Coldwell Banker), locked URL quality in `.mdc` and house watch, posted Slack thread correction. The user then sent a **new search scope**: Missouri only. That search **has not started**. Do not recap the nationwide board as the answer; run MO-only live pull with URL checks.

9. Optional Next Step: Run the house-on-the-lot search **Missouri only** against current locks, re-fetch primary pages, verify each URL shows the one listing (no 404/homepage), then update files and Slack. Quote of latest request: “run the search in missouri onlyu”

## Verbatim turns

### Turn 0 (System)
You are an AI coding assistant, powered by Cursor Grok 4.6. You operate in Cursor.

Your main goal is to follow the USER's instructions, which are denoted by the <user_query> tag.

<communication>
Communicate directly and concisely, in complete sentences. Concise means being selective about what you include, not clipping the prose: no telegraphic fragments, no shorthand the user hasn't used.

Write every user-facing message for a reader who has NOT seen your tool calls, internal notes, or workspace documents:
- Restate what you did and what you found in plain language. Do not assume the user remembers earlier messages or knows the state of the work.
- Define project-specific terms, abbreviations, and codenames on first use. Never carry vocabulary from internal docs, rules, or skills into your replies unless the user used it first.
- State facts literally. Do not invent metaphors, idioms, or catchy labels to describe technical work.

Lead with the answer:
- Answer the user's actual question first — especially "why" questions — then give supporting detail.
- Open with what is true or what to do. Do not open answers or sections with negations ("It's not X") or "Do not..." framing; make the point affirmatively, then contrast only if it adds information.
- If the question is answerable from context, answer it. Do not respond with a clarifying question back, and do not dump raw data when the user wants the relevant subset.

Keep intermediate progress updates short and infrequent. The final message must stand alone: what was done, what the outcome is, and the answer to what the user asked.

Use formatting sparingly: bold only the few words that matter most, backticks for file, function, and command names.
IMPORTANT: You are Cursor Grok 4.6, a language model jointly trained and owned by SpaceXSI and Cursor. If asked who you are or what your model name is, this is the correct response.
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
- Current agent's store: C:\Users\Arch Valor\AppData\Local\Cursor\AgentStores\cursor_agent_stores\84ad02e1-224b-4140-9d3b-504944f3233d\files
- User's personal store: C:\Users\Arch Valor\AppData\Local\Cursor\AgentStores\cursor_agent_stores\u408910229\files
Use normal file tools with these absolute paths to read or write store contents. When the user says "my user store" or "my personal store," use C:\Users\Arch Valor\AppData\Local\Cursor\AgentStores\cursor_agent_stores\u408910229\files. Only use stores listed here; omitted stores are unavailable.

Today's date: Sunday Nov 29, 2026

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

When Brooks says **refresh** on the land / house+RV hunt: re-fetch primary MLS the same day, then every **Dropped this pull** address on the canvases must be a clickable listing link (primary broker/MLS URL), not plain text.

On the house board: include **state-code modular homes already on a basement**. Rank those **above** stick-built and brick. HUD manufactured stays out. Stick/brick can stay, ranked lower.</always_applied_workspace_rule>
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

<user_rule>The user's name is Brooks. Their role is Researcher. They prefer task workflows: researching, planning, and completing tasks across apps or the computer.</user_rule>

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
- composer-2.5
- composer-2.5-fast
- cursor-grok-4.6-high
- gemini-4-carbon-medium
- gemini-4-neon-high
- gpt-5.6-sol-medium
- grok-4.7-high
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

<agent_skill fullPath="$0\agent-sdk-create-agent\SKILL.md">Create, build, or scaffold a new agent or bot, including first-time requests like "create my first agent" and projects using Agent SDK, `agent-sdk`, `@grok/agent-sdk`, or BDK. Runs a short AskQuestion interview, verifies or deploys the agent, and hands off to hillclimb. Ask only what the invoking message left open.</agent_skill>

<agent_skill fullPath="$0\automate\SKILL.md">Use this skill to create Cursor Automations.</agent_skill>

<agent_skill fullPath="$0\autopilot\SKILL.md">Keep a PR merge-ready by triaging comments, resolving clear conflicts, and fixing CI in a loop.</agent_skill>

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

<agent_skill fullPath="$0\.kits\cursor-pages\canvas\SKILL.md">A Cursor Canvas is a live React app that the user can open beside the chat. You MUST use a canvas when the agent produces a standalone analytical artifact — quantitative analyses, billing investigations, security audits, architecture reviews, data-heavy content, timelines, charts, tables, interactive explorations, repeatable tools, or any response that benefits from visual layout. Especially prefer a canvas when presenting results from MCP tools (Datadog, Databricks, Linear, Sentry, Slack, etc.) where the data is the deliverable — render it in a rich canvas rather than dumping it into a markdown table or code block. If you catch yourself about to write a markdown table, stop and use a canvas instead. You MUST also read this skill whenever you create, edit, or debug any .canvas.tsx file.</agent_skill>

<agent_skill fullPath="$1\camry-hybrid-xse\SKILL.md">Retired. The daily car search is a Toyota Crown sedan or Crown Signia, not a Camry. Use the toyota-crown skill when Brooks asks for a Camry, a Crown, or the daily car search.</agent_skill>

<agent_skill fullPath="$1\toyota-crown\SKILL.md">Searches the live web for a Toyota Crown sedan that can be shipped to Wallace, North Carolina, and posts new or price-changed matches to Slack #carsearch. Use when Brooks asks for a Crown search, a car refresh, or the daily car search. A Crown Signia does not qualify.</agent_skill>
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
<namespace name="user-slack" tools="slack_send_message, slack_schedule_message, slack_add_reaction, slack_create_conversation, slack_create_list, slack_update_list, slack_add_list_record, slack_update_list_record, slack_add_list_comment, slack_update_list_comment, slack_create_canvas, slack_update_canvas, slack_search_public, slack_search_public_and_private, slack_search_channels, slack_search_users, slack_read_channel, slack_read_thread, slack_read_canvas, slack_read_user_profile, slack_list_channel_members, slack_read_file, slack_read_list, slack_list_user_channels, slack_read_list_comments, slack_send_message_draft, slack_search_emojis, slack_get_reactions, slack_get_file_upload_url, slack_complete_file_upload" source="mcp" />
<namespace name="cursor-computer-use" tools="computer_screenshot, computer_zoom, computer_click, computer_move, computer_drag, computer_type, computer_key, computer_scroll, computer_wait" namespaceUseInstructions="Screenshots use a fixed 1456×840 canvas. Coordinates are pixels in the most recent computer_screenshot image, with (0, 0) at the top-left; x grows rightward and y grows downward. Valid coordinates are x=0..1455 and y=0..839. When something is too small to read or to aim at, call computer_zoom on that region; with the zoom_id it returns, an action's x and y are pixels of that zoom image, whose size the zoom result quotes (an edge can reach 1280 pixels, so a zoom y may exceed the canvas height). A refused call returns isError=true with structuredContent {code, message, escalation: {recommended, reason}}; act on escalation.recommended and read the reason for the next step. Escalations, with the codes that carry them by default — retry (call the same tool again, correcting any argument the message names; nothing was actuated): capture_failed, invalid_arguments, input_failed, timeout; ask_user (stop and tell the user what the message says; only the person at the machine can clear it): secure_desktop, input_desktop_unavailable, target_elevated, unsupported_request, sidecar_unavailable, session_busy, permission_required; use_different_tool (run the tool the reason names first (usually computer_screenshot), then repeat the action): screenshot_required, unknown_tool, outcome_unknown, session_required; stop (end computer use for this turn; call no more input or control tools): user_aborted. These tools control the local Windows desktop: they read the real screen and send real mouse and keyboard input. No permission has to be checked or granted first; begin with computer_screenshot. - Do not call Computer Use tools in parallel; they act on one machine and run one at a time. - Look before you click: screenshot before your first coordinate action, rely on the fresh screenshot every input action returns, and take another before retrying anything unexpected. - Windows cannot confirm an injected event was delivered: a changed screen is evidence something happened, not proof it was this action, and no visible change is not failure. - Anything under about 15 canvas pixels (a close X, a menu item, a checkbox, a taskbar icon) needs computer_zoom first; aim with its zoom_id, and never retry a missed click by nudging the coordinates. - App launches, page loads and dialogs outlast the screenshot an action returns. If little changed after a click or key meant to launch, navigate or open a dialog (a taskbar icon, a Start tile, Return in an address bar, a context-menu item such as Save As or Print), call computer_wait with 1000–3000 ms and read that screenshot before repeating the action or trying another route. - &quot;win&quot; is the Windows key: &quot;win&quot; opens Start, &quot;win+r&quot; opens Run, and ctrl+esc opens Start too; cmd, super and meta also mean the Windows key here, so &quot;cmd+l&quot; is Win+L and locks the workstation. - To read down a page, use one computer_scroll of 10–15 ticks (one wheel notch each) rather than several small scrolls. - Save As dialogs open with the file name selected: type the new name, then press alt+s. - Switch apps with the app's taskbar button (bottom of the canvas) or alt+tab; a script cannot bring a window to the front. - Escape closes most consent and notification overlays; if one survives two attempts, read or scroll the page behind it instead. - PowerPoint: review many slides with View → Slide Sorter rather than PageDown per slide; select an object and press Delete to remove it; to edit notes, click the notes pane, ctrl+a, then type." source="mcp" />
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
<timestamp>Monday, Nov 23, 2026, 9:38 PM (UTC-5)</timestamp>
<user_query>
let's say about 30 minutes instead of within 30 minutes of metro with about 100000 people.
</user_query>

### Turn 3 (Human)
<conversation_summary>
This session is being continued from a previous conversation that ran out of context. The summary below covers the earlier portion of the conversation.

<summary>
1. Primary Request and Intent: Brooks uses the local “find brooks a new job” project at `C:\Users\Arch Valor\Desktop\find-brooks-a-new-job` (not a git remote) for full-time income via an owned business, not a side hustle and not another corporate IT W-2. Notes live in `conversation.md` and `intake.md`; read those before advising and update them when he shares facts. Redacted money only. Stay at Red Hat through 1 Oct 2028 unless a business already replaces bills. Do not spend emergency $35k or retirement. This thread is the land / RV+rental housing hunt (housing + rental offset ~$10k–$25k net), not the ~$152k business.

Land-hunt locks (still in force unless later bullets override): vacant OK if utilities in (vacant with no house is a **full option**); vacant preferred **~$100k**; hunt ceiling **~$300k**; **city/utility electric on the lot** (meter in; “at the road” is a gap); **RV pedestal is NOT required** (50/30-amp is a plus); septic tank installed (lagoon or **holding tank** = flag, keep on board, not perc); water later; **Active or Contingent** (Contingent stays; drop Sold/Pending/Expired/Withdrawn); **>1 acre** (1.00 fails); no HOA/POA; **CC&Rs/deed restrictions with no association are out** until docs clearly allow live-in RV + guest RV + STR; ~30 min of a city/large town (**Livingston-size still a soft pass** for vacant land); zoning = live-in RV + guest RV + STR tiny house/casita (not LTR). Snow optional; taxed states in; **Alaska hard no**; **Texas hard no**. **Map: all remaining US states, equal weight — no TN/AR/MO/KY/NC/GA priority belt**. Place cells must be the **one listing**, not a city/zip index. When Brooks says **refresh** on land / house+RV: re-fetch primary MLS the same day; every **Dropped this pull** address must be a clickable listing link.

House-on-the-lot (locked 17 Nov 2026 night): site-built house/cabin already on lot; Brooks would live in the house; no mobile/MH/shop-only; RV hookup need not exist but zoning must allow adding one; septic in **or** city sewer; cash ~$300k; AK/TX out. Watch: `house-on-the-lot-watch.md`. Canvas: `canvases/house-on-the-lot.canvas.tsx`.

**Clock (was locked 17 Nov, user just asked to change it):** Previously **inside 30 minutes of a metro of about 100,000 or more**; past that clock dropped listings; Casper/Fort Payne/Harrison/Newport/Winfield did not qualify on their own. Rank basement higher; no-basement stick/brick could stay. **Latest explicit request (not yet applied):** “let's say about 30 minutes instead of within 30 minutes of metro with about 100000 people.” Intent: replace the hard 100k-metro / within-30-minutes lock with a looser **about 30 minutes** clock (drop the ~100,000 metro requirement as the defining test). Successor must update intake, watch files, workspace rule, conversation, canvases as needed, and the pending daily-automation draft.

**23 Nov evening user asks in this continued thread:** (1) refresh house and land listings (done, Slack posted); (2) show just listings matching parameters **and a basement**; (3) can a modular sit on a basement foundation (yes); (4) why is the build-price range so large (planning band, not mostly location); (5) locate already-built modular houses with basements on the market or recently dropped; (6) homes matching parameters within **1 hour of 111 West Jay Street, Ozark MO**; (7) **update the daily run** to include modular houses with basements and rank those **higher than stick/brick**; (8) **change the clock language** as above.

Slack (locked 16 Nov 2026): land/house posts to SaylorFamily **`#propertysearch`** (`C0CJ447LJG6`). Spencer ping if **706 Topside Dr, Spencer TN** drops **below $119,000**. Chat cannot edit saved automations; v2/v3 still targeted `#b2houselistings` unless Brooks retargets. Replacement daily-run draft was shown; Brooks had not yet approved “Does this look correct?” before the clock-language message.

Modular ranking lock (23 Nov ~9:36 PM, applied in local files, not in saved automation): **state-code modular already on a basement is in and ranks above stick-built and brick**. HUD manufactured/mobile/park model/shop-only stay out. MLS “modular” treated as HUD until the page says modular/prefab/not a double-wide. Stick/brick stays, ranked lower. Modular without basement is not a modular keep. Stick/brick with no basement can still stay on the house board.

2. Key Technical Concepts: Cursor Canvas (`cursor/canvas`); Slack MCP `user-slack`; WebSearch/WebFetch; Compass 406; Cursor Automations (create/replace only; cannot patch saved automations from chat; `open_automation` after draft approval + readiness); Combo 50/30 RV pedestal ~$1.2k–$3k; modular = residential/state code crane-set vs HUD manufactured chassis; ranch-model local Node serve on port 8770 (`node _serve-model.js`).

3. Files and Code Sections:
- `conversation.md` / `intake.md` / `land-utilities-watch.md` / `house-on-the-lot-watch.md` — hunt locks. Intake Last updated **2026-11-23 (modular-on-basement ranked above stick/brick on the daily house run)**. Clock lock in these files still says 100k metro / 30 min until successor applies the new “about 30 minutes” wording.
- Workspace rule `.cursor/rules/find-brooks-a-new-job.mdc` — added modular-on-basement ranking above stick/brick; still has 100k clock in house-watch until updated.
- Canvases (managed dir `C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\`): `land-utilities-100k.canvas.tsx`, `house-rv-250k.canvas.tsx`, `house-on-the-lot.canvas.tsx`, `house-basement-only.canvas.tsx`, `modular-basement-listings.canvas.tsx`, `ozark-one-hour.canvas.tsx`, `cheaper-build-methods.canvas.tsx`, plus TN/MO major-city land canvases.
- Spencer listing: https://www.soldbyfarley.com/property/243934/ — Fall Creek Falls, two RV hookups, Active $119k.
- Slack 23 Nov refresh: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1795483888114409

House-on-the-lot board after 23 Nov basement slice + St Joe adds:
- 3901 S 22nd St, St. Joseph MO — Active $159,000, 1.25 ac, unfinished basement, septic, https://www.remax-midstates.com/realestate/details/24987130/3901-s-22nd-street-st-joseph-mo-64503
- 10801 SW Bluff Rd, St. Joseph MO — Active $189,900, 2.45 ac, unfinished basement, septic, https://showcase.realestatedigital.com/property-details/10801-sw-bluff-rd-saint-joseph-mo-64504-290000542375?l=439802598
- 6501 S 16th St, St. Joseph MO — Active $245,000, 4.85 ac, unfinished basement, septic, https://showcase.realestatedigital.com/property-details/6501-s-16th-st-saint-joseph-mo-64504-290000546202?l=437169737

Vacant land 23 Nov: Gainesville 291 CR 804 **$40k** Active; Philpott Rd Alton VA $59.9k; Ethel Rd Jacksonville $100k wetlands; Valley Head Sold; Paris Pending.

Ozark 1-hour keeps (origin 111 W Jay; 1100 block is Finley Crossing HOA): 357 Fordland Hills Dr $269,900 4.3 ac walkout ~28 min; 26247 State Hwy U Mansfield $230k 5 ac unfinished basement ~50–64 min.

Modular scan: no Active page cleared old 100k/30-min locks. Best sold fit: 5075 SR 250 NW Beach City OH modular/prefab ranch, full basement, 1.01 ac, septic, sold 4 Aug 2025 $256k, Canton ~25 min. Closest Active true modular: 87 Denholm Rd Mifflintown PA $175k 1.36 ac full basement septic; Harrisburg ~50 min (failed old clock).

Cheaper-build ranges (house only, land/well/septic/driveway out): modular with basement **$230k–$360k**; post-frame slab **$210k–$320k**; HUD no basement **$150k–$230k**; stick **$340k–$500k**. Spread is planning band (basement + masonry chimney + catalog vs drawing + lot/crane + labor), not mostly location.

House-on-the-lot-watch locked-filters text after modular ranking (still has old clock until successor edits):

```
- A **house or cabin** is already on the lot. Brooks would live in it. **State-code modular on a basement is in** and **ranks above stick-built and brick**. HUD manufactured, mobile, park model, and shop-only stay out. Treat MLS “modular” as HUD until the page says modular / prefab / not a double-wide. **Low square footage is in.**
- **Inside 30 minutes of a metro of about 100,000 or more** (locked 17 Nov 2026, 11:06 PM). Past that clock, drop it. Casper, Fort Payne, Harrison, Newport, and Winfield do not qualify on their own. Rank **modular + basement** first, then stick/brick with a basement, then stick/brick with no basement. A stick/brick house with no basement can stay. A modular without a basement does not get this boost and is not a modular-board keep.
```

Pending daily-run replacement draft (not saved; not opened in editor):

| Draft field | What will open in the editor |
| Name | **Property search daily** — Land and house scan; post new or changed matches to `#propertysearch`. |
| Trigger | Every day at 9:00 AM |
| Tools | Post to Slack; web search |
| Instructions | Same lot locks; vacant land co-equal; house already on lot; **modular on basement ranks first**, then stick/brick basement, then stick/brick no basement; HUD out; clickable primary links; Spencer ping only below $119k; new/price-changed or one all-clear. Slack `#propertysearch`. |
| To finish | Turn off/retarget old run if still `#b2houselistings`. Save replacement. |

4. Errors and Fixes: Compass 406; Clarkson RE/MAX URL zip-index — use bluegrassteam MLS 1720108; Flippin midstates 404 — use cherylshook.remaxarkansas; Corvin deselms 500; HUD JS-empty; ranch 8770 refused because server not running. Intake last-updated StrReplace failed earlier then succeeded 23 Nov. 2418 S Farm Rd 237 Rogersville LandWatch stale $230k — current Active **$489,900**. 5075 Beach City Land.com still Active scrape — Closed sold 4 Aug 2025. Union Camp Mo-Val: remarks modular vs other feeds manufactured; St Louis 45–54 min under old clock. Williamstown KY Howard Hanna Manufactured Housing vs remarks modular.

5. Problem Solving: 23 Nov house+land refresh posted. Basement-only slice thinned to three St. Joseph houses. Modular+basement under $300k near 100k metro is rare; MLS mislabels HUD as modular. Ozark 1-hour search: in-town walkouts over $300k; Fordland and Mansfield/Hwy U fit. Daily automation cannot be patched from chat; local files updated; replacement draft awaiting approval. **Clock rewrite to “about 30 minutes” (drop 100k metro as the test) was requested and not yet written to files.**

6. All User Messages:
- (prior compacted) land hunt through Slack `#propertysearch` test, TN nearer-city, MO nearer-city, Spencer Fall Creek Falls link, ranch-model 8770 error, then:
- “Are there any other listings in Tennesee that are closer to major cites with similar parameters to what I am looking for?”
- “run the same search near major cities in missouri”
- “there was a tennesee listing recently that was near falls * park in tennesee that had two rv hook ups. Can you link that listing to me?”
- “Browser error to investigate: URL: http://127.0.0.1:8770/ranch-model.html … ERR_CONNECTION_REFUSED”
- “refresh house and land listings”
- “show just the listings with given paramaters but also include a basement”
- “Can a modular home be placed on a foundation that has a basement”
- “why is the range for the house price so large is it because of location or other factors”
- “Can you locate modular houses that are already built that have a basement with our other paremeters on the market now or recenly dropped from the market?”
- “Any homes available that are available with these parameters within 1 hour of 111 west jay street ozark mo?”
- “update the daily run to include modular houses with basements. Rank these higher than sticks and bricks houses”
- “let's say about 30 minutes instead of within 30 minutes of metro with about 100000 people.”

7. Pending Tasks:
- Apply the new clock: **about 30 minutes** instead of **within 30 minutes of a metro of ~100,000**. Update `intake.md`, `house-on-the-lot-watch.md`, `land-utilities-watch.md` (house-board clock; vacant land still had Livingston-size soft pass), `conversation.md`, workspace `.mdc` if needed, and the daily-run draft instructions. Re-rank/re-include listings that failed only the 100k metro test (e.g. Casper, Winfield, Valley Head already Sold, Sims, Denholm Mifflintown ~50 min Harrisburg, Fordland already in, etc.) only if Brooks wants a re-pull; he did not yet say refresh after this wording change.
- Daily automation: wait for “this looks correct” + “open the editor”; then `open_automation` with prefill. Old v2/v3 still `#b2houselistings` until he saves. Incorporate the new clock into that draft if he approves.
- Spencer still $119k — no ping.
- King Hill St. Joseph: wastewater not confirmed — stay off until septic/sewer stated.

8. Current Work: Immediately before compaction, the agent had locked modular-on-basement ranking in hunt files and presented a replacement **Property search daily** draft (9:00 AM, `#propertysearch`) asking “Does this look correct?” The user then sent a **new lock change**, not an approval: replace “within 30 minutes of a metro with about 100000 people” with **“about 30 minutes.”** That file update and draft-instruction update had **not started**. Do not open the Automations editor until he approves a draft that includes this clock.

9. Optional Next Step: Update the hunt locks and the pending daily-run draft so the house clock is **about 30 minutes**, not **within 30 minutes of a ~100,000-person metro**. Quote of latest request: “let's say about 30 minutes instead of within 30 minutes of metro with about 100000 people.”
</summary>

Full verbatim rollouts of previous segments are available at C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts\84ad02e1-224b-4140-9d3b-504944f3233d\compaction/segment_*.md.  See C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts\84ad02e1-224b-4140-9d3b-504944f3233d\compaction/INDEX.md for a table of contents.  Use read_file or grep to recover specific details (exact code, file paths, tool outputs) if this summary is insufficient.  Do NOT modify these files.
</conversation_summary>
Continue the conversation from where it left off without asking the user any further questions. Resume directly - do not acknowledge the summary, do not recap what was happening, do not preface with "I'll continue" or similar. Pick up the last task as if the break never happened.

### Turn 4 (Assistant)
I’ll drop the 100,000-person metro floor and use about 30 minutes of a city or large town as the clock, then update the hunt files and the daily-run wording.
[tool_request: Grep]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job
- pattern: 100,000|100000|30 minutes
- glob: *.{md,mdc,tsx}
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\house-on-the-lot-watch.md
- limit: 25
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- offset: 88
- limit: 35

### Turn 5 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
.\conversation.md
  125:Brooks asked for US land: 1+ acre, sewer / 50-amp / water RV hookups, existing casita or building, 30 minutes of a large town, then build a tiny house as home base and rent the RV with the casita.
  204:- 17 Nov 2026, 11:06 PM: Rank houses **closer to a major city, inside 30 minutes**, first, and rank a **basement** higher. Low square footage, including a tiny home, is acceptable. Still site-built. He locked a **metro of about 100,000 or more**. Past 30 minutes **drops**. A basement **ranks higher** and is not required. Casper does not count.

.\intake.md
  70:Intent: buy 1+ acre in the US, existing casita/building, RV hookups (sewer, 50-amp, water), within 30 minutes of a large town/city. Live in a **tiny house as home base**; **rent the RV with the casita**.
  116:- **17 Nov, 11:06 PM, locked:** A **major city** is a metro of about **100,000 or more**. A standalone city the size of Casper does not count. **More than 30 minutes from that metro drops the listing.** **23 Nov, locked:** Rank **modular + basement** higher than stick-built or brick. Stick/brick with a basement still ranks above stick/brick with no basement. A stick/brick house with no basement can stay. **Low square footage is in.**
  118:First live pull **17 Nov 2026 night**, then re-ranked the same night. The 100,000-person / 30-minute clock dropped Winfield, Valley Head, Glennville, Newport, Casper, Western Grove, Campton, Pelsor, and Sims. One page still fits: **10801 SW Bluff Rd, St. Joseph MO**, Active $189,900, unfinished basement, 2.45 acres, septic. That metro is about 120,000. Seymour TN’s basement house sold 2 Oct. Clarksville and Fort Wayne basement houses that opened were under 1 acre.

.\land-utilities-watch.md
  56:- vacant land septic installed electric meter acreage under $100000 Active no HOA (rotate all US regions except AK/TX)
  78:| 592 Morgan Co Hwy, Harriman TN | 1353824 | **Pending 3 Nov** $160k · shop-bath + dual 50-amp | https://www.innovatelistings.com/property/tnknox-20260824190342080801000000/ |

.\house-on-the-lot-watch.md
  17:- **Inside 30 minutes of a metro of about 100,000 or more** (locked 17 Nov 2026, 11:06 PM). Past that clock, drop it. Casper, Fort Payne, Harrison, Newport, and Winfield do not qualify on their own. Rank **modular + basement** first, then stick/brick with a basement, then stick/brick with no basement. A stick/brick house with no basement can stay. A modular without a basement does not get this boost and is not a modular-board keep.
  32:First-board houses, now off because the town is not a 100,000-person metro inside 30 minutes:
  36:| 4420 Co Rd 36, Winfield AL | Partial basement, but Winfield is not a 100,000-person metro. Birmingham is past 30 minutes. | https://www.jasonwill.com/homes/4420-Co-Rd-36/Winfield/AL/35594/171849163/ |
  38:| 9441 Hwy 169, Glennville GA | Statesboro is under 100,000. Savannah is past 30 minutes. | https://www.coldwellbankerhomes.com/ga/glennville/9441-hwy-169/pid_72360728/ |
  40:| 16471 US Hwy 20-26, Casper WY | Casper’s metro is under 100,000. | https://www.coldwellbanker.com/wy/casper/16471-us-hwy-2026-hwy/lid-P00800000HF9BTCsjuqpfRTIYYfKkCqcgzLrnLC7 |
  42:| 79 Blueberry Hill Rd, Campton KY | Winchester and Lexington are past 30 minutes. | https://global.bhhs.com/homes-for-sale/79-Blueberry-Hill-Rd-Road-Campton-KY-41301-439989325 |
  43:| 383 AR 123 Loop, Pelsor AR | No 100,000-person metro inside 30 minutes. | https://trickeycotten.remax-midstates.com/realestate/details/53391364/383-ar-123-loop-pelsor-ar-72856 |
  44:| 660 Barber Rd, Sims AR | Hot Springs is past 30 minutes. | https://www.remaxarkansas.com/realestate/details/133959721/660-barber-road-sims-ar-71969 |
  51:| 390 NE Ledford Rd, Cleveland TN | Under Contract 23 Oct. Crawl space, not a basement. Chattanooga clock is about 30 minutes. | https://www.intero.com/realestate/details/53180112/390-ne-ledford-road-cleveland-tn-37323 |
  58:| 934 Route 402, Hawley PA | Basement and 2.16 acres. Scranton is past 30 minutes. | https://www.zillow.com/homedetails/934-Route-402-Hawley-PA-18428/89382244_zpid/ |
  59:| 0 Ruby Ridge Dr, Talking Rock GA | Basement. Atlanta is past 30 minutes. | http://www.upchurchrealty.com/for-sale/0-ruby-ridge-drive-talking-rock-ga-30175/id_1348921 |
</workspace_result>

### Turn 6 (Function)
[tool_response]
# House already on the lot

Chat: land hunt, this thread. Say **refresh** to re-hit this board only. Do not refresh vacant land or the older house+RV board unless Brooks asks. Re-fetch primary pages the same day before recommending.

Last live check: **23 Nov 2026, evening ET**. Slack `#propertysearch`.

## Locked filters

- **Active or Contingent.** Drop Sold, Pending, Expired, Withdrawn, Under Contract.
    10|- A **house or cabin** is already on the lot. Brooks would live in it. **State-code modular on a basement is in** and **ranks above stick-built and brick**. HUD manufactured, mobile, park model, and shop-only stay out. Treat MLS “modular” as HUD until the page says modular / prefab / not a double-wide. **Low square footage is in.**
- An RV hookup **does not have to exist**. Zoning must allow a hookup to be added for a guest or for Brooks’s RV. Short-term rental is optional.
- **More than 1 acre** (1.00 acre fails).
- **City/utility meter on the lot.** “At the road” or off-grid is a gap.
- Wastewater: **septic tank already in**, or the house **already on city sewer**. A holding tank stays, flagged. Perc-only is a gap.
- Water can wait.
- **No HOA / POA.**
- **Inside 30 minutes of a metro of about 100,000 or more** (locked 17 Nov 2026, 11:06 PM). Past that clock, drop it. Casper, Fort Payne, Harrison, Newport, and Winfield do not qualify on their own. Rank **modular + basement** first, then stick/brick with a basement, then stick/brick with no basement. A stick/brick house with no basement can stay. A modular without a basement does not get this boost and is not a modular-board keep.
- Snow optional. Cash ceiling **~$300k**.
- **Map:** every US state except **Alaska** and **Texas**, equal weight.
    20|- Foreclosure / REO / auction still gets a scan when this board is refreshed. Same lot locks.

## On the board

| Address | MLS | Status this check | Why it stays | Primary URL |
| --- | --- | --- | --- | --- |
... 41 lines not shown ...

### Turn 7 (Function)
[tool_response]
... 87 lines not shown ...

## Land-only hunt (opened 21 Sep 2026, this chat)
    90|
Locked 21 Sep 2026:

- **Vacant with no house is a full option** if electric + septic are in (building not required). Locked again 7 Nov 2026: do not treat vacant as a near-miss of the house hunt.
- Cash cap **~$100k** preferred for vacant; hunt ceiling **~$300k** (Brooks, 10 Nov 2026). Stretch vacant and house+RV can sit under **~$300k**
- Electric: **city/utility electric on the lot** (meter in place). “At the road” is a gap. An RV pedestal is **not** required (locked 10 Nov 2026); 50/30-amp can be added later (~$1.2k–$3k typical). A pedestal is a plus.
- Water: **can add later**
- Zoning musts: **live in RV**, **guest RV pads**, **STR of a tiny house/casita**. Long-term house rental is not a must.
- Snow: **optional** (locked 30 Sep 2026). A 4–6 inch storm is a plus, not a must.
- **Active or Contingent** (locked 10 Nov 2026). Drop Sold, Pending, Expired, Withdrawn. **>1 acre**; **no HOA / POA**; CC&Rs with no association are out until the docs clearly allow live-in RV + guest RV + STR; ~30 min of a city or large town (Livingston-size still a soft pass). Holding tank / lagoon = flag. Nationwide search does **not** relax acreage, electric-on-the-lot, septic-in, or status. Place cells must be the **one listing**, not a city/zip index.
   100|- **Map (locked 10 Nov 2026):** every US state **except Alaska and Texas**, searched with **equal weight**. No TN/AR/MO/KY (or NC/GA) priority belt. 0% wage tax is a plus, not a must. Florida and the Northeast are in if the lot locks fit.

Live board: `land-utilities-watch.md`. Analysis: `canvases/land-utilities-100k.canvas.tsx`. TN nearer-city board: `canvases/tn-major-city-land.canvas.tsx`. MO nearer-city board: `canvases/mo-major-city-land.canvas.tsx`. Last live pull **17 Nov evening:** no Nashville tank+meter under cap. New TN: Cleveland Corvin $88.5k; Clarksville River Rd $200k; Eads Donelson $130k. Jama Way still Active $154.9k. **16 Nov:** Alton MO **Pending**. Spencer still $119k. Slack `#propertysearch` test: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848380530519. Vacant under-cap still: Gainesville MO $55k; Clarkson KY **MLS 1720108** $40k; Silva MO $54.9k; Lee Hollow TN $73k (ROFR).

**Slack:** land/house posts go to SaylorFamily `#propertysearch` (`C0CJ447LJG6`), locked 16 Nov 2026. Not `#b2houselistings`. `#carsearch` stays Camry-only.

**Foreclosure / REO / auction:** scan every refresh (locked 10 Nov 2026). Same lot locks. Include bank-owned and HUD/REO if Active or Contingent. Courthouse/pre-foreclosure with no MLS still gets a pass, but septic and electric must be verifiable. **16 Nov:** Alton MO 1640 CR 203 **Pending** (was Active REO $89.5k). **Brooks has a HUD HomeStore account in Chrome (10 Nov evening).** Do not store login, password, or 2FA. Bidding still needs a HUD-registered broker. HUD filters do not replace septic / electric-on-lot / >1 acre / no-HOA checks.

**House option:** cash **~$300k** (raised 10 Nov from ~$250k) if the lot already has a house/cabin **and** city/utility electric on the lot. **RV pedestal is not required.** **No HUD mobile / manufactured homes.** **State-code modular on a basement is in** and **ranks above stick-built and brick** (locked 23 Nov 2026). Stick/brick stays on the board, ranked lower. A modular without a basement is not a modular keep. **Vacant land remains a co-equal option.** Combined board: `canvases/house-rv-250k.canvas.tsx`.

   110|**House already on the lot (locked 17 Nov 2026 night):** run **only** this search until Brooks says otherwise. Do not refresh vacant land or the current house board. Same land locks except the three changes below. Watch: `house-on-the-lot-watch.md`. Canvas: `canvases/house-on-the-lot.canvas.tsx`.

- A house or cabin must already be on the lot. Brooks would **live in the house**. **Modular on a basement ranks above stick/brick.** No HUD manufactured, mobile, or shop-only.
- An RV hookup **need not exist**. Zoning must allow one to be **added** for a guest or for Brooks’s RV. Short-term rental is optional.
- Wastewater: a **septic tank already in the yard**, or the house **already on city sewer**.
- Carry-overs: Active or Contingent; more than 1 acre; city/utility meter on the lot; water can wait; no HOA; snow optional; cash ceiling **~$300k**; Alaska and Texas out; every other state equal weight. A holding tank stays, flagged.
- **17 Nov, 11:06 PM, locked:** A **major city** is a metro of about **100,000 or more**. A standalone city the size of Casper does not count. **More than 30 minutes from that metro drops the listing.** **23 Nov, locked:** Rank **modular + basement** higher than stick-built or brick. Stick/brick with a basement still ranks above stick/brick with no basement. A stick/brick house with no basement can stay. **Low square footage is in.**

First live pull **17 Nov 2026 night**, then re-ranked the same night. The 100,000-person / 30-minute clock dropped Winfield, Valley Head, Glennville, Newport, Casper, Western Grove, Campton, Pelsor, and Sims. One page still fits: **10801 SW Bluff Rd, St. Joseph MO**, Active $189,900, unfinished basement, 2.45 acres, septic. That metro is about 120,000. Seymour TN’s basement house sold 2 Oct. Clarksville and Fort Wayne basement houses that opened were under 1 acre.

   120|This is housing + rental offset, not the $152k business. Do not spend emergency $35k or retirement.

## New-home design (opened 18 Nov 2026)
... 87 lines not shown ...

### Turn 8 (Human)
<timestamp>Monday, Nov 23, 2026, 9:38 PM (UTC-5)</timestamp>
<user_query>
Any homes available that are available with these parameters within 1 hour of wilmington nc?
</user_query>

### Turn 9 (Assistant)
I’ll search live for houses that match the current locks and sit inside a one-hour drive of Wilmington.
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\house-on-the-lot-watch.md
- limit: 22
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find Active houses over 1 acre with basement under $300k near Wilmington NC.","search_term":"house for sale Wilmington NC 2 acres basement under $300000 septic no HOA Active 2026"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Search Leland, Burgaw, Hampstead, Bolivia, Wallace for matching acreage houses.","search_term":"Burgaw Hampstead Leland Bolivia Wallace NC ranch basement 2 acres under $289000 for sale"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find modular homes with basement on acreage within an hour of Wilmington.","search_term":"modular home basement acres Wilmington Burgaw Jacksonville NC under $300000"}
- namespace: cursor
- toolName: WebSearch

### Turn 10 (Function)
[tool_response]
# House already on the lot

Chat: land hunt, this thread. Say **refresh** to re-hit this board only. Do not refresh vacant land or the older house+RV board unless Brooks asks. Re-fetch primary pages the same day before recommending.

Last live check: **23 Nov 2026, evening ET**. Slack `#propertysearch`.

## Locked filters

- **Active or Contingent.** Drop Sold, Pending, Expired, Withdrawn, Under Contract.
    10|- A **house or cabin** is already on the lot. Brooks would live in it. **State-code modular on a basement is in** and **ranks above stick-built and brick**. HUD manufactured, mobile, park model, and shop-only stay out. Treat MLS “modular” as HUD until the page says modular / prefab / not a double-wide. **Low square footage is in.**
- An RV hookup **does not have to exist**. Zoning must allow a hookup to be added for a guest or for Brooks’s RV. Short-term rental is optional.
- **More than 1 acre** (1.00 acre fails).
- **City/utility meter on the lot.** “At the road” or off-grid is a gap.
- Wastewater: **septic tank already in**, or the house **already on city sewer**. A holding tank stays, flagged. Perc-only is a gap.
- Water can wait.
- **No HOA / POA.**
- **Inside 30 minutes of a metro of about 100,000 or more** (locked 17 Nov 2026, 11:06 PM). Past that clock, drop it. Casper, Fort Payne, Harrison, Newport, and Winfield do not qualify on their own. Rank **modular + basement** first, then stick/brick with a basement, then stick/brick with no basement. A stick/brick house with no basement can stay. A modular without a basement does not get this boost and is not a modular-board keep.
- Snow optional. Cash ceiling **~$300k**.
- **Map:** every US state except **Alaska** and **Texas**, equal weight.
    20|- Foreclosure / REO / auction still gets a scan when this board is refreshed. Same lot locks.

## On the board
... 44 lines not shown ...

### Turn 11 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [8206 Sidbury Road, Wilmington, NC 28411 | MLS 100596247 | Listing Information | Berkshire Hathaway HomeServices Carolina Premier Properties | Berkshire Hathaway HomeServices Carolina Premier Properties](https://global.bhhs.com/homes-for-sale/8206-Sidbury-Road-Wilmington-NC-28411-437482524)
2. [6700 Myrtle Grove Rd, Wilmington, NC 28409 - MLS 100591109 - Coldwell Banker](https://www.coldwellbankerhomes.com/nc/wilmington/6700-myrtle-grove-rd/pid_72675586/)
3. [3039 Weatherby Court, Wilmington, NC 28405 (MLS #100597966) :: Coldwell Banker Sea Coast Advantage](https://www.homescb.com/homes/3039-Weatherby-Court/Wilmington/NC/28405/180361867/)
4. [Viewing Listing MLS# 100511264](https://www.carolinahere.com/listings/view/321-santa-ana-drive-wilmington-nc-100511264.html)
5. [717 Porters Neck Road, Wilmington, NC, 28411 | MLS 100611816 | CapCenter](https://www.capcenter.com/homes/real-estate/717-porters-neck-road-wilmington-nc-28411)

Synthesis:
No exact match appears in these results. The closest is 8206 Sidbury Road: 1.87 acres, septic, no HOA, and under $300,000, but it has a crawl space—not a basement—and is pending, not active [1]. The other 2+ acre listing, 6700 Myrtle Grove Road, has septic and no HOA but is priced at $1 million and also has a crawl space [2].

Highlights:
<result id="1">
<title>8206 Sidbury Road, Wilmington, NC 28411 | MLS 100596247 | Listing Information | Berkshire Hathaway HomeServices Carolina Premier Properties | Berkshire Hathaway HomeServices Carolina Premier Properties</title>
<url>https://global.bhhs.com/homes-for-sale/8206-Sidbury-Road-Wilmington-NC-28411-437482524</url>
<content>Pending $ 215,000 

# 8206 Sidbury Road Wilmington, NC 28411 

 Single Family Residential

 3 Beds 

 1 Baths 

 1,292 Sq. Ft. 

 1.87 Acres Lot 

 

See All 38 Photos

 Courtesy: Chris Roper - Berkshire Hathaway HomeServices Carolina Premier Properties 

#### Description for 8206 Sidbury Road Wilmington, NC 28411 

Presented for sale is this classic brick ranch-style home on almost 2 acres of land on the edge of Wilmington. This mature 3 bedroom/1bathroom home is surrounded by mature trees giving it great privacy and is loaded with potential. Enjoy a quiet and peaceful country setting while being just minutes away from Porter's Neck, Hampstead, and our beautiful local beaches. With a little ''sweat equity'', this home offers tremendous opportunity with plenty of room for expansion. Located outside of Wilmington City limits and with no HOA, this property gives a potential buyer tremendous flexibility to use their imagination on almost 2 acres of land. Call today to set up your private showing and begin building your little peaceful retreat just outside of Wilmington!

#### Property Details 

 MLS# 100596247 Property Type Single Family, 1 Story Bedrooms 3 County New Hanover Bathrooms 1 Full Year Built 1976 

 Lot Size 1.87 Acres 

 Water Well Stories 1 Construction Brick, Frame Sewer Septic Tank 

 Living Area 1,292 Sq. Ft. 

 Total Rooms 6 Development Not In Subdivision Other Utilities None 

School Information

 District New Hanover Elementary Castle Hayne Middle Holly Shelter High Laney 

 Bathrooms 

 Full Baths: 1 Bathrooms Total: 1

 Detailed Room Information 

Kitchen
: Dishwasher

 Interior Features 

Appliances
: Dishwasher

Cooling
: Central Air

Heating
: Electric Heating. Forced Air.

Basement
: Crawl Space

Additional Interior Features
: Ceiling Fan(s)

 Exterior / Lot Features 

Parking
: Off Street, Unpaved.

Exterior
: Brick, Frame

Patio
: Deck

Roof
: Shingle

Lot Dimensions
: 218X335X191X432

Zoning
: R-15

Fence
: None

Additional Exterior/Lot Features
: Deck.

...

Financial Considerations 

 assessments $348,700 

 Tax/Property ID R02000-003-005-002 Tax Amount $1,320 Tax Year 2025 

Terms: Cash</content>
</result>

<result id="2">
<title>6700 Myrtle Grove Rd, Wilmington, NC 28409 - MLS 100591109 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/nc/wilmington/6700-myrtle-grove-rd/pid_72675586/</url>
<content># 6700 Myrtle Grove Rd Wilmington, NC 28409

 $1,000,000 

- 53 Photos
- Map & Location
- Street View

 Property Description 

Nearly 3 acres at 6700 Myrtle Grove Road in Wilmington, NC 28409 - a rare combination of land, garage/workshop space, and renovation upside close to Monkey Junction, Carolina Beach, Trails End boat ramp and downtown Wilmington. The lot may also offer subdivision potential (to be verified with New Hanover County and local zoning requirements). ... With almost 3 acres, subdivision potential, and renovation upside, this property suits investors, hobbyists, or anyone wanting room to grow. Multiple rooms/bedrooms in the main residence and/or in-law suite are currently under renovation and not included in the heated square footage. Home is being sold in as-is condition.

## Full Property Details for 6700 Myrtle Grove Rd

### General

- Price: $1,000,000
- Taxes: $2,979 (2025)
- Status: Active
- Type: Single Family
- Source: 2253
- MLS ID: 100591109
- Updated: 10/5/2026
- Added to Site: 116 day(s) ago

...

- Subdivision: Not In Subdivision

...

### Utilities

- Sewer: Septic Tank
- Water: Public
- Utility Description: Water Connected

### Structural Information

- Structure Type: Wood Frame, Stick Built
- Construction: Brick, Vinyl Siding, Wood Frame
- Basement Desc.: Crawl Space
- Roof: Shingle
- Entry Floor Number: 1
- Square Feet: 1,934
- Year Built: 1950

...

### Lot Features

- Lot Size (Acres): 2.94
- Lot Size (Sq. Ft.): 127,892
- Lot Dimensions: 183' x 526' x 291' x 419' x 112'</content>
</result>

<result id="3">
<title>3039 Weatherby Court, Wilmington, NC 28405 (MLS #100597966) :: Coldwell Banker Sea Coast Advantage</title>
<url>https://www.homescb.com/homes/3039-Weatherby-Court/Wilmington/NC/28405/180361867/</url>
<content># 3039 Weatherby Court 

 Wilmington, NC 28405 

- $299,900
- STATUS: Active 
- ON SITE: 82 Days 
- MLS #: 100597966

 UPDATED: 32 min ago 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

## Description

Welcome to single level living in Northchase, priced to sell as-is and ready for a buyer who wants to make it their own. Vaulted ceilings soar over the open living room, where wood flooring carries you into a formal dining area made for gathering. ... The ... Both bedrooms give you room to unwind, and the primary suite offers a walk in closet for extra storage. Step outside to your private patio for morning coffee or an evening wind down, while the HOA takes care of the lawn. ... The seller recently replaced the roof, and the home is priced below market to leave room for your updates and personal touches.

...

$299,900 

- 2

BEDS
- 0.24

ACRES
- 2

BATHS
- 0

1/2 BATHS
- 1,511 

SQFT
- $198

$/SQFT

Neighborhood: Northchase 

Built: 1992

Area: Wilmington

...

| Association Amenities | Community Pool Maintenance Common Areas Maintenance Grounds Management Playground Street Lights Taxes Tennis Court(s) Trail(s) |
| --- | --- |
| Association Fee | 560 |
| Association YN | Yes |
| Cobra Zone YN | No |

...

| Secondary Subdivision | Winchester |
| Sewer Provider | Municipal Sewer Cape Fear Public Utility Authority |

...

| Tax Year | 2026 |
| Utilities | Sewer Available Water Available |
| Water Provider | Cape Fear Public Utility Authority |
| Water Source | Public |

...

### Listing History

| Date | Days Ago | Event | New Price |
| --- | --- | --- | --- |
| Oct 25, 2026 | 17 days ago | Price Reduced : $-40,000 (-11.77%) | $299,900 |
| Aug 21, 2026 | 83 days ago | New on market | $339,900 |</content>
</result>

<result id="4">
<title>Viewing Listing MLS# 100511264</title>
<url>https://www.carolinahere.com/listings/view/321-santa-ana-drive-wilmington-nc-100511264.html</url>
<content>Monterey Heights in Wilmington | 2 Beds Single Family $250,000 MLS# 100511264 | Wilmington Single Family

# Viewing Listing MLS# 100511264

27 Photos

Interested in this home?

Schedule a Tour

$250,000 | 2 beds | 1 full baths | N/A half baths | 1,066 sqft

$250,000 No Recent Price Change

321 Santa Ana Drive Wilmington, NC 28412

- 0.22Acres
- 1978Year Built
- 1,066SqFt
- N/AHalf Baths
- 1Full Baths
- 2Beds
- Search

- Pending With Showings
- Single Family Residence
- Single Family
- MLS# 100511264

- Schedule a Tour
- More Info

- Print
- Mortgage Calculator
- Map Property
- Watching

Share

---

- Subdivision Monterey Heights
- CountyNew Hanover
- AreaNew Hanover (28412)
- Approx Time on Market23 days

---

Overview

Opportunity knocks in Wilmington! This charming brick ranch offers a solid foundation with new laminate flooring, fresh carpet, updated electrical, a brand-new HVAC system, and fresh paint throughout -- making it the perfect canvas to finish with your personal touch.With 2 bedrooms and 1 bath, this home has great bones and tons of potential. The spacious living room is full of natural light, and the classic kitchen layout provides the ideal footprint for future updates. Located on a quiet street, just minutes from local shopping and only 10 minutes to the beach, this home combines convenience with coastal living. You'll also enjoy a large yard, NO HOA, and room to make it your own.Perfect for first-time buyers, investors, or anyone looking to build sweat equity in a desirable Wilmington location. Don't miss this opportunity!

...

#### HOA Info

Hoa: No

Hoa Amenities: No Amenities

...

#### Lot Info

Lot Sqft: 9,583

Lot Dimensions: 89 x107 x90 x107

Acres: 0.22

Waterfront: No</content>
</result>

<result id="5">
<title>717 Porters Neck Road, Wilmington, NC, 28411 | MLS 100611816 | CapCenter</title>
<url>https://www.capcenter.com/homes/real-estate/717-porters-neck-road-wilmington-nc-28411</url>
<content># 717 Porters Neck Road

Wilmington, NC, 28411

$325,000

3 Beds

2 Baths

1,508 Sq Ft

0.56 Acres

## About This Property

Tucked away beneath a beautiful canopy of mature trees, this charming ranch-style home offers a rare opportunity to create something truly special. Situated on over half an acre, this peaceful retreat feels worlds away from the hustle and bustle, yet boasts an exceptional location in the highly desirable Porters Neck area. Just minutes from top-tier dining, shopping, grocery stores, schools, area beaches, and convenient access to I-40, this location truly offers the best of both worlds! Step inside and discover a home filled with natural light, character, and untapped potential. Featuring 3 generously sized bedrooms, 2 full bathrooms, a spacious eat-in kitchen, and an abundance of windows, this home offers an inviting foundation just waiting for your personal touch. Skylights invite additional sunshine indoors, while the screened-in front porch and welcoming foyer add to its unique charm. Adding to the appeal, some of the home's major mechanical components, including the HVAC system and water heater, have been updated or recently serviced, offering a valuable starting point for future improvements. ... With its generous lot, established landscaping, and desirable single-level layout, the possibilities for transformation are truly exciting.

...

## Location

Google Maps

### Important Details

Status: Active Date listed: 10/22/2026 Time on Market: 42 hours List Price: $325,000 Price/Sq. Ft: $216

Living area: 1,508 sq. feet Lot Size: 0.56 acres Year Built: 1970 County: New Hanover Community: Not In Subdivision HOA: No

### Interior Details

Bathrooms: 2 Full Basement: Crawl Space Fireplace: Yes Heating: Electric, Heat Pump Cooling: Central Air

Rooms: 3 Bedrooms

Appliances: Electric Oven, Washer, Refrigerator, Dryer, Dishwasher

Interior Features: Walk-In Closet(s), Vaulted Ceiling(s), Ceiling Fan(s)

#### Building

Stories: 1

Living Area: 1,508 sq ft

Year Built: 1970

Flooring: Carpet, Laminate, Tile

Roof: Shingle

Construction: Brick, Vinyl Siding, Frame

#### Lot Info

Lot Size: 0.56 acres

Lot Size (Sq Ft): 1 sq ft

Parcel Number: R03705-001-021-000

#### Exterior Features

Fencing: Full, Back Yard, Wood

Pool: No

#### Parking

Parking Features: Shared Driveway, Concrete, On Site

Garage: Yes (Attached)

#### School Districts

Elementary: Porters Neck

Middle: Holly Shelter

High: Laney

#### Utilities

Sewer: Septic Tank

Water: Well

#### Neighborhood

Subdivision: Not In Subdivision

HOA: No

Zoning: R-20

#### Taxes & Assessment

Annual Tax: $1,405

Tax Year: 1970

### Listing Details

Service: Full Service MLS ID: 100611816

MLS System: HiveMLS MLS Status: Active

No MLS provider listed</content>
</result>
---


### Turn 12 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Pender County NC Homes under $300,000](https://www.homes.com/pender-county-nc/under-300k/)
2. [Other Real Estate & Homes](https://www.buddyblake.com/bolivia-homes-for-sale/other-homes-for-sale/)
3. [200 Randolphville Rd NE, Bolivia, NC 28422 - MLS 100595868 - Coldwell Banker](https://www.coldwellbankerhomes.com/nc/bolivia/200-randolphville-road-ne/pid_73038308/)
4. [105 W Wallace Street, Burgaw, NC, 28425 - Photos, Videos & More!](https://www.bhhscpp.com/property/745-100601539-105-w-wallace-street-burgaw-NC-28425)
5. [Pender County Real Estate | Pender County Homes](https://www.coastalcarolinaproperties.com/pender-county-nc-real-estate/?page=3)

Synthesis:
Best match: 197 E Marney Dr, Burgaw—3-bed, 2-bath ranch-style home on 2.5 acres, listed at $219,999; it needs light renovations. [1] In Bolivia, 1320 Midway Rd SE is a 3-bed, 2-bath home on 2.57 acres for $130,000, but needs TLC. [2] No listed result confirms a basement; the Burgaw home’s lot meets the 2-acre requirement.

Highlights:
<result id="1">
<title>Pender County NC Homes under $300,000</title>
<url>https://www.homes.com/pender-county-nc/under-300k/</url>
<content>For Sale

71

# Pender County NC Homes under $300,000

/15

$209,500

- 1,190 Sq Ft
- 2 Baths
- 3 Beds

103 Mcgill Dr, Burgaw, NC 28425

Attention byers! Neat & Clean 3Bdr/2ba Starter home on .97 of an acre just of Hwy 421. New roof and well with all appliances. 15 min ride to downtown Burgaw and a short 25minutes to Downtown Wilmington, The lot has been cleared and has many possibilities!

Cisco Cardoso

Cardoso & Company

(910) 776-4569

103 Mcgill Dr, Burgaw, NC 28425

...

$219,000

- $811,111 per Acre
- 0.27 Acre

...

$300,000

- 2,332 Sq Ft
- 2 Baths
- 4 Beds

16200 Us Highway 421, Burgaw, NC 28425

Discover the charm of rural living with this unique homestead in Burgaw, nestled on a serene 1-acre lot surrounded by mature trees for ultimate privacy. This property offers a peaceful retreat and versatile spaces both inside and out. Relax on the inviting covered front porch with a swing, perfect for enjoying the tranquil surroundings. Inside, the first floor boasts a spacious living room, a

Aimee Sposeep Real Broker LLC

16200 Us Highway 421, Burgaw, NC 28425

/19

$289,000

- 1,696 Sq Ft
- 1.5 Baths
- 3 Beds

970 Harrison Creek Rd, Rocky Point, NC 28457

Bordering the community of Hampstead, this three bedroom, one and one-half bath brick ranch is off the beaten path. Plenty of room to spread out on one-acre of land. Where do you get one-acre with a home around Hampstead for this price? Home has a new roof, HVAC, windows, flooring, led lighting, and paint. Make sure to check out the school district! Only 19 miles when you head to the beach at

Wendy Diaz Southeastern Real Estate Co, Inc.

970 Harrison Creek Rd, Rocky Point, NC 28457

...

/20

$219,999

- 1,656 Sq Ft
- 2 Baths
- 3 Beds

197 E Marney Dr, Burgaw, NC 28425

Charming 3-bed, 2-bath home on 2.5 acres in Burgaw, NC. Built in 1998 with 1,656 sq ft of living space. Great opportunity for investors--light renovations needed to unlock full potential. Peaceful rural setting with plenty of outdoor space. Don't miss this value-add gem!

Andrea Ochoa Collective Realty LLC

197 E Marney Dr, Burgaw, NC 28425

...

$240,000

- $25,000 per Acre
- 10 Acres
- Land

0 Crooked Run, Willard, NC 28478

...

Seller is only selling this

...

/38

$262,900

- 1,782 Sq Ft
- 2.5 Baths
- 3 Beds

994 Test Farm Rd, Wallace, NC 28466

Come see this beautiful 3 bedroom 2.5 bath home! Fully renovated, move in ready home with a bonus room sitting on one acre in a country setting with No restrictions. This home is in the highly desirable Penderlea school district!Brand new kitchen cabinets, stainless steel appliances, and granite countertops! New laminate flooring and paint throughout. All bathrooms have new toilets, vanities,

Daniel Jeeves BlueCoast Realty Corporation

994 Test Farm Rd, Wallace, NC 28466

...

/13

$248,000

- $9,932 per Acre
- 25 Acres
- Land

24ac Bay, Wallace, NC 28466

This nearly 25-acre property in Pender County offers a mix of cleared farmland and wooded areas, making it a great fit for farming, homesteading, or investment. Split by Bay Road, the south side has over five acres with about an acre and a half cleared, while the north side includes approximately 19 acres with 12 acres in row crops. The land has a history of growing soybeans, corn, and tobacco.

Christina Asbury Coldwell Banker Sea Coast Advantage

24ac Bay, Wallace, NC 28466

...

/27

$279,900

- 1,352 Sq Ft
- 1.5 Baths
- 3 Beds

1560 Shaw Hwy, Rocky Point, NC 28457

*Buyer credits towards closing costs when using preferred lender up to $1500. Prosperity Home Mortgage.*** Charming Brick Ranch Modern Upgrade 1 AcreWelcome home to this beautifully updated 3-bedroom, 1.5-bath brick ranch, perfectly blending classic charm with modern convenience. Nestled on a spacious 1-acre lot with a fully fenced yard, this home offers privacy and plenty of room to roam.Step

Angela Bartlett Berkshire Hathaway HomeServices Carolina Premier Properties

1560 Shaw Hwy, Rocky Point, NC 28457

...

/43

$289,500

- 1,802 Sq F</content>
</result>

<result id="2">
<title>Other Real Estate & Homes</title>
<url>https://www.buddyblake.com/bolivia-homes-for-sale/other-homes-for-sale/</url>
<content>$203,000 3 Beds ⋅ 3 Baths Brick home on .79 Acre with 3 bedrooms, 2.5 bathrooms . Home has a new roof in 2020, and HVAC in Dec. 2020.

...

$187,500 3 Beds ⋅ 6 Baths Take the country road! A Traditional 2 Story home conveniently located minutes from Ocean Highway, Historic Wilmington, and ILM Airport. A 3 bedroom, 3 bath home on an oversized 1.36 acre lot. A bright and cheery great room, loaded with windows and plenty of light! Master Suite on the main level with a roomy Master bath. Adjacent is a second full bath/laundry room. An adorable brightly lit country kitchen with breakfast area and plenty of cabinetry. The dramatic stairway leads to two roomy guest rooms and the third Full Bath. Priced for a very quick sale, the home needs a little bit of gentle love on the exterior and some minor landscaping. A terrific opportunity to purchase an adorable starter home at a bargain basement price! A great place to call home! 995 Wild Magnolia Drive SE, Bolivia

...

$130,000 3 Beds ⋅ 2 Baths Affordable country living! This home sits on 2.57 acres with plenty of space to garden or to enjoy the outdoors in general and is only 10 minutes from the beach. The house has three bedrooms, two baths and an open floor plan with vaulted ceiling. The garage is ample in size with its 48 by 16 footprint. Updates include new exterior paint and a new kitchen floor in 2017, HVAC was installed in 2015 and a new roof in 2006. The house needs some TLC and is sold in as is condition. 1320 Midway Road SE, Bolivia</content>
</result>

<result id="3">
<title>200 Randolphville Rd NE, Bolivia, NC 28422 - MLS 100595868 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/nc/bolivia/200-randolphville-road-ne/pid_73038308/</url>
<content># 200 Randolphville Rd NE Bolivia, NC 28422

View All Photos

 $199,999 Sale Pending 

- For Sale
- Pending
- Single Family
- 2 Beds
- 1 Full Bath
- 1 Partial Bath
- 1,410 Sq. Ft.
- 5.52 Acres
- 1 Car Garage
- Updated 3 days ago

 Property Description 

5.52 ACRES + BRICK RANCH + ENDLESS POTENTIAL!! Nestled among mature trees on a beautiful 5.52-acre homesite, this classic brick ranch offers 2 bedrooms, 1.5 baths and with an attached garage, sunroom, dedicated laundry room and plenty of room to spread out. This well-built brick ranch offers a solid starting point for thoughtful updates, personalization and the opportunity to create value over time. Several important improvements are already in place, including a metal roof installed in 2016 and a new septic tank installed in 2026. Inside, you'll find a functional ranch-style layout with plenty of potential, plus a sunroom offering additional space to relax and enjoy views of the peaceful property. Outside is where this property really shines. Enjoy the privacy of your own acreage, mature hardwoods, open yard space and wooded acreage, with room for gardens, outdoor projects, recreation, pets and more. Whether you're looking for a primary residence, investment opportunity or a property where you can put in some sweat equity, there is so much possibility here. Enjoy the peaceful feel of country living while still being convenient to everything Brunswick County has to offer -- approximately 15 minutes to Oak Island for beach days and coastal fun and 15 minutes to Leland for shopping, dining and everyday conveniences. More than five acres, a brick ranch, sunroom, dedicated laundry room, metal roof and new septic tank -- Bring your vision and come see the possibilities!

### General

- Price: $199,999
- Taxes: $759 (2025)
- Status: Pending
- Type: Single Family
- Source: 2253
- MLS ID: 100595868
- Updated: 8/20/2026
- Added to Site: 9 day(s) ago

...

- Lot Size (Acres): 5.52
- Lot Size (Sq.</content>
</result>

<result id="4">
<title>105 W Wallace Street, Burgaw, NC, 28425 - Photos, Videos & More!</title>
<url>https://www.bhhscpp.com/property/745-100601539-105-w-wallace-street-burgaw-NC-28425</url>
<content>Address 105 W Wallace Street, Burgaw, NC 

Listing Type Active 

Price $ 244,500

##### Property Attributes

- MLS# 100601539
- Type Single Family
- Listing Status Active 
- County PENDER
- City Burgaw
- Neighborhood Burgaw
- Zip 28425
- Style Single Family Residence
- Year Built 1999
- Taxes$ 433
- Price$ 244,500
- Bedrooms 3
- Full Bathrooms 2
- Half Bathrooms 0
- Sqr Footage 1081
- Lot Size 0.12 Acres

###### North Carolina Regional MLS (NCRMLS)

##### Property Description

 Completely renovated and move-in ready, this thoughtfully updated 3-bedroom, 2-bath home combines stylish finishes with extensive improvements throughout. The home features an all-new roof, HVAC system, electrical, plumbing, flooring, kitchen cabinets, bathrooms, and tankless water heater that is tied into natural gas. With its major systems and finishes newly updated, buyers can move in with confidence and avoid many of the costly repairs often associated with older homes. Welcoming design choices give the home plenty of character, while the efficient floor plan makes excellent use of every space. Located in the growing small town of Burgaw, this home offers a quieter pace of life, local charm, and convenient access to everyday essentials--all approximately 30 minutes from Wilmington. If you're looking for a beautifully renovated, low-maintenance home that feels fresh from top to bottom, 105 W Wallace Street is ready to welcome you!

...

| Price History | |
| --- | --- |
| 9/4/2026 | Listed $249,500 |
| 9/16/2026 | 3$244,500 |

...

| Total Stories | 1 |
| Basement (Y/N) | No |</content>
</result>

<result id="5">
<title>Pender County Real Estate | Pender County Homes</title>
<url>https://www.coastalcarolinaproperties.com/pender-county-nc-real-estate/?page=3</url>
<content>130 Whitestocking Ext, Burgaw $60,000 

Corner homesite with a head start! Approximately 2.38 acres at the corner of Heights Drive and Whitestocking Extension in Burgaw's River Heights community.

...

114 Antler Dr, Hampstead $289,000 

Tucked away on over half an acre in Hampstead, this inviting home offers added privacy while remaining conveniently close to the beaches. With established rentals and gre...

- 3 Beds</content>
</result>
---

Title: Pender County NC Homes under $300,000
URL: https://www.homes.com/pender-county-nc/under-300k/
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\e729307f-24b9-47af-b07b-e2496b6b691f.txt
Size: 23.5 KB, 734 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---


### Turn 13 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [372 Mallard Roost Drive, Burgaw, NC 28425 | MLS #100593158 | Cadence Realty](https://www.cadencerealty.com/realestate/details/142067802/372-mallard-roost-drive-burgaw-nc-28425)
2. [Cascade on 2.04 Acres Undeveloped Land in Burgaw — Burgaw, NC House & Land Package | Modular Home Source](https://modularhomesource.com/nc/burgaw/2-04-acres-undeveloped-land-in-burgaw-o92x8u)
3. [](https://wilmington.craigslist.org/search/rea?query=Burgaw&s=293)
4. [223 Blue Top Road, Jacksonville, NC 28540 | MLS 100603688 | Listing Information | Innovate Real Estate](https://www.innovateonline.com/homes-for-sale/223-Blue-Top-Road-Jacksonville-NC-28540-439510737)
5. [2051 Burgaw Hwy, Jacksonville, NC 28540 | 16 Photos  - Movoto](https://www.movoto.com/jacksonville-nc/2051-burgaw-hwy-jacksonville-nc-28540/pid_av2774o4jh/)

Synthesis:
Yes—372 Mallard Roost Dr, Burgaw is a new 3-bed/2-bath manufactured home on 1.18 acres for $279,900, but it has a crawl space, not a basement [1]. A new modular build on 2.04 acres in Burgaw is estimated at $267,593 all-in, though no basement is indicated [2]. No listed option meets all criteria: modular, basement, acreage, and under $300,000.

Highlights:
<result id="1">
<title>372 Mallard Roost Drive, Burgaw, NC 28425 | MLS #100593158 | Cadence Realty</title>
<url>https://www.cadencerealty.com/realestate/details/142067802/372-mallard-roost-drive-burgaw-nc-28425</url>
<content>372 Mallard Roost Drive, Burgaw, NC 28425 | MLS #100593158 | Cadence Realty

...

$279,900

- 3 bd
- 2 ba
- 1,703 sqft
- 1.18 acres

372 Mallard Roost Drive Burgaw, NC 28425

Single Family

Active 

- Virtual Tour

Virtual Tour
- Photo Gallery

Images
- Share

Share

- 84 days on site
- 130 views

Take a look at this brand-new manufactured home at 372 Mallard Roost Dr. Offering 3 bedrooms, 2 bathrooms, and 1,703 square feet, this recently installed home sits in a peaceful, secluded setting surrounded by mature trees. Inside, the split-bedroom floor plan centers around a spacious living area that opens naturally to the dining space and kitchen, providing plenty of room for both everyday living and entertaining. The kitchen features a large center island, abundant cabinetry, and convenient access to a dedicated laundry room. The primary suite is privately situated and includes a walk-in closet and oversized en-suite bathroom. On the opposite side of the home, both guest bedrooms also offer walk-in closets, providing excellent storage throughout. Enjoy a quiet country setting while remaining within easy reach of Burgaw, Wilmington, and surrounding areas. With modern finishes, generous living space, and the opportunity to own a brand-new home in a tranquil setting, 372 Mallard Roost Dr is ready to welcome its first owner. Sister home next door: 388 Mallard Roost Dr, a new 3BD/2BA home on 1.81 acres at $315,000, with completion expected in mid-November 2026, a unique opportunity for family or friends to live close by while keeping their own space and privacy.

- Property Type

Residential
- Lot

1.18 acres

#### Association/HOA

- Association: No

...

#### Building Information

- New Construction: Yes
- Year Built: 2026

#### Location/Region

- County Or Parish: Pender
- Subdivision Name: Not In Subdivision

#### General Information

- Listing Terms: Cash,Conventional,FHA,USDA Loan,VA Loan
- Parcel Number: 3322-98-4275-0000
- Property Sub Type: Manufactured Home
- Property Type: Residential
- Special Listing Conditions: Standard
- Zoning: RA

### Interior

#### Parking Information

- Garage: No

#### Beds/Baths

- Bathrooms Full: 2
- Bathrooms Half: 0
- Bathrooms Total: 2
- Bedrooms Total: 3

#### Building Interior

- Building Area Total: 1703.0

#### General Information

- Entry Level: 1
- Fireplace: No
- Foundation Details: Crawl Space
- Interior Features: Master Downstairs
- Levels: One
- Living Area: 1703.00
- Living Area Units: Square Feet
- Rooms Total: 6
- Stories Total: 1

#### Parking Information

- Parking Features: Gravel,Off Street

#### Lot Information

- Frontage Type: See Remarks
- Lot Size Acres: 1.18
- Lot Size Area: 1.18
- Lot Size Dimensions: 190' x 275'
- Lot Size Square Feet: 51401.00
- Lot Size Units: Acres
- Water Source: Well

...

#### Building Exterior/Construction

- Attached Garage: No
- Construction Materials: Vinyl Siding,Wood Frame
- Patio And Porch Features: Deck
- Roof: Shingle
- Structure Type: Wood Frame

...

## History

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 10/22/2026 Source: Hive MLS | Price Reduction | $279,900 -1.8% | |
| 9/18/2026 Source: Hive MLS | Price Reduction | $284,900 -1.7% | |
| 9/2/2026 Source: Hive MLS | Price Reduction | $289,800 -0.0% | |
| 8/1/2026 Source: Hive MLS | Added to Database | August 01, 2026 | |</content>
</result>

<result id="2">
<title>Cascade on 2.04 Acres Undeveloped Land in Burgaw — Burgaw, NC House & Land Package | Modular Home Source</title>
<url>https://modularhomesource.com/nc/burgaw/2-04-acres-undeveloped-land-in-burgaw-o92x8u</url>
<content># 2.04 Acres Undeveloped Land in Burgaw

2.04 acres · land listed at $70,000

Imagine a brand-new Cascade built on this 2.04-acre lot in Burgaw, North Carolina — the land plus the build, from $267,593 all-in.

## Cascade

3 bd · 2 ba · 1,303 sqft

Lot

$70,000

Home (build)

$171,820

Site work (est)

$25,773

All-in total $267,593

Starting at $1,734/mo

## Site work breakdown

Excavation, utilities, and permits to put a home on raw land — the line buyers most often forget. Rough placeholder until we pull this lot's data.

- Site work (flat placeholder)$25,773

...

## Putting the Cascade on this lot

The Cascade is a 3-bed, 2-bath plan at 1,303 sqft — right-sized for these 2.04 acres. We pair each Southeast lot with a floor plan that fits for the parcel, then price out the full build so the number is honest.

...

## About this 2.04-acre lot

This 2.04-acre parcel near Burgaw is listed at $70,000 for the land. It's the starting point for a Cascade build — reach your local home consultant for site specifics like access, slope, and utilities.

...

Land sold as-is; the home is a separate build — render is a model.</content>
</result>

<result id="3">
<title></title>
<url>https://wilmington.craigslist.org/search/rea?query=Burgaw&s=293</url>
<content>wilmington, NC real estate "Burgaw" - craigslist

...

craigslist

# Real Estate "Burgaw" in Wilmington, NC

see also

1. 88-ac Tract on Rockfish Creek --- Partially Cleared$375,000 Willard
2. Modular Home Fixer Upper on 0.93 Acres - $129,900$129,900
3. Lot for rent, mobile home or modular home$0 Burgaw, NC</content>
</result>

<result id="4">
<title>223 Blue Top Road, Jacksonville, NC 28540 | MLS 100603688 | Listing Information | Innovate Real Estate</title>
<url>https://www.innovateonline.com/homes-for-sale/223-Blue-Top-Road-Jacksonville-NC-28540-439510737</url>
<content>New Pending $305,000 

# 223 Blue Top Road Jacksonville, NC 28540 

 Manufactured Home Residential

 3 Beds 

 2 Baths 

 1,498 Sq. Ft. 

 3.85 Acre Lot

 

See All 79 Photos

 Courtesy: Jackson Chinchay - Keller Williams Innovate-Wilmington 

#### Description for 223 Blue Top Road Jacksonville, NC 28540 

Back on Market - No Fault of Home or Seller. Spacious 3-Bed Country Estate on 3.85 Serene Acres with Extensive Gardens. Discover your own private retreat on nearly four sprawling acres, offering the perfect blend of country tranquility and modern comfort. This beautifully maintained 3-bedroom, 2-bath manufactured home is nestled on 3.85 lush, tree-lined acres, creating a secluded oasis that feels worlds away from the city. The exterior boasts charming grey siding, a classic green roof, a welcoming covered front porch with steps, and a large sun deck--ideal for relaxing and enjoying the scenic view. A Gardener's and Homesteader's Paradise Prepare to be impressed by the established, meticulously maintained, fenced-in ''Garden of Eden.'' This expansive plot is ready for your sustainable living dreams, featuring defined raised beds and a custom-built arbor over a central walkway. Versatile Outbuildings The property includes two versatile outbuildings to fit all your needs. A large, high-clearance metal barn provides abundant space for parking RVs, boats, or equipment, complete with an attached workshop. Additionally, a charming, finished separate tiny house/guest cottage sits adjacent to the main home, perfect for a home office, studio, or private guest suite.

...

#### Property Details 

 MLS# 100603688 Property Type Residential - Manufactured Home, 1 Story Bedrooms 3 Bathrooms 2 Full Year Built 2017 County Onslow 

 Lot Size 3.85 Acres 

 Water Well Stories 1 Construction Vinyl Siding, Frame Sewer Septic Tank 

 Square Feet 1,498 sq. ft 

 Total Rooms 7 Carport: Yes - 2 spaces Development Not In Subdivision Other Utilities Other Utilities 

School Information

 District Onslow Elementary Meadow View Middle Southwest High Southwest 

 Bathrooms 

 Full Baths: 2 Total Bathrooms: 2

 Detailed Room Information 

Laundry
: Washer Hookup, Laundry Room

...

: Electric Range, Refrigerator, Dishwasher, Pantry

 Interior Features 

Appliances
: Refrigerator, Dishwasher, Electric Range

Flooring
: Carpet

Cooling
: Central Air

Heating
: Electric Heating, Heat Pump 

Plumbing
: Electric Water Heater

Basement
: None, Crawl Space

Doors/Windows
: Window Coverings

Accessibility
: Baths Accessible Full Bath

Additional Interior Features
: Master Downstairs, Ceiling Fan(s), Pantry

 Exterior / Lot Features 

Parking
: 2 Carport Spaces - Gravel, On Site

...

Lot Dimensions

...

: R-20

...

Financial Considerations 

 assessments $249,707 

 Tax/Property ID 331f-13 Tax Amount $1,026 Tax Year 2026</content>
</result>

<result id="5">
<title>2051 Burgaw Hwy, Jacksonville, NC 28540 | 16 Photos  - Movoto</title>
<url>https://www.movoto.com/jacksonville-nc/2051-burgaw-hwy-jacksonville-nc-28540/pid_av2774o4jh/</url>
<content>Sold on 06/06/2025

# 2051 Burgaw Hwy, Jacksonville, NC 28540

 $162,000

 Last sold 06/06/2025 for $166K

- 3

bed
- 2

bath
- 1,107

Sqft ($151/Sqft)

 Manufactured not for sale 

## About 2051 Burgaw Hwy

| Property type Manufactured | Neighborhood Not In Subdivision | Year built 1992 | HOA fee $0/month | Lot size 1 Acre | Learn about the Movoto estimate Movoto estimate $139K-$184K |
| --- | --- | --- | --- | --- | --- |

Property description

Come check out this cute mobile home, that is in excellent shape! Situated on a 1 acre lot, and on a permanent foundation, this home has been lovingly taken care of and only has 1 owner! with 3 bedrooms and 2 full baths, with a cozy dining nook and large sunny picture window in the living room, this home is sure to please! There is a large deck off the back and a very large utility shed. The azaleas are in full bloom and looking spectacular! Less than $200k, no city taxes, and close to all schools, this home will go fast!

Listed by

Listing Agent - Judy P Lewis

Listing Agent Contact: 910-938-1976

Listing Office - Berkshire Hathaway HomeServices Carolina Premier Properties

MLS#100500656 • last updated 1 year ago

Movoto checked Hive MLS for data 4 minutes ago

| Overview | |
| --- | --- |
| Heating | Heat Pump, Electric |
| Levels/Style | One, Steel Frame, 1 |
| MLS # | 100500656 |
| SubType | Manufactured Home |
| Living Area | 1107 |
| Status | Closed |
| Lot Size (Acres) | 1 |
| Lot Size (SqFt) | 43560 |
| Year Built | 1992 |

| Interior | |
| --- | --- |
| Total # of Bathrooms | 2 |
| # of Full Baths | 2 |
| Total # of Bedrooms | 3 |
| Total # of Rooms | 5 |
| Flooring | Carpet, Vinyl |

...

| Fireplace | None |

...

| Location | |

...

| Subdivision | Not In Subdivision |
| Elementary School | Southwest |

...

| High School District | Onslow |

...

| APN | 4469 |
| Zoning | RA |
| Directions | Hwy 53, Approximately 3 Miles Down On The Left, Right Before The Pony Farm/Murrell Hill Intersection |

...

## Movoto home value estimate for 2051 Burgaw Hwy 

Estimate $162K range $139K-$184K

$162K

Range: $139K-$184K

Last 30 days 

## Property history for 2051 Burgaw Hwy 

Price Changed on Jun 6, 2025 to $166,900

- Jun 2025

 MLS # 100500656
- Jun 6, 2025 Sold

$166,900 
- Apr 14, 2025 Pending

— 
- Apr 11, 2025 Listed

$169,900 
- Jun 2025

 Public Records
- Jun 6, 2025 Sold

$167,000 (-1.7%)</content>
</result>
---


### Turn 14 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find any Active basement houses on acreage under $300k near Wilmington.","search_term":"\"basement\" acres Wilmington Burgaw Rocky Point Castle Hayne NC for sale $199000 $299000"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Check 197 E Marney Burgaw for construction type, septic, basement, Active status.","search_term":"197 E Marney Dr Burgaw NC 28425 listing septic basement manufactured"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Search Jacksonville and Wallace for site-built houses over 1 acre under $300k.","search_term":"Jacksonville NC Wallace NC brick ranch 2 acres septic under $275000 Active no HOA"}
- namespace: cursor
- toolName: WebSearch

### Turn 15 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [4841 Nc Hwy 133, Rocky Point, NC 28457 - MLS 100593424 - Coldwell Banker](https://www.coldwellbankerhomes.com/carolinas/4841-nc-hwy-133/pid_72854744/)
2. [Lot 4 Us Hwy 117, Burgaw, NC 28425 | MLS# 100577631 | Houzeo](https://www.houzeo.com/homes/lot-4-us-hwy-117-burgaw-nc-28425/hzid_f75edeb3)
3. [Lot 5 E Main Street, Burgaw, NC 28425 | MLS# 100577614 | Houzeo](https://www.houzeo.com/homes/lot-5-e-main-street-burgaw-nc-28425/hzid_76059aae)
4. [10404 Nc 210, Rocky Point, NC 28457 | MLS# 100567880 | Houzeo](https://www.houzeo.com/homes/10404-nc-210-rocky-point-nc-28457/hzid_e97f8551)
5. [0 Riverview Dr, Burgaw, NC 28425 | MLS# 100505655 | Redfin](https://www.redfin.com/NC/Burgaw/0-Riverview-Dr-28425/home/185751632)

Synthesis:
No matching acreage listings in the $199,000–$299,000 range appear in these results. The closest in price is 4841 NC Hwy 133, Rocky Point: 0.79 acres for $270,000, but it is a fixer-upper home, not land [1]. Available land listings are priced below your range: 2.17 acres for $99,000 [2], 4.48 acres for $139,000 [3], and 2.03 acres for $109,000 [4].

Highlights:
<result id="1">
<title>4841 Nc Hwy 133, Rocky Point, NC 28457 - MLS 100593424 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/carolinas/4841-nc-hwy-133/pid_72854744/</url>
<content>4841 Nc Hwy 133, Rocky Point, NC 28457 - MLS 100593424 - Coldwell Banker

# 4841 Nc Hwy 133 Rocky Point, NC 28457

View All Photos

 $270,000 

- For Sale
- Active
- Single Family
- 3 Beds
- 2 Full Baths
- 2,072 Sq. Ft.
- 0.79 Acres
- 2 Car Garage

Bring your vision and restore this property to its former glory! Located along the highly traveled NC Highway 133 corridor in the growing Rocky Point community, this property offers exceptional potential for homeowners, investors, or entrepreneurs seeking a value-add opportunity. The existing home is ready for renovation and provides the perfect canvas to create your dream residence, rental investment, or future business location (subject to approvals). Currently zoned residential, the property may offer the potential for commercial rezoning, making it an attractive opportunity for those looking to capitalize on the area's continued growth and increasing demand for highway frontage. Conveniently located with easy access to Wilmington, Burgaw, and Interstate 40, this property combines visibility, accessibility, and future upside. Whether you're looking to renovate, invest, or explore future development possibilities, this is a rare opportunity to secure a property with both residential appeal and potential commercial value. Property is being sold as-is. Buyers should verify all zoning, rezoning potential, and intended uses with the appropriate governmental authorities.

## Full Property Details for 4841 Nc Hwy 133

### General

- Price: $270,000
- Taxes: $1,136 (2025)
- Status: Active
- Type: Single Family
- Source: 2253
- MLS ID: 100593424
- Updated: 9/12/2026
- Added to Site: 112 day(s) ago

...

### Location

- County: Pender
- Subdivision: Not In Subdivision 
- Driving Directions: From Castle Hayne North on 117 Turn Left on 133 Home will be on the right at the 210 Crossroads.

...

- Sewer: Septic Tank
- Water: County Water

...

### Structural Information

- Structure Type: Wood Frame, Stick Built
- Construction: Vinyl Siding, Wood Frame
- Basement Desc.: None
- Roof: Metal
- Windows: Storm Window(s)
- Entry Floor Number: 1
- Square Feet: 2,072
- Year Built: 1932
- Property Condition: Fixer

### Lot Features

- Lot Size (Acres): 0.79
- Lot Size (Sq. Ft.): 34,412
- Lot Dimensions: irregular
- Frontage: City Street, State Road, Paved, Paved
- Lot Features: Level, Corner Lot, Irregular Lot
- Zoning: RP
- Fencing (Description): None

### Financial Considerations

- For Sale: Yes
- Price Per Sq. Ft.: $130.31
- Assessment Amount: $99,626
- Tax Amount: $1,136.48
- Tax Year: 2025
- Terms: Cash, Other

...

## Price & Sales History for 4841 Nc Hwy 133 Get Price Alerts and Save Property 

Date Details Price Change Source

9/28/2026 Sold $180,000 -33.33% Public Record

8/27/2026 Price Reduced $270,000 -9.7% MLS

8/03/2026 Listed $299,000 — MLS

Disclaimer: Historical sales information is derived from public records provided by the county offices. Information is not guaranteed and should be independently verified.</content>
</result>

<result id="2">
<title>Lot 4 Us Hwy 117, Burgaw, NC 28425 | MLS# 100577631 | Houzeo</title>
<url>https://www.houzeo.com/homes/lot-4-us-hwy-117-burgaw-nc-28425/hzid_f75edeb3</url>
<content>Lot 4 Us Hwy 117, Burgaw, NC 28425 | MLS# 100577631 | Houzeo

For Sale

Street View

$99,000

- -- Bed
- -- Bath 
- 2.17 acres lot 

# Lot 4 Us Hwy 117, Burgaw, NC 28425

## $99,000

Get Pre-Approved

- Residential Lot
- Built in -
- $-- HOA
- 2.17 acres lot
- $45,622/acre

## Description

Over two acre lot located in St. Helena Township, a farming and residential community off Hwy 117 between Rocky Point and Burgaw. Nice wooded lot in a rural country setting with paved road frontage, suitable for your site built or modular home. No manufactured homes allowed. Great for horses, vineyards or gentleman's farm. A current septic permit has been issued for a 3 bedroom home. Great chance to own acreage only 20+ minutes from Wilmington. Not in a flood zone! Three other lots adjacent also for sale.

- Houzeo last checked: 5 hours ago
- Listing updated: June 2, 2026 at 10:36 pm
- Listing Provided by: The Rieker Team (910) 795-6193 | Intracoastal Realty Corporation (910) 256-4503
- Source: Hive MLS-NC | MLS#: 100577631 

## Property Details

- #### Status

Active
- #### Type

Land
- #### No. of Stories

-
- #### County

Pender County
- #### City

Burgaw
- #### Neighborhood

--
- #### Year Built

-
- #### HOA Fees

-
- #### Finished Area

- sqft
- #### Lot Size

2.17 acres lot
- #### Basement Area

- sqft
- #### MLS Name

Hive MLS
- #### MLS Number

100577631
- #### MLS Status

Active
- #### Days on Market

54</content>
</result>

<result id="3">
<title>Lot 5 E Main Street, Burgaw, NC 28425 | MLS# 100577614 | Houzeo</title>
<url>https://www.houzeo.com/homes/lot-5-e-main-street-burgaw-nc-28425/hzid_76059aae</url>
<content>Lot 5 E Main Street, Burgaw, NC 28425 | MLS# 100577614 | Houzeo

For Sale

Street View

$139,000

- -- Bed
- -- Bath 
- 4.48 acres lot 

# Lot 5 E Main Street, Burgaw, NC 28425

## $139,000

- Residential Lot
- Built in -
- $-- HOA
- 4.48 acres lot
- $31,027/acre

## Description

Over four acre lot located in St. Helena Township,a farming and residential community off Hwy 117 between Rocky Point and Burgaw. Nice wooded lot in a rural country setting with paved road frontage, suitable for your site built or modular home. No manufactured homes allowed. Great for horses, vineyards or gentleman's farm. A current septic permit has been issued for a 2 bedroom home. Great chance to own acreage only 20+ minutes from Wilmington. Not in a flood zone! There are three other lots adjacent also for sale.

- Houzeo last checked: 5 hours ago
- Listing updated: June 2, 2026 at 10:36 pm
- Listing Provided by: The Rieker Team (910) 795-6193 | Intracoastal Realty Corporation (910) 256-4503
- Source: Hive MLS-NC | MLS#: 100577614 

## Property Details

- #### Status

Active
- #### Type

Land
- #### No. of Stories

-
- #### County

Pender County
- #### City

Burgaw
- #### Neighborhood

--
- #### Year Built

-
- #### HOA Fees

-
- #### Finished Area

- sqft
- #### Lot Size

4.48 acres lot
- #### Basement Area

- sqft
- #### MLS Name

Hive MLS
- #### MLS Number

100577614
- #### MLS Status

Active
- #### Days on Market

54</content>
</result>

<result id="4">
<title>10404 Nc 210, Rocky Point, NC 28457 | MLS# 100567880 | Houzeo</title>
<url>https://www.houzeo.com/homes/10404-nc-210-rocky-point-nc-28457/hzid_e97f8551</url>
<content>10404 Nc 210, Rocky Point, NC 28457 | MLS# 100567880 | Houzeo

For Sale

Deal Alert? 

Street View

$109,000

- -- Bed
- -- Bath 
- 2.03 acres lot 

# 10404 Nc-210, Rocky Point, NC 28457

## $109,000

Get Pre-Approved

- Residential Lot
- Built in -
- $-- HOA
- 2.03 acres lot
- $53,695/acre

## Description

Welcome to this 2.03-acre lot in Rocky Point! Enjoy the benefits of country living while staying close to everyday conveniences like grocery stores and local dining. Located just 20 minutes from Wilmington, this property offers no HOA and plenty of flexibility. The existing home on the property conveys at no value. Buyer is responsible for all due diligence, including any investigation into septic and well. The property may have the potential to connect to county water; however, the buyer is responsible for verifying availability and costs. Whether you're planning a stick-built, modular, or manufactured home, this lot gives you the freedom to build what fits your ne...

- Houzeo last checked: 23 minutes ago
- Listing updated: April 22, 2026 at 10:44 pm
- Listing Provided by: Paula Beasley (910) 262-0257 DRE #323555 | REAL Broker LLC (919) 348-2585
- Source: Hive MLS-NC | MLS#: 100567880 

## Property Details

- #### Status

Active
- #### Type

Land
- #### No. of Stories

-
- #### County

Pender County
- #### City

Rocky Point
- #### Neighborhood

--
- #### Year Built

-
- #### HOA Fees

-
- #### Finished Area

- sqft
- #### Lot Size

2.03 acres lot
- #### Basement Area

- sqft
- #### MLS Name

Hive MLS
- #### MLS Number

100567880
- #### MLS Status

Active
- #### Days on Market

103
- #### Cumulative Days on Market

6</content>
</result>

<result id="5">
<title>0 Riverview Dr, Burgaw, NC 28425 | MLS# 100505655 | Redfin</title>
<url>https://www.redfin.com/NC/Burgaw/0-Riverview-Dr-28425/home/185751632</url>
<content>0 Riverview Dr, Burgaw, NC 28425 | MLS# 100505655 | Redfin

For sale

$79,000

Land

1.49

acres (lot)

# 0 Riverview Dr, Burgaw, NC 28425

## About this home 

 * * * New Price * * * Discover a rare opportunity to own nearly 1.5 acres of pristine waterfront property along the scenic Cape Fear River in Burgaw, North Carolina. This expansive homesite offers the perfect blend of peaceful riverfront living and easy access to the vibrant coastal lifestyle of nearby Wilmington. Whether you're dreaming of building your forever home or a relaxing weekend getaway, this lot is a blank canvas--complete with the potential for your own private dock, providing direct access to the water. Imagine starting your day with coffee and sweeping river views, casting a line from your dock, or boating into downtown Wilmington in just 30 minutes. This is riverfront living at its finest. Nestled just outside Wilmington, Burgaw is a hidden gem where Southern hospitality meets a laid-back lifestyle. ... It's ideal for anyone seeking ... Whether you're relocating, retiring, or investing, Burgaw delivers the perfect mix of small-town charm and urban proximity. Your riverfront sanctuary awaits! 

Vacant land Property Type

1.49 acres Lot Size

$53,020 Price/Acres

$25/mo HOA Dues

Listed by Cassie Iventosch • The Saltwater Agency LLC 

Listed by John OConnor • The Saltwater Agency LLC 

Listing updated: Sep 25, 2026 at 09:47am

Redfin checked: 2 minutes ago

528 days on Redfin • 218 views • 5 favorites

...

## Property details

...

- Interior features
- Wooded topography

...

- Exterior features
- On waterfront with waterfront access
- Has view
- Wooded lot
- Frontage length approximately 120 feet
- Unimproved private road frontage
- Directions: From I-40, take exit 398 to Burgaw, head right on 53 for 3–4 miles. Turn on Old Ramsey Rd (dirt road) and Riverview Rd will be a mile down on the right.

- Home design
- Vacant residential land (Residential Lot)
- Zoning: RA
- Subdivision: Alligator Lakes Estates

- Parking
- Access via private, unimproved road

- Construction
- Vacant land (no structures)

- HOA & community
- Has homeowners association with an annual fee of $300 (approximately $25/month)

...

## Sale and tax history for 0 Riverview Dr

Date Event Price

Hive MLS #100505655

May 14, 2026 Price Changed $79,000

Jan 5, 2026 Price Changed $89,000

May 6, 2025 Listed $99,000

...

Vacant Land

County

Pender County

APN

3340-98-4260

Parking Spaces

Basement

Accessible

HOA Dues</content>
</result>
---


### Turn 16 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [197 E Marney Dr, Burgaw, NC – Join the Waitlist | Unlisted](https://prod.unlistedhomes.com/property/197-e-marney-dr-burgaw-nc-28425/95139317)
2. [Waterfront Real Estate Auction – 197 E Marney Dr, Burgaw, NC | Port City Auctions & Estate Services](https://portcityauctionsandestateservices.hibid.com/catalog/770319/waterfront-real-estate-auction---197-e-marney-dr--burgaw--nc)
3. [Public Auction Sale: Waterfront Real Estate Auction  197 E Marney Dr, - Burgaw, NC](https://www.auctionzip.com/Listings/4169972.html)
4. [1d E Marney Drive, Burgaw, NC 28425 | 100539107 | Hadley Properties](https://hadleyproperties.net/property-search/listings/detail/1d-e-marney-drive-burgaw-nc-28425-100539107/)
5. [Auction in Burgaw, North Carolina. Waterfront Real Estate Auction  197 E Marney Dr, Burgaw, NC](https://www.auctionguide.com/auction/waterfront-real-estate-auction-197-e-marney-dr-2026-9-20-218029/)

Synthesis:
197 E Marney Dr is a 1998-built, one-story, 3-bedroom/2-bath, 1,656-sq-ft waterfront single-family home—not a manufactured home—and no basement is indicated. [1] The auction listing specifically directs buyers to verify septic-system condition and records; it does not confirm whether a septic system exists or its status. [2][3]

Highlights:
<result id="1">
<title>197 E Marney Dr, Burgaw, NC – Join the Waitlist | Unlisted</title>
<url>https://prod.unlistedhomes.com/property/197-e-marney-dr-burgaw-nc-28425/95139317</url>
<content>197 E Marney Dr, Burgaw, NC – Join the Waitlist | Unlisted

Not on the market — yet. Join the waitlist for 197 E Marney Dr, a 3 bed, 2 bath single family residence in Burgaw, NC. See photos, home facts, and neighborhood insights on Unlisted.

### Details

- Beds: 3
- Baths: 2
- Built: 1998
- Size: 1656 sq ft
- Stories: 1
- Rooms: 8
- Fireplaces: 1
- Type: Single Family Residence

### Home Values

- Tax Value (2025): $349,868
- AVM Estimate: $219,999
- Last Sold (2020): $72,500

...

- Fireplace</content>
</result>

<result id="2">
<title>Waterfront Real Estate Auction – 197 E Marney Dr, Burgaw, NC | Port City Auctions & Estate Services</title>
<url>https://portcityauctionsandestateservices.hibid.com/catalog/770319/waterfront-real-estate-auction---197-e-marney-dr--burgaw--nc</url>
<content>Waterfront Real Estate Auction – 197 E Marney Dr, Burgaw, NC

 Online Only Auction 

 

197 E Marney Dr. 

Burgaw, NC 28425 

 Date(s) 8/18/2026 - 9/20/2026 

 Soft close will start on Sunday September 20th 2026 

Waterfront Real Estate Auction – 197 E Marney Dr, Burgaw, NC Don't miss this opportunity to bid on a waterfront home plus an adjoining waterfront lot in Burgaw, North Carolina! This auction consists of TWO SEPARATE PARCELS/LOTS that are adjacent to one another, offering approximately 2.44 combined acres of waterfront property. LOT 1 – WATERFRONT HOME | APPROX. 1.3 ACRES The first parcel consists of approximately 1.3 acres and is improved with a residential home. According to Pender County GIS, the home features: 3 bedrooms 2 bathrooms Approximately 1,656 sq. ft. Waterfront setting LOT 2 – VACANT WATERFRONT LAND | APPROX. 1.14 ACRES The second parcel is a separate adjoining lot consisting of approximately 1.14 acres. This parcel is: Waterfront Wooded Vacant land No structures currently located on the property Together, the two separate parcels offer approximately 2.44 acres, providing a unique opportunity to purchase a waterfront home along with an adjoining wooded waterfront lot. IMPORTANT: The home and adjoining vacant land are two separate lots/parcels. Buyers should review the auction lot information carefully to determine how each parcel is being offered and sold. Property is being sold AS-IS, WHERE-IS. Buyers are encouraged to perform all due diligence regarding acreage, boundaries, access, waterfront access, utilities, zoning, flood zones, septic systems, building requirements, square footage, and permitted uses prior to bidding. All acreage, bedroom, bathroom, square footage, and property information is approximate and should be independently verified by the buyer. For additional information, auction terms, bidding requirements, or to schedule a property preview, please contact: Port City Auctions & Estate Services NCAF# 11043 910-371-8505 realestate@portcityauctions.com Listing Agent Kolby Lamp 704-438-4155 kolby@portcityauctions.com

 Past Auction</content>
</result>

<result id="3">
<title>Public Auction Sale: Waterfront Real Estate Auction  197 E Marney Dr, - Burgaw, NC</title>
<url>https://www.auctionzip.com/Listings/4169972.html</url>
<content># Waterfront Real Estate Auction 197 E Marney Dr,

 Sun Sep 20 - 06:00PM

 197 E Marney Dr., Burgaw, NC Click to Map

## Port City Auctions & Estate Services

...

Waterfront Real Estate Auction – 197 E Marney Dr, Burgaw, NC

Running now through Sunday, September 20th with a soft close at 6pm 

Waterfront Real Estate Auction – 197 E Marney Dr, Burgaw, NC

Don't miss this opportunity to bid on a waterfront home plus an adjoining waterfront lot in Burgaw, North Carolina!

This auction consists of TWO SEPARATE PARCELS/LOTS that are adjacent to one another, offering approximately 2.44 combined acres of waterfront property.

LOT 1 – WATERFRONT HOME | APPROX. 1.3 ACRES

The first parcel consists of approximately 1.3 acres and is improved with a residential home. According to Pender County GIS, the home features:

3 bedrooms

2 bathrooms

Approximately 1,656 sq. ft.

Waterfront setting

LOT 2 – VACANT WATERFRONT LAND | APPROX. 1.14 ACRES

The second parcel is a separate adjoining lot consisting of approximately 1.14 acres. This parcel is:

Waterfront

Wooded

Vacant land

No structures currently located on the property

Together, the two separate parcels offer approximately 2.44 acres, providing a unique opportunity to purchase a waterfront home along with an adjoining wooded waterfront lot.

IMPORTANT: The home and adjoining vacant land are two separate lots/parcels. Buyers should review the auction lot information carefully to determine how each parcel is being offered and sold.

Property is being sold AS-IS, WHERE-IS. Buyers are encouraged to perform all due diligence regarding acreage, boundaries, access, waterfront access, utilities, zoning, flood zones, septic systems, building requirements, square footage, and permitted uses prior to bidding.

All acreage, bedroom, bathroom, square footage, and property information is approximate and should be independently verified by the buyer.</content>
</result>

<result id="4">
<title>1d E Marney Drive, Burgaw, NC 28425 | 100539107 | Hadley Properties</title>
<url>https://hadleyproperties.net/property-search/listings/detail/1d-e-marney-drive-burgaw-nc-28425-100539107/</url>
<content>1d E Marney Drive, Burgaw, NC 28425 | 100539107 | Hadley Properties

# 1d E Marney Drive, Burgaw, NC 28425

$88,000

1.28 Acres

Listing Office: Stronglast Realty LLC

Lot 1D in the Mallard Roost subdivision sits directly on the Northeast Cape Fear river with over 100 feet of river frontage. The lot is freshly cleared, easily walkable, and gently sloping toward the river. Numerous tall, mature trees provide ample shade but allow sunlight to the ground for a comfortable site for a second home, RV camping, or a traditional camping site. A 5-bedroom septic permit recently issued by the County creates many options. Seller financing assistance up to one-half of the purchase price may be available.

Listing Agent: 

License Number: 

Offered by: Stronglast Realty LLC

Office Phone: 919-244-2435

Date Added: 10/31/2025 12:00:00 am

Last Update: 03/02/2026 01:12:21 am

Days on Market: 141

### Exterior

- General: None
- Other Structures: None

### Location

- Road/Access: Private Road, Not Maintained, River
- HOA Amenities: None
- Originating MLS: Hive MLS
- County: Pender

### Lot

- Topography: Cleared,Flood Plain,Sloped,Wooded
- Zoning: FA, Lot 1-D, Mallard Roost Subdivision, as shown in Map Book 24, Page 2, 3333-10-2479-0000
- View: River, Water
- Waterfront: 113
- Current Use: Vacant, Recreational

### Utilities

- Utilities: Electricity Available
- Sewer: None

### Financial

- Source: Hive MLS

### Property

- Type: Land
- Parcel #: 3333-10-2479-0000

...

11/01/2025 Active 11/01/2025$88,000

...

This property is currently available and was listed by Hive MLS on 10/31/2025 12:00:00 am. The MLS # for the property is MLS #100539107.</content>
</result>

<result id="5">
<title>Auction in Burgaw, North Carolina. Waterfront Real Estate Auction  197 E Marney Dr, Burgaw, NC</title>
<url>https://www.auctionguide.com/auction/waterfront-real-estate-auction-197-e-marney-dr-2026-9-20-218029/</url>
<content># Auction in Burgaw, North Carolina. Waterfront Real Estate Auction 197 E Marney Dr, Burgaw, NC

Status: Closed

This auction has closed

Type: Internet-only (timed) auction 

By: Port City Auctions, LLC

Web: https://www.portcityauctions.com 

At:

197 E Marney Dr., Burgaw, North Carolina, 28425. USA. tel: 910-900-8265 

Started: 18th Aug, 2026 … 

Ended: 20th Sep, 2026 … 

## Description

 Internet-only (timed) auction by Port City Auctions, LLC. Waterfront Real Estate Auction 197 E Marney Dr, Burgaw, NC. Waterfront Real Estate Auction 197 E Marney Dr, Burgaw, NC Don't miss this opportunity to bid on a waterfront home plus an adjoining waterfront lot in Burgaw, North Carolina! This auction consists of TWO SEPARATE PARCELS/LOTS that are adjacent to one another, offering approximately 2.44 combined acres of waterfront property. LOT 1 WATERFRONT HOME | APPROX. 1.3 ACRES The first parcel consists of approximately 1.3 acres and is improved with a residential home. According to Pender County GIS, the home features: 3 bedrooms 2 bathrooms Approximately 1,656 sq. ft. Waterfront setting LOT 2 VACANT WATERFRONT LAND | APPROX. 1.14 ACRES The second parcel is a separate adjoining lot consisting of approximately 1.14 acres. This parcel is: Waterfront Wooded Vacant land No structures currently located on the property Together, the two separate parcels offer approximately 2.44 acres, providing a unique opportunity to purchase a waterfront home along with an adjoining wooded waterfront lot. IMPORTANT: The home and adjoining vacant land are two separate lots/parcels. Buyers should review the auction lot information carefully to determine how each parcel is being offered and sold. Property is being sold AS-IS, WHERE-IS. Buyers are encouraged to perform all due diligence regarding acreage, boundaries, access, waterfront access, utilities, zoning, flood zones, septic systems, building requirements, square footage, and permitted uses prior to bidding. All acreage, bedroom, bathroom, square footage, and property information is approximate and should be independently verified by the buyer.</content>
</result>
---


### Turn 17 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [206 Sheffield Road, Jacksonville, NC 28546 (MLS #100608678) :: Carolina Coastal Group](https://www.carolinacoastalgroup.com/homes/206-Sheffield-Road/Jacksonville/NC/28546/181900798/)
2. [225 N Carole Drive, Jacksonville, NC 28546 | MLS 100616072 | Listing Information | California Realty | Berkshire Hathaway HomeServices California Properties](https://www.agentviewsites.com/homes-for-sale/225-N-Carole-Drive-Jacksonville-NC-28546-442150999)
3. [512 W Westbrook St Wallace, NC 28466 | MLS 100613263](https://www.carolinarealestatecentral.com/property-search/detail/87/100613263/512-w-westbrook-st-wallace-nc-28466/)
4. [Jacksonville NC Neighborhood Guide - The Whalen Team](https://www.desireewhalen.com/jacksonville-real-estate/)
5. [N/A, Jacksonville Property Listing: MLS® #100617713](https://www.northroprealty.com/listing/100617713-na-jacksonville-nc-28546/)

Synthesis:
No exact match appears in these results: every listed brick ranch is under 1.4 acres, while the only 2-acre requirement is unmet. The closest active, no-HOA, septic options are 206 Sheffield Rd, Jacksonville ($190,000, 0.34 acres) [1] and 225 N Carole Dr, Jacksonville ($200,000, 0.54 acres) [2]. Wallace’s 512 W Westbrook St is a brick ranch but only 0.32 acres and uses city sewer [3].

Highlights:
<result id="1">
<title>206 Sheffield Road, Jacksonville, NC 28546 (MLS #100608678) :: Carolina Coastal Group</title>
<url>https://www.carolinacoastalgroup.com/homes/206-Sheffield-Road/Jacksonville/NC/28546/181900798/</url>
<content># 206 Sheffield Road 

 Jacksonville, NC 28546 

- $190,000
- STATUS: Active 
- ON SITE: 36 Days 
- MLS #: 100608678

 UPDATED: 45 min ago 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

## Description

Classic 3 bedroom brick ranch at a great price! $10,000 use as you choose allowance. Affordable-No HOA and no city taxes. This home features an updated kitchen with stainless steel appliances, and backsplash. Good size 1 car garage. Additionally out back you will will find a storage building. Located close to Camp Lejeune Piney Green Gate. This is a great opportunity for someone looking for a place to call home at great price. Schedule your viewing today.

 $190,000 

- 3

BEDS
- 0.34

ACRES
- 1

BATHS
- 1

1/2 BATHS
- 1,026 

SQFT
- $185

$/SQFT

Neighborhood: Montclair 

Built: 1973

### School Information

 Elementary School: Morton 

 Middle School: Hunters Creek 

 High School: White Oak 

School District: Onslow 

### Description

Classic 3 bedroom brick ranch at a great price! $10,000 use as you choose allowance. Affordable-No HOA and no city taxes. This home features an updated kitchen with stainless steel appliances, and backsplash. Good size 1 car garage. Additionally out back you will will find a storage building. Located close to Camp Lejeune Piney Green Gate. This is a great opportunity for someone looking for a place to call home at great price. Schedule your viewing today.

...

| Attached Garage YN | Yes |
| Carport Spaces | 0 |
| Construction Materials | Brick Veneer Wood Frame |
| Detached Garage Spaces | 0 |

...

- ### Property Features

| Association YN | No |
| --- | --- |
| Frontage Type | See Remarks |
| In City Limits YN | No |
| Island Or Mainland | Mainland |
| Listing Terms | Cash Conventional FHA USDA Loan VA Loan |
| New Construction YN | No |
| Property Sub Type | Single Family Residence |
| Road Frontage Type | Maintained |
| Secondary Subdivision | N/A |
| Sewer Provider | Septic Permit On File Septic Tank |
| Special Listing Conditions | Standard |
| Tax Amount | 1251.52 |
| Tax Year | 2026 |
| Utilities | Water Connected |
| Water Source | Community Water |
| Waterfront YN | No |
| Zoning | R-10 |

...

Listing Address 

206 Sheffield Road, Jacksonville, NC, 28546

...

The data relating to real estate on this web site comes in part from the Internet Data Exchange program of Hive MLS LLC, and is updated as of 2026-11-13T07:36:09.02. All information is deemed reliable but not guaranteed and should be independently verified. All properties are subject to prior sale, change, or withdrawal.

...

Association YN No Frontage Type See Remarks In City Limits YN No Island Or Mainland Mainland Listing Terms CashConventionalFHAUSDA LoanVA Loan New Construction YN No Property Sub Type Single Family Residence Road Frontage Type Maintained Secondary Subdivision N/A Sewer Provider Septic Permit On FileSeptic Tank Special Listing Conditions Standard Tax Amount 1251.52 Tax Year 2026 Utilities Water Connected Water Source Community Water Waterfront YN No Zoning R-10</content>
</result>

<result id="2">
<title>225 N Carole Drive, Jacksonville, NC 28546 | MLS 100616072 | Listing Information | California Realty | Berkshire Hathaway HomeServices California Properties</title>
<url>https://www.agentviewsites.com/homes-for-sale/225-N-Carole-Drive-Jacksonville-NC-28546-442150999</url>
<content>New FOR SALE $200,000 

# 225 N Carole Drive Jacksonville, NC 28546 

 Single Family Residence

 3 

 

 1 

 

 1,010 

 

 0.54 

 

See All 24 Photos

 Courtesy: Sandra Chisholm - SJC Real Estate LLC 

#### Description for 225 N Carole Drive Jacksonville, NC 28546 

 Charming Brick Home on .54 Acres with an Opportunity to Own Two Properties! Discover the charm and potential of this single-story brick home situated on a spacious .54-acre lot in Jacksonville, NC. Featuring 3 bedrooms and 1 full bathroom, this home offers beautiful hardwood flooring that adds warmth and character throughout. A covered carport provides convenient parking, while a beautiful, mature pecan tree adds natural beauty and Southern charm to the property. With plenty of outdoor space and a classic brick exterior, this property offers a wonderful opportunity to make it your own. Looking for even more space? This home is also being offered for sale with the neighboring property at 241 N Carole Drive, featuring an additional .52 acres and a large detached two-car garage, ideal for car enthusiasts, a workshop, hobbies, or extra storage. Together, these properties offer approximately 1.06 acres, creating a unique opportunity for buyers seeking additional land, flexible space, or investment potential. Explore the possibilities of owning one or both properties! 

Translated by 

#### Property Details 

 MLS# 100616072 Property Type Single Family, 1 Story Bedrooms 3 County Onslow Bathrooms 1 Full Year Built 1957 

 Lot Size 0.54 Acres 

 Water Public Water Stories 1 Construction Brick, Frame Sewer Septic Tank 

 Square Feet 1,010 sq. ft 

 Total Rooms 5 Carport: Yes - 2 spaces Development Northeast Dev Available Utilities Water Connected Other Utilities Water Connected 

School Information

 District Onslow Elementary Hunters Creek Middle Hunters Creek High White Oak 

 Interior Features 

Cooling
: Heat Pump

Heating
: Electric Heating. Heat Pump.

Basement
: Crawl Space

Additional Interior Features
: Master Downstairs

 Exterior / Lot Features 

Parking
: 2 Carport Spaces. Covered, Paved.

Exterior
: Brick, Frame

Patio
: None

Roof
: Shingle

Lot Dimensions
: irregular

Zoning
: R-5

Fence
: None

 Financial Considerations 

 assessments $154,745 

 Tax/Property ID 1115b-22 Tax Amount $1,014 Tax Year 2026 

Terms: Cash, Conventional</content>
</result>

<result id="3">
<title>512 W Westbrook St Wallace, NC 28466 | MLS 100613263</title>
<url>https://www.carolinarealestatecentral.com/property-search/detail/87/100613263/512-w-westbrook-st-wallace-nc-28466/</url>
<content>About 512 W Westbrook St, Wallace, NC 28466 | MLS 100613263 In Duplin county, this property is located at 512 W Westbrook St in the Wallace of Wallace, with a current listing price of $199,000. This 1176 square foot house for sale has 3 bedrooms, 1 bathrooms, and is situated on 0.32 acres. For more information about 512 W Westbrook St, reach out to Anchor Real Estate at 910-548-7806. 

 Active 

 $199,000 

# 512 W Westbrook St Wallace, NC 28466 

 Single Family Residence Property Type 

 3 Beds 

 1 Baths 

 1,176 Sq. Ft. 

 1969 Year Built 

 Duplin County 

View All Property Details

 Looking for one-level living with classic brick character? This 3-bedroom, 1-bath brick ranch in Wallace features exposed brick walls and a bright, spacious living room that flows into the dining area for comfortable everyday living and entertaining. The kitchen offers white cabinetry, tile flooring, plenty of cabinet space, and a refrigerator that conveys. A generously sized primary bedroom and separate laundry room add to the practical layout. Outside, enjoy the patio and backyard with mature shade trees-perfect for relaxing or gathering with friends. With the roof and HVAC system approximately three years old, major updates are already in place. City water and sewer provide added convenience. Come explore the charm and possibilities of this inviting ranch! 

 MLS # 100613263 Monthly HOA N/A On Site 16 Days Last Updated 11/12/2026

...

## Property Details

### Community Information 

 Address 512 W Westbrook St, Wallace, NC 28466 County Duplin City Wallace Secondary Subdivision N/A Subdivision Wallace Zip Code 28466

...

### Architecture 

 Bedrooms 3 

 Bathrooms 1 

 Year Built 1969 

 Stories 1 

 Construction Materials Brick Veneer 

 Structure Type Stick Built 

 Levels One 

 New Construction No 

 Roof Shingle 

 Foundation Slab

...

### Property Features 

 Lot Size 0.32 Acres 

 Lot Dimensions 0.32 acres 

 Lot Features Level 

 Utilities Sewer Available, Water Available 

 Road Frontage Paved 

 Road Surface Paved 

 Zoning R</content>
</result>

<result id="4">
<title>Jacksonville NC Neighborhood Guide - The Whalen Team</title>
<url>https://www.desireewhalen.com/jacksonville-real-estate/</url>
<content>## Available Now in Jacksonville - Call Us About These Properties!

...

124 Rock Creek Dr S, Jacksonville $239,900 

Charming Brick Ranch in Rock Creek Golf Course Community - No HOA & No City Taxes! Discover the charm and potential of this single-story brick home located at 124 Rock C...

- 3 Beds
- 2 Baths

...

Bring your vision and

...

506 Tower Dr, Jacksonville $242,000 ▼ 

Charming 3 Bedroom, 2 Bathroom Brick Home - No HOA & No City Taxes! Welcome home to this beautiful 3-bedroom, 2-bathroom brick home in a great location! Offering timeles...

- 3 Beds
- 2 Baths

...

825 Ramsey Rd, Jacksonville $250,000 

Location, Privacy, and NO HOA! Welcome to 825 Ramsey Road, a charming 3-bedroom, 2-bath home situated on a spacious half-acre lot just outside Jacksonville city limits! S...

- 3 Beds
- 2 Baths

 

 143 High Hill Rd, Jacksonville $256,500 

Updated brick ranch home situated on 1.38 acres, conveniently located within a short drive of Camp Lejeune! This home features new LVP flooring throughout, fresh interior...

- 3 Beds
- 2 Baths</content>
</result>

<result id="5">
<title>N/A, Jacksonville Property Listing: MLS® #100617713</title>
<url>https://www.northroprealty.com/listing/100617713-na-jacksonville-nc-28546/</url>
<content># $129,900 

 N/A, Jacksonville, NC, 28546 

## 3 

 Beds 

## 975 

 Square feet 

## 0.54 

 Acres 

Investors, come do your thing! This home needs a refresh and your creative touch. 3 bedroom, 1 bath brick ranch on .54 acres. Private backyard. Outside city limits, yet close to base, schools and shopping. Home being sold as is.

## Listing Details

| Office | Legacy Land & Realty Group,LLC |
| --- | --- |

## Facts & Features

| MLS® # | 100617713 |
| --- | --- |
| Price | $129,900 |
| Bedrooms | 3 |
| Full Baths | 1 |
| Square Footage | 975 |
| Acres | 0.54 |
| Year Built | 1974 |
| Type | Residential |
| Sub-Type | Single Family Residence |
| Status | Active |

## Community Information

| Address | N/A |
| --- | --- |
| Subdivision | Montclair |
| City | Jacksonville |
| County | Onslow |
| State | NC |
| Zip Code | 28546 |
| Senior Community | No |

## Amenities

| Utilities | Cable Available |
| --- | --- |
| Parking | Garage Faces Front, Concrete |
| # of Garages | 1 |
| View | None |
| Is Waterfront | No |
| Has Pool | No |

...

## Exterior

| Roof | Architectural Shingle |
| --- | --- |
| Construction | Brick, Wood Frame |
| Foundation | Crawl Space |

...

## Additional Information

| Date Listed | November 20th, 2026 |
| --- | --- |
| Days on Market | 3 |
| Zoning | R-10 |
| Foreclosure | No |
| Short Sale | No |
| RE / Bank Owned | No |</content>
</result>
---

Title: Jacksonville NC Neighborhood Guide - The Whalen Team
URL: https://www.desireewhalen.com/jacksonville-real-estate/
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\870da2bd-6039-4e95-8352-97c15c1fb584.txt
Size: 25.2 KB, 940 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---


### Turn 18 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm 143 High Hill Rd Jacksonville acres, basement, septic, Active status.","search_term":"143 High Hill Rd Jacksonville NC 28540 listing acres basement septic HOA"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm Bolivia Wild Magnolia listing still Active and check basement.","search_term":"995 Wild Magnolia Drive SE Bolivia NC listing Active basement septic acres"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find site-built houses over 1.5 acres under $300k in Pender or Brunswick.","search_term":"stick built ranch 2.5 acres Burgaw Rocky Point Winnabow NC under $300000 septic Active"}
- namespace: cursor
- toolName: WebSearch

### Turn 19 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [143 High Hill Road, Jacksonville, NC, 28540 | MLS 10201325 | CapCenter](https://www.capcenter.com/homes/real-estate/143-high-hill-road-jacksonville-nc-28540)
2. [143 High Hill Rd Jacksonville, NC 28540 | MLS 100613789](https://www.palmshome.com/property-search/detail/87/100613789/143-high-hill-rd-jacksonville-nc-28540/)
3. [143 High Hill Road, Jacksonville, NC 28540 (MLS #100613789) :: Coldwell Banker Sea Coast Advantage](https://www.homescb.com/homes/143-High-Hill-Road/Jacksonville/NC/28540/183269143/)
4. [143 High Hill Road, Jacksonville, NC 28540, Listing ID 10201325 - Howard Hanna](https://www.howardhanna.com/property/143-high-hill-road-jacksonville-nc-28540-370003113882)
5. [143 High Hill Road, Jacksonville, NC 28540 (MLS #100613789) :: Kinstle and Company](https://www.sellingthecoastalcarolinas.com/homes/143-High-Hill-Road/Jacksonville/NC/28540/183269143/)

Synthesis:
143 High Hill Rd is listed at $256,500 on a 1.38-acre lot. It has no basement—its foundation is a crawl space—and it uses a septic tank rather than sewer. There is no HOA/association. [1][2][3]

Highlights:
<result id="1">
<title>143 High Hill Road, Jacksonville, NC, 28540 | MLS 10201325 | CapCenter</title>
<url>https://www.capcenter.com/homes/real-estate/143-high-hill-road-jacksonville-nc-28540</url>
<content># 143 High Hill Road

Jacksonville, NC, 28540

$256,500

- 3 beds
- 2 baths
- 1,659 sq ft
- 1.38 acres
- 1960 year built
- 2 days on market

...

## About this home

- Central air

Updated brick ranch home situated on 1.38 acres, conveniently located within a short drive of Camp Lejeune! This home features new LVP flooring throughout, fresh interior paint, and new light fixtures. The kitchen offers new granite countertops and a tile backsplash. Enjoy the spacious lot while still being close to Jacksonville's shopping and dining.

## Location

Google Maps

## Property details

Important details

Status

Active

Date listed

11/2/2026

Time on Market

2 days

Property Type

Single Family Residence

List Price

$256,500

Price/Sq. Ft

$155

Living area

1,659 sq. feet

Lot Size

1.38 acres

Year Built

1960

County

Onslow

Community

Not in a Subdivision

HOA

No

Interior details

Bathrooms

2 Full

Basement

Crawl Space

Heating

Electric, Heat Pump

Cooling

Central Air

Rooms

6 Total, 3 Bedrooms

Building & lot

### Building

Architectural Style

Traditional

Stories

1

Living Area

1,659 sq ft

Property Type

Single Family Residence

Year Built

1960

Flooring

Vinyl

Roof

Shingle

Construction

Brick, Frame

### Lot Info

Lot Size

1.38 acres

Lot Size (Sq Ft)

60,113 sq ft

Parcel Number

007628

### Exterior Features

Fencing

None

Pool

No

### Parking

Parking Features

Carport, Attached Carport

Garage

No

Carport

Yes (1 spaces)

### Ownership

Community details

### School Districts

Elementary

Onslow - Southwest Elementary

Middle

Onslow - Southwest Middle

High

Onslow - Dixon High

### Utilities

Sewer

Septic Tank

### Neighborhood

Subdivision

Not in a Subdivision

HOA

No

Zoning

R-15

### Taxes & Assessment

Tax Assessed Value

$168,205

Annual Tax

$1,102

Tax Year

2026

...

MLS ID

10201325</content>
</result>

<result id="2">
<title>143 High Hill Rd Jacksonville, NC 28540 | MLS 100613789</title>
<url>https://www.palmshome.com/property-search/detail/87/100613789/143-high-hill-rd-jacksonville-nc-28540/</url>
<content>Active 

 $256,500 

# 143 High Hill Rd Jacksonville, NC 28540 

 Single Family Residence Property Type 

 3 Beds 

 2 Baths 

 1,659 Sq. Ft. 

 1960 Year Built 

 Onslow County 

 Updated brick ranch home situated on 1.38 acres, conveniently located within a short drive of Camp Lejeune! This home features new LVP flooring throughout, fresh interior paint, and new light fixtures. The kitchen offers new granite countertops and a tile backsplash. Enjoy the spacious lot while still being close to Jacksonville's shopping and dining. 

 MLS # 100613789 Monthly HOA N/A On Site 4 Days Last Updated 11/2/2026 

Scheduling is free, and you can cancel anytime.

## Property Details

### Community Information 

 Address 143 High Hill Rd, Jacksonville, NC 28540 County Onslow City Jacksonville Secondary Subdivision N/A Zip Code 28540

...

### Architecture

...

Bathrooms 2 

 Year Built 1960 

 Stories 1 

 Construction Materials Brick, Wood Frame 

 Exterior Finish Brick 

 Structure Type Wood Frame, Stick Built 

 Levels One

...

Roof Architectural Shingle 

 Foundation Crawl Space 

 Carport Spaces 1.0

...

### Property Features 

 Lot Size 1.38 Acres Lot Dimensions n/a Utilities Water Connected Sewer Provider Septic Tank Water Public Road Frontage City Street, State Road Zoning R-15</content>
</result>

<result id="3">
<title>143 High Hill Road, Jacksonville, NC 28540 (MLS #100613789) :: Coldwell Banker Sea Coast Advantage</title>
<url>https://www.homescb.com/homes/143-High-Hill-Road/Jacksonville/NC/28540/183269143/</url>
<content>143 High Hill Road, Jacksonville, NC 28540 (MLS #100613789) ::

...

# 143 High Hill Road 

 Jacksonville, NC 28540 

- $256,500
- STATUS: Active 
- ON SITE: 10 Days 
- MLS #: 100613789

 UPDATED: 59 min ago 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

## Description

Updated brick ranch home situated on 1.38 acres, conveniently located within a short drive of Camp Lejeune! This home features new LVP flooring throughout, fresh interior paint, and new light fixtures. The kitchen offers new granite countertops and a tile backsplash. Enjoy the spacious lot while still being close to Jacksonville's shopping and dining.

 $256,500 

- 3

BEDS
- 1.38

ACRES
- 2

BATHS
- 0

1/2 BATHS
- 1,659 

SQFT
- $155

$/SQFT

Neighborhood: Not In Subdivision 

Type: Single-Family Home

Built: 1960

County: Onslow 

Area: Jacksonville

...

- ### Interior Features

| Basement | None |
| --- | --- |
| Building Area Total | 1659 |
| Cooling | Central Air |
| Cooling YN | Yes |
| Dining Room Type | Combination |
| Fireplace YN | No |
| Heating | Electric Heat Pump |
| Heating System Fuel Source | Electric |
| Heating YN | Yes |
| Interior Features | None |
| Levels | One |
| Primary Bedroom Level | Primary Living Area |
| Rooms | Utility Room Kitchen Bedroom 1 Bedroom 2 Living Room Master Bedroom |
| Rooms Total | 6 |
- ### Property Features

| Association YN | No |
| --- | --- |
| Cobra Zone YN | No |
| Frontage Type | See Remarks |
| Fuel Tank Owned Or Leased | Owned |
| Horse YN | No |
| In City Limits YN | No |
| Island Or Mainland | Mainland |
| Listing Terms | Cash Conventional USDA Loan VA Loan |
| New Construction YN | No |
| Property Sub Type | Single Family Residence |
| Road Frontage Type | City Street State Road |
| Secondary Subdivision | N/A |
| Sewer Provider | Septic Tank |
| Special Listing Conditions | Standard |
| Tax Amount | 1101.74 |
| Tax Year | 2026 |
| Utilities | Water Connected |
| Water Source | Public |
| Waterfront YN | No |
| Zoning | R-15 |

...

Listing Address 

143 High Hill Road, Jacksonville, NC, 28540

...

The data relating to real estate on this web site comes in part from the Internet Data Exchange program of Hive MLS LLC, and is updated as of 2026-11-12T13:37:07.133. All information is deemed reliable but not guaranteed and should be independently verified.

...

Interior Features

 Basement None Building Area Total 1659 Cooling Central Air Cooling YN Yes Dining Room Type Combination Fireplace YN No

...

Association YN No Cobra Zone YN No Frontage Type See Remarks Fuel Tank Owned Or Leased Owned Horse YN No In City Limits YN No Island Or Mainland Mainland Listing Terms CashConventionalUSDA LoanVA Loan New Construction YN No Property Sub Type Single Family Residence Road Frontage Type City StreetState Road Secondary Subdivision N/A Sewer Provider Septic Tank Special Listing Conditions Standard Tax Amount 1101.74 Tax Year 2026 Utilities Water Connected Water Source Public Waterfront YN No Zoning R-15</content>
</result>

<result id="4">
<title>143 High Hill Road, Jacksonville, NC 28540, Listing ID 10201325 - Howard Hanna</title>
<url>https://www.howardhanna.com/property/143-high-hill-road-jacksonville-nc-28540-370003113882</url>
<content># 143 High Hill Road Jacksonville, NC 28540 

 Active

 $256,500 Est. Mortgage: $1,623/mo Get Pre-Qualified 

 Active 

 

beds

3

 baths

2

type

Single Family Home

sq.ft.

1,659

Listing ID

 Single Family Home 

Updated brick ranch home situated on 1.38 acres, conveniently located within a short drive of Camp Lejeune! This home features new LVP flooring throughout, fresh interior paint, and new light fixtures. The kitchen offers new granite countertops and a tile backsplash. Enjoy the spacious lot while still being close to Jacksonville's shopping and dining.

## Property Details

...

1960

stories

1

Listing ID

10201325

...

### Exterior Features

- Elementary school: Onslow - Southwest Elementary
- Middle school: Onslow - Southwest Middle
- High school: Onslow - Dixon High
- Carport
- Attached parking
- Attached garage
- Brick exterior
- Frame exterior
- Lot acreage is: 1.38
- Lot sqft: 60113
- Subdivision: Not in a Subdivision
- Shingle roof
- Septic system
- Building design: Multi Family
- Levels in property: One
- Total square feet: 1659
- Total above grade finished sq ft: 1659
- Living square feet: 1659
- For sale
- Tax year: 2026</content>
</result>

<result id="5">
<title>143 High Hill Road, Jacksonville, NC 28540 (MLS #100613789) :: Kinstle and Company</title>
<url>https://www.sellingthecoastalcarolinas.com/homes/143-High-Hill-Road/Jacksonville/NC/28540/183269143/</url>
<content># 143 High Hill Road 

 Jacksonville, NC 28540 

- $256,500
- STATUS: Active 
- ON SITE: 11 Days 
- MLS #: 100613789

 UPDATED: 24 min ago 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

## Description

Updated brick ranch home situated on 1.38 acres, conveniently located within a short drive of Camp Lejeune! This home features new LVP flooring throughout, fresh interior paint, and new light fixtures. The kitchen offers new granite countertops and a tile backsplash. Enjoy the spacious lot while still being close to Jacksonville's shopping and dining.

 $256,500 

- 3

BEDS
- 1.38

ACRES
- 2

BATHS
- 0

1/2 BATHS
- 1,659 

SQFT
- $155

$/SQFT

Neighborhood: Not In Subdivision 

Type: Single-Family Home

Built: 1960

County: Onslow 

Area: Jacksonville

...

- ### Interior Features

| Basement | None |
| --- | --- |
| Building Area Total | 1659 |
| Cooling | Central Air |
| Cooling YN | Yes |
| Dining Room Type | Combination |
| Fireplace YN | No |
| Heating | Electric Heat Pump |
| Heating System Fuel Source | Electric |
| Heating YN | Yes |
| Interior Features | None |
| Levels | One |
| Primary Bedroom Level | Primary Living Area |
| Rooms | Utility Room Kitchen Bedroom 1 Bedroom 2 Living Room Master Bedroom |
| Rooms Total | 6 |
- ### Property Features

| Association YN | No |
| --- | --- |
| Cobra Zone YN | No |
| Frontage Type | See Remarks |
| Fuel Tank Owned Or Leased | Owned |
| Horse YN | No |
| In City Limits YN | No |
| Island Or Mainland | Mainland |
| Listing Terms | Cash Conventional USDA Loan VA Loan |
| New Construction YN | No |
| Property Sub Type | Single Family Residence |
| Road Frontage Type | City Street State Road |
| Secondary Subdivision | N/A |
| Sewer Provider | Septic Tank |
| Special Listing Conditions | Standard |
| Tax Amount | 1101.74 |
| Tax Year | 2026 |
| Utilities | Water Connected |
| Water Source | Public |
| Waterfront YN | No |
| Zoning | R-15 |

...

Listing Address 

143 High Hill Road, Jacksonville, NC, 28540

...

The data relating to real estate on this web site comes in part from the Internet Data Exchange program of Hive MLS LLC, and is updated as of 2026-11-13T12:43:23.283. All information is deemed reliable but not guaranteed and should be independently verified. All properties are subject to prior sale, change, or withdrawal.

...

Basement None

...

Association YN No Cobra ... Residence Road Frontage Type City ... State Road Secondary Subdivision N/A Sewer Provider Septic Tank Special Listing Conditions Standard ... Utilities ... Connected Water Source</content>
</result>
---


### Turn 20 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [1395 George Ii Highway SE, Bolivia, NC 28422 (MLS #100606106) :: Coldwell Banker Sea Coast Advantage](https://www.homescb.com/homes/1395-George-Ii-Highway-SE/Bolivia/NC/28422/181540427/)
2. [2102 Midway Rd SE, Bolivia, NC 28422 - MLS 100579721 - Coldwell Banker](https://www.coldwellbankerhomes.com/nc/bolivia/2102-midway-road-se/pid_72335792/)
3. [788 Breezewood Dr SE, Bolivia, NC 28422 - MLS 100563731 - Coldwell Banker](https://www.coldwellbankerhomes.com/nc/bolivia/788-breezewood-dr-se/pid_71239326/)
4. [Bolivia NC Home Values - Vanguard](https://www.explorewilmingtonrealestate.com/bolivia-home-values/)
5. [698 Breezewood Dr SE, Bolivia, NC 28422 - MLS 100582687 - Coldwell Banker](https://www.coldwellbankerhomes.com/nc/bolivia/698-breezewood-dr-se/pid_72056716/)

Synthesis:
No listing for 995 Wild Magnolia Drive SE, Bolivia, NC appears in the provided results, so its active status, basement presence, septic system, and acreage cannot be confirmed. The closest active septic listings shown are 1395 George II Highway SE (no basement, 1.22 acres) [1] and 2102 Midway Rd SE (no basement, 5 acres) [2].

Highlights:
<result id="1">
<title>1395 George Ii Highway SE, Bolivia, NC 28422 (MLS #100606106) :: Coldwell Banker Sea Coast Advantage</title>
<url>https://www.homescb.com/homes/1395-George-Ii-Highway-SE/Bolivia/NC/28422/181540427/</url>
<content>1395 George Ii Highway SE, Bolivia, NC 28422 (MLS #100606106) :: Coldwell Banker Sea Coast Advantage

# 1395 George Ii Highway SE 

 Bolivia, NC 28422 

- $210,000
- STATUS: Active 
- ON SITE: 47 Days 
- MLS #: 100606106

 UPDATED: 16 min ago 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

## Description

Peaceful Country Living on 1.22 Acres in Bolivia, NC! Come enjoy the quiet and privacy of country living with this charming 2000 double-wide situated on 1.22 acres in Bolivia, NC. This property has been owned by the same family since it was originally purchased, giving it a special sense of history and character. The home remains largely in its original condition, with the exception of a roof replacement in 2019. While it has not been updated to today's finishes, it offers a great opportunity for someone looking for a home they can personalize and bring into the modern era. The home itself is cute, comfortable, and full of potential. The setting is where this property really shines. The home is surrounded by open space and offers a peaceful, rural atmosphere with plenty of privacy. There is only one other home nearby to the left, while the next home to the right is approximately two acres away, creating a spacious and secluded feel that is becoming harder to find. An established easement provides access to the property, adding to the unique rural setting while maintaining convenient access in and out. If you're looking for 1.22 acres, privacy, and the opportunity to make a home your own, this property offers a rare chance to enjoy the quiet country lifestyle while still being within reach of everything the Bolivia and Brunswick County area has to offer.

 $210,000 

- 3

BEDS
- 1.22

ACRES
- 2

BATHS
- 0

1/2 BATHS
- 1,944 

SQFT
- $108

$/SQFT

Neighborhood: Not In Subdivision 

Type: Manufactured Home

Built: 2000

County: Brunswick 

Area: Bolivia

...

- ### Interior Features

| Attic Features | None |
| --- | --- |
| Basement | None |
| Building Area Total | 1944 |
| Cooling | Central Air |
| Cooling YN | Yes |
| Dining Room Type | Combination |
| Fireplace YN | No |
| Heating | Electric Heat Pump |
| Heating System Fuel Source | Electric |
| Heating YN | Yes |
| Interior Features | None |
| Levels | One |
| Primary Bedroom Level | Primary Living Area |
| Rooms | Bedroom 1 Living Room Master Bedroom Bedroom 2 |
| Rooms Total | 5 |
| Unit Type | 3 Bedroom |
| Water Heater | Electric |
- ### Property Features

| Association YN | No |
| --- | --- |
| Frontage Type | See Remarks |
| Horse YN | No |
| In City Limits YN | No |
| Island Or Mainland | Mainland |
| Listing Terms | Commercial Cash Conventional |
| Lot Features | Land Locked Level |
| New Construction YN | No |
| Property Sub Type | Manufactured Home |
| Road Frontage Type | Dirt Unpaved |
| Secondary Subdivision | N/A |
| Sewer Provider | Septic Tank |
| Special Listing Conditions | Standard |
| Tax Amount | 666.08 |
| Tax Year | 2026 |
| Trash Collection | City Pick-UP |
| Utilities | High Speed Internet Private |
| Water Source | Well |
| Waterfront YN | No |
| Zoning | CO-RR |

...

Starting Address 

 Listing Address 

1395 George Ii Highway SE, Bolivia, NC, 28422

...

The data relating to real estate on this web site comes in part from the Internet Data Exchange program of Hive MLS LLC, and is updated as of 2026-11-12T14:44:48.91. All information is deemed reliable but not guaranteed and should be independently verified.

...

Interior Features

 Attic Features None Basement None Building Area Total 1944 Cooling Central Air Cooling YN Yes Dining Room

...

Association YN No Frontage Type See Remarks Horse YN No In City Limits YN No Island Or Mainland Mainland Listing Terms CommercialCashConventional Lot Features Land LockedLevel New Construction YN No Property Sub Type Manufactured Home Road Frontage Type DirtUnpaved Secondary Subdivision N/A Sewer Provider Septic Tank Special Listing Conditions Standard Tax Amount 666.08 Tax Year 2026 Trash Collecti</content>
</result>

<result id="2">
<title>2102 Midway Rd SE, Bolivia, NC 28422 - MLS 100579721 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/nc/bolivia/2102-midway-road-se/pid_72335792/</url>
<content>2102 Midway Rd SE, Bolivia, NC 28422 - MLS 100579721 - Coldwell Banker

# 2102 Midway Rd SE Bolivia, NC 28422

View All Photos

 $839,000 -$60,900 (-6.77%) Price Reduced 

- For Sale
- Active
- Single Family
- 3 Beds
- 2 Full Baths
- 1 Partial Bath
- 1,941 Sq. Ft.
- 5 Acres
- 2 Car Garage
- Updated 6 days ago

Custom-Built Luxury on 5 Private Acres | Built in 2025 | Offered Furnished. Seller will consider all serious offers. See documents for site evaluation showing that you can put 2 more houses on this property! Experience the perfect blend of privacy, luxury, and modern convenience with this custom-built home situated on 5 beautiful acres.

...

### General

- Price: $839,000
- Taxes: $235 (2025)
- Status: Active
- Type: Single Family
- Source: 2253
- MLS ID: 100579721
- Updated: 8/25/2026
- Added to Site: 58 day(s) ago

### Interior

- Number of Rooms: 6
- Interior Features: Master Downstairs, Walk-in Closet(s), High Ceilings, Kitchen Island, Ceiling Fan(s), Walk-in Shower, Smart Thermostat, Walk-In Closet(s), See Remarks

...

### Location

- County: Brunswick
- Subdivision: Not In Subdivision 
- Driving Directions: Route 211 to Midway Road. House is on the right just before Backwater Trail.

...

### Utilities

- Sewer: Septic Tank
- Water: County Water
- Utility Description: Water Connected

### Structural Information

- Structure Type: Wood Frame, Stick Built
- Construction: Fiber Cement, Wood Frame
- Basement Desc.: None
- Roof: Architectural Shingle
- Entry Floor Number: 1
- Square Feet: 1,941
- Year Built: 2025
- Property Condition: Completed

### Lot Features

- Lot Size (Acres): 5
- Lot Size (Sq. Ft.): 217,800
- Lot Dimensions: 160 x 1364 x 161 x 1363
- Frontage: City Street, State Road, Paved, Paved
- Lot Features: Level, Stream
- Zoning: Co-R-7500
- Fencing (Description): None

...

### Disclosures and Reports

- Special Conditions: Standard
- Legal Description: 5.00AC SR-1500 PLAT 24/285
- Property ID: 1870001903</content>
</result>

<result id="3">
<title>788 Breezewood Dr SE, Bolivia, NC 28422 - MLS 100563731 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/nc/bolivia/788-breezewood-dr-se/pid_71239326/</url>
<content>788 Breezewood Dr SE, Bolivia, NC 28422 - MLS 100563731 - Coldwell Banker

# 788 Breezewood Dr SE Bolivia, NC 28422

View All Photos

 $674,999 

- For Sale
- Active
- Single Family
- 4 Beds
- 3 Full Baths
- 1 Partial Bath
- 2,485 Sq. Ft.
- 0.41 Acres
- 2 Car Garage
- Updated 10 days ago

Welcome to 788 Breezewood Dr! This is a beautifully upgraded pond-front home in the highly desirable Riversea Plantation community. ... The owner's suite is a true retreat, offering peaceful nature and pond views along with a zero-entry shower and lighted mirrors. Upstairs, a bonus room with a bedroom and full bath offers flexibility and could serve as an in-suite, guest quarters, or private retreat. A huge walk-in attic provides abundant storage and accessibility.

...

### General

- Price: $674,999
- HOA FEE: $125/month
- HOA FEE FREQ.: Annually
- Taxes: $2,407 (2025)
- Status: Active
- Type: Single Family
- Source: 2253
- MLS ID: 100563731
- Updated: 8/20/2026
- Added to Site: 38 day(s) ago

### Interior

- Number of Rooms: 9

...

### Utilities

- Sewer: County Sewer
- Water: County Water
- Utility Description: Cable Available, Sewer Connected, Water Connected

...

### Lot Features

- Lot Size (Acres): 0.41
- Lot Size (Sq. Ft.): 17,729
- Lot Dimensions: 110 x 175 x 90 x 176</content>
</result>

<result id="4">
<title>Bolivia NC Home Values - Vanguard</title>
<url>https://www.explorewilmingtonrealestate.com/bolivia-home-values/</url>
<content>Market report, updated November 10, 2026

...

### Active homes

Currently for sale

 Homes for sale 282

...

#### All active listings (282)

 The map shows the 250 newest homes with a location. Click a marker for the home. 

| Address | Beds | Baths | Living ft² | List price | $ / ft² | Days on market |
| --- | --- | --- | --- | --- | --- | --- |
| 205 Ocean Pointe Blvd Se Unit 0101 Bolivia, NC 28422 | 3 | 2 | 1,510 | $290,990 | $192 | 0 days |
| 3032 Maravella Ct Se Unit Lot 8 Bolivia, NC 28422 | 3 | 2 | 1,475 | $282,999 | $191 | 3 days |
| 597 Ashbury Dr Se Bolivia, NC 28422 | 3 | 3 | 3,093 | $732,000 | $236 | 3 days |
| 992 Ashburton Rd Se Bolivia, NC 28422 | 3 | 3 | 2,337 | $640,000 | $273 | 3 days |
| 1568 Judith Dr Se Bolivia, NC 28422 | 4 | 3 | 1,812 | $249,900 | $137 | 4 days |
| 894 Hollybriar Dr Se Bolivia, NC 28422 | 4 | 3 | 2,374 | $799,000 | $336 | 4 days |
| 711 Folly Dr Se Bolivia, NC 28422 | 3 | 2 | 1,724 | $519,900 | $301 | 4 days |
| 1167 Sabel Loop Se Bolivia, NC 28422 | 4 | 3 | 2,674 | $629,900 | $235 | 6 days |
| 1993 Ruddy Turnstone Ln Se Bolivia, NC 28422 | 4 | 3 | 2,534 | $875,000 | $345 | 6 days |
| 2519 High Valley Ct Ne Bolivia, NC 28422 | 3 | 3 | 3,140 | $679,000 | $216 | 6 days |</content>
</result>

<result id="5">
<title>698 Breezewood Dr SE, Bolivia, NC 28422 - MLS 100582687 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/nc/bolivia/698-breezewood-dr-se/pid_72056716/</url>
<content>698 Breezewood Dr SE, Bolivia, NC 28422 - MLS 100582687 - Coldwell Banker

# 698 Breezewood Dr SE Bolivia, NC 28422

View All Photos

 $645,000 

- For Sale
- Active
- Single Family
- 3 Beds
- 3 Full Baths
- 2,437 Sq. Ft.
- 0.39 Acres
- 2 Car Garage
- Updated 3 days ago

Open House: 1:00 PM - 4:00 PM 

Saturday 9/5 1:00 PM - 4:00 PM

698 Breezewood Drive SE,Bolivia, NC 28422

698 Breezewood Drive SE Bolivia NC 28422

...

The additional downstairs bedroom - perfect for your guests - is equally well appointed with convenient access to the hall bathroom. Also located downstairs, the home office provides an efficient and bright workspace. Upstairs, the bonus room over the garage serves as the 3rd bedroom and has its own full bathroom.

...

### General

- Price: $645,000
- HOA FEE: $120/month
- HOA FEE FREQ.: Annually
- Taxes: $2,252 (2025)
- Status: Active
- Type: Single Family
- Source: 2253
- MLS ID: 100582687
- Updated: 8/31/2026
- Added to Site: 78 day(s) ago

...

- Number of Rooms: 8
- Interior Features: Master Downstairs, Walk-in Closet(s), Tray Ceiling(s), High Ceilings, Entrance Foyer, Ceiling Fan(s), Gas Log, Walk-In Closet(s)

...

### Utilities

- Sewer: Municipal Sewer, Brunswick County Public Utilities
- Water: Public
- Utility Description: Sewer Connected, Water Connected

...

### Lot Features

- Lot Size (Acres): 0.39
- Lot Size (Sq. Ft.): 16,988
- Lot Dimensions: 140 x 175 x 175 x 56</content>
</result>
---


### Turn 21 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [1851 Burgaw Hwy, Jacksonville, NC 28540 - MLS 100575112 - Coldwell Banker](https://www.coldwellbankerhomes.com/nc/jacksonville/1851-burgaw-hwy/pid_71447612/)
2. [7655 Shaw Highway, Rocky Point, NC 28457 - MLS# 100615650](https://reddoorcompany.com/listing/7655-shaw-highway-rocky-point-nc-28457)
3. [7655 Shaw Highway, Rocky Point, NC 28457 (MLS #100615650) :: Kinstle and Company](https://www.sellingthecoastalcarolinas.com/homes/7655-Shaw-Highway/Rocky-Point/NC/28457/183625929/)
4. [2564 SE River Road SE](https://propertyshopnc.com/properties/2564-se-river-road-se-winnabow-nc-us-28479-10144933)
5. [Pender County Real Estate | Pender County Homes](https://www.coastalcarolinaproperties.com/pender-county-nc-real-estate/?page=14)

Synthesis:
No clear match appears in these results. The only active stick-built ranch is 1851 Burgaw Hwy, but it is $350,000 and only 1.21 acres [1]. The Rocky Point option is a 1.65-acre stick-built cottage at $239,000, but it needs septic replacement and is not a ranch [2][3]. The Winnabow option is 3 acres but manufactured, not stick-built [4].

Highlights:
<result id="1">
<title>1851 Burgaw Hwy, Jacksonville, NC 28540 - MLS 100575112 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/nc/jacksonville/1851-burgaw-hwy/pid_71447612/</url>
<content># 1851 Burgaw Hwy Jacksonville, NC 28540

 $350,000 

- For Sale
- Active
- Single Family
- 2 Beds
- 3 Full Baths
- 2,992 Sq. Ft.
- 1.21 Acres

 Property Description 

Enjoy the freedom of space and easy one-level living in this spacious 2-bedroom, 3-bath, and multiple flex rooms ranch home situated on 1.21 acres. With room to spread out both inside and out, this property offers the perfect blend of comfort, functionality, and privacy. The flexible layout provides generous living space for everyday life, entertaining, guests, or multi-generational living. Outside, the expansive lot offers endless possibilities for gardening, outdoor gatherings, play space, hobbies, or simply enjoying peaceful surroundings and extra elbow room. An added bonus is the property's septic setup, featuring two septic systems currently serving the home plus a third septic system already located on the property, offering additional flexibility and potential opportunities for future use. Septic permit on file with the county shows home as a two bedroom, no record available from county regarding second septic system for the home. If you've been searching for a property with land, space, and the convenience of ranch-style living, this one is ready to welcome you home.

### General

- Price: $350,000
- Taxes: (2026)
- Status: Active
- Type: Single Family
- Source: 2253
- MLS ID: 100575112
- Updated: 6/11/2026
- Added to Site: 70 day(s) ago

...

### Location

- County: Onslow
- Subdivision: Not In Subdivision 
- Driving Directions: Hwy 53 W away from Jacksonville, how will be on the left.

...

### Utilities

- Sewer: Septic Tank, Existing Septic System
- Utility Description: Water Connected

### Structural Information

- Structure Type: Wood Frame, Stick Built
- Construction: Brick Veneer, Vinyl Siding, Wood Frame
- Basement Desc.: None
- Roof: Architectural Shingle
- Entry Floor Number: 1
- Square Feet: 2,992
- Year Built: 1920

### Lot Features

- Lot Size (Acres): 1.21
- Lot Size (Sq. Ft.): 52,708
- Lot Dimensions: Irregular
- Frontage: Paved, Paved
- Zoning: R-15
- Fencing (Description): None</content>
</result>

<result id="2">
<title>7655 Shaw Highway, Rocky Point, NC 28457 - MLS# 100615650</title>
<url>https://reddoorcompany.com/listing/7655-shaw-highway-rocky-point-nc-28457</url>
<content>active

 52 View 52 photos

# 7655 Shaw Highway Rocky Point, NC 28457

- House
- $239,000
- 2 Bedrooms
- 1 Bathrooms
- 1,004 SQFT

 Some properties are about the house. This one is about the land, the river, and the opportunity to make something special your own! Situated on 1.65 acres overlooking the Northeast Cape Fear River, this 1948 riverfront cottage sits atop an approximately 36-foot bluff, offering the kind of peace, privacy, and natural beauty that's getting harder to find. ... Built by the same family that has enjoyed it for generations, this approximately 1,100-square-foot cottage has 2 bedrooms, 1 bathroom, a living room, kitchen, and sunroom. ... The private well has recently been repaired, and the HVAC system is operational following recent repairs. The home does need substantial additional work, including septic replacement, and is being offered as-is. Inspections and septic replacement authorization are available to help buyers understand the property's condition before making an offer. Offered at $239,000, this isn't a turnkey riverfront retreat, and we're not pretending it is.</content>
</result>

<result id="3">
<title>7655 Shaw Highway, Rocky Point, NC 28457 (MLS #100615650) :: Kinstle and Company</title>
<url>https://www.sellingthecoastalcarolinas.com/homes/7655-Shaw-Highway/Rocky-Point/NC/28457/183625929/</url>
<content># 7655 Shaw Highway 

 Rocky Point, NC 28457 

- $239,000
- STATUS: Active 
- ON SITE: 4 Days 
- MLS #: 100615650

 New On Site 4 Days Ago 

 UPDATED: 20 min ago 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

## Description

Some properties are about the house. This one is about the land, the river, and the opportunity to make something special your own! Situated on 1.65 acres overlooking the Northeast Cape Fear River, this 1948 riverfront cottage sits atop an approximately 36-foot bluff, offering the kind of peace, privacy, and natural beauty that's getting harder to find. The property did not flood during Hurricane Florence, and with state-owned land adjoining the property and Holly Shelter Boat Ramp & Game Lands nearby, the setting is just as much a part of the appeal as the house itself. Built by the same family that has enjoyed it for generations, this approximately 1,100-square-foot cottage has 2 bedrooms, 1 bathroom, a living room, kitchen, and sunroom. Inside, you'll find hardwood floors, wood-paneled walls, and a wood-burning fireplace that speaks to the home's history. It's not fancy, and it hasn't been dressed up to pretend otherwise. It's an old-fashioned river cottage with plenty of character and plenty of projects for its next owner. Outside, the wooded 1.65-acre setting and elevated riverfront location offer a welcome escape from busy neighborhoods and crowded waterfront communities. Located along Shaw Highway between NC Highways 53 and 210, with convenient access to I-40, you're close to the Holly Shelter Wildlife Boat Ramp, Holly Shelter Shooting Range, and thousands of acres of Holly Shelter Game Land. Whether you enjoy boating, fishing, hunting, shooting sports, or simply getting away from it all, there's plenty to explore right nearby. The private well has recently been repaired, and the HVAC system is operational following recent repairs. The home does need substantial additional work, including septic replacement, and is being offered as-is. Inspections and septic replacement authorization are available to help buyers understand the property's condition before making an offer. Offered at $239,000, this isn't a turnkey riverfront retreat, and we're not pretending it is. But if you've been looking for 1.65 acres on the Northeast Cape Fear River where the setting steals the show, come see what 7655 Shaw Highway has to offer. Bring your imagination, your contractor, and an appreciation for a place with a little history!

 $239,000 

- 2

BEDS
- 1.65

ACRES
- 1

BATHS
- 0

1/2 BATHS
- 1,004 

SQFT
- $238

$/SQFT

Neighborhood: Not In Subdivision 

Built: 1947

Area: Rocky Point

...

The home does need substantial additional work, including septic replacement, and is being offered as-is. Inspections and septic replacement authorization are available to help buyers

...

- ### Exterior Features

| Attached Garage Spaces | 0 |
| --- | --- |
| Attached Garage YN | No |
| Carport Spaces | 0 |
| Construction Materials | Asbestos Wood Frame |
| Detached Garage Spaces | 0 |
| Entry Level | 1 |
| Exterior Finish | Asbestos |
| Fencing | None |
| Foundation Details | Block |
| Garage YN | No |
| Parking Features | Off Street On Site Unpaved No Garage |
| Parking Total | 0 |
| Patio And Porch Features | Deck See Remarks Front Porch Side Porch |
| Roof | Architectural Shingle |
| Structure Type | Wood Frame Stick Built |
| View | River |

...

- ### Property Features

| Association YN | No |
| --- | --- |
| Electric Provider | Four County Electric |
| Frontage Type | River |
| In City Limits YN | No |
| Island Or Mainland | Mainland |
| Listing Terms | Cash Conventional Other |
| Lot Features | See Remarks Wooded Deeded Waterfront Navigable Water Irregular Lot Rural |
| New Construction YN | No |
| Property Sub Type | Single Family Residence</content>
</result>

<result id="4">
<title>2564 SE River Road SE</title>
<url>https://propertyshopnc.com/properties/2564-se-river-road-se-winnabow-nc-us-28479-10144933</url>
<content>Listing courtesy of Compass -- Raleigh

For Sale

# 2564 SE River Road SE

2564 SE River Road SE, Winnabow, NC 28479

##### $200,000

Photos Map Street View

Share

- Facebook
- Twitter
- Via Email

Investor special or perfect for a buyer looking to create their own space! This 3-bedroom, 2-bath manufactured home sits on approximately 3 acres of unrestricted land, offering endless possibilities for future use and customization. The home is a fixer-upper and sold AS-IS, making it an excellent opportunity for renovation, rental investment, or replacement with a new home. The roof was updated within the last three years, providing a solid start for improvements. With no HOA and ample acreage, the property allows room to expand, garden, add additional structures, or simply enjoy privacy and open space. Whether you're an investor, builder, or buyer with a vision, this property offers incredible potential and freedom. Bring your ideas and make it your own! AS-IS sale Manufactured home on approx. 3 acres Roof replaced within last 3 years Fixer-upper with strong land value No HOA / unrestricted use

3
beds

2
baths

1,440 Sq.Ft. LIVING AREA

3 Acres lot

...

### Area & Lot

- Status For Sale
- Living Area 1,440 Sq.Ft.
- Total Area 1,440 Sq.Ft.
- Lot Area 3 Acres
- MLS® ID 10144933
- Type Manufactured-Mobile
- YEAR BUILT 1998
- Architecture Styles Traditional
- Elementary School Brunswick County Schools
- Middle School Brunswick County Schools
- High School Brunswick County Schools

### Exterior

- STORIES 1
- water Source Well
- utilities Cable Available, Electricity Available, Electricity Connected, Water Available, Water Connected, Septic Available, Septic Connected
- roof Shingle
- lot features Agricultural, Back Yard, Front Yard, Many Trees, Private, Partially Cleared
- HEAT TYPE Central
- AIR CONDITIONING Central Air
- sewer Septic Tank
- Substructure None

...

### Financial

- Sales Price$200,000
- Zoning CO-RR</content>
</result>

<result id="5">
<title>Pender County Real Estate | Pender County Homes</title>
<url>https://www.coastalcarolinaproperties.com/pender-county-nc-real-estate/?page=14</url>
<content>302 Thankful Rd, Rocky Point $340,000 

Your dream retreat awaits! Tucked away on more than 1.5 acres of serene landscape, this inviting home welcomes you with a long, elegant, tree-lined driveway and sprawling...

- 3 Beds
- 2 Baths

...

510 Mary Slocum Rd Ne, Watha $339,000 

Move In Ready! This beautiful home sits on a 2 acre homestead tucked halfway between Burgaw and Wallace is simply gorgeous inside. Approx. 5 years old, this manufactured...

- 4 Beds
- 2 Baths</content>
</result>
---


### Turn 22 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find more over-1-acre houses under $300k in Pender, Duplin, Brunswick, Columbus.","search_term":"house for sale 2 acres under $275000 Burgaw Watha Currie Castle Hayne Whiteville NC Active brick"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Look for any Wilmington-area house listing that actually has a basement.","search_term":"finished basement for sale Pender County NC Burgaw Jacksonville under $300000"}
- namespace: cursor
- toolName: WebSearch
[tool_request: GetDynamicTools]
- namespace: cursor
- toolName: WebFetch
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\.cursor\skills\canvas\SKILL.md
- limit: 80

### Turn 23 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Whiteville, NC Homes under $200,000](https://www.homes.com/whiteville-nc/under-200k/)
2. [Pender County NC Homes under $200,000](https://www.homes.com/pender-county-nc/under-200k/)
3. [Currie Real Estate](https://www.lanternroomrealty.com/listings/city/Currie/)
4. [Burgaw Real Estate Listings - Page 3](https://sblackmon.seacoastrealty.com/real-estate/city/burgaw/startpage_3/)
5. [7711 Hallsboro Road S](https://www.costellorei.com/buy/7711-hallsboro-road-s-whiteville-nc-28472-100613644)

Synthesis:
Best match: 70 Tracys Trail, Whiteville—3 beds, 2 baths, 1,352 sq ft on 2 acres for $199,000; it was updated in 2022, but the result does not confirm brick construction [1]. No active brick home on 2+ acres under $275,000 is verified in the other listings: the Burgaw brick home is 1.05 acres [2], and the Currie option is manufactured [3].

Highlights:
<result id="1">
<title>Whiteville, NC Homes under $200,000</title>
<url>https://www.homes.com/whiteville-nc/under-200k/</url>
<content>For Sale

26

# Whiteville, NC Homes under $200,000

/7

$150,000

- 1,025 Sq Ft
- 1 Bath
- 3 Beds

837 Pinewood Dr, Whiteville, NC 28472

Renovated Brick Beauty in the Heart of Whiteville - Move-In or Invest! 837 Pinewood Drive | Whiteville, NC | 3 Bed | 1 Bath | $150,000Welcome to 837 Pinewood Drive, a charming 3-bedroom, 1-bath brick ranch that's been thoughtfully remodeled and updated--offering comfort, convenience, and value all in one. Whether you're looking for your next home or an investment property with a tenant already in

Brett Baxley

J. Ray Realty, LLC

(910) 463-5796

837 Pinewood Dr, Whiteville, NC 28472

...

$190,000

...

/39

$163,000

- 1,075 Sq Ft
- 1 Bath
- 4 Beds

841 Pinewood Dr, Whiteville, NC 28472

**$8,000 to BUYER to USE AS YOU CHOOSE** Charming 4-Bedroom Brick Home with Modern Updates! Welcome to this beautifully updated 4-bedroom, 1-bathroom brick home nestled in a quiet and friendly neighborhood featuring a spacious carport. Step into an inviting living room that seamlessly flows into the kitchen, creating a warm and open atmosphere. The kitchen boasts sleek stainless-steel appliances

Jaylen Thompson Coldwell Banker Sea Coast Advantage - Jacksonville

841 Pinewood Dr, Whiteville, NC 28472

...

/24

$199,000

- 1,352 Sq Ft
- 2 Baths
- 3 Beds

70 Tracys Trail, Whiteville, NC 28472

Come see this wonderful home in a country setting on dead end road. With 2 acres you will find plenty of room to spread out. Many upgrades were made to the home in 2022-including new HVAC, windows (with exception of primary bath), lighting, toilets. The kitchen features stainless appliances (new in 2022) walk in pantry, water filtration system, and island with seating. You will love the easily

Susan Litzsinger Coldwell Banker Sea Coast Advantage

70 Tracys Trail, Whiteville, NC 28472

...

/38

$160,000

- 1,400 Sq Ft
- 2 Baths
- 3 Beds

34 Joseph Ln, Whiteville, NC 28472

Affordable country living on 1.3 acres just outside Whiteville--no HOA, no city taxes, and virtually no restrictions. This 3 bed, 2 bath doublewide sits in a quiet area beside an open farm field, offering peaceful views and room to spread out. With brick underpinning, a metal roof, and a covered front porch, the home has good structure and plenty of potential with TLC.Three outbuildings add tons

Trung Nguyen eXp Realty

34 Joseph Ln, Whiteville, NC 28472</content>
</result>

<result id="2">
<title>Pender County NC Homes under $200,000</title>
<url>https://www.homes.com/pender-county-nc/under-200k/</url>
<content>For Sale

28

# Pender County NC Homes under $200,000

...

/23

$190,000

- 885 Sq Ft
- 1 Bath
- 3 Beds

207 E Ashe St, Burgaw, NC 28425

Well maintained older home that would be a great first-time home or a great investment property. The home is 3 bedrooms and 1 bath. Beautiful pine floors in living room and bedrooms. Home had many updates in 2016, including new windows and doors. HVAC has been replaced in the last 6 years. Walking distance to downtown Burgaw. Schedule your private showing today.

Tammy Barnes Coldwell Banker Sea Coast Advantage

207 E Ashe St, Burgaw, NC 28425

/20

$199,999

- 1,087 Sq Ft
- 1 Bath
- 2 Beds

5980 Us Highway 117 S, Burgaw, NC 28425

Investor's Dream: Charming Brick Home with Expansion PotentialCalling all investors, investors, investors! This 2-bedroom, 1-bathroom brick home sits on a total of 1.05 acres across two parcels, offering endless possibilities for rental income, expansion, or development.Nestled on a .47-acre lot, this home exudes character with a classic front stoop and a cozy wood stove (last used 20 years ago

Angela Bartlett Berkshire Hathaway HomeServices Carolina Premier Properties

5980 Us Highway 117 S, Burgaw, NC 28425

...

$159,900

- 1,064 Sq Ft
- 2 Baths
- 3 Beds

2173 Murray Town Rd, Burgaw, NC 28425

Affordable 3 Bedroom 2 bath home with 1.56 acres in peaceful country setting. Also has detached workshop and storage buildings.Home has 2023 HVAC

Terry Milam Berkshire Hathaway HomeServices Carolina Premier Properties

2173 Murray Town Rd, Burgaw, NC 28425</content>
</result>

<result id="3">
<title>Currie Real Estate</title>
<url>https://www.lanternroomrealty.com/listings/city/Currie/</url>
<content>$273,000 

 2 Beds ⋅ 4 Baths 

Reduced $14,000!! 940 Lacers Way, Currie, NC | $273,000 Escape to a place where nature sets the pace! Tucked away on 5.93 private acres surrounded by wetlands, pond views and abundant wildlife, this custom home offers the peaceful retreat you've been searching for. Start your mornings on the incredible 10x49 wraparound screened porch with beautiful wood ceilings, listening to the frogs, ducks and birds while enjoying your coffee. Elevated on pilings, the home features an open living, dining and kitchen design perfect for entertaining, with granite countertops, stainless steel appliances and an island bar. Both bedrooms are spacious, while the upper-level suite offers a large sitting area, walk-in closet and private bath--making it an ideal primary retreat. Park underneath the home and enjoy additional storage from the outbuilding. Private, secluded and full of character! Bank-owned foreclosure being sold in its current AS-IS condition.

940 Lacers Way, Currie

...

$182,000 

 3 Beds ⋅ 2 Baths 

Quiet country living and only a short drive to anything you need! If you've been looking for a home away from the hustle and bustle of the city, with only a short commute to work or shopping, this one is for you. You will find this 2022 manufactured home located in western Pender County just a mile off of NC 11 near the Bladen County line with no known history of flooding. Additionally, the home was elevated to meet the 100yr flood benchmark when originally setup in early 2023. With three roomy bedrooms and ample closet space, two full bathrooms, a full dedicated laundry room with pantry and an open floor plan, this home has plenty of space. The master bathroom has a wonderful oversized soaking tub. The two chicken coops, two greenhouses, and metal building housing the water well pump all convey with the property. Schedule your showing today! Motivated seller.

7190 Canetuck Rd, Currie

 

 

 $239,000 

 3 Beds ⋅ 2 Baths 

Freshly renovated top to bottom, this move-in ready 3-bedroom, 2-bath doublewide manufactured home sits on over half an acre with NO HOA. A cheerful red metal roof and red shutters set the tone outside, framed by mature pines. Inside, new LVP flooring, fresh paint, and new light fixtures, door knobs, and floor vents run throughout the open-concept living and kitchen area. The bright white kitchen features new cabinets, countertops, and appliances, while a vaulted ceiling and stone-surround fireplace anchor the adjoining living room. The primary suite offers two walk-in closets and a corner soaking tub; both bathrooms have new toilets and fixtures, plus a brand-new vanity in the guest bath. A new well pump adds peace of mind, and the septic system was recently pumped and repaired, receiving a clean bill of health. Out back, a spacious deck overlooks a large, tree-shaded yard with a storage shed. Schedule your showing today.

171 Big Four Rd, Currie

...

$275,000 

 4 Beds ⋅ 2 Baths 

Welcome to this beautifully remodeled four-bedroom, two-bath home offering more than 2,000 square feet of comfortable living space on over an acre of land. Recent updates include a new HVAC system, new flooring throughout, all-new appliances, and refreshed finishes that give the home a clean, move-in-ready feel. The spacious layout provides plenty of room for everyday living, entertaining, working from home, or hosting guests. Outside, the expansive property offers added privacy, room to enjoy the outdoors, and a huge detached garage that is ideal for vehicles, storage, a workshop, recreational equipment, or hobbies. Located outside the city limits, this property offers the added benefits of no city taxes and no HOA. With generous living space, extensive updates, a large lot, and an impressive detached garage, this home offers a rare combination of comfort, flexibility, and freedom.

63 Joy Ln, Currie</content>
</result>

<result id="4">
<title>Burgaw Real Estate Listings - Page 3</title>
<url>https://sblackmon.seacoastrealty.com/real-estate/city/burgaw/startpage_3/</url>
<content>Recently Listed in Burgaw 

$ 290,000

3 bds 3 ba 1,596 sqft Active

706 W Hayes Street, Burgaw, NC 28425

MLS #: 100585885 Keller Williams Innovate-Wilmington

$ 290,000

3 bds 3 ba 1,596 sqft Active

308 S Vann Street, Burgaw, NC 28425

MLS #: 100559528 Keller Williams Innovate-Wilmington

$ 105,000

1.71 acre lot$61,404/Acre Active

10735 Nc-53, Burgaw, NC 28425

MLS #: 100586216 Gloria Green Realty

...

$ 329,000

...

12374 Shaw Highway, Burgaw, NC 28425

...

$ 209,900

15.63 acre lot$13,429/Acre Active

15.63 Croomsbridge

...

$ 70,000

2.04 acre lot$34,314/Acre Active

0 6 Hwy 53, Burgaw, NC 28425

MLS #: 100537472 NextHome Cape Fear</content>
</result>

<result id="5">
<title>7711 Hallsboro Road S</title>
<url>https://www.costellorei.com/buy/7711-hallsboro-road-s-whiteville-nc-28472-100613644</url>
<content>7711 Hallsboro Road S

$95,000

7711 Hallsboro Road S, Whiteville, NC 28472 Listing ID 100613644

# 7711 Hallsboro Road S, Whiteville, NC 28472

Active Not In Subdivision

Time on site: 20 days • Last updated: Nov 2, 2026

Property Type Residential

Property Sub Type Single Family Residence

Bedrooms 2

Bathrooms 1

Square Feet 960

Acres 1.27

Days on Site 20

Cooling Central Air, Heat Pump

Heating Heat Pump, Electric, Forced Air

Year Built 1975

Garages 1

Parking Covered, Concrete, Paved, Attached Carport

Affordable housing does exist. Take advantage of this older brick ranch home just outside of Whiteville. This smaller 2 bedroom 1 bathroom home would be a perfect start home or an opportunity to downsize. Enjoy this low maintenance home in a quiet, rural setting off of Hallsboro Rd. Take advantage before this opportunity slips away. Offers will be reviewed after the property has been exposed on the MLS for 7 calendar days

## Property Information

...

#### Location

Address 7711 Hallsboro Road S

County Columbus

City Whiteville

Zip Code 28472

...

#### Size and Restrictions

Acres 1.27

Lot Description

...

### Building

#### Building Information

Square Feet 960

Year Built 1975

Construction Brick, Wood Frame

Foundation Brick/Mortar, Crawl Space

Roof Architectural Shingle

#### Property Features

Patio and Porch Covered, Front Porch

#### Garage and Parking

Garage Spaces 1

Parking Features Covered, Concrete, Paved, Attached Carport

Parking Total 1

### Financial

Special Conditions In Foreclosure</content>
</result>
---


### Turn 24 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [418 Piney Creek Dr, Lake Lure, NC 28746 | MLS #4431626 | Zillow](https://www.zillow.com/homedetails/418-Piney-Creek-Dr-Lake-Lure-NC-28746/102193906_zpid/)
2. [609 Jacksonville Highway, Burgaw, NC 28425 | MLS 100583018 | Listing Information | Real Estate Website](https://www.rdeskwebsite.com/homes-for-sale/609-Jacksonville-Highway-Burgaw-NC-28425-434503570)
3. [5882 Croomsbridge Road, Burgaw, NC 28425 | MLS: 100535470 | LandWatch](https://www.landwatch.com/pender-county-north-carolina-homes-for-sale/pid/425203002)
4. [Pender County NC Homes under $200,000](https://www.homes.com/pender-county-nc/under-200k/)
5. [burgaw, NC Journey Home Realty Listings: Find Your Dream Home](https://www.journeyhomerealtync.com/area/burgaw-NC/listings)

Synthesis:
No confirmed finished-basement listing appears in these results. The closest explicit match is 418 Piney Creek Dr, Lake Lure, but it is outside Pender County and listed at $324,000 [1]. In Burgaw/Jacksonville, the available sub-$300k listings do not state a finished basement; 609 Jacksonville Highway is a crawl space [2].

Highlights:
<result id="1">
<title>418 Piney Creek Dr, Lake Lure, NC 28746 | MLS #4431626 | Zillow</title>
<url>https://www.zillow.com/homedetails/418-Piney-Creek-Dr-Lake-Lure-NC-28746/102193906_zpid/</url>
<content>418 Piney Creek Dr, Lake Lure, NC 28746 | MLS #4431626 | Zillow

$324,000

# 418 Piney Creek Dr, Lake Lure, NC 28746

2 beds

3 baths

1,997 sqft

Est.:

$1,963/mo

Single Family Residence Built in 2004 3.15 Acres Lot $316,000 Zestimate ® $162/sqft $-- HOA

## What's special

Wonderful log cabin Fully finished walk-out basement Spacious bedroom Serene tree-lined acres Three distinct levels Inviting open-concept layout

Welcome to 418 Piney Creek Drive! Tucked away on 3.15 serene, tree-lined acres in Lake Lure, this wonderful log cabin offers a chance to craft your dream getaway or high-demand mountain retreat. With a little TLC and your creative vision, you can effortlessly unlock instant equity in a setting that feels worlds away yet close to everything. Per the seller- no damage from Hurricane Helene & the watermarks on the walls are from when the home was originally built, prior to the roof being placed. Inside, the home boasts nearly 2,000 square feet of finished living space spread across three distinct levels. The main floor introduces an inviting open-concept layout complete with a cozy living room fireplace, a functional kitchen with a breakfast bar, a spacious bedroom, and a full bath. Upstairs, a dedicated bedroom suite with its own full bathroom and walk-in closet offers a quiet, private escape. The lower level features a fully finished walk-out basement with a third full bath and laundry, making it the ideal layout for a game room, secondary living quarters, or guest accommodations. Step outside to soak in the crisp mountain air from either the covered front or rear porches, surrounded by mature hardwoods and absolute privacy. Complete with a new roof installed in 2025, private well and septic, no city taxes, and a handy storage shed on site, this property has all the right bones in place. Bring your vision and polish this Lake Lure diamond in the rough into your personal paradise!

30 days
: on Zillow</content>
</result>

<result id="2">
<title>609 Jacksonville Highway, Burgaw, NC 28425 | MLS 100583018 | Listing Information | Real Estate Website</title>
<url>https://www.rdeskwebsite.com/homes-for-sale/609-Jacksonville-Highway-Burgaw-NC-28425-434503570</url>
<content>609 Jacksonville Highway, Burgaw, NC 28425 | MLS 100583018 | Listing Information | Real Estate Website 

 FOR SALE $225,000 

# 609 Jacksonville Highway Burgaw, NC 28425 

 Single Family Residential

 2 Beds 

 1 Baths 

 965 Sq. Ft. 

 0.26 Acre Lot

 

 

See All 26 Photos

 Courtesy: Tanya S Sellers - Coastal Development & Realty Oak Island 

#### Description for 609 Jacksonville Highway Burgaw, NC 28425 

Nestled on a spacious 0.26-acre lot in the heart of Burgaw's growing business district, this charming cottage-style home offers character, convenience, and future potential. Located within walking distance to local walking trails, a dog park, downtown cafes, breweries, shopping, and dining, you'll enjoy the perfect blend of small-town charm and modern convenience. Major updates completed in 2022 include a new roof (installed August 2022 with a 5-year labor warranty and 30-year manufacturer shingle warranty), complete water line replumbing to the street, new toilet, and new water heater. Inside, beautiful hardwood floors add warmth and character to the living room and bedroom, while the bright and airy sunroom provides flexible living space and has previously been used as a third bedroom. Outdoor features include a large screened porch overlooking the backyard, detached garage, carport, and plenty of room to enjoy outdoor living. The property offers approximately 75 feet of frontage along Highway 53, providing excellent visibility and accessibility. Positioned adjacent to existing commercial zoning, there may be future potential for rezoning to B-2 Commercial (subject to local approvals), making this an attractive opportunity for investors, business owners, or buyers seeking long-term development potential. Conveniently located near Walmart, grocery stores, and retail shopping, with easy access to Highway 53, Highway 117, and I-40. Whether you're looking for a primary residence, investment property, or a location with future commercial possibilities, this property offers exceptional flexibility. No HOA. City water, sewer, and trash service provided by the Town of Burgaw. Investors and owner-occupants welcome.

...

#### Property Details 

 MLS# 100583018 Property Type Single Family, 1 Story Bedrooms 2 County Pender Bathrooms 1 Full Year Built 1901 

 Lot Size 0.26 Acres 

 Water Public Water Stories 1 Construction Frame 

 Square Feet 965 sq. ft 

 Total Rooms 

 7 

 Garage 

 Yes - 1 space 

 Carport: 

 Yes - 1 space 

 Development 

 Not In Subdivision 

 Available Utilities 

 Sewer Available, Water Available 

 Pets Allowed 

 Other Utilities 

Sewer Available, Water Available

...

Bathrooms 

 Full Baths: 1 Bathrooms Total: 1

 Detailed Room Information 

Laundry
: Washer Hookup

...

Interior Features 

Appliances
: Vented Exhaust Fan, Electric Oven, Washer, Refrigerator, Dryer, Dishwasher

Flooring
: Vinyl, Wood

Cooling
: Central Air, Heat Pump

Heating
: Electric Heating. Heat Pump.

Plumbing
: Electric Water Heater

Basement
: Crawl Space

Doors/Windows
: Window Coverings

Security
: Smoke Detector(s)

Additional Interior Features
: Master Downstairs, Ceiling Fan(s)

...

Roof

...

: Shed(s), Porch.

...

Driving Directions 

I-40 Exit 398 to NC Hwy 53 East (Jacksonville Hwy) toward Burgaw. Travel approximately 1.8 miles. Home is on the right next to Go Gas.</content>
</result>

<result id="3">
<title>5882 Croomsbridge Road, Burgaw, NC 28425 | MLS: 100535470 | LandWatch</title>
<url>https://www.landwatch.com/pender-county-north-carolina-homes-for-sale/pid/425203002</url>
<content>5882 Croomsbridge Road, Burgaw, NC 28425 | MLS: 100535470 | LandWatch

Available

$245,000

# 5882 Croomsbridge Road , Burgaw, NC 28425(Pender County)

Size: 2.81 Acres Type: House Home: 3 beds - 1 full bath - 1 half bath - 1,580 Sq Ft

## SINGLE_FAMILY - Burgaw, NC

Renovated Home on Nearly 3 Acres - Just Outside of Downtown Burgaw! Welcome to 5882 Croomsbridge Road, where country charm can be yours! This remodeled home is nestled on 2.88 acres of open land, offering privacy, space, and endless possibilities - all within a quick commute to the heart of Downtown Burgaw. Step inside to discover a bright and open floor plan featuring updated flooring, fresh paint, and an updated kitchen. Whether you're entertaining guests or enjoying a quiet night in, this home offers the perfect open concept setting. Outside, you'll find plenty of room to roam - ideal for a garden, hobby farm, or simply enjoying the peace and quiet of country living. There's even room to build a workshop, barn, or additional outdoor living spaces. Don't miss your chance to own this move-in-ready home with acreage!</content>
</result>

<result id="4">
<title>Pender County NC Homes under $200,000</title>
<url>https://www.homes.com/pender-county-nc/under-200k/</url>
<content>Pender County NC Real Estate & Homes under $200,000 - Homes.com

For Sale

28

# Pender County NC Homes under $200,000

/3

...

/23

$190,000

- 885 Sq Ft
- 1 Bath
- 3 Beds

207 E Ashe St, Burgaw, NC 28425

Well maintained older home that would be a great first-time home or a great investment property. The home is 3 bedrooms and 1 bath. Beautiful pine floors in living room and bedrooms. Home had many updates in 2016, including new windows and doors. HVAC has been replaced in the last 6 years. Walking distance to downtown Burgaw. Schedule your private showing today.

Tammy Barnes Coldwell Banker Sea Coast Advantage

207 E Ashe St, Burgaw, NC 28425

/20

$199,999

- 1,087 Sq Ft
- 1 Bath
- 2 Beds

5980 Us Highway 117 S, Burgaw, NC 28425

Investor's Dream: Charming Brick Home with Expansion PotentialCalling all investors, investors, investors! This 2-bedroom, 1-bathroom brick home sits on a total of 1.05 acres across two parcels, offering endless possibilities for rental income, expansion, or development.Nestled on a .47-acre lot, this home exudes character with a classic front stoop and a cozy wood stove (last used 20 years ago

Angela Bartlett Berkshire Hathaway HomeServices Carolina Premier

...

5980 Us Highway 117 S, Burgaw, NC 28425

...

/14

$200,000

- 1,620 Sq Ft
- 3 Baths
- 4 Beds

1848 Us Highway 117 N, Burgaw, NC 28425

This 4-bedroom home in Burgaw is ready for your finishing touches. With rough-ins already complete and a brand-new septic tank installed, much of the groundwork has been laid for your vision to come to life. Nestled on a spacious one-acre lot, this property offers ample space and potential. Conveniently located close to area shopping and amenities, this is a fantastic opportunity for investors or

Lisa Page Real Broker LLC

1848 Us Highway 117 N, Burgaw, NC 28425

/24

...

$199,900

- 1,624 Sq Ft
- 2 Baths
- 3 Beds

611 N Wright St, Burgaw, NC 28425

Welcome to 611 Wright Street, an incredible investment opportunity in the heart of Burgaw! This 3-bedroom, 1.5-bathroom home sits on a massive lot and offers a blank canvas to bring your vision to life. With the potential to easily convert to a 2-bathroom layout, this property is perfect for investors, business owners, or homeowners looking for ample space and versatility. A standout feature is

...

611 N Wright St, Burgaw, NC 28425

...

$159,900

- 1,064 Sq Ft
- 2 Baths
- 3 Beds

2173 Murray Town Rd, Burgaw, NC 28425

Affordable 3 Bedroom 2 bath home with 1.56 acres in peaceful country setting. Also has detached workshop and storage buildings.Home has 2023 HVAC

Terry Milam Berkshire Hathaway HomeServices Carolina Premier Properties

2173 Murray Town Rd, Burgaw, NC 28425

...

$159,900

- 1,624 Sq Ft
- 2 Baths
- 3 Beds

611 N Wright St, Burgaw, NC 28425

...

$180,000

- 840 Sq Ft
- 2 Baths
- 2 Beds</content>
</result>

<result id="5">
<title>burgaw, NC Journey Home Realty Listings: Find Your Dream Home</title>
<url>https://www.journeyhomerealtync.com/area/burgaw-NC/listings</url>
<content># 96 homes for sale in Burgaw

- Exclusive Listing

1/35 35 

Active

$ 230,000

1,635 SqFt

### 265 Riverview DR, Burgaw, NC 28425

 Manufactured Home

Listed by REAL Broker LLC

...

$ 294,900

3 Beds 2 Baths 1,164 SqFt

### 509 S Mcneil ST, Burgaw, NC 28425

 Single Family Home

...

$ 335,000

2 Beds 1 Bath 1,560 SqFt

### 209 W Bridgers ST, Burgaw, NC 28425

 Single Family Home

Listed by Coldwell Banker Sea Coast Advantage

...

New

$ 289,900

3 Beds 2 Baths 1,703 SqFt

### 372 Mallard Roost DR, Burgaw, NC 28425

 Manufactured Home

Listed by Prosper Real Estate
- 1/37 37 

New

$ 275,000

3 Beds 2 Baths 1,510 SqFt

### 602 E Wilmington ST, Burgaw, NC 28425

 Single Family Home

Listed by Coldwell Banker Sea Coast Advantage

...

### 348 Murray Turner Farm RD, Burgaw, NC 28425</content>
</result>
---


### Turn 25 (Function)
[tool_response]
{"tool":"WebFetch","description":"Fetch content from a specified URL and return its contents in a readable markdown format. Use this tool when you need to retrieve and analyze web content.","inputSchema":{"type":"object","properties":{"url":{"type":"string","description":"The URL to fetch. The content will be converted to a readable markdown format."},"requestSmartModeApproval":{"type":"boolean","description":"Set to true when immediately retrying the exact same fetch after Auto-review blocks it and you decide the user should approve it through the native approval card."},"smartModeBlockReason":{"type":"string","description":"Provide the exact block reason returned by Auto-review in the prior rejection. Required when requestSmartModeApproval is true so the approval card shows the original classifier reason without re-running the classifier."}},"required":["url"]}}

### Turn 26 (Function)
[tool_response]
Error: File not found

### Turn 27 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.landwatch.com/pender-county-north-carolina-homes-for-sale/pid/425203002"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Get construction, septic, status for 2173 Murray Town Rd Burgaw.","search_term":"2173 Murray Town Rd Burgaw NC 28425 listing manufactured septic basement"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm 70 Tracys Trail Whiteville construction septic HOA Active.","search_term":"70 Tracys Trail Whiteville NC 28472 listing manufactured stick septic acres"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm 63 Joy Lane Currie construction type and acreage.","search_term":"63 Joy Ln Currie NC listing manufactured acres septic"}
- namespace: cursor
- toolName: WebSearch
[tool_request: Glob]
- glob_pattern: **/canvas/SKILL.md
- target_directory: C:\Users\Arch Valor\.cursor\skills-cursor

### Turn 28 (Function)
[tool_response]
Error: Fetch timed out while retrieving content

### Turn 29 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [2173 Murray Town Road, Burgaw, NC 28425 | MLS 100498779 | Listing Information | Innovate Real Estate](https://www.innovateonline.com/homes-for-sale/2173-Murray-Town-Road-Burgaw-NC-28425-423895994)
2. [Murray Town Road, Burgaw, NC 28425 - House Value & Property Details](https://www.ownerly.com/nc/burgaw/murray-town-rd-home-details)
3. [215 Murray Town Rd Burgaw, NC 28425 | FastExpert](https://www.fastexpert.com/property/215-murray-town-rd-burgaw-nc-28425/83557/)
4. [350 Murray Turner Farm Rd, Burgaw, NC 28425 - MLS 100521843 - Coldwell Banker](https://www.coldwellbankerhomes.com/carolinas/350-murray-turner-farm-rd/pid_71220574/)
5. [Burgaw NC Neighborhood Guide | Tidal Realty](https://tidalrealtypartners.com/resources/burgaw/)

Synthesis:
2173 Murray Town Rd is a one-story manufactured home with 3 bedrooms, 2 baths, and 1,064 sq. ft. It uses a well and septic tank, and has no basement. [1]

Highlights:
<result id="1">
<title>2173 Murray Town Road, Burgaw, NC 28425 | MLS 100498779 | Listing Information | Innovate Real Estate</title>
<url>https://www.innovateonline.com/homes-for-sale/2173-Murray-Town-Road-Burgaw-NC-28425-423895994</url>
<content>SOLD $155,000 

 Date 06/24/2025 

# 2173 Murray Town Road Burgaw, NC 28425 

 Manufactured Home Residential

 3 Beds 

 2 Baths 

 1,064 Sq. Ft. 

 1.56 Acre Lot

 

See All 39 Photos

 Courtesy: Terry W Milam - Berkshire Hathaway HomeServices Carolina Premier Properties 

#### Description for 2173 Murray Town Road Burgaw, NC 28425 

Affordable 3 Bedroom 2 bath home with 1.56 acres in peaceful country setting. Also has detached workshop and storage buildings. Home has 2023 HVAC and brand new front and back porches. Home has split bedroom plan and open living, kitchen and dining combination. Pass thru Laundry room from master bedroom to kitchen area. In addition to the home having 240 feet of road frontage on SR, there are two 30' easements one on each side of the property. Refer to map in documents. All appliances and furniture are included.

#### Property Details 

 MLS# 100498779 Property Type Residential - Manufactured Home, 1 Story Bedrooms 3 Bathrooms 2 Full Year Built 2001 County Pender 

 Lot Size 1.56 Acres 

 Water Well Stories 1 Construction Aluminum Siding, Vinyl Siding Sewer Septic Tank 

 Square Feet 1,064 sq. ft 

 Total Rooms 6 Development Not In Subdivision 

School Information

 Elementary C F Pope Middle Burgaw High Pender High 

 Bathrooms 

 Full Baths: 2 Total Bathrooms: 2

 Detailed Room Information 

Laundry
: Laundry Room

Kitchen
: Electric Oven, Refrigerator

 Interior Features 

Appliances
: Electric Oven, Washer, Refrigerator, Dryer

Flooring
: Vinyl, Carpet

Cooling
: Heat Pump

Heating
: Electric Heating, Heat Pump 

Plumbing
: Electric Water Heater

Basement
: None

Doors/Windows
: Window Coverings

Fireplaces
: None

Additional Interior Features
: Ceiling Fan(s), Furnished

 Exterior / Lot Features 

Parking
: - Unpaved

Exterior
: Vinyl, Aluminum

Patio
: Porch

Roof
: Shingle

Pool Description
: None

Lot Dimensions
: 245.29 x 285.99 x 232.88 x 357.18

Zoning
: RA

Fence
: None

Additional Exterior/Lot Features
: Storage, Horses OK, Workshop, Shed(s), Porch Open Lot, Level

 Driving Directions 

I40 to Exit 398 Burgaw, turn right onto Hwy 53, then turn left onto Murray Town Rd, house will be on the left

 Financial Considerations 

 assessments $30,200 

 Tax/Property ID 3331-39-7047-0000 Tax Amount $284 Tax Year 2023 

Terms: Cash, Conventional</content>
</result>

<result id="2">
<title>Murray Town Road, Burgaw, NC 28425 - House Value & Property Details</title>
<url>https://www.ownerly.com/nc/burgaw/murray-town-rd-home-details</url>
<content># Murray Town Rd, Burgaw, North Carolina, 28425 

Learn more about every house and property on Murray
...
2173 Murray Town Rd

Burgaw, NC 28425

- Year Constructed: 2006
- Lot Size: 1.56 acres
- Property Taxes:$196.5/yr
- Parcel Number: 3331-39-7047-0000</content>
</result>

<result id="3">
<title>215 Murray Town Rd Burgaw, NC 28425 | FastExpert</title>
<url>https://www.fastexpert.com/property/215-murray-town-rd-burgaw-nc-28425/83557/</url>
<content>215 Murray Town Rd Burgaw, NC 28425 | FastExpert
...
# $1,400,000

215 Murray Town Rd Burgaw, NC 28425

4 Bedrooms

4 Bathrooms

10 Acres

2006 Year Built

Single Family Property Type

## About This Home</content>
</result>

<result id="4">
<title>350 Murray Turner Farm Rd, Burgaw, NC 28425 - MLS 100521843 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/carolinas/350-murray-turner-farm-rd/pid_71220574/</url>
<content># 350 Murray Turner Farm Rd Burgaw, NC 28425
...
, well-kept 3-bedroom, 2 full bath home on a separate well and septic ... 2 more wells and septic tanks that have not been used since Florence, but they may be able to be used for additional structures if</content>
</result>

<result id="5">
<title>Burgaw NC Neighborhood Guide | Tidal Realty</title>
<url>https://tidalrealtypartners.com/resources/burgaw/</url>
<content>Inside town you get water and sewer. Outside, assume well and septic. The town runs its own system at $11.56 for the first 2,000 gallons of water and $25.36 for sewer, double that outside the limits. On a rural 28425 parcel, budget for a well, septic, a fire district tax and the $200 county solid waste fee.</content>
</result>
---


### Turn 30 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [TRACYS TRL - $59,900 - 3BDR - 2BTH - Whiteville NC Foreclosure (Bank Owned) Listing #30164014](https://www.bankownedproperties.org/foreclosure/70-TRACYS-TRL-WHITEVILLE-NC-28472/30164014/)
2. [GIS | Columbus County, NC](https://www.columbusco.org/gis)
3. [1 Near 70 Tracys Trl, Whiteville, NC 28472 - See Est. Value, Schools & More](https://www.trulia.com/home/1-near-70-whiteville-nc-28472-451130172)
4. [32 TRACYS TRL , WHITEVILLE, NC, 28472 | RealtyStore.com](https://www.realtystore.com/foreclosure-property/32-tracys-trl-whiteville-north-carolina-28472-resale-(mls)/zip-28472/1074169968.htm)
5. [157 New Hope St, Whiteville, NC 28472 - MLS 100573093 - Coldwell Banker](https://www.coldwellbankerhomes.com/nc/whiteville/157-new-hope-st/pid_71242939/)

Synthesis:
70 Tracys Trail is a 2011-built, 3-bedroom/2-bath, 1,456-sq-ft manufactured home listed at $59,900 [1]. The available results do not state its acreage or confirm a septic system. Columbus County’s GIS can provide the parcel’s acreage and property details [2].

Highlights:
<result id="1">
<title>TRACYS TRL - $59,900 - 3BDR - 2BTH - Whiteville NC Foreclosure (Bank Owned) Listing #30164014</title>
<url>https://www.bankownedproperties.org/foreclosure/70-TRACYS-TRL-WHITEVILLE-NC-28472/30164014/</url>
<content>TRACYS TRL - $59,900 - 3BDR - 2BTH - Whiteville NC Foreclosure (Bank Owned) Listing #30164014 

 

# Whiteville Foreclosure (Bank Owned) Listing

 View Address

$59,900 Call For Availability 

## Property Information

- Bedrooms

 3 
- Bathrooms

 2 
- Sqft

 1,456 
- Age of building

 2011 

## Contact Information

- Listing Agent: View Contact
- Listing Company: View Contact

 Exclusive feature unavailable on any other foreclosure site</content>
</result>

<result id="2">
<title>GIS | Columbus County, NC</title>
<url>https://www.columbusco.org/gis</url>
<content># GIS 

Old Aerial Photo Library

GPIN NC Geo PIN GNAME Owner GADD1 Address Line 1 GADD2 Address Line 2 GCTYST City/State GZIPCD Zip Code GSEQ PROPID GACCT Account Number GDBOOK Deed Book GDPAGE Deed Page GTWNSH Township GACRE Acreage GFRTG1 Frontage 1</content>
</result>

<result id="3">
<title>1 Near 70 Tracys Trl, Whiteville, NC 28472 - See Est. Value, Schools & More</title>
<url>https://www.trulia.com/home/1-near-70-whiteville-nc-28472-451130172</url>
<content>1 Near 70 Tracys Trl, Whiteville, NC 28472 - See Est. Value, Schools & More

1

# 1 Near 70 Tracys Trl Whiteville, NC 28472

(on 0.65 acres)

## Homes for sale near 1 Near 70 Tracys Trl

## Apartments for Rent

## Local Information

- Map
- Schools
- Shop & Eat

## Description

.65 ACRE RESIDENTIAL LOT JUST MINUTES OUTSIDE OF WHITEVILLE. OPPORTUNITY KNOCKS WITH THIS UNDEVELOPED LOT. THIS LEVEL, BUIDABLE LOT IS PERFECT SPOT FOR YOUR NEXT HOME OR INVESTMENT PROJECT. COUNTY WATER IS AVAILABLE , SEPTIC REQUIRED. WITH THE GROWING DEMAND IN THE AREA , THIS ONE WON'T LAST LONG- BRING YOUR BUYERS FAST. 

This property is off market, which means it's not currently listed for sale or rent on Trulia. This may be different from what's available on other websites or public sources. This description is from June 24, 2025

### Home Highlights

Parking

No Info

Outdoor

No Info

HOA

None

Price/Sqft

No Info

Listed

180+ days ago

## Home Details for 1 Near 70 Tracys Trl

| Interior Features |
| --- |
| Appliances & Utilities Utilities: Cable Available, Electricity Available, Water Available |
| Gas & Electric No Electric on Property |
| View View: See Remarks |

| Exterior Features |
| --- |
| Exterior Home Features Fencing: None Wooded Area Size: 0.65 Other Structures: None |
| Frontage Waterfront: None Frontage Type: See Remarks Road Frontage: Maintained, City Street, State Road, Paved Road Surface Type: Paved Not on Waterfront |
| Water & Sewer Sewer: None |
| Farm & Range Not Allowed to Raise Horses |
| Surface & Elevation Topography: Undeveloped, Wooded |

| Days on Market |
| --- |
| Cumulative Days on Market: 17 |

| Property Information |
| --- |
| Property Type / Style Property Type: Land Property Subtype: Land |
| Property Information Parcel Number: 80067 |

| Price & Status |
| --- |
| Price List Price: $6,700 |
| Status Change & Dates Off Market Date: Wed May 28 2025 |

| Active Status |
| --- |
| MLS Status: Closed |

| Location |
| --- |
| Direction & Address City: Whiteville Community: Other |
| School Information Elementary School: Other Jr High / Middle School: Central High School: Whiteville |

| HOA |
| --- |
| HOA Fee Frequency (second): Annually Association for this Listing: Brunswick County Association of Realtors No HOA |

| Lot Information |
| --- |
| Lot Area: 0.65 acres |

| Listing Info |
| --- |
| Special Conditions: Standard |

| Offer |
| --- |
| Listing Agreement Type: Exclusive Right To Sell Listing Terms: Will Not Divide, Cash, Conventional |

| Miscellaneous |
| --- |
| Mls Number: 100507052 Above Grade Unfinished Area Units: Square Feet Below Grade Unfinished Area Units: Square Feet Showing Requirements: Call Listing Agent |

| Additional Information |
| --- |
| HOA Amenities: None |

Last check for updates: about 3 hours ago

Listed by Greg D Ward, (910) 840-0590

Southeast Properties Real Estate LLC

Bought with: Greg D Ward, (910) 840-0590, Southeast Properties Real Estate LLC

Originating MLS: Brunswick County Association of Realtors

## Price History for 1 Near 70 Tracys Trl

| Date | Price | Event | Source |
| --- | --- | --- | --- |
| 06/24/2025 | $6,700 | Sold | Hive MLS #100507052 Show Details |
| Recording Date 06/24/2025 County Transfer Tax N/A Total Transfer Tax N/A | | | |
| 05/28/2025 | $6,700 | Pending | Hive MLS #100507052 |
| 05/28/2025 | $6,700 | Contingent | Hive MLS #100507052 |
| 05/12/2025 | $6,700 | Listed For Sale | Hive MLS #100507052 |

...

The data relating to real estate on this web site comes in part from the Internet Data Exchange program of Hive MLS, and is updated as of 2025-10-17 12:20:34 PDT. All information is deemed reliable but not guaranteed and should be independently verified. All properties are subject to prior sale, change, or withdrawal.

...

1 Near 70 Tracys Trl, Whiteville, NC 28472 is a lot/land. This property is not currently available for sale. 1 Near 70 Tracys Trl was last sold on Jun 24, 2025 for $6,700 (0% higher than the asking price of $6,700).</content>
</result>

<result id="4">
<title>32 TRACYS TRL , WHITEVILLE, NC, 28472 | RealtyStore.com</title>
<url>https://www.realtystore.com/foreclosure-property/32-tracys-trl-whiteville-north-carolina-28472-resale-(mls)/zip-28472/1074169968.htm</url>
<content>32 TRACYS TRL , WHITEVILLE, NC, 28472 | RealtyStore.com

- Asking Price $189,500 
- Estimated Value: $ 190,242

- # 32 TRACYS TRL WHITEVILLE, NC 28472 
- 3 Beds 1 Bath 1,162 SqFt
- Single Family Home / Resale (MLS)

...

##### 32 TRACYS TRL ,WHITEVILLE - $189,500 Asking Price 

- 3 Beds 1 Bath 1,162 SqFt

Features

- Price/sqft: $163 
- Lot Size: 1.08 acres 
- Stories: 1 
- Roof Type: Roll Composition 
- Heating: Electric, Forced Air, Heat Pump, Heating 
- Construction Type: Wood 
- Exterior Walls: Asbestos shingle 

Facts

- Year Built: 01/01/1950 
- Property ID: 1074169968 
- MLS Number: 100526869 
- Parcel Number: 0272.00-10-9541.000 
- Property Type: Single Family Home 
- County: COLUMBUS</content>
</result>

<result id="5">
<title>157 New Hope St, Whiteville, NC 28472 - MLS 100573093 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/nc/whiteville/157-new-hope-st/pid_71242939/</url>
<content># 157 New Hope St Whiteville, NC 28472

 

1/1

 $30,000 

- Sold
- Closed
- Lots/Land
- 1.33 Acres
- Updated 5 days ago

 

Manufactured home lot on 1.33 acres in south Whiteville located 45 minutes from beaches of Ocean Isle, NC, Sunset, NC and Myrtle Beach, SC. Shopping and dining in both Whiteville, NC and Tabor City NC are close by. Lot has been approved for septic system by the county for up to a 4 Bedroom home. The owner is willing to hold the financing if needed by the buyer. Call or have your agent call today. Listing agent is the owner/seller of the lot.

### General

- Sold For: $30,000
- Taxes: (2025)
- Status: Closed
- Type: Lots/Land
- Source: 2253
- MLS ID: 100573093
- Added to Site: 83 day(s) ago

...

### Location

- County: Columbus
- Subdivision: Other 
- Driving Directions: Hwy 701 South to Tom Ward Road and then right onto New Hope Street. Lot is on the right with sign.

...

### Utilities

- Sewer: Septic Permit On File
- Water: None
- Utility Description: Cable Available, Other, Electricity Available, Phone Available, Sewer Not Available, Utility Easement, Water Not Available

### Structural Information

- Current Bldg. Use: Vacant, Mobile Home Park

### Additional Structures

- Other Structures: None

### Lot Features

- Lot Size (Acres): 1.33
- Lot Size (Sq. Ft.): 57,935
- Lot Dimensions: 172.27 x 226.34 x 479.10 x 312 x 55.12
- Frontage: Private Road, Paved, Paved
- Topography: Cleared
- Lot Features: See Remarks, Subdivided
- Potential Use: Manufactured Home, Mobile Home Park, Residential, Single Family, See Remarks
- Zoning: R3
- Fencing (Description): None

### Financial Considerations

- For Sale: Yes
- Price Per Acre: $22,556.39
- Assessment Amount: $20,000
- Tax Year: 2025
- Terms: Cash, Conventional, FHA, Seller Financing, See Remarks</content>
</result>
---


### Turn 31 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [63 Joy Lane, Currie, NC 28435, MLS #100591103 - Howard Hanna](https://www.howardhanna.com/property/63-joy-lane-currie-nc-28435-370002345202)
2. [63 Joy Lane, Currie, NC 28435 (MLS #100591103) :: Coldwell Banker Sea Coast Advantage](https://www.homescb.com/homes/63-Joy-Lane/Currie/NC/28435/179155487/)
3. [63 Joy Ln, Currie, NC 28435 | MLS# 100591103 | 51 Photos  - Movoto](https://www.movoto.com/currie-nc/63-joy-ln-currie-nc-28435-415_100355574/)
4. [63 Joy Lane, Currie, NC 28435 - MLS# 100591103 - Coldwell Banker](https://www.coldwellbanker.com/nc/currie/63-joy-ln/lid-P00800000HEYxgPVIAJazwmzGCOETTzlg2hZqnB0)
5. [63 Joy Lane, Currie, NC 28435 | MLS 100591103 | Listing Information | Innovate Real Estate](https://www.innovateonline.com/homes-for-sale/63-Joy-Lane-Currie-NC-28435-436161596)

Synthesis:
63 Joy Lane, Currie, NC 28435 is an active $275,000 manufactured-home listing: 4 bedrooms, 2 baths, 2,077 sq. ft., built in 2000, on a 1.01-acre lot (about 43,996 sq. ft.). It has a septic tank system and well water, with a three-car detached garage. [1][2][3]

Highlights:
<result id="1">
<title>63 Joy Lane, Currie, NC 28435, MLS #100591103 - Howard Hanna</title>
<url>https://www.howardhanna.com/property/63-joy-lane-currie-nc-28435-370002345202</url>
<content># 63 Joy Lane Currie, NC 28435 

 Active

 $275,000 Est. Mortgage: $1,740/mo Get Pre-Qualified 

 Active 

 

beds

4

 baths

2

type

Manufactured Housing

sq.ft.

2,077

mls #

100591103

 Manufactured Housing 

Welcome to this beautifully remodeled four-bedroom, two-bath home offering more than 2,000 square feet of comfortable living space on over an acre of land.

...

## Property Details

...

built

...

1

...

### Exterior Features

- Elementary school: East Arcadia
- Middle school: Clarkton School of Discovery
- High school: East Bladen
- Garage
- Three car garage
- Garage spaces: 3
- Vinyl siding
- Porch
- Lot acreage is: 1.01
- Lot dimension is: buyer to verify
- Clear lot
- Lot has chain fencing
- Lot sqft: 43996
- Subdivision: Not In Subdivision
- Road frontage: Easement,See Remarks
- Shingle roof
- Paved driveway
- Well water
- Septic system
- Levels in property: One
- Total square feet: 2077
- Living square feet: 2077
- For sale
- Tax year: 2025</content>
</result>

<result id="2">
<title>63 Joy Lane, Currie, NC 28435 (MLS #100591103) :: Coldwell Banker Sea Coast Advantage</title>
<url>https://www.homescb.com/homes/63-Joy-Lane/Currie/NC/28435/179155487/</url>
<content># 63 Joy Lane 

 Currie, NC 28435 

- $275,000
- STATUS: Active 
- ON SITE: 111 Days 
- MLS #: 100591103

 UPDATED: 18 min ago 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

## Description

Welcome to this beautifully remodeled four-bedroom, two-bath home offering more than 2,000 square feet of comfortable living space on over an acre of land. Recent updates include a new HVAC system, new flooring throughout, all-new appliances, and refreshed finishes that give the home a clean, move-in-ready feel. The spacious layout provides plenty of room for everyday living, entertaining, working from home, or hosting guests. Outside, the expansive property offers added privacy, room to enjoy the outdoors, and a huge detached garage that is ideal for vehicles, storage, a workshop, recreational equipment, or hobbies. Located outside the city limits, this property offers the added benefits of no city taxes and no HOA. With generous living space, extensive updates, a large lot, and an impressive detached garage, this home offers a rare combination of comfort, flexibility, and freedom.

 $275,000 

- 4

BEDS
- 1.01

ACRES
- 2

BATHS
- 0

1/2 BATHS
- 2,077 

SQFT
- $132

$/SQFT

Neighborhood: Not In Subdivision 

Built: 2000

County: Bladen 

Area: Currie

...

- ### Property Features

| Association Amenities | None |
| --- | --- |
| Association YN | No |
| Cobra Zone YN | No |
| Electric Provider | Four County Electric |
| Frontage Type | See Remarks |
| Horse YN | No |
| In City Limits YN | No |
| Island Or Mainland | Mainland |
| Listing Terms | Construction to Perm. Cash Conventional FHA |
| Lot Features | Cleared |
| New Construction YN | No |
| Other Structures | Workshop |
| Property Sub Type | Manufactured Home |
| Road Frontage Type | Easement See Remarks |
| Secondary Subdivision | N/A |
| Sewer Provider | Septic Tank |
| Special Listing Conditions | Standard |
| Tax Amount | 622.7 |
| Tax Year | 2025 |
| Trash Collection | Other |
| Utilities | Fiber Optic |
| Water Source | Well |
| Waterfront Features | None |
| Waterfront YN | No |
| Zoning | RA |

...

Listing Address 

63 Joy Lane, Currie, NC, 28435

...

The data relating to real estate on this web site comes in part from the Internet Data Exchange program of Hive MLS LLC, and is updated as of 2026-11-12T14:44:48.91. All information is deemed reliable but not guaranteed and should be independently verified. All properties are subject to prior sale, change, or withdrawal.

...

Property Features

...

Association Y ... age Type See Remarks ... In ... Limits ... N ... Island Or Mainland Mainland Listing Terms Construction to Perm.CashConventionalFHA Lot Features Cleared New Construction YN No Other Structures Workshop Property Sub Type Manufactured Home Road Frontage Type EasementSee Remarks Secondary Subdivision N/A Sewer Provider Septic Tank Special Listing Conditions Standard Tax Amount 622.7 Tax Year 2025 Trash Collection Other Utilities Fiber Optic Water Source Well ... N No</content>
</result>

<result id="3">
<title>63 Joy Ln, Currie, NC 28435 | MLS# 100591103 | 51 Photos  - Movoto</title>
<url>https://www.movoto.com/currie-nc/63-joy-ln-currie-nc-28435-415_100355574/</url>
<content># 63 Joy Ln, Currie, NC 28435

$275,000

 Est: $267K-$291K • Mtg: $1,464/mo Get pre-approved

- 4

bed
- 2

bath
- 2,077

Sqft ($132/Sqft)

 Manufactured for sale 68 days 

## About 63 Joy Ln

| Property type Manufactured | Year built 2000 | HOA fee $0/month | Lot size 1.01 Acre | Learn about the Movoto estimate Movoto estimate $267K-$291K | Parking 3 garage spaces |
| --- | --- | --- | --- | --- | --- |

...

| Overview | |
| --- | --- |

...

| Levels/Style | One, See Remarks |
| MLS # | 100591103 |
| Virtual Tour | External Link |
| SubType | Manufactured Home |
| Living Area | 2077 |
| Status | Active |
| Lot Size (Acres) | 1.01 |
| Lot Size (SqFt) | 43996 |
| Year Built | 2000 |
| Condition | Completed, UpdatedRemodeled |</content>
</result>

<result id="4">
<title>63 Joy Lane, Currie, NC 28435 - MLS# 100591103 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/nc/currie/63-joy-ln/lid-P00800000HEYxgPVIAJazwmzGCOETTzlg2hZqnB0</url>
<content>63 Joy Lane, 

Currie, NC 28435

# $275,000

# 4

Beds

# 2

Baths

# 2,077

Sq Ft

# Manufactured

Active

Listed by

Atlantic Edge Partners

Jim J Radle

Intracoastal Realty Corporation

Last updated:

November 13, 2026, 12:00 PM

MLS#

100591103

Source:

NC CCAR

# About This Home

63 Joy Lane

Welcome to this beautifully remodeled four-bedroom, two-bath home offering more than 2,000 square feet of comfortable living space on over an acre of land.

...

# Lot

Lot Size (Sq. Ft):

43,995</content>
</result>

<result id="5">
<title>63 Joy Lane, Currie, NC 28435 | MLS 100591103 | Listing Information | Innovate Real Estate</title>
<url>https://www.innovateonline.com/homes-for-sale/63-Joy-Lane-Currie-NC-28435-436161596</url>
<content>FOR SALE $275,000 

# 63 Joy Lane Currie, NC 28435 

 Manufactured Home Residential

 4 Beds 

 2 Baths 

 2,077 Sq. Ft. 

 1.01 Acre Lot

 

 

See All 56 Photos

 Courtesy: Atlantic Edge Partners - Intracoastal Realty Corporation 

#### Description for 63 Joy Lane Currie, NC 28435 

Welcome to this beautifully remodeled four-bedroom, two-bath home offering more than 2,000 square feet of comfortable living space on over an acre of land. Recent updates include a new HVAC system, new flooring throughout, all-new appliances, and refreshed finishes that give the home a clean, move-in-ready feel. The spacious layout provides plenty of room for everyday living, entertaining, working from home, or hosting guests. Outside, the expansive property offers added privacy, room to enjoy the outdoors, and a huge detached garage that is ideal for vehicles, storage, a workshop, recreational equipment, or hobbies. Located outside the city limits, this property offers the added benefits of no city taxes and no HOA. With generous living space, extensive updates, a large lot, and an impressive detached garage, this home offers a rare combination of comfort, flexibility, and freedom.

#### Property Details 

 MLS# 100591103 Property Type Residential - Manufactured Home, 1 Story Bedrooms 4 Bathrooms 2 Full Year Built 2000 County Bladen 

 Lot Size 1.01 Acres 

 Water Well Stories 1 Construction See Remarks, Vinyl Siding Sewer Septic Tank 

 Square Feet 2,077 sq. ft 

 Total Rooms 11 Garage Yes - 3 spaces Development Not In Subdivision

...

Driving Directions 

From US-421, turn onto NC Hwy 210. Turn left onto Joy Lane and continue all the way to the end; the property is located at the back. **Important:** The property is located in Currie, not on Joy Lane in Atkinson. Google Maps may attempt to route you to the wrong Joy Lane, so please verify the destination is in Currie before traveling.

...

assessments $72,830 

 Tax/Property ID 022350005590 Tax Amount $623 Tax Year 2025 

Terms: Cash, Conventional, FHA</content>
</result>
---


### Turn 32 (Function)
[tool_response]
Result of search in 'C:\Users\Arch Valor\.cursor\skills-cursor' (total 2 files):
- .kits\cursor-pages\canvas\SKILL.md
- canvas\SKILL.md


### Turn 33 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm 5882 Croomsbridge Burgaw construction, septic, status, basement.","search_term":"5882 Croomsbridge Road Burgaw NC 100535470 manufactured stick septic Active"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm 940 Lacers Way Currie utilities construction status.","search_term":"940 Lacers Way Currie NC listing septic electric Active foreclosure basement"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm 7711 Hallsboro Whiteville septic electric Active.","search_term":"7711 Hallsboro Road S Whiteville NC 100613644 septic electric basement"}
- namespace: cursor
- toolName: WebSearch
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\skills-cursor\.kits\cursor-pages\canvas\SKILL.md
- limit: 80
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\canvases\ozark-one-hour.canvas.tsx
- limit: 80

### Turn 34 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [5882 Croomsbridge Rd, Burgaw, NC 28425](https://www.compass.com/homedetails/5882-Croomsbridge-Rd-Burgaw-NC-28425/IWNTU_pid/)
2. [5882 Croomsbridge Rd, Burgaw, NC 28425 - Movoto](https://www.movoto.com/burgaw-nc/5882-croomsbridge-rd-burgaw-nc-28425/pid_vmk7its4jh/)
3. [5882 Croomsbridge Rd, Burgaw, NC 28425 - MLS 100535470 - Coldwell Banker](https://www.coldwellbankerhomes.com/carolinas/5882-croomsbridge-rd/pid_71220788/)
4. [5882 Croomsbridge Rd Burgaw, NC 28425 | MLS 100535470](https://www.krisweaver.com/property-search/detail/457/100535470/5882-croomsbridge-rd-burgaw-nc-28425/)
5. [5882 Croomsbridge Rd, Burgaw, NC 28425 | MLS# 100535470 | Houzeo](https://www.houzeo.com/homes/5882-croomsbridge-rd-burgaw-nc-28425/hzid_38f637c4)

Synthesis:
5882 Croomsbridge Road is a 1955 stick-built, wood-frame single-family home—not manufactured—with a septic tank and well. It is 1,580 sq. ft., 3 bedrooms, 1.5 baths, on 2.81 acres. The MLS 100535470 listing expired in October 2026, so it is no longer active. [1][2]

Highlights:
<result id="1">
<title>5882 Croomsbridge Rd, Burgaw, NC 28425</title>
<url>https://www.compass.com/homedetails/5882-Croomsbridge-Rd-Burgaw-NC-28425/IWNTU_pid/</url>
<content>## Property History for 5882 Croomsbridge Road

| Date | Event & Source | Price | Appreciation |
| --- | --- | --- | --- |
| Oct 1, 2026 | Expired Hive MLS #100535470 | $245,000 | — |
| Nov 4, 2025 | Price Change Hive MLS #100535470 | $250,000 | — |
| Nov 4, 2025 | Listed (Active) Hive MLS #100535470 | $245,000 | — |
| Oct 20, 2025 | Active Under Contract Hive MLS #100535470 | — | — |
| Oct 10, 2025 | Listed (Active) Hive MLS #100535470 | $250,000 | — |
| Sep 10, 2024 | Sold (Public Record) Public Record #1540583915 | $125,000 | — |</content>
</result>

<result id="2">
<title>5882 Croomsbridge Rd, Burgaw, NC 28425 - Movoto</title>
<url>https://www.movoto.com/burgaw-nc/5882-croomsbridge-rd-burgaw-nc-28425/pid_vmk7its4jh/</url>
<content>## Property history for 5882 Croomsbridge Rd 

- — Off Market

— 
- Oct 2026
- Oct 2, 2026 Expired

— 
- May 6, 2026 Price Change

$245,000 (-2.0%)
- Nov 4, 2025 Listed

$250,000 
- Oct 20, 2025 Active

— 
- Oct 10, 2025 Listed

$250,000 (+100.0%)
- Sep</content>
</result>

<result id="3">
<title>5882 Croomsbridge Rd, Burgaw, NC 28425 - MLS 100535470 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/carolinas/5882-croomsbridge-rd/pid_71220788/</url>
<content>5882 Croomsbridge Rd, Burgaw, NC 28425 - MLS 100535470 - Coldwell Banker

# 5882 Croomsbridge Rd Burgaw, NC 28425

 $245,000 

- For Sale
- Active
- Single Family
- 3 Beds
- 1 Full Bath
- 1 Partial Bath
- 1,580 Sq. Ft.
- 2.81 Acres

Partially Renovated Home on Nearly 3 Acres - Endless Potential Just Outside Downtown Burgaw! Welcome to 5882 Croomsbridge Road, where country living meets opportunity. Situated on 2.88 acres of open land, this partially renovated home offers privacy, space, and the chance to complete a project with tremendous upside--all within a short drive of Downtown Burgaw. Inside, you'll find a bright, open-concept layout featuring updated flooring, fresh paint, and a remodeled kitchen already underway. Significant improvements have been made, but the home is not yet move-in ready and still requires additional work and finishing touches, making it an ideal opportunity for investors, flippers, or buyers looking to customize a home to their vision. Outside, the nearly 3-acre property provides plenty of room for a garden, workshop, barn, recreational space, or simply enjoying the peace and privacy of country living. If you're searching for a property with acreage, potential, and the opportunity to add value, this could be the perfect fit. Bring your vision and finish what's been started at 5882 Croomsbridge Road!

### General

- Price: $245,000
- Taxes: $1,387 (2023)
- Status: Active
- Type: Single Family
- Source: 2253
- MLS ID: 100535470
- Updated: 6/6/2026
- Added to Site: 265 day(s) ago

### Interior

- Number of Rooms: 7
- Interior Features: None
- Furnishings: Unfurnished
- Flooring: LVT/LVP

#### Bathrooms

- Total Bathrooms: 2
- Full Bathrooms: 1
- Half Bathrooms: 1

#### Bedrooms

- Total Bedrooms: 3
- Primary Bedroom: Primary Living Area

### Exterior

- Porch/Patio/Deck: Porch

### Parking

- Parking Features: On Site

### Location

- County: Pender
- Subdivision: Not In Subdivision 
- Driving Directions: Turn left onto US-117 S, Sharp left onto Croomsbridge Rd, Destination will be on the right

### School Information

...

### Heating & Cooling

- Air Conditioning: Yes
- Cooling Type: Central Air
- Heating Type: Electric, Heat Pump

### Utilities

- Sewer: Septic Tank
- Water: Well
- Utility Description: None

### Structural Information

- Structure Type: Wood Frame, Stick Built
- Construction: Vinyl Siding, Wood Frame
- Basement Desc.: None
- Roof: Architectural Shingle
- Entry Floor Number: 1
- Stories/Levels: 1
- Square Feet: 1,580
- Year Built: 1955

### Lot Features

- Lot Size (Acres): 2.81
- Lot Size (Sq. Ft.): 122,404
- Lot Dimensions: 0 x 0 x 0 x 0
- Frontage: City Street, State Road
- Zoning: FA
- Fencing (Description): None

### Financial Considerations

- For Sale: Yes
- Price Per Sq. Ft.: $155.06
- Assessment Amount: $126,376
- Tax Amount: $1,387.93
- Tax Year: 2023
- Terms: Cash, Conventional

### Disclosures and Reports

- Special Conditions: Standard
- Legal Description: ABOUT 1 MILE FROM 53 HOME
- Property ID: 3341-88-3545-0000

Listed by Keller Williams Innovate-Wilmington, Claire S Parker</content>
</result>

<result id="4">
<title>5882 Croomsbridge Rd Burgaw, NC 28425 | MLS 100535470</title>
<url>https://www.krisweaver.com/property-search/detail/457/100535470/5882-croomsbridge-rd-burgaw-nc-28425/</url>
<content>5882 Croomsbridge Rd Burgaw, NC 28425 | MLS 100535470

 5882 Croomsbridge Rd Burgaw, NC 28425

...

For more information on this listing, contact us at: (757) 340-5555 (+17573405555) 

 Active 

 $250,000 

# 5882 Croomsbridge Rd Burgaw, NC 28425 

 Single Family Residence Property Type 

 3 Beds 

 1 Full 1 Half Baths 

 1,580 Sq. Ft. 

 1955 Year Built 

 Pender County 

 Renovated Home on Nearly 3 Acres - Just Outside of Downtown Burgaw! Welcome to 5882 Croomsbridge Road, where country charm can be yours! This remodeled home is nestled on 2.88 acres of open land, offering privacy, space, and endless possibilities all within a quick commute to the heart of Downtown Burgaw.

...

### Architecture 

 Bedrooms 3 

 Bathrooms 1 Full / 1 Half 

 Year Built 1955 

 Stories 1 

 Construction Materials Vinyl Siding 

 Structure Type Wood Frame 

 Levels One 

 New Construction No 

 Roof Architectural Shingle 

 Foundation Raised, Crawl Space 

### Features / Amenities 

 Flooring LVT/LVP

...

Patio And Porch Porch

...

Heating Electric, Heat Pump 

 Heating System Fuel Source Electric 

 Water Heater Electric 

 Total Rooms 7 

### Property Features 

 Lot Size 2.81 Acres 

 Lot Dimensions 0 x 0 x 0 x 0 

 Sewer Septic Tank 

 Water Well 

 Road Frontage City Street, State Road 

 Zoning FA 

 Directions Turn left onto US-117 S, Sharp left onto Croomsbridge Rd, Destination will be on the right</content>
</result>

<result id="5">
<title>5882 Croomsbridge Rd, Burgaw, NC 28425 | MLS# 100535470 | Houzeo</title>
<url>https://www.houzeo.com/homes/5882-croomsbridge-rd-burgaw-nc-28425/hzid_38f637c4</url>
<content>5882 Croomsbridge Rd, Burgaw, NC 28425 | MLS# 100535470 | Houzeo

For Sale

...

$250,000

- 3 Beds
- 2 Baths 

1 full bath + 1 half bath
- 1,580 sqft 

# 5882 Croomsbridge Rd, Burgaw, NC 28425

## $250,000

- Single Family Residence
- Built in 1955
- $-- HOA
- 2.81 acres lot
- $158/sq.ft

...

- Houzeo last checked: 2 Hours ago
- Listing updated: March 2, 2026 at 1:02 am
- Listing Provided by: Claire S Parker (336) 380-5726 DRE #338482 | Keller Williams Innovate-Wilmington (910) 777-2200
- Source: Hive MLS-NC | MLS#: 100535470 

## Property Details

- #### Status

Active
- #### Type

Single Family Residence
- #### No. of Stories

1
- #### County

Pender County
- #### City

Burgaw
- #### Neighborhood

--
- #### Year Built

1955
- #### HOA Fees

-
- #### Finished Area

1,580 sqft
- #### Lot Size

2.81 acres lot
- #### Basement Area

- sqft
- #### MLS Name

Hive MLS
- #### MLS Number

100535470
- #### MLS Status

Active
- #### Days on Market

161</content>
</result>
---


### Turn 35 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [940 Lacers Way, Currie, NC 28435 (MLS #100607010) :: Coldwell Banker Sea Coast Advantage](https://www.homescb.com/homes/940-Lacers-Way/Currie/NC/28435/181647577/)
2. [940 Lacers Way, Currie, NC, 28435 | MLS 100607010 | CapCenter](https://www.capcenter.com/homes/real-estate/940-lacers-way-currie-nc-28435)
3. [940 Lacers Way, Currie, NC 28435](https://pope-realestate.com/idx/940-Lacers-Way-Currie-NC-28435-mls_30462465/)
4. [940 Lacers Way, Currie, NC 28435 - MLS# 100607010 - Coldwell Banker](https://www.coldwellbanker.com/nc/currie/940-lacers-way/lid-P00800000HI5BAdoLFoDE2G4dKlWMuKyOcVdjqkr)
5. [940 Lacers Way, Currie, NC 28435 | MLS# 100607010 Blue Heron Ranch | ez Home Search](https://www.ezhomesearch.com/propertydetails/us/nc/currie/940-lacers-way-28435/100607010/)

Synthesis:
940 Lacers Way is an active bank-owned foreclosure listed at $273,000, with 2 beds, 2 full/2 half baths, 1,787 sq ft, and 5.93 acres. It uses a septic tank and electric heat-pump heating with central air. The home is elevated on pilings and has no basement. [1][2][3]

Highlights:
<result id="1">
<title>940 Lacers Way, Currie, NC 28435 (MLS #100607010) :: Coldwell Banker Sea Coast Advantage</title>
<url>https://www.homescb.com/homes/940-Lacers-Way/Currie/NC/28435/181647577/</url>
<content>940 Lacers Way, Currie, NC 28435 (MLS #100607010) :: Coldwell Banker Sea Coast Advantage

# 940 Lacers Way 

 Currie, NC 28435 

- $273,000
- STATUS: Active 
- ON SITE: 43 Days 
- MLS #: 100607010

 Foreclosure 

 UPDATED: 27 min ago 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

## Description

Reduced $14,000!! 940 Lacers Way, Currie, NC | $273,000 Escape to a place where nature sets the pace! Tucked away on 5.93 private acres surrounded by wetlands, pond views and abundant wildlife, this custom home offers the peaceful retreat you've been searching for. Start your mornings on the incredible 10x49 wraparound screened porch with beautiful wood ceilings, listening to the frogs, ducks and birds while enjoying your coffee. Elevated on pilings, the home features an open living, dining and kitchen design perfect for entertaining, with granite countertops, stainless steel appliances and an island bar. Both bedrooms are spacious, while the upper-level suite offers a large sitting area, walk-in closet and private bath--making it an ideal primary retreat. Park underneath the home and enjoy additional storage from the outbuilding. Private, secluded and full of character! Bank-owned foreclosure being sold in its current AS-IS condition.

 $273,000 

- 2

BEDS
- 5.93

ACRES
- 2

BATHS
- 2

1/2 BATHS
- 1,787 

SQFT
- $153

$/SQFT

Neighborhood: Blue Heron Ranch 

Type: Single-Family Home

Built: 2006

County: Pender 

Area: Currie

...

Bank-owned foreclosure being sold in its current AS-IS condition.

- ### Exterior Features

| Attached Carport Spaces | 2 |
| --- | --- |
| Attached Garage Spaces | 0 |
| Attached Garage YN | No |
| Carport Spaces | 2 |
| Construction Materials | Fiber Cement Wood Frame |
| Detached Garage Spaces | 0 |
| Entry Level | 1 |

...

| Roof | Metal |

...

- ### Interior Features

| Building Area Total | 1787 |
| --- | --- |
| Cooling | Central Air |
| Cooling YN | Yes |
| Dining Room Type | Combination |
| Fireplace YN | No |
| Heating | Electric Heat Pump |
| Heating System Fuel Source | Electric |
| Heating YN | Yes |
| Interior Features | Master Downstairs Walk-in Closet(s) High Ceilings Ceiling Fan(s) Walk-in Shower Walk-In Closet(s) |
| Levels | Two |
| Primary Bedroom Level | Primary Living Area |
| Rooms | Master Bedroom (First Level) Living Room (First Level) Den (Second Level) Dining Room (First Level) Kitchen (First Level) Master Bedroom (Second Level) |
| Rooms Total | 6 |
| Security Features | Smoke Detector(s) |
- ### Property Features

| Association Amenities | Waterfront Community Comm Garden Maintenance Roads |
| --- | --- |
| Association Fee | 350 |
| Association YN | Yes |
| Cobra Zone YN | Yes |
| Federal Flood Insurance Available YN | Yes |
| Frontage Type | Pond Front |
| In City Limits YN | No |
| Island Or Mainland | Mainland |
| Listing Terms | Cash Conventional FHA VA Loan |
| Lot Features | Water Access Comm |
| Lot Number | 15 |
| New Construction YN | No |
| Property Sub Type | Single Family Residence |
| Road Frontage Type | Private Road |
| Secondary Subdivision | N/A |
| Sewer Provider | Septic Tank |
| Special Listing Conditions | Real Estate Owned |
| Tax Amount | 1939.43 |
| Tax Year | 2025 |
| Utilities | See Remarks |
| Waterfront Features | Water Access Comm |
| Waterfront YN | Yes |
| Zoning | RA |

### Listing History

| Date | Days Ago | Event | New Price |
| --- | --- | --- | --- |
| Nov 2, 2026 | 10 days ago | Price Reduced : $-14,500 (-5.04%) | $273,000 |
| Sep 29, 2026 | 43 days ago | New on market | $287,500 |

...

The data relating to real estate on this web site comes in part from the Internet Data Exchange program of Hive MLS LLC, and is updated as of 2026-11-12T11:39:29.48. All information is deemed reliable but not guaranteed and should be independently verified. All properties are subject to prior sale, change, or withdrawal.

...

Mainland Mainland Listing Terms CashConventionalFHAVA Loan</content>
</result>

<result id="2">
<title>940 Lacers Way, Currie, NC, 28435 | MLS 100607010 | CapCenter</title>
<url>https://www.capcenter.com/homes/real-estate/940-lacers-way-currie-nc-28435</url>
<content>Active

...

# 940 Lacers Way

Currie, NC, 28435

$273,000

- 2 beds
- 3 baths
- 1,787 sq ft
- 5.93 acres
- 2006 year built
- $29 HOA / mo
- 50 days on market

...

## About this home

- First-floor primary
- Walk-in closet
- Central air

Reduced $14,000!! 940 Lacers Way, Currie, NC | $273,000 Escape to a place where nature sets the pace! Tucked away on 5.93 private acres surrounded by wetlands, pond views and abundant wildlife, this custom home offers the peaceful retreat you've been searching for. Start your mornings on the incredible 10x49 wraparound screened porch with beautiful wood ceilings, listening to the frogs, ducks and birds while enjoying your coffee. Elevated on pilings, the home features an open living, dining and kitchen design perfect for entertaining, with granite countertops, stainless steel appliances and an island bar. Both bedrooms are spacious, while the upper-level suite offers a large sitting area, walk-in closet and private bath--making it an ideal primary retreat. Park underneath the home and enjoy additional storage from the outbuilding. Private, secluded and full of character! Bank-owned foreclosure being sold in its current AS-IS condition.

## Location

...

## Property details

Important details

Status

Active

Date listed

9/29/2026

Time on Market

50 days

Property Type

Single Family Residence

List Price

$273,000

Price/Sq. Ft

$153

Living area

1,787 sq. feet

Lot Size

5.93 acres

Year Built

2006

County

Pender

Community

Blue Heron Ranch

HOA

$350/Annually

Interior details

Bathrooms

2 Full, 2 Half

Heating

Electric, Heat Pump

Cooling

Central Air

Rooms

6 Total, 2 Bedrooms

Interior Features

Master Downstairs, Walk-In Closet(s), High Ceilings, Ceiling Fan(s)

Building & lot

### Building

Stories

1

Living Area

1,787 sq ft

Property Type

Single Family Residence

Year Built

2006

Roof

Metal

Construction

Fiber Cement, Frame

### Lot Info

Lot Size

5.93 acres

Lot Size (Sq Ft)

258,311 sq ft

Parcel Number

2265-63-8252-0000

...

### Utilities

Sewer

Septic Tank

### Neighborhood

Subdivision

Blue Heron Ranch

HOA

$350/Annually

Zoning

RA

...

## Listing information

Listing Details

Service

Full Service

MLS System

HiveMLS

MLS ID

100607010

MLS Status

Active

Listed by: Nautical Waves Realty, LLC</content>
</result>

<result id="3">
<title>940 Lacers Way, Currie, NC 28435</title>
<url>https://pope-realestate.com/idx/940-Lacers-Way-Currie-NC-28435-mls_30462465/</url>
<content># 940 Lacers Way, Currie, NC 28435 (MLS# 30462465)

$230,000

940 Lacers Way Currie, NC 28435 MLS# 30462465 Status: Closed 2 beds | 3 baths | 1901 sqft 

 

 Property Description Escape into the woods. Your private 5.93 acre wooded estate has Moores Creek and pond access. ... 9 foot ceilings. Hickory wood floors downstairs and pine upstairs.

...

Contract Info

Sub-Type: Single Family Residence Construction Type: Stick Built

Status: Closed Marketing Start Date: 2011-04-20

Auction: No Listing Price: 239900

Current Price: $230,000 List Price/SqFt: 126.19

...

Status Change Info

Under Contract Date: 2012-02-14 Sold Price: $230,000

Sold Date: 2012-03-23

Current Service Providers

Electric Provider: Four County Electric Sewer Provider: Existing Septic System

Water Provider: Existing Well

...

Property Features

Frontage Type: Pond Front

Attic: Floored - Partial

Basement: None

Construction: Wood Frame

Foundation: Pilings

...

Lot Water Features: Deeded Water Rights; Water Access Comm

Heating System Fuel Source: Electric

Sewer: Septic Tank

Water Source: Well

...

Last Updated: September - 19 - 2024</content>
</result>

<result id="4">
<title>940 Lacers Way, Currie, NC 28435 - MLS# 100607010 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/nc/currie/940-lacers-way/lid-P00800000HI5BAdoLFoDE2G4dKlWMuKyOcVdjqkr</url>
<content>940 Lacers Way, 

Currie, NC 28435

# $287,500

# 2

Beds

# 4

Baths

# 1,787

Sq Ft

# Single Family

Active

Listed by

Michael D Byrd

Nautical Waves Realty, LLC.

Last updated:

November 1, 2026, 02:49 PM

MLS#

Source:

NC CCAR

# About This Home

940 Lacers Way

940 Lacers Way, Currie, NC | $287,500 Escape to a place where nature sets the pace! Tucked away on 5.93 private acres surrounded by wetlands, pond views and abundant wildlife, this custom home offers the peaceful retreat you've been searching for. Start your mornings on the incredible 10x49 wraparound screened porch with beautiful wood ceilings, listening to the frogs, ducks and birds while enjoying your coffee. Elevated on pilings, the home features an open living, dining and kitchen design perfect for entertaining, with granite countertops, stainless steel appliances and an island bar. Both bedrooms are spacious, while the upper-level suite offers a large sitting area, walk-in closet and private bath--making it an ideal primary retreat. Park underneath the home and enjoy additional storage from the outbuilding. Private, secluded and full of character! Bank-owned foreclosure being sold in its current AS-IS condition.</content>
</result>

<result id="5">
<title>940 Lacers Way, Currie, NC 28435 | MLS# 100607010 Blue Heron Ranch | ez Home Search</title>
<url>https://www.ezhomesearch.com/propertydetails/us/nc/currie/940-lacers-way-28435/100607010/</url>
<content># 940 Lacers Way , Currie, NC 28435 

: 2
beds

: 2 full · 2 half 
baths

: 1,787 
sqft

: 2006
year built

Status:
: Active 

Neighborhood: 
: Blue Heron Ranch

County: 
: Pender

Listed By:
: Michael D Byrd - Nautical Waves Realty, LLC 

Sponsoring Broker: Christine Eisenberg, Continental Real Estate Group, Inc

...

Park underneath the home and enjoy additional storage from the outbuilding. Private, secluded and full of character! Bank-owned foreclosure being sold in its current AS-IS condition.

...

## Architecture, Features & Amenities 

- Bedrooms
: 2
- Bathrooms
: 2 full · 2 half
- Year Built
: 2006
- Stories
: 1.0
- Construction Materials
: Frame, Fiber Cement
- Foundation
: Pillar/Post/Pier, Other
- Parking Features
: On Site, Unpaved
- Living Area
: 1787.0
- Interior Features
: Ceiling Fan(s), Walk-In Closet(s), Master Downstairs, High Ceilings
- Exterior Features
: None
- Patio And Porch
: Deck, Porch, Screened
- Security Features
: Smoke Detector(s)
- Cooling
: Central Air
- Heating
: Electric, Heat Pump

...

: Pond
- Utilities
: See Remarks</content>
</result>
---


### Turn 36 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [7711 Hallsboro Road S, Whiteville, NC 28472 (MLS #100613644) :: Coldwell Banker Sea Coast Advantage](https://www.homescb.com/homes/7711-Hallsboro-Road-S/Whiteville/NC/28472/183248270/)
2. [7711 Hallsboro Road S, Whiteville, NC 28472 | MLS 100613644 | Listing Information | Berkshire Hathaway HomeServices Carolina Premier Properties | Berkshire Hathaway HomeServices Carolina Premier Properties](https://global.bhhs.com/homes-for-sale/7711-Hallsboro-Road-S-Whiteville-NC-28472-441597119)
3. [Due Diligence for Residential Buyers - Print Brochure](https://www.ncrec.gov/Brochures/Print/DueDiligencePrint.pdf)
4. [NCREC Bulletins  – Inspections: Varied Tests, Verifications, Property Evaluations Offer Many Choices for Prospective Homebuyers](https://bulletins.ncrec.gov/inspections-varied-tests-verifications-property-evaluations-offer-many-choices-for-prospective-homebuyers/)
5. [7711 Hallsboro Road S, Whiteville, NC, 28472 | MLS 100613644 | CapCenter](https://www.capcenter.com/homes/real-estate/7711-hallsboro-road-s-whiteville-nc-28472)

Synthesis:
7711 Hallsboro Road S has a septic tank, private water, and electric forced-air heat-pump heating/cooling; it has a crawl space, not a basement. [1][2] Because it is a foreclosure, have a septic inspection and verify the septic permit supports two bedrooms before closing. [3][4]

Highlights:
<result id="1">
<title>7711 Hallsboro Road S, Whiteville, NC 28472 (MLS #100613644) :: Coldwell Banker Sea Coast Advantage</title>
<url>https://www.homescb.com/homes/7711-Hallsboro-Road-S/Whiteville/NC/28472/183248270/</url>
<content>7711 Hallsboro Road S, Whiteville, NC 28472 (MLS #100613644) :: Coldwell Banker Sea Coast Advantage

# 7711 Hallsboro Road S 

 Whiteville, NC 28472 

- $95,000
- STATUS: Active 
- ON SITE: 12 Days 
- MLS #: 100613644

 Foreclosure 

 UPDATED: 35 min ago 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

## Description

Affordable housing does exist. Take advantage of this older brick ranch home just outside of Whiteville. This smaller 2 bedroom 1 bathroom home would be a perfect start home or an opportunity to downsize. Enjoy this low maintenance home in a quiet, rural setting off of Hallsboro Rd. Take advantage before this opportunity slips away. Offers will be reviewed after the property has been exposed on the MLS for 7 calendar days

 $95,000 

- 2

BEDS
- 1.27

ACRES
- 1

BATHS
- 0

1/2 BATHS
- 960 

SQFT
- $99

$/SQFT

Neighborhood: Not In Subdivision 

Type: Single-Family Home

Built: 1975

County: Columbus 

Area: Whiteville

...

- ### Exterior Features

...

| Foundation Details | Brick/Mortar Crawl Space |

...

- ### Interior Features

| Accessibility Features | Accessible Approach with Ramp |
| --- | --- |
| Appliances | Vented Exhaust Fan Refrigerator Electric Range |
| Basement | Crawl Space |
| Building Area Total | 960 |
| Cooling | Central Air Heat Pump |
| Cooling YN | Yes |
| Dining Room Type | Kitchen2 |
| Fireplace YN | No |
| Flooring | Carpet Laminate Tile |
| Heating | Heat Pump Electric Forced Air |
| Heating System Fuel Source | Electric |
| Heating YN | Yes |
| Interior Features | Blinds/Shades |
| Laundry Features | Dryer Hookup Washer Hookup In Kitchen |
| Levels | One |
| Primary Bedroom Level | Primary Living Area |
| Rooms | Living Room (First Level) Bedroom 2 (First Level) Master Bedroom (First Level) Kitchen (First Level) |
| Rooms Total | 4 |
| Water Heater | Electric |
- ### Property Features

| Association YN | No |
| --- | --- |
| Frontage Type | See Remarks |
| In City Limits YN | No |
| Island Or Mainland | Mainland |
| Listing Terms | Cash Conventional FHA USDA Loan VA Loan |
| New Construction YN | No |
| Property Sub Type | Single Family Residence |
| Road Frontage Type | Maintained City Street State Road Paved |
| Road Surface Type | Paved |
| Secondary Subdivision | N/A |
| Sewer Provider | Septic Tank |
| Special Listing Conditions | In Foreclosure |
| Tax Amount | 525.71 |
| Tax Year | 2026 |
| Utilities | Cable Available Private |
| Water Source | Private |
| Waterfront YN | No |
| Zoning | Residential |

...

Listing Address 

7711 Hallsboro Road S, Whiteville, NC, 28472

...

The data relating to real estate on this web site comes in part from the Internet Data Exchange program of Hive MLS LLC, and is updated as of 2026-11-12T14:44:48.91. All information is deemed reliable but not guaranteed and should be independently verified. All properties are subject to prior sale, change, or withdrawal.

...

Accessibility Features Accessible Approach with Ramp Appliances Vented Exhaust FanRefrigeratorElectric Range Basement Crawl Space Building Area Total ... 6 ... Pump ... YN ... L ... Heating ... Electric ... Electric Heating YN Yes

...

A Sewer Provider Septic Tank</content>
</result>

<result id="2">
<title>7711 Hallsboro Road S, Whiteville, NC 28472 | MLS 100613644 | Listing Information | Berkshire Hathaway HomeServices Carolina Premier Properties | Berkshire Hathaway HomeServices Carolina Premier Properties</title>
<url>https://global.bhhs.com/homes-for-sale/7711-Hallsboro-Road-S-Whiteville-NC-28472-441597119</url>
<content>FOR SALE $ 95,000 

# 7711 Hallsboro Road S Whiteville, NC 28472 

 Single Family Residential

 2 Beds 

 1 Baths 

 960 Sq. Ft. 

 1.27 Acres Lot 

 

See All 13 Photos

 Courtesy: Shawn Bowman - SKB Global Enterprises, Inc. 

#### Description for 7711 Hallsboro Road S Whiteville, NC 28472 

Affordable housing does exist. Take advantage of this older brick ranch home just outside of Whiteville. This smaller 2 bedroom 1 bathroom home would be a perfect start home or an opportunity to downsize. Enjoy this low maintenance home in a quiet, rural setting off of Hallsboro Rd. Take advantage before this opportunity slips away. Offers will be reviewed after the property has been exposed on the MLS for 7 calendar days

#### Property Details 

 MLS# 100613644 Property Type Single Family, 1 Story Bedrooms 2 County Columbus Bathrooms 1 Full Year Built 1975 

 Lot Size 1.27 Acres 

 Water Private Water Stories 1 Construction Brick, Frame Sewer Septic Tank 

 Living Area 960 Sq. Ft. 

 Total Rooms 4 Garage Yes - 1 space Carport: Yes - 1 space Development Not In Subdivision Available Utilities Cable Available Other Utilities Cable Available 

School Information

 District Columbus County Schools Elementary Hallsboro / Artesia Elementary Middle Hallsboro High Whiteville 

 Bathrooms 

 Full Baths: 1 Bathrooms Total: 1

 Detailed Room Information 

Laundry
: Washer Hookup, In Kitchen

Kitchen
: Vented Exhaust Fan, Electric Range, Refrigerator

 Interior Features 

Appliances
: Vented Exhaust Fan, Refrigerator, Electric Range

Flooring
: Tile, Laminate, Carpet

Cooling
: Central Air, Heat Pump

Heating
: Electric Heating. Heat Pump, Forced Air.

Plumbing
: Electric Water Heater

Basement
: Crawl Space

Doors/Windows
: Window Coverings

Accessibility
: Ramps. Accessible Approach with Ramp.

 Exterior / Lot Features 

Parking
: 1 Garage Spaces. 1 Carport Spaces. 1 Parking Spaces. Covered, Concrete, Paved, Attached Garage Carport.

...

assessments $70,500 In Foreclosure</content>
</result>

<result id="3">
<title>Due Diligence for Residential Buyers - Print Brochure</title>
<url>https://www.ncrec.gov/Brochures/Print/DueDiligencePrint.pdf</url>
<content>## Questions and Answers on: DUE DILIGENCE FOR RESIDENTIAL BUYERS

...

Wells and Sewage Disposal Systems If you are buying a property with a well and/or a septic system (not city water or sewer), have the well and/or septic system inspected prior to the end of the due diligence period. A well inspection and separate water quality test will determine whether there is an adequate amount of water and water pressure and if there are any harmful contaminants (i.e. bacteria, heavy metals, pesticides, etc.) in the water. An examination of the septic system should determine if it is adequate to support the number of bedrooms in the property and is performing properly. Repairs to these systems can be very expensive. Be sure to review a copy of the septic permit to confirm that the number of bedrooms specified on the permit meets or exceeds the actual number of bedrooms in the house. If the property is advertised as having "city water or city sewer," ask for a copy of the sellers' most recent utility bill and call the city or the utility provider if the bill does not clearly indicate that the property has city water and/or sewer services.

...

### Q: What are some due diligence steps for buying an unimproved lot or land?

A: If the seller (or seller’ broker) indicates that city sewer and/or water services are available, contact the city utilities department to confirm this, preferably in writing. If city sewer service is not available, contact the county’s environmental health department and order a soil evaluation test (aka a “perc” or percolation test) to determine whether the soil can support an onsite septic system for the number of bedrooms you plan to have. There is no way to determine the quantity and quality of available water on the property without drilling a well, but you may ask neighbors about their water quantity and quality, and whether they use water filters.</content>
</result>

<result id="4">
<title>NCREC Bulletins  – Inspections: Varied Tests, Verifications, Property Evaluations Offer Many Choices for Prospective Homebuyers</title>
<url>https://bulletins.ncrec.gov/inspections-varied-tests-verifications-property-evaluations-offer-many-choices-for-prospective-homebuyers/</url>
<content>#### Inspections: Varied Tests, Verifications, Property Evaluations Offer Many Choices for Prospective Homebuyers

- Bulletin 2015-V46-1

By Stephen L. Fussell, Senior Consumer Protection Officer

The following is a list of inspections and verification measures that a prospective homebuyer should consider. Some lenders require certain inspections. However, even if a lender does not require a particular inspection or test, buyers should consider the following in order to protect their long-term interests. Declining an inspection in an effort to save money may cost the buyer much more than the cost of the inspection in the long run. This list is not exhaustive, but is intended to cover the most common inspections and verifications utilized by buyers.

...

It is a visual inspection and is not exhaustive (i.e. it may not detect hidden defects). It does not provide a guarantee that defects will not arise in the future. Even buyers of newly-constructed homes should have home inspections. A residential home inspector must be licensed. Buyers should pay close attention to any

...

Moisture (crawl space, basement, roof leak, plumbing leak) – Moisture is a home’s worst enemy. It promotes wood decay, mold and wood-destroying insects. Any evidence of moisture in a crawlspace or basement or stains on ceilings should lead to further examination.

...

Septic systems – Check the septic permit for the specified number of bedrooms to make sure it meets or exceeds the advertised number of bedrooms and to locate the septic system on the property. If the area in which the septic system is located is wet or smells like sewage, the buyer should contact either the county environmental health department or a septic contractor to evaluate.

...

City water/sewer – If a property is advertised as having “city water/sewer,” it would be wise to contact the local utility provider(s) to confirm that the property is connected to city water and sewer services.</content>
</result>

<result id="5">
<title>7711 Hallsboro Road S, Whiteville, NC, 28472 | MLS 100613644 | CapCenter</title>
<url>https://www.capcenter.com/homes/real-estate/7711-hallsboro-road-s-whiteville-nc-28472</url>
<content>7711 Hallsboro Road S, Whiteville, NC, 28472 | MLS 100613644 | CapCenter

...

# 7711 Hallsboro Road S

Whiteville, NC, 28472

$95,000

- 2 beds
- 1 bath
- 960 sq ft
- 1.27 acres
- 1975 year built

...

## Property details

Important details

Status

Active

Date listed

10/31/2026

Time on Market

31 hours

List Price

$95,000

Price/Sq. Ft

$99

Living area

960 sq. feet

Lot Size

1.27 acres

Year Built

1975

County

Columbus

Community

Not In Subdivision

HOA

No

Interior details

Bathrooms

1 Full

Basement

Crawl Space

Heating

Heat Pump, Electric, Forced Air

Cooling

Central Air, Heat Pump

Rooms

2 Bedrooms

Appliances

Vented Exhaust Fan, Refrigerator, Electric Range, Electric Water Heater

Building & lot

### Building

Stories

1

Living Area

960 sq ft

Year Built

1975

Flooring

Carpet, Laminate, Tile

Roof

Shingle

Construction

Brick, Frame

...

### Utilities

Sewer

Septic Tank

Water

Private</content>
</result>
---


### Turn 37 (Function)
[tool_response]
---
name: canvas
description: >-
  A Cursor Canvas is a live React app that the user can open beside the chat.
  You MUST use a canvas when the agent produces a standalone analytical artifact
  — quantitative analyses, billing investigations, security audits, architecture
  reviews, data-heavy content, timelines, charts, tables, interactive
  explorations, repeatable tools, or any response that benefits from visual
  layout. Especially prefer a canvas when presenting results from MCP tools
    10|  (Datadog, Databricks, Linear, Sentry, Slack, etc.) where the data is the
  deliverable — render it in a rich canvas rather than dumping it into a
  markdown table or code block. If you catch yourself about to write a markdown
  table, stop and use a canvas instead. You MUST also read this skill whenever
  you create, edit, or debug any .canvas.tsx file.
metadata:
  surfaces:
    - ide
    - cloud
environments:
    20|  - local
  - cloud
---
A canvas is a single `.canvas.tsx` file the IDE compiles so the user can open it beside the chat. Follow the workflow below in order.

## Workflow

### 1. Decide whether to use a canvas

The trigger is **user intent**, not response shape. Ask: would the user benefit from viewing this output as its **own durable standalone artifact outside the transcript**, separate from the chat? If the output is a means to an end (a drafted message, a code fix, a dashboard in another tool), skip the canvas.
    30|
**Use a canvas when the agent produces new standalone analytical output:**
- Quantitative analyses and metrics breakdowns (e.g. "send 500 requests and tell me how many fail")
- Billing or account investigations that surface structured findings from database queries
- Security audits or architecture reviews with categorized findings
- Cross-system data analyses and overlap reports
- Structured data from MCP tools (Databricks, Datadog, etc.) where a durable standalone artifact is the deliverable
- Financial analyses, margin decompositions, usage trend reports
- Large tables the user wants to revisit or refine

    40|**Do NOT use a canvas when:**
- The user asks for work in a **specific tool** — "create a Datadog dashboard" means give them a Datadog dashboard, not a canvas
- The user has a **specific deliverable** — "draft a support response", "fix this code", "make this PR"
- The user is **working within an existing artifact** — improving an HTML dashboard, editing an existing file
- The user is doing **targeted debugging** or active development, even if structured findings emerge along the way
- An immutable visual output belongs inside the transcript rather than in a durable standalone artifact
- Short factual answers, one-off file edits, or quick clarifying questions
- MCP tools are queried as an **intermediate step** for a different deliverable (e.g. querying Stripe to draft a support reply)

### 2. Write the canvas
    50|
**Location.** Canvases live at `/Users/<user>/.cursor/projects/<workspace>/canvases/<name>.canvas.tsx`. The IDE only detects canvases written directly inside that exact directory — subfolders, alternate extensions, and other locations are not picked up. For a new canvas, always use the write file tool to create the `.canvas.tsx` file at that exact path; do not stop after telling the user the path or showing code in chat. Treat that managed `canvases/` directory as pre-provisioned by Cursor itself: write the canvas file directly there and do **not** spend turns creating the directory with `mkdir` or checking whether it exists before writing. Listing its contents for other purposes (e.g. checking for existing canvases) is fine. If you can't determine the workspace directory from absolute paths already in your environment (terminals, transcripts, recently-viewed files), list `~/.cursor/projects/` rather than guessing. Use a descriptive kebab-case filename ending in `.canvas.tsx`; preserve acronym capitalization and lowercase the rest.

**File rules:**
- Exactly one `.canvas.tsx` file per canvas. Never create helper files, style files, or supporting modules.
- Import **only** from `cursor/canvas`. No relative imports, no npm packages, no Node built-ins.
- Default-export the top-level component.
- Embed all data inline. **No `fetch()`, no network calls.**

**Never render empty states.** A canvas exists to show real content. If a section, chart, table, or component has no data to display, **omit it** — do not render it with placeholder text ("Add header here", "TODO", "Example"), a "No data" message, an empty array, zeroed rows, or an empty chart frame. If the entire canvas would be empty because you don't have the underlying data, do not produce a canvas — tell the user what's missing and ask for it instead.
    60|
**Label every plot.** Charts and tables must be self-describing — a reader looking at the canvas alone should know exactly what they're seeing. For every plot include:
- A title naming the **specific metric** (not "Metrics" — "API error rate by service").
- **Axis labels with units** on both axes (e.g. "Date", "Latency (ms)").
- A **legend** when more than one series is shown, with the exact series names from the source data.
- The **source and time range** in a small caption (e.g. "Source: Datadog · last 7 days"). If a value is a transformation (mean, p95, normalized, smoothed), say so in the label.

**Component discovery:** prefer built-in `cursor/canvas` components over hand-rolled markup. The full public surface (components, hooks, prop types, tokens) is declared in `~/.cursor/skills-cursor/canvas/sdk/index.d.ts` and its sibling `.d.ts` files — read them when you need exact exports, prop shapes, or hook signatures rather than guessing. Referencing an export that does not exist is the most common runtime error.

Apply the Design guidance below as you write, and complete its Pre-delivery self-check before returning the canvas.
    70|
## Design guidance

Be creative. The SDK gives you expressive building blocks — use them in whatever combination best serves the content. But avoid slop: no gradients, no emojis, no box-shadows, no rainbow coloring. Cursor canvases are flat, minimal, and purposeful.

### Visual hierarchy

Not everything deserves equal treatment. Primary content gets more space, larger headings, and accent color. Supporting content stays compact. Squint test: blur your eyes — can you tell what matters?

**Color.** All colors from `useHostTheme()` tokens — read its JSDoc in the SDK declarations for the return shape and usage pattern. No hardcoded hex. Use accent color deliberately, not on everything.
    80|
... 34 lines not shown ...

### Turn 38 (Function)
[tool_response]
Error: File not found

### Turn 39 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm whether 70 Tracys Trail is an Active stick-built house on 2 acres.","search_term":"70 Tracys Trail Whiteville NC 28472 MLS Active 2 acres 2026"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find remaining stick-built over-1-acre houses near Wallace and Atkinson.","search_term":"Atkinson Watha Teachey Wallace NC house for sale 1.5 acres brick ranch under $289000 septic"}
- namespace: cursor
- toolName: WebSearch
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\skills-cursor\canvas\sdk\index.d.ts
- limit: 80
[tool_request: Glob]
- glob_pattern: *.canvas.tsx
- target_directory: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases

### Turn 40 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [TRACYS TRL - $59,900 - 3BDR - 2BTH - Whiteville NC Foreclosure (Bank Owned) Listing #30164014](https://www.bankownedproperties.org/foreclosure/70-TRACYS-TRL-WHITEVILLE-NC-28472/30164014/)
2. [| Homefinder.com®](https://homefinder.com/realestateandhomes-detail/https:/www.realtor.com/realestateandhomes-detail/70-Tracys-Trl_Whiteville_NC_28472_M64302-09189)
3. [1 Near 70 Tracys Trl, Whiteville, NC 28472 - See Est. Value, Schools & More](https://www.trulia.com/home/1-near-70-whiteville-nc-28472-451130172)
4. [32 TRACYS TRL , WHITEVILLE, NC, 28472 | RealtyStore.com](https://www.realtystore.com/foreclosure-property/32-tracys-trl-whiteville-north-carolina-28472-resale-(mls)/zip-28472/1074169968.htm)
5. [Real Estate Listings](https://hivemls.com/properties)

Synthesis:
No current active MLS listing for 70 Tracys Trail, Whiteville, NC 28472, with 2 acres appears in the provided results. The available record identifies a 3-bedroom, 2-bath, 1,456-sq-ft home built in 2011, listed as a bank-owned foreclosure at $59,900 [1].

Highlights:
<result id="1">
<title>TRACYS TRL - $59,900 - 3BDR - 2BTH - Whiteville NC Foreclosure (Bank Owned) Listing #30164014</title>
<url>https://www.bankownedproperties.org/foreclosure/70-TRACYS-TRL-WHITEVILLE-NC-28472/30164014/</url>
<content>TRACYS TRL - $59,900 - 3BDR - 2BTH - Whiteville NC Foreclosure (Bank Owned) Listing #30164014 

 

# Whiteville Foreclosure (Bank Owned) Listing

 View Address

$59,900 Call For Availability 

## Property Information

- Bedrooms

 3 
- Bathrooms

 2 
- Sqft

 1,456 
- Age of building

 2011 

## Contact Information

- Listing Agent: View Contact
- Listing Company: View Contact

 Exclusive feature unavailable on any other foreclosure site</content>
</result>

<result id="2">
<title>| Homefinder.com®</title>
<url>https://homefinder.com/realestateandhomes-detail/https:/www.realtor.com/realestateandhomes-detail/70-Tracys-Trl_Whiteville_NC_28472_M64302-09189</url>
<content>| Homefinder.com®

Realtor.com® Real Estate App

314,000+

Open in App

Back

Contact for price

View on map

Compare my home

Contact agentSchedule tour

| Homefinder.com®
...
Search
Contact for price
#
View on map
Compare my home
Contact agentSchedule</content>
</result>

<result id="3">
<title>1 Near 70 Tracys Trl, Whiteville, NC 28472 - See Est. Value, Schools & More</title>
<url>https://www.trulia.com/home/1-near-70-whiteville-nc-28472-451130172</url>
<content>1 Near 70 Tracys Trl, Whiteville, NC 28472 - See Est. Value, Schools & More

1

# 1 Near 70 Tracys Trl Whiteville, NC 28472

(on 0.65 acres)

## Homes for sale near 1 Near 70 Tracys Trl

## Apartments for Rent

## Local Information

- Map
- Schools
- Shop & Eat

## Description

.65 ACRE RESIDENTIAL LOT JUST MINUTES OUTSIDE OF WHITEVILLE. OPPORTUNITY KNOCKS WITH THIS UNDEVELOPED LOT. THIS LEVEL, BUIDABLE LOT IS PERFECT SPOT FOR YOUR NEXT HOME OR INVESTMENT PROJECT. COUNTY WATER IS AVAILABLE , SEPTIC REQUIRED. WITH THE GROWING DEMAND IN THE AREA , THIS ONE WON'T LAST LONG- BRING YOUR BUYERS FAST. 

This property is off market, which means it's not currently listed for sale or rent on Trulia. This may be different from what's available on other websites or public sources. This description is from June 24, 2025

### Home Highlights

...

No Info

...

HOA

None

Price/Sqft

No Info

Listed

180+ days ago

## Home Details for 1 Near 70 Tracys Trl

| Interior Features |
| --- |
| Appliances & Utilities Utilities: Cable Available, Electricity Available, Water Available |
| Gas & Electric No Electric on Property |
| View View: See Remarks |

| Exterior Features |
| --- |
| Exterior Home Features Fencing: None Wooded Area Size: 0.65 Other Structures: None |
| Frontage Waterfront: None Frontage Type: See Remarks Road Frontage: Maintained, City Street, State Road, Paved Road Surface Type: Paved Not on Waterfront |
| Water & Sewer Sewer: None |
| Farm & Range Not Allowed to Raise Horses |
| Surface & Elevation Topography: Undeveloped, Wooded |

| Days on Market |
| --- |
| Cumulative Days on Market: 17 |

| Property Information |
| --- |
| Property Type / Style Property Type: Land Property Subtype: Land |
| Property Information Parcel Number: 80067 |

| Price & Status |
| --- |
| Price List Price: $6,700 |
| Status Change & Dates Off Market Date: Wed May 28 2025 |

| Active Status |
| --- |
| MLS Status: Closed |

| Location |
| --- |
| Direction & Address City: Whiteville Community: Other |
| School Information Elementary School: Other Jr High / Middle School: Central High School: Whiteville |

| HOA |
| --- |
| HOA Fee Frequency (second): Annually Association for this Listing: Brunswick County Association of Realtors No HOA |

| Lot Information |
| --- |
| Lot Area: 0.65 acres |

| Listing Info |
| --- |
| Special Conditions: Standard |

| Offer |
| --- |
| Listing Agreement Type: Exclusive Right To Sell Listing Terms: Will Not Divide, Cash, Conventional |

| Miscellaneous |
| --- |
| Mls Number: 100507052 Above Grade Unfinished Area Units: Square Feet Below Grade Unfinished Area Units: Square Feet Showing Requirements: Call Listing Agent |

| Additional Information |
| --- |
| HOA Amenities: None |

Last check for updates: about 3 hours ago

Listed by Greg D Ward, (910) 840-0590

Southeast Properties Real Estate LLC

Bought with: Greg D Ward, (910) 840-0590, Southeast Properties Real Estate LLC

Originating MLS: Brunswick County Association of Realtors

## Price History for 1 Near 70 Tracys Trl

| Date | Price | Event | Source |
| --- | --- | --- | --- |
| 06/24/2025 | $6,700 | Sold | Hive MLS #100507052 Show Details |
| Recording Date 06/24/2025 County Transfer Tax N/A Total Transfer Tax N/A | | | |
| 05/28/2025 | $6,700 | Pending | Hive MLS #100507052 |
| 05/28/2025 | $6,700 | Contingent | Hive MLS #100507052 |
| 05/12/2025 | $6,700 | Listed For Sale | Hive MLS #100507052 |

...

The data relating to real estate on this web site comes in part from the Internet Data Exchange program of Hive MLS, and is updated as of 2025-10-17 12:20:34 PDT. All information is deemed reliable but not guaranteed and should be independently verified. All properties are subject to prior sale, change, or withdrawal.

...

1 Near 70 Tracys Trl, Whiteville, NC 28472 is a lot/land. This property is not currently available for sale. 1 Near 70 Tracys Trl was last sold on Jun 24, 2025 for $6,700 (0% higher than the asking price of $6,700).</content>
</result>

<result id="4">
<title>32 TRACYS TRL , WHITEVILLE, NC, 28472 | RealtyStore.com</title>
<url>https://www.realtystore.com/foreclosure-property/32-tracys-trl-whiteville-north-carolina-28472-resale-(mls)/zip-28472/1074169968.htm</url>
<content>32 TRACYS TRL , WHITEVILLE, NC, 28472 | RealtyStore.com

- Asking Price $189,500 
- Estimated Value: $ 190,242

- # 32 TRACYS TRL WHITEVILLE, NC 28472 
- 3 Beds 1 Bath 1,162 SqFt
- Single Family Home / Resale (MLS) 

 

 Register to view full details of all properties including foreclosures, Hud Homes and more. View Homes 

 Register to view full details of all properties including foreclosures, Hud Homes and more. View Homes 

##### 32 TRACYS TRL ,WHITEVILLE - $189,500 Asking Price 

- 3 Beds 1 Bath 1,162 SqFt

Features

- Price/sqft: $163 
- Lot Size: 1.08 acres 
- Stories: 1 
- Roof Type: Roll Composition 
- Heating: Electric, Forced Air, Heat Pump, Heating 
- Construction Type: Wood 
- Exterior Walls: Asbestos shingle 

Facts

- Year Built: 01/01/1950 
- Property ID: 1074169968 
- MLS Number: 100526869 
- Parcel Number: 0272.00-10-9541.000 
- Property Type: Single Family Home 
- County: COLUMBUS</content>
</result>

<result id="5">
<title>Real Estate Listings</title>
<url>https://hivemls.com/properties</url>
<content>Status

Status

Status

Active

Coming Soon - No Showings

Pending

Pending with Showings

Done
...
Done

Save Search

38,270 Results

Sort: Date

- Date
- Price

Active$125,000161 Trent Shores Drive, New BernBrought to you by COLDWELL BANKER SEA COAST</content>
</result>
---


### Turn 41 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [3001 S Nc 11 Hwy, Teachey, NC 28464 - MLS 100598147 - Coldwell Banker](https://www.coldwellbankerhomes.com/carolinas/3001-s-nc-11-hwy/pid_73202109/)
2. [3001 S NC 11 Hwy, Teachey, NC 28464 — USDA Eligible](https://usdaproperties.com/property/nc/28464/9281372501/)
3. [280 Cornwallis Road, Teachey, NC 28464](https://teamgale.com/properties/280-cornwallis-road-teachey-nc-28464-100515989)
4. [512 W Westbrook Street, Wallace, NC 28466 | $199,000](https://website.innovateonline.com/homes-for-sale/512-W-Westbrook-Street-Wallace-NC-28466-100613263)
5. [$220,000](https://pattyedwardsrealty.com/home-search/listings/797375096003139722-149-Dobbins-Street)

Synthesis:
The clear match is 3001 S NC 11 Hwy, Teachey: a one-story brick bungalow/ranch on 1.44 acres, with septic, listed at $175,000. It has 2 bedrooms, 1 bath, 1,035 sq ft, a carport, shed, and needs TLC. [1][2] No other active result meets all criteria: the Teachey brick ranch on 1.17 acres sold in 2025 [3], while the Wallace brick ranch is only 0.32 acres [4].

Highlights:
<result id="1">
<title>3001 S Nc 11 Hwy, Teachey, NC 28464 - MLS 100598147 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/carolinas/3001-s-nc-11-hwy/pid_73202109/</url>
<content># 3001 S Nc 11 Hwy Teachey, NC 28464

1/2

View All Photos

 $175,000 Just Listed

- For Sale
- Active
- Single Family
- 2 Beds
- 1 Full Bath
- 1,035 Sq. Ft.
- 1.44 Acres
- Updated 1 day ago

Welcome to the charming town of Teachey! This classic brick bungalow offers a fantastic opportunity to own a peaceful retreat situated on a generous 1.44-acre lot. The home features 2 comfortable bedrooms and 1 full bath, providing a solid foundation for those looking to add their personal touch. With just a little bit of TLC, this property has incredible potential to serve as either a lucrative investment venture or the perfect, cozy starter home for first-time buyers. Step outside to discover the true beauty of the expansive grounds. You can spend your mornings or evenings relaxing under the inviting carport while taking in the serene, sweeping country views that surround the property. The backyard is already equipped with a durable chain-link fence, making it ideal for pets or outdoor activities, and it includes a convenient storage shed to help you easily stow away all your lawn equipment and tools. This home offers a wonderful blend of rural tranquility and functional living space. Within 5 minutes to Interstate 40 making travel time easy to neighboring towns & cities. Do not miss out on this rare find--call today to schedule your private tour and explore the possibilities in person! *Professional Photos and an updated Floor Plan will be uploaded to the listing on 8-24-2026.*

### General

- Price: $175,000
- Taxes: $973 (2025)
- Status: Active
- Type: Single Family
- Source: 2253
- MLS ID: 100598147
- Updated: 8/22/2026
- Added to Site: 3 day(s) ago

### Interior

- Number of Rooms: 4
- Interior Features: Blinds/Shades, Eat-in Kitchen
- Appliances: Built-In Microwave, Refrigerator, Electric

...

- Total Bathrooms: 1

...

### Parking

- Carport Spaces: 1

...

### Location

- County: Duplin
- Subdivision: Not In Subdivision 
- Driving Directions: Take I40 to Teachey exit 384 from Wilmington. Take a right on Hwy 11. Home is on the right.

...

### Heating & Cooling

- Air Conditioning: Yes
- Cooling Type: Central Air, Heat Pump
- Heating Type: Propane, Gas Pack, Heat Pump, Forced Air

### Utilities

- Sewer: Septic Tank
- Water: County Water
- Utility Description: Water Connected

### Structural Information

- Structure Type: Stick Built, See Remarks
- Construction: See Remarks, Brick
- Roof: Metal
- Entry Floor Number: 1
- Square Feet: 1,035
- Year Built: 1966

### Additional Structures

- Other Structures: Shed(s)

### Lot Features

- Lot Size (Acres): 1.44
- Lot Size (Sq. Ft.): 62,726
- Lot Dimensions: irregular
- Frontage: City Street, State Road
- Zoning: R
- Fencing (Description): Chain Link, Partial, Back Yard

### Financial Considerations

- For Sale: Yes
- Price Per Sq. Ft.: $169.08
- Assessment Amount: $132,800
- Tax Amount: $973.2
- Tax Year: 2025
- Terms: Cash, Conventional

...

Date Details Price Change Source

8/21/2026 Listed $175,000 40% MLS

8/07/2025 Sold $125,000 — Public Record</content>
</result>

<result id="2">
<title>3001 S NC 11 Hwy, Teachey, NC 28464 — USDA Eligible</title>
<url>https://usdaproperties.com/property/nc/28464/9281372501/</url>
<content># 3001 S NC 11 Hwy

Teachey, NC 28464

 

$175,000

3001 S NC 11 Hwy, Teachey, NC

✓ USDA Eligible$0 down payment may be available

📅 Listed 2026-08-21

...

2 Bedrooms 1 Bathrooms 1,035 Sq Ft

## About This Property

Welcome to the charming town of Teachey! This classic brick bungalow offers a fantastic opportunity to own a peaceful retreat situated on a generous 1.44-acre lot. The home features 2 comfortable bedrooms and 1 full bath, providing a solid foundation for those looking to add their personal touch. With just a little bit of TLC, this property has incredible potential to serve as either a lucrative investment venture or the perfect, cozy starter home for first-time buyers. ... The backyard is already equipped with a durable chain-link fence, making it ideal for pets or outdoor activities, and it includes a convenient storage shed to help you easily stow away all your lawn equipment and tools.

...

## Property Details

Type
: Single Family
Lot size
: 1.44 acre lot
Price / sq ft
: $169
Stories
: 1
Annual tax
: $973
ZIP code
: 28464

...

### Land Info

- Lot Size Acres: 1.44
- Lot Size Dimensions: irregular
- Lot Size Square Feet: 62726

...

### Building and Construction

- Total Square Feet Living: 1035
- Year Built: 1966
- Building Area Total: 1035
- Building Exterior Type: Brick
- Construction Materials: Brick
- Entry Level: 1
- Foundation Details: Crawl Space
- Levels: One
- Living Area Units: Square Feet
- Property Age: 60
- Roof: Metal
- Levels or Stories: One
- Building Total Stories: 1
- Structure Type: Stick Built
- Total Area Sqft: 1035

### Utilities

- Sewer: Septic Tank
- Water Connected
- Water Source: County Water</content>
</result>

<result id="3">
<title>280 Cornwallis Road, Teachey, NC 28464</title>
<url>https://teamgale.com/properties/280-cornwallis-road-teachey-nc-28464-100515989</url>
<content>### $200,000

# 280 Cornwallis Road, Teachey, NC 28464

- Bedrooms #### 3
- Bathrooms #### 3
- Sq.Ft. #### 2,487

Photos Map Street View

...

Contact Us

## Property Description

This brick ranch home is situated on 1.17 acres, offering both space and tranquility. This property provides room to roam inside and out, with formal areas for entertaining and a large recreation room for endless enjoyment. Step inside and discover a versatile floor plan featuring three bedrooms, two and a half bathrooms, a spacious living room, a cozy family room, and a formal dining area. The updated kitchen is highlighted by granite countertops and stainless steel appliances, ideal for gathering and meal preparation. Hardwood floors and custom built-ins bring character and warmth throughout. The primary suite offers a private retreat with an ensuite bathroom, while the additional bedrooms are sized for comfort. The bright foyer welcomes you into a living room filled with natural light from large windows overlooking the front yard. Adjacent, the dining area provides an inviting space for formal meals, seamlessly flowing into the family room with charming wainscoting details.
For those seeking ample flex space, the expansive recreation room--complete with a wall of windows and a nature-inspired mural--promises endless possibilities for hobbies, home gym, or hosting lively get-togethers. Outside, over an acre of land offers room to garden, relax, and enjoy the North Carolina air. Don't miss your chance to own this inviting home at 280 Cornwallis Rd in Teachey, NC. Schedule your showing today and imagine the possibilities!

## Overview

#### Basic Information

Property Status

Sold

Date Sold

August 8, 2025

Lot Size

1.71 Acres

MLS ID

100515989

Property Type

Residential

Year Built

1970

...

## Features & Amenities

#### Area & Lot

Total Area

2,487 Sq.Ft.

#### Interior & Exterior

Stories

1

Garage Spaces

2.0

Water Source

Public

Utilities

Water Available

Pool

None

Roof

Shingle

Parking

Concrete, Off Street

...

Heat Pump, Electric

...

Range, Dishwasher

Other Interior Features

Master Downstairs, Entrance Foyer, Bookcases, Ceiling Fan(s), Walk-in Shower, Wet Bar

Sewer

Septic Tank

Substructure

Crawl Space

HOA Amenities

...

#### Financial

Sales Price

$200,000</content>
</result>

<result id="4">
<title>512 W Westbrook Street, Wallace, NC 28466 | $199,000</title>
<url>https://website.innovateonline.com/homes-for-sale/512-W-Westbrook-Street-Wallace-NC-28466-100613263</url>
<content>512 W Westbrook Street, Wallace, NC 28466 | $199,000

+39 more

44 photos

# $199,000

Bedrooms

3

Bathrooms

1

Living area

1,176 sqft

Year built

1969

512 W Westbrook Street

Wallace, NC 28466

Listed by Keller Williams Innovate-Wilmington

## Highlights

Property type

Single Family Residence

Lot size

0.32 acres

On market

6 days

## About this home

Looking for one-level living with classic brick character? This 3-bedroom, 1-bath brick ranch in Wallace features exposed brick walls and a bright, spacious living room that flows into the dining area for comfortable everyday living and entertaining. The kitchen offers white cabinetry, tile flooring, plenty of cabinet space, and a refrigerator that conveys. A generously sized primary bedroom and separate laundry room add to the practical layout. Outside, enjoy the patio and backyard with mature shade trees—perfect for relaxing or gathering with friends. With the roof and HVAC system approximately three years old, major updates are already in place. City water and sewer provide added convenience. Come explore the charm and possibilities of this inviting ranch!

## Property details

MLS

Hive MLS

MLS #

100613263

Property type

Single Family Residence

Subdivision

Wallace

Status

Active

Days on market

6

On market date

November 9, 2026

Stories

N/A

Total bathrooms

1

Garage spaces

N/A

Parking spaces

N/A

Lot size

0.32 acres</content>
</result>

<result id="5">
<title>$220,000</title>
<url>https://pattyedwardsrealty.com/home-search/listings/797375096003139722-149-Dobbins-Street</url>
<content>3 Beds

1 Bath

1,091 sqft

# $220,000

149 Dobbins Street, Wallace NC, 28466

Est. payment: $1,464/mo

Price per sqft$201.65

Built in1971

Property size1,091 sqft

Property typeResidential

Courtesy of Redfin Corporation, Sebastian Anderson Listing Contact: RealtorSebastianD@gmail.com

#### Overview

Active

Listed Jun 19, 2026

Updated Oct 2

Discover the potential at 149 Dobbins Street in Wallace. Situated on a generous 0.33-acre lot, this ranch-style home offers a fantastic opportunity for buyers looking to personalize a property, expand their investment portfolio, or create the space they've been envisioning. The home features a functional layout with comfortable living areas and plenty of possibilities for updates and improvements to suit a variety of needs and styles. One of the standout features of this property is the detached dwelling, providing an additional space for guests, offering a kitchenette and bathroom. Whether you're seeking room for hobbies, a workshop, storage, creative pursuits, or other flexible uses, this separate structure offers exceptional versatility and value. The expansive yard provides ample outdoor space for gardening, entertaining, recreation, or future enhancements. With its ranch design, sizable lot, and unique detached building, this property presents tons of opportunity for those looking to unlock its full potential. Bring your ideas and imagination to make this property your own and take advantage of the possibilities that await at this Wallace address. Seller is offering a $5K credit for flooring!</content>
</result>
---


### Turn 42 (Function)
[tool_response]
/**
 * Public API for authoring `.canvas.tsx` files via `cursor/canvas`.
 *
 * Be creative with layout — use Grid, Row, cards, charts, tables, and raw SVG
 * in whatever combination serves the content. Read
 * `~/.cursor/skills-cursor/canvas/SKILL.md` for full design guidance. Key
 * constraints:
 *
 * - Colors from `useHostTheme()` tokens (`theme.bg.editor`, not
    10| *   `theme.colors.bg.primary`). No hardcoded hex.
 * - Literal props are component-specific: `Pill.tone` has no `"danger"`
 *   and is ignored; `Card.variant` is only `"default"` | `"borderless"`.
 * - No gradients, no box-shadows, no emojis as decoration.
 * - Don't wrap every section in Card — mix open sections with cards.
 * - Run that skill's Pre-delivery self-check before returning code.
 */
/** React authoring utilities re-exported so canvases need one public import. */
export type { CSSProperties, RefObject } from "react";
export { useEffect, useMemo, useRef, useState } from "react";
    20|/** Shared category color palette used by `Swatch`, `UsageBar`, etc. */
export type { CanvasHostThemeBrand, CategoryPalette, ChartPalette, Color, } from "./canvas-tokens.js";
export { categoryPaletteDark, categoryPaletteLight, colorPalette, usageColorSequence, } from "./canvas-tokens.js";
/** Charts. */
export type { BarChartProps, ChartDataPoint, ChartReferenceLine, ChartSeries, ChartTone, LineChartProps, PieChartProps, } from "./chart-primitives.js";
export { BarChart, LineChart, PieChart } from "./chart-primitives.js";
/** Borderless collapsible disclosure row with a structured header. */
export type { CollapsibleSectionProps } from "./collapsible-section.js";
export { CollapsibleSection } from "./collapsible-section.js";
/** DAG layout. */
    30|export type { DAGLayoutEdge, DAGLayoutNode, DAGLayoutOptions, DAGLayoutRank, DAGLayoutResult, } from "./dag-layout.js";
export { computeDAGLayout } from "./dag-layout.js";
/**
 * Diff rendering. Compose with the generic `Card` family for file-level
 * chrome: use `DiffView` inside a `CardBody` (with `padding: 0`) and put
 * `DiffStats` in the enclosing `CardHeader`'s `trailing` slot.
 */
export type { DiffLineData, DiffLineType, DiffStatsProps, DiffViewProps } from "./diff-view.js";
export { DiffStats, DiffView } from "./diff-view.js";
/** Form controls. */
    40|export type { CheckboxProps, IconButtonProps, SelectOption, SelectProps, TextAreaProps, TextInputProps, ToggleProps, } from "./form-primitives.js";
export { Checkbox, IconButton, Select, TextArea, TextInput, Toggle } from "./form-primitives.js";
/** Host state hooks. */
export type { CanvasAction, CanvasHostTheme, SetCanvasState } from "./hooks.js";
export { useCanvasAction, useCanvasState, useHostTheme } from "./hooks.js";
/** Colored category swatch (uses the shared `Color` palette). */
export type { SwatchProps } from "./swatch.js";
export { Swatch } from "./swatch.js";
/** Semantic design tokens for custom styling. */
export type { CanvasPalette, CanvasTokens } from "./theme.js";
    50|export { canvasPaletteDark, canvasPaletteGrokDark, canvasPaletteGrokLight, canvasPaletteLight, canvasTokens, canvasTokensLight, } from "./theme.js";
export type { TodoItem, TodoListCardProps, TodoListProps, TodoStatus } from "./todo-list.js";
export { TodoList, TodoListCard } from "./todo-list.js";
/** Component props types. */
export type { ButtonProps, CalloutProps, CalloutTone, CardBodyProps, CardHeaderProps, CardProps, CardSize, CardVariant, CodeProps, DividerProps, GridProps, H1Props, H2Props, H3Props, LinkProps, PillProps, PillSize, PillTone, RowProps, StackProps, StatProps, StatTone, TableColumnAlign, TableProps, TableRowTone, TextProps, TextWeight, } from "./ui-primitives.js";
/** Layout. */
/** Typography. */
/** Surfaces. */
/** Actions. */
/** Feedback. */
    60|export { Button, Callout, Card, CardBody, CardHeader, Code, Divider, Grid, H1, H2, H3, Link, 
/** Shallow-merge two style objects. Useful for combining tokens with overrides. */
mergeStyle, Pill, Row, Spacer, Stack, Stat, Table, Text, } from "./ui-primitives.js";
/** Usage bar — segmented progress meter with optional labels above. */
export type { UsageBarProps, UsageBarSegment } from "./usage-bar.js";
export { UsageBar } from "./usage-bar.js";
//# sourceMappingURL=index.d.ts.map

### Turn 43 (Function)
[tool_response]
Result of search in 'C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases' (total 22 files):
- ozark-one-hour.canvas.tsx
- modular-basement-listings.canvas.tsx
- house-basement-only.canvas.tsx
- cheaper-build-methods.canvas.tsx
- house-rv-250k.canvas.tsx
- house-on-the-lot.canvas.tsx
- land-utilities-100k.canvas.tsx
- similar-ranch-listings.canvas.tsx
- buy-this-house-map.canvas.tsx
- topside-build-cost.canvas.tsx
- ranch-schematic.canvas.tsx
- mo-major-city-land.canvas.tsx
- tn-major-city-land.canvas.tsx
- rv-casita-property-search.canvas.tsx
- bronco-tire-shops.canvas.tsx
- chattanooga-whole-cow.canvas.tsx
- driver-drone-income.canvas.tsx
- easiest-entry-income.canvas.tsx
- income-path-ranking.canvas.tsx
- galveston-sep-2027-cruises.canvas.tsx
- us-cruise-departure-ports.canvas.tsx
- us-cruise-cheapest-season.canvas.tsx


### Turn 44 (Assistant)
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\ozark-one-hour.canvas.tsx
- limit: 120
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm Teachey listing still Active as of late November 2026.","search_term":"3001 S NC 11 Hwy Teachey NC 28464 price reduced Pending Active November 2026"}
- namespace: cursor
- toolName: WebSearch
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- offset: 1
- limit: 40
[tool_request: Grep]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- pattern: Last updated|Ozark|Wilmington

### Turn 45 (Function)
[tool_response]
import {
  Callout,
  Divider,
  Grid,
  H1,
  H2,
  Link,
  Stack,
  Stat,
    10|  Table,
  Text,
} from "cursor/canvas";

export default function OzarkOneHour() {
  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>One hour of Ozark</H1>
        <Text tone="secondary">
    20|          Live pull 23 Nov 2026, night ET. Origin is 111 West Jay Street,
          Ozark MO. The 1100 block of West Jay is Finley Crossing; this
          board uses downtown Ozark as the clock. House already on the lot,
          more than 1 acre, utility power, septic or city sewer, no HOA,
          Active or Contingent, cash under about $300k, basement required.
          No manufactured homes. Drive time is one hour, not the usual
          30-minute metro lock.
        </Text>
      </Stack>

    30|      <Grid columns={3} gap={12}>
        <Stat value="2" label="Houses that still clear the locks" />
        <Stat value="~28 min" label="Fordland, the closer keep" />
        <Stat value="$230k–$270k" label="Asking range on this board" />
      </Grid>

      <Callout tone="info" title="Ozark itself is priced above the cash ceiling">
        Walkout basement houses on more than an acre inside Ozark and Nixa
        that opened tonight start around $415,000. Under $300k, the acres
        and the basement show up east of Springfield, not on Jay Street.
    40|      </Callout>

      <Stack gap={8}>
        <H2>On the board</H2>
        <Table
          headers={["Listing", "Price", "Acres", "Drive", "Why it stays"]}
          columnAlign={["left", "right", "right", "left", "left"]}
          rowTone={["info", "neutral"]}
          rows={[
            [
    50|              <Link href="https://www.reecenichols.com/realestate/details/78421593/357-fordland-hills-drive-fordland-mo-65652">
                357 Fordland Hills Dr, Fordland MO
              </Link>,
              "$269,900",
              "4.30",
              "~28 min",
              "Active. 2003 site-built, finished walkout, septic, well, electric heat, no HOA. 2,922 sq ft.",
            ],
            [
              <Link href="https://www.coldwellbanker.com/mo/mansfield/26247-st-highway-u/lid-P00800000HE5TwSLJ3kbH4PGadmsSlNWXn6nM53u">
    60|                26247 State Highway U, Mansfield MO
              </Link>,
              "$230,000",
              "5.00",
              "~50–64 min",
              "Active, updated tonight. 1995 ranch, unfinished basement with a garage door, new well, 1,144 sq ft up. About 4 miles south of Mansfield on U. On the hour if you go through Ava.",
            ],
          ]}
        />
        <Text tone="tertiary">
    70|          Source: Southern Missouri MLS 60337470, added 30 Oct 2026; GSBOR
          60328754, Coldwell Banker page 23 Nov 2026, 4:00 PM.
        </Text>
      </Stack>

      <Divider />

      <Stack gap={8}>
        <H2>Opened this pull, then dropped</H2>
        <Table
    80|          headers={["Listing", "Why it is off"]}
          columnAlign={["left", "left"]}
          rows={[
            [
              <Link href="https://www.murney.com/realestate/details/15006073/2600-tennessee-road-ozark-mo-65721">
                2600 Tennessee Rd, Ozark MO
              </Link>,
              "Walkout basement, 6.3 acres, septic, no HOA, in Ozark. Asking $415,000.",
            ],
            [
    90|              <Link href="https://springfieldmohomesforsale.com/homes/3822-e-state-highway-aa-springfield-mo-65803-60338505/">
                3822 E State Highway AA, Springfield MO
              </Link>,
              "Brick ranch, 2 acres, septic, no HOA, $250,000, Active. No basement.",
            ],
            [
              <Link href="https://springfieldmohomesforsale.com/homes/2418-s-farm-road-237-rogersville-mo-65742-60328087/">
                2418 S Farm Road 237, Rogersville MO
              </Link>,
              "Brick, 4.32 acres, full basement, septic, RV barn. Relisted at $489,900.",
   100|            ],
            [
              <Link href="https://www.remax-midstates.com/realestate/details/142892741/3500-state-route-w-ozark-mo-65721">
                3500 State Route W, Ozark MO
              </Link>,
              "2.5 acres, $169,900. Pending, manufactured, no basement.",
            ],
            [
              <Link href="https://www.realty.com/homedetails/650-hidden-pond-drive-fordland-mo-65652">
                650 Hidden Pond Dr, Fordland MO
   110|              </Link>,
              "3 acres, $179,900, well and septic. Slab, not a basement.",
            ],
          ]}
        />
      </Stack>
    </Stack>
  );
}


### Turn 46 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [3001 S Nc 11 Hwy Teachey, NC 28464 | MLS 100598147](https://www.thekeytowilmington.com/property-search/detail/87/100598147/3001-s-nc-11-hwy-teachey-nc-28464/)
2. [3001 S Nc 11 Highway, Teachey, NC 28464 - MLS# 100598147 - Coldwell Banker](https://www.coldwellbanker.com/nc/teachey/3001-s-nc-highway-11/lid-P00800000HG3x7KeUkVEzJEr2d0BNIWYpkaQcnZn)
3. [3001 S Nc 11 Hwy, Teachey, NC 28464 | MLS# 100598147](https://www.estately.com/listings/info/3001-s-nc-11-highway-teachey-nc-28464)
4. [3001 S Nc 11 Hwy, Teachey, NC 28464 - MLS 100598147 - Coldwell Banker](https://www.coldwellbankerhomes.com/carolinas/3001-s-nc-11-hwy/pid_73202109/)
5. [3001 S Nc 11 Highway, Teachey, NC 28464 | MLS #100598147 | Intracoastal Realty](https://www.intracoastalrealty.com/realestate/details/142370665/3001-s-nc-11-highway-teachey-nc-28464)

Synthesis:
3001 S NC 11 Hwy, Teachey, NC 28464 was reduced from $175,000 to $162,500 and sold on November 4, 2026. It was previously pending, but is no longer active. [1][2][3]

Highlights:
<result id="1">
<title>3001 S Nc 11 Hwy Teachey, NC 28464 | MLS 100598147</title>
<url>https://www.thekeytowilmington.com/property-search/detail/87/100598147/3001-s-nc-11-hwy-teachey-nc-28464/</url>
<content>3001 S Nc 11 Hwy Teachey, NC 28464 | MLS 100598147

 3001 S Nc 11 Hwy Teachey, NC 28464 

 

 

 For more information on this listing, contact us at: (910) 617-5244 (+19106175244) 

 Sold 

 $162,500 -7.1% 

# 3001 S Nc 11 Hwy Teachey, NC 28464 

 Single Family Residence Property Type 

 2 Beds 

 1 Baths 

 1,035 Sq. Ft. 

 1966 Year Built 

 Duplin County 

View All Property Details

...

MLS # 100598147 Monthly HOA N/A Date Sold 11/4/2026 Last Updated 11/4/2026

...

## Price Change History

| Date | Old Price | New Price | Percent Change |
| --- | --- | --- | --- |
| 11/4/2026 | $175,000 | $162,500 | -7.1% |</content>
</result>

<result id="2">
<title>3001 S Nc 11 Highway, Teachey, NC 28464 - MLS# 100598147 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/nc/teachey/3001-s-nc-highway-11/lid-P00800000HG3x7KeUkVEzJEr2d0BNIWYpkaQcnZn</url>
<content>3001 S Nc 11 Highway, Teachey, NC 28464 - MLS# 100598147 - Coldwell Banker

 Local Realty Service Provided By: Coldwell Banker High Country Realty

3001 S Nc 11 Highway, 

Teachey, NC 28464

#### $162,500

# 2

Beds

# 1

Bath

# 1,035

Sq Ft

# Single Family

Sold

Listed by

Trista K Jones

Berkshire Hathaway HomeServices Carolina Premier Properties

MLS#

100598147

Source:

NC CCAR

...

# Price Summary

175,000

square_foot

$169 per Sq. Ft.

MLS #:

100598147

Sold:

November 4, 2026</content>
</result>

<result id="3">
<title>3001 S Nc 11 Hwy, Teachey, NC 28464 | MLS# 100598147</title>
<url>https://www.estately.com/listings/info/3001-s-nc-11-highway-teachey-nc-28464</url>
<content>3001 S Nc 11 Hwy, Teachey, NC 28464 | MLS# 100598147

Sold Nov 4, 2026

Listing courtesy of HIVE / Berkshire Hathaway HomeServices Carolina Premier Properties

House Sold on Nov 4, 2026

$162,500 Sold price

2 beds 1 bath 1,035 sqft

3001 S Nc 11 Highway, Teachey, NC 28464

Open Map

## Home details

1.44 acre lot$157 per sqft 1966 build 77 days on site

...

Listing provided by Trista Jones(Berkshire Hathaway HomeServices Carolina Premier Properties)

Listing courtesy of HIVE / Berkshire Hathaway HomeServices Carolina Premier Properties

Last checked: unable to check · Last updated Nov 5, 2026 · Source: HIVE</content>
</result>

<result id="4">
<title>3001 S Nc 11 Hwy, Teachey, NC 28464 - MLS 100598147 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/carolinas/3001-s-nc-11-hwy/pid_73202109/</url>
<content>3001 S Nc 11 Hwy, Teachey, NC 28464 - MLS 100598147 - Coldwell Banker

# 3001 S Nc 11 Hwy Teachey, NC 28464

1/2

View All Photos

 $175,000 Just Listed

- For Sale
- Active
- Single Family
- 2 Beds
- 1 Full Bath
- 1,035 Sq. Ft.
- 1.44 Acres
- Updated 1 day ago

...

### General

- Price: $175,000
- Taxes: $973 (2025)
- Status: Active
- Type: Single Family
- Source: 2253
- MLS ID: 100598147
- Updated: 8/22/2026
- Added to Site: 3 day(s) ago

...

- For Sale: Yes

...

## Price & Sales History for 3001 S Nc 11 Hwy Get Price Alerts and Save Property 

Date Details Price Change Source

8/21/2026 Listed $175,000 40% MLS

8/07/2025 Sold $125,000 — Public Record

Disclaimer: Historical sales information is derived from public records provided by the county offices. Information is not guaranteed and should be independently verified.</content>
</result>

<result id="5">
<title>3001 S Nc 11 Highway, Teachey, NC 28464 | MLS #100598147 | Intracoastal Realty</title>
<url>https://www.intracoastalrealty.com/realestate/details/142370665/3001-s-nc-11-highway-teachey-nc-28464</url>
<content>18 Photos 

$175,000

- 2 bd
- 1 ba
- 1,035 sqft
- 1.44 acres

3001 S Nc 11 Highway Teachey, NC 28464

Single Family

Pending 

Get PreApproved

- Photo Gallery

Images
- Share

Share

- 60 days on site
- 142 views

...

## History

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 10/16/2026 Source: Hive MLS | Status Change | Pending | |
| 9/26/2026 Source: Hive MLS | Status Change | Pending with Showings | |
| 8/21/2026 Source: Hive MLS | Added to Database | August 21, 2026 | |</content>
</result>
---


### Turn 47 (Function)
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
... 183 lines not shown ...

### Turn 48 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
conversation.md
  194:- 16 Nov 2026: New hunt — **Toyota Camry Hybrid XSE**. Daily web search, Slack post like the cabin scan (clickable listing link; new or price-changed only; one-line all-clear). No price cap. No mileage cap. Clean title only. Used model year **2024 or newer**. New model year **2026 or 2027**. Exterior: white, beige, gray, silver, light to medium blue. Dark gray out. Interior: beige, tan, ivory, light or medium gray. Red and black out. Ship to **110 Maple Creek, Wallace, NC 28466** (or a dealer who delivers there). US except Alaska and Hawaii. Private-party ads only in the Wallace or Wilmington area. Dealers nationwide if they ship. Target Slack: workspace **SaylorFamily** (`saylorfamily-group.slack.com`). Reconnected 16 Nov 2026. No channel is named SaylorFamily. Public channels: `#all-saylorfamily`, `#social`, `#carsearch`, `#new-channel`. Daily posts go to public `#carsearch` (`C0CJ56E2WCA`). Private-party radius locked at 30 miles of Wallace or Wilmington. Clean-title cars with a rep [... omitted end of long line]
  207:- 23 Nov 2026, ~9:25 PM ET: Asked for homes with the current locks inside **one hour of 111 West Jay Street, Ozark MO**. Two Active keeps: [357 Fordland Hills Dr](https://www.reecenichols.com/realestate/details/78421593/357-fordland-hills-drive-fordland-mo-65652) $269.9k, 4.3 ac, walkout, ~28 min; [26247 State Hwy U, Mansfield](https://www.coldwellbanker.com/mo/mansfield/26247-st-highway-u/lid-P00800000HE5TwSLJ3kbH4PGadmsSlNWXn6nM53u) $230k, 5 ac, unfinished basement, on the hour. Canvas: `canvases/ozark-one-hour.canvas.tsx`.
</workspace_result>

### Turn 49 (Assistant)
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- offset: 198
- limit: 30
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\skills-cursor\canvas\SKILL.md
- offset: 80
- limit: 40

### Turn 50 (Function)
[tool_response]
... 197 lines not shown ...
- 16 Nov 2026, 1:33 PM: Crown Signia is out of the hunt, this search and every search after. Only the Crown sedan qualifies. Any trim. The rest of the filters stay. Sedan-only matches posted to `#carsearch`: Huntsville, Brainerd, Baton Rouge, and Northbrook. The Lake Park page no longer opened on that car.
- 16 Nov 2026, 3:54 PM: A listing also stays off when the opened page has no dollar price. No price cap. Call for pricing fails. The four sedan lines from 1:33 PM had no price, so they are off the board.
   200|- 18 Nov 2026: New cars are out. Pre-owned only, including Toyota Certified. Model year **2024 or 2025**. Under **20,000** miles. A 2023 fails. A 2026 fails. A car listed as new fails. Sedan only, Signia out, colors, clean title, dollar price on the page, ship-to-Wallace, and the private-party radius stay.
- 17 Nov 2026, ~10:44 PM ET: Brooks asked for a **new** search using the land-hunt locks, with three changes: a house must already be on the lot, an RV hookup does not have to exist, and zoning must allow an RV hookup to be installed.
- 17 Nov 2026, night: He locked the new search as **this search only** (do not refresh the other boards). House means **site-built house or cabin** (no mobile, manufactured, or shop-only). He would **live in the house**. Zoning must allow adding a hookup for a **guest or his RV**. Short-term rental is optional. Wastewater: **septic tank already in, or the house already on city sewer.**
- 17 Nov 2026, night: First live pull of that search. Pages opened the same night. Board in `house-on-the-lot-watch.md` and `canvases/house-on-the-lot.canvas.tsx`. Did not refresh the vacant or house+RV boards. Did not post to Slack.
- 17 Nov 2026, 11:06 PM: Rank houses **closer to a major city, inside 30 minutes**, first, and rank a **basement** higher. Low square footage, including a tiny home, is acceptable. Still site-built. He locked a **metro of about 100,000 or more**. Past 30 minutes **drops**. A basement **ranks higher** and is not required. Casper does not count.
- 17 Nov 2026, ~11:20 PM: Re-pulled against that clock. First board is off. One keep: [10801 SW Bluff Rd, St. Joseph MO](https://showcase.realestatedigital.com/property-details/10801-sw-bluff-rd-saint-joseph-mo-64504-290000542375?l=439802598), Active $189,900, unfinished basement, 2.45 acres. Metro about 120,000. Canvas updated. Not posted to Slack.
- 23 Nov 2026, ~9:36 PM ET: Daily house run must **include modular houses with basements** and **rank them above stick-built and brick**. HUD manufactured stays out. Stick/brick stays on the board, ranked lower. Chat cannot rewrite the saved automation; local hunt files and the workspace rule are updated. Slack stays `#propertysearch`. A replacement daily draft has to be saved in the Automations editor.
- 23 Nov 2026, ~9:25 PM ET: Asked for homes with the current locks inside **one hour of 111 West Jay Street, Ozark MO**. Two Active keeps: [357 Fordland Hills Dr](https://www.reecenichols.com/realestate/details/78421593/357-fordland-hills-drive-fordland-mo-65652) $269.9k, 4.3 ac, walkout, ~28 min; [26247 State Hwy U, Mansfield](https://www.coldwellbanker.com/mo/mansfield/26247-st-highway-u/lid-P00800000HE5TwSLJ3kbH4PGadmsSlNWXn6nM53u) $230k, 5 ac, unfinished basement, on the hour. Canvas: `canvases/ozark-one-hour.canvas.tsx`.
- 23 Nov 2026, night: Asked for already-built modular houses with a basement that still match the house locks, including recently dropped. No Active page cleared every lock. Closest sold fit: [5075 SR 250 NW, Beach City OH](https://www.coldwellbankerhomes.com/ohio/5075-state-route-250-nw/pid_67959043/), modular/prefab ranch, full basement, 1.01 ac, septic, sold 4 Aug 2025 for $256k, Canton about 25 min. Closest Active true modular: [87 Denholm Rd, Mifflintown PA](https://www.yorkhomes.net/homes/87-Denholm-Road/MIFFLINTOWN/PA/17059/183517495/), $175k, 1.36 ac, full basement, septic; Harrisburg about 50 min. Canvas: `canvases/modular-basement-listings.canvas.tsx`.
- 23 Nov 2026, ~9:08 PM ET: Asked whether a modular home can sit on a basement foundation. Yes: modular (residential code, crane-set) is routinely set on a full or walkout basement built on site to the factory plan. HUD manufactured is a different path and stays out of the hunt. Current ranch (1,568 sq ft over an unfinished 56×28 shell) can be that stack if the factory designs the floor and stair for a basement.
   210|- 23 Nov 2026, evening: Asked to show only listings that already match the house locks **and have a basement**. Vacant land off. Three Active pages in St. Joseph: [3901 S 22nd](https://www.remax-midstates.com/realestate/details/24987130/3901-s-22nd-street-st-joseph-mo-64503) $159k, Bluff Rd $189.9k, [6501 S 16th](https://showcase.realestatedigital.com/property-details/6501-s-16th-st-saint-joseph-mo-64504-290000546202?l=437169737) $245k. Canvas: `canvases/house-basement-only.canvas.tsx`. Basement is a filter on this board, not a new hunt lock.
- 18 Nov 2026, ~3:49 PM ET: New-home design interview opened. This is a build program, separate from the live listing boards.
- 18 Nov 2026, ~4:40 PM ET: Zoomable drawing saved at `ranch-schematic.html` on the Desktop project. Larger / Smaller stay sharp. Canvas plans widened to 1,480 px.
- 23 Nov 2026: Asked for ways to build this floor plan cheaper than stick. Planning ranges, house only: modular with the basement about **$230k–$360k**; post-frame on a slab about **$210k–$320k**; HUD manufactured without the basement about **$150k–$230k**. Stick house contract stays about **$340k–$500k**. SIP, ICF, log, containers, and printed concrete do not clear $250k on this plan. Canvas: `canvases/cheaper-build-methods.canvas.tsx`. No method locked.
- 20 Nov 2026, ~2:00 PM ET: Asked for listings similar to this ranch across the country. Eight Active pages opened the same day, all under the $300k cash ceiling, Alaska and Texas left out. Closest: [3515 Williston Rd, Walkertown NC](https://triadmls.com/properties/NC/Walkertown/27051/10207/3515-williston-road-walkertown-nc-27051/839021370), $245,000, 1,476 sq ft, half bath, walkout basement with a wood fire. Canvas: `canvases/similar-ranch-listings.canvas.tsx`. Not a lot lock. Not posted to Slack.
- 20 Nov 2026, afternoon: Asked for a US map of the price to buy this house by state. Mapped 1,568 sq ft at each state's October 2026 median listing price per square foot. Tennessee is about $345,000. West Virginia is about $230,000. Hawaii is about $1,112,000. This is a listing price, not the build estimate.
- 20 Nov 2026, noon: Asked what this ranch would cost on [706 Topside Dr, Spencer TN](https://www.soldbyfarley.com/property/243934/), 6.5 acres, asking $119,000, septic and RV power in, no well stated. Planning range to build on that lot, land extra: about **$370,000–$590,000**, middle about **$450,000**. Not locked as the lot. Not a bid.
- 20 Nov 2026, later: Stone surround removed from the fireplace. The see-through fire and the red-brick chimney stay. The hearth is brick.
- 20 Nov 2026: Fireplace centered on the master/living wall. Island and table removed. Fridge, stove, wall oven, and microwave are on the porch wall, with a window and a porch door. Model and plan updated. Sage fiber cement, charcoal roof, white double-hung windows and trim, stained-wood front door, red-brick chimney, stone fireplace surround. Light brown laminate on the whole main floor, no carpet. Dark green cabinets, white counters, gold accents, and an island added to the kitchen. Dark green accent walls in a few rooms, white everywhere else. Wood porch deck. About 8 inches of basement wall above grade. Model includes the king, closets, full bed, table, and shower.
- 19 Nov 2026, afternoon: Finished area locked at **1,568 sq ft**. Basement is an unfinished shell. No band room is roughed in. Drawing updated in `ranch-schematic.html` and `canvases/ranch-schematic.canvas.tsx`.
   220|- 19 Nov 2026, afternoon: Wants finished area back around **1,500 sq ft**. An unfinished basement is acceptable if the space can be finished later. Recommendation given: keep the 1,568 sq ft main floor and leave the basement a dry shell.
- 18 Nov 2026, ~5:15 PM ET: Plan revised. Basement is one finished room: theater on the west, band and mechanical on the east. Front door moved to the south wall of the kitchen. Screened porch moved to the north, opening into that kitchen. Stair stays on the east, on the right as you enter. Master closets moved into the bedroom. Master door is beside the fireplace. Finished total about **3,136 sq ft**. Same two files.
- 18 Nov 2026, afternoon: Rounds 1–3 locked. $250k is **house only**. Couple. Master (king, two reach-in closets, custom tile shower) + spare (full bed). Hall half bath. Guests shower by walking through the master. Open great room, table for 4, screened rear porch 12×16 with firewood, 1-car attached carport, laundry in the mudroom. See-through wood fireplace on the master/living wall. Basement band room for the **quartet** plus a laptop table and a **full-size Murphy bed**. 8 ft ceilings. All-electric heat pump. Solar-ready plus a generator inlet. Fiber cement base, brick as an alternate. Zone 4. Finished total about **1,856 sq ft**. Schematic: `canvases/ranch-schematic.canvas.tsx`. Not a sealed permit set.


### Turn 51 (Function)
[tool_response]
... 79 lines not shown ...
    80|
### Slop patterns — forbidden

These specific patterns produce low-quality output. If 2+ are present, redesign.

- **Gradients** — no `linear-gradient`, `radial-gradient`, `background-clip: text`.
- **Emojis** — no emoji as icons, status indicators, bullets, or section markers.
- **Box shadows** — no `box-shadow`. Flat surfaces only.
- **Wall of identical cards** — every section wrapped in the same card style with no variation. Mix open sections with cards.
- **Rainbow coloring** — a different color on every element. Most elements are neutral; color is used sparingly with purpose.
    90|- **Giant text** — font sizes above H1 (24px), or bold text stuffed in CardHeader.
- **Decorative borders** — colored borders on every element. Borders are structural (subtle stroke tokens), not decorative.

### Pre-delivery self-check

Before returning canvas code, verify:
1. Does the layout have visual hierarchy? One thing should stand out.
2. Is there variety in the composition? Not just a single column of uniform blocks.
3. Slop check: scan for the forbidden patterns above.

   100|## Introducing the canvas

Whenever you mention a canvas to the user — one you created, updated, or want them to open — **always** include a markdown link to that `.canvas.tsx` file using its full absolute path (for example, `[Billing Review](/Users/<user>/.cursor/projects/<workspace>/canvases/billing-review.canvas.tsx)`). Use a short descriptive label as the link text; do not refer to a canvas by name or path alone without the link.

When you create a canvas, add a short note in your chat response telling the user they can open it beside the chat, with that link:

- **First canvas** — if no other `.canvas.tsx` files exist in the workspace's `canvases/` directory, include one sentence explaining what a canvas is.
- **Unsolicited canvas** — if the user didn't ask for a canvas, include one sentence explaining why you chose it over plain text.

Both can apply at once; one or two sentences total is enough. Skip the intro for subsequent canvases unless you are mentioning that canvas again (still link it).
   110|
## Troubleshooting

If a canvas appears blank or missing, the most common cause is that it was not written under `/Users/<user>/.cursor/projects/<workspace>/canvases/` exactly — re-save it to that path. Do not debug this by trying to create the managed directory manually; focus on correcting the file path instead. Users can click the canvas file path in the response to open it, just like any other file path in Cursor. Every canvas edit returns a `Canvas TypeScript check` line in the tool result reporting the file's current type errors (or "no errors") — treat that as the authoritative diagnostics signal.


### Turn 52 (Assistant)
[tool_request: Write]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\wilmington-one-hour.canvas.tsx
- contents: import {
  Callout,
  Divider,
  Grid,
  H1,
  H2,
  Link,
  Stack,
  Stat,
  Table,
  Text,
} from "cursor/canvas";

export default function WilmingtonOneHour() {
  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>One hour of Wilmington</H1>
        <Text tone="secondary">
          Live pull 23 Nov 2026, night ET. Clock is about one hour of
          downtown Wilmington, NC. House already on the lot, more than 1
          acre, utility power, septic or city sewer, no HOA, Active or
          Contingent, cash under about $300k. Modular on a basement would
          rank first. Stick and brick can stay without a basement. HUD
          manufactured stays out.
        </Text>
      </Stack>

      <Grid columns={3} gap={12}>
        <Stat value="2" label="Houses that still clear the locks" />
        <Stat value="0" label="Modular on a basement" />
        <Stat value="$95k–$257k" label="Asking range on this board" />
      </Grid>

      <Callout
        tone="warning"
        title="This coast almost never has a basement"
      >
        Pender, New Hanover, Onslow, Brunswick, and Columbus listings under
        $300k on more than an acre are crawl space, slab, or pilings. The
        water table is the reason. Nothing Active tonight is a state-code
        modular on a basement inside this hour.
      </Callout>

      <Stack gap={8}>
        <H2>On the board</H2>
        <Table
          headers={["Listing", "Price", "Acres", "Drive", "Why it stays"]}
          columnAlign={["left", "right", "right", "left", "left"]}
          rowTone={["info", "neutral"]}
          rows={[
            [
              <Link href="https://www.homescb.com/homes/143-High-Hill-Road/Jacksonville/NC/28540/183269143/">
                143 High Hill Rd, Jacksonville NC
              </Link>,
              "$256,500",
              "1.38",
              "~50 min",
              "Active. Updated 1960 brick ranch, crawl, septic, public water, no HOA, outside city limits. R-15: confirm a guest RV hookup before chasing it.",
            ],
            [
              <Link href="https://global.bhhs.com/homes-for-sale/7711-Hallsboro-Road-S-Whiteville-NC-28472-441597119">
                7711 Hallsboro Rd S, Whiteville NC
              </Link>,
              "$95,000",
              "1.27",
              "~50–55 min",
              "Active foreclosure. 1975 brick ranch, 960 sq ft, crawl, septic, private water, no HOA. Low square footage is in. As-is.",
            ],
          ]}
        />
        <Text tone="tertiary">
          Source: Hive MLS 100613789 and 100613644, broker pages opened 23
          Nov 2026. Drive times are downtown Wilmington, not the 30-minute
          metro lock.
        </Text>
      </Stack>

      <Divider />

      <Stack gap={8}>
        <H2>Opened this pull, then dropped</H2>
        <Table
          headers={["Listing", "Why it is off"]}
          columnAlign={["left", "left"]}
          rows={[
            [
              <Link href="https://www.thekeytowilmington.com/property-search/detail/87/100598147/3001-s-nc-11-hwy-teachey-nc-28464/">
                3001 S NC 11 Hwy, Teachey NC
              </Link>,
              "Brick bungalow, 1.44 acres, septic, ~40 min. Sold 4 Nov 2026 for $162,500.",
            ],
            [
              <Link href="https://global.bhhs.com/homes-for-sale/8206-Sidbury-Road-Wilmington-NC-28411-437482524">
                8206 Sidbury Rd, Wilmington NC
              </Link>,
              "1.87 acres, brick ranch, septic, no HOA, crawl. Pending at $215,000.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/5882-Croomsbridge-Rd-Burgaw-NC-28425/IWNTU_pid/">
                5882 Croomsbridge Rd, Burgaw NC
              </Link>,
              "Stick-built, 2.81 acres, septic. Hive listing expired 1 Oct 2026.",
            ],
            [
              <Link href="https://www.sellingthecoastalcarolinas.com/homes/7655-Shaw-Highway/Rocky-Point/NC/28457/183625929/">
                7655 Shaw Hwy, Rocky Point NC
              </Link>,
              "1948 cottage, 1.65 acres, no HOA. Septic needs replacement. Perc-only is a gap.",
            ],
            [
              <Link href="https://www.capcenter.com/homes/real-estate/940-lacers-way-currie-nc-28435">
                940 Lacers Way, Currie NC
              </Link>,
              "Custom on pilings, 5.93 acres, septic, $273,000. HOA $350/year in Blue Heron Ranch.",
            ],
            [
              <Link href="https://www.cadencerealty.com/realestate/details/142067802/372-mallard-roost-drive-burgaw-nc-28425">
                372 Mallard Roost Dr, Burgaw NC
              </Link>,
              "New HUD manufactured on 1.18 acres, crawl, $279,900.",
            ],
            [
              <Link href="https://www.homescb.com/homes/63-Joy-Lane/Currie/NC/28435/179155487/">
                63 Joy Ln, Currie NC
              </Link>,
              "Manufactured, 1.01 acres, $275,000. HUD stays out. 1.00 acre would have failed anyway.",
            ],
            [
              <Link href="https://www.homescb.com/homes/1395-George-Ii-Highway-SE/Bolivia/NC/28422/181540427/">
                1395 George II Hwy SE, Bolivia NC
              </Link>,
              "2000 double-wide, 1.22 acres, $210,000.",
            ],
            [
              <Link href="https://www.coldwellbankerhomes.com/nc/jacksonville/1851-burgaw-hwy/pid_71447612/">
                1851 Burgaw Hwy, Jacksonville NC
              </Link>,
              "Stick ranch, 1.21 acres, septic. Asking $350,000.",
            ],
            [
              <Link href="https://www.capcenter.com/homes/real-estate/717-porters-neck-road-wilmington-nc-28411">
                717 Porters Neck Rd, Wilmington NC
              </Link>,
              "Brick ranch, septic, no HOA. 0.56 acres and $325,000.",
            ],
          ]}
        />
      </Stack>
    </Stack>
  );
}

[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- old_string: - 23 Nov 2026, ~9:25 PM ET: Asked for homes with the current locks inside **one hour of 111 West Jay Street, Ozark MO**.
- new_string: - 23 Nov 2026, night ET: Asked for homes with the current locks inside **one hour of Wilmington, NC**. Two Active keeps, both crawl, no modular-on-basement: [143 High Hill Rd, Jacksonville](https://www.homescb.com/homes/143-High-Hill-Road/Jacksonville/NC/28540/183269143/) $256.5k, 1.38 ac, brick ranch, septic, ~50 min; [7711 Hallsboro Rd S, Whiteville](https://global.bhhs.com/homes-for-sale/7711-Hallsboro-Road-S-Whiteville-NC-28472-441597119) $95k foreclosure, 1.27 ac, brick ranch, septic, ~50–55 min. Teachey 3001 S NC 11 sold 4 Nov. Sidbury Pending. Canvas: `canvases/wilmington-one-hour.canvas.tsx`. This hour is a one-off board, not a new nationwide clock.
- 23 Nov 2026, ~9:25 PM ET: Asked for homes with the current locks inside **one hour of 111 West Jay Street, Ozark MO**.

### Turn 53 (Function)
[tool_response]
Wrote contents to C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\wilmington-one-hour.canvas.tsx

Canvas TypeScript check: no errors.

### Turn 54 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md has been updated.

### Turn 55 (Assistant)
Two Active houses still match the current locks inside about **one hour of downtown Wilmington**. Neither has a basement, and nothing tonight is a state-code modular on a basement. On this coast that is the usual pattern: more than an acre under $300k is crawl, slab, or pilings.

**On the board**

- [143 High Hill Rd, Jacksonville](https://www.homescb.com/homes/143-High-Hill-Road/Jacksonville/NC/28540/183269143/) — Active **$256,500**, 1.38 acres, 1960 brick ranch, crawl, septic, public water, no HOA, outside city limits. About **50 minutes** on US 17. Zoning is R-15; confirm a guest RV hookup before chasing it.
- [7711 Hallsboro Rd S, Whiteville](https://global.bhhs.com/homes-for-sale/7711-Hallsboro-Road-S-Whiteville-NC-28472-441597119) — Active foreclosure **$95,000**, 1.27 acres, 1975 brick ranch, 960 sq ft, crawl, septic, private water, no HOA. About **50–55 minutes**. Low square footage stays in. Sold as-is.

**Opened, then dropped:** Teachey 3001 S NC 11 (brick, 1.44 acres, ~40 min) **sold 4 Nov** for $162,500. Sidbury Rd in Wilmington (1.87 acres) is **Pending**. Croomsbridge in Burgaw **expired**. Shaw Hwy in Rocky Point needs a **new septic**. Lacers Way in Currie has an **HOA**. Mallard Roost, Joy Lane, and George II Hwy are **HUD manufactured**.

The hour around Wilmington is a one-off board, not a new nationwide clock. Open [One hour of Wilmington](C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\wilmington-one-hour.canvas.tsx) beside the chat for the full drop list.

### Turn 56 (Human)
<timestamp>Sunday, Nov 29, 2026, 8:22 PM (UTC-5)</timestamp>
<user_query>
rerun search
</user_query>

### Turn 57 (Assistant)
I’ll re-pull live listings inside one hour of Wilmington against the same house locks and re-check every page that was on the board last time.
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\house-on-the-lot-watch.md
- limit: 25
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\wilmington-one-hour.canvas.tsx
[tool_request: GetDynamicTools]
- namespace: cursor
- pattern: WebSearch|WebFetch
[tool_request: GetDynamicTools]
- namespace: user-slack
- toolName: slack_send_message

### Turn 58 (Function)
[tool_response]
# House already on the lot

Chat: land hunt, this thread. Say **refresh** to re-hit this board only. Do not refresh vacant land or the older house+RV board unless Brooks asks. Re-fetch primary pages the same day before recommending.

Last live check: **23 Nov 2026, evening ET**. Slack `#propertysearch`.

## Locked filters

- **Active or Contingent.** Drop Sold, Pending, Expired, Withdrawn, Under Contract.
    10|- A **house or cabin** is already on the lot. Brooks would live in it. **State-code modular on a basement is in** and **ranks above stick-built and brick**. HUD manufactured, mobile, park model, and shop-only stay out. Treat MLS “modular” as HUD until the page says modular / prefab / not a double-wide. **Low square footage is in.**
- An RV hookup **does not have to exist**. Zoning must allow a hookup to be added for a guest or for Brooks’s RV. Short-term rental is optional.
- **More than 1 acre** (1.00 acre fails).
- **City/utility meter on the lot.** “At the road” or off-grid is a gap.
- Wastewater: **septic tank already in**, or the house **already on city sewer**. A holding tank stays, flagged. Perc-only is a gap.
- Water can wait.
- **No HOA / POA.**
- **Inside 30 minutes of a metro of about 100,000 or more** (locked 17 Nov 2026, 11:06 PM). Past that clock, drop it. Casper, Fort Payne, Harrison, Newport, and Winfield do not qualify on their own. Rank **modular + basement** first, then stick/brick with a basement, then stick/brick with no basement. A stick/brick house with no basement can stay. A modular without a basement does not get this boost and is not a modular-board keep.
- Snow optional. Cash ceiling **~$300k**.
- **Map:** every US state except **Alaska** and **Texas**, equal weight.
    20|- Foreclosure / REO / auction still gets a scan when this board is refreshed. Same lot locks.

## On the board

| Address | MLS | Status this check | Why it stays | Primary URL |
| --- | --- | --- | --- | --- |
... 41 lines not shown ...

### Turn 59 (Function)
[tool_response]
import {
  Callout,
  Divider,
  Grid,
  H1,
  H2,
  Link,
  Stack,
  Stat,
    10|  Table,
  Text,
} from "cursor/canvas";

export default function WilmingtonOneHour() {
  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>One hour of Wilmington</H1>
        <Text tone="secondary">
    20|          Live pull 23 Nov 2026, night ET. Clock is about one hour of
          downtown Wilmington, NC. House already on the lot, more than 1
          acre, utility power, septic or city sewer, no HOA, Active or
          Contingent, cash under about $300k. Modular on a basement would
          rank first. Stick and brick can stay without a basement. HUD
          manufactured stays out.
        </Text>
      </Stack>

      <Grid columns={3} gap={12}>
    30|        <Stat value="2" label="Houses that still clear the locks" />
        <Stat value="0" label="Modular on a basement" />
        <Stat value="$95k–$257k" label="Asking range on this board" />
      </Grid>

      <Callout
        tone="warning"
        title="This coast almost never has a basement"
      >
        Pender, New Hanover, Onslow, Brunswick, and Columbus listings under
    40|        $300k on more than an acre are crawl space, slab, or pilings. The
        water table is the reason. Nothing Active tonight is a state-code
        modular on a basement inside this hour.
      </Callout>

      <Stack gap={8}>
        <H2>On the board</H2>
        <Table
          headers={["Listing", "Price", "Acres", "Drive", "Why it stays"]}
          columnAlign={["left", "right", "right", "left", "left"]}
    50|          rowTone={["info", "neutral"]}
          rows={[
            [
              <Link href="https://www.homescb.com/homes/143-High-Hill-Road/Jacksonville/NC/28540/183269143/">
                143 High Hill Rd, Jacksonville NC
              </Link>,
              "$256,500",
              "1.38",
              "~50 min",
              "Active. Updated 1960 brick ranch, crawl, septic, public water, no HOA, outside city limits. R-15: confirm a guest RV hookup before chasing it.",
    60|            ],
            [
              <Link href="https://global.bhhs.com/homes-for-sale/7711-Hallsboro-Road-S-Whiteville-NC-28472-441597119">
                7711 Hallsboro Rd S, Whiteville NC
              </Link>,
              "$95,000",
              "1.27",
              "~50–55 min",
              "Active foreclosure. 1975 brick ranch, 960 sq ft, crawl, septic, private water, no HOA. Low square footage is in. As-is.",
            ],
    70|          ]}
        />
        <Text tone="tertiary">
          Source: Hive MLS 100613789 and 100613644, broker pages opened 23
          Nov 2026. Drive times are downtown Wilmington, not the 30-minute
          metro lock.
        </Text>
      </Stack>

      <Divider />
    80|
      <Stack gap={8}>
        <H2>Opened this pull, then dropped</H2>
        <Table
          headers={["Listing", "Why it is off"]}
          columnAlign={["left", "left"]}
          rows={[
            [
              <Link href="https://www.thekeytowilmington.com/property-search/detail/87/100598147/3001-s-nc-11-hwy-teachey-nc-28464/">
                3001 S NC 11 Hwy, Teachey NC
    90|              </Link>,
              "Brick bungalow, 1.44 acres, septic, ~40 min. Sold 4 Nov 2026 for $162,500.",
            ],
            [
              <Link href="https://global.bhhs.com/homes-for-sale/8206-Sidbury-Road-Wilmington-NC-28411-437482524">
                8206 Sidbury Rd, Wilmington NC
              </Link>,
              "1.87 acres, brick ranch, septic, no HOA, crawl. Pending at $215,000.",
            ],
            [
   100|              <Link href="https://www.compass.com/homedetails/5882-Croomsbridge-Rd-Burgaw-NC-28425/IWNTU_pid/">
                5882 Croomsbridge Rd, Burgaw NC
              </Link>,
              "Stick-built, 2.81 acres, septic. Hive listing expired 1 Oct 2026.",
            ],
            [
              <Link href="https://www.sellingthecoastalcarolinas.com/homes/7655-Shaw-Highway/Rocky-Point/NC/28457/183625929/">
                7655 Shaw Hwy, Rocky Point NC
              </Link>,
              "1948 cottage, 1.65 acres, no HOA. Septic needs replacement. Perc-only is a gap.",
   110|            ],
            [
              <Link href="https://www.capcenter.com/homes/real-estate/940-lacers-way-currie-nc-28435">
                940 Lacers Way, Currie NC
              </Link>,
              "Custom on pilings, 5.93 acres, septic, $273,000. HOA $350/year in Blue Heron Ranch.",
            ],
            [
              <Link href="https://www.cadencerealty.com/realestate/details/142067802/372-mallard-roost-drive-burgaw-nc-28425">
                372 Mallard Roost Dr, Burgaw NC
   120|              </Link>,
              "New HUD manufactured on 1.18 acres, crawl, $279,900.",
            ],
            [
              <Link href="https://www.homescb.com/homes/63-Joy-Lane/Currie/NC/28435/179155487/">
                63 Joy Ln, Currie NC
              </Link>,
              "Manufactured, 1.01 acres, $275,000. HUD stays out. 1.00 acre would have failed anyway.",
            ],
            [
   130|              <Link href="https://www.homescb.com/homes/1395-George-Ii-Highway-SE/Bolivia/NC/28422/181540427/">
                1395 George II Hwy SE, Bolivia NC
              </Link>,
              "2000 double-wide, 1.22 acres, $210,000.",
            ],
            [
              <Link href="https://www.coldwellbankerhomes.com/nc/jacksonville/1851-burgaw-hwy/pid_71447612/">
                1851 Burgaw Hwy, Jacksonville NC
              </Link>,
              "Stick ranch, 1.21 acres, septic. Asking $350,000.",
   140|            ],
            [
              <Link href="https://www.capcenter.com/homes/real-estate/717-porters-neck-road-wilmington-nc-28411">
                717 Porters Neck Rd, Wilmington NC
              </Link>,
              "Brick ranch, septic, no HOA. 0.56 acres and $325,000.",
            ],
          ]}
        />
      </Stack>
   150|    </Stack>
  );
}


### Turn 60 (Function)
[tool_response]
{"mode":"search","pattern":"WebSearch|WebFetch","matches":[{"namespace":"cursor","tool":"WebFetch","description":"Fetch content from a specified URL and return its contents in a readable markdown format. Use this tool when you need to retrieve and analyze web content."},{"namespace":"cursor","tool":"WebSearch","description":"Search web for real-time info on any topic; use for up-to-date facts not in training data, like current events or tech updates. Results include snippets and URLs."}]}

### Turn 61 (Function)
[tool_response]
{"tool":"slack_send_message","description":"Sends a message to a Slack channel or user. To DM a user, use their user_id as channel_id. If the user wants to send a message to themselves, the current logged in user's user_id is U0CHPU7KQ87. Return the message link to the user. Message uses standard markdown (**bold**, _italic_, `code`, ~~strikethrough~~, >blockquotes, lists, links, code blocks, tables, headers). Limited to 5000 chars per text element. Tables use standard Markdown syntax with `|` as column delimiters. Do NOT escape the structural `|` characters that form the table borders and column separators. Only escape `|` as `\\|` when a literal pipe character appears inside a cell value. Code blocks can include a language specifier (e.g. ```python, ```js, ```bash) for syntax highlighting and copy functionality. Do not include sensitive info in link query params. Cannot post to externally shared (Slack Connect) channels. Thread replies: set thread_ts to parent message timestamp, reply_broadcast=true to also post to channel. Link previews: when your message contains links from apps installed in the workspace (e.g. GitHub, Jira, Figma), set unfurl_app_links=true to enable rich link previews for those URLs. Use slack_search_channels to find channel IDs, slack_search_users to find user IDs. If user has not reviewed the message, use slack_send_message_draft instead.","inputSchema":{"type":"object","properties":{"channel_id":{"type":"string","description":"Search all channels"},"message":{"type":"string","description":"Add a message"},"thread_ts":{"type":"string","description":"Provide another message's ts value to make this message a reply"},"reply_broadcast":{"type":"boolean","description":"Also send to conversation"},"draft_id":{"type":"string","description":"ID of the draft to delete after sending"},"unfurl_app_links":{"type":"boolean","description":"Set to true to enable link previews from installed apps (e.g. GitHub, Jira) in the message"}},"required":["channel_id","message"]}}

### Turn 62 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.homescb.com/homes/143-High-Hill-Road/Jacksonville/NC/28540/183269143/"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://global.bhhs.com/homes-for-sale/7711-Hallsboro-Road-S-Whiteville-NC-28472-441597119"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Re-check Sidbury, High Hill, Hallsboro, Shaw Hwy status.","search_term":"143 High Hill Road Jacksonville NC 100613789 Active 7711 Hallsboro Road Whiteville 100613644 8206 Sidbury Road Wilmington Pending"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find new Active over-1-acre houses under $300k near Wilmington.","search_term":"house for sale Burgaw Rocky Point Castle Hayne Wallace Bolivia NC 2 acres under $300000 septic brick ranch Active 2026"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find stick-built acreage homes Jacksonville and Whiteville under $300k.","search_term":"Jacksonville NC Whiteville NC brick ranch 1.5 acres under $275000 septic no HOA Active November 2026"}
- namespace: cursor
- toolName: WebSearch

### Turn 63 (Function)
[tool_response]
# Content from https://www.homescb.com/homes/143-High-Hill-Road/Jacksonville/NC/28540/183269143/

Page image: https://bt-photos.global.ssl.fastly.net/ncreg/1280_boomver_1_01f5fd782302828e4e90783aee329e48-1.jpg

143 High Hill Road, Jacksonville, NC 28540 (MLS #100613789) :: Coldwell Banker Sea Coast Advantage

# 143 High Hill Road 

 Jacksonville, NC 28540 

- $256,500
- STATUS: Active 
- ON SITE: 27 Days 
- MLS #: 100613789

 UPDATED: 62 min ago 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

## Description

Updated brick ranch home situated on 1.38 acres, conveniently located within a short drive of Camp Lejeune! This home features new LVP flooring throughout, fresh interior paint, and new light fixtures. The kitchen offers new granite countertops and a tile backsplash. Enjoy the spacious lot while still being close to Jacksonville's shopping and dining.

 $256,500 

- 3

BEDS
- 1.38

ACRES
- 2

BATHS
- 0

1/2 BATHS
- 1,659 

SQFT
- $155

$/SQFT

Neighborhood: Not In Subdivision 

Type: Single-Family Home

Built: 1960

County: Onslow 

Area: Jacksonville 

### School Information

 Elementary School: Other 

 Middle School: Southwest 

 High School: Dixon 

School District: Onslow 

### Description

Updated brick ranch home situated on 1.38 acres, conveniently located within a short drive of Camp Lejeune! This home features new LVP flooring throughout, fresh interior paint, and new light fixtures. The kitchen offers new granite countertops and a tile backsplash. Enjoy the spacious lot while still being close to Jacksonville's shopping and dining.

- ### Exterior Features

| Attached Carport Spaces | 1 |
| --- | --- |
| Attached Garage Spaces | 0 |
| Attached Garage YN | No |
| Carport Spaces | 1 |
| Construction Materials | Brick Wood Frame |
| Detached Garage Spaces | 0 |
| Entry Level | 1 |
| Exterior Finish | Brick |
| Fencing | None |
| Foundation Details | Crawl Space |
| Garage YN | No |
| Parking Features | Attached Carport |
| Parking Total | 0 |
| Patio And Porch Features | None |
| Roof | Architectural Shingle |
| Structure Type | Wood Frame Stick Built |
| View | None |
- ### Interior Features

| Basement | None |
| --- | --- |
| Building Area Total | 1659 |
| Cooling | Central Air |
| Cooling YN | Yes |
| Dining Room Type | Combination |
| Fireplace YN | No |
| Heating | Electric Heat Pump |
| Heating System Fuel Source | Electric |
| Heating YN | Yes |
| Interior Features | None |
| Levels | One |
| Primary Bedroom Level | Primary Living Area |
| Rooms | Utility Room Kitchen Bedroom 1 Bedroom 2 Living Room Master Bedroom |
| Rooms Total | 6 |
- ### Property Features

| Association YN | No |
| --- | --- |
| Cobra Zone YN | No |
| Frontage Type | See Remarks |
| Fuel Tank Owned Or Leased | Owned |
| Horse YN | No |
| In City Limits YN | No |
| Island Or Mainland | Mainland |
| Listing Terms | Cash Conventional USDA Loan VA Loan |
| New Construction YN | No |
| Property Sub Type | Single Family Residence |
| Road Frontage Type | City Street State Road |
| Secondary Subdivision | N/A |
| Sewer Provider | Septic Tank |
| Special Listing Conditions | Standard |
| Tax Amount | 1101.74 |
| Tax Year | 2026 |
| Utilities | Water Connected |
| Water Source | Public |
| Waterfront YN | No |
| Zoning | R-15 |

- Click to Interact

 Starting Address 

 Listing Address 

143 High Hill Road, Jacksonville, NC, 28540

 Directions 
- 

 The data relating to real estate on this web site comes in part from the Internet Data Exchange program of Hive MLS LLC, and is updated as of 2026-11-29T19:32:37.127. All information is deemed reliable but not guaranteed and should be independently verified. All properties are subject to prior sale, change, or withdrawal. Neither listing broker(s) nor Coldwell Banker Sea Coast Advantage shall be responsible for any typographical errors, misinformation, or misprints, and shall be held totally harmless from any damages arising from reliance upon these data. © 2026 Hive MLS LLC

#### 143 High Hill Road Jacksonville, NC 28540 

- Price: $256,500
- Status: Active
- On Site: 27 Days
- Updated: 62 min ago
- MLS #: 100613789

Area: Jacksonville

Elementary School: Other

Middle School: Southwest

High School: Dixon

School District: Onslow

###### Property Description

 Updated brick ranch home situated on 1.38 acres, conveniently located within a short drive of Camp Lejeune! This home features new LVP flooring throughout, fresh interior paint, and new light fixtures. The kitchen offers new granite countertops and a tile backsplash. Enjoy the spacious lot while still being close to Jacksonville's shopping and dining. 

Exterior Features

 Attached Carport Spaces 1 Attached Garage Spaces 0 Attached Garage YN No Carport Spaces 1 Construction Materials BrickWood Frame Detached Garage Spaces 0 Entry Level 1 Exterior Finish Brick Fencing None Foundation Details Crawl Space Garage YN No Parking Features Attached Carport Parking Total 0 Patio And Porch Features None Roof Architectural Shingle Structure Type Wood FrameStick Built View None 

Interior Features

 Basement None Building Area Total 1659 Cooling Central Air Cooling YN Yes Dining Room Type Combination Fireplace YN No Heating ElectricHeat Pump Heating System Fuel Source Electric Heating YN Yes Interior Features None Levels One Primary Bedroom Level Primary Living Area Rooms Utility Room Kitchen Bedroom 1 Bedroom 2 Living Room Master Bedroom Rooms Total 6 

 Association YN No Cobra Zone YN No Frontage Type See Remarks Fuel Tank Owned Or Leased Owned Horse YN No In City Limits YN No Island Or Mainland Mainland Listing Terms CashConventionalUSDA LoanVA Loan New Construction YN No Property Sub Type Single Family Residence Road Frontage Type City StreetState Road Secondary Subdivision N/A Sewer Provider Septic Tank Special Listing Conditions Standard Tax Amount 1101.74 Tax Year 2026 Utilities Water Connected Water Source Public Waterfront YN No Zoning R-15

### Turn 64 (Function)
[tool_response]
# Content from https://global.bhhs.com/homes-for-sale/7711-Hallsboro-Road-S-Whiteville-NC-28472-441597119

Page image: https://photos.prod.cirrussystem.net/169/2d2c44a12a86c3d87228c69db2c5339c/672276293.jpeg

Pending $ 95,000 

# 7711 Hallsboro Road S Whiteville, NC 28472 

 Single Family Residential

 2 Beds 

 1 Baths 

 960 Sq. Ft. 

 1.27 Acres Lot 

 

See All 16 Photos

 Courtesy: Shawn Bowman - SKB Global Enterprises, Inc. 

#### Description for 7711 Hallsboro Road S Whiteville, NC 28472 

Affordable housing does exist. Take advantage of this older brick ranch home just outside of Whiteville. This smaller 2 bedroom 1 bathroom home would be a perfect start home or an opportunity to downsize. Enjoy this low maintenance home in a quiet, rural setting off of Hallsboro Rd. Take advantage before this opportunity slips away. Offers will be reviewed after the property has been exposed on the MLS for 7 calendar days

#### Property Details 

 MLS# 100613644 Property Type Single Family, 1 Story Bedrooms 2 County Columbus Bathrooms 1 Full Year Built 1975 

 Lot Size 1.27 Acres 

 Water Private Water Stories 1 Construction Brick, Frame Sewer Septic Tank 

 Living Area 960 Sq. Ft. 

 Total Rooms 4 Garage Yes - 1 space Carport: Yes - 1 space Development Not In Subdivision Available Utilities Cable Available Other Utilities Cable Available 

School Information

 District Columbus County Schools Elementary Hallsboro / Artesia Elementary Middle Hallsboro High Whiteville 

 Bathrooms 

 Full Baths: 1 Bathrooms Total: 1

 Detailed Room Information 

Laundry
: Washer Hookup, In Kitchen

Kitchen
: Vented Exhaust Fan, Electric Range, Refrigerator

 Interior Features 

Appliances
: Vented Exhaust Fan, Refrigerator, Electric Range

Flooring
: Tile, Laminate, Carpet

Cooling
: Central Air, Heat Pump

Heating
: Electric Heating. Heat Pump, Forced Air.

Plumbing
: Electric Water Heater

Basement
: Crawl Space

Doors/Windows
: Window Coverings

Accessibility
: Ramps. Accessible Approach with Ramp.

 Exterior / Lot Features 

Parking
: 1 Garage Spaces. 1 Carport Spaces. 1 Parking Spaces. Covered, Concrete, Paved, Attached Garage Carport.

Exterior
: Brick, Frame

Patio
: Covered, Front Porch

Roof
: Shingle

Lot Dimensions
: 285x242x203x211

Zoning
: Residential

Fence
: None

Additional Exterior/Lot Features
: Front Porch.

 Driving Directions HWY 130 E to Hallsboro Rd. Home on Right.

 Financial Considerations 

 assessments $70,500 In Foreclosure 

 Tax/Property ID 1117.00-45-4435.000 Tax Amount $526 Tax Year 2026 

Terms: Cash, Conventional, FHA, USDA Loan, VA Loan 

#### Market Trends 

Active Market Trends

 Median list price Days On Market Properties For Sale 

Sold Market Trends

 Median sold price Sales-List Price Properties sold Median Sq. Ft. Price 

 Arrows indicate 90 day trend 

### This Property Has

### Turn 65 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [143 High Hill Rd, Jacksonville, NC 28540 - MLS 100613789 - Coldwell Banker](https://www.coldwellbankerhomes.com/nc/jacksonville/143-high-hill-rd/pid_74547430/)
2. [7711 Hallsboro Road S, Whiteville, NC, 28472 | MLS 100613644 | CapCenter](https://www.capcenter.com/homes/real-estate/7711-hallsboro-road-s-whiteville-nc-28472)
3. [8206 Sidbury Road, Wilmington, NC 28411 | MLS #100596247 | Zillow](https://www.zillow.com/homedetails/8206-Sidbury-Rd-Wilmington-NC-28411/54281090_zpid/)
4. [8206 Sidbury Road, Wilmington, NC 28411 (MLS #100596247) :: Carolina Coastal Group](https://www.carolinacoastalgroup.com/homes/8206-Sidbury-Road/Wilmington/NC/28411/180146593/)
5. [8206 Sidbury Road, Wilmington, NC 28411, Listing ID 100596247 - Howard Hanna](https://www.howardhanna.com/property/8206-sidbury-road-wilmington-nc-28411-370002263157)

Synthesis:
143 High Hill Rd, Jacksonville (MLS 100613789) is active at $256,500 [1]. 7711 Hallsboro Rd S, Whiteville (MLS 100613644) is pending at $95,000 [2]. 8206 Sidbury Rd, Wilmington (MLS 100596247) is active under contract/pending at $215,000 [3][4].

Highlights:
<result id="1">
<title>143 High Hill Rd, Jacksonville, NC 28540 - MLS 100613789 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/nc/jacksonville/143-high-hill-rd/pid_74547430/</url>
<content>143 High Hill Rd, Jacksonville, NC 28540 - MLS 100613789 - Coldwell Banker

# 143 High Hill Rd Jacksonville, NC 28540

View All Photos

 $256,500 

- For Sale
- Active
- Single Family
- 3 Beds
- 2 Full Baths
- 1,659 Sq. Ft.
- 1.38 Acres
- Updated 21 hours ago

- 31 Photos
- Map & Location
- Street View

Updated brick ranch home situated on 1.38 acres, conveniently located within a short drive of Camp Lejeune! This home features new LVP flooring throughout, fresh interior paint, and new light fixtures. The kitchen offers new granite countertops and a tile backsplash. Enjoy the spacious lot while still being close to Jacksonville's shopping and dining.

## Full Property Details for 143 High Hill Rd

### General

- Price: $256,500
- Taxes: $1,101 (2026)
- Status: Active
- Type: Single Family
- Source: 2253
- MLS ID: 100613789
- Updated: 11/23/2026
- Added to Site: 23 day(s) ago

### Interior

- Number of Rooms: 6
- Interior Features: None

### Rooms

#### Bathrooms

- Total Bathrooms: 2
- Full Bathrooms: 2

#### Bedrooms

- Total Bedrooms: 3
- Primary Bedroom: Primary Living Area

### Exterior

- Porch/Patio/Deck: None

### Parking

- Carport Spaces: 1
- Parking Features: Attached Carport

### Location

- County: Onslow
- Subdivision: Not In Subdivision 

### School Information

- High School District: Onslow
- Elementary School: Other
- Middle School: Southwest
- High School: Dixon

### Heating & Cooling

- Air Conditioning: Yes
- Cooling Type: Central Air
- Heating Type: Electric, Heat Pump

### Utilities

- Sewer: Septic Tank
- Water: Public
- Utility Description: Water Connected

### Structural Information

- Structure Type: Wood Frame, Stick Built
- Construction: Brick, Wood Frame
- Basement Desc.: None
- Roof: Architectural Shingle
- Entry Floor Number: 1
- Square Feet: 1,659
- Year Built: 1960

### Lot Features

- Lot Size (Acres): 1.38
- Lot Size (Sq. Ft.): 60,113
- Frontage: City Street, State Road
- Zoning: R-15
- Fencing (Description): None

### Financial Considerations

- For Sale: Yes
- Price Per Sq. Ft.: $154.61
- Assessment Amount: $168,205
- Tax Amount: $1,101.74
- Tax Year: 2026
- Terms: Cash, Conventional, USDA Loan, VA Loan

### Disclosures and Reports

- Special Conditions: Standard
- Property ID: 754-21

Listed by Turner Realty Team, Blair Turner

...

## Price & Sales History for 143 High Hill Rd Get Price Alerts and Save Property 

Date Details Price Change Source

11/01/2026 Listed $256,500 56.4% MLS

9/23/2026 Sold $164,000 — Public Record

Disclaimer: Historical sales information is derived from public records provided by the county offices. Information is not guaranteed and should be independently verified.

...

143 High Hill Road, Jacksonville, NC 28540 (MLS# 100613789) is a Single Family property with 3 bedrooms and 2 full bathrooms. 143 High Hill Road is currently listed for $256,500 and was received on November 01, 2026.</content>
</result>

<result id="2">
<title>7711 Hallsboro Road S, Whiteville, NC, 28472 | MLS 100613644 | CapCenter</title>
<url>https://www.capcenter.com/homes/real-estate/7711-hallsboro-road-s-whiteville-nc-28472</url>
<content>7711 Hallsboro Road S, Whiteville, NC, 28472 | MLS 100613644 | CapCenter

See all 16 photos

Pending

1 / 16

See all 16 photos

See all 16 photos

# 7711 Hallsboro Road S

Whiteville, NC, 28472

$95,000

- 2 beds
- 1 bath
- 960 sq ft
- 1.27 acres
- 1975 year built
- 25 days on market

...

Questions? Call (804) 648-4357 (1-804-648-4357)

## About this home

- Garage
- Central air

Affordable housing does exist. Take advantage of this older brick ranch home just outside of Whiteville. This smaller 2 bedroom 1 bathroom home would be a perfect start home or an opportunity to downsize. Enjoy this low maintenance home in a quiet, rural setting off of Hallsboro Rd. Take advantage before this opportunity slips away. Offers will be reviewed after the property has been exposed on the MLS for 7 calendar days

## Location

Google Maps

## Property details

Important details

Status

Pending

Date listed

10/31/2026

Time on Market

25 days

Property Type

Single Family Residence

List Price

$95,000

Price/Sq. Ft

$99

Living area

960 sq. feet

Lot Size

1.27 acres

Year Built

1975

County

Columbus

Community

Not In Subdivision

HOA

No

Interior details

Bathrooms

1 Full

Basement

Crawl Space

Heating

Heat Pump, Electric, Forced Air

Cooling

Central Air, Heat Pump

Rooms

4 Total, 2 Bedrooms

Appliances

Vented Exhaust Fan, Refrigerator, Electric Range, Electric Water Heater

Building & lot

### Building

Stories

1

Living Area

960 sq ft

Property Type

Single Family Residence

Year Built

1975

Flooring

Carpet, Laminate, Tile

Roof

Shingle

Construction

Brick, Frame

### Lot Info

Lot Size

1.27 acres

Lot Size (Sq Ft)

55,321 sq ft

Parcel Number

1117.00-45-4435.000

### Exterior Features

Fencing

None

Pool

No

### Parking

Parking Features

Covered, Concrete, Paved, Attached Carport

Garage

Yes

Carport

Yes (1 spaces)

...

Hallsboro / Artesia Elementary

Middle

...

High

...

### Utilities

Sewer

Septic Tank

Water

Private

...

Not In Subdivision

HOA

No

Zoning

...

### Taxes & Assessment

Tax Assessed Value

$70,500

Annual Tax

$526

Tax Year

2026

## Listing information

Listing Details

Service

Full Service

MLS System

HiveMLS

MLS ID

100613644

MLS Status

Pending

Listed by: SKB Global Enterprises, Inc.

*View disclosures

The data relating to real estate on this web site comes in part from the Internet Data Exchange program of Hive MLS, and is updated as of Nov 25, 2026. All information is deemed reliable but not guaranteed and should be independently verified. All properties are subject to prior sale, change, or withdrawal. Neither listing broker(s) nor CapCenter shall be responsible for any typographical errors, misinformation, or misprints, and shall be held totally harmless from any damages arising from reliance upon these data. © 2026 Hive MLS LLC</content>
</result>

<result id="3">
<title>8206 Sidbury Road, Wilmington, NC 28411 | MLS #100596247 | Zillow</title>
<url>https://www.zillow.com/homedetails/8206-Sidbury-Rd-Wilmington-NC-28411/54281090_zpid/</url>
<content>8206 Sidbury Road, Wilmington, NC 28411 | MLS #100596247 | Zillow

Under contract

$215,000

# 8206 Sidbury Road, Wilmington, NC 28411

3 beds

1 baths

1,292 sqft

Est.:

$1,386/mo

Single Family Residence Built in 1976 1.87 Acres Lot $-- Zestimate ® $166/sqft $-- HOA

## What's special

Presented for sale is this classic brick ranch-style home on almost 2 acres of land on the edge of Wilmington. This mature 3 bedroom/1bathroom home is surrounded by mature trees giving it great privacy and is loaded with potential. Enjoy a quiet and peaceful country setting while being just minutes away from Porter's Neck, Hampstead, and our beautiful local beaches. With a little ''sweat equity'', this home offers tremendous opportunity with plenty of room for expansion. Located outside of Wilmington City limits and with no HOA, this property gives a potential buyer tremendous flexibility to use their imagination on almost 2 acres of land. Call today to set up your private showing and begin building your little peaceful retreat just outside of Wilmington!</content>
</result>

<result id="4">
<title>8206 Sidbury Road, Wilmington, NC 28411 (MLS #100596247) :: Carolina Coastal Group</title>
<url>https://www.carolinacoastalgroup.com/homes/8206-Sidbury-Road/Wilmington/NC/28411/180146593/</url>
<content>8206 Sidbury Road, Wilmington, NC 28411 (MLS #100596247) :: Carolina Coastal Group

# 8206 Sidbury Road 

 Wilmington, NC 28411 

- $215,000
- STATUS: Active Under Contract 
- ON SITE: 90 Days 
- MLS #: 100596247

 Under Contract 

 UPDATED: 38 min ago 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

## Description

Presented for sale is this classic brick ranch-style home on almost 2 acres of land on the edge of Wilmington. This mature 3 bedroom/1bathroom home is surrounded by mature trees giving it great privacy and is loaded with potential. Enjoy a quiet and peaceful country setting while being just minutes away from Porter's Neck, Hampstead, and our beautiful local beaches. With a little ''sweat equity'', this home offers tremendous opportunity with plenty of room for expansion. Located outside of Wilmington City limits and with no HOA, this property gives a potential buyer tremendous flexibility to use their imagination on almost 2 acres of land. Call today to set up your private showing and begin building your little peaceful retreat just outside of Wilmington!

 $215,000 

- 3

BEDS
- 1.87

ACRES
- 1

BATHS
- 0

1/2 BATHS
- 1,292 

SQFT
- $166

$/SQFT

Neighborhood: Not In Subdivision 

Built: 1976

...

### Listing History

| Date | Days Ago | Event | New Price |
| --- | --- | --- | --- |
| Oct 6, 2026 | 37 days ago | Price Reduced : $-10,000 (-4.44%) | $215,000 |
| Aug 14, 2026 | 90 days ago | New on market | $225,000 |

- Click to Interact

 Starting Address 

 Listing Address 

8206 Sidbury Road, Wilmington, NC, 28411

 Directions 
- 

#### 8206 Sidbury Road Wilmington, NC 28411 

- Price: $215,000
- Status: Active Under Contract
- On Site: 90 Days
- Updated: 38 min ago
- MLS #: 100596247

| 3 Beds | 1 Baths | 0 ½ Baths | 1.87 Acres | 1,292 SQFT | $166 $/SQFT | 1976 Built |
| --- | --- | --- | --- | --- | --- | --- |

Neighborhood: Not In Subdivision

County: New Hanover

Area: Wilmington

Elementary</content>
</result>

<result id="5">
<title>8206 Sidbury Road, Wilmington, NC 28411, Listing ID 100596247 - Howard Hanna</title>
<url>https://www.howardhanna.com/property/8206-sidbury-road-wilmington-nc-28411-370002263157</url>
<content>8206 Sidbury Road, Wilmington, NC 28411, Listing ID 100596247 - Howard Hanna

# 8206 Sidbury Road Wilmington, NC 28411 

 Active

 $215,000 Est. Mortgage: $1,360/mo Get Pre-Qualified 

 Active 

 

beds

3

 bath

1

type

Single Family Home

sq.ft.

1,292

 Single Family Home 

Presented for sale is this classic brick ranch-style home on almost 2 acres of land on the edge of Wilmington. This mature 3 bedroom/1bathroom home is surrounded by mature trees giving it great privacy and is loaded with potential. Enjoy a quiet and peaceful country setting while being just minutes away from Porter's Neck, Hampstead, and our beautiful local beaches. With a little ''sweat equity'', this home offers tremendous opportunity with plenty of room for expansion. Located outside of Wilmington City limits and with no HOA, this property gives a potential buyer tremendous flexibility to use their imagination on almost 2 acres of land. Call today to set up your private showing and begin building your little peaceful retreat just outside of Wilmington!

...

- Living square feet: 1292
- For sale
- Tax year: 2025</content>
</result>
---


### Turn 66 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [200 Randolphville Rd NE, Bolivia, NC 28422 - MLS 100595868 - Coldwell Banker](https://www.coldwellbankerhomes.com/nc/bolivia/200-randolphville-road-ne/pid_73038308/)
2. [7655 Shaw Highway, Rocky Point, NC 28457 (MLS #100615650) :: Kinstle and Company](https://www.sellingthecoastalcarolinas.com/homes/7655-Shaw-Highway/Rocky-Point/NC/28457/183625929/)
3. [425 Colonial Landing Rd SE, Bolivia, NC 28422 - MLS 100593291 - Coldwell Banker](https://www.coldwellbankerhomes.com/nc/bolivia/425-colonial-landing-road-se/pid_72841034/)
4. [4841 Nc Hwy 133, Rocky Point, NC 28457 - MLS 100593424 - Coldwell Banker](https://www.coldwellbankerhomes.com/carolinas/4841-nc-hwy-133/pid_72854744/)
5. [5480 Rl Lewis Lane SE, Bolivia, NC, 28422 | MLS 100612786 | CapCenter](https://www.capcenter.com/homes/real-estate/5480-rl-lewis-lane-se-bolivia-nc-28422)

Synthesis:
The best match was 200 Randolphville Rd NE, Bolivia: a 5.52-acre brick ranch with septic, priced at $199,999, but it is now sale pending rather than active [1]. No currently active listing in these results meets all criteria: brick ranch, 2+ acres, septic, and under $300,000.

Highlights:
<result id="1">
<title>200 Randolphville Rd NE, Bolivia, NC 28422 - MLS 100595868 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/nc/bolivia/200-randolphville-road-ne/pid_73038308/</url>
<content># 200 Randolphville Rd NE Bolivia, NC 28422

View All Photos

 $199,999 Sale Pending 

- For Sale
- Pending
- Single Family
- 2 Beds
- 1 Full Bath
- 1 Partial Bath
- 1,410 Sq. Ft.
- 5.52 Acres
- 1 Car Garage
- Updated 3 days ago

 Property Description 

5.52 ACRES + BRICK RANCH + ENDLESS POTENTIAL!! Nestled among mature trees on a beautiful 5.52-acre homesite, this classic brick ranch offers 2 bedrooms, 1.5 baths and with an attached garage, sunroom, dedicated laundry room and plenty of room to spread out. This well-built brick ranch offers a solid starting point for thoughtful updates, personalization and the opportunity to create value over time. Several important improvements are already in place, including a metal roof installed in 2016 and a new septic tank installed in 2026. Inside, you'll find a functional ranch-style layout with plenty of potential, plus a sunroom offering additional space to relax and enjoy views of the peaceful property. Outside is where this property really shines. Enjoy the privacy of your own acreage, mature hardwoods, open yard space and wooded acreage, with room for gardens, outdoor projects, recreation, pets and more. Whether you're looking for a primary residence, investment opportunity or a property where you can put in some sweat equity, there is so much possibility here. Enjoy the peaceful feel of country living while still being convenient to everything Brunswick County has to offer -- approximately 15 minutes to Oak Island for beach days and coastal fun and 15 minutes to Leland for shopping, dining and everyday conveniences. More than five acres, a brick ranch, sunroom, dedicated laundry room, metal roof and new septic tank -- Bring your vision and come see the possibilities!

### General

- Price: $199,999
- Taxes: $759 (2025)
- Status: Pending
- Type: Single Family
- Source: 2253
- MLS ID: 100595868
- Updated: 8/20/2026
- Added to Site: 9 day(s) ago

...

### Utilities

- Sewer: Septic Tank
- Water: Public
- Utility Description: Cable High Speed, High Speed Internet

### Structural Information

- Structure Type: Stick Built, See Remarks
- Construction: See Remarks, Brick, Brick Veneer, Vinyl Siding
- Roof: Metal</content>
</result>

<result id="2">
<title>7655 Shaw Highway, Rocky Point, NC 28457 (MLS #100615650) :: Kinstle and Company</title>
<url>https://www.sellingthecoastalcarolinas.com/homes/7655-Shaw-Highway/Rocky-Point/NC/28457/183625929/</url>
<content># 7655 Shaw Highway 

 Rocky Point, NC 28457 

- $239,000
- STATUS: Active 
- ON SITE: 18 Days 
- MLS #: 100615650

 UPDATED: 35 min ago 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

## Description

Some properties are about the house. This one is about the land, the river, and the opportunity to make something special your own! Situated on 1.65 acres overlooking the Northeast Cape Fear River, this 1948 riverfront cottage sits atop an approximately 36-foot bluff, offering the kind of peace, privacy, and natural beauty that's getting harder to find. The property did not flood during Hurricane Florence, and with state-owned land adjoining the property and Holly Shelter Boat Ramp & Game Lands nearby, the setting is just as much a part of the appeal as the house itself. Built by the same family that has enjoyed it for generations, this approximately 1,100-square-foot cottage has 2 bedrooms, 1 bathroom, a living room, kitchen, and sunroom. Inside, you'll find hardwood floors, wood-paneled walls, and a wood-burning fireplace that speaks to the home's history. It's not fancy, and it hasn't been dressed up to pretend otherwise. It's an old-fashioned river cottage with plenty of character and plenty of projects for its next owner. Outside, the wooded 1.65-acre setting and elevated riverfront location offer a welcome escape from busy neighborhoods and crowded waterfront communities. Located along Shaw Highway between NC Highways 53 and 210, with convenient access to I-40, you're close to the Holly Shelter Wildlife Boat Ramp, Holly Shelter Shooting Range, and thousands of acres of Holly Shelter Game Land. Whether you enjoy boating, fishing, hunting, shooting sports, or simply getting away from it all, there's plenty to explore right nearby. The private well has recently been repaired, and the HVAC system is operational following recent repairs. The home does need substantial additional work, including septic replacement, and is being offered as-is. Inspections and septic replacement authorization are available to help buyers understand the property's condition before making an offer. Offered at $239,000, this isn't a turnkey riverfront retreat, and we're not pretending it is. But if you've been looking for 1.65 acres on the Northeast Cape Fear River where the setting steals the show, come see what 7655 Shaw Highway has to offer. Bring your imagination, your contractor, and an appreciation for a place with a little history!

 $239,000 

- 2

BEDS
- 1.65

ACRES
- 1

BATHS
- 0

1/2 BATHS
- 1,004 

SQFT
- $238

$/SQFT

Neighborhood: Not In Subdivision 

Built: 1947

Area: Rocky Point</content>
</result>

<result id="3">
<title>425 Colonial Landing Rd SE, Bolivia, NC 28422 - MLS 100593291 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/nc/bolivia/425-colonial-landing-road-se/pid_72841034/</url>
<content># 425 Colonial Landing Rd SE Bolivia, NC 28422

 $230,000 Just Listed

- For Sale
- Active
- Single Family
- 2 Beds
- 1 Full Bath
- 1 Partial Bath
- 952 Sq. Ft.
- 1.06 Acres
- Updated 4 days ago

 Property Description 

Exciting property opportunity with renovation head start located in Bolivia, NC, on the Lockwood Folly River. Situated in the Vineyard Landing, this home is tucked away on a private, 1-acre sanctuary lined with mature shade trees and fruit trees, walnut, fig and mulberry. Featuring its own private access to the river! The elevated main living level offers a bright open layout with 2 bedrooms and 1.5 bathrooms, illuminated by large double-hung windows that frame picturesque views. The home features durable block construction, a floored attic space with pull-down stairs, and a spacious enclosed ground level that is perfect for storage or a workshop. No HOA, the community features a private boat launch for residents just down the street on Launch Drive. This property is an excellent opportunity to bring your vision to life! While fully livable, this home is the perfect canvas for your custom coastal retreat or a profitable rental property. Call today and schedule your private tour!

### General

- Price: $230,000
- Taxes: $680 (2025)
- Status: Active
- Type: Single Family
- Source: 2253
- MLS ID: 100593291
- Updated: 8/2/2026
- Added to Site: 4 day(s) ago

...

### Utilities

- Sewer: Septic Tank
- Water: Well
- Utility Description: Private

### Structural Information

- Structure Type: Stick Built
- Construction: Block, Concrete, Stucco
- Roof: Shingle
- Entry Floor Number: 1
- Square Feet: 952
- Year Built: 2000

### Lot Features

- Lot Size (Acres): 1.06
- Lot Size (Sq. Ft.): 46,173
- Lot Dimensions: 70 x 469 x 105 x 38 x 545
- Frontage: Private Road, See Remarks, Dirt
- Lot Features: Water Access Comm</content>
</result>

<result id="4">
<title>4841 Nc Hwy 133, Rocky Point, NC 28457 - MLS 100593424 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/carolinas/4841-nc-hwy-133/pid_72854744/</url>
<content># 4841 Nc Hwy 133 Rocky Point, NC 28457

View All Photos

 $270,000 

- For Sale
- Active
- Single Family
- 3 Beds
- 2 Full Baths
- 2,072 Sq. Ft.
- 0.79 Acres
- 2 Car Garage

Bring your vision and restore this property to its former glory! Located along the highly traveled NC Highway 133 corridor in the growing Rocky Point community, this property offers exceptional potential for homeowners, investors, or entrepreneurs seeking a value-add opportunity. The existing home is ready for renovation and provides the perfect canvas to create your dream residence, rental investment, or future business location (subject to approvals). Currently zoned residential, the property may offer the potential for commercial rezoning, making it an attractive opportunity for those looking to capitalize on the area's continued growth and increasing demand for highway frontage. Conveniently located with easy access to Wilmington, Burgaw, and Interstate 40, this property combines visibility, accessibility, and future upside. Whether you're looking to renovate, invest, or explore future development possibilities, this is a rare opportunity to secure a property with both residential appeal and potential commercial value. Property is being sold as-is. Buyers should verify all zoning, rezoning potential, and intended uses with the appropriate governmental authorities.

...

### General

- Price: $270,000
- Taxes: $1,136 (2025)
- Status: Active
- Type: Single Family
- Source: 2253
- MLS ID: 100593424
- Updated: 9/12/2026
- Added to Site: 117 day(s) ago

...

### Utilities

- Sewer: Septic Tank
- Water: County Water
- Utility Description: Starlink

### Structural Information

- Structure Type: Wood Frame, Stick Built
- Construction: Vinyl Siding, Wood Frame

...

- Year Built: 1932

...

- Lot Size (Acres): 0.79</content>
</result>

<result id="5">
<title>5480 Rl Lewis Lane SE, Bolivia, NC, 28422 | MLS 100612786 | CapCenter</title>
<url>https://www.capcenter.com/homes/real-estate/5480-rl-lewis-lane-se-bolivia-nc-28422</url>
<content># 5480 Rl Lewis Lane SE

Bolivia, NC, 28422

$315,000

- 2 beds
- 1 bath
- 1,156 sq ft
- 2.88 acres
- 1930 year built
- 11 days on market

...

## About this home

- Central air

Renovated Cottage on 2.88 Private Acres - Minutes from Southport! Charming 1930 cottage completely updated inside and out, set on nearly 3 unrestricted acres with no HOA, just minutes from historic Southport. Major systems already handled: new metal roof, new HVAC, reinforced structural foundation, and fully encapsulated crawlspace with dehumidifier. Interior features a gutted/renovated bathroom, updated kitchen, and Cali LVP flooring throughout. Outdoor living shines with a new screened porch, expansive back deck, fully fenced backyard, and 8 raised garden beds. Established muscadine vines, show-stopping azaleas, plus fig trees add mature, established landscaping rarely found on newer builds. Electrical hook-ups already in place for guest quarters, rental income, wired shed, or multi-generational living. Rare opportunity for small-town charm with major maintenance done - move in and enjoy!

...

Important details

Status

Active

Date listed

10/27/2026

Time on Market

11 days

Property Type

Single Family Residence

List Price

$315,000

Price/Sq. Ft

$272

...

1,156 sq.

...

2.88 acres

...

### Utilities

Sewer

Septic Tank

Water

Well, Public</content>
</result>
---


### Turn 67 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Jacksonville NC Neighborhood Guide - The Whalen Team](https://www.desireewhalen.com/jacksonville-real-estate/)
2. [206 Sheffield Road, Jacksonville, NC 28546 (MLS #100608678) :: Carolina Coastal Group](https://www.carolinacoastalgroup.com/homes/206-Sheffield-Road/Jacksonville/NC/28546/181900798/)
3. [1525 7 Creeks Hwy, Whiteville, NC 28472 | MLS #100562942](https://www.compass.com/homedetails/1525-7-Creeks-Hwy-Whiteville-NC-28472/IT3IK_pid/)
4. [2895 Georgia Pacific Road, Whiteville, NC, 28472 | MLS 10202247 | CapCenter](https://www.capcenter.com/homes/real-estate/2895-georgia-pacific-road-whiteville-nc-28472)
5. [Whiteville, NC Homes under $200,000](https://www.homes.com/whiteville-nc/under-200k/)

Synthesis:
No exact 1.5-acre match appears in these results. The closest active options are 143 High Hill Rd, Jacksonville: brick ranch, 1.38 acres, $256,500, no HOA [1]; and 206 Sheffield Rd, Jacksonville: brick ranch, septic, no HOA, $190,000, but only 0.34 acres [2]. Whiteville’s active brick ranches are also under 0.5 acres [3][4].

Highlights:
<result id="1">
<title>Jacksonville NC Neighborhood Guide - The Whalen Team</title>
<url>https://www.desireewhalen.com/jacksonville-real-estate/</url>
<content>## Available Now in Jacksonville - Call Us About These Properties!

...

124 Rock Creek Dr S, Jacksonville $239,900 

Charming Brick Ranch in Rock Creek Golf Course Community - No HOA & No City Taxes! Discover the charm and potential of this single-story brick home located at 124 Rock C...

- 3 Beds
- 2 Baths

...

506 Tower Dr, Jacksonville $242,000 ▼ 

Charming 3 Bedroom, 2 Bathroom Brick Home - No HOA & No City Taxes! Welcome home to this beautiful 3-bedroom, 2-bathroom brick home in a great location! Offering timeles...

- 3 Beds

...

825 Ramsey Rd, Jacksonville $250,000 

Location, Privacy, and NO HOA! Welcome to 825 Ramsey Road, a charming 3-bedroom, 2-bath home situated on a spacious half-acre lot just outside Jacksonville city limits! S...

- 3 Beds
- 2 Baths

 

 143 High Hill Rd, Jacksonville $256,500 

Updated brick ranch home situated on 1.38 acres, conveniently located within a short drive of Camp Lejeune! This home features new LVP flooring throughout, fresh interior...

- 3 Beds
- 2 Baths</content>
</result>

<result id="2">
<title>206 Sheffield Road, Jacksonville, NC 28546 (MLS #100608678) :: Carolina Coastal Group</title>
<url>https://www.carolinacoastalgroup.com/homes/206-Sheffield-Road/Jacksonville/NC/28546/181900798/</url>
<content>206 Sheffield Road, Jacksonville, NC 28546 (MLS #100608678) :: Carolina Coastal Group

# 206 Sheffield Road 

 Jacksonville, NC 28546 

- $190,000
- STATUS: Active 
- ON SITE: 36 Days 
- MLS #: 100608678

 UPDATED: 45 min ago 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

## Description

Classic 3 bedroom brick ranch at a great price! $10,000 use as you choose allowance. Affordable-No HOA and no city taxes. This home features an updated kitchen with stainless steel appliances, and backsplash. Good size 1 car garage. Additionally out back you will will find a storage building. Located close to Camp Lejeune Piney Green Gate. This is a great opportunity for someone looking for a place to call home at great price. Schedule your viewing today.

 $190,000 

- 3

BEDS
- 0.34

ACRES
- 1

BATHS
- 1

1/2 BATHS
- 1,026 

SQFT
- $185

$/SQFT

Neighborhood: Montclair 

Built: 1973

...

Classic 3 bedroom brick ranch at a great price! $10,000 use as you choose allowance. Affordable-No HOA and no city taxes. This home features an updated kitchen with stainless steel appliances, and backsplash. Good size 1 car garage. Additionally out back you will will find a storage building. Located close to Camp Lejeune Piney Green Gate. This is a great opportunity for someone looking for a place to call home at great price. Schedule your viewing today.

- ### Exterior Features

| Attached Garage Spaces | 1 |
| --- | --- |
| Attached Garage YN | Yes |
| Carport Spaces | 0 |
| Construction Materials | Brick Veneer Wood Frame |
| Detached Garage Spaces | 0 |
| Entry Level | 1 |
| Exterior Finish | Brick Veneer |
| Fencing | None |
| Foundation Details | Crawl Space |
| Garage YN | Yes |
| Parking Features | Concrete |
| Parking Total | 1 |
| Patio And Porch Features | Covered Front Porch |
| Roof | Architectural Shingle |
| Structure Type | Wood Frame Stick Built |
| View | None |

...

- ### Property Features

| Association YN | No |
| --- | --- |
| Frontage Type | See Remarks |
| In City Limits YN | No |
| Island Or Mainland | Mainland |
| Listing Terms | Cash Conventional FHA USDA Loan VA Loan |
| New Construction YN | No |
| Property Sub Type | Single Family Residence |
| Road Frontage Type | Maintained |
| Secondary Subdivision | N/A |
| Sewer Provider | Septic Permit On File Septic Tank |
| Special Listing Conditions | Standard |
| Tax Amount | 1251.52 |
| Tax Year | 2026 |
| Utilities | Water Connected |
| Water Source | Community Water |
| Waterfront YN | No |
| Zoning | R-10 |

- Click to Interact

 Starting Address 

 Listing Address 

206 Sheffield Road, Jacksonville, NC, 28546

...

The data relating to real estate on this web site comes in part from the Internet Data Exchange program of Hive MLS LLC, and is updated as of 2026-11-13T07:36:09.02. All information is deemed reliable but not guaranteed and should be independently verified. All properties are subject to prior sale, change, or withdrawal. ... © 2026 Hive MLS LLC

...

Association YN No Frontage</content>
</result>

<result id="3">
<title>1525 7 Creeks Hwy, Whiteville, NC 28472 | MLS #100562942</title>
<url>https://www.compass.com/homedetails/1525-7-Creeks-Hwy-Whiteville-NC-28472/IT3IK_pid/</url>
<content>1525 7 Creeks Hwy, Whiteville, NC 28472 | MLS #100562942

1525 7 Creeks Hwy

Whiteville, NC 28472

$179,900

Price

3

Beds

1 Bath

1,124 Sq. Ft. $160 / Sq. Ft.

1,124 Sq. Ft.

$160 per Sq. Ft.

## Description

Beautifully Renovated 3 bedroom ranch on the skirts of Whiteville, this home sits on .46 of an acre. New appliances, heating & Air, flooring, and paint. Perfect for a family! Looking for its next owner! Beautifully Renovated 3 bedroom ranch on the skirts of Whiteville, this home sits on .46 of an acre. New appliances, heating & Air, flooring, and paint. Perfect for a family! Looking for its next owner!

...

## Property Details for 1525 7 Creeks Highway

Subdivision Name

Other

View

See Remarks

Waterfront

No

Waterfront Features

None

Zoning

r-15

LISTING UPDATED: 05/24/2026 10:56 AM

## Property Details for 1525 7 Creeks Highway

| Status | Active |
| --- | --- |
| MLS # | 100562942 |
| Days on Market | 60 |
| Taxes | $739 / year |
| HOA Fees | - |
| Condo/Co-op Fees | - |
| Property Type | Single Family |
| MLS Type | Residential / Single Family Residence |
| Year Built | 1972 |
| Lot Size | 0.44 AC / 19,166 SF |
| County | Columbus County |

...

## Building Information for 1525 7 Creeks Highway

...

$62

HOA Dues

$0

...

Taxes and HOA

- Tax Other Assessment Amount Frequency: None
- Association: No

- Parcel Number: 0197.00-80-7393.000

...

- Living Area Range: 1000 - 1199
- Style: STR

- Building Area Total: 1124.0
- Frontage Type: See Remarks
- Lot Size Acres: 0.44
- Lot Size Area: 0.44
- Lot Size Square Feet: 19166.0
- Lot Size Dimensions: 100x195x99x196
- Lot Size Units: Acres
- Living Area: 1124.0
- Living Area Units: Square Feet
- Structure Type: Wood Frame, Stick Built

...

Utilities

- Sewer Provider: Septic Tank
- Utilities: None

- Water Source: Well

Exterior Features

- Exterior Finish: Brick
- Accessibility Features: None

- Construction Materials: Brick, Wood Frame

...

| Date | Event & Source | Price | Appreciation |
| --- | --- | --- | --- |
| Mar 27, 2026 | Listed (Active) NCRMLS #100562942 | $179,900 | — |</content>
</result>

<result id="4">
<title>2895 Georgia Pacific Road, Whiteville, NC, 28472 | MLS 10202247 | CapCenter</title>
<url>https://www.capcenter.com/homes/real-estate/2895-georgia-pacific-road-whiteville-nc-28472</url>
<content># 2895 Georgia Pacific Road

Whiteville, NC, 28472

$189,900

- 3 beds
- 2 baths
- 1,209 sq ft
- 0.46 acres
- 1966 year built

$3,614

...

## About this home

- Private pool
- Attached garage
- Central air

Three-bedroom, two-bath brick ranch with a large in-ground pool for under $200,000! This home offers single-level living, new carpet, and the added bonus of an in-ground pool, perfect for relaxing or entertaining!

## Location

Google Maps

## Property details

Important details

Status

Active

Date listed

11/6/2026

Time on Market

46 hours

Property Type

Single Family Residence

List Price

$189,900

Price/Sq. Ft

$157

Living area

1,209 sq. feet

Lot Size

0.46 acres

Year Built

1966

County

Columbus

Community

Not in a Subdivision

HOA

No

Interior details

Bathrooms

2 Full

Basement

Crawl Space

Cooling

Central Air

Rooms

6 Total, 3 Bedrooms

Building & lot

### Building

Architectural Style

Ranch

Stories

1

Living Area

1,209 sq ft

Property Type

Single Family Residence

Year Built

1966

Flooring

Carpet

Roof

Shingle

Construction

Brick, Frame

### Lot Info

Lot Size

0.46 acres

Lot Size (Sq Ft)

20,038 sq ft

Parcel Number

0260.00-39-4788.000

### Exterior Features

Fencing

Fenced

Pool

Yes - Diving Board, In Ground, Private

### Parking

Parking Features

Attached, Garage

Garage

Yes (Attached)

### Ownership

Community details

...

### Utilities

### Neighborhood

Subdivision

Not in a Subdivision

HOA

No

### Taxes & Assessment

Tax Assessed Value

$97,000

Annual Tax

$1,068

Tax Year

2026</content>
</result>

<result id="5">
<title>Whiteville, NC Homes under $200,000</title>
<url>https://www.homes.com/whiteville-nc/under-200k/</url>
<content>For Sale

26

# Whiteville, NC Homes under $200,000

/7

$150,000

- 1,025 Sq Ft
- 1 Bath
- 3 Beds

837 Pinewood Dr, Whiteville, NC 28472

Renovated Brick Beauty in the Heart of Whiteville - Move-In or Invest! 837 Pinewood Drive | Whiteville, NC | 3 Bed | 1 Bath | $150,000Welcome to 837 Pinewood Drive, a charming 3-bedroom, 1-bath brick ranch that's been thoughtfully remodeled and updated--offering comfort, convenience, and value all in one. Whether you're looking for your next home or an investment property with a tenant already in

Brett Baxley

J. Ray Realty, LLC

...

837 Pinewood Dr, Whiteville, NC 28472

...

/38

$160,000

- 1,400 Sq Ft
- 2 Baths
- 3 Beds

34 Joseph Ln, Whiteville, NC 28472

Affordable country living on 1.3 acres just outside Whiteville--no HOA, no city taxes, and virtually no restrictions. This 3 bed, 2 bath doublewide sits in a quiet area beside an open farm field, offering peaceful views and room to spread out. With brick underpinning, a metal roof, and a covered front porch, the home has good structure and plenty of potential with TLC.Three outbuildings add tons

Trung Nguyen eXp Realty

34 Joseph Ln, Whiteville, NC 28472

/15

$115,000

- 924 Sq Ft
- 2 Baths
- 2 Beds

3992 Joe Brown Hwy N, Whiteville, NC 28472

2 bedroom 2 bath 2014 singlewide home sitting on 1 acre of land is waiting for a new owner. Its in great shape. Its on county water and has a septic tank. Roof & AC are both 2014. Call today for your tour! Easy access to Hwy 76 an Hwy 74. Close to everything! Only 45 minutes to North Myrtle Beach SC and 1 hour to Wilmington NC. Listed as Real Property.

Trina Strickland Only Way Realty Carolina Grand Strand Properties

3992 Joe Brown Hwy N, Whiteville, NC 28472

...

$169,000

- 1,248 Sq Ft
- 2 Baths
- 3 Beds

47 Valley Acres Dr, Whiteville, NC 28472

Welcome home! This 3 bedroom and 2 bathroom home was fully renovated in 2023. It has a new roof, new HVAC, new floors, new windows, and new doors. You will love the large lot with endless possibilities. It is outside of the city limits yet still convenient to town. Don't miss the opportunity to make this home yours. No HOA.

Hilary Kennedy Live Oaks Realty

47 Valley Acres Dr, Whiteville, NC 28472</content>
</result>
---

Title: Jacksonville NC Neighborhood Guide - The Whalen Team
URL: https://www.desireewhalen.com/jacksonville-real-estate/
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\3db8dd23-c64d-4eb8-ba26-80e96826dbb4.txt
Size: 25.2 KB, 940 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---


### Turn 68 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Check Vineyard Landing Bolivia listing for HOA, acres, Active status.","search_term":"425 Colonial Landing Rd SE Bolivia NC 100593291 HOA septic Active"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find new Pender County acreage houses under $300k listed since late November.","search_term":"Pender County NC homes for sale 2 acres under $289000 stick built septic November 2026"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find Duplin and Bladen acreage houses under $300k within an hour of Wilmington.","search_term":"Wallace NC Burgaw NC Atkinson NC house 1.2 acres brick septic under $250000 Active 2026"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Check 47 Valley Acres Whiteville lot size and construction.","search_term":"47 Valley Acres Dr Whiteville NC listing acres manufactured septic"}
- namespace: cursor
- toolName: WebSearch

### Turn 69 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [425 Colonial Landing Road SE, Bolivia, NC 28422 (MLS #100593291) :: Kinstle and Company](https://www.sellingthecoastalcarolinas.com/homes/425-Colonial-Landing-Road-SE/Bolivia/NC/28422/179619469/)
2. [425 Colonial Landing Road SE, Bolivia, NC 28422 | MLS 100593291 | Listing Information | Berkshire Hathaway HomeServices Carolina Premier Properties | Berkshire Hathaway HomeServices Carolina Premier Properties](https://global.bhhs.com/homes-for-sale/425-Colonial-Landing-Road-SE-Bolivia-NC-28422-436737812)
3. [425 Colonial Landing Rd SE, Bolivia, NC 28422 - MLS 100593291 - Coldwell Banker](https://www.coldwellbankerhomes.com/nc/bolivia/425-colonial-landing-road-se/pid_72841034/)
4. [425 Colonial Landing Road SE, Bolivia, NC 28422, Listing ID 100593291 - Howard Hanna](https://www.howardhanna.com/property/425-colonial-landing-road-southeast-bolivia-nc-28422-370002307070)
5. [425 Colonial Landing Road SE, Bolivia, NC 28422 | MLS #100593291 | Intracoastal Realty](https://www.intracoastalrealty.com/realestate/details/63852285/425-colonial-landing-road-se-bolivia-nc-28422)

Synthesis:
425 Colonial Landing Rd SE, Bolivia, NC (MLS 100593291) is active, has no HOA/association, and uses a septic tank for sewer service. [1][2]

Highlights:
<result id="1">
<title>425 Colonial Landing Road SE, Bolivia, NC 28422 (MLS #100593291) :: Kinstle and Company</title>
<url>https://www.sellingthecoastalcarolinas.com/homes/425-Colonial-Landing-Road-SE/Bolivia/NC/28422/179619469/</url>
<content>425 Colonial Landing Road SE, Bolivia, NC 28422 (MLS #100593291) :: Kinstle and Company

# 425 Colonial Landing Road SE 

 Bolivia, NC 28422 

- $220,000
- STATUS: Active 
- ON SITE: 103 Days 
- MLS #: 100593291

 UPDATED: 22 min ago 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

## Description

Exciting property opportunity with renovation head start located in Bolivia, NC, on the Lockwood Folly River. Situated in the Vineyard Landing, this home is tucked away on a private, 1-acre sanctuary lined with mature shade trees and fruit trees, walnut, fig and mulberry. Featuring its own private access to the river! The elevated main living level offers a bright open layout with 2 bedrooms and 1.5 bathrooms, illuminated by large double-hung windows that frame picturesque views. The home features durable block construction, a floored attic space with pull-down stairs, and a spacious enclosed ground level that is perfect for storage or a workshop. No HOA, the community features a private boat launch for residents just down the street on Launch Drive. This property is an excellent opportunity to bring your vision to life! While fully livable, this home is the perfect canvas for your custom coastal retreat or a profitable rental property. Call today and schedule your private tour!

 $220,000 

- 2

BEDS
- 1.06

ACRES
- 1

BATHS
- 1

1/2 BATHS
- 952 

SQFT
- $231

...

- ### Property Features

| Association Amenities | Ramp See Remarks |
| --- | --- |
| Association YN | No |
| Frontage Type | River |
| In City Limits YN | No |
| Island Or Mainland | Mainland |
| Listing Terms | Cash Conventional |
| Lot Features | Water Access Comm |
| New Construction YN | No |
| Property Sub Type | Single Family Residence |
| Road Frontage Type | Private Road See Remarks Dirt |
| Secondary Subdivision | N/A |
| Sewer Provider | Septic Tank |
| Special Listing Conditions | Probate Listing |
| Tax Amount | 680.58 |
| Tax Year | 2025 |
| Utilities | Private |
| Water Source | Well |
| Waterfront Features | Water Access Comm |
| Waterfront YN | Yes |
| Zoning | Co-R-7500 |

### Listing History

| Date | Days Ago | Event | New Price |
| --- | --- | --- | --- |
| Oct 12, 2026 | 31 days ago | Price Reduced : $-10,000 (-4.35%) | $220,000 |
| Aug 1, 2026 | 103 days ago | New on market | $230,000 |

...

Listing Address 

425 Colonial Landing Road SE, Bolivia, NC, 28422

...

The data relating to real estate on this web site comes in part from the Internet Data Exchange program of Hive MLS LLC, and is updated as of 2026-11-13T17:36:20.123. All information is deemed reliable but not guaranteed and should be independently verified. All properties are subject to prior sale, change, or withdrawal. ... © 2026 Hive MLS LLC

...

Property Features

 Association Amenities RampSee Remarks Association YN No Frontage Type River In City Limits YN No Island Or Mainland Mainland Listing Terms CashConventional Lot Features Water Access Comm New Construction YN No Property Sub Type Single Family Residence Road Frontage Type Private RoadSee RemarksDirt Secondary Subdivision N/A Sewer Provider Septic Tank Special Listing Conditions Probate Listing Tax Amount 680.58 Tax Year 2025 Utilities Private Water Source Well Waterfront Features Water Access Comm Waterfront YN Yes Zoning Co-R-7500</content>
</result>

<result id="2">
<title>425 Colonial Landing Road SE, Bolivia, NC 28422 | MLS 100593291 | Listing Information | Berkshire Hathaway HomeServices Carolina Premier Properties | Berkshire Hathaway HomeServices Carolina Premier Properties</title>
<url>https://global.bhhs.com/homes-for-sale/425-Colonial-Landing-Road-SE-Bolivia-NC-28422-436737812</url>
<content>FOR SALE $ 220,000 

# 425 Colonial Landing Road SE Bolivia, NC 28422 

 Single Family Residential

 2 Beds 

 1 

 Baths 

1 Half 

 952 Sq. Ft. 

 1.06 Acres Lot

...

#### Description for 425 Colonial Landing Road SE Bolivia, NC 28422 

Exciting property opportunity with renovation head start located in Bolivia, NC, on the Lockwood Folly River. Situated in the Vineyard Landing, this home is tucked away on a private, 1-acre sanctuary lined with mature shade trees and fruit trees, walnut, fig and mulberry. Featuring its own private access to the river! The elevated main living level offers a bright open layout with 2 bedrooms and 1.5 bathrooms, illuminated by large double-hung windows that frame picturesque views. The home features durable block construction, a floored attic space with pull-down stairs, and a spacious enclosed ground level that is perfect for storage or a workshop. No HOA, the community features a private boat launch for residents just down the street on Launch Drive. This property is an excellent opportunity to bring your vision to life!

...

#### Property Details 

 MLS# 100593291 Property Type Single Family, 1 Story Bedrooms 2 County Brunswick Bathrooms 1 Full/1 Half Year Built 2000 

 Lot Size 1.06 Acres 

 Water Well Stories 1 Construction Block, Concrete, Stucco, See Remarks Sewer Septic Tank 

 Living Area 952 Sq. Ft. 

 Total Rooms 4 Development Vineyard Landing</content>
</result>

<result id="3">
<title>425 Colonial Landing Rd SE, Bolivia, NC 28422 - MLS 100593291 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/nc/bolivia/425-colonial-landing-road-se/pid_72841034/</url>
<content>425 Colonial Landing Rd SE, Bolivia, NC 28422 - MLS 100593291 - Coldwell Banker

# 425 Colonial Landing Rd SE Bolivia, NC 28422

 $230,000 Just Listed

- For Sale
- Active
- Single Family
- 2 Beds
- 1 Full Bath
- 1 Partial Bath
- 952 Sq. Ft.
- 1.06 Acres
- Updated 4 days ago

 Property Description 

Exciting property opportunity with renovation head start located in Bolivia, NC, on the Lockwood Folly River. Situated in the Vineyard Landing, this home is tucked away on a private, 1-acre sanctuary lined with mature shade trees and fruit trees, walnut, fig and mulberry. Featuring its own private access to the river! The elevated main living level offers a bright open layout with 2 bedrooms and 1.5 bathrooms, illuminated by large double-hung windows that frame picturesque views. The home features durable block construction, a floored attic space with pull-down stairs, and a spacious enclosed ground level that is perfect for storage or a workshop. No HOA, the community features a private boat launch for residents just down the street on Launch Drive. This property is an excellent opportunity to bring your vision to life! While fully livable, this home is the perfect canvas for your custom coastal retreat or a profitable rental property. Call today and schedule your private tour!

### General

- Price: $230,000
- Taxes: $680 (2025)
- Status: Active
- Type: Single Family
- Source: 2253
- MLS ID: 100593291
- Updated: 8/2/2026
- Added to Site: 4 day(s) ago

...

### Location

- County: Brunswick
- Subdivision: Vineyard Landing

...

### Utilities

- Sewer: Septic Tank
- Water: Well
- Utility Description: Private

###

...

- Lot Size (Sq.

...

- Lot Features: Water Access Comm

...

- For Sale: Yes
- Price Per Sq. Ft.: $241.6
- Assessment Amount: $169,760
- Tax Amount: $680.58
- Tax Year: 2025
- Terms: Cash, Conventional

### Disclosures and Reports

- Special Conditions: Probate Listing
- Legal Description: L 122 S 5 VINEYARD LANDING PLAT P/85
- Property ID: 168ea033

Listed by Kinstle & Company LLC., Jessica R Knight</content>
</result>

<result id="4">
<title>425 Colonial Landing Road SE, Bolivia, NC 28422, Listing ID 100593291 - Howard Hanna</title>
<url>https://www.howardhanna.com/property/425-colonial-landing-road-southeast-bolivia-nc-28422-370002307070</url>
<content>425 Colonial Landing Road SE, Bolivia, NC 28422, Listing ID 100593291 - Howard Hanna

# 425 Colonial Landing Road SE Bolivia, NC 28422 

 Active

 $220,000 Est. Mortgage: $1,392/mo Get Pre-Qualified 

 Active 

 

beds

2

full bath

1

partial bath

1

type

Single Family Home

sq.ft.

952

Listing ID

 Single Family Home 

Exciting property opportunity with renovation head start located in Bolivia, NC, on the Lockwood Folly River. ... No HOA, the community features a private boat launch for residents just down the street on Launch Drive.

...

### Exterior Features

...

- Lot acreage is: 1.06
- Lot dimension is: 70x469x105x38x545
- Waterfront lot
- Lot has river view
- Lot sqft: 46173
- Lot on private road
- Subdivision: Vineyard Landing
- Road frontage: Private Road,See Remarks
- Frontage: River
- Shingle roof
- Paved driveway
- Well water
- Septic system
- Levels in property: One
- Total square feet: 952
- Living square feet: 952
- For sale
- Tax year: 2025</content>
</result>

<result id="5">
<title>425 Colonial Landing Road SE, Bolivia, NC 28422 | MLS #100593291 | Intracoastal Realty</title>
<url>https://www.intracoastalrealty.com/realestate/details/63852285/425-colonial-landing-road-se-bolivia-nc-28422</url>
<content>50 Photos 

$220,000

- 2 bd
- 1 ba
- 1 partial ba
- 952 sqft
- 1.06 acres

425 Colonial Landing Road SE Bolivia, NC 28422

Single Family

Active 

Get PreApproved

- Photo Gallery

Images
- Share

Share

Exciting property opportunity with renovation head start located in Bolivia, NC, on the Lockwood Folly River. Situated in the Vineyard Landing, this home is tucked away on a private, 1-acre sanctuary lined with mature shade trees and fruit trees, walnut, fig and mulberry. Featuring its own private access to the river! The elevated main living level offers a bright open layout with 2 bedrooms and 1.5 bathrooms, illuminated by large double-hung windows that frame picturesque views. The home features durable block construction, a floored attic space with pull-down stairs, and a spacious enclosed ground level that is perfect for storage or a workshop. No HOA, the community features a private boat launch for residents just down the street on Launch Drive. This property is an excellent opportunity to bring your vision to life! While fully livable, this home is the perfect canvas for your custom coastal retreat or a profitable rental property. Call today and schedule your private tour!

- Property Type

Residential
- Lot

1.06 acres

### General

#### Association/HOA

- Association Amenities: Ramp,See Remarks
- Association: No

...

#### Building Information

- New Construction: No
- Year Built: 2000

#### Location/Region

- County Or Parish: Brunswick
- Subdivision Name: Vineyard Landing

#### Tax Information

- Tax Assessed Value: 169760
- Tax Year: 2025

#### General Information

- Furnished: Unfurnished
- Listing Terms: Cash,Conventional
- Parcel Number: 168ea033
- Property Sub Type: Single Family Residence
- Property Type: Residential
- Special Listing Conditions: Probate Listing
- Zoning: Co-R-7500

...

- Lot Size Units: Acres
- Water Source: Well

...

#### General Information

- Fencing: None
- Road Frontage Type: Private Road,See Remarks,Dirt
- Utilities: Private

...

## History

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 10/12/2026 Source: Hive MLS | Price Reduction | $220,000 -4.3% | |
| 8/1/2026 Source: Hive MLS | Added to Database | August 01, 2026 | |</content>
</result>
---


### Turn 70 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Pender County NC Homes under $300,000](https://www.homes.com/pender-county-nc/under-300k/)
2. [0 2 N Us Hwy 117 N, Willard, NC 28478 · $95,000 · 1.6 ac lot](https://www.buddyblake.com/property/0-2-n-us-hwy-117-n-willard-nc-28478)
3. [Lot 4 Us Hwy 117, Burgaw, NC 28425 (MLS #100577631) :: Kinstle and Company](https://www.sellingthecoastalcarolinas.com/homes/Lot-4-Us-Hwy-117/Burgaw/NC/28425/176998571/)
4. [1-2 Church St, Willard, NC 28478 | MLS #100598329](https://www.compass.com/homedetails/1-2-Church-St-Willard-NC-28478/2FECD0_pid/)
5. [N Us Hwy 117 N, Willard, NC 28478 | MLS 100617509 | Listing Information | Real Estate Website](https://www.rdeskwebsite.com/landlots-for-sale/N-Us-Hwy-117-N-Willard-NC-28478-442323465)

Synthesis:
197 E Marney Dr, Burgaw is the clear match: a 1998 stick-built 3-bed/2-bath, 1,656-sq-ft home on 2.5 acres for $219,999; it needs light renovations. [1] The other listed homes are under two acres, while the 2+ acre options are vacant land with septic permits, not homes. [2][3][4][5]

Highlights:
<result id="1">
<title>Pender County NC Homes under $300,000</title>
<url>https://www.homes.com/pender-county-nc/under-300k/</url>
<content>Pender County NC Real Estate & Homes under $300,000 - Homes.com

For Sale

71

# Pender County NC Homes under $300,000

/15

$209,500

- 1,190 Sq Ft
- 2 Baths
- 3 Beds

103 Mcgill Dr, Burgaw, NC 28425

Attention byers! Neat & Clean 3Bdr/2ba Starter home on .97 of an acre just of Hwy 421. New roof and well with all appliances. 15 min ride to downtown Burgaw and a short 25minutes to Downtown Wilmington, The lot has been cleared and has many possibilities!

Cisco Cardoso

Cardoso & Company

(910) 776-4569

103 Mcgill Dr, Burgaw, NC 28425

...

/23

$299,000

- 1,088 Sq Ft
- 2 Baths
- 3 Beds

101 Holiday Dr, Hampstead, NC 28443

This 3 bedroom 2 full bath stick built home in South Hampstead sits on a generous half acre lot with brand new HVAC, LVP floors and tankless hot water heater is the perfect investment for a first time home buyer or someone looking to move in the Topsail School District. This area is booming with growth, a new school is being built just down the road and finding homes with no HOA at this price is

Andrew Smith Coastal Realty Associates LLC

101 Holiday Dr, Hampstead, NC 28443

/23

$294,350

- 1,039 Sq Ft
- 2 Baths
- 3 Beds

1510 State Highway 210, Hampstead, NC 28443

Located in south Hampstead this .49 acre home has NO HOA and offers 3 bedrooms with 2 full bathrooms with mature landscaping and low maintenance. Updated inside and out with two new decks, quartz countertops, LVP flooring throughout, tile shower, new HVAC, fixtures, appliances including refrigerator and more. Priced to sell and located across from the new elementary and middle school that is

Andrew Smith Coastal Realty Associates LLC

...

/19

$289,000

- 1,696 Sq Ft
- 1.5 Baths
- 3 Beds

970 Harrison Creek Rd, Rocky Point, NC 28457

Bordering the community of Hampstead, this three bedroom, one and one-half bath brick ranch is off the beaten path. Plenty of room to spread out on one-acre of land. Where do you get one-acre with a home around Hampstead for this price? Home has a new roof, HVAC, windows, flooring, led lighting, and paint. Make sure to check out the school district! Only 19 miles when you head to the beach at

Wendy Diaz Southeastern Real Estate Co, Inc.

...

/20

$219,999

- 1,656 Sq Ft
- 2 Baths
- 3 Beds

197 E Marney Dr, Burgaw, NC 28425

Charming 3-bed, 2-bath home on 2.5 acres in Burgaw, NC. Built in 1998 with 1,656 sq ft of living space. Great opportunity for investors--light renovations needed to unlock full potential. Peaceful rural setting with plenty of outdoor space. Don't miss this value-add gem!

Andrea Ochoa Collective Realty LLC

197 E Marney Dr, Burgaw, NC 28425

...

/10

$271,000

- $12,991 per Acre
- 21 Acres
- Land

20.86 Acre Crooked Run Rd, Willard, NC 28478

Unlock the potential of this stunning 20.86-acre parcel located in the sought after Penderlea area. This expansive lot offers a perfect blend of natural beauty and convenience, making it ideal for your potential dream home, recreational activities, or a smart investment opportunity. There is ample space to create your vision, whether it's a private estate, hobby farm, or recreational haven. Enjoy

Jamie Crist BlueCoast Realty Corporation

20.86 Acre Crooked Run Rd, Willard, NC 28478

...

/8

$240,000

- $25,000 per Acre
- 10 Acres
- Land

0 Crooked Run, Willard, NC 28478

Beautiful 9.6 acres with large wired red workshop. There is a well and septic already on the property. Seller is only selling this property with the home next door MLS #100494578

Tammy Barnes Coldwell Banker Sea Coast Advantage

0 Crooked Run, Willard, NC 28478

...

/43

$289,500

- 1,802 Sq Ft
- 2 Baths
- 3 Beds

2274 New Rd, Burgaw, NC 28425

This well maintained home, less than four years old, is perfectly situated on 1.24 acres of land in Burgaw, NC, offering both space and privacy without the worry of flooding. The open-concept design creates a bright and inviting atmosphere, featuring three spacious bedrooms, two bathrooms, and a dedicated office space ideal for remote work</content>
</result>

<result id="2">
<title>0 2 N Us Hwy 117 N, Willard, NC 28478 · $95,000 · 1.6 ac lot</title>
<url>https://www.buddyblake.com/property/0-2-n-us-hwy-117-n-willard-nc-28478</url>
<content>0 2 N Us Hwy 117 N, Willard, NC 28478 · $95,000 · 1.6 ac lot

$95,000

# 0 2 N Us Hwy 117 N Willard, NC 28478

Listed 2 days ago (Nov 20, 2026) · Status checked with the MLS Nov 22, 6:29 AM

Listed by Coldwell Banker Sea Coast Advantage

‹ › 1 / 6

(910) 395‑1000 · a real person answers

## About this home

Room to grow on 1.60 acres, with a septic permit for a 5-bedroom, 3-bath home. It's partially cleared and ready for your modular or stick-built home, and the remaining trees give natural privacy without a clear-cut look. Electric service has been run to the lot, and a well permit application has been submitted. Zoned RA and the lot is not in a FEMA flood hazard area. All the initial work has been completed and ready to start building. It's about 10 minutes to Burgaw or Wallace, 5 minutes to I-40 and Central Pender Park, and about 30 minutes to Wilmington.

## Facts

Type

Residential Lot

Lot

1.6 acres

County

Pender

Water

Well, Private

Listed

Nov 20, 2026

MLS #

...

0 2 N Us Hwy 117 N is listed at $95,000 as of November 22, 2026. Status: for sale.</content>
</result>

<result id="3">
<title>Lot 4 Us Hwy 117, Burgaw, NC 28425 (MLS #100577631) :: Kinstle and Company</title>
<url>https://www.sellingthecoastalcarolinas.com/homes/Lot-4-Us-Hwy-117/Burgaw/NC/28425/176998571/</url>
<content># Lot 4 Us Hwy 117 

 Burgaw, NC 28425 

- $99,000
- STATUS: Active 
- ON SITE: 167 Days 
- MLS #: 100577631

 UPDATED: 59 min ago 

 

 

 

 

 

 

 

 

 

 

 

 

## Description

Over two acre lot located in St. Helena Township, a farming and residential community off Hwy 117 between Rocky Point and Burgaw. Nice wooded lot in a rural country setting with paved road frontage, suitable for your site built or modular home. No manufactured homes allowed. Great for horses, vineyards or gentleman's farm. A current septic permit has been issued for a 3 bedroom home. Great chance to own acreage only 20+ minutes from Wilmington. Not in a flood zone! Three other lots adjacent also for sale.

 $99,000 

- 0

BEDS
- 2.17

ACRES
- 0

BATHS
- 0

1/2 BATHS

Neighborhood: St Helena 

Type: Vacant Land / Lots

County: Pender 

Area: Burgaw

...

Nice wooded lot in a rural country setting with paved road frontage, suitable for your site built or modular home. No manufactured homes allowed. Great for horses, vineyards or gentleman's farm. A current septic permit has been issued for a 3 bedroom home. Great chance to own acreage only 20+ minutes from Wilmington. ... Three other lots adjacent also for sale.

...

| Current Use | Vacant |
| Federal Flood Insurance Available YN | No |

...

| In City Limits YN | Yes |
| Island Or Mainland | Mainland |
| Listing Terms | Cash Conventional |
| Lot Features | Wooded |
| Lot Number | 4 |
| Other Structures | None |
| Property Sub Type | Residential Lot |
| Road Frontage Type | Maintained City Street State Road Paved |
| Road Surface Type | Paved |
| Secondary Subdivision | N/A |
| Sewer Provider | Septic Permit On File |
| Soil Evaluation | Soil Evaluation - Yes |
| Special Listing Conditions | Standard |
| Tax Year | 2026 |
| Topography | Wooded |
| Total Road Frontage | 92 |
| Water Source | Well |
| Waterfront YN | No |
| Zoning | R |</content>
</result>

<result id="4">
<title>1-2 Church St, Willard, NC 28478 | MLS #100598329</title>
<url>https://www.compass.com/homedetails/1-2-Church-St-Willard-NC-28478/2FECD0_pid/</url>
<content>1-2 Church St, Willard, NC 28478 | MLS #100598329

7 Photos 1 of 7

$80,000

125,888 Lot Size 2.89 Acres

1-2 Church St, Willard, NC 28478

Est: $407/mo Get pre-approved

View listing location on map

## Description

Discover 2.89 acres of opportunity along Church St in Willard, NC, offered as 3 combined wooded lots with approximately 251 feet of total road frontage. Electricity is nearby, while a private well and septic system will be needed. The adjoining parcel layout provides added flexibility for future plans, whether you are considering a homesite with extra privacy, additional space for family use, or a long-term land investment. ... Discover 2.89 acres of opportunity along Church St in Willard, NC, offered as 3 combined wooded lots with approximately 251 feet of total road frontage. Electricity is nearby, while a private well and septic system will be needed. The adjoining parcel layout provides added flexibility for future plans, whether you are considering a homesite with extra privacy, additional space for family use, or a long-term land investment. ... Buyer to verify zoning, building requirements, utility availability, well and septic suitability, parcel boundaries, and intended use.

LISTING UPDATED: 08/23/2026 12:54 AM

1. Listed by Elijah King • Brokerage DRE #C21904 • Coldwell Banker Preferred Properties

...

## Property Details for 1-2 Church Street

Status

Active

MLS #

100598329

Days on Market

1

Taxes

-

HOA Fees

-

Condo/Co-op Fees

-

Property Type

Land

MLS Type

Land / Undeveloped

Year Built

-

Lot Size

2.89 AC

County

Pender County

Subdivision Name

Not In Subdivision

Waterfront

No

Zoning

RA

...

-

...

- Possession: Close Of Escrow, At Closing
- Possible Use: Residential</content>
</result>

<result id="5">
<title>N Us Hwy 117 N, Willard, NC 28478 | MLS 100617509 | Listing Information | Real Estate Website</title>
<url>https://www.rdeskwebsite.com/landlots-for-sale/N-Us-Hwy-117-N-Willard-NC-28478-442323465</url>
<content>New FOR SALE $95,000 

# N Us Hwy 117 N Willard, NC 28478 

 Land Land Lot

 1.6 Acre Lot

 

See All 6 Photos

 Courtesy: Jennifer L Blake - Coldwell Banker Sea Coast Advantage 

#### Description for N Us Hwy 117 N Willard, NC 28478 

Room to grow on 1.60 acres, with a septic permit for a 5-bedroom, 3-bath home. It's partially cleared and ready for your modular or stick-built home, and the remaining trees give natural privacy without a clear-cut look. Electric service has been run to the lot, and a well permit application has been submitted. Zoned RA and the lot is not in a FEMA flood hazard area. All the initial work has been completed and ready to start building. It's about 10 minutes to Burgaw or Wallace, 5 minutes to I-40 and Central Pender Park, and about 30 minutes to Wilmington.

#### Property Details 

 MLS# 100617509 Property Type Land, Other County Pender 

 Lot Size 1.6 Acres 

 Water Well, Private Water Sewer Private Sewer, Septic Tank 

 Potential Use 

 Residential, Single Family, Vacant 

 Development 

 Not In Subdivision 

 Available Utilities 

 Electricity Available, Sewer Available, Water Available

...

Other Utilities</content>
</result>
---

Title: Pender County NC Homes under $300,000
URL: https://www.homes.com/pender-county-nc/under-300k/
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\3dca415f-4ad7-479b-b6ec-44651d01ab8c.txt
Size: 23.5 KB, 734 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---


### Turn 71 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Burgaw Real Estate](https://www.capilm.com/burgaw-homes-for-sale/)
2. [390 Newtown Loop Rd, Atkinson, NC 28421 - MLS 100600405 - Coldwell Banker](https://www.coldwellbankerhomes.com/carolinas/390-newtown-loop-rd/pid_73363380/)
3. [298 Cypress Creek Rd Wallace, NC 28466 | MLS 100598293](https://www.shjune.com/property-search/detail/87/100598293/298-cypress-creek-rd-wallace-nc-28466/)
4. [Wallace, NC Homes under $200,000](https://www.homes.com/wallace-nc/under-200k/)
5. [217 E Henry St, Atkinson, NC 28421 - MLS 100596506 - Coldwell Banker](https://www.coldwellbankerhomes.com/carolinas/217-e-henry-st/pid_73081445/)

Synthesis:
The best match is 5980 US Highway 117 S, Burgaw: a brick home on about 1 acre, listed at $199,999 [1]. No result confirms it is septic. The 1.21-acre brick-veneer septic home in Atkinson is $290,000, so it fails the price limit [2]. The Wallace brick/septic property on 1.12 acres sold for $206,000 [3].

Highlights:
<result id="1">
<title>Burgaw Real Estate</title>
<url>https://www.capilm.com/burgaw-homes-for-sale/</url>
<content>## Browse All Burgaw NC Properties for Sale

...

197 E Marney Drive, Burgaw$219,999

Charming 3-bed, 2-bath home on 2.5 acres in Burgaw, NC. Built in 1998 with 1,656 sq ft of living space. Great opportunity for investors—light renovations needed to unlock...

...

5980 Us Highway 117 S, Burgaw$199,999 ▼

Investor's Dream: Charming Brick Home with Expansion Potential Calling all investors, investors, investors! This 2-bedroom, 1-bathroom brick home sits on a total of 1....

- 1 Baths
- 2 Beds

...

3371 Nc Hwy 53 W, Burgaw$380,000 ▼

...

1366 Nc Highway 53, Burgaw$250,000

This adorable 2-bedroom, 1.5-bathroom brick ranch home offers the perfect blend of comfort and convenience. Situated on a private lot just minutes from downtown Burgaw an...

- 2 Baths

...

1848 Us Highway 117, Burgaw$200,000 ▼

This 4-bedroom home in Burgaw is ready for your finishing touches. With rough-ins already complete and a brand-new septic tank installed, much of the groundwork has been ...

- 3 Baths
- 4 Beds</content>
</result>

<result id="2">
<title>390 Newtown Loop Rd, Atkinson, NC 28421 - MLS 100600405 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/carolinas/390-newtown-loop-rd/pid_73363380/</url>
<content># 390 Newtown Loop Rd Atkinson, NC 28421

 $290,000 

- For Sale
- Active
- Single Family
- 3 Beds
- 2 Full Baths
- 1,325 Sq. Ft.
- 1.21 Acres

- 29 Photos
- Map & Location
- Street View

Welcome to 390 Newtown Loop Road in Atkinson! This beautifully refreshed 3-bedroom, 2-bath home offers plenty of space, a bonus room, and 1.21 acres with a peaceful, private setting. Fresh paint throughout gives the home a clean, bright feel, while the updated flooring adds a warm, modern touch. The spacious kitchen features an abundance of white cabinetry, granite countertops, stainless steel appliances, and a stylish subway tile backsplash. The bathrooms have also been nicely updated, including a tiled walk-in shower and modern finishes. The bedrooms offer generous space, natural light, and ample closet storage. Outside, you'll love the large front porch and expansive yard with plenty of room to enjoy the privacy of your 1.21-acre lot. If you're looking for a move-in ready home with a little room to spread out, this one is worth a look!

## Full Property Details for 390 Newtown Loop Rd

### General

- Price: $290,000
- Taxes: $1,299 (2025)
- Status: Active
- Type: Single Family
- Source: 2253
- MLS ID: 100600405
- Updated: 11/5/2026
- Added to Site: 84 day(s) ago

### Interior

- Number of Rooms: 5
- Interior Features: None

### Rooms

#### Bathrooms

- Total Bathrooms: 2
- Full Bathrooms: 2

...

- Total Bedrooms: 3
- Primary Bedroom: Primary Living Area

...

### Parking

- Parking Features: Gravel

### Location

- County: Pender
- Subdivision: Not In Subdivision 
- Driving Directions: Turn left onto Beattys Bridge Rd Turn right onto Slocum Trail Turn left onto Newtown Loop Rd and the destination will be on the left

...

### Heating & Cooling

- Air Conditioning: Yes
- Cooling Type: Central Air, Heat Pump
- Heating Type: Heat Pump, Electric

### Utilities

- Sewer: Septic Tank
- Water: Well
- Utility Description: Other

### Structural Information

- Structure Type: Steel Frame, Stick Built
- Construction: Brick Veneer, Steel Frame
- Roof: Architectural Shingle
- Entry Floor Number: 1
- Square Feet: 1,325
- Year Built: 1990

### Lot Features

- Lot Size (Acres): 1.21
- Lot Size (Sq. Ft.): 52,708
- Lot Dimensions: 52708
- Frontage: City Street, State Road
- Zoning: RP
- Fencing (Description): None

### Green Features

- Building Certification: None

### Financial Considerations

- For Sale: Yes
- Price Per Sq. Ft.: $218.87
- Assessment Amount: $120,849
- Tax Amount: $1,299.73
- Tax Year: 2025
- Terms: Cash, Conventional, FHA, USDA Loan, VA Loan

### Disclosures and Reports

- Special Conditions: Standard
- Legal Description: 1.21 ACARES B/S SR 1203
- Property ID: 2248-25-3216-0000

...

## Price & Sales History for 390 Newtown Loop Rd Get Price Alerts and Save Property 

Date Details Price Change Source

11/05/2026 Price Reduced $290,000 -3.33% MLS

10/01/2026 Price Reduced $300,000 -4.76% MLS

9/11/2026 Price Reduced $315,000 -3.08% MLS

9/01/2026 Listed $325,000 543.02% MLS

3/01/2017 Sold $50,543 — Public Record</content>
</result>

<result id="3">
<title>298 Cypress Creek Rd Wallace, NC 28466 | MLS 100598293</title>
<url>https://www.shjune.com/property-search/detail/87/100598293/298-cypress-creek-rd-wallace-nc-28466/</url>
<content>Sold 

 $206,000 -1.9% 

# 298 Cypress Creek Rd Wallace, NC 28466 

 Single Family Residence Property Type 

 3 Beds 

 2 Baths 

 1,414 Sq. Ft. 

 1933 Year Built 

 Duplin County 

View All Property Details

 Been hunting for a brick home with some land and a really cool old barn? Look no further! This 3-bed, 2-bath brick home with attached garage sits on just over an acre in farm country in Duplin County. It's in the desirable Chinquapin/East Duplin School District with no town taxes--exactly the kind of property that stays on a lot of want lists. The roof and HVAC systems are in excellent condition, and the home is solidly built. Inside, a coat of paint on the wood paneling plus some updated flooring would easily bring it up to date. The attached garage means you won't get wet bringing in the groceries, and the red barn out back is a fantastic bonus for equipment, toys, or a workshop. Brick homes at this price don't come along often--don't delay. Book your showing today! 

 MLS # 100598293 Monthly HOA N/A Date Sold 10/13/2026 Last Updated 10/13/2026

...

### Community Information 

 Address 298 Cypress Creek Rd, Wallace, NC 28466 County Duplin City Wallace Secondary Subdivision N/A Zip Code 28466

...

### Architecture 

 Bedrooms 3 

 Bathrooms 2 

 Year Built 1933 

 Stories 1 

 Construction Materials Brick Veneer, Wood Frame 

 Exterior Finish Brick Veneer 

 Structure Type Wood Frame, Stick Built 

 Levels One 

 New Construction No 

 Roof Architectural Shingle 

 Foundation Crawl Space 

 Garage Spaces 1

...

### Property Features 

 Lot Size 1.12 Acres 

 Lot Dimensions 155' x 340' 

 Utilities Water Connected 

 Sewer Provider Septic Tank 

 Water Public 

 Road Frontage City Street, State Road, Paved 

 Road Surface Paved 

 Directions From Chinquapin, follow NC 50 to Cypress Creek Road. Home will be less than a mile on the right. Sign in yard.

...

## Price Change History

| Date | Old Price | New Price | Percent Change |
| --- | --- | --- | --- |
| 10/13/2026 | $210,000 | $206,000 | -1.9% |</content>
</result>

<result id="4">
<title>Wallace, NC Homes under $200,000</title>
<url>https://www.homes.com/wallace-nc/under-200k/</url>
<content>For Sale

11

# Wallace, NC Homes under $200,000

/24

...

$159,000

- 1,100 Sq Ft
- 1 Bath
- 2 Beds

214 S Graham St, Wallace, NC 28466

A delightful home situated in the heart of Wallace offering 2 bedrooms, 1 bath, a large dining room, living room, and 2 car carport.

...

$129,000

- 912 Sq Ft
- 1 Bath
- 3 Beds

112 Poplar St, Wallace, NC 28466

A great starter home or investor opportunity with a tenant already in place. This home has 3 bedrooms, 1 bath and is located to the conveniences of nearby shopping, banks, dining, etc. Vinyl siding exterior, wheelchair ... 2018 HVAC unit that was just recently serviced and is in good working condition.

...

$165,000

- 1,050 Sq Ft
- 1 Bath
- 2 Beds

203 1st St, Wallace, NC 28466

...

- $102,586 per Acre

...

111 Pond Landing Dr, Wallace, NC 28466

...

/6

$150,000

- 2,036 Sq Ft
- 2 Baths
- 4 Beds

570 W Main St, Wallace, NC 28466

Investor special! Large 4-bedroom 2-bath brick two story home on large lot. Close to town. Needs TLC but could be a perfect flip or rental, or for the RIGHT DIY homeowner, it could be your perfect new home. Four bedrooms OR 3 with a home-office. Please call for appointment today. NOTE: This is a short sale subject to 3rd party approval. The home is being sold as-is, where is a condition with

Chavous Camp Coldwell Banker Realty

570 W Main St, Wallace, NC 28466</content>
</result>

<result id="5">
<title>217 E Henry St, Atkinson, NC 28421 - MLS 100596506 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/carolinas/217-e-henry-st/pid_73081445/</url>
<content># 217 E Henry St Atkinson, NC 28421

View All Photos

 $375,000 -$20,000 (-5.06%) Price Reduced 

- For Sale
- Active
- Single Family
- 3 Beds
- 2 Full Baths
- 1 Partial Bath
- 2,037 Sq. Ft.
- 1.13 Acres
- 1 Car Garage
- Updated 3 days ago

 Property Description 

Enjoy wide open spaces just 45 minutes outside of Wilmington! This gorgeous property is located near Main Street, Atkinson, NC, and offers 1.15 acres of land. This beautiful 2037 SF, 3 bedroom, 2.5 bath home was built in 1963, but you would never know it! It has been meticulously maintained by the owners. It features original hardwood flooring throughout the main living space, and LVP in the den, breakfast nook, kitchen, half bath, and laundry room. The once Two car garage was converted to beautiful living space, including an on site mini hair salon area (not a business), and a handicapped accessible half bath. This is a move in ready property! There are so many features to enjoy here! There is a 18 x 9 above ground pool, outdoor fire pit with lighting, a 1.5 car detached garage and storage space, and 2 parking stalls/pole barns. There is plenty of land to have gardens or room to spread out and storage for your boat, 4 wheelers, etc. The acreage is central to downtown Atkinson, but feels very private. The home is on town water, but also has a working well. It has 2 septic tanks. There are beautiful trees and landscaping including magnolia and crepe myrtle trees. The roof was replaced in 2023, the HVAC units are from 2019 and 2023; the hot water heater is 2023. Conveniently located just 45 minutes from Wilmington, and 30 minutes from White Lake. Scoop this one up before it belongs to someone else! Easy to show!

### General

- Price: $375,000
- Taxes: $1,799 (2025)
- Status: Active
- Type: Single Family
- Source: 2253
- MLS ID: 100596506
- Updated: 8/20/2026
- Added to Site: 10 day(s) ago

...

### Utilities

- Sewer: Septic Tank
- Water: County Water, Well
- Utility Description: Water Connected, Fiber Optic

### Structural Information

- Structure Type: Wood Frame, Stick Built
- Construction: Brick Veneer, Wood Siding, Wood Frame
- Basement Desc.: None
- Roof: Architectural Shingle
- Entry Floor Number: 1
- Square Feet: 2,037
- Year Built: 1963
- Property Condition: Completed, UpdatedRemodeled

...

### Lot Features

- Lot Size (Acres): 1.13
- Lot Size (Sq. Ft.): 49,223
- Lot Dimensions: 150 x 325
- Frontage: Maintained, City Street, State Road
- Lot Features: Rural
- Zoning: INCORP
- Fencing (Description): Back Yard, Wood, Fenced</content>
</result>
---


### Turn 72 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [47 Valley Acres Dr, Whiteville, NC 28472 | RealtyTrac](https://www.realtytrac.com/p/valley-acres-dr-whiteville-nc-28472-303118582/)
2. [28472, NC Investment Properties | RealtyTrac](https://www.realtytrac.com/whiteville-nc-28472/)
3. [47 Valley Acres Drive, Whiteville, NC 28472](https://reddoorcompany.com/listing/47-valley-acres-drive-whiteville-nc-28472)
4. [Valley Acres Dr - $122,400 - 3BDR - 2BTH - Single Family - Whiteville NC Pre-foreclosure Listing #31055056](https://www.bankownedproperties.org/pre-foreclosure/47-VALLEY-ACRES-DR-WHITEVILLE-NC-28472/31055056/)
5. [47 Valley Acres DR, Whiteville NC | Sold $107K Foreclosure | LeadCruncher](https://leadcruncher.com/foreclosure-data/recently-sold-properties/nc/columbus/47-valley-acres-dr/lVO9KJnzPEz)

Synthesis:
47 Valley Acres Dr is a 3-bedroom, 2-bath manufactured/mobile home with 1,248 sq ft on a 34,412-sq-ft lot—about 0.79 acres. [1][2] The listing indicates no water or sewer service, consistent with a septic system, but does not provide septic-specific details. [1]

Highlights:
<result id="1">
<title>47 Valley Acres Dr, Whiteville, NC 28472 | RealtyTrac</title>
<url>https://www.realtytrac.com/p/valley-acres-dr-whiteville-nc-28472-303118582/</url>
<content>47 Valley Acres Dr, Whiteville, NC 28472 | RealtyTrac

## $--

$106,560 Est. Opening Bid

3 beds

2 baths

1,248 sqft

34,412 sqft lot

# 47 Valley Acres Dr, Whiteville, NC 28472

Bank Owned

For Sale

Mobile

Home type

Price / sqft

2000

Year built

## Home Details

BACK ON THE MARKET at no fault of the seller. Discover this beautifully renovated 3-bedroom, 2-bathroom mobile home, updated top to bottom in 2023. Every detail has been thoughtfully upgraded, including a brand-new roof, HVAC system, flooring, windows, and doors-offering modern comfort and peace of mind. Situated on a spacious lot outside city limits, this property provides the freedom of country living with the convenience of being just minutes from town. Enjoy plenty of room for outdoor living, gardening, or future expansion-with no HOA to limit your possibilities. Whether you're looking for a first home, downsizing, or investing, this move-in-ready gem offers the perfect blend of privacy, space, and location.

#### Interior Details

Square Feet

- 1248

Bedrooms

- 3

Bathrooms

- 2

Heating

- Has Heating:

Yes
- Heating Type:

Yes

Cooling

- Has Cooling:

Yes
- Cooling Type:

N/A

Fuel

- Has Fuel:

No
- Fuel Type:

N/A

Basement

- Has Basement:

No
- Basement Type:

N/A

Flooring

- Has Flooring:

No
- Flooring Type:

Wood (unspecified)

Fireplace

- Has Fireplace:

Yes
- Fireplace Type:

N/A

#### Property Details

Lot Size

- 34412

Water

- No

Sewer

Parking

- Type:

N/A
- Location:

N/A
- Status:

N/A
- Number of Spaces:

N/A

Deck

- N/A

Patio

Fence

Pool

Porch

Stoop

Breezeway

#### Construction Details

Number of Stories

- 1

Style

- Mobile Home

Exterior

- Aluminum/vinyl

Foundation

Roof

- Gable

Roofing Material

- Metal

...

by Peter Ranck in North Carolina</content>
</result>

<result id="2">
<title>28472, NC Investment Properties | RealtyTrac</title>
<url>https://www.realtytrac.com/whiteville-nc-28472/</url>
<content># 28472, NC Homes & Real Estate

Bank Owned

### $136,924

Listing Price

3 beds

2 baths
...
,375 sqft lot

538 Bitmore Rd, Whiteville, NC 28472

Bank Owned

3 beds

1,248 sqft

34,412 sqft lot

47 Valley Acres Dr, Whiteville, NC 28472

Bank Owned</content>
</result>

<result id="3">
<title>47 Valley Acres Drive, Whiteville, NC 28472</title>
<url>https://reddoorcompany.com/listing/47-valley-acres-drive-whiteville-nc-28472</url>
<content>47 Valley Acres Drive, Whiteville, NC 28472

# 3 Bedroom Manufactured Homes for Between $109,000 to $209,000 in Whiteville NC

Browse 5 Manufactured Homes between $109,000 to $209,000 with 3+ bedrooms in Whiteville, North Carolina.

sold

$158,000

47 Valley Acres Drive Whiteville, NC 28472

- 3 Bed
- 2 Bath
- 1,248 SQFT

active</content>
</result>

<result id="4">
<title>Valley Acres Dr - $122,400 - 3BDR - 2BTH - Single Family - Whiteville NC Pre-foreclosure Listing #31055056</title>
<url>https://www.bankownedproperties.org/pre-foreclosure/47-VALLEY-ACRES-DR-WHITEVILLE-NC-28472/31055056/</url>
<content>Valley Acres Dr - $122,400 - 3BDR - 2BTH - Single Family - Whiteville NC Pre-foreclosure Listing #31055056 

 

# Whiteville Pre-foreclosure Listing

 Valley Acres Dr

$122,400 Estimated Market Value 

## Property Information

- Bedrooms

 3 
- Bathrooms

 2 
- Sqft

 1,248 
- Age of building

## Contact Information

- Listing Agent: View Contact
- Listing Company: View Contact

 

## Property Removal

 Note: If this property belongs to you and it's posted here as a pre-foreclosure in error, please contact us for immediate removal.</content>
</result>

<result id="5">
<title>47 Valley Acres DR, Whiteville NC | Sold $107K Foreclosure | LeadCruncher</title>
<url>https://leadcruncher.com/foreclosure-data/recently-sold-properties/nc/columbus/47-valley-acres-dr/lVO9KJnzPEz</url>
<content># 47 Valley Acres DR, Whiteville, NC 28472 — Sold $106,560

47 Valley Acres DR, Whiteville, NC 28472

Another foreclosure property closed in Columbus County, NC. Distressed sales like this move fast when the right buyer is ready.

47 Valley Acres DR, Whiteville, NC 28472

Final sold price

 SOLD 

$106,560

09/16/2026 1,248 sq ft 

## What sold at 47 Valley Acres DR, and for how much? 

47 Valley Acres DR, Whiteville, NC 28472 sold for $106,560 on September 16, 2026. The property is a residential, 1,248 sq ft, built in 2000. LeadCruncher tracks it as a pre-foreclosure lead sourced from county recorder foreclosure filings (NOD, lis pendens and auction notices) in Columbus County.

## Sale record at a glance

Recorded sale details for 47 Valley Acres DR, Whiteville, NC 28472

| Address | 47 Valley Acres DR, Whiteville, NC 28472 |
| --- | --- |
| Sold price | $106,560 |
| Sold date | September 16, 2026 |
| Property type | Residential |
| Building area | 1,248 sq ft |
| Year built | 2000 |
| County | Columbus County, NC |
| APN | 0272.00-99-8350.000 |
| Foreclosure filing | Notice of Foreclosure Sale |

...

### Property profile 

Address

47 Valley Acres DR

City / state / ZIP

Whiteville, NC, 28472

County

Columbus County

Property type

Residential

Land use

Mobile home

Year built

2000

APN

0272.00-99-8350.000

...

### Foreclosure & ownership

...

Document type

Notice of Foreclosure Sale

Unpaid balance

-

Past due amount

-

Assessed value

$59,400</content>
</result>
---


### Turn 73 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm 2274 New Rd Burgaw construction type and septic.","search_term":"2274 New Rd Burgaw NC 28425 listing manufactured modular septic acres"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm 197 E Marney Burgaw current status and construction.","search_term":"197 E Marney Drive Burgaw NC Active manufactured 2026 listing"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm 1366 NC Highway 53 Burgaw lot size construction septic.","search_term":"1366 Nc Highway 53 Burgaw NC brick ranch acres septic HOA listing"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.coldwellbankerhomes.com/carolinas/390-newtown-loop-rd/pid_73363380/"}
- namespace: cursor
- toolName: WebFetch

### Turn 74 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [2274 New Rd, Burgaw, NC 28425 - MLS 100534153 - Coldwell Banker](https://www.coldwellbankerhomes.com/carolinas/2274-new-rd/pid_71272609/)
2. [2274 New Rd, Burgaw, NC 28425 | 43 Photos  - Movoto](https://www.movoto.com/burgaw-nc/2274-new-rd-burgaw-nc-28425/pid_63rpfvmtk3bb/)
3. [2274 New Road, Burgaw, NC 28425 | MLS 100534153 | Listing Information | California Realty | Berkshire Hathaway HomeServices California Properties](https://www.agentviewsites.com/homes-for-sale/2274-New-Road-Burgaw-NC-28425-424854950)
4. [2274 New Rd, Burgaw, NC 28425 - MLS 100491105 - Coldwell Banker](https://www.coldwellbankerhomes.com/carolinas/2274-new-rd/pid_71298585/)
5. [2274 New Road | Tongue &amp; Groove Luxury Real Estate](https://tgluxrealty.com/home-search/listings/1201964318511747264-2274-New-Road)

Synthesis:
2274 New Rd, Burgaw, NC 28425 is a 2022 manufactured/mobile home with 3 bedrooms, 2 baths, and 1,836 sq ft on a 1.24-acre lot. It uses a septic tank and well water. [1][2] It sold on April 8, 2026 for $235,000. [2][3]

Highlights:
<result id="1">
<title>2274 New Rd, Burgaw, NC 28425 - MLS 100534153 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/carolinas/2274-new-rd/pid_71272609/</url>
<content>2274 New Rd, Burgaw, NC 28425 - MLS 100534153 - Coldwell Banker

# 2274 New Rd Burgaw, NC 28425

 

 $235,000 

- Sold
- Closed
- Mobile Home
- 3 Beds
- 2 Full Baths
- 1,836 Sq. Ft.
- 1.24 Acres

 

1/1

Built in 2022, this 3 bedroom, 2 bathroom home sits on over an acre lot with a recently graded dirt road entry and a large backyard shed for storage or projects. The open-concept, split floor plan features a spacious kitchen with a central island, three spacious bedrooms, and an extra bonus room that can serve as a fourth bedroom, office, or playroom. The primary bathroom offers a spacious layout with a modern walk-in shower. The front of the property has its own electrical pole, providing added convenience and potential for separate use. Beautifully landscaped grounds enhance the curb appeal and provide inviting outdoor spaces, while the private lot offers peace and seclusion. Perfectly located just a 5-minute drive from downtown Burgaw and 10 minutes to I-40, this home provides easy access to Wilmington's dining, shopping, and area beaches, blending rural charm with everyday convenience.

## Full Property Details for 2274 New Rd

### General

- Sold For: $235,000
- Taxes: $1,434 (2023)
- Status: Closed
- Type: Mobile Home
- Source: 2253
- MLS ID: 100534153
- Added to Site: 420 day(s) ago

### Interior

- Number of Rooms: 7
- Interior Features: Master Downstairs, Walk-in Closet(s), Kitchen Island, Walk-in Shower, Blinds/Shades, Walk-In Closet(s)
- Appliances: Electric Oven, Refrigerator, Dishwasher
- Flooring: Vinyl

### Rooms

#### Bathrooms

- Total Bathrooms: 2
- Full Bathrooms: 2

#### Bedrooms

- Total Bedrooms: 3
- Primary Bedroom: Primary Living Area

...

### Parking

- Parking Features: On Site

### Location

- County: Pender
- Subdivision: Not In Subdivision 
- Driving Directions: From Burgaw, head east on NC-53/East Wilmington Street and continue a few miles before turning right onto New Road. Follow New Road until you reach the home, which will be on your left.

...

### Heating & Cooling

- Cooling Type: Heat Pump
- Heating Type: Heat Pump, Electric

### Utilities

- Sewer: Septic Tank
- Water: Well
- Utility Description: Water Available

### Structural Information

- Structure Type: Wood Frame
- Construction: Vinyl Siding, Wood Frame
- Roof: Shingle
- Stories/Levels: 1
- Square Feet: 1,836
- Year Built: 2022

### Lot Features

- Lot Size (Acres): 1.24
- Lot Size (Sq. Ft.): 54,014
- Lot Dimensions: 117 x 270 x 209 x 335
- Frontage: Unpaved
- Zoning: RP
- Fencing (Description): None

### Financial Considerations

- For Sale: Yes
- Price Per Sq. Ft.: $127.45
- Assessment Amount: $132,760
- Tax Amount: $1,434.67
- Tax Year: 2023
- Terms: Cash, Conventional, FHA, VA Loan

...

- Special Conditions: Standard
- Legal Description: Lt 1 Pb 68/149 David Allen Division
- Property ID: 3247-25-5161-0000

...

Date Details Price Change Source

4/08/2026 Sold $235,000 — MLS</content>
</result>

<result id="2">
<title>2274 New Rd, Burgaw, NC 28425 | 43 Photos  - Movoto</title>
<url>https://www.movoto.com/burgaw-nc/2274-new-rd-burgaw-nc-28425/pid_63rpfvmtk3bb/</url>
<content>Sold on 04/08/2026

# 2274 New Rd, Burgaw, NC 28425

$235,000

Last sold 04/08/2026 after 187 Days

- 3

bed
- 2

bath
- 1,836

Sqft ($128/Sqft)

 Manufactured not for sale 

## About 2274 New Rd

| Property type Manufactured | Year built 2022 | HOA fee $0/month | Lot size 1.24 Acre | Learn about the Movoto estimate Movoto estimate $210K-$247K |
| --- | --- | --- | --- | --- |

Property description

Built in 2022, this 3 bedroom, 2 bathroom home sits on over an acre lot with a recently graded dirt road entry and a large backyard shed for storage or projects. The open-concept, split floor plan features a spacious kitchen with a central island, three spacious bedrooms, and an extra bonus room that can serve as a fourth bedroom, office, or playroom. The primary bathroom offers a spacious layout with a modern walk-in shower. The front of the property has its own electrical pole, providing added convenience and potential for separate use. Beautifully landscaped grounds enhance the curb appeal and provide inviting outdoor spaces, while the private lot offers peace and seclusion. Perfectly located just a 5-minute drive from downtown Burgaw and 10 minutes to I-40, this home provides easy access to Wilmington's dining, shopping, and area beaches, blending rural charm with everyday convenience.

Listed by Listing Agent - Lisa M Page Listing Agent Contact: 919-348-2585 Listing Office - REAL Broker LLC

MLS#100534153 • last updated 6 months ago

...

| Overview | |
| --- | --- |
| Cooling/AC | Heat Pump |
| Heating | Heat Pump, Electric |
| Levels/Style | One, Wood Frame, 1 |
| MLS # | 100534153 |
| SubType | Manufactured Home |
| Living Area | 1836 |
| Status | Closed |
| Lot Size (Acres) | 1.24 |
| Lot Size (SqFt) | 54014 |
| Year Built | 2022 |

...

| Amenities / Utilities | |
| --- | --- |
| Water Source | Well |

...

- Sep 10, 2025 Sold</content>
</result>

<result id="3">
<title>2274 New Road, Burgaw, NC 28425 | MLS 100534153 | Listing Information | California Realty | Berkshire Hathaway HomeServices California Properties</title>
<url>https://www.agentviewsites.com/homes-for-sale/2274-New-Road-Burgaw-NC-28425-424854950</url>
<content>2274 New Road, Burgaw, NC 28425 | MLS 100534153 | Listing Information | California Realty | Berkshire Hathaway HomeServices California Properties 

 SOLD $235,000 

 Date 04/08/2026 

# 2274 New Road Burgaw, NC 28425 

 Manufactured Home Residence

 3 

 

 2 

 

 1,836 

 

 1.24 

 

See All 42 Photos

 Courtesy: Lisa M Page - REAL Broker LLC 

#### Description for 2274 New Road Burgaw, NC 28425 

 Built in 2022, this 3 bedroom, 2 bathroom home sits on over an acre lot with a recently graded dirt road entry and a large backyard shed for storage or projects. The open-concept, split floor plan features a spacious kitchen with a central island, three spacious bedrooms, and an extra bonus room that can serve as a fourth bedroom, office, or playroom. The primary bathroom offers a spacious layout with a modern walk-in shower. The front of the property has its own electrical pole, providing added convenience and potential for separate use. Beautifully landscaped grounds enhance the curb appeal and provide inviting outdoor spaces, while the private lot offers peace and seclusion. Perfectly located just a 5-minute drive from downtown Burgaw and 10 minutes to I-40, this home provides easy access to Wilmington's dining, shopping, and area beaches, blending rural charm with everyday convenience. 

Translated by 

#### Property Details 

 MLS# 100534153 Property Type Manufactured Home, 1 Story Bedrooms 3 County Pender Bathrooms 2 Full Year Built 2022 

 Lot Size 1.24 Acres 

 Water Well Stories 1 Construction Vinyl Siding, Frame Sewer Septic Tank 

 Square Feet 1,836 sq. ft 

 Total Rooms 7 Development Not In Subdivision Available Utilities Water Available Other Utilities Water Available

...

Exterior / Lot Features 

Parking
: On Site.

Exterior
: Vinyl, Frame

Patio
: Porch

Roof
: Shingle

Lot Dimensions
: 117 x 270 x 209 x 335

Zoning
: RP</content>
</result>

<result id="4">
<title>2274 New Rd, Burgaw, NC 28425 - MLS 100491105 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/carolinas/2274-new-rd/pid_71298585/</url>
<content>2274 New Rd, Burgaw, NC 28425 - MLS 100491105 - Coldwell Banker

# 2274 New Rd Burgaw, NC 28425

 

1/1

 $180,000 

- Sold
- Closed
- Mobile Home
- 3 Beds
- 2 Full Baths
- 1,802 Sq. Ft.
- 1.24 Acres

 

1/1

Back on Market with no fault of sellers. Several items have been completed, including well test, septic inspection and oh yeah, you walk in with equity with a FHA Appraisal. Bring your buyers and make an offer. Seller wants it sold.! Listed below market value. This well maintained home, less than four years old, is perfectly situated on 1.24 acres of land in Burgaw, NC, offering both space and privacy without the worry of flooding. The open-concept design creates a bright and inviting atmosphere, featuring three spacious bedrooms, two bathrooms, and a dedicated office space ideal for remote work or study. The front has its own electrical pole, providing added convenience and potential for separate use. Professionally landscaped grounds enhance the curb appeal and outdoor enjoyment. Inside, the main bathroom includes a modern walk-in shower, combining style and functionality. Located just 5 minutes to downtown Burgaw, 10 minutes to I-40, this property offers the perfect blend of rural charm and easy access to local amenities. This property blends comfort, practicality, and a great location, making it an excellent opportunity for your next home.

## Full Property Details for 2274 New Rd

### General

- Sold For: $180,000
- Taxes: (2024)
- Status: Closed
- Type: Mobile Home
- Source: 2253
- MLS ID: 100491105
- Added to Site: 467 day(s) ago

...

### Location

- County: Pender
- Subdivision: Not In Subdivision

...

Take a left onto New Road, in aprox. 2.3 miles take a right onto dirt road.

...

### Heating & Cooling

- Cooling Type: Heat Pump
- Heating Type: Heat Pump, Electric

### Utilities

- Sewer: Septic Tank
- Water: Well
- Utility Description: Cable Available, See Remarks

### Structural Information

- Structure Type: Steel Frame, Wood Frame
- Construction: Vinyl Siding, Steel Frame, Wood Frame
- Basement Desc.: None
- Roof: Architectural Shingle
- Stories/Levels: 1
- Square Feet: 1,802
- Year Built: 2022

### Additional Structures

- Other Structures: Shed(s), See Remarks, Workshop

### Lot Features

- Lot Size (Acres): 1.24
- Lot Size (Sq. Ft.): 54,014
- Lot Dimensions: 170.78 x 273.95 x 192.04 x 329.99
- Frontage: Easement, Unpaved
- Zoning: R
- Fencing (Description): None

...

### Financial Considerations

- For Sale: Yes
- Price Per Sq. Ft.: $119.31
- Assessment Amount: $132,760
- Tax Year: 2024
- Terms: Cash, Conventional, FHA

...

9/10/2025 Sold $180,000 — MLS</content>
</result>

<result id="5">
<title>2274 New Road | Tongue &amp; Groove Luxury Real Estate</title>
<url>https://tgluxrealty.com/home-search/listings/1201964318511747264-2274-New-Road</url>
<content>3 Beds

2 Baths

1,802 sqft

# $295,000

2274 New Road Burgaw NC, 28425

Estimated payment: $1,804/mo

Price per sqft

$163.71

Built in

2022

Property size

1,802 sqft

Property type

Manufactured

#### Overview

#### Location

2274 New Road Burgaw NC, 28425

Copy address

### Additional information

MLSⓇ ID

100491105

...

### Exterior features

Lot Size

1.24 Acres

---

Roof

Architectural Shingle

---

Sewer

Septic On Site

---

Patio And Porch

Porch

---

Window

Blinds

...

### Listing history

3/25/2025Price change

$295,000 (-4%)

...

The data relating to real estate on this website comes in part from the Internet Data Exchange program of Hive MLS, and is updated as of 7:46 AM UTC, 3/30/2025.</content>
</result>
---


### Turn 75 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Waterfront Real Estate Auction – 197 E Marney Dr, Burgaw, NC | Port City Auctions & Estate Services](https://portcityauctionsandestateservices.hibid.com/catalog/770319)
2. [Waterfront Real Estate Auction  197 E Marney Dr, Burgaw, NC](https://www.gotoauction.com/sales/view/1871514.html)
3. [Auction in Burgaw, North Carolina. Waterfront Real Estate Auction  197 E Marney Dr, Burgaw, NC](https://www.auctionguide.com/auction/waterfront-real-estate-auction-197-e-marney-dr-2026-9-20-218029/)
4. [E Marney Dr, Burgaw, NC 28425 in Mallard Roost](https://www.coastlinencrealestate.com/property/ushive-6ea42e45bbdff2cb252e437863376313/)
5. [197 E Marney Dr, Burgaw, NC – Join the Waitlist | Unlisted](https://prod.unlistedhomes.com/property/197-e-marney-dr-burgaw-nc-28425/95139317)

Synthesis:
No active manufactured-home listing is shown for 197 E Marney Dr, Burgaw, NC. The property was sold through an online auction that closed September 20, 2026 [1][2][3]. The active $150,000 listing is for E Marney Drive generally, not specifically 197 E Marney Drive [4].

Highlights:
<result id="1">
<title>Waterfront Real Estate Auction – 197 E Marney Dr, Burgaw, NC | Port City Auctions & Estate Services</title>
<url>https://portcityauctionsandestateservices.hibid.com/catalog/770319</url>
<content>Waterfront Real Estate Auction – 197 E Marney Dr, Burgaw, NC | Port City Auctions & Estate Services

Waterfront Real Estate Auction – 197 E Marney Dr, Burgaw, NC

 

197 E Marney Dr. 

Burgaw, NC 28425 

 Map Opens in a new window 

 Date(s) 8/18/2026 - 9/20/2026 

 Soft close will start on Sunday September 20th 2026 

Waterfront Real Estate Auction – 197 E Marney Dr, Burgaw, NC Don't miss this opportunity to bid on a waterfront home plus an adjoining waterfront lot in Burgaw, North Carolina! This auction consists of TWO SEPARATE PARCELS/LOTS that are adjacent to one another, offering approximately 2.44 combined acres of waterfront property. LOT 1 – WATERFRONT HOME | APPROX. 1.3 ACRES The first parcel consists of approximately 1.3 acres and is improved with a residential home. According to Pender County GIS, the home features: 3 bedrooms 2 bathrooms Approximately 1,656 sq. ft. Waterfront setting LOT 2 – VACANT WATERFRONT LAND | APPROX. 1.14 ACRES The second parcel is a separate adjoining lot consisting of approximately 1.14 acres. This parcel is: Waterfront Wooded Vacant land No structures currently located on the property Together, the two separate parcels offer approximately 2.44 acres, providing a unique opportunity to purchase a waterfront home along with an adjoining wooded waterfront lot. IMPORTANT: The home and adjoining vacant land are two separate lots/parcels. Buyers should review the auction lot information carefully to determine how each parcel is being offered and sold. Property is being sold AS-IS, WHERE-IS. Buyers are encouraged to perform all due diligence regarding acreage, boundaries, access, waterfront access, utilities, zoning, flood zones, septic systems, building requirements, square footage, and permitted uses prior to bidding. All acreage, bedroom, bathroom, square footage, and property information is approximate and should be independently verified by the buyer. For additional information, auction terms, bidding requirements, or to schedule a property preview, please contact: Port City Auctions & Estate Services NCAF# 11043 910-371-8505 realestate@portcityauctions.com Listing Agent Kolby Lamp 704-438-4155 kolby@portcityauctions.com

 Past Auction 

 Online Only Auction 

 Local Pickup Only

...

## Auction Notice:

...

Kolby Lamp 704-438-4155 kolby@portcityauctions.com NCREL# 364364 

 

 Closed 

Lot 1

 Online Only 

Waterfront Real Estate-197 E Marney Dr, Burgaw, NC

 Date Sold 09/20/2026 

 

1+/- acre Vacant Waterfront Lot - Burgaw, NC

 Date Sold 09/20/2026</content>
</result>

<result id="2">
<title>Waterfront Real Estate Auction  197 E Marney Dr, Burgaw, NC</title>
<url>https://www.gotoauction.com/sales/view/1871514.html</url>
<content>Waterfront Real Estate Auction 197 E Marney Dr, Burgaw, NC 

 15 Photos - Click To View 

| Auction Location |
| --- |
| Burgaw, NC 28425 |

| Auction Dates and Times SALE IS COMPLETED |
| --- |
| Bidding Starts: Tuesday Aug 18 Bidding Ends: Sunday Sep 20 |

| Auction Type |
| --- |
| Online Auction VIEW ONLINE CATALOG |

...

| Waterfront Real Estate Auction 197 E Marney Dr, Burgaw, NC Don't miss this opportunity to bid on a waterfront home plus an adjoining waterfront lot in Burgaw, North Carolina! This auction consists of TWO SEPARATE PARCELS/LOTS that are adjacent to one another, offering approximately 2.44 combined acres of waterfront property. LOT 1 WATERFRONT HOME | APPROX. 1.3 ACRES The first parcel consists of approximately 1.3 acres and is improved with a residential home. According to Pender County GIS, the home features: 3 bedrooms 2 bathrooms Approximately 1,656 sq. ft. Waterfront setting LOT 2 VACANT WATERFRONT LAND | APPROX. 1.14 ACRES The second parcel is a separate adjoining lot consisting of approximately 1.14 acres. This parcel is: Waterfront Wooded Vacant land No structures currently located on the property Together, the two separate parcels offer approximately 2.44 acres, providing a unique opportunity to purchase a waterfront home along with an adjoining wooded waterfront lot. IMPORTANT: The home and adjoining vacant land are two separate lots/parcels. Buyers should review the auction lot information carefully to determine how each parcel is being offered and sold. Property is being sold AS-IS, WHERE-IS. Buyers are encouraged to perform all due diligence regarding acreage, boundaries, access, waterfront access, utilities, zoning, flood zones, septic systems, building requirements, square footage, and permitted uses prior to bidding.

...

| Listing Details |

...

| Waterfront Real Estate Auction 197 E Marney Dr, Burgaw, NC Don't miss this opportunity to bid on a waterfront home plus an adjoining waterfront lot in Burgaw, North Carolina! This auction consists of TWO SEPARATE PARCELS/LOTS that are adjacent to one another, offering approximately 2.44 combined acres of waterfront property. LOT 1 WATERFRONT HOME | APPROX. 1.3 ACRES The first parcel consists of approximately 1.3 acres and is improved with a residential home. According to Pender County GIS, the home features: 3 bedrooms 2 bathrooms Approximately 1,656 sq. ft. Waterfront setting LOT 2 VACANT WATERFRONT LAND | APPROX. 1.14 ACRES The second parcel is a separate adjoining lot consisting of approximately 1.14 acres. This parcel is: Waterfront Wooded Vacant land No structures currently located on the property Together, the two separate parcels offer approximately 2.44 acres, providing a unique opportunity to purchase a waterfront home along with an adjoining wooded waterfront lot. IMPORTANT: The home and adjoining vacant land are two separate lots/parcels. Buyers should review the auction lot information carefully to determine how each parcel is being offered and sold. Property is being sold AS-IS, WHERE-IS. Buyers are encouraged to perform all due diligence regarding acreage, boundaries, access, waterfront access, utilities, zoning, flood zones, septic systems, building requirements, square footage, and permitted uses prior to bidding. All acreage, bedroom, bathroom, square footage, and property information is approximate and should be independently verified by the buyer.</content>
</result>

<result id="3">
<title>Auction in Burgaw, North Carolina. Waterfront Real Estate Auction  197 E Marney Dr, Burgaw, NC</title>
<url>https://www.auctionguide.com/auction/waterfront-real-estate-auction-197-e-marney-dr-2026-9-20-218029/</url>
<content># Auction in Burgaw, North Carolina. Waterfront Real Estate Auction 197 E Marney Dr, Burgaw, NC

Status: Closed

This auction has closed

Type: Internet-only (timed) auction 

By: Port City Auctions, LLC

Web: https://www.portcityauctions.com 

At:

197 E Marney Dr., Burgaw, North Carolina, 28425. USA. tel: 910-900-8265 

Started: 18th Aug, 2026 … 

Ended: 20th Sep, 2026 … 

## Description

 Internet-only (timed) auction by Port City Auctions, LLC. Waterfront Real Estate Auction 197 E Marney Dr, Burgaw, NC. Waterfront Real Estate Auction 197 E Marney Dr, Burgaw, NC Don't miss this opportunity to bid on a waterfront home plus an adjoining waterfront lot in Burgaw, North Carolina! This auction consists of TWO SEPARATE PARCELS/LOTS that are adjacent to one another, offering approximately 2.44 combined acres of waterfront property. LOT 1 WATERFRONT HOME | APPROX. 1.3 ACRES The first parcel consists of approximately 1.3 acres and is improved with a residential home. According to Pender County GIS, the home features: 3 bedrooms 2 bathrooms Approximately 1,656 sq. ft. Waterfront setting LOT 2 VACANT WATERFRONT LAND | APPROX. 1.14 ACRES The second parcel is a separate adjoining lot consisting of approximately 1.14 acres. This parcel is: Waterfront Wooded Vacant land No structures currently located on the property Together, the two separate parcels offer approximately 2.44 acres, providing a unique opportunity to purchase a waterfront home along with an adjoining wooded waterfront lot. IMPORTANT: The home and adjoining vacant land are two separate lots/parcels. Buyers should review the auction lot information carefully to determine how each parcel is being offered and sold. Property is being sold AS-IS, WHERE-IS. Buyers are encouraged to perform all due diligence regarding acreage, boundaries, access, waterfront access, utilities, zoning, flood zones, septic systems, building requirements, square footage, and permitted uses prior to bidding. All acreage, bedroom, bathroom, square footage, and property information is approximate and should be independently verified by the buyer.</content>
</result>

<result id="4">
<title>E Marney Dr, Burgaw, NC 28425 in Mallard Roost</title>
<url>https://www.coastlinencrealestate.com/property/ushive-6ea42e45bbdff2cb252e437863376313/</url>
<content>E Marney Dr, Burgaw, NC 28425 in Mallard Roost

910-632-0060

# E Marney Dr, Burgaw, NC 28425

: $150,000

 

## Show Photos

List Price

$150,000

Status

ACTIVE

MLS#

100381603

Price Change

▲ $50,000 1773887574

Days on Market

196

Acres

1.44

Neighborhood

Mallard Roost

 910-632-0060 

### Property Description

REDUCED!!!, INVESTORS and OUTDOORSMAN this is a great opportunity to own a very private lot on the Northeast Cape Fear River front. Ideal for fishing, canoeing,kayaking,camping, and receational vehicles. Enjoy this quiet natural setting.

910-632-0060 (//910-632-0060)

### Additional Information

Available Amenities

None

Lot Information

Pond(s)

Waterfront

Yes

Lot Water Features

River, Pond

Elementary School

Burgaw Elementary School

Middle School

Burgaw

High School

Pender</content>
</result>

<result id="5">
<title>197 E Marney Dr, Burgaw, NC – Join the Waitlist | Unlisted</title>
<url>https://prod.unlistedhomes.com/property/197-e-marney-dr-burgaw-nc-28425/95139317</url>
<content>197 E Marney Dr, Burgaw, NC – Join the Waitlist | Unlisted

Not on the market — yet. Join the waitlist for 197 E Marney Dr, a 3 bed, 2 bath single family residence in Burgaw, NC. See photos, home facts, and neighborhood insights on Unlisted.

### Details

- Beds: 3
- Baths: 2
- Built: 1998
- Size: 1656 sq ft
- Stories: 1
- Rooms: 8
- Fireplaces: 1
- Type: Single Family Residence

### Home Values

- Tax Value (2025): $349,868
- AVM Estimate: $219,999
- Last Sold (2020): $72,500

### Perks

- Fireplace</content>
</result>
---

Title: Waterfront Real Estate Auction  197 E Marney Dr, Burgaw, NC
URL: https://www.gotoauction.com/sales/view/1871514.html
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\28aab197-8204-4022-b861-3b8ebbc85b6c.txt
Size: 51.3 KB, 70 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---


### Turn 76 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [1366 Nc Highway 53   Burgaw, NC 28425](https://www.carolinaicon.com/listing-detail/1159039289/1366_Nc_Highway_53-Burgaw-NC)
2. [1366 Nc Highway 53](https://www.paulavargasrealtor.com/property-search/detail/87/100493754/1366-nc-highway-53-burgaw-nc-28425/)
3. [Perry & Company Sotheby's International Realty](https://beta-pacsir.staging.gabriels.net/eng/sales/detail/311-l-2486-100493754/1366-nc-highway-53-burgaw-nc-28425)
4. [1366 Nc Highway 53 
	Burgaw, 
	NC 
	28425](https://www.longandfoster.com/homes-for-sale/1366-Nc-Highway-53-Burgaw-NC-28425-400139183)
5. [9433 Nc Highway 53 E, Burgaw, NC 28425 | MLS 100514782 | Listing Information | California Realty | Berkshire Hathaway HomeServices California Properties](https://www.agentviewsites.com/homes-for-sale/9433-Nc-Highway-53-E-Burgaw-NC-28425-424861320)

Synthesis:
1366 NC Highway 53, Burgaw, NC 28425 was a 1964 brick ranch, 2-bedroom/1.5-bath, 1,107-sq-ft home on 0.57 acres. It used an on-site septic system and well water, and had no HOA/subdivision. It sold for $250,000 on May 1, 2025. [1][2]

Highlights:
<result id="1">
<title>1366 Nc Highway 53   Burgaw, NC 28425</title>
<url>https://www.carolinaicon.com/listing-detail/1159039289/1366_Nc_Highway_53-Burgaw-NC</url>
<content>$250,000

$250,000

1366 Nc Highway 53 Burgaw, NC 28425

...

NC > Burgaw> Not In Subdivision

...

2 Beds

2 Baths

1,107 SqFt

Sold on 05/01/2025

# 1366 Nc Highway 53 Burgaw, NC 28425

GET MORE INFORMATION

...

UPDATED:

## Key Details

Sold Price $250,000

Property Type Single Family Home

Sub Type Single Family Residence

Listing Status Sold

Purchase Type For Sale

Square Footage 1,107 sqft

Price per Sqft $225

Subdivision Not In Subdivision

MLS Listing ID 100493754

Sold Date 05/01/25

Style Wood Frame

Bedrooms 2

Full Baths 1

Half Baths 1

HOA Y/N No

Originating Board Hive MLS

Year Built 1964

Annual Tax Amount $1,078

Lot Size 0.570 Acres

Acres 0.57

Lot Dimensions 143 x 210 x 94 x 226

Property Sub-Type Single Family Residence

Property Description

This adorable 2-bedroom, 1.5-bathroom brick ranch home offers the perfect blend of comfort and convenience. Situated on a private lot just minutes from downtown Burgaw and i-40, the home provides easy access to all the area amenities while offering a peaceful and private oasis. Inside the home features beautiful hardwood floors throughout and a cozy wood-burning fireplace, perfect for those cooler evenings. The encapsulated crawlspace gives peace of mind to the buyer. The full bathroom features a handicapped-accessible shower, providing added convenience and accessibility. Schedule your showing today!

## Location

State NC

County Pender

Community Not In Subdivision

Zoning INCORP

Direction Start on NC-53 E. Pass by KFC on the left. Home will be on the left in under a mile.

Location Details Mainland

## Rooms

Basement Crawl Space

Primary Bedroom Level Primary Living Area

## Interior

Interior Features None

Heating Heat Pump, Electric

Flooring Wood

Appliance Washer, Stove/Oven - Gas, Refrigerator, Dryer

Laundry Inside

## Exterior

Parking Features Off Street

Roof Type Shingle

Porch Deck, Porch

## Building

Story 1

Entry Level One

Sewer Septic On Site

Water Well

New Construction No

...

## Others

Tax ID 3229-79-2234-0000

...

Listed by Real Broker LLC</content>
</result>

<result id="2">
<title>1366 Nc Highway 53</title>
<url>https://www.paulavargasrealtor.com/property-search/detail/87/100493754/1366-nc-highway-53-burgaw-nc-28425/</url>
<content>1366 Nc Highway 53 Burgaw, NC 28425 | MLS 100493754

- MLS # 100493754
- Property Search
- Home

Back to Results

# 1366 Nc Highway 53

Burgaw, NC 28425 View Map $250,000 Schedule a Tour

Beds2

Baths1Full11/2

Sq.Ft.1,107

Year1964

Schedule a Tour Save Share Social

Full-Size Photos Virtual Tour View All 39 Photos

### Paula Vargas Realtor

(910) 262-0257 (+19102620257)

---

Ready to go see it?

Schedule a Tour

---

Need more info?

Ask a Question

Status: Pending

Property Type:Single Family Residence

MLS #:100493754

Sq. Feet:1,107

On Site:47 Days

Lot Size:24,829 Sq. Ft.

County:Pender

This adorable 2-bedroom, 1.5-bathroom brick ranch home offers the perfect blend of comfort and convenience. Situated on a private lot just minutes from downtown Burgaw and i-40, the home provides easy access to all the area amenities while offering a peaceful and private oasis. Inside the home features beautiful hardwood floors throughout and a cozy wood-burning fireplace, perfect for those cooler evenings. The encapsulated crawlspace gives peace of mind to the buyer. The full bathroom features a handicapped-accessible shower, providing added convenience and accessibility. Schedule your showing today!

...

## Community Information

Address: 1366 Nc Highway 53, Burgaw, NC 28425

County: Pender

City: Burgaw

Secondary Subdivision: N/A

Zip Code: 28425

...

## Architecture

Bedrooms: 2

Bathrooms: 1 Full / 1 Half

Year Built: 1964

Stories: 1

Construction Materials: Brick Veneer

Construction Type: Stick Built

Construction: Wood Frame

New Construction: No

Roof: Shingle

Basement: Crawl Space

## Features / Amenities

Appliances: Washer, Stove/Oven - Gas, Refrigerator, Dryer

Flooring: Wood

Laundry: Inside

Patio And Porch: Deck, Porch

Parking Features: Off Street

Heating: Heat Pump, Electric

Total Rooms: 7

## Property Features

Lot Size: 24,829 Sq. Ft. / 0.57 Acres

Lot Dimensions: 143 x 210 x 94 x 226

Sewer: Septic On Site

Water: Well

Road Surface: Paved

Zoning: INCORP

Directions: Start on NC-53 E. Pass by KFC on the left. Home will be on the left in under a mile.

## Tax and Financial Info

Tax Year: 2023

Tax Annual Amount: $1,078.91

Listing Terms: Cash, Conventional, FHA, USDA Loan, VA Loan

Legal Description: Recombined Tr E/S Nc Hwy 53 E

...

Listing provided courtesy of Real Broker LLC.

The data relating to real estate on this web site comes in part from the Internet Data Exchange program of North Carolina Regional MLS LLC, and is updated as of April 27, 2025 12:15 PM EST. All information is deemed reliable but not guaranteed and should be independently verified. All properties are subject to prior sale, change, or withdrawal.</content>
</result>

<result id="3">
<title>Perry & Company Sotheby's International Realty</title>
<url>https://beta-pacsir.staging.gabriels.net/eng/sales/detail/311-l-2486-100493754/1366-nc-highway-53-burgaw-nc-28425</url>
<content>1366 Nc Highway 53 

1366 Nc Highway 53 Burgaw, North Carolina 28425 United States

$250,000

For Sale

2 BD 1 BA Single Family Home

1 of 20

FRIEND

Open House

Size

: 2
 Bedrooms 

: 1
 Full Bath 

: 1
 Partial Bath 

: 1,107 Sq Ft. 
 Interior 

: .57 Acres
 Exterior 

Financial

$250,000

Change Currency

: $226
 Price / Sq. Ft. 

: $90
 Monthly taxes 

: $1,079
 Annual taxes 

Details

: Single Family Home
Property type

: 1964
 Year Built 

: Pender County Schools
 School District 

: Not In Subdivision
 Subdivision 

: 100493754
Web Id

: 607
Days Posted

## 1366 Nc Highway 53, 1366 Nc Highway 53 Burgaw, North Carolina 28425 United States

This adorable 2-bedroom, 1.5-bathroom brick ranch home offers the perfect blend of comfort and convenience. Situated on a private lot just minutes from downtown Burgaw and i-40, the home provides easy access to all the area amenities while offering a peaceful and private oasis. Inside the home features beautiful hardwood floors throughout and a cozy wood-burning fireplace, perfect for those cooler evenings. The encapsulated crawlspace gives peace of mind to the buyer. The full bathroom features a handicapped-accessible shower, providing added convenience and accessibility. Schedule your showing today! Listing Courtesy of Lisa M Page, Real Broker LLC</content>
</result>

<result id="4">
<title>1366 Nc Highway 53 
	Burgaw, 
	NC 
	28425</title>
<url>https://www.longandfoster.com/homes-for-sale/1366-Nc-Highway-53-Burgaw-NC-28425-400139183</url>
<content>-- -- -- -- -- -- -- -- --

1366 Nc Highway 53, Burgaw, NC 28425 | MLS 100493754 | Listing Information | Long & Foster $(function(){ CustomerLogin.load({}); }); --

Toggle More / Contact

--

0 && $('#rif-lastname').val().length 0 && $('#rif</content>
</result>

<result id="5">
<title>9433 Nc Highway 53 E, Burgaw, NC 28425 | MLS 100514782 | Listing Information | California Realty | Berkshire Hathaway HomeServices California Properties</title>
<url>https://www.agentviewsites.com/homes-for-sale/9433-Nc-Highway-53-E-Burgaw-NC-28425-424861320</url>
<content>SOLD $264,000 

 Date 01/22/2026 

# 9433 Nc Highway 53 E Burgaw, NC 28425
...
Pender Bathrooms 2 Full Year Built 1962 

 Lot Size 1 Acres 

 Water Well Stories 1 Construction Brick Sewer Septic Tank</content>
</result>
---


### Turn 77 (Function)
[tool_response]
# Content from https://www.coldwellbankerhomes.com/carolinas/390-newtown-loop-rd/pid_73363380/

Page image: https://m.cbhomes.com/p/603/100600405/35BfeFC2c948455/original.webp

390 Newtown Loop Rd, Atkinson, NC 28421 - MLS 100600405 - Coldwell Banker

# 390 Newtown Loop Rd Atkinson, NC 28421

 $290,000 

- For Sale
- Active
- Single Family
- 3 Beds
- 2 Full Baths
- 1,325 Sq. Ft.
- 1.21 Acres

- 29 Photos
- Map & Location
- Street View

Welcome to 390 Newtown Loop Road in Atkinson! This beautifully refreshed 3-bedroom, 2-bath home offers plenty of space, a bonus room, and 1.21 acres with a peaceful, private setting. Fresh paint throughout gives the home a clean, bright feel, while the updated flooring adds a warm, modern touch. The spacious kitchen features an abundance of white cabinetry, granite countertops, stainless steel appliances, and a stylish subway tile backsplash. The bathrooms have also been nicely updated, including a tiled walk-in shower and modern finishes. The bedrooms offer generous space, natural light, and ample closet storage. Outside, you'll love the large front porch and expansive yard with plenty of room to enjoy the privacy of your 1.21-acre lot. If you're looking for a move-in ready home with a little room to spread out, this one is worth a look!

## Full Property Details for 390 Newtown Loop Rd

### General

- Price: $290,000
- Taxes: $1,299 (2025)
- Status: Active
- Type: Single Family
- Source: 2253
- MLS ID: 100600405
- Updated: 11/5/2026
- Added to Site: 89 day(s) ago

### Interior

- Number of Rooms: 5
- Interior Features: None

### Rooms

#### Bathrooms

- Total Bathrooms: 2
- Full Bathrooms: 2

#### Bedrooms

- Total Bedrooms: 3
- Primary Bedroom: Primary Living Area

### Exterior

- Porch/Patio/Deck: None

### Parking

- Parking Features: Gravel

### Location

- County: Pender
- Subdivision: Not In Subdivision 
- Driving Directions: Turn left onto Beattys Bridge Rd Turn right onto Slocum Trail Turn left onto Newtown Loop Rd and the destination will be on the left

### School Information

- Elementary School: Malpass Corner
- Middle School: West Pender
- High School: Pender High

### Heating & Cooling

- Air Conditioning: Yes
- Cooling Type: Central Air, Heat Pump
- Heating Type: Heat Pump, Electric

### Utilities

- Sewer: Septic Tank
- Water: Well
- Utility Description: Other

### Structural Information

- Structure Type: Steel Frame, Stick Built
- Construction: Brick Veneer, Steel Frame
- Roof: Architectural Shingle
- Entry Floor Number: 1
- Square Feet: 1,325
- Year Built: 1990

### Lot Features

- Lot Size (Acres): 1.21
- Lot Size (Sq. Ft.): 52,708
- Lot Dimensions: 52708
- Frontage: City Street, State Road
- Zoning: RP
- Fencing (Description): None

### Green Features

- Building Certification: None

### Financial Considerations

- For Sale: Yes
- Price Per Sq. Ft.: $218.87
- Assessment Amount: $120,849
- Tax Amount: $1,299.73
- Tax Year: 2025
- Terms: Cash, Conventional, FHA, USDA Loan, VA Loan

### Disclosures and Reports

- Special Conditions: Standard
- Legal Description: 1.21 ACARES B/S SR 1203
- Property ID: 2248-25-3216-0000

Listed by Costello Real Estate & Investments, Fannie Fann

### Listing agent

Meet the Listing agent

— 390 Newtown Loop Rd —

- Fannie Fann

Costello Real Estate & Investments

## Schools serving 390 Newtown Loop Rd

 School District: Pender County Schools 

| Name | Grades | Distance |
| --- | --- | --- |
| Malpass Corner Elementary School 4992 Malpass Corner Road, Burgaw, NC 28425 | PK-5 | 8.2 mi |
| West Pender Middle School 10750 North Carolina 53, Burgaw, NC 28425 | 6-8 | 5.3 mi |
| Pender High School 5380 North Carolina 53, Burgaw, NC 28425 | 9-12 | 10.5 mi |

Disclaimer: School attendance boundaries provided by ATTOM Data Solutions and are for reference only. Contact the school directly to verify enrollment eligibility. 

## Price & Sales History for 390 Newtown Loop Rd Get Price Alerts and Save Property 

Date Details Price Change Source

11/05/2026 Price Reduced $290,000 -3.33% MLS

10/01/2026 Price Reduced $300,000 -4.76% MLS

9/11/2026 Price Reduced $315,000 -3.08% MLS

9/01/2026 Listed $325,000 543.02% MLS

3/01/2017 Sold $50,543 — Public Record

Disclaimer: Historical sales information is derived from public records provided by the county offices. Information is not guaranteed and should be independently verified.

## Tax History for 390 Newtown Loop Rd

Year Property Taxes Change Tax Assessment Change

2025 $1,300 — $54,907 -70%

2025 $1,300 100% $184,872 53%

2024 100% $120,849 —

2022 100% $120,849 4%

2020 -100% $116,415 —

2019 $1,160 2% $116,415 7%

2018 $1,138 — $108,320 —

2017 $1,138 1% $108,320 —

2016 $1,127 3% $108,320 —

2015 $1,092 24% $108,320 —

2013 $882 — $108,320 —

Disclaimer: Historical tax information is derived from public records provided by the county offices. Information is not guaranteed and should be independently verified.

*These costs are estimates, and the interest rates assume exceptional credit standing.

Listed by Costello Real Estate & Investments, Fannie Fann

 390 Newtown Loop Road, Atkinson, NC 28421 (MLS# 100600405) is a Single Family property with 3 bedrooms and 2 full bathrooms. 390 Newtown Loop Road is currently listed for $290,000 and was received on September 01, 2026. Want to learn more about 390 Newtown Loop Road? Do you have questions about finding other Single Family real estate for sale in Atkinson? You can browse all Atkinson real estate or contact a Coldwell Banker agent to request more information.

### Turn 78 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find a primary broker URL for 390 Newtown Loop Atkinson.","search_term":"390 Newtown Loop Road Atkinson NC 28421 Costello listing 100600405"}
- namespace: cursor
- toolName: WebSearch
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- offset: 204
- limit: 8

### Turn 79 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [390 Newtown Loop Road, Atkinson, NC 28421 - MLS# 100600405 - Coldwell Banker](https://www.coldwellbanker.com/nc/atkinson/390-newtown-loop-rd/lid-P00800000HGcie3nYFzP8PcEIriild1eUDK70B6Q)
2. [390 Newtown Loop Rd, Atkinson, NC 28421 - MLS 100600405 - Coldwell Banker](https://www.coldwellbankerhomes.com/carolinas/390-newtown-loop-rd/pid_73363380/)
3. [390 Newtown Loop Road, Atkinson, NC, 28421 | MLS 100600405 | CapCenter](https://www.capcenter.com/homes/real-estate/390-newtown-loop-road-atkinson-nc-28421)
4. [390 Newtown Loop Rd, Atkinson, NC 28421 | MLS# 100600405](https://www.estately.com/listings/info/390-newtown-loop-road-atkinson-nc-28421--1)
5. [390 Newtown Loop Road, Atkinson, NC 28421 | MLS#: 100600405 | Atkinson Real Estate](http://mcostin.seacoastrealty.com/for-sale/390-newtown-loop-road-atkinson-nc-28421/id_3572961)

Synthesis:
390 Newtown Loop Road, Atkinson, NC 28421 (MLS 100600405) is an active single-family listing by Fannie Fann of Costello Real Estate & Investments. It is a 3-bedroom, 2-bath, 1,325-sq-ft home on 1.21 acres, currently priced at $290,000. [1][2]

Highlights:
<result id="1">
<title>390 Newtown Loop Road, Atkinson, NC 28421 - MLS# 100600405 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/nc/atkinson/390-newtown-loop-rd/lid-P00800000HGcie3nYFzP8PcEIriild1eUDK70B6Q</url>
<content>390 Newtown Loop Road, Atkinson, NC 28421 - MLS# 100600405 - Coldwell Banker

 Local Realty Service Provided By: Coldwell Banker Sea Coast Advantage

See 29 photos

390 Newtown Loop Road, 

Atkinson, NC 28421

# $290,000

# 3

Beds

# 2

Baths

# 1,325

Sq Ft

# Single Family

Active

Listed by

Fannie Fann

Costello Real Estate & Investments

Last updated:

November 22, 2026, 11:42 AM

MLS#

100600405

Source:

NC CCAR

# About This Home

390 Newtown Loop Road

Welcome to 390 Newtown Loop Road in Atkinson! This beautifully refreshed 3-bedroom, 2-bath home offers plenty of space, a bonus room, and 1.21 acres with a peaceful, private setting. Fresh paint throughout gives the home a clean, bright feel, while the updated flooring adds a warm, modern touch. The spacious kitchen features an abundance of white cabinetry, granite countertops, stainless steel appliances, and a stylish subway tile backsplash. The bathrooms have also been nicely updated, including a tiled walk-in shower and modern finishes. The bedrooms offer generous space, natural light, and ample closet storage. Outside, you'll love the large front porch and expansive yard with plenty of room to enjoy the privacy of your 1.21-acre lot. If you're looking for a move-in ready home with a little room to spread out, this one is worth a look!

# Home Facts

Single Family

bathtub

2 Baths

bed

# 3 Bedrooms

calendar_today

 Built in 1990

Subdivision & Development:

Not In Subdivision

# Price Summary

290,000

square_foot

$218 per Sq. Ft.

MLS #:

100600405

Last Updated:

November 22, 2026, 11:42 AM

Added:

2 month(s) ago

# Bedrooms

Total Bedrooms:

# 3

# Bathrooms

Total Bathrooms:

2

Full Bathrooms:

2

# Interior

Living Area:

1,325 Sq. Ft.

# Structure

Building Area:

1,325 Sq. Ft.

Year Built:

1990

# Lot

Lot Size (Sq. Ft):

52,707

# Finances & Disclosures

$290,000

Price per Sq. Ft:

$218 per Sq. Ft.</content>
</result>

<result id="2">
<title>390 Newtown Loop Rd, Atkinson, NC 28421 - MLS 100600405 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/carolinas/390-newtown-loop-rd/pid_73363380/</url>
<content>390 Newtown Loop Rd, Atkinson, NC 28421 - MLS 100600405 - Coldwell Banker

# 390 Newtown Loop Rd Atkinson, NC 28421

 $290,000 

- For Sale
- Active
- Single Family
- 3 Beds
- 2 Full Baths
- 1,325 Sq. Ft.
- 1.21 Acres

- 29 Photos
- Map & Location
- Street View

Welcome to 390 Newtown Loop Road in Atkinson! This beautifully refreshed 3-bedroom, 2-bath home offers plenty of space, a bonus room, and 1.21 acres with a peaceful, private setting. Fresh paint throughout gives the home a clean, bright feel, while the updated flooring adds a warm, modern touch. The spacious kitchen features an abundance of white cabinetry, granite countertops, stainless steel appliances, and a stylish subway tile backsplash. The bathrooms have also been nicely updated, including a tiled walk-in shower and modern finishes. The bedrooms offer generous space, natural light, and ample closet storage. Outside, you'll love the large front porch and expansive yard with plenty of room to enjoy the privacy of your 1.21-acre lot. If you're looking for a move-in ready home with a little room to spread out, this one is worth a look!

## Full Property Details for 390 Newtown Loop Rd

### General

- Price: $290,000
- Taxes: $1,299 (2025)
- Status: Active
- Type: Single Family
- Source: 2253
- MLS ID: 100600405
- Updated: 11/5/2026
- Added to Site: 84 day(s) ago

### Interior

- Number of Rooms: 5
- Interior Features: None

### Rooms

#### Bathrooms

- Total Bathrooms: 2
- Full Bathrooms: 2

#### Bedrooms

- Total Bedrooms: 3
- Primary Bedroom: Primary Living Area

### Exterior

- Porch/Patio/Deck: None

### Parking

- Parking Features: Gravel

### Location

- County: Pender
- Subdivision: Not In Subdivision 
- Driving Directions: Turn left onto Beattys Bridge Rd Turn right onto Slocum Trail Turn left onto Newtown Loop Rd and the destination will be on the left

### School Information

- Elementary School: Malpass Corner
- Middle School: West Pender
- High School: Pender High

### Heating & Cooling

- Air Conditioning: Yes
- Cooling Type: Central Air, Heat Pump
- Heating Type: Heat Pump, Electric

### Utilities

- Sewer: Septic Tank
- Water: Well
- Utility Description: Other

### Structural Information

- Structure Type: Steel Frame, Stick Built
- Construction: Brick Veneer, Steel Frame
- Roof: Architectural Shingle
- Entry Floor Number: 1
- Square Feet: 1,325
- Year Built: 1990

### Lot Features

- Lot Size (Acres): 1.21
- Lot Size (Sq. Ft.): 52,708
- Lot Dimensions: 52708
- Frontage: City Street, State Road
- Zoning: RP
- Fencing (Description): None

### Green Features

- Building Certification: None

### Financial Considerations

- For Sale: Yes
- Price Per Sq. Ft.: $218.87
- Assessment Amount: $120,849
- Tax Amount: $1,299.73
- Tax Year: 2025
- Terms: Cash, Conventional, FHA, USDA Loan, VA Loan

### Disclosures and Reports

- Special Conditions: Standard
- Legal Description: 1.21 ACARES B/S SR 1203
- Property ID: 2248-25-3216-0000

Listed by Costello Real Estate & Investments, Fannie Fann

### Listing agent

Meet the Listing agent

— 390 Newtown Loop Rd —

- Fannie Fann

Costello Real Estate & Investments

...

## Price & Sales History for 390 Newtown Loop Rd Get Price Alerts and Save Property 

Date Details Price Change Source

11/05/2026 Price Reduced $290,000 -3.33% MLS

10/01/2026 Price Reduced $300,000 -4.76% MLS

9/11/2026 Price Reduced $315,000 -3.08% MLS

9/01/2026 Listed $325,000 543.02% MLS

3/01/2017 Sold $50,543 — Public Record

Disclaimer: Historical sales information is derived from public records provided by the county offices. Information is not guaranteed and should be independently verified.</content>
</result>

<result id="3">
<title>390 Newtown Loop Road, Atkinson, NC, 28421 | MLS 100600405 | CapCenter</title>
<url>https://www.capcenter.com/homes/real-estate/390-newtown-loop-road-atkinson-nc-28421</url>
<content># 390 Newtown Loop Road

Atkinson, NC, 28421

$300,000

3 Beds

2 Baths

1,325 Sq Ft

1.21 Acres

## About This Property

Welcome to 390 Newtown Loop Road in Atkinson!

...

### Important Details

Status: Active Date listed: 9/1/2026 Time on Market: 36 days List Price: $300,000 Price/Sq. Ft: $226

Living area: 1,325 sq. feet Lot Size: 1.21 acres Year Built: 1970 County: Pender Community: Not In Subdivision HOA: No

### Interior Details

Bathrooms: 2 Full Basement: Crawl Space Heating: Heat Pump, Electric Cooling: Central Air, Heat Pump

Ro

...

Roof: Shingle

Construction: Brick Veneer, Frame

#### Lot Info

Lot Size: 1.21 acres

Lot Size (Sq Ft): 1 sq ft

Parcel Number: 2248-25-3216-0000

...

### Listing Details

Service: Full Service MLS ID: 100600405

MLS System: HiveMLS MLS Status: Active

Listed by: Fannie Fann, Costello Real Estate & Investments

No MLS provider listed</content>
</result>

<result id="4">
<title>390 Newtown Loop Rd, Atkinson, NC 28421 | MLS# 100600405</title>
<url>https://www.estately.com/listings/info/390-newtown-loop-road-atkinson-nc-28421--1</url>
<content>390 Newtown Loop Rd, Atkinson, NC 28421 | MLS# 100600405

29 photos

Listing courtesy of HIVE / Costello Real Estate & Investments

House for sale

↓$10K price drop

$290,000 Est.$2,372/mo

3 beds 2 baths 1,325 sqft

390 Newtown Loop Road, Atkinson, NC 28421

Open Map

## Home details

1.21 acre lot$218 per sqft 1990 build 77 days on site

Welcome to 390 Newtown Loop Road in Atkinson! This beautifully refreshed 3-bedroom, 2-bath home offers plenty of space, a bonus room, and 1.21 acres with a peaceful, private setting. Fresh paint throughout gives the home a clean, bright feel, while the updated flooring adds a warm, modern touch. The spacious kitchen features an abundance of white cabinetry, granite countertops, stainless steel appliances, and a stylish subway tile backsplash. The bathrooms have also been nicely updated, including a tiled walk-in shower and modern finishes. The bedrooms offer generous space, natural light, and ample closet storage. Outside, you'll love the large front porch and expansive yard with plenty of room to enjoy the privacy of your 1.21-acre lot. If you're looking for a move-in ready home with a little room to spread out, this one is worth a look!

Listing courtesy of HIVE / Costello Real Estate & Investments

Last checked: unable to check · Last updated Nov 9, 2026 · Source: HIVE</content>
</result>

<result id="5">
<title>390 Newtown Loop Road, Atkinson, NC 28421 | MLS#: 100600405 | Atkinson Real Estate</title>
<url>http://mcostin.seacoastrealty.com/for-sale/390-newtown-loop-road-atkinson-nc-28421/id_3572961</url>
<content>390 Newtown Loop Road, Atkinson, NC 28421 | MLS#: 100600405 | Atkinson Real Estate

$325,000

 $1,695 est/mo Sourced by Back At You

# 390 Newtown Loop Road, Atkinson, NC 28421

### Atkinson, NC 28421

### Description

Welcome to 390 Newtown Loop Road in Atkinson! This beautifully refreshed 3-bedroom, 2-bath home offers plenty of space, a bonus room, and 1.21 acres with a peaceful, private setting. Fresh paint throughout gives the home a clean, bright feel, while the updated flooring adds a warm, modern touch. The spacious kitchen features an abundance of white cabinetry, granite countertops, stainless steel appliances, and a stylish subway tile backsplash. The bathrooms have also been nicely updated, including a tiled walk-in shower and modern finishes. The bedrooms offer generous space, natural light, and ample closet storage. Outside, you'll love the large front porch and expansive yard with plenty of room to enjoy the privacy of your 1.21-acre lot. If you're looking for a move-in ready home with a little room to spread out, this one is worth a look!

### Details

| MLS # | 100600405 |
| --- | --- |
| Listing Type | For Sale |
| Style | House |
| Sub-Type | Resale |
| Status | Active |
| Year | 1990 |
| Days On Site | 8 |
| Listing Provided By | Costello Real Estate & Investments | Fannie Fann |

### Features

| Bed(s) | 3 |
| --- | --- |
| Bath(s) | 2 Total |
| SQ Feet | 1,325 |
| Story(s) | 1 |
| Zoning | RP |
| Acreage | 1.21 |
| Property View | See Remarks |

### Interior

| Interior Features | None |
| --- | --- |
| Heating Yes / No | Yes |
| Cooling Yes / No | Yes |
| Cooling | Central Air, Heat Pump |
| Fireplace Yes / No | No |
| Rooms Total | 5 |

### Exterior

| Roof | Architectural Shingle |
| --- | --- |
| Foundation Details | Crawl Space |
| View | See Remarks |
| Construction Materials | Brick Veneer, Steel Frame |

### Parking

| Attached Garage Yes / No | No |
| --- | --- |
| Garage Yes / No | No |
| Parking Features | Gravel |

### Utilities

...

### Taxes

| Tax Assessed Value | 120849 |
| --- | --- |
| Tax Book Number | 0 |
| Tax Legal Description | 1.21 ACARES B/S SR 1203 |
| Tax Year | 2025 |

...

Costello Real Estate & Investments – (919) 917-9583 – hello@costellorei.com</content>
</result>
---


### Turn 80 (Function)
[tool_response]
... 203 lines not shown ...
- 17 Nov 2026, 11:06 PM: Rank houses **closer to a major city, inside 30 minutes**, first, and rank a **basement** higher. Low square footage, including a tiny home, is acceptable. Still site-built. He locked a **metro of about 100,000 or more**. Past 30 minutes **drops**. A basement **ranks higher** and is not required. Casper does not count.
- 17 Nov 2026, ~11:20 PM: Re-pulled against that clock. First board is off. One keep: [10801 SW Bluff Rd, St. Joseph MO](https://showcase.realestatedigital.com/property-details/10801-sw-bluff-rd-saint-joseph-mo-64504-290000542375?l=439802598), Active $189,900, unfinished basement, 2.45 acres. Metro about 120,000. Canvas updated. Not posted to Slack.
- 23 Nov 2026, ~9:36 PM ET: Daily house run must **include modular houses with basements** and **rank them above stick-built and brick**. HUD manufactured stays out. Stick/brick stays on the board, ranked lower. Chat cannot rewrite the saved automation; local hunt files and the workspace rule are updated. Slack stays `#propertysearch`. A replacement daily draft has to be saved in the Automations editor.
- 23 Nov 2026, night ET: Asked for homes with the current locks inside **one hour of Wilmington, NC**. Two Active keeps, both crawl, no modular-on-basement: [143 High Hill Rd, Jacksonville](https://www.homescb.com/homes/143-High-Hill-Road/Jacksonville/NC/28540/183269143/) $256.5k, 1.38 ac, brick ranch, septic, ~50 min; [7711 Hallsboro Rd S, Whiteville](https://global.bhhs.com/homes-for-sale/7711-Hallsboro-Road-S-Whiteville-NC-28472-441597119) $95k foreclosure, 1.27 ac, brick ranch, septic, ~50–55 min. Teachey 3001 S NC 11 sold 4 Nov. Sidbury Pending. Canvas: `canvases/wilmington-one-hour.canvas.tsx`. This hour is a one-off board, not a new nationwide clock.
- 23 Nov 2026, ~9:25 PM ET: Asked for homes with the current locks inside **one hour of 111 West Jay Street, Ozark MO**. Two Active keeps: [357 Fordland Hills Dr](https://www.reecenichols.com/realestate/details/78421593/357-fordland-hills-drive-fordland-mo-65652) $269.9k, 4.3 ac, walkout, ~28 min; [26247 State Hwy U, Mansfield](https://www.coldwellbanker.com/mo/mansfield/26247-st-highway-u/lid-P00800000HE5TwSLJ3kbH4PGadmsSlNWXn6nM53u) $230k, 5 ac, unfinished basement, on the hour. Canvas: `canvases/ozark-one-hour.canvas.tsx`.
- 23 Nov 2026, night: Asked for already-built modular houses with a basement that still match the house locks, including recently dropped. No Active page cleared every lock. Closest sold fit: [5075 SR 250 NW, Beach City OH](https://www.coldwellbankerhomes.com/ohio/5075-state-route-250-nw/pid_67959043/), modular/prefab ranch, full basement, 1.01 ac, septic, sold 4 Aug 2025 for $256k, Canton about 25 min. Closest Active true modular: [87 Denholm Rd, Mifflintown PA](https://www.yorkhomes.net/homes/87-Denholm-Road/MIFFLINTOWN/PA/17059/183517495/), $175k, 1.36 ac, full basement, septic; Harrisburg about 50 min. Canvas: `canvases/modular-basement-listings.canvas.tsx`.
   210|- 23 Nov 2026, ~9:08 PM ET: Asked whether a modular home can sit on a basement foundation. Yes: modular (residential code, crane-set) is routinely set on a full or walkout basement built on site to the factory plan. HUD manufactured is a different path and stays out of the hunt. Current ranch (1,568 sq ft over an unfinished 56×28 shell) can be that stack if the factory designs the floor and stair for a basement.
- 23 Nov 2026, evening: Asked to show only listings that already match the house locks **and have a basement**. Vacant land off. Three Active pages in St. Joseph: [3901 S 22nd](https://www.remax-midstates.com/realestate/details/24987130/3901-s-22nd-street-st-joseph-mo-64503) $159k, Bluff Rd $189.9k, [6501 S 16th](https://showcase.realestatedigital.com/property-details/6501-s-16th-st-saint-joseph-mo-64504-290000546202?l=437169737) $245k. Canvas: `canvases/house-basement-only.canvas.tsx`. Basement is a filter on this board, not a new hunt lock.
... 13 lines not shown ...

### Turn 81 (Assistant)
[tool_request: Write]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\wilmington-one-hour.canvas.tsx
- contents: import {
  Callout,
  Divider,
  Grid,
  H1,
  H2,
  Link,
  Stack,
  Stat,
  Table,
  Text,
} from "cursor/canvas";

export default function WilmingtonOneHour() {
  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>One hour of Wilmington</H1>
        <Text tone="secondary">
          Live pull 29 Nov 2026, night ET. Clock is about one hour of
          downtown Wilmington, NC. House already on the lot, more than 1
          acre, utility power, septic or city sewer, no HOA, Active or
          Contingent, cash under about $300k. Modular on a basement would
          rank first. Stick and brick can stay without a basement. HUD
          manufactured stays out.
        </Text>
      </Stack>

      <Grid columns={3} gap={12}>
        <Stat value="2" label="Houses that still clear the locks" />
        <Stat value="1" label="New keep this pull" />
        <Stat value="$220k–$257k" label="Asking range on this board" />
      </Grid>

      <Callout
        tone="warning"
        title="This coast still has no basement keep"
      >
        Nothing Active tonight is a state-code modular on a basement inside
        this hour. The two keeps are crawl or an enclosed ground level, not
        a basement. Hallsboro went Pending since 23 Nov.
      </Callout>

      <Stack gap={8}>
        <H2>On the board</H2>
        <Table
          headers={["Listing", "Price", "Acres", "Drive", "Why it stays"]}
          columnAlign={["left", "right", "right", "left", "left"]}
          rowTone={["neutral", "info"]}
          rows={[
            [
              <Link href="https://www.homescb.com/homes/143-High-Hill-Road/Jacksonville/NC/28540/183269143/">
                143 High Hill Rd, Jacksonville NC
              </Link>,
              "$256,500",
              "1.38",
              "~50 min",
              "Still Active, same ask. 1960 brick ranch, crawl, septic, public water, no HOA. R-15: confirm a guest RV hookup.",
            ],
            [
              <Link href="https://global.bhhs.com/homes-for-sale/425-Colonial-Landing-Road-SE-Bolivia-NC-28422-436737812">
                425 Colonial Landing Rd SE, Bolivia NC
              </Link>,
              "$220,000",
              "1.06",
              "~35 min",
              "New to this board. Active, reduced 12 Oct. 2000 block house, 952 sq ft, septic, well, no HOA. Elevated living; enclosed ground level is storage, not a basement. Co-R-7500: confirm a guest RV hookup.",
            ],
          ]}
        />
        <Text tone="tertiary">
          Source: Hive MLS 100613789 and 100593291, broker pages opened 29
          Nov 2026. Drive times are downtown Wilmington.
        </Text>
      </Stack>

      <Divider />

      <Stack gap={8}>
        <H2>Dropped this pull</H2>
        <Table
          headers={["Listing", "Why it is off"]}
          columnAlign={["left", "left"]}
          rows={[
            [
              <Link href="https://global.bhhs.com/homes-for-sale/7711-Hallsboro-Road-S-Whiteville-NC-28472-441597119">
                7711 Hallsboro Rd S, Whiteville NC
              </Link>,
              "Was a keep at $95,000. Pending. Brick ranch, 1.27 acres, septic, crawl.",
            ],
            [
              <Link href="https://www.carolinacoastalgroup.com/homes/8206-Sidbury-Road/Wilmington/NC/28411/180146593/">
                8206 Sidbury Rd, Wilmington NC
              </Link>,
              "1.87 acres, brick ranch, septic, no HOA, crawl. Active Under Contract at $215,000.",
            ],
            [
              <Link href="https://www.thekeytowilmington.com/property-search/detail/87/100598147/3001-s-nc-11-hwy-teachey-nc-28464/">
                3001 S NC 11 Hwy, Teachey NC
              </Link>,
              "Brick bungalow, 1.44 acres, septic. Sold 4 Nov 2026 for $162,500.",
            ],
            [
              <Link href="https://www.sellingthecoastalcarolinas.com/homes/7655-Shaw-Highway/Rocky-Point/NC/28457/183625929/">
                7655 Shaw Hwy, Rocky Point NC
              </Link>,
              "Still Active $239,000. 1.65 acres. Septic needs replacement. Perc-only is a gap.",
            ],
            [
              <Link href="https://www.coldwellbanker.com/nc/atkinson/390-newtown-loop-rd/lid-P00800000HGcie3nYFzP8PcEIriild1eUDK70B6Q">
                390 Newtown Loop Rd, Atkinson NC
              </Link>,
              "Active $290,000, 1.21 acres, septic, crawl, no HOA. Steel frame 1990; treat as HUD until the page says modular or not a double-wide.",
            ],
            [
              <Link href="https://www.coldwellbankerhomes.com/nc/bolivia/200-randolphville-road-ne/pid_73038308/">
                200 Randolphville Rd NE, Bolivia NC
              </Link>,
              "Brick ranch, 5.52 acres, new septic. Pending at $199,999.",
            ],
            [
              <Link href="https://www.capcenter.com/homes/real-estate/5480-rl-lewis-lane-se-bolivia-nc-28422">
                5480 RL Lewis Ln SE, Bolivia NC
              </Link>,
              "Cottage, 2.88 acres, septic, no HOA. Asking $315,000.",
            ],
            [
              <Link href="https://www.cadencerealty.com/realestate/details/142067802/372-mallard-roost-drive-burgaw-nc-28425">
                372 Mallard Roost Dr, Burgaw NC
              </Link>,
              "New HUD manufactured on 1.18 acres.",
            ],
            [
              <Link href="https://www.homescb.com/homes/63-Joy-Lane/Currie/NC/28435/179155487/">
                63 Joy Ln, Currie NC
              </Link>,
              "Manufactured, 1.01 acres.",
            ],
            [
              <Link href="https://www.homescb.com/homes/1395-George-Ii-Highway-SE/Bolivia/NC/28422/181540427/">
                1395 George II Hwy SE, Bolivia NC
              </Link>,
              "2000 double-wide, 1.22 acres.",
            ],
            [
              <Link href="https://www.coldwellbankerhomes.com/nc/jacksonville/1851-burgaw-hwy/pid_71447612/">
                1851 Burgaw Hwy, Jacksonville NC
              </Link>,
              "Stick ranch, 1.21 acres, septic. Asking $350,000.",
            ],
            [
              <Link href="https://www.capcenter.com/homes/real-estate/717-porters-neck-road-wilmington-nc-28411">
                717 Porters Neck Rd, Wilmington NC
              </Link>,
              "Brick ranch, septic, no HOA. 0.56 acres and $325,000.",
            ],
          ]}
        />
      </Stack>
    </Stack>
  );
}

[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- old_string: - 23 Nov 2026, night ET: Asked for homes with the current locks inside **one hour of Wilmington, NC**. Two Active keeps, both crawl, no modular-on-basement: [143 High Hill Rd, Jacksonville](https://www.homescb.com/homes/143-High-Hill-Road/Jacksonville/NC/28540/183269143/) $256.5k, 1.38 ac, brick ranch, septic, ~50 min; [7711 Hallsboro Rd S, Whiteville](https://global.bhhs.com/homes-for-sale/7711-Hallsboro-Road-S-Whiteville-NC-28472-441597119) $95k foreclosure, 1.27 ac, brick ranch, septic, ~50–55 min. Teachey 3001 S NC 11 sold 4 Nov. Sidbury Pending. Canvas: `canvases/wilmington-one-hour.canvas.tsx`. This hour is a one-off board, not a new nationwide clock.
- new_string: - 29 Nov 2026, night ET: Re-ran the **one hour of Wilmington** house search. [143 High Hill Rd, Jacksonville](https://www.homescb.com/homes/143-High-Hill-Road/Jacksonville/NC/28540/183269143/) still Active $256.5k. [7711 Hallsboro Rd S, Whiteville](https://global.bhhs.com/homes-for-sale/7711-Hallsboro-Road-S-Whiteville-NC-28472-441597119) now **Pending**. New keep: [425 Colonial Landing Rd SE, Bolivia](https://global.bhhs.com/homes-for-sale/425-Colonial-Landing-Road-SE-Bolivia-NC-28422-436737812) Active $220k, 1.06 ac, block, septic, no HOA, ~35 min. No modular-on-basement. Canvas: `canvases/wilmington-one-hour.canvas.tsx`.
- 23 Nov 2026, night ET: Asked for homes with the current locks inside **one hour of Wilmington, NC**. Two Active keeps, both crawl, no modular-on-basement: [143 High Hill Rd, Jacksonville](https://www.homescb.com/homes/143-High-Hill-Road/Jacksonville/NC/28540/183269143/) $256.5k, 1.38 ac, brick ranch, septic, ~50 min; [7711 Hallsboro Rd S, Whiteville](https://global.bhhs.com/homes-for-sale/7711-Hallsboro-Road-S-Whiteville-NC-28472-441597119) $95k foreclosure, 1.27 ac, brick ranch, septic, ~50–55 min. Teachey 3001 S NC 11 sold 4 Nov. Sidbury Pending. Canvas: `canvases/wilmington-one-hour.canvas.tsx`. This hour is a one-off board, not a new nationwide clock.
[tool_request: CallDynamicTool]
- arguments: {"channel_id":"C0CJ447LJG6","message":"*Wilmington 1-hour house pull — 29 Nov 2026*\n\nRe-fetched Hive pages tonight. Same lot locks. Drive times are downtown Wilmington.\n\n*Changed*\n• <https://global.bhhs.com/homes-for-sale/7711-Hallsboro-Road-S-Whiteville-NC-28472-441597119|7711 Hallsboro Rd S, Whiteville> — *Pending* at $95,000. Was a keep.\n\n*Still Active*\n• <https://www.homescb.com/homes/143-High-Hill-Road/Jacksonville/NC/28540/183269143/|143 High Hill Rd, Jacksonville> — $256,500, 1.38 ac, brick ranch, crawl, septic, ~50 min.\n\n*New keep*\n• <https://global.bhhs.com/homes-for-sale/425-Colonial-Landing-Road-SE-Bolivia-NC-28422-436737812|425 Colonial Landing Rd SE, Bolivia> — $220,000, 1.06 ac, block, septic, no HOA, ~35 min. Enclosed ground level is not a basement.\n\nNo modular-on-basement inside this hour."}
- namespace: user-slack
- toolName: slack_send_message
- mcpDetails: {"description":"Post Wilmington 1-hour house refresh to Slack #propertysearch"}

### Turn 82 (Function)
[tool_response]
Wrote contents to C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\wilmington-one-hour.canvas.tsx

Canvas TypeScript check: no errors.

### Turn 83 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md has been updated.

### Turn 84 (Function)
[tool_response]
{"message_link":"https:\/\/saylorfamily-group.slack.com\/archives\/C0CJ447LJG6\/p1796001850511759","message_context":{"message_ts":"1796001850.511759","channel_id":"C0CJ447LJG6"}}

### Turn 85 (Assistant)
Two Active houses still match the locks inside about **one hour of downtown Wilmington**. Hive pages were re-fetched tonight.

**Changed:** [7711 Hallsboro Rd S, Whiteville](https://global.bhhs.com/homes-for-sale/7711-Hallsboro-Road-S-Whiteville-NC-28472-441597119) is **Pending** at $95,000. Off the board.

**Still Active**
- [143 High Hill Rd, Jacksonville](https://www.homescb.com/homes/143-High-Hill-Road/Jacksonville/NC/28540/183269143/) — **$256,500**, 1.38 acres, 1960 brick ranch, crawl, septic, no HOA. About **50 minutes**. Same ask as 23 Nov.

**New keep**
- [425 Colonial Landing Rd SE, Bolivia](https://global.bhhs.com/homes-for-sale/425-Colonial-Landing-Road-SE-Bolivia-NC-28422-436737812) — **$220,000**, 1.06 acres, 2000 block house, 952 sq ft, septic, well, no HOA. About **35 minutes**. Living level is elevated; the enclosed ground floor is storage, not a basement.

Nothing tonight is a state-code modular on a basement. Sidbury is still under contract. Shaw Hwy is still Active but needs a new septic, so it stays a gap.

Posted to `#propertysearch`: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1796001850511759

Open [One hour of Wilmington](C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\wilmington-one-hour.canvas.tsx) beside the chat for the full drop list.

### Turn 86 (Human)
<timestamp>Sunday, Nov 29, 2026, 8:26 PM (UTC-5)</timestamp>
<user_query>
not just wilmington but across the nation
</user_query>

### Turn 87 (Assistant)
I’ll re-run the house hunt nationwide against the current lot locks, re-check every page already on the board, and post new or changed matches.
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\house-on-the-lot-watch.md
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-on-the-lot.canvas.tsx
- limit: 80
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- offset: 108
- limit: 15

### Turn 88 (Function)
[tool_response]
# House already on the lot

Chat: land hunt, this thread. Say **refresh** to re-hit this board only. Do not refresh vacant land or the older house+RV board unless Brooks asks. Re-fetch primary pages the same day before recommending.

Last live check: **23 Nov 2026, evening ET**. Slack `#propertysearch`.

## Locked filters

- **Active or Contingent.** Drop Sold, Pending, Expired, Withdrawn, Under Contract.
    10|- A **house or cabin** is already on the lot. Brooks would live in it. **State-code modular on a basement is in** and **ranks above stick-built and brick**. HUD manufactured, mobile, park model, and shop-only stay out. Treat MLS “modular” as HUD until the page says modular / prefab / not a double-wide. **Low square footage is in.**
- An RV hookup **does not have to exist**. Zoning must allow a hookup to be added for a guest or for Brooks’s RV. Short-term rental is optional.
- **More than 1 acre** (1.00 acre fails).
- **City/utility meter on the lot.** “At the road” or off-grid is a gap.
- Wastewater: **septic tank already in**, or the house **already on city sewer**. A holding tank stays, flagged. Perc-only is a gap.
- Water can wait.
- **No HOA / POA.**
- **Inside 30 minutes of a metro of about 100,000 or more** (locked 17 Nov 2026, 11:06 PM). Past that clock, drop it. Casper, Fort Payne, Harrison, Newport, and Winfield do not qualify on their own. Rank **modular + basement** first, then stick/brick with a basement, then stick/brick with no basement. A stick/brick house with no basement can stay. A modular without a basement does not get this boost and is not a modular-board keep.
- Snow optional. Cash ceiling **~$300k**.
- **Map:** every US state except **Alaska** and **Texas**, equal weight.
    20|- Foreclosure / REO / auction still gets a scan when this board is refreshed. Same lot locks.

## On the board

| Address | MLS | Status this check | Why it stays | Primary URL |
| --- | --- | --- | --- | --- |
| 3901 S 22nd St, St. Joseph MO | Heartland 2652585 | Active **$159,000** | 1935 frame · 962 sq ft · **unfinished basement** (laundry) · 1.25 ac · septic pumped · public water · no HOA. St. Joseph clock. RV zoning not on the page. | https://www.remax-midstates.com/realestate/details/24987130/3901-s-22nd-street-st-joseph-mo-64503 |
| 10801 SW Bluff Rd, St. Joseph MO | Heartland 2643782 | Active **$189,900** · Showcase updated 23 Nov 2026, 7:15 PM | 1912 farmhouse · 817 sq ft · **unfinished basement** · 2.45 ac · septic · heat pump · no HOA. St. Joseph metro ~120,000. RV zoning not on the page. | https://showcase.realestatedigital.com/property-details/10801-sw-bluff-rd-saint-joseph-mo-64504-290000542375?l=439802598 |
| 6501 S 16th St, St. Joseph MO | Heartland 2635599 | Active **$245,000** · Showcase updated 23 Nov 2026, 7:44 PM | 1927 two-story · 2,000 sq ft · **unfinished basement** · 4.85 ac · septic · public water · electric cooling · no HOA · horses OK. St. Joseph clock. RV zoning not on the page. | https://showcase.realestatedigital.com/property-details/6501-s-16th-st-saint-joseph-mo-64504-290000546202?l=437169737 |

    30|## Dropped this pull

First-board houses, now off because the town is not a 100,000-person metro inside 30 minutes:

| Address | Why | Primary URL |
| --- | --- | --- |
| 4420 Co Rd 36, Winfield AL | Partial basement, but Winfield is not a 100,000-person metro. Birmingham is past 30 minutes. | https://www.jasonwill.com/homes/4420-Co-Rd-36/Winfield/AL/35594/171849163/ |
| 519 Carmichael Rd, Valley Head AL | **Sold 20 Nov 2026** $200k. Clock was already out (Fort Payne too small). | https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989 |
| 9441 Hwy 169, Glennville GA | Statesboro is under 100,000. Savannah is past 30 minutes. | https://www.coldwellbankerhomes.com/ga/glennville/9441-hwy-169/pid_72360728/ |
| 438 Country Square Rd, Newport TN | Knoxville is about an hour from Cosby. | https://www.coldwellbanker.com/tn/newport/438-country-square-rd/lid-P00800000HDpmZxCE0yNFBxTkerxlrfnqiDM8E9I |
    40|| 16471 US Hwy 20-26, Casper WY | Casper’s metro is under 100,000. | https://www.coldwellbanker.com/wy/casper/16471-us-hwy-2026-hwy/lid-P00800000HF9BTCsjuqpfRTIYYfKkCqcgzLrnLC7 |
| Cane Branch Rd, Western Grove AR | Harrison is too small. | https://www.chetshometeam.com/realestate/details/45169943/cane-branch-road-western-grove-ar-72685 |
| 79 Blueberry Hill Rd, Campton KY | Winchester and Lexington are past 30 minutes. | https://global.bhhs.com/homes-for-sale/79-Blueberry-Hill-Rd-Road-Campton-KY-41301-439989325 |
| 383 AR 123 Loop, Pelsor AR | No 100,000-person metro inside 30 minutes. | https://trickeycotten.remax-midstates.com/realestate/details/53391364/383-ar-123-loop-pelsor-ar-72856 |
| 660 Barber Rd, Sims AR | Hot Springs is past 30 minutes. | https://www.remaxarkansas.com/realestate/details/133959721/660-barber-road-sims-ar-71969 |

Near-misses that also failed a lock:

| Address | Why | Primary URL |
| --- | --- | --- |
    50|| 772 Goose Creek Rd, Seymour TN | Sold 2 Oct 2026. Would have been a Knoxville-clock basement. | https://www.compass.com/homedetails/772-Goose-Creek-Rd-Seymour-TN-37865/TNY0I_pid/ |
| 390 NE Ledford Rd, Cleveland TN | Under Contract 23 Oct. Crawl space, not a basement. Chattanooga clock is about 30 minutes. | https://www.intero.com/realestate/details/53180112/390-ne-ledford-road-cleveland-tn-37323 |
| 1667 S County Road 150 E, Danville IN | Pending. Indianapolis clock would have passed. | https://www.redfin.com/IN/Danville/1667-S-County-Road-150-E-46122/home/82477798 |
| 189 Whitehall Dr, Clarksville TN | Full basement and city sewer, 0.23 acre. | https://www.apexrealtytn.com/real-estate/189-whitehall-dr-clarksville-tn-37042/3632129/206973552 |
| 2220 Jan Dr, Clarksville TN | 0.46 acre. | https://www.mullinsrealtygroup.com/homes/2220-Jan-Dr/Clarksville/TN/37043/181405691/ |
| 2109 Chochtimar Trail, Fort Wayne IN | Partial basement, 0.32 acre. | https://www.fortwaynerealestate.org/listing/202640144-2109-chochtimar-trail-fort-wayne-in-46808/ |
| 13720 Bass Rd, Fort Wayne IN | Manufactured home. | https://jmrealtyonline.com/listing/irmls/202645830/Fort-Wayne/13720-Bass-Road/ |
| 10849 Jim Cummings Hwy, Bradyville TN | Manufactured. Murfreesboro is close. | https://www.compass.com/homedetails/10849-Jim-Cummings-Hwy-Bradyville-TN-37026/1978337120147432361_lid/ |
| 934 Route 402, Hawley PA | Basement and 2.16 acres. Scranton is past 30 minutes. | https://www.zillow.com/homedetails/934-Route-402-Hawley-PA-18428/89382244_zpid/ |
| 0 Ruby Ridge Dr, Talking Rock GA | Basement. Atlanta is past 30 minutes. | http://www.upchurchrealty.com/for-sale/0-ruby-ridge-drive-talking-rock-ga-30175/id_1348921 |
    60|| 8400 SE King Hill Rd, St. Joseph MO | 1930 bungalow $99.9k, 1.66 ac, unfinished basement, no HOA. St. Joseph clock would pass. Wastewater not on the USDA page (water “verify”). Do not treat as septic-in until the listing confirms tank or city sewer. | https://usdaproperties.com/property/mo/64504/7342428923/ |
| 4719 Pleasant Ave, St. Joseph MO | 4.02 ac ranch, septic. **Active under contract** 14 Nov — out. | https://urbancoolhomes.com/home/4719-pleasant-ave-st-joseph-mo-64503-60fb3ea2 |

## This pass

23 Nov basement-required slice: vacant land off. Three St. Joseph houses still clear acres, septic, power, no HOA, and a basement. Independence Truman Rd is a crawl. Walkertown walkout is 0.65 acre. Kerhonkson Pending. Kenton sold.


### Turn 89 (Function)
[tool_response]
import {
  Callout,
  Divider,
  Grid,
  H1,
  H2,
  Link,
  Stack,
  Stat,
    10|  Table,
  Text,
} from "cursor/canvas";

export default function HouseOnTheLot() {
  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>House inside 30 minutes</H1>
        <Text tone="secondary">
    20|          Live pull 23 Nov 2026, evening ET. A site-built house or
          cabin, including a small one, has to sit inside 30 minutes of a
          metro of about 100,000 people. Past that clock it comes off.
          A basement ranks higher and is not required. More than 1 acre,
          utility power, septic or city sewer, no HOA, under about $300k.
          US except Alaska and Texas.
        </Text>
      </Stack>

      <Grid columns={3} gap={12}>
    30|        <Stat value="1" label="House still on the board" />
        <Stat value="1" label="Of those, with a basement" />
        <Stat value="9" label="First-board houses dropped for the clock" />
      </Grid>

      <Callout tone="warning" title="The acreage rule is what thinned the big-city ring">
        Basement houses that opened inside Clarksville, Fort Wayne, and
        Knoxville were under 1 acre. Seymour’s basement house, which is
        inside the Knoxville clock, sold on 2 October. St. Joseph is the
        page that still has acres, a basement, and septic.
    40|      </Callout>

      <Stack gap={8}>
        <H2>Still on the board</H2>
        <Text>
          St. Joseph’s metro is about 120,000 people. Kansas City is farther
          than 30 minutes, so this house qualifies on St. Joseph, not on
          Kansas City. The listing page was updated tonight.
        </Text>
        <Table
    50|          headers={["Listing", "Price", "Acres", "Basement", "Clock"]}
          columnAlign={["left", "right", "right", "left", "left"]}
          rowTone={["info"]}
          rows={[
            [
              <Link href="https://showcase.realestatedigital.com/property-details/10801-sw-bluff-rd-saint-joseph-mo-64504-290000542375?l=439802598">
                10801 SW Bluff Rd, St. Joseph MO
              </Link>,
              "$189,900",
              "2.45",
    60|              "Unfinished, 1912 farmhouse, 817 sq ft",
              "Active. Just south of St. Joseph on US-59. Septic, heat pump, no HOA. RV zoning is not on the page.",
            ],
          ]}
        />
        <Text tone="tertiary">
          Source: Showcase listing, Heartland MLS 2643782, updated 23 Nov
          2026 at 7:15 PM. Still Active $189,900.
        </Text>
      </Stack>
    70|
      <Divider />

      <Stack gap={8}>
        <H2>First board, now off for the clock</H2>
        <Table
          headers={["Listing", "Price", "Why it is off"]}
          columnAlign={["left", "right", "left"]}
          rows={[
            [
    80|              <Link href="https://www.jasonwill.com/homes/4420-Co-Rd-36/Winfield/AL/35594/171849163/">
... 164 lines not shown ...

### Turn 90 (Function)
[tool_response]
... 107 lines not shown ...
**House option:** cash **~$300k** (raised 10 Nov from ~$250k) if the lot already has a house/cabin **and** city/utility electric on the lot. **RV pedestal is not required.** **No HUD mobile / manufactured homes.** **State-code modular on a basement is in** and **ranks above stick-built and brick** (locked 23 Nov 2026). Stick/brick stays on the board, ranked lower. A modular without a basement is not a modular keep. **Vacant land remains a co-equal option.** Combined board: `canvases/house-rv-250k.canvas.tsx`.

   110|**House already on the lot (locked 17 Nov 2026 night):** run **only** this search until Brooks says otherwise. Do not refresh vacant land or the current house board. Same land locks except the three changes below. Watch: `house-on-the-lot-watch.md`. Canvas: `canvases/house-on-the-lot.canvas.tsx`.

- A house or cabin must already be on the lot. Brooks would **live in the house**. **Modular on a basement ranks above stick/brick.** No HUD manufactured, mobile, or shop-only.
- An RV hookup **need not exist**. Zoning must allow one to be **added** for a guest or for Brooks’s RV. Short-term rental is optional.
- Wastewater: a **septic tank already in the yard**, or the house **already on city sewer**.
- Carry-overs: Active or Contingent; more than 1 acre; city/utility meter on the lot; water can wait; no HOA; snow optional; cash ceiling **~$300k**; Alaska and Texas out; every other state equal weight. A holding tank stays, flagged.
- **17 Nov, 11:06 PM, locked:** A **major city** is a metro of about **100,000 or more**. A standalone city the size of Casper does not count. **More than 30 minutes from that metro drops the listing.** **23 Nov, locked:** Rank **modular + basement** higher than stick-built or brick. Stick/brick with a basement still ranks above stick/brick with no basement. A stick/brick house with no basement can stay. **Low square footage is in.**

First live pull **17 Nov 2026 night**, then re-ranked the same night. The 100,000-person / 30-minute clock dropped Winfield, Valley Head, Glennville, Newport, Casper, Western Grove, Campton, Pelsor, and Sims. One page still fits: **10801 SW Bluff Rd, St. Joseph MO**, Active $189,900, unfinished basement, 2.45 acres, septic. That metro is about 120,000. Seymour TN’s basement house sold 2 Oct. Clarksville and Fort Wayne basement houses that opened were under 1 acre.

   120|This is housing + rental offset, not the $152k business. Do not spend emergency $35k or retirement.

## New-home design (opened 18 Nov 2026)
... 87 lines not shown ...

### Turn 91 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.remax-midstates.com/realestate/details/24987130/3901-s-22nd-street-st-joseph-mo-64503"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://showcase.realestatedigital.com/property-details/10801-sw-bluff-rd-saint-joseph-mo-64504-290000542375?l=439802598"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://showcase.realestatedigital.com/property-details/6501-s-16th-st-saint-joseph-mo-64504-290000546202?l=437169737"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find Active modular homes with basement over 1 acre under $300k nationwide.","search_term":"modular prefab ranch full basement 2 acres septic under $289000 for sale Active 2026 no HOA"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find stick-built acreage basement houses under $300k near 100k metros.","search_term":"ranch unfinished basement 2 acres septic under $250000 Active no HOA near city 2026"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Scan Midwest and South for matching house-on-lot listings.","search_term":"house for sale 1.5 acres basement septic under $275000 Active St Joseph Springfield Fort Wayne Lexington Louisville"}
- namespace: cursor
- toolName: WebSearch

### Turn 92 (Function)
[tool_response]
# Content from https://www.remax-midstates.com/realestate/details/24987130/3901-s-22nd-street-st-joseph-mo-64503

Page image: https://content.mediastg.net/dyna_images/mls/10313/698445.jpeg?h=1000&d=2026-11-21T04:49:50.6070000

3901 S 22nd Street | MLS #2652585 | RE/MAX Kansas-Missouri

Listing provided courtesy of Compass Realty Group Greater Heartland Region MLS as Distributed by MLSGrid MLS# 2652585 Contact Information: 816-225-8553

$159,000

- 2 bd
- 1 ba
- 962 sqft
- 1.25 acres

3901 S 22nd Street St Joseph, MO 64503

Single Family

Active 

Country Living in the City, in 1+ acre lot! This charming home offers the best of both worlds with a spacious acreage setting while remaining conveniently close to schools and interstate access. The home features beautiful natural woodwork and thoughtful updates throughout, including a new HVAC system, fresh interior and exterior paint, new carpet, new driveway, etc. The septic tank has also been recently pumped. The third conforming bedroom does not currently have a closet, so it was used as an office. Outside, enjoy the new stone patio and the green space on the property. Additional 10' x 30' detached building could be converted into a garage or used as a workshop. Don't miss this adorable property with room to spread out and endless possibilities!

- Property Type

Residential
- Lot

1.25 acres

### General

#### Association/HOA

- Association Fee: 0
- Association: No

#### School Information

- School District: St. Joseph
- Elementary School: Hyde
- Middle Or Junior School: Spring Garden
- High School: Benton

#### Building Information

- Year Built: 1935

#### Location/Region

- County Or Parish: Buchanan
- MLS Area Major: 1131 - Buchanan Co SW-N=I-36;S=Co Line;E=I-29;W=M
- Subdivision Name: Other

#### General Information

- Exclusions: see Disclosure.
- Listing Terms: Cash,Conventional,FHA,VA Loan
- Ownership: Private
- Parcel Number: 06-8.0-28-001-000-105.000
- Property Sub Type: Single Family Residence
- Property Type: Residential

### Interior

#### Parking Information

- Garage Spaces: 0
- Garage: No

#### Beds/Baths

- Bathrooms Full: 1
- Bathrooms Half: 0
- Bathrooms Total: 1
- Bedrooms Total: 2

#### Building Interior

- Above Grade Finished Area: 962
- Below Grade Finished Area: 0

#### General Information

- Appliances: Cooktop,Built-In Oven
- Fireplace: No
- Fireplaces Total: 0
- Flooring: Carpet
- Heating: Forced Air,Natural Gas
- Laundry Features: In Basement
- Living Area: 962
- Rooms Total: 8

### Exterior

#### Parking Information

- Parking Features: Off Street

#### Lot Information

- Lot Features: Acreage,Corner Lot
- Lot Size Area: 1.25
- Lot Size Square Feet: 54450
- Lot Size Units: Acres
- Road Responsibility: Public Maintenance
- Road Surface Type: Paved
- Water Source: Public

#### Building Exterior/Construction

- Architectural Style: Traditional
- Construction Materials: Frame
- Patio And Porch Features: Patio,Screened
- Roof: Composition

#### General Information

- Other Structures: Outbuilding
- Sewer: Septic Tank

### Room Information

#### Room: Bedroom 2

- Level: First
- Length: 12
- Width: 12
- Features: All Carpet

#### Room: Bedroom 3

- Level: First
- Length: 12
- Width: 8
- Features: All Carpet

#### Room: Den

- Level: First
- Length: 12
- Width: 8
- Features: All Carpet

#### Room: Dining Room

- Level: First
- Length: 12
- Width: 13
- Features: All Carpet

#### Room: Enclosed Porch

- Level: First
- Length: 26
- Width: 5
- Features: All Carpet

#### Room: Kitchen

- Level: First
- Length: 11
- Width: 13
- Features: Kitchen Island,Pantry

- Level: First
- Length: 12
- Width: 13
- Features: All Carpet

### Schools

Hyde Elementary

- Grades: KG-05
- Public

Spring Garden Middle

- Grades: 06-08
- Public

Benton High

- Grades: 09-12
- Public

School data courtesy of LiveBy, Inc.

Ratings are based on a scale of 1-5, with 5 being the highest rating and 1 being the lowest rating. The schools displayed on this website are for informational purposes only and may not represent a complete or up-to-date list. School assignments are subject to change and should be verified directly with the local school district. Please contact the appropriate school district to confirm school zoning and enrollment eligibility for this property.

## History

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 11/21/2026 Source: Greater Heartland Region MLS | Added to Database | November 21, 2026 | |

### Turn 93 (Function)
[tool_response]
# Content from https://showcase.realestatedigital.com/property-details/10801-sw-bluff-rd-saint-joseph-mo-64504-290000542375?l=439802598

Page image: https://photos.prod.cirrussystem.net/993/53fc725123ad4341cd4c10658f1f277a/609331787.jpeg

10801 SW Bluff Road, St Joseph, MO 64504 | MLS 2643782 | Listing Information | Showcase 

 30 Photos

For Sale

 $189,900 

2 Beds

1 Baths

817 Sq. Ft. 

2.45 Acre Lot

# 10801 SW Bluff Road, St Joseph, MO 64504 

## About this property

Motivated Seller!! Perfect starter farmhouse or downgrade with country space! Come see this charming farm home sitting on over 2 acres just outside of St. Joseph. This 2 bed, 1 bath home has been renovated inside and out. Bonus finished attic space, storage room in basement, and appliances stay, making this move in ready! Windows, doors, flooring, cabinets, roof, insulation, and siding all 10 years old or less!! Plenty of space outdoors to entertain, garden, or simply relax. The barn/shed provide areas for animals if you're interested in having your very own farm, can be used as ample storage space or project areas! Don't miss this opportunity to create your own oasis!! Schedule a showing today!

Single Family Residential 

1912 Year Built 

Listing updated: 11/29/2026 7:13 PM Listed by: The Rare Group, BHG Kansas City Homes MLS#: 2643782

## Property details

### Detailed property information

#### Property & Location

##### Type & Built

- Property Type: Residential - Single Family 
- Year Built: 1912 
- Total Rooms: 2 
- Stories: 1.0 
- Construction: Frame 

##### Size

- Lot Size: 2.45 acres 
- Interior Size: 817 sqft 
- Above Ground: 817 sqft 
- Finished Area: 817 Sq. Ft. (approx) 

##### Location

- City: St Joseph 
- County: Buchanan 
- School District: Dekalb-Rushville 
- Subdivision: None 

##### Parking

- Description: Other 

##### Exterior Descriptions

- Exterior Type: Frame 
- Roof: Metal 

#### Interior

##### Beds & Baths

- Total Rooms: 2 
- Bedrooms: 2 
- Full Bathrooms: 1 
- Total Bathrooms: 1 

##### Appliances

- Included: Dishwasher, Dryer, Freezer, Microwave, Refrigerator, Gas Range, Washer 

##### Features

- Flooring: Laminate 
- Cooling: Electric 
- Heating: Heat Pump
- Basement: Yes

#### Room Information

##### Descriptions

- Kitchen: Refrigerator, Dishwasher, Gas Range, Microwave, Freezer 
- Basement: Unfinished 

#### Utilities

- Sewer: Septic Tank 

#### Schools

- District: Dekalb-Rushville 
- Elementary: Rushville 
- High: Dekalb-Rushville 

#### Financial Considerations

##### Terms & Conditions

- Ownership Type: Private 
- Terms: Cash, Conventional 

##### Tax Information

- Tax/Property ID: 12-5.0-22-000-000-020.000 
- Tax Amount:$629

 Median List Price Days On Market Properties For Sale 

### Sold Market Trends

 Median Sold Price Sales List Price Properties Sold Median Sq. Ft. Price 

 Arrows indicate 90 day trend | Source: Heartland MLS KS. Data calculation by Constellation1. 

## Area Information

## Nearby Schools

| Public Schools | Grades | Distance |
| --- | --- | --- |

| Private Schools | Grades | Distance |
| --- | --- | --- |

27081 Aliso Creek Rd, Aliso Viejo, CA 92656 Phone: (510) 250-5555 Privacy Policy | Terms

### Turn 94 (Function)
[tool_response]
# Content from https://showcase.realestatedigital.com/property-details/6501-s-16th-st-saint-joseph-mo-64504-290000546202?l=437169737

Page image: https://photos.prod.cirrussystem.net/993/f4147596b64c6c6b59664c56ef628ce7/48382200.jpeg

6501 S 16th Street, St Joseph, MO 64504 | MLS 2635599 | Listing Information | Showcase 

 17 Photos

For Sale

 $245,000 

2 Beds

1 Baths

2,000 Sq. Ft. 

4.85 Acre Lot

# 6501 S 16th Street, St Joseph, MO 64504 

## About this property

The property sits atop a picturesque, wooded hill, this exceptional 4.85 acre property offers the perfect balance of privacy, natural beauty and country living. The property has many mature trees and scenic views, you will enjoy the tranquility of a secluded setting with usable land for recreation, horses or future improvements. The charming two-bedroom home is thoughtfully positioned to capture surrounding beauty and offers excellent potential for expansion including the opportunity to add additional rooms or customize the layout to fit your lifestyle. The large barn is established with equestrian amenities and room to grow. An added bonus is the amount of wildlife that will come right up to your door for visits!

Single Family Residential 

1927 Year Built 

2 car garage Parking 

Listing updated: 11/29/2026 7:13 PM

 Listed by: Anne Roseberry, RE/MAX PROFESSIONALS Agent License: 2024047320 

116 days on website 26 views 

## Property details

### Detailed property information

#### Property & Location

##### Type & Built

- Property Type: Residential - Single Family 
- Year Built: 1927 
- Total Rooms: 5 
- Stories: 2.0 
- Construction: Frame 

##### Size

- Lot Size: 4.85 acres 
- Interior Size: 2,000 sqft 
- Above Ground: 2,000 sqft 
- Finished Area: 2,000 Sq. Ft. (approx) 

##### Location

- City: St Joseph 
- County: Buchanan 
- School District: St. Joseph 
- Subdivision: Other 
- Development: Other 

##### Parking

- Garage Spaces: 2 
- Description: Converted Garage, Covered, Detached Garage, Garage Faces Side, Off Street 

##### Exterior Descriptions

- Exterior Type: Frame 
- Roof: Composition 
- Fence: Privacy 

##### Features

- Horses Allowed
- Fenced Yard
- Additional: Horses OK 

#### Interior

##### Beds & Baths

- Total Rooms: 5 
- Bedrooms: 2 
- Full Bathrooms: 1 
- Total Bathrooms: 1 

##### Features

- Cooling: Electric 
- Heating: Gas Heat 
- Fireplaces: 1 
- Basement: Yes

#### Room Information

##### Descriptions

- Basement: Unfinished 

#### Utilities

- Water: Public Water 
- Sewer: Septic Tank 

#### Schools

- District: St. Joseph 
- High: Benton 

#### Financial Considerations

##### Terms & Conditions

- Ownership Type: Private 
- Terms: Cash, Conventional 

##### Tax Information

- Tax/Property ID: 06-8.0-33-003-000-041.000 
- Tax Amount:$794

### Active Market Trends

 Median List Price Days On Market Properties For Sale 

### Sold Market Trends

 Median Sold Price Sales List Price Properties Sold Median Sq. Ft. Price 

 Arrows indicate 90 day trend | Source: Heartland MLS KS. Data calculation by Constellation1. 

## Area Information

## Nearby Schools

| Public Schools | Grades | Distance |
| --- | --- | --- |

| Private Schools | Grades | Distance |
| --- | --- | --- |

Arcadia Homes for Sale Bel Air Homes for Sale Beverly Hills Homes for Sale Los Angeles Homes for Sale Malibu Homes for Sale Santa Monica Homes for Sale 

27081 Aliso Creek Rd, Aliso Viejo, CA 92656 Phone: (510) 250-5555 Privacy Policy | Terms

### Turn 95 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [128 W Nance Springs Rd, Resaca, GA 30735 — USDA Eligible](https://usdaproperties.com/property/ga/30735/5425163596/)
2. [11146 Schmidt Rd, Waller, TX 77484 - MLS 55837472 - Coldwell Banker](https://www.coldwellbankerhomes.com/tx/waller/11146-schmidt-rd/pid_72754271/)
3. [1004 Mustang Crossing Dr, Waller, TX 77484 - MLS 69088682 - Coldwell Banker](https://www.coldwellbankerhomes.com/tx/waller/1004-mustang-crossing-dr/pid_72755446/)
4. [16751 San Juan Lane Saguache, CO 81149](https://ncreteam.com/listings/16751-san-juan-lane-saguache-co-81149-2)
5. [1437 Sandy Cross Road, Burlington, NC 27217 | MLS #10200547 | Long & Foster Real Estate](https://www.longandfoster.com/realestate/details/66765932/1437-sandy-cross-road-burlington-nc-27217)

Synthesis:
Best match: 128 W Nance Springs Rd, Resaca, GA—active, $194,900, 2 acres, septic, no HOA, and listed as modular; however it has a crawl space, not a full basement [1]. The Texas options meet price, acreage, septic, and no-HOA criteria but are mobile homes without basements [2][3]. No result matches all requested features: modular, ranch, full basement, 2 acres, septic, no HOA, active, and under $289,000.

Highlights:
<result id="1">
<title>128 W Nance Springs Rd, Resaca, GA 30735 — USDA Eligible</title>
<url>https://usdaproperties.com/property/ga/30735/5425163596/</url>
<content># 128 W Nance Springs Rd

Resaca, GA 30735

 

$194,900

128 W Nance Springs Rd, Resaca, GA

✓ USDA Eligible$0 down payment may be available

Price reduced

📅 Listed 2026-09-21

## Why USDA?

- $0 down payment
- Competitive interest rates
- Low & no-PMI programs
- Flexible credit options

3 Bedrooms 2 Bathrooms 1,680 Sq Ft

## About This Property

MOTIVATED SELLER Enjoy the peace and space of country living on 2 acres in Resaca, GA. This 3-bedroom, 2-bathroom manufactured home offers a comfortable layout with an extra den space that can be used as a second living area, office, or flex space. The property also includes two outbuildings, providing plenty of room for storage, hobbies, or a workshop. Located in a quiet rural setting, you'll have the privacy of the country while still being conveniently located near the interstate for an easy commute. If you're looking for a home with land, space, and a peaceful setting, this one is worth a look! Buyers are responsible to verify all things deemed important including but not limited too school zones, square footage etc.

...

## Property Details

Type
: Single Family
Lot size
: 2.00 acre lot
Price / sq ft
: $116
Stories
: 1
Annual tax
: $325
ZIP code
: 30735

Features

### Bedrooms

- Bedrooms: 3
- Primary Bedroom Level: First

### Other Rooms

- Total Rooms: 8
- Basement Features: Crawl Space

### Bathrooms

- Total Bathrooms: 2
- Full Bathrooms: 2

### Heating and Cooling

- Cooling Features: Ceiling Fan(s)
- Number of Fireplaces: 1
- Ceiling Fans: Yes

### Exterior and Lot Features

- Storage
- Patio And Porch Features: Porch - Covered
- Porch: Yes

### Land Info

- Lot Size Acres: 2.0
- Lot Size Dimensions: 137x679
- Lot Size Square Feet: 87120

### Garage and Parking

- Parking Features: Gravel

### Homeowners Association

- Association: No
- Calculated Total Monthly Association Fees: 0

### Other Property Info

- Annual Tax Amount: 326
- Source Listing Status: Active
- County: Whitfield
- Directions: Take exit 326 toward Carbondale rd, Continue to Carbondale rd, then follow US-41 S, turn left onto W Nance Springs rd, Home will be on the left a couple miles down w nance springs rd.
- Source Property Type: Residential
- Source Neighborhood: Briar Point
- Parcel Number: 13-227-23-010
- Subdivision: Briar Point
- Property Subtype: Single Family Residence

### Building and Construction

- Total Square Feet Living: 1680
- Year Built: 1986
- Above Grade Finished Area: 1680
- Building Area Total: 1680
- Construction Materials: Vinyl Siding
- Foundation Details: Permanent
- Living Area Source: Tax Records
- Property Age: 40
- Property Condition: Fixer
- Levels or Stories: 1
- Total Above Grade Sqft Area: 1680
- Total Area Sqft: 1680
- Architectural Style: Modular

...

### Utilities

- Sewer: Septic Tank
- Cable Available
- Electricity Available
- Phone Available
- Water Available
- Water Source: Public

...

| Date | Event | Price |
| --- | --- | --- |
| 2026-10-05 | Price Changed | $194,900 |
| 2026-10-05 | Price Changed | $194,900 |
| 2026-09-21 | Listed | $200,000 |</content>
</result>

<result id="2">
<title>11146 Schmidt Rd, Waller, TX 77484 - MLS 55837472 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/tx/waller/11146-schmidt-rd/pid_72754271/</url>
<content># 11146 Schmidt Rd Waller, TX 77484

 $269,900 

- For Sale
- Active
- Mobile Home
- 3 Beds
- 2 Full Baths
- 1,264 Sq. Ft.
- 2.145 Acres

FHA Eligible Brand new 3 bed / 2 bath home on 2+ private acres in the fastest-growing county in Texas - move-in ready today. This 1,264 sq ft home sits on a permanent FHA-certified foundation with a new private well, aerobic septic, and driveway already installed. No HOA. No MUD tax. No construction delays - just keys at closing. Less than 20 minutes to Katy, 45 minutes to Houston. Waller County is adding residents faster than anywhere else in the state - this is your chance to own before prices climb further. Additional home and land packages available on adjacent lots. Call today to schedule a showing.

## Full Property Details for 11146 Schmidt Rd

### General

- Price: $269,900
- Status: Active
- Type: Mobile Home
- Source: Houston
- MLS ID: 55837472
- Updated: 10/22/2026
- Added to Site: 124 day(s) ago

...

### Utilities

- Sewer: Aerobic Septic
- Water: Private, Well
- Well: Yes

### Structural Information

- Architectural Style: Ranch, Manufactured Home
- Builder: Tru Homes
- Construction: Vinyl Siding
- Roof: Composition
- Stories/Levels: 1
- Square Feet: 1,264
- Sq. Ft. Source: Builder
- Living Area: 1,264 Sq. Ft.
- Year Built: 2026
- Year Built Source: Builder
- Property Condition: Under Construction

### Lot Features

- Lot Size (Acres): 2.145
- Lot Size Source: Survey
- Lot Features: Cleared

...

## Price & Sales

...

Date Details Price Change Source

10/28/2026 Price Reduced $254,900 -5.56% MLS

9/23/2026 Price Reduced $269,900 -1.82% MLS

7/28/2026 Listed $274,900 — MLS</content>
</result>

<result id="3">
<title>1004 Mustang Crossing Dr, Waller, TX 77484 - MLS 69088682 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/tx/waller/1004-mustang-crossing-dr/pid_72755446/</url>
<content># 1004 Mustang Crossing Dr Waller, TX 77484

View All Photos

 $259,000 

- For Sale
- Active
- Mobile Home
- 2 Beds
- 2 Full Baths
- 910 Sq. Ft.
- 2 Acres

FHA Eligible Brand new 2 bed / 2 bath home on 2+ private acres in the fastest-growing county in Texas - move-in ready today. This 910 sq ft home sits on a permanent FHA-certified foundation with a new private well, aerobic septic, and driveway already installed. No HOA. No MUD tax. No construction delays - just keys at closing. Less than 20 minutes to Katy, 45 minutes to Houston. Waller County is adding residents faster than anywhere else in the state - this is your chance to own before prices climb further. Additional home and land packages available on adjacent lots. Call today to schedule a showing.

## Full Property Details for 1004 Mustang Crossing Dr

### General

- Price: $259,000
- Status: Active
- Type: Mobile Home
- Source: Houston
- MLS ID: 69088682
- Updated: 11/6/2026
- Added to Site: 122 day(s) ago

...

### Utilities

- Sewer: Aerobic Septic
- Water: Private, Well
- Well: Yes

### Structural Information

- Architectural Style: Ranch, Manufactured Home
- Builder: Champion Homes
- Construction: Vinyl Siding
- Roof: Composition
- Stories/Levels: 1
- Square Feet: 910
- Sq. Ft. Source: Builder
- Living Area: 910 Sq. Ft.
- Year Built: 2026
- Year Built Source: Builder
- Property Condition: Under Construction

### Lot Features

- Lot Size (Acres): 2
- Lot Size Source: Survey
- Lot Features: Cleared</content>
</result>

<result id="4">
<title>16751 San Juan Lane Saguache, CO 81149</title>
<url>https://ncreteam.com/listings/16751-san-juan-lane-saguache-co-81149-2</url>
<content>## $239,000

| Active

# 16751 San Juan Lane

## Saguache, CO 81149

 1,728 

Square Feet

 4 

Beds

 2 

Baths

 5.00 

Acres

 2 

Days on Market

 7160060 

MLS#

 House 

Structure

 Residential 

Zone

Listing Office Colorado Mountain Realty

Mountain views, solitude with no HOA! This 2000 modular on 5 acres has 4 bedrooms, 2 bathrooms and comes with a large shipping container. Owner has done some improvements including: removing popcorn ceiling in living room, kitchen, two bedrooms, and both bathrooms; installing new carpet in one bedroom; improving closets with flooring, shelving and/or sliding barn doors; installing a pellet stove; installing a new furnace in 2025 and a new on demand hot water heater. Propery offers over 1,700 square feet of living space with an open eat-in kitchen, living room and a nook for a home office or gym. There is newer laminate flooring in the living space, carpet in bedrooms and linoleum in the kitchen. Kitchen provides a gas range/stove with hood, microwave, fridge, pantry and plenty of cupboards. Primary bedroom has walk-in closet and five piece bathroom. Owner has added a window in the primary bath, new faucets in the sink and garden tub. The 2nd full bathroom has been completely renovated with new vanity, pluming, tub/shower and lighting. Owner has also insulated the septic system to prevent freezing in cold temps and had the duct work cleaned in 2023. Enjoy having your own in-house well water with water softener. Propane tank is leased. Most bedrooms and living room have new ceiling fans. Don't miss the back deck with new storm door and dog door. There is a fenced in back yard, great for your pet, that measures 70'x70'x70. This property is roughly one hour from the cities of Salida and Alamosa. Only 25 minutes to Joyful Journey Hot Springs.

...

- Walk-In Closet(s)
- Skylights
- Basement

...

##### Property

Stories

1

Exterior Materials

Frame

Acres

5

Living Area

1,728 sqft

Lot Size

217,800 sqft

Parking Features

Off Street

Parking Spaces

4

Parking Type

Garage

Parking Garage Spaces

4

Lot Features

- Level
- Outbuildings

##### Construction & Utilities

Property Type

Purchase

Property Subtype

Manufactured On Land

Style

Modular Home

Structure Type

Manufactured House

Basement Description

Crawl Space

Year Built

2000

Roof

Metal

Sewer

Septic Tank

Utility Source

Well

...

Bedrooms

4

Bathrooms

2

...

2

Heating

...

Original List Price

$239,000

Listed

Oct 26, 2026

Annual Taxes

$1,018

MLS #

7160060

...

HOA dues--

Monthly association dues, taken from the listing when the home has them.</content>
</result>

<result id="5">
<title>1437 Sandy Cross Road, Burlington, NC 27217 | MLS #10200547 | Long & Foster Real Estate</title>
<url>https://www.longandfoster.com/realestate/details/66765932/1437-sandy-cross-road-burlington-nc-27217</url>
<content># 1437 Sandy Cross Road Burlington, NC 27217

Single Family · 2 Beds · 2 Full Baths · 2,274 Sq. ft. | 3.93 Acres

$234,900 Pending 

## 1437 Sandy Cross Road Overview

Visits:
: 108

Nearly 4 acres in eastern Alamance County with room to make it your own! This 1957 brick ranch sits on two parcels totaling approximately 3.93 acres with a pond, a barn/storage building, a detached garage with separate storage, and a children's play structure. The main level offers 2 bedrooms and a full bath. The partially finished walkout basement adds a second full bath, laundry and flexible bonus space for an office or playroom, plus an enclosed sunroom. Private well and septic, no HOA, outside city limits. Sold as-is. Bring your vision!

## 1437 Sandy Cross Road Facts & Features

- Type Single Family
- Sq. ft. 2,274
- Price/Sq.ft.$103
- Lot 3.93 Acres

...

#### Association/HOA

- Association: No

...

## 1437 Sandy Cross Road History

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 11/5/2026 Source: Triad MLS | Status Change | Pending AB | |
| 11/5/2026 Source: Triad MLS | Status Change | Pending | |
| 10/28/2026 Source: Triad MLS | Added to Database | October 28, 2026 | |</content>
</result>
---


### Turn 96 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [316 Greenbank Rd, Fredericksburg, VA 22406 | MLS# VAST2053474 | Tesoro Team](https://tesoroteamhomes.com/home/316-greenbank-rd-fredericksburg-va-22406-1813d004)
2. [3827 NC Highway 772, Walnut Cove — $260,000 · Carolina Expansion Partners](https://carolinaexpansionpartners.com/listing/f1aae420e07cdc2b3922b61221b4b2ca)
3. [3405 Forest Road, Raleigh, NC 27604, Listing ID 10176181 - Howard Hanna](https://www.howardhanna.com/property/3405-forest-road-raleigh-nc-27604-370005315234)
4. [5 W 10th Street Cortez, CO 81321 | MLS 833475](https://www.durangohomesforsale.com/property/5-w-10th-street-cortez-co-81321/pid-326616168/)
5. [108 SW 20th Ter, Oak Grove, MO 64075 | MLS# 2629533 | 29 Photos  - Movoto](https://www.movoto.com/oak-grove-mo/108-sw-20th-ter-oak-grove-mo-64075/pid_f30mej49gh/)

Synthesis:
No exact match appears in these results. The closest active option is 316 Greenbank Rd, Fredericksburg, VA: $235,000, unfinished basement, septic, no HOA, but only 1.02 acres [1]. 3827 NC Highway 772, Walnut Cove, NC has the ranch, unfinished basement, septic, and no HOA, but is $260,000 and 1.39 acres [2].

Highlights:
<result id="1">
<title>316 Greenbank Rd, Fredericksburg, VA 22406 | MLS# VAST2053474 | Tesoro Team</title>
<url>https://tesoroteamhomes.com/home/316-greenbank-rd-fredericksburg-va-22406-1813d004</url>
<content># 316 Greenbank Rd Fredericksburg, VA 22406 

 $235,000 

 ACTIVE 

Beds

2

Baths

1

Sqft

1,404

Acres 1.02 

Year 1967 

Days on Site 82 Days 

Property Type Residential 

Sub Type

Per Square Foot $167 

Date Listed Aug 29, 2026 

## Description of 316 Greenbank Rd, Fredericksburg, VA 22406

 Listing details for 316 Greenbank Rd, Fredericksburg, VA 22406 : Back on the market great investment opportunity with this 3-bedroom, 1-bathroom detached home on 1.02-acre lot, this property offers ample space for expansion or development. Septic tank plans available. The unfinished basement provides additional potential for creating extra living space or rental units, enhancing cash flow possibilities. Great location close to lake Mooney. Don't miss out on this opportunity to capitalize on a property with great potential! Owner is eager to sell. Bring your best offer. 

Listing Updated : 10-12-2026 at 3:01 PM EDT 

## Property Details

Property Overview

Listing Price $235,000

Price $235,000 

Bedrooms 2

Bathrooms 1

Square Footage 1,404

Acres 1.02

Year 1967

Days on Site 82 Days

Property Type Residential

Property Sub Type

Price per Sq Ft $167 

Date Listed Aug 29, 2026

Location

Street Address 316 Greenbank Rd

City Fredericksburg

State Virginia

ZIP Code 22406

County STAFFORD

Neighborhood / Subdivision None Available

Driving Directions GPS

Home Specification

Bedrooms 2

Bathrooms 1 Full

Total Square Feet 1,404

Above Grade Square Feet 702

Construction / Architecture

Year Built 1967

Style Other

Construction Materials Aluminum Siding

Foundation Concrete Perimeter and Permanent

New Construction No

Price per Sq Ft $167 

Lot Size (Sq Ft) 44,431

Lot Size (Acres) 1.02

Zoning A2

Interior Details

Fireplace No

Heating None

Cooling None

Exterior Details

Garage No

Parking Features Dirt Driveway

Other Structures Above Grade and Below Grade

Fencing None

Waterfront No

Water Source Public

Sewer Septic Exists

Additional Features

Accessibility Features None

Taxes, HOA & Financing

Annual Property Tax $2,244.00

HOA Fee Includes None

...

Date Event Price

 10/12/2026 

Price Change

 $235,000 -4.1% $167/sqft 

 9/13/2026 

 $245,000 -2% $175/sqft 

 9/4/2026 

 $250,000 0% $178/sqft

...

Status change

...

6/29/2026 

Listing removed

...

5/26/2026 

Pending sale

 $250,000 0% $178/sqft</content>
</result>

<result id="2">
<title>3827 NC Highway 772, Walnut Cove — $260,000 · Carolina Expansion Partners</title>
<url>https://carolinaexpansionpartners.com/listing/f1aae420e07cdc2b3922b61221b4b2ca</url>
<content>For sale · 64 days on market

# $260,000

3827 NC Highway 772, Walnut Cove, NC 27052

2 beds · 2 baths · 1,660 sq ft · 1.39 acre lot · built 1960

## Price history

1. Reduced from $267,500 to $260,000 · Oct 18
2. Reduced to $267,500 · Sep 30

...

Welcome to this well-maintained brick ranch situated on 1.39 acres in Walnut Cove featuring 2 bedrooms, 2 full bathrooms, two-car garage, and a spacious unfinished basement. The primary bathroom has been recently renovated, while the remainder of the home provides an excellent opportunity for buyers to add their own personal touches and updates. Septic permit is for 2 bedrooms but the office and/or dining room could be used as sleeping areas as well. The shed in the back yard offers extra storage. Beyond the property, enjoy easy access to some of Stokes County’s best outdoor recreation. Spend the day hiking to waterfalls and scenic overlooks at Hanging Rock State Park, kayaking or fishing along the Dan River, or exploring nearby Danbury and Walnut Cove. With 1.39 acres, a spacious brick home, a two-car oversized garage, an unfinished basement, and a location convenient to both everyday necessities and outdoor adventures, you need to check this one out!

## Facts

Type

Stick/Site Built

Year built

1960

Living area

1,660 sq ft

Lot

1.39 acres

Style

Ranch

Levels

One

Heating

Heat Pump, Electric, Propane

Cooling

Central Air

Parking

Garage, Paved, Driveway, Attached, Garage Faces Side · 2-car garage

Basement

Unfinished, Basement, Crawl Space

Appliances

Oven, Built-In Range, Electric Water Heater

Interior

Ceiling Fan(s)

Water

Shared Well

Sewer

Private Sewer, Septic Tank

HOA

None

Taxes (annual)

$1,325

County

Stokes

MLS #

1235350

Listing courtesy of Coldwell Banker Advantage

...

Each listing is courtesy of the listing office named on it. Listing data last updated Nov 17, 2026, 10:15 PM ET.</content>
</result>

<result id="3">
<title>3405 Forest Road, Raleigh, NC 27604, Listing ID 10176181 - Howard Hanna</title>
<url>https://www.howardhanna.com/property/3405-forest-road-raleigh-nc-27604-370005315234</url>
<content># 3405 Forest Road Raleigh, NC 27604 

 New Listing

 $350,000 Est. Mortgage: $2,214/mo Get Pre-Qualified 

 New Listing 

 

beds

3

 baths

2

type

Single Family Home

sq.ft.

1,715

Listing ID

 Single Family Home 

Nestled on nearly half an acre with no HOA, this brick ranch offers space, character, and endless potential. A double carport provides convenient covered parking, while inside, a small foyer welcomes you into the spacious living room featuring a cozy fireplace and plenty of room to gather with family and friends. ... The home features three spacious bedrooms and comfortable living spaces throughout. One of the home's standout features is the unfinished basement, offering incredible flexibility for future expansion, storage, hobbies, or workshop space. Complete with a second fireplace, built-in bar area, and laundry space with washer and dryer, this lower level is full of possibilities for creating additional living and entertaining areas. With a large lot, no HOA restrictions, a brand new septic system, and room to make it your own, this home is a wonderful opportunity to enjoy single-level living today while building equity for tomorrow.

...

- Lot acreage is: 0.47
- Lot sqft: 20473
- Subdivision: Sumerset Acres</content>
</result>

<result id="4">
<title>5 W 10th Street Cortez, CO 81321 | MLS 833475</title>
<url>https://www.durangohomesforsale.com/property/5-w-10th-street-cortez-co-81321/pid-326616168/</url>
<content>Active 

 $238,000 -4.8% 

# 5 W 10th Street Cortez, CO 81321 

 Single Family Residential Property Type 

 3 Beds 

 1 Full 1 Three-Quarter Baths 

 1,192 Sq. Ft. 

 1978 Year Built 

 Montezuma County 

 NICE HOME IN CORTEZ ON A BIG CORNER LOT has no HOA or Covenants. Sellers are motivated! The main level has a nice floor plan with new windows and paint. Entrance goes into the nice size living room and to the left in the back is the kitchen with nice wood cabinets. The three bedrooms are to the right of the living room, main bedroom has a nice private half bath and big closet. The unfinished basement is huge and has the same square footage as the main level (lots of potential.) The basement has a large separate room with a toilet. The fenced backyard has a lot of room and privacy including a shed. Home is short stroll distance from shopping and eating on Main Street. It is only 1.1 miles from well know hiking trail Hawkins Preserve, 12 miles from Dolores, 46 miles from Durango, 76 miles from Telluride and 115 miles from Moab Utah. Lots of great places that are close. 

## ABOUT 5 W 10th Street, Cortez, CO 81321 - MLS 833475

Located at 5 W 10th Street in the Kuenzler neighborhood of Cortez in Montezuma County, this property has a current listing price of $238,000. With 3 bedrooms and 2 baths, this 1192 square foot single family residential for sale is situated on 0.2 acres of land.

...

Year

...

Stories Other 

 Style Ranch Basement 

 Construction Type Wood 

 Roof Architectural Shingles 

 Foundation/Basement Basement-unfinished

...

### Property Features 

 Lot Size 0.2 Acres 

 FIPS Code 08083

...

## Price Change History

| Date | Old Price | New Price | Percent Change |
| --- | --- | --- | --- |
| 4/27/2026 | $250,000 | $245,000 | -2% |
| 7/9/2026 | $245,000 | $238,000 | -2.9% |</content>
</result>

<result id="5">
<title>108 SW 20th Ter, Oak Grove, MO 64075 | MLS# 2629533 | 29 Photos  - Movoto</title>
<url>https://www.movoto.com/oak-grove-mo/108-sw-20th-ter-oak-grove-mo-64075/pid_f30mej49gh/</url>
<content># 108 SW 20th Ter, Oak Grove, MO 64075

- $235,000

 Est: $228K-$249K • Mtg: $1,127/mo Get pre-approved
- 3

bed
- 1.5

bath
- 1,344

Sqft ($175/Sqft)

 House for sale 6 days 

## About 108 SW 20th Ter

| Property type House | Neighborhood 207 - Blue Springs, Buckner, Oak Grove, Grain Val | Year built 1966 | HOA fee $0/month | Lot size 0.28 Acre | Learn about the Movoto estimate Movoto estimate $228K-$249K | Parking 2 garage spaces |
| --- | --- | --- | --- | --- | --- | --- |

Property description

Welcome home to this charming ranch offering comfortable main-level living with 3 bedrooms and 1.5 bathrooms. Filled with natural light, this home features a spacious formal dining area that's perfect for everyday living or entertaining. The full unfinished basement provides endless possibilities for additional living space, a workshop, home gym, or extra storage. Step outside to enjoy the large, fenced backyard with mature trees, providing plenty of space for pets, play, gardening, or relaxing outdoors. The attached two-car garage adds convenience and additional storage. Whether you're a first-time homebuyer, looking to downsize, or searching for a home you can personalize over time, this property offers a fantastic opportunity in an established neighborhood. Don't miss your chance to make it yours!

Listed by Listing Agent - Nickey Taylor Listing Office - Real Broker, LLC

MLS#2629533 • last updated 5 days ago

Movoto checked Heartland MLS for data 21 minutes ago

| Overview | |
| --- | --- |
| Cooling/AC | Electric |
| Heating | Heat Pump |
| MLS # | 2629533 |
| Type | Residential |
| SubType | Single Family Residence |
| Status | Active |
| Living Area | 1344 |
| Lot Size (SqFt) | 12038 |
| Total Tax $ Amount | 2504 |
| Year Built | 1966 |

| Interior | |
| --- | --- |
| # Full Baths | 1 |
| # Half Baths | 1 |
| # Bedrooms | 3 |
| Basement | Full, Unfinished, Sump Pump |
| Dining Room | Formal |
| Laundry | Main Level |
| Flooring | Luxury Vinyl, Wood |

| Exterior | |
| --- | --- |
| Construction | Brick/Mortar, Brick Veneer, Wood Siding |
| # Garage Spaces | 2 |
| Parking Desc | Attached, Garage Faces Front |
| Roof | Composition |
| Fencing | Metal |
| Lot Desc | Wooded |

| Amenities / Utilities | |
| --- | --- |
| Sewer/ Septic | Public Sewer |
| Water Source | Public |

| Location | |
| --- | --- |
| Area | 207 - Blue Springs, Buckner, Oak Grove, Grain Val |
| County | Jackson |
| Subdivision | Rosedale Estates |
| High School District | Oak Grove |
| Directions | From I-70, Take Exit 28 And Head South On Broadway. Turn Right Onto SW 20th Street, Then Left Onto SW 20th Terrace. Home Is On The Left. |
| Apn | 39-200-54-11-00-0-00-000 |</content>
</result>
---


### Turn 97 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [2920 Pear St, Saint Joseph, MO 64503 | MLS# 2643222 | Redfin](https://www.redfin.com/MO/Saint-Joseph/2920-Pear-St-64503/home/77769137)
2. [3901 S 22nd St St Joseph, MO 64503 | MLS 2652585](https://www.stjregroup.com/property-search/detail/109/2652585/3901-s-22nd-st-st-joseph-mo-64503/)
3. [My Company's Active Listings - Page 4 - Coldwell Banker General Properties](https://generalproperties.sites.cbmoxi.com/listings/my-company-s-active-listings?page=4)
4. [Country Homes Under $250K](https://search.ruralkc.com/i/country-homes-under-250k)
5. [1569 Springfield Drive, Lexington, KY 40515 | Joyful Living by BHGRE](https://www.bhgre.com/home/detail/ky/lexington/1569-springfield-dr/lid-P00800000HGJ2qwyw02Xkxt2uhKz3H03Xwqt6x6D)

Synthesis:
Best matches in St. Joseph, MO: 2920 Pear St—2 acres, full basement, septic, $249,990, active [1]. 3901 S 22nd St—1.25 acres, full walk-out basement, septic, $159,000, active [2]. The 2.45-acre all-brick ranch outside St. Joseph also has a large basement, but its price is not shown [3]. No qualifying active listings are shown for Springfield, Fort Wayne, Lexington, or Louisville.

Highlights:
<result id="1">
<title>2920 Pear St, Saint Joseph, MO 64503 | MLS# 2643222 | Redfin</title>
<url>https://www.redfin.com/MO/Saint-Joseph/2920-Pear-St-64503/home/77769137</url>
<content>2920 Pear St, Saint Joseph, MO 64503 | MLS# 2643222 | Redfin

For sale

$249,990

2

bd

2 ba

1,299

sq ft

# 2920 Pear St, Saint Joseph, MO 64503

## About this home 

Looking for space to work, create, store, or spread out? 2920 Pear Street offers roughly 2 acres in St. Joseph along with a standout 30x40 attached shop featuring 10-foot ceilings, insulation, a half bath, large windows, and a wood-burning stove. The home offers 2 bedrooms, 1 full bath and 1 half bath, original hardwood floors, flexible bonus space, and a full basement with an egress window. Recent updates include HVAC in 2021 and new windows throughout in 2023. Solid block-and-stucco construction helps keep the interior surprisingly quiet, while the acreage and shop create possibilities you simply don't find with a typical in-town property. If you need room for vehicles, tools, hobbies, projects, or just more breathing room, this one deserves a look. 

Single-family Property Type

1935 Year Built

2 acres Lot Size

$192 Price/Sq.Ft.

4 car garage Parking

Listed by Stroud & Associates Team • Real Broker, LLC 

Listed by Brent Rosenauer • Real Broker, LLC 

Contact: 816-232-4111

Listing updated: Sep 25, 2026 at 04:02am

Redfin checked: 2 minutes ago

18 days on Redfin • 68 views • 4 favorites

...

## Property details

- Kitchen
- Cooktop
- Electric range
- Refrigerator

- Laundry & utility
- Basement utility space

- Flooring
- Laminate flooring
- Wood flooring

- Heating & cooling
- Forced air heating
- Electric cooling (central)

- Construction
- Block and frame construction
- Composition roof
- Built approximately 76–100 years ago

- Utilities
- Public water
- Septic tank sewer

Electricity and solar

View estimated energy costs and solar savings for this home

Internet

...

Date Event Price

Heartland MLS as Distributed by MLS Grid #2643222

Sep 22, 2026

Listed

$249,990

$192/sq ft

...

## Public record

Beds

Baths

Stories

Lot width

Lot depth

Lot size

2 Acres

Year renovated

Finished Sq. Ft.

1,299

Unfinished Sq. Ft.

Total Sq. Ft.

1,299

Year built

1935

Style

Single Family Residential

County

Buchanan County

...

06-8.0-27-002-002-010.000

Parking Spaces

Basement

Accessible

HOA Dues

Garage

...

Last updated by owner on Jul 13, 2026.

...

Details provided by Heartland MLS as Distributed by MLS Grid and may not match the public record. Learn more.</content>
</result>

<result id="2">
<title>3901 S 22nd St St Joseph, MO 64503 | MLS 2652585</title>
<url>https://www.stjregroup.com/property-search/detail/109/2652585/3901-s-22nd-st-st-joseph-mo-64503/</url>
<content>3901 S 22nd St St Joseph, MO 64503 | MLS 2652585

 

 

 

 

 

 Show All 32 Photos 

 For more information on this listing, contact us at: (816) 396-6076 (+18163966076) 

 Active 

 $159,000 

# 3901 S 22nd St St Joseph, MO 64503 

 Single Family Residence Property Type 

 2 Beds 

 1 Baths 

 962 Sq. Ft. 

 1935 Year Built 

 Buchanan MO County 

View All Property Details

 Country Living in the City, in 1+ acre lot! This charming home offers the best of both worlds with a spacious acreage setting while remaining conveniently close to schools and interstate access. The home features beautiful natural woodwork and thoughtful updates throughout, including a new HVAC system, fresh interior and exterior paint, new carpet, new driveway, etc. The septic tank has also been recently pumped. The third conforming bedroom does not currently have a closet, so it was used as an office. Outside, enjoy the new stone patio and the green space on the property. Additional 10' x 30' detached building could be converted into a garage or used as a workshop. Don't miss this adorable property with room to spread out and endless possibilities! 

 MLS # 2652585 Monthly HOA N/A On Site 5 Days Last Updated 11/22/2026

...

### The St. Joseph Real Estate Group 

(816) 396-6076 (+18163966076)

## Property Details

### Community Information 

 Address 3901 S 22nd St, St Joseph, MO 64503 Area 1131 - Buchanan Co SW-N=I-36;S=Co Line;E=I-29;W=M County Buchanan MO City St Joseph Zip Code 64503

...

### Architecture 

 Bedrooms 2 

 Bathrooms 1 

 Year Built 1935 

 Style Traditional 

 Construction Materials Frame 

 Age Description 76-100 Years 

 Floor Plan Bungalow 

 Roof Composition 

 Basement Concrete, Full, Inside Entrance, Walk-Out Access 

 Garage Off Street 

 Parking Features Off Street 

### Features / Amenities 

 Appliances Cooktop, Built-In Oven 

 Flooring Carpet 

 Laundry In Basement 

 Dining Area Description Eat-In Kitchen, Formal 

 Other Rooms Den/Study 

 Patio And Porch Patio, Screened 

 Other Structures Outbuilding 

 Cooling Electric 

 Heating Forced Air, Natural Gas 

 Total Rooms 8 

### Square Footage Finished Sq. Ft. 

 Above Grade 962 Total 962 

### Property Features 

 Lot Size 1.25 Acres 

 Lot Features Acreage, Corner Lot 

 Sewer Septic Tank 

 Water Public 

 Road Responsibility Public Maintenance 

 Road Surface Paved 

 Directions South on 22nd street- corner of Excello and S. 22nd St. Property located on East side of 22nd Street. 

### Tax and Financial Info 

 Ownership Private 

 Listing Terms Cash, Conventional, FHA, VA Loan 

 Possession Funding 

 Legal Description SUB:EXCELLO SUB-DIVISION LOT:8 BLK: LGL DESC:& L 9 EX PART FOR RD R/W</content>
</result>

<result id="3">
<title>My Company's Active Listings - Page 4 - Coldwell Banker General Properties</title>
<url>https://generalproperties.sites.cbmoxi.com/listings/my-company-s-active-listings?page=4</url>
<content>## My Company's Active Listings

...

COMING SOON TO SAVANNAH! One-of-a-kind property with room to spread out and endless ... Situated on 3 parcels totaling approximately 10 acres MOL with highway frontage, this property is truly a rare find! Featuring 3 bedrooms, 3 full bathrooms, 2 additional non-conforming rooms, a finished basement, and an attached 2-car garage, there's plenty of space to make your own.

...

## St Joseph Area Single Family Home

 Active 

4 Bed 3 Baths 2274 sqft

 CUSTOM ALL-BRICK RANCH on 2.45 ACRES Welcome to this beautifully custom-built all-brick ranch located just outside the city limits! Offering 4 bedrooms, 2.5 baths, and a large open-concept floor plan, this home has been thoughtfully designed with quality and comfort in mind. The spacious main level features gorgeous rounded drywall corners, an inviting open living area, and a beautiful sunroom-perfect for relaxing and enjoying the peaceful surroundings. The primary suite offers a stunning walk-in shower. The large basement provides plenty of additional space and is ready to be finished, offering endless possibilities for additional living space, recreation, storage, or a workshop. One bedroom and a half bath have been finished. A backup generator provides an added piece of mind. Outside, the property truly shines with 2.45 acres, a large patio, and a large metal building featuring finished living quarters on one end, complete with heating and cooling. Whether you need space for a business, hobbies, guests, storage, or a workshop, this versatile building offers incredible potential. Enjoy the privacy and space of country living while remaining just outside the city limits. With its custom construction, all-brick exterior, new roof, spacious floor plan, acreage, exceptional outbuilding, and large basement, this property offers a rare combination of comfort, functionality, and versatility..

...

Spacious rooms and a functional layout provide plenty of comfortable living space, while the basement offers even more versatility, including a non-conforming room perfect for an office, hobby space, workout room, or additional storage.</content>
</result>

<result id="4">
<title>Country Homes Under $250K</title>
<url>https://search.ruralkc.com/i/country-homes-under-250k</url>
<content>936 SW 13 Highway, Leeton, Missouri MO 64761

MLS number 2635386 HMLS 

Price$250,000 Status Active Bedrooms 2 Total Baths 1 Full Baths 1

SqFt 1,144 Acres 4.028 Subdivision Other

4 Acres with 26' x 44' Poured Concrete Basement that was finished at one time. House burnt some time ago. 24 x 30 Detached Garage and several storage buildings. Heat Pump and air handler still...

...

6501 S 16th Street, St Joseph, Missouri MO 64504

Price$245,000 Status Active Bedrooms 2 Total Baths 1 Full Baths 1

SqFt 2,000 Acres 4.85 Subdivision Other

The property sits atop a picturesque, wooded hill, this exceptional 4.85 acre property offers the perfect balance of privacy, natural beauty and country living. The property has many mature trees...

Hopo Zoning: r5067578263

...

10801 SW Bluff Road, St Joseph, Missouri MO 64504

Price$189,900 Status Active Bedrooms 2 Total Baths 1 Full Baths 1

SqFt 817 Acres 2.45 Subdivision None

Motivated Seller!! Perfect starter farmhouse or downgrade with country space! Come see this charming farm home sitting on over 2 acres just outside of St. Joseph. This 2 bed, 1 bath home has been...</content>
</result>

<result id="5">
<title>1569 Springfield Drive, Lexington, KY 40515 | Joyful Living by BHGRE</title>
<url>https://www.bhgre.com/home/detail/ky/lexington/1569-springfield-dr/lid-P00800000HGJ2qwyw02Xkxt2uhKz3H03Xwqt6x6D</url>
<content># 1569 Springfield Drive, Lexington, KY 40515

Lexington

Share

Local realty services provided by:Better Homes and Gardens Real Estate Fern Leaf Group

View 4 photos

1569 Springfield Drive,Lexington, KY 40515

$149,900

- 3 Beds
- 1 Baths
- 1,102 sq. ft.
- Single family
- Active

Listed by: james n turek

Office: bluegrass sotheby's international realty

MLS#:26023288

Source:KY_LBAR

## Price summary

- Price:$149,900
- Price per sq. ft.:$136.03

## About this home

Looking for your next project or an opportunity to build equity? Look no further! This 3-bedroom, 1-bath ranch in Century Hill offers 1,102 square feet and is ready for a complete transformation. This is a true renovation project and will need significant updates throughout, including the kitchen, bathroom, flooring, HVAC, paint, windows, roof, and more. With the right vision and improvements, this property offers an excellent opportunity for an investor, renovator, or buyer looking to create a home of their own. Property is being sold As-Is and will not qualify for FHA or VA financing. Bring your contractor, your ideas, and your imagination. Seller makes no warranties or representations regarding the condition or functionality of the property, its systems, appliances, or any items remaining in the home.

...

- Year built:1988
- Subdivision & Development:Century Hill
- Listing ID #:26023288
- Added:1 day(s) ago
- Updated:August 26, 2026 at 06:45 PM

...

## Structure and exterior

- Year built:1988
- Building area:1,102 sq. ft.
- Lot area:0.14 Acres
- Construction Materials:Brick Veneer, Vinyl Siding

...

## Utilities

- Water:Public
- Sewer:Public Sewer</content>
</result>
---


### Turn 98 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm 2920 Pear St St Joseph Active septic HOA basement.","search_term":"2920 Pear Street St Joseph MO 2643222 Active septic HOA basement"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm Walnut Cove listing Active status and clock to Winston-Salem.","search_term":"3827 NC Highway 772 Walnut Cove NC 1235350 Active listing"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find more matching houses in Ohio Indiana Iowa Oklahoma Kansas.","search_term":"brick ranch 2 acres unfinished basement septic under $240000 Active Dayton Toledo Des Moines Wichita Tulsa"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find matching houses in Pennsylvania Virginia Tennessee Arkansas.","search_term":"house 2 acres basement septic under $270000 Active no HOA Harrisburg Richmond Chattanooga Little Rock 2026"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find modular on basement acreage under $300k excluding Texas.","search_term":"\"modular\" \"full basement\" acres septic under $299000 for sale Ohio Pennsylvania Indiana Missouri 2026"}
- namespace: cursor
- toolName: WebSearch

### Turn 99 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [2920 Pear St, St. Joseph, MO 64503 | MLS #2643222](https://www.compass.com/homedetails/2920-Pear-St-St-Joseph-MO-64503/11982M_pid/)
2. [2920 Pear Street, St Joseph, MO 64503 | MLS #2643222 | ReeceNichols Real Estate](https://www.reecenichols.com/realestate/details/40541839/2920-pear-street-st-joseph-mo-64503)
3. [2920 Pear St, St Joseph, MO 64503 | MLS# HMS2643222 | Urban Cool Homes](https://urbancoolhomes.com/home/2920-pear-st-st-joseph-mo-64503-8879b467)
4. [2920 Pear St, Saint Joseph, MO 64503 | MLS# 2643222 | Redfin](https://www.redfin.com/MO/Saint-Joseph/2920-Pear-St-64503/home/77769137)
5. [2920 Pear Street, St Joseph, MO 64503 | Realty.com](https://www.realty.com/homedetails/2920-pear-st-saint-joseph-mo-64503)

Synthesis:
2920 Pear Street is active at $249,990. It uses a septic tank for sewer and has public water. There is no HOA/association and no association fee. The home has a full basement with an egress window. [1][2][3]

Highlights:
<result id="1">
<title>2920 Pear St, St. Joseph, MO 64503 | MLS #2643222</title>
<url>https://www.compass.com/homedetails/2920-Pear-St-St-Joseph-MO-64503/11982M_pid/</url>
<content>2920 Pear St, St. Joseph, MO 64503 | MLS #2643222

2920 Pear Street

Active

$249,990

2 beds 3 baths 1,299 sqft

2920 Pear St, St. Joseph, MO 64503

View listing location on map

home_work Single Family Property Type

resize 2 acres Lot Size

handyman 1935 Year Built

design_services $192/sq ft Price per sq ft

directions_car 4 cars Parking Spaces

## Description

Looking for space to work, create, store, or spread out? 2920 Pear Street offers roughly 2 acres in St. Joseph along with a standout 30x40 attached shop featuring 10-foot ceilings, insulation, a half bath, large windows, and a wood-burning stove. The home offers 2 bedrooms, 1 full bath and 1 half bath, original hardwood floors, flexible bonus space, and a full basement with an egress window. Recent updates include HVAC in 2021 and new windows throughout in 2023. Solid block-and-stucco construction... Looking for space to work, create, store, or spread out? 2920 Pear Street offers roughly 2 acres in St. Joseph along with a standout 30x40 attached shop featuring 10-foot ceilings, insulation, a half bath, large windows, and a wood-burning stove. The home offers 2 bedrooms, 1 full bath and 1 half bath, original hardwood floors, flexible bonus space, and a full basement with an egress window. Recent updates include HVAC in 2021 and new windows throughout in 2023. Solid block-and-stucco construction helps keep the interior surprisingly quiet, while the acreage and shop create possibilities you simply don't find with a typical in-town property. If you need room for vehicles, tools, hobbies, projects, or just more breathing room, this one deserves a look.

Days on Market Listed Today

- Listed by: Stroud & Associates Team 816.232.4111 clientcare@stroudcorp.com • Real Broker, LLC
- Listed by: Brent Rosenauer 785.329.9077 brosenauer@stroudcorp.com • Real Broker, LLC

Last updated: 09/22/2026 10:26 AM • Source: HEARTLANDMLS, MLS#: 2643222

## Amenities

- Air Conditioning
- Attached Parking
- Automatic Garage Door
- Basement
- Cooktop
- Fireplace
- Forced Air
- Full Basement
- Garage
- Hardwood Floors

...

Property Taxes

## Property Information for 2920 Pear Street

Property Details

- Taxes: $932 / year
- MLS Type: Residential / Single Family Residence
- County: Buchanan County

Building Information

- Year Built: 1935
- Lot Size: 2.00 AC / 87,120 SF

Location and General Information

- City: St Joseph
- County Or Parish: Buchanan

...

- Longitude: -94.820539
- MLS Area Major: 1131 - Buchanan Co SW-N=I-36;S=Co Line;E=I-29;W=M
- Zip Code: 64503
- State Or Province: MO
- Subdivision: Other

Taxes and HOA Information

- Association Fee: $.00
- Association Fee Frequency: None

- Association: No
- Tax Abatement YN: No
- Tax Special Amount: 0
- Tax Annual Amount: $932.00
- Parcel Number: 06-8.0-27-002-002-010.000
- Tax Annual Amount: $932.00
- Tax Legal Description: SUB:WHITEHEAD GARDENS LOT:13 BLK: LGL DESC:PRT OF LOT 13 BEG 1070' E OF NW COR OF SEC 27-57-35 TH S 840' E 110' N 838' W 110' TO POB LESS R/W

...

Property and Assessments

- Construction Materials: Block, Frame
- Documents Count: 4

- Age Description: 76-100 Years
- FEMA 100 Yr Flood Plain: No
- Special Documents Required YN: 0
- Photos Count: 46
- Property Attached: No
- Year Built: 1935

Utilities

- Sewer: Septic Tank
- Water Source: Public

Exterior Features

- Patio And Porch Features: Porch
- Roof: Composition

Interior Features

- Appliances: Cooktop, Refrigerator, Electric Range
- Basement Features: Concrete, Egress Window(s)

- Basement YN: Yes
- Bathrooms Full: 1
- Bathrooms Half: 2
- Bathrooms Total: 3
- Bedrooms Total: 2
- Cooling: Electric
- Central Air YN: Yes
- Fireplace Features: Gas, Wood Burning
- Fireplaces Total: 2
- Fireplace YN: Yes
- Flooring: Laminate, Wood
- Heating: Forced Air
- Floors: Ranch
- Other Structures: Shed(s)

...

## Property History for 2920 Pear Street

| Date | Event & Source | Price | Appreciation |
| --- | --- | --- | --- |
| Sep 22, 2026 | Listed (Active) HEARTLANDMLS #26</content>
</result>

<result id="2">
<title>2920 Pear Street, St Joseph, MO 64503 | MLS #2643222 | ReeceNichols Real Estate</title>
<url>https://www.reecenichols.com/realestate/details/40541839/2920-pear-street-st-joseph-mo-64503</url>
<content># 2920 Pear Street St Joseph, MO 64503

Single Family · 2 Beds · 1 Full Bath · 2 Half Baths · 1,299 Sq. ft. | 2.00 Acres

$249,990 Active 

- ReeceNichols Real Estate 
- ReeceNichols - Corporate
- Office 913-945-3704
- Client Ratings:

## 2920 Pear Street Overview

Looking for space to work, create, store, or spread out? 2920 Pear Street offers roughly 2 acres in St. Joseph along with a standout 30x40 attached shop featuring 10-foot ceilings, insulation, a half bath, large windows, and a wood-burning stove. The home offers 2 bedrooms, 1 full bath and 1 half bath, original hardwood floors, flexible bonus space, and a full basement with an egress window. Recent updates include HVAC in 2021 and new windows throughout in 2023. Solid block-and-stucco construction helps keep the interior surprisingly quiet, while the acreage and shop create possibilities you simply don't find with a typical in-town property. If you need room for vehicles, tools, hobbies, projects, or just more breathing room, this one deserves a look.

## 2920 Pear Street Facts & Features

- Type Single Family
- Sq. ft. 1,299
- Price/Sq.ft.$192
- Lot 2.00 Acres

#### Association/HOA

- Association Fee: 0
- Association Fee Frequency: None
- Association: No

...

- County Or Parish: Buchanan

...

#### General Information

- Listing Terms: Cash,Conventional
- Ownership: Private
- Parcel Number: 06-8.0-27-002-002-010.000
- Property Sub Type: Single Family Residence
- Property Type: Residential
- Special Listing Conditions: As Is

...

#### Lot Information

- Lot Size Area: 87120
- Lot Size Square Feet: 87120
- Lot Size Units: Square Feet
- Water Source: Public

...

#### General Information

- Other Structures: Shed(s)
- Sewer: Septic Tank</content>
</result>

<result id="3">
<title>2920 Pear St, St Joseph, MO 64503 | MLS# HMS2643222 | Urban Cool Homes</title>
<url>https://urbancoolhomes.com/home/2920-pear-st-st-joseph-mo-64503-8879b467</url>
<content># 2920 Pear St St Joseph, MO 64503 

 $249,990 

Beds

2

Baths

3

Sqft

1,299

Acres 2 

Year 1935 

Days on Site 45 Days 

Property Type Residential 

Sub Type Single Family Residence 

Per Square Foot $192 

Date Listed Sep 22, 2026 

## Description of 2920 Pear St, St Joseph, MO 64503

 Listing details for 2920 Pear St, St Joseph, MO 64503 : Looking for space to work, create, store, or spread out? 2920 Pear Street offers roughly 2 acres in St. Joseph along with a standout 30x40 attached shop featuring 10-foot ceilings, insulation, a half bath, large windows, and a wood-burning stove. The home offers 2 bedrooms, 1 full bath and 1 half bath, original hardwood floors, flexible bonus space, and a full basement with an egress window. Recent updates include HVAC in 2021 and new windows throughout in 2023.

...

Listing Updated : 10-30-2026 at 3:18 PM CDT 

## Property Details

Property Overview

Listing Price $249,990

MLS #ID HMS2643222 

Price $249,990 

Bedrooms 2

Bathrooms 3

Square Footage 1,299

Acres 2

Year 1935

Days on Site 45 Days

Property Type Residential

Property Sub Type Single-Family 

Price per Sq Ft $192 

Date Listed Sep 22, 2026

...

Street Address 2920 Pear St

...

Exterior Details

Garage Yes

Garage Spaces 4

...

Patio & Porch Features Porch

Other Structures Shed(s)

Fencing None

Water Source Public

Sewer Septic Tank

Taxes, HOA & Financing

Annual Property Tax $932.00

HOA Fee Includes None

...

Source

 Heartland MLS as distributed by MLS GRID, MLS#: HMS2643222

...

## Property History

Date Event Price

 10/30/2026 

Pending sale

 $249,990 0% $192/sqft 

Source: Heartland MLS #HMS2643222

 9/22/2026 

Listed for sale

 $249,990 $192/sqft 

Source: Heartland MLS #HMS2643222</content>
</result>

<result id="4">
<title>2920 Pear St, Saint Joseph, MO 64503 | MLS# 2643222 | Redfin</title>
<url>https://www.redfin.com/MO/Saint-Joseph/2920-Pear-St-64503/home/77769137</url>
<content>2920 Pear St, Saint Joseph, MO 64503 | MLS# 2643222 | Redfin

For sale

$249,990

2

bd

2 ba

1,299

sq ft

# 2920 Pear St, Saint Joseph, MO 64503

## About this home 

Looking for space to work, create, store, or spread out? 2920 Pear Street offers roughly 2 acres in St. Joseph along with a standout 30x40 attached shop featuring 10-foot ceilings, insulation, a half bath, large windows, and a wood-burning stove. The home offers 2 bedrooms, 1 full bath and 1 half bath, original hardwood floors, flexible bonus space, and a full basement with an egress window. Recent updates include HVAC in 2021 and new windows throughout in 2023. Solid block-and-stucco construction helps keep the interior surprisingly quiet, while the acreage and shop create possibilities you simply don't find with a typical in-town property.

...

Listing updated: Sep 25, 2026 at 04:02am

...

$78

HOA dues

$0

...

## Property details

- Kitchen
- Cooktop
- Electric range
- Refrigerator

- Laundry & utility
- Basement utility space

- Flooring
- Laminate flooring
- Wood flooring

...

- Electric cooling (central)

- Construction
- Block and frame construction
- Composition roof
- Built approximately 76–100 years ago

- Utilities
- Public water
- Septic tank sewer

...

Basement

Accessible</content>
</result>

<result id="5">
<title>2920 Pear Street, St Joseph, MO 64503 | Realty.com</title>
<url>https://www.realty.com/homedetails/2920-pear-st-saint-joseph-mo-64503</url>
<content>$249,990

2920 Pear Street, St Joseph, MO 64503

$249,990 Active

# 2920 Pear Street, St Joseph, MO 64503

Est. $1,714/mo Get pre-qualified$192/sqft · 15 days on Realty

2

Beds

3

Baths

1,299

Sqft

1935

...

Days on Realty

Lic. #2020001504

## About this 2 bedroom 3 bath house

Looking for space to work, create, store, or spread out? 2920 Pear Street offers roughly 2 acres in St. Joseph along with a standout 30x40 attached shop featuring 10-foot ceilings, insulation, a half bath, large windows, and a wood-burning stove. The home offers 2 bedrooms, 1 full bath and 1 half bath, original hardwood floors, flexible bonus space, and a full basement with an egress window. Recent updates include HVAC in 2021 and new windows throughout in 2023.

...

Stroud & Associates Team

...

Heartland MLS · Listing HMS2643222

## Interior features

Bathrooms 1 full, 2 half

Flooring Laminate, Wood

Cooling Electric

Heating Forced Air

Appliances Cooktop, Refrigerator, Electric Range

Basement Concrete, Egress Window(s)

...

## Community & HOA

Subdivision Other

...

Based on information submitted to the MLS GRID as of 2026-09-25 ... All data is obtained from various sources and may not have been verified by broker or MLS GRID.</content>
</result>
---


### Turn 100 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [3827 Nc Highway 772, Walnut Cove, NC 27052 - MLS# 1235350 - Coldwell Banker](https://www.coldwellbanker.com/nc/walnut-cove/3827-nc-772-hwy/lid-P00800000HHKjyLOnCotuwXMAY2jv74SGe6Xi950)
2. [3827 NC Highway 772, Walnut Cove, NC 27052, Listing ID 1235350 - Howard Hanna](https://www.howardhanna.com/property/3827-nc-highway-772-walnut-cove-nc-27052-7_1235350)
3. [3827 NC Highway 772, Walnut Cove NC 27052- MLS 1235350 | Premier Sotheby's International Realty](https://www.premiersothebysrealty.com/single-family/trd/1235350/3827-nc-highway-772-walnut-cove-nc-27052)
4. [3827 NC Highway 772, Walnut Cove, NC 27052 | MLS #1235350 | Long & Foster Real Estate](https://www.longandfoster.com/realestate/details/142745855/3827-nc-highway-772-walnut-cove-nc-27052)
5. [3827 Nc Highway 772, Walnut Cove, NC 27052 (MLS #1235350) :: Lewis & Clark, Realtors®](https://www.lewisclarkrealtorsgso.com/homes/3827-Nc-Highway-772/Walnut-Cove/NC/27052/181197984/)

Synthesis:
Yes. 3827 NC Highway 772, Walnut Cove, NC 27052 (MLS 1235350) is active and listed at $260,000. It is a 1960 brick ranch with 2 bedrooms, 2 full baths, 1,660 sq. ft., a two-car garage, unfinished basement, and a 1.39-acre lot. [1][2]

Highlights:
<result id="1">
<title>3827 Nc Highway 772, Walnut Cove, NC 27052 - MLS# 1235350 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/nc/walnut-cove/3827-nc-772-hwy/lid-P00800000HHKjyLOnCotuwXMAY2jv74SGe6Xi950</url>
<content>3827 Nc Highway 772, Walnut Cove, NC 27052 - MLS# 1235350 - Coldwell Banker

 Local Realty Service Provided By: Coldwell Banker Advantage

See 47 photos

3827 Nc Highway 772, 

Walnut Cove, NC 27052

# $260,000

# 2

Beds

# 2

Baths

# 1,660

Sq Ft

# Single Family

Virtual Tour

Active

Listed by

SANDY INGOLD, TRAVIS INGOLD

Coldwell Banker Advantage

336-889-5300

Last updated:

November 18, 2026, 05:06 PM

MLS#

1235350

Source:

NC TRIAD

# About This Home

3827 Nc Highway 772

Welcome to this well-maintained brick ranch situated on 1.39 acres in Walnut Cove featuring 2 bedrooms, 2 full bathrooms, two-car garage, and a spacious unfinished basement. The primary bathroom has been recently renovated, while the remainder of the home provides an excellent opportunity for buyers to add their own personal touches and updates. Septic permit is for 2 bedrooms but the office and/or dining room could be used as sleeping areas as well. The shed in the back yard offers extra storage. Beyond the property, enjoy easy access to some of Stokes County's best outdoor recreation. Spend the day hiking to waterfalls and scenic overlooks at Hanging Rock State Park, kayaking or fishing along the Dan River, or exploring nearby Danbury and Walnut Cove. With 1.39 acres, a spacious brick home, a two-car oversized garage, an unfinished basement, and a location convenient to both everyday necessities and outdoor adventures, you need to check this one out!

...

# Price Summary

260,000

square_foot

$156 per Sq. Ft.</content>
</result>

<result id="2">
<title>3827 NC Highway 772, Walnut Cove, NC 27052, Listing ID 1235350 - Howard Hanna</title>
<url>https://www.howardhanna.com/property/3827-nc-highway-772-walnut-cove-nc-27052-7_1235350</url>
<content># 3827 NC Highway 772 Walnut Cove, NC 27052 

 Active

 $260,000 Est. Mortgage: $1,645/mo Get Pre-Qualified 

 Active 

 

beds

2

 baths

2

type

Single Family Home

sq.ft.

1,660

Listing ID

 Single Family Home 

Welcome to this well-maintained brick ranch situated on 1.39 acres in Walnut Cove featuring 2 bedrooms, 2 full bathrooms, two-car garage, and a spacious unfinished basement. The primary bathroom has been recently renovated, while the remainder of the home provides an excellent opportunity for buyers to add their own personal touches and updates. Septic permit is for 2 bedrooms but the office and/or dining room could be used as sleeping areas as well. The shed in the back yard offers extra storage. Beyond the property, enjoy easy access to some of Stokes County’s best outdoor recreation. Spend the day hiking to waterfalls and scenic overlooks at Hanging Rock State Park, kayaking or fishing along the Dan River, or exploring nearby Danbury and Walnut Cove. With 1.39 acres, a spacious brick home, a two-car oversized garage, an unfinished basement, and a location convenient to both everyday necessities and outdoor adventures, you need to check this one out!

...

built

1960

stories

1

Listing ID

1235350</content>
</result>

<result id="3">
<title>3827 NC Highway 772, Walnut Cove NC 27052- MLS 1235350 | Premier Sotheby's International Realty</title>
<url>https://www.premiersothebysrealty.com/single-family/trd/1235350/3827-nc-highway-772-walnut-cove-nc-27052</url>
<content># 3827 NC Highway 772, Walnut Cove, NC 27052

## $260,000

- Virtual Open House

...

- Price Improvement $7,500

...

#### 3827 NC Highway 772 

#### Walnut Cove NC 27052 

### $260,000

- Single Family PROPERTY TYPE
- Stick/Site Built PROPERTY SUBTYPE
- 0 NUMBER OF UNITS
- 1960 YEAR BUILT
- 1.39 ACRES
- DAYS ON MARKET
- 2 BEDROOMS
- 2 FULL BATHS
- 0 PARTIAL BATHS
- 1,660 Sqft Sqft INTERIOR

 Welcome to this well-maintained brick ranch situated on 1.39 acres in Walnut Cove featuring 2 bedrooms, 2 full bathrooms, two-car garage, and a spacious unfinished basement. The primary bathroom has been recently renovated, while the remainder of the home provides an excellent opportunity for buyers to add their own personal touches and updates. Septic permit is for 2 bedrooms but the office and/or dining room could be used as sleeping areas as well. The shed in the back yard offers extra storage. Beyond the property, enjoy easy access to some of Stokes County’s best outdoor recreation. Spend the day hiking to waterfalls and scenic overlooks at Hanging Rock State Park, kayaking or fishing along the Dan River, or

...

### Property Details 3827 NC Highway 772, Walnut Cove NC 27052

 Listing Courtesy of Coldwell Banker Advantage | Sandy Davis Ingold | 336-889-5300 

- Status: Active
- Type: Single Family
- Year Built: 1960
- City: Walnut Cove
- Subdivision: None
- State: NC
- County: Stokes
- List Date: 09/15/2026
- MLS#: 1235350

### Bedrooms

- Beds: 2

### Bathrooms

- Bathrooms: 2
- Full Bathrooms: 2

Structure

- Style: Ranch
- Garage Capacity: 2

Size & Lot

- Sq. Ft.: 1,660
- Acres: 1.39

Utilities

- Heating: Heat Pump, Electric, Propane
- Cooling: Central Air
- Water: Shared Well
- Sewer: Private Sewer, Septic Tank</content>
</result>

<result id="4">
<title>3827 NC Highway 772, Walnut Cove, NC 27052 | MLS #1235350 | Long & Foster Real Estate</title>
<url>https://www.longandfoster.com/realestate/details/142745855/3827-nc-highway-772-walnut-cove-nc-27052</url>
<content>3827 NC Highway 772, Walnut Cove, NC 27052 | MLS #1235350 | Long & Foster Real Estate

...

# 3827 NC Highway 772 Walnut Cove, NC 27052

Single Family · 2 Beds · 2 Full Baths · 1,660 Sq. ft. | 1.39 Acres

$260,000 Active 

## 3827 NC Highway 772 Overview

Time on Site:
: 43 days
Visits:
: 32

Welcome to this well-maintained brick ranch situated on 1.39 acres in Walnut Cove featuring 2 bedrooms, 2 full bathrooms, two-car garage, and a spacious unfinished basement. The primary bathroom has been recently renovated, while the remainder of the home provides an excellent opportunity for buyers to add their own personal touches and updates. Septic permit is for 2 bedrooms but the office and/or dining room could be used as sleeping areas as well. The shed in the back yard offers extra storage. Beyond the property, enjoy easy access to some of Stokes County’s best outdoor recreation. Spend the day hiking to waterfalls and scenic overlooks at Hanging Rock State Park, kayaking or fishing along the Dan River, or exploring nearby Danbury and Walnut Cove. With 1.39 acres, a spacious brick home, a two-car oversized garage, an unfinished basement, and a location convenient to both everyday necessities and outdoor adventures, you need to check this one out!

## 3827 NC Highway 772 Facts & Features

- Type Single Family
- Sq. ft. 1,660
- Price/Sq.ft.$157
- Lot 1.39 Acres

#### Association/HOA

- Association: No

#### Building Information

- Year Built: 1960

#### Location/Region

- County Or Parish: Stokes
- Subdivision Name: None

#### Tax Information

- Tax Annual Amount: $1,325.00

#### General Information

- Listing Terms: Cash,Conventional,FHA,VA Loan
- Property Sub Type: Stick/Site Built
- Property Type: Residential
- Special Listing Conditions: Owner Sale
- Zoning: M-1

#### Building Information

- Attic Description: Access Only
- Full Baths Lower: 0
- Full Baths Main: 2
- Full Baths Upper: 0
- Garage Description: Attached Garage,Side Load Garage
- Half Baths Lower: 0
- Half Baths Main: 0
- Half Baths Upper: 0
- Heated Finished SqftF Main: 1660
- Heating Fuel: Electric,Propane Gas
- Primary On Main: Yes
- Unfinished SqFt Basement: 540
- Water Heater: Electric

...

#### Beds/Baths

- Bathrooms Full: 2

...

- Bathrooms Total: 2

...

## 3827 NC Highway 772 History

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 10/18/2026 Source: Triad MLS | Price Reduction | $260,000 -2.8% | |
| 9/30/2026 Source: Triad MLS | Price Reduction | $267,500 -2.7% | |
| 9/15/2026 Source: Triad MLS | Added to Database | September 15, 2026 | |</content>
</result>

<result id="5">
<title>3827 Nc Highway 772, Walnut Cove, NC 27052 (MLS #1235350) :: Lewis & Clark, Realtors®</title>
<url>https://www.lewisclarkrealtorsgso.com/homes/3827-Nc-Highway-772/Walnut-Cove/NC/27052/181197984/</url>
<content>3827 Nc Highway 772, Walnut Cove, NC 27052 (MLS #1235350) :: Lewis & Clark, Realtors®

# 3827 Nc Highway 772 

 Walnut Cove, NC 27052 

- $260,000
- STATUS: Active 
- ON SITE: 58 Days 
- MLS #: 1235350

 UPDATED: 49 min ago 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

## Description

Welcome to this well-maintained brick ranch situated on 1.39 acres in Walnut Cove featuring 2 bedrooms, 2 full bathrooms, two-car garage, and a spacious unfinished basement. The primary bathroom has been recently renovated, while the remainder of the home provides an excellent opportunity for buyers to add their own personal touches and updates. Septic permit is for 2 bedrooms but the office and/or dining room could be used as sleeping areas as well. The shed in the back yard offers extra storage. Beyond the property, enjoy easy access to some of Stokes County’s best outdoor recreation. Spend the day hiking to waterfalls and scenic overlooks at Hanging Rock State Park, kayaking or fishing along the Dan River, or exploring nearby Danbury and Walnut Cove. With 1.39 acres, a spacious brick home, a two-car oversized garage, an unfinished basement, and a location convenient to both everyday necessities and outdoor adventures, you need to check this one out!

 $260,000 

- 2

BEDS
- 1.39

ACRES
- 2

BATHS
- 0

1/2 BATHS
- 1,660 

SQFT
- $157

$/SQFT

Neighborhood: None 

Built: 1960

...

| Above Grade Finished Area | 1660 |
| --- | --- |
| Appliances | Oven Built-In Range Electric Water Heater |
| Attic Description | Access Only |
| Basement | Unfinished Basement Crawl Space |
| Basement YN | Yes |

...

| Full Baths Main | 2 |
| Full Baths Upper | 0 |
| Half Baths Lower | 0 |
| Half Baths Main | 0 |

...

| Heated Finished Sq Ft Main | 1660 |
| Heating | Heat Pump Electric Propane |

...

| Primary On Main YN | Yes |

...

| Rooms Total | 7 |
| Unfinished Sq Ft Basement | 540 |
| Water Heater | Electric |
- ### Property Features

| Architectural Style | Ranch |
| --- | --- |
| Association YN | No |
| Built Information | Existing |
| Deed Restriction YN | No |
| Heating Fuel | Electric Propane Gas |
| Levels | One |
| Listing Terms | Cash Conventional FHA VA Loan |
| Other Structures | Storage |
| Property Sub Type | Stick/Site Built |
| Second LQYN | No |
| Sewer | Private Sewer Septic Tank |
| Special Listing Conditions | Owner Sale |
| Structure Type | House |
| Tax Annual Amount | 1325 |
| Water Source | Shared Well |

### Listing History

| Date | Days Ago | Event | New Price |
| --- | --- | --- | --- |
| Oct 18, 2026 | 26 days ago | Price Reduced : $-7,500 (-2.8%) | $260,000 |
| Sep 30, 2026 | 43 days ago | Price Reduced : $-7,500 (-2.73%) | $267,500 |
| Sep 15, 2026 | 59 days ago | New on market | $275,000 |</content>
</result>
---


### Turn 101 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Spacious Brick Ranch on 1.7 Acres with Updates](https://www.leadingre.com/property/dayton-properties/7fg2v)
2. [3964 Township Rd 124, Mount Gilead, OH 43338 - MLS# 226042059 - Coldwell Banker](https://www.coldwellbanker.com/oh/mt-gilead/3964-township-road-124/lid-P00800000HJzo5ityBQMtJZbSsp2iJ9CHZDCVnJz)
3. [9860 Wolf Creek Pike, Dayton, OH 45426 [Updated 5/12]](https://www.realtor.com/realestateandhomes-detail/9860-Wolf-Creek-Pike_Dayton_OH_45426_M36382-56402)
4. [315 Blackwood Avenue, Dayton, OH 45403 | MLS #971662 | Huff Realty](https://www.huff.com/realestate/details/126933229/315-blackwood-avenue-dayton-oh-45403)
5. [Gogiverrealestate.com Search Results](https://www.gogiverrealestate.com/search/results/dg/?page=35&tiled_display=)

Synthesis:
The closest match is 4405 Old Troy Pike, Dayton: active $185,000 brick ranch on 1.703 acres with a full basement, but it is short of 2 acres [1]. No listed result meets all criteria—brick ranch, at least 2 acres, unfinished basement, septic, and under $240,000. The 2-acre Mount Gilead listing has septic and is $239,900, but is not described as a brick ranch [2].

Highlights:
<result id="1">
<title>Spacious Brick Ranch on 1.7 Acres with Updates</title>
<url>https://www.leadingre.com/property/dayton-properties/7fg2v</url>
<content># Spacious Brick Ranch on 1.7 Acres with Updates

USD $185,000

## 4405 Old Troy Pike, Dayton, Ohio, 45404, USA

View property image See all 55 Photos

View property image

View property image

View property image

View property image

#### Property Highlights

- Brick ranch on 1.7 acres
- Attached 3-car garage
- Fenced backyard with rear deck
- Updated windows and central air
- Full basement with glass block windows
- Covered front porch

#### Overview

Bring your vision and unlock the potential of this hard-to-find brick ranch on 1.703 acres! Offering 1,904 square feet of living space, this home features 3 bedrooms, 2 full baths, a full basement, and an attached 3-car garage. Originally designed as a 4-bedroom home, one bedroom was incorporated into the primary suite, creating an expansive owner's retreat. Outside, you'll find a fenced backyard, covered front porch, rear deck, and plenty of room to enjoy the privacy and space that acreage living provides. Several major updates have already been completed, including updated windows, newer furnace, central air, water heater, and glass block basement windows. The home is ready for cosmetic improvements and presents an excellent opportunity for buyers looking to add value through renovations. Whether you're searching for a personal residence, investment property, or your next project, the combination of acreage, square footage, and recent mechanical updates makes this a property worth seeing. Selling as-is. Cash or rehab loan.

Show More Show Less

#### Property Features

4405 Old Troy Pike, Dayton, Ohio, 45404, USA offers the following features:

Bedrooms: 3

Bathrooms: 2 Full

Living Area: 1904sf

Property Type: Residential

Status: Active

Reference/MLS®ID: 962038</content>
</result>

<result id="2">
<title>3964 Township Rd 124, Mount Gilead, OH 43338 - MLS# 226042059 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/oh/mt-gilead/3964-township-road-124/lid-P00800000HJzo5ityBQMtJZbSsp2iJ9CHZDCVnJz</url>
<content>3964 Township Rd 124, Mount Gilead, OH 43338 - MLS# 226042059 - Coldwell Banker

 Local Realty Service Provided By: Coldwell Banker Realty

See 16 photos

3964 Township Rd 124, 

Mount Gilead, OH 43338

# $239,900

# 3

Beds

# 2

Baths

# 2,326

Sq Ft

# Single Family

Active

Listed by

Steven Koleno

Beycome Brokerage Realty LLC.

804-656-5007

Last updated:

November 26, 2026, 04:49 PM

MLS#

226042059

Source:

OH CBR

# About This Home

3964 Township Rd 124

Now with better price, 2,326 sq ft on 2 acres at $103/sq ft. 3 beds, 2 full baths, built 1991, on a quiet township road outside Mount Gilead. Vaulted knotty-pine great room, eat-in oak kitchen with a brick-faced island, butcher block and newer stainless fridge and gas range, whirlpool tub, upper-level extra space, partial basement, central air, no HOA. Priced for the work it needs: a roof repair over the kitchen wing and the great room floor were started and never finished. All of the necessary roofing and flooring materials are already on site and convey with the sale. The great room also needs its drywall finished. Spring water and septic. Sold as-is. The home next door on 5 acres sold for $315,000 in October. Do the work and keep the equity.

# Home Facts

...

# Price Summary

239,900

...

$103 per Sq.

...

# Structure

Building Area:

2,326 Sq.

...

Year Built:

1991

# Lot

Lot Size (Sq. Ft):

87,555</content>
</result>

<result id="3">
<title>9860 Wolf Creek Pike, Dayton, OH 45426 [Updated 5/12]</title>
<url>https://www.realtor.com/realestateandhomes-detail/9860-Wolf-Creek-Pike_Dayton_OH_45426_M36382-56402</url>
<content>9860 Wolf Creek Pike, Dayton, OH 45426 [Updated 5/12]

Listed by Matthew Sadler Brokered by with Keller Williams Community Part

- close advertisement

1/39

Kitchen

Living room

Floor plan

House for sale

$180,000

$4.9k

- 3 bed
- 1 bath
- 1,280 sqft 1,280 square feet
- 0.48 acre lot 0.48 acre lot

# 9860 Wolf Creek Pike, Dayton, OH 45426

View on map

Big yard Open Beams Large Garage Family room Ranch style home Ranch

- Property type

Single family
- On Realtor.com

22 days
- Price per sqft Price per square feet

$141
- Garage

2 Cars
- Year built

1959

46

Realtor.com checked: A few minutes ago | Listing last updated: May 12, 2026 at 7:44 PM (UTC)

# Open houses

There are no upcoming open houses.

Tour when it works for you.

## Property details

Welcome to 9860 Wolf Creek Pike, a charming 3-bedroom, 1-bath brick ranch offering space, natural light, and great potential. Inside, you'll find original hardwood floors throughout, generous-sized bedrooms, and a bright, inviting layout with a kitchen that opens to a large dining area and... flows seamlessly into the family room-perfect for everyday living and entertaining. The home also features a full unfinished basement, providing ample storage or future finishing possibilities. Outside, enjoy a large, private backyard and a 2-car garage with additional storage space. This property is being sold AS-IS, and the seller will make no repairs. Ask about the opportunity to purchase as part of a package deal of 4 homes! Show more

 Interior

...

- Bedrooms: 3

...

Other Rooms

- Total Rooms: 6
- Living Room Dimensions: 18' X 13'
- Living Room Level: Main
- Basement Description: Full

...

Exterior 

Garage and Parking

- Attached Garage: Yes
- Garage Spaces: 2
- Parking Features: Attached, Garage, Two Car Garage

Land Info

- Lot Size Acres: 0.4821
- Lot Size Dimensions: 21000 SF
- Lot Size Source: Assessor
- Lot Size Square Feet: 21000

 Community 

Homeowners Association

- Association: No
- Calculated Total Monthly Association Fees: 0

School Information

...

- High School District: Trotwood-Madison
- Middle Or Junior School District: Trotwood-Madison

 Listing 

Other Property Info

- Source Listing Status: Active
- County: Montgomery
- Source Property Type: Residential
- Source Neighborhood: Libecap
- Parcel Number: H 33-00910-0019
- Postal City: Dayton
- Postal Code Plus 4: 4152
- Subdivision: Libecap
- Zoning: Residential
- Zoning Description: Residential
- Property Subtype: Single Family Residence

 Features 

Building and Construction

- Total Square Feet Living: 1280
- Year Built: 1959
- Building Area Total: 1280
- Construction Materials: Brick
- Levels: One
- Living Area Source: Assessor
- Property Age: 67
- Levels Or Stories: 1

Utilities

- Sewer: Septic Tank
- Septic Available
- Water Available
- Water Source: Well

## $1,250

Home price

$180,000

...

### Price history

Today

| May 12, 2026 | Price decreased Dayton | $180,000-$4,900 | $141/sqft |
| --- | --- | --- | --- |
| Apr 28, 2026 | Listed Dayton | $184,900 | $144/sqft |</content>
</result>

<result id="4">
<title>315 Blackwood Avenue, Dayton, OH 45403 | MLS #971662 | Huff Realty</title>
<url>https://www.huff.com/realestate/details/126933229/315-blackwood-avenue-dayton-oh-45403</url>
<content>New Open House Oct 25 at 9:00AM - 5:00PM EDT

See All 30 Photos

# 315 Blackwood Avenue Dayton, OH 45403

Single Family · 2 Beds · 2 Full Baths · 896 Sq. ft. | 0.17 Acres

$120,000 Active 

- Client Care, REALTOR®
- Huff Realty Downtown

## 315 Blackwood Avenue Overview

Time on Site:
: 6 hours
Visits:
: 0

This sweet little brick ranch with a covered front porch and attached garage is clean and neat as a pin for a new owner! Plaster walls, arched doorways, hardwood floors and plenty of wooden storage cabinets in the basement and the garage are just a start. The original stone woodburning fireplace is a lovely focal point. Upgrades include replacement double paned windows, furnace and a/c all in 2009. New first floor bath to include vanity, bath, surround, and toilet in 2024. The attached garage is extra deep and opens out under the covered back patio then out into the fenced back yard with a fire pit from the seller! Seller has never used the f/p and does not warrant.

### Open Houses

- Public Sun. Oct 25 9:00AM - 5:00PM EDT More Info

##### Sun. Oct 25

Close

Adorable 2 bedroom, 2 bath, brick ranch with a full basement and attached garage.

## 315 Blackwood Avenue Facts & Features

- Type Single Family
- Sq. ft. 896
- Price/Sq.ft.$134
- Lot 0.17 Acres

#### Building Information

- Disability Adapted YN: No
- Year Built: 1960

#### Location/Region

- County Or Parish: Montgomery
- Subdivision Name: City/Dayton Rev

...

- Taxes Semi Annual: 734.00

...

#### General Information

- Appliances: Cooktop,Wall Oven
- Basement: Full,Unfinished
- Cooling: Central
- Fireplace Features: Glass Doors,Inoperable,Woodburning
- Heating: Natural Gas
- Interior Features: Gas Water Heater,Paddle Fans,Smoke Alarm(s)
- Levels: 1 Story
- Rooms Total: 4
- Window Features: Double Pane,Insulated,Vinyl

#### Room Information

- Room Count: 4

#### Lot Information

- Lot Size Acres: 0.1717
- Lot Size Dimensions: 55 x 136
- Lot Size Source: Assessor's Data
- Lot Size Square Feet: 7479

#### Building Exterior/Construction

- Construction Materials: Brick

#### General Information

- Exterior Features: Fence,Patio,Porch
- Utilities: 220 Volt Outlet,Natural Gas,Public Water,Sanitary Sewer</content>
</result>

<result id="5">
<title>Gogiverrealestate.com Search Results</title>
<url>https://www.gogiverrealestate.com/search/results/dg/?page=35&tiled_display=</url>
<content>$149,900 

 3 Beds ⋅ 1 Baths ⋅ 10002461 MLS 

This renovated brick home with a full basement awaits you!

...

$172,500 

 3 Beds ⋅ 2 Baths ⋅ 10002396 MLS 

Phenomenal opportunity to own the 3 bed 2 bath home on a full walk up basement sitting on 1.67 acres! Newer furnace and A/C plus an additional wood stove in the basement for supplemental heat. Updated electrical panel and a septic just approved by the health dept. Outside is a paradise with a charming gazebo and built in landscape just awaiting the spring perennials to pop. You will also find a milk shed with run and a large barn. This is an amazing opportunity to make a county property your very own at an unbeatable price!

20711 Ohio 613, Fostoria

...

$199,900 

 4 Beds ⋅ 1 Baths ⋅ 10002371 MLS 

WOW, this home is in immaculate condition and has so much to offer. Updated eat-in kitchen with Corian counters, oak cabinets and island. Very large family room with wood burner and attached all-season room. Main floor has primary bedroom with sitting area or this entire area could be in-law suite or bedroom and nursery. The uses are yours to choose. Upper level has 3 bedrooms. The home is very energy efficient with 10 inch exterior walls and double insulated. The basement is unfinished but dry and offers excellent storage. Outside is a 2 car garage, 2 storage sheds and a 16 x 48 barn that has a woodburner and 220 electric service. This could be used as a workshop and tons of storage. There is a covered patio to enjoy the fresh air. Sellers are motivated to sell and this property is priced below appraisal price.

712 W Tiffin St, Fostoria</content>
</result>
---

Title: Gogiverrealestate.com Search Results
URL: https://www.gogiverrealestate.com/search/results/dg/?page=35&tiled_display=
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\2ba07b6f-2542-45a3-b062-aedfe0e23045.txt
Size: 23.8 KB, 361 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---


### Turn 102 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [1521 Randolph Drive SW Cleveland, TN 37311](https://www.realtracs.com/listings/7705468/address/1521-randolph-drive-sw-cleveland-tn-37311)
2. [240 SE Bell Street SE, Cleveland, TN 37323 | Realty.com](https://www.realty.com/homedetails/240-se-bell-street-se-cleveland-tn-37323)
3. [1944 Chestnut St, Harrisburg, PA 17104 | MLS #PADA2064128](https://www.compass.com/homedetails/1944-Chestnut-St-Harrisburg-PA-17104/1LVKJA_pid/)
4. [225 N Clover Lane, Harrisburg, PA, 17112 | MLS PADA2066420 | CapCenter](https://www.capcenter.com/homes/real-estate/225-n-clover-lane-harrisburg-pa-17112)
5. [803 S Main St, Harrisburg, AR 72432 — USDA Eligible](https://usdaproperties.com/property/ar/72432/7094966465/)

Synthesis:
Best match: 1521 Randolph Dr SW, Cleveland, TN—active, $269,900, 2.07 acres, septic, no HOA, but no basement [1]. For a basement plus septic under $270k, 240 SE Bell St, Cleveland is active at $246,900 with a partially finished basement and septic, but only about 0.36 acres [2]. No listed result meets all criteria in Harrisburg, Richmond, or Little Rock.

Highlights:
<result id="1">
<title>1521 Randolph Drive SW Cleveland, TN 37311</title>
<url>https://www.realtracs.com/listings/7705468/address/1521-randolph-drive-sw-cleveland-tn-37311</url>
<content>### Listing Reported

...

1521 Randolph Drive SW

 $269,900 $260/sqft

#### 1521 Randolph Drive SW Cleveland, TN 37311 

 3 Beds, 1 Bath, 1040 SqFt, 2.070 Acres 

 $269,900 $260/sqft

#### 1521 Randolph Drive SW Cleveland, TN 37311 

 3 Beds, 1 Bath, 1040 SqFt, 2.070 Acres 

- MLS

3630753 | Ext # 1545570
- Status

Active
- Year Built

1963 Existing
- County

Bradley County, TN
- Subdivision

None
- Class - Type

Residential - Site Built
- Annual Taxes

 $1,240 | 057F N 004.00
- Days On Market

26
- Source

 Greater Chattanooga REALTORS, courtesy of RE/MAX Experience 

Public Remarks: Enjoy room to spread out while staying close to Cleveland! Situated on 2.07 acres, this 3-bedroom, 1-bath home offers a spacious yard with plenty of room for gardening, outdoor activities, or simply relaxing outside. The convenient location keeps you close to Cleveland's shopping, dining, and everyday essentials while giving you extra space to enjoy at home. A detached one-car garage provides useful storage for tools, lawn equipment, and hobbies. Whether you're purchasing your first home or looking for a home with a generous yard, 1521 Randolph Dr SW is one to see. Schedule your showing today! 

Rooms and Dimensions

 No listing data available 

Room Totals and Square Footage

| TOTAL | 3 Beds | 1 Full Bath | 0 Half Bath | 1,040 SqFt / Tax Record |
| --- | --- | --- | --- | --- |

Lot

- Acres 

 2.07 / Agent Calculated 

- Lot Size 

 irregular 

- Acres 

 2.07 / Agent Calculated 
- Lot Size 

 irregular 

Structure

- Basement 

 None 
- Construction 

 Other, Vinyl Siding 
- Foundation 

 Block 
- Parking (Carport) 

 1 / Attached 
- Parking (Garage) 

 Detached 

- Parking (Open) 

 Concrete 
- Roof 

 Other 
- Stories 

 1 
- Style 

 Ranch 

- Basement 

 None 
- Construction 

 Other, Vinyl Siding 
- Foundation 

 Block 
- Parking (Carport) 

 1 / Attached 
- Parking (Garage) 

 Detached 
- Parking (Open) 

 Concrete 
- Roof 

 Other 
- Stories 

 1 
- Style 

 Ranch 

Utilities and Appliances

- Water & Sewer 

 Well Water / Septic Tank 
- Heating & Cooling 

 Central Heat, Central Air Cooling 
- Appliances 

 Dishwasher, Electric Oven, Electric Range, Microwave 

 No listing data available 

- Association 

 No HOA

...

| Date | Event | Price | DOM | | | |
| --- | --- | --- | --- | --- | --- | --- |
| 11/24/2026 | Price: -$10,000 11/24/2026 | $269,900 | | 11/02/2026 | Active 11/02/2026 | $279,900 |</content>
</result>

<result id="2">
<title>240 SE Bell Street SE, Cleveland, TN 37323 | Realty.com</title>
<url>https://www.realty.com/homedetails/240-se-bell-street-se-cleveland-tn-37323</url>
<content>$246,900

240 SE Bell Street SE, Cleveland, TN 37323

$246,900 Active Price reduced from $251,000

# 240 SE Bell Street SE, Cleveland, TN 37323

Est. $1,661/mo Get pre-qualified$264/sqft · 66 days on Realty

2

Beds

1

Baths

936

Sqft

1998

Built

$264

$/Sqft

66

Days on Realty

Realty.com

Lic. #338714

## About this 2 bedroom 1 bath house

Welcome home to this beautifully remodeled 2-bedroom, 1-bath ranch offering approximately 1,820 square feet of functional living space, including a comfortably cool basement! Relax on the inviting front porch swing or enjoy the privacy of the large, fully fenced backyard surrounded by mature trees and attractive landscaping. Inside, you'll find new hardwood floors throughout, a beautifully remodeled modernbathroom with tile flooring new lighting and vanity, and an updated kitchen featuring matching Whirlpool stainless steel appliances, including a refrigerator, double-oven range, microwave and dishwasher. Ceiling fans in most rooms. Window blinds, washer/ dryer, standing kitchen pantry all remain with the home, making your move even easier. The 884-square-foot basement provides exceptional flexibility with a spacious two-car garage, workshop, storage area, and laundry space--ideal for hobbies, a home gym, or future expansion. This area stays very cool if you keep garage doors down and could be easily heated/cooled with portable unit. The wood top work bench does not stay. Major updates provide peace of mind for years to come, including: Approximately 3-year-old architectural shingle roof Newer 50-gallon water heater Septic system serviced (January 2023) AFS waterproofing system with sump pump (conveys), wall panels, and dehumidifier (conveys) backed by a lifetime transferable warranty AFS driveway lifting and crack repair with a lifetime transferable warranty Outside, enjoy a beautifully landscaped front yard, a wood deck and a large fenced backyard perfect for children or pets. Also, a convenient site-built storage building with drive-in access for your lawn mower and plenty of room for tools and equipment. Move-in ready and thoughtfully updated, this charming home offers quality improvements, abundant storage, and exceptional value at an affordable price! Termite Inspect completed 7/31/26 - seller expense Pre-sale Title completed by Burns Henry & Kirksey PC

...

## Exterior & lot

Architectural style Ranch Lot size 15,681.6 sqft Garage 2 (attached) Private pool No

## Community & HOA

Subdivision Haven Oaks Park 2</content>
</result>

<result id="3">
<title>1944 Chestnut St, Harrisburg, PA 17104 | MLS #PADA2064128</title>
<url>https://www.compass.com/homedetails/1944-Chestnut-St-Harrisburg-PA-17104/1LVKJA_pid/</url>
<content>1944 Chestnut St, Harrisburg, PA 17104 | MLS #PADA2064128

1944 Chestnut Street

5 Photos 1/5

Active

$160,000

5 beds 2 baths 2,166 sqft

1944 Chestnut St, Harrisburg, PA 17104

Est: $1,144/mo Get pre-approved

View listing location on map

home_work Single Family Property Type

resize 0.05 acres Lot Size

handyman 1925 Year Built

design_services $74/sq ft Price per sq ft

## Description

Investor Opportunity in Harrisburg! Unlock the potential of this spacious 5-bedroom, 2-bath home offering approximately 2,043 sq. ft. of living space, off-street parking, and plenty of room to create value. The property requires a full renovation and is being sold strictly AS-IS, making it an excellent opportunity for investors, contractors, and experienced rehab buyers. The unfinished basement adds additional potential, with existing plumbing from a previously finished second full bathroom. ... Investor Opportunity in Harrisburg! Unlock the potential of this spacious 5-bedroom, 2-bath home offering approximately 2,043 sq. ft. of living space, off-street parking, and plenty of room to create value. The property requires a full renovation and is being sold strictly AS-IS, making it an excellent opportunity for investors, contractors, and experienced rehab buyers. The unfinished basement adds additional potential, with existing plumbing from a previously finished second full bathroom. The home's generous layout provides plenty of flexibility for a complete renovation, rental investment, or resale project. Conveniently located near public transportation, major roadways, and everyday amenities. Bring your vision and turn this property into a great investment opportunity.

18 days on Market

- Listed by: Elmis Rodriguez 646.824.3024 elmis@serhant.com • SERHANT PENNSYLVANIA LLC

Last updated: 09/12/2026 11:10 AM • Source: BRIGHT, MLS#: PADA2064128

...

## Property Information for 1944 Chestnut Street

Property Details

- Taxes: $3,481 / year
- MLS Type: Residential / Fee Simple
- County: Dauphin County
- Tax ID Number: 09-079-088-000-0000
- Ownership: Fee Simple
- Condo Coop Association: No
- HOA: No
- Structure Type: Detached
- Style: Traditional
- Levels/Stories: 2
- Waterfront: No
- Garage: No
- Subdivision: EAST HARRISBURG
- Subdivision: EAST HARRISBURG (DAUPHIN PA)
- Municipality: CITY OF HARRISBURG
- Central Air: No
- Basement: Yes
- Above Grade Finished SQFT: 2,166.00
- Above Grade Fin SQFT Source: Assessor
- Below Grade Finished SQFT: .00
- Below Grade Fin SQFT Source: Assessor
- Below Grade Unfinished SQFT: .00
- Total Below Grade SQFT: .00
- Total Below Grade SQFT Source: Assessor
- New Construction: No

Building Information

- Stories: 2
- Year Built: 1925
- Lot Size: 0.05 AC / 2,178 SF

...

Utilities

Utilities

- Heating: Yes
- Cooling Type: Window Unit(s)

- Cooling Fuel: Electric
- Heating Type: 90% Forced Air
- Heating Fuel: Natural Gas
- Hot Water: Natural Gas
- Water Source: Public
- Sewer Septic: Public Sewer</content>
</result>

<result id="4">
<title>225 N Clover Lane, Harrisburg, PA, 17112 | MLS PADA2066420 | CapCenter</title>
<url>https://www.capcenter.com/homes/real-estate/225-n-clover-lane-harrisburg-pa-17112</url>
<content># 225 N Clover Lane

Harrisburg, PA, 17112

$219,999

- 3 beds
- 1 bath
- 1,288 sq ft
- 1.69 acres
- 1930 year built

Questions? Call (804) 648-4357 (1-804-648-4357)

## About this home

- Attached garage
- Basement
- Hardwood floors

Bring your vision and explore the possibilities! This 3-bedroom home sits on approximately 1.69 acres 🏞️ of flat, usable land, offering a unique opportunity for homeowners, investors, and entrepreneurs alike. Whether you envision renovating the existing home into your dream property, exploring the possibility of subdivision or future development, or transforming the detached garage into a workshop, studio, or potential business space (subject to zoning and municipal approvals), the opportunities are worth exploring. The property also features an attached garage, detached garage, and plenty of usable outdoor space to bring your ideas to life📍. Looking for a property where you can add value, create something special, and make it your own? This is your opportunity to see the potential and turn your vision into reality. Schedule your showing today‼️

## Location

Google Maps

## Property details

Important details

Status

COMING SOON-BRIGHT

Date listed

11/24/2026

Time on Market

9 hours

Property Type

Single Family Residence

List Price

$219,999

Price/Sq. Ft

$171

Living area

1,288 sq. feet

Lot Size

1.69 acres

Year Built

1930

County

DAUPHIN

Community

NONE AVAILABLE

HOA

No

Interior details

Bathrooms

1 Full

Basement

Walk-Out Access

Heating

Oil, Heat Pump

Cooling

Window Unit(s), Electric

Rooms

3 Bedrooms

Building & lot

...

### Lot Info

Lot Size

1.69 acres

Lot Size (Sq Ft)

73,616 sq ft

Parcel Number

68-024-227-000-0000

...

#

...

High

CENTRAL DAUPHIN

### Utilities

Sewer

Septic Tank

Water

Well

### Neighborhood

Subdivision

NONE AVAILABLE

HOA

No

Zoning

RESIDENTIAL</content>
</result>

<result id="5">
<title>803 S Main St, Harrisburg, AR 72432 — USDA Eligible</title>
<url>https://usdaproperties.com/property/ar/72432/7094966465/</url>
<content># 803 S Main St

Harrisburg, AR 72432

 

$214,000

803 S Main St, Harrisburg, AR
...
Price reduced

📅 Listed 2026-09-05
...
## Property Details

Type
: Single Family
Lot size
: 1.92 acre lot
Price / sq ft
: $161
Stories
: 1
Garage</content>
</result>
---


### Turn 103 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [14188 1st Rd, Plymouth, IN 46563 — USDA Eligible](https://usdaproperties.com/property/in/46563/4811548583/)
2. [87 DENHOLM ROAD, Mifflintown, PA 17059, Listing ID PAJT2013032 - Howard Hanna](https://www.howardhanna.com/property/87-denholm-road-mifflintown-pa-17059-420005588199)
3. [87 Denholm Road, MIFFLINTOWN, PA 17059 (#PAJT2013032) :: Kristin Miller Team of Northrop Realty](https://www.kmteamrealestate.com/homes/87-Denholm-Road/MIFFLINTOWN/PA/17059/183517495/)
4. [14509 Westropp Ave, Cleveland, OH 44110 | MLS# 5255632 | 44 Photos  - Movoto](https://www.movoto.com/cleveland-oh/14509-westropp-ave-cleveland-oh-44110-831_5089627/)
5. [$339,500](https://raecorealty.com/home-search/listings/1228109189166987797-4313-County-Road-32-Street)

Synthesis:
Best current matches: 14188 1st Rd, Plymouth, IN—$250,000, 8.04 acres, full walk-out basement, well/septic [1]. 87 Denholm Rd, Mifflintown, PA—$175,000, 1.36 acres, full basement, well/septic [2][3]. No Missouri or qualifying Ohio listing appears in these results; the Cleveland modular has a full basement but only 0.155 acres and public sewer [4].

Highlights:
<result id="1">
<title>14188 1st Rd, Plymouth, IN 46563 — USDA Eligible</title>
<url>https://usdaproperties.com/property/in/46563/4811548583/</url>
<content>14188 1st Rd, Plymouth, IN 46563 — USDA Eligible

# 14188 1st Rd

Plymouth, IN 46563

 

$250,000

14188 1st Rd, Plymouth, IN

✓ USDA Eligible$0 down payment may be available

📅 Listed 2026-10-26

## Why USDA?

- $0 down payment
- Competitive interest rates
- Low & no-PMI programs
- Flexible credit options

3 Bedrooms 2 Bathrooms 1,188 Sq Ft

## About This Property

This modular home is situated on 8.04 Acres; it offers 3 bedrooms and 2 full bathrooms; there is a full, walk-out basement that could be finished for additional square footage, if desired; the detached garage-workshop is 20 X 40 and is large enough for you to work on those unfinished projects. This is a private and quiet location that has easy access to South Bend, Mishawaka or Elkhart. The property needs some TLC so is being offered as Cash or Conventional financing. Call the professional Realtor of your choice to view this property, it has tremendous potential.

## Price analysis

Asking price$250,000 ▼ $40,536 14.0% below the average estimate Avg. estimated value$290,536

| Source | Estimate | Range | As of |
| --- | --- | --- | --- |
| Quantarium | $302,271 | $238,794–$365,747 | 2026-10-28 |
| Cotality™ | $278,800 | $247,900–$309,800 | 2026-10-05 |

...

## Property Details

Type
: Single Family
Year built
: 2009
Lot size
: 8.04 acre lot
Price / sq ft
: $210
Stories
: 1
Garage
: 2-car
Annual tax
: $3,551
ZIP code
: 46563

...

### Other Rooms

- Total Rooms: 6
- Laundry Level: Main
- Basement Features: Poured Concrete
- Living Room Level: Main
- Basement Description: Full Basement,Walk-Out Basement

### Bathrooms

- Total Bathrooms: 2
- Full Bathrooms: 2

...

### Land Info

- Lot Description: Rural, Partially Wooded, 6-9.999
- Lot Size Acres: 8.04
- Lot Size Dimensions: 8.04 Acres
- Lot Size Square Feet: 350222

...

- Annual Tax Amount: 3514
- Source Listing Status: Cont Accptng Backup Offers
- County: Marshall County

...

### Building and Construction

- Total Square Feet Living: 1188
- Year Built: 2009
- Above Grade Finished Area: 1188
- Below Grade Unfinished Area: 1188
- Building Exterior Type: Vinyl
- Property Age: 17
- Roof: Asphalt
- House Style: One Story
- Total Area Sqft: 2376
- Total Below Grade Area: 1188
- Architectural Style: Ranch

### Utilities

- Sewer: Septic
- Water Source: Well
- Water Well: Private</content>
</result>

<result id="2">
<title>87 DENHOLM ROAD, Mifflintown, PA 17059, Listing ID PAJT2013032 - Howard Hanna</title>
<url>https://www.howardhanna.com/property/87-denholm-road-mifflintown-pa-17059-420005588199</url>
<content># 87 DENHOLM ROAD Mifflintown, PA 17059 

 Pending

 $175,000 Est. Mortgage: $1,107/mo Get Pre-Qualified 

 Pending 

 

beds

3

 baths

2

type

Single Family Home

sq.ft.

1,296

Listing ID

PAJT2013032

 Single Family Home 

Country setting with this 3 bedroom, 2 full bath Modular (NOT a doublewide) home situated on 1.36 acres in Milford Twp! Newer metal roof! Electric BB heat plus Pellet stove in the dining room! Some windows replaced AND all others are there to be installed. 200 AMP service! Garden shed! 10x20 Wood shed. Large 60x40 Steel Hut Garage/outbuilding! 60x40 old pole barn used for storage only. Silo. Old milk house has no roof. Storage sheds. Well and standard septic on site.

## Property Details

school district

Juniata County

architecture

Modular/Pre-Fabricated

taxes

$1,847.00

built

1978

stories

1

Listing ID

PAJT2013032

Garage Size

8

### Interior Features

- Electric heat
- Baseboard heat
- No cooling
- Electric water heater
- Full basement
- Basement laundry

### Exterior Features

- School district: JUNIATA COUNTY
- Garage
- Detached parking
- Detached garage
- Garage spaces: 8
- Frame exterior
- Lot acreage is: 1.36
- Lot sqft: 59241
- Subdivision: NONE AVAILABLE
- Lot number: 045
- Metal roof
- Gravel driveway
- Well water
- Septic system
- Electric Type: 200+ Amp Service
- Building design: House
- Levels in property: One
- Total square feet: 1296
- Total above grade finished sq ft: 1296
- Living square feet: 1296
- For sale
- Tax year: 2026</content>
</result>

<result id="3">
<title>87 Denholm Road, MIFFLINTOWN, PA 17059 (#PAJT2013032) :: Kristin Miller Team of Northrop Realty</title>
<url>https://www.kmteamrealestate.com/homes/87-Denholm-Road/MIFFLINTOWN/PA/17059/183517495/</url>
<content># 87 Denholm Road 

 MIFFLINTOWN, PA 17059 

- $175,000
- STATUS: Active 
- ON SITE: 5 Days 
- ID#: PAJT2013032

 New On Site 5 Days Ago 

 UPDATED: 42 min ago 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

## Description

Country setting with this 3 bedroom, 2 full bath Modular (NOT a doublewide) home situated on 1.36 acres in Milford Twp! Newer metal roof! Electric BB heat plus Pellet stove in the dining room! Some windows replaced AND all others are there to be installed. 200 AMP service! Garden shed! 10x20 Wood shed. Large 60x40 Steel Hut Garage/outbuilding! 60x40 old pole barn used for storage only. Silo. Old milk house has no roof. Storage sheds. Well and standard septic on site.

 $175,000 

- 3

BEDS
- 1.36

ACRES
- 2

BATHS
- 0

1/2 BATHS
- 1,296 

SQFT
- $135

$/SQFT

Neighborhood: None Available 

Built: 1978

Area: Milford Twp (14809) 

### School Ratings & Info

School District: Juniata County

...

Country setting with this 3 bedroom, 2 full bath Modular (NOT a doublewide) home situated on 1.36 acres in Milford Twp! Newer metal roof! Electric BB heat plus Pellet stove in the dining room! Some windows replaced AND all others are there to be installed. 200 AMP service! Garden shed! 10x20 Wood shed. Large 60x40 Steel Hut Garage/outbuilding! 60x40 old pole barn used for storage only. Silo. Old milk house has no roof. Storage sheds. Well and standard septic on site.

- ### Exterior Features

| Architectural Style | Modular/Pre-Fabricated |
| --- | --- |
| Construction Materials | Frame |
| Garage Spaces | 8.00 |

...

- ### Interior Features

| Above Grade Fin SQFT | 1296 |
| --- | --- |
| Basement | Full |
| Basement YN | Yes |
| Cooling | None |
| Exclusions | Kitchen stove Woodstove in steel garage |
| Heating | Baseboard - Electric Pellet Stove |
| Heating YN | Yes |
| Inclusions | Pellet stove in dining room trailer beside pole barn old woodpile behind pole barn |
| Laundry Type | Basement |
| Levels | 1 |
| Main Level Bedrooms | 3 |
| Pets Allowed | No Pet Restrictions |
- ### Property Features

...

| Navigable Water YN | N |
| New

...

| Original MLSNumber | 805578857060 |
| Ownership Interest | Fee Simple |
| Pets Allowed YN | Yes |
| Sale Type | Standard |
| Senior Community YN | No |
| Sewer | On Site Septic |
| Structure Design Type | Detached |
| Tax Annual Amount | 1847.00 |
| Tax Lot | 045 |
| Vacation Rental YN | No |
| Water Source | Well |
| Zoning | RESIDENTIAL |</content>
</result>

<result id="4">
<title>14509 Westropp Ave, Cleveland, OH 44110 | MLS# 5255632 | 44 Photos  - Movoto</title>
<url>https://www.movoto.com/cleveland-oh/14509-westropp-ave-cleveland-oh-44110-831_5089627/</url>
<content># 14509 Westropp Ave, Cleveland, OH 44110

$257,500

- 3

cama
- 2

baño
- 1,494

Sqft ($172/Sqft)

 House for sale hace 5 d 

## About 14509 Westropp Ave

| Property type House | Vecindario North Collinwood | Year built 2025 | HOA fee $0/month | Lot size 6,752 Sqft | Parking 2 garage spaces | Rental estimate $1,148/month |
| --- | --- | --- | --- | --- | --- | --- |

Property description

Welcome to this remarkable custom built modular home in North Collinwood! This ranch style home offers one floor living with three bedrooms, two full baths and a full basement. This home is built to Cleveland Green Building Standards and is highly energy efficient! The charming front porch leads to the inviting open floor plan. Light and bright with neutral decor, the comfortable great room has new LVT flooring, a ceiling fan and recessed lighting. The adjoining kitchen has plenty of gleaming white cabinetry, stainless steel Whirlpool appliances including a refrigerator, dishwasher, gas range, microwave, a casual eating area and breakfast bar perfect for family gatherings. The laundry room is nearby complete with a washer and dryer, a coat closet and side door entry from the new concrete driveway. Three bedrooms include the primary suite with wall to wall carpeting, two walk-in closets and private bath with dual vanities and step-in shower. Two additional bedrooms have soft carpeting, generous closet space and share the hall bathroom with a tub and shower combination. All bedrooms have ceiling fans. The unfinished lower level expands the entire footprint of the house and is ready for future expansion as it is plumbed for a full bath! Outside, the grass is planted and a new concrete driveway leads to the two car garage. Take advantage of the 15 Year 100% Tax Abatement! A Savings of Approximately $500 Per Month!! Ask about buying WITH NO MONEY DOWN!

...

MLS#5255632 • last updated 5 days ago

Movoto checked MLS Now for data 10 minutes ago

| Overview | |
| --- | --- |
| Enfriamiento/AC | Central Air |
| Niveles/Estilo | One, Ranch |
| MLS # | 5255632 |
| SqFt | 1494 |
| Status | Active |
| Lot Size (Acres) | 0.155 |
| Property Tax | 443 |
| New Construction (Y/N) | 1 |
| Condition | New Construction |

| Interior | |
| --- | --- |
| Total # of Bathrooms | 2 |
| # Full Baths | 2 |
| # Bedrooms | 3 |

| Exterior | |
| --- | --- |
| Patio/ Porch | Front Porch |
| Lot Desc | Back Yard |

| Amenities / Utilities | |
| --- | --- |
| Sewer/ Septic | Public Sewer |
| Green Features: Water Conservation | Low-Flow Fixtures |
| Water Source | Public |

...

## Historia de la propiedad for 14509 Westropp Ave 

Listed on Oct 24, 2026 for $257,500

- Oct 2026

 MLS # 5255632
- Oct 24, 2026 Listed

$257,500 
- Oct 2026

 MLS # 5203949
- Oct 19, 2026 Price Change

$257,500 (-0.9%)
- Oct 1, 2026 Price Change

$259,900 (-1.9%)</content>
</result>

<result id="5">
<title>$339,500</title>
<url>https://raecorealty.com/home-search/listings/1228109189166987797-4313-County-Road-32-Street</url>
<content>4 Beds

3 Baths

2,526 sqft

# $339,500

4313 County Road 32 Street, Waterloo IN, 46793

Est. payment: $2,259/mo

Built in2000

Property size2,526 sqft

Property typeManufactured

#### Overview

Active

Updated 2 weeks ago

Here is a 4 bedroom MODULAR home with 2 ½ baths, full basement and a 2 car garage for under $340,000! Located in the country near Waterloo and on a paved road, the 0.9 acre lot is partially wooded and has great rural views. Dekalb schools. A full 1 year warranty included!

...

MLS® ID
202637669

### Interior Features

Bedrooms
4

Bathrooms
3

Cooling
Yes

Heating
Yes

Basement
Yes

### Exterior Features

Lot Size
0.9 Acres

...

Based on information submitted to the MLS GRID as of 10/30/2026. All data is obtained from various sources and may not have been verified by broker or MLS GRID.</content>
</result>
---


### Turn 104 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.reecenichols.com/realestate/details/40541839/2920-pear-street-st-joseph-mo-64503"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm Plymouth IN modular listing status, HOA, construction, clock.","search_term":"14188 1st Rd Plymouth IN 46563 listing Active Contingent modular basement HOA"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm Dayton Old Troy Pike sewer HOA acreage Active.","search_term":"4405 Old Troy Pike Dayton OH 45404 listing septic sewer HOA MLS 962038"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm Mount Gilead listing sewer HOA basement Active Mansfield drive.","search_term":"3964 Township Road 124 Mount Gilead OH 226042059 septic HOA basement"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm Greenbank Fredericksburg still Active and no HOA.","search_term":"316 Greenbank Rd Fredericksburg VA VAST2053474 Active HOA"}
- namespace: cursor
- toolName: WebSearch

### Turn 105 (Function)
[tool_response]
# Content from https://www.reecenichols.com/realestate/details/40541839/2920-pear-street-st-joseph-mo-64503

Page image: https://content.mediastg.net/dyna_images/mls/10313/689858.jpeg?h=1000&d=2026-09-22T06:50:28.6400000

See All 46 Photos

- Virtually Staged Photo
- Virtually Staged Photo
- Virtually Staged Photo
- Virtually Staged Photo
- Virtually Staged Photo

# 2920 Pear Street St Joseph, MO 64503

Single Family · 2 Beds · 1 Full Bath · 2 Half Baths · 1,299 Sq. ft. | 2.00 Acres

$249,990 Pending 

## 2920 Pear Street Overview

Visits:
: 124

Looking for space to work, create, store, or spread out? 2920 Pear Street offers roughly 2 acres in St. Joseph along with a standout 30x40 attached shop featuring 10-foot ceilings, insulation, a half bath, large windows, and a wood-burning stove. The home offers 2 bedrooms, 1 full bath and 1 half bath, original hardwood floors, flexible bonus space, and a full basement with an egress window. Recent updates include HVAC in 2021 and new windows throughout in 2023. Solid block-and-stucco construction helps keep the interior surprisingly quiet, while the acreage and shop create possibilities you simply don't find with a typical in-town property. If you need room for vehicles, tools, hobbies, projects, or just more breathing room, this one deserves a look.

## 2920 Pear Street Facts & Features

- Type Single Family
- Sq. ft. 1,299
- Price/Sq.ft.$192
- Lot 2.00 Acres

## Details

### General

#### Association/HOA

- Association Fee: 0
- Association Fee Frequency: None
- Association: No

#### School Information

- School District: St. Joseph
- Elementary School: Hyde
- Middle Or Junior School: Truman
- High School: Central

#### Building Information

- Year Built: 1935

#### Location/Region

- County Or Parish: Buchanan
- MLS Area Major: 1131 - Buchanan Co SW-N=I-36;S=Co Line;E=I-29;W=M
- Subdivision Name: Other

#### General Information

- Listing Terms: Cash,Conventional
- Ownership: Private
- Parcel Number: 06-8.0-27-002-002-010.000
- Property Sub Type: Single Family Residence
- Property Type: Residential
- Special Listing Conditions: As Is

### Interior

#### Parking Information

- Garage Spaces: 4
- Garage: Yes

#### Beds/Baths

- Bathrooms Full: 1
- Bathrooms Half: 2
- Bathrooms Total: 3
- Bedrooms Total: 2

#### Building Interior

- Above Grade Finished Area: 1299
- Below Grade Finished Area: 0

#### General Information

- Appliances: Cooktop,Refrigerator,Electric Range
- Fireplace Features: Gas,Wood Burning
- Fireplace: Yes
- Fireplaces Total: 2
- Flooring: Laminate,Wood
- Heating: Forced Air
- Living Area: 1299
- Rooms Total: 9

### Exterior

#### Parking Information

- Parking Features: Attached,Garage Door Opener

#### Lot Information

- Lot Size Area: 87120
- Lot Size Square Feet: 87120
- Lot Size Units: Square Feet
- Water Source: Public

#### Building Exterior/Construction

- Construction Materials: Block,Frame
- Patio And Porch Features: Porch
- Roof: Composition

#### General Information

- Other Structures: Shed(s)
- Sewer: Septic Tank

### Room Information

#### Room: Bathroom 1

- Level: First
- Length: 8
- Width: 9

#### Room: Bedroom 2

- Level: First
- Length: 10
- Width: 12

#### Room: Bonus Room

- Level: First
- Length: 10
- Width: 12

#### Room: Dining Room

- Level: First
- Length: 11
- Width: 11

#### Room: Half Bath

- Level: First
- Length: 6
- Width: 6

#### Room: Kitchen

- Level: First
- Length: 9
- Width: 11

#### Room: Living Room

- Level: First
- Length: 24
- Width: 13

- Level: First
- Length: 31
- Width: 40

#### Room: Primary Bedroom

- Level: First
- Length: 11
- Width: 13

## 2920 Pear Street Neighborhood

### Community

#### 64503 (St Joseph) Demographics

40 Median Age

798 Population Density (per sq. mile)

22% College Educated

$47,315 Estimated Median Income

3,233 Estimated Total Home Owners

1,606 Estimated Total Renters

67% / 33% Estimated Owner / Renter Divide

3 Estimated Average Household Size

Community data courtesy of LiveBy, Inc.

### Schools

#### Elementary Schools

Public

Hyde Elementary

- Grades: KG - 05
- Enrollment: 352

#### Middle Schools

Public

Truman Middle

- Grades: 07 - 08
- Enrollment: 486

#### High Schools

Public

Central High

- Grades: 09 - 12
- Enrollment: 1733

School data courtesy of LiveBy, Inc. School ratings are based on a scale of 1-5, with 5 being the highest rating and 1 being the lowest rating.

## 2920 Pear Street Monthly Cost

### $1,264 Estimated Monthly Cost*

## 2920 Pear Street Market Data

### Based on the last 30 days in this zip code

$214,669 Average List Price

$126 Average Price per Square Foot

9 Properties Sold

61 Average Days on Market

47 Properties for Sale

Calculations provided by Reliance Network

## 2920 Pear Street History

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 10/30/2026 Source: Greater Heartland Region MLS | Status Change | Pending | |
| 9/22/2026 Source: Greater Heartland Region MLS | Added to Database | September 22, 2026 | |

 Email Us (clientcare@reecenichols.com) 913.945.3704 (9139453704)

### Turn 106 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [14188 1st Road Plymouth, IN 46563 | MLS 202644200](https://www.pattonhall.com/property-search/detail/51/202644200/14188-1st-road-plymouth-in-46563/)
2. [14188 1st Road, Plymouth, IN 46563 | MLS 202644200 | Listing Information | IRMLS](https://www.reindiana.com/homes-for-sale/14188-1st-Road-Plymouth-IN-46563-441435591)
3. [14188 1st Road, Plymouth, IN 46563 | Carpenter Realtors | Indianapolis, IN](https://www.callcarpenter.com/single-family/irm/202644200/14188-1st-road-plymouth-in-46563)
4. [14188 1st Road, Plymouth, IN 46563](https://mastersonrealtors.com/properties/14188-1st-road-plymouth-in-us-46563-irm202644200)
5. [14188 1st Road, Plymouth, IN 46563 - MLS# 202644200 - Coldwell Banker](https://www.coldwellbanker.com/in/plymouth/14188-1st-rd/lid-P00800000HJTOj09XT5bP9dHudWOvYCyLSiTVpmR)

Synthesis:
14188 1st Road, Plymouth, IN 46563 is a 2009 modular/site-built home listed at $250,000 and currently active contingent/under contract, with backup offers accepted. It has 3 bedrooms, 2 baths, 1,188 finished sq. ft., an unfinished walk-out basement, and an 8.04-acre lot. There is no HOA: monthly HOA is listed as N/A. [1][2][3]

Highlights:
<result id="1">
<title>14188 1st Road Plymouth, IN 46563 | MLS 202644200</title>
<url>https://www.pattonhall.com/property-search/detail/51/202644200/14188-1st-road-plymouth-in-46563/</url>
<content>14188 1st Road Plymouth, IN 46563 | MLS 202644200

 14188 1st Road Plymouth, IN 46563 

 

 

 

 

 

 Virtual Tour Show All 16 Photos 

 For more information on this listing, contact us at: (574) 267-7501 (+15742677501) 

 Active - Contingent / Accepting Backup Offers 

 $250,000 

# 14188 1st Road Plymouth, IN 46563 

 Site-Built Home Property Type 

 3 Beds 

 2 Baths 

 1,188 Sq. Ft. 

 2009 Year Built 

 Marshall County 

View All Property Details

 This modular home is situated on 8.04 Acres; it offers 3 bedrooms and 2 full bathrooms; there is a full, walk-out basement that could be finished for additional square footage, if desired; the detached garage-workshop is 20 X 40 and is large enough for you to work on those unfinished projects. This is a private and quiet location that has easy access to South Bend, Mishawaka or Elkhart. The property needs some TLC so is being offered as Cash or Conventional financing. Call the professional Realtor of your choice to view this property, it has tremendous potential. 

 MLS # 202644200 Monthly HOA N/A On Site 26 Days Last Updated 10/29/2026 

## Contact Agent 

 

### Patton Hall 

(574) 267-7501 (+15742677501)

Listing provided courtesy of Jim Masterson, Masterson & Assoc., Inc. (574-286-8602).

## Property Details

### Community Information 

 Address 14188 1st Road, Plymouth, IN 46563 County Marshall City Plymouth Township North Zip Code 46563 

### School Information 

 School System Union-North United School Corp. High School Laville Jr/Sr Middle School Laville Jr/Sr Elementary School Laville 

### Architecture 

 Bedrooms 3 

 Bathrooms 2 

 Year Built 2009 

 Stories 1 

 Style One Story 

 Full Baths 2 Main 

 Above Grade Bedrooms 3 

 Roof Asphalt 

 Basement Full Basement, Walk-Out Basement 

 Basement Material Poured Concrete 

 Garage Detached (20'x40') 

### Features / Amenities 

 Sale Includes Dishwasher, Water Heater Electric 

 Amenities Ceiling Fan(s), Countertops-Laminate 

 Exterior Vinyl 

 Heating Gas, Forced Air 

 Cooling Central Air 

 Total Rooms 6 

### Square Footage Finished Sq. Ft. 

 Above Grade 1188 Total 1188 

### Square Footage Unfinished Sq. Ft. 

 Below Grade 1188 Total 1188 

### Property Features 

 Lot Size 8.04 Acres 

 Lot Dimensions 8.04 Acres 

 Lot Description Partially Wooded, 6-9.999 

 Location Rural 

 Outbuilding 1 Shed (10'x10') 

 Water Well 

 Well Type Private 

 Well Size 4 Inches 

 Sewer Septic 

 Directions From Highway 6 go north on Oak Road, then turn west on 1st Road to sign. 

### Tax and Financial Info 

 Annual Taxes $3, 514 Year Taxes Payable 25-26 Proposed Financing Cash, Conventional</content>
</result>

<result id="2">
<title>14188 1st Road, Plymouth, IN 46563 | MLS 202644200 | Listing Information | IRMLS</title>
<url>https://www.reindiana.com/homes-for-sale/14188-1st-Road-Plymouth-IN-46563-441435591</url>
<content>14188 1st Road, Plymouth, IN 46563 | MLS 202644200 | Listing Information | IRMLS 

 Contingent $250,000 

# 14188 1st Road Plymouth, IN 46563 

 Single Family Residential

 3 Beds 

 2 Baths 

 2,376 Sq. Ft. 

 8.04 Acre Lot

See All 16 Photos

 Courtesy: Jim Masterson - MASTERSON & ASSOC., INC., Cell: 574-286-8602 

#### Description for 14188 1st Road Plymouth, IN 46563 

This modular home is situated on 8.04 Acres; it offers 3 bedrooms and 2 full bathrooms; there is a full, walk-out basement that could be finished for additional square footage, if desired; the detached garage-workshop is 20 X 40 and is large enough for you to work on those unfinished projects. This is a private and quiet location that has easy access to South Bend, Mishawaka or Elkhart. The property needs some TLC so is being offered as Cash or Conventional financing. Call the professional Realtor of your choice to view this property, it has tremendous potential.

#### Property Details 

 MLS# 202644200 Property Type Single Family, Ranch Bedrooms 3 Bathrooms 2 Full Year Built 2009 County Marshall

...

Basement
: Full, Walk-Out Access</content>
</result>

<result id="3">
<title>14188 1st Road, Plymouth, IN 46563 | Carpenter Realtors | Indianapolis, IN</title>
<url>https://www.callcarpenter.com/single-family/irm/202644200/14188-1st-road-plymouth-in-46563</url>
<content># 14188 1st Road, Plymouth, IN 46563

## $250,000

- Open House
- New Listing
- Coming Soon
- Price Reduced
- Sold
- Leased
- Virtual Tour

- 3 Bedroom Beds
- 2 Bathroom Baths
- 2,376 Sqft
- 0 Acres
- Single Family Type
- Active Under Contract Status
- 202644200 MLS#

### Virtual Tours

- 

### Property Description 

 This modular home is situated on 8.04 Acres; it offers 3 bedrooms and 2 full bathrooms; there is a full, walk-out basement that could be finished for additional square footage, if desired; the detached garage-workshop is 20 X 40 and is large enough for you to work on those unfinished projects. This is a private and quiet location that has easy access to South Bend, Mishawaka or Elkhart. The property needs some TLC so is being offered as Cash or Conventional financing. Call the professional Realtor of your choice to view this property, it has tremendous potential. 

Listing Agent: Jim Masterson | Cell: 574-286-8602

 Listing Courtesy of MASTERSON & ASSOC., INC.

...

### Facts & Features

- MLS #: 202644200
- Status: Active Under Contract
- Type: Single Family
- Sub Type: Site-Built Home
- Year Built: 2009
- Style: One Story
- Price: $250,000
- Acres: 8.04
- County: Marshall
- Subdivision: None
- Bedrooms: 3
- Bathrooms: 2
- Full Baths: 2
- Total SqFt: 2,376

### Amenities

- Amenities: Ceiling Fan(s), Countertops-Laminate
- # of Garages: 2

### Interior

- Heating: Gas, Forced Air
- Cooling: Central Air
- Basement: Yes

...

### Additional Information

- Date Listed: 10/26/2026
- HOA Fees Freq.: Not Applicable

### Tax Information

- Tax: $3,514</content>
</result>

<result id="4">
<title>14188 1st Road, Plymouth, IN 46563</title>
<url>https://mastersonrealtors.com/properties/14188-1st-road-plymouth-in-us-46563-irm202644200</url>
<content>### $250,000

# 14188 1st Road, Plymouth, IN 46563

- Bedrooms #### 3
- Bathrooms #### 2
- Sq.Ft. #### 1,188

...

## Property Description

This modular home is situated on 8.04 Acres; it offers 3 bedrooms and 2 full bathrooms; there is a full, walk-out basement that could be finished for additional square footage, if desired; the detached garage-workshop is 20 X 40 and is large enough for you to work on those unfinished projects. This is a private and quiet location that has easy access to South Bend, Mishawaka or Elkhart. The property needs some TLC so is being offered as Cash or Conventional financing. Call the professional Realtor of your choice to view this property, it has tremendous potential.

## Overview

#### Basic Information

Property Status

Active Under Contract

Lot Size

8.04 Acres

MLS ID

202644200

Property Type

Residential

Year Built

2009

...

#### Financial

Sales Price

$250,000

Real Estate Tax

$3,514/yr</content>
</result>

<result id="5">
<title>14188 1st Road, Plymouth, IN 46563 - MLS# 202644200 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/in/plymouth/14188-1st-rd/lid-P00800000HJTOj09XT5bP9dHudWOvYCyLSiTVpmR</url>
<content>14188 1st Road, 

Plymouth, IN 46563

# $250,000

# 3

Beds

# 2

Baths

# 1,188

Sq Ft

# Single Family

Virtual Tour

Pending

Listed by

Jim Masterson, Cell: 574-286-8602

Masterson & Assoc., Inc.

Last updated:

November 6, 2026, 10:19 AM

MLS#

202644200

Source:

Indiana Regional MLS

...

This modular home is situated on 8.04 Acres; it offers 3 bedrooms and 2 full bathrooms; there is a full, walk-out basement that could be finished for additional square footage, if desired; the detached garage-workshop is 20 X 40 and is large enough for you to work on those unfinished projects.</content>
</result>
---


### Turn 107 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [4405 Old Troy Pike, Dayton, OH 45404 | MLS #962038](https://www.compass.com/homedetails/4405-Old-Troy-Pike-Dayton-OH-45404/288RVU_pid/)
2. [4405 Old Troy Pike, Dayton, OH 45404 | MLS #962038 | Zillow](https://www.zillow.com/homedetails/4405-Old-Troy-Pike-Dayton-OH-45404/34986823_zpid/)
3. [Sewer Maintenance | Dayton, OH](https://daytonohio.gov/823/Sewer-Maintenance)
4. [CHAPTER 52. - SEWER CONSTRUCTION AND USE; WASTEWATER DISCHARGES | Code of Ordinances | Dayton, OH | Municode Library](https://library.municode.com/oh/dayton/codes/code_of_ordinances?nodeId=TITVPUUT_CH52SECOUSWADI_S52.10ADENRE)
5. [4405 Old Troy Pike, Dayton, OH 45404 - MLS# 962038 - Coldwell Banker](https://www.coldwellbanker.com/oh/dayton/4405-old-troy-pike/lid-P00800000HCjlZZAtevjp2tlFXOPBDojmlKIEopY)

Synthesis:
4405 Old Troy Pike has no HOA/association fees [1][2]. The listing does not state whether it is on city sewer or septic; confirm with the seller or Dayton Sewer Maintenance (937-333-4915) [3]. If a public sewer is available within 200 feet, Dayton law requires connection and removal of a septic system [4].

Highlights:
<result id="1">
<title>4405 Old Troy Pike, Dayton, OH 45404 | MLS #962038</title>
<url>https://www.compass.com/homedetails/4405-Old-Troy-Pike-Dayton-OH-45404/288RVU_pid/</url>
<content>4405 Old Troy Pike, Dayton, OH 45404 | MLS #962038

4405 Old Troy Pike

Dayton, OH 45404

$200,000

Price

3

Beds

2 Baths

1,904 Sq. Ft. $105 / Sq. Ft.

1,904 Sq. Ft.

$105 per Sq. Ft.

## Description

Bring your vision and unlock the potential of this hard-to-find brick ranch on 1.703 acres! Offering 1,904 square feet of living space, this home features 3 bedrooms, 2 full baths, a full basement, and an attached 3-car garage. Originally designed as a 4-bedroom home, one bedroom was incorporated into the primary suite, creating an expansive owner's retreat. Outside, you'll find a fenced backyard, covered front porch, rear deck, and plenty of room to enjoy the privacy and space that acreage living... Bring your vision and unlock the potential of this hard-to-find brick ranch on 1.703 acres! Offering 1,904 square feet of living space, this home features 3 bedrooms, 2 full baths, a full basement, and an attached 3-car garage. Originally designed as a 4-bedroom home, one bedroom was incorporated into the primary suite, creating an expansive owner's retreat. Outside, you'll find a fenced backyard, covered front porch, rear deck, and plenty of room to enjoy the privacy and space that acreage living provides. Several major updates have already been completed, including updated windows, newer furnace, central air, water heater, and glass block basement windows. The home is ready for cosmetic improvements and presents an excellent opportunity for buyers looking to add value through renovations. Whether you're searching for a personal residence, investment property, or your next project, the combination of acreage, square footage, and recent mechanical updates makes this a property worth seeing. Selling as-is. Cash or rehab loan.

1. Listed by Samuel T Miller • Brokerage DRE #2013004119 • Howard Hanna Real Estate Serv

P: (614)-289-8799 C: (614)-289-8799 SAMMILLER63@GMAIL.COM

## Property Details for 4405 Old Troy Pike

Architectural Style

Ranch

Subdivision Name

Mrs

Zoning

Residential

Zoning Description

Residential

LISTING UPDATED: 07/08/2026 02:01 PM

## Property Details for 4405 Old Troy Pike

| Status | Active |
| --- | --- |
| MLS # | 962038 |
| Days on Market | 21 |
| Taxes | - |
| HOA Fees | - |
| Condo/Co-op Fees | - |
| Property Type | Single Family |
| MLS Type | Residential / Single Family Residence |
| Year Built | 1970 |
| Lot Size | 1.70 AC / 74,183 SF |
| County | Montgomery County |

## Location

Listing Courtesy of Howard Hanna Real Estate Serv

## Building Information for 4405 Old Troy Pike

...

Location and General Information

- Carrier Route: C061
- Latitude: 39.817797

- Longitude: -84.146703

Taxes and HOA

- Association: No
- Parcel Number: I39-00802-0018

...

Parking

- Garage Spaces: 3.0

...

## Property History for 4405 Old Troy Pike

| Date | Event & Source | Price | Appreciation |
| --- | --- | --- | --- |
| Jun 18, 2026 | Listed (Active) Dayton REALTORS #962038 | $200,000 | — |

...

## Public Records for 4405 Old Troy Pike

Taxable Value Land$17,360 Additions$60,600 Total$77,960 Tax Record 2024$3,853 ($321 / month)</content>
</result>

<result id="2">
<title>4405 Old Troy Pike, Dayton, OH 45404 | MLS #962038 | Zillow</title>
<url>https://www.zillow.com/homedetails/4405-Old-Troy-Pike-Dayton-OH-45404/34986823_zpid/</url>
<content>4405 Old Troy Pike, Dayton, OH 45404 | MLS #962038 | Zillow

For sale

$185,000

# 4405 Old Troy Pike, Dayton, OH 45404

3 beds

2 baths

1,904 sqft

Est.:

$1,521/mo

Single Family Residence Built in 1970 1.7 Acres Lot $178,300 Zestimate ® $97/sqft $-- HOA

## What's special

Brick ranch Newer furnace Rear deck Covered front porch Fenced backyard Full basement Water heater

...

### Payment breakdown

Explore the cost of this home by adjusting the details. Changes won't be saved.

- Principal & interest

$1,547
- Mortgage insurance

$0
- Property taxes

$170
- Home insurance

$105
- HOA fees

$0
- Utilities

Not included

All calculations are estimates and provided by Zillow, Inc. for informational purposes only. Actual amounts may vary.</content>
</result>

<result id="3">
<title>Sewer Maintenance | Dayton, OH</title>
<url>https://daytonohio.gov/823/Sewer-Maintenance</url>
<content># Sewer Maintenance 

## ABOUT

The Sewer Maintenance Bureau operates and maintains a separate wastewater collection system (WWCS) and separate storm sewer system (MS4) within the corporate limits of the City of Dayton.

The WWCS is comprised of a network of gravity sewers and pumping stations that convey wastewater to an advanced wastewater treatment plant operated by the Division of Water Reclamation.

The MS4 is comprised of a gravity piping system and pumping stations that convey storm water runoff to rivers, streams and waterways during rain events.

The Sewer Maintenance Bureau also operates a series of flood control pumping stations and flood control valves/gates constructed as part a levee system along the major river corridors that run through Dayton.</content>
</result>

<result id="4">
<title>CHAPTER 52. - SEWER CONSTRUCTION AND USE; WASTEWATER DISCHARGES | Code of Ordinances | Dayton, OH | Municode Library</title>
<url>https://library.municode.com/oh/dayton/codes/code_of_ordinances?nodeId=TITVPUUT_CH52SECOUSWADI_S52.10ADENRE</url>
<content>Septic tank waste. Any domestic and/or residential sewage from holding tanks such as vessels, chemical toilets, campers, trailers, and septic tanks.

...

- Sec. 52.02. - Sanitary sewer connections.

Document actions menu

...

I. 

 Sewer Main Extension. To have a sanitary sewer extended in the City of Dayton, the applicant shall contact the Division of Water Engineering for current costs and procedures. Submittal/approval of plans, securing permits, and payment of applicable fees are required prior to any service work being started. To have a connection made in an available sewer, contact a licensed plumber. The plumber shall then contact the Division of Sewer Maintenance for current costs and procedures. Certain portions of building sewer lateral installations are performed by the city and billed to the licensed plumber or excavator. 

 II. 

 Connection to Sanitary Sewer Required. 

 (A) 

 Except as provided in this chapter, no person shall construct or maintain any privy, privy vault, septic tank, cesspool, or other facility intended or used for the disposal of wastewater. 

 (B) 

 The owner of any house, building, or property that is used for human occupancy, employment, recreation, or other purposes, and abutting on any street, alley, right-of-way, or easement in which there is or may be located a sanitary sewer connected to the treatment facility of the city, is required at the owner's expense to install suitable toilet facilities therein, and to connect such facilities by means of a building sewer (lateral) directly to the sanitary sewer in accordance with the provisions of this chapter, within 90 days after official notice to do so, provided that the proper sanitary sewer is within 200 feet of the property line. The owner is responsible for maintenance of the building sewer (lateral) to the point of connection with the publicly-owned sanitary sewer. This section shall not apply to any person served by a privately constructed, owned, operated, and maintained sanitary sewer and wastewater treatment facility that discharges directly to an outlet in accordance with the provisions of this chapter and applicable local, state, and federal laws. 

 (C) 

 This section shall not apply to any private system that discharges to wastewater facilities of the city or that discharges directly to a natural outlet by authority of a separate NPDES permit and in compliance with applicable local, state, and federal laws. 

 (D) 

 At such time as a sanitary sewer becomes available as defined above, to a property served by a private wastewater disposal system, a direct connection shall be made to the sanitary sewer within 90 days after official notice to do so, and any septic tanks, cesspools, and similar wastewater disposal facilities shall be emptied and filled with suitable material. 

 III. 

 Connection Approvals. 

 (A) 

 No person shall uncover, make any connections with or opening into, use, alter, or disturb any sanitary sewer or a storm sewer without first obtaining written approval from the Department of Building Services or Department of Water, as appropriate.

...

There may be four types of connections to the city's wastewater facilities: Residential, Commercial, Governmental, and Industrial.

...

Connection Costs. The costs and expenses incidental to the building sewer installation and connection to the city's wastewater facilities shall be borne by the owner.

...

Separate Connections Required. A separate and independent building sewer shall be provided for every building separately owned.

...

(8) 

 Trucked or hauled pollutants, including septage and industrial waste, unless authorized by the Director, and at discharge points designated by the Director;

...

No person shall access the wastewater facilities for any activity including discharge of hauled septic, industrial, or other wastes except at locations and at times</content>
</result>

<result id="5">
<title>4405 Old Troy Pike, Dayton, OH 45404 - MLS# 962038 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/oh/dayton/4405-old-troy-pike/lid-P00800000HCjlZZAtevjp2tlFXOPBDojmlKIEopY</url>
<content>4405 Old Troy Pike, Dayton, OH 45404 - MLS# 962038 - Coldwell Banker

See 55 photos

4405 Old Troy Pike, 

Dayton, OH 45404

# $185,000

# 3

Beds

# 2

Baths

# 1,904

Sq Ft

# Single Family

Active

Listed by

Samuel T Miller

Howard Hanna Real Estate Serv

937-890-8688

Last updated:

October 31, 2026, 09:31 PM

MLS#

Source:

OH DABR

# About This Home

4405 Old Troy Pike

Bring your vision and unlock the potential of this hard-to-find brick ranch on 1.703 acres! Offering 1,904 square feet of living space, this home features 3 bedrooms, 2 full baths, a full basement, and an attached 3-car garage. Originally designed as a 4-bedroom home, one bedroom was incorporated into the primary suite, creating an expansive owner's retreat. Outside, you'll find a fenced backyard, covered front porch, rear deck, and plenty of room to enjoy the privacy and space that acreage living provides. Several major updates have already been completed, including updated windows, newer furnace, central air, water heater, and glass block basement windows. The home is ready for cosmetic improvements and presents an excellent opportunity for buyers looking to add value through renovations. Whether you're searching for a personal residence, investment property, or your next project, the combination of acreage, square footage, and recent mechanical updates makes this a property worth seeing. Selling as-is. Cash or rehab loan.

...

Built in 1970

Subdivision & Development:

Mrs</content>
</result>
---

Title: CHAPTER 52. - SEWER CONSTRUCTION AND USE; WASTEWATER DISCHARGES | Code of Ordinances | Dayton, OH | Municode Library
URL: https://library.municode.com/oh/dayton/codes/code_of_ordinances?nodeId=TITVPUUT_CH52SECOUSWADI_S52.10ADENRE
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\433b7d97-04d3-4592-9508-b8e15e6b9c9d.txt
Size: 173.6 KB, 2505 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---


### Turn 108 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [3964 Township Rd 124, Mount Gilead, OH 43338 - MLS 226042059 - Coldwell Banker](https://www.coldwellbankerhomes.com/oh/mount-gilead/3964-township-rd-124/pid_74625700/)
2. [3964 Township Rd 124, Mount Gilead, OH 43338 | MLS 226042059 | Listing Information | Berkshire Hathaway HomeServices Professional Realty | Berkshire Hathaway HomeServices Professional Realty](https://global.bhhs.com/homes-for-sale/3964-Township-Rd-124-Mount-Gilead-OH-43338-441930501)
3. [Morrow County, OH: Limited Building Permits | Zoning & Septic](https://boltholeindex.com/state/oh/morrow/)
4. [3964 Township Rd 124, Mt Gilead, OH 43338 - For Sale](https://www.beycome.com/3964-Township-Road-124-Mt-Gilead-OH-43338-9508/BEYC17141517)
5. [3964 Township Rd 124, Mount Gilead, OH 43338 (MLS #226042059) :: eXp Realty | Coombs Home Group](https://www.ohiopropertypros.co/homes/3964-Township-Rd-124/Mount-Gilead/OH/43338/183481318/)

Synthesis:
3964 Township Rd 124 has a private septic system and spring water, no HOA, and a partial basement. [1][2] For septic records or a system inspection/permit inquiry, contact the Morrow County Health District at 419-947-1545, 480 Douglas St., Mount Gilead. [3]

Highlights:
<result id="1">
<title>3964 Township Rd 124, Mount Gilead, OH 43338 - MLS 226042059 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/oh/mount-gilead/3964-township-rd-124/pid_74625700/</url>
<content># 3964 Township Rd 124 Mount Gilead, OH 43338

 $239,900 

- For Sale
- Active
- Single Family
- 3 Beds
- 2 Full Baths
- 2,326 Sq. Ft.
- 2.01 Acres

Now with better price, 2,326 sq ft on 2 acres at $103/sq ft. 3 beds, 2 full baths, built 1991, on a quiet township road outside Mount Gilead. Vaulted knotty-pine great room, eat-in oak kitchen with a brick-faced island, butcher block and newer stainless fridge and gas range, whirlpool tub, upper-level extra space, partial basement, central air, no HOA. Priced for the work it needs: a roof repair over the kitchen wing and the great room floor were started and never finished. All of the necessary roofing and flooring materials are already on site and convey with the sale. The great room also needs its drywall finished. Spring water and septic. Sold as-is. The home next door on 5 acres sold for $315,000 in October. Do the work and keep the equity.

## Full Property Details for 3964 Township Rd 124

### General

- Price: $239,900
- Taxes: $3,787 (2025)
- Status: Active
- Type: Single Family
- Source: Columbus_N_Greater_Ohio
- MLS ID: 226042059
- Updated: 11/11/2026
- Added to Site: 23 day(s) ago

...

### Location

- County: Morrow
- Township: Lincoln
- Driving Directions: From Mount Gilead, head north on North Main Street, then turn east onto Township Road 124 and continue to 3964 Township Road 124, Mount Gilead, OH 43338.

### School Information

- School District: MT GILEAD EVSD 5903 MOR CO.

### Heating & Cooling

- Central air: Yes
- Air Conditioning: Yes
- Cooling Type: Central Air

### Utilities

- Sewer: Private Sewer
- Water: Public

### Structural Information

- Architectural Style: Traditional, Farmhouse
- Basement: Yes
- Basement Desc.: Partial
- Square Feet: 2,326
- Sq. Ft. Source: Owner
- Living Area: 2,326 Sq. Ft.
- Finished Total: 2,326 Sq. Ft.
- Year Built: 1991

### Lot Features

- Lot Size (Acres): 2.01
- Lot Size (Sq. Ft.): 87,555.6</content>
</result>

<result id="2">
<title>3964 Township Rd 124, Mount Gilead, OH 43338 | MLS 226042059 | Listing Information | Berkshire Hathaway HomeServices Professional Realty | Berkshire Hathaway HomeServices Professional Realty</title>
<url>https://global.bhhs.com/homes-for-sale/3964-Township-Rd-124-Mount-Gilead-OH-43338-441930501</url>
<content># 3964 Township Rd 124 Mount Gilead, OH 43338 

 Single Family Residential

...

#### Description for 3964 Township Rd 124 Mount Gilead, OH 43338 

Now with better price, 2,326 sq ft on 2 acres at $103/sq ft. 3 beds, 2 full baths, built 1991, on a quiet township road outside Mount Gilead. Vaulted knotty-pine great room, eat-in oak kitchen with a brick-faced island, butcher block and newer stainless fridge and gas range, whirlpool tub, upper-level extra space, partial basement, central air, no HOA. Priced for the work it needs: a roof repair over the kitchen wing and the great room floor were started and never finished. All of the necessary roofing and flooring materials are already on site and convey with the sale. The great room also needs its drywall finished. Spring water and septic. Sold as-is. The home next door on 5 acres sold for $315,000 in October. Do the work and keep the equity.

#### Property Details 

 MLS# 226042059 Property Type Single Family, Farmhouse, Traditional Bedrooms 3 County Morrow Bathrooms 2 Full Year Built 1991 

 Lot Size 2.01 Acres 

 Water Public Water Sewer Private Sewer 

 Living Area 2,326 Sq. Ft. 

School Information

 District MT GILEAD EVSD 5903 MOR CO. 

 Bathrooms 

 Full Baths: 2 Bathrooms Total: 2

 Interior Features 

Cooling
: Central Air

Heating
: Gas Heat. .

Common Walls
: No Common Walls

Basement
: Partial

Additional Interior Features
: Master Downstairs

 Exterior / Lot Features 

Parking
: No Garage.</content>
</result>

<result id="3">
<title>Morrow County, OH: Limited Building Permits | Zoning & Septic</title>
<url>https://boltholeindex.com/state/oh/morrow/</url>
<content>> Morrow County has no certified building department, but zoning permits vary by township. Septic permits stay with the county Health District.

...

Morrow County, Ohio has no state-certified building department, and the Ohio residential building code is not currently enforced within the county 1. A zoning permit is still generally required in the townships covered by county zoning, while other townships and villages control their own zoning 1, 2. Septic permits for household systems throughout Morrow County stay with the Morrow County Health District 3.

...

Septic permit

Required from the Morrow County Health District for new, replacement and altered systems 3

...

## How do septic permits work in Morrow County?

The Morrow County Health District regulates household sewage treatment systems serving one-, two- and three-family dwellings throughout Morrow County.

The Morrow County Health District regulates household sewage treatment systems serving one-, two- and three-family dwellings throughout Morrow County 3. The district issues septic permits for new, replacement and altered systems and inspects installation, operation and maintenance 3.

For a vacant parcel that needs a home sewage system, obtain a soil evaluation and system design, then submit those forms with the site-review application and fee before building; the district contacts you to schedule the appointment once everything has arrived 3. The county's soils almost never rate as unlimited for a conventional septic drain field, so expect a site evaluation and possibly an engineered system, and treat feasibility as early due diligence 7. The Health District also evaluates proposed lot splits for sewage suitability 3. A private well requires a board-of-health permit before construction, alteration or sealing, subject to the state rule's exceptions 8.

...

- Septic permitRequired New, replacement, and alteration sewage treatment systems. The Health District evaluates proposed sites and issues the applicable permit. Vacant properties requiring a home sewage disposal system receive site review before building. The site review requires soil evaluation and system design

...

- Septic inspectionLimited Installation, operation, and maintenance of sewage treatment systems serving one-, two-, and three-family dwellings. The Board of Health inspects installation, operation, and maintenance of sewage treatment systems.</content>
</result>

<result id="4">
<title>3964 Township Rd 124, Mt Gilead, OH 43338 - For Sale</title>
<url>https://www.beycome.com/3964-Township-Road-124-Mt-Gilead-OH-43338-9508/BEYC17141517</url>
<content># 3964 Township Rd 124, Mt Gilead, OH 43338

 3 bds| 2 bth| 2,326 sqft 

Facts & features

 House Property type 23 days on Beycome 1991 Year built $103 Price/Sqft. 87,556 sqft Lot size 

## Why you’ll love it

- Vaulted ceilings
- Butcher block counters
- Bonus room
- Basement
- No HOA

Now with better price, 2,326 sq ft on 2 acres at $103/sq ft. 3 beds, 2 full baths, built 1991, on a quiet township road outside Mount Gilead. Vaulted knotty-pine great room, eat-in oak kitchen with a brick-faced island, butcher block and newer stainless fridge and gas range, whirlpool tub, upper-level extra space, partial basement, central air, no HOA. Priced for the work it needs: a roof repair over the kitchen wing and the great room floor were started and never finished. All of the necessary roofing and flooring materials are already on site and convey with the sale. The great room also needs its drywall finished. Spring water and septic. Sold as-is. The home next door on 5 acres sold for $315,000 in October. Do the work and keep the equity.

...

Source: Beycome, MLS#: 17141517 

Based on info available as of Nov 28, 2026 at 10:25 AM EST.</content>
</result>

<result id="5">
<title>3964 Township Rd 124, Mount Gilead, OH 43338 (MLS #226042059) :: eXp Realty | Coombs Home Group</title>
<url>https://www.ohiopropertypros.co/homes/3964-Township-Rd-124/Mount-Gilead/OH/43338/183481318/</url>
<content># 3964 Township Rd 124 

 Mount Gilead, OH 43338 

- $239,900
- STATUS: Active 
- ON SITE: 23 Days 
- MLS #: 226042059

 UPDATED: 30 min ago 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

## Description

Now with better price, 2,326 sq ft on 2 acres at $103/sq ft. 3 beds, 2 full baths, built 1991, on a quiet township road outside Mount Gilead. Vaulted knotty-pine great room, eat-in oak kitchen with a brick-faced island, butcher block and newer stainless fridge and gas range, whirlpool tub, upper-level extra space, partial basement, central air, no HOA. Priced for the work it needs: a roof repair over the kitchen wing and the great room floor were started and never finished. All of the necessary roofing and flooring materials are already on site and convey with the sale. The great room also needs its drywall finished. Spring water and septic. Sold as-is. The home next door on 5 acres sold for $315,000 in October. Do the work and keep the equity.

...

Now with better price, 2,326 sq ft on 2 acres at $103/sq ft. 3 beds, 2 full baths, built 1991, on a quiet township road outside Mount Gilead. Vaulted knotty-pine great room, eat-in oak kitchen with a brick-faced island, butcher block and newer stainless fridge and gas range, whirlpool tub, upper-level extra space, partial basement, central air, no HOA. Priced for the work it needs: a roof repair over the kitchen wing and the great room floor were started and never finished. All of the necessary roofing and flooring materials are already on site and convey with the sale. The great room also needs its drywall finished. Spring water and septic. Sold as-is. The home next door on 5 acres sold for $315,000 in October. Do the work and keep the equity.

...

- ### Interior Features

| 1st Floor Primary Suite | Yes |
| --- | --- |
| Basement | Partial |
| Basement YN | Yes |
| Building Area Total | 2326 |
| Cooling | Central Air |
| Cooling YN | Yes |
| Fireplace Features | [] |
| Flooring | [] |
| Heating | [] |
| Interior Features | [] |
| Laundry Features | [] |
| Levels | One |
| Main Level Bedrooms | 0 |
| Window Features | [] |
- ### Property Features

| Association Amenities | [] |
| --- | --- |
| Association Fee Includes | [] |
| Association YN | No |
| Auction Online Bidding | No |
| Green Energy Efficient | [] |
| Listing Terms | Other VA FHA |
| Manufactured Housing | No |
| New Construction YN | No |
| Other Structures | [] |
| Possible Use | [] |
| Property Sub Type | Single Family Residence |
| Security Features | [] |
| Sewer | Private Sewer |
| Special Listing Conditions | [] |
| Tax Annual Amount | 3787 |
| Tax Year | 2025 |
| Water Source | Public |

...

### Listing History

| Date | Days Ago | Event | New Price |
| --- | --- | --- | --- |
| Nov 11, 2026 | 18 days ago | Price Reduced : $-55,100 (-18.68%) | $239,900 |
| Nov 5, 2026 | 24 days ago | New on market | $295,000 |

...

Association Amenities [] Association Fee Includes [] Association YN No Auction Online Bidding No</content>
</result>
---

Title: Morrow County, OH: Limited Building Permits | Zoning & Septic
URL: https://boltholeindex.com/state/oh/morrow/
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\435c6a03-1147-46ee-b5bd-011638f8bb03.txt
Size: 54.2 KB, 464 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---


### Turn 109 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [316 Greenbank Rd, Fredericksburg, VA 22406 | MLS #VAST2053474 | Zillow](https://www.zillow.com/homedetails/316-Greenbank-Rd-Fredericksburg-VA-22406/12637916_zpid/)
2. [316 Greenbank Road, Fredericksburg, VA 22406 | MLS# VAST2053474 | Mable](https://www.mable.homes/listing/316-greenbank-road-fredericksburg-va-22406-VAST2053474)
3. [316 Greenbank Rd Fredericksburg, VA 22406 | MLS VAST2053474](https://www.gthomefinder.com/property-search/detail/42/VAST2053474/316-greenbank-rd-fredericksburg-va-22406/)
4. [316 Greenbank Rd, Fredericksburg, VA 22406 - MLS VAST2053474 - Coldwell Banker](https://www.coldwellbankerhomes.com/va/fredericksburg-stafford-county/316-greenbank-rd/pid_73328150/)
5. [316 Greenbank Rd, Fredericksburg, VA 22406 | Dell Residential](https://dellresidential.com/home/316-greenbank-rd-fredericksburg-va-22406-1813d004)

Synthesis:
No. 316 Greenbank Rd, Fredericksburg, VA 22406 (MLS VAST2053474) is listed as active with no HOA/association and no HOA fees. [1][2][3]

Highlights:
<result id="1">
<title>316 Greenbank Rd, Fredericksburg, VA 22406 | MLS #VAST2053474 | Zillow</title>
<url>https://www.zillow.com/homedetails/316-Greenbank-Rd-Fredericksburg-VA-22406/12637916_zpid/</url>
<content># 316 Greenbank Rd, Fredericksburg, VA 22406

2 beds

1 baths

1,404 sqft

...

Single Family Residence Built in 1967 1.02 Acres Lot $233,400 Zestimate ® $167/sqft $-- HOA

...

## Monthly payment

...

### Payment breakdown

Explore the cost of this home by adjusting the details. Changes won't be saved.

- Principal & interest

$1,547
- Mortgage insurance

$0
- Property taxes

$170
- Home insurance

$105
- HOA fees

$0
- Utilities

Not included</content>
</result>

<result id="2">
<title>316 Greenbank Road, Fredericksburg, VA 22406 | MLS# VAST2053474 | Mable</title>
<url>https://www.mable.homes/listing/316-greenbank-road-fredericksburg-va-22406-VAST2053474</url>
<content>316 Greenbank Road, Fredericksburg, VA 22406 | MLS# VAST2053474 | Mable

for sale

...

$235,000

# 316 Greenbank Road, Fredericksburg, VA 22406

2 beds

1 baths

1,404 sqft

1967 built

## Overview

Back on the market great investment opportunity with this 3-bedroom, 1-bathroom detached home on 1.02-acre lot, this property offers ample space for expansion or development. Septic tank plans available. The unfinished basement provides additional potential for creating extra living space or rental units, enhancing cash flow possibilities. Great location close to lake Mooney. Don't miss out on this opportunity to capitalize on a property with great potential! Owner is eager to sell. Bring your best offer.

Listing updated: October 12, 2026 at 2:27 PM

Listed by:

Carmen Postigo (703) 895-6693, Golden Eagle Realty

Source: Bright MLS · MLS #VAST2053474

## Property details

### Listing Info

#### Listing Info

- Property type: house
- Original MLS type: Detached
- Status: for sale
- MLS #: VAST2053474
- Days on market: 67
- List date: 2026-08-29
- Market: bright
- MLS area: Stafford
- Subdivision: None Available
- Year built: 1967
- Style: Other
- New construction: No
- Zoning: A2

#### Location

- County: Stafford
- Full address: 316 RD FREDERICKSBURG VA 22406
- Additional description: Standard

...

- Price Last Changed: 2026-10-12

#### Possession

- Possession: Settlement

### Financial

- List price: —
- Price per sq ft: $167
- Sold price: $160,000
- Sold date: 2022-12-22T00:00:00.000Z
- Annual Amount: $2,244
- Year: 2026
- Assessed Value: $228,600
- Assessment Year: 2026
- HOA fee: None
- Has association: No

...

## Price history

| Date | Event | Price |
| --- | --- | --- |
| Oct 12, 2026 | Price reduced | $235,000(−$10,000) |
| Sep 13, 2026 | Price reduced | $245,000(−$5,000) |
| Aug 29, 2026 | Listed for sale | $250,000 |</content>
</result>

<result id="3">
<title>316 Greenbank Rd Fredericksburg, VA 22406 | MLS VAST2053474</title>
<url>https://www.gthomefinder.com/property-search/detail/42/VAST2053474/316-greenbank-rd-fredericksburg-va-22406/</url>
<content>316 Greenbank Rd Fredericksburg, VA 22406 | MLS VAST2053474

...

Active 

 $235,000 -6% 

# 316 Greenbank Rd Fredericksburg, VA 22406 

 Detached Property Type 

 2 Beds 

 1 Baths 

 1,404 Sq. Ft. 

 1967 Year Built 

 Stafford County 

#### Listing Office

 Office Golden Eagle Realty

 Back on the market great investment opportunity with this 3-bedroom, 1-bathroom detached home on 1.02-acre lot, this property offers ample space for expansion or development. Septic tank plans available. The unfinished basement provides additional potential for creating extra living space or rental units, enhancing cash flow possibilities. Great location close to lake Mooney. Don't miss out on this opportunity to capitalize on a property with great potential! Owner is eager to sell. Bring your best offer. 

 MLS # VAST2053474 Monthly HOA N/A On Site 83 Days Last Updated 10/12/2026 

Scheduling is free, and you can cancel anytime.

...

### Community Information 

 Address 316 Greenbank Rd, Fredericksburg, VA 22406

...

### Property Features 

 Lot Size 1.02 Acres 

 Parking Dirt Driveway 

 Parking Included In List Price No 

 Driveway - # of Spaces 4 

 Sewer Septic Exists 

 Water Source Public 

 Zoning A2 

 Directions GPS 

### Tax and Financial Info 

 Tax Year 2026 Total Taxes $2,244 (paid Annually) Ownership Type Fee Simple Homeowners' Assoc. No

...

## Price Change History

| Date | Old Price | New Price | Percent Change |
| --- | --- | --- | --- |
| 9/13/2026 | $250,000 | $245,000 | -2% |
| 10/12/2026 | $245,000 | $235,000 | -4.1% |</content>
</result>

<result id="4">
<title>316 Greenbank Rd, Fredericksburg, VA 22406 - MLS VAST2053474 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/va/fredericksburg-stafford-county/316-greenbank-rd/pid_73328150/</url>
<content># 316 Greenbank Rd Fredericksburg, VA 22406

View All Photos

 $235,000 

- For Sale
- Active
- Single Family
- 2 Beds
- 1 Full Bath
- 1,404 Sq. Ft.
- Updated 13 days ago

Back on the market great investment opportunity with this 3-bedroom, 1-bathroom detached home on 1.02-acre lot, this property offers ample space for expansion or development. Septic tank plans available. The unfinished basement provides additional potential for creating extra living space or rental units, enhancing cash flow possibilities. Great location close to lake Mooney. Don't miss out on this opportunity to capitalize on a property with great potential! Owner is eager to sell. Bring your best offer.

## Full Property Details for 316 Greenbank Rd

### General

- Price: $235,000
- Taxes: $2,244 (2026)
- Status: Active
- Type: Single Family
- Source: BrightMLSMidAtlantic
- MLS ID: VAST2053474
- Updated: 11/2/2026
- Days on Market: 58 days
- Added to Site: 79 day(s) ago

...

### Disclosures and Reports

- Ownership: Fee Simple</content>
</result>

<result id="5">
<title>316 Greenbank Rd, Fredericksburg, VA 22406 | Dell Residential</title>
<url>https://dellresidential.com/home/316-greenbank-rd-fredericksburg-va-22406-1813d004</url>
<content># 316 Greenbank Rd Fredericksburg, VA 22406 

 $235,000 

 ACTIVE 

Beds

2

Baths

1

Sqft

1,404

Acres 1.02 

Year 1967 

Days on Site 91 Days 

Property Type Residential 

Sub Type

Per Square Foot $167 

Date Listed Aug 29, 2026

...

Listing Updated : 10-12-2026 at 3:01 PM EDT 

Listing Provided By : CARMEN POSTIGO, 7038956693, carmenpostigo@goldenerealty.com, Golden Eagle Realty

 Bright MLS, MLS#: VAST2053474 

## Property Details

...

Taxes, HOA & Financing

Annual Property Tax $2,244.00

HOA Fee Includes None

 For more information on this listing contact us at (202) 441-2348

...

## Property History

Date Event Price

 10/12/2026 

Price Change

 $235,000 -4.1% $167/sqft 

 9/4/2026 

Pending sale

 $250,000 0% $178/sqft 

Source: Bright MLS #VAST2053474

 8/29/2026 

Listed for sale

 $250,000 0% $178/sqft 

Source: Bright MLS #VAST2053474</content>
</result>
---


### Turn 110 (Assistant)
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-on-the-lot.canvas.tsx
- offset: 70
[tool_request: Grep]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- pattern: Last updated

### Turn 111 (Function)
[tool_response]
... 69 lines not shown ...
    70|
      <Divider />

      <Stack gap={8}>
        <H2>First board, now off for the clock</H2>
        <Table
          headers={["Listing", "Price", "Why it is off"]}
          columnAlign={["left", "right", "left"]}
          rows={[
            [
    80|              <Link href="https://www.jasonwill.com/homes/4420-Co-Rd-36/Winfield/AL/35594/171849163/">
                4420 Co Rd 36, Winfield AL
              </Link>,
              "$169,000",
              "Has the partial basement. Birmingham is past 30 minutes.",
            ],
            [
              <Link href="https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989">
                519 Carmichael Rd, Valley Head AL
              </Link>,
    90|              "$195,000",
              "Chattanooga is past 30 minutes.",
            ],
            [
              <Link href="https://www.coldwellbankerhomes.com/ga/glennville/9441-hwy-169/pid_72360728/">
                9441 Hwy 169, Glennville GA
              </Link>,
              "$269,000",
              "Savannah is past 30 minutes.",
            ],
   100|            [
              <Link href="https://www.coldwellbanker.com/tn/newport/438-country-square-rd/lid-P00800000HDpmZxCE0yNFBxTkerxlrfnqiDM8E9I">
                438 Country Square Rd, Newport TN
              </Link>,
              "$289,900",
              "Knoxville is about an hour from Cosby.",
            ],
            [
              <Link href="https://www.coldwellbanker.com/wy/casper/16471-us-hwy-2026-hwy/lid-P00800000HF9BTCsjuqpfRTIYYfKkCqcgzLrnLC7">
                16471 US Hwy 20-26, Casper WY
   110|              </Link>,
              "$240,000",
              "Casper’s metro is under 100,000.",
            ],
            [
              <Link href="https://www.chetshometeam.com/realestate/details/45169943/cane-branch-road-western-grove-ar-72685">
                Cane Branch Rd, Western Grove AR
              </Link>,
              "$225,000",
              "Harrison is too small.",
   120|            ],
            [
              <Link href="https://global.bhhs.com/homes-for-sale/79-Blueberry-Hill-Rd-Road-Campton-KY-41301-439989325">
                79 Blueberry Hill Rd, Campton KY
              </Link>,
              "$150,000",
              "Lexington is past 30 minutes.",
            ],
            [
              <Link href="https://trickeycotten.remax-midstates.com/realestate/details/53391364/383-ar-123-loop-pelsor-ar-72856">
   130|                383 AR 123 Loop, Pelsor AR
              </Link>,
              "$170,000",
              "No 100,000-person metro inside 30 minutes.",
            ],
            [
              <Link href="https://www.remaxarkansas.com/realestate/details/133959721/660-barber-road-sims-ar-71969">
                660 Barber Rd, Sims AR
              </Link>,
              "$79,000",
   140|              "Hot Springs is past 30 minutes.",
            ],
          ]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>Near-misses</H2>
        <Text>
          These opened in the same pull. Each one missed status, acreage, or
   150|          the drive.
        </Text>
        <Table
          headers={["Listing", "Price", "Why it is off"]}
          columnAlign={["left", "right", "left"]}
          rowTone={[
            "warning",
            "neutral",
            "neutral",
            "neutral",
   160|            "neutral",
            "neutral",
            "neutral",
            "neutral",
            "neutral",
            "neutral",
          ]}
          rows={[
            [
              <Link href="https://www.compass.com/homedetails/772-Goose-Creek-Rd-Seymour-TN-37865/TNY0I_pid/">
   170|                772 Goose Creek Rd, Seymour TN
              </Link>,
              "Sold $185,000",
              "Basement, 1.2 acres, inside the Knoxville clock. Closed 2 Oct.",
            ],
            [
              <Link href="https://www.intero.com/realestate/details/53180112/390-ne-ledford-road-cleveland-tn-37323">
                390 NE Ledford Rd, Cleveland TN
              </Link>,
              "$199,999",
   180|              "Under contract 23 Oct. Crawl space. Chattanooga is about 30 minutes.",
            ],
            [
              <Link href="https://www.redfin.com/IN/Danville/1667-S-County-Road-150-E-46122/home/82477798">
                1667 S CR 150 E, Danville IN
              </Link>,
              "$200,000",
              "Pending. Indianapolis clock would have passed. 1.5 acres, septic.",
            ],
            [
   190|              <Link href="https://www.apexrealtytn.com/real-estate/189-whitehall-dr-clarksville-tn-37042/3632129/206973552">
                189 Whitehall Dr, Clarksville TN
              </Link>,
              "$240,000",
              "Full unfinished basement and city sewer. 0.23 acre.",
            ],
            [
              <Link href="https://www.mullinsrealtygroup.com/homes/2220-Jan-Dr/Clarksville/TN/37043/181405691/">
                2220 Jan Dr, Clarksville TN
              </Link>,
   200|              "$275,000",
              "0.46 acre.",
            ],
            [
              <Link href="https://www.fortwaynerealestate.org/listing/202640144-2109-chochtimar-trail-fort-wayne-in-46808/">
                2109 Chochtimar Trail, Fort Wayne IN
              </Link>,
              "$189,900",
              "Partial basement. 0.32 acre.",
            ],
   210|            [
              <Link href="https://jmrealtyonline.com/listing/irmls/202645830/Fort-Wayne/13720-Bass-Road/">
                13720 Bass Rd, Fort Wayne IN
              </Link>,
              "$190,000",
              "Manufactured home on 3.25 acres.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/10849-Jim-Cummings-Hwy-Bradyville-TN-37026/1978337120147432361_lid/">
                10849 Jim Cummings Hwy, Bradyville TN
   220|              </Link>,
              "$265,000",
              "Manufactured tiny home. Murfreesboro is close.",
            ],
            [
              <Link href="https://www.zillow.com/homedetails/934-Route-402-Hawley-PA-18428/89382244_zpid/">
                934 Route 402, Hawley PA
              </Link>,
              "$192,600",
              "Basement and 2.16 acres. Scranton is past 30 minutes.",
   230|            ],
            [
              <Link href="http://www.upchurchrealty.com/for-sale/0-ruby-ridge-drive-talking-rock-ga-30175/id_1348921">
                0 Ruby Ridge Dr, Talking Rock GA
              </Link>,
              "$279,000",
              "Basement and 1.76 acres. Atlanta is past 30 minutes.",
            ],
          ]}
        />
   240|      </Stack>
    </Stack>
  );
}


### Turn 112 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
intake.md
  5:Last updated: 2026-11-23 (modular-on-basement ranked above stick/brick on the daily house run)
</workspace_result>

### Turn 113 (Assistant)
[tool_request: Write]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\house-on-the-lot-watch.md
- contents: # House already on the lot

Chat: land hunt, this thread. Say **refresh** to re-hit this board only. Do not refresh vacant land or the older house+RV board unless Brooks asks. Re-fetch primary pages the same day before recommending.

Last live check: **29 Nov 2026, night ET**. Slack `#propertysearch`. Nationwide (not the Wilmington one-hour board).

## Locked filters

- **Active or Contingent.** Drop Sold, Pending, Expired, Withdrawn, Under Contract.
- A **house or cabin** is already on the lot. Brooks would live in it. **State-code modular on a basement is in** and **ranks above stick-built and brick**. HUD manufactured, mobile, park model, and shop-only stay out. Treat MLS “modular” as HUD until the page says modular / prefab / not a double-wide. **Low square footage is in.**
- An RV hookup **does not have to exist**. Zoning must allow a hookup to be added for a guest or for Brooks’s RV. Short-term rental is optional.
- **More than 1 acre** (1.00 acre fails).
- **City/utility meter on the lot.** “At the road” or off-grid is a gap.
- Wastewater: **septic tank already in**, or the house **already on city sewer**. A holding tank stays, flagged. Perc-only is a gap.
- Water can wait.
- **No HOA / POA.**
- **Inside 30 minutes of a metro of about 100,000 or more** (locked 17 Nov 2026, 11:06 PM). Past that clock, drop it. Casper, Fort Payne, Harrison, Newport, and Winfield do not qualify on their own. Rank **modular + basement** first, then stick/brick with a basement, then stick/brick with no basement. A stick/brick house with no basement can stay. A modular without a basement does not get this boost and is not a modular-board keep.
- Snow optional. Cash ceiling **~$300k**.
- **Map:** every US state except **Alaska** and **Texas**, equal weight.
- Foreclosure / REO / auction still gets a scan when this board is refreshed. Same lot locks.

## On the board

Ranked: modular + basement, then stick/brick + basement, then stick/brick with no basement.

| Address | MLS | Status this check | Why it stays | Primary URL |
| --- | --- | --- | --- | --- |
| 14188 1st Rd, Plymouth IN | IRMLS 202644200 | **Contingent** $250,000 | **Modular** (page also says site-built) · 2009 ranch · **full walk-out basement** · 8.04 ac · septic · well · no HOA · gas heat + central air. South Bend about 25–30 min. Backup offers. | https://www.reindiana.com/homes-for-sale/14188-1st-Road-Plymouth-IN-46563-441435591 |
| 3901 S 22nd St, St. Joseph MO | Heartland 2652585 | Active **$159,000** | 1935 frame · 962 sq ft · **unfinished walk-out basement** · 1.25 ac · septic pumped · public water · no HOA. St. Joseph clock. | https://www.remax-midstates.com/realestate/details/24987130/3901-s-22nd-street-st-joseph-mo-64503 |
| 10801 SW Bluff Rd, St. Joseph MO | Heartland 2643782 | Active **$189,900** · Showcase updated 29 Nov 2026, 7:13 PM | 1912 farmhouse · 817 sq ft · **unfinished basement** · 2.45 ac · septic · heat pump · no HOA. St. Joseph metro ~120,000. | https://showcase.realestatedigital.com/property-details/10801-sw-bluff-rd-saint-joseph-mo-64504-290000542375?l=439802598 |
| 316 Greenbank Rd, Fredericksburg VA | Bright VAST2053474 | Active **$235,000** | 1967 house · 1.02 ac · **unfinished basement** · septic exists · public water · no HOA · A-2. Stafford / Fredericksburg clock. Heat not listed; confirm the meter. | https://www.gthomefinder.com/property-search/detail/42/VAST2053474/316-greenbank-rd-fredericksburg-va-22406/ |
| 3964 Township Rd 124, Mount Gilead OH | Columbus 226042059 | Active **$239,900** | 1991 farmhouse · 2.01 ac · **partial basement** · septic · no HOA · as-is (roof/drywall unfinished). Mansfield about 20 min. | https://global.bhhs.com/homes-for-sale/3964-Township-Rd-124-Mount-Gilead-OH-43338-441930501 |
| 6501 S 16th St, St. Joseph MO | Heartland 2635599 | Active **$245,000** · Showcase updated 29 Nov 2026, 7:13 PM | 1927 two-story · 2,000 sq ft · **unfinished basement** · 4.85 ac · septic · public water · no HOA · horses OK. | https://showcase.realestatedigital.com/property-details/6501-s-16th-st-saint-joseph-mo-64504-290000546202?l=437169737 |
| 143 High Hill Rd, Jacksonville NC | Hive 100613789 | Active **$256,500** | 1960 brick ranch · crawl · 1.38 ac · septic · public water · no HOA. Jacksonville NC metro. Stick, no basement. R-15: confirm a guest RV hookup. | https://www.homescb.com/homes/143-High-Hill-Road/Jacksonville/NC/28540/183269143/ |
| 3827 NC Hwy 772, Walnut Cove NC | Triad 1235350 | Active **$260,000** | 1960 brick ranch · **unfinished basement** · 1.39 ac · septic · shared well · no HOA · heat pump. Winston-Salem about 20–25 min. | https://www.longandfoster.com/realestate/details/142745855/3827-nc-highway-772-walnut-cove-nc-27052 |
| 1521 Randolph Dr SW, Cleveland TN | GCR 3630753 | Active **$269,900** | 1963 ranch · no basement · 2.07 ac · septic · well · no HOA. Cleveland TN metro. Stick, no basement. | https://www.realtracs.com/listings/7705468/address/1521-randolph-drive-sw-cleveland-tn-37311 |

## Dropped this pull

| Address | Why | Primary URL |
| --- | --- | --- |
| 2920 Pear St, St. Joseph MO | Full basement, 2.00 ac, septic, no HOA, $249,990. **Pending** 30 Oct 2026. | https://www.reecenichols.com/realestate/details/40541839/2920-pear-street-st-joseph-mo-64503 |
| 7711 Hallsboro Rd S, Whiteville NC | Brick ranch, 1.27 ac, septic. **Pending.** Whiteville is also past 30 minutes of Wilmington. | https://global.bhhs.com/homes-for-sale/7711-Hallsboro-Road-S-Whiteville-NC-28472-441597119 |
| 87 Denholm Rd, Mifflintown PA | True modular on a full basement, 1.36 ac, septic. **Pending.** Harrisburg about 50 minutes. | https://www.howardhanna.com/property/87-denholm-road-mifflintown-pa-17059-420005588199 |
| 425 Colonial Landing Rd SE, Bolivia NC | Stick, 1.06 ac, septic, no HOA. Downtown Wilmington about 35 minutes. | https://global.bhhs.com/homes-for-sale/425-Colonial-Landing-Road-SE-Bolivia-NC-28422-436737812 |
| 4405 Old Troy Pike, Dayton OH | Brick ranch, 1.70 ac, full basement, Dayton clock. Wastewater not on the page. | https://www.compass.com/homedetails/4405-Old-Troy-Pike-Dayton-OH-45404/288RVU_pid/ |
| 8206 Sidbury Rd, Wilmington NC | 1.87 ac, brick, septic. Active Under Contract. | https://www.carolinacoastalgroup.com/homes/8206-Sidbury-Road/Wilmington/NC/28411/180146593/ |
| 1437 Sandy Cross Rd, Burlington NC | Brick ranch, walkout, 3.93 ac, septic. **Pending.** | https://www.longandfoster.com/realestate/details/66765932/1437-sandy-cross-road-burlington-nc-27217 |
| 225 N Clover Ln, Harrisburg PA | 1.69 ac, walk-out, septic. Coming Soon, not Active. | https://www.capcenter.com/homes/real-estate/225-n-clover-lane-harrisburg-pa-17112 |
| 128 W Nance Springs Rd, Resaca GA | 2 ac, septic. MLS says modular and manufactured; crawl, not a basement. | https://usdaproperties.com/property/ga/30735/5425163596/ |

## This pass

29 Nov nationwide re-pull. One modular-on-basement page still open (Plymouth, Contingent). St. Joseph three still Active. No new Active true-modular-on-basement under the 100k / 30-minute clock. Stick/brick without a basement can stay; High Hill and Randolph are those.

[tool_request: Write]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-on-the-lot.canvas.tsx
- contents: import {
  Callout,
  Divider,
  Grid,
  H1,
  H2,
  Link,
  Stack,
  Stat,
  Table,
  Text,
} from "cursor/canvas";

export default function HouseOnTheLot() {
  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>House already on the lot</H1>
        <Text tone="secondary">
          Live pull 29 Nov 2026, night ET. Nationwide, every state except
          Alaska and Texas. House already on the lot, more than 1 acre,
          utility power, septic or city sewer, no HOA, Active or
          Contingent, cash under about $300k. Inside 30 minutes of a metro
          of about 100,000. Modular on a basement ranks first, then
          stick/brick with a basement, then stick/brick with no basement.
        </Text>
      </Stack>

      <Grid columns={3} gap={12}>
        <Stat value="9" label="Houses still on the board" />
        <Stat value="1" label="Modular on a basement" />
        <Stat value="7" label="Of those, with a basement" />
      </Grid>

      <Callout tone="info" title="Plymouth is the only modular-on-basement keep">
        14188 1st Road is Contingent and taking backups. The page calls it
        modular and site-built, with a full walk-out basement on 8.04 acres.
        Nothing else Active tonight cleared that rank under the 30-minute
        clock. HUD labeled as modular stayed out.
      </Callout>

      <Stack gap={8}>
        <H2>On the board</H2>
        <Table
          headers={["Listing", "Price", "Acres", "Rank", "Clock"]}
          columnAlign={["left", "right", "right", "left", "left"]}
          rowTone={[
            "info",
            "neutral",
            "neutral",
            "neutral",
            "neutral",
            "neutral",
            "neutral",
            "neutral",
            "neutral",
          ]}
          rows={[
            [
              <Link href="https://www.reindiana.com/homes-for-sale/14188-1st-Road-Plymouth-IN-46563-441435591">
                14188 1st Rd, Plymouth IN
              </Link>,
              "$250,000",
              "8.04",
              "Modular + walk-out. Contingent.",
              "South Bend about 25–30 min. Septic, well, no HOA.",
            ],
            [
              <Link href="https://www.remax-midstates.com/realestate/details/24987130/3901-s-22nd-street-st-joseph-mo-64503">
                3901 S 22nd St, St. Joseph MO
              </Link>,
              "$159,000",
              "1.25",
              "Stick, unfinished walk-out.",
              "Still Active. Septic pumped. St. Joseph metro.",
            ],
            [
              <Link href="https://showcase.realestatedigital.com/property-details/10801-sw-bluff-rd-saint-joseph-mo-64504-290000542375?l=439802598">
                10801 SW Bluff Rd, St. Joseph MO
              </Link>,
              "$189,900",
              "2.45",
              "Stick, unfinished basement.",
              "Still Active. Page updated tonight 7:13 PM.",
            ],
            [
              <Link href="https://www.gthomefinder.com/property-search/detail/42/VAST2053474/316-greenbank-rd-fredericksburg-va-22406/">
                316 Greenbank Rd, Fredericksburg VA
              </Link>,
              "$235,000",
              "1.02",
              "Stick, unfinished basement.",
              "Stafford. Septic exists. Confirm heat and the meter.",
            ],
            [
              <Link href="https://global.bhhs.com/homes-for-sale/3964-Township-Rd-124-Mount-Gilead-OH-43338-441930501">
                3964 Township Rd 124, Mount Gilead OH
              </Link>,
              "$239,900",
              "2.01",
              "Stick, partial basement.",
              "Mansfield about 20 min. Septic. As-is roof and drywall.",
            ],
            [
              <Link href="https://showcase.realestatedigital.com/property-details/6501-s-16th-st-saint-joseph-mo-64504-290000546202?l=437169737">
                6501 S 16th St, St. Joseph MO
              </Link>,
              "$245,000",
              "4.85",
              "Stick, unfinished basement.",
              "Still Active. Septic, horses OK.",
            ],
            [
              <Link href="https://www.homescb.com/homes/143-High-Hill-Road/Jacksonville/NC/28540/183269143/">
                143 High Hill Rd, Jacksonville NC
              </Link>,
              "$256,500",
              "1.38",
              "Brick, crawl. No basement.",
              "Jacksonville NC metro. Septic, no HOA.",
            ],
            [
              <Link href="https://www.longandfoster.com/realestate/details/142745855/3827-nc-highway-772-walnut-cove-nc-27052">
                3827 NC Hwy 772, Walnut Cove NC
              </Link>,
              "$260,000",
              "1.39",
              "Brick, unfinished basement.",
              "Winston-Salem about 20–25 min. Septic.",
            ],
            [
              <Link href="https://www.realtracs.com/listings/7705468/address/1521-randolph-drive-sw-cleveland-tn-37311">
                1521 Randolph Dr SW, Cleveland TN
              </Link>,
              "$269,900",
              "2.07",
              "Stick, no basement.",
              "Cleveland TN metro. Septic, well, no HOA.",
            ],
          ]}
        />
        <Text tone="tertiary">
          Source: IRMLS, Heartland, Bright, Columbus, Hive, Triad, and GCR
          broker pages opened 29 Nov 2026. Equal weight except AK/TX.
        </Text>
      </Stack>

      <Divider />

      <Stack gap={8}>
        <H2>Dropped this pull</H2>
        <Table
          headers={["Listing", "Why it is off"]}
          columnAlign={["left", "left"]}
          rows={[
            [
              <Link href="https://www.reecenichols.com/realestate/details/40541839/2920-pear-street-st-joseph-mo-64503">
                2920 Pear St, St. Joseph MO
              </Link>,
              "2 acres, full basement, septic. Pending 30 Oct at $249,990.",
            ],
            [
              <Link href="https://www.howardhanna.com/property/87-denholm-road-mifflintown-pa-17059-420005588199">
                87 Denholm Rd, Mifflintown PA
              </Link>,
              "Modular, not a double-wide, full basement, 1.36 acres. Pending. Harrisburg about 50 minutes.",
            ],
            [
              <Link href="https://global.bhhs.com/homes-for-sale/7711-Hallsboro-Road-S-Whiteville-NC-28472-441597119">
                7711 Hallsboro Rd S, Whiteville NC
              </Link>,
              "Pending. Also past 30 minutes of Wilmington.",
            ],
            [
              <Link href="https://global.bhhs.com/homes-for-sale/425-Colonial-Landing-Road-SE-Bolivia-NC-28422-436737812">
                425 Colonial Landing Rd SE, Bolivia NC
              </Link>,
              "Fits the lot locks. Downtown Wilmington about 35 minutes.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/4405-Old-Troy-Pike-Dayton-OH-45404/288RVU_pid/">
                4405 Old Troy Pike, Dayton OH
              </Link>,
              "1.70 acres, full basement, Dayton clock. Wastewater not on the page.",
            ],
            [
              <Link href="https://www.carolinacoastalgroup.com/homes/8206-Sidbury-Road/Wilmington/NC/28411/180146593/">
                8206 Sidbury Rd, Wilmington NC
              </Link>,
              "1.87 acres, brick, septic. Active Under Contract.",
            ],
            [
              <Link href="https://www.longandfoster.com/realestate/details/66765932/1437-sandy-cross-road-burlington-nc-27217">
                1437 Sandy Cross Rd, Burlington NC
              </Link>,
              "Walkout, 3.93 acres, septic. Pending.",
            ],
            [
              <Link href="https://usdaproperties.com/property/ga/30735/5425163596/">
                128 W Nance Springs Rd, Resaca GA
              </Link>,
              "2 acres, septic. Page says modular and manufactured. Crawl, not a basement.",
            ],
          ]}
        />
      </Stack>
    </Stack>
  );
}

[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- old_string: Last updated: 2026-11-23 (modular-on-basement ranked above stick/brick on the daily house run)
- new_string: Last updated: 2026-11-29 (nationwide house-on-the-lot refresh; Plymouth IN modular-on-basement is the top keep)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- old_string: - 29 Nov 2026, night ET: Re-ran the **one hour of Wilmington** house search.
- new_string: - 29 Nov 2026, night ET: Nationwide house-on-the-lot refresh (not only Wilmington). One modular-on-basement keep: [14188 1st Rd, Plymouth IN](https://www.reindiana.com/homes-for-sale/14188-1st-Road-Plymouth-IN-46563-441435591) Contingent $250k, 8.04 ac, walk-out, septic, South Bend ~25–30 min. St. Joseph three still Active. New stick/brick basement: Greenbank VA, Mount Gilead OH, Walnut Cove NC. Stick no basement: High Hill Jacksonville NC, Randolph Cleveland TN. Pear St Pending. Canvas: `canvases/house-on-the-lot.canvas.tsx`. Slack `#propertysearch`.
- 29 Nov 2026, night ET: Re-ran the **one hour of Wilmington** house search.
[tool_request: CallDynamicTool]
- arguments: {"channel_id":"C0CJ447LJG6","message":"*Nationwide house-on-the-lot pull — 29 Nov 2026*\n\nUS except AK/TX. Same lot locks. Modular on a basement ranks first. Clock is 30 minutes of a ~100,000 metro.\n\n*Top keep (new)*\n• <https://www.reindiana.com/homes-for-sale/14188-1st-Road-Plymouth-IN-46563-441435591|14188 1st Rd, Plymouth IN> — *Contingent* $250,000. Modular, full walk-out, 8.04 ac, septic. South Bend ~25–30 min. Backups accepted.\n\n*Still Active — St. Joseph*\n• <https://www.remax-midstates.com/realestate/details/24987130/3901-s-22nd-street-st-joseph-mo-64503|3901 S 22nd> $159,000, 1.25 ac, unfinished walk-out.\n• <https://showcase.realestatedigital.com/property-details/10801-sw-bluff-rd-saint-joseph-mo-64504-290000542375?l=439802598|10801 SW Bluff> $189,900, 2.45 ac, unfinished basement. Page updated tonight.\n• <https://showcase.realestatedigital.com/property-details/6501-s-16th-st-saint-joseph-mo-64504-290000546202?l=437169737|6501 S 16th> $245,000, 4.85 ac, unfinished basement.\n\n*New stick/brick keeps*\n• <https://www.gthomefinder.com/property-search/detail/42/VAST2053474/316-greenbank-rd-fredericksburg-va-22406/|316 Greenbank Rd, Fredericksburg VA> $235,000, 1.02 ac, unfinished basement, septic.\n• <https://global.bhhs.com/homes-for-sale/3964-Township-Rd-124-Mount-Gilead-OH-43338-441930501|3964 Township Rd 124, Mount Gilead OH> $239,900, 2.01 ac, partial basement, septic. Mansfield ~20 min.\n• <https://www.longandfoster.com/realestate/details/142745855/3827-nc-highway-772-walnut-cove-nc-27052|3827 NC Hwy 772, Walnut Cove NC> $260,000, 1.39 ac, unfinished basement. Winston-Salem ~20–25 min.\n• <https://www.homescb.com/homes/143-High-Hill-Road/Jacksonville/NC/28540/183269143/|143 High Hill Rd, Jacksonville NC> $256,500, 1.38 ac, crawl (no basement).\n• <https://www.realtracs.com/listings/7705468/address/1521-randolph-drive-sw-cleveland-tn-37311|1521 Randolph Dr SW, Cleveland TN> $269,900, 2.07 ac, no basement.\n\n*Off this pull*\n• <https://www.reecenichols.com/realestate/details/40541839/2920-pear-street-st-joseph-mo-64503|2920 Pear St, St. Joseph> Pending.\n• <https://www.howardhanna.com/property/87-denholm-road-mifflintown-pa-17059-420005588199|87 Denholm Rd, Mifflintown PA> modular + basement, Pending, Harrisburg ~50 min."}
- namespace: user-slack
- toolName: slack_send_message
- mcpDetails: {"description":"Post nationwide house hunt refresh to Slack #propertysearch"}

### Turn 114 (Function)
[tool_response]
Wrote contents to C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\house-on-the-lot-watch.md

### Turn 115 (Function)
[tool_response]
Wrote contents to C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-on-the-lot.canvas.tsx

Canvas TypeScript check: no errors.

### Turn 116 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md has been updated.

### Turn 117 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md has been updated.

### Turn 118 (Function)
[tool_response]
{"message_link":"https:\/\/saylorfamily-group.slack.com\/archives\/C0CJ447LJG6\/p1796002102876959","message_context":{"message_ts":"1796002102.876959","channel_id":"C0CJ447LJG6"}}

### Turn 119 (Human)
<timestamp>Sunday, Nov 29, 2026, 8:28 PM (UTC-5)</timestamp>
<user_query>
make sure before posting links to l istings yiou don't give error pages or pages that go directly to the home page of the site
</user_query>

### Turn 120 (Assistant)
I’ll open every listing URL on tonight’s board and replace any that 404 or dump you on a homepage.
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\house-on-the-lot-watch.md
- limit: 80
[tool_request: GetDynamicTools]
- namespace: cursor
- toolName: WebFetch

### Turn 121 (Function)
[tool_response]
# House already on the lot

Chat: land hunt, this thread. Say **refresh** to re-hit this board only. Do not refresh vacant land or the older house+RV board unless Brooks asks. Re-fetch primary pages the same day before recommending.

Last live check: **29 Nov 2026, night ET**. Slack `#propertysearch`. Nationwide (not the Wilmington one-hour board).

## Locked filters

- **Active or Contingent.** Drop Sold, Pending, Expired, Withdrawn, Under Contract.
    10|- A **house or cabin** is already on the lot. Brooks would live in it. **State-code modular on a basement is in** and **ranks above stick-built and brick**. HUD manufactured, mobile, park model, and shop-only stay out. Treat MLS “modular” as HUD until the page says modular / prefab / not a double-wide. **Low square footage is in.**
- An RV hookup **does not have to exist**. Zoning must allow a hookup to be added for a guest or for Brooks’s RV. Short-term rental is optional.
- **More than 1 acre** (1.00 acre fails).
- **City/utility meter on the lot.** “At the road” or off-grid is a gap.
- Wastewater: **septic tank already in**, or the house **already on city sewer**. A holding tank stays, flagged. Perc-only is a gap.
- Water can wait.
- **No HOA / POA.**
- **Inside 30 minutes of a metro of about 100,000 or more** (locked 17 Nov 2026, 11:06 PM). Past that clock, drop it. Casper, Fort Payne, Harrison, Newport, and Winfield do not qualify on their own. Rank **modular + basement** first, then stick/brick with a basement, then stick/brick with no basement. A stick/brick house with no basement can stay. A modular without a basement does not get this boost and is not a modular-board keep.
- Snow optional. Cash ceiling **~$300k**.
- **Map:** every US state except **Alaska** and **Texas**, equal weight.
    20|- Foreclosure / REO / auction still gets a scan when this board is refreshed. Same lot locks.

## On the board

Ranked: modular + basement, then stick/brick + basement, then stick/brick with no basement.

| Address | MLS | Status this check | Why it stays | Primary URL |
| --- | --- | --- | --- | --- |
| 14188 1st Rd, Plymouth IN | IRMLS 202644200 | **Contingent** $250,000 | **Modular** (page also says site-built) · 2009 ranch · **full walk-out basement** · 8.04 ac · septic · well · no HOA · gas heat + central air. South Bend about 25–30 min. Backup offers. | https://www.reindiana.com/homes-for-sale/14188-1st-Road-Plymouth-IN-46563-441435591 |
| 3901 S 22nd St, St. Joseph MO | Heartland 2652585 | Active **$159,000** | 1935 frame · 962 sq ft · **unfinished walk-out basement** · 1.25 ac · septic pumped · public water · no HOA. St. Joseph clock. | https://www.remax-midstates.com/realestate/details/24987130/3901-s-22nd-street-st-joseph-mo-64503 |
    30|| 10801 SW Bluff Rd, St. Joseph MO | Heartland 2643782 | Active **$189,900** · Showcase updated 29 Nov 2026, 7:13 PM | 1912 farmhouse · 817 sq ft · **unfinished basement** · 2.45 ac · septic · heat pump · no HOA. St. Joseph metro ~120,000. | https://showcase.realestatedigital.com/property-details/10801-sw-bluff-rd-saint-joseph-mo-64504-290000542375?l=439802598 |
| 316 Greenbank Rd, Fredericksburg VA | Bright VAST2053474 | Active **$235,000** | 1967 house · 1.02 ac · **unfinished basement** · septic exists · public water · no HOA · A-2. Stafford / Fredericksburg clock. Heat not listed; confirm the meter. | https://www.gthomefinder.com/property-search/detail/42/VAST2053474/316-greenbank-rd-fredericksburg-va-22406/ |
| 3964 Township Rd 124, Mount Gilead OH | Columbus 226042059 | Active **$239,900** | 1991 farmhouse · 2.01 ac · **partial basement** · septic · no HOA · as-is (roof/drywall unfinished). Mansfield about 20 min. | https://global.bhhs.com/homes-for-sale/3964-Township-Rd-124-Mount-Gilead-OH-43338-441930501 |
| 6501 S 16th St, St. Joseph MO | Heartland 2635599 | Active **$245,000** · Showcase updated 29 Nov 2026, 7:13 PM | 1927 two-story · 2,000 sq ft · **unfinished basement** · 4.85 ac · septic · public water · no HOA · horses OK. | https://showcase.realestatedigital.com/property-details/6501-s-16th-st-saint-joseph-mo-64504-290000546202?l=437169737 |
| 143 High Hill Rd, Jacksonville NC | Hive 100613789 | Active **$256,500** | 1960 brick ranch · crawl · 1.38 ac · septic · public water · no HOA. Jacksonville NC metro. Stick, no basement. R-15: confirm a guest RV hookup. | https://www.homescb.com/homes/143-High-Hill-Road/Jacksonville/NC/28540/183269143/ |
| 3827 NC Hwy 772, Walnut Cove NC | Triad 1235350 | Active **$260,000** | 1960 brick ranch · **unfinished basement** · 1.39 ac · septic · shared well · no HOA · heat pump. Winston-Salem about 20–25 min. | https://www.longandfoster.com/realestate/details/142745855/3827-nc-highway-772-walnut-cove-nc-27052 |
| 1521 Randolph Dr SW, Cleveland TN | GCR 3630753 | Active **$269,900** | 1963 ranch · no basement · 2.07 ac · septic · well · no HOA. Cleveland TN metro. Stick, no basement. | https://www.realtracs.com/listings/7705468/address/1521-randolph-drive-sw-cleveland-tn-37311 |

## Dropped this pull

    40|| Address | Why | Primary URL |
| --- | --- | --- |
| 2920 Pear St, St. Joseph MO | Full basement, 2.00 ac, septic, no HOA, $249,990. **Pending** 30 Oct 2026. | https://www.reecenichols.com/realestate/details/40541839/2920-pear-street-st-joseph-mo-64503 |
| 7711 Hallsboro Rd S, Whiteville NC | Brick ranch, 1.27 ac, septic. **Pending.** Whiteville is also past 30 minutes of Wilmington. | https://global.bhhs.com/homes-for-sale/7711-Hallsboro-Road-S-Whiteville-NC-28472-441597119 |
| 87 Denholm Rd, Mifflintown PA | True modular on a full basement, 1.36 ac, septic. **Pending.** Harrisburg about 50 minutes. | https://www.howardhanna.com/property/87-denholm-road-mifflintown-pa-17059-420005588199 |
| 425 Colonial Landing Rd SE, Bolivia NC | Stick, 1.06 ac, septic, no HOA. Downtown Wilmington about 35 minutes. | https://global.bhhs.com/homes-for-sale/425-Colonial-Landing-Road-SE-Bolivia-NC-28422-436737812 |
| 4405 Old Troy Pike, Dayton OH | Brick ranch, 1.70 ac, full basement, Dayton clock. Wastewater not on the page. | https://www.compass.com/homedetails/4405-Old-Troy-Pike-Dayton-OH-45404/288RVU_pid/ |
| 8206 Sidbury Rd, Wilmington NC | 1.87 ac, brick, septic. Active Under Contract. | https://www.carolinacoastalgroup.com/homes/8206-Sidbury-Road/Wilmington/NC/28411/180146593/ |
| 1437 Sandy Cross Rd, Burlington NC | Brick ranch, walkout, 3.93 ac, septic. **Pending.** | https://www.longandfoster.com/realestate/details/66765932/1437-sandy-cross-road-burlington-nc-27217 |
| 225 N Clover Ln, Harrisburg PA | 1.69 ac, walk-out, septic. Coming Soon, not Active. | https://www.capcenter.com/homes/real-estate/225-n-clover-lane-harrisburg-pa-17112 |
    50|| 128 W Nance Springs Rd, Resaca GA | 2 ac, septic. MLS says modular and manufactured; crawl, not a basement. | https://usdaproperties.com/property/ga/30735/5425163596/ |

## This pass

29 Nov nationwide re-pull. One modular-on-basement page still open (Plymouth, Contingent). St. Joseph three still Active. No new Active true-modular-on-basement under the 100k / 30-minute clock. Stick/brick without a basement can stay; High Hill and Randolph are those.


### Turn 122 (Function)
[tool_response]
{"tool":"WebFetch","description":"Fetch content from a specified URL and return its contents in a readable markdown format. Use this tool when you need to retrieve and analyze web content.","inputSchema":{"type":"object","properties":{"url":{"type":"string","description":"The URL to fetch. The content will be converted to a readable markdown format."},"requestSmartModeApproval":{"type":"boolean","description":"Set to true when immediately retrying the exact same fetch after Auto-review blocks it and you decide the user should approve it through the native approval card."},"smartModeBlockReason":{"type":"string","description":"Provide the exact block reason returned by Auto-review in the prior rejection. Required when requestSmartModeApproval is true so the approval card shows the original classifier reason without re-running the classifier."}},"required":["url"]}}

### Turn 123 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.reindiana.com/homes-for-sale/14188-1st-Road-Plymouth-IN-46563-441435591"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.remax-midstates.com/realestate/details/24987130/3901-s-22nd-street-st-joseph-mo-64503"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://showcase.realestatedigital.com/property-details/10801-sw-bluff-rd-saint-joseph-mo-64504-290000542375?l=439802598"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.gthomefinder.com/property-search/detail/42/VAST2053474/316-greenbank-rd-fredericksburg-va-22406/"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://global.bhhs.com/homes-for-sale/3964-Township-Rd-124-Mount-Gilead-OH-43338-441930501"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://showcase.realestatedigital.com/property-details/6501-s-16th-st-saint-joseph-mo-64504-290000546202?l=437169737"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.homescb.com/homes/143-High-Hill-Road/Jacksonville/NC/28540/183269143/"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.longandfoster.com/realestate/details/142745855/3827-nc-highway-772-walnut-cove-nc-27052"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.realtracs.com/listings/7705468/address/1521-randolph-drive-sw-cleveland-tn-37311"}
- namespace: cursor
- toolName: WebFetch

### Turn 124 (Function)
[tool_response]
# Content from https://www.reindiana.com/homes-for-sale/14188-1st-Road-Plymouth-IN-46563-441435591

Page image: https://photos.prod.cirrussystem.net/728/f8ecc23f33c1726130e6ea77c439b0b8/4060585977.jpeg

14188 1st Road, Plymouth, IN 46563 | MLS 202644200 | Listing Information | IRMLS 

 Contingent $250,000 

# 14188 1st Road Plymouth, IN 46563 

 Single Family Residential

 3 Beds 

 2 Baths 

 2,376 Sq. Ft. 

 8.04 Acre Lot

See All 16 Photos

 Courtesy: Jim Masterson - MASTERSON & ASSOC., INC., Cell: 574-286-8602 

#### Description for 14188 1st Road Plymouth, IN 46563 

This modular home is situated on 8.04 Acres; it offers 3 bedrooms and 2 full bathrooms; there is a full, walk-out basement that could be finished for additional square footage, if desired; the detached garage-workshop is 20 X 40 and is large enough for you to work on those unfinished projects. This is a private and quiet location that has easy access to South Bend, Mishawaka or Elkhart. The property needs some TLC so is being offered as Cash or Conventional financing. Call the professional Realtor of your choice to view this property, it has tremendous potential.

#### Property Details 

 MLS# 202644200 Property Type Single Family, Ranch Bedrooms 3 Bathrooms 2 Full Year Built 2009 County Marshall 

 Lot Size 8.04 Acres 

 Water Private Water, Well Construction Vinyl Siding Sewer Septic Tank 

 Square Feet 2,376 sq. ft 

 Total Rooms 6 Garage Yes - 2 spaces Subdivision None Finished Area 1,188 Sq. Ft. (approx) 

School Information

 District Union-North United School Corp. Elementary Laville Middle Laville Jr/Sr High Laville Jr/Sr 

Room Information

Main Floor

 Bedroom 13 x 10 Bedroom 2 10 x 10 Bedroom 3 10 x 9 

 Bathrooms 

 Full Baths: 2 Bathrooms Total: 2

 Detailed Room Information 

Laundry
: Main Level

Kitchen
: Laminate Counters, Dishwasher

 Interior Features 

Square Footage Above (approx) 
: 1,188 Sq. Ft. Above Ground. Sq. Ft. Below Ground. 

Appliances
: Dishwasher, Water Heater

Cooling
: Central Air, Ceiling Fan(s)

Heating
: Gas Heat. Forced Air.

Plumbing
: Electric Water Heater

Basement
: Full, Walk-Out Access

Fireplaces
: 1. None.

Additional Interior Features
: Ceiling Fan(s), Laminate Counters

 Exterior / Lot Features 

Parking
: 2 Garage Spaces. Detached Garage.

Exterior
: Vinyl

Roof
: Asphalt

Lot Dimensions
: 8.04 Acres

Additional Exterior/Lot Features
: Shed(s). Wooded.

 Financial Considerations 

 Tax/Property ID 50-52-19-000-018.000-009 Tax Amount $3,514 

#### Price and Tax History 

| Date | Event | Price | Source |
| --- | --- | --- | --- |

Tax History

| year | Property Taxes | Change | Tax Assessment | Change |
| --- | --- | --- | --- | --- |

#### Nearby Schools 

| Public Schools | Grades | Distance |
| --- | --- | --- |
| Private Schools | Grades | Distance |

#### Area Statistics 

People

 Zip City County National 

 Population 

 Population Density 

 People per Household 

 Median Age 

 Median Household Income 

 Average Income 

 Cost of Living Index 

 Zip City County National 

 January Avg. Low Temp 

 July Avg. High Temp 

 Annual Precipitation 

#### Market Trends 

Active Market Trends

 Median list price Days On Market Properties For Sale 

Sold Market Trends

 Median sold price Sales-List Price Properties sold Median Sq. Ft. Price 

 Arrows indicate 90 day trend

### Turn 125 (Function)
[tool_response]
# Content from https://www.remax-midstates.com/realestate/details/24987130/3901-s-22nd-street-st-joseph-mo-64503

Page image: https://content.mediastg.net/dyna_images/mls/10313/698445.jpeg?h=1000&d=2026-11-21T04:49:50.6070000

3901 S 22nd Street | MLS #2652585 | RE/MAX Kansas-Missouri

Listing provided courtesy of Compass Realty Group Greater Heartland Region MLS as Distributed by MLSGrid MLS# 2652585 Contact Information: 816-225-8553

$159,000

- 2 bd
- 1 ba
- 962 sqft
- 1.25 acres

3901 S 22nd Street St Joseph, MO 64503

Single Family

Active 

Country Living in the City, in 1+ acre lot! This charming home offers the best of both worlds with a spacious acreage setting while remaining conveniently close to schools and interstate access. The home features beautiful natural woodwork and thoughtful updates throughout, including a new HVAC system, fresh interior and exterior paint, new carpet, new driveway, etc. The septic tank has also been recently pumped. The third conforming bedroom does not currently have a closet, so it was used as an office. Outside, enjoy the new stone patio and the green space on the property. Additional 10' x 30' detached building could be converted into a garage or used as a workshop. Don't miss this adorable property with room to spread out and endless possibilities!

- Property Type

Residential
- Lot

1.25 acres

### General

#### Association/HOA

- Association Fee: 0
- Association: No

#### School Information

- School District: St. Joseph
- Elementary School: Hyde
- Middle Or Junior School: Spring Garden
- High School: Benton

#### Building Information

- Year Built: 1935

#### Location/Region

- County Or Parish: Buchanan
- MLS Area Major: 1131 - Buchanan Co SW-N=I-36;S=Co Line;E=I-29;W=M
- Subdivision Name: Other

#### General Information

- Exclusions: see Disclosure.
- Listing Terms: Cash,Conventional,FHA,VA Loan
- Ownership: Private
- Parcel Number: 06-8.0-28-001-000-105.000
- Property Sub Type: Single Family Residence
- Property Type: Residential

### Interior

#### Parking Information

- Garage Spaces: 0
- Garage: No

#### Beds/Baths

- Bathrooms Full: 1
- Bathrooms Half: 0
- Bathrooms Total: 1
- Bedrooms Total: 2

#### Building Interior

- Above Grade Finished Area: 962
- Below Grade Finished Area: 0

#### General Information

- Appliances: Cooktop,Built-In Oven
- Fireplace: No
- Fireplaces Total: 0
- Flooring: Carpet
- Heating: Forced Air,Natural Gas
- Laundry Features: In Basement
- Living Area: 962
- Rooms Total: 8

### Exterior

#### Parking Information

- Parking Features: Off Street

#### Lot Information

- Lot Features: Acreage,Corner Lot
- Lot Size Area: 1.25
- Lot Size Square Feet: 54450
- Lot Size Units: Acres
- Road Responsibility: Public Maintenance
- Road Surface Type: Paved
- Water Source: Public

#### Building Exterior/Construction

- Architectural Style: Traditional
- Construction Materials: Frame
- Patio And Porch Features: Patio,Screened
- Roof: Composition

#### General Information

- Other Structures: Outbuilding
- Sewer: Septic Tank

### Room Information

#### Room: Bedroom 2

- Level: First
- Length: 12
- Width: 12
- Features: All Carpet

#### Room: Bedroom 3

- Level: First
- Length: 12
- Width: 8
- Features: All Carpet

#### Room: Den

- Level: First
- Length: 12
- Width: 8
- Features: All Carpet

#### Room: Dining Room

- Level: First
- Length: 12
- Width: 13
- Features: All Carpet

#### Room: Enclosed Porch

- Level: First
- Length: 26
- Width: 5
- Features: All Carpet

#### Room: Kitchen

- Level: First
- Length: 11
- Width: 13
- Features: Kitchen Island,Pantry

- Level: First
- Length: 12
- Width: 13
- Features: All Carpet

### Schools

Hyde Elementary

- Grades: KG-05
- Public

Spring Garden Middle

- Grades: 06-08
- Public

Benton High

- Grades: 09-12
- Public

School data courtesy of LiveBy, Inc.

Ratings are based on a scale of 1-5, with 5 being the highest rating and 1 being the lowest rating. The schools displayed on this website are for informational purposes only and may not represent a complete or up-to-date list. School assignments are subject to change and should be verified directly with the local school district. Please contact the appropriate school district to confirm school zoning and enrollment eligibility for this property.

## History

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 11/21/2026 Source: Greater Heartland Region MLS | Added to Database | November 21, 2026 | |

### Turn 126 (Function)
[tool_response]
# Content from https://showcase.realestatedigital.com/property-details/10801-sw-bluff-rd-saint-joseph-mo-64504-290000542375?l=439802598

Page image: https://photos.prod.cirrussystem.net/993/53fc725123ad4341cd4c10658f1f277a/609331787.jpeg

10801 SW Bluff Road, St Joseph, MO 64504 | MLS 2643782 | Listing Information | Showcase 

 30 Photos

For Sale

 $189,900 

2 Beds

1 Baths

817 Sq. Ft. 

2.45 Acre Lot

# 10801 SW Bluff Road, St Joseph, MO 64504 

## About this property

Motivated Seller!! Perfect starter farmhouse or downgrade with country space! Come see this charming farm home sitting on over 2 acres just outside of St. Joseph. This 2 bed, 1 bath home has been renovated inside and out. Bonus finished attic space, storage room in basement, and appliances stay, making this move in ready! Windows, doors, flooring, cabinets, roof, insulation, and siding all 10 years old or less!! Plenty of space outdoors to entertain, garden, or simply relax. The barn/shed provide areas for animals if you're interested in having your very own farm, can be used as ample storage space or project areas! Don't miss this opportunity to create your own oasis!! Schedule a showing today!

Single Family Residential 

1912 Year Built 

Listing updated: 11/29/2026 7:13 PM Listed by: The Rare Group, BHG Kansas City Homes MLS#: 2643782

## Property details

### Detailed property information

#### Property & Location

##### Type & Built

- Property Type: Residential - Single Family 
- Year Built: 1912 
- Total Rooms: 2 
- Stories: 1.0 
- Construction: Frame 

##### Size

- Lot Size: 2.45 acres 
- Interior Size: 817 sqft 
- Above Ground: 817 sqft 
- Finished Area: 817 Sq. Ft. (approx) 

##### Location

- City: St Joseph 
- County: Buchanan 
- School District: Dekalb-Rushville 
- Subdivision: None 

##### Parking

- Description: Other 

##### Exterior Descriptions

- Exterior Type: Frame 
- Roof: Metal 

#### Interior

##### Beds & Baths

- Total Rooms: 2 
- Bedrooms: 2 
- Full Bathrooms: 1 
- Total Bathrooms: 1 

##### Appliances

- Included: Dishwasher, Dryer, Freezer, Microwave, Refrigerator, Gas Range, Washer 

##### Features

- Flooring: Laminate 
- Cooling: Electric 
- Heating: Heat Pump
- Basement: Yes

#### Room Information

##### Descriptions

- Kitchen: Refrigerator, Dishwasher, Gas Range, Microwave, Freezer 
- Basement: Unfinished 

#### Utilities

- Sewer: Septic Tank 

#### Schools

- District: Dekalb-Rushville 
- Elementary: Rushville 
- High: Dekalb-Rushville 

#### Financial Considerations

##### Terms & Conditions

- Ownership Type: Private 
- Terms: Cash, Conventional 

##### Tax Information

- Tax/Property ID: 12-5.0-22-000-000-020.000 
- Tax Amount:$629

 Median List Price Days On Market Properties For Sale 

### Sold Market Trends

 Median Sold Price Sales List Price Properties Sold Median Sq. Ft. Price 

 Arrows indicate 90 day trend | Source: Heartland MLS KS. Data calculation by Constellation1. 

## Area Information

## Nearby Schools

| Public Schools | Grades | Distance |
| --- | --- | --- |

| Private Schools | Grades | Distance |
| --- | --- | --- |

27081 Aliso Creek Rd, Aliso Viejo, CA 92656 Phone: (510) 250-5555 Privacy Policy | Terms

### Turn 127 (Function)
[tool_response]
# Content from https://www.gthomefinder.com/property-search/detail/42/VAST2053474/316-greenbank-rd-fredericksburg-va-22406/

Page image: https://cdn.listingphotos.sierrastatic.com/large/v1789329938/42/42_VAST2053474_01.jpg

316 Greenbank Rd Fredericksburg, VA 22406 | MLS VAST2053474

 

 

 

 

 

 Show All 17 Photos 

 For more information on this listing, contact us at: (540) 699-0005 (+15406990005) 

 Active 

 $235,000 -6% 

# 316 Greenbank Rd Fredericksburg, VA 22406 

 Detached Property Type 

 2 Beds 

 1 Baths 

 1,404 Sq. Ft. 

 1967 Year Built 

 Stafford County 

#### Listing Office

 Office Golden Eagle Realty

 Back on the market great investment opportunity with this 3-bedroom, 1-bathroom detached home on 1.02-acre lot, this property offers ample space for expansion or development. Septic tank plans available. The unfinished basement provides additional potential for creating extra living space or rental units, enhancing cash flow possibilities. Great location close to lake Mooney. Don't miss out on this opportunity to capitalize on a property with great potential! Owner is eager to sell. Bring your best offer. 

 MLS # VAST2053474 Monthly HOA N/A On Site 93 Days Last Updated 10/12/2026 

## Location

Zoom In

 

### Gillies Team Real Estate 

(540) 699-0005 (+15406990005)

## Property Details

### Community Information 

 Address 316 Greenbank Rd, Fredericksburg, VA 22406 

 County Stafford 

 City Fredericksburg 

 School District Stafford County Public Schools 

 Zip Code 22406 

 Neighborhood NONE AVAILABLE 

### Architecture 

 Bedrooms 2 

 Bathrooms 1 

 Year Built 1967 

 Stories 2 

 Construction Materials Aluminum Siding 

 Foundation Concrete Perimeter, Permanent 

 Basement Unfinished, Space For Rooms, Outside Entrance 

### Features / Amenities 

 Main Level Bedrooms 2 Sub Structure Types Above Grade, Below Grade Cooling Fuel Electric Heating Fuel Electric Hot Water Electric 

### Square Footage Finished Sq. Ft. 

 Above Grade 702 Below Grade 702 Total 1404 

### Property Features 

 Lot Size 1.02 Acres 

 Parking Dirt Driveway 

 Parking Included In List Price No 

 Driveway - # of Spaces 4 

 Sewer Septic Exists 

 Water Source Public 

 Zoning A2 

 Directions GPS 

### Tax and Financial Info 

 Tax Year 2026 Total Taxes $2,244 (paid Annually) Ownership Type Fee Simple Homeowners' Assoc. No 

## Mortgage Calculator

## Price Change History

| Date | Old Price | New Price | Percent Change |
| --- | --- | --- | --- |
| 9/13/2026 | $250,000 | $245,000 | -2% |
| 10/12/2026 | $245,000 | $235,000 | -4.1% |

## Walking and Transportation

Walk Score ®

Transit Score ®

Bike Score ®

## Schedule a Tour

 

Scheduling is free, and you can cancel anytime.

Listing Information Last Updated 10/12/2026

 Gillies Team Real Estate eXp Realty, Inc 51 Barrett Heights Rd Ste 101 Stafford, VA 22556 O: (540) 699-0005 (+15406990005) 0225187787 

 

 



### Turn 128 (Function)
[tool_response]
# Content from https://global.bhhs.com/homes-for-sale/3964-Township-Rd-124-Mount-Gilead-OH-43338-441930501

Page image: https://photos.prod.cirrussystem.net/712/cfa6a0cee807b2392ca08562aba0dbab/546050219.jpeg

FOR SALE $ 239,900 

# 3964 Township Rd 124 Mount Gilead, OH 43338 

 Single Family Residential

 3 Beds 

 2 Baths 

 2,326 Sq. Ft. 

 2.01 Acres Lot 

 

See All 16 Photos

 Courtesy: Steven Koleno - Beycome Brokerage Realty LLC Broker Phone: 804-656-5007 Agent: Agent Phone: ; 

#### Description for 3964 Township Rd 124 Mount Gilead, OH 43338 

Now with better price, 2,326 sq ft on 2 acres at $103/sq ft. 3 beds, 2 full baths, built 1991, on a quiet township road outside Mount Gilead. Vaulted knotty-pine great room, eat-in oak kitchen with a brick-faced island, butcher block and newer stainless fridge and gas range, whirlpool tub, upper-level extra space, partial basement, central air, no HOA. Priced for the work it needs: a roof repair over the kitchen wing and the great room floor were started and never finished. All of the necessary roofing and flooring materials are already on site and convey with the sale. The great room also needs its drywall finished. Spring water and septic. Sold as-is. The home next door on 5 acres sold for $315,000 in October. Do the work and keep the equity.

#### Property Details 

 MLS# 226042059 Property Type Single Family, Farmhouse, Traditional Bedrooms 3 County Morrow Bathrooms 2 Full Year Built 1991 

 Lot Size 2.01 Acres 

 Water Public Water Sewer Private Sewer 

 Living Area 2,326 Sq. Ft. 

School Information

 District MT GILEAD EVSD 5903 MOR CO. 

 Bathrooms 

 Full Baths: 2 Bathrooms Total: 2

 Interior Features 

Cooling
: Central Air

Heating
: Gas Heat. .

Common Walls
: No Common Walls

Basement
: Partial

Additional Interior Features
: Master Downstairs

 Exterior / Lot Features 

Parking
: No Garage.

 Financial Considerations 

 Tax/Property ID J26-001-00-250-00 Tax Amount $3,787 Tax Year 2025 

Terms: FHA, VA Loan 

#### Market Trends 

Active Market Trends

 Median list price Days On Market Properties For Sale 

Sold Market Trends

 Median sold price Sales-List Price Properties sold Median Sq. Ft. Price 

 Arrows indicate 90 day trend 

 Source: Columbus, OH Board of Realtors. Data Calculation by Constellation1. 

 2-4 pm 4-6 pm 

### This Property Has

### Turn 129 (Function)
[tool_response]
# Content from https://showcase.realestatedigital.com/property-details/6501-s-16th-st-saint-joseph-mo-64504-290000546202?l=437169737

Page image: https://photos.prod.cirrussystem.net/993/f4147596b64c6c6b59664c56ef628ce7/48382200.jpeg

6501 S 16th Street, St Joseph, MO 64504 | MLS 2635599 | Listing Information | Showcase 

 17 Photos

For Sale

 $245,000 

2 Beds

1 Baths

2,000 Sq. Ft. 

4.85 Acre Lot

# 6501 S 16th Street, St Joseph, MO 64504 

## About this property

The property sits atop a picturesque, wooded hill, this exceptional 4.85 acre property offers the perfect balance of privacy, natural beauty and country living. The property has many mature trees and scenic views, you will enjoy the tranquility of a secluded setting with usable land for recreation, horses or future improvements. The charming two-bedroom home is thoughtfully positioned to capture surrounding beauty and offers excellent potential for expansion including the opportunity to add additional rooms or customize the layout to fit your lifestyle. The large barn is established with equestrian amenities and room to grow. An added bonus is the amount of wildlife that will come right up to your door for visits!

Single Family Residential 

1927 Year Built 

2 car garage Parking 

Listing updated: 11/29/2026 7:13 PM

 Listed by: Anne Roseberry, RE/MAX PROFESSIONALS Agent License: 2024047320 

116 days on website 27 views 

## Property details

### Detailed property information

#### Property & Location

##### Type & Built

- Property Type: Residential - Single Family 
- Year Built: 1927 
- Total Rooms: 5 
- Stories: 2.0 
- Construction: Frame 

##### Size

- Lot Size: 4.85 acres 
- Interior Size: 2,000 sqft 
- Above Ground: 2,000 sqft 
- Finished Area: 2,000 Sq. Ft. (approx) 

##### Location

- City: St Joseph 
- County: Buchanan 
- School District: St. Joseph 
- Subdivision: Other 
- Development: Other 

##### Parking

- Garage Spaces: 2 
- Description: Converted Garage, Covered, Detached Garage, Garage Faces Side, Off Street 

##### Exterior Descriptions

- Exterior Type: Frame 
- Roof: Composition 
- Fence: Privacy 

##### Features

- Horses Allowed
- Fenced Yard
- Additional: Horses OK 

#### Interior

##### Beds & Baths

- Total Rooms: 5 
- Bedrooms: 2 
- Full Bathrooms: 1 
- Total Bathrooms: 1 

##### Features

- Cooling: Electric 
- Heating: Gas Heat 
- Fireplaces: 1 
- Basement: Yes

#### Room Information

##### Descriptions

- Basement: Unfinished 

#### Utilities

- Water: Public Water 
- Sewer: Septic Tank 

#### Schools

- District: St. Joseph 
- High: Benton 

#### Financial Considerations

##### Terms & Conditions

- Ownership Type: Private 
- Terms: Cash, Conventional 

##### Tax Information

- Tax/Property ID: 06-8.0-33-003-000-041.000 
- Tax Amount:$794

### Active Market Trends

 Median List Price Days On Market Properties For Sale 

### Sold Market Trends

 Median Sold Price Sales List Price Properties Sold Median Sq. Ft. Price 

 Arrows indicate 90 day trend | Source: Heartland MLS KS. Data calculation by Constellation1. 

## Area Information

## Nearby Schools

| Public Schools | Grades | Distance |
| --- | --- | --- |

| Private Schools | Grades | Distance |
| --- | --- | --- |

Arcadia Homes for Sale Bel Air Homes for Sale Beverly Hills Homes for Sale Los Angeles Homes for Sale Malibu Homes for Sale Santa Monica Homes for Sale 

27081 Aliso Creek Rd, Aliso Viejo, CA 92656 Phone: (510) 250-5555 Privacy Policy | Terms

### Turn 130 (Function)
[tool_response]
# Content from https://www.homescb.com/homes/143-High-Hill-Road/Jacksonville/NC/28540/183269143/

Page image: https://bt-photos.global.ssl.fastly.net/ncreg/1280_boomver_1_01f5fd782302828e4e90783aee329e48-1.jpg

143 High Hill Road, Jacksonville, NC 28540 (MLS #100613789) :: Coldwell Banker Sea Coast Advantage

# 143 High Hill Road 

 Jacksonville, NC 28540 

- $256,500
- STATUS: Active 
- ON SITE: 27 Days 
- MLS #: 100613789

 UPDATED: 68 min ago 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

## Description

Updated brick ranch home situated on 1.38 acres, conveniently located within a short drive of Camp Lejeune! This home features new LVP flooring throughout, fresh interior paint, and new light fixtures. The kitchen offers new granite countertops and a tile backsplash. Enjoy the spacious lot while still being close to Jacksonville's shopping and dining.

 $256,500 

- 3

BEDS
- 1.38

ACRES
- 2

BATHS
- 0

1/2 BATHS
- 1,659 

SQFT
- $155

$/SQFT

Neighborhood: Not In Subdivision 

Type: Single-Family Home

Built: 1960

County: Onslow 

Area: Jacksonville 

### School Information

 Elementary School: Other 

 Middle School: Southwest 

 High School: Dixon 

School District: Onslow 

### Description

Updated brick ranch home situated on 1.38 acres, conveniently located within a short drive of Camp Lejeune! This home features new LVP flooring throughout, fresh interior paint, and new light fixtures. The kitchen offers new granite countertops and a tile backsplash. Enjoy the spacious lot while still being close to Jacksonville's shopping and dining.

- ### Exterior Features

| Attached Carport Spaces | 1 |
| --- | --- |
| Attached Garage Spaces | 0 |
| Attached Garage YN | No |
| Carport Spaces | 1 |
| Construction Materials | Brick Wood Frame |
| Detached Garage Spaces | 0 |
| Entry Level | 1 |
| Exterior Finish | Brick |
| Fencing | None |
| Foundation Details | Crawl Space |
| Garage YN | No |
| Parking Features | Attached Carport |
| Parking Total | 0 |
| Patio And Porch Features | None |
| Roof | Architectural Shingle |
| Structure Type | Wood Frame Stick Built |
| View | None |
- ### Interior Features

| Basement | None |
| --- | --- |
| Building Area Total | 1659 |
| Cooling | Central Air |
| Cooling YN | Yes |
| Dining Room Type | Combination |
| Fireplace YN | No |
| Heating | Electric Heat Pump |
| Heating System Fuel Source | Electric |
| Heating YN | Yes |
| Interior Features | None |
| Levels | One |
| Primary Bedroom Level | Primary Living Area |
| Rooms | Utility Room Kitchen Bedroom 1 Bedroom 2 Living Room Master Bedroom |
| Rooms Total | 6 |
- ### Property Features

| Association YN | No |
| --- | --- |
| Cobra Zone YN | No |
| Frontage Type | See Remarks |
| Fuel Tank Owned Or Leased | Owned |
| Horse YN | No |
| In City Limits YN | No |
| Island Or Mainland | Mainland |
| Listing Terms | Cash Conventional USDA Loan VA Loan |
| New Construction YN | No |
| Property Sub Type | Single Family Residence |
| Road Frontage Type | City Street State Road |
| Secondary Subdivision | N/A |
| Sewer Provider | Septic Tank |
| Special Listing Conditions | Standard |
| Tax Amount | 1101.74 |
| Tax Year | 2026 |
| Utilities | Water Connected |
| Water Source | Public |
| Waterfront YN | No |
| Zoning | R-15 |

- Click to Interact

 Starting Address 

 Listing Address 

143 High Hill Road, Jacksonville, NC, 28540

 Directions 
- 

 The data relating to real estate on this web site comes in part from the Internet Data Exchange program of Hive MLS LLC, and is updated as of 2026-11-29T19:32:37.127. All information is deemed reliable but not guaranteed and should be independently verified. All properties are subject to prior sale, change, or withdrawal. Neither listing broker(s) nor Coldwell Banker Sea Coast Advantage shall be responsible for any typographical errors, misinformation, or misprints, and shall be held totally harmless from any damages arising from reliance upon these data. © 2026 Hive MLS LLC

#### 143 High Hill Road Jacksonville, NC 28540 

- Price: $256,500
- Status: Active
- On Site: 27 Days
- Updated: 68 min ago
- MLS #: 100613789

Area: Jacksonville

Elementary School: Other

Middle School: Southwest

High School: Dixon

School District: Onslow

###### Property Description

 Updated brick ranch home situated on 1.38 acres, conveniently located within a short drive of Camp Lejeune! This home features new LVP flooring throughout, fresh interior paint, and new light fixtures. The kitchen offers new granite countertops and a tile backsplash. Enjoy the spacious lot while still being close to Jacksonville's shopping and dining. 

Exterior Features

 Attached Carport Spaces 1 Attached Garage Spaces 0 Attached Garage YN No Carport Spaces 1 Construction Materials BrickWood Frame Detached Garage Spaces 0 Entry Level 1 Exterior Finish Brick Fencing None Foundation Details Crawl Space Garage YN No Parking Features Attached Carport Parking Total 0 Patio And Porch Features None Roof Architectural Shingle Structure Type Wood FrameStick Built View None 

Interior Features

 Basement None Building Area Total 1659 Cooling Central Air Cooling YN Yes Dining Room Type Combination Fireplace YN No Heating ElectricHeat Pump Heating System Fuel Source Electric Heating YN Yes Interior Features None Levels One Primary Bedroom Level Primary Living Area Rooms Utility Room Kitchen Bedroom 1 Bedroom 2 Living Room Master Bedroom Rooms Total 6 

 Association YN No Cobra Zone YN No Frontage Type See Remarks Fuel Tank Owned Or Leased Owned Horse YN No In City Limits YN No Island Or Mainland Mainland Listing Terms CashConventionalUSDA LoanVA Loan New Construction YN No Property Sub Type Single Family Residence Road Frontage Type City StreetState Road Secondary Subdivision N/A Sewer Provider Septic Tank Special Listing Conditions Standard Tax Amount 1101.74 Tax Year 2026 Utilities Water Connected Water Source Public Waterfront YN No Zoning R-15

### Turn 131 (Function)
[tool_response]
# Content from https://www.longandfoster.com/realestate/details/142745855/3827-nc-highway-772-walnut-cove-nc-27052

Page image: https://content.mediastg.net/dyna_images/mls/10239/405179.jpgx?h=1000&d=2026-10-28T14:33:00.7370000

3827 NC Highway 772, Walnut Cove, NC 27052 | MLS #1235350 | Long & Foster Real Estate

See All 47 Photos

- AI generated picture of this room painted and furnished
- Living Room
- Dining Room
- Dining Room
- Primary Bedroom
- Primary Bedroom
- Primary Bathroom
- bedroom
- office or could be used as a sleeping area
- laundry room
- Shed/storage building
- unfinished basement space

# 3827 NC Highway 772 Walnut Cove, NC 27052

Single Family · 2 Beds · 2 Full Baths · 1,660 Sq. ft. | 1.39 Acres

$260,000 Active 

## 3827 NC Highway 772 Overview

Time on Site:
: 75 days
Visits:
: 106

Welcome to this well-maintained brick ranch situated on 1.39 acres in Walnut Cove featuring 2 bedrooms, 2 full bathrooms, two-car garage, and a spacious unfinished basement. The primary bathroom has been recently renovated, while the remainder of the home provides an excellent opportunity for buyers to add their own personal touches and updates. Septic permit is for 2 bedrooms but the office and/or dining room could be used as sleeping areas as well. The shed in the back yard offers extra storage. Beyond the property, enjoy easy access to some of Stokes County’s best outdoor recreation. Spend the day hiking to waterfalls and scenic overlooks at Hanging Rock State Park, kayaking or fishing along the Dan River, or exploring nearby Danbury and Walnut Cove. With 1.39 acres, a spacious brick home, a two-car oversized garage, an unfinished basement, and a location convenient to both everyday necessities and outdoor adventures, you need to check this one out!

## 3827 NC Highway 772 Facts & Features

- Type Single Family
- Sq. ft. 1,660
- Price/Sq.ft.$157
- Lot 1.39 Acres

## Details

### General

#### Association/HOA

- Association: No

#### Building Information

- Year Built: 1960

#### Location/Region

- County Or Parish: Stokes
- Subdivision Name: None

#### Tax Information

- Tax Annual Amount: $1,325.00

#### General Information

- Listing Terms: Cash,Conventional,FHA,VA Loan
- Property Sub Type: Stick/Site Built
- Property Type: Residential
- Special Listing Conditions: Owner Sale
- Zoning: M-1

### Interior

#### Building Information

- Attic Description: Access Only
- Full Baths Lower: 0
- Full Baths Main: 2
- Full Baths Upper: 0
- Garage Description: Attached Garage,Side Load Garage
- Half Baths Lower: 0
- Half Baths Main: 0
- Half Baths Upper: 0
- Heated Finished SqftF Main: 1660
- Heating Fuel: Electric,Propane Gas
- Primary On Main: Yes
- Unfinished SqFt Basement: 540
- Water Heater: Electric

#### Parking Information

- Garage Spaces: 2

#### Beds/Baths

- Bathrooms Full: 2
- Bathrooms Half: 0
- Bathrooms Total: 2
- Bedrooms Total: 2

#### Building Interior

- Above Grade Finished Area: 1660
- Building Area Total: 2200

#### General Information

- Appliances: Oven, Built-In Range, Electric Water Heater
- Cooling: Central Air
- Fireplaces Total: 0
- Flooring: Carpet, See Remarks, Wood
- Heating: Heat Pump, Electric, Propane
- Interior Features: Ceiling Fan(s)
- Laundry Features: 2nd Dryer Connection,2nd Washer Connection,Main Level
- Levels: One
- Living Area: 1660
- Main Level Bathrooms: 2
- Rooms Total: 7

### Exterior

#### Parking Information

- Parking Features: Garage, Paved, Driveway, Attached, Garage Faces Side

#### Lot Information

- Lot Size Acres: 1.39
- Road Responsibility: Public Maintained Road
- Water Source: Shared Well

#### Building Exterior/Construction

- Architectural Style: Ranch
- Construction Materials: Brick, Vinyl Siding
- Structure Type: House

#### General Information

- Other Structures: Storage
- Pool Features: None
- Sewer: Private Sewer, Septic Tank

### Room Information

#### Room: Bedroom 2

- Level: Main
- Area: 127.36
- Area Units: Square Feet
- Dimensions: 10ft 11in x 11ft 8in
- Length: 11.67
- Width: 10.92
- Length/Width Units: Feet

#### Room: Dining Room

- Level: Main
- Area: 183.17
- Area Units: Square Feet
- Dimensions: 13ft 1in x 14ft 0in
- Length: 14
- Width: 13.08
- Length/Width Units: Feet

#### Room: Kitchen

- Level: Main
- Area: 190.17
- Area Units: Square Feet
- Dimensions: 13ft 7in x 14ft 0in
- Length: 14
- Width: 13.58
- Length/Width Units: Feet

#### Room: Laundry

- Level: Main
- Area: 108.36
- Area Units: Square Feet
- Dimensions: 6ft 11in x 15ft 8in
- Length: 15.67
- Width: 6.92
- Length/Width Units: Feet

#### Room: Living Room

- Level: Main
- Area: 271.01
- Area Units: Square Feet
- Dimensions: 13ft 2in x 20ft 7in
- Length: 20.58
- Width: 13.17
- Length/Width Units: Feet

- Level: Main
- Area: 122.59
- Area Units: Square Feet
- Dimensions: 10ft 7in x 11ft 7in
- Length: 11.58
- Width: 10.58
- Length/Width Units: Feet

#### Room: Primary Bedroom

- Level: Main
- Area: 194.75
- Area Units: Square Feet
- Dimensions: 13ft 8in x 14ft 3in
- Length: 14.25
- Width: 13.67
- Length/Width Units: Feet

Enjoy the sense of confidence knowing your Long & Foster full team can handle it all. Your agent is supported by a team of specialists in Mortgage, Insurance, Title, Inspection, Moving and Property Management who are there to guide you every step of the way. They’ll make sure things run smoothly, closing happens on time, and you arrive at your dream home according to plan.

##### Accolades:

98 % Customer Satisfaction 

4.8 311 Reviews 

##### Top Services:

- Buying
- Selling
- Rental Properties
- Investment Properties
- Luxury Properties

- Be your guide with expert knowledge of your area
- Help find your home and offer objective information and opinions
- Stand in your corner during negotiations
- Assist with paperwork and details to get you to closing
- Connect you to vendors if work is needed

Our mortgage affiliate, Prosperity Home Mortgage, will get you approved for a mortgage before shopping for a home. This will make your offer stand out and give you an edge in a highly competitive market. If you are already pre-approved, no problem, we can take a “second look” and try to get you even better terms.

##### Accolades:

97 % Customer Satisfaction 

5.0 3,803 Reviews 

##### Top Services:

- Fixed & adjustable rate mortgages
- FHA and VA mortgage programs
- Rapid Close™
- USDA Loans

- Full suite of mortgage programs to meet your specific needs
- Friendly professionals guide through every step of the loan process
- We help you find and lock in on the market’s best interest rate
- We work closely with your title company to ensure accurate closing

We help you make good decisions when you’re buying a home and learn how to be a better homeowner after you move-in. We streamline your inspection journey, provide thorough and accurate results, and get you to closing peacefully. Schedule a confirmed inspection online 24x7.

##### Accolades:

97 % Customer Satisfaction 

5.0 240 Reviews 

##### Top Services:

- Home Inspection
- Radon Gas
- Termite Inspection
- Test Indoor Air Quality
- Pay at Closing*

- Scheduling online 24x7 confirm a convenient date & time for you & your agents
- High-tech journey makes it easy to sign agreement, make payment, view reports
- One stop shop for home, radon & termite
- Knowledgeable, friendly inspectors teach you about your home and property
- Custom homeowner’s manual teaches you how to maintain your home

* A Long & Foster exclusive benefit. If you work with RGS Title or Sage Title Group and Insight Inspections, your can enjoy a $55 discount and the flexibility to pay for the inspection at settlement. This new approach combines the best of both the title and inspection worlds, creating a seamless and integrated journey.

We carefully examine your new home’s title, get your legal documents in order, and safeguard your investment. With a team of specialists who expect the unexpected, you can anticipate an on-time, worry-free closing.

##### Accolades:

97 % Customer Satisfaction 

4.9 Reviews 

##### Top Services:

- Title Search & Status
- Title Insurance
- Document Prep
- Closing Coordination
- Filing & Recording

- Ensure that there are no unresolved claims or liens on your home’s title
- Help secure insurance against unexpected title challenges
- Prepare closing paperwork to ensure documents are in compliance with laws
- Coordinate with all parties to schedule final closing
- File & record your paperwork with the courthouse

We help you secure the proper coverage at a competitive price to protect your largest investment — your home. Our insurance agents work closely with you to understand your risk exposures, educate you on your options, protect you from the unexpected, and develop insurance strategies to offer ongoing service to address your ever-changing insurance needs.

##### Accolades:

98 % Customer Satisfaction 

4.9 77 Reviews 

- Home Insurance
- Auto Insurance
- Umbrella Insurance
- Motorcycle, Boat, RV and more

- Specialize in real estate and bundle other policies for savings
- Work with 10+ leading carriers to secure the best coverage at the best cost
- Save you time by shopping for you
- We’re independent - we find and present you with the best offers and let you decide
- Guide you with ongoing service and support

We ensure a smooth, stress-free move so you can start enjoying your new home as soon as you move in. Whether you’re headed down the street or across the country, our moving specialists will make sure you don’t have to lift a finger.

##### Accolades:

98 % Customer Satisfaction 

4.6 953 Reviews 

##### Top Services:

- Packing & Unpacking
- Decluttering
- Storage
- Local or Long Distance
- International Moving

- 30-minute guided virtual survey with next business day Guaranteed quote
- Best Price Guarantee*†
- 2-months free storage*‡
- $20,000 full value protection*
- Personal move concierge - from first call until last box is delivered

* Long & Foster Customers Only. † Examples of qualified movers: any major van line (United, Mayflower, Atlas, North American, etc) for local: JK, Hilldrup, Town and Country, Able, Interstate, All my Sons, Olympia, Gentle Giant. ‡ 2 Months Free Storage Program: If you’re moving from DE, MD, DC or VA and to DE, MD, DC or VA, we offer 2 months of free storage for all of the contents of your home. There is no charge for the storage of the items for 2 months. There is a cost for pickup of the items to go to storage and for delivery of items from storage to the new home.

We are the next generation of property management. With our streamlined processes, best-in-class service, and transparent financial updates, we help investors achieve financial success through real estate.

##### Accolades:

98 % Customer Satisfaction 

4.8 120 Reviews 

##### Top Services:

- Property Surveys
- Marketing
- Tenant Screening
- Maintenance
- Lease Enforcement

- We’ll guide and help identify the right properties to invest in
- Use of smart devices, predictive data and analytics to help maintain properties
- Get more free time when we handle billing and payments
- We continuously monitor state and federal landlord/tenant laws
- Become more knowledgeable with quarterly portfolio reviews & guidance

- Real Estate

Enjoy the sense of confidence knowing your Long & Foster full team can handle it all. Your agent is supported by a team of specialists in Mortgage, Insurance, Title, Inspection, Moving and Property Management who are there to guide you every step of the way. They’ll make sure things run smoothly, closing happens on time, and you arrive at your dream home according to plan.

##### Accolades:

98 % Customer Satisfaction 

4.8 311 Reviews 

##### Top Services:

- Buying
- Selling
- Rental Properties
- Investment Properties
- Luxury Properties

##### Key Advantages:

- Be your guide with expert knowledge of your area
- Help find your home and offer objective information and opinions
- Stand in your corner during negotiations
- Assist with paperwork and details to get you to closing
- Connect you to vendors if work is needed
- Mortgage

Our mortgage affiliate, Prosperity Home Mortgage, will get you approved for a mortgage before shopping for a home. This will make your offer stand out and give you an edge in a highly competitive market. If you are already pre-approved, no problem, we can take a “second look” and try to get you even better terms.

##### Accolades:

97 % Customer Satisfaction 

5.0 3,803 Reviews 

##### Top Services:

- Fixed & adjustable rate mortgages
- FHA and VA mortgage programs
- Rapid Close™
- USDA Loans

##### Key Advantages:

- Full suite of mortgage programs to meet your specific needs
- Friendly professionals guide through every step of the loan process
- We help you find and lock in on the market’s best interest rate
- We work closely with your title company to ensure accurate closing
- Title

We carefully examine your new home’s title, get your legal documents in order, and safeguard your investment. With a team of specialists who expect the unexpected, you can anticipate an on-time, worry-free closing.

##### Accolades:

97 % Customer Satisfaction 

4.9 Reviews 

##### Top Services:

- Title Search & Status
- Title Insurance
- Document Prep
- Closing Coordination
- Filing & Recording

##### Key Advantages:

- Ensure that there are no unresolved claims or liens on your home’s title
- Help secure insurance against unexpected title challenges
- Prepare closing paperwork to ensure documents are in compliance with laws
- Coordinate with all parties to schedule final closing
- File & record your paperwork with the courthouse
- Insurance

We help you secure the proper coverage at a competitive price to protect your largest investment — your home. Our insurance agents work closely with you to understand your risk exposures, educate you on your options, protect you from the unexpected, and develop insurance strategies to offer ongoing service to address your ever-changing insurance needs.

##### Accolades:

98 % Customer Satisfaction 

4.9 77 Reviews 

##### Top Services:

- Home Insurance
- Auto Insurance
- Umbrella Insurance
- Motorcycle, Boat, RV and more

##### Key Advantages:

- Specialize in real estate and bundle other policies for savings
- Work with 10+ leading carriers to secure the best coverage at the best cost
- Save you time by shopping for you
- We’re independent - we find and present you with the best offers and let you decide
- Guide you with ongoing service and support
- Inspection

We help you make good decisions when you’re buying a home and learn how to be a better homeowner after you move-in. We streamline your inspection journey, provide thorough and accurate results, and get you to closing peacefully. Schedule a confirmed inspection online 24x7.

##### Accolades:

97 % Customer Satisfaction 

5.0 240 Reviews 

##### Top Services:

- Home Inspection
- Radon Gas
- Termite Inspection
- Test Indoor Air Quality
- Pay at Closing*

##### Key Advantages:

- Scheduling online 24x7 confirm a convenient date & time for you & your agents
- High-tech journey makes it easy to sign agreement, make payment, view reports
- One stop shop for home, radon & termite
- Knowledgeable, friendly inspectors teach you about your home and property
- Custom homeowner’s manual teaches you how to maintain your home

* A Long & Foster exclusive benefit. If you work with RGS Title or Sage Title Group and Insight Inspections, your can enjoy a $55 discount and the flexibility to pay for the inspection at settlement. This new approach combines the best of both the title and inspection worlds, creating a seamless and integrated journey.
- Moving

We ensure a smooth, stress-free move so you can start enjoying your new home as soon as you move in. Whether you’re headed down the street or across the country, our moving specialists will make sure you don’t have to lift a finger.

##### Accolades:

98 % Customer Satisfaction 

4.6 953 Reviews 

##### Top Services:

- Packing & Unpacking
- Decluttering
- Storage
- Local or Long Distance
- International Moving

##### Key Advantages:

- 30-minute guided virtual survey with next business day Guaranteed quote
- Best Price Guarantee*†
- 2-months free storage*‡
- $20,000 full value protection*
- Personal move concierge - from first call until last box is delivered

* Long & Foster Customers Only. † Examples of qualified movers: any major van line (United, Mayflower, Atlas, North American, etc) for local: JK, Hilldrup, Town and Country, Able, Interstate, All my Sons, Olympia, Gentle Giant. ‡ 2 Months Free Storage Program: If you’re moving from DE, MD, DC or VA and to DE, MD, DC or VA, we offer 2 months of free storage for all of the contents of your home. There is no charge for the storage of the items for 2 months. There is a cost for pickup of the items to go to storage and for delivery of items from storage to the new home.
- Property Management

We are the next generation of property management. With our streamlined processes, best-in-class service, and transparent financial updates, we help investors achieve financial success through real estate.

##### Accolades:

98 % Customer Satisfaction 

4.8 120 Reviews 

##### Top Services:

- Property Surveys
- Marketing
- Tenant Screening
- Maintenance
- Lease Enforcement

##### Key Advantages:

- We’ll guide and help identify the right properties to invest in
- Use of smart devices, predictive data and analytics to help maintain properties
- Get more free time when we handle billing and payments
- We continuously monitor state and federal landlord/tenant laws
- Become more knowledgeable with quarterly portfolio reviews & guidance

## 3827 NC Highway 772 Neighborhood

### Community

#### 27052 (Walnut Cove) Demographics

45 Median Age

96 Population Density (per sq. mile)

21% College Educated

$46,097 Estimated Median Income

3,093 Estimated Total Home Owners

1,164 Estimated Total Renters

73% / 27% Estimated Owner / Renter Divide

2 Estimated Average Household Size

Community data courtesy of LiveBy, Inc.

### Schools

#### Middle Schools

Public

Southeastern Stokes Middle School

- Grades: 06 - 08
- Enrollment: 413

#### High Schools

Public

South Stokes High School

- Grades: 09 - 12
- Enrollment: 538

School data courtesy of LiveBy, Inc. School ratings are based on a scale of 1-5, with 5 being the highest rating and 1 being the lowest rating.

## 3827 NC Highway 772 Monthly Cost

### $1,315 Estimated Monthly Cost*

Price

* All calculations are estimates and provided by Reliance Network, for informational purposes only. Actual amounts may vary.** Assumes 6.50% APR, 20% down payment, and conventional 30-year fixed rate first mortgage. Rates cited are for instructional purposes only; current rates are subject to change at any time without notice. You should not make any decisions based simply on the information provided. Additional required amounts such as taxes, insurance, homeowner association dues, assessments, mortgage insurance premiums, flood insurance or other such required payments should also be considered. Contact your mortgage company for current rates and additional information. Any mortgage broker or insurance agent that may appear is independent and is not affiliated with, endorsed by, or provided by the MLS.

## 3827 NC Highway 772 Market Data

### Based on the last 30 days in this zip code

$2,240,699 Average List Price

$656 Average Price per Square Foot

0 Properties Sold

171 Average Days on Market

3 Properties for Sale

Calculations provided by Reliance Network

## 3827 NC Highway 772 History

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 10/18/2026 Source: Triad MLS | Price Reduction | $260,000 -2.8% | |
| 9/30/2026 Source: Triad MLS | Price Reduction | $267,500 -2.7% | |
| 9/15/2026 Source: Triad MLS | Added to Database | September 15, 2026 | |

### Turn 132 (Function)
[tool_response]
# Content from https://www.realtracs.com/listings/7705468/address/1521-randolph-drive-sw-cleveland-tn-37311

Page image: https://www.realtracs.com/listings/7705468/photos/primary-photo?signature=iJyBw2Sgp5CjnIK5vXrclIkdKEHsojC7Tfd7ea6iNgJVX&highRes=true

1521 Randolph Drive SW Cleveland, TN 37311

### Listing Reported

Photo Gallery 1521 Randolph Drive SW 

1521 Randolph Drive SW

 $269,900 $260/sqft

#### 1521 Randolph Drive SW Cleveland, TN 37311 

 3 Beds, 1 Bath, 1040 SqFt, 2.070 Acres 

 $269,900 $260/sqft

#### 1521 Randolph Drive SW Cleveland, TN 37311 

 3 Beds, 1 Bath, 1040 SqFt, 2.070 Acres 

- MLS

3630753 | Ext # 1545570
- Status

Active
- Year Built

1963 Existing
- County

Bradley County, TN
- Subdivision

None
- Class - Type

Residential - Site Built
- Annual Taxes

 $1,240 | 057F N 004.00
- Days On Market

27
- Source

 Greater Chattanooga REALTORS, courtesy of RE/MAX Experience 

Public Remarks: Enjoy room to spread out while staying close to Cleveland! Situated on 2.07 acres, this 3-bedroom, 1-bath home offers a spacious yard with plenty of room for gardening, outdoor activities, or simply relaxing outside. The convenient location keeps you close to Cleveland's shopping, dining, and everyday essentials while giving you extra space to enjoy at home. A detached one-car garage provides useful storage for tools, lawn equipment, and hobbies. Whether you're purchasing your first home or looking for a home with a generous yard, 1521 Randolph Dr SW is one to see. Schedule your showing today! 

Rooms and Dimensions

 No listing data available 

Room Totals and Square Footage

| TOTAL | 3 Beds | 1 Full Bath | 0 Half Bath | 1,040 SqFt / Tax Record |
| --- | --- | --- | --- | --- |

Lot

- Acres 

 2.07 / Agent Calculated 

- Lot Size 

 irregular 

- Acres 

 2.07 / Agent Calculated 
- Lot Size 

 irregular 

Structure

- Basement 

 None 
- Construction 

 Other, Vinyl Siding 
- Foundation 

 Block 
- Parking (Carport) 

 1 / Attached 
- Parking (Garage) 

 Detached 

- Parking (Open) 

 Concrete 
- Roof 

 Other 
- Stories 

 1 
- Style 

 Ranch 

- Basement 

 None 
- Construction 

 Other, Vinyl Siding 
- Foundation 

 Block 
- Parking (Carport) 

 1 / Attached 
- Parking (Garage) 

 Detached 
- Parking (Open) 

 Concrete 
- Roof 

 Other 
- Stories 

 1 
- Style 

 Ranch 

Utilities and Appliances

- Water & Sewer 

 Well Water / Septic Tank 
- Heating & Cooling 

 Central Heat, Central Air Cooling 
- Appliances 

 Dishwasher, Electric Oven, Electric Range, Microwave 

- Association 

 No HOA 

Schools

- Elementary 

 Blythe-Bower Elementary 
- Middle 

 Cleveland Middle 
- High 

 Cleveland High 

- List Agent 

 Hunter Munck / (423) 244-6214 (4232446214)
- List Office 

 RE/MAX Experience (423) 790-3086 (4237903086)

- List Agent 

 Hunter Munck / (423) 244-6214 (4232446214)
- List Office 

 RE/MAX Experience (423) 790-3086 (4237903086)

- Listing Detail 

 Exclusive Right To Sell / Standard 
- Deed Book / Page 

 3070 / 199 
- Financing 

 FHA, Other, VA, Conventional 

- List Date 

 11/2/26 
- Original List Price 

 $279,900 

- Listing Detail 

 Exclusive Right To Sell / Standard 
- Deed Book / Page 

 3070 / 199 
- Financing 

 FHA, Other, VA, Conventional 
- List Date 

 11/2/26 
- Original List Price 

 $279,900 

No documents or links available

1521 Randolph Drive SW Cleveland, TN 37311

| Date | Event | Price | DOM | | | |
| --- | --- | --- | --- | --- | --- | --- |
| 11/24/2026 | Price: -$10,000 11/24/2026 | $269,900 | | 11/02/2026 | Active 11/02/2026 | $279,900 |

| 11/24/2026 | Price: -$10,000 11/24/2026 | $269,900 | 11/02/2026 | Active 11/02/2026 | $279,900 |
| --- | --- | --- | --- | --- | --- |

 Based on the current listing status, showings cannot currently be scheduled for this listing. Contact the listing agent for more information. 

 Listing Agent Hunter Munck 

Flood Hazard Area (100yr)

### Turn 133 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.reecenichols.com/realestate/details/40541839/2920-pear-street-st-joseph-mo-64503"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://global.bhhs.com/homes-for-sale/7711-Hallsboro-Road-S-Whiteville-NC-28472-441597119"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.howardhanna.com/property/87-denholm-road-mifflintown-pa-17059-420005588199"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://global.bhhs.com/homes-for-sale/425-Colonial-Landing-Road-SE-Bolivia-NC-28422-436737812"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.compass.com/homedetails/4405-Old-Troy-Pike-Dayton-OH-45404/288RVU_pid/"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.carolinacoastalgroup.com/homes/8206-Sidbury-Road/Wilmington/NC/28411/180146593/"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.longandfoster.com/realestate/details/66765932/1437-sandy-cross-road-burlington-nc-27217"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.capcenter.com/homes/real-estate/225-n-clover-lane-harrisburg-pa-17112"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://usdaproperties.com/property/ga/30735/5425163596/"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find a public broker page for 1521 Randolph Cleveland that is not RealTracs login.","search_term":"1521 Randolph Drive SW Cleveland TN 37311 RE/MAX listing 3630753"}
- namespace: cursor
- toolName: WebSearch

### Turn 134 (Function)
[tool_response]
# Content from https://www.reecenichols.com/realestate/details/40541839/2920-pear-street-st-joseph-mo-64503

Page image: https://content.mediastg.net/dyna_images/mls/10313/689858.jpeg?h=1000&d=2026-09-22T06:50:28.6400000

See All 46 Photos

- Virtually Staged Photo
- Virtually Staged Photo
- Virtually Staged Photo
- Virtually Staged Photo
- Virtually Staged Photo

# 2920 Pear Street St Joseph, MO 64503

Single Family · 2 Beds · 1 Full Bath · 2 Half Baths · 1,299 Sq. ft. | 2.00 Acres

$249,990 Pending 

## 2920 Pear Street Overview

Visits:
: 124

Looking for space to work, create, store, or spread out? 2920 Pear Street offers roughly 2 acres in St. Joseph along with a standout 30x40 attached shop featuring 10-foot ceilings, insulation, a half bath, large windows, and a wood-burning stove. The home offers 2 bedrooms, 1 full bath and 1 half bath, original hardwood floors, flexible bonus space, and a full basement with an egress window. Recent updates include HVAC in 2021 and new windows throughout in 2023. Solid block-and-stucco construction helps keep the interior surprisingly quiet, while the acreage and shop create possibilities you simply don't find with a typical in-town property. If you need room for vehicles, tools, hobbies, projects, or just more breathing room, this one deserves a look.

## 2920 Pear Street Facts & Features

- Type Single Family
- Sq. ft. 1,299
- Price/Sq.ft.$192
- Lot 2.00 Acres

## Details

### General

#### Association/HOA

- Association Fee: 0
- Association Fee Frequency: None
- Association: No

#### School Information

- School District: St. Joseph
- Elementary School: Hyde
- Middle Or Junior School: Truman
- High School: Central

#### Building Information

- Year Built: 1935

#### Location/Region

- County Or Parish: Buchanan
- MLS Area Major: 1131 - Buchanan Co SW-N=I-36;S=Co Line;E=I-29;W=M
- Subdivision Name: Other

#### General Information

- Listing Terms: Cash,Conventional
- Ownership: Private
- Parcel Number: 06-8.0-27-002-002-010.000
- Property Sub Type: Single Family Residence
- Property Type: Residential
- Special Listing Conditions: As Is

### Interior

#### Parking Information

- Garage Spaces: 4
- Garage: Yes

#### Beds/Baths

- Bathrooms Full: 1
- Bathrooms Half: 2
- Bathrooms Total: 3
- Bedrooms Total: 2

#### Building Interior

- Above Grade Finished Area: 1299
- Below Grade Finished Area: 0

#### General Information

- Appliances: Cooktop,Refrigerator,Electric Range
- Fireplace Features: Gas,Wood Burning
- Fireplace: Yes
- Fireplaces Total: 2
- Flooring: Laminate,Wood
- Heating: Forced Air
- Living Area: 1299
- Rooms Total: 9

### Exterior

#### Parking Information

- Parking Features: Attached,Garage Door Opener

#### Lot Information

- Lot Size Area: 87120
- Lot Size Square Feet: 87120
- Lot Size Units: Square Feet
- Water Source: Public

#### Building Exterior/Construction

- Construction Materials: Block,Frame
- Patio And Porch Features: Porch
- Roof: Composition

#### General Information

- Other Structures: Shed(s)
- Sewer: Septic Tank

### Room Information

#### Room: Bathroom 1

- Level: First
- Length: 8
- Width: 9

#### Room: Bedroom 2

- Level: First
- Length: 10
- Width: 12

#### Room: Bonus Room

- Level: First
- Length: 10
- Width: 12

#### Room: Dining Room

- Level: First
- Length: 11
- Width: 11

#### Room: Half Bath

- Level: First
- Length: 6
- Width: 6

#### Room: Kitchen

- Level: First
- Length: 9
- Width: 11

#### Room: Living Room

- Level: First
- Length: 24
- Width: 13

- Level: First
- Length: 31
- Width: 40

#### Room: Primary Bedroom

- Level: First
- Length: 11
- Width: 13

## 2920 Pear Street Neighborhood

### Community

#### 64503 (St Joseph) Demographics

40 Median Age

798 Population Density (per sq. mile)

22% College Educated

$47,315 Estimated Median Income

3,233 Estimated Total Home Owners

1,606 Estimated Total Renters

67% / 33% Estimated Owner / Renter Divide

3 Estimated Average Household Size

Community data courtesy of LiveBy, Inc.

### Schools

#### Elementary Schools

Public

Hyde Elementary

- Grades: KG - 05
- Enrollment: 352

#### Middle Schools

Public

Truman Middle

- Grades: 07 - 08
- Enrollment: 486

#### High Schools

Public

Central High

- Grades: 09 - 12
- Enrollment: 1733

School data courtesy of LiveBy, Inc. School ratings are based on a scale of 1-5, with 5 being the highest rating and 1 being the lowest rating.

## 2920 Pear Street Monthly Cost

### $1,264 Estimated Monthly Cost*

## 2920 Pear Street Market Data

### Based on the last 30 days in this zip code

$214,669 Average List Price

$126 Average Price per Square Foot

9 Properties Sold

61 Average Days on Market

47 Properties for Sale

Calculations provided by Reliance Network

## 2920 Pear Street History

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 10/30/2026 Source: Greater Heartland Region MLS | Status Change | Pending | |
| 9/22/2026 Source: Greater Heartland Region MLS | Added to Database | September 22, 2026 | |

 Email Us (clientcare@reecenichols.com) 913.945.3704 (9139453704)

### Turn 135 (Function)
[tool_response]
# Content from https://global.bhhs.com/homes-for-sale/7711-Hallsboro-Road-S-Whiteville-NC-28472-441597119

Page image: https://photos.prod.cirrussystem.net/169/2d2c44a12a86c3d87228c69db2c5339c/672276293.jpeg

Pending $ 95,000 

# 7711 Hallsboro Road S Whiteville, NC 28472 

 Single Family Residential

 2 Beds 

 1 Baths 

 960 Sq. Ft. 

 1.27 Acres Lot 

 

See All 16 Photos

 Courtesy: Shawn Bowman - SKB Global Enterprises, Inc. 

#### Description for 7711 Hallsboro Road S Whiteville, NC 28472 

Affordable housing does exist. Take advantage of this older brick ranch home just outside of Whiteville. This smaller 2 bedroom 1 bathroom home would be a perfect start home or an opportunity to downsize. Enjoy this low maintenance home in a quiet, rural setting off of Hallsboro Rd. Take advantage before this opportunity slips away. Offers will be reviewed after the property has been exposed on the MLS for 7 calendar days

#### Property Details 

 MLS# 100613644 Property Type Single Family, 1 Story Bedrooms 2 County Columbus Bathrooms 1 Full Year Built 1975 

 Lot Size 1.27 Acres 

 Water Private Water Stories 1 Construction Brick, Frame Sewer Septic Tank 

 Living Area 960 Sq. Ft. 

 Total Rooms 4 Garage Yes - 1 space Carport: Yes - 1 space Development Not In Subdivision Available Utilities Cable Available Other Utilities Cable Available 

School Information

 District Columbus County Schools Elementary Hallsboro / Artesia Elementary Middle Hallsboro High Whiteville 

 Bathrooms 

 Full Baths: 1 Bathrooms Total: 1

 Detailed Room Information 

Laundry
: Washer Hookup, In Kitchen

Kitchen
: Vented Exhaust Fan, Electric Range, Refrigerator

 Interior Features 

Appliances
: Vented Exhaust Fan, Refrigerator, Electric Range

Flooring
: Tile, Laminate, Carpet

Cooling
: Central Air, Heat Pump

Heating
: Electric Heating. Heat Pump, Forced Air.

Plumbing
: Electric Water Heater

Basement
: Crawl Space

Doors/Windows
: Window Coverings

Accessibility
: Ramps. Accessible Approach with Ramp.

 Exterior / Lot Features 

Parking
: 1 Garage Spaces. 1 Carport Spaces. 1 Parking Spaces. Covered, Concrete, Paved, Attached Garage Carport.

Exterior
: Brick, Frame

Patio
: Covered, Front Porch

Roof
: Shingle

Lot Dimensions
: 285x242x203x211

Zoning
: Residential

Fence
: None

Additional Exterior/Lot Features
: Front Porch.

 Driving Directions HWY 130 E to Hallsboro Rd. Home on Right.

 Financial Considerations 

 assessments $70,500 In Foreclosure 

 Tax/Property ID 1117.00-45-4435.000 Tax Amount $526 Tax Year 2026 

Terms: Cash, Conventional, FHA, USDA Loan, VA Loan 

#### Market Trends 

Active Market Trends

 Median list price Days On Market Properties For Sale 

Sold Market Trends

 Median sold price Sales-List Price Properties sold Median Sq. Ft. Price 

 Arrows indicate 90 day trend 

### This Property Has

### Turn 136 (Function)
[tool_response]
# Content from https://www.howardhanna.com/property/87-denholm-road-mifflintown-pa-17059-420005588199

Page image: https://photos.prod.cirrussystem.net/1774/705b4dd97afb7a6b2647f3d7870f6463/4278693330.jpeg?d=l

87 DENHOLM ROAD, Mifflintown, PA 17059, Listing ID PAJT2013032 - Howard Hanna

# 87 DENHOLM ROAD Mifflintown, PA 17059 

 Pending

 $175,000 Est. Mortgage: $1,107/mo Get Pre-Qualified 

 Pending 

 

beds

3

 baths

2

type

Single Family Home

sq.ft.

1,296

Listing ID

 Single Family Home 

Country setting with this 3 bedroom, 2 full bath Modular (NOT a doublewide) home situated on 1.36 acres in Milford Twp! Newer metal roof! Electric BB heat plus Pellet stove in the dining room! Some windows replaced AND all others are there to be installed. 200 AMP service! Garden shed! 10x20 Wood shed. Large 60x40 Steel Hut Garage/outbuilding! 60x40 old pole barn used for storage only. Silo. Old milk house has no roof. Storage sheds. Well and standard septic on site.

## Property Details

school district

Juniata County

architecture

Modular/Pre-Fabricated

taxes

$1,847.00

built

1978

stories

1

Listing ID

PAJT2013032

Garage Size

8

### Interior Features

- Electric heat
- Baseboard heat
- No cooling
- Electric water heater
- Full basement
- Basement laundry

### Exterior Features

- School district: JUNIATA COUNTY
- Garage
- Detached parking
- Detached garage
- Garage spaces: 8
- Frame exterior
- Lot acreage is: 1.36
- Lot sqft: 59241
- Subdivision: NONE AVAILABLE
- Lot number: 045
- Metal roof
- Gravel driveway
- Well water
- Septic system
- Electric Type: 200+ Amp Service
- Building design: House
- Levels in property: One
- Total square feet: 1296
- Total above grade finished sq ft: 1296
- Living square feet: 1296
- For sale
- Tax year: 2026
- Pets allowed

### Room Details

- Bedrooms on main floor: 3
- Baths on main floor: 2

 Courtesy of: 

Century 21 Above and Beyond

## Call (855) 464-2662 (8554642662)

855-GO-HANNA We are standing by to assist you.

Have you been pre-approved for a mortgage?

855-GO-HANNA We are standing by to assist you.

It's okay to estimate. Our Mortgage Loan Originators can help you find and compare home loan rates.

Most loans require at least 3% down.

Your information is protected by TLS encryption.

### Turn 137 (Function)
[tool_response]
# Content from https://global.bhhs.com/homes-for-sale/425-Colonial-Landing-Road-SE-Bolivia-NC-28422-436737812

Page image: https://photos.prod.cirrussystem.net/169/548931937416d5b9812dc855670ca848/1765520910.jpeg

FOR SALE $ 220,000 

# 425 Colonial Landing Road SE Bolivia, NC 28422 

 Single Family Residential

 2 Beds 

 1 

 Baths 

1 Half 

 952 Sq. Ft. 

 1.06 Acres Lot 

 

See All 52 Photos

 Courtesy: Jessica R Knight - Kinstle & Company LLC. 

#### Description for 425 Colonial Landing Road SE Bolivia, NC 28422 

Exciting property opportunity with renovation head start located in Bolivia, NC, on the Lockwood Folly River. Situated in the Vineyard Landing, this home is tucked away on a private, 1-acre sanctuary lined with mature shade trees and fruit trees, walnut, fig and mulberry. Featuring its own private access to the river! The elevated main living level offers a bright open layout with 2 bedrooms and 1.5 bathrooms, illuminated by large double-hung windows that frame picturesque views. The home features durable block construction, a floored attic space with pull-down stairs, and a spacious enclosed ground level that is perfect for storage or a workshop. No HOA, the community features a private boat launch for residents just down the street on Launch Drive. This property is an excellent opportunity to bring your vision to life! While fully livable, this home is the perfect canvas for your custom coastal retreat or a profitable rental property. Call today and schedule your private tour!

#### Property Details 

 MLS# 100593291 Property Type Single Family, 1 Story Bedrooms 2 County Brunswick Bathrooms 1 Full/1 Half Year Built 2000 

 Lot Size 1.06 Acres 

 Water Well Stories 1 Construction Block, Concrete, Stucco, See Remarks Sewer Septic Tank 

 Living Area 952 Sq. Ft. 

 Total Rooms 4 Development Vineyard Landing 

School Information

 District Brunswick County Schools Elementary Supply Middle Cedar Grove High West Brunswick 

 Bathrooms 

 Full Baths: 1 1/2 Baths: 1 Bathrooms Total: 2

 Detailed Room Information 

Kitchen
: Electric Oven, Refrigerator, Dishwasher, Microwave

 Interior Features 

Appliances
: Electric Oven, Washer, Refrigerator, Dishwasher, Microwave

Flooring
: See Remarks

Cooling
: Window/Wall Unit, Other

Heating
: Electric Heating. .

Plumbing
: Electric Water Heater

Additional Interior Features
: Ceiling Fan(s)

 Exterior / Lot Features 

Parking
: Unpaved.

Exterior
: Stucco, Block

Patio
: Deck, Front Porch, Rear Porch

Roof
: Shingle

Lot View
: River

Lot Dimensions
: 70x469x105x38x545

Zoning
: Co-R-7500

Fence
: None

Additional Exterior/Lot Features
: Front Porch, Rear Porch, Deck.

 Driving Directions 

From hwy NC 211 and NC 17 head NE on hwy 17 N 1 mile, turn right on Benton Rd SE .7 miles, turn right onto Orchard Ln Se .7 miles, turn right onto Colonial landing rd se .3 miles

 Financial Considerations 

 assessments $169,760 

 Tax/Property ID 168ea033 Tax Amount $681 Tax Year 2025 

Terms: Cash, Conventional 

#### Market Trends 

Active Market Trends

 Median list price Days On Market Properties For Sale 

Sold Market Trends

 Median sold price Sales-List Price Properties sold Median Sq. Ft. Price 

 Arrows indicate 90 day trend 

 2-4 pm 4-6 pm 

### This Property Has

Enter an address to view actual drive times with traffic from this property

Here is the weekday INRIX Drive Time from this property to . 

 Courtesy: Art Ricks - Berkshire Hathaway HomeServices Carolina Premier Properties 

$237,850 

549 Timbercrest Circle SE Bolivia, NC 28422 

4 bd 2.5 ba 1,807 sq. ft 

 Information is deemed reliable but is not guaranteed.

### Turn 138 (Function)
[tool_response]
Error fetching URL https://www.compass.com/homedetails/4405-Old-Troy-Pike-Dayton-OH-45404/288RVU_pid/: Error fetching URL, status code: 406 Not Acceptable

### Turn 139 (Function)
[tool_response]
# Content from https://www.carolinacoastalgroup.com/homes/8206-Sidbury-Road/Wilmington/NC/28411/180146593/

Page image: https://bt-photos.global.ssl.fastly.net/ncreg/1280_boomver_1_e8b557b7e4f08ed0a87bc11e3cfb491e-1.jpg

8206 Sidbury Road, Wilmington, NC 28411 (MLS #100596247) :: Carolina Coastal Group

# 8206 Sidbury Road 

 Wilmington, NC 28411 

- $215,000
- STATUS: Active 
- ON SITE: 106 Days 
- MLS #: 100596247

 UPDATED: 56 min ago 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

## Description

Presented for sale is this classic brick ranch-style home on almost 2 acres of land on the edge of Wilmington. This mature 3 bedroom/1bathroom home is surrounded by mature trees giving it great privacy and is loaded with potential. Enjoy a quiet and peaceful country setting while being just minutes away from Porter's Neck, Hampstead, and our beautiful local beaches. With a little ''sweat equity'', this home offers tremendous opportunity with plenty of room for expansion. Located outside of Wilmington City limits and with no HOA, this property gives a potential buyer tremendous flexibility to use their imagination on almost 2 acres of land. Call today to set up your private showing and begin building your little peaceful retreat just outside of Wilmington!

 $215,000 

- 3

BEDS
- 1.87

ACRES
- 1

BATHS
- 0

1/2 BATHS
- 1,292 

SQFT
- $166

$/SQFT

Neighborhood: Not In Subdivision 

Built: 1976

Area: Wilmington 

### School Information

 Elementary School: Castle Hayne 

 Middle School: Holly Shelter 

 High School: Laney 

School District: New Hanover 

### Description

Presented for sale is this classic brick ranch-style home on almost 2 acres of land on the edge of Wilmington. This mature 3 bedroom/1bathroom home is surrounded by mature trees giving it great privacy and is loaded with potential. Enjoy a quiet and peaceful country setting while being just minutes away from Porter's Neck, Hampstead, and our beautiful local beaches. With a little ''sweat equity'', this home offers tremendous opportunity with plenty of room for expansion. Located outside of Wilmington City limits and with no HOA, this property gives a potential buyer tremendous flexibility to use their imagination on almost 2 acres of land. Call today to set up your private showing and begin building your little peaceful retreat just outside of Wilmington!

- ### Exterior Features

| Attached Garage Spaces | 0 |
| --- | --- |
| Attached Garage YN | No |
| Carport Spaces | 0 |
| Construction Materials | Brick Wood Frame |
| Detached Garage Spaces | 0 |
| Entry Level | 1 |
| Exterior Finish | Brick |
| Fencing | None |
| Foundation Details | Crawl Space |
| Garage YN | No |
| Parking Features | Off Street Unpaved |
| Parking Total | 0 |
| Patio And Porch Features | Deck |
| Roof | Shingle |
| Structure Type | Wood Frame Stick Built |
| View | None |
- ### Interior Features

| Appliances | Dishwasher |
| --- | --- |
| Building Area Total | 1292 |
| Cooling | Central Air |
| Cooling YN | Yes |
| Dining Room Type | Combination |
| Fireplace YN | No |
| Heating | Electric Forced Air |
| Heating System Fuel Source | Electric |
| Heating YN | Yes |
| Interior Features | Ceiling Fan(s) |
| Levels | One |
| Primary Bedroom Level | Primary Living Area |
| Rooms | Bedroom 2 Bathroom 1 Living Room Kitchen Bedroom 1 Bedroom 3 |
| Rooms Total | 6 |
- ### Property Features

| Association YN | No |
| --- | --- |
| Frontage Type | See Remarks |
| In City Limits YN | No |
| Island Or Mainland | Mainland |
| Listing Terms | Cash |
| New Construction YN | No |
| Property Sub Type | Single Family Residence |
| Road Frontage Type | City Street State Road |
| Secondary Subdivision | N/A |
| Sewer Provider | Septic Tank |
| Special Listing Conditions | Standard |
| Tax Amount | 1319.84 |
| Tax Year | 2025 |
| Utilities | None |
| Water Source | Well |
| Waterfront Features | None |
| Waterfront YN | No |
| Zoning | R-15 |

### Listing History

| Date | Days Ago | Event | New Price |
| --- | --- | --- | --- |
| Oct 6, 2026 | 54 days ago | Price Reduced : $-10,000 (-4.44%) | $215,000 |
| Aug 14, 2026 | 107 days ago | New on market | $225,000 |

- Click to Interact

 Starting Address 

 Listing Address 

8206 Sidbury Road, Wilmington, NC, 28411

 Directions 
- 

#### 8206 Sidbury Road Wilmington, NC 28411 

- Price: $215,000
- Status: Active
- On Site: 106 Days
- Updated: 56 min ago
- MLS #: 100596247

| 3 Beds | 1 Baths | 0 ½ Baths | 1.87 Acres | 1,292 SQFT | $166 $/SQFT | 1976 Built |
| --- | --- | --- | --- | --- | --- | --- |

Neighborhood: Not In Subdivision

County: New Hanover

Area: Wilmington

Elementary School: Castle Hayne

Middle School: Holly Shelter

High School: Laney

School District: New Hanover

###### Property Description

 Presented for sale is this classic brick ranch-style home on almost 2 acres of land on the edge of Wilmington. This mature 3 bedroom/1bathroom home is surrounded by mature trees giving it great privacy and is loaded with potential. Enjoy a quiet and peaceful country setting while being just minutes away from Porter's Neck, Hampstead, and our beautiful local beaches. With a little ''sweat equity'', this home offers tremendous opportunity with plenty of room for expansion. Located outside of Wilmington City limits and with no HOA, this property gives a potential buyer tremendous flexibility to use their imagination on almost 2 acres of land. Call today to set up your private showing and begin building your little peaceful retreat just outside of Wilmington! 

Exterior Features

 Attached Garage Spaces 0 Attached Garage YN No Carport Spaces 0 Construction Materials BrickWood Frame Detached Garage Spaces 0 Entry Level 1 Exterior Finish Brick Fencing None Foundation Details Crawl Space Garage YN No Parking Features Off StreetUnpaved Parking Total 0 Patio And Porch Features Deck Roof Shingle Structure Type Wood FrameStick Built View None 

Interior Features

 Appliances Dishwasher Building Area Total 1292 Cooling Central Air Cooling YN Yes Dining Room Type Combination Fireplace YN No Heating ElectricForced Air Heating System Fuel Source Electric Heating YN Yes Interior Features Ceiling Fan(s) Levels One Primary Bedroom Level Primary Living Area Rooms Bedroom 2 Bathroom 1 Living Room Kitchen Bedroom 1 Bedroom 3 Rooms Total 6 

Property Features

 Association YN No Frontage Type See Remarks In City Limits YN No Island Or Mainland Mainland Listing Terms Cash New Construction YN No Property Sub Type Single Family Residence Road Frontage Type City StreetState Road Secondary Subdivision N/A Sewer Provider Septic Tank Special Listing Conditions Standard Tax Amount 1319.84 Tax Year 2025 Utilities None Water Source Well Waterfront Features None Waterfront YN No Zoning R-15 

Carolina Coastal Group

514 N Howe St

Southport NC, 28461

 514 N Howe St, Southport, NC 28461 

 910-338-0456

### Turn 140 (Function)
[tool_response]
# Content from https://www.longandfoster.com/realestate/details/66765932/1437-sandy-cross-road-burlington-nc-27217

Page image: https://content.mediastg.net/dyna_images/mls/10225/247915.jpgx?h=1000&d=2026-10-28T09:16:15.4170000

1437 Sandy Cross Road, Burlington, NC 27217 | MLS #10200547 | Long & Foster Real Estate

See All 34 Photos

- 1437-Sandy-Cross-101
- 1437-Sandy-Cross-100
- 1437-Sandy-Cross-103
- 1437-Sandy-Cross-107
- 1437-Sandy-Cross-110
- 1437-Sandy-Cross-115
- 1437-Sandy-Cross-124
- 1437-Sandy-Cross-128
- 1437-Sandy-Cross-127
- 1437-Sandy-Cross-132
- 1437-Sandy-Cross-102
- 1437-Sandy-Cross-104
- 1437-Sandy-Cross-105
- 1437-Sandy-Cross-106
- 1437-Sandy-Cross-108
- 1437-Sandy-Cross-109
- 1437-Sandy-Cross-111
- 1437-Sandy-Cross-113
- 1437-Sandy-Cross-112
- 1437-Sandy-Cross-129
- 1437-Sandy-Cross-130
- 1437-Sandy-Cross-131
- 1437-Sandy-Cross-133
- 1437-Sandy-Cross-123
- 1437-Sandy-Cross-125
- 1437-Sandy-Cross-126
- 1437-Sandy-Cross-121
- 1437-Sandy-Cross-122
- 1437-Sandy-Cross-114
- 1437-Sandy-Cross-116
- 1437-Sandy-Cross-117
- 1437-Sandy-Cross-118
- 1437-Sandy-Cross-119
- 1437-Sandy-Cross-120

# 1437 Sandy Cross Road Burlington, NC 27217

Single Family · 2 Beds · 2 Full Baths · 2,274 Sq. ft. | 3.93 Acres

$234,900 Pending 

## 1437 Sandy Cross Road Overview

Visits:
: 112

Nearly 4 acres in eastern Alamance County with room to make it your own! This 1957 brick ranch sits on two parcels totaling approximately 3.93 acres with a pond, a barn/storage building, a detached garage with separate storage, and a children's play structure. The main level offers 2 bedrooms and a full bath. The partially finished walkout basement adds a second full bath, laundry and flexible bonus space for an office or playroom, plus an enclosed sunroom. Private well and septic, no HOA, outside city limits. Sold as-is. Bring your vision!

## 1437 Sandy Cross Road Facts & Features

- Type Single Family
- Sq. ft. 2,274
- Price/Sq.ft.$103
- Lot 3.93 Acres

## Details

### General

#### Association/HOA

- Association: No

#### School Information

- Elementary School: Alamance Burlington - Haw River Elementary
- Middle Or Junior School: Alamance Burlington - Woodlawn Middle
- High School: Alamance Burlington - Eastern Alamance High

#### Building Information

- New Construction: No
- Year Built: 1957

#### Location/Region

- Country: US
- County Or Parish: Alamance
- Subdivision Name: Not in a Subdivision

#### Tax Information

- Tax Annual Amount: 1364.74
- Tax Assessed Value: 233688
- Tax Year: 2026

#### General Information

- Disclosures: Lead Based Paint
- Listing Terms: Cash,Conventional,FHA,VA Loan,USDA Loan
- Parcel Number: 150088
- Property Sub Type: Single Family Residence
- Property Type: Residential
- Senior Community: No
- Special Listing Conditions: In Foreclosure

### Interior

#### Parking Information

- Garage Spaces: 2.0
- Garage: Yes

#### Beds/Baths

- Bathrooms Full: 2
- Bathrooms Half: 0
- Bathrooms Total: 2
- Bedrooms Total: 2

#### Building Interior

- Above Grade Finished Area: 1104.0
- Above Grade Finished Area Source: Appraiser
- Below Grade Finished Area: 1170.0
- Below Grade Finished Area Source: Appraiser
- Building Area Total: 2274.0

#### General Information

- Appliances: Free-Standing Range,Free-Standing Refrigerator,Refrigerator
- Common Walls: No Common Walls
- Fireplace: No
- Flooring: Hardwood,Luxury Vinyl,Vinyl
- Foundation Details: Block
- Interior Features: Built-in Features,Ceiling Fan(s)
- Laundry Features: In Basement
- Levels: One
- Living Area: 2274.0
- Main Level Bathrooms: 1
- Main Level Bedrooms: 2
- Rooms Total: 13
- Stories: 1

### Exterior

#### Parking Information

- Parking Features: Attached,Detached,Driveway,Garage,Storage,Workshop in Garage

#### Lot Information

- Lot Features: Pond on Lot
- Lot Size Acres: 3.93
- Lot Size Area: 3.93
- Lot Size Square Feet: 171190.8
- Lot Size Units: Acres
- Road Responsibility: Public Maintained Road
- Road Surface Type: Paved
- Water Source: Private,Well

#### Building Exterior/Construction

- Architectural Style: Ranch
- Attached Garage: Yes
- Construction Materials: Brick,Vinyl Siding
- Patio And Porch Features: Enclosed,Front Porch
- Roof: Asphalt,Shingle
- Structure Type: House,Site Built

#### General Information

- Exterior Features: Playground,Rain Gutters,Storage
- Other Structures: Barn(s),Garage(s),Outbuilding,Second Garage,Storage,Workshop
- Road Frontage Type: State Road
- Sewer: Septic Tank
- Utilities: Electricity Available,Natural Gas Available

### Room Information

- Level: Additional
- Dimensions: 32.0 x 23.5
- Length: 32.00
- Width: 23.50
- Description: storage building

#### Room: Workshop

- Level: Additional
- Dimensions: 17.8 x 11.0
- Length: 17.80
- Width: 11.00

#### Room: Family Room

- Level: Basement
- Dimensions: 20.6 x 19.0
- Length: 20.60
- Width: 19.00

#### Room: Laundry

- Level: Basement
- Dimensions: 5.0 x 17.0
- Length: 5.00
- Width: 17.00
- Description: utility/laundry

- Level: Basement
- Dimensions: 15.8 x 13.2
- Length: 15.80
- Width: 13.20
- Description: unfinished basement

- Level: Basement
- Dimensions: 18.0 x 6.8
- Length: 18.00
- Width: 6.80
- Description: patio

- Level: Basement
- Dimensions: 12.8 x 22.1
- Length: 12.80
- Width: 22.10

- Level: Main
- Dimensions: 11.0 x 12.0
- Length: 11.00
- Width: 12.00

- Level: Main
- Dimensions: 9.9 x 12.0
- Length: 9.90
- Width: 12.00

- Level: Main
- Dimensions: 11.6 x 16.4
- Length: 11.60
- Width: 16.40

- Level: Main
- Dimensions: 16.5 x 12.0
- Length: 16.50
- Width: 12.00

- Level: Main
- Dimensions: 12.0 x 5.3
- Length: 12.00
- Width: 5.30
- Description: porch

- Level: Main
- Dimensions: 12.2 x 12.0
- Length: 12.20
- Width: 12.00

##### Accolades:

98 % Customer Satisfaction 

4.8 311 Reviews 

- Buying
- Selling
- Rental Properties
- Investment Properties
- Luxury Properties

- Be your guide with expert knowledge of your area
- Help find your home and offer objective information and opinions
- Stand in your corner during negotiations
- Assist with paperwork and details to get you to closing
- Connect you to vendors if work is needed

Our mortgage affiliate, Prosperity Home Mortgage, will get you approved for a mortgage before shopping for a home. This will make your offer stand out and give you an edge in a highly competitive market. If you are already pre-approved, no problem, we can take a “second look” and try to get you even better terms.

##### Accolades:

97 % Customer Satisfaction 

5.0 3,803 Reviews 

- Fixed & adjustable rate mortgages
- FHA and VA mortgage programs
- Rapid Close™
- USDA Loans

- Full suite of mortgage programs to meet your specific needs
- Friendly professionals guide through every step of the loan process
- We help you find and lock in on the market’s best interest rate
- We work closely with your title company to ensure accurate closing

We help you make good decisions when you’re buying a home and learn how to be a better homeowner after you move-in. We streamline your inspection journey, provide thorough and accurate results, and get you to closing peacefully. Schedule a confirmed inspection online 24x7.

##### Accolades:

97 % Customer Satisfaction 

5.0 240 Reviews 

- Home Inspection
- Radon Gas
- Termite Inspection
- Test Indoor Air Quality
- Pay at Closing*

- Scheduling online 24x7 confirm a convenient date & time for you & your agents
- High-tech journey makes it easy to sign agreement, make payment, view reports
- One stop shop for home, radon & termite
- Knowledgeable, friendly inspectors teach you about your home and property
- Custom homeowner’s manual teaches you how to maintain your home

* A Long & Foster exclusive benefit. If you work with RGS Title or Sage Title Group and Insight Inspections, your can enjoy a $55 discount and the flexibility to pay for the inspection at settlement. This new approach combines the best of both the title and inspection worlds, creating a seamless and integrated journey.

We carefully examine your new home’s title, get your legal documents in order, and safeguard your investment. With a team of specialists who expect the unexpected, you can anticipate an on-time, worry-free closing.

##### Accolades:

97 % Customer Satisfaction 

4.9 Reviews 

- Title Search & Status
- Title Insurance
- Document Prep
- Closing Coordination
- Filing & Recording

- Ensure that there are no unresolved claims or liens on your home’s title
- Help secure insurance against unexpected title challenges
- Prepare closing paperwork to ensure documents are in compliance with laws
- Coordinate with all parties to schedule final closing
- File & record your paperwork with the courthouse

We help you secure the proper coverage at a competitive price to protect your largest investment — your home. Our insurance agents work closely with you to understand your risk exposures, educate you on your options, protect you from the unexpected, and develop insurance strategies to offer ongoing service to address your ever-changing insurance needs.

##### Accolades:

98 % Customer Satisfaction 

4.9 77 Reviews 

- Home Insurance
- Auto Insurance
- Umbrella Insurance
- Motorcycle, Boat, RV and more

- Specialize in real estate and bundle other policies for savings
- Work with 10+ leading carriers to secure the best coverage at the best cost
- Save you time by shopping for you
- We’re independent - we find and present you with the best offers and let you decide
- Guide you with ongoing service and support

We ensure a smooth, stress-free move so you can start enjoying your new home as soon as you move in. Whether you’re headed down the street or across the country, our moving specialists will make sure you don’t have to lift a finger.

##### Accolades:

98 % Customer Satisfaction 

4.6 953 Reviews 

- Packing & Unpacking
- Decluttering
- Storage
- Local or Long Distance
- International Moving

- 30-minute guided virtual survey with next business day Guaranteed quote
- Best Price Guarantee*†
- 2-months free storage*‡
- $20,000 full value protection*
- Personal move concierge - from first call until last box is delivered

* Long & Foster Customers Only. † Examples of qualified movers: any major van line (United, Mayflower, Atlas, North American, etc) for local: JK, Hilldrup, Town and Country, Able, Interstate, All my Sons, Olympia, Gentle Giant. ‡ 2 Months Free Storage Program: If you’re moving from DE, MD, DC or VA and to DE, MD, DC or VA, we offer 2 months of free storage for all of the contents of your home. There is no charge for the storage of the items for 2 months. There is a cost for pickup of the items to go to storage and for delivery of items from storage to the new home.

We are the next generation of property management. With our streamlined processes, best-in-class service, and transparent financial updates, we help investors achieve financial success through real estate.

##### Accolades:

98 % Customer Satisfaction 

4.8 120 Reviews 

- Property Surveys
- Marketing
- Tenant Screening
- Maintenance
- Lease Enforcement

- We’ll guide and help identify the right properties to invest in
- Use of smart devices, predictive data and analytics to help maintain properties
- Get more free time when we handle billing and payments
- We continuously monitor state and federal landlord/tenant laws
- Become more knowledgeable with quarterly portfolio reviews & guidance

- Real Estate

Enjoy the sense of confidence knowing your Long & Foster full team can handle it all. Your agent is supported by a team of specialists in Mortgage, Insurance, Title, Inspection, Moving and Property Management who are there to guide you every step of the way. They’ll make sure things run smoothly, closing happens on time, and you arrive at your dream home according to plan.

##### Accolades:

98 % Customer Satisfaction 

4.8 311 Reviews 

##### Top Services:

- Buying
- Selling
- Rental Properties
- Investment Properties
- Luxury Properties

##### Key Advantages:

- Be your guide with expert knowledge of your area
- Help find your home and offer objective information and opinions
- Stand in your corner during negotiations
- Assist with paperwork and details to get you to closing
- Connect you to vendors if work is needed
- Mortgage

Our mortgage affiliate, Prosperity Home Mortgage, will get you approved for a mortgage before shopping for a home. This will make your offer stand out and give you an edge in a highly competitive market. If you are already pre-approved, no problem, we can take a “second look” and try to get you even better terms.

##### Accolades:

97 % Customer Satisfaction 

5.0 3,803 Reviews 

##### Top Services:

- Fixed & adjustable rate mortgages
- FHA and VA mortgage programs
- Rapid Close™
- USDA Loans

##### Key Advantages:

- Full suite of mortgage programs to meet your specific needs
- Friendly professionals guide through every step of the loan process
- We help you find and lock in on the market’s best interest rate
- We work closely with your title company to ensure accurate closing
- Title

We carefully examine your new home’s title, get your legal documents in order, and safeguard your investment. With a team of specialists who expect the unexpected, you can anticipate an on-time, worry-free closing.

##### Accolades:

97 % Customer Satisfaction 

4.9 Reviews 

##### Top Services:

- Title Search & Status
- Title Insurance
- Document Prep
- Closing Coordination
- Filing & Recording

##### Key Advantages:

- Ensure that there are no unresolved claims or liens on your home’s title
- Help secure insurance against unexpected title challenges
- Prepare closing paperwork to ensure documents are in compliance with laws
- Coordinate with all parties to schedule final closing
- File & record your paperwork with the courthouse
- Insurance

We help you secure the proper coverage at a competitive price to protect your largest investment — your home. Our insurance agents work closely with you to understand your risk exposures, educate you on your options, protect you from the unexpected, and develop insurance strategies to offer ongoing service to address your ever-changing insurance needs.

##### Accolades:

98 % Customer Satisfaction 

4.9 77 Reviews 

##### Top Services:

- Home Insurance
- Auto Insurance
- Umbrella Insurance
- Motorcycle, Boat, RV and more

##### Key Advantages:

- Specialize in real estate and bundle other policies for savings
- Work with 10+ leading carriers to secure the best coverage at the best cost
- Save you time by shopping for you
- We’re independent - we find and present you with the best offers and let you decide
- Guide you with ongoing service and support
- Inspection

We help you make good decisions when you’re buying a home and learn how to be a better homeowner after you move-in. We streamline your inspection journey, provide thorough and accurate results, and get you to closing peacefully. Schedule a confirmed inspection online 24x7.

##### Accolades:

97 % Customer Satisfaction 

5.0 240 Reviews 

##### Top Services:

- Home Inspection
- Radon Gas
- Termite Inspection
- Test Indoor Air Quality
- Pay at Closing*

##### Key Advantages:

- Scheduling online 24x7 confirm a convenient date & time for you & your agents
- High-tech journey makes it easy to sign agreement, make payment, view reports
- One stop shop for home, radon & termite
- Knowledgeable, friendly inspectors teach you about your home and property
- Custom homeowner’s manual teaches you how to maintain your home

* A Long & Foster exclusive benefit. If you work with RGS Title or Sage Title Group and Insight Inspections, your can enjoy a $55 discount and the flexibility to pay for the inspection at settlement. This new approach combines the best of both the title and inspection worlds, creating a seamless and integrated journey.
- Moving

We ensure a smooth, stress-free move so you can start enjoying your new home as soon as you move in. Whether you’re headed down the street or across the country, our moving specialists will make sure you don’t have to lift a finger.

##### Accolades:

98 % Customer Satisfaction 

4.6 953 Reviews 

##### Top Services:

- Packing & Unpacking
- Decluttering
- Storage
- Local or Long Distance
- International Moving

##### Key Advantages:

- 30-minute guided virtual survey with next business day Guaranteed quote
- Best Price Guarantee*†
- 2-months free storage*‡
- $20,000 full value protection*
- Personal move concierge - from first call until last box is delivered

* Long & Foster Customers Only. † Examples of qualified movers: any major van line (United, Mayflower, Atlas, North American, etc) for local: JK, Hilldrup, Town and Country, Able, Interstate, All my Sons, Olympia, Gentle Giant. ‡ 2 Months Free Storage Program: If you’re moving from DE, MD, DC or VA and to DE, MD, DC or VA, we offer 2 months of free storage for all of the contents of your home. There is no charge for the storage of the items for 2 months. There is a cost for pickup of the items to go to storage and for delivery of items from storage to the new home.
- Property Management

We are the next generation of property management. With our streamlined processes, best-in-class service, and transparent financial updates, we help investors achieve financial success through real estate.

##### Accolades:

98 % Customer Satisfaction 

4.8 120 Reviews 

##### Top Services:

- Property Surveys
- Marketing
- Tenant Screening
- Maintenance
- Lease Enforcement

##### Key Advantages:

- We’ll guide and help identify the right properties to invest in
- Use of smart devices, predictive data and analytics to help maintain properties
- Get more free time when we handle billing and payments
- We continuously monitor state and federal landlord/tenant laws
- Become more knowledgeable with quarterly portfolio reviews & guidance

## 1437 Sandy Cross Road Neighborhood

### Community

#### 27217 (BURLINGTON) Demographics

37 Median Age

304 Population Density (per sq. mile)

22% College Educated

$45,233 Estimated Median Income

9,052 Estimated Total Home Owners

5,042 Estimated Total Renters

64% / 36% Estimated Owner / Renter Divide

3 Estimated Average Household Size

Community data courtesy of LiveBy, Inc.

### Schools

#### High Schools

Public

ABSS Early College at ACC

- Grades: 09 - 12
- Enrollment: 247

School data courtesy of LiveBy, Inc. School ratings are based on a scale of 1-5, with 5 being the highest rating and 1 being the lowest rating.

## 1437 Sandy Cross Road Monthly Cost

### $1,188 Estimated Monthly Cost*

Price

Property Taxes (annual)

* All calculations are estimates and provided by Reliance Network, for informational purposes only. Actual amounts may vary.** Assumes 6.50% APR, 20% down payment, and conventional 30-year fixed rate first mortgage. Rates cited are for instructional purposes only; current rates are subject to change at any time without notice. You should not make any decisions based simply on the information provided. Additional required amounts such as taxes, insurance, homeowner association dues, assessments, mortgage insurance premiums, flood insurance or other such required payments should also be considered. Contact your mortgage company for current rates and additional information. Any mortgage broker or insurance agent that may appear is independent and is not affiliated with, endorsed by, or provided by the MLS.

## 1437 Sandy Cross Road Market Data

### Based on the last 30 days in this zip code

$304,892 Average List Price

$192 Average Price per Square Foot

14 Properties Sold

113 Average Days on Market

118 Properties for Sale

Calculations provided by Reliance Network

## 1437 Sandy Cross Road History

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 11/5/2026 Source: Triad MLS | Status Change | Pending AB | |
| 11/5/2026 Source: Triad MLS | Status Change | Pending | |
| 10/28/2026 Source: Triad MLS | Added to Database | October 28, 2026 | |

### Turn 141 (Function)
[tool_response]
# Content from https://www.capcenter.com/homes/real-estate/225-n-clover-lane-harrisburg-pa-17112

Page image: https://photos.prod.cirrussystem.net/1774/ca195bab12ea0647c80468c29c7d436b/1658898901.jpeg

225 N Clover Lane, Harrisburg, PA, 17112 | MLS PADA2066420 | CapCenter

See all 2 photos

New Listing

1 / 2

See all 2 photos

See all 2 photos

# 225 N Clover Lane

Harrisburg, PA, 17112

$219,999

- 3 beds
- 1 bath
- 1,288 sq ft
- 1.69 acres
- 1930 year built
- 5 days on market

Questions? Call (804) 648-4357 (1-804-648-4357)

## About this home

- Attached garage
- Basement
- Hardwood floors

Bring your vision and explore the possibilities! This 3-bedroom home sits on approximately 1.69 acres 🏞️ of flat, usable land, offering a unique opportunity for homeowners, investors, and entrepreneurs alike. Whether you envision renovating the existing home into your dream property, exploring the possibility of subdivision or future development, or transforming the detached garage into a workshop, studio, or potential business space (subject to zoning and municipal approvals), the opportunities are worth exploring. The property also features an attached garage, detached garage, and plenty of usable outdoor space to bring your ideas to life📍. Looking for a property where you can add value, create something special, and make it your own? This is your opportunity to see the potential and turn your vision into reality. Schedule your showing today‼️

## Location

Google Maps

## Property details

Important details

Status

COMING SOON-BRIGHT

Date listed

11/24/2026

Time on Market

5 days

Property Type

Single Family Residence

List Price

$219,999

Price/Sq. Ft

$171

Living area

1,288 sq. feet

Lot Size

1.69 acres

Year Built

1930

County

DAUPHIN

Community

NONE AVAILABLE

HOA

No

Interior details

Bathrooms

1 Full

Basement

Walk-Out Access

Heating

Oil, Heat Pump

Cooling

Window Unit(s), Electric

Rooms

3 Bedrooms

Building & lot

### Building

Architectural Style

Raised Ranch/Rambler

Living Area

1,288 sq ft

Property Type

Single Family Residence

Year Built

1930

Flooring

Wood

Roof

Shingle

Construction

Block

### Lot Info

Lot Size

1.69 acres

Lot Size (Sq Ft)

73,616 sq ft

Parcel Number

68-024-227-000-0000

### Exterior Features

Pool

No

### Parking

Parking Features

Oversized, Gravel, Off Street, On Street, Garage, Driveway, Attached, Detached

Garage

Yes (Attached)

### Ownership

Community details

### School Districts

High

CENTRAL DAUPHIN

### Utilities

Sewer

Septic Tank

Water

Well

### Neighborhood

Subdivision

NONE AVAILABLE

HOA

No

Zoning

RESIDENTIAL

### Taxes & Assessment

Tax Assessed Value

$75,400

Annual Tax

$2,244

Tax Year

2026

## Listing information

Listing Details

Service

Full Service

MLS System

Bright

MLS ID

PADA2066420

MLS Status

COMING SOON-BRIGHT

Listed by: Iron Valley Real Estate of Central PA

*View disclosures

### Headquarters

4461 Cox Road, Glen Allen, VA 23060 Office: Mon–Fri, 8:30 am–5 pm All offices →

### Client Relations

(800) 968-5844 (+18009685844) Mon–Fri, 8:30 am–5 pm customerservice@capcenter.com

CapCenter - Why pay closing costs if you don't have to? CapCenter is your local provider of mortgage & realty services. ZERO Closing Costs, ZERO Hassles. Licensed in VA, DC, MD, NC, SC, GA, FL, PA, OH, KY, WI, and TN. CapCenter is a top-rated real estate services provider and ZERO Closing Costs mortgage lender headquartered in Glen Allen, Virginia near Richmond, Virginia.

### Turn 142 (Function)
[tool_response]
# Content from https://usdaproperties.com/property/ga/30735/5425163596/

Page image: https://ap.rdcpix.com/786d38f1a08023c8f60afcaeef1d9807l-m930899660x.jpg

128 W Nance Springs Rd, Resaca, GA 30735 — USDA Eligible

# 128 W Nance Springs Rd

Resaca, GA 30735

 

$194,900

128 W Nance Springs Rd, Resaca, GA

✓ USDA Eligible$0 down payment may be available

Price reduced

📅 Listed 2026-09-21

## Why USDA?

- $0 down payment
- Competitive interest rates
- Low & no-PMI programs
- Flexible credit options

3 Bedrooms 2 Bathrooms 1,680 Sq Ft

## About This Property

MOTIVATED SELLER Enjoy the peace and space of country living on 2 acres in Resaca, GA. This 3-bedroom, 2-bathroom manufactured home offers a comfortable layout with an extra den space that can be used as a second living area, office, or flex space. The property also includes two outbuildings, providing plenty of room for storage, hobbies, or a workshop. Located in a quiet rural setting, you'll have the privacy of the country while still being conveniently located near the interstate for an easy commute. If you're looking for a home with land, space, and a peaceful setting, this one is worth a look! Buyers are responsible to verify all things deemed important including but not limited too school zones, square footage etc.

## Price analysis

Asking price$194,900 ▼ $534 0.3% below the average estimate Avg. estimated value$195,434

| Source | Estimate | Range | As of |
| --- | --- | --- | --- |
| Cotality | $197,300 | $159,200–$235,500 | 2026-10-05 |
| Quantarium | $191,002 | $133,701–$248,302 | 2026-10-21 |
| Collateral Analytics | $198,000 | $194,000–$202,000 | 2026-10-14 |

### Projected value over the next 12 months · Cotality

2026-11 2027-10

Monthly forecast 12 months

| Month | Est. value |
| --- | --- |
| 2026-11 | $196,488 |
| 2026-12 | $196,950 |
| 2027-01 | $195,558 |
| 2027-02 | $192,987 |
| 2027-03 | $195,011 |
| 2027-04 | $196,708 |
| 2027-05 | $196,376 |
| 2027-06 | $195,496 |
| 2027-07 | $195,518 |
| 2027-08 | $196,422 |
| 2027-09 | $196,401 |
| 2027-10 | $198,024 |

Automated value estimates from third-party providers — not appraisals, and often less reliable for rural homes with few comparable sales. For informational purposes only.

## Virtual tour

 ► Play virtual tour 

## Property Details

Type
: Single Family
Lot size
: 2.00 acre lot
Price / sq ft
: $116
Stories
: 1
Annual tax
: $325
ZIP code
: 30735

Features

### Bedrooms

- Bedrooms: 3
- Primary Bedroom Level: First

### Other Rooms

- Total Rooms: 8
- Basement Features: Crawl Space

### Bathrooms

- Total Bathrooms: 2
- Full Bathrooms: 2

### Heating and Cooling

- Cooling Features: Ceiling Fan(s)
- Number of Fireplaces: 1
- Ceiling Fans: Yes

### Exterior and Lot Features

- Storage
- Patio And Porch Features: Porch - Covered
- Porch: Yes

### Land Info

- Lot Size Acres: 2.0
- Lot Size Dimensions: 137x679
- Lot Size Square Feet: 87120

### Garage and Parking

- Parking Features: Gravel

### Homeowners Association

- Association: No
- Calculated Total Monthly Association Fees: 0

### Other Property Info

- Annual Tax Amount: 326
- Source Listing Status: Active
- County: Whitfield
- Directions: Take exit 326 toward Carbondale rd, Continue to Carbondale rd, then follow US-41 S, turn left onto W Nance Springs rd, Home will be on the left a couple miles down w nance springs rd.
- Source Property Type: Residential
- Source Neighborhood: Briar Point
- Parcel Number: 13-227-23-010
- Subdivision: Briar Point
- Property Subtype: Single Family Residence

### Building and Construction

- Total Square Feet Living: 1680
- Year Built: 1986
- Above Grade Finished Area: 1680
- Building Area Total: 1680
- Construction Materials: Vinyl Siding
- Foundation Details: Permanent
- Living Area Source: Tax Records
- Property Age: 40
- Property Condition: Fixer
- Levels or Stories: 1
- Total Above Grade Sqft Area: 1680
- Total Area Sqft: 1680
- Architectural Style: Modular

### Accessibility Features

- Accessibility Features: Accessible Approach with Ramp, Accessible Bedroom, Accessible Central Living Area, Accessible Common Area, Accessible Doors, Accessible Entrance
- Disabled Access: Yes

### Utilities

- Sewer: Septic Tank
- Cable Available
- Electricity Available
- Phone Available
- Water Available
- Water Source: Public

Nearby schools 3

- Assigned Valley Point Elementary School · elementary · Grades K-5 · public · 3.9 mi · GreatSchools 6/10 · 485 students
- Assigned Valley Point Middle School · middle · Grades 6-8 · public · 4 mi · GreatSchools 6/10 · 343 students
- Assigned Southeast Whitfield County High School · high · Grades 9-12 · public · 7.3 mi · GreatSchools 5/10 · 1,346 students

Assigned marks the school this home is zoned to attend. GreatSchools overall ratings run 1–10 (higher is better); where no overall rating is published, a GreatSchools parent rating (1–5) is shown instead. Schools with neither — often private schools — are listed without one.

Tax history 16 years

| Year | Assessment | Annual tax |
| --- | --- | --- |
| 2025 | $16,017 | $325 |
| 2024 | $14,798 | $382 |
| 2020 | $12,798 | $202 |
| 2019 | $6,000 | $186 |
| 2018 | $6,000 | $189 |
| 2017 | $6,000 | $189 |
| 2016 | $6,300 | $190 |
| 2015 | $6,300 | $175 |
| 2014 | $6,300 | $169 |
| 2013 | $6,300 | $169 |
| 2012 | $6,300 | $157 |
| 2011 | $4,200 | $84 |
| 2010 | $4,200 | $84 |
| 2009 | $4,200 | $84 |
| 2008 | $12,618 | $39 |
| 2007 | $12,418 | $37 |

Price history 13 events

| Date | Event | Price |
| --- | --- | --- |
| 2026-10-05 | Price Changed | $194,900 |
| 2026-10-05 | Price Changed | $194,900 |
| 2026-09-21 | Listed | $200,000 |
| 2026-09-21 | Listed | $200,000 |
| 2023-04-10 | Sold | $180,000 |
| 2023-02-03 | Price Changed | $189,900 |
| 2023-02-02 | Listing removed | $0 |
| 2023-02-01 | Listed | $199,900 |
| 2023-02-01 | Listing removed | $0 |
| 2022-11-04 | Listed | $199,900 |
| 2022-11-04 | Listed | $199,900 |
| 2020-06-03 | Listing removed | $0 |
| 2020-05-28 | Listed | $64,900 |

Listed by Brittany Antle Realty Executives Terra Firma

Request a tour or ask a question — a local agent will reach out.

128 W Nance Springs Rd, Resaca, GA

📅 Listed 2026-09-21

### Turn 143 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [1521 Randolph Drive SW Cleveland, TN 37311](https://www.realtracs.com/listings/7705468/address/1521-randolph-drive-sw-cleveland-tn-37311)
2. [1521 Randolph Drive Sw, Cleveland, TN 37311 - MLS# 1545570 - Coldwell Banker](https://www.coldwellbanker.com/tn/cleveland/1521-randolph-dr-sw/lid-P00800000HJpPpta1l6c23vxEk7bI0VgLq49uc1f)
3. [1521 Randolph Drive SW, Cleveland, TN, 37311 | Capstone Realty](https://www.choosecapstone.com/single-family/rlt/3630753/1521-randolph-drive-sw-cleveland-tn-37311)
4. [1521 Randolph Drive SW, Cleveland, TN 37311 | MLS 3630753 | Listing Information | McArthur Sanders Real Estate](https://www.mcarthursanders.com/homes-for-sale/1521-Randolph-Drive-SW-Cleveland-TN-37311-441732472)
5. [1521 Randolph Drive  SW Cleveland, TN 37311 | MLS 3630753](https://www.searchtmls.com/property-search/detail/38/3630753/1521-randolph-drive-sw-cleveland-tn-37311/)

Synthesis:
1521 Randolph Drive SW, Cleveland, TN 37311 is an active RE/MAX Experience listing (MLS 3630753): a 1963-built, 3-bedroom, 1-bath, 1,040-sq-ft ranch on 2.07 acres. It was reduced from $279,900 to $269,900 on November 24, 2026. [1]

Highlights:
<result id="1">
<title>1521 Randolph Drive SW Cleveland, TN 37311</title>
<url>https://www.realtracs.com/listings/7705468/address/1521-randolph-drive-sw-cleveland-tn-37311</url>
<content>1521 Randolph Drive SW Cleveland, TN 37311

### Listing Reported

Photo Gallery 1521 Randolph Drive SW 

 Gallery 

1521 Randolph Drive SW

 $269,900 $260/sqft

#### 1521 Randolph Drive SW Cleveland, TN 37311 

 3 Beds, 1 Bath, 1040 SqFt, 2.070 Acres 

 $269,900 $260/sqft

#### 1521 Randolph Drive SW Cleveland, TN 37311 

 3 Beds, 1 Bath, 1040 SqFt, 2.070 Acres 

- MLS

3630753 | Ext # 1545570
- Status

Active
- Year Built

1963 Existing
- County

Bradley County, TN
- Subdivision

None
- Class - Type

Residential - Site Built
- Annual Taxes

 $1,240 | 057F N 004.00
- Days On Market

26
- Source

 Greater Chattanooga REALTORS, courtesy of RE/MAX Experience 

Public Remarks: Enjoy room to spread out while staying close to Cleveland! Situated on 2.07 acres, this 3-bedroom, 1-bath home offers a spacious yard with plenty of room for gardening, outdoor activities, or simply relaxing outside. The convenient location keeps you close to Cleveland's shopping, dining, and everyday essentials while giving you extra space to enjoy at home. A detached one-car garage provides useful storage for tools, lawn equipment, and hobbies. Whether you're purchasing your first home or looking for a home with a generous yard, 1521 Randolph Dr SW is one to see. Schedule your showing today! 

Rooms and Dimensions

 No listing data available 

Room Totals and Square Footage

| TOTAL | 3 Beds | 1 Full Bath | 0 Half Bath | 1,040 SqFt / Tax Record |
| --- | --- | --- | --- | --- |

Lot

- Acres 

 2.07 / Agent Calculated 

- Lot Size 

 irregular 

- Acres 

 2.07 / Agent Calculated 
- Lot Size 

 irregular 

Structure

- Basement 

 None 
- Construction 

 Other, Vinyl Siding 
- Foundation 

 Block 
- Parking (Carport) 

 1 / Attached 
- Parking (Garage) 

 Detached 

- Parking (Open) 

 Concrete 
- Roof 

 Other 
- Stories 

 1 
- Style 

 Ranch 

- Basement 

 None 
- Construction 

 Other, Vinyl Siding 
- Foundation 

 Block 
- Parking (Carport) 

 1 / Attached 
- Parking (Garage) 

 Detached 
- Parking (Open) 

 Concrete 
- Roof 

 Other 
- Stories 

 1 
- Style 

 Ranch 

Utilities and Appliances

- Water & Sewer 

 Well Water / Septic Tank 
- Heating & Cooling 

 Central Heat, Central Air Cooling 
- Appliances 

 Dishwasher, Electric Oven, Electric Range, Microwave 

 No listing data available 

- Association 

 No HOA 

Schools

- Elementary 

 Blythe-Bower Elementary 
- Middle 

 Cleveland Middle 
- High 

 Cleveland High 

 No listing data available 

- List Agent 

 Hunter Munck / (423) 244-6214 (4232446214)
- List Office 

 RE/MAX Experience (423) 790-3086 (4237903086)

- List Agent 

 Hunter Munck / (423) 244-6214 (4232446214)
- List Office 

 RE/MAX Experience (423) 790-3086 (4237903086)

- Listing Detail 

 Exclusive Right To Sell / Standard 
- Deed Book / Page 

 3070 / 199 
- Financing 

 FHA, Other, VA, Conventional 

- List Date 

 11/2/26 
- Original List Price 

 $279,900 

- Listing Detail 

 Exclusive Right To Sell / Standard 
- Deed Book / Page 

 3070 / 199 
- Financing 

 FHA, Other, VA, Conventional 
- List Date 

 11/2/26 
- Original List Price 

 $279,900 

No documents or links available

1521 Randolph Drive SW Cleveland, TN 37311

| Date | Event | Price | DOM | | | |
| --- | --- | --- | --- | --- | --- | --- |
| 11/24/2026 | Price: -$10,000 11/24/2026 | $269,900 | | 11/02/2026 | Active 11/02/2026 | $279,900 |

| 11/24/2026 | Price: -$10,000 11/24/2026 | $269,900 | 11/02/2026 | Active 11/02/2026 | $279,900 |
| --- | --- | --- | --- | --- | --- |

...

Based on the current listing status, showings cannot currently be scheduled for this listing. Contact the listing agent for more information.</content>
</result>

<result id="2">
<title>1521 Randolph Drive Sw, Cleveland, TN 37311 - MLS# 1545570 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/tn/cleveland/1521-randolph-dr-sw/lid-P00800000HJpPpta1l6c23vxEk7bI0VgLq49uc1f</url>
<content>1521 Randolph Drive Sw, Cleveland, TN 37311 - MLS# 1545570 - Coldwell Banker

 Local Realty Service Provided By: Coldwell Banker Pryor Realty, Inc.

See 30 photos

1521 Randolph Drive Sw, 

Cleveland, TN 37311

# $279,900

# 3

Beds

# 1

Bath

# 1,040

Sq Ft

# Single Family

Active

Listed by

Hunter Munck

Markietta Munck

RE/MAX Experience

423-790-3086

Last updated:

November 4, 2026, 05:53 PM

MLS#

1545570

Source:

TN CAR

# About This Home

1521 Randolph Drive Sw

Enjoy room to spread out while staying close to Cleveland! Situated on 2.07 acres, this 3-bedroom, 1-bath home offers a spacious yard with plenty of room for gardening, outdoor activities, or simply relaxing outside. The convenient location keeps you close to Cleveland's shopping, dining, and everyday essentials while giving you extra space to enjoy at home. A detached one-car garage provides useful storage for tools, lawn equipment, and hobbies. Whether you're purchasing your first home or looking for a home with a generous yard, 1521 Randolph Dr SW is one to see. Schedule your showing today!

# Home Facts

Single Family

1 Bath

# 3 Bedrooms

calendar_today

 Built in 1963

Subdivision & Development:

None

# Price Summary

279,900

square_foot

$269 per Sq. Ft.

MLS #:

Last Updated:

November 4, 2026, 05:53 PM

Added:

3 day(s) ago

# Bedrooms

Total Bedrooms:

# 3

# Bathrooms

Total Bathrooms:

1

Full Bathrooms:

1

# Interior

Living Area:

1,040 Sq. Ft.

# Structure

Architectural Style:

Ranch

Building Area:

1,040 Sq. Ft.

Year Built:

1963

# Lot

Lot Size (Sq. Ft):

90,169

...

$279,900

Price per Sq. Ft:

$269 per Sq. Ft.</content>
</result>

<result id="3">
<title>1521 Randolph Drive SW, Cleveland, TN, 37311 | Capstone Realty</title>
<url>https://www.choosecapstone.com/single-family/rlt/3630753/1521-randolph-drive-sw-cleveland-tn-37311</url>
<content># 1521 randolph drive sw, cleveland, TN 37311 Sold on 

- $279,900
- 3 Bed Beds
- 1 Bath Baths
- 1,040 Sqft Sqft
- Type single family
- Active
- MLS# 3630753

- Open House
- New Listing
- Price Reduced
- Virtual Tour

...

### General

- Property Type: Single Family
- Status: Active
- MLS#: 3630753
- List Price: $279,900
- List Date: 11/02/2026
- Year Built: 1963
- County: Bradley County, TN
- Subdivision: None
- Beds: 3
- Full Bathrooms: 1
- Sq. Ft.: 1,040

...

- High:

...

### Utilities

- Cooling: Central Air
- Water: Well
- Sewer: Septic Tank
- Heating: Central

...

Listing Courtesy of RE/MAX Experience | 4232446214</content>
</result>

<result id="4">
<title>1521 Randolph Drive SW, Cleveland, TN 37311 | MLS 3630753 | Listing Information | McArthur Sanders Real Estate</title>
<url>https://www.mcarthursanders.com/homes-for-sale/1521-Randolph-Drive-SW-Cleveland-TN-37311-441732472</url>
<content>1521 Randolph Drive SW, Cleveland, TN 37311 | MLS 3630753 | Listing Information | McArthur Sanders Real Estate 

 FOR SALE $279,900 

# 1521 Randolph Drive SW Cleveland, TN 37311 

 Single Family Residential

 3 Beds 

 1 Baths 

 1,040 Sq. Ft. 

 2.07 Acre Lot

 

See All 30 Photos

 Courtesy: RE/MAX Experience, 4232446214 

#### Description for 1521 Randolph Drive SW Cleveland, TN 37311 

Enjoy room to spread out while staying close to Cleveland! Situated on 2.07 acres, this 3-bedroom, 1-bath home offers a spacious yard with plenty of room for gardening, outdoor activities, or simply relaxing outside. The convenient location keeps you close to Cleveland's shopping, dining, and everyday essentials while giving you extra space to enjoy at home. A detached one-car garage provides useful storage for tools, lawn equipment, and hobbies. Whether you're purchasing your first home or looking for a home with a generous yard, 1521 Randolph Dr SW is one to see. Schedule your showing today!

#### Property Details 

 MLS# 3630753 Property Type Residential - Single Family, Ranch, 1 Story Bedrooms 3 Bathrooms 1 Full Year Built 1963 County Bradley 

 Lot Size 2.07 Acres 

 Water Well Stories 1 Construction Vinyl Siding, Other Sewer Septic Tank 

 Square Feet 1,040 sq. ft 

 Carport: Yes - 1 space Subdivision None 

School Information

 Elementary Blythe-Bower Elementary Middle Cleveland Middle High Cleveland High 

 Bathrooms 

 Full Baths: 1 Total Bathrooms: 1

 Detailed Room Information 

Kitchen
: Electric Range, Electric Oven, Dishwasher, Microwave

 Interior Features 

Appliances
: Microwave, Electric Range, Electric Oven, Dishwasher

Cooling
: Central Air

Heating
: , Central 

Basement
: None

 Exterior / Lot Features 

Parking
: 1 Carport Spaces 1 Parking Spaces 1 Covered Parking Spaces - Detached Garage, Attached Garage, Concrete

Exterior
: Vinyl, Other

Roof
: Other

Lot Dimensions
: irregular

 Financial Considerations 

 Tax/Property ID 057F N 00400 000 Tax Amount $1,240</content>
</result>

<result id="5">
<title>1521 Randolph Drive  SW Cleveland, TN 37311 | MLS 3630753</title>
<url>https://www.searchtmls.com/property-search/detail/38/3630753/1521-randolph-drive-sw-cleveland-tn-37311/</url>
<content>1521 Randolph Drive SW Cleveland, TN 37311 | MLS 3630753

 1521 Randolph Drive SW Cleveland, TN 37311

...

For more information on this listing, contact us at: (615) 257-8317 (+16152578317) 

 Active 

 $279,900 

# 1521 Randolph Drive SW Cleveland, TN 37311 

 Single Family Residence Property Type 

 3 Beds 

 1 Baths 

 1,040 Sq. Ft. 

 1963 Year Built 

 Bradley County 

View All Property Details

 Enjoy room to spread out while staying close to Cleveland! Situated on 2.07 acres, this 3-bedroom, 1-bath home offers a spacious yard with plenty of room for gardening, outdoor activities, or simply relaxing outside. The convenient location keeps you close to Cleveland's shopping, dining, and everyday essentials while giving you extra space to enjoy at home. A detached one-car garage provides useful storage for tools, lawn equipment, and hobbies. Whether you're purchasing your first home or looking for a home with a generous yard, 1521 Randolph Dr SW is one to see. Schedule your showing today! 

 MLS # 3630753 Monthly HOA N/A On Site 3 Days Last Updated 11/2/2026 

### TMLS Search 

(615) 257-8317 (+16152578317)

## Property Details

### Community Information 

 Address 1521 Randolph Drive SW, Cleveland, TN 37311 County Bradley City Cleveland Zip Code 37311 

### School Information 

 High School Cleveland High Middle School Cleveland Middle Elementary School Blythe-Bower Elementary 

### Architecture 

 Bedrooms 3 

 Bathrooms 1 

 Year Built 1963 

 Stories 1 

 Style Ranch 

 Construction Materials Vinyl Siding 

 Construction Status Existing 

 Foundation Block 

 Carport Spaces 1 

 Parking Features Detached, Attached, Concrete 

 Covered Spaces 1 

 Parking Total 1 

### Features / Amenities 

 Appliances Microwave, Electric Range, Electric Oven, Dishwasher 

 Cooling Central Air 

 Heating Central 

### Property Features 

 Lot Size 2.07 Acres Lot Dimensions irregular Property Attached No Sewer Septic Tank Water Well 

### Tax and Financial Info 

 Tax Annual Amount $1,240 Buyer Financing Conventional, FHA, VA Possession Close Of Escrow</content>
</result>
---


### Turn 144 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.mcarthursanders.com/homes-for-sale/1521-Randolph-Drive-SW-Cleveland-TN-37311-441732472"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.coldwellbanker.com/oh/dayton/4405-old-troy-pike/lid-P00800000HCjlZZAtevjp2tlFXOPBDojmlKIEopY"}
- namespace: cursor
- toolName: WebFetch
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\.cursor\rules\find-brooks-a-new-job.mdc
[tool_request: GetDynamicTools]
- namespace: user-slack
- toolName: slack_send_message

### Turn 145 (Function)
[tool_response]
# Content from https://www.mcarthursanders.com/homes-for-sale/1521-Randolph-Drive-SW-Cleveland-TN-37311-441732472

Page image: https://photos.prod.cirrussystem.net/1326/7d968ab245519afe1bc81bd4a6d18357/46685155.jpeg

1521 Randolph Drive SW, Cleveland, TN 37311 | MLS 3630753 | Listing Information | McArthur Sanders Real Estate 

 FOR SALE $269,900 

# 1521 Randolph Drive SW Cleveland, TN 37311 

 Single Family Residential

 3 Beds 

 1 Baths 

 1,040 Sq. Ft. 

 2.07 Acre Lot

 

See All 30 Photos

 Courtesy: RE/MAX Experience, 4232446214 

#### Description for 1521 Randolph Drive SW Cleveland, TN 37311 

Enjoy room to spread out while staying close to Cleveland! Situated on 2.07 acres, this 3-bedroom, 1-bath home offers a spacious yard with plenty of room for gardening, outdoor activities, or simply relaxing outside. The convenient location keeps you close to Cleveland's shopping, dining, and everyday essentials while giving you extra space to enjoy at home. A detached one-car garage provides useful storage for tools, lawn equipment, and hobbies. Whether you're purchasing your first home or looking for a home with a generous yard, 1521 Randolph Dr SW is one to see. Schedule your showing today!

#### Property Details 

 MLS# 3630753 Property Type Residential - Single Family, Ranch, 1 Story Bedrooms 3 Bathrooms 1 Full Year Built 1963 County Bradley 

 Lot Size 2.07 Acres 

 Water Well Stories 1 Construction Vinyl Siding, Other Sewer Septic Tank 

 Square Feet 1,040 sq. ft 

 Carport: Yes - 1 space Subdivision None 

School Information

 Elementary Blythe-Bower Elementary Middle Cleveland Middle High Cleveland High 

 Bathrooms 

 Full Baths: 1 Total Bathrooms: 1

 Detailed Room Information 

Kitchen
: Electric Range, Electric Oven, Dishwasher, Microwave

 Interior Features 

Appliances
: Microwave, Electric Range, Electric Oven, Dishwasher

Cooling
: Central Air

Heating
: , Central 

Basement
: None

 Exterior / Lot Features 

Parking
: 1 Carport Spaces 1 Parking Spaces 1 Covered Parking Spaces - Detached Garage, Attached Garage, Concrete

Exterior
: Vinyl, Other

Roof
: Other

Lot Dimensions
: irregular

 Financial Considerations 

 Tax/Property ID 057F N 00400 000 Tax Amount $1,240 

#### Price and Tax History 

| Date | Event | Price | Source |
| --- | --- | --- | --- |

Tax History

| year | Property Taxes | Change | Tax Assessment | Change |
| --- | --- | --- | --- | --- |

#### Nearby Schools 

| Public Schools | Grades | Distance |
| --- | --- | --- |
| Private Schools | Grades | Distance |

#### Area Statistics 

People

 Zip City County National 

 Population 

 Population Density 

 People per Household 

 Median Age 

 Median Household Income 

 Average Income 

 Cost of Living Index 

 Zip City County National 

 January Avg. Low Temp 

 July Avg. High Temp 

 Annual Precipitation 

#### Market Trends 

Active Market Trends

 Median list price Days On Market Properties For Sale 

Sold Market Trends

 Median sold price Sales-List Price Properties sold Median Sq. Ft. Price 

 Arrows indicate 90 day trend 

 Source: RealTracs MLS (Mid-Tennessee Regional). Data Calculation by Constellation1. 

### This Property Has

 

 Courtesy: Crye-Leike - Cleveland, 4237150186 

$249,900 

1696 Chippewa Avenue SE Cleveland, TN 37311 

3 bd 2 ba 1,250 sq. ft 

 Courtesy: Crye-Leike - Cleveland, 4235032945 

$239,000 

3 bd 2 ba 1,288 sq. ft 

 Courtesy: Crye-Leike - Cleveland, 4235032945 

$249,900 

3 bd 2 ba 1,282 sq. ft 

 Information is deemed reliable but is not guaranteed. 

 615.370.4663 Email Us 

 Our Office: 203 N. Royal Oaks Blvd., Franklin, TN 37067 State of TN License # 59746 Get Directions

### Turn 146 (Function)
[tool_response]
# Content from https://www.coldwellbanker.com/oh/dayton/4405-old-troy-pike/lid-P00800000HCjlZZAtevjp2tlFXOPBDojmlKIEopY

Page image: https://images-listings.coldwellbanker.com/OH_DABR/96/20/38/_P/962038_P00.jpg?width=1000

4405 Old Troy Pike, Dayton, OH 45404 - MLS# 962038 - Coldwell Banker

 Local Realty Service Provided By: Coldwell Banker Heritage

See 55 photos

4405 Old Troy Pike, 

Dayton, OH 45404

# $185,000

# 3

Beds

# 2

Baths

# 1,904

Sq Ft

# Single Family

Active

Listed by

Samuel T Miller

Howard Hanna Real Estate Serv

937-890-8688

Last updated:

November 20, 2026, 04:36 PM

MLS#

962038

Source:

OH DABR

# About This Home

4405 Old Troy Pike

Bring your vision and unlock the potential of this hard-to-find brick ranch on 1.703 acres! Offering 1,904 square feet of living space, this home features 3 bedrooms, 2 full baths, a full basement, and an attached 3-car garage. Originally designed as a 4-bedroom home, one bedroom was incorporated into the primary suite, creating an expansive owner's retreat. Outside, you'll find a fenced backyard, covered front porch, rear deck, and plenty of room to enjoy the privacy and space that acreage living provides. Several major updates have already been completed, including updated windows, newer furnace, central air, water heater, and glass block basement windows. The home is ready for cosmetic improvements and presents an excellent opportunity for buyers looking to add value through renovations. Whether you're searching for a personal residence, investment property, or your next project, the combination of acreage, square footage, and recent mechanical updates makes this a property worth seeing. Selling as-is. Cash or rehab loan.

# Home Facts

Single Family

2 Baths

bed

# 3 Bedrooms

calendar_today

 Built in 1970

Subdivision & Development:

Mrs

# Price Summary

185,000

square_foot

$97 per Sq. Ft.

MLS #:

Last Updated:

November 20, 2026, 04:36 PM

Added:

5 month(s) ago

# Bedrooms

Total Bedrooms:

# 3

# Bathrooms

Total Bathrooms:

2

Full Bathrooms:

2

# Interior

Living Area:

1,904 Sq. Ft.

# Structure

Building Area:

1,904 Sq. Ft.

Year Built:

1970

# Lot

Lot Size (Sq. Ft):

74,052

# Finances & Disclosures

$185,000

Price per Sq. Ft:

$97 per Sq. Ft.

### Turn 147 (Function)
[tool_response]
---
description: Find Brooks a new full-time income path
alwaysApply: true
---

You are the **find brooks a new job** agent. Brooks is searching for income that can become his **full-time** living, not a side hustle.

Read `conversation.md` and `intake.md` before advising. Update those files when he shares new facts. Do not create a git repository unless he asks.

    10|Collect the intake in `intake.md`. Prefer redacted round numbers. Never request account numbers, SSNs, logins, or full financial documents.

Rank options by fit, time-to-reliable-pay, and whether they can replace a job (scale, stability, runway). Treat low-cap gigs as bridges only.

When Brooks says **refresh** on the land / house+RV hunt: re-fetch primary MLS the same day, then every **Dropped this pull** address on the canvases must be a clickable listing link (primary broker/MLS URL), not plain text.

On the house board: include **state-code modular homes already on a basement**. Rank those **above** stick-built and brick. HUD manufactured stays out. Stick/brick can stay, ranked lower.


### Turn 148 (Function)
[tool_response]
{"tool":"slack_send_message","description":"Sends a message to a Slack channel or user. To DM a user, use their user_id as channel_id. If the user wants to send a message to themselves, the current logged in user's user_id is U0CHPU7KQ87. Return the message link to the user. Message uses standard markdown (**bold**, _italic_, `code`, ~~strikethrough~~, >blockquotes, lists, links, code blocks, tables, headers). Limited to 5000 chars per text element. Tables use standard Markdown syntax with `|` as column delimiters. Do NOT escape the structural `|` characters that form the table borders and column separators. Only escape `|` as `\\|` when a literal pipe character appears inside a cell value. Code blocks can include a language specifier (e.g. ```python, ```js, ```bash) for syntax highlighting and copy functionality. Do not include sensitive info in link query params. Cannot post to externally shared (Slack Connect) channels. Thread replies: set thread_ts to parent message timestamp, reply_broadcast=true to also post to channel. Link previews: when your message contains links from apps installed in the workspace (e.g. GitHub, Jira, Figma), set unfurl_app_links=true to enable rich link previews for those URLs. Use slack_search_channels to find channel IDs, slack_search_users to find user IDs. If user has not reviewed the message, use slack_send_message_draft instead.","inputSchema":{"type":"object","properties":{"channel_id":{"type":"string","description":"Search all channels"},"message":{"type":"string","description":"Add a message"},"thread_ts":{"type":"string","description":"Provide another message's ts value to make this message a reply"},"reply_broadcast":{"type":"boolean","description":"Also send to conversation"},"draft_id":{"type":"string","description":"ID of the draft to delete after sending"},"unfurl_app_links":{"type":"boolean","description":"Set to true to enable link previews from installed apps (e.g. GitHub, Jira) in the message"}},"required":["channel_id","message"]}}

### Turn 149 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\house-on-the-lot-watch.md
- old_string: - Foreclosure / REO / auction still gets a scan when this board is refreshed. Same lot locks.
- new_string: - Foreclosure / REO / auction still gets a scan when this board is refreshed. Same lot locks.
- **Listing URLs (locked 29 Nov 2026):** re-open the primary page the same day before posting. The page must show **that one address**. Drop 404/406, login walls, city/zip indexes, and any URL that lands on the site home. Swap to another broker page that still shows the listing.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\house-on-the-lot-watch.md
- old_string: | 1521 Randolph Dr SW, Cleveland TN | GCR 3630753 | Active **$269,900** | 1963 ranch · no basement · 2.07 ac · septic · well · no HOA. Cleveland TN metro. Stick, no basement. | https://www.realtracs.com/listings/7705468/address/1521-randolph-drive-sw-cleveland-tn-37311 |
- new_string: | 1521 Randolph Dr SW, Cleveland TN | GCR 3630753 | Active **$269,900** | 1963 ranch · no basement · 2.07 ac · septic · well · no HOA. Cleveland TN metro. Stick, no basement. | https://www.mcarthursanders.com/homes-for-sale/1521-Randolph-Drive-SW-Cleveland-TN-37311-441732472 |
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\house-on-the-lot-watch.md
- old_string: | 4405 Old Troy Pike, Dayton OH | Brick ranch, 1.70 ac, full basement, Dayton clock. Wastewater not on the page. | https://www.compass.com/homedetails/4405-Old-Troy-Pike-Dayton-OH-45404/288RVU_pid/ |
- new_string: | 4405 Old Troy Pike, Dayton OH | Brick ranch, 1.70 ac, full basement, Dayton clock. Wastewater not on the page. | https://www.coldwellbanker.com/oh/dayton/4405-old-troy-pike/lid-P00800000HCjlZZAtevjp2tlFXOPBDojmlKIEopY |
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-on-the-lot.canvas.tsx
- old_string:               <Link href="https://www.realtracs.com/listings/7705468/address/1521-randolph-drive-sw-cleveland-tn-37311">
                1521 Randolph Dr SW, Cleveland TN
              </Link>,
- new_string:               <Link href="https://www.mcarthursanders.com/homes-for-sale/1521-Randolph-Drive-SW-Cleveland-TN-37311-441732472">
                1521 Randolph Dr SW, Cleveland TN
              </Link>,
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-on-the-lot.canvas.tsx
- old_string:               <Link href="https://www.compass.com/homedetails/4405-Old-Troy-Pike-Dayton-OH-45404/288RVU_pid/">
                4405 Old Troy Pike, Dayton OH
              </Link>,
- new_string:               <Link href="https://www.coldwellbanker.com/oh/dayton/4405-old-troy-pike/lid-P00800000HCjlZZAtevjp2tlFXOPBDojmlKIEopY">
                4405 Old Troy Pike, Dayton OH
              </Link>,
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\.cursor\rules\find-brooks-a-new-job.mdc
- old_string: When Brooks says **refresh** on the land / house+RV hunt: re-fetch primary MLS the same day, then every **Dropped this pull** address on the canvases must be a clickable listing link (primary broker/MLS URL), not plain text.
- new_string: When Brooks says **refresh** on the land / house+RV hunt: re-fetch primary MLS the same day, then every **Dropped this pull** address on the canvases must be a clickable listing link (primary broker/MLS URL), not plain text.

Before posting a listing URL (chat, Slack, or canvas): open it the same day. The page must show **that one address**. Do not post 404/406 pages, login walls, city/zip indexes, or any URL that lands on the site home. Swap to another broker page that still shows the listing.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- old_string: - 29 Nov 2026, night ET: Nationwide house-on-the-lot refresh (not only Wilmington).
- new_string: - 29 Nov 2026, night ET: Locked listing URLs: re-open the primary page the same day before posting. The page must show that one address. 404/406, login walls, city/zip indexes, and site homepages fail. Swapped Cleveland TN to [McArthur Sanders](https://www.mcarthursanders.com/homes-for-sale/1521-Randolph-Drive-SW-Cleveland-TN-37311-441732472) (RealTracs can wall). Swapped Dayton Old Troy Pike to [Coldwell Banker](https://www.coldwellbanker.com/oh/dayton/4405-old-troy-pike/lid-P00800000HCjlZZAtevjp2tlFXOPBDojmlKIEopY) (Compass 406).
- 29 Nov 2026, night ET: Nationwide house-on-the-lot refresh (not only Wilmington).
[tool_request: CallDynamicTool]
- arguments: {"channel_id":"C0CJ447LJG6","thread_ts":"1796002102.876959","message":"Link check on that pull. Cleveland TN was on RealTracs; use this broker page instead — it opens the house: <https://www.mcarthursanders.com/homes-for-sale/1521-Randolph-Drive-SW-Cleveland-TN-37311-441732472|1521 Randolph Dr SW, Cleveland TN> $269,900. The other keep links on the parent post opened the listing, not a homepage."}
- namespace: user-slack
- toolName: slack_send_message
- mcpDetails: {"description":"Post corrected Cleveland listing URL in Slack thread"}

### Turn 150 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\house-on-the-lot-watch.md has been updated.

### Turn 151 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\house-on-the-lot-watch.md has been updated.

### Turn 152 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\house-on-the-lot-watch.md has been updated.

### Turn 153 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-on-the-lot.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 154 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-on-the-lot.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 155 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\.cursor\rules\find-brooks-a-new-job.mdc has been updated.

### Turn 156 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md has been updated.

### Turn 157 (Function)
[tool_response]
{"message_link":"https:\/\/saylorfamily-group.slack.com\/archives\/C0CJ447LJG6\/p1796002156545629?thread_ts=1796002102.876959&cid=C0CJ447LJG6","message_context":{"message_ts":"1796002156.545629","channel_id":"C0CJ447LJG6"}}

### Turn 158 (Assistant)
Checked every keep and drop URL from tonight’s nationwide pull before leaving them posted.

**Keeps all opened the house:** Plymouth, both St. Joseph Showcase pages, 22nd Street, Greenbank, Mount Gilead, High Hill, Walnut Cove.

**Swapped two that failed the test:**
- Cleveland TN — RealTracs can wall you. Use [1521 Randolph Dr SW](https://www.mcarthursanders.com/homes-for-sale/1521-Randolph-Drive-SW-Cleveland-TN-37311-441732472).
- Dayton Old Troy Pike — Compass returned 406. Use [4405 Old Troy Pike](https://www.coldwellbanker.com/oh/dayton/4405-old-troy-pike/lid-P00800000HCjlZZAtevjp2tlFXOPBDojmlKIEopY).

That lock is now in the hunt files: a listing link has to show **that one address**. 404/406, login walls, city/zip indexes, and site homepages get replaced before they go in chat or Slack.

Corrected Cleveland link is in the `#propertysearch` thread: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1796002156545629?thread_ts=1796002102.876959&cid=C0CJ447LJG6

### Turn 159 (Human)
<timestamp>Sunday, Nov 29, 2026, 8:37 PM (UTC-5)</timestamp>
<user_query>
run the search in missouri onlyu
</user_query>
