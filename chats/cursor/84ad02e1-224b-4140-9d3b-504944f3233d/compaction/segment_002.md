# HISTORICAL -- DO NOT EDIT
# Record of compaction segment 002 (detail=verbose) from this same task.
# Use read_file or grep to look up details, but do not modify.

## Segment metadata
- Index: 002
- Turn count: 303
- Timestamp: 2026-11-10T22:28:00Z

## Turn statistics

- Turns: 303 (Assistant=66, Function=221, Human=15, System=1)
- Tools used: StrReplace (89), CallDynamicTool (48), Read (46), Grep (24), GetDynamicTools (9), Glob (4), Write (1)
- Unique target files (18): C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job, C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts, C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts\84ad02e1-224b-4140-9d3b-504944f3233d\compaction, C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts\84ad02e1-224b-4140-9d3b-504944f3233d\compaction\INDEX.md, C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts\84ad02e1-224b-4140-9d3b-504944f3233d\compaction\segment_000.md, ... and 13 more
- Tool errors: 10
- Verbose-render size estimate: 778,630 B
- Last assistant response excerpt: "Ceiling is **$300k**. Gainesville syndication saying Closed is stale; Coldwell still Active. Gadsden stays out (no septic). Standing Rock and several 50-amp vacant lots now fit. Updating notes and boards."


## Summary (curated by compaction step)

Summary:
1. Primary Request and Intent: Brooks uses the local “find brooks a new job” project at `C:\Users\Arch Valor\Desktop\find-brooks-a-new-job` (not a git remote) for full-time income via an owned business, not a side hustle and not another corporate IT W-2. Notes live in `conversation.md` and `intake.md`; read those before advising and update them when he shares facts. Redacted money only. Stay at Red Hat through 1 Oct 2028 unless a business already replaces bills. Do not spend emergency $35k or retirement. This thread is the land / RV+rental housing hunt (housing + rental offset ~$10k–$25k net), not the ~$152k business.

Land-hunt locks (evolved): vacant OK if utilities in (vacant with no house is a **full option**, locked 7 Nov 2026); vacant preferred **~$100k**; hunt ceiling raised **10 Nov 2026 evening to ~$300k** (was ~$250k house+RV / stretch vacant); electric pole/meter or 50-amp; septic tank installed (lagoon = flag, not perc); water later; Active only; >1 acre; no HOA/POA; ~30 min of a city/large town (Livingston-size soft pass); zoning = live-in RV + guest RV + STR tiny house/casita (not LTR). Snow optional; taxed states in; **Alaska hard no**; **Texas hard no (10 Nov)** — do not scan TX, Thornton TX off boards. Cleveland County NC RV-as-dwelling ban and Caldwell County NC RA-20 10-acre RV rule remain zoning facts.

House+RV shape: site-built house/cabin + RV hookups, cash now **~$300k**; **no mobile/manufactured**; basement is a plus not a must. Shop-with-bath is not a house. Tiny home on crawl (Sims) kept as not MH.

Slack: `#b2houselistings` (`C0C5LFAHX9T`, `chitchatpaddywhack.slack.com`). Daily 9:00 local intended. v2 **Land listing Slack alert v2** (`https://cursor.com/custom-agents/9044cce7-c4c1-11f1-ac31-5e2d0494121f`). v3 replacement draft opened 7 Nov (vacant + house/RV, no mobiles) — user must save, confirm 9:00 local, disable v2. Spencer price watch: ping if **706 Topside Dr, Spencer TN** drops **below $119,000** (still $119k as of 10 Nov evening — no ping). Chat cannot edit saved automations; replacement via Automations editor.

User also locked: Dropped this pull Place cells must be clickable listing links on every **refresh**.

2. Key Technical Concepts: Cursor Canvas (`cursor/canvas`; Pill tone not `"danger"`); Cursor Automations (cron `0 9 * * *`; `prompts: [{ "prompt": "..." }]`; Slack `C…`; creation-only from chat — no backend edit of saved automations); Slack MCP `user-slack`; MLS vs stale syndication (realty.com “Closed” vs Coldwell Active); Compass often 406; primary broker/MLS pages beat portals.

3. Files and Code Sections:
- `C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md` — land hunt, Slack, Texas out, $300k ceiling (evening 10 Nov pull notes written; canvases not yet synced).
- `C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md` — last updated 2026-11-10 ($300k ceiling); vacant preferred $100k; stretch/house under $300k; Texas out; Alaska out.
- `C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md` — last live check **10 Nov 2026 evening ET** (partially updated this turn). Watchlist vacant preferred: Gainesville MO 60322873 Active $55k (CB 8 Nov / Fox&Riley 9 Nov Active; ignore realty.com Closed); Clarkson KY **1720108** Active $40k 1.33ac septic-in (URL `https://bluegrassteam.com/property/94-1720108-1330-River-Rd-Clarkson-KY-42726/` — do **not** use Garretts `1720104` 2.24ac at-road); Silva MO 26061620 Active $54.9k clock ~45 min; Lee Hollow 3309049 Active $73k ROFR (THFRE 10 Nov). Stretch under $300k added to watch: Spencer $119k; Flippin AR 910 MC 7097 $119.9k; Waverly TN 3170 Richland Harbor $125k; Bybee TN 1020 Rhodes $145k; Jamestown TN 186 Crockett Cemetery $179k; Bullen Gap $189.9k; Dover 234 Lower Standing Rock $235k (revived at new ceiling); Casper $240k. Hilham Expired 25 Sep. House: Sims $79k Active; Casper $240k Active CB 5 Nov; Paris TN 8907 Hwy 218 $209.9k shop+50-amp Active; Harriman Pending 3 Nov $160k; Valley Head Contingent. Gadsden Way **out**: sewer/septic none (not merely over old cap). Standing Rock removed from do-not-revive.
- `C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\rv-casita-watch.md` — Texas out; all Texas skip.
- `C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\.cursor\rules\find-brooks-a-new-job.mdc` — refresh must link Dropped this pull.
- Canvas `...\canvases\land-utilities-100k.canvas.tsx` — last fully painted **10 Nov morning** ($100k vacant / $250k house, Texas out, dropped rows linked). **Not yet updated** for evening $300k refresh / new stretch listings.
- Canvas `...\canvases\house-rv-250k.canvas.tsx` — same: morning 10 Nov board; Gadsden still in Dropped as over $250k; Standing Rock not on vacant table; **needs $300k + evening pull**.
- Canvas `...\canvases\rv-casita-property-search.canvas.tsx` — skip all Texas.

4. Errors and Fixes: Compass 406 on many homedetails URLs — use CB/broker/Victory/BDG. Hilham syndication stale-Active vs MLS Expired 25 Sep. Clarkson Garretts URL now MLS **1720104** (power at road) vs keep **1720108**. Gainesville realty.com “Closed” vs CB Active 8 Nov / Fox&Riley Active 9 Nov — treat as Active. Harriman landandlegacy 504 / stale Active vs innovatelistings **Pending 3 Nov**. Gadsden Movoto sewer None — do not revive as $300k house+RV. Automations long prefill failed historically (`text` vs `prompt`). Daily 9:00 still unreliable vs manual Run now.

5. Problem Solving: $100k septic-in + electric-on-lot + no HOA + RV/STR is scarce (4 under preferred). $300k opens stretch vacant (Flippin, Waverly, Bybee, Crockett, Standing Rock) and would have admitted Gadsden on price alone but Gadsden fails septic. $300k vs ~$327k taxable+managed pool is a near-full spend. Vacant $100k does not fight that pool. Slack persistence = saved cloud v3, not this chat. Folder is not git.

6. All User Messages:
- Find land: electric, septic, >1 acre, 4–6 in snow, Active, 30 min city, no HOA, zoning RV+rentals; ask questions.
- (AskQuestion) vacant_ok; cash 100K; either electric; well later; live_in_rv + guest_rv + str_dwelling; snow = 4–6 inch storm.
- Expand to 0 state income tax. / No Alaska. / SMS when new listings? / Slack notify two Gmails; DM both.
- Channel b2houselistings; Daily; Connect Slack now. / also add listings that have state income taxes. Does not have to snow. / finish slack; how to find workspace url; okay finished; correct and send sample; yes (open Automations).
- refresh canvas; not posting to Slack; persistent cloud; yes; automation failed to open; failed to load; seems to work verify; k,-=-; running; how long; run succeeded no Slack; yeah let's do that; run search now post slack; alert if 706 Topside Spencer drops; why no morning Slack; If nothing new post No new matches; slack did not receive again; started v2 test; test run no slack.
- properties with RV hookups that include a house, Active, other params? / price range 250K / do not include mobile homes / update automation for additional params / yes / rerun / add links to dropped this pull / Include a nice to have would be a basement / include vacant land with no house as viable going forward / refresh / add links to listings in dropped this pull now and whenever refresh / remove locations in texas / what is the maximum price we are searching for on a property currently? / Let's increase ceiling to 300000 / and refresh listings

7. Pending Tasks:
- Finish evening 10 Nov **$300k refresh on both canvases** (house-rv-250k and land-utilities-100k): intro/stats/callouts/tables; add stretch listings with Links; move Gadsden dropped reason to **no septic** (keep link); add Standing Rock/Flippin/Waverly/Bybee/Crockett; Spencer is stretch not over-hunt-cap; Harriman stays Dropped Pending with link; Valley Head contingent; Hilham expired linked.
- Confirm v2 enabled vs v3 saved; add Texas out + $300k + vacant-is-a-hit + basement plus + no MH to Slack instructions if v3 already saved.
- Optional: Spencer watch still $119k.

8. Current Work: Immediately before compaction, locking **~$300k** hunt ceiling and starting the live refresh. Intake, conversation, and land-utilities-watch.md were updated with the new cap and new stretch watch rows. Live fetches this evening: Sims $79k Active; Lee Hollow $73k Active+ROFR; Spencer $119k Active (no Slack); Paris $209.9k Active; Valley Head Contingent; Clarkson 1720108 Active $40k; Gainesville CB Active $55k; Casper CB Active $240k; Gadsden $299.9k Active but sewer None; Standing Rock $235k Active 10 Nov (power/well/septic/dual RV). **Canvases were not yet edited** for this evening pull.

9. Optional Next Step: Resume by updating `house-rv-250k.canvas.tsx` and `land-utilities-100k.canvas.tsx` to the $300k evening board, then give Brooks the user-facing refresh (ceiling $300k; what the extra $50k added; Gadsden still out for septic; canvases linked). Quote of latest user request: “Let's increase ceiling to 300000” / “and refresh listings.” Mid-stream: watch/intake/conversation written; canvas paint incomplete.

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

Today's date: Tuesday Nov 10, 2026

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

Rank options by fit, time-to-reliable-pay, and whether they can replace a job (scale, stability, runway). Treat low-cap gigs as bridges only.</always_applied_workspace_rule>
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
- gemini-4-argon-medium
- gemini-4-carbon-medium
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
<namespace name="cursor-origin" tools="get_repository, list_repositories, list_namespaces, list_group_members, create_repository, get_file_contents, get_git_tree, grep_contents, list_branches, list_commits, commit_read, compare_commits, sync_mirror, list_pull_requests, pull_request_read, get_pull_request_requirements, get_pull_request_attachment, upload_pull_request_attachment, create_pull_request, update_pull_request, update_pull_request_base, merge_pull_request, create_pull_request_review, update_pull_request_review, dismiss_pull_request_review, create_pull_request_comment, create_pull_request_inline_comment, reply_pull_request_review_thread, update_pull_request_review_thread, update_pull_request_comment, update_pull_request_labels, create_label, request_pull_request_reviewers, remove_pull_request_reviewers, checks_read, rerun_checks" namespaceUseInstructions="Cursor Origin (origin.cursor.com) is a git host. These tools only see repositories hosted on Origin, addressed by their Origin namespace (owner) and repository name. A repository that only mirrors to Origin still counts as Origin-hosted. Repositories on GitHub or any other host are not visible here, so do not pass a GitHub owner or repository name; call list_namespaces to find the owners the caller can use." source="mcp" />
<namespace name="cursor-app-control" tools="move_agent_to_root, move_agent_to_cloned_root, create_repo, rename_chat, cursor_dialog, open_resource, open_automation, install_plugin" source="mcp" />
<namespace name="cursor-subscriptions" tools="subscribe_github_pr, subscribe_github_ci, subscribe_slack_thread, subscribe_slack_channel, subscribe_slack_new_channels, subscribe_linear_issue, subscribe_linear_comment, subscribe_origin_pr, subscribe_origin_ci, list_subscriptions, unsubscribe" source="mcp" />
<namespace name="cursor-computer-use" tools="computer_screenshot, computer_zoom, computer_click, computer_move, computer_drag, computer_type, computer_key, computer_scroll, computer_wait" source="mcp" />
<namespace name="user-slack" tools="slack_send_message, slack_schedule_message, slack_add_reaction, slack_create_conversation, slack_create_list, slack_update_list, slack_add_list_record, slack_update_list_record, slack_create_canvas, slack_update_canvas, slack_search_public, slack_search_public_and_private, slack_search_channels, slack_search_users, slack_read_channel, slack_read_thread, slack_read_canvas, slack_read_user_profile, slack_list_channel_members, slack_read_file, slack_read_list, slack_list_user_channels, slack_send_message_draft, slack_search_emojis, slack_get_reactions, slack_get_file_upload_url, slack_complete_file_upload" source="mcp" />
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
<timestamp>Thursday, Oct 15, 2026, 4:53 PM (UTC-4)</timestamp>
<user_query>
do not include mobile homes in the search results
</user_query>

### Turn 3 (Human)
<conversation_summary>
This session is being continued from a previous conversation that ran out of context. The summary below covers the earlier portion of the conversation.

<summary>
1. Primary Request and Intent: Brooks uses the local “find brooks a new job” project at `C:\Users\Arch Valor\Desktop\find-brooks-a-new-job` (not a git remote) for full-time income via an owned business, not a side hustle and not another corporate IT W-2. Notes live in `conversation.md` and `intake.md`; read those before advising and update them when he shares facts. Redacted money only. Stay at Red Hat through 1 Oct 2028 unless a business already replaces bills. Do not spend emergency $35k or retirement. This thread is the land / RV+rental housing hunt (housing + rental offset ~$10k–$25k net), not the ~$152k business.

Land-hunt locks (evolved): vacant OK if utilities in; cash ~$100k for vacant land; electric pole/meter or 50-amp; septic tank installed (lagoon = flag, not perc); water later; Active only; >1 acre; no HOA/POA; ~30 min of a city/large town (Livingston-size soft pass); zoning = live-in RV + guest RV + STR tiny house/casita (not LTR). 30 Sep 2026: taxed states in; snow optional; Alaska still hard no. Cleveland County NC RV-as-dwelling ban and Caldwell County NC RA-20 10-acre RV rule remain zoning facts.

15 Oct 2026: Brooks asked for Active properties with RV hookups **and a house structure**, then raised that option’s cash cap to **~$250k**. Then: **do not include mobile homes** in those results (manufactured/mobile out; site-built house/cabin only). Tiny home on crawl (Sims) was kept as not MH; shop-with-bath is not a house.

Slack: wanted SMS, then DMs to `brooksthomp@gmail.com` and `bsaylo@gmail.com`. Channel `#b2houselistings` (private, `C0C5LFAHX9T`, `chitchatpaddywhack.slack.com`). Members: Brooks `U01DB4S6MGF` / @bsaylo, GBrooks `U01KU2CARNG` / @brooksthomp, Cursor bot `U0C7BN0CMKR`. Daily 9:00 local intended. Sample 30 Sep from this chat. Cloud Automation: first prefill failed; short draft loaded; v1 succeeded with no Slack (old “post nothing if nothing new” and/or empty Slack channel). Heartbeat “No new matches” requested. v2 **Land listing Slack alert v2** (`https://cursor.com/custom-agents/9044cce7-c4c1-11f1-ac31-5e2d0494121f`) posted as Cursor: 10 Oct 11:49 ET and 13 Oct 18:07 ET `No new matches`. Scheduled 9:00 did **not** post 11–13 Oct; only manual Run now. Spencer price watch: ping if **706 Topside Dr, Spencer TN** drops **below $119,000** (baseline 8 Oct). Cursor joined channel 8 Oct 14:19.

2. Key Technical Concepts: Cursor Canvas (`cursor/canvas`; Pill tone not `"danger"`); Cursor Automations (cron `0 9 * * *`; `prompts: [{ "prompt": "..." }]`; Slack `C…`; prefill only to active Glass view; cannot edit saved automations from chat; long prefill “failed to load automation”); Cloud Agents dashboard (browser login blocked); Slack MCP `user-slack` (this-chat posts as Brooks “Sent using Cursor”; cloud posts as Cursor bot); private channel needs Cursor app invited; MLS vs stale syndication; Casper/Harriman/Sims live broker pages.

3. Files and Code Sections:
- `C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md` — land hunt, Slack, house+RV $250k, no mobiles.
- `C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md` — land locks; house+RV ~$250k, no MH.
- `C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md` — last vacant check 8 Oct 2026 evening ET. Watchlist: Gainesville MO 60322873 Active $55k; Clarkson KY 1720108 Active $40k; Lee Hollow 3309049 Active $73k ROFR (THFRE Active 8 Oct / CB 15 Oct still ROFR); Spencer 243934/3184193 Active $119k price-drop alert; Casper 20263876 Active $240k; Hilham 1333829 Expired 25 Sep. House+RV section: Sims, Casper, Harriman, Valley Head contingent; Sticky Ridge dropped as MH.
- `C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\rv-casita-watch.md` — last check 21 Sep 2026; $200k casita hunt; Music Rd later off-market; Harriman/Bullen Gap still relevant as non-house or vacant.
- Canvas `...\canvases\land-utilities-100k.canvas.tsx` — vacant $100k board, last refresh 8 Oct.
- Canvas `...\canvases\house-rv-250k.canvas.tsx` — **created 15 Oct**, then **edited to exclude mobiles**. Current ranked Active: (1) 660 Barber Rd Sims AR $79k 2022 tiny home crawl + RV amp TBD; (2) 16471 Hwy 20 Casper WY $240k 1-bed cottage + 50-amp/3×30/3 dumps; (3) 592 Morgan Co Hwy Harriman TN $165k shop-bath + dual 50-amp (not a house). Contingent: 519 Carmichael Rd Valley Head AL $195k house+full RV (Contingent 1 Oct). Dropped: Sticky Ridge (mobile), Music Rd off market, Ash Flat sold 15 May, Bullen Gap vacant, Topside vacant, Gadsden $299.9k over cap.
- Slack posts: live pull 8 Oct `p1791484307639739`; Spencer watch `p1791486449897469`; v2 No new matches 10 Oct `1791647386.376219`; 13 Oct `1791929225.028149` / `https://chitchatpaddywhack.slack.com/archives/C0C5LFAHX9T/p1791929225028149`.

4. Errors and Fixes: Compass 404 Lee Hollow — use thfre.com. Hilham syndication stale-Active vs MLS Expired 25 Sep. Slack DMs to two Gmails impossible; use shared channel. `open_automation` `{text}` vs `{prompt}`; long payload “failed to load automation”; short payload loaded. v1 Run succeeded, no Slack — “post nothing” + possible empty Slack `{}`. v2 always-post fixed manual tests. Daily 9:00 still missing 11–13 Oct. Ash Flat / Music Rd syndication still “Active” after sold/off-market. Valley Head USDA/CB stale-Active vs Valley MLS Contingent 1 Oct. User: exclude mobile homes — Sticky Ridge and Lee Hollow MH off house+RV board.

5. Problem Solving: $100k + septic-in + electric-on-lot + no HOA + RV/STR is scarce. House+RV+$250k without MH is also scarce: two Actives (Sims tiny, Casper cottage); best true house+RV is contingent (Valley Head). Harriman is dual 50-amp but shop not house. $165k–$240k fights ~$327k cash-house pool. Slack persistence = Cursor Automation v2, not this chat. This folder is not git; prompt contains filters. Private channel posts need Cursor app in channel (done).

6. All User Messages:
- Find land: electric, septic, >1 acre, 4–6 in snow, Active, 30 min city, no HOA, zoning RV+rentals; ask questions.
- (AskQuestion) vacant_ok; cash 100K; either electric; well later; live_in_rv + guest_rv + str_dwelling; snow = 4–6 inch storm.
- Expand to 0 state income tax.
- No Alaska.
- SMS when new listings?
- Slack notify brooksthomp@gmail.com and bsaylo@gmail.com; DM both; questions?
- 1. Channel b2houselistings already created. 2. Daily. 3. Connect Slack now.
- also add listings that have state income taxes. Does not have to be a state that has 4 to 6 inches of snow.
- finish setting up slack connection
- how to find workspace url
- okay finished
- correct and send a sample notification now
- yes (ready to open Automations editor)
- refresh the canvas with listings
- This is not posting to Slack. How can we make this persistent in the cloud so cursor does not need to be active on my computer to run this search and ping slack?
- yes
- automation failed to open with parameters you provided it
- failed to load automation is the error message
- it seems to work. verify it's working
- k,-=-
- it says running
- how long should it take to run?
- it says run succeded but i don't see any think in the slack channel
- yeah let's do that
- and let's run the search now, and post it into slack
- alert the slack channel if this property, 706 Topside Dr, Spencer, TN 38585 reduces in price
- why didn't the slack message send this morning?
- If nothing new, post exactly one short line to #b2houselistings: No new matches.
- slack did not receive a message from automation again today. fix the issue
- started a test run on v2
- i just ran a test run and don't see slack updated
- Is there any properties with rv hook ups that include a house structure that is currently active on the market with the other parameters I provided?
- price range goes up 250K with this option
- do not include mobile homes in the search results

7. Pending Tasks:
- Confirm v2 enabled, daily 9:00 **local**, v1 off (scheduled pings missing 11–13 Oct).
- Optional: Spencer $119k watch still in v2 prompt.
- House+RV no-MH: call Sims for 50-amp / not titled MH; call Casper still Active; watch Valley Head bounce-back. Do not revive Sticky Ridge/Lee Hollow as house+RV.
- Vacant $100k board 8 days+ stale vs 15 Oct house pull; live MLS refresh if Brooks says refresh.

8. Current Work: Immediately before compaction, applying Brooks’s lock **no mobile homes** on the $250k house+RV hunt. Dropped Sticky Ridge (MLS 2602122, 1968 mobile). Updated `house-rv-250k.canvas.tsx` (canvas TS check: no errors), `land-utilities-watch.md`, `intake.md`, `conversation.md`. Ranked remaining: Sims $79k tiny home (not MH) + RV amp TBD; Casper $240k cottage + multi-RV; Harriman $165k shop-bath dual 50-amp as non-house near-miss. Valley Head contingent. Had **not yet sent the user-facing reply** confirming mobiles are out and listing the new board.

9. Optional Next Step: Send the user-facing answer: mobiles excluded; Sticky Ridge off the board; remaining Actives Sims then Casper; canvas link `[House plus RV $250k](C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx)`. Quote of latest user request: “do not include mobile homes in the search results.” Mid-stream: files already updated; reply not yet delivered.
</summary>

Full verbatim rollouts of previous segments are available at C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job/agent-transcripts/84ad02e1-224b-4140-9d3b-504944f3233d/compaction/segment_*.md.  See C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job/agent-transcripts/84ad02e1-224b-4140-9d3b-504944f3233d/compaction/INDEX.md for a table of contents.  Use read_file or grep to recover specific details (exact code, file paths, tool outputs) if this summary is insufficient.  Do NOT modify these files.
</conversation_summary>
Continue the conversation from where it left off without asking the user any further questions. Resume directly - do not acknowledge the summary, do not recap what was happening, do not preface with "I'll continue" or similar. Pick up the last task as if the break never happened.

### Turn 4 (Assistant)
Mobile and manufactured homes are off this board. Reagan TN (Sticky Ridge) is out.

That leaves two Active listings that still have a **non-mobile dwelling plus RV hookups** under **~$250k**:

**1. 660 Barber Rd, Sims AR — $79,000.** 2022 tiny home on a crawl space (not a mobile home), new septic, no HOA, RV hookup. Amp level is not in the MLS. Mount Ida is about 15 minutes.

**2. 16471 Hwy 20, Casper WY — $240,000.** Wood-sided 1-bed cottage, 50-amp plus three 30-amp hookups and three septic dumps. Last MLS refresh I trust is 22 Aug — call before treating it as live.

Harriman TN at $165k is still only a shop with a bath, not a house. Valley Head AL is still the closest true stick-built house plus full RV hookup, and it is **Contingent**.

Updated board: [House plus RV $250k](C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx). Say if tiny homes should be out too.

### Turn 5 (Human)
<timestamp>Thursday, Oct 15, 2026, 5:35 PM (UTC-4)</timestamp>
<user_query>
update the automation so if these additional search parameters hit, it will also update slack
</user_query>

### Turn 6 (Assistant)
I'll read the automation skill and your current hunt notes so Slack gets the house-plus-RV hits as well as the vacant-land board.
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\skills-cursor\automate\SKILL.md
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- limit: 150
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- limit: 120
[tool_request: Glob]
- glob_pattern: **/*.{md,canvas.tsx}
- target_directory: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job
[tool_request: GetDynamicTools]
- namespace: cursor-app-control
- toolName: open_automation

### Turn 7 (Function)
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

### Turn 8 (Function)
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

- Pick **one**: 2028 acquisition search **or** insurance license **or** bookkeeping practice. Do not start all three.
- $30k stays a search / license / software budget. No inventory, no franchise fee yet, no trading course.
- Do not use Red Hat time, IP, or customers.

Driver + drone path (if field work is allowed):

- Part 107 in the 10-hour weeks (exam + TSA). Do **not** build a Realtor photo portfolio as the product.
- One B2B offer: monthly volume/stockpile **or** roof/solar condition PDF. Price a retainer, not a $150 flyover.
    90|- $3k–$8k airframe + liability from the $30k only after one paid commercial conversation, not before.
- Do not buy a hot-shot truck.

## Life calendar (not income, but filters spend/time)

- **40th birthday: 1 Oct 2027** (Friday). Planning a cruise. Cheapest US sailing window is typically **late Sep–mid Nov**; September is usually the lowest fares (Caribbean hurricane-season discount). Oct 1 sits inside that cheap window.
- US **homeports** (embarkation): 25+ ports. Volume is Florida (Canaveral, Miami, Everglades, Tampa, Jacksonville) plus Galveston, New Orleans, Mobile; East Coast NYC metro / Baltimore / Norfolk / Boston; West Coast LA–Long Beach / San Diego / SF / Seattle; Hawaii (Honolulu); Alaska (Seward/Whittier); San Juan, PR. Canvas: `canvases/us-cruise-departure-ports.canvas.tsx`.
- **Galveston Sep 2027:** Filter locked to **7–8 nights**. Birthday-week onboard: **Breeze 25 Sep** (7), **Icon 25 Sep** (8), **MSC 26 Sep** (7). **Liberty 1 Oct** (7) leaves that afternoon. Skip **Liberty 24 Sep** (home 1 Oct AM). Jubilee 8-night Bahamas next is **2 Oct**. Canvas: `canvases/galveston-sep-2027-cruises.canvas.tsx`.
- Food is included on all of those (main dining + buffet); **alcohol is not** except **MSC Yacht Club** (Premium Extra in the fare). Carnival CHEERS! from Galveston starts **day 2**.
- **MSC Yacht Club Seascape 26 Sep 2027** (2 adults, taxes in, agency quote 15 Sep 2026): Interior Suite **~$2,130 pp**; Deluxe balcony **~$3,190 pp**; Grand **~$3,300 pp**. Confirm on mscruisesusa.com. Yacht Club gratuities may still apply (~$23 pp/night).
   100|
## Land hunt (this chat, 21 Sep 2026)

Musts: Active; vacant OK; electric in (pole/meter or 50-amp); septic in; **>1 acre**; **no HOA**; ~30 min of a city/large town; zoning for **live-in RV + guest RV + STR dwelling**. Cash **~$100k**. Water later. **Snow optional. Taxed states in. Alaska out.**

Live pull **8 Oct 2026 afternoon:** Hilham still **Expired 25 Sep** (KAARMLS). Remaining vacant under-cap: Gainesville MO $55k; Clarkson KY $40k; Lee Hollow TN $73k (ROFR). Spencer $119k vacant dual-pad. Canvas: `canvases/land-utilities-100k.canvas.tsx`. Watch: `land-utilities-watch.md`.

**House + RV option (locked 15 Oct 2026):** site-built house/cabin + RV hookups, cash **~$250k**. **Mobile / manufactured homes out** (Brooks, 15 Oct). Live pull: **Sims AR $79k** (2022 tiny home + RV, amp TBD); **Casper WY $240k** (cottage + multi-RV). Harriman $165k is shop-bath + dual 50-amp, not a house. Sticky Ridge Reagan dropped (mobile). Valley Head AL contingent. Canvas: `canvases/house-rv-250k.canvas.tsx`.

**Slack:** 13 Oct 2026 18:07 ET — v2 test posted `No new matches` to `#b2houselistings` (~3 min after Brooks started the run). Prior cloud post was 10 Oct 11:49 test; no 9:00 pings on 11–13 Oct. Manual Run now works; scheduled daily may be off or not 9:00 local. Spencer watch still $119k.
   110|
## Property search (21 Sep 2026)

Brooks asked for US land: 1+ acre, sewer / 50-amp / water RV hookups, existing casita or building, 30 minutes of a large town, then build a tiny house as home base and rent the RV with the casita.

Honest rank vs the income plan: **housing with a rental offset, not the $152k business.** One casita + one RV site is roughly **$10k–$25k net**. A licensed 20-site park can be a 2028 purchase; those listed this week at **$1M–$8M**.

Market: no live listing hit every requirement. Closest shapes were Texas — Dayton tiny + 3 RV pads ~$162k (may have sold), Breckenridge lake tiny + RV $229k (fails the 30-minute city clock), Bandera 3x 50-amp creek lot $400k (no casita, floodplain). “Sewer” on 1+ acre is almost always **septic**. Three occupied units (tiny house + casita + RV stay) often triggers **county RV-park rules**. Cleaner legal shape: owner lives on site; guests book **casita + pad as one stay**.

Canvas: `canvases/rv-casita-property-search.canvas.tsx`. Brooks locked **~$200k cash**, **septic OK**, **city size flexible**. Climate 21 Sep 2026: **temperate four seasons**, **~4–6 in snow/year** preferred. Texas/NY/Prineville dropped. No full-spec Active under $200k in the belt.
   120|
Live refresh 21 Sep 2026 evening: original five still **Active**. New under-cap: Harriman TN shop + dual 50-amp $175k; Blue Ridge GA two-tract RV pads $189.9k; Mountain View AR cabin + 30-amp $149.9k. Watch list: `rv-casita-watch.md`. Say **refresh** to re-hit MLS.

## Saved chat: RV site plus cassita AND tiny house

Named 21 Sep 2026. This is the property hunt, not the $152k income path. One casita + one RV stay is a **~$10k–$25k net** offset. Stay at Red Hat through **1 Oct 2028**. Do not spend emergency $35k or retirement. House pool is taxable + managed (~$327k); cash cap for this hunt is **~$200k**.

Locked: Active only; ≥1 acre; casita/building preferred; water + 50-amp + septic dump OK; town size flexible; A+B as **one guest package**; temperate; ~4–6 in snow/year; hunt TN / NC west valleys / northern AR / northern GA.

## Open items
   130|
- Confirm spouse income: **$2,600/month vs $60k/year**
- Confirm whether **$143k** is gross or net
- List true monthly spend besides **~$1k** RV
- ~~Clarify “no IT”~~ **resolved 15 Sep 2026:** no **corporate IT job**; owned Cursor/AI work is allowed
- Confirm **$30k** build vs **$35k** emergency overlap

## Session log

- 20 Aug 2026: Named this agent; saved folder on Desktop (no git). Agreed full-time path, redacted money, life goals as filters.
   140|- 24 Aug 2026: Brooks filled intake (salary, benefits, Fidelity totals screenshot, skills, RV, quit date, business / leave IT). Agent wrote `intake.md`, this file, and the ranking canvas. Asked Brooks to save the conversation — this update is that save.
- 15 Sep 2026: Planning a 40th-birthday cruise for **1 Oct 2027**. Researched cheapest US cruise season (Sep lowest; Sep–mid Nov cheapest stretch). Canvas: `canvases/us-cruise-cheapest-season.canvas.tsx`.
- 15 Sep 2026: Listed US cruise homeports vs ports of call. Florida/Gulf for cheapest Caribbean window; Alaska and Canada/NE thinning around Oct 1. Canvas: `canvases/us-cruise-departure-ports.canvas.tsx`.
- 15 Sep 2026: Galveston September 2027 sailing calendar filtered to **7–8 nights**. Birthday-week shortlist: Breeze 25 Sep, Icon 25 Sep, MSC 26 Sep, or Liberty 1 Oct. Canvas: `canvases/galveston-sep-2027-cruises.canvas.tsx`.
- 15 Sep 2026: Inclusions: meals in fare; alcohol extra except MSC Yacht Club. CHEERS! Galveston activates day 2.
- 15 Sep 2026: New chat — continue full-time **income** search (business, not another IT job). Reconfirmed ranking; locked buyer + priced offer on the ranking canvas. Next work is a one-page offer and 40-name list, not branding.
- 15 Sep 2026: Brooks clarified “no IT” = **no corporate IT job**. Cursor/agents unparked as delivery skill. Re-ranked: Cursor-powered ops studio #1; productized agent install for professional-services firms #2.
- 15 Sep 2026: Asked for options that **do not require** the stated skillset, easiest entry, still ~$152k. New ranking: buy cash-flow in 2028; insurance license; bookkeeping practice. Canvas: `canvases/easiest-entry-income.canvas.tsx`.
- 21 Sep 2026: Climate filter — temperate, ~4–6 inches of snow preferred. Dropped Gulf/Texas heat and NY snowbelt. Canvas updated.
- 21 Sep 2026: Saved chat **RV site plus cassita AND tiny house**. Live-refresh protocol locked in `rv-casita-watch.md`. Evening re-check: original five still Active; added Harriman TN $175k and Blue Ridge Bullen Gap $189.9k under the cash cap.
   150|- 21 Sep 2026: New land hunt — vacant OK, electric + septic installed, >1 acre, no HOA, ~$100k, 4–6 in storm snow, RV + guest pads + STR. Live pull: Hilham TN $76k is the only clean Active under cap.
... 21 lines not shown ...

### Turn 9 (Function)
[tool_response]
# Intake

Round numbers. No account numbers, logins, or statements stored here.

Last updated: 2026-09-30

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
- Region: **temperate four-season** belt; **~4–6 inches of snow a year** preferred (light winter, not a snowpack). Hunt: TN valleys, NC piedmont/west valleys, northern AR, northern GA. Out: Gulf/south TX heat with no snow; Northeast snowbelt (~50 in+).
- Rental: wants **both** (A) guests in casita and/or their own RV **and** (B) rent Brooks’s RV with the casita — treat as **alternate packages**, not concurrent listings, unless the county allows 2–3 rental units

Working hunt: TN valleys, NC piedmont/west valleys, northern AR, northern GA. Existing dwelling so the $30k is not a second house. **Active listings only** (no sold/pending/expired). **Live refresh:** re-fetch primary MLS the same day before recommending; watch list in `rv-casita-watch.md`. Analysis: `canvases/rv-casita-property-search.canvas.tsx`.

Chat name for this thread: **RV site plus cassita AND tiny house**.

## Land-only hunt (opened 21 Sep 2026, this chat)
    90|
Locked 21 Sep 2026:

- **Vacant OK** if electric + septic are in (building not required)
- Cash cap **~$100k**
- Electric: pole + meter **or** 50-amp pedestal
- Water: **can add later**
- Zoning musts: **live in RV**, **guest RV pads**, **STR of a tiny house/casita**. Long-term house rental is not a must.
- Snow: **optional** (locked 30 Sep 2026). A 4–6 inch storm is a plus, not a must.
- Active only; **>1 acre**; **no HOA**; ~30 min of a city or large town.
   100|- **State tax (updated 30 Sep 2026):** states **with** a wage income tax are in. 0% wage tax is a plus, not a must. **Alaska out** (Brooks, 21 Sep). Florida and south Texas may return if the other musts fit.

Live board: `land-utilities-watch.md`. Analysis: `canvases/land-utilities-100k.canvas.tsx`. Refresh 8 Oct: **Hilham still Expired 25 Sep**. Remaining vacant under-cap: Gainesville MO $55k; Clarkson KY $40k; Lee Hollow TN $73k (ROFR).

**House + RV option (15 Oct 2026):** cash **~$250k** if the lot already has a **site-built** house/cabin **and** RV hookups. **No mobile / manufactured homes.** Board: `canvases/house-rv-250k.canvas.tsx`. 15 Oct pull after MH filter: Sims AR $79k tiny home; Casper WY $240k cottage; Harriman shop-bath $165k. Reagan Sticky Ridge dropped (mobile). Valley Head AL contingent.

This is housing + rental offset, not the $152k business. Do not spend emergency $35k or retirement.


### Turn 10 (Function)
[tool_response]
Result of search in 'C:\Users\Arch Valor\Desktop\find-brooks-a-new-job' (total 5 files):
- ../.\conversation.md
- ../.\intake.md
- ../.\land-utilities-watch.md
- ../.\rv-casita-watch.md
- ../.\README.md


### Turn 11 (Function)
[tool_response]
{
  "tool": "open_automation",
  "description": "Open the Glass Automations UI, optionally opening an existing automation by automationId or starting a new automation from a templateId and/or structured prefillWorkflowData. Use this instead of opening cursor.com automation URLs or putting raw prefill data in cursor:// URLs. Calls with prefillWorkflowData require tool approval before the data is trusted by the form, and prefill data is sent only to the active Glass view.",
  "inputSchema": {
    "$schema": "https://json-schema.org/draft/2020-12/schema",
    "type": "object",
    "properties": {
      "automationId": {
        "type": "string",
        "minLength": 1,
        "maxLength": 512,
        "description": "Optional existing automation id to open in the Automations UI."
      },
      "view": {
        "type": "string",
        "enum": [
          "edit",
          "view",
          "runs"
        ],
        "description": "Which existing automation view to open. Defaults to edit. Requires automationId."
      },
      "templateId": {
        "type": "string",
        "minLength": 1,
        "maxLength": 512,
        "description": "Optional automation template id to preselect in the new automation form."
      },
      "prefillWorkflowData": {
        "type": "object",
        "propertyNames": {
          "type": "string"
        },
        "additionalProperties": {},
        "description": "Optional workflow data JSON object used to prefill the new automation form. The payload is sent only to the active Glass view and is not put in a URL or browser storage."
      }
    },
    "additionalProperties": false
  }
}

### Turn 12 (Assistant)
I can't edit the saved daily alert from chat, so I'll draft a replacement that posts both vacant-land and house-plus-RV hits. Pulling the current alert wording and Slack channel first.
[tool_request: Grep]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job
- pattern: No new matches|Land listing Slack|house-rv|b2houselistings|9044cce7
[tool_request: Grep]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts
- pattern: Land listing Slack alert v2|prefillWorkflowData|No new matches
- glob: *.md
- head_limit: 40
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- limit: 80
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- offset: 150

### Turn 13 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
.\conversation.md
  107:**House + RV option (locked 15 Oct 2026):** site-built house/cabin + RV hookups, cash **~$250k**. **Mobile / manufactured homes out** (Brooks, 15 Oct). Live pull: **Sims AR $79k** (2022 tiny home + RV, amp TBD); **Casper WY $240k** (cottage + multi-RV). Harriman $165k is shop-bath + dual 50-amp, not a house. Sticky Ridge Reagan dropped (mobile). Valley Head AL contingent. Canvas: `canvases/house-rv-250k.canvas.tsx`.
  109:**Slack:** 13 Oct 2026 18:07 ET — v2 test posted `No new matches` to `#b2houselistings` (~3 min after Brooks started the run). Prior cloud post was 10 Oct 11:49 test; no 9:00 pings on 11–13 Oct. Manual Run now works; scheduled daily may be off or not 9:00 local. Spencer watch still $119k.

.\intake.md
  104:**House + RV option (15 Oct 2026):** cash **~$250k** if the lot already has a **site-built** house/cabin **and** RV hookups. **No mobile / manufactured homes.** Board: `canvases/house-rv-250k.canvas.tsx`. 15 Oct pull after MH filter: Sims AR $79k tiny home; Casper WY $240k cottage; Harriman shop-bath $165k. Reagan Sticky Ridge dropped (mobile). Valley Head AL contingent.

.\land-utilities-watch.md
  60:## Price alerts (Slack `#b2houselistings`)
</workspace_result>

### Turn 14 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
.\conversation.md
  109:**Slack:** 13 Oct 2026 18:07 ET — v2 test posted `No new matches` to `#b2houselistings` (~3 min after Brooks started the run). Prior cloud post was 10 Oct 11:49 test; no 9:00 pings on 11–13 Oct. Manual Run now works; scheduled daily may be off or not 9:00 local. Spencer watch still $119k.
</workspace_result>

### Turn 15 (Function)
[tool_response]
# Land with power + septic (~$100k)

Chat: land hunt (this thread). Refresh on demand: say **refresh**. Do not quote a prior session’s status without re-fetching primary MLS the same day.

Last live check: **8 Oct 2026, afternoon ET**.

## Locked filters

- **Active only.** Drop Sold, Pending, Contingent, Expired, Withdrawn.
    10|- Cash **~$100k**. Over-cap stays on the board only if it is the closest *use* match.
- **More than 1 acre** (1.00 acre fails).
- Electric **on the lot** (pole + meter or 50-amp). “At the road” is a gap.
- Septic **tank installed**. Perc / permit / “available” is a gap. A lagoon counts as installed wastewater but is not a conventional tank — flag it.
- Water can wait.
- **No HOA / POA.**
- ~30 min of a city or large town (Livingston-size towns are a soft pass until Brooks says no).
- Snow: **optional**. A 4–6 inch storm is a plus, not a must.
- Zoning musts: live in RV, guest RV pad, STR of a tiny house.
- Vacant OK.
    20|- **State tax:** allowed. 0% wage tax is a plus, not a must. **Alaska out** (Brooks lock). Florida and south Texas may return if the other musts fit.

Primary sources beat syndication.

## Watchlist (re-fetch these URLs)

| Address | MLS | Cap | Status this check | Primary URL |
| --- | --- | --- | --- | --- |
| 291 County Road 804, Gainesville MO | SMRMLS 60322873 | Under | Active $55k | https://www.compass.com/homedetails/291-County-Road-804-Gainesville-MO-65655/2DZT13_pid/ |
| 1330 River Rd, Clarkson KY | Metro Search 1720108 | Under | Active $40k | https://garrettsrealty.com/home/1330-river-rd-clarkson-ky-42726-68e90496 |
    30|| 737 Lee Hollow Rd, Indian Mound TN | RealTracs 3309049 | Under | Active $73k + ROFR (THFRE Active 8 Oct; CB updated 5 Oct) | https://www.thfre.com/property/3309049/ |
| 706 Topside Dr, Spencer TN | 243934 / RealTracs 3184193 | Over | Active $119k — **price-drop alert to Slack** if below $119k | https://www.soldbyfarley.com/property/243934/ |
| 16471 Hwy 20, Casper WY | 20263876 | Over | Active $240k | https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/ |
| 174 Turkey Town Rd, Hilham TN | KAARMLS 1333829 | — | **Expired 25 Sep 2026** (watch for relist) | https://www.compass.com/homedetails/174-Turkey-Town-Rd-Hilham-TN-38568/S3V8G_pid/ |

## New-listing scan queries

- Tennessee unrestricted land septic installed electric acreage under $100000 Active
- Missouri Kentucky Arkansas North Carolina land septic installed electric 2 acres under $100000 Active no HOA
- Florida land septic well electric 2 acres under $100000 Active no HOA
    40|- Casper OR Cheyenne WY land septic RV hookup under $250000 Active
- north Texas Amarillo Lubbock land septic installed under $100000

Skip: perc-only, electric-at-the-road-only, HOA/POA lake lots, 1.00 acre, Sold/Pending/Expired, Alaska.

## Do not revive

Keshena WI Legend Lake (POA); Neshkoro WI Sold; Glidden WI Closed; Clifton Morrison Creek Pending; Grover NC Cleveland County RV ban; Westfield NC 1.00 acre; LandHabit Pottawatomie Sold; Lakeland GA (utilities not in); Meadview AZ (confirm utilities before reopening); Jefferson SD Sold; Riverton WY 8 Mile Rd Sold; Thornton TX (over cap); **all Alaska**; 5924 Adako Rd Lenoir NC (RA-20 10-acre RV rule); 1126 Rector Corner Marshall NC Sold; 7 Asher Dr Hardy AR Closed; 11150 NW 78th Chiefland FL Sold; 234 Lower Standing Rock Dover TN ($245k over cap); Gepp AR Serenity Ct Pending; Kyles Ford TN (power at road, septic needed).

## House + RV option (~$250k, locked 15 Oct 2026)
    50|
Same locks as above, plus a **site-built house/cabin** and RV hookups. **Mobile / manufactured homes are out.** Vacant dual-pad lots stay on the $100k land board.

| Address | MLS | Status this check | Primary URL |
| --- | --- | --- | --- |
| 660 Barber Rd, Sims AR | CARMLS 26035658 | Active $79k · 2022 tiny home (not MH) + RV hookup, amp TBD (11 Oct) | https://searcy.remaxarkansas.com/realestate/details/133959721/660-barber-road-sims-ar-71969 |
| 592 Morgan Co Hwy, Harriman TN | 1353824 | Active $165k · shop-bath + dual 50-amp (not a house) | https://www.thelandandlegacygroup.com/property-search/detail/145/1353824/592-morgan-co-hwy-harriman-tn-37748/ |
| 16471 Hwy 20, Casper WY | 20263876 | Active $240k · 1-bed + multi-RV (confirm; CB 22 Aug) | https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/ |
| 519 Carmichael Rd, Valley Head AL | 21927111 | **Contingent 1 Oct** · house + full RV | https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989 |

    60|## Price alerts (Slack `#b2houselistings`)

- **706 Topside Dr, Spencer TN 38585** — ping if asking price falls **below $119,000**. Baseline locked **8 Oct 2026**. MLS 243934 / RealTracs 3184193. Also ping Pending, Contingent, Sold, or Expired. Do not ping if it stays Active at $119k.

## After each refresh

Update this file’s **Last live check**, `intake.md`, `conversation.md`, and `canvases/land-utilities-100k.canvas.tsx`.


### Turn 16 (Function)
[tool_response]
... 149 lines not shown ...
   150|- 21 Sep 2026: New land hunt — vacant OK, electric + septic installed, >1 acre, no HOA, ~$100k, 4–6 in storm snow, RV + guest pads + STR. Live pull: Hilham TN $76k is the only clean Active under cap.
- 21 Sep 2026: Land hunt expanded to **0 wage-tax states**. TN already 0%; FL out on snow. Casper WY $240k is the 0-tax use match.
- 21 Sep 2026: Brooks locked **no Alaska**. Fairbanks and Ninilchik dropped. Hunt: TN, WY, north TX, SD, northern NV, WA, NH.
- 21 Sep 2026: New skills — **great driver**; willing to learn **drone / Part 107**. Ranked field businesses (reports and volumetrics, not listing photos). Canvas: `canvases/driver-drone-income.canvas.tsx`.
- 30 Sep 2026 evening: Canvas refresh. Hilham TN **Expired 25 Sep**. Remaining under-cap: Gainesville MO $55k, Clarkson KY $40k, Lee Hollow TN $73k (ROFR).
- 10 Oct 2026, ~1:45 AM ET: Brooks is parked in the RV at **Scenic City RV Campground, 20 Goose Ln, Ringgold** (Indian Springs), during Hurricane Isaias. Site is the Peavine Creek valley at the foot of Summit Hill, not on the ridge. High Wind Warning and Flood Watch through 8 AM Sunday.
- 10 Oct 2026, ~2:20 AM ET: Rerun. Isaias is post-tropical over southern Alabama (65 mph, moving north). Goose Lane warnings unchanged through 8 AM Sunday. Local wind still light.
- 11 Oct 2026, ~12:20 AM ET: Asked how to buy and butcher a whole cow near Chattanooga while parked in Ringgold. Household freezer beef, not the income path. Canvas: `canvases/chattanooga-whole-cow.canvas.tsx`. RV fridge cannot hold a quarter; a half needs about an 8 cu ft chest freezer.
- 11 Oct 2026, ~12:23 AM ET: Will slice steaks himself. Only cold storage is a **Norcold 1210** (~3.6 cu ft freezer). Wants steaks, roasts, ground, and brisket. Buying while parked at Ringgold.
- 11 Oct 2026, ~12:25 AM ET: Wants the whole cut that becomes ribeyes, not small portions. That piece is the **ribeye roll** (the rib, ribs 6–12). One side is about 10–16 lb. Both sides are every ribeye on the cow.
   160|- 11 Oct 2026, ~12:33 AM ET: Asked about **Southern Steer Butcher**, 20 Cherokee Blvd, Suite 124. They cut ribeyes in the shop. Quarter box is ~4 lb bone-in ribeye, vacuum sealed. Whole-loin option stays in their dry ager and they cut it. Phone 423-615-8737.
- 13 Oct 2026, ~6:19 PM ET: Band shirts for **Saylor Quartet** (four members). Roles: drummer/singer, harmonica/singer (8), bassist/cigar-box guitar/singer, guitar (eldest). Age order: guitar, bass, drums, harmonica. Shirts may differ; each must show the band name; shared primary color is red. Design questions open; not the income path.
- 13 Oct 2026, ~6:26 PM ET: Shirt lock: **crimson fabric**, four family shirts only, no personal names. Same small front wordmark **Saylor Quartet**. Large back caricature with that person’s instrument. Print-ready files for a website. Waiting on reference photos and which instrument goes on the bass/cigar-box shirt.
- 13 Oct 2026, ~6:37 PM ET: Who is who: **Sterling** harmonica (youngest), **Brooks** drums, **Dad** guitar (eldest), **Russ** bass and cigar-box guitar. Reference photos received. Front: that player's instrument plus **Saylor Quartet**. Back: that player with their instrument and the other three. Russ's shirt shows both instruments. Names stay off the shirts. Open: back layout, front size, how Russ appears on the other three backs.
- 13 Oct 2026, ~6:40 PM ET: Back layout: show **hero** and **lineup** options. Both instruments on **Russ's shirt only**. Front is a **left-chest** instrument with **Saylor Quartet** under it. Printer: **Custom Ink** (left chest 3.5×3.5 in, full back 12×16 in). Previews made. Waiting on which back layout to export.
- 13 Oct 2026, ~6:52 PM ET: Brooks picked **lineup (option B)** for the backs. Exported transparent PNGs at 3600×4800 (12×16 in, 300 dpi) in `saylor-quartet/backs/`. Fronts already in `saylor-quartet/fronts/`. Russ’s shirt shows bass plus a box-body guitar; headstock still reads a bit like a small guitar.
- 13 Oct 2026, ~7:17 PM ET: Long sleeves, not short-sleeve tees. Sizes: **Sterling** boys medium, **Russ** men’s 2XL, **Keith** men’s 2XL, **Brooks** men’s large. Budget matters. Keith is the new name for the eldest guitar player until confirmed. Vendor not ordered.
- 13 Oct 2026, ~7:22 PM ET: **Keith** is the guitar player. Fabric must be **darker crimson**, not Gildan red. Ship to **110 Maple Creek, Wallace, NC 28466**. No budget cap. Comfort Colors 6014 Crimson long sleeve fits the three men. No youth long sleeve exists in that crimson.
- 13 Oct 2026, ~7:26 PM ET: All four shirts must be the **same** primary color. Same-color path is Custom Ink **Comfort Colors Crimson** long sleeve, with Sterling in **adult small**. Boys-medium long sleeve is not made in that crimson.
- 13 Oct 2026, ~7:32 PM ET: Back shirt colors locked. **Dad** wears the olive polo on every back. **Brooks, Russ, and Sterling** wear the same dark navy on every back. Print files replaced in `saylor-quartet/backs/`.
   170|- 14 Oct 2026, ~4:11 PM ET: Shirt blank changed from Comfort Colors **Crimson** to Comfort Colors **Red**. Front logos stay cream with a black outline. Back ink colors stay the same. No new files.


### Turn 17 (Assistant)
[tool_request: Grep]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts
- pattern: Land listing Slack alert v2|always post|No new matches
- head_limit: 50
[tool_request: Glob]
- glob_pattern: **/compaction/**
- target_directory: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts

### Turn 18 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
.\conversation.md
  109:**Slack:** 13 Oct 2026 18:07 ET — v2 test posted `No new matches` to `#b2houselistings` (~3 min after Brooks started the run). Prior cloud post was 10 Oct 11:49 test; no 9:00 pings on 11–13 Oct. Manual Run now works; scheduled daily may be off or not 9:00 local. Spencer watch still $119k.
</workspace_result>

### Turn 19 (Function)
[tool_response]
Result of search in '.': 0 files found


### Turn 20 (Assistant)
[tool_request: Grep]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts
- pattern: Land listing Slack alert
- head_limit: 30
[tool_request: Glob]
- glob_pattern: **/*
- target_directory: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts

### Turn 21 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
No matches found
</workspace_result>

### Turn 22 (Function)
[tool_response]
Result of search in '.' (total 6 files):
- .\conversation.md
- .\intake.md
- .\land-utilities-watch.md
- .\rv-casita-watch.md
- .\README.md
- .\.cursor\rules\find-brooks-a-new-job.mdc


### Turn 23 (Assistant)
[tool_request: GetDynamicTools]
- namespace: cursor
- toolName: WebSearch
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts\84ad02e1-224b-4140-9d3b-504944f3233d\compaction\INDEX.md
- limit: 80

### Turn 24 (Function)
[tool_response]
{
  "tool": "WebSearch",
  "description": "Search web for real-time info on any topic; use for up-to-date facts not in training data, like current events or tech updates. Results include snippets and URLs.",
  "inputSchema": {
    "type": "object",
    "properties": {
      "search_term": {
        "type": "string",
        "description": "The search term to look up on the web. Be specific and include relevant keywords for better results. For technical queries, include version numbers or dates if relevant."
      },
      "explanation": {
        "type": "string",
        "description": "One sentence explanation as to why this tool is being used, and how it contributes to the goal."
      }
    },
    "required": [
      "search_term"
    ]
  }
}

### Turn 25 (Function)
[tool_response]
# Compaction Segment Index

| Segment | File | Turns | Approx bytes | Keywords |
|---|---|---|---|---|
| 000 | segment_000.md | 261 | 820950 | "Diagnosing", "failed", "Automations", "prefill", "Brooks", "editor", "provided", "parameters" |
| 001 | segment_001.md | 274 | 748557 | "Immediately", "before", "compaction", "applying", "Brooks", "mobile", "Dropped", "Sticky" |


### Turn 26 (Assistant)
[tool_request: Grep]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts\84ad02e1-224b-4140-9d3b-504944f3233d\compaction
- pattern: Land listing Slack alert v2
- head_limit: 20
[tool_request: Grep]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts\84ad02e1-224b-4140-9d3b-504944f3233d\compaction
- pattern: prefillWorkflowData
- head_limit: 20

### Turn 27 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
No matches found
</workspace_result>

### Turn 28 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
No matches found
</workspace_result>

### Turn 29 (Assistant)
[tool_request: Grep]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts\84ad02e1-224b-4140-9d3b-504944f3233d\compaction\segment_000.md
- pattern: No new matches
- head_limit: 15
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts\84ad02e1-224b-4140-9d3b-504944f3233d\compaction\segment_000.md
- offset: 1
- limit: 50

### Turn 30 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
.\conversation.md
  109:**Slack:** 13 Oct 2026 18:07 ET — v2 test posted `No new matches` to `#b2houselistings` (~3 min after Brooks started the run). Prior cloud post was 10 Oct 11:49 test; no 9:00 pings on 11–13 Oct. Manual Run now works; scheduled daily may be off or not 9:00 local. Spencer watch still $119k.
</workspace_result>

### Turn 31 (Function)
[tool_response]
# HISTORICAL -- DO NOT EDIT
# Record of compaction segment 000 (detail=verbose) from this same task.
# Use read_file or grep to look up details, but do not modify.

## Segment metadata
- Index: 000
- Turn count: 261
- Timestamp: 2026-10-08T15:03:35Z

    10|## Turn statistics

- Turns: 261 (Assistant=53, Function=196, Human=11, System=1)
- Tools used: CallDynamicTool (59), StrReplace (46), Read (45), GetDynamicTools (22), Glob (15), Grep (6), Write (3)
- Unique target files (37): C:\Users\Arch Valor\.cursor, C:\Users\Arch Valor\.cursor\extensions, C:\Users\Arch Valor\.cursor\mcp.json, C:\Users\Arch Valor\.cursor\mcps, C:\Users\Arch Valor\.cursor\plugins, ... and 32 more
- Tool errors: 6
- Verbose-render size estimate: 826,495 B
- Last assistant response excerpt: "The editor rejected that payload. I’ll look up the exact automation shape and open it again with a corrected draft."


    20|## Summary (curated by compaction step)

Summary:
1. Primary Request and Intent: Brooks is using the local “find brooks a new job” project at `C:\Users\Arch Valor\Desktop\find-brooks-a-new-job` (not a git remote) for full-time income via an owned business, not a side hustle and not another corporate IT W-2. Notes live in `conversation.md` and `intake.md`; the agent must read those before advising and update them when he shares facts. Redacted money only. Stay at Red Hat through 1 Oct 2028 unless a business already replaces bills. Do not spend emergency $35k or retirement. This thread is the land / RV+rental housing hunt (housing + rental offset ~$10k–$25k net), not the ~$152k business.

Land hunt locks (evolved): vacant OK if utilities in; cash ~$100k; electric pole/meter or 50-amp; septic tank installed (lagoon = flag, not perc); water later; Active only; >1 acre; no HOA/POA; ~30 min of a city/large town (Livingston-size soft pass); zoning = live-in RV + guest RV + STR tiny house/casita (not LTR). 30 Sep 2026: taxed states in; snow optional; Alaska still hard no. Cleveland County NC RV-as-dwelling ban and Caldwell County NC RA-20 10-acre RV rule remain zoning facts.

Slack: wanted SMS, then DMs to `brooksthomp@gmail.com` and `bsaylo@gmail.com`. Cursor cannot DM two Gmails; shared channel is the path. Channel `#b2houselistings` already created (private, ID `C0C5LFAHX9T`, workspace `chitchatpaddywhack.slack.com`). Both @bsaylo and @brooksthomp are members. Daily 9:00 local. Sample post sent 30 Sep from this chat. Daily cloud job was drafted and approved (“correct”) but never saved until 8 Oct, when Brooks asked why Slack was not posting and how to make it persistent in the cloud without Cursor open. He said “yes” to open the Automations editor. First `open_automation` reported success but Brooks said: “automation failed to open with parameters you provided it.” Latest intent: fix the prefill payload and reopen the editor so a Cloud Automation runs daily and posts new matches to `#b2houselistings`.

2. Key Technical Concepts: Cursor Canvas; local watch files; MLS vs syndication; unzoned TN vs TDEC campground; 2026 0-wage-tax states (AK out); Cursor Automations (cron + native Slack action; DMs only to automation owner; channel IDs `C…`/`G…`); Slack plugin vs `user-slack` MCP (from `~/.cursor/mcp.json`; `serverIdentifier` `user-slack` is NOT dashboard-eligible for mcp action — use native Post to Slack); Cloud Agents do not need this Desktop folder (paraphrase filters in prompt; no git); `open_automation` `prefillWorkflowData` must use `workflow.prompts: [{ "prompt": "..." }]` not `{ "text": "..." }` or bare strings; `cron: { cron: "0 9 * * *" }`; `actions: [{ slack: { channel: "C…" } }]`; invite Cursor Slack app into private channels; Cloud Agents dashboard; no-repo default for cron.
    30|
3. Files and Code Sections:
- `C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md` — land hunt history, Slack status, session log. Slack section last set to: Automations editor opened 8 Oct with daily 9:00 cloud hunt; invite Cursor app, authorize, save; Cloud Agents on. Evening 30 Sep: Hilham Expired 25 Sep; remaining under-cap Gainesville MO $55k, Clarkson KY $40k, Lee Hollow TN $73k ROFR.
- `C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md` — land-only locks including taxed states in, snow optional, Alaska out; live board points to watch + canvas.
- `C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md` — last live check 30 Sep 2026 evening ET. Watchlist: Gainesville MO 60322873 Active $55k; Clarkson KY 1720108 Active $40k; Lee Hollow 3309049 Active $73k ROFR (CB ping 30 Sep 2:33pm); Spencer 243934 over $119k; Casper 20263876 over $240k; Hilham 1333829 Expired 25 Sep (watch for relist).
- Canvas `C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx` — refreshed 30 Sep evening: Hilham expired callout; ranked 1 Gainesville, 2 Clarkson, 3 Lee Hollow, 4 Spencer, 5 Casper. Pill tone `"danger"` invalid (fixed to `"warning"`).
- `C:\Users\Arch Valor\.cursor\mcp.json` — Slack remote MCP (`https://mcp.slack.com/mcp`, public CLIENT_ID). Namespace `user-slack` ready.
- Failed `open_automation` payload used `prompts: [{ text: "..." }]`, `skipInstall: true`, slack channel `C0C5LFAHX9T`. Forum: must be `{"prompt":"..."}`.

Failed payload prompt (keep for retry, change key `text` → `prompt`): land-hunt agent; Active; ~$100k; >1 acre; electric on lot; septic installed; no HOA; ~30 min town; RV live-in + guest pad + STR; US except Alaska; tax OK; snow optional; post only new to #b2houselistings; no heartbeat; already-known 30 Sep list (Gainesville, Clarkson, Lee Hollow, Spencer, Casper, Hilham expired).
    40|
4. Errors and Fixes:
- Compass 404 on one Lee Hollow URL; verified via thfre.com.
- Hilham syndication still Active after Compass MLS history Expired 25 Sep 2026 — treat syndication as stale.
- Slack: no Slack namespace until OAuth; plugin installed but MCP missing until `mcp.json` + Connect; `install_plugin` auto-review blocked then “already installed”; opening mcp.json blocked; `mcp_auth` on `slack`/`plugin-slack-slack` not found.
- Canvas Pill `tone="danger"` TS error — use `warning`.
- `open_automation` returned “Opened Glass Automations” then user: failed with provided parameters. Root cause (forum): `workflow.prompts` as `{text}` not `{prompt}`. Also skipInstall true may be extra. Skill: do not offer JSON-file fallback unless editor still fails after retry.

5. Problem Solving: $100k + septic-in + electric-on-lot + no HOA + RV/STR is scarce. Unzoned TN was the legal opening; Hilham was #1 then expired. Taxed-state hits: Gainesville MO (RV pad, Mountain Home ~39 min) and Clarkson KY (Grayson County zoning office — call). Sample Slack worked from this chat only. Persistence = Cursor Automation cloud cron, not local chat. This folder is not git so prompt must contain filters. Private channel posts fail if Cursor Slack app is not invited.

    50|6. All User Messages:
... 13877 lines not shown ...

### Turn 32 (Assistant)
Chat cannot change the saved daily alert, so this is a **replacement** with the same 9:00 run and Slack channel, plus the house-plus-RV hunt. After you save it, turn the old one off so you do not get two posts.

| Draft field | What will open in the editor |
|-------------|------------------------------|
| Name / description | **Land listing Slack alert v3** — Daily search for vacant land (~$100k) and site-built house + RV (~$250k, no mobiles); post new hits to Slack. |
| Trigger | Every day at **9:00** (same as now) |
| Tools | Post to Slack |
| Instructions | Run two searches. **Vacant land:** Active, >1 acre, electric on the lot, septic in, no HOA, ~30 min of a town, live-in RV + guest pad + STR, cash ~$100k, US except Alaska. **House + RV:** same locks plus a site-built house/cabin and RV hookups, cash ~$250k; **no mobile/manufactured**. Already known: Gainesville MO, Clarkson KY, Lee Hollow TN, Spencer TN ($119k — ping only if it drops below that or leaves Active), Casper WY cottage, Sims AR tiny home, Harriman shop (not a house), Valley Head contingent, Hilham expired, Sticky Ridge out (mobile). **Always post** to `#b2houselistings`: new vacant hits, new house+RV hits, and Spencer if the price drops. If nothing new, post exactly `No new matches`. |
| Resolved settings | Slack channel **#b2houselistings**. Schedule **0 9 * * ***. |
| To finish in editor | Confirm **9:00 local**, authorize Slack if asked, **save**, then **disable the old v2 alert**. |

Does this look correct?

### Turn 33 (Human)
<timestamp>Thursday, Oct 15, 2026, 5:37 PM (UTC-4)</timestamp>
<user_query>
yes
</user_query>

### Turn 34 (Assistant)
Draft is locked. In the editor you’ll confirm **9:00 local**, authorize Slack if it asks, **save**, then **turn off the old v2 alert** so you don’t get two daily posts.

Are you ready for me to open it for you?

### Turn 35 (Human)
<system_reminder>
Workspace folders changed from file:///app/backend/server/C:%5CUsers%5CArch%20Valor%5CDesktop%5Cfind-brooks-a-new-job to file:///C:/Users/Arch%20Valor/Desktop/find-brooks-a-new-job. Your workspace path has changed, and all future edits should be performed in the new workspace folders.
</system_reminder>


<system_reminder>
The set of dynamic tools in this conversation has expanded. `GenerateVideo`, `XSearch` are no longer direct tools; they now live in the `cursor` namespace. Read their schemas with GetDynamicTools and invoke them with CallDynamicTool (namespace "cursor"). Do not call them by their bare names.
</system_reminder>
<timestamp>Saturday, Nov 7, 2026, 11:27 AM (UTC-5)</timestamp>
<user_query>
rerun
</user_query>

### Turn 36 (Assistant)
Opening the editor with the approved v3 draft (vacant land plus house-and-RV, no mobiles). After it loads, save it and turn off the old daily alert.
[tool_request: GetDynamicTools]
- namespace: cursor-app-control
- toolName: open_automation
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- offset: 100
- limit: 20
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- limit: 70

### Turn 37 (Function)
[tool_response]
{"tool":"open_automation","description":"Open the Glass Automations UI, optionally opening an existing automation by automationId or starting a new automation from a templateId and/or structured prefillWorkflowData. Use this instead of opening cursor.com automation URLs or putting raw prefill data in cursor:// URLs. Calls with prefillWorkflowData require tool approval before the data is trusted by the form, and prefill data is sent only to the active Glass view.","inputSchema":{"$schema":"https://json-schema.org/draft/2020-12/schema","type":"object","properties":{"automationId":{"type":"string","minLength":1,"maxLength":512,"description":"Optional existing automation id to open in the Automations UI."},"view":{"type":"string","enum":["edit","view","runs"],"description":"Which existing automation view to open. Defaults to edit. Requires automationId."},"templateId":{"type":"string","minLength":1,"maxLength":512,"description":"Optional automation template id to preselect in the new automation form."},"prefillWorkflowData":{"type":"object","propertyNames":{"type":"string"},"additionalProperties":{},"description":"Optional workflow data JSON object used to prefill the new automation form. The payload is sent only to the active Glass view and is not put in a URL or browser storage."}},"additionalProperties":false}}

### Turn 38 (Function)
[tool_response]
... 99 lines not shown ...
   100|
## Land hunt (this chat, 21 Sep 2026)

Musts: Active; vacant OK; electric in (pole/meter or 50-amp); septic in; **>1 acre**; **no HOA**; ~30 min of a city/large town; zoning for **live-in RV + guest RV + STR dwelling**. Cash **~$100k**. Water later. **Snow optional. Taxed states in. Alaska out.**

Live pull **8 Oct 2026 afternoon:** Hilham still **Expired 25 Sep** (KAARMLS). Remaining vacant under-cap: Gainesville MO $55k; Clarkson KY $40k; Lee Hollow TN $73k (ROFR). Spencer $119k vacant dual-pad. Canvas: `canvases/land-utilities-100k.canvas.tsx`. Watch: `land-utilities-watch.md`.

**House + RV option (locked 15 Oct 2026):** site-built house/cabin + RV hookups, cash **~$250k**. **Mobile / manufactured homes out** (Brooks, 15 Oct). Live pull: **Sims AR $79k** (2022 tiny home + RV, amp TBD); **Casper WY $240k** (cottage + multi-RV). Harriman $165k is shop-bath + dual 50-amp, not a house. Sticky Ridge Reagan dropped (mobile). Valley Head AL contingent. Canvas: `canvases/house-rv-250k.canvas.tsx`.

**Slack:** 13 Oct 2026 18:07 ET — v2 test posted `No new matches` to `#b2houselistings` (~3 min after Brooks started the run). Prior cloud post was 10 Oct 11:49 test; no 9:00 pings on 11–13 Oct. Manual Run now works; scheduled daily may be off or not 9:00 local. Spencer watch still $119k.
   110|
## Property search (21 Sep 2026)

Brooks asked for US land: 1+ acre, sewer / 50-amp / water RV hookups, existing casita or building, 30 minutes of a large town, then build a tiny house as home base and rent the RV with the casita.

Honest rank vs the income plan: **housing with a rental offset, not the $152k business.** One casita + one RV site is roughly **$10k–$25k net**. A licensed 20-site park can be a 2028 purchase; those listed this week at **$1M–$8M**.

Market: no live listing hit every requirement. Closest shapes were Texas — Dayton tiny + 3 RV pads ~$162k (may have sold), Breckenridge lake tiny + RV $229k (fails the 30-minute city clock), Bandera 3x 50-amp creek lot $400k (no casita, floodplain). “Sewer” on 1+ acre is almost always **septic**. Three occupied units (tiny house + casita + RV stay) often triggers **county RV-park rules**. Cleaner legal shape: owner lives on site; guests book **casita + pad as one stay**.

Canvas: `canvases/rv-casita-property-search.canvas.tsx`. Brooks locked **~$200k cash**, **septic OK**, **city size flexible**. Climate 21 Sep 2026: **temperate four seasons**, **~4–6 in snow/year** preferred. Texas/NY/Prineville dropped. No full-spec Active under $200k in the belt.
... 59 lines not shown ...

### Turn 39 (Function)
[tool_response]
# Land with power + septic (~$100k)

Chat: land hunt (this thread). Refresh on demand: say **refresh**. Do not quote a prior session’s status without re-fetching primary MLS the same day.

Last live check: **8 Oct 2026, afternoon ET**.

## Locked filters

- **Active only.** Drop Sold, Pending, Contingent, Expired, Withdrawn.
    10|- Cash **~$100k**. Over-cap stays on the board only if it is the closest *use* match.
- **More than 1 acre** (1.00 acre fails).
- Electric **on the lot** (pole + meter or 50-amp). “At the road” is a gap.
- Septic **tank installed**. Perc / permit / “available” is a gap. A lagoon counts as installed wastewater but is not a conventional tank — flag it.
- Water can wait.
- **No HOA / POA.**
- ~30 min of a city or large town (Livingston-size towns are a soft pass until Brooks says no).
- Snow: **optional**. A 4–6 inch storm is a plus, not a must.
- Zoning musts: live in RV, guest RV pad, STR of a tiny house.
- Vacant OK.
    20|- **State tax:** allowed. 0% wage tax is a plus, not a must. **Alaska out** (Brooks lock). Florida and south Texas may return if the other musts fit.

Primary sources beat syndication.

## Watchlist (re-fetch these URLs)

| Address | MLS | Cap | Status this check | Primary URL |
| --- | --- | --- | --- | --- |
| 291 County Road 804, Gainesville MO | SMRMLS 60322873 | Under | Active $55k | https://www.compass.com/homedetails/291-County-Road-804-Gainesville-MO-65655/2DZT13_pid/ |
| 1330 River Rd, Clarkson KY | Metro Search 1720108 | Under | Active $40k | https://garrettsrealty.com/home/1330-river-rd-clarkson-ky-42726-68e90496 |
    30|| 737 Lee Hollow Rd, Indian Mound TN | RealTracs 3309049 | Under | Active $73k + ROFR (THFRE Active 8 Oct; CB updated 5 Oct) | https://www.thfre.com/property/3309049/ |
| 706 Topside Dr, Spencer TN | 243934 / RealTracs 3184193 | Over | Active $119k — **price-drop alert to Slack** if below $119k | https://www.soldbyfarley.com/property/243934/ |
| 16471 Hwy 20, Casper WY | 20263876 | Over | Active $240k | https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/ |
| 174 Turkey Town Rd, Hilham TN | KAARMLS 1333829 | — | **Expired 25 Sep 2026** (watch for relist) | https://www.compass.com/homedetails/174-Turkey-Town-Rd-Hilham-TN-38568/S3V8G_pid/ |

## New-listing scan queries

- Tennessee unrestricted land septic installed electric acreage under $100000 Active
- Missouri Kentucky Arkansas North Carolina land septic installed electric 2 acres under $100000 Active no HOA
- Florida land septic well electric 2 acres under $100000 Active no HOA
    40|- Casper OR Cheyenne WY land septic RV hookup under $250000 Active
- north Texas Amarillo Lubbock land septic installed under $100000

Skip: perc-only, electric-at-the-road-only, HOA/POA lake lots, 1.00 acre, Sold/Pending/Expired, Alaska.

## Do not revive

Keshena WI Legend Lake (POA); Neshkoro WI Sold; Glidden WI Closed; Clifton Morrison Creek Pending; Grover NC Cleveland County RV ban; Westfield NC 1.00 acre; LandHabit Pottawatomie Sold; Lakeland GA (utilities not in); Meadview AZ (confirm utilities before reopening); Jefferson SD Sold; Riverton WY 8 Mile Rd Sold; Thornton TX (over cap); **all Alaska**; 5924 Adako Rd Lenoir NC (RA-20 10-acre RV rule); 1126 Rector Corner Marshall NC Sold; 7 Asher Dr Hardy AR Closed; 11150 NW 78th Chiefland FL Sold; 234 Lower Standing Rock Dover TN ($245k over cap); Gepp AR Serenity Ct Pending; Kyles Ford TN (power at road, septic needed).

## House + RV option (~$250k, locked 15 Oct 2026)
    50|
Same locks as above, plus a **site-built house/cabin** and RV hookups. **Mobile / manufactured homes are out.** Vacant dual-pad lots stay on the $100k land board.

| Address | MLS | Status this check | Primary URL |
| --- | --- | --- | --- |
| 660 Barber Rd, Sims AR | CARMLS 26035658 | Active $79k · 2022 tiny home (not MH) + RV hookup, amp TBD (11 Oct) | https://searcy.remaxarkansas.com/realestate/details/133959721/660-barber-road-sims-ar-71969 |
| 592 Morgan Co Hwy, Harriman TN | 1353824 | Active $165k · shop-bath + dual 50-amp (not a house) | https://www.thelandandlegacygroup.com/property-search/detail/145/1353824/592-morgan-co-hwy-harriman-tn-37748/ |
| 16471 Hwy 20, Casper WY | 20263876 | Active $240k · 1-bed + multi-RV (confirm; CB 22 Aug) | https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/ |
| 519 Carmichael Rd, Valley Head AL | 21927111 | **Contingent 1 Oct** · house + full RV | https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989 |

    60|## Price alerts (Slack `#b2houselistings`)

- **706 Topside Dr, Spencer TN 38585** — ping if asking price falls **below $119,000**. Baseline locked **8 Oct 2026**. MLS 243934 / RealTracs 3184193. Also ping Pending, Contingent, Sold, or Expired. Do not ping if it stays Active at $119k.

## After each refresh

Update this file’s **Last live check**, `intake.md`, `conversation.md`, and `canvases/land-utilities-100k.canvas.tsx`.


### Turn 40 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor-app-control
- toolName: open_automation
- mcpDetails: {"description":"Open Automations editor with the v3 land and house-plus-RV Slack alert draft."}
- arguments: {"prefillWorkflowData":{"name":"Land listing Slack alert v3","description":"Daily search for vacant land (~$100k) and site-built house + RV (~$250k, no mobiles); post new hits to Slack.","workflow":{"triggers":[{"cron":{"cron":"0 9 * * *"}}],"actions":[{"slack":{"channel":"C0C5LFAHX9T"}}],"prompts":[{"prompt":"Daily listing hunt for Brooks. Always post one message to Slack #b2houselistings. Never skip posting.\n\nRun two live MLS/broker searches (not stale syndication).\n\n1) Vacant land: Active; >1 acre; electric on the lot (pole+meter or 50-amp, not just at the road); septic tank installed (perc/permit is a miss; lagoon = flag); no HOA/POA; ~30 min of a city or large town; zoning for live-in RV + guest RV pad + STR tiny house/casita; cash ~$100k; US except Alaska; snow optional; state income tax OK.\n\n2) House + RV: same locks plus a site-built house or cabin and RV hookups; cash ~$250k. No mobile/manufactured/trailer homes. Shop-with-bath is not a house. Tiny home on crawl/foundation is OK if not titled MH.\n\nAlready known — do not treat as new: 291 County Road 804 Gainesville MO $55k; 1330 River Rd Clarkson KY $40k; 737 Lee Hollow Rd Indian Mound TN $73k ROFR; 706 Topside Dr Spencer TN $119k; 16471 Hwy 20 Casper WY $240k cottage; 660 Barber Rd Sims AR $79k tiny home; 592 Morgan Co Hwy Harriman TN shop-bath $165k (not a house); 519 Carmichael Rd Valley Head AL contingent; 174 Turkey Town Rd Hilham TN expired 25 Sep 2026. Sticky Ridge / Reagan TN mobile is out.\n\nSpencer TN extra ping only if asking price drops below $119,000 or status leaves Active. Do not ping if it stays Active at $119k.\n\nPost short bullets: address, price, acres, why it fits, primary URL, which hunt (vacant vs house+RV). If nothing new on either hunt and Spencer did not drop, post exactly: No new matches"}],"model":"","agentOptions":{"skipInstall":false},"memoryEnabled":true}}}

### Turn 41 (Function)
[tool_response]
Opened Glass Automations

### Turn 42 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- old_string: **Slack:** 13 Oct 2026 18:07 ET — v2 test posted `No new matches` to `#b2houselistings` (~3 min after Brooks started the run). Prior cloud post was 10 Oct 11:49 test; no 9:00 pings on 11–13 Oct. Manual Run now works; scheduled daily may be off or not 9:00 local. Spencer watch still $119k.
- new_string: **Slack:** 13 Oct 2026 18:07 ET — v2 test posted `No new matches` to `#b2houselistings`. **7 Nov 2026:** v3 replacement draft opened in Automations (vacant ~$100k **and** house+RV ~$250k, no mobiles). After save: confirm 9:00 local, disable v2. Channel `#b2houselistings`. Spencer watch still $119k.

### Turn 43 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md has been updated.

### Turn 44 (Assistant)
The Automations editor is open with **Land listing Slack alert v3**: daily 9:00, `#b2houselistings`, vacant land **and** house-plus-RV (no mobiles).

Confirm **9:00 local**, authorize Slack if it asks, then **save**. Turn off the old v2 alert so you do not get two posts. After it is saved you can use **Run now** to test Slack.

### Turn 45 (Human)
<timestamp>Saturday, Nov 7, 2026, 1:55 PM (UTC-5)</timestamp>
<user_query>
add link to listings in the dropped this pull section in canvas
</user_query>

### Turn 46 (Assistant)
I'll open the canvas skill and the listing boards so dropped-this-pull items get live listing links.
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\skills-cursor\canvas\SKILL.md
[tool_request: Glob]
- glob_pattern: **/*.canvas.tsx
- target_directory: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job
[tool_request: Grep]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases
- pattern: dropped this pull|Dropped this pull|dropped
- glob: *.canvas.tsx

### Turn 47 (Function)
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


### Turn 48 (Function)
[tool_response]
Result of search in 'C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job' (total 11 files):
- canvases\bronco-tire-shops.canvas.tsx
- canvases\house-rv-250k.canvas.tsx
- canvases\chattanooga-whole-cow.canvas.tsx
- canvases\land-utilities-100k.canvas.tsx
- canvases\driver-drone-income.canvas.tsx
- canvases\rv-casita-property-search.canvas.tsx
- canvases\easiest-entry-income.canvas.tsx
- canvases\income-path-ranking.canvas.tsx
- canvases\galveston-sep-2027-cruises.canvas.tsx
- canvases\us-cruise-departure-ports.canvas.tsx
- canvases\us-cruise-cheapest-season.canvas.tsx


### Turn 49 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
  128:        <H2>Dropped this pull</H2>

C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
  222:        <H2>Dropped this pull (not tax or snow)</H2>

C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\income-path-ranking.canvas.tsx
  92:        Nobody pays for “I am good at Cursor.” They pay to stop dropped
</workspace_result>

### Turn 50 (Assistant)
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- offset: 180
- limit: 80
[tool_request: Grep]
- path: C:\Users\Arch Valor\.cursor\skills-cursor\canvas\sdk
- pattern: href|Link|Text
- glob: *.d.ts
- head_limit: 80

### Turn 51 (Function)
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

export default function HouseRv250k() {
    20|  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>House plus RV hookups</H1>
        <Text tone="secondary">
          Live pull 15 Oct 2026, afternoon ET. Cash ~$250k. Site-built house
          or cabin plus RV hookups. Mobile and manufactured homes are out.
          Same other locks: Active, more than 1 acre, electric on lot, septic
          in, no HOA, ~30 min of a town, US except Alaska.
        </Text>
    30|      </Stack>

      <Grid columns={4} gap={12}>
        <Stat value="$250k" label="This-option cash cap" />
        <Stat value="2" label="Active house + RV under cap" />
        <Stat value="$79k" label="Cheapest (Sims AR tiny home)" />
        <Stat value="Contingent" label="Best house+RV (Valley Head)" tone="warning" />
      </Grid>

      <Callout tone="warning" title="$250k fights the cash-house pool">
    40|        Taxable + managed is about $327k. A $165k–$240k buy leaves little for
        the 3-year cash house. Treat this as a home-base purchase, not a
        cheap land placeholder.
      </Callout>

      <Stack gap={8}>
        <H2>Ranked Active board</H2>
        <Text>
          Rank is site-built house + RV-hookup fit. Mobile / manufactured
          homes are excluded. Vacant dual-pad lots are near-misses. Call
    50|          the agent the same day before treating status as live.
        </Text>
        <Table
          headers={[
            "Rank",
            "Listing",
            "Price",
            "Acres",
            "House",
            "RV",
    60|            "Gap",
          ]}
          columnAlign={[
            "right",
            "left",
            "right",
            "right",
            "left",
            "left",
            "left",
    70|          ]}
          rowTone={["info", "neutral", "warning"]}
          rows={[
            [
              "1",
              <Link href="https://searcy.remaxarkansas.com/realestate/details/133959721/660-barber-road-sims-ar-71969">
                660 Barber Rd, Sims AR
              </Link>,
              "$79,000",
              "1.15",
    80|              "2022 tiny home, 312 sqft, crawl space",
              "RV hookup stated; amp not in MLS",
              "Not a mobile home. No HOA. New septic. Mount Ida ~15 min. Active 11 Oct.",
            ],
            [
              "2",
              <Link href="https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/">
                16471 Hwy 20, Casper WY
              </Link>,
              "$240,000",
    90|              "40",
              "1-bed wood-sided cottage",
              "50-amp + three 30-amp + 3 septic dumps",
              "Single-family, not manufactured. CB last updated 22 Aug — call first.",
            ],
            [
              "3",
              <Link href="https://www.thelandandlegacygroup.com/property-search/detail/145/1353824/592-morgan-co-hwy-harriman-tn-37748/">
                592 Morgan Co Hwy, Harriman TN
              </Link>,
   100|              "$165,000",
              "5.07",
              "2025 shop with full bath",
              "Two 50-amp services + buried water",
              "Not a house. Dual 50-amp under cap in TN. Harriman on I-40.",
            ],
          ]}
        />
      </Stack>

   110|      <Card>
        <CardHeader trailing={<Pill tone="warning" size="sm">Contingent</Pill>}>
          Closest true house + full RV hookup is off Active
        </CardHeader>
        <CardBody>
          <Stack gap={8}>
            <Text>
              519 Carmichael Rd, Valley Head AL — $195k, 2 acres, 1940
              2BR/1BA house, full RV hookup (septic + water + electric), no
              HOA, Fort Payne ~15 min. Valley MLS went Contingent 1 Oct 2026.
   120|              Watch for a bounce-back. Do not write an offer on a contingent
              card.
            </Text>
          </Stack>
        </CardBody>
      </Card>

      <Stack gap={8}>
        <H2>Dropped this pull</H2>
        <Table
   130|          headers={["Place", "Looked like", "Why it is out"]}
          rowTone={[
            "danger",
            "danger",
            "danger",
            "danger",
            "warning",
            "warning",
            "danger",
          ]}
   140|          rows={[
            [
              "1375 Sticky Ridge Rd, Reagan TN",
              "$77,777 dwelling + 50-amp RV site",
              "Mobile home. Out.",
            ],
            [
              "519 Carmichael Rd, Valley Head AL",
              "$195k house + full RV hookup",
              "Contingent 1 Oct 2026 (Valley MLS).",
   150|            ],
            [
              "109 Music Rd, Mountain View AR",
              "Cabin + 30-amp RV",
              "Off market as of 8 Oct. 30-amp was already a gap.",
            ],
            [
              "743 The Day Rd, Ash Flat AR",
              "Cabin + 30/50-amp",
              "Sold 15 May 2026.",
   160|            ],
            [
              "22 Old Bullen Gap, Blue Ridge GA",
              "$189.9k, two RV hookups + septic",
              "Vacant land. No house.",
            ],
            [
              "706 Topside Dr, Spencer TN",
              "$119k, dual 50-amp + septic",
              "Vacant. Still on the $100k land board / price-drop watch.",
   170|            ],
            [
              "1034 Gadsden Way, Spencer TN",
              "Cabin + RV pad, 31.58 ac",
              "$299,900. Over the $250k cap.",
            ],
          ]}
        />
      </Stack>

   180|      <Divider />

      <Stack gap={8}>
        <H2>Next move</H2>
        <H3>Call first</H3>
        <Text>
          Sims (Edwenna Rowland, 870-867-2215) to confirm 50-amp vs a 30-amp
          plug, and that the 2022 tiny home is not titled as a mobile home.
          Casper (Taylor Thornton, 307-267-3576) to confirm still Active.
        </Text>
   190|        <H3>If you need two 50-amp pads and will take a shop-bath</H3>
        <Text>
          Harriman at $165k is the only Active dual 50-amp under this cap in
          the TN belt. That is not a house.
        </Text>
        <Text tone="secondary">
          Source: broker/MLS pages pulled 15 Oct 2026. Syndication that
          disagrees with MLS status is stale.
        </Text>
      </Stack>
   200|    </Stack>
  );
}


### Turn 52 (Function)
[tool_response]
... 179 lines not shown ...
   180|          Hilham TN is off the Active board
        </CardHeader>
        <CardBody>
          <Stack gap={12}>
            <Text>
              Compass MLS history: KAARMLS 1333829 Expired 25 Sep 2026. That
              was the cleanest unzoned under-cap lot (2.5 ac, septic + power +
              water tap, Livingston ~10 min). Syndication still showing Active
              is stale. Watch for a relist; do not write an offer on a dead MLS
              number.
   190|            </Text>
          </Stack>
        </CardBody>
      </Card>

      <Card>
        <CardHeader trailing={<Pill tone="info" size="sm">Call these</Pill>}>
          Remaining under-cap Actives
        </CardHeader>
        <CardBody>
   200|          <Stack gap={12}>
            <Text>
              Gainesville MO $55k: still Active. 3.33 acres, well, septic or
              lagoon, electric, RV pad, no HOA. Riley Collins 417-712-1924.
              Mountain Home AR is ~39 minutes.
            </Text>
            <Text>
              Clarkson KY $40k: still Active. 1.33 acres, public water, electric,
              septic. Ashlie Pearce 502-536-9036. Elizabethtown ~33 min. Call
              Grayson County Planning at (270) 259-2104 before RV/STR.
   210|            </Text>
            <Text>
              Lee Hollow TN $73k: THFRE still Active 8 Oct with the same
              accepted-offer / 48-hour ROFR language. Coldwell last updated
              5 Oct. Alison Seay 931-542-7882. Clarksville ~30 min. Unzoned
              Stewart County.
            </Text>
          </Stack>
        </CardBody>
      </Card>
   220|
      <Stack gap={8}>
        <H2>Dropped this pull (not tax or snow)</H2>
        <Table
          headers={["Place", "Looked like", "Why it is out"]}
          rowTone={[
            "danger",
            "danger",
            "danger",
            "danger",
   230|            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
            "warning",
            "danger",
            "danger",
            "danger",
          ]}
   240|          rows={[
            [
              "174 Turkey Town Rd, Hilham TN",
              "$76k, 2.5 ac, septic + power + water, unzoned",
              "Expired 25 Sep 2026 (KAARMLS 1333829). Syndication still stale-Active.",
            ],
            [
              "5924 Adako Rd, Lenoir NC",
              "$59.5k, 1.55 ac, well + septic + electric, no HOA",
              "Caldwell RA-20: RV as a home needs 10 acres + a special-use permit.",
   250|            ],
            [
              "1126 Rector Corner, Marshall NC",
              "$79k, 1.5 ac, septic + electric",
              "Sold 17 Apr 2026.",
            ],
            [
              "7 Asher Dr, Hardy AR",
              "$55k, 3.3 ac, septic + electric + well",
              "Closed 17 Jul 2026.",
... 82 lines not shown ...

### Turn 53 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
C:\Users\Arch Valor\.cursor\skills-cursor\canvas\sdk\collapsible-section.d.ts
  50: *   <Text>Messages go here.</Text>
  58: *   trailing={<Text size="small" tone="tertiary">12.3k</Text>}
  61: *     <Text>Search results.</Text>

C:\Users\Arch Valor\.cursor\skills-cursor\canvas\sdk\diff-view.d.ts
  6: * `Text` primitives to build any diff layout an agent can imagine:
  51: *   <Text>Refactor pass</Text>

C:\Users\Arch Valor\.cursor\skills-cursor\canvas\sdk\form-primitives.d.ts
  9: * <TextInput value={name} onChange={setName} placeholder="Enter name…" />
  13:export type TextInputProps = {
  33: * <TextInput value={name} onChange={setName} placeholder="Task title…" />
  36:export declare function TextInput({ value, onChange, placeholder, disabled, type, style, }: TextInputProps): JSX.Element;
  37:export type TextAreaProps = {
  59: * <TextArea value={notes} onChange={setNotes} placeholder="Add notes…" rows={4} />
  62:export declare function TextArea({ value, onChange, placeholder, disabled, rows, style, }: TextAreaProps): JSX.Element;
  110: *   <Text>Notifications</Text>

C:\Users\Arch Valor\.cursor\skills-cursor\canvas\sdk\hooks.d.ts
  64: * Prefer built-in components (`Card`, `Button`, `Text`, etc.) over raw
  144: * function AgentLink({ agentId, title }: { agentId: string; title: string }) {

C:\Users\Arch Valor\.cursor\skills-cursor\canvas\sdk\index.d.ts
  40:export type { CheckboxProps, IconButtonProps, SelectOption, SelectProps, TextAreaProps, TextInputProps, ToggleProps, } from "./form-primitives.js";
  41:export { Checkbox, IconButton, Select, TextArea, TextInput, Toggle } from "./form-primitives.js";
  54:export type { ButtonProps, CalloutProps, CalloutTone, CardBodyProps, CardHeaderProps, CardProps, CardSize, CardVariant, CodeProps, DividerProps, GridProps, H1Props, H2Props, H3Props, LinkProps, PillProps, PillSize, PillTone, RowProps, StackProps, StatProps, StatTone, TableColumnAlign, TableProps, TableRowTone, TextProps, TextWeight, } from "./ui-primitives.js";
  60:export { Button, Callout, Card, CardBody, CardHeader, Code, Divider, Grid, H1, H2, H3, Link, 
  62:mergeStyle, Pill, Row, Spacer, Stack, Stat, Table, Text, } from "./ui-primitives.js";

C:\Users\Arch Valor\.cursor\skills-cursor\canvas\sdk\swatch.d.ts
  35: *   <Text>Tool calls go here.</Text>

C:\Users\Arch Valor\.cursor\skills-cursor\canvas\sdk\ui-primitives.d.ts
  88: *   <Text>Section one</Text>
  90: *   <Text>Section two</Text>
  102: *   <Text>Title</Text>
  170:export type TextWeight = "normal" | "medium" | "semibold" | "bold";
  171:export type TextProps = {
  182:    weight?: TextWeight;
  201: * Top-level `Text` renders a `<p>`. Nested `Text` automatically renders a
  202: * `<span>` so inline emphasis like `<Text>Use <Text weight="semibold">this</Text></Text>`
  205: * Compose with `<Code>` for inline code and `<Link>` for hyperlinks inside
  210: * <Text>Primary body text.</Text>
  211: * <Text weight="semibold">Important note.</Text>
  212: * <Text italic tone="secondary">Supplementary remark.</Text>
  213: * <Text>Run <Code>npm install</Code> to get started.</Text>
  214: * <Text>See the <Link href="https://example.com">docs</Link> for details.</Text>
  217:export declare function Text({ children, tone, size, as, weight, italic, truncate, style, }: TextProps): JSX.Element;
  265: *   <Text>All requests require a bearer token.</Text>
  278: * Prefer writing backtick markdown inside `Text` — e.g. `` <Text>Run `npm install`</Text> `` —
  283: * <Text>Run <Code>npm install</Code> to get started.</Text>
  287:export type LinkProps = {
  289:    href: string;
  295: * Prefer writing markdown links inside `Text` — e.g. `<Text>See the [docs](url)</Text>` —
  296: * which are automatically parsed. Use `<Link>` when you need an explicit anchor
  301: * <Link href="https://docs.example.com">View documentation</Link>
  304:export declare function Link({ children, href, style }: LinkProps): JSX.Element;
  356: * - General text sections — use `<H2>` + `<Text>` instead. Not every section
  386: * // Use <H2>Overview</H2><Text>…</Text> instead.
  402: * Do **not** pass `<H1>`, `<H2>`, `<Text weight="bold">`, `<Pill>`,
  548:    /** Body content. Plain strings, `<Text>`, `<Code>`, `<Link>`, or short lists. */
</workspace_result>

### Turn 54 (Assistant)
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- offset: 1
- limit: 50
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- offset: 240
- limit: 90
[tool_request: Grep]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job
- pattern: Sticky Ridge|Music Rd|Ash Flat|Bullen Gap|Gadsden|Adako|Rector Corner|Asher Dr|Chiefland|Standing Rock|Serenity|Kyles Ford|Meadview|Lakeland|Morrison|Westfield|Neshkoro|Hilham|Valley Head
- glob: *.{md,tsx}

### Turn 55 (Function)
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
          Live refresh 8 Oct 2026, afternoon ET. Cash ~$100k. Vacant is fine.
          Any US state except Alaska. Snow is optional. State income tax is
          allowed. Active only. Housing + rental offset, not the $152k
          business.
        </Text>
    30|      </Stack>

      <Grid columns={4} gap={12}>
        <Stat value="US − AK" label="Hunt map" />
        <Stat value="3" label="Active under cap" />
        <Stat value="$40k" label="Cheapest (Clarkson KY)" />
        <Stat value="Expired" label="Hilham TN" tone="warning" />
      </Grid>

      <Callout tone="warning" title="Hilham expired 25 Sep 2026">
    40|        Compass MLS history for KAARMLS 1333829 shows Expired on 25 Sep.
        RE/MAX and Zillow still syndicate as Active — treat those as stale.
        The cleanest unzoned under-cap lot is off the board until it is
        relisted. Next under-cap Actives: Gainesville MO $55k, Clarkson KY
        $40k, Lee Hollow TN $73k (offer + ROFR).
      </Callout>

      <Stack gap={8}>
        <H2>Map</H2>
        <Table
    50|          headers={["Rule", "Lock"]}
... 291 lines not shown ...

### Turn 56 (Function)
[tool_response]
... 239 lines not shown ...
   240|          rows={[
            [
              "174 Turkey Town Rd, Hilham TN",
              "$76k, 2.5 ac, septic + power + water, unzoned",
              "Expired 25 Sep 2026 (KAARMLS 1333829). Syndication still stale-Active.",
            ],
            [
              "5924 Adako Rd, Lenoir NC",
              "$59.5k, 1.55 ac, well + septic + electric, no HOA",
              "Caldwell RA-20: RV as a home needs 10 acres + a special-use permit.",
   250|            ],
            [
              "1126 Rector Corner, Marshall NC",
              "$79k, 1.5 ac, septic + electric",
              "Sold 17 Apr 2026.",
            ],
            [
              "7 Asher Dr, Hardy AR",
              "$55k, 3.3 ac, septic + electric + well",
              "Closed 17 Jul 2026.",
   260|            ],
            [
              "11150 NW 78th, Chiefland FL",
              "4.19 ac, 200-amp, septic, two 30-amp RV spots",
              "Sold 18 Aug 2026 at $131k.",
            ],
            [
              "Lakeland GA tracts",
              "3–7 ac under $70k, no HOA, near Valdosta",
              "Buyer installs well, septic, and power.",
   270|            ],
            [
              "Fairbanks / Ninilchik AK",
              "Both ~$80k with septic + power",
              "Alaska is a hard no.",
            ],
            [
              "48150 333rd St, Jefferson SD",
              "$88.5k, 2.5 ac, septic + rural water, near Sioux City",
              "Sold 28 May 2026.",
   280|            ],
            [
              "392 8 Mile Rd, Riverton WY",
              "$75k, 6.7 ac, septic in, RV/tiny home allowed, no HOA",
              "Sold. Electric was at the road, not on the lot.",
            ],
            [
              "3246 LCR 750, Thornton TX",
              "$175k, 1.08 ac, electric + septic + RV hookup, no HOA",
              "Over cap. Snow is no longer a reason to skip it.",
   290|            ],
            [
              "Winnemucca / Elko / Yerington NV",
              "$12k–$27k, 10–20 ac, no HOA",
              "Power at street or solar; septic not installed.",
            ],
            [
              "Nine Mile Falls / Davenport WA",
              "Power + septic on 2–10 ac",
              "$155k–$290k. WA wages are 0% but the land is not $100k.",
   300|            ],
            [
              "Hill / Lebanon NH",
              "Septic or well on 2–21 ac",
              "$199k+. NH is 0-tax and snows; it is not this budget.",
            ],
          ]}
        />
      </Stack>

   310|      <Divider />

      <Stack gap={8}>
        <H2>Next move</H2>
        <H3>Call first</H3>
        <Text>
          Gainesville (Riley Collins, 417-712-1924) and Clarkson (Ashlie Pearce,
          502-536-9036) on status, lagoon vs tank, and RV/STR. Lee Hollow only
          if the ROFR offer dies (Alison Seay, 931-542-7882).
        </Text>
   320|        <H3>Daily Slack hunt</H3>
        <Text>
          Cloud job is saved and ran once (8 Oct). Empty Slack on that run was
          “nothing new.” Paste the “No new matches” line into Instructions if
          you want a daily proof ping. Scan is US-wide except Alaska.
        </Text>
        <H3>If you will stretch cash for the use-match</H3>
        <Text>
          Casper at $240k is the turnkey RV layout (three dumps, 50-amp) in a
          0-tax state. That is the 2028-house pool, not this $100k hunt, and
... 12 lines not shown ...

### Turn 57 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
.\conversation.md
  105:Live pull **8 Oct 2026 afternoon:** Hilham still **Expired 25 Sep** (KAARMLS). Remaining vacant under-cap: Gainesville MO $55k; Clarkson KY $40k; Lee Hollow TN $73k (ROFR). Spencer $119k vacant dual-pad. Canvas: `canvases/land-utilities-100k.canvas.tsx`. Watch: `land-utilities-watch.md`.
  107:**House + RV option (locked 15 Oct 2026):** site-built house/cabin + RV hookups, cash **~$250k**. **Mobile / manufactured homes out** (Brooks, 15 Oct). Live pull: **Sims AR $79k** (2022 tiny home + RV, amp TBD); **Casper WY $240k** (cottage + multi-RV). Harriman $165k is shop-bath + dual 50-amp, not a house. Sticky Ridge Reagan dropped (mobile). Valley Head AL contingent. Canvas: `canvases/house-rv-250k.canvas.tsx`.
  149:- 21 Sep 2026: Saved chat **RV site plus cassita AND tiny house**. Live-refresh protocol locked in `rv-casita-watch.md`. Evening re-check: original five still Active; added Harriman TN $175k and Blue Ridge Bullen Gap $189.9k under the cash cap.
  150:- 21 Sep 2026: New land hunt — vacant OK, electric + septic installed, >1 acre, no HOA, ~$100k, 4–6 in storm snow, RV + guest pads + STR. Live pull: Hilham TN $76k is the only clean Active under cap.
  154:- 30 Sep 2026 evening: Canvas refresh. Hilham TN **Expired 25 Sep**. Remaining under-cap: Gainesville MO $55k, Clarkson KY $40k, Lee Hollow TN $73k (ROFR).

.\intake.md
  102:Live board: `land-utilities-watch.md`. Analysis: `canvases/land-utilities-100k.canvas.tsx`. Refresh 8 Oct: **Hilham still Expired 25 Sep**. Remaining vacant under-cap: Gainesville MO $55k; Clarkson KY $40k; Lee Hollow TN $73k (ROFR).
  104:**House + RV option (15 Oct 2026):** cash **~$250k** if the lot already has a **site-built** house/cabin **and** RV hookups. **No mobile / manufactured homes.** Board: `canvases/house-rv-250k.canvas.tsx`. 15 Oct pull after MH filter: Sims AR $79k tiny home; Casper WY $240k cottage; Harriman shop-bath $165k. Reagan Sticky Ridge dropped (mobile). Valley Head AL contingent.

.\land-utilities-watch.md
  33:| 174 Turkey Town Rd, Hilham TN | KAARMLS 1333829 | — | **Expired 25 Sep 2026** (watch for relist) | https://www.compass.com/homedetails/174-Turkey-Town-Rd-Hilham-TN-38568/S3V8G_pid/ |
  47:Keshena WI Legend Lake (POA); Neshkoro WI Sold; Glidden WI Closed; Clifton Morrison Creek Pending; Grover NC Cleveland County RV ban; Westfield NC 1.00 acre; LandHabit Pottawatomie Sold; Lakeland GA (utilities not in); Meadview AZ (confirm utilities before reopening); Jefferson SD Sold; Riverton WY 8 Mile Rd Sold; Thornton TX (over cap); **all Alaska**; 5924 Adako Rd Lenoir NC (RA-20 10-acre RV rule); 1126 Rector Corner Marshall NC Sold; 7 Asher Dr Hardy AR Closed; 11150 NW 78th Chiefland FL Sold; 234 Lower Standing Rock Dover TN ($245k over cap); Gepp AR Serenity Ct Pending; Kyles Ford TN (power at road, septic needed).
  58:| 519 Carmichael Rd, Valley Head AL | 21927111 | **Contingent 1 Oct** · house + full RV | https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989 |

.\rv-casita-watch.md
  27:| 22 Old Bullen Gap Rd, Blue Ridge GA | 422394 / 10706564 | Under | https://www.compass.com/homedetails/22-Old-Bullen-Gap-Rd-Blue-Ridge-GA-30513/QVYQT_pid/ |
  28:| 109 Music Rd, Mountain View AR | 26023316 | Under | https://www.swaffordrealtyandauction.com/listings/109-music-road/ |
  34:| 1034 Gadsden Way, Spencer TN | 1513493 / 3250960 | Over | https://www.compass.com/homedetails/1034-Gadsden-Way-Spencer-TN-38585/SC3CV_pid/ |
</workspace_result>

### Turn 58 (Assistant)
[tool_request: Grep]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job
- pattern: Sticky Ridge|Ash Flat|2602122|The Day Rd
- glob: *.{tsx,md}
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\rv-casita-watch.md
- limit: 80

### Turn 59 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts\84ad02e1-224b-4140-9d3b-504944f3233d\compaction\segment_001.md
  36:- `C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md` — last vacant check 8 Oct 2026 evening ET. Watchlist: Gainesville MO 60322873 Active $55k; Clarkson KY 1720108 Active $40k; Lee Hollow 3309049 Active $73k ROFR (THFRE Active 8 Oct / CB 15 Oct still ROFR); Spencer 243934/3184193 Active $119k price-drop alert; Casper 20263876 Active $240k; Hilham 1333829 Expired 25 Sep. House+RV section: Sims, Casper, Harriman, Valley Head contingent; Sticky Ridge dropped as MH.
  39:- Canvas `...\canvases\house-rv-250k.canvas.tsx` — **created 15 Oct**, then **edited to exclude mobiles**. Current ranked Active: (1) 660 Barber Rd Sims AR $79k 2022 tiny home crawl + RV amp TBD; (2) 16471 Hwy 20 Casper WY $240k 1-bed cottage + 50-amp/3×30/3 dumps; (3) 592 Morgan Co Hwy Harriman TN $165k shop-bath + dual 50-amp (not a house). Contingent: 519 Carmichael Rd Valley Head AL $195k house+full RV (Contingent 1 Oct). Dropped: Sticky Ridge (mobile), Music Rd off market, Ash Flat sold 15 May, Bullen Gap vacant, Topside vacant, Gadsden $299.9k over cap.
  42:4. Errors and Fixes: Compass 404 Lee Hollow — use thfre.com. Hilham syndication stale-Active vs MLS Expired 25 Sep. Slack DMs to two Gmails impossible; use shared channel. `open_automation` `{text}` vs `{prompt}`; long payload “failed to load automation”; short payload loaded. v1 Run succeeded, no Slack — “post nothing” + possible empty Slack `{}`. v2 always-post fixed manual tests. Daily 9:00 still missing 11–13 Oct. Ash Flat / Music Rd syndication still “Active” after sold/off-market. Valley Head USDA/CB stale-Active vs Valley MLS Contingent 1 Oct. User: exclude mobile homes — Sticky Ridge and Lee Hollow MH off house+RV board.
  85:- House+RV no-MH: call Sims for 50-amp / not titled MH; call Casper still Active; watch Valley Head bounce-back. Do not revive Sticky Ridge/Lee Hollow as house+RV.
  88:8. Current Work: Immediately before compaction, applying Brooks’s lock **no mobile homes** on the $250k house+RV hunt. Dropped Sticky Ridge (MLS 2602122, 1968 mobile). Updated `house-rv-250k.canvas.tsx` (canvas TS check: no errors), `land-utilities-watch.md`, `intake.md`, `conversation.md`. Ranked remaining: Sims $79k tiny home (not MH) + RV amp TBD; Casper $240k cottage + multi-RV; Harriman $165k shop-bath dual 50-amp as non-house near-miss. Valley Head contingent. Had **not yet sent the user-facing reply** confirming mobiles are out and listing the new board.
  90:9. Optional Next Step: Send the user-facing answer: mobiles excluded; Sticky Ridge off the board; remaining Actives Sims then Casper; canvas link `[House plus RV $250k](C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx)`. Quote of latest user request: “do not include mobile homes in the search results.” Mid-stream: files already updated; reply not yet delivered.
  5535:4. [1375 Sticky Ridge Rd, Reagan, TN 38368 — USDA Eligible](https://usdaproperties.com/property/tn/38368/8636440078/)
  5641:<title>1375 Sticky Ridge Rd, Reagan, TN 38368 — USDA Eligible</title>
  8251:1. [1375 Sticky Ridge Rd, Reagan, TN 38368 — USDA Eligible](https://usdaproperties.com/property/tn/38368/8636440078/)
  8252:2. [743 The Day Road, Ash Flat, AR 72513 | MLS: 26009571 | LandWatch](https://www.landwatch.com/fulton-county-arkansas-homes-for-sale/pid/425994606)
  8258:Best active matches under $100,000 are 1375 Sticky Ridge Rd, Reagan, TN: 1.11 acres, mobile home plus separate RV site with 50/30/20-amp service, septic, and public water; $79,900. [1] In Arkansas, 743 The Day Rd, Ash Flat: 2.43 acres, 400-sq-ft cabin, 30/50-amp RV hookups, new 1,000-gallon septic, and two water meters; $68,500. [2] Also consider 660 Barber Rd, Sims, AR: 1.15 acres, RV hookup, new septic, wells, and unrestricted use; $79,000. [3]
  8262:<title>1375 Sticky Ridge Rd, Reagan, TN 38368 — USDA Eligible</title>
  8301:<title>743 The Day Road, Ash Flat, AR 72513 | MLS: 26009571 | LandWatch</title>
  8303:<content>743 The Day Road, Ash Flat, AR 72513 | MLS: 26009571 | LandWatch
  8325:# 743 The Day Road , Ash Flat, AR 72513(Fulton County)
  8335:## Rural Residential, Country,Tiny Home - Ash Flat, AR
  8791:2. [743 The Day Road, Ash Flat, AR 72513 | MLS: 26009571 | LandWatch](https://www.landwatch.com/fulton-county-arkansas-homes-for-sale/pid/425994606)
  8797:Best match: 743 The Day Road, Ash Flat, AR—active, $62,500, 2.43 unrestricted acres, 400-sq-ft cabin, 30/50-amp RV hookups, new 1,000-gallon septic, public water, and no HOA. [1][2] The Englewood, TN cabin is active, 5 acres, septic, no HOA, but lacks stated RV hookups and is cash-only. [3][4] The Sims, AR tiny home is active at $79,000 with RV hookup and new septic, but only 1.15 acres. [5]
  8842:<title>743 The Day Road, Ash Flat, AR 72513 | MLS: 26009571 | LandWatch</title>
  8844:<content>743 The Day Road, Ash Flat, AR 72513 | MLS: 26009571 | LandWatch
  8866:# 743 The Day Road , Ash Flat, AR 72513(Fulton County)
  8876:## Rural Residential, Country,Tiny Home - Ash Flat, AR
  9006:- arguments: {"explanation":"Verify Sticky Ridge Reagan TN house plus RV site is still Active.","search_term":"1375 Sticky Ridge Rd Reagan TN Active 2026"}
  9093:1. [743 The Day Road, Ash Flat, AR 72513 | MLS: 26009571 | LandWatch](https://www.landwatch.com/fulton-county-arkansas-homes-for-sale/pid/425994606)
  9100:Best matches are 743 The Day Rd, Ash Flat, AR: active 2.43-acre cabin, 30/50-amp RV hookups, sewer connection, new 1,000-gallon septic, no HOA, $68,500 [1]. Also 519 Carmichael Rd, Valley Head, AL: active 2-acre home with full RV hookup, septic, water, electric and internet, no HOA, $195,000 [2]. 10042 Doublehead Gap Rd, Blue Ridge, GA is active, 2.7 acres, 50-amp RV hookup and septic, but currently has a fifth wheel rather than a house/cabin, at $249,900 [3].
  9104:<title>743 The Day Road, Ash Flat, AR 72513 | MLS: 26009571 | LandWatch</title>
  9106:<content>743 The Day Road, Ash Flat, AR 72513 | MLS: 26009571 | LandWatch
  9128:# 743 The Day Road , Ash Flat, AR 72513(Fulton County)
  9138:## Rural Residential, Country,Tiny Home - Ash Flat, AR
  9797:1. [1375 Sticky Ridge Road, Reagan, TN 38368 - MLS# 2602122 - Coldwell Banker](https://www.coldwellbanker.com/tn/reagan/1375-sticky-ridge-rd/lid-P00800000HAe1Yk8lmoala5CIoz232PHK8085wBr)
  9798:2. [1375 Sticky Ridge Rd, Reagan, TN 38368 — USDA Eligible](https://usdaproperties.com/property/tn/38368/8636440078/)
  9799:3. [1375 Sticky Ridge Rd, Reagan, TN 38368 | MLS #2602122](https://www.compass.com/homedetails/1375-Sticky-Ridge-Rd-Reagan-TN-38368/T73KH_pid/)
  9800:4. [1375 STICKY RIDGE RD, REAGAN, TN 38368 | REMAX](https://www.remax.com/tn/reagan/home-details/1375-sticky-ridge-rd-reagan-tn-38368/14746180083603102253/M00000581/2602122)
  9801:5. [1375 Sticky Ridge Rd, Reagan, TN 38368 | MLS #2602122 | Zillow](https://www.zillow.com/homedetails/1375-Sticky-Ridge-Rd-Reagan-TN-38368/81138241_zpid/)
  9804:Yes. 1375 Sticky Ridge Rd, Reagan, TN 38368 is listed as active under MLS #2602122. The latest available listing update is October 11, 2026, with a listed price of $77,777 for the full 1.1-acre property; separate mobile-home and RV-site pricing is also offered. [1][2]
  9808:<title>1375 Sticky Ridge Road, Reagan, TN 38368 - MLS# 2602122 - Coldwell Banker</title>
  9810:<content>1375 Sticky Ridge Road, Reagan, TN 38368 - MLS# 2602122 - Coldwell Banker
  9814:1375 Sticky Ridge Road, 
  9856:1375 Sticky Ridge Road
  9924:<title>1375 Sticky Ridge Rd, Reagan, TN 38368 — USDA Eligible</title>
  9926:<content>1375 Sticky Ridge Rd, Reagan, TN 38368 — USDA Eligible
  9930:1375 Sticky Ridge Rd, Reagan, TN
  9958:1375 Sticky Ridge Rd, Reagan, TN
  9966:<title>1375 Sticky Ridge Rd, Reagan, TN 38368 | MLS #2602122</title>
  9972:| MLS # | 2602122 |
  9985:| May 29, 2026 | Price Change CWTAOR #2602122 | $84,900 | — |
  9986:| May 8, 2026 | Listed (Active) CWTAOR #2602122 | $89,900 | — |
  9999:| 05/29/2026 | Price Change CWTAOR #2602122 | $84,900 |
  10000:| 05/08/2026 | Listed (Active) CWTAOR #2602122 | $89,900
  10012:1375 Sticky Ridge Road is a mobile/manufactured home for sale in Reagan, TN 38368. This property was listed for sale on May 8, 2026 by RE/MAX Realty Source, it's currently listed at $84,900. It has been on the market for a total of 34 days and was last sold on March 5, 2026. This listing's school district is Henderson County School District. Nearby schools include South Side Elementary School, Scotts Hill High School and Scotts Hill Elementary School. 1375 Sticky Ridge Road is a 2-bed, 1-bath, 1,024 sqft mobile/manufactured home built in 1968.</content>
  10017:<url>https://www.remax.com/tn/reagan/home-details/1375-sticky-ridge-rd-reagan-tn-38368/14746180083603102253/M00000581/2602122</url>
  10028:## Property description for 1375 Sticky Ridge Rd, Reagan, TN 38368
  10044:<title>1375 Sticky Ridge Rd, Reagan, TN 38368 | MLS #2602122 | Zillow</title>
  10046:<content>1375 Sticky Ridge Rd, Reagan, TN 38368 | MLS #2602122 | Zillow
  10052:# 1375 Sticky Ridge Rd, Reagan, TN 38368
  11952:                1375 Sticky Ridge Rd, Reagan TN
  12031:              "743 The Day Rd, Ash Flat AR",
  12060:          Sticky Ridge (Tomi Tuey, RE/MAX, 731-668-7500) on whether the full
  12084:**House + RV option (locked 15 Oct 2026):** same filters plus a **house/dwelling** and cash **~$250k**. Live pull 15 Oct: two Active house+RV under cap — **Reagan TN Sticky Ridge $77,777** (1968 mobile + separate 50-amp site); **Sims AR Barber Rd $79k** (tiny home + RV hookup, amp unconfirmed). Harriman TN $165k is shop-with-bath + dual 50-amp, not a house. Casper WY $240k now fits this cap (1-bed + multi-RV). Valley Head AL $195k house+full RV is **Contingent**. Canvas: `canvases/house-rv-250k.canvas.tsx`.
  12100:| 1375 Sticky Ridge Rd, Reagan TN | CWTAOR 2602122 | Active $77,777 · 1968 mobile + 50-amp RV site (CB 11 Oct) | https://www.coldwellbanker.com/tn/reagan/1375-sticky-ridge-rd/lid-P00800000HAe1Yk8lmoala5CIoz232PHK8085wBr |
  12129:**1. 1375 Sticky Ridge Rd, Reagan TN — $77,777.** 1968 2-bed mobile on 1.11 acres, plus a **separate 50/30/20-amp RV site** with its own water meter and septic. Coldwell still **Active 11 Oct**. Jackson is about 40 minutes. Gap: old mobile, barely over an acre.
  12137:A $165k–$240k buy spends most of the cash-house pool. Sticky Ridge and Sims stay inside the original ~$100k land budget if the dwellings are acceptable.
  12198:| 1375 Sticky Ridge Rd, Reagan TN | CWTAOR 2602122 | Active $77,777 · 1968 mobile + 50-amp RV site (CB 11 Oct) | https://www.coldwellbanker.com/tn/reagan/1375-sticky-ridge-rd/lid-P00800000HAe1Yk8lmoala5CIoz232PHK8085wBr |
  12217:1. [743 The Day Road, Ash Flat, AR 72513 | MLS: 26009571 | LandWatch](https://www.landwatch.com/fulton-county-arkansas-homes-for-sale/pid/425994606)
  12224:Best match: 743 The Day Road, Ash Flat, AR—active, 2.43 acres, 400-sq-ft cabin, 30/50-amp RV hookups, sewer connection, new 1,000-gallon septic, and $68,500. [1]
  12232:<title>743 The Day Road, Ash Flat, AR 72513 | MLS: 26009571 | LandWatch</title>
  12234:<content>743 The Day Road, Ash Flat, AR 72513 | MLS: 26009571 | LandWatch
  12256:# 743 The Day Road , Ash Flat, AR 72513(Fulton County)
  12266:## Rural Residential, Country,Tiny Home - Ash Flat, AR
  12361:1. [743 The Day Road, Ash Flat, AR 72513 | MLS: 26009571 | LandWatch](https://www.landwatch.com/fulton-county-arkansas-homes-for-sale/pid/425994606)
  12362:2. [1375 Sticky Ridge Rd, Reagan, TN 38368 | MLS #2602122](https://www.compass.com/homedetails/1375-Sticky-Ridge-Rd-Reagan-TN-38368/T73KH_pid/)
  12368:Best matches are active 2026 listings: 743 The Day Rd, Ash Flat, AR—400-sq-ft cabin on 2.43 acres, 50/30-amp RV hookups, sewer connection, new 1,000-gallon septic tank, $68,500 [1]. 1375 Sticky Ridge Rd, Reagan, TN—1.11 acres, 50/30/20-amp RV setup, septic, $84,900 [2]. 15 Peaceful Valley, Campton, KY—2-acre rustic cabin, septic installed, $29,900 [3]. The Tennessee 1.36-acre lot has 50-amp RV service and septic but is land, not a cabin [4].
  12372:<title>743 The Day Road, Ash Flat, AR 72513 | MLS: 26009571 | LandWatch</title>
  12374:<content>743 The Day Road, Ash Flat, AR 72513 | MLS: 26009571 | LandWatch
  12396:# 743 The Day Road , Ash Flat, AR 72513(Fulton County)
  12406:## Rural Residential, Country,Tiny Home - Ash Flat, AR
  12434:<title>1375 Sticky Ridge Rd, Reagan, TN 38368 | MLS #2602122</title>
  12440:| MLS # | 2602122 |
  12454:375 Sticky Ridge Road is a mobile/manufactured home for sale in Reagan, TN 38368. This property was listed for sale on May 8, 2026 by RE/MAX Realty Source, it's currently listed at $84,900. It has been on the market for a total of 34 days and was last sold on March 5, 2026. This listing's</content>
  12868:1. [743 The Day Road, Ash Flat, AR 72513 | MLS: 26009571 | LandWatch](https://www.landwatch.com/fulton-county-arkansas-homes-for-sale/pid/425994606)
  12875:Best match: 743 The Day Rd, Ash Flat, AR—active, $68,500, 2.43 acres, RV-ready with 30/50-amp electric and sewer hookup, plus a new 1,000-gallon septic tank; no HOA is indicated. [1]
  12881:<title>743 The Day Road, Ash Flat, AR 72513 | MLS: 26009571 | LandWatch</title>
  12883:<content>743 The Day Road, Ash Flat, AR 72513 | MLS: 26009571 | LandWatch
  12905:# 743 The Day Road , Ash Flat, AR 72513(Fulton County)
  12915:## Rural Residential, Country,Tiny Home - Ash Flat, AR
  13508:                1375 Sticky Ridge Rd, Reagan TN
  13608:              "743 The Day Rd, Ash Flat AR",
  13637:          Sticky Ridge (Tomi Tuey, RE/MAX, 731-668-7500) on whether the full
  13690:                1375 Sticky Ridge Rd, Reagan TN
  13788:              "1375 Sticky Ridge Rd, Reagan TN",
  13799:- old_string:           Sticky Ridge (Tomi Tuey, RE/MAX, 731-668-7500) on whether the full
  13812:| 1375 Sticky Ridge Rd, Reagan TN | CWTAOR 2602122 | Active $77,777 · 1968 mobile + 50-amp RV site (CB 11 Oct) | https://www.coldwellbanker.com/tn/reagan/1375-sticky-ridge-rd/lid-P00800000HAe1Yk8lmoala5CIoz232PHK8085wBr |
  13822:- new_string: **House + RV option (15 Oct 2026):** cash **~$250k** if the lot already has a **site-built** house/cabin **and** RV hookups. **No mobile / manufactured homes.** Board: `canvases/house-rv-250k.canvas.tsx`. 15 Oct pull after MH filter: Sims AR $79k tiny home; Casper WY $240k cottage; Harriman shop-bath $165k. Reagan Sticky Ridge dropped (mobile). Valley Head AL contingent.
[Results truncated. Showing 93 of 98 matching lines. Use offset=93 to see more, or narrow the search.]
</workspace_result>

### Turn 60 (Function)
[tool_response]
# RV + casita live watch

Chat: **RV site plus cassita AND tiny house**. Refresh on demand: say **refresh**. Do not quote a prior session’s status without re-fetching primary MLS the same day.

Last live check: **21 Sep 2026, evening (ET)**.

## Locked filters

- **Active only.** Drop Sold, Pending, Contingent, Expired, Withdrawn, Off-market even if Zillow/HAR/Remax still say Active.
    10|- Cash first pass **~$200k**. Over-cap stays on the board only if it is the closest *use* match.
- **≥1 acre.** Sub-acre RV lots (even with 50-amp) are out.
- Existing casita / cabin / shop-with-bath preferred. Bare land is a gap.
- RV: water + **50-amp** + sewer **or permitted septic dump**. 30-amp is a gap, not a match.
- ~30 min of a town (size **flexible**).
- Climate: temperate four seasons; **~4–6 in snow/year** (annual total / a few light events, not weeks of pack). Hunt: **TN valleys, NC piedmont/west valleys, northern AR, northern GA**. Out: Gulf / south-central TX heat; Northeast snowbelt (~50 in+).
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

Skip: <1 acre, HOA campground lots as destination, Sold/Pending, Gulf/TX heat, NY snowbelt.

## Do not revive

Dayton TX Sold; George West expired; Clayton Pending; Happy TX off-market; Leakey Pending; Mountain City TN Sold; Bandera / Bastrop / Breckenridge TX (climate); Andover NY (~54 in snow); Prineville OR (high-desert); Eufaula OK (hot summers).

## After each refresh
    50|
Update this file’s **Last live check**, `intake.md`, `conversation.md`, and `canvases/rv-casita-property-search.canvas.tsx`. Never recommend from memory.


### Turn 61 (Assistant)
Adding listing links on the Place column in the house-plus-RV **Dropped this pull** table.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:           rows={[
            [
              "1375 Sticky Ridge Rd, Reagan TN",
              "$77,777 dwelling + 50-amp RV site",
              "Mobile home. Out.",
            ],
            [
              "519 Carmichael Rd, Valley Head AL",
              "$195k house + full RV hookup",
              "Contingent 1 Oct 2026 (Valley MLS).",
            ],
            [
              "109 Music Rd, Mountain View AR",
              "Cabin + 30-amp RV",
              "Off market as of 8 Oct. 30-amp was already a gap.",
            ],
            [
              "743 The Day Rd, Ash Flat AR",
              "Cabin + 30/50-amp",
              "Sold 15 May 2026.",
            ],
            [
              "22 Old Bullen Gap, Blue Ridge GA",
              "$189.9k, two RV hookups + septic",
              "Vacant land. No house.",
            ],
            [
              "706 Topside Dr, Spencer TN",
              "$119k, dual 50-amp + septic",
              "Vacant. Still on the $100k land board / price-drop watch.",
            ],
            [
              "1034 Gadsden Way, Spencer TN",
              "Cabin + RV pad, 31.58 ac",
              "$299,900. Over the $250k cap.",
            ],
          ]}
- new_string:           rows={[
            [
              <Link href="https://www.compass.com/homedetails/1375-Sticky-Ridge-Rd-Reagan-TN-38368/T73KH_pid/">
                1375 Sticky Ridge Rd, Reagan TN
              </Link>,
              "$77,777 dwelling + 50-amp RV site",
              "Mobile home. Out.",
            ],
            [
              <Link href="https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989">
                519 Carmichael Rd, Valley Head AL
              </Link>,
              "$195k house + full RV hookup",
              "Contingent 1 Oct 2026 (Valley MLS).",
            ],
            [
              <Link href="https://www.swaffordrealtyandauction.com/listings/109-music-road/">
                109 Music Rd, Mountain View AR
              </Link>,
              "Cabin + 30-amp RV",
              "Off market as of 8 Oct. 30-amp was already a gap.",
            ],
            [
              <Link href="https://www.landwatch.com/fulton-county-arkansas-homes-for-sale/pid/425994606">
                743 The Day Rd, Ash Flat AR
              </Link>,
              "Cabin + 30/50-amp",
              "Sold 15 May 2026.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/22-Old-Bullen-Gap-Rd-Blue-Ridge-GA-30513/QVYQT_pid/">
                22 Old Bullen Gap, Blue Ridge GA
              </Link>,
              "$189.9k, two RV hookups + septic",
              "Vacant land. No house.",
            ],
            [
              <Link href="https://www.soldbyfarley.com/property/243934/">
                706 Topside Dr, Spencer TN
              </Link>,
              "$119k, dual 50-amp + septic",
              "Vacant. Still on the $100k land board / price-drop watch.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/1034-Gadsden-Way-Spencer-TN-38585/SC3CV_pid/">
                1034 Gadsden Way, Spencer TN
              </Link>,
              "Cabin + RV pad, 31.58 ac",
              "$299,900. Over the $250k cap.",
            ],
          ]}

### Turn 62 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 63 (Assistant)
Each address in **Dropped this pull** is now a listing link. Open [House plus RV $250k](C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx) beside the chat to click through.

### Turn 64 (Human)
<timestamp>Saturday, Nov 7, 2026, 1:59 PM (UTC-5)</timestamp>
<user_query>
Include a nice to have would be a basement
</user_query>

### Turn 65 (Assistant)
I'll lock basement as a nice-to-have on the house-plus-RV hunt and mark it on the board without dropping listings that lack one.
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- limit: 50
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- offset: 88
- limit: 20
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- offset: 49
- limit: 20
[tool_request: Grep]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- pattern: basement|crawl|foundation
[tool_request: GetDynamicTools]
- namespace: cursor
- toolName: WebSearch

### Turn 66 (Function)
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

export default function HouseRv250k() {
    20|  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>House plus RV hookups</H1>
        <Text tone="secondary">
          Live pull 15 Oct 2026, afternoon ET. Cash ~$250k. Site-built house
          or cabin plus RV hookups. Mobile and manufactured homes are out.
          Same other locks: Active, more than 1 acre, electric on lot, septic
          in, no HOA, ~30 min of a town, US except Alaska.
        </Text>
    30|      </Stack>

      <Grid columns={4} gap={12}>
        <Stat value="$250k" label="This-option cash cap" />
        <Stat value="2" label="Active house + RV under cap" />
        <Stat value="$79k" label="Cheapest (Sims AR tiny home)" />
        <Stat value="Contingent" label="Best house+RV (Valley Head)" tone="warning" />
      </Grid>

      <Callout tone="warning" title="$250k fights the cash-house pool">
    40|        Taxable + managed is about $327k. A $165k–$240k buy leaves little for
        the 3-year cash house. Treat this as a home-base purchase, not a
        cheap land placeholder.
      </Callout>

      <Stack gap={8}>
        <H2>Ranked Active board</H2>
        <Text>
          Rank is site-built house + RV-hookup fit. Mobile / manufactured
          homes are excluded. Vacant dual-pad lots are near-misses. Call
    50|          the agent the same day before treating status as live.
... 167 lines not shown ...

### Turn 67 (Function)
[tool_response]
... 87 lines not shown ...

## Land-only hunt (opened 21 Sep 2026, this chat)
    90|
Locked 21 Sep 2026:

- **Vacant OK** if electric + septic are in (building not required)
- Cash cap **~$100k**
- Electric: pole + meter **or** 50-amp pedestal
- Water: **can add later**
- Zoning musts: **live in RV**, **guest RV pads**, **STR of a tiny house/casita**. Long-term house rental is not a must.
- Snow: **optional** (locked 30 Sep 2026). A 4–6 inch storm is a plus, not a must.
- Active only; **>1 acre**; **no HOA**; ~30 min of a city or large town.
   100|- **State tax (updated 30 Sep 2026):** states **with** a wage income tax are in. 0% wage tax is a plus, not a must. **Alaska out** (Brooks, 21 Sep). Florida and south Texas may return if the other musts fit.

Live board: `land-utilities-watch.md`. Analysis: `canvases/land-utilities-100k.canvas.tsx`. Refresh 8 Oct: **Hilham still Expired 25 Sep**. Remaining vacant under-cap: Gainesville MO $55k; Clarkson KY $40k; Lee Hollow TN $73k (ROFR).

**House + RV option (15 Oct 2026):** cash **~$250k** if the lot already has a **site-built** house/cabin **and** RV hookups. **No mobile / manufactured homes.** Board: `canvases/house-rv-250k.canvas.tsx`. 15 Oct pull after MH filter: Sims AR $79k tiny home; Casper WY $240k cottage; Harriman shop-bath $165k. Reagan Sticky Ridge dropped (mobile). Valley Head AL contingent.

This is housing + rental offset, not the $152k business. Do not spend emergency $35k or retirement.


### Turn 68 (Function)
[tool_response]
... 48 lines not shown ...
## House + RV option (~$250k, locked 15 Oct 2026)
    50|
Same locks as above, plus a **site-built house/cabin** and RV hookups. **Mobile / manufactured homes are out.** Vacant dual-pad lots stay on the $100k land board.

| Address | MLS | Status this check | Primary URL |
| --- | --- | --- | --- |
| 660 Barber Rd, Sims AR | CARMLS 26035658 | Active $79k · 2022 tiny home (not MH) + RV hookup, amp TBD (11 Oct) | https://searcy.remaxarkansas.com/realestate/details/133959721/660-barber-road-sims-ar-71969 |
| 592 Morgan Co Hwy, Harriman TN | 1353824 | Active $165k · shop-bath + dual 50-amp (not a house) | https://www.thelandandlegacygroup.com/property-search/detail/145/1353824/592-morgan-co-hwy-harriman-tn-37748/ |
| 16471 Hwy 20, Casper WY | 20263876 | Active $240k · 1-bed + multi-RV (confirm; CB 22 Aug) | https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/ |
| 519 Carmichael Rd, Valley Head AL | 21927111 | **Contingent 1 Oct** · house + full RV | https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989 |

    60|## Price alerts (Slack `#b2houselistings`)

- **706 Topside Dr, Spencer TN 38585** — ping if asking price falls **below $119,000**. Baseline locked **8 Oct 2026**. MLS 243934 / RealTracs 3184193. Also ping Pending, Contingent, Sold, or Expired. Do not ping if it stays Active at $119k.

## After each refresh

Update this file’s **Last live check**, `intake.md`, `conversation.md`, and `canvases/land-utilities-100k.canvas.tsx`.


### Turn 69 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
  80:              "2022 tiny home, 312 sqft, crawl space",
</workspace_result>

### Turn 70 (Function)
[tool_response]
{"tool":"WebSearch","description":"Search web for real-time info on any topic; use for up-to-date facts not in training data, like current events or tech updates. Results include snippets and URLs.","inputSchema":{"type":"object","properties":{"search_term":{"type":"string","description":"The search term to look up on the web. Be specific and include relevant keywords for better results. For technical queries, include version numbers or dates if relevant."},"explanation":{"type":"string","description":"One sentence explanation as to why this tool is being used, and how it contributes to the goal."}},"required":["search_term"]}}

### Turn 71 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"search_term":"660 Barber Rd Sims AR 71969 tiny home crawl basement","explanation":"Confirm whether the Sims listing has a basement or crawl only."}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"search_term":"16471 Highway 20 Casper WY 82604 basement cottage MLS 20263876","explanation":"Check if the Casper cottage listing mentions a basement."}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"search_term":"519 Carmichael Road Valley Head AL basement 1940","explanation":"Check if the Valley Head house listing mentions a basement."}
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- offset: 45
- limit: 80

### Turn 72 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [660 Barber Road | MLS #26035658 | RE/MAX Arkansas](https://www.remaxarkansas.com/realestate/details/133959721/660-barber-road-sims-ar-71969)
2. [660 Barber Road, Sims Property Listing: MLS® #26035658](https://www.janetjones.com/listing/26035658-660-barber-road-sims-ar-71969-9999/)
3. [660 Barber Rd, Sims, AR 71969 | MLS #26035658 | Zillow](https://www.zillow.com/homedetails/660-Barber-Rd-Sims-AR-71969/235234234_zpid/)
4. [660 Barber Road, Sims, AR 71969 - MLS# 26035658 - Coldwell Banker](https://www.coldwellbanker.com/ar/sims/660-barber-rd/lid-P00800000HGctKgWvMtpxLMpVwkzatwLRuhnOPL9)
5. [| Homefinder.com®](https://homefinder.com/realestateandhomes-detail/https:/www.realtor.com/realestateandhomes-detail/660-Barber-Rd_Sims_AR_71969_M86624-06826)

Synthesis:
660 Barber Rd is a 2022 tiny home with a crawl-space foundation, not a basement. It has no basement and is listed as a one-story, 312-square-foot home. [1][2]

Highlights:
<result id="1">
<title>660 Barber Road | MLS #26035658 | RE/MAX Arkansas</title>
<url>https://www.remaxarkansas.com/realestate/details/133959721/660-barber-road-sims-ar-71969</url>
<content>660 Barber Road | MLS #26035658 | RE/MAX Arkansas

Listing provided courtesy of Ouachita Real Estate MLS# 26035658

$79,000

- 1 bd
- 1 ba
- 312 sqft
- 1.15 acres

660 Barber Road Sims, AR 71969

Single Family

Active 

- 49 days on site
- 47 views

Looking for the perfect hunting camp, weekend getaway, or minimalist homestead? 1.15 acres in Sims AR. 1 bedroom, 1 bath. 312 sq ft efficient living space on main level with 2 lofts. Refrigerator and cookstove/oven convey with home (only 4 years old). Durable 3/4 plywood floors. Septic is new. Storm shelter. Completely enclosed with secure chain-link fencing. Has a barn for storage. 2 wells one with submersible pump and the other an old hand dug well. RV hookup. About 1 mile to Ouachita National Forest and 3 miles to Ouachita River. No Restrictions. Bring your animals, park your camper, or build on—you completely own your freedom here.

- Property Type

Residential
- Lot

...

#### Building Information

- New Construction: No
- Year Built: 2022

...

- County Or Parish: Montgomery
- MLS Area Major: MONTGOMERY COUNTY

...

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
- Utilities: Septic,Well,Elec-Municipal (+Entergy)</content>
</result>

<result id="2">
<title>660 Barber Road, Sims Property Listing: MLS® #26035658</title>
<url>https://www.janetjones.com/listing/26035658-660-barber-road-sims-ar-71969-9999/</url>
<content># 660 Barber Road, Sims, AR

 $79,000 

 1 

 Bed 

 1 

 Bath 

 312 

 Square feet 

 1.15 

 Acres 

## About 660 Barber Road

Looking for the perfect hunting camp, weekend getaway, or minimalist homestead? 1.15 acres in Sims AR. 1 bedroom, 1 bath. 312 sq ft efficient living space on main level with 2 lofts. Refrigerator and cookstove/oven convey with home (only 4 years old). Durable 3/4" plywood floors. Septic is new. Storm shelter. Completely enclosed with secure chain-link fencing. Has a barn for storage. 2 wells one with submersible pump and the other an old hand dug well. RV hookup. About 1 mile to Ouachita National Forest and 3 miles to Ouachita River. No Restrictions. Bring your animals, park your camper, or build on—you completely own your freedom here.

## Features of 660 Barber Road 

| MLS® # | 26035658 |
| --- | --- |
| Price | $79,000 |
| Bedrooms | 1 |
| Bathrooms | 1.00 |
| Full Baths | 1 |
| Square Footage | 312 |
| Acres | 1.15 |
| Year Built | 2022 |
| Type | Residential |
| Sub-Type | Rural Residential |
| Style | Tiny Home |
| Status | Active |

## Community Information 

| Address | 660 Barber Road |
| --- | --- |
| Area | Montgomery County |
| Subdivision | Metes & Bounds |
| City | Sims |
| County | Montgomery |
| State | AR |
| Zip Code | 71969-9999 |

## Amenities 

| Utilities | Septic, Well, Elec-Municipal (+Entergy) |
| --- | --- |
| Parking | None |
| View | Sloped, Rural Property, Not in Subdivision, Mountain View |
| Is Waterfront | No |
| Has Pool | No |
| Pool | Fully Fenced, Outside Storage Area, RV Parking, Chain Link |

## Interior 

| Interior Features | Water Heater-Electric, Balcony/Loft, Walk-in Shower |
| --- | --- |
| Appliances | Free-Standing Stove, Microwave, Refrigerator-Stays |
| Fireplace | No |
| Fireplaces | None |
| # of Stories | 1 |
| Stories | One Story |
| Has Basement | No |
| Basement | None |

## Exterior 

| Exterior | Wood |
| --- | --- |
| Exterior Features | Fully Fenced, Outside Storage Area, RV Parking, Chain Link |
| Lot Description | Sloped, Rural Property, Not in Subdivision, Mountain View |
| Roof | Metal |
| Foundation | Crawl Space |</content>
</result>

<result id="3">
<title>660 Barber Rd, Sims, AR 71969 | MLS #26035658 | Zillow</title>
<url>https://www.zillow.com/homedetails/660-Barber-Rd-Sims-AR-71969/235234234_zpid/</url>
<content>660 Barber Rd, Sims, AR 71969 | MLS #26035658 | Zillow

Active

$79,000

# 660 Barber Rd, Sims, AR 71969

1 beds

1 baths

312 sqft

Est.:

$552/mo

Single Family Residence Built in 2022 1.15 Acres Lot $-- Zestimate ® $253/sqft $-- HOA

## What's special

Storm shelter Rv hookup Barn for storage

Looking for the perfect hunting camp, weekend getaway, or minimalist homestead? 1.15 acres in Sims AR. 1 bedroom, 1 bath. 312 sq ft efficient living space on main level with 2 lofts. Refrigerator and cookstove/oven convey with home (only 4 years old). Durable 3/4" plywood floors. Septic is new. Storm shelter. Completely enclosed with secure chain-link fencing. Has a barn for storage. 2 wells one with submersible pump and the other an old hand dug well. RV hookup. About 1 mile to Ouachita National Forest and 3 miles to Ouachita River. No Restrictions. Bring your animals, park your camper, or build on—you completely own your freedom here.</content>
</result>

<result id="4">
<title>660 Barber Road, Sims, AR 71969 - MLS# 26035658 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/ar/sims/660-barber-rd/lid-P00800000HGctKgWvMtpxLMpVwkzatwLRuhnOPL9</url>
<content>660 Barber Road, Sims, AR 71969 - MLS# 26035658 - Coldwell Banker

Video

See 50 photos

660 Barber Road, 

Sims, AR 71969

# $89,000

# 1

Bed

# 1

Bath

# 312

Sq Ft

# Single Family

Active

Listed by

Edwenna Rowland

Ouachita Real Estate

870-867-2215

Last updated:

September 2, 2026, 01:59 AM

MLS#

Source:

AR CARMLS

# About This Home

660 Barber Road

Looking for the perfect hunting camp, weekend getaway, or minimalist homestead? 1.15 acres in Sims AR. 1 bedroom, 1 bath. 312 sq ft efficient living space on main level with 2 lofts. Refrigerator and cookstove/oven convey with home (only 4 years old). Durable 3/4" plywood floors. Septic is new. Storm shelter. Completely enclosed with secure chain-link fencing. Has a barn for storage. 2 wells one with submersible pump and the other an old hand dug well. RV hookup. About 1 mile to Ouachita National Forest and 3 miles to Ouachita River. No Restrictions. Bring your animals, park your camper, or build on—you completely own your freedom here.

# Home Facts

Single Family

bathtub

1 Bath

calendar_today

 Built in 2022

Subdivision & Development:

Metes & Bounds

# Price Summary

attach_money

89,000

$285 per Sq. Ft.

...

# Bedrooms

...

# Bathrooms

...

# Interior

Living Area:

...

Ft.

# Structure

Building Area:

312 Sq. Ft.

...

2022

Lot Size (Sq.

...

50,093</content>
</result>

<result id="5">
<title>| Homefinder.com®</title>
<url>https://homefinder.com/realestateandhomes-detail/https:/www.realtor.com/realestateandhomes-detail/660-Barber-Rd_Sims_AR_71969_M86624-06826</url>
<content>| Homefinder.com®

Realtor.com® Real Estate App

314,000+

Open in App

Back

Contact for price

View on map

Compare my home

Contact agentSchedule tour

| Homefinder.com
...
.com](/homefinder/logo.svg)
![Homefinder.com](/homefinder/logo.svg)
Back
Search</content>
</result>
---


### Turn 73 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [16471 Highway 20, Casper, WY 82604 | MLS #20263876](https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/)
2. [16471 Us 20-26 Hwy, Casper, WY 82604 - Movoto](https://www.movoto.com/casper-wy/16471-us-highway-20-26-casper-wy-82604/pid_mr2fy74p8oab/)
3. [16471 US HWY 20-26 Hwy, Casper, WY 82604 - MLS# 20263876 - Coldwell Banker](https://www.coldwellbanker.com/wy/casper/16471-us-hwy-2026-hwy/lid-P00800000HF9BTCsjuqpfRTIYYfKkCqcgzLrnLC7)
4. [16471 Us Highway 20 Hwy #26, Casper, WY 82604 | MLS #20263876 | Zillow](https://www.zillow.com/homedetails/16471-Us-Highway-20-Hwy-26-Casper-WY-82604/464318203_zpid/)
5. [16471 Us Hwy 20-26, Casper, WY 82604 | MLS 20263876 | Listing Information | Berkshire Hathaway HomeServices Preferred Real Estate Group | Berkshire Hathaway HomeServices Preferred Real Estate Group](https://global.bhhs.com/homes-for-sale/16471-Us-Hwy-20-26-Casper-WY-82604-436791482)

Synthesis:
The property is a 1-bedroom, 0-bath cottage on a 40-acre lot. It has no basement; the listing explicitly lists basement type as “None, No.” [1][2]

Highlights:
<result id="1">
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

Interior Features

- Bedrooms Total: 1
- BathroomFeatures: 0

- Cooling: A/C Window Unit, Other
- Solar: Rural Electric, City
- Interior: Home Protection, Walk In Closets
- Foundation: Concrete

Exterior Features

- Exterior: Wood Siding
- Exterior Features: Storage Shed, Barn, Equipment Shop, Addt Living Qrts, RV Parking with Hook-ups, Solar Panels

- Fences: Wire
- View: None
- PatioFeatures: Pergola
- Roof: Asphalt/Fiberglass

Room Information

- Entry/Main Level Bathroom #: 0
- Upper Level Bathroom #: 0

- Below Grade Bathroom #: 0
- Bedroom 2 Level: N/A
- Bedroom 3 Level: N/A
- Bedroom 4 Level: N/A
- Bedroom 5 Level: N/A
- Living Room Level: N/A
- Dining Room Level: N/A
- Family Room Level: N/A
- Breakfast Nook Level: N/A
- Kitchen Level: N/A
- Den Level: N/A
- Laundry Level: None, N/A
- Basement Type: None, No

...

## Property History for 16471 Highway 20

| Date | Event & Source | Price | Appreciation |
| --- | --- | --- | --- |
| Aug 2, 2026 | Listed (Active) WYOMINGMLS #20263876 | $240,000 | — |
| Jul 13, 2026 | Withdrawn WYOMINGMLS #20256086 | — | — |
| Mar 10, 2026 | Price Change WYOMINGMLS #20256086 | $240,000 | — |
| Oct 16, 2025 | Price Change WYOMINGMLS #20256086 | $2</content>
</result>

<result id="2">
<title>16471 Us 20-26 Hwy, Casper, WY 82604 - Movoto</title>
<url>https://www.movoto.com/casper-wy/16471-us-highway-20-26-casper-wy-82604/pid_mr2fy74p8oab/</url>
<content># 16471 Us 20-26 Hwy, Casper, WY 82604

 $218,000

 Last sold date unavailable 

- 1

bed
- —

bath

 House not for sale 

## About 16471 Us 20-26 Hwy

| Property type House | Neighborhood No Subdivision | HOA fee $0/month | Lot size 40 Acre | Learn about the Movoto estimate Movoto estimate $187K-$248K |
| --- | --- | --- | --- | --- |

Property description

This 1-bedroom single-family home is located at 16471 Us 20-26 Hwy, Casper, WY, 82604 in Natrona County. The lot spans 1,742,400 sq ft (40 acres). It is served by septic sewer. The estimated market value is $218,000.

| Overview | |
| --- | --- |
| Cooling/AC | A/C Window Unit |
| Levels/Style | Cottage |
| MLS # | 20256086 |
| Type | RESIDENTIAL |
| SubType | Single Family Rural |
| Lot Size (Acres) | 40 |
| Prop Tax | 298 |
| Foreclosure | No |

| Interior | |
| --- | --- |
| # of Bedrooms | 1 |
| Basement | None, No |
| Laundry | None |
| Flooring | Laminate Flooring |

| Exterior | |
| --- | --- |
| Exterior | Wood Siding |
| Construction | Existing-a House That Someone Has Lived In |
|

...

| # Garage Spaces | OTHER-SEE REMARKS |
| Garage Desc | Detached Carport |
| Roof | Asphalt/Fiberglass |

...

## Property history for 16471 Us 20-26 Hwy 

Delisted on Jul 14, 2026 for $240,000

- Jul 2026
- Jul 14, 2026 Delisted

$240,000 
- Mar 10, 2026 Price Change

$240,000 (-7.7%)
- Oct 17, 2025 Listed

$260,000</content>
</result>

<result id="3">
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

# -

Sq Ft

# Single Family

Active

Listed by

Taylor Thornton

Real Estate Leaders

307-337-2010

Last updated:

August 22, 2026, 02:57 PM

MLS#

Source:

WY WYMLS

# Home Facts

Single Family

# 1 Bedroom

Subdivision & Development:

NO SUBDIVISION

# Price Summary

attach_money

240,000

MLS #:

20263876

Last Updated:

August 22, 2026, 02:57 PM

Added:

2 month(s) ago

# Bedrooms

Total Bedrooms:

# 1

# Structure

Architectural Style:

Cottage

Lot Size (Sq. Ft):

1,742,400

Price:

$240,000</content>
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

Welcome to this exceptional 40-acre, fully fenced property offering unmatched privacy and functionality. Only 12 miles out of town! This land is already set up with 200 amp power, electricity, a water holding tank, a pressure water system, and a septic system featuring three sewer hook-ups—an ideal setup for multiple RVs or future building opportunities. Additional power convenience includes a 50-amp RV hook-up along with three 30-amp hook-ups. Enjoy your own private 300-yard shooting range, surrounded by open space, and newly growing trees adding future shade and beauty across the acreage. An automatic gated entrance provides secure access, while the on-site garage/shed and workshop deliver great storage and workspace options. A sprinkler system is also installed for added convenience. Whether you're looking for a recreational retreat, a place to build your dream home, or a well-equipped off-grid setup, this property offers endless opportunity and turnkey amenities rarely found in a rural acreage this size. Call Taylor Thornton with Real Estate Leaders at (307)-267-3576 to schedule your tour today!</content>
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
: Barn, Shed(s).</content>
</result>
---


### Turn 74 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [519 Carmichael Rd, Valley Head, AL 35989 | RealtyTrac](https://www.realtytrac.com/p/carmichael-rd-valley-head-al-35989-290514953/)
2. [519 Carmichael Road, Valley Head, AL 35989 | MLS 21880048 | Listing Information | Valley MLS](https://www.valleymls.com/homes-for-sale/519-Carmichael-Road-Valley-Head-AL-35989-396582599)
3. [519 Carmichael Road, Valley Head, AL 35989 | EXIT Realty](https://exitrealty.com/listing/e3a3S1Rj7DmCQYUEgktuw/519-carmichael-road-valley-head-al-35989)
4. [Carmichael Road, Valley Head, AL 35989 - House Value & Property Details](https://www.ownerly.com/al/valley-head/carmichael-rd-home-details)
5. [519 Carmichael Road, Valley Head, AL 35989 | MLS 21927111 | Listing Information | Valley MLS](https://www.valleymls.com/homes-for-sale/519-Carmichael-Road-Valley-Head-AL-35989-437905642)

Synthesis:
519 Carmichael Road, Valley Head, AL is a 1940-built, one-story home. It does not have a basement; it has a crawl space. [1][2]

Highlights:
<result id="1">
<title>519 Carmichael Rd, Valley Head, AL 35989 | RealtyTrac</title>
<url>https://www.realtytrac.com/p/carmichael-rd-valley-head-al-35989-290514953/</url>
<content>519 Carmichael Rd, Valley Head, AL 35989 | RealtyTrac

## $154,202

Listing Price

-- beds

1 baths

1,204 sqft

87,120 sqft lot

519 Carmichael Rd, Valley Head, AL 35989

For Sale

New Listing

Off Market

Single Family

Home type

128.07

Price / sqft

1940

Year built

#### Interior Details

Square Feet

- 1204

Bedrooms

- N/A

Bathrooms

- 1

Heating

- Has Heating:

Yes
- Heating Type:

Gravity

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

N/A

Flooring

- Has Flooring:

No
- Flooring Type:

Carpet

Fireplace

- Has Fireplace:

Yes
- Fireplace Type:

N/A

...

#### Construction Details

Number of Stories

- 1

Style

Exterior

- Aluminum/vinyl

Foundation

Roof

- Gable/hip

Roofing Material

- Asphalt</content>
</result>

<result id="2">
<title>519 Carmichael Road, Valley Head, AL 35989 | MLS 21880048 | Listing Information | Valley MLS</title>
<url>https://www.valleymls.com/homes-for-sale/519-Carmichael-Road-Valley-Head-AL-35989-396582599</url>
<content>519 Carmichael Road, Valley Head, AL 35989 | MLS 21880048 | Listing Information | Valley MLS

1 of 1

1 of 0

...

Courtesy: Alabama Living Real Estate, CELL: 256-212-0252

#### Description for 519 Carmichael Road Valley Head, AL 35989

**Charming 2-Bedroom, 2-Bath Home on 2 Acres in Valley Head, AL** Nestled in the peaceful and picturesque community of Valley Head, this delightful home offers the perfect blend of comfort and potential. The property has two bedrooms and two bathrooms, with the possibility of adding a third bedroom to accommodate your growing needs. Situated on a generous two-acre lot, the home features a carport for convenient parking and a barn shop out back. Whether you're storing your tractor, setting up a workshop, or simply need additional storage space, the barn provides endless possibilities for creative use. Valley Head is known for its scenic beauty and peaceful living.

#### Property Details

MLS#

21880048

Property Type

Single Family, Other

Style

Ranch/1 Story

Bedrooms

2

County

DEKALB

Bathrooms

1 Full

Year Built

1940

Lot Size

2 Acres |{{Widget.System.Value Type='Listing.CustomField1'}} {{Widget.System.Label Name='Sq. Ft.'}}--

Water

Public Water

Stories

1

Sewer

Septic Tank

Square Feet

1,204 sq. ft

Total Rooms

8

Carport:

Yes

{{Widget.System.Label Name='Development'}} {{Widget.System.Value Type='Listing.DevelopmentName'}}, {{Widget.System.Label Name='Status'}} - {{Widget.System.Value Type='Listing.DevelopmentStatus'}}, {{Widget.System.Label Name='Completed'}} {{Widget.System.Value Type='DevelopmentCompletionDate'}}, --

Subdivision

Metes And Bounds

School Information

Elementary

Valley Head Elementary

Middle

Valley Head

High

Valley Head High

Bathrooms

Full Baths:

1

Bathrooms

Total:1

Interior Features

Cooling Other Heating Electric Heating, Wall Furnace Basement Crawl Space {{Widget.System.Label Name='Guest Facilities'}} {{Widget.System.Localization FormatType='LocalizedValue' Type='Listing.GuestFacilitiesDescription'}} -- Fireplaces None

Exterior / Lot Features

Parking - Detached Carport, Workshop in Garage, Covered, Driveway</content>
</result>

<result id="3">
<title>519 Carmichael Road, Valley Head, AL 35989 | EXIT Realty</title>
<url>https://exitrealty.com/listing/e3a3S1Rj7DmCQYUEgktuw/519-carmichael-road-valley-head-al-35989</url>
<content>519 Carmichael Road, Valley Head, AL 35989 | EXIT Realty

519 Carmichael Road, Valley Head, AL 35989

Metes And Bounds · DEKALB County

Showing 5 of 24 photos

2 Beds 1 Bath 1,169 Sq Ft 1940 Year built 2 Acre lot

Description

Peaceful 2-Acre Property with RV Hookup, Workshop & Updated Home! This home offers 2 bedrooms plus a flexible bonus room usable as a third bedroom, office, or living space, along with 1 full bathroom. Thoughtfully updated with a new roof, HVAC, 30x30 carport, full 2 acres fenced and gated, 10x20 outbuilding and much more! The carport with an attached building great for hobbies, equipment, or workshop use. This property also offers a full RV hookup with septic, water, electric, and separate internet service—perfect for RV living, guests, or income potential. Plenty of room for animals, gardening, homesteading, or simply enjoying peaceful country living. Come camp in nature every day!

Property type

Residential

Sub-type

Single Family Residence

Year built

1940

Living area

1,169 Sq Ft

Lot size

2 acres

HOA fee

None

Price / Sq Ft

$167

Days on market

30

Stories

...

# 519 Carmichael Road Valley Head, AL 35989

Metes And Bounds · DEKALB County

$195,000 List price

2 Beds

1 Baths

1,169 Sq Ft

1940 Year built

2.00 Acre lot

1 Stories

4 weeks ago On market

$195,000

519 Carmichael Road

Valley Head, AL 35989

...

## Description

Peaceful 2-Acre Property with RV Hookup, Workshop & Updated Home! This home offers 2 bedrooms plus a flexible bonus room usable as a third bedroom, office, or living space, along with 1 full bathroom. Thoughtfully updated with a new roof, HVAC, 30x30 carport, full 2 acres fenced and gated, 10x20 outbuilding and much more! The carport with an attached building great for hobbies, equipment, or workshop use. This property also offers a full RV hookup with septic, water, electric, and separate internet service—perfect for RV living, guests, or income potential. Plenty of room for animals, gardening, homesteading, or simply enjoying peaceful country living. Come camp in nature every day!

## Property Information

Property type

Residential

Sub-type

Single Family Residence

Style

Ranch/1 Story

Year built

1940

Stories

1

Living area

1,169 Sq Ft

Lot size

2.00 acres

Days on market

30

MLS ® Listing#

21927111

...

## Directions

If Driving North On Us-11, Turn Right Onto Al-117 South And Continue For Approximately 0.5 Miles. Then Take A Sharp Left Onto Carmichael Road. Drive For 0.4 Miles And The Home Is On Your Right.</content>
</result>

<result id="4">
<title>Carmichael Road, Valley Head, AL 35989 - House Value & Property Details</title>
<url>https://www.ownerly.com/al/valley-head/carmichael-rd-home-details</url>
<content># Carmichael Rd, Valley Head, Alabama, 35989 

Learn more about every house and property on Carmichael Rd.

 35989 Valley head, AL 

 Search through the addresses below and select an address to view additional details about the property. 

458 Carmichael Rd

Valley Head, AL 35989

- 1 acre

- Last Sold: 2011
- Last Sale Price:$4.9K
- Property Taxes:$39.7/yr
- Parcel Number: 10-04-19-0-001-034.001

Valley Head, AL 35989

- 3 bath(s)
- 8 acres
- 2009 built yr

- Last Sold: 2008
- Last Sale Price:$240.3K
- Property Taxes:$829.5/yr
- Parcel Number: 10-09-30-0-001-001.000

Valley Head, AL 35989

- 1 bath(s)
- 2 acres
- 2007 built yr

- Last Sale Price:$82.5K
- Property Taxes:$279.5/yr
- Parcel Number: 10-04-19-0-001-039.003

Valley Head, AL 35989

- 2 bath(s)
- 9.5 acres
- 1972 built yr

- Last Sale Price:$107.4K
- Property Taxes:$320.8/yr
- Parcel Number: 10-04-19-0-001-038.000

Valley Head, AL 35989

- 1 bath(s)
- 2 acres
- 1940 built yr

- Last Sale Price:$37.5K
- Parcel Number: 10-04-19-0-001-037.000</content>
</result>

<result id="5">
<title>519 Carmichael Road, Valley Head, AL 35989 | MLS 21927111 | Listing Information | Valley MLS</title>
<url>https://www.valleymls.com/homes-for-sale/519-Carmichael-Road-Valley-Head-AL-35989-437905642</url>
<content>Contingent $195,000 

# 519 Carmichael Road Valley Head, AL 35989 

 Single Family Residential 

 2 Beds 

 1 Baths 

 1,169 Sq. Ft. 

 2 Acre Lot

Listing updated: 10/30/2026 8:04 AM

 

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

Bathrooms Full Baths: 1 Bathrooms Total: 1</content>
</result>
---


### Turn 75 (Function)
[tool_response]
... 44 lines not shown ...
      <Stack gap={8}>
        <H2>Ranked Active board</H2>
        <Text>
          Rank is site-built house + RV-hookup fit. Mobile / manufactured
          homes are excluded. Vacant dual-pad lots are near-misses. Call
    50|          the agent the same day before treating status as live.
        </Text>
        <Table
          headers={[
            "Rank",
            "Listing",
            "Price",
            "Acres",
            "House",
            "RV",
    60|            "Gap",
          ]}
          columnAlign={[
            "right",
            "left",
            "right",
            "right",
            "left",
            "left",
            "left",
    70|          ]}
          rowTone={["info", "neutral", "warning"]}
          rows={[
            [
              "1",
              <Link href="https://searcy.remaxarkansas.com/realestate/details/133959721/660-barber-road-sims-ar-71969">
                660 Barber Rd, Sims AR
              </Link>,
              "$79,000",
              "1.15",
    80|              "2022 tiny home, 312 sqft, crawl space",
              "RV hookup stated; amp not in MLS",
              "Not a mobile home. No HOA. New septic. Mount Ida ~15 min. Active 11 Oct.",
            ],
            [
              "2",
              <Link href="https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/">
                16471 Hwy 20, Casper WY
              </Link>,
              "$240,000",
    90|              "40",
              "1-bed wood-sided cottage",
              "50-amp + three 30-amp + 3 septic dumps",
              "Single-family, not manufactured. CB last updated 22 Aug — call first.",
            ],
            [
              "3",
              <Link href="https://www.thelandandlegacygroup.com/property-search/detail/145/1353824/592-morgan-co-hwy-harriman-tn-37748/">
                592 Morgan Co Hwy, Harriman TN
              </Link>,
   100|              "$165,000",
              "5.07",
              "2025 shop with full bath",
              "Two 50-amp services + buried water",
              "Not a house. Dual 50-amp under cap in TN. Harriman on I-40.",
            ],
          ]}
        />
      </Stack>

   110|      <Card>
        <CardHeader trailing={<Pill tone="warning" size="sm">Contingent</Pill>}>
          Closest true house + full RV hookup is off Active
        </CardHeader>
        <CardBody>
          <Stack gap={8}>
            <Text>
              519 Carmichael Rd, Valley Head AL — $195k, 2 acres, 1940
              2BR/1BA house, full RV hookup (septic + water + electric), no
              HOA, Fort Payne ~15 min. Valley MLS went Contingent 1 Oct 2026.
   120|              Watch for a bounce-back. Do not write an offer on a contingent
              card.
            </Text>
          </Stack>
        </CardBody>
... 93 lines not shown ...

### Turn 76 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:           Live pull 15 Oct 2026, afternoon ET. Cash ~$250k. Site-built house
          or cabin plus RV hookups. Mobile and manufactured homes are out.
          Same other locks: Active, more than 1 acre, electric on lot, septic
          in, no HOA, ~30 min of a town, US except Alaska.
- new_string:           Live pull 15 Oct 2026, afternoon ET. Cash ~$250k. Site-built house
          or cabin plus RV hookups. Mobile and manufactured homes are out.
          Basement is a plus, not a must. Same other locks: Active, more than
          1 acre, electric on lot, septic in, no HOA, ~30 min of a town, US
          except Alaska.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:         <Stat value="Contingent" label="Best house+RV (Valley Head)" tone="warning" />
- new_string:         <Stat value="0" label="Actives with a basement" />
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:           Rank is site-built house + RV-hookup fit. Mobile / manufactured
          homes are excluded. Vacant dual-pad lots are near-misses. Call
          the agent the same day before treating status as live.
- new_string:           Rank is site-built house + RV-hookup fit. Mobile / manufactured
          homes are excluded. A basement would bump rank; none of these
          Actives have one. Vacant dual-pad lots are near-misses. Call
          the agent the same day before treating status as live.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:           headers={[
            "Rank",
            "Listing",
            "Price",
            "Acres",
            "House",
            "RV",
            "Gap",
          ]}
          columnAlign={[
            "right",
            "left",
            "right",
            "right",
            "left",
            "left",
            "left",
          ]}
- new_string:           headers={[
            "Rank",
            "Listing",
            "Price",
            "Acres",
            "House",
            "Basement",
            "RV",
            "Gap",
          ]}
          columnAlign={[
            "right",
            "left",
            "right",
            "right",
            "left",
            "left",
            "left",
            "left",
          ]}
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:               "$79,000",
              "1.15",
              "2022 tiny home, 312 sqft, crawl space",
              "RV hookup stated; amp not in MLS",
- new_string:               "$79,000",
              "1.15",
              "2022 tiny home, 312 sqft",
              "None (crawl). Storm shelter on site.",
              "RV hookup stated; amp not in MLS",
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:               "$240,000",
              "40",
              "1-bed wood-sided cottage",
              "50-amp + three 30-amp + 3 septic dumps",
- new_string:               "$240,000",
              "40",
              "1-bed wood-sided cottage",
              "None",
              "50-amp + three 30-amp + 3 septic dumps",
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:               "$165,000",
              "5.07",
              "2025 shop with full bath",
              "Two 50-amp services + buried water",
- new_string:               "$165,000",
              "5.07",
              "2025 shop with full bath",
              "None",
              "Two 50-amp services + buried water",
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:               519 Carmichael Rd, Valley Head AL — $195k, 2 acres, 1940
              2BR/1BA house, full RV hookup (septic + water + electric), no
              HOA, Fort Payne ~15 min. Valley MLS went Contingent 1 Oct 2026.
              Watch for a bounce-back. Do not write an offer on a contingent
              card.
- new_string:               519 Carmichael Rd, Valley Head AL — $195k, 2 acres, 1940
              2BR/1BA house on crawl (no basement), full RV hookup (septic +
              water + electric), no HOA, Fort Payne ~15 min. Valley MLS went
              Contingent 1 Oct 2026. Watch for a bounce-back. Do not write an
              offer on a contingent card.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- old_string: Last updated: 2026-09-30
- new_string: Last updated: 2026-11-07
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- old_string: **House + RV option (15 Oct 2026):** cash **~$250k** if the lot already has a **site-built** house/cabin **and** RV hookups. **No mobile / manufactured homes.** Board: `canvases/house-rv-250k.canvas.tsx`. 15 Oct pull after MH filter: Sims AR $79k tiny home; Casper WY $240k cottage; Harriman shop-bath $165k. Reagan Sticky Ridge dropped (mobile). Valley Head AL contingent.
- new_string: **House + RV option (15 Oct 2026):** cash **~$250k** if the lot already has a **site-built** house/cabin **and** RV hookups. **No mobile / manufactured homes.** **Basement is a nice-to-have** (7 Nov 2026), not a must. Board: `canvases/house-rv-250k.canvas.tsx`. 15 Oct pull after MH filter: Sims AR $79k tiny home (crawl, storm shelter); Casper WY $240k cottage (no basement); Harriman shop-bath $165k. Reagan Sticky Ridge dropped (mobile). Valley Head AL contingent (crawl).
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- old_string: **House + RV option (locked 15 Oct 2026):** site-built house/cabin + RV hookups, cash **~$250k**. **Mobile / manufactured homes out** (Brooks, 15 Oct). Live pull: **Sims AR $79k** (2022 tiny home + RV, amp TBD); **Casper WY $240k** (cottage + multi-RV). Harriman $165k is shop-bath + dual 50-amp, not a house. Sticky Ridge Reagan dropped (mobile). Valley Head AL contingent. Canvas: `canvases/house-rv-250k.canvas.tsx`.
- new_string: **House + RV option (locked 15 Oct 2026):** site-built house/cabin + RV hookups, cash **~$250k**. **Mobile / manufactured homes out** (Brooks, 15 Oct). **Basement is a plus, not a must** (Brooks, 7 Nov). Live pull: **Sims AR $79k** (2022 tiny home + RV, crawl, storm shelter); **Casper WY $240k** (cottage + multi-RV, no basement). Harriman $165k is shop-bath + dual 50-amp, not a house. Sticky Ridge Reagan dropped (mobile). Valley Head AL contingent (crawl). Canvas: `canvases/house-rv-250k.canvas.tsx`.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: Same locks as above, plus a **site-built house/cabin** and RV hookups. **Mobile / manufactured homes are out.** Vacant dual-pad lots stay on the $100k land board.
- new_string: Same locks as above, plus a **site-built house/cabin** and RV hookups. **Mobile / manufactured homes are out.** **Basement is a nice-to-have**, not a must. Vacant dual-pad lots stay on the $100k land board.

### Turn 77 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 78 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 79 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 80 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 81 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 82 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 83 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 84 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 85 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md has been updated.

### Turn 86 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md has been updated.

### Turn 87 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md has been updated.

### Turn 88 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 89 (Assistant)
Basement is a **plus**, not a must. Listings without one stay on the board; a real basement would rank higher.

None of the current house-plus-RV Actives have one: Sims is crawl (storm shelter on site), Casper is none, Harriman is a shop, Valley Head is crawl and still contingent.

Updated board: [House plus RV $250k](C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx). If you already saved the v3 Slack alert, add one line in its instructions: basement is nice-to-have, not required.

### Turn 90 (Human)
<timestamp>Saturday, Nov 7, 2026, 2:01 PM (UTC-5)</timestamp>
<user_query>
include vacant land with no house as a viable option going forward
</user_query>

### Turn 91 (Assistant)
Vacant land stays a full buy path, not a near-miss. I’ll lock that in the notes and put utility-ready lots on the board instead of Dropped.
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- offset: 47
- limit: 130
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- limit: 70

### Turn 92 (Function)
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

export default function HouseRv250k() {
    20|  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>House plus RV hookups</H1>
        <Text tone="secondary">
          Live pull 15 Oct 2026, afternoon ET. Cash ~$250k. Site-built house
          or cabin plus RV hookups. Mobile and manufactured homes are out.
          Basement is a plus, not a must. Same other locks: Active, more than
          1 acre, electric on lot, septic in, no HOA, ~30 min of a town, US
          except Alaska.
    30|        </Text>
      </Stack>

      <Grid columns={4} gap={12}>
        <Stat value="$250k" label="This-option cash cap" />
        <Stat value="2" label="Active house + RV under cap" />
        <Stat value="$79k" label="Cheapest (Sims AR tiny home)" />
        <Stat value="0" label="Actives with a basement" />
      </Grid>

    40|      <Callout tone="warning" title="$250k fights the cash-house pool">
        Taxable + managed is about $327k. A $165k–$240k buy leaves little for
        the 3-year cash house. Treat this as a home-base purchase, not a
        cheap land placeholder.
      </Callout>

      <Stack gap={8}>
        <H2>Ranked Active board</H2>
        <Text>
          Rank is site-built house + RV-hookup fit. Mobile / manufactured
    50|          homes are excluded. A basement would bump rank; none of these
          Actives have one. Vacant dual-pad lots are near-misses. Call
          the agent the same day before treating status as live.
        </Text>
        <Table
          headers={[
            "Rank",
            "Listing",
            "Price",
            "Acres",
    60|            "House",
            "Basement",
            "RV",
            "Gap",
          ]}
          columnAlign={[
            "right",
            "left",
            "right",
            "right",
    70|            "left",
            "left",
            "left",
            "left",
          ]}
          rowTone={["info", "neutral", "warning"]}
          rows={[
            [
              "1",
              <Link href="https://searcy.remaxarkansas.com/realestate/details/133959721/660-barber-road-sims-ar-71969">
    80|                660 Barber Rd, Sims AR
              </Link>,
              "$79,000",
              "1.15",
              "2022 tiny home, 312 sqft",
              "None (crawl). Storm shelter on site.",
              "RV hookup stated; amp not in MLS",
              "Not a mobile home. No HOA. New septic. Mount Ida ~15 min. Active 11 Oct.",
            ],
            [
    90|              "2",
              <Link href="https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/">
                16471 Hwy 20, Casper WY
              </Link>,
              "$240,000",
              "40",
              "1-bed wood-sided cottage",
              "None",
              "50-amp + three 30-amp + 3 septic dumps",
              "Single-family, not manufactured. CB last updated 22 Aug — call first.",
   100|            ],
            [
              "3",
              <Link href="https://www.thelandandlegacygroup.com/property-search/detail/145/1353824/592-morgan-co-hwy-harriman-tn-37748/">
                592 Morgan Co Hwy, Harriman TN
              </Link>,
              "$165,000",
              "5.07",
              "2025 shop with full bath",
              "None",
   110|              "Two 50-amp services + buried water",
              "Not a house. Dual 50-amp under cap in TN. Harriman on I-40.",
            ],
          ]}
        />
      </Stack>

      <Card>
        <CardHeader trailing={<Pill tone="warning" size="sm">Contingent</Pill>}>
          Closest true house + full RV hookup is off Active
   120|        </CardHeader>
        <CardBody>
          <Stack gap={8}>
            <Text>
              519 Carmichael Rd, Valley Head AL — $195k, 2 acres, 1940
              2BR/1BA house on crawl (no basement), full RV hookup (septic +
              water + electric), no HOA, Fort Payne ~15 min. Valley MLS went
              Contingent 1 Oct 2026. Watch for a bounce-back. Do not write an
              offer on a contingent card.
            </Text>
   130|          </Stack>
        </CardBody>
      </Card>

      <Stack gap={8}>
        <H2>Dropped this pull</H2>
        <Table
          headers={["Place", "Looked like", "Why it is out"]}
          rowTone={[
            "danger",
   140|            "danger",
            "danger",
            "danger",
            "warning",
            "warning",
            "danger",
          ]}
          rows={[
            [
              <Link href="https://www.compass.com/homedetails/1375-Sticky-Ridge-Rd-Reagan-TN-38368/T73KH_pid/">
   150|                1375 Sticky Ridge Rd, Reagan TN
              </Link>,
              "$77,777 dwelling + 50-amp RV site",
              "Mobile home. Out.",
            ],
            [
              <Link href="https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989">
                519 Carmichael Rd, Valley Head AL
              </Link>,
              "$195k house + full RV hookup",
   160|              "Contingent 1 Oct 2026 (Valley MLS).",
            ],
            [
              <Link href="https://www.swaffordrealtyandauction.com/listings/109-music-road/">
                109 Music Rd, Mountain View AR
              </Link>,
              "Cabin + 30-amp RV",
              "Off market as of 8 Oct. 30-amp was already a gap.",
            ],
            [
   170|              <Link href="https://www.landwatch.com/fulton-county-arkansas-homes-for-sale/pid/425994606">
                743 The Day Rd, Ash Flat AR
              </Link>,
              "Cabin + 30/50-amp",
              "Sold 15 May 2026.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/22-Old-Bullen-Gap-Rd-Blue-Ridge-GA-30513/QVYQT_pid/">
                22 Old Bullen Gap, Blue Ridge GA
              </Link>,
   180|              "$189.9k, two RV hookups + septic",
              "Vacant land. No house.",
            ],
            [
              <Link href="https://www.soldbyfarley.com/property/243934/">
                706 Topside Dr, Spencer TN
              </Link>,
              "$119k, dual 50-amp + septic",
              "Vacant. Still on the $100k land board / price-drop watch.",
            ],
   190|            [
              <Link href="https://www.compass.com/homedetails/1034-Gadsden-Way-Spencer-TN-38585/SC3CV_pid/">
                1034 Gadsden Way, Spencer TN
              </Link>,
              "Cabin + RV pad, 31.58 ac",
              "$299,900. Over the $250k cap.",
            ],
          ]}
        />
      </Stack>
   200|
      <Divider />

      <Stack gap={8}>
        <H2>Next move</H2>
        <H3>Call first</H3>
        <Text>
          Sims (Edwenna Rowland, 870-867-2215) to confirm 50-amp vs a 30-amp
          plug, and that the 2022 tiny home is not titled as a mobile home.
          Casper (Taylor Thornton, 307-267-3576) to confirm still Active.
   210|        </Text>
        <H3>If you need two 50-amp pads and will take a shop-bath</H3>
        <Text>
          Harriman at $165k is the only Active dual 50-amp under this cap in
          the TN belt. That is not a house.
        </Text>
        <Text tone="secondary">
          Source: broker/MLS pages pulled 15 Oct 2026. Syndication that
          disagrees with MLS status is stale.
        </Text>
   220|      </Stack>
    </Stack>
  );
}


### Turn 93 (Function)
[tool_response]
... 46 lines not shown ...
      <Stack gap={8}>
        <H2>Map</H2>
        <Table
    50|          headers={["Rule", "Lock"]}
          rows={[
            ["In", "All US states except Alaska"],
            ["Alaska", "Hard no"],
            ["State income tax", "Allowed"],
            ["Snow", "Optional, not a must"],
            ["Still a plus", "0% wage tax if the lot also fits"],
          ]}
        />
      </Stack>
    60|
      <Stack gap={8}>
        <H2>Locked filters</H2>
        <Table
          headers={["Filter", "Lock"]}
          rows={[
            [
              "State tax",
              "Allowed. 0% wage tax is a plus, not a must. Alaska still out.",
            ],
    70|            ["Status", "Active only"],
            ["Size", "More than 1 acre"],
            ["Electric", "On site: pole + meter or 50-amp"],
            ["Septic", "Tank installed, not perc"],
            ["Water", "Can add later"],
            ["HOA / POA", "Hard no"],
            ["Clock", "~30 min of a city or large town"],
            ["Snow", "Optional"],
            ["Zoning", "Live in RV + guest pad + STR tiny house"],
            ["Cash", "~$100k. Do not spend emergency $35k or retirement."],
    80|          ]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>Ranked Active board</H2>
        <Text>
          Rank is fit, then time-to-close. Status re-fetched 8 Oct afternoon.
          Hilham is still off the Active board. No new under-cap hits this
          pull. Call remaining agents before treating status as live.
    90|        </Text>
        <Table
          headers={[
            "Rank",
            "Listing",
            "State",
            "Price",
            "Acres",
            "Power + septic",
            "Clock",
   100|            "Gap",
          ]}
          columnAlign={[
            "right",
            "left",
            "left",
            "right",
            "right",
            "left",
            "left",
   110|            "left",
          ]}
          rowTone={["info", "warning", "warning", "neutral", "neutral"]}
          rows={[
            [
              "1",
              <Link href="https://www.compass.com/homedetails/291-County-Road-804-Gainesville-MO-65655/2DZT13_pid/">
                291 CR 804, Gainesville
              </Link>,
              "MO tax",
   120|              "$55,000",
              "3.33",
              "Electric + well + septic/lagoon; RV pad",
              "Gainesville ~5 min; Mountain Home AR ~39 min",
              "Best remaining under-cap with an RV pad. Clock is Mountain Home.",
            ],
            [
              "2",
              <Link href="https://garrettsrealty.com/home/1330-river-rd-clarkson-ky-42726-68e90496">
                1330 River Rd, Clarkson
   130|              </Link>,
              "KY tax",
              "$40,000",
              "1.33",
              "Public water + electric + septic",
              "Elizabethtown ~33 min",
              "Cheapest. Call Grayson County zoning before RV/STR.",
            ],
            [
              "3",
   140|              <Link href="https://www.thfre.com/property/3309049/">
                737 Lee Hollow Rd, Indian Mound
              </Link>,
              "TN 0-tax",
              "$73,000",
              "7.64",
              "Electric, well, septic; mobile as-is",
              "Clarksville ~28–33 min",
              "Still Active 8 Oct. Accepted offer + 48-hr ROFR still in remarks.",
            ],
   150|            [
              "4",
              <Link href="https://www.soldbyfarley.com/property/243934/">
                706 Topside Dr, Spencer
              </Link>,
              "TN 0-tax",
              "$119,000",
              "6.5",
              "Septic + dual 50/30/20-amp pads",
              "Likely over 30 min of a real city",
   160|              "Over cap. Slack alert if price drops below $119k.",
            ],
            [
              "5",
              <Link href="https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/">
                16471 Hwy 20, Casper
              </Link>,
              "WY 0-tax",
              "$240,000",
              "40",
   170|              "200-amp, septic with 3 dumps, 50-amp + 3×30-amp",
              "Casper ~12 miles",
              "$140k over cap",
            ],
          ]}
        />
      </Stack>
... 165 lines not shown ...

### Turn 94 (Function)
[tool_response]
# Land with power + septic (~$100k)

Chat: land hunt (this thread). Refresh on demand: say **refresh**. Do not quote a prior session’s status without re-fetching primary MLS the same day.

Last live check: **8 Oct 2026, afternoon ET**.

## Locked filters

- **Active only.** Drop Sold, Pending, Contingent, Expired, Withdrawn.
    10|- Cash **~$100k**. Over-cap stays on the board only if it is the closest *use* match.
- **More than 1 acre** (1.00 acre fails).
- Electric **on the lot** (pole + meter or 50-amp). “At the road” is a gap.
- Septic **tank installed**. Perc / permit / “available” is a gap. A lagoon counts as installed wastewater but is not a conventional tank — flag it.
- Water can wait.
- **No HOA / POA.**
- ~30 min of a city or large town (Livingston-size towns are a soft pass until Brooks says no).
- Snow: **optional**. A 4–6 inch storm is a plus, not a must.
- Zoning musts: live in RV, guest RV pad, STR of a tiny house.
- Vacant OK.
    20|- **State tax:** allowed. 0% wage tax is a plus, not a must. **Alaska out** (Brooks lock). Florida and south Texas may return if the other musts fit.

Primary sources beat syndication.

## Watchlist (re-fetch these URLs)

| Address | MLS | Cap | Status this check | Primary URL |
| --- | --- | --- | --- | --- |
| 291 County Road 804, Gainesville MO | SMRMLS 60322873 | Under | Active $55k | https://www.compass.com/homedetails/291-County-Road-804-Gainesville-MO-65655/2DZT13_pid/ |
| 1330 River Rd, Clarkson KY | Metro Search 1720108 | Under | Active $40k | https://garrettsrealty.com/home/1330-river-rd-clarkson-ky-42726-68e90496 |
    30|| 737 Lee Hollow Rd, Indian Mound TN | RealTracs 3309049 | Under | Active $73k + ROFR (THFRE Active 8 Oct; CB updated 5 Oct) | https://www.thfre.com/property/3309049/ |
| 706 Topside Dr, Spencer TN | 243934 / RealTracs 3184193 | Over | Active $119k — **price-drop alert to Slack** if below $119k | https://www.soldbyfarley.com/property/243934/ |
| 16471 Hwy 20, Casper WY | 20263876 | Over | Active $240k | https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/ |
| 174 Turkey Town Rd, Hilham TN | KAARMLS 1333829 | — | **Expired 25 Sep 2026** (watch for relist) | https://www.compass.com/homedetails/174-Turkey-Town-Rd-Hilham-TN-38568/S3V8G_pid/ |

## New-listing scan queries

- Tennessee unrestricted land septic installed electric acreage under $100000 Active
- Missouri Kentucky Arkansas North Carolina land septic installed electric 2 acres under $100000 Active no HOA
- Florida land septic well electric 2 acres under $100000 Active no HOA
    40|- Casper OR Cheyenne WY land septic RV hookup under $250000 Active
- north Texas Amarillo Lubbock land septic installed under $100000

Skip: perc-only, electric-at-the-road-only, HOA/POA lake lots, 1.00 acre, Sold/Pending/Expired, Alaska.

## Do not revive

Keshena WI Legend Lake (POA); Neshkoro WI Sold; Glidden WI Closed; Clifton Morrison Creek Pending; Grover NC Cleveland County RV ban; Westfield NC 1.00 acre; LandHabit Pottawatomie Sold; Lakeland GA (utilities not in); Meadview AZ (confirm utilities before reopening); Jefferson SD Sold; Riverton WY 8 Mile Rd Sold; Thornton TX (over cap); **all Alaska**; 5924 Adako Rd Lenoir NC (RA-20 10-acre RV rule); 1126 Rector Corner Marshall NC Sold; 7 Asher Dr Hardy AR Closed; 11150 NW 78th Chiefland FL Sold; 234 Lower Standing Rock Dover TN ($245k over cap); Gepp AR Serenity Ct Pending; Kyles Ford TN (power at road, septic needed).

## House + RV option (~$250k, locked 15 Oct 2026)
    50|
Same locks as above, plus a **site-built house/cabin** and RV hookups. **Mobile / manufactured homes are out.** **Basement is a nice-to-have**, not a must. Vacant dual-pad lots stay on the $100k land board.

| Address | MLS | Status this check | Primary URL |
| --- | --- | --- | --- |
| 660 Barber Rd, Sims AR | CARMLS 26035658 | Active $79k · 2022 tiny home (not MH) + RV hookup, amp TBD (11 Oct) | https://searcy.remaxarkansas.com/realestate/details/133959721/660-barber-road-sims-ar-71969 |
| 592 Morgan Co Hwy, Harriman TN | 1353824 | Active $165k · shop-bath + dual 50-amp (not a house) | https://www.thelandandlegacygroup.com/property-search/detail/145/1353824/592-morgan-co-hwy-harriman-tn-37748/ |
| 16471 Hwy 20, Casper WY | 20263876 | Active $240k · 1-bed + multi-RV (confirm; CB 22 Aug) | https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/ |
| 519 Carmichael Rd, Valley Head AL | 21927111 | **Contingent 1 Oct** · house + full RV | https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989 |

    60|## Price alerts (Slack `#b2houselistings`)

- **706 Topside Dr, Spencer TN 38585** — ping if asking price falls **below $119,000**. Baseline locked **8 Oct 2026**. MLS 243934 / RealTracs 3184193. Also ping Pending, Contingent, Sold, or Expired. Do not ping if it stays Active at $119k.

## After each refresh

Update this file’s **Last live check**, `intake.md`, `conversation.md`, and `canvases/land-utilities-100k.canvas.tsx`.


### Turn 95 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:         <H1>House plus RV hookups</H1>
        <Text tone="secondary">
          Live pull 15 Oct 2026, afternoon ET. Cash ~$250k. Site-built house
          or cabin plus RV hookups. Mobile and manufactured homes are out.
          Basement is a plus, not a must. Same other locks: Active, more than
          1 acre, electric on lot, septic in, no HOA, ~30 min of a town, US
          except Alaska.
        </Text>
- new_string:         <H1>Land or house plus RV</H1>
        <Text tone="secondary">
          Two viable shapes, same other locks: Active, more than 1 acre,
          electric on lot, septic in, no HOA, ~30 min of a town, US except
          Alaska. Vacant land with no house is a full option (~$100k
          preferred). Site-built house or cabin plus RV hookups is the other
          (~$250k). Mobile and manufactured homes are out. Basement is a plus,
          not a must. House pull 15 Oct 2026; vacant pull 8 Oct 2026.
        </Text>
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:         <Stat value="$250k" label="This-option cash cap" />
        <Stat value="2" label="Active house + RV under cap" />
        <Stat value="$79k" label="Cheapest (Sims AR tiny home)" />
        <Stat value="0" label="Actives with a basement" />
- new_string:         <Stat value="2" label="Viable shapes: vacant or house" />
        <Stat value="3" label="Vacant Active under $100k" />
        <Stat value="2" label="House + RV Active under $250k" />
        <Stat value="0" label="House Actives with a basement" />
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:       <Callout tone="warning" title="$250k fights the cash-house pool">
        Taxable + managed is about $327k. A $165k–$240k buy leaves little for
        the 3-year cash house. Treat this as a home-base purchase, not a
        cheap land placeholder.
      </Callout>

      <Stack gap={8}>
        <H2>Ranked Active board</H2>
        <Text>
          Rank is site-built house + RV-hookup fit. Mobile / manufactured
          homes are excluded. A basement would bump rank; none of these
          Actives have one. Vacant dual-pad lots are near-misses. Call
          the agent the same day before treating status as live.
        </Text>
- new_string:       <Callout tone="warning" title="$250k house buys fight the cash-house pool">
        Taxable + managed is about $327k. A $165k–$240k house buy leaves
        little for the 3-year cash house. Vacant under ~$100k does not have
        that problem. Stretch vacant (Spencer $119k, Bullen Gap $189.9k)
        sits between those two.
      </Callout>

      <Stack gap={8}>
        <H2>Viable vacant (no house)</H2>
        <Text>
          Full option going forward. Electric and septic already on the lot.
          Rank is fit under the ~$100k vacant cap, then stretch vacant under
          ~$250k. Status last live-checked 8 Oct except Bullen Gap (15 Oct).
        </Text>
        <Table
          headers={[
            "Rank",
            "Listing",
            "Price",
            "Acres",
            "Power + septic",
            "Gap",
          ]}
          columnAlign={[
            "right",
            "left",
            "right",
            "right",
            "left",
            "left",
          ]}
          rowTone={["info", "neutral", "warning", "neutral", "neutral"]}
          rows={[
            [
              "1",
              <Link href="https://www.compass.com/homedetails/291-County-Road-804-Gainesville-MO-65655/2DZT13_pid/">
                291 CR 804, Gainesville MO
              </Link>,
              "$55,000",
              "3.33",
              "Electric + well + septic/lagoon; RV pad",
              "Under vacant cap. Mountain Home AR ~39 min.",
            ],
            [
              "2",
              <Link href="https://garrettsrealty.com/home/1330-river-rd-clarkson-ky-42726-68e90496">
                1330 River Rd, Clarkson KY
              </Link>,
              "$40,000",
              "1.33",
              "Public water + electric + septic",
              "Cheapest. Call Grayson County before RV/STR.",
            ],
            [
              "3",
              <Link href="https://www.thfre.com/property/3309049/">
                737 Lee Hollow Rd, Indian Mound TN
              </Link>,
              "$73,000",
              "7.64",
              "Electric, well, septic",
              "ROFR / accepted offer as of 8 Oct. Mobile on site as-is — not the house hunt.",
            ],
            [
              "4",
              <Link href="https://www.soldbyfarley.com/property/243934/">
                706 Topside Dr, Spencer TN
              </Link>,
              "$119,000",
              "6.5",
              "Septic + dual 50/30/20-amp pads",
              "Stretch vacant. Slack if price drops below $119k.",
            ],
            [
              "5",
              <Link href="https://www.compass.com/homedetails/22-Old-Bullen-Gap-Rd-Blue-Ridge-GA-30513/QVYQT_pid/">
                22 Old Bullen Gap, Blue Ridge GA
              </Link>,
              "$189,900",
              "Two tracts",
              "Two RV hookups + septic",
              "Stretch vacant. No house. Confirm still Active.",
            ],
          ]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>Viable house plus RV</H2>
        <Text>
          Rank is site-built house + RV-hookup fit. Mobile / manufactured
          homes are excluded. A basement would bump rank; none of these
          Actives have one. Call the agent the same day before treating
          status as live.
        </Text>
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:             [
              <Link href="https://www.landwatch.com/fulton-county-arkansas-homes-for-sale/pid/425994606">
                743 The Day Rd, Ash Flat AR
              </Link>,
              "Cabin + 30/50-amp",
              "Sold 15 May 2026.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/22-Old-Bullen-Gap-Rd-Blue-Ridge-GA-30513/QVYQT_pid/">
                22 Old Bullen Gap, Blue Ridge GA
              </Link>,
              "$189.9k, two RV hookups + septic",
              "Vacant land. No house.",
            ],
            [
              <Link href="https://www.soldbyfarley.com/property/243934/">
                706 Topside Dr, Spencer TN
              </Link>,
              "$119k, dual 50-amp + septic",
              "Vacant. Still on the $100k land board / price-drop watch.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/1034-Gadsden-Way-Spencer-TN-38585/SC3CV_pid/">
                1034 Gadsden Way, Spencer TN
              </Link>,
              "Cabin + RV pad, 31.58 ac",
              "$299,900. Over the $250k cap.",
            ],
- new_string:             [
              <Link href="https://www.landwatch.com/fulton-county-arkansas-homes-for-sale/pid/425994606">
                743 The Day Rd, Ash Flat AR
              </Link>,
              "Cabin + 30/50-amp",
              "Sold 15 May 2026.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/1034-Gadsden-Way-Spencer-TN-38585/SC3CV_pid/">
                1034 Gadsden Way, Spencer TN
              </Link>,
              "Cabin + RV pad, 31.58 ac",
              "$299,900. Over the $250k cap.",
            ],
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:           rowTone={[
            "danger",
            "danger",
            "danger",
            "danger",
            "warning",
            "warning",
            "danger",
          ]}
- new_string:           rowTone={[
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
          ]}
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:         <H3>Call first</H3>
        <Text>
          Sims (Edwenna Rowland, 870-867-2215) to confirm 50-amp vs a 30-amp
          plug, and that the 2022 tiny home is not titled as a mobile home.
          Casper (Taylor Thornton, 307-267-3576) to confirm still Active.
        </Text>
- new_string:         <H3>Call first</H3>
        <Text>
          Vacant: Gainesville (Riley Collins, 417-712-1924) and Clarkson
          (Ashlie Pearce, 502-536-9036). House: Sims (Edwenna Rowland,
          870-867-2215) for 50-amp vs 30-amp and that the tiny home is not
          titled MH; Casper (Taylor Thornton, 307-267-3576) still Active.
        </Text>
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: - Vacant OK.
- new_string: - **Vacant with no house is a full option** (locked 7 Nov 2026), not a near-miss of the house hunt.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: Same locks as above, plus a **site-built house/cabin** and RV hookups. **Mobile / manufactured homes are out.** **Basement is a nice-to-have**, not a must. Vacant dual-pad lots stay on the $100k land board.
- new_string: **Second viable shape**, same lot locks, plus a **site-built house/cabin** and RV hookups. Cash **~$250k**. **Mobile / manufactured homes are out.** **Basement is a nice-to-have**, not a must. Vacant land is not dropped for lacking a house — it stays on the vacant board (preferred ~$100k; stretch vacant under ~$250k still counts).
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- old_string: - **Vacant OK** if electric + septic are in (building not required)
- Cash cap **~$100k**
- new_string: - **Vacant with no house is a full option** if electric + septic are in (building not required). Locked again 7 Nov 2026: do not treat vacant as a near-miss of the house hunt.
- Cash cap **~$100k** preferred for vacant; stretch vacant can sit under the **~$250k** house-option envelope
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- old_string: **House + RV option (15 Oct 2026):** cash **~$250k** if the lot already has a **site-built** house/cabin **and** RV hookups. **No mobile / manufactured homes.** **Basement is a nice-to-have** (7 Nov 2026), not a must. Board: `canvases/house-rv-250k.canvas.tsx`. 15 Oct pull after MH filter: Sims AR $79k tiny home (crawl, storm shelter); Casper WY $240k cottage (no basement); Harriman shop-bath $165k. Reagan Sticky Ridge dropped (mobile). Valley Head AL contingent (crawl).
- new_string: **House + RV option (15 Oct 2026):** cash **~$250k** if the lot already has a **site-built** house/cabin **and** RV hookups. **No mobile / manufactured homes.** **Basement is a nice-to-have** (7 Nov 2026), not a must. **Vacant land remains a co-equal option** (7 Nov). Combined board: `canvases/house-rv-250k.canvas.tsx`. 15 Oct house pull: Sims AR $79k tiny home (crawl, storm shelter); Casper WY $240k cottage (no basement); Harriman shop-bath $165k. Reagan Sticky Ridge dropped (mobile). Valley Head AL contingent (crawl). Vacant still: Gainesville MO, Clarkson KY, Lee Hollow TN; stretch Spencer TN and Bullen Gap GA.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- old_string: **House + RV option (locked 15 Oct 2026):** site-built house/cabin + RV hookups, cash **~$250k**. **Mobile / manufactured homes out** (Brooks, 15 Oct). **Basement is a plus, not a must** (Brooks, 7 Nov). Live pull: **Sims AR $79k** (2022 tiny home + RV, crawl, storm shelter); **Casper WY $240k** (cottage + multi-RV, no basement). Harriman $165k is shop-bath + dual 50-amp, not a house. Sticky Ridge Reagan dropped (mobile). Valley Head AL contingent (crawl). Canvas: `canvases/house-rv-250k.canvas.tsx`.
- new_string: **Two viable shapes (locked 7 Nov 2026):** (1) **vacant land, no house**, electric + septic in, cash **~$100k** preferred, stretch vacant under **~$250k** still counts; (2) **site-built house/cabin + RV hookups**, cash **~$250k**. **Mobile / manufactured homes out** (Brooks, 15 Oct). **Basement is a plus, not a must** (Brooks, 7 Nov). House pull: **Sims AR $79k** (tiny home + RV, crawl); **Casper WY $240k** (cottage + multi-RV, no basement). Harriman $165k is shop-bath, not a house. Vacant: Gainesville / Clarkson / Lee Hollow; stretch Spencer and Bullen Gap. Sticky Ridge dropped (mobile). Valley Head contingent (crawl). Canvas: `canvases/house-rv-250k.canvas.tsx`.

### Turn 96 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 97 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 98 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 99 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 100 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 101 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 102 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 103 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 104 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md has been updated.

### Turn 105 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md has been updated.

### Turn 106 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md has been updated.

### Turn 107 (Assistant)
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- offset: 200
- limit: 50
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:               "Cash",
              "~$100k. Do not spend emergency $35k or retirement.",
- new_string:               "Cash",
              "~$100k preferred. Vacant with no house is a full option, not a fallback.",

### Turn 108 (Function)
[tool_response]
... 199 lines not shown ...
   200|        <CardHeader trailing={<Pill tone="warning" size="sm">Contingent</Pill>}>
          Closest true house + full RV hookup is off Active
        </CardHeader>
        <CardBody>
          <Stack gap={8}>
            <Text>
              519 Carmichael Rd, Valley Head AL — $195k, 2 acres, 1940
              2BR/1BA house on crawl (no basement), full RV hookup (septic +
              water + electric), no HOA, Fort Payne ~15 min. Valley MLS went
              Contingent 1 Oct 2026. Watch for a bounce-back. Do not write an
   210|              offer on a contingent card.
            </Text>
          </Stack>
        </CardBody>
      </Card>

      <Stack gap={8}>
        <H2>Dropped this pull</H2>
        <Table
          headers={["Place", "Looked like", "Why it is out"]}
   220|          rowTone={[
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
          ]}
          rows={[
            [
              <Link href="https://www.compass.com/homedetails/1375-Sticky-Ridge-Rd-Reagan-TN-38368/T73KH_pid/">
   230|                1375 Sticky Ridge Rd, Reagan TN
              </Link>,
              "$77,777 dwelling + 50-amp RV site",
              "Mobile home. Out.",
            ],
            [
              <Link href="https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989">
                519 Carmichael Rd, Valley Head AL
              </Link>,
              "$195k house + full RV hookup",
   240|              "Contingent 1 Oct 2026 (Valley MLS).",
            ],
            [
              <Link href="https://www.swaffordrealtyandauction.com/listings/109-music-road/">
                109 Music Rd, Mountain View AR
              </Link>,
              "Cabin + 30-amp RV",
              "Off market as of 8 Oct. 30-amp was already a gap.",
            ],
            [
... 42 lines not shown ...

### Turn 109 (Function)
[tool_response]
Error: The string to replace was not found in the file (even after relaxing whitespace). Found a possible fuzzy match, did you mean:
          Live refresh 8 Oct 2026, afternoon ET. Cash ~$100k. Vacant is fine.
          Any US state except Alaska. Snow is optional. State income tax is
          allowed. Active only. Housing + rental offset, not the $152k
          business.
        </Text>
    30|      </Stack>

### Turn 110 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:           Live refresh 8 Oct 2026, afternoon ET. Cash ~$100k. Vacant is fine.
- new_string:           Live refresh 8 Oct 2026, afternoon ET. Cash ~$100k. Vacant with no
          house is a full option, not a fallback.

### Turn 111 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 112 (Assistant)
Vacant land with no house is a **full option** going forward, not a near-miss.

Two viable shapes, same other locks:

- **Vacant** — electric and septic already in. Prefer **~$100k**. Stretch vacant under **~$250k** still counts (Spencer, Bullen Gap).
- **Site-built house + RV** — **~$250k**, no mobiles, basement is a plus.

Spencer and Bullen Gap are back on the board as vacant, not in Dropped. Open [Land or house plus RV](C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx) beside the chat.

If you already saved the v3 Slack alert, add that vacant-with-utilities is a valid hit, not something to skip.

### Turn 113 (Human)
<timestamp>Tuesday, Nov 10, 2026, 11:58 AM (UTC-5)</timestamp>
<user_query>
refresh
</user_query>

### Turn 114 (Assistant)
I'll re-fetch live MLS/broker pages for the vacant and house-plus-RV boards, then update the watch files and canvases.
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\rv-casita-watch.md
- limit: 50
[tool_request: GetDynamicTools]
- namespace: cursor
- toolName: WebSearch
[tool_request: GetDynamicTools]
- namespace: cursor
- toolName: WebFetch
[tool_request: GetDynamicTools]
- namespace: cursor
- pattern: TodoWrite

### Turn 115 (Function)
[tool_response]
# Land with power + septic (~$100k)

Chat: land hunt (this thread). Refresh on demand: say **refresh**. Do not quote a prior session’s status without re-fetching primary MLS the same day.

Last live check: **8 Oct 2026, afternoon ET**.

## Locked filters

- **Active only.** Drop Sold, Pending, Contingent, Expired, Withdrawn.
    10|- Cash **~$100k**. Over-cap stays on the board only if it is the closest *use* match.
- **More than 1 acre** (1.00 acre fails).
- Electric **on the lot** (pole + meter or 50-amp). “At the road” is a gap.
- Septic **tank installed**. Perc / permit / “available” is a gap. A lagoon counts as installed wastewater but is not a conventional tank — flag it.
- Water can wait.
- **No HOA / POA.**
- ~30 min of a city or large town (Livingston-size towns are a soft pass until Brooks says no).
- Snow: **optional**. A 4–6 inch storm is a plus, not a must.
- Zoning musts: live in RV, guest RV pad, STR of a tiny house.
- **Vacant with no house is a full option** (locked 7 Nov 2026), not a near-miss of the house hunt.
    20|- **State tax:** allowed. 0% wage tax is a plus, not a must. **Alaska out** (Brooks lock). Florida and south Texas may return if the other musts fit.

Primary sources beat syndication.

## Watchlist (re-fetch these URLs)

| Address | MLS | Cap | Status this check | Primary URL |
| --- | --- | --- | --- | --- |
| 291 County Road 804, Gainesville MO | SMRMLS 60322873 | Under | Active $55k | https://www.compass.com/homedetails/291-County-Road-804-Gainesville-MO-65655/2DZT13_pid/ |
| 1330 River Rd, Clarkson KY | Metro Search 1720108 | Under | Active $40k | https://garrettsrealty.com/home/1330-river-rd-clarkson-ky-42726-68e90496 |
    30|| 737 Lee Hollow Rd, Indian Mound TN | RealTracs 3309049 | Under | Active $73k + ROFR (THFRE Active 8 Oct; CB updated 5 Oct) | https://www.thfre.com/property/3309049/ |
| 706 Topside Dr, Spencer TN | 243934 / RealTracs 3184193 | Over | Active $119k — **price-drop alert to Slack** if below $119k | https://www.soldbyfarley.com/property/243934/ |
| 16471 Hwy 20, Casper WY | 20263876 | Over | Active $240k | https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/ |
| 174 Turkey Town Rd, Hilham TN | KAARMLS 1333829 | — | **Expired 25 Sep 2026** (watch for relist) | https://www.compass.com/homedetails/174-Turkey-Town-Rd-Hilham-TN-38568/S3V8G_pid/ |

## New-listing scan queries

- Tennessee unrestricted land septic installed electric acreage under $100000 Active
- Missouri Kentucky Arkansas North Carolina land septic installed electric 2 acres under $100000 Active no HOA
- Florida land septic well electric 2 acres under $100000 Active no HOA
    40|- Casper OR Cheyenne WY land septic RV hookup under $250000 Active
- north Texas Amarillo Lubbock land septic installed under $100000

Skip: perc-only, electric-at-the-road-only, HOA/POA lake lots, 1.00 acre, Sold/Pending/Expired, Alaska.

## Do not revive

Keshena WI Legend Lake (POA); Neshkoro WI Sold; Glidden WI Closed; Clifton Morrison Creek Pending; Grover NC Cleveland County RV ban; Westfield NC 1.00 acre; LandHabit Pottawatomie Sold; Lakeland GA (utilities not in); Meadview AZ (confirm utilities before reopening); Jefferson SD Sold; Riverton WY 8 Mile Rd Sold; Thornton TX (over cap); **all Alaska**; 5924 Adako Rd Lenoir NC (RA-20 10-acre RV rule); 1126 Rector Corner Marshall NC Sold; 7 Asher Dr Hardy AR Closed; 11150 NW 78th Chiefland FL Sold; 234 Lower Standing Rock Dover TN ($245k over cap); Gepp AR Serenity Ct Pending; Kyles Ford TN (power at road, septic needed).

## House + RV option (~$250k, locked 15 Oct 2026)
    50|
**Second viable shape**, same lot locks, plus a **site-built house/cabin** and RV hookups. Cash **~$250k**. **Mobile / manufactured homes are out.** **Basement is a nice-to-have**, not a must. Vacant land is not dropped for lacking a house — it stays on the vacant board (preferred ~$100k; stretch vacant under ~$250k still counts).

| Address | MLS | Status this check | Primary URL |
| --- | --- | --- | --- |
| 660 Barber Rd, Sims AR | CARMLS 26035658 | Active $79k · 2022 tiny home (not MH) + RV hookup, amp TBD (11 Oct) | https://searcy.remaxarkansas.com/realestate/details/133959721/660-barber-road-sims-ar-71969 |
| 592 Morgan Co Hwy, Harriman TN | 1353824 | Active $165k · shop-bath + dual 50-amp (not a house) | https://www.thelandandlegacygroup.com/property-search/detail/145/1353824/592-morgan-co-hwy-harriman-tn-37748/ |
| 16471 Hwy 20, Casper WY | 20263876 | Active $240k · 1-bed + multi-RV (confirm; CB 22 Aug) | https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/ |
| 519 Carmichael Rd, Valley Head AL | 21927111 | **Contingent 1 Oct** · house + full RV | https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989 |

    60|## Price alerts (Slack `#b2houselistings`)

- **706 Topside Dr, Spencer TN 38585** — ping if asking price falls **below $119,000**. Baseline locked **8 Oct 2026**. MLS 243934 / RealTracs 3184193. Also ping Pending, Contingent, Sold, or Expired. Do not ping if it stays Active at $119k.

## After each refresh

Update this file’s **Last live check**, `intake.md`, `conversation.md`, and `canvases/land-utilities-100k.canvas.tsx`.


### Turn 116 (Function)
[tool_response]
# RV + casita live watch

Chat: **RV site plus cassita AND tiny house**. Refresh on demand: say **refresh**. Do not quote a prior session’s status without re-fetching primary MLS the same day.

Last live check: **21 Sep 2026, evening (ET)**.

## Locked filters

- **Active only.** Drop Sold, Pending, Contingent, Expired, Withdrawn, Off-market even if Zillow/HAR/Remax still say Active.
    10|- Cash first pass **~$200k**. Over-cap stays on the board only if it is the closest *use* match.
- **≥1 acre.** Sub-acre RV lots (even with 50-amp) are out.
- Existing casita / cabin / shop-with-bath preferred. Bare land is a gap.
- RV: water + **50-amp** + sewer **or permitted septic dump**. 30-amp is a gap, not a match.
- ~30 min of a town (size **flexible**).
- Climate: temperate four seasons; **~4–6 in snow/year** (annual total / a few light events, not weeks of pack). Hunt: **TN valleys, NC piedmont/west valleys, northern AR, northern GA**. Out: Gulf / south-central TX heat; Northeast snowbelt (~50 in+).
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

Skip: <1 acre, HOA campground lots as destination, Sold/Pending, Gulf/TX heat, NY snowbelt.

## Do not revive

Dayton TX Sold; George West expired; Clayton Pending; Happy TX off-market; Leakey Pending; Mountain City TN Sold; Bandera / Bastrop / Breckenridge TX (climate); Andover NY (~54 in snow); Prineville OR (high-desert); Eufaula OK (hot summers).

## After each refresh
    50|
... 2 lines not shown ...

### Turn 117 (Function)
[tool_response]
{"tool":"WebSearch","description":"Search web for real-time info on any topic; use for up-to-date facts not in training data, like current events or tech updates. Results include snippets and URLs.","inputSchema":{"type":"object","properties":{"search_term":{"type":"string","description":"The search term to look up on the web. Be specific and include relevant keywords for better results. For technical queries, include version numbers or dates if relevant."},"explanation":{"type":"string","description":"One sentence explanation as to why this tool is being used, and how it contributes to the goal."}},"required":["search_term"]}}

### Turn 118 (Function)
[tool_response]
{"tool":"WebFetch","description":"Fetch content from a specified URL and return its contents in a readable markdown format. Use this tool when you need to retrieve and analyze web content.","inputSchema":{"type":"object","properties":{"url":{"type":"string","description":"The URL to fetch. The content will be converted to a readable markdown format."},"requestSmartModeApproval":{"type":"boolean","description":"Set to true when immediately retrying the exact same fetch after Auto-review blocks it and you decide the user should approve it through the native approval card."},"smartModeBlockReason":{"type":"string","description":"Provide the exact block reason returned by Auto-review in the prior rejection. Required when requestSmartModeApproval is true so the approval card shows the original classifier reason without re-running the classifier."}},"required":["url"]}}

### Turn 119 (Function)
[tool_response]
{"mode":"search","pattern":"TodoWrite","matches":[{"namespace":"cursor","tool":"TodoWrite","description":"Use this tool to create and manage a structured task list for your current coding session."}]}

### Turn 120 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.compass.com/homedetails/291-County-Road-804-Gainesville-MO-65655/2DZT13_pid/"}
- mcpDetails: {"description":"Fetch Gainesville MO listing status and price"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://garrettsrealty.com/home/1330-river-rd-clarkson-ky-42726-68e90496"}
- mcpDetails: {"description":"Fetch Clarkson KY listing status and price"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.thfre.com/property/3309049/"}
- mcpDetails: {"description":"Fetch Lee Hollow TN listing status"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.soldbyfarley.com/property/243934/"}
- mcpDetails: {"description":"Fetch Spencer TN Topside price and status"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/"}
- mcpDetails: {"description":"Fetch Casper WY listing status and price"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.compass.com/homedetails/174-Turkey-Town-Rd-Hilham-TN-38568/S3V8G_pid/"}
- mcpDetails: {"description":"Fetch Hilham TN expired listing for relist"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://searcy.remaxarkansas.com/realestate/details/133959721/660-barber-road-sims-ar-71969"}
- mcpDetails: {"description":"Fetch Sims AR tiny home listing status"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.thelandandlegacygroup.com/property-search/detail/145/1353824/592-morgan-co-hwy-harriman-tn-37748/"}
- mcpDetails: {"description":"Fetch Harriman TN shop listing status"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989"}
- mcpDetails: {"description":"Fetch Valley Head AL listing status"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.compass.com/homedetails/22-Old-Bullen-Gap-Rd-Blue-Ridge-GA-30513/QVYQT_pid/"}
- mcpDetails: {"description":"Fetch Blue Ridge GA vacant RV land status"}

### Turn 121 (Function)
[tool_response]
Error fetching URL https://www.compass.com/homedetails/291-County-Road-804-Gainesville-MO-65655/2DZT13_pid/: Error fetching URL, status code: 406 Not Acceptable

### Turn 122 (Function)
[tool_response]
# Content from https://garrettsrealty.com/home/1330-river-rd-clarkson-ky-42726-68e90496

Page image: https://images.agentloft.com/mls-images/triangle/lou/1330-river-rd-clarkson-ky-42726-68e90496/20260611035322476736000000-o.jpg?width=800&s=550e8400-e29b-41d4-a716-446655440000&wv=v2

1330 River Rd, Clarkson, KY 42726 | MLS# 1720104 | Garretts Realty

 1 of 4 

# 1330 River Rd Clarkson, KY 42726 

 $38,000 

 ACTIVE 

Beds

Baths

0

Sqft

Acres 2.24 

Year

Days on Site 152 Days 

Property Type Land 

Sub Type Residential Land 

Date Listed Jun 10, 2026 

## Description of 1330 River Rd, Clarkson, KY 42726

 Listing details for 1330 River Rd, Clarkson, KY 42726 : Looking for the perfect spot to build, place a manufactured home, or invest? This 2.24± acre unrestricted lot offers endless possibilities! Conveniently located on a county-maintained road just off River Rd. next to Fields Lane, this property features water and electric available at the road, making it easy to start your plans. Enjoy the peaceful rural setting while being just minutes from multiple Nolin Lake boat ramps and the scenic Nolin River. Whether you're seeking a full-time residence, weekend getaway, or recreational property, this versatile tract provides the freedom to make it your own. Don't miss this opportunity to own land in a desirable area close to outdoor recreation and lake living! 

Listing Updated : 11-03-2026 at 9:09 AM EST 

## Property Details

Property Overview

Listing Price $38,000

MLS #ID 1720104 

Price $38,000 

Bedrooms

Bathrooms 0

Square Footage

Acres 2.24

Year

Days on Site 152 Days

Property Type Land

Property Sub Type Residential Land 

Price per Sq Ft $0 

Date Listed Jun 10, 2026

Location

Street Address 1330 River Rd

City Clarkson

State Kentucky

ZIP Code 42726

County Grayson

Neighborhood / Subdivision None

Driving Directions

From the Upton I-65 exit, head south on N Walnut St, turn right onto Grayson St, and continue 1.2 miles. Follow KY-224 W/Millerstown Rd for 8.1 miles, then turn left onto Hwy 479. In 318 feet, turn left onto River Rd. The property will be on the left.

Construction / Architecture

New Construction No

Price per Sq Ft $0 

Lot Features See Remarks

Lot Size (Sq Ft) 97,574.4

Lot Size (Acres) 2.24

Lot Dimensions 0

Interior Details

Fireplace No

Heating None

Cooling None

Exterior Details

Garage No

Fencing None

Water Source Other

Sewer None

Additional Features

Utilities Other

Taxes, HOA & Financing

HOA Fee Includes None

Source

 For more information on this listing contact us at 502-536-9036 

## Property History

Date Event Price

 8/7/2026 

Price Change

 $40,000 0% 

 8/7/2026 

Listing removed

 $40,000 -7% 

 6/10/2026 

Listed for sale

 $43,000 -4.4% 

 6/10/2026 

Listed for sale

 $45,000 

## Location of 1330 River Rd, Clarkson, KY 42726

### Streetview of 1330 River Rd, Clarkson, KY 42726

### Schools Near 1330 River Rd, Clarkson, KY 42726 

 For more information on this listing contact us at 502-536-9036 

 For more information on this listing contact us at 502-536-9036

### Turn 123 (Function)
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

106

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

### Turn 124 (Function)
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

### Turn 125 (Function)
[tool_response]
Error fetching URL https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/: Error fetching URL, status code: 406 Not Acceptable

### Turn 126 (Function)
[tool_response]
Error fetching URL https://www.compass.com/homedetails/174-Turkey-Town-Rd-Hilham-TN-38568/S3V8G_pid/: Error fetching URL, status code: 406 Not Acceptable

### Turn 127 (Function)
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

### Turn 128 (Function)
[tool_response]
Error fetching URL https://www.thelandandlegacygroup.com/property-search/detail/145/1353824/592-morgan-co-hwy-harriman-tn-37748/: Error fetching URL, status code: 504 Gateway Timeout

### Turn 129 (Function)
[tool_response]
# Content from https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989

Page image: https://content.mediastg.net/dyna_images/mls/10333/331941.jpgx?h=1000&d=2026-10-01T07:08:46.3530000

See All 23 Photos

# 519 Carmichael Road Valley Head, AL 35989

Single Family · 2 Beds · 1 Full Bath · 1,169 Sq. ft. | 2.00 Acres

$195,000 Contingent 

## 519 Carmichael Road Overview

Time on Site:
: 80 days
Visits:
: 146

Peaceful 2-Acre Property with RV Hookup, Workshop & Updated Home! This home offers 2 bedrooms plus a flexible bonus room usable as a third bedroom, office, or living space, along with 1 full bathroom. Thoughtfully updated with a new roof, HVAC, 30x30 carport, full 2 acres fenced and gated, 10x20 outbuilding and much more! The carport with an attached building great for hobbies, equipment, or workshop use. This property also offers a full RV hookup with septic, water, electric, and separate internet service—perfect for RV living, guests, or income potential. Plenty of room for animals, gardening, homesteading, or simply enjoying peaceful country living. Come camp in nature every day!

## 519 Carmichael Road Facts & Features

- Type Single Family
- Sq. ft. 1,169
- Price/Sq.ft.$167
- Lot 2.00 Acres

## Details

### General

#### Association/HOA

- Association: false

#### School Information

- Elementary School: Valley Head Elementary
- Middle Or Junior School: Valley Head
- High School: Valley Head High

#### Building Information

- New Construction: false
- Year Built: 1940

#### Location/Region

- Country: US
- County Or Parish: DEKALB
- Subdivision Name: Metes And Bounds

#### General Information

- Parcel Number: 1004190001037.000
- Property Sub Type: Single Family Residence
- Property Type: Residential

### Interior

#### Beds/Baths

- Bathrooms Full: 1
- Bedrooms: 2

#### General Information

- Appliances: Oven,Dishwasher,Microwave,Refrigerator,Dryer,Washer,Electric Water Heater
- Fireplace Features: None
- Fireplace: false
- Fireplaces Total: 0
- Foundation Details: See Remarks
- Levels: One
- Living Area: 1169
- Living Area Source: Realtor Measured
- Living Area Units: Square Feet
- Rooms Total: 8

### Exterior

#### Parking Information

- Parking Features: Carport,Detached Carport,Driveway-Gravel

#### Lot Information

- Lot Size Acres: 2
- Lot Size Area: 2
- Lot Size Square Feet: 87120
- Lot Size Units: Acres

#### Building Exterior/Construction

- Architectural Style: Ranch/1 Story
- Patio And Porch Features: Covered Porch
- Property Attached: false

#### General Information

- Carport Spaces: 2
- Exterior Features: Det. Bldg,Drive-Gravel
- Pool Private: false
- Sewer: Septic Tank

## 519 Carmichael Road Neighborhood

### Community

#### 35989 (VALLEY HEAD) Demographics

34 Median Age

67 Population Density (per sq. mile)

25% College Educated

$42,652 Estimated Median Income

1,109 Estimated Total Home Owners

282 Estimated Total Renters

80% / 20% Estimated Owner / Renter Divide

3 Estimated Average Household Size

Community data courtesy of LiveBy, Inc.

### Schools

#### High Schools

School data courtesy of LiveBy, Inc. School ratings are based on a scale of 1-5, with 5 being the highest rating and 1 being the lowest rating.

## 519 Carmichael Road Monthly Cost

### $986 Estimated Monthly Cost*

## 519 Carmichael Road Market Data

### Based on the last 30 days in this zip code

$390,604 Average List Price

$164 Average Price per Square Foot

3 Properties Sold

109 Average Days on Market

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
| 2/2/2025 Source: Valley MLS | Added to Database | February 02, 2025 | |

### Turn 130 (Function)
[tool_response]
Error fetching URL https://www.compass.com/homedetails/22-Old-Bullen-Gap-Rd-Blue-Ridge-GA-30513/QVYQT_pid/: Error fetching URL, status code: 406 Not Acceptable

### Turn 131 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"explanation":"Confirm Gainesville MO listing status after Compass 406.","search_term":"291 County Road 804 Gainesville MO 65655 MLS 60322873 Active 2026"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"explanation":"Confirm Casper WY cottage listing still Active.","search_term":"16471 Highway 20 Casper WY MLS 20263876 Active 2026"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"explanation":"Check Hilham TN for relist after expired.","search_term":"174 Turkey Town Rd Hilham TN 38568 MLS 1333829 2026"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"explanation":"Confirm Harriman TN shop listing status.","search_term":"592 Morgan Co Hwy Harriman TN 1353824 Active 2026"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"explanation":"Confirm Blue Ridge GA vacant RV land status.","search_term":"22 Old Bullen Gap Rd Blue Ridge GA Active 2026"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"explanation":"Verify Clarkson KY listing septic on site vs at-road and MLS number.","search_term":"1330 River Rd Clarkson KY 42726 septic electric MLS 1720108 OR 1720104"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"explanation":"Scan for new TN vacant land with septic and electric under $100k.","search_term":"Tennessee land for sale septic installed electric acreage under $100000 Active 2026 no HOA"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"explanation":"Scan for new house plus RV hookups under $250k site-built.","search_term":"cabin house RV hookup 50-amp septic acreage for sale under $250000 Active 2026 Tennessee Arkansas"}

### Turn 132 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [291 County Road 804, Gainesville, MO 65655 | MLS #60322873](https://www.compass.com/homedetails/291-County-Road-804-Gainesville-MO-65655/2DZT13_pid/)
2. [291 County Road 804, Gainesville, MO 65655 - MLS# 60322873 - Coldwell Banker](https://www.coldwellbanker.com/mo/gainesville/291-county-road-804/lid-P00800000HAZ8V6q7QHF8KqL0t3iEU4nT3BZdC5p)
3. [291  County Road 804 Gainesville, MO 65655 - MLS# 60322873](https://c-r-realty.com/real-estate-mls/291-County-Road-804-Gainesville-MO/lid-60322873/SOMO)
4. [291 County Road 804 | MLS #60322873 | RE/MAX Kansas-Missouri](https://jeffreykrantz.remax-midstates.com/realestate/details/76315080/291-county-road-804-gainesville-mo-65655)
5. [Gateway Real Estate - 291  County Road 804 , Gainesville, MO | MLS# 60322873](https://mygatewayhomes.com/mo-real-estate/gainesville/291-county-road-804-mls-60322873)

Synthesis:
291 County Road 804, Gainesville, MO 65655 is an active 3.33-acre land listing (MLS 60322873) priced at $55,000. It is wooded acreage with a pond, electric, septic, and a private well; a cleared pad is available for an RV, camper, or mobile home. [1][2]

Highlights:
<result id="1">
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

- Directions: From Gainesville take 5 North, Left on Old Highway 5, Right on County Road 804. Property on Right.
- Latitude: 36.608844

- Longitude: -92.438527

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

<result id="2">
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

November 8, 2026, 03:46 PM

MLS#

...

291 County Road 804

Ozarks Getaway with Pond and Utilities in PlaceWooded Ozarks Acreage with Pond, Utilities, and RV Setup Near Gainesville, Missouri. Located just 5 minutes from Gainesville, this 3.33-acre property offers the privacy, flexibility, and natural setting that buyers are searching for in the Missouri Ozarks. Mostly wooded with a peaceful pond and a blend of open and shaded ground, the property creates a quiet retreat while still providing convenient access to town and nearby recreation. A level, cleared pad is already in place and ready for an RV, camper, or mobile home, making this an ideal setup for a weekend getaway, full-time residence, hunting basecamp, or future homesite. Utilities are already established with electric, septic, and a private well that is less than two years old, saving a new owner significant time and expense. The land offers usable terrain with room to enjoy outdoor living, gardening, recreation, or additional improvements. The pond adds character and creates a relaxing atmosphere that is difficult to find in smaller acreage tracts. Located less than 20 minutes from Bull Shoals Lake, the property places you close to some of the best boating, fishing, and outdoor recreation in the Ozarks while still maintaining a secluded country feel. With no restrictions in place, you have the freedom to use the property the way that best fits your lifestyle and goals. Whether you are looking for a recreational property, RV getaway, investment opportunity, or future build site, this acreage offers a strong combination of utilities, privacy, location, and flexibility.</content>
</result>

<result id="3">
<title>291  County Road 804 Gainesville, MO 65655 - MLS# 60322873</title>
<url>https://c-r-realty.com/real-estate-mls/291-County-Road-804-Gainesville-MO/lid-60322873/SOMO</url>
<content>291 County Road 804 Gainesville, MO 65655 - MLS# 60322873

 417-859-5999 

# Details for Listing #60322873

 

 

 

View 12 Photos

$55,000 • Price Reduced

Status: Active

Type: Land

Square Foot: 

Lot Size/Acres: 3.33

County: Ozark</content>
</result>

<result id="4">
<title>291 County Road 804 | MLS #60322873 | RE/MAX Kansas-Missouri</title>
<url>https://jeffreykrantz.remax-midstates.com/realestate/details/76315080/291-county-road-804-gainesville-mo-65655</url>
<content>291 County Road 804 | MLS #60322873 | RE/MAX Kansas-Missouri

...

Listing provided courtesy of United Country-Cozort Realty, Inc. MLS# 60322873

$55,000

- 3.33 acres

291 County Road 804 Gainesville, MO 65655

Vacant Land

Active

...

Ozarks Getaway with Pond and Utilities in Place Wooded Ozarks Acreage with Pond, Utilities, and RV Setup Near Gainesville, Missouri. Located just 5 minutes from Gainesville, this 3.33-acre property offers the privacy, flexibility, and natural setting that buyers are searching for in the Missouri Ozarks. Mostly wooded with a peaceful pond and a blend of open and shaded ground, the property creates a quiet retreat while still providing convenient access to town and nearby recreation. A level, cleared pad is already in place and ready for an RV, camper, or mobile home, making this an ideal setup for a weekend getaway, full-time residence, hunting basecamp, or future homesite. Utilities are already established with electric, septic, and a private well that is less than two years old, saving a new owner significant time and expense. The land offers usable terrain with room to enjoy outdoor living, gardening, recreation, or additional improvements. The pond adds character and creates a relaxing atmosphere that is difficult to find in smaller acreage tracts. Located less than 20 minutes from Bull Shoals Lake, the property places you close to some of the best boating, fishing, and outdoor recreation in the Ozarks while still maintaining a secluded country feel. With no restrictions in place, you have the freedom to use the property the way that best fits your lifestyle and goals. Whether you are looking for a recreational property, RV getaway, investment opportunity, or future build site, this acreage offers a strong combination of utilities, privacy, location, and flexibility.

...

## History

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 9/9/2026 Source: Southern Missouri MLS | Price Reduction | $55,000 -8.3% | |
| 5/7/2026 Source: Southern Missouri MLS | Added to Database | May 07, 2026 | |</content>
</result>

<result id="5">
<title>Gateway Real Estate - 291  County Road 804 , Gainesville, MO | MLS# 60322873</title>
<url>https://mygatewayhomes.com/mo-real-estate/gainesville/291-county-road-804-mls-60322873</url>
<content>Gateway Real Estate - 291 County Road 804 , Gainesville, MO | MLS# 60322873

## Lot for Sale: 291 County Road 804, Gainesville, MO 65655 

$55,000

$55,000

 291 County Road 804, Gainesville, MO 65655 

Price:

$55,000 $5,000 - 09/09/2026

Type Lot/Land Lot Size 3.33 acres Taxes Paid $94

City Gainesville County Ozark Subdivision N/A

MLS 60322873 Status Active DOM 58 days

O ... Located just 5 minutes from Gainesville, this 3.33-acre property offers the privacy, flexibility, and natural setting that buyers are searching for in the Missouri Ozarks. Mostly wooded with a peaceful pond and a blend of open and shaded ground, the property creates a quiet retreat while still providing convenient access to town and nearby recreation. A level, cleared pad is already in place and ready for an RV, camper, or mobile home, making this an ideal setup for a weekend getaway, full-time residence, hunting basecamp, or future homesite. Utilities are already established with electric, septic, and a private well that is less than two years old, saving a new owner significant time and expense. The land offers usable terrain with room to enjoy outdoor living, gardening, recreation, or additional improvements. The pond adds character and creates a relaxing atmosphere that is difficult to find in smaller acreage tracts. Located less than 20 minutes from Bull Shoals Lake, the property places you close to some of the best boating, fishing, and outdoor recreation in the Ozarks while still maintaining a secluded country feel. With no restrictions in place, you have the freedom to use the property the way that best fits your lifestyle and goals. Whether you are looking for a recreational property, RV getaway, investment opportunity, or future build site, this acreage offers a strong combination of utilities, privacy, location, and flexibility.

...

## Price History of 291 County Road 804, Gainesville, MO

| Date | Name | Price | Difference |
| --- | --- | --- | --- |
| 09/09/2026 | Price Adjustment | $55,000 | 8.33% |
| 05/06/2026 | Listing Price | $60,000 | N/A |</content>
</result>
---


### Turn 133 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [16471 Highway 20, Casper, WY 82604 | MLS #20263876](https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/)
2. [16471 US HWY 20-26 Hwy, Casper, WY 82604 - MLS# 20263876 - Coldwell Banker](https://www.coldwellbanker.com/wy/casper/16471-us-hwy-2026-hwy/lid-P00800000HF9BTCsjuqpfRTIYYfKkCqcgzLrnLC7)
3. [16471 Us Hwy 20-26, Casper, WY 82604 | MLS 20263876 | Listing Information | Berkshire Hathaway HomeServices Preferred Real Estate Group | Berkshire Hathaway HomeServices Preferred Real Estate Group](https://global.bhhs.com/homes-for-sale/16471-Us-Hwy-20-26-Casper-WY-82604-436791482)
4. [16471 Us Highway 20 Hwy #26, Casper, WY 82604 | MLS #20263876 | Zillow](https://www.zillow.com/homedetails/16471-Us-Highway-20-Hwy-26-Casper-WY-82604/464318203_zpid/)
5. [16471 US 20 Hwy, Casper, WY 82604 | Homefinder.com®](https://homefinder.com/realestateandhomes-detail/16471-US-20-Hwy_Casper_WY_82604_M91694-87257)

Synthesis:
Yes. MLS 20263876 is an active listing for 16471 US Highway 20-26, Casper, WY 82604, priced at $240,000. It is a 1-bedroom single-family cottage on 40 acres, with septic, holding-tank water, RV hookups, a shooting range, gated entry, and garage/shed/workshop. [1][2]

Highlights:
<result id="1">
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

- Taxes: 298

...

Lot Information

- Lot Dimensions: 1742400
- # of Acres: 40.0

- Lot Size SQ FT Range: 15001 PLUS SQ FT
- Site Features: Mountain View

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

For completeness, we often displays two records for one sale: the MLS record and the public record.

...

## More information about 16471 Highway 20, Casper, WY 82604

16471 Highway 20 is a single family ho</content>
</result>

<result id="2">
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

<result id="3">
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

## Monthly payment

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

<result id="5">
<title>16471 US 20 Hwy, Casper, WY 82604 | Homefinder.com®</title>
<url>https://homefinder.com/realestateandhomes-detail/16471-US-20-Hwy_Casper_WY_82604_M91694-87257</url>
<content>16471 US 20 Hwy, Casper, WY 82604 | Homefinder.com®

1/20

Off Market

## Contact for Price

*Estimation is calculated based on tax assessment records, recent sale prices of comparable properties, and other factors.

- 1 bed
- 40 acre lot 40 acre lot

# 16471 US 20 Hwy, Casper, WY 82604

View on Map

- Property type

Single Family

 Interior 

Bedrooms

- Bedrooms: 1
- Primary Bedroom Level: Entry/Main

Bathrooms

- Total Bathrooms: 0

...

## Property history

- 2025 taxes

N/A
- Since 2025

0 sales 

### Price history

Today

| Jul 15, 2026 240 days after listed | Listing removed WyomingMLS | Not disclosed | - |
| --- | --- | --- | --- |
| Mar 10, 2026 | Price decreased WyomingMLS | $240,000-$20,000 | - |

2025

| Nov 17, 2025 | Listed WyomingMLS | $260,000 | - |
| --- | --- | --- | --- |</content>
</result>
---


### Turn 134 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [174 Turkey Town Rd, Hilham, TN 38568](https://www.compass.com/homedetails/174-Turkey-Town-Rd-Hilham-TN-38568/S3V8G_pid/)
2. [174 Turkey Town Rd, Hilham, TN 38568 | MLS #1333829 | Zillow](https://www.zillow.com/homedetails/174-Turkey-Town-Rd-Hilham-TN-38568/41966027_zpid/)
3. [174 TURKEYTOWN RD, HILHAM, TN 38568 | REMAX](https://www.remax.com/tn/hilham/home-details/174-turkeytown-rd-hilham-tn-38568/7350679920888011455/M00000582/1333829)
4. [174 Turkeytown Rd, Hilham, TN 38568 | MLS# 1333829 | Houzeo](https://www.houzeo.com/homes/174-turkeytown-rd-hilham-tn-38568/hzid_d8337ff3)
5. [174 Turkeytown Rd   Hilham, TN 38568](https://thetaylorhomegroup.com/listing-detail/1159123810/174-Turkeytown-Rd-Hilham-TN)

Synthesis:
MLS 1333829 for 174 Turkey Town Rd, Hilham, TN 38568 expired on September 25, 2026. It was listed March 23, 2026 at $79,900 and reduced to $76,000 on April 30, 2026. [1]

Highlights:
<result id="1">
<title>174 Turkey Town Rd, Hilham, TN 38568</title>
<url>https://www.compass.com/homedetails/174-Turkey-Town-Rd-Hilham-TN-38568/S3V8G_pid/</url>
<content>174 Turkey Town Rd, Hilham, TN 38568

Closed 5/24/22 Closed 5/24/22

View street view

Sold

Last Sold Price

$20,000

1 bath 936 sqft

# 174 Turkey Town Rd, Hilham, TN 38568

View listing location on map

resize 2.5 acres Lot Size

handyman 1980 Year Built

design_services $21/sq ft Price per sq ft

Listing closed: 05/24/2022 07:00 AM

$169,000

...

## Location

$114 per month

30 year fixed, 7.03% Interest

Principal and Interest

$107

$7

### Property Details

- MLS Type: Sale / Residential / VACANT / RESIDENTIAL
- County: Overton County

### Building Information

- Stories: 1
- Year Built: 1980
- Lot Size: 2.50 AC / 108,900 SF

## Property History for 174 Turkey Town Road

| Date | Event & Source | Price | Appreciation |
| --- | --- | --- | --- |
| Sep 25, 2026 | Expired KAARMLS #1333829 | — | — |
| Apr 30, 2026 | Price Change KAARMLS #1333829 | $76,000 | — |
| Mar 23, 2026 | Listed (Active) KAARMLS #1333829 | $79,900 | — |
| Mar 10, 2026 | Expired REALTRACS #2803619 | $79,900 | — |
| Mar 9, 2026 | Expired KAARMLS #1293181 | — | — |
| Mar 13, 2025 | Listed (Active) REALTRACS #2803619 | $79,900 | — |
| Mar 12, 2025 | Listed (Active) KAARMLS #1293181 | $79,900 | — |
| May 24, 2022 | Closed (Public Record) Public Record #1490839783 | $20,000 | -14.3% / yr |
| Jun 27, 2015 | Closed (Public Record) Public Record #551188229 | $58,000 | +1.7% / yr |
| Aug 18, 2009 | Closed (Public Record) Public Record #576237645 | $52,500 | +1.6% / yr |
| Jun 26, 2002 | Closed (Public Record) Public Record #576224978 | $47,000 | — |

| Date | Event & Source | Price |
| --- | --- | --- |
| 09/25/2026 | Expired KAARMLS #1333829 | — |
| 04/30/2026 | Price Change KAARMLS #1333829 | $76,000 |
| 03/23/2026 | Listed (Active) KAARMLS #1333829 | $79,900 |
| 03/10/2026 | Expired REALTRACS #2803619 | $79,900 |
| 03/09/2026 | Expired KAARMLS #1293181 | — |
| 03/13/2025 | Listed (Active) REALTRACS #2803619 | $79,900 |
| 03/12/2025 | Listed (Active) KAARMLS #1293181 | $79,900 |
| 05/24/2022 | Closed (Public Record) Public Record #1490839783 | $20,000-14.3% / yr |
| 06/27/2015 | Closed (Public Record) Public Record #551188229 | $58,000+1.7% / yr |
| 08/18/2009 | Closed (Public Record) Public Record #576237645 | $52,500+1.6% / yr |
| 06/26/2002 | Closed (Public Record) Public Record #576224978 | $47,000 |

For completeness, we often displays two records for one sale: the MLS record and the public record.

...

### Tax Record

#### 2025

$90 ($7 / month) 

#### Beds

0

#### Baths

1

#### Total Finished SqFt

936 SqFt

#### Above Grade Finished SqFt

936 SqFt

#### Unfinished Basement SqFt

936 SqFt

1

#### Lot Size

108,900 SqFt

Residential

1980

1988

OVERTON

041 00302

...

| 115 Maxwell Chapel Lane, Hilham, TN 38568 | $9,000 | – | – | 1,008 | 58,806 |
| 3228 Hilham Highway, Hilham, TN 38568 | – | – | – | – | 182,952 |</content>
</result>

<result id="2">
<title>174 Turkey Town Rd, Hilham, TN 38568 | MLS #1333829 | Zillow</title>
<url>https://www.zillow.com/homedetails/174-Turkey-Town-Rd-Hilham-TN-38568/41966027_zpid/</url>
<content>174 Turkey Town Rd, Hilham, TN 38568 | MLS #1333829 | Zillow

Lot/land

 See all 20 photos

$79,900

# 174 Turkey Town Rd, Hilham, TN 38568

-- beds 0 baths 2.5 Acres

Land

Built in ----

2.5 Acres Lot

$-- Zestimate ® 

$--/sqft

$-- HOA

## What's special

2.5 acres with improvements already in place! This property is ready for your plans with septic, power, and water already on the property, plus an existing 2-car garage 1369 sqft foundation already on site--saving you time and money when building. The land offers a nice setting with room for a home, shop, or getaway cabin. Whether you're looking to build now or invest in land with key utilities in place, this is a great opportunity. Located in a peaceful area while still being a short drive to Livingston, Dale Hollow Lake, and surrounding amenities.

14 days

on Zillow

|

87

views

|

4

saves

|

1. Loading

Contact an agent</content>
</result>

<result id="3">
<title>174 TURKEYTOWN RD, HILHAM, TN 38568 | REMAX</title>
<url>https://www.remax.com/tn/hilham/home-details/174-turkeytown-rd-hilham-tn-38568/7350679920888011455/M00000582/1333829</url>
<content>174 TURKEYTOWN RD, HILHAM, TN 38568 | REMAX

$76,000

# 174 TURKEYTOWN RD, HILHAM, TN 38568

2.50 acres

 zone

Listed by RE/MAX One, Shevy Mccarthy

Status: Active

## Property description for 174 Turkeytown Rd, Hilham, TN 38568

2.5 acres with improvements already in place! This property is ready for your plans with septic, power, and water already on the property, plus an existing 2-car garage 1369 sqft foundation already on site--saving you time and money when building. The land offers a nice setting with room for a home, shop, or getaway cabin. Whether you're looking to build now or invest in land with key utilities in place, this is a great opportunity. Located in a peaceful area while still being a short drive to Livingston, Dale Hollow Lake, and surrounding amenities.

### QUICK OVERVIEW

- 95 Days on website
- 2.5 acres lot

### BUILDING AND CONSTRUCTION

Property Sub Type

Land

Property Type

Land

### EXTERIOR AND LOT

Lot Features

- Rolling Slope
- Wooded
- Irregular Lot
- Steep Slope

Lot Size Acres

2.5

Lot Size Square Feet

108900

Lot Size Units

Acres

### AREA AND SCHOOLS

City

Hilham

County Or Parish

Overton County - 54

### FINANCIAL INFO

Tax Annual Amount

$89.60

Price per square foot and days on website are not provided values and are calculated by REMAX.

Listing Agent Shevy Mccarthy

Listing Office RE/MAX One, 9315207777

Updated Saturday, June 27, 2026 at 7:56:11 AM

Flood - Medium Risk - About 16% of buildings in this area have flood risk over the next 30 years.

Fire - Lower Risk - About 12 days in 2050 will have significant risk for fire spread, compared to 4 around 1990. Over 90% of buildings in this area have significant chance of wildfire.

Heat - Higher Risk - Around 1990, about 7 days per year reached above 94°F in this area. In 2050, about 44 days per year are projected to reach above 94°F.

...

### PROPERTY HISTORY FOR 174 TURKEYTOWN RD

06/27/2015

Zip Code 38568 offers a slower-paced environment.

...

$68,500

Listing by Freedom Realty Co. Inc.

MLS® #: 242676</content>
</result>

<result id="4">
<title>174 Turkeytown Rd, Hilham, TN 38568 | MLS# 1333829 | Houzeo</title>
<url>https://www.houzeo.com/homes/174-turkeytown-rd-hilham-tn-38568/hzid_d8337ff3</url>
<content>174 Turkeytown Rd, Hilham, TN 38568 | MLS# 1333829 | Houzeo

For Sale

Deal Alert? 

Street View

$76,000

- -- Bed
- -- Bath 
- 2.5 acres lot 

# 174 Turkeytown Rd, Hilham, TN 38568

## $76,000

Get Pre-Approved

- Land
- Built in -
- $-- HOA
- 2.5 acres lot
- $30,400/acre

## Description

2.5 acres with improvements already in place! This property is ready for your plans with septic, power, and water already on the property, plus an existing 2-car garage 1369 sqft foundation already on site--saving you time and money when building. The land offers a nice setting with room for a home, shop, or getaway cabin. Whether you're looking to build now or invest in land with key utilities in place, this is a great opportunity. Located in a peaceful area while still being a short drive to Livingston, Dale Hollow Lake, and surrounding amenities.

- Houzeo last checked: 36 Minutes ago
- Listing updated: April 30, 2026 at 12:47 pm
- Listing Provided by: Shevy McCarthy | Re/Max One (931) 520-7777
- Source: East Tennessee REALTORS® MLS-TN | MLS#: 1333829 

## Property Details

- #### Status

Active
- #### Type

Land
- #### No. of Stories

-
- #### County

Overton County 54
- #### City

Hilham
- #### Neighborhood

--
- #### Year Built

-
- #### HOA Fees

-
- #### Finished Area

- sqft
- #### Lot Size

2.5 acres lot
- #### Basement Area

- sqft
- #### MLS Name

East Tennessee REALTORS® MLS
- #### MLS Number

1333829
- #### MLS Status

Active
- #### Days on Market

76</content>
</result>

<result id="5">
<title>174 Turkeytown Rd   Hilham, TN 38568</title>
<url>https://thetaylorhomegroup.com/listing-detail/1159123810/174-Turkeytown-Rd-Hilham-TN</url>
<content>Homes for sale - 174 Turkeytown Rd, Hilham, TN 38568 – MLS#2803619 ...

# 174 Turkeytown Rd Hilham, TN 38568

Active

UPDATED:

$ 79,900

174 Turkeytown Rd Hilham, TN 38568

Save

Share Schedule a Tour

Home > --

TN > Hilham

REQUEST A TOUR If you would like to see this home without being there in person, select the "Virtual Tour" option and your agent will contact you to discuss available opportunities.

In-PersonVirtual Tour

Schedule a Tour

### Ryan Taylor

The Taylor Home Group

ryan@thetaylorhomegroup.com+1(615) 519-0855

Listed by Debra L. Dodd • No 1 Quality Realty

$ 79,900

Est. payment | -/mo

2.5 Acres Lot

---

Save

$ 79,900

Est. payment | -/mo

Save

2.5 Acres Lot

## Key Details

Property Type Vacant Land

Listing Status Active

Purchase Type For Sale

MLS Listing ID 2803619

HOA Y/N No

Annual Tax Amount $72

Lot Size 2.500 Acres

Acres 2.5

Property Description

2.50 -/+ ac located in a quaint country – rural location of ‘TN. Tract has an improved driveway making the access off of a paved county road easy with no problems. Approx 1.25 ac has been cleared for the building site. A well-constructed block home foundation (dimensions 8ft, 35 1/2 L., 39W) is in place along with an installed septic system, electric & water tap. Available at the road is telephone, cable & Fiber Optis available. NO RESTRICTIONS! Mtn views, approx 450' of paved co rd. frontage, level to a gentle roll terrain, wildlife and loads of beauty. Ideal property to place your dream home. Approx 10nminutes from Standing Stone ST Park & Livingston, TN. Buyer to do own due diligence & pertinent information. This property is in OVERTON CO, TN NOT CLAY CO. TN. The white shed – outbuilding will not remain.

## Location

State TN

County Overton County

Zoning Res

...

## Exterior

Utilities Available Water Available, Sewer Available</content>
</result>
---


### Turn 135 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [592 Morgan Co Hwy #Morgan County Highway, Harriman, TN 37748 | MLS# 1353824 | The Knox Fox Real Estate Group](https://theknoxfox.com/home/592-morgan-co-hwy-morgan-county-highway-harriman-tn-37748-c5622bfe)
2. [| 592 Morgan Co Hwy Unit Morgan County Highway, Harriman, 37748](https://www.innovatelistings.com/property/tnknox-20260824190342080801000000/)
3. [592 Morgan Co Hwy Morgan County Highway, Harriman Property Listing: MLS® #1353824](https://www.youngmarketinggroup.com/listing/1353824-592-morgan-co-hwy-morgan-county-highway-harriman-tn-37748/)
4. [592 Morgan Co Hwy Morgan County Highway, Harriman, TN 37748, MLS# 1353824 - tnknox](https://www.realty.com/land-listings/1072850191/592-Morgan-Co-Hwy-Morgan-County-Highway-Harriman-TN-37748)
5. [592 Morgan Co Hwy Harriman, TN 37748 | MLS 1353824](https://www.thelandandlegacygroup.com/property-search/detail/145/1353824/592-morgan-co-hwy-harriman-tn-37748/)

Synthesis:
MLS 1353824 at 592 Morgan Co Hwy, Harriman, TN 37748 is no longer active. It is pending sale at $160,000, with some listings showing “Pending—Continue to Show.” [1][2][3]

Highlights:
<result id="1">
<title>592 Morgan Co Hwy #Morgan County Highway, Harriman, TN 37748 | MLS# 1353824 | The Knox Fox Real Estate Group</title>
<url>https://theknoxfox.com/home/592-morgan-co-hwy-morgan-county-highway-harriman-tn-37748-c5622bfe</url>
<content>592 Morgan Co Hwy #Morgan County Highway, Harriman, TN 37748 | MLS# 1353824 | The Knox Fox Real Estate Group

 1 of 29 

# 592 Morgan Co Hwy #Morgan County Highway Harriman, TN 37748 

 $160,000 

Beds

Baths

0

Sqft

Acres 5.07 

Year

Days on Site 50 Days 

Property Type Land 

Sub Type

Date Listed Aug 31, 2026 

## Description of 592 Morgan Co Hwy #Morgan County Highway, Harriman, TN 37748

 Listing details for 592 Morgan Co Hwy #Morgan County Highway, Harriman, TN 37748 : 5.07 Acres | 20x28 Shop | RV Services | Extensive Improvements Bring your vision to this versatile 5.07-acre property offering a rare combination of acreage, infrastructure, utilities, and improvements already in place. Whether you're looking for a private homestead, recreational property, workshop, RV setup, or a place with room to expand, this property offers an impressive foundation for its next owner. A 20x28 shop, built in 2025, provides excellent workspace and storage. The shop features insulated automatic garage doors with keypad entry and openers installed in 2026. The shop has a full bathroom that has recently been completed and also includes laundry hookups. Several additional improvements underway or recently completed, including vinyl tile and tub surround/formwork, a wall separating the bathroom and laundry area, bathroom ventilation to the main garage area, and a wired smoke detector. 400-amp electrical service installed in 2021 Two 50-amp RV services installed in 2021 2-bedroom septic system with leach fields Septic macerating pump installed in 2021 PEX water line buried approximately 18" in 2021 Winter-ready buried water line servicing the RV 10x12 two-story shed built in 2022 New solar-powered Ghost automatic gate opener with keypad, installed in 2025 French drain installed beside the shop in 2026 Retaining wall along the shop Outlet installed for future mini-split Additional electrical work & inspection completed With its acreage, shop, RV infrastructure, utilities, gated access, and numerous improvements already completed, this property offers an excellent opportunity for a homestead, workshop, recreational retreat, or private getaway. RV is negotiable with a reasonable offer. The chickens are negotiable. 

Listing Updated : 11-03-2026 at 4:51 AM CST

...

## Property History

Date Event Price

 11/3/2026 

Pending sale

 $160,000 0% 

 10/22/2026 

Price Change

 $160,000 -3% 

 9/22/2026 

 $165,000 -5.7% 

 8/31/2026 

 $175,000</content>
</result>

<result id="2">
<title>| 592 Morgan Co Hwy Unit Morgan County Highway, Harriman, 37748</title>
<url>https://www.innovatelistings.com/property/tnknox-20260824190342080801000000/</url>
<content># 592 Morgan Co Hwy Unit Morgan County Highway, Harriman, TN 37748

: $160,000

 

## Show Photos

List Price

$160,000

Status

PENDING - CONTINUE TO SHOW

Days on Market

66

Price Change

▼ $5,000 1792705313

MLS#

1353824

Subtype

Land

Acres

5.07</content>
</result>

<result id="3">
<title>592 Morgan Co Hwy Morgan County Highway, Harriman Property Listing: MLS® #1353824</title>
<url>https://www.youngmarketinggroup.com/listing/1353824-592-morgan-co-hwy-morgan-county-highway-harriman-tn-37748/</url>
<content># 592 Morgan Co Hwy Morgan County Highway, Harriman, TN

 $160,000 

 5.07 

 Acres 

## About 592 Morgan Co Hwy Morgan County Highway

5.07 Acres | 20x28 Shop | RV Services | Extensive Improvements Bring your vision to this versatile 5.07-acre property offering a rare combination of acreage, infrastructure, utilities, and improvements already in place. Whether you're looking for a private homestead, recreational property, workshop, RV setup, or a place with room to expand, this property offers an impressive foundation for its next owner. A 20x28 shop, built in 2025, provides excellent workspace and storage. The shop features insulated automatic garage doors with keypad entry and openers installed in 2026. The shop has a full bathroom that has recently been completed and also includes laundry hookups. Several additional improvements underway or recently completed, including vinyl tile and tub surround/formwork, a wall separating the bathroom and laundry area, bathroom ventilation to the main garage area, and a wired smoke detector. 400-amp electrical service installed in 2021 Two 50-amp RV services installed in 2021 2-bedroom septic system with leach fields Septic macerating pump installed in 2021 PEX water line buried approximately 18" in 2021 Winter-ready buried water line servicing the RV 10x12 two-story shed built in 2022 New solar-powered Ghost automatic gate opener with keypad, installed in 2025 French drain installed beside the shop in 2026 Retaining wall along the shop Outlet installed for future mini-split Additional electrical work & inspection completed With its acreage, shop, RV infrastructure, utilities, gated access, and numerous improvements already completed, this property offers an excellent opportunity for a homestead, workshop, recreational retreat, or private getaway. RV is negotiable with a reasonable offer. The chickens are negotiable.

## Features of 592 Morgan Co Hwy Morgan County Highway 

| MLS® # | 1353824 |
| --- | --- |
| Price | $160,000 |
| Acres | 5.07 |
| Status | Pending |

...

| Address | 592 Morgan Co Hwy Morgan County Highway |

...

| Area | Morgan County - 35 |
| City | Harriman |
| County | Morgan County - 35 |</content>
</result>

<result id="4">
<title>592 Morgan Co Hwy Morgan County Highway, Harriman, TN 37748, MLS# 1353824 - tnknox</title>
<url>https://www.realty.com/land-listings/1072850191/592-Morgan-Co-Hwy-Morgan-County-Highway-Harriman-TN-37748</url>
<content>592 Morgan Co Hwy Morgan County Highway, Harriman, TN 37748, MLS# 1353824 - tnknox

 See all 26 photos StreetView 

 Active 

 

$160,000

# 592 Morgan CO Hwy Morgan County Highway, Harriman, TN 37748 

5.07 Acres | 20x28 Shop | RV Services | Extensive Improvements Bring your vision to this versatile 5.07-acre property offering a rare combination of acreage, infrastructure, utilities, and improvements already in place. Whether you're looking for a private homestead, recreational property, workshop, RV setup, or a place with room to expand, this property offers an impressive foundation for its next owner. A 20x28 shop, built in 2025, provides excellent workspace and storage. The shop features insulated automatic garage doors with keypad entry and openers installed in 2026. The shop has a full bathroom that has recently been completed and also includes laundry hookups. Several additional improvements underway or recently completed, including vinyl tile and tub surround/formwork, a wall separating the bathroom and laundry area, bathroom ventilation to the main garage area, and a wired smoke detector. 400-amp electrical service installed in 2021 Two 50-amp RV services installed in 2021 2-bedroom septic system with leach fields Septic macerating pump installed in 2021 PEX water line buried approximately 18" in 2021 Winter-ready buried water line servicing the RV 10x12 two-story shed built in 2022 New solar-powered Ghost automatic gate opener with keypad, installed in 2025 French drain installed beside the shop in 2026 Retaining wall along the shop Outlet installed for future mini-split Additional electrical work & inspection completed With its acreage, shop, RV infrastructure, utilities, gated access, and numerous improvements already completed, this property offers an excellent opportunity for a homestead, workshop, recreational retreat, or private getaway. RV is negotiable with a reasonable offer. The chickens are negotiable.

 Listing By: Anita Van Der Roest - Weichert, Realtors-The Webb Agency 

- MLS# 1353824
- Date Listed 08/31/2026 
- Days on Realty 54 Days 
- Bedrooms - 
- Bathrooms
- Lot Size 5.07 acres (220,849 sq. ft) 
- County Morgan County - 35

...

Sign on property.

...

## Property Change History

 22 Oct 2026 

 List Price decreased from $165,000 to $160,000 

 23 Sep 2026 

 List Price decreased from $175,000 to $165,000 

 16 Sep 2026 

 Property description updated with new details</content>
</result>

<result id="5">
<title>592 Morgan Co Hwy Harriman, TN 37748 | MLS 1353824</title>
<url>https://www.thelandandlegacygroup.com/property-search/detail/145/1353824/592-morgan-co-hwy-harriman-tn-37748/</url>
<content>592 Morgan Co Hwy Harriman, TN 37748 | MLS 1353824

 592 Morgan Co Hwy Harriman, TN 37748 

 

 

 

 

 

 For more information on this listing, contact us at: (865) 224-6189 (+18652246189) 

 Active 

 $165,000 -5.7% 

# 592 Morgan Co Hwy Harriman, TN 37748 

 Rural Property Type 

 5.07 Acres 

 Morgan County 

#### Listing Office

 Office Weichert, Realtors-The Webb Agency

 5.07 Acres | 20x28 Shop | RV Services | Extensive Improvements Bring your vision to this versatile 5.07-acre property offering a rare combination of acreage, infrastructure, utilities, and improvements already in place. Whether you're looking for a private homestead, recreational property, workshop, RV setup, or a place with room to expand, this property offers an impressive foundation for its next owner. A 20x28 shop, built in 2025, provides excellent workspace and storage. The shop features insulated automatic garage doors with keypad entry and openers installed in 2026. The shop has a full bathroom that has recently been completed and also includes laundry hookups. Several additional improvements underway or recently completed, including vinyl tile and tub surround/formwork, a wall separating the bathroom and laundry area, bathroom ventilation to the main garage area, and a wired smoke detector. 400-amp electrical service installed in 2021 Two 50-amp RV services installed in 2021 2-bedroom septic system with leach fields Septic macerating pump installed in 2021 PEX water line buried approximately 18" in 2021 Winter-ready buried water line servicing the RV 10x12 two-story shed built in 2022 New solar-powered Ghost automatic gate opener with keypad, installed in 2025 French drain installed beside the shop in 2026 Retaining wall along the shop Outlet installed for future mini-split Additional electrical work & inspection completed With its acreage, shop, RV infrastructure, utilities, gated access, and numerous improvements already completed, this property offers an excellent opportunity for a homestead, workshop, recreational retreat, or private getaway. RV is negotiable with a reasonable offer. The chickens are negotiable. 

 MLS # 1353824 Monthly HOA N/A On Site 46 Days Last Updated 9/22/2026

...

### Community Information 

 Address 592 Morgan Co Hwy, Harriman, TN 37748 Area Morgan County - 35 County Morgan City Harriman Zip Code 37748 Neighborhood Morgan County - 35 

### Property Features 

 Lot Size 220,849 Sq. Ft. / 5.07 Acres 

 Lot Features Private, Rolling, Wooded,

...

## Price Change History

| Date | Old Price | New Price | Percent Change |
| --- | --- | --- | --- |
| 9/22/2026 | $175,000 | $165,000 | -5.7% |</content>
</result>
---


### Turn 136 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [22 Old Bullen Gap Rd, Blue Ridge, GA 30513 | MLS #422394](https://www.compass.com/homedetails/22-Old-Bullen-Gap-Rd-Blue-Ridge-GA-30513/QVYQT_pid/)
2. [22 Old Bullen Gap Road, Blue Ridge, GA 30513 | MLS #422394 | Berkshire Hathaway HomeServices Georgia Properties](https://www.bhhsgeorgia.com/realestate/details/89556031/22-old-bullen-gap-road-blue-ridge-ga-30513)
3. [22 Old Bullen Gap Rd, Blue Ridge, GA 30513 | MLS #422394 | Zillow](https://www.zillow.com/homedetails/22-Old-Bullen-Gap-Rd-Blue-Ridge-GA-30513/228814020_zpid/)
4. [22 Old Bullen Gap Road, Blue Ridge, GA 30513, MLS# 422394 - ganebor](https://www.realty.com/land-listings/1055437589/22-Old-Bullen-Gap-Road-Blue-Ridge-GA-30513)
5. [22 Old Bullen Gap Road, Blue Ridge, GA 30513 - MLS# 422394 - Coldwell Banker](https://www.coldwellbanker.com/ga/blue-ridge/22-old-bullen-gap-rd/lid-P00800000H50grxD4MRHvKsmomWppFT3YH4FAzRi)

Synthesis:
Yes. 22 Old Bullen Gap Rd, Blue Ridge, GA 30513 is active in 2026, listed at $189,900 for 4.27 acres of land. It includes pasture land and two RV hookups with water, power, and septic. [1][2]

Highlights:
<result id="1">
<title>22 Old Bullen Gap Rd, Blue Ridge, GA 30513 | MLS #422394</title>
<url>https://www.compass.com/homedetails/22-Old-Bullen-Gap-Rd-Blue-Ridge-GA-30513/QVYQT_pid/</url>
<content>22 Old Bullen Gap Rd, Blue Ridge, GA 30513 | MLS #422394

22 Old Bullen Gap Road

Active

$189,900

185,957 Lot Size 4.27 Acres

# 22 Old Bullen Gap Rd, Blue Ridge, GA 30513

View listing location on map

home_work Land Property Type

resize 4.27 acres Lot Size

## Description

Great opportunity just minutes from downtown Blue Ridge! This 4+ acre property offers a versatile setup with approximately 3 acres of usable pasture land plus an additional 1.269 acre tract. The smaller tract already features two RV hookups with water, power, and septic in place, making it ideal for immediate use or rental potential. An easement is already established for easy access between the two tracts. Build your dream home or spec house while generating income from the RV sites. Convenient... Great opportunity just minutes from downtown Blue Ridge! This 4+ acre property offers a versatile setup with approximately 3 acres of usable pasture land plus an additional 1.269 acre tract. The smaller tract already features two RV hookups with water, power, and septic in place, making it ideal for immediate use or rental potential. An easement is already established for easy access between the two tracts. Build your dream home or spec house while generating income from the RV sites. Convenient location close to town, dining, shopping, and all that Blue Ridge has to offer.

275 days on Market

- Listed by: James Ellington 706.889.0324 jellington247@gmail.com • REMAX Town & Country - Ellijay

Last updated: 10/21/2026 07:35 PM • Source: Northeast Georgia Board of REALTORS, MLS#: 422394

...

### Summary

Location and General Information

- Coordinates: -84.3601763, 34.8543078
- Country: US

- County Or Parish: Fannin
- Directions: From Blue Ridge, take 515 towards Ellijay to a right onto Bullen Gap Road. Follow Bullen Gap to Old Bullen Gap Road on the left. As you turn in the property starts on the right (this is the lower 1.269 acres with RV hookups). Additional 3 acres is across the gravel road marked with a directional sign. SIP
- Latitude: 34.8543078
- Longitude: -84.3601763
- State Or Province: GA
- Parcel Number: 0053 59A, 0059 06301
- Zip Code: 30513
- Topography: Level,Sloping
- MLS Area Major: Ar 7 Gilmer

...

## More information about 22 Old Bullen Gap Road, Blue Ridge, GA 30513

22 Old Bullen Gap Road is a 4.27 ac of land for sale in Blue Ridge, GA 30513. This property was listed for sale on January 19, 2026 by REMAX Town & Country - Ellijay, it's currently listed at $189,900. It has been on the market for a total of 275 days and was last sold on October 10, 2019. This listing's school district is Fannin County School District. Nearby schools include Blue Ridge Elementary School, Fannin County Middle School and Fannin County High School. 22 Old Bullen Gap Road is a 0-bed, 0-bath 4.27 ac of land on a 185,957 sq. ft. / 4.27 acres lot.</content>
</result>

<result id="2">
<title>22 Old Bullen Gap Road, Blue Ridge, GA 30513 | MLS #422394 | Berkshire Hathaway HomeServices Georgia Properties</title>
<url>https://www.bhhsgeorgia.com/realestate/details/89556031/22-old-bullen-gap-road-blue-ridge-ga-30513</url>
<content>22 Old Bullen Gap Road, Blue Ridge, GA 30513 | MLS #422394 | Berkshire Hathaway HomeServices Georgia Properties

See All 29 Photos

# 22 Old Bullen Gap Road Blue Ridge, GA 30513

Vacant Land · 4.27 Acres

$189,900 Active 

- Berkshire Hathaway HomeServices Georgia Properties 
- Home Office
- Office 770-992-4100
- Client Ratings:

## 22 Old Bullen Gap Road Overview

Time on Site:
: 270 days
Visits:
: 33

Great opportunity just minutes from downtown Blue Ridge! This 4+ acre property offers a versatile setup with approximately 3 acres of usable pasture land plus an additional 1.269 acre tract. The smaller tract already features two RV hookups with water, power, and septic in place, making it ideal for immediate use or rental potential. An easement is already established for easy access between the two tracts. Build your dream home or spec house while generating income from the RV sites. Convenient location close to town, dining, shopping, and all that Blue Ridge has to offer.

## 22 Old Bullen Gap Road Facts & Features

- Type Vacant Land
- Lot 4.27 Acres

#### Association/HOA

- Association: No

#### Location/Region

- County Or Parish: Fannin
- MLS Area Major: Ar 7 Gilmer, Sub 1

...

$913,324 Average List Price

...

Calculations provided by Reliance Network

## 22 Old Bullen Gap Road History

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 6/22/2026 Source: Northeast Georgia MLS | Status Change | Active | |
| 6/7/2026 Source: Northeast Georgia MLS | Status Change | Pending | |
| 5/28/2026 Source: Northeast Georgia MLS | Status Change | Active | |
| 5/21/2026 Source: Northeast Georgia MLS | Status Change | Pending | |
| 1/19/2026 Source: Northeast Georgia MLS | Added to Database | January 19, 2026 | |</content>
</result>

<result id="3">
<title>22 Old Bullen Gap Rd, Blue Ridge, GA 30513 | MLS #422394 | Zillow</title>
<url>https://www.zillow.com/homedetails/22-Old-Bullen-Gap-Rd-Blue-Ridge-GA-30513/228814020_zpid/</url>
<content>22 Old Bullen Gap Rd, Blue Ridge, GA 30513 | MLS #422394 | Zillow

Active

 See all 29 photos

$189,900

# 22 Old Bullen Gap Rd, Blue Ridge, GA 30513

-- beds -- baths 4.27 Acres

Acreage

Built in ----

4.27 Acres Lot

$-- Zestimate ® 

$--/sqft

$-- HOA

## What's special

Great opportunity just minutes from downtown Blue Ridge! This 4+ acre property offers a versatile setup with approximately 3 acres of usable pasture land plus an additional 1.269 acre tract. The smaller tract already features two RV hookups with water, power, and septic in place, making it ideal for immediate use or rental potential. An easement is already established for easy access between the two tracts. Build your dream home or spec house while generating income from the RV sites. Convenient location close to town, dining, shopping, and all that Blue Ridge has to offer.

135 days

on Zillow

|

273

views

|

32

saves

|</content>
</result>

<result id="4">
<title>22 Old Bullen Gap Road, Blue Ridge, GA 30513, MLS# 422394 - ganebor</title>
<url>https://www.realty.com/land-listings/1055437589/22-Old-Bullen-Gap-Road-Blue-Ridge-GA-30513</url>
<content>22 Old Bullen Gap Road, Blue Ridge, GA 30513, MLS# 422394 - ganebor

 See all 29 photos StreetView 

 Active 

 

$189,900

# 22 Old Bullen Gap Road, Blue Ridge, GA 30513 

Great opportunity just minutes from downtown Blue Ridge! This 4+ acre property offers a versatile setup with approximately 3 acres of usable pasture land plus an additional 1.269 acre tract. The smaller tract already features two RV hookups with water, power, and septic in place, making it ideal for immediate use or rental potential. An easement is already established for easy access between the two tracts. Build your dream home or spec house while generating income from the RV sites. Convenient location close to town, dining, shopping, and all that Blue Ridge has to offer.

 Listing By: James Ellington - REMAX Town & Country - Ellijay 7065157653, mollym@remax.net 

- MLS# 422394
- Date Listed 01/19/2026 
- Days on Realty 258 Days 
- Bedrooms - 
- Bathrooms
- Lot Size 4.27 acres (185,958 sq. ft) 
- Sewer Septic Tank, See Remarks
- Property Type
- County Fannin 
- Water Private, Well, See Remarks 

## Exterior / Lot Features

- Exterior R V Hookup 
- Roof -
- Lot Size Acres 4.27 
- Lot Size SQFT 185,957.64 
- Lot Features Wooded, Pasture 

### Directions

From Blue Ridge, take 515 towards Ellijay to a right onto Bullen Gap Road. Follow Bullen Gap to Old Bullen Gap Road on the left. As you turn in the property starts on the right (this is the lower 1.269 acres with RV hookups). Additional 3 acres is across the gravel road marked with a directional sign. SIP

...

### Overview

 Almost all errands require a car. It is possible to get on a bus. Minimal bike infrastructure.

...

## Property Change History

 28 May 2026 

 Property Lot Features updated 

 Level, Sloped, Wooded, Pasture → Wooded, Pasture 

 20 Jan 2026 

 Agent added 29 new photos to the listing 

 0 → 29 photos

...

Distance

...

## What is 22 Old Bullen Gap Road? 

 22 Old Bullen Gap Road, Blue Ridge, GA 30513 in Blue Ridge, GA 30513 is a land listed at $189,900. Highlights include 4.27 acre lot. Realty.com has 29 photos, sales history, school insights, and mortgage tools for this listing. 

## How many photos are available for this home? 

 Realty.com has 29 photos of 22 Old Bullen Gap Road. 

## What’s the full address of this home? 

 The full address for this home is 22 Old Bullen Gap Road, Blue Ridge, GA 30513. 

## How long has this home been listed on Realty.com? 

 22 Old Bullen Gap Road has been listed on Realty.com since Mon January 19, 2026</content>
</result>

<result id="5">
<title>22 Old Bullen Gap Road, Blue Ridge, GA 30513 - MLS# 422394 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/ga/blue-ridge/22-old-bullen-gap-rd/lid-P00800000H50grxD4MRHvKsmomWppFT3YH4FAzRi</url>
<content>22 Old Bullen Gap Road, Blue Ridge, GA 30513 - MLS# 422394 - Coldwell Banker

See 29 photos

22 Old Bullen Gap Road, 

Blue Ridge, GA 30513

# $189,900

Bed

Bath

# -

Sq Ft

# 4.27

Acres (Lot)

Virtual Tour

Active

Listed by

James Ellington

Remax Town & Country - Ellijay

706-515-7653

Last updated:

October 14, 2026, 03:34 PM

MLS#

Source:

NEG

# About This Land

22 Old Bullen Gap Road

Great opportunity just minutes from downtown Blue Ridge! This 4+ acre property offers a versatile setup with approximately 3 acres of usable pasture land plus an additional 1.269 acre tract. The smaller tract already features two RV hookups with water, power, and septic in place, making it ideal for immediate use or rental potential. An easement is already established for easy access between the two tracts. Build your dream home or spec house while generating income from the RV sites. Convenient location close to town, dining, shopping, and all that Blue Ridge has to offer.

# Land Facts

Description/Design:

Land

Lot Size (Acres)

4.27

MLS #:

Last Updated:

October 14, 2026, 03:34 PM

Finances

Price:

$189,900

Source: NEG</content>
</result>
---


### Turn 137 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [1330 River Rd, Clarkson, KY 42726 - MLS# 1720108 - Coldwell Banker](https://www.coldwellbanker.com/ky/clarkson/1330-river-rd/lid-P00800000HCLyH6RbINpy4du4UvO9vSb3NI2QYQf)
2. [1330 River Rd, Clarkson, KY 42726 | MLS# 1720108 | bluegrassteam](https://bluegrassteam.com/property/94-1720108-1330-River-Rd-Clarkson-KY-42726/)
3. [1330 River Rd, Clarkson, KY 42726 | MLS# 1720104 | Redfin](https://www.redfin.com/KY/Clarkson/1330-River-Rd-42726/home/97366924)
4. [1330 River Rd, Clarkson, KY 42726 | MLS# 1720104 | Garretts Realty](https://garrettsrealty.com/home/1330-river-rd-clarkson-ky-42726-68e90496)
5. [1330 River Rd, Clarkson, KY 42726 | MLS #1720108 | Semonin Realtors](https://www.semonin.com/realestate/details/77188090/1330-river-road-clarkson-ky-42726)

Synthesis:
MLS 1720108 is the 1.33-acre lot at 1330 River Rd, listed at $40,000, with established water, electric, and septic utilities. [1][2] MLS 1720104 is the adjacent 2.24-acre lot, listed at $38,000, with water and electric available at the road but no septic indicated. [3][4]

Highlights:
<result id="1">
<title>1330 River Rd, Clarkson, KY 42726 - MLS# 1720108 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/ky/clarkson/1330-river-rd/lid-P00800000HCLyH6RbINpy4du4UvO9vSb3NI2QYQf</url>
<content>1330 River Rd, Clarkson, KY 42726 - MLS# 1720108 - Coldwell Banker

See 5 photos

1330 River Rd, 

Clarkson, KY 42726

# $40,000

Bed

Bath

# -

Sq Ft

# 1.33

Acres (Lot)

# Land

Active

Listed by

Ashlie Pearce

Realty Advanced

502-690-6697

Last updated:

October 30, 2026, 04:42 PM

MLS#

1720108

Source:

KY MSMLS

# About This Land

1330 River Rd

This beautiful 1.33-acre property featuring a small pond, mature trees, and established water, electric, and septic utilities, this lot is ready for your dream home, weekend retreat, or investment opportunity. Enjoy the peaceful setting while being just minutes from the Nolin River, Nolin Lake boat ramps, and all the outdoor recreation the area has to offer. With an existing homesite and utilities already in place, this property provides a rare opportunity to start building right away. Even better, it's located directly beside an additional 2.24-acre lot also available for purchase, offering the potential to expand your acreage and create the perfect homestead or getaway. No Restrictions.

# Land Facts

Description/Design:

Land

Lot Size (Acres)

1.33

MLS #:

1720108

Last Updated:

October 30, 2026, 04:42 PM

Added:

4 month(s) ago

Price:

$40,000</content>
</result>

<result id="2">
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

...

Price$40,000 MLS# 1720108 List Date 06/11/2026 Property Type Land Phone(859) 494-5521</content>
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

Redfin checked: a minute ago

119 days on Redfin • 39 views • 2 favorites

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

2012 $177

...

Lot size

3.57 Acres

...

Year built

Style

Mobile/Manufactured Home

County

Grayson County

APN

H WILLIS-005</content>
</result>

<result id="4">
<title>1330 River Rd, Clarkson, KY 42726 | MLS# 1720104 | Garretts Realty</title>
<url>https://garrettsrealty.com/home/1330-river-rd-clarkson-ky-42726-68e90496</url>
<content>1330 River Rd, Clarkson, KY 42726 | MLS# 1720104 | Garretts Realty

 1 of 4 

# 1330 River Rd Clarkson, KY 42726 

 $38,000 

 ACTIVE 

Beds

Baths

0

Sqft

Acres 2.24 

Year

Days on Site 151 Days 

Property Type Land 

Sub Type Residential Land 

Date Listed Jun 10, 2026 

## Description of 1330 River Rd, Clarkson, KY 42726

 Listing details for 1330 River Rd, Clarkson, KY 42726 : Looking for the perfect spot to build, place a manufactured home, or invest? This 2.24± acre unrestricted lot offers endless possibilities! Conveniently located on a county-maintained road just off River Rd. next to Fields Lane, this property features water and electric available at the road, making it easy to start your plans. Enjoy the peaceful rural setting while being just minutes from multiple Nolin Lake boat ramps and the scenic Nolin River. Whether you're seeking a full-time residence, weekend getaway, or recreational property, this versatile tract provides the freedom to make it your own. Don't miss this opportunity to own land in a desirable area close to outdoor recreation and lake living! 

Listing Updated : 11-03-2026 at 9:09 AM EST 

## Property Details

Property Overview

Listing Price $38,000

MLS #ID 1720104 

Price $38,000 

Bedrooms

Bathrooms 0

Square Footage

Acres 2.24

Year

Days on Site 151 Days

Property Type Land

Property Sub Type Residential Land 

Price per Sq Ft $0 

Date Listed Jun 10, 2026

Location

Street Address 1330 River Rd

City Clarkson

State Kentucky

ZIP Code 42726

County Grayson

Neighborhood / Subdivision None

Driving Directions

From the Upton I-65 exit, head south on N Walnut St, turn right onto Grayson St, and continue 1.2 miles. Follow KY-224 W/Millerstown Rd for 8.1 miles, then turn left onto Hwy 479. In 318 feet, turn left onto River Rd. The property will be on the left.

Construction / Architecture

New Construction No

Price per Sq Ft $0 

Lot Features See Remarks

Lot Size (Sq Ft) 97,574.4

Lot Size (Acres) 2.24

Lot Dimensions 0

Interior Details

Fireplace No

Heating None

Cooling None

Exterior Details

Garage No

Fencing None

Water Source Other

Sewer None

Additional Features

Utilities Other

Taxes, HOA & Financing

HOA Fee Includes None</content>
</result>

<result id="5">
<title>1330 River Rd, Clarkson, KY 42726 | MLS #1720108 | Semonin Realtors</title>
<url>https://www.semonin.com/realestate/details/77188090/1330-river-road-clarkson-ky-42726</url>
<content># 1330 River Rd Clarkson, KY 42726

Vacant Land · 1.33 Acres

$40,000 Active 

## 1330 River Rd Overview

Time on Site:
: 145 days
Visits:
: 197

This beautiful 1.33-acre property featuring a small pond, mature trees, and established water, electric, and septic utilities, this lot is ready for your dream home, weekend retreat, or investment opportunity. Enjoy the peaceful setting while being just minutes from the Nolin River, Nolin Lake boat ramps, and all the outdoor recreation the area has to offer. With an existing homesite and utilities already in place, this property provides a rare opportunity to start building right away. Even better, it's located directly beside an additional 2.24-acre lot also available for purchase, offering the potential to expand your acreage and create the perfect homestead or getaway. No Restrictions.

## 1330 River Rd Facts & Features

- Type Vacant Land
- Lot 1.33 Acres

...

#### General Information

- Parcel Number: H WILLIS-005
- Property Sub Type: Residential Land
- Property Type: Land

...

#### Beds/Baths

- Bathrooms Total: 0

### Exterior

#### Lot Information

- Lot Features: Add Land Available
- Lot Size Acres: 1.33
- Lot Size Area: 1.33
- Lot Size Dimensions: 0
- Lot Size Square Feet: 57934.8
- Lot Size Units: Acres
- Water Source: Public

#### General Information

- Utilities: Electricity Connected

...

## 1330 River Rd History

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 8/7/2026 Source: Louisville MLS | Price Reduction | $40,000 -11.1% | |
| 8/7/2026 Source: Louisville MLS | Price Reduction | $38,000 -11.6% | |
| 6/10/2026 Source: Louisville MLS | Added to Database | June 10, 2026 | |
| 6/10/2026 Source: Louisville MLS | Added to Database | June 10, 2026 | |</content>
</result>
---


### Turn 138 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [5 Peachers Lane, Indian Mound, TN 37079 - MLS# 3281029 - Coldwell Banker](https://www.coldwellbanker.com/tn/indian-mound/5-peachers-ln/lid-P00800000HE8uksUQncL62wetH1huOIcZHn4XCaK)
2. [147 Sunset Hills Dr, New Tazewell, TN, 37825 | .7 acre Mobile Home Lot | All Utilities Present | Owner will finance | Intrist Properties](https://www.intristproperties.com/property/7-acre-mobile-home-lot-in-new-tazewell-tn-all-utilities-present-owner-will-finance/)
3. [Unrestricted half acre in Bulls Gap, TN (Greene County) | Septic and Water in Place | No HOA | Owner Financing | Intrist Properties](https://www.intristproperties.com/property/unrestricted-half-acre-in-bulls-gap-tn-greene-county-septic-and-water-in-place-no-hoa-owner-financing/)
4. [195 Crisp Lane, Decatur, TN 37322 | MLS: 20252981 | LandWatch](https://www.landwatch.com/meigs-county-tennessee-homesite-for-sale/pid/423445933)
5. [0 Bright Hope Road, Greeneville, TN 37743 - MLS# 9998924 - Coldwell Banker](https://www.coldwellbanker.com/tn/greeneville/0-bright-hope-rd/lid-P00800000HEyE11ht2V50rnGC74EDDmlgsudeX7a)

Synthesis:
Best match: 5 Peachers Lane, Indian Mound, TN — active, 5.37 acres, $80,000, approved septic permit, electric, and no HOA. [1]

Other active matches with installed septic and electric, no HOA: 147 Sunset Hills Dr, New Tazewell — 0.7 acre, $44,900 [2]; 200 Dogwood Circle, Bulls Gap — 0.5 acre, $29,000 [3]; and 195 Crisp Lane, Decatur — 1.07 acres, $49,500 [4].

Highlights:
<result id="1">
<title>5 Peachers Lane, Indian Mound, TN 37079 - MLS# 3281029 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/tn/indian-mound/5-peachers-ln/lid-P00800000HE8uksUQncL62wetH1huOIcZHn4XCaK</url>
<content>5 Peachers Lane, Indian Mound, TN 37079 - MLS# 3281029 - Coldwell Banker

See 10 photos

5 Peachers Lane, 

Indian Mound, TN 37079

# $80,000

Bed

Bath

# -

Sq Ft

# 5.37

Acres (Lot)

# Land

Active

Listed by

Teresa M. Howell

Spotlight Properties, LLC.

931-232-7222

Last updated:

October 31, 2026, 07:50 PM

MLS#

Source:

NASHVILLE

# About This Land

5 Peachers Lane

*BACK ON MARKET-NO FAULT OF SELLER=>This 5.37 acre tract offers an excellent homesite location with cleared and wooded acreage. Approved septic permit for a 3BR home. Restrictions will apply and be added to the deed although there is no zoning and no HOA! New survey on file yet property tax has yet to be set. You have electric -public water and fiber optic internet available along the 272 Ft county road frontage. Added feature on LOT 5 is an old water well from a previous site, yet no warranties to the well. Location is a plus being minutes off of major highway and minutes from Montgomery County line being an easy commute for FT/Clarksville .Find an easy drive for Barkley Lake and launching, as well.

# Land Facts

Description/Design:

Land

Lot Size (Acres)

5.37

MLS #:

Last Updated:

October 31, 2026, 07:50 PM

Added:

3 month(s) ago

Price:

$80,000</content>
</result>

<result id="2">
<title>147 Sunset Hills Dr, New Tazewell, TN, 37825 | .7 acre Mobile Home Lot | All Utilities Present | Owner will finance | Intrist Properties</title>
<url>https://www.intristproperties.com/property/7-acre-mobile-home-lot-in-new-tazewell-tn-all-utilities-present-owner-will-finance/</url>
<content>147 Sunset Hills Dr, New Tazewell, TN, 37825 | .7 acre Mobile Home Lot | All Utilities Present | Owner will finance | Intrist Properties

 Call Us! (423) 769-7308 

# 147 Sunset Hills Dr, New Tazewell, TN, 37825 | .7 acre Mobile Home Lot | All Utilities Present | Owner will finance For Sale 

- $44,900

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

# 0.7-Acre Unrestricted Mobile Home Lot in New Tazewell, Tennessee 

 Water, electric, and an existing septic system are already in place, giving you a major head start on your next homesite. 

 Size Approx. 0.7 Acre 

 Location New Tazewell, TN 

 Access Country Setting 

 Utilities Water, Electric & Septic 

## Property Overview

 If you’re looking for land for sale in New Tazewell, Tennessee with the expensive infrastructure already in place, this approximately 0.7-acre property deserves a look. The lot has water, electric, and an existing septic system, helping eliminate several of the biggest hurdles that come with developing vacant land. 

 The septic system also has a recent inspection letter from TDEC. With no HOA and no restrictions, this vacant land in Claiborne County, Tennessee offers excellent flexibility as a potential buildable lot, mobile home site, or long-term investment. Owner financed land is also available for qualified buyers. 

## Features & Highlights

 0.7-Acre Homesite Enough room for a home while remaining manageable and affordable. 

 Existing Septic Septic system already installed with a recent TDEC inspection letter. 

 Water Available Water infrastructure is already available at the property. 

 Electric Available Electric service is available, reducing upfront development work. 

 No Restrictions Greater flexibility in how you use and improve the property. 

 No HOA No homeowners association to deal with.

...

This property could work well for a mobile home, permanent residence, country getaway, or investment property. The unrestricted nature of the land gives you flexibility while the quiet New Tazewell setting provides the space and privacy many buyers are looking for. 

## Owner Financing Available

 Own this property without going through a traditional land lender. 

 20% down 675 minimum credit score Financing available for up to 10 years 

## Property Details

APN: 

County: Claiborne County, Tennessee

Google Maps Link: 

Address: New Tazewell, TN

Directions: 

 Contact us to schedule a visit or learn more. 

Price:
: $44,900
Address:
: 147 Sunset Hills Dr New Tazewell, TN 37825

Terms:
: For Sale
Property Type:
: Land</content>
</result>

<result id="3">
<title>Unrestricted half acre in Bulls Gap, TN (Greene County) | Septic and Water in Place | No HOA | Owner Financing | Intrist Properties</title>
<url>https://www.intristproperties.com/property/unrestricted-half-acre-in-bulls-gap-tn-greene-county-septic-and-water-in-place-no-hoa-owner-financing/</url>
<content>Unrestricted half acre in Bulls Gap, TN (Greene County) | Septic and Water in Place | No HOA | Owner Financing | Intrist Properties

 Call Us! (423) 769-7308 

# Unrestricted half acre in Bulls Gap, TN (Greene County) | Septic and Water in Place | No HOA | Owner Financing For Sale 

- $29,000

 

 

 

 

 

 

 

 

# Cleared 0.5 Acre Lot in Bulls Gap, TN

Mobile homes allowed, paved road access, utilities available, no HOA, and no restrictions.

 Size 0.5 Acres 

 Location Bulls Gap, TN 

 Access Paved Road 

 Utilities Electric, Water, Septic 

 Price $29,000 Cash 

## Property Overview

This 0.5 acre land for sale in Bulls Gap, Tennessee offers a clean, practical setup for buyers looking for an affordable homesite or investment property. Located at 200 Dogwood Circle, this cleared lot sits in a quiet little area with paved road access and key utilities available.

As vacant land in Greene County, Tennessee, this buildable lot gives you flexibility without the headache of HOA rules or added restrictions. Whether you are looking for owner financed land, a mobile home site, or a simple long-term land investment, this property is easy to understand and easy to use.

## Features & Highlights

Cleared 0.5 acre lot

Paved road access

Electric available

Water available

Septic available

Mobile homes allowed

No restrictions

No HOA

## Why You’ll Love It

This property is a strong fit for a mobile home, future residence, weekend getaway, or affordable land hold. With utilities available, paved access, and no HOA, it offers a simpler path to ownership than many rural lots.

The cleared layout makes the property easier to walk, plan, and maintain, while the quiet setting gives you room to enjoy the area without feeling crowded.

## Owner Financing Available

Owner financing available with:

- 20% down
- 675 credit score minimum
- Financing up to 10 years

## Property Details

APN: 059-021.00

County: Greene County, TN

Google Maps Link: View on Google Maps

Address: 200 Dogwood Circle, Bulls Gap, TN

Directions: Use GPS coordinates or Google Maps link for directions.

Contact us to schedule a visit or learn more.

Price:
: $29,000
Address:
: 200 Dogwood Circle Bulls Gap, TN 37711
Lot Size:
: 0.5 acres

Terms:
: For Sale
Property Type:
: Land</content>
</result>

<result id="4">
<title>195 Crisp Lane, Decatur, TN 37322 | MLS: 20252981 | LandWatch</title>
<url>https://www.landwatch.com/meigs-county-tennessee-homesite-for-sale/pid/423445933</url>
<content>195 Crisp Lane, Decatur, TN 37322 | MLS: 20252981 | LandWatch

Available

$49,500

# 195 Crisp Lane , Decatur, TN 37322(Meigs County)

Size: 1.07 Acres Type: Homesite

## LAND - Decatur, TN

Buildable lot.. No Manufactured home .. no campers.. no single wides... has Well, Electricity and Septic!!!Don't miss this rare opportunity to own a level 1-acre lot very close to Cottonport Bridge and Boat dock and Cottonport Marina. Seasonal Water View when the leaves are down. This property is ready for your dream home or weekend getaway with a septic tank already in place, newer septic lines, a well, and an electrical pole on site. City water is available. Room to park an RV or Boat. Room for a garden. Conveniently bordering two roads, it offers easy access and flexible building options. You'll enjoy quick access to fishing, boating, and camping. Ideally located 20 minutes to Cleveland, and even closer to Dayton and Athens. Spectrum or Twin Lakes internet available. Call before this level lot gets away.</content>
</result>

<result id="5">
<title>0 Bright Hope Road, Greeneville, TN 37743 - MLS# 9998924 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/tn/greeneville/0-bright-hope-rd/lid-P00800000HEyE11ht2V50rnGC74EDDmlgsudeX7a</url>
<content>0 Bright Hope Road, Greeneville, TN 37743 - MLS# 9998924 - Coldwell Banker

0 Bright Hope Road, 

Greeneville, TN 37743

#### $67,000

Bed

Bath

# -

Sq Ft

# 2.74

Acres (Lot)

# Land

Sold

Listed by

Donald Buckles

Bought with KW Johnson City

Kw Johnson City

423-433-6500

MLS#

9998924

TNVA MLS

# About This Land

0 Bright Hope Road

Room to breathe, beautiful countryside views, and a place to make your own--discover the possibilities on this 2.74-acre property in scenic East Tennessee! Ideally positioned at Highway 321/Newport Highway and Bright Hope Road, this corner parcel combines rural charm with convenient access to Greeneville and Newport. The mostly wooded property rises from a grassy area along the roadway to a more private, elevated clearing near a potential homesite--an inviting vantage point to take in the beautiful surrounding countryside and East Tennessee sunsets. Imagine morning coffee on your future porch, the colors of changing seasons, and evenings spent watching the sun settle over the landscape. With woods adding natural character and a sense of seclusion, it's a setting that invites you to slow down and feel at home. Several important first steps are already in place: a roughed-in driveway, public water and electricity extended to the cleared area near the potential homesite, and TDEC approval for a three-bedroom septic system. These improvements provide a valuable head start as you plan your future home. Zoned A-1 with no HOA, the property also allows a manufactured home, subject to recorded deed restrictions. Located approximately 8.3 miles from downtown Greeneville, you can enjoy the appeal of country living while keeping shopping, dining, medical services, and everyday conveniences within easy reach. Highway 321 also offers a scenic connection toward Newport and the Great Smoky Mountains region, putting even more of East Tennessee's beauty within reach. Whether you envision a full-time residence, retirement home, or personal countryside retreat, this property brings together acreage, an elevated setting, utility access, and room to create your own next chapter. Come explore the setting, take in the surroundings, and imagine the possibilities! All information is deemed reliable but not guaranteed. Buyers and buyers' agents should verify all information, restrictions, utilities, septic approval, and intended uses.

# Land Facts

Description/Design:

Land

Lot Size (Acres)

2.74

MLS #:

9998924

Sold:

October 22, 2026

Price:

$69,900</content>
</result>
---


### Turn 139 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [992 Keel Hollow Rd, Erin, TN 37061 - MLS# 3322747 - Coldwell Banker](https://www.coldwellbanker.com/tn/erin/992-keel-hollow-rd/lid-P00800000HFh6EBpOmkDR9IeINghCOpzjG00c3q1)
2. [8907 Hwy 218th Byp, Paris, 38242](https://www.thfre.com/property/136895/)
3. [MLS# 26035658- Tiny Home - Ouachita Real Estate](https://ouachitarealestate.com/listings/mls-26035658/)
4. [| 592 Morgan Co Hwy Unit Morgan County Highway, Harriman, 37748](https://www.innovatelistings.com/property/tnknox-20260824190342080801000000/)
5. [Caddo Gap 5.67 | Montgomery County | Caddo Gap, AR](https://www.mossyoakproperties.com/property/caddo-gap-5-67-montgomery-arkansas/116207/)

Synthesis:
Best active matches: 992 Keel Hollow Rd, Erin, TN—500-sq-ft cabin on nearly 5 acres, two RV hookups, well, and septic-ready setup, $220,000 [1]. 8907 Hwy 218th Byp, Paris, TN—5.01 acres with a 50-amp RV hookup and septic connection, $225,000 [2]. In Arkansas, 660 Barber Rd, Sims—tiny home on 1.15 acres with RV hookup and new septic, $79,000 [3].

Highlights:
<result id="1">
<title>992 Keel Hollow Rd, Erin, TN 37061 - MLS# 3322747 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/tn/erin/992-keel-hollow-rd/lid-P00800000HFh6EBpOmkDR9IeINghCOpzjG00c3q1</url>
<content>992 Keel Hollow Rd, Erin, TN 37061 - MLS# 3322747 - Coldwell Banker

See 2 photos

992 Keel Hollow Rd, 

Erin, TN 37061

# $220,000

Bed

# 1

Bath

# 500

Sq Ft

# Single Family

Active

Listed by

Amanda Alexander

Zach Taylor Real Estate

855-261-2233

Last updated:

August 22, 2026, 02:26 PM

MLS#

Source:

NASHVILLE

# About This Home

992 Keel Hollow Rd

🌿 Coming Soon – Mini Farm in Erin, TN! 🌿 $220,000 | Amish-Built Studio Cabin | Just Shy of 5 Acres Experience peaceful country living with this charming 500 sq. ft. Amish-built studio cabin by Hilltop Amish Structures, perfectly situated on just shy of 5 beautiful acres in Erin, Tennessee. Whether you're looking for a weekend retreat, Airbnb investment, or your own homestead, this property is ready to impress! ✨ Property Features: ❄️🔥 Wall unit providing both heating and air conditioning 🔥 Cozy wood-burning fireplace 💧 Private well with a new ultraviolet water treatment system 🚿 Electric tankless water heater ⚡ Already plumbed and ready for a generator hookup 🛖 12x20 Amish-built storage shed 🐴 12x20 Amish-built barn 🚐 Two RV hookups with 220-amp electric, water, and power 🚰 2 water stations for animals 🚜 Plenty of fencing already in place for livestock 🌾 Ideal for homesteading, hobby farming, a weekend retreat, Airbnb, or peaceful full-time country living This one-of-a-kind property combines quality Amish craftsmanship with modern conveniences, making it the perfect place to enjoy a simpler way of life while still having the amenities you need.

# Home Facts

Single Family

bathtub

1 Bath

calendar_today

 Built in 2001

Subdivision & Development:

Autumn Oaks Subd

# Price Summary

attach_money

220,000

$440 per Sq. Ft.

MLS #:

Last Updated:

August 22, 2026, 02:26 PM

Added:

18 day(s) ago

# Bathrooms

Total Bathrooms:

1

Full Bathrooms:

1

# Interior

Living Area:

500 Sq. Ft.

# Structure

Building Area:

500 Sq. Ft.

Year Built:

2001

Lot Size (Sq. Ft):

214,315

Price:

$220,000

Price per Sq. Ft:

$440 per Sq. Ft.</content>
</result>

<result id="2">
<title>8907 Hwy 218th Byp, Paris, 38242</title>
<url>https://www.thfre.com/property/136895/</url>
<content>8907 Hwy 218th Byp, Paris, 38242

# 8907 Hwy 218th Byp, Paris, TN 38242

: $225,000

 

List Price

$225,000

Status

ACTIVE

MLS#

136895

Subtype

Land

Lot Size

218,235

Acres

5.01

MLS Area Major

Paris

 (731) 407-4107 

### Property Description

Ready to put your shovel in the dirt and start digging into your next chapter? Welcome to 8907 Highway 218 Bypass in Paris, TN. Situated on 5.01 unrestricted acres with approximately 275 feet of road frontage, this property offers the flexibility to build, invest, or create your own private retreat. Improvements include a 30' x 50' shop with an attached 12' x 50' lean-to, water service, 220-volt electric, bathroom rough-in, completed perc test, and an installed 1,000-gallon septic tank. City water is has already been ran and natural gas and internet is available at the road. An additional RV hookup with 50-amp service and its own septic connection provides added convenience for temporary living or guests. Conveniently located just minutes from town, this property offers a rare opportunity to own unrestricted acreage with many of the costly improvements already in place.</content>
</result>

<result id="3">
<title>MLS# 26035658- Tiny Home - Ouachita Real Estate</title>
<url>https://ouachitarealestate.com/listings/mls-26035658/</url>
<content>MLS# 26035658- Tiny Home - Ouachita Real Estate

# Tiny Home

660 Barber Rd, Sims, AR 71969

MLS# 26035658, PRICE: $79,000

- 1 Bedrooms
- 1 Bathrooms
- Storage Barn

- 1.15 Acres
- RV Hookup 
- Chain-link fencing

Looking for the perfect hunting camp, weekend getaway, or minimalist homestead? 1.15 acres in Sims AR. 1 bedroom, 1 bath. 312 sq ft efficient living space on main level with 2 lofts. Refrigerator and cookstove/oven convey with home (only 4 years old). Durable 3/4″ plywood floors. Septic is new. Storm shelter. Completely enclosed with secure chain-link fencing. Has a barn for storage. 2 wells one with submersible pump and the other an old hand dug well. RV hookup. About 1 mile to Ouachita National Forest and 3 miles to Ouachita River. No Restrictions. Bring your animals, park your camper, or build on—you completely own your freedom here.</content>
</result>

<result id="4">
<title>| 592 Morgan Co Hwy Unit Morgan County Highway, Harriman, 37748</title>
<url>https://www.innovatelistings.com/property/tnknox-20260824190342080801000000/</url>
<content>| 592 Morgan Co Hwy Unit Morgan County Highway, Harriman, 37748

843.438.6959

Real Estate Company

# 592 Morgan Co Hwy Unit Morgan County Highway, Harriman, TN 37748

: $160,000

 

## Show Photos

List Price

$160,000

Status

PENDING - CONTINUE TO SHOW

Days on Market

66

Price Change

▼ $5,000 1792705313

MLS#

1353824

Subtype

Land

Acres

5.07

Call Now (843.438.6959)

 843.438.6959 

### Property Description

5.07 Acres | 20x28 Shop | RV Services | Extensive Improvements Bring your vision to this versatile 5.07-acre property offering a rare combination of acreage, infrastructure, utilities, and improvements already in place. Whether you're looking for a private homestead, recreational property, workshop, RV setup, or a place with room to expand, this property offers an impressive foundation for its next owner. A 20x28 shop, built in 2025, provides excellent workspace and storage. The shop features insulated automatic garage doors with keypad entry and openers installed in 2026. The shop has a full bathroom that has recently been completed and also includes laundry hookups. Several additional improvements underway or recently completed, including vinyl tile and tub surround/formwork, a wall separating the bathroom and laundry area, bathroom ventilation to the main garage area, and a wired smoke detector. 400-amp electrical service installed in 2021 Two 50-amp RV services installed in 2021 2-bedroom septic system with leach fields Septic macerating pump installed in 2021 PEX water line buried approximately 18" in 2021 Winter-ready buried water line servicing the RV 10x12 two-story shed built in 2022 New solar-powered Ghost automatic gate opener with keypad, installed in 2025 French drain installed beside the shop in 2026 Retaining wall along the shop Outlet installed for future mini-split Additional electrical work & inspection completed With its acreage, shop, RV infrastructure, utilities, gated access, and numerous improvements already completed, this property offers an excellent opportunity for a homestead, workshop, recreational retreat, or private getaway. RV is negotiable with a reasonable offer. The chickens are negotiable.

### Additional Information

Zoning

Zoned Residential

View

Country Setting, Wooded</content>
</result>

<result id="5">
<title>Caddo Gap 5.67 | Montgomery County | Caddo Gap, AR</title>
<url>https://www.mossyoakproperties.com/property/caddo-gap-5-67-montgomery-arkansas/116207/</url>
<content>Caddo Gap 5.67 | Montgomery County | Caddo Gap, AR

$74,900 5.67± Acres

 Under Contract Montgomery County, Arkansas 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

# Caddo Gap 5.67

 Address: 292 Polk Creek Road City, State: Caddo Gap, Arkansas County: Montgomery Zip Code: 71935 Lat/Long: 34.447472, -93.69232 

 Presented By: Logan May Mossy Oak Properties Field, Farm, and Homes Phone: (479) 223-1898 Email: Click to Contact 

## Description

5.67+/- Acres in Caddo Gap, AR - Well, Septic & RV Hookup Already In Place, Ready to Build

Looking for Montgomery County, Arkansas land for sale that's ready to build on now? This 5.67+/-acre triangular-shaped parcel on Polk Creek Rd in Caddo Gap combines privacy, usable acreage, and infrastructure most raw land listings don't offer.

The property already features a cleared house pad positioned near the road, a well for water, and a septic system in place - cutting out major upfront costs for anyone ready to build their dream home or cabin. A dedicated RV hookup with power and septic access also makes this an ideal spot for camping, weekend getaways, or living on-site while you build.

Caddo Gap sits in the heart of the Ouachita Mountains, offering easy access to the Caddo River, Ouachita National Forest, and some of Arkansas's best hunting, fishing, and outdoor recreation. Whether you're searching for Arkansas recreational land, a hunting camp property, or acreage to build a full-time residence, this Montgomery County tract delivers a rare combination of privacy and readiness.

Property Highlights:

- 5.67+/- acres, triangular-shaped parcel
- Well already in place
- Septic system installed
- Cleared house pad site near road frontage
- RV hookup with power, water and septic
- Located in Caddo Gap, Montgomery County, AR
- Minutes from the Caddo River and Ouachita National Forest
- Excellent for full-time residence, weekend retreat, camping, or hunting land</content>
</result>
---


### Turn 140 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.coldwellbanker.com/ky/clarkson/1330-river-rd/lid-P00800000HCLyH6RbINpy4du4UvO9vSb3NI2QYQf"}
- mcpDetails: {"description":"Fetch Clarkson KY 1.33-acre septic-in listing"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.coldwellbanker.com/mo/gainesville/291-county-road-804/lid-P00800000HAZ8V6q7QHF8KqL0t3iEU4nT3BZdC5p"}
- mcpDetails: {"description":"Fetch Gainesville MO Coldwell status Nov 8"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.innovatelistings.com/property/tnknox-20260824190342080801000000/"}
- mcpDetails: {"description":"Confirm Harriman TN pending status"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.coldwellbanker.com/tn/erin/992-keel-hollow-rd/lid-P00800000HFh6EBpOmkDR9IeINghCOpzjG00c3q1"}
- mcpDetails: {"description":"Check Erin TN cabin plus RV listing details"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.thfre.com/property/136895/"}
- mcpDetails: {"description":"Fetch Paris TN shop plus 50-amp listing"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"explanation":"Check if Erin TN Autumn Oaks cabin has HOA and septic tank installed.","search_term":"992 Keel Hollow Rd Erin TN Autumn Oaks HOA septic RV hookup MLS 3322747"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"explanation":"Missouri Arkansas land septic installed electric under 100k new Active listings.","search_term":"Arkansas Missouri land for sale septic installed electric 2 acres under $100000 Active 2026 no HOA"}

### Turn 141 (Function)
[tool_response]
Error fetching URL https://www.coldwellbanker.com/ky/clarkson/1330-river-rd/lid-P00800000HCLyH6RbINpy4du4UvO9vSb3NI2QYQf: Error fetching URL, status code: 403 Forbidden

### Turn 142 (Function)
[tool_response]
Error fetching URL https://www.coldwellbanker.com/mo/gainesville/291-county-road-804/lid-P00800000HAZ8V6q7QHF8KqL0t3iEU4nT3BZdC5p: Error fetching URL, status code: 403 Forbidden

### Turn 143 (Function)
[tool_response]
# Content from https://www.innovatelistings.com/property/tnknox-20260824190342080801000000/

Page image: https://property-images.realgeeks.com/tnknox/6e81a70ef242b9348a3113faade8dda2.jpg

| 592 Morgan Co Hwy Unit Morgan County Highway, Harriman, 37748

843.438.6959

Real Estate Company

# 592 Morgan Co Hwy Unit Morgan County Highway, Harriman, TN 37748

: $160,000

 

## Show Photos

List Price

$160,000

Status

PENDING - CONTINUE TO SHOW

Days on Market

71

Price Change

▼ $5,000 1792705313

MLS#

1353824

Subtype

Land

Acres

5.07

Call Now (843.438.6959)

 843.438.6959 

### Property Description

5.07 Acres | 20x28 Shop | RV Services | Extensive Improvements Bring your vision to this versatile 5.07-acre property offering a rare combination of acreage, infrastructure, utilities, and improvements already in place. Whether you're looking for a private homestead, recreational property, workshop, RV setup, or a place with room to expand, this property offers an impressive foundation for its next owner. A 20x28 shop, built in 2025, provides excellent workspace and storage. The shop features insulated automatic garage doors with keypad entry and openers installed in 2026. The shop has a full bathroom that has recently been completed and also includes laundry hookups. Several additional improvements underway or recently completed, including vinyl tile and tub surround/formwork, a wall separating the bathroom and laundry area, bathroom ventilation to the main garage area, and a wired smoke detector. 400-amp electrical service installed in 2021 Two 50-amp RV services installed in 2021 2-bedroom septic system with leach fields Septic macerating pump installed in 2021 PEX water line buried approximately 18" in 2021 Winter-ready buried water line servicing the RV 10x12 two-story shed built in 2022 New solar-powered Ghost automatic gate opener with keypad, installed in 2025 French drain installed beside the shop in 2026 Retaining wall along the shop Outlet installed for future mini-split Additional electrical work & inspection completed With its acreage, shop, RV infrastructure, utilities, gated access, and numerous improvements already completed, this property offers an excellent opportunity for a homestead, workshop, recreational retreat, or private getaway. RV is negotiable with a reasonable offer. The chickens are negotiable.

### Additional Information

Zoning

Zoned Residential

View

Country Setting, Wooded

Courtesy of Weichert, Realtors-The Webb Agency 

Agent: Anita Van Der Roest | 

Office: Weichert, Realtors-The Webb Agency |

### Turn 144 (Function)
[tool_response]
Error fetching URL https://www.coldwellbanker.com/tn/erin/992-keel-hollow-rd/lid-P00800000HFh6EBpOmkDR9IeINghCOpzjG00c3q1: Error fetching URL, status code: 403 Forbidden

### Turn 145 (Function)
[tool_response]
# Content from https://www.thfre.com/property/136895/

Page image: https://property-images.realgeeks.com/tnvalley/2451932ad5dc96d8f850e86375b65761.jpg

8907 Hwy 218th Byp, Paris, 38242

# 8907 Hwy 218th Byp, Paris, TN 38242

: $209,900

 

## Show Photos

List Price

$209,900

Status

ACTIVE

Price Change

▼ $15,100 1790670128

MLS#

136895

Subtype

Land

Lot Size

218,235

Acres

5.01

MLS Area Major

Paris

 (731) 407-4107 

### Property Description

Ready to put your shovel in the dirt and start digging into your next chapter? Welcome to 8907 Highway 218 Bypass in Paris, TN. Situated on 5.01 unrestricted acres with approximately 275 feet of road frontage, this property offers the flexibility to build, invest, or create your own private retreat. Improvements include a 30' x 50' shop with an attached 12' x 50' lean-to, water service, 220-volt electric, bathroom rough-in, completed perc test, and an installed 1,000-gallon septic tank. City water is has already been ran and natural gas and internet is available at the road. An additional RV hookup with 50-amp service and its own septic connection provides added convenience for temporary living or guests. Conveniently located just minutes from town, this property offers a rare opportunity to own unrestricted acreage with many of the costly improvements already in place.

(731) 407-4107 (//(731) 407-4107)

### Additional Information

Taxes

$263

Elementary School

Henry

Middle School

Henry

High School

Grove / Hchs

Tennessee Home & Farm Real Estate 1304 East Wood St., Paris, Tennessee 38242 (731) 407-4107

1304 East Wood St., Paris, Tennessee 38242

### Turn 146 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [992 Keel Hollow Rd, Erin, TN 37061 - MLS# 3322747 - Coldwell Banker](https://www.coldwellbanker.com/tn/erin/992-keel-hollow-rd/lid-P00800000HFh6EBpOmkDR9IeINghCOpzjG00c3q1)
2. [992 Keel Hollow Rd, Erin, TN 37061 | Redfin](https://www.redfin.com/TN/Erin/992-Keel-Hollow-Rd-37061/home/105456039)
3. [992 Keel Hollow Rd Erin TN - MLS #3322747](https://www.nashvillesmls.com/listing/3322747-992-keel-hollow-rd-erin-tn-37061/)
4. [Keel Hollow Road, Erin, 37061](https://www.thfre.com/property/3283772/)
5. [992 Keel Hollow Rd Erin TN 37061 Weichert.com - Sold or expired (138211229)](https://www.weichert.com/138211229/)

Synthesis:
992 Keel Hollow Rd is in Autumn Oaks Subdivision and has a septic tank and private well, not public sewer. It has two RV hookups with 220-amp electric, water, and power. The listing does not indicate an HOA. MLS 3322747 was removed September 28, 2026. [1][2][3]

Highlights:
<result id="1">
<title>992 Keel Hollow Rd, Erin, TN 37061 - MLS# 3322747 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/tn/erin/992-keel-hollow-rd/lid-P00800000HFh6EBpOmkDR9IeINghCOpzjG00c3q1</url>
<content>992 Keel Hollow Rd, Erin, TN 37061 - MLS# 3322747 - Coldwell Banker

See 2 photos

992 Keel Hollow Rd, 

Erin, TN 37061

# $220,000

Bed

# 1

Bath

# 500

Sq Ft

# Single Family

Active

Listed by

Amanda Alexander

Zach Taylor Real Estate

855-261-2233

Last updated:

August 22, 2026, 02:26 PM

MLS#

Source:

NASHVILLE

# About This Home

992 Keel Hollow Rd

🌿 Coming Soon – Mini Farm in Erin, TN! 🌿 $220,000 | Amish-Built Studio Cabin | Just Shy of 5 Acres Experience peaceful country living with this charming 500 sq. ft. Amish-built studio cabin by Hilltop Amish Structures, perfectly situated on just shy of 5 beautiful acres in Erin, Tennessee. Whether you're looking for a weekend retreat, Airbnb investment, or your own homestead, this property is ready to impress! ✨ Property Features: ❄️🔥 Wall unit providing both heating and air conditioning 🔥 Cozy wood-burning fireplace 💧 Private well with a new ultraviolet water treatment system 🚿 Electric tankless water heater ⚡ Already plumbed and ready for a generator hookup 🛖 12x20 Amish-built storage shed 🐴 12x20 Amish-built barn 🚐 Two RV hookups with 220-amp electric, water, and power 🚰 2 water stations for animals 🚜 Plenty of fencing already in place for livestock 🌾 Ideal for homesteading, hobby farming, a weekend retreat, Airbnb, or peaceful full-time country living This one-of-a-kind property combines quality Amish craftsmanship with modern conveniences, making it the perfect place to enjoy a simpler way of life while still having the amenities you need.

# Home Facts

Single Family

bathtub

1 Bath

calendar_today

 Built in 2001

Subdivision & Development:

Autumn Oaks Subd

# Price Summary

attach_money

220,000

$440 per Sq. Ft.

MLS #:

Last Updated:

August 22, 2026, 02:26 PM

Added:

18 day(s) ago

# Bathrooms

Total Bathrooms:

1

Full Bathrooms:

1

# Interior

Living Area:

500 Sq. Ft.

# Structure

Building Area:

500 Sq. Ft.

Year Built:

2001

Lot Size (Sq. Ft):

214,315

Price:

$220,000

Price per Sq. Ft:

$440 per Sq. Ft.</content>
</result>

<result id="2">
<title>992 Keel Hollow Rd, Erin, TN 37061 | Redfin</title>
<url>https://www.redfin.com/TN/Erin/992-Keel-Hollow-Rd-37061/home/105456039</url>
<content>992 Keel Hollow Rd, Erin, TN 37061 | Redfin

Off market

$108,579

—

bd

— ba

420

sq ft

# 992 Keel Hollow Rd, Erin, TN 37061

## About this home 

992 Keel Hollow Rd is a 420 square foot home on a 4.92 acre lot. Based on Redfin's Erin data, we estimate the home's value is $108,579.

Manufactured Property Type

2021 Year Built

4.92 acres Lot Size

$259 Est. Price/Sq.Ft.

Source: Public Records

...

Provided by Redfin

## Sale history for 992 Keel Hollow Rd

Date Event Price

REALTRACS as Distributed by MLS Grid #3593187

Sep 28, 2026 Listing Removed —

Sep 16, 2026

Listed

$210,000

$500/sq ft

REALTRACS as Distributed by MLS Grid #3322747

Sep 5, 2026 Listing Removed —

Sep 1, 2026

Price Changed

$210,000

$500/sq ft

...

### Interior

- Heating & Cooling
- Air Conditioning Type: Central
- Heating Fuel Type: Gas Public/Piped

### Exterior

- Exterior Information
- Physical Condition: Average
- Building Type: Mobile Home

- Mobile Home Information
- Is Mobile Home

- Property Information
- Subdivision Name: AUTUMN OAKS SUB
- Living Sq. Ft: 420
- Ground Floor Sq. Ft: 420
- Building Sq. Ft: 420
- Legal Description: AUTUMN OAKS SUBD. LOT 12.

- Lot Information
- # of Buildings: 1
- Land Sq. Ft: 214,315
- Legal Lot Number: 12
- Acres: 4.92
- State Use Description: RESIDENTIAL

- Utility Information
- Sewer Type: Public
- Water Service Type: Public

...

### Public facts

- Beds: —
- Baths: —
- Sq. Ft.: 420
- Stories: —
- Lot Size: 4.92 acres
- Style: Mobile/Manufactured Home
- Year Built: 2021
- Year Renovated: —
- County: Houston County
- APN: 061 01813 000

...

## Lifestyle

0.1/10

Car required

Almost all errands need a car

Provided by Walk Score and Local Logic</content>
</result>

<result id="3">
<title>992 Keel Hollow Rd Erin TN - MLS #3322747</title>
<url>https://www.nashvillesmls.com/listing/3322747-992-keel-hollow-rd-erin-tn-37061/</url>
<content>992 Keel Hollow Rd Erin TN - MLS #3322747

# 992 Keel Hollow Rd Erin TN - MLS #3322747

(615) 301-1650: MLS #3322747 Official listing information! Autumn Oaks Subd neighborhood - 992 Keel Hollow Rd located in Erin TN 37061, priced at $210000, with 0 bedrooms.

992 Keel Hollow Rd Erin TN - MLS #3322747 Close

The Ashton Real Estate Group of RE/MAX Advantage

- Office(615) 603-3602
- SHOWINGS(615) 988-6252

 Click to Call 615 603 3602 (16156033602) 

# 992 Keel Hollow Rd, Erin TN 37061 

## $210,000 

## Status: For Sale 

### Listing Information

- 1 Bath

- 500 SqFt
- $420.00 / SqFt

## $210,000 

### Listing Information

- 1 Bath

- 500 SqFt
- $420.00 / SqFt

 Pick your availability to tour: 

### Essential Information

### Financials

- Price$210,000
- Tax Amount$264
- Gas Paid By N
- Electric Paid By N

### Community Information

- Address 992 Keel Hollow Rd
- Subdivision Autumn Oaks Subd
- City Erin
- County Houston County, TN
- State TN
- Zip Code 37061

### Amenities

- Utilities Electricity Available
- View Trees/Woods
- Sewer Septic Tank
- Water Source Well

### Laundry

Electric Dryer Hookup, Washer Hookup

### Interior

- Interior Features High Speed Internet
- Heating Electric, Wood
- Cooling Wall/Window Unit(s)
- # of Stories 1
- Cooling Source Wall/Window Unit(s)
- Heating Source Electric, Wood
- Drapes Remain N
- Floor Laminate

### Appliances

Electric Oven, Electric Range, Dryer, Refrigerator, Washer, Water Purifier

### Exterior

- Lot Description Private, Wooded
- Construction Log

### School Information

- Elementary Erin Elementary
- Middle Houston Co Middle School
- High Houston Co High School

### Additional Information

- Date Listed August 25th, 2026
- Days on Market 31
- Is Auction N

### FloorPlan

- Full Baths 1
- Basement Description None

...

### Price Change History for 992 Keel Hollow Rd, Erin, TN (MLS® #3322747)

| Date | Details | Change |
| --- | --- | --- |
| 09/01/2026 | Price Reduced from $220,000 to $210,000 | $10,000 (4.55%) |
| 08/25/2026 | Status Changed from Under Contract - Showing to Active | – |
| 08/11/2026 | Status Changed from Coming Soon / Hold to Under Contract - Showing | – |

| Date | Details | Change |
| --- | --- | --- |
| 09/01/2026 | Price Reduced from $220,000 to $210,000 | $10,000 (4.55%) |
| 08/25/2026 | Status Changed from Under Contract - Showing to Active | – |
| 08/11/2026 | Status Changed from Coming Soon / Hold to Under Contract - Showing | – |

Listing information last updated on September 6th, 2026 at 1:09am CDT.</content>
</result>

<result id="4">
<title>Keel Hollow Road, Erin, 37061</title>
<url>https://www.thfre.com/property/3283772/</url>
<content>Keel Hollow Road, Erin, 37061

# Keel Hollow Road, Erin, TN 37061

: $49,900

 

## Show Photos

List Price

$49,900

Status

ACTIVE

Days on Market

116

MLS#

3283772

Subtype

Land

Lot Size

174,240

Acres

4

Subdivision

Autumn Oaks Subd-Phase-C

 (731) 407-4107 

### Property Description

Located in the scenic countryside of Erin, TN, this approximately 4+ acre parcel features paved road access and includes an old cabin, an open horse barn, a natural spring fed water source, and a creek that flows in front of the homesite. The existing cabin has sustained storm damage and is likely best suited as a teardown or major renovation project, while the original bridge crossing the creek will need to be rebuilt for access. Electricity is believed to be available nearby, no septic system is currently in place, there is no known HOA, and the property is just a short drive from downtown Erin, offering a wonderful blend of rural privacy and everyday convenience. Seller financing is available!

(731) 407-4107 (//(731) 407-4107)</content>
</result>

<result id="5">
<title>992 Keel Hollow Rd Erin TN 37061 Weichert.com - Sold or expired (138211229)</title>
<url>https://www.weichert.com/138211229/</url>
<content>992 Keel Hollow Rd Erin TN 37061 Weichert.com - Sold or expired (138211229)

992 Keel Hollow Rd Erin, TN $ 210,000 

# 992 Keel Hollow Rd

Erin, TN, 37061 | Off Market 

 $ 210,000

Bedrooms-- Baths 1.0 

This property is no longer available.

View 30 Photos</content>
</result>
---


### Turn 147 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [1600 Cove Creek Road, Quitman, AR 72013 Other for Sale - realestate.com.au](https://www.realestate.com.au/international/us/1600-cove-creek-road-quitman-ar-110120611170/)
2. [2+ Acres With Utilities | Ozark County](https://uclandforsale.com/properties/291-east-county-road-804-gainesville-missouri-65655/)
3. [Wayne 213, Silva, MO 63964 | MLS 26061620 | Listing Information | Real Estate Website](https://www.rdeskwebsite.com/landlots-for-sale/Wayne-213-Silva-MO-63964-439798446)
4. [Unrestricted Arkansas Land Near Little Red River With New Septic, Well, Electricity | Whitetail Properties](https://www.whitetailproperties.com/hunting-land/arkansas/white/unrestricted-arkansas-land-near-little-red-river-with-new-septic-well-electricity)
5. [1.8 acres in Dewitt, AR, 72042 | MLS: 24039041 | LandWatch](https://www.landwatch.com/arkansas-county-arkansas-undeveloped-land-for-sale/pid/424462149)

Synthesis:
Best matches: 1600 Cove Creek Road, Quitman, AR—1.6 acres, electric, water, and septic installed, $44,900, active October 2026 [1]. 291 East County Road 804, Gainesville, MO—3.33 acres, electric, septic, and new private well, $60,000 [2]. Wayne 213, Silva, MO—2.04 acres, electric, well, and septic in place, $54,900 [3].

Highlights:
<result id="1">
<title>1600 Cove Creek Road, Quitman, AR 72013 Other for Sale - realestate.com.au</title>
<url>https://www.realestate.com.au/international/us/1600-cove-creek-road-quitman-ar-110120611170/</url>
<content>Bring your vision to life on Lot 66 in Cove Creek near Greers Ferry Lake! This property backs up to the Corps of Engineers white line and already has electric, water, and septic in place. Whether you're dreaming of a weekend getaway, a place to build, or an investment opportunity, this property offers a great starting point in a beautiful lake-area setting. The possibilities are endless! Located 5 minutes from the Cove Creek Park. The Cove Creek Boat Ramp is visible from the lake. This lot has a manufactured home WITHOUT title on it: removal up to buyer. This lot (66) and lot (67) available for $99,000.00
```</content>
</result>

<result id="2">
<title>2+ Acres With Utilities | Ozark County</title>
<url>https://uclandforsale.com/properties/291-east-county-road-804-gainesville-missouri-65655/</url>
<content>To View All Listings in The Ozarks Click HereOzarks Getaway with Pond and Utilities in PlaceWooded Ozarks Acreage with Pond, Utilities, and RV Setup Near Gainesville, Missouri. Located just 5 minutes from Gainesville, this 3.33-acre property offers the privacy, flexibility, and natural setting that buyers are searching for in the Missouri Ozarks. Mostly wooded with a peaceful pond and a blend of open and shaded ground, the property creates a quiet retreat while still providing convenient access to town and nearby recreation. A level, cleared pad is already in place and ready for an RV, camper, or mobile home, making this an ideal setup for a weekend getaway, full-time residence, hunting basecamp, or future homesite. Utilities are already established with electric, septic, and a private well that is less than two years old, saving a new owner significant time and expense. The land offers usable terrain with room to enjoy outdoor living, gardening, recreation, or additional improvements. The pond adds character and creates a relaxing atmosphere that is difficult to find in smaller acreage tracts. Located less than 20 minutes from Bull Shoals Lake, the property places you close to some of the best boating, fishing, and outdoor recreation in the Ozarks while still maintaining a secluded country feel. With no restrictions in place, you have the freedom to use the property the way that best fits your lifestyle and goals. Whether you are looking for a recreational property, RV getaway, investment opportunity, or future build site, this acreage offers a strong combination of utilities, privacy, location, and flexibility.Directions: From Gainesville take 5 North, Left on Old Highway 5, Right on County Road 804. Property on Right.MLS# 60322873Ozark County, Missouri Ozark County is a county located in the southern portion of the U.S. state of Missouri. The largest city and county seat is Gainesville.[2] The county was organized as Ozark County, named after the Ozark Mountains, on January 29, 1841. Population9,723. ClimateOzark County, Missouri gets 45 inches of rain, on average, per year. The US average is 39 inches of rain per year.Ozark County averages 9 inches of snow per year. The US average is 26 inches of snow per year.On average, there are 211 sunny days per year in Ozark County. The US average is 205 sunny days.Summer High: the July high is around 90 degreesWinter Low: the January low is 24 EducationThere are 4 school districts in Ozark County.GainesvilleBakersfieldDoraLutie HospitalsOzarks Medical Center is a system of care encompassing a 114-bed acute care hospital, 8 primary care and 15 specialty clinics, along with complete rehabilitation and home care services. We are a not-for-profit medical referral center with over 1100 employees, serving an 8-county area in south central Missouri and north central Arkansas. Baxter Regional Medical Center (BRMC) is a nonprofit hospital, located in Mountain Home, Arkansas. As a fully integrated healthcare organization, we have been serving residents of North Central Arkansas and South Central Missouri for more than 50 years. Our 268-bed short-term acute care facility offers a wide range of services and specialties to meet the needs of the communities we serve. With more than 100 primary care, mid-level and specialist physicians on the medical staff, and approximately 1,550 employees, BRMC is the region’s leader in quality healthcare. Electric Company Howell Oregon Electric Cooperative- Headquartered in West Plains, Missouri, Howell-Oregon Electric Cooperative provides distribution of reliable cost-efficient electricity to approximately 24,000 citizens and businesses of south-central Missouri across six counties: Douglas, Ozark, Texas, Shannon, Howell and Oregon. TelecommunicationsFidelity Communications- Cable television, home phone, and high speed internet. Century Link- Home phone, high speed internet, and dish network Television. Airports The closest airports to Ozark County are the Spr</content>
</result>

<result id="3">
<title>Wayne 213, Silva, MO 63964 | MLS 26061620 | Listing Information | Real Estate Website</title>
<url>https://www.rdeskwebsite.com/landlots-for-sale/Wayne-213-Silva-MO-63964-439798446</url>
<content>Prime location in the Ozarks within minutes of Sam A. Baker State Park, Wappapello Lake, St. Francis River and Black River. Just off of Highway 67 on County Road 213. Located 120 miles from St. Louis, 45 minutes to Farmington and Poplar Bluff. Property has been recently cleared with some woods, an old garden spot and a wet weather creek. Level 2.04 acres with electric, well and septic in place. Perfect spot to build your getaway cabin, full-time home or bring your camper and side x side and enjoy all the natural beauty this area has to offer.</content>
</result>

<result id="4">
<title>Unrestricted Arkansas Land Near Little Red River With New Septic, Well, Electricity | Whitetail Properties</title>
<url>https://www.whitetailproperties.com/hunting-land/arkansas/white/unrestricted-arkansas-land-near-little-red-river-with-new-septic-well-electricity</url>
<content>$17,500 · 0.918± Acres
...
Looking for unrestricted Arkansas land for sale with utilities already in place and no HOA restrictions? This attractive corner lot located ... home, weekend getaway, or country retreat without the added limitations of a</content>
</result>

<result id="5">
<title>1.8 acres in Dewitt, AR, 72042 | MLS: 24039041 | LandWatch</title>
<url>https://www.landwatch.com/arkansas-county-arkansas-undeveloped-land-for-sale/pid/424462149</url>
<content>This property is just under 2 acres and will make a great homesite, the existing home has fallen in and needs removed. The water & electric is there, but for sewage, a new septic system will need to be installed. Estimated to clean the property to either build or mobile home site is approx $3000. There's deer on the back side of the property and is out of city limits.</content>
</result>
---


### Turn 148 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.rdeskwebsite.com/landlots-for-sale/Wayne-213-Silva-MO-63964-439798446"}
- mcpDetails: {"description":"Fetch Silva MO vacant land listing status"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"explanation":"Confirm Silva MO listing price status HOA and nearest town.","search_term":"Wayne 213 Silva MO 63964 MLS 26061620 Active septic electric"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.semonin.com/realestate/details/77188090/1330-river-road-clarkson-ky-42726"}
- mcpDetails: {"description":"Fetch Clarkson 1.33-acre MLS 1720108 Active page"}
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- limit: 180
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- limit: 50

### Turn 149 (Function)
[tool_response]
# Content from https://www.rdeskwebsite.com/landlots-for-sale/Wayne-213-Silva-MO-63964-439798446

Page image: https://photos.prod.cirrussystem.net/12282/709fc3124b8667d91b8f33e3ea4b8400/1265607138.jpeg

Wayne 213, Silva, MO 63964 | MLS 26061620 | Listing Information | Real Estate Website 

 FOR SALE $54,900 

# Wayne 213 Silva, MO 63964 

 Land Land Lot

 2.04 Acre Lot

 

See All 14 Photos

 Courtesy: Libby Clark - Poplar Bluff Realty Inc 

#### Description for Wayne 213 Silva, MO 63964 

Prime location in the Ozarks within minutes of Sam A. Baker State Park, Wappapello Lake, St. Francis River and Black River. Just off of Highway 67 on County Road 213. Located 120 miles from St. Louis, 45 minutes to Farmington and Poplar Bluff. Property has been recently cleared with some woods, an old garden spot and a wet weather creek. Level 2.04 acres with electric, well and septic in place. Perfect spot to build your getaway cabin, full-time home or bring your camper and side x side and enjoy all the natural beauty this area has to offer.

#### Property Details 

 MLS# 26061620 Property Type Land, Other County Wayne 

 Lot Size 2.04 Acres 

 Water Private Water, Well Sewer Septic Tank 

 Subdivision n/a 

School Information

 District Greenville R-II Elementary Greenville Elem. Middle Greenville Jr. High High Greenville High 

 Exterior / Lot Features 

Zoning
: Residential

Additional Exterior/Lot Features
: Few Trees, Open Lot.

 Financial Considerations 

 Tax/Property ID 03-7.0-25-000-000-0016.000 Tax Year 2025 

Terms: Cash, Conventional 

 True https://photos.prod.cirrussystem.net/12282/709fc3124b8667d91b8f33e3ea4b8400/1265607138.jpeg 26061620 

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

 Source: MARIS - MidAmerica Regional Information System. Data Calculation by Constellation1. 

### Ask a Question

 Information is deemed reliable but is not guaranteed.

### Turn 150 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [0  Wayne 213 , Silva, MO | MLS# 26061620 | Rivers Realty](https://rivers.realty/mo-real-estate/silva/0-wayne-213-mls-26061620)
2. [0 Wayne 213 | MLS #26061620 | RE/MAX Kansas-Missouri](https://neilteam.remax-midstates.com/realestate/details/142863314/0-wayne-213-silva-mo-63964)
3. [Wayne 213, Silva, MO 63964 | MLS 26061620 | Listing Information | Berkshire Hathaway HomeServices Select Properties | Berkshire Hathaway HomeServices Select Properties](https://global.bhhs.com/landlots-for-sale/Wayne-213-Silva-MO-63964-439798446)
4. [Wayne 213, Silva, MO 63964 | MLS 26061620 | Listing Information | Real Estate Website](https://www.rdeskwebsite.com/landlots-for-sale/Wayne-213-Silva-MO-63964-439798446)
5. [0 Wayne 213 | MLS #26061620 | RE/MAX Kansas-Missouri](https://susanhorakgroup.remax-midstates.com/realestate/details/142863314/0-wayne-213-silva-mo-63964)

Synthesis:
Yes. MLS 26061620 is an active 2.04-acre vacant land listing at Wayne 213, Silva, MO 63964, priced at $54,900. It has electric, a well, and a septic tank in place. [1][2]

Highlights:
<result id="1">
<title>0  Wayne 213 , Silva, MO | MLS# 26061620 | Rivers Realty</title>
<url>https://rivers.realty/mo-real-estate/silva/0-wayne-213-mls-26061620</url>
<content>0 Wayne 213 , Silva, MO | MLS# 26061620 | Rivers Realty

## Lot/Land for Sale: 0 Wayne 213, Silva, MO 63964 

$54,900

$54,900

 0 Wayne 213, Silva, MO 63964 

Price:

$54,900

Type Lot/Land Lot Size 2.04 acres

City Silva County Wayne School District Greenville R-II Subdivision n/a

MLS 26061620 Status Active DOM 46 days

Prime location in the Ozarks within minutes of Sam A. Baker State Park, Wappapello Lake, St. Francis River and Black River. Just off of Highway 67 on County Road 213. Located 120 miles from St. Louis, 45 minutes to Farmington and Poplar Bluff. Property has been recently cleared with some woods, an old garden spot and a wet weather creek. Level 2.04 acres with electric, well and septic in place. Perfect spot to build your getaway cabin, full-time home or bring your camper and side x side and enjoy all the natural beauty this area has to offer.

## Lot & Building Features

Sewer Septic Tank Tax Year 2025 Water Well

## Community and Schools

Elementary School Greenville Elem. Junior High School Greenville Jr. High Senior High School Greenville High

## Price History of 0 Wayne 213, Silva, MO

| Date | Name | Price | Difference |
| --- | --- | --- | --- |
| 09/23/2026 | Listing Price | $54,900 | N/A |

...

Listing Last updated 11/08/2026 8:17 AM CST. Some properties which appear for sale on this web site may subsequently have sold or may no longer be available. Walk Score map and data provided by Walk Score. Google map provided by Google. Bing map provided by Microsoft Corporation.</content>
</result>

<result id="2">
<title>0 Wayne 213 | MLS #26061620 | RE/MAX Kansas-Missouri</title>
<url>https://neilteam.remax-midstates.com/realestate/details/142863314/0-wayne-213-silva-mo-63964</url>
<content>0 Wayne 213 | MLS #26061620 | RE/MAX Kansas-Missouri

14 Photos 

$54,900

- 2.04 acres

0 Wayne 213 Silva, MO 63964

Vacant Land

Active 

- Photo Gallery

Images
- Share

Share

- 32 days on site
- 54 views

Prime location in the Ozarks within minutes of Sam A. Baker State Park, Wappapello Lake, St. Francis River and Black River. Just off of Highway 67 on County Road 213. Located 120 miles from St. Louis, 45 minutes to Farmington and Poplar Bluff. Property has been recently cleared with some woods, an old garden spot and a wet weather creek. Level 2.04 acres with electric, well and septic in place. Perfect spot to build your getaway cabin, full-time home or bring your camper and side x side and enjoy all the natural beauty this area has to offer.

- Property Type

Land
- Lot

2.04 acres

- Association: false

...

#### General Information

- Disclosures: None
- Listing Terms: Cash,Conventional
- Parcel Number: 03-7.0-25-000-000-0016.000
- Property Type: Land
- Special Listing Conditions: Listing As Is
- Zoning: Residential

### Interior

#### Beds/Baths

- Bathrooms Full: 0
- Bathrooms Half: 0
- Bedrooms Total: 0

#### General Information

- Electric: Single Phase

#### Lot Information

- Lot Features: Adjoins Wooded Area,Few Trees,Open Lot,Undeveloped
- Lot Size Acres: 2.04
- Lot Size Source: Public Records
- Lot Size Square Feet: 88862.4
- Water Source: Well

#### General Information

- Sewer: Septic Tank

- The Donna Team 
- RE/MAX Boone Realty REALTOR
- RE/MAX Boone Realty
- Direct 573-876-2806</content>
</result>

<result id="3">
<title>Wayne 213, Silva, MO 63964 | MLS 26061620 | Listing Information | Berkshire Hathaway HomeServices Select Properties | Berkshire Hathaway HomeServices Select Properties</title>
<url>https://global.bhhs.com/landlots-for-sale/Wayne-213-Silva-MO-63964-439798446</url>
<content>FOR SALE $ 54,900 

# Wayne 213 Silva, MO 63964 

 Land Land Lot

 2.04 Acres Lot 

 

 

See All 14 Photos

 Courtesy: Libby Clark - Poplar Bluff Realty Inc 

#### Description for Wayne 213 Silva, MO 63964 

Prime location in the Ozarks within minutes of Sam A. Baker State Park, Wappapello Lake, St. Francis River and Black River. Just off of Highway 67 on County Road 213. Located 120 miles from St. Louis, 45 minutes to Farmington and Poplar Bluff. Property has been recently cleared with some woods, an old garden spot and a wet weather creek. Level 2.04 acres with electric, well and septic in place. Perfect spot to build your getaway cabin, full-time home or bring your camper and side x side and enjoy all the natural beauty this area has to offer.

#### Property Details 

 MLS# 26061620 Property Type Land, Other County Wayne 

 Lot Size 2.04 Acres 

 Water Private Water, Well Sewer Septic Tank 

 Subdivision n/a 

School Information

 District Greenville R-II Elementary Greenville Elem. Middle Greenville Jr. High High Greenville High</content>
</result>

<result id="4">
<title>Wayne 213, Silva, MO 63964 | MLS 26061620 | Listing Information | Real Estate Website</title>
<url>https://www.rdeskwebsite.com/landlots-for-sale/Wayne-213-Silva-MO-63964-439798446</url>
<content>Wayne 213, Silva, MO 63964 | MLS 26061620 | Listing Information | Real Estate Website 

 FOR SALE $54,900 

# Wayne 213 Silva, MO 63964 

 Land Land Lot

 2.04 Acre Lot

 

See All 14 Photos

 Courtesy: Libby Clark - Poplar Bluff Realty Inc 

#### Description for Wayne 213 Silva, MO 63964 

Prime location in the Ozarks within minutes of Sam A. Baker State Park, Wappapello Lake, St. Francis River and Black River. Just off of Highway 67 on County Road 213. Located 120 miles from St. Louis, 45 minutes to Farmington and Poplar Bluff. Property has been recently cleared with some woods, an old garden spot and a wet weather creek. Level 2.04 acres with electric, well and septic in place. Perfect spot to build your getaway cabin, full-time home or bring your camper and side x side and enjoy all the natural beauty this area has to offer.

#### Property Details 

 MLS# 26061620 Property Type Land, Other County Wayne 

 Lot Size 2.04 Acres 

 Water Private Water, Well Sewer Septic Tank 

 Subdivision n/a 

School Information

 District Greenville R-II Elementary Greenville Elem. Middle Greenville Jr. High High Greenville High 

 Exterior / Lot Features 

Zoning
: Residential

Additional Exterior/Lot Features
: Few Trees, Open Lot.

 Financial Considerations 

 Tax/Property ID 03-7.0-25-000-000-0016.000 Tax Year 2025 

Terms: Cash, Conventional</content>
</result>

<result id="5">
<title>0 Wayne 213 | MLS #26061620 | RE/MAX Kansas-Missouri</title>
<url>https://susanhorakgroup.remax-midstates.com/realestate/details/142863314/0-wayne-213-silva-mo-63964</url>
<content>0 Wayne 213 | MLS #26061620 | RE/MAX Kansas-Missouri

14 Photos 

$54,900

- 2.04 acres

0 Wayne 213 Silva, MO 63964

Vacant Land

Active 

- Photo Gallery

Images
- Share

Share

- 32 days on site
- 56 views

Prime location in the Ozarks within minutes of Sam A. Baker State Park, Wappapello Lake, St. Francis River and Black River. Just off of Highway 67 on County Road 213. Located 120 miles from St. Louis, 45 minutes to Farmington and Poplar Bluff. Property has been recently cleared with some woods, an old garden spot and a wet weather creek. Level 2.04 acres with electric, well and septic in place. Perfect spot to build your getaway cabin, full-time home or bring your camper and side x side and enjoy all the natural beauty this area has to offer.

- Property Type

Land
- Lot

2.04 acres

- Association: false

...

- School District: Greenville R-II

...

High

...

- County Or Parish: Wayne
- Subdivision Name: n/a

#### Community/Development

- Development Status: Raw Land

#### Tax Information

- Tax Year: 2025

#### General Information

- Disclosures: None
- Listing Terms: Cash,Conventional
- Parcel Number: 03-7.0-25-000-000-0016.000
- Property Type: Land
- Special Listing Conditions: Listing As Is
- Zoning: Residential

### Interior

#### Beds/Baths

- Bathrooms Full: 0
- Bathrooms Half: 0
- Bedrooms Total: 0

#### General Information

- Electric: Single Phase

#### Lot Information

- Lot Features: Adjoins Wooded Area,Few Trees,Open Lot,Undeveloped
- Lot Size Acres: 2.04
- Lot Size Source: Public Records
- Lot Size Square Feet: 88862.4
- Water Source: Well

#### General Information

- Sewer: Septic Tank

- The Susan Horak Group 
- Team Website
- RE/MAX Boone Realty
- Business 573-876-2849

...

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 9/23/2026 Source: Missouri - MARIS MLS | Added to Database | September 23, 2026 | |</content>
</result>
---


### Turn 151 (Function)
[tool_response]
# Content from https://www.semonin.com/realestate/details/77188090/1330-river-road-clarkson-ky-42726

Page image: https://content.mediastg.net/dyna_images/mls/104277/294660.jpgx?h=1000&d=2026-06-10T21:07:42.5670000

- IMG_6820
- IMG_6822
- IMG_6821
- Screenshot 2026-06-10 235231

# 1330 River Rd Clarkson, KY 42726

Vacant Land · 2.24 Acres

$38,000 Active 

## 1330 River Rd Overview

Time on Site:
: 152 days
Visits:
: 12

Looking for the perfect spot to build, place a manufactured home, or invest? This 2.24± acre unrestricted lot offers endless possibilities! Conveniently located on a county-maintained road just off River Rd. next to Fields Lane, this property features water and electric available at the road, making it easy to start your plans. Enjoy the peaceful rural setting while being just minutes from multiple Nolin Lake boat ramps and the scenic Nolin River. Whether you're seeking a full-time residence, weekend getaway, or recreational property, this versatile tract provides the freedom to make it your own. Don't miss this opportunity to own land in a desirable area close to outdoor recreation and lake living!

## 1330 River Rd Facts & Features

- Type Vacant Land
- Lot 2.24 Acres

## Details

### General

#### Association/HOA

- Association: false

#### Location/Region

- County Or Parish: Grayson
- Subdivision Name: NONE

#### General Information

- Parcel Number: H WILLIS-006
- Property Sub Type: Residential Land
- Property Type: Land

### Interior

#### Beds/Baths

- Bathrooms Total: 0

### Exterior

#### Lot Information

- Lot Features: See Remarks
- Lot Size Acres: 2.24
- Lot Size Area: 2.24
- Lot Size Dimensions: 0
- Lot Size Square Feet: 97574.4
- Lot Size Units: Acres
- Water Source: Other

#### General Information

- Utilities: Other

## 1330 River Rd Neighborhood

### Community

#### 42726 (CLARKSON) Demographics

40 Median Age

49 Population Density (per sq. mile)

21% College Educated

$41,886 Estimated Median Income

1,451 Estimated Total Home Owners

474 Estimated Total Renters

75% / 25% Estimated Owner / Renter Divide

3 Estimated Average Household Size

Community data courtesy of LiveBy, Inc.

### Schools

#### Elementary Schools

Public

Clarkson Elementary School

- Grades: PK - 05
- Enrollment: 642

#### Middle Schools

Public

Grayson County Middle School

- Grades: 06 - 08
- Enrollment: 837

#### High Schools

Public

Grayson County High School

- Grades: 09 - 12
- Enrollment: 1180

School data courtesy of LiveBy, Inc. School ratings are based on a scale of 1-5, with 5 being the highest rating and 1 being the lowest rating.

## 1330 River Rd Monthly Cost

### $192 Estimated Monthly Cost*

## 1330 River Rd Market Data

### Based on the last 30 days in this zip code

$341,280 Average List Price

$210 Average Price per Square Foot

9 Properties Sold

111 Average Days on Market

57 Properties for Sale

Calculations provided by Reliance Network

## 1330 River Rd History

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 8/7/2026 Source: Louisville MLS | Price Reduction | $38,000 -11.6% | |
| 6/10/2026 Source: Louisville MLS | Added to Database | June 10, 2026 | |

## Connect With Us

 502.420.5000 (5024205000) / clientcare@semonin.com 

- 13906 Promenade Green Way
- Louisville, KY 40245
- 502.420.5000 (5024205000)
- clientcare@semonin.com

### Turn 152 (Function)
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
          Live refresh 8 Oct 2026, afternoon ET. Cash ~$100k. Vacant with no
          house is a full option, not a fallback.
          Any US state except Alaska. Snow is optional. State income tax is
          allowed. Active only. Housing + rental offset, not the $152k
          business.
    30|        </Text>
      </Stack>

      <Grid columns={4} gap={12}>
        <Stat value="US − AK" label="Hunt map" />
        <Stat value="3" label="Active under cap" />
        <Stat value="$40k" label="Cheapest (Clarkson KY)" />
        <Stat value="Expired" label="Hilham TN" tone="warning" />
      </Grid>

    40|      <Callout tone="warning" title="Hilham expired 25 Sep 2026">
        Compass MLS history for KAARMLS 1333829 shows Expired on 25 Sep.
        RE/MAX and Zillow still syndicate as Active — treat those as stale.
        The cleanest unzoned under-cap lot is off the board until it is
        relisted. Next under-cap Actives: Gainesville MO $55k, Clarkson KY
        $40k, Lee Hollow TN $73k (offer + ROFR).
      </Callout>

      <Stack gap={8}>
        <H2>Map</H2>
    50|        <Table
          headers={["Rule", "Lock"]}
          rows={[
            ["In", "All US states except Alaska"],
            ["Alaska", "Hard no"],
            ["State income tax", "Allowed"],
            ["Snow", "Optional, not a must"],
            ["Still a plus", "0% wage tax if the lot also fits"],
          ]}
        />
    60|      </Stack>

      <Stack gap={8}>
        <H2>Locked filters</H2>
        <Table
          headers={["Filter", "Lock"]}
          rows={[
            [
              "State tax",
              "Allowed. 0% wage tax is a plus, not a must. Alaska still out.",
    70|            ],
            ["Status", "Active only"],
            ["Size", "More than 1 acre"],
            ["Electric", "On site: pole + meter or 50-amp"],
            ["Septic", "Tank installed, not perc"],
            ["Water", "Can add later"],
            ["HOA / POA", "Hard no"],
            ["Clock", "~30 min of a city or large town"],
            ["Snow", "Optional"],
            ["Zoning", "Live in RV + guest pad + STR tiny house"],
    80|            ["Cash", "~$100k. Do not spend emergency $35k or retirement."],
          ]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>Ranked Active board</H2>
        <Text>
          Rank is fit, then time-to-close. Status re-fetched 8 Oct afternoon.
          Hilham is still off the Active board. No new under-cap hits this
    90|          pull. Call remaining agents before treating status as live.
        </Text>
        <Table
          headers={[
            "Rank",
            "Listing",
            "State",
            "Price",
            "Acres",
            "Power + septic",
   100|            "Clock",
            "Gap",
          ]}
          columnAlign={[
            "right",
            "left",
            "left",
            "right",
            "right",
            "left",
   110|            "left",
            "left",
          ]}
          rowTone={["info", "warning", "warning", "neutral", "neutral"]}
          rows={[
            [
              "1",
              <Link href="https://www.compass.com/homedetails/291-County-Road-804-Gainesville-MO-65655/2DZT13_pid/">
                291 CR 804, Gainesville
              </Link>,
   120|              "MO tax",
              "$55,000",
              "3.33",
              "Electric + well + septic/lagoon; RV pad",
              "Gainesville ~5 min; Mountain Home AR ~39 min",
              "Best remaining under-cap with an RV pad. Clock is Mountain Home.",
            ],
            [
              "2",
              <Link href="https://garrettsrealty.com/home/1330-river-rd-clarkson-ky-42726-68e90496">
   130|                1330 River Rd, Clarkson
              </Link>,
              "KY tax",
              "$40,000",
              "1.33",
              "Public water + electric + septic",
              "Elizabethtown ~33 min",
              "Cheapest. Call Grayson County zoning before RV/STR.",
            ],
            [
   140|              "3",
              <Link href="https://www.thfre.com/property/3309049/">
                737 Lee Hollow Rd, Indian Mound
              </Link>,
              "TN 0-tax",
              "$73,000",
              "7.64",
              "Electric, well, septic; mobile as-is",
              "Clarksville ~28–33 min",
              "Still Active 8 Oct. Accepted offer + 48-hr ROFR still in remarks.",
   150|            ],
            [
              "4",
              <Link href="https://www.soldbyfarley.com/property/243934/">
                706 Topside Dr, Spencer
              </Link>,
              "TN 0-tax",
              "$119,000",
              "6.5",
              "Septic + dual 50/30/20-amp pads",
   160|              "Likely over 30 min of a real city",
              "Over cap. Slack alert if price drops below $119k.",
            ],
            [
              "5",
              <Link href="https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/">
                16471 Hwy 20, Casper
              </Link>,
              "WY 0-tax",
              "$240,000",
   170|              "40",
              "200-amp, septic with 3 dumps, 50-amp + 3×30-amp",
              "Casper ~12 miles",
              "$140k over cap",
            ],
          ]}
        />
      </Stack>

      <Card>
   180|        <CardHeader trailing={<Pill tone="warning" size="sm">Expired</Pill>}>
... 162 lines not shown ...

### Turn 153 (Function)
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

export default function HouseRv250k() {
    20|  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>Land or house plus RV</H1>
        <Text tone="secondary">
          Two viable shapes, same other locks: Active, more than 1 acre,
          electric on lot, septic in, no HOA, ~30 min of a town, US except
          Alaska. Vacant land with no house is a full option (~$100k
          preferred). Site-built house or cabin plus RV hookups is the other
          (~$250k). Mobile and manufactured homes are out. Basement is a plus,
    30|          not a must. House pull 15 Oct 2026; vacant pull 8 Oct 2026.
        </Text>
      </Stack>

      <Grid columns={4} gap={12}>
        <Stat value="2" label="Viable shapes: vacant or house" />
        <Stat value="3" label="Vacant Active under $100k" />
        <Stat value="2" label="House + RV Active under $250k" />
        <Stat value="0" label="House Actives with a basement" />
      </Grid>
    40|
      <Callout tone="warning" title="$250k house buys fight the cash-house pool">
        Taxable + managed is about $327k. A $165k–$240k house buy leaves
        little for the 3-year cash house. Vacant under ~$100k does not have
        that problem. Stretch vacant (Spencer $119k, Bullen Gap $189.9k)
        sits between those two.
      </Callout>

      <Stack gap={8}>
        <H2>Viable vacant (no house)</H2>
    50|        <Text>
... 241 lines not shown ...

### Turn 154 (Assistant)
Clarkson’s old broker link now points at the adjacent at-road lot. I’ll keep the septic-in 1.33-acre listing, add Silva MO, and move Harriman to Pending.
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- offset: 48
- limit: 180
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- offset: 310
- limit: 40

### Turn 155 (Function)
[tool_response]
... 47 lines not shown ...
      <Stack gap={8}>
        <H2>Viable vacant (no house)</H2>
    50|        <Text>
          Full option going forward. Electric and septic already on the lot.
          Rank is fit under the ~$100k vacant cap, then stretch vacant under
          ~$250k. Status last live-checked 8 Oct except Bullen Gap (15 Oct).
        </Text>
        <Table
          headers={[
            "Rank",
            "Listing",
            "Price",
    60|            "Acres",
            "Power + septic",
            "Gap",
          ]}
          columnAlign={[
            "right",
            "left",
            "right",
            "right",
            "left",
    70|            "left",
          ]}
          rowTone={["info", "neutral", "warning", "neutral", "neutral"]}
          rows={[
            [
              "1",
              <Link href="https://www.compass.com/homedetails/291-County-Road-804-Gainesville-MO-65655/2DZT13_pid/">
                291 CR 804, Gainesville MO
              </Link>,
              "$55,000",
    80|              "3.33",
              "Electric + well + septic/lagoon; RV pad",
              "Under vacant cap. Mountain Home AR ~39 min.",
            ],
            [
              "2",
              <Link href="https://garrettsrealty.com/home/1330-river-rd-clarkson-ky-42726-68e90496">
                1330 River Rd, Clarkson KY
              </Link>,
              "$40,000",
    90|              "1.33",
              "Public water + electric + septic",
              "Cheapest. Call Grayson County before RV/STR.",
            ],
            [
              "3",
              <Link href="https://www.thfre.com/property/3309049/">
                737 Lee Hollow Rd, Indian Mound TN
              </Link>,
              "$73,000",
   100|              "7.64",
              "Electric, well, septic",
              "ROFR / accepted offer as of 8 Oct. Mobile on site as-is — not the house hunt.",
            ],
            [
              "4",
              <Link href="https://www.soldbyfarley.com/property/243934/">
                706 Topside Dr, Spencer TN
              </Link>,
              "$119,000",
   110|              "6.5",
              "Septic + dual 50/30/20-amp pads",
              "Stretch vacant. Slack if price drops below $119k.",
            ],
            [
              "5",
              <Link href="https://www.compass.com/homedetails/22-Old-Bullen-Gap-Rd-Blue-Ridge-GA-30513/QVYQT_pid/">
                22 Old Bullen Gap, Blue Ridge GA
              </Link>,
              "$189,900",
   120|              "Two tracts",
              "Two RV hookups + septic",
              "Stretch vacant. No house. Confirm still Active.",
            ],
          ]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>Viable house plus RV</H2>
   130|        <Text>
          Rank is site-built house + RV-hookup fit. Mobile / manufactured
          homes are excluded. A basement would bump rank; none of these
          Actives have one. Call the agent the same day before treating
          status as live.
        </Text>
        <Table
          headers={[
            "Rank",
            "Listing",
   140|            "Price",
            "Acres",
            "House",
            "Basement",
            "RV",
            "Gap",
          ]}
          columnAlign={[
            "right",
            "left",
   150|            "right",
            "right",
            "left",
            "left",
            "left",
            "left",
          ]}
          rowTone={["info", "neutral", "warning"]}
          rows={[
            [
   160|              "1",
              <Link href="https://searcy.remaxarkansas.com/realestate/details/133959721/660-barber-road-sims-ar-71969">
                660 Barber Rd, Sims AR
              </Link>,
              "$79,000",
              "1.15",
              "2022 tiny home, 312 sqft",
              "None (crawl). Storm shelter on site.",
              "RV hookup stated; amp not in MLS",
              "Not a mobile home. No HOA. New septic. Mount Ida ~15 min. Active 11 Oct.",
   170|            ],
            [
              "2",
              <Link href="https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/">
                16471 Hwy 20, Casper WY
              </Link>,
              "$240,000",
              "40",
              "1-bed wood-sided cottage",
              "None",
   180|              "50-amp + three 30-amp + 3 septic dumps",
              "Single-family, not manufactured. CB last updated 22 Aug — call first.",
            ],
            [
              "3",
              <Link href="https://www.thelandandlegacygroup.com/property-search/detail/145/1353824/592-morgan-co-hwy-harriman-tn-37748/">
                592 Morgan Co Hwy, Harriman TN
              </Link>,
              "$165,000",
              "5.07",
   190|              "2025 shop with full bath",
              "None",
              "Two 50-amp services + buried water",
              "Not a house. Dual 50-amp under cap in TN. Harriman on I-40.",
            ],
          ]}
        />
      </Stack>

      <Card>
   200|        <CardHeader trailing={<Pill tone="warning" size="sm">Contingent</Pill>}>
          Closest true house + full RV hookup is off Active
        </CardHeader>
        <CardBody>
          <Stack gap={8}>
            <Text>
              519 Carmichael Rd, Valley Head AL — $195k, 2 acres, 1940
              2BR/1BA house on crawl (no basement), full RV hookup (septic +
              water + electric), no HOA, Fort Payne ~15 min. Valley MLS went
              Contingent 1 Oct 2026. Watch for a bounce-back. Do not write an
   210|              offer on a contingent card.
            </Text>
          </Stack>
        </CardBody>
      </Card>

      <Stack gap={8}>
        <H2>Dropped this pull</H2>
        <Table
          headers={["Place", "Looked like", "Why it is out"]}
   220|          rowTone={[
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
          ]}
          rows={[
... 64 lines not shown ...

### Turn 156 (Function)
[tool_response]
... 309 lines not shown ...
   310|
      <Divider />

      <Stack gap={8}>
        <H2>Next move</H2>
        <H3>Call first</H3>
        <Text>
          Gainesville (Riley Collins, 417-712-1924) and Clarkson (Ashlie Pearce,
          502-536-9036) on status, lagoon vs tank, and RV/STR. Lee Hollow only
          if the ROFR offer dies (Alison Seay, 931-542-7882).
   320|        </Text>
        <H3>Daily Slack hunt</H3>
        <Text>
          Cloud job is saved and ran once (8 Oct). Empty Slack on that run was
          “nothing new.” Paste the “No new matches” line into Instructions if
          you want a daily proof ping. Scan is US-wide except Alaska.
        </Text>
        <H3>If you will stretch cash for the use-match</H3>
        <Text>
          Casper at $240k is the turnkey RV layout (three dumps, 50-amp) in a
   330|          0-tax state. That is the 2028-house pool, not this $100k hunt, and
          it spends the cash-house money.
        </Text>
        <Text tone="secondary">
          Scan going forward: any US state except Alaska. Skip perc-only,
          electric-at-the-road-only, HOA/POA, and sub-acre lots. Say refresh
          to re-hit MLS.
        </Text>
      </Stack>
    </Stack>
   340|  );
}


### Turn 157 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:           not a must. House pull 15 Oct 2026; vacant pull 8 Oct 2026.
- new_string:           not a must. Live pull 10 Nov 2026, late morning ET.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:         <Stat value="3" label="Vacant Active under $100k" />
        <Stat value="2" label="House + RV Active under $250k" />
- new_string:         <Stat value="4" label="Vacant Active under $100k" />
        <Stat value="2" label="House + RV Active under $250k" />
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:           Rank is fit under the ~$100k vacant cap, then stretch vacant under
          ~$250k. Status last live-checked 8 Oct except Bullen Gap (15 Oct).
- new_string:           Rank is fit under the ~$100k vacant cap, then stretch vacant under
          ~$250k. Status re-fetched 10 Nov 2026.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:           rowTone={["info", "neutral", "warning", "neutral", "neutral"]}
          rows={[
            [
              "1",
              <Link href="https://www.compass.com/homedetails/291-County-Road-804-Gainesville-MO-65655/2DZT13_pid/">
                291 CR 804, Gainesville MO
              </Link>,
              "$55,000",
              "3.33",
              "Electric + well + septic/lagoon; RV pad",
              "Under vacant cap. Mountain Home AR ~39 min.",
            ],
            [
              "2",
              <Link href="https://garrettsrealty.com/home/1330-river-rd-clarkson-ky-42726-68e90496">
                1330 River Rd, Clarkson KY
              </Link>,
              "$40,000",
              "1.33",
              "Public water + electric + septic",
              "Cheapest. Call Grayson County before RV/STR.",
            ],
            [
              "3",
              <Link href="https://www.thfre.com/property/3309049/">
                737 Lee Hollow Rd, Indian Mound TN
              </Link>,
              "$73,000",
              "7.64",
              "Electric, well, septic",
              "ROFR / accepted offer as of 8 Oct. Mobile on site as-is — not the house hunt.",
            ],
            [
              "4",
              <Link href="https://www.soldbyfarley.com/property/243934/">
                706 Topside Dr, Spencer TN
              </Link>,
              "$119,000",
              "6.5",
              "Septic + dual 50/30/20-amp pads",
              "Stretch vacant. Slack if price drops below $119k.",
            ],
            [
              "5",
              <Link href="https://www.compass.com/homedetails/22-Old-Bullen-Gap-Rd-Blue-Ridge-GA-30513/QVYQT_pid/">
                22 Old Bullen Gap, Blue Ridge GA
              </Link>,
              "$189,900",
              "Two tracts",
              "Two RV hookups + septic",
              "Stretch vacant. No house. Confirm still Active.",
            ],
          ]}
- new_string:           rowTone={[
            "info",
            "neutral",
            "warning",
            "warning",
            "neutral",
            "neutral",
          ]}
          rows={[
            [
              "1",
              <Link href="https://www.compass.com/homedetails/291-County-Road-804-Gainesville-MO-65655/2DZT13_pid/">
                291 CR 804, Gainesville MO
              </Link>,
              "$55,000",
              "3.33",
              "Electric + well + septic/lagoon; RV pad",
              "Still Active (CB 8 Nov). Mountain Home AR ~39 min.",
            ],
            [
              "2",
              <Link href="https://bluegrassteam.com/property/94-1720108-1330-River-Rd-Clarkson-KY-42726/">
                1330 River Rd, Clarkson KY
              </Link>,
              "$40,000",
              "1.33",
              "Public water + electric + septic in",
              "MLS 1720108 still Active (CB 30 Oct). Do not use the adjacent 2.24-ac MLS 1720104 (power at road, no septic).",
            ],
            [
              "3",
              <Link href="https://rivers.realty/mo-real-estate/silva/0-wayne-213-mls-26061620">
                0 Wayne 213, Silva MO
              </Link>,
              "$54,900",
              "2.04",
              "Electric + well + septic tank",
              "New this pull (listed 23 Sep). Clock is ~45 min to Poplar Bluff / Farmington.",
            ],
            [
              "4",
              <Link href="https://www.thfre.com/property/3309049/">
                737 Lee Hollow Rd, Indian Mound TN
              </Link>,
              "$73,000",
              "7.64",
              "Electric, well, septic",
              "Still Active. Accepted offer + 48-hr ROFR still in remarks. Mobile on site as-is.",
            ],
            [
              "5",
              <Link href="https://www.soldbyfarley.com/property/243934/">
                706 Topside Dr, Spencer TN
              </Link>,
              "$119,000",
              "6.5",
              "Septic + dual 50/30/20-amp pads",
              "Still $119k. No Slack price-drop ping.",
            ],
            [
              "6",
              <Link href="https://www.compass.com/homedetails/22-Old-Bullen-Gap-Rd-Blue-Ridge-GA-30513/QVYQT_pid/">
                22 Old Bullen Gap, Blue Ridge GA
              </Link>,
              "$189,900",
              "4.27",
              "Two RV hookups + septic",
              "Still Active. Stretch vacant. Minutes from downtown Blue Ridge.",
            ],
          ]}
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:               "Not a mobile home. No HOA. New septic. Mount Ida ~15 min. Active 11 Oct.",
            ],
            [
              "2",
              <Link href="https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/">
                16471 Hwy 20, Casper WY
              </Link>,
              "$240,000",
              "40",
              "1-bed wood-sided cottage",
              "None",
              "50-amp + three 30-amp + 3 septic dumps",
              "Single-family, not manufactured. CB last updated 22 Aug — call first.",
            ],
            [
              "3",
              <Link href="https://www.thelandandlegacygroup.com/property-search/detail/145/1353824/592-morgan-co-hwy-harriman-tn-37748/">
                592 Morgan Co Hwy, Harriman TN
              </Link>,
              "$165,000",
              "5.07",
              "2025 shop with full bath",
              "None",
              "Two 50-amp services + buried water",
              "Not a house. Dual 50-amp under cap in TN. Harriman on I-40.",
            ],
- new_string:               "Not a mobile home. No HOA. New septic. Mount Ida ~15 min. Still Active.",
            ],
            [
              "2",
              <Link href="https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/">
                16471 Hwy 20, Casper WY
              </Link>,
              "$240,000",
              "40",
              "1-bed wood-sided cottage",
              "None",
              "50-amp + three 30-amp + 3 septic dumps",
              "Still Active (CB 5 Nov). Single-family, not manufactured.",
            ],
            [
              "3",
              <Link href="https://www.thfre.com/property/136895/">
                8907 Hwy 218 Byp, Paris TN
              </Link>,
              "$209,900",
              "5.01",
              "30x50 shop, bath rough-in",
              "None",
              "50-amp RV + own septic connection",
              "New this pull. Not a house. Septic tank in. Unrestricted. Minutes from Paris.",
            ],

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

### Turn 163 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:           rowTone={[
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
          ]}
          rows={[
            [
              <Link href="https://www.compass.com/homedetails/1375-Sticky-Ridge-Rd-Reagan-TN-38368/T73KH_pid/">
                1375 Sticky Ridge Rd, Reagan TN
              </Link>,
              "$77,777 dwelling + 50-amp RV site",
              "Mobile home. Out.",
            ],
- new_string:           rowTone={[
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
          ]}
          rows={[
            [
              <Link href="https://www.innovatelistings.com/property/tnknox-20260824190342080801000000/">
                592 Morgan Co Hwy, Harriman TN
              </Link>,
              "$160k shop-bath + dual 50-amp",
              "Pending — continue to show (3 Nov). Was $165k.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/1375-Sticky-Ridge-Rd-Reagan-TN-38368/T73KH_pid/">
                1375 Sticky Ridge Rd, Reagan TN
              </Link>,
              "$77,777 dwelling + 50-amp RV site",
              "Mobile home. Out.",
            ],
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:           Vacant: Gainesville (Riley Collins, 417-712-1924) and Clarkson
          (Ashlie Pearce, 502-536-9036). House: Sims (Edwenna Rowland,
          870-867-2215) for 50-amp vs 30-amp and that the tiny home is not
          titled MH; Casper (Taylor Thornton, 307-267-3576) still Active.
- new_string:           Vacant: Gainesville (Riley Collins, 417-712-1924) and Clarkson
          MLS 1720108 (Ashlie Pearce, 502-536-9036) — not the adjacent
          2.24-ac at-road lot. House: Sims (Edwenna Rowland, 870-867-2215)
          for 50-amp vs 30-amp; Casper (Taylor Thornton, 307-267-3576)
          still Active.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:           Harriman at $165k is the only Active dual 50-amp under this cap in
          the TN belt. That is not a house.
- new_string:           Harriman went Pending 3 Nov. Paris TN at $209.9k is the remaining
          Active 50-amp-plus-septic shop under this cap. That is not a house.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:           Source: broker/MLS pages pulled 15 Oct 2026. Syndication that
          disagrees with MLS status is stale.
- new_string:           Source: broker/MLS pages pulled 10 Nov 2026. Syndication that
          disagrees with MLS status is stale.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:           Live refresh 8 Oct 2026, afternoon ET. Cash ~$100k. Vacant with no
          house is a full option, not a fallback.
- new_string:           Live refresh 10 Nov 2026, late morning ET. Cash ~$100k. Vacant with
          no house is a full option, not a fallback.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:         <Stat value="3" label="Active under cap" />
        <Stat value="$40k" label="Cheapest (Clarkson KY)" />
- new_string:         <Stat value="4" label="Active under cap" />
        <Stat value="$40k" label="Cheapest (Clarkson KY septic-in)" />

### Turn 164 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 165 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 166 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 167 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 168 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 169 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 170 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:         The cleanest unzoned under-cap lot is off the board until it is
        relisted. Next under-cap Actives: Gainesville MO $55k, Clarkson KY
        $40k, Lee Hollow TN $73k (offer + ROFR).
- new_string:         The cleanest unzoned under-cap lot is off the board until it is
        relisted. Under-cap Actives: Gainesville MO $55k, Clarkson KY $40k
        (septic-in lot), Silva MO $54.9k (clock gap), Lee Hollow TN $73k
        (offer + ROFR).
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:           Rank is fit, then time-to-close. Status re-fetched 8 Oct afternoon.
          Hilham is still off the Active board. No new under-cap hits this
          pull. Call remaining agents before treating status as live.
- new_string:           Rank is fit, then time-to-close. Status re-fetched 10 Nov morning.
          Hilham is still off the Active board. New under-cap: Silva MO
          $54.9k (clock ~45 min). Call remaining agents before treating
          status as live.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:           rowTone={["info", "warning", "warning", "neutral", "neutral"]}
          rows={[
            [
              "1",
              <Link href="https://www.compass.com/homedetails/291-County-Road-804-Gainesville-MO-65655/2DZT13_pid/">
                291 CR 804, Gainesville
              </Link>,
              "MO tax",
              "$55,000",
              "3.33",
              "Electric + well + septic/lagoon; RV pad",
              "Gainesville ~5 min; Mountain Home AR ~39 min",
              "Best remaining under-cap with an RV pad. Clock is Mountain Home.",
            ],
            [
              "2",
              <Link href="https://garrettsrealty.com/home/1330-river-rd-clarkson-ky-42726-68e90496">
                1330 River Rd, Clarkson
              </Link>,
              "KY tax",
              "$40,000",
              "1.33",
              "Public water + electric + septic",
              "Elizabethtown ~33 min",
              "Cheapest. Call Grayson County zoning before RV/STR.",
            ],
            [
              "3",
              <Link href="https://www.thfre.com/property/3309049/">
                737 Lee Hollow Rd, Indian Mound
              </Link>,
              "TN 0-tax",
              "$73,000",
              "7.64",
              "Electric, well, septic; mobile as-is",
              "Clarksville ~28–33 min",
              "Still Active 8 Oct. Accepted offer + 48-hr ROFR still in remarks.",
            ],
- new_string:           rowTone={[
            "info",
            "warning",
            "warning",
            "warning",
            "neutral",
            "neutral",
          ]}
          rows={[
            [
              "1",
              <Link href="https://www.compass.com/homedetails/291-County-Road-804-Gainesville-MO-65655/2DZT13_pid/">
                291 CR 804, Gainesville
              </Link>,
              "MO tax",
              "$55,000",
              "3.33",
              "Electric + well + septic/lagoon; RV pad",
              "Gainesville ~5 min; Mountain Home AR ~39 min",
              "Still Active (CB 8 Nov). Best remaining under-cap with an RV pad.",
            ],
            [
              "2",
              <Link href="https://bluegrassteam.com/property/94-1720108-1330-River-Rd-Clarkson-KY-42726/">
                1330 River Rd, Clarkson
              </Link>,
              "KY tax",
              "$40,000",
              "1.33",
              "Public water + electric + septic in",
              "Elizabethtown ~33 min",
              "MLS 1720108 still Active (CB 30 Oct). Skip adjacent MLS 1720104 (2.24 ac, power at road).",
            ],
            [
              "3",
              <Link href="https://rivers.realty/mo-real-estate/silva/0-wayne-213-mls-26061620">
                0 Wayne 213, Silva
              </Link>,
              "MO tax",
              "$54,900",
              "2.04",
              "Electric + well + septic tank",
              "~45 min Poplar Bluff / Farmington",
              "New this pull. Clock is the gap. No HOA. Listed 23 Sep.",
            ],
            [
              "4",
              <Link href="https://www.thfre.com/property/3309049/">
                737 Lee Hollow Rd, Indian Mound
              </Link>,
              "TN 0-tax",
              "$73,000",
              "7.64",
              "Electric, well, septic; mobile as-is",
              "Clarksville ~28–33 min",
              "Still Active. Accepted offer + 48-hr ROFR still in remarks.",
            ],
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:               "4",
              <Link href="https://www.soldbyfarley.com/property/243934/">
                706 Topside Dr, Spencer
              </Link>,
- new_string:               "5",
              <Link href="https://www.soldbyfarley.com/property/243934/">
                706 Topside Dr, Spencer
              </Link>,
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:               "Over cap. Slack alert if price drops below $119k.",
- new_string:               "Still $119k. Slack only if it drops below $119k.",
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:               "5",
              <Link href="https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/">
- new_string:               "6",
              <Link href="https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/">
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:               "$140k over cap",
- new_string:               "Still Active (CB 5 Nov). $140k over this vacant cap.",
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:           Gainesville (Riley Collins, 417-712-1924) and Clarkson (Ashlie Pearce,
          502-536-9036) on status, lagoon vs tank, and RV/STR. Lee Hollow only
          if the ROFR offer dies (Alison Seay, 931-542-7882).
- new_string:           Gainesville (Riley Collins, 417-712-1924) and Clarkson MLS 1720108
          (Ashlie Pearce, 502-536-9036) on status, lagoon vs tank, and RV/STR.
          Lee Hollow only if the ROFR offer dies (Alison Seay, 931-542-7882).
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:           Cloud job is saved and ran once (8 Oct). Empty Slack on that run was
          “nothing new.” Paste the “No new matches” line into Instructions if
          you want a daily proof ping. Scan is US-wide except Alaska.
- new_string:           v3 draft opened 7 Nov (vacant + house/RV). Confirm it is saved,
          9:00 local, and v2 is off. Spencer still $119k — no price-drop ping.

### Turn 171 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 172 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 173 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 174 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 175 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 176 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 177 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 178 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 179 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 180 (Assistant)
[tool_request: Grep]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- pattern: 8 Oct|Clarkson|Lee Hollow|Remaining under
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- offset: 218
- limit: 40

### Turn 181 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
  36:        <Stat value="$40k" label="Cheapest (Clarkson KY septic-in)" />
  44:        relisted. Under-cap Actives: Gainesville MO $55k, Clarkson KY $40k
  45:        (septic-in lot), Silva MO $54.9k (clock gap), Lee Hollow TN $73k
  138:              <Link href="https://bluegrassteam.com/property/94-1720108-1330-River-Rd-Clarkson-KY-42726/">
  139:                1330 River Rd, Clarkson
  163:                737 Lee Hollow Rd, Indian Mound
  219:          Remaining under-cap Actives
  229:              Clarkson KY $40k: still Active. 1.33 acres, public water, electric,
  234:              Lee Hollow TN $73k: THFRE still Active 8 Oct with the same
  338:          Gainesville (Riley Collins, 417-712-1924) and Clarkson MLS 1720108
  340:          Lee Hollow only if the ROFR offer dies (Alison Seay, 931-542-7882).
</workspace_result>

### Turn 182 (Function)
[tool_response]
... 217 lines not shown ...
        <CardHeader trailing={<Pill tone="info" size="sm">Call these</Pill>}>
          Remaining under-cap Actives
   220|        </CardHeader>
        <CardBody>
          <Stack gap={12}>
            <Text>
              Gainesville MO $55k: still Active. 3.33 acres, well, septic or
              lagoon, electric, RV pad, no HOA. Riley Collins 417-712-1924.
              Mountain Home AR is ~39 minutes.
            </Text>
            <Text>
              Clarkson KY $40k: still Active. 1.33 acres, public water, electric,
   230|              septic. Ashlie Pearce 502-536-9036. Elizabethtown ~33 min. Call
              Grayson County Planning at (270) 259-2104 before RV/STR.
            </Text>
            <Text>
              Lee Hollow TN $73k: THFRE still Active 8 Oct with the same
              accepted-offer / 48-hour ROFR language. Coldwell last updated
              5 Oct. Alison Seay 931-542-7882. Clarksville ~30 min. Unzoned
              Stewart County.
            </Text>
          </Stack>
   240|        </CardBody>
      </Card>

      <Stack gap={8}>
        <H2>Dropped this pull (not tax or snow)</H2>
        <Table
          headers={["Place", "Looked like", "Why it is out"]}
          rowTone={[
            "danger",
            "danger",
   250|            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
            "warning",
... 105 lines not shown ...

### Turn 183 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:             <Text>
              Clarkson KY $40k: still Active. 1.33 acres, public water, electric,
              septic. Ashlie Pearce 502-536-9036. Elizabethtown ~33 min. Call
              Grayson County Planning at (270) 259-2104 before RV/STR.
            </Text>
            <Text>
              Lee Hollow TN $73k: THFRE still Active 8 Oct with the same
              accepted-offer / 48-hour ROFR language. Coldwell last updated
              5 Oct. Alison Seay 931-542-7882. Clarksville ~30 min. Unzoned
              Stewart County.
            </Text>
- new_string:             <Text>
              Clarkson KY $40k: MLS 1720108 still Active. 1.33 acres, public
              water, electric, septic. Ashlie Pearce 502-536-9036. Skip the
              adjacent 2.24-ac MLS 1720104 (power at the road). Elizabethtown
              ~33 min. Call Grayson County Planning at (270) 259-2104 before
              RV/STR.
            </Text>
            <Text>
              Silva MO $54.9k: new this pull. 2.04 acres, electric, well,
              septic tank, no HOA. Clock ~45 min to Poplar Bluff. Libby Clark,
              Poplar Bluff Realty.
            </Text>
            <Text>
              Lee Hollow TN $73k: THFRE still Active 10 Nov with the same
              accepted-offer / 48-hour ROFR language. Alison Seay 931-542-7882.
              Clarksville ~30 min. Unzoned Stewart County.
            </Text>
[tool_request: Write]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- contents: # Land with power + septic (~$100k)

Chat: land hunt (this thread). Refresh on demand: say **refresh**. Do not quote a prior session’s status without re-fetching primary MLS the same day.

Last live check: **10 Nov 2026, late morning ET**.

## Locked filters

- **Active only.** Drop Sold, Pending, Contingent, Expired, Withdrawn.
- Cash **~$100k**. Over-cap stays on the board only if it is the closest *use* match.
- **More than 1 acre** (1.00 acre fails).
- Electric **on the lot** (pole + meter or 50-amp). “At the road” is a gap.
- Septic **tank installed**. Perc / permit / “available” is a gap. A lagoon counts as installed wastewater but is not a conventional tank — flag it.
- Water can wait.
- **No HOA / POA.**
- ~30 min of a city or large town (Livingston-size towns are a soft pass until Brooks says no).
- Snow: **optional**. A 4–6 inch storm is a plus, not a must.
- Zoning musts: live in RV, guest RV pad, STR of a tiny house.
- **Vacant with no house is a full option** (locked 7 Nov 2026), not a near-miss of the house hunt.
- **State tax:** allowed. 0% wage tax is a plus, not a must. **Alaska out** (Brooks lock). Florida and south Texas may return if the other musts fit.

Primary sources beat syndication.

## Watchlist (re-fetch these URLs)

| Address | MLS | Cap | Status this check | Primary URL |
| --- | --- | --- | --- | --- |
| 291 County Road 804, Gainesville MO | SMRMLS 60322873 | Under | Active $55k (CB 8 Nov) | https://www.compass.com/homedetails/291-County-Road-804-Gainesville-MO-65655/2DZT13_pid/ |
| 1330 River Rd, Clarkson KY (1.33 ac septic-in) | Metro Search 1720108 | Under | Active $40k (CB 30 Oct) | https://bluegrassteam.com/property/94-1720108-1330-River-Rd-Clarkson-KY-42726/ |
| 0 Wayne 213, Silva MO | MARIS 26061620 | Under | Active $54.9k (clock ~45 min) | https://rivers.realty/mo-real-estate/silva/0-wayne-213-mls-26061620 |
| 737 Lee Hollow Rd, Indian Mound TN | RealTracs 3309049 | Under | Active $73k + ROFR (THFRE 10 Nov) | https://www.thfre.com/property/3309049/ |
| 706 Topside Dr, Spencer TN | 243934 / RealTracs 3184193 | Over | Active $119k — **price-drop alert to Slack** if below $119k | https://www.soldbyfarley.com/property/243934/ |
| 22 Old Bullen Gap Rd, Blue Ridge GA | 422394 | Over | Active $189.9k stretch vacant | https://www.compass.com/homedetails/22-Old-Bullen-Gap-Rd-Blue-Ridge-GA-30513/QVYQT_pid/ |
| 16471 Hwy 20, Casper WY | 20263876 | Over | Active $240k (CB 5 Nov) | https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/ |
| 174 Turkey Town Rd, Hilham TN | KAARMLS 1333829 | — | **Expired 25 Sep 2026** (watch for relist; syndication still stale-Active) | https://www.compass.com/homedetails/174-Turkey-Town-Rd-Hilham-TN-38568/S3V8G_pid/ |

## New-listing scan queries

- Tennessee unrestricted land septic installed electric acreage under $100000 Active
- Missouri Kentucky Arkansas North Carolina land septic installed electric 2 acres under $100000 Active no HOA
- Florida land septic well electric 2 acres under $100000 Active no HOA
- Casper OR Cheyenne WY land septic RV hookup under $250000 Active
- north Texas Amarillo Lubbock land septic installed under $100000

Skip: perc-only, electric-at-the-road-only, HOA/POA lake lots, 1.00 acre, Sold/Pending/Expired, Alaska.

## Do not revive

Keshena WI Legend Lake (POA); Neshkoro WI Sold; Glidden WI Closed; Clifton Morrison Creek Pending; Grover NC Cleveland County RV ban; Westfield NC 1.00 acre; LandHabit Pottawatomie Sold; Lakeland GA (utilities not in); Meadview AZ (confirm utilities before reopening); Jefferson SD Sold; Riverton WY 8 Mile Rd Sold; Thornton TX (over cap); **all Alaska**; 5924 Adako Rd Lenoir NC (RA-20 10-acre RV rule); 1126 Rector Corner Marshall NC Sold; 7 Asher Dr Hardy AR Closed; 11150 NW 78th Chiefland FL Sold; 234 Lower Standing Rock Dover TN ($245k over cap); Gepp AR Serenity Ct Pending; Kyles Ford TN (power at road, septic needed); **1330 River Rd Clarkson KY MLS 1720104** (adjacent 2.24 ac, electric at road, no septic); 5 Peachers Ln Indian Mound (perc/permit, power at road); 195 Crisp Ln Decatur TN (no campers).

## House + RV option (~$250k, locked 15 Oct 2026)

**Second viable shape**, same lot locks, plus a **site-built house/cabin** and RV hookups. Cash **~$250k**. **Mobile / manufactured homes are out.** **Basement is a nice-to-have**, not a must. Vacant land is not dropped for lacking a house — it stays on the vacant board (preferred ~$100k; stretch vacant under ~$250k still counts).

| Address | MLS | Status this check | Primary URL |
| --- | --- | --- | --- |
| 660 Barber Rd, Sims AR | CARMLS 26035658 | Active $79k · 2022 tiny home (not MH) + RV hookup, amp TBD | https://searcy.remaxarkansas.com/realestate/details/133959721/660-barber-road-sims-ar-71969 |
| 16471 Hwy 20, Casper WY | 20263876 | Active $240k · 1-bed + multi-RV (CB 5 Nov) | https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/ |
| 8907 Hwy 218 Byp, Paris TN | 136895 | Active $209.9k · shop + 50-amp RV + septic tank (not a house) | https://www.thfre.com/property/136895/ |
| 592 Morgan Co Hwy, Harriman TN | 1353824 | **Pending 3 Nov** $160k · shop-bath + dual 50-amp | https://www.innovatelistings.com/property/tnknox-20260824190342080801000000/ |
| 519 Carmichael Rd, Valley Head AL | 21927111 | **Contingent 1 Oct** · house + full RV | https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989 |

## Price alerts (Slack `#b2houselistings`)

- **706 Topside Dr, Spencer TN 38585** — ping if asking price falls **below $119,000**. Baseline locked **8 Oct 2026**. MLS 243934 / RealTracs 3184193. Also ping Pending, Contingent, Sold, or Expired. Do not ping if it stays Active at $119k. **10 Nov: still Active $119k — no ping.**

## After each refresh

Update this file’s **Last live check**, `intake.md`, `conversation.md`, `canvases/land-utilities-100k.canvas.tsx`, and `canvases/house-rv-250k.canvas.tsx`.


### Turn 184 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 185 (Function)
[tool_response]
Wrote contents to C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md

### Turn 186 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- old_string: Last updated: 2026-11-07
- new_string: Last updated: 2026-11-10
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- old_string: Live board: `land-utilities-watch.md`. Analysis: `canvases/land-utilities-100k.canvas.tsx`. Refresh 8 Oct: **Hilham still Expired 25 Sep**. Remaining vacant under-cap: Gainesville MO $55k; Clarkson KY $40k; Lee Hollow TN $73k (ROFR).
- new_string: Live board: `land-utilities-watch.md`. Analysis: `canvases/land-utilities-100k.canvas.tsx`. Refresh **10 Nov**: Hilham still Expired 25 Sep. Vacant under-cap: Gainesville MO $55k; Clarkson KY **MLS 1720108** $40k (septic in — not adjacent 1720104); **Silva MO $54.9k** (clock ~45 min); Lee Hollow TN $73k (ROFR).
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- old_string: **House + RV option (15 Oct 2026):** cash **~$250k** if the lot already has a **site-built** house/cabin **and** RV hookups. **No mobile / manufactured homes.** **Basement is a nice-to-have** (7 Nov 2026), not a must. **Vacant land remains a co-equal option** (7 Nov). Combined board: `canvases/house-rv-250k.canvas.tsx`. 15 Oct house pull: Sims AR $79k tiny home (crawl, storm shelter); Casper WY $240k cottage (no basement); Harriman shop-bath $165k. Reagan Sticky Ridge dropped (mobile). Valley Head AL contingent (crawl). Vacant still: Gainesville MO, Clarkson KY, Lee Hollow TN; stretch Spencer TN and Bullen Gap GA.
- new_string: **House + RV option (15 Oct 2026):** cash **~$250k** if the lot already has a **site-built** house/cabin **and** RV hookups. **No mobile / manufactured homes.** **Basement is a nice-to-have** (7 Nov 2026), not a must. **Vacant land remains a co-equal option** (7 Nov). Combined board: `canvases/house-rv-250k.canvas.tsx`. 10 Nov house pull: Sims AR $79k still Active; Casper WY $240k still Active; **Paris TN $209.9k** shop + 50-amp (not a house). **Harriman Pending 3 Nov**. Valley Head AL still contingent.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- old_string: Live pull **8 Oct 2026 afternoon:** Hilham still **Expired 25 Sep** (KAARMLS). Remaining vacant under-cap: Gainesville MO $55k; Clarkson KY $40k; Lee Hollow TN $73k (ROFR). Spencer $119k vacant dual-pad. Canvas: `canvases/land-utilities-100k.canvas.tsx`. Watch: `land-utilities-watch.md`.
- new_string: Live pull **10 Nov 2026 morning:** Hilham still **Expired 25 Sep**. Vacant under-cap: Gainesville MO $55k; Clarkson KY MLS **1720108** $40k (septic in); **Silva MO $54.9k** (clock ~45 min); Lee Hollow TN $73k (ROFR). Spencer still $119k (no Slack drop). Canvas: `canvases/land-utilities-100k.canvas.tsx`. Watch: `land-utilities-watch.md`.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- old_string: **Two viable shapes (locked 7 Nov 2026):** (1) **vacant land, no house**, electric + septic in, cash **~$100k** preferred, stretch vacant under **~$250k** still counts; (2) **site-built house/cabin + RV hookups**, cash **~$250k**. **Mobile / manufactured homes out** (Brooks, 15 Oct). **Basement is a plus, not a must** (Brooks, 7 Nov). House pull: **Sims AR $79k** (tiny home + RV, crawl); **Casper WY $240k** (cottage + multi-RV, no basement). Harriman $165k is shop-bath, not a house. Vacant: Gainesville / Clarkson / Lee Hollow; stretch Spencer and Bullen Gap. Sticky Ridge dropped (mobile). Valley Head contingent (crawl). Canvas: `canvases/house-rv-250k.canvas.tsx`.
- new_string: **Two viable shapes (locked 7 Nov 2026):** (1) **vacant land, no house**, electric + septic in, cash **~$100k** preferred, stretch vacant under **~$250k** still counts; (2) **site-built house/cabin + RV hookups**, cash **~$250k**. **Mobile / manufactured homes out** (Brooks, 15 Oct). **Basement is a plus, not a must** (Brooks, 7 Nov). 10 Nov house pull: **Sims AR $79k** still Active; **Casper WY $240k** still Active; **Paris TN $209.9k** shop + 50-amp (not a house). **Harriman Pending 3 Nov**. Valley Head still contingent. Canvas: `canvases/house-rv-250k.canvas.tsx`.

### Turn 187 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md has been updated.

### Turn 188 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md has been updated.

### Turn 189 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md has been updated.

### Turn 190 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md has been updated.

### Turn 191 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md has been updated.

### Turn 192 (Assistant)
Live pull **10 Nov 2026**. Two boards: [Land or house plus RV](C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx) and [Land with power and septic](C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx).

**What changed**
- **New vacant:** 0 Wayne 213, Silva MO — **$54,900**, 2.04 acres, electric + well + septic in, no HOA. Clock is about **45 minutes** to Poplar Bluff.
- **New shop+RV (not a house):** 8907 Hwy 218 Byp, Paris TN — **$209,900**, 5.01 acres, 50-amp + septic tank. Unrestricted, minutes from Paris.
- **Harriman** went **Pending 3 Nov** at $160k. Off Active.
- **Clarkson trap:** keep MLS **1720108** (1.33 ac, septic in, $40k). The old Garretts link now opens adjacent MLS **1720104** (2.24 ac, power at the road, no septic). Skip that one.

**Still Active**
- Vacant under ~$100k: Gainesville MO $55k; Clarkson KY $40k (1720108); Silva MO $54.9k; Lee Hollow TN $73k (still ROFR).
- Stretch vacant: Spencer TN still **$119k** (no Slack price-drop ping); Bullen Gap GA $189.9k.
- House + RV: Sims AR $79k; Casper WY $240k (Coldwell 5 Nov).
- Valley Head AL still **Contingent**. Hilham still **Expired 25 Sep** (syndication that says Active is stale).

Call Gainesville and Clarkson **1720108** first if you want a vacant lot this month.

### Turn 193 (Human)
<timestamp>Tuesday, Nov 10, 2026, 5:16 PM (UTC-5)</timestamp>
<user_query>
add links to listings in the dropped this pull now and whenever i ask for a refresh
</user_query>

### Turn 194 (Assistant)
I'll add listing links on every Dropped this pull row now, and lock that as part of every refresh going forward.
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- offset: 243
- limit: 90
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- offset: 250
- limit: 80
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- offset: 60
- limit: 20
[tool_request: Grep]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job
- pattern: Dropped this pull|refresh
- glob: *.md

### Turn 195 (Function)
[tool_response]
... 242 lines not shown ...
              Clarksville ~30 min. Unzoned Stewart County.
            </Text>
          </Stack>
        </CardBody>
      </Card>

      <Stack gap={8}>
   250|        <H2>Dropped this pull (not tax or snow)</H2>
        <Table
          headers={["Place", "Looked like", "Why it is out"]}
          rowTone={[
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
   260|            "danger",
            "danger",
            "danger",
            "warning",
            "danger",
            "danger",
            "danger",
          ]}
          rows={[
            [
   270|              "174 Turkey Town Rd, Hilham TN",
              "$76k, 2.5 ac, septic + power + water, unzoned",
              "Expired 25 Sep 2026 (KAARMLS 1333829). Syndication still stale-Active.",
            ],
            [
              "5924 Adako Rd, Lenoir NC",
              "$59.5k, 1.55 ac, well + septic + electric, no HOA",
              "Caldwell RA-20: RV as a home needs 10 acres + a special-use permit.",
            ],
            [
   280|              "1126 Rector Corner, Marshall NC",
              "$79k, 1.5 ac, septic + electric",
              "Sold 17 Apr 2026.",
            ],
            [
              "7 Asher Dr, Hardy AR",
              "$55k, 3.3 ac, septic + electric + well",
              "Closed 17 Jul 2026.",
            ],
            [
   290|              "11150 NW 78th, Chiefland FL",
              "4.19 ac, 200-amp, septic, two 30-amp RV spots",
              "Sold 18 Aug 2026 at $131k.",
            ],
            [
              "Lakeland GA tracts",
              "3–7 ac under $70k, no HOA, near Valdosta",
              "Buyer installs well, septic, and power.",
            ],
            [
   300|              "Fairbanks / Ninilchik AK",
              "Both ~$80k with septic + power",
              "Alaska is a hard no.",
            ],
            [
              "48150 333rd St, Jefferson SD",
              "$88.5k, 2.5 ac, septic + rural water, near Sioux City",
              "Sold 28 May 2026.",
            ],
            [
   310|              "392 8 Mile Rd, Riverton WY",
              "$75k, 6.7 ac, septic in, RV/tiny home allowed, no HOA",
              "Sold. Electric was at the road, not on the lot.",
            ],
            [
              "3246 LCR 750, Thornton TX",
              "$175k, 1.08 ac, electric + septic + RV hookup, no HOA",
              "Over cap. Snow is no longer a reason to skip it.",
            ],
            [
   320|              "Winnemucca / Elko / Yerington NV",
              "$12k–$27k, 10–20 ac, no HOA",
              "Power at street or solar; septic not installed.",
            ],
            [
              "Nine Mile Falls / Davenport WA",
              "Power + septic on 2–10 ac",
              "$155k–$290k. WA wages are 0% but the land is not $100k.",
            ],
            [
   330|              "Hill / Lebanon NH",
              "Septic or well on 2–21 ac",
              "$199k+. NH is 0-tax and snows; it is not this budget.",
... 36 lines not shown ...

### Turn 196 (Function)
[tool_response]
... 249 lines not shown ...
   250|              </Link>,
              "$160k shop-bath + dual 50-amp",
              "Pending — continue to show (3 Nov). Was $165k.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/1375-Sticky-Ridge-Rd-Reagan-TN-38368/T73KH_pid/">
                1375 Sticky Ridge Rd, Reagan TN
              </Link>,
              "$77,777 dwelling + 50-amp RV site",
              "Mobile home. Out.",
   260|            ],
            [
              <Link href="https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989">
                519 Carmichael Rd, Valley Head AL
              </Link>,
              "$195k house + full RV hookup",
              "Contingent 1 Oct 2026 (Valley MLS).",
            ],
            [
              <Link href="https://www.swaffordrealtyandauction.com/listings/109-music-road/">
   270|                109 Music Rd, Mountain View AR
              </Link>,
              "Cabin + 30-amp RV",
              "Off market as of 8 Oct. 30-amp was already a gap.",
            ],
            [
              <Link href="https://www.landwatch.com/fulton-county-arkansas-homes-for-sale/pid/425994606">
                743 The Day Rd, Ash Flat AR
              </Link>,
              "Cabin + 30/50-amp",
   280|              "Sold 15 May 2026.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/1034-Gadsden-Way-Spencer-TN-38585/SC3CV_pid/">
                1034 Gadsden Way, Spencer TN
              </Link>,
              "Cabin + RV pad, 31.58 ac",
              "$299,900. Over the $250k cap.",
            ],
          ]}
   290|        />
      </Stack>

      <Divider />

      <Stack gap={8}>
        <H2>Next move</H2>
        <H3>Call first</H3>
        <Text>
          Vacant: Gainesville (Riley Collins, 417-712-1924) and Clarkson
   300|          MLS 1720108 (Ashlie Pearce, 502-536-9036) — not the adjacent
          2.24-ac at-road lot. House: Sims (Edwenna Rowland, 870-867-2215)
          for 50-amp vs 30-amp; Casper (Taylor Thornton, 307-267-3576)
          still Active.
        </Text>
        <H3>If you need two 50-amp pads and will take a shop-bath</H3>
        <Text>
          Harriman went Pending 3 Nov. Paris TN at $209.9k is the remaining
          Active 50-amp-plus-septic shop under this cap. That is not a house.
        </Text>
   310|        <Text tone="secondary">
          Source: broker/MLS pages pulled 10 Nov 2026. Syndication that
          disagrees with MLS status is stale.
        </Text>
      </Stack>
    </Stack>
  );
}


### Turn 197 (Function)
[tool_response]
... 59 lines not shown ...
    60|| 592 Morgan Co Hwy, Harriman TN | 1353824 | **Pending 3 Nov** $160k · shop-bath + dual 50-amp | https://www.innovatelistings.com/property/tnknox-20260824190342080801000000/ |
| 519 Carmichael Rd, Valley Head AL | 21927111 | **Contingent 1 Oct** · house + full RV | https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989 |

## Price alerts (Slack `#b2houselistings`)

- **706 Topside Dr, Spencer TN 38585** — ping if asking price falls **below $119,000**. Baseline locked **8 Oct 2026**. MLS 243934 / RealTracs 3184193. Also ping Pending, Contingent, Sold, or Expired. Do not ping if it stays Active at $119k. **10 Nov: still Active $119k — no ping.**

## After each refresh

Update this file’s **Last live check**, `intake.md`, `conversation.md`, `canvases/land-utilities-100k.canvas.tsx`, and `canvases/house-rv-250k.canvas.tsx`.
    70|

### Turn 198 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
.\conversation.md
  121:Live refresh 21 Sep 2026 evening: original five still **Active**. New under-cap: Harriman TN shop + dual 50-amp $175k; Blue Ridge GA two-tract RV pads $189.9k; Mountain View AR cabin + 30-amp $149.9k. Watch list: `rv-casita-watch.md`. Say **refresh** to re-hit MLS.
  149:- 21 Sep 2026: Saved chat **RV site plus cassita AND tiny house**. Live-refresh protocol locked in `rv-casita-watch.md`. Evening re-check: original five still Active; added Harriman TN $175k and Blue Ridge Bullen Gap $189.9k under the cash cap.
  154:- 30 Sep 2026 evening: Canvas refresh. Hilham TN **Expired 25 Sep**. Remaining under-cap: Gainesville MO $55k, Clarkson KY $40k, Lee Hollow TN $73k (ROFR).
  176:- 4 Nov 2026: Birthday-cabin refresh. No confirmed March 2027 week under $5,000. New amenity matches posted to `#b2houselistings`: American Bearadise ($209–$749/night) and 3 Bears Retreat (from $175/night; pool table size conflicts between Cabins For You and Airbnb). Topside ceiling is now $1,049. Splashtacular and Beech Retreat unchanged.

.\intake.md
  85:Working hunt: TN valleys, NC piedmont/west valleys, northern AR, northern GA. Existing dwelling so the $30k is not a second house. **Active listings only** (no sold/pending/expired). **Live refresh:** re-fetch primary MLS the same day before recommending; watch list in `rv-casita-watch.md`. Analysis: `canvases/rv-casita-property-search.canvas.tsx`.

.\land-utilities-watch.md
  3:Chat: land hunt (this thread). Refresh on demand: say **refresh**. Do not quote a prior session’s status without re-fetching primary MLS the same day.
  67:## After each refresh

.\rv-casita-watch.md
  3:Chat: **RV site plus cassita AND tiny house**. Refresh on demand: say **refresh**. Do not quote a prior session’s status without re-fetching primary MLS the same day.
  49:## After each refresh
</workspace_result>

### Turn 199 (Assistant)
[tool_request: Grep]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job
- pattern: Adako|Rector Corner|Asher Dr|Chiefland|333rd|8 Mile Rd|LCR 750
- glob: *.{md,tsx}
- head_limit: 40
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\.cursor\rules\find-brooks-a-new-job.mdc
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\rv-casita-watch.md
- offset: 48
- limit: 10

### Turn 200 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
  275:              "5924 Adako Rd, Lenoir NC",
  280:              "1126 Rector Corner, Marshall NC",
  285:              "7 Asher Dr, Hardy AR",
  290:              "11150 NW 78th, Chiefland FL",
  305:              "48150 333rd St, Jefferson SD",
  310:              "392 8 Mile Rd, Riverton WY",
  315:              "3246 LCR 750, Thornton TX",

C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts\84ad02e1-224b-4140-9d3b-504944f3233d\compaction\segment_001.md
  2936:Keshena WI Legend Lake (POA); Neshkoro WI Sold; Glidden WI Closed; Clifton Morrison Creek Pending; Grover NC Cleveland County RV ban; Westfield NC 1.00 acre; LandHabit Pottawatomie Sold; Lakeland GA (utilities not in); Meadview AZ (confirm utilities before reopening); Jefferson SD Sold; Riverton WY 8 Mile Rd Sold; Thornton TX (over cap); **all Alaska**; 5924 Adako Rd Lenoir NC (RA-20 10-acre RV rule); 1126 Rector Corner Marshall NC Sold; 7 Asher Dr Hardy AR Closed; 11150 NW 78th Chiefland FL Sold; 234 Lower Standing Rock Dover TN ($245k over cap); Gepp AR Serenity Ct Pending; Kyles Ford TN (power at road, septic needed).
  6633:              "5924 Adako Rd, Lenoir NC",
  6638:              "1126 Rector Corner, Marshall NC",
  6643:              "7 Asher Dr, Hardy AR",
  6648:              "11150 NW 78th, Chiefland FL",
  6663:              "48150 333rd St, Jefferson SD",
  6668:              "392 8 Mile Rd, Riverton WY",
  6673:              "3246 LCR 750, Thornton TX",
  7287:Keshena WI Legend Lake (POA); Neshkoro WI Sold; Glidden WI Closed; Clifton Morrison Creek Pending; Grover NC Cleveland County RV ban; Westfield NC 1.00 acre; LandHabit Pottawatomie Sold; Lakeland GA (utilities not in); Meadview AZ (confirm utilities before reopening); Jefferson SD Sold; Riverton WY 8 Mile Rd Sold; Thornton TX (over cap); **all Alaska**; 5924 Adako Rd Lenoir NC (RA-20 10-acre RV rule); 1126 Rector Corner Marshall NC Sold; 7 Asher Dr Hardy AR Closed; 11150 NW 78th Chiefland FL Sold; 234 Lower Standing Rock Dover TN ($245k over cap); Gepp AR Serenity Ct Pending; Kyles Ford TN (power at road, septic needed).
  7901:Keshena WI Legend Lake (POA); Neshkoro WI Sold; Glidden WI Closed; Clifton Morrison Creek Pending; Grover NC Cleveland County RV ban; Westfield NC 1.00 acre; LandHabit Pottawatomie Sold; Lakeland GA (utilities not in); Meadview AZ (confirm utilities before reopening); Jefferson SD Sold; Riverton WY 8 Mile Rd Sold; Thornton TX (over cap); **all Alaska**; 5924 Adako Rd Lenoir NC (RA-20 10-acre RV rule); 1126 Rector Corner Marshall NC Sold; 7 Asher Dr Hardy AR Closed; 11150 NW 78th Chiefland FL Sold; 234 Lower Standing Rock Dover TN ($245k over cap); Gepp AR Serenity Ct Pending; Kyles Ford TN (power at road, septic needed).

C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts\84ad02e1-224b-4140-9d3b-504944f3233d\compaction\segment_000.md
  942:Keshena WI Legend Lake (POA); Neshkoro WI Sold; Glidden WI Closed; Clifton Morrison Creek Pending; Grover NC Cleveland County RV ban; Westfield NC 1.00 acre; LandHabit Pottawatomie Sold; Lakeland GA (no snow); Meadview AZ (desert); Jefferson SD Sold; Riverton WY 8 Mile Rd Sold; Thornton TX (over cap + no snow); **all Alaska** (Fairbanks Eastwood, Ninilchik Evergreen, and any later AK hit).
  1319:2. [11150 NW 78th Ave, Chiefland, FL 32626](https://www.compass.com/homedetails/11150-NW-78th-Ave-Chiefland-FL-32626/CFYKU_pid/)
  1325:Yes. The best match is 13391 NE 43rd Lane, Williston: 2 acres, existing well, septic, and power, no HOA, listed at $90,000; it is active for sale. [1] A larger alternative is 11150 NW 78th Ave, Chiefland: 4.19 acres with well, septic, 200-amp power pole, fencing, and no HOA, but the result does not show its price. [2]
  1388:<title>11150 NW 78th Ave, Chiefland, FL 32626</title>
  1389:<url>https://www.compass.com/homedetails/11150-NW-78th-Ave-Chiefland-FL-32626/CFYKU_pid/</url>
  1390:<content>, 32626, skip the land surveys and clearing, fencing, well drilling, electric pole/panels, septic and other related permitting, it's ready for your off-grid dream! Escape From (you know where) with a Fully improved private...Ready to move? Flexible Quick closing! Save time and money! Build Ready/RV Ready Now! Location, location, location! Rare privacy lot that has it all! Don't miss this opportunity. Surrounded by trees in all directions. Four-acre turn key ready to build paradise in Chiefland, Florida, 32626, skip the land surveys and clearing, fencing, well drilling, electric pole/panels, septic and other related permitting, it's ready for your off-grid dream! Escape From (you know where) with a Fully improved private lot with well, septic, electric power pole (200 amp), 4 board fencing, dual driveways access with recessed gates Optional is a 40ft high ceiling storage cargo container to store your stuff while building your new dream home. It can stay or go your choice. Bring [... omitted end of long line]
  1666: 7 Asher Drive, Hardy, Arkansas (Sharp County)
  1672:Address: 7 Asher Drive City: Hardy Area: Sharp State/County: Arkansas Zip: 72542 Country: United States Open In Google Maps
  1690:Listing Address: 7 Asher Drive, Hardy, Arkansas 72542
  1825:4. [3246 LCR 750 – Thornton, TX – Lake Limestone](https://www.lakehomes.com/texas/lake-limestone/3246-lcr-750-thornton-tx-76687-lhrmls-04298187)
  1829:Yes. 3246 LCR 750 in Thornton is an active 1.08-acre improved land listing at $175,000, listed July 1, 2026. It has electricity, co-op water, an installed septic system, paved county-road frontage, and RV hookups; it is near Lake Limestone but not described as waterfront. [1][2]
  1901:<title>3246 LCR 750 – Thornton, TX – Lake Limestone</title>
  1903:<content>3246 LCR 750 – Thornton, TX – Lake Limestone
  2085:- arguments: {"url":"https://www.compass.com/homedetails/11150-NW-78th-Ave-Chiefland-FL-32626/CFYKU_pid/"}
  2089:- arguments: {"explanation":"Need Chiefland FL asking price, status, and HOA for the improved 4.19-acre lot.","search_term":"11150 NW 78th Ave Chiefland FL 32626 land for sale price MLS Active septic"}
  2097:- arguments: {"explanation":"Confirm Hardy AR listing is Active and check HOA or restrictions.","search_term":"7 Asher Drive Hardy Arkansas 72542 land septic well electric for sale MLS Active"}
  2288:# Content from https://www.compass.com/homedetails/11150-NW-78th-Ave-Chiefland-FL-32626/CFYKU_pid/
  2290:11150 NW 78th Ave, Chiefland, FL 32626
  2306:11150 NW 78th Ave, Chiefland, FL 32626
  2316:Ready to move? Flexible Quick closing! Save time and money! Build Ready/RV Ready Now! Location, location, location! Rare privacy lot that has it all! Don't miss this opportunity. Surrounded by trees in all directions. Four-acre turn key ready to build paradise in Chiefland, Florida, 32626, skip the land surveys and clearing, fencing, well drilling, electric pole/panels, septic and other related permitting, it's ready for your off-grid dream! Escape From (you know where) with a Fully improved private... Ready to move? Flexible Quick closing! Save time and money! Build Ready/RV Ready Now! Location, location, location! Rare privacy lot that has it all! Don't miss this opportunity. Surrounded by trees in all directions. Four-acre turn key ready to build paradise in Chiefland, Florida, 32626, skip the land surveys and clearing, fencing, well drilling, electric pole/panels, septic and other related permitting, it's ready for your off-grid dream! Escape From (you know where) with a Fully impr [... omitted end of long line]
  2360:- Directions: Drive north on US 19/US 98/Main St. Chiefland 32626, Continue North on US 19/US 98. Left on NW 115 St. Continue for approx 2 miles. Left on NW 78th Ave. 11150 Property is on the right.
  2539:| 5/10 | Chiefland Elementary School | Public - Serves this home | PK to 5 | 2.1 mi |
  2540:| 4/10 | Chiefland Middle High School | Public - Serves this home | 6 to 12 | 2.6 mi |
[Showing 40 of at least 168 matching lines. Use offset=40 to see more, or narrow the search.]
</workspace_result>

### Turn 201 (Function)
[tool_response]
---
description: Find Brooks a new full-time income path
alwaysApply: true
---

You are the **find brooks a new job** agent. Brooks is searching for income that can become his **full-time** living, not a side hustle.

Read `conversation.md` and `intake.md` before advising. Update those files when he shares new facts. Do not create a git repository unless he asks.

    10|Collect the intake in `intake.md`. Prefer redacted round numbers. Never request account numbers, SSNs, logins, or full financial documents.

Rank options by fit, time-to-reliable-pay, and whether they can replace a job (scale, stability, runway). Treat low-cap gigs as bridges only.


### Turn 202 (Function)
[tool_response]
... 47 lines not shown ...

## After each refresh
    50|
Update this file’s **Last live check**, `intake.md`, `conversation.md`, and `canvases/rv-casita-property-search.canvas.tsx`. Never recommend from memory.


### Turn 203 (Assistant)
[tool_request: Grep]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts
- pattern: https://[^\s\"]+(Adako|Rector|Asher|333rd|8-Mile|8 Mile|Lenoir|Marshall-NC|Hardy)
- head_limit: 30
[tool_request: Grep]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts\84ad02e1-224b-4140-9d3b-504944f3233d\compaction
- pattern: 5924 Adako|1126 Rector|7 Asher|48150 333rd|392 8 Mile
- head_limit: 40

### Turn 204 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts\84ad02e1-224b-4140-9d3b-504944f3233d\84ad02e1-224b-4140-9d3b-504944f3233d.jsonl
  22:{"role":"assistant","message":{"content":[{"type":"tool_use","name":"CallDynamicTool","input":{"arguments":{"url":"https://www.compass.com/homedetails/48150-333rd-St-Jefferson-SD-57038/2G5HO8_pid/"},"namespace":"cursor","toolName":"WebFetch"}},{"type":"tool_use","name":"CallDynamicTool","input":{"arguments":{"url":"https://www.compass.com/homedetails/392-8-Mile-Rd-Riverton-WY-82501/LGO17_pid/"},"namespace":"cursor","toolName":"WebFetch"}},{"type":"tool_use","name":"CallDynamicTool","input":{"arguments":{"url":"https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/"},"namespace":"cursor","toolName":"WebFetch"}},{"type":"tool_use","name":"CallDynamicTool","input":{"arguments":{"explanation":"Find north/east Texas lots that already have a septic tank and power, not raw acreage.","search_term":"Texas land \"septic\" \"electric\" OR \"electricity on\" acreage under $100000 Active RV no HOA Paris Tyler Texarkana Wichita Falls"},"namespace":"cursor","toolName":"WebSe [... omitted end of long line]
  59:{"role":"assistant","message":{"content":[{"type":"tool_use","name":"CallDynamicTool","input":{"arguments":{"url":"https://www.compass.com/homedetails/5924-Adako-Rd-Lenoir-NC-28645/WY1B5_pid/"},"namespace":"cursor","toolName":"WebFetch"}},{"type":"tool_use","name":"CallDynamicTool","input":{"arguments":{"url":"https://sterlingrealestatepartners.com/properties/CAR4322771"},"namespace":"cursor","toolName":"WebFetch"}},{"type":"tool_use","name":"CallDynamicTool","input":{"arguments":{"explanation":"Need Ozark County MO countywide zoning for RV dwelling and STR.","search_term":"Ozark County Missouri zoning ordinance RV campground short term rental"},"namespace":"cursor","toolName":"WebSearch"}},{"type":"tool_use","name":"CallDynamicTool","input":{"arguments":{"explanation":"Need whether unincorporated Grayson County KY has zoning that blocks living in an RV.","search_term":"Grayson County Kentucky county zoning ordinance unincorporated RV living"},"namespace":"cursor","toolName":"WebSearch [... omitted end of long line]

C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts\84ad02e1-224b-4140-9d3b-504944f3233d\compaction\segment_000.md
  3997:1. [5924 Adako Rd, Lenoir, NC 28645 | MLS #4383952](https://www.compass.com/homedetails/5924-Adako-Rd-Lenoir-NC-28645/WY1B5_pid/)
  4013:<url>https://www.compass.com/homedetails/5924-Adako-Rd-Lenoir-NC-28645/WY1B5_pid/</url>
  4911:- arguments: {"url":"https://www.compass.com/homedetails/5924-Adako-Rd-Lenoir-NC-28645/WY1B5_pid/"}
  4944:# Content from https://www.compass.com/homedetails/5924-Adako-Rd-Lenoir-NC-28645/WY1B5_pid/
  5651:1. [1126 Rector Corner Rd, Marshall, NC 28753 | Homefinder.com®](https://homefinder.com/realestateandhomes-detail/1126-Rector-Corner-Rd_Marshall_NC_28753_M68208-00228)
  5661:<url>https://homefinder.com/realestateandhomes-detail/1126-Rector-Corner-Rd_Marshall_NC_28753_M68208-00228</url>
</workspace_result>

### Turn 205 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts\84ad02e1-224b-4140-9d3b-504944f3233d\compaction\segment_001.md
  2936:Keshena WI Legend Lake (POA); Neshkoro WI Sold; Glidden WI Closed; Clifton Morrison Creek Pending; Grover NC Cleveland County RV ban; Westfield NC 1.00 acre; LandHabit Pottawatomie Sold; Lakeland GA (utilities not in); Meadview AZ (confirm utilities before reopening); Jefferson SD Sold; Riverton WY 8 Mile Rd Sold; Thornton TX (over cap); **all Alaska**; 5924 Adako Rd Lenoir NC (RA-20 10-acre RV rule); 1126 Rector Corner Marshall NC Sold; 7 Asher Dr Hardy AR Closed; 11150 NW 78th Chiefland FL Sold; 234 Lower Standing Rock Dover TN ($245k over cap); Gepp AR Serenity Ct Pending; Kyles Ford TN (power at road, septic needed).
  6633:              "5924 Adako Rd, Lenoir NC",
  6638:              "1126 Rector Corner, Marshall NC",
  6643:              "7 Asher Dr, Hardy AR",
  6663:              "48150 333rd St, Jefferson SD",
  6668:              "392 8 Mile Rd, Riverton WY",
  7287:Keshena WI Legend Lake (POA); Neshkoro WI Sold; Glidden WI Closed; Clifton Morrison Creek Pending; Grover NC Cleveland County RV ban; Westfield NC 1.00 acre; LandHabit Pottawatomie Sold; Lakeland GA (utilities not in); Meadview AZ (confirm utilities before reopening); Jefferson SD Sold; Riverton WY 8 Mile Rd Sold; Thornton TX (over cap); **all Alaska**; 5924 Adako Rd Lenoir NC (RA-20 10-acre RV rule); 1126 Rector Corner Marshall NC Sold; 7 Asher Dr Hardy AR Closed; 11150 NW 78th Chiefland FL Sold; 234 Lower Standing Rock Dover TN ($245k over cap); Gepp AR Serenity Ct Pending; Kyles Ford TN (power at road, septic needed).
  7901:Keshena WI Legend Lake (POA); Neshkoro WI Sold; Glidden WI Closed; Clifton Morrison Creek Pending; Grover NC Cleveland County RV ban; Westfield NC 1.00 acre; LandHabit Pottawatomie Sold; Lakeland GA (utilities not in); Meadview AZ (confirm utilities before reopening); Jefferson SD Sold; Riverton WY 8 Mile Rd Sold; Thornton TX (over cap); **all Alaska**; 5924 Adako Rd Lenoir NC (RA-20 10-acre RV rule); 1126 Rector Corner Marshall NC Sold; 7 Asher Dr Hardy AR Closed; 11150 NW 78th Chiefland FL Sold; 234 Lower Standing Rock Dover TN ($245k over cap); Gepp AR Serenity Ct Pending; Kyles Ford TN (power at road, septic needed).

C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts\84ad02e1-224b-4140-9d3b-504944f3233d\compaction\segment_000.md
  1666: 7 Asher Drive, Hardy, Arkansas (Sharp County)
  1672:Address: 7 Asher Drive City: Hardy Area: Sharp State/County: Arkansas Zip: 72542 Country: United States Open In Google Maps
  1690:Listing Address: 7 Asher Drive, Hardy, Arkansas 72542
  2097:- arguments: {"explanation":"Confirm Hardy AR listing is Active and check HOA or restrictions.","search_term":"7 Asher Drive Hardy Arkansas 72542 land septic well electric for sale MLS Active"}
  2966:5. [7 Asher Drive, Hardy, AR 72542 | MLS: 60273925 | LandWatch](https://www.landwatch.com/sharp-county-arkansas-undeveloped-land-for-sale/pid/420439299)
  2969:7 Asher Drive, Hardy, AR 72542 is no longer active. MLS 60273925 was a 3.3-acre creekfront land listing with septic, electricity, and a shared well, but it sold on July 17, 2026; the recorded deed shows a July 21, 2026 sale for $30,900. [1][2][3]
  2975:<content>7 Asher Drive , Hardy, AR | MLS# 60273925 | Fox & Riley Real Estate
  2977:## Lot/Land for Sale: 7 Asher Drive, Hardy, AR 72542 SOLD 
  2981: 7 Asher Drive, Hardy, AR 72542 SOLD 
  3026:## About 7 Asher Dr
  3028:When did 7 Asher Dr, Hardy, AR last sell?
  3030:7 Asher Dr, Hardy, AR last sold on Jul 21, 2026 for $30,900, according to the county's recorded deed. TopHap holds 2 recorded sales for this parcel.
  3032:7 Asher Dr, Hardy, AR has 784 square feet of living space and a 1.00-acre lot.
  3036:Open 7 Asher Dr on TopHap’s interactive map to compare it against every sale nearby, overlay school zones and flood risk, and run a CMA.</content>
  3042:<content>7 Asher Drive , Hardy, AR | MLS# 60273925 | Main Key Realty
  3044:## Lot/Land for Sale: 7 Asher Drive, Hardy, AR 72542 SOLD 
  3048: 7 Asher Drive, Hardy, AR 72542 SOLD 
  3070:7 Asher Drive Hardy, AR 72542
  3096:<title>7 Asher Drive, Hardy, AR 72542 | MLS: 60273925 | LandWatch</title>
  3098:<content>7 Asher Drive, Hardy, AR 72542 | MLS: 60273925 | LandWatch
  3120:# 7 Asher Drive , Hardy, AR 72542(Sharp County)
  3997:1. [5924 Adako Rd, Lenoir, NC 28645 | MLS #4383952](https://www.compass.com/homedetails/5924-Adako-Rd-Lenoir-NC-28645/WY1B5_pid/)
  3998:2. [1126 Rector Corner Road, Marshall, NC 28753
  4008:Best current match: 5924 Adako Rd, Lenoir—1.55 acres, $59,500, active, with installed septic, connected electricity, well, and no HOA. [1] Also consider 1126 Rector Corner Rd, Marshall—1.5 acres, $79,111, active, with installed septic, electricity, and no HOA. [2] The Rutherfordton listing is $47,000 but has a $425/month HOA fee, so it does not meet your no-HOA requirement. [3]
  4012:<title>5924 Adako Rd, Lenoir, NC 28645 | MLS #4383952</title>
  4030:NC 28645. This property was listed for sale ... May 23, 2026 by True North Realty, it's currently listed at $59,500. It has been on the market for a total of 110 days and was last sold on September 14, 2023. This listing's school district is Caldwell County School District. Nearby schools include Colletts ... Online Academy. 5924 Adako Road is a 0-bed, 0-bath 1.55 ac of land on a 67,518 sq. ft. / 1.55 acres lot.</content>
  4034:<title>1126 Rector Corner Road, Marshall, NC 28753
  4296:Best match: 7 Asher Dr, Hardy—3.30 acres, $55,000, active, no HOA, with electricity, septic, and private well; it exceeds 2 acres but fits the budget and utility requirements. [1] Lot 32 Serenity Ct, Gepp—4.63 acres, $65,000, no HOA, electricity, newer septic tank, and private well, but it became pending August 1, 2026, so it is not active. [2] Other active listings have power but require septic installation, so they do not meet the installed-septic requirement. [3][4][5][6]
  4308:7 Asher Drive Hardy, AR 72542
  4927:- arguments: {"explanation":"Confirm Marshall NC listing is still Active and clock to Asheville.","search_term":"1126 Rector Corner Road Marshall NC 28753 MLS status Active drive time Asheville"}
  4946:5924 Adako Rd, Lenoir, NC 28645 | MLS #4383952
  4948:5924 Adako Road
[Showing 40 of at least 79 matching lines. Use offset=40 to see more, or narrow the search.]
</workspace_result>

### Turn 206 (Assistant)
[tool_request: Grep]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts\84ad02e1-224b-4140-9d3b-504944f3233d\compaction\segment_000.md
- pattern: https://[^\s\"]+(Fairbanks|Ninilchik|Lakeland|Winnemucca|Nine Mile|Lebanon NH|Hill NH)
- head_limit: 20
[tool_request: Grep]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts
- pattern: homedetails.*(Fairbanks|Ninilchik|Lakeland|Winnemucca|Nine-Mile|Lebanon)
- head_limit: 20

### Turn 207 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts\84ad02e1-224b-4140-9d3b-504944f3233d\compaction\segment_000.md
  1220:2. [1 Conine Rd, Lakeland, GA 31635 | MLS #154163](https://www.compass.com/homedetails/1-Conine-Rd-Lakeland-GA-31635/2EXYP0_pid/)
  1221:3. [0 Conine Rd, Lakeland, GA 31635 | MLS #154162](https://www.compass.com/homedetails/0-Conine-Rd-Lakeland-GA-31635/2EXYOX_pid/)
  1222:4. [3 Hwy 37 Lakeland Ga 31635, Lakeland, GA 31635 | MLS #154076](https://www.compass.com/homedetails/3-Hwy-37-Lakeland-Ga-31635-Lakeland-GA-31635/2EXYKB_pid/)
  1223:5. [12 Hwy 37 Lakeland Ga 31635, Lakeland, GA 31635 | MLS #153279](https://www.compass.com/homedetails/12-Hwy-37-Lakeland-Ga-31635-Lakeland-GA-31635/2EXYNC_pid/)
  1245:<url>https://www.compass.com/homedetails/1-Conine-Rd-Lakeland-GA-31635/2EXYP0_pid/</url>
  1266:<url>https://www.compass.com/homedetails/0-Conine-Rd-Lakeland-GA-31635/2EXYOX_pid/</url>
  1287:<url>https://www.compass.com/homedetails/3-Hwy-37-Lakeland-Ga-31635-Lakeland-GA-31635/2EXYKB_pid/</url>
  1303:<url>https://www.compass.com/homedetails/12-Hwy-37-Lakeland-Ga-31635-Lakeland-GA-31635/2EXYNC_pid/</url>
</workspace_result>

### Turn 208 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts\84ad02e1-224b-4140-9d3b-504944f3233d\84ad02e1-224b-4140-9d3b-504944f3233d.jsonl
  17:{"role":"assistant","message":{"content":[{"type":"tool_use","name":"Write","input":{"path":"C:\\Users\\Arch Valor\\.cursor\\projects\\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\\canvases\\land-utilities-100k.canvas.tsx","contents":"import {\n  Callout,\n  Card,\n  CardBody,\n  CardHeader,\n  Divider,\n  Grid,\n  H1,\n  H2,\n  H3,\n  Link,\n  Pill,\n  Stack,\n  Stat,\n  Table,\n  Text,\n} from \"cursor/canvas\";\n\nexport default function LandUtilities100k() {\n  return (\n    <Stack gap={24}>\n      <Stack gap={8}>\n        <H1>Land with power and septic</H1>\n        <Text tone=\"secondary\">\n          Live check 21 Sep 2026, evening ET. Cash ~$100k. Vacant is fine.\n          Active only. Status re-fetched from primary MLS before anything is\n          recommended. Housing + rental offset, not the $152k business.\n        </Text>\n      </Stack>\n\n      <Grid columns={4} gap={12}>\n        <Stat value=\"$76k\" label=\"Best Active under cap\" />\n        <Stat value=\"1\" lab [... omitted end of long line]
  23:{"role":"assistant","message":{"content":[{"type":"tool_use","name":"CallDynamicTool","input":{"arguments":{"url":"https://www.coldwellbanker.com/ak/ninilchik/63820-evergreen-ave/lid-P00800000HC8kDDGG4PQWY4NSiJxSurpjeMVbMR6"},"namespace":"cursor","toolName":"WebFetch"}},{"type":"tool_use","name":"CallDynamicTool","input":{"arguments":{"url":"https://www.compass.com/homedetails/3246-Lcr-750-Thornton-TX-76687/1FGRI4_pid/"},"namespace":"cursor","toolName":"WebFetch"}},{"type":"tool_use","name":"CallDynamicTool","input":{"arguments":{"explanation":"Confirm Fairbanks acreage with well, septic, and power is still Active and whether it has an HOA.","search_term":"1051 Eastwood Lane Fairbanks AK 99712 for sale MLS status septic"},"namespace":"cursor","toolName":"WebSearch"}},{"type":"tool_use","name":"CallDynamicTool","input":{"arguments":{"explanation":"Need drive time from Ninilchik to Soldotna or Homer to test the 30-minute town filter.","search_term":"drive time Ninilchik AK to Soldotna Ho [... omitted end of long line]
  24:{"role":"assistant","message":{"content":[{"type":"text","text":"Tennessee already has no wage tax, so this expansion does not beat Hilham on tax. I’ll add the other zero-tax states that can still snow, then update the live board."},{"type":"tool_use","name":"Write","input":{"contents":"import {\n  Callout,\n  Card,\n  CardBody,\n  CardHeader,\n  Divider,\n  Grid,\n  H1,\n  H2,\n  H3,\n  Link,\n  Pill,\n  Stack,\n  Stat,\n  Table,\n  Text,\n} from \"cursor/canvas\";\n\nexport default function LandUtilities100k() {\n  return (\n    <Stack gap={24}>\n      <Stack gap={8}>\n        <H1>Land with power and septic</H1>\n        <Text tone=\"secondary\">\n          Live check 21 Sep 2026, 10pm ET. Cash ~$100k. Vacant is fine. Hunt\n          locked to states with no wage income tax. Active only. Housing +\n          rental offset, not the $152k business.\n        </Text>\n      </Stack>\n\n      <Grid columns={4} gap={12}>\n        <Stat value=\"TN\" label=\"Best 0-tax overlap\" />\n         [... omitted end of long line]
  26:{"role":"assistant","message":{"content":[{"type":"text","text":"Tennessee already has **0% tax on wages**, so widening the map does not beat Hilham on income tax. It only matters if you were going to leave Tennessee for a taxed state.\n\nThe nine no-wage-tax states in 2026 are Alaska, Florida, Nevada, New Hampshire, South Dakota, Tennessee, Texas, Washington, and Wyoming. Florida is out because it almost never gets a 4–6 inch snowstorm. Washington still taxes large long-term capital gains; your salary would not be hit.\n\nUpdated board is in [Land with power and septic](C:\\Users\\Arch Valor\\.cursor\\projects\\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\\canvases\\land-utilities-100k.canvas.tsx).\n\n**Still #1:** [174 Turkey Town Rd, Hilham, TN — $76,000](https://www.compass.com/homedetails/174-Turkey-Town-Rd-Hilham-TN-38568/S3V8G_pid/). Same listing as earlier tonight. 0-tax, septic and power on site, no HOA, unzoned county.\n\n**What the other 0-tax states added tonight**\n- * [... omitted end of long line]
  29:{"role":"assistant","message":{"content":[{"type":"tool_use","name":"StrReplace","input":{"path":"C:\\Users\\Arch Valor\\.cursor\\projects\\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\\canvases\\land-utilities-100k.canvas.tsx","old_string":"        <Text tone=\"secondary\">\n          Live check 21 Sep 2026, 10pm ET. Cash ~$100k. Vacant is fine. Hunt\n          locked to states with no wage income tax. Active only. Housing +\n          rental offset, not the $152k business.\n        </Text>","new_string":"        <Text tone=\"secondary\">\n          Live check 21 Sep 2026, 10pm ET. Cash ~$100k. Vacant is fine. Hunt\n          locked to 0-wage-tax states except Alaska and Florida. Active only.\n          Housing + rental offset, not the $152k business.\n        </Text>"}},{"type":"tool_use","name":"StrReplace","input":{"path":"C:\\Users\\Arch Valor\\.cursor\\projects\\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\\canvases\\land-utilities-100k.canvas.tsx","old_string":"        < [... omitted end of long line]
  61:{"role":"assistant","message":{"content":[{"type":"tool_use","name":"StrReplace","input":{"path":"C:\\Users\\Arch Valor\\.cursor\\projects\\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\\canvases\\land-utilities-100k.canvas.tsx","old_string":"        <Text tone=\"secondary\">\n          Filters locked 30 Sep 2026. Last MLS pull 21 Sep 2026. Cash ~$100k.\n          Vacant is fine. Any US state except Alaska. Snow is optional. State\n          income tax is allowed. Active only. Housing + rental offset, not the\n          $152k business.\n        </Text>","new_string":"        <Text tone=\"secondary\">\n          Filters locked 30 Sep 2026. Live pull same day. Cash ~$100k. Vacant\n          is fine. Any US state except Alaska. Snow is optional. State income\n          tax is allowed. Active only. Housing + rental offset, not the $152k\n          business.\n        </Text>"}},{"type":"tool_use","name":"StrReplace","input":{"path":"C:\\Users\\Arch Valor\\.cursor\\projects\\c-Users-Arch- [... omitted end of long line]
  64:{"role":"assistant","message":{"content":[{"type":"tool_use","name":"Read","input":{"limit":40,"offset":196,"path":"C:\\Users\\Arch Valor\\.cursor\\projects\\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\\canvases\\land-utilities-100k.canvas.tsx"}},{"type":"tool_use","name":"Write","input":{"path":"C:\\Users\\Arch Valor\\Desktop\\find-brooks-a-new-job\\land-utilities-watch.md","contents":"# Land with power + septic (~$100k)\n\nChat: land hunt (this thread). Refresh on demand: say **refresh**. Do not quote a prior session’s status without re-fetching primary MLS the same day.\n\nLast live check: **30 Sep 2026, afternoon ET**.\n\n## Locked filters\n\n- **Active only.** Drop Sold, Pending, Contingent, Expired, Withdrawn.\n- Cash **~$100k**. Over-cap stays on the board only if it is the closest *use* match.\n- **More than 1 acre** (1.00 acre fails).\n- Electric **on the lot** (pole + meter or 50-amp). “At the road” is a gap.\n- Septic **tank installed**. Perc / permit / “available” is a [... omitted end of long line]
  101:{"role":"assistant","message":{"content":[{"type":"tool_use","name":"StrReplace","input":{"new_string":"            [\n              \"3246 LCR 750, Thornton TX\",\n              \"$175k, 1.08 ac, electric + septic + RV hookup, no HOA\",\n              \"Over cap. Snow is no longer a reason to skip it.\",\n            ],\n            [\n              \"Winnemucca / Elko / Yerington NV\",","old_string":"            [\n              \"3246 LCR 750, Thornton TX\",\n              \"$175k, 1.08 ac, electric + septic + RV hookup, no HOA\",\n              \"Over cap. Snow is no longer a reason to skip it.\",\n            ],\n            [\n              \"706 Topside Dr, Spencer TN\",\n              \"$119k, dual 50-amp pads\",\n              \"Still over cap; still likely over the city clock.\",\n            ],\n            [\n              \"Winnemucca / Elko / Yerington NV\",","path":"C:\\Users\\Arch Valor\\.cursor\\projects\\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\\canvases\\land [... omitted end of long line]
  263:{"role":"assistant","message":{"content":[{"type":"tool_use","name":"StrReplace","input":{"path":"C:\\Users\\Arch Valor\\.cursor\\projects\\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\\canvases\\land-utilities-100k.canvas.tsx","old_string":"            <Text>\n              Clarkson KY $40k: still Active. 1.33 acres, public water, electric,\n              septic. Ashlie Pearce 502-536-9036. Elizabethtown ~33 min. Call\n              Grayson County Planning at (270) 259-2104 before RV/STR.\n            </Text>\n            <Text>\n              Lee Hollow TN $73k: THFRE still Active 8 Oct with the same\n              accepted-offer / 48-hour ROFR language. Coldwell last updated\n              5 Oct. Alison Seay 931-542-7882. Clarksville ~30 min. Unzoned\n              Stewart County.\n            </Text>","new_string":"            <Text>\n              Clarkson KY $40k: MLS 1720108 still Active. 1.33 acres, public\n              water, electric, septic. Ashlie Pearce 502-536-9036.  [... omitted end of long line]

C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts\84ad02e1-224b-4140-9d3b-504944f3233d\compaction\segment_000.md
  1220:2. [1 Conine Rd, Lakeland, GA 31635 | MLS #154163](https://www.compass.com/homedetails/1-Conine-Rd-Lakeland-GA-31635/2EXYP0_pid/)
  1221:3. [0 Conine Rd, Lakeland, GA 31635 | MLS #154162](https://www.compass.com/homedetails/0-Conine-Rd-Lakeland-GA-31635/2EXYOX_pid/)
  1222:4. [3 Hwy 37 Lakeland Ga 31635, Lakeland, GA 31635 | MLS #154076](https://www.compass.com/homedetails/3-Hwy-37-Lakeland-Ga-31635-Lakeland-GA-31635/2EXYKB_pid/)
  1223:5. [12 Hwy 37 Lakeland Ga 31635, Lakeland, GA 31635 | MLS #153279](https://www.compass.com/homedetails/12-Hwy-37-Lakeland-Ga-31635-Lakeland-GA-31635/2EXYNC_pid/)
  1245:<url>https://www.compass.com/homedetails/1-Conine-Rd-Lakeland-GA-31635/2EXYP0_pid/</url>
  1266:<url>https://www.compass.com/homedetails/0-Conine-Rd-Lakeland-GA-31635/2EXYOX_pid/</url>
  1287:<url>https://www.compass.com/homedetails/3-Hwy-37-Lakeland-Ga-31635-Lakeland-GA-31635/2EXYKB_pid/</url>
  1303:<url>https://www.compass.com/homedetails/12-Hwy-37-Lakeland-Ga-31635-Lakeland-GA-31635/2EXYNC_pid/</url>
  2065:  24:{"role":"assistant","message":{"content":[{"type":"tool_use","name":"CallDynamicTool","input":{"arguments":{"url":"https://www.coldwellbanker.com/ak/ninilchik/63820-evergreen-ave/lid-P00800000HC8kDDGG4PQWY4NSiJxSurpjeMVbMR6"},"namespace":"cursor","toolName":"WebFetch"}},{"type":"tool_use","name":"CallDynamicTool","input":{"arguments":{"url":"https://www.compass.com/homedetails/3246-Lcr-750-Thornton-TX-76687/1FGRI4_pid/"},"namespace":"cursor","toolName":"WebFetch"}},{"type":"tool_use","name":"CallDynamicTool","input":{"arguments":{"explanation":"Confirm Fairbanks acreage with well, septic, and power is still Active and whether it has an HOA.","search_term":"1051 Eastwood Lane Fairbanks AK 99712 for sale MLS status septic"},"namespace":"cursor","toolName":"WebSearch"}},{"type":"tool_use","name":"CallDynamicTool","input":{"arguments":{"explanation":"Need drive time from Ninilchik to Soldotna or Homer to test the 30-minute town filter.","search_term":"drive time Ninilchik AK to Soldot [... omitted end of long line]
</workspace_result>

### Turn 209 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:           rows={[
            [
              "174 Turkey Town Rd, Hilham TN",
              "$76k, 2.5 ac, septic + power + water, unzoned",
              "Expired 25 Sep 2026 (KAARMLS 1333829). Syndication still stale-Active.",
            ],
            [
              "5924 Adako Rd, Lenoir NC",
              "$59.5k, 1.55 ac, well + septic + electric, no HOA",
              "Caldwell RA-20: RV as a home needs 10 acres + a special-use permit.",
            ],
            [
              "1126 Rector Corner, Marshall NC",
              "$79k, 1.5 ac, septic + electric",
              "Sold 17 Apr 2026.",
            ],
            [
              "7 Asher Dr, Hardy AR",
              "$55k, 3.3 ac, septic + electric + well",
              "Closed 17 Jul 2026.",
            ],
            [
              "11150 NW 78th, Chiefland FL",
              "4.19 ac, 200-amp, septic, two 30-amp RV spots",
              "Sold 18 Aug 2026 at $131k.",
            ],
            [
              "Lakeland GA tracts",
              "3–7 ac under $70k, no HOA, near Valdosta",
              "Buyer installs well, septic, and power.",
            ],
            [
              "Fairbanks / Ninilchik AK",
              "Both ~$80k with septic + power",
              "Alaska is a hard no.",
            ],
            [
              "48150 333rd St, Jefferson SD",
              "$88.5k, 2.5 ac, septic + rural water, near Sioux City",
              "Sold 28 May 2026.",
            ],
            [
              "392 8 Mile Rd, Riverton WY",
              "$75k, 6.7 ac, septic in, RV/tiny home allowed, no HOA",
              "Sold. Electric was at the road, not on the lot.",
            ],
            [
              "3246 LCR 750, Thornton TX",
              "$175k, 1.08 ac, electric + septic + RV hookup, no HOA",
              "Over cap. Snow is no longer a reason to skip it.",
            ],
- new_string:           rows={[
            [
              <Link href="https://www.compass.com/homedetails/174-Turkey-Town-Rd-Hilham-TN-38568/S3V8G_pid/">
                174 Turkey Town Rd, Hilham TN
              </Link>,
              "$76k, 2.5 ac, septic + power + water, unzoned",
              "Expired 25 Sep 2026 (KAARMLS 1333829). Syndication still stale-Active.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/5924-Adako-Rd-Lenoir-NC-28645/WY1B5_pid/">
                5924 Adako Rd, Lenoir NC
              </Link>,
              "$59.5k, 1.55 ac, well + septic + electric, no HOA",
              "Caldwell RA-20: RV as a home needs 10 acres + a special-use permit.",
            ],
            [
              <Link href="https://homefinder.com/realestateandhomes-detail/1126-Rector-Corner-Rd_Marshall_NC_28753_M68208-00228">
                1126 Rector Corner, Marshall NC
              </Link>,
              "$79k, 1.5 ac, septic + electric",
              "Sold 17 Apr 2026.",
            ],
            [
              <Link href="https://www.landwatch.com/sharp-county-arkansas-undeveloped-land-for-sale/pid/420439299">
                7 Asher Dr, Hardy AR
              </Link>,
              "$55k, 3.3 ac, septic + electric + well",
              "Closed 17 Jul 2026.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/11150-NW-78th-Ave-Chiefland-FL-32626/CFYKU_pid/">
                11150 NW 78th, Chiefland FL
              </Link>,
              "4.19 ac, 200-amp, septic, two 30-amp RV spots",
              "Sold 18 Aug 2026 at $131k.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/1-Conine-Rd-Lakeland-GA-31635/2EXYP0_pid/">
                1 Conine Rd, Lakeland GA
              </Link>,
              "3–7 ac under $70k, no HOA, near Valdosta",
              "Buyer installs well, septic, and power. Representative of the Lakeland tracts.",
            ],
            [
              <Link href="https://www.coldwellbanker.com/ak/ninilchik/63820-evergreen-ave/lid-P00800000HC8kDDGG4PQWY4NSiJxSurpjeMVbMR6">
                63820 Evergreen Ave, Ninilchik AK
              </Link>,
              "Fairbanks / Ninilchik ~$80k with septic + power",
              "Alaska is a hard no.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/48150-333rd-St-Jefferson-SD-57038/2G5HO8_pid/">
                48150 333rd St, Jefferson SD
              </Link>,
              "$88.5k, 2.5 ac, septic + rural water, near Sioux City",
              "Sold 28 May 2026.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/392-8-Mile-Rd-Riverton-WY-82501/LGO17_pid/">
                392 8 Mile Rd, Riverton WY
              </Link>,
              "$75k, 6.7 ac, septic in, RV/tiny home allowed, no HOA",
              "Sold. Electric was at the road, not on the lot.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/3246-Lcr-750-Thornton-TX-76687/1FGRI4_pid/">
                3246 LCR 750, Thornton TX
              </Link>,
              "$175k, 1.08 ac, electric + septic + RV hookup, no HOA",
              "Over cap. Snow is no longer a reason to skip it.",
            ],
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: ## After each refresh

Update this file’s **Last live check**, `intake.md`, `conversation.md`, `canvases/land-utilities-100k.canvas.tsx`, and `canvases/house-rv-250k.canvas.tsx`.
- new_string: ## After each refresh

Update this file’s **Last live check**, `intake.md`, `conversation.md`, `canvases/land-utilities-100k.canvas.tsx`, and `canvases/house-rv-250k.canvas.tsx`.

**Dropped this pull must have listing links.** Every Place cell is a clickable primary MLS/broker URL, not plain text. Grouped regions get a representative listing link. Do this on every **refresh**, including new drops that pull.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\.cursor\rules\find-brooks-a-new-job.mdc
- old_string: Rank options by fit, time-to-reliable-pay, and whether they can replace a job (scale, stability, runway). Treat low-cap gigs as bridges only.
- new_string: Rank options by fit, time-to-reliable-pay, and whether they can replace a job (scale, stability, runway). Treat low-cap gigs as bridges only.

When Brooks says **refresh** on the land / house+RV hunt: re-fetch primary MLS the same day, then every **Dropped this pull** address on the canvases must be a clickable listing link (primary broker/MLS URL), not plain text.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- old_string: Canvas: `canvases/land-utilities-100k.canvas.tsx`. Watch: `land-utilities-watch.md`.
- new_string: Canvas: `canvases/land-utilities-100k.canvas.tsx`. Watch: `land-utilities-watch.md`. **Refresh lock (10 Nov):** every Dropped this pull address is a listing link.

### Turn 210 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 211 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 212 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\.cursor\rules\find-brooks-a-new-job.mdc has been updated.

### Turn 213 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md has been updated.

### Turn 214 (Assistant)
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- offset: 330
- limit: 30
[tool_request: Grep]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts\84ad02e1-224b-4140-9d3b-504944f3233d\compaction\segment_000.md
- head_limit: 15
- pattern: homedetails.*(Winnemucca|Elko|Yerington|Nine-Mile|Nine Mile|Davenport-WA|Lebanon-NH)

### Turn 215 (Function)
[tool_response]
... 329 lines not shown ...
   330|              "Sold. Electric was at the road, not on the lot.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/3246-Lcr-750-Thornton-TX-76687/1FGRI4_pid/">
                3246 LCR 750, Thornton TX
              </Link>,
              "$175k, 1.08 ac, electric + septic + RV hookup, no HOA",
              "Over cap. Snow is no longer a reason to skip it.",
            ],
            [
   340|              "Winnemucca / Elko / Yerington NV",
              "$12k–$27k, 10–20 ac, no HOA",
              "Power at street or solar; septic not installed.",
            ],
            [
              "Nine Mile Falls / Davenport WA",
              "Power + septic on 2–10 ac",
              "$155k–$290k. WA wages are 0% but the land is not $100k.",
            ],
            [
   350|              "Hill / Lebanon NH",
              "Septic or well on 2–21 ac",
              "$199k+. NH is 0-tax and snows; it is not this budget.",
            ],
          ]}
        />
      </Stack>

      <Divider />

... 29 lines not shown ...

### Turn 216 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
No matches found
</workspace_result>

### Turn 217 (Assistant)
[tool_request: Grep]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts
- head_limit: 20
- pattern: Nine Mile Falls|Yerington|Lebanon, NH|Hill, NH
- glob: *.md

### Turn 218 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts\84ad02e1-224b-4140-9d3b-504944f3233d\compaction\segment_001.md
  6678:              "Winnemucca / Elko / Yerington NV",
  6683:              "Nine Mile Falls / Davenport WA",

C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts\84ad02e1-224b-4140-9d3b-504944f3233d\compaction\segment_000.md
  6404:              "Winnemucca / Elko / Yerington NV",
  6409:              "Nine Mile Falls / Davenport WA",
  6933:   270|              "Winnemucca / Elko / Yerington NV",
  6938:              "Nine Mile Falls / Davenport WA",
  10057:              "Winnemucca / Elko / Yerington NV",
  10062:              "Nine Mile Falls / Davenport WA",
  12618:              "Winnemucca / Elko / Yerington NV",
  12631:              "Winnemucca / Elko / Yerington NV",
  12643:              "Winnemucca / Elko / Yerington NV",
</workspace_result>

### Turn 219 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"explanation":"Find one representative NV, WA, and NH listing URL for Dropped this pull links.","search_term":"Yerington NV 10 acre land no HOA for sale Compass OR Nine Mile Falls WA septic acreage OR Lebanon NH 2 acre septic $199000"}
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:           rowTone={[
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
            "warning",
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
            "danger",
            "warning",
            "danger",
            "danger",
            "danger",
            "danger",
          ]}

### Turn 220 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [95a Par 2 Yerington Nv 89447, Yerington, NV 89447 | MLS #180013277](https://www.compass.com/homedetails/95a-Par-2-Yerington-Nv-89447-Yerington-NV-89447/CNHHP_pid/)
2. [19010 N South Bank Rd, Nine Mile Falls, WA 99026 | MLS #202618911](https://www.compass.com/homedetails/19010-N-South-Bank-Rd-Nine-Mile-Falls-WA-99026/8LMBN_pid/)
3. [13952 N Dover Rd, Nine Mile Falls, WA 99026 | MLS #202613841](https://www.compass.com/homedetails/13952-N-Dover-Rd-Nine-Mile-Falls-WA-99026/2065298611749217345_lid/)
4. [Lebanon NH Land 150,000](https://www.granitenorthland.com/displayprop.php?Id=5106280&Lebanon-NH-Land+-for-sale-199000=)
5. [Lebanon NH Land 199,000](https://www.granitenorthland.com/displayprop.php?Id=5078649&Lebanon-NH-Land+-for-sale-199000=)

Synthesis:
Yes. The Yerington, NV listing is a 10-acre parcel with no HOA, listed at $39,900, but requires a well and septic system. [1] In Nine Mile Falls, WA, several 10-acre listings have septic systems and no HOA, including 19010 N South Bank Rd at $235,000 and 13952 N Dover Rd at $290,000. [2][3] For Lebanon, NH, the 2.17-acre Blueberry Hill parcel needs septic and is now $150,000; the $199,000 Lebanon listing is 5.11 acres and has no septic. [4][5]

Highlights:
<result id="1">
<title>95a Par 2 Yerington Nv 89447, Yerington, NV 89447 | MLS #180013277</title>
<url>https://www.compass.com/homedetails/95a-Par-2-Yerington-Nv-89447-Yerington-NV-89447/CNHHP_pid/</url>
<content>95a Par 2 Yerington Nv 89447, Yerington, NV 89447 | MLS #180013277

95a Par 2 Yerington Nv 89447

2 Photos 1/2

Active

$39,900

435,600 Lot Size 10 Acres

95a Par 2 Yerington Nv 89447, Yerington, NV 89447

Est: $228/mo Get pre-approved

View listing location on map

home_work Land Property Type

resize 10 acres Lot Size

## Description

10 acre parcel located a few miles out of Yerington, off of 95 Alternate East. Plenty of room for you to do as you please while enjoying the beautiful Nevada sunsets! Drive by & see what you can dream up! 10 acre parcel located a few miles out of Yerington, off of 95 Alternate East. Plenty of room for you to do as you please while enjoying the beautiful Nevada sunsets! Drive by & see what you can dream up!

...

## Location

Listing Courtesy of RE/MAX Country, Mandi Drake, License #S.181232

$228 per month

30 year fixed, 7.03% Interest

Principal and Interest

$213

Property Taxes

$15

HOA Dues

$0

...

- Taxes: $175 / year
- MLS Type: Land
- County: Lyon County
- View: Desert, Mountain(s), Valley
- View YN: Yes
- Zoning: RR3T

...

Taxes and HOA

- Association Fee: $0
- Association YN: No

- Tax Annual Amount: $175
- Tax Legal:Elementary School: Yerington
- Tax Legal:Middle Or Junior School: Yerington
- Tax Legal:High School: Yerington
- Tax Legal:Tax Annual Amount: $175
- Tax Legal:Special Assessments and Bonds Other Than CIC: 0.0
- Tax Legal:Zoning: RR3T
- AssociationCommunity:Senior Community YN: No
- AssociationCommunity:Association YN: No
- Association Details:Average Monthly Association Fee: $0
- Association Details:Total Association Special Assessments: 0.0
- Association Details:Total Other Fees: $0
- Association Details:Total Setup Fees: $0
- Association Details:Total Transfer Fees: $0

...

- Lot Features: Level, Open Lot
- Lot Size Acres: 10.0

- Lot Size Area: 10.0
- Lot Size Square Feet: 435600.0
- Lot Size Units: Acres
- Water Source: Well Needed
- Road Surface Type: Paved
- Lot:Subdividable YN: No
- Lot:Lot Size Acres: 10.0
- Lot:View YN: Yes
- Lot Features:Level: Yes
- Lot Features:Open Lot: Yes
- Land Details:Crops Included YN: No
- Land Details:Deed Restrictions: Unknown
- Land Details:Grazing Permits BLM YN: No
- Land Details:Grazing Permits Forest Service YN: No
- Land Details:Grazing Permits Private YN: No
- Land Details:Easements YN: No
- Road Surface Type:Paved: Yes

...

Utilities

- Sewer: Septic Needed
- Utilities: Sewer Not Available, None

- Utilities:Sewer Not Available: Yes
- Utilities:None: Yes
- Sewer:Septic Needed: Yes
- Water Rights:Water Rights YN: No
- Water Source:Well Needed: Yes

...

95a Par 2 Yerington Nv 89447 is a 10 ac of land for sale in Yerington, NV 89447. This property was listed for sale on August 31, 2018 by RE/MAX Country, it's currently listed at $39,900. This listing's school district is Lyon County School District. Nearby schools include Yerington Elementary School, Yerington Intermediate School and Yerington High School. 95a Par 2 Yerington Nv 89447 is a 0-bed, 0-bath 10 ac of land on a 435,600 sq. ft. / 10 acres lot.</content>
</result>

<result id="2">
<title>19010 N South Bank Rd, Nine Mile Falls, WA 99026 | MLS #202618911</title>
<url>https://www.compass.com/homedetails/19010-N-South-Bank-Rd-Nine-Mile-Falls-WA-99026/8LMBN_pid/</url>
<content>19010 N South Bank Rd, Nine Mile Falls, WA 99026 | MLS #202618911

19010 N South Bank Rd

Nine Mile Falls, WA 99026

$235,000

Price

435,600 / 10 Lot Size / Acres

## Description

Estate sale view property. Check out this 10+ acre parcel overlooking the river. This Parcel has Power, septic and a spring for water. There is and older home and additional outbuildings. The property is being sold in as-is condition. Land only financing or cash. Estate sale view property. Check out this 10+ acre parcel overlooking the river. This Parcel has Power, septic and a spring for water. There is and older home and additional outbuildings. The property is being sold in as-is condition. Land only financing or cash.

...

## Property Details for 19010 North South Bank Road

| Status | Active |
| --- | --- |
| MLS # | 202618911 |
| Days on Market | 34 |
| Taxes | $2,827 / year |
| HOA Fees | - |
| Condo/Co-op Fees | - |
| Property Type | Land |
| MLS Type | Land / Unimproved Land |
| Year Built | - |
| Lot Size | 10.00 AC |
| County | Spokane County |

...

Lot Information

- Lot Features: Views, Hillside, Rolling Slope, Surveyed
- Lot Size Acres: 10.0

- Lot Size Square Feet: 435600.0

...

Utilities

- Utilities: Power
- Water Source: Well, See Remarks

- Sewer: Septic Tank

...

19010 North South Bank Road is a 10 ac of land for sale in Nine Mile Falls, WA 99026. This property was listed for sale on June 8, 2026 by Selkirk Residential, it's currently listed at $235,000. It has been on the market for a total of 34 days and was last sold on January 26, 2021. This listing's school district is Nine Mile Falls School District. Nearby schools include Lake Spokane Elementary School, Lakeside Middle School and Lakeside High School. 19010 North South Bank Road is a 0-bed, 0-bath, 10 ac of land on a 435,600 sq. ft. / 10 acres lot.</content>
</result>

<result id="3">
<title>13952 N Dover Rd, Nine Mile Falls, WA 99026 | MLS #202613841</title>
<url>https://www.compass.com/homedetails/13952-N-Dover-Rd-Nine-Mile-Falls-WA-99026/2065298611749217345_lid/</url>
<content>13952 N Dover Rd, Nine Mile Falls, WA 99026 | MLS #202613841

13952 N Dover Rd

Nine Mile Falls, WA 99026

$290,000

Price

435,600 / 10 Lot Size / Acres

## Description

Everything is ready to go on this stunning 10 acres! Power, 8 gpm well, and 6 bedroom gravity septic installed. Live in the 2023 tiny home while you build, conveniently located only 20 minutes from Spokane but still in a private, quiet location. Nice level location with plenty of building spots and gorgeous territorial views in all directions. Paved roads lead you all the the way to the property. This is a wonderful place to build your dream home and enjoy gorgeous sunrises and sunsets. Shown by... Everything is ready to go on this stunning 10 acres! Power, 8 gpm well, and 6 bedroom gravity septic installed. Live in the 2023 tiny home while you build, conveniently located only 20 minutes from Spokane but still in a private, quiet location. Nice level location with plenty of building spots and gorgeous territorial views in all directions. Paved roads lead you all the the way to the property. This is a wonderful place to build your dream home and enjoy gorgeous sunrises and sunsets. Shown by appointment only.

...

## Property Details for 13952 North Dover Road

| Status | Active |
| --- | --- |
| MLS # | 202613841 |
| Days on Market | 79 |
| Taxes | - |
| HOA Fees | - |
| Condo/Co-op Fees | - |
| Property Type | Land |
| MLS Type | Land / Unimproved Land |
| Year Built | - |
| Lot Size | 10.00 AC |
| County | Spokane County |

...

Taxes and HOA

- Additional Parcels: No
- Parcel Number: 16042.9008

...

- Lot Features: Views, Treed, Level,

...

- Lot Size Acres: 10.0

...

Utilities

- Utilities: Power, Pwr Av Prop L
- Water Source: Well

- Sewer: Septic Tank

...

13952 North Dover Road is a 10 ac of land for sale in Nine Mile Falls, WA 99026. This property was listed for sale on March 20, 2026 by Keller Williams Spokane - Main, it's currently listed at $290,000. It has been on the market for a total of 79 days and was last sold on July 22, 2020. This listing's school district is Reardan-Edwall School District. Nearby schools include Reardan Elementary & Middle School, Reardan High School and Reardan-Edwall School District Options' Program. 13952 North Dover Road is a 0-bed, 0-bath, 10 ac of land on a 435,600 sq. ft. / 10 acres lot.</content>
</result>

<result id="4">
<title>Lebanon NH Land 150,000</title>
<url>https://www.granitenorthland.com/displayprop.php?Id=5106280&Lebanon-NH-Land+-for-sale-199000=</url>
<content>Lebanon NH Land 150,000

 Canaan NH 603-523-7200 / Enfield NH 603-632-5567 

 Price Change! reduced by $49,000 down 33% on October 20th 2026 $150,000 | 2.17 Acres | Price Per Acre $0 | Lebanon NH Blueberry hill subdivision, MLS# 5106280

...

DESCRIPTION 

 A stunning location in the desirable Blueberry Hill neighborhood. This 2.17 partially open acreage is situated on a beautiful, well maintained paved road offering 462 ft of road frontage on Blueberry Hill Drive and Westview Lane. This lot offers a pleasant, gently sloping parcel with an existing artesian well, lots of road frontage with services including electric, fiber optic internet, and cable all on the road. Ideally situated 3.5 miles from the Lebanon Green, five miles from Dartmouth Hitchcock Medical Center and less than six miles from Dartmouth College this home has a wonderful location! Agent has personal interest in this property. Land Description: Near Golf Course | Corner | Country Setting | Near Hospital 

LAND INFORMATION 

 Lot Size: 2.17 acres Zoned: RL-2) Surveyed: Unk Flood Zone: No Road Frontage: 607 

 Electric: At Street Water: Drilled Well | On-Site Well Exists | Private Sewer: On-Site Septic Needed 

AREA INFORMATION 

| Deed Type - Warranty Easement - Yes Block - 32 Taxes $0 Assesed Value $168,800 |
| --- |</content>
</result>

<result id="5">
<title>Lebanon NH Land 199,000</title>
<url>https://www.granitenorthland.com/displayprop.php?Id=5078649&Lebanon-NH-Land+-for-sale-199000=</url>
<content>Lebanon NH Land 199,000

 Canaan NH 603-523-7200 / Enfield NH 603-632-5567 

 Price Change! reduced by $50,000 down 25% on August 17th 2026 $199,000 | 5.11 Acres | Price Per Acre $0 | Lebanon NH MLS# 5078649 

| |
| --- |

 Listed by Grant TylerBHHS Verani Upper Valley Cell: 603-678-1309 on March 9th 2026 

DESCRIPTION 

 This 5.11-acre parcel offers an excellent opportunity to build your dream home one of Lebanon's desired locations. The property has been partially cleared and features fairly level terrain, creating a strong starting point for future development. The acreage provides space and privacy while being surrounded by established homes on similarly sized parcels. The existing clearing and favorable topography offer flexibility when planning a future home site, outdoor living areas, or additional landscaping. The property enjoys a peaceful setting while remaining just minutes from the Lebanon Green and Upper Valley amenities, including Dartmouth-Hitchcock Medical Center, Dartmouth College, shopping, dining, and recreation. Opportunities for parcels of this size in such a convenient Lebanon location are increasingly limited. Land Description: Neighborhood | Country Setting | Level 

LAND INFORMATION 

 Lot Size: 5.11 acres Zoned: RL2) Surveyed: Yes Flood Zone: No Road Frontage: 225 

 Electric: At Street Water: None Sewer: None 

AREA INFORMATION 

| Deed Type - Warranty Block - 9 Taxes $3,186 Assesed Value $0 |
| --- |</content>
</result>
---


### Turn 221 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 222 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:             [
              "Winnemucca / Elko / Yerington NV",
              "$12k–$27k, 10–20 ac, no HOA",
              "Power at street or solar; septic not installed.",
            ],
            [
              "Nine Mile Falls / Davenport WA",
              "Power + septic on 2–10 ac",
              "$155k–$290k. WA wages are 0% but the land is not $100k.",
            ],
            [
              "Hill / Lebanon NH",
              "Septic or well on 2–21 ac",
              "$199k+. NH is 0-tax and snows; it is not this budget.",
            ],
- new_string:             [
              <Link href="https://www.compass.com/homedetails/95a-Par-2-Yerington-Nv-89447-Yerington-NV-89447/CNHHP_pid/">
                95A Par 2, Yerington NV
              </Link>,
              "10 ac, $39.9k, no HOA",
              "Power at street; septic needed. Representative of the NV raw-acreage cluster.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/19010-N-South-Bank-Rd-Nine-Mile-Falls-WA-99026/8LMBN_pid/">
                19010 N South Bank Rd, Nine Mile Falls WA
              </Link>,
              "10 ac, power + septic, $235k",
              "WA wages are 0% but this is not the $100k vacant cap.",
            ],
            [
              <Link href="https://www.granitenorthland.com/displayprop.php?Id=5078649">
                Lebanon NH 5.11 ac
              </Link>,
              "$199k, electric at street",
              "NH is 0-tax and snows; it is not this budget.",
            ],
            [
              <Link href="https://garrettsrealty.com/home/1330-river-rd-clarkson-ky-42726-68e90496">
                1330 River Rd, Clarkson KY (2.24 ac)
              </Link>,
              "$38k, water + electric at the road",
              "MLS 1720104. Adjacent lot. No septic. Do not confuse with 1720108.",
            ],

### Turn 223 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 224 (Assistant)
Every **Dropped this pull** address is now a listing link on [Land with power and septic](C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx). The house-plus-RV dropped table already had links.

That is locked for every **refresh**: dropped addresses get a primary listing URL, not plain text. Open that canvas beside the chat to click through.

### Turn 225 (Human)
<timestamp>Tuesday, Nov 10, 2026, 5:20 PM (UTC-5)</timestamp>
<user_query>
remove locations in texas
</user_query>

### Turn 226 (Assistant)
I'll drop Texas from the hunt filters, watch lists, and canvases.
[tool_request: Grep]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job
- pattern: Texas|TX |south Texas|Amarillo|Lubbock|Thornton
- glob: *.{md,tsx,mdc}
[tool_request: Grep]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases
- pattern: Texas|TX
- glob: *.canvas.tsx

### Turn 227 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
.\conversation.md
  117:Market: no live listing hit every requirement. Closest shapes were Texas — Dayton tiny + 3 RV pads ~$162k (may have sold), Breckenridge lake tiny + RV $229k (fails the 30-minute city clock), Bandera 3x 50-amp creek lot $400k (no casita, floodplain). “Sewer” on 1+ acre is almost always **septic**. Three occupied units (tiny house + casita + RV stay) often triggers **county RV-park rules**. Cleaner legal shape: owner lives on site; guests book **casita + pad as one stay**.
  119:Canvas: `canvases/rv-casita-property-search.canvas.tsx`. Brooks locked **~$200k cash**, **septic OK**, **city size flexible**. Climate 21 Sep 2026: **temperate four seasons**, **~4–6 in snow/year** preferred. Texas/NY/Prineville dropped. No full-spec Active under $200k in the belt.
  148:- 21 Sep 2026: Climate filter — temperate, ~4–6 inches of snow preferred. Dropped Gulf/Texas heat and NY snowbelt. Canvas updated.

.\land-utilities-watch.md
  20:- **State tax:** allowed. 0% wage tax is a plus, not a must. **Alaska out** (Brooks lock). Florida and south Texas may return if the other musts fit.
  43:- north Texas Amarillo Lubbock land septic installed under $100000
  49:Keshena WI Legend Lake (POA); Neshkoro WI Sold; Glidden WI Closed; Clifton Morrison Creek Pending; Grover NC Cleveland County RV ban; Westfield NC 1.00 acre; LandHabit Pottawatomie Sold; Lakeland GA (utilities not in); Meadview AZ (confirm utilities before reopening); Jefferson SD Sold; Riverton WY 8 Mile Rd Sold; Thornton TX (over cap); **all Alaska**; 5924 Adako Rd Lenoir NC (RA-20 10-acre RV rule); 1126 Rector Corner Marshall NC Sold; 7 Asher Dr Hardy AR Closed; 11150 NW 78th Chiefland FL Sold; 234 Lower Standing Rock Dover TN ($245k over cap); Gepp AR Serenity Ct Pending; Kyles Ford TN (power at road, septic needed); **1330 River Rd Clarkson KY MLS 1720104** (adjacent 2.24 ac, electric at road, no septic); 5 Peachers Ln Indian Mound (perc/permit, power at road); 195 Crisp Ln Decatur TN (no campers).

.\intake.md
  82:- Region: **temperate four-season** belt; **~4–6 inches of snow a year** preferred (light winter, not a snowpack). Hunt: TN valleys, NC piedmont/west valleys, northern AR, northern GA. Out: Gulf/south TX heat with no snow; Northeast snowbelt (~50 in+).
  100:- **State tax (updated 30 Sep 2026):** states **with** a wage income tax are in. 0% wage tax is a plus, not a must. **Alaska out** (Brooks, 21 Sep). Florida and south Texas may return if the other musts fit.

.\rv-casita-watch.md
  15:- Climate: temperate four seasons; **~4–6 in snow/year** (annual total / a few light events, not weeks of pack). Hunt: **TN valleys, NC piedmont/west valleys, northern AR, northern GA**. Out: Gulf / south-central TX heat; Northeast snowbelt (~50 in+).
  43:Skip: <1 acre, HOA campground lots as destination, Sold/Pending, Gulf/TX heat, NY snowbelt.
  47:Dayton TX Sold; George West expired; Clayton Pending; Happy TX off-market; Leakey Pending; Mountain City TN Sold; Bandera / Bastrop / Breckenridge TX (climate); Andover NY (~54 in snow); Prineville OR (high-desert); Eufaula OK (hot summers).
</workspace_result>

### Turn 228 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
  334:              <Link href="https://www.compass.com/homedetails/3246-Lcr-750-Thornton-TX-76687/1FGRI4_pid/">
  335:                3246 LCR 750, Thornton TX

C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\bronco-tire-shops.canvas.tsx
  17:        <H1>Michelin Defender LTX M/S2, then the shops</H1>

C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\rv-casita-property-search.canvas.tsx
  77:          ["Bandera / Bastrop / Breckenridge TX", "0–2 in", "95–100°F", "Out"],
  88:        Breckenridge TX lake tiny, Prineville OR (high-desert swings). Eufaula
  297:            northern AR, northern GA. Skip Gulf, south/central TX, FL, AZ,

C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\galveston-sep-2027-cruises.canvas.tsx
  51:        6:00 a.m. on day 2 (Texas law).

C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\us-cruise-departure-ports.canvas.tsx
  87:              "Galveston, TX",

C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\us-cruise-cheapest-season.canvas.tsx
  111:              "Caribbean / Bahamas / Mexico (FL, TX, Gulf)",
</workspace_result>

### Turn 229 (Assistant)
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- limit: 90
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- limit: 35
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- offset: 248
- limit: 30
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- offset: 101
- limit: 15

### Turn 230 (Function)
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
          Live refresh 10 Nov 2026, late morning ET. Cash ~$100k. Vacant with
          no house is a full option, not a fallback.
          Any US state except Alaska. Snow is optional. State income tax is
          allowed. Active only. Housing + rental offset, not the $152k
          business.
    30|        </Text>
      </Stack>

      <Grid columns={4} gap={12}>
        <Stat value="US − AK" label="Hunt map" />
        <Stat value="4" label="Active under cap" />
        <Stat value="$40k" label="Cheapest (Clarkson KY septic-in)" />
        <Stat value="Expired" label="Hilham TN" tone="warning" />
      </Grid>

    40|      <Callout tone="warning" title="Hilham expired 25 Sep 2026">
        Compass MLS history for KAARMLS 1333829 shows Expired on 25 Sep.
        RE/MAX and Zillow still syndicate as Active — treat those as stale.
        The cleanest unzoned under-cap lot is off the board until it is
        relisted. Under-cap Actives: Gainesville MO $55k, Clarkson KY $40k
        (septic-in lot), Silva MO $54.9k (clock gap), Lee Hollow TN $73k
        (offer + ROFR).
      </Callout>

      <Stack gap={8}>
    50|        <H2>Map</H2>
        <Table
          headers={["Rule", "Lock"]}
          rows={[
            ["In", "All US states except Alaska"],
            ["Alaska", "Hard no"],
            ["State income tax", "Allowed"],
            ["Snow", "Optional, not a must"],
            ["Still a plus", "0% wage tax if the lot also fits"],
          ]}
    60|        />
      </Stack>

      <Stack gap={8}>
        <H2>Locked filters</H2>
        <Table
          headers={["Filter", "Lock"]}
          rows={[
            [
              "State tax",
    70|              "Allowed. 0% wage tax is a plus, not a must. Alaska still out.",
            ],
            ["Status", "Active only"],
            ["Size", "More than 1 acre"],
            ["Electric", "On site: pole + meter or 50-amp"],
            ["Septic", "Tank installed, not perc"],
            ["Water", "Can add later"],
            ["HOA / POA", "Hard no"],
            ["Clock", "~30 min of a city or large town"],
            ["Snow", "Optional"],
    80|            ["Zoning", "Live in RV + guest pad + STR tiny house"],
            ["Cash", "~$100k. Do not spend emergency $35k or retirement."],
          ]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>Ranked Active board</H2>
        <Text>
          Rank is fit, then time-to-close. Status re-fetched 10 Nov morning.
    90|          Hilham is still off the Active board. New under-cap: Silva MO
... 312 lines not shown ...

### Turn 231 (Function)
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

export default function HouseRv250k() {
    20|  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>Land or house plus RV</H1>
        <Text tone="secondary">
          Two viable shapes, same other locks: Active, more than 1 acre,
          electric on lot, septic in, no HOA, ~30 min of a town, US except
          Alaska. Vacant land with no house is a full option (~$100k
          preferred). Site-built house or cabin plus RV hookups is the other
          (~$250k). Mobile and manufactured homes are out. Basement is a plus,
    30|          not a must. Live pull 10 Nov 2026, late morning ET.
        </Text>
      </Stack>

      <Grid columns={4} gap={12}>
        <Stat value="2" label="Viable shapes: vacant or house" />
... 283 lines not shown ...

### Turn 232 (Function)
[tool_response]
... 247 lines not shown ...

      <Stack gap={8}>
   250|        <H2>Dropped this pull (not tax or snow)</H2>
        <Table
          headers={["Place", "Looked like", "Why it is out"]}
          rowTone={[
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
   260|            "danger",
            "danger",
            "danger",
            "warning",
            "danger",
            "danger",
            "danger",
            "danger",
          ]}
          rows={[
   270|            [
              <Link href="https://www.compass.com/homedetails/174-Turkey-Town-Rd-Hilham-TN-38568/S3V8G_pid/">
                174 Turkey Town Rd, Hilham TN
              </Link>,
              "$76k, 2.5 ac, septic + power + water, unzoned",
              "Expired 25 Sep 2026 (KAARMLS 1333829). Syndication still stale-Active.",
            ],
            [
... 125 lines not shown ...

### Turn 233 (Function)
[tool_response]
... 100 lines not shown ...
## Land hunt (this chat, 21 Sep 2026)

Musts: Active; vacant OK; electric in (pole/meter or 50-amp); septic in; **>1 acre**; **no HOA**; ~30 min of a city/large town; zoning for **live-in RV + guest RV + STR dwelling**. Cash **~$100k**. Water later. **Snow optional. Taxed states in. Alaska out.**

Live pull **10 Nov 2026 morning:** Hilham still **Expired 25 Sep**. Vacant under-cap: Gainesville MO $55k; Clarkson KY MLS **1720108** $40k (septic in); **Silva MO $54.9k** (clock ~45 min); Lee Hollow TN $73k (ROFR). Spencer still $119k (no Slack drop). Canvas: `canvases/land-utilities-100k.canvas.tsx`. Watch: `land-utilities-watch.md`. **Refresh lock (10 Nov):** every Dropped this pull address is a listing link.

**Two viable shapes (locked 7 Nov 2026):** (1) **vacant land, no house**, electric + septic in, cash **~$100k** preferred, stretch vacant under **~$250k** still counts; (2) **site-built house/cabin + RV hookups**, cash **~$250k**. **Mobile / manufactured homes out** (Brooks, 15 Oct). **Basement is a plus, not a must** (Brooks, 7 Nov). 10 Nov house pull: **Sims AR $79k** still Active; **Casper WY $240k** still Active; **Paris TN $209.9k** shop + 50-amp (not a house). **Harriman Pending 3 Nov**. Valley Head still contingent. Canvas: `canvases/house-rv-250k.canvas.tsx`.

**Slack:** 13 Oct 2026 18:07 ET — v2 test posted `No new matches` to `#b2houselistings`. **7 Nov 2026:** v3 replacement draft opened in Automations (vacant ~$100k **and** house+RV ~$250k, no mobiles). After save: confirm 9:00 local, disable v2. Channel `#b2houselistings`. Spencer watch still $119k.
   110|
## Property search (21 Sep 2026)

Brooks asked for US land: 1+ acre, sewer / 50-amp / water RV hookups, existing casita or building, 30 minutes of a large town, then build a tiny house as home base and rent the RV with the casita.

Honest rank vs the income plan: **housing with a rental offset, not the $152k business.** One casita + one RV site is roughly **$10k–$25k net**. A licensed 20-site park can be a 2028 purchase; those listed this week at **$1M–$8M**.
... 64 lines not shown ...

### Turn 234 (Assistant)
[tool_request: Grep]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- pattern: Alaska|Texas|Thornton
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- limit: 45
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- offset: 318
- limit: 90

### Turn 235 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
  27:          Any US state except Alaska. Snow is optional. State income tax is
  54:            ["In", "All US states except Alaska"],
  55:            ["Alaska", "Hard no"],
  70:              "Allowed. 0% wage tax is a plus, not a must. Alaska still out.",
  317:              "Alaska is a hard no.",
  334:              <Link href="https://www.compass.com/homedetails/3246-Lcr-750-Thornton-TX-76687/1FGRI4_pid/">
  335:                3246 LCR 750, Thornton TX
  394:          Scan going forward: any US state except Alaska. Skip perc-only,
</workspace_result>

### Turn 236 (Function)
[tool_response]
# Land with power + septic (~$100k)

Chat: land hunt (this thread). Refresh on demand: say **refresh**. Do not quote a prior session’s status without re-fetching primary MLS the same day.

Last live check: **10 Nov 2026, late morning ET**.

## Locked filters

- **Active only.** Drop Sold, Pending, Contingent, Expired, Withdrawn.
    10|- Cash **~$100k**. Over-cap stays on the board only if it is the closest *use* match.
- **More than 1 acre** (1.00 acre fails).
- Electric **on the lot** (pole + meter or 50-amp). “At the road” is a gap.
- Septic **tank installed**. Perc / permit / “available” is a gap. A lagoon counts as installed wastewater but is not a conventional tank — flag it.
- Water can wait.
- **No HOA / POA.**
- ~30 min of a city or large town (Livingston-size towns are a soft pass until Brooks says no).
- Snow: **optional**. A 4–6 inch storm is a plus, not a must.
- Zoning musts: live in RV, guest RV pad, STR of a tiny house.
- **Vacant with no house is a full option** (locked 7 Nov 2026), not a near-miss of the house hunt.
    20|- **State tax:** allowed. 0% wage tax is a plus, not a must. **Alaska out** (Brooks lock). Florida and south Texas may return if the other musts fit.

Primary sources beat syndication.

## Watchlist (re-fetch these URLs)

| Address | MLS | Cap | Status this check | Primary URL |
| --- | --- | --- | --- | --- |
| 291 County Road 804, Gainesville MO | SMRMLS 60322873 | Under | Active $55k (CB 8 Nov) | https://www.compass.com/homedetails/291-County-Road-804-Gainesville-MO-65655/2DZT13_pid/ |
| 1330 River Rd, Clarkson KY (1.33 ac septic-in) | Metro Search 1720108 | Under | Active $40k (CB 30 Oct) | https://bluegrassteam.com/property/94-1720108-1330-River-Rd-Clarkson-KY-42726/ |
    30|| 0 Wayne 213, Silva MO | MARIS 26061620 | Under | Active $54.9k (clock ~45 min) | https://rivers.realty/mo-real-estate/silva/0-wayne-213-mls-26061620 |
| 737 Lee Hollow Rd, Indian Mound TN | RealTracs 3309049 | Under | Active $73k + ROFR (THFRE 10 Nov) | https://www.thfre.com/property/3309049/ |
| 706 Topside Dr, Spencer TN | 243934 / RealTracs 3184193 | Over | Active $119k — **price-drop alert to Slack** if below $119k | https://www.soldbyfarley.com/property/243934/ |
| 22 Old Bullen Gap Rd, Blue Ridge GA | 422394 | Over | Active $189.9k stretch vacant | https://www.compass.com/homedetails/22-Old-Bullen-Gap-Rd-Blue-Ridge-GA-30513/QVYQT_pid/ |
| 16471 Hwy 20, Casper WY | 20263876 | Over | Active $240k (CB 5 Nov) | https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/ |
| 174 Turkey Town Rd, Hilham TN | KAARMLS 1333829 | — | **Expired 25 Sep 2026** (watch for relist; syndication still stale-Active) | https://www.compass.com/homedetails/174-Turkey-Town-Rd-Hilham-TN-38568/S3V8G_pid/ |

## New-listing scan queries

- Tennessee unrestricted land septic installed electric acreage under $100000 Active
    40|- Missouri Kentucky Arkansas North Carolina land septic installed electric 2 acres under $100000 Active no HOA
- Florida land septic well electric 2 acres under $100000 Active no HOA
- Casper OR Cheyenne WY land septic RV hookup under $250000 Active
- north Texas Amarillo Lubbock land septic installed under $100000

Skip: perc-only, electric-at-the-road-only, HOA/POA lake lots, 1.00 acre, Sold/Pending/Expired, Alaska.
... 27 lines not shown ...

### Turn 237 (Function)
[tool_response]
... 317 lines not shown ...
            ],
            [
   320|              <Link href="https://www.compass.com/homedetails/48150-333rd-St-Jefferson-SD-57038/2G5HO8_pid/">
                48150 333rd St, Jefferson SD
              </Link>,
              "$88.5k, 2.5 ac, septic + rural water, near Sioux City",
              "Sold 28 May 2026.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/392-8-Mile-Rd-Riverton-WY-82501/LGO17_pid/">
                392 8 Mile Rd, Riverton WY
              </Link>,
   330|              "$75k, 6.7 ac, septic in, RV/tiny home allowed, no HOA",
              "Sold. Electric was at the road, not on the lot.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/3246-Lcr-750-Thornton-TX-76687/1FGRI4_pid/">
                3246 LCR 750, Thornton TX
              </Link>,
              "$175k, 1.08 ac, electric + septic + RV hookup, no HOA",
              "Over cap. Snow is no longer a reason to skip it.",
            ],
   340|            [
              <Link href="https://www.compass.com/homedetails/95a-Par-2-Yerington-Nv-89447-Yerington-NV-89447/CNHHP_pid/">
                95A Par 2, Yerington NV
              </Link>,
              "10 ac, $39.9k, no HOA",
              "Power at street; septic needed. Representative of the NV raw-acreage cluster.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/19010-N-South-Bank-Rd-Nine-Mile-Falls-WA-99026/8LMBN_pid/">
                19010 N South Bank Rd, Nine Mile Falls WA
   350|              </Link>,
              "10 ac, power + septic, $235k",
              "WA wages are 0% but this is not the $100k vacant cap.",
            ],
            [
              <Link href="https://www.granitenorthland.com/displayprop.php?Id=5078649">
                Lebanon NH 5.11 ac
              </Link>,
              "$199k, electric at street",
              "NH is 0-tax and snows; it is not this budget.",
   360|            ],
            [
              <Link href="https://garrettsrealty.com/home/1330-river-rd-clarkson-ky-42726-68e90496">
                1330 River Rd, Clarkson KY (2.24 ac)
              </Link>,
              "$38k, water + electric at the road",
              "MLS 1720104. Adjacent lot. No septic. Do not confuse with 1720108.",
            ],
          ]}
        />
   370|      </Stack>

      <Divider />

      <Stack gap={8}>
        <H2>Next move</H2>
        <H3>Call first</H3>
        <Text>
          Gainesville (Riley Collins, 417-712-1924) and Clarkson MLS 1720108
          (Ashlie Pearce, 502-536-9036) on status, lagoon vs tank, and RV/STR.
   380|          Lee Hollow only if the ROFR offer dies (Alison Seay, 931-542-7882).
        </Text>
        <H3>Daily Slack hunt</H3>
        <Text>
          v3 draft opened 7 Nov (vacant + house/RV). Confirm it is saved,
          9:00 local, and v2 is off. Spencer still $119k — no price-drop ping.
        </Text>
        <H3>If you will stretch cash for the use-match</H3>
        <Text>
          Casper at $240k is the turnkey RV layout (three dumps, 50-amp) in a
   390|          0-tax state. That is the 2028-house pool, not this $100k hunt, and
          it spends the cash-house money.
        </Text>
        <Text tone="secondary">
          Scan going forward: any US state except Alaska. Skip perc-only,
          electric-at-the-road-only, HOA/POA, and sub-acre lots. Say refresh
          to re-hit MLS.
        </Text>
      </Stack>
    </Stack>
   400|  );
}


### Turn 238 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:           Any US state except Alaska. Snow is optional. State income tax is
- new_string:           Any US state except Alaska and Texas. Snow is optional. State income tax is
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:         <Stat value="US − AK" label="Hunt map" />
- new_string:         <Stat value="US − AK − TX" label="Hunt map" />
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:             ["In", "All US states except Alaska"],
            ["Alaska", "Hard no"],
- new_string:             ["In", "All US states except Alaska and Texas"],
            ["Alaska", "Hard no"],
            ["Texas", "Hard no (locked 10 Nov 2026)"],
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:               "Allowed. 0% wage tax is a plus, not a must. Alaska still out.",
- new_string:               "Allowed. 0% wage tax is a plus, not a must. Alaska and Texas out.",
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:             "danger",
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
            "warning",
            "danger",
            "danger",
            "danger",
            "danger",
          ]}
- new_string:             "danger",
            "danger",
            "danger",
            "danger",
            "danger",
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
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:             [
              <Link href="https://www.compass.com/homedetails/3246-Lcr-750-Thornton-TX-76687/1FGRI4_pid/">
                3246 LCR 750, Thornton TX
              </Link>,
              "$175k, 1.08 ac, electric + septic + RV hookup, no HOA",
              "Over cap. Snow is no longer a reason to skip it.",
            ],
            [
- new_string:             [
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:           Scan going forward: any US state except Alaska. Skip perc-only,
- new_string:           Scan going forward: any US state except Alaska and Texas. Skip perc-only,
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:           electric on lot, septic in, no HOA, ~30 min of a town, US except
          Alaska.
- new_string:           electric on lot, septic in, no HOA, ~30 min of a town, US except
          Alaska and Texas.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: - **State tax:** allowed. 0% wage tax is a plus, not a must. **Alaska out** (Brooks lock). Florida and south Texas may return if the other musts fit.
- new_string: - **State tax:** allowed. 0% wage tax is a plus, not a must. **Alaska out** (Brooks lock). **Texas out** (Brooks, 10 Nov 2026). Florida may return if the other musts fit.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: - Casper OR Cheyenne WY land septic RV hookup under $250000 Active
- north Texas Amarillo Lubbock land septic installed under $100000

Skip: perc-only, electric-at-the-road-only, HOA/POA lake lots, 1.00 acre, Sold/Pending/Expired, Alaska.
- new_string: - Casper OR Cheyenne WY land septic RV hookup under $250000 Active

Skip: perc-only, electric-at-the-road-only, HOA/POA lake lots, 1.00 acre, Sold/Pending/Expired, Alaska, **all Texas**.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: Keshena WI Legend Lake (POA); Neshkoro WI Sold; Glidden WI Closed; Clifton Morrison Creek Pending; Grover NC Cleveland County RV ban; Westfield NC 1.00 acre; LandHabit Pottawatomie Sold; Lakeland GA (utilities not in); Meadview AZ (confirm utilities before reopening); Jefferson SD Sold; Riverton WY 8 Mile Rd Sold; Thornton TX (over cap); **all Alaska**;
- new_string: Keshena WI Legend Lake (POA); Neshkoro WI Sold; Glidden WI Closed; Clifton Morrison Creek Pending; Grover NC Cleveland County RV ban; Westfield NC 1.00 acre; LandHabit Pottawatomie Sold; Lakeland GA (utilities not in); Meadview AZ (confirm utilities before reopening); Jefferson SD Sold; Riverton WY 8 Mile Rd Sold; **all Texas** (incl. Thornton TX); **all Alaska**;
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- old_string: - **State tax (updated 30 Sep 2026):** states **with** a wage income tax are in. 0% wage tax is a plus, not a must. **Alaska out** (Brooks, 21 Sep). Florida and south Texas may return if the other musts fit.
- new_string: - **State tax (updated 30 Sep 2026):** states **with** a wage income tax are in. 0% wage tax is a plus, not a must. **Alaska out** (Brooks, 21 Sep). **Texas out** (Brooks, 10 Nov 2026). Florida may return if the other musts fit.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- old_string: Musts: Active; vacant OK; electric in (pole/meter or 50-amp); septic in; **>1 acre**; **no HOA**; ~30 min of a city/large town; zoning for **live-in RV + guest RV + STR dwelling**. Cash **~$100k**. Water later. **Snow optional. Taxed states in. Alaska out.**
- new_string: Musts: Active; vacant OK; electric in (pole/meter or 50-amp); septic in; **>1 acre**; **no HOA**; ~30 min of a city/large town; zoning for **live-in RV + guest RV + STR dwelling**. Cash **~$100k**. Water later. **Snow optional. Taxed states in. Alaska out. Texas out (10 Nov 2026).**
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\rv-casita-watch.md
- old_string: - Climate: temperate four seasons; **~4–6 in snow/year** (annual total / a few light events, not weeks of pack). Hunt: **TN valleys, NC piedmont/west valleys, northern AR, northern GA**. Out: Gulf / south-central TX heat; Northeast snowbelt (~50 in+).
- new_string: - Climate: temperate four seasons; **~4–6 in snow/year** (annual total / a few light events, not weeks of pack). Hunt: **TN valleys, NC piedmont/west valleys, northern AR, northern GA**. Out: **all Texas** (Brooks, 10 Nov 2026); Gulf heat; Northeast snowbelt (~50 in+).
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\rv-casita-watch.md
- old_string: Skip: <1 acre, HOA campground lots as destination, Sold/Pending, Gulf/TX heat, NY snowbelt.
- new_string: Skip: <1 acre, HOA campground lots as destination, Sold/Pending, **all Texas**, Gulf heat, NY snowbelt.

### Turn 239 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 240 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 241 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 242 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 243 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 244 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 245 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 246 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 247 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 248 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 249 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 250 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md has been updated.

### Turn 251 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md has been updated.

### Turn 252 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\rv-casita-watch.md has been updated.

### Turn 253 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\rv-casita-watch.md has been updated.

### Turn 254 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- old_string: - Region: **temperate four-season** belt; **~4–6 inches of snow a year** preferred (light winter, not a snowpack). Hunt: TN valleys, NC piedmont/west valleys, northern AR, northern GA. Out: Gulf/south TX heat with no snow; Northeast snowbelt (~50 in+).
- new_string: - Region: **temperate four-season** belt; **~4–6 inches of snow a year** preferred (light winter, not a snowpack). Hunt: TN valleys, NC piedmont/west valleys, northern AR, northern GA. Out: **all Texas** (10 Nov 2026); Gulf heat; Northeast snowbelt (~50 in+).
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- old_string: Last updated: 2026-11-10
- new_string: Last updated: 2026-11-10 (Texas out)
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\rv-casita-property-search.canvas.tsx
- offset: 290
- limit: 12

### Turn 255 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md has been updated.

### Turn 256 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md has been updated.

### Turn 257 (Function)
[tool_response]
... 289 lines not shown ...
   290|            Filters are locked in rv-casita-watch.md. Re-fetch Compass /
            GAMLS / NCRMLS / REALTRACS / ARKMLS the same day. Ignore
            syndication if the MLS says Sold or Pending.
          </Text>
          <Text>
            Geography: unincorporated TN (Nashville–Knoxville–Chattanooga
            triangle), NC west of Charlotte but below the high Balds,
            northern AR, northern GA. Skip Gulf, south/central TX, FL, AZ,
            and the Northeast snowbelt.
          </Text>
   300|          <Text>
            1–5 acres, existing 200–800 sf dwelling, listed full hookup or
... 14 lines not shown ...

### Turn 258 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\rv-casita-property-search.canvas.tsx
- old_string:             northern AR, northern GA. Skip Gulf, south/central TX, FL, AZ,
- new_string:             northern AR, northern GA. Skip all Texas, Gulf, FL, AZ,

### Turn 259 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\rv-casita-property-search.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 260 (Assistant)
**Texas is out** of the land and house-plus-RV hunt, same as Alaska.

Thornton TX is off [Land with power and septic](C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx). Future refreshes will not scan Texas.

If the v3 Slack alert is already saved, add **Texas out** in its instructions so cloud runs match this lock.

### Turn 261 (Human)
<timestamp>Tuesday, Nov 10, 2026, 5:22 PM (UTC-5)</timestamp>
<user_query>
what is the maximum price we are searching for on a property currently?
</user_query>

### Turn 262 (Assistant)
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- offset: 89
- limit: 20

### Turn 263 (Function)
[tool_response]
... 88 lines not shown ...
## Land-only hunt (opened 21 Sep 2026, this chat)
    90|
Locked 21 Sep 2026:

- **Vacant with no house is a full option** if electric + septic are in (building not required). Locked again 7 Nov 2026: do not treat vacant as a near-miss of the house hunt.
- Cash cap **~$100k** preferred for vacant; stretch vacant can sit under the **~$250k** house-option envelope
- Electric: pole + meter **or** 50-amp pedestal
- Water: **can add later**
- Zoning musts: **live in RV**, **guest RV pads**, **STR of a tiny house/casita**. Long-term house rental is not a must.
- Snow: **optional** (locked 30 Sep 2026). A 4–6 inch storm is a plus, not a must.
- Active only; **>1 acre**; **no HOA**; ~30 min of a city or large town.
   100|- **State tax (updated 30 Sep 2026):** states **with** a wage income tax are in. 0% wage tax is a plus, not a must. **Alaska out** (Brooks, 21 Sep). **Texas out** (Brooks, 10 Nov 2026). Florida may return if the other musts fit.

Live board: `land-utilities-watch.md`. Analysis: `canvases/land-utilities-100k.canvas.tsx`. Refresh **10 Nov**: Hilham still Expired 25 Sep. Vacant under-cap: Gainesville MO $55k; Clarkson KY **MLS 1720108** $40k (septic in — not adjacent 1720104); **Silva MO $54.9k** (clock ~45 min); Lee Hollow TN $73k (ROFR).

**House + RV option (15 Oct 2026):** cash **~$250k** if the lot already has a **site-built** house/cabin **and** RV hookups. **No mobile / manufactured homes.** **Basement is a nice-to-have** (7 Nov 2026), not a must. **Vacant land remains a co-equal option** (7 Nov). Combined board: `canvases/house-rv-250k.canvas.tsx`. 10 Nov house pull: Sims AR $79k still Active; Casper WY $240k still Active; **Paris TN $209.9k** shop + 50-amp (not a house). **Harriman Pending 3 Nov**. Valley Head AL still contingent.

This is housing + rental offset, not the $152k business. Do not spend emergency $35k or retirement.


### Turn 264 (Assistant)
The ceiling right now is **about $250,000**.

That is the cap for a **site-built house or cabin plus RV hookups**. Vacant land with electric and septic in is preferred around **$100,000**, and stretch vacant can go up to that same **~$250k** envelope.

Gadsden Way at $299,900 was dropped as over cap. Do not spend the emergency $35k or retirement on this.

### Turn 265 (Human)
<timestamp>Tuesday, Nov 10, 2026, 5:23 PM (UTC-5)</timestamp>
<user_query>
Let's increase ceiling to 300000
</user_query>

### Turn 266 (Human)
<timestamp>Tuesday, Nov 10, 2026, 5:23 PM (UTC-5)</timestamp>
<user_query>
and refresh listings
</user_query>

### Turn 267 (Assistant)
I'll lock the search ceiling at **$300,000**, then re-fetch live listings—including anything that was over $250k and now fits.
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- offset: 89
- limit: 20
[tool_request: GetDynamicTools]
- namespace: cursor
- toolName: WebSearch
[tool_request: GetDynamicTools]
- namespace: cursor
- toolName: WebFetch

### Turn 268 (Function)
[tool_response]
# Land with power + septic (~$100k)

Chat: land hunt (this thread). Refresh on demand: say **refresh**. Do not quote a prior session’s status without re-fetching primary MLS the same day.

Last live check: **10 Nov 2026, late morning ET**.

## Locked filters

- **Active only.** Drop Sold, Pending, Contingent, Expired, Withdrawn.
    10|- Cash **~$100k**. Over-cap stays on the board only if it is the closest *use* match.
- **More than 1 acre** (1.00 acre fails).
- Electric **on the lot** (pole + meter or 50-amp). “At the road” is a gap.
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
| 706 Topside Dr, Spencer TN | 243934 / RealTracs 3184193 | Over | Active $119k — **price-drop alert to Slack** if below $119k | https://www.soldbyfarley.com/property/243934/ |
| 22 Old Bullen Gap Rd, Blue Ridge GA | 422394 | Over | Active $189.9k stretch vacant | https://www.compass.com/homedetails/22-Old-Bullen-Gap-Rd-Blue-Ridge-GA-30513/QVYQT_pid/ |
| 16471 Hwy 20, Casper WY | 20263876 | Over | Active $240k (CB 5 Nov) | https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/ |
| 174 Turkey Town Rd, Hilham TN | KAARMLS 1333829 | — | **Expired 25 Sep 2026** (watch for relist; syndication still stale-Active) | https://www.compass.com/homedetails/174-Turkey-Town-Rd-Hilham-TN-38568/S3V8G_pid/ |

## New-listing scan queries

- Tennessee unrestricted land septic installed electric acreage under $100000 Active
    40|- Missouri Kentucky Arkansas North Carolina land septic installed electric 2 acres under $100000 Active no HOA
- Florida land septic well electric 2 acres under $100000 Active no HOA
- Casper OR Cheyenne WY land septic RV hookup under $250000 Active

Skip: perc-only, electric-at-the-road-only, HOA/POA lake lots, 1.00 acre, Sold/Pending/Expired, Alaska, **all Texas**.

## Do not revive

Keshena WI Legend Lake (POA); Neshkoro WI Sold; Glidden WI Closed; Clifton Morrison Creek Pending; Grover NC Cleveland County RV ban; Westfield NC 1.00 acre; LandHabit Pottawatomie Sold; Lakeland GA (utilities not in); Meadview AZ (confirm utilities before reopening); Jefferson SD Sold; Riverton WY 8 Mile Rd Sold; **all Texas** (incl. Thornton TX); **all Alaska**; 5924 Adako Rd Lenoir NC (RA-20 10-acre RV rule); 1126 Rector Corner Marshall NC Sold; 7 Asher Dr Hardy AR Closed; 11150 NW 78th Chiefland FL Sold; 234 Lower Standing Rock Dover TN ($245k over cap); Gepp AR Serenity Ct Pending; Kyles Ford TN (power at road, septic needed); **1330 River Rd Clarkson KY MLS 1720104** (adjacent 2.24 ac, electric at road, no septic); 5 Peachers Ln Indian Mound (perc/permit, power at road); 195 Crisp Ln Decatur TN (no campers).

    50|## House + RV option (~$250k, locked 15 Oct 2026)

**Second viable shape**, same lot locks, plus a **site-built house/cabin** and RV hookups. Cash **~$250k**. **Mobile / manufactured homes are out.** **Basement is a nice-to-have**, not a must. Vacant land is not dropped for lacking a house — it stays on the vacant board (preferred ~$100k; stretch vacant under ~$250k still counts).

| Address | MLS | Status this check | Primary URL |
| --- | --- | --- | --- |
| 660 Barber Rd, Sims AR | CARMLS 26035658 | Active $79k · 2022 tiny home (not MH) + RV hookup, amp TBD | https://searcy.remaxarkansas.com/realestate/details/133959721/660-barber-road-sims-ar-71969 |
| 16471 Hwy 20, Casper WY | 20263876 | Active $240k · 1-bed + multi-RV (CB 5 Nov) | https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/ |
| 8907 Hwy 218 Byp, Paris TN | 136895 | Active $209.9k · shop + 50-amp RV + septic tank (not a house) | https://www.thfre.com/property/136895/ |
| 592 Morgan Co Hwy, Harriman TN | 1353824 | **Pending 3 Nov** $160k · shop-bath + dual 50-amp | https://www.innovatelistings.com/property/tnknox-20260824190342080801000000/ |
    60|| 519 Carmichael Rd, Valley Head AL | 21927111 | **Contingent 1 Oct** · house + full RV | https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989 |

## Price alerts (Slack `#b2houselistings`)

- **706 Topside Dr, Spencer TN 38585** — ping if asking price falls **below $119,000**. Baseline locked **8 Oct 2026**. MLS 243934 / RealTracs 3184193. Also ping Pending, Contingent, Sold, or Expired. Do not ping if it stays Active at $119k. **10 Nov: still Active $119k — no ping.**

## After each refresh

Update this file’s **Last live check**, `intake.md`, `conversation.md`, `canvases/land-utilities-100k.canvas.tsx`, and `canvases/house-rv-250k.canvas.tsx`.

    70|**Dropped this pull must have listing links.** Every Place cell is a clickable primary MLS/broker URL, not plain text. Grouped regions get a representative listing link. Do this on every **refresh**, including new drops that pull.


### Turn 269 (Function)
[tool_response]
... 88 lines not shown ...
## Land-only hunt (opened 21 Sep 2026, this chat)
    90|
Locked 21 Sep 2026:

- **Vacant with no house is a full option** if electric + septic are in (building not required). Locked again 7 Nov 2026: do not treat vacant as a near-miss of the house hunt.
- Cash cap **~$100k** preferred for vacant; stretch vacant can sit under the **~$250k** house-option envelope
- Electric: pole + meter **or** 50-amp pedestal
- Water: **can add later**
- Zoning musts: **live in RV**, **guest RV pads**, **STR of a tiny house/casita**. Long-term house rental is not a must.
- Snow: **optional** (locked 30 Sep 2026). A 4–6 inch storm is a plus, not a must.
- Active only; **>1 acre**; **no HOA**; ~30 min of a city or large town.
   100|- **State tax (updated 30 Sep 2026):** states **with** a wage income tax are in. 0% wage tax is a plus, not a must. **Alaska out** (Brooks, 21 Sep). **Texas out** (Brooks, 10 Nov 2026). Florida may return if the other musts fit.

Live board: `land-utilities-watch.md`. Analysis: `canvases/land-utilities-100k.canvas.tsx`. Refresh **10 Nov**: Hilham still Expired 25 Sep. Vacant under-cap: Gainesville MO $55k; Clarkson KY **MLS 1720108** $40k (septic in — not adjacent 1720104); **Silva MO $54.9k** (clock ~45 min); Lee Hollow TN $73k (ROFR).

**House + RV option (15 Oct 2026):** cash **~$250k** if the lot already has a **site-built** house/cabin **and** RV hookups. **No mobile / manufactured homes.** **Basement is a nice-to-have** (7 Nov 2026), not a must. **Vacant land remains a co-equal option** (7 Nov). Combined board: `canvases/house-rv-250k.canvas.tsx`. 10 Nov house pull: Sims AR $79k still Active; Casper WY $240k still Active; **Paris TN $209.9k** shop + 50-amp (not a house). **Harriman Pending 3 Nov**. Valley Head AL still contingent.

This is housing + rental offset, not the $152k business. Do not spend emergency $35k or retirement.


### Turn 270 (Function)
[tool_response]
{"tool":"WebSearch","description":"Search web for real-time info on any topic; use for up-to-date facts not in training data, like current events or tech updates. Results include snippets and URLs.","inputSchema":{"type":"object","properties":{"search_term":{"type":"string","description":"The search term to look up on the web. Be specific and include relevant keywords for better results. For technical queries, include version numbers or dates if relevant."},"explanation":{"type":"string","description":"One sentence explanation as to why this tool is being used, and how it contributes to the goal."}},"required":["search_term"]}}

### Turn 271 (Function)
[tool_response]
{"tool":"WebFetch","description":"Fetch content from a specified URL and return its contents in a readable markdown format. Use this tool when you need to retrieve and analyze web content.","inputSchema":{"type":"object","properties":{"url":{"type":"string","description":"The URL to fetch. The content will be converted to a readable markdown format."},"requestSmartModeApproval":{"type":"boolean","description":"Set to true when immediately retrying the exact same fetch after Auto-review blocks it and you decide the user should approve it through the native approval card."},"smartModeBlockReason":{"type":"string","description":"Provide the exact block reason returned by Auto-review in the prior rejection. Required when requestSmartModeApproval is true so the approval card shows the original classifier reason without re-running the classifier."}},"required":["url"]}}

### Turn 272 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://searcy.remaxarkansas.com/realestate/details/133959721/660-barber-road-sims-ar-71969"}
- mcpDetails: {"description":"Re-fetch Sims AR tiny home listing status"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.thfre.com/property/3309049/"}
- mcpDetails: {"description":"Re-fetch Lee Hollow TN ROFR status"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.soldbyfarley.com/property/243934/"}
- mcpDetails: {"description":"Re-fetch Spencer TN Topside price"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.thfre.com/property/136895/"}
- mcpDetails: {"description":"Re-fetch Paris TN shop plus RV listing"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989"}
- mcpDetails: {"description":"Re-fetch Valley Head AL contingent status"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://www.compass.com/homedetails/1034-Gadsden-Way-Spencer-TN-38585/SC3CV_pid/"}
- mcpDetails: {"description":"Fetch Gadsden Way now under 300k ceiling"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"explanation":"Confirm Gainesville Casper Silva Clarkson Harriman Bullen Gap still Active.","search_term":"291 County Road 804 Gainesville MO Active OR 16471 Highway 20 Casper WY Active OR Wayne 213 Silva MO 26061620 OR 592 Morgan Harriman Pending OR 22 Old Bullen Gap Blue Ridge"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"explanation":"Scan house plus RV under 300k excluding Texas Alaska mobiles.","search_term":"cabin house RV 50-amp septic acreage for sale under $300000 Active 2026 Tennessee Arkansas Georgia Kentucky Missouri no manufactured"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"explanation":"Check Gadsden Way Spencer and Standing Rock Dover now that ceiling is 300k.","search_term":"1034 Gadsden Way Spencer TN 299900 Active 2026 OR 234 Lower Standing Rock Dover TN"}

### Turn 273 (Function)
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

- 70 days on site
- 64 views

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

### Turn 274 (Function)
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

106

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

### Turn 275 (Function)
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

### Turn 276 (Function)
[tool_response]
# Content from https://www.thfre.com/property/136895/

Page image: https://property-images.realgeeks.com/tnvalley/2451932ad5dc96d8f850e86375b65761.jpg

8907 Hwy 218th Byp, Paris, 38242

# 8907 Hwy 218th Byp, Paris, TN 38242

: $209,900

 

## Show Photos

List Price

$209,900

Status

ACTIVE

Price Change

▼ $15,100 1790670128

MLS#

136895

Subtype

Land

Lot Size

218,235

Acres

5.01

MLS Area Major

Paris

 (731) 407-4107 

### Property Description

Ready to put your shovel in the dirt and start digging into your next chapter? Welcome to 8907 Highway 218 Bypass in Paris, TN. Situated on 5.01 unrestricted acres with approximately 275 feet of road frontage, this property offers the flexibility to build, invest, or create your own private retreat. Improvements include a 30' x 50' shop with an attached 12' x 50' lean-to, water service, 220-volt electric, bathroom rough-in, completed perc test, and an installed 1,000-gallon septic tank. City water is has already been ran and natural gas and internet is available at the road. An additional RV hookup with 50-amp service and its own septic connection provides added convenience for temporary living or guests. Conveniently located just minutes from town, this property offers a rare opportunity to own unrestricted acreage with many of the costly improvements already in place.

(731) 407-4107 (//(731) 407-4107)

### Additional Information

Taxes

$263

Elementary School

Henry

Middle School

Henry

High School

Grove / Hchs

Tennessee Home & Farm Real Estate 1304 East Wood St., Paris, Tennessee 38242 (731) 407-4107

1304 East Wood St., Paris, Tennessee 38242

### Turn 277 (Function)
[tool_response]
# Content from https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989

Page image: https://content.mediastg.net/dyna_images/mls/10333/331941.jpgx?h=1000&d=2026-10-01T07:08:46.3530000

See All 23 Photos

# 519 Carmichael Road Valley Head, AL 35989

Single Family · 2 Beds · 1 Full Bath · 1,169 Sq. ft. | 2.00 Acres

$195,000 Contingent 

## 519 Carmichael Road Overview

Time on Site:
: 80 days
Visits:
: 148

Peaceful 2-Acre Property with RV Hookup, Workshop & Updated Home! This home offers 2 bedrooms plus a flexible bonus room usable as a third bedroom, office, or living space, along with 1 full bathroom. Thoughtfully updated with a new roof, HVAC, 30x30 carport, full 2 acres fenced and gated, 10x20 outbuilding and much more! The carport with an attached building great for hobbies, equipment, or workshop use. This property also offers a full RV hookup with septic, water, electric, and separate internet service—perfect for RV living, guests, or income potential. Plenty of room for animals, gardening, homesteading, or simply enjoying peaceful country living. Come camp in nature every day!

## 519 Carmichael Road Facts & Features

- Type Single Family
- Sq. ft. 1,169
- Price/Sq.ft.$167
- Lot 2.00 Acres

## Details

### General

#### Association/HOA

- Association: false

#### School Information

- Elementary School: Valley Head Elementary
- Middle Or Junior School: Valley Head
- High School: Valley Head High

#### Building Information

- New Construction: false
- Year Built: 1940

#### Location/Region

- Country: US
- County Or Parish: DEKALB
- Subdivision Name: Metes And Bounds

#### General Information

- Parcel Number: 1004190001037.000
- Property Sub Type: Single Family Residence
- Property Type: Residential

### Interior

#### Beds/Baths

- Bathrooms Full: 1
- Bedrooms: 2

#### General Information

- Appliances: Oven,Dishwasher,Microwave,Refrigerator,Dryer,Washer,Electric Water Heater
- Fireplace Features: None
- Fireplace: false
- Fireplaces Total: 0
- Foundation Details: See Remarks
- Levels: One
- Living Area: 1169
- Living Area Source: Realtor Measured
- Living Area Units: Square Feet
- Rooms Total: 8

### Exterior

#### Parking Information

- Parking Features: Carport,Detached Carport,Driveway-Gravel

#### Lot Information

- Lot Size Acres: 2
- Lot Size Area: 2
- Lot Size Square Feet: 87120
- Lot Size Units: Acres

#### Building Exterior/Construction

- Architectural Style: Ranch/1 Story
- Patio And Porch Features: Covered Porch
- Property Attached: false

#### General Information

- Carport Spaces: 2
- Exterior Features: Det. Bldg,Drive-Gravel
- Pool Private: false
- Sewer: Septic Tank

## 519 Carmichael Road Neighborhood

### Community

#### 35989 (VALLEY HEAD) Demographics

34 Median Age

67 Population Density (per sq. mile)

25% College Educated

$42,652 Estimated Median Income

1,109 Estimated Total Home Owners

282 Estimated Total Renters

80% / 20% Estimated Owner / Renter Divide

3 Estimated Average Household Size

Community data courtesy of LiveBy, Inc.

### Schools

#### High Schools

School data courtesy of LiveBy, Inc. School ratings are based on a scale of 1-5, with 5 being the highest rating and 1 being the lowest rating.

## 519 Carmichael Road Monthly Cost

### $986 Estimated Monthly Cost*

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
| 2/2/2025 Source: Valley MLS | Added to Database | February 02, 2025 | |

### Turn 278 (Function)
[tool_response]
Error fetching URL https://www.compass.com/homedetails/1034-Gadsden-Way-Spencer-TN-38585/SC3CV_pid/: Error fetching URL, status code: 406 Not Acceptable

### Turn 279 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [291 County Road 804, Gainesville, MO 65655, MLS# 60322873 - moselmo](https://www.realty.com/land-listings/1059196814/291-County-Road-804-Gainesville-MO-65655)
2. [Wayne 213, Silva, MO 63964 | MLS 26061620 | Listing Information | Berkshire Hathaway HomeServices Select Properties | Berkshire Hathaway HomeServices Select Properties](https://global.bhhs.com/landlots-for-sale/Wayne-213-Silva-MO-63964-439798446)
3. [0  Wayne 213 , Silva, MO | MLS# 26061620 - Brooks & Young Realty](https://brooksandyoung.com/mo-real-estate/silva/0-wayne-213-mls-26061620)
4. [5757 Blue Sky Road, Casper, 82604](https://www.forefrontrealtors.com/property/20265207/)
5. [0000 STUCKENHOFF ST, CASPER, WY 82601 | REMAX](https://www.remax.com/wy/casper/home-details/0000-stuckenhoff-st-casper-wy-82601/5829684549762795757/M00000679/20260776)

Synthesis:
291 County Road 804, Gainesville, MO is no longer active; it is listed as closed. [1] Wayne 213, Silva, MO remains active at $54,900 for 2.04 acres. [2][3] The Casper, WY results are active land listings, but none specifically match Highway 20. [4][5][6][7][8]

Highlights:
<result id="1">
<title>291 County Road 804, Gainesville, MO 65655, MLS# 60322873 - moselmo</title>
<url>https://www.realty.com/land-listings/1059196814/291-County-Road-804-Gainesville-MO-65655</url>
<content>291 County Road 804, Gainesville, MO 65655, MLS# 60322873 - moselmo

 StreetView 

 Closed 

 

$55,000

# 291 County Road 804, Gainesville, MO 65655 

Ozarks Getaway with Pond and Utilities in PlaceWooded Ozarks Acreage with Pond, Utilities, and RV Setup Near Gainesville, Missouri. Located just 5 minutes from Gainesville, this 3.33-acre property offers the privacy, flexibility, and natural setting that buyers are searching for in the Missouri Ozarks. Mostly wooded with a peaceful pond and a blend of open and shaded ground, the property creates a quiet retreat while still providing convenient access to town and nearby recreation. A level, cleared pad is already in place and ready for an RV, camper, or mobile home, making this an ideal setup for a weekend getaway, full-time residence, hunting basecamp, or future homesite. Utilities are already established with electric, septic, and a private well that is less than two years old, saving a new owner significant time and expense. The land offers usable terrain with room to enjoy outdoor living, gardening, recreation, or additional improvements. The pond adds character and creates a relaxing atmosphere that is difficult to find in smaller acreage tracts. Located less than 20 minutes from Bull Shoals Lake, the property places you close to some of the best boating, fishing, and outdoor recreation in the Ozarks while still maintaining a secluded country feel. With no restrictions in place, you have the freedom to use the property the way that best fits your lifestyle and goals. Whether you are looking for a recreational property, RV getaway, investment opportunity, or future build site, this acreage offers a strong combination of utilities, privacy, location, and flexibility.

 Listing By: Riley Collins - United Country-Cozort Realty, Inc. 

- MLS# 60322873
- Date Listed 05/06/2026 
- Bedrooms - 
- Bathrooms
- Lot Size 3.33 acres (145,055 sq. ft) 
- Subdivision N/A 
- Property Type
- County Ozark 
- Water Private, Well 

## Exterior / Lot Features

- Exterior None 
- Roof -
- Lot Size Acres 3.33 
- Lot Size SQFT 145,054.80 
- Lot Features Wooded, Few Trees 

### Directions

From Gainesville take 5 North, Left on Old Highway 5, Right on County Road 804. Property on Right.

...

### Overview

 Almost all errands require a car. It is possible to get on a bus. Minimal bike infrastructure.

...

## Property Change History

 9 Sep 2026 

 List Price decreased from $60,000 to $55,000 

## Points of Interest near 291 County Road 804, Gainesville, MO 65655

 Transport • Professional 

0.9 mi

Distance

 Gainesville Memorial Airport, Gainesville, MO, USA 

 Transport 

 Education 

2.32 mi

 Education 

This property is no longer on the market.

## Frequently Asked Questions for 291 County Road 804

## What is 291 County Road 804? 

 291 County Road 804, Gainesville, MO 65655 in Gainesville, MO 65655 is a land listed at $55,000. Highlights include 3.33 acre lot. Realty.com has 12 photos, sales history, school insights, and mortgage tools for this listing.

...

Realty.com has 12 photos of 291 County Road 804. 

## What’s the full address of this home? 

 The full address for this home is 291 County Road 804, Gainesville, MO 65655. 

## How long has this home been listed on Realty.com? 

 291 County Road 804 has been listed on Realty.com since Wed May 06, 2026</content>
</result>

<result id="2">
<title>Wayne 213, Silva, MO 63964 | MLS 26061620 | Listing Information | Berkshire Hathaway HomeServices Select Properties | Berkshire Hathaway HomeServices Select Properties</title>
<url>https://global.bhhs.com/landlots-for-sale/Wayne-213-Silva-MO-63964-439798446</url>
<content>FOR SALE $ 54,900 

# Wayne 213 Silva, MO 63964 

 Land Land Lot

 2.04 Acres Lot 

 

 

See All 14 Photos

 Courtesy: Libby Clark - Poplar Bluff Realty Inc 

#### Description for Wayne 213 Silva, MO 63964 

Prime location in the Ozarks within minutes of Sam A. Baker State Park, Wappapello Lake, St. Francis River and Black River. Just off of Highway 67 on County Road 213. Located 120 miles from St. Louis, 45 minutes to Farmington and Poplar Bluff. Property has been recently cleared with some woods, an old garden spot and a wet weather creek. Level 2.04 acres with electric, well and septic in place. Perfect spot to build your getaway cabin, full-time home or bring your camper and side x side and enjoy all the natural beauty this area has to offer.

#### Property Details 

 MLS# 26061620 Property Type Land, Other County Wayne 

 Lot Size 2.04 Acres 

 Water Private Water, Well Sewer Septic Tank 

 Subdivision n/a 

School Information

 District Greenville R-II Elementary Greenville Elem. Middle Greenville Jr. High High Greenville High 

 Exterior / Lot Features 

Zoning
: Residential

Additional Exterior/Lot Features
: Few Trees, Open Lot.

 Financial Considerations 

 Tax/Property ID 03-7.0-25-000-000-0016.000 Tax Year 2025 

Terms: Cash, Conventional</content>
</result>

<result id="3">
<title>0  Wayne 213 , Silva, MO | MLS# 26061620 - Brooks & Young Realty</title>
<url>https://brooksandyoung.com/mo-real-estate/silva/0-wayne-213-mls-26061620</url>
<content>0 Wayne 213 , Silva, MO | MLS# 26061620 - Brooks & Young Realty

## Lot/Land for Sale: 0 Wayne 213, Silva, MO 63964 

$54,900

$54,900

 0 Wayne 213, Silva, MO 63964 

Price:

$54,900

Type Lot/Land Lot Size 2.04 acres

City Silva County Wayne School District Greenville R-II Subdivision n/a

MLS 26061620 Status Active DOM 44 days

Prime location in the Ozarks within minutes of Sam A. Baker State Park, Wappapello Lake, St. Francis River and Black River. Just off of Highway 67 on County Road 213. Located 120 miles from St. Louis, 45 minutes to Farmington and Poplar Bluff. Property has been recently cleared with some woods, an old garden spot and a wet weather creek. Level 2.04 acres with electric, well and septic in place. Perfect spot to build your getaway cabin, full-time home or bring your camper and side x side and enjoy all the natural beauty this area has to offer.

## Lot & Building Features

Sewer Septic Tank Tax Year 2025 Water Well

## Community and Schools

Elementary School Greenville Elem. Junior High School Greenville Jr. High Senior High School Greenville High

## Price History of 0 Wayne 213, Silva, MO

| Date | Name | Price | Difference |
| --- | --- | --- | --- |
| 09/23/2026 | Listing Price | $54,900 | N/A |

...

201 W. Booneslick Warrenton, MO 63383 

636-377-4332 (6363774332)

...

Some properties which appear for sale on this web site may subsequently have sold or may no longer be available. Walk Score map and data provided by Walk Score. Google map provided by Google.</content>
</result>

<result id="4">
<title>5757 Blue Sky Road, Casper, 82604</title>
<url>https://www.forefrontrealtors.com/property/20265207/</url>
<content>5757 Blue Sky Road, Casper, 82604

(307) 224-1523

# 5757 Blue Sky Road, Casper, WY 82604

: $149,900

 

## Show Photos

List Price

$149,900

Status

ACTIVE

MLS#

20265207

Days on Market

22

Acres

20

Subdivision

No Subdivision

 (307) 224-1523 

### Property Description

Bring your vision to life on this beautiful 20-acre parcel offering wide open spaces, scenic views, and endless possibilities for your future homesite! With the Casper Canal winding through the property and deer and antelope frequently roaming the area, this land offers a peaceful setting surrounded by Wyoming's natural beauty. Enjoy the privacy and freedom of country living while creating a space that's uniquely yours just 20 minutes from Downtown Casper, Wyoming. Whether you're dreaming of building your forever home or simply looking for room to spread out, this property offers an incredible opportunity to make that dream a reality! Call or Text Allison LaBar with Real Estate Leaders for a private tour. (307) 315-5442

(307) 224-1523 (//(307) 224-1523)

### Additional Information

Tax Year

2026

Terms

cash or new loan

Style

Yes

Fencing

Barbed Wire

Garage Spaces

Lot Size

871,200

Electric

Rocky Mountain Power

Water

Well

Sewer

None</content>
</result>

<result id="5">
<title>0000 STUCKENHOFF ST, CASPER, WY 82601 | REMAX</title>
<url>https://www.remax.com/wy/casper/home-details/0000-stuckenhoff-st-casper-wy-82601/5829684549762795757/M00000679/20260776</url>
<content>0000 STUCKENHOFF ST, CASPER, WY 82601 | REMAX

$45,000

# 0000 STUCKENHOFF ST, CASPER, WY 82601

57.10 acres

RURAL RESIDENT zone

Listed by Midwest Land Group, Llc, Karl Ward

Status: Active

### QUICK OVERVIEW

- 62 Days on website
- 57.1 acres lot

### HOA FEATURES

Association Fee

375

### BUILDING AND CONSTRUCTION

Accessibility Features

Year Round

Property Sub Type

Land

Property Type

Land

### EXTERIOR AND LOT

Irrigation ( Y/n)

No

Lot Size Acres

57.1

Lot Size Square Feet

2487276

Zoning

RURAL RESIDENT

### AREA AND SCHOOLS

City

Casper

County Or Parish

Natrona

Subdivision Name

Bb Brooks

### FINANCIAL INFO

Tax Annual Amount

$372

Tax Year

2025

Price per square foot and days on website are not provided values and are calculated by REMAX.

Listing Agent Karl Ward

Listing Office Midwest Land Group, Llc, 913-674-8010

Updated Sunday, April 26, 2026 at 8:00:40 PM</content>
</result>
---


### Turn 280 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [3170 Richland Harbor Rd – Kentucky Lake, TN – 39 Photos](https://www.lakehomes.com/tennessee/kentucky-lake/3170-richland-harbor-rd-waverly-tn-37185-lhrmls-04586336)
2. [1020 Rhodes Rd, Bybee, TN 37713 | MLS #1331237](https://www.compass.com/homedetails/1020-Rhodes-Rd-Bybee-TN-37713/TKGWU_pid/)
3. [910 Mc 7097 | MLS #1348447 | RE/MAX Kansas-Missouri](https://www.remax-midstates.com/realestate/details/118083678/910-mc-7097-flippin-ar-72634)
4. [180 Wayne 521 A, Wappapello, MO 63966 - MLS# 26056173 - Coldwell Banker](https://www.coldwellbanker.com/mo/wappapello/180-wayne-521a/lid-P00800000HGZkyab72D62ycIgjwfsVhrjIFXM9Kg)
5. [186 Crockett Cemetery Rd, Jamestown, 38556](https://www.soldbyfarley.com/property/245594/)

Synthesis:
Best active matches are 3170 Richland Harbor Rd, Waverly, TN: 6.37 acres, $125,000, with septic, 50-amp RV outlet, and cleared pad [1]. 1020 Rhodes Rd, Bybee, TN: 5.39 acres, $145,000, with well, septic, and 50-amp power [2]. In Arkansas, 910 Mc 7097, Flippin: 6 acres, $119,900, with RV pad, 50-amp service, and septic [3]. Missouri’s 180 Wayne 521 A, Wappapello: 1.25 acres, $130,000 land-only, with septic and 50-amp hookups [4].

Highlights:
<result id="1">
<title>3170 Richland Harbor Rd – Kentucky Lake, TN – 39 Photos</title>
<url>https://www.lakehomes.com/tennessee/kentucky-lake/3170-richland-harbor-rd-waverly-tn-37185-lhrmls-04586336</url>
<content># 3170 richland harbor rd, Waverly, TN 37185

### $125,000

6.36 AC LOT

Land

New Listing

Acreage 6.37 Status Active MLS # 3610874 County Humphreys

##### More Info

Category Land

Status Active

Acreage 6.37

County Humphreys

Listed By: Listing Agent Jessica Warner Keller Williams Realty - Murfreesboro - (615) 605-1873

Discover approximately 6.37 acres in a peaceful rural setting, just 1.4 miles from the Tennessee River and Kentucky Lake. Three different marinas within a 30 minute drive! This property offers beautiful views and plenty of space to create your own retreat, cabin, tiny home, or recreational setup. 3 bedroom septic tank with 5 hook ups already in place! A spacious cleared pad provides room for a camper or future build, with a 50-amp RV outlet and standard GFCI outlet already installed. A power hookup pedestal, electric meter, and power pole are already in place, with power lines running along the access point. The property also features a gorgeous tree-lined driveway and plenty of space for parking, equipment, and future improvements, along with space for storage of lawn equipment, ATVs, tools, and other recreational gear. No other homes visible from the current building pad in place! Located approximately 1.5 hours west of Nashville, this property offers a great combination of privacy, natural surroundings, and convenient access to the river and lake. Tons of wildlife and a bald eagle rescue center is just right down the road! RV does not convey with property.

## Exterior Features

- Garage No
- Water None
- Sewer Septic Tank
- Lot Description Private, Rolling Slope, Views</content>
</result>

<result id="2">
<title>1020 Rhodes Rd, Bybee, TN 37713 | MLS #1331237</title>
<url>https://www.compass.com/homedetails/1020-Rhodes-Rd-Bybee-TN-37713/TKGWU_pid/</url>
<content>1020 Rhodes Rd, Bybee, TN 37713 | MLS #1331237

Active

$145,000

234,788 Lot Size 5.39 Acres

# 1020 Rhodes Rd, Bybee, TN 37713

Est: $792/mo Get pre-approved

View listing location on map

home_work Land Property Type

resize 5.39 acres Lot Size

## Description

5.39 unrestricted acres. Ideal spot to get away from the hustle & bustle - to enjoy the country air and laid-back lifestyle! This property will take your RV, camper, singlewide or tiny house! Close to several cities and attractions and interstates. Land improvements include well, septic, water softener system, 50 amp power and storage building. Flat areas are located at the base of the property and at the upper portion of the property. Land only with improvements is being sold at 145,000. Seller... 5.39 unrestricted acres. Ideal spot to get away from the hustle & bustle - to enjoy the country air and laid-back lifestyle! This property will take your RV, camper, singlewide or tiny house! Close to several cities and attractions and interstates. Land improvements include well, septic, water softener system, 50 amp power and storage building. Flat areas are located at the base of the property and at the upper portion of the property. Land only with improvements is being sold at 145,000. Seller is offering the sale of a 42.5 ft 2023 Coachman Chapparal RV with a retail value of $85,000 to be sold with the land at a discount price of 215,000 for both land and RV. Privacy abounds with this property but still close to Newport and Morristown and I-81. Great recreational property!

217 days on Market

- Listed by: Barbara Sell • Twin Lakes Realty & Auction

Last updated: 08/20/2026 05:56 PM • Source: KAARMLS, MLS#: 1331237

...

- Property Type Label: Lots & Acreage
- Floor Plans Count: 0
- Property Type: Lots & Acreage
- Easements None: True
- Documents on File Survey: True
- Developmnt Potential Recreational: True
- Developmnt Potential Single Family: True
- Possession At Closing: True
- Undeveloped No Garbage Pickup: True
- Undeveloped Well: True

Utilities

- Improvements Septic Installed: True
- Improvements Utilities on Site: True

- Utilities Available Electricity: True
- Utilities Available Telephone: True
- Utilities Available Water: True

...

| Date | Event & Source | Price | Appreciation |
| --- | --- | --- | --- |
| Aug 20, 2026 | Price Change KAARMLS #1331237 | $145,000 | — |
| Jun 24, 2026 | Price Change KAARMLS #1331237 | $147,500 | — |
| Mar 24, 2026 | Price Change KAARMLS #1331237 | $150,000 | — |
| Mar 3, 2026 | Listed (Active) KAARMLS #1331237 | $155,000 | — |
| Jul 25, 2024 | Withdrawn REALTRACS #3550061 | $164,000 | — |
| Jul 2, 2024 | Price Change Tennessee Virginia Regional MLS #9962525 | $125,000 | — |
| Jun 28, 2024 | Closed Tennessee Virginia Regional MLS #9962525 | $98,000 | — |
| Jun 27, 2024 | Closed (Public Record) Public Record #1535155290 | $98,000 | +22.4% / yr |
| May 13, 2024 | Contract - Not Showing Tennessee Virginia Regional MLS #9962525 | | — |
| Apr 23, 2024 | Price Change Tennessee Virginia Regional MLS #9962525 | $164,000 | — |
| Mar 18, 2024 | Price Change Tennessee Virginia Regional MLS #9962525 | $169,000 | — |
| Feb 29, 2024 | Listed (Active) Tennessee Virginia Regional MLS #9962525 | $180,000 | — |
| Jun 26, 2023 | Closed (Public Record) Public Record #1513693416 | $80,000 | +14.4% / yr |
| Apr 11, 2022 | Closed (Public Record) Public Record #1487639544 | $68,000 | — |
| Mar 14, 2022 | Closed (Public Record) Public Record #1485750983 | $61,000 | +15.4% / yr |
| Jul 23, 2007 | Closed (Public Record) Public Record #224505313 | $7,500 | +49.7% / yr |
| Dec 6, 2004 | Closed (Public Record) Public Record #148903441 | $2,600 | — |

...

#### Stories

...

#### Lot Size

234,788 SqFt

#### Style

Single Family Residence

#### Year Built

1985

...

1020 Rhodes Road is a 5.39 ac of land for sale in Bybee, TN 37713. This property was listed for sale on March 3, 2026 by Twin Lakes Realty & Auction, it's currently listed at $145,000. It has </content>
</result>

<result id="3">
<title>910 Mc 7097 | MLS #1348447 | RE/MAX Kansas-Missouri</title>
<url>https://www.remax-midstates.com/realestate/details/118083678/910-mc-7097-flippin-ar-72634</url>
<content>910 Mc 7097 | MLS #1348447 | RE/MAX Kansas-Missouri

Listing provided courtesy of United Country Cozort Realty Inc. MLS# 1348447 Contact Information: [email protected]

$119,900

- 6.00 acres

910 Mc 7097 Flippin, AR 72634

Vacant Land

Active 

- 151 days on site
- 78 views

White River Retreat For Sale Enjoy the best of the Arkansas Ozarks on this nearly 7-acre retreat in Marion County, just one mile from the world-famous White River. Accessed by a well-maintained gravel road with a new driveway, this property is ready for immediate use. A dedicated RV pad includes 110/30/50-amp electric service, rural water, and sewer, making it easy to start enjoying the property right away. Additional improvements include two frost-free hydrants, private trails through the woods, and a large cleared building site with onsite septic and 200-amp electric service already in place. Fenced on two sides, this property offers privacy and seclusion while remaining only five minutes from Cotter, Walmart, restaurants, and other conveniences. Whether you're searching for a weekend camping retreat, a fishing getaway near the White River, or a future cabin or home site, this turn-key property is ready for your vision.

...

- Possible Use: Residential,Unimproved

...

#### General Information

- Electric On Property: true
- Fencing: None
- Road Frontage Type: Public Road
- Sewer: Public Sewer,Septic Tank
- Utilities: Natural Gas Not Available,Electricity Available

...

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 6/17/2026 Source: Northwest Arkansas MLS | Price Reduction | $119,900 -7.7% | |
| 5/27/2026 Source: Northwest Arkansas MLS | Added to Database | May 27, 2026 | |</content>
</result>

<result id="4">
<title>180 Wayne 521 A, Wappapello, MO 63966 - MLS# 26056173 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/mo/wappapello/180-wayne-521a/lid-P00800000HGZkyab72D62ycIgjwfsVhrjIFXM9Kg</url>
<content>180 Wayne 521 A, Wappapello, MO 63966 - MLS# 26056173 - Coldwell Banker

See 19 photos

180 Wayne 521 A, 

Wappapello, MO 63966

# $160,000

Bed

Bath

# -

Sq Ft

# 1.25

Acres (Lot)

# Land

Active

Listed by

Leslie Kyle

Young Real Estate LLC.

Last updated:

September 10, 2026, 03:04 PM

MLS#

Source:

MO MARIS

# About This Land

180 Wayne 521 A

Looking for a ready-to-enjoy RV retreat, weekend getaway, or potential short-term rental opportunity? This property offers 4 lots with a spacious 30' x 50' x 16' pole barn, a 20' x 30' shop, and a fully furnished 2022 Coachmen RV purchased new in 2023. The RV features one slide-out, a queen bed, bunk beds, one bathroom, fireplace, and TVs throughout, and sleeps up to 10. The exterior offers a great space for outdoor enjoyment with an entertainment system, a refrigerator, and sink, making it ideal for entertaining and relaxing under the pole barn. The pole barn provides ample covered RV storage and includes 50-amp and 30-amp hookups. The 20' x 30' shop has electricity and garage doors, with all-new electrical service to the shop and RV. Additional features include an owned LP tank, county water, Ozark Border Electric, and septic system. The furnished RV provides a convenient setup for personal use or could offer potential for a short-term rental. $160,000 includes the RV and all property improvements. $130,000 includes the 4 lots, pole barn, and shop — RV excluded.</content>
</result>

<result id="5">
<title>186 Crockett Cemetery Rd, Jamestown, 38556</title>
<url>https://www.soldbyfarley.com/property/245594/</url>
<content># 186 Crockett Cemetery Rd, Jamestown, TN 38556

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

This property has a 24 x 35 building in place for your camper or RV...200 amps with plenty of room to expand... Septic system is in place...Trails are cut throughout the property with Indian Rock Houses, CAVES, CREEK and a WATERFALL... Less than 10 minutes to Timber Ridge Campground for your access to Big South Fork for the horse trailes, Less than 15 minutes to Blackhouse Mountain for your side by side recreation and the same distance to Pickett State Park for fishing, hiking and canoeing.. This property is ready for you to enjoy the outdoor recreation that is offered in this area or to build your tiny home, bardominium, or place a mobile home on. UNRESTRICTED land like this is VERY diffucult to find</content>
</result>
---


### Turn 281 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [1034 Gadsden Way, Spencer, TN 38585 - Victory Realty](https://victoryrealtytn.com/listing/mtrmls/3250960/Spencer/1034-Gadsden-Way/)
2. [1034 Gadsden Way, Spencer, TN 38585 | MLS# 3250960 | Redfin](https://www.redfin.com/TN/Spencer/1034-Gadsden-Way-38585/home/188945542)
3. [234 Lower Standing Rock Rd, Dover, TN 37058 - MLS# 3521011 - Coldwell Banker](https://www.coldwellbanker.com/tn/dover/234-lower-standing-rock-rd/lid-P00800000HGAuRtCOTvYKbVMbZUDIEj7mtbA6hvu)
4. [234 Lower Standing Rock Rd, Dover, TN 37058 | BDG Partners](https://bdgpartners.com/listing/mtrmls/3521011/Dover/234-Lower-Standing-Rock-Rd/)
5. [234 Lower Standing Rock Rd, Dover, TN, 37058 | Capstone Realty](https://www.choosecapstone.com/website/RLT/3521011)

Synthesis:
Yes. 1034 Gadsden Way, Spencer, TN 38585 is active at $299,900 for 31.58 acres. [1][2] 234 Lower Standing Rock Rd, Dover, TN 37058 is also active at $235,000 for 13.3 acres. [3][4]

Highlights:
<result id="1">
<title>1034 Gadsden Way, Spencer, TN 38585 - Victory Realty</title>
<url>https://victoryrealtytn.com/listing/mtrmls/3250960/Spencer/1034-Gadsden-Way/</url>
<content># 1034 Gadsden Way 

 Spencer, TN 38585 

Acres 31.58

 $299,900 

Nearly 32 acres of prime, usable land with low property taxes thanks to Greenbelt status—this is your chance to own a fully turn-key, off-grid homestead with tremendous short-term rental potential. Just minutes from Fall Creek Falls State Park and tucked away on a beautiful hardwood tract, this property includes a… Read More 12x20 cabin with two 8x12 sleeping lofts, a 20x40 high metal awning and RV pad, a firepit, and a 40' high cube shipping container for storage or additional use. Enjoy the privacy of full fencing on three sides (with the street forming the fourth boundary), and spend your days exploring multiple walking trails and the spring-fed year-round creek, plus an additional wet-weather creek. A well with pump is already installed, and fruit-bearing apple, peach, pear, and plum trees (planted and thriving at 6' tall) are already in place for your future orchard. Plus, the land is teeming with deer and other wildlife that roam freely across the hardwood forest. If you've been searching for a mostly flat, usable off-grid property—not the steep side of a mountain which offers a tremendous investment upside, this rare gem near one of Tennessee's top parks checks every box. Bring your animals and your dreams—this is ready for you. Property is also known as 1034 Country Meadow Road. Read Less

...

Listing Snapshot 

Days Online 130

Last Updated Nov 3, 2026

Lot Size 31.58 Acres

MLS Number 3250960</content>
</result>

<result id="2">
<title>1034 Gadsden Way, Spencer, TN 38585 | MLS# 3250960 | Redfin</title>
<url>https://www.redfin.com/TN/Spencer/1034-Gadsden-Way-38585/home/188945542</url>
<content>1034 Gadsden Way, Spencer, TN 38585 | MLS# 3250960 | Redfin

For sale

$299,900

Land

31.58

acres (lot)

# 1034 Gadsden Way, Spencer, TN 38585

## About this home 

Nearly 32 acres of prime, usable land with low property taxes thanks to Greenbelt status—this is your chance to own a fully turn-key, off-grid homestead with tremendous short-term rental potential. Just minutes from Fall Creek Falls State Park and tucked away on a beautiful hardwood tract, this property includes a 12x20 cabin with two 8x12 sleeping lofts, a 20x40 high metal awning and RV pad, a firepit, and a 40' high cube shipping container for storage or additional use. Enjoy the privacy of full fencing on three sides (with the street forming the fourth boundary), and spend your days exploring multiple walking trails and the spring-fed year-round creek, plus an additional wet-weather creek. A well with pump is already installed, and fruit-bearing apple, peach, pear, and plum trees (planted and thriving at 6' tall) are already in place for your future orchard. Plus, the land is teeming with deer and other wildlife that roam freely across the hardwood forest. If you've been searching for a mostly flat, usable off-grid property—not the steep side of a mountain which offers a tremendous investment upside, this rare gem near one of Tennessee's top parks checks every box. Bring your animals and your dreams—this is ready for you. Property is also known as 1034 Country Meadow Road. 

Vacant land Property Type

31.58 acres Lot Size

$9,497 Price/Acres

Listed by Jeremy Callahan • eXp Realty 

Contact: 4238002180

Listing updated: Sep 11, 2026 at 04:00pm

Redfin checked: 2 minutes ago

Principal and interest$1,678

Property taxes

$12

HOA dues

$0

Home insurance

$127

Utilities

Down payment 20% ($59,980)

Home price $299,900

Loan details 30-yr fixed, 7.5%

Open houses No upcoming open houses.

...

## Sale and tax history for 1034 Gadsden Way

Date Event Price

REALTRACS as Distributed by MLS Grid #3250960

Sep 11, 2026 Price Changed $299,900

May 23, 2025 Listed $315,000

Sep 11, 2026 Price Changed $299,900

Sep 3, 2025 Price Changed $315,000

May 23, 2025 Listed $345,000</content>
</result>

<result id="3">
<title>234 Lower Standing Rock Rd, Dover, TN 37058 - MLS# 3521011 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/tn/dover/234-lower-standing-rock-rd/lid-P00800000HGAuRtCOTvYKbVMbZUDIEj7mtbA6hvu</url>
<content>234 Lower Standing Rock Rd, Dover, TN 37058 - MLS# 3521011 - Coldwell Banker

See 68 photos

234 Lower Standing Rock Rd, 

Dover, TN 37058

# $245,000

Bed

Bath

# -

Sq Ft

# 13.30

Acres (Lot)

# Land

Active

Listed by

Christopher (Chris) Dowdy

Mossy Oak Properties Clarksville, Tn Land & Farm

615-879-8282

Last updated:

August 28, 2026, 04:46 PM

...

234 Lower Standing Rock Rd

The Ultimate Sportsman’s Retreat & Ready-to-Build Canvas in Dover, TN! Whether you are looking for an outstanding hunting camp, a weekend RV getaway, or a fully prepped site to build your dream home, this property at 234 Lower Standing Rock Road checks every single box. Nestled in the heart of Stewart County, this land offers the perfect blend of rugged outdoors and modern convenience latterly second from Kentucky Lake! The property is 13.3 Property Highlights & Amenities This lot is fully equipped and ready for immediate use. Forget the headache of starting from scratch—the costly utility work has already been done for you! All Utilities On-Site: Power is already on the lot, along with a pre-existing well and a septic system. High-Speed Fiber Internet: Work remotely or stream your favorite shows straight from the woods. Two RV Hookups: Bring the campers! Perfect for hosting friends, setting up a hunting basecamp, or living comfortably while you build or renovate. Existing Garage: Plenty of room to store your boat, ATVs, and outdoor gear securely. 10x20 Building: Features an unfinished interior, offering a blank slate to create a bunkhouse, workshop, or customized storage shed. Outstanding Hunting: The property itself boasts phenomenal hunting right out your back door, teeming with local wildlife. Unmatched Proximity to World-Class Recreation If you love the water and the outdoors, you couldn't ask for a better location. You are perfectly positioned to take advantage of Tennessee's best recreational hotspots: Kentucky Lake & Lake Barkley: Located just over a mile away, providing endless opportunities for world-class fishing, boating, and watersports. The town of Dover itself sits directly on the waters of Lake Barkley. Land Between the Lakes: The southern entrance to this massive national recreation area is only about 6 miles away, offering incredible hiking, horseback riding, wildlife viewing, and OHV trails. Explore Kentucky Lake and Paris Landing State Park.</content>
</result>

<result id="4">
<title>234 Lower Standing Rock Rd, Dover, TN 37058 | BDG Partners</title>
<url>https://bdgpartners.com/listing/mtrmls/3521011/Dover/234-Lower-Standing-Rock-Rd/</url>
<content># 234 Lower Standing Rock Rd 

 Dover, TN 37058 

Acres 13.3

 $235,000 

The Ultimate Sportsman’s Retreat & Ready-to-Build Canvas in Dover, TN! Whether you are looking for an outstanding hunting camp, a weekend RV getaway, or a fully prepped site to build your dream home, this property at 234 Lower Standing Rock Road checks every single box. Nestled in the heart of Stewart… Read More County, this land offers the perfect blend of rugged outdoors and modern convenience latterly second from Kentucky Lake! The property is 13.3 Property Highlights & Amenities This lot is fully equipped and ready for immediate use. Forget the headache of starting from scratch—the costly utility work has already been done for you! All Utilities On-Site: Power is already on the lot, along with a pre-existing well and a septic system. High-Speed Fiber Internet: Work remotely or stream your favorite shows straight from the woods. Two RV Hookups: Bring the campers! Perfect for hosting friends, setting up a hunting basecamp, or living comfortably while you build or renovate. Existing Garage: Plenty of room to store your boat, ATVs, and outdoor gear securely. 10x20 Building: Features an unfinished interior, offering a blank slate to create a bunkhouse, workshop, or customized storage shed. Outstanding Hunting: The property itself boasts phenomenal hunting right out your back door, teeming with local wildlife. Unmatched Proximity to World-Class Recreation If you love the water and the outdoors, you couldn't ask for a better location. You are perfectly positioned to take advantage of Tennessee's best recreational hotspots: Kentucky Lake & Lake Barkley: Located just over a mile away, providing endless opportunities for world-class fishing, boating, and watersports. The town of Dover itself sits directly on the waters of Lake Barkley. Land Between the Lakes: The southern entrance to this massive national recreation area is only about 6 miles away, offering incredible hiking, horseback riding, wildlife viewing, and OHV trails. Explore Kentucky Lake and Paris Landing State Park. Read Less

...

Listing Snapshot 

Days Online 65

Last Updated Oct 27, 2026

Lot Size 13.3 Acres

View POI Map

 Additional Details 

Property Access Frontage Type: County Road, Road Surface: Paved

Lot

13.3 acres, Hilly, Level, Sloped, Wooded, Topography: Hilly, Level, Sloped, Wooded</content>
</result>

<result id="5">
<title>234 Lower Standing Rock Rd, Dover, TN, 37058 | Capstone Realty</title>
<url>https://www.choosecapstone.com/website/RLT/3521011</url>
<content># 234 lower standing rock rd, dover, TN 37058

## $235,000

- 0 Bed Beds
- 0 Bath Baths
- Sqft
- Lots/Land
- Active
- MLS# 3521011
- Sold on 

- Open House
- New Listing
- Virtual Tour
- Coming Soon
- Active

...

Nestled in the heart of Stewart County, this land offers the perfect blend of rugged outdoors and modern convenience latterly ... The property is 13.3 Property Highlights & Amenities This lot is fully equipped and ready for immediate use. Forget the headache of starting from scratch—the costly utility work has already been done for you! All Utilities On-Site: Power is already on the lot, along with a pre-existing well and a septic system. ... Land Between the Lakes: The southern entrance to this massive national recreation area is only about 6 miles away, offering incredible hiking, horseback riding, wildlife viewing, and OHV trails. Explore Kentucky Lake and Paris Landing State Park. 

## Property Details

- City: Dover
- State: TN
- Zip: 37058
- Property Type: Lots/Land
- Zoning: Res
- Elementary: Dover Elementary
- Middle: Stewart County Middle School
- Status: Active
- MLS#: 3521011
- High: Stewart Co High School
- List Price: $235,000
- List Date: 08/23/2026
- County: Stewart County, TN
- Subdivision: n/a
- Lot Description: Hilly, Level, Sloped, Wooded
- Directions: Start: Head south from the main traffic light in Dover on US-79 S / Dover Road. Turn Left: Turn left onto TN-232 S. Turn Right: Continue on TN-232 S for about 2.1 miles, then take a right turn onto Lower Standing Rock Road. 234 will be on the right.
- Last Updated: 09/26/2026</content>
</result>
---


### Turn 282 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"explanation":"Verify whether Gainesville MO 60322873 is Closed or still Active.","search_term":"291 County Road 804 Gainesville MO 60322873 Closed OR Active November 2026"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"explanation":"Confirm Casper Hwy 20 cottage still Active at 240k.","search_term":"16471 Highway 20 Casper WY MLS 20263876 Active November 2026"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"explanation":"Confirm Gadsden Way utilities HOA and cabin vs vacant.","search_term":"1034 Gadsden Way Spencer TN septic electric HOA cabin RV pad MLS 3250960"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://bluegrassteam.com/property/94-1720108-1330-River-Rd-Clarkson-KY-42726/"}
- mcpDetails: {"description":"Re-fetch Clarkson KY septic-in lot 1720108"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://victoryrealtytn.com/listing/mtrmls/3250960/Spencer/1034-Gadsden-Way/"}
- mcpDetails: {"description":"Fetch Gadsden Way Spencer listing details"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebFetch
- arguments: {"url":"https://bdgpartners.com/listing/mtrmls/3521011/Dover/234-Lower-Standing-Rock-Rd/"}
- mcpDetails: {"description":"Fetch Dover TN Standing Rock vacant RV listing"}

### Turn 283 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [291 County Road 804, Gainesville, MO 65655 - MLS# 60322873 - Coldwell Banker](https://www.coldwellbanker.com/mo/gainesville/291-county-road-804/lid-P00800000HAZ8V6q7QHF8KqL0t3iEU4nT3BZdC5p)
2. [291  County Road 804 , Gainesville, MO | MLS# 60322873 | Fox & Riley Real Estate](https://foxandriley.com/mo-real-estate/gainesville/291-county-road-804-mls-60322873)
3. [291 County Road 804, Gainesville, MO 65655 | MLS #60322873](https://www.compass.com/homedetails/291-County-Road-804-Gainesville-MO-65655/2DZT13_pid/)
4. [291 County Road 804 | MLS #60322873 | RE/MAX Kansas-Missouri](https://jeffreykrantz.remax-midstates.com/realestate/details/76315080/291-county-road-804-gainesville-mo-65655)
5. [291  County Road 804 Gainesville, MO 65655 - MLS# 60322873](https://c-r-realty.com/real-estate-mls/291-County-Road-804-Gainesville-MO/lid-60322873/SOMO)

Synthesis:
As of November 10, 2026, 291 County Road 804, Gainesville, MO 65655 (MLS 60322873) is Active, not Closed. It is listed at $55,000 for 3.33 acres. [1][2]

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

November 8, 2026, 03:46 PM

MLS#

Source:

MO GSBOR

# About This Land

291 County Road 804

Ozarks Getaway with Pond and Utilities in PlaceWooded Ozarks Acreage with Pond, Utilities, and RV Setup Near Gainesville, Missouri. Located just 5 minutes from Gainesville, this 3.33-acre property offers the privacy, flexibility, and natural setting that buyers are searching for in the Missouri Ozarks. Mostly wooded with a peaceful pond and a blend of open and shaded ground, the property creates a quiet retreat while still providing convenient access to town and nearby recreation. A level, cleared pad is already in place and ready for an RV, camper, or mobile home, making this an ideal setup for a weekend getaway, full-time residence, hunting basecamp, or future homesite. Utilities are already established with electric, septic, and a private well that is less than two years old, saving a new owner significant time and expense. The land offers usable terrain with room to enjoy outdoor living, gardening, recreation, or additional improvements. The pond adds character and creates a relaxing atmosphere that is difficult to find in smaller acreage tracts. Located less than 20 minutes from Bull Shoals Lake, the property places you close to some of the best boating, fishing, and outdoor recreation in the Ozarks while still maintaining a secluded country feel. With no restrictions in place, you have the freedom to use the property the way that best fits your lifestyle and goals. Whether you are looking for a recreational property, RV getaway, investment opportunity, or future build site, this acreage offers a strong combination of utilities, privacy, location, and flexibility.

# Land Facts

Description/Design:

Land

Lot Size (Acres)

3.33

MLS #:

Last Updated:

November 8, 2026, 03:46 PM

Added:

6 month(s) ago</content>
</result>

<result id="2">
<title>291  County Road 804 , Gainesville, MO | MLS# 60322873 | Fox & Riley Real Estate</title>
<url>https://foxandriley.com/mo-real-estate/gainesville/291-county-road-804-mls-60322873</url>
<content>291 County Road 804 , Gainesville, MO | MLS# 60322873 | Fox & Riley Real Estate

## Lot/Land for Sale: 291 County Road 804, Gainesville, MO 65655 

$55,000

$55,000

 291 County Road 804, Gainesville, MO 65655 

Price:

$55,000 $5,000 - 09/09/2026

Type Lot/Land Lot Size 3.33 acres Taxes Paid $94

City Gainesville County Ozark Subdivision N/A

MLS 60322873 Status Active DOM 61 days

...

## Price History of 291 County Road 804, Gainesville, MO

| Date | Name | Price | Difference |
| --- | --- | --- | --- |
| 09/09/2026 | Price Adjustment | $55,000 | 8.33% |
| 05/06/2026 | Listing Price | $60,000 | N/A |

...

Listing Last updated 11/09/2026 4:20 AM CST. Some properties which appear for sale on this web site may subsequently have sold or may no longer be available. Walk Score map and data provided by Walk Score. Google map provided by Google. Bing map provided by Microsoft Corporation.</content>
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

...

Ozarks Getaway with Pond and Utilities in PlaceWooded Ozarks Acreage with Pond, Utilities, and RV Setup Near Gainesville, Missouri. Located just 5 minutes from Gainesville, this 3.33-acre property offers the privacy, flexibility, and natural setting that buyers are searching for in the Missouri Ozarks. Mostly wooded with a peaceful pond and a blend of open and shaded ground, the property creates a quiet retreat while still providing convenient access to town and nearby recreation. A level, cleared... Ozarks Getaway with Pond and Utilities in PlaceWooded Ozarks Acreage with Pond, Utilities, and RV Setup Near Gainesville, Missouri. Located just 5 minutes from Gainesville, this 3.33-acre property offers the privacy, flexibility, and natural setting that buyers are searching for in the Missouri Ozarks. Mostly wooded with a peaceful pond and a blend of open and shaded ground, the property creates a quiet retreat while still providing convenient access to town and nearby recreation. A level, cleared pad is already in place and ready for an RV, camper, or mobile home, making this an ideal setup for a weekend getaway, full-time residence, hunting basecamp, or future homesite. Utilities are already established with electric, septic, and a private well that is less than two years old, saving a new owner significant time and expense. The land offers usable terrain with room to enjoy outdoor living, gardening, recreation, or additional improvements. The pond adds character and creates a relaxing atmosphere that is difficult to find in smaller acreage tracts. Located less than 20 minutes from Bull Shoals Lake, the property places you close to some of the best boating, fishing, and outdoor recreation in the Ozarks while still maintaining a secluded country feel. With no restrictions in place, you have the freedom to use the property the way that best fits your lifestyle and goals. Whether you are looking for a recreational property, RV getaway, investment opportunity, or future build site, this acreage offers a strong combination of utilities, privacy, location, and flexibility.

166 days on Market

- Listed by: Riley Collins 417.712.1924 riley@unitedcountryteam.com Brokerage DRE #000007561 • United Country-Cozort Realty, Inc.

Last updated: 09/09/2026 11:04 AM • Source: Southern Missouri Regional MLS as distributed by MLS GRID, MLS#: 60322873

...

## Property History for 291 County Road 804

| Date | Event & Source | Price | Appreciation |
| --- | --- | --- | --- |
| Sep 9, 2026 | Price Change Southern Missouri Regional MLS #60322873 | $55,000 | — |
| May 6, 2026 | Listed (Active) Southern Missouri Regional MLS #60322873 | $60,000 | — |
| Apr 15, 2026 | Withdrawn Southern Missouri Regional MLS #60307279 | $59,999 | — |
| Oct 14, 2025 | Listed (Active) Southern Missouri Regional MLS #60307279 | $65,000 | — |

| Date | Event & Source | Price |
| --- | --- | --- |
| 09/09/2026 | Price Change Southern Missouri Regional MLS #60322873 | $55,000 |
| 05/06/2026 | Listed (Active) Southern Missouri Regional MLS #60322873 | $60,000 |
| 04/15/2026 | Withdrawn Southern Missouri Regional MLS #60307279 | $59,999 |
| 10/14/2025 | Listed (Active) Southern Missouri Regional MLS #60307279 | $65,000 |

...

## More information about 291 County Road 804,

...

291 County Road 804 is a 3.33 ac of land for sale in Gainesville, MO 65655. This property was listed for sale on May 6, 2026 by United Country-Cozort Realty, Inc., it's currently listed at $55,000. This listing's school district is Gainesville R-V School District. Nearby schools include Gainesville Elementary School and Gainesville High School. 291 County Road 804 is a 0-bed, 0-bath 3.33 ac of land on a 145,054 sq. ft. / 3.33 acres </content>
</result>

<result id="4">
<title>291 County Road 804 | MLS #60322873 | RE/MAX Kansas-Missouri</title>
<url>https://jeffreykrantz.remax-midstates.com/realestate/details/76315080/291-county-road-804-gainesville-mo-65655</url>
<content>- 3.33 acres000
- Screenshot 2026-05-06 at 4.01.34PM
- 3.33 acres001
- 3.33 acres002
- 3.33 acres003
- 3.33 acres004
- 3.33 acres005
- 3.33 acres006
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

Mostly wooded with a peaceful pond and a blend of open and shaded ground, the property creates a quiet retreat while still providing convenient access to town and nearby recreation. A level, cleared pad is already in place and ready for an RV, camper, or mobile home, making this an ideal setup for a weekend getaway, full-time residence, hunting basecamp, or future homesite. ... Located less than 20 minutes from Bull Shoals Lake, the property places you close to some of the best boating, fishing, and outdoor recreation in the Ozarks while still maintaining a secluded country feel. With no restrictions in place, you have the freedom to use the property the way that best fits your lifestyle and goals. Whether you are looking for a recreational property, RV getaway, investment opportunity, or future build site, this acreage offers a strong combination of utilities, privacy, location, and flexibility.

...

## History

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 9/9/2026 Source: Southern Missouri MLS | Price Reduction | $55,000 -8.3% | |
| 5/7/2026 Source: Southern Missouri MLS | Added to Database | May 07, 2026 | |

 Based on information as of 10/8/2026 04:27 AM PST. The data relating to real estate for sale on this web page comes in part from the Internet Data Exchange (IDX) of the Southern Missouri Regional MLS, LLC, Inc. Real estate listings held by Brokerage firms other than RE/MAX Kansas-Missouri are marked with the IDX logo and detailed information about them includes the name of the listing Brokers. The information being provided is for consumers’ personal, noncommercial use and may not be used for any purpose other than to identify prospective properties consumers may be interested in purchasing. The information being provided is not guaranteed, and all information should be verified by the consumer. ... There may be other properties offered through a REALTOR® that have not been displayed on this site. © 2023 Southern Missouri Regional MLS, LLC.</content>
</result>

<result id="5">
<title>291  County Road 804 Gainesville, MO 65655 - MLS# 60322873</title>
<url>https://c-r-realty.com/real-estate-mls/291-County-Road-804-Gainesville-MO/lid-60322873/SOMO</url>
<content>291 County Road 804 Gainesville, MO 65655 - MLS# 60322873

 417-859-5999 

# Details for Listing #60322873

 

 

 

View 12 Photos

$55,000 • Price Reduced

Status: Active

Type: Land

Square Foot: 

Lot Size/Acres: 3.33

County: Ozark

...

Whether you are looking for a recreational property, RV getaway, investment opportunity, or future build site, this acreage offers a strong combination of utilities, privacy, location, and flexibility.

...

Listing Status: Active Subdivision: N/A Subdivision: N/A</content>
</result>
---


### Turn 284 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [16471 US HWY 20-26 Hwy, Casper, WY 82604 - MLS# 20263876 - Coldwell Banker](https://www.coldwellbanker.com/wy/casper/16471-us-hwy-2026-hwy/lid-P00800000HF9BTCsjuqpfRTIYYfKkCqcgzLrnLC7)
2. [16471 Highway 20, Casper, WY 82604 | MLS #20263876](https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/)
3. [16471 Us Hwy 20-26, Casper, WY 82604 | MLS 20263876 | Listing Information | Berkshire Hathaway HomeServices Preferred Real Estate Group | Berkshire Hathaway HomeServices Preferred Real Estate Group](https://global.bhhs.com/homes-for-sale/16471-Us-Hwy-20-26-Casper-WY-82604-436791482)
4. [16471 Us Highway 20 Hwy #26, Casper, WY 82604 | MLS #20263876 | Zillow](https://www.zillow.com/homedetails/16471-Us-Highway-20-Hwy-26-Casper-WY-82604/464318203_zpid/)
5. [16471 Us Hwy # 20-26, Casper, WY 82604 [Updated 8/6]](https://homefinder.com/realestateandhomes-detail/16471-Us-Hwy-20-26_Casper_WY_82604_M98710-24167)

Synthesis:
Yes. MLS 20263876 for 16471 Highway 20, Casper, WY 82604 is active as of November 5, 2026, listed at $240,000. It is a 40-acre single-family property with one bedroom and no bathroom. [1]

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
: saves</content>
</result>

<result id="5">
<title>16471 Us Hwy # 20-26, Casper, WY 82604 [Updated 8/6]</title>
<url>https://homefinder.com/realestateandhomes-detail/16471-Us-Hwy-20-26_Casper_WY_82604_M98710-24167</url>
<content>16471 Us Hwy # 20-26, Casper, WY 82604 [Updated 8/6]

Listed by Taylor Thornton Brokered by with Real Estate Leaders

House for sale

$240,000

# 16471 Us Hwy # 20-26, Casper, WY 82604 

- bed

1
- acre lot

40

## Open houses

There are no upcoming open houses.

Tour when it works for you.

...

## Property history

- 2025 taxes

N/A
- Since 2026

0 sales 

### Price history

Today

| Aug 4, 2026 47 days on Realtor.com | Listed WyomingMLS | $240,000 | - |
| --- | --- | --- | --- |</content>
</result>
---


### Turn 285 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [1034 Gadsden Way Spencer TN - MLS #3250960](https://www.nashvillesmls.com/listing/3250960-1034-gadsden-way-spencer-tn-38585/)
2. [1034 Gadsden Way | MLS# 3250960 | VeronicaHicks](https://www.veronicahicks.com/property-search/detail/38/3250960/1034-gadsden-way-spencer-tn-38585/)
3. [1034 Gadsden Way, Spencer, TN 38585 | MLS# 3250960 | 46 Photos  - Movoto](https://www.movoto.com/spencer-tn/1034-gadsden-way-spencer-tn-38585-575_1384253/)
4. [1034 Gadsden Way, Spencer, TN 38585 | MLS #1513493](https://www.compass.com/homedetails/1034-Gadsden-Way-Spencer-TN-38585/SC3CV_pid/)
5. [1034 GADSDEN WAY, SPENCER, TN 38585](https://chattanoogatnrealestate.com/homes-for-sale-details/1034-GADSDEN-WAY-SPENCER-TN-38585/1513493/239/)

Synthesis:
1034 Gadsden Way is a 31.58-acre off-grid property in Spencer, TN, listed at $299,900. It includes a 12x20 cabin with two sleeping lofts, a 20x40 awning/RV pad, fire pit, and 40-foot storage container. It has a well with pump, no public sewer or septic, and no HOA. [1][2][3]

Highlights:
<result id="1">
<title>1034 Gadsden Way Spencer TN - MLS #3250960</title>
<url>https://www.nashvillesmls.com/listing/3250960-1034-gadsden-way-spencer-tn-38585/</url>
<content># 1034 Gadsden Way Spencer TN - MLS #3250960

(615) 301-1650: MLS #3250960 Official listing information! None neighborhood - 1034 Gadsden Way located in Spencer TN 38585, priced at $299900, with 0 bedrooms.

...

Nearly 32 acres of prime, usable land with low property taxes thanks to Greenbelt status—this is your chance to own a fully turn-key, off-grid homestead with tremendous short-term rental potential. Just minutes from Fall Creek Falls State Park and tucked away on a beautiful hardwood tract, this property includes a 12x20 cabin with two 8x12 sleeping lofts, a 20x40 high metal awning and RV pad, a firepit, and a 40' high cube shipping container for storage or additional use. Enjoy the privacy of full fencing on three sides (with the street forming the fourth boundary), and spend your days exploring multiple walking trails and the spring-fed year-round creek, plus an additional wet-weather creek. A well with pump is already installed, and fruit-bearing apple, peach, pear, and plum trees (planted and thriving at 6' tall) are already in place for your future orchard. Plus, the land is teeming with deer and other wildlife that roam freely across the hardwood forest. If you've been searching for a mostly flat, usable off-grid property—not the steep side of a mountain which offers a tremendous investment upside, this rare gem near one of Tennessee's top parks checks every box. Bring your animals and your dreams—this is ready for you. Property is also known as 1034 Country Meadow Road.

...

- MLS® # 3250960
- Price$299,900
- Bathrooms 0.00
- Acres 31.58
- Type Land</content>
</result>

<result id="2">
<title>1034 Gadsden Way | MLS# 3250960 | VeronicaHicks</title>
<url>https://www.veronicahicks.com/property-search/detail/38/3250960/1034-gadsden-way-spencer-tn-38585/</url>
<content>1034 Gadsden Way Spencer, 38585, land for sale, beds, baths, sf, MLS# 3250960, $299,900

...

Land Property Type 

 31.58 Acres

...

Nearly 32 acres of prime, usable land with low property taxes thanks to Greenbelt status this is your chance to own a fully turn-key, off-grid homestead with tremendous short-term rental potential. Just minutes from Fall Creek Falls State Park and tucked away on a beautiful hardwood tract, this property includes a 12x20 cabin with two 8x12 sleeping lofts, a 20x40 high metal awning and RV pad, a firepit, and a 40' high cube shipping container for storage or additional use. Enjoy the privacy of full fencing on three sides (with the street forming the fourth boundary), and spend your days exploring multiple walking trails and the spring-fed year-round creek, plus an additional wet-weather creek. A well with pump is already installed, and fruit-bearing apple, peach, pear, and plum trees (planted and thriving at 6' tall) are already in place for your future orchard. Plus, the land is teeming with deer and other wildlife that roam freely across the hardwood forest. If you've been searching for a mostly flat, usable off-grid property not the steep side of a mountain which offers a tremendous investment upside, this rare gem near one of Tennessee's top parks checks every box. Bring your animals and your dreams this is ready for you. Property is also known as 1034 Country Meadow Road. 

 MLS # 3250960 Monthly HOA N/A On Site 134 Days Last Updated 9/11/2026</content>
</result>

<result id="3">
<title>1034 Gadsden Way, Spencer, TN 38585 | MLS# 3250960 | 46 Photos  - Movoto</title>
<url>https://www.movoto.com/spencer-tn/1034-gadsden-way-spencer-tn-38585-575_1384253/</url>
<content># 1034 Gadsden Way, Spencer, TN 38585

...

Nearly 32 acres of prime, usable land with low property taxes thanks to Greenbelt status—this is your chance to own a fully turn-key, off-grid homestead with tremendous short-term rental potential. Just minutes from Fall Creek Falls State Park and tucked away on a beautiful hardwood tract, this property includes a 12x20 cabin with two 8x12 sleeping lofts, a 20x40 high metal awning and RV pad, a firepit, and a 40' high cube shipping container for storage or additional use. Enjoy the privacy of full fencing on three sides (with the street forming the fourth boundary), and spend your days exploring multiple walking trails and the spring-fed year-round creek, plus an additional wet-weather creek. A well with pump is already installed, and fruit-bearing apple, peach, pear, and plum trees (planted and thriving at 6' tall) are already in place for your future orchard. Plus, the land is teeming with deer and other wildlife that roam freely across the hardwood forest. If you've been searching for a mostly flat, usable off-grid property—not the steep side of a mountain which offers a tremendous investment upside, this rare gem near one of Tennessee's top parks checks every box. Bring your animals and your dreams—this is ready for you. Property is also known as 1034 Country Meadow Road.

...

| Amenities / Utilities | |
| --- | --- |
| Water Source | Well |
| Sewer/ Septic | None |</content>
</result>

<result id="4">
<title>1034 Gadsden Way, Spencer, TN 38585 | MLS #1513493</title>
<url>https://www.compass.com/homedetails/1034-Gadsden-Way-Spencer-TN-38585/SC3CV_pid/</url>
<content>1034 Gadsden Way, Spencer, TN 38585 | MLS #1513493

1034 Gadsden Way

Active

$299,900

1,375,624 Lot Size 31.58 Acres

# 1034 Gadsden Way, Spencer, TN 38585

...

Nearly 32 acres of prime, usable land with low property taxes thanks to Greenbelt status—this is your chance to own a fully turn-key, off-grid homestead with tremendous short-term rental potential. Just minutes from Fall Creek Falls State Park and tucked away on a beautiful hardwood tract, this property includes a 12x20 cabin with two 8x12 sleeping lofts, a 20x40 high metal awning and RV pad, a firepit, and a 40' high cube shipping container for storage or additional use. Enjoy the privacy of full... Nearly 32 acres of prime, usable land with low property taxes thanks to Greenbelt status—this is your chance to own a fully turn-key, off-grid homestead with tremendous short-term rental potential. Just minutes from Fall Creek Falls State Park and tucked away on a beautiful hardwood tract, this property includes a 12x20 cabin with two 8x12 sleeping lofts, a 20x40 high metal awning and RV pad, a firepit, and a 40' high cube shipping container for storage or additional use. Enjoy the privacy of full fencing on three sides (with the street forming the fourth boundary), and spend your days exploring multiple walking trails and the spring-fed year-round creek, plus an additional wet-weather creek. A well with pump is already installed, and fruit-bearing apple, peach, pear, and plum trees (planted and thriving at 6' tall) are already in place for your future orchard. Plus, the land is teeming with deer and other wildlife that roam freely across the hardwood forest. If you've been searching for a mostly flat, usable off-grid property—not the steep side of a mountain which offers a tremendous investment upside, this rare gem near one of Tennessee's top parks checks every box. Bring your animals and your dreams—this is ready for you. Property is also known as 1034 Country Meadow Road.

...

Taxes and HOA

- Tax Legal Description: Wpp LLC Mineral Tract 46-6Mbd
- Additional Parcels: No

- Parcel Number: 061 029.00
- Association Fee: $0
- Association: No

...

Utilities

- WaterSewer : Well: Yes
- Water Source: Well

- Utilities: Cable Available, Electricity Available, Natural Gas Available, Water Available, None

...

## Property History for 1034 Gadsden Way

| Date | Event & Source | Price | Appreciation |
| --- | --- | --- | --- |
| Sep 11, 2026 | Price Change REALTRACS #3250960 | $299,900 | — |
| Sep 11, 2026 | Price Change Greater Chattanooga Association of REALTORS #1513493 | $299,900 | — |
| Jun 26, 2026 | Price Change REALTRACS #3250960 | $315,000 | — |
| Jun 26, 2026 | Listed (Active) REALTRACS #3250960 | $345,000 | — |
| Nov 19, 2025 | Temporarily Off Market Greater Chattanooga Association of REALTORS #1384253 | — | — |
| Sep 3, 2025 | Price Change Greater Chattanooga Association of REALTORS #1513493 | $315,000 | — |
| May 23, 2025 | Listed (Active) Greater Chattanooga Association of REALTORS #1513493 | $345,000 | — |
| Dec 14, 2024 | Expired REALTRACS #2754419 | $345,000 | — |
| Dec 13, 2024 | Expired Greater Chattanooga Association of REALTORS #1384253 | $345,000 | — |
| Apr 4, 2024 | Price Change Greater Chattanooga Association of REALTORS #1384253 | $360,000 | — |
| Dec 17, 2023 | Listed (Active) Greater Chattanooga Association of REALTORS #1384253 | $375,000 | — |
| Dec 17, 2023 | Listed (Active) Greater Chattanooga Association of REALTORS #1384253 | $375,000 | — |
| Dec 15, 2023 | Listed (Active) REALTRACS #2754419 | $375,000 | — |
| Oct 10, 2020 | Closed (Public Record) Public Record #1416087961 | $72,000 | -0.6% / yr |
| Oct 17, 2005 | Closed (Public Record) Public Record #1084988571 | $78,950 | — |</content>
</result>

<result id="5">
<title>1034 GADSDEN WAY, SPENCER, TN 38585</title>
<url>https://chattanoogatnrealestate.com/homes-for-sale-details/1034-GADSDEN-WAY-SPENCER-TN-38585/1513493/239/</url>
<content>Nearly 32 acres of prime, usable land with low property taxes thanks to Greenbelt status--this is your chance to own a fully turn-key, off-grid homestead with tremendous short-term rental potential. Just minutes from Fall Creek Falls State Park and tucked away on a beautiful hardwood tract, this property includes a 12x20 cabin with two 8x12 sleeping lofts, a 20x40 high metal awning and RV pad, a firepit, and a 40' high cube shipping container for storage or additional use. Enjoy the privacy of full fencing on three sides (with the street forming the fourth boundary), and spend your days exploring multiple walking trails and the spring-fed year-round creek, plus an additional wet-weather creek. A well with pump is already installed, and fruit-bearing apple, peach, pear, and plum trees (planted and thriving at 6' tall) are already in place for your future orchard. Plus, the land is teeming with deer and other wildlife that roam freely across the hardwood forest. If you've been searching for a mostly flat, usable off-grid property--not the steep side of a mountain which offers a tremendous investment upside, this rare gem near one of Tennessee's top parks checks every box. Bring your animals and your dreams--this is ready for you. Property is also known as 1034 Country Meadow Road.

...

#### Exterior Features

Exterior: Awning(s), Fire Pit

Water Source: Well

Septic or Sewer: None

Utilities: Cable Available, Electricity Available, Natural Gas Available, Water Available, None

Fencing: Fenced

Other Structures: Mobile Home, Storage

Lot Features: Level, Rectangular Lot, Rural, Wooded, Partially Cleared, Will Not Divide

Lot Size in Acres: 31.58

Lot Size in Sq. Ft.: 1,375,624

Dimensions: 1500x1500

Flood</content>
</result>
---

Title: 1034 GADSDEN WAY, SPENCER, TN 38585
URL: https://chattanoogatnrealestate.com/homes-for-sale-details/1034-GADSDEN-WAY-SPENCER-TN-38585/1513493/239/
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\d2c1179f-73eb-4ed3-b431-3aeefa3c75aa.txt
Size: 22.3 KB, 665 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---


### Turn 286 (Function)
[tool_response]
# Content from https://bluegrassteam.com/property/94-1720108-1330-River-Rd-Clarkson-KY-42726/

Page image: https://d36xftgacqn2p.cloudfront.net/listingphotos94/1720108-1.jpg

1330 River Rd, Clarkson, KY 42726 | MLS# 1720108 | bluegrassteam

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

Price$40,000 MLS# 1720108 List Date 06/11/2026 Property Type Land Phone(859) 494-5521

- Text us here: 859-494-5521
- (859) 494-5521
- clientsfirst@bluegrassteam.com

460 S 4th St. Suite 3 Danville, KY, USA 40422

### Turn 287 (Function)
[tool_response]
# Content from https://victoryrealtytn.com/listing/mtrmls/3250960/Spencer/1034-Gadsden-Way/

Page image: https://listing-images.homejunction.com/mtrmls/RTC5885593/photo_1.jpg

1034 Gadsden Way, Spencer, TN 38585 - Victory Realty

 +1 615-497-6222 (+1 6154976222)

 +1 615-288-4151 (+1 6152884151)

Phone 615.497.6222

Email victoryrealtysells@gmail.com

Address 10 Burton Hills Blvd #400 Nashville, Tn 37215

# 1034 Gadsden Way 

 Spencer, TN 38585 

Acres 31.58

 $299,900 

Nearly 32 acres of prime, usable land with low property taxes thanks to Greenbelt status—this is your chance to own a fully turn-key, off-grid homestead with tremendous short-term rental potential. Just minutes from Fall Creek Falls State Park and tucked away on a beautiful hardwood tract, this property includes a… Read More 12x20 cabin with two 8x12 sleeping lofts, a 20x40 high metal awning and RV pad, a firepit, and a 40' high cube shipping container for storage or additional use. Enjoy the privacy of full fencing on three sides (with the street forming the fourth boundary), and spend your days exploring multiple walking trails and the spring-fed year-round creek, plus an additional wet-weather creek. A well with pump is already installed, and fruit-bearing apple, peach, pear, and plum trees (planted and thriving at 6' tall) are already in place for your future orchard. Plus, the land is teeming with deer and other wildlife that roam freely across the hardwood forest. If you've been searching for a mostly flat, usable off-grid property—not the steep side of a mountain which offers a tremendous investment upside, this rare gem near one of Tennessee's top parks checks every box. Bring your animals and your dreams—this is ready for you. Property is also known as 1034 Country Meadow Road. Read Less

Courtesy of eXp Realty.

 Listing Snapshot 

Days Online 137

Last Updated Nov 10, 2026

Lot Size 31.58 Acres

MLS Number 3250960

View POI Map

 Additional Details 

Property Access Frontage Type: Private Road, Road Surface: Asphalt, Gravel

Lot

31.58 acres, Dimensions: 1500x1500, Level, Wooded, Topography: Level, Wooded, Other

Property Water

Sewer None

Taxes

Parcel Number: 061 02900 000, Annual Amount: $140, Zoning: A-1

Utilities Water Source: Well

 Thank you for reaching out! I will be able to read this shortly and get ahold of you so we can chat. 

## Schools In The Area

 Check out nearby schools with ratings and contact info. 

 Spencer Elementary School 931-946-2171 Public PK-5 Van Buren County High School 931-946-2442 Public 6-12 

 Spencer Elementary School 931-946-2171 Public PK-5 

 Spencer Elementary School 931-946-2171 Public PK-5 

 Van Buren County High School 931-946-2442 Public 6-12 

 Van Buren County High School 931-946-2442 Public 6-12 

Phone

Office: 615-288-4151 Cell: 615.497.6222 Text Us! 

Email

victoryrealtysells@gmail.com

Address

10 Burton Hills Blvd #400 Nashville, Tn 37215

### Turn 288 (Function)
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

Days Online 79

Last Updated Nov 10, 2026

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

Listings courtesy of Realtracs as distributed by MLS GRID, based on information submitted to the MLS GRID as of Nov 10, 2026. Information is provided exclusively for consumers' personal noncommercial use and may not be used for any purpose other than to identify prospective properties consumers may be interested in purchasing. Data is deemed reliable but is not guaranteed by MLS GRID. All data is obtained from various sources and may not have been verified by broker or MLS GRID. Supplied Open House Information is subject to change without notice. All information should be independently reviewed and verified for accuracy. Properties may be listed or sold by various participants in the MLS, who may not be the office/agent presenting the information. Use of the MLS GRID data may be subject to an end user license agreement (EULA) prescribed by the Member Participant's applicable MLS if any and as amended from time to time. Based on information submitted to the MLS GRID as of Nov 10, 2026. All data is obtained from various sources and may not have been verified by broker or MLS GRID. Supplied Open House Information is subject to change without notice. All information should be independently reviewed and verified for accuracy. Properties may or may not be listed by the office/agent presenting the information.

- 615-854-7502

## Get in touch 

615-854-7502 Hello@BDGpartners.com

Green Hills Office: 3990 Hillsboro Pike #320, Nashville, TN 37215 | Midtown Office: 827 19th Ave S STE 1050, Nashville, TN 37203

### Turn 289 (Assistant)
Ceiling is **$300k**. Gainesville syndication saying Closed is stale; Coldwell still Active. Gadsden stays out (no septic). Standing Rock and several 50-amp vacant lots now fit. Updating notes and boards.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- old_string: Last updated: 2026-11-10 (Texas out)
- new_string: Last updated: 2026-11-10 ($300k ceiling)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- old_string: - Cash cap **~$100k** preferred for vacant; stretch vacant can sit under the **~$250k** house-option envelope
- new_string: - Cash cap **~$100k** preferred for vacant; hunt ceiling **~$300k** (Brooks, 10 Nov 2026). Stretch vacant and house+RV can sit under **~$300k**
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- old_string: **House + RV option (15 Oct 2026):** cash **~$250k** if the lot already has a **site-built** house/cabin **and** RV hookups. **No mobile / manufactured homes.** **Basement is a nice-to-have** (7 Nov 2026), not a must. **Vacant land remains a co-equal option** (7 Nov). Combined board: `canvases/house-rv-250k.canvas.tsx`. 10 Nov house pull: Sims AR $79k still Active; Casper WY $240k still Active; **Paris TN $209.9k** shop + 50-amp (not a house). **Harriman Pending 3 Nov**. Valley Head AL still contingent.
- new_string: **House + RV option:** cash **~$300k** (raised 10 Nov from ~$250k) if the lot already has a **site-built** house/cabin **and** RV hookups. **No mobile / manufactured homes.** **Basement is a nice-to-have**, not a must. **Vacant land remains a co-equal option.** Combined board: `canvases/house-rv-250k.canvas.tsx`. Evening 10 Nov: Sims AR $79k; Casper WY $240k; Paris TN $209.9k shop. Harriman Pending. Valley Head contingent. Gadsden Way still out (no septic). New stretch vacant: Flippin AR, Waverly TN, Bybee TN, Jamestown TN, Dover Standing Rock.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- old_string: Musts: Active; vacant OK; electric in (pole/meter or 50-amp); septic in; **>1 acre**; **no HOA**; ~30 min of a city/large town; zoning for **live-in RV + guest RV + STR dwelling**. Cash **~$100k**. Water later. **Snow optional. Taxed states in. Alaska out. Texas out (10 Nov 2026).**
- new_string: Musts: Active; vacant OK; electric in (pole/meter or 50-amp); septic in; **>1 acre**; **no HOA**; ~30 min of a city/large town; zoning for **live-in RV + guest RV + STR dwelling**. Vacant preferred **~$100k**. Hunt ceiling **~$300k** (10 Nov). Water later. **Snow optional. Taxed states in. Alaska out. Texas out.**
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- old_string: Live pull **10 Nov 2026 morning:** Hilham still **Expired 25 Sep**. Vacant under-cap: Gainesville MO $55k; Clarkson KY MLS **1720108** $40k (septic in); **Silva MO $54.9k** (clock ~45 min); Lee Hollow TN $73k (ROFR). Spencer still $119k (no Slack drop). Canvas: `canvases/land-utilities-100k.canvas.tsx`. Watch: `land-utilities-watch.md`. **Refresh lock (10 Nov):** every Dropped this pull address is a listing link.
- new_string: Live pull **10 Nov 2026 evening** (ceiling now **~$300k**): Hilham still Expired. Vacant preferred-cap: Gainesville MO $55k (CB Active; ignore Closed syndication); Clarkson KY 1720108 $40k; Silva MO $54.9k; Lee Hollow $73k ROFR. New stretch vacant under $300k: Flippin AR $119.9k; Waverly TN $125k; Bybee TN $145k; Jamestown TN $179k; Dover Standing Rock $235k. Spencer still $119k. Gadsden $299.9k stays out (sewer none). Canvas: `canvases/land-utilities-100k.canvas.tsx`. Watch: `land-utilities-watch.md`. Dropped rows stay linked.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- old_string: **Two viable shapes (locked 7 Nov 2026):** (1) **vacant land, no house**, electric + septic in, cash **~$100k** preferred, stretch vacant under **~$250k** still counts; (2) **site-built house/cabin + RV hookups**, cash **~$250k**. **Mobile / manufactured homes out** (Brooks, 15 Oct). **Basement is a plus, not a must** (Brooks, 7 Nov). 10 Nov house pull: **Sims AR $79k** still Active; **Casper WY $240k** still Active; **Paris TN $209.9k** shop + 50-amp (not a house). **Harriman Pending 3 Nov**. Valley Head still contingent. Canvas: `canvases/house-rv-250k.canvas.tsx`.
- new_string: **Two viable shapes:** (1) vacant land, no house, electric + septic in, **~$100k** preferred, stretch to **~$300k**; (2) site-built house/cabin + RV, **~$300k**. No mobiles. Basement plus. Evening 10 Nov house: Sims $79k; Casper $240k; Paris shop $209.9k. Harriman Pending. Valley Head contingent. Canvas: `canvases/house-rv-250k.canvas.tsx`.

### Turn 290 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md has been updated.

### Turn 291 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md has been updated.

### Turn 292 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md has been updated.

### Turn 293 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md has been updated.

### Turn 294 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md has been updated.

### Turn 295 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md has been updated.

### Turn 296 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: Last live check: **10 Nov 2026, late morning ET**.
- new_string: Last live check: **10 Nov 2026, evening ET**. Hunt ceiling **~$300k**. Vacant preferred **~$100k**.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: - Cash **~$100k**. Over-cap stays on the board only if it is the closest *use* match.
- new_string: - Vacant preferred **~$100k**. Hunt ceiling **~$300k** (locked 10 Nov 2026). Stretch vacant and house+RV under $300k stay on the board.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: - Casper OR Cheyenne WY land septic RV hookup under $250000 Active
- new_string: - Casper OR Cheyenne WY land septic RV hookup under $300000 Active
- Tennessee Arkansas Missouri cabin OR land RV 50-amp septic under $300000 Active no HOA
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: Keshena WI Legend Lake (POA); Neshkoro WI Sold; Glidden WI Closed; Clifton Morrison Creek Pending; Grover NC Cleveland County RV ban; Westfield NC 1.00 acre; LandHabit Pottawatomie Sold; Lakeland GA (utilities not in); Meadview AZ (confirm utilities before reopening); Jefferson SD Sold; Riverton WY 8 Mile Rd Sold; **all Texas** (incl. Thornton TX); **all Alaska**; 5924 Adako Rd Lenoir NC (RA-20 10-acre RV rule); 1126 Rector Corner Marshall NC Sold; 7 Asher Dr Hardy AR Closed; 11150 NW 78th Chiefland FL Sold; 234 Lower Standing Rock Dover TN ($245k over cap); Gepp AR Serenity Ct Pending; Kyles Ford TN (power at road, septic needed); **1330 River Rd Clarkson KY MLS 1720104** (adjacent 2.24 ac, electric at road, no septic); 5 Peachers Ln Indian Mound (perc/permit, power at road); 195 Crisp Ln Decatur TN (no campers).
- new_string: Keshena WI Legend Lake (POA); Neshkoro WI Sold; Glidden WI Closed; Clifton Morrison Creek Pending; Grover NC Cleveland County RV ban; Westfield NC 1.00 acre; LandHabit Pottawatomie Sold; Lakeland GA (utilities not in); Meadview AZ (confirm utilities before reopening); Jefferson SD Sold; Riverton WY 8 Mile Rd Sold; **all Texas** (incl. Thornton TX); **all Alaska**; 5924 Adako Rd Lenoir NC (RA-20 10-acre RV rule); 1126 Rector Corner Marshall NC Sold; 7 Asher Dr Hardy AR Closed; 11150 NW 78th Chiefland FL Sold; **1034 Gadsden Way Spencer TN** (sewer/septic none); Gepp AR Serenity Ct Pending; Kyles Ford TN (power at road, septic needed); **1330 River Rd Clarkson KY MLS 1720104** (adjacent 2.24 ac, electric at road, no septic); 5 Peachers Ln Indian Mound (perc/permit, power at road); 195 Crisp Ln Decatur TN (no campers).
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: ## House + RV option (~$250k, locked 15 Oct 2026)

**Second viable shape**, same lot locks, plus a **site-built house/cabin** and RV hookups. Cash **~$250k**. **Mobile / manufactured homes are out.** **Basement is a nice-to-have**, not a must. Vacant land is not dropped for lacking a house — it stays on the vacant board (preferred ~$100k; stretch vacant under ~$250k still counts).
- new_string: ## House + RV option (~$300k ceiling, raised 10 Nov 2026)

**Second viable shape**, same lot locks, plus a **site-built house/cabin** and RV hookups. Cash **~$300k**. **Mobile / manufactured homes are out.** **Basement is a nice-to-have**, not a must. Vacant land is not dropped for lacking a house — preferred ~$100k; stretch vacant under ~$300k still counts.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: | 706 Topside Dr, Spencer TN | 243934 / RealTracs 3184193 | Over | Active $119k — **price-drop alert to Slack** if below $119k | https://www.soldbyfarley.com/property/243934/ |
| 22 Old Bullen Gap Rd, Blue Ridge GA | 422394 | Over | Active $189.9k stretch vacant | https://www.compass.com/homedetails/22-Old-Bullen-Gap-Rd-Blue-Ridge-GA-30513/QVYQT_pid/ |
| 16471 Hwy 20, Casper WY | 20263876 | Over | Active $240k (CB 5 Nov) | https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/ |
- new_string: | 706 Topside Dr, Spencer TN | 243934 / RealTracs 3184193 | Stretch | Active $119k — Slack if below $119k | https://www.soldbyfarley.com/property/243934/ |
| 910 MC 7097, Flippin AR | 1348447 | Stretch | Active $119.9k · 50-amp RV pad + septic | https://www.remax-midstates.com/realestate/details/118083678/910-mc-7097-flippin-ar-72634 |
| 3170 Richland Harbor Rd, Waverly TN | 3610874 | Stretch | Active $125k · 50-amp + 3BR septic | https://www.lakehomes.com/tennessee/kentucky-lake/3170-richland-harbor-rd-waverly-tn-37185-lhrmls-04586336 |
| 1020 Rhodes Rd, Bybee TN | KAARMLS 1331237 | Stretch | Active $145k · 50-amp + septic | https://www.compass.com/homedetails/1020-Rhodes-Rd-Bybee-TN-37713/TKGWU_pid/ |
| 186 Crockett Cemetery Rd, Jamestown TN | 245594 | Stretch | Active $179k · 200-amp shop + septic | https://www.soldbyfarley.com/property/245594/ |
| 22 Old Bullen Gap Rd, Blue Ridge GA | 422394 | Stretch | Active $189.9k | https://www.compass.com/homedetails/22-Old-Bullen-Gap-Rd-Blue-Ridge-GA-30513/QVYQT_pid/ |
| 234 Lower Standing Rock Rd, Dover TN | 3521011 | Stretch | Active $235k · dual RV + septic (revived at $300k ceiling) | https://bdgpartners.com/listing/mtrmls/3521011/Dover/234-Lower-Standing-Rock-Rd/ |
| 16471 Hwy 20, Casper WY | 20263876 | Stretch | Active $240k (CB 5 Nov) | https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/ |

### Turn 297 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 298 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 299 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 300 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 301 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 302 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.
