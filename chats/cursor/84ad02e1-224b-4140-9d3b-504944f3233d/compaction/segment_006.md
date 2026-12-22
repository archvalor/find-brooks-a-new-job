# HISTORICAL -- DO NOT EDIT
# Record of compaction segment 006 (detail=verbose) from this same task.
# Use read_file or grep to look up details, but do not modify.

## Segment metadata
- Index: 006
- Turn count: 160
- Timestamp: 2026-11-24T02:39:15Z

## Turn statistics

- Turns: 160 (Assistant=40, Function=109, Human=10, System=1)
- Tools used: CallDynamicTool (56), StrReplace (19), Read (18), Grep (6), GetDynamicTools (4), Glob (3), Write (3)
- Unique target files (17): C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\cheaper-build-methods.canvas.tsx, C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-basement-only.canvas.tsx, C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-on-the-lot.canvas.tsx, C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx, C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\modular-basement-listings.canvas.tsx, ... and 12 more
- Tool errors: 3
- Verbose-render size estimate: 793,680 B
- Last assistant response excerpt: "r / prefab / not a double-wide. Clickable primary listing links. Spencer ping only if 706 Topside falls below $119k. Post only new or price-changed lines, or one all-clear line. | | Resolved settings | Slack `#propertysearch`. Schedule 9:00 AM daily. | | To finish in editor | Turn off or retarget th"


## Summary (curated by compaction step)

Summary:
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

Today's date: Monday Nov 23, 2026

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
- composer-2.5-fast
- cursor-grok-4.6-high
- gemini-4-carbon-medium
- gemini-4-neon-high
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
<timestamp>Monday, Nov 23, 2026, 8:29 PM (UTC-5)</timestamp>
<user_query>
refresh house and land listings
</user_query>

### Turn 3 (Human)
<conversation_summary>
This session is being continued from a previous conversation that ran out of context. The summary below covers the earlier portion of the conversation.

<summary>
1. Primary Request and Intent: Brooks uses the local “find brooks a new job” project at `C:\Users\Arch Valor\Desktop\find-brooks-a-new-job` (not a git remote) for full-time income via an owned business, not a side hustle and not another corporate IT W-2. Notes live in `conversation.md` and `intake.md`; read those before advising and update them when he shares facts. Redacted money only. Stay at Red Hat through 1 Oct 2028 unless a business already replaces bills. Do not spend emergency $35k or retirement. This thread is the land / RV+rental housing hunt (housing + rental offset ~$10k–$25k net), not the ~$152k business.

Land-hunt locks: vacant OK if utilities in (vacant with no house is a **full option**); vacant preferred **~$100k**; hunt ceiling **~$300k**; **city/utility electric on the lot** (meter in; “at the road” is a gap); **RV pedestal is NOT required** (50/30-amp is a plus); septic tank installed (lagoon or **holding tank** = flag, keep on board, not perc); water later; **Active or Contingent** (Contingent stays; drop Sold/Pending/Expired/Withdrawn); **>1 acre** (1.00 fails); no HOA/POA; **CC&Rs/deed restrictions with no association are out** until docs clearly allow live-in RV + guest RV + STR; ~30 min of a city/large town (**Livingston-size still a soft pass**); zoning = live-in RV + guest RV + STR tiny house/casita (not LTR). Snow optional; taxed states in; **Alaska hard no**; **Texas hard no**. **Map: all remaining US states, equal weight — no TN/AR/MO/KY/NC/GA priority belt**. Place cells must be the **one listing**, not a city/zip index. When Brooks says **refresh** on land / house+RV: re-fetch primary MLS the same day; every **Dropped this pull** address must be a clickable listing link.

House-on-the-lot (locked 17 Nov 2026 night, then user asked 23 Nov to refresh **house and land** together, which overrides “only this search”): site-built house/cabin already on lot; Brooks would live in the house; no mobile/MH/shop-only; RV hookup need not exist but zoning must allow adding one; septic in **or** city sewer; **inside 30 minutes of a metro of ~100,000+**; rank basement higher; low sqft OK if site-built; cash ~$300k; AK/TX out. Watch: `house-on-the-lot-watch.md`. Canvas: `canvases/house-on-the-lot.canvas.tsx`.

Slack (locked 16 Nov 2026): land/house posts to SaylorFamily **`#propertysearch`** (`C0CJ447LJG6`). Spencer ping if **706 Topside Dr, Spencer TN** drops **below $119,000**. Chat cannot edit saved automations; v2/v3 still targeted `#b2houselistings` unless Brooks retargets.

Other recent asks in this continued thread: TN nearer-major-city scan; MO nearer-major-city scan; link the TN listing near Fall Creek Falls with two RV hookups (706 Topside Dr, Spencer); investigate browser `ERR_CONNECTION_REFUSED` on `http://127.0.0.1:8770/ranch-model.html`; **latest: “refresh house and land listings” (23 Nov 2026 evening ET)**.

2. Key Technical Concepts: Cursor Canvas (`cursor/canvas`); Slack MCP `user-slack`; WebSearch/WebFetch; Compass 406 vs primary broker; HUD HomeStore public vs login; REO vs auction; Combo 50/30 RV pedestal ~$1.2k–$3k; ranch-model local Node serve on port 8770 (`node _serve-model.js`); Windows process kill exit `1073807364`.

3. Files and Code Sections:
- `conversation.md` / `intake.md` / `land-utilities-watch.md` / `house-on-the-lot-watch.md` — hunt locks and watchlists. 23 Nov refresh started: Gainesville cut to $40k; Valley Head Sold 20 Nov; Paris Pending; Spencer still $119k; St. Joseph house still $189.9k; new vacant Philpott VA $59.9k and Ethel Jacksonville $100k. `intake.md` Last updated still **2026-11-18** (new-home design) — StrReplace for 23 Nov **failed**.
- Canvases: `land-utilities-100k.canvas.tsx` (Gainesville $40k, date 23 Nov); `house-rv-250k.canvas.tsx` (Valley Head/Paris moved to Dropped; Sims + Casper remain as houses); `house-on-the-lot.canvas.tsx` (St. Joseph still board, date 23 Nov); also `tn-major-city-land.canvas.tsx`, `mo-major-city-land.canvas.tsx`.
- Spencer listing: https://www.soldbyfarley.com/property/243934/ — Fall Creek Falls, two RV hookups, Active $119k.
- Ranch model: `ranch-model.html` exists; `_serve-model.js` **gone**; last 8770 server ended 20 Nov; nothing listening on 8770.

4. Errors and Fixes: Compass 406; Clarkson RE/MAX URL degenerated to a zip/area index — use `https://bluegrassteam.com/property/94-1720108-1330-River-Rd-Clarkson-KY-42726/` for MLS **1720108** (not adjacent **1720104**); Flippin midstates URL 404 — use `https://cherylshook.remaxarkansas.com/realestate/details/118083678/910-mc-7097-flippin-ar-72634`; Corvin deselms 500 this pull; KS USDA still syndicates Active $50k; HUD JS-empty; ranch 8770 refused because server not running.

5. Problem Solving: 23 Nov live re-fetch (partial): Gainesville CB **Active $40,000** updated 23 Nov 4:00 PM (was $55k); Silva Active $54.9k; Lee Hollow Active $73k + ROFR; Spencer Active $119k; Jama Active $154.9k; Silva/Bybee/Jamestown/Standing Rock/Casper/San Acacia/Springwater/Joplin $195k/Springfield MO $239k/Sims $79k still Active; KS USDA Active $50k; Valley Head **Sold 20 Nov $200k**; Paris shop **Pending**; St. Joseph Showcase still For Sale $189,900 updated 23 Nov 7:15 PM. New vacant: 16077 Philpott Rd Alton VA $59.9k (MH off before close); 16845 Ethel Rd Jacksonville $100k (wetlands dirt). King Hill St. Joseph $99.9k bungalow — wastewater not confirmed. Pleasant Ave St. Joseph under contract. Capon Woods WV likely HOA; Judsonia 0.918 ac fail; Hendricks 1.00 ac fail. Slack `#propertysearch` **not posted yet** for 23 Nov.

6. All User Messages:
- (prior session, compacted) land hunt through Slack `#propertysearch` test, TN nearer-city, MO nearer-city, Spencer Fall Creek Falls link, ranch-model 8770 error, then:
- “Are there any other listings in Tennesee that are closer to major cites with similar parameters to what I am looking for?”
- “run the same search near major cities in missouri”
- “there was a tennesee listing recently that was near falls * park in tennesee that had two rv hook ups. Can you link that listing to me?”
- “Browser error to investigate: URL: http://127.0.0.1:8770/ranch-model.html … ERR_CONNECTION_REFUSED”
- “refresh house and land listings”

7. Pending Tasks:
- Finish 23 Nov refresh: Slack post to `#propertysearch` (`C0CJ447LJG6`); fix `intake.md` last-updated; add Philpott/Ethel to land canvas ranked table if not fully in; confirm remaining watchlist rows not fully re-fetched this pull (Corvin, Clarksville River Rd, Donelson, Gragg, De Soto, Harriman, Alton syndication).
- Spencer still $119k — no ping.
- Retarget daily automation from `#b2houselistings` to `#propertysearch` (Brooks must save).
- King Hill St. Joseph: verify septic vs sewer before adding to house-on-the-lot board.

8. Current Work: Mid-stream **23 Nov 2026 evening ET house+land refresh**. Watch files and canvases partially updated. Conversation.md 23 Nov paragraph written. Intake Last updated StrReplace **failed** (file still 2026-11-18). Slack not sent. Last attempted intake replace:

```
Last updated: 2026-11-18 (new-home design interview opened; listing locks unchanged)
```

intended new: `Last updated: 2026-11-23 (house + land refresh)`.

9. Optional Next Step: Complete the 23 Nov refresh the user asked for: (1) `slack_send_message` to `C0CJ447LJG6` with same-day pull — Gainesville $40k cut, Valley Head Sold, Paris Pending, Spencer still $119k, St. Joseph house still $189.9k, new Philpott VA and Ethel Jacksonville links; (2) fix `intake.md` last-updated; (3) finish remaining canvas/watch consistency. Quote of latest request: “refresh house and land listings”.
</summary>

Full verbatim rollouts of previous segments are available at C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts\84ad02e1-224b-4140-9d3b-504944f3233d\compaction/segment_*.md.  See C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts\84ad02e1-224b-4140-9d3b-504944f3233d\compaction/INDEX.md for a table of contents.  Use read_file or grep to recover specific details (exact code, file paths, tool outputs) if this summary is insufficient.  Do NOT modify these files.
</conversation_summary>
Continue the conversation from where it left off without asking the user any further questions. Resume directly - do not acknowledge the summary, do not recap what was happening, do not preface with "I'll continue" or similar. Pick up the last task as if the break never happened.

### Turn 4 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- old_string: Last updated: 2026-11-18 (new-home design interview opened; listing locks unchanged)
- new_string: Last updated: 2026-11-23 (house + land listing refresh)
[tool_request: Grep]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- pattern: rowTone=\{\[
- glob: *.tsx
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- offset: 248
- limit: 30

### Turn 5 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md has been updated.

### Turn 6 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
  70:          rowTone={[
  261:          rowTone={["info", "warning", "neutral", "warning"]}
  301:          rowTone={[
</workspace_result>

### Turn 7 (Function)
[tool_response]
... 247 lines not shown ...
            "RV",
            "Gap",
   250|          ]}
          columnAlign={[
            "right",
            "left",
            "right",
            "right",
            "left",
            "left",
            "left",
            "left",
   260|          ]}
          rowTone={["info", "warning", "neutral", "warning"]}
          rows={[
            [
              "1",
              <Link href="https://searcy.remaxarkansas.com/realestate/details/133959721/660-barber-road-sims-ar-71969">
                660 Barber Rd, Sims AR
              </Link>,
              "$79,000",
              "1.15",
   270|              "2022 tiny home, 312 sqft",
              "None (crawl). Storm shelter on site.",
              "RV hookup stated; amp not in MLS",
              "Not a mobile home. No HOA. New septic. Mount Ida ~15 min. Still Active.",
            ],
            [
              "2",
              <Link href="https://www.coldwellbanker.com/wy/casper/16471-us-hwy-2026-hwy/lid-P00800000HF9BTCsjuqpfRTIYYfKkCqcgzLrnLC7">
... 161 lines not shown ...

### Turn 8 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:           rowTone={["info", "warning", "neutral", "warning"]}
- new_string:           rowTone={["info", "neutral"]}
[tool_request: CallDynamicTool]
- arguments: {"channel_id":"C0CJ447LJG6","message":"*Land + house refresh — 23 Nov 2026, evening ET*\nUS minus AK/TX. Vacant preferred ~$100k, ceiling ~$300k. Electric on the lot, septic in, >1 acre, no HOA. Active or Contingent.\n\n*Changed this pull*\n• <https://www.coldwellbanker.com/mo/gainesville/291-county-road-804/lid-P00800000HAZ8V6q7QHF8KqL0t3iEU4nT3BZdC5p|291 CR 804, Gainesville MO> — cut to *$40,000* (was $55k). Still Active. Electric, septic, well, RV pad.\n• <https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989|519 Carmichael Rd, Valley Head AL> — *Sold* 20 Nov for $200k. *Out.*\n• <https://www.thfre.com/property/136895/|8907 Hwy 218 Byp, Paris TN> — shop + 50-amp *Pending*. *Out.*\n\n*New vacant (under-cap)*\n• <https://usdaproperties.com/property/va/24520/5949204708/|16077 Philpott Rd, Alton VA> — $59.9k, 6.78 ac, well + septic + underground electric. MH comes off before close.\n• <https://jhatin.floridanetworkrealty.com/realestate/details/100761052/16845-ethel-road-jacksonville-fl-32218|16845 Ethel Rd, Jacksonville FL> — $100k, 2.75 ac, septic + electric. Wetlands fill to verify.\n\n*House-on-the-lot (100k metro / 30 min)*\n• <https://showcase.realestatedigital.com/property-details/10801-sw-bluff-rd-saint-joseph-mo-64504-290000542375?l=439802598|10801 SW Bluff Rd, St. Joseph MO> — still Active *$189,900*. 1912 farmhouse, unfinished basement, 2.45 ac, septic.\n\n*Spencer watch* — <https://www.soldbyfarley.com/property/243934/|706 Topside Dr> still Active *$119k*. No price-drop ping."}
- mcpDetails: {"description":"Post 23 Nov house and land refresh to #propertysearch"}
- namespace: user-slack
- toolName: slack_send_message

### Turn 9 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 10 (Function)
[tool_response]
{"message_link":"https:\/\/saylorfamily-group.slack.com\/archives\/C0CJ447LJG6\/p1795483888114409","message_context":{"message_ts":"1795483888.114409","channel_id":"C0CJ447LJG6"}}

### Turn 11 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: Live-pull test 16 Nov: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848380530519
- new_string: Live-pull test 16 Nov: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848380530519
Refresh 23 Nov: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1795483888114409

### Turn 12 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 13 (Assistant)
Same-day refresh is done. Posted to `#propertysearch`:

https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1795483888114409

**Changed this pull**
- [291 CR 804, Gainesville MO](https://www.coldwellbanker.com/mo/gainesville/291-county-road-804/lid-P00800000HAZ8V6q7QHF8KqL0t3iEU4nT3BZdC5p) cut to **$40,000** (was $55k). Still Active. Electric, septic, well, RV pad.
- [519 Carmichael Rd, Valley Head AL](https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989) **Sold 20 Nov** for $200k. Off the board.
- [8907 Hwy 218 Byp, Paris TN](https://www.thfre.com/property/136895/) (shop + 50-amp) is **Pending**. Off.

**New vacant under the ~$100k preference**
- [16077 Philpott Rd, Alton VA](https://usdaproperties.com/property/va/24520/5949204708/) — $59.9k, 6.78 acres, well + septic + underground electric. Mobile home comes off before close.
- [16845 Ethel Rd, Jacksonville FL](https://jhatin.floridanetworkrealty.com/realestate/details/100761052/16845-ethel-road-jacksonville-fl-32218) — $100k, 2.75 acres, septic + electric. Wetlands fill to verify.

**House already on the lot (100k metro / 30 min)**
- [10801 SW Bluff Rd, St. Joseph MO](https://showcase.realestatedigital.com/property-details/10801-sw-bluff-rd-saint-joseph-mo-64504-290000542375?l=439802598) is still Active at **$189,900**. Unfinished basement, 2.45 acres, septic.

**Spencer watch:** [706 Topside](https://www.soldbyfarley.com/property/243934/) is still Active at **$119k**. No ping.

Still Active from the old board: Clarkson KY $40k, Silva $54.9k, Lee Hollow $73k (ROFR), Jama Way $154.9k, Sims AR $79k, Casper $240k.

### Turn 14 (Human)
<timestamp>Monday, Nov 23, 2026, 8:56 PM (UTC-5)</timestamp>
<user_query>
show just the listings with given paramaters but also include a basement
</user_query>

### Turn 15 (Assistant)
I’ll pull the hunt locks and the current house/land boards, then show only listings that already match those parameters and have a basement.
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\house-on-the-lot-watch.md
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- limit: 80
[tool_request: Grep]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job
- pattern: basement|Basement
- glob: *.{md,tsx}
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\.cursor\skills\toyota-crown\SKILL.md
- limit: 5

### Turn 16 (Function)
[tool_response]
# House already on the lot

Chat: land hunt, this thread. Say **refresh** to re-hit this board only. Do not refresh vacant land or the older house+RV board unless Brooks asks. Re-fetch primary pages the same day before recommending.

Last live check: **23 Nov 2026, evening ET**. Slack `#propertysearch`.

## Locked filters

- **Active or Contingent.** Drop Sold, Pending, Expired, Withdrawn, Under Contract.
    10|- A **site-built house or cabin** is already on the lot. Brooks would live in it. No mobile, manufactured, park model, or shop-only. **Low square footage is in**, including a tiny home on a foundation or crawl space.
- An RV hookup **does not have to exist**. Zoning must allow a hookup to be added for a guest or for Brooks’s RV. Short-term rental is optional.
- **More than 1 acre** (1.00 acre fails).
- **City/utility meter on the lot.** “At the road” or off-grid is a gap.
- Wastewater: **septic tank already in**, or the house **already on city sewer**. A holding tank stays, flagged. Perc-only is a gap.
- Water can wait.
- **No HOA / POA.**
- **Inside 30 minutes of a metro of about 100,000 or more** (locked 17 Nov 2026, 11:06 PM). Past that clock, drop it. Casper, Fort Payne, Harrison, Newport, and Winfield do not qualify on their own. Rank a **basement** higher. No basement can stay.
- Snow optional. Cash ceiling **~$300k**.
- **Map:** every US state except **Alaska** and **Texas**, equal weight.
    20|- Foreclosure / REO / auction still gets a scan when this board is refreshed. Same lot locks.

## On the board

| Address | MLS | Status this check | Why it stays | Primary URL |
| --- | --- | --- | --- | --- |
| 10801 SW Bluff Rd, St. Joseph MO | Heartland 2643782 | Active **$189,900** · Showcase updated 23 Nov 2026, 7:15 PM | 1912 farmhouse · 817 sq ft · **unfinished basement** · 2.45 ac · septic · heat pump · no HOA. St. Joseph metro ~120,000. RV zoning not on the page. | https://showcase.realestatedigital.com/property-details/10801-sw-bluff-rd-saint-joseph-mo-64504-290000542375?l=439802598 |

## Dropped this pull

    30|First-board houses, now off because the town is not a 100,000-person metro inside 30 minutes:

| Address | Why | Primary URL |
| --- | --- | --- |
| 4420 Co Rd 36, Winfield AL | Partial basement, but Winfield is not a 100,000-person metro. Birmingham is past 30 minutes. | https://www.jasonwill.com/homes/4420-Co-Rd-36/Winfield/AL/35594/171849163/ |
| 519 Carmichael Rd, Valley Head AL | **Sold 20 Nov 2026** $200k. Clock was already out (Fort Payne too small). | https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989 |
| 9441 Hwy 169, Glennville GA | Statesboro is under 100,000. Savannah is past 30 minutes. | https://www.coldwellbankerhomes.com/ga/glennville/9441-hwy-169/pid_72360728/ |
| 438 Country Square Rd, Newport TN | Knoxville is about an hour from Cosby. | https://www.coldwellbanker.com/tn/newport/438-country-square-rd/lid-P00800000HDpmZxCE0yNFBxTkerxlrfnqiDM8E9I |
| 16471 US Hwy 20-26, Casper WY | Casper’s metro is under 100,000. | https://www.coldwellbanker.com/wy/casper/16471-us-hwy-2026-hwy/lid-P00800000HF9BTCsjuqpfRTIYYfKkCqcgzLrnLC7 |
| Cane Branch Rd, Western Grove AR | Harrison is too small. | https://www.chetshometeam.com/realestate/details/45169943/cane-branch-road-western-grove-ar-72685 |
    40|| 79 Blueberry Hill Rd, Campton KY | Winchester and Lexington are past 30 minutes. | https://global.bhhs.com/homes-for-sale/79-Blueberry-Hill-Rd-Road-Campton-KY-41301-439989325 |
| 383 AR 123 Loop, Pelsor AR | No 100,000-person metro inside 30 minutes. | https://trickeycotten.remax-midstates.com/realestate/details/53391364/383-ar-123-loop-pelsor-ar-72856 |
| 660 Barber Rd, Sims AR | Hot Springs is past 30 minutes. | https://www.remaxarkansas.com/realestate/details/133959721/660-barber-road-sims-ar-71969 |

Near-misses that also failed a lock:

| Address | Why | Primary URL |
| --- | --- | --- |
| 772 Goose Creek Rd, Seymour TN | Sold 2 Oct 2026. Would have been a Knoxville-clock basement. | https://www.compass.com/homedetails/772-Goose-Creek-Rd-Seymour-TN-37865/TNY0I_pid/ |
| 390 NE Ledford Rd, Cleveland TN | Under Contract 23 Oct. Crawl space, not a basement. Chattanooga clock is about 30 minutes. | https://www.intero.com/realestate/details/53180112/390-ne-ledford-road-cleveland-tn-37323 |
    50|| 1667 S County Road 150 E, Danville IN | Pending. Indianapolis clock would have passed. | https://www.redfin.com/IN/Danville/1667-S-County-Road-150-E-46122/home/82477798 |
| 189 Whitehall Dr, Clarksville TN | Full basement and city sewer, 0.23 acre. | https://www.apexrealtytn.com/real-estate/189-whitehall-dr-clarksville-tn-37042/3632129/206973552 |
| 2220 Jan Dr, Clarksville TN | 0.46 acre. | https://www.mullinsrealtygroup.com/homes/2220-Jan-Dr/Clarksville/TN/37043/181405691/ |
| 2109 Chochtimar Trail, Fort Wayne IN | Partial basement, 0.32 acre. | https://www.fortwaynerealestate.org/listing/202640144-2109-chochtimar-trail-fort-wayne-in-46808/ |
| 13720 Bass Rd, Fort Wayne IN | Manufactured home. | https://jmrealtyonline.com/listing/irmls/202645830/Fort-Wayne/13720-Bass-Road/ |
| 10849 Jim Cummings Hwy, Bradyville TN | Manufactured. Murfreesboro is close. | https://www.compass.com/homedetails/10849-Jim-Cummings-Hwy-Bradyville-TN-37026/1978337120147432361_lid/ |
| 934 Route 402, Hawley PA | Basement and 2.16 acres. Scranton is past 30 minutes. | https://www.zillow.com/homedetails/934-Route-402-Hawley-PA-18428/89382244_zpid/ |
| 0 Ruby Ridge Dr, Talking Rock GA | Basement. Atlanta is past 30 minutes. | http://www.upchurchrealty.com/for-sale/0-ruby-ridge-drive-talking-rock-ga-30175/id_1348921 |
| 8400 SE King Hill Rd, St. Joseph MO | 1930 bungalow $99.9k, 1.66 ac, unfinished basement, no HOA. St. Joseph clock would pass. Wastewater not on the USDA page (water “verify”). Do not treat as septic-in until the listing confirms tank or city sewer. | https://usdaproperties.com/property/mo/64504/7342428923/ |
| 4719 Pleasant Ave, St. Joseph MO | 4.02 ac ranch, septic. **Active under contract** 14 Nov — out. | https://urbancoolhomes.com/home/4719-pleasant-ave-st-joseph-mo-64503-60fb3ea2 |
    60|
## This pass

The new clock emptied the first board. Inside a 100,000-person metro, most basement houses that opened were under 1 acre. St. Joseph is the page that cleared acres, septic, power, no HOA, and a basement.


### Turn 17 (Function)
[tool_response]
# Intake

Round numbers. No account numbers, logins, or statements stored here.

Last updated: 2026-11-23 (house + land listing refresh)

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
... 129 lines not shown ...

### Turn 18 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
.\conversation.md
  117:**Two viable shapes:** (1) vacant land, no house, city electric + septic in, **~$100k** preferred, stretch to **~$300k**; (2) site-built house/cabin + city electric, **~$300k**. RV pedestal is a plus, not a must. No mobiles. Basement plus. House 16 Nov: Sims $79k; Casper $240k; Paris shop $209.9k. Harriman Pending (out). Valley Head Contingent **stays**. Alton MO 1640 CR 203 **Pending 16 Nov** (was Active REO $89.5k). Canvas: `canvases/house-rv-250k.canvas.tsx`.
  204:- 17 Nov 2026, 11:06 PM: Rank houses **closer to a major city, inside 30 minutes**, first, and rank a **basement** higher. Low square footage, including a tiny home, is acceptable. Still site-built. He locked a **metro of about 100,000 or more**. Past 30 minutes **drops**. A basement **ranks higher** and is not required. Casper does not count.
  205:- 17 Nov 2026, ~11:20 PM: Re-pulled against that clock. First board is off. One keep: [10801 SW Bluff Rd, St. Joseph MO](https://showcase.realestatedigital.com/property-details/10801-sw-bluff-rd-saint-joseph-mo-64504-290000542375?l=439802598), Active $189,900, unfinished basement, 2.45 acres. Metro about 120,000. Canvas updated. Not posted to Slack.
  208:- 23 Nov 2026: Asked for ways to build this floor plan cheaper than stick. Planning ranges, house only: modular with the basement about **$230k–$360k**; post-frame on a slab about **$210k–$320k**; HUD manufactured without the basement about **$150k–$230k**. Stick house contract stays about **$340k–$500k**. SIP, ICF, log, containers, and printed concrete do not clear $250k on this plan. Canvas: `canvases/cheaper-build-methods.canvas.tsx`. No method locked.
  209:- 20 Nov 2026, ~2:00 PM ET: Asked for listings similar to this ranch across the country. Eight Active pages opened the same day, all under the $300k cash ceiling, Alaska and Texas left out. Closest: [3515 Williston Rd, Walkertown NC](https://triadmls.com/properties/NC/Walkertown/27051/10207/3515-williston-road-walkertown-nc-27051/839021370), $245,000, 1,476 sq ft, half bath, walkout basement with a wood fire. Canvas: `canvases/similar-ranch-listings.canvas.tsx`. Not a lot lock. Not posted to Slack.
  213:- 20 Nov 2026: Fireplace centered on the master/living wall. Island and table removed. Fridge, stove, wall oven, and microwave are on the porch wall, with a window and a porch door. Model and plan updated. Sage fiber cement, charcoal roof, white double-hung windows and trim, stained-wood front door, red-brick chimney, stone fireplace surround. Light brown laminate on the whole main floor, no carpet. Dark green cabinets, white counters, gold accents, and an island added to the kitchen. Dark green accent walls in a few rooms, white everywhere else. Wood porch deck. About 8 inches of basement wall above grade. Model includes the king, closets, full bed, table, and shower.
  214:- 19 Nov 2026, afternoon: Finished area locked at **1,568 sq ft**. Basement is an unfinished shell. No band room is roughed in. Drawing updated in `ranch-schematic.html` and `canvases/ranch-schematic.canvas.tsx`.
  215:- 19 Nov 2026, afternoon: Wants finished area back around **1,500 sq ft**. An unfinished basement is acceptable if the space can be finished later. Recommendation given: keep the 1,568 sq ft main floor and leave the basement a dry shell.
  216:- 18 Nov 2026, ~5:15 PM ET: Plan revised. Basement is one finished room: theater on the west, band and mechanical on the east. Front door moved to the south wall of the kitchen. Screened porch moved to the north, opening into that kitchen. Stair stays on the east, on the right as you enter. Master closets moved into the bedroom. Master door is beside the fireplace. Finished total about **3,136 sq ft**. Same two files.
  217:- 18 Nov 2026, afternoon: Rounds 1–3 locked. $250k is **house only**. Couple. Master (king, two reach-in closets, custom tile shower) + spare (full bed). Hall half bath. Guests shower by walking through the master. Open great room, table for 4, screened rear porch 12×16 with firewood, 1-car attached carport, laundry in the mudroom. See-through wood fireplace on the master/living wall. Basement band room for the **quartet** plus a laptop table and a **full-size Murphy bed**. 8 ft ceilings. All-electric heat pump. Solar-ready plus a generator inlet. Fiber cement base, brick as an alternate. Zone 4. Finished total about **1,856 sq ft**. Schematic: `canvases/ranch-schematic.canvas.tsx`. Not a sealed permit set.

.\land-utilities-watch.md
  70:**Second viable shape**, same lot locks, plus a **site-built house/cabin**. Cash **~$300k**. RV hookups are a plus, not a must. **Mobile / manufactured homes are out.** **Basement is a nice-to-have**, not a must. Vacant land is not dropped for lacking a house — preferred ~$100k; stretch vacant under ~$300k still counts.

.\intake.md
  108:**House option:** cash **~$300k** (raised 10 Nov from ~$250k) if the lot already has a **site-built** house/cabin **and** city/utility electric on the lot. **RV pedestal is not required.** **No mobile / manufactured homes.** **Basement is a nice-to-have**, not a must. **Vacant land remains a co-equal option.** Combined board: `canvases/house-rv-250k.canvas.tsx`.
  116:- **17 Nov, 11:06 PM, locked:** A **major city** is a metro of about **100,000 or more**. A standalone city the size of Casper does not count. **More than 30 minutes from that metro drops the listing.** Rank a **basement** higher. A house with no basement can stay. **Low square footage is in**, including a tiny-home size, still site-built (not a trailer or manufactured home).
  118:First live pull **17 Nov 2026 night**, then re-ranked the same night. The 100,000-person / 30-minute clock dropped Winfield, Valley Head, Glennville, Newport, Casper, Western Grove, Campton, Pelsor, and Sims. One page still fits: **10801 SW Bluff Rd, St. Joseph MO**, Active $189,900, unfinished basement, 2.45 acres, septic. That metro is about 120,000. Seymour TN’s basement house sold 2 Oct. Clarksville and Fort Wayne basement houses that opened were under 1 acre.
  130:- Basement
  148:- Basement is **partly finished**: one usable room plus unfinished storage. The desk goes in that **basement office**.
  149:- **Main floor + finished basement together stay under 2,000 sq ft.** Unfinished basement is outside that count.
  168:- Basement room is a **band room first**. Office is a small table for a laptop and one monitor.
  188:- Basement is **one large finished room**. West side is a **home theater** with a screen on the west wall and space for a projector about 20 ft back. East side is the **band area and the mechanical equipment**. A dashed line marks the two sides. It is not a wall.
  189:- That finishes the whole 56 × 28 basement. Finished total is about **3,136 sq ft**. This replaces the earlier cap of main floor plus finished basement under 2,000, and it replaces the partly finished basement.
  191:- The basement **stair stays on the east**, on the right as you walk in the front door. Mudroom and carport stay on the east.
  199:19 Nov 2026, current plan: Finished area is the **1,568 sq ft** main floor. The basement is a **dry unfinished shell** of the same 56 × 28 footprint, with mechanical equipment, the chimney pier, and the stair. **No band room is roughed in**, and no basement rooms are framed. The open floor is space to finish later. This replaces the fully finished basement.
  204:- **Light brown laminate** on the whole main floor. No carpet. Shower pan is tile. Basement floor stays concrete.
  208:- Screened porch has a wood deck. About 8 inches of concrete basement wall shows above grade.

.\house-on-the-lot-watch.md
  17:- **Inside 30 minutes of a metro of about 100,000 or more** (locked 17 Nov 2026, 11:06 PM). Past that clock, drop it. Casper, Fort Payne, Harrison, Newport, and Winfield do not qualify on their own. Rank a **basement** higher. No basement can stay.
  26:| 10801 SW Bluff Rd, St. Joseph MO | Heartland 2643782 | Active **$189,900** · Showcase updated 23 Nov 2026, 7:15 PM | 1912 farmhouse · 817 sq ft · **unfinished basement** · 2.45 ac · septic · heat pump · no HOA. St. Joseph metro ~120,000. RV zoning not on the page. | https://showcase.realestatedigital.com/property-details/10801-sw-bluff-rd-saint-joseph-mo-64504-290000542375?l=439802598 |
  34:| 4420 Co Rd 36, Winfield AL | Partial basement, but Winfield is not a 100,000-person metro. Birmingham is past 30 minutes. | https://www.jasonwill.com/homes/4420-Co-Rd-36/Winfield/AL/35594/171849163/ |
  48:| 772 Goose Creek Rd, Seymour TN | Sold 2 Oct 2026. Would have been a Knoxville-clock basement. | https://www.compass.com/homedetails/772-Goose-Creek-Rd-Seymour-TN-37865/TNY0I_pid/ |
  49:| 390 NE Ledford Rd, Cleveland TN | Under Contract 23 Oct. Crawl space, not a basement. Chattanooga clock is about 30 minutes. | https://www.intero.com/realestate/details/53180112/390-ne-ledford-road-cleveland-tn-37323 |
  51:| 189 Whitehall Dr, Clarksville TN | Full basement and city sewer, 0.23 acre. | https://www.apexrealtytn.com/real-estate/189-whitehall-dr-clarksville-tn-37042/3632129/206973552 |
  53:| 2109 Chochtimar Trail, Fort Wayne IN | Partial basement, 0.32 acre. | https://www.fortwaynerealestate.org/listing/202640144-2109-chochtimar-trail-fort-wayne-in-46808/ |
  56:| 934 Route 402, Hawley PA | Basement and 2.16 acres. Scranton is past 30 minutes. | https://www.zillow.com/homedetails/934-Route-402-Hawley-PA-18428/89382244_zpid/ |
  57:| 0 Ruby Ridge Dr, Talking Rock GA | Basement. Atlanta is past 30 minutes. | http://www.upchurchrealty.com/for-sale/0-ruby-ridge-drive-talking-rock-ga-30175/id_1348921 |
  58:| 8400 SE King Hill Rd, St. Joseph MO | 1930 bungalow $99.9k, 1.66 ac, unfinished basement, no HOA. St. Joseph clock would pass. Wastewater not on the USDA page (water “verify”). Do not treat as septic-in until the listing confirms tank or city sewer. | https://usdaproperties.com/property/mo/64504/7342428923/ |
  63:The new clock emptied the first board. Inside a 100,000-person metro, most basement houses that opened were under 1 acre. St. Joseph is the page that cleared acres, septic, power, no HOA, and a basement.
</workspace_result>

### Turn 19 (Function)
[tool_response]
---
name: toyota-crown
description: >-
  Searches the live web for a Toyota Crown sedan that can be shipped to
  Wallace, North Carolina, and posts new or price-changed matches to Slack
... 47 lines not shown ...

### Turn 20 (Assistant)
Basement is now a hard filter. I’ll search live for site-built houses that already match the lot locks and have a basement.
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\skills-cursor\.kits\cursor-pages\canvas\SKILL.md
- limit: 80
[tool_request: GetDynamicTools]
- namespace: cursor
- toolName: WebSearch
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-on-the-lot.canvas.tsx
- limit: 80

### Turn 21 (Function)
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

### Turn 22 (Function)
[tool_response]
{"tool":"WebSearch","description":"Search web for real-time info on any topic; use for up-to-date facts not in training data, like current events or tech updates. Results include snippets and URLs.","inputSchema":{"type":"object","properties":{"search_term":{"type":"string","description":"The search term to look up on the web. Be specific and include relevant keywords for better results. For technical queries, include version numbers or dates if relevant."},"explanation":{"type":"string","description":"One sentence explanation as to why this tool is being used, and how it contributes to the goal."}},"required":["search_term"]}}

### Turn 23 (Function)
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

### Turn 24 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"search_term":"house for sale 2 acres basement under $300000 septic no HOA Active 2026","explanation":"Find Active site-built houses with basement, acreage, and sub-$300k that could match Brooks's locks."}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"search_term":"site built farmhouse basement 2+ acres under $300000 for sale near city septic","explanation":"Second pass for basement houses on more than one acre under the cash ceiling."}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"search_term":"10801 SW Bluff Rd Saint Joseph basement listing Active","explanation":"Confirm the known board listing still states a basement and Active status."}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"search_term":"walkout basement house 2 acres for sale $200000 $299000 septic rural metro 2026","explanation":"Find walkout-basement houses on acreage under $300k near metros."}

### Turn 25 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [37 Hope Rd Liberty Twp., NJ 07838 | MLS 4047349](https://www.newjerseyrealestatenetwork.com/property-search/detail/32/4047349/37-hope-rd-liberty-twp-nj-07838/)
2. [207 Pleasant Point Rd, Cushing, ME 04563 - MLS 1666616 - Coldwell Banker](https://www.coldwellbankerhomes.com/me/cushing/207-pleasant-point-rd/pid_71902363/)
3. [915 Little Creek Road Burnsville, NC 28714](https://ysarealestate.com/listings/915-little-creek-road-burnsville-nc-28714)
4. [1886 Dr Thomas Walker Rd, Ewing, VA 24248](https://www.compass.com/homedetails/1886-Dr-Thomas-Walker-Rd-Ewing-VA-24248/KZB38_pid/)
5. [128 W Nance Springs Rd, Resaca, GA 30735 — USDA Eligible](https://usdaproperties.com/property/ga/30735/5425163596/)

Synthesis:
Best match: 37 Hope Rd, Liberty Township, NJ — active at $249,900, 3.5 acres, full unfinished basement, septic, well, and no HOA [1]. The Maine option is active at $272,000 on 2 acres with septic and no HOA, but its basement is listed as none [2]. The NC ranch has a full basement and septic but is $319,000 [3].

Highlights:
<result id="1">
<title>37 Hope Rd Liberty Twp., NJ 07838 | MLS 4047349</title>
<url>https://www.newjerseyrealestatenetwork.com/property-search/detail/32/4047349/37-hope-rd-liberty-twp-nj-07838/</url>
<content>Active 

 $249,900 -13.5% 

# 37 Hope Rd Liberty Twp., NJ 07838 

 Single Family Property Type 

 2 Beds 

 1 Baths 

 3.5 Acres 

 1952 Year Built 

 Warren County 

View All Property Details

 Ranch-style single-family residence situated on approximately 3.50 acres in a rural setting within Liberty Township. Offering approximately 1,528 square feet of living space, this home features 2 bedrooms, 1 full bathroom, and a full basement providing additional storage and utility space. The property includes an attached garage, private well, septic system, and expansive acreage that provides flexibility for outdoor activities, landscaping, and enjoyment of the surrounding setting. Located in the Great Meadows area of Warren County, the property offers convenient access to major transportation corridors, parks, recreational opportunities, local services, shopping, and dining while maintaining a rural residential environment. 

 MLS # 4047349 Monthly HOA N/A On Site 87 Days Last Updated 11/3/2026

...

### Architecture 

 Bedrooms 2 Bathrooms 1 Year Built 1952 Style Raised Ranch Basement Full, Unfinished Garage Type Attached Garage Garage Spaces 1 

### Features / Amenities

...

### Property Features 

 Lot Size 3.5 Acres Lot Dimensions 3.50 AC Sewer Septic Water Well

...

## Price Change History

| Date | Old Price | New Price | Percent Change |
| --- | --- | --- | --- |
| 9/18/2026 | $288,750 | $265,700 | -8% |
| 11/3/2026 | $265,700 | $249,900 | -5.9% |</content>
</result>

<result id="2">
<title>207 Pleasant Point Rd, Cushing, ME 04563 - MLS 1666616 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/me/cushing/207-pleasant-point-rd/pid_71902363/</url>
<content># 207 Pleasant Point Rd Cushing, ME 04563

View All Photos

 $272,000 

- For Sale
- Active
- Single Family
- 2 Beds
- 1 Full Bath
- 743 Sq. Ft.
- 2 Acres

1/25

Tucked away on a scenic peninsula in the heart of Wyeth country, this charming seasonal cottage captures the timeless appeal of Midcoast Maine. Situated on approximately 2 private acres, the 2-bedroom retreat is surrounded by the natural beauty and tranquility that have inspired artists and visitors for generations. Inside, an open-concept living and dining area with cathedral ceilings creates a bright and inviting gathering space, while the efficient kitchen features a classic cast-iron sink and cottage charm throughout. Two comfortable bedrooms and a spacious full bath provide ample room for family and guests. A welcoming front porch invites you to slow down and enjoy the peaceful surroundings, whether with a morning coffee or an evening breeze. Recent improvements include a newly installed septic system, offering added peace of mind for years to come. With additional acreage available and room for future expansion, the property presents an opportunity to create your own coastal retreat. Conveniently located just 25 minutes from Rockland and within easy reach of the area's galleries, restaurants, harbors, and hiking trails, this special property is an ideal place to experience the best of Maine's peninsula lifestyle.

## Full Property Details for 207 Pleasant Point Rd

### General

- Price: $272,000
- Taxes: $1,483 (2025)
- Status: Active
- Type: Single Family
- Source: MREIS
- MLS ID: 1666616
- Updated: 9/17/2026
- Added to Site: 158 day(s) ago

### Interior

- Number of Rooms: 4
- Interior Features: 1st Floor Bedroom, Shower
- Appliances: Electric Range, Refrigerator
- Furnishings: Unfurnished
- Flooring: Wood

### Rooms

#### Bathrooms

- Total Bathrooms: 1
- Full Bathrooms: 1

#### Bedrooms

- Total Bedrooms: 2

### Exterior

- Porch/Patio/Deck: Porch

### Parking

- Parking Features: Other, 1 - 4 Spaces, Off Site, On-Site Parking

### Location

- County: Knox

### Heating & Cooling

- Cooling Type: None
- Heating Type: No Heat Fuel, None

### Utilities

- Sewer: Private Sewer, Septic Design Available, Septic Tank
- Water: Private, Well
- Well: Yes

### Structural Information

- Architectural Style: Camp, Cottage
- Construction: Wood Frame, Shingle Siding, Wood Siding
- Basement: Yes
- Basement Desc.: Not Applicable, None
- Roof: Shingle
- Square Feet: 743
- Sq. Ft. Source: Other
- Finished Total: 743 Sq. Ft.
- Finished Above Grnd: 743 Sq. Ft.
- Year Built: 1930

### Lot Features

- Property View: Fields, Scenic, Trees/Woods
- Lot Size (Acres): 2
- Lot Size (Sq. Ft.): 87,120
- Zoning: Rural
- Lot Description: Near Public Beach, Rural, Level, Wooded

...

## Price & Sales History for 207 Pleasant Point Rd Get Price Alerts and Save Property 

Date Details Price Change Source

8/04/2026 Price Reduced $272,000 -6.21% MLS

7/01/2026 Price Reduced $290,000 -7.94% MLS

6/10/2026 Listed $315,000 — MLS</content>
</result>

<result id="3">
<title>915 Little Creek Road Burnsville, NC 28714</title>
<url>https://ysarealestate.com/listings/915-little-creek-road-burnsville-nc-28714</url>
<content>## $319,000

| Active

# 915 Little Creek Road

## Burnsville, NC 28714

 1,072 

Square Feet

 2 

Beds

 1 

Baths

 2.00 

Acres

 125 

Days on Market

 4405136 

MLS#

 House 

Structure

 Residential 

Zone

The sound of the creek, the charm of a classic brick ranch, and the peace of 2 beautiful acres, this is mountain living at its finest. Offering approximately 1,072 square feet of comfortable living space, this well-maintained home features a welcoming living room with a beautiful brick fireplace, an open kitchen and dining area, and a full basement that provides exceptional storage or room for hobbies and recreation. Start your mornings on the covered front porch overlooking the creek, spend afternoons relaxing in the sunroom, and enjoy the privacy and beauty of the surrounding landscape. Whether you're looking for a full-time residence or a mountain retreat, this property offers a rare opportunity to enjoy the natural beauty and slower pace of Western North Carolina just minutes from downtown Burnsville.

...

- Storm Door(s)
- Basement
- Finished Basement

...

##### Property

Stories

1

Acres

2

Living Area

1,072 sqft

Lot Size

87,120 sqft

Parking Type

Driveway

Lot Features

- Creek Front
- Level
- Sloped
- Wooded

Exterior Materials

- Brick Partial
- Vinyl

##### Construction & Utilities

Property Type

Purchase

Property Subtype

Single Family Residence

Style

Ranch

Year Built

1974

Roof

Metal

Sewer

Septic Installed

Utility Source

Well

Basement Description

- Partially Finished
- Walk-Out Access
- Walk-Up Access

...

##### Financial & Listing

Original List Price

$349,000

Days on Market (Cumulative)

125

Listed

Jul 17, 2026

MLS #

4405136

Parcel Number

989300567480000

...

Monthly association dues, taken from the listing when the home has them.</content>
</result>

<result id="4">
<title>1886 Dr Thomas Walker Rd, Ewing, VA 24248</title>
<url>https://www.compass.com/homedetails/1886-Dr-Thomas-Walker-Rd-Ewing-VA-24248/KZB38_pid/</url>
<content>1886 Dr Thomas Walker Rd, Ewing, VA 24248

1886 Dr Thomas Walker Road

Pending Pending

Contract Signed

$309,500

3 beds 2 baths 2,304 sqft

# 1886 Dr Thomas Walker Rd, Ewing, VA 24248

View listing location on map

home_work Single Family Property Type

resize 2 acres Lot Size

handyman 1915 Year Built

design_services $134/sq ft Price per sq ft

directions_car 1 car Parking Spaces

...

The propane tank for the 2 fireplaces is full of fuel. The partial basement has a concrete floor with storage space. Home has central heat and air, public water, private septic system, high speed internet is available and AT&T security system. The kids playset will stay with home. The detached garage also has a storage shed in it. Part of the property is fenced (owners have goats in fenced land); there is a barn on property. Possession June 1 2026. Driveway has lots of parking. Great location close to LMU vet school Ewing campus.

179 days on Market

- Listed by: Virginia Wilder • Century 21 Virginia Wilder Real Estate

Last updated: 09/17/2026 08:10 AM • Source: KAARMLS, MLS#: 1333661

...

Taxes and HOA Information

- Association Fee: 0.0
- Parcel Number: 63-(A)-94A

- Location Tax Legal Info Total Tax: 823.86
- General Property Description HOA: No

...

|

...

| Sep 16, 2026 | Pending KAARMLS #1333661 | — | — |</content>
</result>

<result id="5">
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

...

- Source Property Type: Residential
- Source Neighborhood: Briar Point
- Parcel Number: 13-227-23-010
- Subdivision: Briar Point
- Property Subtype: Single Family Residence

...

### Utilities

- Sewer: Septic Tank
- Cable Available
- Electricity Available
- Phone Available
- Water Available
- Water Source: Public

...

| 2026-10-05 | Price Changed | $194,900 |
| 2026-09-21 | Listed | $200,000 |</content>
</result>
---


### Turn 26 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [877 Samsonville Rd, Kerhonkson, NY 12446 - MLS 1027363 - Coldwell Banker](https://www.coldwellbankerhomes.com/new-york-city/877-samsonville-rd/pid_73103496/)
2. [108 Raymond Road, Palmyra, ME 04965](https://www.countyseatrlty.com/realestate/mls/property/1611457)
3. [15 Full Cir, Spring Hope, NC 27882 | MLS #10148715](https://www.compass.com/homedetails/15-Full-Cir-Spring-Hope-NC-27882/YYYXG_pid/)
4. [Only $145,000! On over two acres! Huge potential! C. 1925 farmhouse in Ohio. - Our Old Houses](https://ouroldhouses.com/only-145000-on-over-two-acres-huge-potential-c-1925-farmhouse-in-ohio/)
5. [2802 Tedious Creek Road, TODDVILLE, MD 21672 (#MDDO2013360) :: Kristin Miller Team of Northrop Realty](https://www.kmteamrealestate.com/homes/2802-Tedious-Creek-Road/TODDVILLE/MD/21672/182620554/)

Synthesis:
Best match: 877 Samsonville Rd, Kerhonkson, NY—$299,999, a 1900 farmhouse on exactly 2 acres with a full unfinished walk-out basement, well and septic; it is active and includes barns [1]. Other strong options include 108 Raymond Rd, Palmyra, ME—$269,000, 13 acres, septic, but no basement [2], and 15 Full Circle, Spring Hope, NC—$299,000, 4.12 acres, septic and well, but no basement [3].

Highlights:
<result id="1">
<title>877 Samsonville Rd, Kerhonkson, NY 12446 - MLS 1027363 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/new-york-city/877-samsonville-rd/pid_73103496/</url>
<content># 877 Samsonville Rd Kerhonkson, NY 12446

 $299,999 

- For Sale
- Active
- Single Family
- 2 Beds
- 1 Full Bath
- Updated 6 days ago

 Property Description 

Tucked onto two fully fenced acres in the heart of Kerhonkson, this character-filled early 1900s farmhouse tells a story of time passed. Affectionately known as Tabasco Ridge, the property blends original details, rustic charm and meaningful updates, while offering its next owner the opportunity to bring fresh vision and make it their own. Inside, the newly renovated kitchen features quartz countertops, stainless steel appliances and generous storage. The first-floor layout flows naturally from the kitchen into the living room, where a pellet stove adds warmth and ambiance. A barn door opens to the formal dining room, complete with sliding glass doors that create an easy connection to the backyard and surrounding land. A full bathroom with laundry is conveniently located on the main level. Upstairs, hardwood floors continue throughout two bedrooms filled with built-in character. ... Both outbuildings feature metal roofs and solid concrete foundations. The land wraps around a former bluestone quarry, creating a striking natural landscape accented by beautiful stone formations and oversized boulders. Vernooy Kill Falls is less than five minutes away, while Minnewaska State Park Preserve and Mohonk Preserve are both within approximately 15 minutes for hiking and rock climbing.

...

### General

- Price: $299,999
- Taxes: $3,073
- Status: Active
- Type: Single Family
- Source: Long_Island
- MLS ID: 1027363
- Updated: 8/17/2026
- Added to Site: 7 day(s) ago

...

### Utilities

- Sewer: Septic Tank
- Water: Well
- Utility Description: Electricity Available, Electricity Connected

### Structural Information

- Architectural Style: Cape Cod
- Detached/Attached: Attached
- Basement: Yes
- Basement Desc.: Full Basement, Unfinished, Walk-Out Access
- Sq. Ft. Source: Public Records
- Year Built: 1900

### Lot Features

- Lot Size (Acres): 2
- Lot Size (Sq. Ft.): 87,120</content>
</result>

<result id="2">
<title>108 Raymond Road, Palmyra, ME 04965</title>
<url>https://www.countyseatrlty.com/realestate/mls/property/1611457</url>
<content>207-778-2755 (2077782755) Call Now (2077782755) 272 Morrison Hill Rd, Farmington, ME

 

$269,000

 3 Bed / 1 Bath 

- Type: Residential
- Lot Size: 13 Acres
- Year Built: 1900
- Square Feet: 1,600

...

## Property Details

 If your vibe is country living, or if your are thinking of homesteading? Look no further - a great opportunity lies here with 13 acres, a true 1800's farmhouse with pine interior, downstairs bed and bath, aged, decorative chimney, wood floors, upstairs has all new pine waiting to be stained. Sliders in kitchen allow for watching the wildlife, and sipping coffee on the deck. Ten additional acres available. New septic! 

Property Listed by: Trundy & Company Real Estate

## Home Features

Rooms: 6

Bedrooms: 3

Bathrooms: 1

Below Grade Finished Area ±: 0

Above Grade Finished Area ±: 1600

Basement:

Construction:

Year Built: 1900

Roof:

Heating:

Cooling:

## Land Features

Electric: Circuit Breakers 

Lot Size ±: 13 

Road Surface Type: Dirt, Gravel, Paved 

Sewer: Private Sewer, Septic Tank 

Zoning: rural</content>
</result>

<result id="3">
<title>15 Full Cir, Spring Hope, NC 27882 | MLS #10148715</title>
<url>https://www.compass.com/homedetails/15-Full-Cir-Spring-Hope-NC-27882/YYYXG_pid/</url>
<content>15 Full Circle

Active

$299,000

2 beds 2 baths 1,071 sqft

# 15 Full Cir, Spring Hope, NC 27882

View listing location on map

home_work Single Family Property Type

resize 4.12 acres Lot Size

handyman 1973 Year Built

design_services $279/sq ft Price per sq ft

## Description

Escape to the country with this unique property featuring two separate lots--each with its own well and septic--totaling just over 4 acres of opportunity. The main home has been thoughtfully updated and is completely move-in ready, offering comfort and peace of mind from day one. The second lot includes a single-wide home that's ready for occupancy, along with a versatile barn ideal for family gatherings, game nights, entertaining, or even a workshop space. With two camper electrical hookups already... Escape to the country with this unique property featuring two separate lots--each with its own well and septic--totaling just over 4 acres of opportunity. The main home has been thoughtfully updated and is completely move-in ready, offering comfort and peace of mind from day one. The second lot includes a single-wide home that's ready for occupancy, along with a versatile barn ideal for family gatherings, game nights, entertaining, or even a workshop space. With two camper electrical hookups already in place, this property is perfectly suited for guests or additional recreational use. Enjoy wide-open space for gardening, hosting family events, or simply soaking in the tranquility of your own private oasis. Opportunities like this don't come around often--don't miss your chance to own this one-of-a-kind country retreat!

237 days on Market

...

Last updated: 07/17/2026 10:20 PM • Source: Doorify MLS (fka Triangle MLS), MLS#: 10148715

...

- MLS Type: Residential / Single Family Residence
- County: Franklin County
- Zoning Description: FCO AR
- Subdivision: Not in a Subdivision

### Building Information

- Stories: 1
- Year Built: 1973
- Lot Size: 4.12 AC / 179,467 SF

...

Lot Information

- Building Area Total: 1071.0
- Architectural Style: Ranch

- Total Other Area Sq Ft: 0.0
- Parcel Number: 014938,014937
- Structure Type: Site Built
- Enhanced Accessible: No
- Has Main Level Bedrooms: Yes
- Has Primary Residence: Yes

Property and Assessments

- New Construction: No
- Senior Community: No

Utilities

- Sewer: Septic Tank
- Water Source: Well

Exterior Features

- Construction Materials: HardiPlank Type
- Foundation Details: Permanent

- Roof: Shingle
- New Construction Type: Site Built, HardiPlank Type</content>
</result>

<result id="4">
<title>Only $145,000! On over two acres! Huge potential! C. 1925 farmhouse in Ohio. - Our Old Houses</title>
<url>https://ouroldhouses.com/only-145000-on-over-two-acres-huge-potential-c-1925-farmhouse-in-ohio/</url>
<content># Only $145,000! On over two acres!

...

on

September 14, 2026

Out on State Highway 309 outside Kenton, Ohio, a 1925 farmhouse is waiting for someone with a little vision. It sits on two level acres shaded by mature trees, with a 2-car attached garage, a small outbuilding at the end of the driveway, and a shed. Inside, the original hardwood trim and built-in cabinetry are still there, though the layout and finishes need real work. It’s listed as-is, priced well below most homes in the area.

10743 State Highway 309, Kenton, OH 43326 — $145,000

## A Craftsman-Era Farmhouse on Two Acres

The house was built in 1925 and has the low, wide roofline and tapered porch columns of that era’s Craftsman-style farmhouses. It sits well back from the road on two acres of level, open ground, with mature trees framing the front yard. The listing calls it “perfect for pasture or a new barn,” which gives a sense of how much usable land comes with the place.

- 2 acres, level and open
- Mature trees on the lot
- Built in 1925
- Located in Hardin County, outside Kenton, OH

...

## Systems and Construction

The house has central heating and central air conditioning, backed up by ceiling fans. It’s sided in shingle and vinyl siding under a shingle roof, sits over a block basement with unfinished space and walk-up access, and runs on a private well and septic system rather than municipal utilities.

- Central heating and central air
- Ceiling fans
- Shingle and vinyl siding, shingle roof
- Block basement, unfinished, walk-up access
- Private well, septic tank
- Flooring: carpet and linoleum

## Condition and Financing

This one is being sold as-is, and the listing is upfront that it “will not qualify for all types of financing.” That combination — plus the $72-per-square-foot asking price, well under other homes on the same road — points to a project house rather than a move-in-ready one. Buyers should plan on a cash or renovation-loan purchase and budget for updates.

- Sold as-is
-

...

## On the Market

The home was listed for sale on September 9, 2026, and has had just one price point so far: $145,000. It’s represented by agent George Norway of The Danberry Co, through the NORIS MLS (listing #10013187).

- Listed September 9, 2026 at $145,000
- No price changes to date
- Agent: George Norway, The Danberry Co
- MLS: NORIS #10013187</content>
</result>

<result id="5">
<title>2802 Tedious Creek Road, TODDVILLE, MD 21672 (#MDDO2013360) :: Kristin Miller Team of Northrop Realty</title>
<url>https://www.kmteamrealestate.com/homes/2802-Tedious-Creek-Road/TODDVILLE/MD/21672/182620554/</url>
<content># 2802 Tedious Creek Road 

 TODDVILLE, MD 21672 

- $99,900
- STATUS: Active 
- ON SITE: 21 Days 
- ID#: MDDO2013360

 Price Reduced 

 UPDATED: 44 min ago 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

## Description

Handyman special on two acres in the heart of Dorchester Countyâ€™s Sika deer country. This property has a newer well and septic, enjoy a peaceful rural setting near public water access for boating, fishing and crabbing. The existing 3-bedroom, 1-bath farmhouse is in need of repairs and is being sold as-is. Bring your imagination and create your own hunting retreat, weekend getaway or full-time residence.

 $99,900 

- 3

BEDS
- 2

ACRES
- 1

BATHS
- 0

1/2 BATHS
- 1,704 

SQFT
- $59

$/SQFT

Neighborhood: None Available 

Type: Single-Family Home

Built: 1900

County: Dorchester

...

- ### Exterior Features

| Architectural Style | Farmhouse/National Folk |
| --- | --- |
| Construction Materials | Stick Built |
| Garage YN | No |
| Parking Types | Driveway |
| Pool | No Pool |
| Property Condition | Major Rehab Needed |
| Water Access YN | No |
| Water Body Name | Honga River Fishing Bay |
| Water Body Type | River |
| Water View YN | No |
| Waterfront YN | No |
- ### Interior Features

| Above Grade Fin SQFT | 1704 |
| --- | --- |
| Basement YN | No |
| Below Grade Finished Area | 0 |
| Cooling | Window Unit(s) |
| Heating | None |
| Levels | 2 |
| Main Level Bedrooms | 3 |
- ### Property Features

...

| Original MLSNumber | 805505608510 |
| Ownership Interest | Fee Simple |
| Sale Type | Standard |
| Senior Community YN | No |
| Sewer | Private Septic Tank |
| Structure Design Type | Detached |
| Tax Annual Amount | 737.00 |
| Vacation Rental YN | No |
| Water Source | Well |
| Zoning | RR |

...

### Listing History

| Date | Days Ago | Event | New Price |
| --- | --- | --- | --- |
| Nov 8, 2026 | 4 days ago | Price Reduced : $-30,099 (-23.15%) | $99,900 |
| Oct 22, 2026 | 22 days ago | New on market | $129,999 |</content>
</result>
---


### Turn 27 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [10801 SW Bluff Road, St Joseph, MO 64504 | MLS #HMS2643782 | Homegenius](https://homegeniusrealestate.com/property-details/10801-SW-Bluff-Road-St-Joseph-MO-64504/1778/HMS2643782/D0731C17-3F27-E811-80F4-44A8423692D6?fromHomeSearch=)
2. [10801 SW Bluff Road, St Joseph, MO 64504 | MLS 2643782 | Listing Information | Showcase](https://showcase.realestatedigital.com/property-details/10801-sw-bluff-rd-saint-joseph-mo-64504-290000542375?l=439802598)
3. [10801 SW Bluff Road, St Joseph, MO 64504 | MLS #2643782 | ReeceNichols Real Estate](https://www.reecenichols.com/realestate/details/79929759/10801-sw-bluff-road-saint-joseph-mo-64504)
4. [10801 SW Bluff Road, St Joseph, MO 64504 | Realty.com](https://www.realty.com/homedetails/10801-sw-bluff-rd-saint-joseph-mo-64504)
5. [Agent Jo](https://www.agentjo.com/listing/HMS2643782)

Synthesis:
Yes. 10801 SW Bluff Road, St. Joseph, MO 64504 is an active listing (MLS 2643782) with an unfinished basement and a storage room in the basement. It is a 2-bed, 1-bath, 817-sq-ft farmhouse on 2.45 acres, currently listed at $189,900. [1][2]

Highlights:
<result id="1">
<title>10801 SW Bluff Road, St Joseph, MO 64504 | MLS #HMS2643782 | Homegenius</title>
<url>https://homegeniusrealestate.com/property-details/10801-SW-Bluff-Road-St-Joseph-MO-64504/1778/HMS2643782/D0731C17-3F27-E811-80F4-44A8423692D6?fromHomeSearch=</url>
<content>10801 SW Bluff Road, St Joseph, MO 64504 | MLS #HMS2643782 | Homegenius

Listed by The Rare Group · Bhg Kansas City Homes

Active

$189,900

($232/sqft)

10801 SW Bluff Road

St Joseph, MO 64504

geniusprice®

$--

hgIQ Property Condition Score

homegeniusIQ

HomegeniusIQ is based on most recent photos available from a current or prior listing. If photos are outdated or unavailable, Claim Home, and upload your own photos for an updated value estimate.

king_bed

2 Bedrooms

shower

1 Bath

square_foot

817 sqft

home_outlined

Single Family

construction

Built in 1912

fence

2.45 Acres Lot

calendar_month

Listed 54 Days Ago

Listed By: BHG KANSAS CITY HOMES / 913.345.3000

Listing Agent: The Rare Group 660.424.0891 / rarerealtygrouptc@gmail.com

Co-Listing Agent: Jody Eichman 913.345.3000

homegenius Last Checked: 11/13/2026 at 5:47 PM

Last Updated: 11/10/2026 at 1:56 PM

About

Public remarks: motivated seller!! Perfect starter farmhouse or downgrade with country space! Come see this charming farm home sitting on over 2 acres just outside of st. Joseph. This 2 bed, 1 bath home has been renovated inside and out. Bonus finished attic space, storage room in basement, and appliances stay, making this move in ready! Windows, doors, flooring, cabinets, roof, insulation, and siding all 10 years old or less!! Plenty of space outdoors to entertain, garden, or simply relax. The barn/shed provide areas for animals if you're interested in having your very own farm, can be used as ample storage space or project areas! Don't miss this opportunity to create your own oasis!! Schedule a showing today!

Property Details Listing Public Records

Interior Features

- Bedroom Total: 2
- Bathroom Total: 1
- Bathrooms Full: 1
- Living Area: 817 sqft
- Flooring: Flooring: Laminate

- Fireplace Features: Fireplace Yn: No
- Basement: Yes
- Basement Finished: No
- Basement Features: Basement: Unfinished
- Features Summary: Appliances: Dishwasher, Dryer, Freezer, Microwave, Refrigerator, Gas Range, Washer

Exterior Features

Construction

- Year Built: 1912
- Roof: Metal

Pool and Spa

- Pool Private: No

Other Features

- Features Summary: Frame

...

Location

- Directions: Directions: From St. Joseph, head south on US-59 toward Pettet Rd. Turn left onto SW Bluff Rd, then right to stay on SW Bluff Rd. Property is on the left.
- County or Parish: Buchanan

Lot Details

- Lot Description: Lot Features: Acreage
- Lot Size: 2.45 Acres

...

###### History

Date Status Price Source

10/26/2026 Price Change$189,900-5.0% Heartland MLS (MO) as distributed by MLS Grid #HMS2643782</content>
</result>

<result id="2">
<title>10801 SW Bluff Road, St Joseph, MO 64504 | MLS 2643782 | Listing Information | Showcase</title>
<url>https://showcase.realestatedigital.com/property-details/10801-sw-bluff-rd-saint-joseph-mo-64504-290000542375?l=439802598</url>
<content>10801 SW Bluff Road, St Joseph, MO 64504 | MLS 2643782 | Listing Information | Showcase 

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

Listing updated: 11/23/2026 7:15 PM Listed by: The Rare Group, BHG Kansas City Homes MLS#: 2643782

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

...

##### Terms & Conditions

- Ownership Type: Private 
- Terms: Cash, Conventional</content>
</result>

<result id="3">
<title>10801 SW Bluff Road, St Joseph, MO 64504 | MLS #2643782 | ReeceNichols Real Estate</title>
<url>https://www.reecenichols.com/realestate/details/79929759/10801-sw-bluff-road-saint-joseph-mo-64504</url>
<content>Open House Oct 9 at 4:00PM - 6:00PM CDT

See All 26 Photos

# 10801 SW Bluff Road St Joseph, MO 64504

Single Family · 2 Beds · 1 Full Bath · 817 Sq. ft. | 2.45 Acres

$200,000 Active 

- ReeceNichols Real Estate 
- ReeceNichols - Corporate
- Office 913-945-3704
- Client Ratings:

## 10801 SW Bluff Road Overview

Perfect starter farmhouse or downgrade with country space! Come see this charming farm home sitting on over 2 acres just outside of St. Joseph. This 2 bed, 1 bath home has been renovated inside and out. Bonus finished attic space, storage room in basement, and appliances stay, making this move in ready! Windows, doors, flooring, cabinets, roof, insulation, and siding all 10 years old or less!! Plenty of space outdoors to entertain, garden, or simply relax. The barn/shed provide areas for animals if you're interested in having your very own farm, can be used as ample storage space or project areas! Don't miss this opportunity to create your own oasis!! Schedule a showing today!

### Open Houses

- Public Fri. Oct 9 4:00PM - 6:00PM CDT

## 10801 SW Bluff Road Facts & Features

- Type Single Family
- Sq. ft. 817
- Price/Sq.ft.$245
- Lot 2.45 Acres

...

#### General Information

- Listing Terms: Cash,Conventional
- Ownership: Private
- Parcel Number: 12-5.0-22-000-000-020.000
- Property Sub Type: Single Family Residence
- Property Type: Residential
- Senior Community: No
- Special Listing Conditions: As Is

...

- Bathrooms Total: 1

...

#### Building Interior

- Above Grade Finished Area: 817
- Below Grade Finished Area: 0

...

## 10801 SW Bluff Road History

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 9/25/2026 Source: Greater Heartland Region MLS | Status Change | Active | |
| 9/23/2026 Source: Greater Heartland Region MLS | Added to Database | September 23, 2026 | |</content>
</result>

<result id="4">
<title>10801 SW Bluff Road, St Joseph, MO 64504 | Realty.com</title>
<url>https://www.realty.com/homedetails/10801-sw-bluff-rd-saint-joseph-mo-64504</url>
<content>$200,000

10801 SW Bluff Road, St Joseph, MO 64504

$200,000 Active

# 10801 SW Bluff Road, St Joseph, MO 64504

Est. $1,395/mo Get pre-qualified$245/sqft · 14 days on Realty

## Open house

Fri, Oct 9 · 4:00 PM–6:00 PM

RSVP

2

Beds

1

Baths

817

Sqft

1912

Built

$245

$/Sqft

14

Days on Realty

Lic. #2020001504

## About this 2 bedroom 1 bath house

Perfect starter farmhouse or downgrade with country space! Come see this charming farm home sitting on over 2 acres just outside of St. Joseph. This 2 bed, 1 bath home has been renovated inside and out. Bonus finished attic space, storage room in basement, and appliances stay, making this move in ready! Windows, doors, flooring, cabinets, roof, insulation, and siding all 10 years old or less!! Plenty of space outdoors to entertain, garden, or simply relax. The barn/shed provide areas for animals if you're interested in having your very own farm, can be used as ample storage space or project areas! Don't miss this opportunity to create your own oasis!! Schedule a showing today!

- Listing agent

The Rare Group

Courtesy of BHG Kansas City Homes

(660) 424-0891

Heartland MLS · Listing HMS2643782

## Interior features

Bathrooms 1 full

Flooring Laminate

Cooling Electric

Heating Heat Pump

Appliances Dishwasher, Dryer, Freezer, Microwave, Refrigerator, Gas Range, Washer

Basement Unfinished

## Exterior & lot

Architectural style Other Lot size 2.45 acres Private pool No

...

## Listing data & MLS disclosures

Heartland MLS

Based on information submitted to the MLS GRID as of 2026-10-06 14:56:10 UTC. All data is obtained from various sources and may not have been verified by broker or MLS GRID. Supplied Open House Information is subject to change without notice. All information should be independently reviewed and verified for accuracy. Properties may or may not be listed by the office/agent presenting the information.

This content last refreshed on 2026-10-07 22:53:15 UTC. Some properties which appear for sale on this web site may subsequently have sold or may no longer be available.</content>
</result>

<result id="5">
<title>Agent Jo</title>
<url>https://www.agentjo.com/listing/HMS2643782</url>
<content>#### 10801 Southwest Bluff Road, St Joseph, MO 64504

- 2 Beds
- 1 Bath 
- 0½ Baths 
- 817 Sq Ft

#### $200,000 est. $804/mo

...

Motivated Seller!! Perfect starter farmhouse or downgrade with country space! Come see this charming farm home sitting on over 2 acres just outside of St. Joseph. This 2 bed, 1 bath home has been renovated inside and out. Bonus finished attic space, storage room in basement, and appliances stay, making this move in ready! Windows, doors, flooring, cabinets, roof, insulation, and siding all 10 years old or less!! Plenty of space outdoors to entertain, garden, or simply relax. The barn/shed provide areas for animals if you're interested in having your very own farm, can be used as ample storage space or project areas! Don't miss this opportunity to create your own oasis!! Schedule a showing today!

Directions
: From St. Joseph, head south on US-59 toward Pettet Rd. Turn left onto SW Bluff Rd, then right to stay on SW Bluff Rd. Property is on the left.
 Subdivision
: None
City
: St Joseph
County
: Buchanan

Property Type
: Residential / Single Family Residence
Listing Updated
: Oct 19, 2026 at 11:10am
MLS Number
: 2643782
Property Tax
: $629</content>
</result>
---


### Turn 28 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [We know Hustonville | 120 Maxey Valley Rd, Hustonville, KY, 40437](https://www.explorelexingtonky.com/property-search/detail/34/26027594/120-maxey-valley-rd-hustonville-ky-40437/)
2. [63 Welsh Cob Ln, Como, CO 80432 | The Kenna Group](https://kennarealestate.com/home/63-welsh-cob-ln-como-co-80432-d9ace034)
3. [225 Peavey Rd., Liberty, KY 42539 - Davis Realty and Auction](https://davisrealtyandauction.com/listing/nysmls/11678858/Liberty/225-Peavey-Rd/)
4. [129 Rappahannock Trail, Winchester, VA 22602 - MLS VAFV2044998 - Coldwell Banker](https://www.coldwellbankerhomes.com/va/winchester/129-rappahannock-trail/pid_73875043/)
5. [1255 Main St, Antioch, IL 60002 - MLS 12763610 - Coldwell Banker](https://www.coldwellbankerhomes.com/il/antioch/1255-main-st/pid_73807664/)

Synthesis:
Best exact matches: 120 Maxey Valley Rd, Hustonville, KY—active, $269,900, 2 acres, walkout basement, septic, 3 beds/2 baths [1]. 63 Welsh Cob Ln, Como, CO—active, $218,500, 3 acres, unfinished walkout basement, well/septic, but needs updating [2]. 225 Peavey Rd, Liberty, KY—$205,000, 1.49 acres, walkout basement and private septic, but under 2 acres [3].

Highlights:
<result id="1">
<title>We know Hustonville | 120 Maxey Valley Rd, Hustonville, KY, 40437</title>
<url>https://www.explorelexingtonky.com/property-search/detail/34/26027594/120-maxey-valley-rd-hustonville-ky-40437/</url>
<content>Active 

 $269,900 

# 120 Maxey Valley Rd Hustonville, KY 40437 

 Single Family Residence Property Type 

 3 Beds 

 2 Baths 

 1,206 Sq. Ft. 

 1996 Year Built 

 Lincoln County 

View All Property Details

 Enjoy 2 acres surrounded by beautiful farmland. This 3 bedroom 2 bath home features an eat-in kitchen and an almost-finished basement with 2 extra bedrooms, that needs heat and air to complete the space. Relax on the front porch, unwind on the back deck, and take in the peaceful country setting. Two storage sheds stay with the property, providing extra room for tools, and outdoor essentials. 

 MLS # 26027594 Monthly HOA N/A On Site 40 Days Last Updated 10/13/2026

...

### Community

...

Address 120 Maxey Valley Rd, Hustonville, KY 40437 

 Area 024 - Lincoln County

...

### Architecture 

 Bedrooms 3 

 Bathrooms 2 

 Year Built 1996 

 Stories 1 

 Style 1 Story,House 

 Construction Materials Vinyl Siding 

 Roof Composition 

 Foundation Concrete Perimeter 

 Basement Partially Finished, Walk-Out Access, Walk-Up Access 

### Features / Amenities 

 Interior Features Eat-in Kitchen, Primary Downstairs

...

Attic Access Only

...

Parking Features Basement

...

### Square Footage Finished Sq. Ft. 

 Above Grade 1206 

### Property Features 

 Lot Size 41,818 Sq. Ft. / 2 Acres 

 Lot Features Landscaped 

 Sewer Septic Tank 

 Water Public 

 Fencing Chain Link</content>
</result>

<result id="2">
<title>63 Welsh Cob Ln, Como, CO 80432 | The Kenna Group</title>
<url>https://kennarealestate.com/home/63-welsh-cob-ln-como-co-80432-d9ace034</url>
<content># 63 Welsh Cob Ln Como, CO 80432 

 $218,500 

 ACTIVE 

Beds

2

Baths

1

Sqft

1,040

Acres 3 

Year 1983 

Days on Site 122 Days 

Property Type Residential 

Sub Type Single Family Residence 

Per Square Foot $210 

Date Listed Jul 24, 2026 

## Description of 63 Welsh Cob Ln, Como, CO 80432

 Listing details for 63 Welsh Cob Ln, Como, CO 80432 : 3 ACRES OF COLORADO FREEDOM WITH UNOBSTRUCTED VIEWS ALL AROUND – RUSTIC A-FRAME CABIN – PRICED TO SELL AT $218,500! Own your own slice of Colorado adventure with this private 3-acre parcel in the desirable Indian Mountain community. Surrounded by aspens, pines, and wide-open skies, this property offers peace, privacy, and views for miles. Hike, ski, fish, or simply unplug and breathe in the mountain air—this land is your gateway to it all. This classic off-grid A-frame cabin brings soaring vaulted ceilings, big windows, and so much character and history. A working well and septic are already in place—a huge advantage over raw land—along with a newer metal roof. The home is well built but needs updating and electric, and is being sold strictly as-is, so it's priced accordingly. Bring your vision and make it your own as a weekend getaway, a renovation project, or a basecamp while you build your dream mountain retreat. An unfinished walk-out basement with 8-ft ceilings adds bonus storage now, with potential for future living space. Sip your coffee or watch the sunset from the deck, take in the wildlife, and know you're free to power the home with solar or connect to nearby electric service. A storage shed offers extra room for gear and tools. Indian Mountain offers a voluntary HOA with clubhouse, trails, playground, and pond, plus easy access to the historic town of Como with its rich railroad heritage and year-round recreation. Bonus: an additional 9 acres surrounding the home is also available for separate purchase—expand your footprint, invest, or create your own private mountain compound. Land, lifestyle, and freedom—all in one package. Come see the potential and claim your Colorado mountain escape today! 

Listing Updated : 09-22-2026 at 10:47 PM MDT

...

Water Source Well

Sewer Septic Tank</content>
</result>

<result id="3">
<title>225 Peavey Rd., Liberty, KY 42539 - Davis Realty and Auction</title>
<url>https://davisrealtyandauction.com/listing/nysmls/11678858/Liberty/225-Peavey-Rd/</url>
<content># 225 Peavey Rd. 

 Liberty, KY 42539 

Beds 3

Baths 2

 $205,000 

3 Bedroom Brick Home with Basement on 1.4+/- Acres - Liberty, KY. Charming three bedroom two bath home located in a rural area of Casey County Kentucky. This home was built in 1984 and offer approx. 1,600+/- square feet of living space. Through the front door leads to the open… Read More concept living room/dining area with the kitchen just beyond that. The kitchen offers plenty of cabinet and counter space, an island with built in range top, built in oven, refrigerator and dishwasher that all remain with the home. Down the hallway leads to three bedrooms, one of which is currently being used as the master bedrooms' closet. A full bathroom is also located near the three bedrooms with a large laundry room at the back of the home. The house has a 1,000+/- square feet unfinished, walkout basement with a small garage area for storage of lawn equipment and more. The property contains 1.486+/- acres, connection to well water and an above ground pool in the backyard. In addition there is a storage shed next to the pool that will stay with the property. Large yard gives plenty of room for a garden, playground equipment, etc. Read Less

Courtesy of United Country Re/Cntry Living Spec Inc, Matt Murphy

 Listing Snapshot 

Days Online 224

Last Updated Nov 3, 2026

Property Type House (Detached)

Beds 3

Full Baths 2

Lot Size 1.49 Acres

Year Built 1984

MLS Number 11678858

View POI Map

POI Category POI Category POI Category POI Category POI Category

 Additional Details 

Taxes Percentage of Tax that is Deductable: 0

Building Residential Style: Ranch, One Story, Built in 1984

Exterior Features Construction Type: Frame, Deck, Covered Porch

Lot Lot Size Acres: 1.49

Utilities Water Source: Private Well, Utilities: 1

Sewer Sewer Type: Private Septic

Cooling Has Central AC: 1

Basement Basement Type: Partial, Unfinished, Walkout</content>
</result>

<result id="4">
<title>129 Rappahannock Trail, Winchester, VA 22602 - MLS VAFV2044998 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/va/winchester/129-rappahannock-trail/pid_73875043/</url>
<content># 129 Rappahannock Trail Winchester, VA 22602

View All Photos

 $299,000 

- For Sale
- Under Contract
- Single Family
- 3 Beds
- 2 Full Baths
- 2,190 Sq. Ft.
- Updated 10 days ago

NEW PRICE! NOW $299,000 YOUR MOUNTAIN ESCAPE MAY BE CLOSER THAN YOU THINK. Leave the traffic, noise and pace of everyday life behind-without getting on a plane! Tucked among the trees in the scenic Shawneeland community, 129 Rappahannock Trail is a beautifully renovated chalet-style retreat offering breathtaking mountain and ridge views, privacy and a peaceful setting. This isn't simply an older mountain home with a few cosmetic updates. Extensively renovated in 2023, the property combines the charm of a mountain chalet with modern comforts and finishes. Improvements include a new roof, siding, windows, HVAC system and ductwork, water heater, appliances and decks, along with updated flooring, fresh paint, a beautifully renovated kitchen with quartz countertops and updated bathrooms. Offering three bedrooms plus a den, two full baths, over 2,200 square feet of living space, a walkout lower level and multiple outdoor decks, this unique property is well suited for a primary residence, weekend getaway, second home or potential short-term rental investment. Enjoy morning coffee overlooking the mountains, evenings surrounded by nature and the privacy of a wooded setting on a quiet, no-through street. Strong cell service and Wi-Fi options help keep you connected, while historic downtown Winchester, shopping, dining and outdoor recreation are all within reach. **WANT EVEN MORE SPACE AND PRIVACY?** The adjoining .89-acre parcel is available separately for $70,000 (MLS #VAFV2045004), offering an opportunity to expand your mountain retreat. ... Short-term rental use is subject to applicable regulations and approvals.

...

- Price: $299,000
- Taxes: $1,563 (2025)
- Status: Under Contract
- Type: Single Family
- Source: BrightMLSMidAtlantic
- MLS ID: VAFV2044998
- Updated: 11/11/2026

...

### Utilities

- Sewer: Septic Exists
- Water: Private, Well
- Utility Description: Cable TV, Electric Available, Phone Available

### Structural Information

- Architectural Style: Chalet, Loft
- Structure Type: Detached
- Model: CHALET
- Construction: Vinyl Siding
- Basement: Yes
- Basement Desc.: Fully Finished, Heated, Improved, Walkout Level
- Foundation: Slab
- Stories Description: Main
- Square Feet: 2,190
- Sq. Ft. Source: Assessor
- Living Area: 2,103 Sq. Ft.
- Finished Above Grnd: 1,095 Sq. Ft.
- Finished Below Grnd: 1,008 Sq. Ft.
- Basement Finished: 95%
- Year Built: 1979
- Year Built Source: Assessor

...

- Lot Size (Acres): 0.28
- Lot Size (Sq. Ft.): 12,000</content>
</result>

<result id="5">
<title>1255 Main St, Antioch, IL 60002 - MLS 12763610 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/il/antioch/1255-main-st/pid_73807664/</url>
<content># 1255 Main St Antioch, IL 60002

 $299,000 Contingent 

- For Sale
- Contingent
- Single Family
- 3 Beds
- 2 Full Baths
- 1,812 Sq. Ft.
- 4 Car Garage

Calling All Investors! This all-brick ranch-style home sits on nearly 2 acres and offers plenty of potential for investors, rehabbers, or buyers looking for a property with room to expand. The home features 3 bedrooms, 2 bathrooms, multiple fireplaces, and a walkout basement. The property also includes a 1-car detached garage plus an additional 3.5-car detached garage, providing ample storage, workspace, or potential for a variety of uses. The property is currently zoned residential and sits on two separate PINs. There may be potential for rezoning, subject to municipal approval and applicable requirements. The property is being sold AS-IS and includes appliances and miscellaneous items/junk remaining on the property. Bring your vision and explore the possibilities this property has to offer!

### General

- Price: $299,000
- Taxes: $8,739 (2025)
- Status: Contingent
- Type: Single Family
- Source: MRED
- MLS ID: 12763610
- Updated: 10/13/2026
- Added to Site: 42 day(s) ago

...

### Location

- Area: Antioch
- County: Lake
- Township: Antioch

...

### Utilities

- Sewer: Public Sewer
- Water: Public

### Structural Information

- Architectural Info: Ranch
- Architectural Style: Ranch
- Construction: Brick
- Exterior Const.: Brick
- Basement: Yes
- Basement Desc.: Partially Finished, Walk-Out Access
- Square Feet: 1,812
- Sq. Ft. Source: Other
- Year Built: 1940
- Built Before 1978: Yes

### Lot Features

- Lot Size Range: 1.0 to 1.99 Acres
- Lot Dimensions: 185 x 378 x 223 x 336

...

Date Details Price Change Source

10/02/2026 Price Increased $299,000 8.73% MLS

9/28/2026 Price Reduced $275,000 -8.03% MLS

9/18/2026 Listed $299,000 44.79% MLS</content>
</result>
---


### Turn 29 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"explanation":"Find more basement houses on 2+ acres under $300k near 100k+ metros.","search_term":"Active ranch unfinished basement 2 acres septic under $280000 for sale Springfield Dayton Knoxville Chattanooga"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"explanation":"Check Kenton OH farmhouse still Active and closest 100k metro clock.","search_term":"10743 State Highway 309 Kenton OH 43326 listing basement Active"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"explanation":"Confirm Liberty Township NJ drive time to a 100k metro.","search_term":"37 Hope Rd Liberty Township NJ 07838 Great Meadows drive to Allentown Easton"}
[tool_request: GetDynamicTools]
- namespace: cursor
- toolName: WebFetch

### Turn 30 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [398 Len Mar Road,  Spring City,  TN  37381 -  Rhea County](https://www.land.com/property/398-len-mar-road-spring-city-tennessee-37381/23889160/)
2. [$172,999 · 2155 Spring Hill Rd | Dyad](https://www.dyadrealestate.com/listing/RTC3245424)
3. [$239,000 · 5400 Springplace Circle, Knoxville, TN 37924 | ETN.properties](https://www.etn.properties/listing/20260228172136984225000000)
4. [$399,900 · 12401 Buttermilk Rd, Knoxville, TN 37932 | ETN.properties](https://www.etn.properties/listing/20260909180124098983000000)
5. [1549 Prettiest Sunset Way, Seymour, 37865](https://www.tnsmokymtnrealty.com/property/313020/)

Synthesis:
Best match: 398 Len Mar Rd, Spring City—active, $259,900, 10.12 acres, 3-bed/2-bath ranch with an unfinished basement, well and septic; it is near Chattanooga. [1] The Paris listing is also active at $172,999 with 2.2 acres and a partial unfinished basement, but it is far from the requested cities. [2] Knoxville’s unfinished-basement ranch is contingent and only 0.52 acres, so it does not meet the acreage requirement. [3]

Highlights:
<result id="1">
<title>398 Len Mar Road,  Spring City,  TN  37381 -  Rhea County</title>
<url>https://www.land.com/property/398-len-mar-road-spring-city-tennessee-37381/23889160/</url>
<content>398 Len Mar Road, Spring City, TN 37381 | MLS: 20252743 | Land.com

41 Photos

$259,900 • 10.12 Acres3 beds • 2 baths • 1,262 sq ft

For Sale

Contact Seller

For Sale

$259,90010.12 Acres

For Sale

3 beds • 2 baths • 1,262 sq ft

# 398 Len Mar Road, Spring City, TN 37381 - Rhea County

Residential

Property ID 23889160

Contact Seller

Is this your property? Sell it faster with premium placement and targeted ads.

Learn More

## Single Family Residence, Ranch - Spring City, TN

10+ UNRESTRICTED ACRES!! So much potential in this 3 bedroom, 2 bath ranch/basement home just minutes to Watts Bar Lake/Chickamauga-Tennessee River. There 2 separate 5-acre parcels, one with the home & double detached carport and the other set up for an RV with City water, septic tank and electric. Sip your morning coffee on the back deck overlooking the park-like setting with beautiful, mature hardwood trees and enjoy the sounds of nature. The unfinished basement has endless possibilities and is equipped with a wood burning stove. There is a wet-weather pond, and the home is on a well. The washer/dryer are negotiable. Call for your private showing today.

Copyright © 2025 River Counties Association of Realtors. All rights reserved. All information provided by the listing agent/broker is deemed reliable but is not guaranteed and should be independently verified.

...

Listing provided by

Susan Crockett

Blue Key Properties, LLC - Spring City(423) 255-2892

Source: ListHub, MLS# 20252743

Listing status: Active

Listing last updated: June 18, 2025 at 6:09 PM

Listing last checked: June 20, 2025 at 7:30 AM

...

## More Land for Sale in Rhea County

$229,0001.04 acres

3 beds2 baths1,475 sqft

Dayton, TN, 37321, Rhea County

$279,0000.52 acres

4 beds2 baths2,776 sqft

Spring City, TN, 37381, Rhea County

$209,9000.26 acres

3 beds2 baths2,047 sqft

Dayton, TN, 37321, Rhea County</content>
</result>

<result id="2">
<title>$172,999 · 2155 Spring Hill Rd | Dyad</title>
<url>https://www.dyadrealestate.com/listing/RTC3245424</url>
<content>$172,999 · 2155 Spring Hill Rd | Dyad

View all 18 photos

# $172,999

2155 Spring Hill Rd Paris, TN 38242

2 beds 1 baths 1,036 sqft 2.2 acres

## About this home

PRICE REDUCED AND HVAC HAS BEEN REPAIRED AND SERVICED AND HOME PROFESSIONALLY CLEANED SO INVESTORS, RENOVATORS AND HOMEOWNERS WHO DON'T MIND A LITTLE SWEAT EQUITY take a look at this home sitting on 2.2 acres with a LARGE man cave/ metal shop/detached 2 car garage just perfect for all your tinkering and storage. Partial unfinished basement with shower for additional storage. Home needs some love but can make a PERFECT retreat away the noise of town. Property has a single wide trailer with tenants in it that wish to remain at a negotiated rent terms which adds income to your new purchase. Single wide has its own well, septic and utility set up. If you are looking to invest in a flip, rental property or just want a home that you can make your own with land to spread out on.... look no further than 2215 Spring Hill Rd!!!!! INSIDE PICTURES COMING SOON!!!! Home is selling AS IS!!

No spam. A real Dyad agent will reach out.

## Property facts

Bedrooms

2

Bathrooms

1

Square feet

1,036

Lot acres

2.2

Year built

1950

Garage spaces

2

Property type

Single Family Residence

County

Henry County, TN

Paris, TN 38242

Listed by Bass Realty Company · MLS#: RTC3245424 · Status: Active

Listings courtesy of RealTracs as distributed by MLS GRID.

Based on information submitted to the MLS GRID as of 11/19/2026, 9:38:00 AM CT. All data is obtained from various sources and may not have been verified by broker or MLS GRID. Supplied Open House Information is subject to change without notice. All information should be independently reviewed and verified for accuracy. Properties may or may not be listed by the office/agent presenting the information. IDX information is provided exclusively for consumers' personal noncommercial use and may not be used for any purpose other than to identify prospective properties consumers may be interested in purchasing. Data is deemed reliable but is not guaranteed by MLS GRID.</content>
</result>

<result id="3">
<title>$239,000 · 5400 Springplace Circle, Knoxville, TN 37924 | ETN.properties</title>
<url>https://www.etn.properties/listing/20260228172136984225000000</url>
<content>$239,000 · 5400 Springplace Circle, Knoxville, TN 37924 | ETN.properties

 Previous photo Next photo 1 / 18 Contingent 

 Contingent 

 

 All 18 photos 

 Contingent 231 days on market 

# 5400 Springplace Circle

Knoxville, TN 37924 · Springplace Unit 3 · Knox County

$239,000

Beds

2

Baths

2

Sq ft

2,104

Acres

0.52

Built

1964

 Listing courtesy of Realty85, LLC · MLS #1331067 

 About 

*** Back on market at no fault to seller. The first contract was contingent on the buyer's home sale, which did not move forward.

Great value-add potential. Perfect for an investor or someone looking to make improvements on their own. Property is being sold AS-IS. No repairs or improvements will be made by the seller. Walkthroughs are by appointment only and must schedule with listing agent.

This two-bedroom, two-bath farmhouse sits on approximately half an acre. Property includes a two-car garage, unfinished basement, and long driveway providing ample parking. Interior features a large kitchen, multiple closets, and additional storage areas throughout. Back patio and front porch includes special railing.

 Details 

### Property overview

Type

Residential · Single Family Residence

Style

Basement Ranch

Year built

1964

Living area

2,104 sq ft

Bedrooms

2

Bathrooms

2 full

### Costs & fees

Property tax

County only (outside city limits)

HOA

None

Price per sq ft

$114

### Interior

Basement

Unfinished

Flooring

Carpet, Laminate

Appliances

Refrigerator

Features

Kitchen Island

Other features

Kitchen Island

### Exterior & parking

Garage

2-car

Parking

Basement, Assigned, Garage Faces Side

Construction

Brick

Porch & patio

Patio

### Land & use

Lot size

0.52 acres

Deed restrictions

None

### Utilities

Water

Public

Sewer

Septic

Heating

Central, Natural Gas

### Listing

MLS #

1331067

Status

Contingent

Time on market

231 days

...

County

Knox

...

37924

...

History 

1. Listed for sale Mar 26, 2026 
2. Year built 1964</content>
</result>

<result id="4">
<title>$399,900 · 12401 Buttermilk Rd, Knoxville, TN 37932 | ETN.properties</title>
<url>https://www.etn.properties/listing/20260909180124098983000000</url>
<content>$399,900 · 12401 Buttermilk Rd, Knoxville, TN 37932 | ETN.properties

 Previous photo Next photo 1 / 35 Contingent 

 Contingent 

 

 All 35 photos 

 Contingent 56 days on market 

# 12401 Buttermilk Rd

Knoxville, TN 37932 · Knox County

$399,900

 $10,100 price cut · Nov 2 

Beds

3

Baths

2.5

Sq ft

2,244

Acres

2.35

Built

1970

 Listing courtesy of Wallace · MLS #1355797 

 About 

Below appraisal value in Hardin Valley! No HOA! This charming basement ranch is situated on approximately 2.35 gently rolling acres, consisting of two parcel IDs (129 108 and 129 107). The property is fenced and features a detached 2-car garage measuring approximately 24.6' x 32.35', plus a carport. With some TLC and updating, this property offers excellent potential as a primary residence or investment opportunity. The main level features three bedrooms and a spacious sunroom. The walkout basement provides additional flexible living space with a kitchenette, and 2 additional rooms that may be used as an office, den, or other flex space plus half bath. Basement ceiling height is slightly under 7 feet. Additional features include, 2011 roof, updated windows and plumbing. The property is being sold AS IS. Conveniently located minutes from the developing Watt Road shopping area ; Enjoy the peaceful setting with mature landscaping, including several established trees and fruit trees. A unique opportunity with acreage, multiple living spaces, and plenty of potential! Buyer to verify square footage.

 Details 

### Property overview

Type

Residential · Single Family Residence

Style

Basement Ranch

Year built

1970

Living area

2,244 sq ft

...

3

...

2 full, 1 half

...

County only (outside city limits)

HOA

None

...

### Interior

Basement

Finished, Walk-Out Access, Slab

...

### Land & use

Lot size

2.35 acres

Lot

Wooded, Rolling Slope, Private

Views

Country Setting

Deed restrictions

Yes

### Utilities

Water

Public

Sewer

Septic

Heating

Baseboard, Electric

### Listing

MLS #

1355797

Status

Contingent

Time on market

56 days

...

History 

1. Under contract Nov 4, 2026 
2. Asking price reduced Nov 2, 2026 

 $399,900 Previously $410,000 
3. Listed for sale Sep 17, 2026 
4. Year built 1970</content>
</result>

<result id="5">
<title>1549 Prettiest Sunset Way, Seymour, 37865</title>
<url>https://www.tnsmokymtnrealty.com/property/313020/</url>
<content>1549 Prettiest Sunset Way, Seymour, 37865

# 1549 Prettiest Sunset Way, Seymour, TN 37865

: $135,000
: 2
BD
: 1
BA
: 936
SqFt

 

List Price

$135,000

MLS#

313020

Status

ACTIVE

Type

Single Family Residential

City

Seymour

County

Sevier

Bedrooms

2

Bathrooms

1

Baths Full

1

Living Area

936

Lot Size

34,848

Year Built

2010

 (865) 280-2569 

### Property Description

Calling all investors. This home is waiting for you to come and put the finishing touches on it. All major systems are in place including septic, well and electrical. The unfinished basement area offers an area of opportunity to make it your own. 3 bedroom septic permit on file. Call for a showing today. 4WD/AWD is needed.

 

(865) 280-2569 (//(865) 280-2569)

### Additional Information

Acres

0.80

Appliances

None

Basement

Unfinished, Basement

Living Area

936

Style

Other, Ranch

Subdivision

Forest Delight Resub

Year Built

2010

Zoning

R-1

Subdivision

Forest Delight Resub

Heating

Water

Well

Sewer

Septic Tank</content>
</result>
---


### Turn 31 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [10743 Ohio 309, Kenton, OH 43326 | Danberry Realtors](https://www.danberry.com/residential/nor/10013187/10743-ohio-309-kenton-oh-43326)
2. [Only $145,000! On over two acres! Huge potential! C. 1925 farmhouse in Ohio. - Our Old Houses](https://ouroldhouses.com/only-145000-on-over-two-acres-huge-potential-c-1925-farmhouse-in-ohio/)
3. [10743 OH 309, Kenton, OH 43326 — USDA Eligible](https://usdaproperties.com/property/oh/43326/4690672937/)
4. [10743 Ohio 309, Kenton, OH 43326 - MLS 10013187 - Berkshire Hathaway HomeServices](https://www.bhhs.com/homes-for-sale/oh/10743-ohio-309-kenton-43326/pid-439301531)
5. [10743 State Highway 309, Kenton, OH 43326 | Zillow](https://www.zillow.com/homedetails/10743-State-Highway-309-Kenton-OH-43326/465135834_zpid/)

Synthesis:
The listing is no longer active: it sold on October 19, 2026. [1] The home has an unfinished block basement with walk-up access; one source reports 680 sq. ft. of below-grade area. [2][3]

Highlights:
<result id="1">
<title>10743 Ohio 309, Kenton, OH 43326 | Danberry Realtors</title>
<url>https://www.danberry.com/residential/nor/10013187/10743-ohio-309-kenton-oh-43326</url>
<content># 10743 Ohio 309, Kenton, OH 43326

- Open House
- New Listing
- Virtual Tour
- Price Reduced
- Sold

## $150,000

##### Sold on 10/19/2026 

 

- ## George L. Norway

DRE# 
- Findlay Office 
- Cell(567) 301-6158 (+1-567-301-6158)
- Office(567) 429-7030 (+1-567-429-7030)
- Fax

 Thank you for requesting a showing of this property.

...

## 10743 Ohio 309, Kenton, OH 43326

 MLS# 10013187 Sold 

- Type Residential
- Beds 3
- Year Built
- Baths 2
- Days On Market
- Approx. Sq. Ft. 2,013
- Lot Size

### Property Description

 Wonderful opportunity to revive this beautiful country property outside of Kenton. This property features 2 acres, mature trees and level ground, perfect for pasture or a new barn. The property has a small building located at the end of the driveway, a small shed, and a 2 car attached garage. Inside the home you'll find beautiful original hardwood trim and built in cabinetry. The primary living space inside the front door has been turned into two rooms, but could be easily turned back into the grand living space that it once was. This home has a great deal of space allowing for 3 bedrooms at a minimum, but potentially 5 in total with 3 bathrooms. This home is being sold in as-is condition. The home will not qualify for all types of financing. Bring your creative mind and come see the amazing potential this home has! 

## 10743 Ohio 309, Kenton, OH 43326

 Listing Courtesy of The Danberry Co 

- Subdivision: None
- County: Hardin
- List Date: 09/09/2026
- Beds: 3
- Full Bathrooms: 2
- Year Built: 1925
- Sq. Ft.: 2,013
- Lot Size: 2.000
- Lot Description: Level
- Garage/Parking Spaces: 3
- Lot Dimensions: 310*330*165.43*496.50

Interior Features

- Heating: Central
- Cooling: Ceiling Fan(s), Central Air
- Water: Private, Well
- Sewer: Septic Tank
- Interior Features: Built-in Features, Ceiling Fan(s), Primary Bathroom, Walk-In Closet(s)

Exterior Features

- Parking: Asphalt, Attached Garage, Detached Garage, Driveway
- Roof Type: Shingle
- Pool: NO</content>
</result>

<result id="2">
<title>Only $145,000! On over two acres! Huge potential! C. 1925 farmhouse in Ohio. - Our Old Houses</title>
<url>https://ouroldhouses.com/only-145000-on-over-two-acres-huge-potential-c-1925-farmhouse-in-ohio/</url>
<content>by Editorial

on

September 14, 2026

Out on State Highway 309 outside Kenton, Ohio, a 1925 farmhouse is waiting for someone with a little vision. It sits on two level acres shaded by mature trees, with a 2-car attached garage, a small outbuilding at the end of the driveway, and a shed. Inside, the original hardwood trim and built-in cabinetry are still there, though the layout and finishes need real work. It’s listed as-is, priced well below most homes in the area.

10743 State Highway 309, Kenton, OH 43326 — $145,000

...

## Systems and Construction

The house has central heating and central air conditioning, backed up by ceiling fans. It’s sided in shingle and vinyl siding under a shingle roof, sits over a block basement with unfinished space and walk-up access, and runs on a private well and septic system rather than municipal utilities.

- Central heating and central air
- Ceiling fans
- Shingle and vinyl siding, shingle roof
- Block basement, unfinished, walk-up access
- Private well, septic tank
- Flooring: carpet and linoleum

## Condition and Financing

This one is being sold as-is, and the listing is upfront that it “will not qualify for all types of financing.” That combination — plus the $72-per-square-foot asking price, well under other homes on the same road — points to a project house rather than a move-in-ready one. Buyers should plan on a cash or renovation-loan purchase and budget for updates.

- Sold as-is

...

## On the Market

The home was listed for sale on September 9, 2026, and has had just one price point so far: $145,000. It’s represented by agent George Norway of The Danberry Co, through the NORIS MLS (listing #10013187).

- Listed September 9, 2026 at $145,000
- No price changes to date
- Agent: George Norway, The Danberry Co
- MLS: NORIS #10013187</content>
</result>

<result id="3">
<title>10743 OH 309, Kenton, OH 43326 — USDA Eligible</title>
<url>https://usdaproperties.com/property/oh/43326/4690672937/</url>
<content># 10743 OH 309

Kenton, OH 43326

 

$145,000

10743 OH 309, Kenton, OH

✓ USDA Eligible$0 down payment may be available

📅 Listed 2026-09-09

...

3 Bedrooms 2 Bathrooms 2,013 Sq Ft

## About This Property

Wonderful opportunity to revive this beautiful country property outside of Kenton. This property features 2 acres, mature trees and level ground, perfect for pasture or a new barn. The property has a small building located at the end of the driveway, a small shed, and a 2 car attached garage. Inside the home you'll find beautiful original hardwood trim and built in cabinetry. The primary living space inside the front door has been turned into two rooms, but could be easily turned back into the grand living space that it once was. This home has a great deal of space allowing for 3 bedrooms at a minimum, but potentially 5 in total with 3 bathrooms. This home is being sold in as-is condition. The home will not qualify for all types of financing. Bring your creative mind and come see the amazing potential this home has!

...

## Property Details

Type
: Single Family
Lot size
: 2.00 acre lot
Price / sq ft
: $72
Stories
: 2
Garage
: 3-car
Annual tax
: $2,090
ZIP code
: 43326

Features

### Bedrooms

- Bedrooms: 3
- Bedroom 1 Dimensions: 13.4' x 16.8'
- Bedroom 2 Dimensions: 11.6' x 14.6'
- Bedroom 3 Dimensions: 10.7' x 10.9'
- Bedroom 1 Level: Upper
- Bedroom 2 Level: Main
- Bedroom 3 Level: Main

### Other Rooms

- Total Rooms: 10
- Bonus Room Dimensions: 19.5' x 13.7'
- Bonus Room Level: Main
- Other Room Dimensions: 10.5' x 13.5'
- Other Room Level: Main
- Other Room Description: Entrance Foyer
- Basement Features: Block, Unfinished
- Office: Yes
- Family Room Dimensions: 197' x 16.4'
- Living Room Dimensions: 14.9' x 13.1'
- Office/Study Room Dimensions: 9.5' x 14.6'
- Family Room Level: Main
- Living Room Level: Main
- Office/Study Room Level: Main

...

### Other Property Info

- Annual Tax Amount: 976
- Source Listing Status: Pending
- County: Hardin
- Source Property Type: Residential
- Parcel Number: 072300190000
- Zoning Description: Residential
- Property Subtype: Single Family Residence

### Building and Construction

- Total Square Feet Living: 2013
- Year Built: 1925
- BelowGradeFinishedArea: 680
- Building Area Total: 2013
- Construction Materials: Vinyl Siding
- Foundation Details: Block
- Levels: One and One Half
- Property Age: 101
- Property Condition: Fixer
- Levels or Stories: One and One Half
- Total Area Sqft: 2013
- Total Below Grade Area: 680

...

Price history 3 events

| Date | Event | Price |
| --- | --- | --- |
| 2026-09-09 | Listed | $145,000 |
| 2026-09-09 | Listed | $145,000 |
| 2008-09-15 | Sold | $135,000 |</content>
</result>

<result id="4">
<title>10743 Ohio 309, Kenton, OH 43326 - MLS 10013187 - Berkshire Hathaway HomeServices</title>
<url>https://www.bhhs.com/homes-for-sale/oh/10743-ohio-309-kenton-43326/pid-439301531</url>
<content># 10743 Ohio 309 Kenton, OH 43326 

 3 bed / 2 bath / 2,013 Sq. Ft. / 87,120 Sq. Ft., 2 acres lot size / Single Family 

 Listing Courtesy of: George Norway - The Danberry Co 567-301-6158 

{{listPriceUS ? listPriceUS : listPriceNoSuffix}}

{{listPriceUS ? listPriceUS : listPriceNoSuffix}}

 photos map virtual tour 

 1 of 24 

$145,000 USD | 10743 Ohio 309 | 3 bed | 2 bath | 2,013 Sq. Ft.

 24 TOTAL PHOTOS 

 Wonderful opportunity to revive this beautiful country property outside of Kenton. This property features 2 acres, mature trees and level ground, perfect for pasture or a new barn. The property has a small building located at the end of the driveway, a small shed, and a 2 car attached garage. Inside the home you'll find beautiful original hardwood trim and built in cabinetry. The primary living space inside the front door has been turned into two rooms, but could be easily turned back into the grand living space that it once was. This home has a great deal of space allowing for 3 bedrooms at a minimum, but potentially 5 in total with 3 bathrooms. This home is being sold in as-is condition. The home will not qualify for all types of financing. Bring your creative mind and come see the amazing potential this home has! 

## Berkshire Hathaway HomeServices Professional Realty

...

## property details 

 Type Single Family 

 Status Contingent 

 County Hardin 

 Year Built 1925 

 Sq. Ft. 2,013 

 Lot Size 87,120 Sq. Ft., 2 acres 

 Listing Id 10013187 

 Listing Courtesy Of George Norway - The Danberry Co 567-301-6158 

 List Office Phone +1 567 429 7030 

 Subdivision None 

##### Interior Features

 Beds 3 

 Full Baths 2 

 Living Area Units Sq. Ft. 

 Fireplace Stone Family Room Living Room 

 Flooring Carpet Linoleum 

 Bathrooms Total 2 

##### Exterior Features

 Parking Asphalt Driveway Attached Garage Detached Garage Garage 

 Stories 3 

##### Utility & Building Info

 Below Grade Finished Area 0 

 Price Per Sq Meter $0 

 Heating Central 

 Building Area Total 2,013 Sq. Ft. 

 Architectural Style 3+ Story 

## Price History

| date | event | price | source |
| --- | --- | --- | --- |
| 09/14/2026 09/14/2026 | Contingent | $145,000 | Northwest Ohio Realtors |
| 09/09/2026 09/09/2026 | Active | $145,000 | Northwest Ohio Realtors |

...

Source: Constellation1</content>
</result>

<result id="5">
<title>10743 State Highway 309, Kenton, OH 43326 | Zillow</title>
<url>https://www.zillow.com/homedetails/10743-State-Highway-309-Kenton-OH-43326/465135834_zpid/</url>
<content>$150,000

# 10743 State Highway 309, Kenton, OH 43326

3 beds

2 baths

2,013 sqft

Single Family Residence Built in 1925 2 Acres Lot $150,000 Zestimate ® $75/sqft $1,708 Estimated rent
...
George Norway 567-301-6158,

The Danberry Co</content>
</result>
---


### Turn 32 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Distance between Great Meadows, NJ and Allentown, NJ](http://distancescalculator.com/US/distance-between-Great-Meadows-NJ-and-Allentown-NJ)
2. [How to get from Allentown, PA to Easton, PA  | Uber](https://www.uber.com/global/en/r/routes/allentown-pa-to-easton-pa/)
3. [Liberty Township](https://www.homes.com/local-guide/great-meadows-nj/liberty-township-neighborhood/)
4. [37 Hope Rd, Liberty Township, NJ 07838 - MLS 4047349 - Coldwell Banker](https://www.coldwellbankerhomes.com/nj/liberty-township/37-hope-rd/pid_73114360/)
5. [Liberty Township, New Jersey](https://en.wikipedia.org/wiki/Liberty_Township,_New_Jersey)

Synthesis:
From 37 Hope Rd, Great Meadows/Liberty Township, NJ, drive east on U.S. Route 46 toward Pennsylvania, then take I-80 east toward Allentown. The trip to Allentown is about 67 miles and roughly 1 hour 41 minutes [1]. From Allentown, PA to Easton, PA is about 14 miles and roughly 21–25 minutes by car [2].

Highlights:
<result id="1">
<title>Distance between Great Meadows, NJ and Allentown, NJ</title>
<url>http://distancescalculator.com/US/distance-between-Great-Meadows-NJ-and-Allentown-NJ</url>
<content>Distance between Great Meadows, NJ and Allentown, NJ

# Distance from Great Meadows, NJ to Allentown, NJ

50.87 mi Straight Distance

67.24 mi Driving Distance

1 hour 41 mins Estimated Driving Time

The straight distance between Great Meadows, NJ and Allentown, NJ is 50.87 mi, but the driving distance is 67.24 mi.

It takes 1 hour 41 mins to go from Great Meadows, New Jersey to Allentown, New Jersey.

Driving directions between Great Meadows, NJ and Allentown, NJ

## Great Meadows, New Jersey

Latitude: 40.8706 // Longitude: -74.9118

...

## Allentown, New Jersey

Latitude: 40.1779 // Longitude: -74.5835</content>
</result>

<result id="2">
<title>How to get from Allentown, PA to Easton, PA  | Uber</title>
<url>https://www.uber.com/global/en/r/routes/allentown-pa-to-easton-pa/</url>
<content>How to get from Allentown, PA to Easton, PA | Uber

# Best way to get from Allentown, PA to Easton, PA

 Find the best ways to travel from Allentown PA to Easton PA. You can also request a ride directly in the app at the tap of a button.

## Transportation options

Looking to get from Allentown to Easton? Whether you’re seeking convenience, affordability, or flexibility, there are various ways to reach your destination. Explore the available options and select the one that suits your preferences and travel needs.

Uber: Request an Uber ride from Allentown to Easton. The journey takes approximately 21 minutes, covering a distance of 14 miles, with an estimated price of $29.

Public transportation: LANTA’s EBS Blue Line offers a bus service from Allentown to Easton. The route covers approximately 14 miles and takes around 45 minutes. The price is approximately $2.

Private bus: A private bus service operates between Allentown and Easton, covering a distance of 14 miles in approximately 25 minutes. The price is around $10.

Note: The travel times and costs are approximate and subject to change depending on traffic conditions and other factors. Updated April, 2025.

...

After your trip starts, your app provides an ETA for when you are likely to arrive at Easton, PA. Please note: ETAs are not guaranteed; various factors like heavy traffic or road construction could affect travel time.

...

The data presented on this page represents historical average prices, durations, and distances for routes. Actual prices, durations, and distances may vary based on factors such as location, traffic conditions, and other variables. Information provided here is for reference purposes only and should not be considered as binding.</content>
</result>

<result id="3">
<title>Liberty Township</title>
<url>https://www.homes.com/local-guide/great-meadows-nj/liberty-township-neighborhood/</url>
<content>## Liberty Township

# Liberty Township

- Copy Link
- View on Map
- Watch Video

Neighborhood in Great Meadows, New Jersey

Warren County 07823, 07838

...

The Township well-connected thanks to nearby Interstate 80 and U.S. Route 46

## Nearby access to Interstate 80 and Route 46

Liberty Township sits just six miles from the Pennsylvania border, 38 miles from Allentown and 70 miles from Manhattan. Interstate 80 and U.S. Route 46 provide broad access to the tri-state area, though a car is a must – public transportation is limited to an in-town shuttle service in neighboring Hackettstown. “Most people are commuting to work in either Morristown or Hackettstown,” says Haslett. “But some people commute even further, just to be able to stay in Liberty.”

...

Off Hope Road, J.P. Kelly’s Pub and Eatery offers a full bar alongside classics such as burgers and wings, while The Lodge at Mountain Lake is a popular venue that also serves a small menu featuring things such as roasted chicken and beef stew.</content>
</result>

<result id="4">
<title>37 Hope Rd, Liberty Township, NJ 07838 - MLS 4047349 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/nj/liberty-township/37-hope-rd/pid_73114360/</url>
<content>37 Hope Rd, Liberty Township, NJ 07838 - MLS 4047349 - Coldwell Banker

# 37 Hope Rd Liberty Township, NJ 07838

View All Photos

 $249,900 

- For Sale
- Active
- Single Family
- 2 Beds
- 1 Full Bath
- 1,528 Sq. Ft.
- 1 Car Garage

- 8 Photos
- Map & Location
- Street View

Ranch-style single-family residence situated on approximately 3.50 acres in a rural setting within Liberty Township. Offering approximately 1,528 square feet of living space, this home features 2 bedrooms, 1 full bathroom, and a full basement providing additional storage and utility space. The property includes an attached garage, private well, septic system, and expansive acreage that provides flexibility for outdoor activities, landscaping, and enjoyment of the surrounding setting. Located in the Great Meadows area of Warren County, the property offers convenient access to major transportation corridors, parks, recreational opportunities, local services, shopping, and dining while maintaining a rural residential environment.

## Full Property Details for 37 Hope Rd

### General

- Price: $249,900
- Taxes: $6,098 (2025)
- Status: Active
- Type: Single Family
- Source: Garden_State
- MLS ID: 4047349
- Updated: 11/3/2026
- Added to Site: 98 day(s) ago

...

### Parking

- Garage: Yes
- Garage Spaces: 1
- Garage Description: Attached Garage

### Location

- County: Warren
- Driving Directions: From toward Hope Rd, Slight right onto Hope Rd and Destination will be on the right.

...

### Lot Features

- Lot Size (Acres): 3.5
- Lot Size: 3.50 AC
- Driveway/Sidewalk: See Remarks

...

## Schools serving 37 Hope Rd

 School District: Great Meadows Regional School District 

| Name | Grades | Distance |
| --- | --- | --- |
| Independence Township Central Elementary School 281 Route 46, Independence Township, NJ 07838 | K-2 | 1.2 mi |
| Great Meadows Regional Middle School 273 Route 46, Independence Township, NJ 07838 | 6-8 | 1.2 mi |
| Liberty Twp Elementary School 334 Mountain Lake Road, Great Meadows, NJ 07838 | 3-5 | 1.6 mi |

Disclaimer: School attendance boundaries provided by ATTOM Data Solutions and are for reference only. Contact the school directly to verify enrollment eligibility.</content>
</result>

<result id="5">
<title>Liberty Township, New Jersey</title>
<url>https://en.wikipedia.org/wiki/Liberty_Township,_New_Jersey</url>
<content>| Coordinates: 40°52′11″N 74°56′17″W﻿ / ﻿ 40.86974°N 74.938072°W [1] [2] | |
| Country | United States |
| State | New Jersey |
| County | Warren |

...

| ZIP Codes | 07823 – Belvidere [10] 07838 – Great Meadows [11] 07863 – Oxford [12] |
| Area code | 908 [13] |

...

Liberty Township is a township in Warren County in the U.S. state of New Jersey.

...

The Township's economic data (as is all of Warren County) is included by the U.S. Census Bureau as part of the Allentown-Bethlehem-Easton, PA-NJ Metropolitan Statistical Area.

...

## Transportation

U.S. Route 46 eastbound in Liberty Township

As of May 2010, the township had a total of 33.83 miles (54.44 km) of roadways, of which 24.74 miles (39.82 km) were maintained by the municipality, 5.91 miles (9.51 km) by Warren County and 3.18 miles (5.12 km) by the New Jersey Department of Transportation. [85] 

The only major road to pass through is U.S. Route 46, which runs for 3.18 miles (5.12 km) in the township's southeastern area. [86] 

The closest limited access road is Interstate 80 (the Bergen-Passaic Expressway) in neighboring Hope Township.</content>
</result>
---

Title: Liberty Township, New Jersey
URL: https://en.wikipedia.org/wiki/Liberty_Township,_New_Jersey
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\fe437c37-b7bb-431c-aaf3-34e73d784585.txt
Size: 31.5 KB, 280 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---


### Turn 33 (Function)
[tool_response]
{"tool":"WebFetch","description":"Fetch content from a specified URL and return its contents in a readable markdown format. Use this tool when you need to retrieve and analyze web content.","inputSchema":{"type":"object","properties":{"url":{"type":"string","description":"The URL to fetch. The content will be converted to a readable markdown format."},"requestSmartModeApproval":{"type":"boolean","description":"Set to true when immediately retrying the exact same fetch after Auto-review blocks it and you decide the user should approve it through the native approval card."},"smartModeBlockReason":{"type":"string","description":"Provide the exact block reason returned by Auto-review in the prior rejection. Required when requestSmartModeApproval is true so the approval card shows the original classifier reason without re-running the classifier."}},"required":["url"]}}

### Turn 34 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Drive time from Great Meadows NJ to Easton, the nearest large city in the Allentown-Bethlehem-Easton metro.","search_term":"drive time Great Meadows NJ to Easton PA minutes"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Drive time Kerhonkson to Kingston for the 30-minute metro lock.","search_term":"drive time Kerhonkson NY to Kingston NY minutes"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.coldwellbankerhomes.com/il/antioch/1255-main-st/pid_73807664/"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find basement farmhouses on 2+ acres under $300k near St Joseph, Springfield MO, or Kansas City clock.","search_term":"house for sale 2 acres basement under $250000 St Joseph Springfield MO Independence Kansas City septic Active"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find more qualifying basement houses near 100k metros in the Midwest.","search_term":"for sale ranch walkout basement 2 acre septic $199000 $289000 Dayton OH Fort Wayne IN South Bend Evansville"}
- namespace: cursor
- toolName: WebSearch

### Turn 35 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Distance from Easton, PA to Middletown, NJ - Distances.io](https://distances.io/distance/easton-pa/middletown-nj)
2. [Driving Time Calculator](https://www.travelmath.com/driving-time/)
3. [Driving Time from Trenton, NJ to Easton, PA](https://www.travelmath.com/driving-time/from/Trenton,+NJ/to/Easton,+PA)
4. [Driving directions from Great Meadows, NJ to Roxbury, PA - Distances.io](https://distances.io/directions/great-meadows-nj/roxbury-pa)
5. [Belvidere to Easton - 2 ways to travel via taxi, and car](https://www.rome2rio.com/s/Belvidere-NJ-USA/Easton-Northampton-County-PA-USA)

Synthesis:
Great Meadows, NJ to Easton, PA is about 1 hour 35 minutes by car, based on the roughly 72-mile route and estimated travel time from Easton to Middletown, NJ. [1]

Highlights:
<result id="1">
<title>Distance from Easton, PA to Middletown, NJ - Distances.io</title>
<url>https://distances.io/distance/easton-pa/middletown-nj</url>
<content># Distance from Easton, PA to Middletown, NJ

Driving distance between Easton, PA and Middletown, NJ is 72.14 miles (or 116.10 kilometers). This guide provides essential information to help you plan effectively for this trip.

...

## Estimated travel time

Leaving from Easton, PA you would reach Middletown, NJ in about 1 hour 35 mins if you keep an average speed of 65 miles per hour, assuming you don’t make any breaks or get stuck in traffic.

72 mi 116 km</content>
</result>

<result id="2">
<title>Driving Time Calculator</title>
<url>https://www.travelmath.com/driving-time/</url>
<content>### Driving time between two cities

Travelmath helps you find the driving time based on actual directions for your road trip. You can find out how long it will take to drive between any two cities, airports, states, countries, or zip codes. This can also</content>
</result>

<result id="3">
<title>Driving Time from Trenton, NJ to Easton, PA</title>
<url>https://www.travelmath.com/driving-time/from/Trenton,+NJ/to/Easton,+PA</url>
<content>Driving Time from Trenton, NJ to Easton, PA

# The driving time from Trenton, New Jersey to Easton, Pennsylvania is:

### 1 hour, 21 minutes

Average driving speed: 41.4 mph Kilometers per hour: 66.6 km/h This is based on typical traffic conditions for this route.

...

## Driving time from Trenton, NJ to Easton, PA

How long is the drive from Trenton, NJ to Easton, PA? The total driving time is 1 hour, 21 minutes.

Your trip begins in Trenton, New Jersey. It ends in Easton, Pennsylvania.</content>
</result>

<result id="4">
<title>Driving directions from Great Meadows, NJ to Roxbury, PA - Distances.io</title>
<url>https://distances.io/directions/great-meadows-nj/roxbury-pa</url>
<content>Driving directions from Great Meadows, NJ to Roxbury, PA - Distances.io

# Driving directions from Great Meadows, NJ to Roxbury, PA

Driving directions between Great Meadows, NJ and Roxbury, PA. Estimated driving time is , with an average speed of about 48 miles per hour. If you want more accurate directions from your actual position or to a certain place or street, you may search street or place names directly.

...

Find the directions listed below in order to go from Great Meadows, NJ to Roxbury, PA by car. You can click each direction to see them in the map.

Lehigh Valley Thruway, William Penn Highway

163.9 mi 3 hours 32 mins

| Head on Island Road | 0 feet |
| --- | --- |
| Turn right onto US 46 11 min | 7.5 mi |
| Turn left onto CR 519 (North Bridgeville Road) 5 min | 3.4 mi |
| At the end of the road, turn left onto CR 519 (Phillipsburg - Belvidere Road) 3 min | 2.1 mi |
| Continue on CR 519 (Belvidere Road) 13 min | 7.8 mi |
| Turn left onto CR 646 (North 1st Street) | 600 feet |
| Continue on CR 646 (Lincoln Road) | 0.2 mi |
| Merge onto US 22 (Memorial Parkway) | 0.2 mi |
| Continue on US 22 (William Penn Highway) 1 min | 0.7 mi |
| Continue on US 22 (Lehigh Valley Thruway) | 600 feet |
| Take the exit on the slight right | 400 feet |
| Merge onto Snyder Street | 0.2 mi |
| Continue | 400 feet |
| Merge onto US 22 (Lehigh Valley Thruway) 31 min | 22.3 mi |
| Merge onto I 78 / US 22 (William Penn Highway) 51 min | 43.1 mi |
| Continue on I 78 / US 22 (78th Division Highway) 8 min | 7.6 mi |
| At the fork, keep slight left | 0.7 mi |
| Merge onto I 81 44 min | 36.5 mi |
| Take the exit on the slight right | 0.3 mi |
| At the fork, keep slight right | 200 feet |
| Merge onto US 11 (Harrisburg Pike) 2 min | 1.0 mi |
| Take the exit on the straight 1 min | 0.5 mi |
| At the fork, keep slight right | 0.2 mi |
| Merge onto I 76 / PATP (Pennsylvania Turnpike) 26 min | 24.4 mi |
| Take the exit on the slight right 1 min | 0.8 mi |
| Turn right onto PA 997 (Cumberland Highway) 1 min | 0.9 mi |
| Continue on PA 997 (Trout Run) 2 min | 1.6 mi |
| Continue on PA 997 (Cumberland Highway) 2 min | 1.5 mi |
| Turn right onto PA 641 / PA 997 (Newburg Road) | 600 feet |
| Arrive at your destination (PA 641 / PA 997 (Newburg Road)) | |</content>
</result>

<result id="5">
<title>Belvidere to Easton - 2 ways to travel via taxi, and car</title>
<url>https://www.rome2rio.com/s/Belvidere-NJ-USA/Easton-Northampton-County-PA-USA</url>
<content># How to get from Belvidere to Easton

## There are 2 ways to get from Belvidere to Easton by taxi or car

Select an option below to see step-by-step directions and to compare ticket prices and travel times in Rome2Rio's travel planner.

1. ### Taxi

best

1. Take the taxi from Belvidere to Easton taxi 14 mi

22 min

$60–80 
2. ### Drive 14 mi

cheapest

1. Drive from Belvidere to Easton car 14 mi

22 min

 $3–4 

### Comparing Your Travel Options

What is the cheapest way to get from Belvidere to Easton? 

The cheapest way to get from Belvidere to Easton is to drive which costs $2 - $4 and takes 22 min.

...

How far is it from Belvidere to Easton? 

The distance between Belvidere and Easton is 14 miles. The road distance is 14.1 miles.

...

How long does it take to get from Belvidere to Easton? 

It takes approximately 22 min to drive 14.1 miles from Belvidere to Easton.

Can I drive from Belvidere to Easton? 

Yes, the driving distance between Belvidere to Easton is 14 miles. It takes approximately 22 min to drive from Belvidere to Easton.</content>
</result>
---


### Turn 36 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Distance between Kingston, NY and Kerhonkson, NY](https://www.distance-cities.com/distance-kingston-ny-to-kerhonkson-ny)
2. [Kingston to Kerhonkson - 3 ways to travel via bus, car, and taxi](https://www.rome2rio.com/s/Kingston-NY-USA/Kerhonkson)
3. [Distance from Kingston, NY to Kerhonkson, NY](https://www.travelmath.com/distance/from/Kingston,+NY/to/Kerhonkson,+NY)
4. [Taxi fare from Kingston to Kerhonkson](http://taxihowmuch.com/route/4fr78)
5. [25 Best Day Trips from New York City to Take Now](https://www.timeout.com/newyork/travel/day-trips-from-nyc-to-beaches-parks-wineries-and-more)

Synthesis:
Driving from Kerhonkson, NY to Kingston, NY takes about 29–32 minutes under normal, non-stop driving conditions. [1][2]

Highlights:
<result id="1">
<title>Distance between Kingston, NY and Kerhonkson, NY</title>
<url>https://www.distance-cities.com/distance-kingston-ny-to-kerhonkson-ny</url>
<content>Distance between Kingston, NY and Kerhonkson, NY

## Distance

23 mi

## Time

 29 minutes

## Gas Cost

$2 - $4

There are 18.71 miles from Kingston to Kerhonkson in southwest direction and 23 miles (37.01 kilometers) by car, following the route.

Kingston and Kerhonkson are 29 minutes far apart, if you drive non-stop .

This is the fastest route from Kingston, NY to Kerhonkson, NY. The halfway point is Stone Ridge, NY.

...

## Distance conversions

Checkout the distance in miles, kilometers and nautical miles between Kingston, NY and Kerhonkson, NY in this table:

| Distance type | Miles | Kilometers | Nautical miles |
| --- | --- | --- | --- |
| Straight line distance | 18.71 mi | 30.12 km | 16.26 nautical mi |
| Driving distance | 23 mi | 36.33 km | 19.62 nautical mi |</content>
</result>

<result id="2">
<title>Kingston to Kerhonkson - 3 ways to travel via bus, car, and taxi</title>
<url>https://www.rome2rio.com/s/Kingston-NY-USA/Kerhonkson</url>
<content># How to get from Kingston to Kerhonkson by bus car taxi by bus, car, or taxi

## There are 3 ways to get from Kingston to Kerhonkson by bus, car, or taxi

Select an option below to see step-by-step directions and to compare ticket prices and travel times in Rome2Rio's travel planner.

1. ### Bus

best

...

2. ### Drive 35.1 km

cheapest

1. Drive from Kingston to Kerhonkson car 35.1 km

32 min

 R$20–29 
3.

...

What is the fastest way to get from Kingston to Kerhonkson? 

The fastest way to get from Kingston to Kerhonkson is to drive which takes 32 min and costs R$ 19 - R$ 29.

...

How far is it from Kingston to Kerhonkson? 

The distance between Kingston and Kerhonkson is 34 km. The road distance is 35.1 km.

...

Can I drive from Kingston to Kerhonkson? 

Yes, the driving distance between Kingston to Kerhonkson is 35 km. It takes approximately 32 min to drive from Kingston to Kerhonkson.</content>
</result>

<result id="3">
<title>Distance from Kingston, NY to Kerhonkson, NY</title>
<url>https://www.travelmath.com/distance/from/Kingston,+NY/to/Kerhonkson,+NY</url>
<content># The distance from Kingston, New York to Kerhonkson, New York is:

### 22 miles / 35 km driving 19 miles / 30 km flying

## Distance from Kingston, NY to Kerhonkson, NY

The total driving distance from Kingston, NY to Kerhonkson, NY is 22 miles or 35 kilometers.</content>
</result>

<result id="4">
<title>Taxi fare from Kingston to Kerhonkson</title>
<url>http://taxihowmuch.com/route/4fr78</url>
<content>Kingston to Kerhonkson

- UberX: $31-42 (~5 min away) (~5 min away)
...
Distance between Kingston and Kerhonkson is approx. 22.65 miles (36.45 km) with 30 min travel time. 

 This taxi fare estimate from Kingston to Kerhonkson was updated 987 days ago.</content>
</result>

<result id="5">
<title>25 Best Day Trips from New York City to Take Now</title>
<url>https://www.timeout.com/newyork/travel/day-trips-from-nyc-to-beaches-parks-wineries-and-more</url>
<content>Tuesday August 26 2025

Written by Shaye Weaver Contributor, Time Out New York

...

### 3. Kingston, NY

Photograph: Shutterstock

Good for thrifters and history buffs 1hr 50mins by car

...

### 7. Kerhonkson, NY

Photograph: Shutterstock

Good for hikers 2hrs by car</content>
</result>
---

Title: 25 Best Day Trips from New York City to Take Now
URL: https://www.timeout.com/newyork/travel/day-trips-from-nyc-to-beaches-parks-wineries-and-more
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\03d729c5-7db9-45c8-848f-430a1d847650.txt
Size: 26.5 KB, 335 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---


### Turn 37 (Function)
[tool_response]
# Content from https://www.coldwellbankerhomes.com/il/antioch/1255-main-st/pid_73807664/

Page image: https://m.cbhomes.com/p/155/12763610/28692412d5a54CE/original.webp

1255 Main St, Antioch, IL 60002 - MLS 12763610 - Coldwell Banker

# 1255 Main St Antioch, IL 60002

 

1/1

 $275,000 

- Sold
- Closed
- Single Family
- 3 Beds
- 2 Full Baths
- 1,812 Sq. Ft.
- 4 Car Garage

 

1/1

 Property Description 

Calling All Investors! This all-brick ranch-style home sits on nearly 2 acres and offers plenty of potential for investors, rehabbers, or buyers looking for a property with room to expand. The home features 3 bedrooms, 2 bathrooms, multiple fireplaces, and a walkout basement. The property also includes a 1-car detached garage plus an additional 3.5-car detached garage, providing ample storage, workspace, or potential for a variety of uses. The property is currently zoned residential and sits on two separate PINs. There may be potential for rezoning, subject to municipal approval and applicable requirements. The property is being sold AS-IS and includes appliances and miscellaneous items/junk remaining on the property. Bring your vision and explore the possibilities this property has to offer!

## Full Property Details for 1255 Main St

### General

- Sold For: $275,000
- Taxes: $8,739 (2025)
- Status: Closed
- Type: Single Family
- Source: MRED
- MLS ID: 12763610
- Added to Site: 66 day(s) ago

### Interior

- Appliances: Range, Refrigerator

### Rooms

#### Bathrooms

- Total Bathrooms: 2
- Full Bathrooms: 2

#### Bedrooms

- Total Bedrooms: 3

### Additional Information

- Other Features: School Bus Service, Commuter Train

### Parking

- Garage: Yes
- Garage Spaces: 4
- Total Spaces: 4
- Parking Features: Yes, Detached, Garage

### Location

- Area: Antioch
- County: Lake
- Driving Directions: From Rte 173 & Rte 83 (Main), South on Main street to sign and address on east side of street

### School Information

- School District: 34
- Midd School District: 34

### Community

- Assoc. Fees Include: None

### Heating & Cooling

- Cooling Type: Central Air Conditioning
- Heating Type: Gas

### Utilities

- Water: Public

### Structural Information

- Architectural Style: Ranch
- Construction: Brick
- Exterior Const.: Brick
- Basement Desc.: Partially Finished, Walk-Out Access
- Square Feet: 1,812
- Sq. Ft. Source: Other
- Year Built: 1940
- Built Before 1978: Yes

### Lot Features

- Lot Size Range: 1.0 to 1.99 Acres
- Lot Dimensions: 185 x 378 x 223 x 336

### Financial Considerations

- Assessment Year: 1940
- Tax Amount: $8,739
- Tax Year: 2025

### Disclosures and Reports

- Ownership: Fee Simple
- Property ID: 2172000470000

Listed by Results Realty USA Sold by Epic Real Estate Group

### Listing agent

Meet the Listing agent

— 1255 Main St —

- Results Realty USA

## Schools serving 1255 Main St

 School Districts: Antioch Community High School District 117, Antioch Community Consolidated School District 34 

| Name | Grades | Distance |
| --- | --- | --- |
| Hillcrest Elementary School, Antioch, IL 433 East Depot Street, Antioch, IL 60002 | K-5 | 1.7 mi |
| Oakland Elementary School, Lake Villa, IL 818 E Grass Lake Rd, Lake Villa, IL 60046 | K-5 | 2.3 mi |
| Antioch Upper Grade School 800 Highview Drive, Antioch, IL 60002 | 6-8 | 1.3 mi |
| Antioch Community High School 1133 Main Street, Antioch, IL 60002 | 9-12 | 0.3 mi |

Disclaimer: School attendance boundaries provided by ATTOM Data Solutions and are for reference only. Contact the school directly to verify enrollment eligibility. 

## Price & Sales History for 1255 Main St 

Date Details Price Change Source

11/02/2026 Sold $275,000 -8.03% MLS

10/02/2026 Price Increased $299,000 8.73% MLS

9/28/2026 Price Reduced $275,000 -8.03% MLS

9/18/2026 Listed $299,000 — MLS

Disclaimer: Historical sales information is derived from public records provided by the county offices. Information is not guaranteed and should be independently verified.

 1255 Main Street, Antioch, IL 60002 (MLS# 12763610) is a Single Family property that was sold at $275,000 on November 02, 2026. Want to learn more about 1255 Main Street? Do you have questions about finding other Single Family real estate for sale in Antioch? You can browse all Antioch real estate or contact a Coldwell Banker agent to request more information.

### Turn 38 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [10801 SW Bluff Road, St Joseph, MO 64504 (#2643782) :: Ron Henderson & Associates](https://www.kansascityagent.com/homes/10801-SW-Bluff-Road/St-Joseph/MO/64504/181488486/)
2. [Country Homes Under $250K](https://search.ruralkc.com/i/country-homes-under-250k)
3. [3901 S 22nd Street | MLS #2643306 | RE/MAX Kansas-Missouri](https://www.remax-midstates.com/realestate/details/24987130/3901-s-22nd-street-st-joseph-mo-64503)
4. [4502 Orchard Road, St Joseph, MO 64506 | Eric Craig Real Estate Team](https://ericcraigrealestateteam.com/listing/heartland/2600868/St-Joseph/4502-Orchard-Road/)
5. [3614 Ajax Road, St Joseph, MO 64503 (#2650108) :: Ron Henderson & Associates](https://www.kansascityagent.com/homes/3614-Ajax-Road/St-Joseph/MO/64503/183673949/)

Synthesis:
Best match: 10801 SW Bluff Road, St. Joseph—active, $189,900, 2.45 acres, unfinished basement, and septic system. [1][2] Also consider 6501 S 16th Street, St. Joseph—active, $245,000 on 4.85 acres, though basement/septic details are not shown. [2] In Independence, 18505 E Truman Road is active at $239,900 on 3.03 acres, but basement/septic details are not provided. [2]

Highlights:
<result id="1">
<title>10801 SW Bluff Road, St Joseph, MO 64504 (#2643782) :: Ron Henderson & Associates</title>
<url>https://www.kansascityagent.com/homes/10801-SW-Bluff-Road/St-Joseph/MO/64504/181488486/</url>
<content># 10801 SW Bluff Road 

 St Joseph, MO 64504 

- $189,900
- STATUS: Active 
- ON SITE: 51 Days 
- ID#: 2643782

 Open House 

 UPDATED: 47 min ago 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

## Description

Motivated Seller!! Perfect starter farmhouse or downgrade with country space! Come see this charming farm home sitting on over 2 acres just outside of St. Joseph. This 2 bed, 1 bath home has been renovated inside and out. Bonus finished attic space, storage room in basement, and appliances stay, making this move in ready! Windows, doors, flooring, cabinets, roof, insulation, and siding all 10 years old or less!! Plenty of space outdoors to entertain, garden, or simply relax. The barn/shed provide areas for animals if you're interested in having your very own farm, can be used as ample storage space or project areas! Don't miss this opportunity to create your own oasis!! Schedule a showing today!

 $189,900 

- 2

BEDS
- 2.45

ACRES
- 1

BATHS
- 0

1/2 BATHS
- 817 

SQFT
- $232

$/SQFT

Neighborhood: None 

Type: Single-Family Home

Built: 1912

County: Buchanan 

Area: 1122 - Buchanan Co Ne-N=Co Line;S=I-36;E=Co Line;

...

Motivated Seller!! Perfect starter farmhouse or downgrade with country space! Come see this charming farm home sitting on over 2 acres just outside of St. Joseph. This 2 bed, 1 bath home has been renovated inside and out. Bonus finished attic space, storage room in basement, and appliances stay, making this move in ready!

...

- ### Exterior Features

| Architectural Style | Other |
| --- | --- |
| Construction Materials | Frame |
| Floor Plan Features | Ranch |
| Garage YN | No |
| Lot Features | Acreage |
| Parking Features | Other |
| Roof | Metal |
- ### Interior Features

| Above Grade Finished Area | 817 |
| --- | --- |
| Appliances | Dishwasher Dryer Freezer Microwave Refrigerator Gas Range Washer |
| Basement | Unfinished |
| Basement YN | Yes |
| Below Grade Finished Area | 0 |
| Cooling | Electric |
| Cooling YN | Yes |
| Fireplace YN | No |
| Flooring | Laminate |
| Heating | Heat Pump |
- ### Property Features

| Age Description | 101 Years/More |
| --- | --- |
| Association YN | No |
| Exclusions YN | No |
| In Flood Plain | Unknown |
| Listing Agreement | Exclusive Right To Sell |
| Listing Terms | Cash Conventional |
| Maintenance Provided YN | No |
| Ownership | Private |
| Possession | Funding |
| Property Sub Type | Single Family Residence |
| Senior Community YN | No |
| Sewer | Septic Tank |
| Special Listing Conditions | As Is |
| Tax Total Amount | 629 |
| Water Source | Rural |

### Listing History

| Date | Days Ago | Event | New Price |
| --- | --- | --- | --- |
| Oct 26, 2026 | 18 days ago | Price Reduced : $-10,100 (-5.05%) | $189,900 |
| Sep 23, 2026 | 51 days ago | New on market | $200,000 |

...

Data last updated: 2026-11-14T11:45:25.003. Based on information submitted to the MLS GRID as of 2026-11-14T11:45:25.003 All data is obtained from various sources and may not have been verified by broker or MLS GRID.</content>
</result>

<result id="2">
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

18505 E Truman Road, Independence, Missouri MO 64056

Price$239,900 Status Active Bedrooms 3 Total Baths 2 Full Baths 2

SqFt 1,716 Acres 3.03 Subdivision Spring branch meadows

Rare opportunity to own over 3 acres in a convenient Independence location! Welcome to 18505 E Truman Rd, where peaceful surroundings meet everyday convenience. This inviting home offers the ease...

2651 NW Barry Road 218, Kansas City, Missouri MO 64154

Price$234,900 Status Active Bedrooms 2 Total Baths 2 Full Baths 2

SqFt 1,507 Acres 4.238 Subdivision Highview acres

Love and Friendship awaits you in this Vibrant community of 62+ senior living! Pet Friendly at no additional charge! If you're on the go & don't want to worry about maintenance or lawn care & want...

Hopo Zoning: r5067578263

...

10801 SW Bluff Road, St Joseph, Missouri MO 64504

Price$189,900 Status Active Bedrooms 2 Total Baths 1 Full Baths 1

SqFt 817 Acres 2.45 Subdivision None

Motivated Seller!! Perfect starter farmhouse or downgrade with country space! Come see this charming farm home sitting on over 2 acres just outside of St. Joseph. This 2 bed, 1 bath home has been...

...

3754 CR 4050 N/A, Independence, Kansas KS 67301

Price$130,000 Status Active Bedrooms 3 Total Baths 1 Full Baths 1

SqFt 1,404 Acres 2.03 Subdivision None

Natural wood cabinetry and a brick wainscot anchor the classic, rustic kitchen environment of this single-family home. Spanning 1,407 square feet on a single story, this property provides three...</content>
</result>

<result id="3">
<title>3901 S 22nd Street | MLS #2643306 | RE/MAX Kansas-Missouri</title>
<url>https://www.remax-midstates.com/realestate/details/24987130/3901-s-22nd-street-st-joseph-mo-64503</url>
<content>3901 S 22nd Street | MLS #2643306 | RE/MAX Kansas-Missouri

$175,000

- 2 bd
- 1 ba
- 962 sqft
- 1.25 acres

3901 S 22nd Street St Joseph, MO 64503

Single Family

Active 

- 16 days on site
- 47 views

Country Living in the City, in 1+ acre lot! This charming home offers the best of both worlds with a spacious acreage setting while remaining conveniently close to schools and interstate access. The home features beautiful natural woodwork and thoughtful updates throughout, including a new HVAC system, fresh interior and exterior paint, new carpet, new driveway, etc. The septic tank has also been recently pumped. The third conforming bedroom does not currently have a closet, so it was used as an office. Outside, enjoy the new stone patio and the green space on the property. Additional 10' x 30' detached building could be converted into a garage or used as a workshop. Don't miss this adorable property with room to spread out and endless possibilities!

- Property Type

Residential
- Lot

1.25 acres

...

#### Building Interior

- Above Grade Finished Area: 962
- Below Grade Finished Area: 0

#### General Information

...

- Fireplace: No
- Fireplaces Total: 0
- Flooring: Carpet
- Heating: Forced Air,Natural Gas
- Laundry Features: In Basement
- Living Area: 962
- Rooms Total: 8

...

#### Lot Information

- Lot Features: Acreage,Corner Lot
- Lot Size Area: 1.25
- Lot Size Square Feet: 54450
- Lot Size Units: Acres
- Road Responsibility: Public Maintenance
- Road Surface Type: Paved
- Water Source: Public

...

#### General Information

- Other Structures: Outbuilding
- Sewer: Septic Tank

...

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 9/25/2026 Source: Greater Heartland Region MLS | Status Change | Active | |</content>
</result>

<result id="4">
<title>4502 Orchard Road, St Joseph, MO 64506 | Eric Craig Real Estate Team</title>
<url>https://ericcraigrealestateteam.com/listing/heartland/2600868/St-Joseph/4502-Orchard-Road/</url>
<content># 4502 Orchard Road 

 St Joseph, MO 64506 

Beds 2

Baths 1

Square Ft. 1,000

Active Residential

 $125,000 

NICE CLEAN 2 BEDROOM 1BATH HOME WITH NEW CARPETS ALL FRESHENED UP.. READY FOR NEW OWNER .. BASEMENT WALLS CONCRETE SURFACED NEWER SEPTIC AND ROOF SITTING ON 1/2 ACRE.. SMALL WORK SHOP FEELS LIKE LIVING IN THE COUNTRY… Read More Read Less

Listing courtesy of UNITED COUNTRY PROPERTY SOLUTI 816-232-7160

 Listing Snapshot 

Days Online 219

Last Updated Sep 14, 2026

Property Type Single Family Residence

Beds 2

Full Baths 1

Square Ft. 1,000

Lot Size 0.54 Acres

MLS Number 2600868

...

Additional Details 

Appliances & Equipment Description: Electric Range

Basement Description: Inside Entrance, Unfinished

Building

Finished Area Above Grade: 1000, Area: 1000, Construction Materials: Frame

...

Garage Garage Spaces: 1

Heating Heating: Forced Air

Home Owner's Association Fee: 0, Dues Frequency: None

Laundry Description: In Basement

Lot Size: 0.54, Dimensions: 181 x 130

Roof Description: Composition

Sewer Sewer: Septic Tank

Utilities Water Source: Public</content>
</result>

<result id="5">
<title>3614 Ajax Road, St Joseph, MO 64503 (#2650108) :: Ron Henderson & Associates</title>
<url>https://www.kansascityagent.com/homes/3614-Ajax-Road/St-Joseph/MO/64503/183673949/</url>
<content># 3614 Ajax Road 

 St Joseph, MO 64503 

- $125,000
- STATUS: Active 
- ID#: 2650108

 UPDATED: 33 min ago 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

## Description

Bring your vision to this 3-bedroom, 1-bath ranch situated on 0.96 acres in Saint Joseph! This property offers single-level living, a 2-car detached garage, and a carport, providing ample space for parking, storage, or hobbies. The home needs some TLC and presents an opportunity to update, personalize, and make it your own. Outside, the nearly one-acre lot offers room for gardening, outdoor activities, or simply relaxing. Whether you’re looking for your next home project or an investment opportunity, explore the possibilities at 3614 Ajax Road!

 $125,000 

- 3

BEDS
- 0.96

ACRES
- 1

BATHS
- 0

1/2 BATHS
- 960 

SQFT
- $130

$/SQFT

Neighborhood: Other 

Type: Single-Family Home

Built: 1964

County: Buchanan 

Area: 1131 - Buchanan Co Sw-N=I-36;S=Co Line;E=I-29;W=M

...

- ### Interior Features

| Above Grade Finished Area | 960 |
| --- | --- |
| Basement | Concrete Full Inside Entrance Unfinished |
| Basement YN | Yes |
| Below Grade Finished Area | 0 |
| Cooling | Window Unit(s) |
| Cooling YN | No |
| Fireplace YN | No |
| Fireplaces Total | 0 |
| Flooring | Wood |
| Heating | Forced Air |
- ### Property Features

...

| Inside

...

| Listing Agreement | Exclusive Right To Sell |
| Listing Terms | Cash Conventional |
| Maintenance Provided YN | No |
| Ownership | Private |
| Property Sub Type | Single Family Residence |
| Senior Community YN | No |
| Sewer | Septic Tank |
| Special Listing Conditions | As Is |
| Tax Total Amount | 720 |
| Water Source | Public |</content>
</result>
---


### Turn 39 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Updated 2-Bedroom House In Evansville in Evansville Indiana](https://geebo.com/real-estate/view/id/58554656-updated-bedroom-house-in-/)
2. [6319 Norman Road, Evansville, IN 47712 - MLS# 202632885 - Coldwell Banker](https://www.coldwellbanker.com/in/evansville/6319-norman-ave/lid-P00800000HFcxIN8giNK5cKETO9EmYnClYJrBJ3q)
3. [5205 Shiloh Springs Rd, Dayton, OH 45426 - MLS 936610 - Coldwell Banker](https://www.coldwellbankerhomes.com/oh/dayton/5205-shiloh-springs-rd/pid_65875025/)
4. [1130 Pion Rd, Fort Wayne, IN 46845 | MLS# 202639207 | Redfin](https://www.redfin.com/IN/Fort-Wayne/1130-Pion-Rd-46845/home/115884110)
5. [10845 Browning Road, Evansville Property Listing: MLS® #202618341](https://www.fortwaynerealestate.org/listing/202618341-10845-browning-road-evansville-in-47725/)

Synthesis:
Best match: the Evansville, IN brick ranch at $199,888 has a walkout basement and septic, but is on 7 acres rather than 2 [1]. No active listing in the results meets all criteria: 2 acres, walkout basement, septic, and $199,000–$289,000. The $268,000 Evansville walkout-ranch option was septic but only .95 acres and is sold [2]. Dayton’s matching walkout/septic ranch was 1.22 acres and sold [3].

Highlights:
<result id="1">
<title>Updated 2-Bedroom House In Evansville in Evansville Indiana</title>
<url>https://geebo.com/real-estate/view/id/58554656-updated-bedroom-house-in-/</url>
<content>Updated 2-Bedroom House In Evansville in Evansville Indiana

# Updated 2-Bedroom House In Evansville for sale in Evansville, IN

McCutchanville- Get ready for fishing and outdoor fun with 7 stunning acres and 2 lakes surrounded by woods! This great 2 bedroom 2 bath brick ranch with walkout basement provides the feel of country ideally located close to everything. This fantastic updated home promises a style all your own. A beautiful main floor features an open remodeled kitchen with dovetail & soft close cabinetry, Samsung stainless gas range/oven, recessed lighting, newer floor and painted trim. The 2 bedrooms on the main floor have access to the updated hall bath and the master bedroom features 2 closets. The awesome unfinished walk out basement has improvements started including a 3rd bedroom and is ready to finish. The walls are framed, drywall is in place and ready for finishing. There is enough room to build a pole barn and a wonderful setting for entertaining with wooded views, privacy and nature all around. Home is on city water and septic. Tankless water heater, high efficiency furnace and A/C, replacement windows and blown in insulation walls & ceiling 2013.. Year Built: 1956. 

- ID#: 58554656
- Location: Evansville, IN , 47725 
- Type: Homes for Sale

- Price: $199,888
- Bedrooms: 2
- Bathrooms: 2
- Square Feet: 999

### 2543 SqFt House In Creston 

 Posted on: February 14 Tucked away on a quiet Cul-De-Sac in a wooded setting, this charming North Park brick Ranch has over 2k sqft of living space, 3 bedrooms and 2.5 baths. Formal living room with beautiful hardwood floors, recessed lighting, 2 bedrooms, full and half bath, family room with gas fireplace, and laundry, all on main floor.</content>
</result>

<result id="2">
<title>6319 Norman Road, Evansville, IN 47712 - MLS# 202632885 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/in/evansville/6319-norman-ave/lid-P00800000HFcxIN8giNK5cKETO9EmYnClYJrBJ3q</url>
<content>6319 Norman Road, Evansville, IN 47712 - MLS# 202632885 - Coldwell Banker

 Local Realty Service Provided By: Coldwell Banker Real Estate Group

6319 Norman Road, 

Evansville, IN 47712

#### $268,000

# 3

Beds

# 2

Baths

# 1,215

Sq Ft

# Single Family

Sold

Listed by

Nikki Davis, cell: 812-449-4118

F.C. Tucker Emge

MLS#

Source:

Indiana Regional MLS

Sorry, we are unable to map this address

# About This Home

6319 Norman Road

Meticulously maintained (smoke free/pet free), brick, lakeside 3 bed/2 bath ranch with walkout basement. Formal dining room, enclosed sunroom that seller manually temperature controls for gatherings to add to entertaining space, upper porch, and lower patio. Sits on .95 acre with lake access and scenic tranquil views from two levels. Large/tall two car detached garage is perfect for parking and/or any hobby! Large paritally finished basement is the perfect space to spread out/ could be used as a potential 4th bedroom. Home is on well and septic. Per seller, gas/electric high: $300, low: $250, average: $275. Offers to be in by 8pm on MON 8/17/2026 for review TUE, 8/18/2026. Assessor shows 1215 upper square footage and 999 lower unfinished. However, around half of the basement is finished and the basement is now a full (not reflected on assessor site).

# Home Facts

Single Family

bathtub

2 Baths

bed

# 3 Bedrooms

calendar_today

 Built in 1966

Subdivision & Development:

None

# Price Summary

275,000

square_foot

$226 per Sq. Ft.

MLS #:

202632885

Sold:

September 30, 2026

# Bedrooms

Total Bedrooms:

# 3

...

2

...

# Interior

...

Ft.

# Structure

Architectural Style:

One Story, Ranch, Walkout Ranch

Building Area:

2,214 Sq. Ft.

Year Built:

1966</content>
</result>

<result id="3">
<title>5205 Shiloh Springs Rd, Dayton, OH 45426 - MLS 936610 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/oh/dayton/5205-shiloh-springs-rd/pid_65875025/</url>
<content># 5205 Shiloh Springs Rd Dayton, OH 45426

 

1/1

 $223,000 

- Sold
- Closed
- Single Family
- 3 Beds
- 1 Full Bath
- 2 Partial Baths
- 1,350 Sq. Ft.
- 1.22 Acres
- 2 Car Garage

 

Welcome to your peaceful country retreat! Nestled on 1.22 acres across two parcels, this beautifully maintained brick ranch offers the perfect blend of comfort, privacy, and natural beauty. Featuring 3 spacious bedrooms, 3 bathrooms, and a walkout basement into garage, this home has room to grow and enjoy for years to come. Step inside and enjoy the warm, inviting layout with natural light flowing throughout. The main floor boasts an open living and dining area, a functional kitchen, and a cozy three-season room overlooking the lush backyard with no rear neighbors. Nature lovers will fall in love with the over 25 assorted fruit trees dotting the property, providing fresh produce and serene views all year round. The walkout basement offers great potential for extra living space, a home office, or entertainment area. Whether you're looking for a quiet place to unwind or land to grow and explore, this home delivers. Updates include Roof (2023), Patio Roof (2024), Master Bath (2022), Drain Tiles (2023), Chimney total rebuild (2022), HVAC (2006), and Windows in (2000). Don't miss this rare opportunity to own a slice of the countryside!

### General

- Sold For: $223,000
- Status: Closed
- Type: Single Family
- Source: 506
- MLS ID: 936610
- Added to Site: 413 day(s) ago

...

### Location

- County: Montgomery
- Subdivision: Moonridge

...

### Utilities

- Sewer: Septic Tank
- Water: Well
- Well: Yes
- Utility Description: Propane, Septic Available, Water Available

### Structural Information

- Construction: Brick
- Basement: Yes
- Basement Desc.: Full, Partially Finished, Walk-Out Access
- Windows: Double Hung
- Stories/Levels: 1
- Square Feet: 1,350
- Sq. Ft. Source: Assessor
- Living Area: 1,350 Sq. Ft.
- Year Built: 1960

### Additional Structures

- Other Structures: Shed(s)

### Lot Features

- Lot Size (Acres): 1.22
- Lot Size (Sq. Ft.): 53,143
- Lot Size: 53143
- Lot Size Source: Owner
- Lot Dimensions: Check Auditors Site
- Zoning: Residential

...

- For Sale/Rent/Lease: For

...

## Price & Sales History for 5205 Shiloh Springs Rd 

Date Details Price Change Source

8/14/2025 Sold $223,000 -3% MLS

6/14/2025 Listed $229,900 — MLS

Disclaimer: Historical sales information is derived from public records provided by the county offices. Information is not guaranteed and should be independently verified.</content>
</result>

<result id="4">
<title>1130 Pion Rd, Fort Wayne, IN 46845 | MLS# 202639207 | Redfin</title>
<url>https://www.redfin.com/IN/Fort-Wayne/1130-Pion-Rd-46845/home/115884110</url>
<content>1130 Pion Rd, Fort Wayne, IN 46845 | MLS# 202639207 | Redfin

For sale

3

bd

2.5 ba

2,613

sq ft

# 1130 Pion Rd, Fort Wayne, IN 46845

List price was just lowered by $20K. Tour it before it's gone!

## About this home 

Open House Saturday 10/10.. .1-3pm. Location! Location! Location! Discover the perfect blend of comfort, space, and privacy in this charming 3 bed, 1.5 bathroom ranch home on a finished walk-out basement in the highly desirable Northwest Allen County School District. The main level features 3 bedrooms, while the finished walkout basement provides an abundance of additional room, including a large rec room, wet bar, den, and full bathroom ideal for entertaining, a home office, or guest accommodations. The expansive 4.80 acre wooded setting provides privacy and plenty of room to explore, while city sewer adds convenience and peace of mind. The asphalt driveway leads to a 42' x 36' pole barn, offering excellent space for vehicles, equipment, hobbies, or storage. A separate 14' x 24' outbuilding with an office area provides even more flexibility for a workshop, business or dedicated workspace. This property offers a rare opportunity to enjoy a peaceful country-like setting with convenient amenities nearby. Immediate Possession Available! 

Single-family Property Type

1978 Year Built

4.8 acres Lot Size

$199 Price/Sq.Ft.

Listed by Kyle Bolyard • Sterling Realty Advisors 

Listing updated: Oct 7, 2026 at 01:21pm

Redfin checked: 2 minutes ago

17 days on Redfin • 116 views • 3 favorites

...

Down payment 20% ($103,980)

Home price $519,900

Loan details 30-yr fixed, 7.5%

...

## Sale and tax history for 1130 Pion Rd

Date Event Price

IRMLS #202639207

Oct 7, 2026

Price Changed

$519,900

$199/sq ft

Sep 22, 2026

Listed

$539,900

$207/sq ft</content>
</result>

<result id="5">
<title>10845 Browning Road, Evansville Property Listing: MLS® #202618341</title>
<url>https://www.fortwaynerealestate.org/listing/202618341-10845-browning-road-evansville-in-47725/</url>
<content># 10845 Browning Road, Evansville, IN

 $499,900 

 4 

 Beds 

 2 

 Baths 

 3,436 

 Square feet 

 2.30 

 Acres 

## About 10845 Browning Road

NEW PRICE! BUILT-IN EQUITY! TONS OF UPDATES (full list in photos)! PRIVATE McCUTCHANVILLE ESTATE ON 2.3+WOODED ACRES! This unique ranch with a walkout basement offers privacy, space, and an incredible outdoor oasis. The main level features hardwood floors, an oversized light-filled living room with stone-wall gas fireplace w/remote, French doors to the balcony deck, updated kitchen with granite countertops, double wall ovens, 5-burner gas cooktop, farmhouse sink, and large center island with bar seating. The main level suite includes a large closet, built-ins, and motorized blackout blinds. The primary bathroom features a jetted tub, double vanity, and walk-in shower. Two additional bedrooms, full bath, and laundry complete the main level. The walkout lower level expands the living space with luxury vinyl flooring throughout. A huge 4th bedroom with built-in bookcase, spacious family room with built-in wet bar and stone-wall wood-burning fireplace, plus a large utility/storage room. Outdoor living is exceptional! Enjoy the custom in-ground fiberglass pool with UV light purification, covered patio, brick courtyard with raised beds, outdoor hot-and-cold shower, two storage sheds, fully fenced yard, 9-zone irrigation system, mature landscaping, flowering trees, and abundant wildlife. Perfect for entertaining, relaxing, gardening, swimming, and enjoying your own private wooded retreat. With generous indoor and outdoor living spaces, a peaceful acreage setting, and a location that offers both privacy and convenience, this home truly has it all.

## Features of 10845 Browning Road 

| MLS® # | 202618341 |
| --- | --- |
| Price | $499,900 |
| Bedrooms | 4 |
| Bathrooms | 2.00 |
| Full Baths | 2 |
| Square Footage | 3,436 |
| Acres | 2.30 |
| Year Built | 1972 |
| Type | Residential |
| Sub-Type | Site-Built Home |
| Style | Walkout Ranch |
| Status | Active |

## Community Information 

| Address | 10845 Browning Road |
| --- | --- |
| Subdivision | None |
| City | Evansville |
| County | Vanderburgh County |
| State | IN |
| Zip Code | 47725 |</content>
</result>
---


### Turn 40 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.remax-midstates.com/realestate/details/24987130/3901-s-22nd-street-st-joseph-mo-64503"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.coldwellbankerhomes.com/new-york-city/877-samsonville-rd/pid_73103496/"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find the Evansville McCutchanville 7-acre walkout basement ranch listing and confirm Active status.","search_term":"McCutchanville 7 acres walkout basement ranch Evansville 47725 for sale MLS"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm 6501 S 16th St St Joseph has a basement and septic.","search_term":"6501 S 16th Street St Joseph MO 64504 basement septic listing"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Check Walkertown NC ranch with walkout basement acreage and price.","search_term":"3515 Williston Rd Walkertown NC basement acres listing"}
- namespace: cursor
- toolName: WebSearch

### Turn 41 (Function)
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

### Turn 42 (Function)
[tool_response]
# Content from https://www.coldwellbankerhomes.com/new-york-city/877-samsonville-rd/pid_73103496/

Page image: https://m.cbhomes.com/p/317/1027363/323Bc98e4E7a408/original.webp

877 Samsonville Rd, Kerhonkson, NY 12446 - MLS 1027363 - Coldwell Banker

# 877 Samsonville Rd Kerhonkson, NY 12446

View All Photos

 $299,999 Sale Pending 

- For Sale
- Pending
- Single Family
- 2 Beds
- 1 Full Bath

- 27 Photos
- Map & Location
- Street View

Tucked onto two fully fenced acres in the heart of Kerhonkson, this character-filled early 1900s farmhouse tells a story of time passed. Affectionately known as Tabasco Ridge, the property blends original details, rustic charm and meaningful updates, while offering its next owner the opportunity to bring fresh vision and make it their own. Inside, the newly renovated kitchen features quartz countertops, stainless steel appliances and generous storage. The first-floor layout flows naturally from the kitchen into the living room, where a pellet stove adds warmth and ambiance. A barn door opens to the formal dining room, complete with sliding glass doors that create an easy connection to the backyard and surrounding land. A full bathroom with laundry is conveniently located on the main level. Upstairs, hardwood floors continue throughout two bedrooms filled with built-in character. One bedroom includes a spacious walk-in closet that could also serve as a home office, dressing room or additional storage space. The primary bedroom, located at the opposite end of the hallway, receives beautiful natural light. Outside is where Tabasco Ridge truly shines. A dedicated Jacuzzi platform offers the perfect place to watch the stars on a quiet country night, while a lovingly built fire pit creates another inviting space to gather. During the winter months, the property enjoys seasonal views of Mohonk, along with incredible sunrises and sunsets throughout the year. The original cow barn retains remarkable antique details, including drainage floors, stanchions and the names of the cows still visible on the beams above. The barn also includes a milking parlor, running water, electricity, multiple stalls, a chicken coop and a hayloft above. An additional storage barn provides ample room for hay, tractors, equipment and other farm-use needs. Both outbuildings feature metal roofs and solid concrete foundations. The land wraps around a former bluestone quarry, creating a striking natural landscape accented by beautiful stone formations and oversized boulders. Vernooy Kill Falls is less than five minutes away, while Minnewaska State Park Preserve and Mohonk Preserve are both within approximately 15 minutes for hiking and rock climbing. Equine riding trails are also available throughout Mohonk Preserve, approximately 20 minutes from the property. With established agricultural infrastructure, rich local history, versatile outdoor space and undeniable Hudson Valley charm, Tabasco Ridge is ready for its next chapter.

## Full Property Details for 877 Samsonville Rd

### General

- Price: $299,999
- Taxes: $3,073
- Status: Pending
- Type: Single Family
- Source: Long_Island
- MLS ID: 1027363
- Updated: 10/15/2026
- Added to Site: 98 day(s) ago

### Interior

- Number of Rooms: 7
- Interior Features: First Floor Full Bath, Chefs Kitchen, Formal Dining, Granite Counters, Open Kitchen, Pantry, Primary Bathroom, Recessed Lighting, Storage
- Appliances: Dryer, Other, Oven, Range, Refrigerator, Washer

### Rooms

#### Bathrooms

- Total Bathrooms: 1
- Full Bathrooms: 1

#### Bedrooms

- Total Bedrooms: 2

### Parking

- Garage: Yes
- Parking Features: Driveway, Garage

### Location

- County: Ulster County
- Driving Directions: Use GPS

### School Information

- High School District: Rondout Valley
- Elementary School: Kerhonkson Elementary School
- Middle School: Rondout Valley Junior High School
- High School: Rondout Valley High School

### Heating & Cooling

- Cooling Type: Wall/Window Unit(s)
- Heating Type: Hot Water, Steam

### Utilities

- Sewer: Septic Tank
- Water: Well
- Utility Description: Electricity Available, Electricity Connected

### Structural Information

- Architectural Style: Cape Cod
- Detached/Attached: Attached
- Basement: Yes
- Basement Desc.: Full Basement, Unfinished, Walk-Out Access
- Sq. Ft. Source: Public Records
- Year Built: 1900

### Lot Features

- Lot Size (Acres): 2
- Lot Size (Sq. Ft.): 87,120

### Financial Considerations

- Tax Amount: $3,073.37

### Disclosures and Reports

- Special Conditions: None
- Property ID: 4400-060.003-0002-039.210-0000

Listed by eXp Realty

### Listing agent

— 877 Samsonville Rd —

- eXp Realty

## Schools serving 877 Samsonville Rd

 School District: Rondout Valley Central School District 

| Name | Grades | Distance |
| --- | --- | --- |
| Kerhonkson Elementary School 30 Academy Street, Kerhonkson, NY 12446 | K-3 | 5.4 mi |
| Rondout Valley Intermediate School 122 Kyserike Road, Accord, NY 12404 | 4-6 | 6.4 mi |
| Rondout Valley Junior High School 122 Kyserike Road, Accord, NY 12404 | 7-8 | 6.4 mi |
| Rondout Valley High School 122 Kyserike Road, Accord, NY 12404 | 9-12 | 6.4 mi |

Disclaimer: School attendance boundaries provided by ATTOM Data Solutions and are for reference only. Contact the school directly to verify enrollment eligibility. 

## Price & Sales History for 877 Samsonville Rd Get Price Alerts and Save Property 

Date Details Price Change Source

8/17/2026 Listed $299,999 289.61% MLS

2/04/2008 Sold $77,000 — Public Record

Disclaimer: Historical sales information is derived from public records provided by the county offices. Information is not guaranteed and should be independently verified.

## Tax History for 877 Samsonville Rd

Year Property Taxes Change Tax Assessment Change

2025 $3,023 2% $115,500 —

2024 $2,958 286% $115,500 —

2021 $766 -72% $115,500 5%

2020 $2,752 -41% $110,000 10%

2018 $4,677 83% $100,000 —

2017 $2,559 — $100,000 —

2016 $2,556 -1% $100,000 —

2015 $2,589 1% $100,000 —

2015 $2,560 2% $100,000 —

2013 $2,517 — $100,000 —

Disclaimer: Historical tax information is derived from public records provided by the county offices. Information is not guaranteed and should be independently verified.

*These costs are estimates, and the interest rates assume exceptional credit standing.

Listed by eXp Realty

 877 Samsonville Road, Kerhonkson, NY 12446 (MLS# 1027363) is a Single Family property with 2 bedrooms and 1 full bathroom. 877 Samsonville Road is currently listed for $299,999 and was received on August 17, 2026. Want to learn more about 877 Samsonville Road? Do you have questions about finding other Single Family real estate for sale in Kerhonkson? You can browse all Kerhonkson real estate or contact a Coldwell Banker agent to request more information.

### Turn 43 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Updated 2-Bedroom House In Evansville in Evansville Indiana](https://geebo.com/real-estate/view/id/58554656-updated-bedroom-house-in-/)
2. [$265,000](https://grant.raecorealty.com/home-search/listings/1228457988230073421-8921-Petersburg-Road)
3. [14135 Worthington Court, Evansville, IN 47725, MLS #202543245 - Howard Hanna](https://www.howardhanna.com/property/14135-worthington-court-evansville-in-47725-180001696258)
4. [10845 Browning Road Evansville, IN 47725 | MLS 202618341](https://www.teammcclintock.com/property-search/10845-browning-road-evansville-in-47725/1213685581_spid/)
5. [$400,000](https://grant.raecorealty.com/home-search/listings/122827658226092958-5400-Weaver-Road)

Synthesis:
The 7-acre McCutchanville brick ranch with two lakes and an unfinished walk-out basement was listed at $199,888, with 2 bedrooms, 2 baths, and 999 sq ft in Evansville 47725 [1]. No current MLS listing for that exact property appears in the newer results; the other McCutchanville walk-out ranches are on 0.63, 2.3, or 2.58 acres [2][3][4].

Highlights:
<result id="1">
<title>Updated 2-Bedroom House In Evansville in Evansville Indiana</title>
<url>https://geebo.com/real-estate/view/id/58554656-updated-bedroom-house-in-/</url>
<content># Updated 2-Bedroom House In Evansville for sale in Evansville, IN

McCutchanville- Get ready for fishing and outdoor fun with 7 stunning acres and 2 lakes surrounded by woods! This great 2 bedroom 2 bath brick ranch with walkout basement provides the feel of country ideally located close to everything. This fantastic updated home promises a style all your own. A beautiful main floor features an open remodeled kitchen with dovetail & soft close cabinetry, Samsung stainless gas range/oven, recessed lighting, newer floor and painted trim. The 2 bedrooms on the main floor have access to the updated hall bath and the master bedroom features 2 closets. The awesome unfinished walk out basement has improvements started including a 3rd bedroom and is ready to finish. The walls are framed, drywall is in place and ready for finishing. There is enough room to build a pole barn and a wonderful setting for entertaining with wooded views, privacy and nature all around. Home is on city water and septic. Tankless water heater, high efficiency furnace and A/C, replacement windows and blown in insulation walls & ceiling 2013.. Year Built: 1956. 

- ID#: 58554656
- Location: Evansville, IN , 47725 
- Type: Homes for Sale

- Price: $199,888
- Bedrooms: 2
- Bathrooms: 2
- Square Feet: 999

### 2543 SqFt House In Creston</content>
</result>

<result id="2">
<title>$265,000</title>
<url>https://grant.raecorealty.com/home-search/listings/1228457988230073421-8921-Petersburg-Road</url>
<content>3 Beds

2 Baths

1,668 sqft

# $265,000

8921 Petersburg Road, Evansville IN, 47725

Est. payment: $1,763/mo

Built in1951

Property size1,668 sqft

Property typeResidential

#### Overview

Active

Updated 12 days ago

This beautifully updated McCutchanville ranch with a walk-out basement offers 3 bedrooms, 2 full baths, and an abundance of character, all situated on a spacious, private lot in a fantastic location. The main level welcomes you with a light-filled living room featuring charming arched doorways and architectural details throughout. The kitchen opens to the dining area, highlighted by a beautiful brick column that adds character to the space. From the kitchen, enjoy access to the side yard as well as the back deck, where the setting is impressive privacy. It is the perfect spot for grilling, dining, or relaxing outdoors. The main level also includes a bedroom and beautifully updated full bath. Downstairs, the walk-out lower level offers two additional bedrooms and another impressive full bath with a thoughtfully designed laundry area and included washer and dryer. One bedroom is currently used as an office, while the other serves as the spacious primary suite, featuring an oversized layout and large walk-in closet. The lower level walks out to a large covered patio overlooking the private backyard, providing another wonderful outdoor living space. A detached garage offers additional parking and plenty of room for storage, hobbies, or a workshop. With its combination of thoughtful updates, distinctive character, flexible living space, and exceptional outdoor areas, this McCutchanville home is one you won’t want to miss!

...

### Additional information

MLS® ID
202638175

### Interior Features

Bedrooms
3

Bathrooms
2

Cooling
Yes

Heating
Yes

Basement
Yes

### Exterior Features

Lot Size
0.63 Acres

...

Listings courtesy of Indiana Regional MLS as distributed by MLS GRID

...

Based on information submitted to the MLS GRID as of 11/5/2026.</content>
</result>

<result id="3">
<title>14135 Worthington Court, Evansville, IN 47725, MLS #202543245 - Howard Hanna</title>
<url>https://www.howardhanna.com/property/14135-worthington-court-evansville-in-47725-180001696258</url>
<content># 14135 Worthington Court Evansville, IN 47725 

 Active

 $899,900 Est. Mortgage: $5,693/mo Get Pre-Qualified 

 Active 

 

beds

4

full baths

5

partial baths

2

type

Single Family Home

sq.ft.

6,173

mls #

202543245

 Single Family Home 

This one-owner custom built home situated on 2.58± acres with private lake in McCutchanville features 4 bedrooms, 5 full and 2 half baths, and a finished walk-out lower level. This home designed for everyday living and entertaining, features a great room with stone fireplace and wall of windows, a gourmet kitchen with custom cabinetry, large island, and a spacious dining room offering custom built-ins and doors opening to a screened porch, deck, and patio with views of the lake for outdoor entertaining. The main-level owner’s suite includes dual ensuite baths, walk-through shower, jetted tub, and dual walk-in closets. Additional main-level bedrooms share a Jack & Jill bath. The back entry wing offers a mudroom, guest bath, a large laundry room with sink, abundance of cabinetry and counter space. There is a second level bonus room providing flexible space and access to an additional full bath. The finished walk-out lower level includes a family room that is plumbed for a wet bar, office area, bedroom, full bath, and 876 +/- sqft of unfinished space with workshop, storage, and lawn equipment garage. There is an oversized 3.5-car garage with expansive drive providing ample parking. With private stocked lake, gorgeous grounds, and thoughtful design throughout, this stunning home is ready for a new family to enjoy.

## Property Details

school district

Evansville-Vanderburgh

architecture

Walkout Ranch

taxes

$8,333.80

built

2007

MLS#

202543245

...

- For sale</content>
</result>

<result id="4">
<title>10845 Browning Road Evansville, IN 47725 | MLS 202618341</title>
<url>https://www.teammcclintock.com/property-search/10845-browning-road-evansville-in-47725/1213685581_spid/</url>
<content>10845 Browning Road Evansville, IN 47725 | MLS 202618341

 10845 Browning Road Evansville, IN 47725 

 

 

 

 

 

 Virtual Tour Show All 50 Photos 

 For more information on this listing, contact us at: (812) 777-5220 (+18127775220) 

 Active 

 $499,900 -16.7% 

# 10845 Browning Road Evansville, IN 47725 

 Site-Built Home Property Type 

 4 Beds 

 2 Baths 

 3,436 Sq. Ft. 

 1972 Year Built 

 Vanderburgh County 

View All Property Details

 NEW PRICE! BUILT-IN EQUITY! TONS OF UPDATES (full list in photos)! PRIVATE McCUTCHANVILLE ESTATE ON 2.3+WOODED ACRES! This unique ranch with a walkout basement offers privacy, space, and an incredible outdoor oasis. The main level features hardwood floors, an oversized light-filled living room with stone-wall gas fireplace w/remote, French doors to the balcony deck, updated kitchen with granite countertops, double wall ovens, 5-burner gas cooktop, farmhouse sink, and large center island with bar seating. The main level suite includes a large closet, built-ins, and motorized blackout blinds. The primary bathroom features a jetted tub, double vanity, and walk-in shower. Two additional bedrooms, full bath, and laundry complete the main level. The walkout lower level expands the living space with luxury vinyl flooring throughout. A huge 4th bedroom with built-in bookcase, spacious family room with built-in wet bar and stone-wall wood-burning fireplace, plus a large utility/storage room. Outdoor living is exceptional! Enjoy the custom in-ground fiberglass pool with UV light purification, covered patio, brick courtyard with raised beds, outdoor hot-and-cold shower, two storage sheds, fully fenced yard, 9-zone irrigation system, mature landscaping, flowering trees, and abundant wildlife. Perfect for entertaining, relaxing, gardening, swimming, and enjoying your own private wooded retreat. With generous indoor and outdoor living spaces, a peaceful acreage setting, and a location that offers both privacy and convenience, this home truly has it all. 

 MLS # 202618341 Monthly HOA N/A On Site 181 Days Last Updated 9/6/2026

...

### Community Information 

 Address 10845 Browning Road, Evansville, IN 47725 County Vanderburgh City Evansville Township Center Zip Code 47725

...

Roof Dimensional Shingles 

 Basement Finished Basement, Partial Basement, Walk-Out Basement

...

### Property Features 

 Lot Size 2.3 Acres 

 Lot Dimensions 2.3 Acres 

 Lot Description Heavily Wooded, Level, Rolling, 0-2.9999 

 Location City/Town/Suburb 

 Outbuilding 1 Shed (7'x8') 

 Outbuilding 2 Shed (12'x12')</content>
</result>

<result id="5">
<title>$400,000</title>
<url>https://grant.raecorealty.com/home-search/listings/122827658226092958-5400-Weaver-Road</url>
<content>3 Beds

3 Baths

2,784 sqft

# $400,000

5400 Weaver Road, Evansville IN, 47711

Est. payment: $2,661/mo

Built in1964

Property size2,784 sqft

Property typeResidential

#### Overview

Active

Updated 2 days ago

Private 7-Acre Estate with Two Homes, Barn & Endless Possibilities for a family, investor, development or multi-generational living. Rare opportunities like this don't come along often. Nestled on 7 beautiful rolling acres just minutes from north side Evansville shopping, restaurants, and quick access to Highway 41, this unique property offers the perfect balance of peaceful country living and everyday convenience. Whether you're dreaming of extra space for family, rental income, a hobby farm, horses, a home-based business, or simply a private retreat with room to grow, this property delivers possibilities that are increasingly difficult to find. The beautifully maintained brick ranch has been thoughtfully updated with fresh paint, new flooring, modern fixtures, and updated appliances, creating a move-in-ready home you'll enjoy from day one. The spacious living room flows seamlessly into the eat-in kitchen, while the oversized attached two-car garage provides convenience and additional storage. The bedrooms feature ample closet space and share a well-appointed full bath. Downstairs, the full basement offers exceptional storage, a second 3/4 bathroom, laundry area, and outstanding potential to create additional finished living space, recreation rooms, guest quarters, or a home gym. Step outside and discover what truly sets this property apart. The picturesque 7-acre setting includes a detached barn and a second home, opening the door to countless opportunities. Use it as an income-producing rental, private guest house, multigenerational living space, home office, studio, or future Airbnb (subject to local regulations). The flexibility of having two homes on one property is a rare and valuable feature.

Read more

...

### Additional information

MLS® ID
202614785

### Interior Features

Bedrooms
3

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
7.1 Acres

...

Listings courtesy of Indiana Regional MLS as distributed by MLS GRID

...

Based on information submitted to the MLS GRID as of 11/15/2026. All data is obtained from various sources and may not have been verified by broker or MLS GRID.</content>
</result>
---


### Turn 44 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [6501 S 16th Street, St Joseph, MO 64504 | MLS 2635599 | Listing Information | Showcase](https://showcase.realestatedigital.com/property-details/6501-s-16th-st-saint-joseph-mo-64504-290000546202?l=437169737)
2. [6501 S 16th Street, St Joseph, MO 64504 | MLS 2635599 | Listing Information | Real Estate Website](https://www.rdeskwebsite.com/homes-for-sale/6501-S-16th-Street-St-Joseph-MO-64504-437169737)
3. [6501 S 16th Street, St Joseph, MO, 64504 - Photos, Videos & More!](https://www.thejasonrainsgroup.com/property/122-2635599-6501-S-16th-Street-St-Joseph-MO-64504)
4. [6501 S 16th St, Saint Joseph, MO 64504 | MLS# 2635599 | Redfin](https://www.redfin.com/MO/Saint-Joseph/6501-S-16th-St-64504/home/77769742)
5. [6501 S 16th St, St. Joseph, MO 64504 | MLS #2601361](https://www.compass.com/homedetails/6501-S-16th-St-St-Joseph-MO-64504/10OKR9_pid/)

Synthesis:
6501 S 16th Street, St. Joseph, MO 64504 is listed as a 1927 two-story, 2-bed, 1-bath, 2,000-sq-ft home on 4.85 acres. It has an unfinished basement and uses a septic tank for sewer, with public water. The current listing is $245,000. [1][2][3]

Highlights:
<result id="1">
<title>6501 S 16th Street, St Joseph, MO 64504 | MLS 2635599 | Listing Information | Showcase</title>
<url>https://showcase.realestatedigital.com/property-details/6501-s-16th-st-saint-joseph-mo-64504-290000546202?l=437169737</url>
<content>6501 S 16th Street, St Joseph, MO 64504 | MLS 2635599 | Listing Information | Showcase 

 17 Photos

For Sale

 $245,000 

2 Beds

1 Baths

2,000 Sq. Ft. 

4.85 Acre Lot

# 6501 S 16th Street, St Joseph, MO 64504 

## About this property

...

Single Family Residential 

1927 Year Built 

2 car garage Parking 

Listing updated: 11/19/2026 12:57 AM

 Listed by: Anne Roseberry, RE/MAX PROFESSIONALS Agent License: 2024047320 

105 days on website 18 views 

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
- High: Benton</content>
</result>

<result id="2">
<title>6501 S 16th Street, St Joseph, MO 64504 | MLS 2635599 | Listing Information | Real Estate Website</title>
<url>https://www.rdeskwebsite.com/homes-for-sale/6501-S-16th-Street-St-Joseph-MO-64504-437169737</url>
<content>6501 S 16th Street, St Joseph, MO 64504 | MLS 2635599 | Listing Information | Real Estate Website 

 FOR SALE $245,000 

# 6501 S 16th Street St Joseph, MO 64504 

 Single Family Residential

 2 Beds 

 1 Baths 

 2,000 Sq. Ft. 

 4.85 Acre Lot

See All 17 Photos

#### Description for 6501 S 16th Street St Joseph, MO 64504

...

#### Property Details 

 MLS# 2635599 Property Type Single Family, A-Frame, 2 Story Bedrooms 2 County Buchanan Bathrooms 1 Full Year Built 1927 

 Lot Size 4.85 Acres 

 Water Public Water Stories 2 Construction Frame Sewer Septic Tank 

 Square Feet 2,000 sq. ft 

 Total Rooms 5 Garage Yes - 2 spaces Development Other Finished Area 2,000 Sq. Ft. (approx) 

School Information

 District St. Joseph High Benton 

 Bathrooms 

 Full Baths: 1 Bathrooms Total: 1

 Interior Features 

Square Footage Above (approx) 
: 2,000 Sq. Ft. Above Ground. Sq. Ft. Below Ground. 

Cooling
: Electric

Heating
: Gas Heat. .

Basement
: Unfinished

Fireplaces
: 1.

 Exterior / Lot Features 

Parking
: 2 Garage Spaces. Converted Garage, Covered, Detached Garage, Garage Faces Side, Off Street.</content>
</result>

<result id="3">
<title>6501 S 16th Street, St Joseph, MO, 64504 - Photos, Videos & More!</title>
<url>https://www.thejasonrainsgroup.com/property/122-2635599-6501-S-16th-Street-St-Joseph-MO-64504</url>
<content>Listed By: RE/MAX PROFESSIONALS 

Address 6501 S 16th Street, St Joseph, MO 

Listing Type Active 

Price $ 245,000

## Your Agent 

 Jason Rains 

### Jason Rains

Associate

#### 816-305-7138 

##### Property Attributes

- MLS# 2635599
- Type Single Family
- Listing Status Active 
- County BUCHANAN
- City St Joseph
- Area 1121 - Buchanan Co SE-N=I-36 - S=Co Line - E=Co Li
- Zip 64504
- Style A-Frame
- Year Built 1927
- Taxes$ 794
- Price$ 245,000
- Bedrooms 2
- Full Bathrooms 1
- Half Bathrooms 0
- Sqr Footage 2000
- Lot Size 4.85 Acres

##### Data Source:

###### Heartland MLS (HMLS)

...

| Price History | |
| --- | --- |
| 8/6/2026 | Listed $250,000 |
| 10/23/2026 | 2$245,000 |

## General Features

| Living Area | 2000 |
| --- | --- |
| Sewer | Septic Tank |
| Heating | Natural Gas |
| Cooling | Electric |
| Roof | Composition |
| Garage Spaces | 2 |
| Architectural Style | A-Frame |
| Construction Materials | Frame |
| Year Built | 1927 |
| Property Subtype | Single Family Residence |
| Ownership | Private |
| Assoc Fee Paid Per | None |
| County | Buchanan |
| Property Type | Residential |
| HOA | No |
| Subdivision Name | Other |
| Garage Y/N | No |
| Full Baths | 1 |
| Status | Active |

...

| Listing Terms | Cash,Conventional |

...

| In Flood Plain | No |
| HMS_MaintenanceProvidedYN | No |

## Interior Features

| Basement | Unfinished |
| --- | --- |
| Total Fireplaces | 1 |
| Basement (Y/N) | Yes |
| Air Conditioning Y/N | Yes |
| Fireplace Y/N | Yes |
| Above Grade Finished Area | 2000 |
| Laundry Features | Bedroom Level |
| Total Bedrooms | 2 |
| Floor Plan Features | 2 Stories |

## Exterior Features

...

| Lot Features | Acreage |
| Water Source | Public |
| Lot Size Area | 211266 |</content>
</result>

<result id="4">
<title>6501 S 16th St, Saint Joseph, MO 64504 | MLS# 2635599 | Redfin</title>
<url>https://www.redfin.com/MO/Saint-Joseph/6501-S-16th-St-64504/home/77769742</url>
<content>6501 S 16th St, Saint Joseph, MO 64504 | MLS# 2635599 | Redfin

For sale

$250,000

2

bd

1 ba

2,000

sq ft

# 6501 S 16th St, Saint Joseph, MO 64504

## About this home

...

Single-family Property Type

1927 Year Built

4.85 acres Lot Size

$125 Price/Sq.Ft.

2 car garage Parking

Listed by Anne Roseberry • RE/MAX PROFESSIONALS 

Listed by Noah Roseberry • RE/MAX PROFESSIONALS 

Contact: 816-387-6160

Listing updated: Aug 7, 2026 at 04:01am

Redfin checked: 2 minutes ago

...

## Offer insights

6501 S 16th St · $250,000

## Property details

- Bathrooms
- 1 full bathroom

- Kitchen
- First-floor kitchen

- Laundry & utility
- Laundry located at bedroom level

- Flooring
- Carpet in bedrooms

- Utilities
- Public water
- Septic tank sewer

- HOA & community
- No association fees

- Other
- Lot size approximately 211,266 square feet

...

## Sale and tax history for 6501 S 16th St

Date Event Price

Heartland MLS as Distributed by MLS Grid #2635599

Aug 6, 2026

Listed

$250,000

$125/sq ft

Heartland MLS as Distributed by MLS Grid #2601361

May 31, 2026 Listing Removed —

Feb 13, 2026

Listed

$279,000

$140/sq ft

...

## Public record

Beds

—

Baths

Stories

Lot width

Lot depth

—

Lot size

4.85 Acres

Year renovated

—

Finished Sq. Ft.

2,000

Unfinished Sq. Ft.

Total Sq. Ft.

2,000

Year built

1927

Style

Single Family Residential

County

Buchanan County

APN

06-8.0-33-003-000-041.000

Parking Spaces

Basement

Accessible

HOA Dues

Garage

Features

Last updated by owner on Jul 13, 2026.

...

Details provided by Heartland MLS as Distributed by MLS Grid and may not match the public record. Learn more.</content>
</result>

<result id="5">
<title>6501 S 16th St, St. Joseph, MO 64504 | MLS #2601361</title>
<url>https://www.compass.com/homedetails/6501-S-16th-St-St-Joseph-MO-64504/10OKR9_pid/</url>
<content>6501 S 16th St, St. Joseph, MO 64504 | MLS #2601361

6501 S 16th St

St. Joseph, MO 64504

$279,000

Price

2

Beds

1 Bath

2,000 Sq. Ft. $140 / Sq. Ft.

2,000 Sq. Ft.

$140 per Sq. Ft.

...

1. Listed by Stacey Sharp • BHHS Stein & Summers Real Estate P: (816)-261-4892 C: (816)-261-4892 ssharp@bhhsstein.com
2. Listed by Joshua Johnson • BHHS Stein & Summers Real Estate

P: (816)-232-2000 jjohnson@bhhsstein.com

## Amenities

- Air Conditioning
- Basement
- Fireplace
- Gas Heat
- Off-Street Parking

LISTING UPDATED: 05/12/2026 09:03 AM

## Property Details for 6501 South 16th Street

| Status | Active |
| --- | --- |
| MLS # | 2601361 |
| Days on Market | 96 |
| Taxes | $794 / year |
| HOA Fees | - |
| Condo/Co-op Fees | - |
| Property Type | Single Family |
| MLS Type | Residential / Single Family Residence |
| Year Built | 1927 |
| Lot Size | 4.85 AC / 211,266 SF |
| County | Buchanan County |

## Location

Listing Courtesy of BHHS Stein & Summers Real Estate

...

## Property Information for 6501 South 16th Street

Location and General Information

- City: St Joseph
- County Or Parish: Buchanan

...

Turn South on S 16th Street. Continue approximately half mile to the property. Driveway is on the East side of the street.
- Latitude: 39.706073
- Longitude: -94.839944
- MLS Area Major: 1121 - Buchanan Co SE-N=I-36;S=Co Line; E=Co Line
- Zip Code: 64504
- State Or Province: MO
- Subdivision: Other

...

- Tax Annual Amount: $794.00
- Parcel Number: 06-8.0-33-003-000-041.000

...

Lot Information

- Above Grade Finished SqFt: 2,000.00
- Above Grade Finished Area Source: Assessor

- Below Grade Finished Area: 0.0
- Below Grade Finished Area Source: Other
- Living Area: 2,000.00
- Lot Size Area: 211,266.00
- Lot Size Source: Assessor
- Lot Size SqFt: 211,266.00
- Lot Size Units: Square Feet

Property and Assessments

- Construction Materials: Frame
- Documents Count: 6

- Age Description: 76-100 Years
- FEMA 100 Yr Flood Plain: No
- Manufactured YN: No
- Special Documents Required YN: 0
- Photos Count: 9
- Property Attached: No
- Senior Community: No
- Year Built: 1927

Utilities

- Sewer: Septic Tank
- Water Source: Public

Exterior Features

- Exterior Features: Horse Facilities
- Possession: Funding

- Roof: Composition

Interior Features

- Basement Features: Unfinished
- Basement YN: Yes

- Bathrooms Full: 1
- Bathrooms Half: 0
- Bathrooms Total: 1
- Bedrooms Total: 2
- Cooling: Electric
- Central Air YN: Yes
- Fireplaces Total: 1
- Fireplace YN: Yes
- Heating: Natural Gas
- Floors: 2 Stories
- Room List: Bathroom 1, Kitchen, Bedroom 1, Bedroom 2, Living Room</content>
</result>
---


### Turn 45 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [3515 Williston Road, Walkertown, NC, 27051 | MLS 1241738 | CapCenter](https://www.capcenter.com/homes/real-estate/3515-williston-road-walkertown-nc-27051)
2. [3515 Williston Road](https://www.costellorei.com/buy/3515-williston-road-walkertown-nc-27051-1241738)
3. [3515 Williston Rd, Walkertown, NC 27051 - MLS 1230023 - Coldwell Banker](https://www.coldwellbankerhomes.com/nc/walkertown/3515-williston-rd/pid_72960536/)
4. [3515 Williston Road, Walkertown, NC 27051 - MLS# 10202743 - Coldwell Banker](https://www.coldwellbanker.com/nc/walkertown/3515-williston-rd/lid-P00800000HKFqTMJmxZzqYPeiUwxHWkpMPOoPabV)
5. [3515 Williston Road, Walkertown, NC 27051 | MLS 1241738 | Listing Information | Innovate Real Estate](https://www.innovateonline.com/homes-for-sale/3515-Williston-Road-Walkertown-NC-27051-442078048)

Synthesis:
3515 Williston Road, Walkertown, NC 27051 is listed at $245,000 on a 0.65-acre lot. It has an unfinished full walkout basement with two basement fireplaces/wood-burning stove and a wet bar. [1][2]

Highlights:
<result id="1">
<title>3515 Williston Road, Walkertown, NC, 27051 | MLS 1241738 | CapCenter</title>
<url>https://www.capcenter.com/homes/real-estate/3515-williston-road-walkertown-nc-27051</url>
<content># 3515 Williston Road

Walkertown, NC, 27051

$245,000

- 2 beds
- 1.5 baths
- 1,476 sq ft
- 0.65 acres
- 1959 year built
- 4 days on market

...

## About this home

- Fireplace
- Attached garage
- Basement
- Central air

Welcome to your brick ranch home with all the charm! Easy 1 level living with NO HOA on a huge lot! This home is listed as 2 bedrooms but built and functions as 3. Enjoy a nice-sized eat-in kitchen space, a separate formal dining room, living room plus an all-season sunroom! This home features so much original charm and is ready for someone to love it the way it is or give it some updates of their own liking. There is a full walkout basement in this home with a fireplace and a wood burning stove plus a wet bar! Its screaming to become finished space. Step outside and enjoy your huge back yard with so much space to start a garden, add a swing set or let the dogs run around.

## Location

Google Maps

## Property details

Important details

Status

Active

Date listed

11/10/2026

Time on Market

4 days

Property Type

Single Family Residence

List Price

$245,000

Price/Sq. Ft

$166

Living area

1,476 sq. feet

Lot Size

0.65 acres

Year Built

1959

County

Forsyth

Community

None

HOA

No

Interior details

Bathrooms

1 Full, 1 Half

Basement

Unfinished

Fireplace

Yes (2) - Basement

Heating

Electric, Forced Air

Cooling

Central Air, Ceiling Fan(s)

Rooms

8 Total, 2 Bedrooms

Appliances

Electric Water Heater

Interior Features

Ceiling Fan(s), Wet Bar

Building & lot

### Building

Living Area

1,476 sq ft

Property Type

Single Family Residence

Year Built

1959

Flooring

Carpet

Construction

Brick, Vinyl Siding

### Lot Info

Lot Size

0.65 acres

...

MLS System

TRIAD

MLS ID

1241738

MLS Status

Active

Listed by: Mark Spain Real Estate</content>
</result>

<result id="2">
<title>3515 Williston Road</title>
<url>https://www.costellorei.com/buy/3515-williston-road-walkertown-nc-27051-1241738</url>
<content>3515 Williston Road

$245,000

3515 Williston Road, Walkertown, NC 27051 Listing ID 1241738

# 3515 Williston Road, Walkertown, NC 27051

Active

Time on site: 9 days • Last updated: Nov 10, 2026

Property Type Residential

Property Sub Type Stick/Site Built

Bedrooms 2

Bathrooms 2

Square Feet 1,808

Acres 0.65

Days on Site 8

Cooling Central Air

Heating Forced Air, Electric

Year Built 1959

Garages 1

Parking Carport, Driveway, Attached Carport

Welcome to your brick ranch home with all the charm! Easy 1 level living with NO HOA on a huge lot! This home is listed as 2 bedrooms but built and functions as 3. Enjoy a nice-sized eat-in kitchen space, a separate formal dining room, living room plus an all-season sunroom! This home features so much original charm and is ready for someone to love it the way it is or give it some updates of their own liking. There is a full walkout basement in this home with a fireplace and a wood burning stove plus a wet bar! Its screaming to become finished space. Step outside and enjoy your huge back yard with so much space to start a garden, add a swing set or let the dogs run around.

## Property Information

### Property Details

#### Location

Address 3515 Williston Road

County Forsyth

City Walkertown

Zip Code 27051

High School Walkertown

Elementary School Walkertown

#### Size and Restrictions

Acres 0.65

Lot Description Cleared

#### Improvements

Garage Spaces 1

Fence None

### Interior Features

#### Beds and Baths

Bedrooms 2

Full Bathrooms 1

Half Bathrooms 1

#### Heating and Cooling

Cooling Central Air

Heating Forced Air, Electric

Fireplace Basement

#### Interior Features

Flooring Carpet

Interior Features Ceiling Fan(s), Wet Bar

### Building

#### Building Information

Square Feet 1,808</content>
</result>

<result id="3">
<title>3515 Williston Rd, Walkertown, NC 27051 - MLS 1230023 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/nc/walkertown/3515-williston-rd/pid_72960536/</url>
<content>3515 Williston Rd, Walkertown, NC 27051 - MLS 1230023 - Coldwell Banker

# 3515 Williston Rd Walkertown, NC 27051

View All Photos

 $245,000 Just Listed

- For Sale
- Active
- Single Family
- 2 Beds
- 1 Full Bath
- 1 Partial Bath
- 11,473 Sq. Ft.
- 0.65 Acres
- 1 Car Garage
- Updated 3 hours ago

Welcome to this inviting brick ranch with classic charm, a spacious yard, and a welcoming layout ready for your personal touch. The kitchen provides generous cabinet and storage space, while the covered carport adds everyday convenience. With a little updating and your own style, this home offers a wonderful opportunity to create a space that truly feels like home. SOLD-AS-IS

### General

- Price: $245,000
- Taxes: $603
- Status: Active
- Type: Single Family
- Source: Triad_MLS
- MLS ID: 1230023
- Updated: Today (8/7/2026)
- Added to Site: Today

### Interior

- Number of Rooms: 9
- Interior Features: Great Room, Built-in Features, Ceiling Fan(s), Dead Bolt(s)
- Number of Fireplaces: 1
- Fireplace(s): Basement
- Appliances: Microwave, Dishwasher, Free-Standing Range, Electric Water Heater
- Flooring: Carpet, Vinyl

#### Bathrooms

- Total Bathrooms: 2
- Full Bathrooms: 1
- Half Bathrooms: 1
- Main Floor Baths: 2
- Main - Full Baths: 1
- Main - 1/2 Baths: 1

#### Bedrooms

- Total Bedrooms: 2
- 1st/Main Floor Primary: Yes

#### Other Rooms

- Laundry: Dryer Connection, In Basement, Washer Hookup

...

### Location

- County: Forsyth
- Subdivision: Willowbrook 
- Driving Directions: Salem Parkway 421 to exit 201 HWY 158 Reidsville rd, bare Left on to Belews Creek Rd. then turn Left onto Williston Rd. Home located on the Right.

### Heating & Cooling

- Cooling Type: Central Air
- Heating Type: Forced Air, Electric
- Heating Fuel: Electric
- Water Heater: Electric

### Utilities

- Sewer: Septic Tank
- Water: Public

### Structural Information

- Exterior Const.: Brick
- Basement: Yes
- Basement Desc.: Unfinished, Basement
- Stories/Levels: One
- Square Feet: 11,473
- Heated/Cooled: 11,473 Sq. Ft.
- Year Built: 1959

### Additional Structures

- Other Structures: Storage

### Lot Features

- Lot Size (Acres): 0.65
- Road Maintenance: Public Maintained Road
- Lot Features: Cleared, Level

### Financial Considerations

- Price Per Acre: $376,923.0769
- Tax Amount: $603
- Terms: Cash, Conventional

### Disclosures and Reports

- Special Conditions: Owner Sale
- Lot Number: 2

Listed by Realty One Group Results</content>
</result>

<result id="4">
<title>3515 Williston Road, Walkertown, NC 27051 - MLS# 10202743 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/nc/walkertown/3515-williston-rd/lid-P00800000HKFqTMJmxZzqYPeiUwxHWkpMPOoPabV</url>
<content>3515 Williston Road, Walkertown, NC 27051 - MLS# 10202743 - Coldwell Banker

...

See 10 photos

3515 Williston Road, 

Walkertown, NC 27051

# $245,000

# 2

Beds

# 2

Baths

# 1,475

Sq Ft

# Single Family

Active

Listed by

Aiyana Lutkiewicz

Mark Spain Real Estate

770-886-9000

Last updated:

November 11, 2026, 12:02 AM

MLS#

10202743

Source:

NC BAAR

# About This Home

3515 Williston Road

Welcome to your brick ranch home with all the charm! Easy 1 level living with NO HOA on a huge lot! This home is listed as 2 bedrooms but built and functions as 3. Enjoy a nice-sized eat-in kitchen space, a separate formal dining room, living room plus an all-season sunroom! This home features so much original charm and is ready for someone to love it the way it is or give it some updates of their own liking. There is a full walkout basement in this home with a fireplace and a wood burning stove plus a wet bar! Its screaming to become finished space. Step outside and enjoy your huge back yard with so much space to start a garden, add a swing set or let the dogs run around.</content>
</result>

<result id="5">
<title>3515 Williston Road, Walkertown, NC 27051 | MLS 1241738 | Listing Information | Innovate Real Estate</title>
<url>https://www.innovateonline.com/homes-for-sale/3515-Williston-Road-Walkertown-NC-27051-442078048</url>
<content>New FOR SALE $245,000 

# 3515 Williston Road Walkertown, NC 27051 

 Single Family Residential

 2 Beds 

 1 Baths 

 1,476 Sq. Ft. 

 0.65 Acre Lot

 

See All 9 Photos

#### Description for 3515 Williston Road Walkertown, NC 27051 

Welcome to your brick ranch home with all the charm! Easy 1 level living with NO HOA on a huge lot! This home is listed as 2 bedrooms but built and functions as 3. Enjoy a nice-sized eat-in kitchen space, a separate formal dining room, living room plus an all-season sunroom! This home features so much original charm and is ready for someone to love it the way it is or give it some updates of their own liking. There is a full walkout basement in this home with a fireplace and a wood burning stove plus a wet bar! Its screaming to become finished space. Step outside and enjoy your huge back yard with so much space to start a garden, add a swing set or let the dogs run around.

#### Property Details 

 MLS# 1241738 Property Type Residential - Single Family, Other Bedrooms 2 Bathrooms 1 Full/1 Half Year Built 1959 County Forsyth 

 Lot Size 0.65 Acres 

 Water Public Water Construction Brick, Vinyl Siding Sewer Septic Tank 

 Square Feet 1,476 sq. ft 

 Total Rooms 8 Garage Yes - 1 space Carport: Yes Subdivision None Finished Area 1,476 Sq. Ft. (approx) 

School Information

 Elementary Walkertown Middle Walkertown High Walkertown 

 Bathrooms 

 Full Baths: 1 1/2 Baths: 1 Total Bathrooms: 2

 Interior Features 

Square Footage Above (approx) 
: 1,476 Sq. Ft. Above Ground Sq. Ft. Below Ground 

Flooring
: Carpet

Cooling
: Central Air, Ceiling Fan(s)

Heating
: Electric Heating, Forced Air 

Plumbing
: Electric Water Heater

Basement
: Unfinished

Fireplaces
: 2 Basement

Additional Interior Features
: Ceiling Fan(s), Wet Bar</content>
</result>
---


### Turn 46 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"url":"https://showcase.realestatedigital.com/property-details/6501-s-16th-st-saint-joseph-mo-64504-290000546202?l=437169737"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Check Independence Truman Road house for basement, acres, septic, HOA, Active.","search_term":"18505 E Truman Road Independence MO basement septic acres listing Active"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find another Active basement house over 1 acre under $300k near a 100k metro outside St Joseph.","search_term":"Active $189000 ranch full basement 1.5 acres septic no HOA Des Moines Cedar Rapids Toledo Youngstown Roanoke"}
- namespace: cursor
- toolName: WebSearch
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\skills-cursor\.kits\cursor-pages\canvas\sdk\index.d.ts
- limit: 80

### Turn 47 (Function)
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

Listing updated: 11/23/2026 7:44 PM

 Listed by: Anne Roseberry, RE/MAX PROFESSIONALS Agent License: 2024047320 

110 days on website 21 views 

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

### Turn 48 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [18505 E Truman Road, Independence, MO 64056 | Eric Craig Real Estate Team](https://ericcraigrealestateteam.com/listing/heartland/2650658/Independence/18505-E-Truman-Road/)
2. [18505 E Truman Rd, Independence, MO 64056 | 2650658 | Great Missouri Homes](https://www.greatmissourihomes.com/property-search/detail/109/2650658/18505-e-truman-rd-independence-mo-64056/)
3. [18505 E Truman Road, Independence, MO 64056 | MLS 2650658 | Listing Information | Showcase](https://showcase.realestatedigital.com/property-details/18505-e-truman-rd-independence-mo-64056-290002862648?l=442159275)
4. [18505 E TRUMAN ROAD, INDEPENDENCE, MO 64056](https://nelsonhomegroupkc.com/homes-for-sale-details/18505-E-TRUMAN-ROAD-INDEPENDENCE-MO-64056/2650658/76/)
5. [18505 E Truman Road, Independence, MO 64056 | MLS #2650658 | ReeceNichols Real Estate](https://www.reecenichols.com/realestate/details/79738307/18505-e-truman-road-independence-mo-64056)

Synthesis:
18505 E Truman Road is an active $239,900 listing: a 3-bed, 2-bath, 1,716-sq-ft ranch on 3.03 acres. It has a crawl space—not a basement—and is connected to public sewer, not septic. [1][2][3]

Highlights:
<result id="1">
<title>18505 E Truman Road, Independence, MO 64056 | Eric Craig Real Estate Team</title>
<url>https://ericcraigrealestateteam.com/listing/heartland/2650658/Independence/18505-E-Truman-Road/</url>
<content># 18505 E Truman Road 

 Independence, MO 64056 

Beds 3

Baths 2

Square Ft. 1,716

Active Residential

 $239,900 

Rare opportunity to own over 3 acres in a convenient Independence location! Welcome to 18505 E Truman Rd, where peaceful surroundings meet everyday convenience. This inviting home offers the ease of all one-level living with fresh updates throughout, including all-new windows, a new AC, and a new water heater. The… Read More expansive property features a creek running through the acreage, creating a beautiful natural setting with plenty of room to enjoy the outdoors, garden, or simply relax. ... Don't miss your chance to own a little slice of country living right in the city! Read Less

Listing courtesy of SBD Housing Solutions LLC 816-994-9401

 Listing Snapshot 

Days Online 1

Last Updated Nov 14, 2026

Property Type Single Family Residence

Beds 3

Full Baths 2

Square Ft. 1,716

Lot Size 3.03 Acres

Year Built 1994

MLS Number 2650658

View POI Map

 Additional Details 

Basement Crawl Space

Building

Built in 1994, Living area: 1716, Construction Materials: Wood Siding

Cooling Electric

Exterior Features Patio/Porch Features: Porch

Heating Forced Air

Home Owner's Association Association Fee: $0, Fee Frequency: None

Laundry Laundry Room, Main Level

Lot 3.03 acres, Acreage

Roof Composition

Security Features Smoke Detector(s)

Sewer Public Sewer

Taxes

Parcel Number: 25-200-03-07-00-0-00-000, Legal Description: Spring Branch Meadows Lot 2

Utilities Water Source: Public

...

Listings courtesy of Heartland MLS as distributed by MLS GRID, based on information submitted to the MLS GRID as of Nov 14, 2026. ... All data is obtained from various sources and may not have been verified by broker or MLS GRID.</content>
</result>

<result id="2">
<title>18505 E Truman Rd, Independence, MO 64056 | 2650658 | Great Missouri Homes</title>
<url>https://www.greatmissourihomes.com/property-search/detail/109/2650658/18505-e-truman-rd-independence-mo-64056/</url>
<content>## Description of 18505 E Truman Rd, Independence, MO, 64056 in Spring Branch Meadows

 Active 

 $239,900 

# 18505 E Truman Rd Independence, MO 64056 

 Single Family Residence Property Type 

 3 Beds 

 2 Baths 

 1,716 Sq. Ft. 

 1994 Year Built 

 Jackson MO County 

 Rare opportunity to own over 3 acres in a convenient Independence location! Welcome to 18505 E Truman Rd, where peaceful surroundings meet everyday convenience. This inviting home offers the ease of all one-level living with fresh updates throughout, including all-new windows, a new AC, and a new water heater. The expansive property features a creek running through the acreage, creating a beautiful natural setting with plenty of room to enjoy the outdoors, garden, or simply relax. Centrally located with easy access to shopping, dining, and major highways, this property offers the perfect combination of space, privacy, and convenience. Don't miss your chance to own a little slice of country living right in the city! 

 MLS # 2650658 Monthly HOA N/A On Site 3 Days Last Updated 11/14/2026

...

## Property Details

### Community Information 

 Address 18505 E Truman Rd, Independence, MO 64056 

 Area 206 - Independence Area 

 County Jackson MO 

 City Independence 

 School District Independence 

 Subdivision Spring Branch Meadows 

 Zip Code 64056 

### Architecture 

 Bedrooms 3 

 Bathrooms 2 

 Year Built 1994 

 Style Traditional 

 Construction Materials Wood Siding 

 Age Description 31-40 Years 

 Floor Plan Ranch 

 Roof Composition 

 Basement Crawl Space 

### Features / Amenities 

 Laundry Laundry Room, Main Level 

 Dining Area Description Formal 

 Patio And Porch Porch 

 Security Features Smoke Detector(s) 

 Cooling Electric 

 Heating Forced Air 

 Total Rooms 8 

### Square Footage Finished Sq. Ft. 

 Above Grade 1716 Total 1716 

### Property Features 

 Lot Size 3.03 Acres 

 Lot Features Acreage 

 Sewer Public Sewer 

 Water Public 

 Directions East on Truman Rd, 6th property ahead of the intersection of E Truman Rd & S Yuma Ave, 18505 E Truman Rd, Independence, MO 64056</content>
</result>

<result id="3">
<title>18505 E Truman Road, Independence, MO 64056 | MLS 2650658 | Listing Information | Showcase</title>
<url>https://showcase.realestatedigital.com/property-details/18505-e-truman-rd-independence-mo-64056-290002862648?l=442159275</url>
<content>26 Photos

 New For Sale

 $239,900 

3 Beds

2 Baths

1,716 Sq. Ft. 

3.03 Acre Lot

# 18505 E Truman Road, Independence, MO 64056 

## About this property

Rare opportunity to own over 3 acres in a convenient Independence location! Welcome to 18505 E Truman Rd, where peaceful surroundings meet everyday convenience. This inviting home offers the ease of all one-level living with fresh updates throughout, including all-new windows, a new AC, and a new water heater. The expansive property features a creek running through the acreage, creating a beautiful natural setting with plenty of room to enjoy the outdoors, garden, or simply relax. Centrally located with easy access to shopping, dining, and major highways, this property offers the perfect combination of space, privacy, and convenience. Don't miss your chance to own a little slice of country living right in the city!

Single Family Residential 

1994 Year Built 

Listing updated: 11/13/2026 5:34 PM Listed by: Sbd Team, SBD Housing Solutions LLC MLS#: 2650658

1 days on website 1 views 

## Property details

### Detailed property information

#### Property & Location

##### Type & Built

- Property Type: Residential - Single Family 
- Year Built: 1994 
- Total Rooms: 8 
- Stories: 1.0 
- Construction: Wood Siding 

##### Size

- Lot Size: 3.03 acres 
- Interior Size: 1,716 sqft 
- Above Ground: 1,716 sqft 
- Finished Area: 1,716 Sq. Ft. (approx) 

##### Location

- City: Independence 
- County: Jackson 
- School District: Independence 
- Subdivision: Spring Branch Meadows 
- Development: Spring Branch Meadows

...

#### Interior

##### Beds & Baths

- Total Rooms: 8 
- Bedrooms: 3 
- Full Bathrooms: 2 
- Total Bathrooms: 2 

##### Appliances

- Laundry: Laundry Room, Main Level

##### Security

- Smoke Detector(s)

##### Features

- Cooling: Electric 
- Heating: Forced Air
- Basement: No

#### Room Information

##### Descriptions

- Basement: Crawl Space 

#### Utilities

- Water: Public Water 
- Sewer: Public Sewer 

####

...

- District: Independence</content>
</result>

<result id="4">
<title>18505 E TRUMAN ROAD, INDEPENDENCE, MO 64056</title>
<url>https://nelsonhomegroupkc.com/homes-for-sale-details/18505-E-TRUMAN-ROAD-INDEPENDENCE-MO-64056/2650658/76/</url>
<content>#### 18505 E Truman Road

Independence, MO 64056

#### $239,900

Beds: 3

Baths: 2

Sq. Ft.: 1,716

...

Listing #2650658

Listing Courtesy of SBD Team SBD Housing Solutions LLC

...

Heartland MLS data last updated at November 14, 2026, 6:48 PM CT

Real Estate IDX Powered by iHomefinder

Scroll Down For Property Details

Home » 18505 E TRUMAN ROAD, INDEPENDENCE, MO 64056

18505 E Truman Road Independence, MO 64056

Listing #2650658

Listing Courtesy of SBD Team SBD Housing Solutions LLC

- Beds 3
- Baths 2
- SQFT 1,716
- Request Details
- Schedule A Showing

$239,900

- Status Active
- Year Built 1994
- Save To Favorites
- Printable Flyer

## Share:

- Facebook
- LinkedIn
- Twitter
- Email

## About This Property

Rare opportunity to own over 3 acres in a convenient Independence location! Welcome to 18505 E Truman Rd, where peaceful surroundings meet everyday convenience. This inviting home offers the ease of all one-level living with fresh updates throughout, including all-new windows, a new AC, and a new water heater. The expansive property features a creek running through the acreage, creating a beautiful natural setting with plenty of room to enjoy the outdoors, garden, or simply relax. Centrally located with easy access to shopping, dining, and major highways, this property offers the perfect combination of space, privacy, and convenience. Don't miss your chance to own a little slice of country living right in the city!

## Property Details

Location Information +

- County Jackson
- MLS Area 206 - Independence Area
- Subdivision Spring Branch Meadows

Interior Features +

- Full Baths 2
- Has Dining Room Yes
- Dining Room Description Formal
- Heating Forced Air
- Cooling Electric
- Laundry Features Laundry Room, Main Level
- Basement Description Crawl Space

Exterior Features +

- Style Ranch
- Construction Wood Siding
- Architecture Traditional
- Roof Composition
- Water Source Public
- Septic or Sewer Public Sewer
- Security Features Smoke Detector(s)
- Parking Description Other
- Patio / Deck Description Porch
- Lot Description Acreage
- Lot Size in Acres 3.03
- Lot Size in Sq. Ft. 131,986
- Garage Description Other
- Flood Zone Yes

School +

- High School District Independence

Additional Information +

- Property Type SFR
- Property SubType Single Family Residence
- Year Built 1994
- Age 31-40 Years
- Status Active
- Association Fee $0
- Association Fee Frequency None
- Maintenance Provided No

...

Heartland MLS data last updated at November 14, 2026, 6:48 PM CT</content>
</result>

<result id="5">
<title>18505 E Truman Road, Independence, MO 64056 | MLS #2650658 | ReeceNichols Real Estate</title>
<url>https://www.reecenichols.com/realestate/details/79738307/18505-e-truman-road-independence-mo-64056</url>
<content># 18505 E Truman Road Independence, MO 64056

Single Family · 3 Beds · 2 Full Baths · 1,716 Sq. ft. | 3.03 Acres

$239,900 Active 

## 18505 E Truman Road Overview

Visits:
: 40

Rare opportunity to own over 3 acres in a convenient Independence location! Welcome to 18505 E Truman Rd, where peaceful surroundings meet everyday convenience. This inviting home offers the ease of all one-level living with fresh updates throughout, including all-new windows, a new AC, and a new water heater. The expansive property features a creek running through the acreage, creating a beautiful natural setting with plenty of room to enjoy the outdoors, garden, or simply relax. Centrally located with easy access to shopping, dining, and major highways, this property offers the perfect combination of space, privacy, and convenience. Don't miss your chance to own a little slice of country living right in the city!

## 18505 E Truman Road Facts & Features

- Type Single Family
- Sq. ft. 1,716
- Price/Sq.ft.$140
- Lot 3.03 Acres

...

- Parcel Number: 25-200-03-07-00-0-00-000

...

- Bathrooms Full: 2

...

#### Building Interior

- Above Grade Finished Area: 1716
- Below Grade Finished Area: 0

#### General Information

...

### Exterior

#### Parking Information

- Parking Features: Other

#### Lot Information

- Lot Features: Acreage
- Lot Size Area: 3.03
- Lot Size Square Feet: 131986.8
- Lot Size Units: Acres
- Water Source: Public

#### Building Exterior/Construction

- Architectural Style: Traditional

...

- Roof: Composition

#### General Information

- Sewer: Public Sewer</content>
</result>
---


### Turn 49 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [119 Hazel Street | MLS #747642 | RE/MAX Central](https://www.rickbauerteam.com/realestate/details/89875171/119-hazel-street-van-meter-ia-50261)
2. [1446 Township Road 805, Ashland, OH 44805 — USDA Eligible](https://usdaproperties.com/property/oh/44805/4495547086/)
3. [9015 Township Road 36 NW, Somerset, OH 43783 — USDA Eligible](https://usdaproperties.com/property/oh/43783/3645873601/)
4. [00 L Avenue, Adel, 50003](https://www.welcomehomeiowateam.com/property/752480/)
5. [Residential – Sally Du Bose Real Estate Partners](https://sallydubose.com/listings/residential/)

Synthesis:
No exact match appears in these results. The closest active $189,000 ranch is 119 Hazel St, Van Meter, IA: full/partially finished basement and no HOA, but only 0.30 acres and public sewer [1]. The 1.5+ acre septic/no-HOA options are priced higher or lack a full basement [2][3][4]. In Roanoke-area Virginia, 2035 Toms Rd is $189,000 with septic and 2.51 acres, but its style is not stated [5].

Highlights:
<result id="1">
<title>119 Hazel Street | MLS #747642 | RE/MAX Central</title>
<url>https://www.rickbauerteam.com/realestate/details/89875171/119-hazel-street-van-meter-ia-50261</url>
<content>119 Hazel Street | MLS #747642 | RE/MAX Central

26 Photos 

$189,000

- 2 bd
- 1 ba
- 952 sqft
- 0.30 acres

119 Hazel Street Van Meter, IA 50261

Single Family

Active 

- Photo Gallery

Images
- Share

Share

- 70 days on site
- 196 views

Welcome to this charming 1962 ranch home full of character and curb appeal, nestled on a beautifully landscaped .3 acre lot with mature trees in a friendly small town - just a very short drive to the Metro area. Located in a community with an award winning school system, this home is perfectly positioned for families looking for small-town charm without sacrificing big-city convenience. The inviting kitchen features plenty of cabinets and counter space, flowing into a nice dining area ideal for everyday meals and entertaining. The large living room offers abundant space for family and friends, and with laundry hookups available on both the first floor and the basement, daily life is as convenient as it gets. The dry basement is a standout feature - already home to a large room perfect for a game room, home office, or flex space. Add an egress window and you have the makings of an additional bedroom, instantly adding value and versatility to this already impressive home. Outside, a large deck overlooks the mature landscaped lot - perfect for relaxing or entertaining. A large 2 car garage and a 10x16 insulated shed provide exceptional storage for vehicles, tools, and toys. As a bonus, the sidewalk serves as a school route and is maintained by the city - one less thing to worry about! Small town living at its finest - schedule your showing today!

Source: Des Moines Area, MLS#: 747642

- Property Type

Residential
- Lot

0.30 acres

#### Association/HOA

- Association: false

#### School Information

- School District: Van Meter

#### Building Information

- Year Built: 1962

#### Location/Region

- County Or Parish: Dallas
- MLS Area Major: Van Meter
- Postal City: Van Meter

#### Rent/Lease Information

- Lease Considered: false

#### Tax Information

- Tax Annual Amount: 2621.0

#### General Information

- Listing Terms: Cash,Conventional,FHA,USDA Loan,VA Loan
- Parcel Number: 1528233002
- Property Sub Type: Residential
- Property Type: Residential
- Senior Community: false
- Zoning: Res

#### Parking Information

- Garage Spaces: 2.0
- Garage: true

#### Beds/Baths

- Bathrooms Full: 1
- Bathrooms Half: 0
- Bathrooms Three Quarter: 0
- Bathrooms Total: 1
- Bedrooms Total: 2

#### Building Interior

- Building Area Total: 952.0

#### General Information

- Appliances: Refrigerator,Stove
- Basement: Partially Finished
- Flooring: Carpet,Vinyl
- Foundation Details: Block
- Interior Features: Dining Area,Window Treatments
- Laundry Features: Main Level
- Living Area: 952.0
- Main Level Bedrooms: 2
- Stories: 1

#### Parking Information

- Parking Features: Attached,Garage,Two Car Garage

#### Lot Information

- Lot Features: Rectangular Lot
- Lot Size Acres: 0.3
- Lot Size Area: 0.3
- Lot Size Square Feet: 13167.0
- Lot Size Units: Acres
- Road Surface Type: Asphalt
- Water Source: Public

#### Building Exterior/Construction

- Architectural Style: Ranch
- Attached Garage: true
- Construction Materials: Brick,Vinyl Siding
- Patio And Porch Features: Deck
- Roof: Asphalt,Shingle

#### General Information

- Exterior Features: Deck
- Sewer: Public Sewer

...

## History

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 10/2/2026 Source: Des Moines Area | Price Reduction | $189,000 -3.1% | Richard Hudnut Listing Agent |
| 9/23/2026 Source: Des Moines Area | Status Change | Active | Richard Hudnut Listing Agent |
| 9/15/2026 Source: Des Moines Area | Status Change | Pending | Richard Hudnut Listing Agent |
| 8/20/2026 Source: Des Moines Area | Added to Database | August 20, 2026 | Richard Hudnut Listing Agent |</content>
</result>

<result id="2">
<title>1446 Township Road 805, Ashland, OH 44805 — USDA Eligible</title>
<url>https://usdaproperties.com/property/oh/44805/4495547086/</url>
<content># 1446 Township Road 805

Ashland, OH 44805

 

$312,000

1446 Township Road 805, Ashland, OH

✓ USDA Eligible$0 down payment may be available

📅 Listed 2025-09-19

...

3 Bedrooms 2 Bathrooms 1,756 Sq Ft

## About This Property

Completely renovated Ranch Home w/over 1.5 acres! Conveniently located on George Rd, easy access to I-71 & US 30! Home was completely remodeled from top to bottom. With new electric, plumbing, furnace/AC, roof, siding, windows, septic, HW heater, well pump, pressure tank, the list goes on! Large primary bedroom added, w/walk-in closet, full bath, dual vanity & walk-in marble shower! Zero expenses were spared in the kitchen, including new cabinets, granite countertops & new appliances! Mudroom was added, along w/additional finished living space off the kitchen. With no basement, this home offers convenient first floor living, all around & is turn key ready! Seller is licensed agent.

...

Type
: Single Family
Lot size
: 1.68 acre lot
Price / sq ft

...

- Annual Tax Amount: 1288.06
- Source Listing Status: Sold
- County: Ashland

...

### Utilities

- Sewer: Aerator, Leach System, Septic Tank
- Water Source: Well

...

| Date | Event | Price |
| --- | --- | --- |
| 2026-02-20 | Sold | $312,000 |</content>
</result>

<result id="3">
<title>9015 Township Road 36 NW, Somerset, OH 43783 — USDA Eligible</title>
<url>https://usdaproperties.com/property/oh/43783/3645873601/</url>
<content># 9015 Township Road 36 NW

Somerset, OH 43783

 

$269,999

9015 Township Road 36 NW, Somerset, OH

✓ USDA Eligible$0 down payment may be available

Pending

📅 Listed 2026-09-15

## Why USDA?

- $0 down payment
- Competitive interest rates
- Low & no-PMI programs
- Flexible credit options

3 Bedrooms 2 Bathrooms 1,296 Sq Ft

## About This Property

Peace, Privacy & Plenty of Space! Welcome to this beautifully situated 3-bedroom, 2-bath ranch home nestled on just over 1.5 scenic acres in the desirable Northern Local School District. Conveniently located just seconds from State Route 13, this property offers the best of both worlds--easy access to town and surrounding areas while enjoying the peace and privacy of a quiet side road. Inside, you'll find a fresh, move-in-ready feel with new flooring and carpet throughout, complemented by a newer roof for added peace of mind. The ranch-style layout offers comfortable one-level living with three bedrooms and two full baths. Outside, the property truly shines. A new composite side deck provides the perfect spot to relax, entertain, or take in the beautiful surroundings. The concrete driveway offers convenient parking and leads to an impressive 30' x 40' pole barn, providing abundant space for vehicles, equipment, hobbies, storage, or a workshop. With over 1.5 beautiful acres, thoughtful updates, an oversized pole barn, and a peaceful setting close to State Route 13, this property is a rare opportunity to enjoy country living without sacrificing convenience. Come see all this wonderful property has to offer!

...

## Property Details

Type
: Mobile
Lot size
: 1.67 acre lot
Price / sq ft
: $208
Stories
: 2
Garage
: 2-car
Annual tax
: $1,797
ZIP code
: 43783

Features

### Bedrooms

- Bedrooms: 3

### Bathrooms

- Total Bathrooms: 2
- Full Bathrooms: 2

### Other Rooms

- Basement Features: Full

### Heating and Cooling

- Cooling Features: Central Air
- Heating Features: Propane
- Heating: Yes

### Interior Features

- Flooring: Carpet, Vinyl
- Window Features: Insulated All

### Manufactured and Mobile Info

...

### Exterior and Lot Features

- Other Structures: Outbuilding
- Patio And Porch Features: Deck
- Deck: Yes

### Land Info

- Lot Size Acres: 1.67
- Lot Size Square Feet: 72745

### Garage and Parking

- Garage Spaces: 2
- Parking Features: Garage Door Opener, Detached Garage

### Homeowners Association

- Association: No
- Calculated Total Monthly Association Fees: 0

### Other Property Info

- Annual Tax Amount: 1798
- Source Listing Status: Pending
- County: Perry
- Tax Year: 2025
- Source Property Type: Residential
- Parcel Number: 290000430200
- Township: Reading
- Property Subtype: Single Family Residence

...

- Architectural Style: Ranch

### Utilities

- Sewer: Private Sewer
- Water Source: Well</content>
</result>

<result id="4">
<title>00 L Avenue, Adel, 50003</title>
<url>https://www.welcomehomeiowateam.com/property/752480/</url>
<content>00 L Avenue, Adel, 50003

515-218-9942

# 00 L Avenue, Adel, IA 50003

: $500,000

 

List Price

$500,000

Status

ACTIVE

MLS#

752480

Lot Size

126,324

Region

Adel

### Property Description

Nice level lot having approximately 1.5 acres of undisturbed ground with No Covenants & No HOA. Build your Toy Shed or the home of your dreams. The front of this parcel has a 1960 built ranch home with rental possibility for the 2 units, each having their own separate utilities and propane tanks. Or you could remove the home and have on large lot with 2.9 acres. Great setting with Many Possibilities!

### Additional Information

Street Name

L Avenue

Agent Id

3307

Water

Rural

Sewer

Septic Tank

Zip

50003

Region

Adel

City

Adel

Acres

2.90

School District

Earlham

Zoning

RES

+1 515-218-9942</content>
</result>

<result id="5">
<title>Residential – Sally Du Bose Real Estate Partners</title>
<url>https://sallydubose.com/listings/residential/</url>
<content># Residential real estate listings in Central Virginia

The following listings include attached and detached homes in Charlottesville, Crozet, Albemarle, Fluvanna, Louisa, Greene, Orange, Nelson.

...

## $149,000

 MLS #: 684074 Dayton 

 Estate sale on about 5 wooded acres west of Dayton. 3 bedroom, 1 bath ranch built in 1980 with 1,078 finished sq ft, electric baseboard heat, drilled well and septic.

...

2035 Toms Rd 

## $189,000

 MLS #: 683796 Barboursville 

 LOTS OF POTENTIAL! INVESTOR ALERT! "AS IS" first time on market. Not sure you can get this traditionally financed(per lender). 3 year old well and septic and new driveway entrance cut in. Needs gravel.... 

- 3 beds
- 2 baths
- 1120 sq ft
- 2.51 acres

...

## $219,000

 MLS #: 683535 Hilandale - Waynesboro 

 Ready for it's next chapter! This three bed, one bath rancher atop a full basement is ready for a refresh and priced accordingly under assessment. Brick and vinyl low maintenance exterior under a modern... 

- 3 beds
- 1 baths
- 1024 sq ft
- 0.20 acres

...

MLS #: 681218 Fox Hill - Staunton 

 Ranch style home in Staunton, VA featuring 3 bedrooms, 2 baths, living room with a fireplace, dining room, kitchen and rear deck. The full walkout basement is partially finished and offers room for growth.... 

- 3 beds
- 2 baths
- 2306 sq ft</content>
</result>
---

Title: Residential – Sally Du Bose Real Estate Partners
URL: https://sallydubose.com/listings/residential/
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\0bff2716-87a8-48be-8252-bee4dbaa77e1.txt
Size: 654.7 KB, 27789 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---


### Turn 50 (Function)
[tool_response]
Error: File not found

### Turn 51 (Assistant)
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\skills-cursor\.kits\cursor-pages\canvas\SKILL.md
- offset: 70
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- offset: 198
- limit: 20
[tool_request: Glob]
- target_directory: C:\Users\Arch Valor\.cursor\skills-cursor\.kits\cursor-pages\canvas
- glob_pattern: **/*.d.ts

### Turn 52 (Function)
[tool_response]
... 69 lines not shown ...
    70|
## Design guidance

Be creative. The SDK gives you expressive building blocks — use them in whatever combination best serves the content. But avoid slop: no gradients, no emojis, no box-shadows, no rainbow coloring. Cursor canvases are flat, minimal, and purposeful.

### Visual hierarchy

Not everything deserves equal treatment. Primary content gets more space, larger headings, and accent color. Supporting content stays compact. Squint test: blur your eyes — can you tell what matters?

**Color.** All colors from `useHostTheme()` tokens — read its JSDoc in the SDK declarations for the return shape and usage pattern. No hardcoded hex. Use accent color deliberately, not on everything.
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


### Turn 53 (Function)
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
- 18 Nov 2026, ~3:49 PM ET: New-home design interview opened. This is a build program, separate from the live listing boards.
- 18 Nov 2026, ~4:40 PM ET: Zoomable drawing saved at `ranch-schematic.html` on the Desktop project. Larger / Smaller stay sharp. Canvas plans widened to 1,480 px.
- 23 Nov 2026: Asked for ways to build this floor plan cheaper than stick. Planning ranges, house only: modular with the basement about **$230k–$360k**; post-frame on a slab about **$210k–$320k**; HUD manufactured without the basement about **$150k–$230k**. Stick house contract stays about **$340k–$500k**. SIP, ICF, log, containers, and printed concrete do not clear $250k on this plan. Canvas: `canvases/cheaper-build-methods.canvas.tsx`. No method locked.
- 20 Nov 2026, ~2:00 PM ET: Asked for listings similar to this ranch across the country. Eight Active pages opened the same day, all under the $300k cash ceiling, Alaska and Texas left out. Closest: [3515 Williston Rd, Walkertown NC](https://triadmls.com/properties/NC/Walkertown/27051/10207/3515-williston-road-walkertown-nc-27051/839021370), $245,000, 1,476 sq ft, half bath, walkout basement with a wood fire. Canvas: `canvases/similar-ranch-listings.canvas.tsx`. Not a lot lock. Not posted to Slack.
   210|- 20 Nov 2026, afternoon: Asked for a US map of the price to buy this house by state. Mapped 1,568 sq ft at each state's October 2026 median listing price per square foot. Tennessee is about $345,000. West Virginia is about $230,000. Hawaii is about $1,112,000. This is a listing price, not the build estimate.
- 20 Nov 2026, noon: Asked what this ranch would cost on [706 Topside Dr, Spencer TN](https://www.soldbyfarley.com/property/243934/), 6.5 acres, asking $119,000, septic and RV power in, no well stated. Planning range to build on that lot, land extra: about **$370,000–$590,000**, middle about **$450,000**. Not locked as the lot. Not a bid.
- 20 Nov 2026, later: Stone surround removed from the fireplace. The see-through fire and the red-brick chimney stay. The hearth is brick.
- 20 Nov 2026: Fireplace centered on the master/living wall. Island and table removed. Fridge, stove, wall oven, and microwave are on the porch wall, with a window and a porch door. Model and plan updated. Sage fiber cement, charcoal roof, white double-hung windows and trim, stained-wood front door, red-brick chimney, stone fireplace surround. Light brown laminate on the whole main floor, no carpet. Dark green cabinets, white counters, gold accents, and an island added to the kitchen. Dark green accent walls in a few rooms, white everywhere else. Wood porch deck. About 8 inches of basement wall above grade. Model includes the king, closets, full bed, table, and shower.
- 19 Nov 2026, afternoon: Finished area locked at **1,568 sq ft**. Basement is an unfinished shell. No band room is roughed in. Drawing updated in `ranch-schematic.html` and `canvases/ranch-schematic.canvas.tsx`.
- 19 Nov 2026, afternoon: Wants finished area back around **1,500 sq ft**. An unfinished basement is acceptable if the space can be finished later. Recommendation given: keep the 1,568 sq ft main floor and leave the basement a dry shell.
- 18 Nov 2026, ~5:15 PM ET: Plan revised. Basement is one finished room: theater on the west, band and mechanical on the east. Front door moved to the south wall of the kitchen. Screened porch moved to the north, opening into that kitchen. Stair stays on the east, on the right as you enter. Master closets moved into the bedroom. Master door is beside the fireplace. Finished total about **3,136 sq ft**. Same two files.
- 18 Nov 2026, afternoon: Rounds 1–3 locked. $250k is **house only**. Couple. Master (king, two reach-in closets, custom tile shower) + spare (full bed). Hall half bath. Guests shower by walking through the master. Open great room, table for 4, screened rear porch 12×16 with firewood, 1-car attached carport, laundry in the mudroom. See-through wood fireplace on the master/living wall. Basement band room for the **quartet** plus a laptop table and a **full-size Murphy bed**. 8 ft ceilings. All-electric heat pump. Solar-ready plus a generator inlet. Fiber cement base, brick as an alternate. Zone 4. Finished total about **1,856 sq ft**. Schematic: `canvases/ranch-schematic.canvas.tsx`. Not a sealed permit set.
... 1 line not shown ...

### Turn 54 (Function)
[tool_response]
Result of search in 'C:\Users\Arch Valor\.cursor\skills-cursor\.kits\cursor-pages\canvas': 0 files found


### Turn 55 (Assistant)
[tool_request: Write]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-basement-only.canvas.tsx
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

export default function HouseBasementOnly() {
  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>House + basement, same lot locks</H1>
        <Text tone="secondary">
          Live pull 23 Nov 2026, evening ET. Site-built house already on the
          lot, more than 1 acre, utility power, septic or city sewer, no HOA,
          Active or Contingent, cash under about $300k, inside 30 minutes of a
          metro of about 100,000. Alaska and Texas out. Vacant land is off
          this board. A basement is required here.
        </Text>
      </Stack>

      <Grid columns={3} gap={12}>
        <Stat value="3" label="Pages that still clear every lock" />
        <Stat value="3" label="Those three sit in St. Joseph, MO" />
        <Stat value="$159k–$245k" label="Asking range on this board" />
      </Grid>

      <Callout
        tone="info"
        title="The acreage-plus-metro cut is still the bottleneck"
      >
        Walkertown’s walkout basement ranch is 0.65 acre. Independence’s
        3.03-acre ranch on Truman Road is a crawl space. Kerhonkson’s
        walk-out farmhouse went Pending. Kenton’s unfinished-basement
        farmhouse sold. What opened tonight that still has acres, a basement,
        and a 100,000-person clock is all in St. Joseph.
      </Callout>

      <Stack gap={8}>
        <H2>On the board</H2>
        <Text>
          St. Joseph’s metro is about 120,000. Kansas City is farther than 30
          minutes, so these houses qualify on St. Joseph, not on Kansas City.
          RV zoning is not on any of the three pages.
        </Text>
        <Table
          headers={[
            "Listing",
            "Price",
            "Acres",
            "Basement",
            "Wastewater",
          ]}
          columnAlign={["left", "right", "right", "left", "left"]}
          rowTone={["info", "neutral", "neutral"]}
          rows={[
            [
              <Link href="https://www.remax-midstates.com/realestate/details/24987130/3901-s-22nd-street-st-joseph-mo-64503">
                3901 S 22nd St, St. Joseph MO
              </Link>,
              "$159,000",
              "1.25",
              "Unfinished. Laundry in the basement. 1935 frame, 962 sq ft.",
              "Septic, recently pumped. Public water. No HOA. Active.",
            ],
            [
              <Link href="https://showcase.realestatedigital.com/property-details/10801-sw-bluff-rd-saint-joseph-mo-64504-290000542375?l=439802598">
                10801 SW Bluff Rd, St. Joseph MO
              </Link>,
              "$189,900",
              "2.45",
              "Unfinished storage room. 1912 farmhouse, 817 sq ft.",
              "Septic. Heat pump. No HOA. Active. Updated tonight.",
            ],
            [
              <Link href="https://showcase.realestatedigital.com/property-details/6501-s-16th-st-saint-joseph-mo-64504-290000546202?l=437169737">
                6501 S 16th St, St. Joseph MO
              </Link>,
              "$245,000",
              "4.85",
              "Unfinished. 1927 two-story, 2,000 sq ft. Barn, horses OK.",
              "Septic. Public water. Electric cooling. No HOA. Active.",
            ],
          ]}
        />
        <Text tone="tertiary">
          Source: Heartland MLS pages opened 23 Nov 2026. 22nd Street is MLS
          2652585 at $159,000. Bluff Road is MLS 2643782, Showcase 7:15 PM.
          16th Street is MLS 2635599, Showcase 7:44 PM.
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
              <Link href="https://showcase.realestatedigital.com/property-details/18505-e-truman-rd-independence-mo-64056-290002862648?l=442159275">
                18505 E Truman Rd, Independence MO
              </Link>,
              "3.03 acres and Kansas City clock, but crawl space, not a basement.",
            ],
            [
              <Link href="https://www.costellorei.com/buy/3515-williston-road-walkertown-nc-27051-1241738">
                3515 Williston Rd, Walkertown NC
              </Link>,
              "Full walkout basement and Winston-Salem clock. 0.65 acre fails >1 acre.",
            ],
            [
              <Link href="https://www.coldwellbankerhomes.com/new-york-city/877-samsonville-rd/pid_73103496/">
                877 Samsonville Rd, Kerhonkson NY
              </Link>,
              "Full unfinished walk-out, 2 acres, septic. Pending. Kingston is also on the 30-minute line.",
            ],
            [
              <Link href="https://www.danberry.com/residential/nor/10013187/10743-ohio-309-kenton-oh-43326">
                10743 Ohio 309, Kenton OH
              </Link>,
              "Unfinished block basement, 2 acres, septic. Sold 19 Oct 2026.",
            ],
            [
              <Link href="https://usdaproperties.com/property/mo/64504/7342428923/">
                8400 SE King Hill Rd, St. Joseph MO
              </Link>,
              "Unfinished basement and 1.66 acres. Wastewater is not confirmed as septic or city sewer.",
            ],
          ]}
        />
      </Stack>
    </Stack>
  );
}

[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\house-on-the-lot-watch.md
- old_string: ## On the board

| Address | MLS | Status this check | Why it stays | Primary URL |
| --- | --- | --- | --- | --- |
| 10801 SW Bluff Rd, St. Joseph MO | Heartland 2643782 | Active **$189,900** · Showcase updated 23 Nov 2026, 7:15 PM | 1912 farmhouse · 817 sq ft · **unfinished basement** · 2.45 ac · septic · heat pump · no HOA. St. Joseph metro ~120,000. RV zoning not on the page. | https://showcase.realestatedigital.com/property-details/10801-sw-bluff-rd-saint-joseph-mo-64504-290000542375?l=439802598 |
- new_string: ## On the board

| Address | MLS | Status this check | Why it stays | Primary URL |
| --- | --- | --- | --- | --- |
| 3901 S 22nd St, St. Joseph MO | Heartland 2652585 | Active **$159,000** | 1935 frame · 962 sq ft · **unfinished basement** (laundry) · 1.25 ac · septic pumped · public water · no HOA. St. Joseph clock. RV zoning not on the page. | https://www.remax-midstates.com/realestate/details/24987130/3901-s-22nd-street-st-joseph-mo-64503 |
| 10801 SW Bluff Rd, St. Joseph MO | Heartland 2643782 | Active **$189,900** · Showcase updated 23 Nov 2026, 7:15 PM | 1912 farmhouse · 817 sq ft · **unfinished basement** · 2.45 ac · septic · heat pump · no HOA. St. Joseph metro ~120,000. RV zoning not on the page. | https://showcase.realestatedigital.com/property-details/10801-sw-bluff-rd-saint-joseph-mo-64504-290000542375?l=439802598 |
| 6501 S 16th St, St. Joseph MO | Heartland 2635599 | Active **$245,000** · Showcase updated 23 Nov 2026, 7:44 PM | 1927 two-story · 2,000 sq ft · **unfinished basement** · 4.85 ac · septic · public water · electric cooling · no HOA · horses OK. St. Joseph clock. RV zoning not on the page. | https://showcase.realestatedigital.com/property-details/6501-s-16th-st-saint-joseph-mo-64504-290000546202?l=437169737 |
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\house-on-the-lot-watch.md
- old_string: The new clock emptied the first board. Inside a 100,000-person metro, most basement houses that opened were under 1 acre. St. Joseph is the page that cleared acres, septic, power, no HOA, and a basement.
- new_string: 23 Nov basement-required slice: vacant land off. Three St. Joseph houses still clear acres, septic, power, no HOA, and a basement. Independence Truman Rd is a crawl. Walkertown walkout is 0.65 acre. Kerhonkson Pending. Kenton sold.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- old_string: - 17 Nov 2026, ~11:20 PM: Re-pulled against that clock. First board is off. One keep: [10801 SW Bluff Rd, St. Joseph MO](https://showcase.realestatedigital.com/property-details/10801-sw-bluff-rd-saint-joseph-mo-64504-290000542375?l=439802598), Active $189,900, unfinished basement, 2.45 acres. Metro about 120,000. Canvas updated. Not posted to Slack.
- new_string: - 17 Nov 2026, ~11:20 PM: Re-pulled against that clock. First board is off. One keep: [10801 SW Bluff Rd, St. Joseph MO](https://showcase.realestatedigital.com/property-details/10801-sw-bluff-rd-saint-joseph-mo-64504-290000542375?l=439802598), Active $189,900, unfinished basement, 2.45 acres. Metro about 120,000. Canvas updated. Not posted to Slack.
- 23 Nov 2026, evening: Asked to show only listings that already match the house locks **and have a basement**. Vacant land off. Three Active pages in St. Joseph: [3901 S 22nd](https://www.remax-midstates.com/realestate/details/24987130/3901-s-22nd-street-st-joseph-mo-64503) $159k, Bluff Rd $189.9k, [6501 S 16th](https://showcase.realestatedigital.com/property-details/6501-s-16th-st-saint-joseph-mo-64504-290000546202?l=437169737) $245k. Canvas: `canvases/house-basement-only.canvas.tsx`. Basement is a filter on this board, not a new hunt lock.

### Turn 56 (Function)
[tool_response]
Wrote contents to C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-basement-only.canvas.tsx

Canvas TypeScript check: no errors.

### Turn 57 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\house-on-the-lot-watch.md has been updated.

### Turn 58 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\house-on-the-lot-watch.md has been updated.

### Turn 59 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md has been updated.

### Turn 60 (Assistant)
Vacant land is off this slice. The same house locks, plus a **basement**, left **three Active pages**, all in St. Joseph.

Open [House + basement](C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-basement-only.canvas.tsx) beside the chat for the board.

1. [3901 S 22nd St](https://www.remax-midstates.com/realestate/details/24987130/3901-s-22nd-street-st-joseph-mo-64503) — **$159,000**, 1.25 acres, unfinished basement (laundry), septic recently pumped, no HOA.
2. [10801 SW Bluff Rd](https://showcase.realestatedigital.com/property-details/10801-sw-bluff-rd-saint-joseph-mo-64504-290000542375?l=439802598) — **$189,900**, 2.45 acres, unfinished basement, septic, heat pump.
3. [6501 S 16th St](https://showcase.realestatedigital.com/property-details/6501-s-16th-st-saint-joseph-mo-64504-290000546202?l=437169737) — **$245,000**, 4.85 acres, unfinished basement, septic, electric cooling, horses OK.

St. Joseph’s metro is about 120,000, so the 30-minute clock holds on that city, not on Kansas City. RV zoning is not on any of the three pages.

Dropped tonight for a missing lock: [Independence Truman Rd](https://showcase.realestatedigital.com/property-details/18505-e-truman-rd-independence-mo-64056-290002862648?l=442159275) (crawl, not basement), [Walkertown](https://www.costellorei.com/buy/3515-williston-road-walkertown-nc-27051-1241738) (walkout, 0.65 acre), Kerhonkson (Pending), Kenton OH (sold).

Basement is a filter on this board, not a new hunt lock. Say if you want it locked going forward.

### Turn 61 (Human)
<timestamp>Monday, Nov 23, 2026, 9:08 PM (UTC-5)</timestamp>
<user_query>
Can a modular home be placed on a foundation that has a basement
</user_query>

### Turn 62 (Assistant)
I’ll check your locked house plan and the cheaper-build notes so the answer matches how you’re actually trying to build.
[tool_request: Grep]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job
- pattern: modular|basement
- glob: *.{md,tsx}
- head_limit: 40
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- offset: 90
- limit: 50

### Turn 63 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
.\conversation.md
  204:- 17 Nov 2026, 11:06 PM: Rank houses **closer to a major city, inside 30 minutes**, first, and rank a **basement** higher. Low square footage, including a tiny home, is acceptable. Still site-built. He locked a **metro of about 100,000 or more**. Past 30 minutes **drops**. A basement **ranks higher** and is not required. Casper does not count.
  205:- 17 Nov 2026, ~11:20 PM: Re-pulled against that clock. First board is off. One keep: [10801 SW Bluff Rd, St. Joseph MO](https://showcase.realestatedigital.com/property-details/10801-sw-bluff-rd-saint-joseph-mo-64504-290000542375?l=439802598), Active $189,900, unfinished basement, 2.45 acres. Metro about 120,000. Canvas updated. Not posted to Slack.
  206:- 23 Nov 2026, evening: Asked to show only listings that already match the house locks **and have a basement**. Vacant land off. Three Active pages in St. Joseph: [3901 S 22nd](https://www.remax-midstates.com/realestate/details/24987130/3901-s-22nd-street-st-joseph-mo-64503) $159k, Bluff Rd $189.9k, [6501 S 16th](https://showcase.realestatedigital.com/property-details/6501-s-16th-st-saint-joseph-mo-64504-290000546202?l=437169737) $245k. Canvas: `canvases/house-basement-only.canvas.tsx`. Basement is a filter on this board, not a new hunt lock.
  209:- 23 Nov 2026: Asked for ways to build this floor plan cheaper than stick. Planning ranges, house only: modular with the basement about **$230k–$360k**; post-frame on a slab about **$210k–$320k**; HUD manufactured without the basement about **$150k–$230k**. Stick house contract stays about **$340k–$500k**. SIP, ICF, log, containers, and printed concrete do not clear $250k on this plan. Canvas: `canvases/cheaper-build-methods.canvas.tsx`. No method locked.
  210:- 20 Nov 2026, ~2:00 PM ET: Asked for listings similar to this ranch across the country. Eight Active pages opened the same day, all under the $300k cash ceiling, Alaska and Texas left out. Closest: [3515 Williston Rd, Walkertown NC](https://triadmls.com/properties/NC/Walkertown/27051/10207/3515-williston-road-walkertown-nc-27051/839021370), $245,000, 1,476 sq ft, half bath, walkout basement with a wood fire. Canvas: `canvases/similar-ranch-listings.canvas.tsx`. Not a lot lock. Not posted to Slack.
  214:- 20 Nov 2026: Fireplace centered on the master/living wall. Island and table removed. Fridge, stove, wall oven, and microwave are on the porch wall, with a window and a porch door. Model and plan updated. Sage fiber cement, charcoal roof, white double-hung windows and trim, stained-wood front door, red-brick chimney, stone fireplace surround. Light brown laminate on the whole main floor, no carpet. Dark green cabinets, white counters, gold accents, and an island added to the kitchen. Dark green accent walls in a few rooms, white everywhere else. Wood porch deck. About 8 inches of basement wall above grade. Model includes the king, closets, full bed, table, and shower.
  216:- 19 Nov 2026, afternoon: Wants finished area back around **1,500 sq ft**. An unfinished basement is acceptable if the space can be finished later. Recommendation given: keep the 1,568 sq ft main floor and leave the basement a dry shell.

.\house-on-the-lot-watch.md
  17:- **Inside 30 minutes of a metro of about 100,000 or more** (locked 17 Nov 2026, 11:06 PM). Past that clock, drop it. Casper, Fort Payne, Harrison, Newport, and Winfield do not qualify on their own. Rank a **basement** higher. No basement can stay.
  26:| 3901 S 22nd St, St. Joseph MO | Heartland 2652585 | Active **$159,000** | 1935 frame · 962 sq ft · **unfinished basement** (laundry) · 1.25 ac · septic pumped · public water · no HOA. St. Joseph clock. RV zoning not on the page. | https://www.remax-midstates.com/realestate/details/24987130/3901-s-22nd-street-st-joseph-mo-64503 |
  27:| 10801 SW Bluff Rd, St. Joseph MO | Heartland 2643782 | Active **$189,900** · Showcase updated 23 Nov 2026, 7:15 PM | 1912 farmhouse · 817 sq ft · **unfinished basement** · 2.45 ac · septic · heat pump · no HOA. St. Joseph metro ~120,000. RV zoning not on the page. | https://showcase.realestatedigital.com/property-details/10801-sw-bluff-rd-saint-joseph-mo-64504-290000542375?l=439802598 |
  28:| 6501 S 16th St, St. Joseph MO | Heartland 2635599 | Active **$245,000** · Showcase updated 23 Nov 2026, 7:44 PM | 1927 two-story · 2,000 sq ft · **unfinished basement** · 4.85 ac · septic · public water · electric cooling · no HOA · horses OK. St. Joseph clock. RV zoning not on the page. | https://showcase.realestatedigital.com/property-details/6501-s-16th-st-saint-joseph-mo-64504-290000546202?l=437169737 |
  36:| 4420 Co Rd 36, Winfield AL | Partial basement, but Winfield is not a 100,000-person metro. Birmingham is past 30 minutes. | https://www.jasonwill.com/homes/4420-Co-Rd-36/Winfield/AL/35594/171849163/ |
  50:| 772 Goose Creek Rd, Seymour TN | Sold 2 Oct 2026. Would have been a Knoxville-clock basement. | https://www.compass.com/homedetails/772-Goose-Creek-Rd-Seymour-TN-37865/TNY0I_pid/ |
  51:| 390 NE Ledford Rd, Cleveland TN | Under Contract 23 Oct. Crawl space, not a basement. Chattanooga clock is about 30 minutes. | https://www.intero.com/realestate/details/53180112/390-ne-ledford-road-cleveland-tn-37323 |
  53:| 189 Whitehall Dr, Clarksville TN | Full basement and city sewer, 0.23 acre. | https://www.apexrealtytn.com/real-estate/189-whitehall-dr-clarksville-tn-37042/3632129/206973552 |
  55:| 2109 Chochtimar Trail, Fort Wayne IN | Partial basement, 0.32 acre. | https://www.fortwaynerealestate.org/listing/202640144-2109-chochtimar-trail-fort-wayne-in-46808/ |
  60:| 8400 SE King Hill Rd, St. Joseph MO | 1930 bungalow $99.9k, 1.66 ac, unfinished basement, no HOA. St. Joseph clock would pass. Wastewater not on the USDA page (water “verify”). Do not treat as septic-in until the listing confirms tank or city sewer. | https://usdaproperties.com/property/mo/64504/7342428923/ |
  65:23 Nov basement-required slice: vacant land off. Three St. Joseph houses still clear acres, septic, power, no HOA, and a basement. Independence Truman Rd is a crawl. Walkertown walkout is 0.65 acre. Kerhonkson Pending. Kenton sold.

.\intake.md
  116:- **17 Nov, 11:06 PM, locked:** A **major city** is a metro of about **100,000 or more**. A standalone city the size of Casper does not count. **More than 30 minutes from that metro drops the listing.** Rank a **basement** higher. A house with no basement can stay. **Low square footage is in**, including a tiny-home size, still site-built (not a trailer or manufactured home).
  118:First live pull **17 Nov 2026 night**, then re-ranked the same night. The 100,000-person / 30-minute clock dropped Winfield, Valley Head, Glennville, Newport, Casper, Western Grove, Campton, Pelsor, and Sims. One page still fits: **10801 SW Bluff Rd, St. Joseph MO**, Active $189,900, unfinished basement, 2.45 acres, septic. That metro is about 120,000. Seymour TN’s basement house sold 2 Oct. Clarksville and Fort Wayne basement houses that opened were under 1 acre.
  148:- Basement is **partly finished**: one usable room plus unfinished storage. The desk goes in that **basement office**.
  149:- **Main floor + finished basement together stay under 2,000 sq ft.** Unfinished basement is outside that count.
  189:- That finishes the whole 56 × 28 basement. Finished total is about **3,136 sq ft**. This replaces the earlier cap of main floor plus finished basement under 2,000, and it replaces the partly finished basement.
  191:- The basement **stair stays on the east**, on the right as you walk in the front door. Mudroom and carport stay on the east.
  199:19 Nov 2026, current plan: Finished area is the **1,568 sq ft** main floor. The basement is a **dry unfinished shell** of the same 56 × 28 footprint, with mechanical equipment, the chimney pier, and the stair. **No band room is roughed in**, and no basement rooms are framed. The open floor is space to finish later. This replaces the fully finished basement.
  208:- Screened porch has a wood deck. About 8 inches of concrete basement wall shows above grade.
</workspace_result>

### Turn 64 (Function)
[tool_response]
... 89 lines not shown ...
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

**House option:** cash **~$300k** (raised 10 Nov from ~$250k) if the lot already has a **site-built** house/cabin **and** city/utility electric on the lot. **RV pedestal is not required.** **No mobile / manufactured homes.** **Basement is a nice-to-have**, not a must. **Vacant land remains a co-equal option.** Combined board: `canvases/house-rv-250k.canvas.tsx`.

   110|**House already on the lot (locked 17 Nov 2026 night):** run **only** this search until Brooks says otherwise. Do not refresh vacant land or the current house board. Same land locks except the three changes below. Watch: `house-on-the-lot-watch.md`. Canvas: `canvases/house-on-the-lot.canvas.tsx`.

- A **site-built house or cabin** must already be on the lot. No mobile, manufactured, or shop-only. Brooks would **live in the house**.
- An RV hookup **need not exist**. Zoning must allow one to be **added** for a guest or for Brooks’s RV. Short-term rental is optional.
- Wastewater: a **septic tank already in the yard**, or the house **already on city sewer**.
- Carry-overs: Active or Contingent; more than 1 acre; city/utility meter on the lot; water can wait; no HOA; snow optional; cash ceiling **~$300k**; Alaska and Texas out; every other state equal weight. A holding tank stays, flagged.
- **17 Nov, 11:06 PM, locked:** A **major city** is a metro of about **100,000 or more**. A standalone city the size of Casper does not count. **More than 30 minutes from that metro drops the listing.** Rank a **basement** higher. A house with no basement can stay. **Low square footage is in**, including a tiny-home size, still site-built (not a trailer or manufactured home).

First live pull **17 Nov 2026 night**, then re-ranked the same night. The 100,000-person / 30-minute clock dropped Winfield, Valley Head, Glennville, Newport, Casper, Western Grove, Campton, Pelsor, and Sims. One page still fits: **10801 SW Bluff Rd, St. Joseph MO**, Active $189,900, unfinished basement, 2.45 acres, septic. That metro is about 120,000. Seymour TN’s basement house sold 2 Oct. Clarksville and Fort Wayne basement houses that opened were under 1 acre.

   120|This is housing + rental offset, not the $152k business. Do not spend emergency $35k or retirement.

## New-home design (opened 18 Nov 2026)

Schematic drawn 18 Nov 2026: `canvases/ranch-schematic.canvas.tsx` and `ranch-schematic.html`. It is a builder conversation set, not a sealed permit drawing. Listing hunts are unchanged. The evening revision below is the current plan. Rounds 1–3 are the interview record.

Stated:

- Under **2,000 sq ft**
- Budget **$250,000 house construction only** (land, well, septic, and driveway are separate)
   130|- Basement
- Master fits a **king** bed
- Front or rear porch
- Bathtub not required
- At least one spare bedroom besides the master
- One story, ranch
- Chimney (what it serves is unfinished in the brief)
- Central HVAC, heat and air
- Electrical set up for solar
- Well water
... 70 lines not shown ...

### Turn 65 (Assistant)
Yes. A **modular** house is built to the same residential code as stick-built, then crane-set onto a site-poured or block foundation. That foundation can be a full basement, a walkout, a crawl, or a slab.

Your current plan already matches that: **1,568 sq ft main floor** over a **dry unfinished 56 × 28 shell**. The basement is built on site first, to the factory’s foundation drawing. The boxes land on those walls. Stairs, the chimney pier, and mechanicals are coordinated before the modules leave the plant so the floor has the stair opening and the loads hit the walls, not a trailer frame.

That is different from a **HUD manufactured / mobile** home, which you already ruled out for the hunt. Those can sit over a basement in some counties, but they keep a chassis and are a different code and loan path. Modular is the one that is meant to live on a basement like a stick ranch.

What has to be true on the lot:

- Crane can reach the foundation (trees, power lines, driveway width).
- The factory designs **this** house for a basement, not only for a crawl or slab.
- Local permit treats it as modular / site-built, not manufactured.

The earlier planning range still applies: **modular with that basement, house only, about $230k–$360k**. Land, well, septic, and driveway stay extra. No method is locked.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- old_string: - 23 Nov 2026, evening: Asked to show only listings that already match the house locks **and have a basement**.
- new_string: - 23 Nov 2026, ~9:08 PM ET: Asked whether a modular home can sit on a basement foundation. Yes: modular (residential code, crane-set) is routinely set on a full or walkout basement built on site to the factory plan. HUD manufactured is a different path and stays out of the hunt. Current ranch (1,568 sq ft over an unfinished 56×28 shell) can be that stack if the factory designs the floor and stair for a basement.
- 23 Nov 2026, evening: Asked to show only listings that already match the house locks **and have a basement**.

### Turn 66 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md has been updated.

### Turn 67 (Assistant)
No method is locked. If you want the next step, it is asking two modular plants whether they will stamp this 56 × 28 ranch over an unfinished basement.

### Turn 68 (Human)
<timestamp>Monday, Nov 23, 2026, 9:12 PM (UTC-5)</timestamp>
<user_query>
why is the range for the house price so large is it because of location or other factors
</user_query>

### Turn 69 (Assistant)
I’ll pull the cheaper-build notes so the spread is explained from those numbers, not from a generic estimate.
[tool_request: Glob]
- glob_pattern: **/cheaper-build*
[tool_request: Grep]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job
- pattern: 230k|360k|modular
- glob: *.{md,tsx}

### Turn 70 (Function)
[tool_response]
Result of search in '.': 0 files found


### Turn 71 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
.\conversation.md
  206:- 23 Nov 2026, ~9:08 PM ET: Asked whether a modular home can sit on a basement foundation. Yes: modular (residential code, crane-set) is routinely set on a full or walkout basement built on site to the factory plan. HUD manufactured is a different path and stays out of the hunt. Current ranch (1,568 sq ft over an unfinished 56×28 shell) can be that stack if the factory designs the floor and stair for a basement.
  210:- 23 Nov 2026: Asked for ways to build this floor plan cheaper than stick. Planning ranges, house only: modular with the basement about **$230k–$360k**; post-frame on a slab about **$210k–$320k**; HUD manufactured without the basement about **$150k–$230k**. Stick house contract stays about **$340k–$500k**. SIP, ICF, log, containers, and printed concrete do not clear $250k on this plan. Canvas: `canvases/cheaper-build-methods.canvas.tsx`. No method locked.
</workspace_result>

### Turn 72 (Assistant)
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\cheaper-build-methods.canvas.tsx
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- offset: 122
- limit: 90

### Turn 73 (Function)
[tool_response]
import {
  Callout,
  Divider,
  H1,
  H2,
  Link,
  Row,
  Stack,
  Stat,
    10|  Table,
  Text,
} from "cursor/canvas";

export default function CheaperBuildMethods() {
  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>Cheaper ways to build this ranch</H1>
        <Text tone="secondary">
    20|          Same program: 1,568 sq ft, one story, two bedrooms, open kitchen,
          screened porch, one-car carport, and a wood fireplace. House contract
          only. Land, well, septic, and the driveway stay out, the same way
          they stayed out of the stick-built range. Prices are 2026 planning
          ranges, not bids.
        </Text>
      </Stack>

      <Row gap={20} wrap>
        <Stat value="$340k–$500k" label="Stick-built house contract" />
    30|        <Stat value="$230k–$360k" label="Modular, basement kept" tone="success" />
        <Stat value="$210k–$320k" label="Post-frame on a slab" />
        <Stat value="$150k–$230k" label="HUD home, no basement" tone="warning" />
      </Row>

      <Callout tone="info" title="Where the $250,000 budget actually fits">
        A catalog modular ranch can land near $250,000 when the fireplace is
        a factory unit and the lot can take a truck and a crane. A post-frame
        house on a slab can land there too. The unfinished basement and a
        site-built see-through chimney push both of those middles above
    40|        $250,000. Cabinets, the tile shower, and the heat pump cost about the
        same in every method.
      </Callout>

      <H2>Methods that can cost less than stick</H2>
      <Table
        stickyHeader
        striped
        headers={["Method", "This house", "Floor plan", "What changes"]}
        columnAlign={["left", "right", "left", "left"]}
    50|        rowTone={["success", "info", "warning"]}
        rows={[
          [
            "Modular, state code",
            "$230k–$360k",
            "Catalog ranch, two modules",
            "Factory builds the rooms. The basement, porch, carport, and masonry chimney are site work. A 1,771 sq ft Tennessee ranch was quoted around $205,000 delivered and set, before this basement and chimney.",
          ],
          [
            "Post-frame, barndominium",
    60|            "$210k–$320k slab",
            "Same rooms under one roof",
            "Clear-span frame, then the same walls inside. Porch and carport can share that roof. A basement has to be engineered in and adds about $55,000–$80,000. The outside reads as metal unless it is skinned.",
          ],
          [
            "HUD manufactured",
            "$150k–$230k",
            "Catalog double-wide",
            "Cheapest complete house. Pier foundation, factory fireplace, no 56 by 28 basement. The house-on-the-lot buy board still excludes manufactured homes. The county has to allow one on the acreage.",
          ],
    70|        ]}
      />
      <Text size="small" tone="tertiary">
        Modular and post-frame bands are this 1,568 sq ft house with the porch
        and carport. The modular band also keeps the unfinished basement and a
        site fireplace. The HUD band is home, delivery, a porch, and a pier
        foundation. Sources: S&T Construction, 28 Aug 2026; Exclusive TN Homes,
        27 Oct 2026; Census manufactured-home average for 2025; Requity
        land-home budgets, 29 Oct 2026; Barndo Finder basement note, Oct 2026.
      </Text>
    80|
      <Divider />

      <H2>Methods that keep the drawing and the price</H2>
      <Table
        headers={["Method", "This house", "What it does"]}
        columnAlign={["left", "right", "left"]}
        rows={[
          [
            "Panelized stick",
    90|            "$320k–$480k",
            "The same plan, with walls built in a factory and raised on site. Faster dry-in. The published 2026 bands sit with stick-built, not under it.",
          ],
          [
            "SIPs",
            "Stick price or higher",
            "Foam panels for the walls and roof. Tighter house. The wall package runs above a 2x6 wall, and labor savings rarely clear the $250,000 line on this plan.",
          ],
          [
            "ICF",
   100|            "About 5–20% over stick",
            "Concrete walls in foam forms. Strong envelope. Useful for a basement wall. The whole house prices above a wood frame.",
          ],
          [
            "Log or timber frame",
            "Above stick",
            "Upper Cumberland builders already price these as custom. The floor plan can match. The budget does not.",
          ],
        ]}
      />
   110|
      <H2>Shells that do not produce this house</H2>
      <Text>
        Shipping containers are 8 feet wide, so a 28-foot ranch becomes a row
        of joined boxes, and a basement is a second project. Printed concrete,
        straw, cob, and earthbag are not a cheaper permitted path for this
        plan in this climate when a crew does the work. A yurt, Quonset, or
        A-frame cannot hold the 56 by 28 room layout.
      </Text>

   120|      <Callout tone="neutral" title="Three quotes, one scope sheet">
        Ask a modular dealer, a post-frame builder, and a stick builder to
        price the same sheet: 1,568 sq ft, unfinished basement, 12 by 16
        screened porch, one-car carport, wood fireplace, heat pump. Have each
        one say whether the crane can reach the lot. Cash removes the
        appraisal gap that makes some lenders dislike a barndominium.
      </Callout>
    </Stack>
  );
}
   130|

### Turn 74 (Function)
[tool_response]
... 121 lines not shown ...
## New-home design (opened 18 Nov 2026)

Schematic drawn 18 Nov 2026: `canvases/ranch-schematic.canvas.tsx` and `ranch-schematic.html`. It is a builder conversation set, not a sealed permit drawing. Listing hunts are unchanged. The evening revision below is the current plan. Rounds 1–3 are the interview record.

Stated:

- Under **2,000 sq ft**
- Budget **$250,000 house construction only** (land, well, septic, and driveway are separate)
   130|- Basement
- Master fits a **king** bed
- Front or rear porch
- Bathtub not required
- At least one spare bedroom besides the master
- One story, ranch
- Chimney (what it serves is unfinished in the brief)
- Central HVAC, heat and air
- Electrical set up for solar
- Well water
   140|- Brick exterior wanted, not required
- At least **1.5 baths**

Locked in round 1 (18 Nov 2026):

- **$250,000 is house construction only.** Land, well, septic, and driveway are separate money.
- Household is **Brooks and spouse**. No full-time third resident.
- Bedrooms: **master + 1 spare** only.
- Basement is **partly finished**: one usable room plus unfinished storage. The desk goes in that **basement office**.
- **Main floor + finished basement together stay under 2,000 sq ft.** Unfinished basement is outside that count.
   150|- Porch: **screened rear porch** (his words).
- Chimney serves a **wood-burning fireplace**.
- Parking: **carport** (no garage, no RV pad on this plan).
- Brick if the bid allows. **Fiber cement is acceptable** if brick blows past $250,000.
- **No lot yet.** Plan must drop onto a future 1+ acre lot.
- Baths: **private master shower + a hall half bath.** Guests use the master shower.

Locked in round 2 (18 Nov 2026):

- Screened porch and carport are **outside** the 2,000 sq ft. Both unheated.
   160|- Spare bedroom fits a **full** bed.
- Master has **two reach-in closets**, no walk-in.
- Main floor is **open living / dining / kitchen**, facing the screened porch. Bedrooms at the quiet end.
- Wood fireplace sits **on the wall between the master and the living room**. Round 3 made it see-through.
- **Table for 4**, in the open kitchen.
- **Mudroom with washer and dryer** between the 1-car attached carport and the kitchen.
- Carport is **one car**, roof tied into the house.
- Climate for the drawings: **mixed four-season, light snow** (Tennessee, Kentucky, Missouri, inland Carolinas).
- Basement room is a **band room first**. Office is a small table for a laptop and one monitor.

   170|Locked in round 3 (18 Nov 2026):

- Band room fits the **quartet** (drums, guitar, bass, harmonica) plus the laptop table. About **16 × 18 ft**.
- Main floor stays at least about 1,500. Drawn at **56 × 28 ft = 1,568 sq ft** gross. Finished total **1,856**.
- Fireplace is **see-through**, visible from the master and the living room.
- **Full-size Murphy bed** in the band room (folded up for rehearsal). An 8 ft ceiling fits a full, not a vertical queen. Chosen over the living room so the everyday room stays clear.
- Guest reaches the master shower **through the bedroom**. One bath door.
- Screened porch **12 ft deep × 16 ft wide**, big enough to eat. Firewood stacked on that porch near the door.
- Ceilings **8 ft** on both levels.
- **All electric:** heat pump, heat-pump water heater, electric range.
   180|- **Solar-ready** (200-amp panel, conduit to the south roof, inverter space) plus a **generator inlet** for a future well pump and the fridge.
- Daily door is the **mudroom**. A simple front door stays.
- Master shower is a **custom tile** stall, about **4 × 5 ft**, with a bench. One sink. No tub.

Drawing assumption before the evening revision: front faced north, porch and the solar roof faced south.

Revised the evening of 18 Nov 2026:

- Basement is **one large finished room**. West side is a **home theater** with a screen on the west wall and space for a projector about 20 ft back. East side is the **band area and the mechanical equipment**. A dashed line marks the two sides. It is not a wall.
- That finishes the whole 56 × 28 basement. Finished total is about **3,136 sq ft**. This replaces the earlier cap of main floor plus finished basement under 2,000, and it replaces the partly finished basement.
   190|- **Front door and screened porch swapped.** The front door is on the **south** wall and opens into the kitchen. The screened porch, still 12 × 16, is on the **north** and opens into that same open kitchen. Firewood stays on the porch by the opening.
- The basement **stair stays on the east**, on the right as you walk in the front door. Mudroom and carport stay on the east.
- Master **closets are in the bedroom**, on the west wall. They are not in the bathroom.
- The master **door is beside the fireplace**, from the living room. The spare room keeps its own door to the living room.
- The full-size Murphy bed stays on the band side. Solar-ready conduit still aims at the **south** roof, which is clear because the porch shed is now on the north.
- Projector and screen are owner-supplied. The builder leaves a ceiling outlet and a mount point.

Land, well, septic, and driveway stay out of the $250k. Mirror the plan if the lot needs the porch on another side.

19 Nov 2026, current plan: Finished area is the **1,568 sq ft** main floor. The basement is a **dry unfinished shell** of the same 56 × 28 footprint, with mechanical equipment, the chimney pier, and the stair. **No band room is roughed in**, and no basement rooms are framed. The open floor is space to finish later. This replaces the fully finished basement.
   200|
3D model finishes, 19 Nov 2026:

- Fiber cement in **sage**. Charcoal asphalt roof. White double-hung windows and white trim. Stained-wood front door. Red-brick chimney. The fireplace is brick too. The stone surround is **out**.
- **Light brown laminate** on the whole main floor. No carpet. Shower pan is tile. Basement floor stays concrete.
- Kitchen cabinets **dark green**, counters **white**, **gold** pulls. The island and the table for 4 are **out**. Fridge, stove, wall oven, and microwave are on the **north wall** facing the screened porch, with a window over the sink and a door at the east end of that wall. The half-bath wall was not needed.
- The see-through fireplace is **centered** on the wall between the master and the living room. The master door stays immediately north of it.
- White walls, with dark green accent walls on the living-room side of the spare room, the master wall at the head of the bed, and the half-bath wall facing the kitchen.
- Screened porch has a wood deck. About 8 inches of concrete basement wall shows above grade.


### Turn 75 (Assistant)
The spread is **not mostly location**. It is a planning band with **no lot, no bids, and a few expensive choices still open**. Location is one slice of it.

For this ranch, house only (land, well, septic, driveway out):

- **Modular with the basement:** about **$230k–$360k**
- **Stick:** about **$340k–$500k**

Those are 2026 planning ranges, not quotes.

**What actually stretches the band**

1. **What is in the house.** Cabinets, the tile shower, and the heat pump cost about the same in every method. The **unfinished 56 × 28 basement** and a **site-built see-through chimney** do not. A catalog modular with a factory fireplace can sit near the low end. Pouring that basement and building the masonry chimney on site is what walks the same house toward the high end.
2. **Catalog vs this drawing.** Two factory boxes of a stock ranch are the cheap path. Matching your exact 56 × 28 layout, stair, and fireplace wall is closer to custom and prices up.
3. **The lot, once you have one.** Crane reach, soil, water table, walkout vs full basement, and how far the trucks travel. A bad set can add tens of thousands without changing the floor plan.
4. **Labor market.** That is the location piece. The same boxes cost less to set in a cheaper county than in a tight one. It is real, but it is not the whole $130k gap.

The **$250k** house budget only fits the low-to-middle of modular (or post-frame on a **slab**, which drops the basement). Keep the basement and the masonry chimney, and the middle of both methods sits **above** $250k.

A real quote from one plant, on one lot, for this sheet, should land in a much tighter window than $230k–$360k. The range is wide because those three things are still unset.

### Turn 76 (Human)
<timestamp>Monday, Nov 23, 2026, 9:13 PM (UTC-5)</timestamp>
<user_query>
Can you locate modular houses that are already built that have a basement with our other paremeters on the market now or recenly dropped from the market?
</user_query>

### Turn 77 (Assistant)
I’ll search live listings for already-built modular houses with a basement that still match the lot locks, and I’ll include pages that just left the market.
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\house-on-the-lot-watch.md
- limit: 25
[tool_request: GetDynamicTools]
- namespace: cursor
- toolName: WebSearch

### Turn 78 (Function)
[tool_response]
# House already on the lot

Chat: land hunt, this thread. Say **refresh** to re-hit this board only. Do not refresh vacant land or the older house+RV board unless Brooks asks. Re-fetch primary pages the same day before recommending.

Last live check: **23 Nov 2026, evening ET**. Slack `#propertysearch`.

## Locked filters

- **Active or Contingent.** Drop Sold, Pending, Expired, Withdrawn, Under Contract.
    10|- A **site-built house or cabin** is already on the lot. Brooks would live in it. No mobile, manufactured, park model, or shop-only. **Low square footage is in**, including a tiny home on a foundation or crawl space.
- An RV hookup **does not have to exist**. Zoning must allow a hookup to be added for a guest or for Brooks’s RV. Short-term rental is optional.
- **More than 1 acre** (1.00 acre fails).
- **City/utility meter on the lot.** “At the road” or off-grid is a gap.
- Wastewater: **septic tank already in**, or the house **already on city sewer**. A holding tank stays, flagged. Perc-only is a gap.
- Water can wait.
- **No HOA / POA.**
- **Inside 30 minutes of a metro of about 100,000 or more** (locked 17 Nov 2026, 11:06 PM). Past that clock, drop it. Casper, Fort Payne, Harrison, Newport, and Winfield do not qualify on their own. Rank a **basement** higher. No basement can stay.
- Snow optional. Cash ceiling **~$300k**.
- **Map:** every US state except **Alaska** and **Texas**, equal weight.
    20|- Foreclosure / REO / auction still gets a scan when this board is refreshed. Same lot locks.

## On the board

| Address | MLS | Status this check | Why it stays | Primary URL |
| --- | --- | --- | --- | --- |
... 41 lines not shown ...

### Turn 79 (Function)
[tool_response]
{"tool":"WebSearch","description":"Search web for real-time info on any topic; use for up-to-date facts not in training data, like current events or tech updates. Results include snippets and URLs.","inputSchema":{"type":"object","properties":{"search_term":{"type":"string","description":"The search term to look up on the web. Be specific and include relevant keywords for better results. For technical queries, include version numbers or dates if relevant."},"explanation":{"type":"string","description":"One sentence explanation as to why this tool is being used, and how it contributes to the goal."}},"required":["search_term"]}}

### Turn 80 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find Active modular homes with a basement and acreage under $300k.","search_term":"modular home for sale basement 2 acres under $300000 Active 2026"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Second pass for modular ranch on basement foundation, not manufactured.","search_term":"\"modular\" ranch basement septic acres for sale $199000 $289000"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find recently sold or pending modular houses with basements.","search_term":"sold modular home full basement 2 acres 2026 under $300000"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find modular homes listed as prefab or factory-built on a basement.","search_term":"prefab modular house walkout basement for sale 1.5 acres no HOA"}
- namespace: cursor
- toolName: WebSearch

### Turn 81 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [128 W Nance Springs Road, Resaca Property Listing: MLS® #1543145](https://www.thetorgersonteam.com/listing/1543145-128-w-nance-springs-road-resaca-ga-30735/)
2. [128 W Nance Springs Rd, Resaca, GA 30735 — USDA Eligible](https://usdaproperties.com/property/ga/30735/5425163596/)
3. [4431 Bennett Road, Buford, GA | $235,000 | 3 bd](https://www.jeffcrowecre.com/residential/homes/buford-ga/4431-bennett-road-7864453)
4. [4170 Mercersburg Rd, Mercersburg, PA 17236 — USDA Eligible](https://usdaproperties.com/property/pa/17236/4653439370/)
5. [16751 San Juan Lane Saguache, CO 81149](https://ncreteam.com/listings/16751-san-juan-lane-saguache-co-81149-2)

Synthesis:
The closest match is 128 W Nance Springs Rd, Resaca, GA: an active 3-bed, 2-bath modular home on exactly 2 acres for $194,900, but it has a crawl space rather than a full basement [1][2]. The Buford, GA singlewide is active at $235,000 on 1.93 acres but has no basement [3]. No result meets all criteria: modular, full basement, 2 acres, under $300,000, and active.

Highlights:
<result id="1">
<title>128 W Nance Springs Road, Resaca Property Listing: MLS® #1543145</title>
<url>https://www.thetorgersonteam.com/listing/1543145-128-w-nance-springs-road-resaca-ga-30735/</url>
<content># 128 W Nance Springs Road, Resaca, GA

 $194,900 

 3 

 Beds 

 2 

 Baths 

 1,680 

 Square feet 

 2.00 

 Acres 

## About 128 W Nance Springs Road

MOTIVATED SELLER Enjoy the peace and space of country living on 2 acres in Resaca, GA. This 3-bedroom, 2-bathroom manufactured home offers a comfortable layout with an extra den space that can be used as a second living area, office, or flex space. The property also includes two outbuildings, providing plenty of room for storage, hobbies, or a workshop. Located in a quiet rural setting, you'll have the privacy of the country while still being conveniently located near the interstate for an easy commute. If you're looking for a home with land, space, and a peaceful setting, this one is worth a look! Buyers are responsible to verify all things deemed important including but not limited too school zones, square footage etc.

## Features of 128 W Nance Springs Road 

| MLS® # | 1543145 |
| --- | --- |
| Price | $194,900 |
| Bedrooms | 3 |
| Bathrooms | 2.00 |
| Full Baths | 2 |
| Square Footage | 1,680 |
| Acres | 2.00 |
| Year Built | 1986 |
| Type | Residential |
| Sub-Type | Single Family Residence |
| Style | Modular, Other |
| Status | Active |

## Community Information 

| Address | 128 W Nance Springs Road |
| --- | --- |
| Subdivision | Briar Point |
| City | Resaca |
| County | Whitfield |
| State | GA |
| Zip Code | 30735 |

## Amenities 

| Utilities | Cable Available, Electricity Available, Phone Available, Water Available |
| --- | --- |
| Parking | Gravel |
| Is Waterfront | No |
| Has Pool | No |

## Interior 

| Cooling | Ceiling Fan(s) |
| --- | --- |
| Fireplace | Yes |
| # of Fireplaces | 1 |
| Has Basement | Yes |
| Basement | Crawl Space |

## Exterior 

| Exterior Features | Storage |
| --- | --- |
| Construction | Vinyl Siding |
| Foundation | Permanent |

...

## Additional Information 

| Date Listed | September 21st, 2026 |
| --- | --- |
| Foreclosure | No |
| Short Sale | No |
| RE / Bank Owned | No |</content>
</result>

<result id="2">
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

...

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

Price history 13 events

| Date | Event | Price |
| --- | --- | --- |
| 2026-10-05 | Price Changed | $194,900 |
| 2026-10-05 | Price Changed | $194,900 |
| 2026-09-21 | Listed | $200,000 |
| 2026-09-21 | Listed | $200,000 |</content>
</result>

<result id="3">
<title>4431 Bennett Road, Buford, GA | $235,000 | 3 bd</title>
<url>https://www.jeffcrowecre.com/residential/homes/buford-ga/4431-bennett-road-7864453</url>
<content>4431 Bennett Road, Buford, GA | $235,000 | 3 bd

Active 19 days listed Listed 2026-11-01

# 4431 Bennett Road, Buford, GA 30519

- 3

bd
- 1

ba
- 960

SF
- 1.93

ac lot

Single-family home

List price

$235,000

$245/SF list

1 / 27 View all 27 photos

Location

4431 Bennett Road, Buford GA 30519

## About this home

Country living close to I-985 and Lake Lanier! Almost two acres with an older singlewide modular home to start your journey. This 3-bedroom, 1-bath home needs work, giving you the chance to build equity through renovation and make it your own. 3 installed window units, 2 uninstalled window units, 3 detached baseboard heaters With the outbuildings: a barn with a concreate mechanic's pit in the first bay. shed, workshop, and garage offer room to store all your equipment needed for your dreams, from tools and projects to vehicles and hobbies. Add a charming goldfish pond, and the property has the space and character that's hard to find at this price. Perfect starter home or investment property. Sold strictly As-IS. Buyer to verify all details, including square footage, acreage, and condition. Bring your tools and your vision! Cash or renovation/conventional loan buyers only.

...

## Home facts

Property type

Single-family home

Status

Active

Bedrooms

3

Full baths

1

Living area

960 SF

Lot size

1.93 acres

Year built

1979

Levels

One

Main-level bedrooms

3

Parking

Carport, Kitchen Level, Parking Pad

Style

Mobile

Construction

Vinyl Siding

...

Lot

Level, Private, Sloped

...

### Is this home still available?

This page shows the status reported in the MLS (Active) as of the last update. Status can change quickly, so ask through the form to confirm before you tour.

...

Listing data last updated from FMLS Nov 20, 2026, 1:19 PM ET. Figures are list prices from current inventory (Active, Active Under Contract and Pending), not sales prices or appraisals. Information deemed reliable but not guaranteed.</content>
</result>

<result id="4">
<title>4170 Mercersburg Rd, Mercersburg, PA 17236 — USDA Eligible</title>
<url>https://usdaproperties.com/property/pa/17236/4653439370/</url>
<content># 4170 Mercersburg Rd

Mercersburg, PA 17236

 

$120,000

4170 Mercersburg Rd, Mercersburg, PA

✓ USDA Eligible$0 down payment may be available

📅 Listed 2026-08-27

## Why USDA?

- $0 down payment
- Competitive interest rates
- Low & no-PMI programs
- Flexible credit options

3 Bedrooms 1 Bathrooms 1,100 Sq Ft

## About This Property

Opportunity awaits! This 3-bedroom, 1-bath modular home offers plenty of potential for the buyer ready to roll up their sleeves and make it their own. The home features a iving area, an eat-in dining area, kitchen, and a full basement with exterior access only. Outside, you'll find a level yard, detached garage/shed and additional storage sheds. Property is in need of repairs and updating and is being sold in its current condition. Bring your ideas, your tools and your vision to see what this property could become!

...

Asking price$120,000 ▼ $60,402 33.5% below the average estimate Avg.

...

## Property Details

Type
: Single Family
Lot size
: 0.49 acre lot
Price / sq ft
: $109
Stories
: 2
Annual tax
: $2,078
ZIP code
: 17236

...

### Land Info

- Lot Size Acres: 0.4899908
- Lot Size Square Feet: 21344

...

### Other Property Info

- Annual Tax Amount: 2078
- Source Listing Status: Active
- County: FRANKLIN
- Disclaimer: Standard
- Ownership: Fee Simple

...

### Building and Construction

- Total Square Feet Living: 1100
- Year Built: 1969
- Above Grade Finished Area: 1100

...

- Levels: 2
- Property Age: 57
- Levels or Stories: 2
- Structure Type: Detached
- Total Area Sqft: 1100
- Architectural Style: Modular/Pre-Fabricated

...

Price history 1 event

| Date | Event | Price |
| --- | --- | --- |
| 2026-08-27 | Listed | $165,000 |</content>
</result>

<result id="5">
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

Mountain views, solitude with no HOA! This 2000 modular on 5 acres has 4 bedrooms, 2 bathrooms and comes with a large shipping container. Owner has done some improvements including: removing popcorn ceiling in living room, kitchen, two bedrooms, and both bathrooms; installing new carpet in one bedroom; improving closets with flooring, shelving and/or sliding barn doors; installing a pellet stove; installing a new furnace in 2025 and a new on demand hot water heater. Propery offers over 1,700 square feet of living space with an open eat-in kitchen, living room and a nook for a home office or gym. There is newer laminate flooring in the living space, carpet in bedrooms and linoleum in the kitchen. ... There is a fenced in back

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

...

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

Original List Price

$239,000

Listed

Oct 26, 2026</content>
</result>
---


### Turn 82 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Buy houses in Saguache County - Nestoria](https://www.nestoria.us/saguache-county/house/sale)
2. [Hickory-C on 570 W Ranch Rim — Hunt, TX House & Land Package | Modular Home Source](https://modularhomesource.com/tx/hunt/570-w-ranch-rim-2rmulk)
3. [Michaelhomesales.com Search Results](https://www.michaelhomesales.com/search/results/2a9p/)
4. [2050 NM-21, Miami, NM 87729 | MLS: 113669 | LandWatch](https://www.landwatch.com/colfax-county-new-mexico-farms-and-ranches-for-sale/pid/423506430)
5. [43 Guthrie Dr, GERRARDSTOWN Property Listing: MLS® #WVBE2056078](https://www.4jre.com/listing/wvbe2056078-43-guthrie-dr-gerrardstown-wv-25420/)

Synthesis:
The closest match is a 2017 modular ranch-style home in Baca Grande, Colorado: ¾ acre, water/septic/electricity, listed at $170,000—below your range [1]. A 1,324-sq-ft house plus 800-sq-ft trailer on 4 acres, with separate septic/leach fields, is listed at $290,000—just above it [1]. No result shows a modular ranch with a basement and septic within $199,000–$289,000.

Highlights:
<result id="1">
<title>Buy houses in Saguache County - Nestoria</title>
<url>https://www.nestoria.us/saguache-county/house/sale</url>
<content># 108 houses for sale in Saguache County

...

USD 269,000 USD 173/sq.ft

62200 County Road Ee

 Saguache County 

 · 1,550 sq.ft · 1 Bedroom · 1 Bath · House 

 · Equipped kitchen 

 Saguache County · 1,550 sq.ft · 1 Bedroom · 1 Bath · House · Equipped kitchen 

Want to homestead with ultimate peace and privacy? This unique, one story, strawbale home sits on 40 acres with stunning 360 views and borders 326 acres of public land to the west (leased for cattle). This property includes a functioning solar system with lithium batteries, permitted domestic well, septic, barn and much more. This homesteaders paradise has so much potential. There is also an over 200 sq ft. Separate cabin with bedroom and storage loft with makeshift kitchen area that also is connected to the solar system and propane.

...

USD 229,900 USD 288/sq.ft

...

Wow! Look at this amazing ideal hunting cabin that sits in prime location with mountain views on nearly 1 acre! Just minutes to Valley View and Joyful Journey Hot Springs, this cozy 6D log frame cabin is adjacent to BLM land. No covenants, no HOA. Off-grid living with your own photovoltaic solar panels and batteries, 500 gallon propane tank, 775 foot well and septic. Septic has been recently pumped and inspected. Spring runs behind the property.

...

USD 200,000

16400 Hawk Avenue

40 acres with a head start on your colorado dream! An incredible opportunity awaits in Saguache, Colorado! Priced at $200,000, this expansive 40-acre property offers an unfinished home with an existing concrete foundation, enclosed structure, and interior framing designed for 4 bedrooms and 2 bathrooms, including a spacious primary suite with a large walk-in closet. A generous covered back porch provides additional outdoor living potential. Significant improvements are already in place, including an installed septic system awaiting electrical connection to the pump, a main well with an installed submersible pump and completed water testing, plus an additional natural artesian well. The first state plumbing inspection has been completed, with septic documentation and water testing results available. Additional features include a partially insulated shed, remaining insulation materials, and a chicken coop. Whether you’re envisioning a private homestead, peaceful rural retreat, or your ow

USD 200,000

...

USD 170,000 USD 343/sq.ft

360 Camino Baca Grande

 · 495 sq.ft · 1 Bedroom · 1 Bath · House 

 Saguache County · 495 sq.ft · 1 Bedroom · 1 Bath · House 

Charming Ranch-Style Fixer-Upper in Baca Grande! This adorable modular ranch-style home sits on a peaceful ¾-acre lot in the sought-after Baca Grande HOA. Built in 2017 on a foundation and fully insulated, it includes water, septic, and electricity (currently winterized). Nestled among piñon trees with breathtaking views of the Crestone Peaks, this fixer-upper is perfect for a dream home, retreat, or rental. Enjoy easy access to hiking trails, a dog park, the Crestone Golf Club, and downtown Crestone’s quaint shops and cafes. The Baca Grande community, nestled in the Sangre de Cristo Mountains, offers tranquility, fresh mountain air, and plenty of outdoor recreation. A rare find for those seeking a slower pace of life! For more details on the Baca Grande HOA, visit their official website

USD 170,000

...

USD 290,000 USD 219/sq.ft

34045 US Highway 285

 · 1,324 sq.ft · House 

 Saguache County · 1,324 sq.ft · House · Office room · Equipped kitchen · Heating 

Most affordable Investment Property in the region, property has two livable structures, live in one and rent the other. Both structures have been remodel for your living comfort. The house has two bedrooms upstairs, downstairs has a large open kitchen, full ... The house is 1300 square feet and the adjoining trailer on the property is 800 square feet with two bedrooms, office, laundry area, with 1 & ¾ bath, the open kitchen dining and living room has a free standing wood burning stove. Both structures share a newl</content>
</result>

<result id="2">
<title>Hickory-C on 570 W Ranch Rim — Hunt, TX House & Land Package | Modular Home Source</title>
<url>https://modularhomesource.com/tx/hunt/570-w-ranch-rim-2rmulk</url>
<content># 570 W Ranch Rim

4.49 acres · land listed at $199,000

Imagine a brand-new Hickory-C built on this 4.49-acre lot in Hunt, Texas — land and home together, from $464,770 all-in.

## Hickory-C

3 bd · 2 ba · 1,955 sqft

Lot

$199,000

Home (build)

$232,549

Site work (est)

$33,221

All-in total $464,770

Starting at $3,012/mo

## Site work breakdown

Excavation, utilities, and permits to put a home on raw land — the line buyers most often forget. Rough placeholder until we pull this lot's data.

- Site work (flat placeholder)$33,221

...

## About this 4.49-acre lot

This 4.49-acre parcel near Hunt is priced at $199,000 for the land. It's the foundation for a Hickory-C build — talk to your local home consultant for site specifics like access, slope, and utilities.</content>
</result>

<result id="3">
<title>Michaelhomesales.com Search Results</title>
<url>https://www.michaelhomesales.com/search/results/2a9p/</url>
<content>$465,000 

Great ranch-style home situated on two lots totaling 1.8 acres in the desirable Turkey Rock Ranch community! This 1,654 SF modular home offers 3 bedrooms, 2 bathrooms, and an oversized 2-car attached garage. The spacious floor plan includes all kitchen appliances, plus the washer and dryer. Enjoy mountain living just 12 miles from Woodland Park, surrounded by National Forest with endless opportunities for hiking, off-road trails, hunting, and fishing. The property also features RV parking with hookups, a chicken coop, storage shed, and inviting front and back decks perfect for relaxing or entertaining. Additional highlights include a private well, septic system, durable log siding, and a lowmaintenance metal roof. Experience peaceful mountain living with easy access to year-round outdoor recreation. Thanks for showing!

 3 Beds ⋅ 2 Baths ⋅ 2377760 MLS</content>
</result>

<result id="4">
<title>2050 NM-21, Miami, NM 87729 | MLS: 113669 | LandWatch</title>
<url>https://www.landwatch.com/colfax-county-new-mexico-farms-and-ranches-for-sale/pid/423506430</url>
<content>Available

$559,000

# 2050 NM-21 , Miami, NM 87729(Colfax County)

Size: 80 Acres

Type: Farms and Ranches, Recreational Property, Hunting Property, House

## Outdoorsman Retreat

"Outdoorsman Retreat" Privacy and views into southern Colorado and north east New Mexico over a dedicated, recorded easement, fenced for convenience, with excellent steel gate at State Highway 21. The entrance is approximately 1 mile west of Miami NM. 80 +/- deeded acres with 80 shares of Miami Water Users Association and one domestic water meter. Telephone and Electricity are buried to an existing modular building which has been fitted out for habitation. Septic system is permitted to handle a three bedroom home so owner could build a new home. There is an enormous existing Pole Barn approximately 60ftby 60ft covered and 60ft by 45ft enclosed. This building is insulated and ample enough room to hold all your toys. There is a finished part to this building (approx. 19 ft by 45 ft) on slab which is excellent safe storage. The remainder is on dirt with a tall roll up door (approx. 11 ft ...</content>
</result>

<result id="5">
<title>43 Guthrie Dr, GERRARDSTOWN Property Listing: MLS® #WVBE2056078</title>
<url>https://www.4jre.com/listing/wvbe2056078-43-guthrie-dr-gerrardstown-wv-25420/</url>
<content># 43 Guthrie Dr, GERRARDSTOWN, WV

 $820,000 

 3,920 

 Square feet 

 7.54 

 Acres 

## About 43 Guthrie Dr

. The Unique Opportunity Only Happens Occasionally As This 7.54 Plot Of Beautiful Flat Land, Offers 2 Modular Homes! Each Home Has Its Own Well and Septic. The First Modular, With Address of 43 Guthrie Drive , Gerrardstown WV- A And The Other Address 43 Guthrie DriveGerrardstown WV-B. Lets Go Through Each Home -Modular A, Is A 80x28, Sits In a Wonderful Spot At The Front Of The Acreage, With A Detached 3 Car Carport, Metal 1 Car Garage/Storage Shed And Comfortable Back Deck With A Beautiful View Year Around View Of The 4 Seasons! Fully Updated In 2010, You Walk Into An Oversized Living, Open View To Updated Kitchen. The Sizeable Kitchen Has Tons Of Storage, Kitchen Island, Extra Counterspace, Granite Countertops, Small Bar, Desk Area And Stainless Steel Appliances. Next To The Kitchen Is A Formal Seperater Dining Room. The Home Flows Well As You Move To A Primary Bedroom, Spacious With Primary Bathroom Semi Cathedral Ceilings, Walk In Closet And Full Bathroom, Soaking Tub, Stand Alone Shower. The Main Level Has 2 Additional Bedrooms With Spacious Closets. Moving The Basement, The Ceiling Is Approx 9 Feet High, Large Open Area, 2 Finished Rooms, Workshop Area And Large Woodstove. Finally A Walkout Doorway To Yard. This Home Does Not Currently Have Internet, But There Is An Option For It, The Seller Chooses Not To Have It. The Heating In This Home Is Electric HVAC And Woodstove Heat, And Has Central A/C. The 2nd Modular Home On The Property, 43 Guthrie Drive Gerrardstown WV- B, Sits Further Back On The Property For Its Own Privacy! Driving Back Youll Notice A Newly Poured Blacktop Lane. This Modular Home Is A 53x24 With An Additional 24x36 Recroom And Has 3 Bedrooms and 2 Bathrooms. This Home Is Currently Rented To A Family Who Would Like To Continue To Stay. A Cozy Home With Open Eat In Kitchen, Living Room, Large Rec Room, 3 Bedroom and 2 Full Bathrooms, Modular B Does Not Have A Basement. This Home Does Currently Have Internet. The Heat Is Baseboard, Gas Wall Unit and Window A/C Units For Cooling. Call Listing Agent With Questions. Waiting On Plat and Records To Show The Well And Septic Particulars And Details Of Each. Electric Company Is First Energy, No Water Or Sewer Bills Due To Being Well And Septic. Both Septics Were Pumped in 2024 By Dunhams Septic. Receipt Available. No HOA, Unrestricted, Seller Has Checked With County And Land Can Be Subdivided. Property Sold As Is Both Homes Are In Good Shape. All Specs For Information On Levels Are For Home A Due To System Not Letting Me Seperate the 2 Homes And Cannot Enter As Seperate Listings Due To Only 1 Tax Record.

## Features of 43 Guthrie Dr 

| MLS® # | WVBE2056078 |
| --- | --- |
| Price | $820,000 |
| Bathrooms | 0.00 |
| Square Footage | 3,920 |
| Acres | 7.54 |
| Year Built | 2000 |
| Type | Multi-Family |
| Sub-Type | Other,Detached |
| Style | Modular/Pre-Fabricated |
| Status | Active |

...

| Has Basement | Yes |
| Basement | Improved, Interior Access, Heated, Unfinished, Sump Pump, Space For Rooms, Walkout Level |</content>
</result>
---

Title: Buy houses in Saguache County - Nestoria
URL: https://www.nestoria.us/saguache-county/house/sale
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\7f3a7d10-98d1-490e-bf5c-cd4e1b9d308d.txt
Size: 34.8 KB, 423 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---


### Turn 83 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [17724 Boone Robinson Road, Patriot, IN 47038](https://www.tudorsquare.com/real-estate/17724-boone-robinson-road-patriot-in-47038/208528/205793434)
2. [922 Fillmore St, Millersburg, IA 52308 | 48 Photos  - Movoto](https://www.movoto.com/millersburg-ia/922-fillmore-st-millersburg-ia-52308/pid_j7vqoliqdh/)
3. [744 Harrison Rd, Norway, ME 04268 - MLS 1652243 - Coldwell Banker](https://www.coldwellbankerhomes.com/me/norway/744-harrison-rd/pid_69723552/)
4. [Sales - Comfortable one floor living    SOLD - Searesport, Maine](http://www.hometownre.org/ViewListing.php?from=Sales&id=286)
5. [4543 Magnolia Ave, Feasterville-Trevose, PA 19053 - MLS PABU2112092 - Coldwell Banker](https://www.coldwellbankerhomes.com/pa/feasterville-trevose/4543-magnolia-ave/pid_69084482/)

Synthesis:
Yes. The best match is 17724 Boone Robinson Road, Patriot, Indiana: a 2011 modular home with a full unfinished walk-out basement on 2.5 acres, sold for $240,000 on October 26, 2026 [1]. The Iowa property sold for $200,000 on 1.81 acres but the listing does not confirm a full basement [2].

Highlights:
<result id="1">
<title>17724 Boone Robinson Road, Patriot, IN 47038</title>
<url>https://www.tudorsquare.com/real-estate/17724-boone-robinson-road-patriot-in-47038/208528/205793434</url>
<content>17724 Boone Robinson Road, Patriot, IN 47038

# 17724 Boone Robinson Road Patriot, IN 47038 

#### $240,000 

 Est. Mortgage --/mo 

 3 Beds 2 Full Bath 1680 sq ft 12 Days on Market 

Come take a look at this 3 bedroom 2 bathroom modular home in Switzerland County! This home is located on a quiet country road just minutes from Aurora/Lawrenceburg. Sitting on 2.5 acres the home was built in 2011 and offers 1680 sqft and has a full unfinished walkout basement for potential additional living space. Nice large kitchen with newer appliances and a pantry. The living room offers a wood burning fireplace for supplemental heat and provides a nice place to hang the stockings. Primary suite offers a large bath and walk in closet! Outside you have a detached pole barn garage complete with concrete, electric and door openers. The lot is nice with plenty of space for gardening or play! Call today!

Come take a look at this 3 bedroom 2 bathroom modular home in Switzerland County! This home is located on a quiet country road just minutes from Aurora/Lawrenceburg. Sitting on 2.5 acres the home was built in 2011 and offers 1680 sqft and has a full unfinished walkout basement for potential additional living space.

...

| MLS #: | 208528 |
| --- | --- |
| Listing Price: | $279,900 |
| Sold Price: | $240,000 |
| Sold Date: | 10/26/2026 |
| Property Type: | Residential |
| Property Subtype 1: | Single Family |
| Status: | Closed |
| Bedrooms: | 3 |
| Full Baths: | 2 |
| Square Footage: | 1,680 |
| HOA Amount: | $0 |
| Lot Square Footage: | 108,900.00 |
| Acres: | 2.5 |
| City: | Patriot |
| County: | Switzerland |
| ZIP: | 47038 |
| Year Built: | 2011 |
| Age: | 0 |
| Parcel ID: | 78-10-09-500-002.003-006 |
| Township: | Posey |

...

| Property Disclaimer: | Information has not been verified, is not guaranteed and subject to change.

...

| Buildings: | Pole Barn |
| Basement Features: | Bath Rough-In, Unfinished, Walkout |
| Basement: | Full |
| Basement Y/N: | Yes |
| Bath 1 Level: | 1 |
| Bath 2 Level: | 1 |
| Bath 1: | Full |
| Bath 2: | Full |
| Construction: | Vinyl Siding |

...

| Total Basement SF: | 1,680 |
| Total Finished SF: | 1,680 |</content>
</result>

<result id="2">
<title>922 Fillmore St, Millersburg, IA 52308 | 48 Photos  - Movoto</title>
<url>https://www.movoto.com/millersburg-ia/922-fillmore-st-millersburg-ia-52308/pid_j7vqoliqdh/</url>
<content>Sold on 05/15/2026

# 922 Fillmore St, Millersburg, IA 52308

$200,000

Last sold 05/15/2026 after 262 Días

- 4

cama
- 2

baño
- 1,976

Sqft ($101/Sqft)

 House not for sale 

## About 922 Fillmore St

| Property type House | Vecindario Outofarea | Year built 2023 | HOA fee $0/month | Lot size 1.81 Acre | Learn about the Movoto estimate Movoto estimate $180K-$220K |
| --- | --- | --- | --- | --- | --- |

Property description

Discover small-town living with this 2023-built 4 bed, 2 bath modular home on 1.81 acres in Millersburg, Iowa. This move-in ready home features an open floor plan, modern kitchen, primary suite with private bath and large closet, and spacious living areas throughout. Enjoy peaceful country views and room to grow with nearly 2 acres of land. A second house also sits on the property—perfect for storage, a workshop, or future renovation potential. Whether you're looking for a starter home, space for a family, or a quiet rural retreat, this property offers great flexibility and value. Located in a welcoming small-town community with easy access to local amenities.

Listed by Listing Agent - Trent Forrest Listing Agent Contact: 319-642-0254 Listing Office - Iowa Elite Marketing Group

MLS#202505400 • last updated 5 months ago

Movoto checked Iowa City Area Association of REALTORS® for data 13 minutes ago

| Overview | |
| --- | --- |
| Enfriamiento/AC | CentralAir |
| Calefacción | ForcedAir, NaturalGas |
| Niveles/Estilo | ManufacturedHouse |
| MLS # | 202505400 |
| SubType | Acreage |
| Status | Sold |
| Lot Size (Acres) | 1.81 |
| Property Tax | 1472 |
| Builder Name | Modular |
| Year Built | 2023 |

| Interior | |
| --- | --- |
| Total # of Bathrooms | 2 |
| # of Full Baths | 2 |
| Total # of Bedrooms | 4 |
| Laundry | InBasement, MainLevel |
| Flooring | Carpet, LVP |
| Appliances | Dishwasher, Dryer, RangeOrOven, Refrigerator, Washer |
| Interior Features | Other, Island, KitDiningRmComb |
| Fireplace | None |

| Exterior | |
| --- | --- |
| Construction | Composit, Vinyl |
| Parking | Carport, Guest, OffStreet |
| Exterior Features | Barn, Deck, Garden, Shed |
| Lot Features | OneToTwoAcres |

...

## Historia de la propiedad for 922 Fillmore St 

Price Changed on May 15, 2026 to $200,000

- may 2026

 MLS # 202505400
- May 15, 2026 Sold

$200,000 (-20.0%)
- May 5, 2026 Pending

— 
- Jan 13, 2026 Price Change

$250,000 (-15.3%)
- Aug 25, 2025 Listed

$295,000</content>
</result>

<result id="3">
<title>744 Harrison Rd, Norway, ME 04268 - MLS 1652243 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/me/norway/744-harrison-rd/pid_69723552/</url>
<content># 744 Harrison Rd Norway, ME 04268

 

1/1

 $370,000 

- Sold
- Closed
- Single Family
- 3 Beds
- 2 Full Baths
- 1,458 Sq. Ft.
- 1.44 Acres

 

1/1

Wow!! Check Out this Amazing Turn-Key Ranch With Farmers Porch and Daylight Basement!! Built in 2021 and is Located in Beautiful Norway Maine! The Features Include: 3 Bedrooms 2 Full Bathrooms, Open Concept Layout, Chef Style Large Kitchen with Island, Large Primary Suite with Primary Bathroom, Primary Bath Soaker Tub and Walk in Shower, Walk in Closets, Farmers Porch, First Floor Laundry, Freshly Painted, New Bedroom Flooring, Hybrid Electric Hot Water and So Much More!! Expansion Possibilities in the Daylight Basement as Well.

...

- Sold For: $370,000

...

- Status: Closed
- Type: Single Family
- Source: MREIS

...

### Structural Information

- Architectural Style: Raised Ranch, Ranch
- Structure Type: Modular
- Construction: Vinyl Siding, Other, Wood Frame
- Basement: Yes
- Basement Desc.: Interior, Walk-Out Access, Full, Unfinished
- Roof: Shingle
- Square Feet: 1,458
- Sq. Ft. Source: Public Records
- Finished Total: 1,458 Sq. Ft.
- Finished Above Grnd: 1,458 Sq. Ft.
- Year Built: 2021

### Lot Features

- Lot Size (Acres): 1.44
- Lot Size (Sq. Ft.): 62,726.4
- Zoning: Res
- Lot Description: Rolling/Sloping, Open, Near Golf Course, Near Public Beach, Near

...

## Price & Sales History for 744 Harrison Rd 

Date Details Price Change Source

4/03/2026 Sold $370,000 -2.37% MLS

2/27/2026 Listed $379,000 — MLS

Disclaimer: Historical sales information is derived from public records provided by the county offices. Information is not guaranteed and should be independently verified.</content>
</result>

<result id="4">
<title>Sales - Comfortable one floor living    SOLD - Searesport, Maine</title>
<url>http://www.hometownre.org/ViewListing.php?from=Sales&id=286</url>
<content>Sales - Comfortable one floor living SOLD - Searesport, Maine

 

| | |
| --- | --- |
| | |
| | |

| Title: | Comfortable one floor living SOLD | Bedrooms: | 2 |
| --- | --- | --- | --- |
| Address: | 15 Cobb Rd. | Bathrooms: | 2 |
| Price: | 189,900.00 | Heat: | Forced Hot Water |
| Lotsize: | 1.75 acres | Comment: | Well Maintained two bedroom, 2 bath Maine made Oxford Modular home, 24, 44 with addition & garage. Full Bsmt with walkout, gardens, private yard, 1.75 ac on town maintained road. |
| Sq Feet: | 1056 | | |
| City: | Searesport | | |
| MLS#: | 1300516 | | |

| Interior Amenities: Skylights Basement | Exterior Amenities: Garage Fence Yard Side Walks | Appliances: Refrigerator Electric Hot Water Dryer Clothes Washer Dishwasher Range/Oven |
| --- | --- | --- |</content>
</result>

<result id="5">
<title>4543 Magnolia Ave, Feasterville-Trevose, PA 19053 - MLS PABU2112092 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/pa/feasterville-trevose/4543-magnolia-ave/pid_69084482/</url>
<content># 4543 Magnolia Ave Feasterville-Trevose, PA 19053

 

1/1

 $280,000 

- Sold
- Closed
- Mobile Home
- 2 Beds
- 1 Full Bath
- 1,948 Sq. Ft.

 

Ready to enjoy single floor living? This well maintained two bedroom modular home offers the perfect blend of modern comfort and peaceful suburban living. Situated on an large oversized lot, the property is defined by its towering mature trees that provide plenty of natural shade and plenty of space to enjoy the outdoors. The home features a spacious floor plan designed for effortless flow and functionality. The open kitchen is well-appointed with ample cabinetry and plenty of natural light, seamlessly connecting to the living and dining areas-ideal for hosting guests. The fireplace in the sizeable living room will keep you toasty while enjoying quiet evenings watching your favorite movies. The main bedroom is a nice size and has two large closets for storage. An enclosed sunroom adds additional space to enjoy your morning coffee or read a book. The home also features a full sized walk out basement that is painted, vinyl tiled, clean, and dry. It would be a perfect for storage, a workshop, or a craft area. Step outside to discover your own private oasis. A deck off of the back door leads to a massive fenced yard- which backs to a public park and provides endless possibilities for gardening, outdoor recreation, or just relaxing. Lots of room for your pets to play and explore. The large driveway can hold three to four cars and is inside the gated fence. Close to major roads and only minutes to the city, shopping and restaurants. The home is in good condition- just waiting on someone to bring their personal touch. Schedule your appointment today.

### General

- Sold For: $280,000
- Taxes: $3,185 (2025)
- Status: Closed
- Type: Mobile Home
- Source: BrightMLSPhilly
- MLS ID: PABU2112092
- Added to Site: 296 day(s) ago

...

### Location

- Area: Bensalem Twp (10102)
- Municipality: BENSALEM TWP
- County: BUCKS

...

### Structural Information

- Architectural Style: Modular/Pre-Fabricated
- Structure Type: Manufactured
- Construction: Frame
- Basement: Yes
- Basement Desc.: Full
- Roof: Architectural Shingle
- Stories Description: Main
- Square Feet: 1,948
- Sq. Ft. Source: Estimated
- Living Area: 1,024 Sq. Ft.
- Finished Above Grnd: 1,024 Sq. Ft.
- Year Built: 1982
- Year Built Source: Assessor
- Property Condition: Good

### Lot Features

- Lot Size (Acres): 0.36
- Lot Size (Sq. Ft.): 15,840
- Lot Size Source: Assessor
- Lot Dimensions: 80.00 x 198.00
- Zoning: R2
- Lot Description: Backs - Parkland

...

## Price & Sales History for 4543 Magnolia Ave 

Date Details Price Change Source

5/28/2026 Sold $280,000 -1.75% MLS

4/01/2026 Price Reduced $285,000 -1.69% MLS

1/09/2026 Listed $289,900 — MLS

Disclaimer: Historical sales information is derived from public records provided by the county offices. Information is not guaranteed and should be independently verified.</content>
</result>
---


### Turn 84 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [41991 Comanche Creek Rd, Kiowa, CO 80117 | The Kenna Group](https://kennarealestate.com/home/41991-comanche-creek-rd-kiowa-co-80117-32b1f238)
2. [495 Lupine Lane, Rocker, MT  |  Modular/Prefab in Other (MLS® #412256)](https://www.buybozemanhomes.com/listing/412256-495-lupine-lane-other-rocker-mt-59701/)
3. [262 River Landing Way, Lansing, NC 28643 - MLS 10135797 - Coldwell Banker](https://www.coldwellbankerhomes.com/nc/lansing/262-river-landing-way/pid_68692844/)
4. [Liberty II on 1.5 Acres Undeveloped Land in Cle Elum — Cle Elum, WA House & Land Package | Modular Home Source](https://modularhomesource.com/wa/cle-elum/1-5-acres-undeveloped-land-in-cle-elum-k6q1x5)
5. [Liberty II on Lot 15 Waterstone Way — Mineral Bluff, GA House & Land Package | Modular Home Source](https://modularhomesource.com/ga/mineral-bluff/lot-15-waterstone-way-9lwc0h)

Synthesis:
The best match is 41991 Comanche Creek Rd, Kiowa, CO: a 2021 modular home with a 1,900-sq-ft framed walkout basement, no HOA, but it is on 39.86 acres and currently under contract [1]. No result matches all criteria—modular/prefab, walkout basement, about 1.5 acres, and no HOA—because the 1.45-acre Rocker, MT listing has an HOA [2] and the 1.4-acre Lansing, NC modular listing also has an HOA [3].

Highlights:
<result id="1">
<title>41991 Comanche Creek Rd, Kiowa, CO 80117 | The Kenna Group</title>
<url>https://kennarealestate.com/home/41991-comanche-creek-rd-kiowa-co-80117-32b1f238</url>
<content># 41991 Comanche Creek Rd Kiowa, CO 80117 

 $759,000 

 ACTIVE UNDER CONTRACT 

Beds

3

Baths

2

Sqft

1,931

Acres 39.86 

Year 2021 

Days on Site 93 Days 

Property Type Residential 

Sub Type Single Family Residence 

Per Square Foot $393 

Date Listed Aug 10, 2026 

## Description of 41991 Comanche Creek Rd, Kiowa, CO 80117

 Listing details for 41991 Comanche Creek Rd, Kiowa, CO 80117 : Elbert County Horse Property — 39.86 Acres, 6-Stall Barn, No HOA Morning light spills across 39.86 acres of Colorado prairie, and from the expansive deck the view runs uninterrupted to the horizon. Inside, the 2021 ranch-style home opens wide. Vaulted beamed ceilings, an open floorplan, a kitchen island built for gathering, and plains views framed in every window. Three main-level bedrooms, a private primary suite, walk-in pantry, tankless water heater, and laundry all on one floor. Below, 1,900 square feet of walkout basement stands framed and ready to finish. Nearly double the living space. Step outside to a 2023 pole barn with 6 stalls, electric ready to finish install and water, a detached 800 sq ft garage, fenced pastures, paddocks, and grass that has been properly managed to maximize grazing. The well is permitted for household and livestock use. No HOA, no covenants, no metro district, taxes under $3,000, Kiowa C-2 schools, county-maintained road. Horse property this complete rarely comes available in Elbert County. Come stand on the deck at sunset. 

Listing Updated : 09-25-2026 at 12:47 PM MDT

...

Construction / Architecture

Year Built 2021

Style Modular

Construction Materials Concrete

Foundation Block and Concrete Perimeter

Roof Shingle

New Construction No

...

Lot Features Open Space and Suitable For Grazing

Lot Size (Sq Ft) 1,736,301.6

Lot Size (Acres) 39.86

...

Taxes, HOA & Financing

Annual Property Tax $2,944.00

HOA Fee Includes None</content>
</result>

<result id="2">
<title>495 Lupine Lane, Rocker, MT  |  Modular/Prefab in Other (MLS® #412256)</title>
<url>https://www.buybozemanhomes.com/listing/412256-495-lupine-lane-other-rocker-mt-59701/</url>
<content># 495 Lupine Lane, Rocker, MT

 $550,000 

 4 

 Beds 

 3 

 Baths 

 3,712 

 Square feet 

 1.45 

 Acres 

## About 495 Lupine Lane

Situated on just over 1.4 acres, this well-maintained home with a walk out basement offers 3 bedrooms including a recently updated master suite on the main level, an absolutely gorgeous kitchen with tons of cabinet space, a large dining area and separate living room. The second and third bedrooms are both large enough for king size beds and the second full bathroom is located between them, just off the living space. Head outside onto the newer second story deck and unobstructed views for miles. The backyard can be accessed from the deck or from the walk out basement where you'll find a very large bedroom, 3/4 bath, huge storage room, and a family room that encompasses about half of the downstairs square footage, if not a little more. There is a fenced area for dogs or kids directly behind the home and a covered patio. The hot tub is negotiable. The back yard slopes down towards privately owned land behind, and you can enjoy your evening sunsets around the firepit near the back of the property. Outside there is a shed and a chicken coop that could also be used for a dog run. The home sits back from Lupine Lane with a circular driveway and feels very private. Overall, this 2006 house will wow you with its roominess, views, and updates!

## Features of 495 Lupine Lane 

| MLS® # | 412256 |
| --- | --- |
| Price | $550,000 |
| Bedrooms | 4 |
| Bathrooms | 3.00 |
| Full Baths | 2 |
| Square Footage | 3,712 |
| Acres | 1.45 |
| Year Built | 2006 |
| Type | Residential |
| Sub-Type | Manufactured Home |
| Style | Modular/Prefab |
| Status | Active |

## Community Information 

| Address | 495 Lupine Lane |
| --- | --- |
| Area | 10RA - W of Rocker to Anaconda |
| Subdivision | Other |
| City | Rocker |
| County | Silver Bow |
| State | MT |
| Zip Code | 59701 |

## Amenities 

| Utilities | Septic Available, Water Available |
| --- | --- |
| Parking | No Garage |
| Is Waterfront | No |
| Has Pool | No |

## Interior 

| Interior | Partially Carpeted |
| --- | --- |
| Interior Features | Bedroom on Main Level, Full Bath on Main Level, Main Level Primary |
| Appliances | Microwave, Range, Refrigerator |
| Heating | Forced Air |
| Cooling | Central Air |
| Fireplace | Yes |
| Fireplaces | Basement |
| Stories | One |
| Has Basement | Yes |
| Basement | Bathroom, Bedroom, Daylight, Egress Windows, Rec/Family Area, Walk-Out Access |

...

## Additional Information 

| Date Listed | June 16th, 2026 |
| --- | --- |
| Days on Market | 155 |
| Zoning | None/Unknown |
| Foreclosure | No |
| Short Sale | No |
| RE / Bank Owned | No |
| HOA Fees | 100 |
| HOA Fees Freq. | Annually |
| Horses Allowed | No |</content>
</result>

<result id="3">
<title>262 River Landing Way, Lansing, NC 28643 - MLS 10135797 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/nc/lansing/262-river-landing-way/pid_68692844/</url>
<content># 262 River Landing Way Lansing, NC 28643

 $550,000 

- For Sale
- Active
- Single Family
- 3 Beds
- 2 Full Baths
- 1 Partial Bath
- 1,685 Sq. Ft.
- 1.4 Acres

1/25

Experience riverfront mountain living on the North Fork New River in this new-construction modular home perched atop a beautiful ridge with long-range views overlooking the water with a BASEMENT. ***** ALL ADVERTISED LOT LINES ARE ESTIMATES ONLY AND SHOULD NOT BE CONSIDERED A SURVEY. NOTES: Tax data does not include improvements. The street number is not official! Only a best guess at the forthcoming house number. Located in the quaint town of Lansing, NC, this 1.39-acre lot in River Rock Subdivision (Lot 19) offers elevation, privacy, and direct river frontage, all just 8 miles from West Jefferson--known for its walkable downtown, restaurants, galleries, breweries, and year-round mountain charm. This 1,685 sq ft home will feature 3 bedrooms and 2.5 baths along with a 1,008 sq ft walkout basement left unfinished for future expansion or storage. The main level includes a spacious primary suite with a walk-in shower, garden tub, and double vanities, while the open layout provides a large kitchen, dining area, and living room with a convenient half bath. Upstairs are two additional bedrooms and a full bath. Planned finishes include vertical board-and-batten siding, wood-tone beams on the porch, a white exterior with black window trim, a shingle roof, LVP flooring, and granite countertops. A covered front porch faces the river, offering a peaceful setting to take in the natural mountain surroundings. The lot has been cleared, and the home has not been built yet; delivery and construction timelines are negotiable. ***** The lower portion of the lot naturally falls in the flood zone due to its river frontage, but the designated home site is not impacted; see plat for details. Tax data does not reflect improvements, and the street number is not yet official and will change. Illustrations of the home are not representative of the final product and some features may change. Pictured lot lines are not official survey lines and only depict the approximate shape of the lot. GPS may not recognize the road; if needed, enter McNeil Rd, Lansing. River Rock Subdivision and River Landing are directly off McNeil Rd, accessible via NC-194 to McNeil Rd, then left onto River Landing.***** SPECS: The exterior is planned as BOARD & BATTEN - 7'' SMART BOARD with SMART BOARD TRIM, single-hung windows, shingled roof, and 2x6 exterior walls. The home plan includes a full length covered porch overlooking water plus a craftsman style side porch, and an unfinished/unheated walk-out basement. Well and septic are included, along with HVAC and a 38 gallon energy saver water heater. Interior finishes include 2x4 interior walls, 3-5/8'' Crown Moulding, 3-1/4'' Colonial Base Moulding, wood vinyl flooring throughout except in bathrooms (SPC flooring), 6 panel hollow core interior doors, wire closet shelving in Master Closet, and full size stackable washer/dryer hookups (does not include washer/dryer). Kitchen package includes granite countertops and stainless steel appliances (fridge, stove/oven, dishwasher). Some colors and design details can be tweaked to buyers taste, and upgrade options can be priced out to meet buyers needs. HOA: $400 annual fee that covers private road maintenance, common areas maintenance, and mowing the land that is undeveloped twice a year.

## Full Property Details for 262 River Landing Way

### General

- Price: $550,000
- HOA FEE: $33/month
- HOA FEE FREQ.: Annually
- Taxes: $262 (2025)
- Status: Active
- Type: Single Family
- Source: 2218
- MLS ID: 10135797
- Updated: 10/1/2026
- Added to Site: 352 day(s) ago

...

### Community

- Association: Yes
- Assoc. Name: River Rock POA
- Assoc. Fees Include: Road Maintenance

...

### Structural Information

- Architectural Style: Cape Cod
- Structure Type: Modular
- Exterior Const.: Board & Batten Siding, Vinyl Siding
- Basemen</content>
</result>

<result id="4">
<title>Liberty II on 1.5 Acres Undeveloped Land in Cle Elum — Cle Elum, WA House & Land Package | Modular Home Source</title>
<url>https://modularhomesource.com/wa/cle-elum/1-5-acres-undeveloped-land-in-cle-elum-k6q1x5</url>
<content># 1.5 Acres Undeveloped Land in Cle Elum

1.5 acres · land listed at $515,000

Picture a brand-new Liberty II set on this 1.5-acre lot in Cle Elum, Washington — the land plus the build, from $835,336 all-in.

## Liberty II

3 bd · 2 ba · 1,836 sqft

Lot

$515,000

Home (build)

$286,014

Site work (est)

$34,322

All-in total $835,336</content>
</result>

<result id="5">
<title>Liberty II on Lot 15 Waterstone Way — Mineral Bluff, GA House & Land Package | Modular Home Source</title>
<url>https://modularhomesource.com/ga/mineral-bluff/lot-15-waterstone-way-9lwc0h</url>
<content># Lot 15 Waterstone Way

1.5 acres · land listed at $99,000

Picture a brand-new Liberty II set on this 1.5-acre lot in Mineral Bluff, Georgia — land and home together, from $362,133 all-in.

## Liberty II

3 bd · 2 ba · 1,836 sqft

Lot

$99,000

Home (build)

$228,811

Site work (est)

$34,322

All-in total $362,133</content>
</result>
---


### Turn 85 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find Active modular homes with walkout or full basement under $300k on acreage.","search_term":"\"modular home\" \"walkout basement\" for sale $249,000 acres Active"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find recently pending or sold modular basements near metros.","search_term":"modular home unfinished basement 2 acres Pending Sold 2026 $219000 $275000"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Search MLS-style listings labeled modular/pre-fabricated with basement and acreage.","search_term":"\"Modular/Pre-Fabricated\" basement acres septic under $300000 for sale"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find 2026 Active modular ranch on basement in Midwest metros.","search_term":"2010s modular ranch full basement 1.5 acres St Joseph Springfield Dayton Knoxville for sale"}
- namespace: cursor
- toolName: WebSearch

### Turn 86 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [2 bed 1 bath Single Family Residence in Hill City, MN — $249,000 | SODL](https://sodl.com/property/35738-spang-rd-hill-city-mn-55748/NST6814760)
2. [1565 Simpson Ridge Road, Williamstown, KY 41097, Listing ID 648579 - Howard Hanna](https://www.howardhanna.com/property/1565-simpson-ridge-road-williamstown-ky-41097-210002003932)
3. [2246 Camp Mo Val Road](https://suethomas.tarrantandharman.com/properties/MO/Union/63084/11399/2246-camp-mo-val-road-union-mo-63084/840770554)
4. [600 Shepherd Ln, Bedford, KY 40006 - MLS# 1723860 - Coldwell Banker](https://www.coldwellbanker.com/ky/bedford/600-shepherd-ln/lid-P00800000HEPBPj2Td4nu6f7BIwnGF0EhokqYsyb)
5. [$189,900 · 435 Patton Heights Cir | Dyad](https://www.dyadrealestate.com/listing/RTC3598674)

Synthesis:
Yes. The best match is 35738 Spang Road, Hill City, MN: an active 2-bed, 1-bath modular home on a full walkout basement, listed at $249,000 on 40.64 acres [1]. Another near-match is 1565 Simpson Ridge Road, Williamstown, KY: a 2-bed, 2.5-bath modular home on 10.108 acres with a walkout basement, listed at $250,000 [2].

Highlights:
<result id="1">
<title>2 bed 1 bath Single Family Residence in Hill City, MN — $249,000 | SODL</title>
<url>https://sodl.com/property/35738-spang-rd-hill-city-mn-55748/NST6814760</url>
<content>2 bed 1 bath Single Family Residence in Hill City, MN — $249,000 | SODL

Active

$249,000

# 35738 Spang Road, Hill City, MN, 55748

2 Bedrooms 1 Bathroom 1,420 Square Feet 40.64 Acres

Days on market 370 Year built 1975 Garage spaces 10

Price History

Fri 13 Nov Sat 14 Nov Sun 15 Nov

## About this home

Hobby farm located between Hill City & Grand Rapids. 2 bed, 1 bath modular home set on a full walkout basement. In the home, you'll find an updated kitchen & a very solid structure with room to add finish square footage in the lower level. Detached 42 x 45 garage/equipment building as well as a loafing shed/barn building This is all set on 40 acres. Upland acreage, with a 50-50 mix of agricultural field & wooded area. Added bonus as there is Blandin land just across the road for extra exploration. Don't miss this opportunity as there's potential to add some instant equity. Schedule you're showing today.

## Contact us

## Home facts

Property type Residential

Property subtype Single Family Residence

Year built 1975

Levels One

Living area 1,420 sqft

Above-grade finished 1,120 sqft

Below-grade finished 300 sqft

Lot size 40.64 acres (Irr)

Days on market 370

Listed Nov 7, 2025

County Itasca

Parcel # 360352300

...

1

...

### Property

Levels / stories

One

Garage

10 spaces · 452x45 · 1,890 sqft

Parking features

Detached Garage, Multiple Garages

Other structures

Other, Pole Building

Lot size

40.64 acres

Lot dimensions

Irr

...

### Financial & listing details

Annual tax

$529 (2025)

Tax with assessments

610

Listed

Nov 7, 2025

Days on market

370

Manufactured home

Yes

## Interior details

Total bathrooms 1

Full baths 1

3/4 baths 0

Half baths 0

1/4 baths 0

Basement Full, Walkout

Heating Baseboard, Wood Stove

Cooling None

Fireplaces 2

Laundry Lower Level

Accessibility None

...

## Location

35738 Spang Road, Hill City, MN, 55748

## Listing information

Last reported MLS status Active

MLS record updated Jan 2, 2026, 3:27 PM

Originally listed Nov 7, 2025, 12:13 PM

Listing office MN DIRECT PROPERTIES

Status reflects the latest MLS record available to SODL, not independently confirmed current availability. Listing information provided courtesy of the MLS. This information is deemed reliable but is not guaranteed.

Based on information submitted to the MLS GRID. All data is obtained from various sources and may not have been verified by broker or MLS GRID. Supplied Open House Information is subject to change without notice. All information should be independently reviewed and verified for accuracy. Properties may or may not be listed by the office/agent presenting the information.</content>
</result>

<result id="2">
<title>1565 Simpson Ridge Road, Williamstown, KY 41097, Listing ID 648579 - Howard Hanna</title>
<url>https://www.howardhanna.com/property/1565-simpson-ridge-road-williamstown-ky-41097-210002003932</url>
<content># 1565 Simpson Ridge Road Williamstown, KY 41097 

 New Listing

 $250,000 Est. Mortgage: $1,582/mo 

 New Listing 

 

beds

2

full baths

2

partial bath

1

type

Manufactured Housing

sq.ft.

1,374

Listing ID

648579

 Manufactured Housing 

Enjoy beautiful views of the rolling hills from the front porch of this 2-bedroom, 2.5-bath modular home on 10 acres. The home offers a study, spacious rooms, and plenty of storage. The kitchen includes a stove, microwave, and refrigerator, and the water heater is brand new. The home sits on a basement foundation with walk-up access and an exterior ramp. A detached two-car garage offers extra space for vehicles, tools, or equipment. The home needs some TLC/ work and updates, allowing you to make it your own on a beautiful piece of land. Property is being sold in its ''AS IS'' condition.

...

architecture

...

built

2009

...

- Handicap access
- Basement has outside entrance
- Walkout basement

### Exterior Features

...

- Garage
- Two car garage
- Garage spaces: 2
- Vinyl siding
- Porch
- Lot acreage is: 10.108
- Lot dimension is: irr
- Lot sqft: 440304
- Lot zoned: Agricultural
- Road frontage: County Road
- Lot has wooded view
- Shingle roof
- Zoned agricultural
- Public water
- Septic system
- Levels in property: One
- Total square feet: 1374
- Living square feet: 1374
- Property style: ranch
- For sale</content>
</result>

<result id="3">
<title>2246 Camp Mo Val Road</title>
<url>https://suethomas.tarrantandharman.com/properties/MO/Union/63084/11399/2246-camp-mo-val-road-union-mo-63084/840770554</url>
<content># 2246 Camp Mo Val Road

Union, MO 63084

2

2

1,119 sqft

$300,000

Active

Request ShowingGet More Info

ShowingInfo

## Property Description

Escape to the peace and privacy of country living on 7.9 acres! Surrounded by nature, this 2-bedroom, 2-bathroom modular home offers a wonderful opportunity to enjoy the outdoors while making the space your own. Inside, you'll find an updated kitchen, convenient main-floor laundry, and a comfortable, functional layout. The unfinished walkout basement provides plenty of additional space, complete with built-in storage. One of the highlights of this property is the outdoor living space! Enjoy your morning coffee, entertain guests, or simply unwind on any of the three decks attached to the home, all while taking in the peaceful wooded surroundings. Spend your days exploring the acreage, enjoying the pond, or making use of the spacious 24x40 outbuilding, perfect for storing equipment, working on projects, or pursuing your hobbies. There's plenty of room to roam, relax, and enjoy everything country living has to offer. If you've been looking for privacy, acreage, and a place to truly make your own, this property is worth a look!

DownloadShare

## Property Details

### Essential

- Status Active
- Days On Site 0
- **MLS#**26072152
- Property Type Residential
- Property Sub Type Single Family Residence
- Property Size 1,119 sqft
- Lot Size 7.9 acres
- Bedrooms 2
- **Bathrooms (Total)**2
- **Bathrooms (Full)**2
- Tax Amount$1,124
- Tax Year 2026
- HOA No
- Data Source MARIS MLS - Mid America Regional Information Systems.
- Latest Update 11/20/2026</content>
</result>

<result id="4">
<title>600 Shepherd Ln, Bedford, KY 40006 - MLS# 1723860 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/ky/bedford/600-shepherd-ln/lid-P00800000HEPBPj2Td4nu6f7BIwnGF0EhokqYsyb</url>
<content>600 Shepherd Ln, 

Bedford, KY 40006

# $339,500

# 5

Beds

# 3

Baths

# 2,250

Sq Ft

# Single Family

Active

Listed by

Kim J Jewell

Belita Dean

A+ Jewell Realtors, LLC.

502-930-4525

Last updated:

November 11, 2026, 04:30 PM

MLS#

1723860

Source:

KY MSMLS

# About This Home

600 Shepherd Ln

Highly motivated seller!! Unbelievable park like setting nestled on 7+ wooded and rolling acres. View the wildlife that roams from the rear deck or gorgeous front porch. Situated on dead end lane with privacy galore. Easy commute to Louisville or Northern Kentucky area. Endless possibilities with all the rooms. Front porch spans the entire length of the house for the best front porch sitting!!! Come view this magnificent home today. Home is a modular home situated on a full partially finished walkout basement. Loads of space and storage.</content>
</result>

<result id="5">
<title>$189,900 · 435 Patton Heights Cir | Dyad</title>
<url>https://www.dyadrealestate.com/listing/RTC3598674</url>
<content># $189,900

435 Patton Heights Cir Jamestown, TN 38556

3 beds 2 baths 1,357 sqft 0.34 acres

## About this home

Welcome to 435 Patton Heights in Jamestown, TN! This 1,375 sq. ft. modular home sits on a permanent foundation and offers 3 bedrooms and 2 full bathrooms with a functional, comfortable layout. Recent new floor coverings give the home a fresh, updated feel. One of the standout features is the walkout basement, providing valuable additional space with plenty of possibilities for storage, a workshop, recreation area, or future finished living space. Outside, you’ll find a detached garage along with a large outbuilding, offering excellent space for vehicles, equipment, hobbies, or additional storage. Conveniently located inside the city of Jamestown, this property combines comfortable living with the extra space and versatility that can be hard to find. Whether you’re looking for your next home or a property with plenty of room for your projects and belongings, 435 Patton Heights is worth a look!

## Property facts

Bedrooms

3

Bathrooms

2

Square feet

1,357

Lot acres

0.34

Year built

1977

Garage spaces

1

Property type

Manufactured On Land

County

Fentress County, TN

Listed by The Real Estate Collective - Crossville · MLS#: RTC3598674 · Status: Active

Listings courtesy of RealTracs as distributed by MLS GRID.

Based on information submitted to the MLS GRID as of 9/24/2026, 10:50:01 AM CT.</content>
</result>
---


### Turn 87 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [503 4th St, Maquoketa, IA 52060 - MLS 12740865 - Coldwell Banker](https://www.coldwellbankerhomes.com/chicago-milwaukee/503-4th-st/pid_73249599/)
2. [4552 Beekman Road, Fort Garland, CO 81133 | \$275,000 - MLS# 8775434](https://coloradohomesbymike.com/details/denver_8775434--4552-Beekman-Road-Fort-Garland-81133/)
3. [3429 Sumter Pl, Decatur, GA 30034 [Updated 5/4]](https://www.realtor.com/realestateandhomes-detail/3429-Sumter-Pl_Decatur_GA_30034_M58774-30963)
4. [Trenton MK on 898 SANDY BOTTOM RD — Elkton, VA House & Land Package | Modular Home Source](https://modularhomesource.com/va/elkton/898-sandy-bottom-rd-y8b4ry)
5. [Model 2478 (HEM-011) on 2 Acres Undeveloped Land in Belmar — Belmar, NE House & Land Package | Modular Home Source](https://modularhomesource.com/ne/belmar/2-acres-undeveloped-land-in-belmar-7q8n0l)

Synthesis:
The closest match is 503 4th St, Maquoketa, IA: a pending $219,000 two-bedroom home with an unfinished basement, but it is brick—not modular—and sits on 0.25 acres [1]. The $275,000 modular home with an unfinished basement is 4552 Beekman Rd, Fort Garland, CO, but it sold in 2024 and has 5 acres [2]. No result matches all requested criteria: modular, unfinished basement, 2 acres, pending/sold in 2026, and $219,000–$275,000.

Highlights:
<result id="1">
<title>503 4th St, Maquoketa, IA 52060 - MLS 12740865 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/chicago-milwaukee/503-4th-st/pid_73249599/</url>
<content>503 4th St, Maquoketa, IA 52060 - MLS 12740865 - Coldwell Banker

# 503 4th St Maquoketa, IA 52060

View All Photos

 $219,000 -$6,000 (-2.67%) Price Reduced Sale Pending 

- For Sale
- Pending
- Single Family
- 2 Beds
- 2 Full Baths
- 2,027 Sq. Ft.
- 2 Car Garage
- Updated 18 hours ago

If you have a love for retro check out this great 2 bedroom, 2 bathroom home. It is a timeless brick home with spacious yard and outdoor patio. The basement offers a great place to expand with another bedroom possibility. The roof is less than 10 years old and the furnace was updated to new forced air in 2024. This house has a good amount of space with a large living room and family room plus it also has main floor laundry. Great location close to downtown Maquoketa and the high school.

### General

- Price: $219,000
- Taxes: $3,056 (2024)
- Status: Pending
- Type: Single Family
- Source: MRED
- MLS ID: 12740865
- Updated: 9/22/2026
- Added to Site: 29 day(s) ago

### Interior

- Basement: Unfinished
- Interior Features: 1st-Floor Bedroom, Built-in Features
- Appliances: Dishwasher, Refrigerator, Washer, Dryer
- Flooring: Hardwood

#### Bathrooms

- Total Bathrooms: 2
- Full Bathrooms: 2

#### Bedrooms

- Total Bedrooms: 2

### Parking

- Garage: Yes
- Attached garage: Yes
- Garage Spaces: 2
- Total Spaces: 2
- Parking Features: Concrete, Attached, Off-Street, Driveway, Garage

### Location

- Area: Maquoketa
- County: Jackson
- Driving Directions: Platt St through Maquoketa then turn south on Main St, right on W Locust St to 4th St turn left to 503 S 4th St.

...

### Utilities

- Sewer: Public Sewer

...

### Structural Information

- Construction: Brick
- Exterior Const.: Brick
- Basement: Yes
- Basement Desc.: Unfinished, Full
- Foundation: Concrete Perimeter
- Roof: Asphalt
- Sub-Flooring: Hardwood
- Square Feet: 2,027
- Sq. Ft. Source: Assessor
- Year Built: 1954
- Built Before 1978: Yes

### Lot Features

- Lot Size (Acres): 0.25
- Lot Size Range: .25 to .49 Acre
- Lot Features: Level

### Financial Considerations

- Parking Included: Yes
- Assessment Year: 1954
- Tax Amount: $3,056
- Tax Year: 2024
- Pays Sewer: Public Sewer

...

## Price & Sales History for 503 4th St Get Price Alerts and Save Property 

Date Details Price Change Source

9/21/2026 Price Reduced $219,000 -2.67% MLS

8/25/2026 Listed $225,000 — MLS

Disclaimer: Historical sales information is derived from public records provided by the county offices. Information is not guaranteed and should be independently verified.</content>
</result>

<result id="2">
<title>4552 Beekman Road, Fort Garland, CO 81133 | \$275,000 - MLS# 8775434</title>
<url>https://coloradohomesbymike.com/details/denver_8775434--4552-Beekman-Road-Fort-Garland-81133/</url>
<content>4552 Beekman Road, Fort Garland, CO 81133 | \$275,000 - MLS# 8775434

 

 

 See all 2 Photos 

1 / 3

4552 Beekman Road Fort Garland, CO 81133

 SOLD 

$275,000 Sold Price 

2

Beds 

2

Baths 

5

Garage 

1,170

Sqft 

5

Acres 

MLS# 8775434 Sold Date: 2024-03-18 

## Property Description 

Cozy mountain getaway, completely independent and off grid! With a soft mountain elevation of 8, 856 ft. 2 bed 2 bath home(1044 sq ft, Modular) offers a place to really get away from it all! Home rest atop an unfinished basement, on concrete stem wall. Shingle roof, newly added entry porch, home has been nicely updated in the last 4 years. Laminate plank flooring offers easy to clean low maintenance flooring so you can spend your time hiking and enjoy the 5 acres of land that comes with it. The property has a nice survey plat and is speckled with aromatic sage brush, Pinon Pin, Juniper and a few Ponderosa Pine. Attached to the home is 2 car garage on concrete slab. Stay comfy warm with the wood stove and forced air propane furnace. With private fresh water well(365ft deep)and private septic. Solar consist of 12 panels. 16 battery's, inverter, charge controller, back up propane generator. The property also includes a handy greenhouse / storage building and a 3 car metal garage / workshop. Green Dome is mobile and negotiable. Enjoy cool summer nights or cozy winter eve's! This property is year round accessible on county maintained roadway(Beekman). Enjoy watching Deer, Elk, coyote and bear passing through. This truly is a great place to call home. Only minutes form Hwy 160 and short drive to historic town of Fort Garland.

 Get Directions Print Flyer 

## Property Highlights

Sold Price 275000

Property Type Residential

Property Sub Type Single Family Residence

Architectural Style Modular

Bedrooms 2

Total Bathrooms 2

Living Area 1,170

Price / Sqft $235

Acres 5

Year Built 2013

## Location

City/Township Fort Garland

View Mountain(s), Valley

Subdivision Sangre de Cristo Ranches

County Costilla

Zoning residential

## Property Details

Price $275,000

Sold Price 275000

Property Type Residential

Property Sub Type Single Family Residence

### Building

Structure Type Manufactured House

Levels One

Total Area 1,170

### Local Schools

Elementary School Sierra Grande

Middle School Sierra Grande

High School Sierra Grande

School District Sierra Grande R-30

### Bedrooms and Bathrooms

Total Bathrooms 2

Bathrooms on Main Level 2

Full Bathrooms 1

3/4 Bathrooms 1

Bedrooms 2

Bedrooms on Main Level 2

### Rooms and Basement

Has Basement Yes

Basement Features Exterior Entry, Unfinished

### Area and Spaces

Living Area 1,170

Above Grade Finished Area 1,170

...

### Heating and Cooling

Heating Features Forced Air, Propane, Wood Stove

### Construction

Architectural Style Modular

Model 05-Y37

Year Built 2013

### Materials

Construction Materials Frame, Vinyl Siding

Roof Composition

...

### Utilities

Utilities Off Grid

Sewer Septic Tank

Water Source Well

## Lot

Acres 5

Lot Size 5

Lot Size Area Sq Ft 217,800

Lot Features Foothills, Mountainous

## Exterior Features

Fencing None

## Parking

Total Parking Spaces 5

Garage Capacity 5

Parking Features Unpaved

 Listed by Mtn. Meadows Realty, [email protected], 719-379-5263. 

Listing Data last updated 02/21/2026 01:40 pm

## Property History

9 days ago 

Property information last updated

705 days ago 

Date Sold

809 days ago 

Status Active. This is the date the listing was placed on market.

4552 Beekman Road - MLS#8775434 - $275,000

Sold by Mtn. Meadows Realty,</content>
</result>

<result id="3">
<title>3429 Sumter Pl, Decatur, GA 30034 [Updated 5/4]</title>
<url>https://www.realtor.com/realestateandhomes-detail/3429-Sumter-Pl_Decatur_GA_30034_M58774-30963</url>
<content>3429 Sumter Pl, Decatur, GA 30034 [Updated 5/4]

Listed by Cole Sylvester Brokered by with Keller Williams Realty Atlanta - East Cobb

- close advertisement

Fly around Virtual tour

1/30

Kitchen

Living room

Floor plan

House for sale

$219,000

$16k

- 3 bed
- 2.5 bath
- 1,696 sqft 1,696 square feet
- 0.27 acre lot 0.27 acre lot

# 3429 Sumter Pl, Decatur, GA 30034

View on map

Refrigerator Oversized lot Office Media room Large Garage Big lot

- Property type

Single family
- On Realtor.com

47 days
- Price per sqft Price per square feet

$129
- Year built

1996

This property has multiple listings: For Sale listing 1 | For Sale listing 2

Realtor.com checked: A few minutes ago | Listing last updated: May 4, 2026 at 5:07 AM (UTC)

# Open houses

...

## Property details

This 3-bedroom, 2.5-bath home offers approximately 1,696 square feet of opportunity for the right buyer with vision. Built in 1996 and set on a generous 0.27-acre lot, this property is a true diamond in the rough-ready for some TLC and your personal touch to bring it to its full potential.... Inside, you'll find a functional layout with a cozy fireplace and flexible space ideal for a home office, gym, or media room. While the home could benefit from updates and cosmetic improvements, its solid bones and spacious design create the perfect canvas for customization and value-add. The attached garage adds everyday convenience, and the large lot offers plenty of room for outdoor living, expansion, or landscaping upgrades. Convenient access ... and ... Memorial ... -2 ... a ... drive ... , ... , and entertainment ... Decatur and ... Atlanta. All offers are being considered. Repair credits available. Schedule your showing today and imagine the possibilities! Show more

...

Kitchen and Dining

- Dining Room Features: Separate Room

Other Rooms

- Basement Description: Unfinished

 Exterior 

Garage and Parking

- Attached Garage: Yes
- Parking Features: Garage, Attached
- Parking Total: 2

Land Info

- Land Lease: No
- Lot Description: City Lot
- Lot Size Acres: 0.27
- Lot Size Source: Public Records
- Lot Size Square Feet: 11761

...

- Source Listing Status: Active

...

- Construction Materials: Vinyl Siding
- Foundation Details: Slab
- Levels: Two

...

## Property history

- Since last sold in 2005

+$100,500

...

- Since 1996

2 sales 
- Built in 1996

30 years old 

### Price history

Today

| May 1, 2026 | Price decreased GeorgiaMLS, FMLS | $219,000-$16,000 | $129/sqft |
| --- | --- | --- | --- |
| Apr 19, 2026 | Price decreased GeorgiaMLS | $235,000-$10,000 | $139/sqft |
| Apr 18, 2026 | Price decreased FMLS | $235,000-$10,000 | $139/sqft |
| Apr 3, 2026 | Listed GeorgiaMLS | $245,000 | $144/sqft |
| Apr 2, 2026 | Listed FMLS | $245,000 | $144/sqft |

...

2005

| Jan 24, 2005 | Sold Public Record | $118,500 | $70/sqft |
| --- | --- | --- | --- |

1996

| Mar 13, 1996 | Sold Public Record | $84,900 | $50/sqft |
| --- | --- | --- | --- |</content>
</result>

<result id="4">
<title>Trenton MK on 898 SANDY BOTTOM RD — Elkton, VA House & Land Package | Modular Home Source</title>
<url>https://modularhomesource.com/va/elkton/898-sandy-bottom-rd-y8b4ry</url>
<content># 898 SANDY BOTTOM RD

2 acres · land listed at $125,900

Picture a brand-new Trenton MK placed on this 2-acre lot in Elkton, Virginia — land and home together, from $404,537 all-in.

## Trenton MK

3 bd · 2 ba · 1,008 sqft

Lot

$125,900

Home (build)

$242,293

Site work (est)

$36,344

All-in total $404,537

Starting at $2,622/mo</content>
</result>

<result id="5">
<title>Model 2478 (HEM-011) on 2 Acres Undeveloped Land in Belmar — Belmar, NE House & Land Package | Modular Home Source</title>
<url>https://modularhomesource.com/ne/belmar/2-acres-undeveloped-land-in-belmar-7q8n0l</url>
<content># 2 Acres Undeveloped Land in Belmar

2 acres · land listed at $70,000

Envision a brand-new Model 2478 (HEM-011) set on this 2-acre lot in Belmar, Nebraska — land and home together, from $325,418 all-in.

## Model 2478 (HEM-011)

3 bd · 2.5 ba · 1,730 sqft

Lot

$70,000

Home (build)

$220,588

Site work (est)

$34,830

All-in total $325,418

Starting at $2,109/mo

...

Rough placeholder until we pull this lot's data.

...

This 2-acre parcel near Belmar is priced at $70,000 for the land.</content>
</result>
---

Title: 3429 Sumter Pl, Decatur, GA 30034 [Updated 5/4]
URL: https://www.realtor.com/realestateandhomes-detail/3429-Sumter-Pl_Decatur_GA_30034_M58774-30963
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\b5c0d697-9d90-4e4b-a6c3-c2edc6dcc78d.txt
Size: 20.9 KB, 977 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---


### Turn 88 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [87 Denholm Road, MIFFLINTOWN, PA 17059 (#PAJT2013032) :: The Jim Powers Team](https://www.yorkhomes.net/homes/87-Denholm-Road/MIFFLINTOWN/PA/17059/183517495/)
2. [87 Denholm Road, MIFFLINTOWN, PA 17059 (#PAJT2013032) :: Kristin Miller Team of Northrop Realty](https://www.kmteamrealestate.com/homes/87-Denholm-Road/MIFFLINTOWN/PA/17059/183517495/)
3. [210 Buckler Rd, Huntingtown, MD 20639 - MLS MDCA2022726 - Coldwell Banker](https://www.coldwellbankerhomes.com/md/huntingtown/210-buckler-rd/pid_67007241/)
4. [4543 Magnolia Ave, Feasterville-Trevose, PA 19053 - MLS PABU2112092 - Coldwell Banker](https://www.coldwellbankerhomes.com/pa/feasterville-trevose/4543-magnolia-ave/pid_69084482/)
5. [7741 Beebe Hwy, Tipton, MI 49287 — USDA Eligible](https://usdaproperties.com/property/mi/49287/9084097534/)

Synthesis:
Yes—87 Denholm Road, Mifflintown, PA is the clear active match: a 3-bedroom, 2-bath modular home with a full basement, on 1.36 acres, with a well and on-site septic, listed at $175,000 [1][2]. It is the only active listing in these results meeting all criteria; the other qualifying basement/septic examples are sold [3][4].

Highlights:
<result id="1">
<title>87 Denholm Road, MIFFLINTOWN, PA 17059 (#PAJT2013032) :: The Jim Powers Team</title>
<url>https://www.yorkhomes.net/homes/87-Denholm-Road/MIFFLINTOWN/PA/17059/183517495/</url>
<content># 87 Denholm Road 

 MIFFLINTOWN, PA 17059 

- $175,000
- STATUS: Active 
- ON SITE: 6 Days 
- ID#: PAJT2013032

 New On Site 6 Days Ago 

 UPDATED: 68 min ago 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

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

### Description

Country setting with this 3 bedroom, 2 full bath Modular (NOT a doublewide) home situated on 1.36 acres in Milford Twp! Newer metal roof! Electric BB heat plus Pellet stove in the dining room! Some windows replaced AND all others are there to be installed. 200 AMP service! Garden shed! 10x20 Wood shed. Large 60x40 Steel Hut Garage/outbuilding! 60x40 old pole barn used for storage only. Silo. Old milk house has no roof. Storage sheds. Well and standard septic on site.

- ### Exterior Features

| Architectural Style | Modular/Pre-Fabricated |
| --- | --- |
| Construction Materials | Frame |
| Garage Spaces | 8.00 |
| Garage Type | Garage - Front Entry Oversized Additional Storage Area |
| Garage YN | Yes |
| Parking Features | Gravel Driveway |
| Parking Types | Detached Garage Driveway |
| Pool | No Pool |
| Roof | Metal |
| Water Access YN | No |
| Water View YN | No |
| Waterfront YN | No |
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

| Acceptable Financing | Cash Conventional |
| --- | --- |

...

| Cooling Fuel | None |
| Electric | 200+ Amp Service |
| Federal Flood Zone YN | No |
| Foundation Details | Block |
| Heating Fuel | Electric Pellets |
| Hot Water | Electric |
| Municipality | MILFORD TWP |
| Navigable Water YN | N |
| New Construction YN | No |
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

<result id="2">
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

### Description

Country setting with this 3 bedroom, 2 full bath Modular (NOT a doublewide) home situated on 1.36 acres in Milford Twp! Newer metal roof! Electric BB heat plus Pellet stove in the dining room! Some windows replaced AND all others are there to be installed. 200 AMP service! Garden shed! 10x20 Wood shed. Large 60x40 Steel Hut Garage/outbuilding! 60x40 old pole barn used for storage only. Silo. Old milk house has no roof. Storage sheds. Well and standard septic on site.

- ### Exterior Features

| Architectural Style | Modular/Pre-Fabricated |
| --- | --- |
| Construction Materials | Frame |
| Garage Spaces | 8.00 |
| Garage Type | Garage - Front Entry Oversized Additional Storage Area |
| Garage YN | Yes |
| Parking Features | Gravel Driveway |
| Parking Types | Detached Garage Driveway |
| Pool | No Pool |
| Roof | Metal |
| Water Access YN | No |
| Water View YN | No |
| Waterfront YN | No |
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

| Acceptable Financing | Cash Conventional |
| --- | --- |

...

| Condo YN | No |
| Cooling Fuel | None |
| Electric | 200+ Amp Service |
| Federal Flood Zone YN | No |
| Foundation Details | Block |
| Heating Fuel | Electric Pellets |
| Hot Water | Electric |
| Municipality | MILFORD TWP |
| Navigable Water YN | N |
| New Construction YN | No |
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

<result id="3">
<title>210 Buckler Rd, Huntingtown, MD 20639 - MLS MDCA2022726 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/md/huntingtown/210-buckler-rd/pid_67007241/</url>
<content># 210 Buckler Rd Huntingtown, MD 20639

 

 $215,000 

- Sold
- Closed
- Mobile Home
- 4 Beds
- 3 Full Baths
- 2,688 Sq. Ft.

 

1/1

 Property Description 

Great opportunity to homestead in Huntingtown for under $200K. Think of the possibilities for this Beautiful site with over one acre of land....Chickens, gardens....endless possibilities. Manufactured home on a basement with 4 bedrooms and 2 baths. Third bathroom in lower level. New well pump in 2018, New front windows, French doors, and front slider in 2019, New septic in 2019. No HOA. A little TLC would make this an awesome place to escape from all the hustle and bustle but with an easy commute to the city. Restaurants, movies, shopping centers, library, and community pool are located within minutes! Property is livable as is.

## Full Property Details for 210 Buckler Rd

### General

- Sold For: $215,000
- Taxes: $2,058 (2024)
- Status: Closed
- Type: Mobile Home
- Source: BrightMLSMidAtlantic
- MLS ID: MDCA2022726

...

### Utilities

- Sewer: On Site Septic
- Water: Well

### Structural Information

- Architectural Style: Modular/Pre-Fabricated
- Structure Type: Manufactured
- Construction: Other
- Basement: Yes
- Basement Entrance: Yes
- Basement Desc.: Outside Entrance, Rear Entrance, Walkout Level
- Stories Description: Lower 1, Main
- Square Feet: 2,688
- Sq. Ft. Source: Assessor
- Living Area: 1,248 Sq. Ft.
- Finished Above Grnd: 1,248 Sq. Ft.
- Year Built: 1977
- Year Built Source: Assessor

...

### Manufactured Home

- Mobile Home Type: Double Wide

### Lot Features

- Lot Size (Acres): 1.12
- Lot Size (Sq. Ft.): 48,787
- Lot Size Source: Assessor
- Zoning: RUR</content>
</result>

<result id="4">
<title>4543 Magnolia Ave, Feasterville-Trevose, PA 19053 - MLS PABU2112092 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/pa/feasterville-trevose/4543-magnolia-ave/pid_69084482/</url>
<content># 4543 Magnolia Ave Feasterville-Trevose, PA 19053

 

1/1

 $280,000 

- Sold
- Closed
- Mobile Home
- 2 Beds
- 1 Full Bath
- 1,948 Sq. Ft.

 

Ready to enjoy single floor living? This well maintained two bedroom modular home offers the perfect blend of modern comfort and peaceful suburban living. ... The home also features a full sized walk out basement that is painted, vinyl tiled, clean, and dry. It would be a perfect for storage, a workshop, or a craft area.

...

- Sold For: $280,000
- Taxes: $3,185 (2025)
- Status: Closed
- Type: Mobile Home

...

### Utilities

- Sewer: Public Sewer
- Water: Public

### Structural Information

- Architectural Style: Modular/Pre-Fabricated
- Structure Type: Manufactured
- Construction: Frame
- Basement: Yes
- Basement Desc.: Full
- Roof: Architectural Shingle
- Stories Description: Main
- Square Feet: 1,948
- Sq. Ft. Source: Estimated
- Living Area: 1,024 Sq. Ft.
- Finished Above Grnd: 1,024 Sq. Ft.
- Year Built: 1982
- Year Built Source: Assessor
- Property Condition: Good

### Lot Features

- Lot Size (Acres): 0.36
- Lot Size (Sq. Ft.): 15,840
- Lot Size Source: Assessor
- Lot Dimensions: 80.00 x 198.00
- Zoning: R2
- Lot Description: Backs - Parkland</content>
</result>

<result id="5">
<title>7741 Beebe Hwy, Tipton, MI 49287 — USDA Eligible</title>
<url>https://usdaproperties.com/property/mi/49287/9084097534/</url>
<content># 7741 Beebe Hwy

Tipton, MI 49287

 

$374,900

7741 Beebe Hwy, Tipton, MI

✓ USDA Eligible$0 down payment may be available

Contingent

📅 Listed 2026-07-14

...

2 Bedrooms 2 Bathrooms 1,150 Sq Ft

## About This Property

Modular Pre-Fabricated Home on 10.24 acres with 40x60 finished workshop with electric, water, heat, air.

## Price analysis

Asking price$374,900 ▲ $31,199 9.1% above the average estimate Avg. estimated value$343,701

| Source | Estimate | Range | As of |
| --- | --- | --- | --- |

...

| Collateral Analytics

...

## Property Details

Type
: Single Family
Lot size
: 10.24 acre lot
Price / sq ft
: $326
Stories

...

ZIP code

...

### Land Info

- Tillable
- Lot Size Acres: 10.24
- Lot Size Dimensions: 350x1273
- Lot Size Square Feet: 446054

...

- Source Listing Status: Active Under Contract

...

- Total Square Feet Living: 1150
- Year Built: 2014

...

### Utilities

- Sewer: Septic Tank
- Water Source: Private Water</content>
</result>
---


### Turn 89 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [5075 State Route 250 NW, Beach City, OH 44608 | MLS: 5131470 | Land and Farm](https://www.landandfarm.com/property/modular-prefab-ranch-single-family-residence-beach-city-oh-37917185/)
2. ["804 Township Rd. 185"](https://mysinglepropertywebsites.com/70449)
3. [4848 Curtis Drive, Springfield, OH 45503 | MLS 972532 | Listing Information | Berkshire Hathaway HomeServices Town & Country Real Estate | Berkshire Hathaway HomeServices Metro & Fields Realty](https://global.bhhs.com/homes-for-sale/4848-Curtis-Drive-Springfield-OH-45503-442012672)
4. [$294,900](https://youngkimrealty.com/home-search/listings/3567798543710228187-2462-Thor-Drive)
5. [367 Middle Dr, Sparta, TN 38583 | MLS #248452 | Zillow](https://www.zillow.com/homedetails/367-Middle-Dr-Sparta-TN-38583/466645160_zpid/)

Synthesis:
The closest current match is 5075 State Route 250 NW, Beach City, OH: a modular/prefab 3-bed, 2-bath ranch with a full basement on 1.01 acres, listed at $249,000 [1]. For 1.5 acres, 804 Township Rd 185, Bellefontaine, OH is a 4-bed ranch with a finished walkout basement on exactly 1.5 acres, but its listing was last updated in 2018 [2]. No result matches a 2010s-built modular ranch in St. Joseph, Springfield, Dayton, or Knoxville.

Highlights:
<result id="1">
<title>5075 State Route 250 NW, Beach City, OH 44608 | MLS: 5131470 | Land and Farm</title>
<url>https://www.landandfarm.com/property/modular-prefab-ranch-single-family-residence-beach-city-oh-37917185/</url>
<content>5075 State Route 250 NW, Beach City, OH 44608 | MLS: 5131470 | Land and Farm

Results

Contact

Save

Share

View all 33 pictures

Available

$249,000

5075 State Route 250 NW , Beach City, OH 44608(Tuscarawas County)

Size: 1.01 Acres

Type: Residential Land

Home: 3 beds - 2 full baths - 1,352 Sq Ft

Is this your property? Sell it faster with premium placement and targeted ads.

Learn More

## Modular Prefab,Ranch, Single Family Residence - Beach City, OH

A Beautiful well maintained 3- Bedroom 2- Bathroom Ranch Style Home on 1.01 Acres with a Spacious Backyard complete with a Patio and a shed for extra storage. 2- Car Attached Garage, Full Basement with ample space, offering excellent potential for finishing, providing extra living / recreational area. Conveniently Located just outside Strasburg, 15 minutes from Massillon, 15 minutes to New Philadelphia and 25 minutes to Canton. If your looking for a country type setting but want to stay close to the city this might be the home you're looking for.

Copyright © 2025 MLS Now. All rights reserved. All information provided by the listing agent/broker is deemed reliable but is not guaranteed and should be independently verified.

...

Aaron Yoder

Kaufman Realty & Auction, LLC.

License #2023006651

New Philadelphia, OH

...

Source: ListHub, MLS# 5131470

Listing status: Active

Listing last updated: June 18, 2025 at 1:09 PM

Listing last checked: June 18, 2025 at 7:31 PM</content>
</result>

<result id="2">
<title>"804 Township Rd. 185"</title>
<url>https://mysinglepropertywebsites.com/70449</url>
<content>"804 Township Rd. 185"

# 804 Township Rd. 185 #804

## Bellefontaine OHIO 43311

## $244,900 | 4 Bedrooms | 3 1/2 Bathrooms | 2002 Square Feet | MLS: 217043576 

# Welcome to 804 Township Rd. 185

Well maintained ranch home on 1.5 acres in the city limits. Enjoy the convenience of the city with a country feel on this secluded property. 4 Bedrooms 3 1/2 Bath. Full finished walkout basement. 2 car attached and 1 car detached garage. Large deck for entertaining or relaxing and watching the wildlife. 

 Please upload a video first on the edit property page, under advanced settings. 

# Welcome to 804 Township Rd. 185

Well maintained ranch home on 1.5 acres in the city limits. Enjoy the convenience of the city with a country feel on this secluded property. 4 Bedrooms 3 1/2 Bath. Full finished walkout basement. 2 car attached and 1 car detached garage. Large deck for entertaining or relaxing and watching the wildlife. 

 Features:

- Secluded 1.5 Acre Lot in Bellefontaine
- First floor master
- First floor bath
- 2 Car Garage
- Walkout Basement
- Large deck 
- Detached Garage
- Finished Lower Level

 

# Available Documents:

- View Print Flyer

There are currently no open houses scheduled for this property. Please contact me for a private showing.

Visit My Website Phone: 937-313-3944 License # 2016002637 P.O. Box 206 East Liberty, Ohio 43319 

## Questions about 804 Township Rd. 185

Listing information updated January 10, 2018

...

### What is the price of 804 Township Rd. 185?

804 Township Rd. 185 is listed at $244,900.

### Is 804 Township Rd. 185 still available?

As of January 10, 2018, 804 Township Rd. 185 is an active listing. Contact the listing agent to confirm current availability.</content>
</result>

<result id="3">
<title>4848 Curtis Drive, Springfield, OH 45503 | MLS 972532 | Listing Information | Berkshire Hathaway HomeServices Town & Country Real Estate | Berkshire Hathaway HomeServices Metro & Fields Realty</title>
<url>https://global.bhhs.com/homes-for-sale/4848-Curtis-Drive-Springfield-OH-45503-442012672</url>
<content>FOR SALE $ 239,900 

# 4848 Curtis Drive Springfield, OH 45503 

 Single Family Residential

 3 Beds 

 1 

 Baths 

1 Half 

 1,075 Sq. Ft. 

 0.2525 Acres Lot 

 

 

See All 47 Photos

 Courtesy: Arthur Solomon - Coldwell Banker Heritage, (937) 322-0352 937-322-0352 

#### Description for 4848 Curtis Drive Springfield, OH 45503 

Welcome to 4848 Curtis in Springfield's desirable Northridge neighborhood! This beautifully remodeled, low-maintenance brick ranch offers easy one-level living with 3 bedrooms, 1.5 baths, and over 1,000 square feet of living space, plus a full, partially finished basement. Step inside to appreciate restored hardwood floors, hardwood trim and doors, fresh interior paint, updated lighting fixtures, and thoughtful finishes throughout. The updated kitchen features new cabinetry, hard-surface countertops, and stainless steel appliances, creating a welcoming space for daily meals and entertaining. The remodeled full bathroom showcases a tub with custom tile work and stylish finishes. The flexible floor plan provides comfortable everyday living, while the partially finished basement offers room for a recreation area, home office, workout space, or hobbies, with additional space for storage. Outside, the large corner lot delivers room to spread out. A fenced backyard is perfect for outdoor enjoyment, and the covered patio offers a comfortable place for morning coffee, grilling, or relaxing with guests. The garage adds practical convenience. Additional improvements include a roof (2013), A/C (2020), garage door (2017), windows and furnace (2008), and LeafGuard gutter protection. These improvements and dates were reported by previous owners. The brick exterior and updated windows add to the home's practical, low-maintenance appeal. Conveniently located in the Northridge neighborhood and within the Northeastern School District, this property offers an appealing alternative to condo living, with the freedom of your own yard and no shared walls. Enjoy the benefits of single-story living, versatile basement space, and a move-in-ready interior where so much of the work has already been done. Schedule your private showing and discover all this inviting home has to offer!

#### Property Details 

 MLS# 972532 Property Type Single Family, 1 Story Bedrooms 3 County Clark Bathrooms 1 Full/1 Half Year Built 1958 

 Lot Size 0.2525 Acres 

 Stories 1 Construction Brick 

 Living Area 1,075 Sq. Ft. 

 Total Rooms 6 Garage Yes - 2 spaces Development Northridge Sub 

School Information

 District Northeastern 

 Bathrooms 

 Full Baths: 1 1/2 Baths: 1 Bathrooms Total: 2

 Interior Features 

Cooling
: Central Air

Heating
: Gas Heat. Forced Air.

Basement
: Full, Partially Finished

 Exterior / Lot Features 

Parking
: 2 Garage Spaces. Attached Garage, Garage.

Exterior
: Brick

Lot Dimensions
: irregular

Zoning
: Residential

 Financial Considerations 

 Tax/Property ID 2200300027204001 

Terms: Conventional, FHA, VA Loan

...

Source: Dayton Area MLS.</content>
</result>

<result id="4">
<title>$294,900</title>
<url>https://youngkimrealty.com/home-search/listings/3567798543710228187-2462-Thor-Drive</url>
<content>All photos

4 Beds

2 Baths

1,950 sqft

# $294,900

2462 Thor Drive, Springfield OH, 45503

Est. payment: $1,962/mo

Price per sqft$151.23

Built in1957

Property size1,950 sqft

Property typeResidential

#### Overview

Active

Listed Sep 30, 2026

Updated 39h ago

Skip the condo compromise: get single-level living with a yard, garage & full basement! This remodeled brick ranch offers nearly 2,000 sq ft, 3 bedrooms plus a bonus room (potential 4th bedroom or office) & 2 renovated full baths, all on one level. The flexible floor plan includes a front living room at the entry and a large family room addition at the rear overlooking the backyard, giving everyone their own space to spread out. That makes it ideal for multi-generational living, with room to share meals together and separate spaces to unwind. Or house hack it: occupy part of the home and rent a room to help cover the payment (buyer to verify zoning & rental rules). The full basement adds even more room to grow with future finished living space, plus abundant storage. The brand-new kitchen features peninsula seating, white shaker cabinetry, subway tile backsplash & a full stainless appliance suite: side-by-side refrigerator, range, microwave & dishwasher, with an adjoining dining room for everyday meals or holiday gatherings. Both of the bathrooms have been remodeled. Large bedrooms and closets. New LVP floors / carpet, fresh neutral paint & great natural light throughout. Peace-of-mind updates: new septic system approx. 4 years ago, roof replaced within 10 years, vinyl windows, plus a durable brick exterior and steel-beam/block construction. Set on a 0.46-acre lot in a rolling-hills subdivision, the home offers the breathing room newer developments rarely provide: a fully fenced backyard with a large patio & storage shed, a roomy front yard, and an extra-large driveway for an RV, boat or additional vehicles. The attached 2-car garage has plenty of space for storage or a workshop. Located in Moorefield Township just down the road from Buck Creek State Park & C.J. Brown Reservoir, where you can hike, boat, camp, play disc golf or keep your boat at the marina. Commute-friendly: approx. 25 min to Wright-Patterson AFB, 30 min to London & 50 min to Grove City.

Read more

...

### Additional information

MLS® ID
969373

### Interior Features

Bedrooms
4

Bathrooms
2

Cooling
Yes

Heating
Yes

Basement
Yes

### Exterior Features

Lot Size
0.46 Acres

### Other Property Details

Garage
Yes

...

Courtesy of Arthur Solomon with Coldwell Banker Heritage
Listing Contact: (937) 322-0352 

Based on information from Dayton Area Board of REALTORS® as of 11/11/2026.</content>
</result>

<result id="5">
<title>367 Middle Dr, Sparta, TN 38583 | MLS #248452 | Zillow</title>
<url>https://www.zillow.com/homedetails/367-Middle-Dr-Sparta-TN-38583/466645160_zpid/</url>
<content>367 Middle Dr, Sparta, TN 38583 | MLS #248452 | Zillow

$289,999

# 367 Middle Dr, Sparta, TN 38583

3 beds

2 baths

1,568 sqft

Manufactured On Land Built in 2020 1.91 Acres Lot $-- Zestimate ® $185/sqft $-- HOA

## What's special

Great opportunity at an incredible price! This well-maintained 2020 manufactured home offers 3 bedrooms, 2 bathrooms, and 1,568 sq ft of clean, comfortable living space with neutral interior colors and a welcoming feel throughout. The property includes TWO lots totaling 1.91 acres, providing plenty of room to spread out, along with an impressive 2,400 sq ft workshop offering endless possibilities for hobbies, storage, business use, or additional workspace. Everything is neat, clean, and well cared for. If you've been looking for an affordable property with acreage, a spacious home, and a large workshop, this is one you won't want to miss! A fantastic property at a fantastic price of just $289,999.00!</content>
</result>
---


### Turn 90 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"url":"https://suethomas.tarrantandharman.com/properties/MO/Union/63084/11399/2246-camp-mo-val-road-union-mo-63084/840770554"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm Beach City OH modular ranch still Active and check septic, HOA, construction.","search_term":"5075 State Route 250 NW Beach City OH 44608 listing basement modular Active"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Drive time Union MO to St Louis for the 30-minute metro lock.","search_term":"drive time Union MO to downtown St Louis minutes"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm Williamstown KY listing type, status, and Cincinnati drive time.","search_term":"1565 Simpson Ridge Road Williamstown KY 41097 modular basement MLS Active"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm Mifflintown PA listing and Harrisburg drive time.","search_term":"drive time Mifflintown PA to Harrisburg minutes"}
- namespace: cursor
- toolName: WebSearch

### Turn 91 (Function)
[tool_response]
Error fetching URL https://suethomas.tarrantandharman.com/properties/MO/Union/63084/11399/2246-camp-mo-val-road-union-mo-63084/840770554: Error fetching URL, status code: 404 Not Found

### Turn 92 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [5075 State Route 250 NW, Beach City, OH 44608 - MLS 5131470 - Coldwell Banker](https://www.coldwellbankerhomes.com/ohio/5075-state-route-250-nw/pid_67959043/)
2. [5075 State Route 250 NW, Beach City, OH 44608, MLS #5131470 - Howard Hanna](https://www.howardhanna.com/property/5075-state-route-250-northwest-beach-city-oh-44608-390003698483)
3. [5075 State Route 250 NW Beach City OH 44608 Weichert.com - Sold or expired (128470696)](https://www.weichert.com/128470696/)
4. [5075 State Route 250 NW,  Beach City,  OH  44608 -  Tuscarawas County](https://www.land.com/property/5075-state-route-250-nw-beach-city-ohio-44608/23882808/)
5. [5075 State Route 250 NW, Beach City, OH 44608 | MLS: 5131470 | Land and Farm](https://www.landandfarm.com/property/modular-prefab-ranch-single-family-residence-beach-city-oh-37917185/)

Synthesis:
The listing is no longer active. It was a 3-bedroom, 2-bath modular/prefab ranch with a full basement on 1.01 acres, but it sold on August 4, 2025 for $256,000. [1][2][3]

Highlights:
<result id="1">
<title>5075 State Route 250 NW, Beach City, OH 44608 - MLS 5131470 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/ohio/5075-state-route-250-nw/pid_67959043/</url>
<content># 5075 State Route 250 NW Beach City, OH 44608

 

 $256,000 

- Sold
- Closed
- Single Family
- 3 Beds
- 2 Full Baths
- 1,352 Sq. Ft.
- 1.01 Acres
- 2 Car Garage

 

1/1

A Beautiful well maintained 3- Bedroom 2- Bathroom Ranch Style Home on 1.01 Acres with a Spacious Backyard complete with a Patio and a shed for extra storage. 2- Car Attached Garage, Full Basement with ample space, offering excellent potential for finishing, providing extra living / recreational area. Conveniently Located just outside Strasburg, 15 minutes from Massillon, 15 minutes to New Philadelphia and 25 minutes to Canton. If your looking for a country type setting but want to stay close to the city this might be the home you're looking for.

## Full Property Details for 5075 State Route 250 NW

### General

- Sold For: $256,000
- Taxes: $2,006 (2024)
- Status: Closed
- Type: Single Family
- Source: 505
- MLS ID: 5131470
- Added to Site: 399 day(s) ago

...

### Rooms

#### Bathrooms

- Total Bathrooms: 2
- Full Bathrooms: 2
- Main Floor Baths: 2

#### Bedrooms

- Total Bedrooms: 3
- Bedrooms Main: 3

...

### Location

- County: Tuscarawas
- Township: Franklin Twp
- Driving Directions: St. RT. 250 through Strasburg go straight on St. Rt. 21 or from St. Rt. 250 East turn left on St. Rt. 21 N. to Diane Dr. left.

...

### Structural Information

- Architectural Style: Modular/Prefab, Ranch
- Construction: Vinyl Siding
- Basement: Yes
- Basement Desc.: Full
- Roof: Asphalt, Fiberglass
- Stories/Levels: 1
- Square Feet: 1,352
- Living Area: 1,352 Sq. Ft.
- Finished Above Grnd: 1,352 Sq. Ft.
- Year Built: 1999
- Year Built Source: Public Records

### Additional Structures

- Other Structures: Outbuilding, Storage

### Lot Features

- Lot Size (Acres): 1.01
- Lot Size: 1.01
- Lot Size Source: Assessor
- Lot Features: Back Yard, Flat, Level

...

- Tax Amount: $2,006.1
- Tax Year: 2024

### Disclosures and Reports

- Legal Description: 3 10 1 PR 21-22 1.013A (.184A PRIVATE DRIVE)
- Property ID: 1901576012

Listed by Kaufman Realty & Auction, LLC., Aaron D Yoder Sold by Coldwell Banker Realty, Maria S Dallacheisa

...

- Aaron D Yoder

...

## Price & Sales History for 5075 State Route 250 NW 

Date Details Price Change Source

8/04/2025 Sold $256,000 — MLS

Disclaimer: Historical sales information is derived from public records provided by the county offices. Information is not guaranteed and should be independently verified.</content>
</result>

<result id="2">
<title>5075 State Route 250 NW, Beach City, OH 44608, MLS #5131470 - Howard Hanna</title>
<url>https://www.howardhanna.com/property/5075-state-route-250-northwest-beach-city-oh-44608-390003698483</url>
<content># 5075 State Route 250 NW Beach City, OH 44608 

 Sold 8/4/2025

 $256,000 

 Sold 8/4/2025 

beds

3

 baths

2

type

Single Family Home

mls #

5131470

 Single Family Home 

A Beautiful well maintained 3- Bedroom 2- Bathroom Ranch Style Home on 1.01 Acres with a Spacious Backyard complete with a Patio and a shed for extra storage. 2- Car Attached Garage, Full Basement with ample space, offering excellent potential for finishing, providing extra living / recreational area. Conveniently Located just outside Strasburg, 15 minutes from Massillon, 15 minutes to New Philadelphia and 25 minutes to Canton. If your looking for a country type setting but want to stay close to the city this might be the home you're looking for.

## Property Details

school district

Strasburg-Franklin L - 7907

architecture

Modular Prefab, Ranch

...

built</content>
</result>

<result id="3">
<title>5075 State Route 250 NW Beach City OH 44608 Weichert.com - Sold or expired (128470696)</title>
<url>https://www.weichert.com/128470696/</url>
<content>NW Beach City OH 44608 Weichert.com - Sold or expired (128470696)

5075 State Route 250 NW Beach City, OH $ 249,000 

# 5075 State Route 250 NW

Beach City, OH, 44608 | Off Market 

 $ 249,000

Bedrooms 3 Baths 2.0 

This property is no longer available.</content>
</result>

<result id="4">
<title>5075 State Route 250 NW,  Beach City,  OH  44608 -  Tuscarawas County</title>
<url>https://www.land.com/property/5075-state-route-250-nw-beach-city-ohio-44608/23882808/</url>
<content>5075 State Route 250 NW, Beach City, OH 44608 | MLS: 5131470 | Land.com

33 Photos

$249,000 • 1.01 Acres3 beds • 2 baths • 1,352 sq ft

For Sale

Contact Seller

For Sale

$249,0001.01 Acres

For Sale

3 beds • 2 baths • 1,352 sq ft

# 5075 State Route 250 NW, Beach City, OH 44608 - Tuscarawas County

Residential

Property ID 23882808

Contact Seller

Is this your property? Sell it faster with premium placement and targeted ads.

Learn More

## Modular Prefab,Ranch, Single Family Residence - Beach City, OH

A Beautiful well maintained 3- Bedroom 2- Bathroom Ranch Style Home on 1.01 Acres with a Spacious Backyard complete with a Patio and a shed for extra storage. 2- Car Attached Garage, Full Basement with ample space, offering excellent potential for finishing, providing extra living / recreational area. Conveniently Located just outside Strasburg, 15 minutes from Massillon, 15 minutes to New Philadelphia and 25 minutes to Canton. If your looking for a country type setting but want to stay close to the city this might be the home you're looking for.

Copyright © 2025 MLS Now. All rights reserved. All information provided by the listing agent/broker is deemed reliable but is not guaranteed and should be independently verified.

...

Contact Seller

Aaron Yoder

Kaufman Realty & Auction, LLC.

License #2023006651

New Philadelphia, OH

(330) 852-4111 ((330)852-4111)

Contact Seller

Listing provided by

Aaron Yoder

Kaufman Realty & Auction, LLC.(330) 852-4111

Source: ListHub, MLS# 5131470

Listing status: Active

Listing last updated: June 18, 2025 at 1:09 PM

Listing last checked: June 19, 2025 at 2:30 AM</content>
</result>

<result id="5">
<title>5075 State Route 250 NW, Beach City, OH 44608 | MLS: 5131470 | Land and Farm</title>
<url>https://www.landandfarm.com/property/modular-prefab-ranch-single-family-residence-beach-city-oh-37917185/</url>
<content>5075 State Route 250 NW, Beach City, OH 44608 | MLS: 5131470 | Land and Farm

...

Available

$249,000

5075 State Route 250 NW , Beach City, OH 44608(Tuscarawas County)

Size: 1.01 Acres

Type: Residential Land

Home: 3 beds - 2 full baths - 1,352 Sq Ft

Is this your property? Sell it faster with premium placement and targeted ads.

Learn More

## Modular Prefab,Ranch, Single Family Residence - Beach City, OH

A Beautiful well maintained 3- Bedroom 2- Bathroom Ranch Style Home on 1.01 Acres with a Spacious Backyard complete with a Patio and a shed for extra storage. 2- Car Attached Garage, Full Basement with ample space, offering excellent potential for finishing, providing extra living / recreational area. Conveniently Located just outside Strasburg, 15 minutes from Massillon, 15 minutes to New Philadelphia and 25 minutes to Canton. If your looking for a country type setting but want to stay close to the city this might be the home you're looking for.

Copyright © 2025 MLS Now. All rights reserved. All information provided by the listing agent/broker is deemed reliable but is not guaranteed and should be independently verified.

...

Contact Seller

Aaron Yoder

Kaufman Realty & Auction, LLC.

License #2023006651

New Philadelphia, OH

(330) 852-4111 ((330)852-4111)

...

Aaron Yoder

Kaufman Realty & Auction, LLC., (330) 852-4111

Source: ListHub, MLS# 5131470

Listing status: Active

Listing last updated: June 18, 2025 at 1:09 PM

Listing last checked: June 18, 2025 at 7:31 PM</content>
</result>
---


### Turn 93 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Welcome to Union, MO](https://www.unionmissouri.gov/living_here/about_union/index.php)
2. [Welcome to Union, MO](https://www.unionmissouri.gov/doing_business/economic_development/available_sites_test/union_corporate_center.php)
3. [Distance from Union, MO to St. Louis, MO  - MapSof.net](https://www.mapsof.net/distance/union-mo-to-st-louis)
4. [Welcome to Union, MO](https://www.unionmissouri.gov/doing_business/economic_development/transportation.php)
5. [Elevation from St. Louis to Union (Missouri)](https://www.flattestroute.com/St--Louis-to-Union-MO)

Synthesis:
Union, MO to downtown St. Louis is about 45–54 minutes by car under normal conditions. The city describes Union as 45 minutes southwest of downtown St. Louis [1][2], while a route estimate gives roughly 54 minutes [3].

Highlights:
<result id="1">
<title>Welcome to Union, MO</title>
<url>https://www.unionmissouri.gov/living_here/about_union/index.php</url>
<content>## About Union

Welcome to the City of Union's Official Government website.

The City of Union offers a distinct identity— a family-friendly and economically strong community with a business friendly atmosphere conveniently located in the heart of Franklin County, just 45 minutes from the hustle and bustle of St. Louis.</content>
</result>

<result id="2">
<title>Welcome to Union, MO</title>
<url>https://www.unionmissouri.gov/doing_business/economic_development/available_sites_test/union_corporate_center.php</url>
<content>James Schmieder Assistant City Administrator

10 E. Locust Street Union, MO 63084 Office: 636-583-3600

- Located 45 minutes southwest of downtown St. Louis
- Direct Access to U.S. 50 and 3.5 miles to I-44</content>
</result>

<result id="3">
<title>Distance from Union, MO to St. Louis, MO  - MapSof.net</title>
<url>https://www.mapsof.net/distance/union-mo-to-st-louis</url>
<content># How far is Union, MO from St. Louis, MO?

The driving distance from Union, MO to St. Louis, MO is about 50.9 miles (81.9 km), with a travel time of about 00h 54m by car.

- The straight-line flight distance is about 45.5 miles (73.2 km).
- For a round trip, plan for roughly 01h 49m of driving time before adding stops, traffic, or weather delays.
- A comfortable departure window is usually 8:00 AM to 10:00 AM CDT.

...

## Driving Distance

Road route

50.9 mi

Kilometers 81.92 km

Drive Time 00h 54m

...

Unincorporated community in St.

From Union 25.2 mi 00h 27m

To St. Louis 25.7 mi 00h 27m

...

## Turn-by-Turn Driving Directions

Step-by-step road directions between Union and St. Louis.

1. 1 

Start on the route

 19 m · 7 sec 
2. 2 

Turn right onto East Park Avenue

 900 ft · 26 sec · East Park Avenue 
3. 3 

Turn right onto North Church Street

 1601 ft · 1 min · North Church Street 
4. 4 

Turn left onto East Main Street

 2119 ft · 1 min · East Main Street 
5. 5 

Turn right

 157 m · 12 sec 
6. 6 

At the end of the road, turn left

 2.4 mi · 4 min 
7. 7 

Merge slight left

 2.5 mi · 3 min 
8. 8 

Keep slight left to continue on I 44 East, US 50 East: Saint Louis

 33.6 mi · 39 min 
9. 9 

Continue on Police Officer Robert Stanze Memorial Highway

 2.7 mi · 3 min · Police Officer Robert Stanze Memorial Highway 
10. 10 

Continue on Officer Michael Barwick Memorial Highway

 3.5 mi · 4 min · Officer Michael Barwick Memorial Highway 
11. 11 

Continue on Officer David Haynes Memorial Highway

 2.3 mi · 3 min · Officer David Haynes Memorial Highway 
12. 12 

Take the exit slight right toward Jefferson Avenue

 924 ft · 22 sec 
13. 13 

Turn left onto South Jefferson Avenue

 1.3 mi · 3 min · South Jefferson Avenue 
14. 14 

Turn right onto Market Street

 1.6 km · 2 min · Market Street 
15. 15 

Arrive at your destination

 0 m · 1 sec · Market Street

...

### I 44 East

Keep slight left to continue on I 44 East, US 50 East: Saint Louis

 33.6 mi · 00h 39m

...

### How long does it take to drive from Union to St. Louis?

The road trip is about 50.9 miles (81.9 km) and usually takes 00h 54m in normal driving conditions.

...

### #2 St. Louis

...

Start: (-91.008643, 38.450052) End: Market Street (-90.197859, 38.627348) 

### Estimated Travel Time

Distance: 82 km by road

| Speed | Time |
| --- | --- |
| 30 mph (48.3 km/h) | 01h 41m |
| 40 mph (64.37 km/h) | 01h 16m |
| 50 mph (80.47 km/h) | 01h 01m |
| 60 mph (96.56 km/h) | 00h 50m |
| 70 mph (112.65 km/h) | 00h 43m |
| 80 mph (129 km/h) | 00h 38m |</content>
</result>

<result id="4">
<title>Welcome to Union, MO</title>
<url>https://www.unionmissouri.gov/doing_business/economic_development/transportation.php</url>
<content>## Transportation

...

| | Union, Missouri is located at the crossroads of US Highway 50 and Missouri Highway 47.

...

Highway Distance to Selected Market Centers

| City | Miles | City | Miles |
| --- | --- | --- | --- |
| Atlanta, GA | 605 | Omaha, NE | 408 |
| Baltimore, MD | 917 | Philadelphia, PA | 965 |
| Birmingham, AL | 553 | Saint Louis, MO | 50 |</content>
</result>

<result id="5">
<title>Elevation from St. Louis to Union (Missouri)</title>
<url>https://www.flattestroute.com/St--Louis-to-Union-MO</url>
<content># Elevation from St. Louis to Union (Missouri)

Max elevation: 744 ft / 227 m Min elevation: 395 ft / 120 m Elevation change: 349 ft / 106 m

Max grade: 14.4
...
Distance: 49.09 mi / 79 km Travel Time: 52 mins</content>
</result>
---


### Turn 94 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [1565 Simpson Ridge Rd, Williamstown, KY 41097 - MLS 648579 - Coldwell Banker](https://www.coldwellbankerhomes.com/ky/williamstown/1565-simpson-ridge-rd/pid_74849284/)
2. [1565 Simpson Ridge Road, Williamstown, KY 41097, Listing ID 648579 - Howard Hanna](https://www.howardhanna.com/property/1565-simpson-ridge-road-williamstown-ky-41097-210002003932)
3. [1565 Simpson Ridge Road, Williamstown, KY 41097 - MLS# 648579 - Coldwell Banker](https://www.coldwellbanker.com/ky/williamstown/1565-simpson-ridge-rd/lid-P00800000HKlXF0TJsxYTEy2VH37AYfx7mES20BE)
4. [1565 Simpson Ridge Road, Williamstown, KY 41097 | $250,000](https://www.mynkyhome.com/homes/williamstown-ky/1565-simpson-ridge-road-williamstown-ky-41097/mls-648579)
5. [1565 Simpson Ridge Rd, Williamstown, KY 41097 — USDA Eligible](https://usdaproperties.com/property/ky/41097/4127531353/)

Synthesis:
Yes. 1565 Simpson Ridge Road, Williamstown, KY 41097 is an active MLS listing (MLS 648579) for a 2009 modular/manufactured home priced at $250,000. It has 2 bedrooms, 2.5 baths, 1,374 sq. ft., a walk-out basement with exterior access, and a detached two-car garage on 10.11 acres. [1][2][3]

Highlights:
<result id="1">
<title>1565 Simpson Ridge Rd, Williamstown, KY 41097 - MLS 648579 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/ky/williamstown/1565-simpson-ridge-rd/pid_74849284/</url>
<content>1565 Simpson Ridge Rd, Williamstown, KY 41097 - MLS 648579 - Coldwell Banker

# 1565 Simpson Ridge Rd Williamstown, KY 41097

View All Photos

 $250,000 Just Listed

- For Sale
- Active
- Single Family
- 2 Beds
- 2 Full Baths
- 1 Partial Bath
- 1,374 Sq. Ft.
- 10.11 Acres
- 2 Car Garage
- Updated 22 hours ago

Enjoy beautiful views of the rolling hills from the front porch of this 2-bedroom, 2.5-bath modular home on 10 acres. The home offers a study, spacious rooms, and plenty of storage. The kitchen includes a stove, microwave, and refrigerator, and the water heater is brand new. The home sits on a basement foundation with walk-up access and an exterior ramp. A detached two-car garage offers extra space for vehicles, tools, or equipment. The home needs some TLC/ work and updates, allowing you to make it your own on a beautiful piece of land. Property is being sold in its ''AS IS'' condition.

## Full Property Details for 1565 Simpson Ridge Rd

### General

- Price: $250,000
- Status: Active
- Type: Single Family
- Source: Northern_Kentucky
- MLS ID: 648579
- Updated: 11/20/2026
- Added to Site: Today

### Interior

- Number of Rooms: 9
- Interior Features: Breakfast Bar
- Appliances: Electric Range, Dishwasher, Microwave, Refrigerator

### Rooms

#### Bathrooms

- Total Bathrooms: 3
- Full Bathrooms: 2
- Half Bathrooms: 1

#### Bedrooms

- Total Bedrooms: 2

#### Other Rooms

- Laundry: Electric Dryer Hookup, Main Level

### Exterior

- Porch/Patio/Deck: Porch

### Parking

- Garage: Yes
- Garage Spaces: 2
- Parking Features: Driveway

### Location

- County: Grant

...

### Heating & Cooling

- Cooling Type: See Remarks, None
- Heating Type: Wood Stove, Heat Pump, Forced Air

### Utilities

- Sewer: Septic Tank
- Water: Public

### Structural Information

- Architectural Style: Ranch
- Construction: Vinyl Siding
- Basement Desc.: Storage Space, Walk-Out Access
- Roof: Shingle
- Windows: Vinyl Frames
- Square Feet: 1,374
- Living Area: 1,374 Sq. Ft.
- Year Built: 2009

### Additional Structures

- Other Structures: Garage(s)

### Lot Features

- Property View: Trees/Woods
- Lot Size (Acres): 10.11
- Lot Size (Sq. Ft.): 440,304
- Lot Size: 10.11
- Lot Dimensions: irr
- Frontage: County Road
- Trees/Vegetation: Partially Wooded
- Zoning: Agricultural

### Disclosures and Reports

- Property ID: 036-00-00-002.00

...

## Price & Sales History for 1565 Simpson Ridge Rd Get Price Alerts and Save Property 

Date Details Price Change Source

11/20/2026 Listed $250,000 136.87% MLS

5/23/2008 Sold $105,542 — Public Record</content>
</result>

<result id="2">
<title>1565 Simpson Ridge Road, Williamstown, KY 41097, Listing ID 648579 - Howard Hanna</title>
<url>https://www.howardhanna.com/property/1565-simpson-ridge-road-williamstown-ky-41097-210002003932</url>
<content># 1565 Simpson Ridge Road Williamstown, KY 41097 

 New Listing

 $250,000 Est. Mortgage: $1,582/mo 

 New Listing 

 

beds

2

full baths

2

partial bath

1

type

Manufactured Housing

sq.ft.

1,374

Listing ID

648579

 Manufactured Housing 

Enjoy beautiful views of the rolling hills from the front porch of this 2-bedroom, 2.5-bath modular home on 10 acres. The home offers a study, spacious rooms, and plenty of storage. The kitchen includes a stove, microwave, and refrigerator, and the water heater is brand new. The home sits on a basement foundation with walk-up access and an exterior ramp. A detached two-car garage offers extra space for vehicles, tools, or equipment. The home needs some TLC/ work and updates, allowing you to make it your own on a beautiful piece of land. Property is being sold in its ''AS IS'' condition.

...

### Interior Features

...

- Dishwasher
- Refrigerator

...

- No cooling
- Wood heat
- Wood stove
- Breakfast bar
- Handicap access
- Basement has outside entrance
- Walkout basement</content>
</result>

<result id="3">
<title>1565 Simpson Ridge Road, Williamstown, KY 41097 - MLS# 648579 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/ky/williamstown/1565-simpson-ridge-rd/lid-P00800000HKlXF0TJsxYTEy2VH37AYfx7mES20BE</url>
<content>1565 Simpson Ridge Road, Williamstown, KY 41097 - MLS# 648579 - Coldwell Banker

 Local Realty Service Provided By: Coldwell Banker Realty

See 3 photos

1565 Simpson Ridge Road, 

Williamstown, KY 41097

# $250,000

# 2

Beds

# 3

Baths

# 1,374

Sq Ft

# Single Family

Active

Listed by

Julie Ray-Ritchie, 859-466-1067

Coldwell Banker Realty

Last updated:

November 20, 2026, 09:01 PM

MLS#

648579

Source:

KY NKMLS

# About This Home

1565 Simpson Ridge Road

Enjoy beautiful views of the rolling hills from the front porch of this 2-bedroom, 2.5-bath modular home on 10 acres. The home offers a study, spacious rooms, and plenty of storage. The kitchen includes a stove, microwave, and refrigerator, and the water heater is brand new. The home sits on a basement foundation with walk-up access and an exterior ramp. A detached two-car garage offers extra space for vehicles, tools, or equipment. The home needs some TLC/ work and updates, allowing you to make it your own on a beautiful piece of land. Property is being sold in its ''AS IS'' condition.

# Home Facts

Single Family

3 Baths

bed

# 2 Bedrooms

calendar_today

 Built in 2009

# Price Summary

250,000

square_foot

$181 per Sq. Ft.

...

# Bedrooms

Total Bedrooms:

# 2

# Bathrooms

Total Bathrooms:

3

Full Bathrooms:

2

# Interior

Living Area:

1,374 Sq. Ft.

# Structure

Architectural Style:

Ranch

Building Area:

1,374 Sq. Ft.

Year Built:

2009

# Lot

Lot Size (Sq. Ft):

440,391</content>
</result>

<result id="4">
<title>1565 Simpson Ridge Road, Williamstown, KY 41097 | $250,000</title>
<url>https://www.mynkyhome.com/homes/williamstown-ky/1565-simpson-ridge-road-williamstown-ky-41097/mls-648579</url>
<content># 1565 Simpson Ridge Road, Williamstown, KY 41097 

 photo_library 1 / 3 

## $250,000

 payments Calculating... chevron_right 

 2 Beds 3 Baths 1,374 Sq Ft 

meeting_room

 9 Total Rooms 

calendar_month

 2009 Year Built 

grass

 10.11 Acres 

paid

 $182 Per Sq Ft 

account_balance

 No Has HOA 

### About This Home

Enjoy beautiful views of the rolling hills from the front porch of this 2-bedroom, 2.5-bath modular home on 10 acres. The home offers a study, spacious rooms, and plenty of storage. The kitchen includes a stove, microwave, and refrigerator, and the water heater is brand new. The home sits on a basement foundation with walk-up access and an exterior ramp. A detached two-car garage offers extra space for vehicles, tools, or equipment. The home needs some TLC/ work and updates, allowing you to make it your own on a beautiful piece of land. Property is being sold in its ''AS IS'' condition.

### Facts & Features

#### home Property Details 

 Home Type Residential 

 Sub Type Single Family Residence 

 Style Ranch 

 Levels One 

 Year Built 2009 (17 yrs) 

 Construction Vinyl Siding 

 Roof Shingle 

 Foundation Poured Concrete 

#### landscape Lot Information 

 Lot Size 10.11 Acres Lot Sq Ft 440,304 sq ft Dimensions irr

...

layers Basement Level (1 room) expand_more 

 door_open Other Room 44.5 x 30.2 See Remarks, Storage

...

### Location

 Address 1565 Simpson Ridge Road, Williamstown, KY 41097 County Grant 

### Property History

| Date | Event | Price |
| --- | --- | --- |
| 11/20/2026 | sell Listed for Sale | $250,000 |
| 11/21/2026 | schedule 1 Day on Market | $250,000 |

...

Updated Oct 2026 · NKY MLS · See the full NKY report</content>
</result>

<result id="5">
<title>1565 Simpson Ridge Rd, Williamstown, KY 41097 — USDA Eligible</title>
<url>https://usdaproperties.com/property/ky/41097/4127531353/</url>
<content># 1565 Simpson Ridge Rd

Williamstown, KY 41097

 

$250,000

1565 Simpson Ridge Rd, Williamstown, KY

✓ USDA Eligible$0 down payment may be available

📅 Listed 2026-11-20
...
Details

Type
: Single Family
Lot size
: 10.11 acre lot
Price / sq ft
:</content>
</result>
---


### Turn 95 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [How far is Harrisburg from Mifflintown - driving distance](https://www.trippy.com/distance/Mifflintown-to-Harrisburg-PA)
2. [Mifflintown to Harrisburg, Pa - 3 ways to travel via train, car, and taxi](https://www.rome2rio.com/s/Mifflintown/Harrisburg-Pa)
3. [Mifflintown to Harrisburg – distance, time, fares](https://fromto.travel/en/united-states-of-america/mifflintown/harrisburg-pa)
4. [Distance between Harrisburg, PA and Mifflintown, PA](https://www.distance-cities.com/distance-harrisburg-pa-to-mifflintown-pa)
5. [Harrisburg to Mifflintown - 3 ways to travel via bus, car, and taxi](https://www.rome2rio.com/s/Harrisburg-Dauphin-County-PA-USA/Mifflintown)

Synthesis:
Driving from Mifflintown, PA to Harrisburg, PA takes about 48–56 minutes, depending on the route and traffic. [1][2][3]

Highlights:
<result id="1">
<title>How far is Harrisburg from Mifflintown - driving distance</title>
<url>https://www.trippy.com/distance/Mifflintown-to-Harrisburg-PA</url>
<content>## Driving non-stop from Mifflintown to Harrisburg

How far is Harrisburg from Mifflintown? Here's the quick answer if you make this quick drive without any stops. Of course, traffic is going to make a big difference so make sure you check that before leaving.

Nonstop drive: 46 miles or 74 km

Driving time: 48 minutes

Even on a short drive, it might be more interesting to stop along the way and explore the local area. You can scroll down to see the calculation if you drive with stops.</content>
</result>

<result id="2">
<title>Mifflintown to Harrisburg, Pa - 3 ways to travel via train, car, and taxi</title>
<url>https://www.rome2rio.com/s/Mifflintown/Harrisburg-Pa</url>
<content># How to get from Mifflintown to Harrisburg, Pa by train car taxi by train (Amtrak), car, or taxi

## There are 3 ways to get from Mifflintown to Harrisburg, Pa by train (Amtrak), car, or taxi

Select an option below to see step-by-step directions and to compare ticket prices and travel times in Rome2Rio's travel planner.

...

2. ### Drive 45.3 mi

cheapest

1. Drive from Mifflintown to Harrisburg, Pa car 45.3 mi

54 min

 $8–11 
3. ### Taxi

1. Take the taxi from Mifflintown to Harrisburg, Pa taxi 45.3 mi

54 min

$140–180 

### Comparing Your Travel Options

What is the cheapest way to get from Mifflintown to Harrisburg, Pa? 

The cheapest way to get from Mifflintown to Harrisburg, Pa is to drive which costs $7 - $11 and takes 54 min.

What is the fastest way to get from Mifflintown to Harrisburg, Pa? 

The fastest way to get from Mifflintown to Harrisburg, Pa is to drive which takes 54 min and costs $7 - $11.

...

How far is it from Mifflintown to Harrisburg, Pa? 

The distance between Mifflintown and Harrisburg, Pa is 74 miles. The road distance is 45.6 miles.

...

Can I drive from Mifflintown to Harrisburg, Pa? 

Yes, the driving distance between Mifflintown to Harrisburg, Pa is 46 miles. It takes approximately 54 min to drive from Mifflintown to Harrisburg, Pa.</content>
</result>

<result id="3">
<title>Mifflintown to Harrisburg – distance, time, fares</title>
<url>https://fromto.travel/en/united-states-of-america/mifflintown/harrisburg-pa</url>
<content>How to Travel from

 Mifflintown to Harrisburg 

by Train or Car

Mifflintown

→

 + 0 → 

Harrisburg

Transport search to Harrisburg

Mifflintown

Building a composite car route

Cheapest Best Offer! 

Car

56 min 

71 km.

from $3

## Types of Transport

 If you want to travel directly using a specific type of transport, please select an option below. 

Car

56 min 

 from $3 

 Composite Route Car Only 

Schedule

Mifflintown, United States of America → Harrisburg, United States of America

## Composite routes from Mifflintown to Harrisburg

Cheapest

56 min 

 Car 

71 km.

 from $3

...

### What is the cheapest way to get from Mifflintown to Harrisburg, Pa?

The cheapest way to get from Mifflintown to Harrisburg, Pa is to drive which costs $8.15 - $11.96 and takes 53 min.

### What is the fastest way to get from Mifflintown to Harrisburg, Pa?

The fastest way to get from Mifflintown to Harrisburg, Pa is to drive which takes 53 min and costs $8.15 - $11.96 .

### How far is it from Mifflintown to Harrisburg, Pa?

The distance between Mifflintown and Harrisburg, Pa is 118 km. The road distance is 73.9 km.

...

### How long does it take to get from Mifflintown to Harrisburg, Pa?

It takes approximately 1h 43m to get from Mifflintown to Harrisburg, Pa, including transfers.

...

### Can I drive from Mifflintown to Harrisburg, Pa?

Yes, the driving distance between Mifflintown to Harrisburg, Pa is 74 km. It takes approximately 53 min to drive from Mifflintown to Harrisburg, Pa.</content>
</result>

<result id="4">
<title>Distance between Harrisburg, PA and Mifflintown, PA</title>
<url>https://www.distance-cities.com/distance-harrisburg-pa-to-mifflintown-pa</url>
<content>Distance between Harrisburg, PA and Mifflintown, PA

## Distance

45 mi

## Time

1 hour

## Gas Cost

$5 - $9

There are 33.44 miles from Harrisburg to Mifflintown in northwest direction and 45 miles (72.42 kilometers) by car, following the PA 230 route.

Harrisburg and Mifflintown are 1 hour far apart, if you drive non-stop .

This is the fastest route from Harrisburg, PA to Mifflintown, PA. The halfway point is Newport, PA.</content>
</result>

<result id="5">
<title>Harrisburg to Mifflintown - 3 ways to travel via bus, car, and taxi</title>
<url>https://www.rome2rio.com/s/Harrisburg-Dauphin-County-PA-USA/Mifflintown</url>
<content>2. ### Drive 43.6 mi

cheapest

1. Drive from Harrisburg to Mifflintown car 43.6 mi

55 min

 $8–11

...

The distance between Harrisburg and Mifflintown is 46 miles. The road distance is 43.9 miles.

...

Can I drive from Harrisburg to Mifflintown? 

Yes, the driving distance between Harrisburg to Mifflintown is 44 miles. It takes approximately 55 min to drive from Harrisburg to Mifflintown.</content>
</result>
---


### Turn 96 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find a live primary URL for the Union MO modular walkout listing.","search_term":"2246 Camp Mo Val Road Union MO 63084 modular basement MLS 26072152"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Williamstown KY to Florence/Cincinnati drive time for the metro clock.","search_term":"drive time Williamstown KY to Florence KY Cincinnati minutes"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.coldwellbankerhomes.com/ohio/5075-state-route-250-nw/pid_67959043/"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find another Active true modular (not HUD) with basement over 1 acre under $300k near a 100k metro.","search_term":"\"NOT a doublewide\" OR \"state certified modular\" basement acres for sale $150000 $299000"}
- namespace: cursor
- toolName: WebSearch

### Turn 97 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [2246 Camp Mo-Val Rd, Union, MO 63084 - MLS 26072152 - Coldwell Banker](https://www.coldwellbankerhomes.com/mo/union/2246-camp-mo-val-rd/pid_74755759/)
2. [2246 Camp Mo Val Rd Union, MO 63084 | MLS 26072152](https://www.drgstl.com/property-search/detail/238/26072152/2246-camp-mo-val-rd-union-mo-63084/)
3. [2246  Camp Mo Val Road , Union, MO | MLS# 26072152 - Focus Realty Group, LLC](https://focusrg.com/mo-real-estate/union/2246-camp-mo-val-road-mls-26072152)
4. [2246 Camp Mo Val Road, Union, MO 63084 | MLS 26072152 | Listing Information | Real Estate Website](https://www.rdeskwebsite.com/homes-for-sale/2246-Camp-Mo-Val-Road-Union-MO-63084-442158393)
5. [2246  Camp Mo Val Road , Union, MO | MLS# 26072152 - Regal Realty Solutions](https://regal.rewsllc.com/mo-real-estate/union/2246-camp-mo-val-road-mls-26072152)

Synthesis:
Yes. The 1998 modular home at 2246 Camp Mo-Val Road has an unfinished walk-out basement with 8-foot-plus poured-cement ceilings and built-in storage. [1][2][3]

Highlights:
<result id="1">
<title>2246 Camp Mo-Val Rd, Union, MO 63084 - MLS 26072152 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/mo/union/2246-camp-mo-val-rd/pid_74755759/</url>
<content># 2246 Camp Mo-Val Rd Union, MO 63084

 

 $300,000 Coming Soon 

- For Sale
- Coming Soon
- Single Family
- 2 Beds
- 2 Full Baths
- 1,119 Sq. Ft.
- Updated 1 day ago

 

1/1

Escape to the peace and privacy of country living on 7.9 acres! Surrounded by nature, this 2-bedroom, 2-bathroom home offers a wonderful opportunity to enjoy the outdoors while making the space your own. Inside, you'll find an updated kitchen, convenient main-floor laundry, and a comfortable, functional layout. The unfinished walkout basement provides plenty of additional space, complete with built-in storage. One of the highlights of this property is the outdoor living space! Enjoy your morning coffee, entertain guests, or simply unwind on any of the three decks attached to the home, all while taking in the peaceful wooded surroundings. Spend your days exploring the acreage, enjoying the pond, or making use of the spacious 24x40 outbuilding, perfect for storing equipment, working on projects, or pursuing your hobbies. There's plenty of room to roam, relax, and enjoy everything country living has to offer. If you've been looking for privacy, acreage, and a place to truly make your own, this property is worth a look!

## Full Property Details for 2246 Camp Mo-Val Rd

### General

- Price: $300,000
- Taxes: $1,124 (2026)
- Status: Coming Soon
- Type: Single Family
- Source: MARIS
- MLS ID: 26072152
- Updated: 11/15/2026
- Added to Site: 2 day(s) ago

### Interior

- Number of Rooms: 6
- Appliances: Range, Refrigerator

### Rooms

#### Bathrooms

- Total Bathrooms: 2
- Full Bathrooms: 2
- Main Floor Baths: 2

#### Bedrooms

- Total Bedrooms: 2
- Bedrooms Main & Up: 2

### Parking

- Garage: Yes

### Location

- Area: 362 - Union R-11
- County: Franklin
- Township: None
- Subdivision: Camp Mo-Val Acres 
- Driving Directions: GPS Friendly

### School Information

- High School District: Union R-XI
- Elementary School: Beaufort Elem.

...

- High

...

### Heating & Cooling

- Cooling Type: Central Air Conditioning
- Heating Type: Propane, Wood

### Utilities

- Sewer: Septic Tank
- Water: Well
- Utility Description: Propane, Propane Owned

### Structural Information

- Architectural Style: Ranch
- Basement: Yes
- Basement Desc.: Poured Cement (8 Feet or More), Walk-Out Access
- Square Feet: 1,119
- Year Built: 1998

### Additional Structures

- Other Structures: Metal Building, Outbuilding

### Lot Features

- Lot Size (Acres): 7.9
- Lot Size (Sq. Ft.): 344,124
- Lot Size Source: Public Records
- Lot Features: Irregular Lot, Pond on Lot, Wooded

### Financial Considerations

- Tax Amount: $1,124
- Tax Year: 2026

### Disclosures and Reports

- Special Conditions: Standard
- Documents Avail.: Appraisal, Lead Based Paint
- Disclosures/Reports: Flood Plain No, Lead Paint, See Seller's Disclosure, Septic Disclosure
- Property ID: 22-3-062-0-004-002100</content>
</result>

<result id="2">
<title>2246 Camp Mo Val Rd Union, MO 63084 | MLS 26072152</title>
<url>https://www.drgstl.com/property-search/detail/238/26072152/2246-camp-mo-val-rd-union-mo-63084/</url>
<content># 2246 Camp Mo Val Rd Union, MO 63084 

 Manufactured Home Property Type 

 2 Beds 

 2 Baths 

 1,119 Sq. Ft. 

 1998 Year Built 

 Franklin County

...

Escape to the peace and privacy of country living on 7.9 acres! Surrounded by nature, this 2-bedroom, 2-bathroom manufactured home offers a wonderful opportunity to enjoy the outdoors while making the space your own. Inside, you'll find an updated kitchen, convenient main-floor laundry, and a comfortable, functional layout. The unfinished walkout basement provides plenty of additional space, complete with built-in storage. One of the highlights of this property is the outdoor living space! Enjoy your morning coffee, entertain guests, or simply unwind on any of the three decks attached to the home, all while taking in the peaceful wooded surroundings. Spend your days exploring the acreage, enjoying the pond, or making use of the spacious 24x40 outbuilding, perfect for storing equipment, working on projects, or pursuing your hobbies. There's plenty of room to roam, relax, and enjoy everything country living has to offer.

...

MLS # 26072152 Monthly HOA N/A On Site 1 Day Last Updated 11/13/2026

...

Address 2246 Camp Mo Val Rd, Union, MO 63084 Area Union R-11 County Franklin City Union Municipality None Subdivision Camp Mo-Val Acres Zip Code 63084

...

### Architecture 

 Bedrooms 2 Bathrooms 2 Year Built 1998 Style Ranch Construction Materials Concrete, Vinyl Siding Basement 8 ft + Pour, Walk-Out Access

...

### Property Features 

 Lot Size 7.9 Acres 

 Lot Features Irregular Lot, Pond on Lot, Wooded 

 Property Attached No 

 Utilities Propane, Propane Owned 

 Sewer Septic Tank 

 Water Well 

 Electric 220 Volts</content>
</result>

<result id="3">
<title>2246  Camp Mo Val Road , Union, MO | MLS# 26072152 - Focus Realty Group, LLC</title>
<url>https://focusrg.com/mo-real-estate/union/2246-camp-mo-val-road-mls-26072152</url>
<content>## Single Family for Sale: 2246 Camp Mo Val Road, Union, MO 63084 

2 beds 2 full baths 1,119 sqft $300,000

$300,000

2 beds 2 full baths 1,119 sqft $300,000

Price:

$300,000

Type Single Family

Style 1 Story

Beds 2

Baths 2 full baths

Total Living Area 1,119 sqft

Square Footage 1,119 sqft

Lot Size 7.90 acres

Year Built 1998

Taxes Paid $1,124

City Union County Franklin School District Union R-XI Subdivision Camp Mo-Val Acres

MLS 26072152 Status Active DOM 1 days

Escape to the peace and privacy of country living on 7.9 acres! Surrounded by nature, this 2-bedroom, 2-bathroom modular home offers a wonderful opportunity to enjoy the outdoors while making the space your own. Inside, you'll find an updated kitchen, convenient main-floor laundry, and a comfortable, functional layout. The unfinished walkout basement provides plenty of additional space, complete with built-in storage. One of the highlights of this property is the outdoor living space! Enjoy your morning coffee, entertain guests, or simply unwind on any of the three decks attached to the home, all while taking in the peaceful wooded surroundings. Spend your days exploring the acreage, enjoying the pond, or making use of the spacious 24x40 outbuilding, perfect for storing equipment, working on projects, or pursuing your hobbies. There's plenty of room to roam, relax, and enjoy everything country living has to offer. If you've been looking for privacy, acreage, and a place to truly make your own, this property is worth a look!

## Room Features

Basement Description Unfinished, 8 ft + Pour, Walk-Out Access

## Lot & Building Features

Appliances Range, Refrigerator

Architecture Ranch

Construction Concrete, Vinyl Siding

Cooling Central Air

Heating Wood, Propane

Sewer Septic Tank

Tax Year 2026

Taxes Paid $1,124

Water Well

...

Listing Last updated 11/21/2026 8:17 PM CST.</content>
</result>

<result id="4">
<title>2246 Camp Mo Val Road, Union, MO 63084 | MLS 26072152 | Listing Information | Real Estate Website</title>
<url>https://www.rdeskwebsite.com/homes-for-sale/2246-Camp-Mo-Val-Road-Union-MO-63084-442158393</url>
<content>New FOR SALE $300,000 

# 2246 Camp Mo Val Road Union, MO 63084 

 Single Family Residential

 2 Beds 

 2 Baths 

 1,119 Sq. Ft. 

 7.9 Acre Lot

...

#### Description for 2246 Camp Mo Val Road Union, MO 63084 

Escape to the peace and privacy of country living on 7.9 acres! Surrounded by nature, this 2-bedroom, 2-bathroom modular home offers a wonderful opportunity to enjoy the outdoors while making the space your own. Inside, you'll find an updated kitchen, convenient main-floor laundry, and a comfortable, functional layout. The unfinished walkout basement provides plenty of additional space, complete with built-in storage. One of the highlights of this property is the outdoor living space! Enjoy your morning coffee, entertain guests, or simply unwind on any of the three decks attached to the home, all while taking in the peaceful wooded surroundings. Spend your days exploring the acreage, enjoying the pond, or making use of the spacious 24x40 outbuilding, perfect for storing equipment, working on projects, or pursuing your hobbies. There's plenty of room to roam, relax, and enjoy everything country living has to offer. If you've been looking for privacy, acreage, and a place to truly make your own, this property is worth a look!

#### Property Details 

 MLS# 26072152 Property Type Single Family, Ranch Bedrooms 2 County Franklin Bathrooms 2 Full Year Built 1998 

 Lot Size 7.9 Acres 

 Water Private Water, Well Construction Concrete, Vinyl Siding Sewer Septic Tank 

 Square Feet 1,119 sq. ft 

 Total Rooms 6 Garage Yes Development Camp Mo-Val Acres Finished Area 1,119 Sq. Ft. (approx) Other Utilities Propane

...

: Propane, Wood. .

Basement
: Unfinished, Walk-Out Access</content>
</result>

<result id="5">
<title>2246  Camp Mo Val Road , Union, MO | MLS# 26072152 - Regal Realty Solutions</title>
<url>https://regal.rewsllc.com/mo-real-estate/union/2246-camp-mo-val-road-mls-26072152</url>
<content>## Single Family for Sale: 2246 Camp Mo Val Road, Union, MO 63084 

2 beds 2 full baths 1,119 sqft $300,000

$300,000

 2246 Camp Mo Val Road, Union, MO 63084 

2 beds 2 full baths 1,119 sqft $300,000

Price:

$300,000

Type Single Family

Style 1 Story

Beds 2

Baths 2 full baths

Total Living Area 1,119 sqft

Square Footage 1,119 sqft

Lot Size 7.90 acres

Year Built 1998

Taxes Paid $1,124

City Union County Franklin School District Union R-XI Subdivision Camp Mo-Val Acres

MLS 26072152 Status Active DOM 1 days

Escape to the peace and privacy of country living on 7.9 acres! Surrounded by nature, this 2-bedroom, 2-bathroom modular home offers a wonderful opportunity to enjoy the outdoors while making the space your own. Inside, you'll find an updated kitchen, convenient main-floor laundry, and a comfortable, functional layout. The unfinished walkout basement provides plenty of additional space, complete with built-in storage. One of the highlights of this property is the outdoor living space! Enjoy your morning coffee, entertain guests, or simply unwind on any of the three decks attached to the home, all while taking in the peaceful wooded surroundings. Spend your days exploring the acreage, enjoying the pond, or making use of the spacious 24x40 outbuilding, perfect for storing equipment, working on projects, or pursuing your hobbies. There's plenty of room to roam, relax, and enjoy everything country living has to offer. If you've been looking for privacy, acreage, and a place to truly make your own, this property is worth a look!

## Room Features

Basement Description Unfinished, 8 ft + Pour, Walk-Out Access

## Lot & Building Features

Appliances Range, Refrigerator

Architecture Ranch

Construction Concrete, Vinyl Siding

Cooling Central Air

Heating Wood, Propane

Sewer Septic Tank

Tax Year 2026

Taxes Paid $1,124</content>
</result>
---


### Turn 98 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Distance between Williamstown, KY and Florence, KY](https://www.distance-cities.com/distance-williamstown-ky-to-florence-ky)
2. [Stopping points from Williamstown, KY to Cincinnati, OH](https://www.travelmath.com/stopping-points/from/Williamstown,+KY/to/Cincinnati,+OH)
3. [Distance from Williamstown, KY to Georgetown, KY  - MapSof.net](https://www.mapsof.net/distance/williamstown-ky-to-georgetown-harlan-county)
4. [How far is Florence (Kentucky) from Cincinnati](https://www.trippy.com/distance/Cincinnati-to-Florence-KY)
5. [How far is Cincinnati from Williamstown (Kentucky)](https://www.trippy.com/distance/Williamstown-KY-to-Cincinnati)

Synthesis:
Williamstown, KY to Florence, KY is about 28–30 minutes by car via I-75. [1][2][3] Florence to Cincinnati is about 27–28 minutes. [4][2] So the total nonstop drive from Williamstown to Cincinnati is roughly 55–58 minutes. [5][2]

Highlights:
<result id="1">
<title>Distance between Williamstown, KY and Florence, KY</title>
<url>https://www.distance-cities.com/distance-williamstown-ky-to-florence-ky</url>
<content>Distance between Williamstown, KY and Florence, KY

# Distance from Williamstown, KY to Florence, KY

## Distance

29 mi

## Time

 28 minutes

## Gas Cost

$3 - $6

There are 25.19 miles from Williamstown to Florence in north direction and 29 miles (45.90 kilometers) by car, following the I-75 route.

Williamstown and Florence are 28 minutes far apart, if you drive non-stop.

This is the fastest route from Williamstown, KY to Florence, KY. The halfway point is Crittenden, KY.

Williamstown, KY and Florence, KY are in the same time zone (EST).</content>
</result>

<result id="2">
<title>Stopping points from Williamstown, KY to Cincinnati, OH</title>
<url>https://www.travelmath.com/stopping-points/from/Williamstown,+KY/to/Cincinnati,+OH</url>
<content># Stopping points from Williamstown, Kentucky to Cincinnati, Ohio:

- Start from Williamstown, Kentucky
- 30 minutes to Florence, Kentucky after driving about 30 miles / 50 km
- 27 minutes to Cincinnati, Ohio after driving about 20 miles / 30 km

Your total trip with all stops is around 50 miles / 80 km, taking roughly 57 minutes for the whole trip. If you want to see every small town along the way, you can get a full list of cities between Williamstown, KY and Cincinnati, OH.

## Stopping points from Williamstown, KY to Cincinnati, OH

Start from Williamstown, Kentucky.

Florence, Kentucky is stopping point #1 after driving about 30 miles (50 km) or 30 minutes.

Finally, Cincinnati, Ohio is your destination after driving about 20 miles (30 km) or 27 minutes. Your total trip with all stops is around 50 miles or 80 km, taking roughly 57 minutes for the whole trip.</content>
</result>

<result id="3">
<title>Distance from Williamstown, KY to Georgetown, KY  - MapSof.net</title>
<url>https://www.mapsof.net/distance/williamstown-ky-to-georgetown-harlan-county</url>
<content>30.4 mi (49 km)

00h 30m drive

Florence, KY

28.5 mi (46 km)

00h 28m drive
...
How did we calculate? Place names are translated into coordinates. The Haversine formula calculates straight-line distance; driving distance uses road network data.</content>
</result>

<result id="4">
<title>How far is Florence (Kentucky) from Cincinnati</title>
<url>https://www.trippy.com/distance/Cincinnati-to-Florence-KY</url>
<content>## Driving non-stop from Cincinnati to Florence (Kentucky)

How far is Florence (Kentucky) from Cincinnati? Here's the quick answer if you make this quick drive without any stops. Of course, traffic is going to make a big difference so make sure you check that before leaving.

Nonstop drive: 19 miles or 31 km

Driving time: 28 minutes

Even on a short drive, it might be more interesting to stop along the way and explore the local area. You can scroll down to see the calculation if you drive with stops.

...

## Cincinnati to Florence (Kentucky) road trip

...

Road trip: 1 day of driving

With the full itinerary planned out, we can estimate your total travel time for this trip.

Travel time: 26 minutes on the road

Itinerary

Start in Cincinnati.

 Drive for about 10 minutes, then stop at Walt's Hitching Post and stay for about 1 hour. Next, drive for another 10 minutes then stop in Erlanger and stay for 1 hour. Finally, drive for about 6 minutes and arrive in Florence (Kentucky).</content>
</result>

<result id="5">
<title>How far is Cincinnati from Williamstown (Kentucky)</title>
<url>https://www.trippy.com/distance/Williamstown-KY-to-Cincinnati</url>
<content>## Driving non-stop from Williamstown (Kentucky) to Cincinnati

How far is Cincinnati from Williamstown (Kentucky)? Here's the quick answer if you make this quick drive without any stops. Of course, traffic is going to make a big difference so make sure you check that before leaving.

Nonstop drive: 46 miles or 74 km

Driving time: 52 minutes

Even on a short drive, it might be more interesting to stop along the way and explore the local area. You can scroll down to see the calculation if you drive with stops.

...

## Williamstown (Kentucky) to Cincinnati road trip

...

Road trip: 1 day of driving

With the full itinerary planned out, we can estimate your total travel time for this trip.

Travel time: 1.5 hours on the road

Itinerary

Start in Williamstown (Kentucky).

 Drive for about 16 minutes, then stop at Northern Kentucky RV Park and stay for about 1 hour. Next, drive for another 17 minutes then stop at Feeders Supply and stay for 1 hour. Drive for 10 minutes then stop in Richwood and stay for 1 hour. Drive for 13 minutes then stop in Florence (Kentucky) and stay for 1 hour. Drive for 12 minutes then stop in Fort Mitchell and stay for 1 hour. Drive for 10 minutes then stop at Moerlein Lager House and stay for 1 hour. Finally, drive for about 5 minutes and arrive in Cincinnati.</content>
</result>
---


### Turn 99 (Function)
[tool_response]
# Content from https://www.coldwellbankerhomes.com/ohio/5075-state-route-250-nw/pid_67959043/

Page image: https://m.cbhomes.com/p/675/5131470/404aF393505D4b0/original.webp

5075 State Route 250 NW, Beach City, OH 44608 - MLS 5131470 - Coldwell Banker

# 5075 State Route 250 NW Beach City, OH 44608

 

 $256,000 

- Sold
- Closed
- Single Family
- 3 Beds
- 2 Full Baths
- 1,352 Sq. Ft.
- 1.01 Acres
- 2 Car Garage

 

1/1

A Beautiful well maintained 3- Bedroom 2- Bathroom Ranch Style Home on 1.01 Acres with a Spacious Backyard complete with a Patio and a shed for extra storage. 2- Car Attached Garage, Full Basement with ample space, offering excellent potential for finishing, providing extra living / recreational area. Conveniently Located just outside Strasburg, 15 minutes from Massillon, 15 minutes to New Philadelphia and 25 minutes to Canton. If your looking for a country type setting but want to stay close to the city this might be the home you're looking for.

## Full Property Details for 5075 State Route 250 NW

### General

- Sold For: $256,000
- Taxes: $2,006 (2024)
- Status: Closed
- Type: Single Family
- Source: 505
- MLS ID: 5131470
- Added to Site: 404 day(s) ago

### Interior

- Number of Rooms: 6
- Fireplace: Yes
- Number of Fireplaces: 2
- Fireplace(s): Dining Room, Family Room
- Appliances: Dryer, Dishwasher, Humidifier, Microwave, Range, Refrigerator, Washer

### Rooms

#### Bathrooms

- Total Bathrooms: 2
- Full Bathrooms: 2
- Main Floor Baths: 2

#### Bedrooms

- Total Bedrooms: 3
- Bedrooms Main: 3

#### Other Rooms

- Laundry: Lower Level

### Exterior

- Porch/Patio/Deck: Patio

### Parking

- Garage: Yes
- Attached garage: Yes
- Garage Spaces: 2
- Parking Features: Attached, Garage

### Location

- County: Tuscarawas
- Township: Franklin Twp
- Driving Directions: St. RT. 250 through Strasburg go straight on St. Rt. 21 or from St. Rt. 250 East turn left on St. Rt. 21 N. to Diane Dr. left.

### School Information

- Elem School District: Strasburg-Franklin L - 7907
- Midd School District: Strasburg-Franklin L - 7907
- High School District: Strasburg-Franklin L - 7907

### Heating & Cooling

- Central air: Yes
- Air Conditioning: Yes
- Cooling Type: Central Air
- Heating Type: Forced Air, Propane

### Utilities

- Sewer: Septic Tank
- Water: Well
- Well: Yes

### Structural Information

- Architectural Style: Modular/Prefab, Ranch
- Construction: Vinyl Siding
- Basement: Yes
- Basement Desc.: Full
- Roof: Asphalt, Fiberglass
- Stories/Levels: 1
- Square Feet: 1,352
- Living Area: 1,352 Sq. Ft.
- Finished Above Grnd: 1,352 Sq. Ft.
- Year Built: 1999
- Year Built Source: Public Records

### Additional Structures

- Other Structures: Outbuilding, Storage

### Lot Features

- Lot Size (Acres): 1.01
- Lot Size: 1.01
- Lot Size Source: Assessor
- Lot Features: Back Yard, Flat, Level

### Financial Considerations

- Tax Amount: $2,006.1
- Tax Year: 2024

### Disclosures and Reports

- Legal Description: 3 10 1 PR 21-22 1.013A (.184A PRIVATE DRIVE)
- Property ID: 1901576012

Listed by Kaufman Realty & Auction, LLC., Aaron D Yoder Sold by Coldwell Banker Realty, Maria S Dallacheisa

### Listing agent

Meet the Listing agent

— 5075 State Route 250 NW —

- Aaron D Yoder

Kaufman Realty & Auction, LLC.

aaron.yoder@kaufmanrealty.com 330-204-4114

## Price & Sales History for 5075 State Route 250 NW 

Date Details Price Change Source

8/04/2025 Sold $256,000 — MLS

Disclaimer: Historical sales information is derived from public records provided by the county offices. Information is not guaranteed and should be independently verified.

Listed by Kaufman Realty & Auction, LLC., Aaron D Yoder Sold by Coldwell Banker Realty, Maria S Dallacheisa

### Turn 100 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [459 Santa Fe Trail Oakland, MD](https://mdmountainsidehomes.com/listing/MDGA2012948/459-santa-fe-trail-oakland-md-21550/)
2. [1500 Sq ft home on 2.24 acre lot | Trigg County | Cerulean, KY](https://www.bolingerrealestate.com/property/1500-sq-ft-home-on-2-24-acre-lot-trigg-kentucky/116462)
3. [1308 Wrangler Way, Durango, CO 81303 | MLS# 829185 | Redfin](https://www.redfin.com/CO/Durango/1308-Wrangler-Way-81303/home/161381200)
4. [230 Cottage Lane, Kila, MT 59920 - MLS# 30077588 - Coldwell Banker](https://www.coldwellbanker.com/mt/kila/230-cottage-ln/lid-P00800000HGTCABiBS6528RJZQl4UiTs9wDjZdLJ)
5. [200 Cottage Lane, Kila, MT 59920 - MLS# 30077579 - Coldwell Banker](https://www.coldwellbanker.com/mt/kila/200-cottage-ln/lid-P00800000HGQupomFJOlS7WDmcacWVcls5sdmuaa)

Synthesis:
The best match is 459 Santa Fe Trail, Oakland, MD: a $299,000 three-bedroom, two-bath modular/prefab home with an unfinished basement on 0.5 acre, but it needs work and is sold as-is [1]. For acreage, the Kentucky modular home is $149,900 on 2.24 acres, but it has a crawl space rather than a basement [2]. No result clearly meets all criteria: state-certified, non-doublewide modular, basement, and 1–5 acres within $150,000–$299,000.

Highlights:
<result id="1">
<title>459 Santa Fe Trail Oakland, MD</title>
<url>https://mdmountainsidehomes.com/listing/MDGA2012948/459-santa-fe-trail-oakland-md-21550/</url>
<content># 459 Santa Fe Trail Oakland, MD 21550 Price: $299,000

- Price:$299,000
- Est. Mortgage of $/month
- 34 Days on Market

- $299,000 List Price
- 3 Bedrooms
- 2 Bathrooms
- 0.5 Acreage
- 1,344 Square Feet

Listed by Kelsey Lynn Meyers of Railey Realty,Inc.

### Hi there! How can we help you?

Contact us using the form below or give us a call.

Set at the end of a cul-de-sac in the conveniently located Roman Nose Spa community, this three-bedroom, two-bath prefab has a private, wooded setting and seasonal views of Deep Creek Lake! With no through traffic and close to the lake, Wisp Resort, restaurants, recreation, and other amenities, it offers potential as a primary residence, weekend getaway, or vacation rental. All three bedrooms are on the main level. The primary bedroom has its own bath with a jetted tub and walk-in shower, while the other two bedrooms share a second full bath. The home also features an open living area, a large kitchen with skylights, a breakfast area, and a separate dining area. The unfinished basement is currently accessed from outside. There is space to add a staircase from the main level, and the basement could be finished for additional living space. The home needs work and is being sold as-is. The annual road maintenance fee is $300 and covers snow plowing and other maintenance.

### Property Details

#### Basic Information

- MLS Number: MDGA2012948
- MLS Status: Active
- Lot Description: No Thru Street, Mountainous, Private, Premium, Trees/Wooded, Year Round Access, Other
- Acreage: 0.5
- Latitude: 39.52321
- Longitude: -79.33971

#### Building

- Property Style: Modular/Pre-Fabricated
- Square Feet: 1,344
- Year Built: 1996
- Zoning: R
- Stories: 2
- Roof: Architectural Shingle
- Foundation: Block

#### Location

- Town: Oakland
- State: MD
- Zip: 21550

#### Finance

- Taxes: $1,538
- Tax Year: 2026

...

#### Basement

- Basement: Side Entrance, Outside Entrance, Space For Rooms</content>
</result>

<result id="2">
<title>1500 Sq ft home on 2.24 acre lot | Trigg County | Cerulean, KY</title>
<url>https://www.bolingerrealestate.com/property/1500-sq-ft-home-on-2-24-acre-lot-trigg-kentucky/116462</url>
<content># 1500 Sq ft home on 2.24 acre lot

$149,900

 New Listing 

 

 

 

Contact Agent

 Text Call ((270) 498-6964) Email 

## Property Details

 ID: 116462 Status: New Listing Price: $149,900 Acres: 2.24 Type: Residential Property 

 Address: 12680 Rascoe Rd City, State: Cerulean, Kentucky County: Trigg Zip Code: 42215 Lat/Long: 36.962446, -87.614634 

 Presented By: Lewis Stoll Phone: (270) 498-6964 Email: Click to Contact 

## Description

Welcome home to peaceful country living! Situated on a spacious 2.24-acre lot in a quiet farming community, this approximately 1,500 sq. ft. modular home offers the space and setting you've been looking for.

The home features 3 bedrooms and 2 full bathrooms and is situated on a permanent block foundation. With over two acres, there's plenty of room to enjoy the outdoors, create a garden, add a workshop or storage building, or simply relax and take in the surrounding countryside.

Set among the open fields and farmland of a rural community, this property offers a slower pace and a peaceful atmosphere away from the noise and congestion of town. Whether you're enjoying your morning coffee, watching the seasons change across the surrounding farmland, or spending an evening outdoors, this is the kind of setting that makes country living special.

The property is accessed by a shared driveway and combines comfortable living with room to spread out. If you've been searching for an affordable country home with acreage, privacy, and a relaxed rural setting, this 3-bedroom, 2-bath home deserves a closer look.

Showing Instructions: 

Contact the listing agent for lock box information.

### Home Details

 Sq Ft: 1500 

 Beds: 3 

 Full Baths: 2 

 Year Built: 2006 

 Stories: 1 

 Architecture Style: Ranch 

 Foundation: Block 

 Exterior Materials: Vinyl Siding 

 Roof: Asphalt, Shingle 

 Basement: Crawl Space 

 Appliances: Electric Range 

 Flooring: Carpet, Laminate 

 Water Source: Public 

 Cooling: Central Air 

 Heating: Electric 

### Additional Info

 School District: Christian County 

 Utilities: Electricity Connected, Water Connected 

 Road Type: Gravel 

 Road Frontage: County Road 

 Current Use: Residential 

### Financial

 Parcel ID: 046-00-00-016.04</content>
</result>

<result id="3">
<title>1308 Wrangler Way, Durango, CO 81303 | MLS# 829185 | Redfin</title>
<url>https://www.redfin.com/CO/Durango/1308-Wrangler-Way-81303/home/161381200</url>
<content>1308 Wrangler Way, Durango, CO 81303 | MLS# 829185 | Redfin

For sale

$299,000

Land

3.79

acres (lot)

# 1308 Wrangler Way, Durango, CO 81303

## About this home 

You can build on RIVERFRONT Lot 14 and have an open sloping parcel that has the Florida River running through the Northwest corner. There is a possible shared access driveway already in place. Many estate homes have set the character of this established community to be one of the area's most exciting and progressive neighborhoods. The acreage has underground electrical power, and central water to the boundary. Just a few minutes from the LaPlata County airport and 8 miles to the Three Springs and Town Center services and stores. Ask broker for plans available to consider options designed specially for each parcel. Owner can choose their own contractor and many designs will be considered by the architectural control committee. All parcels have a central water, and homes require fire sprinkler system, plus there are fire hydrants spread through the subdivision for your safety and to keep insurance costs in line. The minimum square foot home size has been revised to be 2,000 sq ft. subject to architectural review approval. Each parcel comes with a designated building envelope, underground utilities (including electrical power and central water tap). Homeowner's Association fee is only $90 per month. Just minutes from LaPlata County Airport, served by Durango Schools, River Valley Estates is less than 8 miles to the Three Springs and Town Center stores and services, "R. V. E. " is a great place to live. Call for details - you won't want to miss this opportunity! 

Vacant land Property Type

3.79 acres Lot Size

$78,892 Price/Acres

Listed by Michael Kaiser • Keller Williams Realty Southwest Associates, LLC 

Listed by Scott Kurlander • Keller Williams Realty Southwest Associates, LLC 

Contact: C: 970-903-2528

Listing updated: Sep 1, 2026 at 08:58am

Redfin checked: 2 minutes ago

...

Home price $299,000

...

## Property details

...

- Level topography
- Access

...

- County road frontage with dirt and paved road surfaces
- Land currently used for residential purposes

- Home design
- Single-family residential zoning

- Construction
- Located on a 3.787-acre parcel

- Utilities
- Septic tank for sewer

- HOA & community
- Part of River Valley Estates Homeowners Association

...

Date Event Price

cren #829185

Aug 31, 2026 Price Changed $299,000

...

## Public record

Beds

—

Baths

Stories

Lot width

Lot depth

—

Lot size

3.79 Acres

Year renovated

—

Finished Sq. Ft.

Unfinished Sq. Ft.

Total Sq. Ft.

Year built

Style

Other

County

La Plata County

APN

R427604

Parking Spaces

—

Basement

Accessible

HOA Dues

Garage

...

Last updated by owner on Aug 7, 2026.</content>
</result>

<result id="4">
<title>230 Cottage Lane, Kila, MT 59920 - MLS# 30077588 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/mt/kila/230-cottage-ln/lid-P00800000HGTCABiBS6528RJZQl4UiTs9wDjZdLJ</url>
<content>230 Cottage Lane, Kila, MT 59920 - MLS# 30077588 - Coldwell Banker

 Local Realty Service Provided By: Coldwell Banker Mountainside Realty

See 13 photos

230 Cottage Lane, 

Kila, MT 59920

# $299,000

Bed

Bath

Sq Ft

# 2.10

Acres (Lot)

# Land

Active

Listed by

Melinda Morton

Silvercreek Realty Group LLC. - Mt

406-479-7770

Last updated:

November 17, 2026, 03:15 PM

MLS#

Source:

MT NMAR

# About This Land

230 Cottage Lane

Beautiful 2 Acre Lot with Well and Septic— Owner financing potential for a qualified buyer, terms are negotiable. Contact me for more info. NO HOA and light covenants allow flexibility, including manufactured and modular homes - Ready to Build Before Winter! Enjoy the privacy and serenity from this wooded, level, build ready parcel. The property is improved with an 23 GPM well, installed septic system, and easy year round access. Power is at the lot. Located just off Hwy 2 W, the lot offers quick travel in both directions and is only a 10 minute drive to Kalispell for shopping, dining, and services. Cottage Lane is county maintained and plowed, ensuring reliable winter access. Families will appreciate the convenience of Kila School (K–8) within walking distance. This is an ideal opportunity to start building your Montana home with utilities already in place and views that are hard to beat. Note: Well pump will need to be installed by buyer. The adjacent 2 acre lot is also for sale for $299,000 with well and septic installed.

# Land Facts</content>
</result>

<result id="5">
<title>200 Cottage Lane, Kila, MT 59920 - MLS# 30077579 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/mt/kila/200-cottage-ln/lid-P00800000HGQupomFJOlS7WDmcacWVcls5sdmuaa</url>
<content>200 Cottage Lane, Kila, MT 59920 - MLS# 30077579 - Coldwell Banker

 Local Realty Service Provided By: Coldwell Banker Mountainside Realty

See 23 photos

200 Cottage Lane, 

Kila, MT 59920

# $299,000

Bed

Bath

Sq Ft

# 2.08

Acres (Lot)

# Land

Active

Listed by

Melinda Morton

Silvercreek Realty Group LLC. - Mt

406-479-7770

Last updated:

November 23, 2026, 03:31 PM

MLS#

30077579

Source:

MT NMAR

# About This Land

200 Cottage Lane

Beautiful 2 Acre View Lot with Well and Septic— Owner financing potential for a qualified buyer, terms are negotiable. Contact me for more info. NO HOA and light covenants allow flexibility, including manufactured and modular homes - Ready to Build Before Winter! Enjoy sweeping views of Glacier National Park and the surrounding mountain ranges from this level, build ready parcel. The property is improved with an 18 GPM well, installed Septic system, and easy year round access. Power is at the lot. Located just off Hwy 2 W, the lot offers quick travel in both directions and is only a 10 minute drive to Kalispell for shopping, dining, and services. Cottage Lane is county maintained and plowed, ensuring reliable winter access. Families will appreciate the convenience of Kila School (PK–8) within walking distance. This is an ideal opportunity to start building your Montana home with utilities already in place and views that are hard to beat. Note: Well pump will need to be installed by buyer. The adjacent 2 acre lot is also for sale for $299,000 with well and septic installed.</content>
</result>
---


### Turn 101 (Assistant)
[tool_request: Write]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\modular-basement-listings.canvas.tsx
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

export default function ModularBasementListings() {
  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>Already-built modular + basement</H1>
        <Text tone="secondary">
          Live search 23 Nov 2026, night ET. Same house locks: more than 1
          acre, utility power, septic or city sewer, no HOA, cash under about
          $300k, inside 30 minutes of a metro of about 100,000, US except
          Alaska and Texas. The house has to be a modular already set on a
          basement, not a HUD manufactured home and not a vacant lot package.
        </Text>
      </Stack>

      <Grid columns={3} gap={12}>
        <Stat value="0" label="Active pages that clear every lock" />
        <Stat value="1" label="Sold comps that did clear the locks" />
        <Stat value="1" label="Active true modular held only by the clock" />
      </Grid>

      <Callout tone="warning" title="This stack is rare under $300k near a 100k metro">
        MLS often prints “modular” on HUD double-wides. Those stay off. True
        modular plus a basement plus more than an acre usually prices over
        the cash ceiling, or it sits past 30 minutes of a large city.
      </Callout>

      <Stack gap={8}>
        <H2>Recently dropped, and it did fit</H2>
        <Text>
          This is the page that already existed as a modular ranch on a
          basement, on more than an acre, with septic, and inside the Canton
          clock. It sold in August 2025.
        </Text>
        <Table
          headers={["Listing", "Sold", "Acres", "Basement", "Clock"]}
          columnAlign={["left", "right", "right", "left", "left"]}
          rowTone={["info"]}
          rows={[
            [
              <Link href="https://www.coldwellbankerhomes.com/ohio/5075-state-route-250-nw/pid_67959043/">
                5075 State Route 250 NW, Beach City OH
              </Link>,
              "$256,000",
              "1.01",
              "Full, laundry in the lower level. 1999 modular/prefab ranch, 1,352 sq ft.",
              "Sold 4 Aug 2025. Septic and well. About 25 minutes to Canton.",
            ],
          ]}
        />
        <Text tone="tertiary">
          Source: MLS Now 5131470, Coldwell Banker closed file. Land.com still
          shows Active from a June 2025 scrape; the broker page is Closed.
        </Text>
      </Stack>

      <Divider />

      <Stack gap={8}>
        <H2>On the market, missing one lock</H2>
        <Table
          headers={["Listing", "Ask", "Why it is not on the board"]}
          columnAlign={["left", "right", "left"]}
          rows={[
            [
              <Link href="https://www.yorkhomes.net/homes/87-Denholm-Road/MIFFLINTOWN/PA/17059/183517495/">
                87 Denholm Rd, Mifflintown PA
              </Link>,
              "$175,000",
              "The listing says modular, not a double-wide. Full basement, 1.36 acres, septic, 200-amp. Harrisburg is about 50 minutes. Clock fails.",
            ],
            [
              <Link href="https://www.coldwellbankerhomes.com/ky/williamstown/1565-simpson-ridge-rd/pid_74849284/">
                1565 Simpson Ridge Rd, Williamstown KY
              </Link>,
              "$250,000",
              "Remarks say modular on a walkout basement, 10.11 acres, septic, listed 20 Nov 2026. Howard Hanna codes it Manufactured Housing. Florence is about 28 minutes; Cincinnati is about 52. Treat as HUD until a title or HUD label is checked.",
            ],
            [
              <Link href="https://www.coldwellbankerhomes.com/mo/union/2246-camp-mo-val-rd/pid_74755759/">
                2246 Camp Mo-Val Rd, Union MO
              </Link>,
              "$300,000",
              "Remarks say modular; other MLS pages say manufactured. Unfinished walkout, 8-ft pour, 7.9 acres, septic. Coming Soon / Active. St. Louis is 45–54 minutes.",
            ],
          ]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>Also dropped, clock or type failed</H2>
        <Table
          headers={["Listing", "Close", "Why it is only a note"]}
          columnAlign={["left", "left", "left"]}
          rows={[
            [
              <Link href="https://www.tudorsquare.com/real-estate/17724-boone-robinson-road-patriot-in-47038/208528/205793434">
                17724 Boone Robinson Rd, Patriot IN
              </Link>,
              "Sold 26 Oct 2026 · $240,000",
              "2011 modular, full unfinished walkout, 2.5 acres, no HOA. Switzerland County is past 30 minutes of Cincinnati.",
            ],
            [
              <Link href="https://www.coldwellbankerhomes.com/me/norway/744-harrison-rd/pid_69723552/">
                744 Harrison Rd, Norway ME
              </Link>,
              "Sold 3 Apr 2026 · $370,000",
              "2021 modular ranch, unfinished walkout, 1.44 acres. Over the ~$300k ceiling. Lewiston-Auburn is the nearer metro and is still a stretch.",
            ],
            [
              <Link href="https://www.movoto.com/millersburg-ia/922-fillmore-st-millersburg-ia-52308/pid_j7vqoliqdh/">
                922 Fillmore St, Millersburg IA
              </Link>,
              "Sold 15 May 2026 · $200,000",
              "Builder named Modular, 1.81 acres, laundry in the basement. MLS type is Manufactured House. Iowa City is past 30 minutes.",
            ],
          ]}
        />
      </Stack>
    </Stack>
  );
}

[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- old_string: - 23 Nov 2026, ~9:08 PM ET: Asked whether a modular home can sit on a basement foundation.
- new_string: - 23 Nov 2026, night: Asked for already-built modular houses with a basement that still match the house locks, including recently dropped. No Active page cleared every lock. Closest sold fit: [5075 SR 250 NW, Beach City OH](https://www.coldwellbankerhomes.com/ohio/5075-state-route-250-nw/pid_67959043/), modular/prefab ranch, full basement, 1.01 ac, septic, sold 4 Aug 2025 for $256k, Canton about 25 min. Closest Active true modular: [87 Denholm Rd, Mifflintown PA](https://www.yorkhomes.net/homes/87-Denholm-Road/MIFFLINTOWN/PA/17059/183517495/), $175k, 1.36 ac, full basement, septic; Harrisburg about 50 min. Canvas: `canvases/modular-basement-listings.canvas.tsx`.
- 23 Nov 2026, ~9:08 PM ET: Asked whether a modular home can sit on a basement foundation.

### Turn 102 (Function)
[tool_response]
Wrote contents to C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\modular-basement-listings.canvas.tsx

Canvas TypeScript check: no errors.

### Turn 103 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md has been updated.

### Turn 104 (Assistant)
No Active listing opened tonight that is a **true modular already on a basement** and still hits every other lock. That stack is scarce under **~$300k** inside **30 minutes of a 100,000-person metro**. MLS also prints “modular” on a lot of HUD double-wides; those stay off.

Open [Already-built modular + basement](C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\modular-basement-listings.canvas.tsx) beside the chat.

**Recently sold, and it did fit**
- [5075 State Route 250 NW, Beach City OH](https://www.coldwellbankerhomes.com/ohio/5075-state-route-250-nw/pid_67959043/) — 1999 modular/prefab ranch, **full basement**, 1.01 acres, septic, well. Sold **4 Aug 2025** for **$256,000**. About 25 minutes to Canton.

**On the market, one lock short**
- [87 Denholm Rd, Mifflintown PA](https://www.yorkhomes.net/homes/87-Denholm-Road/MIFFLINTOWN/PA/17059/183517495/) — listing says **modular, not a double-wide**. Full basement, 1.36 acres, septic, 200-amp, **$175,000**. Harrisburg is about **50 minutes**.
- [1565 Simpson Ridge Rd, Williamstown KY](https://www.coldwellbankerhomes.com/ky/williamstown/1565-simpson-ridge-rd/pid_74849284/) — new 20 Nov, **$250,000**, 10.11 acres, walkout basement, septic. Remarks say modular; another feed codes it **manufactured**. Cincinnati is about **52 minutes**.
- [2246 Camp Mo-Val Rd, Union MO](https://www.coldwellbankerhomes.com/mo/union/2246-camp-mo-val-rd/pid_74755759/) — **$300,000**, 7.9 acres, unfinished walkout. Same modular vs manufactured split. St. Louis is **45–54 minutes**.

**Also closed, not a keep**
- [Patriot IN](https://www.tudorsquare.com/real-estate/17724-boone-robinson-road-patriot-in-47038/208528/205793434) sold **26 Oct 2026** at **$240k** (2011 modular, walkout, 2.5 acres) — past the Cincinnati clock.
- [Norway ME](https://www.coldwellbankerhomes.com/me/norway/744-harrison-rd/pid_69723552/) sold **Apr 2026** at **$370k** — over the ceiling.

The Beach City close is the proof this house can exist on the open market. It just is not sitting there tonight.

### Turn 105 (Human)
<timestamp>Monday, Nov 23, 2026, 9:25 PM (UTC-5)</timestamp>
<user_query>
Any homes available that are available with these parameters within 1 hour of 111 west jay street ozark mo?
</user_query>

### Turn 106 (Assistant)
I’ll search live for houses that match the current locks and sit inside a one-hour drive of 111 West Jay Street in Ozark.
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\house-on-the-lot-watch.md
- limit: 22
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find Active houses over 1 acre with basement under $300k near Ozark and Springfield MO.","search_term":"house for sale Ozark MO 2 acres basement under $300000 septic no HOA Active"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find similar houses in Nixa, Republic, Rogersville, and Springfield acreage.","search_term":"Nixa Republic Rogersville Springfield MO ranch basement 1.5 acres under $289000 for sale"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm the Ozark address and typical 60-minute drive ring.","search_term":"111 West Jay Street Ozark MO 65721"}
- namespace: cursor
- toolName: WebSearch

### Turn 107 (Function)
[tool_response]
# House already on the lot

Chat: land hunt, this thread. Say **refresh** to re-hit this board only. Do not refresh vacant land or the older house+RV board unless Brooks asks. Re-fetch primary pages the same day before recommending.

Last live check: **23 Nov 2026, evening ET**. Slack `#propertysearch`.

## Locked filters

- **Active or Contingent.** Drop Sold, Pending, Expired, Withdrawn, Under Contract.
    10|- A **site-built house or cabin** is already on the lot. Brooks would live in it. No mobile, manufactured, park model, or shop-only. **Low square footage is in**, including a tiny home on a foundation or crawl space.
- An RV hookup **does not have to exist**. Zoning must allow a hookup to be added for a guest or for Brooks’s RV. Short-term rental is optional.
- **More than 1 acre** (1.00 acre fails).
- **City/utility meter on the lot.** “At the road” or off-grid is a gap.
- Wastewater: **septic tank already in**, or the house **already on city sewer**. A holding tank stays, flagged. Perc-only is a gap.
- Water can wait.
- **No HOA / POA.**
- **Inside 30 minutes of a metro of about 100,000 or more** (locked 17 Nov 2026, 11:06 PM). Past that clock, drop it. Casper, Fort Payne, Harrison, Newport, and Winfield do not qualify on their own. Rank a **basement** higher. No basement can stay.
- Snow optional. Cash ceiling **~$300k**.
- **Map:** every US state except **Alaska** and **Texas**, equal weight.
    20|- Foreclosure / REO / auction still gets a scan when this board is refreshed. Same lot locks.

## On the board
... 44 lines not shown ...

### Turn 108 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [3500 State Route W | MLS #60334867 | RE/MAX Kansas-Missouri](https://www.remax-midstates.com/realestate/details/142892741/3500-state-route-w-ozark-mo-65721)
2. [2600 Tennessee Road, Ozark, MO 65721 | MLS #60337148 | Murney Associates REALTORS](https://www.murney.com/realestate/details/15006073/2600-tennessee-road-ozark-mo-65721)
3. [3003 W Sharon Drive, Ozark, MO 65721 | 4 Bed, 3 Bath | $660,000 | AREG](https://springfieldmohomesforsale.com/homes/3003-w-sharon-drive-ozark-mo-65721-60331655/)
4. [2489 Logan Ridge Road, Ozark, MO 65721 | 4 Bed, 3 Bath | $485,000 | AREG](https://springfieldmohomesforsale.com/homes/2489-logan-ridge-road-ozark-mo-65721-60322623/)
5. [1604 W Crossland Street, Ozark, MO 65721 | 3 Bed, 2 Bath | $100,000 | AREG](https://springfieldmohomesforsale.com/homes/1604-w-crossland-street-ozark-mo-65721-60335901/)

Synthesis:
No exact match appears in these results. The closest active option is 3500 State Route W: 2.5 acres, septic, no HOA, and $169,900, but it has no basement and is now pending [1]. The active homes with basements and septic/no HOA are priced above $300,000 [2][3][4].

Highlights:
<result id="1">
<title>3500 State Route W | MLS #60334867 | RE/MAX Kansas-Missouri</title>
<url>https://www.remax-midstates.com/realestate/details/142892741/3500-state-route-w-ozark-mo-65721</url>
<content>3500 State Route W | MLS #60334867 | RE/MAX Kansas-Missouri

Listing provided courtesy of Alpha Realty MO, LLC MLS# 60334867

$169,900

- 3 bd
- 2 ba
- 1,960 sqft
- 2.50 acres

3500 State Route W Ozark, MO 65721

Single Family

Pending 

- 34 days on site
- 325 views

Room to spread out, minutes from Ozark, at a price designed to move! Situated on 2.5 acres, this 3-bedroom, 2-bath home offers approximately 1,900 square feet of living space and the freedom to enjoy country living while staying close to town. Whether you're looking for space for outdoor projects, a garden, or simply a little more breathing room, this property offers plenty of possibilities. Priced to sell quick, it's a competitively chance to get acreage near Ozark. Schedule your showing and see this unique opportunity for yourself!

- Property Type

Residential
- Lot

2.50 acres

#### Association/HOA

- Association: No
- Home Owners/Condo Owners Association: None

...

#### Listing Information

- Foreclosure/Short Sale: No
- List Price/Fin SqFt: $86.68
- Will Sell: Cash: Yes
- Will Sell: Conventional: Yes
- Will Sell: FHA: Yes

...

- Propane Tank: No
- Property Sub Type: Mobile Home

...

#### Building Information

- Basement: No

...

#### Lot Information

- Lot Features: Wooded/Cleared Combo,Acreage,Level
- Lot Size Acres: 2.5
- Lot Size Area: 2.5
- Lot Size Square Feet: 108900.0
- Lot Size Units: Acres
- Road Surface Type: Street - Asphalt
- Water Source: Well - Shared

...

#### General Information

- Lake/River/Creek: None
- Other Structures: Storage Shed
- Road Frontage Type: State Highway
- Sewer: Septic Tank

...

## History

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 10/24/2026 Source: Southern Missouri MLS | Status Change | Pending | |
| 10/21/2026 Source: Southern Missouri MLS | Price Reduction | $169,900 -8.2% | |
| 9/25/2026 Source: Southern Missouri MLS | Added to Database | September 25, 2026 | |</content>
</result>

<result id="2">
<title>2600 Tennessee Road, Ozark, MO 65721 | MLS #60337148 | Murney Associates REALTORS</title>
<url>https://www.murney.com/realestate/details/15006073/2600-tennessee-road-ozark-mo-65721</url>
<content># 2600 Tennessee Road Ozark, MO 65721

- 4 bd
- 3 ba
- 2,391 sqft
- 6.30 acres

$415,000

- MLS#60337148
- Active

Opportunity awaits on approximately 6.3 acres in Ozark! This 4-bedroom, 3 bath home offers a peaceful country setting with room to spread out. Features include a walkout basement, storm shelter, former above-ground pool area suitable for considering a new pool, dog pen or run, and plenty of outdoor space for gardening and recreation. The home needs some repairs and updating, presenting an opportunity for buyers or investors ready to make it their own. Enjoy the privacy and space of country living while remaining convenient to Ozark, Nixa, Springfield and surrounding amenities. Bring your vision and ideas and discover the potential this property truly has to offer!

- Map
- Search Area
- Flyer

##### Association/HOA

- Association: No
- Home Owners/Condo Owners Association: None

...

##### Listing Information

- Foreclosure/Short Sale: No
- List Price/Fin SqFt: $173.57
- Will Sell: Cash: Yes
- Will Sell: Conventional: Yes
- Will Sell: FHA: Yes

...

- Propane Tank: No
- Propane Tank Ownership: Leased

...

##### Building Information

- Basement: Yes
- Basement: Full: Yes
- Basement Type: Finished: Yes
- Basement Type: Walk-Out Access: Yes

...

##### Lot Information

...

- Lot Features: Horses Allowed: Yes
- Lot Size Acres: 6.3
- Lot Size Area: 6.3
- Lot Size Square Feet: 274428.0
- Lot Size Units: Acres

...

- Road Frontage Type: County Road
- Sewer: Septic Tank</content>
</result>

<result id="3">
<title>3003 W Sharon Drive, Ozark, MO 65721 | 4 Bed, 3 Bath | $660,000 | AREG</title>
<url>https://springfieldmohomesforsale.com/homes/3003-w-sharon-drive-ozark-mo-65721-60331655/</url>
<content>3003 W Sharon Drive, Ozark, MO 65721 | 4 Bed, 3 Bath | $660,000 | AREG

1 / 68 View all 68 photos

 Active Listed 88 days ago · MLS #60331655 

$660,000 

# 3003 W Sharon Drive, Ozark, MO 65721

Bedrooms

4

Bathrooms

3

Square feet

3,443

Lot

4 ac

- Built 1967
- 3-car garage
- Main-level primary
- Basement
- Shop / outbuilding
- No HOA
- Ozark schools

...

## About this home

Amazing location!! Just off Fremont road south of Lake Springfield. Very spacious walk out basement home. Much has been updated but there is still plenty of opportunity for your personal touches. The home sits on one 2 acre lot and the two newer shop buildings (30x40 ml each) as well as the older outbuilding sit in the other lot which is ready to build on if so desired. Review the photos for details on this house. Some extras include whole house generators, amazing sunroom with hot tub, newer hvac and roof etc. Located very close to the Mercy Orthopedic Hospital on 65

## Facts and features

Interior

Levels
: One
Basement
: Concrete, Finished, Interior Entry, Full
Fireplace
: Yes

...

Laundry
:

...

Lot
: 4 acres
Lot features
: Acreage

...

Utilities

Sewer
: Septic Tank
Water
: Private Well
Heating
: Forced Air, Central, Fireplace(s)
Cooling
: Central Air

Cost and details

Taxes
: $4,363/yr (2024)
HOA / COA dues
: None
Financing the seller will consider
: Cash, Conventional
Year built
: 1967
Type
: Single Family Residence
Style
: Ranch
Subdivision
: Inman Acres
County
: Christian

...

### Is it on city sewer?

No, it has a septic system. The MLS lists the sewer as: Septic Tank.

### Is there an HOA?

No. The listing shows no homeowners association.</content>
</result>

<result id="4">
<title>2489 Logan Ridge Road, Ozark, MO 65721 | 4 Bed, 3 Bath | $485,000 | AREG</title>
<url>https://springfieldmohomesforsale.com/homes/2489-logan-ridge-road-ozark-mo-65721-60322623/</url>
<content>2489 Logan Ridge Road, Ozark, MO 65721 | 4 Bed, 3 Bath | $485,000 | AREG

1 / 63 View all 63 photos

 Active Listed 193 days ago · MLS #60322623 

$485,000 Reduced $14,900 on Aug 2 

# 2489 Logan Ridge Road, Ozark, MO 65721

Bedrooms

4

Bathrooms

3

Square feet

2,392

Lot

- Built 1978
- 5-car garage
- Basement
- Pool
- Shop / outbuilding
- No HOA
- Ozark schools

...

## About this home

Amazing property perched high on a hilltop ridge overlooking a beautiful valley. This four bedroom two and a half bath home has loads of room for everyone. The main floor features a big inviting formal living room that you'll notice the moment you step through the front door. The kitchen has loads of cabinet space, a huge walk-in pantry and fantastic granite counter tops. The kitchen is open to a nice dining area and family room complete with fireplace. Upstairs you'll notice three generous sized bedrooms that share a full bathroom and a large primary suite that has a generous walk in closet. The partially finished basement has plenty of room and could be finished off to add loads of extra livable space. Outside features one of the most stunning views in the Ozark Mountains. The large back deck complete with hot tub and the pool with built in deck are the best places to enjoy your view. As if that's not enough there is a huge shop building with multiple sliding door entrances and electricity. All of this sits on five manicured acres just waiting for you to make it your home. Call today to schedule your private showing.

## Facts and features

Interior

Levels
: One and One Half
Basement
: Partially Finished, Full
Fireplace
: Yes
Flooring
: Carpet, Tile, Hardwood
Appliances
: Dishwasher, Free-Standing Electric Oven, Microwave, Electric Water Heater
Laundry
: Main Floor
Features
: W/D Hookup, Walk-In Closet(s)

Exterior and lot

Garage
: 5 spaces
Parking
: Driveway, Garage Faces Front, Garage Door Opener
Lot
: 5 acres
Lot features
: Acreage, Secluded, Sloped, Rolling Slope
Roof
: Composition
Construction
: Vinyl Siding
Patio / porch
: Deck
Pool
: Above Ground

Utilities

Sewer
: Septic Tank
Water
: Private Well
Heating
: Forced Air, Central, Fireplace(s), Heat Pump
Cooling
: Attic Fan, Ceiling Fan(s), Heat Pump, Central Air

Cost and details

Taxes
: $2,088/yr (2025)
HOA / COA dues
: None
Financing the seller will consider
: Cash, VA, FHA, Conventional
Year built
: 1978
Type
: Single Family Residence
Subdivision
: N/A
County
: Christian

...

### Is it on city sewer?

No, it has a septic system. The MLS lists the sewer as: Septic Tank.

### Is there an HOA?

No. The listing shows no homeowners association.

...

Listing data last updated November 13, 2026 at 2:01 am CST. Source: Southern Missouri Regional MLS (SOMO). MLS #60322623.</content>
</result>

<result id="5">
<title>1604 W Crossland Street, Ozark, MO 65721 | 3 Bed, 2 Bath | $100,000 | AREG</title>
<url>https://springfieldmohomesforsale.com/homes/1604-w-crossland-street-ozark-mo-65721-60335901/</url>
<content>1604 W Crossland Street, Ozark, MO 65721 | 3 Bed, 2 Bath | $100,000 | AREG

1 / 19 View all 19 photos

 Active Listed 37 days ago · MLS #60335901 

$100,000 

# 1604 W Crossland Street, Ozark, MO 65721

Bedrooms

3

Bathrooms

2

Square feet

1,625

Lot

0.4 ac

## Ask about this home

...

## About this home

Opportunity in a great Ozark location! This fixer-upper offers plenty of space and potential, plus an additional adjoining lot is included with the sale. The home features two living areas, large walk-in closets, and a flexible room that could serve as a formal dining room, office, or additional living space. Hard work has been started for you! New subfloor, wall material, and windows! Bring your ideas and finish this home to make it your own or add it to your investment portfolio. The adjoining lot offers even more possibilities and features creek frontage with a small waterfall flowing during wet weather. Conveniently located just outside the Ozark city limits, near the Ozark Mill, Workshop at Finley Farms, Ozark High School, and the Chadwick Flyer Trail. Property is being sold as-is and will require cash, construction financing, conventional, or an appropriate in-house bank loan.

## Facts and features

Interior

Levels
: One
Basement
: None
Fireplace
: No
Features
: W/D Hookup, High Ceilings, Walk-In Closet(s)

Exterior and lot

Parking
: Driveway, Gravel
Lot
: 0.4 acres
Lot features
: Corner Lot, Level, Wet Weather Creek, Waterfront, Paved Frontage
Fence
: None
Roof
: Asphalt
Patio / porch
: Deck

Utilities

Sewer
: Septic Tank
Water
: Public
Heating
: Forced Air
Cooling
: Central Air

Cost and details

Taxes
: $457/yr (2024)
HOA / COA dues
: None
Financing the seller will consider
: Cash, Conventional
Year built
: 1995
Type
: Manufactured On Land
Subdivision
: Spring Valley Ests
County
: Christian

...

### Is it on city sewer?

No, it has a septic system. The MLS lists the sewer as: Septic Tank.

### Is there an HOA?

No. The listing shows no homeowners association.

...

Listing data last updated November 14, 2026 at 10:12 am CST. Source: Southern Missouri Regional MLS (SOMO). MLS #60335901.</content>
</result>
---


### Turn 109 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [711 S Rice Street, Nixa, 65714](https://www.bransonrealty.com/property/60337475/)
2. [Rankin Acres in Nixa | 3 Beds Residential  $183,900 MLS# 60338621 | Nixa Residential   | Nixa Real Estate](https://www.bransonhouse.com/listings/view/residential/60338621)
3. [2833 W Nichols Street, Springfield, 65803](https://www.bransonrealty.com/property/60337533/)
4. [1885 W Ranch Road, Nixa, MO 65714 | Realty.com](https://www.realty.com/homedetails/1885-w-ranch-rd-nixa-mo-65714)
5. [118 South Street, Rogersville, 65742](https://www.bransonrealty.com/property/60312069/)

Synthesis:
No clear match appears in these results: the only active ranch with a basement, 711 S Rice St in Nixa, is $279,900 but sits on 0.22 acres [1]. The acreage options found are 0.42 acres in Nixa [2] and 0.52 acres in Springfield [3], while the 1.14-acre Nixa ranch is $434,900 [4].

Highlights:
<result id="1">
<title>711 S Rice Street, Nixa, 65714</title>
<url>https://www.bransonrealty.com/property/60337475/</url>
<content>711 S Rice Street, Nixa, 65714

# 711 S Rice Street, Nixa, MO 65714

: $279,900
: 4
BD
: 3
BA
: 2,311
SqFt

 

List Price

$279,900

MLS#

60337475

Status

ACTIVE

Type

Single Family Residential

Bedrooms

4

Bathrooms

3

Subdivision

Southeast Hills

 (417) 677-6272 

### Property Description

This lovely 4BR, 3BA walkout basement home is located in Southeast Hills in Nixa and has NO HOA. The home has been lived in and owned by one family. This home features a large deck on front and back of the home both of which include ramps and stairs. The large fenced back yard has a storage shed, raised garden to grow your family's fresh produce, and a fire pit for evening entertainment. New carpet has just been installed on the main floor and new vinyl flooring in all three bathrooms and laundry room. The home has new interior paint and is ready for your custom touch. The furnace was replaced in 2023 and the AC condenser and coil were both replaced at the same time in 2020. The roof and vinyl siding were replaced in 2019. Also, the external walls were built with 2X6 studs. The home is located within the Nixa School system and is minutes away from B&B Theaters, Nixa Community Center, the OC, many parks, and many other family friendly businesses.Schedule your showing today1

(417) 677-6272 (//(417) 677-6272)

### Additional Information

Year built

1990

Style

Ranch

Acres

0.22

Living Area

2,311

Elementary School

NX Century/Summit

Middle School

Nixa

High School

Nixa

Interior

Internet - Cable, Internet - Fiber Optic, Internet - Cellular/Wireless, W/D Hookup, High Ceilings, Walk-In Closet(s), Walk-in Shower, High Speed Internet

Cooling

Attic Fan, Ceiling Fan(s), Central Air

Heating

Forced Air, Central

Basement

Walk-Out Access, Exterior Entry, Storage Space, Finished, Full

Appliances

Electric Cooktop, Gas Water Heater, Ice Maker, Refrigerator, Disposal, Dishwasher

Exterior

Rain Gutters, Garden

Garage Spaces

2

Sewer

Public Sewer

Water

City</content>
</result>

<result id="2">
<title>Rankin Acres in Nixa | 3 Beds Residential  $183,900 MLS# 60338621 | Nixa Residential   | Nixa Real Estate</title>
<url>https://www.bransonhouse.com/listings/view/residential/60338621</url>
<content>Rankin Acres in Nixa | 3 Beds Residential $183,900 MLS# 60338621 | Nixa Residential | Nixa Real Estate

# Nixa Real Estate

 

 26 Photos

 

 $183,900 | 3 beds | 1 full baths | N/A half baths | 1,131 sqft 

 $183,900 No Recent Price Change 

 4951 S Bailey Street Nixa, MO 65714 

- 3 Beds
- 1 Full Baths
- N/A Half Baths
- 1,131 SqFt
- 1,131 Total SqFt
- 1975 Year Built
- 0.42 Acres

- MLS# 60338621
- Residential
- Single Family Residence
- Active

- Approx Time on Market N/A
- Area Greene
- County Greene
- Subdivision Rankin Acres

Overview

Welcome to 4951 S Bailey St!Situated on a spacious lot with plenty of room to enjoy, this home offers added privacy with generous space between neighbors and a fully fenced backyard. Two nice storage sheds provide plenty of room for tools, hobbies, and all your extras. Inside, you`ll love the warm, earthy tones of the cabinetry, complemented by luxury vinyl plank flooring and stylish black trim throughout. Plus, a NEW ROOF adds extra peace of mind for the next owner. Conveniently located near schools, shopping, and parks, this home offers both comfort and convenience. Come see all it has to offer!

#### Association Fees / Info

Association Type: None 

Hoa: No 

#### Building Info

Construction: No 

Architecture: Ranch 

Roof: Composition 

Construction Materials: Vinyl Siding 

Foundation: Brick/Mortar, Crawl Space 

Levels: One 

Stories: 1 

#### Exterior Features

Entry: Walk In 

Fencing: Privacy, Chain Link, Full, Wood 

Patio and Porch: Patio 

Shop Building Features: No 

#### Financial

Som Price Per Square Foot: $162.60 

#### Garage / Parking

Garagetype: Driveway, Garage Faces Front, Garage Door Opener 

Garage Spaces: 1 

Garage: Yes 

Garage: 1.00 

Garage Attached: 0.00

...

#### Lot Info

Lot: Level, Mature Trees 

Acres: 0.42

...

Above Grade Finished Area: 1131

...

Other Structures: Storage Shed, Other

...

#### Property Info

Year Built: 1975

...

#### Sqft Info

Sqft: 1131

...

#### Tax Info

Tax Legal Description: RANKIN ACRES THIRD ADD LOT 3 

Tax Year: 2025 

Tax Amount Annual: 1072.17

...

#### Schools

Elem: Republic 

Middle: Republic 

High: Republic 

#### Directions

 Take hwy 60 to Hines, then Hines east, then left onto Bailey St and home is on the right side.</content>
</result>

<result id="3">
<title>2833 W Nichols Street, Springfield, 65803</title>
<url>https://www.bransonrealty.com/property/60337533/</url>
<content>2833 W Nichols Street, Springfield, 65803

(417) 677-6272

Real Estate Company

# 2833 W Nichols Street, Springfield, MO 65803

: $220,000
: 3
BD
: 2
BA
: 1,353
SqFt

 

## Show Photos

List Price

$220,000

MLS#

Status

ACTIVE

Type

Single Family Residential

Bedrooms

3

Bathrooms

2

Subdivision

Greene-Not In List

Call Now ((417) 677-6272)

 (417) 677-6272 

### Property Description

Motivated seller listed below estimated value. Beautiful home on .52 acre lot with a chain-link-fenced front yard. 24X 36 two-car detached garage. Home has 3 bedrooms and 2 full baths. The home has a 29 x 23 partial basement with a 3-5 foot storage ledge. The majority of home has hardwood floors. Natural gas insert in fireplace with natural gas furnace and central a/c.

(417) 677-6272 (//(417) 677-6272)

### Additional Information

Year built

1949

Style

Bungalow

Acres

0.52

Living Area

1,353

Elementary School

SGF-Bissett

Middle School

SGF-Pipkin

High School

SGF-Central

Interior

W/D Hookup, Laminate Counters, Walk-In Closet(s)

Cooling

Central Air, Ceiling Fan(s)

Heating

Central, Fireplace(s)

Basement

Sump Pump, Storage Space, Interior Entry, Unfinished, Partial

Appliances

Dishwasher, Gas Water Heater, Free-Standing Gas Oven, Water Softener Owned, Refrigerator, Humidifier

Garage Spaces

2

Sewer

Public Sewer</content>
</result>

<result id="4">
<title>1885 W Ranch Road, Nixa, MO 65714 | Realty.com</title>
<url>https://www.realty.com/homedetails/1885-w-ranch-rd-nixa-mo-65714</url>
<content>## The 65714 market

Homes for sale

168

Median list price

$430,000

View all 43 photos

+40 photos

$434,900

1885 W Ranch Road, Nixa, MO 65714

$434,900 Active

# 1885 W Ranch Road, Nixa, MO 65714

Est. $2,872/mo Get pre-qualified $210/sqft · 7 days on Realty

## Open house

Sun, Nov 8 · 2:00 PM–4:00 PM

RSVP

3

Beds

2

Baths

2,070

Sqft

2000

Built

$210

$/Sqft

7

Days on Realty

## About this 3 bedroom 2 bath house

This home has so much to offer. Definitely move in ready...The Home sits on a 1.14 acre corner lot with NO HOA in the highly desired NIXA School district in Stone County. The subdivision has a new paved asphalt road (Aug/2026) and the home has a new paved driveway (Oct/2026). Interior of home plus the garage was professionally painted (Oct/2026). Whole house has all New Pella Casement windows replaced (August/ 2025) and new window treatments installed (Sept 2025.) The large Backyard has been fenced with New Black Iron view fencing with access gate and an RV gate on the far side (2022), with no neighbors behind you just trees. Laundry room has an LG stainless steel stackable washer and dryer included and a new tile floor (Aug/2026). There is a 5 x 7 F5 storm shelter installed in garage (2022) and attic access with pull down stairs.. Kitchen has open access to formal large Dining room and French doors opening to newly painted large rear deck. (Oct 2026). Kitchen also has space for a breakfast table plus counter seating. All Frigidaire appliances new in (Nov 2021) plus a pot filler. This home has a very spacious feeling with a quiet country setting. Bonus...The lot has Room to build your future dream shop or add an additional garage. Don't let this one get away, come see it today before it's gone. An extra bonus.....Wall Mt TV in office, patio furniture, Deck Box, Solo Stove, and 2 Pyramid heaters,& 2 outdoor propane heaters on back deck are all included at no cost to buyer. Open House Nov 8th 2-4 pm

- Listing agent

...

Courtesy of Gateway Real Estate Team LLC

...

Southern Missouri Regional MLS · Listing SOM60337514

...

## Exterior & lot

Architectural style Contemporary, Ranch Lot size 1.14 acres Garage 2 Private pool No Features Rain Gutters

## Community & HOA

Subdivision Eagles Landing

$2,872/mo

...

This content last refreshed on 2026-11-08 04:41:36 UTC. Some properties which appear for sale on this web site may subsequently have sold or may no longer be available.

Homes for Sale in Nixa, MO

24 of 168 Listings

...

New 31 Active

$299,900

5 bd · 3 ba · 2,730 sqft

314 Pine Hill Court, Nixa, MO

Revoir Real Estate Group · Epique Realty

Save 314 Pine Hill Court

New 34 Active

$219,000

3 bd · 2 ba · 1,496 sqft

207 E Pearl Street, Nixa, MO

Max Cornett · GPS Realty

Save 207 E Pearl Street</content>
</result>

<result id="5">
<title>118 South Street, Rogersville, 65742</title>
<url>https://www.bransonrealty.com/property/60312069/</url>
<content>118 South Street, Rogersville, 65742

# 118 South Street, Rogersville, MO 65742

: $129,900
: 3
BD
: 1
BA
: 875
SqFt

 

List Price

$129,900

Price Change

▼ $10,000 1767700662

MLS#

60312069

Status

ACTIVE

Type

Single Family Residential

Bedrooms

3

Bathrooms

1

Subdivision

Webster-Not In List

 (417) 677-6272 

### Property Description

Super cute!! Rogersville Schools!! Great starter home or rental. Home has 3 nice sized bedrooms an eat in kitchen and a large laundry room. Hmoe also has a covered front porch and a convenient location. Home is being sold ''as is'' buyer and buyer's agent to do their own due diligence on the square footage.

 

(417) 677-6272 (//(417) 677-6272)

### Additional Information

Year built

1960

Style

Traditional, Ranch

Acres

0.19

Living Area

875

Elementary School

Rogersville

Middle School

Rogersville

High School

Rogersville

Interior

W/D Hookup, Internet - Fiber Optic

Cooling

...

Exterior

Rain Gutters

...

1</content>
</result>
---


### Turn 110 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [1101 W Jay St, Ozark, MO 65721 | MLS# b132ebe9ab51bc5e | 60 Photos  - Movoto](https://www.movoto.com/ozark-mo/1101-w-jay-st-ozark-mo-65721-2002_b132ebe9ab51bc5e/)
2. [1107 West Jay Street, Ozark, MO 65721 (MLS# 60301207) - MSRG Real Estate Group](https://tmsrg.com/idx/1107-West-Jay-Street-Ozark-MO-65721-mls_60301207/)
3. [1005 W Jay Street, Ozark, MO 65721 | MLS #60325344 | Zillow](https://www.zillow.com/homedetails/1005-W-Jay-St-Ozark-MO-65721/462899261_zpid/)
4. [1102 W Jay St, Ozark, MO 65721 | MLS# 60300714 Finley Crossing | ez Home Search](https://www.ezhomesearch.com/propertydetails/us/mo/ozark/1102-w-jay-street-65721/60300714/)
5. [Directory  - Ozark Chamber of Commerce](https://business.ozarkchamber.com/activememberdirectory/Search/family-community-civic-organizations-571688)

Synthesis:
No result identifies a property at 111 West Jay Street, Ozark, MO 65721. The nearby West Jay Street addresses are in the Finley Crossing subdivision, including 1005, 1101, 1102, and 1107 W. Jay St. [1][2][3][4]

Highlights:
<result id="1">
<title>1101 W Jay St, Ozark, MO 65721 | MLS# b132ebe9ab51bc5e | 60 Photos  - Movoto</title>
<url>https://www.movoto.com/ozark-mo/1101-w-jay-st-ozark-mo-65721-2002_b132ebe9ab51bc5e/</url>
<content>1101 W Jay St, Ozark, MO 65721 | MLS# b132ebe9ab51bc5e | 60 Photos - Movoto

- Exterior
- Entry Way
- Bath
- Other
- Bedroom
- Dining
- Kitchen
- View/Area

# 1101 W Jay St, Ozark, MO 65721

$284,832

 Est: $277K-$302K 

- 3

bed
- 2

bath
- 1,585

Sqft ($180/Sqft)

 Buildable house for sale 

## About 1101 W Jay St

| Property type House | Move-in ready? No - To be built | HOA fee $0/month | Learn about the Movoto estimate Movoto estimate $277K-$302K | Parking 2 garage spaces | Rental estimate $1,617/month |
| --- | --- | --- | --- | --- | --- |

Property description

Our 1585 square feet, 3 bedroom, 2 bathroom floor plan series features an open living area with dedicated dining space and a single-level kitchen island. The linen closet, large pantry, and oversized closets ensure that you will have all of the storage space your heart desires. Enjoy a secluded primary bedroom with plenty of space and a large walk-in closet.

Listed by Builder: Schuber Mitchell Homes

Source: Last updated: 1 week ago

| Interior | |
| --- | --- |
| Levels/Style | 1 |
| # Total Bathrooms | 2 |
| # Total Bedrooms | 3 |

| Plan Information | |
| --- | --- |
| Subdivision Website | External Link |
| SalesOffice Hours | M-Sat 10am-6pm |
| SalesOffice Agent Phone | (866) 990-3907 |
| Status | Active |

...

| Plan Name | 1585 |
| BasePrice | 284832 |
| Living Area | 1585 |
| # Garage Spaces | 2 |
| BaseSqft | 1585 |
| Primary Bedroom Location | Up |
| Price | 284832 |

| Community Information | |
| --- | --- |
| Price Range (Low) | 272052 |
| Price Range (High) | 404068 |
| Subdivision Amenities | HOA: 200 |
| Has Garage(Y/N) | Yes |
| Has Pond(Y/N) | No |
| Has Basement(Y/N) | No |
| Has Pool(Y/N) | No |
| Has View(Y/N) | No |

...

| Subdivision | Finley Crossing |

...

## Property history for 1101 W Jay St 

Listed on Nov 13, 2026 for $284,832

- Nov 2026

 MLS # b132ebe9ab51bc5e
- Nov 13, 2026 Listed

$284,832</content>
</result>

<result id="2">
<title>1107 West Jay Street, Ozark, MO 65721 (MLS# 60301207) - MSRG Real Estate Group</title>
<url>https://tmsrg.com/idx/1107-West-Jay-Street-Ozark-MO-65721-mls_60301207/</url>
<content>1107 West Jay Street, Ozark, MO 65721 (MLS# 60301207) - MSRG Real Estate Group

## 1107 West Jay Street, Ozark, MO 65721

$318,956

 

 Property Type: Residential For Sale Bedrooms: 3 Baths: 2 Square Footage: 1,650 Lot Size (sq. ft.): 8,276 Status: Active 

 Current Price: $318,956 List Date: 8/01/2025 Last Modified: 1/06/2026 

## Description

 This 3 bed, 2 bath 1650 square foot floor plan features a timeless luxury exterior. Upon entry, this open conceptfloor plan features 10-foot ceilings in the living area and kitchen which create a spacious atmosphere. In addition, enjoy abundant natural light in the dining area and the privacy and comfort of a large primary suite, complete with grand walk-in closet and double vanities. Exterior Elevation Selected: Jade 

### Contract Information

 Vacation Rental: No List Price/Total SqFt: 193.31 Estimated Completion Date: 2025-11-04 Foreclosure/Short Sale: No Agreement Type: Exclusive Right To Sell Property Sub-Type: Single Family Residence Begin Date: 2025-08-01 List Price: $318,956 New or Under Construction: 1 

### Location, Tax and Other Information

 Inside City Limits: Yes

...

### General Property Description

 Above Grade UnFin SqFt: 0 Below Grade UnFin SqFt: 0 Waterfront/View: None Basement: No Lake/River/Creek: None # Attached Garage Spaces: 2 # Detached Garage Spaces: 0 # Detached Carport Spaces: 0 Propane Tank: No Total Bedrooms: 3 Baths - Full: 2 Baths - Total: 2 Above Grade Fin SqFt: 1650 Total Finished SqFt (All Levels): 1650 Total SqFt: 1650 Aprx Year Built: 2025 Garage/Carport: 1 Total Garage/Carport Stalls: 2 Aprx Lot Size (Acres): 0.19

...

### Home Association Info

 Home Owners/Condo Owners Association: HOA HOA Dues: $200 HOA Dues Period: Yearly

...

### Location Tax and Other Information

 Street #: 1107 Street Direction: West Street Name/Route: Jay Suffix: Street County: Christian State/Province: MO Zip Code: 65721 Parcel ID: N/A Subdivision: Finley Crossing Tax Year: 2025 

### Remarks Misc

 Directions: Exit Hwy 65 and take a left onto S. 17th St. Then take a right on W. Pebblebrooke Dr. and straight until FInley Crossing subdivision is reached, S. 12th street with be the first one on the right then left onto W. Jay St. 

### Status Change Info

 Status: Active

...

Last Updated: January - 06 - 2026</content>
</result>

<result id="3">
<title>1005 W Jay Street, Ozark, MO 65721 | MLS #60325344 | Zillow</title>
<url>https://www.zillow.com/homedetails/1005-W-Jay-St-Ozark-MO-65721/462899261_zpid/</url>
<content>1005 W Jay Street, Ozark, MO 65721 | MLS #60325344 | Zillow

Active

$319,900

# 1005 W Jay Street, Ozark, MO 65721

3 beds

2 baths

1,669 sqft

Est.:

$2,169/mo

Single Family Residence Built in 2026 8,145 Square Feet Lot $319,700 Zestimate ® $192/sqft $17/mo HOA

## What's special

Quartz counters Two additional bedrooms Spacious open floor plan Full hall bath Stainless steel appliances Electric range Large island

Welcome to your future home! This single-level, traditional-style home features 1,669 sq. ... of thoughtful design with a charming brick-partial and vinyl exterior.</content>
</result>

<result id="4">
<title>1102 W Jay St, Ozark, MO 65721 | MLS# 60300714 Finley Crossing | ez Home Search</title>
<url>https://www.ezhomesearch.com/propertydetails/us/mo/ozark/1102-w-jay-street-65721/60300714/</url>
<content>1102 W Jay St, Ozark, MO 65721 | MLS# 60300714 Finley Crossing | ez Home Search

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

## 1102 W Jay St , Ozark, MO 65721 

 $289,900 

: 4
beds

: 2
baths

: 1,550 
sqft

: 2025
year built

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

# 1102 W Jay St , Ozark, MO 65721 

: 4
beds

: 2
baths

: 1,550 
sqft

: 2025
year built

Status:
: Pending 

Neighborhood: 
: Finley Crossing

County: 
: Christian

Listed By:
: Gary Giddens - Keller Williams Realty Elevate 

Agent Phone:
: (417) 754-3855 (4177543855)

Agent Email:
: SGiddens@SchuberMitchell.com

Sponsoring Broker: Amy Ringsdorf, ReeceNichols Real Estate

This 4 bedroom, 2 bathroom, 1550 square feet home is ready to be filled with your family and friends! Natural light streams into the living and kitchen area so you can enjoy a spacious and airy family area with a dedicated dining space. Available space is truly maximized in this home with a large walk-in master closet and a dedicated laundry space and linen closet.Exterior Elevation selected: NL1

## Map 

## Architecture, Features & Amenities 

- Bedrooms
: 4
- Bathrooms
: 2
- Year Built
: 2025
- Stories
: 1.0
- Construction Materials
: Frame, Brick
- Foundation
: Slab
- Garage Spaces
: 2.0
- Parking Features
: Driveway, Garage Faces Front
- Living Area
: 1550.0
- Interior Features
: Walk-In Closet(s), Granite Counters, High Ceilings
- Appliances
: Dishwasher, Microwave, Disposal, Gas Water Heater, Electric Oven, Free-Standing Electric Oven
- Flooring
: Tile, Carpet
- Exterior Features
: Rain Gutters
- Patio And Porch
: Patio
- Security Features
: Smoke Detector(s), Carbon Monoxide Detector(s)
- Cooling
: Ceiling Fan(s), Central Air
- Heating
: Natural Gas, Central

## Property Features 

- Acres
: 0.18
- View
: City
- Water
: Public

## Community & School Information 

- County
: Christian
- City
: Ozark
- Neighborhood
: Finley Crossing
- Zip Code
: 65721
- High School
: Ozark
- Middle School
: Ozark

...

## Price History

| 07/27/2025 | Listed | $289,900 |
| --- | --- | --- |
| | Source: Southern Missouri Regional MLS #60300714 | |

...

Is 1102 W Jay St still available for sale? 

 This home is pending sale, which means the seller has accepted an offer.</content>
</result>

<result id="5">
<title>Directory  - Ozark Chamber of Commerce</title>
<url>https://business.ozarkchamber.com/activememberdirectory/Search/family-community-civic-organizations-571688</url>
<content>##### Finely River Community Foundation 

- (417) 840-4977 (4178404977)
- Send Email
- Visit Website 
- More
...
More Details 

##### Hope for a Village 

- 1415 W. Jay Street, Ozark, MO 65721 
- 2033217560
- Send Email
- Visit Website 
- More Details</content>
</result>
---


### Turn 111 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find sub-$300k acreage houses with basement in Christian, Greene, and Taney counties.","search_term":"Springfield MO MLS basement 2 acres $199000 $299000 septic ranch Active 2026"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Search Branson, Sparta, Republic, Willard, Bolivar for matching houses.","search_term":"Sparta Republic Willard Bolivar Branson MO house 2 acres basement under $300000 for sale"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find USDA or fixer houses on acreage with basement near Ozark under $300k.","search_term":"USDA eligible Ozark Springfield MO basement acreage under $250000 site built"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Check if 111 W Jay St exists as a distinct Ozark address.","search_term":"\"111 W Jay\" OR \"111 West Jay Street\" Ozark Missouri"}
- namespace: cursor
- toolName: WebSearch

### Turn 112 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [3822 E State Highway Aa, Springfield, MO 65803 | 3 Bed, 2 Bath | $250,000 | AREG](https://springfieldmohomesforsale.com/homes/3822-e-state-highway-aa-springfield-mo-65803-60338505/)
2. [1710 S Ranch Dr       Springfield, MO 65809](https://rocket.com/homes/listings/1710-s-ranch-dr-springfield-mo-65809)
3. [7017 W Farm Road 124 , Springfield, MO | MLS# 60317873 - EXIT Taylor Real Estate](https://exittaylorrealestate.rewsllc.com/mo-real-estate/springfield/7017-w-farm-road-124-mls-60317873)
4. [3117 N Farm Road 123, Springfield, 65803](https://www.bransonrealty.com/property/60331004/)
5. [3821 W Lark Street | MLS #60333583 | RE/MAX Kansas-Missouri](https://krantzteam.remax-midstates.com/realestate/details/14915150/3821-w-lark-street-springfield-mo-65810)

Synthesis:
No matching active MLS listing appears in these results. The only active 2-acre septic ranch in the price range is 3822 E State Highway AA, $250,000, but it has no basement [1]. The basement listings are outside the price range, acreage, or status requirements [2][3][4][5].

Highlights:
<result id="1">
<title>3822 E State Highway Aa, Springfield, MO 65803 | 3 Bed, 2 Bath | $250,000 | AREG</title>
<url>https://springfieldmohomesforsale.com/homes/3822-e-state-highway-aa-springfield-mo-65803-60338505/</url>
<content>3822 E State Highway Aa, Springfield, MO 65803 | 3 Bed, 2 Bath | $250,000 | AREG

1 / 21 View all 21 photos

 Active Listed 1 day ago · MLS #60338505 

$250,000 

# 3822 E State Highway Aa, Springfield, MO 65803

Bedrooms

3

Bathrooms

2

Square feet

1,461

Lot

2 ac

- Built 1964
- 1-car garage
- Main-level primary
- No HOA
- Springfield schools

## Ask about this home

Ask about this home, the neighborhood, or how buying works. Instant answers from our AI, with a local Realtor when you want one.

## About this home

Welcome to this thoughtfully updated 3-bedroom, 2-full-bath brick ranch on 2 acres in Springfield, MO. Offering convenient single-level living with major mechanical and cosmetic improvements already completed, this home is move-in ready and built for peace of mind.Inside, you will find fresh paint throughout the bathroom, kitchen cabinets, and trim, paired with durable laminate flooring installed in the kitchen in 2023. The laundry room and full bathroom off the kitchen were nicely remodeled in Spring 2024. An energy-saving attic fan adds extra comfort, and the refrigerator stays with the home. The major systems have been extensively updated for the next owner. The property features a brand-new roof installed in August 2026, all-new PEX plumbing, and a 2024 tankless water heater. Even the garage has been refreshed with a 2025 garage door opener and a new garage door spring installed in September 2026. Enjoy the space and privacy of a 2-acre lot while staying just minutes from Springfield conveniences.

## Facts and features

Interior

Levels
: One
Basement
: None
Fireplace
: Yes
Flooring
: Laminate, Stone, Wood
Appliances
: Electric Cooktop, Built-In Electric Oven, Microwave, Tankless Water Heater, Refrigerator, Dishwasher
Laundry
: Main Floor
Features
: W/D Hookup, Laminate Counters, Walk-In Closet(s)

Exterior and lot

Garage
: 1 spaces
Parking
: Driveway, Garage Faces Front
Lot
: 2 acres
Lot features
: Acreage, Level, Cleared
Roof
: Composition
Construction
: Brick

Utilities

Sewer
: Septic Tank
Water
: Private Well
Heating
: Forced Air
Cooling
: Attic Fan, Ceiling Fan(s), Central Air

Cost and details

Taxes
: $1,122/yr (2025)
HOA / COA dues
: None
Financing the seller will consider
: Cash, VA, FHA, Conventional
Year built
: 1964
Type
: Single Family Residence
Style
: Ranch
Subdivision
: N/A
County
: Greene

...

- ### Water and sewer

Water: Private Well · Sewer: Septic Tank

...

### Is it on city sewer?

No, it has a septic system. The MLS lists the sewer as: Septic Tank.

...

### How long has

...

It has been listed for 1 day.

...

Listing courtesy of ReeceNichols - Springfield · (417) 883-6666

Listing data last updated November 17, 2026 at 4:12 am CST. Source: Southern Missouri Regional MLS (SOMO). MLS #60338505.</content>
</result>

<result id="2">
<title>1710 S Ranch Dr       Springfield, MO 65809</title>
<url>https://rocket.com/homes/listings/1710-s-ranch-dr-springfield-mo-65809</url>
<content>1710 S Ranch Dr, Springfield, MO, 65809 | MLS #60296736 | Rocket

Overview

Sale pending

1 / 1

$399,000

# 1710 S Ranch Dr Springfield, MO 65809

$4,738

Closing credit¹

Apply now

4 beds

2 full

2,843 sqft

1.4 acres

$140 / sqft

House

## Property details

### About 1710 S Ranch Dr

The home is located outside the city limits of Springfield Missouri, very near HWY 65 and Sunshine St. the Home is on aprox 1.44 gated acres and backs up to an empty field. there is a 5-car attached garage.There are 2 fireplaces, one wood burning and one ornamental.On demand water heatermain floor has 2 bedrooms, formal living, family room, kitchen, dining room, bath and screen porchseven stairs to lower level has 2 living areas and laundry room.There is also another lower level that is unfinished, containing the utilities and a safe that stays.From main floor, seven stairs up to primary suite of rooms including a bath with walk in shower.The first closet has another hidden stairway that is seven steps to an unfinished attic.fourth bedroom is attched to another bedroom creating a suite of rooms.

Show more

### Highlights

Home typeSingle Family Residence

HeatingForced Air, Central, Fireplace(s)

StatusSale Pending(Pending)

CoolingCentral Air, Ceiling Fan(s)

Size2,843 sqft

BasementYes

Lot size1.44 Acres

Year built1958

ParkingDriveway, Garage Faces Side, Garage Door Opener

MLS #60296736</content>
</result>

<result id="3">
<title>7017 W Farm Road 124 , Springfield, MO | MLS# 60317873 - EXIT Taylor Real Estate</title>
<url>https://exittaylorrealestate.rewsllc.com/mo-real-estate/springfield/7017-w-farm-road-124-mls-60317873</url>
<content>7017 W Farm Road 124 , Springfield, MO | MLS# 60317873 - EXIT Taylor Real Estate

## Single Family for Sale: 7017 W Farm Road 124, Springfield, MO 65802 

3 beds 2 full, 1 half baths 2,388 sqft $510,000

$510,000

 7017 W Farm Road 124, Springfield, MO 65802 

3 beds 2 full, 1 half baths 2,388 sqft $510,000

Price:

$510,000 $10,000 - 06/15/2026

Type Single Family

Style Traditional, Ranch

Beds 3

Baths 2 full, 1 half baths

Square Footage 2,388 sqft

Garage Spaces 3

Lot Size 3.00 acres

Year Built 1975

Taxes Paid $2,645

City Springfield County Greene Subdivision Greene-Not in List

Open House 06/21/2026 2 pm - 4 pm

3 acres shop and a basement ready to build equity. This updated home in the Willard area offers over 4700 square feet with a move in ready main level and nearly 2400 square feet of unfinished basement space already prepped for future living.Major updates are already done including a new roof and septic in 2024 new basement windows HVAC improvements and a full waterproofing and stabilization system in place. The basement is dry solid and ready to finish.Inside you will find updated flooring cabinetry counters a marble shower and GE Cafe appliances. Outside features a 31 by 24 insulated shop with heat and electric and plenty of room to spread out.A rare opportunity to get space updates and upside all in one property.

## Room Features

Basement Description French Drain, Bath/Stubbed, Walk-Up Access, Sump Pump, Plumbed, Unfinished, Concrete, Full

Dining Description Kitchen/Dining Combo, Island, Kitchen Bar

## Lot & Building Features

Appliances Convection Oven, Built-In Electric Oven, Gas Water Heater, Refrigerator, Disposal, Dishwasher

Style Traditional, Ranch

Construction Brick Full

Cooling Central Air

...

Interior Decor Radon Mitigation System, Solid Surface Counters, Quartz Counters, Walk-In Closet(s)

Parking Description Garage Faces Side, Garage Door Opener

Sewer Septic Tank

Tax Year 2025

Taxes Paid $2,645

Water City

...

## Price History of 7017 W Farm Road 124, Springfield, MO

| Date | Name | Price | Difference |
| --- | --- | --- | --- |
| 06/15/2026 | Price Adjustment | $510,000 | 1.92% |
| 05/06/2026 | Price Adjustment | $520,000 | 2.79% |
| 04/10/2026 | Price Adjustment | $534,900 | 0.94% |
| 03/13/2026 | Listing Price | $540,000 | N/A |

...

Listing Last updated 06/21/2026 12:50 AM CDT. Some properties which appear for sale on this web site may subsequently have sold or may no longer be available.</content>
</result>

<result id="4">
<title>3117 N Farm Road 123, Springfield, 65803</title>
<url>https://www.bransonrealty.com/property/60331004/</url>
<content># 3117 N Farm Road 123, Springfield, MO 65803

: $400,000
: 3
BD
: 1
BA
: 1,064
SqFt

 

## Show Photos

List Price

$400,000

MLS#

60331004

Status

ACTIVE

Type

Single Family Residential

Bedrooms

3

Bathrooms

1

Subdivision

Greene-Not In List

 (417) 677-6272 

### Property Description

Nice ranch style home on 10 acres in Willard Schools. The home has been well maintained but did suffer from a direct hit of the recent hail storm. The garage roof was damaged (falling tree) and the main structure of the house has hail damage to the metal roof. No leaks have been observed in the home portion of the property. Significant updates include HVAC, Breaker Panel, metal roof etc. The 10 acres is open and prime for future development. City water is at the front street and Sewer is just down the road.

(417) 677-6272 (//(417) 677-6272)

### Additional Information

Year built

1952

Acres

10

Living Area

1,064

Elementary School

WD Central

Middle School

Willard

High School

Willard

Cooling

Central Air

Heating

Forced Air, Central

Basement

Unfinished, Full

Garage Spaces

4

Sewer

Septic Tank

Water

Private</content>
</result>

<result id="5">
<title>3821 W Lark Street | MLS #60333583 | RE/MAX Kansas-Missouri</title>
<url>https://krantzteam.remax-midstates.com/realestate/details/14915150/3821-w-lark-street-springfield-mo-65810</url>
<content>3821 W Lark Street | MLS #60333583 | RE/MAX Kansas-Missouri

...

$335,900

- 4 bd
- 3 ba
- 3,050 sqft
- 0.23 acres

3821 W Lark Street Springfield, MO 65810

Single Family

Active 

- 42 days on site
- 188 views

Kickapoo schools with a finished walkout basement on a fenced lot that backs to an open field and tree line. This 2003 ranch offers 4 bedrooms and 3 full baths in a split-bedroom plan. The main level opens to a 21x18 living room with gas fireplace, flowing into a kitchen with granite counters, undermount sink, custom tile backsplash and a dining area. The primary suite has a private full bath and walk-in closet, with two more bedrooms and a second full bath on the opposite wing. Main floor laundry, plus a deck off the back. The walkout lower level adds a 36x32 recreation room, a fourth bedroom, a third full bath, and a 12x11 bonus room that works as a non-conforming fifth bedroom, home office or gym. Basement theater is ready to go - projection screen and surround speakers convey. Oversized 21x25 garage. HOA only $50 per year. Southwest Springfield, minutes from Republic Road and West Bypass.

- Property Type

Residential
- Lot

0.23 acres

...

- Foreclosure/Short Sale: No
- List Price/Fin SqFt: $110.13

...

#### Building Information

- Basement: Yes
- Basement: Full: Yes
- Basement Type: Finished: Yes
- Basement Type: Walk-Out Access: Yes

...

#### Lot Information

- Lot Size Acres: 0.23
- Lot Size Area: 0.23
- Lot Size Square Feet: 10018.8
- Lot Size Units: Acres

...

- Exterior Features: Cable Available,Rain Gutters

...

## History

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 10/18/2026 Source: Southern Missouri MLS | Price Reduction | $335,900 -2.9% | |
| 10/5/2026 Source: Southern Missouri MLS | Price Reduction | $345,900 -1.1% | |
| 9/23/2026 Source: Southern Missouri MLS | Price Reduction | $349,900 -0.6% | |
| 9/10/2026 Source: Southern Missouri MLS | Added to Database | September 10, 2026 | |
| 11/8/2022 Source: Southern Missouri MLS | Added to Database | November 08, 2022 | |
| 11/8/2022 Source: Southern Missouri MLS | Added to Database | November 08, 2022 | |

 Based on information as of 10/23/2026 07:05 AM PST.</content>
</result>
---


### Turn 113 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [894 ARBOUR RD, SPARTA, MO 65753 | REMAX](https://www.remax.com/mo/sparta/home-details/894-arbour-rd-sparta-mo-65753/12139882093552446057/M00000748/60314496)
2. [4452 S 70th Road | MLS #60335459 | RE/MAX Kansas-Missouri](https://www.remax-midstates.com/realestate/details/78638782/4452-s-70th-road-bolivar-mo-65613)
3. [409 E Olive Street, Bolivar, 65613](https://www.bransonrealty.com/property/60336267/)
4. [411 Willow Street, Sparta, 65753](https://www.bransonrealty.com/property/60338147/)
5. [419 E New Melville Road, Willard, 65781](https://www.bransonrealty.com/property/60325261/)

Synthesis:
Yes—894 Arbour Rd, Sparta is active at $215,000 on 4.9 acres, but it is a modular home and no basement is listed [1]. No current result matches all criteria: 2 acres, basement, and under $300,000. The only 2-acre Bolivar home with a full basement is listed at $535,000, so it exceeds budget [2].

Highlights:
<result id="1">
<title>894 ARBOUR RD, SPARTA, MO 65753 | REMAX</title>
<url>https://www.remax.com/mo/sparta/home-details/894-arbour-rd-sparta-mo-65753/12139882093552446057/M00000748/60314496</url>
<content>894 ARBOUR RD, SPARTA, MO 65753 | REMAX

Gallery View (42 photos)

$215,000

# 894 ARBOUR RD, SPARTA, MO 65753

3

2

1,440 sq ft

Listed by Exp Realty Llc, Karen Trimble

Status: Active

MLS® #60314496

Favorite

Share

Print

TOUR WITH A REMAX AGENT

Contact a REMAX Agent

Gallery View (42 Photos)

## Property description for 894 Arbour Rd, Sparta, MO 65753

Modular home on 4.9 acres 6' walls, you don't want to miss this opportunity with Ozark East Elementary schools and it has a nice barn 24 x 40 with 8 ft lean to and 2 storage buildings. Nice open and wooded land. Private well and septic. Central heat & air. Metal roof. Deck on front, side & back. You will love the gazebo. This property is really private you have neighbors but, they don't look at you and you don't look at them. Don't know of any problems but, selling as is where is. Photos were taken last summer too much snow to get any good photos.

Read more

### QUICK OVERVIEW

Built in 1985

$149 / Sq Ft

Central Air,Ceiling Fan(s)

Central

86 Days on website

4.9 acres lot

### INTERIOR

Appliances

- Dishwasher
- Free-standing Electric Oven

Bathrooms Full

2

Bathrooms Total

2

Bedrooms Total

3

Flooring

- Tile
- Wood

Interior Features

- W/d Hookup
- Walk-in Closet(s)

Laundry Features

Main Floor

Living Area

1,440 SqFt.

### BUILDING AND CONSTRUCTION

Property Sub Type

Manufactured on Land

Property Type

Residential

Security Features

Smoke Detector(s)

Year Built

1985

### EXTERIOR AND LOT

Lot Features

- Acreage
- Few Trees
- Rolling Slope
- Pasture

Lot Size Acres

4.9

Lot Size Square Feet

213444

Patio And Porch Features

Deck

...

### AREA AND SCHOOLS

City

Sparta

County Or Parish

Christian

Elementary School

Oz East

High School

Ozark

Middle Or Junior School

Ozark

Subdivision Name

N/a

...

Updat

...

$199,999

### 421 CEDAR STSPARTA, MO 65753

...

1</content>
</result>

<result id="2">
<title>4452 S 70th Road | MLS #60335459 | RE/MAX Kansas-Missouri</title>
<url>https://www.remax-midstates.com/realestate/details/78638782/4452-s-70th-road-bolivar-mo-65613</url>
<content>4452 S 70th Road | MLS #60335459 | RE/MAX Kansas-Missouri

$535,000

- 2 bd
- 2 ba
- 1 partial ba
- 2,640 sqft
- 2.00 acres

4452 S 70th Road Bolivar, MO 65613

Single Family

Active 

Look at this beautiful true log home located on 2 m/l acres in the Bolivar School District. This home is a beauty and has a wonderful rock wood burning fireplace in the main living area. The main floor includes the kitchen, dining room, living area and master suite. The upper level has the second bedroom with an attached bathroom and a large loft/balcony that would be perfect for an office or living area. The home includes front and back porches that go the entire length of the home. The living area gives you plenty of room and includes large windows. The master suite has a large closet and ensuite bathroom. The utility room is located on the main level and has a half bath and a walk through door from the porch. There is a full basement with a walk out door. It could be easily finished to make another bedroom or additional living area and the sellers have a small living area set up there. The property includes a 24 x 46 shop and a 24 x 42 new lean to. The shop has a concrete floor and 220 electric. There are small horse stalls that the owner would remove or leave at the buyer's request. The home has a new roof and new HVAC system. This property is also listed with a full 20.51 acres as well as an additional 10 acres just north of the home. Make sure you put this great property on your list of must sees!!!

- Property Type

Residential
- Lot

2.00 acres

#### Association/HOA

- Association: No
- Home Owners/Condo Owners Association: None

#### School Information

- Elementary School: Bolivar
- Middle Or Junior School: Bolivar
- High School: Bolivar

#### Listing Information

- Foreclosure/Short Sale: No
- List Price/Fin SqFt: $202.65
- Will Sell: Cash: Yes
- Will Sell: Conventional: Yes
- Will Sell: FHA: Yes

#### Building Information

- New Construction: No
- Year Built: 1987

...

- County Or Parish: Polk

...

#### Building Information

- Basement: Yes
- Basement: Full: Yes
- Basement Type: Exterior Entry: Yes
- Basement Type: Interior Entry: Yes
- Basement Type: Sump Pump: Yes
- Basement Type: Unfinished: Yes
- Basement Type: Walk-Out Access: Yes

#### Parking Information

- # Detached Garage Spaces: 2.0
- Garage: Yes

...

- Bathrooms Full: 2
- Bathrooms Half: 1
- Bathrooms Total: 3
- Bedrooms Total: 2

...

#### Lot Information

- Lot Features: Pasture,Horses Allowed,Level,Paved Frontage
- Lot Features: Horses Allowed: Yes
- Lot Size Acres: 2.0
- Lot Size Area: 2.0
- Lot Size Dimensions: 2 acres M/L survey to be completed by seller
- Lot Size Square Feet: 87120.0
- Lot Size Units: Acres
- Road Surface Type: Street - Chip/Seal
- Water Source: Well - Private

...

Based on information as of 10/25/2026 05:08 PM PST. The data relating to real estate for sale on this web page comes in part from the Internet Data Exchange (IDX) of the Southern Missouri Regional MLS, LLC, Inc.</content>
</result>

<result id="3">
<title>409 E Olive Street, Bolivar, 65613</title>
<url>https://www.bransonrealty.com/property/60336267/</url>
<content>409 E Olive Street, Bolivar, 65613

# 409 E Olive Street, Bolivar, MO 65613

: $80,000
: 2
BD
: 1
BA
: 1,363
SqFt

 

List Price

$80,000

MLS#

60336267

Status

ACTIVE

Type

Single Family Residential

Bedrooms

2

Bathrooms

1

Subdivision

N/A

 (417) 677-6272 

### Property Description

Charming 2-bedroom, 1-bath single-story home offering comfort, character, and plenty of storage space! Inside, you'll find a spacious living room featuring hardwood floors and abundant natural light. The two bedrooms share a full hall bathroom with a tub/shower combination. An unfinished basement provides excellent storage or workshop potential. A unique enclosed breezeway with decorative tile connects the home to the attached 1-car garage, creating additional usable space and convenience. Outside, enjoy relaxing on the covered back patio area. Additional features include a durable metal roof. Home is being sold in as-is condition, presenting a great opportunity for anyone looking to add their personal touch.

 

(417) 677-6272 (//(417) 677-6272)

### Additional Information

Year built

1940

Acres

0.21

Living Area

1,363

Elementary School

Bolivar

Middle School

Bolivar

High School

Bolivar

Interior

Laminate Counters

Cooling

Ceiling Fan(s)

Heating

None

Basement

Concrete, Unfinished, Partial

Appliances

Electric Water Heater

Garage Spaces

1

Sewer

Public Sewer

Water

City</content>
</result>

<result id="4">
<title>411 Willow Street, Sparta, 65753</title>
<url>https://www.bransonrealty.com/property/60338147/</url>
<content>Real Estate Company

# 411 Willow Street, Sparta, MO 65753

: $209,000
: 3
BD
: 2
BA
: 1,369
SqFt

 

## Show Photos

List Price

$209,000

MLS#

60338147

Status

ACTIVE

Type

Single Family Residential

Bedrooms

3

Bathrooms

2

Subdivision

Christian-Not In List

 (417) 677-6272 

### Property Description

Located on a dead end road, this home sits on a large corner lot with a chain link fenced back yard. This 3 bedroom, 2 bath home offers great flexibility. The garage has been turned into a large bonus room that could be used for a non conforming 4th bedroom, office, or large family room.If you're looking for character, inside you will find wood cabinets and some original hardwood floors in the living room and hallway that could be left as they are or refinished to your liking. The home also has fresh paint throughout and new carpet in the bedrooms and family room.You'll love the detached 24x24 garage with electricity, plus an additional 10x14 storage room featuring a 7 foot overhead door, ideal for storing a mower, toys, tools, and more. Located about 10 minutes from Ozark with easy access to Highway 65 for commutes to Springfield, Branson, or Tablerock Lake. Schedule your showing today and come see the potential for yourself!

(417) 677-6272 (//(417) 677-6272)

### Additional Information

Year built

1977

Acres

0.34

Living Area

1,369

Elementary School

Sparta

Middle School

Sparta

High School

Sparta

Interior

...

Garage Spaces

2</content>
</result>

<result id="5">
<title>419 E New Melville Road, Willard, 65781</title>
<url>https://www.bransonrealty.com/property/60325261/</url>
<content>419 E New Melville Road, Willard, 65781

(417) 677-6272

Real Estate Company

# 419 E New Melville Road, Willard, MO 65781

: $240,000
: 3
BD
: 2
BA
: 2,165
SqFt

 

## Show Photos

List Price

$240,000

Price Change

▼ $10,000 1786503088

MLS#

60325261

Status

PENDING

Type

Single Family Residential

Bedrooms

3

Bathrooms

2

Subdivision

N/A

 (417) 677-6272 

### Property Description

Welcome to this charming century-old farmhouse nestled on 1 acre in Willard! Offering the perfect blend of country living and convenience. This property is located just minutes from Highway 160 and all the amenities of town, while still providing a peaceful setting surrounded by mature trees and open green space. Full of character and endless possibilities, the home features a spacious front porch, large windows that fill the rooms with natural light, and timeless farmhouse appeal throughout. The floor plan includes 3 bedrooms, one of which is nonconforming (no closet), and 2 full bathrooms. One bedroom and bath are located upstairs, while two bedrooms and an additional bath are on the main level. Just inside the side entrance, you'll find a large bonus room that would make an excellent second living area, family room, hobby space, or home office. The adjacent laundry area offers added convenience and even includes a third shower. The kitchen features an oversized pantry with plenty of storage space. Outside, you'll find an older detached two-car garage/workshop and a unique piece of history with the original hitching posts still standing. Check with the City of Willard regarding the possibility of building another home on this parcel! If you've been looking for a property with character, space, and the opportunity to make it your own, this farmhouse is a must-see! Possible owner finance with 20% down.

(417) 677-6272 (//(417) 677-6272)

### Additional Information

Year built

1916

Style

Farmhouse

Acres

1

Living Area

2,165

Elementary School

WD North

Middle School

Willard

High School

Willard

Interior

W/D Hookup, Laminate Counters

Cooling

Central Air, Mini-Splits

Heating

Forced Air, Mini-Splits, Central

Appliances

Free-Standing Electric Oven

Garage Spaces

2

Sewer

Septic Tank, Other

Water

Private</content>
</result>
---


### Turn 114 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Riverpointe Vw Lot 4, Ozark, MO 65721 — USDA Eligible](https://usdaproperties.com/property/mo/65721/9260833111/)
2. [Lot 10 Riverpointe Vw, Ozark, MO 65721 - MLS# 60337975 - Coldwell Banker](https://www.coldwellbanker.com/mo/ozark/lot-10-riverpointe-view/lid-P00800000HK3W202QhLUjkgOWZ8iKXc4OrGVYE8E)
3. [Ozark, MO Homes under $100,000](https://www.homes.com/ozark-mo/under-100k/)
4. [0 E Fi Anna Ln, Ozark, MO 65721 | MLS #60324318](https://www.compass.com/homedetails/0-E-Fi-Anna-Ln-Ozark-MO-65721/2DZSVN_pid/)
5. [2837 N Grant Ave, Springfield, MO 65803 | Zillow](https://www.zillow.com/homedetails/2837-N-Grant-Ave-Springfield-MO-65803/50246175_zpid/)

Synthesis:
Yes. The best current match is Riverpointe View Lot 4: 1.34 acres in Ozark, listed at $179,000, USDA-eligible, with sloped terrain and rural water/electric available [1]. Lot 10 is also a strong option at $129,900 for 2.87 acres, with walkout-basement potential subject to site evaluation [2]. Creek Bridge Phase V has several basement lots from $69,000–$69,900 [3].

Highlights:
<result id="1">
<title>Riverpointe Vw Lot 4, Ozark, MO 65721 — USDA Eligible</title>
<url>https://usdaproperties.com/property/mo/65721/9260833111/</url>
<content>Riverpointe Vw Lot 4, Ozark, MO 65721 — USDA Eligible

# Riverpointe Vw Lot 4

Ozark, MO 65721

 

$179,000

Riverpointe Vw Lot 4, Ozark, MO

✓ USDA Eligible$0 down payment may be available

📅 Listed 2026-03-12

## Why USDA?

- $0 down payment
- Competitive interest rates
- Low & no-PMI programs
- Flexible credit options

## About This Property

Experience peaceful living and natural beauty on Lot 4 at Pierre's Riverpointe Landing, offering 1.34 acres in a thoughtfully planned community designed to showcase the best of riverfront living. This homesite provides the perfect setting to build your dream home while enjoying the tranquility, privacy, and scenic surroundings that make this development truly special. Pierre's Riverpointe Landing is more than a place on the map--it's a lifestyle centered around nature, relaxation, and connection. This secluded community with a private gated entrance (coming soon) invites residents to step away from the busyness of everyday life and embrace a quieter, more peaceful way of living. Each lot is uniquely shaped and positioned to take advantage of the beautiful natural landscape and sweeping views that surround the property. Residents enjoy easy access to the Finley River, creating opportunities for private fishing, swimming, and relaxing days by the water. ... Located just minutes from the restaurants, shopping, and conveniences of Nixa, Pierre's Riverpointe Landing offers the rare balance of quiet country living with convenient access to town. A paved road provides easy access throughout the development, and rural water and electric services are available, making the building process more convenient while maintaining the area's peaceful charm. At Pierre's Riverpointe Landing, where you live truly matters. Lot 4's 1.34 acres offer a beautiful opportunity to create a home that blends comfort, nature, and community in a setting designed to maximize the enjoyment of riverfront living.

...

## Property Details

Type
: Land
Lot size
: 1.34 acre lot
ZIP code
: 65721

Features

### Waterfront and Water Access

- Water Body Name: Finley River

### Land Info

- Lot Description: Acreage, Few Trees, Dead End Street
- Lot Size Acres: 1.34
- Topography: Sloped
- Lot Size Square Feet: 58370

### Exterior and Lot Features

- Road Maintenance: Private Maintained Road
- Road Responsibility: Private Maintained Road
- Road Surface Type: Blacktop

...

### Homeowners Association

- Association: Yes

...

- Annual Tax Amount: 1
- Source Listing Status: Active
- County: Christian

...

- Tax Year: 2024
- Source Property Type: Land

...

- Parcel Number: 19-0.1-11-002-001-002.004
- Public Survey Section: 11
-

...

- Property Subtype: Residential Lot(s)
- Lot Number: 4

...

Price history 3 events

| Date | Event | Price |
| --- | --- | --- |
| 2026-03-12 | Listed | $179,000 |
| 2026-02-18 | Listing removed | $0 |
| 2025-06-18 | Listed | $193,000 |</content>
</result>

<result id="2">
<title>Lot 10 Riverpointe Vw, Ozark, MO 65721 - MLS# 60337975 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/mo/ozark/lot-10-riverpointe-view/lid-P00800000HK3W202QhLUjkgOWZ8iKXc4OrGVYE8E</url>
<content>Lot 10 Riverpointe Vw, 

Ozark, MO 65721

# $129,900

Bed

Bath

Sq Ft

# 2.87

Acres (Lot)

# Land

Active

Listed by

Nicholas Huscroft

Chosen Realty LLC.

330-858-5322

Last updated:

November 7, 2026, 12:19 PM

MLS#

Source:

MO GSBOR

# About This Land

Lot 10 Riverpointe Vw

Build your custom home on 2.87 acres with wooded privacy and community access to the Finley River. Located just south of Nixa in Pierre's Riverpointe, Lot 10 offers a spacious homesite in a covenant-protected Christian County neighborhood with convenient access to shopping, dining, and the greater Springfield area.A wide, cleared building area along the paved road provides room to explore your home design. The site offers potential for a crawl-space foundation or a walkout basement with additional excavation, subject to site evaluation and approval. Beyond the homesite, the land slopes into a wooded backyard with a small creek at the base of the hill. A clearing among the trees invites possibilities for a secluded fire pit, gazebo, or peaceful outdoor retreat.Rural water, electricity, and fiber internet are available on-site. A private septic system will be required, with propane needed if gas service is desired. Annual HOA dues are 500.Enjoy shared Finley River access and community common areas, extending your outdoor experience beyond your own acreage. Planned neighborhood amenities include a gated entrance, riverfront pavilion with kitchen and seating, fenced dog park, walking paths, and community fire pits.Bring your builder and explore the possibilities for a home that combines wooded surroundings, modern connectivity, and access to river recreation. Come and walk Lot 10 and start planning your next chapter.</content>
</result>

<result id="3">
<title>Ozark, MO Homes under $100,000</title>
<url>https://www.homes.com/ozark-mo/under-100k/</url>
<content># Ozark, MO Homes under $100,000

...

$65,000

- $232,143 per Acre

...

/15

$69,000

- $176,923 per Acre
- 0.39 Acre
- Land

Lot 156 Phase V Creek Bridge, Ozark, MO 65721

Lot 156 is a Basement Lot - Boundary lines shown are approximate and for visual reference only. Please refer to the official plat map for exact lot measurements and details.Only a couple of lots remaining located in Creek Bridge Phase V! Are you ready to build your dream home in a great Ozark neighborhood? Phase V has a beautiful country setting, just minutes to the heart of Ozark with

Dana Ingle

Sturdy Real Estate

(417) 742-7954

Lot 156 Phase V Creek Bridge, Ozark, MO 65721

/14

$74,000

- $139,623 per Acre
- 0.53 Acre
- Land

Lot 155 Phase V Creek Bridge, Ozark, MO 65721

Lot 155 is over 1/2 an acre Basement Lot! Boundary lines shown in pictures are approximate and for visual reference only. Please refer to the official plat map for exact lot measurements and details.Only a couple of lots remaining located in Creek Bridge Phase V! Are you ready to build your dream home in a great Ozark neighborhood? Phase V has a beautiful country setting, just minutes to the

Dana Ingle

Sturdy Real Estate

(417) 428-5136

Lot 155 Phase V Creek Bridge, Ozark, MO 65721

/12

$69,000

- $197,143 per Acre
- 0.35 Acre
- Land

Lot 154 Phase V Creek Bridge, Ozark, MO 65721

Lot 154 is a Basement Lot - Boundary lines shown in pictures are approximate and for visual reference only.

...

$49,900

- $172,069 per Acre
- 0.29 Acre
- Land

2109 N Bradbury Ln, Ozark, MO 65721

Wonderful walk-out basement residential lot in Stone Gate subdivision! Build your dream home in a great Ozark neighborhood. Country feel but just minutes from shopping and hospitals. Quick access to Hwy 65 and Ozark Schools!

Adam Graddy Keller Williams

2109 N Bradbury Ln, Ozark, MO 65721

/2

$49,900

- $184,815 per Acre
- 0.27 Acre
- Land

2111 N Bradbury Ln, Ozark, MO 65721

...

- $218,438 per Acre

...

- Land

000 Lot 153 Phase V Creek Bridge, Ozark, MO 65721

Come build your next home in Creek Bridge! This large lot is perfect for a walkout basement. Community is growing and features a pool, and a clubhouse! Located just minutes from 65 and all the things you love about the Ozarks</content>
</result>

<result id="4">
<title>0 E Fi Anna Ln, Ozark, MO 65721 | MLS #60324318</title>
<url>https://www.compass.com/homedetails/0-E-Fi-Anna-Ln-Ozark-MO-65721/2DZSVN_pid/</url>
<content>0 E Fi Anna Ln, Ozark, MO 65721 | MLS #60324318

25 Photos 1 of 25

$189,900

130,680 Lot Size 3 Acres

0 E Fi Anna Ln, Ozark, MO 65721

Est: $1,024/mo Get pre-approved

View listing location on map

## Description

Tranquil 3-acre building site conveniently situated on the SE edge of Springfield, just beyond the city limits, and a mere 2 miles from Ozark. Nestled within a serene environment, this property boasts an abundance of mature trees, affording unparalleled privacy, in a setting surrounded by upscale homes. Enjoy easy access to Highway 65 and all urban conveniences, mere minutes from your doorstep. ... Tranquil 3-acre building site conveniently situated on the SE edge of Springfield, just beyond the city limits, and a mere 2 miles from Ozark. Nestled within a serene environment, this property boasts an abundance of mature trees, affording unparalleled privacy, in a setting surrounded by upscale homes. Enjoy easy access to Highway 65 and all urban conveniences, mere minutes from your doorstep. Bring your kayak and walking shoes, as the Springfield Lake and the Greenway Trails are less than a mile away. Within a 2 mile radius, you'll find the Mercy Orthopedic Hospital and Emergency Department, as well as a host of recreational options in Ozark, including diverse dining experiences and the acclaimed 4 By 4 Brewery. This homesite offers a blend of wooded tranquility and clear spaces, ideal for constructing your dream home. With its gentle slope, envision a walkout basement or a spacious single-level residence. Benefit from established electric and public sewer connections. This property resides in Greene County, just outside the Springfield city limits, with an Ozark mailing address and access to Springfield schools. Situated on a private paved dead-end street shared with only 4 other homes. Don't miss out on this exceptional opportunity. Call today for more information.

LISTING UPDATED: 05/21/2026 08:02 PM

...

Status

Active

MLS #

Days on Market

28

Taxes

$705 / year

HOA Fees

-

Condo/Co-op Fees

Property Type

Land

MLS Type

Land / Acreage

Year Built

-

Lot Size

3.00 AC

County

Greene County</content>
</result>

<result id="5">
<title>2837 N Grant Ave, Springfield, MO 65803 | Zillow</title>
<url>https://www.zillow.com/homedetails/2837-N-Grant-Ave-Springfield-MO-65803/50246175_zpid/</url>
<content>$87,400

# 2837 N Grant Ave, Springfield, MO 65803

3 beds

1 baths

1,189 sqft

Est.:

$619/mo

Single Family Residence Built in 1921 0.63 Acres Lot $-- Zestimate ® $74/sqft $-- HOA

## What's special

Detached garage or outbuilding Walkout basement Hardwood floors Upgraded tile shower

Affordable single-family home in Springfield, Missouri, with 3 bedrooms and 1 bathroom, room to add value, and equity potential. Built in 1921, this home offers 1,189 finished square feet above grade, a 478 square foot unfinished walkout basement, and a 0.63 acre lot in Greene County. Hardwood floors, vinyl flooring, an upgraded tile shower, and a metal roof add character and durability. A detached garage or outbuilding provides space for vehicles, tools, or projects. The walkout basement is ready for storage, a workshop, or future finishing. The 0.63 acre lot offers room for outdoor improvements, added parking, or projects of your own. Schedule your showing today.</content>
</result>
---


### Turn 115 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [1101 W Jay St, Ozark, MO 65721 | MLS# f569fd8b11b0e808 | 37 Photos  - Movoto](https://www.movoto.com/ozark-mo/1101-w-jay-st-ozark-mo-65721-2002_f569fd8b11b0e808/)
2. [1107 West Jay Street, Ozark, MO 65721 (MLS# 60301207) - MSRG Real Estate Group](https://tmsrg.com/idx/1107-West-Jay-Street-Ozark-MO-65721-mls_60301207/)
3. [Ozark, MO - Official Website | Official Website](https://www.ozarkmissouri.com/?nid=1)
4. [Directory  - Ozark Chamber of Commerce](https://business.ozarkchamber.com/activememberdirectory/Search/restaurants-food-beverages-571702)
5. [Contact Us | Ozark, MO - Official Website](https://www.ozarkmissouri.com/301/Contact-Us)

Synthesis:
No listing or property record for 111 W Jay Street, Ozark, MO 65721 appears in the provided results. The nearby West Jay Street properties shown are in the 900–1100 block, including 1101 W Jay St in Finley Crossing [1] and 1107 W Jay St [2].

Highlights:
<result id="1">
<title>1101 W Jay St, Ozark, MO 65721 | MLS# f569fd8b11b0e808 | 37 Photos  - Movoto</title>
<url>https://www.movoto.com/ozark-mo/1101-w-jay-st-ozark-mo-65721-2002_f569fd8b11b0e808/</url>
<content>1101 W Jay St, Ozark, MO 65721 | MLS# f569fd8b11b0e808 | 37 Photos - Movoto

- See this property in person.

...

# 1101 W Jay St, Ozark, MO 65721

$272,052

$1,448/mo

at 6.875% Get preapproved

 Est: $264K-$288K 

- 3

bed
- 2

bath
- 1,495

Sqft ($182/Sqft)

 Buildable house for sale 

## About 1101 W Jay St

| Property type House | Move-in ready? No - To be built | HOA fee $0/month | Learn about the Movoto estimate Movoto estimate $264K-$288K | Parking 2 garage spaces | Rental estimate $1,617/month |
| --- | --- | --- | --- | --- | --- |

Property description

Our 1495 floor plan features 3 bedrooms, 2 bathrooms with 1495 square feet. This home includes a spacious master suite, linen closet in the master bath and walk-in closet. With the utility closet accessible from both the garage and master bedroom hallway and a split floor plan, this home was designed with your family's needs in mind.

Listed by Builder: Schuber Mitchell Homes

Source: Last updated: 1 week ago

| Interior | |
| --- | --- |
| # Total Bathrooms | 2 |
| # Total Bedrooms | 3 |

| Plan Information | |
| --- | --- |
| Subdivision Website | External Link |
| SalesOffice Hours | M-Sat 10am-6pm |
| SalesOffice Agent Phone | (866) 990-3907 |
| Status | Active |
| Home Details | Tucked Away In The Picturesque Town Of Ozark, MO; Finley Crossing Offers A Serene Escape Within A Community Rich In Tradition And Small-town Hospitality. ... Conveniently Located Just A Short Drive From Both Springfield And Nixa Via US-65, Finley Crossing Showcases The Charm Of Small-town Living Alongside The Conveniences Of Urban Access. |
| Plan Name | 1495-W |
| BasePrice | 272052 |
| Living Area | 1495 |
| # Garage Spaces | 2 |
| BaseSqft | 1495 |
| Primary Bedroom Location | Up |
| Price | 272052 |

| Community Information | |
| --- | --- |
| Price Range (Low) | 272052 |
| Price Range (High) | 404068 |
| Subdivision Amenities | HOA: 200 |
| Has Garage(Y/N) | Yes |
| Has Pond(Y/N) | No |
| Has Basement(Y/N) | No |
| Has Pool(Y/N) | No |
| Has View(Y/N) | No |
| Directions | Start In Springfield, MO:Begin At The Intersection Of West Chestnut Expressway And North Grant AvenueMerge Onto US 65 South:Turn Right Onto North Grant Avenue.Turn Right Onto West Chestnut ExpresswayContinue Onto East Chestnut Expressway Take The Ramp Toward US 65 South.Merge Left Onto Schoolcraft Freeway Continue On US 65 SouthStay On US 65 South For Approximately 12.5 MilesExit Onto US 65 Business Take The Ramp Toward US 65 BusinessTurn Left Onto West Jackson RoadContinue Onto Jackson StreetTurn Onto North 9th Street Turn Left Onto North 9th Street (MO NN) |
| Subdivision | Finley Crossing |

View all property details

...

## Movoto home value estimate for 1101 W Jay St 

Estimate $276K range $264K-$288K

$276K

Range: $264K-$288K

Last 30 days

...

## Property history for 1101 W Jay St 

Listed on Nov 13, 2026 for $272,052

- Nov 2026

 MLS # f569fd8b11b0e808
- Nov 13, 2026 Listed

$272,052

...

1101 W Jay St Ozark, MO 65721

...

- 4 Bd</content>
</result>

<result id="2">
<title>1107 West Jay Street, Ozark, MO 65721 (MLS# 60301207) - MSRG Real Estate Group</title>
<url>https://tmsrg.com/idx/1107-West-Jay-Street-Ozark-MO-65721-mls_60301207/</url>
<content>1107 West Jay Street, Ozark, MO 65721 (MLS# 60301207) - MSRG Real Estate Group

## 1107 West Jay Street, Ozark, MO 65721

$318,956

 

 Property Type: Residential For Sale Bedrooms: 3 Baths: 2 Square Footage: 1,650 Lot Size (sq. ft.): 8,276 Status: Active 

 Current Price: $318,956 List Date: 8/01/2025 Last Modified: 1/06/2026 

## Description

 This 3 bed, 2 bath 1650 square foot floor plan features a timeless luxury exterior. Upon entry, this open conceptfloor plan features 10-foot ceilings in the living area and kitchen which create a spacious atmosphere. In addition, enjoy abundant natural light in the dining area and the privacy and comfort of a large primary suite, complete with grand walk-in closet and double vanities. Exterior Elevation Selected: Jade 

### Contract Information

 Vacation Rental: No List Price/Total SqFt: 193.31 Estimated Completion Date: 2025-11-04 Foreclosure/Short Sale: No Agreement Type: Exclusive Right To Sell Property Sub-Type: Single Family Residence Begin Date: 2025-08-01 List Price: $318,956 New or Under Construction: 1 

### Location, Tax and Other Information

 Inside City Limits: Yes

...

### General Property Description

 Above Grade UnFin SqFt: 0 Below Grade UnFin SqFt: 0 Waterfront/View: None Basement: No Lake/River/Creek: None # Attached Garage Spaces: 2 # Detached Garage Spaces: 0 # Detached Carport Spaces: 0 Propane Tank: No Total Bedrooms: 3 Baths - Full: 2 Baths - Total: 2 Above Grade Fin SqFt: 1650 Total Finished SqFt (All Levels): 1650 Total SqFt: 1650 Aprx Year Built: 2025 Garage/Carport: 1 Total Garage/Carport Stalls: 2 Aprx Lot Size (Acres): 0.19

...

### Home Association Info

 Home Owners/Condo Owners Association: HOA HOA Dues: $200 HOA Dues Period: Yearly

...

### Location Tax and Other Information

 Street #: 1107 Street Direction: West Street Name/Route: Jay Suffix: Street County: Christian State/Province: MO Zip Code: 65721 Parcel ID: N/A Subdivision: Finley Crossing Tax Year: 2025 

### Remarks Misc

 Directions: Exit Hwy 65 and take a left onto S. 17th St. Then take a right on W. Pebblebrooke Dr. and straight until FInley Crossing subdivision is reached, S. 12th street with be the first one on the right then left onto W. Jay St. 

### Status Change Info

 Status: Active

...

Listing Office: Keller Williams Realty Elevate 

Last Updated: January - 06 - 2026</content>
</result>

<result id="3">
<title>Ozark, MO - Official Website | Official Website</title>
<url>https://www.ozarkmissouri.com/?nid=1</url>
<content>## A New Home for an Ozark Landmark 

 The iconic red Frisco caboose
...
### Contact Us

1. 205 N. 1st Street
2. Ozark, MO 65721
3. P.O. Box 295
4. City Hall: 417-581-2407 (4175812407)
5. The OC: 417-581-7002 (4175817002)
6. Fax: 417-581-0575 (4175810575)</content>
</result>

<result id="4">
<title>Directory  - Ozark Chamber of Commerce</title>
<url>https://business.ozarkchamber.com/activememberdirectory/Search/restaurants-food-beverages-571702</url>
<content>##### Culver's of Ozark 

- 248 E Monastery, Apt 111, Springfield, MO 65810 
- (417) 485-2991 (4174852991)
- Send Email
- Visit Website 
- More Details
...
. 3rd St., Ozark, MO 65721
...
W. State Hwy J, Ozark, MO 65721
...
, MO 65721 
- 417-</content>
</result>

<result id="5">
<title>Contact Us | Ozark, MO - Official Website</title>
<url>https://www.ozarkmissouri.com/301/Contact-Us</url>
<content># Contact Us 

Our facility is located at 1530 W Jackson St in Ozark, MO 65721, just east of Highway 65 on the South side of West Jackson between Ozark and Empire banks.

Phone: 417-581-7002
...
1st Street
2. Ozark, MO 65721
3. P.</content>
</result>
---


### Turn 116 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find more sub-$300k walkout or full basement houses on 2+ acres near Ozark.","search_term":"\"walk-out\" OR walkout basement Ozark Nixa Highlandville Clever Crane Fordland $189,900 $279,900 acres"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Search Ava, Mansfield, Seymour, Marshfield within an hour of Ozark.","search_term":"Marshfield Fordland Highlandville Ava MO house for sale 2 acres basement $225000"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://springfieldmohomesforsale.com/homes/3822-e-state-highway-aa-springfield-mo-65803-60338505/"}
- namespace: cursor
- toolName: WebFetch

### Turn 117 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [357 Fordland Hills Drive, Fordland, MO 65652 | MLS #60337470 | ReeceNichols Real Estate](https://www.reecenichols.com/realestate/details/78421593/357-fordland-hills-drive-fordland-mo-65652)
2. [32 Freida Lane, Clever, MO 65631 | Murney Associates REALTORS](https://www.murney.com/realestate/details/14993724/32-freida-lane-clever-mo-65631)
3. [117  Chelsea Clever, MO 65631 - MLS# 60317165](https://ozarkcountyrealty.com/real-estate-mls/117-Chelsea-Lane-Clever-MO/lid-60317165/)
4. [1201 E East Court, Ozark, MO 65721 | MLS #60331366 | Murney Associates REALTORS](https://www.murney.com/realestate/details/15002492/1201-e-east-court-ozark-mo-65721)
5. [Christian County MO Homes under $200,000](https://www.homes.com/christian-county-mo/under-200k/)

Synthesis:
The best match is 357 Fordland Hills Drive, Fordland: a finished walk-out basement home with 4 beds, 2 baths, 2,922 sq ft, on 4.30 acres, listed at $269,900—within your $189,900–$279,900 range [1]. No Highlandville or Crane listings appear in these results. Clever has larger walk-out options but above budget [2][3].

Highlights:
<result id="1">
<title>357 Fordland Hills Drive, Fordland, MO 65652 | MLS #60337470 | ReeceNichols Real Estate</title>
<url>https://www.reecenichols.com/realestate/details/78421593/357-fordland-hills-drive-fordland-mo-65652</url>
<content># 357 Fordland Hills Drive Fordland, MO 65652

Single Family · 4 Beds · 2 Full Baths · 2,922 Sq. ft. | 4.30 Acres

$269,900 Active 

- ReeceNichols Real Estate 
- ReeceNichols - Corporate
- Office 913-945-3704
- Client Ratings:

## 357 Fordland Hills Drive Overview

Embrace the tranquil charm of country living with this exceptional 4.3-acre retreat in beautiful Fordland, Missouri! Surrounded by a private, lush border of mature trees, this serene property offers a peaceful sanctuary rich with wildlife, flowers, fruits, and berries galore. Plus this property has its own private well! Perfectly timed to welcome you home for the holidays, this unique walkout basement residence spans a spacious 2,900 square feet, thoughtfully designed with distinct living zones. Whether you are looking for multigenerational living, space to work from home, home school or an incredible investment layout, each floor is beautifully equipped to serve as a self-contained living space. Inside, you will find 4 bedrooms and 2 baths anchored by beautiful contemporary vinyl plank flooring and structured ceiling details. The main level offers a bright, welcoming flow, while the second living area features its own comfortable setup, secondary kitchenette space, and separate laundry hookups. Outdoors, the home boasts multi-level spaces to unwind, including an expansive covered wood deck complete with overhead fans and privacy shades--ideal for peaceful morning coffees, listening to the birds, or entertaining family and friends.

## 357 Fordland Hills Drive Facts & Features

- Type Single Family
- Sq. ft. 2,922
- Price/Sq.ft.$92
- Lot 4.30 Acres

...

#### Listing Information

- Foreclosure/Short Sale: No
- List Price/Fin SqFt: $92.37

#### Building Information

- New Construction: No
- Year Built: 2003

#### Location/Region

- County Or Parish: Webster
- Subdivision Name: N/A

...

#### General Information

- Parcel Number: 194017000000003020
- Propane Tank: Yes
- Property Sub Type: Single Family Residence
- Property Type: Residential
- Vacation Rental: No

#### Building Information

- Basement: Yes
- Basement: Full: Yes
- Basement Type: Finished: Yes
- Basement Type: Walk-Out Access: Yes

...

#### Lot Information

- Lot Size Acres: 4.3
- Lot Size Area: 4.3
- Lot Size Square Feet: 187308.0
- Lot Size Units: Acres
- Water Source: Well - Private

...

Based on information as of 10/31/2026 08:26 AM PST.</content>
</result>

<result id="2">
<title>32 Freida Lane, Clever, MO 65631 | Murney Associates REALTORS</title>
<url>https://www.murney.com/realestate/details/14993724/32-freida-lane-clever-mo-65631</url>
<content># 32 Freida Lane Clever, MO 65631

- 5 bd
- 3 ba
- 4,064 sqft
- 5.20 acres

- MLS#60312844
- Closed

Loan is assumable at 5.875% (for those who qualify). Magnificent walkout basement home located at the end of a culdesac that's over 4000 sqft situated on a stunning 5.2 acres in Nixa Schools! Within a 10 minute drive to Nixa, 5 minutes from James River, restaurants, Parks, bike trails, and a disc golf course! This home is a dream for those that love the outdoors! The massive 5+ acres is abundant with deer and turkey for hunters, features a tree stand, paths, and driving access to your own campgrounds with a firepit. The newly built enormous 40x60 shop is absolutely perfect for storing your toys and/or working on projects because it offers electricity, heating and cooling, concrete floors, and 3 very tall garage doors! Inside the home, you'll find the best floorplan that's beautifully functional for lots of occupants, guests, and/or work from home environments. Marvel at the vaulted ceilings, hardwoods, 2 living areas, screened in deck and covered back porch. The kitchen features stainless appliances, Callacatta Roma quartz countertops, walk in pantry, and breakfast bar. The large basement area has tall ceilings, more bedrooms, a wet bar, and offers great natural light. What's not to love about 32 Freida Ln?!

...

##### Listing Information

- Foreclosure/Short Sale: No
- List Price/Fin SqFt: $171.01
- Will Sell: Assumption: Yes
- Will Sell: Cash: Yes
- Will Sell: Conventional: Yes
- Will Sell: FHA: Yes

##### Building Information

- New Construction: No
- Year Built: 2008

...

##### Building Information

- Basement: Yes
- Basement: Full: Yes
- Basement Type: Finished: Yes
- Basement Type: Interior Entry: Yes
- Basement Type: Plumbed: Yes
- Basement Type: Storage Space: Yes
- Basement Type: Walk-Out Access: Yes

...

##### Lot Information

- Lot Features: Secluded,Mature Timber,Landscaping,Dead End Road/Street,Acreage,Cul-De-Sac,Easement/Restrictions,Sloped,Trees,Wooded
- Lot Features: Trees: Yes
- Lot Size Acres: 5.2
- Lot Size Area: 5.2
- Lot Size Square Feet: 226512.0
- Lot Size Units: Acres
- Road Surface Type: Street - Asphalt,Street - Gravel/Stone
- Water Source: Well - Community</content>
</result>

<result id="3">
<title>117  Chelsea Clever, MO 65631 - MLS# 60317165</title>
<url>https://ozarkcountyrealty.com/real-estate-mls/117-Chelsea-Lane-Clever-MO/lid-60317165/</url>
<content>117 Chelsea Clever, MO 65631 - MLS# 60317165

...

117 Chelsea Lane Clever MO 65631 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

$420,000 • Price Reduced

Type: Residential

Bedrooms: 4

Square Foot: 3433

Lot Size/Acres: 6.69

County: Stone

Property Details

 Fresh, updated & move-in ready! The entire home has been freshly painted--including walls, ceilings & baseboards--plus NEW LVP throughout the entire basement! Sitting on 6.69 private acres in Clever, this Ozarks retreat offers 3,000+ sq. ft., 4 bedrooms, 3 baths, TWO primary suites, a walkout basement, chef's kitchen, and a laundry room on each floor. Outside, enjoy a 25x40 heated & insulated shop, fenced acreage, pond, poultry coop, and plenty of wildlife. Country living with room to roam--just minutes from Springfield, Republic & Nixa!

...

Year Built / Age: 1997

Basement: Walk-Out Access,Utility,Finished,Plumbed,Full</content>
</result>

<result id="4">
<title>1201 E East Court, Ozark, MO 65721 | MLS #60331366 | Murney Associates REALTORS</title>
<url>https://www.murney.com/realestate/details/15002492/1201-e-east-court-ozark-mo-65721</url>
<content># 1201 E East Court Ozark, MO 65721

- 4 bd
- 2 ba
- 1,974 sqft
- 0.13 acres

$229,900

Brand new roof Aug 2026! Located on a cul-de-sac within the highly sought after Ozark East Elementary school district, this home also boasts updated double pane windows and updated vinyl siding. 3 bedrooms 1 bath upstairs, and a 2nd bathroom, additional non-conforming bedroom, office, 2nd living room and mudroom (could be mini kitchen) in the walk-out basement. Convenient main level laundry, whole house attic fan, and all electric heat-pump central HVAC for efficiency.

...

##### Listing Information

- Foreclosure/Short Sale: No
- List Price/Fin SqFt: $116.46
- Will Sell: Cash: Yes
- Will Sell: Conventional: Yes
- Will Sell: FHA: Yes

...

- Year Built: 1990

##### Location/Region

- County Or Parish: Christian
- Subdivision Name: Chickasaw Woods

...

##### Building Information

- Basement: Yes
- Basement: Full: Yes
- Basement Type: Finished: Yes
- Basement Type: Walk-Out Access: Yes

...

##### Lot Information

- Lot Features: Dead End Road/Street,Cul-De-Sac
- Lot Size Acres: 0.13
- Lot Size Area: 0.13
- Lot Size Dimensions: 55.5X102
- Lot Size Square Feet: 5662.8
- Lot Size Units: Acres
- Water Source: City Water</content>
</result>

<result id="5">
<title>Christian County MO Homes under $200,000</title>
<url>https://www.homes.com/christian-county-mo/under-200k/</url>
<content># Christian County MO Homes under $200,000

...

$199,900

- $26,234 per Acre
- 8 Acres
- Land

1326 Sassafras Ln, Nixa, MO 65714

1326 S Sassafras Ln Nixa, MO 65714.Private, wooded land just outside Nixa City Limits! 7.62 acres with convenient access to Hwy 160. Wet weather spring! Property includes, well, septic, electric, prior propane connection. A great opportunity to own your piece of the country! (Previous pond area is now grown up with cattails but could be cleaned to be a pond again. Attached documents are drawn

Gina Roblin

Murney Associates - Primrose

(417) 344-2072

1326 Sassafras Ln, Nixa, MO 65714

...

$187,500 Open Sun 2PM - 4PM

- 1,274 Sq Ft
- 1 Bath
- 2 Beds

901 S 5th St, Ozark, MO 65721

Back on the market - no fault of the seller! This beautifully updated 2-bedroom, 1-bath home offers a perfect mix of style, functionality, and comfort. The versatile second living space can serve as an extra bedroom, office or sunroom, providing flexibility to suit your lifestyle. Step outside to enjoy the fully fenced yard with both upper and lower decks, ideal for outdoor relaxation or

Leah Fox Murney Associates - Nixa

901 S 5th St, Ozark, MO 65721

/33

$189,900

- 1,250 Sq Ft
- 2 Baths
- 2 Beds

601 S 11th Ave, Ozark, MO 65721

Charming 2 bed, 2 bath home just minutes from downtown Ozark! You'll love the large covered front porch—perfect for relaxing. Inside, the living room is a great central space with a full bathroom on one side and a bedroom on the other. The living and dining areas are combined, making it feel open and connected. The kitchen is super cute and functional, with access to the carport for easy entry.

Antonio Serrano Assist 2 Sell

601 S 11th Ave, Ozark, MO 65721

...

$199,900

- 1,595 Sq Ft
- 2 Baths
- 3 Beds

609 Rockridge Rd, Sparta, MO 65753

Nearly 3 acres of your own private oasis! No neighbors in sight, just you, your animals, and peace and quiet! ... Come

...

609 Rockridge Rd, Sparta, MO 65753

...

- $35,980 per Acre
- 5.00 Acres
- Land

2 B Gracewood Ln, Ozark, MO 65721

...

/4

$189,900

- $37,980 per Acre
- 5.00 Acres
- Land

1 C Gracewood Ln, Ozark, MO 65721

Take a look at this perfect building spot for your dream home! This 5 Acre Lot (Tract 1C) would be ideal to build your dream home that you always wanted and its located just minutes from the city, shopping, and schools. What a find! You must see to appreciate the private setting, location and neighborhood. Whether you're looking for a peaceful escape or an investment in a growing community, this

Larisa Zubku Springfield Realty Experts

1 C Gracewood Ln, Ozark, MO 65721

/4

$189,900

- $37,980 per Acre
- 5.00 Acres
- Land

1 B Gracewood Ln, Ozark, MO 65721

Take a look at this perfect building spot for your dream home! This 5 Acre Lot (Tract 1B) would be ideal to build your dream home that you always wanted and it's located just minutes from the city, shopping, and schools. What a find! You must see to appreciate the private setting, location and neighborhood. Whether you're looking for a peaceful escape or an investment in a growing community, this

Larisa Zubku Springfield Realty Experts

1 B Gracewood Ln, Ozark, MO 65721</content>
</result>
---


### Turn 118 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [26247 St Highway, Ava, MO 65608 | MLS #60328754](https://www.compass.com/homedetails/26247-St-Highway-Ava-MO-65608/2ETOEZ_pid/)
2. [10751 Country Rd # AK541, Ava, MO 65608 — USDA Eligible](https://usdaproperties.com/property/mo/65608/9147891030/)
3. [3627 County Road 542, Ava, MO 65608 — USDA Eligible](https://usdaproperties.com/property/mo/65608/9476497062/)
4. [44 HIGH COUNTRY DR, MARSHFIELD, MO 65706 | REMAX](https://www.remax.com/mo/marshfield/home-details/44-high-country-dr-marshfield-mo-65706/7276025504265999679/M00000748/60313064)
5. [1763 State Highway Dd, Ava, MO 65608 | Realty.com](https://www.realty.com/homedetails/1763-state-highway-dd-ava-mo-65608)

Synthesis:
Best current match: 26247 St Highway, Ava—3 bed, unfinished full basement, 5 acres, listed at $245,000 [1]. For under $225,000, 10751 Country Rd AK541, Ava has an unfinished basement and 8.9 acres for $157,900, but is pending [2]. The 2-acre 3627 County Rd 542 is $99,900 but has no basement [3].

Highlights:
<result id="1">
<title>26247 St Highway, Ava, MO 65608 | MLS #60328754</title>
<url>https://www.compass.com/homedetails/26247-St-Highway-Ava-MO-65608/2ETOEZ_pid/</url>
<content>26247 St Highway, Ava, MO 65608 | MLS #60328754

26247 St Highway

$245,000

3 beds 1 bath 1,144 sqft$214/sqft

26247 St Highway, Ava, MO 65608

View listing location on map

## Description

Country home on 5 acres in the Missouri Ozarks, just 4 miles from Mansfield, offering a 3-bedroom, 1-bath home with an unfinished basement, a new well, and plenty of opportunity for buyers looking for acreage, a renovation project, or a place to make their own in southern Missouri. Built in 1995, the home offers 1,144 square feet of finished living space with an additional 1,144-square-foot unfinished basement featuring a garage door for easy access. Whether you need extra storage, workshop space,... Country home on 5 acres in the Missouri Ozarks, just 4 miles from Mansfield, offering a 3-bedroom, 1-bath home with an unfinished basement, a new well, and plenty of opportunity for buyers looking for acreage, a renovation project, or a place to make their own in southern Missouri. Built in 1995, the home offers 1,144 square feet of finished living space with an additional 1,144-square-foot unfinished basement featuring a garage door for easy access. Whether you need extra storage, workshop space, or plan to finish the lower level, the basement provides plenty of possibilities. The home also features a metal roof, and a brand-new well. The 5-acre tract has been recently partially cleared, creating a balance of open ground and timber while leaving plenty of room for future improvements. An existing concrete pad provides a great location for a future shop or detached garage. With some additional clearing, the property has the potential for seasonal views of the surrounding Ozark hills. Located just minutes from Mansfield, you'll enjoy the convenience of local shopping, schools, restaurants, and healthcare while living in the countryside.

...

LISTING UPDATED: 07/22/2026 11:11 AM

...

Status

Active

MLS #

Days on Market

9733

Taxes

$571 / year

...

-

Condo/Co-op Fees

-

Property Type

Single Family

MLS Type

Residential / Single Family Residence

Year Built

1995

Lot Size

5.00 AC / 217,800 SF

County

Douglas County

...

- Basement: Unfinished, Full

- Has Basement: Yes
- Bathrooms Full: 1</content>
</result>

<result id="2">
<title>10751 Country Rd # AK541, Ava, MO 65608 — USDA Eligible</title>
<url>https://usdaproperties.com/property/mo/65608/9147891030/</url>
<content># 10751 Country Rd # AK541

Ava, MO 65608

 

$157,900

10751 Country Rd # AK541, Ava, MO

✓ USDA Eligible$0 down payment may be available

Pending

📅 Listed 2026-10-01

## Why USDA?

- $0 down payment
- Competitive interest rates
- Low & no-PMI programs
- Flexible credit options

2 Bedrooms 1 Bathrooms 1,200 Sq Ft

## About This Property

Country home for sale in Ava Mo on 8.9-acre. This property features wooded acreage and Little Beaver Creek running along one side of the property. The 2-bedroom, 1-bath home offers central heat and air, a metal roof, and all appliances stay, making it move-in ready.The unfinished basement provides additional space and includes a non-conforming bedroom (no closet), utility room, stand-up shower, and vanity, offering plenty of potential for storage, hobbies, or future finishing. Outside, you'll find a storage shed and a deck that wraps along two sides of the home, creating the perfect spot to relax and enjoy the peaceful surroundings and wildlife.

## Price analysis

Asking price$157,900 ▼ $78,850 33.3% below the average estimate Avg. estimated value$236,750

| Source | Estimate | Range | As of |
| --- | --- | --- | --- |
| Collateral Analytics | $285,000 | $222,300–$347,700 | 2026-09-15 |
| Cotality™ | $188,500 | $138,700–$238,300 | 2026-09-08 |

Automated value estimates from third-party providers — not appraisals, and often less reliable for rural homes with few comparable sales. For informational purposes only.

## Property Details

Type
: Single Family
Lot size
: 8.90 acre lot
Price / sq ft
: $132
Stories
: 1
Garage
: 1-car
Annual tax
: $558
ZIP code
: 65608

...

- Basement Features: Unfinished, Partial

...

| Date | Event | Price |
| --- | --- | --- |
| 2026-10-01 | Listed | $157,900 |
| 2026-07-01 | Listing removed | $0 |
| 2026-06-29 | Listed | $157,900 |</content>
</result>

<result id="3">
<title>3627 County Road 542, Ava, MO 65608 — USDA Eligible</title>
<url>https://usdaproperties.com/property/mo/65608/9476497062/</url>
<content># 3627 County Road 542

Ava, MO 65608

 

$99,900

3627 County Road 542, Ava, MO

✓ USDA Eligible$0 down payment may be available

📅 Listed 2026-08-11

## Why USDA?

- $0 down payment
- Competitive interest rates
- Low & no-PMI programs
- Flexible credit options

3 Bedrooms 1 Bathrooms 1,110 Sq Ft

## About This Property

Escape to the peaceful countryside of the Missouri Ozarks at 3627 County Road 542 in Ava. Set on 2 private acres, this property offers the peace & tranquility of rural living--mature trees and a yard filled with flowering shrubs, bushes, hibiscus, trumpet vine, crepe myrtles and many other plants that bring color and life to the landscape. A white picket fence with a lattice arbor frames part of the yard, while the surrounding woods and open ground create a true country setting.The home is a 1 story home with a loft & features tan metal siding, a metal roof, and a covered front porch featuring white lattice, picket railing and a wooden ramp for easy access. Inside you'll find two living areas with plenty of character, including hardwood, vinyl & laminate floors throughout the home, wood paneling, several ceiling fans and a distinctive stone fireplace surround. The large open kitchen provides ample cabinet and counter space under bright windows and is ready for a full update. There are three total bedrooms (please note that two are non-conforming due to the lack of closets). The single large bathroom conveniently includes the washer/dryer hookups and offers a tub/shower combination along with good natural lighting. Out back you will find a nice white metal workshop with electric & its own ramp. It's ready for all your hobbies, tools, projects or just use it for storage. While the home is a true fixer-upper that needs updates, cosmetic refreshes and TLC throughout, it remains livable in its current condition allowing you to move in and improve it at your own pace. Whether you're looking for a hands-on project with acreage, a quiet Ozarks retreat, or the chance to create your ideal country homestead, this property delivers space, a nice workshop and plenty of room to grow. Bring your vision and make it your own! This one is sure to sell quickly!

## Price analysis

Asking price$99,900 ▲ $450 0.5% above the average estimate Avg. estimated value$99,450

| Source | Estimate | Range | As of |
| --- | --- | --- | --- |
| Quantarium | $99,899 | $84,914–$114,883 | 2026-10-07 |

...

## Property Details

Type
: Single Family
Lot size
: 2.00 acre lot
Price / sq ft
: $90
Stories
: 1
Annual tax
: $236
ZIP code
: 65608

...

### Land Info

- Lot Description: Acreage, Horses Allowed, Few Trees, Level, Cleared, Landscaping
- Lot Size Acres: 2.0
- Lot Size Square Feet: 87120

...

- Source Listing Status: Active
- County: Douglas

...

### Building and Construction

- Total Square Feet Living: 1110
- Year Built: 1948
- Above Grade Finished Area: 1110
- Attic: Access Only:No Stairs
- BelowGradeFinishedArea: 0
- Building Area Total: 1110</content>
</result>

<result id="4">
<title>44 HIGH COUNTRY DR, MARSHFIELD, MO 65706 | REMAX</title>
<url>https://www.remax.com/mo/marshfield/home-details/44-high-country-dr-marshfield-mo-65706/7276025504265999679/M00000748/60313064</url>
<content>44 HIGH COUNTRY DR, MARSHFIELD, MO 65706 | REMAX

$315,000

# 44 HIGH COUNTRY DR, MARSHFIELD, MO 65706

3 

3 

2,282 sq ft

Listed by Complete Realty Sales & Mgmt, Jessica Wutke

Status: Active

## Property description for 44 High Country Dr, Marshfield, MO 65706

This ranch-style basement home, built in 2008, offers convenient country living on 3.09 open acres. The main level features a spacious primary bedroom with en-suite bath, additional bedroom, a convenient half bath, along with two separate living areas, and an open kitchen...ideal for entertaining or everyday living. The basement adds even more space with an additional bedroom, bathroom, and a third living area. Electric heat is supplemented by a backup wood furnace located in the basement. The property is perfectly suited for a hobby farm or rural lifestyle, complete with a 60x80 barn, a 40x45 shop with three horse stalls (both barns equipped with electric), and an additional 8x10 storage building. Conveniently located on blacktop frontage and just minutes from Interstate 44, this property combines space, functionality, and accessibility.

### QUICK OVERVIEW

- Built in 2008
- $138 / Sq Ft
- Central Air
- Electric, Wood
- 78 Days on website
- 3.09 acres lot

...

### EXTERIOR AND LOT

Lot Features

- Pasture
- Level

Lot Size Acres

3.09

Lot Size Square Feet

134600

...

City

Marshfield

County Or Parish

Webster</content>
</result>

<result id="5">
<title>1763 State Highway Dd, Ava, MO 65608 | Realty.com</title>
<url>https://www.realty.com/homedetails/1763-state-highway-dd-ava-mo-65608</url>
<content>## The 65608 market

Homes for sale

47

Median list price

$319,000

View all 38 photos

+35 photos

$269,900

1763 State Highway Dd, Ava, MO 65608

$269,900 Active

# 1763 State Highway Dd, Ava, MO 65608

Est. $1,827/mo Get pre-qualified $180/sqft · 56 days on Realty

2

Beds

1

Baths

1,500

Sqft

2013

Built

$180

$/Sqft

56

Days on Realty

## About this 2 bedroom 1 bath house

Unique 1500 sq ft 2013 earth berm home situated on 13.2 wooded ac.approx 1mi from creek access and 2 mi from Mark Twain forest. Abundance of deer and turkey. Featuring a large open concept living, kitchen and dining area, highlighted by durable tile floors and concrete counter tops. Huge 15x7 walk-in pantry. Water heater is 4 yrs old. Wood stove, mini split H/A and baseboard heat. Additional 15x7 storage with shelving. Walk in shower. Home is pre-wired for solar. Oversized front patio for outdoor cooking and entertaining and enjoy the picturesque view!! 3/4 of property is fenced. Large level garden area, chicken coop and goat barn. 1 car garage/workshop. Additional 2007 680 sq ft apartment would be ideal to rent. 11x9 Bd does not have closet. 2nd room is 11x9 could be used for study etc. LR/Kit is 17x 19. 20x10 storage rm. New mini split H/A. Apt needs floor coverings and windows trimmed.

- Listing agent

...

Southern Missouri Regional MLS · Listing SOM60333791

...

## Exterior & lot

Architectural style Berm Lot size 13.2 acres Garage 1 Private pool No Features Rain Gutters

...

### Homes on the

...

Median list price

$227,500

Homes for sale</content>
</result>
---


### Turn 119 (Function)
[tool_response]
# Content from https://springfieldmohomesforsale.com/homes/3822-e-state-highway-aa-springfield-mo-65803-60338505/

Page image: https://listings-api.springfieldmohomesforsale.com/photos/20261110211107913272000000/6afb33347d55039b24405044/full.jpg

3822 E State Highway Aa, Springfield, MO 65803 | 3 Bed, 2 Bath | $250,000 | AREG

1 / 21 View all 21 photos

 Active Listed 8 days ago · MLS #60338505 

$250,000 

# 3822 E State Highway Aa, Springfield, MO 65803

Bedrooms

3

Bathrooms

2

Square feet

1,461

Lot

2 ac

- Built 1964
- 1-car garage
- Main-level primary
- No HOA
- Springfield schools

## Compared to similar homes

Listed at $171 per square foot, about 46% above the $117/sq ft median of 3 similar homes for sale or under contract in the N/A subdivision.

3 listings (0 under contract) in the N/A subdivision: single family residence, 3 bedrooms, 1.5–2.5 baths, 1,168–1,754 sq ft, 1–3 acres. Days on market is the median for the 3 still for sale. List prices from the MLS, not sold prices. Comparison by Albers Real Estate Group. Questions about the price? Call or text our team at 417-413-4305 (+14174134305).

## Ask about this home

Ask about this home, the neighborhood, or how buying works. Instant answers from our AI, with a local Realtor when you want one.

## About this home

Welcome to this thoughtfully updated 3-bedroom, 2-full-bath brick ranch on 2 acres in Springfield, MO. Offering convenient single-level living with major mechanical and cosmetic improvements already completed, this home is move-in ready and built for peace of mind.Inside, you will find fresh paint throughout the bathroom, kitchen cabinets, and trim, paired with durable laminate flooring installed in the kitchen in 2023. The laundry room and full bathroom off the kitchen were nicely remodeled in Spring 2024. An energy-saving attic fan adds extra comfort, and the refrigerator stays with the home. The major systems have been extensively updated for the next owner. The property features a brand-new roof installed in August 2026, all-new PEX plumbing, and a 2024 tankless water heater. Even the garage has been refreshed with a 2025 garage door opener and a new garage door spring installed in September 2026. Enjoy the space and privacy of a 2-acre lot while staying just minutes from Springfield conveniences.

## Facts and features

Interior

Levels
: One
Basement
: None
Fireplace
: Yes
Flooring
: Laminate, Stone, Wood
Appliances
: Electric Cooktop, Built-In Electric Oven, Microwave, Tankless Water Heater, Refrigerator, Dishwasher
Laundry
: Main Floor
Features
: W/D Hookup, Laminate Counters, Walk-In Closet(s)

Exterior and lot

Garage
: 1 spaces
Parking
: Driveway, Garage Faces Front
Lot
: 2 acres
Lot features
: Acreage, Level, Cleared
Roof
: Composition
Construction
: Brick

Utilities

Sewer
: Septic Tank
Water
: Private Well
Heating
: Forced Air
Cooling
: Attic Fan, Ceiling Fan(s), Central Air

Cost and details

Taxes
: $1,122/yr (2025)
HOA / COA dues
: None
Financing the seller will consider
: Cash, VA, FHA, Conventional
Year built
: 1964
Type
: Single Family Residence
Style
: Ranch
Subdivision
: N/A
County
: Greene

## Good to know

- ### Internet

- Fiber up to 1 Gbps: Total HighSpeed Internet Solutions
- Fixed wireless up to 400 Mbps: AT&T, T-Mobile, Total HighSpeed Internet Solutions, Verizon and 1 more

What providers report for this area. Ask them about this exact address.
- ### USDA loan

Not in a USDA-eligible area, so USDA home loans aren’t available here.
- ### Flood zone

Not in a FEMA high-risk flood zone (Zone X, minimal risk).
- ### City limits

Outside city limits (unincorporated Greene County).
- ### Water and sewer

Water: Private Well · Sewer: Septic Tank
- ### Utility costs

City Utilities can show this address’s utility usage and costs for the last 12 months.

Look up past utility costs (City Utilities Average Bill Report, opens in a new tab)
- ### Assigned schools

Springfield schools

- SGF-Pleasant View
- SGF-Pleasant View
- SGF-Hillcrest

Look up state report cards (Missouri DESE, opens in a new tab)

On the state site, pick the Springfield district, then the school. Assignments can change, so confirm with the district.

Internet comes from the FCC National Broadband Map (data as of June 2026). Flood zone, USDA and city limits come from public FEMA, USDA and Census maps for this home’s map location; water, sewer and schools come from the MLS listing. Map lines can be off near a boundary, so confirm with your lender, a flood certificate or the city before you buy.

## Estimated payment

—/mo

Principal and interest

Property tax

Homeowners insurance (est.)

—

Mortgage insurance (PMI)

—

Loan amount —. Rate: Freddie Mac weekly national average for this loan term, week of Nov 19, 2026. Tax: from the MLS listing. Insurance: estimated at 0.75% of the price per year. See loan programs in Springfield

## Location

### Map

Open in Google Maps (opens in a new tab)

### Neighborhood

N/A

### How far is it?

- Downtown Springfield (Park Central Square) 7.3 mi
- Mercy Hospital Springfield 8.7 mi
- Cox Medical Center South 11 mi
- Missouri State University 7.4 mi
- Springfield-Branson National Airport 10 mi

Straight-line miles. Driving distance is longer.

## Quick answers

### What school district is 3822 E State Highway Aa in?

3822 E State Highway Aa is in the Springfield school district, according to the MLS listing. The assigned high school is SGF-Hillcrest.

### Is it on city sewer?

No, it has a septic system. The MLS lists the sewer as: Septic Tank.

### Is there an HOA?

No. The listing shows no homeowners association.

### What kind of loan can I use on this home?

The seller will consider Cash, VA, FHA and Conventional offers, according to the MLS listing. Whether a specific loan works also depends on your lender and the appraisal.

### How long has it been on the market?

It has been listed for 8 days.

### Is 3822 E State Highway Aa in a flood zone?

No. FEMA's flood map shows this home's map location outside high-risk flood zones (Zone X, minimal risk).

### What internet is available at 3822 E State Highway Aa?

The FCC National Broadband Map shows these for the area: Fiber up to 1 Gbps: Total HighSpeed Internet Solutions; Fixed wireless up to 400 Mbps: AT&T, T-Mobile, Total HighSpeed Internet Solutions, Verizon and 1 more. Check with providers for this exact address.

### Is 3822 E State Highway Aa eligible for a USDA loan?

No. USDA's eligibility map shows this location outside USDA-eligible areas.

### Is it inside city limits?

No. The MLS lists 3822 E State Highway Aa as outside city limits.

### Is this home priced high or low for the area?

Higher than average. It is listed at $171 per square foot, about 46% above the $117/sq ft median of 3 similar homes for sale or under contract in the N/A subdivision. Price per square foot doesn't capture condition, updates or the lot, so use it as a starting point.

Listing courtesy of ReeceNichols - Springfield · (417) 883-6666

Listing data last updated November 23, 2026 at 8:12 pm CST. Source: Southern Missouri Regional MLS (SOMO). MLS #60338505.

## 21 photos of 3822 E State Highway Aa

3U5A0690

3U5A0685

3U5A0795

3U5A0791

3U5A0805

3U5A0725

3U5A0731

3U5A0736

3U5A0740

3U5A0751

3U5A0761

3U5A0770

3U5A0776

3U5A0781

3U5A0716

3U5A0721

3U5A0810

3U5A0784

3U5A0815

3U5A0700

3U5A0706

 417-413-4305 (4174134305) zac@albersrealestategroup.com Fair Grove & Springfield, MO

### Turn 120 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.reecenichols.com/realestate/details/78421593/357-fordland-hills-drive-fordland-mo-65652"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.compass.com/homedetails/26247-St-Highway-Ava-MO-65608/2ETOEZ_pid/"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Check Sparta Rockridge listing for basement, acres, and construction type.","search_term":"609 Rockridge Rd Sparta MO 65753 basement acres listing"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Drive times from Ozark to Fordland and Ava.","search_term":"drive time Ozark MO to Fordland MO minutes Ava MO"}
- namespace: cursor
- toolName: WebSearch

### Turn 121 (Function)
[tool_response]
# Content from https://www.reecenichols.com/realestate/details/78421593/357-fordland-hills-drive-fordland-mo-65652

Page image: https://content.mediastg.net/dyna_images/mls/10558/430610.jpgx?h=1000&d=2026-11-11T14:27:38.1230000

See All 55 Photos

- 7M4A4258
- DJI_0925
- 7M4A4238
- DJI_0923
- DJI_0944-Edit
- 7M4A4246
- 7M4A4262
- 7M4A4266
- 7M4A4270
- 7M4A4278
- 7M4A4290
- 7M4A4301
- 7M4A4311
- 7M4A4312
- 7M4A4319-Edit
- 7M4A4327
- 7M4A4328
- 7M4A4336-Edit
- 7M4A4341
- 7M4A4347-Edit
- 7M4A4350-Edit
- 7M4A4355-Edit
- 7M4A4362-Edit-Edit
- 7M4A4368
- 7M4A4371-Edit
- 7M4A4376-Edit
- 7M4A4381
- 7M4A4386-Edit
- 7M4A4387-Edit
- 7M4A4395-Edit
- 7M4A4396-Edit
- 7M4A4401-Edit
- 7M4A4407-Edit
- 7M4A4411-Edit
- 7M4A4414-Edit
- 7M4A4418-Edit
- 7M4A4423-Edit
- 7M4A4430
- 7M4A4438
- 7M4A4440-Edit
- 7M4A4447-Edit
- 7M4A4450-Edit
- 7M4A4457
- 7M4A4461
- 7M4A4465-Edit
- 7M4A4469
- 7M4A4473
- DJI_0908
- DJI_0914
- DJI_0932-Edit
- DJI_0933-Edit-Edit
- DJI_0957
- DJI_0963
- DJI_0965
- DJI_0979

# 357 Fordland Hills Drive Fordland, MO 65652

Single Family · 4 Beds · 2 Full Baths · 2,922 Sq. ft. | 4.30 Acres

$269,900 Active 

## 357 Fordland Hills Drive Overview

Visits:
: 212

Embrace the tranquil charm of country living with this exceptional 4.3-acre retreat in beautiful Fordland, Missouri! Surrounded by a private, lush border of mature trees, this serene property offers a peaceful sanctuary rich with wildlife, flowers, fruits, and berries galore. Plus this property has its own private well! Perfectly timed to welcome you home for the holidays, this unique walkout basement residence spans a spacious 2,900 square feet, thoughtfully designed with distinct living zones. Whether you are looking for multigenerational living, space to work from home, home school or an incredible investment layout, each floor is beautifully equipped to serve as a self-contained living space. Inside, you will find 4 bedrooms and 2 baths anchored by beautiful contemporary vinyl plank flooring and structured ceiling details. The main level offers a bright, welcoming flow, while the second living area features its own comfortable setup, secondary kitchenette space, and separate laundry hookups. Outdoors, the home boasts multi-level spaces to unwind, including an expansive covered wood deck complete with overhead fans and privacy shades--ideal for peaceful morning coffees, listening to the birds, or entertaining family and friends.

## 357 Fordland Hills Drive Facts & Features

- Type Single Family
- Sq. ft. 2,922
- Price/Sq.ft.$92
- Lot 4.30 Acres

## Details

### General

#### Association/HOA

- Association: No
- Home Owners/Condo Owners Association: None

#### School Information

- Elementary School: Fordland
- Middle Or Junior School: Fordland
- High School: Fordland

#### Listing Information

- Foreclosure/Short Sale: No
- List Price/Fin SqFt: $92.37

#### Building Information

- New Construction: No
- Year Built: 2003

#### Location/Region

- County Or Parish: Webster
- Subdivision Name: N/A

#### Building Exterior/Construction

- Architecture: 1 Story: Yes

#### Tax Information

- Inside City Limits: No
- Tax Annual Amount: $1,005.57

#### General Information

- Parcel Number: 194017000000003020
- Propane Tank: Yes
- Property Sub Type: Single Family Residence
- Property Type: Residential
- Vacation Rental: No

### Interior

#### Building Information

- Basement: Yes
- Basement: Full: Yes
- Basement Type: Finished: Yes
- Basement Type: Walk-Out Access: Yes

#### Parking Information

- # Detached Carport Spaces: 1.0
- Garage: Yes

#### Beds/Baths

- Bathrooms Full: 2
- Bathrooms Half: 0
- Bathrooms Total: 2
- Bedrooms Total: 4

#### Building Interior

- Building Area Total: 2922.0
- Shop Building Features: Shop Building: No

#### General Information

- Accessibility Features: Accessible Approach with Ramp
- Appliances: Free Standing Stove: Propane,Refrigerator,Dishwasher,Free Standing Stove: Electric
- Cooling Source: Electric: Yes
- Fireplace: No
- Heating Source: Electric: Yes
- Heating Source: Propane: Yes
- Living Area: 2822.0
- Rooms Total: 0
- Stories: 1

### Exterior

#### Lot Information

- Lot Size Acres: 4.3
- Lot Size Area: 4.3
- Lot Size Square Feet: 187308.0
- Lot Size Units: Acres
- Water Source: Well - Private

#### Waterfront/View

- Water Body Name: None
- Waterfront View: None
- Waterfront: No

#### General Information

- Lake/River/Creek: None
- Sewer: Septic Tank

## 357 Fordland Hills Drive Neighborhood

### Community

#### 65652 (Fordland) Demographics

44 Median Age

53 Population Density (per sq. mile)

25% College Educated

$48,802 Estimated Median Income

1,043 Estimated Total Home Owners

257 Estimated Total Renters

80% / 20% Estimated Owner / Renter Divide

2 Estimated Average Household Size

Community data courtesy of LiveBy, Inc.

### Schools

#### Elementary Schools

Public

Fordland Elementary

- Grades: PK - 05
- Enrollment: 300

#### Middle Schools

Public

Fordland Middle

- Grades: 06 - 08
- Enrollment: 150

#### High Schools

Public

Fordland High

- Grades: 09 - 12
- Enrollment: 200

School data courtesy of LiveBy, Inc. School ratings are based on a scale of 1-5, with 5 being the highest rating and 1 being the lowest rating.

## 357 Fordland Hills Drive Monthly Cost

### $1,365 Estimated Monthly Cost*

## 357 Fordland Hills Drive Market Data

### Based on the last 30 days in this zip code

$521,068 Average List Price

$205 Average Price per Square Foot

1 Properties Sold

83 Average Days on Market

57 Properties for Sale

Calculations provided by Reliance Network

## 357 Fordland Hills Drive History

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 10/30/2026 Source: Southern Missouri MLS | Added to Database | October 30, 2026 | |

 Email Us (clientcare@reecenichols.com) 913.945.3704 (9139453704)

### Turn 122 (Function)
[tool_response]
Error fetching URL https://www.compass.com/homedetails/26247-St-Highway-Ava-MO-65608/2ETOEZ_pid/: Error fetching URL, status code: 406 Not Acceptable

### Turn 123 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [N/a in Sparta | 3 Beds Residential  $199,900 MLS# 60293080 | Sparta Residential   | Sparta Real Estate](https://www.bransonhouse.com/listings/view/residential/60293080)
2. [609 Rockridge Rd, Sparta, MO 65753 | RealtyTrac](https://www.realtytrac.com/p/rockridge-rd-sparta-mo-65753-214774277/)
3. [Christian County MO Homes under $200,000](https://www.homes.com/christian-county-mo/under-200k/)
4. [Rockridge Rd, Sparta, MO 65753 | Owner & Property Records - NeighborWho](https://www.neighborwho.com/Rockridge-Rd-Sparta-MO-addresses/)
5. [206 Rockridge Rd, Sparta, MO 65753 | RealtyTrac](https://www.realtytrac.com/p/rockridge-rd-sparta-mo-65753-211193881/)

Synthesis:
609 Rockridge Rd, Sparta, MO 65753 has no basement and sits on 2.87 acres. It is a 1984 manufactured/mobile home with 3 bedrooms, 2 baths, and 1,595 sq ft; the listing was sold July 31, 2025. [1][2]

Highlights:
<result id="1">
<title>N/a in Sparta | 3 Beds Residential  $199,900 MLS# 60293080 | Sparta Residential   | Sparta Real Estate</title>
<url>https://www.bransonhouse.com/listings/view/residential/60293080</url>
<content>N/a in Sparta | 3 Beds Residential $199,900 MLS# 60293080 | Sparta Residential | Sparta Real Estate

# Sparta Real Estate

 

 1 Photos

 

 $199,900 | 3 beds | 2 full baths | N/A half baths | 1,595 sqft 

 $199,900 No Recent Price Change 

 609 Rockridge Road Sparta, MO 65753 

- 3 Beds
- 2 Full Baths
- N/A Half Baths
- 1,595 SqFt
- 1984 Year Built
- 2.87 Acres

- MLS# 60293080
- Residential
- Manufactured On Land
- Sold

- Approx Time on Market 3 months, 3 days
- Area Christian
- County Christian
- Subdivision N/a

Overview

Nearly 3 acres of your own private oasis! No neighbors in sight, just you, your animals, and peace and quiet! Remodel will be finished before closing. Come view this home to see the endless possibilities for yourself! With 3 sheds on property and one has electric to it, your projects could begin immediately! Some of the items that have been updated or replaced are flooring, paint, kitchen, some fixtures, and bathroom. Siding to be completely replaced as well!

#### Sale Info

Listing Date: 04-27-2025

Sold Date: 07-31-2025

Aprox Days on Market: 3 month(s), 3 day(s)

Listing Sold: 1 Year(s), 1 month(s), 10 day(s) ago

#### Association Fees / Info

Association Type: None 

Hoa: No 

#### **Building Info

Basement: No 

Construction: No 

Building Area Total: 1595 

Architecture: Country 

Structure Type: Manufactured House 

Roof: Metal 

Construction Materials: Vinyl Siding 

Foundation: Block 

Fireplace Type: None 

Levels: One 

Stories: 1 

#### Exterior Features

Fencing: Barbed Wire 

Patio and Porch: Deck 

Window Features: Mixed 

Pool Features: Above Ground, Private 

Shop Building Features: Electric 

#### Financial

Som Price Disclosed: $ 

Som Price Per Square Foot: $125.33 

#### Garage / Parking

Garagetype: Paved 

Garage: No 

Attached Garage: No

...

#### Interior Features

Fireplaces: No 

Flooring: Carpet, Luxury Vinyl 

Appliances: Free-Standing Propane Oven 

#### Lot Info

Lot: Acreage, Wooded/Cleared Combo, Mature Trees 

Acres: 2.87 

#### Marina Info

Docks Dock Slip: No 

#### Misc

Above Grade Finished Area: 1595 

Insidecitylimits: No 

#### Other

Som Propane Tank: Yes 

Som Propane Tank Ownership: Owned 

Other Structures: Outbuilding, Other, Storage Shed 

Foreclosure: No 

#### Property Info

Year Built: 1984 

View: No 

Road Surface: Asphalt, Gravel 

County: Christian

...

#### Sqft Info

Sqft: 1595

...

Heating: Baseboard, Central, Wall Furnace

...

Listings courtesy of Coldwell Banker Lewis & Associates 

 On bransonhouse.com since Sun, Apr 27th 2025 No Property History recorded for this listing. 

The MLS Data on this Real Estate Website was last updated on 09-10-2026 9:25 AM EST .</content>
</result>

<result id="2">
<title>609 Rockridge Rd, Sparta, MO 65753 | RealtyTrac</title>
<url>https://www.realtytrac.com/p/rockridge-rd-sparta-mo-65753-214774277/</url>
<content>609 Rockridge Rd, Sparta, MO 65753 | RealtyTrac

## $--

3 beds

1 baths

1,595 sqft

125,017 sqft lot

# 609 Rockridge Rd, Sparta, MO 65753

Off Market

Mobile

Home type

--

Price / sqft

1984

Year built

#### Interior Details

Square Feet

- 1595

Bedrooms

- 3

Bathrooms

- 1

Heating

- Has Heating:

No
- Heating Type:

N/A

Cooling

- Has Cooling:

No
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

Basement (unspecified)

Flooring

- Has Flooring:

No
- Flooring Type:

N/A

Fireplace

- Has Fireplace:

Yes
- Fireplace Type:

N/A

#### Property Details

Lot Size

- 125017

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

...

Style</content>
</result>

<result id="3">
<title>Christian County MO Homes under $200,000</title>
<url>https://www.homes.com/christian-county-mo/under-200k/</url>
<content># Christian County MO Homes under $200,000

...

/39

$199,900

- 1,595 Sq Ft
- 2 Baths
- 3 Beds

609 Rockridge Rd, Sparta, MO 65753

Nearly 3 acres of your own private oasis! No neighbors in sight, just you, your animals, and peace and quiet! Remodel will be finished before closing. Come view this home to see the endless possibilities for yourself! With 3 sheds on property and one has electric to it, your projects could begin immediately! Some of the items that have been updated or replaced are flooring, paint, kitchen, some

Naomi Tate Coldwell Banker Lewis & Associates

609 Rockridge Rd, Sparta, MO 65753</content>
</result>

<result id="4">
<title>Rockridge Rd, Sparta, MO 65753 | Owner & Property Records - NeighborWho</title>
<url>https://www.neighborwho.com/Rockridge-Rd-Sparta-MO-addresses/</url>
<content>609 Rockridge Rd Sparta, MO 65753 

POSSIBLE OWNERS & RESIDENTS

***** *******

FEATURES

2.4K sq ft

2.87 acres

Built in 1984

$28,500 est.

$296/yr taxes

 Learn more about the property listed at 609 Rockridge Rd. This property was built in 1984 on a 2.87 acres lot in Christian County. The estimated property taxes are $296/yr.</content>
</result>

<result id="5">
<title>206 Rockridge Rd, Sparta, MO 65753 | RealtyTrac</title>
<url>https://www.realtytrac.com/p/rockridge-rd-sparta-mo-65753-211193881/</url>
<content>## $399,256

Est. Value

3 beds

1 baths

1,733 sqft

45,738 sqft lot

# 206 Rockridge Rd, Sparta, MO 65753

Off Market

Single Family

Home type

230.38

Price / sqft

1992

Year
...
Basement

- Has Basement:

No
- Basement Type:

Basement (unspecified)</content>
</result>
---


### Turn 124 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Distance between Fordland, MO and Branson, MO](https://www.distance-cities.com/distance-fordland-mo-to-branson-mo)
2. [Ozark - Fordland driving directions - journey, distance, time and costs – ViaMichelin](https://www.viamichelin.co.uk/routes/results/ozark-65721-_-missouri-united_states_of_america-to-fordland-65652-_-missouri-united_states_of_america)
3. [Distance between Ozark, MO and Ava, MO](https://www.distance-cities.com/distance-ozark-mo-to-ava-mo)
4. [Distance from Fordland, MO to Ava, MO](https://www.travelmath.com/distance/from/Fordland,+MO/to/Ava,+MO)
5. [Drive Time Between Two Addresses: Free Drive Time Calculator | InstaMaps](https://get-instamaps.com/tools/drive-time-calculator)

Synthesis:
Ozark, MO to Fordland, MO is about 28 minutes by car. [1]

Highlights:
<result id="1">
<title>Distance between Fordland, MO and Branson, MO</title>
<url>https://www.distance-cities.com/distance-fordland-mo-to-branson-mo</url>
<content>Distance between Fordland, MO and Branson, MO

## Distance

52 mi

## Time

1 hour 4 mins

...

There are 38.68 miles from Fordland to Branson in southwest direction and 52 miles (83.69 kilometers) by car, following the US-60 route.

Fordland and Branson are 1 hour 4 mins far apart, if you drive non-stop .

This is the fastest route from Fordland, MO to Branson, MO. The halfway point is Ozark, MO.

...

### Closest City or Town to Halfway Point

The closest town to the halfway point is Ozark, MO, situated 27 miles from Fordland, MO and 29 miles from Branson, MO. It would take 28 minutes to go from Fordland to Ozark and 29 minutes to go from Branson to Ozark.</content>
</result>

<result id="2">
<title>Ozark - Fordland driving directions - journey, distance, time and costs – ViaMichelin</title>
<url>https://www.viamichelin.co.uk/routes/results/ozark-65721-_-missouri-united_states_of_america-to-fordland-65652-_-missouri-united_states_of_america</url>
<content># Ozark - Fordland driving directions - journey, distance, time and costs – ViaMichelin

Ozark Fordland driving directions. Distance, cost (tolls, fuel, cost per passenger) and journey time, based on traffic conditions

## Return route 

- Itinerary Fordland Ozark 

## How to get from Ozark to Fordland? 

With ViaMichelin you can calculate your route from Ozark to Fordland by car or motorbike. Find the distance from Ozark to Fordland, the estimated travel time with the impact of road traffic in real time, as well as the cost of your journey (toll charges and fuel costs).

...

## How far is Ozark from Fordland? 

ViaMichelin shows the exact distance between Ozark and Fordland, based on the route selected. ViaMichelin will help you to determine the best route based on various options and, by default, offer two to three routes with varying costs, distances and journey times. Some routes (e.g. the cheapest) may suggest quieter roads or avoiding tolls whilst others will offer a compromise between distance, travel time and cost for your journey between Ozark - Fordland.

## What is the cheapest route from Ozark to Fordland? 

ViaMichelin offers the option of the cheap route for your Ozark - Fordland journey. You can also choose the fast route (in terms of travel time) or the short (in terms of distance covered).</content>
</result>

<result id="3">
<title>Distance between Ozark, MO and Ava, MO</title>
<url>https://www.distance-cities.com/distance-ozark-mo-to-ava-mo</url>
<content>Distance between Ozark, MO and Ava, MO

## Distance

37 mi

## Time

1 hour 4 mins

## Gas Cost

$4 - $7

There are 30.49 miles from Ozark to Ava in east direction and 37 miles (59.55 kilometers) by car, following the MO 14 route.

Ozark and Ava are 1 hour 4 mins far apart, if you drive non-stop .

This is the fastest route from Ozark, MO to Ava, MO. The halfway point is Bruner, MO.

Ozark, MO and Ava, MO are in the same time zone (CDT). Current time in both locations is 1:25 am.

...

## Distance conversions

Checkout the distance in miles, kilometers and nautical miles between Ozark, MO and Ava, MO in this table:

| Distance type | Miles | Kilometers | Nautical miles |
| --- | --- | --- | --- |
| Straight line distance | 30.49 mi | 49.06 km | 26.49 nautical mi |
| Driving distance | 37 mi | 60.20 km | 32.51 nautical mi |</content>
</result>

<result id="4">
<title>Distance from Fordland, MO to Ava, MO</title>
<url>https://www.travelmath.com/distance/from/Fordland,+MO/to/Ava,+MO</url>
<content>Distance from Fordland, MO to Ava, MO

# The distance from Fordland, Missouri to Ava, Missouri is:

### 27 miles / 43 km driving 21 miles / 34 km flying

## Distance from Fordland, MO to Ava, MO

The total driving distance from Fordland, MO to Ava, MO is 27 miles or 43 kilometers.

The total straight line flight distance from Fordland, MO to Ava, MO is 21 miles.

This is equivalent to 34 kilometers or 18 nautical miles.

Your trip begins in Fordland, Missouri. It ends in Ava, Missouri.

Your flight direction from Fordland, MO to Ava, MO is Southeast (132 degrees from North).

The distance calculator helps you figure out how far it is to get from Fordland, MO to Ava, MO. It does this by computing the straight line flying distance ("as the crow flies") and the driving distance if the route is drivable. It uses all this data to compute the total travel mileage.</content>
</result>

<result id="5">
<title>Drive Time Between Two Addresses: Free Drive Time Calculator | InstaMaps</title>
<url>https://get-instamaps.com/tools/drive-time-calculator</url>
<content># Drive Time Between Two Addresses

Real driving time and miles between two addresses, on actual roads. Free drive time calculator, no signup.

From From (address or place) To To (address or place) Get drive time →

...

## How it works

1. 1 Enter where you're starting and where you're going.
2. 2 We route it over the real road network, not a straight line.
3. 3 You get the driving time and distance in miles and km.

...

### How do I find the drive time between two addresses?

Type the start address and the destination above and press Get drive time. We route the trip over real roads and give you the driving time and the distance in miles and km.

### Where do the times come from?

Real road-network routing built on OpenStreetMap roads. It follows actual highways and streets, so the number reflects a route you could really drive.

### Does it include live traffic?

No. Times are for normal traffic, not live. Add a margin for rush hour.</content>
</result>
---


### Turn 125 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find a second Active site-built basement house over 1 acre under $300k within an hour of Ozark.","search_term":"site built ranch walkout basement 3 acres under $300000 Fordland Rogersville Marshfield Seymour MO Active"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm 26247 Ava listing status, septic, and construction type.","search_term":"26247 State Highway Ava MO 65608 listing basement septic Active"}
- namespace: cursor
- toolName: WebSearch

### Turn 126 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [2418 S Farm Road 237, Rogersville, MO 65742 | MLS: 60290813 | LandWatch](https://www.landwatch.com/greene-county-missouri-homes-for-sale/pid/422507429)
2. [1032  Roanoke Lane , Marshfield, MO | MLS# 60332585 | Fox & Riley Real Estate](https://foxandriley.com/mo-real-estate/marshfield/1032-roanoke-lane-mls-60332585)
3. [650 Hidden Pond Drive, Fordland, MO 65652 | Realty.com](https://www.realty.com/homedetails/650-hidden-pond-drive-fordland-mo-65652)
4. [149 Brianna Drive, Seymour, MO 65746 | 3 Bed, 2 Bath | $350,000 | AREG](https://springfieldmohomesforsale.com/homes/149-brianna-drive-seymour-mo-65746-60336723/)
5. [109 Bull Frog Drive, Seymour, MO 65746 - MLS# 60333600 - Coldwell Banker](https://www.coldwellbanker.com/mo/seymour/109-bull-frog-dr/lid-P00800000HH6A5tvybjWivgBQDY0Wrjua2dfXIeI)

Synthesis:
The best match is 2418 S Farm Road 237, Rogersville: a 1978 all-brick home with a full unfinished basement, 3 beds/2.5 baths, 4.32 acres, listed at $230,000; it needs renovation but has a new roof and water heater [1]. No other active listing shown confirms a walkout basement; the Fordland, Marshfield, and Seymour options are ranches on 3 acres but without basements [2][3][4][5][6][7].

Highlights:
<result id="1">
<title>2418 S Farm Road 237, Rogersville, MO 65742 | MLS: 60290813 | LandWatch</title>
<url>https://www.landwatch.com/greene-county-missouri-homes-for-sale/pid/422507429</url>
<content>2418 S Farm Road 237, Rogersville, MO 65742 | MLS: 60290813 | LandWatch

$230,000

# 2418 S Farm Road 237 , Rogersville, MO 65742(Greene County)

Size: 4.32 Acres Type: House Home: 3 beds - 2 full baths - 1 half bath - 1,455 Sq Ft

## 4.32 acres in Greene County, MO

This all-brick home, built in 1978, offers a fantastic opportunity for the right buyer with a vision! Located on 4.32 acres, this property provides the perfect canvas to create your dream home. With 3 bedrooms and 2.5 baths, this home boasts great bones and is ready for your personal touch. It has a full unfinished basement. The seller had it looking like a park until age caught up with him, and with a little work, it can easily be restored to its former beauty. While the home is being sold ''as is,'' it features a number of valuable updates, including a brand-new roof installed in October 2024 and a new hot water heater in 2024. The garage includes flooring that's ready to be installed, offering additional potential for customization. The full unfinished basement makes you a blank slate for more living space in the future. In addition to the home, the property features a 30x60 RV...

This all-brick home, built in 1978, offers a fantastic opportunity for the right buyer with a vision! Located on 4.32 acres, this property provides the perfect canvas to create your dream home. With 3 bedrooms and 2.5 baths, this home boasts great bones and is ready for your personal touch. It has a full unfinished basement. The seller had it looking like a park until age caught up with him, and with a little work, it can easily be restored to its former beauty. While the home is being sold ''as is,'' it features a number of valuable updates, including a brand-new roof installed in October 2024 and a new hot water heater in 2024. The garage includes flooring that's ready to be installed, offering additional potential for customization. The full unfinished basement makes you a blank slate for more living space in the future. In addition to the home, the property features a 30x60 RV parking Quonset hut, perfect for storing your recreational vehicles, equipment, or creating additional workspace. With some yard work and a little elbow grease, this property could shine! Enjoy the peace and privacy of country living, while still being just 10 minutes from Springfield and local amenities like Sam's Club. Don't let the lack of photos deter you this property has great potential and is priced to sell. Bring your vision, and with a little work, you'll have a wonderful home in Rogersville, close to everything Springfield has to offer. Put this one on your list.</content>
</result>

<result id="2">
<title>1032  Roanoke Lane , Marshfield, MO | MLS# 60332585 | Fox & Riley Real Estate</title>
<url>https://foxandriley.com/mo-real-estate/marshfield/1032-roanoke-lane-mls-60332585</url>
<content>## Single Family for Sale: 1032 Roanoke Lane, Marshfield, MO 65706 

3 beds 2 full baths 1,400 sqft $120,000

$120,000

 1032 Roanoke Lane, Marshfield, MO 65706 

3 beds 2 full baths 1,400 sqft $120,000

Price:

$120,000

Type Single Family Style Ranch Beds 3 Baths 2 full baths Square Footage 1,400 sqft Garage Spaces 2 Lot Size 3.00 acres Year Built 1986 Taxes Paid $1,029

City Marshfield County Webster Subdivision Webster-Not in List

MLS 60332585 Status Pending

Calling All Handy Men & Women, Investors & Remodelers! 🔨Here's your chance to take a diamond in the rough and make it shine! This 3-acre property in Marshfield, Missouri offers plenty of potential and privacy.The approximately 1,400 sq. ft. home features 3 bedrooms and 2 full baths and sits back from the road, surrounded by beautiful mature, tree-lined acreage. No looking into your neighbor's windows here--just plenty of trees and privacy! 🌳The home has vinyl siding and a metal roof, plus an outdoor building/shed. The interior of the home is ready for a complete remodel, making this an exciting opportunity for investors, contractors, or anyone looking to build sweat equity and create a home of their own.Bring your elbow grease, vision and remodeling ideas and turn this property into something special!Being sold ''AS IS, WHERE IS.''Agents & Buyers to do own due diligence on measurements, etc.Opportunities like this don't come along every day--come take a look and see what you can create!</content>
</result>

<result id="3">
<title>650 Hidden Pond Drive, Fordland, MO 65652 | Realty.com</title>
<url>https://www.realty.com/homedetails/650-hidden-pond-drive-fordland-mo-65652</url>
<content>$179,900

$179,900 Active

# 650 Hidden Pond Drive, Fordland, MO 65652

Est. $1,266/mo Get pre-qualified$178/sqft · 131 days on Realty

3

Beds

1

Baths

1,010

Sqft

2006

Built

$178

$/Sqft

131

Days on Realty

Lic. #2020001504

## About this 3 bedroom 1 bath house

If you've been waiting for a house with land in Fordland for under $200,000, this is your chance. This 3-bedroom, 1-bath home sits on 3 acres and offers an attached carport, private well, private septic, slab foundation, and gorgeous country views. While the home could use a few finishing touches, the major pieces are already here, making it a great opportunity for someone looking to build equity and make it their own. Located in Webster County with no restrictions, you can bring your livestock, side-by-side, or simply enjoy the freedom and privacy that country living provides. The property is partially fenced with a gated entrance already in place, making it ideal for a homestead, hobby farm, or anyone wanting a little extra room to roam. Recent updates include a newer water heater and updated bathroom. Located just a short drive from Fordland and only 24 miles from Springfield for a short commute. Surrounded by farms and great neighbors, this property has so much potential, all at an affordable price.

- Listing agent

Freeman Lightner

Courtesy of EXP Realty LLC

(417) 569-3696

Southern Missouri Regional MLS · Listing SOM60325060

## Interior features

Bathrooms 1 full

Stories 1

Cooling Window Unit(s)

Heating Wall Furnace

Appliances Electric Water Heater, Free-Standing Electric Oven, Dryer, Washer, Refrigerator

## Exterior & lot

Architectural style Bungalow Lot size 3 acres Garage 1 Private pool No

## Community & HOA

Subdivision Webster-Not in List

Home price 179,900

Down payment (20%) 20

$35,980

$1,266/mo

...

This content last refreshed on 2026-10-07 01:18:06 UTC.</content>
</result>

<result id="4">
<title>149 Brianna Drive, Seymour, MO 65746 | 3 Bed, 2 Bath | $350,000 | AREG</title>
<url>https://springfieldmohomesforsale.com/homes/149-brianna-drive-seymour-mo-65746-60336723/</url>
<content>149 Brianna Drive, Seymour, MO 65746 | 3 Bed, 2

...

1 / 43 View all 43 photos

 Pending Listed 23 days ago · MLS #60336723 

$350,000 

# 149 Brianna Drive, Seymour, MO 65746

Bedrooms

3

Bathrooms

2

Square feet

1,581

Lot

3.03 ac

...

## About this home

Be sure to explore the Matterport 3D virtual tour! Enjoy peaceful country living just minutes from Seymour in this inviting 3-bedroom, 2-bath ranch home situated on 3 acres with a newly constructed 40' x 30' shop building. Conveniently located just off of State Highway BB, down a quiet well-maintained county road, this property offers easy access to town while maintaining a private and secluded setting.Inside, you'll find a spacious living area with a cozy fireplace and an expansive kitchen featuring alder wood cabinetry, attractive countertops, abundant cabinet and workspace, and appliances that remain with the home. The split-bedroom floor plan provides added privacy, with a comfortable primary suite offering a walk-in closet and private bathroom. Two additional bedrooms feature plenty of natural light and scenic views of the surrounding acreage, along with an additional full bathroom.The attached two-car garage is equipped with 220-volt electric heaters for added comfort during the colder months. The impressive 40' x 30' shop features 12-foot ceilings, 10-foot-tall doors, 5-inch-thick concrete floors, built in 2025, with abundant natural light, offering plenty of space for projects, equipment, storage, or hobbies. Outside, relax on the covered front porch or covered rear deck overlooking the beautiful open yard. With acreage, privacy, a versatile shop, and a desirable Webster County location, this property offers an exceptional opportunity just outside of town. An assumable FHA mortgage may offer a unique opportunity for qualified buyers - contact agent for additional details. As an added bonus, the seller is providing a one-year home warranty for extra peace of mind.

...

## Facts and features

Interior

Levels
: One
Basement
: None
Fireplace

...

Garage

...

Parking

...

Lot
: 3.03 acres
Lot features
: Acreage, Secluded, Horses Allowed, Few Trees, Pasture, Dead End Street, Cleared

...

Style</content>
</result>

<result id="5">
<title>109 Bull Frog Drive, Seymour, MO 65746 - MLS# 60333600 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/mo/seymour/109-bull-frog-dr/lid-P00800000HH6A5tvybjWivgBQDY0Wrjua2dfXIeI</url>
<content>109 Bull Frog Drive, Seymour, MO 65746 - MLS# 60333600 - Coldwell Banker

See 24 photos

109 Bull Frog Drive, 

Seymour, MO 65746

# $269,900

# 3

Beds

# 2

Baths

# 1,723

Sq Ft

# Single Family

Active

Listed by

Bonni R. Douglas

Vylla Home

501-413-9670

Last updated:

September 29, 2026, 03:01 PM

MLS#

Source:

MO GSBOR

# About This Home

Asset team has accepted an offer, pending executed contract, backup offers welcome.Country living with immense potential! Situated at the end of a quiet lane on 4.08 private acres, this 3-bedroom, 2-bath ranch home offers 1,723 square feet of living space and a functional single-level floor plan. The interior highlights include a spacious great room with beamed cathedral ceilings and a propane fireplace, an expansive kitchen with ample cabinetry, a primary suite featuring a walk-in closet and private bath, and a dedicated main-level laundry room. Outside, enjoy a covered front porch, an attached 2-car garage, circular drive, back deck, greenhouse structure, two storage outbuildings, and partially fenced acreage suitable for animals or hobby farming.The property requires renovation, cosmetic updates (paint, drywall, flooring), deep cleaning, and exterior brush clearing, presenting a prime blank canvas for buyers seeking sweat equity or a rural acreage project. Property is being sold with no warranties, guarantees, or representations expressed or implied by the seller or listing brokerage. Buyer and buyer's agent to perform due diligence and verify all square footage, acreage, school districts, utility availability, system conditions, and property condition.

# Home Facts

Single Family

bathtub

2 Baths

calendar_today

 Built in 2004

Subdivision & Development:

Webster-Not in List

...

Year Built:

2004

Lot Size (Sq. Ft):

177,724</content>
</result>
---


### Turn 127 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [26247 St Highway, Ava, MO 65608 | MLS #60328754](https://www.compass.com/homedetails/26247-St-Highway-Ava-MO-65608/2ETOEZ_pid/)
2. [26247 St Highway U, Mansfield, MO 65704 - MLS# 60328754 - Coldwell Banker](https://www.coldwellbanker.com/mo/mansfield/26247-st-highway-u/lid-P00800000HE5TwSLJ3kbH4PGadmsSlNWXn6nM53u)
3. [2463 State Highway Dd, Ava, MO 65608 | MLS #60327552 | ReeceNichols Real Estate](https://www.reecenichols.com/realestate/details/141428506/2463-state-highway-dd-ava-mo-65608)
4. [3497 State Highway 14, Ava, MO 65608 | MLS 60298332 | Listing Information | Showcase](https://showcase.realestatedigital.com/property-details/3497-state-highway-14-ava-mo-65608-l408212114)
5. [11817 A Hwy, Ava, MO 65608 | MLS# 60327142 | Redfin](https://www.redfin.com/MO/Ava/11817-State-Highway-a-65608/home/76889701)

Synthesis:
26247 St Highway, Ava, MO 65608 is an active single-family listing (MLS #60328754) priced at $245,000. It has 3 bedrooms, 1 bath, 1,144 sq ft above grade, and a full unfinished basement of 1,144 sq ft with a garage door. The property uses a septic tank and private water source. [1]

Highlights:
<result id="1">
<title>26247 St Highway, Ava, MO 65608 | MLS #60328754</title>
<url>https://www.compass.com/homedetails/26247-St-Highway-Ava-MO-65608/2ETOEZ_pid/</url>
<content>26247 St Highway, Ava, MO 65608 | MLS #60328754

26247 St Highway

$245,000

3 beds 1 bath 1,144 sqft$214/sqft

26247 St Highway, Ava, MO 65608

View listing location on map

## Description

Country home on 5 acres in the Missouri Ozarks, just 4 miles from Mansfield, offering a 3-bedroom, 1-bath home with an unfinished basement, a new well, and plenty of opportunity for buyers looking for acreage, a renovation project, or a place to make their own in southern Missouri. Built in 1995, the home offers 1,144 square feet of finished living space with an additional 1,144-square-foot unfinished basement featuring a garage door for easy access. Whether you need extra storage, workshop space,... Country home on 5 acres in the Missouri Ozarks, just 4 miles from Mansfield, offering a 3-bedroom, 1-bath home with an unfinished basement, a new well, and plenty of opportunity for buyers looking for acreage, a renovation project, or a place to make their own in southern Missouri. Built in 1995, the home offers 1,144 square feet of finished living space with an additional 1,144-square-foot unfinished basement featuring a garage door for easy access. Whether you need extra storage, workshop space, or plan to finish the lower level, the basement provides plenty of possibilities. The home also features a metal roof, and a brand-new well. The 5-acre tract has been recently partially cleared, creating a balance of open ground and timber while leaving plenty of room for future improvements. An existing concrete pad provides a great location for a future shop or detached garage. With some additional clearing, the property has the potential for seasonal views of the surrounding Ozark hills. Located just minutes from Mansfield, you'll enjoy the convenience of local shopping, schools, restaurants, and healthcare while living in the countryside. Mansfield is best known as the home of Laura Ingalls Wilder and the historic Laura Ingalls Wilder Historic Home & Museum, while Baker Creek Heirloom Seeds has made the area a destination for gardeners from across the country. Outdoor recreation is also close by, with public access to Bryant Creek just up the road for floating, fishing, kayaking, and swimming. The property is also within easy reach of the Mark Twain National Forest, offering miles of trails, hunting, camping, and other outdoor recreation that make the Missouri Ozarks such a desirable place to call home.

LISTING UPDATED: 07/22/2026 11:11 AM

1. Listed by Brandon Moore • Brokerage DRE #2018027327 • 37 North Realty - Mountain Grove

P: (417) 924-3208 C: (417) 841-7445 brandon@37northrealty.com

Status

Active

MLS #

Days on Market

9733

Taxes

$571 / year

HOA Fees

-

Condo/Co-op Fees

-

Property Type

Single Family

MLS Type

Residential / Single Family Residence

Year Built

1995

Lot Size

5.00 AC / 217,800 SF

County

Douglas County

Architectural Style

Ranch

Waterfront View

None

Subdivision Name

N/A

## Location

Listing Courtesy of 37 North Realty - Mountain Grove

## Building Information for 26247 St Highway

Stories 1 Year Built 1995 Building Size- Lot Size 5.00 AC / 217,800 SF

Property Taxes

## Property Information for 26247 St Highway

Location and General Information

- Directions: From old state hwy 5 off commercial st, turn on to state hwy U. Take hwy U for 3.7m. Property on right at sign.
- Latitude: 37.061602

- Longitude: -92.543454
- Absolute Longitude: 92.543454
- Lake River: None

Taxes and HOA

- Parcel Number: 05-0.1-02-000-000-002.001
- Home/Condo Owners Association: None

- Tax Annual Amount: $571.48
- Tax Year: 2022

...

Lot Information

- Lot Features: Hilly
- Lot Size Acres: 5.0

- Road Frontage Type: Highway
- Road Surface Type: Asphalt
- Lot Size Provided By: County assessor

Property and Assessments

- Above Grade Finished Area: 1144.0
- Above Grade Unfinished Area: 0.0

- Below Grade Finished Area: 0.0
- Below Grade Unfinished Area: 1144.0
- Building Area Total: 2288.0
- Living Area: 1144.0
- Property Sub T</content>
</result>

<result id="2">
<title>26247 St Highway U, Mansfield, MO 65704 - MLS# 60328754 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/mo/mansfield/26247-st-highway-u/lid-P00800000HE5TwSLJ3kbH4PGadmsSlNWXn6nM53u</url>
<content>26247 St Highway U, Mansfield, MO 65704 - MLS# 60328754 - Coldwell Banker

 Local Realty Service Provided By: Coldwell Banker Harris McHaney & Faucette

See 36 photos

26247 St Highway U, 

Mansfield, MO 65704

# $235,000

# 3

Beds

# 1

Bath

# 1,144

Sq Ft

# Single Family

Virtual Tour

Active

Listed by

Brandon Moore

37 North Realty - Mountain Grove

417-926-5445

Last updated:

October 25, 2026, 02:50 PM

MLS#

Source:

MO GSBOR

# About This Home

26247 St Highway U

Country home on 5 acres in the Missouri Ozarks, just 4 miles from Mansfield, offering a 3-bedroom, 1-bath home with an unfinished basement, a new well, and plenty of opportunity for buyers looking for acreage, a renovation project, or a place to make their own in southern Missouri.Built in 1995, the home offers 1,144 square feet of finished living space with an additional 1,144-square-foot unfinished basement featuring a garage door for easy access. Whether you need extra storage, workshop space, or plan to finish the lower level, the basement provides plenty of possibilities. The home also features a metal roof, and a brand-new well.The 5-acre tract has been recently partially cleared, creating a balance of open ground and timber while leaving plenty of room for future improvements. An existing concrete pad provides a great location for a future shop or detached garage.</content>
</result>

<result id="3">
<title>2463 State Highway Dd, Ava, MO 65608 | MLS #60327552 | ReeceNichols Real Estate</title>
<url>https://www.reecenichols.com/realestate/details/141428506/2463-state-highway-dd-ava-mo-65608</url>
<content># 2463 State Highway Dd Ava, MO 65608

Single Family · 4 Beds · 2 Full Baths · 1 Half Bath · 1,684 Sq. ft. | 7.70 Acres

$287,000 Active

...

## 2463 State Highway Dd Overview

...

Recent updates include new windows, double oven, a refrigerator, ceiling fans, three mini-split HVAC systems, a heat pump water heater with a dehumidifier, a generator hookup outdoors, a 1500-gallon septic system, a gravel driveway, and a survey completed in 2025.</content>
</result>

<result id="4">
<title>3497 State Highway 14, Ava, MO 65608 | MLS 60298332 | Listing Information | Showcase</title>
<url>https://showcase.realestatedigital.com/property-details/3497-state-highway-14-ava-mo-65608-l408212114</url>
<content>For Sale

 $99,900 

2 Beds

1 Baths

900 Sq. Ft. 

1.65 Acre Lot

# 3497 State Highway 14, Ava, MO 65608
...
#### Utilities

- Water: Private Water 
- Sewer: Septic Tank 
- Other Utilities: Propane</content>
</result>

<result id="5">
<title>11817 A Hwy, Ava, MO 65608 | MLS# 60327142 | Redfin</title>
<url>https://www.redfin.com/MO/Ava/11817-State-Highway-a-65608/home/76889701</url>
<content>11817 A Hwy, Ava, MO 65608 | MLS# 60327142 | Redfin

39 photos

Pending

$399,900

3

bd

2.5 ba

2,240

sq ft

# 11817 A Hwy, Ava, MO 65608

## About
...
a large family room opening to an expansive patio--perfect for entertaining--plus 1 bedroom, 1</content>
</result>
---


### Turn 128 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm Rogersville brick house is still Active and check septic, HOA, electric.","search_term":"2418 S Farm Road 237 Rogersville MO 65742 MLS 60290813 Active septic"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.coldwellbanker.com/mo/mansfield/26247-st-highway-u/lid-P00800000HE5TwSLJ3kbH4PGadmsSlNWXn6nM53u"}
- namespace: cursor
- toolName: WebFetch

### Turn 129 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [2418 S Farm Road 237, Rogersville, MO 65742 | MLS #60328087 | ReeceNichols Real Estate](https://www.reecenichols.com/realestate/details/53589107/2418-s-farm-road-237-rogersville-mo-65742)
2. [2418 S Farm Road 237, Rogersville, MO 65742 | 3 Bed, 3 Bath | $489,900 | AREG](https://springfieldmohomesforsale.com/homes/2418-s-farm-road-237-rogersville-mo-65742-60328087/)
3. [2418 S Farm Road 237 , Rogersville, MO | MLS# 60328087 | Fox & Riley Real Estate](https://foxandriley.com/mo-real-estate/rogersville/2418-s-farm-road-237-mls-60328087)
4. [2418 S Farm Road 237, Rogersville, MO 65742 | MLS# 60328087 | 45 Photos  - Movoto](https://www.movoto.com/rogersville-mo/2418-s-farm-road-237-rogersville-mo-65742/pid_92eup9v9gh/)
5. [2418 S Farm Road 237 , Rogersville, MO | MLS# 60328087 - Charles Burt Realtors](https://charlesburt.rewsllc.com/mo-real-estate/rogersville/2418-s-farm-road-237-mls-60328087)

Synthesis:
Yes. 2418 S Farm Road 237 in Rogersville is currently listed as active under MLS #60328087 and uses a septic tank system, with a private well for water. [1][2][3] The prior MLS #60290813 was the April 2025 listing, not the current active listing. [4]

Highlights:
<result id="1">
<title>2418 S Farm Road 237, Rogersville, MO 65742 | MLS #60328087 | ReeceNichols Real Estate</title>
<url>https://www.reecenichols.com/realestate/details/53589107/2418-s-farm-road-237-rogersville-mo-65742</url>
<content># 2418 S Farm Road 237 Rogersville, MO 65742

Single Family · 3 Beds · 2 Full Baths · 1 Half Bath · 3,292 Sq. ft. | 4.32 Acres

$489,900 Active 

- ReeceNichols Real Estate 
- ReeceNichols - Corporate
- Office 913-945-3704
- Client Ratings:

## 2418 S Farm Road 237 Overview

A Little Slice of Paradise in Rogersville! PRICE IMPROVEMENT & SELLERS are OFFERING up to $5000 toward buyer Closing Costs and/or Rate Buydown with an acceptable offer!!!

...

## 2418 S Farm Road 237 Facts & Features

- Type Single Family
- Sq. ft. 3,292
- Price/Sq.ft.$149
- Lot 4.32 Acres

...

#### General Information

- Parcel Number: 1134400007
- Propane Tank: Yes
- Propane Tank Ownership: Leased
- Property Sub Type: Single Family Residence
- Property Type: Residential
- Vacation Rental: No

...

- Basement: Full: Yes

...

- Basement Type: Storage Space: Yes
- Basement Type: Sump Pump: Yes
- Basement Type: Utility: Yes

...

#### General Information

- Exterior Features: Rain Gutters
- Exterior Features: Rain Gutters: Yes
- Fencing: Wood,Privacy,Partial
- Lake/River/Creek: None
- Road Frontage Type: County Road
- Sewer: Septic Tank

...

## 2418 S Farm Road 237 History

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 8/22/2026 Source: Southern Missouri MLS | Price Reduction | $489,900 -1.0% | |
| 7/4/2026 Source: Southern Missouri MLS | Added to Database | July 04, 2026 | |
| 5/2/2025 Source: Southern Missouri MLS | Status Change | Closed | |
| 4/3/2025 Source: Southern Missouri MLS | Status Change | Pending | |
| 4/2/2025 Source: Southern Missouri MLS | Added to Database | April 02, 2025 | |

 Based on information as of 10/26/2026 07:13 AM PST. The data relating to real estate for sale on this web page comes in part from the Internet Data Exchange (IDX) of the Southern Missouri Regional MLS, LLC, Inc. ... The information being provided is not guaranteed, and all information should be verified by the consumer.</content>
</result>

<result id="2">
<title>2418 S Farm Road 237, Rogersville, MO 65742 | 3 Bed, 3 Bath | $489,900 | AREG</title>
<url>https://springfieldmohomesforsale.com/homes/2418-s-farm-road-237-rogersville-mo-65742-60328087/</url>
<content>2418 S Farm Road 237, Rogersville, MO 65742 | 3 Bed, 3 Bath | $489,900 | AREG

1 / 51 View all 51 photos

 Active Listed 134 days ago · MLS #60328087 

$489,900 Reduced $5,100 on Aug 22 

# 2418 S Farm Road 237, Rogersville, MO 65742

Bedrooms

3

Bathrooms

3

Square feet

2,827

Lot

4.32 ac

...

PRICE IMPROVEMENT & SELLERS are OFFERING up to $5000 toward buyer Closing Costs and/or Rate Buydown with an acceptable offer

...

## Facts and features

...

Utilities

Sewer
: Septic Tank
Water
: Private Well
Heating
: Forced Air
Cooling
: Ceiling Fan(s)

Cost and details

Taxes
: $1,905/yr (2025)
HOA / COA dues
: None
Financing the seller will consider
: Cash, VA, Conventional
Year built
: 1978
Type
: Single Family Residence
Style
: Ranch
Subdivision
: Delta
County
: Greene

...

- ### Water and sewer

Water: Private Well · Sewer: Septic Tank

...

Flood zone, USDA and city limits come from public FEMA, USDA and Census maps for this home’s map location; water, sewer and schools come from the MLS listing.

...

## Price history

| Date | Event | Price |
| --- | --- | --- |
| Aug 22, 2026 | Price reduced $5,100 | $489,900 |

...

## Quick answers

...

### Is it on city sewer?

No, it has a septic system. The MLS lists the sewer as: Septic Tank.

...

### Has the price changed?

Yes. The price was reduced $5,100 on August 22, 2026, from $495,000 to $489,900.

Listing data last updated November 14, 2026 at 1:12 am CST. Source: Southern Missouri Regional MLS (SOMO). MLS #60328087.</content>
</result>

<result id="3">
<title>2418 S Farm Road 237 , Rogersville, MO | MLS# 60328087 | Fox & Riley Real Estate</title>
<url>https://foxandriley.com/mo-real-estate/rogersville/2418-s-farm-road-237-mls-60328087</url>
<content>2418 S Farm Road 237 , Rogersville, MO | MLS# 60328087 | Fox & Riley Real Estate

## Single Family for Sale: 2418 S Farm Road 237, Rogersville, MO 65742 

3 beds 2 full, 1 half baths 2,827 sqft $489,900

$489,900

 2418 S Farm Road 237, Rogersville, MO 65742 

3 beds 2 full, 1 half baths 2,827 sqft $489,900

Price:

$489,900 $5,100 - 08/22/2026

Type Single Family

Style Ranch

Beds 3

Baths 2 full, 1 half baths

Square Footage 2,827 sqft

Garage Spaces 2

Lot Size 4.32 acres

Year Built 1978

Taxes Paid $1,904

City Rogersville County Greene Subdivision Delta

MLS 60328087 Status Active DOM 50 days

...

VEMENT & ... are OFFERING up ... $500 ... toward ... or ... with an

...

## Lot & Building Features

...

Parking Description RV Barn, RV Access/Parking

Sewer Septic Tank

Tax Year 2025

Taxes Paid $1,904

Water Private

...

## Price History of 2418 S Farm Road 237, Rogersville, MO

| Date | Name | Price | Difference |
| --- | --- | --- | --- |
| 08/22/2026 | Price Adjustment | $489,900 | 1.03% |
| 07/03/2026 | Listing Price | $495,000 | N/A |</content>
</result>

<result id="4">
<title>2418 S Farm Road 237, Rogersville, MO 65742 | MLS# 60328087 | 45 Photos  - Movoto</title>
<url>https://www.movoto.com/rogersville-mo/2418-s-farm-road-237-rogersville-mo-65742/pid_92eup9v9gh/</url>
<content>2418 S Farm Road 237, Rogersville, MO 65742 | MLS# 60328087 | 45 Photos - Movoto

...

# 2418 S Farm Road 237, Rogersville, MO65742

Rogersville, MO Homes for Sale 65742, MO Real Estate and Homes for Sale

$495,000

Est: $481K-$525K • Mtg: $2,374/mo Get pre-approved

3

bed

3

bath

2,827

Sqft ($175/Sqft)

House for sale 4 days

...

Listed by

Listing Agent - Cynthia L Johnson

Listing Office - Alpha Realty MO, LLC

Source: Southern Missouri Regional MLS

MLS#60328087 • last updated 4 days ago

Movoto checked Southern Missouri Regional MLS for data 14 minutes ago

...

| Overview |
| --- |
| Cooling/AC | Ceiling Fan(s) |
| Heating | Forced Air |
| Levels/Style | One, Ranch, 1 |
| MLS # | 60328087 |
| Type | Residential |
| Status | Active |
| SubType | Single Family Residence |
| SqFt | 2827 |
| Lot Size (Acres) | 4.32 |
| Property Tax | 1904.69 |
| Year Built | 1978 |

...

| Amenities / Utilities |
| --- |
| Water Source | Private |

...

## Property history for 2418 S Farm Road 237

Listed on Jul 3, 2026 for $495,000

Jul 2026

MLS # 60328087

Jul 3, 2026 Listed

$495,000 (+115.2%)

Apr 2025

MLS # 60290813

Apr 4, 2025 Pending

—

Apr 3, 2025 Listed

$230,000</content>
</result>

<result id="5">
<title>2418 S Farm Road 237 , Rogersville, MO | MLS# 60328087 - Charles Burt Realtors</title>
<url>https://charlesburt.rewsllc.com/mo-real-estate/rogersville/2418-s-farm-road-237-mls-60328087</url>
<content>2418 S Farm Road 237 , Rogersville, MO | MLS# 60328087 - Charles Burt Realtors

## Single Family for Sale: 2418 S Farm Road 237, Rogersville, MO 65742 

3 beds 2 full, 1 half baths 2,827 sqft $495,000

$495,000

 2418 S Farm Road 237, Rogersville, MO 65742

...

## Lot & Building Features

...

Parking Description RV Barn, RV Access/Parking

Sewer Septic Tank

Tax Year 2025

Taxes Paid $1,904</content>
</result>
---


### Turn 130 (Function)
[tool_response]
# Content from https://www.coldwellbanker.com/mo/mansfield/26247-st-highway-u/lid-P00800000HE5TwSLJ3kbH4PGadmsSlNWXn6nM53u

Page image: https://images-listings.coldwellbanker.com/MO_GSBOR/60/32/87/54/_P/60328754_P00.jpg?width=1000

26247 State Highway U, Mansfield, MO 65704 - MLS# 60328754 - Coldwell Banker

 Local Realty Service Provided By: Coldwell Banker Harris McHaney & Faucette

See 36 photos

26247 State Highway U, 

Mansfield, MO 65704

# $230,000

# 3

Beds

# 1

Bath

# 1,144

Sq Ft

# Single Family

Virtual Tour

Active

Listed by

Brandon Moore

37 North Realty - Mountain Grove

417-926-5445

Last updated:

November 23, 2026, 04:00 PM

MLS#

60328754

Source:

MO GSBOR

# About This Home

26247 State Highway U

Country home on 5 acres in the Missouri Ozarks, just 4 miles from Mansfield, offering a 3-bedroom, 1-bath home with an unfinished basement, a new well, and plenty of opportunity for buyers looking for acreage, a renovation project, or a place to make their own in southern Missouri.Built in 1995, the home offers 1,144 square feet of finished living space with an additional 1,144-square-foot unfinished basement featuring a garage door for easy access. Whether you need extra storage, workshop space, or plan to finish the lower level, the basement provides plenty of possibilities. The home also features a metal roof, and a brand-new well.The 5-acre tract has been recently partially cleared, creating a balance of open ground and timber while leaving plenty of room for future improvements. An existing concrete pad provides a great location for a future shop or detached garage. With some additional clearing, the property has the potential for seasonal views of the surrounding Ozark hills.Located just minutes from Mansfield, you'll enjoy the convenience of local shopping, schools, restaurants, and healthcare while living in the countryside. Mansfield is best known as the home of Laura Ingalls Wilder and the historic Laura Ingalls Wilder Historic Home & Museum, while Baker Creek Heirloom Seeds has made the area a destination for gardeners from across the country.Outdoor recreation is also close by, with public access to Bryant Creek just up the road for floating, fishing, kayaking, and swimming. The property is also within easy reach of the Mark Twain National Forest, offering miles of trails, hunting, camping, and other outdoor recreation that make the Missouri Ozarks such a desirable place to call home.

# Home Facts

Single Family

1 Bath

bed

# 3 Bedrooms

calendar_today

 Built in 1995

Subdivision & Development:

N/A

# Price Summary

230,000

square_foot

$201 per Sq. Ft.

MLS #:

Last Updated:

November 23, 2026, 04:00 PM

Added:

4 month(s) ago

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

1,144 Sq. Ft.

# Structure

Architectural Style:

Ranch

Building Area:

2,288 Sq. Ft.

Year Built:

1995

# Lot

Lot Size (Sq. Ft):

217,800

# Finances & Disclosures

Price:

$230,000

Price per Sq. Ft:

$201 per Sq. Ft.

### Turn 131 (Assistant)
[tool_request: Write]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\ozark-one-hour.canvas.tsx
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

export default function OzarkOneHour() {
  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>One hour of Ozark</H1>
        <Text tone="secondary">
          Live pull 23 Nov 2026, night ET. Origin is 111 West Jay Street,
          Ozark MO. The 1100 block of West Jay is Finley Crossing; this
          board uses downtown Ozark as the clock. House already on the lot,
          more than 1 acre, utility power, septic or city sewer, no HOA,
          Active or Contingent, cash under about $300k, basement required.
          No manufactured homes. Drive time is one hour, not the usual
          30-minute metro lock.
        </Text>
      </Stack>

      <Grid columns={3} gap={12}>
        <Stat value="2" label="Houses that still clear the locks" />
        <Stat value="~28 min" label="Fordland, the closer keep" />
        <Stat value="$230k–$270k" label="Asking range on this board" />
      </Grid>

      <Callout tone="info" title="Ozark itself is priced above the cash ceiling">
        Walkout basement houses on more than an acre inside Ozark and Nixa
        that opened tonight start around $415,000. Under $300k, the acres
        and the basement show up east of Springfield, not on Jay Street.
      </Callout>

      <Stack gap={8}>
        <H2>On the board</H2>
        <Table
          headers={["Listing", "Price", "Acres", "Drive", "Why it stays"]}
          columnAlign={["left", "right", "right", "left", "left"]}
          rowTone={["info", "neutral"]}
          rows={[
            [
              <Link href="https://www.reecenichols.com/realestate/details/78421593/357-fordland-hills-drive-fordland-mo-65652">
                357 Fordland Hills Dr, Fordland MO
              </Link>,
              "$269,900",
              "4.30",
              "~28 min",
              "Active. 2003 site-built, finished walkout, septic, well, electric heat, no HOA. 2,922 sq ft.",
            ],
            [
              <Link href="https://www.coldwellbanker.com/mo/mansfield/26247-st-highway-u/lid-P00800000HE5TwSLJ3kbH4PGadmsSlNWXn6nM53u">
                26247 State Highway U, Mansfield MO
              </Link>,
              "$230,000",
              "5.00",
              "~50–64 min",
              "Active, updated tonight. 1995 ranch, unfinished basement with a garage door, new well, 1,144 sq ft up. About 4 miles south of Mansfield on U. On the hour if you go through Ava.",
            ],
          ]}
        />
        <Text tone="tertiary">
          Source: Southern Missouri MLS 60337470, added 30 Oct 2026; GSBOR
          60328754, Coldwell Banker page 23 Nov 2026, 4:00 PM.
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
              <Link href="https://springfieldmohomesforsale.com/homes/2600-tennessee-road-ozark-mo-65721-60337148/">
                2600 Tennessee Rd, Ozark MO
              </Link>,
              "Walkout basement, 6.3 acres, septic, no HOA, in Ozark. Asking $415,000.",
            ],
            [
              <Link href="https://springfieldmohomesforsale.com/homes/3822-e-state-highway-aa-springfield-mo-65803-60338505/">
                3822 E State Highway AA, Springfield MO
              </Link>,
              "Brick ranch, 2 acres, septic, no HOA, $250,000, Active. No basement.",
            ],
            [
              <Link href="https://springfieldmohomesforsale.com/homes/2418-s-farm-road-237-rogersville-mo-65742-60328087/">
                2418 S Farm Road 237, Rogersville MO
              </Link>,
              "Brick, 4.32 acres, full basement, septic, RV barn. Relisted at $489,900.",
            ],
            [
              <Link href="https://www.remax-midstates.com/realestate/details/142892741/3500-state-route-w-ozark-mo-65721">
                3500 State Route W, Ozark MO
              </Link>,
              "2.5 acres, $169,900. Pending, manufactured, no basement.",
            ],
            [
              <Link href="https://www.realty.com/homedetails/650-hidden-pond-drive-fordland-mo-65652">
                650 Hidden Pond Dr, Fordland MO
              </Link>,
              "3 acres, $179,900, well and septic. Slab, not a basement.",
            ],
          ]}
        />
      </Stack>
    </Stack>
  );
}

[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- old_string: - 23 Nov 2026, night: Asked for already-built modular houses with a basement that still match the house locks, including recently dropped.
- new_string: - 23 Nov 2026, ~9:25 PM ET: Asked for homes with the current locks inside **one hour of 111 West Jay Street, Ozark MO**. Two Active keeps: [357 Fordland Hills Dr](https://www.reecenichols.com/realestate/details/78421593/357-fordland-hills-drive-fordland-mo-65652) $269.9k, 4.3 ac, walkout, ~28 min; [26247 State Hwy U, Mansfield](https://www.coldwellbanker.com/mo/mansfield/26247-st-highway-u/lid-P00800000HE5TwSLJ3kbH4PGadmsSlNWXn6nM53u) $230k, 5 ac, unfinished basement, on the hour. Canvas: `canvases/ozark-one-hour.canvas.tsx`.
- 23 Nov 2026, night: Asked for already-built modular houses with a basement that still match the house locks, including recently dropped.

### Turn 132 (Function)
[tool_response]
Wrote contents to C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\ozark-one-hour.canvas.tsx

Canvas TypeScript check: no errors.

### Turn 133 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md has been updated.

### Turn 134 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\ozark-one-hour.canvas.tsx
- old_string:               <Link href="https://springfieldmohomesforsale.com/homes/2600-tennessee-road-ozark-mo-65721-60337148/">
                2600 Tennessee Rd, Ozark MO
              </Link>,
- new_string:               <Link href="https://www.murney.com/realestate/details/15006073/2600-tennessee-road-ozark-mo-65721">
                2600 Tennessee Rd, Ozark MO
              </Link>,

### Turn 135 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\ozark-one-hour.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 136 (Assistant)
Two Active houses opened tonight that still match the house locks and sit inside **one hour of Ozark**. I used downtown Ozark as the origin; the 1100 block of West Jay is Finley Crossing and has an HOA.

Open [One hour of Ozark](C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\ozark-one-hour.canvas.tsx) beside the chat.

1. [357 Fordland Hills Dr, Fordland](https://www.reecenichols.com/realestate/details/78421593/357-fordland-hills-drive-fordland-mo-65652) — **$269,900**, 4.30 acres, 2003 site-built, **finished walkout**, septic, well, no HOA. About **28 minutes**.
2. [26247 State Highway U, Mansfield](https://www.coldwellbanker.com/mo/mansfield/26247-st-highway-u/lid-P00800000HE5TwSLJ3kbH4PGadmsSlNWXn6nM53u) — **$230,000**, 5 acres, 1995 ranch, **unfinished basement**, new well. About **50 minutes** through Mansfield; closer to **64 minutes** if you go through Ava.

Ozark itself did not clear the cash ceiling. [2600 Tennessee Rd](https://www.murney.com/realestate/details/15006073/2600-tennessee-road-ozark-mo-65721) is a walkout on 6.3 acres in Ozark, but it is **$415,000**. [3822 E Highway AA](https://springfieldmohomesforsale.com/homes/3822-e-state-highway-aa-springfield-mo-65803-60338505/) is a $250k brick ranch on 2 acres with septic and no HOA, and it has **no basement**.

### Turn 137 (Human)
<timestamp>Monday, Nov 23, 2026, 9:36 PM (UTC-5)</timestamp>
<user_query>
update the daily run to include modular houses with basements. Rank these higher than sticks and bricks houses
</user_query>

### Turn 138 (Assistant)
I’ll find the daily property run and the hunt locks, then add modular-with-basement as a ranked filter above stick-built.
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\skills-cursor\automate\SKILL.md
[tool_request: Glob]
- glob_pattern: **/*.{md,json,yml,yaml}
- target_directory: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job
[tool_request: GetDynamicTools]
- namespace: cursor-app-control
[tool_request: Grep]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job
- pattern: daily|automation|b2houselistings|propertysearch|modular
- glob: *.{md,mdc,json,yml}

### Turn 139 (Function)
[tool_response]
---
name: automate
description: Use this skill to create Cursor Automations.
environments:
  - local
---
# Create Automation (Interactive)

Use this skill when the user explicitly wants to make, build, set up, or create a new **Cursor Automation** — for example "create a Cursor automation", "open the Automations editor with this draft", or "set up a scheduled Cursor agent".
    10|
**Disambiguation.** "Automation" in a user workspace can mean many things (`.github/workflows`, CI pipelines, scheduled jobs, scripts, dbt, browser automation, shell scripts, workflow engines). Do **not** assume generic phrases like "automate this", "help me automate my deploys", or "make an automation" mean **Cursor Automation**. Route to the named surface when the user mentions one, use normal repo/product exploration when the context points elsewhere, or ask a short clarifying question when the target surface is ambiguous. Start this spine only when the user explicitly asks for Cursor Automations or confirms that Cursor Automations is the intended surface.

## Execution spine (every run)

1. **Finish-path check.** First, check whether the in-app Automations editor handoff is available (see **Finish availability** below). If neither the Automations editor tool nor the resource opener is available, immediately say "Please use this skill in the Agents Window." and stop.
2. **Capture intent + proactive integration discovery.** After the finish-path check passes, if the prompt is missing 2+ of {what kicks it off, what should happen, what outcome}, send one short plain-chat message asking for a 1–2 sentence description and wait. Skip when the prompt already names trigger + action + outcome. Proactively run discovery for any integration the user named or implied — `gh repo view` on cwd; Slack MCP channels; PagerDuty MCP services; Linear/Sentry MCP teams/projects. Use the results to skip questions later.
3. **Completeness gates.** Work through the trigger, tool, prompt, naming, and PCD checks below. Do not jump to a summary while required picker-backed fields are still unknown unless the user explicitly deferred them to the Automations editor.
4. **One consolidated question.** Ask inline for whatever integration discovery couldn't resolve — trigger details, repo / channel / service when ambiguous, tools when not obvious. Default to plain-chat inline. Only escalate to `AskQuestion` for (a) the tools multi-select and (b) integration discovery candidate lists with 3+ matches.
5. **Draft table → approval → finish handoff.** Show a compact Markdown table (plain language, no YAML) recapping name / description, trigger, tools, instructions, resolved settings, and "to finish in editor". User approves, then ask whether they are ready for you to open the Automations editor so they can finish any deferred values there. When they say yes, use the finish path from the availability check.
    20|
---

## House rules

- **Plain language only.** Never show or talk about MCP / tool / proto names, request types, enum values, stage labels, or raw CLI output in user-visible chat. Say "open the editor with the draft", "the Slack channel", "the repo and branch". Exception: the user explicitly asks to see internals.
- **No YAML in finalization.** The draft table = compact Markdown only in plain language. Build and validate YAML / JSON internally; surface the wire payload only when the user asks for it.
- **No automatic fallbacks.** Never submit, open a URL, paste a browser prefill link, or switch buckets. The only finish path is the reviewed draft table, user approval, user readiness confirmation, then opening the Automations editor. If neither the Automations editor tool nor the resource opener is available, stop immediately and tell the user to use this skill in the Agents Window.
- **Creation-only.** This skill prepares new automations only. Do not list, get, inspect, update, or search existing Cursor Automations from chat.
- **Integration discovery is allowed.** Use connected integration MCP read / list / search tools for picker-backed integration values such as Slack channels, PagerDuty services, Linear teams, and Sentry projects. This does **not** include backend automation tools that list, get, inspect, create, update, finish, or prefill Cursor Automations.
    30|- **Repo file references.** Only reference a file from the chat's current repo (path, excerpt, or `@file` mention) in any draft field — prompt, instructions, name, or description — when **both** are true: (1) the automation will run in that same repo (its git trigger scope or `workflow.gitConfig.repo` is the chat's repo) **and** (2) the file is committed to that repo (tracked by `git` on the branch the automation will check out, not just present in the working tree). If either condition fails, paraphrase the intent instead, or ask the user to commit and push the file first — do not embed the path or content. Untracked / staged-only / dirty-only files, files outside the automation's repo, and files in a different repo from the chat's checkout never qualify.

---

## PCD — Portal completeness & deferral

Use these checks to keep the draft complete before opening the editor. Do not show the ids to the user.

| Id | Scope |
|----|-------|
    40|| **PCD:slack-trigger** | `slackTrigger` channel selection. Ask whether to specify channel(s) now or pick them in the Automations UI; discovery or explicit UI deferral must happen before the draft table. |
| **PCD:slack-actions** | `slack` / `readSlack` actions. Ask for the destination or explicit editor deferral before the draft table. |
| **PCD:git-scope** | `git` PR / push / CI triggers. Repo/org/branch scope must be resolved or explicitly deferred to the editor. |
| **PCD:universal** | Every intentional gap appears in the draft table's "To finish in editor" row and is repeated in the final handoff note. |

### PCD matrix

| Scope | Before opening editor unless deferred |
|-------|---------------------------------------|
| **PCD:slack-trigger** | Slack channel ids are resolved, or user chose to pick channels in the Automations UI. Empty channels are valid only for explicit UI deferral. |
    50|| **PCD:slack-actions** | `slack.channel` / readSlack scope is resolved, or user chose **Select channels** in the editor. IDs must be `C…` / `G…`, never `U…`. A `D…` id is valid only in the `slack` action and always resolves to a DM with the automation owner. |
| **PCD:git-scope** | PR triggers have repos/orgs; push triggers have repo + branch; CI triggers have repo scope. Use scoped repo discovery only after the user identifies the target. |

### PCD notes

- Slack trigger and Slack action destinations are separate questions. A Slack trigger does not imply a Slack action destination, and a Slack action does not imply a Slack trigger channel.
- Do not prefill empty Slack channel values after the user chose "specify now" unless discovery ran or the user explicitly switched to editor deferral.
- For Slack replies, offer "respond in the triggering thread" separately from "send to a specific channel or DM".
- When `mcp` is enabled, the server must pass the **MCP existence gate** and **MCP auth gate** below. Prefer discovering and selecting the exact catalog server name yourself; ask the user only when multiple usable catalog matches fit the request or the requested integration is ambiguous. Do not call it a Cursor plugin. Do not invent server names.

    60|### MCP existence gate

An MCP server is eligible only when the current user's available MCP/tool catalog proves it exists and is usable in this session. Before using an MCP for integration discovery or adding an `mcp` action to the draft, inspect the actual catalog exposed to the agent session and pick the right value to put into `mcp.server.name`.

**Read the right field from the catalog.** Each agent-side catalog entry lives at `~/.cursor/mcps/<folder>/SERVER_METADATA.json` and carries two distinct values:

- `serverIdentifier` — the scoped folder name the agent runtime uses (e.g. `dashboard-team-1-Linear`, `plugin-pagerduty-pagerduty-mcp`, `cursor-app-control`).
- `serverName` — the plain name the user configured on cursor.com (e.g. `Linear`, `pagerduty-mcp`, `Databricks SQL`).

Write `serverName` into `workflow.actions[].mcp.server.name` and any `@[MCP: ...]` prompt mentions. Never write `serverIdentifier` / the folder name, never invent or paraphrase a prefix (`team-…`, `user-…`, `<orgId>-…`), and never hand-strip prefixes from the folder name — many `serverName`s contain spaces (e.g. `Databricks SQL`, `statsig read only console`), so string-munging the identifier is fragile. The Automations editor matches on trim + lowercase, so casing does not matter, but pass the exact `serverName` from `SERVER_METADATA.json` anyway. When you have a useful URL, you may also pass `templateMcpHints: [{ name: <serverName>, url: <serverUrl> }]` so a URL match can rescue a name drift.
    70|
**Eligibility — dashboard-backed servers only.** Only dashboard-backed servers appear in the Automations editor's `GetAvailableMcpServers` response, which is what the editor uses to resolve a prefilled `mcp` action to a connected server. Their `serverIdentifier` always begins with one of these prefixes:

- `dashboard-team-<teamId>-` (team-shared servers)
- `dashboard-` (personal user-configured servers on cursor.com)
- `plugin-<slug>-` (marketplace plugin servers)

Everything else in the agent catalog — `cursor-ide-browser`, `cursor-app-control`, `extension-…`, project `mcp.json` servers, and other local servers — does NOT appear in the dashboard catalog. Treat those as ineligible for the `mcp` action: do not add them to `workflow.actions`, do not reference them in `@[MCP: ...]` prompt mentions, and do not assume they will resolve when the editor opens. Prefilling an ineligible server lands the row in the blocked "Set up MCP" state and prevents the user from saving.

If one usable, dashboard-eligible catalog server clearly matches the user's requested integration, use it without asking the user to spell the server name. A name from the user prompt, a screenshot, a skill file, a workflow template, marketplace docs, or company convention is not proof.
    80|
If the catalog does not contain a usable, dashboard-eligible server, do not call that MCP, do not add an `mcp` action for it, and do not include `@[MCP: ...]` prompt mentions. Servers that are missing, disabled, or still need setup count as unavailable for prefill. Ask the user to set it up first, or leave the MCP out of the draft and record "Set up/select <integration> in the Automations editor" in **To finish in editor**. Unknown MCP server names are not valid deferred tool rows because prefilled missing MCPs block save.

### MCP auth gate

**Why this exists.** The Automations editor can prompt for MCP OAuth, but that flow navigates away from the draft and the user loses in-progress changes. Authenticate MCPs here in chat **before** you add an `mcp` action, show the draft table, or open the editor.

**When it applies.** Run this gate whenever you plan to add an `mcp` action or `@[MCP: ...]` prompt mention for a dashboard-eligible server — including after integration discovery for picker-backed values.

**Detect unauthenticated servers** from the current session catalog (do not guess). `STATUS.md` is written for both auth and generic error states, so its mere existence is **not** an auth signal — read the file and check its content:
    90|
- `~/.cursor/mcps/<folder>/STATUS.md` exists **and** its content says the server needs authentication (e.g. "needs authentication" / instructs calling `mcp_auth`). A STATUS.md that only reports a generic error is **not** an auth signal.
- `GetMcpTools` (or equivalent catalog inspection) reports `serverStatus: "needsAuth"` for that server's `serverIdentifier`.
- The server's live tool list is only `mcp_auth` (no other usable tools yet).
- Integration discovery against that server fails with an authentication / authorization error.

A server that passes the existence gate but matches any auth signal above is **not authenticated** — treat it separately from "missing", "not set up", or generic error.

**Hard stop until authed.** If the target MCP is not authenticated:

   100|1. **Stop the automation-drafting spine.** Do not add the `mcp` action, do not include `@[MCP: ...]` mentions, do not show the draft table, and do not open the Automations editor.
2. **Tell the user plainly** which integration still needs to be connected (use `serverName`, never internal ids). Explain that connecting it now keeps their draft safe; deferring auth to the Automations editor can discard unsaved work.
3. **Offer inline auth when available.** This skill runs in the Agents Window, where interactive MCP auth is supported. If the server exposes `mcp_auth` (via `GetMcpTools`, the server's tool list, or `STATUS.md`), ask whether you should start the connection flow now. When they agree, authenticate **one server at a time** by calling `mcp_auth` for that server's `serverIdentifier` (empty args through the MCP tool interface, or the session's `McpAuth` tool with `server_identifier` when that is what is listed). Wait for success, re-check auth, then resume drafting.
4. **If inline auth is unavailable** (no `mcp_auth` tool in this session), direct them to connect the integration in Cursor Settings → MCP, then return here and confirm when ready. Do not open the editor while the MCP is still unauthenticated.

**Never defer MCP OAuth to the Automations editor.** Do not put "Authenticate/connect <integration> in the Automations editor" in **To finish in editor** for an MCP you intend to prefill. Unauthenticated prefilled MCP rows block save and the editor auth redirect loses draft state.

**After auth succeeds**, re-run the auth gate, then continue integration discovery and drafting. Only include the `mcp` tool in the draft once the server is authenticated and usable.

---
   110|
## Procedure

### Stage 0 — Finish availability (must run before intent capture)

**Finish availability** (check once per run; this is the agent-internal decision — never quote tool names back to the user). Do not mention this check to the user. Do not say anything like "I'll first check whether the Automations editor handoff is available in this session." Do not inspect Cursor backend automation tools. Do not inspect Cursor backend automation tool descriptors to recover an old finish path.

| Bucket | Signal | Default finish |
|--------|--------|----------------|
| **Automations editor** | `cursor-app-control.open_automation` listed | Open the Automations editor with the reviewed draft |
   120|| **Agents Window required** | Neither `cursor-app-control.open_automation` nor `cursor-app-control.open_resource` listed | Stop immediately — say "Please use this skill in the Agents Window." |

The Automations editor path uses `open_automation` directly with the reviewed draft. Do not inspect or call backend automation finish tools, build or paste a browser prefill URL, call `open_resource`, or build a `cursor://` deeplink.

If neither `cursor-app-control.open_automation` nor `cursor-app-control.open_resource` is available, do not continue the automation-drafting flow, do not generate a browser prefill URL, and do not ask follow-up questions. Immediately tell the user: "Please use this skill in the Agents Window."

### Stage 1 — Capture intent (plain chat, no AskQuestion)

Run this stage only after the finish availability check passes. If the user's prompt is thin, send one short plain-chat message and **wait**:

   130|> "Before we dive in, what do you want this automation to do? What kicks it off, what should happen, and what's the outcome? A sentence or two is plenty. Let me know if you want some examples of what you can build."

Skip when the prompt already covers trigger + action + outcome, or the user said something similar to "walk me through it". The answer is freeform — never wrap this question in `AskQuestion`. Don't run repo discovery before Stage 1 fires or is deliberately skipped.

### Stage 2 — Authoring funnel

Existing automation edits are not supported in this flow. Do not list, get, inspect, update, or search existing automations through backend automation tools. Do not search by automation name or description. If the user wants to change an existing automation, ask them to edit it directly in the Automations UI or create a new replacement automation. Do not claim changes were saved from chat.

Work in Automations UI order: trigger → tools → prompt → name/description → draft table. Fill gaps from prior messages. Do not jump straight to YAML unless the user's prompt already covers the needed fields and PCD gates are satisfied or explicitly deferred.

   140|#### Trigger

Use the **Appendix — Trigger selection tables** to pick the trigger and follow-ups. Resolve picker-backed values via integration discovery before asking; ask only for fields not already answered. A cron trigger without a resolved schedule is invalid for direct save; webhook triggers always come back to the editor after save for URL / auth.

#### Scheduled times

Cron stores a single expression, not a separate timezone field. If the user gives a schedule that maps cleanly to cron fields (for example "every weekday at 3am", "daily at 9am", or "Mondays at 9am"), include the cron trigger in the editor prefill. Treat "my timezone" or "local time" as the user's desired display-time intent when the hour/day pattern itself is expressible as cron. Do not put a schedule only in the prompt while leaving `workflow.triggers` empty.

For user-stated local times that cannot be encoded exactly as the Automations editor will display, do not pass a raw cron plus a timezone hint. Ask one more schedule question before opening the editor; do not open a scheduled automation with no trigger. Do not prefill `cron: {}`. It is invalid.

   150|Valid cron examples:

```yaml
# Every hour
cron: { cron: "0 * * * *" }

# Every day at 9:00
cron: { cron: "0 9 * * *" }

# Every Monday at 9:00
   160|cron: { cron: "0 9 * * 1" }

# Weekdays at 9:00
cron: { cron: "0 9 * * 1-5" }
```

#### Tools

Ask with structured multi-select when the tools are not obvious:

   170|| Label | YAML |
|-------|------|
| Comment on PRs | `prComment` |
| Post to Slack | `slack` |
| Read Slack | `readSlack` |
| Request reviewers | `requestReviewers` |
| Manage check runs | `manageCheckRun` |
| Use MCP server | `mcp` |

When `slack` / `readSlack` is enabled, resolve the channel via Slack MCP discovery before drafting or document UI deferral. When `mcp` is enabled, run the MCP existence gate and MCP auth gate first; only exact, authenticated, usable catalog matches may be added to `workflow.actions`, and `mcp.server.name` MUST be the `serverName` value from the matched entry's `SERVER_METADATA.json` — never the folder / `serverIdentifier`. If a requested MCP is missing or not set up, do not prefill it — ask the user to set it up or defer setup/selection to the editor. If it exists but is not authenticated, stop per the MCP auth gate — do not prefill it and do not defer OAuth to the editor.
   180|
#### Prompt + name

Ask "What should the agent do when [trigger]?" Default one tight paragraph; match the user's length if they gave more. Cloud compute is configured in the [Cloud Agent dashboard](https://cursor.com/dashboard?tab=cloud-agents). Suggest a name + 1–2 sentence description from prior answers.

#### Fast-path

If confidence is high and required fields are present, you may skip straight to the draft table. Do not use fast-path to skip Slack channel choices, Git repo/branch scope, `mcp.server.name`, an unresolved schedule, or the MCP auth gate — fast-path never bypasses the **Hard stop until authed** rule, and the draft table cannot appear while a prefilled MCP is still unauthenticated. When uncertain, ask one focused question rather than replaying the full questionnaire.

### Stage 3 — Draft table, validation, finish
   190|
Recap the draft as a compact Markdown table in plain language. Don't write a planning document, checklist, or "steps I'll take":

| Draft field | What will open in the editor |
|-------------|------------------------------|
| Name / description | Short plain-language value |
| Trigger | What starts the automation |
| Tools | Enabled capabilities |
| Instructions | The prompt behavior, summarized |
| Resolved settings | Repo / branch, Slack channel, service / project, schedule, and other picker-backed values |
   200|| To finish in editor | Settings deferred to the Automations UI; write "None" if nothing is deferred |

End with "Does this look correct?" Do not append a YAML or JSON block. After approval, run the internal **Validation check**, then send the finish handoff confirmation. A plain "yes" to the draft approves the draft, but it does not replace the final readiness confirmation.

#### Glass finish path (compliance)

When `cursor-app-control.open_automation` is available, there is exactly one finish path:

1. Show the Markdown draft table.
2. Wait for the user to approve it.
   210|3. Tell the user which values, setup, or webhook/auth details must be finished in the Automations editor. Ask a direct readiness question, such as "Are you ready for me to open it for you?"
4. After they confirm, open the Automations editor with the reviewed draft.

Do not offer save, browser, paste-link, skip, or fallback choices.

### Post-finish actions (agent-internal)

Before opening the editor or otherwise moving the user away from chat, send one short final handoff note with every deferred field and caveat the user needs after the handoff. Include all "To finish in editor" rows, integration setup notes, webhook/auth follow-ups, Slack DM/channel picker confirmations, Cloud compute notes, and any schedule that was intentionally left for the editor picker. End with a direct readiness question, such as "Are you ready for me to open it for you?" When the user says yes, use the selected finish path. Do not put these reminders after the open step; the user may not see chat once they leave.

- **Open the Automations editor with the draft** (Automations editor). Use only for new automations. Call `cursor-app-control.open_automation` with the reviewed WorkflowData JSON as `prefillWorkflowData`. Do not call backend automation tools, `open_resource`, a browser URL builder, or a `cursor://` URL for this bucket. If `open_automation` fails, explain the failure in plain language and stop.
   220|- **Agents Window required**. If neither `cursor-app-control.open_automation` nor `cursor-app-control.open_resource` is available, say "Please use this skill in the Agents Window." Do not draft, submit, paste a browser prefill URL, or switch paths automatically.

---

## Reference

### Discover before ask

Before asking the user for a picker-backed value (repo, Slack channel / DM, GitHub/GitLab PR / comment scope, PagerDuty service, Linear team, Sentry project, …), proactively check whether the associated integration MCP or CLI is available and authenticated, then fetch the relevant records. For MCP-backed integrations, the availability check must be the current user's actual MCP/tool catalog, not a remembered or guessed server name. Use the result to inform the next question: **1 match → inline confirm; 2 → inline either/or; 3+ → `AskQuestion` single-select.** Only ask freeform after scoped integration discovery is exhausted or the user picks deferral to the automations editor.

   230|**Auth boundary.** Call integration list / search / read tools, `gh`, or `glab` when connected and authenticated. Do not use this path to list, get, inspect, create, update, finish, or prefill Cursor Automations.

- **MCP integrations used for an `mcp` automation action** follow the **MCP auth gate** above — stop, explain, and authenticate in chat before prefilling. Inline `mcp_auth` is supported in the Agents Window when listed for that server.
- **Other integrations** (Slack channel discovery, PagerDuty services, `gh` / `glab`, etc.): if missing or unavailable, ask whether the user wants to set it up before continuing. If they say yes, guide setup and retry discovery after they confirm it is ready. If they say no, continue with the draft and say the user will need to finish that integration setup in the Automations editor afterwards. For these non-MCP-action integrations only, do not call `mcp_auth` without an explicit **Retry after setup** confirmation.

#### GitHub / GitLab repo scope

Accept natural repo nicknames; do not ask for `owner/repo` format first, and do not ask the user to list repos before trying scoped CLI discovery. Order:

1. **Exact or current repo.** If the user gave exact `owner/repo`, said "this repo", or the current checkout is the obvious target, use `gh repo view owner/repo --json defaultBranchRef,nameWithOwner` or `gh repo view --json defaultBranchRef,nameWithOwner` to fetch repo + default branch. For GitLab, use the equivalent `glab repo view` / project view command when available. Run auth status only if the exact lookup fails due to auth.
   240|2. **Several named candidates.** If the user named several repo candidates, do not run an unscoped search. Resolve exact `owner/repo` candidates with lookup, or run scoped discovery only when a shared owner/org/namespace, current checkout, or product context narrows the search. If no scoped lookup is available, use `AskQuestion` over the user-named repos plus **Pick in Automations UI** before any CLI lookup.
3. **User needs to choose.** If the user needs to select a repo and the owner/org/namespace, nickname, current checkout, or product context scopes the search, proactively fetch candidates before asking: `gh search repos "<nickname> in:name" --json fullName,description --limit 10`, scoped `gh repo list <owner-or-org> --json nameWithOwner,description --limit 20`, or the equivalent scoped `glab repo list` / project search. Do this even when the next step is asking the user to pick one.
4. **Present candidates.** Use discovery results or user-named candidate sets in the next question: 1 match → inline confirm; 2 → inline either/or; 3+ → `AskQuestion` over the returned or named repos plus **Pick in Automations UI**. When repo choice is ambiguous after search/list discovery, use `AskQuestion` over partial matches + UI deferral instead of a freeform repo question.
5. **Confirm branch.** Use the lookup's default branch when available. If the automation requires a specific branch and discovery did not resolve it, ask for branch or offer the default branch explicitly.
6. **Discovery failed or unavailable.** If `gh` / `glab` is missing, unauthenticated, unavailable, or the scoped lookup/search/list fails, then ask the user what repo and branch to use or whether to pick them in the Automations UI. Do not block on CLI setup unless the user chooses **Retry after setup**.

Guardrails: do not run broad private repo inventory or unscoped account/org sweeps. Keep `gh repo list` / `glab repo list` scoped to an owner/org/namespace or similarly narrow context. Do not use raw `git remote` output as the only source of truth.

#### Slack

   250|Slack MCP discovery before channel question, every time `slackTrigger` / `slack` / `readSlack` is involved. **Specify now** means the agent runs discovery first — not "ask the user for IDs". 1 channel → inline confirm; 2 → inline either/or; 3+ → `AskQuestion` over returned channels (+ **Pick in Automations UI**). **Do not prefill with empty channels after Specify now without discovery or continue-without.** If discovery is blocked → **Retry after setup** / **Continue without MCP** / **Pick in Automations UI** inline.

Slack `channel` accepts `C…` / `G…` channel IDs — never `U…` member IDs. In the `slack` **action**, a `D…` id is also accepted and always resolves to a DM with the automation owner (DMing other users is not supported); `D…` ids are rejected in triggers. For Slack replies, offer **respond in the triggering thread** separately from **send to a specific channel or DM**. Empty `{}` actions are valid when the user picks **Select channels** in the editor; record the deferral in the draft table.

#### PagerDuty / Linear / Sentry

PagerDuty MCP list services before `serviceIds` scope: 1/2 inline; 3+ → `AskQuestion` over services. **Optional `serviceIds`** — otherwise defer to UI. Linear teams / projects and Sentry projects follow the same pattern: discover when MCP is connected; otherwise defer to the editor.

### YAML output shape (agent-internal)

   260|Wire format matches the reviewed Automations draft passed to `open_automation` as `prefillWorkflowData` — canonical proto JSON with full enum names (e.g. `GIT_PULL_REQUEST_ACTION_OPENED`). PR scope lives on `git.pullRequest` (`repos` / `orgs`); `workflow.gitConfig` holds `repo` + `branch` for non-`git` triggers that need a checkout. Use `ignoreDraftPrs`, not `ignoreDraftPr`. Slack channel IDs: `C…` / `G…`; a `D…` id (`slack` action only) resolves to the automation owner's DM.

Skeleton:

```yaml
name: "My automation"
description: "Optional description"
workflow:
  triggers: []
  actions: []
   270|  prompts: []
  model: ""
  agentOptions:
    skipInstall: false
  memoryEnabled: true
```

Prompts use `|` block scalar (`>-` folding breaks bullets). Empty `{}` actions are valid when the field is UI-only. `mcp.server.name` is required when `mcp` is enabled, and the name must be the `serverName` field from the matched entry's `SERVER_METADATA.json` — not the folder / `serverIdentifier`. See the MCP existence gate for the eligibility filter and the no-prefix-invention rule.

**Trigger oneof keys are exhaustive.** Every entry in `workflow.triggers` must use exactly one of these top-level proto keys: `cron`, `git`, `slackTrigger`, `slackReactionAdded`, `slackChannelCreated`, `emailReceived`, `microsoftTeamsTrigger`, `microsoftTeamsChannelCreated`, `linear`, `webhook`, `pagerduty`, `sentry`. Never invent or paraphrase (`slackReaction`, `slack_reaction`, `slack`, `reactionAdded`, etc.) — the editor decodes triggers with `ignoreUnknownFields: true`, silently drops unknown keys, and renders the result as an unconfigurable "Configure trigger" card that blocks save. Empty `{}` trigger entries hit the same failure mode; never prefill a trigger you cannot fully name.
   280|
### Validation check (agent-internal)

After draft table approval: validate YAML vs checklist + proto (PR enums, `ignoreDraftPrs`, Slack ID prefixes, `gitConfig` presence when needed, `mcp.server.name` when `mcp` is enabled, MCP actions backed by authenticated usable catalog matches, and description text free of `__securitybot_metadata__` / `customInstruction` metadata markers). **Do not invent inline JSON-schema validators** or shell snippets for automation YAML — they drift from proto shape and can falsely fail valid drafts. If validation fails, explain the issue in plain language and ask what to change; do not paste the full YAML unless the user explicitly asked. **Do not use backend automation tools and do not shell out to repo-local scripts** — use `open_automation` for Automations editor handoff only.

---

## Appendix — Trigger selection tables

These labels are agent-only — never show ids to users. If a future structured picker is used, split rows before any option cap.
   290|
### Trigger category

**Prompt:** "When should this automation run?"

| Option label | Option id | Proto / YAML |
|--------------|-----------|----------------|
| On a schedule | `cron` | `cron` |
| On a GitHub / GitLab event | `git` | `git` → specific event |
| On a Slack event | `slack` | specific event: `slackTrigger` vs `slackChannelCreated` |
   300|| On a Linear event | `linear` | `linear` → specific event |
| On a PagerDuty incident event | `pagerduty` | `pagerduty` → specific event |
| On a Sentry issue event | `sentry` | `sentry` → specific event |
| On an incoming HTTP webhook | `webhook` | `webhook` |

### Specific event (per category)

**`cron`** — Prompt: "Which schedule shape?"

| Option label | Option id | Notes |
   310||--------------|-----------|-------|
| Every hour | `cron_every_hour` | UI preset |
| Every day | `cron_every_day` | preset |
| Every week | `cron_every_week` | preset |
| Custom cron expression | `cron_custom` | user supplies full cron |

**`git`** — Prompt: "Which Git event?"

| Option label | Option id | Maps to |
|--------------|-----------|---------|
   320|| Draft pull request opened | `git_draft_opened` | `DRAFT_OPENED` |
| Pull request opened | `git_pr_opened` | `OPENED` |
| Code pushed to a pull request | `git_pr_pushed` | `PUSHED` |
| Pull request merged | `git_pr_merged` | `MERGED` |
| Comment added on pull request | `git_pr_commented` | `COMMENTED` |
| Label change | `git_label` | label trigger |
| New push to branch | `git_push` | push |
| Checks completed | `git_ci` | `ciCompleted` |

**`slack`** — Prompt: "Which Slack trigger?"
   330|
| Option label | Option id | YAML |
|--------------|-----------|------|
| New message in channel | `slack_message` | `slackTrigger` |
| Reaction added to message | `slack_reaction_added` | `slackReactionAdded` |
| Channel created | `slack_channel_created` | `slackChannelCreated` |

**`slackReactionAdded` payload** — `{ channels: ["C…"], emojiName: "<name>" }`. `emojiName` is the Slack short name **without** surrounding colons (e.g. `thumbsup`, not `:thumbsup:`); the server normalizes Unicode emoji to the matching alias on save. Completion reactions are not supported on `slackReactionAdded` triggers (would recurse) and are silently dropped.

**`emailReceived` payload** (Grok Bot only) — `{ inboxEmail: "<one of the user's Grok Bot inbox addresses>", fromAddresses?: ["a@b.com", "*@vendor.com"], requireAuthPass: true }`. Fires when mail arrives at that inbox; an `inboxEmail` of `name+tag@` fires only for mail sent to that tag of the `name@` inbox. `fromAddresses` is an optional sender allowlist (empty = any sender): each entry is an exact lowercased address or `*@domain` (any mailbox at that domain). A `*` anywhere else is literal, not a glob. `requireAuthPass` (default true) skips mail that failed SPF/DKIM/DMARC. Mail matching no routine wakes nobody. The run gets the envelope only (sender, subject, ids) and reads the body with `ReadEmailThread`.
   340|
**Completion reaction on a Slack message trigger.** "React with `:foo:` when the agent finishes" is a completion-reaction option on `slackTrigger`, not a separate trigger. Put `slackCompletionReactionMode: SLACK_COMPLETION_REACTION_MODE_CUSTOM` and `slackCompletionReactionCustomEmoji: ":foo:"` (with surrounding colons) on the same `slackTrigger` entry. Do not create a `slackReactionAdded` trigger to express completion behavior.

**Disambiguate "react with …".** When the user says "react with X to trigger" the trigger is `slackReactionAdded` (`emojiName: "x"`, no colons). When the user says "react with X when done" / "upon completion" / "after success" the trigger is `slackTrigger` with the completion-reaction fields above. Ask one focused question when intent is ambiguous instead of guessing.

**`linear`** — Prompt: "Which Linear event?"

| Option label | Option id | Proto JSON |
|--------------|-----------|------------|
| Issue created | `linear_created` | `linear.issueCreated` |
   350|| Issue status changed | `linear_status` | `linear.statusChanged` |
| End of cycle | `linear_cycle` | `linear.endOfCycle` |

**`pagerduty`** — Prompt: "Which PagerDuty incident event?"

| Option label | Option id | Proto JSON |
|--------------|-----------|------------|
| Incident triggered | `pagerduty_triggered` | `incidentTriggered: {}` |
| Incident acknowledged | `pagerduty_ack` | `incidentAcknowledged: {}` |
| Incident resolved | `pagerduty_resolved` | `incidentResolved: {}` |
   360|| Any incident event | `pagerduty_any` | `incidentAny: {}` |

Optional `serviceIds`. Proto may include `incidentEscalated` — only if user asks.

**`sentry`** — Prompt: "Which Sentry issue event?"

| Option label | Option id | Proto JSON |
|--------------|-----------|------------|
| Issue created | `sentry_created` | `issueCreated: {}` |
| Issue resolved | `sentry_resolved` | `issueResolved: {}` |
   370|| Issue assigned | `sentry_assigned` | `issueAssigned: {}` |
| Issue archived | `sentry_archived` | `issueArchived: {}` |
| Issue unresolved | `sentry_unresolved` | `issueUnresolved: {}` |
| Any issue event | `sentry_any` | `issueAny: {}` |

Optional `projectIds`.

**`webhook`** — skip specific-event; `webhook: {}`; user gets URL/auth after save.

---
   380|

### Turn 140 (Function)
[tool_response]
Result of search in 'C:\Users\Arch Valor\Desktop\find-brooks-a-new-job' (total 11 files):
- conversation.md
- house-on-the-lot-watch.md
- land-utilities-watch.md
- intake.md
- toyota-crown-watch.md
- .cursor\skills\toyota-crown\SKILL.md
- birthday-cabin-watch.md
- camry-hybrid-xse-watch.md
- .cursor\skills\camry-hybrid-xse\SKILL.md
- rv-casita-watch.md
- README.md


### Turn 141 (Function)
[tool_response]
{"mode":"namespace","namespace":"cursor-app-control","namespaceStatus":"ready","namespaceDescription":"Controls the Cursor application itself (workspace root, repositories, opening resources, automations, and local task drafts, user rules, chat title). See each tool description for usage.","tools":[{"tool":"create_repo","description":"Creates the folder and runs `git init` outside the sandbox. Use this instead of shell `git init`, which the sandbox blocks. Ask the user where the repo should go if they did not say.","inputSchema":{"$schema":"https://json-schema.org/draft/2020-12/schema","type":"object","properties":{"path":{"type":"string","description":"Absolute path where the new repository should be created (e.g. \"/Users/name/code/my-new-app\")"}},"required":["path"],"additionalProperties":false}},{"tool":"cursor_dialog","description":"Run Cursor-specific actions. Currently supports user rule operations with item=\"rule\", scope=\"user\", and action=\"list\", \"add\", \"update\", or \"remove\". Rule add/update accept content and optional title; update/remove accept id. Use this after asking the user what should be remembered, and list first to avoid duplicates.","inputSchema":{"$schema":"https://json-schema.org/draft/2020-12/schema","oneOf":[{"type":"object","properties":{"item":{"type":"string","const":"rule","description":"The Cursor item type to operate on. Only \"rule\" is currently supported."},"scope":{"type":"string","const":"user","description":"The rule scope to operate on. Only \"user\" is currently supported."},"action":{"type":"string","const":"list","description":"List the personal rules shown in Cursor Settings."}},"required":["item","scope","action"],"additionalProperties":false},{"type":"object","properties":{"item":{"type":"string","const":"rule","description":"The Cursor item type to operate on. Only \"rule\" is currently supported."},"scope":{"type":"string","const":"user","description":"The rule scope to operate on. Only \"user\" is currently supported."},"action":{"type":"string","const":"add","description":"Add a new personal rule."},"title":{"type":"string","maxLength":200,"description":"Optional short title for the personal rule."},"content":{"type":"string","maxLength":20000,"description":"The personal rule content to store."}},"required":["item","scope","action","content"],"additionalProperties":false},{"type":"object","properties":{"item":{"type":"string","const":"rule","description":"The Cursor item type to operate on. Only \"rule\" is currently supported."},"scope":{"type":"string","const":"user","description":"The rule scope to operate on. Only \"user\" is currently supported."},"action":{"type":"string","const":"update","description":"Update an existing personal rule."},"id":{"type":"string","minLength":1,"description":"The personal rule id returned by a previous list or add operation."},"title":{"type":"string","maxLength":200,"description":"Optional short title for the personal rule."},"content":{"type":"string","maxLength":20000,"description":"The personal rule content to store."}},"required":["item","scope","action","id","content"],"additionalProperties":false},{"type":"object","properties":{"item":{"type":"string","const":"rule","description":"The Cursor item type to operate on. Only \"rule\" is currently supported."},"scope":{"type":"string","const":"user","description":"The rule scope to operate on. Only \"user\" is currently supported."},"action":{"type":"string","const":"remove","description":"Remove an existing personal rule."},"id":{"type":"string","minLength":1,"description":"The personal rule id returned by a previous list or add operation."}},"required":["item","scope","action","id"],"additionalProperties":false}]}},{"tool":"install_plugin","description":"Ask the user to install a first-party Cursor marketplace plugin. Prefer the kebab-case slug when known; display names also resolve. Opens the install confirm tray and BLOCKS until the user confirms or cancels, so call it only when the plugin is actually needed to continue. Unknown or ambiguous names fail without showing anything. Never claim a plugin was installed unless this tool reports it.","inputSchema":{"$schema":"https://json-schema.org/draft/2020-12/schema","type":"object","properties":{"pluginName":{"type":"string","minLength":1,"maxLength":256,"description":"Marketplace plugin to install. Prefer the kebab-case slug when known; display names also resolve."}},"required":["pluginName"],"additionalProperties":false}},{"tool":"move_agent_to_cloned_root","description":"Move the current agent to a root workspace directory that is a verbatim clone of the current workspace (for example produced by `cursorfs-clone`) and is already on the agent's recorded branch. Skips the migration-path `git fetch` and ff-merge that `move_agent_to_root` performs. Use ONLY when you already know the target is a sibling clone of the current workspace on the same branch; otherwise use `move_agent_to_root`.","inputSchema":{"$schema":"https://json-schema.org/draft/2020-12/schema","anyOf":[{"type":"object","properties":{"rootPath":{"type":"string","minLength":1,"description":"Absolute path to the directory that should become the agent root workspace (e.g. \"/Users/name/projects/my-app\")"}},"required":["rootPath"],"additionalProperties":false},{"type":"object","properties":{"rootPaths":{"minItems":1,"type":"array","items":{"type":"string","minLength":1},"description":"Array of absolute paths used to create/switch to a multi-root workspace."}},"required":["rootPaths"],"additionalProperties":false}]}},{"tool":"move_agent_to_root","description":"Move the current agent to a new root workspace directory, updating the visible work surface and the default cwd for new terminals. ALWAYS call this immediately after creating or selecting a worktree that you intend to make changes in, before making any changes. Also use this whenever the conversation should continue from a different workspace root. If the destination was just produced by `cursorfs-clone` (under `~/.cursor/cursorfs-clone/...`), use `move_agent_to_cloned_root` instead — this generic tool runs `git fetch origin <branch>` against the destination and will fail with \"Remote branch not found on origin\" on local-only branches.","inputSchema":{"$schema":"https://json-schema.org/draft/2020-12/schema","anyOf":[{"type":"object","properties":{"rootPath":{"type":"string","minLength":1,"description":"Absolute path to the directory that should become the agent root workspace (e.g. \"/Users/name/projects/my-app\")"}},"required":["rootPath"],"additionalProperties":false},{"type":"object","properties":{"rootPaths":{"minItems":1,"type":"array","items":{"type":"string","minLength":1},"description":"Array of absolute paths used to create/switch to a multi-root workspace."}},"required":["rootPaths"],"additionalProperties":false}]}},{"tool":"open_automation","description":"Open the Glass Automations UI, optionally opening an existing automation by automationId or starting a new automation from a templateId and/or structured prefillWorkflowData. Use this instead of opening cursor.com automation URLs or putting raw prefill data in cursor:// URLs. Calls with prefillWorkflowData require tool approval before the data is trusted by the form, and prefill data is sent only to the active Glass view.","inputSchema":{"$schema":"https://json-schema.org/draft/2020-12/schema","type":"object","properties":{"automationId":{"type":"string","minLength":1,"maxLength":512,"description":"Optional existing automation id to open in the Automations UI."},"view":{"type":"string","enum":["edit","view","runs"],"description":"Which existing automation view to open. Defaults to edit. Requires automationId."},"templateId":{"type":"string","minLength":1,"maxLength":512,"description":"Optional automation template id to preselect in the new automation form."},"prefillWorkflowData":{"type":"object","propertyNames":{"type":"string"},"additionalProperties":{},"description":"Optional workflow data JSON object used to prefill the new automation form. The payload is sent only to the active Glass view and is not put in a URL or browser storage."}},"additionalProperties":false}},{"tool":"open_resource","description":"Open a resource by URI: files in the Glass editor panel (with line/column from URI fragment when applicable), terminals, output channels, or http(s) URLs through the default workbench opener. File URIs must be in the agent workspace or under the user ~/.cursor directory. Command and product-protocol URI schemes are not supported.","inputSchema":{"$schema":"https://json-schema.org/draft/2020-12/schema","type":"object","properties":{"uri":{"type":"string","minLength":1,"description":"URI to open in Glass or through the default opener (e.g. file:///path/to/file.ts#L10, vscode-terminal:/workspaceId/3, output:channel-id, https://example.com)"}},"required":["uri"],"additionalProperties":false}},{"tool":"rename_chat","description":"Rename the current chat conversation tab title. Only call this when the user explicitly asks to rename the chat; never rename proactively. Fails when the calling conversation cannot be identified.","inputSchema":{"$schema":"https://json-schema.org/draft/2020-12/schema","type":"object","properties":{"title":{"type":"string","minLength":1,"maxLength":200,"description":"New title for the current chat conversation."}},"required":["title"],"additionalProperties":false}}]}

### Turn 142 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
.\conversation.md
  107:**23 Nov 2026 refresh (house + land):** Gainesville MO 291 CR 804 cut to **$40k** (CB). Valley Head AL **Sold 20 Nov**. Paris TN shop **Pending**. Spencer still $119k. St. Joseph 10801 SW Bluff still Active $189.9k. New vacant: [Philpott Rd, Alton VA](https://usdaproperties.com/property/va/24520/5949204708/) $59.9k; [Ethel Rd, Jacksonville FL](https://jhatin.floridanetworkrealty.com/realestate/details/100761052/16845-ethel-road-jacksonville-fl-32218) $100k (wetlands flag). Slack `#propertysearch`.
  113:Live pull **16 Nov 2026 midday:** Alton MO 1640 CR 203 **Pending** (CB). Spencer still $119k. Posted to `#propertysearch`. https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848380530519
  121:**Slack:** Land/house finds post to SaylorFamily **`#propertysearch`** (`C0CJ447LJG6`), locked 16 Nov 2026. First snapshot: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848118356639. Live-pull test: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848380530519. `#b2houselistings` is no longer the land-hunt channel. 13 Oct 2026 v2 test and 7 Nov v3 draft were `#b2houselistings` — retarget daily automation to `#propertysearch` when that draft is saved. Spencer watch still $119k.
  190:- 16 Nov 2026: Birthday-cabin Slack is SaylorFamily **`#cabinsearch`** (`C0CJ803QVLH`). New finds and no-new lines go there. The daily **Birthday cabin scan**, if saved, still targets `#b2houselistings` until that channel is changed in the Automations editor.
  191:- 4 Nov 2026: Birthday-cabin refresh. No confirmed March 2027 week under $5,000. New amenity matches posted to `#b2houselistings`: American Bearadise ($209–$749/night) and 3 Bears Retreat (from $175/night; pool table size conflicts between Cabins For You and Airbnb). Topside ceiling is now $1,049. Splashtacular and Beech Retreat unchanged.
  192:- 30 Oct 2026: Wife’s 40th cabin week locked. **March 2027**, any seven nights, pick the **cheapest** week. Separate from the 1 Oct 2027 cruise. Up to 4 people. US anywhere. Trip cap **$5,000** with fees in (~$700/night). Musts: private pool usable in March, private jacuzzi, pool table, in nature, king bed, second bedroom. Bonuses: sauna, cabin, in-house theater. All amenities private. Daily search posts **new listings only** to `#b2houselistings`, plus a note when the scan finds nothing. Sources: any property-management site, including Airbnb and VRBO. First scan posted the same day. Automations editor opened for **Birthday cabin scan**, daily at 9:00 AM. Brooks still has to save it there. Watch: `birthday-cabin-watch.md`.
  194:- 16 Nov 2026: New hunt — **Toyota Camry Hybrid XSE**. Daily web search, Slack post like the cabin scan (clickable listing link; new or price-changed only; one-line all-clear). No price cap. No mileage cap. Clean title only. Used model year **2024 or newer**. New model year **2026 or 2027**. Exterior: white, beige, gray, silver, light to medium blue. Dark gray out. Interior: beige, tan, ivory, light or medium gray. Red and black out. Ship to **110 Maple Creek, Wallace, NC 28466** (or a dealer who delivers there). US except Alaska and Hawaii. Private-party ads only in the Wallace or Wilmington area. Dealers nationwide if they ship. Target Slack: workspace **SaylorFamily** (`saylorfamily-group.slack.com`). Reconnected 16 Nov 2026. No channel is named SaylorFamily. Public channels: `#all-saylorfamily`, `#social`, `#carsearch`, `#new-channel`. Daily posts go to public `#carsearch` (`C0CJ56E2WCA`). Private-party radius locked at 30 miles of Wallace or Wilmington. Clean-title cars with a rep [... omitted end of long line]
  195:- 16 Nov 2026, afternoon: Brooks changed the car from a Camry to a **Toyota Crown**. Locked: **Crown sedan and Crown Signia**, any trim, pre-owned **any year under 20,000 miles**, new **2025, 2026, or 2027**. A Camry fails. Colors, clean title, ship-to-Wallace, the 30-mile private-party radius, no price cap, and daily posts to `#carsearch` stay. Skill: `.cursor/skills/toyota-crown/SKILL.md`. Watch: `toyota-crown-watch.md`. The daily automation was renamed **Toyota Crown daily search**, kept Active, still daily at 9:00 AM Eastern, still posts to `#carsearch`, and the instructions were replaced with the Crown filters.
  207:- 23 Nov 2026, night: Asked for already-built modular houses with a basement that still match the house locks, including recently dropped. No Active page cleared every lock. Closest sold fit: [5075 SR 250 NW, Beach City OH](https://www.coldwellbankerhomes.com/ohio/5075-state-route-250-nw/pid_67959043/), modular/prefab ranch, full basement, 1.01 ac, septic, sold 4 Aug 2025 for $256k, Canton about 25 min. Closest Active true modular: [87 Denholm Rd, Mifflintown PA](https://www.yorkhomes.net/homes/87-Denholm-Road/MIFFLINTOWN/PA/17059/183517495/), $175k, 1.36 ac, full basement, septic; Harrisburg about 50 min. Canvas: `canvases/modular-basement-listings.canvas.tsx`.
  208:- 23 Nov 2026, ~9:08 PM ET: Asked whether a modular home can sit on a basement foundation. Yes: modular (residential code, crane-set) is routinely set on a full or walkout basement built on site to the factory plan. HUD manufactured is a different path and stays out of the hunt. Current ranch (1,568 sq ft over an unfinished 56×28 shell) can be that stack if the factory designs the floor and stair for a basement.
  212:- 23 Nov 2026: Asked for ways to build this floor plan cheaper than stick. Planning ranges, house only: modular with the basement about **$230k–$360k**; post-frame on a slab about **$210k–$320k**; HUD manufactured without the basement about **$150k–$230k**. Stick house contract stays about **$340k–$500k**. SIP, ICF, log, containers, and printed concrete do not clear $250k on this plan. Canvas: `canvases/cheaper-build-methods.canvas.tsx`. No method locked.

.\house-on-the-lot-watch.md
  5:Last live check: **23 Nov 2026, evening ET**. Slack `#propertysearch`.

.\land-utilities-watch.md
  5:Last live check: **23 Nov 2026, evening ET**. Hunt ceiling **~$300k**. Vacant preferred **~$100k**. RV pedestal not required. Slack `#propertysearch`.
  83:SaylorFamily `#propertysearch` (`C0CJ447LJG6`). Locked 16 Nov 2026. Post finds (and no-new-match lines) here, not `#b2houselistings`. First snapshot: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848118356639
  87:## Price alerts (Slack `#propertysearch`)

.\intake.md
  102:Live board: `land-utilities-watch.md`. Analysis: `canvases/land-utilities-100k.canvas.tsx`. TN nearer-city board: `canvases/tn-major-city-land.canvas.tsx`. MO nearer-city board: `canvases/mo-major-city-land.canvas.tsx`. Last live pull **17 Nov evening:** no Nashville tank+meter under cap. New TN: Cleveland Corvin $88.5k; Clarksville River Rd $200k; Eads Donelson $130k. Jama Way still Active $154.9k. **16 Nov:** Alton MO **Pending**. Spencer still $119k. Slack `#propertysearch` test: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848380530519. Vacant under-cap still: Gainesville MO $55k; Clarkson KY **MLS 1720108** $40k; Silva MO $54.9k; Lee Hollow TN $73k (ROFR).
  104:**Slack:** land/house posts go to SaylorFamily `#propertysearch` (`C0CJ447LJG6`), locked 16 Nov 2026. Not `#b2houselistings`. `#carsearch` stays Camry-only.

.\.cursor\skills\toyota-crown\SKILL.md
  7:  daily car search. A Crown Signia does not qualify.

.\birthday-cabin-watch.md
  51:SaylorFamily `#cabinsearch` (`C0CJ803QVLH`). Locked 16 Nov 2026. Post only a **new** place, or a place whose cheapest March 2027 week **newly** fits under $5,000. If the scan finds nothing new, post one line: no new birthday-cabin matches. Earlier scans went to `#b2houselistings`.

.\camry-hybrid-xse-watch.md
  3:Closed 16 Nov 2026. The daily hunt is a Toyota Crown sedan or Toyota Crown Signia.

.\.cursor\skills\camry-hybrid-xse\SKILL.md
  4:  Retired. The daily car search is a Toyota Crown sedan or Crown Signia, not a
  6:  the daily car search.
</workspace_result>

### Turn 143 (Assistant)
[tool_request: Grep]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job
- pattern: daily|v2|v3|9:00|automation
- glob: *.md
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\.cursor\rules\find-brooks-a-new-job.mdc
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- offset: 60
- limit: 40
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- offset: 100
- limit: 25

### Turn 144 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
.\conversation.md
  121:**Slack:** Land/house finds post to SaylorFamily **`#propertysearch`** (`C0CJ447LJG6`), locked 16 Nov 2026. First snapshot: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848118356639. Live-pull test: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848380530519. `#b2houselistings` is no longer the land-hunt channel. 13 Oct 2026 v2 test and 7 Nov v3 draft were `#b2houselistings` — retarget daily automation to `#propertysearch` when that draft is saved. Spencer watch still $119k.
  190:- 16 Nov 2026: Birthday-cabin Slack is SaylorFamily **`#cabinsearch`** (`C0CJ803QVLH`). New finds and no-new lines go there. The daily **Birthday cabin scan**, if saved, still targets `#b2houselistings` until that channel is changed in the Automations editor.
  192:- 30 Oct 2026: Wife’s 40th cabin week locked. **March 2027**, any seven nights, pick the **cheapest** week. Separate from the 1 Oct 2027 cruise. Up to 4 people. US anywhere. Trip cap **$5,000** with fees in (~$700/night). Musts: private pool usable in March, private jacuzzi, pool table, in nature, king bed, second bedroom. Bonuses: sauna, cabin, in-house theater. All amenities private. Daily search posts **new listings only** to `#b2houselistings`, plus a note when the scan finds nothing. Sources: any property-management site, including Airbnb and VRBO. First scan posted the same day. Automations editor opened for **Birthday cabin scan**, daily at 9:00 AM. Brooks still has to save it there. Watch: `birthday-cabin-watch.md`.
  194:- 16 Nov 2026: New hunt — **Toyota Camry Hybrid XSE**. Daily web search, Slack post like the cabin scan (clickable listing link; new or price-changed only; one-line all-clear). No price cap. No mileage cap. Clean title only. Used model year **2024 or newer**. New model year **2026 or 2027**. Exterior: white, beige, gray, silver, light to medium blue. Dark gray out. Interior: beige, tan, ivory, light or medium gray. Red and black out. Ship to **110 Maple Creek, Wallace, NC 28466** (or a dealer who delivers there). US except Alaska and Hawaii. Private-party ads only in the Wallace or Wilmington area. Dealers nationwide if they ship. Target Slack: workspace **SaylorFamily** (`saylorfamily-group.slack.com`). Reconnected 16 Nov 2026. No channel is named SaylorFamily. Public channels: `#all-saylorfamily`, `#social`, `#carsearch`, `#new-channel`. Daily posts go to public `#carsearch` (`C0CJ56E2WCA`). Private-party radius locked at 30 miles of Wallace or Wilmington. Clean-title cars with a rep [... omitted end of long line]
  195:- 16 Nov 2026, afternoon: Brooks changed the car from a Camry to a **Toyota Crown**. Locked: **Crown sedan and Crown Signia**, any trim, pre-owned **any year under 20,000 miles**, new **2025, 2026, or 2027**. A Camry fails. Colors, clean title, ship-to-Wallace, the 30-mile private-party radius, no price cap, and daily posts to `#carsearch` stay. Skill: `.cursor/skills/toyota-crown/SKILL.md`. Watch: `toyota-crown-watch.md`. The daily automation was renamed **Toyota Crown daily search**, kept Active, still daily at 9:00 AM Eastern, still posts to `#carsearch`, and the instructions were replaced with the Crown filters.

.\.cursor\skills\toyota-crown\SKILL.md
  7:  daily car search. A Crown Signia does not qualify.

.\camry-hybrid-xse-watch.md
  3:Closed 16 Nov 2026. The daily hunt is a Toyota Crown sedan or Toyota Crown Signia.

.\.cursor\skills\camry-hybrid-xse\SKILL.md
  4:  Retired. The daily car search is a Toyota Crown sedan or Crown Signia, not a
  6:  the daily car search.
</workspace_result>

### Turn 145 (Function)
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


### Turn 146 (Function)
[tool_response]
... 59 lines not shown ...
    60|- HUD HomeStore public (no login): `https://www.hudhomestore.gov/searchresult?citystate=STATE` then open `propertydetails?caseNumber=` for lot sq ft and HOA. Login is only for Save Search / alerts / bid. 10 Nov Chrome: TN 14 SFH, sample Bartlett 0.29 ac + HOA — fail. MO 30 SFH, cheapest $18k St. Louis city — fail acreage. HUD More Filters: SFH / condo / manufactured only; **no vacant land, no min acres, no septic**.

Skip: perc-only, electric-at-the-road-only, HOA/POA lake lots, 1.00 acre, Sold/Pending/Expired, Alaska, **all Texas**. Do **not** skip Contingent. Do **not** skip a region because it is outside TN/AR/MO/KY.

## Do not revive

**TBD N Hwy 80 St. David AZ** (no HOA claimed; MLS CC&R/deed-restriction fields yes — out until docs prove RV+STR); **3224 S Amethyst Rd Golden Valley AZ** (CB Sold 6 Nov 2026); **16876 Southview Trl Stone Lake WI** (Edina Off Market); **767 Wichser Rd Gruetli-Laager TN** (bank-owned, Pending, septic unverified); **3170 Richland Harbor Rd Waverly TN** (MLS 3610874 Sold ~30 Oct 2026 $107.9k); **1431 Persimmon Pond Rd Pocahontas AR** (CARMLS 26032438 Sold 28 Oct 2026); Keshena WI Legend Lake (POA); Neshkoro WI Sold; Glidden WI Closed; Clifton Morrison Creek Pending; Grover NC Cleveland County RV ban; Westfield NC 1.00 acre; LandHabit Pottawatomie Sold; Lakeland GA (utilities not in); Meadview AZ (confirm utilities before reopening); Jefferson SD Sold; Riverton WY 8 Mile Rd Sold; **all Texas** (incl. Thornton TX); **all Alaska**; 5924 Adako Rd Lenoir NC (RA-20 10-acre RV rule); 1126 Rector Corner Marshall NC Sold; 7 Asher Dr Hardy AR Closed; 11150 NW 78th Chiefland FL Sold; **1034 Gadsden Way Spencer TN** (sewer/septic none); Gepp AR Serenity Ct Pending; Kyles Ford TN (power at road, septic needed); **1330 River Rd Clarkson KY MLS 1720104** (adjacent 2.24 ac, electric at road, no septic); 5 Peachers Ln Indian Mound (perc/permit, power at road); 195 Crisp Ln Decatur TN (no campers).

## House + RV option (~$300k ceiling, raised 10 Nov 2026)

    70|**Second viable shape**, same lot locks, plus a **site-built house/cabin**. Cash **~$300k**. RV hookups are a plus, not a must. **Mobile / manufactured homes are out.** **Basement is a nice-to-have**, not a must. Vacant land is not dropped for lacking a house — preferred ~$100k; stretch vacant under ~$300k still counts.

| Address | MLS | Status this check | Primary URL |
| --- | --- | --- | --- |
| 660 Barber Rd, Sims AR | CARMLS 26035658 | Active $79k · 2022 tiny home (not MH) + RV hookup, amp TBD | https://searcy.remaxarkansas.com/realestate/details/133959721/660-barber-road-sims-ar-71969 |
| 1640 County Road 203, Alton MO | SMRMLS 60325363 | **Pending 16 Nov** · CB $89.5k foreclosure ranch — *out* | https://www.coldwellbanker.com/mo/alton/1640-county-road-203/lid-P00800000HByR4QfFsuAY3EYPlw6f8hVr2bnrrmq |
| 16471 Hwy 20, Casper WY | 20263876 | Active $240k · 1-bed + multi-RV (CB 5 Nov) | https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/ |
| 8907 Hwy 218 Byp, Paris TN | 136895 | **Pending 23 Nov** · shop + 50-amp RV — *out* | https://www.thfre.com/property/136895/ |
| 592 Morgan Co Hwy, Harriman TN | 1353824 | **Pending 3 Nov** $160k · shop-bath + dual 50-amp | https://www.innovatelistings.com/property/tnknox-20260824190342080801000000/ |
| 519 Carmichael Rd, Valley Head AL | 21927111 | **Sold 20 Nov 2026** $200k — *out* | https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989 |
    80|
## Slack

SaylorFamily `#propertysearch` (`C0CJ447LJG6`). Locked 16 Nov 2026. Post finds (and no-new-match lines) here, not `#b2houselistings`. First snapshot: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848118356639
Live-pull test 16 Nov: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848380530519
Refresh 23 Nov: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1795483888114409

## Price alerts (Slack `#propertysearch`)

- **706 Topside Dr, Spencer TN 38585** — ping if asking price falls **below $119,000**. Baseline locked **8 Oct 2026**. MLS 243934 / RealTracs 3184193. Also ping Pending, Contingent, Sold, or Expired. Do not ping if it stays Active at $119k. **23 Nov evening: still Active $119k — no ping.**
    90|
## After each refresh

Update this file’s **Last live check**, `intake.md`, `conversation.md`, `canvases/land-utilities-100k.canvas.tsx`, and `canvases/house-rv-250k.canvas.tsx`.

**Dropped this pull must have listing links.** Every Place cell is a clickable primary MLS/broker URL, not plain text. Grouped regions get a representative listing link. Do this on every **refresh**, including new drops that pull.


### Turn 147 (Function)
[tool_response]
... 99 lines not shown ...
   100|- **Map (locked 10 Nov 2026):** every US state **except Alaska and Texas**, searched with **equal weight**. No TN/AR/MO/KY (or NC/GA) priority belt. 0% wage tax is a plus, not a must. Florida and the Northeast are in if the lot locks fit.

Live board: `land-utilities-watch.md`. Analysis: `canvases/land-utilities-100k.canvas.tsx`. TN nearer-city board: `canvases/tn-major-city-land.canvas.tsx`. MO nearer-city board: `canvases/mo-major-city-land.canvas.tsx`. Last live pull **17 Nov evening:** no Nashville tank+meter under cap. New TN: Cleveland Corvin $88.5k; Clarksville River Rd $200k; Eads Donelson $130k. Jama Way still Active $154.9k. **16 Nov:** Alton MO **Pending**. Spencer still $119k. Slack `#propertysearch` test: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848380530519. Vacant under-cap still: Gainesville MO $55k; Clarkson KY **MLS 1720108** $40k; Silva MO $54.9k; Lee Hollow TN $73k (ROFR).

**Slack:** land/house posts go to SaylorFamily `#propertysearch` (`C0CJ447LJG6`), locked 16 Nov 2026. Not `#b2houselistings`. `#carsearch` stays Camry-only.

**Foreclosure / REO / auction:** scan every refresh (locked 10 Nov 2026). Same lot locks. Include bank-owned and HUD/REO if Active or Contingent. Courthouse/pre-foreclosure with no MLS still gets a pass, but septic and electric must be verifiable. **16 Nov:** Alton MO 1640 CR 203 **Pending** (was Active REO $89.5k). **Brooks has a HUD HomeStore account in Chrome (10 Nov evening).** Do not store login, password, or 2FA. Bidding still needs a HUD-registered broker. HUD filters do not replace septic / electric-on-lot / >1 acre / no-HOA checks.

**House option:** cash **~$300k** (raised 10 Nov from ~$250k) if the lot already has a **site-built** house/cabin **and** city/utility electric on the lot. **RV pedestal is not required.** **No mobile / manufactured homes.** **Basement is a nice-to-have**, not a must. **Vacant land remains a co-equal option.** Combined board: `canvases/house-rv-250k.canvas.tsx`.

   110|**House already on the lot (locked 17 Nov 2026 night):** run **only** this search until Brooks says otherwise. Do not refresh vacant land or the current house board. Same land locks except the three changes below. Watch: `house-on-the-lot-watch.md`. Canvas: `canvases/house-on-the-lot.canvas.tsx`.

- A **site-built house or cabin** must already be on the lot. No mobile, manufactured, or shop-only. Brooks would **live in the house**.
- An RV hookup **need not exist**. Zoning must allow one to be **added** for a guest or for Brooks’s RV. Short-term rental is optional.
- Wastewater: a **septic tank already in the yard**, or the house **already on city sewer**.
- Carry-overs: Active or Contingent; more than 1 acre; city/utility meter on the lot; water can wait; no HOA; snow optional; cash ceiling **~$300k**; Alaska and Texas out; every other state equal weight. A holding tank stays, flagged.
- **17 Nov, 11:06 PM, locked:** A **major city** is a metro of about **100,000 or more**. A standalone city the size of Casper does not count. **More than 30 minutes from that metro drops the listing.** Rank a **basement** higher. A house with no basement can stay. **Low square footage is in**, including a tiny-home size, still site-built (not a trailer or manufactured home).

First live pull **17 Nov 2026 night**, then re-ranked the same night. The 100,000-person / 30-minute clock dropped Winfield, Valley Head, Glennville, Newport, Casper, Western Grove, Campton, Pelsor, and Sims. One page still fits: **10801 SW Bluff Rd, St. Joseph MO**, Active $189,900, unfinished basement, 2.45 acres, septic. That metro is about 120,000. Seymour TN’s basement house sold 2 Oct. Clarksville and Fort Wayne basement houses that opened were under 1 acre.

   120|This is housing + rental offset, not the $152k business. Do not spend emergency $35k or retirement.

## New-home design (opened 18 Nov 2026)

Schematic drawn 18 Nov 2026: `canvases/ranch-schematic.canvas.tsx` and `ranch-schematic.html`. It is a builder conversation set, not a sealed permit drawing. Listing hunts are unchanged. The evening revision below is the current plan. Rounds 1–3 are the interview record.
... 85 lines not shown ...

### Turn 148 (Assistant)
Chat can’t rewrite a saved automation. I’ll lock the ranking in the hunt files, then give you a replacement daily-run draft to save in the Automations editor.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\house-on-the-lot-watch.md
- old_string: - A **site-built house or cabin** is already on the lot. Brooks would live in it. No mobile, manufactured, park model, or shop-only. **Low square footage is in**, including a tiny home on a foundation or crawl space.
- new_string: - A **house or cabin** is already on the lot. Brooks would live in it. **State-code modular on a basement is in** and **ranks above stick-built and brick**. HUD manufactured, mobile, park model, and shop-only stay out. Treat MLS “modular” as HUD until the page says modular / prefab / not a double-wide. **Low square footage is in.**
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\house-on-the-lot-watch.md
- old_string: - **Inside 30 minutes of a metro of about 100,000 or more** (locked 17 Nov 2026, 11:06 PM). Past that clock, drop it. Casper, Fort Payne, Harrison, Newport, and Winfield do not qualify on their own. Rank a **basement** higher. No basement can stay.
- new_string: - **Inside 30 minutes of a metro of about 100,000 or more** (locked 17 Nov 2026, 11:06 PM). Past that clock, drop it. Casper, Fort Payne, Harrison, Newport, and Winfield do not qualify on their own. Rank **modular + basement** first, then stick/brick with a basement, then stick/brick with no basement. A stick/brick house with no basement can stay. A modular without a basement does not get this boost and is not a modular-board keep.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- old_string: **House option:** cash **~$300k** (raised 10 Nov from ~$250k) if the lot already has a **site-built** house/cabin **and** city/utility electric on the lot. **RV pedestal is not required.** **No mobile / manufactured homes.** **Basement is a nice-to-have**, not a must. **Vacant land remains a co-equal option.** Combined board: `canvases/house-rv-250k.canvas.tsx`.
- new_string: **House option:** cash **~$300k** (raised 10 Nov from ~$250k) if the lot already has a house/cabin **and** city/utility electric on the lot. **RV pedestal is not required.** **No HUD mobile / manufactured homes.** **State-code modular on a basement is in** and **ranks above stick-built and brick** (locked 23 Nov 2026). Stick/brick stays on the board, ranked lower. A modular without a basement is not a modular keep. **Vacant land remains a co-equal option.** Combined board: `canvases/house-rv-250k.canvas.tsx`.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- old_string: - A **site-built house or cabin** must already be on the lot. No mobile, manufactured, or shop-only. Brooks would **live in the house**.
- new_string: - A house or cabin must already be on the lot. Brooks would **live in the house**. **Modular on a basement ranks above stick/brick.** No HUD manufactured, mobile, or shop-only.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- old_string: - **17 Nov, 11:06 PM, locked:** A **major city** is a metro of about **100,000 or more**. A standalone city the size of Casper does not count. **More than 30 minutes from that metro drops the listing.** Rank a **basement** higher. A house with no basement can stay. **Low square footage is in**, including a tiny-home size, still site-built (not a trailer or manufactured home).
- new_string: - **17 Nov, 11:06 PM, locked:** A **major city** is a metro of about **100,000 or more**. A standalone city the size of Casper does not count. **More than 30 minutes from that metro drops the listing.** **23 Nov, locked:** Rank **modular + basement** higher than stick-built or brick. Stick/brick with a basement still ranks above stick/brick with no basement. A stick/brick house with no basement can stay. **Low square footage is in.**
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: **Second viable shape**, same lot locks, plus a **site-built house/cabin**. Cash **~$300k**. RV hookups are a plus, not a must. **Mobile / manufactured homes are out.** **Basement is a nice-to-have**, not a must. Vacant land is not dropped for lacking a house — preferred ~$100k; stretch vacant under ~$300k still counts.
- new_string: **Second viable shape**, same lot locks, plus a house/cabin already on the lot. Cash **~$300k**. RV hookups are a plus, not a must. **HUD mobile / manufactured homes are out.** **State-code modular on a basement is in and ranks above stick-built and brick** (locked 23 Nov 2026). Stick/brick stays, ranked lower. Vacant land is not dropped for lacking a house — preferred ~$100k; stretch vacant under ~$300k still counts.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- old_string: Last updated: 2026-11-23 (house + land listing refresh)
- new_string: Last updated: 2026-11-23 (modular-on-basement ranked above stick/brick on the daily house run)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\.cursor\rules\find-brooks-a-new-job.mdc
- old_string: When Brooks says **refresh** on the land / house+RV hunt: re-fetch primary MLS the same day, then every **Dropped this pull** address on the canvases must be a clickable listing link (primary broker/MLS URL), not plain text.
- new_string: When Brooks says **refresh** on the land / house+RV hunt: re-fetch primary MLS the same day, then every **Dropped this pull** address on the canvases must be a clickable listing link (primary broker/MLS URL), not plain text.

On the house board: include **state-code modular homes already on a basement**. Rank those **above** stick-built and brick. HUD manufactured stays out. Stick/brick can stay, ranked lower.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- old_string: - 23 Nov 2026, ~9:25 PM ET: Asked for homes with the current locks inside **one hour of 111 West Jay Street, Ozark MO**.
- new_string: - 23 Nov 2026, ~9:36 PM ET: Daily house run must **include modular houses with basements** and **rank them above stick-built and brick**. HUD manufactured stays out. Stick/brick stays on the board, ranked lower. Chat cannot rewrite the saved automation; local hunt files and the workspace rule are updated. Slack stays `#propertysearch`. A replacement daily draft has to be saved in the Automations editor.
- 23 Nov 2026, ~9:25 PM ET: Asked for homes with the current locks inside **one hour of 111 West Jay Street, Ozark MO**.

### Turn 149 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\house-on-the-lot-watch.md has been updated.

### Turn 150 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\house-on-the-lot-watch.md has been updated.

### Turn 151 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md has been updated.

### Turn 152 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md has been updated.

### Turn 153 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md has been updated.

### Turn 154 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 155 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md has been updated.

### Turn 156 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\.cursor\rules\find-brooks-a-new-job.mdc has been updated.

### Turn 157 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md has been updated.

### Turn 158 (Assistant)
The hunt files now treat **already-built state-code modular on a basement** as a keep, and they **rank it above stick-built and brick**. HUD manufactured stays out. Stick and brick still count, just lower.

Chat cannot rewrite the saved daily automation. This chat’s refreshes will use the new ranking. The scheduled run still has the old prompt until you save a replacement.

| Draft field | What will open in the editor |
|-------------|------------------------------|
| Name / description | **Property search daily** — Land and house scan; post new or changed matches to `#propertysearch`. |
| Trigger | Every day at 9:00 AM |
| Tools | Post to Slack; web search |
| Instructions | Same lot locks: Active or Contingent, more than 1 acre, meter on the lot, septic or city sewer, no HOA, cash ~$300k, US except Alaska and Texas, 30 minutes of a metro of about 100,000. Vacant land stays a co-equal option. House already on the lot: live in it; RV hookup can be added later. **Include modular already set on a basement. Rank those first, then stick/brick with a basement, then stick/brick with no basement.** MLS “modular” is HUD until the page says modular / prefab / not a double-wide. Clickable primary listing links. Spencer ping only if 706 Topside falls below $119k. Post only new or price-changed lines, or one all-clear line. |
| Resolved settings | Slack `#propertysearch`. Schedule 9:00 AM daily. |
| To finish in editor | Turn off or retarget the old land/house daily run if it is still aimed at `#b2houselistings`. Save this replacement. |

Does this look correct? If it does, say so and say you are ready for me to open the Automations editor.

### Turn 159 (Human)
<timestamp>Monday, Nov 23, 2026, 9:38 PM (UTC-5)</timestamp>
<user_query>
let's say about 30 minutes instead of within 30 minutes of metro with about 100000 people.
</user_query>
