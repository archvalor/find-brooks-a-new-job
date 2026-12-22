# HISTORICAL -- DO NOT EDIT
# Record of compaction segment 004 (detail=verbose) from this same task.
# Use read_file or grep to look up details, but do not modify.

## Segment metadata
- Index: 004
- Turn count: 310
- Timestamp: 2026-11-16T17:00:00Z

## Turn statistics

- Turns: 310 (Assistant=83, Function=215, Human=11, System=1)
- Tools used: CallDynamicTool (87), StrReplace (85), GetDynamicTools (15), Read (15), Grep (10), AskQuestion (2), Glob (1)
- Unique target files (9): C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases, C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx, C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx, C:\Users\Arch Valor\.cursor\skills-cursor\canvas\SKILL.md, C:\Users\Arch Valor\Desktop\find-brooks-a-new-job, ... and 4 more
- Tool errors: 10
- Verbose-render size estimate: 698,316 B
- Last assistant response excerpt: "Running a same-day MLS pull, then posting whatever is new (or a no-new-match line) to `#propertysearch`."


## Summary (curated by compaction step)

Summary:
1. Primary Request and Intent: Brooks uses the local “find brooks a new job” project at `C:\Users\Arch Valor\Desktop\find-brooks-a-new-job` (not a git remote) for full-time income via an owned business, not a side hustle and not another corporate IT W-2. Notes live in `conversation.md` and `intake.md`; read those before advising and update them when he shares facts. Redacted money only. Stay at Red Hat through 1 Oct 2028 unless a business already replaces bills. Do not spend emergency $35k or retirement. This thread is the land / RV+rental housing hunt (housing + rental offset ~$10k–$25k net), not the ~$152k business.

Land-hunt locks (as of 16 Nov 2026): vacant OK if utilities in (vacant with no house is a **full option**); vacant preferred **~$100k**; hunt ceiling **~$300k**; **city/utility electric on the lot** (meter in; “at the road” is a gap); **RV pedestal is NOT required** (50/30-amp is a plus, typical add ~$1.2k–$3k); septic tank installed (lagoon or **holding tank** = flag, keep on board, not perc); water later; **Active or Contingent** (Contingent stays; drop Sold/Pending/Expired/Withdrawn); **>1 acre** (1.00 fails); no HOA/POA; **CC&Rs/deed restrictions with no association are out** until docs clearly allow live-in RV + guest RV + STR; ~30 min of a city/large town (**Livingston-size still a soft pass**); zoning = live-in RV + guest RV + STR tiny house/casita (not LTR). Snow optional; taxed states in; **Alaska hard no**; **Texas hard no**. **Map: all remaining US states, equal weight — no TN/AR/MO/KY/NC/GA priority belt** (locked 10 Nov). Nationwide search does **not** relax acreage, electric-on-the-lot, septic-in, or status. Place cells must be the **one listing**, not a city/zip index (RE/MAX 67005 zip page was a miss). Cleveland County NC RV-as-dwelling ban and Caldwell County NC RA-20 10-acre RV rule remain zoning facts.

House shape: site-built house/cabin + city electric + septic; cash now **~$300k**; **no mobile/manufactured**; basement plus not a must; RV hookups/pedestal plus not a must. Shop-with-bath is not a house. Tiny home on crawl (Sims) kept as not MH.

Clock: 30 min to a city/large town; Livingston-size soft pass confirmed 10 Nov. Major-city **city-limit edge** was asked, **not locked**. Jama Way is the only under-$300k vacant that plausibly hits Knoxville’s south/Alcoa/airport edge.

**Foreclosure / REO / auction:** scan every refresh. Same lot locks. HUD HomeStore inventory is **public without login**; login is Save Search / alerts / bidding (HUD-registered broker still bids). HUD More Filters: SFH / condo / manufactured only — **no vacant land, min acres, or septic**. Brooks has a HUD HomeStore **public** account in Chrome (10 Nov); never store password/2FA.

**Slack (locked 16 Nov 2026):** land/house posts go to SaylorFamily **`#propertysearch`** (`C0CJ447LJG6`). Not `#b2houselistings`. `#carsearch` stays Camry-only. First snapshot posted 16 Nov ~11:54 AM (10 Nov board, not a same-day refresh). User then asked to **test a run now** (16 Nov midday) — live pull in progress, Slack not yet posted.

Spencer ping if **706 Topside Dr, Spencer TN** drops **below $119,000** (still $119k 16 Nov — no ping). Chat cannot edit saved automations; v2/v3 still targeted `#b2houselistings` unless Brooks retargets to `#propertysearch`.

Dropped this pull Place cells must be clickable listing links on every **refresh**.

2. Key Technical Concepts: Cursor Canvas (`cursor/canvas`; Pill tone not `"danger"`); Cursor Automations; Slack MCP `user-slack` (`slack_search_channels`, `slack_send_message`); computer-use for HUD Chrome; MLS vs stale syndication; primary broker beats portals; Compass 406; combo 50/30 RV pedestal ~$1.2k–$3k SE; 50A is 14-50 240V; REO vs courthouse auction vs HUD HomeStore; HUD public URLs `searchresult?citystate=STATE` and `propertydetails?caseNumber=`; HUD listing cards are JS-rendered (plain fetch empty).

3. Files and Code Sections:
- `C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md` — nationwide equal search; holding tank flag; CC&Rs without HOA out until docs; HUD public vs login; Slack `#propertysearch` lock 16 Nov; first snapshot permalink; Alton foreclosure note still as Active in older lines (16 Nov Pending not yet written).
- `C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md` — Last updated 2026-11-16 (land/house Slack: #propertysearch). Map equal-weight US−AK−TX. CC&Rs/holding tank/listing-page-only locks. Slack `#propertysearch` not `#b2houselistings`. HUD account note. Alton still listed as 10 Nov Active in live-board paragraph.
- `C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md` — Last live check still **10 Nov late evening** (16 Nov pull not yet written). Slack `#propertysearch` `C0CJ447LJG6`. First snapshot: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848118356639. Watchlist includes Clarkson (bluegrassteam 404 on 16 Nov), Silva Active $54.9k (updated 11/16 10:47 AM CST), Lee Hollow Active + ROFR, Spencer $119k Active, Jama $154.9k Active, KS USDA $50k, Springwater holding tank Active, San Acacia Active. House table still lists Alton as Active $89.5k. HUD scan notes 10 Nov TN/MO. Do-not-revive includes St. David AZ (CC&Rs), Golden Valley Sold 6 Nov, Stone Lake WI Off Market.
- `C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\rv-casita-watch.md` — map equal-weight; skip AK/TX only for climate belt.
- Canvas `...\canvases\land-utilities-100k.canvas.tsx` — 10 Nov nationwide board; St. David in Dropped (CC&Rs); KS USDA listing URL; Springwater holding tank; San Acacia; Golden Valley/Stone Lake/Mayo/Clewiston dropped with links.
- Canvas `...\canvases\house-rv-250k.canvas.tsx` — Alton still in Viable house rank 2 as Active foreclosure (must move to Dropped Pending); Valley Head Contingent stays; vacant table includes KS/Springwater/San Acacia.

4. Errors and Fixes: Compass 406 — use CB/broker. Hilham syndication stale vs MLS Expired 25 Sep. Clarkson keep **1720108** not adjacent **1720104**; 16 Nov bluegrassteam URL **404** — search still Active $40k; use RE/MAX MLS 1720108 URL `https://www.remax.com/ky/clarkson/home-details/1330-river-rd-clarkson-ky-42726/6962879031275081773/M00000290/1720108` (not zip index). Gainesville realty.com Closed vs CB Active. Harriman Pending 3 Nov. Gadsden sewer none. Waverly THFRE stale-Active vs Sold ~30 Oct. Persimmon Coldwell stale vs CARMLS Sold 28 Oct. Flippin $119.9k missed at $250k because vacant scans were **$100k queries**. Dickson “26 min downtown Nashville” is marketing. **Arkansas City first Slack/canvas link was RE/MAX 67005 homes index** (sub-acre houses) — user: keep parameters when widening; use listing-only URL `https://usdaproperties.com/property/ks/67005/8973832683/`. St. David CC&R fields yes → out until docs. Golden Valley CB Sold 6 Nov vs Compass stale-Active. Stone Lake Edina Off Market vs CB stale-Active. HUD Chrome: TN empty until wait; maps “Oops”; More Filters accidentally Investor/Owner Occupant then SFH; sort default high-to-low. HUD WebFetch of searchresult returns no JS cards.

5. Problem Solving: $100k septic-in + meter-on-lot + no HOA + RV/STR scarce. $300k opens stretch vacant. Pedestal drop admitted Jama Way. Major-city 30 min downtown ≈ empty except Jama Way borderline; city-limit edge not locked. Foreclosure: Alton was the clean Active REO hit; **16 Nov CB Pending** (updated 16 Nov 8:33 AM, $89.5k) — syndication still Active/stale. HUD/Auction.com not filterable for septic+>1ac. Wichser Pending. Lehman electric not hooked up. Paid tools: agent+HUD broker highest leverage; PropStream ~$99/mo for off-MLS; no service filters meter+septic+no HOA. Search geography was priority belt then equal nationwide. Holding tank = flag. Flood/industrial on KS: user asked to be linked to the lot, not yet keep/drop. 16 Nov new-scan near-misses: Bolivia NC 0.72 ac; Judsonia AR 0.918 ac; Kingman AZ electric **available** not on lot; Caliente CA HOA; Texas out.

6. All User Messages:
- Find land: electric, septic, >1 acre, 4–6 in snow, Active, 30 min city, no HOA, zoning RV+rentals; ask questions.
- (AskQuestion) vacant_ok; cash 100K; either electric; well later; live_in_rv + guest_rv + str_dwelling; snow = 4–6 inch storm.
- Expand to 0 state income tax. / No Alaska. / SMS when new listings? / Slack notify two Gmails; DM both.
- Channel b2houselistings; Daily; Connect Slack now. / also add listings that have state income taxes. Does not have to snow. / finish slack; how to find workspace url; okay finished; correct and send sample; yes (open Automations).
- refresh canvas; not posting to Slack; persistent cloud; yes; automation failed to open; failed to load; seems to work verify; k,-=-; running; how long; run succeeded no Slack; yeah let's do that; run search now post slack; alert if 706 Topside Spencer drops; why no morning Slack; If nothing new post No new matches; slack did not receive again; started v2 test; test run no slack.
- properties with RV hookups that include a house, Active, other params? / price range 250K / do not include mobile homes / update automation for additional params / yes / rerun / add links to dropped this pull / Include a nice to have would be a basement / include vacant land with no house as viable going forward / refresh / add links to listings in dropped this pull now and whenever refresh / remove locations in texas / what is the maximum price we are searching for on a property currently? / Let's increase ceiling to 300000 / and refresh listings
- always include contingent listings in results
- link me to the new listings that were identified with the increase of price and other parameter changes
- why was 910 MC 7097, Flippin AR — $119,900 — 50-amp RV pad, septic, 200-amp not included previously when the ceiling was 250K? It appears to be 119900
- show me listings that meet the criteria, minus cost, 30 minutes within a major city
- how much money approximately (a range is fine depending on location) is it to add 50 and 30 amp pedestals to an existing property that already has public electric access?
- Remove the requirement of having a RV pedestal, but needs to have city electric in place
- refresh
- With the parameters i have provided, there are no properties within 30 minutes of a major city for under 300000 dollars with house or without house?
- This does not need to be 30 mintues to the city center, but only 30 minutes to the edge of the city limits. Does that impact the results?
- What sources on the internet are you searching? Are you including foreclosure properties with the parameters i'm requesting?
- yes do that and scan now
- is there services if I logged into, or paid for, that would widen the search for these properties?
- is yoru search prioritizing properties that are in these states, TN / AR / MO / KY ? Or are you searching nation wide minus AK and TX?
- Remove priority belt restrictions from the search. Search the whole nation, minus AK and TX, with the same value
- keep parameters we previously have discussed when widening the search across the whole country. for example, the first link you droped for arkansas city ks had listings less than 1 acre. What questions do you have?
- (AskQuestion) flood_industrial: this is the link you sent me to, https://www.remax.com/homes-for-sale/ks/arkansas-city/zip/67005?noListing=true ... a collection of listins, not a single location; holding_tank: flag; deed_no_hoa: out; clock: livingston_soft
- (AskQuestion ks_flood) link me directly to it
- I set up a HUD account and logged in now on chrome. what do you need from me to start using it while you're searching?
- search hud. Is there anyway to search this automatically on your daily runs without my intervention?
- Use the #propertysearch channel in the SaylorFamily slack to post what you find
- test this out by trying a run now

7. Pending Tasks:
- **Finish 16 Nov live pull:** post to `#propertysearch` (`C0CJ447LJG6`); Alton Pending is the only board change vs 10 Nov snapshot; Spencer still $119k — no ping; no new under-cap vacant that passed locks.
- Update `land-utilities-watch.md` Last live check to 16 Nov midday; Alton house row → Pending / do-not-revive; Clarkson URL off 404 bluegrassteam; intake/conversation Alton Pending; house canvas: remove Alton from Viable house, add to Dropped with CB Pending link; land canvas Dropped if needed.
- KS flood/industrial: still unanswered except “link me directly” (USDA listing URL given).
- Retarget daily automation from `#b2houselistings` to `#propertysearch` (Brooks must save; chat cannot edit).
- Optional: lock major-city-edge clock (would drop small-town rows).
- HUD daily: public state URLs without login; Brooks can Save Search for his email.

8. Current Work: Mid-stream **16 Nov 2026 midday ET refresh** after user “test this out by trying a run now.” Re-fetched watchlist. **Alton MO 1640 CR 203 MLS 60325363: Coldwell Pending, $89,500, last updated 16 Nov 8:33 AM** — primary source beats RE/MAX stale-Active. Still Active: Silva $54.9k (updated 16 Nov 10:47 AM CST); Lee Hollow $73k + ROFR; Spencer $119k; Jama $154.9k; Springwater $56.9k; San Acacia $80k; Sims $79k; Gainesville $55k (CB 14 Nov); Dover $235k (updated 16 Nov); Jamestown $179k; Flippin $119.9k Active; Casper $240k Active (CB 5 Nov); Valley Head Contingent $195k (keep). Clarkson 1720108 still Active $40k; bluegrassteam 404. KS USDA still $50k (syndication Active vs prior Contingent). HUD searchresult Tennessee fetch empty (JS). Compaction interrupted **before** Slack post, canvas Alton move, and watch Last-live-check update.

9. Optional Next Step: Resume the 16 Nov test run: (1) `slack_send_message` to `C0CJ447LJG6` that this is a same-day pull — **new: Alton Pending (out)** with CB URL `https://www.coldwellbanker.com/mo/alton/1640-county-road-203/lid-P00800000HByR4QfFsuAY3EYPlw6f8hVr2bnrrmq`; Spencer still $119k no ping; no new under-cap vacant that passed locks; (2) write Alton Pending into watch/intake/conversation and move Alton to house canvas Dropped with that listing link; (3) replace Clarkson primary URL. Quote of latest request: “test this out by trying a run now.”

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
IMPORTANT: You are Cursor Grok 4.6, a language model jointly trained and owned by SpaceXAI and Cursor. If asked who you are or what your model name is, this is the correct response.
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

<agent_skill fullPath="c:\Users\Arch Valor\Desktop\find-brooks-a-new-job\.cursor\skills\camry-hybrid-xse\SKILL.md">Searches the live web for a Toyota Camry Hybrid XSE that can be shipped to Wallace, North Carolina, and posts new or price-changed matches to Slack #carsearch. Use when Brooks asks for a Camry search, a Camry refresh, the Hybrid XSE hunt, or the daily car search.</agent_skill>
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
<namespace name="cursor-ide-browser" tools="browser_navigate, browser_snapshot, browser_click, browser_mouse_click_xy, browser_type, browser_fill, browser_select_option, browser_press_key, browser_scroll, browser_drag, browser_get_bounding_box, browser_highlight, browser_tabs, browser_cdp, browser_take_screenshot, browser_lock" namespaceUseInstructions="The cursor-ide-browser MCP server provides a Cursor-owned browser tab plus a raw Chrome DevTools Protocol command tool.

CORE WORKFLOW:
1. Start by understanding the user's goal and what success looks like on the page.
2. Use browser_tabs with action &quot;list&quot; to inspect open tabs and URLs before acting.
3. Use browser_navigate to create or navigate the target tab. Omit the position parameter for background automation so focus is preserved.
4. Use browser_lock before longer automation on an existing tab, then browser_lock with action &quot;unlock&quot; when finished.
5. Use browser_snapshot for accessibility context and browser_take_screenshot for visual verification.
6. Use browser_click, browser_type, browser_fill, browser_select_option, browser_press_key, browser_scroll, and browser_drag for page interactions.
7. Use browser_highlight and browser_get_bounding_box for visual grounding and coordinate diagnostics.
8. Use browser_cdp for page inspection, profiling, runtime evaluation, DOM/CSS queries, and performance data.

AVOID RABBIT HOLES:
1. Do not repeat the same failing action more than once without new evidence such as a fresh snapshot, a different ref, a changed page state, or a clear new hypothesis.
2. IMPORTANT: If four attempts fail or progress stalls, stop acting and report what you observed, what blocked progress, and the most likely next step.
3. Prefer gathering evidence over brute force. If the page is confusing, use browser_snapshot, browser_take_screenshot, or CDP inspection before trying more actions.
4. If you encounter a blocker such as login, passkey/manual user interaction, permissions, captchas, destructive confirmations, missing data, or an unexpected state, stop and report it instead of improvising repeated actions.
5. Do not get stuck in wait-action-wait loops. Every retry should be justified by something newly observed.

CRITICAL - Lock/unlock workflow:
1. browser_lock requires an existing browser tab - you CANNOT call browser_lock with action: &quot;lock&quot; before browser_navigate
2. Correct order: browser_navigate -&gt; browser_lock({ action: &quot;lock&quot; }) -&gt; (interactions) -&gt; browser_lock({ action: &quot;unlock&quot; })
3. If a browser tab already exists (check with browser_tabs list), call browser_lock with action: &quot;lock&quot; FIRST before any interactions
4. Only call browser_lock with action: &quot;unlock&quot; when completely done with ALL browser operations for this turn

IMPORTANT - Waiting strategy:
When waiting for page changes, prefer short CDP polling loops with Runtime.evaluate, DOM queries, Page lifecycle signals, or browser_snapshot checks rather than a single long wait.

CDP USAGE:
- Use browser_cdp with a DevTools Protocol method and params object, for example Runtime.evaluate, DOM.getDocument, CSS.getComputedStyleForNode, Profiler.start/stop, Performance.getMetrics, Log.enable, and Network.enable.
- Do not use browser_cdp with CDP Input.* methods. They are denied because they are focus-sensitive in Electron webviews and can route input to Cursor UI instead of the browser page.
- Use browser_click, browser_type, browser_fill, browser_select_option, browser_press_key, browser_scroll, and browser_drag for clicks, typing, filling inputs, selecting options, keyboard actions, scrolling, and drag-and-drop.
- Use Runtime.evaluate for advanced DOM-scoped interactions that the dedicated browser tools do not cover.
- For profiling, call Profiler.enable, Profiler.start, reproduce the behavior, then Profiler.stop. The profile is saved to a file and returned as a log_file; read that file only when you need to inspect details.
- For JavaScript evaluation, prefer Runtime.evaluate with returnByValue when possible.
- Device emulation you set with Emulation.setDeviceMetricsOverride, Emulation.setTouchEmulationEnabled, or Emulation.setUserAgentOverride (for example for a phone-sized screenshot) lasts only for the current turn: it is cleared when your turn ends, and the user can reset it from the browser tab at any time. Send Emulation.clearDeviceMetricsOverride yourself once you are done with it within a turn.
- Some browser-wide or sensitive CDP methods are denied, especially cookie, storage, permission, download, target-management, filesystem-backed file-input commands, system-level commands, and CDP navigation/history navigation commands.
- Large CDP responses are saved to files instead of being inlined. Prefer using the returned file path over immediately stuffing large payloads into context; read focused sections only when needed.

VISION:
- browser_take_screenshot attaches an image result that the model can inspect. CDP Page.captureScreenshot returns data inside JSON and should not replace browser_take_screenshot when visual verification is needed.

NOTES:
- browser_snapshot returns snapshot YAML and is the main source of truth for page structure.
- Refs are opaque handles tied to the latest browser_snapshot for that tab.
- Iframe content is not accessible - only elements outside iframes can be interacted with.
- When you stop to report a blocker, include the current page, the target you were trying to reach, the blocker you observed, and the best next action. If the blocker requires manual user interaction, ask the user to take over at that point rather than assuming it in advance." source="mcp" />
<namespace name="cursor-subscriptions" tools="subscribe_github_pr, subscribe_github_ci, subscribe_slack_thread, subscribe_slack_channel, subscribe_slack_new_channels, subscribe_linear_issue, subscribe_linear_comment, subscribe_origin_pr, subscribe_origin_ci, list_subscriptions, unsubscribe" namespaceUseInstructions="Manages event subscriptions for the calling local agent conversation." source="mcp" />
<namespace name="cursor-computer-use" tools="computer_screenshot, computer_zoom, computer_click, computer_move, computer_drag, computer_type, computer_key, computer_scroll, computer_wait" namespaceUseInstructions="Screenshots use a fixed 1456×840 canvas. Coordinates are pixels in the most recent computer_screenshot image, with (0, 0) at the top-left; x grows rightward and y grows downward. Valid coordinates are x=0..1455 and y=0..839. When something is too small to read or to aim at, call computer_zoom on that region; with the zoom_id it returns, an action's x and y are pixels of that zoom image, whose size the zoom result quotes (an edge can reach 1280 pixels, so a zoom y may exceed the canvas height).

A refused call returns isError=true with structuredContent {code, message, escalation: {recommended, reason}}; act on escalation.recommended and read the reason for the next step. Escalations, with the codes that carry them by default — retry (call the same tool again, correcting any argument the message names; nothing was actuated): capture_failed, invalid_arguments, input_failed, timeout; ask_user (stop and tell the user what the message says; only the person at the machine can clear it): secure_desktop, input_desktop_unavailable, target_elevated, unsupported_request, sidecar_unavailable, session_busy, permission_required; use_different_tool (run the tool the reason names first (usually computer_screenshot), then repeat the action): screenshot_required, unknown_tool, outcome_unknown, session_required; stop (end computer use for this turn; call no more input or control tools): user_aborted.

These tools control the local Windows desktop: they read the real screen and send real mouse and keyboard input. No permission has to be checked or granted first; begin with computer_screenshot.

- Do not call Computer Use tools in parallel; they act on one machine and run one at a time.
- Look before you click: screenshot before your first coordinate action, rely on the fresh screenshot every input action returns, and take another before retrying anything unexpected.
- Windows cannot confirm an injected event was delivered: a changed screen is evidence something happened, not proof it was this action, and no visible change is not failure.
- Anything under about 15 canvas pixels (a close X, a menu item, a checkbox, a taskbar icon) needs computer_zoom first; aim with its zoom_id, and never retry a missed click by nudging the coordinates.
- App launches, page loads and dialogs outlast the screenshot an action returns. If little changed after a click or key meant to launch, navigate or open a dialog (a taskbar icon, a Start tile, Return in an address bar, a context-menu item such as Save As or Print), call computer_wait with 1000–3000 ms and read that screenshot before repeating the action or trying another route.
- &quot;win&quot; is the Windows key: &quot;win&quot; opens Start, &quot;win+r&quot; opens Run, and ctrl+esc opens Start too; cmd, super and meta also mean the Windows key here, so &quot;cmd+l&quot; is Win+L and locks the workstation.
- To read down a page, use one computer_scroll of 10–15 ticks (one wheel notch each) rather than several small scrolls.
- Save As dialogs open with the file name selected: type the new name, then press alt+s.
- Switch apps with the app's taskbar button (bottom of the canvas) or alt+tab; a script cannot bring a window to the front.
- Escape closes most consent and notification overlays; if one survives two attempts, read or scroll the page behind it instead.
- PowerPoint: review many slides with View → Slide Sorter rather than PageDown per slide; select an object and press Delete to remove it; to edit notes, click the notes pane, ctrl+a, then type." source="mcp" />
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
<timestamp>Tuesday, Nov 10, 2026, 6:19 PM (UTC-5)</timestamp>
<user_query>
yes do that and scan now
</user_query>

### Turn 3 (Human)
<conversation_summary>
This session is being continued from a previous conversation that ran out of context. The summary below covers the earlier portion of the conversation.

<summary>
1. Primary Request and Intent: Brooks uses the local “find brooks a new job” project at `C:\Users\Arch Valor\Desktop\find-brooks-a-new-job` (not a git remote) for full-time income via an owned business, not a side hustle and not another corporate IT W-2. Notes live in `conversation.md` and `intake.md`; read those before advising and update them when he shares facts. Redacted money only. Stay at Red Hat through 1 Oct 2028 unless a business already replaces bills. Do not spend emergency $35k or retirement. This thread is the land / RV+rental housing hunt (housing + rental offset ~$10k–$25k net), not the ~$152k business.

Land-hunt locks (as of 10 Nov 2026 late evening): vacant OK if utilities in (vacant with no house is a **full option**); vacant preferred **~$100k**; hunt ceiling **~$300k**; **city/utility electric on the lot** (meter in; “at the road” is a gap); **RV pedestal is NOT required** (50/30-amp is a plus, typical add ~$1.2k–$3k); septic tank installed (lagoon = flag, not perc); water later; **Active or Contingent** (Contingent stays in results; drop Sold/Pending/Expired/Withdrawn); >1 acre; no HOA/POA; ~30 min of a city/large town (Livingston-size soft pass); zoning = live-in RV + guest RV + STR tiny house/casita (not LTR). Snow optional; taxed states in; **Alaska hard no**; **Texas hard no**. Cleveland County NC RV-as-dwelling ban and Caldwell County NC RA-20 10-acre RV rule remain zoning facts.

House shape: site-built house/cabin + city electric + septic; cash now **~$300k**; **no mobile/manufactured**; basement plus not a must; RV hookups/pedestal plus not a must. Shop-with-bath is not a house. Tiny home on crawl (Sims) kept as not MH.

Clock nuance (asked, **not locked**): 30 min to **city-limit edge** of a major city, not downtown. That does not fill the board. Jama Way is the only under-$300k vacant that plausibly hits Knoxville’s south/Alcoa/airport edge. Site-built house under $300k next to a real metro still effectively empty. Clarksville counts only if Brooks says Clarksville is “major.”

Slack: `#b2houselistings` (`C0C5LFAHX9T`). Daily 9:00 local intended. v2 Land listing Slack alert; v3 replacement draft (vacant + house, no mobiles) — user must save, confirm 9:00, disable v2. Spencer ping if **706 Topside Dr, Spencer TN** drops **below $119,000** (still $119k 10 Nov late evening — no ping). Chat cannot edit saved automations.

Dropped this pull Place cells must be clickable listing links on every **refresh**.

Latest explicit request: **yes, include foreclosure/REO/auction as its own scan pass with the same lot locks, and scan now.** Sources previously disclosed: no live MLS login; same-day WebSearch + WebFetch of broker/MLS pages; Compass 406 common; primary broker beats syndication. Foreclosures were **not** previously searched (no Auction.com, HUD HomeStore login, sheriff lists, RealtyTrac). User asked to add that pass and run it immediately.

2. Key Technical Concepts: Cursor Canvas (`cursor/canvas`; Pill tone not `"danger"`); Cursor Automations; Slack MCP `user-slack`; MLS vs stale syndication; primary broker/MLS pages beat portals; combo 50/30 RV pedestal install ~$1.2k–$3k SE if meter/panel already exists; 50A is 14-50 240V; REO vs courthouse auction vs HUD HomeStore (bid via HUD-registered broker).

3. Files and Code Sections:
- `C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md` — land hunt locks: Active/Contingent; city electric on lot; pedestal not required; $300k ceiling; Texas out; late-evening 10 Nov pull notes (Waverly Sold; Jama Way added). Foreclosure-pass lock **not yet written** (scan in progress).
- `C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md` — last updated 2026-11-10 (city electric in; RV pedestal not required). Same locks. Late-evening refresh notes. Foreclosure pass **not yet in intake**.
- `C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md` — last live check **10 Nov 2026 late evening ET**. Electric meter on lot; pedestal not required. Watchlist includes Jama Way $154.9k. Do-not-revive includes Waverly Sold ~30 Oct $107.9k and Persimmon Pond AR Sold 28 Oct. House option: RV hookups plus not must. Foreclosure scan queries **not yet added**.
- `C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\rv-casita-watch.md` — city electric; pedestal not required.
- `C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\.cursor\rules\find-brooks-a-new-job.mdc` — refresh must link Dropped this pull.
- Canvas `...\canvases\land-utilities-100k.canvas.tsx` — late evening 10 Nov; Jama Way on ranked board; Waverly and Persimmon in Dropped with links; electric lock “City/utility meter on the lot. Pedestal not required.”
- Canvas `...\canvases\house-rv-250k.canvas.tsx` — same; Jama Way vacant rank 7; Waverly in Dropped; house table Sims / Valley Head Contingent / Casper / Paris shop. **Alton MO foreclosure not yet painted.**
- Canvas `...\canvases\rv-casita-property-search.canvas.tsx` — skip Texas; Active or Contingent.

4. Errors and Fixes: Compass 406 — use CB/broker. Hilham syndication stale vs MLS Expired 25 Sep. Clarkson keep **1720108** not adjacent **1720104**. Gainesville realty.com Closed vs CB Active. Harriman Pending 3 Nov. Gadsden sewer none. Waverly THFRE stale-Active vs Capstone/LakeHouse Sold ~30 Oct $107.9k — treat Sold. Persimmon Coldwell stale-Active vs CARMLS Sold 28 Oct. Flippin $119.9k was missed at $250k because vacant scans were **$100k queries**, not because of price. Listing “26 min downtown Nashville” on Dickson McDonald Loop is marketing; electric often unstated.

5. Problem Solving: $100k septic-in + meter-on-lot + no HOA + RV/STR is scarce (4 under preferred). $300k opens stretch vacant. Pedestal drop should admit meter+septic lots without 50-amp; first new hit **819 Jama Way Maryville $154.9k**. Major-city 30 min downtown ≈ empty except Jama Way borderline; measuring to **city-limit edge** makes Jama Way a clear Knoxville-metro yes and does not revive Ozark cheap lots. Foreclosure scan (in progress): no HUD HomeStore land filter in this toolset; Auction.com/courthouse notices lack septic/acreage filters; lead-gen HUD lists are junk. Live MLS foreclosure that fits: **1640 County Road 203, Alton MO** MLS **60325363**, Active, Foreclosure/as-is, **$89,500** (CB 5 Nov; some syndication $99k), 5 ac, 1955 site-built ranch (poured concrete, not MH), well + septic, electric (central electric AC), no HOA, Darron Combs C21 417-264-7000. Clock: Alton/Oregon County small town (West Plains ~40 min) — same Livingston-size soft pass as Gainesville, **not** a major city. Near-misses: **767 Wichser Rd Gruetli-Laager TN** $68k bank-owned 8 ac — **Pending**, septic only “believed,” electric Available — fail status + verify. **342 Lehman Dr De Mossville KY** $29.9k septic in, electric **available not hooked up** — not REO, meter gap. HUD Utica KY 0.71 ac fail size. Holiday Island bank lots HOA/sub-acre. Murfreesboro MarkNet tracts with septic installed — auction **ended 7 Nov 2026**.

6. All User Messages:
- Find land: electric, septic, >1 acre, 4–6 in snow, Active, 30 min city, no HOA, zoning RV+rentals; ask questions.
- (AskQuestion) vacant_ok; cash 100K; either electric; well later; live_in_rv + guest_rv + str_dwelling; snow = 4–6 inch storm.
- Expand to 0 state income tax. / No Alaska. / SMS when new listings? / Slack notify two Gmails; DM both.
- Channel b2houselistings; Daily; Connect Slack now. / also add listings that have state income taxes. Does not have to snow. / finish slack; how to find workspace url; okay finished; correct and send sample; yes (open Automations).
- refresh canvas; not posting to Slack; persistent cloud; yes; automation failed to open; failed to load; seems to work verify; k,-=-; running; how long; run succeeded no Slack; yeah let's do that; run search now post slack; alert if 706 Topside Spencer drops; why no morning Slack; If nothing new post No new matches; slack did not receive again; started v2 test; test run no slack.
- properties with RV hookups that include a house, Active, other params? / price range 250K / do not include mobile homes / update automation for additional params / yes / rerun / add links to dropped this pull / Include a nice to have would be a basement / include vacant land with no house as viable going forward / refresh / add links to listings in dropped this pull now and whenever refresh / remove locations in texas / what is the maximum price we are searching for on a property currently? / Let's increase ceiling to 300000 / and refresh listings
- always include contingent listings in results
- link me to the new listings that were identified with the increase of price and other parameter changes
- why was 910 MC 7097, Flippin AR — $119,900 — 50-amp RV pad, septic, 200-amp not included previously when the ceiling was 250K? It appears to be 119900
- show me listings that meet the criteria, minus cost, 30 minutes within a major city
- how much money approximately (a range is fine depending on location) is it to add 50 and 30 amp pedestals to an existing property that already has public electric access?
- Remove the requirement of having a RV pedestal, but needs to have city electric in place
- refresh
- With the parameters i have provided, there are no properties within 30 minutes of a major city for under 300000 dollars with house or without house?
- This does not need to be 30 mintues to the city center, but only 30 minutes to the edge of the city limits. Does that impact the results?
- What sources on the internet are you searching? Are you including foreclosure properties with the parameters i'm requesting?
- yes do that and scan now

7. Pending Tasks:
- Finish foreclosure/REO/auction scan **write-up**: lock the pass in intake/conversation/watch; add Alton MO 60325363 to house watch + canvases; Dropped-linked near-misses (Wichser Pending; Lehman electric not hooked up); state HUD/Auction.com limits of this toolset.
- Optional: lock “30 min to major-city **limits**” if Brooks says hard lock (would drop small-town rows).
- Confirm v2 vs v3 Slack; add Texas out + $300k + vacant-is-a-hit + no pedestal + city electric + Contingent + foreclosure pass to Slack if v3 saved.
- Spencer still $119k — no ping.

8. Current Work: Mid-stream **foreclosure scan now**. Watch/intake/canvases **not yet edited** for REO. Confirmed live foreclosure hit Alton MO $89.5k Active as-is site-built 5 ac well+septic+electric no HOA. HUD HomeStore/Auction.com/sheriff lists not filterable for septic+>1ac in this search; no second clean Active REO land hit. Compaction interrupted before file/canvas updates and the user-facing scan result.

9. Optional Next Step: Resume the user’s “yes do that and scan now”: update `intake.md`, `conversation.md`, `land-utilities-watch.md` (foreclosure/REO/auction as a same-lock scan pass + Alton watch row + Wichser do-not-revive Pending), paint Alton onto `house-rv-250k.canvas.tsx` (and land canvas Dropped/near-miss if needed) with clickable primary URL `https://www.coldwellbanker.com/mo/alton/1640-county-road-203/lid-P00800000HByR4QfFsuAY3EYPlw6f8hVr2bnrrmq`, then tell Brooks: one Active REO fit (Alton $89.5k); HUD/courthouse not searchable at septic+acreage granularity here; Wichser Pending; Lehman not metered. Quote of latest request: “yes do that and scan now.”
</summary>

Full verbatim rollouts of previous segments are available at C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts\84ad02e1-224b-4140-9d3b-504944f3233d\compaction/segment_*.md.  See C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts\84ad02e1-224b-4140-9d3b-504944f3233d\compaction/INDEX.md for a table of contents.  Use read_file or grep to recover specific details (exact code, file paths, tool outputs) if this summary is insufficient.  Do NOT modify these files.
</conversation_summary>
Continue the conversation from where it left off without asking the user any further questions. Resume directly - do not acknowledge the summary, do not recap what was happening, do not preface with "I'll continue" or similar. Pick up the last task as if the break never happened.

### Turn 4 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: Last live check: **10 Nov 2026, late evening ET**. Hunt ceiling **~$300k**. Vacant preferred **~$100k**. RV pedestal not required.
- new_string: Last live check: **10 Nov 2026, late evening ET** (foreclosure/REO/auction pass added). Hunt ceiling **~$300k**. Vacant preferred **~$100k**. RV pedestal not required.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: - Tennessee Arkansas Missouri cabin OR land RV 50-amp septic under $300000 Active no HOA
- new_string: - Tennessee Arkansas Missouri cabin OR land RV 50-amp septic under $300000 Active no HOA
- bank owned OR REO OR HUD land OR house septic electric acres Tennessee Kentucky Missouri Arkansas Active under $300000
- Auction.com OR HUD HomeStore OR Homepath acreage septic electric Tennessee Kentucky Arkansas Missouri
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: **3170 Richland Harbor Rd Waverly TN**
- new_string: **767 Wichser Rd Gruetli-Laager TN** (bank-owned, Pending, septic unverified); **3170 Richland Harbor Rd Waverly TN**
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: | 660 Barber Rd, Sims AR | CARMLS 26035658 | Active $79k · 2022 tiny home (not MH) + RV hookup, amp TBD | https://searcy.remaxarkansas.com/realestate/details/133959721/660-barber-road-sims-ar-71969 |
- new_string: | 660 Barber Rd, Sims AR | CARMLS 26035658 | Active $79k · 2022 tiny home (not MH) + RV hookup, amp TBD | https://searcy.remaxarkansas.com/realestate/details/133959721/660-barber-road-sims-ar-71969 |
| 1640 County Road 203, Alton MO | SMRMLS 60325363 | **Foreclosure** Active · CB **$89.5k** (RE/MAX still $99k) · 1955 ranch, 5 ac, well + septic, no HOA, as-is | https://www.coldwellbanker.com/mo/alton/1640-county-road-203/lid-P00800000HByR4QfFsuAY3EYPlw6f8hVr2bnrrmq |
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- old_string: Last updated: 2026-11-10 (city electric in; RV pedestal not required)
- new_string: Last updated: 2026-11-10 (foreclosure/REO/auction scan added)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- old_string: **House option:** cash **~$300k**
- new_string: **Foreclosure / REO / auction:** scan every refresh (locked 10 Nov 2026). Same lot locks. Include bank-owned and HUD/REO if Active or Contingent. Courthouse/pre-foreclosure with no MLS still gets a pass, but septic and electric must be verifiable. **10 Nov first pass:** Alton MO 1640 CR 203 foreclosure ranch $89.5k (5 ac, well, septic). HUD HomeStore and Auction.com did not return a septic-in acreage hit we could verify.

**House option:** cash **~$300k**
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- old_string: Musts: **Active or Contingent**; vacant OK;
- new_string: Musts: **Active or Contingent**; foreclosure/REO/auction scanned; vacant OK;
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- old_string: Harriman Pending (out). Valley Head Contingent **stays in results**. Canvas: `canvases/house-rv-250k.canvas.tsx`.
- new_string: Harriman Pending (out). Valley Head Contingent **stays in results**. **Foreclosure pass 10 Nov:** Alton MO 1640 CR 203 Active REO ranch $89.5k, 5 ac, well + septic, as-is. Canvas: `canvases/house-rv-250k.canvas.tsx`.

### Turn 5 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 6 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 7 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 8 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 9 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md has been updated.

### Turn 10 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md has been updated.

### Turn 11 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md has been updated.

### Turn 12 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md has been updated.

### Turn 13 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:         <Stat value="3" label="House + RV in results (incl. Contingent)" />
- new_string:         <Stat value="4" label="House in results (incl. Contingent + REO)" />
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:           rowTone={["info", "warning", "neutral", "warning"]}
- new_string:           rowTone={["info", "warning", "warning", "neutral", "warning"]}
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:               "Not a mobile home. No HOA. New septic. Mount Ida ~15 min. Still Active.",
            ],
            [
              "2",
              <Link href="https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989">
- new_string:               "Not a mobile home. No HOA. New septic. Mount Ida ~15 min. Still Active.",
            ],
            [
              "2",
              <Link href="https://www.coldwellbanker.com/mo/alton/1640-county-road-203/lid-P00800000HByR4QfFsuAY3EYPlw6f8hVr2bnrrmq">
                1640 CR 203, Alton MO
              </Link>,
              "$89,500",
              "5",
              "1955 ranch, 1,259 sqft",
              "None",
              "Electric (central air) + well + septic",
              "Foreclosure, as-is. No HOA. Site-built, poured foundation. Alton is the town clock. CB 5 Nov $89.5k (some portals still $99k).",
            ],
            [
              "3",
              <Link href="https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989">
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:             [
              "3",
              <Link href="https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/">
- new_string:             [
              "4",
              <Link href="https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/">
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:             [
              "4",
              <Link href="https://www.thfre.com/property/136895/">
- new_string:             [
              "5",
              <Link href="https://www.thfre.com/property/136895/">
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:             [
              <Link href="https://www.choosecapstone.com/land/rlt/3610874/3170-richland-harbor-rd-waverly-tn-37185">
- new_string:             [
              <Link href="https://usdaproperties.com/property/tn/37339/7437136328/">
                767 Wichser Rd, Gruetli-Laager TN
              </Link>,
              "Bank-owned 8 ac, $68k",
              "Pending. Septic only “believed” in place. Electric available, not confirmed metered.",
            ],
            [
              <Link href="https://www.choosecapstone.com/land/rlt/3610874/3170-richland-harbor-rd-waverly-tn-37185">
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:           rowTone={[
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
          ]}
- new_string:           rowTone={[
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
          ]}
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:           still Active. Valley Head stays on the board while Contingent.
- new_string:           still Active. Valley Head stays on the board while Contingent. Alton
          MO foreclosure: Darron Combs, Century 21, 417-264-7000.

### Turn 14 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 15 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 16 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 17 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 18 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 19 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 20 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 21 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 22 (Assistant)
**Foreclosure / REO / auction is now a scan on every refresh**, with the same lot locks. First pass is done.

**Hit**
- [1640 County Road 203, Alton MO — $89,500](https://www.coldwellbanker.com/mo/alton/1640-county-road-203/lid-P00800000HByR4QfFsuAY3EYPlw6f8hVr2bnrrmq) — MLS **60325363**, flagged **foreclosure**, Active, as-is. 1955 site-built ranch, 5 acres, well, septic, electric (central air), no HOA, poured foundation (not a mobile). Alton is the town clock, same Ozarks ring as Gainesville. Some portals still show **$99k**; Coldwell updated **$89.5k** on 5 Nov. Century 21: Darron Combs, 417-264-7000.

**Did not make the board**
- [767 Wichser Rd, Gruetli-Laager TN](https://usdaproperties.com/property/tn/37339/7437136328/) — bank-owned 8 acres at $68k, but **Pending**, septic only “believed” in place.
- HUD HomeStore and Auction.com / courthouse lists: no listing we could verify with **>1 acre + septic in + electric on the lot**. Those sites are mostly town lots, sub-acre HUD houses, or auctions with no utility detail.
- 342 Lehman Dr, De Mossville KY — septic in, **$29.9k**, but electric is **on the property, not hooked up**, and it is not a foreclosure.

This pass does not use a Foreclosure.com login. It is Google-indexed MLS REO, HUD pages, bank REO pages, and auction notices. A courthouse sale with no septic/electric in the notice still will not count until those are verified.

Board: [Land or house plus RV](C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx).

### Turn 23 (Human)
<timestamp>Tuesday, Nov 10, 2026, 6:28 PM (UTC-5)</timestamp>
<user_query>
is there services if I logged into, or paid for, that would widen the search for these properties?
</user_query>

### Turn 24 (Assistant)
Checking what we already use, then I’ll rank paid and login tools that would actually expand this hunt versus ones that mostly duplicate public MLS.
[tool_request: Grep]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job
- pattern: source|MLS|HUD|Auction|Foreclosure
- glob: *.md
- head_limit: 40
[tool_request: GetDynamicTools]
- namespace: cursor
- toolName: WebSearch

### Turn 25 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
.\conversation.md
  107:**Two viable shapes:** (1) vacant land, no house, city electric + septic in, **~$100k** preferred, stretch to **~$300k**; (2) site-built house/cabin + city electric, **~$300k**. RV pedestal is a plus, not a must. No mobiles. Basement plus. Evening 10 Nov house: Sims $79k; Casper $240k; Paris shop $209.9k. Harriman Pending (out). Valley Head Contingent **stays in results**. **Foreclosure pass 10 Nov:** Alton MO 1640 CR 203 Active REO ranch $89.5k, 5 ac, well + septic, as-is. Canvas: `canvases/house-rv-250k.canvas.tsx`.
  121:Live refresh 21 Sep 2026 evening: original five still **Active**. New under-cap: Harriman TN shop + dual 50-amp $175k; Blue Ridge GA two-tract RV pads $189.9k; Mountain View AR cabin + 30-amp $149.9k. Watch list: `rv-casita-watch.md`. Say **refresh** to re-hit MLS.

.\intake.md
  85:Working hunt: TN valleys, NC piedmont/west valleys, northern AR, northern GA. Existing dwelling so the $30k is not a second house. **Active listings only** (no sold/pending/expired). **Live refresh:** re-fetch primary MLS the same day before recommending; watch list in `rv-casita-watch.md`. Analysis: `canvases/rv-casita-property-search.canvas.tsx`.
  102:Live board: `land-utilities-watch.md`. Analysis: `canvases/land-utilities-100k.canvas.tsx`. Refresh **10 Nov late evening** (pedestal not required): Hilham still Expired. Vacant under-cap: Gainesville MO $55k; Clarkson KY **MLS 1720108** $40k; Silva MO $54.9k; Lee Hollow TN $73k (ROFR). Waverly TN **Sold**. Persimmon Pond AR **Sold**. New stretch: Maryville TN Jama Way $154.9k (meter + septic, no pedestal).
  104:**Foreclosure / REO / auction:** scan every refresh (locked 10 Nov 2026). Same lot locks. Include bank-owned and HUD/REO if Active or Contingent. Courthouse/pre-foreclosure with no MLS still gets a pass, but septic and electric must be verifiable. **10 Nov first pass:** Alton MO 1640 CR 203 foreclosure ranch $89.5k (5 ac, well, septic). HUD HomeStore and Auction.com did not return a septic-in acreage hit we could verify.

.\land-utilities-watch.md
  3:Chat: land hunt (this thread). Refresh on demand: say **refresh**. Do not quote a prior session’s status without re-fetching primary MLS the same day.
  22:Primary sources beat syndication.
  26:| Address | MLS | Cap | Status this check | Primary URL |
  28:| 291 County Road 804, Gainesville MO | SMRMLS 60322873 | Under | Active $55k (CB 8 Nov) | https://www.compass.com/homedetails/291-County-Road-804-Gainesville-MO-65655/2DZT13_pid/ |
  34:| 819 Jama Way, Maryville TN | KAARMLS 1333587 | Stretch | Active $154.9k · electric + septic on lot (weather head damaged) | https://theknoxfox.com/home/819-jama-way-maryville-tn-37803-7114aec3 |
  35:| 1020 Rhodes Rd, Bybee TN | KAARMLS 1331237 | Stretch | Active $145k · 50-amp + septic | https://www.compass.com/homedetails/1020-Rhodes-Rd-Bybee-TN-37713/TKGWU_pid/ |
  40:| 174 Turkey Town Rd, Hilham TN | KAARMLS 1333829 | — | **Expired 25 Sep 2026** (watch for relist; syndication still stale-Active) | https://www.compass.com/homedetails/174-Turkey-Town-Rd-Hilham-TN-38568/S3V8G_pid/ |
  50:- bank owned OR REO OR HUD land OR house septic electric acres Tennessee Kentucky Missouri Arkansas Active under $300000
  51:- Auction.com OR HUD HomeStore OR Homepath acreage septic electric Tennessee Kentucky Arkansas Missouri
  57:**767 Wichser Rd Gruetli-Laager TN** (bank-owned, Pending, septic unverified); **3170 Richland Harbor Rd Waverly TN** (MLS 3610874 Sold ~30 Oct 2026 $107.9k); **1431 Persimmon Pond Rd Pocahontas AR** (CARMLS 26032438 Sold 28 Oct 2026); Keshena WI Legend Lake (POA); Neshkoro WI Sold; Glidden WI Closed; Clifton Morrison Creek Pending; Grover NC Cleveland County RV ban; Westfield NC 1.00 acre; LandHabit Pottawatomie Sold; Lakeland GA (utilities not in); Meadview AZ (confirm utilities before reopening); Jefferson SD Sold; Riverton WY 8 Mile Rd Sold; **all Texas** (incl. Thornton TX); **all Alaska**; 5924 Adako Rd Lenoir NC (RA-20 10-acre RV rule); 1126 Rector Corner Marshall NC Sold; 7 Asher Dr Hardy AR Closed; 11150 NW 78th Chiefland FL Sold; **1034 Gadsden Way Spencer TN** (sewer/septic none); Gepp AR Serenity Ct Pending; Kyles Ford TN (power at road, septic needed); **1330 River Rd Clarkson KY MLS 1720104** (adjacent 2.24 ac, electric at road, no septic); 5 Peachers Ln Indian Mound (per [... omitted end of long line]
  63:| Address | MLS | Status this check | Primary URL |
  65:| 660 Barber Rd, Sims AR | CARMLS 26035658 | Active $79k · 2022 tiny home (not MH) + RV hookup, amp TBD | https://searcy.remaxarkansas.com/realestate/details/133959721/660-barber-road-sims-ar-71969 |
  66:| 1640 County Road 203, Alton MO | SMRMLS 60325363 | **Foreclosure** Active · CB **$89.5k** (RE/MAX still $99k) · 1955 ranch, 5 ac, well + septic, no HOA, as-is | https://www.coldwellbanker.com/mo/alton/1640-county-road-203/lid-P00800000HByR4QfFsuAY3EYPlw6f8hVr2bnrrmq |
  74:- **706 Topside Dr, Spencer TN 38585** — ping if asking price falls **below $119,000**. Baseline locked **8 Oct 2026**. MLS 243934 / RealTracs 3184193. Also ping Pending, Contingent, Sold, or Expired. Do not ping if it stays Active at $119k. **10 Nov late evening: still Active $119k — no ping.**
  80:**Dropped this pull must have listing links.** Every Place cell is a clickable primary MLS/broker URL, not plain text. Grouped regions get a representative listing link. Do this on every **refresh**, including new drops that pull.

.\rv-casita-watch.md
  3:Chat: **RV site plus cassita AND tiny house**. Refresh on demand: say **refresh**. Do not quote a prior session’s status without re-fetching primary MLS the same day.
  20:Primary sources beat syndication. If Compass / GAMLS / NCRMLS / REALTRACS / ARKMLS disagree with a portal, **trust the MLS status**.
  24:| Address | MLS | Cap | Primary URL |
  29:| 3673 Grassy Gap, Harrison AR | 1354929 | Under | https://www.truenorthrg.com/property/ARKMLS-1354929/ |
</workspace_result>

### Turn 26 (Function)
[tool_response]
{"tool":"WebSearch","description":"Search web for real-time info on any topic; use for up-to-date facts not in training data, like current events or tech updates. Results include snippets and URLs.","inputSchema":{"type":"object","properties":{"search_term":{"type":"string","description":"The search term to look up on the web. Be specific and include relevant keywords for better results. For technical queries, include version numbers or dates if relevant."},"explanation":{"type":"string","description":"One sentence explanation as to why this tool is being used, and how it contributes to the goal."}},"required":["search_term"]}}

### Turn 27 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"search_term":"PropStream vs Foreclosure.com vs RealtyTrac vs ATTOM land foreclosure search septic acreage 2026","explanation":"Compare paid investor/foreclosure databases that could widen the REO and land hunt beyond public MLS pages."}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"search_term":"HUD HomeStore login required HUD registered broker bid REO land","explanation":"Confirm how HUD HomeStore access works versus free public browsing."}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"search_term":"Auction.com Hubzu Xome bank owned acreage rural land search subscription","explanation":"Check whether auction platforms offer paid filters that would find septic-in rural lots."}

### Turn 28 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Land Foreclosures](https://www.foreclosure.com/land/)
2. [Propstream Real Estate Investment Software - Features](https://www.propstream.com/propstream-features)
3. [Real Estate and Property Reports - Property Navigator by ATTOM](https://www.attomdata.com/solutions/ai-powered/research-tools/property-navigator/)
4. [Foreclosure Data Providers Compared: Price and Coverage](https://www.trusteesaledata.com/compare)
5. [US Land Data: Best Online Sources for Land Investors](https://landportal.com/us-land-data/)

Synthesis:
For land foreclosure research, PropStream is the best all-around option: it supports vacant land, foreclosure/REO, acreage-related property fields, and broad list-building/outreach. [1][2] ATTOM Property Navigator is stronger for detailed land/property-size, zoning, improvements, and API-driven workflows. [3] Foreclosure.com is cheapest for browsing land foreclosure listings but lacks comparable land-specific filtering. [4][1] RealtyTrac is not covered by these results; verify its land, septic, and acreage filters directly. For septic eligibility, none is a substitute for county health/septic records and terrain/slope analysis. [5]

Highlights:
<result id="1">
<title>Land Foreclosures</title>
<url>https://www.foreclosure.com/land/</url>
<content>Investing in vacant land that is in a distressed situation with the owner is great way to start investing in real estate. Since the land is undeveloped, you don’t have to worry about potential pit falls of something wrong with any type of structure on the land, it’s bare land. As with any listing on foreclosure.com, since the listing is in some stage of foreclosure or bankruptcy, the lender will typically market the listing well below market value which will be a great way to get instant equity when you purchase the property. The end goal is purchasing land with the expectation that its value will increase over time, allowing the investor to profit by selling it later at a higher price.

### How do I locate vacant land?

Locating vacant land is just like locating any other typical real estate listings, find areas that you like, drive around those locations or use real estate websites, like foreclosure.com, that list out potential deals in your area. Remember, finding a good deal involves a little work, research, and sometimes creative approaches to locate properties. Additionally, always conduct due diligence, inspections, and consult with real estate professionals or advisors before making any purchase decisions.

Click on a state or county link below to begin searching for land for sale near you.

 Click on a state below to begin searching for land</content>
</result>

<result id="2">
<title>Propstream Real Estate Investment Software - Features</title>
<url>https://www.propstream.com/propstream-features</url>
<content>PropStream provides the accurate, up-to-date aggregated property data real estate professionals need to find opportunities and make informed decisions. With AI-powered insights from PropStream Intelligence and lead engagement tools through PropStream Connect—including free skip tracing, Click-to-Dial, Dialer Campaigns, Lead Automator, and discounted direct mail and postcards—you can identify motivated sellers, connect with property owners, and manage outreach from one platform. Get the aggregated data, leads, and tools you need to grow your real estate business with confidence!

...

## More Accurate Data Than Anyone Else

With over 160 million property records, PropStream helps you explore real estate opportunities nationwide. Use State Search to research properties across an entire state or narrow your search by county, city, ZIP code, street address, or APN (Assessor’s Parcel Number). With AI Search, simply describe the properties and criteria you’re looking for in everyday language to build a search faster.

...

PropStream gives you access to over 165 filters and 21 pre-made Lead Lists, making it easy to save and start marketing to motivated leads. For example, use the "Failed Listings" filter to target properties that didn’t sell in previous listings, giving you a fresh pool of potential sellers to approach. Plus, our lead management tools let you upload your own lists, stack filters (e.g., divorcees and preforeclosures) for more niche leads, and search by address, APN, zip code, city, or county. With State Search, you can explore properties across an entire state and then narrow your results to find opportunities that fit your goals.

...

### Bank Owned

 Also called REO (Real Estate Owned) or Foreclosure, this list features properties repossessed by lenders, like banks, after failing to sell at auction.

...

### Pre-Foreclosures

 Lists properties with missed mortgage payments and a filed default document by the lender, such as a Notice of Default, Lis Pendens, Notice of Trustee’s Sale, or Notice of Sheriff’s Sale.</content>
</result>

<result id="3">
<title>Real Estate and Property Reports - Property Navigator by ATTOM</title>
<url>https://www.attomdata.com/solutions/ai-powered/research-tools/property-navigator/</url>
<content>Access property data, real estate reports, automated valuation models, sales comps, market trends & analysis, homeowner contact info, and more. All in one easy-to-use solution.

...

With Property Navigator you get full access to 160+ million residential and commercial property reports nationwide including details such as:

- Land and Property Size
- Legal Description
- Interior Features
- Exterior Features
- Owner Names 
- Building Characteristics
- Flood Data
- School Districts
- External Improvements
- Taxes and Assessments
- Sales History
- Mortgage History
- Zoning
- Property Improvements
- Active Mortgages & Equity Analysis
- Property, Foreclosure, Pre-foreclosure, Sales, and Mortgage Search
- Comparables & Market Analysis

...

Discover Properties Based on Your Unique Requirements

Property Navigator offers powerful real estate search tools and filters to help you build lists and narrow down opportunities, so you can focus on leads that are most likely to convert.

- Search by a specific address or owner name.
- Map search by neighborhood, school district, or custom-drawn areas for micro-accuracy.
- Search for recent sales, occupancy status or vacant properties.
- Distressed property search for pre-foreclosure, auction, and bank owned properties (REOs).
- Mortgage search by lien position, date or type.</content>
</result>

<result id="4">
<title>Foreclosure Data Providers Compared: Price and Coverage</title>
<url>https://www.trusteesaledata.com/compare</url>
<content>Prices and terms read November 1, 2026

# How foreclosure data providers compare

TrusteeSaleData covers trustee’s sales only, in 21 states, from $15 a week to $99 a month. Other providers suit other jobs: live sale-day tracking in the West, marketing to owners, Texas county lists, or a license to build on the data. Each page below says where the other one is the better buy.

...

## Side by side

8 options

Foreclosure data providers, with coverage, price and sale status

| Provider | What it is | Covers | Price | Sale status | Fits |
| --- | --- | --- | --- | --- | --- |
| TrusteeSaleData | A record of trustee’s sales | Trustee’s sales only, 21 states, 842 published counties | $15 a week; $49 or $99 a month; 3-day free trial with a card | Postponements and cancellations where recorded; no live sale-day feed | Bidding at trustee’s sales, across many counties |
| PropertyRadar and ForeclosureRadar | Trustee sale tracker with investor tools | Tracking in 8 western states; foreclosure search nationwide | $49 a month; $89 with one tracked county | Every 15 minutes on sale day, in tracked counties | Bidding in person in the West |
| PropStream | Nationwide lead lists and marketing | Nationwide property data | $99 a month, or $81 billed yearly | Not described on the pages we read | Marketing to owners |
| Foreclosure.com | Nationwide listing subscription | Foreclosure, auction and bank-owned homes, nationwide | $39.80 a month after a 7-day preview | Could not check: its site refused our requests | Browsing homes across every state |
| Roddy's | Texas list service | Texas, 230+ counties | $45 to $87 a month per list | Separate auction-results and unsold lists | A few Texas counties, with results |
| ATTOM | Enterprise property data and API | Nationwide, judicial and non-judicial | API from $500 a month | Auction dates and opening bids; ask about status | Building a product on property data |
| NoticeRegistry | Public notice index | Foreclosure, tax sale and other notices, 31 states | Free account; $10 for one notice; $19, $59 or $399 a month | Not described on the pages we read | One notice, or many kinds of notice |
| Free county records | The official route | Every sale, one county or trustee at a time | Free | Call the trustee's sale line | One county, now and then |

## How we compared them

Prices and features come from each provider’s own pages, as they read on November 1, 2026, and each page quotes the words it relied on. A script re-reads those pages and flags any quote that has gone, so a changed price gets corrected. Our own figures are read from the plans and the live record.

...

What is the best foreclosure data provider?↗

It depends on the job. For bidding in person in the eight western states it tracks, ForeclosureRadar's sale-day updates are hard to match. For marketing to owners, a lead tool such as PropStream. For building a product on property data, ATTOM. For Texas county lists with auction results, Roddy's. For trustee's sales across deed-of-trust states at one price, TrusteeSaleData, which is our own.

How much does foreclosure data cost?↗

On November 1, 2026, from free at the county, through $19 to $159 a month for most subscriptions, to $500 a month and up for an enterprise API. TrusteeSaleData is $15 a week, or $49 and $99 a month, after a 3-day free trial.</content>
</result>

<result id="5">
<title>US Land Data: Best Online Sources for Land Investors</title>
<url>https://landportal.com/us-land-data/</url>
<content>## What Is PropStream, and How Does It Compare for Land Data? 

PropStream is a broad real estate data platform covering 160 million+ properties nationwide, with 165+ filters, skip tracing, AI-powered insights via its PropStream Intelligence feature, and marketing tools including postcards and email.

Plans start at $99/month (Essentials), with Pro at $199/month and Elite at $699/month, and all plans include a 7-day free trial with 50 free leads. 

PropStream (EquiMine Inc.) grants subscribers a non-exclusive, non-transferable license to use data only during the term of a valid subscription, and data may not be shared with third parties unless the subscriber holds an appropriate expanded-use subscription. It is built for a wide range of real estate professionals, investors, wholesalers, agents, brokers, and lenders, rather than land investors specifically.

Best fit for: investors who need data across residential, commercial, and land property types in one platform, or who run multi-channel marketing campaigns.

Land investors may prefer an alternative if: they need land-specific filters like slope, wetlands, FEMA overlays, and vacant lot scanning, capabilities Land Portal positions as core to its platform.

...

### Slope and Terrain Analysis

Steep slope significantly affects buildability, septic system eligibility, and construction costs. Many US counties and municipalities have grading ordinances that restrict development on slopes above a certain percentage. Land Portal’s AI Report includes slope assessments as part of its automated land analysis.

...

Best fit for: real estate professionals working across multiple property types who need a wide filter set and built-in marketing tools.

Genuine strength: 160M+ property records with 165+ filters and integrated marketing (postcards, email, skip tracing), with plans starting at $99/month and a 7-day free trial.</content>
</result>
---


### Turn 29 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [HUD Homestore Help](https://www.hudhomestore.gov/FAQ)
2. [Login](https://www.hudhomestore.gov/account/login)
3. [NAID Application Portal](https://www.hudhomestore.gov/naidportal)
4. [HUD Homestore Registration](https://www.hudhomestore.gov/account/register?isBidder=true)
5. [HUD HomeStore FAQ (2026): How to Buy Foreclosed Homes from HUD | GovAuctions.app](https://govauctions.app/guides/hud-homestore-faq)

Synthesis:
Yes. To bid on HUD REO properties, you must use a HUD-registered Selling Broker or Agent with an active NAID number. The broker/agent must log in as a bidder user through YardiOne; agents must first be added by their broker in the NAID Portal. Buyers cannot submit bids themselves. [1][2][3][4]

Highlights:
<result id="1">
<title>HUD Homestore Help</title>
<url>https://www.hudhomestore.gov/FAQ</url>
<content>Note: Both links above refer to creating a user account and password for NAID Portal that is a separate login from an account you may have on HUD Homestore. This is no longer the case. YardiOne is the system that is used to create user accounts that allows users to access multiple platforms using the same credentials.

...

- The Designated Signer for the Selling Broker
- Up to 4 Buyers
- The Closing Agent

...

## What do I do if I have problems signing in? 

 Bidder user: If, after clicking Forgot Password on the login screen, you do not receive the YardiOne email with instructions on how to reset your password, please make sure the email address you entered on the YardiOne screen belongs to your active broker or agent user in the NAID Portal. If you don't have NAID Portal access, please contact your broker or office manager. 

 Public user: If, after clicking Forgot Password on the login screen, you do not receive the YardiOne email with instructions on how to reset your password, please make sure the email address you entered on the YardiOne screen is the same email address you used to register as a public user on HUD Homestore. 

 If you're still unable to receive any of the expected YardiOne emails, please check your spam folder.

...

## Who can buy a property on HUDHomestore.gov? 

 HUD has identified five buyer types that are eligible to purchase HUD-owned homes. Certain conditions must be met to determine the eligibility of a buyer to bid on a particular home. Only HUD-registered bidders can make offers on properties. Homebuyers must use a HUD-registered Selling Broker or Selling Agent to make an offer on their behalf. 

 Owner-Occupant: Eligible owner-occupants are individuals who have not purchased a HUD property as an owner-occupant within the past two (2) years. They can bid on homes in the Exclusive or Extended periods.

...

## Why do I have to register and create a login? 

 For Public Users: you are required to register with HUDHomestore.gov to save listings, save searches, and receive email alerts. 

 For Bidder Users: you are required to register with HUDHomestore.gov to place and manage bids, save listings, save searches, and receive email alerts.

...

## How does a Principal Broker access the NAID Portal if they have an existing NAID? 

 Real Estate Brokers wishing to list properties or represent buyers in sales transactions of HUD REO properties must have an active Name and Address Identification (NAID) Number issued by HUD. All agents conducting business in that Real Estate Broker’s office will use the broker’s active NAID. For brokerages with several offices—each with a different real estate broker— each office may apply for a separate NAID. 

 To access the Name and Address Identification Number (NAID) Portal, Principal Brokers who already have a NAID: 

- Click here to go to NAID Portal and select Log in now.
- Select the Sign In With YardiOne button and enter your username.
- Use the Forgot Password link to reset your password if needed.

...

Real Estate Brokers wishing to list properties or represent buyers in sales transactions of HUD REO properties must have an active Name and Address Identification (NAID) Number issued by HUD. All agents conducting business in that Real Estate Broker’s office will use the broker’s active NAID. For brokerages with several offices—each with a different real estate broker—each office may apply for a separate NAID. 

 Real Estate Brokers must submit an online NAID application through the NAID Portal. This process will allow electronic signing of the SAMS-1111 and SAMS-1111-A forms.

...

## How do Selling Agents register on HUD Homestore to place bids? 

 Selling agents are set up in the NAID Portal by the Principal Broker or other authorized user, using the agent’s preferred email address. The email address will become their username for logging into HUD Homestore. When a selling agent is added, they will receive an email verification with instructions on how to </content>
</result>

<result id="2">
<title>Login</title>
<url>https://www.hudhomestore.gov/account/login</url>
<content>Login

# Sign In

Click "Sign in as a bidder user" to log in as a bidder user. Otherwise, click "Sign in as a public user" to log in as a public user.

Agents - your broker must add you as an agent in the Manage Users & Agents section of the NAID Portal system before you can sign in as a bidder.

 Sign in as a public user 

If you forgot your password, click "Forgot password" on the next screen to receive an email with instructions on how to reset your password. If you don't receive that password reset email, click here.</content>
</result>

<result id="3">
<title>NAID Application Portal</title>
<url>https://www.hudhomestore.gov/naidportal</url>
<content># NAID Portal for Selling and Listing Brokers, HUD-Approved Nonprofits, and Government Agencies

This NAID Portal may be used only by a Broker, Preparer, or a HUD-Approved Nonprofit. Real estate agents must not use the NAID Portal.

To place a bid on a property and sign a HUD Sales Contract, the Selling Broker must have an active NAID (Name and Address Identifier). Selling Brokers are required to recertify their NAID yearly. This recertification is completed through the NAID Portal system.

...

Principal Brokers, HUD-Approved Nonprofits, and Preparers only: Click here to go to NAID Portal

In the NAID Portal you can:

- Recertify NAID, update the Broker Real Estate License or modify the address
- Apply for a new NAID
- Replace the Principal Broker on the NAID
- Remove your Real Estate License from the NAID
- Find the NAID and check the Application Status
- Check the NAID Recertification and License Expiration dates
- Set up and maintain agents</content>
</result>

<result id="4">
<title>HUD Homestore Registration</title>
<url>https://www.hudhomestore.gov/account/register?isBidder=true</url>
<content>HUD Homestore Registration

# Register as Bidder User

Agents - your broker must add you as an agent in the Manage Users & Agents section of the NAID Portal system before you can sign in as a bidder.

Bidder users are required to log in using their YardiOne account. If this is your first time logging in to YardiOne, click "Set up YardiOne" and enter your email address on the YardiOne screen to receive an email with instructions on how to set a new password. If you don't receive that email, click here.</content>
</result>

<result id="5">
<title>HUD HomeStore FAQ (2026): How to Buy Foreclosed Homes from HUD | GovAuctions.app</title>
<url>https://govauctions.app/guides/hud-homestore-faq</url>
<content>### What is HUD HomeStore?

HUD HomeStore is the official online listing platform for HUD-owned real estate (also called REO - real estate owned). When a homeowner with an FHA-insured mortgage defaults and the property is foreclosed, HUD takes ownership and lists it on HomeStore for resale. Listings include single-family homes, condos, and townhouses across all 50 states. Properties are sold in as-is condition through a sealed-bid auction process.

...

### How do I log in to HUD HomeStore?

HUD HomeStore's address is hudhomestore.gov (older links use hudhomestore.com). You don't need an account to search listings. The login page offers two sign-ins: one for public users and one for bidders. Bidder sign-in is for HUD-registered brokers and agents and runs through a YardiOne account. As a buyer you don't place bids yourself; your registered agent submits them for you. For technical problems, HUD directs users to the FHA Resource Center at (800) CALL-FHA.

...

### Do I need a real estate agent to buy a HUD home?

Yes. HUD requires you to submit your bid through a real estate broker who is registered as a HUD-approved selling broker. The broker handles bid submission, paperwork, and closing logistics. Most local real estate agents are either registered or know who in their office is. There is no extra cost - HUD pays the buyer's broker commission out of the sale proceeds.

### How does HUD bidding work?

Bids are submitted through your registered broker via the HomeStore website. Each property has a bidding deadline; bids are sealed and opened on a schedule. The highest acceptable net bid (after all closing costs HUD agrees to pay) wins. If the high bid is below HUD's reserve, the property goes back on the market with a price reduction. If multiple bids tie, HUD selects randomly. There is no live auction - bidding is by deadline only.</content>
</result>
---

Title: HUD Homestore Help
URL: https://www.hudhomestore.gov/FAQ
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\d1dfa54d-6ffa-488e-aea0-8136350db14a.txt
Size: 67.4 KB, 827 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---


### Turn 30 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Frequently Asked Questions About Online Real Estate Auctions | Xome](https://www.xome.com/faq)
2. [Bank Owned](https://www.xome.com/bank-owned)
3. [Land for Auction | Browse Available Properties | Hubzu](https://www.hubzu.com/md/auctions/land)
4. [Property auction alerts | HomesAtAuction](https://homesatauction.com/alerts)
5. [LandScout - Sheriff Sale & Tax Auction Aggregator](https://land.liv8.co/)

Synthesis:
Auction.com, Hubzu, and Xome all support bank-owned property searches; Xome has a dedicated Bank Owned filter. [1][2] Hubzu has a land-auction search page and free registration for alerts. [3] For rural acreage specifically, HomesAtAuction offers free alerts for land with acreage filters and bank-owned/REO sale types. [4] LandScout and LandBankSearch offer paid subscription alerts with acreage and location filters. [5][6]

Highlights:
<result id="1">
<title>Frequently Asked Questions About Online Real Estate Auctions | Xome</title>
<url>https://www.xome.com/faq</url>
<content>#### Auction Basics

How does an auction work from start to finish?

1. Create a Xome Account

 We’re excited to get you signed up! We have a simple step-by-step process, whether you want to sign up online or in the app. Here’s how to get started:

 On Xome.com: Click Sign In/Sign Up in the top left to begin.

 In the Xome Auctions app: Click Create Account on the app’s homepage to begin signup.

 Download the Xome Auction app for Apple

 Download the Xome Auction app for Android

 Downloading the app is highly recommended so you’ll have access to all Xome has to offer at the touch of a button. From quickly accessing your event registrations and seeing saved searches, to receiving push notifications about properties you’re bidding on, you’ll always be on top of important information.
2. Search Auction Properties

 On the Xome.com homepage, click Auction Properties, then enter your search criteria (e.g., address, city, state, neighborhood—whatever location you’re interested in) in the auction search field. If you’d like to search by auction type, you can select from the choices in the Browse Homes dropdown.

Pro tip: Want to find your recent and saved searches? Just click in the search bar for quick and easy access. 

 Xome provides access to one of the largest and most exclusive online collections of auction properties across the nation, giving you a single location to search for and find your next investment.
3. Register for an Auction

 In order to bid on a property, first you have to register for the auction that it’s in. You can register directly from a property’s page or view all our upcoming auctions in our Auction Calendar, located on the homepage beneath the main search bar.
4. Place a Bid

 As soon as an auction goes live, you can place bids. Navigate to the property page for whichever property you’re interested in, enter an amount, then click the Bid Now button. Be sure to keep track of the properties you’re interested in by saving them to your favorites so you can receive notifications about them.
5.

...

How are properties scheduled in auctions?

Depending on the type of asset, properties can come up for auction in a number of ways. They may be sent to auction by the bank, by a real estate agent, or even by an investor. A home may go to auction due to foreclosure, tax liens, hardship resulting in a short sale, or simply because an investor wants to sell via auction. 

Sellers make properties available on Xome.com to be included in upcoming online auction events, or the auction is scheduled to be presented in an upcoming live in-person auction (i.e., a foreclosure auction).

...

The best way to perform your due diligence is to contact the Titles and Records

...

#### Bank-Owned Properties

What does REO stand for? 

Real Estate Owned (REO)—also known as bank-owned—is a property owned by a lender that hasn’t been successfully sold at a foreclosure auction. It’s been re-valued at an amount acceptable to the lending institution but that also encourages a sale.

How do I search for bank-owned properties? 

From the All Auctions page, click Asset Type in the Filters section and select Bank Owned. 

How do I perform due diligence on bank-owned properties? 

Great question, as this is one of the most important steps. A good way to research a bank-owned property is to contact the Titles and Records department in the county where the property is located. 

Generally, this information can be found at a county courthouse, either in their paper files or on their website.</content>
</result>

<result id="2">
<title>Bank Owned</title>
<url>https://www.xome.com/bank-owned</url>
<content>Bank Owned

# Bank Owned

## Bank Owned Properties

Bank-owned properties - also referred to as real estate owned, or REO - are foreclosed assets owned by a lending institution that were not sold during the foreclosure auction process.

The lender then agrees to re-value the property at an amount that recoups their foreclosure loss but encourages a sale.

## Featured Bank Owned Deals

We thought these properties might catch your eye. 

### Why Buyers Should Consider Bank-Owned Properties 

Lenders want to move these properties fast, so they often discount them below market value. Bank-owned properties can also be great for first-time buyers because they can come with a number of guarantees, like a clear title, title insurance, and confirmation of the property’s occupation status. 

### Other Benefits of Bank-Owned Properties for Potential Buyers

- Properties are typically sold as-is, which can be great for buyers looking for a high-value fixer-upper.
- Vacant properties may be visited via an open house or private tour before an auction.
- Bank-owned properties can often be financed in addition to an all cash purchase.</content>
</result>

<result id="3">
<title>Land for Auction | Browse Available Properties | Hubzu</title>
<url>https://www.hubzu.com/md/auctions/land</url>
<content>Land for Auction | Browse Available Properties | Hubzu

Register for free so you can "favorite" properties, submit bids and receive instant updates. Already have an account? Sign in</content>
</result>

<result id="4">
<title>Property auction alerts | HomesAtAuction</title>
<url>https://homesatauction.com/alerts</url>
<content># Hear about the right one first

Tell us the place, the price and the kind of property. When a matching foreclosure, sheriff sale, tax sale or bank owned home is listed, we email you. Free, and you can pause or delete any alert from your account.

 Quick start: Family homes, 3+ beds Homes under $100,000 Tax sales Land, 5+ acres Bid online only 

## Where

Leave it empty to watch the whole country. Nationwide alerts come as one daily email.

## Price

 At least No minimum At most No maximum 

Type any amount, or pick one from the list. The current or opening bid. Many courthouse sales do not post one, so a minimum leaves those out and a maximum keeps them in.

## Property

 House Condo or townhouse Multi-family Mobile home Land Farm or ranch Commercial 

Many tax sales do not say what kind of property it is. Choosing a property type leaves those out.

## Sale type

 Foreclosure auction Sheriff or county sale Tax sale, deed or lien Bank owned (REO) Second chance HUD (CWCOT) 

## How often

 As they are listed One daily email 

More options Bathrooms, floor area, lot size, year built, online bidding, words to leave out and closing reminders.

Bathrooms

 Any 1+ 1.5+ 2+ 3+ 

Floor area

 Any size 800+ sq ft 1,200+ sq ft 1,600+ sq ft 2,000+ sq ft 3,000+ sq ft 

Lot, at least

 Any 1/4 acre 1/2 acre 1 acre 5 acres 10 acres 40 acres 

Lot, at most

 Any 1 acre 5 acres 10 acres 40 acres 100 acres 

Built in or after

 Any year 1950 1970 1990 2000 2010 

Closing reminder

 12 hours before 24 hours before 2 days before No reminders 

A listing that does not state bedrooms, size or age will not match those filters. Closing reminders are for online auctions, which have a closing time.

How you bid

 Online or in person Online only 

Must mention any of e.g. waterfront, lakefront, riverfront

Separate words with commas. Any one of them is enough, so this is one alert rather than three. Nobody can know which word the listing used.

Never mention e.g. timeshare, vacant lot, cemetery

Separate words with commas. A listing that mentions any of them is skipped.

...

### New listings only

We check every auction platform we index through the day. Each property reaches you once, when it first matches.

### No noise

At most a dozen emails per alert in one check, the soonest sales first. Choose the daily email for a single round-up.</content>
</result>

<result id="5">
<title>LandScout - Sheriff Sale & Tax Auction Aggregator</title>
<url>https://land.liv8.co/</url>
<content>LandScout - Sheriff Sale & Tax Auction Aggregator

# Find Affordable Land Before Anyone Else

LandScout aggregates sheriff sales, tax deed auctions, foreclosures, and surplus land from every county in America — then uses AI to score each deal so you never overpay.

0+ Properties Tracked

...

### Aggregate Everything

We scrape and normalize data from county auction sites, tax collectors, real estate platforms, and government surplus listings across all 50 states into one unified feed.

### AI-Powered Scoring

Every property gets an AI score (0–100) based on value gap, location quality, utility access, zoning flexibility, flood risk, and comparable sales. No guessing.

### Buy Below Market

Our users find land at 40–80% below market value. Set alerts, get notified the moment a deal drops, and place confident bids with full AI-backed analysis.

...

### Smart Property Search

Filter by state, county, acreage, price, auction type, RV-friendliness, mobile home zones, and flood risk.

### Interactive Map

See every property on a live map with satellite imagery. Click to inspect parcel details, nearby amenities, and AI analysis.

### AI Deal Assistant

Ask our AI anything about any property. It reads all your data, understands your budget, and gives personalized recommendations.

### Analytics Dashboard

Track portfolio value, market trends, state-by-state breakdowns, auction schedules, and top-scoring deals in real time.

...

### Multi-Source Data Engine

Powered by Firecrawl, RapidAPI, and Apify. Real auction data from Zillow, Realty Mole, Rentcast, LandWatch, and county portals.

### Due Diligence Toolkit

Flood zone data, utility access checks, comparable sales, tax history, and zoning verification — all in one view.

### Instant Alerts

Set custom search alerts. Get notified by email the second a property matching your criteria hits any auction platform.

...

### Set Your Criteria

Tell us your budget, preferred states, acreage range, and what matters to you — RV access, well water, no HOA, whatever.

### AI Finds Your Deals

Our engine scans hundreds of auction platforms, county sites, and listing services every day. AI scores and ranks every match.

...

Review the full analysis — comps, tax history, flood risk, zoning — and place bids knowing exactly what the land is worth.

...

## Simple, Transparent Pricing

Start free, upgrade when you're ready. No hidden fees. Cancel anytime.

### Scout

$0/month

Perfect for exploring

### Pro

$29/month

For serious land buyers

- Everything in Scout
- Unlimited saved properties
- Full AI assistant access
- Advanced filters & map
- Email & SMS alerts
- Comparable sales data
- Flood zone analysis
- Due diligence reports
- Priority support

### Enterprise

$99/month

For investors & teams</content>
</result>
---

Title: Frequently Asked Questions About Online Real Estate Auctions | Xome
URL: https://www.xome.com/faq
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\700f7e97-df88-4540-8616-dacccb468b23.txt
Size: 32.8 KB, 609 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---


### Turn 31 (Assistant)
Yes. What you pay for mostly widens the **pool of candidates**, not the **locks**. No service I know of can filter “city electric meter on the lot + septic tank in + no HOA + RV/STR zoning” as a single search. Those still have to be read off the listing and county records.

**Highest leverage, usually $0 to you**
A buyer’s agent who sits on the local MLS (REALTRACS, SMRMLS, CARMLS, KAAR, etc.) and is HUD-registered. They see foreclosure flags, coming-soon, and remarks that never hit Zillow. HUD pays that broker on a HUD sale, so you do not need a subscription. That is the single biggest gap versus what this chat can do.

**Free logins that actually add inventory**
- [HUD HomeStore](https://www.hudhomestore.gov/) — public account is enough to search, save, and get alerts. You still cannot bid yourself; a HUD-registered broker submits. Inventory is mostly houses, not septic-in acreage.
- [Auction.com](https://www.auction.com/), [Hubzu](https://www.hubzu.com/), [Xome](https://www.xome.com/) — free accounts; bidding needs ID and a deposit. Filters acreage/land/REO better than Google. Still weak on septic and “meter on the lot.”
- [HomesAtAuction alerts](https://homesatauction.com/alerts) — free. You can set land, 1+ acre, bank-owned, HUD, sheriff. Noisy, but it is the cheapest way to see courthouse sales this chat cannot scrape county-by-county.

**Paid, only if you want more than listed MLS**
- **Foreclosure.com** (~$40/month) — nationwide REO / auction / bank-owned browse. Useful as a second board. Does not solve septic.
- **PropStream** (~$99/month) — pre-foreclosure, REO, vacant, acreage, often HOA. This is the real “widen”: owners in default who are **not listed yet**. That is outreach, not a buy-now listing. Assessor “septic” fields are often wrong.
- **PropertyRadar / ForeclosureRadar** — strong on West Coast sale-day tracking. Weak fit for TN / AR / MO / KY.

Skip **ATTOM** (enterprise pricing) and **LandScout-style scrapers** until a cheaper alert feed has been tried. Skip anything that is mostly skip-trace / postcard marketing unless you want to buy off-market from people in default.

**What still will not appear even after you pay**
Courthouse auctions with no septic/electric in the notice, HUD lots under 1 acre, and bank tracts that never hit MLS. Those stay a per-county slog (sheriff, GIS, health department).

If you only do one thing: pick an agent who can search MLS **and** bid HUD. Add free HUD + Auction.com/Xome/Hubzu alerts next. PropStream is the first paid tool that would change the hunt, and only if you are willing to contact owners before the bank lists the place.

### Turn 32 (Human)
<timestamp>Tuesday, Nov 10, 2026, 6:32 PM (UTC-5)</timestamp>
<user_query>
is yoru search prioritizing properties that are in these states, TN / AR / MO / KY ? Or are you searching nation wide minus AK and TX?
</user_query>

### Turn 33 (Assistant)
[tool_request: Grep]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job
- pattern: state|TN|Arkansas|nationwide|hunt|location|Alaska|Texas
- glob: *.{md,tsx}
- head_limit: 80
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- limit: 120

### Turn 34 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
.\conversation.md
  51:2. **Independent insurance (P&C or employee benefits)** — easiest *new professional license* (weeks to a few months by state). Residuals can become the job. **$152k is a full-time producer outcome in year 3–5**, not year one at 10 hours/week. Thin network is the real barrier.
  53:4. **High-ticket B2B sales W-2 after Oct 2028** (medical device, industrial, commercial insurance) — easiest *employment* path to $152k without IT. Only if “own a business” can flex; not the stated destination.
  56:**Not on par / not actually easy:** ecommerce, dropshipping, vending-to-$152k from $30k, YouTube, day trading, real estate agent at 10 hours/week, trades (manual labor closed).
  63:2. **Mobile “drive + document” for high-value assets** — unique combo. Enclosed/auto, **RV driveaway**, or boat-on-trailer relocation with a drone condition set at pickup and delivery. Buyers are dealers, insurers, and private owners. Differentiator vs Uber-style driving. Truck/trailer can blow the $30k; start by **driving the client’s vehicle** plus a $3k–$8k airframe.
  64:3. **Property-manager / HOA roof-health subscriptions** — annual or biannual flyovers for portfolios, not one listing at a time. Needs a list of managers with 20+ roofs. Pairs later with the TN/NC/AR/GA land base.
  96:- US **homeports** (embarkation): 25+ ports. Volume is Florida (Canaveral, Miami, Everglades, Tampa, Jacksonville) plus Galveston, New Orleans, Mobile; East Coast NYC metro / Baltimore / Norfolk / Boston; West Coast LA–Long Beach / San Diego / SF / Seattle; Hawaii (Honolulu); Alaska (Seward/Whittier); San Juan, PR. Canvas: `canvases/us-cruise-departure-ports.canvas.tsx`.
  101:## Land hunt (this chat, 21 Sep 2026)
  103:Musts: **Active or Contingent**; foreclosure/REO/auction scanned; vacant OK; **city/utility electric on the lot** (meter in; pedestal **not** required); septic in; **>1 acre**; **no HOA**; ~30 min of a city/large town; zoning for **live-in RV + guest RV + STR dwelling**. Vacant preferred **~$100k**. Hunt ceiling **~$300k** (10 Nov). Water later. **Snow optional. Taxed states in. Alaska out. Texas out.**
  117:Market: no live listing hit every requirement. Closest shapes were Texas — Dayton tiny + 3 RV pads ~$162k (may have sold), Breckenridge lake tiny + RV $229k (fails the 30-minute city clock), Bandera 3x 50-amp creek lot $400k (no casita, floodplain). “Sewer” on 1+ acre is almost always **septic**. Three occupied units (tiny house + casita + RV stay) often triggers **county RV-park rules**. Cleaner legal shape: owner lives on site; guests book **casita + pad as one stay**.
  119:Canvas: `canvases/rv-casita-property-search.canvas.tsx`. Brooks locked **~$200k cash**, **septic OK**, **city size flexible**. Climate 21 Sep 2026: **temperate four seasons**, **~4–6 in snow/year** preferred. Texas/NY/Prineville dropped. No full-spec Active under $200k in the belt.
  121:Live refresh 21 Sep 2026 evening: original five still **Active**. New under-cap: Harriman TN shop + dual 50-amp $175k; Blue Ridge GA two-tract RV pads $189.9k; Mountain View AR cabin + 30-amp $149.9k. Watch list: `rv-casita-watch.md`. Say **refresh** to re-hit MLS.
  125:Named 21 Sep 2026. This is the property hunt, not the $152k income path. One casita + one RV stay is a **~$10k–$25k net** offset. Stay at Red Hat through **1 Oct 2028**. Do not spend emergency $35k or retirement. House pool is taxable + managed (~$327k); cash cap for this hunt is **~$200k**.
  127:Locked: Active or Contingent; ≥1 acre; casita/building preferred; city/utility electric on the lot (pedestal not required); septic dump OK; water later; town size flexible; A+B as **one guest package**; temperate; ~4–6 in snow/year; hunt TN / NC west valleys / northern AR / northern GA.
  142:- 15 Sep 2026: Listed US cruise homeports vs ports of call. Florida/Gulf for cheapest Caribbean window; Alaska and Canada/NE thinning around Oct 1. Canvas: `canvases/us-cruise-departure-ports.canvas.tsx`.
  147:- 15 Sep 2026: Asked for options that **do not require** the stated skillset, easiest entry, still ~$152k. New ranking: buy cash-flow in 2028; insurance license; bookkeeping practice. Canvas: `canvases/easiest-entry-income.canvas.tsx`.
  148:- 21 Sep 2026: Climate filter — temperate, ~4–6 inches of snow preferred. Dropped Gulf/Texas heat and NY snowbelt. Canvas updated.
  149:- 21 Sep 2026: Saved chat **RV site plus cassita AND tiny house**. Live-refresh protocol locked in `rv-casita-watch.md`. Evening re-check: original five still Active; added Harriman TN $175k and Blue Ridge Bullen Gap $189.9k under the cash cap.
  150:- 21 Sep 2026: New land hunt — vacant OK, electric + septic installed, >1 acre, no HOA, ~$100k, 4–6 in storm snow, RV + guest pads + STR. Live pull: Hilham TN $76k is the only clean Active under cap.
  151:- 21 Sep 2026: Land hunt expanded to **0 wage-tax states**. TN already 0%; FL out on snow. Casper WY $240k is the 0-tax use match.
  152:- 21 Sep 2026: Brooks locked **no Alaska**. Fairbanks and Ninilchik dropped. Hunt: TN, WY, north TX, SD, northern NV, WA, NH.
  154:- 30 Sep 2026 evening: Canvas refresh. Hilham TN **Expired 25 Sep**. Remaining under-cap: Gainesville MO $55k, Clarkson KY $40k, Lee Hollow TN $73k (ROFR).

.\intake.md
  3:Round numbers. No account numbers, logins, or statements stored here.
  13:- Wife’s job: **$2,600 / month** stated in runway section; **$60,000 / year** stated under other income — **these do not match** (~$31k vs $60k). Needs a one-line correction.
  48:- Self-assessed **strong driver**; open to **Part 107 drone** (real estate photos and other uses)
  53:- Destination: **start a business** (not another employer as the end state)
  66:- Employer restrictions: **none** (as stated)
  72:Still needed before a tight hunt:
  82:- Region: **temperate four-season** belt; **~4–6 inches of snow a year** preferred (light winter, not a snowpack). Hunt: TN valleys, NC piedmont/west valleys, northern AR, northern GA. Out: **all Texas** (10 Nov 2026); Gulf heat; Northeast snowbelt (~50 in+).
  85:Working hunt: TN valleys, NC piedmont/west valleys, northern AR, northern GA. Existing dwelling so the $30k is not a second house. **Active listings only** (no sold/pending/expired). **Live refresh:** re-fetch primary MLS the same day before recommending; watch list in `rv-casita-watch.md`. Analysis: `canvases/rv-casita-property-search.canvas.tsx`.
  89:## Land-only hunt (opened 21 Sep 2026, this chat)
  93:- **Vacant with no house is a full option** if electric + septic are in (building not required). Locked again 7 Nov 2026: do not treat vacant as a near-miss of the house hunt.
  94:- Cash cap **~$100k** preferred for vacant; hunt ceiling **~$300k** (Brooks, 10 Nov 2026). Stretch vacant and house+RV can sit under **~$300k**
  100:- **State tax (updated 30 Sep 2026):** states **with** a wage income tax are in. 0% wage tax is a plus, not a must. **Alaska out** (Brooks, 21 Sep). **Texas out** (Brooks, 10 Nov 2026). Florida may return if the other musts fit.
  102:Live board: `land-utilities-watch.md`. Analysis: `canvases/land-utilities-100k.canvas.tsx`. Refresh **10 Nov late evening** (pedestal not required): Hilham still Expired. Vacant under-cap: Gainesville MO $55k; Clarkson KY **MLS 1720108** $40k; Silva MO $54.9k; Lee Hollow TN $73k (ROFR). Waverly TN **Sold**. Persimmon Pond AR **Sold**. New stretch: Maryville TN Jama Way $154.9k (meter + septic, no pedestal).
  106:**House option:** cash **~$300k** (raised 10 Nov from ~$250k) if the lot already has a **site-built** house/cabin **and** city/utility electric on the lot. **RV pedestal is not required.** **No mobile / manufactured homes.** **Basement is a nice-to-have**, not a must. **Vacant land remains a co-equal option.** Combined board: `canvases/house-rv-250k.canvas.tsx`. Evening 10 Nov: Sims AR $79k; Casper WY $240k; Paris TN $209.9k shop. Harriman Pending (out). Valley Head Contingent **stays in results**. Gadsden Way still out (no septic). New stretch vacant: Flippin AR, Waverly TN, Bybee TN, Jamestown TN, Dover Standing Rock.

.\land-utilities-watch.md
  3:Chat: land hunt (this thread). Refresh on demand: say **refresh**. Do not quote a prior session’s status without re-fetching primary MLS the same day.
  19:- **Vacant with no house is a full option** (locked 7 Nov 2026), not a near-miss of the house hunt.
  20:- **State tax:** allowed. 0% wage tax is a plus, not a must. **Alaska out** (Brooks lock). **Texas out** (Brooks, 10 Nov 2026). Florida may return if the other musts fit.
  30:| 0 Wayne 213, Silva MO | MARIS 26061620 | Under | Active $54.9k (clock ~45 min) | https://rivers.realty/mo-real-estate/silva/0-wayne-213-mls-26061620 |
  31:| 737 Lee Hollow Rd, Indian Mound TN | RealTracs 3309049 | Under | Active $73k + ROFR (THFRE 10 Nov) | https://www.thfre.com/property/3309049/ |
  32:| 706 Topside Dr, Spencer TN | 243934 / RealTracs 3184193 | Stretch | Active $119k — Slack if below $119k | https://www.soldbyfarley.com/property/243934/ |
  33:| 910 MC 7097, Flippin AR | 1348447 | Stretch | Active $119.9k · 50-amp RV pad + septic | https://www.remax-midstates.com/realestate/details/118083678/910-mc-7097-flippin-ar-72634 |
  34:| 819 Jama Way, Maryville TN | KAARMLS 1333587 | Stretch | Active $154.9k · electric + septic on lot (weather head damaged) | https://theknoxfox.com/home/819-jama-way-maryville-tn-37803-7114aec3 |
  35:| 1020 Rhodes Rd, Bybee TN | KAARMLS 1331237 | Stretch | Active $145k · 50-amp + septic | https://www.compass.com/homedetails/1020-Rhodes-Rd-Bybee-TN-37713/TKGWU_pid/ |
  36:| 186 Crockett Cemetery Rd, Jamestown TN | 245594 | Stretch | Active $179k · 200-amp shop + septic | https://www.soldbyfarley.com/property/245594/ |
  38:| 234 Lower Standing Rock Rd, Dover TN | 3521011 | Stretch | Active $235k · dual RV + septic (revived at $300k ceiling) | https://bdgpartners.com/listing/mtrmls/3521011/Dover/234-Lower-Standing-Rock-Rd/ |
  40:| 174 Turkey Town Rd, Hilham TN | KAARMLS 1333829 | — | **Expired 25 Sep 2026** (watch for relist; syndication still stale-Active) | https://www.compass.com/homedetails/174-Turkey-Town-Rd-Hilham-TN-38568/S3V8G_pid/ |
  46:- Missouri Kentucky Arkansas North Carolina land septic installed electric 2 acres under $100000 Active no HOA
  49:- Tennessee Arkansas Missouri cabin OR land RV 50-amp septic under $300000 Active no HOA
  50:- bank owned OR REO OR HUD land OR house septic electric acres Tennessee Kentucky Missouri Arkansas Active under $300000
  51:- Auction.com OR HUD HomeStore OR Homepath acreage septic electric Tennessee Kentucky Arkansas Missouri
  53:Skip: perc-only, electric-at-the-road-only, HOA/POA lake lots, 1.00 acre, Sold/Pending/Expired, Alaska, **all Texas**. Do **not** skip Contingent.
  57:**767 Wichser Rd Gruetli-Laager TN** (bank-owned, Pending, septic unverified); **3170 Richland Harbor Rd Waverly TN** (MLS 3610874 Sold ~30 Oct 2026 $107.9k); **1431 Persimmon Pond Rd Pocahontas AR** (CARMLS 26032438 Sold 28 Oct 2026); Keshena WI Legend Lake (POA); Neshkoro WI Sold; Glidden WI Closed; Clifton Morrison Creek Pending; Grover NC Cleveland County RV ban; Westfield NC 1.00 acre; LandHabit Pottawatomie Sold; Lakeland GA (utilities not in); Meadview AZ (confirm utilities before reopening); Jefferson SD Sold; Riverton WY 8 Mile Rd Sold; **all Texas** (incl. Thornton TX); **all Alaska**; 5924 Adako Rd Lenoir NC (RA-20 10-acre RV rule); 1126 Rector Corner Marshall NC Sold; 7 Asher Dr Hardy AR Closed; 11150 NW 78th Chiefland FL Sold; **1034 Gadsden Way Spencer TN** (sewer/septic none); Gepp AR Serenity Ct Pending; Kyles Ford TN (power at road, septic needed); **1330 River Rd Clarkson KY MLS 1720104** (adjacent 2.24 ac, electric at road, no septic); 5 Peachers Ln Indian Mound (per [... omitted end of long line]
  65:| 660 Barber Rd, Sims AR | CARMLS 26035658 | Active $79k · 2022 tiny home (not MH) + RV hookup, amp TBD | https://searcy.remaxarkansas.com/realestate/details/133959721/660-barber-road-sims-ar-71969 |
  68:| 8907 Hwy 218 Byp, Paris TN | 136895 | Active $209.9k · shop + 50-amp RV + septic tank (not a house) | https://www.thfre.com/property/136895/ |
  69:| 592 Morgan Co Hwy, Harriman TN | 1353824 | **Pending 3 Nov** $160k · shop-bath + dual 50-amp | https://www.innovatelistings.com/property/tnknox-20260824190342080801000000/ |
  70:| 519 Carmichael Rd, Valley Head AL | 21927111 | **Contingent 1 Oct — keep in results** · house + full RV | https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989 |
  74:- **706 Topside Dr, Spencer TN 38585** — ping if asking price falls **below $119,000**. Baseline locked **8 Oct 2026**. MLS 243934 / RealTracs 3184193. Also ping Pending, Contingent, Sold, or Expired. Do not ping if it stays Active at $119k. **10 Nov late evening: still Active $119k — no ping.**

.\rv-casita-watch.md
  15:- Climate: temperate four seasons; **~4–6 in snow/year** (annual total / a few light events, not weeks of pack). Hunt: **TN valleys, NC piedmont/west valleys, northern AR, northern GA**. Out: **all Texas** (Brooks, 10 Nov 2026); Gulf heat; Northeast snowbelt (~50 in+).
  26:| 592 Morgan Co Hwy, Harriman TN | 1353824 | Under | https://www.thelandandlegacygroup.com/property-search/detail/145/1353824/592-morgan-co-hwy-harriman-tn-37748/ |
  32:| 450 Pleasant Hill, Gainesboro TN | 3593985 | Over | https://www.mattwardhomes.com/property-search/detail/38/3593985/450-pleasant-hill-cemetery-lane-gainesboro-tn-38562/ |
  34:| 1034 Gadsden Way, Spencer TN | 1513493 / 3250960 | Over | https://www.compass.com/homedetails/1034-Gadsden-Way-Spencer-TN-38585/SC3CV_pid/ |
  40:- northern Arkansas Harrison OR Mountain View cabin RV hookup acreage under $200000
  43:Skip: <1 acre, HOA campground lots as destination, Sold/Pending, **all Texas**, Gulf heat, NY snowbelt.
  47:Dayton TX Sold; George West expired; Clayton Pending; Happy TX off-market; Leakey Pending; Mountain City TN Sold; Bandera / Bastrop / Breckenridge TX (climate); Andover NY (~54 in snow); Prineville OR (high-desert); Eufaula OK (hot summers).

.\birthday-cabin-watch.md
  22:| Topside Mountain Splash | Gatlinburg TN | Indoor pool, year-round swimming, private hot tub, pool table, 3 kings, cabin | Rate is $359–$1,049/night (4 Nov). No confirmed March 2027 week ≤ $5,000 | https://www.alpinechaletrentals.com/cabin-rentals/topside-mountain-splash/ |
  23:| American Bearadise | Sevierville TN | Indoor pool, year-round swimming, private hot tub, pool table, two kings, cabin | Rate is $209–$749/night. No confirmed March 2027 week ≤ $5,000 | https://www.hearthsidecabinrentals.com/cabins/american-bearadise/ |
  24:| 3 Bears Retreat | Sevierville TN | Indoor pool year-round, private hot tub, private sauna, two kings, bunk room, woods | From $175/night plus tax and fees. Cabins For You lists a pool table; Airbnb copy says a smaller rotating game table. Confirm before booking. No March 2027 week total | https://www.cabinsforyou.com/3-bears-retreat |
[Results truncated. Showing 68 of 70 matching lines. Use offset=68 to see more, or narrow the search.]
</workspace_result>

### Turn 35 (Function)
[tool_response]
# Intake

Round numbers. No account numbers, logins, or statements stored here.

Last updated: 2026-11-10 (foreclosure/REO/auction scan added)

## Replacement target

- Stated salary / “take-home”: **$143,000 / year** (treat as **gross W-2** until a real net paycheck is confirmed)
    10|- Benefits lost if quitting: **25 days PTO**; **401(k) match up to 6% of salary** (~**$8,600 / year** at $143k)
- Rough total compensation to replace: **~$152k / year** before tax, plus PTO
- Keep current job until: **1 Oct 2028** (about **25 months** from Aug 2026)
- Wife’s job: **$2,600 / month** stated in runway section; **$60,000 / year** stated under other income — **these do not match** (~$31k vs $60k). Needs a one-line correction.

## Runway

- Self-assessed: **6 months**
- Emergency cash: **$35,000**
- High-interest debt: **none**
    20|- Cash for a build (max): **$30,000**
- Note: do not spend the $35k emergency fund on the business. Confirm whether the $30k is **extra** or **overlaps** the emergency cash.

## Money snapshot (redacted)

- Brooks investments (Fidelity screenshot, rounded):
  - All accounts **~$847k** (Fidelity **~$844k**)
  - Taxable / “investment” **~$243k**
  - Retirement **~$508k** (Roth IRA **~$16k**; Red Hat 401(k) **~$493k**)
  - Professionally managed **~$84k**
    30|- Spouse retirement (not in those totals): **~$108k** in BlackRock LifePath Index 2055 K (she described this as “15% investment”)
- Combined invested (approx): **~$955k**
- Housing / must-pay: **RV, ~$1,000 / month** (variable). Other monthly living costs **not yet listed**.

## Time

- Hours per week before quitting: **10**
- Best windows: **Monday, Tuesday, Friday afternoon**
- Capacity until quit date: **~1,000 focused hours** if 10 hours holds

    40|## Skills and proof

- Technical project manager in a hybrid agile / traditional environment
- ServiceNow team support **~10 years**; **SAFe RTE** certified
- Cursor / building agents and skills
- Leadership style: **facilitation** to surface the best ideas; strong Agile coaching
- Career: **Red Hat since 2011** (adult career). Roles: BSA, QA, Scrum Master, RTE, traditional PM. ServiceNow team. Coaching teams to deliver in an Agile way.
- Equipment: desktop and laptops
- Self-assessed **strong driver**; open to **Part 107 drone** (real estate photos and other uses)
- Samples / audience: **none yet** (see conversation notes for what this means)
    50|
## Preferences

- Destination: **start a business** (not another employer as the end state)
- Will not do: **adult industry**; **no more corporate IT job** (tech/software/AI work as an owned business is allowed); **no manual labor** (climbing, roofing, loading crews); **prefer work-from-home** but **open to field days** (driving + drone) if that can become the job
- Open to **new skills**; existing TPM / ServiceNow / Cursor stack is **not required**
- Public: Facebook exists, rarely posts. Wife and family as support; **few friends / thin network**
- Optional-work age: **retire at 50**; currently **38** (~**12 years**)

## Location / constraints
    60|
- Lives in an RV; can work **anywhere in the US for ~3 years**
- Kitchen cold storage: **Norcold 1210 only** (rated about **12 cu ft** total, **3.6 cu ft** freezer in two doors). No chest freezer.
- Position **10 Oct 2026, ~1:45 AM ET:** RV parked at **Scenic City RV Campground, 20 Goose Ln, Ringgold, GA** (Indian Springs). Valley floor ~720 ft on ponds along Peavine Creek, at the west foot of Summit Hill. Hurricane Isaias inland to the west.
- Wants to **build or buy a house in the next 3 years**, **no mortgage**
- Home base preference: **near a lake, river, or ocean**; **temperate year-round**, some winter snow, **~4–6 inches preferred** (read as annual total / a few light events, not weeks of pack)
- Employer restrictions: **none** (as stated)

## Property search (opened 21 Sep 2026)

    70|Intent: buy 1+ acre in the US, existing casita/building, RV hookups (sewer, 50-amp, water), within 30 minutes of a large town/city. Live in a **tiny house as home base**; **rent the RV with the casita**.

Still needed before a tight hunt:

- Tiny house on foundation vs on wheels
- Who handles guest turnover (manual labor is closed)

Locked 21 Sep 2026:

- Cash cap **~$200k** (not the full ~$327k pool)
    80|- Permitted **septic dump is fine** (municipal sewer not required)
- “Large town” **flexible**
- Region: **temperate four-season** belt; **~4–6 inches of snow a year** preferred (light winter, not a snowpack). Hunt: TN valleys, NC piedmont/west valleys, northern AR, northern GA. Out: **all Texas** (10 Nov 2026); Gulf heat; Northeast snowbelt (~50 in+).
- Rental: wants **both** (A) guests in casita and/or their own RV **and** (B) rent Brooks’s RV with the casita — treat as **alternate packages**, not concurrent listings, unless the county allows 2–3 rental units

Working hunt: TN valleys, NC piedmont/west valleys, northern AR, northern GA. Existing dwelling so the $30k is not a second house. **Active listings only** (no sold/pending/expired). **Live refresh:** re-fetch primary MLS the same day before recommending; watch list in `rv-casita-watch.md`. Analysis: `canvases/rv-casita-property-search.canvas.tsx`.

Chat name for this thread: **RV site plus cassita AND tiny house**.

## Land-only hunt (opened 21 Sep 2026, this chat)
    90|
Locked 21 Sep 2026:

- **Vacant with no house is a full option** if electric + septic are in (building not required). Locked again 7 Nov 2026: do not treat vacant as a near-miss of the house hunt.
- Cash cap **~$100k** preferred for vacant; hunt ceiling **~$300k** (Brooks, 10 Nov 2026). Stretch vacant and house+RV can sit under **~$300k**
- Electric: **city/utility electric on the lot** (meter in place). “At the road” is a gap. An RV pedestal is **not** required (locked 10 Nov 2026); 50/30-amp can be added later (~$1.2k–$3k typical). A pedestal is a plus.
- Water: **can add later**
- Zoning musts: **live in RV**, **guest RV pads**, **STR of a tiny house/casita**. Long-term house rental is not a must.
- Snow: **optional** (locked 30 Sep 2026). A 4–6 inch storm is a plus, not a must.
- **Active or Contingent** (locked 10 Nov 2026). Drop Sold, Pending, Expired, Withdrawn. **>1 acre**; **no HOA**; ~30 min of a city or large town.
   100|- **State tax (updated 30 Sep 2026):** states **with** a wage income tax are in. 0% wage tax is a plus, not a must. **Alaska out** (Brooks, 21 Sep). **Texas out** (Brooks, 10 Nov 2026). Florida may return if the other musts fit.

Live board: `land-utilities-watch.md`. Analysis: `canvases/land-utilities-100k.canvas.tsx`. Refresh **10 Nov late evening** (pedestal not required): Hilham still Expired. Vacant under-cap: Gainesville MO $55k; Clarkson KY **MLS 1720108** $40k; Silva MO $54.9k; Lee Hollow TN $73k (ROFR). Waverly TN **Sold**. Persimmon Pond AR **Sold**. New stretch: Maryville TN Jama Way $154.9k (meter + septic, no pedestal).

**Foreclosure / REO / auction:** scan every refresh (locked 10 Nov 2026). Same lot locks. Include bank-owned and HUD/REO if Active or Contingent. Courthouse/pre-foreclosure with no MLS still gets a pass, but septic and electric must be verifiable. **10 Nov first pass:** Alton MO 1640 CR 203 foreclosure ranch $89.5k (5 ac, well, septic). HUD HomeStore and Auction.com did not return a septic-in acreage hit we could verify.

**House option:** cash **~$300k** (raised 10 Nov from ~$250k) if the lot already has a **site-built** house/cabin **and** city/utility electric on the lot. **RV pedestal is not required.** **No mobile / manufactured homes.** **Basement is a nice-to-have**, not a must. **Vacant land remains a co-equal option.** Combined board: `canvases/house-rv-250k.canvas.tsx`. Evening 10 Nov: Sims AR $79k; Casper WY $240k; Paris TN $209.9k shop. Harriman Pending (out). Valley Head Contingent **stays in results**. Gadsden Way still out (no septic). New stretch vacant: Flippin AR, Waverly TN, Bybee TN, Jamestown TN, Dover Standing Rock.

This is housing + rental offset, not the $152k business. Do not spend emergency $35k or retirement.


### Turn 36 (Assistant)
**Neither, exactly.** The **lock** is nationwide minus **Alaska** and **Texas**. The **search** is not even across the rest of the map.

**Hard outs:** Alaska, Texas. Gulf heat and the Northeast snowbelt (~50 in+) are treated as outs on climate, not as a state ban.

**Priority belt (where queries actually run first):** Tennessee, northern Arkansas, southern Missouri, Kentucky, plus the older working hunt of **western NC** and **northern GA**. That is why the board is mostly TN / AR / MO / KY.

**Also in, if they pass the lot locks:** any other taxed or 0-tax state. That is how **Casper WY** and **Valley Head AL** got on the house board. Snow is a plus, not a must. 0% wage tax is a plus, not a must.

A refresh is not a full 48-state MLS dump. I hit the Ozarks / Cumberland / Carolina valleys first, then check 0-tax and foreclosure queries that can pull other states. A clean hit in, say, Virginia or South Dakota would still count if electric, septic, acreage, status, and no-HOA all check.

If you want the hunt **restricted** to TN / AR / MO / KY only, say so and I will lock it.

### Turn 37 (Human)
<timestamp>Tuesday, Nov 10, 2026, 6:34 PM (UTC-5)</timestamp>
<user_query>
Remove priority belt restrictions from the search. Search the whole nation, minus AK and TX, with the same value
</user_query>

### Turn 38 (Assistant)
Locking nationwide equal search (Alaska and Texas still out), then running a full-country pass with the same lot filters.
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\skills-cursor\canvas\SKILL.md
- limit: 80
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- limit: 80
[tool_request: GetDynamicTools]
- namespace: cursor
- toolName: WebSearch

### Turn 39 (Function)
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

### Turn 40 (Function)
[tool_response]
# Land with power + septic (~$100k)

Chat: land hunt (this thread). Refresh on demand: say **refresh**. Do not quote a prior session’s status without re-fetching primary MLS the same day.

Last live check: **10 Nov 2026, late evening ET** (foreclosure/REO/auction pass added). Hunt ceiling **~$300k**. Vacant preferred **~$100k**. RV pedestal not required.

## Locked filters

- **Active or Contingent** (locked 10 Nov 2026). Always keep Contingent on the board. Drop Sold, Pending, Expired, Withdrawn.
    10|- Vacant preferred **~$100k**. Hunt ceiling **~$300k** (locked 10 Nov 2026). Stretch vacant and house+RV under $300k stay on the board.
- **More than 1 acre** (1.00 acre fails).
- Electric: **city/utility meter on the lot** (locked 10 Nov 2026). “At the road” is a gap. **RV pedestal is not required.** 50/30-amp is a plus (typical add ~$1.2k–$3k if the panel can take it).
- Septic **tank installed**. Perc / permit / “available” is a gap. A lagoon counts as installed wastewater but is not a conventional tank — flag it.
- Water can wait.
- **No HOA / POA.**
- ~30 min of a city or large town (Livingston-size towns are a soft pass until Brooks says no).
- Snow: **optional**. A 4–6 inch storm is a plus, not a must.
- Zoning musts: live in RV, guest RV pad, STR of a tiny house.
- **Vacant with no house is a full option** (locked 7 Nov 2026), not a near-miss of the house hunt.
    20|- **State tax:** allowed. 0% wage tax is a plus, not a must. **Alaska out** (Brooks lock). **Texas out** (Brooks, 10 Nov 2026). Florida may return if the other musts fit.

Primary sources beat syndication.

## Watchlist (re-fetch these URLs)

| Address | MLS | Cap | Status this check | Primary URL |
| --- | --- | --- | --- | --- |
| 291 County Road 804, Gainesville MO | SMRMLS 60322873 | Under | Active $55k (CB 8 Nov) | https://www.compass.com/homedetails/291-County-Road-804-Gainesville-MO-65655/2DZT13_pid/ |
| 1330 River Rd, Clarkson KY (1.33 ac septic-in) | Metro Search 1720108 | Under | Active $40k (CB 30 Oct) | https://bluegrassteam.com/property/94-1720108-1330-River-Rd-Clarkson-KY-42726/ |
    30|| 0 Wayne 213, Silva MO | MARIS 26061620 | Under | Active $54.9k (clock ~45 min) | https://rivers.realty/mo-real-estate/silva/0-wayne-213-mls-26061620 |
| 737 Lee Hollow Rd, Indian Mound TN | RealTracs 3309049 | Under | Active $73k + ROFR (THFRE 10 Nov) | https://www.thfre.com/property/3309049/ |
| 706 Topside Dr, Spencer TN | 243934 / RealTracs 3184193 | Stretch | Active $119k — Slack if below $119k | https://www.soldbyfarley.com/property/243934/ |
| 910 MC 7097, Flippin AR | 1348447 | Stretch | Active $119.9k · 50-amp RV pad + septic | https://www.remax-midstates.com/realestate/details/118083678/910-mc-7097-flippin-ar-72634 |
| 819 Jama Way, Maryville TN | KAARMLS 1333587 | Stretch | Active $154.9k · electric + septic on lot (weather head damaged) | https://theknoxfox.com/home/819-jama-way-maryville-tn-37803-7114aec3 |
| 1020 Rhodes Rd, Bybee TN | KAARMLS 1331237 | Stretch | Active $145k · 50-amp + septic | https://www.compass.com/homedetails/1020-Rhodes-Rd-Bybee-TN-37713/TKGWU_pid/ |
| 186 Crockett Cemetery Rd, Jamestown TN | 245594 | Stretch | Active $179k · 200-amp shop + septic | https://www.soldbyfarley.com/property/245594/ |
| 22 Old Bullen Gap Rd, Blue Ridge GA | 422394 | Stretch | Active $189.9k | https://www.compass.com/homedetails/22-Old-Bullen-Gap-Rd-Blue-Ridge-GA-30513/QVYQT_pid/ |
| 234 Lower Standing Rock Rd, Dover TN | 3521011 | Stretch | Active $235k · dual RV + septic (revived at $300k ceiling) | https://bdgpartners.com/listing/mtrmls/3521011/Dover/234-Lower-Standing-Rock-Rd/ |
| 16471 Hwy 20, Casper WY | 20263876 | Stretch | Active $240k (CB 5 Nov) | https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/ |
    40|| 174 Turkey Town Rd, Hilham TN | KAARMLS 1333829 | — | **Expired 25 Sep 2026** (watch for relist; syndication still stale-Active) | https://www.compass.com/homedetails/174-Turkey-Town-Rd-Hilham-TN-38568/S3V8G_pid/ |

## New-listing scan queries

- Tennessee unrestricted land septic installed electric meter acreage under $100000 Active
- Tennessee unrestricted land septic installed electric acreage under $100000 Active
- Missouri Kentucky Arkansas North Carolina land septic installed electric 2 acres under $100000 Active no HOA
- Florida land septic well electric 2 acres under $100000 Active no HOA
- Casper OR Cheyenne WY land septic RV hookup under $300000 Active
- Tennessee Arkansas Missouri cabin OR land RV 50-amp septic under $300000 Active no HOA
    50|- bank owned OR REO OR HUD land OR house septic electric acres Tennessee Kentucky Missouri Arkansas Active under $300000
- Auction.com OR HUD HomeStore OR Homepath acreage septic electric Tennessee Kentucky Arkansas Missouri

Skip: perc-only, electric-at-the-road-only, HOA/POA lake lots, 1.00 acre, Sold/Pending/Expired, Alaska, **all Texas**. Do **not** skip Contingent.

## Do not revive

**767 Wichser Rd Gruetli-Laager TN** (bank-owned, Pending, septic unverified); **3170 Richland Harbor Rd Waverly TN** (MLS 3610874 Sold ~30 Oct 2026 $107.9k); **1431 Persimmon Pond Rd Pocahontas AR** (CARMLS 26032438 Sold 28 Oct 2026); Keshena WI Legend Lake (POA); Neshkoro WI Sold; Glidden WI Closed; Clifton Morrison Creek Pending; Grover NC Cleveland County RV ban; Westfield NC 1.00 acre; LandHabit Pottawatomie Sold; Lakeland GA (utilities not in); Meadview AZ (confirm utilities before reopening); Jefferson SD Sold; Riverton WY 8 Mile Rd Sold; **all Texas** (incl. Thornton TX); **all Alaska**; 5924 Adako Rd Lenoir NC (RA-20 10-acre RV rule); 1126 Rector Corner Marshall NC Sold; 7 Asher Dr Hardy AR Closed; 11150 NW 78th Chiefland FL Sold; **1034 Gadsden Way Spencer TN** (sewer/septic none); Gepp AR Serenity Ct Pending; Kyles Ford TN (power at road, septic needed); **1330 River Rd Clarkson KY MLS 1720104** (adjacent 2.24 ac, electric at road, no septic); 5 Peachers Ln Indian Mound (perc/permit, power at road); 195 Crisp Ln Decatur TN (no campers).

## House + RV option (~$300k ceiling, raised 10 Nov 2026)
    60|
**Second viable shape**, same lot locks, plus a **site-built house/cabin**. Cash **~$300k**. RV hookups are a plus, not a must. **Mobile / manufactured homes are out.** **Basement is a nice-to-have**, not a must. Vacant land is not dropped for lacking a house — preferred ~$100k; stretch vacant under ~$300k still counts.

| Address | MLS | Status this check | Primary URL |
| --- | --- | --- | --- |
| 660 Barber Rd, Sims AR | CARMLS 26035658 | Active $79k · 2022 tiny home (not MH) + RV hookup, amp TBD | https://searcy.remaxarkansas.com/realestate/details/133959721/660-barber-road-sims-ar-71969 |
| 1640 County Road 203, Alton MO | SMRMLS 60325363 | **Foreclosure** Active · CB **$89.5k** (RE/MAX still $99k) · 1955 ranch, 5 ac, well + septic, no HOA, as-is | https://www.coldwellbanker.com/mo/alton/1640-county-road-203/lid-P00800000HByR4QfFsuAY3EYPlw6f8hVr2bnrrmq |
| 16471 Hwy 20, Casper WY | 20263876 | Active $240k · 1-bed + multi-RV (CB 5 Nov) | https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/ |
| 8907 Hwy 218 Byp, Paris TN | 136895 | Active $209.9k · shop + 50-amp RV + septic tank (not a house) | https://www.thfre.com/property/136895/ |
| 592 Morgan Co Hwy, Harriman TN | 1353824 | **Pending 3 Nov** $160k · shop-bath + dual 50-amp | https://www.innovatelistings.com/property/tnknox-20260824190342080801000000/ |
    70|| 519 Carmichael Rd, Valley Head AL | 21927111 | **Contingent 1 Oct — keep in results** · house + full RV | https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989 |

## Price alerts (Slack `#b2houselistings`)

- **706 Topside Dr, Spencer TN 38585** — ping if asking price falls **below $119,000**. Baseline locked **8 Oct 2026**. MLS 243934 / RealTracs 3184193. Also ping Pending, Contingent, Sold, or Expired. Do not ping if it stays Active at $119k. **10 Nov late evening: still Active $119k — no ping.**

## After each refresh

Update this file’s **Last live check**, `intake.md`, `conversation.md`, `canvases/land-utilities-100k.canvas.tsx`, and `canvases/house-rv-250k.canvas.tsx`.

    80|**Dropped this pull must have listing links.** Every Place cell is a clickable primary MLS/broker URL, not plain text. Grouped regions get a representative listing link. Do this on every **refresh**, including new drops that pull.


### Turn 41 (Function)
[tool_response]
import {
  Callout,
  Card,
  CardBody,
  CardHeader,
  Divider,
  Grid,
  H1,
  H2,
    10|  H3,
  Link,
  Pill,
  Stack,
  Stat,
  Table,
  Text,
} from "cursor/canvas";

export default function LandUtilities100k() {
    20|  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>Land with power and septic</H1>
        <Text tone="secondary">
          Live refresh 10 Nov 2026, late evening ET. Vacant preferred ~$100k. Hunt
          ceiling ~$300k. City/utility electric on the lot is required; an RV
          pedestal is not. Vacant with no house is a full option, not a
          fallback.
          Any US state except Alaska and Texas. Snow is optional. State income tax is
    30|          allowed. Active or Contingent. Housing + rental offset, not the $152k
          business.
        </Text>
      </Stack>

      <Grid columns={4} gap={12}>
        <Stat value="US − AK − TX" label="Hunt map" />
        <Stat value="4" label="Active under cap" />
        <Stat value="$40k" label="Cheapest (Clarkson KY septic-in)" />
        <Stat value="Expired" label="Hilham TN" tone="warning" />
    40|      </Grid>

      <Callout tone="warning" title="Hilham expired 25 Sep 2026">
        Compass MLS history for KAARMLS 1333829 shows Expired on 25 Sep.
        RE/MAX and Zillow still syndicate as Active — treat those as stale.
        The cleanest unzoned under-cap lot is off the board until it is
        relisted. Under-cap Actives: Gainesville MO $55k, Clarkson KY $40k
        (septic-in lot), Silva MO $54.9k (clock gap), Lee Hollow TN $73k
        (offer + ROFR).
      </Callout>
    50|
      <Stack gap={8}>
        <H2>Map</H2>
        <Table
          headers={["Rule", "Lock"]}
          rows={[
            ["In", "All US states except Alaska and Texas"],
            ["Alaska", "Hard no"],
            ["Texas", "Hard no (locked 10 Nov 2026)"],
            ["State income tax", "Allowed"],
    60|            ["Snow", "Optional, not a must"],
            ["Still a plus", "0% wage tax if the lot also fits"],
          ]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>Locked filters</H2>
        <Table
          headers={["Filter", "Lock"]}
    70|          rows={[
            [
              "State tax",
              "Allowed. 0% wage tax is a plus, not a must. Alaska and Texas out.",
            ],
            ["Status", "Active or Contingent. Drop Sold, Pending, Expired."],
            ["Size", "More than 1 acre"],
            ["Electric", "City/utility meter on the lot. Pedestal not required."],
            ["Septic", "Tank installed, not perc"],
            ["Water", "Can add later"],
    80|            ["HOA / POA", "Hard no"],
... 345 lines not shown ...

### Turn 42 (Function)
[tool_response]
{"tool":"WebSearch","description":"Search web for real-time info on any topic; use for up-to-date facts not in training data, like current events or tech updates. Results include snippets and URLs.","inputSchema":{"type":"object","properties":{"search_term":{"type":"string","description":"The search term to look up on the web. Be specific and include relevant keywords for better results. For technical queries, include version numbers or dates if relevant."},"explanation":{"type":"string","description":"One sentence explanation as to why this tool is being used, and how it contributes to the goal."}},"required":["search_term"]}}

### Turn 43 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"search_term":"vacant land septic installed electric meter acres Active for sale under $100000 no HOA Washington Oregon Idaho Montana","explanation":"Nationwide equal pass: Pacific Northwest vacant lots with septic and electric under $100k."}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"search_term":"vacant land septic installed electric acres Active under $100000 no HOA Nevada Utah Arizona New Mexico Colorado","explanation":"Nationwide equal pass: Mountain West and Southwest lots with septic and electric."}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"search_term":"vacant land septic installed electric acres Active under $100000 no HOA South Dakota Nebraska Kansas Oklahoma Minnesota Iowa Wisconsin","explanation":"Nationwide equal pass: Northern Plains and Upper Midwest lots."}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"search_term":"vacant land septic installed electric acres Active under $100000 no HOA Florida Alabama Mississippi Louisiana South Carolina Virginia West Virginia","explanation":"Nationwide equal pass: Southeast and Gulf (Texas out) lots with septic and electric."}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"search_term":"vacant land septic installed electric acres Active under $100000 no HOA Pennsylvania New York Ohio Michigan Indiana Illinois New Hampshire Maine Vermont","explanation":"Nationwide equal pass: Northeast and Great Lakes lots with septic and electric."}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"search_term":"bank owned REO foreclosure land OR house septic electric acres Active under $300000 no HOA Florida Nevada South Dakota Wyoming Washington New Hampshire","explanation":"Equal-weight foreclosure pass outside the old Ozarks belt, 0-tax states included."}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"search_term":"site built cabin house 2 acres septic electric Active under $300000 no HOA no manufactured California Oregon Washington Idaho","explanation":"Equal-weight house hunt on the West Coast under $300k with septic and electric."}
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\rv-casita-watch.md
- limit: 50
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- limit: 80

### Turn 44 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [471 Woodland Rd, Goldendale, WA 98620 - MLS# 722091215 - Coldwell Banker](https://www.coldwellbanker.com/wa/goldendale/471-woodland-rd/lid-P00800000H948uCRUcLCAsLL2Dba4tG5uQbGEbvw)
2. [17233 State Route 410  W, Bonney Lake, WA 98391 | MLS # 2271498  Bonney Lake](https://www.homes77.com/property/2271498/)
3. [777 MISSOURI Street, Manchester | RexMont Real Estate](https://rexmont.com/homes-for-sale/NWM163342658)
4. [401 S Dover Rd, Medical Lake, 99022](https://www.choicehomes4sale.com/property/202622092/)
5. [680 E State Route 302, Belfair, WA 98528 | MLS 2472718 | Listing Information | Van Dorm Realty, Inc.](https://www.vandorm.com/landlots-for-sale/680-E-State-Route-302-Belfair-WA-98528-427324259)

Synthesis:
Best match: 471 Woodland Rd, Goldendale, WA — active, $89,500, 5.32 acres, no HOA, well and expired septic approval; power is available nearby but not installed. [1]

Other active Washington options under $100,000: 17233 State Route 410 W, Bonney Lake, $89,900, 3.4 acres, utilities at highway. [2] 777 Missouri St, Manchester, $85,000, 0.34 acres, electricity in street and septic design applied. [3]

Highlights:
<result id="1">
<title>471 Woodland Rd, Goldendale, WA 98620 - MLS# 722091215 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/wa/goldendale/471-woodland-rd/lid-P00800000H948uCRUcLCAsLL2Dba4tG5uQbGEbvw</url>
<content>471 Woodland Rd, Goldendale, WA 98620 - MLS# 722091215 - Coldwell Banker

See 43 photos

471 Woodland Rd, 

Goldendale, WA 98620

# $89,500

Bed

Bath

# -

Sq Ft

# 5.32

Acres (Lot)

# Land

Active

Listed by

Jennifer Kallio

Coldwell Banker Cascade Real Estate

509-773-7799

Last updated:

October 17, 2026, 12:13 PM

MLS#

Source:

PORTLAND

# About This Land

471 Woodland Rd

Discover this beautiful 5.32-acre parcel offering a strong 20 GPM well, as reported on the well log, which is situated back along the treeline. Enjoy peek-a-boo views of Mt. Hood, the summit of Mt. Adams, and sweeping vistas of the Simcoe Mountains, highlighted by vibrant colors in the fall from scrub oaks and tall Ponderosa pines. The property features multiple potential building sites, a gently sloping rocked driveway from a county-maintained road, and nearby power availability (overhead along the road and at the neighbor's). The county plows the road in winter for year-round access. A previous septic perc approval (1999) for a gravity drainfield cap system is on file but has expired. The land offers a desirable mix of open space and mature trees, ideal for privacy and flexibility. Abundant wildlife, including deer and turkeys, are frequently seen on the property. Manufactured homes are allowed. Starlink high-speed internet is a great option for this location. No HOA, and conveniently located approximately 7 miles from town. No owner contracts. You won't want to miss this one!

# Land Facts

Description/Design:

Land

Lot Size (Acres)

5.32

MLS #:

Last Updated:

October 17, 2026, 12:13 PM

Added:

6 month(s) ago

Price:

$89,500

 471 Woodland Rd</content>
</result>

<result id="2">
<title>17233 State Route 410  W, Bonney Lake, WA 98391 | MLS # 2271498  Bonney Lake</title>
<url>https://www.homes77.com/property/2271498/</url>
<content>17233 State Route 410 W, Bonney Lake, WA 98391 | MLS # 2271498 Bonney Lake

# 17233 State Route 410 W, Bonney Lake, WA 98391

: $89,900

 

 Listing Broker: Windermere Prof Partners; Drew Staudt; 253-285-6105; drewstaudt@windermere.com 

List Price

$89,900

Status

ACTIVE

MLS#

2271498

Lot Size (sq ft)

149,846

 (253) 209-4200 

### Property Description

PRICED TO SELL - 3.4 acre parcel w/ views of Sumner, Puyallup River Valley, & Olympic Mountain Foothills. Water, sewer, electric & gas are at the highway. Some merchantable timber on property to defray construction costs or leave it as privacy buffer. Sumner School District & only minutes from Costco. Mostly steep topography but some level areas. Zoning/building jurisdiction is the City of Bonney Lake. Property is located just outside of Bonney Lake & there is a gravel utility easement off SR 410 HWY West. An additional 18.9-acre parcel is available for sale. Buyer should conduct due diligence to verify this property works for your intended purposes.

(253) 209-4200 (//(253) 209-4200)

### Additional Information

Community

Bonney Lake

Style

41 - Res-Over 1 Acre

Zoning Jurisdiction

City

Features

Brush, Comm. Grade Timber, Evergreens, Heavily Forested, Pasture Land, Riding Trails

View

Mountains, See Remarks, Territorial

Sewer

Available, In Street

Tax Year

2024

School District

Sumner-Bonney Lake

Potential Terms

Cash, Conventional</content>
</result>

<result id="3">
<title>777 MISSOURI Street, Manchester | RexMont Real Estate</title>
<url>https://rexmont.com/homes-for-sale/NWM163342658</url>
<content>777 MISSOURI Street, Manchester | RexMont Real Estate

8 All 8 photos

1 / 8 Active

8 All 8 photos

Listed by Jennifer Brooks • Better Properties Kitsap.

FOR SALE

$85,000

Est. $461/mo

777 MISSOURI Street, Manchester, WA 98353

• Listed Oct 21, 2026• 21 days active · 21 cumulative

...

## About this home

Rare and AFFORDABLE opportunity to own a LEVEL, cleared parcel ready for your development plans! This usable property offers a great starting point with electricity available in the street and the neighbor's soil perc-ed for a gravity septic system. No visible wetlands observed, offering a spacious and practical setting for future development. A shared-well option is available with the neighboring property; the well has not yet been installed, and the anticipated cost could be split 50/50. The neighboring property has a proposed well depth of approximately 114 feet with an estimated 22 GPM yield. Mobile homes are not permitted. Enjoy the peaceful surroundings—and you may even hear the sea lions in the Puget Sound from the property! A level, cleared parcel with excellent potential and plenty of possibilities.

Property type Single Family

Year built Not listed

Interior Not listed

Lot size 0.34 acres

Parking None

Price / sq ft Not listed

Property taxes$635/yr (est.) School district South Kitsap

Listed by Jennifer Brooks • Better Properties Kitsap

...

Open houses

No upcoming open houses scheduled for this property.

## How much should you offer?

777 MISSOURI Street, Manchester, WA 98353

List price $85,000

Down payment $17,000

...

## Vacant land facts

As entered by the listing broker on Northwest MLS

### Lot

Acres

0.34 acres

Lot square feet

14,810 sq ft

Lot dimensions

100x150

Topography

Level

Lot number

16-19

Block

18

Lot details

Corner Lot

### Zoning & use

Zoning code

RR

Zoning jurisdiction

County

Restrictions

NO Manufactured Homes

Easements

Yes, coming in from Missouri

### Utilities

Utilities

Electricity Available, Natural Gas Available

Electricity

In Street

Gas

In Street

Water

In Street, See Remarks, Well Needed

Water jurisdiction

Manchester Water or Install shared well

Sewer

Available

Septic system type

Neighbors have gravity

Septic design applied

Septic installed

...

### Taxes & assessment

Annual taxes

$635

Tax year

2026

Senior exemption

Financing

Cash, Conventional

Seller disclosure

Provided

Preliminary title ordered

Yes

...

## Mortgage payment forecast

$535 per month

Great rate

Principal and interest

$461

Property taxes

$53

HOA dues

Home insurance

$21

Down payment

Source: RexMont estimate, not Northwest MLS listing data. Interest rates from Freddie Mac's Primary Mortgage Market Survey via FRED (Federal Reserve Bank of St. Louis). Property tax and HOA dues from the NWMLS listing where provided, otherwise estimated; insurance estimated at 0.3% of price per year.

Estimate only. Actual payment depends on credit, lender, and program. PMI not included for down payments below 20%.</content>
</result>

<result id="4">
<title>401 S Dover Rd, Medical Lake, 99022</title>
<url>https://www.choicehomes4sale.com/property/202622092/</url>
<content>401 S Dover Rd, Medical Lake, 99022

# 401 S Dover Rd, Medical Lake, WA 99022

: $200,000

 

List Price

$200,000

Status

ACTIVE

MLS#

202622092

Subtype

Land

Lot Size

435,600

Acres

10

Neighborhood

Medical Lake

MLS Area Major

West Plains N of Thorpe

 206-886-3986 

### Property Description

Ready To Build! No HOA! 10 acres lot with Easement Driveway, Well, Septic Perc Test, and Electrical completed. Located in a peaceful and country area of West Spokane closely to shopping, lakes, and recreation. Only 15 minutes of driving to Downtown Spokane. Septic perc test passed for a gravity septic system for as much bedrooms as needed. Building site is leveled and ready for building and septic. Well is installed with an estimated 5 gallons per minute. Underground electrical stub is installed on the property. Gravel driveway is installed for easy access to the lot and building spot. Do not miss building your dream home on this ready to build land!

206-886-3986 (//206-886-3986)

### Additional Information

Taxes

$1,017

School District

Cheney

Elementary School

Sunset

Middle School

Cheney

High School

Cheney

View

Territorial

Does not include any taxes or fees. Please consult a financial professional. Calculator source: Real Geeks</content>
</result>

<result id="5">
<title>680 E State Route 302, Belfair, WA 98528 | MLS 2472718 | Listing Information | Van Dorm Realty, Inc.</title>
<url>https://www.vandorm.com/landlots-for-sale/680-E-State-Route-302-Belfair-WA-98528-427324259</url>
<content>FOR SALE $134,900 

# 680 E State Route 302 Belfair, WA 98528 

 Land Land Lot 

 1.33 Acre Lot

See All 34 Photos

 Courtesy: Windermere Prof Partners 

#### Description for 680 E State Route 302 Belfair, WA 98528 

Build-ready 1.33-acre parcel with a 3-bedroom septic, private well, and gated driveway already installed. Power should be relatively easy and affordable to reconnect due to the existing infrastructure from a previously installed manufactured home. Enjoy level, usable topography with a blend of cleared space and mature trees. With no HOA or CC&Rs, you're free to bring your RV, manufactured home, or build a stick-built home to suit your vision. Conveniently located with easy access to Hwy 3 - just 7 minutes south of Belfair and 5 minutes north of Allyn. Several State Parks, hiking trails, and access options to multiple lakes and the Sound are nearby. If you're looking for a virtually turnkey site to set down some roots, this property is well worth a closer look!

#### Property Details 

 MLS# 2472718 Property Type Land, Other County Mason 

 Lot Size 1.33 Acres 

 Sewer Septic Tank 

 Potential Use Residential Development Belfair Available Utilities Electricity Available Other Utilities Electricity Available 

School Information

 District North Mason #403 

 Interior Features 

Heating
: . None.

 Exterior / Lot Features 

Lot View
: Other

Zoning
: RR10

Topography
: Level,Rolling

Additional Exterior/Lot Features
: Level, Rolling Slope, Paved.

 Financial Considerations 

 Tax/Property ID 122084190090 Tax Amount $657 Tax Year 2025 

Terms: Cash, Conventional</content>
</result>
---


### Turn 45 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [TBD N Highway 80, St. David, AZ 85630 | MLS # 22610602](https://www.teamalandsandy.com/real-estate/tbd-n-highway-80-st-david-az-85630/22610602/195172650)
2. [3224 S Amethyst Rd, Golden Valley, AZ 86413 | MLS #041284](https://www.compass.com/homedetails/3224-S-Amethyst-Rd-Golden-Valley-AZ-86413/27EARK_pid/)
3. [8395 W Kensington Ln #308 Kirkland, AZ 86332 | MLS 7038017](https://www.arizonarealestate.com/kirkland-az/86332/8395-w-kensington-ln/1802858628-lid/)
4. [108 Alamillo Road, San Acacia, NM 87831 Other for Sale - realestate.com.au](https://www.realestate.com.au/international/us/108-alamillo-road-san-acacia-nm-110120995959/)
5. [219 Butterfly Trail, Crestone, CO 81131 - MLS 3553054 - Coldwell Banker](https://www.coldwellbankerhomes.com/co/crestone/219-butterfly-trail/pid_72869033/)

Synthesis:
Best matches: St. David, AZ—9.01 acres, $91,000, electric, septic, well, no HOA [1]. Golden Valley, AZ—2.21 acres, $75,900, 200-amp electric, septic, no HOA [2]. Kirkland, AZ—2.24 acres, $75,000, 100-amp electric and septic [3]. San Acacia, NM—1.401 acres, $80,000, new septic and electric [4].

Highlights:
<result id="1">
<title>TBD N Highway 80, St. David, AZ 85630 | MLS # 22610602</title>
<url>https://www.teamalandsandy.com/real-estate/tbd-n-highway-80-st-david-az-85630/22610602/195172650</url>
<content># TBD N Highway 80 St. David, AZ 85630 

#### $91,000 

 Est. Mortgage --/mo 

Nine acres+ of open San Pedro Valley land with direct Highway 80 frontage, a gated entry, and 2/3 well ownership in the legal description. Electric, septic, and well are all in place. Native mesquite and desert scrub blanket the parcel -- the kind of deep green you don't expect in Southern Arizona until you learn this valley sits on St. David's aquifer, one of the most reliable water tables in the region. It has quietly supported agriculture, horses, and livestock for generations. No structures. No HOA. Same family since 2002. Benson is 7 miles north with restaurants, a hospital, and I-10 access. Tucson is an hour northwest. If you've been looking for a piece of Southern Arizona that feels like a find -- because it is -- this is worth a closer look.

...

| MLS #: | 22610602 |
| --- | --- |
| List Price: | $91,000 |
| Property Type: | Land |
| Property Sub Type: | Residential |
| Status: | Active |
| Bathrooms Full: | 0 |
| Bathrooms Half: | 0 |
| Tax Annual Amount: | $504 |
| Lot Size Square Feet: | 392,474.0 |
| Lot Size Acres: | 9.01 |
| City: | St. David |
| County Or Parish: | Cochise |
| Subdivision Name: | Unsubdivided |
| Postal Code: | 85630 |
| Lot Size Units: | Acres |
| State Or Province: | AZ |
| Association?: | No |
| Status: | Active |
| Fencing: | Barbed Wire |
| Lot Size Area: | 9.01 |
| Parcel Number: | 124-21-012C |
| Documents Change Timestamp: | 2026-10-27T22:39:39Z |
| Road Surface Type: | Paved |
| Approval Status: | Yes |
| Directions: | From I-10 /AZ-80 to Benson, AZ. South on Hwy 80 approximately 8-9 miles towards St. David. Property on Right- just past Sunshine Gallery & Gifts. |
| MLS Area Major: | Benson/St. David |
| MLS Area Minor: | Benson/St. David |
| Listing Terms: | Cash |
| Sewer: | Septic Tank |
| Elementary School: | St. David |
| Middle Or Junior School: | St. David |
| Listing Contract Date: | 2026-04-23 |
| Lot Size Dimensions: | 490'x1051'x609'582' |
| High School: | St. David |
| Tax Year: | 2025 |
| High School District: | St. David |
| Distance To Phone Service Comments: | N/A |
| Public Survey Section: | 26 |
| Distance To Gas Comments: | N/A |
| Township: | 17 |
| Road Responsibility: | County |
| Special Listing Conditions: | None |
| View: | Sunset, Rural, Sunrise |
| Community Features: | Legal Access |
| Distance To Water Comments: | Well on site |
| Lot Size Source: | Assessor |
| Distance To Electric Comments: | on site |
| Disclosures: | Affidavit of Disclosure, Seller Prop Disclosure |
| Public Survey Range: | 20.0 |
| Zoning: | Cochise - RU-4 |
| Topography: | Other |
| Basement Yn: | No |
| Electric: LocationElectric Co Location: | Available |
| Water: # Of Shared Well: | 2 |
| Water: LocationWater Co Location4: | Available |
| Submit With Offer: Digital SignaturesSubmit Sp With Sp Offer Co Digital Sp Signatures: | Yes |
| Submit With Offer: Sellers Title Company: | Pioneer Title, K. Lockhart |
| Submit With OfferSubmit Sp With Sp Offer Co Submit Sp With Sp Offer: | Dual Agency Consent, Proof of Funds |
| Lot Features: Manufactured/Mobile AllowedLot Sp Features Co Manufactured Mobile Sp Allowed: | Yes |
| Phone: LocationPhone Co Location6: | None |
| Sewer: LocationSewer Co Location3: | Available |
| Subdivision Restrictions: Cc&RsSubdivision Sp Restrict Co Cc Rs: | Yes |
| Subdivision Restrictions: Deed RestrictionsSubdivision Sp Restrictions Co Deed Sp Restrictions3: | Yes |
| Subdivision Restrictions: Age RestrictionsSubdivision Sp Restrictions Co Age Sp Restrictions2: | No |
| General Property Information: Lot Sz Price/Acre: | $10,099.89 |
| LocationTax & Legal: Community, Location Sp Tax Sp Legal Co Community: | None |
| LocationTax & Legal: Fire Protection, Location Sp Tax Sp Legal Co Fire Sp Protection: | Included in Taxes |
| LocationTax & Legal: Municipal Flood Zone, Location Sp Tax Sp Legal Co Municipal Sp Flood Sp Zone: | TBD |
| LocationTax & Legal: Fema Flood Zone, Location Sp Ta</content>
</result>

<result id="2">
<title>3224 S Amethyst Rd, Golden Valley, AZ 86413 | MLS #041284</title>
<url>https://www.compass.com/homedetails/3224-S-Amethyst-Rd-Golden-Valley-AZ-86413/27EARK_pid/</url>
<content>3224 S Amethyst Rd, Golden Valley, AZ 86413 | MLS #041284

3224 South Amethyst Road

18 Photos 1/18

Active

$75,900

96,108 Lot Size 2.21 Acres

# 3224 S Amethyst Rd, Golden Valley, AZ 86413

View listing location on map

home_work Land Property Type

resize 2.21 acres Lot Size

## Description

2+ ACRE CUSTOM COMPOUND Where DONKEYS ROAM! Recently added 20' Shipping Container 14' Iron Gate with lighting and Power for future opener, over 900' of no climb horse fence. 1250 gallon septic, 2nd clean out at Pedestal, 200 Amp electrical (Fed by underground conduit from new Transformer) 50 amp RV and 20 amp GFI plugs, 2- 275 gallon Water Totes with Water pump. SIMILAR 2+ ACRE LOT ADJACENT With More features AVAILABLE For THE 4+ ACRE DREAM COMPOUND! No HOA, No flood zone. Just over 1 mile from PAVED... 2+ ACRE CUSTOM COMPOUND Where DONKEYS ROAM! Recently added 20' Shipping Container 14' Iron Gate with lighting and Power for future opener, over 900' of no climb horse fence. 1250 gallon septic, 2nd clean out at Pedestal, 200 Amp electrical (Fed by underground conduit from new Transformer) 50 amp RV and 20 amp GFI plugs, 2- 275 gallon Water Totes with Water pump. SIMILAR 2+ ACRE LOT ADJACENT With More features AVAILABLE For THE 4+ ACRE DREAM COMPOUND! No HOA, No flood zone. Just over 1 mile from PAVED Shinerump Rd Down County maintained Jade Rd to Cerbat Dr In The Foothills of The BLACK MOUNTAINS!

...

30 year fixed, 7.03% Interest

Principal and Interest

Property Taxes

$4

HOA Dues

...

Taxes and HOA

- Association: No
- Parcel Number: 217-05-087

- Tax Annual Amount: $49.00
- Tax Year: 2025

...

Utilities

- Sewer: Septic Tank</content>
</result>

<result id="3">
<title>8395 W Kensington Ln #308 Kirkland, AZ 86332 | MLS 7038017</title>
<url>https://www.arizonarealestate.com/kirkland-az/86332/8395-w-kensington-ln/1802858628-lid/</url>
<content>For more information on this listing, contact us at: (602) 737-2552 (+16027372552) 

 Active 

 $75,000 

# 8395 W Kensington Ln #308 Kirkland, AZ 86332 

 Rv Lot Property Type 

 2.24 Acres 

 Yavapai County 

View All Property Details

 Escape to wide-open space with this 2.24-acre property at 8395 W Kensington Ln in Kirkland, AZ. Ready for your RV or future homesite, this parcel features 100-amp electrical service, a private water company connection, and an RV hookup with septic already in place. Enjoy easy access to outdoor recreation with Arizona State Land located just one lot away, offering added privacy and expansive views. Whether you're looking for a weekend retreat, full-time living, or an investment opportunity, this property provides essential utilities and a peaceful rural setting with room to grow. 

 MLS # 7038017 Monthly HOA N/A On Site 48 Days Last Updated 6/5/2026

...

### Property Features 

 Lot Size 97,594 Sq. Ft. / 2.24 Acres 

 Lot Dimensions NA 

 Electric APS 

 Sewer Septic Tank 

 Water Community Franchise 

 Electric APS 

 Zoning RCU-2A</content>
</result>

<result id="4">
<title>108 Alamillo Road, San Acacia, NM 87831 Other for Sale - realestate.com.au</title>
<url>https://www.realestate.com.au/international/us/108-alamillo-road-san-acacia-nm-110120995959/</url>
<content># 108 Alamillo Road, San Acacia, NM 87831

LATEST

Other

AUD $114,083

USD $80,000

Published on: 04 Nov 2026 Last updated on: 04 Nov 2026

- 8

### Land, San Acacia, NM

108 Alamillo Road, San Acacia, NM 87831

```
Beautiful, secluded 1.401-acre level lot located in the historic Sevilleta Land Grant in Alamillo, Socorro County, NM ready for your new home. Striking views of both Polvadera Mountain and Ladron Peak. New septic system to support a 3 bedroom home. Community water (San Acacia Mutual Domestic Water Consumers Association (MDWCA) with 2 spigots. and electricity provided by Socorro Electric Coop. Ditch access to BLM land. The property sits between Alamillo Road and the west boundary of the Alamillo Acequia. Great horse property.
```

## Property Details

### Basic Info

Property Type Other

Listing Status Active

Land Size 5,665.60 m 2 

County Socorro

Parcel ID 000000

Provider Southwest MLS

Subdivision Mrgcd Map 147</content>
</result>

<result id="5">
<title>219 Butterfly Trail, Crestone, CO 81131 - MLS 3553054 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/co/crestone/219-butterfly-trail/pid_72869033/</url>
<content># 219 Butterfly Trail Crestone, CO 81131

 $49,000 New to Website

- For Sale
- Active
- Lots/Land
- 6.53 Acres
- Updated 1 day ago

Rare 6.5+ acres near SE edge of Baca Grande Grants, with direct views of Ziggurat & Padmasambhava Stupa. Off-grid location is ideal for passive solar design with PV electric generation. Adjoining 3.06 acres with well & septic in place also offered at $35,000, can be purchased together. Fabulous views of the Sangres, Blanca, San Luis Valley and San Juans. Imagine bright sunny days, dark starry nights, wildlife, solitude & stillness. You'll find this and spectacular views on the south edge of the Grants, with deer, pronghorn, eagles, hawks, elk, and numerous bird species as neighbors. Far from the hustle and bustle, this property is perfect for your dream homestead. Bathe in 300 days of annual sunshine, ideal for passive solar design. Across one road to the south road are greenbelt and vast federal lands, including the 100,000-acre Great Sand Dunes National Park. Uphill to the east are large tracts offering undisturbed views and privacy. Hot springs, retreat, stargazing, hiking, camping, birding, skiing, MTB, rock climbing, hunting & fishing are some of the pastimes accessible from the San Luis Valley. Live surrounded by nature, with the quaint town of Crestone and its amenities - mail, gas, groceries, hardware, cafes, restaurants - only 20 minutes away. Crestone is an eclectic mountain town with two local schools and burgeoning community. A great location to build your off-grid dream home - call today for more information.

...

### General

- Price: $49,000
- HOA FEE: $58/month
- HOA FEE FREQ.: Annually
- Taxes: $537 (2025)
- Status: Active
- Type: Lots/Land
- Source: MetroList_Colorado
- MLS ID: 3553054
- Updated: 8/5/2026
- Added to Site: 1 day(s) ago

...

### Utilities

- Water: Well
- Utility Description:</content>
</result>
---


### Turn 46 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [36391 Little River Road | MLS #1237376 | RE/MAX Oklahoma](https://dalyproperties.remax-oklahoma.com/realestate/details/91549133/36391-little-river-road-tecumseh-ok-74873)
2. [8504 US Highway 166, Arkansas City, KS 67005 — USDA Eligible](https://usdaproperties.com/property/ks/67005/8973832683/)
3. [16876 Southview Trail, Stone Lake, WI 54876 — $60,000](https://www.placeperfectrealty.com/property/16876_Southview_Trail-Stone_Lake-WI-54876/714983287700)
4. [14450 Bridge Creek Drive, Norman, OK 73026 - MLS# 1243255 - Coldwell Banker](https://www.coldwellbanker.com/ok/norman/14450-bridge-creek-dr/lid-P00800000HFNeBu0cf7AeY5JOFliOqiAdLXbV0Bm)
5. [33 NW Lakeside Drive, La Cygne, KS 66040 - MLS# 2622702 - Coldwell Banker](https://www.coldwellbanker.com/ks/la-cygne/33-nw-lakeside-dr/lid-P00800000HBnrRSNebXyr6pN38DRs3AXoPrRqP09)

Synthesis:
Best matches: 36391 Little River Rd, Tecumseh, OK—2.5 acres, $50,000, active, septic and well installed, no HOA [1]. 8504 US Highway 166, Arkansas City, KS—2.62 acres, $50,000, active, electricity and two septic systems, no HOA [2]. 16876 Southview Trail, Stone Lake, WI—1.91 acres, $60,000, active, septic, well, and power installed [3].

Highlights:
<result id="1">
<title>36391 Little River Road | MLS #1237376 | RE/MAX Oklahoma</title>
<url>https://dalyproperties.remax-oklahoma.com/realestate/details/91549133/36391-little-river-road-tecumseh-ok-74873</url>
<content>- Expansive undeveloped land parcel featuring mature tree coverage and open clearings
- Expansive rural property featuring dense mature trees and open green spaces
- Gravel drive surrounded by dense, mature trees and foliage, opening to a metal gate and expansive grassy area
- Expansive undeveloped lot featuring natural grass and varied foliage
- Expansive undeveloped lot featuring a mix of mature trees and open grassy areas
- Expansive

...

- Expansive land parcel featuring dense tree coverage, open grassy areas, and a dirt road bordering the property
- Expansive land parcel featuring existing road access, scattered mature trees, and open clearings
- Image quality insufficient for description

Listing provided courtesy of Ariston Realty LLC Oklahoma City MLS as Distributed by MLSGrid MLS# 1237376 Contact Information: (405) 802-1174

$50,000

- 2.50 acres

36391 Little River Road Tecumseh, OK 74873

Vacant Land

Active 

- Photo Gallery

Images
- Share

Share

- 122 days on site
- 82 views

WELL & SEPTIC ALREADY ON PROPERTY! Rare Opportunity in Tecumseh! Mobile Homes Allowed! Build the home you’ve always dreamed of on this beautiful 2.5-acre corner lot offering the perfect blend of country living and everyday convenience. With no HOA, you’ll have the freedom to create the property that fits your lifestyle. Whether you’re planning a custom home, barndominium, mobile home, workshop, or additional outbuildings, the possibilities are endless. This property is already equipped with a septic system and water well, giving you a valuable head start on your build. Enjoy the peace and privacy of acreage while remaining just minutes from the amenities of Tecumseh and only 20 minutes from Lake Thunderbird, where boating, fishing, camping, and outdoor recreation await. Mobile homes are welcome, making this an excellent option whether you’re ready to build now or looking for a more affordable housing solution. Bring your plans, your builder, and your imagination—this exceptional property is ready for its next owner!

- Property Type

Land
- Lot

2.50 acres

...

#### General Information

- Disclosures: No
- Listing Terms: Cash,Conventional
- Parcel Number: 36391NONELittleRiver74873
- Property Sub Type: Acreage
- Property Type: Land
- Zoning: Residential

- Living Area Source: Assessor

#### Lot Information

- Lot Features: Corner Lot
- Lot Size Acres: 2.5
- Lot Size Square Feet: 108900

...

## History

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 10/8/2026 Source: Oklahoma City MLS | Price Reduction | $50,000 -9.1% | |
| 7/1/2026 Source: Oklahoma City MLS | Added to Database | July 01, 2026 | |</content>
</result>

<result id="2">
<title>8504 US Highway 166, Arkansas City, KS 67005 — USDA Eligible</title>
<url>https://usdaproperties.com/property/ks/67005/8973832683/</url>
<content>8504 US Highway 166, Arkansas City, KS 67005 — USDA Eligible

# 8504 US Highway 166

Arkansas City, KS 67005

 

$50,000

8504 US Highway 166, Arkansas City, KS

✓ USDA Eligible$0 down payment may be available

📅 Listed 2025-07-15

## Why USDA?

- $0 down payment
- Competitive interest rates
- Low & no-PMI programs
- Flexible credit options

## About This Property

Rare setup offer at ONLY $50K: nearly 3 acres (2.6+/-) outside city limits with nearby Walnut River access-perfect for RV owners, anglers, and anyone wanting a ready-to-use recreational property. This one is already improved with rural water, electricity, RV hookups, and TWO septic systems-so you can pull in and start enjoying it immediately. Even better: no permitting required-giving you the freedom to create your own vision. Use it as a private outdoor hangout for the family, a weekend getaway, or explore its potential as an excellent Airbnb-style "basecamp" for anglers and RV travelers. With a garage (storage/workshop), three carports (including one sized to cover an RV), and mature walnut trees, this property is built for comfort and flexibility. Also ideal for buyers who want to live as debt-free as possible: with a cash purchase around $50K, this could become your simple, affordable home base and homestead-style setup-park your RV, build out your outdoor living space, and make it your own. Want to build? You can. The property is in a flood zone and flood insurance is required, but it's a straightforward process. Bonus: the camper/RV can transfer with the right offer/terms. Schedule your showing today!

...

Asking price$50,000 ▲ $900 1.8% above the average estimate Avg. estimated value$49,100

| Source | Estimate | Range | As of |
| --- | --- | --- | --- |

...

## Property Details

Type
: Land
Lot size
: 2.62 acre lot
Annual tax
: $160
ZIP code
: 67005

Features

### Exterior and Lot Features

- Frontage Type: Paved Road, Highway
- Other Structures: Garage(s)
- Road Frontage Type: Paved Road, Highway

### Land Info

- Lot Size Acres: 2.62
- Lot Size Square Feet: 114127

### Homeowners Association

- Association: No
- Calculated Total Monthly Association Fees: 0

### Other Property Info

- No Crops Included,Water Access
- Annual Tax Amount: 180
- Source Listing Status: Active
- County: Cowley
- Current Use: Recreational
- Directions: From Ark City, drive East out of town on HWY 166. Property is after the round-about on the north side of the road, just prior to crossing thebridge on the Walnut River.
- Tax Year: 2024
- Ownership: Individual
- Source Property Type: Land
- Area: SCKMLS
- Source Neighborhood: NONE LISTED ON TAX RECORD
- Parcel Number: 2942000000011000
- Subdivision: NONE LISTED ON TAX RECORD
- Zoning: Industrial
- Property Subtype: Vacant Land/Acreage

### Utilities

- Sewer: Septic Tank
- Water Available
- Propane</content>
</result>

<result id="3">
<title>16876 Southview Trail, Stone Lake, WI 54876 — $60,000</title>
<url>https://www.placeperfectrealty.com/property/16876_Southview_Trail-Stone_Lake-WI-54876/714983287700</url>
<content>16876 Southview Trail, Stone Lake, WI 54876 — $60,000

(715) 735-3700

2056 Maple Ave, Marinette, WI 54143

Menominee: 

(906) 863-3900

833 1st St, Menominee, MI 49858

Green Bay:

...

For Sale 

 24 photos 

## $60,000

 0 Beds 0 Baths 0 Sqft 

# 16876 Southview Trail, Stone Lake, WI 54876

 Property Type: Vacant Land 

 Time on Market: 159 days 

 Price per Sqft: N/A 

 Lot Size: 0 x 0 x 

 Total Taxes: $95 

### Description

Beautiful and quiet 1.91-acre property just outside of Stone Lake, WI. Located on a peaceful dead-end road, this versatile lot is perfect for weekend getaways or your future dream home. The site is fully equipped with a septic system, drilled well, and power already installed?just bring your camper or building plans and get started! Surrounded by nature, this lot offers privacy while still being close to lakes, trails, and all the recreational opportunities the area has to offer. The land is a mix of open space and light woods, giving you flexibility for development, outdoor activities, or simply relaxing in a serene Northwoods setting. With essential utilities in place, you?ll save time and money compared to undeveloped parcels. Whether you're looking for a quiet camping spot, a seasonal retreat, or a permanent residence, this property checks all the boxes. Don?t miss your chance to own a ready-to-use slice of Wisconsin's Northwoods paradise!

#### Interior

 Sqft: 

- Total Sqft: 0

#### Exterior

 Acreage: 

- Range: 1 to 4.99

 Lot: 

- Size: 0 x 0 x
- Description: Level, Wooded

 Water: 

- Waterfront: N

 Water/Waste: 

- Conventional Septic Installed, Point Well/Sand Point

...

- N

 Postal: 

- Code: 54876

 Street: 

- Name: Southview Trail
- Suffix: TRAIL

 Tax Year: 

- 2025

 Utilities: 

- Details: Cable,Electricity,Telephone

 Value Range: 

- Pricing: N

 Zoning:

...

###### HOA Fees

If the property is in a neighborhood with a Homeowners Association, a monthly HOA fee may be due for maintenance and services such as landscaping, security, and community facilities.

Monthly costs for essential services such as electricity, water, gas, and trash collection.

...

### Listing Information

- Time on Market: 159 days
- Place Perfect Last Updated: 2026-06-15 11:38:21
- MLS Number: 1599724
- Subsystem Locale: WIREX_NWW
- Listing Office: Coldwell Banker Realty Spooner
- Listing Agent: Tyler Glaser</content>
</result>

<result id="4">
<title>14450 Bridge Creek Drive, Norman, OK 73026 - MLS# 1243255 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/ok/norman/14450-bridge-creek-dr/lid-P00800000HFNeBu0cf7AeY5JOFliOqiAdLXbV0Bm</url>
<content>14450 Bridge Creek Drive, Norman, OK 73026 - MLS# 1243255 - Coldwell Banker

14450 Bridge Creek Drive, 

Norman, OK 73026

#### $95,000

Bed

Bath

# -

Sq Ft

# 5.00

Acres (Lot)

# Land

Sold

Listed by

Cameron Burke

Bought with LRE Realty, LLC

Lre Realty, LLC.

405-285-5750

MLS#

OK OKC

# About This Land

14450 Bridge Creek Drive

Five wooded acres in east Norman with mature oaks, two road frontages, and room to build exactly what you want. Set a home back off the road and you disappear into the trees. Electric, well and septic are already in — a real head start over raw ground. Lake Thunderbird and the state park sit just north for boat ramps, fishing and trails, Highway 9 is close for the quick run into Norman and OU, and I-35 is an easy connection from there. Owner financing available with 10% down — call for terms. Covenants and survey in supplements. Owner is a licensed real estate agent. Buyers to verify all information.

# Land Facts

Description/Design:

Land

Lot Size (Acres)

5.00

MLS #:

Sold:

September 1, 2026

Price:

$95,000</content>
</result>

<result id="5">
<title>33 NW Lakeside Drive, La Cygne, KS 66040 - MLS# 2622702 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/ks/la-cygne/33-nw-lakeside-dr/lid-P00800000HBnrRSNebXyr6pN38DRs3AXoPrRqP09</url>
<content>33 NW Lakeside Drive, La Cygne, KS 66040 - MLS# 2622702 - Coldwell Banker

See 14 photos

33 NW Lakeside Drive, 

La Cygne, KS 66040

# $85,000

Bed

Bath

# -

Sq Ft

# 0.49

Acres (Lot)

# Land

Active

Listed by

Heather Brecht

Westland Realty Group, LLC.

816-694-1579

Last updated:

October 31, 2026, 07:05 PM

MLS#

Source:

MOKS HL

# About This Land

33 NW Lakeside Drive

Located just an hour south of Overland Park, this beautiful lake front property is located in the Tanglewood Lakes Community. Property is cleared for full enjoyment, with plenty of trees for shade and serenity. The lots already have electric hookups and parking that could accommodate two campers, plus a large storage shed, septic holding tank and a very nice dock. The property could make a great for site for your dream lake home or just be a peaceful camping getaway. Sellers will leave camper at no cost or have it hauled away.

# Land Facts

Description/Design:

Land

Lot Size (Acres)

0.49

MLS #:

Last Updated:

October 31, 2026, 07:05 PM

Added:

5 month(s) ago

Price:

$85,000</content>
</result>
---


### Turn 47 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Will Alexander Road | MLS #4155226 | RE/MAX Louisiana](https://tonihouse.remax-louisiana.com/realestate/details/141760329/will-alexander-road-columbia-ms-39429)
2. [LOT HOWARDS LANE  LANCASTER, VA 22503](https://www.remax.com/va/lancaster/home-details/lot-howards-lane-lancaster-va-22503/17569622074667145369/M00000632/113408)
3. [8880 Handicare St, Pensacola, FL 32514 - MLS 1003194 - Coldwell Banker](https://www.coldwellbankerhomes.com/fl/pensacola/8880-handicare-st/pid_71392246/)
4. [12 Bud Elliot Subdivision, Purvis, MS 39475 — USDA Eligible](https://usdaproperties.com/property/ms/39475/7579123511/)
5. [127 Parker Cv, Byhalia, MS 38611 — USDA Eligible](https://usdaproperties.com/property/ms/38611/7675253747/)

Synthesis:
Best matches: Will Alexander Road, Columbia, MS—2.23 acres, $20,500, active, no HOA, approved septic site, electricity at road [1]. Lot Howards Lane, Lancaster, VA—10.5 acres, active, no HOA, installed three-bedroom septic system [2]. 8880 Handicare St, Pensacola, FL—0.44 acres, $45,000, active, no HOA, electric and septic tank [3]. 12 Bud Elliot Subdivision, Purvis, MS—2.8 acres, $40,000, active, existing septic and electricity [4].

Highlights:
<result id="1">
<title>Will Alexander Road | MLS #4155226 | RE/MAX Louisiana</title>
<url>https://tonihouse.remax-louisiana.com/realestate/details/141760329/will-alexander-road-columbia-ms-39429</url>
<content>Will Alexander

...

Price Reduced

- Photo1
- Photo2
- Photo3
- Photo4
- Photo5
- Photo6
- Photo7
- Photo8
- Photo9
- Photo10
- Photo11
- Photo12

Listing provided courtesy of Sell Your Home Services, LLC. MLS# 4155226

$20,500

- 2.23 acres

Will Alexander Road Columbia, MS 39429

Vacant Land

Active 

- Virtual Tour

Virtual Tour
- Photo Gallery

Images
- Share

Share

- 110 days on site
- 38 views

2.23 wooded acres just outside Columbia with no zoning, no HOA and no recorded restrictions, and the septic site already approved. Seller notes the perc test passed, and the Mississippi State Department of Health approved the lot for a conventional septic system in May 2026, sized for a standard home at 400 gallons a day and good through May 2028. Stick-built, manufactured and modular homes all appear to be allowed, with no minimum size, no height limit and no setbacks on file. RVs and camping appear to be allowed, so you can live on the land in an RV while you build. The lot is roughly rectangular, about 426 by 223 feet, wooded, with no structures. Access is Midway Lane, a dirt road on the Marion County road registry since 2000 that runs off Will Alexander Rd to the property, and a full title search confirmed it. Records show an old septic tank from years back that could not be found when seller looked, so plan on the new conventional system the site is already approved for. Hub Water Association supplies water in the area, Pearl River Valley Electric power is at the road, and propane and private trash serve the area. No flood zone, no wetlands, no back taxes or liens, and taxes of about $79 a year. Columbia, the county seat with supercenter and groceries, is about 20 minutes, Lake Bill Waller about 20, and Hattiesburg under an hour.

- Property Type

Land
- Lot

2.23 acres

#### Association/HOA

- Association: No

...

#### Business Information

- Current Use: Residential,Vacant

...

- Property Sub Type: Acreage (10 acres or less)

...

#### General Information

- Farm Land Area Units: Square Feet
- Road Frontage Type: Other
- Sewer: Septic Needed
- Utilities: Electricity Available

...

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 10/23/2026 Source: MLS United | Price Reduction | $20,500 -2.4% | |
| 9/14/2026 Source: MLS United | Price Reduction | $21,000 -2.3% | |
| 7/9/2026 Source: MLS United | Added to Database | July 09, 2026 | |</content>
</result>

<result id="2">
<title>LOT HOWARDS LANE  LANCASTER, VA 22503</title>
<url>https://www.remax.com/va/lancaster/home-details/lot-howards-lane-lancaster-va-22503/17569622074667145369/M00000632/113408</url>
<content>lOT HOWARDS LANE, LANCASTER, VA 22503 Vacant Land For Sale | MLS# 113408 | RE/MAX

Back to search

LOT HOWARDS LANE

- 22503
- LANCASTER
- VA
- Home

10

Listed By Bragg & Company, Kelly Antonio & Alice Riviere8044352299

Enjoy long views of Greenvale Creek from this 10.5 acre parcel with three bedroom septic system already installed. No HOA and no restrictions. Greenvale Creek is minutes to the Rappahannock River and a short boat ride to the Chesapeake Bay. If you are looking for land where trees and wildlife are your only neighbors, then this is the place for you! Add a dock and enjoy life on the water. Or, if future investment is desired, this property can be subdivided. Located in a county where taxes are low, just minutes from Greenvale Marina and a short drive to the towns of Kilmarnock, Irvington and White Stone. This property is under 3 hours from DC and under 2 hours from Richmond. This is a great opportunity to GET RURAL! Property is easy to walk. Owners have cleared a trail through the property to the water.

...

## Details for LOT HOWARDS LANE

Built in 0

164 Days on website

10.5 acres lot

### Building And Construction

Property Sub Type

Land

Property Type

Land

### Exterior And Lot

Lot Features

10-19.9 Acres

Lot Size Acres

10.5

Lot Size Square Feet

457380

Lot Size Units

Acres

Waterfront Features

River/creek Front

### Area And Schools

City

Lancaster

County Or Parish

Lancaster

Subdivision Name

None

### Financial Info

Tax Annual Amount

$248</content>
</result>

<result id="3">
<title>8880 Handicare St, Pensacola, FL 32514 - MLS 1003194 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/fl/pensacola/8880-handicare-st/pid_71392246/</url>
<content>8880 Handicare St, Pensacola, FL 32514 - MLS 1003194 - Coldwell Banker

# 8880 Handicare St Pensacola, FL 32514

View All Photos

 $45,000 

- For Sale
- Active
- Vacant Land
- 0.44 Acres

- 8 Photos
- Map & Location
- Street View

Bring your plans to this versatile 0.44-acre homesite in Pensacola! Zoned High Density Mixed Use (HDMU), the property allows a variety of potential uses, including single-family and manufactured homes, subject to Escambia County requirements. The mostly cleared lot offers mature oak trees, plenty of usable space, and a head start from its previous use as a mobile home site. Water and electrical taps are available, and a septic system is believed to remain on the property. Whether you're looking for a homesite, a location for a new manufactured home, or a property with additional possibilities under HDMU zoning, this lot is worth a look. Located at the end of an unpaved portion of Handicare Street, the property offers a tucked-away setting while remaining convenient to Pensacola amenities. **Owner financing may be available with acceptable terms.** Buyer to verify zoning, permitted uses, utilities, septic condition, access, measurements, and all information important to the buyer.

...

### General

- Price: $45,000
- Status: Active
- Type: Vacant Land
- Source: Emerald_Coast
- MLS ID: 1003194
- Updated: 9/22/2026
- Added to Site: 177 day(s) ago

...

Turn North onto Handicare St and continue across Washburn/Vickie St onto the unpaved portion of Handicare. The property is located at the very end of the road within the gated area.

...

### Utilities

- Sewer: Septic Tank
- Utility Description: Electric, Public Water

...

- Construction: Other N/A
- Exterior Const.: Other N/A

### Lot Features

- Lot Size (Acres): 0.44
- Lot Size (Sq. Ft.): 19,166.4
- Lot Dimensions: Appro x . dims: 119â€™ x 165â€™ x 113â€™ x 161â€™
- Lot Features: Cleared, Dead End
- Zoning: Commercial, Mobile Home, Resid Single Family

...

8880 Handicare Street, Pensacola, FL 32514 (MLS# 1003194) is a Vacant Land property with a lot size of 0.44 acres. 8880 Handicare Street is currently listed for $45,000 and was received on May 15, 2026. Want to learn more about 8880 Handicare Street? Do you have questions about finding other Vacant Land real estate for sale in Pensacola? You can browse all Pensacola real estate or contact a Coldwell Banker agent to request more information.</content>
</result>

<result id="4">
<title>12 Bud Elliot Subdivision, Purvis, MS 39475 — USDA Eligible</title>
<url>https://usdaproperties.com/property/ms/39475/7579123511/</url>
<content>12 Bud Elliot Subdivision, Purvis, MS 39475 — USDA Eligible

# 12 Bud Elliot Subdivision

Purvis, MS 39475

 

$40,000

12 Bud Elliot Subdivision, Purvis, MS

✓ USDA Eligible$0 down payment may be available

📅 Listed 2026-10-10

## Why USDA?

- $0 down payment
- Competitive interest rates
- Low & no-PMI programs
- Flexible credit options

## About This Property

Looking for the perfect place to make your own? This beautiful 2.8-acre property in Purvis, Mississippi, offers a peaceful country setting with room to bring your vision to life! Imagine spending your afternoons fishing in your very own stocked pond, relaxing by the water, or simply enjoying the outdoors! Some of the groundwork is already in place! A driveway with culvert provides access to the property, electricity has been run to the property, and community water is connected. There is also an existing septic system that was reportedly installed in 2006 and used for approximately one year. Whether you're dreaming of building a home, creating a weekend getaway, or finding a little piece of the countryside to call your own, this property offers so many possibilities! An older mobile home remains on the property and will require removal. Structures are unsafe to enter. DO NOT ENTER either structure. Buyer to verify permitted uses and the condition and usability of existing utilities and septic system.

## Price analysis

Asking price$40,000 ▼ $70,000 63.6% below the average estimate Avg. estimated value$110,000

...

## Property Details

Type
: Land
Lot size
: 2.80 acre lot
Annual tax
: $27
ZIP code
: 39475

Features

### Land Info

- Lot Size Acres: 2.8
- Lot Size Dimensions: 121,968 SQ FT
- Lot Size Square Feet: 87120

### Other Property Info

- Annual Tax Amount: 27
- Source Listing Status: Active
- County: Lamar
- Current Use: Res Single Family
- Tax Year: 2025
- Source Property Type: Land
- Area: Purvis
- MLS Area Minor: Purvis
- Source Neighborhood: Bud Elliot
- Subdivision: Bud Elliot
- Township: 2N
- Property Subtype: Residential Land

### Utilities

- Electric: PRVEPA (Purvis)
- Water Source: City of Purvis</content>
</result>

<result id="5">
<title>127 Parker Cv, Byhalia, MS 38611 — USDA Eligible</title>
<url>https://usdaproperties.com/property/ms/38611/7675253747/</url>
<content>127 Parker Cv, Byhalia, MS 38611 — USDA Eligible

# 127 Parker Cv

Byhalia, MS 38611

 

$40,000

127 Parker Cv, Byhalia, MS

✓ USDA Eligible$0 down payment may be available

📅 Listed 2026-04-22

## Why USDA?

- $0 down payment
- Competitive interest rates
- Low & no-PMI programs
- Flexible credit options

## About This Property

Private lot at the end of the road. Lot is already set up with driveway, well and septic. Pad is leveled and able to place mobile home on lot.

...

Asking price$40,000 ▼ $377 0.9% below the average estimate Avg. estimated value$40,377

...

## Property Details

Type
: Land
Lot size
: 1.50 acre lot
Annual tax
: $205
ZIP code
: 38611

Features

### Waterfront and Water Access

- Creek

### Land Info

- Irregular Lot
- Rolling Slope
- Lot Description: Irregular Lot, Rolling Slope
- Lot Size Acres: 1.5
- Number of Lots: 1
- Lot Size Square Feet: 65340

### Manufactured and Mobile Info

- Mobile Allowed: Yes

### Exterior and Lot Features

- Road Surface Type: Gravel, Paved

### Homeowners Association

- Association: Yes

### Other Property Info

- Annual Tax Amount: 150
- Source Listing Status: Active
- County: Marshall
- Current Use: Manufactured Home, Residential, Vacant
- Tax Year: 2025
- Source Property Type: Land
- Possible Use: Mobile Home, Residential
- Source Neighborhood: Metes And Bounds
- Parcel Number: 192-10-00900
- Subdivision: Metes And Bounds
- Property Subtype: Acreage (10 acres or less)

### Utilities

- Sewer: Septic Tank
- Electricity Available
- Water Available
- Propane Available
- Water Source: Well, Private</content>
</result>
---


### Turn 48 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [2706  Birchview Alger, MI 48610 - $74,900](https://ladylakes.com/listings/single.php?view=50221511)
2. [10846 N Bingham Avenue, Lilley Twp, MI 49309 Other for Sale - realestate.com.au](https://www.realestate.com.au/international/us/10846-n-bingham-avenue-lilley-twp-mi-110110295930/)
3. [5380 E Valley Rd, Alfred Station, NY 14803 — USDA Eligible](https://usdaproperties.com/property/ny/14803/3038797490/)
4. [8804 Becker Road Springwater NY 14572  |  MLS #S1689467](https://canaanrealtyny.com/ny/springwater/8804-becker-road/)
5. [River Road, Manistique, MI 49854 | MLS #50208918](https://www.compass.com/homedetails/River-Rd-Manistique-MI-49854/28KM2O_pid/)

Synthesis:
Best matches: 2706 Birchview, Alger, MI—0.66 acres, $74,900, active, electric, well, septic, no HOA [1]. 10846 N Bingham Ave, Lilley Twp, MI—about 0.21 acres, $26,000, active, well, septic, electric [2]. 5380 E Valley Rd, Alfred Station, NY—0.90 acres, $39,900, active, well, septic, electric, no HOA [3]. 8804 Becker Rd, Springwater, NY—1.4 acres, $56,900, active, electric and septic holding tank [4].

Highlights:
<result id="1">
<title>2706  Birchview Alger, MI 48610 - $74,900</title>
<url>https://ladylakes.com/listings/single.php?view=50221511</url>
<content>2706 Birchview Alger, MI 48610 - $74,900

##### 2706 Birchview Alger, MI 48610

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

#### Price $74,900 

Beds: 0 Baths: 0 

Year Built: TTL Sq Ft: 

School Dist. West Branch - Rose City Area Sch Type: VACANT LAND 

 Status: Active 

#### Property Features

Acres 0.66 Lot Size 177x205x282 

 Lake/River Yes 

#### Remarks

 Come check out this vacant land on the Tittabawassee River! This property is tucked away off the beaten path for some really nice privacy. There is electric, well and septic already on this property. Making it a perfect place to build a nice cabin or your dream home on the water. There are 2 sheds on the property already that will stay with the property. This property would also make a great camping spot for you and your family and friends to enjoy this year! Don't miss this opportunity to own your little slice of Up North tranquility today. Located about 2 1/2 hours from Metro Detroit. For more information regarding the Four Lakes Task Force assessments please visit www.four-lakes-taskforce-mi.com</content>
</result>

<result id="2">
<title>10846 N Bingham Avenue, Lilley Twp, MI 49309 Other for Sale - realestate.com.au</title>
<url>https://www.realestate.com.au/international/us/10846-n-bingham-avenue-lilley-twp-mi-110110295930/</url>
<content>10846 N Bingham Avenue, Lilley Twp, MI 49309 Other for Sale - realestate.com.au

# 10846 N Bingham Avenue, Lilley Twp, MI 49309

Other

AUD $37,826

USD $26,000

Published on: 23 Sep 2026 Last updated on: 04 Nov 2026

- 10

### Vacant Land, Lilley Twp, MI

10846 N Bingham Avenue, Lilley Twp, MI 49309

```
Build, camp, or enjoy your own private getaway on this beautiful parcel in Bitely! The property offers a well and septic system already in place, along with electric service, providing a great head start for future use. A trailer on the property is included with the sale, offering additional convenience or potential recreational use. Located directly across from a small lake, this property provides a peaceful setting with easy access to outdoor recreation. Don't miss this opportunity to own an affordable piece of West Michigan!
```

## Property Details

### Basic Info

Property Type Other

Listing Status Active

Land Size 930.78 m 2 

County Newaygo

Parcel ID 0227160005

Provider Realcomp Limited II

Brokerage Office Name Keller Williams Realty Macomb-St. Clair Market Center

Brokerage Office Phone (586) 949-0200

Neighbourhoods Lilley Twp

Address 10846 N Bingham Avenue, Lilley Twp, MI 49309

Kenneth Presock III</content>
</result>

<result id="3">
<title>5380 E Valley Rd, Alfred Station, NY 14803 — USDA Eligible</title>
<url>https://usdaproperties.com/property/ny/14803/3038797490/</url>
<content>5380 E Valley Rd, Alfred Station, NY 14803 — USDA Eligible

# 5380 E Valley Rd

Alfred Station, NY 14803

 

$39,900

5380 E Valley Rd, Alfred Station, NY

✓ USDA Eligible$0 down payment may be available

📅 Listed 2026-09-18

## About This Property

*** CALL 94I-928-824I *** PRIVATE PRE-DEVELOPED BUILDING LOT WITH DISTANT MOUNTAIN VIEWS! Tucked away on a beautiful, quiet country dirt road surrounded by excellent neighboring homes, this just shy of 1 acre Allegany County gem is ready for your vision! Text or call Margo at 94I-928-824I with ALL questions or showing requests. THE ULTIMATE HEAD START: Skip the massive development costs. This lot features a well, septic and electric on-site, a solid detached garage, and a separate small cabin structure perfect for a workshop. The back area of the lot opens up to peaceful, distant mountain views. The property currently features an older single-wide mobile home with addition that is filled with debris and will require clean-up or removal by the buyer. TERMS: Property was acquired via a county tax foreclosure sale and is sold strictly AS-IS via Quitclaim Deed. CASH BUYERS ONLY. No title insurance or warranties provided.

## Price analysis

Asking price$39,900 ▼ $59,390 59.8% below the average estimate Avg. estimated value$99,290

...

► View virtual tour 

## Property Details

Type
: Land
Lot size
: 0.90 acre lot
Annual tax
: $1,715
ZIP code
: 14803

Features

### Land Info

- Land Lease: No
- Lot Size Acres: 0.9
- Lot Size Square Feet: 39204

### Home Features

- View: Mountain(s)

### Homeowners Association

- Association: No
- Calculated Total Monthly Association Fees: 0
- Senior Community: No

### Other Property Info

- Annual Tax Amount: 2623
- Source Listing Status: Active
- County: Allegany
- Source Property Type: Land
- Parcel Number: 000000-178.000-0001-002.000
- Township: ALFRED
- Property Subtype: land

### Building and Construction

- Total Square Feet Living: 0
- Year Built: 0
- Levels or Stories: 0

### Utilities

- Sewer: Septic Tank

Nearby schools 2</content>
</result>

<result id="4">
<title>8804 Becker Road Springwater NY 14572  |  MLS #S1689467</title>
<url>https://canaanrealtyny.com/ny/springwater/8804-becker-road/</url>
<content>8804 Becker Road Springwater NY 14572 | MLS #S1689467

# 8804 Becker Road Springwater NY 14572 | MLS #S1689467

8804 Becker Road

Springwater, NY, 14572

$56,900

 Beds

0 Baths

0 SqFt

1.4 Acres

Discover your own private getaway with this 1.4-acre wooded recreational property in Springwater NY in the Finger Lakes region. With year-round access from a town-maintained paved road and major improvements already in place, this property is ideal for a hunting camp, weekend retreat, RV base, tiny home project, or future cabin getaway. Unlike many vacant land listings, this property comes equipped with valuable infrastructure including a drilled well, active electric service, septic holding tank, 30-amp RV hookup, and Level 2 EV charger. A rustic 10 x 14 cabin with loft and deck provides a comfortable place to relax, while a separate 10 x 10 storage shed offers additional space for equipment and outdoor gear. Additional features include a 100-amp electric service, gravel driveway off from a fully-maintained and paved road, solar-powered electric gate with remotes, fire pit area, Spectrum internet availability, and plenty of mature timber throughout the property. A survey map is included, and the existing septic setup provides a strong foundation for future improvements. Located near state land for convenient access to hunting, fishing, boating, hiking, skiing, and year-round recreation in the Finger Lakes region. Popular nearby attractions include Canandaigua Lake, Hemlock Lake, Canadice Lake, Conesus Lake, Bristol Mountain, Swain Resort, and Hunt Hollow. Whether you’re searching for Finger Lakes land for sale, a New York hunting property, a cabin retreat, or an RV-ready recreational property, this unique offering delivers privacy, convenience, and exceptional value in one of Upstate New York’s most desirable outdoor destinations. All oil, gas, mineral and timber rights transfer.

### Property Details

Price: $56,900

Status: Active

Beds: 0

Baths: 0

Type: Land

Subtype: Cabin

Neighborhood: springwater244800

Listed Date: Jun 10, 2026

Lot Size: 1 acres

Wooded Springwater-244800 Springwater244800 Wayland-cohocton

8804 Becker Road

Springwater, NY</content>
</result>

<result id="5">
<title>River Road, Manistique, MI 49854 | MLS #50208918</title>
<url>https://www.compass.com/homedetails/River-Rd-Manistique-MI-49854/28KM2O_pid/</url>
<content>River Road, Manistique, MI 49854 | MLS #50208918

Active

$105,000

145,054 Lot Size 3.33 Acres

# River Road, Manistique, MI 49854

View listing location on map

home_work Land Property Type

resize 3.33 acres Lot Size

## Description

This 3.33 acre parcel is situated in the heart of the beautiful Upper Peninsula, and features all of the infrastructure to get a major jump start on your dream home! A septic system and drain field, well for water, and electricity is already installed on site and ready to go. In addition, concrete foundation work was already done for a manufactured/mobile home to be brought in. Also on the property is an impressive 38x28 garage with a 9 foot door + 11 foot walls, and a 16x38 lean-to off the north... This 3.33 acre parcel is situated in the heart of the beautiful Upper Peninsula, and features all of the infrastructure to get a major jump start on your dream home! A septic system and drain field, well for water, and electricity is already installed on site and ready to go. In addition, concrete foundation work was already done for a manufactured/mobile home to be brought in. Also on the property is an impressive 38x28 garage with a 9 foot door + 11 foot walls, and a 16x38 lean-to off the north side for additional storage. Skip the prep work and jump straight to the fun part, designing your future home!

134 days on Market

- Listed by: TRAVIS WOOD 906.450.5080 traviswoodrealtor@gmail.com • GROVER REAL ESTATE

Last updated: 07/17/2026 02:32 PM • Source: MiRealSource, MLS#: 50208918

## Location

Listing Courtesy of GROVER REAL ESTATE

Property Taxes

$88

HOA Dues

### Property Details

- Taxes: $1,055 / year
- MLS Type: Land
- County: Schoolcraft County
- Architectural Style: Vacant Land
- Has Waterfront: No
- Zoning Description: Residential

### Building Information

- Lot Size: 3.33 AC

### Summary

Location and General Information

- Directions: To get there from downtown Manistique, generally take US-2 West, turn onto W River Rd, follow for approx 3.4/4 miles until you reach the property at the left hand side of the road. Watch for real estate sign.
- MLS Area Major: Manistique Twp (77008)

Taxes and HOA

- Association: No
- Parcel Number: 005-127-026-60

- Tax Annual Amount: $1,054.58

Parking

- Parking Features: Garage

Lot Information

- Frontage Length: 280.0
- Lot Features: Wooded

- Lot Size Acres: 3.33
- Road Responsibility: Public Maintained Road
- Road Surface Type: Paved

Property and Assessments

- Property Type: Land

Building Features

- Other Structures: Garage(s)

Utilities

- Sewer: Septic Tank
- Utilities: Electricity Connected, Phone Available

- Water Source: Well

## Property History for River Road

| Date | Event & Source | Price | Appreciation |
| --- | --- | --- | --- |
| Jul 17, 2026 | Price Change MiRealSource #50208918 | $105,000 | — |
| May 26, 2026 | Listed (Active) MiRealSource #50208918 | $115,000 | — |

...

River Road is a 3.33 ac of land for sale in Manistique, MI 49854. This property was listed for sale on May 26, 2026 by GROVER REAL ESTATE, it's currently listed at $105,000. This listing's school district is Manistique Area Schools. Nearby schools include Emerald Elementary School, Manistique Middle And High School and Manistique Alternative Ed Center. River Road is a 0-bed, 0-bath 3.33 ac of land on a 145,054 sq. ft. / 3.33 acres lot.</content>
</result>
---


### Turn 49 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [186 Stillwater Road, Freeport Property Listing: MLS® #1010743](https://www.destinrealestatesales.com/listing/1010743-186-stillwater-road-freeport-fl-32439/)
2. [9605 Vía Segundo, Silver Springs, NV 89429 - MLS 250051198 - Coldwell Banker](https://www.coldwellbankerhomes.com/nv/silver-springs/9605-v-a-segundo/pid_65772008/)
3. [Waterfront Bank Owned Land](https://search.distressedpropertyexpert.net/i/Waterfront_Bank_Owned_Land)
4. [0 Stewart Lake Rd, Chipley, FL 32428 - MLS B26049683 - Coldwell Banker](https://www.coldwellbankerhomes.com/fl/chipley/0-stewart-lake-rd/pid_72371782/)
5. [Government Auction](https://governmentauction.placebids.net/auctions/1810286/catalog_print)

Synthesis:
Best matches: 186 Stillwater Rd, Freeport, FL—bank-owned, active, 0.39 acres, $140,000, no HOA, electric, septic, and city water. [1] 9605 Vía Segundo, Silver Springs, NV—active, 4.61 acres, $129,500, electric and septic, but not identified as bank-owned. [2] Lot 37 Holly Lake Ct, DeFuniak Springs, FL—bank-owned, active, 0.78 acres, $95,000, electric and water; septic required. [3]

Highlights:
<result id="1">
<title>186 Stillwater Road, Freeport Property Listing: MLS® #1010743</title>
<url>https://www.destinrealestatesales.com/listing/1010743-186-stillwater-road-freeport-fl-32439/</url>
<content># 186 Stillwater Road, Freeport 

## $140,000

 Photo Gallery 

0 Bed

0 Bath

.39 Acre

0 Garage

Don't miss this rare canal-front opportunity featuring 70 feet of waterfront with direct access to Choctawhatchee Bay! Situated high and dry in Flood Zone X with no HOA, this property offers exceptional flexibility to build your waterfront retreat or bring your RV and start enjoying the coastal lifestyle. The property features a paved driveway, underground city water and electric, and a large septic system, with public sewer. Boaters will love being approximately 1.5 miles from the public boat ramp, while the beautiful beaches of the Emerald Coast are only about 20 minutes away. The existing mobile home is considered to have no value and will require removal, leaving you with a blank slate to create your vision. Waterfront. No HOA. Bay access. Flood Zone X. Opportunities like this are increasingly hard to find. Affordable waterfront living with incredible potential--priced to sell!

Essential Information

MLS® # 1010743 Price$140,000 Acres 0.39 Type Land Sub-Type Unimproved Land Status Active

Community Information

Address 186 Stillwater Road Area 20 - Freeport Subdivision MAGNOLIA BAY City Freeport County Walton State FL Zip Code 32439

Amenities

View Canal Is Waterfront Yes Waterfront Canal Access

Utilities

Electric, Phone, Public Water, Septic Tank, Sewer Available, TV Cable, Underground

Lot Description

Cleared, Within 1/2 Mile to Water, RV Lot

School Information

Elementary Freeport Middle Freeport High Freeport

Additional Information

Zoning Resid Single Family RE / Bank Owned Yes

Crystal Ball Legacy Real Estate LLC</content>
</result>

<result id="2">
<title>9605 Vía Segundo, Silver Springs, NV 89429 - MLS 250051198 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/nv/silver-springs/9605-v-a-segundo/pid_65772008/</url>
<content># 9605 VÃ­a Segundo Silver Springs, NV 89429

View All Photos

 $129,500 

- For Sale
- Active
- Lots/Land
- 4.61 Acres

A Diamond in the Rough near Carson River with Infrastructure Ready to Go! This unique opportunity features a fully completed well, solar power, electrical, and septic system-saving you time and money from the start. The property includes several outbuildings, currently used for storage, considered personal property. Ford F350 Diesel 7.3 4WD Crew Cab Long Bed, Dump trailer, along with additional personal property included at no added value or warranty. Exclusion list will be provided . The seller is open to a flexible transition and will leave the property "as is" As an added bonus, a backhoe is included with the sale at no additional cost or warranty. Whether you're looking to build, homestead, or invest, this property offers an exceptional head start with major systems already in place. This property is ideal to use while building your dream home or use it for a recreational escape

### General

- Price: $129,500
- Taxes: $108
- Status: Active
- Type: Lots/Land
- Source: 2502
- MLS ID: 250051198
- Updated: 8/20/2026
- Added to Site: 509 day(s) ago

...

### Utilities

- Sewer: Septic Tank
- Water: Well
- Well: Yes
- Utility Description: Electricity Available, Natural Gas Not Available, Cellular Coverage

...

- Property View: Desert, Mountain(s), Rural
- Mountain views: Yes
- Lot Size (Acres): 4.61
- Lot Size (Sq. Ft.): 200,811.6
- Lot Size Source: Assessor
- Frontage: County Road
- Street/Road Desc.: Gravel, Dirt
- Road Maintenance: Public Maintained Road
- Lot Features: Level, Other, Corners Marked
- Development Status: Other
- Zoning: RR3T
- Fencing (Description): None

...

### Financial Considerations

- Tax Amount: $108.89
- Terms: Cash, Conventional, Owner May Carry 2nd

...

- APN: 017-543-03

Listed by LPT Realty, LLC, Jennifer Colley (775) 420-7147

— 9605 VÃ­a Segundo —

- Jennifer Colley

LPT Realty, LLC</content>
</result>

<result id="3">
<title>Waterfront Bank Owned Land</title>
<url>https://search.distressedpropertyexpert.net/i/Waterfront_Bank_Owned_Land</url>
<content>## Waterfront Bank Owned Land

Searches all bank owned and foreclosed waterfront land including: gulf front, bay front, bayou, canal, creek, harbor, intracoastal, lagoon, lake and etc.

 View Photo Gallery (19) 

 Lot 37 Holly Lake Ct, DeFuniak Springs, Florida FL 32433 Price $95,000 Listing ID: 996637 

 Status: Active SqFt: 33,976 Acres: 0.78 Subdivision: Lot 37 Seacoast Estates 

Great water view lot on .78 acres...all buildable with no known wetlands. Electric is available, water is available. Will require septic. Internet is also...

Hopo Zoning: r0147203371

 Lot 3 Rodney Drive, Freeport, Florida FL 32439 Price $239,500 Listing ID: 962345 

 Status: Active SqFt: 28,749 Acres: 0.66 Subdivision: LAIRDS 2ND ADDN 

**Prime Canal-Front Lot - Perfect for Your Dream Home**Nestled along a 75-foot canal front with direct access to Mallet Bayou and the bay, this .66-acre lot...</content>
</result>

<result id="4">
<title>0 Stewart Lake Rd, Chipley, FL 32428 - MLS B26049683 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/fl/chipley/0-stewart-lake-rd/pid_72371782/</url>
<content># 0 Stewart Lake Rd Chipley, FL 32428

 $29,000 

- For Sale
- Active
- Lots/Land
- 1.01 Acres

Seize the opportunity to own this pristine 1.01-acre wooded lot in a non-HOA community in Chipley. This high-and-dry land, zoned RL for Residential, opens the door to countless off-the-grid building possibilities. Enjoy direct road access via a county-maintained dirt road, making it easy to develop your dream home or getaway retreat. Imagine building a charming single-family home, a mobile home, a cozy tiny home, or a lucrative short-term vacation rental. You can even bring in a mobile home! Please note that some RV restrictions apply; please review the attached documents for details. Well and septic systems are required. Power poles on the road; lines would need to be run, or an alternative power source used, which will add to the property's self-sufficient charm. Situated only an hour from the vibrant cities of Destin and Panama City Beach, this location offers the best of both worlds' peaceful seclusion and urban conveniences. Plus, you'll be just minutes away from exciting attractions, including Cypress Springs and Morrison Springs County Park. Don't miss out on this incredible opportunity to create your own slice of paradise!

...

### General

- Price: $29,000
- Taxes: $186 (2025)
- Status: Active
- Type: Lots/Land
- Source: Regional
- MLS ID: B26049683
- Updated: 9/2/2026
- Added to Site: 122 day(s) ago

### Location

- County: Washington
- Subdivision: UNREC SUBDV 
- Direction Faces: Southeast

### Community

- Community Name: 5940 - Other Florida County

### Utilities

- Sewer: Septic Tank
- Water: Well
- Well: Yes
- Utility Description: Electricity Available

### Structural Information

- Current Bldg. Use: Manufactured Home, Other, Single Family

### Lot Features

- Lot Size (Acres): 1.01
- Lot Size (Sq. Ft.): 44,100
- Frontage: County Road, Dirt
- Lot Features: 1-2 Acres, Other
- Development Status: Raw Land
- Trees/Vegetation: Other, Pine
- Zoning: RL

...

- Legal Description: Lot C 27, C 28 Unrec Subdv As Desc In

...

- Property ID: 44140215

Listed by Bink Realty, LLC

### Listing agent

Meet the Listing agent

— 0 Stewart Lake Rd —

- Bink Realty, LLC</content>
</result>

<result id="5">
<title>Government Auction</title>
<url>https://governmentauction.placebids.net/auctions/1810286/catalog_print</url>
<content>#1

Wyoming Sweetwater County 40 Acre Parcel South of Wamsutter! Great Area Booming with Investment and Next to BLM Land! Low Monthly Payments!

 Gov. File# L-30066: 40 Acres in Sweetwater County, Wyoming Legal Description: T18N R94W Sec 21 SW4 SW4 of the 6th PM

This Wyoming property is located in Sweetwater County with a lot of gas and oil exploration in the area. It features direct dirt road access and is located in a raw and undeveloped zoned for agricultural use. This land is for investment with possibilities of natural resources located in Wyoming. This property's southern boundary opens up to 640 acres of BLM Land. It's western boundary opens up to another 640 acres of BLM Land! That 1280 Acres in total, a rare find! This land is located south of interstate highway i80 and has various types of dirt road access. Wyoming recreation, off grid living, and camping uses. 

Your winning bid is for the down payment on the property and then is subtracted from the price of $22,481 you then make monthly installment payments of $289/month at the interest rate of 8% APR. There is a Buyer’s Premium of 17.5% on only your down payment amount and a low $249 closing cost. There are no prepayment penalties so you can pay the property off at any time which allows you to save on any future interest expense.

GPS Coordinates: 41.51563, -108.00562 

Some images may be of the general area and not of the actual property. Asset Type: Wyoming Bid & Assume

...

#4

14 Acres near Montello with Open Views in Elko County, Nevada

#### Pricing Details

- Down Payment: Winning bid amount (subtracted from total price)
- Monthly Payment: $489
- Owner Financing: Owner financing with no credit check!
- Buyers Premium: 17.5% (only applies to the Bid/Down Payment amount)
- Parcel ID Number: 010-81F-008

#### Location Coordinates

Coordinates are provided to view the actual property and surrounding area

GPS: 41.322142, -114.0745 View in Google Maps

Click to view full property details

#### Property Highlights

- More than fourteen acres gives this parcel a true open range feel in northeastern Nevada.
- The broad basin setting near Montello is ideal for buyers who value quiet, distance, and big sky country.
- This acreage works well for recreation, a remote retreat idea, or a long horizon land hold.

#### Additional Pricing Details

- Closing Cost: $249
- Price: $38,794
- Interest Rate: 8% APR
- Loan Term: approximately 114 months
- Prepayment: There are no prepayment penalties, the balance can be paid off or down at anytime allowing you to save on future interest expense.
- Taxes: $3.00 per month ($36 per year)
- HOA/POA: $0.00 per month ($0 per year)

...

#### Utilities

- Water: Water is typically handled by well, hauled delivery, or a cistern in this kind of rural area.
- Electric: Electric service should be verified based on the parcel's exact location and the cost to extend service, so many buyers consider solar or generator power in this type of rural setting.
- Internet: Starlink is a practical internet option for remote land in this area. Click Here with provider.
- Sewer: Sewer would typically be by private septic system, subject to county or local approval.
- Gas: Propane or another private tank setup is the typical gas solution in this setting.</content>
</result>
---

Title: Government Auction
URL: https://governmentauction.placebids.net/auctions/1810286/catalog_print
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\342eb227-80dd-47ad-add4-46ff6421fc92.txt
Size: 52.8 KB, 810 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---


### Turn 50 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [12543 Night Owl Drive, Bonanza, OR 97623 | MLS ID 220203783 - Fisher-Nicholson Realty LLC](https://www.fnrhomes.com/p/12543-Night-Owl-Drive-Bonanza-OR-97623/dmgid_178904225)
2. [147 W High Country Drive, Tonasket, WA 98855 | MLS 2572715 | Listing Information | Van Dorm Realty, Inc.](https://www.vandorm.com/homes-for-sale/147-W-High-Country-Drive-Tonasket-WA-98855-437980726)
3. [6391 SE BERETTA WAY  PRINEVILLE, OR 97754](https://www.remax.com/or/prineville/home-details/6391-se-beretta-way-prineville-or-97754/6150067834290991421/M00000530/220202914)
4. [17242 PHILADELPHIA RD., TWAIN HARTE, CA 95383](https://ryanschellerrealty.com/homes-for-sale-details/17242-PHILADELPHIA-RD-TWAIN-HARTE-CA-95383/20241319/2/)
5. [Secluded Oregon Mountain Cabin on 1 Acre – FSBO $70K - Old Houses Under $100K](https://www.oldhousesunder100k.com/secluded-oregon-mountain-cabin-on-1-acre-fsbo-70k/)

Synthesis:
Best matches are 12543 Night Owl Dr, Bonanza, OR: active $60,000, 2.34 acres, septic-approved A-frame cabin, but propane/off-grid rather than electric [1]. 147 W High Country Dr, Tonasket, WA: active $250,000, custom-built cabin with septic and solar, but 20.38 acres [2]. 6391 SE Beretta Way, Prineville, OR: active cabin with electric and septic, but 1.86 acres [3]. No result fully meets every criterion.

Highlights:
<result id="1">
<title>12543 Night Owl Drive, Bonanza, OR 97623 | MLS ID 220203783 - Fisher-Nicholson Realty LLC</title>
<url>https://www.fnrhomes.com/p/12543-Night-Owl-Drive-Bonanza-OR-97623/dmgid_178904225</url>
<content>12543 Night Owl Drive, Bonanza, OR 97623 | MLS ID 220203783 - Fisher-Nicholson Realty LLC

# 12543 Night Owl Drive, Bonanza, OR 97623

 $60,000 

- 

 24 Total Photos [Click to View All] 

 Active 

 BEDS 1 BATHS SQUARE FEET 320 MLS# 220203783 

 STATUS Active PROPERTY TYPE Residential - Single Family SUBDIVISION Klamath Falls Forest Estates -Hwy 66 Unit -Plat No 1 

## Property Description

RETREAT ! cabin in the woods on 2.34 acres. Super cute A- frame. Propane heat, kitchenette with propane range.Enjoy the deck peace and quiet. The property is completely fenced, gated and has a storage shed. This property has septic approval.

## 12543 Night Owl Drive | MLS# 220203783

This single family home located at 12543 Night Owl Drive, Bonanza, OR 97623 is currently listed for sale with an asking price of $60,000. This property was built in 9999 and has 1 bedrooms with 320 sq. ft. Night Owl Drive is located in the Klamath Falls Forest Estates -Hwy 66 Unit -Plat No 1 subdivision. Search Klamath Falls Forest Estates -Hwy 66 Unit -Plat No 1 real estate on www.fnrhomes.com today.

## Property Features

Property Type: Residential - Single Family

Cooling: None

Fenced: Yes

Heating: Propane, Wall Furnace

Home Style: A-Frame

Lot Size: 2.34 Acres

Roof Type: Metal

Stories: 1.0

Taxes: $240

Year Built: 9999

## Feature Descriptions

Exterior: Frame Sewer: None Special View Info: Mountain(s)</content>
</result>

<result id="2">
<title>147 W High Country Drive, Tonasket, WA 98855 | MLS 2572715 | Listing Information | Van Dorm Realty, Inc.</title>
<url>https://www.vandorm.com/homes-for-sale/147-W-High-Country-Drive-Tonasket-WA-98855-437980726</url>
<content>FOR SALE $250,000 

# 147 W High Country Drive Tonasket, WA 98855 

 Single Family Residential 

 2 Beds 

 1 Baths 

 800 Sq. Ft. 

 20.38 Acre Lot

See All 22 Photos

 Courtesy: Hayden Outdoors LLC 

#### Description for 147 W High Country Drive Tonasket, WA 98855 

**Brand-New Turnkey Off-Grid Cabin!** This custom-built cabin is ready for comfortable off-grid living and comes fully equipped with a drilled well, septic system, solar power system, and water storage tank. The exterior features durable concrete siding and a metal roof. Inside, you'll find one bathroom with on-demand hot water, a well-appointed kitchen with a gas oven, and a cozy dining area. The main level also includes an office/bedroom, while the spacious upstairs room offers additional living or sleeping space. The property is nicely treed, providing privacy and a peaceful setting, with good access and an easy-to-find location. Conveniently located just 40 minutes from Tonasket, this is a great opportunity to enjoy a self-sufficient lifestyle without sacrificing comfort.

#### Property Details 

 MLS# 2572715 Property Type Single Family, Contemporary Bedrooms 2 County Okanogan Bathrooms 1 Full Year Built 2024 

 Lot Size 20.38 Acres 

 Water Well, Private Water Construction Cement Siding Sewer Septic Tank 

 Square Feet 800 sq. ft 

 Development Oroville New Construction / Resale 

School Information

 District Tonasket Elementary Tonasket Elem 

 Bathrooms 

 Full Baths: 1 Bathrooms Total: 1

...

Fireplaces
: 1. Wood Burning.

Energy
: Water Heater, Solar

Security
: Security Gate

...

Financial Considerations 

 Tax/Property ID 3630091009 Tax Amount $1,996 Tax Year 2026 

 Terms: Cash, Conventional, FHA, VA Loan 

Inclusions: Stove(s)/Range(s)</content>
</result>

<result id="3">
<title>6391 SE BERETTA WAY  PRINEVILLE, OR 97754</title>
<url>https://www.remax.com/or/prineville/home-details/6391-se-beretta-way-prineville-or-97754/6150067834290991421/M00000530/220202914</url>
<content>6391 SE BERETTA WAY, PRINEVILLE, OR 97754 | RE/MAX

Back to search

6391 SE BERETTA WAY

- 97754
- PRINEVILLE
- OR
- Home

16

Listed By Keller Williams Realty Central Oregon, Robert W Rahner

Amazing, Quiet 1.86 Acre Property with Views. Livable Cabin, 2 Bunkhouses, Gazebo with fire pit & Garage/shop. Additional sheds. 1000 gallon concrete septic tank in place with shared well. Nice Views, RV Parking Ready for an updated home or manufactured. Must See!

Read More

## Details for 6391 SE BERETTA WAY

Built in 1980

$273 / Sq Ft

None

Electric, Wood

10 Days on website

1.86 acres lot

### Interior

Appliances

Dryer, Microwave, Oven, Refrigerator, Washer, Water Heater

Bathrooms Full

1

Bathrooms Half

1

Bathrooms Total

2

Bedrooms Total

3

Fireplace Features

Wood Burning

Flooring

Carpet, Vinyl

Interior Features

Laminate Counters, Open Floorplan, Shower/tub Combo

Living Area

898 SqFt.

### Building And Construction

Property Sub Type

Single Family Residence

Property Type

Residential

Security Features

Smoke Detector(s)

Window Features

Aluminum Frames, Double Pane Windows, Vinyl Frames

Year Built

1980

### Exterior And Lot

Exterior Features

Fire Pit

Lot Size Acres

1.86

Lot Size Square Feet

81021.6

Lot Size Units

Acres

Parking Features

Detached, Driveway, Gravel, Rv Access/parking

Patio And Porch Features

Covered Deck, Rear Porch

### Utilities

Cooling

None

Heating

Electric, Wood

...

Tax Annual Amount

$992.55

Tax Year

2024</content>
</result>

<result id="4">
<title>17242 PHILADELPHIA RD., TWAIN HARTE, CA 95383</title>
<url>https://ryanschellerrealty.com/homes-for-sale-details/17242-PHILADELPHIA-RD-TWAIN-HARTE-CA-95383/20241319/2/</url>
<content>17242 PHILADELPHIA RD., TWAIN HARTE, CA 95383

 209.743.5744 (+1.209.743.5744) 

# 17242 PHILADELPHIA RD., TWAIN HARTE, CA 95383

#### 17242 Philadelphia Rd. Twain Harte, CA 95383 

Listing Courtesy of Jennice Weger, Coldwell Banker Twain Harte Re 

#### $95,000 

 Beds: 2 

 Baths: 1 

 Sq. Ft.: 1,024 

 Type: House 

 Remote, off grid property, with House, Well, Septic on 4.99 acres. House needs TLC, but lots of potential. Also has a separate Studio apartment, but needs pluming, wood shed, and a storage building. Very peaceful. 

 Bridge-CCAR-Bay East data last updated at February 24, 2026, 7:04 PM PT 

 Listing Courtesy of Jennice Weger, Coldwell Banker Twain Harte Re 

- Beds 2 
- Baths 1 
- SQFT 1,024

 $95,000 

- Status Active
- Year Built 1965
- Property Type house 
- Neighborhood 10F-JUPITER

## About This Property 

Remote, off grid property, with House, Well, Septic on 4.99 acres. House needs TLC, but lots of potential. Also has a separate Studio apartment, but needs pluming, wood shed, and a storage building. Very peaceful.

 Location Information + 

- County

Tuolumne
- Neighborhood

10F-JUPITER
- Community

010-TWAIN HARTE, 10F-JUPITER
- Directions

From Italian Bar Rd. turn Left onto Jupiter Dr. an

 Interior Features + 

- Total Rooms

5
- Full Baths

1
- Kitchen Description

None
- Has Fireplace

Yes
- Fireplace Description

Wood Burning
- Heating

Wood Stove
- Cooling

Other
- Floors

Other
- Laundry

Gas Dryer Hookup
- Additional Equipment

None

 Exterior Features + 

- Style

Custom
- Stories

1
- Construction

Metal
- Water Source

Well
- Septic or Sewer

Septic Tank
- Electric

No Solar
- Parking Description

Parking Lot
- Has Garage

No
- Garage Spaces

0
- Lot Features

Irregular Lot
- Lot Size in Acres

4.99
- Lot Size in Sq. Ft.

1,024
- Zoning

RE5
- Condition

Existing
- Building Total Area (Sq. Ft.)

1,024
- Outdoor

Back Yard, Front Yard, Side Yard
- Is One Story

Yes

 Additional Information + 

- Property Type

SFR
- Building Type

Single Family Residence
- Property SubType

Residential
- Year Built

1965
- Age

60
- Status

Active</content>
</result>

<result id="5">
<title>Secluded Oregon Mountain Cabin on 1 Acre – FSBO $70K - Old Houses Under $100K</title>
<url>https://www.oldhousesunder100k.com/secluded-oregon-mountain-cabin-on-1-acre-fsbo-70k/</url>
<content>Secluded Oregon Mountain Cabin on 1 Acre – FSBO $70K - Old Houses Under $100K

 

# Secluded Oregon Mountain Cabin on 1 Acre – FSBO $70K

 October 21, 2026 

Surrounded by peaceful mountain scenery, this 600-square-foot cabin in Oregon offers two bedrooms, a sleeping loft, indoor plumbing, and propane-powered cooking. The one-acre property includes a log barn, fenced paddock, garden area, sunset-viewing terrace, hot tub, and snowmobiles with trailer.

- - 2 bed

1 bath

600 sqft 1 acre

### About This Secluded Oregon Mountain Cabin on 1 Acre

- Escape the noise of everyday life and embrace the freedom of mountain living with this unique 2-bedroom, 1-bathroom cabin on a private 1-acre parcel. Offering 600 square feet of interior space, this cozy retreat blends rustic character with practical comforts, including original farmhouse oak parquet flooring, a large fireplace, newly insulated walls, and fresh drywall finishes. The main living area provides a welcoming place to relax, while the sleeping loft offers room for two queen beds and an additional twin bed. A functional kitchen area includes a propane cooktop, hybrid refrigerator, and ample storage for everyday essentials. Indoor plumbing, a flushing toilet, an on-demand propane-heated shower, a rainwater collection system, and a small septic system make this mountain getaway comfortable without losing its off-grid appeal. Solar power provides lighting and electricity for charging devices and enjoying a movie after a day outdoors.

Beyond the cabin, the property offers plenty of space for recreation, gardening, and country living. A west-facing terrace provides the perfect setting for sunset views and outdoor barbecues, with a propane grill included. The rustic log barn and fenced paddock were originally built for horses, providing shelter and space for livestock, with potential to create a second cozy cabin or expand the garden area. An established raised garden bed made from a livestock water trough and accumulated organic material offer a head start for future gardening projects. A large wood-fired hot tub adds another level of relaxation, especially during snowy winter evenings. The sale also includes a titled 25-foot RV for additional storage and two snowmobiles with a tilt trailer, ready to help navigate the surrounding mountain terrain. With popular fishing and boating lakes within reach, abundant winter recreation, peaceful surroundings, and spectacular night skies, this property offers a distinctive mountain escape in every season.

#### 1 Alder Ln, Paisley, OR 97636 $70,000

Listing

Property Owner: (530) 708-1037

July 7, 2025

July 24, 2026</content>
</result>
---


### Turn 51 (Function)
[tool_response]
# RV + casita live watch

Chat: **RV site plus cassita AND tiny house**. Refresh on demand: say **refresh**. Do not quote a prior session’s status without re-fetching primary MLS the same day.

Last live check: **21 Sep 2026, evening (ET)**.

## Locked filters

- **Active or Contingent** (locked 10 Nov 2026). Always keep Contingent on the board. Drop Sold, Pending, Expired, Withdrawn, Off-market even if Zillow/HAR/Remax still say Active.
    10|- Cash first pass **~$200k**. Over-cap stays on the board only if it is the closest *use* match.
- **≥1 acre.** Sub-acre RV lots (even with 50-amp) are out.
- Existing casita / cabin / shop-with-bath preferred. Bare land is a gap.
- Electric: **city/utility meter on the lot**. **RV pedestal is not required** (locked 10 Nov 2026). Water can wait. Septic dump/tank still in. 50/30-amp is a plus.
- ~30 min of a town (size **flexible**).
- Climate: temperate four seasons; **~4–6 in snow/year** (annual total / a few light events, not weeks of pack). Hunt: **TN valleys, NC piedmont/west valleys, northern AR, northern GA**. Out: **all Texas** (Brooks, 10 Nov 2026); Gulf heat; Northeast snowbelt (~50 in+).
- Rental **A and B as one guest stay**, not concurrent listings, unless the county allows 2–3 rental units.
- No HOA preferred. HOA lots stay on the board only as cash-cap bridges.
- Tiny-house home base later. $30k does not buy a permitted foundation house.

    20|Primary sources beat syndication. If Compass / GAMLS / NCRMLS / REALTRACS / ARKMLS disagree with a portal, **trust the MLS status**.

## Watchlist (re-fetch these URLs)

| Address | MLS | Cap | Primary URL |
| --- | --- | --- | --- |
| 592 Morgan Co Hwy, Harriman TN | 1353824 | Under | https://www.thelandandlegacygroup.com/property-search/detail/145/1353824/592-morgan-co-hwy-harriman-tn-37748/ |
| 22 Old Bullen Gap Rd, Blue Ridge GA | 422394 / 10706564 | Under | https://www.compass.com/homedetails/22-Old-Bullen-Gap-Rd-Blue-Ridge-GA-30513/QVYQT_pid/ |
| 109 Music Rd, Mountain View AR | 26023316 | Under | https://www.swaffordrealtyandauction.com/listings/109-music-road/ |
| 3673 Grassy Gap, Harrison AR | 1354929 | Under | https://www.truenorthrg.com/property/ARKMLS-1354929/ |
    30|| 294 Pioneer Ests, Murphy NC | 98500077 | Under | https://www.compass.com/homedetails/294-Pioneer-Ests-Rd-Murphy-NC-28906/Q2FJN_pid/ |
| 16 Merlin Trl, Murphy NC | 98544618 | Under | https://www.compass.com/homedetails/16-Merlin-Trl-Murphy-NC-28906/NK82K_pid/ |
| 450 Pleasant Hill, Gainesboro TN | 3593985 | Over | https://www.mattwardhomes.com/property-search/detail/38/3593985/450-pleasant-hill-cemetery-lane-gainesboro-tn-38562/ |
| 10042 Doublehead Gap, Blue Ridge GA | 10831958 | Over | https://www.ansleyre.com/10831958/10042-doublehead-gap-road-blue-ridge-georgia-30513-gamls |
| 1034 Gadsden Way, Spencer TN | 1513493 / 3250960 | Over | https://www.compass.com/homedetails/1034-Gadsden-Way-Spencer-TN-38585/SC3CV_pid/ |

## New-listing scan queries

- Tennessee cabin OR shop RV 50-amp acreage for sale under $200000 Active
- Murphy NC OR Cherokee County NC RV lot 1 acre septic Active under $200000
    40|- northern Arkansas Harrison OR Mountain View cabin RV hookup acreage under $200000
- Blue Ridge OR Ellijay GA 50 amp RV acreage for sale Active under $250000

Skip: <1 acre, HOA campground lots as destination, Sold/Pending, **all Texas**, Gulf heat, NY snowbelt.

## Do not revive

Dayton TX Sold; George West expired; Clayton Pending; Happy TX off-market; Leakey Pending; Mountain City TN Sold; Bandera / Bastrop / Breckenridge TX (climate); Andover NY (~54 in snow); Prineville OR (high-desert); Eufaula OK (hot summers).

## After each refresh
    50|
... 2 lines not shown ...

### Turn 52 (Function)
[tool_response]
import {
  Callout,
  Divider,
  Grid,
  H1,
  H2,
  H3,
  Link,
  Stack,
    10|  Stat,
  Table,
  Text,
} from "cursor/canvas";

export default function HouseRv250k() {
  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>Land or house plus RV</H1>
    20|        <Text tone="secondary">
          Two viable shapes, same other locks: Active or Contingent, more than 1 acre,
          city/utility electric on the lot, septic in, no HOA, ~30 min of a
          town, US except Alaska and Texas. An RV pedestal is a plus, not a
          must. Vacant land with no house is a full option (~$100k preferred).
          Site-built house or cabin is the other.
          Hunt ceiling ~$300k. Mobile and manufactured homes are out. Basement
          is a plus, not a must. Live pull 10 Nov 2026, late evening ET.
        </Text>
      </Stack>
    30|
      <Grid columns={4} gap={12}>
        <Stat value="2" label="Viable shapes: vacant or house" />
        <Stat value="4" label="Vacant Active under $100k" />
        <Stat value="4" label="House in results (incl. Contingent + REO)" />
        <Stat value="0" label="House Actives with a basement" />
      </Grid>

      <Callout tone="warning" title="$300k spends almost the cash-house pool">
        Taxable + managed is about $327k. A $240k–$300k buy leaves little
    40|        for the 3-year cash house. Vacant under ~$100k does not have that
        problem. Stretch vacant under $300k sits in between.
      </Callout>

      <Stack gap={8}>
        <H2>Viable vacant (no house)</H2>
        <Text>
          Full option going forward. Electric and septic already on the lot.
          Rank is fit under the ~$100k vacant preference, then stretch vacant
          under the ~$300k ceiling. Status re-fetched 10 Nov 2026 late
    50|          evening. Pedestal not required.
        </Text>
        <Table
          headers={[
            "Rank",
            "Listing",
            "Price",
            "Acres",
            "Power + septic",
            "Gap",
    60|          ]}
          columnAlign={[
            "right",
            "left",
            "right",
            "right",
            "left",
            "left",
          ]}
          rowTone={[
    70|            "info",
            "neutral",
            "warning",
            "warning",
            "neutral",
            "neutral",
            "neutral",
            "neutral",
            "neutral",
            "neutral",
    80|            "neutral",
... 312 lines not shown ...

### Turn 53 (Assistant)
Verifying the strongest out-of-belt hits, then locking equal nationwide search in the watch files.
[tool_request: GetDynamicTools]
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"explanation":"Need list price and electric status for the Lancaster VA septic-in acreage.","search_term":"Howards Lane Lancaster VA 22503 septic installed land for sale price MLS 113408"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"explanation":"Confirm electric on Tecumseh OK lot that already has well and septic.","search_term":"36391 Little River Road Tecumseh OK 74873 electric utilities MLS 1237376"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"explanation":"Find a primary broker URL and status for the Kansas City-area? Arkansas City KS RV septic lot.","search_term":"8504 US Highway 166 Arkansas City KS 67005 MLS land septic RV Active"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"explanation":"Equal-weight 0-tax states: NH SD NV FL land with septic and electric under $300k.","search_term":"vacant land septic installed electric acres Active under $150000 no HOA New Hampshire South Dakota Nevada Florida"}

### Turn 54 (Function)
[tool_response]
{"tool":"WebFetch","description":"Fetch content from a specified URL and return its contents in a readable markdown format. Use this tool when you need to retrieve and analyze web content.","inputSchema":{"type":"object","properties":{"url":{"type":"string","description":"The URL to fetch. The content will be converted to a readable markdown format."},"requestSmartModeApproval":{"type":"boolean","description":"Set to true when immediately retrying the exact same fetch after Auto-review blocks it and you decide the user should approve it through the native approval card."},"smartModeBlockReason":{"type":"string","description":"Provide the exact block reason returned by Auto-review in the prior rejection. Required when requestSmartModeApproval is true so the approval card shows the original classifier reason without re-running the classifier."}},"required":["url"]}}

### Turn 55 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [LOT HOWARDS LANE  LANCASTER, VA 22503](https://www.remax.com/va/lancaster/home-details/lot-howards-lane-lancaster-va-22503/17569622074667145369/M00000632/113408)
2. [Lot 21 Hunton Lane, LANCASTER, VA 22503 | MLS #120836 | Long & Foster Real Estate](https://www.longandfoster.com/realestate/details/142078141/lot-21-hunton-lane-lancaster-va-22503)
3. [Lot 148 Ridgeview Lane, Lancaster, VA 22503 | MLS #2405249 | Berkshire Hathaway HomeServices RW Towne Realty](https://www.rwtowne.com/realestate/details/38372594/lot-148-ridgeview-lane-lancaster-va-22503)
4. [1020 Queenstown Road](https://brockwellassociates.weichert.com/126276966/)
5. [Lot 148 Ridgeview Lane, Lancaster, VA 22503 | MLS: 115889 | Land and Farm](https://www.landandfarm.com/property/water-access-land-lancaster-va-37389537/)

Synthesis:
The Howards Lane, Lancaster, VA 22503 land listing (MLS 113408) is a 10.5-acre parcel with a three-bedroom septic system already installed. The provided results do not show its asking price. [1]

Highlights:
<result id="1">
<title>LOT HOWARDS LANE  LANCASTER, VA 22503</title>
<url>https://www.remax.com/va/lancaster/home-details/lot-howards-lane-lancaster-va-22503/17569622074667145369/M00000632/113408</url>
<content>lOT HOWARDS LANE, LANCASTER, VA 22503 Vacant Land For Sale | MLS# 113408 | RE/MAX

Back to search

LOT HOWARDS LANE

- 22503
- LANCASTER
- VA
- Home

10

Listed By Bragg & Company, Kelly Antonio & Alice Riviere8044352299

Enjoy long views of Greenvale Creek from this 10.5 acre parcel with three bedroom septic system already installed. No HOA and no restrictions. Greenvale Creek is minutes to the Rappahannock River and a short boat ride to the Chesapeake Bay. If you are looking for land where trees and wildlife are your only neighbors, then this is the place for you! Add a dock and enjoy life on the water. Or, if future investment is desired, this property can be subdivided. Located in a county where taxes are low, just minutes from Greenvale Marina and a short drive to the towns of Kilmarnock, Irvington and White Stone. This property is under 3 hours from DC and under 2 hours from Richmond. This is a great opportunity to GET RURAL! Property is easy to walk. Owners have cleared a trail through the property to the water.

Read More

## Details for LOT HOWARDS LANE

Built in 0

164 Days on website

10.5 acres lot

### Building And Construction

Property Sub Type

Land

Property Type

Land

### Exterior And Lot

Lot Features

10-19.9 Acres

Lot Size Acres

10.5

Lot Size Square Feet

457380

Lot Size Units

Acres

Waterfront Features

River/creek Front

### Area And Schools

City

Lancaster

County Or Parish

Lancaster

Subdivision Name

None

### Financial Info

Tax Annual Amount

$248

Show More</content>
</result>

<result id="2">
<title>Lot 21 Hunton Lane, LANCASTER, VA 22503 | MLS #120836 | Long & Foster Real Estate</title>
<url>https://www.longandfoster.com/realestate/details/142078141/lot-21-hunton-lane-lancaster-va-22503</url>
<content># Lot 21 Hunton Lane LANCASTER, VA 22503

Vacant Land · 2.28 Acres

$135,000 Active 

## Lot 21 Hunton Lane Overview

Time on Site:
: 89 days
Visits:
: 140

Waterfront parcel on the Western Branch of the Corrotoman River, located in the Huntons. Existing 1250-gallon septic Safe, Adequate, Proper report (July, 2026) on file. Recent survey/plat (July, 2026) on file. Shallow water well on property, unsure about pump condition, owner does not have electricity turned on. Pier being sold as-is, where-is condition. Water depth per Owner at end of the pier, Purchaser to verify MLW depth to their satisfaction. Property is third lot past Huntons Association community area. Storage shed on property sold as-is, where-is. Property topography is varied - partially level, sloping and steep. Approximately 7 mi. from Belle Isle State Park and 15 mi. from Kilmarnock. Asking price below county assessment.</content>
</result>

<result id="3">
<title>Lot 148 Ridgeview Lane, Lancaster, VA 22503 | MLS #2405249 | Berkshire Hathaway HomeServices RW Towne Realty</title>
<url>https://www.rwtowne.com/realestate/details/38372594/lot-148-ridgeview-lane-lancaster-va-22503</url>
<content>Lot 148 Ridgeview Lane, Lancaster, VA 22503 | MLS #2405249 | Berkshire Hathaway HomeServices RW Towne Realty

31 Photos 

- Community clubhouse
- Community clubhouse
- Community lake access
- Community lake
- Community lake
- Community pool
- Community pool
- Community pool and playground
- Community pool and playground
- Community boat dock and launch
- Community boat dock and launch
- Community boat dock and launch
- Community boat dock and launch
- Community boat dock and launch
- Community boat dock and launch
- Community boat dock and launch

Listing provided courtesy of IsaBell K. Horsley Real Estate MLS# 2405249

$16,000

- 2.10 acres

Lot 148 Ridgeview Lane Lancaster, VA 22503

Vacant Land

Active

...

- 963 days on site

...

Nestled within the picturesque landscape of Heritage Point, this 2.10-acre lot presents an exceptional opportunity to build your dream home. Boasting a 3-bedroom septic letter, the groundwork for your ideal living space is already laid. Residents of Heritage Point enjoy an array of amenities designed to enhance their lifestyle. A charming clubhouse provides a gathering space for social events and activities, while a sparkling pool offers a refreshing retreat on warm summer days. The nearby pier and dock grant easy access to fun on the river and the lake access is perfect for fishing and kayaking. With ample space to bring your vision to life, this lot offers an idyllic setting that promises a lifestyle of comfort and unparalleled tranquility. Contact Diana Wolfson to schedule a time to see the property.</content>
</result>

<result id="4">
<title>1020 Queenstown Road</title>
<url>https://brockwellassociates.weichert.com/126276966/</url>
<content>1020 Queenstown Road Lancaster VA for sale: MLS #2506622 | Weichert

Get more info

1020 Queenstown Road Lancaster, VA $ 198,000

$ 198,000 Get more info

1020 Queenstown Road

$ 198,000

Back to search

# 1020 Queenstown Road

Lancaster, VA, 22503

$ 198,000

Studio Baths0.0

Monthly Estimate*

$ 1,316

Get Pre-Approved

8 Photos

Schedule a Virtual Showing

Studio

## Lots and Land for sale in Lancaster, VA

for $198,000. The lot size is 0.988.

---

Great location on the Corrotoman River with easy commute to Kilmarnock, Warsaw, Richmond, and Northern Va. Located in a area of fine waterfront homes. Close to marina and Merry Point Ferry. Community water connection, septic system installed. Ready for your cottage to be built. Wildlife abounds includling Eagles, Osprey, great fishing, crabbing and oytering.

...

Lots and Land Active

Price

$ 198,000

Bedrooms

Studio

Property Type

Lots and Land

Taxes

$ 540

Style

Unimproved Land

Lot Size

0.988

Town/City

Lancaster

County/Region

Lancaster

MLS | Web ID

2506622</content>
</result>

<result id="5">
<title>Lot 148 Ridgeview Lane, Lancaster, VA 22503 | MLS: 115889 | Land and Farm</title>
<url>https://www.landandfarm.com/property/water-access-land-lancaster-va-37389537/</url>
<content>Lot 148 Ridgeview Lane, Lancaster, VA 22503 | MLS: 115889 | Land and Farm

Available

$16,000

Lot 148 Ridgeview Lane , Lancaster, VA 22503(Lancaster County)

Size: 2.1 Acres Type: Residential Land

## Water Access Land - Lancaster, VA

Nestled within the picturesque landscape of Heritage Point, this 2.10-acre lot presents an exceptional opportunity to build your dream home. Boasting a 3-bedroom septic letter, the groundwork for your ideal living space is already laid. Residents of Heritage Point enjoy an array of amenities designed to enhance their lifestyle. A charming clubhouse provides a gathering space for social events and activities, while a sparkling pool offers a refreshing retreat on warm summer days. The nearby pier and dock grant easy access to fun on the river and the lake access is perfect for fishing and kayaking. With ample space to bring your vision to life, this lot offers an idyllic setting that promises a lifestyle of comfort and unparalleled tranquility. Contact Diana Wolfson if you are interested in seeing property.</content>
</result>
---


### Turn 56 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Utilities | City of Tecumseh, OK](https://www.tecumsehok.org/our-city/community/utilities)
2. [Tecumseh, OK Utility Providers. Set Up and Compare Electric, Gas, Water, Internet, Trash, and Recycling Companies for Your Home.](https://utilitiesformyhome.com/utilities/oklahoma/tecumseh/)
3. [36391 Little River Road, Tecumseh, OK 74873, MLS# OKC1237376 - okcmbr](https://www.realty.com/land-listings/1088876679/36391-Little-River-Road-Tecumseh-OK-74873)
4. [36391 Little River Road, Tecumseh Property Listing: MLS® #1237376](https://www.dillardcies.com/listing/1237376-36391-little-river-road-tecumseh-ok-74873/)
5. [Tecumseh Utility Authority: Rates and Coverage Area](https://findenergy.com/providers/tecumseh-utility-authority/)

Synthesis:
Electric service for 36391 Little River Road should be confirmed with Tecumseh Utility Authority, the municipal provider serving Tecumseh. Call 405-598-2189 to verify service availability at the address. [1][2]

Highlights:
<result id="1">
<title>Utilities | City of Tecumseh, OK</title>
<url>https://www.tecumsehok.org/our-city/community/utilities</url>
<content>Utilities | City of Tecumseh, OK 

The City of Tecumseh is a Public Power Community operating under a public trust designated as The Tecumseh Utility Authority (TUA). TUA was established June 4, 1959 for the comprehensive purpose of furnishing and supplying utility services and facilities to the city.

- Electric Department, Supervisor Justin Taylor
- Line Maintenance, Supervisor Fred Sears
- Water Treatment, Supervisor Justin Lewis
- Wastewater Treatment, USW Utility Group Contract

...

#### The Utility Department is located within The Tecumseh City Hall, 114 N Broadway

 Office Hours 8:00am - 4:30pm, Monday - Friday 405-598-2189 Emergency Only, After Hours Call: 405-878-8706

2025 City of Tecumseh & Tecumseh Utility Authority Holiday Schedule

2026 City of Tecumseh & Tecumseh Utility Authority Holiday Schedule

 Payments can be made 24/7 at JACK (automated Kiosk) located at the rear of City Hall.

All Credit/Debit Card transactions will be charged an addition 3.5% credit card fee per transaction, minimum fee $2.50

- Oklahoma Municipal Power Authority

Tecumseh,OK 114 N Broadway Tecumseh OK 74873 (405) 598-2180 ((405)598-2180)</content>
</result>

<result id="2">
<title>Tecumseh, OK Utility Providers. Set Up and Compare Electric, Gas, Water, Internet, Trash, and Recycling Companies for Your Home.</title>
<url>https://utilitiesformyhome.com/utilities/oklahoma/tecumseh/</url>
<content># Utility Providers in Tecumseh, OK

Compare verified internet, electricity, natural gas, water, and trash and recycling providers in Tecumseh, then confirm availability at your address.

...

## Tecumseh Utilities at a Glance 

 Internet AT&T Fiber Fastest · Up to 5 Gbps Cheapest · $24.99/mo from Kinetic Electric provider Tecumseh Utilities Department Regulated electric utility Natural gas Oklahoma Natural Gas Available locally Water service City of Tecumseh Municipal water service Trash & recycling 2 providers Depends on your address 

## Electric Providers in Tecumseh 

 TU 

### Tecumseh Utilities Department 

 Check Availability Call 405-598-2189 (4055982189) 

### EnergySage

Service

Home solar

Quotes

Free

...

### TECUMSEH UTILITY AUTHORITY 

The Honorable Eddy Parker, Mayor 114 North Broadway TECUMSEH, OK 74873

Water & sewage

Contact

Online & Phone

 Learn More Call 405-598-2188 (4055982188)

...

## Frequently Asked Questions 

#### Can I choose my electric company in Tecumseh? 

 Not at this time, the state of Oklahoma has not deregulated electric utilities. The primary electric company providing power to Tecumseh is Tecumseh Utilities Department. 

#### Can I choose my natural gas utility provider in Tecumseh, OK? 

 No, Oklahoma has not deregulated its natural gas utilities. The primary gas company in Tecumseh is Oklahoma Natural Gas. 

#### Does Tecumseh offer municipal electricity services? 

 Yes, Tecumseh Utility Authority is a municipal electric provider and supplies most residents of Tecumseh with electricity. Most cities also offer essential municipal services like water, sewage treatment and wastewater disposal.</content>
</result>

<result id="3">
<title>36391 Little River Road, Tecumseh, OK 74873, MLS# OKC1237376 - okcmbr</title>
<url>https://www.realty.com/land-listings/1088876679/36391-Little-River-Road-Tecumseh-OK-74873</url>
<content>36391 Little River Road, Tecumseh, OK 74873, MLS# OKC1237376 - okcmbr

 See all 15 photos StreetView 

 Active 

 

$50,000

# 36391 Little River Road, Tecumseh, OK 74873 

WELL & SEPTIC ALREADY ON PROPERTY! Rare Opportunity in Tecumseh! Mobile Homes Allowed! Build the home youve always dreamed of on this beautiful 2.5-acre corner lot offering the perfect blend of country living and everyday convenience. With no HOA, youll have the freedom to create the property that fits your lifestyle. Whether youre planning a custom home, barndominium, mobile home, workshop, or additional outbuildings, the possibilities are endless. This property is already equipped with a septic system and water well, giving you a valuable head start on your build. Enjoy the peace and privacy of acreage while remaining just minutes from the amenities of Tecumseh and only 20 minutes from Lake Thunderbird, where boating, fishing, camping, and outdoor recreation await. Mobile homes are welcome, making this an excellent option whether youre ready to build now or looking for a more affordable housing solution. Bring your plans, your builder, and your imaginationthis exceptional property is ready for its next owner!

 Listing By: Aquilino Chaves-Ibanez - Ariston Realty LLC 

- MLS# OKC1237376
- Date Listed 07/01/2026 
- Days on Realty 116 Days 
- Bedrooms - 
- Bathrooms
- Lot Size 2.5 acres (108,900 sq. ft) 
- County Pottawatomie 

## Exterior / Lot Features

- Roof -
- Lot Size Acres 2.50 
- Lot Size SQFT 108,900.00 
- Lot Features Corner Lot 

### Directions

From HWY 9 & Bethel Rd-Go South on Bethel Rd all the way to Little River Rd-East on Little River Rd to property.

...

8 Oct 2026 

 List Price decreased from $55,000 to $50,000

...

## What is 36391 Little River Road? 

 36391 Little River Road, Tecumseh, OK 74873 in Tecumseh, OK 74873 is a land listed at $50,000. Highlights include 2.50 acre lot. Realty.com has 15 photos, sales history, school insights, and mortgage tools for this listing.

...

## What’s the full address of this home? 

 The full address for this home is 36391 Little River Road, Tecumseh, OK 74873.</content>
</result>

<result id="4">
<title>36391 Little River Road, Tecumseh Property Listing: MLS® #1237376</title>
<url>https://www.dillardcies.com/listing/1237376-36391-little-river-road-tecumseh-ok-74873/</url>
<content>36391 Little River Road, Tecumseh Property Listing: MLS® #1237376

 

 

 

 

 View Gallery 

# 36391 Little River Road, Tecumseh, OK

 $50,000 

 108,900 

 Square feet 

 2.50 

 Acres 

## About 36391 Little River Road

WELL & SEPTIC ALREADY ON PROPERTY! Rare Opportunity in Tecumseh! Mobile Homes Allowed! Build the home you’ve always dreamed of on this beautiful 2.5-acre corner lot offering the perfect blend of country living and everyday convenience. With no HOA, you’ll have the freedom to create the property that fits your lifestyle. Whether you’re planning a custom home, barndominium, mobile home, workshop, or additional outbuildings, the possibilities are endless. This property is already equipped with a septic system and water well, giving you a valuable head start on your build. Enjoy the peace and privacy of acreage while remaining just minutes from the amenities of Tecumseh and only 20 minutes from Lake Thunderbird, where boating, fishing, camping, and outdoor recreation await. Mobile homes are welcome, making this an excellent option whether you’re ready to build now or looking for a more affordable housing solution. Bring your plans, your builder, and your imagination—this exceptional property is ready for its next owner!

## Features of 36391 Little River Road 

| MLS® # | 1237376 |
| --- | --- |
| Price | $50,000 |
| Square Footage | 108,900 |
| Acres | 2.50 |
| Type | Land |
| Sub-Type | Acreage |
| Status | Active |

## Community Information 

| Address | 36391 Little River Road |
| --- | --- |
| Subdivision | Old Farm Estates |
| City | Tecumseh |
| County | Pottawatomie |
| State | OK |
| Zip Code | 74873 |

## Amenities 

| Is Waterfront | No |
| --- | --- |
| Has Pool | No |

## Interior 

| Fireplace | No |
| --- | --- |

## Exterior 

| Lot Description | Corner Lot |
| --- | --- |

...

## Additional Information 

| Date Listed | July 1st, 2026 |
| --- | --- |
| Zoning | Residential |
| Foreclosure | No |
| Short Sale | No |
| RE / Bank Owned | No |

## Listing Details

| Agent | Aquilino Chaves-ibanez |
| --- | --- |
| Office | Ariston Realty LLC |
| Contact Info | (405) 802-1174 |</content>
</result>

<result id="5">
<title>Tecumseh Utility Authority: Rates and Coverage Area</title>
<url>https://findenergy.com/providers/tecumseh-utility-authority/</url>
<content>#### Table of Contents

About Tecumseh Utility Authority 

T ecumseh Utility Authority provides electricity in Tecumseh, Oklahoma. The provider has 2, 389 electricity customers. There are 2, 118 residential customer accounts and 271 commercial customers. Customers of Tecumseh Utility Authority purchase electricity for, on average, 10.68 cents per kilowatt hour, which is 13.97% less than the average Oklahoma rate of 12.42 cents and 34.13% lower than the national average of 16.22. The supplier sold 32, 074 megawatt hours via retail sales in 2019. Of the megawatt hours they sourced, 32, 074 megawatt hours were procured by way of wholesale channels. The revenue for the company in 2019 from electricity sales was $ 3, 851, 900, with $ 3, 587, 000 from retail sales to end users.

T he average monthly residential electricity bill for a consumer of Tecumseh Utility Authority is $ 116.32 per month. Customers of the company enjoy a 18.88% reduction compared to other residents of the country. The provider does not have ownership in any electricity facilities and all of the power that they sell to their consumers must be purchased wholesale from other companies.

## Tecumseh Utility Authority Rate & Electric Bills

Tecumseh Utility Authority residential electric rates are highest in September and the highest average bill is in July. 

#### Historical Electricity Rates:

328 th 10.68¢ Tecumseh Utility Authority's Average residential price per kWh

944 th $116.32 Average monthly electricity bill for Tecumseh Utility Authority's residential customers

#### Tecumseh Utility Authority Overview

- Company Type:

Municipal 
- Headquarters: 114 North Broadway Tecumseh, Oklahoma 74873 United States of America
- Director/Superintendent: Eddy Parker

#### Tecumseh Utility Authority Contact

- Website: www.tecumsehok.org
- Customer Service Phone:(405) 598-2180
- Contact Page: www.tecumsehok.org
- Social Media:

- Facebook
- Twitter

#### Tecumseh Utility Authority Service

- States Served:

- Oklahoma
- Counties Served:

- Pottawatomie County
- Major Cities Served:

- Tecumseh

...

### ELECTRICITY PRICES

- #### Average Residential Electricity Bill

$116 / mo.
- #### Average Residential kWh Rate

10.68¢ / kWh
- #### Average Commercial Electricity Bill

$415 / mo.
- #### Average Commercial kWh Rate

9.47¢ / kWh</content>
</result>
---


### Turn 57 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [8504 US HIGHWAY 166, ARKANSAS CITY, KS 67005 | REMAX](https://www.remax.com/ks/arkansas-city/home-details/8504-us-highway-166-arkansas-city-ks-67005/17852369970176108818/M00000277/668434)
2. [8504 Us Highway 166, Arkansas City, KS 67005 | Joyful Living by BHGRE](https://www.bhgre.com/home/detail/ks/arkansas-city/8504-us-highway-166/lid-P00800000GvGZc1bJaU2oNeaW0a8pZ8hwQVAz8m1)
3. [8504 Us Highway 166
       
      
	   
       Arkansas City ,  KS   67005](https://www.rdeskwebsite.com/landlots-for-sale/8504-Us-Highway-166-Arkansas-City-KS-67005-401277761)
4. [8504 US Highway 166 | RE/MAX Kansas-Missouri](https://www.kayvankampen.com/realestate/details/24265218/8504-us-highway-166-arkansas-city-ks-67005)
5. [8504 Us Highway 166 Arkansas-City Cowley County KS](https://land.us/kansas/cowley-county/arkansas-city/8504-us-highway-166/)

Synthesis:
8504 US Highway 166, Arkansas City, KS 67005 is a 2.62-acre land listing with two septic systems, RV hookups, rural water, electricity, a garage, and three carports. It is listed at $50,000 and is currently active, though the MLS status is contingent. [1][2]

Highlights:
<result id="1">
<title>8504 US HIGHWAY 166, ARKANSAS CITY, KS 67005 | REMAX</title>
<url>https://www.remax.com/ks/arkansas-city/home-details/8504-us-highway-166-arkansas-city-ks-67005/17852369970176108818/M00000277/668434</url>
<content>8504 US HIGHWAY 166, ARKANSAS CITY, KS 67005 | REMAX

$50,000

# 8504 US HIGHWAY 166, ARKANSAS CITY, KS 67005

2.62 acres

Industrial zone

Listed by Nexthome Together, Lacey Pool

Status: Active

## Property description for 8504 Us Highway 166, Arkansas City, KS 67005

Rare setup offer at ONLY $50K: nearly 3 acres (2.6±) outside city limits with nearby Walnut River access—perfect for RV owners, anglers, and anyone wanting a ready-to-use recreational property. This one is already improved with rural water, electricity, RV hookups, and TWO septic systems—so you can pull in and start enjoying it immediately. Even better: no permitting required—giving you the freedom to create your own vision. Use it as a private outdoor hangout for the family, a weekend getaway, or explore its potential as an excellent Airbnb-style “basecamp” for anglers and RV travelers. With a garage (storage/workshop), three carports (including one sized to cover an RV), and mature walnut trees, this property is built for comfort and flexibility. Also ideal for buyers who want to live as debt-free as possible: with a cash purchase around $50K, this could become your simple, affordable home base and homestead-style setup—park your RV, build out your outdoor living space, and make it your own. Want to build? You can. The property is in a flood zone and flood insurance is required, but it’s a straightforward process. Bonus: the camper/RV can transfer with the right offer/terms. Schedule your showing today!

### QUICK OVERVIEW

- No Info
- 2.62 acres lot

### BUILDING AND CONSTRUCTION

Property Sub Type

Vacant Land/acreage

Property Type

Land

### EXTERIOR AND LOT

Lot Size Acres

2.62

Lot Size Square Feet

114127

Zoning

Industrial

### AREA AND SCHOOLS

City

Arkansas City

County Or Parish

Cowley

Elementary School

C 4

High School

Arkansas City

Middle Or Junior School

Arkansas City

School District

Arkansas City School District (usd 470)

...

### FINANCIAL INFO

Tax Annual Amount

$179.62

Tax Year

2024

### ADDITIONAL INFO

Mls Status

Contingent

Price per square foot and days on website are not provided values and are calculated by REMAX.

...

MLS® #: 669904

About the Zip Code 67005 Neighborhood

People who prefer a relaxed environment will enjoy Zip Code 67005. The noise levels in Zip Code 67005 are very low, as the streets are generally especially peaceful.</content>
</result>

<result id="2">
<title>8504 Us Highway 166, Arkansas City, KS 67005 | Joyful Living by BHGRE</title>
<url>https://www.bhgre.com/home/detail/ks/arkansas-city/8504-us-highway-166/lid-P00800000GvGZc1bJaU2oNeaW0a8pZ8hwQVAz8m1</url>
<content>8504 Us Highway 166, Arkansas City, KS 67005 | Joyful Living by BHGRE

# 8504 Us Highway 166, Arkansas City, KS 67005

Local realty services provided by: Better Homes and Gardens Real Estate Wostal Realty

View 19 photos

8504 Us Highway 166, Arkansas City, KS 67005

$50,000

- 2.62 Acres
- Lots / Land
- Active

Listed by: lacey pool

## Price summary

- Price:$50,000

## About this home

Rare setup offer at ONLY $50K: nearly 3 acres (2.6±) outside city limits with nearby Walnut River access—perfect for RV owners, anglers, and anyone wanting a ready-to-use recreational property. This one is already improved with rural water, electricity, RV hookups, and TWO septic systems—so you can pull in and start enjoying it immediately. Even better: no permitting required—giving you the freedom to create your own vision. Use it as a private outdoor hangout for the family, a weekend getaway, or explore its potential as an excellent Airbnb-style “basecamp” for anglers and RV travelers. With a garage (storage/workshop), three carports (including one sized to cover an RV), and mature walnut trees, this property is built for comfort and flexibility. Also ideal for buyers who want to live as debt-free as possible: with a cash purchase around $50K, this could become your simple, affordable home base and homestead-style setup—park your RV, build out your outdoor living space, and make it your own. Want to build? You can. The property is in a flood zone and flood insurance is required, but it’s a straightforward process. Bonus: the camper/RV can transfer with the right offer/terms. Schedule your showing today!...

## Home facts

- Listing ID #: 668434
- Added: 373 day(s) ago
- Updated: July 23, 2026 at 09:31 PM

## Structure and exterior

- Lot area: 2.62 Acres

...

## Utilities

- Water: Water Available

## Finances and disclosures

- Price:$50,000
- Tax amount:$180 (2024)</content>
</result>

<result id="3">
<title>8504 Us Highway 166
       
      
	   
       Arkansas City ,  KS   67005</title>
<url>https://www.rdeskwebsite.com/landlots-for-sale/8504-Us-Highway-166-Arkansas-City-KS-67005-401277761</url>
<content>function SGYJS_Msg_Window(windowName,html) { var w = window.open('',windowName,'menubar=no,status=no,scrollbars,resizable,width=1024,height=768,toolbar=no,location=no,directories=no'); w.document.write(html); w.document.close(); w.document.focus(); } function

...

Courtesy: Berkshire Hathaway PenFed Realty, CELL: 620-506-7488

#### Description for 8504 Us Highway 166 Arkansas City, KS 67005

Agent Websites> Kansas> Arkansas City> 67005

Attention all RV owners, passionate anglers and buyers looking for the perfect recreational getaway! This 2.6-acre property, located just 400 feet from the Walnut River, is your ideal escape. Whether you're looking for a permanent spot to park your home on wheels or a slice of land to enjoy the great outdoors, this property has it all. With three RV hookups, two septic systems, rural water, and electricity, you're set up for comfort and even have the option to generate income by renting out extra RV spots. You'll also find three carports (including one large enough to protect your RV from the elements), a garage for storage or a hobby shop, and a beautiful setting with mature walnut trees. Want to build? You can! While flood insurance is required, it s an easy process to secure, allowing you to create your dream retreat near the river. Plus, with a short walk to prime fishing and relaxation spots, this is a rare opportunity to own land that truly offers it all. As a bonus, the current RV can transfer to the buyer with the right offer! Don t let this one-of-a-kind find slip away schedule your showing today!

#### Property Details

MLS#

653077

Property Type

Land, Other

County

Cowley

Lot Size

2.6 Acres

Sewer

Septic Tank

Development

NONE LISTED ON TAX RECORD

Available Utilities

Electricity Available

Pets Allowed

Other Utilities

Electricity Available, Propane

School Information

District

Arkansas City School District (USD 470)

Elementary

Jefferson

Middle

Arkansas City

High

Arkansas City

Exterior / Lot Features

Zoning Industrial Additional Exterior/Lot Features Garage(s).

Financial Considerations

Ownership Type

Individual

Tax/Property ID

2942000000011000

Tax Amount

$179

Terms: Conventional</content>
</result>

<result id="4">
<title>8504 US Highway 166 | RE/MAX Kansas-Missouri</title>
<url>https://www.kayvankampen.com/realestate/details/24265218/8504-us-highway-166-arkansas-city-ks-67005</url>
<content>8504 US Highway 166 | RE/MAX Kansas-Missouri

Listing provided courtesy of Summit Realty as Distributed by MLSGrid MLS# 601070 Sold by Summit Realty Contact Information: CELL: 620-441-7592

- 2.60 acres

8504 US Highway 166 Arkansas City, KS 67005

Vacant Land

Sold-Inner Office 

 Sold by Summit Realty

Sold-Inner Office on 11/19/2021

- Photo Gallery

Images
- Share

Share

A great piece of rural land with 2 septic tanks, 3 spaces for RV parking(2 -50 AMP and 1-30 AMP)detached 2 car garage and a 35x18 covered farm shed.Four large producing Pecan trees and one Walnut tree and the area is surrounded by farm land. Want to get away for the weekend or need a place to park your camper or RV- Here it is!!!!Call the listing agent for more information and take a walk on this neat and clean area.(There is a small travel trailer on this property that can be purchased for $3000.00 if Buyer wants it to stay. It is hooked up to the septic and has a laundry, bedroom and toilet/vanity)This could also be a great investment property!!

- Property Type

Land
- Lot

2.60 acres

- Association: No

...

#### Listing Information

- Buyer Financing: Cash

- Current Use: Other

#### Location/Region

- County Or Parish: Cowley
- MLS Area Major: SCKMLS
- Subdivision Name: NONE LISTED ON TAX RECORD

#### Tax Information

- Tax Annual Amount: 253
- Tax Year: 2020

#### General Information

- Ownership: Individual
- Parcel Number: 18294-20-0-00-00-011.00-0
- Property Sub Type: Unimproved Land
- Property Type: Land
- Zoning: Rural

### Exterior

#### Lot Information

- Lot Size Acres: 2.6
- Lot Size Area: 113256
- Topography: Level

#### General Information

- Other Structures: Garage(s)
- Road Frontage Type: Paved Road,Highway
- Sewer: Septic Tank
- Utilities: Electricity Available</content>
</result>

<result id="5">
<title>8504 Us Highway 166 Arkansas-City Cowley County KS</title>
<url>https://land.us/kansas/cowley-county/arkansas-city/8504-us-highway-166/</url>
<content>8504 Us Highway 166 Arkansas-City Cowley County KS

# 8504 Us Highway 166 Arkansas-City Cowley County KS

8504 Us Highway 166

Arkansas-City, KS, 67005

 Beds

0 Baths

0 SqFt

262 Acres

Rare setup offer at ONLY $50K: nearly 3 acres (2.6±) outside city limits with nearby Walnut River access—perfect for RV owners, anglers, and anyone wanting a ready-to-use recreational property. This one is already improved with rural water, electricity, RV hookups, and TWO septic systems—so you can pull in and start enjoying it immediately. Even better: no permitting required—giving you the freedom to create your own vision. Use it as a private outdoor hangout for the family, a weekend getaway, or explore its potential as an excellent Airbnb-style “basecamp” for anglers and RV travelers. With a garage (storage/workshop), three carports (including one sized to cover an RV), and mature walnut trees, this property is built for comfort and flexibility. Also ideal for buyers who want to live as debt-free as possible: with a cash purchase around $50K, this could become your simple, affordable home base and homestead-style setup—park your RV, build out your outdoor living space, and make it your own. Want to build? You can. The property is in a flood zone and flood insurance is required, but it’s a straightforward process. Bonus: the camper/RV can transfer with the right offer/terms. Schedule your showing today! 

### Property Details

Price: $50,000

Status: Active

Beds: 0

Baths: 0

Type: Land

Listed Date: Jul 20, 2026

Lot Size: 114,127 sqft / 262.00 acres (approx)

...

### Property Summary

- 8504 Us Highway 166 Arkansas-City KS is a Land for sale in Arkansas-City, KS, 67005. It is listed for $50,000 and features 262 acres.</content>
</result>
---


### Turn 58 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [8880 Handicare St, Pensacola, FL 32514 - MLS 1003194 - Coldwell Banker](https://www.coldwellbankerhomes.com/fl/pensacola/8880-handicare-st/pid_71392246/)
2. [660 S Jasmine Street, Clewiston, 33440](https://www.floridapriderealty.com/property/A4705771/)
3. [143 SE Yearling Rd, Mayo, FL 32066 — USDA Eligible](https://usdaproperties.com/property/fl/32066/5442931869/)
4. [164 SE Pelican Rd, Branford, FL 32008 — USDA Eligible](https://usdaproperties.com/property/fl/32008/5448260899/)
5. [155 S Sendero St, Clewiston, FL 33440 — USDA Eligible](https://usdaproperties.com/property/fl/33440/5426614310/)

Synthesis:
Best matches are Florida listings: 8880 Handicare St, Pensacola—0.44 acres, $45,000, electric and septic [1]; 660 S Jasmine St, Clewiston—1.25 acres, $82,999, power pole, well and septic [2]; 143 SE Yearling Rd, Mayo—0.72 acres, $50,000, electric, well and functioning septic [3]; and 164 SE Pelican Rd, Branford—1 acre, $39,500, well, septic and power [4]. No qualifying South Dakota result is shown.

Highlights:
<result id="1">
<title>8880 Handicare St, Pensacola, FL 32514 - MLS 1003194 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/fl/pensacola/8880-handicare-st/pid_71392246/</url>
<content>8880 Handicare St, Pensacola, FL 32514 - MLS 1003194 - Coldwell Banker

# 8880 Handicare St Pensacola, FL 32514

View All Photos

 $45,000 

- For Sale
- Active
- Vacant Land
- 0.44 Acres

- 8 Photos
- Map & Location
- Street View

Bring your plans to this versatile 0.44-acre homesite in Pensacola! Zoned High Density Mixed Use (HDMU), the property allows a variety of potential uses, including single-family and manufactured homes, subject to Escambia County requirements. The mostly cleared lot offers mature oak trees, plenty of usable space, and a head start from its previous use as a mobile home site. Water and electrical taps are available, and a septic system is believed to remain on the property. Whether you're looking for a homesite, a location for a new manufactured home, or a property with additional possibilities under HDMU zoning, this lot is worth a look. Located at the end of an unpaved portion of Handicare Street, the property offers a tucked-away setting while remaining convenient to Pensacola amenities. **Owner financing may be available with acceptable terms.** Buyer to verify zoning, permitted uses, utilities, septic condition, access, measurements, and all information important to the buyer.

...

### General

- Price: $45,000
- Status: Active
- Type: Vacant Land
- Source: Emerald_Coast
- MLS ID: 1003194
- Updated: 9/22/2026
- Added to Site: 177 day(s) ago

...

### Utilities

- Sewer: Septic Tank
- Utility Description: Electric, Public Water

### Structural Information

- Construction: Other N/A
- Exterior Const.: Other N/A

### Lot Features

- Lot Size (Acres): 0.44
- Lot Size (Sq. Ft.): 19,166.4
- Lot Dimensions: Appro x . dims: 119â€™ x 165â€™ x 113â€™ x 161â€™
- Lot Features: Cleared, Dead End
- Zoning: Commercial, Mobile Home, Resid Single Family</content>
</result>

<result id="2">
<title>660 S Jasmine Street, Clewiston, 33440</title>
<url>https://www.floridapriderealty.com/property/A4705771/</url>
<content>660 S Jasmine Street, Clewiston, 33440

# 660 S Jasmine Street, Clewiston, FL 33440

: $82,999

 

List Price

$82,999

Status

Active

Days on Market

53

Price Change

▼ $2,000 1793210006

MLS#

A4705771

Acres

1.25

Total Acreage

1 to less than 2

MLS Area Major

Clewiston

### Property Description

Please note, the seller has lowered the price several times and is now firm at the listing price. This vacant lot offers an excellent opportunity to build your future home or make a smart investment! Located in Montura Ranch, this 1.25-acre property features a clear lot, power pole on site, fencing, and well and septic already on site! Enjoy a peaceful setting with plenty of space and privacy while remaining conveniently located near shopping, dining, schools, and major highways. Whether you’re looking to build your dream home, create a private retreat, or secure a long-term investment, this property offers the space, features, and location to bring your vision to life. Listing is for land only and comes As Is.

### Additional Information

Taxes

$1155

Community Features

No Deed Restriction

Zoning

RRF

Utilities

Electrical Nearby

Pool

No Pool

Pets

Allowed

Flood Zone Code

X

Parcel ID

1-33-44-31-A00-0082-0000

Legal Description

S 1/2 Of Ne 1/4 Of Se 1/4 Of Sw 1/4 Of Ne 1/4 1.25 Ac Tract 603</content>
</result>

<result id="3">
<title>143 SE Yearling Rd, Mayo, FL 32066 — USDA Eligible</title>
<url>https://usdaproperties.com/property/fl/32066/5442931869/</url>
<content>143 SE Yearling Rd, Mayo, FL 32066 — USDA Eligible

# 143 SE Yearling Rd

Mayo, FL 32066

 

$50,000

143 SE Yearling Rd, Mayo, FL

✓ USDA Eligible$0 down payment may be available

📅 Listed 2026-08-26

...

- $0 down payment
- Competitive interest rates
- Low & no-PMI programs
- Flexible credit options

## About This Property

Perfect North Florida sportsman's getaway! Located just 600 feet from the Steinhatchee River and surrounded by the Steinhatchee Springs Management Area, this property puts hunting, fishing and outdoor recreation right at your fingertips. Enjoy nearby deer, hog and turkey hunting, plus fishing, kayaking, boating and exploring the surrounding waterways and thousands of acres of recreational land. The property is equipped with electric power, a well with NEW well pump and updated plumbing, functioning septic system and 30-amp RV hookup, making it ready for your camper, RV, hunting camp or weekend retreat. The green shed features updated plumbing to the sink and a Moen flexible faucet, making it a great cook shed, fish-cleaning station or outdoor workspace. The front and north sides are fenced, while portions of the south side are naturally lined with trees. Approximately 15 miles from Steinhatchee and 18 miles from Mayo, you can enjoy a peaceful rural setting while still being convenient to town. Bring the camper, fishing poles, hunting gear and kayak because your North Florida getaway is ready!

## Price analysis

Asking price$50,000 ▲ $8,145 19.5% above the average estimate Avg. estimated value$41,855

| Source | Estimate | Range | As of |
| --- | --- | --- | --- |
| Cotality™ | $48,500 |

...

## Property Details

Type
: Land
Lot size
: 0.72 acre lot
Annual tax
: $140
ZIP code
: 32066

Features

### Exterior and Lot Features

- Frontage Length: 100
- Roads: Graded Gravel

### Land Info

- Lot Description: Residential Lot, County, Rural
- Lot Size Acres: 0.72
- Lot Size Dimensions: .72
- Lot Size Square Feet: 31363

### Homeowners Association

- Association: No
- Calculated Total Monthly Association Fees: 0

### Amenities and Community Features

- Community Features: River Community

### Other Property Info

- Source Listing Status: Active
- County: Lafayette
- Current Use: Vacant, Recreational, Investment
- Directions: From Mayo, take 51 S towards Steinhatchee, drive 18 miles. Turn left onto Camp Grade Rd. Go .4 mile. Turn left onto Yearling Road. Drive .2 mile to property.
- Source Property Type: Vacant Land
- Possible Use: Residential, Rural, Manufactured Homes Allowed, Recreational
- Area: 11-Lafayette County
- Source Neighborhood: 11-Lafayette County
- Parcel Number: 27-07-10-0038-0000-00160
- Zoning: A1
- Property Subtype: Residential Lot

### Utilities

- Sewer: Septic Tank
- Electric
- Water Source: Private Well</content>
</result>

<result id="4">
<title>164 SE Pelican Rd, Branford, FL 32008 — USDA Eligible</title>
<url>https://usdaproperties.com/property/fl/32008/5448260899/</url>
<content>164 SE Pelican Rd, Branford, FL 32008 — USDA Eligible

# 164 SE Pelican Rd

Branford, FL 32008

 

$39,500

164 SE Pelican Rd, Branford, FL

✓ USDA Eligible$0 down payment may be available

📅 Listed 2026-09-16

## Why USDA?

- $0 down payment
- Competitive interest rates
- Low & no-PMI programs
- Flexible credit options

## About This Property

1 acre close to the Suwannee River- WELL-SEPTIC- AND POWER are in place (older manufactured home - given no value). Live the quiet life or use as a recreational lot. This valued price lot offers alot.

...

Asking price$39,500 ▼ $3,021 7.1% below the average estimate Avg. estimated value$42,521

...

## Property Details

Type
: Land
Lot size
: 1.00 acre lot
Annual tax
: $335
ZIP code
: 32008

Features

### Exterior and Lot Features

- Frontage Length: 177
- Roads: Graded,Government Maintained

### Land Info

- Lot Description: Subdivision, Inside
- Lot Size Acres: 1.0
- Lot Size Dimensions: IRREG
- Lot Size Square Feet: 43560

### Homeowners Association

- Association: No
- Calculated Total Monthly Association Fees: 0

### Amenities and Community Features

- Community Features: River Community

### Other Property Info

- Source Listing Status: Active
- County: Lafayette
- Directions: USE GOOGLE FOR BEST DIRECTIONS
- Restrictions: Yes
- Source Property Type: Vacant Land
- Possible Use: Residential
- Area: 11-Lafayette County
- Source Neighborhood: 11-Lafayette County
- Parcel Number: 34-07-14-0037-0000-00941
- Zoning: MH
- Property Subtype: Residential Lot

### Utilities

- Sewer: Septic Tank
- Electric
- Water Source: Private Well</content>
</result>

<result id="5">
<title>155 S Sendero St, Clewiston, FL 33440 — USDA Eligible</title>
<url>https://usdaproperties.com/property/fl/33440/5426614310/</url>
<content>155 S Sendero St, Clewiston, FL 33440 — USDA Eligible

# 155 S Sendero St

Clewiston, FL 33440

 

$43,000

155 S Sendero St, Clewiston, FL

✓ USDA Eligible$0 down payment may be available

📅 Listed 2026-09-18

## Why USDA?

- $0 down payment
- Competitive interest rates
- Low & no-PMI programs
- Flexible credit options

## About This Property

1.25 acres partially cleared. Build your dream home. Can install a Manufactured/Mobile, Modular or site-built home. Will need a well and septic. Electric Nearby. Located inside this horse and golf-cart friendly rural community. This community is growing and has NO HOA's. Enjoy animals and having space for your toys like atv's, rv's and more. Pay no city taxes and you are only 25 min from Downtown City of Clewiston and 1.5hr from each coast. Take advantage of this low-prices parcel. Call your offers in today, won't last long. This is an assignment of contract. Buyer to pay title costs at specified title company and a $295.00 administration fee. Adjacent Parcel also for sale 145 S Sendero St MLS:.

## Price analysis

Asking price$43,000 ▼ $13,071 23.3% below the average estimate Avg. estimated value$56,071

...

## Property Details

Type
: Land
Lot size
: 1.25 acre lot
Annual tax
: $952
ZIP code
: 33440

...

### Pool and Spa

- Pool Features: Community

### Land Info

- Lot Description: Cleared, DeadEnd, MobileHomeAllowed
- Lot Dimensions Source: Appraiser
- Lot Size Acres: 1.25
- Lot Size Dimensions: 165 x 330 x 165 x 330
- Lot Size Source: Appraiser
- Vegetation: Grassed
- Lot Size Square Feet: 54450

...

### Homeowners Association

- Association: No
- Association Amenities: BasketballCourt, Clubhouse, Barbecue, PicnicArea, Park, Pool
- Association Fee Frequency: Annually
- Calculated Total Monthly Association Fees: 0
- Senior Community: No

...

- Horse Amenities: HorsesAllowed
- Community Features: NonGated

### Other Property Info

- Annual Tax Amount: 952
- Tax Block: 1
- Source Listing Status: Active
- County: Hendry
- Current Use: ManufacturedHome, MobileHome, SingleFamily
- Tax Year: 2025
- Source Property Type: Land
- Area: HD02 - Central Hendr
- List Development Name: MONTURA
- Source Neighborhood: MONTURA RANCH ESTATES
- Parcel Number: 1-32-44-25-A00-0075.0000
- Postal City: Clewiston
- Public Survey Range: 32
- Public Survey Section: 25
- Public Survey Township: 44
- Subdivision: MONTURA RANCH ESTATES
- Property Subtype: Residential

### Utilities

- Sewer: SepticTank
- Water Source: Well</content>
</result>
---


### Turn 59 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.compass.com/homedetails/3224-S-Amethyst-Rd-Golden-Valley-AZ-86413/27EARK_pid/"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.teamalandsandy.com/real-estate/tbd-n-highway-80-st-david-az-85630/22610602/195172650"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.placeperfectrealty.com/property/16876_Southview_Trail-Stone_Lake-WI-54876/714983287700"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.remax.com/ks/arkansas-city/home-details/8504-us-highway-166-arkansas-city-ks-67005/17852369970176108818/M00000277/668434"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.floridapriderealty.com/property/A4705771/"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.arizonarealestate.com/kirkland-az/86332/8395-w-kensington-ln/1802858628-lid/"}

### Turn 60 (Function)
[tool_response]
Error fetching URL https://www.compass.com/homedetails/3224-S-Amethyst-Rd-Golden-Valley-AZ-86413/27EARK_pid/: Error fetching URL, status code: 406 Not Acceptable

### Turn 61 (Function)
[tool_response]
# Content from https://www.teamalandsandy.com/real-estate/tbd-n-highway-80-st-david-az-85630/22610602/195172650

Page image: https://cdn.photos.sparkplatform.com/tar/20260423180549914679000000-o.jpg

TBD N Highway 80, St. David, AZ 85630 | MLS # 22610602

# TBD N Highway 80 St. David, AZ 85630 

#### $91,000 

 Est. Mortgage --/mo 

Nine acres+ of open San Pedro Valley land with direct Highway 80 frontage, a gated entry, and 2/3 well ownership in the legal description. Electric, septic, and well are all in place. Native mesquite and desert scrub blanket the parcel -- the kind of deep green you don't expect in Southern Arizona until you learn this valley sits on St. David's aquifer, one of the most reliable water tables in the region. It has quietly supported agriculture, horses, and livestock for generations. No structures. No HOA. Same family since 2002. Benson is 7 miles north with restaurants, a hospital, and I-10 access. Tucson is an hour northwest. If you've been looking for a piece of Southern Arizona that feels like a find -- because it is -- this is worth a closer look.

Nine acres+ of open San Pedro Valley land with direct Highway 80 frontage, a gated entry, and 2/3 well ownership in the legal description. Electric, septic, and well are all in place. Native mesquite and desert scrub blanket the parcel -- the kind of deep green you don't expect in Southern Arizona until you learn this valley sits on St. David's aquifer, one of the most reliable water tables in the region. It has quietly supported agriculture, horses, and livestock for generations. No structures. No HOA. Same family since 2002. Benson is 7 miles north with restaurants, a hospital, and I-10 access. Tucson is an hour northwest. If you've been looking for a piece of Southern Arizona that feels like a find -- because it is -- this is worth a closer look.

 Listing Courtesy of: Coldwell Banker Realty 520-444-9123 

| MLS #: | 22610602 |
| --- | --- |
| List Price: | $91,000 |
| Property Type: | Land |
| Property Sub Type: | Residential |
| Status: | Active |
| Bathrooms Full: | 0 |
| Bathrooms Half: | 0 |
| Tax Annual Amount: | $504 |
| Lot Size Square Feet: | 392,474.0 |
| Lot Size Acres: | 9.01 |
| City: | St. David |
| County Or Parish: | Cochise |
| Subdivision Name: | Unsubdivided |
| Postal Code: | 85630 |
| Lot Size Units: | Acres |
| State Or Province: | AZ |
| Association?: | No |
| Status: | Active |
| Fencing: | Barbed Wire |
| Lot Size Area: | 9.01 |
| Parcel Number: | 124-21-012C |
| Documents Change Timestamp: | 2026-10-27T22:39:39Z |
| Road Surface Type: | Paved |
| Approval Status: | Yes |
| Directions: | From I-10 /AZ-80 to Benson, AZ. South on Hwy 80 approximately 8-9 miles towards St. David. Property on Right- just past Sunshine Gallery & Gifts. |
| MLS Area Major: | Benson/St. David |
| MLS Area Minor: | Benson/St. David |
| Listing Terms: | Cash |
| Sewer: | Septic Tank |
| Elementary School: | St. David |
| Middle Or Junior School: | St. David |
| Listing Contract Date: | 2026-04-23 |
| Lot Size Dimensions: | 490'x1051'x609'582' |
| High School: | St. David |
| Tax Year: | 2025 |
| High School District: | St. David |
| Distance To Phone Service Comments: | N/A |
| Public Survey Section: | 26 |
| Distance To Gas Comments: | N/A |
| Township: | 17 |
| Road Responsibility: | County |
| Special Listing Conditions: | None |
| View: | Sunset, Rural, Sunrise |
| Community Features: | Legal Access |
| Distance To Water Comments: | Well on site |
| Lot Size Source: | Assessor |
| Distance To Electric Comments: | on site |
| Disclosures: | Affidavit of Disclosure, Seller Prop Disclosure |
| Public Survey Range: | 20.0 |
| Zoning: | Cochise - RU-4 |
| Topography: | Other |
| Basement Yn: | No |
| Electric: LocationElectric Co Location: | Available |
| Water: # Of Shared Well: | 2 |
| Water: LocationWater Co Location4: | Available |
| Submit With Offer: Digital SignaturesSubmit Sp With Sp Offer Co Digital Sp Signatures: | Yes |
| Submit With Offer: Sellers Title Company: | Pioneer Title, K. Lockhart |
| Submit With OfferSubmit Sp With Sp Offer Co Submit Sp With Sp Offer: | Dual Agency Consent, Proof of Funds |
| Lot Features: Manufactured/Mobile AllowedLot Sp Features Co Manufactured Mobile Sp Allowed: | Yes |
| Phone: LocationPhone Co Location6: | None |
| Sewer: LocationSewer Co Location3: | Available |
| Subdivision Restrictions: Cc&RsSubdivision Sp Restrict Co Cc Rs: | Yes |
| Subdivision Restrictions: Deed RestrictionsSubdivision Sp Restrictions Co Deed Sp Restrictions3: | Yes |
| Subdivision Restrictions: Age RestrictionsSubdivision Sp Restrictions Co Age Sp Restrictions2: | No |
| General Property Information: Lot Sz Price/Acre: | $10,099.89 |
| LocationTax & Legal: Community, Location Sp Tax Sp Legal Co Community: | None |
| LocationTax & Legal: Fire Protection, Location Sp Tax Sp Legal Co Fire Sp Protection: | Included in Taxes |
| LocationTax & Legal: Municipal Flood Zone, Location Sp Tax Sp Legal Co Municipal Sp Flood Sp Zone: | TBD |
| LocationTax & Legal: Fema Flood Zone, Location Sp Tax Sp Legal Co Fema Sp Flood Sp Zone2: | TBD |
| Contract Information: Method Of TitleContract Sp Information Co Method Sp Of Sp Title: | Fee (Simple) |
| Contract Information: Distressed InfoContract Sp Information Co Distressed Sp Info: | None |
| Special ConditionsSpecial Sp Conditions Co Special Sp Conditions: | None |
| Fence: Other: | Smooth wire |
| Horse?: | No |
| Senior Community?: | No |
| Distance To Sewer Comments: | septic on site |

11165 N La Canada Dr, Oro Valley, AZ 85737| 520-488-6088| al.lapeter@teamalandsandy.com

### Turn 62 (Function)
[tool_response]
Error fetching URL https://www.placeperfectrealty.com/property/16876_Southview_Trail-Stone_Lake-WI-54876/714983287700: Error fetching URL, status code: 404 Not Found

### Turn 63 (Function)
[tool_response]
# Content from https://www.remax.com/ks/arkansas-city/home-details/8504-us-highway-166-arkansas-city-ks-67005/17852369970176108818/M00000277/668434

Page image: https://photos.prod.cirrussystem.net/670/332f7c81325e8bd0a3fc59c45b5a2545/813122606.jpeg?d=600x400

# 67005 Homes For Sale & Real Estate

see previous thumbnail image see next thumbnail image

New Listing

$194,000

### 31298 51ST RD ARKANSAS CITY, KS 67005

3

2

1,548 SQ FT

Listing Broker: Summit Realty; Jennifer D Owen

MLS® #: 681621

$120,000

### 404 N 2ND ST ARKANSAS CITY, KS 67005

4

2

2,294 SQ FT

Listing Broker: Exp Realty, Llc; Candace N Hendricks

MLS® #: 681485

$53,000

### 813 N C ST ARKANSAS CITY, KS 67005

2

1

730 SQ FT

Listing Broker: High Point Realty, Llc; Kylie Rizo

MLS® #: 681433

$159,900

### 824 N C ST ARKANSAS CITY, KS 67005

3

2

1,617 SQ FT

Listing Broker: Nexthome Together; Jose Esparza-moreno

New Listing

$229,000

### 2703 VALLEY VIEW DR ARKANSAS CITY, KS 67005

3

2

1,582 SQ FT

Listing Broker: Summit Realty; Clayton Pappan

MLS® #: 681332

Pending

$120,000

### 1127 N 8TH ST ARKANSAS CITY, KS 67005

3

2

2,844 SQ FT

Listing Broker: Keller Williams Hometown Partners; Josh Roy

MLS® #: 681286

$160,000

### 315 OVERHILL RD ARKANSAS CITY, KS 67005

4

2

1,444 SQ FT

Listing Broker: Summit Realty; Robert Niles

MLS® #: 681293

$475,000

### 901 OAKLAWN DR PARKERFIELD, KS 67005

4

4

4,697 SQ FT

Listing Broker: Exp Realty, Llc; Candace N Hendricks

MLS® #: 681193

$150,000

### 303 N 2ND ST ARKANSAS CITY, KS 67005

4

4

1,921 SQ FT

Listing Broker: Albright Insurance And Real Estate, Llc; Dallas Fischer

MLS® #: 681032

$179,900

### 1020 N 15TH ST ARKANSAS CITY, KS 67005

3

2

1,873 SQ FT

Listing Broker: Albright Insurance And Real Estate, Llc; Mandi Hill

MLS® #: 680965

$94,000

### 210 E QUINCY AVE ARKANSAS CITY, KS 67005

2

1

832 SQ FT

Listing Broker: Summit Realty; Jennifer D Owen

MLS® #: 680915

$154,000

### 829 S SUMMIT ST ARKANSAS CITY, KS 67005

3

1

1,285 SQ FT

$110,000

### 402 S C ST ARKANSAS CITY, KS 67005

5

2

2,032 SQ FT

Listing Broker: Lpt Realty; Brionne Kirk

MLS® #: 680759

$35,000

### 414 E MONROE AVE ARKANSAS CITY, KS 67005

1

1

708 SQ FT

Listing Broker: The Property Shop; Shandon Weston

MLS® #: 680770

$236,900

### 1 LAKEWYNDS DR ARKANSAS CITY, KS 67005

3

2

1,811 SQ FT

Listing Broker: Mccurdy Real Estate & Auction, Llc; Brian Johnson

MLS® #: 680494

$64,900

### 319 W ADAMS AVE ARKANSAS CITY, KS 67005

1

1

640 SQ FT

Listing Broker: Nexthome Together; Lacey Pool

MLS® #: 680377

$185,000

### 224 GREENWAY RD ARKANSAS CITY, KS 67005

3

2

2,088 SQ FT

Listing Broker: Exp Realty, Llc; Candace N Hendricks

MLS® #: 680391

$179,999

### 28550 121ST RD ARKANSAS CITY, KS 67005

3

1

1,664 SQ FT

Listing Broker: J Russell Real Estate; Colby Jones

MLS® #: 680356

$82,000

### 1435 N 3RD ST ARKANSAS CITY, KS 67005

3

1

984 SQ FT

Listing Broker: Summit Realty; Clayton Pappan

MLS® #: 680307

$129,900

### 617 N 4TH ST ARKANSAS CITY, KS 67005

4

2

1,404 SQ FT

Listing Broker: Summit Realty; Bonnie L Niles

MLS® #: 680211

$9,000

### 1422 N 1ST ST ARKANSAS CITY, KS 67005

Listing Broker: Real Broker, Llc; Marcos Montoya

MLS® #: 680189

$500,000

### 2305 N SQUIRREL RUN ARKANSAS CITY, KS 67005

5

4

4,633 SQ FT

Listing Broker: Coldwell Banker Plaza Real Estate; Leslie Wessel

see previous thumbnail image see next thumbnail image

$145,000

### 1326 N C ST ARKANSAS CITY, KS 67005

3

3

2,382 SQ FT

Listing Broker: Nexthome Together; Jose Esparza-moreno

$139,900

### 1025 S 2ND ST ARKANSAS CITY, KS 67005

3

2

1,462 SQ FT

Listing Broker: Summit Realty; Jonita Smith

Updated 4:00pm UTC- 8/27/2026

### Turn 64 (Function)
[tool_response]
# Content from https://www.floridapriderealty.com/property/A4705771/

Page image: https://property-images.realgeeks.com/flstellar/dddceabf87ac011644a8fa1c5aece12f.jpg

660 S Jasmine Street, Clewiston, 33440

972-754-0582

Real Estate Company

# 660 S Jasmine Street, Clewiston, FL 33440

: $82,999

 

List Price

$82,999

Status

Active

Days on Market

61

Price Change

▼ $2,000 1793210006

MLS#

Acres

1.25

Total Acreage

1 to less than 2

MLS Area Major

Clewiston

### Property Description

Please note, the seller has lowered the price several times and is now firm at the listing price. This vacant lot offers an excellent opportunity to build your future home or make a smart investment! Located in Montura Ranch, this 1.25-acre property features a clear lot, power pole on site, fencing, and well and septic already on site! Enjoy a peaceful setting with plenty of space and privacy while remaining conveniently located near shopping, dining, schools, and major highways. Whether you’re looking to build your dream home, create a private retreat, or secure a long-term investment, this property offers the space, features, and location to bring your vision to life. Listing is for land only and comes As Is.

### Additional Information

Taxes

$1155

Community Features

No Deed Restriction

Zoning

RRF

Utilities

Electrical Nearby

Pool

No Pool

Pets

Allowed

Flood Zone Code

X

Parcel ID

1-33-44-31-A00-0082-0000

Legal Description

S 1/2 Of Ne 1/4 Of Se 1/4 Of Sw 1/4 Of Ne 1/4 1.25 Ac Tract 603

Does not include any taxes or fees. Please consult a financial professional. Calculator source: Real Geeks

Cell: 972-754-0582

Office: 407-476-0451

Orlando Office

710 E Colonial Drive

Orlando, Fl. 32803

### Turn 65 (Function)
[tool_response]
# Content from https://www.arizonarealestate.com/kirkland-az/86332/8395-w-kensington-ln/1802858628-lid/

Page image: https://cdn.listingphotos.sierrastatic.com/large/v1780710036/107/107_7038017_01.jpg

8395 W Kensington Ln #308 Kirkland, AZ 86332 | MLS 7038017

 8395 W Kensington Ln #308 Kirkland, AZ 86332 

 

 

 

 

 

 Show All 17 Photos 

 For more information on this listing, contact us at: (602) 737-2552 (+16027372552) 

 Active 

 $75,000 

# 8395 W Kensington Ln #308 Kirkland, AZ 86332 

 Rv Lot Property Type 

 2.24 Acres 

 Yavapai County 

 Escape to wide-open space with this 2.24-acre property at 8395 W Kensington Ln in Kirkland, AZ. Ready for your RV or future homesite, this parcel features 100-amp electrical service, a private water company connection, and an RV hookup with septic already in place. Enjoy easy access to outdoor recreation with Arizona State Land located just one lot away, offering added privacy and expansive views. Whether you're looking for a weekend retreat, full-time living, or an investment opportunity, this property provides essential utilities and a peaceful rural setting with room to grow. 

 MLS # 7038017 Monthly HOA N/A On Site 159 Days Last Updated 8/12/2026 

## Location

Zoom In

## Contact Agent 

 

### Arizona Network Realty 

(602) 737-2552 (+16027372552)

 

### Brendan Williams 

Senior Loan Officer Barrett Financial - NMLS #1377797

(602) 919-9370 (+16029199370)

## Property Details

### Community Information 

 Address 8395 W Kensington Ln #308, Kirkland, AZ 86332 

 County Yavapai 

 City Kirkland 

 Township 125 

 Subdivision Walden Village Unit 3 

 Zip Code 86332 

 Tax Municipality Yavapai - County 

### School Information 

 School District Kirkland Elementary District Middle School Kirkland Elementary School Elementary School Kirkland Elementary School 

### Property Features 

 Lot Size 97,594 Sq. Ft. / 2.24 Acres 

 Lot Dimensions NA 

 Electric APS 

 Sewer Septic Tank 

 Water Community Franchise 

 Electric APS 

 Zoning RCU-2A 

 Directions Take Highway 89, then head North on S Donegal Dr. Turn right on W Kensington Ln. Property is second lot on the right. 

### Tax and Financial Info 

 Tax Year 2025 

 Tax Annual Amount $164 

 Listing Terms Cash 

 Disclosures Seller Prop Disc Stm 

 Legal Description LOT 308 WALDEN VILLAGE UNIT 3 BOOK 15 PAGE 15 

### Listing Office 

 Listing provided courtesy of Homesmart (480-443-7400). 

## Walking and Transportation

Bike Score ®

## Schedule a Tour

 

Scheduling is free, and you can cancel anytime.

Listing Information Last Updated 8/12/2026

Contact

 Arizona Network Realty 1291 W Lynx Way Chandler, AZ 85248 M: (602) 737-2552 (+16027372552) E: Email Us 1-855-855-AZRE (2973) 

By Erinn Barnes 11/23/2025

Arizona Snowbird Communities

By Erinn Barnes 11/23/2025

## We're Here to Help

Feel free to reach out any time:

Arizona Network Realty 1291 W Lynx Way Chandler, AZ 85248 M: (602) 737-2552 (+16027372552) E: Email Us 1-855-855-AZRE (2973)

 8395 W Kensington Ln #308 Kirkland, AZ 86332 

- $75,000
- 2.24 Acres

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

- $75,000
- 2.24 Acres

- $75,000
- 2.24 Acres

### Turn 66 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"explanation":"Need a primary broker URL that is not Compass 406 for Golden Valley AZ septic+200amp lot.","search_term":"3224 S Amethyst Rd Golden Valley AZ 86413 MLS 041284 listing broker"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"explanation":"Need live MLS status and broker URL for Stone Lake WI septic+power lot.","search_term":"16876 Southview Trail Stone Lake WI 54876 MLS 1599724 Active"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"explanation":"Need primary URL and electric confirmation for San Acacia NM septic lot.","search_term":"108 Alamillo Road San Acacia NM 87831 septic electric MLS Active"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.kayvankampen.com/realestate/details/24265218/8504-us-highway-166-arkansas-city-ks-67005"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://canaanrealtyny.com/ny/springwater/8804-becker-road/"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.compass.com/homedetails/River-Rd-Manistique-MI-49854/28KM2O_pid/"}

### Turn 67 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [3224 S Amethyst Rd, Golden Valley, AZ 86413 | MLS #041284](https://www.compass.com/homedetails/3224-S-Amethyst-Rd-Golden-Valley-AZ-86413/27EARK_pid/)
2. [3224 S Amythest Road, Golden Valley, AZ 86413, MLS# 041284 - azwar](https://www.realty.com/land-listings/1069745188/3224-S-Amythest-Road-Golden-Valley-AZ-86413)
3. [3224 S Amythest Rd, Golden Valley, AZ 86413 [Updated 9/2]](https://www.highrises.com/realestateandhomes-detail/3224-S-Amythest-Rd_Golden-Valley_AZ_86413_M96113-49012)
4. [3224 S Amythest Road, Golden Valley, AZ 86413 - MLS# 041284 - Coldwell Banker](https://www.coldwellbanker.com/az/golden-valley/3224-s-amythest-rd/lid-P00800000HFZascU0d2ZvhlYA5gYz5zrjdby6nfi)
5. [3224 S AMETHYST RD, GOLDEN VALLEY, AZ 86413 | REMAX](https://www.remax.com/az/golden-valley/home-details/3224-s-amethyst-rd-golden-valley-az-86413/6571892896165997989/M00000039/037123)

Synthesis:
The listing broker is Daniel Demers of Sell Your Home Services, Inc. [1][2]

Highlights:
<result id="1">
<title>3224 S Amethyst Rd, Golden Valley, AZ 86413 | MLS #041284</title>
<url>https://www.compass.com/homedetails/3224-S-Amethyst-Rd-Golden-Valley-AZ-86413/27EARK_pid/</url>
<content>3224 S Amethyst Rd, Golden Valley, AZ 86413 | MLS #041284

3224 South Amethyst Road

18 Photos 1/18

Active

$75,900

96,108 Lot Size 2.21 Acres

# 3224 S Amethyst Rd, Golden Valley, AZ 86413

View listing location on map

home_work Land Property Type

resize 2.21 acres Lot Size

## Description

2+ ACRE CUSTOM COMPOUND Where DONKEYS ROAM! Recently added 20' Shipping Container 14' Iron Gate with lighting and Power for future opener, over 900' of no climb horse fence. 1250 gallon septic, 2nd clean out at Pedestal, 200 Amp electrical (Fed by underground conduit from new Transformer) 50 amp RV and 20 amp GFI plugs, 2- 275 gallon Water Totes with Water pump. SIMILAR 2+ ACRE LOT ADJACENT With More features AVAILABLE For THE 4+ ACRE DREAM COMPOUND! No HOA, No flood zone. Just over 1 mile from PAVED... 2+ ACRE CUSTOM COMPOUND Where DONKEYS ROAM! Recently added 20' Shipping Container 14' Iron Gate with lighting and Power for future opener, over 900' of no climb horse fence. 1250 gallon septic, 2nd clean out at Pedestal, 200 Amp electrical (Fed by underground conduit from new Transformer) 50 amp RV and 20 amp GFI plugs, 2- 275 gallon Water Totes with Water pump. SIMILAR 2+ ACRE LOT ADJACENT With More features AVAILABLE For THE 4+ ACRE DREAM COMPOUND! No HOA, No flood zone. Just over 1 mile from PAVED Shinerump Rd Down County maintained Jade Rd to Cerbat Dr In The Foothills of The BLACK MOUNTAINS!

58 days on Market

- Listed by: Daniel Demers 888.219.3009 MLSbyDan@gmail.com Brokerage DRE #CO704871000 • Sell Your Home Services, Inc.

Last updated: 09/28/2026 03:28 PM • Source: Western Arizona REALTOR® Data Exchange, MLS#: 041284

## Location

Listing Courtesy of Sell Your Home Services, Inc.

30 year fixed, 7.03% Interest

Principal and Interest

Property Taxes

$4

HOA Dues

### Property Details

- Taxes: $49 / year
- MLS Type: Land / Agriculture
- County: Mohave County
- Subdivision Name: Golden Valley Ranchos
- Zoning Description: AR2A - Ag/Res 2 Acres Min

...

| Date | Event & Source | Price | Appreciation |
| --- | --- | --- | --- |
| Sep 28, 2026 | Listed (Active) Western Arizona REALTOR® Data Exchange #041284 | $75,900 | — |
| Sep 24, 2026 | Temporarily Off Market Western Arizona REALTOR® Data Exchange #041284 | $75,900 | — |
| Aug 10, 2026 | Listed (Active) Western Arizona REALTOR® Data Exchange #041284 | $79,400 | — |
| Aug 6, 2026 | Expired Western Arizona REALTOR® Data Exchange #037123 | $74,900 | — |
| Jun 1, 2026 | Price Change Western Arizona REALTOR® Data Exchange #037123 | $64,900 | — |
| May 22, 2026 | Price Change Western Arizona REALTOR® Data Exchange #037123 | $69,900 | — |
| May 7, 2026 | Price Change Western Arizona REALTOR® Data Exchange #037123 | $79,500 | — |
| Mar 12, 2026 | Price Change Western Arizona REALTOR® Data Exchange #037123 | $74,900 | — |
| Mar 12, 2026 | Listed (Active) Western Arizona REALTOR® Data Exchange #037123 | $89,500 | — |

...

## More information about 3224 South Amethyst Road, Golden Valley, AZ 86413

3224 South Amethyst Road is a 2.21 ac of land for sale in Golden Valley, AZ 86413. This property was listed for sale on August 10, 2026 by Sell Your Home Services, Inc., it's currently listed at $75,900. This listing's school districts are Mohave Valley Elementary District, Colorado River Union High School District. Nearby schools include Fort Mohave Elementary School, Mohave Valley Junior High School and Camp Mohave Elementary School. 3224 South Amethyst Road is a 0-bed, 0-bath 2.21 ac of land on a 96,108 sq. ft. / 2.21 acres lot.</content>
</result>

<result id="2">
<title>3224 S Amythest Road, Golden Valley, AZ 86413, MLS# 041284 - azwar</title>
<url>https://www.realty.com/land-listings/1069745188/3224-S-Amythest-Road-Golden-Valley-AZ-86413</url>
<content>3224 S Amythest Road, Golden Valley, AZ 86413, MLS# 041284 - azwar

 See all 18 photos StreetView 

 Active 

 

$75,900

# 3224 S Amythest Road, Golden Valley, AZ 86413 

2+ ACRE CUSTOM COMPOUND Where DONKEYS ROAM! Recently added 20' Shipping Container 14' Iron Gate with lighting and Power for future opener, over 900' of no climb horse fence. 1250 gallon septic, 2nd clean out at Pedestal, 200 Amp electrical (Fed by underground conduit from new Transformer) 50 amp RV and 20 amp GFI plugs, 2- 275 gallon Water Totes with Water pump. SIMILAR 2+ ACRE LOT ADJACENT With More features AVAILABLE For THE 4+ ACRE DREAM COMPOUND!!! No HOA, No flood zone. Just over 1 mile from PAVED Shinerump Rd Down County maintained Jade Rd to Cerbat Dr In The Foothills of The BLACK MOUNTAINS!

- MLS# 041284
- Date Listed 08/10/2026 
- Days on Realty 77 Days 
- Bedrooms - 
- Bathrooms
- Lot Size 2.21 acres (96,108 sq. ft) 
- Sewer Septic Tank
- Subdivision Golden Valley Ranchos 
- County Mohave

...

Source: Realty.com

## What is 3224 S Amythest Road? 

 3224 S Amythest Road, Golden Valley, AZ 86413 in Golden Valley Ranchos, Golden Valley, AZ 86413 is a land listed at $75,900. Highlights include 2.21 acre lot. Realty.com has 18 photos, sales history, school insights, and mortgage tools for this listing. 

## How many photos are available for this home? 

 Realty.com has 18 photos of 3224 S Amythest Road. 

## What’s the full address of this home? 

 The full address for this home is 3224 S Amythest Road, Golden Valley, AZ 86413.

...

3224 S Amythest Road has been listed on Realty.com since Mon August 10, 2026

...

Almost all errands require a car. It is possible to get on a bus. Minimal bike infrastructure. 

## What is the Walkability averages in the surrounding areas of Golden Valley? 

 The average walkability score in the surrounding area is Walk Score: 0/100, Transit Score: 0/100, Bike Score: 24/100. 

 Listing provided courtesy of: Sell Your Home Services, Inc. (tel: 888-219-3009) Listing agent: Daniel Demers (#demersda)</content>
</result>

<result id="3">
<title>3224 S Amythest Rd, Golden Valley, AZ 86413 [Updated 9/2]</title>
<url>https://www.highrises.com/realestateandhomes-detail/3224-S-Amythest-Rd_Golden-Valley_AZ_86413_M96113-49012</url>
<content>3224 S Amythest Rd, Golden Valley, AZ 86413 [Updated 9/2]

Listed by Daniel Demers Brokered by with Sell Your Home Services, Inc.

Land for sale

$79,400

# 3224 S Amythest Rd, Golden Valley, AZ 86413 

- acre lot

2.21</content>
</result>

<result id="4">
<title>3224 S Amythest Road, Golden Valley, AZ 86413 - MLS# 041284 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/az/golden-valley/3224-s-amythest-rd/lid-P00800000HFZascU0d2ZvhlYA5gYz5zrjdby6nfi</url>
<content>3224 S Amythest Road, Golden Valley, AZ 86413 - MLS# 041284 - Coldwell Banker

 Local Realty Service Provided By: Coldwell Banker Realty

3224 S Amythest Road, 

Golden Valley, AZ 86413

#### $63,500

Bed

Bath

Sq Ft

# 2.21

Acres (Lot)

# Land

Sold

Listed by

Daniel Demers

Bought with Realty ONE Group Mountain Desert

Sell Your Home Services, Inc.

MLS#

041284

Source:

AZ WARDEX

Sorry, we are unable to map this address

...

2+ ACRE CUSTOM COMPOUND Where DONKEYS ROAM! Recently added 20' Shipping Container 14' Iron Gate with lighting and Power for future opener, over 900' of no climb horse fence. 1250 gallon septic, 2nd clean out at Pedestal, 200 Amp electrical (Fed by underground conduit from new Transformer) 50 amp RV and 20 amp GFI plugs, 2- 275 gallon Water Totes with Water pump. SIMILAR 2+ ACRE LOT ADJACENT With More features AVAILABLE For THE 4+ ACRE DREAM COMPOUND!!! No HOA, No flood zone. Just over 1 mile from PAVED Shinerump Rd Down County maintained Jade Rd to Cerbat Dr In The Foothills of The BLACK MOUNTAINS!

...

2.21

MLS #:

041284

Sold:

November 6, 2026</content>
</result>

<result id="5">
<title>3224 S AMETHYST RD, GOLDEN VALLEY, AZ 86413 | REMAX</title>
<url>https://www.remax.com/az/golden-valley/home-details/3224-s-amethyst-rd-golden-valley-az-86413/6571892896165997989/M00000039/037123</url>
<content>3224 S AMETHYST RD, GOLDEN VALLEY, AZ 86413 | REMAX

$89,500

# 3224 S AMETHYST RD, GOLDEN VALLEY, AZ 86413

2.21 acres

 zone

Listed by Dirt Road Real Estate, Leanne Smith 219-508-2859

Status: Active

...

### FINANCIAL INFO

Tax Annual Amount

$49.14

Tax Year

2025

Price per square foot and days on website are not provided values and are calculated by REMAX.

Listing Agent Leanne Smith

Listing Office Dirt Road Real Estate, 928-897-1364

Updated Wednesday, April 22, 2026 at 4:01:04 PM</content>
</result>
---


### Turn 68 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [16876 Southview Trl, Stone Lake, WI 54876 - MLS 1599724 - Coldwell Banker](https://www.coldwellbankerhomes.com/wi/stone-lake/16876-southview-trail/pid_70479026/)
2. [16876 Southview Trail, Stone Lake, WI 54876 | MLS #1599724 | Edina Realty](https://www.edinarealty.com/realestate/details/85475995/16876-southview-trail-stone-lake-wi-54876)
3. [16876 Southview Trl, Stone Lake, WI 54876 | MLS #1599724](https://www.compass.com/homedetails/16876-Southview-Trl-Stone-Lake-WI-54876/1382EV_pid/)
4. [16876 Southview Trail, Stone Lake, WI - MLS# 1599724 - LandBin.com](https://www.landbin.com/listing/1599724-16876-southview-trail-stone-lake-wi-54876/)
5. [16876 Southview Trail, Stone Lake, WI 54876 | $60,000 | Lots & Land | Active](https://results.net/real-estate/16876-southview-trail-stone-lake-wi-54876/745686642/)

Synthesis:
16876 Southview Trail, Stone Lake, WI 54876 is an active 1.91-acre residential land listing (MLS 1599724) priced at $60,000. It is level and wooded, with an installed septic system, drilled/sand-point well, and electricity available. [1][2]

Highlights:
<result id="1">
<title>16876 Southview Trl, Stone Lake, WI 54876 - MLS 1599724 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/wi/stone-lake/16876-southview-trail/pid_70479026/</url>
<content>16876 Southview Trl, Stone Lake, WI 54876 - MLS 1599724 - Coldwell Banker

# 16876 Southview Trl Stone Lake, WI 54876

 $60,000 

- For Sale
- Active
- Lots/Land
- 1.91 Acres

 Property Description 

Beautiful and quiet 1.91-acre property just outside of Stone Lake, WI. Located on a peaceful dead-end road, this versatile lot is perfect for weekend getaways or your future dream home. The site is fully equipped with a septic system, drilled well, and power already installed?just bring your camper or building plans and get started! Surrounded by nature, this lot offers privacy while still being close to lakes, trails, and all the recreational opportunities the area has to offer. The land is a mix of open space and light woods, giving you flexibility for development, outdoor activities, or simply relaxing in a serene Northwoods setting. With essential utilities in place, you?ll save time and money compared to undeveloped parcels. Whether you're looking for a quiet camping spot, a seasonal retreat, or a permanent residence, this property checks all the boxes. Don?t miss your chance to own a ready-to-use slice of Wisconsin's Northwoods paradise!

### General

- Price: $60,000
- Taxes: $95 (2025)
- Status: Active
- Type: Lots/Land
- Source: Wirex_Realtors_Association_of_North_Western_Wisconsin_NWW
- MLS ID: 1599724
- Updated: 6/27/2026
- Added to Site: 187 day(s) ago

### Location

- Municipality: Hayward
- County: Sawyer
- Driving Directions: From Hayward, follow Highway 27 S - Right on Highway 70 - L on Highway BB - Property is exactly 1 mile south on BB on the left side of the road. **Please note fire number is not visible from Hwy BB**

...

### Utilities

- Water/Sewer: Conventional Septic System (Installed), Point Well/Sand Point
- Utility Description: Cable, Electricity, Telephone

...

- Lot Size (Acres): 1.91

...

- Lot Dimensions: 0 x 0 x</content>
</result>

<result id="2">
<title>16876 Southview Trail, Stone Lake, WI 54876 | MLS #1599724 | Edina Realty</title>
<url>https://www.edinarealty.com/realestate/details/85475995/16876-southview-trail-stone-lake-wi-54876</url>
<content>16876 Southview Trail, Stone Lake, WI 54876 | MLS #1599724 | Edina Realty

See All 24 Photos

# 16876 Southview Trail Stone Lake, WI 54876

Vacant Land · 1.91 Acres

$60,000 Active 

- Customer Care Team, Edina Realty
- Edina Realty Corporate
- 952-928-5563

## 16876 Southview Trail Overview

Time on Site:
: 207 days
Visits:
: 53

Beautiful and quiet 1.91-acre property just outside of Stone Lake, WI. Located on a peaceful dead-end road, this versatile lot is perfect for weekend getaways or your future dream home. The site is fully equipped with a septic system, drilled well, and power already installed—just bring your camper or building plans and get started! Surrounded by nature, this lot offers privacy while still being close to lakes, trails, and all the recreational opportunities the area has to offer. The land is a mix of open space and light woods, giving you flexibility for development, outdoor activities, or simply relaxing in a serene Northwoods setting. With essential utilities in place, you’ll save time and money compared to undeveloped parcels. Whether you're looking for a quiet camping spot, a seasonal retreat, or a permanent residence, this property checks all the boxes. Don’t miss your chance to own a ready-to-use slice of Wisconsin's Northwoods paradise!

...

#### Location/Region

...

-</content>
</result>

<result id="3">
<title>16876 Southview Trl, Stone Lake, WI 54876 | MLS #1599724</title>
<url>https://www.compass.com/homedetails/16876-Southview-Trl-Stone-Lake-WI-54876/1382EV_pid/</url>
<content>16876 Southview Trl, Stone Lake, WI 54876 | MLS #1599724

16876 Southview Trl

Stone Lake, WI 54876

$60,000

Price

83,199 / 1.91 Lot Size / Acres

## Description

Beautiful and quiet 1.91-acre property just outside of Stone Lake, WI. Located on a peaceful dead-end road, this versatile lot is perfect for weekend getaways or your future dream home. The site is fully equipped with a septic system, drilled well, and power already installed—just bring your camper or building plans and get started! Surrounded by nature, this lot offers privacy while still being close to lakes, trails, and all the recreational opportunities the area has to offer. The land is a mix... Beautiful and quiet 1.91-acre property just outside of Stone Lake, WI. Located on a peaceful dead-end road, this versatile lot is perfect for weekend getaways or your future dream home. The site is fully equipped with a septic system, drilled well, and power already installed—just bring your camper or building plans and get started! Surrounded by nature, this lot offers privacy while still being close to lakes, trails, and all the recreational opportunities the area has to offer. The land is a mix of open space and light woods, giving you flexibility for development, outdoor activities, or simply relaxing in a serene Northwoods setting. With essential utilities in place, you’ll save time and money compared to undeveloped parcels. Whether you're looking for a quiet camping spot, a seasonal retreat, or a permanent residence, this property checks all the boxes. Don’t miss your chance to own a ready-to-use slice of Wisconsin's Northwoods paradise!

...

## Property Details for 16876 Southview Trail

Has Waterfront

No

Zoning Description

Residential

LISTING UPDATED: 04/06/2026 12:27 PM

## Property Details for 16876 Southview Trail

| Status | Active |
| --- | --- |
| MLS # | 1599724 |
| Days on Market | 34 |
| Taxes | $95 / year |
| HOA Fees | - |
| Condo/Co-op Fees | - |
| Property Type | Land |
| MLS Type | Land / Mixed Use |
| Year Built | - |
| Lot Size | 1.91 AC |
| County | Sawyer County |

...

Location and General Information

- Directions: From Hayward, follow Highway 27 S - Right on Highway 70 - L on Highway BB - Property is exactly 1 mile south on BB on the left side of the road. **Please note fire number is not visible from Hwy BB**
- Latitude: 45.828807

- Longitude: -91.540284
- Township: City of Hayward

...

## Property History for 16876 Southview Trail

| Date | Event & Source | Price | Appreciation |
| --- | --- | --- | --- |
| Apr 3, 2026 | Listed (Active) Northwestern Wisconsin Multiple Listing Service #1599724 | $60,000 | — |
| Dec 1, 2025 | Off Market Northwestern Wisconsin Multiple Listing Service #1594643 | $60,000 | — |
| Aug 18, 2025 | Listed (Active) Northwestern Wisconsin Multiple Listing Service #1594643 | $60,000 | — |
| Jun 13, 2022 | Sold Northwestern Wisconsin Multiple Listing Service #1563997 | | — |
| Jun 10, 2022 | Pending Northwestern Wisconsin Multiple Listing Service #1563997 | | — |
| May 11, 2022 | Listed (Active) Northwestern Wisconsin Multiple Listing Service #1563997 | $35,000 | — |

...

## More information about 16876 Southview Trail, Stone Lake, WI 54876

16876 Southview Trail is a 1.91 ac of land for sale in Stone Lake, WI 54876. This property was listed for sale on April 3, 2026 by Coldwell Banker Realty~Spooner, it's currently listed at $60,000. It has been on the market for a total of 34 days and was last sold on June 13, 2022. This listing's school district is Hayward Community School District. Nearby schools include Hayward Primary School, Hayward Intermediate School and Hayward Middle School. 16876 Southview Trail is a 0-bed, 0-bath, 1.91 ac of land on a 83,199 sq. ft. / 1.91 acres lot.</content>
</result>

<result id="4">
<title>16876 Southview Trail, Stone Lake, WI - MLS# 1599724 - LandBin.com</title>
<url>https://www.landbin.com/listing/1599724-16876-southview-trail-stone-lake-wi-54876/</url>
<content># 16876 Southview Trail, Stone Lake, WI 

 $60,000 

 1.91 

 Acres 

## About 16876 Southview Trail

Beautiful and quiet 1.91-acre property just outside of Stone Lake, WI. Located on a peaceful dead-end road, this versatile lot is perfect for weekend getaways or your future dream home. The site is fully equipped with a septic system, drilled well, and power already installed—just bring your camper or building plans and get started! Surrounded by nature, this lot offers privacy while still being close to lakes, trails, and all the recreational opportunities the area has to offer. The land is a mix of open space and light woods, giving you flexibility for development, outdoor activities, or simply relaxing in a serene Northwoods setting. With essential utilities in place, you’ll save time and money compared to undeveloped parcels. Whether you're looking for a quiet camping spot, a seasonal retreat, or a permanent residence, this property checks all the boxes. Don’t miss your chance to own a ready-to-use slice of Wisconsin's Northwoods paradise!

## Features of 16876 Southview Trail 

| MLS® # | 1599724 |
| --- | --- |
| Price | $60,000 |
| Acres | 1.91 |
| Type | Land |
| Sub-Type | Residential |
| Status | Active |

## Community Information 

| Address | 16876 Southview Trail |
| --- | --- |
| City | Stone Lake |
| County | Sawyer |
| State | WI |
| Zip Code | 54876 |</content>
</result>

<result id="5">
<title>16876 Southview Trail, Stone Lake, WI 54876 | $60,000 | Lots & Land | Active</title>
<url>https://results.net/real-estate/16876-southview-trail-stone-lake-wi-54876/745686642/</url>
<content>16876 Southview Trail, Stone Lake, WI 54876 | $60,000 | Lots & Land | Active

...

# 16876 Southview Trail Stone Lake, WI 54876 

 $60,000 

 Active 

 0 Sq Ft | Residential | MLS # 1599724 estimated monthly payment Active

...

## About 16876 Southview Trail 

Beautiful and quiet 1.91-acre property just outside of Stone Lake, WI. Located on a peaceful dead-end road, this versatile lot is perfect for weekend getaways or your future dream home. The site is fully equipped with a septic system, drilled well, and power already installed—just bring your camper or building plans and get started! Surrounded by nature, this lot offers privacy while still being close to lakes, trails, and all the recreational opportunities the area has to offer. The land is a mix of open space and light woods, giving you flexibility for development, outdoor activities, or simply relaxing in a serene Northwoods setting. With essential utilities in place, you’ll save time and money compared to undeveloped parcels. Whether you're looking for a quiet camping spot, a seasonal retreat, or a permanent residence, this property checks all the boxes. Don’t miss your chance to own a ready-to-use slice of Wisconsin's Northwoods paradise!

...

### Features 

 Property Type: Lots & Land Status: Active 

 MLS #: 1599724 Square Feet: 0 

 Sewer Description: Septic Tank Water: SandPointWell, Well 

 Days On Market (Continuous): 73 Latest Update: 06/15/2026 

 List Date: 04/02/2026 Listing Agent ID: GLASER 

 Listing Office: Coldwell Banker Realty~Spooner Listing Office ID: 85 

 Data Source: RANWW (NWWMLS)- REALTORS® Association of Northwestern Wisconsin</content>
</result>
---


### Turn 69 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [108 Alamillo Road, San Acacia, NM 87831 - MLS# 1113491 - Coldwell Banker](https://www.coldwellbanker.com/nm/san-acacia/108-alamillo-rd/lid-P00800000HJtWO2EYYC7cRA3iCDW9pY3fyLRPWVS)
2. [108 Alamillo Rd, San Acacia, NM 87831 | MLS# 1113491 Mrgcd Map 147 | ez Home Search](https://www.ezhomesearch.com/propertydetails/us/nm/san-acacia/108-alamillo-road-87831/1113491/)
3. [108 Alamillo Road, San Acacia Property Listing: MLS® #1113491](https://www.nmhousesearch.com/listing/1113491-108-alamillo-road-san-acacia-nm-87831/)
4. [108 Alamillo Road, San Acacia, NM 87831 Other for Sale - realestate.com.au](https://www.realestate.com.au/international/us/108-alamillo-road-san-acacia-nm-110120995959/)
5. [1 South Alamillo Road, San Acacia, NM 87831 | MLS #1094438](https://www.compass.com/homedetails/1-S-Alamillo-Rd-San-Acacia-NM-87831/2FFXS2_pid/)

Synthesis:
108 Alamillo Road, San Acacia, NM 87831 is an active land listing (MLS #1113491) for $80,000. It is a 1.401-acre level lot with a new septic system sized for a three-bedroom home, community water with two spigots, and electricity from Socorro Electric Coop. [1][2]

Highlights:
<result id="1">
<title>108 Alamillo Road, San Acacia, NM 87831 - MLS# 1113491 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/nm/san-acacia/108-alamillo-rd/lid-P00800000HJtWO2EYYC7cRA3iCDW9pY3fyLRPWVS</url>
<content>108 Alamillo Road, San Acacia, NM 87831 - MLS# 1113491 - Coldwell Banker

 Local Realty Service Provided By: Coldwell Banker Legacy

See 6 photos

108 Alamillo Road, 

San Acacia, NM 87831

# $80,000

Bed

Bath

Sq Ft

# 1.40

Acres (Lot)

# Land

Active

Listed by

Jeffrey Rose

eXp Realty LLC.

505-554-3873

Last updated:

November 4, 2026, 07:44 PM

MLS#

1113491

NM SWMLS

# About This Land

108 Alamillo Road

Beautiful, secluded 1.401-acre level lot located in the historic Sevilleta Land Grant in Alamillo, Socorro County, NM ready for your new home. Striking views of both Polvadera Mountain and Ladron Peak. New septic system to support a 3 bedroom home. Community water (San Acacia Mutual Domestic Water Consumers Association (MDWCA) with 2 spigots. and electricity provided by Socorro Electric Coop. Ditch access to BLM land. The property sits between Alamillo Road and the west boundary of the Alamillo Acequia. Great horse property.

# Land Facts

Description/Design:

Land

Lot Size (Acres)

1.40

MLS #:

Last Updated:

November 4, 2026, 07:44 PM

Added:

2 day(s) ago

# Finances & Disclosures

Price:

$80,000</content>
</result>

<result id="2">
<title>108 Alamillo Rd, San Acacia, NM 87831 | MLS# 1113491 Mrgcd Map 147 | ez Home Search</title>
<url>https://www.ezhomesearch.com/propertydetails/us/nm/san-acacia/108-alamillo-road-87831/1113491/</url>
<content>108 Alamillo Rd, San Acacia, NM 87831 | MLS# 1113491 Mrgcd Map 147 | ez Home Search

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

## 108 Alamillo Rd , San Acacia, NM 87831 

 $80,000 

FULLSCREEN

 

 

 

 

 

 

 $80,000 

 Est. $/mo — See mortgage calculator 

# 108 Alamillo Rd , San Acacia, NM 87831 

Status:
: Active 

Neighborhood: 
: Mrgcd Map 147

County: 
: Socorro

Listed By:
: Jeffrey Rose - EXP Realty LLC 

Agent Phone:
: (505) 205-4175 (5052054175)

Agent Email:
: jeff.rose@exprealty.com

Sponsoring Broker: Edward Donovan, Continental Real Estate Group, Inc

Beautiful, secluded 1.401-acre level lot located in the historic Sevilleta Land Grant in Alamillo, Socorro County, NM ready for your new home. Striking views of both Polvadera Mountain and Ladron Peak. New septic system to support a 3 bedroom home. Community water (San Acacia Mutual Domestic Water Consumers Association (MDWCA) with 2 spigots. and electricity provided by Socorro Electric Coop. Ditch access to BLM land. The property sits between Alamillo Road and the west boundary of the Alamillo Acequia. Great horse property.

## Highlights

- Land
- 1.4 Acre Lot
- 6 days on Market

## Map 

## Architecture, Features & Amenities 

## Property Features 

- Acres
: 1.4
- Lot Features
: Level, Cleared, Views, Other, See Remarks
- Utilities
: Electricity Connected, Water Connected, Natural Gas Not Available

## Community & School Information 

- Area
: 621 - South Socorro
- County
: Socorro
- City
: San Acacia
- Neighborhood
: Mrgcd Map 147
- Zip Code
: 87831

...

How long has this property been on the market? 

 108 Alamillo Rd was listed on November 01, 2026, which means it's been on the market for 6 days. 

 What is the lot size of this property? 

 108 Alamillo Rd sits on a 1.4-acre lot, which is 60,984 square feet.

...

Is 108 Alamillo Rd still available for sale? 

 Yes, this home is still available! Click the ♥ to favorite it so you don't miss any changes—or ask our local expert to schedule a time to see it in person. 

Last Updated: November 07, 2026 at 01:26PM | Source: Southwest MLS (Greater Albuquerque Association of REALTORS) | MLS#: 1113491</content>
</result>

<result id="3">
<title>108 Alamillo Road, San Acacia Property Listing: MLS® #1113491</title>
<url>https://www.nmhousesearch.com/listing/1113491-108-alamillo-road-san-acacia-nm-87831/</url>
<content>108 Alamillo Road, San Acacia Property Listing: MLS® #1113491

 

 

 

 

 View Gallery 

# 108 Alamillo Road, San Acacia, NM

 $80,000 

 1.40 

 Acres 

## About 108 Alamillo Road

Beautiful, secluded 1.401-acre level lot located in the historic Sevilleta Land Grant in Alamillo, Socorro County, NM ready for your new home. Striking views of both Polvadera Mountain and Ladron Peak. New septic system to support a 3 bedroom home. Community water (San Acacia Mutual Domestic Water Consumers Association (MDWCA) with 2 spigots. and electricity provided by Socorro Electric Coop. Ditch access to BLM land. The property sits between Alamillo Road and the west boundary of the Alamillo Acequia. Great horse property.

## Features of 108 Alamillo Road 

| MLS® # | 1113491 |
| --- | --- |
| Price | $80,000 |
| Acres | 1.40 |
| Type | Land |
| Status | Active |

## Community Information 

| Address | 108 Alamillo Road |
| --- | --- |
| Area | 621 - South Socorro |
| Subdivision | Mrgcd Map 147 |
| City | San Acacia |
| County | Socorro |
| State | NM |
| Zip Code | 87831 |

## Amenities 

| Utilities | Electricity Connected, Natural Gas Not Available, Water Connected |
| --- | --- |
| Is Waterfront | No |
| Has Pool | No |

...

| Fireplace | No |
| --- | --- |

## Additional Information 

| Date Listed | November 3rd, 2026 |
| --- | --- |
| Days on Market | 6 |
| RE / Bank Owned | No |</content>
</result>

<result id="4">
<title>108 Alamillo Road, San Acacia, NM 87831 Other for Sale - realestate.com.au</title>
<url>https://www.realestate.com.au/international/us/108-alamillo-road-san-acacia-nm-110120995959/</url>
<content>108 Alamillo Road, San Acacia, NM 87831 Other for Sale - realestate.com.au

# 108 Alamillo Road, San Acacia, NM 87831

LATEST

Other

AUD $114,083

USD $80,000

Published on: 04 Nov 2026 Last updated on: 04 Nov 2026

- 8

### Land, San Acacia, NM

108 Alamillo Road, San Acacia, NM 87831

```
Beautiful, secluded 1.401-acre level lot located in the historic Sevilleta Land Grant in Alamillo, Socorro County, NM ready for your new home. Striking views of both Polvadera Mountain and Ladron Peak. New septic system to support a 3 bedroom home. Community water (San Acacia Mutual Domestic Water Consumers Association (MDWCA) with 2 spigots. and electricity provided by Socorro Electric Coop. Ditch access to BLM land. The property sits between Alamillo Road and the west boundary of the Alamillo Acequia. Great horse property.
```

## Property Details

### Basic Info

Property Type Other

Listing Status Active

Land Size 5,665.60 m 2 

County Socorro

Parcel ID 000000

Provider Southwest MLS

Subdivision Mrgcd Map 147

Brokerage Office Name exp realty, llc

Brokerage Office Phone (505) 328-4892

Neighbourhoods Mrgcd Map 147

Address 108 Alamillo Road, San Acacia, NM 87831

Jeffrey Rose

+1 505-205-4... (+1 505-205-4175) WhatsApp</content>
</result>

<result id="5">
<title>1 South Alamillo Road, San Acacia, NM 87831 | MLS #1094438</title>
<url>https://www.compass.com/homedetails/1-S-Alamillo-Rd-San-Acacia-NM-87831/2FFXS2_pid/</url>
<content>1 South Alamillo Road, San Acacia, NM 87831 | MLS #1094438

$284,900

2 beds 2 baths 1,150 sqft$248/sqft

1 South Alamillo Road, San Acacia, NM 87831

Est: $1,526/mo Get pre-approved

View listing location on map

## Description

Beautiful Property just under 2 acres with income producing opportunity with an RV Park on site and an additional 650sf unfinished apartment! See this property TODAY! Beautiful Property just under 2 acres with income producing opportunity with an RV Park on site and an additional 650sf unfinished apartment! See this property TODAY!

LISTING UPDATED: 07/21/2026 05:18 PM

...

## Property Details for 1 South Alamillo Road

Status

Active

MLS #

Days on Market

257

Taxes

$931 / year

HOA Fees

-

Condo/Co-op Fees

-

Property Type

Single Family

MLS Type

Residential / Detached

Year Built

2010

Lot Size

1.81 AC / 78,626 SF

County

Socorro County

Zoning

Out of MLS Area

Zoning Description

R-1

...

- Building Area Total: 1150.0
- Has Land Lease: No

- Living Area: 1150.0
- New Construction: No
- Has Property Attached: No
- Property Condition: Resale
- Property Sub Type: Detached
- Property Sub Type Additional: Detached
- Property Type: Residential
- Universal Property Id: US-35053-N-R006655-R-N
- Year Built: 2010

Building Features

- Construction Materials: Adobe, Frame
- Levels: One

- Other Structures: Outbuilding, Other, See Remarks

Green Features

- Green Energy Generation: None

Utilities

- Sewer: Septic Tank
- Utilities: Electricity Connected, Sewer Connected, Water Connected

- Water Source: Private, Well

Interior Features

- Appliances: Built In Electric Range, Dryer, Refrigerator, Washer
- Has Basement: No

...

- Has Cooling: Yes

...

- Heating: Electric

...

| Date | Event & Source | Price | Appreciation |
| --- | --- | --- | --- |
| Jul 21, 2026 | Price Change Southwest MLS #1094438 | $284,900 | — |
| Nov 10, 2025 | Listed (Active) Southwest MLS #1094438 | $304,900 | — |</content>
</result>
---


### Turn 70 (Function)
[tool_response]
# Content from https://www.kayvankampen.com/realestate/details/24265218/8504-us-highway-166-arkansas-city-ks-67005

Page image: https://www.kayvankampen.com/realestate/img/no-photo-available.jpg

8504 US Highway 166 | RE/MAX Kansas-Missouri

- 2.60 acres

8504 US Highway 166 Arkansas City, KS 67005

Vacant Land

Sold-Inner Office 

 Sold by Summit Realty

Sold-Inner Office on 11/19/2021

- Photo Gallery

Images
- Share

Share

A great piece of rural land with 2 septic tanks, 3 spaces for RV parking(2 -50 AMP and 1-30 AMP)detached 2 car garage and a 35x18 covered farm shed.Four large producing Pecan trees and one Walnut tree and the area is surrounded by farm land. Want to get away for the weekend or need a place to park your camper or RV- Here it is!!!!Call the listing agent for more information and take a walk on this neat and clean area.(There is a small travel trailer on this property that can be purchased for $3000.00 if Buyer wants it to stay. It is hooked up to the septic and has a laundry, bedroom and toilet/vanity)This could also be a great investment property!!

- Property Type

Land
- Lot

2.60 acres

### General

- Association: No

#### School Information

#### Listing Information

- County Or Parish: Cowley
- MLS Area Major: SCKMLS
- Subdivision Name: NONE LISTED ON TAX RECORD

#### Tax Information

- Tax Annual Amount: 253
- Tax Year: 2020

#### General Information

- Ownership: Individual
- Parcel Number: 18294-20-0-00-00-011.00-0
- Property Sub Type: Unimproved Land
- Property Type: Land
- Zoning: Rural

- Lot Size Acres: 2.6
- Lot Size Area: 113256
- Topography: Level

#### General Information

- Other Structures: Garage(s)
- Road Frontage Type: Paved Road,Highway
- Sewer: Septic Tank
- Utilities: Electricity Available

### Schools

Jefferson Elementary

- Grades: PK-05
- Public

Arkansas City Middle School

- Grades: 06-08
- Public

Arkansas City High

- Grades: 09-12
- Public

School data courtesy of LiveBy, Inc.

Ratings are based on a scale of 1-5, with 5 being the highest rating and 1 being the lowest rating. The schools displayed on this website are for informational purposes only and may not represent a complete or up-to-date list. School assignments are subject to change and should be verified directly with the local school district. Please contact the appropriate school district to confirm school zoning and enrollment eligibility for this property.

### Turn 71 (Function)
[tool_response]
# Content from https://canaanrealtyny.com/ny/springwater/8804-becker-road/

Page image: https://cdn-nysamls.roveridx.com/S1689467/08262026173244_1024_0.webp

8804 Becker Road Springwater NY 14572 | MLS #S1689467

# 8804 Becker Road Springwater NY 14572 | MLS #S1689467

8804 Becker Road

Springwater, NY, 14572

$56,900

 Beds

0 Baths

0 SqFt

1.4 Acres

Discover your own private getaway with this 1.4-acre wooded recreational property in Springwater NY in the Finger Lakes region. With year-round access from a town-maintained paved road and major improvements already in place, this property is ideal for a hunting camp, weekend retreat, RV base, tiny home project, or future cabin getaway. Unlike many vacant land listings, this property comes equipped with valuable infrastructure including a drilled well, active electric service, septic holding tank, 30-amp RV hookup, and Level 2 EV charger. A rustic 10 x 14 cabin with loft and deck provides a comfortable place to relax, while a separate 10 x 10 storage shed offers additional space for equipment and outdoor gear. Additional features include a 100-amp electric service, gravel driveway off from a fully-maintained and paved road, solar-powered electric gate with remotes, fire pit area, Spectrum internet availability, and plenty of mature timber throughout the property. A survey map is included, and the existing septic setup provides a strong foundation for future improvements. Located near state land for convenient access to hunting, fishing, boating, hiking, skiing, and year-round recreation in the Finger Lakes region. Popular nearby attractions include Canandaigua Lake, Hemlock Lake, Canadice Lake, Conesus Lake, Bristol Mountain, Swain Resort, and Hunt Hollow. Whether you’re searching for Finger Lakes land for sale, a New York hunting property, a cabin retreat, or an RV-ready recreational property, this unique offering delivers privacy, convenience, and exceptional value in one of Upstate New York’s most desirable outdoor destinations. All oil, gas, mineral and timber rights transfer.

### Property Details

Price: $56,900

Status: Active

Beds: 0

Baths: 0

Type: Land

Subtype: Cabin

Neighborhood: springwater244800

Listed Date: Jun 10, 2026

Lot Size: 1 acres

Wooded Springwater-244800 Springwater244800 Wayland-cohocton

8804 Becker Road

Springwater, NY

### Allen T. Olmsted

#### Real Estate Broker

Canaanrealtyny@gmail.com

### Schools

School District: Wayland-Cohocton

### Exterior

Exterior Features Gravel Driveway

Lot Features Rectangular, Rectangular Lot, Rural Lot, Level, Wooded

Other Structures Other, See Remarks

### Financial

Taxes $251

### Map

Click here for larger map

### Community

- Address 8804 Becker Road Springwater NY
- City Springwater
- County Livingston
- Zip Code 14572

### Turn 72 (Function)
[tool_response]
Error fetching URL https://www.compass.com/homedetails/River-Rd-Manistique-MI-49854/28KM2O_pid/: Error fetching URL, status code: 406 Not Acceptable

### Turn 73 (Assistant)
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- offset: 80
- limit: 220
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- offset: 80
- limit: 150
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.coldwellbanker.com/nm/san-acacia/108-alamillo-rd/lid-P00800000HJtWO2EYYC7cRA3iCDW9pY3fyLRPWVS"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.edinarealty.com/realestate/details/85475995/16876-southview-trail-stone-lake-wi-54876"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.bhgre.com/home/detail/ks/arkansas-city/8504-us-highway-166/lid-P00800000GvGZc1bJaU2oNeaW0a8pZ8hwQVAz8m1"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.coldwellbanker.com/az/golden-valley/3224-s-amythest-rd/lid-P00800000HFZascU0d2ZvhlYA5gYz5zrjdby6nfi"}

### Turn 74 (Function)
[tool_response]
... 79 lines not shown ...
    80|            ["HOA / POA", "Hard no"],
            ["Clock", "~30 min of a city or large town"],
            ["Snow", "Optional"],
            ["Zoning", "Live in RV + guest pad + STR tiny house"],
            ["Cash", "~$100k preferred. Ceiling ~$300k. Do not spend emergency $35k or retirement."],
          ]}
        />
      </Stack>

      <Stack gap={8}>
    90|        <H2>Ranked Active board</H2>
        <Text>
          Rank is fit, then time-to-close. Status re-fetched 10 Nov late
          evening. Hilham is still off the Active board. Pedestal not
          required. Call remaining agents before treating status as live.
        </Text>
        <Table
          headers={[
            "Rank",
            "Listing",
   100|            "State",
            "Price",
            "Acres",
            "Power + septic",
            "Clock",
            "Gap",
          ]}
          columnAlign={[
            "right",
            "left",
   110|            "left",
            "right",
            "right",
            "left",
            "left",
            "left",
          ]}
          rowTone={[
            "info",
            "warning",
   120|            "warning",
            "warning",
            "neutral",
            "neutral",
            "neutral",
          ]}
          rows={[
            [
              "1",
              <Link href="https://www.compass.com/homedetails/291-County-Road-804-Gainesville-MO-65655/2DZT13_pid/">
   130|                291 CR 804, Gainesville
              </Link>,
              "MO tax",
              "$55,000",
              "3.33",
              "Electric + well + septic/lagoon; RV pad",
              "Gainesville ~5 min; Mountain Home AR ~39 min",
              "Still Active (CB 8 Nov). Best remaining under-cap with an RV pad.",
            ],
            [
   140|              "2",
              <Link href="https://bluegrassteam.com/property/94-1720108-1330-River-Rd-Clarkson-KY-42726/">
                1330 River Rd, Clarkson
              </Link>,
              "KY tax",
              "$40,000",
              "1.33",
              "Public water + electric + septic in",
              "Elizabethtown ~33 min",
              "MLS 1720108 still Active (CB 30 Oct). Skip adjacent MLS 1720104 (2.24 ac, power at road).",
   150|            ],
            [
              "3",
              <Link href="https://rivers.realty/mo-real-estate/silva/0-wayne-213-mls-26061620">
                0 Wayne 213, Silva
              </Link>,
              "MO tax",
              "$54,900",
              "2.04",
              "Electric + well + septic tank",
   160|              "~45 min Poplar Bluff / Farmington",
              "Clock is the gap. No HOA. Listed 23 Sep. Still Active 10 Nov.",
            ],
            [
              "4",
              <Link href="https://www.thfre.com/property/3309049/">
                737 Lee Hollow Rd, Indian Mound
              </Link>,
              "TN 0-tax",
              "$73,000",
   170|              "7.64",
              "Electric, well, septic; mobile as-is",
              "Clarksville ~28–33 min",
              "Still Active. Accepted offer + 48-hr ROFR still in remarks.",
            ],
            [
              "5",
              <Link href="https://www.soldbyfarley.com/property/243934/">
                706 Topside Dr, Spencer
              </Link>,
   180|              "TN 0-tax",
              "$119,000",
              "6.5",
              "Septic + dual 50/30/20-amp pads",
              "Likely over 30 min of a real city",
              "Under $300k ceiling. Slack only if it drops below $119k.",
            ],
            [
              "6",
              <Link href="https://theknoxfox.com/home/819-jama-way-maryville-tn-37803-7114aec3">
   190|                819 Jama Way, Maryville
              </Link>,
              "TN 0-tax",
              "$154,900",
              "5",
              "Utility electric + septic on lot",
              "Maryville ~10 min; Knoxville ~20–25 min",
              "New this pull. Pedestal not required. Weather head damaged. Water leak.",
            ],
            [
   200|              "7",
              <Link href="https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/">
                16471 Hwy 20, Casper
              </Link>,
              "WY 0-tax",
              "$240,000",
              "40",
              "200-amp, septic with 3 dumps, 50-amp + 3×30-amp",
              "Casper ~12 miles",
              "Still Active (CB 5 Nov). Stretch under the $300k ceiling.",
   210|            ],
          ]}
        />
      </Stack>

      <Card>
        <CardHeader trailing={<Pill tone="warning" size="sm">Expired</Pill>}>
          Hilham TN is off the Active board
        </CardHeader>
        <CardBody>
   220|          <Stack gap={12}>
            <Text>
              Compass MLS history: KAARMLS 1333829 Expired 25 Sep 2026. That
              was the cleanest unzoned under-cap lot (2.5 ac, septic + power +
              water tap, Livingston ~10 min). Syndication still showing Active
              is stale. Watch for a relist; do not write an offer on a dead MLS
              number.
            </Text>
          </Stack>
        </CardBody>
   230|      </Card>

      <Card>
        <CardHeader trailing={<Pill tone="info" size="sm">Call these</Pill>}>
          Remaining under-cap Actives
        </CardHeader>
        <CardBody>
          <Stack gap={12}>
            <Text>
              Gainesville MO $55k: still Active. 3.33 acres, well, septic or
   240|              lagoon, electric, RV pad, no HOA. Riley Collins 417-712-1924.
              Mountain Home AR is ~39 minutes.
            </Text>
            <Text>
              Clarkson KY $40k: MLS 1720108 still Active. 1.33 acres, public
              water, electric, septic. Ashlie Pearce 502-536-9036. Skip the
              adjacent 2.24-ac MLS 1720104 (power at the road). Elizabethtown
              ~33 min. Call Grayson County Planning at (270) 259-2104 before
              RV/STR.
            </Text>
   250|            <Text>
              Silva MO $54.9k: new this pull. 2.04 acres, electric, well,
              septic tank, no HOA. Clock ~45 min to Poplar Bluff. Libby Clark,
              Poplar Bluff Realty.
            </Text>
            <Text>
              Lee Hollow TN $73k: THFRE still Active 10 Nov with the same
              accepted-offer / 48-hour ROFR language. Alison Seay 931-542-7882.
              Clarksville ~30 min. Unzoned Stewart County.
            </Text>
   260|          </Stack>
        </CardBody>
      </Card>

      <Stack gap={8}>
        <H2>Dropped this pull (not tax or snow)</H2>
        <Table
          headers={["Place", "Looked like", "Why it is out"]}
          rowTone={[
            "danger",
   270|            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
   280|            "danger",
            "danger",
            "danger",
            "danger",
          ]}
          rows={[
            [
              <Link href="https://www.compass.com/homedetails/174-Turkey-Town-Rd-Hilham-TN-38568/S3V8G_pid/">
                174 Turkey Town Rd, Hilham TN
              </Link>,
   290|              "$76k, 2.5 ac, septic + power + water, unzoned",
              "Expired 25 Sep 2026 (KAARMLS 1333829). Syndication still stale-Active.",
            ],
            [
              <Link href="https://www.choosecapstone.com/land/rlt/3610874/3170-richland-harbor-rd-waverly-tn-37185">
                3170 Richland Harbor Rd, Waverly TN
              </Link>,
              "$125k pad + 50-amp + septic",
              "Sold ~30 Oct 2026 for $107,900.",
            ],
... 126 lines not shown ...

### Turn 75 (Function)
[tool_response]
... 79 lines not shown ...
    80|            "neutral",
          ]}
          rows={[
            [
              "1",
              <Link href="https://www.compass.com/homedetails/291-County-Road-804-Gainesville-MO-65655/2DZT13_pid/">
                291 CR 804, Gainesville MO
              </Link>,
              "$55,000",
              "3.33",
    90|              "Electric + well + septic/lagoon; RV pad",
              "Still Active (CB 8 Nov). Mountain Home AR ~39 min.",
            ],
            [
              "2",
              <Link href="https://bluegrassteam.com/property/94-1720108-1330-River-Rd-Clarkson-KY-42726/">
                1330 River Rd, Clarkson KY
              </Link>,
              "$40,000",
              "1.33",
   100|              "Public water + electric + septic in",
              "MLS 1720108 still Active (CB 30 Oct). Do not use the adjacent 2.24-ac MLS 1720104 (power at road, no septic).",
            ],
            [
              "3",
              <Link href="https://rivers.realty/mo-real-estate/silva/0-wayne-213-mls-26061620">
                0 Wayne 213, Silva MO
              </Link>,
              "$54,900",
              "2.04",
   110|              "Electric + well + septic tank",
              "New this pull (listed 23 Sep). Clock is ~45 min to Poplar Bluff / Farmington.",
            ],
            [
              "4",
              <Link href="https://www.thfre.com/property/3309049/">
                737 Lee Hollow Rd, Indian Mound TN
              </Link>,
              "$73,000",
              "7.64",
   120|              "Electric, well, septic",
              "Still Active. Accepted offer + 48-hr ROFR still in remarks. Mobile on site as-is.",
            ],
            [
              "5",
              <Link href="https://www.soldbyfarley.com/property/243934/">
                706 Topside Dr, Spencer TN
              </Link>,
              "$119,000",
              "6.5",
   130|              "Septic + dual 50/30/20-amp pads",
              "Still $119k. Under $300k ceiling. No Slack price-drop ping.",
            ],
            [
              "6",
              <Link href="https://www.remax-midstates.com/realestate/details/118083678/910-mc-7097-flippin-ar-72634">
                910 MC 7097, Flippin AR
              </Link>,
              "$119,900",
              "6",
   140|              "50-amp RV pad + onsite septic + 200-amp",
              "New this pull. Cotter ~5 min. Rural water + sewer noted.",
            ],
            [
              "7",
              <Link href="https://theknoxfox.com/home/819-jama-way-maryville-tn-37803-7114aec3">
                819 Jama Way, Maryville TN
              </Link>,
              "$154,900",
              "5",
   150|              "Utility electric + septic on lot",
              "New this pull (pedestal not required). Weather head damaged. Water leak. Camper can hook up. Maryville ~10 min.",
            ],
            [
              "8",
              <Link href="https://www.compass.com/homedetails/1020-Rhodes-Rd-Bybee-TN-37713/TKGWU_pid/">
                1020 Rhodes Rd, Bybee TN
              </Link>,
              "$145,000",
              "5.39",
   160|              "Well + septic + 50-amp",
              "New this pull. Unrestricted. Newport / Morristown.",
            ],
            [
              "9",
              <Link href="https://www.soldbyfarley.com/property/245594/">
                186 Crockett Cemetery Rd, Jamestown TN
              </Link>,
              "$179,000",
              "9.27",
   170|              "200-amp building + septic",
              "New this pull. Shop for RV, not a house. Unrestricted.",
            ],
            [
              "10",
              <Link href="https://www.compass.com/homedetails/22-Old-Bullen-Gap-Rd-Blue-Ridge-GA-30513/QVYQT_pid/">
                22 Old Bullen Gap, Blue Ridge GA
              </Link>,
              "$189,900",
              "4.27",
   180|              "Two RV hookups + septic",
              "Still Active. Minutes from downtown Blue Ridge.",
            ],
            [
              "11",
              <Link href="https://bdgpartners.com/listing/mtrmls/3521011/Dover/234-Lower-Standing-Rock-Rd/">
                234 Lower Standing Rock Rd, Dover TN
              </Link>,
              "$235,000",
              "13.3",
   190|              "Power + well + septic + two RV hookups",
              "Revived at $300k ceiling. Garage + 10x20 building, not a house. MLS updated 10 Nov.",
            ],
          ]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>Viable house</H2>
        <Text>
   200|          Rank is site-built house plus city electric and septic. An RV
          pedestal is a plus, not a must. Contingent stays in this table.
          Mobile / manufactured homes are excluded. A basement would bump
          rank. Call the agent the same day before treating status as live.
        </Text>
        <Table
          headers={[
            "Rank",
            "Listing",
            "Price",
   210|            "Acres",
            "House",
            "Basement",
            "RV",
            "Gap",
          ]}
          columnAlign={[
            "right",
            "left",
            "right",
   220|            "right",
            "left",
            "left",
            "left",
            "left",
          ]}
          rowTone={["info", "warning", "warning", "neutral", "warning"]}
          rows={[
            [
              "1",
... 163 lines not shown ...

### Turn 76 (Function)
[tool_response]
Error fetching URL https://www.coldwellbanker.com/nm/san-acacia/108-alamillo-rd/lid-P00800000HJtWO2EYYC7cRA3iCDW9pY3fyLRPWVS: Error fetching URL, status code: 403 Forbidden

### Turn 77 (Function)
[tool_response]
# Content from https://www.edinarealty.com/realestate/details/85475995/16876-southview-trail-stone-lake-wi-54876

Page image: https://content.mediastg.net/media/global/search/TaxData-LDP.png

16876 Southview Trl, Stone Lake, WI 54876

# 16876 Southview Trl Stone Lake, WI 54876

Residential · 1.91 Acres · CREEK VIEW SUBD

 Off Market 

## 16876 Southview Trl Facts & Features

- Type Residential
- Lot 1.91 Acres

## Tax Data

### General

#### Tax Information

- Tax Year Assessed: 2025
- Total Assessed Value: 7300
- Total Assessed Value of Land: 7300
- Tax Billed Amount: 91.87

#### Census Information

- US Census Tract Code: 100400
- US Census Designated Block Group Code: 3
- US Census Designated Block Code: 3045

### Interior

#### General Information

- Bathroom Partial Count: 0
- Bedrooms Count: 0
- Rooms Count: 0
- Escalator: 0

### Exterior

#### Lot Information

- Lot Size Acres: 1.9100000
- Lot Size Square Feet: 83200.0000000

## 16876 Southview Trl Neighborhood

### Community

#### 54876 (Stone Lake) Demographics

51 Median Age

14 Population Density (per sq. mile)

28% College Educated

$58,750 Estimated Median Income

578 Estimated Total Home Owners

204 Estimated Total Renters

74% / 26% Estimated Owner / Renter Divide

2 Estimated Average Household Size

Community data courtesy of LiveBy, Inc.

### Schools

#### Elementary Schools

Public

Hayward Intermediate

- Grades: 03 - 05
- Enrollment: 327

Public

Hayward Primary

- Grades: PK - 02
- Enrollment: 403

#### Middle Schools

Public

Hayward Middle

- Grades: 06 - 08
- Enrollment: 340

#### High Schools

Public

Hayward High

- Grades: 09 - 12
- Enrollment: 522

School data courtesy of LiveBy, Inc. School ratings are based on a scale of 1-5, with 5 being the highest rating and 1 being the lowest rating.

## 16876 Southview Trl Market Data

### Based on the last 30 days in this zip code

$739,069 Average List Price

$351 Average Price per Square Foot

4 Properties Sold

89 Average Days on Market

10 Properties for Sale

Calculations provided by Reliance Network

6800 France Ave. S., Suite 230 Edina, MN 55435

### Turn 78 (Function)
[tool_response]
Error fetching URL https://www.bhgre.com/home/detail/ks/arkansas-city/8504-us-highway-166/lid-P00800000GvGZc1bJaU2oNeaW0a8pZ8hwQVAz8m1: Error fetching URL, status code: 403 Forbidden

### Turn 79 (Function)
[tool_response]
Error fetching URL https://www.coldwellbanker.com/az/golden-valley/3224-s-amythest-rd/lid-P00800000HFZascU0d2ZvhlYA5gYz5zrjdby6nfi: Error fetching URL, status code: 403 Forbidden

### Turn 80 (Assistant)
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- offset: 285
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- offset: 98
- limit: 20

### Turn 81 (Function)
[tool_response]
... 284 lines not shown ...
          rows={[
            [
              <Link href="https://www.compass.com/homedetails/174-Turkey-Town-Rd-Hilham-TN-38568/S3V8G_pid/">
                174 Turkey Town Rd, Hilham TN
              </Link>,
   290|              "$76k, 2.5 ac, septic + power + water, unzoned",
              "Expired 25 Sep 2026 (KAARMLS 1333829). Syndication still stale-Active.",
            ],
            [
              <Link href="https://www.choosecapstone.com/land/rlt/3610874/3170-richland-harbor-rd-waverly-tn-37185">
                3170 Richland Harbor Rd, Waverly TN
              </Link>,
              "$125k pad + 50-amp + septic",
              "Sold ~30 Oct 2026 for $107,900.",
            ],
   300|            [
              <Link href="https://searcy.remaxarkansas.com/realestate/details/142165265/1431-persimmon-pond-road-pocahontas-ar-72455">
                1431 Persimmon Pond Rd, Pocahontas AR
              </Link>,
              "$69.9k, 10 ac, well + septic + electric",
              "CARMLS Sold 28 Oct 2026 for $65k. Coldwell still stale-Active.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/5924-Adako-Rd-Lenoir-NC-28645/WY1B5_pid/">
                5924 Adako Rd, Lenoir NC
   310|              </Link>,
              "$59.5k, 1.55 ac, well + septic + electric, no HOA",
              "Caldwell RA-20: RV as a home needs 10 acres + a special-use permit.",
            ],
            [
              <Link href="https://homefinder.com/realestateandhomes-detail/1126-Rector-Corner-Rd_Marshall_NC_28753_M68208-00228">
                1126 Rector Corner, Marshall NC
              </Link>,
              "$79k, 1.5 ac, septic + electric",
              "Sold 17 Apr 2026.",
   320|            ],
            [
              <Link href="https://www.landwatch.com/sharp-county-arkansas-undeveloped-land-for-sale/pid/420439299">
                7 Asher Dr, Hardy AR
              </Link>,
              "$55k, 3.3 ac, septic + electric + well",
              "Closed 17 Jul 2026.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/11150-NW-78th-Ave-Chiefland-FL-32626/CFYKU_pid/">
   330|                11150 NW 78th, Chiefland FL
              </Link>,
              "4.19 ac, 200-amp, septic, two 30-amp RV spots",
              "Sold 18 Aug 2026 at $131k.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/1-Conine-Rd-Lakeland-GA-31635/2EXYP0_pid/">
                1 Conine Rd, Lakeland GA
              </Link>,
              "3–7 ac under $70k, no HOA, near Valdosta",
   340|              "Buyer installs well, septic, and power. Representative of the Lakeland tracts.",
            ],
            [
              <Link href="https://www.coldwellbanker.com/ak/ninilchik/63820-evergreen-ave/lid-P00800000HC8kDDGG4PQWY4NSiJxSurpjeMVbMR6">
                63820 Evergreen Ave, Ninilchik AK
              </Link>,
              "Fairbanks / Ninilchik ~$80k with septic + power",
              "Alaska is a hard no.",
            ],
            [
   350|              <Link href="https://www.compass.com/homedetails/48150-333rd-St-Jefferson-SD-57038/2G5HO8_pid/">
                48150 333rd St, Jefferson SD
              </Link>,
              "$88.5k, 2.5 ac, septic + rural water, near Sioux City",
              "Sold 28 May 2026.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/392-8-Mile-Rd-Riverton-WY-82501/LGO17_pid/">
                392 8 Mile Rd, Riverton WY
              </Link>,
   360|              "$75k, 6.7 ac, septic in, RV/tiny home allowed, no HOA",
              "Sold. Electric was at the road, not on the lot.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/95a-Par-2-Yerington-Nv-89447-Yerington-NV-89447/CNHHP_pid/">
                95A Par 2, Yerington NV
              </Link>,
              "10 ac, $39.9k, no HOA",
              "Power at street; septic needed. Representative of the NV raw-acreage cluster.",
            ],
   370|            [
              <Link href="https://www.compass.com/homedetails/19010-N-South-Bank-Rd-Nine-Mile-Falls-WA-99026/8LMBN_pid/">
                19010 N South Bank Rd, Nine Mile Falls WA
              </Link>,
              "10 ac, power + septic, $235k",
              "WA wages are 0% but this is not the $100k vacant cap.",
            ],
            [
              <Link href="https://www.granitenorthland.com/displayprop.php?Id=5078649">
                Lebanon NH 5.11 ac
   380|              </Link>,
              "$199k, electric at street",
              "NH is 0-tax and snows; it is not this budget.",
            ],
            [
              <Link href="https://garrettsrealty.com/home/1330-river-rd-clarkson-ky-42726-68e90496">
                1330 River Rd, Clarkson KY (2.24 ac)
              </Link>,
              "$38k, water + electric at the road",
              "MLS 1720104. Adjacent lot. No septic. Do not confuse with 1720108.",
   390|            ],
          ]}
        />
      </Stack>

      <Divider />

      <Stack gap={8}>
        <H2>Next move</H2>
        <H3>Call first</H3>
   400|        <Text>
          Gainesville (Riley Collins, 417-712-1924) and Clarkson MLS 1720108
          (Ashlie Pearce, 502-536-9036) on status, lagoon vs tank, and RV/STR.
          Lee Hollow only if the ROFR offer dies (Alison Seay, 931-542-7882).
        </Text>
        <H3>Daily Slack hunt</H3>
        <Text>
          v3 draft opened 7 Nov (vacant + house/RV). Confirm it is saved,
          9:00 local, and v2 is off. Spencer still $119k — no price-drop ping.
        </Text>
   410|        <H3>If you will stretch cash for the use-match</H3>
        <Text>
          Casper at $240k is the turnkey RV layout (three dumps, 50-amp) in a
          0-tax state. That is the 2028-house pool, not this $100k hunt, and
          it spends the cash-house money.
        </Text>
        <Text tone="secondary">
          Scan going forward: any US state except Alaska and Texas. Skip perc-only,
          electric-at-the-road-only, HOA/POA, and sub-acre lots. Say refresh
          to re-hit MLS.
   420|        </Text>
      </Stack>
    </Stack>
  );
}


### Turn 82 (Function)
[tool_response]
... 97 lines not shown ...
- Food is included on all of those (main dining + buffet); **alcohol is not** except **MSC Yacht Club** (Premium Extra in the fare). Carnival CHEERS! from Galveston starts **day 2**.
- **MSC Yacht Club Seascape 26 Sep 2027** (2 adults, taxes in, agency quote 15 Sep 2026): Interior Suite **~$2,130 pp**; Deluxe balcony **~$3,190 pp**; Grand **~$3,300 pp**. Confirm on mscruisesusa.com. Yacht Club gratuities may still apply (~$23 pp/night).
   100|
## Land hunt (this chat, 21 Sep 2026)

Musts: **Active or Contingent**; foreclosure/REO/auction scanned; vacant OK; **city/utility electric on the lot** (meter in; pedestal **not** required); septic in; **>1 acre**; **no HOA**; ~30 min of a city/large town; zoning for **live-in RV + guest RV + STR dwelling**. Vacant preferred **~$100k**. Hunt ceiling **~$300k** (10 Nov). Water later. **Snow optional. Taxed states in. Alaska out. Texas out.**

Live pull **10 Nov 2026 late evening** (pedestal not required; city electric on lot): Hilham still Expired. Vacant preferred-cap: Gainesville MO $55k; Clarkson KY 1720108 $40k; Silva MO $54.9k; Lee Hollow $73k ROFR. Stretch: Spencer $119k; Flippin $119.9k; Bybee $145k; **Maryville Jama Way $154.9k** (new under no-pedestal lock); Jamestown $179k; Bullen Gap $189.9k; Dover Standing Rock $235k. **Waverly Richland Harbor Sold ~30 Oct.** Spencer still $119k — no Slack ping. Gadsden still out (no septic). Canvas: `canvases/land-utilities-100k.canvas.tsx`. Watch: `land-utilities-watch.md`. Dropped rows stay linked.

**Two viable shapes:** (1) vacant land, no house, city electric + septic in, **~$100k** preferred, stretch to **~$300k**; (2) site-built house/cabin + city electric, **~$300k**. RV pedestal is a plus, not a must. No mobiles. Basement plus. Evening 10 Nov house: Sims $79k; Casper $240k; Paris shop $209.9k. Harriman Pending (out). Valley Head Contingent **stays in results**. **Foreclosure pass 10 Nov:** Alton MO 1640 CR 203 Active REO ranch $89.5k, 5 ac, well + septic, as-is. Canvas: `canvases/house-rv-250k.canvas.tsx`.

**Slack:** 13 Oct 2026 18:07 ET — v2 test posted `No new matches` to `#b2houselistings`. **7 Nov 2026:** v3 replacement draft opened in Automations (vacant ~$100k **and** house+RV ~$250k, no mobiles). After save: confirm 9:00 local, disable v2. Channel `#b2houselistings`. Spencer watch still $119k.
   110|
## Property search (21 Sep 2026)

Brooks asked for US land: 1+ acre, sewer / 50-amp / water RV hookups, existing casita or building, 30 minutes of a large town, then build a tiny house as home base and rent the RV with the casita.

Honest rank vs the income plan: **housing with a rental offset, not the $152k business.** One casita + one RV site is roughly **$10k–$25k net**. A licensed 20-site park can be a 2028 purchase; those listed this week at **$1M–$8M**.

Market: no live listing hit every requirement. Closest shapes were Texas — Dayton tiny + 3 RV pads ~$162k (may have sold), Breckenridge lake tiny + RV $229k (fails the 30-minute city clock), Bandera 3x 50-amp creek lot $400k (no casita, floodplain). “Sewer” on 1+ acre is almost always **septic**. Three occupied units (tiny house + casita + RV stay) often triggers **county RV-park rules**. Cleaner legal shape: owner lives on site; guests book **casita + pad as one stay**.
... 62 lines not shown ...

### Turn 83 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- old_string: Last updated: 2026-11-10 (foreclosure/REO/auction scan added)
- new_string: Last updated: 2026-11-10 (nationwide equal search; AK and TX still out)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- old_string: - Region: **temperate four-season** belt; **~4–6 inches of snow a year** preferred (light winter, not a snowpack). Hunt: TN valleys, NC piedmont/west valleys, northern AR, northern GA. Out: **all Texas** (10 Nov 2026); Gulf heat; Northeast snowbelt (~50 in+).
- new_string: - Region: **all US states except Alaska and Texas**, equal weight (locked 10 Nov 2026). No priority belt. Temperate / ~4–6 inches of snow is a **plus**, not a skip. Out: **Alaska**, **all Texas**.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- old_string: Working hunt: TN valleys, NC piedmont/west valleys, northern AR, northern GA. Existing dwelling so the $30k is not a second house.
- new_string: Working hunt: nationwide minus Alaska and Texas. Existing dwelling so the $30k is not a second house.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- old_string: - **State tax (updated 30 Sep 2026):** states **with** a wage income tax are in. 0% wage tax is a plus, not a must. **Alaska out** (Brooks, 21 Sep). **Texas out** (Brooks, 10 Nov 2026). Florida may return if the other musts fit.
- new_string: - **Map (locked 10 Nov 2026):** every US state **except Alaska and Texas**, searched with **equal weight**. No TN/AR/MO/KY (or NC/GA) priority belt. 0% wage tax is a plus, not a must. Florida and the Northeast are in if the lot locks fit.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- old_string: Musts: **Active or Contingent**; foreclosure/REO/auction scanned; vacant OK; **city/utility electric on the lot** (meter in; pedestal **not** required); septic in; **>1 acre**; **no HOA**; ~30 min of a city/large town; zoning for **live-in RV + guest RV + STR dwelling**. Vacant preferred **~$100k**. Hunt ceiling **~$300k** (10 Nov). Water later. **Snow optional. Taxed states in. Alaska out. Texas out.**
- new_string: Musts: **Active or Contingent**; foreclosure/REO/auction scanned; vacant OK; **city/utility electric on the lot** (meter in; pedestal **not** required); septic in; **>1 acre**; **no HOA**; ~30 min of a city/large town; zoning for **live-in RV + guest RV + STR dwelling**. Vacant preferred **~$100k**. Hunt ceiling **~$300k** (10 Nov). Water later. **Snow optional. Taxed states in. Alaska out. Texas out. Map: all remaining US states, equal weight — no priority belt** (locked 10 Nov 2026).
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- old_string: Live pull **10 Nov 2026 late evening** (pedestal not required; city electric on lot):
- new_string: **Nationwide equal search locked 10 Nov 2026 evening:** queries no longer prefer TN / AR / MO / KY / NC / GA. First equal-weight pass: St. David AZ $91k (septic + electric on site, CC&R field yes); San Acacia NM $80k (new septic, electric connected); Arkansas City KS $50k Contingent (flood + industrial); Springwater NY $56.9k (holding tank). Golden Valley AZ Sold 6 Nov. Stone Lake WI Off Market.

Live pull **10 Nov 2026 late evening** (pedestal not required; city electric on lot):
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: Last live check: **10 Nov 2026, late evening ET** (foreclosure/REO/auction pass added). Hunt ceiling **~$300k**. Vacant preferred **~$100k**. RV pedestal not required.
- new_string: Last live check: **10 Nov 2026, late evening ET** (nationwide equal search; AK/TX out). Hunt ceiling **~$300k**. Vacant preferred **~$100k**. RV pedestal not required.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: - **State tax:** allowed. 0% wage tax is a plus, not a must. **Alaska out** (Brooks lock). **Texas out** (Brooks, 10 Nov 2026). Florida may return if the other musts fit.
- new_string: - **Map (locked 10 Nov 2026):** all US states except **Alaska** and **Texas**, **equal query weight**. No TN/AR/MO/KY (or NC/GA) priority belt. 0% wage tax is a plus, not a must. Florida and the Northeast are in if the other locks fit.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: | 174 Turkey Town Rd, Hilham TN | KAARMLS 1333829 | — | **Expired 25 Sep 2026** (watch for relist; syndication still stale-Active) | https://www.compass.com/homedetails/174-Turkey-Town-Rd-Hilham-TN-38568/S3V8G_pid/ |
- new_string: | 174 Turkey Town Rd, Hilham TN | KAARMLS 1333829 | — | **Expired 25 Sep 2026** (watch for relist; syndication still stale-Active) | https://www.compass.com/homedetails/174-Turkey-Town-Rd-Hilham-TN-38568/S3V8G_pid/ |
| TBD N Hwy 80, St. David AZ | TAR 22610602 | Under | Active $91k · 9.01 ac · septic + electric on site · no HOA (CC&R field yes) | https://www.teamalandsandy.com/real-estate/tbd-n-highway-80-st-david-az-85630/22610602/195172650 |
| 108 Alamillo Rd, San Acacia NM | SWMLS 1113491 | Under | Active $80k · 1.4 ac · new 3-bed septic · electricity connected | https://www.nmhousesearch.com/listing/1113491-108-alamillo-road-san-acacia-nm-87831/ |
| 8504 US Hwy 166, Arkansas City KS | SCKMLS 668434 / 669904 | Under | **Contingent** $50k · 2.62 ac · electric + two septics + RV hookups · flood + industrial | https://www.remax.com/ks/arkansas-city/home-details/8504-us-highway-166-arkansas-city-ks-67005/17852369970176108818/M00000277/668434 |
| 8804 Becker Rd, Springwater NY | NYSAMLS S1689467 | Under | Active $56.9k · 1.4 ac · 100-amp + 30-amp RV · **septic holding tank** | https://canaanrealtyny.com/ny/springwater/8804-becker-road/ |
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: - Tennessee unrestricted land septic installed electric meter acreage under $100000 Active
- Tennessee unrestricted land septic installed electric acreage under $100000 Active
- Missouri Kentucky Arkansas North Carolina land septic installed electric 2 acres under $100000 Active no HOA
- Florida land septic well electric 2 acres under $100000 Active no HOA
- Casper OR Cheyenne WY land septic RV hookup under $300000 Active
- Tennessee Arkansas Missouri cabin OR land RV 50-amp septic under $300000 Active no HOA
- bank owned OR REO OR HUD land OR house septic electric acres Tennessee Kentucky Missouri Arkansas Active under $300000
- Auction.com OR HUD HomeStore OR Homepath acreage septic electric Tennessee Kentucky Arkansas Missouri

Skip: perc-only, electric-at-the-road-only, HOA/POA lake lots, 1.00 acre, Sold/Pending/Expired, Alaska, **all Texas**. Do **not** skip Contingent.
- new_string: - vacant land septic installed electric meter acreage under $100000 Active no HOA (rotate all US regions except AK/TX)
- vacant land septic installed electric acres under $300000 Active no HOA Pacific Northwest Mountain West Midwest Northeast Southeast
- site built cabin house 2 acres septic electric Active under $300000 no manufactured no HOA (rotate all US regions except AK/TX)
- bank owned OR REO OR HUD land OR house septic electric acres Active under $300000 no HOA (nationwide minus AK/TX)
- Auction.com OR HUD HomeStore OR Homepath acreage septic electric nationwide minus Alaska Texas

Skip: perc-only, electric-at-the-road-only, HOA/POA lake lots, 1.00 acre, Sold/Pending/Expired, Alaska, **all Texas**. Do **not** skip Contingent. Do **not** skip a region because it is outside TN/AR/MO/KY.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: **767 Wichser Rd Gruetli-Laager TN**
- new_string: **3224 S Amethyst Rd Golden Valley AZ** (CB Sold 6 Nov 2026); **16876 Southview Trl Stone Lake WI** (Edina Off Market); **767 Wichser Rd Gruetli-Laager TN**
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\rv-casita-watch.md
- old_string: - Climate: temperate four seasons; **~4–6 in snow/year** (annual total / a few light events, not weeks of pack). Hunt: **TN valleys, NC piedmont/west valleys, northern AR, northern GA**. Out: **all Texas** (Brooks, 10 Nov 2026); Gulf heat; Northeast snowbelt (~50 in+).
- new_string: - Map: **all US states except Alaska and Texas**, equal weight (locked 10 Nov 2026). Temperate / ~4–6 in snow is a plus, not a skip. Out: **Alaska**, **all Texas**.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\rv-casita-watch.md
- old_string: - Tennessee cabin OR shop RV 50-amp acreage for sale under $200000 Active
- Murphy NC OR Cherokee County NC RV lot 1 acre septic Active under $200000
- northern Arkansas Harrison OR Mountain View cabin RV hookup acreage under $200000
- Blue Ridge OR Ellijay GA 50 amp RV acreage for sale Active under $250000

Skip: <1 acre, HOA campground lots as destination, Sold/Pending, **all Texas**, Gulf heat, NY snowbelt.
- new_string: - cabin OR shop RV 50-amp acreage septic electric for sale under $200000 Active (rotate all US regions except AK/TX)
- vacant or house 1 acre septic RV lot Active under $200000 no HOA nationwide minus Alaska Texas

Skip: <1 acre, HOA campground lots as destination, Sold/Pending, **all Texas**, **Alaska**. Do not skip a region for climate.

### Turn 84 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md has been updated.

### Turn 85 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md has been updated.

### Turn 86 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md has been updated.

### Turn 87 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md has been updated.

### Turn 88 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md has been updated.

### Turn 89 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md has been updated.

### Turn 90 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 91 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 92 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 93 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 94 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 95 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\rv-casita-watch.md has been updated.

### Turn 96 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\rv-casita-watch.md has been updated.

### Turn 97 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:           Live refresh 10 Nov 2026, late evening ET. Vacant preferred ~$100k. Hunt
          ceiling ~$300k. City/utility electric on the lot is required; an RV
          pedestal is not. Vacant with no house is a full option, not a
          fallback.
          Any US state except Alaska and Texas. Snow is optional. State income tax is
          allowed. Active or Contingent. Housing + rental offset, not the $152k
          business.
- new_string:           Live refresh 10 Nov 2026, late evening ET. Vacant preferred ~$100k. Hunt
          ceiling ~$300k. City/utility electric on the lot is required; an RV
          pedestal is not. Vacant with no house is a full option, not a
          fallback.
          All US states except Alaska and Texas, equal weight — no priority
          belt. Snow is optional. State income tax is
          allowed. Active or Contingent. Housing + rental offset, not the $152k
          business.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:         <Stat value="4" label="Active under cap" />
- new_string:         <Stat value="8" label="Under $100k on board (incl. Contingent)" />
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:             ["In", "All US states except Alaska and Texas"],
            ["Alaska", "Hard no"],
            ["Texas", "Hard no (locked 10 Nov 2026)"],
- new_string:             ["In", "All US states except Alaska and Texas, equal weight"],
            ["Priority belt", "Removed 10 Nov 2026. TN/AR/MO/KY is not first."],
            ["Alaska", "Hard no"],
            ["Texas", "Hard no (locked 10 Nov 2026)"],
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:           Rank is fit, then time-to-close. Status re-fetched 10 Nov late
          evening. Hilham is still off the Active board. Pedestal not
          required. Call remaining agents before treating status as live.
- new_string:           Rank is fit, then time-to-close. Nationwide equal-weight pass 10 Nov
          evening. Hilham is still off the Active board. Pedestal not
          required. Call remaining agents before treating status as live.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:           rowTone={[
            "info",
            "warning",
            "warning",
            "warning",
            "neutral",
            "neutral",
            "neutral",
          ]}
- new_string:           rowTone={[
            "info",
            "warning",
            "warning",
            "warning",
            "warning",
            "warning",
            "warning",
            "warning",
            "neutral",
            "neutral",
            "neutral",
          ]}
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:               "Still Active. Accepted offer + 48-hr ROFR still in remarks.",
            ],
            [
              "5",
              <Link href="https://www.soldbyfarley.com/property/243934/">
- new_string:               "Still Active. Accepted offer + 48-hr ROFR still in remarks.",
            ],
            [
              "5",
              <Link href="https://www.remax.com/ks/arkansas-city/home-details/8504-us-highway-166-arkansas-city-ks-67005/17852369970176108818/M00000277/668434">
                8504 US Hwy 166, Arkansas City
              </Link>,
              "KS tax",
              "$50,000",
              "2.62",
              "Electric + two septics + RV hookups",
              "Arkansas City ~10 min",
              "Nationwide pass. Contingent. Flood zone. Industrial zoning. Keep while Contingent.",
            ],
            [
              "6",
              <Link href="https://canaanrealtyny.com/ny/springwater/8804-becker-road/">
                8804 Becker Rd, Springwater
              </Link>,
              "NY tax",
              "$56,900",
              "1.4",
              "100-amp + 30-amp RV + holding tank",
              "Finger Lakes towns ~20–30 min",
              "Nationwide pass. Septic is a holding tank, not a drainfield. Flag, still installed.",
            ],
            [
              "7",
              <Link href="https://www.nmhousesearch.com/listing/1113491-108-alamillo-road-san-acacia-nm-87831/">
                108 Alamillo Rd, San Acacia
              </Link>,
              "NM tax",
              "$80,000",
              "1.40",
              "Electricity connected + new 3-bed septic",
              "Socorro ~20 min; Albuquerque is not the clock",
              "Nationwide pass. Listed ~3 Nov. Community water. Confirm RV/STR on the land grant.",
            ],
            [
              "8",
              <Link href="https://www.teamalandsandy.com/real-estate/tbd-n-highway-80-st-david-az-85630/22610602/195172650">
                TBD N Hwy 80, St. David
              </Link>,
              "AZ tax",
              "$91,000",
              "9.01",
              "Electric + septic + well on site",
              "Benson ~7 min; Tucson ~60 min",
              "Nationwide pass. No HOA. MLS CC&R/deed-restriction fields are yes — read the docs.",
            ],
            [
              "9",
              <Link href="https://www.soldbyfarley.com/property/243934/">
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:               "6",
              <Link href="https://theknoxfox.com/home/819-jama-way-maryville-tn-37803-7114aec3">
- new_string:               "10",
              <Link href="https://theknoxfox.com/home/819-jama-way-maryville-tn-37803-7114aec3">
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:               "7",
              <Link href="https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/">
- new_string:               "11",
              <Link href="https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/">

### Turn 98 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 99 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 100 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 101 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 102 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 103 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 104 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 105 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 106 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:               Lee Hollow TN $73k: THFRE still Active 10 Nov with the same
              accepted-offer / 48-hour ROFR language. Alison Seay 931-542-7882.
              Clarksville ~30 min. Unzoned Stewart County.
            </Text>
- new_string:               Lee Hollow TN $73k: THFRE still Active 10 Nov with the same
              accepted-offer / 48-hour ROFR language. Alison Seay 931-542-7882.
              Clarksville ~30 min. Unzoned Stewart County.
            </Text>
            <Text>
              Equal-weight new: St. David AZ $91k (Coldwell 520-444-9123);
              San Acacia NM $80k (Jeffrey Rose, eXp, 505-554-3873); Arkansas
              City KS $50k Contingent (Lacey Pool); Springwater NY $56.9k
              holding tank (Canaan Realty).
            </Text>
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:             "danger",
          ]}
          rows={[
            [
              <Link href="https://www.compass.com/homedetails/174-Turkey-Town-Rd-Hilham-TN-38568/S3V8G_pid/">
- new_string:             "danger",
            "danger",
            "danger",
            "danger",
          ]}
          rows={[
            [
              <Link href="https://www.coldwellbanker.com/az/golden-valley/3224-s-amythest-rd/lid-P00800000HFZascU0d2ZvhlYA5gYz5zrjdby6nfi">
                3224 S Amethyst Rd, Golden Valley AZ
              </Link>,
              "$75.9k, 2.21 ac, 200-amp + 50-amp + 1250-gal septic",
              "Coldwell: Sold 6 Nov 2026. Compass still stale-Active.",
            ],
            [
              <Link href="https://www.edinarealty.com/realestate/details/85475995/16876-southview-trail-stone-lake-wi-54876">
                16876 Southview Trl, Stone Lake WI
              </Link>,
              "$60k, 1.91 ac, septic + well + power",
              "Edina: Off Market. Coldwell still syndicates Active.",
            ],
            [
              <Link href="https://usdaproperties.com/property/fl/32066/5442931869/">
                143 SE Yearling Rd, Mayo FL
              </Link>,
              "$50k, electric + septic + 30-amp RV",
              "0.72 acre. Size lock is more than 1 acre.",
            ],
            [
              <Link href="https://www.floridapriderealty.com/property/A4705771/">
                660 S Jasmine St, Clewiston FL
              </Link>,
              "$83k, 1.25 ac, well + septic, power pole",
              "Utilities also say electrical nearby. Montura Ranch. Confirm meter before reopen.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/174-Turkey-Town-Rd-Hilham-TN-38568/S3V8G_pid/">
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:           Scan going forward: any US state except Alaska and Texas. Skip perc-only,
          electric-at-the-road-only, HOA/POA, and sub-acre lots. Say refresh
          to re-hit MLS.
- new_string:           Scan going forward: all US states except Alaska and Texas, equal
          weight. Skip perc-only, electric-at-the-road-only, HOA/POA, and
          sub-acre lots. Say refresh to re-hit MLS.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:           Hunt ceiling ~$300k. Mobile and manufactured homes are out. Basement
          is a plus, not a must. Live pull 10 Nov 2026, late evening ET.
- new_string:           Hunt ceiling ~$300k. Mobile and manufactured homes are out. Basement
          is a plus, not a must. Live pull 10 Nov 2026, late evening ET.
          Map: all US states except Alaska and Texas, equal weight.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:         <Stat value="4" label="Vacant Active under $100k" />
- new_string:         <Stat value="8" label="Vacant under $100k (incl. Contingent)" />
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:           rowTone={[
            "info",
            "neutral",
            "warning",
            "warning",
            "neutral",
            "neutral",
            "neutral",
            "neutral",
            "neutral",
            "neutral",
            "neutral",
          ]}
- new_string:           rowTone={[
            "info",
            "neutral",
            "warning",
            "warning",
            "warning",
            "warning",
            "warning",
            "warning",
            "neutral",
            "neutral",
            "neutral",
            "neutral",
            "neutral",
            "neutral",
            "neutral",
          ]}
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:               "Still Active. Accepted offer + 48-hr ROFR still in remarks. Mobile on site as-is.",
            ],
            [
              "5",
              <Link href="https://www.soldbyfarley.com/property/243934/">
- new_string:               "Still Active. Accepted offer + 48-hr ROFR still in remarks. Mobile on site as-is.",
            ],
            [
              "5",
              <Link href="https://www.remax.com/ks/arkansas-city/home-details/8504-us-highway-166-arkansas-city-ks-67005/17852369970176108818/M00000277/668434">
                8504 US Hwy 166, Arkansas City KS
              </Link>,
              "$50,000",
              "2.62",
              "Electric + two septics + RV hookups",
              "Nationwide pass. Contingent. Flood zone. Industrial zoning.",
            ],
            [
              "6",
              <Link href="https://canaanrealtyny.com/ny/springwater/8804-becker-road/">
                8804 Becker Rd, Springwater NY
              </Link>,
              "$56,900",
              "1.4",
              "100-amp + 30-amp RV + holding tank",
              "Nationwide pass. Holding tank, not a drainfield. Tiny cabin on site.",
            ],
            [
              "7",
              <Link href="https://www.nmhousesearch.com/listing/1113491-108-alamillo-road-san-acacia-nm-87831/">
                108 Alamillo Rd, San Acacia NM
              </Link>,
              "$80,000",
              "1.40",
              "Electricity connected + new 3-bed septic",
              "Nationwide pass. Socorro ~20 min. Confirm RV/STR on the land grant.",
            ],
            [
              "8",
              <Link href="https://www.teamalandsandy.com/real-estate/tbd-n-highway-80-st-david-az-85630/22610602/195172650">
                TBD N Hwy 80, St. David AZ
              </Link>,
              "$91,000",
              "9.01",
              "Electric + septic + well on site",
              "Nationwide pass. No HOA. Deed-restriction fields are yes — read the docs.",
            ],
            [
              "9",
              <Link href="https://www.soldbyfarley.com/property/243934/">

### Turn 107 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 108 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 109 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 110 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 111 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 112 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 113 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 114 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:             [
              "6",
              <Link href="https://www.remax-midstates.com/realestate/details/118083678/910-mc-7097-flippin-ar-72634">
- new_string:             [
              "10",
              <Link href="https://www.remax-midstates.com/realestate/details/118083678/910-mc-7097-flippin-ar-72634">
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:             [
              "7",
              <Link href="https://theknoxfox.com/home/819-jama-way-maryville-tn-37803-7114aec3">
- new_string:             [
              "11",
              <Link href="https://theknoxfox.com/home/819-jama-way-maryville-tn-37803-7114aec3">
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:             [
              "8",
              <Link href="https://www.compass.com/homedetails/1020-Rhodes-Rd-Bybee-TN-37713/TKGWU_pid/">
- new_string:             [
              "12",
              <Link href="https://www.compass.com/homedetails/1020-Rhodes-Rd-Bybee-TN-37713/TKGWU_pid/">
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:             [
              "9",
              <Link href="https://www.soldbyfarley.com/property/245594/">
- new_string:             [
              "13",
              <Link href="https://www.soldbyfarley.com/property/245594/">
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:             [
              "10",
              <Link href="https://www.compass.com/homedetails/22-Old-Bullen-Gap-Rd-Blue-Ridge-GA-30513/QVYQT_pid/">
- new_string:             [
              "14",
              <Link href="https://www.compass.com/homedetails/22-Old-Bullen-Gap-Rd-Blue-Ridge-GA-30513/QVYQT_pid/">
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:             [
              "11",
              <Link href="https://bdgpartners.com/listing/mtrmls/3521011/Dover/234-Lower-Standing-Rock-Rd/">
- new_string:             [
              "15",
              <Link href="https://bdgpartners.com/listing/mtrmls/3521011/Dover/234-Lower-Standing-Rock-Rd/">
[tool_request: Grep]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- pattern: Dropped this pull
- glob: *.tsx
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- offset: 165
- limit: 50

### Turn 115 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 116 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 117 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 118 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 119 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 120 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 121 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
  344:        <H2>Dropped this pull</H2>
</workspace_result>

### Turn 122 (Function)
[tool_response]
... 164 lines not shown ...
              "Electric + well + septic tank",
              "~45 min Poplar Bluff / Farmington",
              "Clock is the gap. No HOA. Listed 23 Sep. Still Active 10 Nov.",
            ],
            [
   170|              "4",
              <Link href="https://www.thfre.com/property/3309049/">
                737 Lee Hollow Rd, Indian Mound
              </Link>,
              "TN 0-tax",
              "$73,000",
              "7.64",
              "Electric, well, septic; mobile as-is",
              "Clarksville ~28–33 min",
              "Still Active. Accepted offer + 48-hr ROFR still in remarks.",
   180|            ],
            [
              "5",
              <Link href="https://www.remax.com/ks/arkansas-city/home-details/8504-us-highway-166-arkansas-city-ks-67005/17852369970176108818/M00000277/668434">
                8504 US Hwy 166, Arkansas City
              </Link>,
              "KS tax",
              "$50,000",
              "2.62",
              "Electric + two septics + RV hookups",
   190|              "Arkansas City ~10 min",
              "Nationwide pass. Contingent. Flood zone. Industrial zoning. Keep while Contingent.",
            ],
            [
              "6",
              <Link href="https://canaanrealtyny.com/ny/springwater/8804-becker-road/">
                8804 Becker Rd, Springwater
              </Link>,
              "NY tax",
              "$56,900",
   200|              "1.4",
              "100-amp + 30-amp RV + holding tank",
              "Finger Lakes towns ~20–30 min",
              "Nationwide pass. Septic is a holding tank, not a drainfield. Flag, still installed.",
            ],
            [
              "7",
              <Link href="https://www.nmhousesearch.com/listing/1113491-108-alamillo-road-san-acacia-nm-87831/">
                108 Alamillo Rd, San Acacia
              </Link>,
   210|              "NM tax",
              "$80,000",
              "1.40",
              "Electricity connected + new 3-bed septic",
              "Socorro ~20 min; Albuquerque is not the clock",
... 302 lines not shown ...

### Turn 123 (Assistant)
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- offset: 340
- limit: 50

### Turn 124 (Function)
[tool_response]
... 339 lines not shown ...
   340|        hit.
      </Callout>

      <Stack gap={8}>
        <H2>Dropped this pull</H2>
        <Table
          headers={["Place", "Looked like", "Why it is out"]}
          rowTone={[
            "danger",
            "danger",
   350|            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
          ]}
          rows={[
            [
              <Link href="https://usdaproperties.com/property/tn/37339/7437136328/">
   360|                767 Wichser Rd, Gruetli-Laager TN
              </Link>,
              "Bank-owned 8 ac, $68k",
              "Pending. Septic only “believed” in place. Electric available, not confirmed metered.",
            ],
            [
              <Link href="https://www.choosecapstone.com/land/rlt/3610874/3170-richland-harbor-rd-waverly-tn-37185">
                3170 Richland Harbor Rd, Waverly TN
              </Link>,
              "$125k vacant pad + 50-amp + septic",
   370|              "Sold ~30 Oct 2026 for $107,900. THFRE still stale-Active.",
            ],
            [
              <Link href="https://www.innovatelistings.com/property/tnknox-20260824190342080801000000/">
                592 Morgan Co Hwy, Harriman TN
              </Link>,
              "$160k shop-bath + dual 50-amp",
              "Pending — continue to show (3 Nov). Was $165k.",
            ],
            [
   380|              <Link href="https://www.compass.com/homedetails/1375-Sticky-Ridge-Rd-Reagan-TN-38368/T73KH_pid/">
                1375 Sticky Ridge Rd, Reagan TN
              </Link>,
              "$77,777 dwelling + 50-amp RV site",
              "Mobile home. Out.",
            ],
            [
              <Link href="https://www.swaffordrealtyandauction.com/listings/109-music-road/">
                109 Music Rd, Mountain View AR
              </Link>,
... 48 lines not shown ...

### Turn 125 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:             "danger",
          ]}
          rows={[
            [
              <Link href="https://usdaproperties.com/property/tn/37339/7437136328/">
- new_string:             "danger",
            "danger",
            "danger",
          ]}
          rows={[
            [
              <Link href="https://www.coldwellbanker.com/az/golden-valley/3224-s-amythest-rd/lid-P00800000HFZascU0d2ZvhlYA5gYz5zrjdby6nfi">
                3224 S Amethyst Rd, Golden Valley AZ
              </Link>,
              "$75.9k, 2.21 ac, 200-amp + 50-amp + septic",
              "Coldwell: Sold 6 Nov 2026. Compass still stale-Active.",
            ],
            [
              <Link href="https://www.edinarealty.com/realestate/details/85475995/16876-southview-trail-stone-lake-wi-54876">
                16876 Southview Trl, Stone Lake WI
              </Link>,
              "$60k, 1.91 ac, septic + well + power",
              "Edina: Off Market. Coldwell still syndicates Active.",
            ],
            [
              <Link href="https://usdaproperties.com/property/tn/37339/7437136328/">

### Turn 126 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 127 (Assistant)
**Locked:** every US state except **Alaska** and **Texas**, searched with **equal weight**. TN / AR / MO / KY is no longer first. Climate is a plus, not a skip.

First equal-weight pass is on the boards. New under-$100k rows:

- [8504 US Hwy 166, Arkansas City KS — $50,000](https://www.remax.com/ks/arkansas-city/home-details/8504-us-highway-166-arkansas-city-ks-67005/17852369970176108818/M00000277/668434) — **Contingent**. Electric, two septics, RV hookups. Flood zone and industrial zoning.
- [8804 Becker Rd, Springwater NY — $56,900](https://canaanrealtyny.com/ny/springwater/8804-becker-road/) — 100-amp, 30-amp RV. Septic is a **holding tank**, not a drainfield.
- [108 Alamillo Rd, San Acacia NM — $80,000](https://www.nmhousesearch.com/listing/1113491-108-alamillo-road-san-acacia-nm-87831/) — new 3-bed septic, electricity connected. Socorro is the town clock.
- [TBD N Hwy 80, St. David AZ — $91,000](https://www.teamalandsandy.com/real-estate/tbd-n-highway-80-st-david-az-85630/22610602/195172650) — 9 acres, septic + electric + well on site, no HOA. MLS still marks CC&Rs / deed restrictions — read those before an offer.

**Dropped this pass (linked):** [Golden Valley AZ](https://www.coldwellbanker.com/az/golden-valley/3224-s-amythest-rd/lid-P00800000HFZascU0d2ZvhlYA5gYz5zrjdby6nfi) Sold 6 Nov; [Stone Lake WI](https://www.edinarealty.com/realestate/details/85475995/16876-southview-trail-stone-lake-wi-54876) Off Market; Mayo FL under 1 acre; Clewiston FL electric not clearly metered.

This is still not a 48-state MLS dump. It is the same lot locks, run across regions instead of starting in the Ozarks. Say **refresh** and the next pull will rotate the same way.

Boards: [Land with power and septic](C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx) · [Land or house plus RV](C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx)

### Turn 128 (Human)
<timestamp>Tuesday, Nov 10, 2026, 6:40 PM (UTC-5)</timestamp>
<user_query>
keep parameters we previously have discussed when widening the search across the whole country. for example, the first link you droped for arkansas city ks had listings less than 1 acre. What questions do you have?
</user_query>

### Turn 129 (Assistant)
The Arkansas City link was a city index, not the 2.62-acre lot. Same lot locks stay in force nationwide. Replacing that URL, then asking only the filters that actually forked.
[tool_request: Grep]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job
- pattern: 8504 US
- glob: *.{md,tsx}
[tool_request: GetDynamicTools]
- namespace: cursor
- toolName: AskQuestion

### Turn 130 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
.\land-utilities-watch.md
  43:| 8504 US Hwy 166, Arkansas City KS | SCKMLS 668434 / 669904 | Under | **Contingent** $50k · 2.62 ac · electric + two septics + RV hookups · flood + industrial | https://www.remax.com/ks/arkansas-city/home-details/8504-us-highway-166-arkansas-city-ks-67005/17852369970176108818/M00000277/668434 |
</workspace_result>

### Turn 131 (Function)
[tool_response]
Error: Tool "AskQuestion" is already available directly and is not part of dynamic namespace "cursor". Invoke "AskQuestion" directly instead of using dynamic tool discovery or invocation.

### Turn 132 (Assistant)
[tool_request: Grep]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases
- pattern: arkansas-city|8504
- glob: *.tsx
[tool_request: AskQuestion]
- title: Keep these locks nationwide
- questions: [{"id":"flood_industrial","prompt":"Arkansas City KS (the 2.62-acre lot, not the city index) is Contingent, in a flood zone, and zoned industrial. Same lot otherwise: electric, two septics, RV hookups, >1 acre, no HOA. Keep it or drop it?","options":[{"id":"drop","label":"Drop it. Flood zone and/or industrial zoning is a hard out, nationwide."},{"id":"keep_flag","label":"Keep it on the board with a flood/industrial flag, as long as the listing URL is the actual lot."},{"id":"flood_out_only","label":"Flood zone is a hard out. Industrial without flood can stay if the other locks fit."}]},{"id":"holding_tank","prompt":"Springwater NY has a septic holding tank (pumped), not a conventional drainfield. Perc-only is already a gap. What should holding tanks be?","options":[{"id":"out","label":"Hard out, same as perc / “septic available.”"},{"id":"flag","label":"Keep as a flagged row (like a lagoon): installed, but not a conventional tank."}]},{"id":"deed_no_hoa","prompt":"St. David AZ: listing says no HOA, but MLS also marks CC&Rs / deed restrictions. HOA/POA is already a hard no. What about deed restrictions with no association dues?","options":[{"id":"out","label":"Hard out until the docs are read and they clearly allow live-in RV + guest RV + STR."},{"id":"flag","label":"Keep on the board, flagged, until we read the docs."}]},{"id":"clock","prompt":"The 30-minute clock is still in. Livingston-size towns were a soft pass. You also asked about 30 minutes to a major city’s city-limit edge, and that was not locked. For the nationwide hunt, which clock should I use?","options":[{"id":"livingston_soft","label":"Keep the current lock: ~30 min of a city or large town; Livingston-size is a soft pass until I say no."},{"id":"major_edge","label":"Lock it: ~30 min to the city-limit edge of a major city. Small-town rows drop."},{"id":"ask_per_row","label":"Keep small towns on the board, but mark which ones are only Livingston-size vs next to a real metro."}]}]

### Turn 133 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
  130:              <Link href="https://www.remax.com/ks/arkansas-city/home-details/8504-us-highway-166-arkansas-city-ks-67005/17852369970176108818/M00000277/668434">
  131:                8504 US Hwy 166, Arkansas City KS

C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
  183:              <Link href="https://www.remax.com/ks/arkansas-city/home-details/8504-us-highway-166-arkansas-city-ks-67005/17852369970176108818/M00000277/668434">
  184:                8504 US Hwy 166, Arkansas City
</workspace_result>

### Turn 134 (Function)
[tool_response]
User questions responses:
Question flood_industrial: this is the link you sent me to, https://www.remax.com/homes-for-sale/ks/arkansas-city/zip/67005?noListing=true ... a collection of listins, not a single location
Question holding_tank: Selected option(s) flag
Question deed_no_hoa: Selected option(s) out
Question clock: Selected option(s) livingston_soft

### Turn 135 (Assistant)
Widening the map does not loosen acreage, electric-on-the-lot, septic-in, no-HOA, or status. The Arkansas City RE/MAX URL was a zip-code index, not the 2.62-acre lot. Holding tanks stay flagged; St. David is off the board until CC&Rs are read; the 30-minute clock stays Livingston-size as a soft pass. Pulling St. David and replacing the Kansas URL with a single listing page.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: | TBD N Hwy 80, St. David AZ | TAR 22610602 | Under | Active $91k · 9.01 ac · septic + electric on site · no HOA (CC&R field yes) | https://www.teamalandsandy.com/real-estate/tbd-n-highway-80-st-david-az-85630/22610602/195172650 |
| 108 Alamillo Rd, San Acacia NM | SWMLS 1113491 | Under | Active $80k · 1.4 ac · new 3-bed septic · electricity connected | https://www.nmhousesearch.com/listing/1113491-108-alamillo-road-san-acacia-nm-87831/ |
| 8504 US Hwy 166, Arkansas City KS | SCKMLS 668434 / 669904 | Under | **Contingent** $50k · 2.62 ac · electric + two septics + RV hookups · flood + industrial | https://www.remax.com/ks/arkansas-city/home-details/8504-us-highway-166-arkansas-city-ks-67005/17852369970176108818/M00000277/668434 |
- new_string: | 108 Alamillo Rd, San Acacia NM | SWMLS 1113491 | Under | Active $80k · 1.4 ac · new 3-bed septic · electricity connected | https://www.nmhousesearch.com/listing/1113491-108-alamillo-road-san-acacia-nm-87831/ |
| 8504 US Hwy 166, Arkansas City KS | SCKMLS 668434 | Under | **Contingent** $50k · 2.62 ac · electric + two septics + RV hookups · flood + industrial. Listing page only — never the 67005 index | https://usdaproperties.com/property/ks/67005/8973832683/ |
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: - ~30 min of a city or large town (Livingston-size towns are a soft pass until Brooks says no).
- new_string: - ~30 min of a city or large town (Livingston-size towns are a soft pass until Brooks says no). Confirmed 10 Nov 2026.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: - Septic **tank installed**. Perc / permit / “available” is a gap. A lagoon counts as installed wastewater but is not a conventional tank — flag it.
- new_string: - Septic **tank installed**. Perc / permit / “available” is a gap. A lagoon or **holding tank** counts as installed wastewater but is not a conventional drainfield — **flag**, keep on the board (locked 10 Nov 2026).
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: - **No HOA / POA.**
- new_string: - **No HOA / POA.** CC&Rs or deed restrictions with no association are also **out** until the docs are read and they clearly allow live-in RV + guest RV + STR (locked 10 Nov 2026).
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: **3224 S Amethyst Rd Golden Valley AZ** (CB Sold 6 Nov 2026); **16876 Southview Trl Stone Lake WI** (Edina Off Market); **767 Wichser Rd Gruetli-Laager TN**
- new_string: **TBD N Hwy 80 St. David AZ** (no HOA claimed; MLS CC&R/deed-restriction fields yes — out until docs prove RV+STR); **3224 S Amethyst Rd Golden Valley AZ** (CB Sold 6 Nov 2026); **16876 Southview Trl Stone Lake WI** (Edina Off Market); **767 Wichser Rd Gruetli-Laager TN**
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- old_string: - **>1 acre**; **no HOA**; ~30 min of a city or large town.
- new_string: - **>1 acre**; **no HOA / POA**; CC&Rs without an association are out until the docs clearly allow live-in RV + guest RV + STR; ~30 min of a city or large town (Livingston-size still a soft pass). Holding tank / lagoon = **flag**, not an automatic drop. Nationwide search does **not** relax acreage, electric-on-the-lot, septic-in, or status. Listing Place cells must be the **one listing**, not a city/zip index.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- old_string: **Nationwide equal search locked 10 Nov 2026 evening:** queries no longer prefer TN / AR / MO / KY / NC / GA. First equal-weight pass: St. David AZ $91k (septic + electric on site, CC&R field yes); San Acacia NM $80k (new septic, electric connected); Arkansas City KS $50k Contingent (flood + industrial); Springwater NY $56.9k (holding tank). Golden Valley AZ Sold 6 Nov. Stone Lake WI Off Market.
- new_string: **Nationwide equal search locked 10 Nov 2026 evening:** same lot locks, no priority belt. **Do not relax >1 acre, meter-on-lot, septic-in, no HOA, Active/Contingent.** Place cells must be the listing, not a city index (RE/MAX 67005 zip page was a miss). Holding tank = flag. CC&Rs with no HOA = out until docs prove RV+STR (**St. David AZ dropped**). Clock: Livingston-size still a soft pass. San Acacia NM $80k stays. Arkansas City KS stays only via the **2.62-ac listing page**, flagged flood + industrial. Springwater NY $56.9k stays flagged holding tank. Golden Valley AZ Sold 6 Nov. Stone Lake WI Off Market.

### Turn 136 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 137 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 138 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 139 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 140 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 141 (Function)
[tool_response]
Error: The string to replace was not found in the file (even after relaxing whitespace). Found a possible fuzzy match, did you mean:
- Self-assessed: **6 months**
- Emergency cash: **$35,000**
- High-interest debt: **none**
    20|- Cash for a build (max): **$30,000**
- Note: do not spend the $35k emergency fund on the business. Confirm whether the $30k is **extra** or **overlaps** the emergency cash.

### Turn 142 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md has been updated.

### Turn 143 (Assistant)
[tool_request: Grep]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- pattern: >1 acre|no HOA
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:               <Link href="https://www.remax.com/ks/arkansas-city/home-details/8504-us-highway-166-arkansas-city-ks-67005/17852369970176108818/M00000277/668434">
                8504 US Hwy 166, Arkansas City
              </Link>,
- new_string:               <Link href="https://usdaproperties.com/property/ks/67005/8973832683/">
                8504 US Hwy 166, Arkansas City
              </Link>,
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:               <Link href="https://www.remax.com/ks/arkansas-city/home-details/8504-us-highway-166-arkansas-city-ks-67005/17852369970176108818/M00000277/668434">
                8504 US Hwy 166, Arkansas City KS
              </Link>,
- new_string:               <Link href="https://usdaproperties.com/property/ks/67005/8973832683/">
                8504 US Hwy 166, Arkansas City KS
              </Link>,

### Turn 144 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
intake.md
  99:- **Active or Contingent** (locked 10 Nov 2026). Drop Sold, Pending, Expired, Withdrawn. **>1 acre**; **no HOA**; ~30 min of a city or large town.
</workspace_result>

### Turn 145 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 146 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 147 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- old_string: - **Active or Contingent** (locked 10 Nov 2026). Drop Sold, Pending, Expired, Withdrawn. **>1 acre**; **no HOA**; ~30 min of a city or large town.
- new_string: - **Active or Contingent** (locked 10 Nov 2026). Drop Sold, Pending, Expired, Withdrawn. **>1 acre**; **no HOA / POA**; CC&Rs with no association are out until the docs clearly allow live-in RV + guest RV + STR; ~30 min of a city or large town (Livingston-size still a soft pass). Holding tank / lagoon = flag. Nationwide search does **not** relax acreage, electric-on-the-lot, septic-in, or status. Place cells must be the **one listing**, not a city/zip index.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:         <Stat value="8" label="Under $100k on board (incl. Contingent)" />
- new_string:         <Stat value="7" label="Under $100k on board (incl. Contingent)" />
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:             ["HOA / POA", "Hard no"],
- new_string:             ["HOA / POA", "Hard no. CC&Rs with no dues: out until docs allow RV+STR."],
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:             [
              "8",
              <Link href="https://www.teamalandsandy.com/real-estate/tbd-n-highway-80-st-david-az-85630/22610602/195172650">
                TBD N Hwy 80, St. David
              </Link>,
              "AZ tax",
              "$91,000",
              "9.01",
              "Electric + septic + well on site",
              "Benson ~7 min; Tucson ~60 min",
              "Nationwide pass. No HOA. MLS CC&R/deed-restriction fields are yes — read the docs.",
            ],
            [
              "9",
              <Link href="https://www.soldbyfarley.com/property/243934/">
- new_string:             [
              "8",
              <Link href="https://www.soldbyfarley.com/property/243934/">
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:               "10",
              <Link href="https://theknoxfox.com/home/819-jama-way-maryville-tn-37803-7114aec3">
- new_string:               "9",
              <Link href="https://theknoxfox.com/home/819-jama-way-maryville-tn-37803-7114aec3">
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:               "11",
              <Link href="https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/">
- new_string:               "10",
              <Link href="https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/">
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:               Equal-weight new: St. David AZ $91k (Coldwell 520-444-9123);
              San Acacia NM $80k (Jeffrey Rose, eXp, 505-554-3873); Arkansas
              City KS $50k Contingent (Lacey Pool); Springwater NY $56.9k
              holding tank (Canaan Realty).
- new_string:               Equal-weight new: San Acacia NM $80k (Jeffrey Rose, eXp,
              505-554-3873); Arkansas City KS $50k Contingent — listing page
              only (Lacey Pool); Springwater NY $56.9k holding tank (Canaan
              Realty). St. David AZ is off until CC&R docs allow RV+STR.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:             [
              <Link href="https://www.coldwellbanker.com/az/golden-valley/3224-s-amythest-rd/lid-P00800000HFZascU0d2ZvhlYA5gYz5zrjdby6nfi">
- new_string:             [
              <Link href="https://www.teamalandsandy.com/real-estate/tbd-n-highway-80-st-david-az-85630/22610602/195172650">
                TBD N Hwy 80, St. David AZ
              </Link>,
              "$91k, 9.01 ac, septic + electric + well, no HOA",
              "MLS CC&R / deed-restriction fields are yes. Out until those docs clearly allow live-in RV + guest RV + STR.",
            ],
            [
              <Link href="https://www.coldwellbanker.com/az/golden-valley/3224-s-amythest-rd/lid-P00800000HFZascU0d2ZvhlYA5gYz5zrjdby6nfi">

### Turn 148 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md has been updated.

### Turn 149 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 150 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 151 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 152 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 153 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 154 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 155 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 156 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:         <Stat value="8" label="Vacant under $100k (incl. Contingent)" />
- new_string:         <Stat value="7" label="Vacant under $100k (incl. Contingent)" />
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:             [
              "8",
              <Link href="https://www.teamalandsandy.com/real-estate/tbd-n-highway-80-st-david-az-85630/22610602/195172650">
                TBD N Hwy 80, St. David AZ
              </Link>,
              "$91,000",
              "9.01",
              "Electric + septic + well on site",
              "Nationwide pass. No HOA. Deed-restriction fields are yes — read the docs.",
            ],
            [
              "9",
              <Link href="https://www.soldbyfarley.com/property/243934/">
- new_string:             [
              "8",
              <Link href="https://www.soldbyfarley.com/property/243934/">
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:               "10",
              <Link href="https://www.remax-midstates.com/realestate/details/118083678/910-mc-7097-flippin-ar-72634">
- new_string:               "9",
              <Link href="https://www.remax-midstates.com/realestate/details/118083678/910-mc-7097-flippin-ar-72634">
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:               "11",
              <Link href="https://theknoxfox.com/home/819-jama-way-maryville-tn-37803-7114aec3">
- new_string:               "10",
              <Link href="https://theknoxfox.com/home/819-jama-way-maryville-tn-37803-7114aec3">
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:               "12",
              <Link href="https://www.compass.com/homedetails/1020-Rhodes-Rd-Bybee-TN-37713/TKGWU_pid/">
- new_string:               "11",
              <Link href="https://www.compass.com/homedetails/1020-Rhodes-Rd-Bybee-TN-37713/TKGWU_pid/">
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:               "13",
              <Link href="https://www.soldbyfarley.com/property/245594/">
- new_string:               "12",
              <Link href="https://www.soldbyfarley.com/property/245594/">
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:               "14",
              <Link href="https://www.compass.com/homedetails/22-Old-Bullen-Gap-Rd-Blue-Ridge-GA-30513/QVYQT_pid/">
- new_string:               "13",
              <Link href="https://www.compass.com/homedetails/22-Old-Bullen-Gap-Rd-Blue-Ridge-GA-30513/QVYQT_pid/">
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:               "15",
              <Link href="https://bdgpartners.com/listing/mtrmls/3521011/Dover/234-Lower-Standing-Rock-Rd/">
- new_string:               "14",
              <Link href="https://bdgpartners.com/listing/mtrmls/3521011/Dover/234-Lower-Standing-Rock-Rd/">
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:             [
              <Link href="https://www.coldwellbanker.com/az/golden-valley/3224-s-amythest-rd/lid-P00800000HFZascU0d2ZvhlYA5gYz5zrjdby6nfi">
- new_string:             [
              <Link href="https://www.teamalandsandy.com/real-estate/tbd-n-highway-80-st-david-az-85630/22610602/195172650">
                TBD N Hwy 80, St. David AZ
              </Link>,
              "$91k, 9.01 ac, septic + electric + well",
              "CC&Rs / deed restrictions marked yes. Out until docs clearly allow live-in RV + guest RV + STR.",
            ],
            [
              <Link href="https://www.coldwellbanker.com/az/golden-valley/3224-s-amythest-rd/lid-P00800000HFZascU0d2ZvhlYA5gYz5zrjdby6nfi">

### Turn 157 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 158 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 159 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 160 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 161 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 162 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 163 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 164 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 165 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 166 (Assistant)
[tool_request: Grep]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- pattern: rowTone
- glob: *.tsx
[tool_request: AskQuestion]
- title: Arkansas City KS lot
- questions: [{"id":"ks_flood","prompt":"The actual Arkansas City KS lot (not the zip index) is 2.62 acres, Contingent, electric + two septics + RV hookups, no HOA — and it is in a flood zone with industrial zoning. Keep or drop?","options":[{"id":"drop","label":"Drop it. Flood and/or industrial zoning is a hard out nationwide."},{"id":"keep_flag","label":"Keep it, flagged, as long as the link is the single listing (2.62 acres)."},{"id":"flood_out","label":"Flood zone is a hard out. Industrial without flood can stay if the other locks fit."}]}]

### Turn 167 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
  70:          rowTone={[
  261:          rowTone={["info", "warning", "warning", "neutral", "warning"]}
  337:          rowTone={[
</workspace_result>

### Turn 168 (Function)
[tool_response]
User questions responses:
Question ks_flood: link me directly to it

### Turn 169 (Assistant)
Widening the country **does not** change the lot locks: **more than 1 acre**, city electric **on the lot**, septic **in**, no HOA, Active or Contingent, ~$300k ceiling. A zip-code index is not a listing. Mayo FL at 0.72 acre was correctly dropped for size.

The RE/MAX URL was a **67005 homes index**. This is the actual lot:

**[8504 US Highway 166, Arkansas City KS — $50,000, 2.62 acres](https://usdaproperties.com/property/ks/67005/8973832683/)**

Electric, two septics, RV hookups, no HOA. MLS status was **Contingent**. Flood zone and industrial zoning are still on it.

Locked from your answers: holding tank = **flag** (Springwater stays). CC&Rs with no HOA = **out** until the docs allow live-in RV + guest RV + STR (**St. David is off the board**). Clock stays **~30 min of a city or large town**, Livingston-size still a soft pass.

After you open that Kansas listing: keep it flagged, or drop flood and/or industrial nationwide.

### Turn 170 (Human)
<timestamp>Tuesday, Nov 10, 2026, 6:53 PM (UTC-5)</timestamp>
<user_query>
I set up a HUD account and logged in now on chrome. what do you need from me to start using it while you're searching?
</user_query>

### Turn 171 (Assistant)
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- offset: 88
- limit: 25
[tool_request: GetDynamicTools]
- namespace: cursor
- toolName: WebSearch

### Turn 172 (Function)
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

Live board: `land-utilities-watch.md`. Analysis: `canvases/land-utilities-100k.canvas.tsx`. Refresh **10 Nov late evening** (pedestal not required): Hilham still Expired. Vacant under-cap: Gainesville MO $55k; Clarkson KY **MLS 1720108** $40k; Silva MO $54.9k; Lee Hollow TN $73k (ROFR). Waverly TN **Sold**. Persimmon Pond AR **Sold**. New stretch: Maryville TN Jama Way $154.9k (meter + septic, no pedestal).

**Foreclosure / REO / auction:** scan every refresh (locked 10 Nov 2026). Same lot locks. Include bank-owned and HUD/REO if Active or Contingent. Courthouse/pre-foreclosure with no MLS still gets a pass, but septic and electric must be verifiable. **10 Nov first pass:** Alton MO 1640 CR 203 foreclosure ranch $89.5k (5 ac, well, septic). HUD HomeStore and Auction.com did not return a septic-in acreage hit we could verify.

**House option:** cash **~$300k** (raised 10 Nov from ~$250k) if the lot already has a **site-built** house/cabin **and** city/utility electric on the lot. **RV pedestal is not required.** **No mobile / manufactured homes.** **Basement is a nice-to-have**, not a must. **Vacant land remains a co-equal option.** Combined board: `canvases/house-rv-250k.canvas.tsx`. Evening 10 Nov: Sims AR $79k; Casper WY $240k; Paris TN $209.9k shop. Harriman Pending (out). Valley Head Contingent **stays in results**. Gadsden Way still out (no septic). New stretch vacant: Flippin AR, Waverly TN, Bybee TN, Jamestown TN, Dover Standing Rock.

This is housing + rental offset, not the $152k business. Do not spend emergency $35k or retirement.


### Turn 173 (Function)
[tool_response]
{"tool":"WebSearch","description":"Search web for real-time info on any topic; use for up-to-date facts not in training data, like current events or tech updates. Results include snippets and URLs.","inputSchema":{"type":"object","properties":{"search_term":{"type":"string","description":"The search term to look up on the web. Be specific and include relevant keywords for better results. For technical queries, include version numbers or dates if relevant."},"explanation":{"type":"string","description":"One sentence explanation as to why this tool is being used, and how it contributes to the goal."}},"required":["search_term"]}}

### Turn 174 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- old_string: **Foreclosure / REO / auction:** scan every refresh (locked 10 Nov 2026). Same lot locks. Include bank-owned and HUD/REO if Active or Contingent. Courthouse/pre-foreclosure with no MLS still gets a pass, but septic and electric must be verifiable. **10 Nov first pass:** Alton MO 1640 CR 203 foreclosure ranch $89.5k (5 ac, well, septic). HUD HomeStore and Auction.com did not return a septic-in acreage hit we could verify.
- new_string: **Foreclosure / REO / auction:** scan every refresh (locked 10 Nov 2026). Same lot locks. Include bank-owned and HUD/REO if Active or Contingent. Courthouse/pre-foreclosure with no MLS still gets a pass, but septic and electric must be verifiable. **10 Nov first pass:** Alton MO 1640 CR 203 foreclosure ranch $89.5k (5 ac, well, septic). **Brooks has a HUD HomeStore account in Chrome (10 Nov evening).** Do not store login, password, or 2FA. Bidding still needs a HUD-registered broker. HUD filters do not replace septic / electric-on-lot / >1 acre / no-HOA checks.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- old_string: **Slack:**
- new_string: **HUD HomeStore:** Brooks created an account and logged in on Chrome (10 Nov 2026 evening). Chat will not take password or 2FA. To search HUD live, keep the session open and say **search HUD**. Saved searches/alerts are useful; bids still go through a HUD-registered broker. Same lot locks. HUD has no septic / meter-on-lot / no-HOA filter.

**Slack:**

### Turn 175 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md has been updated.

### Turn 176 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md has been updated.

### Turn 177 (Assistant)
**Do not send the username, password, or any 2FA code.** I will not use those.

HUD login does not replace the lot locks. HomeStore still will not filter **>1 acre, septic in, electric meter on the lot, or no HOA.** Those get read off each property after the list comes back. Alaska and Texas stay out. Ceiling stays **~$300k**.

**What actually helps**

1. **Keep Chrome logged in** on [hudhomestore.gov](https://www.hudhomestore.gov/) and say **search HUD**. I can work from that open window. If the session expires, you sign in again — I will not type the password.
2. Confirm it is a **public** account (save searches / alerts). A **bidder** login is only for a HUD-registered broker. You cannot bid yourself either way.
3. Optional, in HUD: save a search at **max $300k**, all states except AK and TX, and turn on email alerts. That is the only extra the login gives us besides browsing.
4. When you open a listing, I need the **case number and the HUD listing URL**, not a zip-code index.

**What I still cannot do from your login:** place a bid, see hidden inventory, or treat HUD as MLS. A HUD-registered agent submits offers. HUD stock is mostly houses, often under an acre, often in towns — most will fail the same locks.

If you want the first pass now, leave HomeStore open in Chrome and say **search HUD**.

### Turn 178 (Human)
<timestamp>Tuesday, Nov 10, 2026, 6:55 PM (UTC-5)</timestamp>
<user_query>
search hud. Is there anyway to search this automatically on your daily runs without my intervention?
</user_query>

### Turn 179 (Assistant)
Searching HUD from your open Chrome session, then checking whether the daily job can hit public HomeStore without your login.
[tool_request: GetDynamicTools]
- namespace: cursor-computer-use
[tool_request: Glob]
- glob_pattern: **/*.{md,json,yml}
- target_directory: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"explanation":"Confirm whether HUD HomeStore inventory is publicly searchable without login for a daily automation.","search_term":"HUD HomeStore public search without login API listings filter land acreage"}

### Turn 180 (Function)
[tool_response]
{"mode":"namespace","namespace":"cursor-computer-use","namespaceStatus":"ready","namespaceDescription":"Screenshots use a fixed 1456×840 canvas. Coordinates are pixels in the most recent computer_screenshot image, with (0, 0) at the top-left; x grows rightward and y grows downward. Valid coordinates are x=0..1455 and y=0..839. When something is too small to read or to aim at, call computer_zoom on that region; with the zoom_id it returns, an action's x and y are pixels of that zoom image, whose size the zoom result quotes (an edge can reach 1280 pixels, so a zoom y may exceed the canvas height). A refused call returns isError=true with structuredContent {code, message, escalation: {recommended, reason}}; act on escalation.recommended and read the reason for the next step. Escalations, with the codes that carry them by default — retry (call the same tool again, correcting any argument the message names; nothing was actuated): capture_failed, invalid_arguments, input_failed, timeout; ask_user (stop and tell the user what the message says; only the person at the machine can clear it): secure_desktop, input_desktop_unavailable, target_elevated, unsupported_request, sidecar_unavailable, session_busy, permission_required; use_different_tool (run the tool the reason names first (usually computer_screenshot), then repeat the action): screenshot_required, unknown_tool, outcome_unknown, session_required; stop (end computer use for this turn; call no more input or control tools): user_aborted. These tools control the local Windows desktop: they read the real screen and send real mouse and keyboard input. No permission has to be checked or granted first; begin with computer_screenshot. - Do not call Computer Use tools in parallel; they act on one machine and run one at a time. - Look before you click: screenshot before your first coordinate action, rely on the fresh screenshot every input action returns, and take another before retrying anything unexpected. - Windows cannot confirm an injected event was delivered: a changed screen is evidence something happened, not proof it was this action, and no visible change is not failure. - Anything under about 15 canvas pixels (a close X, a menu item, a checkbox, a taskbar icon) needs computer_zoom first; aim with its zoom_id, and never retry a missed click by nudging the coordinates. - App launches, page loads and dialogs outlast the screenshot an action returns. If little changed after a click or key meant to launch, navigate or open a dialog (a taskbar icon, a Start tile, Return in an address bar, a context-menu item such as Save As or Print), call computer_wait with 1000–3000 ms and read that screenshot before repeating the action or trying another route. - \"win\" is the Windows key: \"win\" opens Start, \"win+r\" opens Run, and ctrl+esc opens Start too; cmd, super and meta also mean the Windows key here, so \"cmd+l\" is Win+L and locks the workstation. - To read down a page, use one computer_scroll of 10–15 ticks (one wheel notch each) rather than several small scrolls. - Save As dialogs open with the file name selected: type the new name, then press alt+s. - Switch apps with the app's taskbar button (bottom of the canvas) or alt+tab; a script cannot bring a window to the front. - Escape closes most consent and notification overlays; if one survives two attempts, read or scroll the page behind it instead. - PowerPoint: review many slides with View → Slide Sorter rather than PageDown per slide; select an object and press Delete to remove it; to edit notes, click the notes pane, ctrl+a, then type.","tools":[{"tool":"computer_click","description":"Click at a screen coordinate.","inputSchema":{"type":"object","properties":{"x":{"type":"integer"},"y":{"type":"integer"},"button":{"type":"string","enum":["left","right","middle"],"description":"Mouse button. Defaults to left."},"count":{"type":"integer","minimum":1,"maximum":3,"description":"Click count; 2 double-clicks. Defaults to 1."},"zoom_id":{"type":"string","description":"Id from a computer_zoom result: x and y are then pixels of that zoom image."}},"required":["x","y"]}},{"tool":"computer_drag","description":"Press the mouse button at one coordinate, drag to another, and release. Or pass path (2–64 points) to drag through them in order in one call (a whole outline); a path of over two points must stay inside the window it starts in.","inputSchema":{"type":"object","properties":{"from":{"type":"object","properties":{"x":{"type":"integer"},"y":{"type":"integer"}}},"to":{"type":"object","properties":{"x":{"type":"integer"},"y":{"type":"integer"}}},"path":{"type":"array","minItems":2,"maxItems":64,"description":"{x, y} points, in order; replaces from and to."},"button":{"type":"string","enum":["left","right","middle"],"description":"Defaults to left."},"zoom_id":{"type":"string","description":"Id from a computer_zoom result: the points are then pixels of that zoom image."}}}},{"tool":"computer_key","description":"Press a key or chord on the Windows keyboard, e.g. \"Return\", \"Escape\", \"Tab\", \"ctrl+l\", \"win+r\". Join modifiers with \"+\" (ctrl, alt, shift, win; cmd, super and meta also mean win). A modifier alone taps that key: \"alt\" taps Alt (Office KeyTips and the classic menu bar; follow with the tab letter, \"alt h\", or a second call); \"shift\" and \"ctrl\" tap those keys. Key names: space, backspace, delete (forward), insert, left, right, up, down, home, end, pageup, pagedown, f1–f12, apps (context menu), printscreen, capslock, numlock, scrolllock, pause, volumeup, volumedown, volumemute, mediaplaypause, medianext, mediaprev, mediastop, or any single character. Separate independent presses with a space (\"win r\" taps Win, then r).","inputSchema":{"type":"object","properties":{"key":{"type":"string","maxLength":100,"description":"Key or chord."}},"required":["key"]}},{"tool":"computer_move","description":"Move the mouse cursor to a screen coordinate without clicking. Useful for revealing hover UI.","inputSchema":{"type":"object","properties":{"x":{"type":"integer"},"y":{"type":"integer"},"zoom_id":{"type":"string","description":"Id from a computer_zoom result: x and y are then pixels of that zoom image."}},"required":["x","y"]}},{"tool":"computer_screenshot","description":"Take a screenshot of the primary display.","inputSchema":{"type":"object","properties":{}}},{"tool":"computer_scroll","description":"Scroll at a screen coordinate.","inputSchema":{"type":"object","properties":{"x":{"type":"integer"},"y":{"type":"integer"},"direction":{"type":"string","enum":["up","down","left","right"],"description":"Scroll direction. Defaults to down."},"amount":{"type":"integer","minimum":1,"maximum":20,"description":"Scroll amount in wheel ticks. Defaults to 10."},"zoom_id":{"type":"string","description":"Id from a computer_zoom result: x and y are then pixels of that zoom image."}},"required":["x","y"]}},{"tool":"computer_type","description":"Type text into the focused element using the keyboard. Click the target first so it has focus. A newline in the text presses Enter (it submits or navigates) and a tab presses Tab (next field or cell), so do not send a separate Return or Tab key press for them.","inputSchema":{"type":"object","properties":{"text":{"type":"string","minLength":1,"maxLength":4000,"description":"Text to type."}},"required":["text"]}},{"tool":"computer_wait","description":"Wait for the screen to settle (page load, animation). Returns a screenshot only if the screen changed; otherwise text that your last one still stands. Prefer over repeated screenshots.","inputSchema":{"type":"object","properties":{"ms":{"type":"integer","maximum":30000,"description":"Milliseconds to wait. Defaults to 1000."}}}},{"tool":"computer_zoom","description":"Return a region of the latest screenshot as a separate image at native resolution (up to 4×), so small or dense UI becomes legible. (x1, y1) is the top-left corner and (x2, y2) the bottom-right, inclusive; 20% padding is added; the region may be up to 914 canvas px on its long edge at any aspect, and one under 120×60 is widened to it. The result quotes a zoom_id and the image size: pass that zoom_id with x and y in zoom-image pixels to computer_click, computer_move, computer_scroll, or computer_drag. Actions still return a full-canvas screenshot, and a zoom_id describes the screen as it was when taken.","inputSchema":{"type":"object","properties":{"x1":{"type":"integer","minimum":0,"maximum":1455},"y1":{"type":"integer","minimum":0,"maximum":839},"x2":{"type":"integer","minimum":0,"maximum":1455},"y2":{"type":"integer","minimum":0,"maximum":839}},"required":["x1","y1","x2","y2"]}},{"tool":"mcp_auth","description":"Authenticate this MCP server so its tools can be used.","inputSchema":{"type":"object","properties":{},"additionalProperties":false}}]}

### Turn 181 (Function)
[tool_response]
Result of search in 'C:\Users\Arch Valor\Desktop\find-brooks-a-new-job' (total 6 files):
- conversation.md
- intake.md
- land-utilities-watch.md
- rv-casita-watch.md
- birthday-cabin-watch.md
- README.md


### Turn 182 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [HUD Homestore Redesign User Guide](https://www.hudp260.com/wp-content/uploads/sites/38/2023/12/HHS-Redesign-User-Guide.pdf)
2. [Find (pmt/PmtPropertyData)](https://egis.hud.gov/arcgis/rest/services/pmt/PmtPropertyData/MapServer/find)
3. [HUDHawk — HUD Home Store Foreclosure Listings (Nationwide) (inexhaustible_glass/hudhawk) Actor](https://apify.com/inexhaustible_glass/hudhawk/api/openapi)
4. [Foreclosure Finder](https://rapidapi.com/claytoncloudsolutions-claytoncloudsolutions-default/api/foreclosure-finder1/playground/getHudListingsByZipcode)
5. [Foreclosure Finder](https://rapidapi.com/claytoncloudsolutions-claytoncloudsolutions-default/api/foreclosure-finder1/playground/getHudListingDetails)

Synthesis:
HUD HomeStore’s public search requires no login and supports location plus bedroom, bathroom, and price filters; its “More Filters” may include additional criteria, but the results do not show a land-acreage filter. [1]

For programmatic access, use the public ArcGIS REST endpoint:
https://egis.hud.gov/arcgis/rest/services/pmt/PmtPropertyData/MapServer/find

It supports spatial and field queries, but the supplied results do not document an acreage field or parameter. [2]

Highlights:
<result id="1">
<title>HUD Homestore Redesign User Guide</title>
<url>https://www.hudp260.com/wp-content/uploads/sites/38/2023/12/HHS-Redesign-User-Guide.pdf</url>
<content>##### Landing Page

The HUD Homestore https://www.hudhomestore.gov landing page includes a series of menu options and a search bar. Scrolling down, you will see various map views of available properties, as well as links to find a HUD-approved Broker and to access the NAID Portal. This is available to the public without having to login. Search Bar

To search for homes quickly, users can enter either a State, City, Zip, property address or Case number. If a match is found, results will appear in a listing. Alternatively, users may search for nearby properties by clicking the symbol.

...

• Saving favorite properties 
• Recording searches for future use 
• Receiving email alerts for favorite properties and searches To sign in,

...

#### Property Listing Page

Whether a property is accessed from the search bar or the map, users will land on the Property Listings page.

##### Property Filter

By default, the filter will reflect the State, City, Zip, Address or Case Number used on the Landing Page to search for a property. To filter the results further, the number of bedrooms and bathrooms may be selected as well as a price range. Additional filter options are available by clicking the More Filters option.

##### Saved Searches

Searches may be saved for future use by clicking the Save Search button.

To save searches, a user must be registered. Clicking the button will route users to the Sign In Page. Details regarding registration and signing in can be found in the Sign In section. Additional details regarding accessing Saved Searches may be found under the Favorites (Searches) section.

...

##### Property Listing

Property List Sort If there are multiple properties listed from the search, they will be listed in order of price from high to low. Additional sort criteria include:

• # of Beds 
• # of Baths 
• Listing Period 
• Bid Open Date 
• FHA Case Number 

Sort direction can be changed by clicking the icon .

...

#### Bid Results

Accepted bids are posted for 14 days after the property goes under contract. These results are posted without requiring a login. To search for a property, a Case Number, State, County, City or Zip Code may be entered. If searching by Case Number, the full case number (with or without the dash) is required.

After entering search criteria, a listing of properties will appear which displays property information along with bid details.

The results can also be displayed in list view by clicking the toggle button on the right .

Clicking the toggle button again will display the results in grid view.</content>
</result>

<result id="2">
<title>Find (pmt/PmtPropertyData)</title>
<url>https://egis.hud.gov/arcgis/rest/services/pmt/PmtPropertyData/MapServer/find</url>
<content>Find (pmt/PmtPropertyData)

## Find (pmt/PmtPropertyData)

Contains:

Search Fields:

Spatial Reference:

Layers:

Layer Definitions:

Return Geometry:

 True False 

Max Allowable Offset:

Geometry Precision:

Dynamic Layers:

ReturnZ:

 True False 

ReturnM:

Geodatabase Version Name:

Historic Moment:

Return Unformatted Values:

Return FieldName:

Datum Transformations:

Layer Parameter Values:</content>
</result>

<result id="3">
<title>HUDHawk — HUD Home Store Foreclosure Listings (Nationwide) (inexhaustible_glass/hudhawk) Actor</title>
<url>https://apify.com/inexhaustible_glass/hudhawk/api/openapi</url>
<content># HUDHawk — HUD Home Store Foreclosure Listings (Nationwide) (`inexhaustible_glass/hudhawk`) Actor

Search HUD's official Home Store for foreclosed, HUD-owned homes for sale anywhere in the USA. Real federal data: price, address, beds/baths, county, case number, bid status. No API key. Nationwide real-estate leads / foreclosure investing.

...

## 🏠 HUDHawk — HUD Home Store Foreclosure Listings (Nationwide, USA)

One city/state or ZIP in → real, live HUD-owned foreclosure listings out: price, address,
beds/baths, county, case number, and bid status. Genuinely nationwide — the U.S. Department
of Housing and Urban Development's own listing site, covering the whole country from one source.

### Real, official, free source (no key, login, or proxy needed)

Data comes straight from HUD Home Store (`hudhomestore.gov`) — the federal government's own
site for its HUD-owned (foreclosed, FHA-insured) home inventory. Verified live while building
this: a search for "Houston, TX" returned 9 real, current listings with prices from
$145,360 to $285,600, real bid-open dates, and real case numbers.

### Why "nationwide" is an honest claim here (unlike county tax records)

There are 3,000+ US counties, each running its own separate tax-assessor system — no single
free API covers all of them (a real limitation, not hidden). HUD, by contrast, is one federal
agency with one nationwide listing site for its own property inventory — a single source
genuinely covers the whole country, which is why this actor can honestly claim nationwide
coverage where a county-by-county distressed-property actor can't.

### Why this uses a real browser

HUD Home Store's search URL is a simple `?citystate=` query string, but the listing cards
themselves are rendered by client-side JavaScript after the page loads — a plain HTTP request
to the exact same URL returns zero listings (verified live). A real, stealth-patched browser
(CloakBrowser) renders the page the same way a human visitor's browser would, so the real
listing data is actually there to read.

...

### Honest scope

Only covers properties currently listed on HUD Home Store (HUD-owned, FHA-foreclosed) — not
bank-owned REO from other lenders, not pre-foreclosure/tax-delinquent properties (a different,
county-by-county data source with no single nationwide free API — see above). Very large metro
searches may have more listings than fit on one results page; not paginated in this version.

### Legal

Reads only the same public, free, official federal listing data any visitor can look up by hand
on HUD's own government website — no login, no scraping-behind-auth.

...

### Install / run

```bash
apify call hudhawk --input '{"queries": ["Houston, TX"]}'

```

# Actor input Schema

## `queries` (type: `array`):

One or more city+state (e.g. "Houston, TX") or ZIP codes to search HUD Home Store's listings for.</content>
</result>

<result id="4">
<title>Foreclosure Finder</title>
<url>https://rapidapi.com/claytoncloudsolutions-claytoncloudsolutions-default/api/foreclosure-finder1/playground/getHudListingsByZipcode</url>
<content>Query Parameters

77002

String. US ZIP code to search for listings

Number. Only listings with openingBid at or above this amount (listings without a price are excluded).

propertyType Optional

String. Comma-separated list of property types to keep. Values: SINGLE_FAMILY_HOME, CONDOMINIUM_UNIT, TOWNHOUSE, MULTI_FAMILY, VACANT_LAND, MANUFACTURED_HOME, UNKNOWN.

Number. Paid plans. Only listings whose gross rental yield (annual rent estimate over current price, percent; `deal.grossYield`) is at least this. Listings without a rent estimate never match.

Number. Only listings with openingBid at or below this amount.

Enum. Response format. `csv` returns one row per listing with nested fields as dotted columns (bidding.currentHighBid) and the totals in the X-Total-Count and X-Returned headers; pair it with `rapidapi-key=YOUR_KEY` in the query string to load results straight into a Google Sheets IMPORTDATA() cell.

since Optional

Date (yyyy-mm-dd). ISO 8601 date (YYYY-MM-DD). Only listings listed on or after this date: HUD (list date), Fannie Mae (listing start date) and Redfin (days on market) carry dates; Auction.com listings flagged \\\"newly listed\\\" pass for windows up to 14 days; Freddie Mac has no listing date and is excluded when `since` is set.

Number. Minimum bedrooms.

minDiscount Optional

Number. Paid plans. Only listings whose current price is at least this many percent below the estimated value (Auction.com listings with an estimate; `deal.discountToEstimate`). Listings without an estimate never match.

Integer. Number of listings to skip (with `limit`).

...

Integer. Page size, 1-500. Default: all listings. `meta.totalCount` is the count after filtering, `meta.returned` the size of this page.

Default: 10

...

Maximum: 500 

Enum. Sort order (stable; listings without the sort field come last). Default: source order. spread_desc, discount_desc and yield_desc rank by the deal block (Auction.com listings with an estimate); other listings come last. The three deal sorts are paid-plan parameters (403 on the free plan).

Enum. Search radius in miles. Allowed values: 5, 10, 25, 50, 100. Default: 25.

HUD HomeStore

HUD foreclosure listings, official government properties from the U.S. Department of Housing and Urban Development

Returns only HUD HomeStore listings, official government foreclosures from the U.S. Department of Housing and Urban Development.

Best for: First-time homebuyers, owner-occupants eligible for HUD programs, and investors seeking government-backed deals.

Accepts the shared filter, sort, pagination and `since` parameters; they are applied after the (cached) scrape, so they cost nothing extra.</content>
</result>

<result id="5">
<title>Foreclosure Finder</title>
<url>https://rapidapi.com/claytoncloudsolutions-claytoncloudsolutions-default/api/foreclosure-finder1/playground/getHudListingDetails</url>
<content>X-RapidAPI-Key

Not Authorized

Headers

X-RapidAPI-Host*

foreclosure-finder1.p.rapidapi.com

Query Parameters

url Optional

String. Optional: the `propertyLink` from the search result. Must be a HUD HomeStore page; lets the lookup skip a step for sources whose detail page is not keyed by the listing id.

Path Parameters

id*

105-123456

String. The listing’s `listingId` as returned by a HUD HomeStore search

Body No request body examples available

## Endpoint documentation

HUD HomeStore

HUD foreclosure listings, official government properties from the U.S. Department of Housing and Urban Development

Fetches the listing’s own page and returns every photo, property facts, the listing period and bid deadline, FHA / 203(k) / $100-down eligibility, revitalization-area and flood-zone flags, the asset manager and listing broker contacts, and the addendum PDFs (property condition report, disclosures, lead-based paint, flyer). HUD publishes no free-text description, so `description` is the broker's comments when present, on top of the same core fields the search endpoints return (through the same plan-based field set, so a plan sees in the detail exactly what it sees in search results). Cached for one hour per listing.

Use the HUD case number (`listingId` from any HUD search result, e.g. `105-123456`). Detail calls are how an app spends requests once it has a search result to show.

Example: `/listing/hud/105-123456`

### Path parameters

id string Required</content>
</result>
---

Title: HUD Homestore Redesign User Guide
URL: https://www.hudp260.com/wp-content/uploads/sites/38/2023/12/HHS-Redesign-User-Guide.pdf
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\7c4ad24f-e4eb-4433-b73d-9402c7164045.txt
Size: 70.7 KB, 1163 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---


### Turn 183 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor-computer-use
- toolName: computer_screenshot
- arguments: {}
- mcpDetails: {"description":"Capture the desktop to see if HUD HomeStore is open in Chrome"}

### Turn 184 (Function)
[tool_response]
Captured primary display: 3840x2160 physical, downscaled 2.64x (area filter) into the 1456x840 model canvas. Content occupies y=10..828; rows outside are letterbox.
Screenshot saved to C:\Users\ARCHVA~2\AppData\Local\Temp\cursor\screenshots\computer-1794354966599-ad8ff0.webp

### Turn 185 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor-computer-use
- toolName: computer_zoom
- arguments: {"x1":0,"y1":780,"x2":1455,"y2":839}
- mcpDetails: {"description":"Zoom the taskbar to find Chrome"}

### Turn 186 (Function)
[tool_response]
Invalid arguments for computer_zoom: x2: The region is 1456×60; with 20% padding it does not fit the 1280 px output edge and the 1568-patch budget at the screenshot's own resolution, so it would come back no sharper than the screenshot. The long edge may be up to 914 canvas pixels at any aspect when the other edge is modest; zoom into a smaller area, or read the screenshot directly.

Refusal code: invalid_arguments. Recommended next step: retry — Nothing was actuated. Correct the argument the message names and call the same tool again.

### Turn 187 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor-computer-use
- toolName: computer_key
- arguments: {"key":"alt+tab"}
- mcpDetails: {"description":"Switch to the previous app, likely Chrome"}

### Turn 188 (Function)
[tool_response]
Pressed alt+tab. Screen changed 97.3%.

### Turn 189 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor-computer-use
- toolName: computer_zoom
- arguments: {"x1":400,"y1":300,"x2":1050,"y2":430}
- mcpDetails: {"description":"Zoom HUD search bar to click it"}

### Turn 190 (Function)
[tool_response]
Zoomed into canvas region (400, 300)-(1050, 430); with 20% padding this image shows canvas x 269..1181, y 273..457 = physical pixels x 710..3115, y 694..1180 of the 3840x2160 display. Image size 1280x259 px at 1.88x downscale of native resolution (the padded region was wider than the 1280 px output cap), 1.4x sharper than the full screenshot. zoom_id=zoom-6d94-1. To act on a target you located in THIS image, pass zoom_id "zoom-6d94-1" and the target's x (0..1279) and y (0..258) in this image's pixels to computer_click, computer_move, computer_scroll or computer_drag; the sidecar maps them to the screen. Without zoom_id, coordinates are full-screenshot canvas pixels as usual. Every action still returns a full-canvas screenshot, not a zoom.

### Turn 191 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor-computer-use
- toolName: computer_click
- arguments: {"x":500,"y":155,"zoom_id":"zoom-6d94-1"}
- mcpDetails: {"description":"Click HUD search field"}

### Turn 192 (Function)
[tool_response]
Clicked (500, 155) in zoom image zoom-6d94-1 (physical (1650, 986), canvas (625, 384)) with left button (count 1). Screen changed 5.4%.
Inset, not the full screen: canvas x 486..765, y 304..463 around the click at 2.0x the screenshot's scale, 560x320 px. To act on something in it, pass zoom_id "zoom-6d94-2" with x 0..559 and y 0..319 in inset pixels; without zoom_id, coordinates are full-canvas as usual.

### Turn 193 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor-computer-use
- toolName: computer_type
- arguments: {"text":"Tennessee"}
- mcpDetails: {"description":"Type Tennessee into HUD search"}

### Turn 194 (Function)
[tool_response]
Sent 9 character(s) to the focused input. Whether they arrived as sent was not checked: it is a Chromium-based app, which reading its text would slow for the rest of its life. Confirm on the screenshot. Screen changed 2.0%.
Inset, not the full screen: canvas x 497..941, y 298..552 around what the typing changed at 1.3x the screenshot's scale, 560x320 px. To act on something in it, pass zoom_id "zoom-6d94-3" with x 0..559 and y 0..319 in inset pixels; without zoom_id, coordinates are full-canvas as usual.

### Turn 195 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor-computer-use
- toolName: computer_click
- arguments: {"x":80,"y":230,"zoom_id":"zoom-6d94-3"}
- mcpDetails: {"description":"Select TN from HUD search suggestions"}

### Turn 196 (Function)
[tool_response]
Clicked (80, 230) in zoom image zoom-6d94-3 (physical (1478, 1244), canvas (560, 481)) with left button (count 1). Screen changed 3.2%.
Inset, not the full screen: canvas x 420..699, y 402..561 around the click at 2.0x the screenshot's scale, 560x320 px. To act on something in it, pass zoom_id "zoom-6d94-4" with x 0..559 and y 0..319 in inset pixels; without zoom_id, coordinates are full-canvas as usual.

### Turn 197 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor-computer-use
- toolName: computer_zoom
- arguments: {"x1":780,"y1":330,"x2":920,"y2":430}
- mcpDetails: {"description":"Zoom HUD orange search button"}

### Turn 198 (Function)
[tool_response]
Zoomed into canvas region (780, 330)-(920, 430); with 20% padding this image shows canvas x 751..949, y 309..451 = physical pixels x 1982..2504, y 789..1164 of the 3840x2160 display. Image size 1280x920 px at 2.45x magnification of native resolution, 6.5x sharper than the full screenshot. zoom_id=zoom-6d94-5. To act on a target you located in THIS image, pass zoom_id "zoom-6d94-5" and the target's x (0..1279) and y (0..919) in this image's pixels to computer_click, computer_move, computer_scroll or computer_drag; the sidecar maps them to the screen. Without zoom_id, coordinates are full-screenshot canvas pixels as usual. Every action still returns a full-canvas screenshot, not a zoom.

### Turn 199 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor-computer-use
- toolName: computer_click
- arguments: {"x":1050,"y":500,"zoom_id":"zoom-6d94-5"}
- mcpDetails: {"description":"Click HUD search magnifying glass"}

### Turn 200 (Function)
[tool_response]
Clicked (1050, 500) in zoom image zoom-6d94-5 (physical (2411, 993), canvas (914, 386)) with left button (count 1). Screen changed 53.6%.

### Turn 201 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor-computer-use
- toolName: computer_wait
- arguments: {"ms":2500}
- mcpDetails: {"description":"Wait for HUD Tennessee listings to render"}

### Turn 202 (Function)
[tool_response]
Waited 2500ms.
Captured primary display: 3840x2160 physical, downscaled 2.64x (area filter) into the 1456x840 model canvas. Content occupies y=10..828; rows outside are letterbox.

### Turn 203 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor-computer-use
- toolName: computer_zoom
- arguments: {"x1":1180,"y1":155,"x2":1420,"y2":210}
- mcpDetails: {"description":"Zoom More Filters control on HUD results"}

### Turn 204 (Function)
[tool_response]
Zoomed into canvas region (1180, 153)-(1420, 212); with 20% padding this image shows canvas x 1131..1455, y 140..225 = physical pixels x 2984..3839, y 345..567 of the 3840x2160 display. Image size 1280x333 px at 1.50x magnification of native resolution, 3.9x sharper than the full screenshot. zoom_id=zoom-6d94-6. To act on a target you located in THIS image, pass zoom_id "zoom-6d94-6" and the target's x (0..1279) and y (0..332) in this image's pixels to computer_click, computer_move, computer_scroll or computer_drag; the sidecar maps them to the screen. Without zoom_id, coordinates are full-screenshot canvas pixels as usual. Every action still returns a full-canvas screenshot, not a zoom. The requested 241×56 canvas px region was widened to the 120×60 minimum around it, so the target has its surroundings in view.

### Turn 205 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor-computer-use
- toolName: computer_click
- arguments: {"x":1280,"y":188}
- mcpDetails: {"description":"Click More Filters on HUD results"}

### Turn 206 (Function)
[tool_response]
Clicked (1280, 188) with left button (count 1). Screen changed 0.03%.
Inset, not the full screen: canvas x 912..1296, y 188..407 around what the click changed at 1.5x the screenshot's scale, 560x320 px. To act on something in it, pass zoom_id "zoom-6d94-7" with x 0..559 and y 0..319 in inset pixels; without zoom_id, coordinates are full-canvas as usual.

### Turn 207 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor-computer-use
- toolName: computer_click
- arguments: {"x":530,"y":75,"zoom_id":"zoom-6d94-7"}
- mcpDetails: {"description":"Click More Filters text on HUD"}

### Turn 208 (Function)
[tool_response]
Clicked (530, 75) in zoom image zoom-6d94-7 (physical (3367, 606), canvas (1276, 239)) with left button (count 1). Screen changed 36.7%.

### Turn 209 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor-computer-use
- toolName: computer_zoom
- arguments: {"x1":80,"y1":500,"x2":280,"y2":580}
- mcpDetails: {"description":"Zoom Single Family Home checkbox"}

### Turn 210 (Function)
[tool_response]
Zoomed into canvas region (80, 500)-(280, 580); with 20% padding this image shows canvas x 39..321, y 483..597 = physical pixels x 103..848, y 1249..1548 of the 3840x2160 display. Image size 1280x515 px at 1.72x magnification of native resolution, 4.5x sharper than the full screenshot. zoom_id=zoom-6d94-8. To act on a target you located in THIS image, pass zoom_id "zoom-6d94-8" and the target's x (0..1279) and y (0..514) in this image's pixels to computer_click, computer_move, computer_scroll or computer_drag; the sidecar maps them to the screen. Without zoom_id, coordinates are full-screenshot canvas pixels as usual. Every action still returns a full-canvas screenshot, not a zoom.

### Turn 211 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor-computer-use
- toolName: computer_click
- arguments: {"x":175,"y":555}
- mcpDetails: {"description":"Check Single Family Home on HUD filters"}

### Turn 212 (Function)
[tool_response]
Clicked (175, 555) with left button (count 1). Screen changed 49.9%.

### Turn 213 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor-computer-use
- toolName: computer_click
- arguments: {"x":175,"y":500}
- mcpDetails: {"description":"Uncheck Investor buyer type"}

### Turn 214 (Function)
[tool_response]
Clicked (175, 500) with left button (count 1). Screen changed 0.13%.
Inset, not the full screen: canvas x 35..314, y 420..579 around the click at 2.0x the screenshot's scale, 560x320 px. To act on something in it, pass zoom_id "zoom-6d94-9" with x 0..559 and y 0..319 in inset pixels; without zoom_id, coordinates are full-canvas as usual.

### Turn 215 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor-computer-use
- toolName: computer_zoom
- arguments: {"x1":40,"y1":620,"x2":180,"y2":680}
- mcpDetails: {"description":"Zoom Clear All on HUD filter panel"}

### Turn 216 (Function)
[tool_response]
Zoomed into canvas region (40, 620)-(180, 680); with 20% padding this image shows canvas x 11..209, y 607..693 = physical pixels x 30..552, y 1575..1802 of the 3840x2160 display. Image size 1280x558 px at 2.45x magnification of native resolution, 6.5x sharper than the full screenshot. zoom_id=zoom-6d94-10. To act on a target you located in THIS image, pass zoom_id "zoom-6d94-10" and the target's x (0..1279) and y (0..557) in this image's pixels to computer_click, computer_move, computer_scroll or computer_drag; the sidecar maps them to the screen. Without zoom_id, coordinates are full-screenshot canvas pixels as usual. Every action still returns a full-canvas screenshot, not a zoom.

### Turn 217 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor-computer-use
- toolName: computer_click
- arguments: {"x":700,"y":300,"zoom_id":"zoom-6d94-10"}
- mcpDetails: {"description":"Check Single Family Home filter"}

### Turn 218 (Function)
[tool_response]
Clicked (700, 300) in zoom image zoom-6d94-10 (physical (316, 1697), canvas (119, 653)) with left button (count 1). Screen changed 0.12%.
Inset, not the full screen: canvas x 0..279, y 573..732 around the click at 2.0x the screenshot's scale, 560x320 px. To act on something in it, pass zoom_id "zoom-6d94-11" with x 0..559 and y 0..319 in inset pixels; without zoom_id, coordinates are full-canvas as usual.

### Turn 219 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor-computer-use
- toolName: computer_click
- arguments: {"x":1320,"y":670}
- mcpDetails: {"description":"Click Done to apply HUD filters"}

### Turn 220 (Function)
[tool_response]
Clicked (1320, 670) with left button (count 1). Screen changed 48.8%.

### Turn 221 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor-computer-use
- toolName: computer_zoom
- arguments: {"x1":1260,"y1":640,"x2":1420,"y2":720}
- mcpDetails: {"description":"Zoom HUD Done button"}

### Turn 222 (Function)
[tool_response]
Zoomed into canvas region (1260, 640)-(1420, 720); with 20% padding this image shows canvas x 1227..1453, y 623..737 = physical pixels x 3238..3832, y 1618..1918 of the 3840x2160 display. Image size 1280x648 px at 2.15x magnification of native resolution, 5.7x sharper than the full screenshot. zoom_id=zoom-6d94-12. To act on a target you located in THIS image, pass zoom_id "zoom-6d94-12" and the target's x (0..1279) and y (0..647) in this image's pixels to computer_click, computer_move, computer_scroll or computer_drag; the sidecar maps them to the screen. Without zoom_id, coordinates are full-screenshot canvas pixels as usual. Every action still returns a full-canvas screenshot, not a zoom.

### Turn 223 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor-computer-use
- toolName: computer_click
- arguments: {"x":700,"y":620,"zoom_id":"zoom-6d94-12"}
- mcpDetails: {"description":"Click orange Done on HUD filters"}

### Turn 224 (Function)
[tool_response]
Clicked (700, 620) in zoom image zoom-6d94-12 (physical (3563, 1906), canvas (1351, 732)) with left button (count 1). Screen changed 35.8%.

### Turn 225 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor-computer-use
- toolName: computer_scroll
- arguments: {"x":400,"y":500,"direction":"down","amount":12}
- mcpDetails: {"description":"Scroll HUD Tennessee listing cards"}

### Turn 226 (Function)
[tool_response]
Scrolled down x12 at (400, 500). Screen changed 0.02%.

### Turn 227 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor-computer-use
- toolName: computer_click
- arguments: {"x":430,"y":620}
- mcpDetails: {"description":"Open first Tennessee HUD listing"}

### Turn 228 (Function)
[tool_response]
Clicked (430, 620) with left button (count 1). Screen changed 0.02%.
Inset, not the full screen: canvas x 279..558, y 486..645 around what the click changed at 2.0x the screenshot's scale, 560x320 px. To act on something in it, pass zoom_id "zoom-6d94-13" with x 0..559 and y 0..319 in inset pixels; without zoom_id, coordinates are full-canvas as usual.

### Turn 229 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor-computer-use
- toolName: computer_zoom
- arguments: {"x1":350,"y1":640,"x2":560,"y2":700}
- mcpDetails: {"description":"Zoom HUD listing address link"}

### Turn 230 (Function)
[tool_response]
Zoomed into canvas region (350, 640)-(560, 700); with 20% padding this image shows canvas x 307..603, y 627..713 = physical pixels x 811..1591, y 1628..1855 of the 3840x2160 display. Image size 1280x374 px at 1.64x magnification of native resolution, 4.3x sharper than the full screenshot. zoom_id=zoom-6d94-14. To act on a target you located in THIS image, pass zoom_id "zoom-6d94-14" and the target's x (0..1279) and y (0..373) in this image's pixels to computer_click, computer_move, computer_scroll or computer_drag; the sidecar maps them to the screen. Without zoom_id, coordinates are full-screenshot canvas pixels as usual. Every action still returns a full-canvas screenshot, not a zoom.

### Turn 231 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor-computer-use
- toolName: computer_click
- arguments: {"x":500,"y":210,"zoom_id":"zoom-6d94-14"}
- mcpDetails: {"description":"Open HUD detail for Lake Oaks Dr"}

### Turn 232 (Function)
[tool_response]
Clicked (500, 210) in zoom image zoom-6d94-14 (physical (1116, 1756), canvas (423, 675)) with left button (count 1). Screen changed 84.7%.

### Turn 233 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor-computer-use
- toolName: computer_wait
- arguments: {"ms":3000}
- mcpDetails: {"description":"Wait for HUD property detail page"}

### Turn 234 (Function)
[tool_response]
Waited 3000ms.
Captured primary display: 3840x2160 physical, downscaled 2.64x (area filter) into the 1456x840 model canvas. Content occupies y=10..828; rows outside are letterbox.

### Turn 235 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor-computer-use
- toolName: computer_scroll
- arguments: {"x":800,"y":500,"direction":"down","amount":12}
- mcpDetails: {"description":"Scroll HUD property details for lot and septic"}

### Turn 236 (Function)
[tool_response]
Scrolled down x12 at (800, 500). Screen changed 27.3%.

### Turn 237 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor-computer-use
- toolName: computer_key
- arguments: {"key":"home"}
- mcpDetails: {"description":"Jump to top of HUD listing for Next Property"}

### Turn 238 (Function)
[tool_response]
Pressed home. Screen changed 27.3%.

### Turn 239 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor-computer-use
- toolName: computer_key
- arguments: {"key":"ctrl+l"}
- mcpDetails: {"description":"Focus Chrome address bar"}

### Turn 240 (Function)
[tool_response]
Pressed ctrl+l. Screen changed 26.4%.

### Turn 241 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor-computer-use
- toolName: computer_type
- arguments: {"text":"https://www.hudhomestore.gov/searchresult?citystate=Missouri\n"}
- mcpDetails: {"description":"Navigate HUD search to Missouri"}

### Turn 242 (Function)
[tool_response]
Sent 61 character(s) to the focused input. Whether they arrived as sent was not checked: it is a Chromium-based app, which reading its text would slow for the rest of its life. Confirm on the screenshot. Screen changed 26.5%.

### Turn 243 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor-computer-use
- toolName: computer_wait
- arguments: {"ms":3000}
- mcpDetails: {"description":"Wait for Missouri HUD search results"}

### Turn 244 (Function)
[tool_response]
Waited 3000ms.
Captured primary display: 3840x2160 physical, downscaled 2.64x (area filter) into the 1456x840 model canvas. Content occupies y=10..828; rows outside are letterbox.

### Turn 245 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor-computer-use
- toolName: computer_zoom
- arguments: {"x1":200,"y1":380,"x2":280,"y2":440}
- mcpDetails: {"description":"Zoom HUD price sort direction control"}

### Turn 246 (Function)
[tool_response]
Zoomed into canvas region (181, 380)-(300, 440); with 20% padding this image shows canvas x 156..325, y 367..453 = physical pixels x 413..857, y 942..1169 of the 3840x2160 display. Image size 1280x656 px at 2.88x magnification of native resolution, 7.6x sharper than the full screenshot. zoom_id=zoom-6d94-15. To act on a target you located in THIS image, pass zoom_id "zoom-6d94-15" and the target's x (0..1279) and y (0..655) in this image's pixels to computer_click, computer_move, computer_scroll or computer_drag; the sidecar maps them to the screen. Without zoom_id, coordinates are full-screenshot canvas pixels as usual. Every action still returns a full-canvas screenshot, not a zoom. The requested 81×61 canvas px region was widened to the 120×60 minimum around it, so the target has its surroundings in view.

### Turn 247 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor-computer-use
- toolName: computer_click
- arguments: {"x":1100,"y":580,"zoom_id":"zoom-6d94-15"}
- mcpDetails: {"description":"Toggle HUD sort to lowest price first"}

### Turn 248 (Function)
[tool_response]
Clicked (1100, 580) in zoom image zoom-6d94-15 (physical (795, 1143), canvas (301, 443)) with left button (count 1). Screen changed 8.2%.
Inset, not the full screen: canvas x 161..440, y 363..522 around the click at 2.0x the screenshot's scale, 560x320 px. To act on something in it, pass zoom_id "zoom-6d94-16" with x 0..559 and y 0..319 in inset pixels; without zoom_id, coordinates are full-canvas as usual.

### Turn 249 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: - Auction.com OR HUD HomeStore OR Homepath acreage septic electric nationwide minus Alaska Texas
- new_string: - HUD HomeStore public (no login): `https://www.hudhomestore.gov/searchresult?citystate=STATE` then open `propertydetails?caseNumber=` for lot sq ft and HOA. Login is only for Save Search / alerts / bid. 10 Nov Chrome: TN 14 SFH, sample Bartlett 0.29 ac + HOA — fail. MO 30 SFH, cheapest $18k St. Louis city — fail acreage. HUD More Filters: SFH / condo / manufactured only; **no vacant land, no min acres, no septic**.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- old_string: **HUD HomeStore:** Brooks created an account and logged in on Chrome (10 Nov 2026 evening). Chat will not take password or 2FA. To search HUD live, keep the session open and say **search HUD**. Saved searches/alerts are useful; bids still go through a HUD-registered broker. Same lot locks. HUD has no septic / meter-on-lot / no-HOA filter.
- new_string: **HUD HomeStore:** Brooks logged in on Chrome 10 Nov evening. Inventory is **public without login** (`searchresult?citystate=`). Login is only Save Search / email alerts / bidding (broker). Daily Slack job can hit public HUD **without Brooks**. Cannot store his password or keep his Chrome session in the cloud. First live pass: TN 14 SFH (Bartlett sample 0.29 ac + HOA); MO 30 SFH (cheapest $18k St. Louis city). HUD filters have no vacant land, min acres, or septic. Same lot locks still apply on each detail page.

### Turn 250 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 251 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md has been updated.

### Turn 252 (Assistant)
**HUD does not need your login for the daily hunt.** HomeStore listings are public. Your account is only for **Save Search**, **email alerts**, and **bidding** (a HUD-registered broker still places the bid). I will not store the password or keep your Chrome session in the cloud.

**This pass (logged-in Chrome)**  
HUD **More Filters** are: new listing, buyer type, and housing type (single family / condo / manufactured). There is **no** vacant-land, min-acre, septic, electric-on-lot, or no-HOA filter. Those only show on the detail page.

- **Tennessee:** 14 single-family homes. First card: [2339 W Lake Oaks Dr, Bartlett](https://www.hudhomestore.gov/propertydetails?caseNumber=482-515162) — $290k, **0.29 acre**, **HOA $120/year**. Out.
- **Missouri:** 30 homes. Cheapest: $18k boarded house on Palm St, St. Louis. City lot. Out.

Nothing from HUD made the board. That matches the inventory: HUD is mostly town houses, not septic-in acreage.

**How daily runs can use HUD without you**  
The Slack/morning job can open the same public URLs anyone can (`searchresult?citystate=Tennessee`, then each `propertydetails?caseNumber=`), skip AK/TX, skip manufactured, then drop anything under 1 acre or with HOA. Same locks as MLS. Your login is not in that loop.

**What only you can do once**  
In HUD, click **Save Search** on a nationwide-as-possible query (max you can set; skip manufactured). HUD will email **you** when inventory changes. Forward anything over 1 acre with no HOA, or say **refresh**.

I can add that public HUD pass to the daily job the next time we edit the automation. I cannot wire it to your HUD inbox.

### Turn 253 (Human)
<timestamp>Monday, Nov 16, 2026, 11:54 AM (UTC-5)</timestamp>
<user_query>
Use the #propertysearch channel in the SaylorFamily slack to post what you find
</user_query>

### Turn 254 (Assistant)
Finding `#propertysearch` in SaylorFamily Slack and posting the current hunt results there.
[tool_request: GetDynamicTools]
- namespace: user-slack
- pattern: search_channel|list_user|send_message|subscribe_slack
[tool_request: GetDynamicTools]
- namespace: cursor-subscriptions
- pattern: slack
[tool_request: Grep]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job
- pattern: b2houselistings|propertysearch|Slack
- glob: *.md
- head_limit: 40

### Turn 255 (Function)
[tool_response]
{"mode":"search","pattern":"search_channel|list_user|send_message|subscribe_slack","matches":[{"namespace":"user-slack","tool":"slack_complete_file_upload","description":"... [truncated]12345) are NOT accepted and fail validation — look the ID up first with slack_search_channels, or with slack_list_user_channels using types=\"im\" for a DM or types=\"mpim\" ... [truncated]"},{"namespace":"user-slack","tool":"slack_create_conversation","description":"Create a channel, DM, or group DM. Returns a channel_id for use with slack_send_message, slack_send_message_draft, or slack_schedule_message. If a user asks to message people and no cha... [truncated]"},{"namespace":"user-slack","tool":"slack_list_channel_members","description":"... [truncated] capped at 30). Use cursor from pagination_info to fetch next page. Use slack_search_channels to find a channel ID first. Use slack_search_users to find users across the ... [truncated]"},{"namespace":"user-slack","tool":"slack_list_user_channels","description":"Lists channels the user is a member of. Supports public channels, private channels, DMs (im = 1-on-1 direct messages), and Group DMs (mpim = multi-party direct messages). types accepts ... [truncated]"},{"namespace":"user-slack","tool":"slack_read_channel","description":"... [truncated]only. Use slack_read_thread with message_ts to read thread replies. Use slack_search_channels to find a channel ID by name. Use slack_search_public to search across chann... [truncated]"},{"namespace":"user-slack","tool":"slack_read_thread","description":"... [truncated]earch_public or slack_read_channel to find these values. Use slack_search_public with \"is:thread\" to find threads by content. Use slack_send_message with thread_ts to reply to a thread."},{"namespace":"user-slack","tool":"slack_schedule_message","description":"Schedules a message for future delivery to a Slack channel. Does NOT send immediately — use slack_send_message for that. post_at must be a Unix timestamp at least 2 minutes in the futur... [truncated]"},{"namespace":"user-slack","tool":"slack_search_channels","description":"Search for Slack channels by name or description. Returns channel names, IDs, topics, purposes, and archive status. Keyword tips: use terms matching channel names/descriptions (e.g., \"e... [truncated]"},{"namespace":"user-slack","tool":"slack_send_message","description":"Sends a message to a Slack channel or user. To DM a user, use their user_id as channel_id. If the user wants to send a message to themselves, the current logged in user's user_id is U01... [truncated]"},{"namespace":"user-slack","tool":"slack_send_message_draft","description":"Creates a draft message in a Slack channel. The draft is saved to the user's \"Drafts & Sent\" in Slack without sending it. ## When to Use - User wants to prepare a message without sendin... [truncated]"},{"namespace":"user-slack","tool":"slack_update_canvas","description":"... [truncated]tion (edit_type=delete) ## When NOT to Use - Create a new canvas (use `slack_create_canvas`) - Read a canvas (use `slack_read_canvas`) - Send a simple message (use `slack_send_message`)"}]}

### Turn 256 (Function)
[tool_response]
{"mode":"search","pattern":"slack","matches":[{"namespace":"cursor-subscriptions","tool":"subscribe_slack_channel","description":"Subscribe this conversation to future Slack channel messages. After subscribing, state what you are waiting for and end your turn; the event arrives as a follow-up notification in this conversation."},{"namespace":"cursor-subscriptions","tool":"subscribe_slack_new_channels","description":"Subscribe this conversation to newly created public Slack channels in the linked workspace. Optional channelNameContains filters by a case-insensitive substring of the channel name. Re-... [truncated]"},{"namespace":"cursor-subscriptions","tool":"subscribe_slack_thread","description":"Subscribe this conversation to future Slack thread messages. After subscribing, state what you are waiting for and end your turn; the event arrives as a follow-up notification in this conversation."}]}

### Turn 257 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
.\conversation.md
  107:Live pull **10 Nov 2026 late evening** (pedestal not required; city electric on lot): Hilham still Expired. Vacant preferred-cap: Gainesville MO $55k; Clarkson KY 1720108 $40k; Silva MO $54.9k; Lee Hollow $73k ROFR. Stretch: Spencer $119k; Flippin $119.9k; Bybee $145k; **Maryville Jama Way $154.9k** (new under no-pedestal lock); Jamestown $179k; Bullen Gap $189.9k; Dover Standing Rock $235k. **Waverly Richland Harbor Sold ~30 Oct.** Spencer still $119k — no Slack ping. Gadsden still out (no septic). Canvas: `canvases/land-utilities-100k.canvas.tsx`. Watch: `land-utilities-watch.md`. Dropped rows stay linked.
  111:**HUD HomeStore:** Brooks logged in on Chrome 10 Nov evening. Inventory is **public without login** (`searchresult?citystate=`). Login is only Save Search / email alerts / bidding (broker). Daily Slack job can hit public HUD **without Brooks**. Cannot store his password or keep his Chrome session in the cloud. First live pass: TN 14 SFH (Bartlett sample 0.29 ac + HOA); MO 30 SFH (cheapest $18k St. Louis city). HUD filters have no vacant land, min acres, or septic. Same lot locks still apply on each detail page.
  113:**Slack:** 13 Oct 2026 18:07 ET — v2 test posted `No new matches` to `#b2houselistings`. **7 Nov 2026:** v3 replacement draft opened in Automations (vacant ~$100k **and** house+RV ~$250k, no mobiles). After save: confirm 9:00 local, disable v2. Channel `#b2houselistings`. Spencer watch still $119k.
  180:- 4 Nov 2026: Birthday-cabin refresh. No confirmed March 2027 week under $5,000. New amenity matches posted to `#b2houselistings`: American Bearadise ($209–$749/night) and 3 Bears Retreat (from $175/night; pool table size conflicts between Cabins For You and Airbnb). Topside ceiling is now $1,049. Splashtacular and Beech Retreat unchanged.
  181:- 30 Oct 2026: Wife’s 40th cabin week locked. **March 2027**, any seven nights, pick the **cheapest** week. Separate from the 1 Oct 2027 cruise. Up to 4 people. US anywhere. Trip cap **$5,000** with fees in (~$700/night). Musts: private pool usable in March, private jacuzzi, pool table, in nature, king bed, second bedroom. Bonuses: sauna, cabin, in-house theater. All amenities private. Daily search posts **new listings only** to `#b2houselistings`, plus a note when the scan finds nothing. Sources: any property-management site, including Airbnb and VRBO. First scan posted the same day. Automations editor opened for **Birthday cabin scan**, daily at 9:00 AM. Brooks still has to save it there. Watch: `birthday-cabin-watch.md`.
  183:- 16 Nov 2026: New hunt — **Toyota Camry Hybrid XSE**. Daily web search, Slack post like the cabin scan (clickable listing link; new or price-changed only; one-line all-clear). No price cap. No mileage cap. Clean title only. Used model year **2024 or newer**. New model year **2026 or 2027**. Exterior: white, beige, gray, silver, light to medium blue. Dark gray out. Interior: beige, tan, ivory, light or medium gray. Red and black out. Ship to **110 Maple Creek, Wallace, NC 28466** (or a dealer who delivers there). US except Alaska and Hawaii. Private-party ads only in the Wallace or Wilmington area. Dealers nationwide if they ship. Target Slack: workspace **SaylorFamily** (`saylorfamily-group.slack.com`). Reconnected 16 Nov 2026. No channel is named SaylorFamily. Public channels: `#all-saylorfamily`, `#social`, `#carsearch`, `#new-channel`. Daily posts go to public `#carsearch` (`C0CJ56E2WCA`). Private-party radius locked at 30 miles of Wallace or Wilmington. Clean-title cars with a rep [... omitted end of long line]

.\camry-hybrid-xse-watch.md
  3:Daily hunt. Ship to **110 Maple Creek, Wallace, NC 28466**. Slack: **SaylorFamily** `#carsearch`.
  31:## Slack

.\.cursor\skills\camry-hybrid-xse\SKILL.md
  5:  Wallace, North Carolina, and posts new or price-changed matches to Slack
  20:- **Accidents:** a clean-title car with a reported accident stays in. Put the accident on the Slack line.
  33:## Slack

.\land-utilities-watch.md
  32:| 706 Topside Dr, Spencer TN | 243934 / RealTracs 3184193 | Stretch | Active $119k — Slack if below $119k | https://www.soldbyfarley.com/property/243934/ |
  72:## Price alerts (Slack `#b2houselistings`)

.\birthday-cabin-watch.md
  38:## Slack
  40:`#b2houselistings`. Post only a **new** place, or a place whose cheapest March 2027 week **newly** fits under $5,000. If the scan finds nothing new, post one line: no new birthday-cabin matches.
</workspace_result>

### Turn 258 (Assistant)
[tool_request: GetDynamicTools]
- namespace: user-slack
- toolName: slack_search_channels
[tool_request: GetDynamicTools]
- namespace: user-slack
- toolName: slack_send_message
[tool_request: GetDynamicTools]
- namespace: cursor-subscriptions
- toolName: subscribe_slack_channel

### Turn 259 (Function)
[tool_response]
{"tool":"slack_search_channels","description":"Search for Slack channels by name or description. Returns channel names, IDs, topics, purposes, and archive status. Keyword tips: use terms matching channel names/descriptions (e.g., \"engineering\", \"\\\"project alpha\\\"\"). Names are typically lowercase with hyphens. Use slack_read_channel to read messages from a known channel. Use slack_search_public to search message content across channels. --- Split your search query into 2 fields: 1. `keywords` — Lexical terms that must appear in the channel's name or attributes. Each element should be a single word or \"quoted phrase\". All AND'd. 2. `natural_language_query` — User's question in conversational tone for semantic re-ranking. Preserve original phrasing; on follow-ups incorporate prior context. Require `natural_language_query` + `keywords`. ❌ Semantic search is not available for this user. Strategy: Use keywords for subject terms. If 0 results, broaden by simplifying keywords. ---","inputSchema":{"type":"object","properties":{"channel_types":{"type":"string","description":"Comma-separated list of channel types to include in the search. Defaults to public_channel. Mix and match channel types by providing a comma-separated list of any combination of public_channel, private_channel. Example: public_channel,private_channel; Second Example: public_channel"},"cursor":{"type":"string","description":"The cursor returned by the API. Omit this parameter for the first request, and use this to get the next page of results"},"limit":{"type":"integer","description":"Number of results to return, up to a max of 20. Defaults to 20."},"response_format":{"type":"string","description":"Level of detail (default: 'detailed'). Options: 'detailed', 'concise'","enum":["detailed","concise"]},"include_archived":{"type":"boolean","description":"Include archived channels in the search results"},"keywords":{"type":"array","description":"Array of lexical search terms. Each element MUST be a single word (no spaces) OR an exact phrase in quotes. All elements are AND'd (every element must match). Use the author test: only include words the author would naturally write.","items":{"type":"string"}},"natural_language_query":{"type":"string","description":"The user's question restated in conversational tone. Used for semantic reranking. Do not include filter-like content (people, channels, dates) — those belong in filters. Pass an empty string when the query is purely structural (only filters, no semantic question)."}},"required":[]}}

### Turn 260 (Function)
[tool_response]
{"tool":"slack_send_message","description":"Sends a message to a Slack channel or user. To DM a user, use their user_id as channel_id. If the user wants to send a message to themselves, the current logged in user's user_id is U01DB4S6MGF. Return the message link to the user. Message uses standard markdown (**bold**, _italic_, `code`, ~~strikethrough~~, >blockquotes, lists, links, code blocks, tables, headers). Limited to 5000 chars per text element. Tables use standard Markdown syntax with `|` as column delimiters. Do NOT escape the structural `|` characters that form the table borders and column separators. Only escape `|` as `\\|` when a literal pipe character appears inside a cell value. Code blocks can include a language specifier (e.g. ```python, ```js, ```bash) for syntax highlighting and copy functionality. Do not include sensitive info in link query params. Cannot post to externally shared (Slack Connect) channels. Thread replies: set thread_ts to parent message timestamp, reply_broadcast=true to also post to channel. Link previews: when your message contains links from apps installed in the workspace (e.g. GitHub, Jira, Figma), set unfurl_app_links=true to enable rich link previews for those URLs. Use slack_search_channels to find channel IDs, slack_search_users to find user IDs. If user has not reviewed the message, use slack_send_message_draft instead.","inputSchema":{"type":"object","properties":{"channel_id":{"type":"string","description":"Search all channels"},"message":{"type":"string","description":"Add a message"},"thread_ts":{"type":"string","description":"Provide another message's ts value to make this message a reply"},"reply_broadcast":{"type":"boolean","description":"Also send to conversation"},"draft_id":{"type":"string","description":"ID of the draft to delete after sending"},"unfurl_app_links":{"type":"boolean","description":"Set to true to enable link previews from installed apps (e.g. GitHub, Jira) in the message"}},"required":["channel_id","message"]}}

### Turn 261 (Function)
[tool_response]
{"tool":"subscribe_slack_channel","description":"Subscribe this conversation to future Slack channel messages. After subscribing, state what you are waiting for and end your turn; the event arrives as a follow-up notification in this conversation.","inputSchema":{"type":"object","properties":{"channelId":{"type":"string"},"topLevelOnly":{"type":"boolean","description":"Ignore messages posted in threads."},"expiresInSeconds":{"type":"number"}},"required":["channelId"]}}

### Turn 262 (Assistant)
[tool_request: CallDynamicTool]
- namespace: user-slack
- toolName: slack_search_channels
- arguments: {"keywords":["propertysearch"],"natural_language_query":"Find the propertysearch channel","channel_types":"public_channel,private_channel","include_archived":false,"limit":20}
- mcpDetails: {"description":"Search SaylorFamily Slack for #propertysearch"}
[tool_request: GetDynamicTools]
- namespace: user-slack
- toolName: slack_list_user_channels

### Turn 263 (Function)
[tool_response]
{"results":"# Search Results for: \n\n## Channels (1 results)\n### Result 1 of 1\nName: #propertysearch\nCreator: Brooks Saylor (<@U0CHPU7KQ87)\nCreated: 2026-11-16 11:52:05 EST\nPermalink: [link](https:\/\/saylorfamily-group.slack.com\/archives\/C0CJ447LJG6)\nIs Archived: false\nChannel Type: public_channel\n\n---\n\n","pagination_info":"End of results - No more pages available.\\n"}

### Turn 264 (Function)
[tool_response]
{"tool":"slack_list_user_channels","description":"Lists channels the user is a member of. Supports public channels, private channels, DMs (im = 1-on-1 direct messages), and Group DMs (mpim = multi-party direct messages). types accepts a comma-separated list: public_channel, private_channel, im (DM), mpim (Group DM). Default: \"public_channel,private_channel\". To include DMs or Group DMs, add them explicitly (e.g., types=\"public_channel,private_channel,im,mpim\" for all). shared filters by Slack Connect (external sharing), independent of types: \"any\" (default), \"slack_connect\" (only channels shared externally with another org), \"internal\" (exclude them). Same-org cross-workspace sharing is not Slack Connect and counts as internal. Archived channels are included by default. Pass exclude_archived=true to hide them. DMs and Group DMs lack user-set names/topics. DMs show the other participant's display name; Group DMs show members. name_prefix is case-insensitive. cursor paginates results: pass the next_cursor from a previous response to fetch the next page. It works with every filter, including name_prefix and shared. team_id restricts the results to a single workspace. On a multi-workspace (Grid) org, channel memberships are per-workspace, so pass team_id (an encoded workspace ID like \"T012AB3C4\") to list channels in a specific workspace; without it, results come from the user's default workspace only. Related: slack_search_channels (channels you're not in), slack_read_channel (read messages). Examples: - DMs only: slack_list_user_channels(types=\"im\") - Group DMs only: slack_list_user_channels(types=\"mpim\") - Private + DMs: slack_list_user_channels(types=\"private_channel,im\") - All types: slack_list_user_channels(types=\"public_channel,private_channel,im,mpim\") - Slack Connect only: slack_list_user_channels(shared=\"slack_connect\") - Exclude Slack Connect: slack_list_user_channels(shared=\"internal\") - Prefix filter: slack_list_user_channels(name_prefix=\"eng-\") - IDs only: slack_list_user_channels(format=\"ids_only\")","inputSchema":{"type":"object","properties":{"types":{"type":"string","description":"Comma-separated list of channel types to include. Valid values: public_channel, private_channel, mpim, im. Default: \"public_channel,private_channel\" (DMs and Group DMs are excluded unless explicitly listed)."},"shared":{"type":"string","description":"Filter by Slack Connect (external sharing) status, independent of `types`. Valid values: \"any\" (default, no filter), \"slack_connect\" (only channels shared externally with another organization), \"internal\" (exclude externally-shared channels). Note: channels shared only across workspaces within the same org (not Slack Connect) count as internal."},"name_prefix":{"type":"string","description":"Filter channels whose name starts with this string (case-insensitive)"},"exclude_archived":{"type":"boolean","description":"Exclude archived channels (default: false)"},"limit":{"type":"integer","description":"Max channels to return (default: 50, max: 200)"},"cursor":{"type":"string","description":"Pagination cursor from a previous response. Pass it to fetch the next page of results."},"format":{"type":"string","description":"Output format: 'full' (default, all details), 'ids_only' (just channel IDs), or 'names_only' (just channel names)"},"team_id":{"type":"string","description":"Encoded workspace ID (e.g. \"T012AB3C4\") to list channels from. On a multi-workspace org, channel memberships are per-workspace; without this, results come from the user's default workspace only."}},"required":[]}}

### Turn 265 (Assistant)
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- limit: 80

### Turn 266 (Function)
[tool_response]
# Land with power + septic (~$100k)

Chat: land hunt (this thread). Refresh on demand: say **refresh**. Do not quote a prior session’s status without re-fetching primary MLS the same day.

Last live check: **10 Nov 2026, late evening ET** (nationwide equal search; AK/TX out). Hunt ceiling **~$300k**. Vacant preferred **~$100k**. RV pedestal not required.

## Locked filters

- **Active or Contingent** (locked 10 Nov 2026). Always keep Contingent on the board. Drop Sold, Pending, Expired, Withdrawn.
    10|- Vacant preferred **~$100k**. Hunt ceiling **~$300k** (locked 10 Nov 2026). Stretch vacant and house+RV under $300k stay on the board.
- **More than 1 acre** (1.00 acre fails).
- Electric: **city/utility meter on the lot** (locked 10 Nov 2026). “At the road” is a gap. **RV pedestal is not required.** 50/30-amp is a plus (typical add ~$1.2k–$3k if the panel can take it).
- Septic **tank installed**. Perc / permit / “available” is a gap. A lagoon or **holding tank** counts as installed wastewater but is not a conventional drainfield — **flag**, keep on the board (locked 10 Nov 2026).
- Water can wait.
- **No HOA / POA.** CC&Rs or deed restrictions with no association are also **out** until the docs are read and they clearly allow live-in RV + guest RV + STR (locked 10 Nov 2026).
- ~30 min of a city or large town (Livingston-size towns are a soft pass until Brooks says no). Confirmed 10 Nov 2026.
- Snow: **optional**. A 4–6 inch storm is a plus, not a must.
- Zoning musts: live in RV, guest RV pad, STR of a tiny house.
- **Vacant with no house is a full option** (locked 7 Nov 2026), not a near-miss of the house hunt.
    20|- **Map (locked 10 Nov 2026):** all US states except **Alaska** and **Texas**, **equal query weight**. No TN/AR/MO/KY (or NC/GA) priority belt. 0% wage tax is a plus, not a must. Florida and the Northeast are in if the other locks fit.

Primary sources beat syndication.

## Watchlist (re-fetch these URLs)

| Address | MLS | Cap | Status this check | Primary URL |
| --- | --- | --- | --- | --- |
| 291 County Road 804, Gainesville MO | SMRMLS 60322873 | Under | Active $55k (CB 8 Nov) | https://www.compass.com/homedetails/291-County-Road-804-Gainesville-MO-65655/2DZT13_pid/ |
| 1330 River Rd, Clarkson KY (1.33 ac septic-in) | Metro Search 1720108 | Under | Active $40k (CB 30 Oct) | https://bluegrassteam.com/property/94-1720108-1330-River-Rd-Clarkson-KY-42726/ |
    30|| 0 Wayne 213, Silva MO | MARIS 26061620 | Under | Active $54.9k (clock ~45 min) | https://rivers.realty/mo-real-estate/silva/0-wayne-213-mls-26061620 |
| 737 Lee Hollow Rd, Indian Mound TN | RealTracs 3309049 | Under | Active $73k + ROFR (THFRE 10 Nov) | https://www.thfre.com/property/3309049/ |
| 706 Topside Dr, Spencer TN | 243934 / RealTracs 3184193 | Stretch | Active $119k — Slack if below $119k | https://www.soldbyfarley.com/property/243934/ |
| 910 MC 7097, Flippin AR | 1348447 | Stretch | Active $119.9k · 50-amp RV pad + septic | https://www.remax-midstates.com/realestate/details/118083678/910-mc-7097-flippin-ar-72634 |
| 819 Jama Way, Maryville TN | KAARMLS 1333587 | Stretch | Active $154.9k · electric + septic on lot (weather head damaged) | https://theknoxfox.com/home/819-jama-way-maryville-tn-37803-7114aec3 |
| 1020 Rhodes Rd, Bybee TN | KAARMLS 1331237 | Stretch | Active $145k · 50-amp + septic | https://www.compass.com/homedetails/1020-Rhodes-Rd-Bybee-TN-37713/TKGWU_pid/ |
| 186 Crockett Cemetery Rd, Jamestown TN | 245594 | Stretch | Active $179k · 200-amp shop + septic | https://www.soldbyfarley.com/property/245594/ |
| 22 Old Bullen Gap Rd, Blue Ridge GA | 422394 | Stretch | Active $189.9k | https://www.compass.com/homedetails/22-Old-Bullen-Gap-Rd-Blue-Ridge-GA-30513/QVYQT_pid/ |
| 234 Lower Standing Rock Rd, Dover TN | 3521011 | Stretch | Active $235k · dual RV + septic (revived at $300k ceiling) | https://bdgpartners.com/listing/mtrmls/3521011/Dover/234-Lower-Standing-Rock-Rd/ |
| 16471 Hwy 20, Casper WY | 20263876 | Stretch | Active $240k (CB 5 Nov) | https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/ |
    40|| 174 Turkey Town Rd, Hilham TN | KAARMLS 1333829 | — | **Expired 25 Sep 2026** (watch for relist; syndication still stale-Active) | https://www.compass.com/homedetails/174-Turkey-Town-Rd-Hilham-TN-38568/S3V8G_pid/ |
| 108 Alamillo Rd, San Acacia NM | SWMLS 1113491 | Under | Active $80k · 1.4 ac · new 3-bed septic · electricity connected | https://www.nmhousesearch.com/listing/1113491-108-alamillo-road-san-acacia-nm-87831/ |
| 8504 US Hwy 166, Arkansas City KS | SCKMLS 668434 | Under | **Contingent** $50k · 2.62 ac · electric + two septics + RV hookups · flood + industrial. Listing page only — never the 67005 index | https://usdaproperties.com/property/ks/67005/8973832683/ |
| 8804 Becker Rd, Springwater NY | NYSAMLS S1689467 | Under | Active $56.9k · 1.4 ac · 100-amp + 30-amp RV · **septic holding tank** | https://canaanrealtyny.com/ny/springwater/8804-becker-road/ |

## New-listing scan queries

- vacant land septic installed electric meter acreage under $100000 Active no HOA (rotate all US regions except AK/TX)
- vacant land septic installed electric acres under $300000 Active no HOA Pacific Northwest Mountain West Midwest Northeast Southeast
- site built cabin house 2 acres septic electric Active under $300000 no manufactured no HOA (rotate all US regions except AK/TX)
    50|- bank owned OR REO OR HUD land OR house septic electric acres Active under $300000 no HOA (nationwide minus AK/TX)
- HUD HomeStore public (no login): `https://www.hudhomestore.gov/searchresult?citystate=STATE` then open `propertydetails?caseNumber=` for lot sq ft and HOA. Login is only for Save Search / alerts / bid. 10 Nov Chrome: TN 14 SFH, sample Bartlett 0.29 ac + HOA — fail. MO 30 SFH, cheapest $18k St. Louis city — fail acreage. HUD More Filters: SFH / condo / manufactured only; **no vacant land, no min acres, no septic**.

Skip: perc-only, electric-at-the-road-only, HOA/POA lake lots, 1.00 acre, Sold/Pending/Expired, Alaska, **all Texas**. Do **not** skip Contingent. Do **not** skip a region because it is outside TN/AR/MO/KY.

## Do not revive

**TBD N Hwy 80 St. David AZ** (no HOA claimed; MLS CC&R/deed-restriction fields yes — out until docs prove RV+STR); **3224 S Amethyst Rd Golden Valley AZ** (CB Sold 6 Nov 2026); **16876 Southview Trl Stone Lake WI** (Edina Off Market); **767 Wichser Rd Gruetli-Laager TN** (bank-owned, Pending, septic unverified); **3170 Richland Harbor Rd Waverly TN** (MLS 3610874 Sold ~30 Oct 2026 $107.9k); **1431 Persimmon Pond Rd Pocahontas AR** (CARMLS 26032438 Sold 28 Oct 2026); Keshena WI Legend Lake (POA); Neshkoro WI Sold; Glidden WI Closed; Clifton Morrison Creek Pending; Grover NC Cleveland County RV ban; Westfield NC 1.00 acre; LandHabit Pottawatomie Sold; Lakeland GA (utilities not in); Meadview AZ (confirm utilities before reopening); Jefferson SD Sold; Riverton WY 8 Mile Rd Sold; **all Texas** (incl. Thornton TX); **all Alaska**; 5924 Adako Rd Lenoir NC (RA-20 10-acre RV rule); 1126 Rector Corner Marshall NC Sold; 7 Asher Dr Hardy AR Closed; 11150 NW 78th Chiefland FL Sold; **1034 Gadsden Way Spencer TN** (sewer/septic none); Gepp AR Serenity Ct Pending; Kyles Ford TN (power at road, septic needed); **1330 River Rd Clarkson KY MLS 1720104** (adjacent 2.24 ac, electric at road, no septic); 5 Peachers Ln Indian Mound (perc/permit, power at road); 195 Crisp Ln Decatur TN (no campers).

## House + RV option (~$300k ceiling, raised 10 Nov 2026)
    60|
**Second viable shape**, same lot locks, plus a **site-built house/cabin**. Cash **~$300k**. RV hookups are a plus, not a must. **Mobile / manufactured homes are out.** **Basement is a nice-to-have**, not a must. Vacant land is not dropped for lacking a house — preferred ~$100k; stretch vacant under ~$300k still counts.

| Address | MLS | Status this check | Primary URL |
| --- | --- | --- | --- |
| 660 Barber Rd, Sims AR | CARMLS 26035658 | Active $79k · 2022 tiny home (not MH) + RV hookup, amp TBD | https://searcy.remaxarkansas.com/realestate/details/133959721/660-barber-road-sims-ar-71969 |
| 1640 County Road 203, Alton MO | SMRMLS 60325363 | **Foreclosure** Active · CB **$89.5k** (RE/MAX still $99k) · 1955 ranch, 5 ac, well + septic, no HOA, as-is | https://www.coldwellbanker.com/mo/alton/1640-county-road-203/lid-P00800000HByR4QfFsuAY3EYPlw6f8hVr2bnrrmq |
| 16471 Hwy 20, Casper WY | 20263876 | Active $240k · 1-bed + multi-RV (CB 5 Nov) | https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/ |
| 8907 Hwy 218 Byp, Paris TN | 136895 | Active $209.9k · shop + 50-amp RV + septic tank (not a house) | https://www.thfre.com/property/136895/ |
| 592 Morgan Co Hwy, Harriman TN | 1353824 | **Pending 3 Nov** $160k · shop-bath + dual 50-amp | https://www.innovatelistings.com/property/tnknox-20260824190342080801000000/ |
    70|| 519 Carmichael Rd, Valley Head AL | 21927111 | **Contingent 1 Oct — keep in results** · house + full RV | https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989 |

## Price alerts (Slack `#b2houselistings`)

- **706 Topside Dr, Spencer TN 38585** — ping if asking price falls **below $119,000**. Baseline locked **8 Oct 2026**. MLS 243934 / RealTracs 3184193. Also ping Pending, Contingent, Sold, or Expired. Do not ping if it stays Active at $119k. **10 Nov late evening: still Active $119k — no ping.**

## After each refresh

Update this file’s **Last live check**, `intake.md`, `conversation.md`, `canvases/land-utilities-100k.canvas.tsx`, and `canvases/house-rv-250k.canvas.tsx`.

    80|**Dropped this pull must have listing links.** Every Place cell is a clickable primary MLS/broker URL, not plain text. Grouped regions get a representative listing link. Do this on every **refresh**, including new drops that pull.
... 1 line not shown ...

### Turn 267 (Assistant)
[tool_request: CallDynamicTool]
- namespace: user-slack
- toolName: slack_send_message
- arguments: {"channel_id":"C0CJ447LJG6","message":"*Land / house hunt — board snapshot*\nLast live MLS check: *10 Nov 2026 late evening ET* (not a same-day refresh). US minus Alaska and Texas, equal weight. Vacant preferred ~$100k, ceiling ~$300k. City electric *on the lot*, septic in, *more than 1 acre*, no HOA. RV pedestal is a plus, not a must. Active or Contingent. No mobiles.\n\n*Vacant under ~$100k*\n• <$40k> <https://bluegrassteam.com/property/94-1720108-1330-River-Rd-Clarkson-KY-42726/|1330 River Rd, Clarkson KY> — 1.33 ac, public water + electric + septic. MLS 1720108.\n• <$50k Contingent> <https://usdaproperties.com/property/ks/67005/8973832683/|8504 US Hwy 166, Arkansas City KS> — 2.62 ac, electric + two septics + RV hookups. Flood zone + industrial. Listing page only.\n• <$54.9k> <https://rivers.realty/mo-real-estate/silva/0-wayne-213-mls-26061620|0 Wayne 213, Silva MO> — electric + well + septic. Clock ~45 min.\n• <$55k> <https://www.compass.com/homedetails/291-County-Road-804-Gainesville-MO-65655/2DZT13_pid/|291 CR 804, Gainesville MO> — 3.33 ac, electric + well + septic/lagoon, RV pad.\n• <$56.9k flag> <https://canaanrealtyny.com/ny/springwater/8804-becker-road/|8804 Becker Rd, Springwater NY> — 100-amp + 30-amp RV. *Holding tank*, not a drainfield.\n• <$73k ROFR> <https://www.thfre.com/property/3309049/|737 Lee Hollow Rd, Indian Mound TN> — accepted offer + 48-hr ROFR still in remarks.\n• <$80k> <https://www.nmhousesearch.com/listing/1113491-108-alamillo-road-san-acacia-nm-87831/|108 Alamillo Rd, San Acacia NM> — new 3-bed septic, electricity connected.\n\n*House / REO under ~$300k*\n• <$79k> <https://searcy.remaxarkansas.com/realestate/details/133959721/660-barber-road-sims-ar-71969|660 Barber Rd, Sims AR> — 2022 tiny home (not MH) + RV hookup.\n• <$89.5k foreclosure> <https://www.coldwellbanker.com/mo/alton/1640-county-road-203/lid-P00800000HByR4QfFsuAY3EYPlw6f8hVr2bnrrmq|1640 CR 203, Alton MO> — 1955 ranch, 5 ac, well + septic, as-is. Some portals still $99k.\n• <Contingent> <https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989|519 Carmichael Rd, Valley Head AL> — house + full RV. Stays on the board while Contingent.\n• <$240k> <https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/|16471 Hwy 20, Casper WY> — multi-RV, 0-tax stretch.\n\n*HUD HomeStore (public, 10 Nov)* — TN 14 SFH and MO 30 SFH. Sample <https://www.hudhomestore.gov/propertydetails?caseNumber=482-515162|Bartlett TN> 0.29 ac + HOA. No HUD row met acreage + no-HOA. HUD has no vacant-land / septic / min-acre filter.\n\n*Spencer watch* — <https://www.soldbyfarley.com/property/243934/|706 Topside Dr, Spencer TN> still $119k on 10 Nov. Ping only if it drops *below* $119k.\n\nGoing forward, land/house finds (and no-new-match lines) post here in `#propertysearch`, not `#b2houselistings`. Say *refresh* in the hunt chat for a same-day MLS pull."}
- mcpDetails: {"description":"Post land/house hunt snapshot to #propertysearch"}

### Turn 268 (Function)
[tool_response]
{"message_link":"https:\/\/saylorfamily-group.slack.com\/archives\/C0CJ447LJG6\/p1794848118356639","message_context":{"message_ts":"1794848118.356639","channel_id":"C0CJ447LJG6"}}

### Turn 269 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: ## Price alerts (Slack `#b2houselistings`)
- new_string: ## Slack

SaylorFamily `#propertysearch` (`C0CJ447LJG6`). Locked 16 Nov 2026. Post finds (and no-new-match lines) here, not `#b2houselistings`. First snapshot: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848118356639

## Price alerts (Slack `#propertysearch`)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- old_string: **Slack:** 13 Oct 2026 18:07 ET — v2 test posted `No new matches` to `#b2houselistings`. **7 Nov 2026:** v3 replacement draft opened in Automations (vacant ~$100k **and** house+RV ~$250k, no mobiles). After save: confirm 9:00 local, disable v2. Channel `#b2houselistings`. Spencer watch still $119k.
- new_string: **Slack:** Land/house finds post to SaylorFamily **`#propertysearch`** (`C0CJ447LJG6`), locked 16 Nov 2026. First snapshot posted the same day. `#b2houselistings` is no longer the land-hunt channel. 13 Oct 2026 v2 test and 7 Nov v3 draft were `#b2houselistings` — retarget daily automation to `#propertysearch` when that draft is saved. Spencer watch still $119k.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- old_string: Last updated: 2026-11-10 (nationwide equal search; AK and TX still out)
- new_string: Last updated: 2026-11-16 (land/house Slack: #propertysearch)

### Turn 270 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 271 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md has been updated.

### Turn 272 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md has been updated.

### Turn 273 (Assistant)
[tool_request: Grep]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- pattern: b2house|Slack|propertysearch

### Turn 274 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
intake.md
  5:Last updated: 2026-11-16 (land/house Slack: #propertysearch)
</workspace_result>

### Turn 275 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- old_string: **Foreclosure / REO / auction:**
- new_string: **Slack:** land/house posts go to SaylorFamily `#propertysearch` (`C0CJ447LJG6`), locked 16 Nov 2026. Not `#b2houselistings`. `#carsearch` stays Camry-only.

**Foreclosure / REO / auction:**

### Turn 276 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md has been updated.

### Turn 277 (Assistant)
Posted the current board to SaylorFamily **`#propertysearch`**.

https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848118356639

That is the land/house channel going forward. **`#b2houselistings` is not used for this hunt.** `#carsearch` stays Camry-only.

The post is the **10 Nov** board (listing links, HUD miss, Spencer still $119k). It is not a same-day MLS refresh. Say **refresh** if you want a 16 Nov pull posted there next.

If the daily 9:00 automation is still aimed at `#b2houselistings`, it has to be saved again with `#propertysearch` or morning posts will miss this channel. I cannot edit a saved automation from chat.

### Turn 278 (Human)
<timestamp>Monday, Nov 16, 2026, 11:58 AM (UTC-5)</timestamp>
<user_query>
test this out by trying a run now
</user_query>

### Turn 279 (Assistant)
Running a same-day MLS pull, then posting whatever is new (or a no-new-match line) to `#propertysearch`.
[tool_request: GetDynamicTools]
- namespace: cursor
- toolName: WebFetch
[tool_request: GetDynamicTools]
- namespace: cursor
- toolName: WebSearch
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- limit: 80

### Turn 280 (Function)
[tool_response]
{"tool":"WebFetch","description":"Fetch content from a specified URL and return its contents in a readable markdown format. Use this tool when you need to retrieve and analyze web content.","inputSchema":{"type":"object","properties":{"url":{"type":"string","description":"The URL to fetch. The content will be converted to a readable markdown format."},"requestSmartModeApproval":{"type":"boolean","description":"Set to true when immediately retrying the exact same fetch after Auto-review blocks it and you decide the user should approve it through the native approval card."},"smartModeBlockReason":{"type":"string","description":"Provide the exact block reason returned by Auto-review in the prior rejection. Required when requestSmartModeApproval is true so the approval card shows the original classifier reason without re-running the classifier."}},"required":["url"]}}

### Turn 281 (Function)
[tool_response]
{"tool":"WebSearch","description":"Search web for real-time info on any topic; use for up-to-date facts not in training data, like current events or tech updates. Results include snippets and URLs.","inputSchema":{"type":"object","properties":{"search_term":{"type":"string","description":"The search term to look up on the web. Be specific and include relevant keywords for better results. For technical queries, include version numbers or dates if relevant."},"explanation":{"type":"string","description":"One sentence explanation as to why this tool is being used, and how it contributes to the goal."}},"required":["search_term"]}}

### Turn 282 (Function)
[tool_response]
# Land with power + septic (~$100k)

Chat: land hunt (this thread). Refresh on demand: say **refresh**. Do not quote a prior session’s status without re-fetching primary MLS the same day.

Last live check: **10 Nov 2026, late evening ET** (nationwide equal search; AK/TX out). Hunt ceiling **~$300k**. Vacant preferred **~$100k**. RV pedestal not required.

## Locked filters

- **Active or Contingent** (locked 10 Nov 2026). Always keep Contingent on the board. Drop Sold, Pending, Expired, Withdrawn.
    10|- Vacant preferred **~$100k**. Hunt ceiling **~$300k** (locked 10 Nov 2026). Stretch vacant and house+RV under $300k stay on the board.
- **More than 1 acre** (1.00 acre fails).
- Electric: **city/utility meter on the lot** (locked 10 Nov 2026). “At the road” is a gap. **RV pedestal is not required.** 50/30-amp is a plus (typical add ~$1.2k–$3k if the panel can take it).
- Septic **tank installed**. Perc / permit / “available” is a gap. A lagoon or **holding tank** counts as installed wastewater but is not a conventional drainfield — **flag**, keep on the board (locked 10 Nov 2026).
- Water can wait.
- **No HOA / POA.** CC&Rs or deed restrictions with no association are also **out** until the docs are read and they clearly allow live-in RV + guest RV + STR (locked 10 Nov 2026).
- ~30 min of a city or large town (Livingston-size towns are a soft pass until Brooks says no). Confirmed 10 Nov 2026.
- Snow: **optional**. A 4–6 inch storm is a plus, not a must.
- Zoning musts: live in RV, guest RV pad, STR of a tiny house.
- **Vacant with no house is a full option** (locked 7 Nov 2026), not a near-miss of the house hunt.
    20|- **Map (locked 10 Nov 2026):** all US states except **Alaska** and **Texas**, **equal query weight**. No TN/AR/MO/KY (or NC/GA) priority belt. 0% wage tax is a plus, not a must. Florida and the Northeast are in if the other locks fit.

Primary sources beat syndication.

## Watchlist (re-fetch these URLs)

| Address | MLS | Cap | Status this check | Primary URL |
| --- | --- | --- | --- | --- |
| 291 County Road 804, Gainesville MO | SMRMLS 60322873 | Under | Active $55k (CB 8 Nov) | https://www.compass.com/homedetails/291-County-Road-804-Gainesville-MO-65655/2DZT13_pid/ |
| 1330 River Rd, Clarkson KY (1.33 ac septic-in) | Metro Search 1720108 | Under | Active $40k (CB 30 Oct) | https://bluegrassteam.com/property/94-1720108-1330-River-Rd-Clarkson-KY-42726/ |
    30|| 0 Wayne 213, Silva MO | MARIS 26061620 | Under | Active $54.9k (clock ~45 min) | https://rivers.realty/mo-real-estate/silva/0-wayne-213-mls-26061620 |
| 737 Lee Hollow Rd, Indian Mound TN | RealTracs 3309049 | Under | Active $73k + ROFR (THFRE 10 Nov) | https://www.thfre.com/property/3309049/ |
| 706 Topside Dr, Spencer TN | 243934 / RealTracs 3184193 | Stretch | Active $119k — Slack if below $119k | https://www.soldbyfarley.com/property/243934/ |
| 910 MC 7097, Flippin AR | 1348447 | Stretch | Active $119.9k · 50-amp RV pad + septic | https://www.remax-midstates.com/realestate/details/118083678/910-mc-7097-flippin-ar-72634 |
| 819 Jama Way, Maryville TN | KAARMLS 1333587 | Stretch | Active $154.9k · electric + septic on lot (weather head damaged) | https://theknoxfox.com/home/819-jama-way-maryville-tn-37803-7114aec3 |
| 1020 Rhodes Rd, Bybee TN | KAARMLS 1331237 | Stretch | Active $145k · 50-amp + septic | https://www.compass.com/homedetails/1020-Rhodes-Rd-Bybee-TN-37713/TKGWU_pid/ |
| 186 Crockett Cemetery Rd, Jamestown TN | 245594 | Stretch | Active $179k · 200-amp shop + septic | https://www.soldbyfarley.com/property/245594/ |
| 22 Old Bullen Gap Rd, Blue Ridge GA | 422394 | Stretch | Active $189.9k | https://www.compass.com/homedetails/22-Old-Bullen-Gap-Rd-Blue-Ridge-GA-30513/QVYQT_pid/ |
| 234 Lower Standing Rock Rd, Dover TN | 3521011 | Stretch | Active $235k · dual RV + septic (revived at $300k ceiling) | https://bdgpartners.com/listing/mtrmls/3521011/Dover/234-Lower-Standing-Rock-Rd/ |
| 16471 Hwy 20, Casper WY | 20263876 | Stretch | Active $240k (CB 5 Nov) | https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/ |
    40|| 174 Turkey Town Rd, Hilham TN | KAARMLS 1333829 | — | **Expired 25 Sep 2026** (watch for relist; syndication still stale-Active) | https://www.compass.com/homedetails/174-Turkey-Town-Rd-Hilham-TN-38568/S3V8G_pid/ |
| 108 Alamillo Rd, San Acacia NM | SWMLS 1113491 | Under | Active $80k · 1.4 ac · new 3-bed septic · electricity connected | https://www.nmhousesearch.com/listing/1113491-108-alamillo-road-san-acacia-nm-87831/ |
| 8504 US Hwy 166, Arkansas City KS | SCKMLS 668434 | Under | **Contingent** $50k · 2.62 ac · electric + two septics + RV hookups · flood + industrial. Listing page only — never the 67005 index | https://usdaproperties.com/property/ks/67005/8973832683/ |
| 8804 Becker Rd, Springwater NY | NYSAMLS S1689467 | Under | Active $56.9k · 1.4 ac · 100-amp + 30-amp RV · **septic holding tank** | https://canaanrealtyny.com/ny/springwater/8804-becker-road/ |

## New-listing scan queries

- vacant land septic installed electric meter acreage under $100000 Active no HOA (rotate all US regions except AK/TX)
- vacant land septic installed electric acres under $300000 Active no HOA Pacific Northwest Mountain West Midwest Northeast Southeast
- site built cabin house 2 acres septic electric Active under $300000 no manufactured no HOA (rotate all US regions except AK/TX)
    50|- bank owned OR REO OR HUD land OR house septic electric acres Active under $300000 no HOA (nationwide minus AK/TX)
- HUD HomeStore public (no login): `https://www.hudhomestore.gov/searchresult?citystate=STATE` then open `propertydetails?caseNumber=` for lot sq ft and HOA. Login is only for Save Search / alerts / bid. 10 Nov Chrome: TN 14 SFH, sample Bartlett 0.29 ac + HOA — fail. MO 30 SFH, cheapest $18k St. Louis city — fail acreage. HUD More Filters: SFH / condo / manufactured only; **no vacant land, no min acres, no septic**.

Skip: perc-only, electric-at-the-road-only, HOA/POA lake lots, 1.00 acre, Sold/Pending/Expired, Alaska, **all Texas**. Do **not** skip Contingent. Do **not** skip a region because it is outside TN/AR/MO/KY.

## Do not revive

**TBD N Hwy 80 St. David AZ** (no HOA claimed; MLS CC&R/deed-restriction fields yes — out until docs prove RV+STR); **3224 S Amethyst Rd Golden Valley AZ** (CB Sold 6 Nov 2026); **16876 Southview Trl Stone Lake WI** (Edina Off Market); **767 Wichser Rd Gruetli-Laager TN** (bank-owned, Pending, septic unverified); **3170 Richland Harbor Rd Waverly TN** (MLS 3610874 Sold ~30 Oct 2026 $107.9k); **1431 Persimmon Pond Rd Pocahontas AR** (CARMLS 26032438 Sold 28 Oct 2026); Keshena WI Legend Lake (POA); Neshkoro WI Sold; Glidden WI Closed; Clifton Morrison Creek Pending; Grover NC Cleveland County RV ban; Westfield NC 1.00 acre; LandHabit Pottawatomie Sold; Lakeland GA (utilities not in); Meadview AZ (confirm utilities before reopening); Jefferson SD Sold; Riverton WY 8 Mile Rd Sold; **all Texas** (incl. Thornton TX); **all Alaska**; 5924 Adako Rd Lenoir NC (RA-20 10-acre RV rule); 1126 Rector Corner Marshall NC Sold; 7 Asher Dr Hardy AR Closed; 11150 NW 78th Chiefland FL Sold; **1034 Gadsden Way Spencer TN** (sewer/septic none); Gepp AR Serenity Ct Pending; Kyles Ford TN (power at road, septic needed); **1330 River Rd Clarkson KY MLS 1720104** (adjacent 2.24 ac, electric at road, no septic); 5 Peachers Ln Indian Mound (perc/permit, power at road); 195 Crisp Ln Decatur TN (no campers).

## House + RV option (~$300k ceiling, raised 10 Nov 2026)
    60|
**Second viable shape**, same lot locks, plus a **site-built house/cabin**. Cash **~$300k**. RV hookups are a plus, not a must. **Mobile / manufactured homes are out.** **Basement is a nice-to-have**, not a must. Vacant land is not dropped for lacking a house — preferred ~$100k; stretch vacant under ~$300k still counts.

| Address | MLS | Status this check | Primary URL |
| --- | --- | --- | --- |
| 660 Barber Rd, Sims AR | CARMLS 26035658 | Active $79k · 2022 tiny home (not MH) + RV hookup, amp TBD | https://searcy.remaxarkansas.com/realestate/details/133959721/660-barber-road-sims-ar-71969 |
| 1640 County Road 203, Alton MO | SMRMLS 60325363 | **Foreclosure** Active · CB **$89.5k** (RE/MAX still $99k) · 1955 ranch, 5 ac, well + septic, no HOA, as-is | https://www.coldwellbanker.com/mo/alton/1640-county-road-203/lid-P00800000HByR4QfFsuAY3EYPlw6f8hVr2bnrrmq |
| 16471 Hwy 20, Casper WY | 20263876 | Active $240k · 1-bed + multi-RV (CB 5 Nov) | https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/ |
| 8907 Hwy 218 Byp, Paris TN | 136895 | Active $209.9k · shop + 50-amp RV + septic tank (not a house) | https://www.thfre.com/property/136895/ |
| 592 Morgan Co Hwy, Harriman TN | 1353824 | **Pending 3 Nov** $160k · shop-bath + dual 50-amp | https://www.innovatelistings.com/property/tnknox-20260824190342080801000000/ |
    70|| 519 Carmichael Rd, Valley Head AL | 21927111 | **Contingent 1 Oct — keep in results** · house + full RV | https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989 |

## Slack

SaylorFamily `#propertysearch` (`C0CJ447LJG6`). Locked 16 Nov 2026. Post finds (and no-new-match lines) here, not `#b2houselistings`. First snapshot: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848118356639

## Price alerts (Slack `#propertysearch`)

- **706 Topside Dr, Spencer TN 38585** — ping if asking price falls **below $119,000**. Baseline locked **8 Oct 2026**. MLS 243934 / RealTracs 3184193. Also ping Pending, Contingent, Sold, or Expired. Do not ping if it stays Active at $119k. **10 Nov late evening: still Active $119k — no ping.**

    80|## After each refresh
... 5 lines not shown ...

### Turn 283 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://bluegrassteam.com/property/94-1720108-1330-River-Rd-Clarkson-KY-42726/"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://rivers.realty/mo-real-estate/silva/0-wayne-213-mls-26061620"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.thfre.com/property/3309049/"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.soldbyfarley.com/property/243934/"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://theknoxfox.com/home/819-jama-way-maryville-tn-37803-7114aec3"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://usdaproperties.com/property/ks/67005/8973832683/"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://canaanrealtyny.com/ny/springwater/8804-becker-road/"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.nmhousesearch.com/listing/1113491-108-alamillo-road-san-acacia-nm-87831/"}

### Turn 284 (Function)
[tool_response]
Error fetching URL https://bluegrassteam.com/property/94-1720108-1330-River-Rd-Clarkson-KY-42726/: Error fetching URL, status code: 404 Not Found

### Turn 285 (Function)
[tool_response]
# Content from https://rivers.realty/mo-real-estate/silva/0-wayne-213-mls-26061620

Page image: https://mlsgrid.rewsphotos.com/images/MIS208402723/d3596742-b05f-4490-8482-45a4848716cb.jpeg

0 Wayne 213 , Silva, MO | MLS# 26061620 | Rivers Realty

## Lot/Land for Sale: 0 Wayne 213, Silva, MO 63964 

$54,900

$54,900

 0 Wayne 213, Silva, MO 63964 

Price:

$54,900

Type Lot/Land Lot Size 2.04 acres

City Silva County Wayne School District Greenville R-II Subdivision n/a

MLS 26061620 Status Active DOM 54 days

Prime location in the Ozarks within minutes of Sam A. Baker State Park, Wappapello Lake, St. Francis River and Black River. Just off of Highway 67 on County Road 213. Located 120 miles from St. Louis, 45 minutes to Farmington and Poplar Bluff. Property has been recently cleared with some woods, an old garden spot and a wet weather creek. Level 2.04 acres with electric, well and septic in place. Perfect spot to build your getaway cabin, full-time home or bring your camper and side x side and enjoy all the natural beauty this area has to offer.

## Lot & Building Features

Sewer Septic Tank Tax Year 2025 Water Well

## Community and Schools

Elementary School Greenville Elem. Junior High School Greenville Jr. High Senior High School Greenville High

## Price History of 0 Wayne 213, Silva, MO

| Date | Name | Price | Difference |
| --- | --- | --- | --- |
| 09/23/2026 | Listing Price | $54,900 | N/A |

 Map of 0 Wayne 213, Silva, MO

| Location Map | Street View |
| --- | --- |

## Inquire About This Property

Jay Rios

Broker/Owner

Direct: 314-486-0231 (3144860231)

Office

2605 Bellevue Avenue Maplewood, MO 63143 

314-200-5386 (3142005386)

Listed by Poplar Bluff Realty Inc, Libby Clark

Listing Last updated 11/16/2026 10:47 AM CST. Some properties which appear for sale on this web site may subsequently have sold or may no longer be available. Walk Score map and data provided by Walk Score. Google map provided by Google. Bing map provided by Microsoft Corporation.

#### Address

2605 Bellevue Avenue, Maplewood, MO 63143

#### Phone

Office: 314-200-5386

info@rivers.realty

### Turn 286 (Function)
[tool_response]
# Content from https://www.thfre.com/property/3309049/

Page image: https://property-images.realgeeks.com/tnrealtrac/6e47200c1b9c289b25f164b966ccf723.jpg

737 Lee Hollow Rd, Indian Mound, 37079

# 737 Lee Hollow Rd, Indian Mound, TN 37079

: $73,000

 

## Show Photos

List Price

$73,000

Status

ACTIVE

Days on Market

112

Price Change

▲ $6,000 1788420303

MLS#

3309049

Subtype

Land

Lot Size

332,798

Acres

7.64

Subdivision

James Bishop

 (731) 407-4107 

### Property Description

Seller has an accepted offer with a 48-hour right of first refusal contingency. Discover the possibilities on this 7.64-acre wooded property! Whether you're looking for a weekend retreat, hunting property, future homesite, or investment opportunity, this peaceful tract offers a great site to build on. The property includes an existing mobile home and storage shed, both being sold AS IS, WHERE IS, with no repairs to be made by the seller. The property is already equipped with a well, septic system, and public electricity. Mature hardwood timber offers privacy, natural beauty, and abundant wildlife, making it an ideal escape for outdoor enthusiasts. Conveniently located less than 1 mile from Cross Creeks National Wildlife Refuge Lee Hollow Access Point, Cross Creek Recreation Area, and only minutes from Land Between the Lakes National Recreation Area, you'll enjoy easy access to boating, fishing, hiking, camping, hunting, and countless outdoor adventures. If you've been searching for acreage with utilities already in place and endless potential, this is an opportunity you won't want to miss!

(731) 407-4107 (//(731) 407-4107)

### Additional Information

Zoning

Res

Elementary School

North Stewart Elementary

Middle School

Stewart County Middle School

High School

Stewart Co High School

Does not include any taxes or fees. Please consult a financial professional. Calculator source: Real Geeks

 Listing courtesy of Coldwell Banker Southern Realty. 

Tennessee Home & Farm Real Estate 1304 East Wood St., Paris, Tennessee 38242 (731) 407-4107

1304 East Wood St., Paris, Tennessee 38242

### Turn 287 (Function)
[tool_response]
# Content from https://www.soldbyfarley.com/property/243934/

Page image: https://property-images.realgeeks.com/tncumberland/93c13f60793eb24223950b905df563a3.jpg

706 Topside Dr, Spencer, 38585

(931) 644-3311

Real Estate Company

# 706 Topside Dr, Spencer, TN 38585

: $119,000

 

## Show Photos

List Price

$119,000

Price Change

▼ $10,000 1783671932

Status

ACTIVE

MLS#

243934

Subdivision

Other

Call Now ((931) 644-3311)

 (931) 644-3311 

### Property Description

Escape to your own slice of Tennessee with this 6.5-acre property just minutes from Fall Creek Falls State Park. This land is ready to enjoy from day one. Features include septic installed, plus two RV hookups with 50 - amp , 30-amp and 20-amp service—perfect for guests or rental income. A circular driveway provides easy access. Approximately 1.5 acres are cleared and ready to build, with the remaining acreage wooded and full of wildlife. A peaceful creek runs along the back of the property. Ideal for a getaway, homesite, or income-producing RV retreat—bring your RV and a friend!

(931) 644-3311 (//(931) 644-3311)

### Additional Information

Water View

Creek, Stream

Highlands Elite Real Estate 1519 E Spring St Cookeville, TN, 38506 Office: (931)-400-8820 Cell: (931) 644-3311 Email: Brandon@heretn.com DRE#: 360160

### Turn 288 (Function)
[tool_response]
# Content from https://theknoxfox.com/home/819-jama-way-maryville-tn-37803-7114aec3

Page image: https://images.agentloft.com/mls-images/triangle/knx/819-jama-way-maryville-tn-37803-7114aec3/20260320200519946889000000-o.jpg?width=800&s=550e8400-e29b-41d4-a716-446655440000&wv=v2

819 Jama Way, Maryville, TN 37803 | MLS# 1333587 | The Knox Fox Real Estate Group

 1 of 60 

# 819 Jama Way Maryville, TN 37803 

 $154,900 

 ACTIVE 

Beds

Baths

0

Sqft

Acres 5 

Year

Days on Site 61 Days 

Property Type Land 

Sub Type

Date Listed Mar 20, 2026 

## Description of 819 Jama Way, Maryville, TN 37803

 Listing details for 819 Jama Way, Maryville, TN 37803 : OWNER/AGENT Private 5-Acre Retreat with pond and Just Minutes from Downtown Maryville. BUILD, bring your TINY HOME, CAMPER or MANUFACYTURED HOME and discover the rare freedom of 5 UNRESTRICTED ACRES tucked away in a peaceful, ultra-private setting yet only 10 minutes from desirable downtown Maryville and 15 minutes from the airport. This property perfectly blends SECLUSION with CONVENIENCE. TWO serene PONDS anchor the land, creating a TRANQUIL backdrop ideal for a personal retreat, homestead, or income-producing setup. With driveway, existing septic, utility water, and electricity on site, the heavy lifting is done. All you need to bring is your vision! (See VIRTUALLY STAGED PHOTOS to help you see what COULD BE!!!) *****Keep in mind that this is STRICTLY VACANT LAND being sold and the virtually placed Cabins are to help with your vision!!!***** There is a great VIEW from the top of the RIDGE should you decide to go up high and build on the top! Or just place a swing up there Property being sold AS-IS. One HOME SITE is ready to build (previously had a manufactured home on this site), while a second site features a concrete pad and a nice place to build a TINY HOME into the bank offering a great VIEW of the second POND or flexibility for a guest home, CAMPER, MOBILE HOME, or a PRIVATE GET-AWAY with proper county approvals. Whether you're dreaming of a minimalist lifestyle, multi-home setup, or PEACEFUL escape from the city, this LAND welcomes it all with NO RESTRICTIONS, NO HOA, NO LIMITS (except County Zoning of course). The PONDS are EXCELLENT for attracting in local WILDLIFE. Enjoy the true NATURE of the GREAT SMOKY MOUNTAINS from the COMFORT of your own HOME. If you dream of a PEACEFUL ESCAPE that provides 100% PRIVACY and NOT remote from civilization, this could be your dream come true! This acreage is part of an 11 tract subdivision and sits to the rear being a quarter mile off the paved road!!!! ONLY 7 lots have homes on them (at last count) so it is a QUIET environment. The private road giving access is gravel and it is up to the property owners to work out maintenance of the road, There is NO recorded maintenance agreement that we are aware of. There is a leak somewhere in the water line but not sure where exactly it is. Property is sold as is. The restrictions have expired and no property owners in the subdivision attempted to renew at expiration. The weather head on the existing service pole is/was damaged by a fallen tree. The city water is turned off at the meter. The line has a leak that needs to be located and repaired. The septic tank has to pumped in order to be inspected by the local inspector. The seller left it full to show that the tank has no leaks. Buyer must hire a septic pumping service, next request the inspection in order to obtain any building permits. However if the buyer wishes to place a camper they only need to hook up. Property being sold as is. 

Listing Updated : 10-10-2026 at 8:15 AM CDT 

## Property Details

Property Overview

Listing Price $154,900

Price $154,900 

Bedrooms

Bathrooms 0

Square Footage

Acres 5

Year

Days on Site 61 Days

Property Type Land

Property Sub Type

Price per Sq Ft $0 

Date Listed Mar 20, 2026

Location

Street Address 819 Jama Way

City Maryville

State Tennessee

ZIP Code 37803

County Blount

Neighborhood / Subdivision Woodridge

Driving Directions

Take Wilkinson Pike to South on Blockhouse Rd to left on Old Piney Rd for approx 7/10 mile to left on Jama Way. (No street sign. ACROSS from 642 Old Piney) Look for gravel road. Continue to 3rd driveway on right at top of hill.

Construction / Architecture

New Construction No

Price per Sq Ft $0 

Lot Features Pond on Lot, Private, Rolling Slope, Wooded and Rolling

Lot Size (Sq Ft) 217,758

Lot Size (Acres) 5

Lot Dimensions 397 x 585 x 285 x 823 irr

Zoning Zoned Residential

Interior Details

Fireplace No

Heating None

Cooling None

Exterior Details

Garage No

Attached Garage No

Parking Features RV Access/Parking

Fencing None

View Country Setting, Seasonal Mountain View and Wooded

Additional Features

Road Frontage Type Gravel

Taxes, HOA & Financing

Annual Property Tax $221.00

HOA Fee Includes None

Listing Provided By

 Regina Garner, Selling Tennessee Real Estate 

Source

 East Tennessee Realtors, MLS#: 1333587 

 For more information on this listing contact us at 865-213-2899 

## Property History

Date Event Price

 10/10/2026 

Price Change

 $154,900 -3.1% 

 3/20/2026 

Listed for sale

 $159,900 

## Location of 819 Jama Way, Maryville, TN 37803

### Streetview of 819 Jama Way, Maryville, TN 37803

### Schools Near 819 Jama Way, Maryville, TN 37803 

 For more information on this listing contact us at 865-213-2899 

1.1

 4801 Mint Rd, Maryville, TN 37803 

Sold on Nov 11, 2026

## Let’s talk about your next move.

### Say hello

(865) 213-2899 (+18652132899) homes@theknoxfox.com

The Knox Fox Real Estate Group 11553 Kingston Pike Knoxville, TN 37934

 For more information on this listing contact us at 865-213-2899

### Turn 289 (Function)
[tool_response]
# Content from https://usdaproperties.com/property/ks/67005/8973832683/

Page image: https://ap.rdcpix.com/a2f39e8188055afe2d0c13dd6a25e02el-m1941738222x.jpg

8504 US Highway 166, Arkansas City, KS 67005 — USDA Eligible

# 8504 US Highway 166

Arkansas City, KS 67005

$50,000

8504 US Highway 166, Arkansas City, KS

✓ USDA Eligible$0 down payment may be available

📅 Listed 2025-07-15

## Why USDA?

- $0 down payment
- Competitive interest rates
- Low & no-PMI programs
- Flexible credit options

## About This Property

Rare setup offer at ONLY $50K: nearly 3 acres (2.6+/-) outside city limits with nearby Walnut River access-perfect for RV owners, anglers, and anyone wanting a ready-to-use recreational property. This one is already improved with rural water, electricity, RV hookups, and TWO septic systems-so you can pull in and start enjoying it immediately. Even better: no permitting required-giving you the freedom to create your own vision. Use it as a private outdoor hangout for the family, a weekend getaway, or explore its potential as an excellent Airbnb-style "basecamp" for anglers and RV travelers. With a garage (storage/workshop), three carports (including one sized to cover an RV), and mature walnut trees, this property is built for comfort and flexibility. Also ideal for buyers who want to live as debt-free as possible: with a cash purchase around $50K, this could become your simple, affordable home base and homestead-style setup-park your RV, build out your outdoor living space, and make it your own. Want to build? You can. The property is in a flood zone and flood insurance is required, but it's a straightforward process. Bonus: the camper/RV can transfer with the right offer/terms. Schedule your showing today!

## Price analysis

Asking price$50,000 ▲ $900 1.8% above the average estimate Avg. estimated value$49,100

| Source | Estimate | Range | As of |
| --- | --- | --- | --- |
| Collateral Analytics | $50,000 | $40,500–$59,500 | 2026-05-15 |
| Cotality | $48,200 | $33,800–$62,700 | 2026-06-08 |

### Projected value over the next 8 months · Cotality

2026-11 2027-06

Monthly forecast 8 months

| Month | Est. value |
| --- | --- |
| 2026-11 | $48,632 |
| 2026-12 | $48,639 |
| 2027-01 | $48,658 |
| 2027-02 | $48,699 |
| 2027-03 | $48,801 |
| 2027-04 | $48,978 |
| 2027-05 | $49,198 |
| 2027-06 | $49,428 |

Automated value estimates from third-party providers — not appraisals, and often less reliable for rural homes with few comparable sales. For informational purposes only.

## Property Details

Type
: Land
Lot size
: 2.62 acre lot
Annual tax
: $160
ZIP code
: 67005

Features

### Exterior and Lot Features

- Frontage Type: Paved Road, Highway
- Other Structures: Garage(s)
- Road Frontage Type: Paved Road, Highway

### Land Info

- Lot Size Acres: 2.62
- Lot Size Square Feet: 114127

### Homeowners Association

- Association: No
- Calculated Total Monthly Association Fees: 0

### Other Property Info

- No Crops Included,Water Access
- Annual Tax Amount: 180
- Source Listing Status: Active
- County: Cowley
- Current Use: Recreational
- Directions: From Ark City, drive East out of town on HWY 166. Property is after the round-about on the north side of the road, just prior to crossing thebridge on the Walnut River.
- Tax Year: 2024
- Ownership: Individual
- Source Property Type: Land
- Area: SCKMLS
- Source Neighborhood: NONE LISTED ON TAX RECORD
- Parcel Number: 2942000000011000
- Subdivision: NONE LISTED ON TAX RECORD
- Zoning: Industrial
- Property Subtype: Vacant Land/Acreage

### Utilities

- Sewer: Septic Tank
- Water Available
- Propane

### Building and Construction

- Property Condition: MLS Listing

Nearby schools 4

- Assigned Arkansas City Middle School · middle · Grades 6-8 · public · 1.1 mi · GreatSchools 5/10 · 685 students
- Assigned Jefferson Elementary School · elementary · Grades K-5 · public · 1.3 mi · GreatSchools 5/10 · 269 students
- Assigned Arkansas City High School · high · Grades 9-12 · public · 2.2 mi · GreatSchools 2/10 · 845 students
- Sacred Heart Catholic School · elementary · Grades PK, K-5 · private · 1.8 mi · GreatSchools parents 5/5 · 105 students

Assigned marks the school this home is zoned to attend. GreatSchools overall ratings run 1–10 (higher is better); where no overall rating is published, a GreatSchools parent rating (1–5) is shown instead. Schools with neither — often private schools — are listed without one.

Tax history 12 years

| Year | Assessment | Annual tax |
| --- | --- | --- |
| 2025 | $1,451 | $160 |
| 2024 | $1,451 | $179 |
| 2023 | $1,443 | $182 |
| 2022 | $1,817 | $237 |
| 2021 | $1,811 | $251 |
| 2020 | $1,812 | $253 |
| 2019 | $1,634 | $224 |
| 2018 | $1,455 | $198 |
| 2017 | $1,533 | $209 |
| 2016 | $1,396 | $185 |
| 2015 | $1,724 | $237 |
| 2014 | $1,671 | $218 |

Price history 10 events

| Date | Event | Price |
| --- | --- | --- |
| 2026-02-17 | Listed | $50,000 |
| 2026-02-17 | Listing removed | $0 |
| 2025-10-30 | Price Changed | $50,000 |
| 2025-07-15 | Listed | $59,900 |
| 2025-07-11 | Listing removed | $0 |
| 2025-05-29 | Price Changed | $64,900 |
| 2025-04-28 | Price Changed | $69,900 |
| 2025-04-02 | Listed | $74,900 |
| 2021-11-19 | Listing removed | $45,000 |
| 2021-08-21 | Listed | $45,000 |

Request a tour or ask a question — a local agent will reach out.

8504 US Highway 166, Arkansas City, KS

✓ USDA Eligible$0 down payment may be available

📅 Listed 2025-07-15

### Turn 290 (Function)
[tool_response]
# Content from https://canaanrealtyny.com/ny/springwater/8804-becker-road/

Page image: https://cdn-nysamls.roveridx.com/S1689467/08262026173244_1024_0.webp

8804 Becker Road Springwater NY 14572 | MLS #S1689467

# 8804 Becker Road Springwater NY 14572 | MLS #S1689467

8804 Becker Road

Springwater, NY, 14572

$56,900

 Beds

0 Baths

0 SqFt

1.4 Acres

Discover your own private getaway with this 1.4-acre wooded recreational property in Springwater NY in the Finger Lakes region. With year-round access from a town-maintained paved road and major improvements already in place, this property is ideal for a hunting camp, weekend retreat, RV base, tiny home project, or future cabin getaway. Unlike many vacant land listings, this property comes equipped with valuable infrastructure including a drilled well, active electric service, septic holding tank, 30-amp RV hookup, and Level 2 EV charger. A rustic 10 x 14 cabin with loft and deck provides a comfortable place to relax, while a separate 10 x 10 storage shed offers additional space for equipment and outdoor gear. Additional features include a 100-amp electric service, gravel driveway off from a fully-maintained and paved road, solar-powered electric gate with remotes, fire pit area, Spectrum internet availability, and plenty of mature timber throughout the property. A survey map is included, and the existing septic setup provides a strong foundation for future improvements. Located near state land for convenient access to hunting, fishing, boating, hiking, skiing, and year-round recreation in the Finger Lakes region. Popular nearby attractions include Canandaigua Lake, Hemlock Lake, Canadice Lake, Conesus Lake, Bristol Mountain, Swain Resort, and Hunt Hollow. Whether you’re searching for Finger Lakes land for sale, a New York hunting property, a cabin retreat, or an RV-ready recreational property, this unique offering delivers privacy, convenience, and exceptional value in one of Upstate New York’s most desirable outdoor destinations. All oil, gas, mineral and timber rights transfer.

### Property Details

Price: $56,900

Status: Active

Beds: 0

Baths: 0

Type: Land

Subtype: Cabin

Neighborhood: springwater244800

Listed Date: Jun 10, 2026

Lot Size: 1 acres

Wooded Springwater-244800 Springwater244800 Wayland-cohocton

8804 Becker Road

Springwater, NY

### Allen T. Olmsted

#### Real Estate Broker

Canaanrealtyny@gmail.com

### Schools

School District: Wayland-Cohocton

### Exterior

Exterior Features Gravel Driveway

Lot Features Rectangular, Rectangular Lot, Rural Lot, Level, Wooded

Other Structures Other, See Remarks

### Financial

Taxes $251

### Community

- Address 8804 Becker Road Springwater NY
- City Springwater
- County Livingston
- Zip Code 14572

### Turn 291 (Function)
[tool_response]
# Content from https://www.nmhousesearch.com/listing/1113491-108-alamillo-road-san-acacia-nm-87831/

Page image: https://feed-images.rewhosting.com/trestle_webapi_plus/PHOTO/Property/1194407997/1-98369a4039b9ce041486ea15ac7527e6-l.webp

108 Alamillo Road, San Acacia Property Listing: MLS® #1113491

 

 

 

 

 View Gallery 

# 108 Alamillo Road, San Acacia, NM

 $80,000 

 1.40 

 Acres 

## About 108 Alamillo Road

Beautiful, secluded 1.401-acre level lot located in the historic Sevilleta Land Grant in Alamillo, Socorro County, NM ready for your new home. Striking views of both Polvadera Mountain and Ladron Peak. New septic system to support a 3 bedroom home. Community water (San Acacia Mutual Domestic Water Consumers Association (MDWCA) with 2 spigots. and electricity provided by Socorro Electric Coop. Ditch access to BLM land. The property sits between Alamillo Road and the west boundary of the Alamillo Acequia. Great horse property.

## Features of 108 Alamillo Road 

| MLS® # | 1113491 |
| --- | --- |
| Price | $80,000 |
| Acres | 1.40 |
| Type | Land |
| Status | Active |

## Community Information 

| Address | 108 Alamillo Road |
| --- | --- |
| Area | 621 - South Socorro |
| Subdivision | Mrgcd Map 147 |
| City | San Acacia |
| County | Socorro |
| State | NM |
| Zip Code | 87831 |

## Amenities 

| Utilities | Electricity Connected, Natural Gas Not Available, Water Connected |
| --- | --- |
| Is Waterfront | No |
| Has Pool | No |

## Interior 

| Fireplace | No |
| --- | --- |

## Additional Information 

| Date Listed | November 3rd, 2026 |
| --- | --- |
| Days on Market | 13 |
| RE / Bank Owned | No |

## Listing Details

| Office | EXP Realty LLC |
| --- | --- |

 Associate Broker / Realtor® 

 Office: (505)883-9400 (+(505)883-9400) Cell: (505)270-3658 

Direct: 505-207-7626 Office: 505-883-9400

### Turn 292 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"search_term":"1330 River Rd Clarkson KY 42726 MLS 1720108 Active land septic","explanation":"Clarkson primary URL 404; need live MLS/broker page and status."}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://searcy.remaxarkansas.com/realestate/details/133959721/660-barber-road-sims-ar-71969"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://bdgpartners.com/listing/mtrmls/3521011/Dover/234-Lower-Standing-Rock-Rd/"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.soldbyfarley.com/property/245594/"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"search_term":"291 County Road 804 Gainesville MO 65655 60322873 Active Coldwell","explanation":"Compass often 406; confirm Gainesville status on 16 Nov."}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"search_term":"1640 County Road 203 Alton MO 60325363 foreclosure Active 2026","explanation":"Re-check Alton REO price and status same day."}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"search_term":"vacant land septic installed electric acres Active under $100000 no HOA listed November 2026","explanation":"Nationwide new-listing scan for under-cap septic+electric lots."}

### Turn 293 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [1330 River Rd, Clarkson, KY 42726 | MLS# 1720108 | bluegrassteam](https://bluegrassteam.com/property/94-1720108-1330-River-Rd-Clarkson-KY-42726/)
2. [1330 RIVER RD, CLARKSON, KY 42726 | REMAX](https://www.remax.com/ky/clarkson/home-details/1330-river-rd-clarkson-ky-42726/6962879031275081773/M00000290/1720108)
3. [1330 River Rd, Clarkson, KY 42726 | MLS# 1720104 | Redfin](https://www.redfin.com/KY/Clarkson/1330-River-Rd-42726/home/97366924)
4. [Clarkson Real Estate Listings - Page 7](https://www.cbmcmahan.com/real-estate/city/clarkson/startpage_7/)
5. [1330 River Rd, Clarkson, KY 42726 - MLS# 1720104 - Coldwell Banker](https://www.coldwellbanker.com/ky/clarkson/1330-river-rd/lid-P00800000HCLyHO8YVAzXRqOQ6Y4zkRNSYb3Wq3J)

Synthesis:
1330 River Rd, Clarkson, KY 42726 (MLS 1720108) is an active 1.33-acre residential land listing with established water, electric, and septic utilities, a small pond, mature trees, and an existing homesite. It is listed at $40,000 and has no restrictions. [1]

Highlights:
<result id="1">
<title>1330 River Rd, Clarkson, KY 42726 | MLS# 1720108 | bluegrassteam</title>
<url>https://bluegrassteam.com/property/94-1720108-1330-River-Rd-Clarkson-KY-42726/</url>
<content>1330 River Rd, Clarkson, KY 42726 | MLS# 1720108 | bluegrassteam

# Clarkson, KY 42726 1330 River Rd

## $40,000 

0 more

Presented By: Realty Advanced

- MLS# 1720108
- 06/11/2026

## Home Details

This beautiful 1.33-acre property featuring a small pond, mature trees, and established water, electric, and septic utilities, this lot is ready for your dream home, weekend retreat, or investment opportunity. Enjoy the peaceful setting while being just minutes from the Nolin River, Nolin Lake boat ramps, and all the outdoor recreation the area has to offer. With an existing homesite and utilities already in place, this property provides a rare opportunity to start building right away. Even better, it's located directly beside an additional 2.24-acre lot also available for purchase, offering the potential to expand your acreage and create the perfect homestead or getaway. No Restrictions.

Presented By: Realty Advanced

## Interior Features for 1330 River Rd

### Bathrooms

Total Baths

## General for 1330 River Rd

City Clarkson

County Grayson

Directions From the Upton I-65 exit, head south on N Walnut St, turn right onto Grayson St, and continue 1.2 miles. Follow KY-224 W/Millerstown Rd for 8.1 miles, then turn left onto Hwy 479. In 318 feet, turn left onto River Rd. The property will be on the left.

HOA No

HOA Fee$

Lot Size Square Feet 57934.8

Lot Size Units Acres

Property Subtype Residential Land

Property Type Land

Standard Status Active

Status Active

Subdivision Name NONE

Tax Lot 5

Utilities Electricity Connected

Zoning Description Other - See Remarks

## Exterior for 1330 River Rd

Lot Dimensions Lot Features Add Land Available

Lot Size Acres 1.33 Lot Size Area 1.33 Water Source Public

## Additional Details

### Schools

High School Hubert H Humphrey Middle School

## Ken Garcia

®Realtor

Price$40,000 MLS# 1720108 List Date 06/11/2026 Property Type Land Phone(859) 494-5521</content>
</result>

<result id="2">
<title>1330 RIVER RD, CLARKSON, KY 42726 | REMAX</title>
<url>https://www.remax.com/ky/clarkson/home-details/1330-river-rd-clarkson-ky-42726/6962879031275081773/M00000290/1720108</url>
<content>1330 RIVER RD, CLARKSON, KY 42726 | REMAX

$45,000

# 1330 RIVER RD, CLARKSON, KY 42726

1.33 acres

 zone

Listed by Realty Advanced, Ashlie Pearce

Status: Active

## Property description for 1330 River Rd, Clarkson, KY 42726

This beautiful 1.33-acre property featuring a small pond, mature trees, and established water, electric, and septic utilities, this lot is ready for your dream home, weekend retreat, or investment opportunity. Enjoy the peaceful setting while being just minutes from the Nolin River, Nolin Lake boat ramps, and all the outdoor recreation the area has to offer. With an existing homesite and utilities already in place, this property provides a rare opportunity to start building right away. Even better, it's located directly beside an additional 2.24-acre lot also available for purchase, offering the potential to expand your acreage and create the perfect homestead or getaway. No Restrictions.

### QUICK OVERVIEW

- 15 Days on website
- 1.33 acres lot

### BUILDING AND CONSTRUCTION

Property Sub Type

Residential Land

Property Type

Land

### EXTERIOR AND LOT

Lot Size Acres

1.33

Lot Size Square Feet

57934.8

Lot Size Units

Acres

...

City

Clarkson

County Or Parish

...

date source details price 03/01/2010 Public Record Sold $22,500 03/01/2010 Public Record Sold $22,500</content>
</result>

<result id="3">
<title>1330 River Rd, Clarkson, KY 42726 | MLS# 1720104 | Redfin</title>
<url>https://www.redfin.com/KY/Clarkson/1330-River-Rd-42726/home/97366924</url>
<content>1330 River Rd, Clarkson, KY 42726 | MLS# 1720104 | Redfin

For sale

$38,000

Land

2.24

acres (lot)

# 1330 River Rd, Clarkson, KY 42726

## About this home 

Looking for the perfect spot to build, place a manufactured home, or invest? This 2.24± acre unrestricted lot offers endless possibilities! Conveniently located on a county-maintained road just off River Rd. next to Fields Lane, this property features water and electric available at the road, making it easy to start your plans. Enjoy the peaceful rural setting while being just minutes from multiple Nolin Lake boat ramps and the scenic Nolin River. Whether you're seeking a full-time residence, weekend getaway, or recreational property, this versatile tract provides the freedom to make it your own. Don't miss this opportunity to own land in a desirable area close to outdoor recreation and lake living! 

Vacant land Property Type

2.24 acres Lot Size

$16,964 Price/Acres

Listed by Ashlie Pearce • Realty Advanced 

Listing updated: Aug 7, 2026 at 06:13am

...

## Payment calculator

$251 per month

Principal and interest$213

Property taxes

$15

HOA dues

$0

Home insurance

$24

Utilities

Down payment 20% ($7,600)

Home price $38,000

Loan details 30-yr fixed, 7.5%

...

## Property details

Finance

- Exterior features
- Located on a 2.24-acre residential lot
- Access via county road
- Dedicated road access
- See remarks for additional lot details

- Home design
- Property listed as residential land

- Construction
- No construction details provided

- Utilities
- Utilities: Other

- HOA & community
- No association fee

Electricity and solar

View estimated energy costs and solar savings for this home

Internet

View available providers

## Sale and tax history for 1330 River Rd

Date Event Price

Metro Search MLS #1720104

Aug 7, 2026 Price Changed $38,000

Jun 10, 2026 Listed $43,000

Metro Search MLS #1720108

Aug 7, 2026 Price Changed $40,000

Jun 10, 2026 Listed $45,000

Public Remarks 

This beautiful 1.33-acre property featuring a small pond, mature trees, and established water, electric, and septic utilities, this lot is ready for your dream home, weekend retreat, or investment opportunity. Enjoy the peaceful setting while being just minutes from the Nolin River, Nolin Lake boat ramps, and all the outdoor recreation the area has to offer. With an existing homesite and utilities already in place, this property provides a rare opportunity to start building right away. Even better, it's located directly beside an additional 2.24-acre lot also available for purchase, offering the potential to expand your acreage and create the perfect homestead or getaway. No Restrictions. 

FSBO.com #1

Jun 23, 2026 Price Changed $45,000

Year Property tax Land + Additions Assessment*

2012 $177</content>
</result>

<result id="4">
<title>Clarkson Real Estate Listings - Page 7</title>
<url>https://www.cbmcmahan.com/real-estate/city/clarkson/startpage_7/</url>
<content>$ 55,000

0.76 acre lot$72,368/Acre Active

1302 River Rd, Clarkson, KY 42726

MLS #: 1720109 Realty Advanced

$ 45,000

1.33 acre lot$33,835/Acre Active

1330 River Rd, Clarkson, KY 42726

MLS #: 1720108 Realty Advanced

$ 43,000

2.24 acre lot$19,196/Acre Active

1330 River Rd, Clarkson, KY 42726

MLS #: 1720104 Realty Advanced

$ 339,000</content>
</result>

<result id="5">
<title>1330 River Rd, Clarkson, KY 42726 - MLS# 1720104 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/ky/clarkson/1330-river-rd/lid-P00800000HCLyHO8YVAzXRqOQ6Y4zkRNSYb3Wq3J</url>
<content>1330 River Rd, Clarkson, KY 42726 - MLS# 1720104 - Coldwell Banker

 Local Realty Service Provided By: Coldwell Banker Larry K. Rogers Realty, Inc.

See 4 photos

1330 River Rd, 

Clarkson, KY 42726

# $38,000

Bed

Bath

Sq Ft

# 2.24

Acres (Lot)

# Land

Active

Listed by

Ashlie Pearce

Realty Advanced

502-690-6697

Last updated:

November 4, 2026, 05:54 PM

MLS#

1720104

Source:

KY MSMLS

# About This Land

1330 River Rd

Looking for the perfect spot to build, place a manufactured home, or invest? This 2.24± acre unrestricted lot offers endless possibilities! Conveniently located on a county-maintained road just off River Rd. next to Fields Lane, this property features water and electric available at the road, making it easy to start your plans. Enjoy the peaceful rural setting while being just minutes from multiple Nolin Lake boat ramps and the scenic Nolin River. Whether you're seeking a full-time residence, weekend getaway, or recreational property, this versatile tract provides the freedom to make it your own. Don't miss this opportunity to own land in a desirable area close to outdoor recreation and lake living!</content>
</result>
---


### Turn 294 (Function)
[tool_response]
# Content from https://searcy.remaxarkansas.com/realestate/details/133959721/660-barber-road-sims-ar-71969

Page image: https://content.mediastg.net/dyna_images/mls/10401/401755.jpgx?h=1000&d=2026-09-01T11:37:24.5400000

660 Barber Road | MLS #26035658 | RE/MAX Arkansas

50 Photos 

$79,000

- 1 bd
- 1 ba
- 312 sqft
- 1.15 acres

660 Barber Road Sims, AR 71969

Single Family

Active 

- Virtual Tour

Virtual Tour
- Photo Gallery

Images
- Share

Share

Looking for the perfect hunting camp, weekend getaway, or minimalist homestead? 1.15 acres in Sims AR. 1 bedroom, 1 bath. 312 sq ft efficient living space on main level with 2 lofts. Refrigerator and cookstove/oven convey with home (only 4 years old). Durable 3/4 plywood floors. Septic is new. Storm shelter. Completely enclosed with secure chain-link fencing. Has a barn for storage. 2 wells one with submersible pump and the other an old hand dug well. RV hookup. About 1 mile to Ouachita National Forest and 3 miles to Ouachita River. No Restrictions. Bring your animals, park your camper, or build on—you completely own your freedom here.

- Property Type

Residential
- Lot

1.15 acres

### General

#### Association/HOA

- Association Amenities: None
- Association Fee: 0
- Association Fee Frequency: None

#### School Information

- Elementary School: MOUNT IDA
- High School: MOUNT IDA

#### Green Features

- Green Energy Efficient: Insulated Windows
- Green Sustainability: Tankless Water Heater

#### Building Information

- New Construction: No
- Year Built: 2022

#### Location/Region

- County Or Parish: Montgomery
- MLS Area Major: MONTGOMERY COUNTY
- Subdivision Name: Metes & Bounds

#### Community/Development

- Community Features: None

#### Tax Information

- Tax Annual Amount: 298

#### General Information

- Property Sub Type: Rural Residential
- Property Type: Residential

### Interior

#### Beds/Baths

- Bathrooms Full: 1
- Bathrooms Half: 0
- Bedrooms Total: 1

#### General Information

- Basement: None
- Fireplace Features: None
- Flooring: Wood
- Foundation Details: Crawl Space
- Interior Features: Water Heater-Electric,Balcony/Loft,Walk-in Shower
- Living Area: 312
- Rooms: None
- Stories Total: One Story

### Exterior

#### Parking Information

- Parking Features: None

#### Lot Information

- Lot Size Acres: 1.15
- Road Surface Type: Paved

#### Building Exterior/Construction

- Architectural Style: Tiny Home
- Construction Materials: Wood
- Roof: Metal

#### General Information

- Exterior Features: Fully Fenced,Outside Storage Area,RV Parking,Chain Link
- Utilities: Septic,Well,Elec-Municipal (+Entergy)

### Schools

School data courtesy of LiveBy, Inc.

Ratings are based on a scale of 1-5, with 5 being the highest rating and 1 being the lowest rating. The schools displayed on this website are for informational purposes only and may not represent a complete or up-to-date list. School assignments are subject to change and should be verified directly with the local school district. Please contact the appropriate school district to confirm school zoning and enrollment eligibility for this property.

## History

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 10/11/2026 Source: CARMLS Little Rock MLS | Status Change | Active | |
| 10/5/2026 Source: CARMLS Little Rock MLS | Price Reduction | $79,000 -11.2% | |
| 10/5/2026 Source: CARMLS Little Rock MLS | Status Change | Price Change | |
| 9/7/2026 Source: CARMLS Little Rock MLS | Status Change | Active | |
| 9/1/2026 Source: CARMLS Little Rock MLS | Added to Database | September 01, 2026 | |

### Turn 295 (Function)
[tool_response]
Error: Fetch timed out while retrieving content

### Turn 296 (Function)
[tool_response]
# Content from https://bdgpartners.com/listing/mtrmls/3521011/Dover/234-Lower-Standing-Rock-Rd/

Page image: https://listing-images.homejunction.com/mtrmls/RTC7496119/photo_1.jpg

234 Lower Standing Rock Rd, Dover, TN 37058 | BDG Partners

 615-854-7502

615-854-7502 Hello@BDGpartners.com

# 234 Lower Standing Rock Rd 

 Dover, TN 37058 

Acres 13.3

Active Land

 $235,000 

The Ultimate Sportsman’s Retreat & Ready-to-Build Canvas in Dover, TN! Whether you are looking for an outstanding hunting camp, a weekend RV getaway, or a fully prepped site to build your dream home, this property at 234 Lower Standing Rock Road checks every single box. Nestled in the heart of Stewart… Read More County, this land offers the perfect blend of rugged outdoors and modern convenience latterly second from Kentucky Lake! The property is 13.3 Property Highlights & Amenities This lot is fully equipped and ready for immediate use. Forget the headache of starting from scratch—the costly utility work has already been done for you! All Utilities On-Site: Power is already on the lot, along with a pre-existing well and a septic system. High-Speed Fiber Internet: Work remotely or stream your favorite shows straight from the woods. Two RV Hookups: Bring the campers! Perfect for hosting friends, setting up a hunting basecamp, or living comfortably while you build or renovate. Existing Garage: Plenty of room to store your boat, ATVs, and outdoor gear securely. 10x20 Building: Features an unfinished interior, offering a blank slate to create a bunkhouse, workshop, or customized storage shed. Outstanding Hunting: The property itself boasts phenomenal hunting right out your back door, teeming with local wildlife. Unmatched Proximity to World-Class Recreation If you love the water and the outdoors, you couldn't ask for a better location. You are perfectly positioned to take advantage of Tennessee's best recreational hotspots: Kentucky Lake & Lake Barkley: Located just over a mile away, providing endless opportunities for world-class fishing, boating, and watersports. The town of Dover itself sits directly on the waters of Lake Barkley. Land Between the Lakes: The southern entrance to this massive national recreation area is only about 6 miles away, offering incredible hiking, horseback riding, wildlife viewing, and OHV trails. Explore Kentucky Lake and Paris Landing State Park. Read Less

Courtesy of Mossy Oak Properties, Tennessee Land & Farm, LLC, Dennis Jolley, 6158120654.

 Listing Snapshot 

Days Online 85

Last Updated Nov 16, 2026

Lot Size 13.3 Acres

MLS Number 3521011

View POI Map

 Additional Details 

Property Access Frontage Type: County Road, Road Surface: Paved

Lot

13.3 acres, Hilly, Level, Sloped, Wooded, Topography: Hilly, Level, Sloped, Wooded

Taxes

Parcel Number: 109 01000 000, Annual Amount: $520, Zoning: Res

 Thank you for reaching out! I will be able to read this shortly and get ahold of you so we can chat. 

 Dover Elementary School 931-232-5442 Public PK-5 

 Stewart County Middle School 931-232-9112 Public 6-8 

 Stewart County Adult High School 931-232-5179 Public 9-12 

 Dover Elementary School 931-232-5442 Public PK-5 

 Dover Elementary School 931-232-5442 Public PK-5 

 Stewart County Middle School 931-232-9112 Public 6-8 

 Stewart County Adult High School 931-232-5179 Public 9-12 Stewart County High School 931-232-5179 Public 9-12 

Listings courtesy of Realtracs as distributed by MLS GRID, based on information submitted to the MLS GRID as of Nov 16, 2026. Information is provided exclusively for consumers' personal noncommercial use and may not be used for any purpose other than to identify prospective properties consumers may be interested in purchasing. Data is deemed reliable but is not guaranteed by MLS GRID. All data is obtained from various sources and may not have been verified by broker or MLS GRID. Supplied Open House Information is subject to change without notice. All information should be independently reviewed and verified for accuracy. Properties may be listed or sold by various participants in the MLS, who may not be the office/agent presenting the information. Use of the MLS GRID data may be subject to an end user license agreement (EULA) prescribed by the Member Participant's applicable MLS if any and as amended from time to time. Based on information submitted to the MLS GRID as of Nov 16, 2026. All data is obtained from various sources and may not have been verified by broker or MLS GRID. Supplied Open House Information is subject to change without notice. All information should be independently reviewed and verified for accuracy. Properties may or may not be listed by the office/agent presenting the information.

- 615-854-7502

## Get in touch 

615-854-7502 Hello@BDGpartners.com

Green Hills Office: 3990 Hillsboro Pike #320, Nashville, TN 37215 | Midtown Office: 827 19th Ave S STE 1050, Nashville, TN 37203

### Turn 297 (Function)
[tool_response]
# Content from https://www.soldbyfarley.com/property/245594/

Page image: https://property-images.realgeeks.com/tncumberland/2d1b36e17a71069d9ced3d0adaa469ef.jpg

186 Crockett Cemetery Rd, Jamestown, 38556

(931) 644-3311

# 186 Crockett Cemetery Rd, Jamestown, TN 38556

: $179,000

 

List Price

$179,000

Price Change

▼ $20,000 1787535507

Status

ACTIVE

MLS#

245594

Acres

9.27

Call Now ((931) 644-3311)

 (931) 644-3311 

### Property Description

This property has a 24 x 35 building in place for your camper or RV...200 amps with plenty of room to expand... Septic system is in place...Trails are cut throughout the property with Indian Rock Houses, CAVES, CREEK and a WATERFALL... Less than 10 minutes to Timber Ridge Campground for your access to Big South Fork for the horse trailes, Less than 15 minutes to Blackhouse Mountain for your side by side recreation and the same distance to Pickett State Park for fishing, hiking and canoeing.. This property is ready for you to enjoy the outdoor recreation that is offered in this area or to build your tiny home, bardominium, or place a mobile home on. UNRESTRICTED land like this is VERY diffucult to find

(931) 644-3311 (//(931) 644-3311)

### Additional Information

Water View

Creek

Garage Type

Garage

Water

Public

Highlands Elite Real Estate 1519 E Spring St Cookeville, TN, 38506 Office: (931)-400-8820 Cell: (931) 644-3311 Email: Brandon@heretn.com DRE#: 360160

### Turn 298 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [291 County Road 804, Gainesville, MO 65655 - MLS# 60322873 - Coldwell Banker](https://www.coldwellbanker.com/mo/gainesville/291-county-road-804/lid-P00800000HAZ8V6q7QHF8KqL0t3iEU4nT3BZdC5p)
2. [291 COUNTY RD 804, GAINESVILLE, MO 65655 | RE/MAX](https://www.remax.com/mo/gainesville/home-details/291-county-rd-804-gainesville-mo-65655/14477643989804370122/M00000748/60322873)
3. [291 County Road 804, Gainesville, MO 65655 | MLS #60322873](https://www.compass.com/homedetails/291-County-Road-804-Gainesville-MO-65655/2DZT13_pid/)
4. [N/a in Gainesville |   $55,000 MLS# 60322873 |  291 County Road 804 Gainesville MO 65655](https://www.lauradalyrealtor.com/listings/view/291-county-road-804-gainesville-mo-real-estate-60322873.html)
5. [291 County Road 804 | MLS #60322873 | RE/MAX Kansas-Missouri](https://www.carolsellsloz.com/realestate/details/76315080/291-county-road-804-gainesville-mo-65655)

Synthesis:
291 County Road 804, Gainesville, MO 65655 is an active 3.33-acre land listing (MLS 60322873) priced at $55,000. It includes a private pond, wooded acreage, a cleared RV/camper/mobile-home pad, electricity, septic, and a private well. It is about five minutes from Gainesville and less than 20 minutes from Bull Shoals Lake. [1][2]

Highlights:
<result id="1">
<title>291 County Road 804, Gainesville, MO 65655 - MLS# 60322873 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/mo/gainesville/291-county-road-804/lid-P00800000HAZ8V6q7QHF8KqL0t3iEU4nT3BZdC5p</url>
<content>291 County Road 804, Gainesville, MO 65655 - MLS# 60322873 - Coldwell Banker

 Local Realty Service Provided By: Coldwell Banker Show-Me Properties

See 12 photos

291 County Road 804, 

Gainesville, MO 65655

# $55,000

Bed

Bath

Sq Ft

# 3.33

Acres (Lot)

# Land

Active

Listed by

Riley Collins

United Country-Cozort Realty, Inc.

417-264-7288

Last updated:

November 14, 2026, 03:50 PM

MLS#

Source:

MO GSBOR

# About This Land

291 County Road 804

**Ozarks Getaway with Pond and Utilities in Place**Located approximately 5 minutes from Gainesville, Missouri, this 3.33-acre property features a private pond, established utilities, and a cleared pad suitable for an RV, camper, or mobile home. With a combination of wooded and open ground, this unrestricted acreage offers opportunities for a recreational retreat, future homesite, or full-time country living in the Missouri Ozarks.The property is primarily wooded, providing privacy, natural shade, and a peaceful rural setting. Open areas offer usable space for gardening, outdoor activities, or future improvements. A pond adds to the property's recreational appeal and provides a scenic feature surrounded by mature trees.A level, cleared pad is already in place, offering a convenient location for an RV, camper, or mobile home. Existing utilities include electricity, a septic system, and a private well installed less than two years ago. These improvements provide infrastructure for buyers interested in establishing a weekend getaway or permanent residence.With no reported property restrictions, buyers have flexibility to explore additional uses, subject to applicable regulations and permit requirements.Located just minutes from Gainesville in Ozark County, Missouri, the property offers convenient access to shopping, schools, and local services. Bull Shoals Lake is less than 20 minutes away, providing opportunities for boating, fishing, and other water recreation.Whether you're searching for Missouri Ozarks acreage with utilities, an RV-ready property, or a future homesite near Bull Shoals Lake, this 3.33-acre tract offers a pond, wooded privacy, established electric, septic, and well service, and convenient access to town.</content>
</result>

<result id="2">
<title>291 COUNTY RD 804, GAINESVILLE, MO 65655 | RE/MAX</title>
<url>https://www.remax.com/mo/gainesville/home-details/291-county-rd-804-gainesville-mo-65655/14477643989804370122/M00000748/60322873</url>
<content>291 COUNTY RD 804

12

Ozarks Getaway with Pond and Utilities in PlaceWooded Ozarks Acreage with Pond, Utilities, and RV Setup Near Gainesville, Missouri. Located just 5 minutes from Gainesville, this 3.33-acre property offers the privacy, flexibility, and natural setting that buyers are searching for in the Missouri Ozarks. Mostly wooded with a peaceful pond and a blend of open and shaded ground, the property creates a quiet retreat while still providing convenient access to town and nearby recreation. A level, cleared pad is already in place and ready for an RV, camper, or mobile home, making this an ideal setup for a weekend getaway, full-time residence, hunting basecamp, or future homesite. Utilities are already established with electric, septic, and a private well that is less than two years old, saving a new owner significant time and expense. The land offers usable terrain with room to enjoy outdoor living, gardening, recreation, or additional improvements. The pond adds character and creates a relaxing atmosphere that is difficult to find in smaller acreage tracts. Located less than 20 minutes from Bull Shoals Lake, the property places you close to some of the best boating, fishing, and outdoor recreation in the Ozarks while still maintaining a secluded country feel. With no restrictions in place, you have the freedom to use the property the way that best fits your lifestyle and goals. Whether you are looking for a recreational property, RV getaway, investment opportunity, or future build site, this acreage offers a strong combination of utilities, privacy, location, and flexibility.

...

## Details for 291 COUNTY RD 804

Built in 0

59 Days on website

3.33 acres lot

### Building And Construction

Property Sub Type

Acreage

Property Type

Land

### Exterior And Lot

Lot Features

Wooded, Few Trees

Lot Size Acres

3.33

Lot Size Square Feet

145055

Waterfront Features</content>
</result>

<result id="3">
<title>291 County Road 804, Gainesville, MO 65655 | MLS #60322873</title>
<url>https://www.compass.com/homedetails/291-County-Road-804-Gainesville-MO-65655/2DZT13_pid/</url>
<content>291 County Road 804, Gainesville, MO 65655 | MLS #60322873

Active

$55,000

Est: $301/mo Get pre-approved

145,054 Lot Size 3.33 Acres

# 291 County Road 804, Gainesville, MO 65655

View listing location on map

home_work Land Property Type

resize 3.33 acres Lot Size

## Description

Ozarks Getaway with Pond and Utilities in PlaceWooded Ozarks Acreage with Pond, Utilities, and RV Setup Near Gainesville, Missouri. Located just 5 minutes from Gainesville, this 3.33-acre property offers the privacy, flexibility, and natural setting that buyers are searching for in the Missouri Ozarks. Mostly wooded with a peaceful pond and a blend of open and shaded ground, the property creates a quiet retreat while still providing convenient access to town and nearby recreation. A level, cleared... Ozarks Getaway with Pond and Utilities in PlaceWooded Ozarks Acreage with Pond, Utilities, and RV Setup Near Gainesville, Missouri. Located just 5 minutes from Gainesville, this 3.33-acre property offers the privacy, flexibility, and natural setting that buyers are searching for in the Missouri Ozarks. Mostly wooded with a peaceful pond and a blend of open and shaded ground, the property creates a quiet retreat while still providing convenient access to town and nearby recreation. A level, cleared pad is already in place and ready for an RV, camper, or mobile home, making this an ideal setup for a weekend getaway, full-time residence, hunting basecamp, or future homesite. Utilities are already established with electric, septic, and a private well that is less than two years old, saving a new owner significant time and expense. The land offers usable terrain with room to enjoy outdoor living, gardening, recreation, or additional improvements. The pond adds character and creates a relaxing atmosphere that is difficult to find in smaller acreage tracts. Located less than 20 minutes from Bull Shoals Lake, the property places you close to some of the best boating, fishing, and outdoor recreation in the Ozarks while still maintaining a secluded country feel. With no restrictions in place, you have the freedom to use the property the way that best fits your lifestyle and goals. Whether you are looking for a recreational property, RV getaway, investment opportunity, or future build site, this acreage offers a strong combination of utilities, privacy, location, and flexibility.

...

Last updated: 09/09/2026 11:04 AM • Source: Southern Missouri Regional MLS as distributed by MLS GRID, MLS#: 60322873

...

## Property History for 291 County Road 804

| Date | Event & Source | Price | Appreciation |
| --- | --- | --- | --- |
| Sep 9, 2026 | Price Change Southern Missouri Regional MLS #60322873 | $55,000 | — |
| May 6, 2026 | Listed (Active) Southern Missouri Regional MLS #60322873 | $60,000 | — |
| Apr 15, 2026 | Withdrawn Southern Missouri Regional MLS #60307279 | $59,999 | — |
| Oct 14, 2025 | Listed (Active) Southern Missouri Regional MLS #60307279 | $65,000 | — |

...

291 County Road 804 is a 3.33 ac of land for sale in Gainesville, MO 65655. This property was listed for sale on May 6, 2026 by United Country-Cozort Realty, Inc., it's currently listed at $55,000. This listing's school district is Gainesville R-V School District. Nearby schools include Gainesville Elementary School and Gainesville High School. 291 County Road 804 is a 0-bed, 0-bath 3.33 ac of land on a 145,054 sq. ft. / 3.33 acres lot.</content>
</result>

<result id="4">
<title>N/a in Gainesville |   $55,000 MLS# 60322873 |  291 County Road 804 Gainesville MO 65655</title>
<url>https://www.lauradalyrealtor.com/listings/view/291-county-road-804-gainesville-mo-real-estate-60322873.html</url>
<content>N/a in Gainesville | $55,000 MLS# 60322873 | 291 County Road 804 Gainesville MO 65655

# Viewing Listing MLS# 60322873

 

 12 Photos

 

 $55,000 | N/A beds | N/A full baths | N/A half baths | N/A sqft 

 $55,000 Reduced -$5,000 

 291 County Road 804 Gainesville, MO 65655 

- N/A Beds
- N/A Full Baths
- N/A Half Baths
- N/A SqFt
- N/A Total SqFt
- N/A Year Built
- 3.33 Acres

- MLS# 60322873
- Land
- Acreage
- Active

- Approx Time on Market 5 months, 16 days
- Area Ozark
- County Ozark
- Subdivision N/a</content>
</result>

<result id="5">
<title>291 County Road 804 | MLS #60322873 | RE/MAX Kansas-Missouri</title>
<url>https://www.carolsellsloz.com/realestate/details/76315080/291-county-road-804-gainesville-mo-65655</url>
<content>291 County Road 804 | MLS #60322873 | RE/MAX Kansas-Missouri

...

- 3.33 acres002

...

-

...

- 3.33 acres007
- 3.33 acres008
- 3.33 acres009
- 3.33 acres010

Listing provided courtesy of United Country-Cozort Realty, Inc. MLS# 60322873

$55,000

- 3.33 acres

291 County Road 804 Gainesville, MO 65655

Vacant Land

Active

...

Ozarks Getaway with Pond and Utilities in Place Wooded Ozarks Acreage with Pond, Utilities, and RV Setup Near Gainesville, Missouri. Located just 5 minutes from Gainesville, this 3.33-acre property offers the privacy, flexibility, and natural setting that buyers are searching for in the Missouri Ozarks. Mostly wooded with a peaceful pond and a blend of open and shaded ground, the property creates a quiet retreat while still providing convenient access to town and nearby recreation. A level, cleared pad is already in place and ready for an RV, camper, or mobile home, making this an ideal setup for a weekend getaway, full-time residence, hunting basecamp, or future homesite. Utilities are already established with electric, septic, and a private well that is less than two years old, saving a new owner significant time and expense. The land offers usable terrain with room to enjoy outdoor living, gardening, recreation, or additional improvements. The pond adds character and creates a relaxing atmosphere that is difficult to find in smaller acreage tracts. Located less than 20 minutes from Bull Shoals Lake, the property places you close to some of the best boating, fishing, and outdoor recreation in the Ozarks while still maintaining a secluded country feel. With no restrictions in place, you have the freedom to use the property the way that best fits your lifestyle and goals. Whether you are looking for a recreational property, RV getaway, investment opportunity, or future build site, this acreage offers a strong combination of utilities, privacy, location, and flexibility.</content>
</result>
---


### Turn 299 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [1640 County Road 203, Alton, MO 65606 - MLS# 60325363 - Coldwell Banker](https://www.coldwellbanker.com/mo/alton/1640-county-road-203/lid-P00800000HByR4QfFsuAY3EYPlw6f8hVr2bnrrmq)
2. [1640 County Road 203 | MLS #60325363 | RE/MAX Kansas-Missouri](https://www.remax-midstates.com/realestate/details/39486750/1640-county-road-203-alton-mo-65606)
3. [1640 County Road 203, Alton, MO, 65606 - Photos, Videos & More!](https://www.freemanlightner.com/property/131-60325363-1640-county-road-203-alton-MO-65606)
4. [1640  County Road 203 , Alton, MO | MLS# 60325363 | National Realty | AR, MO, & OK](https://nationalarmo.com/mo-real-estate/alton/1640-county-road-203-mls-60325363)
5. [1640 County Road 203, Alton, MO 65606 | RealtyTrac](https://www.realtytrac.com/p/county-road-203-alton-mo-65606-299974435/)

Synthesis:
As of November 16, 2026, 1640 County Road 203, Alton, MO (MLS 60325363) is no longer active; it is pending. It is a foreclosure listing, priced at $89,500. [1]

Highlights:
<result id="1">
<title>1640 County Road 203, Alton, MO 65606 - MLS# 60325363 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/mo/alton/1640-county-road-203/lid-P00800000HByR4QfFsuAY3EYPlw6f8hVr2bnrrmq</url>
<content>1640 County Road 203, Alton, MO 65606 - MLS# 60325363 - Coldwell Banker

 Local Realty Service Provided By: Coldwell Banker Show-Me Properties

See 36 photos

1640 County Road 203, 

Alton, MO 65606

# $89,500

# 3

Beds

# 1

Bath

# 1,259

Sq Ft

# Single Family

Pending

Listed by

Darron Combs

Century 21 Combs & Associates

417-264-7000

Last updated:

November 13, 2026, 09:27 AM

MLS#

60325363

Source:

MO GSBOR

# About This Home

1640 County Road 203

3-bedroom, 1-bath home on 5 acres m/l in the Missouri Ozarks. Features include vinyl siding, central heat and air, a wood-burning fireplace, and two living areas. The property also includes a 2-car detached garage/shop, storage shed, private well, septic, and walking trails. Property is being sold as-is.

# Home Facts

Single Family

1 Bath

# 3 Bedrooms

calendar_today

 Built in 1955

Subdivision & Development:

Oregon-Not in List

# Price Summary

89,500

square_foot

$71 per Sq. Ft.

MLS #:

Last Updated:

November 13, 2026, 09:27 AM

Added:

5 month(s) ago</content>
</result>

<result id="2">
<title>1640 County Road 203 | MLS #60325363 | RE/MAX Kansas-Missouri</title>
<url>https://www.remax-midstates.com/realestate/details/39486750/1640-county-road-203-alton-mo-65606</url>
<content>1640 County Road 203 | MLS #60325363 | RE/MAX Kansas-Missouri

$99,000

- 3 bd
- 1 ba
- 1,259 sqft
- 5.00 acres

1640 County Road 203 Alton, MO 65606

Single Family

Active 

- 141 days on site
- 281 views

3-bedroom, 1-bath home on 5 acres m/l in the Missouri Ozarks. Features include vinyl siding, central heat and air, a wood-burning fireplace, and two living areas. The property also includes a 2-car detached garage/shop, storage shed, private well, septic, and walking trails. Property is being sold as-is.

- Property Type

Residential
- Lot

5.00 acres

#### Association/HOA

- Association: No
- Home Owners/Condo Owners Association: None

#### School Information

- Elementary School: Alton
- Middle Or Junior School: Alton
- High School: Alton

#### Listing Information

- Foreclosure/Short Sale: Yes/Foreclosure
- List Price/Fin SqFt: $78.63
- Will Sell: Cash: Yes
- Will Sell: Conventional: Yes

#### Building Information

- New Construction: No
- Year Built: 1955

...

Ratings are based on a scale of 1-5, with 5 being the highest rating and 1 being the lowest rating. The schools displayed on this website are for informational purposes only and may not represent a complete or up-to-date list. School assignments are subject to change and should be verified directly with the local school district. Please contact the appropriate school district to confirm school zoning and enrollment eligibility for this property.

## History

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 10/8/2026 Source: Southern Missouri MLS | Status Change | Active | |
| 10/2/2026 Source: Southern Missouri MLS | Status Change | Expired | |
| 9/30/2026 Source: Southern Missouri MLS | Price Reduction | $99,000 -17.4% | |
| 9/8/2026 Source: Southern Missouri MLS | Price Reduction | $119,900 -14.1% | |
| 8/5/2026 Source: Southern Missouri MLS | Price Reduction | $139,500 -6.9% | |
| 7/7/2026 Source: Southern Missouri MLS | Price Reduction | $149,900 -7.5% | |
| 6/3/2026 Source: Southern Missouri MLS | Added to Database | June 03, 2026 | |
| 6/27/2024 Source: Southern Missouri MLS | Status Change | Closed | |

 Based on information as of 10/23/2026 05:05 AM PST. The data relating to real estate for sale on this web page comes in part from the Internet Data Exchange (IDX) of the Southern Missouri Regional MLS, LLC, Inc. Real estate listings held by Brokerage firms other than RE/MAX Kansas-Missouri are marked with the IDX logo and detailed information about them includes the name of the listing Brokers. The information being provided is for consumers’ personal, noncommercial use and may not be used for any purpose other than to identify prospective properties consumers may be interested in purchasing. The information being provided is not guaranteed, and all information should be verified by the consumer. Any representation that a web site contains all listings shall only mean that the website contains all listing available to the public through the IDX data feed. There may be other properties offered through a REALTOR® that have not been displayed on this site. © 2023 Southern Missouri Regional MLS, LLC. All rights reserved. Full disclosure: Southern Missouri Regional MLS</content>
</result>

<result id="3">
<title>1640 County Road 203, Alton, MO, 65606 - Photos, Videos & More!</title>
<url>https://www.freemanlightner.com/property/131-60325363-1640-county-road-203-alton-MO-65606</url>
<content>Address 1640 County Road 203, Alton, MO 

Listing Type Active 

Price $ 119,900

## Your Agent 

 Freeman Lightner 

### Freeman Lightner

#### 417-569-3696 

##### Property Attributes

- MLS# 60325363
- Type Single Family
- Listing Status Active 
- County OREGON
- City Alton
- Neighborhood Oregon-Not in List
- Zip 65606
- Style Ranch
- Year Built 1955
- Taxes$ 219
- Price$ 119,900
- Bedrooms 3
- Full Bathrooms 1
- Half Bathrooms 0
- Sqr Footage 1259
- Lot Size 5 Acres

##### Data Source:

###### Southern Missouri Regional MLS (SOMO)

##### Property Description

 3-bedroom, 1-bath home on 5 acres m/l in the Missouri Ozarks. Features include vinyl siding, central heat and air, a wood-burning fireplace, and two living areas. The property also includes a 2-car detached garage/shop, storage shed, private well, septic, and walking trails. Property is being sold as-is. 

| Elementary School | Middle School | High School |
| --- | --- | --- |
| Alton Elementary School | Alton Middle School | Alton High School |

| Price History | |
| --- | --- |
| 6/3/2026 | Listed $162,000 |
| 7/7/2026 | 8$149,900 |
| 8/5/2026 | 7$139,500 |
| 9/8/2026 | 15$119,900 |

## General Features

| Sewer | Septic Tank |
| --- | --- |
| Heating | Wood Burning Furnace |
| Cooling | Central Air,Ceiling Fan(s) |
| Possession | Closing |
| Roof | Metal |
| Appliances | Refrigerator |
| Patio/Porch Features | Covered,Front Porch |
| Architectural Style | Ranch |
| Security Features | Smoke Detector(s) |
| Construction Materials | Vinyl Siding |
| Year Built | 1955 |
| View | Panoramic |
| Stories Count | 1 |
| Levels | One |
| Property Subtype | Single Family Residence |
| Tax Year | 2025 |
| County | Oregon |
| Property Type | Residential |
| Subdivision Name | Oregon-Not in List |
| Garage Y/N | No |
| Other Structures | Other |
| Full Baths | 1 |
| Status | Active |
| Directions | From Alton,take Highway 19 South toward Thayer. Turn left onto HH Highway and continue as it becomes County Road 203. The property will be on the left just past the curve. Look for the sign. |
| High School | Alton |
| City | Alton |
| Elementary School | Alton |
| Tax Annual Amount | 219.99 |
| Middle/Junior High School | Alton |
| Standard Status | Active |
| Legal Description | B 576 P 574 Pt E1/2 Nw1/4 Beg Se Cor Nw1/4,W285' To Pob,W363',N600',E363',S600' To Pob |
| Vacation Rental | No |
| Docks/Slips | No |

...

## Amenities

- Foreclosure
- Views
- Short Sale
- New Construction
- Adult 55+
- Lease To Own
- No HOA Fees
- Furnished
- Primary On Main
- Air Conditioning
- Seller Finance
- Green
- Fixer Upper
- Horse
- Golf
- Fireplace
- Deck
- Garage
- Basement
- Pool</content>
</result>

<result id="4">
<title>1640  County Road 203 , Alton, MO | MLS# 60325363 | National Realty | AR, MO, & OK</title>
<url>https://nationalarmo.com/mo-real-estate/alton/1640-county-road-203-mls-60325363</url>
<content>1640 County Road 203 , Alton, MO | MLS# 60325363 | National Realty | AR, MO, & OK

## Single Family for Sale: 1640 County Road 203, Alton, MO 65606 

3 beds 1 full baths 1,259 sqft $89,500

$89,500

 1640 County Road 203, Alton, MO 65606 

3 beds 1 full baths 1,259 sqft $89,500

Type Single Family Style Ranch Beds 3 Baths 1 full baths Square Footage 1,259 sqft Lot Size 5.00 acres Year Built 1955 Taxes Paid $219

City Alton County Oregon Subdivision Oregon-Not in List

MLS 60325363 Status Active DOM 3 days

3-bedroom, 1-bath home on 5 acres m/l in the Missouri Ozarks. Features include vinyl siding, central heat and air, a wood-burning fireplace, and two living areas. The property also includes a 2-car detached garage/shop, storage shed, private well, septic, and walking trails. Property is being sold as-is.

...

## Price History of 1640 County Road 203, Alton, MO

| Date | Name | Price | Difference |
| --- | --- | --- | --- |
| 11/02/2026 | Price Adjustment | $89,500 | 9.60% |
| 09/30/2026 | Price Adjustment | $99,000 | 17.43% |
| 09/08/2026 | Price Adjustment | $119,900 | 14.05% |
| 08/05/2026 | Price Adjustment | $139,500 | 6.94% |
| 07/07/2026 | Price Adjustment | $149,900 | 7.47% |
| 06/02/2026 | Listing Price | $162,000 | N/A |

...

Lily Keene, MO & AR

...

Office

116 Rhine Street Pineville, MO 64856 

417-223-2433 (4172232433)

Listed by Century 21 Combs & Associates, Darron Combs

Listing Last updated 11/05/2026 4:20 AM CST. Some properties which appear for sale on this web site may subsequently have sold or may no longer be available. Walk Score map and data provided by Walk Score. Google map provided by Google. Bing map provided by Microsoft Corporation.</content>
</result>

<result id="5">
<title>1640 County Road 203, Alton, MO 65606 | RealtyTrac</title>
<url>https://www.realtytrac.com/p/county-road-203-alton-mo-65606-299974435/</url>
<content>1640 County Road 203, Alton, MO 65606 | RealtyTrac

0 of 4

## $119,900

Listing Price$123,120 Est. Opening Bid

2 beds

1 baths

1,259 sqft

217,800 sqft lot

# 1640 County Road 203, Alton, MO 65606

Bank Owned

For Sale

Single Family

Home type

95.23

Price / sqft

1955

Year built

## Home Details

Buy This Property on Auction.com. This foreclosure property offered by Auction.com may sell below market value. SAVE THIS PROPERTY NOW on Auction.com to receive alerts about auction dates and status changes. Auction.com is the nation's largest online real estate auction marketplace with over half-a-million properties sold.

#### Interior Details

Square Feet

- 1259

...

Bathrooms

- 1

...

Land

...

Percent Change

...

-1

...

$2,413

$3,547

$5,960

$2,413

$3,547

$5,960

...

$3,547

$5,960</content>
</result>
---


### Turn 300 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [308 124 Harvest Drive SE, Bolivia, NC 28422 | $45,000](https://website.innovateonline.com/landlots-for-sale/308-124-Harvest-Drive-SE-Bolivia-NC-28422-100602553)
2. [Unrestricted Arkansas Land Near Little Red River With New Septic, Well, Electricity | Whitetail Properties](https://www.whitetailproperties.com/hunting-land/arkansas/white/unrestricted-arkansas-land-near-little-red-river-with-new-septic-well-electricity)
3. [2904 E Calle Caliente, Kingman, AZ 86409 - MLS 031055 - Coldwell Banker](https://www.coldwellbankerhomes.com/az/kingman/2904-e-calle-caliente/pid_66616167/)
4. [TBD King ST, Bastrop, TX 78602 | MLS# ACT3844029 | Knox Realtors](https://knoxre.com/home/tbd-king-st-bastrop-tx-78602-eadf306d)
5. [400 Foxtail Canyon RD, Caliente, CA 93518 – WS26172303 - Michele Ro...](https://michelerodriguez.lofty.me/listing-detail/1187195315/400-Foxtail-Canyon-RD-Caliente-CA)

Synthesis:
Best matches: 308 124 Harvest Drive SE, Bolivia, NC—0.72 acres, $45,000, active, well, septic tank, electricity, no HOA mentioned. [1] 327 Carole St, Judsonia, AR—0.918 acres, $17,500, new septic, well, electricity, no HOA. [2] 2904 E Calle Caliente, Kingman, AZ—10.01 acres, $82,500, active, two installed septic systems, electricity available, no HOA. [3]

Highlights:
<result id="1">
<title>308 124 Harvest Drive SE, Bolivia, NC 28422 | $45,000</title>
<url>https://website.innovateonline.com/landlots-for-sale/308-124-Harvest-Drive-SE-Bolivia-NC-28422-100602553</url>
<content>308 124 Harvest Drive SE, Bolivia, NC 28422 | $45,000

2 photos

# $45,000

Bedrooms

N/A

Bathrooms

N/A

Living area

N/A

Year built

N/A

308 124 Harvest Drive SE

Bolivia, NC 28422

Listed by eXp Realty

## Highlights

Property type

Undeveloped

Lot size

0.72 acres

On market

4 days

## About this home

Discover almost an acre of prime residential land--perfect for a manufactured or stick-built home or other permitted Brunswick County use. And it already has a well, septic tank and electricity. the neighboring lot is also available and just over half an acre, giving buyers the unique opportunity to combine both parcels for an even more expansive homesite or envision. Enjoy the freedom of generous space while staying conveniently close to beaches, shopping, and everyday amenities. A wonderful opportunity to build and grow exactly the way you desire.

## Property details

MLS

Hive MLS

MLS #

100602553

Property type

Undeveloped

Subdivision

Vineyard Landing

Status

Active

Days on market

4

On market date

November 2, 2026

Stories

N/A

Total bathrooms

N/A

Garage spaces

N/A

Parking spaces

N/A

Lot size

0.72 acres</content>
</result>

<result id="2">
<title>Unrestricted Arkansas Land Near Little Red River With New Septic, Well, Electricity | Whitetail Properties</title>
<url>https://www.whitetailproperties.com/hunting-land/arkansas/white/unrestricted-arkansas-land-near-little-red-river-with-new-septic-well-electricity</url>
<content>Unrestricted Arkansas Land Near Little Red River With New Septic, Well, Electricity | Whitetail Properties

 New $17,500 · 0.918± Acres 

# Unrestricted Arkansas Land Near Little Red River With New Septic, Well, Electricity

 327 Carole St. Judsonia, AR 72081 

### Media

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

### Description

Looking for unrestricted Arkansas land for sale with utilities already in place and no HOA restrictions? This attractive corner lot located just west of Judsonia, Arkansas, near the scenic Little Red River, offers an excellent opportunity to build your forever home, weekend getaway, or country retreat without the added limitations of a homeowners' association.

One of the property's biggest advantages is its existing infrastructure. A new septic system, private well, and electricity are already on site, providing a significant head start for future improvements. Rural water is also available nearby, offering an additional utility option for the next owner.

The property features a desirable corner location with road frontage on two sides, ... The land is wooded, offering natural privacy and an attractive country setting, but has recently undergone underbrush clearing, making it easier to explore the property and envision future improvements.

With its buildable terrain, unrestricted use, and no HOA, this tract offers numerous possibilities. Build a custom home, place a manufactured or mobile home, create a barndominium, or establish a peaceful weekend retreat. The combination of mature trees, cleared understory, and existing utilities makes this an appealing option for buyers looking for an affordable rural homesite.

...

With no HOA, a new septic system, a private well, on-site electricity, and rural water nearby, much of the groundwork has already been completed. Bring your plans and start creating your own piece of the Arkansas countryside.

### Address 

327 Carole St.

Judsonia, AR 72081

...

### Property 

Property Type Residential Land, Timberland, Undeveloped Land Road Frontage County Road Road Surface Gravel

### Land Details 

Timber

### Utilities 

electric Onsite 

septic Onsite 

water Onsite 

### Improvements/Features 

Seller's Mineral Rights Convey

### Details

- Septic, well and electricity on site
- Buildable corner lot
- No restrictions or HOA's</content>
</result>

<result id="3">
<title>2904 E Calle Caliente, Kingman, AZ 86409 - MLS 031055 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/az/kingman/2904-e-calle-caliente/pid_66616167/</url>
<content>2904 E Calle Caliente, Kingman, AZ 86409 - MLS 031055 - Coldwell Banker

# 2904 E Calle Caliente Kingman, AZ 86409

 $82,500 

- For Sale
- Active
- Agricultural Land
- 10.01 Acres

10-Acre Lot in Mohave County, AZ Two Septics, Driveways, Mountain Views! This property is ready for development with two septic systems already installed, each permitted for 4-bedroom, 3-bath homes a rare and valuable upgrade for any buyer or investor. Property Highlights: * Two septic systems already installed (approved for 4 bed / 3 bath homes) ** Power lines just across the street ** Phone service on property ** Two driveways in place ready for access ** Gorgeous mountain views and wide open space ** Flat, usable land easy to build or place a manufactured home ?? No HOA, low taxes ** Easy road access in a quiet, rural setting Perfect for off-grid living, RV use, or your dream ranch. Motivated seller priced to move.

### General

- Price: $82,500
- Taxes: $145 (2024)
- Status: Active
- Type: Agricultural Land
- Source: WARDEX_Lake_Havasue_MLS
- MLS ID: 031055
- Updated: 8/4/2026
- Added to Site: 442 day(s) ago

...

### Utilities

- Sewer: Septic Tank
- Utility Description: Electricity Available

### Lot Features

- Property View: Mountain(s), Panoramic
- Lot Size (Acres): 10.01
- Lot Size (Sq. Ft.): 436,036
- Lot Size: 10.01
- Elevation (Approx.): 3572
- Lot Features: Agricultural, Residential Lot, Street Level
- Zoning: M- AR Agricultural Res
- Fencing (Description): None

...

7/27/2025 Listed $82,500 — MLS

...

2904 E Calle Caliente, Kingman, AZ 86409 (MLS# 031055) is a Agricultural Land property with a lot size of 10.01 acres. 2904 E Calle Caliente is currently listed for $82,500 and was received on July 27, 2025. Want to learn more about 2904 E Calle Caliente? Do you have questions about finding other Agricultural Land real estate for sale in Kingman? You can browse all Kingman real estate or contact a Coldwell Banker agent to request more information.</content>
</result>

<result id="4">
<title>TBD King ST, Bastrop, TX 78602 | MLS# ACT3844029 | Knox Realtors</title>
<url>https://knoxre.com/home/tbd-king-st-bastrop-tx-78602-eadf306d</url>
<content>TBD King ST, Bastrop, TX 78602 | MLS# ACT3844029 | Knox Realtors

 3D Tour 

 1 of 40 

# TBD King ST Bastrop, TX 78602 

 $149,000 

 ACTIVE 

Beds

0

Baths

0

Sqft

Acres 0.44 

Year

Days on Site 64 Days 

Property Type Land 

Sub Type Unimproved Land 

Date Listed Sep 9, 2026 

## Description of TBD King ST, Bastrop, TX 78602

 Listing details for TBD King ST, Bastrop, TX 78602 : This property would be perfect one for someone who is looking to either build on it, install a manufactured home, finishing the small cabin to live in, or bring an RV for weekend fun while enjoying the many activities available in Bastrop, Elgin or some other nearby city. The lot already has water service though Aquawater Co, electricity though Bluebonnet, and a new aerobic septic system. Property is also fully fenced! Everything inside the 264 sqft cabin/porch convey, as well as all items outside it. Owner is also leaving the 3 loads of gravel on site that could be used for your MH’s pad. The small cabin is not finished or hooked up to utilities. This property is selling AS-IS with NO repairs offered or implied. Several oak trees provide shade and coolness during the hot summer months. County maintained road. NO HOA and almost no restrictions! Very close to SH 95 which allows easy access to HWY 71 or Hwy 290 for convenient travel to Austin. Bastrop is only 10 minutes or so away, where shopping, music, restaurants, entertainment and much more is available. Lake Bastrop, State parks and several other venues are available for all year fun where you and family could camp, trek, bird-watch, bike, kayak, fish and much more! The lot’s size is a spacious 0.44 which allows ample space for your future home but also for entertaining your friend -if you'd like. Flat lot, NO floodplain. Please, visit MLS docs for Survey and other notes. SELLER FINANCE AVAILABLE! Inquire about terms. Owner stated that the fence has been moved to where the property line actually is. Don’t wait, visit today! This property may not last long available! Listing realtor also speaks Spanish!

...

Listing Price $149,000

Price $149,000

...

Acres 0.44

...

Lot Features

Cleared, Few Trees, Level, Public Maintained Road and Trees-Medium (20 Ft - 40 Ft)

Lot Size (Sq Ft) 19,166.4

Lot Size (Acres) 0.44

Interior Details

Fireplace No

Heating None

Cooling None

Exterior Details

Garage No

Other Structures See Remarks

Fencing None

View Rural and Trees/Woods

Waterfront No

Water Source Private

Sewer Engineered Septic

Community Features None

Additional Features

Utilities Electricity Available, Sewer Connected and Water Connected

Taxes, HOA & Financing

HOA Fee Includes None</content>
</result>

<result id="5">
<title>400 Foxtail Canyon RD, Caliente, CA 93518 – WS26172303 - Michele Ro...</title>
<url>https://michelerodriguez.lofty.me/listing-detail/1187195315/400-Foxtail-Canyon-RD-Caliente-CA</url>
<content>400 Foxtail Canyon RD, Caliente, CA 93518 – WS26172303 - Michele Ro...

$94,900

400 Foxtail Canyon RD Caliente, CA 93518

See all 6 photos

$94,900

24.57 Acres Lot

New

# 400 Foxtail Canyon RD Caliente, CA 93518

### Michele Rodriguez

michelerodriguezre@gmail.com+1(702) 907-9033

UPDATED:

## Key Details

Property Type Vacant Land

Listing Status Active

Purchase Type For Sale

Subdivision Piute Meadow Ranches

HOA Fees $42

HOA Y/N Yes

Lot Size 24.570 Acres

Property Description

Unbeatable Value! All-cash offers only with Proof of Funds for a quick close. Rare opportunity to own 24.57 ACRES of prime ranch land in Caliente for under $95K! The lot has been fully cleared and remediated by official government programs after the Borel Fire. MASSIVE SAVINGS: Features rare established infrastructure on-site, including a private water well, septic system, power, and gas connections. Save $50,000+ in utility setup costs and months of waiting compared to raw mountain land! Perfect for a private estate, agriculture, livestock, or placing a brand-new manufactured home. Sold AS-IS. Buyer to verify zoning, permits, utilities, and rebuild guidelines with Kern County. 

## Location

State CA

County Kern

Area Clte - Caliente

...

## Interior

Fireplace No

## Exterior

Fence Partial

Community Features Foothills, Mountainous, Rural, Valley

Utilities Available Electricity Available, Propane, Sewer Connected

View Y/N Yes

View Canyon, Mountain(s), Panoramic

## Building

Lot Description 0-1 Unit/Acre, Agricultural, Horse Property, Lot Over 40000 Sqft, Value In Land

Sewer Septic Type Unknown

New Construction No

## Others

HOA Name Piute Meadow Ranches

Senior Community No

Tax ID 33722004001

Acceptable Financing Cash

Horse Property Yes

Listing Terms Cash

Special Listing Condition Standard</content>
</result>
---


### Turn 301 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.coldwellbanker.com/mo/alton/1640-county-road-203/lid-P00800000HByR4QfFsuAY3EYPlw6f8hVr2bnrrmq"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"search_term":"519 Carmichael Road Valley Head AL 21927111 Contingent 2026","explanation":"Confirm Valley Head house+RV status on 16 Nov."}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"search_term":"910 MC 7097 Flippin AR 1348447 Active 2026","explanation":"Confirm Flippin stretch vacant status same day."}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"search_term":"16471 Highway 20 Casper WY 20263876 Active November 2026","explanation":"Confirm Casper house+RV status same day."}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.hudhomestore.gov/searchresult?citystate=Tennessee"}

### Turn 302 (Function)
[tool_response]
# Content from https://www.coldwellbanker.com/mo/alton/1640-county-road-203/lid-P00800000HByR4QfFsuAY3EYPlw6f8hVr2bnrrmq

Page image: https://images-listings.coldwellbanker.com/MO_GSBOR/60/32/53/63/_P/60325363_P00.jpg?width=1000

1640 County Road 203, Alton, MO 65606 - MLS# 60325363 - Coldwell Banker

 Local Realty Service Provided By: Coldwell Banker Show-Me Properties

See 36 photos

1640 County Road 203, 

Alton, MO 65606

# $89,500

# 3

Beds

# 1

Bath

# 1,259

Sq Ft

# Single Family

Pending

Listed by

Darron Combs

Century 21 Combs & Associates

417-264-7000

Last updated:

November 16, 2026, 08:33 AM

MLS#

60325363

Source:

MO GSBOR

# About This Home

1640 County Road 203

3-bedroom, 1-bath home on 5 acres m/l in the Missouri Ozarks. Features include vinyl siding, central heat and air, a wood-burning fireplace, and two living areas. The property also includes a 2-car detached garage/shop, storage shed, private well, septic, and walking trails. Property is being sold as-is.

# Home Facts

Single Family

1 Bath

# 3 Bedrooms

calendar_today

 Built in 1955

Subdivision & Development:

Oregon-Not in List

# Price Summary

89,500

square_foot

$71 per Sq. Ft.

MLS #:

Last Updated:

November 16, 2026, 08:33 AM

Added:

5 month(s) ago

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

1,259 Sq. Ft.

# Structure

Architectural Style:

Ranch

Building Area:

1,259 Sq. Ft.

Year Built:

1955

# Lot

Lot Size (Sq. Ft):

217,800

# Finances & Disclosures

$89,500

Price per Sq. Ft:

$71 per Sq. Ft.

### Turn 303 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [519 Carmichael Road, Valley Head, AL 35989 | MLS 21927111 | Listing Information | Valley MLS](https://www.valleymls.com/homes-for-sale/519-Carmichael-Road-Valley-Head-AL-35989-437905642)
2. [519 Carmichael Road, Valley Head, AL 35989 (MLS #21927111) :: Blueprint Realty Company](https://www.jasonwill.com/homes/519-Carmichael-Road/Valley-Head/AL/35989/180386141/)
3. [519 Carmichael Rd, Valley Head, AL 35989 | MLS# 21927111 | Redfin](https://www.redfin.com/AL/Valley-Head/519-Carmichael-Rd-35989/home/80400456)
4. [519 Carmichael Road, Valley Head, AL 35989 | MLS #21927111 | RealtySouth](https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989)
5. [519 Carmichael Road, Valley Head, AL 35989 - MLS# 21927111 - Coldwell Banker](https://www.coldwellbanker.com/al/valley-head/519-carmichael-rd/lid-P00800000HG44AnkQ3ssdz3FHufKioR6XHkbaSeo)

Synthesis:
519 Carmichael Road, Valley Head, AL 35989 (MLS #21927111) is contingent/under contract at $195,000. It is a 1940-built, 2-bedroom, 1-bath, 1,169-sq-ft home on 2 acres. [1][2]

Highlights:
<result id="1">
<title>519 Carmichael Road, Valley Head, AL 35989 | MLS 21927111 | Listing Information | Valley MLS</title>
<url>https://www.valleymls.com/homes-for-sale/519-Carmichael-Road-Valley-Head-AL-35989-437905642</url>
<content>Contingent $195,000 

# 519 Carmichael Road Valley Head, AL 35989 

 Single Family Residential 

 2 Beds 

 1 Baths 

 1,169 Sq. Ft. 

 2 Acre Lot

Listing updated: 11/7/2026 5:45 PM

 

See All 23 Photos

 Courtesy: Southern Properties Agency Inc 

#### Description for 519 Carmichael Road Valley Head, AL 35989 

Peaceful 2-Acre Property with RV Hookup, Workshop & Updated Home! This home offers 2 bedrooms plus a flexible bonus room usable as a third bedroom, office, or living space, along with 1 full bathroom. Thoughtfully updated with a new roof, HVAC, 30x30 carport, full 2 acres fenced and gated, 10x20 outbuilding and much more! The carport with an attached building great for hobbies, equipment, or workshop use. This property also offers a full RV hookup with septic, water, electric, and separate internet service - perfect for RV living, guests, or income potential. Plenty of room for animals, gardening, homesteading, or simply enjoying peaceful country living. Come camp in nature every day!

#### Property Details 

 MLS# 21927111 Property Type Single Family, Other Style Ranch/1 Story Bedrooms 2 County DEKALB Bathrooms 1 Full Year Built 1940 

 Lot Size 2 Acres 

 Stories 1 Construction Vinyl Siding Sewer Septic Tank 

 Square Feet 1,169 sq. ft Price per Sq. Ft. $166.81 

 Total Rooms 8 Carport: Yes - 2 spaces Subdivision Metes And Bounds 

School Information

 Elementary Valley Head Elementary Middle Valley Head High Valley Head High 

Room Information

Main Floor Master Bedroom 13x15 Bedroom 13x10 Dining Room 10x14 Kitchen 14x8 Living Room 12x14 Den/Study 13x12 

Bathrooms Full Baths: 1 Bathrooms Total: 1

...

Financial Considerations 

 Tax/Property ID 1004190001037.000 

Terms: Cash, Conventional, FHA, VA Loan</content>
</result>

<result id="2">
<title>519 Carmichael Road, Valley Head, AL 35989 (MLS #21927111) :: Blueprint Realty Company</title>
<url>https://www.jasonwill.com/homes/519-Carmichael-Road/Valley-Head/AL/35989/180386141/</url>
<content>519 Carmichael Road, Valley Head, AL 35989 (MLS #21927111) :: Blueprint Realty Company

# 519 Carmichael Road 

 Valley Head, AL 35989 

- $195,000
- STATUS: Active Under Contract 
- ON SITE: 83 Days 
- MLS #: 21927111

 Under Contract 

 UPDATED: 38 min ago 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

## Description

Peaceful 2-Acre Property with RV Hookup, Workshop & Updated Home! This home offers 2 bedrooms plus a flexible bonus room usable as a third bedroom, office, or living space, along with 1 full bathroom. Thoughtfully updated with a new roof, HVAC, 30x30 carport, full 2 acres fenced and gated, 10x20 outbuilding and much more! The carport with an attached building great for hobbies, equipment, or workshop use. This property also offers a full RV hookup with septic, water, electric, and separate internet service—perfect for RV living, guests, or income potential. Plenty of room for animals, gardening, homesteading, or simply enjoying peaceful country living. Come camp in nature every day!

 $195,000 

- 2

BEDS
- 2

ACRES
- 1

BATHS
- 0

1/2 BATHS
- 1,169 

SQFT
- $167

$/SQFT

...

Built: 1940

...

Listing provided by Southern Properties Agency Inc: 256-845-6000. 

### Listing History

| Date | Days Ago | Event | New Price |
| --- | --- | --- | --- |
| Sep 19, 2026 | 54 days ago | Price Reduced : $-20,000 (-9.3%) | $195,000 |
| Sep 7, 2026 | 66 days ago | Price Reduced : $-10,000 (-4.44%) | $215,000 |
| Aug 21, 2026 | 83 days ago | New on market | $225,000 |

- Click to Interact

 Starting Address 

 Listing Address 

519 Carmichael Road, Valley Head, AL, 35989

 Directions 
- 

- Price: $195,000
- Status: Active Under Contract
- On Site: 83 Days
- Updated: 38 min ago
- MLS #: 21927111</content>
</result>

<result id="3">
<title>519 Carmichael Rd, Valley Head, AL 35989 | MLS# 21927111 | Redfin</title>
<url>https://www.redfin.com/AL/Valley-Head/519-Carmichael-Rd-35989/home/80400456</url>
<content>519 Carmichael Rd, Valley Head, AL 35989 | MLS# 21927111 | Redfin

Contingent

$195,000

2

bd

1 ba

1,169

sq ft

# 519 Carmichael Rd, Valley Head, AL 35989

## About this home 

Peaceful 2-Acre Property with RV Hookup, Workshop & Updated Home! This home offers 2 bedrooms plus a flexible bonus room usable as a third bedroom, office, or living space, along with 1 full bathroom. Thoughtfully updated with a new roof, HVAC, 30x30 carport, full 2 acres fenced and gated, 10x20 outbuilding and much more! The carport with an attached building great for hobbies, equipment, or workshop use. This property also offers a full RV hookup with septic, water, electric, and separate internet service—perfect for RV living, guests, or income potential. Plenty of room for animals, gardening, homesteading, or simply enjoying peaceful country living. Come camp in nature every day! 

Single-family Property Type

1940 Year Built

2 acres Lot Size

$167 Price/Sq.Ft.

2 spaces Parking

Listed by Rachel Collins • Southern Properties Agency Inc 

• 256-845-6000 (broker)

• info@southern-agency.com (broker)

Listing updated: Oct 1, 2026 at 10:24am

Redfin checked: a few seconds ago

54 days on Redfin • 177 views • 15 favorites

## Payment calculator

$1,307 per month

Principal and interest$1,091

Property taxes

$57

HOA dues

$0

Home insurance

$159

Utilities

Down payment 20% ($39,000)

Home price $195,000

Loan details 30-yr fixed, 7.5%

...

## Market insights

519 Carmichael Rd · $195,000

DAYS ON MARKET 55 days The average home goes pending in 64 days.

LIST PRICE

$195,000

Median sale price in this area is $242,000. (24% higher than this home)

PRICE DROP

2 price drops

21% of homes in this area have had a price drop in the past month.

...

View estimated energy costs and solar savings for this home

## Sale and tax history for 519 Carmichael Rd

Date Event Price

VMLS #21927111

Oct 1, 2026 Contingent —

Sep 19, 2026

Price Changed

$195,000

$167/sq ft

Sep 7, 2026

Price Changed

$215,000

$184/sq ft

Aug 21, 2026

Listed

$225,000

$192/sq ft

VMLS #21880048

Apr 14, 2025

Sold

$150,000

$128/sq ft

Feb 10, 2025 Delisted —

Feb 7, 2025 Pending —

Feb 2, 2025

$150,000

$128/sq ft

...

The property has two bedrooms and two bathrooms, with the possibility of adding a third bedroom to accommodate your growing needs. Situated on a generous two-acre lot, the home features a carport for convenient parking and a barn shop out back. ... Valley Head is known for its scenic beauty and peaceful living.</content>
</result>

<result id="4">
<title>519 Carmichael Road, Valley Head, AL 35989 | MLS #21927111 | RealtySouth</title>
<url>https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989</url>
<content>See All 23 Photos

# 519 Carmichael Road Valley Head, AL 35989

Single Family · 2 Beds · 1 Full Bath · 1,169 Sq. ft. | 2.00 Acres

$195,000 Contingent 

## 519 Carmichael Road Overview

Time on Site:
: 80 days
Visits:
: 150

Peaceful 2-Acre Property with RV Hookup, Workshop & Updated Home! This home offers 2 bedrooms plus a flexible bonus room usable as a third bedroom, office, or living space, along with 1 full bathroom. Thoughtfully updated with a new roof, HVAC, 30x30 carport, full 2 acres fenced and gated, 10x20 outbuilding and much more! The carport with an attached building great for hobbies, equipment, or workshop use. This property also offers a full RV hookup with septic, water, electric, and separate internet service—perfect for RV living, guests, or income potential. Plenty of room for animals, gardening, homesteading, or simply enjoying peaceful country living. Come camp in nature every day!

...

## 519 Carmichael Road Market Data

### Based on the last 30 days in this zip code

$390,604 Average List Price

$164 Average Price per Square Foot

3 Properties Sold

110 Average Days on Market

22 Properties for Sale

Calculations provided by Reliance Network

## 519 Carmichael Road History

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 10/1/2026 Source: Valley MLS | Status Change | Contingent | |
| 9/19/2026 Source: Valley MLS | Price Reduction | $195,000 -9.3% | |
| 9/7/2026 Source: Valley MLS | Price Reduction | $215,000 -4.4% | |
| 8/21/2026 Source: Valley MLS | Added to Database | August 21, 2026 | |
| 4/15/2025 Source: Valley MLS | Status Change | Sold | |
| 2/10/2025 Source: Valley MLS | Status Change | Contingent | |
| 2/7/2025 Source: Valley MLS | Status Change | Pending | |
| 2/2/2025 Source: Valley MLS | Added to Database | February 02, 2025 | |</content>
</result>

<result id="5">
<title>519 Carmichael Road, Valley Head, AL 35989 - MLS# 21927111 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/al/valley-head/519-carmichael-rd/lid-P00800000HG44AnkQ3ssdz3FHufKioR6XHkbaSeo</url>
<content>519 Carmichael Road, Valley Head, AL 35989 - MLS# 21927111 - Coldwell Banker

 Local Realty Service Provided By: Coldwell Banker CK Mann Realty

See 23 photos

519 Carmichael Road, 

Valley Head, AL 35989

# $195,000

# 2

Beds

# 1

Bath

# 1,169

Sq Ft

# Single Family

Active

Listed by

Rachel Collins

Southern Properties Agency Inc

256-845-6000

Last updated:

October 25, 2026, 02:50 PM

MLS#

Source:

AL NALMLS

# About This Home

519 Carmichael Road

Peaceful 2-Acre Property with RV Hookup, Workshop & Updated Home! This home offers 2 bedrooms plus a flexible bonus room usable as a third bedroom, office, or living space, along with 1 full bathroom. Thoughtfully updated with a new roof, HVAC, 30x30 carport, full 2 acres fenced and gated, 10x20 outbuilding and much more! The carport with an attached building great for hobbies, equipment, or workshop use. This property also offers a full RV hookup with septic, water, electric, and separate internet service—perfect for RV living, guests, or income potential. Plenty of room for animals, gardening, homesteading, or simply enjoying peaceful country living. Come camp in nature every day!

# Home Facts

...

1 Bath

calendar_today

 Built in 1940

Subdivision & Development:

Metes And Bounds

# Price Summary

attach_money

195,000

$166 per Sq. Ft.

MLS #:

Last Updated:

October 25, 2026, 02:50 PM</content>
</result>
---


### Turn 304 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [910 Mc 7097, Flippin, AR 72634 | MLS# 1348447 | McGraw Realtors](https://www.mcgrawrealtors.com/property/280-1348447-910-Mc-7097-Flippin-AR-72634/)
2. [910  Mc 7097 , Flippin, AR | MLS# 1348447 | National Realty | AR, MO, & OK](https://nationalarmo.com/ar-real-estate/flippin/910-mc-7097-mls-1348447)
3. [910 Mc 7097 | MLS #1348447 | RE/MAX Arkansas](https://advantage.remaxarkansas.com/realestate/details/118083678/910-mc-7097-flippin-ar-72634)
4. [910 Mc 7097 Flippin, AR 72634 | MLS 1348447](https://www.district3.com/property-search/detail/122/1348447/910-mc-7097-flippin-ar-72634/)
5. [910  Mc 7097 , Flippin, AR | MLS# 1348447 | G4 Real Estate](https://guiding4realestate.com/ar-real-estate/flippin/910-mc-7097-mls-1348447)

Synthesis:
Yes. MLS 1348447 for 910 Mc 7097, Flippin, AR 72634 is active in 2026, listed at $119,900 for 6 acres of land. [1][2]

Highlights:
<result id="1">
<title>910 Mc 7097, Flippin, AR 72634 | MLS# 1348447 | McGraw Realtors</title>
<url>https://www.mcgrawrealtors.com/property/280-1348447-910-Mc-7097-Flippin-AR-72634/</url>
<content>910 Mc 7097, Flippin, AR 72634 | MLS# 1348447 | McGraw Realtors

# Flippin, AR 72634 910 Mc 7097 

## $119,900 

18 more

Presented By: United Country Cozort Realty Inc.

## Home Details

White River Retreat For Sale Enjoy the best of the Arkansas Ozarks on this nearly 7-acre retreat in Marion County, just one mile from the world-famous White River. Accessed by a well-maintained gravel road with a new driveway, this property is ready for immediate use. A dedicated RV pad includes 110/30/50-amp electric service, rural water, and sewer, making it easy to start enjoying the property right away. Additional improvements include two frost-free hydrants, private trails through the woods, and a large cleared building site with onsite septic and 200-amp electric service already in place. Fenced on two sides, this property offers privacy and seclusion while remaining only five minutes from Cotter, Walmart, restaurants, and other conveniences. Whether you're searching for a weekend camping retreat, a fishing getaway near the White River, or a future cabin or home site, this turn-key property is ready for your vision.

...

Directions From Casey’s in Flippin, head east on Main Street approximately 1.8 miles. Continue onto Old Hwy 62 E for 0.5 miles, then turn left onto US-412 E/US-62 E. In 0.1 miles, turn right onto AR-101 S and continue 0.8 miles. Turn left onto Marion County Road 7097, then in 354 feet turn right to stay on Marion County Road 7097. Continue 0.1 miles and take the slight right onto the restricted usage road. Property will be on the left. 

 Disclosures Sellers Disclosure Not Available 

 Elementary School District Flippin 

 High School District Flippin 

 Legal Description LOTS 12 & 13 

 Lot Size Units Acres 

 Middle/Junior School District Flippin 

 Possible Use Residential, Unimproved 

 PostalCity Flippin 

 Property Sub Type Additional Land 

 Property Subtype Land 

 Property Type Land 

 Sewer Public Sewer, Septic Tank 

 Standard Status Active 

 Status Active 

 Subdivision Name Stafford Acres 

 Tax Annual Amount 33477 

 Tax Lot 12 & 13 

 Topography Rolling 

 Utilities Natural Gas Not Available, Electricity Available 

 Virtual Tour Click here

...

### Price History

 

## McGraw Realtors

 Price $119,900 MLS# 1348447 List Date 05/22/2026 Property Type Land Phone</content>
</result>

<result id="2">
<title>910  Mc 7097 , Flippin, AR | MLS# 1348447 | National Realty | AR, MO, & OK</title>
<url>https://nationalarmo.com/ar-real-estate/flippin/910-mc-7097-mls-1348447</url>
<content>910 Mc 7097 , Flippin, AR | MLS# 1348447 | National Realty | AR, MO, & OK

## Lot/Land for Sale: 910 Mc 7097, Flippin, AR 72634 

mls #1348447 $119,900

$119,900

 910 Mc 7097, Flippin, AR 72634 

mls #1348447 $119,900

Virtual Tour Floor Plans

Type Lot/Land Lot Size 6.00 acres

City Flippin County Marion School District Flippin Subdivision Stafford Acres

MLS 1348447 Status Active DOM 167 days

Nearly 7 acres in Marion County, Arkansas, less than a mile from access to the famous White River. This private and peaceful property offers an ideal setup for camping, recreation, investment, or building your Ozarks getaway. Conveniently located near Highway 62 and only a quarter mile down a well-maintained gravel road, the property is just minutes from Cotter, Big Spring Park, and only five minutes from Walmart. Improvements already onsite include city water, septic, and 200 amp electric service. The RV pad features sewer, water, and 110/30/50 amp hookups, perfect for RVs or campers. Additional features include two frost-free hydrants, a brand-new driveway, trails throughout the property, fencing on two sides, and a large cleared private area with a prepared pad ready for your future home, cabin, or shop.

...

## Price History of 910 Mc 7097, Flippin, AR

| Date | Name | Price | Difference |
| --- | --- | --- | --- |
| 06/17/2026 | Price Adjustment | $119,900 | 7.70% |
| 05/22/2026 | Listing Price | $129,900 | N/A |

...

Listing Last updated 11/10/2026 4:17 AM CST. Some properties which appear for sale on this web site may subsequently have sold or may no longer be available. Walk Score map and data provided by Walk Score. Google map provided by Google. Bing map provided by Microsoft Corporation.</content>
</result>

<result id="3">
<title>910 Mc 7097 | MLS #1348447 | RE/MAX Arkansas</title>
<url>https://advantage.remaxarkansas.com/realestate/details/118083678/910-mc-7097-flippin-ar-72634</url>
<content>910 Mc 7097 | MLS #1348447 | RE/MAX Arkansas

Listing provided courtesy of United Country Cozort Realty Inc. MLS# 1348447 Contact Information: [email protected]

$119,900

- 6.00 acres

910 Mc 7097 Flippin, AR 72634

Vacant Land

Active 

- 155 days on site
- 91 views

White River Retreat For Sale Enjoy the best of the Arkansas Ozarks on this nearly 7-acre retreat in Marion County, just one mile from the world-famous White River. Accessed by a well-maintained gravel road with a new driveway, this property is ready for immediate use. A dedicated RV pad includes 110/30/50-amp electric service, rural water, and sewer, making it easy to start enjoying the property right away. Additional improvements include two frost-free hydrants, private trails through the woods, and a large cleared building site with onsite septic and 200-amp electric service already in place. Fenced on two sides, this property offers privacy and seclusion while remaining only five minutes from Cotter, Walmart, restaurants, and other conveniences. Whether you're searching for a weekend camping retreat, a fishing getaway near the White River, or a future cabin or home site, this turn-key property is ready for your vision.

- Property Type

Land
- Lot

6.00 acres

#### Association/HOA

- Association Fee 2 Frequency: Monthly

#### School Information

- School District: Flippin

#### Location/Region

- County Or Parish: Marion
- Postal City: Flippin
- Subdivision Name: Stafford Acres

#### Tax Information

- Tax Annual Amount: 33477.0

#### General Information

- Disclosures: Sellers Disclosure Not Available
- Listing Terms: Conventional,Other,See Remarks
- Parcel Number: 526-00002-003
- Possible Use: Residential,Unimproved
- Property Sub Type: Land
- Property Type: Land
- Special Listing Conditions: None

#### Lot Information

- Lot Features: City Lot,Mobile Home Allowed,None,Rolling Slope,Rural

...

- Lot Size Acres: 6.0
- Lot Size Area: 6.0
- Lot Size Units: Acres
- Pasture Area: 0.5

...

- Topography: Rolling

...

### Schools

Flippin Elementary School

- Grades: PK-04
- Public

Flippin Middle School

- Grades: 05-08
- Public

Flippin High School

- Grades: 09-12

...

## History

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 6/17/2026 Source: Northwest Arkansas MLS | Price Reduction | $119,900 -7.7% | |
| 5/27/2026 Source: Northwest Arkansas MLS | Added to Database | May 27, 2026 | |

 Data based on information obtained from Northwest Arkansas Board of REALTORS® MLS for the period 2026 through 10/29/2026 10:27 PM PST. IDX information is provided exclusively for consumers’ personal, non-commercial use, that it may not be used for any purpose other than to identify prospective properties consumers may be interested in purchasing, and that the data is deemed reliable but is not guaranteed accurate by Northwest Arkansas Board of REALTORS® MLS.</content>
</result>

<result id="4">
<title>910 Mc 7097 Flippin, AR 72634 | MLS 1348447</title>
<url>https://www.district3.com/property-search/detail/122/1348447/910-mc-7097-flippin-ar-72634/</url>
<content>910 Mc 7097 Flippin, AR 72634 | MLS 1348447

 910 Mc 7097 Flippin, AR 72634 

 

 

 

 

 

 Virtual Tour Show All 23 Photos 

 For more information on this listing, contact us at: (479) 366-0149 (+14793660149) 

 Active 

 $119,900 -7.7% 

# 910 Mc 7097 Flippin, AR 72634 

 Land Property Type 

 6 Acres 

 Marion County 

View All Property Details

 White River Retreat For Sale Enjoy the best of the Arkansas Ozarks on this nearly 7-acre retreat in Marion County, just one mile from the world-famous White River. Accessed by a well-maintained gravel road with a new driveway, this property is ready for immediate use. A dedicated RV pad includes 110/30/50-amp electric service, rural water, and sewer, making it easy to start enjoying the property right away. Additional improvements include two frost-free hydrants, private trails through the woods, and a large cleared building site with onsite septic and 200-amp electric service already in place. Fenced on two sides, this property offers privacy and seclusion while remaining only five minutes from Cotter, Walmart, restaurants, and other conveniences. Whether you're searching for a weekend camping retreat, a fishing getaway near the White River, or a future cabin or home site, this turn-key property is ready for your vision.

...

### Community Information 

 Address 910 Mc 7097, Flippin, AR 72634 County Marion City Flippin School District Flippin Subdivision Stafford Acres Zip Code 72634

...

## Price Change History

| Date | Old Price | New Price | Percent Change |
| --- | --- | --- | --- |
| 6/17/2026 | $129,900 | $119,900 | -7.7% |</content>
</result>

<result id="5">
<title>910  Mc 7097 , Flippin, AR | MLS# 1348447 | G4 Real Estate</title>
<url>https://guiding4realestate.com/ar-real-estate/flippin/910-mc-7097-mls-1348447</url>
<content>910 Mc 7097 , Flippin, AR | MLS# 1348447 | G4 Real Estate

## Lot/Land for Sale: 910 Mc 7097, Flippin, AR 72634 

mls #1348447 $119,900

$119,900

 910 Mc 7097, Flippin, AR 72634 

mls #1348447 $119,900

Virtual Tour Floor Plans

Price:

$119,900 $10,000 - 06/17/2026

Type Lot/Land Lot Size 6.00 acres

City Flippin County Marion School District Flippin Subdivision Stafford Acres

MLS 1348447 Status Active DOM 167 days

Nearly 7 acres in Marion County, Arkansas, less than a mile from access to the famous White River. This private and peaceful property offers an ideal setup for camping, recreation, investment, or building your Ozarks getaway. Conveniently located near Highway 62 and only a quarter mile down a well-maintained gravel road, the property is just minutes from Cotter, Big Spring Park, and only five minutes from Walmart. Improvements already onsite include city water, septic, and 200 amp electric service. The RV pad features sewer, water, and 110/30/50 amp hookups, perfect for RVs or campers. Additional features include two frost-free hydrants, a brand-new driveway, trails throughout the property, fencing on two sides, and a large cleared private area with a prepared pad ready for your future home, cabin, or shop.

...

## Price History of 910 Mc 7097, Flippin, AR

| Date | Name | Price | Difference |
| --- | --- | --- | --- |
| 06/17/2026 | Price Adjustment | $119,900 | 7.70% |
| 05/22/2026 | Listing Price | $129,900 | N/A |</content>
</result>
---


### Turn 305 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [16471 US HWY 20-26 Hwy, Casper, WY 82604 - MLS# 20263876 - Coldwell Banker](https://www.coldwellbanker.com/wy/casper/16471-us-hwy-2026-hwy/lid-P00800000HF9BTCsjuqpfRTIYYfKkCqcgzLrnLC7)
2. [16471 Highway 20, Casper, WY 82604 | MLS #20263876](https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/)
3. [16471 US HWY 20-26 Hwy, Casper, 82604](https://www.forefrontrealtors.com/property/20263876/)
4. [16471 Us Highway 20 Hwy #26, Casper, WY 82604 | MLS #20263876 | Zillow](https://www.zillow.com/homedetails/16471-Us-Highway-20-Hwy-26-Casper-WY-82604/464318203_zpid/)
5. [16471 Us Hwy 20-26, Casper, WY 82604 | MLS 20263876 | Listing Information | Berkshire Hathaway HomeServices Preferred Real Estate Group | Berkshire Hathaway HomeServices Preferred Real Estate Group](https://global.bhhs.com/homes-for-sale/16471-Us-Hwy-20-26-Casper-WY-82604-436791482)

Synthesis:
Yes. MLS 20263876 for 16471 Highway 20, Casper, WY 82604 is active as of November 5, 2026, listed at $240,000. It is a 40-acre, fully fenced rural property with power, water, septic, RV hookups, a shooting range, gate, and garage/shed. [1][2]

Highlights:
<result id="1">
<title>16471 US HWY 20-26 Hwy, Casper, WY 82604 - MLS# 20263876 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/wy/casper/16471-us-hwy-2026-hwy/lid-P00800000HF9BTCsjuqpfRTIYYfKkCqcgzLrnLC7</url>
<content>16471 US HWY 20-26 Hwy, Casper, WY 82604 - MLS# 20263876 - Coldwell Banker

 Local Realty Service Provided By: Coldwell Banker Preferred Realty, Inc.

See 19 photos

16471 US HWY 20-26 Hwy, 

Casper, WY 82604

# $240,000

# 1

Bed

Bath

Sq Ft

# Single Family

Active

Listed by

Taylor Thornton

Real Estate Leaders

307-337-2010

Last updated:

November 5, 2026, 04:08 PM

MLS#

20263876

WY WYMLS

# Home Facts

Single Family

# 1 Bedroom

Subdivision & Development:

NO SUBDIVISION

# Price Summary

240,000

MLS #:

20263876

Last Updated:

November 5, 2026, 04:08 PM

Added:

3 month(s) ago

# Bedrooms

Total Bedrooms:

# 1

foundation

# Structure

Architectural Style:

Cottage

# Lot

Lot Size (Sq. Ft):

1,742,400

# Finances & Disclosures

Price:

$240,000</content>
</result>

<result id="2">
<title>16471 Highway 20, Casper, WY 82604 | MLS #20263876</title>
<url>https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/</url>
<content>16471 Highway 20, Casper, WY 82604 | MLS #20263876

16471 Highway 20

19 Photos 1/19

Active

$240,000

Est: $1,306/mo Get pre-approved

1 bed

# 16471 Highway 20, Casper, WY 82604

View listing location on map

home_work Single Family Property Type

resize 40 acres Lot Size

## Description

Welcome to this exceptional 40-acre, fully fenced property offering unmatched privacy and functionality. Only 12 miles out of town! This land is already set up with 200 amp power, electricity, a water holding tank, a pressure water system, and a septic system featuring three sewer hook-ups—an ideal setup for multiple RVs or future building opportunities. Additional power convenience includes a 50-amp RV hook-up along with three 30-amp hook-ups. Enjoy your own private 300-yard shooting range, surrounded... Welcome to this exceptional 40-acre, fully fenced property offering unmatched privacy and functionality. Only 12 miles out of town! This land is already set up with 200 amp power, electricity, a water holding tank, a pressure water system, and a septic system featuring three sewer hook-ups—an ideal setup for multiple RVs or future building opportunities. Additional power convenience includes a 50-amp RV hook-up along with three 30-amp hook-ups. Enjoy your own private 300-yard shooting range, surrounded by open space, and newly growing trees adding future shade and beauty across the acreage. An automatic gated entrance provides secure access, while the on-site garage/shed and workshop deliver great storage and workspace options. A sprinkler system is also installed for added convenience. Whether you're looking for a recreational retreat, a place to build your dream home, or a well-equipped off-grid setup, this property offers endless opportunity and turnkey amenities rarely found in a rural acreage this size. Call Taylor Thornton with Real Estate Leaders at (307)-267-3576 to schedule your tour today!

83 days on Market

- Listed by: Taylor Thornton • Real Estate Leaders

Last updated: 08/06/2026 10:46 AM • Source: WYOMINGMLS, MLS#: 20263876

## Location

Listing Courtesy of Real Estate Leaders

30 year fixed, 7.03% Interest

Principal and Interest

Property Taxes

$25

HOA Dues

### Property Details

- Taxes: $298 / year
- MLS Type: Residential / Single Family
- County: Natrona County
- Style: Cottage
- Garage Parking Features: None
- Subdivision: NO SUBDIVISION
- Zoning: RURAL RESIDENT

### Building Information

- Lot Size: 40.00 AC / 1,742,400 SF

### Summary

Location and General Information

- Geo Latitude: 42.926832
- Geo Longitude: -106.613517

- Geo Quality: 0.95
- Geo Zoom Level: 18.0
- Geo Address Line: 16471 Us Highway 20-26
- Geo Primary City: Casper
- Geo Subdivision: WY
- Geo Postal Code: 82604
- Geo Match Code: 0.0
- Geo Matched Method: 0.0

...

- Flood Insurance: N

## Property History for 16471 Highway 20

| Date | Event & Source | Price | Appreciation |
| --- | --- | --- | --- |
| Aug 2, 2026 | Listed (Active) WYOMINGMLS #20263876 | $240,000 | — |
| Jul 13, 2026 | Withdrawn WYOMINGMLS #20256086 | — | — |
| Mar 10, 2026 | Price Change WYOMINGMLS #20256086 | $240,000 | — |
| Oct 16, 2025 | Price Change WYOMINGMLS #20256086 | $260,000 | — |
| Oct 16, 2025 | Listed (Active) WYOMINGMLS #20256086 | $240,000 | — |

| Date | Event & Source | Price |
| --- | --- | --- |
| 08/02/2026 | Listed (Active) WYOMINGMLS #20263876 | $240,000 |
| 07/13/2026 | Withdrawn WYOMINGMLS #20256086 | — |
| 03/10/2026 | Price Change WYOMINGMLS #20256086 | $240,000 |
| 10/16/2025 | Price Change WYOMINGMLS #20256086 | $260,000 |
| 10/16/2025 | Listed (Active) WYOMINGMLS #20256086 | $240,000 |

...

## More information about 16471 Highway 20, Casper, WY 82604

16471 Highway 20 is a single family home for sale in Casper, WY 82604. This property was listed for sale on August 3, 2026 by Real Estate Leaders, it's currently listed at $240,000. This listing's school district is Natrona County School District #1. Nearby schools include Poison Spider Elementary </content>
</result>

<result id="3">
<title>16471 US HWY 20-26 Hwy, Casper, 82604</title>
<url>https://www.forefrontrealtors.com/property/20263876/</url>
<content>16471 US HWY 20-26 Hwy, Casper, 82604

(307) 224-1523

# 16471 US HWY 20-26 Hwy, Casper, WY 82604

: $240,000
: 1
BD

 

## Show Photos

List Price

$240,000

Status

ACTIVE

MLS#

20263876

Days on Market

105

Bedrooms

1

Acres

40

Subdivision

No Subdivision

 (307) 224-1523 

### Property Description

Welcome to this exceptional 40-acre, fully fenced property offering unmatched privacy and functionality. Only 12 miles out of town! This land is already set up with 200 amp power, electricity, a water holding tank, a pressure water system, and a septic system featuring three sewer hook-upsâan ideal setup for multiple RVs or future building opportunities. Additional power convenience includes a 50-amp RV hook-up along with three 30-amp hook-ups. Enjoy your own private 300-yard shooting range, surrounded by open space, and newly growing trees adding future shade and beauty across the acreage. An automatic gated entrance provides secure access, while the on-site garage/shed and workshop deliver great storage and workspace options. A sprinkler system is also installed for added convenience. Whether you're looking for a recreational retreat, a place to build your dream home, or a well-equipped off-grid setup, this property offers endless opportunity and turnkey amenities rarely found in a rural acreage this size. Call Taylor Thornton with Real Estate Leaders at (307)-267-3576 to schedule your tour today!

...

### Additional Information

Tax Year

2025

Style

Cottage

Roof

Asphalt/Fiberglass

Exterior

Wood Siding

Foundation

Concrete

Fencing

Wire

Basement

None

Garage Type

None

Garage Spaces

None

...

1,742,400</content>
</result>

<result id="4">
<title>16471 Us Highway 20 Hwy #26, Casper, WY 82604 | MLS #20263876 | Zillow</title>
<url>https://www.zillow.com/homedetails/16471-Us-Highway-20-Hwy-26-Casper-WY-82604/464318203_zpid/</url>
<content>16471 Us Highway 20 Hwy #26, Casper, WY 82604 | MLS #20263876 | Zillow

# 16471 Us Highway 20 Hwy #26, Casper, WY 82604

1 beds

0 baths

-- sqft

Est.:

$1,574/mo

Single Family Residence Built in ---- 40 Acres Lot $-- Zestimate ® $--/sqft $-- HOA

## What's special

Surrounded by open space Automatic gated entrance Fully fenced property

Welcome to this exceptional 40-acre, fully fenced property offering unmatched privacy and functionality. Only 12 miles out of town! This land is already set up with 200 amp power, electricity, a water holding tank, a pressure water system, and a septic system featuring three sewer hook-ups—an ideal setup for multiple RVs or future building opportunities. Additional power convenience includes a 50-amp RV hook-up along with three 30-amp hook-ups. Enjoy your own private 300-yard shooting range, surrounded by open space, and newly growing trees adding future shade and beauty across the acreage. An automatic gated entrance provides secure access, while the on-site garage/shed and workshop deliver great storage and workspace options. A sprinkler system is also installed for added convenience. Whether you're looking for a recreational retreat, a place to build your dream home, or a well-equipped off-grid setup, this property offers endless opportunity and turnkey amenities rarely found in a rural acreage this size. Call Taylor Thornton with Real Estate Leaders at (307)-267-3576 to schedule your tour today!

94 days
: on Zillow
1,682
: views
164
: saves

...

$1,547
- Mortgage insurance

...

- Property taxes

...

- Home</content>
</result>

<result id="5">
<title>16471 Us Hwy 20-26, Casper, WY 82604 | MLS 20263876 | Listing Information | Berkshire Hathaway HomeServices Preferred Real Estate Group | Berkshire Hathaway HomeServices Preferred Real Estate Group</title>
<url>https://global.bhhs.com/homes-for-sale/16471-Us-Hwy-20-26-Casper-WY-82604-436791482</url>
<content>FOR SALE $ 240,000 

# 16471 Us Hwy 20-26 Casper, WY 82604 

 Single Family Residential

 1 bed 

 40 Acres Lot 

 

See All 19 Photos

 Courtesy: Real Estate Leaders 

#### Description for 16471 Us Hwy 20-26 Casper, WY 82604 

Welcome to this exceptional 40-acre, fully fenced property offering unmatched privacy and functionality. Only 12 miles out of town! This land is already set up with 200 amp power, electricity, a water holding tank, a pressure water system, and a septic system featuring three sewer hook-ups - an ideal setup for multiple RVs or future building opportunities. Additional power convenience includes a 50-amp RV hook-up along with three 30-amp hook-ups. Enjoy your own private 300-yard shooting range, surrounded by open space, and newly growing trees adding future shade and beauty across the acreage. An automatic gated entrance provides secure access, while the on-site garage/shed and workshop deliver great storage and workspace options. A sprinkler system is also installed for added convenience. Whether you're looking for a recreational retreat, a place to build your dream home, or a well-equipped off-grid setup, this property offers endless opportunity and turnkey amenities rarely found in a rural acreage this size. Call Taylor Thornton with Real Estate Leaders at (307)-267-3576 to schedule your tour today!

#### Property Details 

 MLS# 20263876 Property Type Single Family, Cottage Bedrooms 1 County Natrona 

 Lot Size 40 Acres 

 Construction Wood Siding Sewer Holding Tank, Septic Tank 

 Development NO SUBDIVISION 

 Interior Features 

Flooring
: Laminate

Cooling
: Window Unit(s)

Heating
: . Baseboard.

Additional Interior Features
: Walk-In Closet(s)

 Exterior / Lot Features 

Parking
: No Garage.

Roof
: Asphalt

Lot View
: Mountain

Additional Exterior/Lot Features
: Barn, Shed(s).

 Financial Considerations 

 Tax Amount $298</content>
</result>
---


### Turn 306 (Function)
[tool_response]
# Content from https://www.hudhomestore.gov/searchresult?citystate=Tennessee

Page image: https://res.cloudinary.com/yardi/image/upload/q_auto,f_auto,c_limit,w_576/hhs/themes/hudhomestore/images/hud-logo.png

HUD Homes for Sale | Search HUD Homes Listings

# Properties Listed 

U.S. Department of Housing and Urban Development

451 7th Street S.W., Washington, DC 20410

Telephone: (800) CALL-FHA (225-5342) (8002255342) TTY: (202) 708-1455 (2027081455)

### Turn 307 (Assistant)
[tool_request: Grep]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- pattern: Alton|1640
[tool_request: GetDynamicTools]
- namespace: user-slack
- toolName: slack_send_message

### Turn 308 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
  277:              <Link href="https://www.coldwellbanker.com/mo/alton/1640-county-road-203/lid-P00800000HByR4QfFsuAY3EYPlw6f8hVr2bnrrmq">
  278:                1640 CR 203, Alton MO
  285:              "Foreclosure, as-is. No HOA. Site-built, poured foundation. Alton is the town clock. CB 5 Nov $89.5k (some portals still $99k).",
  434:          still Active. Valley Head stays on the board while Contingent. Alton
</workspace_result>

### Turn 309 (Function)
[tool_response]
{"tool":"slack_send_message","description":"Sends a message to a Slack channel or user. To DM a user, use their user_id as channel_id. If the user wants to send a message to themselves, the current logged in user's user_id is U01DB4S6MGF. Return the message link to the user. Message uses standard markdown (**bold**, _italic_, `code`, ~~strikethrough~~, >blockquotes, lists, links, code blocks, tables, headers). Limited to 5000 chars per text element. Tables use standard Markdown syntax with `|` as column delimiters. Do NOT escape the structural `|` characters that form the table borders and column separators. Only escape `|` as `\\|` when a literal pipe character appears inside a cell value. Code blocks can include a language specifier (e.g. ```python, ```js, ```bash) for syntax highlighting and copy functionality. Do not include sensitive info in link query params. Cannot post to externally shared (Slack Connect) channels. Thread replies: set thread_ts to parent message timestamp, reply_broadcast=true to also post to channel. Link previews: when your message contains links from apps installed in the workspace (e.g. GitHub, Jira, Figma), set unfurl_app_links=true to enable rich link previews for those URLs. Use slack_search_channels to find channel IDs, slack_search_users to find user IDs. If user has not reviewed the message, use slack_send_message_draft instead.","inputSchema":{"type":"object","properties":{"channel_id":{"type":"string","description":"Search all channels"},"message":{"type":"string","description":"Add a message"},"thread_ts":{"type":"string","description":"Provide another message's ts value to make this message a reply"},"reply_broadcast":{"type":"boolean","description":"Also send to conversation"},"draft_id":{"type":"string","description":"ID of the draft to delete after sending"},"unfurl_app_links":{"type":"boolean","description":"Set to true to enable link previews from installed apps (e.g. GitHub, Jira) in the message"}},"required":["channel_id","message"]}}
