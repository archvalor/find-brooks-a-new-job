# HISTORICAL -- DO NOT EDIT
# Record of compaction segment 005 (detail=verbose) from this same task.
# Use read_file or grep to look up details, but do not modify.

## Segment metadata
- Index: 005
- Turn count: 221
- Timestamp: 2026-11-24T01:56:17Z

## Turn statistics

- Turns: 221 (Assistant=40, Function=172, Human=8, System=1)
- Tools used: CallDynamicTool (69), StrReplace (53), Read (29), Grep (9), GetDynamicTools (5), Glob (4), Write (2), Shell (1)
- Unique target files (20): C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job, C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases, C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-on-the-lot.canvas.tsx, C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx, C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx, ... and 15 more
- Tool errors: 7
- Verbose-render size estimate: 809,401 B
- Last assistant response excerpt: "Watchlist first, then a same-day new-listing scan. House-on-the-lot gets a refresh too because you asked for both."


## Summary (curated by compaction step)

Summary:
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

Today's date: Friday Nov 20, 2026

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
<namespace name="user-slack" tools="slack_send_message, slack_schedule_message, slack_add_reaction, slack_create_conversation, slack_create_list, slack_update_list, slack_add_list_record, slack_update_list_record, slack_create_canvas, slack_update_canvas, slack_search_public, slack_search_public_and_private, slack_search_channels, slack_search_users, slack_read_channel, slack_read_thread, slack_read_canvas, slack_read_user_profile, slack_list_channel_members, slack_read_file, slack_read_list, slack_list_user_channels, slack_send_message_draft, slack_search_emojis, slack_get_reactions, slack_get_file_upload_url, slack_complete_file_upload" source="mcp" />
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
<timestamp>Monday, Nov 16, 2026, 11:58 AM (UTC-5)</timestamp>
<user_query>
test this out by trying a run now
</user_query>

### Turn 3 (Human)
<conversation_summary>
This session is being continued from a previous conversation that ran out of context. The summary below covers the earlier portion of the conversation.

<summary>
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
</summary>

Full verbatim rollouts of previous segments are available at C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts\84ad02e1-224b-4140-9d3b-504944f3233d\compaction/segment_*.md.  See C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts\84ad02e1-224b-4140-9d3b-504944f3233d\compaction/INDEX.md for a table of contents.  Use read_file or grep to recover specific details (exact code, file paths, tool outputs) if this summary is insufficient.  Do NOT modify these files.
</conversation_summary>
Continue the conversation from where it left off without asking the user any further questions. Resume directly - do not acknowledge the summary, do not recap what was happening, do not preface with "I'll continue" or similar. Pick up the last task as if the break never happened.

### Turn 4 (Assistant)
[tool_request: CallDynamicTool]
- namespace: user-slack
- toolName: slack_send_message
- arguments: {"channel_id":"C0CJ447LJG6","message":"*Land hunt live pull — 16 Nov 2026, midday ET*\nSame-day MLS check. Test post to `#propertysearch`. US minus AK/TX. Vacant preferred ~$100k, ceiling ~$300k. Electric on the lot, septic in, >1 acre, no HOA. Active or Contingent.\n\n*Changed this pull*\n• <https://www.coldwellbanker.com/mo/alton/1640-county-road-203/lid-P00800000HByR4QfFsuAY3EYPlw6f8hVr2bnrrmq|1640 CR 203, Alton MO> — foreclosure ranch, 5 ac, $89.5k. Coldwell **Pending** (updated 16 Nov 8:33 AM). *Out.* RE/MAX still stale-Active $99k — ignore that.\n\n*No new under-cap vacant* that passed the locks. Scan misses: Bolivia NC 0.72 ac; Judsonia AR 0.918 ac; Kingman AZ power at the street; TX skipped.\n\n*Still Active (not new)*\n• <https://www.remax.com/ky/clarkson/home-details/1330-river-rd-clarkson-ky-42726/6962879031275081773/M00000290/1720108|Clarkson KY 1720108> $40k, 1.33 ac, septic in\n• <https://usdaproperties.com/property/ks/67005/8973832683/|Arkansas City KS> $50k, 2.62 ac (flood + industrial)\n• <https://rivers.realty/mo-real-estate/silva/0-wayne-213-mls-26061620|Silva MO> $54.9k\n• <https://www.coldwellbanker.com/mo/gainesville/291-county-road-804/lid-P00800000HAZ8V6q7QHF8KqL0t3iEU4nT3BZdC5p|Gainesville MO> $55k (CB 14 Nov)\n• <https://canaanrealtyny.com/ny/springwater/8804-becker-road/|Springwater NY> $56.9k holding tank\n• <https://www.thfre.com/property/3309049/|Lee Hollow TN> $73k + ROFR\n• <https://www.nmhousesearch.com/listing/1113491-108-alamillo-road-san-acacia-nm-87831/|San Acacia NM> $80k\n• <https://searcy.remaxarkansas.com/realestate/details/133959721/660-barber-road-sims-ar-71969|Sims AR> $79k tiny home\n• <https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989|Valley Head AL> Contingent $195k — stays\n\n*Spencer watch* — <https://www.soldbyfarley.com/property/243934/|706 Topside Dr> still Active *$119k*. No price-drop ping.\n\nHUD HomeStore public TN search did not return a >1 acre / no-HOA hit we could verify from the listing cards."}
- mcpDetails: {"description":"Post 16 Nov live land-hunt pull to #propertysearch"}
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- offset: 255
- limit: 50

### Turn 5 (Function)
[tool_response]
{"message_link":"https:\/\/saylorfamily-group.slack.com\/archives\/C0CJ447LJG6\/p1794848380530519","message_context":{"message_ts":"1794848380.530519","channel_id":"C0CJ447LJG6"}}

### Turn 6 (Function)
[tool_response]
... 254 lines not shown ...
            "right",
            "left",
            "left",
            "left",
            "left",
   260|          ]}
          rowTone={["info", "warning", "warning", "neutral", "warning"]}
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
              <Link href="https://www.coldwellbanker.com/mo/alton/1640-county-road-203/lid-P00800000HByR4QfFsuAY3EYPlw6f8hVr2bnrrmq">
                1640 CR 203, Alton MO
              </Link>,
   280|              "$89,500",
              "5",
              "1955 ranch, 1,259 sqft",
              "None",
              "Electric (central air) + well + septic",
              "Foreclosure, as-is. No HOA. Site-built, poured foundation. Alton is the town clock. CB 5 Nov $89.5k (some portals still $99k).",
            ],
            [
              "3",
              <Link href="https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989">
   290|                519 Carmichael Rd, Valley Head AL
              </Link>,
              "$195,000",
              "2",
              "1940 2BR/1BA house",
              "None (crawl)",
              "Full RV hookup (septic + water + electric)",
              "Contingent 1 Oct 2026 (Valley MLS). Keep in results. Fort Payne ~15 min. No HOA.",
            ],
            [
   300|              "4",
              <Link href="https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/">
                16471 Hwy 20, Casper WY
              </Link>,
              "$240,000",
... 146 lines not shown ...

### Turn 7 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:         <Stat value="4" label="House in results (incl. Contingent + REO)" />
- new_string:         <Stat value="3" label="House in results (incl. Contingent)" />
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:           rowTone={["info", "warning", "warning", "neutral", "warning"]}
- new_string:           rowTone={["info", "warning", "neutral", "warning"]}
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:             [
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
- new_string:             [
              "2",
              <Link href="https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989">
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:               "4",
              <Link href="https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/">
- new_string:               "3",
              <Link href="https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/">
[tool_request: Grep]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- pattern: "5"
[tool_request: Grep]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- pattern: Wichser|Dropped this pull

### Turn 8 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 9 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 10 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 11 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 12 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
  129:              "5",
  184:              "5",
  281:              "5",
  312:              "5",
</workspace_result>

### Turn 13 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
  334:        <H2>Dropped this pull</H2>
  373:                767 Wichser Rd, Gruetli-Laager TN
</workspace_result>

### Turn 14 (Assistant)
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- offset: 268
- limit: 120

### Turn 15 (Function)
[tool_response]
... 267 lines not shown ...
              "$79,000",
              "1.15",
   270|              "2022 tiny home, 312 sqft",
              "None (crawl). Storm shelter on site.",
              "RV hookup stated; amp not in MLS",
              "Not a mobile home. No HOA. New septic. Mount Ida ~15 min. Still Active.",
            ],
            [
              "2",
              <Link href="https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989">
                519 Carmichael Rd, Valley Head AL
              </Link>,
   280|              "$195,000",
              "2",
              "1940 2BR/1BA house",
              "None (crawl)",
              "Full RV hookup (septic + water + electric)",
              "Contingent 1 Oct 2026 (Valley MLS). Keep in results. Fort Payne ~15 min. No HOA.",
            ],
            [
              "3",
              <Link href="https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/">
   290|                16471 Hwy 20, Casper WY
              </Link>,
              "$240,000",
              "40",
              "1-bed wood-sided cottage",
              "None",
              "50-amp + three 30-amp + 3 septic dumps",
              "Still Active (CB 5 Nov). Single-family, not manufactured.",
            ],
            [
   300|              "5",
              <Link href="https://www.thfre.com/property/136895/">
                8907 Hwy 218 Byp, Paris TN
              </Link>,
              "$209,900",
              "5.01",
              "30x50 shop, bath rough-in",
              "None",
              "50-amp RV + own septic connection",
              "New this pull. Not a house. Septic tank in. Unrestricted. Minutes from Paris.",
   310|            ],
          ]}
        />
      </Stack>

      <Callout tone="neutral" title="Contingent stays in results">
        Contingent is on the board every refresh. Pending, Sold, Expired,
        and Withdrawn stay in Dropped. Valley Head is the current Contingent
        hit.
      </Callout>
   320|
      <Stack gap={8}>
        <H2>Dropped this pull</H2>
        <Table
          headers={["Place", "Looked like", "Why it is out"]}
          rowTone={[
            "danger",
            "danger",
            "danger",
            "danger",
   330|            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
          ]}
          rows={[
            [
              <Link href="https://www.teamalandsandy.com/real-estate/tbd-n-highway-80-st-david-az-85630/22610602/195172650">
   340|                TBD N Hwy 80, St. David AZ
              </Link>,
              "$91k, 9.01 ac, septic + electric + well",
              "CC&Rs / deed restrictions marked yes. Out until docs clearly allow live-in RV + guest RV + STR.",
            ],
            [
              <Link href="https://www.coldwellbanker.com/az/golden-valley/3224-s-amythest-rd/lid-P00800000HFZascU0d2ZvhlYA5gYz5zrjdby6nfi">
                3224 S Amethyst Rd, Golden Valley AZ
              </Link>,
              "$75.9k, 2.21 ac, 200-amp + 50-amp + septic",
   350|              "Coldwell: Sold 6 Nov 2026. Compass still stale-Active.",
            ],
            [
              <Link href="https://www.edinarealty.com/realestate/details/85475995/16876-southview-trail-stone-lake-wi-54876">
                16876 Southview Trl, Stone Lake WI
              </Link>,
              "$60k, 1.91 ac, septic + well + power",
              "Edina: Off Market. Coldwell still syndicates Active.",
            ],
            [
   360|              <Link href="https://usdaproperties.com/property/tn/37339/7437136328/">
                767 Wichser Rd, Gruetli-Laager TN
              </Link>,
              "Bank-owned 8 ac, $68k",
              "Pending. Septic only “believed” in place. Electric available, not confirmed metered.",
            ],
            [
              <Link href="https://www.choosecapstone.com/land/rlt/3610874/3170-richland-harbor-rd-waverly-tn-37185">
                3170 Richland Harbor Rd, Waverly TN
              </Link>,
   370|              "$125k vacant pad + 50-amp + septic",
              "Sold ~30 Oct 2026 for $107,900. THFRE still stale-Active.",
            ],
            [
              <Link href="https://www.innovatelistings.com/property/tnknox-20260824190342080801000000/">
                592 Morgan Co Hwy, Harriman TN
              </Link>,
              "$160k shop-bath + dual 50-amp",
              "Pending — continue to show (3 Nov). Was $165k.",
            ],
   380|            [
              <Link href="https://www.compass.com/homedetails/1375-Sticky-Ridge-Rd-Reagan-TN-38368/T73KH_pid/">
                1375 Sticky Ridge Rd, Reagan TN
              </Link>,
              "$77,777 dwelling + 50-amp RV site",
              "Mobile home. Out.",
            ],
            [
... 51 lines not shown ...

### Turn 16 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:               "5",
              <Link href="https://www.thfre.com/property/136895/">
- new_string:               "4",
              <Link href="https://www.thfre.com/property/136895/">
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:           Hunt ceiling ~$300k. Mobile and manufactured homes are out. Basement
          is a plus, not a must. Live pull 10 Nov 2026, late evening ET.
          Map: all US states except Alaska and Texas, equal weight.
- new_string:           Hunt ceiling ~$300k. Mobile and manufactured homes are out. Basement
          is a plus, not a must. Live pull 16 Nov 2026, midday ET.
          Map: all US states except Alaska and Texas, equal weight.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:             [
              <Link href="https://www.teamalandsandy.com/real-estate/tbd-n-highway-80-st-david-az-85630/22610602/195172650">
- new_string:             [
              <Link href="https://www.coldwellbanker.com/mo/alton/1640-county-road-203/lid-P00800000HByR4QfFsuAY3EYPlw6f8hVr2bnrrmq">
                1640 CR 203, Alton MO
              </Link>,
              "Foreclosure ranch $89.5k, 5 ac, well + septic",
              "Coldwell Pending 16 Nov 2026. RE/MAX still stale-Active $99k.",
            ],
            [
              <Link href="https://www.teamalandsandy.com/real-estate/tbd-n-highway-80-st-david-az-85630/22610602/195172650">
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:             "danger",
          ]}
          rows={[
            [
              <Link href="https://www.coldwellbanker.com/mo/alton/1640-county-road-203/lid-P00800000HByR4QfFsuAY3EYPlw6f8hVr2bnrrmq">
- new_string:             "danger",
            "danger",
          ]}
          rows={[
            [
              <Link href="https://www.coldwellbanker.com/mo/alton/1640-county-road-203/lid-P00800000HByR4QfFsuAY3EYPlw6f8hVr2bnrrmq">
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: Last live check: **10 Nov 2026, late evening ET** (nationwide equal search; AK/TX out). Hunt ceiling **~$300k**. Vacant preferred **~$100k**. RV pedestal not required.
- new_string: Last live check: **16 Nov 2026, midday ET**. Hunt ceiling **~$300k**. Vacant preferred **~$100k**. RV pedestal not required. Slack test posted to `#propertysearch`.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: | 1330 River Rd, Clarkson KY (1.33 ac septic-in) | Metro Search 1720108 | Under | Active $40k (CB 30 Oct) | https://bluegrassteam.com/property/94-1720108-1330-River-Rd-Clarkson-KY-42726/ |
- new_string: | 1330 River Rd, Clarkson KY (1.33 ac septic-in) | Metro Search 1720108 | Under | Active $40k (16 Nov; bluegrassteam 404) | https://www.remax.com/ky/clarkson/home-details/1330-river-rd-clarkson-ky-42726/6962879031275081773/M00000290/1720108 |
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: | 1640 County Road 203, Alton MO | SMRMLS 60325363 | **Foreclosure** Active · CB **$89.5k** (RE/MAX still $99k) · 1955 ranch, 5 ac, well + septic, no HOA, as-is | https://www.coldwellbanker.com/mo/alton/1640-county-road-203/lid-P00800000HByR4QfFsuAY3EYPlw6f8hVr2bnrrmq |
- new_string: | 1640 County Road 203, Alton MO | SMRMLS 60325363 | **Pending 16 Nov** · CB $89.5k foreclosure ranch — *out* | https://www.coldwellbanker.com/mo/alton/1640-county-road-203/lid-P00800000HByR4QfFsuAY3EYPlw6f8hVr2bnrrmq |
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: First snapshot: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848118356639
- new_string: First snapshot: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848118356639
Live-pull test 16 Nov: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848380530519
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: **10 Nov late evening: still Active $119k — no ping.**
- new_string: **16 Nov midday: still Active $119k — no ping.**
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- old_string: Live pull **10 Nov 2026 late evening**
- new_string: Live pull **16 Nov 2026 midday:** Alton MO 1640 CR 203 **Pending** (CB). Spencer still $119k. Posted to `#propertysearch`. https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848380530519

Live pull **10 Nov 2026 late evening**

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
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 22 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 23 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 24 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 25 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 26 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md has been updated.

### Turn 27 (Assistant)
[tool_request: Grep]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job
- pattern: Last live|Alton|Clarkson|First snapshot|Spencer watch|#propertysearch|10 Nov
- glob: *.md
- head_limit: 80
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- offset: 1
- limit: 50
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- offset: 318
- limit: 30

### Turn 28 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
.\conversation.md
  103:Musts: **Active or Contingent**; foreclosure/REO/auction scanned; vacant OK; **city/utility electric on the lot** (meter in; pedestal **not** required); septic in; **>1 acre**; **no HOA**; ~30 min of a city/large town; zoning for **live-in RV + guest RV + STR dwelling**. Vacant preferred **~$100k**. Hunt ceiling **~$300k** (10 Nov). Water later. **Snow optional. Taxed states in. Alaska out. Texas out. Map: all remaining US states, equal weight — no priority belt** (locked 10 Nov 2026).
  105:**Nationwide equal search locked 10 Nov 2026 evening:** same lot locks, no priority belt. **Do not relax >1 acre, meter-on-lot, septic-in, no HOA, Active/Contingent.** Place cells must be the listing, not a city index (RE/MAX 67005 zip page was a miss). Holding tank = flag. CC&Rs with no HOA = out until docs prove RV+STR (**St. David AZ dropped**). Clock: Livingston-size still a soft pass. San Acacia NM $80k stays. Arkansas City KS stays only via the **2.62-ac listing page**, flagged flood + industrial. Springwater NY $56.9k stays flagged holding tank. Golden Valley AZ Sold 6 Nov. Stone Lake WI Off Market.
  107:Live pull **16 Nov 2026 midday:** Alton MO 1640 CR 203 **Pending** (CB). Spencer still $119k. Posted to `#propertysearch`. https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848380530519
  109:Live pull **10 Nov 2026 late evening** (pedestal not required; city electric on lot): Hilham still Expired. Vacant preferred-cap: Gainesville MO $55k; Clarkson KY 1720108 $40k; Silva MO $54.9k; Lee Hollow $73k ROFR. Stretch: Spencer $119k; Flippin $119.9k; Bybee $145k; **Maryville Jama Way $154.9k** (new under no-pedestal lock); Jamestown $179k; Bullen Gap $189.9k; Dover Standing Rock $235k. **Waverly Richland Harbor Sold ~30 Oct.** Spencer still $119k — no Slack ping. Gadsden still out (no septic). Canvas: `canvases/land-utilities-100k.canvas.tsx`. Watch: `land-utilities-watch.md`. Dropped rows stay linked.
  111:**Two viable shapes:** (1) vacant land, no house, city electric + septic in, **~$100k** preferred, stretch to **~$300k**; (2) site-built house/cabin + city electric, **~$300k**. RV pedestal is a plus, not a must. No mobiles. Basement plus. Evening 10 Nov house: Sims $79k; Casper $240k; Paris shop $209.9k. Harriman Pending (out). Valley Head Contingent **stays in results**. **Foreclosure pass 10 Nov:** Alton MO 1640 CR 203 Active REO ranch $89.5k, 5 ac, well + septic, as-is. Canvas: `canvases/house-rv-250k.canvas.tsx`.
  113:**HUD HomeStore:** Brooks logged in on Chrome 10 Nov evening. Inventory is **public without login** (`searchresult?citystate=`). Login is only Save Search / email alerts / bidding (broker). Daily Slack job can hit public HUD **without Brooks**. Cannot store his password or keep his Chrome session in the cloud. First live pass: TN 14 SFH (Bartlett sample 0.29 ac + HOA); MO 30 SFH (cheapest $18k St. Louis city). HUD filters have no vacant land, min acres, or septic. Same lot locks still apply on each detail page.
  115:**Slack:** Land/house finds post to SaylorFamily **`#propertysearch`** (`C0CJ447LJG6`), locked 16 Nov 2026. First snapshot posted the same day. `#b2houselistings` is no longer the land-hunt channel. 13 Oct 2026 v2 test and 7 Nov v3 draft were `#b2houselistings` — retarget daily automation to `#propertysearch` when that draft is saved. Spencer watch still $119k.
  160:- 30 Sep 2026 evening: Canvas refresh. Hilham TN **Expired 25 Sep**. Remaining under-cap: Gainesville MO $55k, Clarkson KY $40k, Lee Hollow TN $73k (ROFR).

.\land-utilities-watch.md
  5:Last live check: **16 Nov 2026, midday ET**. Hunt ceiling **~$300k**. Vacant preferred **~$100k**. RV pedestal not required. Slack test posted to `#propertysearch`.
  9:- **Active or Contingent** (locked 10 Nov 2026). Always keep Contingent on the board. Drop Sold, Pending, Expired, Withdrawn.
  10:- Vacant preferred **~$100k**. Hunt ceiling **~$300k** (locked 10 Nov 2026). Stretch vacant and house+RV under $300k stay on the board.
  12:- Electric: **city/utility meter on the lot** (locked 10 Nov 2026). “At the road” is a gap. **RV pedestal is not required.** 50/30-amp is a plus (typical add ~$1.2k–$3k if the panel can take it).
  13:- Septic **tank installed**. Perc / permit / “available” is a gap. A lagoon or **holding tank** counts as installed wastewater but is not a conventional drainfield — **flag**, keep on the board (locked 10 Nov 2026).
  15:- **No HOA / POA.** CC&Rs or deed restrictions with no association are also **out** until the docs are read and they clearly allow live-in RV + guest RV + STR (locked 10 Nov 2026).
  16:- ~30 min of a city or large town (Livingston-size towns are a soft pass until Brooks says no). Confirmed 10 Nov 2026.
  20:- **Map (locked 10 Nov 2026):** all US states except **Alaska** and **Texas**, **equal query weight**. No TN/AR/MO/KY (or NC/GA) priority belt. 0% wage tax is a plus, not a must. Florida and the Northeast are in if the other locks fit.
  29:| 1330 River Rd, Clarkson KY (1.33 ac septic-in) | Metro Search 1720108 | Under | Active $40k (16 Nov; bluegrassteam 404) | https://www.remax.com/ky/clarkson/home-details/1330-river-rd-clarkson-ky-42726/6962879031275081773/M00000290/1720108 |
  31:| 737 Lee Hollow Rd, Indian Mound TN | RealTracs 3309049 | Under | Active $73k + ROFR (THFRE 10 Nov) | https://www.thfre.com/property/3309049/ |
  51:- HUD HomeStore public (no login): `https://www.hudhomestore.gov/searchresult?citystate=STATE` then open `propertydetails?caseNumber=` for lot sq ft and HOA. Login is only for Save Search / alerts / bid. 10 Nov Chrome: TN 14 SFH, sample Bartlett 0.29 ac + HOA — fail. MO 30 SFH, cheapest $18k St. Louis city — fail acreage. HUD More Filters: SFH / condo / manufactured only; **no vacant land, no min acres, no septic**.
  57:**TBD N Hwy 80 St. David AZ** (no HOA claimed; MLS CC&R/deed-restriction fields yes — out until docs prove RV+STR); **3224 S Amethyst Rd Golden Valley AZ** (CB Sold 6 Nov 2026); **16876 Southview Trl Stone Lake WI** (Edina Off Market); **767 Wichser Rd Gruetli-Laager TN** (bank-owned, Pending, septic unverified); **3170 Richland Harbor Rd Waverly TN** (MLS 3610874 Sold ~30 Oct 2026 $107.9k); **1431 Persimmon Pond Rd Pocahontas AR** (CARMLS 26032438 Sold 28 Oct 2026); Keshena WI Legend Lake (POA); Neshkoro WI Sold; Glidden WI Closed; Clifton Morrison Creek Pending; Grover NC Cleveland County RV ban; Westfield NC 1.00 acre; LandHabit Pottawatomie Sold; Lakeland GA (utilities not in); Meadview AZ (confirm utilities before reopening); Jefferson SD Sold; Riverton WY 8 Mile Rd Sold; **all Texas** (incl. Thornton TX); **all Alaska**; 5924 Adako Rd Lenoir NC (RA-20 10-acre RV rule); 1126 Rector Corner Marshall NC Sold; 7 Asher Dr Hardy AR Closed; 11150 NW 78th Chiefland FL Sold; **1034 Gadsden [... omitted end of long line]
  59:## House + RV option (~$300k ceiling, raised 10 Nov 2026)
  66:| 1640 County Road 203, Alton MO | SMRMLS 60325363 | **Pending 16 Nov** · CB $89.5k foreclosure ranch — *out* | https://www.coldwellbanker.com/mo/alton/1640-county-road-203/lid-P00800000HByR4QfFsuAY3EYPlw6f8hVr2bnrrmq |
  74:SaylorFamily `#propertysearch` (`C0CJ447LJG6`). Locked 16 Nov 2026. Post finds (and no-new-match lines) here, not `#b2houselistings`. First snapshot: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848118356639
  77:## Price alerts (Slack `#propertysearch`)
  83:Update this file’s **Last live check**, `intake.md`, `conversation.md`, `canvases/land-utilities-100k.canvas.tsx`, and `canvases/house-rv-250k.canvas.tsx`.

.\birthday-cabin-watch.md
  5:Last live check: **16 Nov 2026, late morning ET**.
  49:Update **Last live check** and this board. Do not quote a week price that was not on a booking calendar that day.

.\intake.md
  5:Last updated: 2026-11-16 (land/house Slack: #propertysearch)
  82:- Region: **all US states except Alaska and Texas**, equal weight (locked 10 Nov 2026). No priority belt. Temperate / ~4–6 inches of snow is a **plus**, not a skip. Out: **Alaska**, **all Texas**.
  94:- Cash cap **~$100k** preferred for vacant; hunt ceiling **~$300k** (Brooks, 10 Nov 2026). Stretch vacant and house+RV can sit under **~$300k**
  95:- Electric: **city/utility electric on the lot** (meter in place). “At the road” is a gap. An RV pedestal is **not** required (locked 10 Nov 2026); 50/30-amp can be added later (~$1.2k–$3k typical). A pedestal is a plus.
  99:- **Active or Contingent** (locked 10 Nov 2026). Drop Sold, Pending, Expired, Withdrawn. **>1 acre**; **no HOA / POA**; CC&Rs with no association are out until the docs clearly allow live-in RV + guest RV + STR; ~30 min of a city or large town (Livingston-size still a soft pass). Holding tank / lagoon = flag. Nationwide search does **not** relax acreage, electric-on-the-lot, septic-in, or status. Place cells must be the **one listing**, not a city/zip index.
  100:- **Map (locked 10 Nov 2026):** every US state **except Alaska and Texas**, searched with **equal weight**. No TN/AR/MO/KY (or NC/GA) priority belt. 0% wage tax is a plus, not a must. Florida and the Northeast are in if the lot locks fit.
  102:Live board: `land-utilities-watch.md`. Analysis: `canvases/land-utilities-100k.canvas.tsx`. Refresh **10 Nov late evening** (pedestal not required): Hilham still Expired. Vacant under-cap: Gainesville MO $55k; Clarkson KY **MLS 1720108** $40k; Silva MO $54.9k; Lee Hollow TN $73k (ROFR). Waverly TN **Sold**. Persimmon Pond AR **Sold**. New stretch: Maryville TN Jama Way $154.9k (meter + septic, no pedestal).
  104:**Slack:** land/house posts go to SaylorFamily `#propertysearch` (`C0CJ447LJG6`), locked 16 Nov 2026. Not `#b2houselistings`. `#carsearch` stays Camry-only.
  106:**Foreclosure / REO / auction:** scan every refresh (locked 10 Nov 2026). Same lot locks. Include bank-owned and HUD/REO if Active or Contingent. Courthouse/pre-foreclosure with no MLS still gets a pass, but septic and electric must be verifiable. **10 Nov first pass:** Alton MO 1640 CR 203 foreclosure ranch $89.5k (5 ac, well, septic). **Brooks has a HUD HomeStore account in Chrome (10 Nov evening).** Do not store login, password, or 2FA. Bidding still needs a HUD-registered broker. HUD filters do not replace septic / electric-on-lot / >1 acre / no-HOA checks.
  108:**House option:** cash **~$300k** (raised 10 Nov from ~$250k) if the lot already has a **site-built** house/cabin **and** city/utility electric on the lot. **RV pedestal is not required.** **No mobile / manufactured homes.** **Basement is a nice-to-have**, not a must. **Vacant land remains a co-equal option.** Combined board: `canvases/house-rv-250k.canvas.tsx`. Evening 10 Nov: Sims AR $79k; Casper WY $240k; Paris TN $209.9k shop. Harriman Pending (out). Valley Head Contingent **stays in results**. Gadsden Way still out (no septic). New stretch vacant: Flippin AR, Waverly TN, Bybee TN, Jamestown TN, Dover Standing Rock.

.\camry-hybrid-xse-watch.md
  5:Last live check: **not run yet**.

.\.cursor\skills\camry-hybrid-xse\SKILL.md
  45:Update **Last live check** and the board in `camry-hybrid-xse-watch.md`. Move sold, pending, and color-wrong cars to **Dropped**. Do not re-post a car already on the board unless the price changed.

.\rv-casita-watch.md
  5:Last live check: **21 Sep 2026, evening (ET)**.
  9:- **Active or Contingent** (locked 10 Nov 2026). Always keep Contingent on the board. Drop Sold, Pending, Expired, Withdrawn, Off-market even if Zillow/HAR/Remax still say Active.
  13:- Electric: **city/utility meter on the lot**. **RV pedestal is not required** (locked 10 Nov 2026). Water can wait. Septic dump/tank still in. 50/30-amp is a plus.
  15:- Map: **all US states except Alaska and Texas**, equal weight (locked 10 Nov 2026). Temperate / ~4–6 in snow is a plus, not a skip. Out: **Alaska**, **all Texas**.
  49:Update this file’s **Last live check**, `intake.md`, `conversation.md`, and `canvases/rv-casita-property-search.canvas.tsx`. Never recommend from memory.
</workspace_result>

### Turn 29 (Function)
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
          is a plus, not a must. Live pull 16 Nov 2026, midday ET.
          Map: all US states except Alaska and Texas, equal weight.
        </Text>
    30|      </Stack>

      <Grid columns={4} gap={12}>
        <Stat value="2" label="Viable shapes: vacant or house" />
        <Stat value="7" label="Vacant under $100k (incl. Contingent)" />
        <Stat value="3" label="House in results (incl. Contingent)" />
        <Stat value="0" label="House Actives with a basement" />
      </Grid>

      <Callout tone="warning" title="$300k spends almost the cash-house pool">
    40|        Taxable + managed is about $327k. A $240k–$300k buy leaves little
        for the 3-year cash house. Vacant under ~$100k does not have that
        problem. Stretch vacant under $300k sits in between.
      </Callout>

      <Stack gap={8}>
        <H2>Viable vacant (no house)</H2>
        <Text>
          Full option going forward. Electric and septic already on the lot.
          Rank is fit under the ~$100k vacant preference, then stretch vacant
    50|          under the ~$300k ceiling. Status re-fetched 10 Nov 2026 late
... 396 lines not shown ...

### Turn 30 (Function)
[tool_response]
... 317 lines not shown ...
        hit.
      </Callout>
   320|
      <Stack gap={8}>
        <H2>Dropped this pull</H2>
        <Table
          headers={["Place", "Looked like", "Why it is out"]}
          rowTone={[
            "danger",
            "danger",
            "danger",
            "danger",
   330|            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
          ]}
          rows={[
            [
   340|              <Link href="https://www.coldwellbanker.com/mo/alton/1640-county-road-203/lid-P00800000HByR4QfFsuAY3EYPlw6f8hVr2bnrrmq">
                1640 CR 203, Alton MO
              </Link>,
              "Foreclosure ranch $89.5k, 5 ac, well + septic",
              "Coldwell Pending 16 Nov 2026. RE/MAX still stale-Active $99k.",
            ],
            [
              <Link href="https://www.teamalandsandy.com/real-estate/tbd-n-highway-80-st-david-az-85630/22610602/195172650">
... 99 lines not shown ...

### Turn 31 (Assistant)
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- offset: 70
- limit: 20
[tool_request: Grep]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- pattern: Live pull|10 Nov
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- old_string: Live board: `land-utilities-watch.md`. Analysis: `canvases/land-utilities-100k.canvas.tsx`. Refresh **10 Nov late evening** (pedestal not required): Hilham still Expired. Vacant under-cap: Gainesville MO $55k; Clarkson KY **MLS 1720108** $40k; Silva MO $54.9k; Lee Hollow TN $73k (ROFR). Waverly TN **Sold**. Persimmon Pond AR **Sold**. New stretch: Maryville TN Jama Way $154.9k (meter + septic, no pedestal).
- new_string: Live board: `land-utilities-watch.md`. Analysis: `canvases/land-utilities-100k.canvas.tsx`. Last live pull **16 Nov midday:** Alton MO **Pending**. Spencer still $119k. Slack `#propertysearch` test: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848380530519. Vacant under-cap still: Gainesville MO $55k; Clarkson KY **MLS 1720108** $40k; Silva MO $54.9k; Lee Hollow TN $73k (ROFR). New stretch from 10 Nov: Maryville TN Jama Way $154.9k (meter + septic, no pedestal).
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- old_string: **10 Nov first pass:** Alton MO 1640 CR 203 foreclosure ranch $89.5k (5 ac, well, septic).
- new_string: **16 Nov:** Alton MO 1640 CR 203 **Pending** (was Active REO $89.5k).
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- old_string: **Slack:** Land/house finds post to SaylorFamily **`#propertysearch`** (`C0CJ447LJG6`), locked 16 Nov 2026. First snapshot posted the same day. `#b2houselistings` is no longer the land-hunt channel.
- new_string: **Slack:** Land/house finds post to SaylorFamily **`#propertysearch`** (`C0CJ447LJG6`), locked 16 Nov 2026. First snapshot: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848118356639. Live-pull test: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848380530519. `#b2houselistings` is no longer the land-hunt channel.

### Turn 32 (Function)
[tool_response]
... 69 lines not shown ...
    70|| 519 Carmichael Rd, Valley Head AL | 21927111 | **Contingent 1 Oct — keep in results** · house + full RV | https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989 |

## Slack

SaylorFamily `#propertysearch` (`C0CJ447LJG6`). Locked 16 Nov 2026. Post finds (and no-new-match lines) here, not `#b2houselistings`. First snapshot: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848118356639
Live-pull test 16 Nov: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848380530519

## Price alerts (Slack `#propertysearch`)

- **706 Topside Dr, Spencer TN 38585** — ping if asking price falls **below $119,000**. Baseline locked **8 Oct 2026**. MLS 243934 / RealTracs 3184193. Also ping Pending, Contingent, Sold, or Expired. Do not ping if it stays Active at $119k. **16 Nov midday: still Active $119k — no ping.**
    80|
## After each refresh

Update this file’s **Last live check**, `intake.md`, `conversation.md`, `canvases/land-utilities-100k.canvas.tsx`, and `canvases/house-rv-250k.canvas.tsx`.

**Dropped this pull must have listing links.** Every Place cell is a clickable primary MLS/broker URL, not plain text. Grouped regions get a representative listing link. Do this on every **refresh**, including new drops that pull.


### Turn 33 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
  25:          Live refresh 10 Nov 2026, late evening ET. Vacant preferred ~$100k. Hunt
  58:            ["Priority belt", "Removed 10 Nov 2026. TN/AR/MO/KY is not first."],
  60:            ["Texas", "Hard no (locked 10 Nov 2026)"],
  94:          Rank is fit, then time-to-close. Nationwide equal-weight pass 10 Nov
  167:              "Clock is the gap. No HOA. Listed 23 Sep. Still Active 10 Nov.",
  298:              Lee Hollow TN $73k: THFRE still Active 10 Nov with the same
</workspace_result>

### Turn 34 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md has been updated.

### Turn 35 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md has been updated.

### Turn 36 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md has been updated.

### Turn 37 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:           Live refresh 10 Nov 2026, late evening ET. Vacant preferred ~$100k. Hunt
- new_string:           Live refresh 16 Nov 2026, midday ET. Vacant preferred ~$100k. Hunt
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- old_string: Evening 10 Nov house: Sims $79k; Casper $240k; Paris shop $209.9k. Harriman Pending (out). Valley Head Contingent **stays in results**. **Foreclosure pass 10 Nov:** Alton MO 1640 CR 203 Active REO ranch $89.5k, 5 ac, well + septic, as-is.
- new_string: House 16 Nov: Sims $79k; Casper $240k; Paris shop $209.9k. Harriman Pending (out). Valley Head Contingent **stays**. Alton MO 1640 CR 203 **Pending 16 Nov** (was Active REO $89.5k).

### Turn 38 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 39 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md has been updated.

### Turn 40 (Assistant)
The `#propertysearch` test ran. The same-day pull is in Slack:

https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848380530519

**Changed this pull:** [1640 CR 203, Alton MO](https://www.coldwellbanker.com/mo/alton/1640-county-road-203/lid-P00800000HByR4QfFsuAY3EYPlw6f8hVr2bnrrmq) is **Pending** on Coldwell (updated this morning). It is off the live house board. RE/MAX still showing it Active at $99k is stale.

**Spencer watch:** [706 Topside](https://www.soldbyfarley.com/property/243934/) is still Active at **$119k**. No ping.

**No new under-cap vacant** that passed the locks (meter on the lot, septic in, >1 acre, no HOA, Active/Contingent). Near-misses this scan: Bolivia NC (0.72 ac), Judsonia AR (0.918 ac), Kingman AZ (power at the street, not on the lot).

Still Active and already on the board: Clarkson KY $40k, Arkansas City KS $50k, Silva $54.9k, Gainesville $55k, Springwater $56.9k (holding tank), Lee Hollow $73k, San Acacia $80k, Sims $79k, Valley Head Contingent $195k.

### Turn 41 (Human)
<timestamp>Tuesday, Nov 17, 2026, 10:18 PM (UTC-5)</timestamp>
<user_query>
Are there any other listings in Tennesee that are closer to major cites with similar parameters to what I am looking for?
</user_query>

### Turn 42 (Assistant)
I’ll check the locked hunt notes, then pull live Tennessee listings near major cities against the same lot rules.
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- limit: 120
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- offset: 95
- limit: 30
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\.cursor\skills\toyota-crown\SKILL.md
- limit: 5
[tool_request: GetDynamicTools]
- namespace: cursor
- toolName: WebSearch

### Turn 43 (Function)
[tool_response]
# Intake

Round numbers. No account numbers, logins, or statements stored here.

Last updated: 2026-11-16 (land/house Slack: #propertysearch)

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
- Region: **all US states except Alaska and Texas**, equal weight (locked 10 Nov 2026). No priority belt. Temperate / ~4–6 inches of snow is a **plus**, not a skip. Out: **Alaska**, **all Texas**.
- Rental: wants **both** (A) guests in casita and/or their own RV **and** (B) rent Brooks’s RV with the casita — treat as **alternate packages**, not concurrent listings, unless the county allows 2–3 rental units

Working hunt: nationwide minus Alaska and Texas. Existing dwelling so the $30k is not a second house. **Active listings only** (no sold/pending/expired). **Live refresh:** re-fetch primary MLS the same day before recommending; watch list in `rv-casita-watch.md`. Analysis: `canvases/rv-casita-property-search.canvas.tsx`.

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
- **Active or Contingent** (locked 10 Nov 2026). Drop Sold, Pending, Expired, Withdrawn. **>1 acre**; **no HOA / POA**; CC&Rs with no association are out until the docs clearly allow live-in RV + guest RV + STR; ~30 min of a city or large town (Livingston-size still a soft pass). Holding tank / lagoon = flag. Nationwide search does **not** relax acreage, electric-on-the-lot, septic-in, or status. Place cells must be the **one listing**, not a city/zip index.
   100|- **Map (locked 10 Nov 2026):** every US state **except Alaska and Texas**, searched with **equal weight**. No TN/AR/MO/KY (or NC/GA) priority belt. 0% wage tax is a plus, not a must. Florida and the Northeast are in if the lot locks fit.

Live board: `land-utilities-watch.md`. Analysis: `canvases/land-utilities-100k.canvas.tsx`. Last live pull **16 Nov midday:** Alton MO **Pending**. Spencer still $119k. Slack `#propertysearch` test: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848380530519. Vacant under-cap still: Gainesville MO $55k; Clarkson KY **MLS 1720108** $40k; Silva MO $54.9k; Lee Hollow TN $73k (ROFR). New stretch from 10 Nov: Maryville TN Jama Way $154.9k (meter + septic, no pedestal).

**Slack:** land/house posts go to SaylorFamily `#propertysearch` (`C0CJ447LJG6`), locked 16 Nov 2026. Not `#b2houselistings`. `#carsearch` stays Camry-only.

**Foreclosure / REO / auction:** scan every refresh (locked 10 Nov 2026). Same lot locks. Include bank-owned and HUD/REO if Active or Contingent. Courthouse/pre-foreclosure with no MLS still gets a pass, but septic and electric must be verifiable. **16 Nov:** Alton MO 1640 CR 203 **Pending** (was Active REO $89.5k). **Brooks has a HUD HomeStore account in Chrome (10 Nov evening).** Do not store login, password, or 2FA. Bidding still needs a HUD-registered broker. HUD filters do not replace septic / electric-on-lot / >1 acre / no-HOA checks.

**House option:** cash **~$300k** (raised 10 Nov from ~$250k) if the lot already has a **site-built** house/cabin **and** city/utility electric on the lot. **RV pedestal is not required.** **No mobile / manufactured homes.** **Basement is a nice-to-have**, not a must. **Vacant land remains a co-equal option.** Combined board: `canvases/house-rv-250k.canvas.tsx`. Evening 10 Nov: Sims AR $79k; Casper WY $240k; Paris TN $209.9k shop. Harriman Pending (out). Valley Head Contingent **stays in results**. Gadsden Way still out (no septic). New stretch vacant: Flippin AR, Waverly TN, Bybee TN, Jamestown TN, Dover Standing Rock.

   110|This is housing + rental offset, not the $152k business. Do not spend emergency $35k or retirement.


### Turn 44 (Function)
[tool_response]
... 94 lines not shown ...
- **40th birthday: 1 Oct 2027** (Friday). Planning a cruise. Cheapest US sailing window is typically **late Sep–mid Nov**; September is usually the lowest fares (Caribbean hurricane-season discount). Oct 1 sits inside that cheap window.
- US **homeports** (embarkation): 25+ ports. Volume is Florida (Canaveral, Miami, Everglades, Tampa, Jacksonville) plus Galveston, New Orleans, Mobile; East Coast NYC metro / Baltimore / Norfolk / Boston; West Coast LA–Long Beach / San Diego / SF / Seattle; Hawaii (Honolulu); Alaska (Seward/Whittier); San Juan, PR. Canvas: `canvases/us-cruise-departure-ports.canvas.tsx`.
- **Galveston Sep 2027:** Filter locked to **7–8 nights**. Birthday-week onboard: **Breeze 25 Sep** (7), **Icon 25 Sep** (8), **MSC 26 Sep** (7). **Liberty 1 Oct** (7) leaves that afternoon. Skip **Liberty 24 Sep** (home 1 Oct AM). Jubilee 8-night Bahamas next is **2 Oct**. Canvas: `canvases/galveston-sep-2027-cruises.canvas.tsx`.
- Food is included on all of those (main dining + buffet); **alcohol is not** except **MSC Yacht Club** (Premium Extra in the fare). Carnival CHEERS! from Galveston starts **day 2**.
- **MSC Yacht Club Seascape 26 Sep 2027** (2 adults, taxes in, agency quote 15 Sep 2026): Interior Suite **~$2,130 pp**; Deluxe balcony **~$3,190 pp**; Grand **~$3,300 pp**. Confirm on mscruisesusa.com. Yacht Club gratuities may still apply (~$23 pp/night).
   100|
## Land hunt (this chat, 21 Sep 2026)

Musts: **Active or Contingent**; foreclosure/REO/auction scanned; vacant OK; **city/utility electric on the lot** (meter in; pedestal **not** required); septic in; **>1 acre**; **no HOA**; ~30 min of a city/large town; zoning for **live-in RV + guest RV + STR dwelling**. Vacant preferred **~$100k**. Hunt ceiling **~$300k** (10 Nov). Water later. **Snow optional. Taxed states in. Alaska out. Texas out. Map: all remaining US states, equal weight — no priority belt** (locked 10 Nov 2026).

**Nationwide equal search locked 10 Nov 2026 evening:** same lot locks, no priority belt. **Do not relax >1 acre, meter-on-lot, septic-in, no HOA, Active/Contingent.** Place cells must be the listing, not a city index (RE/MAX 67005 zip page was a miss). Holding tank = flag. CC&Rs with no HOA = out until docs prove RV+STR (**St. David AZ dropped**). Clock: Livingston-size still a soft pass. San Acacia NM $80k stays. Arkansas City KS stays only via the **2.62-ac listing page**, flagged flood + industrial. Springwater NY $56.9k stays flagged holding tank. Golden Valley AZ Sold 6 Nov. Stone Lake WI Off Market.

Live pull **16 Nov 2026 midday:** Alton MO 1640 CR 203 **Pending** (CB). Spencer still $119k. Posted to `#propertysearch`. https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848380530519

Live pull **10 Nov 2026 late evening** (pedestal not required; city electric on lot): Hilham still Expired. Vacant preferred-cap: Gainesville MO $55k; Clarkson KY 1720108 $40k; Silva MO $54.9k; Lee Hollow $73k ROFR. Stretch: Spencer $119k; Flippin $119.9k; Bybee $145k; **Maryville Jama Way $154.9k** (new under no-pedestal lock); Jamestown $179k; Bullen Gap $189.9k; Dover Standing Rock $235k. **Waverly Richland Harbor Sold ~30 Oct.** Spencer still $119k — no Slack ping. Gadsden still out (no septic). Canvas: `canvases/land-utilities-100k.canvas.tsx`. Watch: `land-utilities-watch.md`. Dropped rows stay linked.
   110|
**Two viable shapes:** (1) vacant land, no house, city electric + septic in, **~$100k** preferred, stretch to **~$300k**; (2) site-built house/cabin + city electric, **~$300k**. RV pedestal is a plus, not a must. No mobiles. Basement plus. House 16 Nov: Sims $79k; Casper $240k; Paris shop $209.9k. Harriman Pending (out). Valley Head Contingent **stays**. Alton MO 1640 CR 203 **Pending 16 Nov** (was Active REO $89.5k). Canvas: `canvases/house-rv-250k.canvas.tsx`.

**HUD HomeStore:** Brooks logged in on Chrome 10 Nov evening. Inventory is **public without login** (`searchresult?citystate=`). Login is only Save Search / email alerts / bidding (broker). Daily Slack job can hit public HUD **without Brooks**. Cannot store his password or keep his Chrome session in the cloud. First live pass: TN 14 SFH (Bartlett sample 0.29 ac + HOA); MO 30 SFH (cheapest $18k St. Louis city). HUD filters have no vacant land, min acres, or septic. Same lot locks still apply on each detail page.

**Slack:** Land/house finds post to SaylorFamily **`#propertysearch`** (`C0CJ447LJG6`), locked 16 Nov 2026. First snapshot: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848118356639. Live-pull test: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848380530519. `#b2houselistings` is no longer the land-hunt channel. 13 Oct 2026 v2 test and 7 Nov v3 draft were `#b2houselistings` — retarget daily automation to `#propertysearch` when that draft is saved. Spencer watch still $119k.

## Property search (21 Sep 2026)

Brooks asked for US land: 1+ acre, sewer / 50-amp / water RV hookups, existing casita or building, 30 minutes of a large town, then build a tiny house as home base and rent the RV with the casita.
   120|
Honest rank vs the income plan: **housing with a rental offset, not the $152k business.** One casita + one RV site is roughly **$10k–$25k net**. A licensed 20-site park can be a 2028 purchase; those listed this week at **$1M–$8M**.

Market: no live listing hit every requirement. Closest shapes were Texas — Dayton tiny + 3 RV pads ~$162k (may have sold), Breckenridge lake tiny + RV $229k (fails the 30-minute city clock), Bandera 3x 50-amp creek lot $400k (no casita, floodplain). “Sewer” on 1+ acre is almost always **septic**. Three occupied units (tiny house + casita + RV stay) often triggers **county RV-park rules**. Cleaner legal shape: owner lives on site; guests book **casita + pad as one stay**.

... 69 lines not shown ...

### Turn 45 (Function)
[tool_response]
---
name: toyota-crown
description: >-
  Searches the live web for a Toyota Crown sedan that can be shipped to
  Wallace, North Carolina, and posts new or price-changed matches to Slack
... 46 lines not shown ...

### Turn 46 (Function)
[tool_response]
{"tool":"WebSearch","description":"Search web for real-time info on any topic; use for up-to-date facts not in training data, like current events or tech updates. Results include snippets and URLs.","inputSchema":{"type":"object","properties":{"search_term":{"type":"string","description":"The search term to look up on the web. Be specific and include relevant keywords for better results. For technical queries, include version numbers or dates if relevant."},"explanation":{"type":"string","description":"One sentence explanation as to why this tool is being used, and how it contributes to the goal."}},"required":["search_term"]}}

### Turn 47 (Assistant)
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- limit: 80
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"search_term":"Tennessee land for sale 1+ acre septic electric under $300000 Active 2026","explanation":"Find current TN vacant lots with septic and electric under the hunt ceiling."}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"search_term":"land for sale near Nashville Tennessee septic tank electric acreage under 300000","explanation":"Hunt lots closer to Nashville than Spencer/Jamestown."}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"search_term":"Knoxville Maryville Alcoa land for sale septic electric 1 acre under 300000","explanation":"Hunt lots near Knoxville metro besides Jama Way."}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"search_term":"Chattanooga Cleveland TN land for sale septic electric 2 acres under 300000","explanation":"Hunt lots near Chattanooga metro."}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"search_term":"site:thfre.com septic land Tennessee acreage Active","explanation":"Primary TN broker THFRE often lists septic-in rural lots."}

### Turn 48 (Function)
[tool_response]
# Land with power + septic (~$100k)

Chat: land hunt (this thread). Refresh on demand: say **refresh**. Do not quote a prior session’s status without re-fetching primary MLS the same day.

Last live check: **16 Nov 2026, midday ET**. Hunt ceiling **~$300k**. Vacant preferred **~$100k**. RV pedestal not required. Slack test posted to `#propertysearch`.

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
| 1330 River Rd, Clarkson KY (1.33 ac septic-in) | Metro Search 1720108 | Under | Active $40k (16 Nov; bluegrassteam 404) | https://www.remax.com/ky/clarkson/home-details/1330-river-rd-clarkson-ky-42726/6962879031275081773/M00000290/1720108 |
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
| 1640 County Road 203, Alton MO | SMRMLS 60325363 | **Pending 16 Nov** · CB $89.5k foreclosure ranch — *out* | https://www.coldwellbanker.com/mo/alton/1640-county-road-203/lid-P00800000HByR4QfFsuAY3EYPlw6f8hVr2bnrrmq |
| 16471 Hwy 20, Casper WY | 20263876 | Active $240k · 1-bed + multi-RV (CB 5 Nov) | https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/ |
| 8907 Hwy 218 Byp, Paris TN | 136895 | Active $209.9k · shop + 50-amp RV + septic tank (not a house) | https://www.thfre.com/property/136895/ |
| 592 Morgan Co Hwy, Harriman TN | 1353824 | **Pending 3 Nov** $160k · shop-bath + dual 50-amp | https://www.innovatelistings.com/property/tnknox-20260824190342080801000000/ |
    70|| 519 Carmichael Rd, Valley Head AL | 21927111 | **Contingent 1 Oct — keep in results** · house + full RV | https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989 |

## Slack

SaylorFamily `#propertysearch` (`C0CJ447LJG6`). Locked 16 Nov 2026. Post finds (and no-new-match lines) here, not `#b2houselistings`. First snapshot: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848118356639
Live-pull test 16 Nov: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848380530519

## Price alerts (Slack `#propertysearch`)

- **706 Topside Dr, Spencer TN 38585** — ping if asking price falls **below $119,000**. Baseline locked **8 Oct 2026**. MLS 243934 / RealTracs 3184193. Also ping Pending, Contingent, Sold, or Expired. Do not ping if it stays Active at $119k. **16 Nov midday: still Active $119k — no ping.**
    80|
... 6 lines not shown ...

### Turn 49 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [2405 Deep Spring Lane, Sevierville, 37862](https://www.tnsmokymtnrealty.com/property/312103/)
2. [1020 Rhodes Rd, Bybee, TN 37713 - MLS# 1331237 - Coldwell Banker](https://www.coldwellbanker.com/tn/bybee/1020-rhodes-rd/lid-P00800000H3xbksxZa9NMB43PXwdUKl6HKeQRfs7)
3. [2523 Baptist Church Rd, Culleoka, 38451](https://www.thfre.com/property/3304285/)
4. [1675 Indian Creek Rd, Whitleyville, TN 38588 — USDA Eligible](https://usdaproperties.com/property/tn/38588/9259879379/)
5. [367 Humbard Rd SE, Cleveland, TN 37323 — USDA Eligible](https://usdaproperties.com/property/tn/37323/9017454917/)

Synthesis:
Best matches: 2405 Deep Spring Ln, Sevierville—5.18 acres, electric, well and septic, $172,500 [1]. 1020 Rhodes Rd, Bybee—5.39 acres, well, septic and 50-amp power, $145,000 [2]. 2523 Baptist Church Rd, Culleoka—7.56 acres with electric, water and septic, $274,000 [3]. 1675 Indian Creek Rd, Whitleyville—2 acres with electric, water and septic tank, $69,000 [4]. 367 Humbard Rd SE, Cleveland—2.31 acres with septic tank and electricity available, $89,900 [5].

Highlights:
<result id="1">
<title>2405 Deep Spring Lane, Sevierville, 37862</title>
<url>https://www.tnsmokymtnrealty.com/property/312103/</url>
<content>2405 Deep Spring Lane, Sevierville, 37862

# 2405 Deep Spring Lane, Sevierville, TN 37862

: $172,500

 

List Price

$172,500

Price Change

▼ $16,500 1785277112

MLS#

312103

Status

ACTIVE

Type

Land

City

Sevierville

County

Sevier

Lot Size

225,640

 (865) 280-2569 

### Property Description

UTILITIES AND DRIVEWAY ALREADY IN PLACE! Tucked away in a peaceful, private setting, this beautiful 5.18-acre property offers the perfect opportunity to build your dream mountain retreat, short term rental cabin, or forever home. The property features the existing foundation of a former, 4 bedroom, 3 bath cabin that was lost to fire in 2014, along with valuable improvements already in place including electric, well, septic system, and a wide paved driveway with ample parking. Enjoy beautiful views and the tranquility of nature while still having the convenience of established infrastructure. Whether you're looking to rebuild or create something entirely new, this rare property provides a head start in an exceptional setting. Located in the Homestead in Wears Valley, which offers wide paved roads, underground utilities, 300+acres of greenspace, picnic areas and pavilions. Just minutes away is the Honeysuckle Meadows swimming pool and deli, as well as a private catch & release fishing pond, offering both annual & day passes.

 

(865) 280-2569 (//(865) 280-2569)

### Additional Information

Acres

5.18

Community Amenities

Other, Picnic Area

Subdivision

Homestead In Wears Valley

View

Mountain(s)

Zoning

R 1

Hoa Freq

Annually

Water

Well

Sewer

Septic Tank

Agent: Kristi Street | 

Office: Keller Williams Smoky Mountain |</content>
</result>

<result id="2">
<title>1020 Rhodes Rd, Bybee, TN 37713 - MLS# 1331237 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/tn/bybee/1020-rhodes-rd/lid-P00800000H3xbksxZa9NMB43PXwdUKl6HKeQRfs7</url>
<content>1020 Rhodes Rd, Bybee, TN 37713 - MLS# 1331237 - Coldwell Banker

 Local Realty Service Provided By: Coldwell Banker Bisceglia Realty and Auction Co.

See 12 photos

1020 Rhodes Rd, 

Bybee, TN 37713

# $145,000

Bed

Bath

Sq Ft

# 5.39

Acres (Lot)

# Land

Active

Listed by

Barbara Sell

Twin Lakes Realty & Auction

865-397-3540

Last updated:

November 16, 2026, 03:42 PM

MLS#

1331237

Source:

TN KAAR

# About This Land

1020 Rhodes Rd

5.39 unrestricted acres. Ideal spot to get away from the hustle & bustle - to enjoy the country air and laid-back lifestyle! This property will take your RV, camper, singlewide or tiny house! Close to several cities and attractions and interstates. Land improvements include well, septic, water softener system, 50 amp power and storage building. Flat areas are located at the base of the property and at the upper portion of the property. Land only with improvements is being sold at 145,000. Seller is offering the sale of a 42.5 ft 2023 Coachman Chapparal RV with a retail value of $85,000 to be sold with the land at a discount price of 215,000 for both land and RV. Privacy abounds with this property but still close to Newport and Morristown and I-81. Great recreational property!

# Land Facts

Description/Design:

Land

Lot Size (Acres)

5.39

MLS #:

Last Updated:

November 16, 2026, 03:42 PM

Added:

8 month(s) ago

# Finances & Disclosures

Finances

Price:

$145,000

Source: TN KAAR</content>
</result>

<result id="3">
<title>2523 Baptist Church Rd, Culleoka, 38451</title>
<url>https://www.thfre.com/property/3304285/</url>
<content>2523 Baptist Church Rd, Culleoka, 38451

# 2523 Baptist Church Rd, Culleoka, TN 38451

: $274,000

 

List Price

$274,000

Status

ACTIVE

Days on Market

103

MLS#

3304285

Subtype

Land

Lot Size

329,313

Acres

7.56

Subdivision

Rural

 (731) 407-4107 

### Property Description

Two septic sites ready to build. Discover your own little slice of heaven in Culleoka! This 7.56-acre property offers the perfect balance of beauty and convenience, with electric, water, and septic already in place-making it truly ready to build. Whether you're dreaming of your forever home, a weekend retreat, or a peaceful escape surrounded by Tennessee countryside, this land has endless potential. With open space, natural charm, and stunning views, it's a rare opportunity to create your dream lifestyle on acreage that's already prepared tor you.</content>
</result>

<result id="4">
<title>1675 Indian Creek Rd, Whitleyville, TN 38588 — USDA Eligible</title>
<url>https://usdaproperties.com/property/tn/38588/9259879379/</url>
<content>1675 Indian Creek Rd, Whitleyville, TN 38588 — USDA Eligible

# 1675 Indian Creek Rd

Whitleyville, TN 38588

 

$69,000

1675 Indian Creek Rd, Whitleyville, TN

✓ USDA Eligible$0 down payment may be available

📅 Listed 2026-04-06

## Why USDA?

- $0 down payment
- Competitive interest rates
- Low & no-PMI programs
- Flexible credit options

## About This Property

Partially cleared 2 acre tract already set up with electric, water, and septic tank ready for you to plant roots on! No restrictions on this property located in a rural setting with an abundance of wildlife to enjoy and just minutes from Cordell Hull Lake near Cumberland River, Salt Lick and Defeated Campground!

## Price analysis

Asking price$69,000 ▲ $1,000 1.5% above the average estimate Avg. estimated value$68,000

| Source | Estimate | Range | As of |
| --- | --- | --- | --- |
| Collateral Analytics | $68,000 | $55,100–$80,900 | 2026-05-15 |

Automated value estimates from third-party providers — not appraisals, and often less reliable for rural homes with few comparable sales. For informational purposes only.

## Property Details

Type
: Land
Lot size
: 2.00 acre lot
ZIP code
: 38588

Features

### Land Info

- Lot Description: Cleared, Wooded
- Lot Size Acres: 2.0
- Lot Size Source: Survey
- Topography: Cleared, Wooded
- Lot Size Square Feet: 87120

### Exterior and Lot Features

- Road Frontage Type: County Road
- Road Surface Type: Asphalt

### Homeowners Association

- Association: No
- Calculated Total Monthly Association Fees: 0

### Other Property Info

- Source Listing Status: Active
- County: Jackson County, TN
- Directions: From Nashville, take I40 E to exit 258, Left traveling on TN-53, Right onto Pleasant Shade Hwy, Right onto Defeated Creek Hwy, Travel on TN-85 then turn Left onto Indian Creek Rd.
- Source Property Type: Land
- Inclusions: Land Only
- Parcel Number: 037 02501 000
- Zoning: Res

### Utilities

- Sewer: Septic Tank
- Water Available
- Water Source: Public

...

Price history 1 event

| Date | Event | Price |
| --- | --- | --- |
| 2026-04-06 | Listed | $69,000 |</content>
</result>

<result id="5">
<title>367 Humbard Rd SE, Cleveland, TN 37323 — USDA Eligible</title>
<url>https://usdaproperties.com/property/tn/37323/9017454917/</url>
<content>367 Humbard Rd SE, Cleveland, TN 37323 — USDA Eligible

# 367 Humbard Rd SE

Cleveland, TN 37323

 

$89,900

367 Humbard Rd SE, Cleveland, TN

✓ USDA Eligible$0 down payment may be available

📅 Listed 2026-10-10

- $0 down payment
- Competitive interest rates
- Low & no-PMI programs
- Flexible credit options

## About This Property

Beautiful 2.31-Acre Unrestricted Property with Storage Buildings! Come discover the possibilities with this beautiful, cleared 2.31-acre parcel of unrestricted land! Whether you're dreaming of building your forever home, creating a peaceful country getaway, or enjoying a place to park your RV while planning your next move, this property offers a wonderful place to start. Two like-new 10x20 storage buildings are already in place, along with a long gravel driveway constructed with #4 rock and topped with crush-and-run gravel. The seller has a Soil absorption map and installed a 1,000-gallon septic tank completed in 2025 for a one bedroom since they didn't have building plans in place. A substantial 30x35 gravel pad is also in place for your RV or camper. The seller will even leave a pile of campfire wood for the new owner to enjoy! Surrounded by a beautiful partially wooded tree line, this property offers a peaceful, private setting with room to make your vision a reality. Spectrum, Electricity and public water are available at the road. The seller previously used a solar setup to power their camper. Location has a convenient commute between Cleveland, Georgia, Chattanooga and Ocoee Tennessee for all of your white water rafting adventures. If you've been looking for a beautiful piece of unrestricted land with several improvements already in place, come explore the possibilities and imagine your own country retreat! Buyer to verify acreage, utilities, restrictions, septic requirements, and all information deemed important. New Buyer may want to look into seeing if the 1,000 gal septic might be able to be re-permitted for a 3 bedroom home. Please be advised that security surveillance may be in opperation on this property.

## Property Details

Type
: Land
Lot size
: 2.31 acre lot
ZIP code
: 37323

Features

### Land Info

- Lot Description: Cleared, Level, Private, Views, Wooded
- Lot Size Acres: 2.31
- Lot Size Source: Assessor
- Topography: Cleared, Level, Private, Views, Wooded
- Lot Size Square Feet: 100624

...

### Homeowners Association

- Association: No
- Calculated Total Monthly Association Fees: 0

### Other Property Info

- Annual Tax Amount: 134
- Source Listing Status: Active
- County: Bradley County, TN
- Current Use: Residential
- Directions: Coming from 25th Street NE, Go 3.7 miles & take the Spring Place Rd Exit then take a Left onto Spring Place Rd. In 5.3 miles, turn right onto Keith Valley Rd for 4.2 miles then turn right onto Mt Bethel Rd. In 0.3 of a mile, turn left onto Humbard Rd. Property is on the left.
- Source Property Type: Land
- Inclusions: Land and Buildings
- Source Neighborhood: John E Hall Prop
- Parcel Number: 099 02404 000
- Subdivision: John E Hall Prop
- Zoning: FAR

### Utilities

- Sewer: Septic Tank

### Building and Construction

- Property Attached: No

...

Price history 1 event

| Date | Event | Price |
| --- | --- | --- |
| 2026-10-10 | Listed | $89,900 |</content>
</result>
---


### Turn 50 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Under $190K Near Nashville: 8-Acre Creekside Meadow with 100-Ft Rock Cliff & Approved Septic - Pagaly](https://pagaly.com/under-190k-near-nashville-8-acre-creekside-meadow-with-100-ft-rock-cliff-approved-septic/)
2. [1 Old County House Rd White Bluff TN - MLS #3314275](https://www.nashvillesmls.com/listing/3314275-1-old-county-house-rd-white-bluff-tn-37187/)
3. [2917 Old Mcminnville Hwy, Woodbury, TN 37190 - MLS# 3246556 - Coldwell Banker](https://www.coldwellbanker.com/tn/woodbury/2917-old-mcminnville-hwy/lid-P00800000HCtXLrM0ijaeX4VDIsGNOT8JLM67qtw)
4. [0 Indian Creek Rd, Huntland, TN 37345 - MLS# 3079817 - Coldwell Banker](https://www.coldwellbanker.com/tn/huntland/indian-creek-rd/lid-P00800000H4cWZ4uV81IfLDCfxGLqPyBbACyn9sZ)
5. [160 Osteen Ln, Chapel Hill, TN 37034 — USDA Eligible](https://usdaproperties.com/property/tn/37034/8015742056/)

Synthesis:
Best matches: 100 Henley Rd, Ashland City—8.04 level acres, approved 3-bedroom septic, electric and public water at the road, $188,000 [1]. 1 Old County House Rd, White Bluff—5 acres, approved 3-bedroom septic and electric at the road, $169,900 [2]. 2917 Old McMinnville Hwy, Woodbury—5.02 acres with county water, electric, and a 3-bedroom septic permit, $132,500 [3]. 0 Indian Creek Rd, Huntland—5 acres, electric/water at road and approved septic site, $70,000 [4].

Highlights:
<result id="1">
<title>Under $190K Near Nashville: 8-Acre Creekside Meadow with 100-Ft Rock Cliff & Approved Septic - Pagaly</title>
<url>https://pagaly.com/under-190k-near-nashville-8-acre-creekside-meadow-with-100-ft-rock-cliff-approved-septic/</url>
<content>Under $190K Near Nashville: 8-Acre Creekside Meadow with 100-Ft Rock Cliff & Approved Septic - Pagaly

# Under $190K Near Nashville: 8-Acre Creekside Meadow with 100-Ft Rock Cliff & Approved Septic

Posted in Tennessee

Finding level, build-ready acreage in Cheatham County that combines pristine live surface water, diverse native flora, installed septic approvals, and quick access to Downtown Nashville under $200,000 is an extraordinary rarity in Middle Tennessee’s competitive real estate landscape. Positioned along 100 Henley Rd, Ashland City, TN 37015 (APN: 053 10000 000), this 8.04-acre level creekside parcel enters the market at an attractive, recently reduced price of $188,000 (reflecting a $50,000 price cut). Valued at approximately $23,383 per acre, this acquisition presents strong financial alignment against its current tax-assessed value of $176,100, offering immediate value for custom home builders, homesteaders, and outdoor enthusiasts.

...

Crucially, the property eliminates standard rural land development delays. It comes fully equipped with a recently approved 3-bedroom septic permit, with public water and electric service available directly at the asphalt-paved road frontage. Featuring level terrain—a rare geographical asset in hilly Cheatham County—and a dedicated building site situated outside the designated floodplain, this 8.04-acre tract provides a turn-key foundation for a custom residence, eco-retreat, or private estate.

...

- Property Address: 100 Henley Rd, Ashland City, TN 37015
- Assessor’s Parcel Number (APN): 053 10000 000
- Subdivision: Big Marrowbone Creek Subdivision N-R
- County & Region: Cheatham County | Region: Ashland City / Middle Tennessee
- Current Asking Price: $188,000 (Following a $50,000 Price Reduction)
- Tax Assessed Value: $176,100
- Annual Property Taxes: $850 / year (Exceptionally low annual holding costs)
- Total Acreage Footprint: 8.04 Acres
- Price Per Acre Valuation: ~$23,383 / acre
- Topography Profile: Predominantly Level Meadow & Creekside Woodland
- Water Features: Direct Frontage on Big Marrowbone Creek & Natural Rockwall Springs
- Zoning Classification: E-1 (Estate Residential District)
- Septic Status: Approved for a 3-Bedroom Septic System
- Utilities: Public Water & Electricity Available at the Road Frontage
- Road Surface Type: Asphalt Paved Road (Henley Rd)
- HOA / POA Dues: $0 / Month (No Homeowners Association oversight)
- Date Listed on Market: March 30, 2026
- Target Land Uses: Custom Single-Family Homestead, Riparian Nature Sanctuary, Organic Hobby Farm, or Creekside Cabin Retreat

...

#### 2. On-Site Utilities & Road Frontage

- Public Water & Grid Power: Public water service and grid electricity are located directly along Henley Road. Buyers can easily extend service lines to their selected building envelope without needing costly main-line utility extensions.
- Asphalt Road Access: Fronting a well-maintained asphalt town road ensures effortless year-round vehicular access without the maintenance demands of private gravel easements.

...

Positioned in rural Cheatham County, 100 Henley Rd combines quiet countryside

...

- Ashland City Center (~10 Minutes): Quick access to local government offices, grocery stores, pharmacies, restaurants, and boat launches along the Cumberland River.
- Marrowbone Lake (~5-10 Minutes): A scenic 60-acre TWRA spring-fed lake ideal for kayak launches, canoe fishing, and quiet water recreation.
- Pleasant View, TN (~15 Minutes North): Convenient access to Interstate 24, medical clinics, and expanded commercial shopping corridors.
- Downtown Nashville (~25–30 Minutes Southeast): Fast commuter route to Tennessee’s primary economic, healthcare, music, and international airport hub via TN-12 or I-24.

...

Combining 8.04 acres of level topography, an approved 3-bedroom septic permit, direct public utility availability, and extensive frontage on Big Marrowbone Creek for $188,000, it stands out as an exceptional opportunity for cus</content>
</result>

<result id="2">
<title>1 Old County House Rd White Bluff TN - MLS #3314275</title>
<url>https://www.nashvillesmls.com/listing/3314275-1-old-county-house-rd-white-bluff-tn-37187/</url>
<content># 1 Old County House Rd White Bluff TN - MLS #3314275

(615) 301-1650: MLS #3314275 Official listing information! None neighborhood - 1 Old County House Rd located in White Bluff TN 37187, priced at $169900, with 0 bedrooms.

...

# 1 Old County House Rd, White Bluff TN 37187 

## $169,900 

## Status: For Sale 

### Listing Information

Land for sale in White Bluff, TN at 1 Old County House Rd. This land is priced at $33,980/acre.

 

## $169,900 

## Status: For Sale 

### Listing Information

## Description of 1 Old County House Rd, White Bluff

Bring your builder! Discover five beautiful acres with nearly 300 feet of road frontage, offering the perfect combination of peaceful country living and convenient access to nearby amenities. The property has already been approved for a 3-bedroom septic system, with the possibility of a 4-bedroom system subject to further approval. Electricity, water, natural gas, and Ignite Broadband fiber high-speed internet are available at the road. Previously part of a larger neighboring property, this parcel has now been surveyed and divided to create a wonderful opportunity for a future homesite. The seller has recently removed the underbrush and smaller trees, making the property much easier to walk and helping buyers visualize the ideal placement for a home, driveway, garden, or outdoor living area. The gently sloping, partially wooded landscape provides privacy, natural beauty, and plenty of room to enjoy the outdoors. Imagine relaxing on your future porch, watching deer, wild turkeys, and other local wildlife wander through the surrounding countryside. Enjoy the quiet, spacious lifestyle of rural Tennessee while remaining approximately 30 miles from Nashville and close to White Bluff and Dickson. Outdoor enthusiasts will appreciate the proximity to Montgomery Bell State Park, offering lakes, hiking, fishing, boating, swimming, camping, mountain biking, and golf. Property boundaries are clearly staked. An appointment is required before walking the property. Check out the property website: https://bracketsmedia.hd.pics/Old-County-House-Rd/idx

...

### Essential Information

- MLS® # 3314275
- Price$169,900
- Bathrooms 0.00
- Acres 5.00
- Type Land
- Status For Sale

### Financials

- Price$169,900
- Gas Paid By N
- Electric Paid By N
- Zoning A1

...

- Subdivision None
- City White Bluff
- County Dickson County, TN
- State TN
- Zip Code 37187</content>
</result>

<result id="3">
<title>2917 Old Mcminnville Hwy, Woodbury, TN 37190 - MLS# 3246556 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/tn/woodbury/2917-old-mcminnville-hwy/lid-P00800000HCtXLrM0ijaeX4VDIsGNOT8JLM67qtw</url>
<content>2917 Old Mcminnville Hwy, Woodbury, TN 37190 - MLS# 3246556 - Coldwell Banker

See 6 photos

2917 Old Mcminnville Hwy, 

Woodbury, TN 37190

# $132,500

Bed

Bath

# -

Sq Ft

# 5.02

Acres (Lot)

# Land

Active

Listed by

John Johnny Cothran

Steve Cothran Realty, LLC.

615-614-1599

Last updated:

September 30, 2026, 03:21 PM

MLS#

Source:

NASHVILLE

# About This Land

2917 Old Mcminnville Hwy

Nice 5 acre tract of land with county water, electric and a 3 Bedroom Septic Permit. Mobile Homes and Barndominiums are welcome or you can bring your own builder. Close to Woodbury, McMinnville and Murfreesboro.

# Land Facts

Description/Design:

Land

Lot Size (Acres)

5.02

MLS #:

Last Updated:

September 30, 2026, 03:21 PM

Added:

3 month(s) ago

Price:

$132,500</content>
</result>

<result id="4">
<title>0 Indian Creek Rd, Huntland, TN 37345 - MLS# 3079817 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/tn/huntland/indian-creek-rd/lid-P00800000H4cWZ4uV81IfLDCfxGLqPyBbACyn9sZ</url>
<content>0 Indian Creek Rd, Huntland, TN 37345 - MLS# 3079817 - Coldwell Banker

 Local Realty Service Provided By: Coldwell Banker Pryor Realty, Inc.

See 4 photos

0 Indian Creek Rd, 

Huntland, TN 37345

# $70,000

Bed

Bath

# -

Sq Ft

# 5.00

Acres (Lot)

# Land

Active

Listed by

Murray Mcalister

Woodruff Realty & Auction

931-684-5050

Last updated:

October 21, 2026, 02:34 PM

MLS#

Source:

NASHVILLE

# About This Land

0 Indian Creek Rd

Water and Eletric are at the road! Property is accessed through an easement from Indian Creek Rd. Approved building site on the property. Septic site approved and ready to be built on.

# Land Facts

Description/Design:

Land

Lot Size (Acres)

5.00

MLS #:

Last Updated:

October 21, 2026, 02:34 PM

Added:

9 month(s) ago

Price:

$70,000</content>
</result>

<result id="5">
<title>160 Osteen Ln, Chapel Hill, TN 37034 — USDA Eligible</title>
<url>https://usdaproperties.com/property/tn/37034/8015742056/</url>
<content>160 Osteen Ln, Chapel Hill, TN 37034 — USDA Eligible

# 160 Osteen Ln

Chapel Hill, TN 37034

 

$240,000

160 Osteen Ln, Chapel Hill, TN

✓ USDA Eligible$0 down payment may be available

📅 Listed 2026-01-09

...

## About This Property

Build-Ready with Water, Electric & Septic Permit Already in Place.Rare opportunity to own 15.47 unrestricted acres in desirable Chapel Hill, featuring two adjoining parcels - 160 Osteen Lane and 0 Carlton Road - that can be purchased together for $339,000. Located outside city limits, this versatile property offers endless possibilities for building, recreation, farming, or investment. The property is build-ready with water and electricity available, plus an approved 2-bedroom septic site on the 11 acre tract, making it easy to start your plans right away. Beautiful open and lightly wooded areas provide privacy and room for a custom home, shop, barn, or equipment storage. By adjoining both tracts you have potential for Greenbelt. Unrestricted land with plenty of flexibility - bring your builder, animals, toys, and floor plans! Enjoy a peaceful country setting while still being conveniently located near town amenities. No HOA. Septic Permit is attached. Conveniently located approximately 30 minutes to Murfreesboro and 40 minutes to Franklin. Can be purchased separately. See MLS #3221108 and 3190266 for separate listings. A must-see property with incredible potential! Thank you for showing!

...

Type
: Land
Lot size
: 11.03 acre lot
Annual tax
: $218
ZIP code
: 37034

...

- Lot Description: Level
- Lot Size Acres: 15.47
- Lot Size Source: Assessor
- Topography: Level
- Lot Size Square Feet: 673873

...

### Utilities

- Water Available
- Water Source: Public

...

| Date | Event | Price |
| --- | --- | --- |
| 2026-05-26 | Listed | $339,000 |

...

| 2026-04-02 | Listing removed | $0 |

...

| 2025-10-31 | Sold | $0 |</content>
</result>
---


### Turn 51 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [4732 Brown Gap Rd, Knoxville, TN 37918 | MLS #1336144](https://www.compass.com/homedetails/4732-Brown-Gap-Rd-Knoxville-TN-37918/TOOFD_pid/)
2. [Homes for Sale in Maryville, TN under $200K in Maryville, TN - Homes.com](https://www.homes.com/maryville-tn/under-200k/)
3. [Gregory Lane, Maynardville, TN 37807 - MLS# 1341536 - Coldwell Banker](https://www.coldwellbanker.com/tn/maynardville/gregory-lane/lid-P00800000HBEosIPPF4MWehteNHCBjjbpc14k44o)
4. [Lot 2R-1 Walker Rd, Maryville, TN 37801 | MLS# 1356882 | Redfin](https://www.redfin.com/TN/Maryville/Lot-2R-1-Walker-Rd-37801/home/205703050)
5. [Mel Hall Rd, Maryville, TN 37803 | MLS# 1332720 | Redfin](https://www.redfin.com/TN/Maryville/Mel-Hall-Rd-37803/home/87166116)

Synthesis:
Best match: 4732 Brown Gap Rd, Knoxville—1.37 acres for $127,500, with electricity and water at the site and an approved septic permit for a 3–4 bedroom home [1]. In Maryville, 4705 Emert Williams Rd is 5.47 acres for $125,000 with approved three-bedroom septic [2]. For a true one-acre option, Gregory Lane in Maynardville is 1.03 acres for $35,000 with electric and city-water access, though septic approval is not stated [3].

Highlights:
<result id="1">
<title>4732 Brown Gap Rd, Knoxville, TN 37918 | MLS #1336144</title>
<url>https://www.compass.com/homedetails/4732-Brown-Gap-Rd-Knoxville-TN-37918/TOOFD_pid/</url>
<content>4732 Brown Gap Rd, Knoxville, TN 37918 | MLS #1336144

7 Photos 1/7

Active

$127,500

59,677 Lot Size 1.37 Acres

# 4732 Brown Gap Rd, Knoxville, TN 37918

Est: $688/mo Get pre-approved

View listing location on map

home_work Land Property Type

resize 1.37 acres Lot Size

## Description

Build-ready 1.3 acre lot with issued permits in halls! Rare opportunity to own a 1.37-acre lot in the highly desirable Halls area of Knoxville--where the hard work has already been done for you. This property stands out with a building permit already issued and a septic permit approved for a 3-4 bedroom home, saving valuable time and reducing upfront uncertainty. Water and electricity are available at the home site, making it easy to move forward with construction right away. Whether you're planning... Build-ready 1.3 acre lot with issued permits in halls! Rare opportunity to own a 1.37-acre lot in the highly desirable Halls area of Knoxville--where the hard work has already been done for you. This property stands out with a building permit already issued and a septic permit approved for a 3-4 bedroom home, saving valuable time and reducing upfront uncertainty. Water and electricity are available at the home site, making it easy to move forward with construction right away. Whether you're planning a custom build, modular, or manufactured home, this lot offers flexibility, privacy, and strong future value in a growing area. If you're looking for land that's truly ready for the next step, this is a must-see opportunity. Buyer to verify all information.

...

Utilities

- Utilities: Cable TV
- Improvements Utilities on Site: True

- Utilities Available Cable TV: True
- Utilities Available Electricity: True
- Utilities Available Telephone: True
- Utilities Available Water: True

...

Nearby schools include ... ft.</content>
</result>

<result id="2">
<title>Homes for Sale in Maryville, TN under $200K in Maryville, TN - Homes.com</title>
<url>https://www.homes.com/maryville-tn/under-200k/</url>
<content># Maryville, TN Homes for Sale under $200,000

...

/ 10

 $84,900 

 $15K PRICE DROP 

- Land
- 16.21 Acres
- $5,238 per Acre

0 Chilhowee Tr Unit 1272677, Maryville, TN 37803

Located in the Chilhowee Mountain gated community of Look Rock Estates & only 20 minutes from downtown Maryville; this 16.2 acre tract yields views looking north across the TN Valley with the Cumberland Mountains in the distance. Completed infrastructure that includes electric/telephone, paved roads, & gated entrance to the community. No time frame to build, choose your own builder. This is the

...

4705 Emert Williams Rd, Maryville, TN 37803

Build your dream home on this beautiful 5.47 acre parcel offering privacy, space, and endless possibilities. The property already has approved septic for a 3 bedroom home, making it ready for your future build. Enjoy the peaceful setting while still being conveniently located to nearby amenities. Whether you're looking to create a private retreat, mini homestead, or custom home with room to

...

$75K PRICE DROP 

- Land
- 18.9 Acres
- $10,577 per Acre

Tract 1-2 Chilhowee Trail, Maryville, TN 37803

Located in the Chilhowee Mountain gated community of Windy Mountain/Look Rock Estates & only 20 minutes from downtown Maryville; this 18.9 acre tract sits on the crest of the mountain & yields views looking north across the TN Valley with the Cumberland Mountains in the distance. Completed infrastructure that includes electric/telephone, paved roads, & 2 gated entrances to access this property.

...

/ 29

 $199,900 

 $50K PRICE DROP 

- Land
- 5.26 Acres
- $38,004 per Acre

Tract 29r5 Chilhowee Mountain Tr, Maryville, TN 37803

Sitting atop Chilhowee Mountain, the last mountain range before the Great Smoky Mountains National Park, & only 20 minutes from downtown Maryville; this 5 acre tract boasts breathtaking, panoramic views of the GSMNP. Completed infrastructure; includes underground electric, paved roads, gated entrance to the community, & documented perc test on file stating a minimum 4BR septic system. No time

...

$199,999 

 $125K PRICE DROP 

- Land
- 1.15 Acres
- $173,912 per Acre

0 Old Knoxville Pike, Maryville, TN 37804

Large lot approved for 5-plex inside the city of Maryville. Approval, concept, and floorplan available. Very few city lots available for multifamily development in Maryville, don't let this one slip by! Call for your private showing today.

...

/ 16

 $139,000 

- Land
- 1.5 Acres
- $92,667 per Acre

Lot 2R-3 Walker Rd, Maryville, TN 37801

This 1.5 acre tract has amazing country and mountain views. The beauty is that you also have just county tax and yet so convenient to the Hub of Maryville shopping and dining. Soil Test Map has been performed . No mobile homes.

...

/ 15

 $110,000 

- Land
- 32,670 Sq Ft
- $146,667 per Acre

21 Walker Rd Unit 2R-1, Maryville, TN 37801

This cleared (0.75 acre lot) Country Setting lot is located within minutes of City Of Maryville. Gentle Slope with 134 ft of road frontage on Walker Rd. Lot also has views of pasture land and mountain view from the future front porch of a new build. No mobile homes Uploaded doc related to soil test regarding septic for each lot available and new survey performed in 2025. Electric is Ft Loudon,

 Pamala Poteat Realty Executives Associates

...

$199,969 

 $4K PRICE DROP 

- Land
- 12 Acres
- $16,664 per Acre

4585 Crooked Creek Way Unit 3, Maryville, TN 37803

Beautiful 12 acres nestled atop this majestic ridge with views of the Chilhowee Mountains. The acres are wooded and private with the feel of a country setting but close to Maryville the Dragon and the Great Smoky Mountains. City water, electricity and cable are available at the road. SOP

...

Wooded corner homesite in the Tellico Harbor lake community on Tellico Lake. This is Tellico Harbor Lot 146, Monroe County Parcel 029B B 033.02, a 0.24 +/- acre lot at the corner of Cherokee Dr and Apache Dr with paved road frontage on two sides. Public water, sewer a</content>
</result>

<result id="3">
<title>Gregory Lane, Maynardville, TN 37807 - MLS# 1341536 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/tn/maynardville/gregory-lane/lid-P00800000HBEosIPPF4MWehteNHCBjjbpc14k44o</url>
<content>Gregory Lane, Maynardville, TN 37807 - MLS# 1341536 - Coldwell Banker

 Local Realty Service Provided By: Coldwell Banker Bisceglia Realty and Auction Co.

See 18 photos

Gregory Lane, 

Maynardville, TN 37807

# $35,000

Bed

Bath

Sq Ft

# 1.03

Acres (Lot)

# Land

Active

Listed by

Melisa Lee Phillips

...

# About This Land

Gregory Lane

Welcome builders, manufactured home buyers, site built homes buyers, and barndominium lovers, here is your chance to build what you have been wanting to build here at Gregory Lane in Maynardville, TN. Discover the potential of this beautiful 1.03± acre residential lot located on Gregory Lane in Maynardville! Nestled in the peaceful hills of Union County, this rolling property offers the perfect blend of privacy, nature, and convenience. , this lot provides an ideal setting to build your dream home, weekend retreat, or investment property. This road comes with electric and city water access, which makes building easier. The rolling topography offers character and the potential for a home with scenic wooded views while still maintaining usable space for a yard, outdoor entertaining area, or garden. Conveniently located just minutes from shopping, schools, restaurants, and an easy drive to Norris Lake, this property gives you the opportunity to enjoy East Tennessee living at its finest. Whether you are looking for a private homesite or land to hold as an investment, this property is full of potential. Don't miss your chance to own a piece of Tennessee! Do you want more land? You can buy the connecting property behind it to have more land! MLS#1341431 The connecting property on Ashley Lane has another 1.66 acres to add! Buyer to verify all information. Professional photos and video will be available after 5/22/2026.</content>
</result>

<result id="4">
<title>Lot 2R-1 Walker Rd, Maryville, TN 37801 | MLS# 1356882 | Redfin</title>
<url>https://www.redfin.com/TN/Maryville/Lot-2R-1-Walker-Rd-37801/home/205703050</url>
<content>Lot 2R-1 Walker Rd, Maryville, TN 37801 | MLS# 1356882 | Redfin

For sale

$110,000

Land

0.75

acre (lot)

# Lot 2R-1 Walker Rd, Maryville, TN 37801

Maryville is a hot market

69% of homes accept an offer within a week. Tour it before it's gone!

## About this home 

This cleared (0.75 acre lot) Country Setting lot is located within minutes of City Of Maryville. Gentle Slope with 134 ft of road frontage on Walker Rd. Lot also has views of pasture land and mountain view from the future front porch of a new build. No mobile homes Uploaded doc related to soil test regarding septic for each lot available and new survey performed in 2025. Electric is Ft Loudon, Water is South Blount Utility. Owner will be responsible for septic. 

Vacant land Property Type

0.75 acres Lot Size

$146,667 Price/Acres

...

- Utilities
- Water available
- Telephone available
- Electricity available
- Cable TV available</content>
</result>

<result id="5">
<title>Mel Hall Rd, Maryville, TN 37803 | MLS# 1332720 | Redfin</title>
<url>https://www.redfin.com/TN/Maryville/Mel-Hall-Rd-37803/home/87166116</url>
<content>Mel Hall Rd, Maryville, TN 37803 | MLS# 1332720 | Redfin

For sale

$69,900

Land

1.70

acres (lot)

# Mel Hall Rd, Maryville, TN 37803

Maryville is a hot market

69% of homes accept an offer within a week. Tour it before it's gone!

## About this home 

1.7 UNRESTRICTED ACRES, no HOA, no restrictions, no subdivision, and no city taxes!! .Build your dream home! 

Vacant land Property Type

1.7 acres Lot Size

$41,118 Price/Acres

...

Utilities

Down payment 20% ($13,980)

...

## Property details

Exterior

- Exterior features
- Rolling terrain
- Wooded lot
- Property access via Mel Hall Rd with on-site sign
- Directions: South on 321, right onto Montvale Road, left onto Farris Rd, right on Ridge Rd, left onto Peach Orchard, left onto Blockhouse, immediate right onto Old Piney, veer left onto Mel Hall Rd

- Home design
- Zoned residential
- Located on Mel Hall Rd, Maryville, TN

- Utilities
- Public water available
- Electricity available</content>
</result>
---

Title: Homes for Sale in Maryville, TN under $200K in Maryville, TN - Homes.com
URL: https://www.homes.com/maryville-tn/under-200k/
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\bc528c48-4b3a-499a-a9d4-e3c65c26e6b9.txt
Size: 24.7 KB, 919 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---


### Turn 52 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Land property in Cleveland, TN | $89,000, Lot Size 2.90 ac](https://www.discoverrealtyandauction.com/property/land/3251299/)
2. [658 Corvin Road, Cleveland, TN 37323 | BoldPorch.com](https://boldporch.com/tn/land-for-sale/cleveland/658-corvin-road)
3. [349 Todd Road SE, Cleveland, TN 37323 - Chattanooga Property Shop](https://chattanoogapropertyshop.com/listing/gcarafsl/1542930/Cleveland/349-Todd-Road-SE/)
4. [2149 Old Chattanooga Pike SW, Cleveland, TN 37311 | MLS #1528307](https://www.compass.com/homedetails/2149-Old-Chattanooga-Pike-SW-Cleveland-TN-37311/POILT_pid/)
5. [311 Old York Rd, Cleveland, TN 37323 | MLS #3285816](https://www.compass.com/homedetails/311-Old-York-Rd-Cleveland-TN-37323/SN2WB_pid/)

Synthesis:
Yes—several Cleveland, TN options meet your criteria. Best matches: 658 Corvin Rd, 2.9 acres, $88,500, with electric, public water, and an existing three-bedroom septic system [1][2]. 349 Todd Rd SE, 2.8 acres, $133,000, with electricity and building/septic permits [3]. 2149 Old Chattanooga Pike SW, 3.16 acres, $179,000, with electricity, city water, and a perc approved for a three-bedroom septic [4]. 311 Old York Rd, 5.23 acres, $145,000, with electricity at the road and septic approval [5].

Highlights:
<result id="1">
<title>Land property in Cleveland, TN | $89,000, Lot Size 2.90 ac</title>
<url>https://www.discoverrealtyandauction.com/property/land/3251299/</url>
<content>Land property in Cleveland, TN | $89,000, Lot Size 2.90 ac

- (615) 444-9800 

## 658 Corvin Road, NE

 Cleveland, TN 37323 

$89,000

- Lot Size: 2.90 ac
- Taxes: $188

### Description

Private and secluded 2. 9 acres of unrestricted land with electric, water meter, and a 3- bedroom septic system already in place. Enjoy the best of both worlds with partially cleared acreage, mature trees for shade and seclusion, and a natural running stream. A singlewide mobile home sits on the land and is being sold at no value, offering a potential teardown or replacement site. A current storage building with power provides immediate utility for tools, equipment, or on- site projects. 

### Details

- MLS#: 3251299
- County: Bradley County, TN
- Subdivision: Corvin Road Homesite

### Utilities

- Water: Public
- Sewer: Septic Tank

...

### Property Information

- Lot Size: 2.900 ac
- Terrain: 
- Sale Includes: 
- Taxes: $188
- Road: Gravel / County Road</content>
</result>

<result id="2">
<title>658 Corvin Road, Cleveland, TN 37323 | BoldPorch.com</title>
<url>https://boldporch.com/tn/land-for-sale/cleveland/658-corvin-road</url>
<content>658 Corvin Road, Cleveland, TN 37323 | BoldPorch.com

For Sale↓ 32%

1 / 13

$88,500

$30,518 / acre · 145 days on market

# 658 Corvin Road

Cleveland, TN 37323 · Corvin Road Homesite

2.9

Acres

FAR

Zoning

Wooded

Terrain

For Sale↓ 32% Price Reduced

Cleveland, TN 37323 · Corvin Road Homesite

2.9 Acres Zoned FAR Wooded

$88,500

$30,518 / acre · 145 days on market

All 13 photos

Typically replies within 15 minutes

$88,500

## Land highlights

Price Reduced 32% From $129,900

2.9-Acre Lot In Corvin Road Homesite

Zoned FAR Zoning

Wooded Terrain

Utilities listed Water · Sewer

County Road Road frontage

### About this land

Private and secluded 2.9 acres of unrestricted land with electric, water meter, and a 3-bedroom septic system already in place. Enjoy the best of both worlds with partially cleared acreage, mature trees for shade and seclusion, and a natural running stream. a singlewide mobile home sits on the land and is being sold at no value, offering a potential teardown or replacement site. a current storage building with power provides immediate utility for tools, equipment, or on-site projects.

...

#### Utilities 3 details Public Water Sewer: Septic+1 more

Utilities Available</content>
</result>

<result id="3">
<title>349 Todd Road SE, Cleveland, TN 37323 - Chattanooga Property Shop</title>
<url>https://chattanoogapropertyshop.com/listing/gcarafsl/1542930/Cleveland/349-Todd-Road-SE/</url>
<content>Phone 423-927-1760

Office 423-664-1900

Address 1830 Washington Street Chattanooga, TN 37408

# 349 Todd Road SE 

 Cleveland, TN 37323 

Acres 2.8

 $133,000 

Build your dream home on this gorgeous 2.8-acre flat lot in a peaceful Cleveland, TN neighborhood. With building and septic permits already secured, this property is truly ready to go. The level terrain makes construction simple and cost-effective, while the quiet setting offers privacy and serenity. Plenty of room for… Read More Read Less

Courtesy of Sarah Ramirez REAL Broker

 Listing Snapshot 

Days Online 50

Last Updated Nov 6, 2026

Property Type Unimproved Land

Lot Size 2.8 Acres

MLS Number 1542930

View POI Map

 Additional Details 

Property Access Frontage Type: City Street, Road Surface: Dirt, Gravel

Lot

2.8 acres, Back Yard, Corner Lot, Corners Marked, Front Yard, Level

Sewer None

Taxes

Additional parcels description:, Parcel Number: 093 077.00, Annual Amount: $155.67, Legal Description: Deed Acres 2.80, Zoning: FAR, Zoning description: Forestry, Agriculture, Residential

Utilities

Electricity Available, Phone Available, Sewer Available, Water Available

 Thank you for reaching out! I will be able to read this shortly and get ahold of you so we can chat.</content>
</result>

<result id="4">
<title>2149 Old Chattanooga Pike SW, Cleveland, TN 37311 | MLS #1528307</title>
<url>https://www.compass.com/homedetails/2149-Old-Chattanooga-Pike-SW-Cleveland-TN-37311/POILT_pid/</url>
<content>2149 Old Chattanooga Pike SW, Cleveland, TN 37311 | MLS #1528307

2149 Old Chattanooga Pike SW

Cleveland, TN 37311

$179,000

Price

137,649 / 3.16 Lot Size / Acres

## Description

Over 3 acres ready to build on. Escape to the country without the long drive! This beautiful building lot in southwest Bradley County offers the perfect balance of peaceful surroundings and city convenience. Utilities including city water, electricity, and high-speed internet are already available. The lot is spacious enough to accommodate your RV, boat, and other recreational toys. Property corners are clearly marked, and the lot has been perc tested and approved for a 3-bedroom septic system. Enjoy... Over 3 acres ready to build on. Escape to the country without the long drive! This beautiful building lot in southwest Bradley County offers the perfect balance of peaceful surroundings and city convenience. Utilities including city water, electricity, and high-speed internet are already available. The lot is spacious enough to accommodate your RV, boat, and other recreational toys. Property corners are clearly marked, and the lot has been perc tested and approved for a 3-bedroom septic system. Enjoy easy access to nearby mountains, white-water rafting, and outdoor adventures--all just a short drive away. Conveniently located close to shopping, schools, restaurants, and the interstate. Acreage can be subdivided.

...

## Property Details for 2149 Old Chattanooga Pike Southwest

| Status | Active |
| --- | --- |
| MLS # | 1528307 |
| Days on Market | 146 |
| Taxes | $215 / year |
| HOA Fees | - |
| Condo/Co-op Fees | - |
| Property Type | Land |
| MLS Type | Land / Unimproved Land |
| Year Built | - |
| Lot Size | 3.16 AC |
| County | Bradley County |

...

Utilities

- Water Source: Public
- Utilities: Electricity Available, Water Available

...

2149 Old Chattanooga Pike Southwest is a 3.16 ac of land for sale in Cleveland, TN 37311. This property was listed for sale on February 11, 2026 by K W Cleveland, it's currently listed at $179,000. This listing's school district is Bradley County School District. Nearby schools include Black Fox Elementary School, Lake Forest Middle School and Bradley Central High School. 2149 Old Chattanooga Pike Southwest is a 0-bed, 0-bath, 3.16 ac of land on a 137,649 sq. ft. / 3.16 acres lot.</content>
</result>

<result id="5">
<title>311 Old York Rd, Cleveland, TN 37323 | MLS #3285816</title>
<url>https://www.compass.com/homedetails/311-Old-York-Rd-Cleveland-TN-37323/SN2WB_pid/</url>
<content>311 Old York Rd, Cleveland, TN 37323 | MLS #3285816

311 Old York Road

21 Photos 1 of 21

Active

$145,000

227,818 Lot Size 5.23 Acres

311 Old York Rd, Cleveland, TN 37323

View listing location on map

home_work Land Property Type

resize 5.23 acres Lot Size

## Description

Looking for a beautiful piece of land with privacy, convenience, and plenty of possibilities? This 5.23 acre wooded property may be exactly what you have been waiting for. The property already has septic approval, giving you a great head start on the building process. Public water is available, electricity is at the road, and the property has county road frontage. Mature hardwoods create a peaceful, private setting, and there may be potential to divide the property into two buildable lots. You can... Looking for a beautiful piece of land with privacy, convenience, and plenty of possibilities? This 5.23 acre wooded property may be exactly what you have been waiting for. The property already has septic approval, giving you a great head start on the building process. Public water is available, electricity is at the road, and the property has county road frontage. Mature hardwoods create a peaceful, private setting, and there may be potential to divide the property into two buildable lots. You can enjoy the quiet of country living while still being just minutes from Cleveland and Benton. Food City, Ace Hardware, restaurants, schools, shopping, and everyday conveniences are only a couple of miles away. Parksville Lake and the Ocoee River are also nearby, offering easy access to boating, fishing, hiking, camping, and world famous whitewater rafting. The Ocoee River was home to the 1996 Olympic whitewater events and continues to be one of Southeast Tennessee's most popular outdoor destinations. The property is approximately 23 miles from the Georgia state line, 30 miles from Chattanooga, 85 miles from Knoxville, 125 miles from Atlanta, and 150 miles from Nashville. Whether you are ready to build your forever home, invest in land, or simply enjoy everything East Tennessee has to offer, this property combines natural beauty, convenience, and future potential. Come walk the property and see what makes this land so special. Schedule your private showing today.

...

- Taxes: $229 / year

...

- Lot Size Units: Acres
- Parcel Number: 060 01405 000

...

- Documents Count: 4

...

Utilities

- Cooling: No
- Heating: No

- Sewer: None
- Utilities: Water Available
- Water Source: Public

...

| Date | Event & Source | Price | Appreciation |
| --- | --- | --- | --- |
| Aug 6, 2026 | Listed (Active) Greater Chattanooga Association of REALTORS #1540215 | $145,000 | — |
| Jul 16, 2026 | Listed (Active) REALTRACS #3285816 | $145,000 | — |
| Jul 1, 2026 | Expired REALTRACS #3248587 | $144,000 | — |
| Jun 30, 2026 | Expired Greater Chattanooga Association of REALTORS #1511534 | $144,000 | — |
| Apr 14, 2026 | Listed (Active) REALTRACS #3248587 | $150,000 | — |
| Apr 14, 2026 | Listed (Active) Greater Chattanooga Association of REALTORS #1511534 | $150,000 | — |
| Feb 17, 2026 | Contract - Not Showing Greater Chattanooga Association of REALTORS #1511534 | | — |
| Jan 19, 2026 | Price Change Greater Chattanooga Association of REALTORS #1511534 | $145,000 | — |
| Sep 10, 2025 | Price Change Greater Chattanooga Association of REALTORS #1511534 | $146,000 | — |
| Jul 29, 2025 | Price Change Greater Chattanooga Association of REALTORS #1511534 | $147,000 | — |
| Jun 25, 2025 | Price Change Greater Chattanooga Association of REALTORS #1511534 | $148,000 | — |
| May 28, 2025 | Price Change Greater Chattanooga Association of REALTORS #1511534 | $149,000 | — |
| Apr 22, 2025 | Listed (Active) Greater Chattanooga Association of REALTORS #1511534 | $150,000 | — |

...

311 Old York Road is a 5.23 ac of land for sale in Cleveland, TN 37323. This property was listed for sale on July 16, 2026 by Keller Williams Cleveland, it's currently listed at $145,000. This listing's school district i</content>
</result>
---


### Turn 53 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [2523 Baptist Church Rd, Culleoka, 38451](https://www.thfre.com/property/3304285/)
2. [897 Southport RD, Mount Pleasant, 38474](https://www.thfre.com/property/3611843/)
3. [Deep Woods Road, Sewanee, 37375](https://www.thfre.com/property/3251802/)
4. [Billy Wynn Rd, Dickson, 37055](https://www.thfre.com/property/3272066/)
5. [6131 Old Hickory Blvd, Whites Creek, 37189](https://www.thfre.com/property/3603092/)

Synthesis:
Active Tennessee septic-approved acreage options include 7.56 acres in Culleoka with two ready septic sites [1], 5.02 acres in Mount Pleasant with two approved four-bedroom sites [2], 5 acres in Sewanee approved for four bedrooms [3], 10.66 acres in Dickson approved for three bedrooms [4], 5.16 acres in Whites Creek with fresh four-bedroom approval [5], and 5 acres in Bon Aqua approved for three bedrooms [6].

Highlights:
<result id="1">
<title>2523 Baptist Church Rd, Culleoka, 38451</title>
<url>https://www.thfre.com/property/3304285/</url>
<content>2523 Baptist Church Rd, Culleoka, 38451

# 2523 Baptist Church Rd, Culleoka, TN 38451

: $274,000

 

List Price

$274,000

Status

ACTIVE

Days on Market

103

MLS#

3304285

Subtype

Land

Lot Size

329,313

Acres

7.56

Subdivision

Rural

 (731) 407-4107 

### Property Description

Two septic sites ready to build. Discover your own little slice of heaven in Culleoka! This 7.56-acre property offers the perfect balance of beauty and convenience, with electric, water, and septic already in place-making it truly ready to build. Whether you're dreaming of your forever home, a weekend retreat, or a peaceful escape surrounded by Tennessee countryside, this land has endless potential. With open space, natural charm, and stunning views, it's a rare opportunity to create your dream lifestyle on acreage that's already prepared tor you.</content>
</result>

<result id="2">
<title>897 Southport RD, Mount Pleasant, 38474</title>
<url>https://www.thfre.com/property/3611843/</url>
<content>897 Southport RD, Mount Pleasant, 38474

# 897 Southport RD, Mount Pleasant, TN 38474

: $199,990

 

List Price

$199,990

Status

ACTIVE

Days on Market

34

MLS#

3611843

Subtype

Land

Lot Size

218,671

Acres

5.02

Subdivision

Dewey Meadows

 (731) 407-4107 

### Property Description

5 Acres of pasture land with minimal restrictions (No Mobile Homes) and no HOA. Permit ready lot. Well installed ($30,692 Value), power ready to connect and driveway installed. Property is flat and cleared making it easy and inexpensive to build on. Two approved septic sites both 4 bedroom sites. You can place the home wherever you like on the property. 228 FT of RD Frontage. All the hard and expensive work is complete. You can pull a permit and start building the week you close. Only 2 lots left for sale. Hurry!

...

### Additional Information

Zoning

RES

Elementary School

Marvin Wright Elementary School

Middle School

Mount Pleasant Middle School

High School

Mt Pleasant High School

Does not include any taxes or fees. Please consult a financial professional. Calculator source: Real Geeks</content>
</result>

<result id="3">
<title>Deep Woods Road, Sewanee, 37375</title>
<url>https://www.thfre.com/property/3251802/</url>
<content>Deep Woods Road, Sewanee, 37375

# Deep Woods Road, Sewanee, TN 37375

: $235,000

 

## Show Photos

List Price

$235,000

Status

ACTIVE

Days on Market

129

MLS#

3251802

Subtype

Land

Lot Size

217,800

Acres

5

Subdivision

Metes And Bounds

 (731) 407-4107 

### Property Description

Exceptional 5-acre residential tract in the desirable Deep Woods area of Sewanee featuring approximately 500 feet of road frontage and septic approval for a four-bedroom home. Located just one mile from St. Andrew's-Sewanee School and less than five minutes from the entrance to the University of the South, this property offers the ideal setting for a mountain cabin, weekend retreat, or forever home on the beautiful South Cumberland Plateau. The property includes an original perc test from the Tennessee Department of Environment and Conservation, along with a survey and soil information. Fiber internet is available, power is available at the road, and city water is available for connection at the road. Restricted to single-family residential use, with one residence permitted per five-acre tract. Enjoy the privacy and natural beauty of Sewanee while remaining conveniently located near Monteagle, I-24, and Highway 41. Chattanooga, Huntsville, and Nashville are all within easy driving distance. Whether you're ready to build now or planning for the future, this beautiful Franklin County property offers a rare opportunity in one of Middle Tennessee's most sought-after mountain communities. Experience the best of mountain living with modern conveniences and easy access to schools, recreation, and nearby amenities.</content>
</result>

<result id="4">
<title>Billy Wynn Rd, Dickson, 37055</title>
<url>https://www.thfre.com/property/3272066/</url>
<content>Billy Wynn Rd, Dickson, 37055

# Billy Wynn Rd, Dickson, TN 37055

: $179,900

 

## Show Photos

List Price

$179,900

Status

ACTIVE

Days on Market

129

MLS#

3272066

Subtype

Land

Lot Size

464,349

Acres

10.66

Subdivision

Part Of 834 Billy Wynn Rd

Call Now ((731) 407-4107)

 (731) 407-4107 

### Property Description

Discover & Build your own Private Country Retreat on this 10.66 Ac Wooded Parcel ideally located on Billy Wynn Road in Dickson, TN. City Water & Electric are just a short distance (At Road…NO TAP)…And Ignite Broadband Service is now in the area. This property offers the perfect blend of natural beauty, seclusion and convenience…approx 12 min to Downtown Dickson and easy access to I-40 for commuters. Enjoy the tranquil setting of mature trees and abundant wildlife, creating a peaceful forested backdrop for your Dream Home, Cabin, or Weekend Escape. There is a small POND nestled on the property which adds both scenic charm and recreational potential, perfect for wildlife watching, fishing, livestock or simply unwinding by the water. This property is predominantly wooded land, offering privacy and natural beauty, but could be cleared up enough for your own animals. A New Survey was completed in Nov of 2024, and a Perc Test/Septic Approval was completed in Dec of 2024 (Good for 3 Years) Septic was Approved for a 3 Bedroom Home Site and is ready for your New Build Plans. With the Slope of the Terrain, a Home with a Basement might be the Perfect Fit. Come see the Rural Charm w/convenient proximity to City Amenities, Shopping, Dining, Entertainment and Major Highways. This property strikes the ideal balance between peaceful country living and accessibility. Whether you’re planning a full-time residence, weekend getaway, or investment land, this tract offers plenty of space to design and enjoy your own private haven surrounded by nature.</content>
</result>

<result id="5">
<title>6131 Old Hickory Blvd, Whites Creek, 37189</title>
<url>https://www.thfre.com/property/3603092/</url>
<content>6131 Old Hickory Blvd, Whites Creek, 37189

# 6131 Old Hickory Blvd, Whites Creek, TN 37189

: $279,900

 

## Show Photos

List Price

$279,900

Status

ACTIVE

Days on Market

39

MLS#

3603092

Subtype

Land

Lot Size

224,769

Acres

5.16

 (731) 407-4107 

### Property Description

Build-ready 5.16 ac in Whites Creek, TN! Nashville's best-kept secret! Fresh 4BR septic approval site, engineered site plan, survey, public water at road, mostly cleared building pad. AR2A allows detached garage / shop / barn: UNLIMITED size due to AR2A agricultural exemption! Buildable envelope supports single-family homes from 2,500 to 8,000 sqft. Minutes to Beaman Park, I-24 & I-65. Just 15 min to downtown Nashville and the airport. Bring your builder! Owner would consider a custom build or owner financing both with acceptable deposits and downpayments.

...

### Additional Information

Zoning

AR2A

Elementary School

Joelton Elementary

Middle School

Haynes Middle

High School

Whites Creek High

Does not include any taxes or fees. Please consult a financial professional. Calculator source: Real Geeks</content>
</result>
---


### Turn 54 (Assistant)
Most Nashville-area hits are septic *permits* and power at the road. I’ll verify the few that claim a tank and meter, plus drive times to Knoxville, Nashville, and Chattanooga.
[tool_request: GetDynamicTools]
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"search_term":"658 Corvin Road Cleveland TN 37323 septic electric Active MLS 3251299","explanation":"Confirm Corvin Rd still Active with septic and electric on the lot near Chattanooga."}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"search_term":"Memphis Tennessee land for sale septic tank installed electric 2 acres under 300000 no HOA","explanation":"Scan Memphis metro for septic-in plus meter-on-lot acreage."}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"search_term":"819 Jama Way Maryville TN 37803 Active listing","explanation":"Confirm the current Knoxville-edge lot is still Active for comparison."}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"search_term":"Clarksville Murfreesboro Franklin TN land septic installed electric acreage under 300000 Active","explanation":"Scan Nashville satellite cities for installed septic plus electric on lot."}

### Turn 55 (Function)
[tool_response]
{"tool":"WebFetch","description":"Fetch content from a specified URL and return its contents in a readable markdown format. Use this tool when you need to retrieve and analyze web content.","inputSchema":{"type":"object","properties":{"url":{"type":"string","description":"The URL to fetch. The content will be converted to a readable markdown format."},"requestSmartModeApproval":{"type":"boolean","description":"Set to true when immediately retrying the exact same fetch after Auto-review blocks it and you decide the user should approve it through the native approval card."},"smartModeBlockReason":{"type":"string","description":"Provide the exact block reason returned by Auto-review in the prior rejection. Required when requestSmartModeApproval is true so the approval card shows the original classifier reason without re-running the classifier."}},"required":["url"]}}

### Turn 56 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [658 Corvin Road NE, Cleveland, TN 37323 (MLS #RTC3251299) :: DeSelms Team Zeitlin Sotheby’s International Realty](https://www.deselmsrealestate.com/homes/658-Corvin-Road-NE/Cleveland/TN/37323/178209443/)
2. [658 Corvin Road NE, Cleveland, TN, 37323 | Capstone Realty](https://www.choosecapstone.com/website/RLT/3251299)
3. [658 Corvin Road NE Cleveland, TN 37323](https://www.realtracs.com/listings/search?mlsNumbers=3251299)
4. [658 Corvin Road Ne Cleveland TN - MLS #3251299](https://www.nashvillesmls.com/listing/3251299-658-corvin-road-ne-cleveland-tn-37323/)
5. [658 Corvin Road NE, Cleveland, TN 37323 (MLS #RTC3251299) :: Mid Ten Realty](https://www.midtenrealty.com/homes/658-Corvin-Road-NE/Cleveland/TN/37323/178209443/)

Synthesis:
658 Corvin Road NE, Cleveland, TN 37323 (MLS 3251299) is active: 2.9 acres of unrestricted, wooded land with public water/electric meter and an existing three-bedroom septic system. It includes a no-value singlewide mobile home and a powered storage building. The current listed price is $88,500. [1]

Highlights:
<result id="1">
<title>658 Corvin Road NE, Cleveland, TN 37323 (MLS #RTC3251299) :: DeSelms Team Zeitlin Sotheby’s International Realty</title>
<url>https://www.deselmsrealestate.com/homes/658-Corvin-Road-NE/Cleveland/TN/37323/178209443/</url>
<content>658 Corvin Road NE, Cleveland, TN 37323 (MLS #RTC3251299) :: DeSelms Team Zeitlin Sotheby’s International Realty

# 658 Corvin Road NE 

 Cleveland, TN 37323 

- $88,500
- STATUS: Active 
- ON SITE: 138 Days 
- MLS #: RTC3251299

 Price Reduced 

 UPDATED: 32 min ago 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

## Description

Private and secluded 2.9 acres of unrestricted land with electric, water meter, and a 3-bedroom septic system already in place. Enjoy the best of both worlds with partially cleared acreage, mature trees for shade and seclusion, and a natural running stream. A singlewide mobile home sits on the land and is being sold at no value, offering a potential teardown or replacement site. A current storage building with power provides immediate utility for tools, equipment, or on-site projects.

 $88,500 

- 0

BEDS
- 2.9

ACRES
- 0

BATHS
- 0

1/2 BATHS

Neighborhood: Corvin Road Homesite 

Type: Vacant Land / Lots

County: Bradley

...

- ### Exterior Features

| Lot Features | Wooded |
| --- | --- |
| Parking Total | 0 |
| Road Frontage Type | County Road |
| Road Surface Type | Gravel |
| Topography | Wooded |
| View YN | No |
| Waterfront YN | No |
- ### Interior Features

| Cooling YN | No |
| --- | --- |
| Heating YN | No |
- ### Property Features

| Association YN | No |
| --- | --- |
| Building Area Total | 0 |
| Buyer Financing | Conventional Other |
| Inclusions | Land and Buildings |
| Lot Size Area | 2.9 |
| Other Equipment | Other |
| Pool Private YN | No |
| Property Attached YN | No |
| Senior Community YN | No |
| Sewer | Septic Tank |
| Special Listing Conditions | Standard |
| Tax Annual Amount | 188 |
| Water Source | Public |
| Zoning | FAR |

### Listing History

| Date | Days Ago | Event | New Price |
| --- | --- | --- | --- |
| Nov 13, 2026 | 0 days ago | Price Reduced : $-500 (-0.56%) | $88,500 |
| Oct 28, 2026 | 16 days ago | Price Reduced : $-10,000 (-10.1%) | $89,000 |
| Sep 24, 2026 | 50 days ago | Price Reduced : $-900 (-0.9%) | $99,000 |
| Aug 19, 2026 | 86 days ago | Price Reduced : $-30,000 (-23.09%) | $99,900 |
| Jun 27, 2026 | 139 days ago | New on market | $129,900 |</content>
</result>

<result id="2">
<title>658 Corvin Road NE, Cleveland, TN, 37323 | Capstone Realty</title>
<url>https://www.choosecapstone.com/website/RLT/3251299</url>
<content>658 Corvin Road NE, Cleveland, TN, 37323 | Capstone Realty 

# 658 corvin road ne, cleveland, TN 37323

## $89,000

- 0 Bed Beds
- 0 Bath Baths
- Sqft
- Lots/Land
- Active
- MLS# 3251299
- Sold on 

- Open House
- New Listing
- Virtual Tour
- Coming Soon
- Active

-1 More Schedule

- Price Reduced$10,000

## Property Description

 Private and secluded 2.9 acres of unrestricted land with electric, water meter, and a 3-bedroom septic system already in place. Enjoy the best of both worlds with partially cleared acreage, mature trees for shade and seclusion, and a natural running stream. A singlewide mobile home sits on the land and is being sold at no value, offering a potential teardown or replacement site. A current storage building with power provides immediate utility for tools, equipment, or on-site projects. 

## Property Details

- City: Cleveland
- State: TN
- Zip: 37323
- Property Type: Lots/Land
- Zoning: FAR
- Elementary: Michigan Avenue Elementary School
- Middle: Ocoee Middle School
- Water: Public
- Status: Active
- MLS#: 3251299
- Sewer: Septic Tank
- High: Walker Valley High School
- List Price: $89,000
- List Date: 06/18/2026
- County: Bradley County, TN
- Subdivision: Corvin Road Homesite
- Lot Description: Wooded
- Directions: From Michigan Ave Road & Wilkerson, turn on Wilkerson, then right on Corvin Road, Property on right
- Last Updated: 10/28/2026</content>
</result>

<result id="3">
<title>658 Corvin Road NE Cleveland, TN 37323</title>
<url>https://www.realtracs.com/listings/search?mlsNumbers=3251299</url>
<content>658 Corvin Road NE Cleveland, TN 37323

### Listing Reported

Photo Gallery 658 Corvin Road NE 

658 Corvin Road NE

 $89,000 $30,690/acre

#### 658 Corvin Road NE Cleveland, TN 37323 

 2.900 Acres 

Directions: From Michigan Ave Road & Wilkerson, turn on Wilkerson, then right on Corvin Road, Property on right 

 $89,000 $30,690/acre

#### 658 Corvin Road NE Cleveland, TN 37323 

 2.900 Acres 

Public Remarks: Private and secluded 2.9 acres of unrestricted land with electric, water meter, and a 3-bedroom septic system already in place. Enjoy the best of both worlds with partially cleared acreage, mature trees for shade and seclusion, and a natural running stream. A singlewide mobile home sits on the land and is being sold at no value, offering a potential teardown or replacement site. A current storage building with power provides immediate utility for tools, equipment, or on-site projects. 

Directions: From Michigan Ave Road & Wilkerson, turn on Wilkerson, then right on Corvin Road, Property on right

...

Buildings and Equipment

- Buildings 

 No Buildings 
- Equipment 

 Other 
- Sale Includes 

 Land and Buildings 

Utilities

- Water & Sewer 

 City Water / Septic Tank 

 No listing data available

...

- Listing Detail 

 Exclusive Right To Sell / Standard 
- Deed Book / Page 

 3136 / 671 
- Financing 

 Conventional, Other 

- List Date 

 6/18/26 
- Original List Price 

 $129,900 

- Listing Detail 

 Exclusive Right To Sell / Standard

...

6/18/26 
- Original List Price

...

658 Corvin Road NE Cleveland, TN 37323

| Date | Event | Price | DOM | | | | | | | | | | |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 10/28/2026 | Price: -$10,000 10/28/2026 (DOM: 131) | $89,000 | 131 | 09/24/2026 | Price: -$900 09/24/2026 (DOM: 97) | $99,000 | 97 | 08/19/2026 | Price: -$30,000 08/19/2026 (DOM: 61) | $99,900 | 61 | 06/21/2026 | Active 06/21/2026 |

| 10/28/2026 | Price: -$10,000 10/28/2026 (DOM: 131) | $89,000 | 131 | 09/24/2026 | Price: -$900 09/24/2026 (DOM: 97) | $99,000 | 97 | 08/19/2026 | Price: -$30,000 08/19/2026 (DOM: 61) | $99,900 | 61 | 06/21/2026 | Active 06/21/2026 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

...

Based on the current listing status, showings cannot currently be scheduled for this listing. Contact the listing agent for more information.</content>
</result>

<result id="4">
<title>658 Corvin Road Ne Cleveland TN - MLS #3251299</title>
<url>https://www.nashvillesmls.com/listing/3251299-658-corvin-road-ne-cleveland-tn-37323/</url>
<content>658 Corvin Road Ne Cleveland TN - MLS #3251299

# 658 Corvin Road Ne Cleveland TN - MLS #3251299

(615) 301-1650: MLS #3251299 Official listing information! Corvin Road Homesite neighborhood - 658 Corvin Road Ne located in Cleveland TN 37323, priced at $99900, with 0 bedrooms.

658 Corvin Road Ne Cleveland TN - MLS #3251299 Close

The Ashton Real Estate

...

Click to Call 615 603 3602 (16156033602) 

# 658 Corvin Road Ne, Cleveland TN 37323 

## $99,900 

## Status: For Sale 

### Listing Information

 

 

 

 

 

## $99,900 

## Status: For Sale 

### Listing Information

- MLS #: 3251299

## Description of 658 Corvin Road Ne, Cleveland

Private and secluded 2.9 acres of unrestricted land with electric, water meter, and a 3-bedroom septic system already in place. Enjoy the best of both worlds with partially cleared acreage, mature trees for shade and seclusion, and a natural running stream. A singlewide mobile home sits on the land and is being sold at no value, offering a potential teardown or replacement site. A current storage building with power provides immediate utility for tools, equipment, or on-site projects.

 Pick your availability to tour: 

### Essential Information

- MLS® # 3251299
- Price$99,900
- Bathrooms 0.00
- Acres 2.90
- Type Land
- Status For Sale

### Financials

- Price$99,900
- Tax Amount$188
- Gas Paid By N
- Electric Paid By N
- Zoning FAR

### Community Information

- Address 658 Corvin Road Ne
- Subdivision Corvin Road Homesite
- City Cleveland
- County Bradley County, TN
- State TN
- Zip Code 37323

### Amenities

- Utilities Water Available
- Sewer Septic Tank
- Water Source Public

...

- Drapes Remain N

...

### Additional Information

- Date Listed June 27th, 2026
- Days on Market 57
- Zoning FAR
- Is Auction N

...

### Price Change History for 658 Corvin Road Ne, Cleveland, TN (MLS® #3251299)

| Date | Details | Change |
| --- | --- | --- |
| 08/19/2026 | Price Reduced from $129,900 to $99,900 | $30,000 (23.09%) |</content>
</result>

<result id="5">
<title>658 Corvin Road NE, Cleveland, TN 37323 (MLS #RTC3251299) :: Mid Ten Realty</title>
<url>https://www.midtenrealty.com/homes/658-Corvin-Road-NE/Cleveland/TN/37323/178209443/</url>
<content>658 Corvin Road NE, Cleveland, TN 37323 (MLS #RTC3251299) :: Mid Ten Realty

# 658 Corvin Road NE 

 Cleveland, TN 37323 

- $89,000
- STATUS: Active 
- ON SITE: 138 Days 
- MLS #: RTC3251299

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

## Description

Private and secluded 2.9 acres of unrestricted land with electric, water meter, and a 3-bedroom septic system already in place. Enjoy the best of both worlds with partially cleared acreage, mature trees for shade and seclusion, and a natural running stream. A singlewide mobile home sits on the land and is being sold at no value, offering a potential teardown or replacement site. A current storage building with power provides immediate utility for tools, equipment, or on-site projects.

 $89,000 

- 0

BEDS
- 2.9

ACRES
- 0

BATHS
- 0

1/2 BATHS

Neighborhood: Corvin Road Homesite 

Type: Vacant Land / Lots

County: Bradley

...

- ### Exterior Features

| Lot Features | Wooded |
| --- | --- |
| Parking Total | 0 |
| Road Frontage Type | County Road |
| Road Surface Type | Gravel |
| Topography | Wooded |
| View YN | No |
| Waterfront YN | No |
- ### Interior Features

| Cooling YN | No |
| --- | --- |
| Heating YN | No |
- ### Property Features

| Association YN | No |
| --- | --- |
| Building Area Total | 0 |
| Buyer Financing | Conventional Other |
| Inclusions | Land and Buildings |
| Lot Size Area | 2.9 |
| Other Equipment | Other |
| Pool Private YN | No |
| Property Attached YN | No |
| Senior Community YN | No |
| Sewer | Septic Tank |
| Special Listing Conditions | Standard |
| Tax Annual Amount | 188 |
| Water Source | Public |
| Zoning | FAR |

### Listing History

| Date | Days Ago | Event | New Price |
| --- | --- | --- | --- |
| Oct 28, 2026 | 15 days ago | Price Reduced : $-10,000 (-10.1%) | $89,000 |
| Sep 24, 2026 | 49 days ago | Price Reduced : $-900 (-0.9%) | $99,000 |
| Aug 19, 2026 | 85 days ago | Price Reduced : $-30,000 (-23.09%) | $99,900 |
| Jun 27, 2026 | 138 days ago | New on market | $129,900 |</content>
</result>
---


### Turn 57 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [$130,000](https://memphis-homes-for-sale.myerscobbrealtors.com/home-search/listings/8145729632916943205-1120-DONELSON-DR)
2. [Gragg Rd, Unincorporated, TN 38053 | MLS 10214787 | Listing Information | John Green & Company](https://www.johngreen.com/landlots-for-sale/Gragg-Rd-Unincorporated-TN-38053-428377349)
3. [9021 E Planters View Cv, Memphis, TN 38133 | MLS 10216811 | Listing Information | John Green & Company](https://www.johngreen.com/landlots-for-sale/9021-E-Planters-View-Cv-Memphis-TN-38133-429510186)
4. [Don’t Miss This Memphis Area Home | Buy with Leading Agent Edwin Scruggs](https://www.bhhstaliesyn.com/property-search/detail/104/10225957/597-chelsea-meadow-cv-unincorporated-tn-38028/)
5. [272 N Monterey Farms Cv, Unincorporated, TN 38017 | MLS 10223936 | Listing Information | John Green & Company](https://www.johngreen.com/landlots-for-sale/272-N-Monterey-Farms-Cv-Unincorporated-TN-38017-434272635)

Synthesis:
Best matches: 1120 Donelson Dr, Unicorp/Eads—2 acres, $130,000, two septic systems and utilities available [1]. Gragg Rd, Unincorporated—2 acres, $180,000, electricity and a septic tank already in place [2]. 9021 E Planters View Cv, Bartlett—2.04 acres, $185,000, electricity available and septic tank [3]. 597 Chelsea Meadow Cv is $219,000 with septic/electricity, but it is a gated community, so it does not meet the no-HOA requirement [4].

Highlights:
<result id="1">
<title>$130,000</title>
<url>https://memphis-homes-for-sale.myerscobbrealtors.com/home-search/listings/8145729632916943205-1120-DONELSON-DR</url>
<content>All photos

# $130,000

1120 DONELSON DR, Unicorp/Eads TN, 38028

Lot size2 Acres

Property typeLand

#### Overview

Active

Listed Apr 17, 2026

Updated 2 weeks ago

This 2-acre parcel offers a great opportunity to enjoy peaceful rural living while still being just a short drive from everyday conveniences. The property is equipped with all available utilities, including 2 septic systems, making it ready for your vision—whether you’re looking to build, place a new home, or invest. A mobile home is currently situated on the property and is being given no value, allowing you a clean slate to make it your own. Located in desirable Fayette County, you’ll also benefit from low county taxes. Perfect for those seeking space, privacy, and potential.

Myers Cobb Realtors®

...

Listed by Anna Bishop with Crye-Leike, Inc., REALTORS
Listing Contact: 901-573-2832 

The IDX display contains information sourced from the Memphis Area Association of REALTORS® as of 10/24/2026. This data is intended solely for personal, non-commercial use and is not to be utilized for any other purposes except to identify potential properties for purchase. Although the MLS data displayed is typically considered reliable, it is not guaranteed to be accurate by the MLS. Buyers are responsible for verifying the accuracy of all information and are advised to conduct their own investigations or seek professional assistance. Other sources besides the Listing Agent may have contributed to the MLS data presented. Unless expressly specified in writing, the Broker/Agent has not confirmed any information obtained from external sources. The Broker/Agent may or may not have acted as the Listing and/or Selling Agent and cannot guarantee the accuracy of property locations displayed on any map. Any compensation offers are solely made to participants of the MLS where the listing is registered. Some or all of the listings displayed may not belong to the firm whose website is being visited. Listing content and images Copyright 2026 Memphis Area Association of REALTORS®. Information provided is for the consumer’s personal, non-commercial use and may not be used for any purpose other than to identify prospective properties consumers may be interested in purchasing. Do not rely upon listing data without independently verifying it.</content>
</result>

<result id="2">
<title>Gragg Rd, Unincorporated, TN 38053 | MLS 10214787 | Listing Information | John Green & Company</title>
<url>https://www.johngreen.com/landlots-for-sale/Gragg-Rd-Unincorporated-TN-38053-428377349</url>
<content># Gragg Rd Unincorporated, TN 38053 

 Land Residence

 2 Acre Lot

 $180,000 

 

See All 5 Photos

 Courtesy: Kathryn C McGowan - Covington Realty & Auction LLC 901-476-8336 

#### Description for Gragg Rd Unincorporated, TN 38053 

LOCATION, LOCATION, LOCATION! This corner lot has approximately 540' of frontage along Austin Peay Hwy. The lot already has gas, water, electricity and a septic tank in place. Owner has requested to MLGW that the guide wire on the pole running along the highway side be moved to run parallel with the highway. NOTE: Current owners did not install the septic tank, it has been there since they purchased the lot. The water meter, gas meter, and septic tank have been marked with orange paint/flags. Sign at corner coming soon!

#### Property Details 

 MLS# 10214787 Property Type Land Lot - Land, Other County Shelby 

 Lot Size 2 Acres 

 Water Public Water Sewer Septic Tank 

 Development 

 GRAGG ESTATES SEC B 

 Available Utilities 

 Electricity Available, Natural Gas Available, Phone Available 

 Other Utilities 

Natural Gas Available, Electricity Available, Phone Available 

 Exterior / Lot Features 

Zoning
: RESID

Additional Exterior/Lot Features
: Level, Wooded, Corner Lot.

 Financial Considerations 

 Tax/Property ID D0118 00324 Tax Amount $165

...

Source: Memphis Area Association of Realtors (MAAR). Data Calculation by Constellation1. 

$209,900 

7721 Arapaho Dr Millington, TN 38053 

3 bd 2 ba 1,496 sq. ft 

 Courtesy: Landon J Twisdale - Weichert, REALTORS-BenchMark 901-202-2000 

$275,990 

 Courtesy: Christina M Bandy - D R Horton Memphis 205-538-8747 

$309,990</content>
</result>

<result id="3">
<title>9021 E Planters View Cv, Memphis, TN 38133 | MLS 10216811 | Listing Information | John Green & Company</title>
<url>https://www.johngreen.com/landlots-for-sale/9021-E-Planters-View-Cv-Memphis-TN-38133-429510186</url>
<content># 9021 E Planters View Cv Memphis, TN 38133 

 Land Residence

 2.04 Acre Lot

 $185,000 

 

See All 7 Photos

 Courtesy: Steven Koleno - Beycome Brokerage Realty LLC 

#### Description for 9021 E Planters View Cv Memphis, TN 38133 

Ready to love where you live? 9021 Planter's View Cove is an absolutely stunning 2 acre lot in Bartlett's highly sought after neighborhood, Davies Plantation. Surrounded by mature trees, luxury homes, and exquisite hilltop views, the home site has already been professionally cleared, perk tested, and surveyed. Electrical and water are located at the street. Seize the opportunuty to build your dream home on this private, peaceful, and charming acreage!!

#### Property Details 

 MLS# 10216811 Property Type Land Lot - Land, Other County Shelby 

 Lot Size 2.04 Acres 

 Water Public Water Sewer Septic Tank 

 Development PLANTATION TRACE SEC 2 Available Utilities Electricity Available Other Utilities Electricity Available 

 Exterior / Lot Features 

Zoning
: RES

Additional Exterior/Lot Features
: Wooded, Corner Lot.

 Financial Considerations 

 Tax/Property ID B0150E E00005 Tax Amount $1,528

...

Courtesy: Diane S Peterson - Keller Williams 901-261-7900 

$539,900 

3851 Davies Manor Dr Bartlett, TN 38133 

5 bd 3.1 ba 3,422 sq. ft</content>
</result>

<result id="4">
<title>Don’t Miss This Memphis Area Home | Buy with Leading Agent Edwin Scruggs</title>
<url>https://www.bhhstaliesyn.com/property-search/detail/104/10225957/597-chelsea-meadow-cv-unincorporated-tn-38028/</url>
<content>Don’t Miss This Memphis Area Home | Buy with Leading Agent Edwin Scruggs

 

 

 

 

 

 Show All 13 Photos 

 For more information on this listing, contact us at: (901) 466-4004 (+19014664004) 

 Active 

 $219,000 

# 597 Chelsea Meadow Cv Unincorporated, TN 38028 

 Land Property Type 

 2.18 Acres 

 Shelby County 

 These are Lots in Shelby County, TN in a "Gated Community" with paved roads, water, electricity, & gas available at the Lots. The Lots are on septic systems, with the lots being 2, 3 acres. 

 MLS # 10225957 Monthly HOA N/A On Site 121 Days Last Updated 10/5/2026 

Scheduling is free, and you can cancel anytime.

 

### Berkshire Hathaway HomeServices Taliesyn 

(901) 466-4004 (+19014664004)

## Property Details

### Community Information 

 Address 597 Chelsea Meadow Cv, Unincorporated, TN 38028 Area 798A County Shelby City Unincorporated Subdivision Enclave At Sparkle Creek Ph2 Zip Code 38028 

### Property Features 

 Lot Size 2.18 Acres 

 Lot Dimensions 189X528 

 Lot Description Pond/Lake 

 Lot # 40 

 Shape Irregular 

 Topography Level, Wooded 

 Road Frontage Paved 

 Improvements Curbs and Gutters 

 Location Cove, Corner, Subdivision 

 Utilities Public Water, Septic Tank, Natural Gas 

 Zoning R 

 Directions EAST ON POPLAR FROM GERMANTOWN, LEFT ON HOUSTON LEVEE, RIGHT ON RALEIGH LAGRANGE, NEXT TO CANALES. LEFT ON PISGAH RD, LEFT INTO THE ENCLAVE AT SPARKLE CREEK. 

### Tax and Financial Info 

 Sales Type Normal Sale Annual County Tax $1,330

...

Unincorporated, TN 38028

- $219,000
- 2.18 Acres

 597 Chelsea Meadow Cv Unincorporated, TN 38028 

- $219,000
- 2.18 Acres</content>
</result>

<result id="5">
<title>272 N Monterey Farms Cv, Unincorporated, TN 38017 | MLS 10223936 | Listing Information | John Green & Company</title>
<url>https://www.johngreen.com/landlots-for-sale/272-N-Monterey-Farms-Cv-Unincorporated-TN-38017-434272635</url>
<content># 272 N Monterey Farms Cv Unincorporated, TN 38017 

 Land Residence

 2 Acre Lot

 $75,000 

 

See All 12 Photos

 Courtesy: Sabaria Dean - Fast Track Realty, LLC 901-767-8770 

#### Description for 272 N Monterey Farms Cv Unincorporated, TN 38017 

Two acres of prime land positioned along prestigious Monterey Road in an exclusive private community. This beautifully rolling parcel offers a scenic blend of open land and mature trees, providing natural privacy and timeless curb appeal with exclusive stone fence frontage. Located just moments from Spring Creek Golf Course - the perfect setting to build your dream home.

#### Property Details 

 MLS# 10223936 Property Type Land Lot - Land, Other County Shelby 

 Lot Size 2 Acres 

 Water Public Water Sewer Public Sewer, Septic Tank 

 Development MONTEREY FARMS SUBD PHASE 1 

 Exterior / Lot Features 

Zoning
: Res

Additional Exterior/Lot Features
: Level.

 Financial Considerations 

 Tax/Property ID D0223Y A00040 Tax Amount $1,231</content>
</result>
---


### Turn 58 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [819 Jama Way, Maryville, TN 37803 For Sale | REMAX](https://www.remax.com/tn/maryville/home-details/819-jama-way-maryville-tn-37803/15510944931356376420/M00000582/1333587)
2. [819 Jama Way, Maryville, TN 37803 - Mountaineer Realty, LLC.](https://mountaineerrealty.com/idx/819-Jama-Way-Maryville-TN-37803-mls_1333587/)
3. [819 Jama Way, Maryville, TN 37803, MLS# 1333587 - tnknox](https://www.realty.com/land-listings/1057209119/819-Jama-Way-Maryville-TN-37803)
4. [819 Jama Way, Maryville, TN 37803 | MLS #1333587](https://www.compass.com/homedetails/819-Jama-Way-Maryville-TN-37803/T5KR0_pid/)
5. [819 Jama Way, Maryville, 37803](https://www.bluefamilyrealty.com/property/1333587/)

Synthesis:
819 Jama Way, Maryville, TN 37803 is an active 5-acre vacant-land listing (MLS #1333587) priced at $154,900. It includes two ponds, a driveway, existing septic, and utility/electric infrastructure; the property is sold as-is. [1][2][3]

Highlights:
<result id="1">
<title>819 Jama Way, Maryville, TN 37803 For Sale | REMAX</title>
<url>https://www.remax.com/tn/maryville/home-details/819-jama-way-maryville-tn-37803/15510944931356376420/M00000582/1333587</url>
<content>$154,900

# 819 Jama Way, Maryville, TN 37803

5.00 acres

 zone

Status: Active

Listing Broker: Selling Tennessee Real Estate

...

TWO serene PONDS anchor the land, creating a TRANQUIL backdrop ideal for a personal retreat, homestead, or ... One HOME SITE is ready to build (previously had a manufactured home on this site), while a second site features a concrete pad and a nice place to build a TINY HOME into the bank offering a great VIEW of the second POND or flexibility for a guest home, CAMPER, MOBILE HOME, or a PRIVATE GET-AWAY with proper county approvals. Whether you're dreaming of a minimalist lifestyle, multi-home setup, or PEACEFUL escape from the city, this LAND welcomes it all with NO RESTRICTIONS, NO HOA, NO LIMITS (except County Zoning of course). The PONDS are EXCELLENT for attracting in local WILDLIFE. Enjoy the true NATURE of the GREAT SMOKY MOUNTAINS from the COMFORT of your own HOME. If you dream of a PEACEFUL ESCAPE that provides 100% PRIVACY and NOT remote from civilization, this could be your dream come true! This acreage is part of an 11 tract subdivision and sits to the rear being a quarter mile off the paved road!!!! ONLY 7 lots have homes on them (at last count) so it is a QUIET environment. The private road giving access is gravel and it is up to the property owners to work out maintenance of the road, There is NO recorded maintenance agreement that we are aware of. There is a leak somewhere in the water line but not sure where exactly it is. Property is sold as is. The restrictions have expired and no property owners in the subdivision attempted to renew at expiration. The weather head on the existing service pole is/was damaged by a fallen tree. The city water is turned off at the meter. The line has a leak that needs to be located and repaired. The septic tank has to pumped in order to be inspected by the local inspector. The seller left it full to show that the tank has no leaks. Buyer must hire a septic pumping service, next request the inspection in order to obtain any building permits. However if the buyer wishes to place a camper they only need to hook up. Property being sold as is.</content>
</result>

<result id="2">
<title>819 Jama Way, Maryville, TN 37803 - Mountaineer Realty, LLC.</title>
<url>https://mountaineerrealty.com/idx/819-Jama-Way-Maryville-TN-37803-mls_1333587/</url>
<content># 819 Jama Way, Maryville, TN 37803 (MLS# 1333587)

## 819 Jama Way, Maryville, TN 37803

$154,900

 

 Property Type: Lots & Acreage Lot Size (sq. ft.): 217,758 Status: Active 

 Current Price: $154,900 List Date: 3/21/2026 Last Modified: 10/10/2026</content>
</result>

<result id="3">
<title>819 Jama Way, Maryville, TN 37803, MLS# 1333587 - tnknox</title>
<url>https://www.realty.com/land-listings/1057209119/819-Jama-Way-Maryville-TN-37803</url>
<content>$154,900

# 819 Jama Way, Maryville, TN 37803 

OWNER/AGENT Private 5-Acre Retreat with pond and Just Minutes from Downtown Maryville. BUILD, bring your TINY HOME, CAMPER or MANUFACYTURED HOME and discover the rare freedom of 5 UNRESTRICTED ACRES tucked away in a peaceful, ultra-private setting yet only 10 minutes from desirable downtown Maryville and 15 minutes from the airport. This property perfectly blends SECLUSION with CONVENIENCE. TWO serene PONDS anchor the land, creating a TRANQUIL backdrop ideal for a personal retreat, homestead, or income-producing setup. With driveway, existing septic, utility water, and electricity on site, the heavy lifting is done. All you need to bring is your vision! (See VIRTUALLY STAGED PHOTOS to help you see what COULD BE!!!) Keep in mind that this is STRICTLY VACANT LAND being sold and the virtually placed Cabins are to help with your vision!!! There is a great VIEW from the top of the RIDGE should you decide to go up high and build on the top! Or just place a swing up there Property being sold AS-IS. One HOME SITE is ready to build (previously had a manufactured home on this site), while a second site features a concrete pad and a nice place to build a TINY HOME into the bank offering a great VIEW of the second POND or flexibility for a guest home, CAMPER, MOBILE HOME, or a PRIVATE GET-AWAY with proper county approvals. Whether you're dreaming of a minimalist lifestyle, multi-home setup, or PEACEFUL escape from the city, this LAND welcomes it all with NO RESTRICTIONS, NO HOA, NO LIMITS (except County Zoning of course). The PONDS are EXCELLENT for attracting in local WILDLIFE. Enjoy the true NATURE of the GREAT SMOKY MOUNTAINS from the COMFORT of your own HOME. If you dream of a PEACEFUL ESCAPE that provides 100% PRIVACY and NOT remote from civilization, this could be your dream come true! This acreage is part of an 11 tract subdivision and sits to the rear being a quarter mile off the paved road ONLY 7 lots have homes on them (at last count) so it is a QUIET environment. The private road giving access is gravel and it is up to the property owners to work out maintenance of the road, There is NO recorded maintenance agreement that we are aware of. There is a leak somewhere in the water line but not sure where exactly it is. Property is sold as is. The restrictions have expired and no property owners in the subdivision attempted to renew at expiration. The weather head on the existing service pole is/was damaged by a fallen tree. The city water is turned off at the meter. The line has a leak that needs to be located and repaired. The septic tank has to pumped in order to be inspected by the local inspector. The seller left it full to show that the tank has no leaks. Buyer must hire a septic pumping service, next request the inspection in order to obtain any building permits. However if the buyer wishes to place a camper they only need to hook up. Property being sold as is.

 Listing By: Regina Garner - Selling Tennessee Real Estate 

- MLS# 1333587
- Date Listed 03/20/2026 
- Days on Realty 228 Days 
- Bedrooms - 
- Bathrooms
- Lot Size 5 acres (217,758 sq. ft) 
- Subdivision Woodridge 
- County Blount County - 28</content>
</result>

<result id="4">
<title>819 Jama Way, Maryville, TN 37803 | MLS #1333587</title>
<url>https://www.compass.com/homedetails/819-Jama-Way-Maryville-TN-37803/T5KR0_pid/</url>
<content>819 Jama Way, Maryville, TN 37803 | MLS #1333587

819 Jama Way

Active

$159,900

217,800 Lot Size 5 Acres

# 819 Jama Way, Maryville, TN 37803

Est: $872/mo Get pre-approved

...

OWNER/AGENT Private 5-Acre Retreat with pond and Just Minutes from Downtown Maryville. BUILD, bring your TINY HOME, CAMPER or MANUFACYTURED HOME and discover the rare freedom of 5 UNRESTRICTED ACRES tucked away in a peaceful, ultra-private setting yet only 10 minutes from desirable downtown Maryville and 15 minutes from the airport. This property perfectly blends SECLUSION with CONVENIENCE. TWO serene PONDS anchor the land, creating a TRANQUIL backdrop ideal for a personal retreat, homestead, or income-producing... OWNER/AGENT Private 5-Acre Retreat with pond and Just Minutes from Downtown Maryville. BUILD, bring your TINY HOME, CAMPER or MANUFACYTURED HOME and discover the rare freedom of 5 UNRESTRICTED ACRES tucked away in a peaceful, ultra-private setting yet only 10 minutes from desirable downtown Maryville and 15 minutes from the airport. This property perfectly blends SECLUSION with CONVENIENCE. TWO serene PONDS anchor the land, creating a TRANQUIL backdrop ideal for a personal retreat, homestead, or income-producing setup. With driveway, existing septic, utility water, and electricity on site, the heavy lifting is done. All you need to bring is your vision! (See VIRTUALLY STAGED PHOTOS to help you see what COULD BE!) Keep in mind that this is STRICTLY VACANT LAND being sold and the virtually placed Cabins are to help with your vision! There is a great VIEW from the top of the RIDGE should you decide to go up high and build on the top! Or just place a swing up there Property being sold AS-IS. One HOME SITE is ready to build (previously had a manufactured home on this site), while a second site features a concrete pad and a nice place to build a TINY HOME into the bank offering a great VIEW of the second POND or flexibility for a guest home, CAMPER, MOBILE HOME, or a PRIVATE GET-AWAY with proper county approvals. Whether you're dreaming of a minimalist lifestyle, multi-home setup, or PEACEFUL escape from the city, this LAND welcomes it all with NO RESTRICTIONS, NO HOA, NO LIMITS (except County Zoning of course). The PONDS are EXCELLENT for attracting in local WILDLIFE. Enjoy the true NATURE of the GREAT SMOKY MOUNTAINS from the COMFORT of your own HOME. If you dream of a PEACEFUL ESCAPE that provides 100% PRIVACY and NOT remote from civilization, this could be your dream come true! This acreage is part of an 11 tract subdivision and sits to the rear being a quarter mile off the paved road! ONLY 7 lots have homes on them (at last count) so it is a QUIET environment. The private road giving access is gravel and it is up to the property owners to work out maintenance of the road, There is NO recorded maintenance agreement that we are aware of. There is a leak somewhere in the water line but not sure where exactly it is. Property is sold as is.

200 days on Market

- Listed by: Regina Garner • Selling Tennessee Real Estate

Last updated: 09/13/2026 04:41 PM • Source: KAARMLS, MLS#: 1333587

...

## Property History for 819 Jama Way

| Date | Event & Source | Price | Appreciation |
| --- | --- | --- | --- |
| Aug 26, 2026 | Price Change KAARMLS #1333587 | $159,900 | — |
| Jul 29, 2026 | Price Change KAARMLS #1333587 | $164,900 | — |
| Jun 19, 2026 | Price Change KAARMLS #1333587 | $174,900 | — |
| May 30, 2026 | Price Change KAARMLS #1333587 | $179,900 | — |
| Mar 20, 2026 | Listed (Active) KAARMLS #1333587 | $184,900 | — |
| Mar 23, 2011 | Closed (Public Record) Public Record #464796794 | $65,000 | — |

...

819 Jama Way is a 5 ac of land for sale in Maryville, TN 37803. This property was listed for sale on March 21, 2026 by Selling Tennessee Real Estate, it's currently listed at $159,900. It has been on the market for a total of 200 days and was last sold on March 23, 2011. This listing's school district is Blount County School District. Nearby sc</content>
</result>

<result id="5">
<title>819 Jama Way, Maryville, 37803</title>
<url>https://www.bluefamilyrealty.com/property/1333587/</url>
<content># 819 Jama Way, Maryville, TN 37803

: $154,900

 

## Show Photos

List Price

$154,900

Price Change

▼ $5,000 1791656039

MLS#

Status

ACTIVE

Type

Land

City

Maryville

County

Blount

Lot Size

217,758</content>
</result>
---


### Turn 59 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [1200 River Rd Clarksville TN - MLS #3169911](https://www.nashvillesmls.com/listing/3169911-1200-river-rd-clarksville-tn-37040/)
2. [5904 DAVIS HOLLOW RD, FRANKLIN, TN 37064 | REMAX](https://www.remax.com/tn/franklin/home-details/5904-davis-hollow-rd-franklin-tn-37064/9414447943619628399/M00000574/2807344)
3. [2090 Strickland Dr, Murfreesboro, TN 37127](https://www.compass.com/homedetails/2090-Strickland-Dr-Murfreesboro-TN-37127/TOC6B_pid/)
4. [0 Cross Keys   College Grove, TN 37046](https://thetaylorhomegroup.com/listing-detail/1163401868/0-Cross-Keys-College-Grove-TN)
5. [9400 Franklin Road W, Murfreesboro, TN 37128 - MLS# 3545980 - Coldwell Banker](https://www.coldwellbanker.com/tn/murfreesboro/9400-franklin-rd/lid-P00800000HH5yEw4WgqSldMUrnoaoeSw5h7JbtiW)

Synthesis:
Best match: 1200 River Rd, Clarksville—15.7 acres, $200,000, active, with septic, well, and electricity already installed [1]. In Franklin, 5904 Davis Hollow Rd is active at $108,500 with existing septic and new electricity, but only 0.65 acres [2]. No Murfreesboro listing meets the price cap: the 5-acre septic lot is $399,000 and closed [3].

Highlights:
<result id="1">
<title>1200 River Rd Clarksville TN - MLS #3169911</title>
<url>https://www.nashvillesmls.com/listing/3169911-1200-river-rd-clarksville-tn-37040/</url>
<content>1200 River Rd Clarksville

...

# 1200 River Rd Clarksville TN - MLS #3169911

(615) 301-1650: MLS #3169911 Official listing information! Cumberland Heights Rural neighborhood - 1200 River Rd located in Clarksville TN 37040, priced at $200000, with 0 bedrooms.

The Ashton Real Estate Group of RE/MAX Advantage

- Office(615) 603-3602
- SHOWINGS(615) 988-6252

 Click to Call 615 603 3602 (16156033602) 

# 1200 River Rd, Clarksville TN 37040 

## $200,000 

## Status: For Sale 

### Listing Information

### Listing Information

- MLS #: 3169911

## Description of 1200 River Rd, Clarksville

A rare opportunity to own 15.7 acres along the Cumberland River, where vision meets possibility at 1200 River Rd. Located outside of city limits, the property benefits from no city taxes while still offering convenient access - just 1 mile to Liberty Park and the Clarksville Marina, 3 miles to Downtown Clarksville, and less than an hour to Downtown Nashville. The existing home is not warranted, but is the ideal setting for a custom-built home. The homesite is not located in a flood area, offering added confidence for future construction. Septic, well, and electricity are already in place, allowing for a more streamlined building process. Dream big!

...

### Financials

- Price$200,000
- Tax Amount$1,040
- Gas Paid By N
- Electric Paid By N
- Zoning R-1 AG

### Community Information

- Address 1200 River Rd
- Subdivision Cumberland Heights Rural
- City Clarksville
- County Montgomery County, TN
- State TN
- Zip Code 37040

### Amenities

- View Bluff, River
- Is Waterfront Yes
- Sewer Septic Tank
- Water Source Well

...

### Additional Information

- Date Listed April 8th, 2026
- Days on Market 195
- Zoning R-1 AG
- Is Auction N</content>
</result>

<result id="2">
<title>5904 DAVIS HOLLOW RD, FRANKLIN, TN 37064 | REMAX</title>
<url>https://www.remax.com/tn/franklin/home-details/5904-davis-hollow-rd-franklin-tn-37064/9414447943619628399/M00000574/2807344</url>
<content>5904 DAVIS HOLLOW RD, FRANKLIN, TN 37064 | REMAX

$108,500

# 5904 DAVIS HOLLOW RD, FRANKLIN, TN 37064

0.65 acres

Residentia zone

Listed by Homecoin.com, Jonathan Minerick 8884002513

Status: Active

## Property description for 5904 Davis Hollow Rd, Franklin, TN 37064

Leiper’s Fork lot, just under an acre. It had a mobile home prior, so the lot is grandfathered in. There is an existing septic, new electricity that was placed on property and it was soil tested with usable soil. A survey and title search were also done for me. There may be the possibility of having a 2 bedroom by the report I received, buyer would have to verify. I also thought about placing a nice mobile home, barn, yurt, or houseboat to Airbnb. Water would have to be connected to a provider in the county or inquire about a well. I have reports that I can provide, a survey was already done with the soil scientist report. The deed is clear through the title company. Taxes are paid. It has a driveway that is shared with a neighbor that lives behind it on 7 plus acres. If you drive by, please, Do NOT DISTURB HIM and DO NOT PARK in the DRIVEWAY. Perimeters are to the back shed and where the fence wire runs on the right side of the driveway.

### QUICK OVERVIEW

- None
- None
- 466 Days on website
- 0.65 acres lot

### BUILDING AND CONSTRUCTION

Property Type

Land

### EXTERIOR AND LOT

Lot Features

Level

Lot Size Acres

0.65

Lot Size Square Feet

28314

Lot Size Units

Acres

Zoning

Residentia</content>
</result>

<result id="3">
<title>2090 Strickland Dr, Murfreesboro, TN 37127</title>
<url>https://www.compass.com/homedetails/2090-Strickland-Dr-Murfreesboro-TN-37127/TOC6B_pid/</url>
<content>2090 Strickland Dr, Murfreesboro, TN 37127

Listed By Compass Active Under Contract Listed By Compass Active Under Contract

8 Photos 1/8

Contract Out

$399,000

218,235 Lot Size 5.01 Acres

# 2090 Strickland Dr, Murfreesboro, TN 37127

Est: $2,130/mo Get pre-approved

View listing location on map

home_work Land Property Type

resize 5.01 acres Lot Size

## Description

Rare opportunity to own 5 beautiful acres on a quiet road with endless possibilities. This unique property already has a septic system installed with a 3-bedroom permit in place, making it ready for your future home, barndominium, church facility or recreational retreat. A large pavilion with two restrooms provides the perfect space for gatherings, events, or weekend enjoyment. The property offers a private setting while backing up to I-24 for convenient access to nearby shopping, dining, and commuting... Rare opportunity to own 5 beautiful acres on a quiet road with endless possibilities. This unique property already has a septic system installed with a 3-bedroom permit in place, making it ready for your future home, barndominium, church facility or recreational retreat. A large pavilion with two restrooms provides the perfect space for gatherings, events, or weekend enjoyment. The property offers a private setting while backing up to I-24 for convenient access to nearby shopping, dining, and commuting routes. Whether you're looking to build now or invest for the future, this property is full of potential.

...

- Taxes: $1 / year
- MLS Type: Land
- County: Rutherford County

...

### Building Information

- Lot Size: 5.01 AC

...

Lot Information

- Current Use: Residential
- Lot Features: Cleared, Cul-De-Sac

- Lot Size Units: Acres
- Parcel Number: 126 00101 R0077237
- Road Surface Type: Paved
- Lot Size Area: 5.01

Property and Assessments

- Documents Count: 1
- Possession: Close Of Escrow

- Property Attached: No
- Senior Community: No

Utilities

- Cooling: No
- Heating: No

- Sewer: Septic Tank
- Utilities: Water Available
- Water Source: Public

...

## Property History for 2090 Strickland Drive

| Date | Event & Source | Price | Appreciation |
| --- | --- | --- | --- |
| Sep 15, 2026 | Closed (Public Record) Public Record #1950033572 | $360,000 | — |
| Aug 29, 2026 | Contract - Showing REALTRACS #3234898 | | — |
| Aug 15, 2026 | Price Change REALTRACS #3234898 | $399,000 | — |
| Jun 11, 2026 | Listed (Active) REALTRACS #3234898 | $499,000 | — |

...

#### Lot Size

218,236 SqFt

#### Style

Governmental / Public Use

#### Year Built

2014

#### Year Renovated

2014

#### County</content>
</result>

<result id="4">
<title>0 Cross Keys   College Grove, TN 37046</title>
<url>https://thetaylorhomegroup.com/listing-detail/1163401868/0-Cross-Keys-College-Grove-TN</url>
<content>Homes for sale - 0 Cross Keys, College Grove, TN 37046 – MLS#289060...

# 0 Cross Keys College Grove, TN 37046

Active

UPDATED:

$ 1,499,000

0 Cross Keys College Grove, TN 37046

Save

Share Schedule a Tour

Home > --

TN > College Grove> White

REQUEST A TOUR If you would like to see this home without being there in person, select the "Virtual Tour" option and your agent will contact you to discuss available opportunities.

In-PersonVirtual Tour

Schedule a Tour

### Ryan Taylor

ryan@thetaylorhomegroup.com+1(615) 519-0855

Listed by Heather Williamson • Always Home Real Estate

$ 1,499,000

Est. payment | -/mo

15.1 Acres Lot

---

Save

$ 1,499,000

Est. payment | -/mo

Save

15.1 Acres Lot

## Key Details

Property Type Vacant Land

Listing Status Active

Purchase Type For Sale

Subdivision White

MLS Listing ID 2890607

HOA Y/N No

Annual Tax Amount $3,750

Lot Size 15.100 Acres

Acres 15.1

Property Description

PERFECT MULTIPLE CUSTOM HOME SITE(S) OPPORTUNITY - Discover the perfect opportunity to call the highly desirable College Grove community home with the many sounds of nature that comes with countryside living, rural tranquility, and luxury living meeting modern convenience to amenities. Perfectly situated in the top-rated Williamson County school district where property values are steadily increasing year after year while centrally located minutes from Franklin, Murfreesboro & Nashville. This spacious 15 acres of sub-dividable prime land is packed with mature hardwoods providing a variety of multiple home sites, each with their own distinct feel. The adjoining large private parcels provides for a more open and spacious feel you're looking for and offers the perfect opportunity with ample wood acreage for deer hunting in your own backyard. This rare 3-in-1 opportunity is mostly flat and squared providing the perfect layout for three distantly different types of private homesites each separated by its own natural treescapes. The rear of the parcel gently slopes for a beautiful wooded private homesite with a view, the middle portion provides a smaller meadow and secluded home site, while the road frontage portion allows for a larger span of meadow for all your outdoor plans including gardening, pool, and countless outdoor activities. For the investor minded, this opportunity allows for subdividing now or later with the opportunity of reselling one, two, or all of the tracks for instant equity. The rare 475' of road frontage allows for many design options. City water and electric accessibility at road. The owner is providing an extra bonus to expedite your home build with the septic soil work for permitting in process. Be sure to view the road frontage video showing perfect flat front home building site with the beautiful tree line in rear. The left of the property is lined with beautiful black fencing. CoBrokeredw/Benchmark Investors Group.SEE DRONE VIDEOS

...

## Interior

...

## Exterior

Utilities Available Water Available

View Y/N false

Private Pool false

## Building

Lot Description Private, Sloped, Views, Wooded

Sewer Septic Tank

Water Public</content>
</result>

<result id="5">
<title>9400 Franklin Road W, Murfreesboro, TN 37128 - MLS# 3545980 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/tn/murfreesboro/9400-franklin-rd/lid-P00800000HH5yEw4WgqSldMUrnoaoeSw5h7JbtiW</url>
<content>9400 Franklin Road W, Murfreesboro, TN 37128 - MLS# 3545980 - Coldwell Banker

See 7 photos

9400 Franklin Road W, 

Murfreesboro, TN 37128

# $1,749,000

Bed

Bath

# -

Sq Ft

# 25.37

Acres (Lot)

# Land

Active

Listed by

Maverick Green

Beal Properties LLC.

615-513-6022

Last updated:

October 8, 2026, 02:43 PM

MLS#

Source:

NASHVILLE

# About This Land

9400 Franklin Road W

Opportunities abound on this 25 acre tract containing 4.45 acres of commercial land and 20.92 acres of residential land! Multiple soil sites already identified with the potential for multiple home sites and/or commercial uses. Adjacent properties are zoned residential and commercial, so rezoning all or part of this property to fit your vision is a possibility with ample soils for commercial or residential needs. Property has NOT been studied for STEP septic, only for traditional septic. Open pastures, wooded acreage, and endless opportunities folks! See media for more details on soils maps and zoning uses. *CS zoned 4.45 acres *RM zoned 20.92 acres</content>
</result>
---


### Turn 60 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.deselmsrealestate.com/homes/658-Corvin-Road-NE/Cleveland/TN/37323/178209443/"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.thfre.com/property/3304285/"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.johngreen.com/landlots-for-sale/Gragg-Rd-Unincorporated-TN-38053-428377349"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://memphis-homes-for-sale.myerscobbrealtors.com/home-search/listings/8145729632916943205-1120-DONELSON-DR"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.nashvillesmls.com/listing/3169911-1200-river-rd-clarksville-tn-37040/"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"explanation":"Find a current primary listing URL for the Clarksville river tract with septic and electric in place.","search_term":"1200 River Rd Clarksville TN 37040 RealTracs 3169911 Active 2026"}

### Turn 61 (Function)
[tool_response]
# Content from https://www.deselmsrealestate.com/homes/658-Corvin-Road-NE/Cleveland/TN/37323/178209443/

Page image: https://bt-photos.global.ssl.fastly.net/nashville/1280_boomver_1_RTC3251299-0.jpg

658 Corvin Road NE, Cleveland, TN 37323 (MLS #RTC3251299) :: DeSelms Team Zeitlin Sotheby’s International Realty

# 658 Corvin Road NE 

 Cleveland, TN 37323 

- $88,500
- STATUS: Active 
- ON SITE: 142 Days 
- MLS #: RTC3251299

 Price Reduced 

 UPDATED: 70 min ago 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

## Description

Private and secluded 2.9 acres of unrestricted land with electric, water meter, and a 3-bedroom septic system already in place. Enjoy the best of both worlds with partially cleared acreage, mature trees for shade and seclusion, and a natural running stream. A singlewide mobile home sits on the land and is being sold at no value, offering a potential teardown or replacement site. A current storage building with power provides immediate utility for tools, equipment, or on-site projects.

 $88,500 

- 0

BEDS
- 2.9

ACRES
- 0

BATHS
- 0

1/2 BATHS

Neighborhood: Corvin Road Homesite 

Type: Vacant Land / Lots

County: Bradley 

### School Information

 Elementary School: Michigan Avenue Elementary School 

 Middle School: Ocoee Middle School 

 High School: Walker Valley High School 

### Description

Private and secluded 2.9 acres of unrestricted land with electric, water meter, and a 3-bedroom septic system already in place. Enjoy the best of both worlds with partially cleared acreage, mature trees for shade and seclusion, and a natural running stream. A singlewide mobile home sits on the land and is being sold at no value, offering a potential teardown or replacement site. A current storage building with power provides immediate utility for tools, equipment, or on-site projects.

- ### Exterior Features

| Lot Features | Wooded |
| --- | --- |
| Parking Total | 0 |
| Road Frontage Type | County Road |
| Road Surface Type | Gravel |
| Topography | Wooded |
| View YN | No |
| Waterfront YN | No |
- ### Interior Features

| Cooling YN | No |
| --- | --- |
| Heating YN | No |
- ### Property Features

| Association YN | No |
| --- | --- |
| Building Area Total | 0 |
| Buyer Financing | Conventional Other |
| Inclusions | Land and Buildings |
| Lot Size Area | 2.9 |
| Other Equipment | Other |
| Pool Private YN | No |
| Property Attached YN | No |
| Senior Community YN | No |
| Sewer | Septic Tank |
| Special Listing Conditions | Standard |
| Tax Annual Amount | 188 |
| Water Source | Public |
| Zoning | FAR |

### Listing History

| Date | Days Ago | Event | New Price |
| --- | --- | --- | --- |
| Nov 13, 2026 | 4 days ago | Price Reduced : $-500 (-0.56%) | $88,500 |
| Oct 28, 2026 | 20 days ago | Price Reduced : $-10,000 (-10.1%) | $89,000 |
| Sep 24, 2026 | 54 days ago | Price Reduced : $-900 (-0.9%) | $99,000 |
| Aug 19, 2026 | 90 days ago | Price Reduced : $-30,000 (-23.09%) | $99,900 |
| Jun 27, 2026 | 143 days ago | New on market | $129,900 |

- Click to Interact

 Starting Address 

 Listing Address 

658 Corvin Road NE, Cleveland, TN, 37323

 Directions 
- 

Elementary School: Michigan Avenue Elementary School

Middle School: Ocoee Middle School

High School: Walker Valley High School

###### Property Description

 Private and secluded 2.9 acres of unrestricted land with electric, water meter, and a 3-bedroom septic system already in place. Enjoy the best of both worlds with partially cleared acreage, mature trees for shade and seclusion, and a natural running stream. A singlewide mobile home sits on the land and is being sold at no value, offering a potential teardown or replacement site. A current storage building with power provides immediate utility for tools, equipment, or on-site projects. 

Exterior Features

 Lot Features Wooded Parking Total 0 Road Frontage Type County Road Road Surface Type Gravel Topography Wooded View YN No Waterfront YN No 

Interior Features

 Cooling YN No Heating YN No 

Property Features

 Association YN No Building Area Total 0 Buyer Financing ConventionalOther Inclusions Land and Buildings Lot Size Area 2.9 Other Equipment Other Pool Private YN No Property Attached YN No Senior Community YN No Sewer Septic Tank Special Listing Conditions Standard Tax Annual Amount 188 Water Source Public Zoning FAR 

DeSelms Team Zeitlin Sotheby’s International Realty

4301 Hillsboro Rd Ste. 100

Nashville TN, 37215

DeSelms Team Zeitlin Sotheby’s International Realty 4301 Hillsboro Rd Ste. 100 Nashville TN, 37215 Office - 615-550-5565 (1-615-550-5565) Direct - 615-567-5507 (1-615-567-5507)

### Turn 62 (Function)
[tool_response]
# Content from https://www.thfre.com/property/3304285/

Page image: https://property-images.realgeeks.com/tnrealtrac/27913f465811ef6b7cced484ea755614.jpg

2523 Baptist Church Rd, Culleoka, 38451

# 2523 Baptist Church Rd, Culleoka, TN 38451

: $274,000

 

## Show Photos

List Price

$274,000

Status

ACTIVE

Days on Market

118

MLS#

3304285

Subtype

Land

Lot Size

329,313

Acres

7.56

Subdivision

Rural

 (731) 407-4107 

### Property Description

Two septic sites ready to build. Discover your own little slice of heaven in Culleoka! This 7.56-acre property offers the perfect balance of beauty and convenience, with electric, water, and septic already in place-making it truly ready to build. Whether you're dreaming of your forever home, a weekend retreat, or a peaceful escape surrounded by Tennessee countryside, this land has endless potential. With open space, natural charm, and stunning views, it's a rare opportunity to create your dream lifestyle on acreage that's already prepared tor you.

(731) 407-4107 (//(731) 407-4107)

### Additional Information

Zoning

Res

Elementary School

Culleoka Unit School

Middle School

Culleoka Unit School

High School

Culleoka Unit School

Does not include any taxes or fees. Please consult a financial professional. Calculator source: Real Geeks

 Listing courtesy of Realty One Group Music City. 

Tennessee Home & Farm Real Estate 1304 East Wood St., Paris, Tennessee 38242 (731) 407-4107

1304 East Wood St., Paris, Tennessee 38242

### Turn 63 (Function)
[tool_response]
# Content from https://www.johngreen.com/landlots-for-sale/Gragg-Rd-Unincorporated-TN-38053-428377349

Page image: https://photos.prod.cirrussystem.net/778/23ad1d87831d81d85237e04d7afdb314/2423110608.jpeg

# Gragg Rd Unincorporated, TN 38053 

 Land Residence

 2 Acre Lot

 $180,000 

 

See All 5 Photos

 Courtesy: Kathryn C McGowan - Covington Realty & Auction LLC 901-476-8336 

#### Description for Gragg Rd Unincorporated, TN 38053 

LOCATION, LOCATION, LOCATION! This corner lot has approximately 540' of frontage along Austin Peay Hwy. The lot already has gas, water, electricity and a septic tank in place. Owner has requested to MLGW that the guide wire on the pole running along the highway side be moved to run parallel with the highway. NOTE: Current owners did not install the septic tank, it has been there since they purchased the lot. The water meter, gas meter, and septic tank have been marked with orange paint/flags. Sign at corner coming soon!

#### Property Details 

 MLS# 10214787 Property Type Land Lot - Land, Other County Shelby 

 Lot Size 2 Acres 

 Water Public Water Sewer Septic Tank 

 Development 

 GRAGG ESTATES SEC B 

 Available Utilities 

 Electricity Available, Natural Gas Available, Phone Available 

 Other Utilities 

Natural Gas Available, Electricity Available, Phone Available 

 Exterior / Lot Features 

Zoning
: RESID

Additional Exterior/Lot Features
: Level, Wooded, Corner Lot.

 Financial Considerations 

 Tax/Property ID D0118 00324 Tax Amount $165 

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

 Source: Memphis Area Association of Realtors (MAAR). Data Calculation by Constellation1. 

$209,900 

7721 Arapaho Dr Millington, TN 38053 

3 bd 2 ba 1,496 sq. ft 

 Courtesy: Landon J Twisdale - Weichert, REALTORS-BenchMark 901-202-2000 

$275,990 

 Courtesy: Christina M Bandy - D R Horton Memphis 205-538-8747 

$309,990 

 Information is deemed reliable but is not guaranteed. 

### Office

 50 North Main Suite 101, Collierville, TN 38017 Directions 

 (800) 772-2053 Email Us

### Turn 64 (Function)
[tool_response]
# Content from https://memphis-homes-for-sale.myerscobbrealtors.com/home-search/listings/8145729632916943205-1120-DONELSON-DR

Page image: https://zimg.paragon.ice.com/ParagonImages/Property/PL/MAAR/10219551/0/0/0/5c92ce44bc611c63ff44f98097220793/1/143fbe8fa44ba42a059dc6106d8347ea/10219551-13654cd0-8d0e-4b26-a82d-9ccfca21b91c.JPG

All photos

# $130,000

1120 DONELSON DR, Unicorp/Eads TN, 38028

Lot size2 Acres

Property typeLand

#### Overview

Active

Listed Apr 17, 2026

Updated 3 weeks ago

This 2-acre parcel offers a great opportunity to enjoy peaceful rural living while still being just a short drive from everyday conveniences. The property is equipped with all available utilities, including 2 septic systems, making it ready for your vision—whether you’re looking to build, place a new home, or invest. A mobile home is currently situated on the property and is being given no value, allowing you a clean slate to make it your own. Located in desirable Fayette County, you’ll also benefit from low county taxes. Perfect for those seeking space, privacy, and potential.

Myers Cobb Realtors®

Request a tourContact agent

Contact agentRequest a tour

Listed by Anna Bishop with Crye-Leike, Inc., REALTORS
Listing Contact: 901-573-2832 

The IDX display contains information sourced from the Memphis Area Association of REALTORS® as of 10/24/2026. This data is intended solely for personal, non-commercial use and is not to be utilized for any other purposes except to identify potential properties for purchase. Although the MLS data displayed is typically considered reliable, it is not guaranteed to be accurate by the MLS. Buyers are responsible for verifying the accuracy of all information and are advised to conduct their own investigations or seek professional assistance. Other sources besides the Listing Agent may have contributed to the MLS data presented. Unless expressly specified in writing, the Broker/Agent has not confirmed any information obtained from external sources. The Broker/Agent may or may not have acted as the Listing and/or Selling Agent and cannot guarantee the accuracy of property locations displayed on any map. Any compensation offers are solely made to participants of the MLS where the listing is registered. Some or all of the listings displayed may not belong to the firm whose website is being visited. Listing content and images Copyright 2026 Memphis Area Association of REALTORS®. Information provided is for the consumer’s personal, non-commercial use and may not be used for any purpose other than to identify prospective properties consumers may be interested in purchasing. Do not rely upon listing data without independently verifying it.

©2026 Memphis Area Association of REALTORS® all rights reserved.

Data last updated on 10/24/2026 at 3:45 AM UTC

Powered by Luxury Presence

### Turn 65 (Function)
[tool_response]
Error fetching URL https://www.nashvillesmls.com/listing/3169911-1200-river-rd-clarksville-tn-37040/: Error fetching URL, status code: 404 Not Found

### Turn 66 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [1200 River Rd Clarksville, TN 37040](https://www.realtracs.com/listings/6695165/address/1200-river-rd-clarksville-tn-37040)
2. [1200 River Rd Clarksville TN - MLS #3169911](https://www.nashvillesmls.com/listing/3169911-1200-river-rd-clarksville-tn-37040/)
3. [1200 River Rd, Clarksville, TN 37040 | MLS #3169911](https://www.compass.com/homedetails/1200-River-Rd-Clarksville-TN-37040/SUYQQ_pid/)
4. [1200 River Rd, Clarksville, TN 37040 | MLS #3169911 | Zillow](https://www.zillow.com/homedetails/1200-River-Rd-Clarksville-TN-37040/41857875_zpid/)
5. [1200 River Rd, Clarksville, TN 37040 | MLS# 3169911 | Redfin](https://www.redfin.com/TN/Clarksville/1200-River-Rd-37040/home/143401610)

Synthesis:
1200 River Rd, Clarksville, TN 37040 (RealTracs MLS #3169911) is active and listed for $200,000. It is a 15.7-acre residential lot in Cumberland Heights Rural, zoned R-1 AG, with river frontage, well, septic, and electricity. The price was reduced from $219,800 on June 8, 2026. [1][2]

Highlights:
<result id="1">
<title>1200 River Rd Clarksville, TN 37040</title>
<url>https://www.realtracs.com/listings/6695165/address/1200-river-rd-clarksville-tn-37040</url>
<content>1200 River Rd Clarksville, TN 37040

### Listing Reported

Photo Gallery 1200 River Rd 

 Gallery 

Documents

1200 River Rd

 $200,000 $12,739/acre

 For Sale 

#### 1200 River Rd Clarksville, TN 37040 

 15.700 Acres 

Directions: From downtown Clarksville, turn left on N Riverside Dr. Right on Cumberland Dr. Right on Zinc Plant Rd. Left on River Rd. 1200 River Rd will be on the right. 

 $200,000 $12,739/acre

 For Sale 

#### 1200 River Rd Clarksville, TN 37040 

 15.700 Acres 

- MLS

3169911
- Status

Active
- County

Montgomery County, TN
- Development

Cumberland Heights Rural
- Zoning

R-1 AG
- Type

Residential Lot
- Annual Taxes

 $1,040 | 078 12200 000
- Days On Market

199
- Source

 Realtracs 

Public Remarks: A rare opportunity to own 15.7 acres along the Cumberland River, where vision meets possibility at 1200 River Rd. Located outside of city limits, the property benefits from no city taxes while still offering convenient access - just 1 mile to Liberty Park and the Clarksville Marina, 3 miles to Downtown Clarksville, and less than an hour to Downtown Nashville. The existing home is not warranted, but is the ideal setting for a custom-built home. The homesite is not located in a flood area, offering added confidence for future construction. Septic, well, and electricity are already in place, allowing for a more streamlined building process. Dream big! 

Directions: From downtown Clarksville, turn left on N Riverside Dr. ... Left on River Rd. 1200 River Rd will be on the right.

...

- Listing Detail 

 Exclusive Right To Sell / Standard 
- Deed Book / Page 

 2445 / 5383 
- Financing 

 Land Contract, Other 

- List Date 

 2/16/26 
- Original List Price 

 $219,800 

- Listing Detail 

 Exclusive Right To Sell / Standard 
- Deed Book / Page 

 2445 / 5383 
- Financing 

 Land Contract, Other 
- List Date 

 2/16/26 
- Original List Price

...

1200 River Rd Clarksville, TN 37040

| Date | Event | Price | DOM | | | | |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 06/08/2026 | Price: -$19,800 06/08/2026 (DOM: 60) | $200,000 | 60 | 04/08/2026 | Active 04/08/2026 (DOM: 0) | $219,800 | 0 |

| 06/08/2026 | Price: -$19,800 06/08/2026 (DOM: 60) | $200,000 | 60 | 04/08/2026 | Active 04/08/2026 (DOM: 0) | $219,800 | 0 |
| --- | --- | --- | --- | --- | --- | --- |

...

Based on the current listing status, showings cannot currently be scheduled for this listing. Contact the listing agent for more information.</content>
</result>

<result id="2">
<title>1200 River Rd Clarksville TN - MLS #3169911</title>
<url>https://www.nashvillesmls.com/listing/3169911-1200-river-rd-clarksville-tn-37040/</url>
<content>1200 River Rd Clarksville TN - MLS #3169911

# 1200 River Rd Clarksville TN - MLS #3169911

(615) 301-1650: MLS #3169911 Official listing information! Cumberland Heights Rural neighborhood - 1200 River Rd located in Clarksville TN 37040, priced at $200000, with 0 bedrooms.

The Ashton Real Estate Group of RE/MAX Advantage

...

# 1200 River Rd, Clarksville TN 37040 

## $200,000 

## Status: For Sale 

### Listing Information

### Listing Information

- MLS #: 3169911

## Description of 1200 River Rd, Clarksville

A rare opportunity to own 15.7 acres along the Cumberland River, where vision meets possibility at 1200 River Rd. Located outside of city limits, the property benefits from no city taxes while still offering convenient access - just 1 mile to Liberty Park and the Clarksville Marina, 3 miles to Downtown Clarksville, and less than an hour to Downtown Nashville. The existing home is not warranted, but is the ideal setting for a custom-built home. The homesite is not located in a flood area, offering added confidence for future construction. Septic, well, and electricity are already in place, allowing for a more streamlined building process. Dream big!

...

- Electric Paid By N

...

### Additional Information

- Date Listed April 8th, 2026
- Days on Market 195
- Zoning R-1 AG
- Is Auction N

...

### Price Change History for 1200 River Rd, Clarksville, TN (MLS® #3169911)

| Date | Details | Change |
| --- | --- | --- |
| 06/08/2026 | Price Reduced from $219,800 to $200,000 | $19,800 (9.01%) |

| Date | Details | Change |
| --- | --- | --- |
| 06/08/2026 | Price Reduced from $219,800 to $200,000 | $19,800 (9.01%) |

Listing information last updated on October 20th, 2026 at 11:54pm CDT.</content>
</result>

<result id="3">
<title>1200 River Rd, Clarksville, TN 37040 | MLS #3169911</title>
<url>https://www.compass.com/homedetails/1200-River-Rd-Clarksville-TN-37040/SUYQQ_pid/</url>
<content>1200 River Rd, Clarksville, TN 37040 | MLS #3169911

Active

$200,000

683,892 Lot Size 15.7 Acres

# 1200 River Rd, Clarksville, TN 37040

View listing location on map

home_work Land Property Type

resize 15.7 acres Lot Size

## Description

A rare opportunity to own 15.7 acres along the Cumberland River, where vision meets possibility at 1200 River Rd. Located outside of city limits, the property benefits from no city taxes while still offering convenient access - just 1 mile to Liberty Park and the Clarksville Marina, 3 miles to Downtown Clarksville, and less than an hour to Downtown Nashville. The existing home is not warranted, but is the ideal setting for a custom-built home. The homesite is not located in a flood area, offering... A rare opportunity to own 15.7 acres along the Cumberland River, where vision meets possibility at 1200 River Rd. Located outside of city limits, the property benefits from no city taxes while still offering convenient access - just 1 mile to Liberty Park and the Clarksville Marina, 3 miles to Downtown Clarksville, and less than an hour to Downtown Nashville. The existing home is not warranted, but is the ideal setting for a custom-built home. The homesite is not located in a flood area, offering added confidence for future construction. Septic, well, and electricity are already in place, allowing for a more streamlined building process. Dream big!

182 days on Market

- Listed by: Stacy Del Castillo 931.206.6900 stacy@smartcityrealty.com • Smart City Realty

Last updated: 06/08/2026 01:05 PM • Source: REALTRACS as distributed by MLS GRID, MLS#: 3169911

...

### Property Details

- Taxes: $1,040 / year
- MLS Type: Land
- County: Montgomery County
- Subdivision Name: Cumberland Heights Rural
- View: Bluff, River
- Waterfron Features: River Front
- Waterfront: Yes

...

## Property History for 1200 River Road

| Date | Event & Source | Price | Appreciation |
| --- | --- | --- | --- |
| Jun 8, 2026 | Price Change REALTRACS #3169911 | $200,000 | — |
| Apr 8, 2026 | Listed (Active) REALTRACS #3169911 | $219,800 | — |
| Dec 11, 2024 | Withdrawn REALTRACS #2633551 | $269,000 | — |
| Aug 6, 2024 | Price Change REALTRACS #2633551 | $299,900 | — |
| Aug 6, 2024 | Contract - Showing REALTRACS #2633551 | | — |
| Mar 11, 2024 | Listed (Active) REALTRACS #2633551 | $329,900 | — |
| Dec 31, 2018 | Expired REALTRACS #1858169 | $135,000 | — |
| Dec 31, 2018 | Expired REALTRACS #1857133 | $135,000 | — |
| Aug 22, 2017 | Listed (Active) REALTRACS #1858169 | $159,900 | — |
| Aug 22, 2017 | Listed (Active) REALTRACS #1857133 | $159,900 | — |

...

## More information about 1200 River Road, Clarksville, TN 37040

1200 River Road is a 15.7 ac of land for sale in Clarksville, TN 37040. This property was listed for sale on April 8, 2026 by Smart City Realty, it's currently listed at $200,000. This listing's school district is Montgomery County School District. Nearby schools include Cumberland Hghts Elementary School, Montgomery Central Middle School and Montgomery Central High School. 1200 River Road is a 0-bed, 0-bath 15.7 ac of land on a 683,892 sq. ft. / 15.7 acres lot.</content>
</result>

<result id="4">
<title>1200 River Rd, Clarksville, TN 37040 | MLS #3169911 | Zillow</title>
<url>https://www.zillow.com/homedetails/1200-River-Rd-Clarksville-TN-37040/41857875_zpid/</url>
<content>1200 River Rd, Clarksville, TN 37040 | MLS #3169911 | Zillow

Active

$200,000

# 1200 River Rd, Clarksville, TN 37040

-- beds

-- baths

15.7 Acres

Unimproved Land Built in ---- 15.7 Acres Lot $-- Zestimate ® $--/sqft $-- HOA

## What's special

A rare opportunity to own 15.7 acres along the Cumberland River, where vision meets possibility at 1200 River Rd. Located outside of city limits, the property benefits from no city taxes while still offering convenient access - just 1 mile to Liberty Park and the Clarksville Marina, 3 miles to Downtown Clarksville, and less than an hour to Downtown Nashville. The existing home is not warranted, but is the ideal setting for a custom-built home. The homesite is not located in a flood area, offering added confidence for future construction. Septic, well, and electricity are already in place, allowing for a more streamlined building process. Dream big!

162 days

...

756

...

56

...

Estimated monthly payment$1,822

...

$170

...

- HOA fees

...

- Utilities</content>
</result>

<result id="5">
<title>1200 River Rd, Clarksville, TN 37040 | MLS# 3169911 | Redfin</title>
<url>https://www.redfin.com/TN/Clarksville/1200-River-Rd-37040/home/143401610</url>
<content>1200 River Rd, Clarksville, TN 37040 | MLS# 3169911 | Redfin

For sale

$200,000

Land

15.70

acres (lot)

# 1200 River Rd, Clarksville, TN 37040

## About this home 

A rare opportunity to own 15.7 acres along the Cumberland River, where vision meets possibility at 1200 River Rd. Located outside of city limits, the property benefits from no city taxes while still offering convenient access - just 1 mile to Liberty Park and the Clarksville Marina, 3 miles to Downtown Clarksville, and less than an hour to Downtown Nashville. The existing home is not warranted, but is the ideal setting for a custom-built home. The homesite is not located in a flood area, offering added confidence for future construction. Septic, well, and electricity are already in place, allowing for a more streamlined building process. Dream big! 

Vacant land Property Type

15.7 acres Lot Size

$12,739 Price/Acres

Listed by Stacy Del Castillo • Smart City Realty 

Contact: 9312066900

Listing updated: Jun 8, 2026 at 01:05pm

Redfin checked: 3 minutes ago

Principal and interest$1,119

Property taxes

$87

HOA dues

$0

Home insurance

$77

Utilities

Down payment 20% ($40,000)

Home price $200,000

Loan details 30-yr fixed, 7.5%

...

## Sale and tax history for 1200 River Rd

Date Event Price

REALTRACS as Distributed by MLS Grid #3169911

Jun 8, 2026 Price Changed $200,000

Apr 8, 2026 Listed $219,800

REALTRACS as Distributed by MLS Grid #2633551

Dec 11, 2024 Listing Removed —

Sep 16, 2024 Price Changed $269,000

Aug 6, 2024 Contingent —

Jun 11, 2024 Price Changed $299,900

Mar 22, 2024 Listed $329,900

REALTRACS as Distributed by MLS Grid #1858169</content>
</result>
---


### Turn 67 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.compass.com/homedetails/1200-River-Rd-Clarksville-TN-37040/SUYQQ_pid/"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.remax.com/tn/maryville/home-details/819-jama-way-maryville-tn-37803/15510944931356376420/M00000582/1333587"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"explanation":"Find a listing-page URL for 1120 Donelson Dr Eads with septic and current status.","search_term":"1120 Donelson Dr Eads TN 38028 MLS 10219551 Crye-Leike land septic"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"explanation":"Check whether Gragg Estates Millington has an HOA and a listing-only URL.","search_term":"Gragg Rd Millington TN 38053 MLS 10214787 Active HOA septic"}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"explanation":"Clarify whether Culleoka has tanks installed or only septic sites, and distance to Columbia/Nashville.","search_term":"2523 Baptist Church Rd Culleoka TN 3304285 utilities electric septic tank"}
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\skills-cursor\.kits\cursor-pages\canvas\SKILL.md
- limit: 80

### Turn 68 (Function)
[tool_response]
Error fetching URL https://www.compass.com/homedetails/1200-River-Rd-Clarksville-TN-37040/SUYQQ_pid/: Error fetching URL, status code: 406 Not Acceptable

### Turn 69 (Function)
[tool_response]
# Content from https://www.remax.com/tn/maryville/home-details/819-jama-way-maryville-tn-37803/15510944931356376420/M00000582/1333587

Page image: https://photos.prod.cirrussystem.net/773/9ddc90ab30062acbdceb6b453a217965/1373195463.jpeg?d=600x400

819 Jama Way, Maryville, TN 37803 For Sale | REMAX

$154,900

# 819 Jama Way, Maryville, TN 37803

5.00 acres

 zone

Status: Active

Listing Broker: Selling Tennessee Real Estate

## Property description for 819 Jama Way, Maryville, TN 37803

OWNER/AGENT Private 5-Acre Retreat with pond and Just Minutes from Downtown Maryville. BUILD, bring your TINY HOME, CAMPER or MANUFACYTURED HOME and discover the rare freedom of 5 UNRESTRICTED ACRES tucked away in a peaceful, ultra-private setting yet only 10 minutes from desirable downtown Maryville and 15 minutes from the airport. This property perfectly blends SECLUSION with CONVENIENCE. TWO serene PONDS anchor the land, creating a TRANQUIL backdrop ideal for a personal retreat, homestead, or income-producing setup. With driveway, existing septic, utility water, and electricity on site, the heavy lifting is done. All you need to bring is your vision! (See VIRTUALLY STAGED PHOTOS to help you see what COULD BE!!!) *****Keep in mind that this is STRICTLY VACANT LAND being sold and the virtually placed Cabins are to help with your vision!!!***** There is a great VIEW from the top of the RIDGE should you decide to go up high and build on the top! Or just place a swing up there Property being sold AS-IS. One HOME SITE is ready to build (previously had a manufactured home on this site), while a second site features a concrete pad and a nice place to build a TINY HOME into the bank offering a great VIEW of the second POND or flexibility for a guest home, CAMPER, MOBILE HOME, or a PRIVATE GET-AWAY with proper county approvals. Whether you're dreaming of a minimalist lifestyle, multi-home setup, or PEACEFUL escape from the city, this LAND welcomes it all with NO RESTRICTIONS, NO HOA, NO LIMITS (except County Zoning of course). The PONDS are EXCELLENT for attracting in local WILDLIFE. Enjoy the true NATURE of the GREAT SMOKY MOUNTAINS from the COMFORT of your own HOME. If you dream of a PEACEFUL ESCAPE that provides 100% PRIVACY and NOT remote from civilization, this could be your dream come true! This acreage is part of an 11 tract subdivision and sits to the rear being a quarter mile off the paved road!!!! ONLY 7 lots have homes on them (at last count) so it is a QUIET environment. The private road giving access is gravel and it is up to the property owners to work out maintenance of the road, There is NO recorded maintenance agreement that we are aware of. There is a leak somewhere in the water line but not sure where exactly it is. Property is sold as is. The restrictions have expired and no property owners in the subdivision attempted to renew at expiration. The weather head on the existing service pole is/was damaged by a fallen tree. The city water is turned off at the meter. The line has a leak that needs to be located and repaired. The septic tank has to pumped in order to be inspected by the local inspector. The seller left it full to show that the tank has no leaks. Buyer must hire a septic pumping service, next request the inspection in order to obtain any building permits. However if the buyer wishes to place a camper they only need to hook up. Property being sold as is.

### QUICK OVERVIEW

- 242 days on website
- 5 acres lot

### HOA FEATURES

Association Fee

0

### BUILDING AND CONSTRUCTION

Property Sub Type

Land

Property Type

Land

### EXTERIOR AND LOT

Lot Features

- Rolling Slope
- Private
- Wooded
- Level
- Steep Slope

Lot Size Acres

5

Lot Size Square Feet

217758

Lot Size Units

Acres

Parking Features

- Driveway
- Rv Access/parking

Waterfront Features

Pond

### AREA AND SCHOOLS

City

Maryville

County Or Parish

Blount County - 28

Subdivision Name

Woodridge

### FINANCIAL INFO

Tax Annual Amount

$221

Price per square foot and days on website are not provided values and are calculated by REMAX.

Listing Agent Regina Garner

Listing Office Selling Tennessee Real Estate, 8656801634

Updated Thursday, August 27, 2026 at 3:54:47 PM

Natural hazards vary by location and can change over time. The following provides a summary of potential impacts to this area, ZIP Code 37803, over the next 30 years.

Flood - Medium Risk - About 13% of buildings in this area have flood risk over the next 30 years.

Fire - Lower Risk - About 8 days in 2050 will have significant risk for fire spread, compared to 4 around 1990. Over 90% of buildings in this area have significant chance of wildfire.

Heat - Higher Risk - Around 1990, about 7 days per year reached above 93°F in this area. In 2050, about 47 days per year are projected to reach above 93°F.

Precipitation - Higher Risk - Around 1990, total annual rainfall was about 51", and about 39% of rain fell in downpours with over 1.0" in 2 days in this area. The projection for 2050 is about 55" of rain per year, with about 44% during these downpours.

Drought - Lower Risk - The percentage of available water supply used by humans determines water stress. In this area, the water stress around 2015 was about 1.0%. The projected water stress in 2050 is about 0.9%.

### PROPERTY HISTORY FOR 819 JAMA WAY

date source details price 03/23/2011 Public Record Sold $65,000 03/23/2011 Public Record Sold $65,000

## Comparable listings to 819 Jama Way, Maryville, TN 37803

Updated

$129,900

### POPLAR GROVE RD MARYVILLE, TN 37804

N/A

0

0 SQ FT

Listing Broker: Realty Executives Associates

MLS® #: 1340351

$150,000

### 7018 E LAMAR ALEXANDER PKWY TOWNSEND, TN 37882

N/A

0

0.49 SQ FT

Listing Broker: Blevins Grp, Realty Executives

MLS® #: 1322765

Updated

$179,990

### OLD KNOXVILLE PIKE MARYVILLE, TN 37804

N/A

1.15 SQ FT

Listing Broker: Leconte Realty, Llc

MLS® #: 1329498

$157,900

### 165 ANATOLE PASS TOWNSEND, TN 37882

2.41 SQ FT

Listing Broker: Mountain Home Realty

MLS® #: 1315675

Updated

$135,000

### 94 STATE HIGHWAY 73 TOWNSEND, TN 37882

0.04 SQ FT

Listing Broker: Realty Executives Associates

MLS® #: 1335861

$169,900

### 4166 CHILHOWEE TRL MARYVILLE, TN 37803

10.18 SQ FT

Listing Broker: Town & Country - Realtors of East Tn, Inc.

MLS® #: 1335245

$150,000

### 5696 ABRAMS VIEW WAY TALLASSEE, TN 37878

2.03 SQ FT

Listing Broker: Realty Executives Associates

MLS® #: 1221005

2 SQ FT

Listing Broker: Epique Realty

### N SEQUOYAH DRIVE FRIENDSVILLE, TN 37737

1.6 SQ FT

Listing Broker: Harold Long Realty

MLS® #: 1325714

$139,000

### 265 MOUNTAIN RETREAT RD TOWNSEND, TN 37882

5.84 SQ FT

Listing Broker: The Ferguson Company

MLS® #: 1361676

$150,000

### LOT 11 DEER RUN DRIVE MARYVILLE, TN 37803

5.22 SQ FT

Listing Broker: Realty Executives Associates

MLS® #: 1360487

$130,000

### 1008 BLAIR LOOP WALLAND, TN 37886

2.13 SQ FT

Listing Broker: The Real Estate Firm, Inc.

MLS® #: 1332181

$129,000

### 110 7TH ST MARYVILLE, TN 37804

10.06 SQ FT

Listing Broker: Century 21 Legacy

MLS® #: 1326699

### 119 WALLER AVE # 7R MARYVILLE, TN 37803

0.22 SQ FT

Listing Broker: The Real Estate Firm, Inc.

MLS® #: 1347953

$135,000

### DEEP SPRING LN SEVIERVILLE, TN 37862

5.43 SQ FT

Listing Broker: Keller Williams

MLS® #: 1324219

$114,900

### W MILLERS COVE RD WALLAND, TN 37886

0.99 SQ FT

Listing Broker: Remax First

$125,000

### 4705 EMERT WILLIAMS RD MARYVILLE, TN 37803

N/A

0

5.47 SQ FT

Listing Broker: Realty Executives Associates

$170,000

### 3406 LANYARD LN LOUISVILLE, TN 37777

N/A

0

1 SQ FT

Listing Broker: Exp Realty, Llc

MLS® #: 1341956

$197,500

### 3419 BOONE DOCKS WAY MARYVILLE, TN 37803

N/A

0

9.93 SQ FT

Listing Broker: Realty Executives Associates

About the Zip Code 37803 Neighborhood

People who prefer a slower-paced environment will enjoy Zip Code 37803. Zip Code 37803 is especially quiet overall, as there isn't a lot of street noise or city clamor.

Quiet

Virtually no sources of noise nearby

Car friendly

Exceptional access to freeways and/or major arteries, with almost no chance of parking problems

Groceries

Few or no groceries within a short drive

Restaurants

Some restaurants within a short drive

Pedestrian friendly

Very few or no pedestrian-oriented shops within walking distance. Meeting daily needs on foot is almost never practical or pleasant

Quiet

Virtually no sources of noise nearby

Car friendly

Exceptional access to freeways and/or major arteries, with almost no chance of parking problems

Groceries

Few or no groceries within a short drive

Restaurants

Some restaurants within a short drive

Pedestrian friendly

Very few or no pedestrian-oriented shops within walking distance. Meeting daily needs on foot is almost never practical or pleasant

### Turn 70 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [1120 Donelson Dr, Eads, TN 38028 | MLS #10219551](https://www.compass.com/homedetails/1120-Donelson-Dr-Eads-TN-38028/7P43I_pid/)
2. [1120 Donelson Dr, Unicorp/eads, TN 38028 | MLS# 10219551 | Houzeo](https://www.houzeo.com/homes/1120-donelson-dr-unicorp-eads-tn-38028/hzid_8f5375bf)
3. [Septic Systems Records Search](https://tdec.tn.gov/index.html)
4. [Fayette County, TN Septic Permits and Records | SepticRecord](https://septicrecord.com/tennessee/fayette-county/)
5. [1120 Donelson Dr, Unicorp/Eads, 38028](https://www.groomeco.com/property/10219551/)

Synthesis:
1120 Donelson Dr, Eads, TN 38028 (MLS 10219551) is a 2-acre land listing by Crye-Leike, advertised with electricity and two septic systems; the existing mobile home is excluded from value. [1][2] The listing does not state septic capacity, age, condition, or permit status. For Fayette County, verify the systems through TDEC’s Septic Systems Records Search using parcel 085-085-00604; an existing-system inspection letter is available for $200. [3][4]

Highlights:
<result id="1">
<title>1120 Donelson Dr, Eads, TN 38028 | MLS #10219551</title>
<url>https://www.compass.com/homedetails/1120-Donelson-Dr-Eads-TN-38028/7P43I_pid/</url>
<content>1120 Donelson Dr, Eads, TN 38028 | MLS #10219551

1120 Donelson Drive

1/1

Active

$150,000

87,120 Lot Size 2 Acres

1120 Donelson Dr, Eads, TN 38028

Est: $811/mo Get pre-approved

View listing location on map

home_work Land Property Type

resize 2 acres Lot Size

## Description

This 2-acre parcel offers a great opportunity to enjoy peaceful rural living while still being just a short drive from everyday conveniences. The property is equipped with all available utilities, including 2 septic systems, making it ready for your vision—whether you’re looking to build, place a new home, or invest. A mobile home is currently situated on the property and is being given no value, allowing you a clean slate to make it your own. Located in desirable Fayette County, you’ll also benefit... This 2-acre parcel offers a great opportunity to enjoy peaceful rural living while still being just a short drive from everyday conveniences. The property is equipped with all available utilities, including 2 septic systems, making it ready for your vision—whether you’re looking to build, place a new home, or invest. A mobile home is currently situated on the property and is being given no value, allowing you a clean slate to make it your own. Located in desirable Fayette County, you’ll also benefit from low county taxes. Perfect for those seeking space, privacy, and potential.

165 days on Market

- Listed by: Anna Bishop • Crye-Leike, Inc., REALTORS

Last updated: 04/20/2026 01:23 PM • Source: MAARMLS, MLS#: 10219551

## Location

Listing Courtesy of Crye-Leike, Inc., REALTORS

$811 per month

30 year fixed, 7.03% Interest

Principal and Interest

$801

Property Taxes

$10

HOA Dues

$0

## Property Information for 1120 Donelson Drive

Property Details

- Taxes: $125 / year
- MLS Type: Land / Land
- County: Fayette County
- Area: 652A
- MAAR Subdivision Name: NA
- Legal Subdivision Name: NA
- Location: Rural

Building Information

- Lot Size: 2.00 AC

Location and General Information

- Address: 1120 DONELSON DR
- Address Search Number: 1120

- Directions: Hwy 64 East to Hwy 196 turn left, to right on Donelson Drive. Property on your left.
- Geo Match Code: 0
- Geo Matched Method: 0
- Geo Quality: .95
- Geo Update Timestamp: 04-17-2026
- Geo Zoom Level: 18.00
- Map Coordinate: A
- MLS Map Num: Oakland (West)/Hickory Withe
- Uses Of Adjacent Area: Residential

Taxes and HOA Information

- LVT Date: 04-17-2026

Lot Information

- Lot Size: 2 acres
- Acreage: 2.00

- Improvements: Other (See REMARKS)
- Parcel ID: 085 085 00604
- Present Structure: Mobile Home
- Present Usage: Other (See REMARKS)
- Road Frontage: Paved
- Shape: Regular
- Topographic Feature: Level
- Zoning: resid
- Zoning Of Adjacent Area: Single Family, Agriculture

Property and Assessments

- Legal: No Known Subdivision
- Service Type: Full Service Listing

Utilities

- Utilities: Electricity, Septic Tank

## Property History for 1120 Donelson Drive

| Date | Event & Source | Price | Appreciation |
| --- | --- | --- | --- |
| Apr 17, 2026 | Listed (Active) MAARMLS #10219551 | $150,000 | — |

...

## Public Records for 1120 Donelson Drive

Taxable Value Land$11,700 Additions$1,700 Total$13,400 Tax Record 2025$125 ($10 / month) 

Home Facts

Total Finished SqFt 840 SqFt Above Grade Finished SqFt 840 SqFt Lot Size 87,120 SqFt Style Mobile / Manufactured Home Year Built 1974 County FAYETTE APN 085 00604

...

## More information about 1120 Donelson Drive, Eads, TN 38028

1120 Donelson Drive is a 2 ac of land for sale in Eads, TN 38028. This property was listed for sale on April 17, 2026 by Crye-Leike, Inc., REALTORS, it's currently listed at $150,000. This listing's school district is Fayette County School District. Nearby schools include Oakland Elementary School, West Junior High School and Fayette Ware Comprehensive High School. 1120 Donelson Drive is a 0-bed, 0-bath 2 ac of land on a 87,120 sq. ft. / 2 acres lot.</content>
</result>

<result id="2">
<title>1120 Donelson Dr, Unicorp/eads, TN 38028 | MLS# 10219551 | Houzeo</title>
<url>https://www.houzeo.com/homes/1120-donelson-dr-unicorp-eads-tn-38028/hzid_8f5375bf</url>
<content>1120 Donelson Dr, Unicorp/eads, TN 38028 | MLS# 10219551 | Houzeo

For Sale

Deal Alert? 

Street View

$150,000

- -- Bed
- -- Bath 
- 2 acres lot 

# 1120 Donelson Dr, Unicorp/eads, TN 38028

## $150,000

Get Pre-Approved

- Land
- Built in -
- $-- HOA
- 2 acres lot
- $75,000/acre

## Description

This 2-acre parcel offers a great opportunity to enjoy peaceful rural living while still being just a short drive from everyday conveniences. The property is equipped with all available utilities, including 2 septic systems, making it ready for your vision—whether you’re looking to build, place a new home, or invest. A mobile home is currently situated on the property and is being given no value, allowing you a clean slate to make it your own. Located in desirable Fayette County, you’ll also benefit from low county taxes. Perfect for those seeking space, privacy, and potential.

- Houzeo last checked: 1 hour ago
- Listing updated: April 20, 2026 at 6:23 pm
- Listing Provided by: Anna Bishop (901) 573-2832 | Crye-Leike, Inc., REALTORS (901) 260-4780
- Source: Memphis MLS (MAARMLS)-TN | MLS#: 10219551 

## Property Details

- #### Status

Active
- #### Type

Land
- #### No. of Stories

-
- #### County

Fayette County
- #### City

Unicorp/eads
- #### Neighborhood

--
- #### Year Built

-
- #### HOA Fees

-
- #### Finished Area

- sqft
- #### Lot Size

2 acres lot
- #### Basement Area

- sqft
- #### MLS Name

Memphis MLS (MAARMLS)
- #### MLS Number

10219551
- #### MLS Status

Active
- #### Days on Market

102
- #### Cumulative Days on Market

55</content>
</result>

<result id="3">
<title>Septic Systems Records Search</title>
<url>https://tdec.tn.gov/index.html</url>
<content>This site is back online for your use! Thank you for your patience as we have worked to restore the public septic system records search engine!

 The vast majority of the septic system records are now available. In the event your search is unsuccessful or if you need assistance, please reach out to your Regional Environmental Field Office or email your request to SepticSystem.Files@tn.gov. Please include with your email request as much of the following information as possible: County: Previous Owner(s): Street Address: Subdivision: Lot #: Map #: Parcel #: Property location information (e.g., Subdivision, Lot, Map and Parcel) can be found on the TN Property Data website. 

 † Many older records found in this database do not include Map and Parcel information. If data is not found using Map and Parcel, please leave this section blank and search by using the other search fields. ‡ Many records are filed under the original property owner’s name. If no successful searches are found under the current owner’s name, please enter the original property owner’s name. 

 Digitization of septic system records is ongoing at this time. If you do not find the information you are seeking, please contact the TDEC Regional Environmental Field Office nearest you listed in the Contact section at the top of this search page. 

 Please note, this database does not include records for the following metro/contract counties: Blount, Davidson, Hamilton, Jefferson, Knox, Madison, Sevier, Shelby, or Williamson county. For records information in these contract counties, please click on the county name to visit its website for more information.

...

However, if any of the data entered does not match a record, then no search results will be generated; thus, less search information entered will generate broader

...

The electronic documents on this site reflect records from the Division of Water Resources’ files. Due to possible factors such as age of the records, undocumented modifications and changes in property ownership, the data provided may not be fully accurate, current or reliable, nor do the records provided attest to the subsurface sewage disposal system’s current functionality. For file requests supporting property transactions, an onsite visit and attempt to further verify existing records on the property in question may be conducted by the Division of Water Resources via request for an ”Inspection Letter” service. To apply for this service, please visit: https://tdec.tn.gov/septic and apply online along with the associated $200 fee.</content>
</result>

<result id="4">
<title>Fayette County, TN Septic Permits and Records | SepticRecord</title>
<url>https://septicrecord.com/tennessee/fayette-county/</url>
<content>## Septic records for a property in Fayette County

Septic permitting here is the state's, so the file for a property is the state's too, and you can search it yourself without filing anything:

If a guide sent you somewhere that failed

A great many pages still link `tdec.tn.gov/filenetsearch`, including some that rank well for this. That address returns 410 Gone. We checked it on 2026-09-08. The Document Viewer above is the current one.

If the viewer does not turn up the property, TDEC also takes file requests by email at septicsystem.files@tn.gov. Systems permitted before the records were digitized are the usual reason a search comes back empty, so an empty result is not proof that no system was permitted.</content>
</result>

<result id="5">
<title>1120 Donelson Dr, Unicorp/Eads, 38028</title>
<url>https://www.groomeco.com/property/10219551/</url>
<content>1120 Donelson Dr, Unicorp/Eads, 38028

901-465-7172

Real Estate Company

# 1120 Donelson Dr, Unicorp/Eads, TN 38028

: $130,000

 

List Price

$130,000

Price Change

▼ $20,000 1792793388

MLS#

10219551

Property Type

Land

Lot Size

2 acres

Status

ACTIVE

Call Now (901-465-7172)

 901-465-7172 

### Property Description

This 2-acre parcel offers a great opportunity to enjoy peaceful rural living while still being just a short drive from everyday conveniences. The property is equipped with all available utilities, including 2 septic systems, making it ready for your vision—whether you’re looking to build, place a new home, or invest. A mobile home is currently situated on the property and is being given no value, allowing you a clean slate to make it your own. Located in desirable Fayette County, you’ll also benefit from low county taxes. Perfect for those seeking space, privacy, and potential.

...

### Additional Information

Acres

2

Annual County Tax

125

Improvements

Other (See REMARKS)

Legal Subdivision

Na

Location

Rural

Lot Size

2 acres

Present Structure

Mobile Home

Present Usage

Other (See REMARKS)

Shape

Regular

Subdivision

NA

Subtype

Land

Utilities

Electricity, Septic Tank</content>
</result>
---


### Turn 71 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [0 Gragg Rd, Millington, TN 38053 | MLS #10214787](https://www.compass.com/homedetails/0-Gragg-Rd-Millington-TN-38053/7S6RB_pid/)
2. [Gragg Rd, Unincorporated, 38053](https://www.groomeco.com/property/10214787/)
3. [HOAs in Millington, TN | HOAproxy](https://hoaproxy.org/hoa/tn/millington/)
4. [0 GRAGG RD, 38053, TN 38053 - MLS# 10214787 - Coldwell Banker](https://www.coldwellbanker.com/tn/millington/0-gragg-rd/lid-P00800000H6U7qzHUBFEzz5LptExdjv1e6ZDYkyq)
5. [Gragg Rd, Unincorporated, TN 38053 | MLS 10214787 | Listing Information | John Green & Company](https://www.johngreen.com/landlots-for-sale/Gragg-Rd-Unincorporated-TN-38053-428377349)

Synthesis:
MLS 10214787 is active: a 2-acre corner lot at 0 Gragg Rd, listed at $180,000. It has public water, electricity, natural gas, telephone, and an existing septic tank; the listing reports no HOA fees. [1][2] The subdivision is Gragg Estates Section B, but it is not listed among the Millington HOA communities, supporting no HOA. [3]

Highlights:
<result id="1">
<title>0 Gragg Rd, Millington, TN 38053 | MLS #10214787</title>
<url>https://www.compass.com/homedetails/0-Gragg-Rd-Millington-TN-38053/7S6RB_pid/</url>
<content>0 Gragg Rd, Millington, TN 38053 | MLS #10214787

0 Gragg Rd

Millington, TN 38053

$180,000

Price

87,120 / 2 Lot Size / Acres

## Description

Location, location, location! This corner lot has approximately 540' of frontage along Austin Peay Hwy. The lot already has gas, water, electricity and a septic tank in place. Owner has requested to MLGW that the guide wire on the pole running along the highway side be moved to run parallel with the highway. NOTE: Current owners did not install the septic tank, it has been there since they purchased the lot. The water meter, gas meter, and septic tank have been marked with orange paint/flags. Sign... Location, location, location! This corner lot has approximately 540' of frontage along Austin Peay Hwy. The lot already has gas, water, electricity and a septic tank in place. Owner has requested to MLGW that the guide wire on the pole running along the highway side be moved to run parallel with the highway. NOTE: Current owners did not install the septic tank, it has been there since they purchased the lot. The water meter, gas meter, and septic tank have been marked with orange paint/flags. Sign at corner coming soon!

1. Listed by Kathryn McGowan • Covington Realty & Auction LLC

## Property Details for 0 Gragg Road

Area

881A

MAAR Subdivision Name

GRAGG ESTATES SEC B

Legal Subdivision Name

GRAGG ESTATES SEC B

Location

Corner

LISTING UPDATED: 02/17/2026 10:53 AM

## Property Details for 0 Gragg Road

| Status | Active |
| --- | --- |
| MLS # | 10214787 |
| Days on Market | 142 |
| Taxes | $165 / year |
| HOA Fees | - |
| Condo/Co-op Fees | - |
| Property Type | Land |
| MLS Type | Land / Land |
| Year Built | - |
| Lot Size | 2.00 AC |
| County | Shelby County |

## Location

...

## Building Information for 0 Gragg Road

Lot Size 2.00 AC

## Payment Calculator

$911 per month

30 year fixed, 6.36% Interest

Principal and Interest

$897

Property Taxes

$14

HOA Dues

Location and General Information

- Address: 0 GRAGG RD
- Address Search Number: 0

- Cross Street: AUSTIN PEAY HWY.
- Directions: Take Austin Peay Hwy north from Raleigh. Property sits at the corner of Austin Peay and Gragg Rd. (on the right), just before coming into the Rosemark area.
- Geo Match Code: 3
- Geo Matched Method: 2
- Geo Quality: .85
- Geo Update Timestamp: 02-17-2026
- Geo Zoom Level: 17.00
- Map Coordinate: A
- MLS Map Num: Rural Shelby County
- Uses Of Adjacent Area: Church, Residential

Taxes and HOA Information

- LVT Date: 02-17-2026

Lot Information

- Lot Size: 316X402
- Acreage: 2.00

- Improvements: None
- Lot Num: 21
- Lots Available: 1 Only
- Parcel ID: D0118 00324
- Present Usage: None/Vacant
- Road Frontage: Paved, State
- Shape: Other (See REMARKS)
- Topographic Feature: Level, Wooded
- Zoning: RESID
- Zoning Of Adjacent Area: Commercial, Single Family

Property and Assessments

- Legal: No Known Subdivision
- Service Type: Full Service Listing

Utilities

- Utilities: Electricity, Natural Gas, Public Water, Septic Tank, Telephone

## Property History for 0 Gragg Road

| Date | Event & Source | Price | Appreciation |
| --- | --- | --- | --- |
| Feb 16, 2026 | Listed (Active) MAARMLS #10214787 | $180,000 | — |
| Nov 21, 2014 | Sold MAARMLS #3293755 | $25,000 | — |
| Nov 21, 2014 | Sold MAARMLS #3293753 | $15,000 | — |
| Oct 24, 2014 | Contract Signed MAARMLS #3293755 | | — |
| Oct 24, 2014 | Contract Signed MAARMLS #3293753 | | — |
| Mar 31, 2014 | Listed (Active) MAARMLS #3293755 | $34,500 | — |
| Mar 31, 2014 | Listed (Active) MAARMLS #3293753 | $29,900 | — |

...

## More information about 0 Gragg Road, Millington, TN 38053

0 Gragg Road is a 2 ac of land for sale in Millington, TN 38053. This property was listed for sale on February 16, 2026 by Covington Realty & Auction LLC, it's currently listed at $180,000. It has been on the market for a total of 142 days and was last sold on November 21, 2014. This listing's school district is Milligton Municipal Schools. Nearby schools inclu</content>
</result>

<result id="2">
<title>Gragg Rd, Unincorporated, 38053</title>
<url>https://www.groomeco.com/property/10214787/</url>
<content>Gragg Rd, Unincorporated, 38053

901-465-7172

Real Estate Company

# Gragg Rd, Unincorporated, TN 38053

: $180,000

 

List Price

$180,000

MLS#

10214787

Property Type

Land

Lot Size

316X402

Status

ACTIVE

 901-465-7172 

### Property Description

LOCATION, LOCATION, LOCATION! This corner lot has approximately 540' of frontage along Austin Peay Hwy. The lot already has gas, water, electricity and a septic tank in place. Owner has requested to MLGW that the guide wire on the pole running along the highway side be moved to run parallel with the highway. NOTE: Current owners did not install the septic tank, it has been there since they purchased the lot. The water meter, gas meter, and septic tank have been marked with orange paint/flags. Sign at corner coming soon!

 

901-465-7172 (//901-465-7172)

### Additional Information

Acres

2

Annual County Tax

165

Improvements

None

Legal Subdivision

Gragg Estates Sec B

Location

Corner

Lot

21

Lots Available

1 Only

Lot Size

316X402

Present Usage

None/Vacant

Shape

Other (See REMARKS)

Subdivision

GRAGG ESTATES SEC B

Subtype

Land

Utilities

Public Water, Electricity, Septic Tank, Natural Gas, Telephone</content>
</result>

<result id="3">
<title>HOAs in Millington, TN | HOAproxy</title>
<url>https://hoaproxy.org/hoa/tn/millington/</url>
<content># HOAs in Millington, TN

HOAproxy has 9 communities in Millington, TN — 9 homeowners associations. Together they hold 11 recorded governing documents — declarations of covenants, bylaws, rules, and amendments — pulled from the county recorder rather than from association websites, so they are the versions that legally bind the property. Each Millington community below has its own profile where you can read and full-text search those documents, see who manages it, file a proxy vote, and check participation history.

- Barret Oaks— 1 doc
- Barrett Oaks— 1 doc
- Crenshaw Homes Sd— 1 doc
- Hamlets— 1 doc
- Jordans Crossing at Millington— 2 docs
- Longview and Pleasant Ridge Estate— 1 doc
- Summer Meadows— 2 docs
- Summer Meadows Planned Dev— 1 doc
- Thornhill Estates— 1 doc</content>
</result>

<result id="4">
<title>0 GRAGG RD, 38053, TN 38053 - MLS# 10214787 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/tn/millington/0-gragg-rd/lid-P00800000H6U7qzHUBFEzz5LptExdjv1e6ZDYkyq</url>
<content>0 GRAGG RD, 38053, TN 38053 - MLS# 10214787 - Coldwell Banker

See 5 photos

0 GRAGG RD, 

38053, TN 38053

# $180,000

Bed

Bath

# -

Sq Ft

# 2.00

Acres (Lot)

# Land

Active

Listed by

Kathryn Mcgowan

Covington Realty & Auction LLC.

901-476-8336

Last updated:

July 29, 2026, 11:39 AM

MLS#

Source:

TN MAAR

# About This Land

0 GRAGG RD

LOCATION, LOCATION, LOCATION! This corner lot has approximately 540' of frontage along Austin Peay Hwy. The lot already has gas, water, electricity and a septic tank in place. Owner has requested to MLGW that the guide wire on the pole running along the highway side be moved to run parallel with the highway. NOTE: Current owners did not install the septic tank, it has been there since they purchased the lot. The water meter, gas meter, and septic tank have been marked with orange paint/flags. Sign at corner coming soon!

# Land Facts

Description/Design:

Land

Lot Size (Acres)

2.00

MLS #:

Last Updated:

July 29, 2026, 11:39 AM

Added:

5 month(s) ago

Price:

$180,000</content>
</result>

<result id="5">
<title>Gragg Rd, Unincorporated, TN 38053 | MLS 10214787 | Listing Information | John Green & Company</title>
<url>https://www.johngreen.com/landlots-for-sale/Gragg-Rd-Unincorporated-TN-38053-428377349</url>
<content># Gragg Rd Unincorporated, TN 38053 

 Land Residence

 2 Acre Lot

 $180,000 

 

See All 5 Photos

 Courtesy: Kathryn C McGowan - Covington Realty & Auction LLC 901-476-8336 

#### Description for Gragg Rd Unincorporated, TN 38053 

LOCATION, LOCATION, LOCATION! This corner lot has approximately 540' of frontage along Austin Peay Hwy. The lot already has gas, water, electricity and a septic tank in place. Owner has requested to MLGW that the guide wire on the pole running along the highway side be moved to run parallel with the highway. NOTE: Current owners did not install the septic tank, it has been there since they purchased the lot. The water meter, gas meter, and septic tank have been marked with orange paint/flags. Sign at corner coming soon!

#### Property Details 

 MLS# 10214787 Property Type Land Lot - Land, Other County Shelby 

 Lot Size 2 Acres 

 Water Public Water Sewer Septic Tank 

 Development 

 GRAGG ESTATES SEC B 

 Available Utilities 

 Electricity Available, Natural Gas Available, Phone Available 

 Other Utilities 

Natural Gas Available, Electricity Available, Phone Available 

 Exterior / Lot Features 

Zoning
: RESID

Additional Exterior/Lot Features
: Level, Wooded, Corner Lot.

 Financial Considerations 

 Tax/Property ID D0118 00324 Tax Amount $165</content>
</result>
---


### Turn 72 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [2523 Baptist Church Rd, Culleoka, TN 38451 - MLS# 3304285 - Coldwell Banker](https://www.coldwellbanker.com/tn/culleoka/2523-baptist-church-rd/lid-P00800000HEXrPP2Az8LDVB6p95l05Hx1LSVmbg8)
2. [2523 Baptist Church Rd, Culleoka, TN 38451 | MLS 3304285 | Listing Information | Innovate Real Estate](https://www.innovateonline.com/landlots-for-sale/2523-Baptist-Church-Rd-Culleoka-TN-38451-436117855)
3. [2523 Baptist Church Rd, Culleoka, TN 38451, MLS# RTC3304285 - tnmtr](https://www.realty.com/land-listings/1090198352/2523-Baptist-Church-Rd-Culleoka-TN-38451)
4. [2523 Baptist Church Rd, Culleoka, TN 38451 | MLS #2993034](https://www.compass.com/homedetails/2523-Baptist-Church-Rd-Culleoka-TN-38451/T8U9F_pid/)
5. [2523 Baptist Church Rd, Culleoka, 38451](https://www.thfre.com/property/3304285/)

Synthesis:
Yes. The 7.56-acre lot at 2523 Baptist Church Rd has electric and public water available, plus septic service; the current listing specifically says two septic sites are ready to build. [1][2][3]

Highlights:
<result id="1">
<title>2523 Baptist Church Rd, Culleoka, TN 38451 - MLS# 3304285 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/tn/culleoka/2523-baptist-church-rd/lid-P00800000HEXrPP2Az8LDVB6p95l05Hx1LSVmbg8</url>
<content>2523 Baptist Church Rd, Culleoka, TN 38451 - MLS# 3304285 - Coldwell Banker

See 7 photos

2523 Baptist Church Rd, 

Culleoka, TN 38451

# $274,000

Bed

Bath

# -

Sq Ft

# 7.56

Acres (Lot)

# Land

Active

Listed by

Chad Frey

Realty One Group Music City

615-636-8244

Last updated:

September 17, 2026, 03:23 PM

MLS#

Source:

NASHVILLE

# About This Land

2523 Baptist Church Rd

Two septic sites ready to build. Discover your own little slice of heaven in Culleoka! This 7.56-acre property offers the perfect balance of beauty and convenience, with electric, water, and septic already in place-making it truly ready to build. Whether you're dreaming of your forever home, a weekend retreat, or a peaceful escape surrounded by Tennessee countryside, this land has endless potential. With open space, natural charm, and stunning views, it's a rare opportunity to create your dream lifestyle on acreage that's already prepared tor you.

# Land Facts

Description/Design:

Land

Lot Size (Acres)

7.56

MLS #:

Last Updated:

September 17, 2026, 03:23 PM

Added:

2 month(s) ago

Price:

$274,000</content>
</result>

<result id="2">
<title>2523 Baptist Church Rd, Culleoka, TN 38451 | MLS 3304285 | Listing Information | Innovate Real Estate</title>
<url>https://www.innovateonline.com/landlots-for-sale/2523-Baptist-Church-Rd-Culleoka-TN-38451-436117855</url>
<content>FOR SALE $274,000 

# 2523 Baptist Church Rd Culleoka, TN 38451 

 Land Land Lot

 7.56 Acre Lot

 

See All 7 Photos

 Courtesy: Realty One Group Music City, 6154292279 

#### Description for 2523 Baptist Church Rd Culleoka, TN 38451 

Two septic sites ready to build. Discover your own little slice of heaven in Culleoka! This 7.56-acre property offers the perfect balance of beauty and convenience, with electric, water, and septic already in place-making it truly ready to build. Whether you're dreaming of your forever home, a weekend retreat, or a peaceful escape surrounded by Tennessee countryside, this land has endless potential. With open space, natural charm, and stunning views, it's a rare opportunity to create your dream lifestyle on acreage that's already prepared tor you.

#### Property Details 

 MLS# 3304285 Property Type Land Lot - Land, Other County Maury 

 Lot Size 7.56 Acres 

 Water Public Water Sewer Septic Tank 

 Development Rural Available Utilities Water Available Other Utilities Water Available 

School Information

 Elementary Culleoka Unit School Middle Culleoka Unit School High Culleoka Unit School 

 Interior Features 

Cooling
: None

Heating
: , None 

 Exterior / Lot Features 

Wooded Acreage
: 3.06

Zoning
: Res

Topography
: Cleared,Hilly,Views,Wooded

Additional Exterior/Lot Features
: Rolling Slope, Cleared, Views, Wooded</content>
</result>

<result id="3">
<title>2523 Baptist Church Rd, Culleoka, TN 38451, MLS# RTC3304285 - tnmtr</title>
<url>https://www.realty.com/land-listings/1090198352/2523-Baptist-Church-Rd-Culleoka-TN-38451</url>
<content>2523 Baptist Church Rd, Culleoka, TN 38451, MLS# RTC3304285 - tnmtr

 See all 7 photos StreetView 

 Active 

 

$274,000

# 2523 Baptist Church RD, Culleoka, TN 38451 

Two septic sites ready to build. Discover your own little slice of heaven in Culleoka! This 7.56-acre property offers the perfect balance of beauty and convenience, with electric, water, and septic already in place-making it truly ready to build. Whether you're dreaming of your forever home, a weekend retreat, or a peaceful escape surrounded by Tennessee countryside, this land has endless potential. With open space, natural charm, and stunning views, it's a rare opportunity to create your dream lifestyle on acreage that's already prepared tor you.

 Listing By: Chad Frey - Realty One Group Music City 

- MLS# RTC3304285
- Date Listed 07/10/2026 
- Days on Realty 93 Days 
- Bedrooms - 
- Bathrooms
- Lot Size 7.56 acres (329,314 sq. ft) 
- Sewer Septic Tank
- Subdivision Rural 
- Property Type
- County Maury County, TN 
- Water Public 

## Exterior / Lot Features

- Roof -
- Lot Size Acres 7.56 
- Lot Size SQFT 329,313.60 
- Lot Features Cleared, Hilly, Views, Wooded 

### Directions

From Columbia take TN-50 E. Turn right onto TN-373 E (5.1 miles). Turn left on Baptist Church Rd. (miles on right)

## Financial Considerations

- Tax Amount $596
- Terms Cash, Conventional, FHA, VA Loan

...

## What is 2523 Baptist Church Rd? 

 2523 Baptist Church Rd, Culleoka, TN 38451 in Rural, Culleoka, TN 38451 is a land listed at $274,000. Highlights include 7.56 acre lot. Realty.com has 7 photos, sales history, school insights, and mortgage tools for this listing.</content>
</result>

<result id="4">
<title>2523 Baptist Church Rd, Culleoka, TN 38451 | MLS #2993034</title>
<url>https://www.compass.com/homedetails/2523-Baptist-Church-Rd-Culleoka-TN-38451/T8U9F_pid/</url>
<content>2523 Baptist Church Rd, Culleoka, TN 38451 | MLS #2993034

2523 Baptist Church Rd

Culleoka, TN 38451

$297,000

Price

329,313 / 7.56 Lot Size / Acres

## Description

Discover your own little slice of heaven in Culleoka! This 7.56-acre property offers the perfect balance of beauty and convenience, with electric, water, and septic already in place—making it truly ready to build. Whether you’re dreaming of your forever home, a weekend retreat, or a peaceful escape surrounded by Tennessee countryside, this land has endless potential. With open space, natural charm, and stunning views, it’s a rare opportunity to create your dream lifestyle on acreage that’s already... Discover your own little slice of heaven in Culleoka! This 7.56-acre property offers the perfect balance of beauty and convenience, with electric, water, and septic already in place—making it truly ready to build. Whether you’re dreaming of your forever home, a weekend retreat, or a peaceful escape surrounded by Tennessee countryside, this land has endless potential. With open space, natural charm, and stunning views, it’s a rare opportunity to create your dream lifestyle on acreage that’s already prepared for you.

...

## Property Details for 2523 Baptist Church Road

Subdivision Name

Culleoka

Waterfront

No

LISTING UPDATED: 09/11/2025 01:51 PM

## Property Details for 2523 Baptist Church Road

| Status | Active |
| --- | --- |
| MLS # | 2993034 |
| Days on Market | 299 |
| Taxes | $596 / year |
| HOA Fees | - |
| Condo/Co-op Fees | - |
| Property Type | Land |
| MLS Type | Land |
| Year Built | - |
| Lot Size | 7.56 AC |
| County | Maury County |

## Location

## Building Information for 2523 Baptist Church Road

Lot Size 7.56 AC

...

30 year fixed, 6.36% Interest

Principal and Interest

...

Property Taxes

$50

Location and General Information

- Directions: From Columbia take TN-50 E. Turn right onto TN-373 E (5.1miles). Turn left on Baptist Church Rd. (.1miles on right)
- Elementary School: Culleoka Unit School

- High School: Culleoka Unit School
- Middle Or Junior School: Culleoka Unit School
- Mlg Can View: Yes
- Topography: Cleared,Hilly,Wooded
- Zoning: Res
- Road Frontage Type: County Road

Parking

- Parking Total: .00

Taxes and HOA Information

- Condo Coop Association YN: No

Lot Information

- Current Use: Residential
- Lot Features: Cleared, Hilly, Wooded

- Lot Size Source: Assessor
- Lot Size Units: Acres
- Parcel Number: 165 02107 000
- Road Surface Type: Asphalt
- Lot Size Area: 7.56

Property and Assessments

- Documents Count: 0
- Possession: Immediate

- Property Attached: No
- Senior Community: No

Utilities

- Cooling: No
- Heating: No

- Sewer: Septic Tank
- Utilities: Water Available
- Water Source: Public

Interior Features

- Wooded Area: 3.06

Exterior Features

- Exterior Features: No Dock
- Pool Private: No

- View YN: No

...

2523 Baptist Church Road is a 7.56 ac of land for sale in Culleoka, TN 38451. This property was listed for sale on September 11, 2025 by Realty One Group Music City, it's currently listed at $297,000. It has been on the market for a total of 299 days and was last sold on October 25, 2024. This listing's school district is Maury County School District. Nearby schools include Virtual Academy of Maury County, Northfield Academy and Battle Creek High School. 2523 Baptist Church Road is a 0-bed, 0-bath, 7.56 ac of land on a 329,313 sq. ft. / 7.56 acres lot.</content>
</result>

<result id="5">
<title>2523 Baptist Church Rd, Culleoka, 38451</title>
<url>https://www.thfre.com/property/3304285/</url>
<content>2523 Baptist Church Rd, Culleoka, 38451

# 2523 Baptist Church Rd, Culleoka, TN 38451

: $274,000

 

List Price

$274,000

Status

ACTIVE

Days on Market

103

MLS#

3304285

Subtype

Land

Lot Size

329,313

Acres

7.56

Subdivision

Rural

 (731) 407-4107 

### Property Description

Two septic sites ready to build. Discover your own little slice of heaven in Culleoka! This 7.56-acre property offers the perfect balance of beauty and convenience, with electric, water, and septic already in place-making it truly ready to build. Whether you're dreaming of your forever home, a weekend retreat, or a peaceful escape surrounded by Tennessee countryside, this land has endless potential. With open space, natural charm, and stunning views, it's a rare opportunity to create your dream lifestyle on acreage that's already prepared tor you.</content>
</result>
---


### Turn 73 (Function)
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

### Turn 74 (Assistant)
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\skills-cursor\.kits\cursor-pages\canvas\sdk\index.d.ts
- limit: 80
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- limit: 80
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"explanation":"Check Montgomery County R-1 AG RV occupancy and whether Lee Hollow is closer to Clarksville than the river tract.","search_term":"737 Lee Hollow Rd Indian Mound TN drive time Clarksville"}

### Turn 75 (Function)
[tool_response]
Error: File not found

### Turn 76 (Function)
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
          Live refresh 16 Nov 2026, midday ET. Vacant preferred ~$100k. Hunt
          ceiling ~$300k. City/utility electric on the lot is required; an RV
          pedestal is not. Vacant with no house is a full option, not a
          fallback.
          All US states except Alaska and Texas, equal weight — no priority
    30|          belt. Snow is optional. State income tax is
          allowed. Active or Contingent. Housing + rental offset, not the $152k
          business.
        </Text>
      </Stack>

      <Grid columns={4} gap={12}>
        <Stat value="US − AK − TX" label="Hunt map" />
        <Stat value="7" label="Under $100k on board (incl. Contingent)" />
        <Stat value="$40k" label="Cheapest (Clarkson KY septic-in)" />
    40|        <Stat value="Expired" label="Hilham TN" tone="warning" />
      </Grid>

      <Callout tone="warning" title="Hilham expired 25 Sep 2026">
        Compass MLS history for KAARMLS 1333829 shows Expired on 25 Sep.
        RE/MAX and Zillow still syndicate as Active — treat those as stale.
        The cleanest unzoned under-cap lot is off the board until it is
        relisted. Under-cap Actives: Gainesville MO $55k, Clarkson KY $40k
        (septic-in lot), Silva MO $54.9k (clock gap), Lee Hollow TN $73k
        (offer + ROFR).
    50|      </Callout>

      <Stack gap={8}>
        <H2>Map</H2>
        <Table
          headers={["Rule", "Lock"]}
          rows={[
            ["In", "All US states except Alaska and Texas, equal weight"],
            ["Priority belt", "Removed 10 Nov 2026. TN/AR/MO/KY is not first."],
            ["Alaska", "Hard no"],
    60|            ["Texas", "Hard no (locked 10 Nov 2026)"],
            ["State income tax", "Allowed"],
            ["Snow", "Optional, not a must"],
            ["Still a plus", "0% wage tax if the lot also fits"],
          ]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>Locked filters</H2>
    70|        <Table
          headers={["Filter", "Lock"]}
          rows={[
            [
              "State tax",
              "Allowed. 0% wage tax is a plus, not a must. Alaska and Texas out.",
            ],
            ["Status", "Active or Contingent. Drop Sold, Pending, Expired."],
            ["Size", "More than 1 acre"],
            ["Electric", "City/utility meter on the lot. Pedestal not required."],
    80|            ["Septic", "Tank installed, not perc"],
... 431 lines not shown ...

### Turn 77 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Distance between Clarksville, TN and Indian Mound, TN](https://www.distance-cities.com/distance-clarksville-tn-to-indian-mound-tn)
2. [Mileage Between Cities](https://www.tdot.tn.gov/mileagecalculator/entercities.asp)
3. [737 Lee Hollow Rd, Indian Mound, TN 37079 | MLS #3309049](https://www.compass.com/homedetails/737-Lee-Hollow-Rd-Indian-Mound-TN-37079/SW008_pid/)
4. [Boat Storage Clarksville TN | Enclosed Indoor — Voyage Boat & RV Storage](https://www.voyageboatandrv.com/boat-storage-clarksville-tn)
5. [737 Lee Hollow Rd, Indian Mound, TN 37079 | MLS# 3309049 | Redfin](https://www.redfin.com/TN/Indian-Mound/737-Lee-Hollow-Rd-37079/home/87343809)

Synthesis:
From Clarksville, TN to 737 Lee Hollow Rd in Indian Mound, expect about 33 minutes of driving, covering roughly 23 miles via Highway 79/Dover Road. [1]

Highlights:
<result id="1">
<title>Distance between Clarksville, TN and Indian Mound, TN</title>
<url>https://www.distance-cities.com/distance-clarksville-tn-to-indian-mound-tn</url>
<content>Distance between Clarksville, TN and Indian Mound, TN

## Distance

23 mi

## Time

 33 minutes

## Gas Cost

$2 - $4

There are 18.66 miles from Clarksville to Indian Mound in west direction and 23 miles (37.01 kilometers) by car, following the Dover Road route.

Clarksville and Indian Mound are 33 minutes far apart, if you drive non-stop .

This is the fastest route from Clarksville, TN to Indian Mound, TN. The halfway point is Woodlawn, TN.

Clarksville, TN and Indian Mound, TN are in the same time zone (CDT). Current time in both locations is 5:43 pm.

...

## Halfway Point Between Clarksville, TN and Indian Mound, TN

If you want to meet halfway between Clarksville, TN and Indian Mound, TN or just make a stop in the middle of your trip, the exact coordinates of the halfway point of this route are 36.538841 and -87.539597, or 36º 32' 19.8276" N, 87º 32' 22.5492" W. This location is 11.33 miles away from Clarksville, TN and Indian Mound, TN and it would take approximately 16 minutes to reach the halfway point from both locations.

### Closest City or Town to Halfway Point

The closest town to the halfway point is Woodlawn, TN, situated 10 miles from Clarksville, TN and 13 miles from Indian Mound, TN. It would take 14 minutes to go from Clarksville to Woodlawn and 19 minutes to go from Indian Mound to Woodlawn.

...

## Distance conversions

Checkout the distance in miles, kilometers and nautical miles between Clarksville, TN and Indian Mound, TN in this table:

| Distance type | Miles | Kilometers | Nautical miles |
| --- | --- | --- | --- |
| Straight line distance | 18.66 mi | 30.03 km | 16.21 nautical mi |
| Driving distance | 23 mi | 36.47 km | 19.69 nautical mi |</content>
</result>

<result id="2">
<title>Mileage Between Cities</title>
<url>https://www.tdot.tn.gov/mileagecalculator/entercities.asp</url>
<content>Mileage Between Cities

| Select your starting city: Alamo Altamont Ashland City Athens Benton Blountville Bolivar Bristol Brownsville Byrdstown Camden Carthage Celina Centerville Charlotte Chattanooga Clarksville Cleveland Clinton Columbia Cookeville Covington Crossville Dandridge Dayton Decatur Decaturville Dickson Dover Dresden Dunlap Dyersburg Elizabethton Erin Erwin Fayetteville Franklin Gainesboro Gallatin Gatlinburg Greeneville Hartsville Henderson Hohenwald Humboldt Huntingdon Huntsville Jacksboro Jackson Jamestown Jasper Johnson City Jonesborough Kingsport Kingston Knoxville La Follette Lafayette Lawrenceburg Lebanon Lewisburg Lexington Linden Livingston Loudon Lynchburg Madisonville Manchester Martin Maryville Maynardville McKenzie McMinnville Memphis Milan Morristown Mountain City Murfreesboro Nashville Newport Oak Ridge Paris Pikeville Pulaski Ripley Rogersville Rutledge Savannah Selmer Sevierville Shelbyville Smithville Sneedville Somerville Sparta Spencer Springfield Tazewell Tiptonville Trenton Union City Wartburg Waverly Waynesboro Winchester Woodbury Select your destination city: Alamo Altamont Ashland City Athens Benton Blountville Bolivar Bristol Brownsville Byrdstown Camden Carthage Celina Centerville Charlotte Chattanooga Clarksville Cleveland Clinton Columbia Cookeville Covington Crossville Dandridge Dayton Decatur Decaturville Dickson Dover Dresden Dunlap Dyersburg Elizabethton Erin Erwin Fayetteville Franklin Gainesboro Gallatin Gatlinburg Greeneville Hartsville Henderson Hohenwald Humboldt Huntingdon Huntsville Jacksboro Jackson Jamestown Jasper Johnson City Jonesborough Kingsport Kingston Knoxville La Follette Lafayette Lawrenceburg Lebanon Lewisburg Lexington Linden Livingston Loudon Lynchburg Madisonville Manchester Martin Maryville Maynardville McKenzie McMinnville Memphis Milan Morristown Mountain City Murfreesboro Nashville Newport Oak Ridge Paris Pikeville Pulaski Ripley Rogersville Rutledge Savannah Selmer Sevierville Shelbyville Smithville Sneedville Somerville Sparta Spencer Springfield Tazewell Tiptonville Trenton Union City Wartburg Waverly Waynesboro Winchester Woodbury |
| --- |</content>
</result>

<result id="3">
<title>737 Lee Hollow Rd, Indian Mound, TN 37079 | MLS #3309049</title>
<url>https://www.compass.com/homedetails/737-Lee-Hollow-Rd-Indian-Mound-TN-37079/SW008_pid/</url>
<content>737 Lee Hollow Rd, Indian Mound, TN 37079 | MLS #3309049

737 Lee Hollow Road

18 Photos 1/18

Active

$73,000

332,798 Lot Size 7.64 Acres

# 737 Lee Hollow Rd, Indian Mound, TN 37079

View listing location on map

home_work Land Property Type

resize 7.64 acres Lot Size

## Description

Seller has an accepted offer with a 48-hour right of first refusal contingency. Discover the possibilities on this 7.64-acre wooded property! Whether you're looking for a weekend retreat, hunting property, future homesite, or investment opportunity, this peaceful tract offers a great site to build on. The property includes an existing mobile home and storage shed, both being sold AS IS, WHERE IS, with no repairs to be made by the seller. The property is already equipped with a well, septic system,... Seller has an accepted offer with a 48-hour right of first refusal contingency. Discover the possibilities on this 7.64-acre wooded property! Whether you're looking for a weekend retreat, hunting property, future homesite, or investment opportunity, this peaceful tract offers a great site to build on. The property includes an existing mobile home and storage shed, both being sold AS IS, WHERE IS, with no repairs to be made by the seller. The property is already equipped with a well, septic system, and public electricity. Mature hardwood timber offers privacy, natural beauty, and abundant wildlife, making it an ideal escape for outdoor enthusiasts. Conveniently located less than 1 mile from Cross Creeks National Wildlife Refuge Lee Hollow Access Point, Cross Creek Recreation Area, and only minutes from Land Between the Lakes National Recreation Area, you'll enjoy easy access to boating, fishing, hiking, camping, hunting, and countless outdoor adventures. If you've been searching for acreage with utilities already in place and endless potential, this is an opportunity you won't want to miss!

72 days on Market

- Listed by: Ali Seay 931.542.7882 Ali@ClarksvillePropertySearch.com • Coldwell Banker Southern Realty

Last updated: 09/09/2026 06:37 PM • Source: REALTRACS as distributed by MLS GRID, MLS#: 3309049

## Location

...

### Property Details

- Taxes: $184 / year
- MLS Type: Land
- County: Stewart County
- Subdivision Name: James Bishop
- Waterfront: No

### Building Information

- Lot Size: 7.64 AC

### Summary

Location and General Information

- Directions: Hwy 79/Dover Rd to Red Top Rd. 7.5 miles to Lee Hollow Rd. Property is approximately 2 miles down on the right.
- Elementary School: North Stewart Elementary

- High School: Stewart Co High School
- Middle Or Junior School: Stewart County Middle School
- Mlg Can View: Yes
- Topography: Hilly,Wooded
- Zoning: Res
- Road Frontage Type: County Road

...

1/26

589 Hayes Ridge Road, Indian Mound, TN 37079

## More information about 737 Lee Hollow Road, Indian Mound, TN 37079

737 Lee Hollow Road is a 7.64 ac of land for sale in Indian Mound, TN 37079. This property was listed for sale on July 27, 2026 by Coldwell Banker Southern Realty, it's currently listed at $73,000. This listing's school district is Stewart County School District. Nearby schools include North Stewart Elementary School, Stewart County Middle School and Stewart County High School. 737 Lee Hollow Road is a 0-bed, 0-bath 7.64 ac of land on a 332,798 sq. ft. / 7.64 acres lot.</content>
</result>

<result id="4">
<title>Boat Storage Clarksville TN | Enclosed Indoor — Voyage Boat & RV Storage</title>
<url>https://www.voyageboatandrv.com/boat-storage-clarksville-tn</url>
<content># Enclosed boat storage near Clarksville, TN

Voyage Boat & RV Storage is enclosed indoor boat storage about a half hour west of downtown Clarksville on Highway 79 in Indian Mound. Montgomery County boaters who do not want an outdoor lot can keep a boat in a private partitioned unit with extra-wide 40-foot driveways and electrical outlets inside the unit.

Clarksville has plenty of places to park a trailer in the open. This property is built for a different job: a boat inside a building, with a roll-up door, lights, and power for a tender or charger. Driveways between buildings are 40 feet wide so you are not threading a dual-axle through a mini-storage alley.

Take Highway 79 west from Clarksville to 2880 Highway 79, Indian Mound, TN 37079. The facility is in Stewart County, near the Tennessee–Kentucky border, between Clarksville and Kentucky Lake—not a Clarksville street address, but the same highway most west-side runs already use.

...

Voyage Boat & RV Storage

2880 Highway 79 Indian Mound, TN 37079</content>
</result>

<result id="5">
<title>737 Lee Hollow Rd, Indian Mound, TN 37079 | MLS# 3309049 | Redfin</title>
<url>https://www.redfin.com/TN/Indian-Mound/737-Lee-Hollow-Rd-37079/home/87343809</url>
<content>737 Lee Hollow Rd, Indian Mound, TN 37079 | MLS# 3309049 | Redfin

For sale

$73,000

Land

7.64

acres (lot)

# 737 Lee Hollow Rd, Indian Mound, TN 37079

## About this home 

Seller has an accepted offer with a 48-hour right of first refusal contingency. Discover the possibilities on this 7.64-acre wooded property! Whether you're looking for a weekend retreat, hunting property, future homesite, or investment opportunity, this peaceful tract offers a great site to build on. The property includes an existing mobile home and storage shed, both being sold AS IS, WHERE IS, with no repairs to be made by the seller. The property is already equipped with a well, septic system, and public electricity. Mature hardwood timber offers privacy, natural beauty, and abundant wildlife, making it an ideal escape for outdoor enthusiasts. Conveniently located less than 1 mile from Cross Creeks National Wildlife Refuge Lee Hollow Access Point, Cross Creek Recreation Area, and only minutes from Land Between the Lakes National Recreation Area, you'll enjoy easy access to boating, fishing, hiking, camping, hunting, and countless outdoor adventures. If you've been searching for acreage with utilities already in place and endless potential, this is an opportunity you won't want to miss!

...

## Lifestyle

0.1/10

Car required

Almost all errands need a car

Provided by Walk Score and Local Logic</content>
</result>
---


### Turn 78 (Assistant)
[tool_request: Glob]
- glob_pattern: **/canvas/sdk/*.d.ts
- target_directory: C:\Users\Arch Valor\.cursor\skills-cursor
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- offset: 80
- limit: 90

### Turn 79 (Function)
[tool_response]
Result of search in 'C:\Users\Arch Valor\.cursor\skills-cursor' (total 14 files):
- canvas\sdk\callout-tone-icons.d.ts
- canvas\sdk\canvas-tokens.d.ts
- canvas\sdk\chart-primitives.d.ts
- canvas\sdk\collapsible-section.d.ts
- canvas\sdk\dag-layout.d.ts
- canvas\sdk\diff-view.d.ts
- canvas\sdk\form-primitives.d.ts
- canvas\sdk\hooks.d.ts
- canvas\sdk\index.d.ts
- canvas\sdk\swatch.d.ts
- canvas\sdk\theme.d.ts
- canvas\sdk\todo-list.d.ts
- canvas\sdk\ui-primitives.d.ts
- canvas\sdk\usage-bar.d.ts


### Turn 80 (Function)
[tool_response]
... 79 lines not shown ...
    80|            ["Septic", "Tank installed, not perc"],
            ["Water", "Can add later"],
            ["HOA / POA", "Hard no. CC&Rs with no dues: out until docs allow RV+STR."],
            ["Clock", "~30 min of a city or large town"],
            ["Snow", "Optional"],
            ["Zoning", "Live in RV + guest pad + STR tiny house"],
            ["Cash", "~$100k preferred. Ceiling ~$300k. Do not spend emergency $35k or retirement."],
          ]}
        />
      </Stack>
    90|
      <Stack gap={8}>
        <H2>Ranked Active board</H2>
        <Text>
          Rank is fit, then time-to-close. Nationwide equal-weight pass 10 Nov
          evening. Hilham is still off the Active board. Pedestal not
          required. Call remaining agents before treating status as live.
        </Text>
        <Table
          headers={[
   100|            "Rank",
            "Listing",
            "State",
            "Price",
            "Acres",
            "Power + septic",
            "Clock",
            "Gap",
          ]}
          columnAlign={[
   110|            "right",
            "left",
            "left",
            "right",
            "right",
            "left",
            "left",
            "left",
          ]}
          rowTone={[
   120|            "info",
            "warning",
            "warning",
            "warning",
            "warning",
            "warning",
            "warning",
            "warning",
            "neutral",
            "neutral",
   130|            "neutral",
          ]}
          rows={[
            [
              "1",
              <Link href="https://www.compass.com/homedetails/291-County-Road-804-Gainesville-MO-65655/2DZT13_pid/">
                291 CR 804, Gainesville
              </Link>,
              "MO tax",
              "$55,000",
   140|              "3.33",
              "Electric + well + septic/lagoon; RV pad",
              "Gainesville ~5 min; Mountain Home AR ~39 min",
              "Still Active (CB 8 Nov). Best remaining under-cap with an RV pad.",
            ],
            [
              "2",
              <Link href="https://bluegrassteam.com/property/94-1720108-1330-River-Rd-Clarkson-KY-42726/">
                1330 River Rd, Clarkson
              </Link>,
   150|              "KY tax",
              "$40,000",
              "1.33",
              "Public water + electric + septic in",
              "Elizabethtown ~33 min",
              "MLS 1720108 still Active (CB 30 Oct). Skip adjacent MLS 1720104 (2.24 ac, power at road).",
            ],
            [
              "3",
              <Link href="https://rivers.realty/mo-real-estate/silva/0-wayne-213-mls-26061620">
   160|                0 Wayne 213, Silva
              </Link>,
              "MO tax",
              "$54,900",
              "2.04",
              "Electric + well + septic tank",
              "~45 min Poplar Bluff / Farmington",
              "Clock is the gap. No HOA. Listed 23 Sep. Still Active 10 Nov.",
            ],
            [
... 342 lines not shown ...

### Turn 81 (Assistant)
[tool_request: Write]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\tn-major-city-land.canvas.tsx
- contents: import {
  Callout,
  Grid,
  H1,
  H2,
  Link,
  Stack,
  Stat,
  Table,
  Text,
} from "cursor/canvas";

export default function TnMajorCityLand() {
  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>Tennessee lots nearer major cities</H1>
        <Text tone="secondary">
          Same-day pass 17 Nov 2026. Same locks as the nationwide hunt: Active
          or Contingent, more than 1 acre, city/utility electric on the lot,
          septic tank in, no HOA, ceiling ~$300k. Compared to 819 Jama Way
          (Maryville / Knoxville airport edge) and other TN rows already on
          the board.
        </Text>
      </Stack>

      <Grid columns={4} gap={12}>
        <Stat value="1" label="Closer than Jama to a major city and still under cap" />
        <Stat value="3" label="New TN Actives that plausibly hit meter + tank" />
        <Stat value="0" label="Nashville or Murfreesboro lots with tank + meter under $300k" />
        <Stat value="Jama" label="Still the Knoxville-edge vacant" />
      </Grid>

      <Callout tone="warning" title="Nashville and Murfreesboro stay empty at these locks">
        Ashland City, White Bluff, Woodbury, Chapel Hill, and Halls / Brown Gap
        advertise septic approval or power at the road. That is not a tank on
        the lot and not a meter on the lot. Culleoka claims septic in place in
        the blurb and “two septic sites” in the headline — treat as unverified.
      </Callout>

      <Stack gap={8}>
        <H2>Closer to a major city than Jama Way</H2>
        <Table
          headers={[
            "Listing",
            "Price",
            "Acres",
            "Clock",
            "Power + septic",
            "Gap",
          ]}
          columnAlign={["left", "right", "right", "left", "left", "left"]}
          rowTone={["info", "warning", "warning"]}
          rows={[
            [
              <Link href="https://www.redfin.com/TN/Clarksville/1200-River-Rd-37040/home/143401610">
                1200 River Rd, Clarksville
              </Link>,
              "$200,000",
              "15.7",
              "~3 miles downtown Clarksville; Nashville ~50–60 min",
              "Electric + well + septic in. Unwarranted existing house.",
              "Closest major-city clock on this pass. River frontage — flood on part of the tract even if the pad is claimed dry. R-1 AG: live-in RV + STR still need a county check. Last MLS price change 8 Jun.",
            ],
            [
              <Link href="https://www.deselmsrealestate.com/homes/658-Corvin-Road-NE/Cleveland/TN/37323/178209443/">
                658 Corvin Rd NE, Cleveland
              </Link>,
              "$88,500",
              "2.9",
              "Cleveland city ~10–15 min; Chattanooga downtown ~30–40 min",
              "Electric + water meter + 3-bed septic in. Storage building with power.",
              "Under the vacant preference. MLS Association No. Singlewide on site at no value (teardown, not a house). Stream on the lot. Price cut 13 Nov. FAR zoning / RV+STR still a county check.",
            ],
            [
              <Link href="https://www.groomeco.com/property/10219551/">
                1120 Donelson Dr, Eads
              </Link>,
              "$130,000",
              "2",
              "Memphis east / Collierville–Germantown ~25–35 min",
              "MLS utilities: electricity + two septic tanks.",
              "No recorded subdivision. 1974 mobile on site at no value. Fayette County RV+STR still a county check. Price $130k on Groome vs $150k on some portals.",
            ],
          ]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>Already on the board (clock comparison)</H2>
        <Table
          headers={["Listing", "Price", "Clock vs a major city", "Keep?"]}
          columnAlign={["left", "right", "left", "left"]}
          rowTone={["info", "neutral", "neutral"]}
          rows={[
            [
              <Link href="https://www.remax.com/tn/maryville/home-details/819-jama-way-maryville-tn-37803/15510944931356376420/M00000582/1333587">
                819 Jama Way, Maryville
              </Link>,
              "$154,900",
              "Downtown Maryville ~10 min; TYS ~15 min; Knoxville downtown ~25–35 min",
              "Still the Knoxville-edge vacant. Active. Weather head damaged; water leak; septic needs a pump/inspect for a build. Camper hookup claimed.",
            ],
            [
              <Link href="https://www.thfre.com/property/3309049/">
                737 Lee Hollow Rd, Indian Mound
              </Link>,
              "$73,000",
              "Clarksville ~33 min (Hwy 79) — outside a tight 30-min downtown clock",
              "Keep as under-cap + utilities. ROFR. Not closer than Jama to a major city.",
            ],
            [
              <Link href="https://www.coldwellbanker.com/tn/millington/0-gragg-rd/lid-P00800000H6U7qzHUBFEzz5LptExdjv1e6ZDYkyq">
                0 Gragg Rd, Millington
              </Link>,
              "$180,000",
              "North Memphis / Millington. Austin Peay highway corner",
              "Tank + meters claimed. Flag: highway frontage; Gragg Estates Sec B (CC&Rs until docs). Electric meter vs “available” still verify on site.",
            ],
          ]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>Dropped this pass (TN, nearer-city hunt)</H2>
        <Table
          headers={["Place", "Looked like", "Why it is out"]}
          rowTone={[
            "danger",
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
              <Link href="https://www.tnsmokymtnrealty.com/property/312103/">
                2405 Deep Spring Ln, Sevierville
              </Link>,
              "$172.5k, 5.18 ac, electric + well + septic",
              "Annual HOA. Homestead in Wears Valley.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/4732-Brown-Gap-Rd-Knoxville-TN-37918/TOOFD_pid/">
                4732 Brown Gap Rd, Knoxville
              </Link>,
              "$127.5k, 1.37 ac, Halls",
              "Septic permit, not a tank. Electric/water available.",
            ],
            [
              <Link href="https://pagaly.com/under-190k-near-nashville-8-acre-creekside-meadow-with-100-ft-rock-cliff-approved-septic/">
                100 Henley Rd, Ashland City
              </Link>,
              "$188k, 8 ac, ~25–30 min downtown Nashville",
              "Septic permit. Electric and water at the road.",
            ],
            [
              <Link href="https://www.nashvillesmls.com/listing/3314275-1-old-county-house-rd-white-bluff-tn-37187/">
                1 Old County House Rd, White Bluff
              </Link>,
              "$169.9k, 5 ac",
              "3-bed septic approval. Electric at the road.",
            ],
            [
              <Link href="https://www.coldwellbanker.com/tn/woodbury/2917-old-mcminnville-hwy/lid-P00800000HCtXLrM0ijaeX4VDIsGNOT8JLM67qtw">
                2917 Old McMinnville Hwy, Woodbury
              </Link>,
              "$132.5k, 5.02 ac",
              "3-bed septic permit. Electric at the road.",
            ],
            [
              <Link href="https://usdaproperties.com/property/tn/37323/9017454917/">
                367 Humbard Rd SE, Cleveland
              </Link>,
              "$89.9k, 2.31 ac, 1,000-gal tank (2025)",
              "Electricity at the road. Seller used solar for the camper.",
            ],
            [
              <Link href="https://www.thfre.com/property/3304285/">
                2523 Baptist Church Rd, Culleoka
              </Link>,
              "$274k, 7.56 ac, ~20 min Columbia",
              "Headline is two septic sites. MLS utilities show water available. Not a clean tank + meter hit. Columbia is not Nashville.",
            ],
            [
              <Link href="https://www.remax.com/tn/franklin/home-details/5904-davis-hollow-rd-franklin-tn-37064/9414447943619628399/M00000574/2807344">
                5904 Davis Hollow Rd, Franklin
              </Link>,
              "$108.5k, existing septic + new electric",
              "0.65 acre. Fails >1 acre.",
            ],
          ]}
        />
      </Stack>
    </Stack>
  );
}


### Turn 82 (Function)
[tool_response]
Wrote contents to C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\tn-major-city-land.canvas.tsx

Canvas TypeScript check: no errors.

### Turn 83 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: Last live check: **16 Nov 2026, midday ET**. Hunt ceiling **~$300k**. Vacant preferred **~$100k**. RV pedestal not required. Slack test posted to `#propertysearch`.
- new_string: Last live check: **17 Nov 2026, evening ET** (Tennessee nearer-major-city pass). Hunt ceiling **~$300k**. Vacant preferred **~$100k**. RV pedestal not required. Slack test posted to `#propertysearch`.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: | 819 Jama Way, Maryville TN | KAARMLS 1333587 | Stretch | Active $154.9k · electric + septic on lot (weather head damaged) | https://theknoxfox.com/home/819-jama-way-maryville-tn-37803-7114aec3 |
- new_string: | 819 Jama Way, Maryville TN | KAARMLS 1333587 | Stretch | Active $154.9k · electric + septic on lot (weather head damaged) | https://www.remax.com/tn/maryville/home-details/819-jama-way-maryville-tn-37803/15510944931356376420/M00000582/1333587 |
| 658 Corvin Rd NE, Cleveland TN | RealTracs 3251299 | Under | Active $88.5k (13 Nov cut) · electric + water meter + 3-bed septic; MH no value | https://www.deselmsrealestate.com/homes/658-Corvin-Road-NE/Cleveland/TN/37323/178209443/ |
| 1200 River Rd, Clarksville TN | RealTracs 3169911 | Stretch | Active $200k · electric + well + septic; 15.7 ac river; unwarranted house | https://www.redfin.com/TN/Clarksville/1200-River-Rd-37040/home/143401610 |
| 1120 Donelson Dr, Eads TN | MAAR 10219551 | Stretch | Active $130k · electric + two septics; 1974 MH no value | https://www.groomeco.com/property/10219551/ |
| 0 Gragg Rd, Millington TN | MAAR 10214787 | Stretch | Active $180k · tank + meters claimed; Austin Peay corner; Gragg Estates CC&Rs until docs | https://www.coldwellbanker.com/tn/millington/0-gragg-rd/lid-P00800000H6U7qzHUBFEzz5LptExdjv1e6ZDYkyq |
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- old_string: Live pull **16 Nov 2026 midday:** Alton MO 1640 CR 203 **Pending** (CB). Spencer still $119k. Posted to `#propertysearch`. https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848380530519
- new_string: **17 Nov 2026 TN nearer-major-city pass:** Same lot locks. No Nashville/Murfreesboro lot with tank + meter under ~$300k. New TN Actives closer to a major city than Jama Way: [1200 River Rd, Clarksville](https://www.redfin.com/TN/Clarksville/1200-River-Rd-37040/home/143401610) $200k (3 mi downtown; flood + R-1 AG); [658 Corvin Rd NE, Cleveland](https://www.deselmsrealestate.com/homes/658-Corvin-Road-NE/Cleveland/TN/37323/178209443/) $88.5k (Cleveland/Chattanooga; MH teardown); [1120 Donelson Dr, Eads](https://www.groomeco.com/property/10219551/) $130k (Memphis east; MH no value). Jama Way still Active $154.9k (Knoxville airport edge). Lee Hollow still ~33 min Clarksville. Canvas: `canvases/tn-major-city-land.canvas.tsx`.

Live pull **16 Nov 2026 midday:** Alton MO 1640 CR 203 **Pending** (CB). Spencer still $119k. Posted to `#propertysearch`. https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848380530519
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- old_string: Last updated: 2026-11-16 (land/house Slack: #propertysearch)
- new_string: Last updated: 2026-11-17 (TN nearer-major-city land pass)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- old_string: Live board: `land-utilities-watch.md`. Analysis: `canvases/land-utilities-100k.canvas.tsx`. Last live pull **16 Nov midday:** Alton MO **Pending**. Spencer still $119k. Slack `#propertysearch` test: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848380530519. Vacant under-cap still: Gainesville MO $55k; Clarkson KY **MLS 1720108** $40k; Silva MO $54.9k; Lee Hollow TN $73k (ROFR). New stretch from 10 Nov: Maryville TN Jama Way $154.9k (meter + septic, no pedestal).
- new_string: Live board: `land-utilities-watch.md`. Analysis: `canvases/land-utilities-100k.canvas.tsx`. TN nearer-city board: `canvases/tn-major-city-land.canvas.tsx`. Last live pull **17 Nov evening:** no Nashville tank+meter under cap. New TN: Cleveland Corvin $88.5k; Clarksville River Rd $200k; Eads Donelson $130k. Jama Way still Active $154.9k. **16 Nov:** Alton MO **Pending**. Spencer still $119k. Slack `#propertysearch` test: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848380530519. Vacant under-cap still: Gainesville MO $55k; Clarkson KY **MLS 1720108** $40k; Silva MO $54.9k; Lee Hollow TN $73k (ROFR).

### Turn 84 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 85 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 86 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md has been updated.

### Turn 87 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md has been updated.

### Turn 88 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md has been updated.

### Turn 89 (Assistant)
There are a few Tennessee lots nearer a **major** city than [819 Jama Way, Maryville](https://www.remax.com/tn/maryville/home-details/819-jama-way-maryville-tn-37803/15510944931356376420/M00000582/1333587) ($154.9k, still Active). There is **no** Nashville or Murfreesboro listing that has a septic **tank** and a **meter on the lot** under ~$300k. Those “near Nashville” ads are almost all a perc/permit plus power at the road.

**Closer than Jama to a major city (same locks, 17 Nov):**

1. [1200 River Rd, Clarksville](https://www.redfin.com/TN/Clarksville/1200-River-Rd-37040/home/143401610) — **$200k**, 15.7 acres. About **3 miles** from downtown Clarksville. Electric, well, and septic in. Existing house is not warranted. River frontage (flood on part of the tract). R-1 AG: live-in RV and STR still need a county check.

2. [658 Corvin Rd NE, Cleveland](https://www.deselmsrealestate.com/homes/658-Corvin-Road-NE/Cleveland/TN/37323/178209443/) — **$88.5k**, 2.9 acres. Cleveland itself is a city; Chattanooga downtown is roughly **30–40 minutes**. Electric, water meter, and a 3-bed septic are in. No HOA on the MLS. Singlewide on site at no value (teardown, not a house). Stream on the lot. Cut $500 on 13 Nov.

3. [1120 Donelson Dr, Eads](https://www.groomeco.com/property/10219551/) — **$130k**, 2 acres. Memphis east / Collierville–Germantown clock, about **25–35 minutes**. MLS lists electricity and two septic tanks. 1974 mobile on site at no value.

[0 Gragg Rd, Millington](https://www.coldwellbanker.com/tn/millington/0-gragg-rd/lid-P00800000H6U7qzHUBFEzz5LptExdjv1e6ZDYkyq) ($180k) is also a Memphis-north clock with a tank and meters claimed, but it sits on **Austin Peay** and is in Gragg Estates — treat CC&Rs as open until the docs are read.

**Already on the board, not closer:** [Lee Hollow, Indian Mound](https://www.thfre.com/property/3309049/) is still ~**33 minutes** to Clarksville. Spencer, Bybee, Jamestown, and Dover are farther from a major city than Jama.

Dropped this pass (looked close, failed a lock): Sevierville Deep Spring (HOA), Knoxville Brown Gap (permit only), Ashland City / White Bluff / Woodbury (permit + power at the road), Cleveland Humbard (tank in, **electric at the road**), Culleoka Baptist Church (septic *sites*, not a clean tank+meter hit), Franklin Davis Hollow (0.65 acre).

The comparison board is in `tn-major-city-land.canvas.tsx`.

### Turn 90 (Human)
<timestamp>Tuesday, Nov 17, 2026, 10:32 PM (UTC-5)</timestamp>
<user_query>
run the same search near major cities in missouri
</user_query>

### Turn 91 (Assistant)
I’ll use the same lot locks and scan Missouri around St. Louis, Kansas City, Springfield, Columbia, and Joplin.
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- offset: 88
- limit: 25
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- limit: 50
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find Missouri acreage with septic tank and electric on the lot under $300k near major cities.","search_term":"Missouri land for sale 1+ acre septic tank electric under $300000 Active 2026 no HOA"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Hunt septic-in lots near St. Louis metro.","search_term":"land for sale near St Louis Missouri septic tank electric acreage under 300000"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Hunt septic-in lots near Kansas City metro.","search_term":"Kansas City Missouri land septic tank installed electric 2 acres under 300000"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Hunt septic-in lots near Springfield and Columbia MO.","search_term":"Springfield Columbia Missouri land for sale septic electric 1 acre under 300000"}
- namespace: cursor
- toolName: WebSearch

### Turn 92 (Function)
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

Live board: `land-utilities-watch.md`. Analysis: `canvases/land-utilities-100k.canvas.tsx`. TN nearer-city board: `canvases/tn-major-city-land.canvas.tsx`. Last live pull **17 Nov evening:** no Nashville tank+meter under cap. New TN: Cleveland Corvin $88.5k; Clarksville River Rd $200k; Eads Donelson $130k. Jama Way still Active $154.9k. **16 Nov:** Alton MO **Pending**. Spencer still $119k. Slack `#propertysearch` test: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848380530519. Vacant under-cap still: Gainesville MO $55k; Clarkson KY **MLS 1720108** $40k; Silva MO $54.9k; Lee Hollow TN $73k (ROFR).

**Slack:** land/house posts go to SaylorFamily `#propertysearch` (`C0CJ447LJG6`), locked 16 Nov 2026. Not `#b2houselistings`. `#carsearch` stays Camry-only.

**Foreclosure / REO / auction:** scan every refresh (locked 10 Nov 2026). Same lot locks. Include bank-owned and HUD/REO if Active or Contingent. Courthouse/pre-foreclosure with no MLS still gets a pass, but septic and electric must be verifiable. **16 Nov:** Alton MO 1640 CR 203 **Pending** (was Active REO $89.5k). **Brooks has a HUD HomeStore account in Chrome (10 Nov evening).** Do not store login, password, or 2FA. Bidding still needs a HUD-registered broker. HUD filters do not replace septic / electric-on-lot / >1 acre / no-HOA checks.

**House option:** cash **~$300k** (raised 10 Nov from ~$250k) if the lot already has a **site-built** house/cabin **and** city/utility electric on the lot. **RV pedestal is not required.** **No mobile / manufactured homes.** **Basement is a nice-to-have**, not a must. **Vacant land remains a co-equal option.** Combined board: `canvases/house-rv-250k.canvas.tsx`. Evening 10 Nov: Sims AR $79k; Casper WY $240k; Paris TN $209.9k shop. Harriman Pending (out). Valley Head Contingent **stays in results**. Gadsden Way still out (no septic). New stretch vacant: Flippin AR, Waverly TN, Bybee TN, Jamestown TN, Dover Standing Rock.

   110|This is housing + rental offset, not the $152k business. Do not spend emergency $35k or retirement.


### Turn 93 (Function)
[tool_response]
# Land with power + septic (~$100k)

Chat: land hunt (this thread). Refresh on demand: say **refresh**. Do not quote a prior session’s status without re-fetching primary MLS the same day.

Last live check: **17 Nov 2026, evening ET** (Tennessee nearer-major-city pass). Hunt ceiling **~$300k**. Vacant preferred **~$100k**. RV pedestal not required. Slack test posted to `#propertysearch`.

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
| 1330 River Rd, Clarkson KY (1.33 ac septic-in) | Metro Search 1720108 | Under | Active $40k (16 Nov; bluegrassteam 404) | https://www.remax.com/ky/clarkson/home-details/1330-river-rd-clarkson-ky-42726/6962879031275081773/M00000290/1720108 |
    30|| 0 Wayne 213, Silva MO | MARIS 26061620 | Under | Active $54.9k (clock ~45 min) | https://rivers.realty/mo-real-estate/silva/0-wayne-213-mls-26061620 |
| 737 Lee Hollow Rd, Indian Mound TN | RealTracs 3309049 | Under | Active $73k + ROFR (THFRE 10 Nov) | https://www.thfre.com/property/3309049/ |
| 706 Topside Dr, Spencer TN | 243934 / RealTracs 3184193 | Stretch | Active $119k — Slack if below $119k | https://www.soldbyfarley.com/property/243934/ |
| 910 MC 7097, Flippin AR | 1348447 | Stretch | Active $119.9k · 50-amp RV pad + septic | https://www.remax-midstates.com/realestate/details/118083678/910-mc-7097-flippin-ar-72634 |
| 819 Jama Way, Maryville TN | KAARMLS 1333587 | Stretch | Active $154.9k · electric + septic on lot (weather head damaged) | https://www.remax.com/tn/maryville/home-details/819-jama-way-maryville-tn-37803/15510944931356376420/M00000582/1333587 |
| 658 Corvin Rd NE, Cleveland TN | RealTracs 3251299 | Under | Active $88.5k (13 Nov cut) · electric + water meter + 3-bed septic; MH no value | https://www.deselmsrealestate.com/homes/658-Corvin-Road-NE/Cleveland/TN/37323/178209443/ |
| 1200 River Rd, Clarksville TN | RealTracs 3169911 | Stretch | Active $200k · electric + well + septic; 15.7 ac river; unwarranted house | https://www.redfin.com/TN/Clarksville/1200-River-Rd-37040/home/143401610 |
| 1120 Donelson Dr, Eads TN | MAAR 10219551 | Stretch | Active $130k · electric + two septics; 1974 MH no value | https://www.groomeco.com/property/10219551/ |
| 0 Gragg Rd, Millington TN | MAAR 10214787 | Stretch | Active $180k · tank + meters claimed; Austin Peay corner; Gragg Estates CC&Rs until docs | https://www.coldwellbanker.com/tn/millington/0-gragg-rd/lid-P00800000H6U7qzHUBFEzz5LptExdjv1e6ZDYkyq |
| 1020 Rhodes Rd, Bybee TN | KAARMLS 1331237 | Stretch | Active $145k · 50-amp + septic | https://www.compass.com/homedetails/1020-Rhodes-Rd-Bybee-TN-37713/TKGWU_pid/ |
    40|| 186 Crockett Cemetery Rd, Jamestown TN | 245594 | Stretch | Active $179k · 200-amp shop + septic | https://www.soldbyfarley.com/property/245594/ |
| 22 Old Bullen Gap Rd, Blue Ridge GA | 422394 | Stretch | Active $189.9k | https://www.compass.com/homedetails/22-Old-Bullen-Gap-Rd-Blue-Ridge-GA-30513/QVYQT_pid/ |
| 234 Lower Standing Rock Rd, Dover TN | 3521011 | Stretch | Active $235k · dual RV + septic (revived at $300k ceiling) | https://bdgpartners.com/listing/mtrmls/3521011/Dover/234-Lower-Standing-Rock-Rd/ |
| 16471 Hwy 20, Casper WY | 20263876 | Stretch | Active $240k (CB 5 Nov) | https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/ |
| 174 Turkey Town Rd, Hilham TN | KAARMLS 1333829 | — | **Expired 25 Sep 2026** (watch for relist; syndication still stale-Active) | https://www.compass.com/homedetails/174-Turkey-Town-Rd-Hilham-TN-38568/S3V8G_pid/ |
| 108 Alamillo Rd, San Acacia NM | SWMLS 1113491 | Under | Active $80k · 1.4 ac · new 3-bed septic · electricity connected | https://www.nmhousesearch.com/listing/1113491-108-alamillo-road-san-acacia-nm-87831/ |
| 8504 US Hwy 166, Arkansas City KS | SCKMLS 668434 | Under | **Contingent** $50k · 2.62 ac · electric + two septics + RV hookups · flood + industrial. Listing page only — never the 67005 index | https://usdaproperties.com/property/ks/67005/8973832683/ |
| 8804 Becker Rd, Springwater NY | NYSAMLS S1689467 | Under | Active $56.9k · 1.4 ac · 100-amp + 30-amp RV · **septic holding tank** | https://canaanrealtyny.com/ny/springwater/8804-becker-road/ |

## New-listing scan queries
    50|
... 40 lines not shown ...

### Turn 94 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [291 County Road 804, Gainesville, MO 65655 - MLS# 60322873 - Coldwell Banker](https://www.coldwellbanker.com/mo/gainesville/291-county-road-804/lid-P00800000HAZ8V6q7QHF8KqL0t3iEU4nT3BZdC5p)
2. [291 County Road 804, Gainesville, MO 65655 | 3.33 Acres | $55,000 | AREG](https://springfieldmohomesforsale.com/homes/291-county-road-804-gainesville-mo-65655-60322873/)
3. [3472 Reno Springs Road, Reeds Spring, MO 65737 | 5 Acres | $90,000 | AREG](https://springfieldmohomesforsale.com/homes/3472-reno-springs-road-reeds-spring-mo-65737-60338327/)
4. [19 LAST CHANCE LN, GRAVOIS MILLS, MO 65037 | REMAX](https://www.remax.com/mo/gravois-mills/home-details/19-last-chance-ln-gravois-mills-mo-65037/3707079377415924140/M00000361/3583366)
5. [4838 Dulin Creek Rd, House Springs, MO 63051 | MLS #26036071](https://www.compass.com/homedetails/4838-Dulin-Creek-Rd-House-Springs-MO-63051/I2SMP_pid/)

Synthesis:
Yes—several active 2026 Missouri listings match: 291 County Road 804, Gainesville: 3.33 acres, $55,000, electric/septic/well, no HOA [1][2]. 3472 Reno Springs Rd, Reeds Spring: 5 acres, $90,000, electric/septic/well, no HOA [3]. 19 Last Chance Ln, Gravois Mills: 7.95 acres, $125,000, electric/septic/well, no HOA [4]. 4838 Dulin Creek Rd, House Springs: 6.49 acres, $75,000, electric/septic, no HOA [5].

Highlights:
<result id="1">
<title>291 County Road 804, Gainesville, MO 65655 - MLS# 60322873 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/mo/gainesville/291-county-road-804/lid-P00800000HAZ8V6q7QHF8KqL0t3iEU4nT3BZdC5p</url>
<content>See 12 photos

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
<title>291 County Road 804, Gainesville, MO 65655 | 3.33 Acres | $55,000 | AREG</title>
<url>https://springfieldmohomesforsale.com/homes/291-county-road-804-gainesville-mo-65655-60322873/</url>
<content>291 County Road 804, Gainesville, MO 65655 | 3.33 Acres | $55,000 | AREG

1 / 12 View all 12 photos

 Active Listed 185 days ago · MLS #60322873 

$55,000 Reduced $5,000 on Sep 9 

# 291 County Road 804, Gainesville, MO 65655

Lot

3.33 ac

...

## About this home

Ozarks Getaway with Pond and Utilities in PlaceWooded Ozarks Acreage with Pond, Utilities, and RV Setup Near Gainesville, Missouri. Located just 5 minutes from Gainesville, this 3.33-acre property offers the privacy, flexibility, and natural setting that buyers are searching for in the Missouri Ozarks. Mostly wooded with a peaceful pond and a blend of open and shaded ground, the property creates a quiet retreat while still providing convenient access to town and nearby recreation. A level, cleared pad is already in place and ready for an RV, camper, or mobile home, making this an ideal setup for a weekend getaway, full-time residence, hunting basecamp, or future homesite. Utilities are already established with electric, septic, and a private well that is less than two years old, saving a new owner significant time and expense. The land offers usable terrain with room to enjoy outdoor living, gardening, recreation, or additional improvements. The pond adds character and creates a relaxing atmosphere that is difficult to find in smaller acreage tracts. Located less than 20 minutes from Bull Shoals Lake, the property places you close to some of the best boating, fishing, and outdoor recreation in the Ozarks while still maintaining a secluded country feel. With no restrictions in place, you have the freedom to use the property the way that best fits your lifestyle and goals. Whether you are looking for a recreational property, RV getaway, investment opportunity, or future build site, this acreage offers a strong combination of utilities, privacy, location, and flexibility.

...

Exterior and lot

Lot
: 3.33 acres
Lot features
: Acreage, Pond(s), Few Trees, Wooded/Cleared Combo
Fence
: Barbed Wire

Utilities

Utilities
: Electricity Available, Lagoon, Septic System, Private Well Available, Telephone Line

Cost and details

Taxes
: $94/yr (2025)
HOA / COA dues
: None
Financing the seller will consider
: Cash, Conventional
Type
: Acreage
Subdivision
: N/A
County
: Ozark

...

### Is there an HOA?

No. The listing shows no homeowners association.</content>
</result>

<result id="3">
<title>3472 Reno Springs Road, Reeds Spring, MO 65737 | 5 Acres | $90,000 | AREG</title>
<url>https://springfieldmohomesforsale.com/homes/3472-reno-springs-road-reeds-spring-mo-65737-60338327/</url>
<content>3472 Reno Springs Road, Reeds Spring, MO 65737 | 5 Acres | $90,000 | AREG

1 / 19 View all 19 photos

 Active Listed 2 days ago · MLS #60338327 

$90,000 

# 3472 Reno Springs Road, Reeds Spring, MO 65737

Lot

5 ac

Ask about this home, the neighborhood, or how buying works. Instant answers from our AI, with a local Realtor when you want one.

## About this home

5 ACRES WITH EXISTING UTILITIES - TWO PURCHASE OPTIONS!Discover the possibilities with this 5-acre property featuring an existing well, septic system, and electricity from a previously located home. Whether you're looking to build your dream home, establish a private retreat, or invest in acreage, this property offers a great opportunity!Offered at $90,000, including the 5 acres and an existing small structure that is currently connected to electricity only.LAND ONLY OPTION - $50,000! If the structure does not suit your needs, the seller is willing to remove it and sell the 5 acres for $50,000.Two purchase options with plenty of potential! Don't miss this opportunity to own 5 acres with existing utility infrastructure. Buyer to verify the condition and suitability of all utilities for intended use.

...

Exterior and lot

Lot
: 5 acres
Lot features
: Acreage, Wooded, Wooded/Cleared Combo, Cleared, Mature Landscaping
Fence
: None

Utilities

Utilities
: Electricity Available, Septic System, Private Well Available

Cost and details

Taxes
: $302/yr (2024)
HOA / COA dues
: None
Financing the seller will consider
: Cash, FHA, Conventional
Type
: Acreage
Subdivision
: N/A
County
: Christian

...

### Is there an HOA?

No. The listing shows no homeowners association.

...

Listing data last updated November 14, 2026 at 8:27 am CST. Source: Southern Missouri Regional MLS (SOMO). MLS #60338327.</content>
</result>

<result id="4">
<title>19 LAST CHANCE LN, GRAVOIS MILLS, MO 65037 | REMAX</title>
<url>https://www.remax.com/mo/gravois-mills/home-details/19-last-chance-ln-gravois-mills-mo-65037/3707079377415924140/M00000361/3583366</url>
<content>$125,000

# 19 LAST CHANCE LN, GRAVOIS MILLS, MO 65037

7.95 acres

 zone

Listed by Berkshire Hathaway Homeservices Select Properties, Timothy Melton (314) 920-7789

Status: Active

## Property description for 19 Last Chance Ln, Gravois Mills, MO 65037

Virtual Tour

Situated at the top of Upper Hill Drive, this lot provides spectacular elevated views overlooking the 44MM and abundant woodland surroundings — a serene setting that promises peace and tranquility. Enjoy plenty of room to roam with wildlife, great camping spots, and scenic views year-round. This remarkable property presents an ideal canvas for your custom home, or RV retreat close to Lakefront Restaurants and Entertainment like Big Dicks, Red Fox, and near Ozark International Raceway and the town of Laurie. With electricity, your own private deep well, and private septic on the property, this is the perfect turnkey lot with NO RESTRICTIONS!

### QUICK OVERVIEW

- 105 Days on website
- 7.95 acres lot

### HOA FEATURES

Association Fee

0

Association Fee Includes

None

...

Lot Size Acres

7.95

Lot Size Square Feet

346302

...

### FINANCIAL INFO

Tax Annual Amount

$212

Tax Year

2025

...

Updated Friday, May 1, 2026 at 7:58:04 PM</content>
</result>

<result id="5">
<title>4838 Dulin Creek Rd, House Springs, MO 63051 | MLS #26036071</title>
<url>https://www.compass.com/homedetails/4838-Dulin-Creek-Rd-House-Springs-MO-63051/I2SMP_pid/</url>
<content>4838 Dulin Creek Rd, House Springs, MO 63051 | MLS #26036071

4838 Dulin Creek Rd

House Springs, MO 63051

$75,000

Price

282,704 / 6.49 Lot Size / Acres

## Description

Build your dream home on this 6.49-acre House Springs retreat, complete with stunning rolling hillside views, abundant trees, and privacy… plus a valuable head start on development. Extensive improvements are already in place: clearing, grading, drainage work, rock excavation, a widened driveway entrance, expanded access road, culvert installation, and additional leveling to maximize usable space. Water, septic, and electric are all available, with the water line located and ready for meter installation... Build your dream home on this 6.49-acre House Springs retreat, complete with stunning rolling hillside views, abundant trees, and privacy… plus a valuable head start on development. Extensive improvements are already in place: clearing, grading, drainage work, rock excavation, a widened driveway entrance, expanded access road, culvert installation, and additional leveling to maximize usable space. Water, septic, and electric are all available, with the water line located and ready for meter installation and the septic system already marked. Multiple buildable areas offer flexibility for a home, shop, pole barn, or outdoor retreat. No HOA or subdivision restrictions mean you're free to create the lifestyle you've envisioned. Enjoy gorgeous views and peaceful surroundings while staying close to shopping, dining, and Hwy 30. Bring your builder and your vision, and come see your new home today!

...

LISTING UPDATED: 06/30/2026 02:33 PM

## Property Details for 4838 Dulin Creek Road

| Status | Active |
| --- | --- |
| MLS # | 26036071 |
| Days on Market | 27 |
| Taxes | $156 / year |
| HOA Fees | - |
| Condo/Co-op Fees | - |
| Property Type | Land |
| MLS Type | Land |
| Year Built | - |
| Lot Size | 6.49 AC |
| County | Jefferson County |

...

Taxes and HOA Information

- List AOR: St. Louis Association of REALTORS
- Parcel Number: 07-2.0-04.0-3-010-009

- Tax Annual Amount: $156.00
- Tax Year: 2025
- AssociationYN: No

...

- Documents Count: 2
- Photos Count: 12
- Disclosures: See Seller's Disclosure
- Ownership Type: Private

Utilities

- Sewer: Septic Tank
- Utilities: Electricity Available, Sewer Not Connected, Water Available

- Water Source: Public

...

| Feb 27, 2017 | Pending MARIS #16083951 | | — |

...

Nearby schools include Cedar Springs Elementary School, Northwest Valley ... 4838 Dulin Creek Road is a 0-bed, 0-bath, 6.49 ac of land on a 282,704 sq. ft. / 6.49 acres lot.</content>
</result>
---


### Turn 95 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [1044 Birch Dr, Lonedell, MO 63060 — USDA Eligible](https://usdaproperties.com/property/mo/63060/7608570547/)
2. [1044  Birch Drive , Lonedell, MO | MLS# 26014451 | RedKey Realty Leaders | Circa Properties](https://circastl.com/mo-real-estate/lonedell/1044-birch-drive-mls-26014451)
3. [910 Old Eatherton, Wildwood, MO 63038 - MLS 25006722 - Coldwell Banker](https://www.coldwellbankerhomes.com/mo/wildwood/910-old-eatherton/pid_63545983/)
4. [15 acres · 8135 Valley Springs Drive, Dittmer · MO 63023 · $225,000](https://www.oakhausland.com/listings/MIS208713470)
5. [000  Willow Creek Road Lot 2 , Union, MO | MLS# 26059342 - Realty Executives of St. Louis](https://realtyexecutives.rewsllc.com/mo-real-estate/union/000-willow-creek-road-lot-2-mls-26059342)

Synthesis:
Yes. Best matches are 1044 Birch Dr, Lonedell: 2.47 acres with Ameren electric, private septic, and well for $35,000 [1][2]. 910 Old Eatherton, Wildwood: 3.38 wooded acres with well and septic for $249,900 [3]. 8135 Valley Springs Dr, Dittmer: 15 acres with electric, well, and septic for $225,000 [4]. 000 Willow Creek Rd Lot 2, Union: 4.87 acres with electric at road and approved conventional septic for $121,750 [5].

Highlights:
<result id="1">
<title>1044 Birch Dr, Lonedell, MO 63060 — USDA Eligible</title>
<url>https://usdaproperties.com/property/mo/63060/7608570547/</url>
<content>1044 Birch Dr, Lonedell, MO 63060 — USDA Eligible

# 1044 Birch Dr

Lonedell, MO 63060

 

$35,000

1044 Birch Dr, Lonedell, MO

✓ USDA Eligible$0 down payment may be available

📅 Listed 2026-03-12

## Why USDA?

- $0 down payment
- Competitive interest rates
- Low & no-PMI programs
- Flexible credit options

## About This Property

Looking for the perfect spot for your tiny home or manufactured home? This 2.5-acre corner lot is ready for your plans! The land has already been cleared and is level, making it ideal for an easy build in Franklin County. Utilities are there, saving you time and money, including a well, a private septic system, and electric service provided by Ameren. Enjoy the space and flexibility of acreage while still having essential utilities ready to go. Whether you're looking to build a tiny home retreat, a manufactured home, or a peaceful country living setup, this property offers a great opportunity. Bring your vision to Lonedell and make it yours!

## Price analysis

Asking price$35,000 ▼ $5,808 14.2% below the average estimate Avg. estimated value$40,808

...

## Property Details

Type
: Land
Lot size
: 2.47 acre lot
HOA
: $5/mo
Annual tax
: $146
ZIP code
: 63060

...

### Land Info

- Lot Description: Adjoins Wooded Area, Cleared, Corner Lot, Level
- Lot Size Acres: 2.47
- Lot Size Source: Public Records
- Lot Size Square Feet: 107593

...

### Other Property Info

- Annual Tax Amount: 147
- Source Listing Status: Active
- County: Franklin
- Cross Street: Nancy
- Current Use: Residential
- Directions: Gps Friendly
- Tax Year: 2025
- Source Property Type: Land
- Area: 394 - Grandview
- Source Neighborhood: West Woods
- Parcel Number: 31-5-160-0-002-064000
- Subdivision: West Woods
- Zoning: Residential

### Utilities

- Electric: Ameren
- Sewer: Septic Tank
- Water Source: Well</content>
</result>

<result id="2">
<title>1044  Birch Drive , Lonedell, MO | MLS# 26014451 | RedKey Realty Leaders | Circa Properties</title>
<url>https://circastl.com/mo-real-estate/lonedell/1044-birch-drive-mls-26014451</url>
<content>1044 Birch Drive , Lonedell, MO | MLS# 26014451 | RedKey Realty Leaders | Circa Properties

Price Reduced

# 1044 Birch Drive

Lonedell, MO 63060

$35,000

View all 9 photos 

## Details

Looking for the perfect spot for your tiny home or manufactured home? This 2.5-acre corner lot is ready for your plans! The land has already been cleared and is level, making it ideal for an easy build in Franklin County. Utilities are there, saving you time and money, including a well, a private septic system, and electric service provided by Ameren. Enjoy the space and flexibility of acreage while still having essential utilities ready to go. Whether you're looking to build a tiny home retreat, a manufactured home, or a peaceful country living setup, this property offers a great opportunity. Bring your vision to Lonedell and make it yours!

## Specs

Type Lot/Land Lot Size 2.47 acres Assoc Fee $65 Assoc Fee Paid Annually Taxes Paid $147

## Lots & Building Features

Assoc Fee $65 Assoc Fee Paid Annually Sewer Septic Tank Tax Year 2025 Taxes Paid $147 Water Well

...

## Area

City Lonedell County Franklin School District Lonedell R-XIV Subdivision West Woods</content>
</result>

<result id="3">
<title>910 Old Eatherton, Wildwood, MO 63038 - MLS 25006722 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/mo/wildwood/910-old-eatherton/pid_63545983/</url>
<content>910 Old Eatherton, Wildwood, MO 63038 - MLS 25006722 - Coldwell Banker

# 910 Old Eatherton Wildwood, MO 63038

 $249,900 

- For Sale
- Active
- Lots/Land
- 3.38 Acres

Rare 3.38 Acre Wooded Building Homesite in Wildwood, Missouri! Dicover a unique Opportunity to Build your Custom Home on 3+ Wooded Acres in one of Glencoe's most desireable areas! This Private tree lined parcel offers road frontage allowing you to design a homesite oriented toward the quiet roadwhile benefittintg from convienent access to main thouroghfares. The lot is naturally buffered by mature trees and is surrounded by a neighboring 12 acre estate, creating a sense of space, privacy, and long-term protection from dense developement. With generous acreage, there is ample room to set the home back from the road, incorporate landscaing or berms and create a peaceful retreat that lives much larger than its footprint! Ideal for Buyers seeking custom-build opportunity! This properrty offers Flexibilityand Independence with well and septic, No HOA Restrictions, and the freedom to design a residence that fits your lifestyle. Comparable acerage with this level of privacy and accessibility is invreasingly rare in Wildwood! Whether you're envisioning a Private Retreat, or Long Term Investment, this Parcel Delivers Excetional Value, Location, and Potential! Bring Your Builder and Your Vision - Opportunities like this Do Not come Along Often! This Land is just minutes from Schools, Shopping and Major Thoroughfares! 10 minutes from the Chesterfield Airport, and 25 minutes from Lambert Airport!! Existing Subdivision Dismantled, NO FEES! NO Restrictions (Beside Municipal/County), Build The Dream Home You Want! Call for Viewing Today!

...

### General

- Price: $249,900
- Taxes: $1,868 (2024)
- Status: Active
- Type: Lots/Land
- Source: MARIS
- MLS ID: 25006722
- Updated: 7/31/2026
- Added to Site: 641 day(s) ago

...

### Location

- Area: 347 - Lafayette
- County: St. Louis
- Township: Wildwood
- Subdivision: Paige Estates 
- Cross Streets: 109
- Driving Directions: Hwy 109 south of Wildhorse or north of 100, to Old Eatherton on the west side of 109
- Total Lots Available: 1

...

### Utilities

- Sewer: None
- Water: None
- Utility Description: Sewer Not Available, None, Water Not Available

...

### Lot Features

- Lot Size (Acres): 3.38
- Lot Size (Sq. Ft.): 147,233
- Lot Size Source: Public Records
- Lot Dimensions: 115 x 433 x 32 x 512 x 554
- Frontage: City Street
- Street/Road Desc.: Asphalt, Chip And Seal, Paved
- Topography: Level, Rolling
- Lot Features: Adjoins Wooded Area, Pie Shaped Lot, Scattered Woods, Irregular Lot, Gently Rolling, Level, Wooded, Open Lot, Some Trees
- Development Status: Raw Land, Site Plan Filed, Surveyed
- Zoning: Single-Family

...

9</content>
</result>

<result id="4">
<title>15 acres · 8135 Valley Springs Drive, Dittmer · MO 63023 · $225,000</title>
<url>https://www.oakhausland.com/listings/MIS208713470</url>
<content>15 acres · 8135 Valley Springs Drive, Dittmer · MO 63023 · $225,000

# 8135 Valley Springs Drive

$225,000 11 photographs

## A home on 15 acres in Jefferson County, wooded

- 15 acres
- Jefferson County
- 4 bedrooms
- 2 baths
- 1,792 sq ft

Listed by Hybrid Real Estate · (314) 517-5184 (3145175184)

Welcome to your country retreat in Dittmer, Missouri. Situated on 15 secluded acres, this property offers peace, privacy, and room to enjoy the outdoors, all while being just 45 minutes from St. Louis. Sale includes all fifteen acres of mostly wooded land, manufactured home, private well, septic system, out building and cistern. The four-bedroom, two bathroom manufactured home is occupied and is being sold in as-is condition. Whether you're looking for a quiet getaway, a homestead, or a place to enjoy nature, this property provides a rare opportunity to own your own secluded acreage. Please review all seller disclosures before scheduling a showing or submitting an offer.

...

Boundaries, easements and access are worth confirming before an offer — we will find out for you.

Acreage

15 acres

Cover

Wooded

Utilities

Electric connected

Water: Well

## The details

The land+

Acreage

15 acres

Features

Wooded

Fencing

Barbed Wire, Partial

Ask the Land Advisor about the land

Water & utilities+

Water

Well

Sewer

Septic Tank

Electric

220 Volts

Utilities

Electricity Connected

Ask the Land Advisor about the utilities

The home+

Type

Manufactured Home, Ranch

Built

1994

Living area

1,792 sq ft

Bedrooms

4

Bathrooms

2 baths

Heating

Forced Air

Cooling

Central Air, Wall/Window Unit(s)

Outdoor living

None

Ask the Land Advisor about the home

The listing+

Price

$225,000

Annual taxes

$598 (2025)

Listed

November 3, 2026

Days on market

1</content>
</result>

<result id="5">
<title>000  Willow Creek Road Lot 2 , Union, MO | MLS# 26059342 - Realty Executives of St. Louis</title>
<url>https://realtyexecutives.rewsllc.com/mo-real-estate/union/000-willow-creek-road-lot-2-mls-26059342</url>
<content>000 Willow Creek Road Lot 2 , Union, MO | MLS# 26059342 - Realty Executives of St. Louis

## Lot/Land for Sale: 000 Willow Creek Road Lot 2, Union, MO 63084 

$121,750

$121,750

 000 Willow Creek Road Lot 2, Union, MO 63084 

$121,750

Price:

$121,750

Type Lot/Land Lot Size 4.87 acres Assoc Fee $500 Assoc Fee Paid Annually Taxes Paid $504

City Union County Franklin School District Washington Subdivision none

Skip the uncertainty of starting from scratch! Looking for private acreage without the guesswork? This proposed 4.87-acre (gross), 4.42-acre (net) parcel in Union, Missouri offers completed soil testing and approval for a standard conventional septic system, along with mature woods, blacktop road frontage, and electric at the road. Part of the proposed Willow Creek Acres split, this wooded tract features gently rolling terrain with a consistent 5-6% slope and direct frontage on Willow Creek Road. The completed on-site soil evaluation confirms 48+ inches of suitable soil with no bedrock refusal and approves a conventional septic system designed for a 3-bedroom home. The evaluator has already specified a 1,000-gallon tank and approximately 600 feet of lateral field, providing valuable information for planning and permitting. The lot split is currently pending county approval, with the soil evaluation and survey draft available to provide valuable information for planning your future homesite. The property is entirely wooded, offering a private setting with mature timber and plenty of room for recreation, trails, or a future homesite, while established homes are nearby. Electric is available at the road, while the blacktop county road provides convenient access. Located just north of Union near Krakow, this property offers convenient access to Union, Washington, MO, and Highway 47 while maintaining a private rural setting. Whether you're searching for buildable land in Union, or an investment property in Missouri, this parcel offers a practical opportunity with important site work already completed. Contact us today for more information!

...

| Date | Name | Price | Difference |
| --- | --- | --- | --- |
| 09/15/2026 | Listing Price | $121,750 | N/A |

...

000 Willow Creek Road Lot 2 (MLS #26059342) is a lot/land listing located in Union, MO. This is a lot/land listing with a lot of 212,137 sqft (or 4.87 acres). This property was listed on 09/15/2026 and has been priced for sale at $121,750.</content>
</result>
---


### Turn 96 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Building on Land in KC: Hidden Costs of Cass & Platte Acreage](https://dannyhowellrealestate.com/blog/hidden-costs-building-on-land-kansas-city)
2. [Buying Acreage in Kansas City: What to Know Before You Buy](https://kcheartlandhomes.com/blog/buying-acreage-kansas-city/)
3. [9215 Valley Garden Dr, Kansas City, MO 64139 | Urban Cool Homes](https://urbancoolhomes.com/home/9215-valley-garden-dr-kansas-city-mo-64139-69c7e59a)
4. [Buying Dirt Isn’t Cheap: The Hidden Costs of Building on Raw Land Around Kansas City  |  Kansas City Real Estate | Ron Henderson & Associates](https://www.kansascityagent.com/blog/buying-dirt-isnt-cheap-the-hidden-costs-of-building-on-raw-land-around-kansas-city/)
5. [H & H Septic Service Inc - New septics installs - H & H Septic Service Inc](https://handhseptic.com/new-septics-installs/)

Synthesis:
Yes—2-acre land with electric service and an installed septic can be under $300,000, but confirm both are actually in place, not merely “available.” A conventional septic typically costs about $7,000–$12,000, while difficult soil may require an advanced system costing $15,000–$25,000 [1]. Electric extension can add $10,000–$20,000 if the site is far from the line [1]. Ask for proof of a functioning, permitted septic and electric to the homesite before buying.

Highlights:
<result id="1">
<title>Building on Land in KC: Hidden Costs of Cass & Platte Acreage</title>
<url>https://dannyhowellrealestate.com/blog/hidden-costs-building-on-land-kansas-city</url>
<content>But here is the reality check I give every one of my clients:

...

### 1. The Septic Reality: It’s Not Just a Tank in the Ground

In the city, you flush the toilet and forget about it. On acreage, you own the utility company. Most land in Cass and Platte Counties will require a private septic system.

In 2026, a standard conventional septic system in the KC area typically runs between $7,000 and $12,000. However, if your soil has high clay content (which is very common in Missouri), a standard system might not "perc." If a percolation test fails, you may be forced to install an Aerobic Treatment Unit (ATU) or a Lagoon system. These can easily jump into the $15,000 to $25,000 range because they require more mechanical parts and specialized engineering.

> Expert Tip: Never buy a piece of land without a "Perc Test" contingency in your contract. If the ground won't take the water, your "cheap" lot just became a very expensive headache.

### 2. Bringing in the Power: The "Linear Foot" Trap

I’ve seen buyers fall in love with a lot that sits 1,000 feet back from the main road. It’s private, but it’s also expensive. Most utility companies (like Evergy or rural electric co-ops) will only run power a certain distance for free. After that, you are paying by the foot.

In rural KC, trenching and running electrical lines can cost anywhere from $10 to $25 per linear foot. If you need a new transformer or utility poles to reach your home site, you could be looking at a $10,000 to $20,000 bill before you even flip a light switch. This is why the "home site" location on your acreage matters just as much as the acreage itself.

...

How much does it cost to clear a wooded lot in KC? On average, expect to pay between $2,500 and $6,000 per acre for light to medium clearing. If you’re in a heavily timbered area of Platte County with large hardwoods, that price can climb. Always ask if the quote includes "stump removal and hauling," or if they are just "mulching" the debris on-site.</content>
</result>

<result id="2">
<title>Buying Acreage in Kansas City: What to Know Before You Buy</title>
<url>https://kcheartlandhomes.com/blog/buying-acreage-kansas-city/</url>
<content>### Wells

Most acreage homes run on a private well. Missouri well systems typically cost $3,000 to $10,000 depending on depth and conditions. The cost to replace a well pump commonly runs $900 to $3,000. A pressure tank can add a few hundred more. A full well inspection with water testing usually runs about $250 to $450. Always get the water tested for quality and flow. A weak well changes the value of the home.

### Septic Systems

No sewer lines out here means your home needs a septic system. A conventional system in Missouri typically runs about $6,000 to $8,000, and complex sites can push that much higher. Soil type drives everything. A percolation test tells you whether the ground can handle a system at all. Add a septic inspection to your due diligence, usually about $400 to $650 when bundled with the well. If the system is aging or undersized, budget for replacement.

### Utilities, Propane, and Internet

Electric service is usually in place, but the distance from the road affects cost. Many acreage homes use propane for heat and cooking, so ask about tank ownership and fill history. Broadband is not guaranteed in the country. Check cell signal and internet options before you commit, especially if you work from home.

...

Financing rural property can differ from a standard home loan. Lenders may require more down payment, and some programs cap acreage size. Ask about land-to-home ratios and whether the property qualifies for conventional, FHA, or rural loan programs. A clean title, legal access, and a working well and septic make financing smoother. Your lender and agent should talk early, not at closing.</content>
</result>

<result id="3">
<title>9215 Valley Garden Dr, Kansas City, MO 64139 | Urban Cool Homes</title>
<url>https://urbancoolhomes.com/home/9215-valley-garden-dr-kansas-city-mo-64139-69c7e59a</url>
<content>9215 Valley Garden Dr, Kansas City, MO 64139 | Urban Cool Homes

 Sold for $195,000 

 1 of 32 

 Sold for $195,000 

# 9215 Valley Garden Dr Kansas City, MO 64139 

 $195,000 

 CLOSED 

Beds

Baths

0

Sqft

Acres 2.77 

Year

Close Date Sep 18, 2026 

Property Type Land 

Sub Type Unimproved Land 

Date Listed Jul 23, 2026 

## Description of 9215 Valley Garden Dr, Kansas City, MO 64139

 Listing details for 9215 Valley Garden Dr, Kansas City, MO 64139 : BUILDABLE LOT in Unity Ridge & Gardens is ready for its next chapter! Tucked on the ridge side of this quiet neighborhood, this 2.77-acre parcel offers a rare mix of privacy, open space, and elevated views while still sitting just minutes from the city, a true rural feel with a Kansas City MO address but Lee’s Summit schools. Much of the heavy lifting has already been done, including a constructed pond and professional structural and civil engineering work, with a primary building site prepared toward the back of the lot. Utilities are ready to go, with water available at the street and a sewer connection already in place, so only a grinder pump is needed & no septic system required. Only the lower portion of the property near the pond sits within a 500-year flood plain. Existing improvements include a lean-to and steel grain bin. With no HOA restrictions, you have the freedom to keep horses or other animals if desired. This is a ready-to-build setting with room to create something lasting, whether that’s a private homestead, space for outdoor living, or simply a quiet place to put down roots.

...

Bedrooms

Bathrooms 0

Square Footage

Acres 2.77

Year

...

City Kansas City

...

Lot Size (Sq Ft) 120,661.2

Lot Size (Acres) 2.77

Lot Dimensions 371x317x397x306

...

Fireplace No

Heating None

...

Exterior Details

Garage No

Other Structures Barn(s), Grain Storage and Shed(s)

Fencing Cattle tight and Wire

Water Source Public

Sewer Grinder Pump

Additional Features

Utilities Sewer Available and Electric to Site

Road Surface Type Asphalt

Road Frontage Type City Street

Taxes, HOA & Financing

Annual Property Tax $25.00</content>
</result>

<result id="4">
<title>Buying Dirt Isn’t Cheap: The Hidden Costs of Building on Raw Land Around Kansas City  |  Kansas City Real Estate | Ron Henderson & Associates</title>
<url>https://www.kansascityagent.com/blog/buying-dirt-isnt-cheap-the-hidden-costs-of-building-on-raw-land-around-kansas-city/</url>
<content>### Electric service

To get electricity to the homesite, the power company will look at:

- Distance from the nearest transformer or line.
- Whether lines can be run overhead or must be buried.
- Any trees that must be cleared for the easement.

Sometimes the first so-many feet are included, and then they charge per additional foot, plus any trenching or boring. On a deep parcel, getting power to the back of the property can cost thousands.

...

## 4. Septic Systems: More Than Just a Tank in the Ground

If you’re outside city sewer service—and a lot of raw land is—you’ll need an on-site wastewater system.

### Perc tests and soil evaluations

Before you know what kind of septic you can install, someone has to test the soil:

- A percolation test or soil profile analysis determines how well the soil drains.
- Poor soil, shallow bedrock, or high water tables can mean you can’t use a simple conventional system.

### System design and installation

Depending on the soil and the number of bedrooms, you might need:

- A conventional septic tank and lateral field, or
- A more complex (and more expensive) advanced treatment system.

On tricky sites, septic alone can cost what some people expect to spend on their entire “site prep” budget.

And remember: counties and states have rules about setbacks from wells, property lines, creeks, and buildings. That can impact where you place the home, driveway, and outbuildings.

...

1.

...

2.

...

## A Final Reality Check

Before you jump into land purchases, here’s the truth many people don’t discover until they’re deep into the process: Buying raw land and developing it around Kansas City is rarely the “cheap” way to build your dream home.

By the time you:

- Purchase the land,
- Clear trees,
- Run utilities,
- Install a septic system,
- Build a driveway,
- Cover surveys, engineering, and permits…

Most buyers end up well north of $300,000 before they ever pour a foundation.

Then comes the actual home.

A modest, well-built home of 2,500–2,800 sq ft—nothing extravagant—will typically run another $500,000 or more in today’s market once you factor in materials, labor, design, and inflation. This doesn’t account for major upgrades, custom finishes, or special architectural features.

And if you’re dreaming about:

- Perimeter fencing
- A shop, barn, RV garage, or large outbuilding
- Long private drives or gated entries

…you can easily add tens of thousands (and sometimes six figures) on top of the already high development costs.

All in, it’s not uncommon for a “simple” land + build project to creep toward $900,000–$1,000,000+, even when buyers start with a completely reasonable plan.</content>
</result>

<result id="5">
<title>H & H Septic Service Inc - New septics installs - H & H Septic Service Inc</title>
<url>https://handhseptic.com/new-septics-installs/</url>
<content>##### New Septic Installs

Building a new home or replacing an old septic system? H&H Septic has you covered. For over 50 years, we’ve been installing reliable, long-lasting septic systems across the Kansas City area. From planning and permits to installation and final inspection, we handle the entire process so you don’t have to worry. Our team is licensed, experienced, and up-to-date on all local regulations, ensuring your new system is done right the first time.

...

##### Our New Septic Installation Process

We make septic installation simple and stress-free:

1. Site Evaluation & Permits – We test your soil, design the right system, and handle all approvals and permits with the county.
2. Excavation & Installation – Our crew prepares the site, installs the tank, and sets up the system to code.
3. Final Inspection & Peace of Mind – Once approved, your new system is ready to use, adding long-term value and efficiency to your property.

With H&H Septic, you can trust that every detail is taken care of, leaving you with a reliable system that’s built to last.

...

##### Competitive pricing

At H&H Septic, we believe in honest, upfront pricing with no hidden fees. Our rates are some of the most affordable in the Kansas City area, and we’re always happy to provide a free, no-obligation estimate before we get started. Whether it’s a small tank or a large system, you can count on fair pricing and dependable service from H&H, every time.

## $125

##### Service Fee*

*Free estimates with service

## 13325 N Silver Ridge Dr, Platte City, MO 64079</content>
</result>
---


### Turn 97 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [1.16 Acres W Norton Road , Springfield, MO | MLS# 60262996 | Fox & Riley Real Estate](https://foxandriley.com/mo-real-estate/springfield/1-16-acres-w-norton-road-mls-60262996)
2. [Rare Ozarks Acreage In Town | Springfield, Missouri](https://www.thayer-mo-realestate.com/properties/mo/rare-ozarks-acreage-in-town-springfield-missouri/1139349/)
3. [4146 N Farm Rd 145 , Springfield, MO 65803 ( Greene County )](https://www.landwatch.com/greene-county-missouri-undeveloped-land-for-sale/pid/423051027)
4. [Sprawling 13.21 Acres with Utilities Minutes from Springfield](https://www.leadingre.com/property/springfield-properties/hu9uf)
5. [Springfield MO Land & Lots For Sale - 237 Listings | Zillow](https://www.zillow.com/springfield-mo/land/)

Synthesis:
Best current match: 1.16 acres on W. Norton Road, Springfield, for $189,000, with all utilities available and two outbuildings [1]. Also consider 1.98 acres on N. Albertha Ave. for $169,900; utilities are available, though the listing does not specifically confirm septic [2]. The 2.16-acre N. Farm Rd. 145 listing has a private well and septic but is priced at $49,900 [3].

Highlights:
<result id="1">
<title>1.16 Acres W Norton Road , Springfield, MO | MLS# 60262996 | Fox & Riley Real Estate</title>
<url>https://foxandriley.com/mo-real-estate/springfield/1-16-acres-w-norton-road-mls-60262996</url>
<content>1.16 Acres W Norton Road , Springfield, MO | MLS# 60262996 | Fox & Riley Real Estate

## Lot/Land for Sale: 1.16 Acres W Norton Road, Springfield, MO 65803 

$189,000

$189,000

 1.16 Acres W Norton Road, Springfield, MO 65803 

Price:

$189,000

Type Lot/Land Lot Size 1.16 acres Taxes Paid $3,070

City Springfield County Greene Subdivision N/A

MLS 60262996 Status Active DOM 52 days

1.16 +/- Acres with I-44 frontage off of Norton Road. This property features two outbuildings, one 20 x 36 and the other 30 x 36 approximately with all utilities available, perfect for a variety of uses!

## Lot & Building Features

Tax Year 2021 Taxes Paid $3,070 Lot Dimensions 1.16 ft

## Community and Schools

Junior High School SGF-Hillcrest

## Price History of 1.16 Acres W Norton Road, Springfield, MO

| Date | Name | Price | Difference |
| --- | --- | --- | --- |
| 03/09/2024 | Listing Price | $189,000 | N/A |</content>
</result>

<result id="2">
<title>Rare Ozarks Acreage In Town | Springfield, Missouri</title>
<url>https://www.thayer-mo-realestate.com/properties/mo/rare-ozarks-acreage-in-town-springfield-missouri/1139349/</url>
<content>Rare Ozarks Acreage In Town | Springfield, Missouri 

# Rare Ozarks Acreage in Town | Springfield, Missouri

 2453 North Albertha Avenue, Springfield, Missouri, 65803 

Photos

Map

Videos

#### * FOR SALE

$169,900

1.98 Acres

## What You Should Know

- ## Land for sale in town
- ## Land for sale MO
- ## Land for sale Greene Co
- ## Springfield Land for sale
- ## Investment Opportunity MO
- ## United Country Real Estate
- ## Ozarks United Country
- ## Southern Missouri Real Estate

## Why You'll Love It

To View All Listings in The Ozarks Click Here!

Rare 1.98 Acres Inside City Limits

Discover a rare opportunity to own 1.98 acres inside the city limits, offering the space you want with the convenience of town amenities. This property is mostly open, making it easy to design the layout that fits your needs. Mature pines frame the front yard, giving the land a beautiful natural backdrop. Several large shade trees are scattered throughout the acreage, providing peaceful outdoor spaces and room to relax. There is plenty of space for gardening, a small orchard, or outdoor projects. The setting feels private yet remains close to shops, schools, and services.

The property includes a solid 30x40 concrete block garage with a concrete floor, electricity, and a half bathroom. This structure offers endless possibilities. Keep it as a workshop, use it for equipment storage, or convert it into a comfortable living space. A spacious 30x50 pole barn adds even more flexibility for vehicles, hobbies, or additional storage. Utilities are available, giving you the ability to bring your house plans and build your future home with ease. This land offers the rare combination of acreage, location, and usable improvements. Call today for your opportunity to view this one of a kind property.

Directions: From Kansas Expressway take Kearney Street West one block to North Albertha to house on (L). Sign Displayed

...

## Where You'll Find It

- Street Address: 2453 North Albertha Avenue
- City: Springfield
- State: Missouri
- County: Greene</content>
</result>

<result id="3">
<title>4146 N Farm Rd 145 , Springfield, MO 65803 ( Greene County )</title>
<url>https://www.landwatch.com/greene-county-missouri-undeveloped-land-for-sale/pid/423051027</url>
<content>4146 N Farm Rd 145, Springfield, MO 65803 | MLS: 60295313 | LandWatch

Results

Contact

Save

Share

View all 2 pictures

Available

$49,900

# 4146 N Farm Rd 145 , Springfield, MO 65803(Greene County)

Size: 2.16 Acres

Type: Undeveloped Land, Homesites

Is this your property? Sell it faster with premium placement and targeted ads.

Learn More

## Residential Lot(s) - Springfield, MO

Come check out this beautiful piece of land in a quiet location! Perfect for building with a private well and septic already in place! You will find that it is in prime location with a dead end street. Come by to see this land today!

Copyright © 2025 Southern Missouri Regional MLS, LLC (SOMO). All rights reserved. All information provided by the listing agent/broker is deemed reliable but is not guaranteed and should be independently verified.

...

Research Parcel Information

Contact Seller

Tre Scoggins

Alpha Realty MO, LLC

License #2020037003

Springfield, MO

(417) 839-4584 ((417)839-4584)

Contact Seller

### Tre Scoggins

Alpha Realty MO, LLC

View Phone Number

...

Tre Scoggins

Alpha Realty MO, LLC, (417) 839-4584

Source: ListHub, MLS# 60295313

Listing status: Active

Listing last updated: May 25, 2025 at 9:03 AM

Listing last checked: June 17, 2025 at 10:30 PM

Report this listing

$59,0000.13 acres

Springfield, MO, 65809, Greene County

$46,0000.25 acres

Battlefield, MO, 65619, Greene County

$46,0000.25 acres

Battlefield, MO, 65619, Greene County

$50,0000.08 acres

Springfield, MO, 65803, Greene County

Home- United States- Missouri- Southwest Missouri- Greene County- Springfield- 2.16 Acres - Springfield Missouri</content>
</result>

<result id="4">
<title>Sprawling 13.21 Acres with Utilities Minutes from Springfield</title>
<url>https://www.leadingre.com/property/springfield-properties/hu9uf</url>
<content>United States

Missouri

Springfield

# Sprawling 13.21 Acres with Utilities Minutes from Springfield

USD $239,000

## 8097 West Farm Road 124, Springfield, Missouri, 65802, USA

View property image See all 22 Photos

View property image

View property image

View property image

View property image

#### Property Highlights

- 13.21 Acres with 40% Wooded Land
- Minutes from Springfield and Airport
- Established Driveway and Utilities Connected
- Underground Electric Service Preserves Views
- Large Metal Outbuilding with Garage and Carports
- Mobile Home Included for Temporary Stay or Storage

#### Overview

13.21 Acres Ready to Build, Minutes from Springfield. Picture your morning coffee on the porch as the mist lifts off the meadow, and evenings watching the sunset paint the sky over your own open acreage. This 13.21-acre tract is about 40% wooded and 60% open, with rolling space for pasture, gardens, or livestock, and a tree line that wraps the property in quiet privacy. Here the night sky is full of stars, yet you're less than 10 minutes from Springfield and just 6 minutes from the airport. The hard work is already done. The driveway is in, city water is connected, and the septic system is installed. Electric service runs underground, so nothing interrupts your views from sunrise to sundown.A metal outbuilding of approximately 55' x 24' includes a 2-car garage and 3 carport stalls, with plenty of space for vehicles, equipment, a workshop, or storage. The property also includes a mobile home on a pier and tie-down foundation. No value has been assigned to it and it is being sold as-is but it's a practical place to stay or store belongings while you build. Land this close to town, with utilities already in place, doesn't come along often. Come walk the property at golden hour and see it for yourself.

...

#### Property Features

8097 West Farm Road 124, Springfield, Missouri, 65802, USA offers the following features:

Property Type: Land

Status: Active

Reference/MLS®ID: 60336537</content>
</result>

<result id="5">
<title>Springfield MO Land & Lots For Sale - 237 Listings | Zillow</title>
<url>https://www.zillow.com/springfield-mo/land/</url>
<content>Springfield MO Land & Lots For Sale - 237 Listings | Zillow

# Springfield MO Land

## 237 results</content>
</result>
---


### Turn 98 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find a listing-page URL and confirm utilities for the Springfield Farm Road 124 tract.","search_term":"8097 West Farm Road 124 Springfield MO 60336537 septic electric Active"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm Reeds Spring Reno Springs listing status and drive time to Springfield or Branson.","search_term":"3472 Reno Springs Road Reeds Spring MO 60338327 Active listing"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Re-check Springfield Farm Rd 145 well and septic listing for 2026 status.","search_term":"4146 N Farm Rd 145 Springfield MO 60295313 Active 2026"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Hunt Columbia Jefferson City Joplin septic-in acreage under $300k.","search_term":"Columbia Jefferson City Joplin Missouri land septic tank electric acres under 300000 Active"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Hunt Kansas City Missouri side acreage with septic installed.","search_term":"Independence Lees Summit Belton Peculiar Harrisonville MO land septic installed electric under 300000"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Hunt St. Charles / Jefferson County St. Louis lots with septic already in.","search_term":"Pacific Eureka House Springs De Soto MO land septic system installed electric acreage under 200000"}
- namespace: cursor
- toolName: WebSearch

### Turn 99 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [8097 W Farm Road 124 , Springfield, MO | MLS# 60336537 | National Realty | AR, MO, & OK](https://nationalarmo.com/mo-real-estate/springfield/8097-w-farm-road-124-mls-60336537)
2. [8097 W Farm Road 124 | MLS #60336536 | RE/MAX Kansas-Missouri](https://www.remax-midstates.com/realestate/details/78516189/8097-w-farm-road-124-springfield-mo-65802)
3. [8097 W Farm Road 124, Springfield, MO 65802 | 3 Bed, 2 Bath | $239,000 | AREG](https://springfieldmohomesforsale.com/homes/8097-w-farm-road-124-springfield-mo-65802-60336536/)
4. [8097 W Farm Road 124 , Springfield, MO | MLS# 60336536 | Fox & Riley Real Estate](https://foxandriley.com/mo-real-estate/springfield/8097-w-farm-road-124-mls-60336536)
5. [8097 W Farm Road 124, Springfield, 65802](https://www.bransonrealty.com/property/60336536/)

Synthesis:
Yes. 8097 W Farm Road 124, Springfield, MO 65802 is active at $239,000. It has an installed septic system, city water, and underground electric service. The 13.21-acre property includes a metal outbuilding with five parking spaces and an as-is mobile home. [1][2][3]

Highlights:
<result id="1">
<title>8097 W Farm Road 124 , Springfield, MO | MLS# 60336537 | National Realty | AR, MO, & OK</title>
<url>https://nationalarmo.com/mo-real-estate/springfield/8097-w-farm-road-124-mls-60336537</url>
<content>8097 W Farm Road 124 , Springfield, MO | MLS# 60336537 | National Realty | AR, MO, & OK

## Lot/Land for Sale: 8097 W Farm Road 124, Springfield, MO 65802 

$239,000

$239,000

 8097 W Farm Road 124, Springfield, MO 65802 

$239,000

Type Lot/Land Garage Spaces 5 Lot Size 13.21 acres Taxes Paid $716

City Springfield County Greene Subdivision Greene-Not in List

MLS 60336537 Status Active

13.21 Acres Ready to Build, Minutes from Springfield. Picture your morning coffee on the porch as the mist lifts off the meadow, and evenings watching the sunset paint the sky over your own open acreage. This 13.21-acre tract is about 40% wooded and 60% open, with rolling space for pasture, gardens, or livestock, and a tree line that wraps the property in quiet privacy. Here the night sky is full of stars, yet you're less than 10 minutes from Springfield and just 6 minutes from the airport. The hard work is already done. The driveway is in, city water is connected, and the septic system is installed. Electric service runs underground, so nothing interrupts your views from sunrise to sundown.A metal outbuilding of approximately 55' x 24' includes a 2-car garage and 3 carport stalls, with plenty of space for vehicles, equipment, a workshop, or storage. The property also includes a mobile home on a pier and tie-down foundation. No value has been assigned to it and it is being sold as-is but it's a practical place to stay or store belongings while you build. Land this close to town, with utilities already in place, doesn't come along often. Come walk the property at golden hour and see it for yourself.

...

Tax Year 2025 Taxes Paid $716

...

| Date | Name | Price | Difference |
| --- | --- | --- | --- |
| 10/16/2026 | Listing Price |</content>
</result>

<result id="2">
<title>8097 W Farm Road 124 | MLS #60336536 | RE/MAX Kansas-Missouri</title>
<url>https://www.remax-midstates.com/realestate/details/78516189/8097-w-farm-road-124-springfield-mo-65802</url>
<content>8097 W Farm Road 124 | MLS #60336536 | RE/MAX Kansas-Missouri

$239,000

- 3 bd
- 2 ba
- 1,280 sqft
- 13.21 acres

8097 W Farm Road 124 Springfield, MO 65802

Single Family

Active 

13.21 Acres Ready to Build, Minutes from Springfield. Picture your morning coffee on the porch as the mist lifts off the meadow, and evenings watching the sunset paint the sky over your own open acreage. This 13.21-acre tract is about 40% wooded and 60% open, with rolling space for pasture, gardens, or livestock, and a tree line that wraps the property in quiet privacy. Here the night sky is full of stars, yet you're less than 10 minutes from Springfield and just 6 minutes from the airport. The hard work is already done. The driveway is in, city water is connected, and the septic system is installed. Electric service runs underground, so nothing interrupts your views from sunrise to sundown. A metal outbuilding of approximately 55' x 24' includes a 2-car garage and 3 carport stalls, with plenty of space for vehicles, equipment, a workshop, or storage. The property also includes a mobile home on a pier and tie-down foundation. No value has been assigned to it, but it's a practical place to stay or store belongings while you build. Land this close to town, with utilities already in place, doesn't come along often. Come walk the property at golden hour and see it for yourself.

...

#### General Information

- Appliances: Free Standing Stove: Electric
- Cooling Source: Electric: Yes
- Heating Source: Electric: Yes
- Living Area: 1280.0
- Rooms Total: 0
- Stories: 1

...

- Lot Size Acres: 13.21

...

#### General Information

- Fencing: Barbed: 3 Wire
- Lake/River/Creek: None
- Road Frontage Type: County Road
- Sewer: Septic Tank</content>
</result>

<result id="3">
<title>8097 W Farm Road 124, Springfield, MO 65802 | 3 Bed, 2 Bath | $239,000 | AREG</title>
<url>https://springfieldmohomesforsale.com/homes/8097-w-farm-road-124-springfield-mo-65802-60336536/</url>
<content>8097 W Farm Road 124, Springfield, MO 65802 | 3 Bed, 2 Bath | $239,000 | AREG

1 / 22 View all 22 photos

 Active Listed 21 days ago · MLS #60336536 

$239,000 

# 8097 W Farm Road 124, Springfield, MO 65802

Bedrooms

3

Bathrooms

2

Square feet

1,280

Lot

13.2 ac

- Built 1992
- 5-car garage
- Main-level primary
- Shop / outbuilding
- No HOA
- Willard schools

## Ask about this home

Ask about this home, the neighborhood, or how buying works. Instant answers from our AI, with a local Realtor when you want one.

## About this home

13.21 Acres Ready to Build, Minutes from Springfield. Picture your morning coffee on the porch as the mist lifts off the meadow, and evenings watching the sunset paint the sky over your own open acreage. This 13.21-acre tract is about 40% wooded and 60% open, with rolling space for pasture, gardens, or livestock, and a tree line that wraps the property in quiet privacy. Here the night sky is full of stars, yet you're less than 10 minutes from Springfield and just 6 minutes from the airport. The hard work is already done. The driveway is in, city water is connected, and the septic system is installed. Electric service runs underground, so nothing interrupts your views from sunrise to sundown.A metal outbuilding of approximately 55' x 24' includes a 2-car garage and 3 carport stalls, with plenty of space for vehicles, equipment, a workshop, or storage. The property also includes a mobile home on a pier and tie-down foundation. No value has been assigned to it, but it's a practical place to stay or store belongings while you build. Land this close to town, with utilities already in place, doesn't come along often. Come walk the property at golden hour and see it for yourself.

## Facts and features

Interior

Levels
: One
Basement
: None
Fireplace
: No
Appliances
: Free-Standing Electric Oven
Laundry
: Main Floor

Exterior and lot

Garage
: 5 spaces
Lot
: 13.2 acres
Lot features
: Acreage, Wooded/Cleared Combo, Level, Secluded
Fence
: Barbed Wire

Utilities

Sewer
: Septic Tank
Water
: City (Public)
Heating
: Forced Air
Cooling
: Central Air

...

Outside city limits (unincorporated Greene County).
- ### Water and sewer

Water: City (Public) · Sewer: Septic Tank
- ### Utility costs

City Utilities can show this address’s utility usage and costs for the last 12 months.

Look up past utility costs (City Utilities Average Bill Report, opens in a new tab)

...

### Is it on city sewer?

No, it has a septic system. The MLS lists the sewer as: Septic Tank.

...

Listing courtesy of Murney Associates - Primrose · (417) 823-2300

Listing data last updated November 5, 2026 at 7:31 pm CST. Source: Southern Missouri Regional MLS (SOMO). MLS #60336536.</content>
</result>

<result id="4">
<title>8097 W Farm Road 124 , Springfield, MO | MLS# 60336536 | Fox & Riley Real Estate</title>
<url>https://foxandriley.com/mo-real-estate/springfield/8097-w-farm-road-124-mls-60336536</url>
<content>8097 W Farm Road 124 , Springfield, MO | MLS# 60336536 | Fox & Riley Real Estate

## Single Family for Sale: 8097 W Farm Road 124, Springfield, MO 65802 

3 beds 2 full baths 1,280 sqft $239,000

$239,000

 8097 W Farm Road 124, Springfield, MO 65802 

3 beds 2 full baths 1,280 sqft $239,000

Price:

$239,000

Type Single Family Beds 3 Baths 2 full baths Square Footage 1,280 sqft Garage Spaces 5 Lot Size 13.21 acres Year Built 1992 Taxes Paid $716

City Springfield County Greene Subdivision Greene-Not in List

MLS 60336536 Status Active DOM 22 days

13.21 Acres Ready to Build, Minutes from Springfield. Picture your morning coffee on the porch as the mist lifts off the meadow, and evenings watching the sunset paint the sky over your own open acreage. This 13.21-acre tract is about 40% wooded and 60% open, with rolling space for pasture, gardens, or livestock, and a tree line that wraps the property in quiet privacy. Here the night sky is full of stars, yet you're less than 10 minutes from Springfield and just 6 minutes from the airport. The hard work is already done. The driveway is in, city water is connected, and the septic system is installed. Electric service runs underground, so nothing interrupts your views from sunrise to sundown.A metal outbuilding of approximately 55' x 24' includes a 2-car garage and 3 carport stalls, with plenty of space for vehicles, equipment, a workshop, or storage. The property also includes a mobile home on a pier and tie-down foundation. No value has been assigned to it, but it's a practical place to stay or store belongings while you build. Land this close to town, with utilities already in place, doesn't come along often. Come walk the property at golden hour and see it for yourself.

## Lot & Building Features

Appliances Free-Standing Electric Oven Cooling Central Air Heat Source Electric Heating Forced Air Sewer Septic Tank Tax Year 2025 Taxes Paid $716 Water City</content>
</result>

<result id="5">
<title>8097 W Farm Road 124, Springfield, 65802</title>
<url>https://www.bransonrealty.com/property/60336536/</url>
<content>8097 W Farm Road 124, Springfield, 65802

(417) 677-6272

Real Estate Company

# 8097 W Farm Road 124, Springfield, MO 65802

: $239,000
: 3
BD
: 2
BA
: 1,280
SqFt

 

## Show Photos

List Price

$239,000

MLS#

60336536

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

 (417) 677-6272 

### Property Description

13.21 Acres Ready to Build, Minutes from Springfield. Picture your morning coffee on the porch as the mist lifts off the meadow, and evenings watching the sunset paint the sky over your own open acreage. This 13.21-acre tract is about 40% wooded and 60% open, with rolling space for pasture, gardens, or livestock, and a tree line that wraps the property in quiet privacy. Here the night sky is full of stars, yet you're less than 10 minutes from Springfield and just 6 minutes from the airport. The hard work is already done. The driveway is in, city water is connected, and the septic system is installed. Electric service runs underground, so nothing interrupts your views from sunrise to sundown.A metal outbuilding of approximately 55' x 24' includes a 2-car garage and 3 carport stalls, with plenty of space for vehicles, equipment, a workshop, or storage. The property also includes a mobile home on a pier and tie-down foundation. No value has been assigned to it, but it's a practical place to stay or store belongings while you build. Land this close to town, with utilities already in place, doesn't come along often. Come walk the property at golden hour and see it for yourself.

...

### Additional Information

Year built

1992

Acres

13.21

Living Area

1,280

Elementary School

WD Central

Middle School

Willard

High School

Willard

Cooling

Central Air

Heating

Forced Air

Appliances

Free-Standing Electric Oven

Garage Spaces

5

Sewer

Septic Tank

Water

City</content>
</result>
---


### Turn 100 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [3472 Reno Springs Road, Reeds Spring, MO 65737 - MLS# 60338327 - Coldwell Banker](https://www.coldwellbanker.com/mo/reeds-spring/3472-reno-springs-rd/lid-P00800000HKM57qe4nAtqKGfPqoPfqnQbDKFhgYb)
2. [3472 Reno Springs Road, Reeds Spring, 65737](https://www.bransonrealty.com/property/60338327/)
3. [3472 Reno Springs Road, Reeds Spring, Missouri 65737 | PB Realty Ozarks](https://www.pbrealtyozarks.com/property/SOM20261110185449624542000000/)
4. [3472 Reno Springs Road, Reeds Spring, MO 65737 | 5 Acres | $90,000 | AREG](https://springfieldmohomesforsale.com/homes/3472-reno-springs-road-reeds-spring-mo-65737-60338327/)
5. [3472 Reno Spring Rd, Reeds Spring, MO 65737 | MLS# 60338327 N/A | ez Home Search](https://www.ezhomesearch.com/propertydetails/us/mo/reeds-spring/3472-reno-spring-road-65737/60338327/)

Synthesis:
Yes. 3472 Reno Springs Road, Reeds Spring, MO 65737 (MLS #60338327) is an active land listing for 5 acres, priced at $90,000 with existing well, septic, and electricity; a land-only option is offered at $50,000. [1][2]

Highlights:
<result id="1">
<title>3472 Reno Springs Road, Reeds Spring, MO 65737 - MLS# 60338327 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/mo/reeds-spring/3472-reno-springs-rd/lid-P00800000HKM57qe4nAtqKGfPqoPfqnQbDKFhgYb</url>
<content>3472 Reno Springs Road, Reeds Spring, MO 65737 - MLS# 60338327 - Coldwell Banker

 Local Realty Service Provided By: Coldwell Banker Show-Me Properties

See 19 photos

3472 Reno Springs Road, 

Reeds Spring, MO 65737

# $90,000

Bed

Bath

Sq Ft

# 5.00

Acres (Lot)

# Land

Active

Listed by

Matthew Shafer

Foggy River Realty LLC.

417-334-5433

Last updated:

November 13, 2026, 04:13 PM

MLS#

Source:

MO GSBOR

# About This Land

3472 Reno Springs Road

5 ACRES WITH EXISTING UTILITIES - TWO PURCHASE OPTIONS!Discover the possibilities with this 5-acre property featuring an existing well, septic system, and electricity from a previously located home. Whether you're looking to build your dream home, establish a private retreat, or invest in acreage, this property offers a great opportunity!Offered at $90,000, including the 5 acres and an existing small structure that is currently connected to electricity only.LAND ONLY OPTION - $50,000! If the structure does not suit your needs, the seller is willing to remove it and sell the 5 acres for $50,000.Two purchase options with plenty of potential! Don't miss this opportunity to own 5 acres with existing utility infrastructure. Buyer to verify the condition and suitability of all utilities for intended use.

# Land Facts

Description/Design:

Land

Lot Size (Acres)

5.00

MLS #:

Last Updated:

November 13, 2026, 04:13 PM

Added:

2 day(s) ago

# Finances & Disclosures

Finances

Price:

$90,000</content>
</result>

<result id="2">
<title>3472 Reno Springs Road, Reeds Spring, 65737</title>
<url>https://www.bransonrealty.com/property/60338327/</url>
<content>3472 Reno Springs Road, Reeds Spring, 65737

(417) 677-6272

# 3472 Reno Springs Road, Reeds Spring, MO 65737

: $90,000

 

## Show Photos

List Price

$90,000

MLS#

Status

ACTIVE

Type

Land

Subdivision

N/A

 (417) 677-6272 

### Property Description

5 ACRES WITH EXISTING UTILITIES - TWO PURCHASE OPTIONS!Discover the possibilities with this 5-acre property featuring an existing well, septic system, and electricity from a previously located home. Whether you're looking to build your dream home, establish a private retreat, or invest in acreage, this property offers a great opportunity!Offered at $90,000, including the 5 acres and an existing small structure that is currently connected to electricity only.LAND ONLY OPTION - $50,000! If the structure does not suit your needs, the seller is willing to remove it and sell the 5 acres for $50,000.Two purchase options with plenty of potential! Don't miss this opportunity to own 5 acres with existing utility infrastructure. Buyer to verify the condition and suitability of all utilities for intended use.

(417) 677-6272 (//(417) 677-6272)</content>
</result>

<result id="3">
<title>3472 Reno Springs Road, Reeds Spring, Missouri 65737 | PB Realty Ozarks</title>
<url>https://www.pbrealtyozarks.com/property/SOM20261110185449624542000000/</url>
<content>3472 Reno Springs Road, Reeds Spring, Missouri 65737 | PB Realty Ozarks

# 3472 Reno Springs Road, Reeds Spring, Missouri 65737

3472 Reno Springs Road, Reeds Spring

 Active For Sale 

- $90,000

 19 

 

 

 16 More

 

 Active For Sale 

- $90,000

## Description

5 ACRES WITH EXISTING UTILITIES – TWO PURCHASE OPTIONS!Discover the possibilities with this 5-acre property featuring an existing well, septic system, and electricity from a previously located home. Whether you’re looking to build your dream home, establish a private retreat, or invest in acreage, this property offers a great opportunity!Offered at $90, 000, including the 5 acres and an existing small structure that is currently connected to electricity only.LAND ONLY OPTION – $50, 000! If the structure does not suit your needs, the seller is willing to remove it and sell the 5 acres for $50, 000.Two purchase options with plenty of potential! Don’t miss this opportunity to own 5 acres with existing utility infrastructure. Buyer to verify the condition and suitability of all utilities for intended use.

## Overview

- Acreage, Land Type

- Sqft Area Size

- 5 Acres Lot/Acreage

- 60338327 Property ID

## Details

 Updated on November 13, 2026 at 1:03 am

- Property ID 60338327 
- Price $90,000 
- Lot/Acreage 5 Acres 
- Garage Size x x 
- Type Acreage, Land 
- Property Status Active, For Sale 

### Additional details

- Listing Terms Cash, FHA, Conventional 
- Utilities Electricity Available, Septic System, Private Well Available 
- County Christian 
- Property Type Land 
- Elementary School Sparta 
- Middle School Sparta 
- High School Sparta 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

## Address

 Open on Google Maps

- Address: 3472 Reno Springs Road 
- City: Reeds Spring 
- State/county: MO 
- Zip/Postal Code: 65737 
- Area: N/A</content>
</result>

<result id="4">
<title>3472 Reno Springs Road, Reeds Spring, MO 65737 | 5 Acres | $90,000 | AREG</title>
<url>https://springfieldmohomesforsale.com/homes/3472-reno-springs-road-reeds-spring-mo-65737-60338327/</url>
<content>3472 Reno Springs Road, Reeds Spring, MO 65737 | 5 Acres | $90,000 | AREG

1 / 19 View all 19 photos

 Active Listed 2 days ago · MLS #60338327 

$90,000 

# 3472 Reno Springs Road, Reeds Spring, MO 65737

Lot

5 ac

Ask about this home, the neighborhood, or how buying works. Instant answers from our AI, with a local Realtor when you want one.

## About this home

5 ACRES WITH EXISTING UTILITIES - TWO PURCHASE OPTIONS!Discover the possibilities with this 5-acre property featuring an existing well, septic system, and electricity from a previously located home. Whether you're looking to build your dream home, establish a private retreat, or invest in acreage, this property offers a great opportunity!Offered at $90,000, including the 5 acres and an existing small structure that is currently connected to electricity only.LAND ONLY OPTION - $50,000! If the structure does not suit your needs, the seller is willing to remove it and sell the 5 acres for $50,000.Two purchase options with plenty of potential! Don't miss this opportunity to own 5 acres with existing utility infrastructure. Buyer to verify the condition and suitability of all utilities for intended use.

## Facts and features

Exterior and lot

Lot
: 5 acres
Lot features
: Acreage, Wooded, Wooded/Cleared Combo, Cleared, Mature Landscaping
Fence
: None

Utilities

Utilities
: Electricity Available, Septic System, Private Well Available

Cost and details

Taxes
: $302/yr (2024)
HOA / COA dues
: None
Financing the seller will consider
: Cash, FHA, Conventional
Type
: Acreage
Subdivision
: N/A
County
: Christian

...

Sparta schools

- Sparta

...

### What school district is 3472 Reno Springs Road in?

3472 Reno Springs Road is in the Sparta school district, according to the MLS listing. The assigned high school is Sparta.

...

### How long has it been on the market?

It has been listed for 2 days.

...

Listing data last updated November 14, 2026 at 8:27 am CST. Source: Southern Missouri Regional MLS (SOMO). MLS #60338327.</content>
</result>

<result id="5">
<title>3472 Reno Spring Rd, Reeds Spring, MO 65737 | MLS# 60338327 N/A | ez Home Search</title>
<url>https://www.ezhomesearch.com/propertydetails/us/mo/reeds-spring/3472-reno-spring-road-65737/60338327/</url>
<content>3472 Reno Spring Rd, Reeds Spring, MO 65737 | MLS# 60338327 N/A | ez Home Search

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

## 3472 Reno Spring Rd , Reeds Spring, MO 65737 

 $90,000 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 $90,000 

 Est. $/mo — See mortgage calculator 

# 3472 Reno Spring Rd , Reeds Spring, MO 65737 

Status:
: Active 

Neighborhood: 
: N/A

County: 
: Christian

Listed By:
: Matthew Shafer - Foggy River Realty LLC 

Agent Phone:
: (918) 397-3099 (9183973099)

Agent Email:
: mattsellsbranson@gmail.com

Sponsoring Broker: Amy Ringsdorf, ReeceNichols Real Estate

5 ACRES WITH EXISTING UTILITIES - TWO PURCHASE OPTIONS!Discover the possibilities with this 5-acre property featuring an existing well, septic system, and electricity from a previously located home. Whether you're looking to build your dream home, establish a private retreat, or invest in acreage, this property offers a great opportunity!Offered at $90,000, including the 5 acres and an existing small structure that is currently connected to electricity only.LAND ONLY OPTION - $50,000! If the structure does not suit your needs, the seller is willing to remove it and sell the 5 acres for $50,000.Two purchase options with plenty of potential! Don't miss this opportunity to own 5 acres with existing utility infrastructure. Buyer to verify the condition and suitability of all utilities for intended use.

## Highlights

- Land
- 5.0 Acre Lot
- 1 day on Market

...

## Property Features 

- Acres
: 5.0
- Lot Features
: Wooded, Level, Cleared
- View
: Panoramic
- Utilities
: Electricity Available
- Water
: Private, Well

...

## Price History

| 11/12/2026 | Listed | $90,000 |
| --- | --- | --- |
| | Source: Southern Missouri Regional MLS #60338327 | |

...

How long has this property been on the market? 

 3472 Reno Spring Rd was listed on November 12, 2026, which means it's been on the market for 1 days.

...

Is 3472 Reno Spring Rd still available for sale? 

 Yes, this home is still available! Click the ♥ to favorite it so you don't miss any changes—or ask our local expert to schedule a time to see it in person.</content>
</result>
---


### Turn 101 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Details for Listing #60295313](https://ozarkshomerealty.com/real-estate-mls/4146-N-Farm-Rd-145-Springfield-MO/lid-60295313/)
2. [4146 N Farm Rd 145,  Springfield, MO 65803](https://www.coldwellbanker.com/mo/springfield/4146-n-farm-road-145/lid-P00800000GsVsPKa4tDagawYxLPVnHVlAcI8icKz)
3. [4146 N Farm Rd 145   Springfield, MO 65803](https://sherrel.westgaterealty.com/listing-detail/1163371561/4146_N_Farm_Rd_145-Springfield-MO)
4. [4146 N Farm Rd 145 Springfield, MO 65803](https://www.trulia.com/home/4146-n-farm-road-145-springfield-mo-65803-50247225)
5. [4146 N Farm Rd 145, Springfield, MO 65803](https://www.kw.com/property/4146-N-Farm-Rd-145-Springfield-MO-65803/1989466656693312)

Synthesis:
4146 N Farm Rd 145, Springfield, MO 65803 (MLS 60295313) is listed as active at $49,900 for 2.16 acres of land, with a private well and septic in place. [1][2][3][4]

Highlights:
<result id="1">
<title>Details for Listing #60295313</title>
<url>https://ozarkshomerealty.com/real-estate-mls/4146-N-Farm-Rd-145-Springfield-MO/lid-60295313/</url>
<content>4146 N Farm Rd 145 Springfield, MO 65803 - MLS# 60295313 -- --

# Details for Listing #60295313

More Real Estate Listings

Request Info

Save

Add Note

Login

Create Account

4146 N Farm Rd 145 Springfield MO 65803

Close

View 2 Photos

$49,900

View Calculated Payment

Listing ID: 60295313

Status: Active

Type: Land

Square Foot:

Lot Size/Acres: 2.1579

County: Greene

Print Listing

Property Details

---

Come check out this beautiful piece of land in a quiet location! Perfect for building with a private well and septic already in place! You will find that it is in prime location with a dead end street. Come by to see this land today!

Come check out this beautiful piece of land in a quiet location! Perfect for building with a private well and septic already in place! You will find that it is in prime location with a dead end street. Come by to see this land today!

---

Listing Status: Active

Subdivision: Northwood Terr

Year Built / Age: 2008Listing Status: ActiveBasement: Full,Finished,InsideFoundation: Crawl SpaceParking: Garage,Three Car,Auto Door OpenerExterior: StuccoSubdivision: Sharp #1--

---

Listed by: Alpha Realty MO, LLC - phone: (417) 719-1560

Listings displayed on this website are courtesy of SOMOMLS as distributed by MLS GRID.IDX information is provided exclusively for consumers' personal noncommercial use. It may not be used for any purpose other than to identify prospective properties consumers may be interested in purchasing. The data is deemed reliable but is not guaranteed by MLS GRID. Use of MLS GRID Data may be subject to an end user license agreement prescribed by the Member Participant's applicable MLS, if any, and as amended from time to time. MLS GRID may require use of other disclaimers as necessary to protect Member Participant and/or their MLS from liability.Based on information submitted to the MLS GRID as of 2025-06-21 07:07:10 GMT. All data is obtained from various sources and may not have been verified by broker or MLS GRID. Supplied Open House Information is subject to change without notice. All information should be independently reviewed and verified for accuracy. Properties may or may not be listed by the office/agThe data relating to real estate for sale on this web page comes in part from the Internet Data Exchange (IDX) of the Southern Missouri Regional MLS, LLC, Inc. Real estate listings held by Brokerage firms other than Ozarks Home Realty are marked with the IDX logo and detailed information about them includes the name of the listing Brokers. The information being provided is for consumers' personal, noncommercial use and may not be used for any purpose other than to identify prospective properties consumers may be interested in purchasing. The information being provided is not guaranteed, and all information should be verified by the consumer. Any representation that a web site contains all listings shall only mean that the website contains all listing available to the public through the IDX data feed. There may be other properties offered through a REALTOR® that have not been displayed on this site. © Southern Missouri Regional MLS, LLC. All rights reserved. More Info (opens in a new window)</content>
</result>

<result id="2">
<title>4146 N Farm Rd 145,  Springfield, MO 65803</title>
<url>https://www.coldwellbanker.com/mo/springfield/4146-n-farm-road-145/lid-P00800000GsVsPKa4tDagawYxLPVnHVlAcI8icKz</url>
<content>4146 N Farm Rd 145, Springfield, MO 65803 - MLS# 60295313 - Coldwell Banker

SaveShare

Local Realty Service Provided By: Coldwell Banker Show-Me Properties

See 2 photos

# 4146 N Farm Rd 145, Springfield, MO 65803

# $49,900

---

# —

Bed

---

# —

Bath

---

# -

Sq Ft

---

# 2.16

Acres (Lot)

---

# Land

Active

Listed by

Tre Scoggins

Alpha Realty Mo, LLC.

417-719-1560

Last updated:

June 8, 2025, 02:34 PM

MLS#

60295313

Source:

MO GSBOR

Street View

# About This Land

4146 N Farm Rd 145

Come check out this beautiful piece of land in a quiet location! Perfect for building with a private well and septic already in place! You will find that it is in prime location with a dead end street. Come by to see this land today!

# Land Facts

Description/Design:

Land

Lot Size (Acres)

2.16

MLS #:

60295313

Last Updated:

June 8, 2025, 02:34 PM

Added:

a month ago

---

# Finances & Disclosures

Finances

Price:

$49,900

Source:MO GSBOR</content>
</result>

<result id="3">
<title>4146 N Farm Rd 145   Springfield, MO 65803</title>
<url>https://sherrel.westgaterealty.com/listing-detail/1163371561/4146_N_Farm_Rd_145-Springfield-MO</url>
<content>Homes for sale - 4146 N Farm Rd 145, Springfield, MO 65803 – MLS#SO...

$49,900

4146 N Farm Rd 145 Springfield, MO 65803

Save Share

Schedule a Tour

Home > --

MO > Springfield> Northwood Terr

2

--

See all 2 photos

$49,900

Est. payment - /mo

Save

{{ $t('md-detail-info.prev') }} {{ $t('md-detail-info.next') }} --

2.16 Acres Lot

Price Dropped by $10K

# 4146 N Farm Rd 145 Springfield, MO 65803

Save

REQUEST A TOUR If you would like to see this home without being there in person, select the "Virtual Tour" option and your agent will contact you to discuss available opportunities.

In-PersonVirtual Tour

Schedule a Tour

### Sherrel Baker

sherrelbaker@westgaterealty.com+1(417) 252-1464

UPDATED:

## Key Details

Property Type Vacant Land

Sub Type Residential Lot(s)

Listing Status Active

Purchase Type For Sale

Subdivision Northwood Terr

MLS Listing ID SOM60295313

Annual Tax Amount $324

Tax Year 2024

Lot Size 2.158 Acres

Acres 2.1579

Property Sub-Type Residential Lot(s)

Source somo

Property Description

Come check out this beautiful piece of land in a quiet location! Perfect for building with a private well and septic already in place! You will find that it is in prime location with a dead end street. Come by to see this land today!

## Location

State MO

County Greene

Direction Kansas Exp N to Norton Rd to E on Norton Rd to Kansas St N on Kansas to Farm Rd 96 E on 96 to Farm Rd 145

## Interior

Fireplace No

## Exterior

Utilities Available Electricity Available, Septic System, Private Well Available

Waterfront Description None

...

Elementary Schools Sgf-Watkins

Middle Schools Sgf-Reed

High Schools Sgf-Hillcrest</content>
</result>

<result id="4">
<title>4146 N Farm Rd 145 Springfield, MO 65803</title>
<url>https://www.trulia.com/home/4146-n-farm-road-145-springfield-mo-65803-50247225</url>
<content>4146 N Farm Rd 145, Springfield, MO 65803 | MLS# 60295313 | Trulia

Back to Search

FOR SALE

2.16 ACRES

Hide

Share

Save

2

# 4146 N Farm Rd 145Springfield, MO 65803

## $49,900

Original price: $59,900

## $49,900

Original price: $59,900

(on 2.16 acres)

## Local Information

Map

Schools

Shop & Eat

© Google

-- mins to

Commute Destination

## Description

Come check out this beautiful piece of land in a quiet location! Perfect for building with a private well and septic already in place! You will find that it is in prime location with a dead end street. Come by to see this land today!

### Home Highlights

Parking

No Info

Outdoor

No Info

A/C

Contact Manager

HOA

None

Price/Sqft

No Info

Listed

25 days ago

## Home Details for 4146 N Farm Rd 145

### Active Status

MLS Status: Active

### Interior Features

Appliances & Utilities

Utilities: Electricity Available

### Exterior Features

Parking & Garage

No CarportNo GarageNo Attached Garage

Frontage

Not on Waterfront

Water & Sewer

Sewer: Septic System

### Days on Market

Days on Market: 25

### Property Information

Property Type / Style

Property Type: LandProperty Subtype: Residential Lot(s)

Property Information

Parcel Number: 881303106141

### Price & Status

Price

List Price: $49,900

Status Change & Dates

Possession Timing: Close Of Escrow

### Location

Direction & Address

City: SpringfieldCommunity: Northwood Terr

School Information

Elementary School: SGF-WatkinsJr High / Middle School: SGF-ReedHigh School: SGF-Hillcrest

### Agent Information

Listing Agent

Listing ID: 60295313

### HOA

No HOA

### Lot Information

Lot Area: 2.1579 Acres

### Miscellaneous

Mls Number: 60295313Above Grade Unfinished Area Units: Square FeetBelow Grade Unfinished Area Units: Square Feet

See All home details

Last check for updates: about 13 hours ago

Listing courtesy of Tre Scoggins, (417) 350-3331

Alpha Realty MO, LLC

Source: SOMOMLS, MLS#60295313

## Price History for 4146 N Farm Rd 145

SOMOMLS #60295313

Price Change

$10,000 (-17%)

| Date | Price | Event | Source |
| --- | --- | --- | --- |
| 05/24/2025 | $49,900 | PriceChange |
| 05/23/2025 | $59,900 | Listed For Sale | SOMOMLS #60295313 |
| 02/09/2019 | $29,900 | ListingRemoved | Agent Provided |
| 02/08/2018 | $29,900 | Listed For Sale | Agent Provided |

...

4146 N Farm Rd 145, Springfield, MO 65803 is a lot/land. This property is currently available for sale and was listed by SOMOMLS on May 23, 2025. The MLS # for this home is MLS# 60295313.</content>
</result>

<result id="5">
<title>4146 N Farm Rd 145, Springfield, MO 65803</title>
<url>https://www.kw.com/property/4146-N-Farm-Rd-145-Springfield-MO-65803/1989466656693312</url>
<content>4146 N Farm Rd 145, Springfield, MO 65803

ac

Link Copied

Log In to Reveal Price

# 4146 N Farm Rd 145, Springfield, MO 65803

Estimation provided by Keller Williams Realty, LLC.

ac

Active

For Sale

Open House:

See More Open House Schedules

Link Copied

## Property Description

Show in English

Come check out this beautiful piece of land in a quiet location! Perfect for building with a private well and septic already in place! You will find that it is in prime location with a dead end street. Come by to see this land today!

Show More Show Less

## Property Details

Compare This Home

##### Overview

Property Type

Residential Lot(s)

Days on Site

29 Days

Parking

No

See All Details

...

## Activity History

VIEWS

SAVES

SHARES

Data provided by Keller Williams Realty, Inc.

Upcoming Open Houses

No open houses are currently scheduled for this property. Don't worry - you can always schedule a tour, or get additional help from your agent.

...

## market snapshot KW Market Summary statistics are calculated and updated hourly with available residential listing data. Current Listings represents a total of both active and pending listings on the market.</content>
</result>
---


### Turn 102 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [21 M/L Central Avenue | MLS #266084 | RE/MAX Kansas-Missouri](https://jeffreykrantz.remax-midstates.com/realestate/details/142305506/21-m-l-central-avenue-joplin-mo-64801)
2. [3301  Chipmunk Drive , Joplin, MO | MLS# 60317876 - Charles Burt Realtors](https://charlesburt.rewsllc.com/mo-real-estate/joplin/3301-chipmunk-drive-mls-60317876)
3. [0 Peaceful Ridge, Jefferson, MO 65101 | MLS# 24068383 | Houzeo](https://www.houzeo.com/homes/0-peaceful-ridge-jefferson-city-mo-65101/hzid_af2c3299)
4. [Columbia, MO - MLS # 24056175 | beycome](https://www.beycome.com/0-327-ac-Tract-2-Hwy-UU/MARI24056175)
5. [N DRIPPING SPRINGS RD Columbia, MO 65202 | MLS 433207](https://www.heartlandnetwork-midmo.com/property-search/detail/108/433207/n-dripping-springs-rd-columbia-mo-65202/)

Synthesis:
Best matches: 21 M/L Central Ave, Joplin—21 acres, $195,000, active, with electric and septic already on site [1]. 3301 Chipmunk Dr, Joplin—24.5 acres, $189,999, active, electric available, but septic is not stated [2]. In Jefferson City, 0 Peaceful Ridge is 5.01 acres at $99,500 with electric, but no septic mention [3]. Columbia options have electric but no septic confirmation [4][5].

Highlights:
<result id="1">
<title>21 M/L Central Avenue | MLS #266084 | RE/MAX Kansas-Missouri</title>
<url>https://jeffreykrantz.remax-midstates.com/realestate/details/142305506/21-m-l-central-avenue-joplin-mo-64801</url>
<content>21 M/L Central Avenue | MLS #266084 | RE/MAX Kansas-Missouri

6 Photos 

New

- Unknown-35
- Unknown-36
- Unknown-34
- 20260812002941537791000000-o
- 20260812002945603896000000-o
- 20260812003127216769000000-o

$195,000

- 21.00 acres

21 M/L Central Avenue Joplin, MO 64801

Vacant Land

Active 

- 5 days on site
- 21 views

Offering 15,000 towards any connection fees, closing costs, new septic etc A rare opportunity to own 21+/- acres while remaining conveniently positioned near Joplin, Webb City, and Carl Junction! This fully fenced property offers a unique combination of open space, privacy, and accessibility to surrounding communities, shopping, dining, employment centers, and everyday amenities. Electric and septic are already on site, providing valuable existing infrastructure for future plans. The acreage offers flexibility for a potential homesite, recreational use, or simply enjoying additional space. Wild turkey and deer are frequently seen throughout the property, adding to its natural Southwest Missouri setting. Whether you're looking for acreage to build, land for recreation, or an investment in a centrally located tract, this 15.4+/- acre property offers an opportunity that's increasingly difficult to find this close to Joplin-area conveniences..

Source: Ozark Gateway MLS, MLS#: 266084

- Property Type

Land
- Lot

21.00 acres

#### Location/Region

- County Or Parish: Jasper
- MLS Area Major: 02 - Joplin City - NE
- MLS Area Minor: 02 - Joplin City - NE

#### General Information

- Listing Terms: Cash,Conventional
- Parcel Number: 16-5.0-22-40-1-4.000
- Property Sub Type: Residential
- Property Type: Land

- Bathrooms Total: 0

#### Lot Information

- Lot Size Acres: 21.0
- Lot Size Area: 21.0
- Lot Size Dimensions: 21
- Lot Size Square Feet: 914760.0
- Lot Size Units: Acres

#### General Information

- Electric On Property: true</content>
</result>

<result id="2">
<title>3301  Chipmunk Drive , Joplin, MO | MLS# 60317876 - Charles Burt Realtors</title>
<url>https://charlesburt.rewsllc.com/mo-real-estate/joplin/3301-chipmunk-drive-mls-60317876</url>
<content>3301 Chipmunk Drive , Joplin, MO | MLS# 60317876 - Charles Burt Realtors

## Lot/Land for Sale: 3301 Chipmunk Drive, Joplin, MO 64804 

$189,999

$189,999

 3301 Chipmunk Drive, Joplin, MO 64804 

Price:

$189,999 $10,000 - 06/17/2026

Type Lot/Land Lot Size 24.50 acres Taxes Paid $288

City Joplin County Newton Subdivision Newton-Not in List

Here's your opportunity to own 24.5 acres in south Joplin. This is currently setup as a hunters dream complete with a ''cabin'' on it. Electricity is already on the property. There are several established deer trails and lots of wildlife activity throughout the acreage as it's mostly timber. This acreage is out of city limits, so there isn't any code enforcement or restrictions. Joplin Schools! Acreage doesn't come to the market very often so act now!

...

3301 Chipmunk Drive (MLS #60317876) is a lot/land listing located in Joplin, MO. This is a lot/land listing with a lot of 1,067,220 sqft (or 24.50 acres). This property was listed on 03/13/2026 and has been priced for sale at $189,999.</content>
</result>

<result id="3">
<title>0 Peaceful Ridge, Jefferson, MO 65101 | MLS# 24068383 | Houzeo</title>
<url>https://www.houzeo.com/homes/0-peaceful-ridge-jefferson-city-mo-65101/hzid_af2c3299</url>
<content>0 Peaceful Ridge, Jefferson, MO 65101 | MLS# 24068383 | Houzeo

For Sale

Street View

$99,500

- -- Bed
- -- Bath 
- 5.01 acres lot 

# 0 Peaceful Ridge, Jefferson, MO 65101

## $99,500

Get Pre-Approved

- Residential Lot
- Built in -
- $-- HOA
- 5.01 acres lot
- $19,860/acre

## Description

Beatiful 5 acre lot on the corner. It has amazing views, a little creek, and electric and fiber internet ran to 2 seperate locations on property. With electric and fiber ran to multiple locations it would be easy to build on several parts of the property, just pick the view you want!

- Houzeo last checked: 25 Minutes ago
- Listing updated: October 30, 2024 at 8:44 pm
- Listing Provided by: Nicholas J Huscroft (330) 249-3499 | Chosen Realty, LLC (249) 349-9
- Source: MARIS MLS-MO | MLS#: 24068383 

## Property Details

- #### Status

Active
- #### Type

Land
- #### No. of Stories

-
- #### County

Cole County
- #### City

Jefferson
- #### Neighborhood

--
- #### Year Built

-
- #### HOA Fees

-
- #### Finished Area

- sqft
- #### Lot Size

5.01 acres lot
- #### Basement Area

- sqft
- #### MLS Name

MARIS MLS
- #### MLS Number

24068383
- #### Days on Market

602</content>
</result>

<result id="4">
<title>Columbia, MO - MLS # 24056175 | beycome</title>
<url>https://www.beycome.com/0-327-ac-Tract-2-Hwy-UU/MARI24056175</url>
<content>Back 

Active

Redesign

Favorite Share

See all 7 photos

Listings courtesy of Nichols Real Estate as distributed by MLS GRID.

Active- Land for sale

### Facts & features

 Land Property type

 559 days on Beycome

 142,441 sqft Lot size

Show more 

## Why you’ll love it

Listen English Spanish French Portuguese Creole German

Build your dream home on this beautiful 3.27 acre lot! Water and electric available. Minimum square footage requirements: 1400 sq ft for 1 story, 1750 sq ft for 1 1/2 story, and 2100 sq ft for 2 story. This nice level building lot is located just off blacktop Hwy UU, and is only 5 minutes from downtown Fulton. Don't miss out on this convenient location for your new home! If you have any questions or need assistance with the building process, feel free to reach out to us.

...

Listed by: Nichols Real Estate

Co-listed by: Nichols Real Estate

Source: Maris MLS as distributed by MLS GRID, MLS#: 24056175 

Based on information as of Sep 02, 2026 at 11:05pm EDT.

---

...

#### Open houses

No upcoming open houses.

### Facts & features

Home facts

Furnished

- •Unfurnished

Lot Features

- •Level Lot

Status

- •Active

Lot Size

- •3.27 acres (142,441 sqft)

Structure

Property Type

- •Land

Tax

Tax Year

- •2022

Zoning

- •Agricultural

Location

Subdivision

- •N/A

Elementary School

- •Bush Elem.

Middle School

- •Fulton Middle

High School

- •Fulton Sr. High

...

### Affordability

All cash Financing

Purchase price

$30,000$ 65,000

Mortgage rate

1%20%

Down payment

0%90%

Loan type

30-year fixed 30-year FHA 30-year VA 30-year jumbo 20-year fixed 15-year fixed

...

Due at closing**$39,671**

Down payment held in escrow**$9,980**

...

Based on information ... Supplied Open House Information is subject to change without notice. ... Properties may or may not be listed by the office/agent presenting the information.

...

Make an offer

$49,900 Listed price

Make a winning offer, and get up to

$998 Credit back!

...

```json
{"@context":"https://schema.org","@type":"RealEstateListing","@id":"https://www.beycome.com/0-327-ac-Tract-2-Hwy-UU/MARI24056175#listing","url":"https://www.beycome.com/0-327-ac-Tract-2-Hwy-UU/MARI24056175","name":"Columbia, MO","description":"Build your dream home on this beautiful 3.27 acre lot! Water and electric available. Minimum square footage requirements: 1400 sq ft for 1 story, 1750 sq ft for 1 1/2 story, and 2100 sq ft for 2 story. This nice level building lot is located just off blacktop Hwy UU, and is only 5 minutes from downtown Fulton. Don't miss out on this convenient location for your new home! If you have any questions or need assistance with the building process, feel free to reach out to us.","image":[{"@type":"ImageObject","url":"https://function-resize-sgowwp42fa-uk.a.run.app/88d4ee693e2498197196b35b30fda1d1b94ffc89.jpg"},{"@type":"ImageObject","url":"https://function-resize-sgowwp42fa-uk.a.run.app/e8abd2e34590a040f9b9aa52ddb212fdfdea14cd.jpg"},{"@type":"ImageObject","url":"https://function-resize-sgowwp42fa-uk.a.run.app/5ca8afa9d4aa71c6c5926ccdd79bb290bf491798.jpg"},{"@type":"ImageObject","url":"https://function-resize-sgowwp42fa-uk.a.run.app/760c143426cec8bf3c6f1dd509c931c7e13560c8.jpg"},{"@type":"ImageObject","url":"https://function-resize-sgowwp42fa-uk.a.run.app/d523e72f695f880f81e7ec05babd44c47a824c45.jpg"},{"@type":"ImageObject","url":"https://function-resize-sgowwp42fa-uk.a.run.app/350a306e67e99a0d90c60ecd938b3ed0257ff387.jpg"},{"@type":"ImageObject","url":"https://function-resize-sgowwp42fa-uk.a.run.app/2392dabce2bbb417e7b348dbecb9fccbf6322010.jpg"}],"datePosted":"2025-02-21","mainEntity":{"@type":"Residence","@id":"https://www.beycome.com/0-327-ac-Tract-2-Hwy-UU/MARI24056175#property","name":"Columbia, MO","url":"https://www.beycome.com/0-327-ac-Tract-2-Hwy-UU/MARI24056175","address":{"@type":"PostalAddress","addressLocality":"Columbia","addressRegion":"MO","postalCode":"65203","addressCountry":"US"},"geo":{"@type":"GeoCoordinates","lati</content>
</result>

<result id="5">
<title>N DRIPPING SPRINGS RD Columbia, MO 65202 | MLS 433207</title>
<url>https://www.heartlandnetwork-midmo.com/property-search/detail/108/433207/n-dripping-springs-rd-columbia-mo-65202/</url>
<content>N DRIPPING SPRINGS RD Columbia, MO 65202 | MLS 433207

 N DRIPPING SPRINGS RD Columbia, MO 65202 

 

 

 Show All 2 Photos 

 For more information on this listing, contact us at: (573) 615-7880 (+15736157880) 

 Active 

 $125,000 

# N DRIPPING SPRINGS RD Columbia, MO 65202 

 Lot / Land Property Type 

 5 Acres 

 Boone County 

View All Property Details

 Build ready 5 acre tract off paved Dipping Springs Rd. Short distance for Highway 63 access. Harrisburg schools. Not far from Columbia amenities. 

 MLS # 433207 Monthly HOA N/A On Site 237 Days Last Updated 9/1/2026

...

### Community Information 

 Address N DRIPPING SPRINGS RD, Columbia, MO 65202 

 Area Boone Northwest 

 County Boone 

 City Columbia 

 Subdivision Columbia 

 Zip Code 65202 

 Neighborhood Boone Northwest

...

### Property Features 

 Lot Size 217,800 Sq. Ft. / 5 Acres Road Frontage County Water District Road Frontage County Road Surface Paved 

### Tax and Financial Info 

 Possession Close Of Escrow Legal Description SECREASE SUBDIVISION LOT 1A</content>
</result>
---


### Turn 103 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [lot 5 E 203rd St, Belton, MO 64012 | MLS #2619036](https://www.compass.com/homedetails/Lot-5-E-203rd-St-Belton-MO-64012/27FFN2_pid/)
2. [Lot 3 E 203rd Street, Peculiar, MO 64078 | Reserve at Woodside Ridge](https://reserveatwoodsideridge.com/listing/85095633/)
3. [17609 S Benton Drive, Belton, MO 64012 - MLS# 2640772 - Coldwell Banker](https://www.coldwellbanker.com/mo/belton/17609-s-benton-dr/lid-P00800000HGqBPPqyWCqvBbC0tWt8uqpON0U02sR)
4. [Lot 9 Travis Ln, Harrisonville, MO 64701 | MLS# HMS2601291 | Urban Cool Homes](https://urbancoolhomes.com/home/lot-9-travis-ln-harrisonville-mo-64701-a47c039b)
5. [Cass County MO Real Estate & Homes for Sale under $500,000 - Homes.com](https://www.homes.com/cass-county-mo/under-500k/)

Synthesis:
Best matches under $300,000 are Lot 5 E 203rd St, Belton: 5.2 acres for $215,000, with utilities available at the road but septic requiring a perc test [1]. Lot 3 E 203rd St, Peculiar is the same 5.2-acre parcel at $215,000 [2]. In Belton, 17609 S Benton Dr is 1.14 acres for $275,000 and is described as “set up with utilities,” though septic is not specified [3].

Highlights:
<result id="1">
<title>lot 5 E 203rd St, Belton, MO 64012 | MLS #2619036</title>
<url>https://www.compass.com/homedetails/Lot-5-E-203rd-St-Belton-MO-64012/27FFN2_pid/</url>
<content>lot 5 E 203rd St, Belton, MO 64012 | MLS #2619036

lot 5 E 203rd St

Belton, MO 64012

$215,000

Price

226,512 / 5.2 Lot Size / Acres

## Description

Escape to the peace of country living without giving up convenience! This beautiful 5.20 acre property offers the perfect blend of privacy, open space, and accessibility. Located on a paved road (with utilities available at 203rd), this acreage is ready for your dream home, barndominium, shop, or hobby farm. Enjoy the freedom of no HOA and no restrictions, giving you endless possibilities to build and live the way you want. Surrounded by neighboring acreage properties, you’ll appreciate the spacious... Escape to the peace of country living without giving up convenience! This beautiful 5.20 acre property offers the perfect blend of privacy, open space, and accessibility. Located on a paved road (with utilities available at 203rd), this acreage is ready for your dream home, barndominium, shop, or hobby farm. Enjoy the freedom of no HOA and no restrictions, giving you endless possibilities to build and live the way you want. Surrounded by neighboring acreage properties, you’ll appreciate the spacious rural feel, quiet surroundings, and room to breathe — all while being just minutes from everyday amenities, shopping, dining, and schools. Whether you’re looking for a peaceful homesite, a weekend retreat, or land to create your own private oasis, this property offers the rare opportunity to enjoy country serenity with modern convenience nearby!

1. Listed by Kara Anderson • ReeceNichols - Lees Summit P: (816)-797-5513 C: (816)-797-5513 Kara@ReeceNichols.com

...

## Property Details for Lot 5 East 203rd Street

| Status | Active |
| --- | --- |
| MLS # | 2619036 |
| Days on Market | 62 |
| Taxes | $95 / year |
| HOA Fees | - |
| Condo/Co-op Fees | - |
| Property Type | Land |
| MLS Type | Land / Unimproved Land |
| Year Built | - |
| Lot Size | 5.20 AC |
| County | Cass County |

...

- City: Peculiar
- County Or Parish: Cass

- Directions: South on 49/71 highway to 2nd Peculiar exit. Follow J highway North to 203rd St. East on 203rd to property on North side of 203rd.

...

- State Or Province: MO

...

Property and Assessments

- Current Use: Agricultural, Single Family
- Development Status: Raw Land

- Documents Available: Plat
- Documents Count: 1
- FEMA 100 Yr Flood Plain: No
- Photos Count: 1
- Possible Use: Agricultural, Residential

Utilities

- Sewer: Perc Test Required
- Water Source: City/Public - Verify</content>
</result>

<result id="2">
<title>Lot 3 E 203rd Street, Peculiar, MO 64078 | Reserve at Woodside Ridge</title>
<url>https://reserveatwoodsideridge.com/listing/85095633/</url>
<content>Lot 3 E 203rd Street, Peculiar, MO 64078 | Reserve at Woodside Ridge

 For Sale 

 $215,000 

# Lot 3 E 203rd Street Peculiar, MO 64078 

 Escape to the peace of country living without giving up convenience! This beautiful 5.20 acre property offers the perfect blend of privacy, open space, and accessibility. Located on a paved road (with utilities available at 203rd), this acreage is ready for your dream home, barndominium, shop, or hobby farm. Enjoy the freedom of no HOA and no restrictions, giving you endless possibilities to build and live the way you want. Surrounded by neighboring acreage properties, you’ll appreciate the spacious rural feel, quiet surroundings, and room to breathe — all while being just minutes from everyday amenities, shopping, dining, and schools. Whether you’re looking for a peaceful homesite, a weekend retreat, or land to create your own private oasis, this property offers the rare opportunity to enjoy country serenity with modern convenience nearby! 

 Listings courtesy of Heartland Multiple Listing Service, Inc. as distributed by MLS GRID. Listing Agent: Kara Anderson, 816-797-5513 | Office: ReeceNichols - Lees Summit

...

Listing Agent: Kara Anderson ReeceNichols - Lees Summit 816-797-5513 

 345 NW Ambersham Drive 

 Lee’s Summit, MO 64081</content>
</result>

<result id="3">
<title>17609 S Benton Drive, Belton, MO 64012 - MLS# 2640772 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/mo/belton/17609-s-benton-dr/lid-P00800000HGqBPPqyWCqvBbC0tWt8uqpON0U02sR</url>
<content>17609 S Benton Drive, Belton, MO 64012 - MLS# 2640772 - Coldwell Banker

See 8 photos

17609 S Benton Drive, 

Belton, MO 64012

# $275,000

Bed

Bath

# -

Sq Ft

# 1.14

Acres (Lot)

# Land

Active

Listed by

Pamela Chyba

Listwithfreedom.Com Inc

855-456-4945

...

# About This Land

17609 S Benton Drive

3 vacant lots totaling 1.14 acres, all set up with utilities, side-by-side (selling all lots together, not separately). All lots have mature tree line on back side of property boundary and there are 2 mature trees in front of property boundary. Organic property for past 50 years (no insecticides, etc); a pasture-like area. Tree line extends back into a forest which separates property boundary (would need to stay as is). Close to community center, new city park. Ready to build new homes! Near Loch Lloyd community, 10-minute drive to Martin City and to the closest WalMart & Restaurants. Highway access (Holmes & 150hwy).</content>
</result>

<result id="4">
<title>Lot 9 Travis Ln, Harrisonville, MO 64701 | MLS# HMS2601291 | Urban Cool Homes</title>
<url>https://urbancoolhomes.com/home/lot-9-travis-ln-harrisonville-mo-64701-a47c039b</url>
<content># Lot 9 Travis Ln Harrisonville, MO 64701 

 $175,000 

 ACTIVE 

Beds

Baths

0

Sqft

Acres 5.88 

Year

Days on Site 273 Days 

Property Type Land 

Sub Type Unimproved Land 

Date Listed Feb 10, 2026 

## Description of Lot 9 Travis Ln, Harrisonville, MO 64701

 Listing details for Lot 9 Travis Ln, Harrisonville, MO 64701 : Beautiful Dogwood Creek Estates Luxury Acreage sites in Harrisonville, Missouri! Buy now and build later in this picturesque location! Lot 9 is 5.88 acre homesite. Call listing agent for additional details, see supplements for plat. ** Per Spectrum fiber coming!

...

Location

Street Address Lot 9 Travis Ln

City Harrisonville

State Missouri

ZIP Code 64701

County Cass

Neighborhood / Subdivision Dogwood Creek Estates

Driving Directions

Independence to Orchard to 267th to Dogwood Creek Estates entrance. Lots are staked with numbers.

...

Lot Features Acreage

Lot Size (Sq Ft) 256,132.8

Lot Size (Acres) 5.88

Interior Details

Fireplace No

Heating None

Cooling None

Exterior Details

Garage No

Fencing None

Water Source Public

Sewer Perc Test On File and Septic Tank</content>
</result>

<result id="5">
<title>Cass County MO Real Estate & Homes for Sale under $500,000 - Homes.com</title>
<url>https://www.homes.com/cass-county-mo/under-500k/</url>
<content>/ 29

 $359,900 

212 W Walnut St, Belton, MO 64012

- 3 Beds
- 3.5 Baths
- 2,127 Sq Ft

Like New? YES! This house was rebuilt from the foundation up in 2022 after a fire, Original house was built in 1973. Roof, windows, insulation, sheetrock, doors, electrical, plumbing, bathroom tile, flooring, kitchen cabinets, quartz counter tops, HVAC including duct work, water heater and kitchen appliances are only 4 +/- years old. Huge corner, treed lot, great curb appeal and a large circle

Darin Jones

Keller Williams Southland

212 W Walnut St, Belton, MO 64012

...

1116 Granada Dr, Raymore, MO 64083

- 3 Beds
- 2 Baths
- 1,510 Sq Ft

Welcome home to this inviting 3-bedroom, 2-bathroom slab home, offering comfortable living and a convenient location. Built in 2002, this well-designed home features a spacious

...

Sandy Lobdell

ReeceNichols - Lees Summit

...

$475,000 

Lot 2 E 203rd St, Peculiar, MO 64078

- Land
- 20 Acres
- $23,750 per Acre

20 Beautiful Acres in Cass County – Bring Your Builder or Use Ours!Endless possibilities await with this beautiful 20-acre property in Cass County! Whether you're ready to build your dream home, create a private country retreat, or invest in land for the future, this property offers the space and freedom you've been looking for. Bring your own builder or use ours, with no time

...

$340,000 

503 S Park Dr, Raymore, MO 64083

- 4 Beds
- 3 Baths
- 1,952 Sq Ft

*Brand New Roof & Gutters! Both decks just redone. Updated electrical. New dishwasher, New interior paint and flooring! *Beautiful location! *The large back yard backs up to the Park.* Patio and deck to enjoy the wonderful view. Hardwood floors & a wood burning fireplace in the great room. Updated primary bath. Great room, Family room & a Recreation room! Good sized bedrooms. Tons of space in

...

$475,000 

lot 1 E 203rd St, Peculiar, MO 64078

- Land
- 20.01 Acres
- $23,738 per Acre

20 Acres of Possibility—No HOA! Discover a beautiful country setting in Cass County with room to build your dream home, enjoy the outdoors, and create your own private retreat. Bring your own builder or ask about ours! With no time limit to build, you can purchase now and build when the time is right. Enjoy the flexibility of acreage living with no HOA, subject to applicable Cass County

...

/ 2

 $425,000 

0 State Rt Ee Rd, Harrisonville, MO 64701

- Land
- 13.5 Acres
- $31,481 per Acre

13.5 Acres in the city limits has been preliminary platted for 49 lots. However you can re-plat to fit your project.

Laurence Smith

ReeceNichols Smith Realty

0 State Rt Ee Rd, Harrisonville, MO 64701

...

- 2 Beds
- 2 Baths
- 1,632 Sq Ft

...

- $14,520 per Acre

This beautiful acreage has a number of level possible building sites with awesome views. All of this is located on blacktop with easy commute; located just 2 miles south of Freeman. Rural water and electric at the road as well as high speed internet! Could be just the place to build your dream home! Cass Midway Schools. Property is split into 2 lots and can be sold in 7 1/2 acre parcels.

...

/ 34

 $425,000 

26503 E 283rd St, Harrisonville, MO 64701

- 4 Beds
- 2.5 Baths
- 1,867 Sq Ft

This amazing ranch home with an open balcony on the second level that can be used as an office, a den or can be enclosed to be the 4th bedroom sits on a flat 5 Acre parcel. The refreshed and updated kitchen is great for entertaining and the detached 24x36 steel-frame garage is insulated and features a concrete floor, plus a 200 amp service panel and and a 220 outlet for a welder. There is also a

Lance Tomlin

ReeceNichols - Lees Summit

26503 E 283rd St, Harrisonville, MO 64701

...

Lot 1A Timber Valley 203rd St, Pleasant Hill, MO 64080

- Land
- 5.1 Acres
- $44,118 per Acre

5.10 Acres ready to build your dream home! Conveniently located close to 291 Hwy, yet just far enough to enjoy privacy and peaceful surroundings. This property is subject to building restrictions—please call for details. Water District #9 and Ev</content>
</result>
---

Title: Cass County MO Real Estate & Homes for Sale under $500,000 - Homes.com
URL: https://www.homes.com/cass-county-mo/under-500k/
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\4f59f164-c35a-4302-8a35-e5dcf35135c7.txt
Size: 24.8 KB, 962 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---


### Turn 104 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [4109 Blackberry Manor, De Soto, MO 63020 | MLS #26032213](https://www.compass.com/homedetails/4109-Blackberry-Manor-De-Soto-MO-63020/HR7IW_pid/)
2. [400  Hill Side Road , De Soto, MO | MLS# 26048079 | Berkshire Hathaway HomeServices Advantage, REALTORS](https://bhhsadv.com/mo-real-estate/de-soto/400-hill-side-road-mls-26048079)
3. [400 Hill Side Road, De Soto, MO 63020 - MLS# 26048079 - Coldwell Banker](https://www.coldwellbanker.com/mo/de-soto/400-hill-side-rd/lid-P00800000HEluzqVbXFHChJFgh5TXJNcBPBUHvSM)
4. [0 Osage Ridge Dr Lot 31, House Springs, MO, 63051 - Photos, Videos & More!](https://www.scotthickinbotham.com/property/71-26002651-0-osage-ridge-dr-lot-31-house-springs-MO-63051)
5. [3200 Mossy Ridge Way, Pacific, MO 63069 - MLS# 26037198 - Coldwell Banker](https://www.coldwellbanker.com/mo/pacific/3200-mossy-ridge-way/lid-P00800000HCQLCa9oEIZZubcV5NWxKLnEDcvjTLk)

Synthesis:
Yes. Best matches: 4109 Blackberry Manor, De Soto—2.49 acres, electric, well, and septic already on site, $64,900 [1]. 400 Hill Side Road, De Soto—6 acres, electric at the road and an older septic system, $55,000, but it is pending [2][3]. For House Springs/Eureka, the 6.16-acre Osage Estates lot has electric but requires a well and septic, so it does not meet the installed-septic requirement [4].

Highlights:
<result id="1">
<title>4109 Blackberry Manor, De Soto, MO 63020 | MLS #26032213</title>
<url>https://www.compass.com/homedetails/4109-Blackberry-Manor-De-Soto-MO-63020/HR7IW_pid/</url>
<content>Come and build your dream home on this spacious level /gently sloping lot in Jefferson County. This land offers almost 2.5 acers of land that has electric, well and septic utilities already on site. This unrestricted property is located on a corner lot that offers the perfect amount of seclusion and ease. Located on the property is a garage and manufactured home that can be used or removed giving you endless possibilities. Come and set up a time to view this awesome property today! Come and build your dream home on this spacious level /gently sloping lot in Jefferson County. This land offers almost 2.5 acers of land that has electric, well and septic utilities already on site. This unrestricted property is located on a corner lot that offers the perfect amount of seclusion and ease. Located on the property is a garage and manufactured home that can be used or removed giving you endless possibilities. Come and set up a time to view this awesome property today!

...

Utilities

- Electric: Ameren
- Sewer: Septic Tank</content>
</result>

<result id="2">
<title>400  Hill Side Road , De Soto, MO | MLS# 26048079 | Berkshire Hathaway HomeServices Advantage, REALTORS</title>
<url>https://bhhsadv.com/mo-real-estate/de-soto/400-hill-side-road-mls-26048079</url>
<content>## Lot for Sale: 400 Hill Side Road, De Soto, MO 63020 

$55,000

$55,000

 400 Hill Side Road, De Soto, MO 63020 

Virtual Tour Floor Plans

Price:

$55,000

Type Lot/Land Lot Size 6.00 acres Assoc Fee $200 Assoc Fee Paid Annually Taxes Paid $107

City De Soto County Jefferson School District Sunrise R-IX Subdivision Big Woods

...

Wake up to peaceful water views, the sound of birdsong, and sunsets that reflect across the lake. At 400 Hill Side Rd. in De Soto, this 6-acre waterfront property in the Big Woods Lake Community offers the opportunity to create the lifestyle you've been dreaming about. Whether you're planning a full-time residence, a weekend getaway, or a future cabin retreat, this property combines open space, mature trees, and direct lake frontage in a setting that invites you to slow down and enjoy the outdoors. The seller has already cleared a beautiful homesite positioned to capture spectacular evening sunsets over the water, giving you a head start on building your vision. With minimal restrictions, you'll have the flexibility to create the property that fits your lifestyle. Bring your chickens, goats, llamas, or alpacas and enjoy the freedom of country living while still having the convenience of De Soto Schools nearby. Outdoor enthusiasts will appreciate the opportunities for fishing, kayaking, canoeing, wildlife watching, or simply relaxing by the shoreline with a morning cup of coffee. Picture evenings gathered around a fire pit, weekends exploring the lake, and plenty of room for gardens, outdoor entertaining, or that dream outbuilding for your recreational vehicles, boats, tools, or hobbies. Adding even more value, the property includes an older septic system, an older well that needs a new pump, and electric available at the road, providing a great starting point for future improvements. (Well and septic are being sold in their current condition.) Property Highlights 6-acre waterfront property in Big Woods Lake Community Direct lake frontage with scenic water views Cleared homesite ready for your future build Beautiful sunset views overlooking the lake Minimal restrictions Chickens, goats, llamas, and alpacas are welcome Plenty of room for an outbuilding, workshop, or storage for recreational equipment Older septic system in place (sold as-is) Older well in place that needs a new pump (sold as-is) Electric available at the road Ideal for a primary residence, weekend retreat, or vacation property Located in the De Soto School District If you've been searching for a place where lake living, open space, and the freedom to build your own vision come together, this property deserves a closer look. Opportunities like this—combining acreage, waterfront, existing infrastructure, and a cleared building site—are increasingly hard to find.</content>
</result>

<result id="3">
<title>400 Hill Side Road, De Soto, MO 63020 - MLS# 26048079 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/mo/de-soto/400-hill-side-rd/lid-P00800000HEluzqVbXFHChJFgh5TXJNcBPBUHvSM</url>
<content>Wake up to peaceful water views, the sound of birdsong, and sunsets that reflect across the lake. At 400 Hill Side Rd. in De Soto, this 6-acre waterfront property in the Big Woods Lake Community offers the opportunity to create the lifestyle you've been dreaming about. Whether you're planning a full-time residence, a weekend getaway, or a future cabin retreat, this property combines open space, mature trees, and direct lake frontage in a setting that invites you to slow down and enjoy the outdoors. The seller has already cleared a beautiful homesite positioned to capture spectacular evening sunsets over the water, giving you a head start on building your vision. With minimal restrictions, you'll have the flexibility to create the property that fits your lifestyle. Bring your chickens, goats, llamas, or alpacas and enjoy the freedom of country living while still having the convenience of De Soto Schools nearby. Outdoor enthusiasts will appreciate the opportunities for fishing, kayaking, canoeing, wildlife watching, or simply relaxing by the shoreline with a morning cup of coffee. Picture evenings gathered around a fire pit, weekends exploring the lake, and plenty of room for gardens, outdoor entertaining, or that dream outbuilding for your recreational vehicles, boats, tools, or hobbies. Adding even more value, the property includes an older septic system, an older well that needs a new pump, and electric available at the road, providing a great starting point for future improvements. (Well and septic are being sold in their current condition.) Property Highlights 6-acre waterfront property in Big Woods Lake Community Direct lake frontage with scenic water views Cleared homesite ready for your future build Beautiful sunset views overlooking the lake Minimal restrictions Chickens, goats, llamas, and alpacas are welcome Plenty of room for an outbuilding, workshop, or storage for recreational equipment Older septic system in place (sold as-is) Older well in place that needs a new pump (sold as-is) Electric available at the road Ideal for a primary residence, weekend retreat, or vacation property Located in the De Soto School District If you've been searching for a place where lake living, open space, and the freedom to build your own vision come together, this property deserves a closer look. Opportunities like this—combining acreage, waterfront, existing infrastructure, and a cleared building site—are increasingly hard to find.</content>
</result>

<result id="4">
<title>0 Osage Ridge Dr Lot 31, House Springs, MO, 63051 - Photos, Videos & More!</title>
<url>https://www.scotthickinbotham.com/property/71-26002651-0-osage-ridge-dr-lot-31-house-springs-MO-63051</url>
<content>Welcome to your opportunity to own a beautiful 6.16± acre residential lot in Osage Estates, located in House Springs, Missouri, just minutes from Eureka and within the highly sought-after Rockwood School District. This impressive parcel offers a rare balance of privacy, natural beauty, and accessibility, making it an ideal setting for a custom-built home. The property is mostly wooded with rolling to gently sloped topography, providing scenic views and a peaceful, natural backdrop enhanced by mature trees and native foliage. Accessed by paved and gravel roads, the lot offers convenient entry while maintaining a secluded, estate-style feel within a platted subdivision. Electric service is available at the site; a private well and septic system would be required for a custom home build. Zoned single-family residential, this property is well-suited for those seeking space, tranquility, and long-term value in an established neighborhood and association. Enjoy the serenity of country-style living with the benefit of nearby shopping, dining, and recreational amenities in Eureka and the surrounding area. With its generous acreage, desirable location, and exceptional school district, this property presents a unique opportunity to create your own private retreat while investing in a highly regarded community.</content>
</result>

<result id="5">
<title>3200 Mossy Ridge Way, Pacific, MO 63069 - MLS# 26037198 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/mo/pacific/3200-mossy-ridge-way/lid-P00800000HCQLCa9oEIZZubcV5NWxKLnEDcvjTLk</url>
<content>3

...

# $499,000

...

Welcome to your own private oasis of the most beautiful and serene 16.5 acres just minutes from the conveniences of the town of Pacific, MO and only 40 minutes to downtown St. Louis. This acreage offers the ultimate blend of peace and potential. Encompassed by lush woods, cleared gently rolling hills and level acreage boasts a lovely spring and creek fed pond that is stocked (Great Fishing!) and also offers a supply of water for the abundant deer, turkey and other wildlife on the property. There are several building sites on the land and the process has already been started for you. The sellers have completed the soil test, existing septic system engineering evaluation, complete home layout with approved structural plans and calculations with architecture design (approx. 3000 sq ft on main floor - ranch home), updated plot plan complete seal approval from county for build. This is a HUGE savings to the new owner. This move-in-ready fully furnished retreat has a modest 2 Bedroom / 1 Bath home of 640 sq feet with a utility room that has a covered front porch and deck in back that overlooks the largest wet waterfall on the property (there are 4 in total!) and creek which leads to the pond. All interior items of the home stay as well. The home is anchored with 16 concrete piers 3ft deep with rebar at anchor points for added stability & extra peace of mind. The property offers updated plumbing supplying the water, septic and updated electric as well. The newer septic system is designed for a 4 bedroom home perfect to create your ideal country lifestyle dream home! Sandstone rock formations line the creek that meanders the property, creating a picturesque natural landscape. During and after rain you will view several stunning wet-weather waterfall cascades over moss covered rocks, offering true tranquil beauty. The property also offers the potential to be subdivided into two buildable sites. Exceptional amenities include underground utilities, 430 foot well and low Jefferson County taxes. Additional features include a well-maintained gravel road with new gravel graded in needed areas, 8x10 storage building, dog kennel and adorable chicken coop. Whether you are looking for a secluded hunting spot, weekend getaway, a permanent country home setting or an investment opportunity, this exceptional property delivers it all!</content>
</result>
---


### Turn 105 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.compass.com/homedetails/4109-Blackberry-Manor-De-Soto-MO-63020/HR7IW_pid/"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://jeffreykrantz.remax-midstates.com/realestate/details/142305506/21-m-l-central-avenue-joplin-mo-64801"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://nationalarmo.com/mo-real-estate/springfield/8097-w-farm-road-124-mls-60336537"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.coldwellbanker.com/mo/reeds-spring/3472-reno-springs-rd/lid-P00800000HKM57qe4nAtqKGfPqoPfqnQbDKFhgYb"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm Joplin Central Ave listing is still Active and find drive time into Joplin.","search_term":"21 Central Avenue Joplin MO 266084 Active electric septic 2026"}
- namespace: cursor
- toolName: WebSearch

### Turn 106 (Function)
[tool_response]
Error fetching URL https://www.compass.com/homedetails/4109-Blackberry-Manor-De-Soto-MO-63020/HR7IW_pid/: Error fetching URL, status code: 406 Not Acceptable

### Turn 107 (Function)
[tool_response]
# Content from https://jeffreykrantz.remax-midstates.com/realestate/details/142305506/21-m-l-central-avenue-joplin-mo-64801

Page image: https://content.mediastg.net/dyna_images/mls/10568/14773.jpgx?h=1000&d=2026-10-27T06:04:33.4830000

21 M/L Central Avenue | MLS #266084 | RE/MAX Kansas-Missouri

6 Photos 

- Unknown-35
- Unknown-36
- Unknown-34
- 20260812002941537791000000-o
- 20260812002945603896000000-o
- 20260812003127216769000000-o

$195,000

- 21.00 acres

21 M/L Central Avenue Joplin, MO 64801

Vacant Land

Active 

- Photo Gallery

Images
- Share

Share

Offering 15,000 towards any connection fees, closing costs, new septic etc A rare opportunity to own 21+/- acres while remaining conveniently positioned near Joplin, Webb City, and Carl Junction! This fully fenced property offers a unique combination of open space, privacy, and accessibility to surrounding communities, shopping, dining, employment centers, and everyday amenities. Electric and septic are already on site, providing valuable existing infrastructure for future plans. The acreage offers flexibility for a potential homesite, recreational use, or simply enjoying additional space. Wild turkey and deer are frequently seen throughout the property, adding to its natural Southwest Missouri setting. Whether you're looking for acreage to build, land for recreation, or an investment in a centrally located tract, this 15.4+/- acre property offers an opportunity that's increasingly difficult to find this close to Joplin-area conveniences..

- Property Type

Land
- Lot

21.00 acres

### General

#### Location/Region

- County Or Parish: Jasper
- MLS Area Major: 02 - Joplin City - NE
- MLS Area Minor: 02 - Joplin City - NE

#### General Information

- Listing Terms: Cash,Conventional
- Parcel Number: 16-5.0-22-40-1-4.000
- Property Sub Type: Residential
- Property Type: Land

### Interior

- Bathrooms Total: 0

### Exterior

#### Lot Information

- Lot Size Acres: 21.0
- Lot Size Area: 21.0
- Lot Size Dimensions: 21
- Lot Size Square Feet: 914760.0
- Lot Size Units: Acres

#### General Information

- Electric On Property: true

- Jeffrey Krantz
- Broker Owner
- RE/MAX Lake Of The Ozarks
- Mobile Phone 573-216-0440

### Schools

Carl Junction Primary K-1

- Grades: PK-01
- Public

Carl Junction Primary 2-3

- Grades: 02-03
- Public

Carl Junction Intermediate

- Grades: 04-06
- Public

Carl Junction Junior High

- Grades: 07-08
- Public

Carl Junction High School

- Grades: 09-12
- Public

School data courtesy of LiveBy, Inc.

Ratings are based on a scale of 1-5, with 5 being the highest rating and 1 being the lowest rating. The schools displayed on this website are for informational purposes only and may not represent a complete or up-to-date list. School assignments are subject to change and should be verified directly with the local school district. Please contact the appropriate school district to confirm school zoning and enrollment eligibility for this property.

## History

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 10/27/2026 Source: Ozark Gateway MLS | Added to Database | October 27, 2026 | |
| 10/27/2026 Source: Southern Missouri MLS | Added to Database | October 27, 2026 | |

### Turn 108 (Function)
[tool_response]
# Content from https://nationalarmo.com/mo-real-estate/springfield/8097-w-farm-road-124-mls-60336537

Page image: https://mlsgrid.rewsphotos.com/images/SOM20261012005154290131000000/162ab86e-73f5-48e4-b184-a07ffd44dcb9.jpeg

8097 W Farm Road 124 , Springfield, MO | MLS# 60336537 | National Realty | AR, MO, & OK

## Lot/Land for Sale: 8097 W Farm Road 124, Springfield, MO 65802 

$239,000

$239,000

 8097 W Farm Road 124, Springfield, MO 65802 

$239,000

Type Lot/Land Garage Spaces 5 Lot Size 13.21 acres Taxes Paid $716

City Springfield County Greene Subdivision Greene-Not in List

MLS 60336537 Status Active DOM 3 days

13.21 Acres Ready to Build, Minutes from Springfield. Picture your morning coffee on the porch as the mist lifts off the meadow, and evenings watching the sunset paint the sky over your own open acreage. This 13.21-acre tract is about 40% wooded and 60% open, with rolling space for pasture, gardens, or livestock, and a tree line that wraps the property in quiet privacy. Here the night sky is full of stars, yet you're less than 10 minutes from Springfield and just 6 minutes from the airport. The hard work is already done. The driveway is in, city water is connected, and the septic system is installed. Electric service runs underground, so nothing interrupts your views from sunrise to sundown.A metal outbuilding of approximately 55' x 24' includes a 2-car garage and 3 carport stalls, with plenty of space for vehicles, equipment, a workshop, or storage. The property also includes a mobile home on a pier and tie-down foundation. No value has been assigned to it and it is being sold as-is but it's a practical place to stay or store belongings while you build. Land this close to town, with utilities already in place, doesn't come along often. Come walk the property at golden hour and see it for yourself.

## Lot & Building Features

Tax Year 2025 Taxes Paid $716

## Community and Schools

Junior High School Willard

## Price History of 8097 W Farm Road 124, Springfield, MO

| Date | Name | Price | Difference |
| --- | --- | --- | --- |
| 10/16/2026 | Listing Price | $239,000 | N/A |

 Map of 8097 W Farm Road 124, Springfield, MO

| Location Map | Street View |
| --- | --- |

## Inquire About This Property

catcha_e7a603675bc70ce174e7808b178bee60 Submit

Gloria Ross

Broker Salesperson

Direct: 479-640-8038 (4796408038)

Office

116 Rhine Street Pineville, MO 64856 

417-223-2433 (4172232433)

Listed by Murney Associates - Primrose, Amy Hill

 $ 239000 

Listing Last updated 11/17/2026 9:20 PM CST. Some properties which appear for sale on this web site may subsequently have sold or may no longer be available. Walk Score map and data provided by Walk Score. Google map provided by Google. Bing map provided by Microsoft Corporation.

### Turn 109 (Function)
[tool_response]
# Content from https://www.coldwellbanker.com/mo/reeds-spring/3472-reno-springs-rd/lid-P00800000HKM57qe4nAtqKGfPqoPfqnQbDKFhgYb

Page image: https://images-listings.coldwellbanker.com/MO_GSBOR/60/33/83/27/_P/60338327_P00.jpg?width=1000

3472 Reno Springs Road, Reeds Spring, MO 65737 - MLS# 60338327 - Coldwell Banker

 Local Realty Service Provided By: Coldwell Banker Harris McHaney & Faucette

See 19 photos

3472 Reno Springs Road, 

Reeds Spring, MO 65737

# $90,000

Bed

Bath

Sq Ft

# 5.00

Acres (Lot)

# Land

Pending

Listed by

Matthew Shafer

Foggy River Realty LLC.

417-334-5433

Last updated:

November 17, 2026, 11:56 AM

MLS#

Source:

MO GSBOR

# About This Land

3472 Reno Springs Road

5 ACRES WITH EXISTING UTILITIES - TWO PURCHASE OPTIONS!Discover the possibilities with this 5-acre property featuring an existing well, septic system, and electricity from a previously located home. Whether you're looking to build your dream home, establish a private retreat, or invest in acreage, this property offers a great opportunity!Offered at $90,000, including the 5 acres and an existing small structure that is currently connected to electricity only.LAND ONLY OPTION - $50,000! If the structure does not suit your needs, the seller is willing to remove it and sell the 5 acres for $50,000.Two purchase options with plenty of potential! Don't miss this opportunity to own 5 acres with existing utility infrastructure. Buyer to verify the condition and suitability of all utilities for intended use.

# Land Facts

Description/Design:

Land

Lot Size (Acres)

5.00

MLS #:

Last Updated:

November 17, 2026, 11:56 AM

Added:

6 day(s) ago

# Finances & Disclosures

Finances

Price:

$90,000

### Turn 110 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [21 M/L Central Avenue | MLS #266084 | RE/MAX Kansas-Missouri](https://www.remax-midstates.com/realestate/details/142305506/21-m-l-central-avenue-joplin-mo-64801)
2. [21 M/L Central Avenue, Joplin, MO 64801 - MLS# 60337126 - Coldwell Banker](https://www.coldwellbanker.com/mo/joplin/21-central-ave/lid-P00800000HJVik1hA6n4BiCFDq8L1xDpwj4qNUoD)
3. [21 Central Ave, Joplin, MO 64801 | MLS #60331214](https://www.compass.com/homedetails/21-Central-Ave-Joplin-MO-64801/2F07H8_pid/)
4. [21 M/L Central Avenue | MLS #266084 | RE/MAX Kansas-Missouri](https://jimcooper.remax-midstates.com/realestate/details/142305506/21-m-l-central-avenue-joplin-mo-64801)
5. [21 M/L Central Avenue | MLS #266084 | RE/MAX Kansas-Missouri](https://yetrealestate.remax-midstates.com/realestate/details/142305506/21-m-l-central-avenue-joplin-mo-64801)

Synthesis:
Yes. 21 M/L Central Avenue, Joplin, MO 64801 (MLS #266084) is an active 21-acre land listing at $195,000, with electric service on the property and a septic system already in place. The seller also offers $15,000 toward connection fees, closing costs, or a new septic system. [1][2]

Highlights:
<result id="1">
<title>21 M/L Central Avenue | MLS #266084 | RE/MAX Kansas-Missouri</title>
<url>https://www.remax-midstates.com/realestate/details/142305506/21-m-l-central-avenue-joplin-mo-64801</url>
<content>21 M/L Central Avenue | MLS #266084 | RE/MAX Kansas-Missouri

Listing provided courtesy of Venture Group Real Estate MLS# 266084

$195,000

- 21.00 acres

21 M/L Central Avenue Joplin, MO 64801

Vacant Land

Active 

- 7 days on site
- 25 views

Offering 15,000 towards any connection fees, closing costs, new septic etc A rare opportunity to own 21+/- acres while remaining conveniently positioned near Joplin, Webb City, and Carl Junction! This fully fenced property offers a unique combination of open space, privacy, and accessibility to surrounding communities, shopping, dining, employment centers, and everyday amenities. Electric and septic are already on site, providing valuable existing infrastructure for future plans. The acreage offers flexibility for a potential homesite, recreational use, or simply enjoying additional space. Wild turkey and deer are frequently seen throughout the property, adding to its natural Southwest Missouri setting. Whether you're looking for acreage to build, land for recreation, or an investment in a centrally located tract, this 15.4+/- acre property offers an opportunity that's increasingly difficult to find this close to Joplin-area conveniences..

...

#### General Information

- Listing Terms: Cash,Conventional
- Parcel Number: 16-5.0-22-40-1-4.000
- Property Sub Type: Residential
- Property Type: Land

- Bathrooms Total: 0

- Lot Size Acres: 21.0
- Lot Size Area: 21.0
- Lot Size Dimensions: 21
- Lot Size Square Feet: 914760.0
- Lot Size Units: Acres

- Electric On Property: true

...

## History

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 10/27/2026 Source: Ozark Gateway MLS | Added to Database | October 27, 2026 | |
| 10/27/2026 Source: Southern Missouri MLS | Added to Database | October 27, 2026 | |</content>
</result>

<result id="2">
<title>21 M/L Central Avenue, Joplin, MO 64801 - MLS# 60337126 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/mo/joplin/21-central-ave/lid-P00800000HJVik1hA6n4BiCFDq8L1xDpwj4qNUoD</url>
<content>21 M/L Central Avenue, Joplin, MO 64801 - MLS# 60337126 - Coldwell Banker

See 7 photos

21 M/L Central Avenue, 

Joplin, MO 64801

# $195,000

Bed

Bath

# -

Sq Ft

# 21.00

Acres (Lot)

# Land

Active

Listed by

Haven House

Venture Group Real Estate Team

Venture Group Real Estate

417-621-1883

Last updated:

October 30, 2026, 04:42 PM

MLS#

Source:

MO GSBOR

# About This Land

21 M/L Central Avenue

Offering 15,000 towards any connection fees, closing costs, new septic etcA rare opportunity to own 21+/- acres while remaining conveniently positioned near Joplin, Webb City, and Carl Junction! This fully fenced property offers a unique combination of open space, privacy, and accessibility to surrounding communities, shopping, dining, employment centers, and everyday amenities. Electric and septic are already on site, providing valuable existing infrastructure for future plans. The acreage offers flexibility for a potential homesite, recreational use, or simply enjoying additional space. Wild turkey and deer are frequently seen throughout the property, adding to its natural Southwest Missouri setting. Whether you're looking for acreage to build, land for recreation, or an investment in a centrally located tract, this 21+/- acre property offers an opportunity that's increasingly difficult to find this close to Joplin-area conveniences..</content>
</result>

<result id="3">
<title>21 Central Ave, Joplin, MO 64801 | MLS #60331214</title>
<url>https://www.compass.com/homedetails/21-Central-Ave-Joplin-MO-64801/2F07H8_pid/</url>
<content>21 Central Ave, Joplin, MO 64801 | MLS #60331214

5 Photos 1 of 5

$212,400

914,760 Lot Size 21 Acres

21 Central Ave, Joplin, MO 64801

Est: $1,196/mo Get pre-approved

View listing location on map

## Description

A rare opportunity to own 21+/- acres while remaining conveniently positioned near Joplin, Webb City, and Carl Junction! This fully fenced property offers a unique combination of open space, privacy, and accessibility to surrounding communities, shopping, dining, employment centers, and everyday amenities. Electric and septic are already on site, providing valuable existing infrastructure for future plans. The acreage offers flexibility for a potential homesite, recreational use, or simply enjoying... A rare opportunity to own 21+/- acres while remaining conveniently positioned near Joplin, Webb City, and Carl Junction! This fully fenced property offers a unique combination of open space, privacy, and accessibility to surrounding communities, shopping, dining, employment centers, and everyday amenities. Electric and septic are already on site, providing valuable existing infrastructure for future plans. The acreage offers flexibility for a potential homesite, recreational use, or simply enjoying additional space. Wild turkey and deer are frequently seen throughout the property, adding to its natural Southwest Missouri setting. Whether you're looking for acreage to build, land for recreation, or an investment in a centrally located tract, this 21+/- acre property offers an opportunity that's increasingly difficult to find this close to Joplin-area conveniences..

LISTING UPDATED: 08/17/2026 08:02 PM

1. Listed by Haven House • Brokerage DRE #2019046822 • Venture Group Real Estate

P: (417) 393-8470 C: (417) 393-8470 haven@veturegroup.realestate

## Property Details for 21 Central Avenue

Status

Active

MLS #

60331214

Days on Market

11

Taxes

$1,399 / year

HOA Fees

-

Condo/Co-op Fees

-

Property Type

Land

MLS Type

Land / Acreage

Year Built

-

Lot Size

21.00 AC

County

Jasper County

Waterfront View

None

Subdivision Name

N/A

...

- Property Sub Type: Acreage

...

Farm Information

- Range Area: 33.0

Utilities

- Utilities: Electricity Available, Septic System

Exterior Features

- Fencing: Barbed Wire, Perimeter

## Property History for 21 Central Avenue

| Date | Event & Source | Price | Appreciation |
| --- | --- | --- | --- |
| Aug 11, 2026 | Listed (Active) Southern Missouri Regional MLS #60331214 | $212,400 | — |

| Date | Event & Source | Price |
| --- | --- | --- |
| 08/11/2026 | Listed (Active) Southern Missouri Regional MLS #60331214 | $212,400 |

...

21 Central Avenue is a 21 ac of land for sale in Joplin, MO 64801. This property was listed for sale on August 11, 2026 by Venture Group Real ... This listing's school district is Carl Junction R-I School District. Nearby schools include Carl Junction Primary K-1, Carl Junction Primary 2-3 and Carl Junction Intermediate School. 21 Central Avenue is a 0-bed, 0-bath 21 ac of land on a 914,760 sq. ... / 21 acres lot.</content>
</result>

<result id="4">
<title>21 M/L Central Avenue | MLS #266084 | RE/MAX Kansas-Missouri</title>
<url>https://jimcooper.remax-midstates.com/realestate/details/142305506/21-m-l-central-avenue-joplin-mo-64801</url>
<content>21 M/L Central Avenue | MLS #266084 | RE/MAX Kansas-Missouri

- Office Phone - 816.781.9080
- Mobile Phone - 816.260.8592

6 Photos 

New

- Unknown-35
- Unknown-36
- Unknown-34
- 20260812002941537791000000-o
- 20260812002945603896000000-o
- 20260812003127216769000000-o

Listing provided courtesy of Venture Group Real Estate MLS# 266084

$195,000

- 21.00 acres

21 M/L Central Avenue Joplin, MO 64801

Vacant Land

Active 

- 2 days on site
- 11 views

Offering 15,000 towards any connection fees, closing costs, new septic etc A rare opportunity to own 21+/- acres while remaining conveniently positioned near Joplin, Webb City, and Carl Junction! This fully fenced property offers a unique combination of open space, privacy, and accessibility to surrounding communities, shopping, dining, employment centers, and everyday amenities. Electric and septic are already on site, providing valuable existing infrastructure for future plans. The acreage offers flexibility for a potential homesite, recreational use, or simply enjoying additional space. Wild turkey and deer are frequently seen throughout the property, adding to its natural Southwest Missouri setting. Whether you're looking for acreage to build, land for recreation, or an investment in a centrally located tract, this 15.4+/- acre property offers an opportunity that's increasingly difficult to find this close to Joplin-area conveniences..

...

#### General Information

- Listing Terms: Cash,Conventional
- Parcel Number: 16-5.0-22-40-1-4.000
- Property Sub Type: Residential
- Property Type: Land

- Bathrooms Total: 0

#### Lot Information

- Lot Size Acres: 21.0
- Lot Size Area: 21.0
- Lot Size Dimensions: 21
- Lot Size Square Feet: 914760.0
- Lot Size Units: Acres

#### General Information

- Electric On Property: true

- James Cooper
- Associate
- RE/MAX Revolution
- Mobile Phone 816-260-8592

...

## History

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 10/27/2026 Source: Ozark Gateway MLS | Added to Database | October 27, 2026 | |
| 10/27/2026 Source: Southern Missouri MLS | Added to Database | October 27, 2026 | |</content>
</result>

<result id="5">
<title>21 M/L Central Avenue | MLS #266084 | RE/MAX Kansas-Missouri</title>
<url>https://yetrealestate.remax-midstates.com/realestate/details/142305506/21-m-l-central-avenue-joplin-mo-64801</url>
<content>21 M/L Central Avenue | MLS #266084 | RE/MAX Kansas-Missouri

- Office Phone - 816.373.8400
- Cell - 816.878.1998

6 Photos 

New

- Unknown-35
- Unknown-36
- Unknown-34
- 20260812002941537791000000-o
- 20260812002945603896000000-o
- 20260812003127216769000000-o

$195,000

- 21.00 acres

21 M/L Central Avenue Joplin, MO 64801

Vacant Land

Active 

- Photo Gallery

Images
- Share

Share

- 1 day on site
- 0 views

Offering 15,000 towards any connection fees, closing costs, new septic etc A rare opportunity to own 21+/- acres while remaining conveniently positioned near Joplin, Webb City, and Carl Junction! This fully fenced property offers a unique combination of open space, privacy, and accessibility to surrounding communities, shopping, dining, employment centers, and everyday amenities. Electric and septic are already on site, providing valuable existing infrastructure for future plans. The acreage offers flexibility for a potential homesite, recreational use, or simply enjoying additional space. Wild turkey and deer are frequently seen throughout the property, adding to its natural Southwest Missouri setting. Whether you're looking for acreage to build, land for recreation, or an investment in a centrally located tract, this 15.4+/- acre property offers an opportunity that's increasingly difficult to find this close to Joplin-area conveniences..

...

#### General Information

- Electric On Property: true

...

## History

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 10/27/2026 Source: Ozark Gateway MLS | Added to Database | October 27, 2026 | |
| 10/27/2026 Source: Southern Missouri MLS | Added to Database | October 27, 2026 | |</content>
</result>
---


### Turn 111 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Get a listing-page URL and HOA/status for the De Soto septic-in lot.","search_term":"4109 Blackberry Manor De Soto MO 26032213 Active septic electric"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.remax-midstates.com/realestate/details/78516189/8097-w-farm-road-124-springfield-mo-65802"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.coldwellbanker.com/mo/joplin/21-central-ave/lid-P00800000HJVik1hA6n4BiCFDq8L1xDpwj4qNUoD"}
- namespace: cursor
- toolName: WebFetch

### Turn 112 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [4109 Blackberry Manor, De Soto, MO 63020 | MLS #26032213](https://www.compass.com/homedetails/4109-Blackberry-Manor-De-Soto-MO-63020/HR7IW_pid/)
2. [4109 BLACK BERRY MNR, DE SOTO, MO 63020 | REMAX](https://www.remax.com/mo/de-soto/home-details/4109-black-berry-mnr-de-soto-mo-63020/1080301043962266472/M00000360/26032213)
3. [4109 Black Berry Mnr, De Soto, MO 63020 | MLS #26032213 | Zillow](https://www.zillow.com/homedetails/4109-Black-Berry-Mnr-De-Soto-MO-63020/49737931_zpid/)
4. [4109 Black Berry Mnr De-Soto Jefferson County MO](https://land.us/missouri/jefferson-county/de-soto/4109-black-berry-mnr/)
5. [Black Berry Manor, De Soto, MO 63020 - House Value & Property Details](https://www.ownerly.com/mo/de-soto/black-berry-mnr-home-details)

Synthesis:
Yes. The active 2.49-acre land listing at 4109 Blackberry Manor, De Soto, MO 63020 (MLS 26032213) states that electric, well, and septic utilities are already on site; electric is listed as Ameren and sewer as a septic tank. [1][2]

Highlights:
<result id="1">
<title>4109 Blackberry Manor, De Soto, MO 63020 | MLS #26032213</title>
<url>https://www.compass.com/homedetails/4109-Blackberry-Manor-De-Soto-MO-63020/HR7IW_pid/</url>
<content>4109 Blackberry Manor, De Soto, MO 63020 | MLS #26032213

4109 Blackberry Manor

De Soto, MO 63020

$64,900

Price

108,464 / 2.49 Lot Size / Acres

## Description

Come and build your dream home on this spacious level /gently sloping lot in Jefferson County. This land offers almost 2.5 acers of land that has electric, well and septic utilities already on site. This unrestricted property is located on a corner lot that offers the perfect amount of seclusion and ease. Located on the property is a garage and manufactured home that can be used or removed giving you endless possibilities. Come and set up a time to view this awesome property today! Come and build your dream home on this spacious level /gently sloping lot in Jefferson County. This land offers almost 2.5 acers of land that has electric, well and septic utilities already on site. This unrestricted property is located on a corner lot that offers the perfect amount of seclusion and ease. Located on the property is a garage and manufactured home that can be used or removed giving you endless possibilities. Come and set up a time to view this awesome property today!

1. Listed by Joseph D'Angelo • EXP Realty, LLC P: (314)-808-6753 joseph.dangelo@exprealty.com

## Property Details for 4109 Blackberry Manor

Zoning

Residential

LISTING UPDATED: 06/16/2026 08:52 PM

## Property Details for 4109 Blackberry Manor

| Status | Active |
| --- | --- |
| MLS # | 26032213 |
| Days on Market | 45 |
| Taxes | $471 / year |
| HOA Fees | - |
| Condo/Co-op Fees | - |
| Property Type | Land |
| MLS Type | Land |
| Year Built | - |
| Lot Size | 2.49 AC |
| County | Jefferson County |

...

## Building Information for 4109 Blackberry Manor

Lot Size 2.49 AC

...

$39

Location and General Information

- City: De Soto
- County Or Parish: Jefferson

- Latitude: 38.117106
- Longitude: -90.538149
- Postal Code: 63020
- State Or Province: MO
- Sub division Name: Blackberry Holler

Taxes and HOA Information

- List AOR: St. Louis Association of REALTORS
- Parcel Number: 24-1.1-12.0-0-000-007

- Tax Annual Amount: $471.00
- Tax Year: 2025
- AssociationYN: No

School Information

- Elementary School: Athena Elem.
- High School: Desoto Sr. High

- High School District: Desoto 73
- Middle Or Junior School: Desoto Jr. High

Lot Information

- Lot Features: Cleared, Corner Lot, Gentle Sloping, Heavy Woods, Level, Wooded
- Lot Size Acres: 2.49

- Lot Size Square Feet: 108464.4
- Other Structures: Garage(s), Manufactured Home
- Property Type: Land

Property and Assessments

- Current Use: Residential
- Documents Available: None Available

- Documents Count: 0
- Photos Count: 4
- Disclosures: None
- Ownership Type: Private

Utilities

- Electric: Ameren
- Sewer: Septic Tank

- Water Source: Well

Interior Features

- Bathrooms Full: 0
- Bathrooms Half: 0

- Bedrooms Total: 0
- MIS_MainAndUpperLevelBedrooms: 0
- MIS_MainAndUpperLevelBathrooms: 0

## Property History for 4109 Blackberry Manor

| Date | Event & Source | Price | Appreciation |
| --- | --- | --- | --- |
| Jun 16, 2026 | Price Change MARIS #26032213 | $64,900 | — |
| May 22, 2026 | Listed (Active) MARIS #26032213 | $74,900 | — |

| Date | Event & Source | Price |
| --- | --- | --- |
| 06/16/2026 | Price Change MARIS #26032213 | $64,900 |
| 05/22/2026 | Listed (Active) MARIS #26032213 | $74,900 |

...

Home Facts

Baths 1 Total Finished SqFt 924 SqFt Above Grade Finished SqFt 924 SqFt Lot Size 108,464 SqFt Style Mobile / Manufactured Home Year Built 2017 Zoning LR-2 County JEFFERSON APN 24-1.1-12.0-0-000-007.

...

## More information about 4109 Blackberry Manor, De Soto, MO 63020

4109 Blackberry Manor is a 2.49 ac of land for sale in De Soto, MO 63020. This property was listed for sale on May 22, 2026 by EXP Realty, LLC, it's currently listed at $64,900. This listing's school district is Sunrise R-Ix School District. Nearby schools include Sunrise Elementary School and St Rose Of Lima School. 4109 Blackberry Manor is a 0-bed, 0-bath, 2.49 ac </content>
</result>

<result id="2">
<title>4109 BLACK BERRY MNR, DE SOTO, MO 63020 | REMAX</title>
<url>https://www.remax.com/mo/de-soto/home-details/4109-black-berry-mnr-de-soto-mo-63020/1080301043962266472/M00000360/26032213</url>
<content>4109 BLACK BERRY MNR, DE SOTO, MO 63020 | REMAX

$64,900

# 4109 BLACK BERRY MNR, DE SOTO, MO 63020

2.49 acres

Residential zone

Listed by Exp Realty, Llc, Joseph D'angelo

Status: Active

## Property description for 4109 Black Berry Mnr, De Soto, MO 63020

Come and build your dream home on this spacious level /gently sloping lot in Jefferson County. This land offers almost 2.5 acers of land that has electric, well and septic utilities already on site. This unrestricted property is located on a corner lot that offers the perfect amount of seclusion and ease. Located on the property is a garage and manufactured home that can be used or removed giving you endless possibilities. Come and set up a time to view this awesome property today!

### QUICK OVERVIEW

- 49 Days on website
- 2.49 acres lot

### BUILDING AND CONSTRUCTION

Property Type

Land

### EXTERIOR AND LOT

Lot Features

- Cleared
- Corner Lot
- Gentle Sloping
- Level
- Wooded

Lot Size Acres

2.49

Lot Size Square Feet

108464.4

Zoning

Residential

### AREA AND SCHOOLS

City

De Soto

County Or Parish

Jefferson

Elementary School

Athena Elem.

High School

Desoto Sr. High

Middle Or Junior School

Desoto Jr. High

School District

Desoto 73

Subdivision Name

Blackberry Holler

### FINANCIAL INFO

Tax Annual Amount

$471

Tax Year

2025</content>
</result>

<result id="3">
<title>4109 Black Berry Mnr, De Soto, MO 63020 | MLS #26032213 | Zillow</title>
<url>https://www.zillow.com/homedetails/4109-Black-Berry-Mnr-De-Soto-MO-63020/49737931_zpid/</url>
<content>4109 Black Berry Mnr, De Soto, MO 63020 | MLS #26032213 | Zillow

Active

Listed by: EXP Realty, LLC

Price cut: $10K (6/17)

$64,900

# 4109 Black Berry Mnr, De Soto, MO 63020

0 beds -- baths 2.49 Acres

Unimproved Land Built in ---- 2.49 Acres Lot $-- Zestimate ® $--/sqft $-- HOA

## What's special

Perfect amount of seclusion

Come and build your dream home on this spacious level /gently sloping lot in Jefferson County. This land offers almost 2.5 acers of land that has electric, well and septic utilities already on site. This unrestricted property is located on a corner lot that offers the perfect amount of seclusion and ease. Located on the property is a garage and manufactured home that can be used or removed giving you endless possibilities. Come and set up a time to view this awesome property today!

31 days

on Zillow

...

375

...

27

...

## Monthly payment

Estimated monthly payment$1,822

##### Principal & interest

$1,547

$0

$170

$105

##### HOA fees

$0

##### Utilities

Not included</content>
</result>

<result id="4">
<title>4109 Black Berry Mnr De-Soto Jefferson County MO</title>
<url>https://land.us/missouri/jefferson-county/de-soto/4109-black-berry-mnr/</url>
<content>4109 Black Berry Mnr De-Soto Jefferson County MO

# 4109 Black Berry Mnr De-Soto Jefferson County MO

4109 Black Berry Mnr

De-Soto, MO, 63020

 Beds

0 Baths

0 SqFt

249 Acres

Come and build your dream home on this spacious level /gently sloping lot in Jefferson County. This land offers almost 2.5 acers of land that has electric, well and septic utilities already on site. This unrestricted property is located on a corner lot that offers the perfect amount of seclusion and ease. Located on the property is a garage and manufactured home that can be used or removed giving you endless possibilities. Come and set up a time to view this awesome property today! 

### Property Details

Price: $64,900

Status: Active

Beds: 0

Baths: 0

Type: Land

Listed Date: Jul 21, 2026

Lot Size: 108,464 sqft / 249.00 acres (approx)</content>
</result>

<result id="5">
<title>Black Berry Manor, De Soto, MO 63020 - House Value & Property Details</title>
<url>https://www.ownerly.com/mo/de-soto/black-berry-mnr-home-details</url>
<content>4149 Black Berry Mnr

...

- Last Sold: 2016

...

- Last Sale Price:$94.5K
- Property Taxes:$1.2K/yr
- Bathrooms: 1
- Parcel Number: 24-1.1-12.0-0-000-008.

4162 Black Berry Mnr

De Soto, MO 63020

- Last Sold: 2007
- Lot Size: 6.54 acres
- Last Sale Price:$20.1K
- Property Taxes:$268.1/yr
- Bathrooms: 1
- Parcel Number: 24-1.1-12.0-0-000-010.

4109 Black Berry Mnr

De Soto, MO 63020

- Year Constructed: 2017
- Lot Size: 7.01 acres
- Last Sale Price:$37K
- Property Taxes:$481.2/yr
- Bathrooms: 1
- Parcel Number: 24-1.1-12.0-0-000-007.</content>
</result>
---


### Turn 113 (Function)
[tool_response]
# Content from https://www.remax-midstates.com/realestate/details/78516189/8097-w-farm-road-124-springfield-mo-65802

Page image: https://content.mediastg.net/dyna_images/mls/10558/429651.jpgx?h=1000&d=2026-10-16T15:57:20.2630000

8097 W Farm Road 124 | MLS #60336536 | RE/MAX Kansas-Missouri

$239,000

- 3 bd
- 2 ba
- 1,280 sqft
- 13.21 acres

8097 W Farm Road 124 Springfield, MO 65802

Single Family

Active 

13.21 Acres Ready to Build, Minutes from Springfield. Picture your morning coffee on the porch as the mist lifts off the meadow, and evenings watching the sunset paint the sky over your own open acreage. This 13.21-acre tract is about 40% wooded and 60% open, with rolling space for pasture, gardens, or livestock, and a tree line that wraps the property in quiet privacy. Here the night sky is full of stars, yet you're less than 10 minutes from Springfield and just 6 minutes from the airport. The hard work is already done. The driveway is in, city water is connected, and the septic system is installed. Electric service runs underground, so nothing interrupts your views from sunrise to sundown. A metal outbuilding of approximately 55' x 24' includes a 2-car garage and 3 carport stalls, with plenty of space for vehicles, equipment, a workshop, or storage. The property also includes a mobile home on a pier and tie-down foundation. No value has been assigned to it and it is being sold as-is but it's a practical place to stay or store belongings while you build. Land this close to town, with utilities already in place, doesn't come along often. Come walk the property at golden hour and see it for yourself.

- Property Type

Residential
- Lot

13.21 acres

### General

#### Association/HOA

- Association: No
- Home Owners/Condo Owners Association: None

#### School Information

- Elementary School: WD Central
- Middle Or Junior School: Willard
- High School: Willard

#### Listing Information

- Foreclosure/Short Sale: No
- List Price/Fin SqFt: $186.72
- Will Sell: Cash: Yes
- Will Sell: Conventional: Yes

#### Building Information

- New Construction: No
- Year Built: 1992

#### Location/Region

- County Or Parish: Greene
- Subdivision Name: Greene-Not in List

#### Building Exterior/Construction

- Architecture: 1 Story: Yes

#### Tax Information

- Inside City Limits: No
- RE Tax Provided By: Assessor Records
- Tax Annual Amount: $716.83

#### General Information

- Historical District: No
- Parcel Number: 1409300029
- Propane Tank: No
- Property Sub Type: Mobile Home
- Property Type: Residential
- Vacation Rental: No

### Interior

#### Building Information

- Basement: No

#### Parking Information

- # Detached Carport Spaces: 3.0
- # Detached Garage Spaces: 2.0
- Garage: Yes

#### Beds/Baths

- Bathrooms Full: 2
- Bathrooms Half: 0
- Bathrooms Total: 2
- Bedrooms Total: 3

#### Building Interior

- Building Area Total: 1280.0
- Shop Building Features: Concrete Floor: Yes
- Shop Building Features: Shop Building: Yes

#### General Information

- Appliances: Free-Standing Electric Range
- Cooling Source: Electric: Yes
- Fireplace: No
- Heating Source: Electric: Yes
- Living Area: 1280.0
- Rooms Total: 0
- Stories: 1

### Exterior

#### Lot Information

- Lot Features: Wooded/Cleared Combo,Secluded,Acreage,Level
- Lot Size Acres: 13.21
- Lot Size Area: 13.21
- Lot Size Square Feet: 575427.6
- Lot Size Units: Acres
- Water Source: City Water

#### Waterfront/View

- View: Panoramic
- Water Body Name: None
- Waterfront View: None
- Waterfront: No

#### Building Exterior/Construction

- Foundation: Piers: Yes
- Foundation: Tie Downs: Yes

#### General Information

- Fencing: Barbed: 3 Wire
- Lake/River/Creek: None
- Road Frontage Type: County Road
- Sewer: Septic Tank

### Schools

Willard Central Elementary

- Grades: PK-04
- Public

Willard Intermediate North

- Grades: 05-06
- Public

Willard Middle

- Grades: 07-08
- Public

Willard High

- Grades: 09-12
- Public

School data courtesy of LiveBy, Inc.

Ratings are based on a scale of 1-5, with 5 being the highest rating and 1 being the lowest rating. The schools displayed on this website are for informational purposes only and may not represent a complete or up-to-date list. School assignments are subject to change and should be verified directly with the local school district. Please contact the appropriate school district to confirm school zoning and enrollment eligibility for this property.

## History

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 10/16/2026 Source: Southern Missouri MLS | Added to Database | October 16, 2026 | |
| 10/16/2026 Source: Southern Missouri MLS | Added to Database | October 16, 2026 | |

### Turn 114 (Function)
[tool_response]
# Content from https://www.coldwellbanker.com/mo/joplin/21-central-ave/lid-P00800000HJVik1hA6n4BiCFDq8L1xDpwj4qNUoD

Page image: https://images-listings.coldwellbanker.com/MO_GSBOR/60/33/71/26/_P/60337126_P00.jpg?width=1000

21 M/L Central Avenue, Joplin, MO 64801 - MLS# 60337126 - Coldwell Banker

 Local Realty Service Provided By: Coldwell Banker Harris McHaney & Faucette

See 7 photos

21 M/L Central Avenue, 

Joplin, MO 64801

# $195,000

Bed

Bath

Sq Ft

# 21.00

Acres (Lot)

# Land

Active

Listed by

Haven House

Venture Group Real Estate Team

Venture Group Real Estate

417-621-1883

Last updated:

November 17, 2026, 04:20 PM

MLS#

60337126

Source:

MO GSBOR

# About This Land

21 M/L Central Avenue

Offering 15,000 towards any connection fees, closing costs, new septic etcA rare opportunity to own 21+/- acres while remaining conveniently positioned near Joplin, Webb City, and Carl Junction! This fully fenced property offers a unique combination of open space, privacy, and accessibility to surrounding communities, shopping, dining, employment centers, and everyday amenities. Electric and septic are already on site, providing valuable existing infrastructure for future plans. The acreage offers flexibility for a potential homesite, recreational use, or simply enjoying additional space. Wild turkey and deer are frequently seen throughout the property, adding to its natural Southwest Missouri setting. Whether you're looking for acreage to build, land for recreation, or an investment in a centrally located tract, this 21+/- acre property offers an opportunity that's increasingly difficult to find this close to Joplin-area conveniences..

# Land Facts

Description/Design:

Land

Lot Size (Acres)

21.00

MLS #:

Last Updated:

November 17, 2026, 04:20 PM

Added:

22 day(s) ago

# Finances & Disclosures

Finances

Price:

$195,000

### Turn 115 (Assistant)
[tool_request: Write]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\mo-major-city-land.canvas.tsx
- contents: import {
  Callout,
  Grid,
  H1,
  H2,
  Link,
  Stack,
  Stat,
  Table,
  Text,
} from "cursor/canvas";

export default function MoMajorCityLand() {
  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>Missouri lots nearer major cities</H1>
        <Text tone="secondary">
          Same-day pass 17 Nov 2026. Same locks as the nationwide hunt: Active
          or Contingent, more than 1 acre, city/utility electric on the lot,
          septic tank in, no HOA, ceiling ~$300k. Major-city clocks: St. Louis,
          Kansas City, Springfield, Columbia, Jefferson City, Joplin. Compared
          to Gainesville and Silva, which stay on the nationwide board but are
          not major-city clocks.
        </Text>
      </Stack>

      <Grid columns={4} gap={12}>
        <Stat value="2" label="Cleaner tank + meter hits on a major-city clock" />
        <Stat value="0" label="Kansas City or Columbia tank + meter under $300k" />
        <Stat value="Pending" label="Reeds Spring Reno Springs (today)" tone="warning" />
        <Stat value="Pending" label="Alton 1640 CR 203 (16 Nov)" tone="warning" />
      </Grid>

      <Callout tone="warning" title="Kansas City, Columbia, and Jefferson City stay empty">
        Cass County / Peculiar / Belton lots are perc tests and power at the
        road. Columbia and Jeff City hits this pass are electric only, or
        listings last touched in 2024–2025. Do not treat those as tank-in.
      </Callout>

      <Stack gap={8}>
        <H2>On a major-city clock</H2>
        <Table
          headers={[
            "Listing",
            "Price",
            "Acres",
            "Clock",
            "Power + septic",
            "Gap",
          ]}
          columnAlign={["left", "right", "right", "left", "left", "left"]}
          rowTone={["info", "warning", "neutral"]}
          rows={[
            [
              <Link href="https://www.remax-midstates.com/realestate/details/78516189/8097-w-farm-road-124-springfield-mo-65802">
                8097 W Farm Rd 124, Springfield
              </Link>,
              "$239,000",
              "13.21",
              "~10 min Springfield; ~6 min airport",
              "Underground electric, city water connected, septic tank in. Shop/garage.",
              "Closest major-city vacant this pass. No HOA. 1992 mobile on piers at no value — not a house. Greene County RV + STR still a county check. Listed 16 Oct; still Active 17 Nov.",
            ],
            [
              <Link href="https://www.coldwellbanker.com/mo/joplin/21-central-ave/lid-P00800000HJVik1hA6n4BiCFDq8L1xDpwj4qNUoD">
                21 Central Ave, Joplin
              </Link>,
              "$195,000",
              "21",
              "Joplin / Webb City / Carl Junction (MLS area Joplin NE)",
              "Electric on property. Remarks say septic on site.",
              "Seller credits $15k toward connection fees, closing, or a new septic — treat the existing tank as unverified. CB updated 17 Nov. Acreage 21 vs 15.4 in some copy.",
            ],
            [
              <Link href="https://www.remax.com/mo/de-soto/home-details/4109-black-berry-mnr-de-soto-mo-63020/1080301043962266472/M00000360/26032213">
                4109 Black Berry Mnr, De Soto
              </Link>,
              "$64,900",
              "2.49",
              "De Soto town. Downtown St. Louis ~45–55 min",
              "Ameren electric, well, septic tank. Garage + 2017 MH on site.",
              "Under vacant preference. MLS Association No. Clock fails a tight St. Louis 30-min. Blackberry Holler — CC&Rs until docs. MH is not the house.",
            ],
          ]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>Already on the board (not a major-city clock)</H2>
        <Table
          headers={["Listing", "Price", "Clock", "Keep?"]}
          columnAlign={["left", "right", "left", "left"]}
          rowTone={["neutral", "neutral"]}
          rows={[
            [
              <Link href="https://www.coldwellbanker.com/mo/gainesville/291-county-road-804/lid-P00800000HAZ8V6q7QHF8KqL0t3iEU4nT3BZdC5p">
                291 CR 804, Gainesville
              </Link>,
              "$55,000",
              "Gainesville ~5 min; Mountain Home AR ~39 min. Springfield ~2 hr",
              "Keep as under-cap utilities. Not nearer a major city.",
            ],
            [
              <Link href="https://rivers.realty/mo-real-estate/silva/0-wayne-213-mls-26061620">
                0 Wayne 213, Silva
              </Link>,
              "$54,900",
              "~45 min Poplar Bluff",
              "Keep. Clock was already the gap.",
            ],
          ]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>Dropped this pass (MO nearer-city hunt)</H2>
        <Table
          headers={["Place", "Looked like", "Why it is out"]}
          rowTone={[
            "danger",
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
              <Link href="https://www.coldwellbanker.com/mo/reeds-spring/3472-reno-springs-rd/lid-P00800000HKM57qe4nAtqKGfPqoPfqnQbDKFhgYb">
                3472 Reno Springs Rd, Reeds Spring
              </Link>,
              "$90k, 5 ac, well + septic + electric from prior home",
              "Coldwell Pending 17 Nov 2026 (updated 11:56 AM).",
            ],
            [
              <Link href="https://www.coldwellbanker.com/mo/alton/1640-county-road-203/lid-P00800000HByR4QfFsuAY3EYPlw6f8hVr2bnrrmq">
                1640 CR 203, Alton
              </Link>,
              "Foreclosure ranch $89.5k, 5 ac",
              "Pending 16 Nov. Not a major-city clock anyway.",
            ],
            [
              <Link href="https://circastl.com/mo-real-estate/lonedell/1044-birch-drive-mls-26014451">
                1044 Birch Dr, Lonedell
              </Link>,
              "$35k, 2.47 ac, well + septic + Ameren",
              "HOA $65/year (West Woods). Out.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/4838-Dulin-Creek-Rd-House-Springs-MO-63051/I2SMP_pid/">
                4838 Dulin Creek Rd, House Springs
              </Link>,
              "$75k, 6.49 ac, St. Louis south",
              "Electric/water available. Septic marked, sewer not connected. Not a tank + meter.",
            ],
            [
              <Link href="https://bhhsadv.com/mo-real-estate/de-soto/400-hill-side-road-mls-26048079">
                400 Hill Side Rd, De Soto
              </Link>,
              "$55k, 6 ac, older septic",
              "HOA $200/year. Electric at the road.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/Lot-5-E-203rd-St-Belton-MO-64012/27FFN2_pid/">
                Lot 5 E 203rd St, Peculiar / Belton
              </Link>,
              "$215k, 5.2 ac, KC south",
              "Perc test required. Utilities at 203rd.",
            ],
            [
              <Link href="https://realtyexecutives.rewsllc.com/mo-real-estate/union/000-willow-creek-road-lot-2-mls-26059342">
                Willow Creek Rd Lot 2, Union
              </Link>,
              "$121.75k, 4.87 ac",
              "Septic approved, not installed. Electric at the road. HOA $500/year.",
            ],
            [
              <Link href="https://www.coldwellbanker.com/mo/springfield/4146-n-farm-road-145/lid-P00800000GsVsPKa4tDagawYxLPVnHVlAcI8icKz">
                4146 N Farm Rd 145, Springfield
              </Link>,
              "$49.9k, 2.16 ac, well + septic claimed",
              "MLS last updated 8 Jun 2025. Treat as stale until a 2026 primary refresh.",
            ],
          ]}
        />
      </Stack>
    </Stack>
  );
}

[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: Last live check: **17 Nov 2026, evening ET** (Tennessee nearer-major-city pass). Hunt ceiling **~$300k**. Vacant preferred **~$100k**. RV pedestal not required. Slack test posted to `#propertysearch`.
- new_string: Last live check: **17 Nov 2026, evening ET** (TN then MO nearer-major-city passes). Hunt ceiling **~$300k**. Vacant preferred **~$100k**. RV pedestal not required. Slack test posted to `#propertysearch`.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: | 0 Wayne 213, Silva MO | MARIS 26061620 | Under | Active $54.9k (clock ~45 min) | https://rivers.realty/mo-real-estate/silva/0-wayne-213-mls-26061620 |
- new_string: | 0 Wayne 213, Silva MO | MARIS 26061620 | Under | Active $54.9k (clock ~45 min) | https://rivers.realty/mo-real-estate/silva/0-wayne-213-mls-26061620 |
| 8097 W Farm Rd 124, Springfield MO | SOMO 60336536 / 60336537 | Stretch | Active $239k · 13.21 ac · underground electric + city water + septic; MH no value; ~10 min Springfield | https://www.remax-midstates.com/realestate/details/78516189/8097-w-farm-road-124-springfield-mo-65802 |
| 21 Central Ave, Joplin MO | Ozark Gateway 266084 / SOMO 60337126 | Stretch | Active $195k (CB 17 Nov) · 21 ac · electric on site; septic claimed / $15k toward new septic | https://www.coldwellbanker.com/mo/joplin/21-central-ave/lid-P00800000HJVik1hA6n4BiCFDq8L1xDpwj4qNUoD |
| 4109 Black Berry Mnr, De Soto MO | MARIS 26032213 | Under | Active $64.9k · 2.49 ac · Ameren + well + septic; MH on site; STL clock ~45–55 min | https://www.remax.com/mo/de-soto/home-details/4109-black-berry-mnr-de-soto-mo-63020/1080301043962266472/M00000360/26032213 |
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- old_string: **17 Nov 2026 TN nearer-major-city pass:**
- new_string: **17 Nov 2026 MO nearer-major-city pass:** Same lot locks. No KC / Columbia / Jeff City tank + meter under ~$300k. Hits: [8097 W Farm Rd 124, Springfield](https://www.remax-midstates.com/realestate/details/78516189/8097-w-farm-road-124-springfield-mo-65802) $239k (~10 min Springfield, MH no value); [21 Central Ave, Joplin](https://www.coldwellbanker.com/mo/joplin/21-central-ave/lid-P00800000HJVik1hA6n4BiCFDq8L1xDpwj4qNUoD) $195k (septic unverified — seller credits new septic); [4109 Black Berry Mnr, De Soto](https://www.remax.com/mo/de-soto/home-details/4109-black-berry-mnr-de-soto-mo-63020/1080301043962266472/M00000360/26032213) $64.9k (STL clock long). [3472 Reno Springs, Reeds Spring](https://www.coldwellbanker.com/mo/reeds-spring/3472-reno-springs-rd/lid-P00800000HKM57qe4nAtqKGfPqoPfqnQbDKFhgYb) **Pending today**. Gainesville/Silva stay but are not major-city clocks. Canvas: `canvases/mo-major-city-land.canvas.tsx`.

**17 Nov 2026 TN nearer-major-city pass:**
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- old_string: Last updated: 2026-11-17 (TN nearer-major-city land pass)
- new_string: Last updated: 2026-11-17 (TN + MO nearer-major-city land passes)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- old_string: TN nearer-city board: `canvases/tn-major-city-land.canvas.tsx`.
- new_string: TN nearer-city board: `canvases/tn-major-city-land.canvas.tsx`. MO nearer-city board: `canvases/mo-major-city-land.canvas.tsx`.

### Turn 116 (Function)
[tool_response]
Wrote contents to C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\mo-major-city-land.canvas.tsx

Canvas TypeScript check: no errors.

### Turn 117 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 118 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 119 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md has been updated.

### Turn 120 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md has been updated.

### Turn 121 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md has been updated.

### Turn 122 (Assistant)
Missouri looks thinner than Tennessee at these locks. **Kansas City, Columbia, and Jefferson City had no Active lot with a septic tank and a meter on the lot under ~$300k.** St. Louis close-in was the same: House Springs / Union / Lonedell were perc, power at the road, or an HOA.

**Hits on a major-city clock:**

1. [8097 W Farm Rd 124, Springfield](https://www.remax-midstates.com/realestate/details/78516189/8097-w-farm-road-124-springfield-mo-65802) — **$239k**, 13.21 acres. About **10 minutes** into Springfield, **6 minutes** to the airport. Underground electric, city water connected, septic in, shop/garage, no HOA. 1992 mobile on piers at no value (not a house). Still Active tonight.

2. [21 Central Ave, Joplin](https://www.coldwellbanker.com/mo/joplin/21-central-ave/lid-P00800000HJVik1hA6n4BiCFDq8L1xDpwj4qNUoD) — **$195k**, 21 acres. Joplin / Webb City / Carl Junction. Electric is on the property. Remarks say septic is on site, **and** the seller is offering **$15k toward a new septic** — treat the tank as unverified. Coldwell still Active, updated today.

3. [4109 Black Berry Mnr, De Soto](https://www.remax.com/mo/de-soto/home-details/4109-black-berry-mnr-de-soto-mo-63020/1080301043962266472/M00000360/26032213) — **$64.9k**, 2.49 acres. Ameren, well, septic tank, no HOA on the MLS. Downtown **St. Louis is about 45–55 minutes**, so it fails a tight 30-minute major-city clock. 2017 manufactured home on site (not a house). Blackberry Holler: read CC&Rs before treating it as RV + STR.

**Already on the board, not closer to a major city:** Gainesville $55k and Silva $54.9k stay as under-cap utilities. Springfield is about two hours from Gainesville.

**Dropped today:** [3472 Reno Springs Rd, Reeds Spring](https://www.coldwellbanker.com/mo/reeds-spring/3472-reno-springs-rd/lid-P00800000HKM57qe4nAtqKGfPqoPfqnQbDKFhgYb) went **Pending** this morning. Lonedell Birch is an HOA. Dulin Creek is available-not-in. Peculiar 203rd needs a perc test.

Comparison board: `mo-major-city-land.canvas.tsx`.

### Turn 123 (Human)
<timestamp>Friday, Nov 20, 2026, 12:01 PM (UTC-5)</timestamp>
<user_query>
there was a tennesee listing recently that was near falls * park in tennesee that had two rv hook ups. Can you link that listing to me?
</user_query>

### Turn 124 (Assistant)
I’ll look through the hunt notes and listing board for the Tennessee lot near a falls park with two RV hookups.
[tool_request: Grep]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job
- pattern: falls|Fall Creek|dual RV|two RV|2 RV|Standing Rock|Spencer|Gadsden
- glob: *.{md,tsx}
[tool_request: Grep]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job
- pattern: falls|Fall Creek|dual RV|two RV
- glob: *.{md,tsx}

### Turn 125 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
.\conversation.md
  111:Live pull **16 Nov 2026 midday:** Alton MO 1640 CR 203 **Pending** (CB). Spencer still $119k. Posted to `#propertysearch`. https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848380530519
  113:Live pull **10 Nov 2026 late evening** (pedestal not required; city electric on lot): Hilham still Expired. Vacant preferred-cap: Gainesville MO $55k; Clarkson KY 1720108 $40k; Silva MO $54.9k; Lee Hollow $73k ROFR. Stretch: Spencer $119k; Flippin $119.9k; Bybee $145k; **Maryville Jama Way $154.9k** (new under no-pedestal lock); Jamestown $179k; Bullen Gap $189.9k; Dover Standing Rock $235k. **Waverly Richland Harbor Sold ~30 Oct.** Spencer still $119k — no Slack ping. Gadsden still out (no septic). Canvas: `canvases/land-utilities-100k.canvas.tsx`. Watch: `land-utilities-watch.md`. Dropped rows stay linked.
  119:**Slack:** Land/house finds post to SaylorFamily **`#propertysearch`** (`C0CJ447LJG6`), locked 16 Nov 2026. First snapshot: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848118356639. Live-pull test: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848380530519. `#b2houselistings` is no longer the land-hunt channel. 13 Oct 2026 v2 test and 7 Nov v3 draft were `#b2houselistings` — retarget daily automation to `#propertysearch` when that draft is saved. Spencer watch still $119k.

.\intake.md
  102:Live board: `land-utilities-watch.md`. Analysis: `canvases/land-utilities-100k.canvas.tsx`. TN nearer-city board: `canvases/tn-major-city-land.canvas.tsx`. MO nearer-city board: `canvases/mo-major-city-land.canvas.tsx`. Last live pull **17 Nov evening:** no Nashville tank+meter under cap. New TN: Cleveland Corvin $88.5k; Clarksville River Rd $200k; Eads Donelson $130k. Jama Way still Active $154.9k. **16 Nov:** Alton MO **Pending**. Spencer still $119k. Slack `#propertysearch` test: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848380530519. Vacant under-cap still: Gainesville MO $55k; Clarkson KY **MLS 1720108** $40k; Silva MO $54.9k; Lee Hollow TN $73k (ROFR).

.\land-utilities-watch.md
  35:| 706 Topside Dr, Spencer TN | 243934 / RealTracs 3184193 | Stretch | Active $119k — Slack if below $119k | https://www.soldbyfarley.com/property/243934/ |
  45:| 234 Lower Standing Rock Rd, Dover TN | 3521011 | Stretch | Active $235k · dual RV + septic (revived at $300k ceiling) | https://bdgpartners.com/listing/mtrmls/3521011/Dover/234-Lower-Standing-Rock-Rd/ |
  64:**TBD N Hwy 80 St. David AZ** (no HOA claimed; MLS CC&R/deed-restriction fields yes — out until docs prove RV+STR); **3224 S Amethyst Rd Golden Valley AZ** (CB Sold 6 Nov 2026); **16876 Southview Trl Stone Lake WI** (Edina Off Market); **767 Wichser Rd Gruetli-Laager TN** (bank-owned, Pending, septic unverified); **3170 Richland Harbor Rd Waverly TN** (MLS 3610874 Sold ~30 Oct 2026 $107.9k); **1431 Persimmon Pond Rd Pocahontas AR** (CARMLS 26032438 Sold 28 Oct 2026); Keshena WI Legend Lake (POA); Neshkoro WI Sold; Glidden WI Closed; Clifton Morrison Creek Pending; Grover NC Cleveland County RV ban; Westfield NC 1.00 acre; LandHabit Pottawatomie Sold; Lakeland GA (utilities not in); Meadview AZ (confirm utilities before reopening); Jefferson SD Sold; Riverton WY 8 Mile Rd Sold; **all Texas** (incl. Thornton TX); **all Alaska**; 5924 Adako Rd Lenoir NC (RA-20 10-acre RV rule); 1126 Rector Corner Marshall NC Sold; 7 Asher Dr Hardy AR Closed; 11150 NW 78th Chiefland FL Sold; **1034 Gadsden [... omitted end of long line]
  86:- **706 Topside Dr, Spencer TN 38585** — ping if asking price falls **below $119,000**. Baseline locked **8 Oct 2026**. MLS 243934 / RealTracs 3184193. Also ping Pending, Contingent, Sold, or Expired. Do not ping if it stays Active at $119k. **16 Nov midday: still Active $119k — no ping.**

.\rv-casita-watch.md
  34:| 1034 Gadsden Way, Spencer TN | 1513493 / 3250960 | Over | https://www.compass.com/homedetails/1034-Gadsden-Way-Spencer-TN-38585/SC3CV_pid/ |
</workspace_result>

### Turn 126 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts\2d2e5d09-abc5-4c48-a198-cf50eddab483\compaction\segment_000.md
  1017:| 234 Lower Standing Rock Rd, Dover TN | 3521011 | Stretch | Active $235k · dual RV + septic (revived at $300k ceiling) | https://bdgpartners.com/listing/mtrmls/3521011/Dover/234-Lower-Standing-Rock-Rd/ |
  1058:- **706 Topside Dr, Spencer TN 38585** — ping if asking price falls **below $119,000**. Baseline locked **8 Oct 2026**. MLS 243934 / RealTracs 3184193. Also ping Pending, Contingent, Sold, or Expired. Do not ping if it stays Active at $119k. **16 Nov midday: still Active $119k — no ping.**
  1787: * paint, or a dead state bridge) it falls back to the page's

C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts\84ad02e1-224b-4140-9d3b-504944f3233d\compaction\segment_004.md
  846:  74:- **706 Topside Dr, Spencer TN 38585** — ping if asking price falls **below $119,000**. Baseline locked **8 Oct 2026**. MLS 243934 / RealTracs 3184193. Also ping Pending, Contingent, Sold, or Expired. Do not ping if it stays Active at $119k. **10 Nov late evening: still Active $119k — no ping.**
  891:<content>Investing in vacant land that is in a distressed situation with the owner is great way to start investing in real estate. Since the land is undeveloped, you don’t have to worry about potential pit falls of something wrong with any type of structure on the land, it’s bare land. As with any listing on foreclosure.com, since the listing is in some stage of foreclosure or bankruptcy, the lender will typically market the listing well below market value which will be a great way to get instant equity when you purchase the property. The end goal is purchasing land with the expectation that its value will increase over time, allowing the investor to profit by selling it later at a higher price.
  1611:  38:| 234 Lower Standing Rock Rd, Dover TN | 3521011 | Stretch | Active $235k · dual RV + septic (revived at $300k ceiling) | https://bdgpartners.com/listing/mtrmls/3521011/Dover/234-Lower-Standing-Rock-Rd/ |
  1623:  74:- **706 Topside Dr, Spencer TN 38585** — ping if asking price falls **below $119,000**. Baseline locked **8 Oct 2026**. MLS 243934 / RealTracs 3184193. Also ping Pending, Contingent, Sold, or Expired. Do not ping if it stays Active at $119k. **10 Nov late evening: still Active $119k — no ping.**
  1909:| 234 Lower Standing Rock Rd, Dover TN | 3521011 | Stretch | Active $235k · dual RV + septic (revived at $300k ceiling) | https://bdgpartners.com/listing/mtrmls/3521011/Dover/234-Lower-Standing-Rock-Rd/ |
  1945:- **706 Topside Dr, Spencer TN 38585** — ping if asking price falls **below $119,000**. Baseline locked **8 Oct 2026**. MLS 243934 / RealTracs 3184193. Also ping Pending, Contingent, Sold, or Expired. Do not ping if it stays Active at $119k. **10 Nov late evening: still Active $119k — no ping.**
  8851:   190|              "Power + well + septic + two RV hookups",
  11425:| 234 Lower Standing Rock Rd, Dover TN | 3521011 | Stretch | Active $235k · dual RV + septic (revived at $300k ceiling) | https://bdgpartners.com/listing/mtrmls/3521011/Dover/234-Lower-Standing-Rock-Rd/ |
  11461:- **706 Topside Dr, Spencer TN 38585** — ping if asking price falls **below $119,000**. Baseline locked **8 Oct 2026**. MLS 243934 / RealTracs 3184193. Also ping Pending, Contingent, Sold, or Expired. Do not ping if it stays Active at $119k. **10 Nov late evening: still Active $119k — no ping.**
  11611:| 234 Lower Standing Rock Rd, Dover TN | 3521011 | Stretch | Active $235k · dual RV + septic (revived at $300k ceiling) | https://bdgpartners.com/listing/mtrmls/3521011/Dover/234-Lower-Standing-Rock-Rd/ |
  11651:- **706 Topside Dr, Spencer TN 38585** — ping if asking price falls **below $119,000**. Baseline locked **8 Oct 2026**. MLS 243934 / RealTracs 3184193. Also ping Pending, Contingent, Sold, or Expired. Do not ping if it stays Active at $119k. **10 Nov late evening: still Active $119k — no ping.**
  11901:Escape to your own slice of Tennessee with this 6.5-acre property just minutes from Fall Creek Falls State Park. This land is ready to enjoy from day one. Features include septic installed, plus two RV hookups with 50 - amp , 30-amp and 20-amp service—perfect for guests or rental income. A circular driveway provides easy access. Approximately 1.5 acres are cleared and ready to build, with the remaining acreage wooded and full of wildlife. A peaceful creek runs along the back of the property. Ideal for a getaway, homesite, or income-producing RV retreat—bring your RV and a friend!

C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
  225:              "Power + well + septic + two RV hookups",

C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts\84ad02e1-224b-4140-9d3b-504944f3233d\compaction\segment_003.md
  541:8. Current Work: Immediately before compaction, locking **~$300k** hunt ceiling and starting the live refresh. Intake, conversation, and land-utilities-watch.md were updated with the new cap and new stretch watch rows. Live fetches this evening: Sims $79k Active; Lee Hollow $73k Active+ROFR; Spencer $119k Active (no Slack); Paris $209.9k Active; Valley Head Contingent; Clarkson 1720108 Active $40k; Gainesville CB Active $55k; Casper CB Active $240k; Gadsden $299.9k Active but sewer None; Standing Rock $235k Active 10 Nov (power/well/septic/dual RV). **Canvases were not yet edited** for this evening pull.
  797:              "Power + well + septic + two RV hookups",
  1101:  70:- **706 Topside Dr, Spencer TN 38585** — ping if asking price falls **below $119,000**. Baseline locked **8 Oct 2026**. MLS 243934 / RealTracs 3184193. Also ping Pending, Contingent, Sold, or Expired. Do not ping if it stays Active at $119k. **10 Nov: still Active $119k — no ping.**
  1473:| 234 Lower Standing Rock Rd, Dover TN | 3521011 | Stretch | Active $235k · dual RV + septic (revived at $300k ceiling) | https://bdgpartners.com/listing/mtrmls/3521011/Dover/234-Lower-Standing-Rock-Rd/ |
  1505:    70|- **706 Topside Dr, Spencer TN 38585** — ping if asking price falls **below $119,000**. Baseline locked **8 Oct 2026**. MLS 243934 / RealTracs 3184193. Also ping Pending, Contingent, Sold, or Expired. Do not ping if it stays Active at $119k. **10 Nov: still Active $119k — no ping.**
  1700:            "31.58 ac, 12x20 cabin, RV pad with 20x40 awning, well, creek, Fall Creek Falls nearby.",
  2116:| 234 Lower Standing Rock Rd, Dover TN | 3521011 | Stretch | Active $235k · dual RV + septic (revived at $300k ceiling) | https://bdgpartners.com/listing/mtrmls/3521011/Dover/234-Lower-Standing-Rock-Rd/ |
  2156:- [234 Lower Standing Rock Rd, Dover TN — $235,000](https://bdgpartners.com/listing/mtrmls/3521011/Dover/234-Lower-Standing-Rock-Rd/) — dual RV, power, well, septic
  2221:  309:{"role":"assistant","message":{"content":[{"type":"text","text":"These are the listings that entered the board because of the **$300k ceiling**. Primary broker/MLS pages:\n\n- [910 MC 7097, Flippin AR — $119,900](https://www.remax-midstates.com/realestate/details/118083678/910-mc-7097-flippin-ar-72634) — 50-amp RV pad, septic, 200-amp\n- [3170 Richland Harbor Rd, Waverly TN — $125,000](https://www.lakehomes.com/tennessee/kentucky-lake/3170-richland-harbor-rd-waverly-tn-37185-lhrmls-04586336) — vacant pad, 50-amp, 3-bed septic\n- [1020 Rhodes Rd, Bybee TN — $145,000](https://www.compass.com/homedetails/1020-Rhodes-Rd-Bybee-TN-37713/TKGWU_pid/) — well, septic, 50-amp\n- [186 Crockett Cemetery Rd, Jamestown TN — $179,000](https://www.soldbyfarley.com/property/245594/) — 200-amp shop for an RV, septic (not a house)\n- [234 Lower Standing Rock Rd, Dover TN — $235,000](https://bdgpartners.com/listing/mtrmls/3521011/Dover/234-Lower-Standing-Rock-Rd/) — dual RV, power, well, septic\n\n** [... omitted end of long line]
  2276:| 234 Lower Standing Rock Rd, Dover TN | 3521011 | Stretch | Active $235k · dual RV + septic (revived at $300k ceiling) | https://bdgpartners.com/listing/mtrmls/3521011/Dover/234-Lower-Standing-Rock-Rd/ |
  2438:Fully Prepped 8-Acre Retreat with RV Hookups, Well, Septic & Stunning Summit! Lot 97 in The Woodlands at Buffalo River is a turnkey 8-acre property with extensive upgrades and ready-to-use infrastructure, making it ideal for RV living, a barndominium build, or a private homestead in the heart of Middle Tennessee. The summit has been cleared and is primed for development with two 200-amp service panels already installed. The driveway is fully rocked with 15 loads of crushed stone, providing excellent access throughout the property. A new fresh water well with a well house is in place, along with a 1,000-gallon septic system approved for a 3-bedroom home. For those who love the outdoors, this lot offers two RV spots with frost-proof water hookups, plus electrical for an outdoor kitchen. A separate primitive campsite, accessible by its own private road, provides an additional secluded getaway. Mature trees surround the property, ensuring privacy, while trails wind through the land, perfec [... omitted end of long line]
  2479:Fully Prepped 8-Acre Retreat with RV Hookups, Well, Septic & Stunning Summit! Lot 97 in The Woodlands at Buffalo River is a turnkey 8-acre property with extensive upgrades and ready-to-use infrastructure, making it ideal for RV living, a barndominium build, or a private homestead in the heart of Middle Tennessee. The summit has been cleared and is primed for development with two 200-amp service panels already installed. The driveway is fully rocked with 15 loads of crushed stone, providing excellent access throughout the property. A new fresh water well with a well house is in place, along with a 1,000-gallon septic system approved for a 3-bedroom home. For those who love the outdoors, this lot offers two RV spots with frost-proof water hookups, plus electrical for an outdoor kitchen. A separate primitive campsite, accessible by its own private road, provides an additional secluded getaway. Mature trees surround the property, ensuring privacy, while trails wind through the land, perfec [... omitted end of long line]
  2885:Featuring 7.4 Acres of UNRESTRICTED land located Off-Grid in the East Tennessee Mountains! PANORAMIC VIEWS of the beautiful Sequatchie Valley and surrounding Mountain Tops. RURAL COUNTRY setting with natural wooded surroundings for a retreat, getaway or a recreational haven. Enjoy hiking trails, waterfalls nearby, hunting, fishing and the abundance of wildlife within your surroundings. This idyllic setting doesn't just offer a place to build or put a Cabin, RV Camper or Tiny Home, it offers a lifestyle with a sense of peace and remoteness. Whether you are an outdoor enthusiast drawn to the mountains or someone seeking a getaway from the city life, this property is a perfect match. Convenient to accessibility, ensuring your never too far from the local amenities. Seller has cut-in a driveway onto the property approximately 10 ft wide that leads to a cleared RV pad that's estimated at 40 ft wide by 70 ft long. Property is sloping and wooded. Mobile homes, RV/Campers, multiple buildings,  [... omitted end of long line]
  3412:Best matches are in Golden Valley, AZ near Las Vegas: 3224 S Amethyst Rd, 2.21 acres, $75,900, septic, 50-amp RV hookup, no HOA [1]; 3834 Collins Dr, 9.62 acres, $112,500, septic, 50-amp RV hookup, no HOA [2]; and 4982 W Bali Hi Dr, 1.75 acres, $129,900, two 50-amp RV hookups and septic [3]. In Colorado, Del Norte has 40 acres, septic, two RV hookups, and no HOA for $158,500 [4].
  8118:  188:              "Power + well + septic + two RV hookups",
  8134:  120:            "4.27 ac in two tracts (3 ac pasture + 1.27 ac with two RV hookups: water, power, septic). Minutes from downtown Blue Ridge. No HOA.",
  8627:| 234 Lower Standing Rock Rd, Dover TN | 3521011 | Stretch | Active $235k · dual RV + septic (revived at $300k ceiling) | https://bdgpartners.com/listing/mtrmls/3521011/Dover/234-Lower-Standing-Rock-Rd/ |
  8660:- **706 Topside Dr, Spencer TN 38585** — ping if asking price falls **below $119,000**. Baseline locked **8 Oct 2026**. MLS 243934 / RealTracs 3184193. Also ping Pending, Contingent, Sold, or Expired. Do not ping if it stays Active at $119k. **10 Nov: still Active $119k — no ping.**
  8949:Escape to your own slice of Tennessee with this 6.5-acre property just minutes from Fall Creek Falls State Park. This land is ready to enjoy from day one. Features include septic installed, plus two RV hookups with 50 - amp , 30-amp and 20-amp service—perfect for guests or rental income. A circular driveway provides easy access. Approximately 1.5 acres are cleared and ready to build, with the remaining acreage wooded and full of wildlife. A peaceful creek runs along the back of the property. Ideal for a getaway, homesite, or income-producing RV retreat—bring your RV and a friend!
  12612:              "Power + well + septic + two RV hookups",
  12970:- old_string: - **706 Topside Dr, Spencer TN 38585** — ping if asking price falls **below $119,000**. Baseline locked **8 Oct 2026**. MLS 243934 / RealTracs 3184193. Also ping Pending, Contingent, Sold, or Expired. Do not ping if it stays Active at $119k. **10 Nov: still Active $119k — no ping.**
  12971:- new_string: - **706 Topside Dr, Spencer TN 38585** — ping if asking price falls **below $119,000**. Baseline locked **8 Oct 2026**. MLS 243934 / RealTracs 3184193. Also ping Pending, Contingent, Sold, or Expired. Do not ping if it stays Active at $119k. **10 Nov late evening: still Active $119k — no ping.**
  14409:| 234 Lower Standing Rock Rd, Dover TN | 3521011 | Stretch | Active $235k · dual RV + septic (revived at $300k ceiling) | https://bdgpartners.com/listing/mtrmls/3521011/Dover/234-Lower-Standing-Rock-Rd/ |

C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\rv-casita-property-search.canvas.tsx
  120:            "4.27 ac in two tracts (3 ac pasture + 1.27 ac with two RV hookups: water, power, septic). Minutes from downtown Blue Ridge. No HOA.",
  211:            "31.58 ac, 12x20 cabin, RV pad with 20x40 awning, well, creek, Fall Creek Falls nearby.",

C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts\84ad02e1-224b-4140-9d3b-504944f3233d\compaction\segment_002.md
[Results truncated. Showing 41 of 117 matching lines. Use offset=41 to see more, or narrow the search.]
</workspace_result>

### Turn 127 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.soldbyfarley.com/property/243934/"}
- namespace: cursor
- toolName: WebFetch
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- offset: 200
- limit: 40

### Turn 128 (Function)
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

### Turn 129 (Function)
[tool_response]
... 199 lines not shown ...
   200|              <Link href="https://www.soldbyfarley.com/property/245594/">
                186 Crockett Cemetery Rd, Jamestown TN
              </Link>,
              "$179,000",
              "9.27",
              "200-amp building + septic",
              "New this pull. Shop for RV, not a house. Unrestricted.",
            ],
            [
              "13",
   210|              <Link href="https://www.compass.com/homedetails/22-Old-Bullen-Gap-Rd-Blue-Ridge-GA-30513/QVYQT_pid/">
                22 Old Bullen Gap, Blue Ridge GA
              </Link>,
              "$189,900",
              "4.27",
              "Two RV hookups + septic",
              "Still Active. Minutes from downtown Blue Ridge.",
            ],
            [
              "14",
   220|              <Link href="https://bdgpartners.com/listing/mtrmls/3521011/Dover/234-Lower-Standing-Rock-Rd/">
                234 Lower Standing Rock Rd, Dover TN
              </Link>,
              "$235,000",
              "13.3",
              "Power + well + septic + two RV hookups",
              "Revived at $300k ceiling. Garage + 10x20 building, not a house. MLS updated 10 Nov.",
            ],
          ]}
        />
   230|      </Stack>

      <Stack gap={8}>
        <H2>Viable house</H2>
        <Text>
          Rank is site-built house plus city electric and septic. An RV
          pedestal is a plus, not a must. Contingent stays in this table.
          Mobile / manufactured homes are excluded. A basement would bump
          rank. Call the agent the same day before treating status as live.
        </Text>
... 207 lines not shown ...

### Turn 130 (Assistant)
That lot is **706 Topside Dr, Spencer TN** — 6.5 acres, minutes from **Fall Creek Falls State Park**, septic in, **two RV hookups** (50 / 30 / 20-amp). Still listed Active at **$119,000**.

https://www.soldbyfarley.com/property/243934/

### Turn 131 (Human)
<timestamp>Monday, Nov 23, 2026, 8:28 PM (UTC-5)</timestamp>
<user_query>
Browser error to investigate:
URL: http://127.0.0.1:8770/ranch-model.html
Local port: 8770
Category: Connection failure
Error: ERR_CONNECTION_REFUSED
Details: Error Code: -102
URL: http://127.0.0.1:8770/ranch-model.html

Please help me figure out the most likely cause and the fastest next checks.
</user_query>

### Turn 132 (Assistant)
Connection refused usually means nothing is accepting traffic on that port. I’ll check whether anything is listening on 8770 and whether `ranch-model.html` exists locally.
[tool_request: Glob]
- glob_pattern: **/ranch-model.html
[tool_request: Grep]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job
- pattern: 8770|ranch-model
[tool_request: Glob]
- target_directory: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\terminals
- glob_pattern: *.txt
[tool_request: GetDynamicTools]
- namespace: cursor
- toolName: AwaitShell

### Turn 133 (Function)
[tool_response]
Result of search in '.' (total 1 file):
- .\ranch-model.html


### Turn 134 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
.\ranch-model.html
  37:      Study model, 20 Nov 2026. Finished area is the 1,568 sq ft main floor. The fireplace is centered on the wall between the master and the living room. The kitchen has no island and no table. Fridge, stove, wall oven, and microwave sit on the porch wall, with a window and a door onto the screened porch. Sage fiber cement, charcoal roof, white windows, stained-wood door, red-brick chimney and fireplace, no stone surround. Dark green cabinets, white counters, gold pulls. Light brown laminate, no carpet. The basement is an unfinished shell. The same model is saved as ranch-model.glb. This is not a permit drawing.
  45:    if (!gl) document.querySelector(".note").textContent = "This browser could not start WebGL. Open ranch-model.glb in the Windows 3D Viewer instead.";

.\build-ranch-glb.js
  88:    asset: { version: "2.0", generator: "ranch-model" },
  123:const out = path.join(__dirname, "ranch-model.glb");

.\saylor-quartet\backs\back-guitar.svg
  2485:<path d="M0 0 C0.7 0.3 1.3 0.7 2 1 C4.4 8.1 3.8 17.1 1 24 C-1.6 27.2 -4.4 28.7 -8.4 29.4 C-14.4 29.7 -18.2 28.6 -23 25 C-24.5 22.9 -24.5 22.9 -25 21 C-24.7 20.3 -24.3 19.7 -24 19 C-22.7 19 -21.4 19 -20 19 C-20 18.3 -20 17.7 -20 17 C-16.9 17.3 -15.4 17.6 -13.2 19.8 C-12 22 -12 22 -12 26 C-10.6 25.5 -9.1 24.9 -7.7 24.3 C-6.9 24 -6.1 23.7 -5.3 23.4 C-2.3 21.6 -1.4 20.2 0 17 C0.3 14 0.3 11.2 0.2 8.2 C0.2 7.4 0.2 6.6 0.1 5.8 C0.1 3.9 0.1 1.9 0 0 Z " fill="#877057" transform="translate(498,2794)"/>
</workspace_result>

### Turn 135 (Function)
[tool_response]
Result of search in 'C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\terminals' (total 11 files):
- 787275.txt
- 787274.txt
- 787273.txt
- 978885.txt
- 978884.txt
- 978883.txt
- 978882.txt
- 978881.txt
- 978880.txt
- 978879.txt
- 978878.txt


### Turn 136 (Function)
[tool_response]
{"tool":"AwaitShell","description":"Check or poll a backgrounded shell job. For work that does not have a shell id, you can omit the shell_id arg to sleep for the full `block_until_ms` duration (prefer this over sleeping in the shell, because it renders nicely to the user). At the end of your turn, you will be notified about any unawaited jobs that completed. If you think a job completed (e.g. because you killed it), observe it with AwaitShell to skip the notification, because stale notifications can confuse the user.\n\nPrefer NOT to poll reflexively with AwaitShell. Multitask on independent work while backgrounded jobs run, or finish your turn and rely on the end-of-turn completion notification. Poll with AwaitShell only when one of the following is true:\n- Your very next step is blocked on this specific job's result and you have no other productive work to do, OR\n- The task requires close monitoring (see shell guidance below).\n- Never poll a task whose tool result says it was \"manually backgrounded by the user\".\n- NEVER USE THIS TO POLL OR WAIT VACUOUSLY FOR A SUBAGENT LAUNCHED WITH THE Task TOOL — rely on the end-of-turn completion notification instead (it is delivered as soon as the subagent finishes; guessing a wait time is inefficient).\n- Shell: only poll with AwaitShell when the command requires close monitoring. Close monitoring means a long-running job that can silently hang, degrade, or need a course correction before it completes — e.g. training runs, eval runs, deployments, long builds, datagen pipelines, DB migrations, large data transfers. For fire-and-forget commands (tests, installs, dev servers/watchers, short scripts, etc.) the completion notification is enough — start them, keep working, and only poll with AwaitShell later if you end up blocked on the result.\n- Shell sanity check (regardless of close monitoring): when you spawn a command directly into the background (`block_until_ms: 0`), do a single status check by reading the output file to confirm the command didn't fail to start. This is a one-shot smoke check, not a polling loop.\n- Shell close-monitoring guidance (only applies in the close-monitoring case above):\n  - HARD STOPPING CONSTRAINT: once you've decided to actively poll, don't stop until (a) the job terminates, (b) the command reaches a healthy steady state (only for non-terminating commands, e.g. dev server/watcher), or (c) the command is hung — follow the hang guidance below.\n  - Waiting until a regex matches the output can be useful for e.g. known startup/status/error logs.\n  - Size `block_until_ms` to the command's expected runtime. When waiting further, avoid waiting 1h or more: prefer slices of 60s-59m (keeps prompt cache warm). Size slices based on expected progress; when progress is unclear, exponential backoff is useful.\n  - Output file header has `pid` and `running_for_ms` (updated every 5000ms).\n  - When finished, footer with `exit_code` and `elapsed_ms` appears (regex only matches the body, not header/footer).\n  - If the command is taking longer than expected and appears hung (use judgment based on command type), kill the process if safe to do so using the pid in the header. If possible, fix the hang and proceed.","inputSchema":{"type":"object","properties":{"shell_id":{"type":"string","description":"Optional shell id to poll. If omitted, this tool sleeps for the full block_until_ms duration and then returns. Required when block_until_ms is 0."},"block_until_ms":{"type":"number","maximum":7140000,"description":"Max sleep time to block before returning (in milliseconds). Defaults to 30000ms. Set to 0 only together with shell_id, for a non-blocking status check of that shell. Must not exceed 7140000 (119 minutes)."},"pattern":{"type":"string","description":"Block until the regex matches stdout/stderr stream (or task completes). Matches anywhere in the shell output, not just new output. Will not match terminal file headers or footers, e.g. exit_code. Accepts RE2 regex syntax (no lookahead, lookbehind or backreferences), compiled in multiline mode so ^ and $ match at line boundaries."},"waiting_for_subagent":{"type":"boolean","description":"Set this to true if you are waiting for subagent(s) to complete. Remember you should NOT be doing this and instead end your turn or do parallel work."}}}}

### Turn 137 (Assistant)
[tool_request: Grep]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\terminals
- pattern: 8770|http.server|python|npx serve|live-server
[tool_request: Shell]
- command: netstat -ano | findstr :8770; Get-NetTCPConnection -LocalPort 8770 -ErrorAction SilentlyContinue | Format-Table -AutoSize
- description: Check if anything listens on 8770
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\terminals\787275.txt
- limit: 12
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\terminals\978885.txt
- limit: 12

### Turn 138 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\terminals\787275.txt
  4:command: "$conn = Get-NetTCPConnection -LocalPort 8770 -ErrorAction SilentlyContinue | Select-Object -First 1 -ExpandProperty OwningProcess; if ($conn) { Stop-Process -Id $conn -Force }; Start-Sleep -Milliseconds 400; node _serve-model.js"

C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\terminals\978879.txt
  4:command: "py -3 -m http.server 8765"
  13:+ py -3 -m http.server 8765

C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\terminals\978878.txt
  4:command: "python -m http.server 8765"
</workspace_result>

### Turn 139 (Function)
[tool_response]
Exit code: 1

Command output:

```

```

Command completed in 2233 ms.

Shell state (cwd, env vars) persists for subsequent calls.

### Turn 140 (Function)
[tool_response]
---
pid: 16564
cwd: "C:\\Users\\Arch Valor\\Desktop\\find-brooks-a-new-job"
command: "$conn = Get-NetTCPConnection -LocalPort 8770 -ErrorAction SilentlyContinue | Select-Object -First 1 -ExpandProperty OwningProcess; if ($conn) { Stop-Process -Id $conn -Force }; Start-Sleep -Milliseconds 400; node _serve-model.js"
title: "Restart the preview server without caching"
status: failed   
started_at: 2026-11-20T16:58:41.061Z
running_for_ms: 9706827  
---
    10|listening

---
... 5 lines not shown ...

### Turn 141 (Function)
[tool_response]
---
pid: 19484
cwd: "C:\\Users\\Arch Valor\\Desktop\\find-brooks-a-new-job"
command: "node _serve-model.js"
title: "Serve the 3D ranch model"
status: failed   
started_at: 2026-11-19T20:23:56.334Z
running_for_ms: 17610666 
---
    10|listening

---
... 5 lines not shown ...

### Turn 142 (Assistant)
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\terminals\787275.txt
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\terminals\978885.txt
[tool_request: Glob]
- glob_pattern: **/_serve-model.js
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\terminals\978879.txt
- limit: 20

### Turn 143 (Function)
[tool_response]
---
pid: 16564
cwd: "C:\\Users\\Arch Valor\\Desktop\\find-brooks-a-new-job"
command: "$conn = Get-NetTCPConnection -LocalPort 8770 -ErrorAction SilentlyContinue | Select-Object -First 1 -ExpandProperty OwningProcess; if ($conn) { Stop-Process -Id $conn -Force }; Start-Sleep -Milliseconds 400; node _serve-model.js"
title: "Restart the preview server without caching"
status: failed   
started_at: 2026-11-20T16:58:41.061Z
running_for_ms: 9706827  
---
    10|listening

---
exit_code: 1073807364
elapsed_ms: 9706827
ended_at: 2026-11-20T19:40:27.888Z
---


### Turn 144 (Function)
[tool_response]
---
pid: 19484
cwd: "C:\\Users\\Arch Valor\\Desktop\\find-brooks-a-new-job"
command: "node _serve-model.js"
title: "Serve the 3D ranch model"
status: failed   
started_at: 2026-11-19T20:23:56.334Z
running_for_ms: 17610666 
---
    10|listening

---
exit_code: 1073807364
elapsed_ms: 17610664
ended_at: 2026-11-20T01:17:26.998Z
---


### Turn 145 (Function)
[tool_response]
Result of search in '.': 0 files found


### Turn 146 (Function)
[tool_response]
---
pid: 24616
cwd: "C:\\Users\\Arch Valor\\Desktop\\find-brooks-a-new-job"
command: "py -3 -m http.server 8765"
title: "Serve schematic with py launcher"
status: succeeded
started_at: 2026-11-18T21:41:48.304Z
running_for_ms: 8330     
---
    10|py : The term 'py' is not recognized as the name of a cmdlet, function, script file, or operable program. Check the 
spelling of the name, or if a path was included, verify that the path is correct and try again.
At line:1 char:1
+ py -3 -m http.server 8765
+ ~~
    + CategoryInfo          : ObjectNotFound: (py:String) [], CommandNotFoundException
    + FullyQualifiedErrorId : CommandNotFoundException
 

---
    20|exit_code: 0
... 4 lines not shown ...

### Turn 147 (Assistant)
**Most likely cause:** nothing is listening on port **8770**. The browser reached the machine, then got a TCP reset (`ERR_CONNECTION_REFUSED` / `-102`). That is not a missing HTML file and not a WebGL failure.

`ranch-model.html` is still in the project. The last preview was `node _serve-model.js` on 8770. That process printed `listening`, then exited (`exit_code: 1073807364` — typical Windows kill / closed terminal). Last stop was **20 Nov**. A check just now found **no listener on 8770**. `_serve-model.js` is also gone from the folder, so a restart of the old command would fail even if you tried it.

**Fastest next checks**

1. Confirm the port is empty: `netstat -ano | findstr :8770` (blank = this diagnosis).
2. Start any static server from `C:\Users\Arch Valor\Desktop\find-brooks-a-new-job`, then open `/ranch-model.html` on **that** port. Example: `npx --yes serve -l 8770 .`
3. If the page loads but the model does not, that is a different problem (the `.glb` path or WebGL). Connection refused never gets that far.

Do not keep retrying `127.0.0.1:8770` until a process is bound there. Opening the HTML as `file://` can work for the page itself, but the GLB often still needs HTTP.

### Turn 148 (Human)
<timestamp>Monday, Nov 23, 2026, 8:29 PM (UTC-5)</timestamp>
<user_query>
refresh house and land listings
</user_query>

### Turn 149 (Assistant)
I’ll re-fetch the live watchlist from primary listing pages, then scan for new house and land matches under the same locks.
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- offset: 88
- limit: 25
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\skills-cursor\.kits\cursor-pages\canvas\SKILL.md
- limit: 70
[tool_request: GetDynamicTools]
- namespace: user-slack
- toolName: slack_send_message
[tool_request: GetDynamicTools]
- namespace: cursor
- toolName: WebFetch

### Turn 150 (Function)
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

**House option:** cash **~$300k** (raised 10 Nov from ~$250k) if the lot already has a **site-built** house/cabin **and** city/utility electric on the lot. **RV pedestal is not required.** **No mobile / manufactured homes.** **Basement is a nice-to-have**, not a must. **Vacant land remains a co-equal option.** Combined board: `canvases/house-rv-250k.canvas.tsx`.

   110|**House already on the lot (locked 17 Nov 2026 night):** run **only** this search until Brooks says otherwise. Do not refresh vacant land or the current house board. Same land locks except the three changes below. Watch: `house-on-the-lot-watch.md`. Canvas: `canvases/house-on-the-lot.canvas.tsx`.

- A **site-built house or cabin** must already be on the lot. No mobile, manufactured, or shop-only. Brooks would **live in the house**.
... 97 lines not shown ...

### Turn 151 (Function)
[tool_response]
# Land with power + septic (~$100k)

Chat: land hunt (this thread). Refresh on demand: say **refresh**. Do not quote a prior session’s status without re-fetching primary MLS the same day.

Last live check: **17 Nov 2026, evening ET** (TN then MO nearer-major-city passes). Hunt ceiling **~$300k**. Vacant preferred **~$100k**. RV pedestal not required. Slack test posted to `#propertysearch`.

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
| 1330 River Rd, Clarkson KY (1.33 ac septic-in) | Metro Search 1720108 | Under | Active $40k (16 Nov; bluegrassteam 404) | https://www.remax.com/ky/clarkson/home-details/1330-river-rd-clarkson-ky-42726/6962879031275081773/M00000290/1720108 |
    30|| 0 Wayne 213, Silva MO | MARIS 26061620 | Under | Active $54.9k (clock ~45 min) | https://rivers.realty/mo-real-estate/silva/0-wayne-213-mls-26061620 |
| 8097 W Farm Rd 124, Springfield MO | SOMO 60336536 / 60336537 | Stretch | Active $239k · 13.21 ac · underground electric + city water + septic; MH no value; ~10 min Springfield | https://www.remax-midstates.com/realestate/details/78516189/8097-w-farm-road-124-springfield-mo-65802 |
| 21 Central Ave, Joplin MO | Ozark Gateway 266084 / SOMO 60337126 | Stretch | Active $195k (CB 17 Nov) · 21 ac · electric on site; septic claimed / $15k toward new septic | https://www.coldwellbanker.com/mo/joplin/21-central-ave/lid-P00800000HJVik1hA6n4BiCFDq8L1xDpwj4qNUoD |
| 4109 Black Berry Mnr, De Soto MO | MARIS 26032213 | Under | Active $64.9k · 2.49 ac · Ameren + well + septic; MH on site; STL clock ~45–55 min | https://www.remax.com/mo/de-soto/home-details/4109-black-berry-mnr-de-soto-mo-63020/1080301043962266472/M00000360/26032213 |
| 737 Lee Hollow Rd, Indian Mound TN | RealTracs 3309049 | Under | Active $73k + ROFR (THFRE 10 Nov) | https://www.thfre.com/property/3309049/ |
| 706 Topside Dr, Spencer TN | 243934 / RealTracs 3184193 | Stretch | Active $119k — Slack if below $119k | https://www.soldbyfarley.com/property/243934/ |
| 910 MC 7097, Flippin AR | 1348447 | Stretch | Active $119.9k · 50-amp RV pad + septic | https://www.remax-midstates.com/realestate/details/118083678/910-mc-7097-flippin-ar-72634 |
| 819 Jama Way, Maryville TN | KAARMLS 1333587 | Stretch | Active $154.9k · electric + septic on lot (weather head damaged) | https://www.remax.com/tn/maryville/home-details/819-jama-way-maryville-tn-37803/15510944931356376420/M00000582/1333587 |
| 658 Corvin Rd NE, Cleveland TN | RealTracs 3251299 | Under | Active $88.5k (13 Nov cut) · electric + water meter + 3-bed septic; MH no value | https://www.deselmsrealestate.com/homes/658-Corvin-Road-NE/Cleveland/TN/37323/178209443/ |
| 1200 River Rd, Clarksville TN | RealTracs 3169911 | Stretch | Active $200k · electric + well + septic; 15.7 ac river; unwarranted house | https://www.redfin.com/TN/Clarksville/1200-River-Rd-37040/home/143401610 |
    40|| 1120 Donelson Dr, Eads TN | MAAR 10219551 | Stretch | Active $130k · electric + two septics; 1974 MH no value | https://www.groomeco.com/property/10219551/ |
| 0 Gragg Rd, Millington TN | MAAR 10214787 | Stretch | Active $180k · tank + meters claimed; Austin Peay corner; Gragg Estates CC&Rs until docs | https://www.coldwellbanker.com/tn/millington/0-gragg-rd/lid-P00800000H6U7qzHUBFEzz5LptExdjv1e6ZDYkyq |
| 1020 Rhodes Rd, Bybee TN | KAARMLS 1331237 | Stretch | Active $145k · 50-amp + septic | https://www.compass.com/homedetails/1020-Rhodes-Rd-Bybee-TN-37713/TKGWU_pid/ |
| 186 Crockett Cemetery Rd, Jamestown TN | 245594 | Stretch | Active $179k · 200-amp shop + septic | https://www.soldbyfarley.com/property/245594/ |
| 22 Old Bullen Gap Rd, Blue Ridge GA | 422394 | Stretch | Active $189.9k | https://www.compass.com/homedetails/22-Old-Bullen-Gap-Rd-Blue-Ridge-GA-30513/QVYQT_pid/ |
| 234 Lower Standing Rock Rd, Dover TN | 3521011 | Stretch | Active $235k · dual RV + septic (revived at $300k ceiling) | https://bdgpartners.com/listing/mtrmls/3521011/Dover/234-Lower-Standing-Rock-Rd/ |
| 16471 Hwy 20, Casper WY | 20263876 | Stretch | Active $240k (CB 5 Nov) | https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/ |
| 174 Turkey Town Rd, Hilham TN | KAARMLS 1333829 | — | **Expired 25 Sep 2026** (watch for relist; syndication still stale-Active) | https://www.compass.com/homedetails/174-Turkey-Town-Rd-Hilham-TN-38568/S3V8G_pid/ |
| 108 Alamillo Rd, San Acacia NM | SWMLS 1113491 | Under | Active $80k · 1.4 ac · new 3-bed septic · electricity connected | https://www.nmhousesearch.com/listing/1113491-108-alamillo-road-san-acacia-nm-87831/ |
| 8504 US Hwy 166, Arkansas City KS | SCKMLS 668434 | Under | **Contingent** $50k · 2.62 ac · electric + two septics + RV hookups · flood + industrial. Listing page only — never the 67005 index | https://usdaproperties.com/property/ks/67005/8973832683/ |
    50|| 8804 Becker Rd, Springwater NY | NYSAMLS S1689467 | Under | Active $56.9k · 1.4 ac · 100-amp + 30-amp RV · **septic holding tank** | https://canaanrealtyny.com/ny/springwater/8804-becker-road/ |

## New-listing scan queries

- vacant land septic installed electric meter acreage under $100000 Active no HOA (rotate all US regions except AK/TX)
- vacant land septic installed electric acres under $300000 Active no HOA Pacific Northwest Mountain West Midwest Northeast Southeast
- site built cabin house 2 acres septic electric Active under $300000 no manufactured no HOA (rotate all US regions except AK/TX)
- bank owned OR REO OR HUD land OR house septic electric acres Active under $300000 no HOA (nationwide minus AK/TX)
- HUD HomeStore public (no login): `https://www.hudhomestore.gov/searchresult?citystate=STATE` then open `propertydetails?caseNumber=` for lot sq ft and HOA. Login is only for Save Search / alerts / bid. 10 Nov Chrome: TN 14 SFH, sample Bartlett 0.29 ac + HOA — fail. MO 30 SFH, cheapest $18k St. Louis city — fail acreage. HUD More Filters: SFH / condo / manufactured only; **no vacant land, no min acres, no septic**.

    60|Skip: perc-only, electric-at-the-road-only, HOA/POA lake lots, 1.00 acre, Sold/Pending/Expired, Alaska, **all Texas**. Do **not** skip Contingent. Do **not** skip a region because it is outside TN/AR/MO/KY.

## Do not revive

**TBD N Hwy 80 St. David AZ** (no HOA claimed; MLS CC&R/deed-restriction fields yes — out until docs prove RV+STR); **3224 S Amethyst Rd Golden Valley AZ** (CB Sold 6 Nov 2026); **16876 Southview Trl Stone Lake WI** (Edina Off Market); **767 Wichser Rd Gruetli-Laager TN** (bank-owned, Pending, septic unverified); **3170 Richland Harbor Rd Waverly TN** (MLS 3610874 Sold ~30 Oct 2026 $107.9k); **1431 Persimmon Pond Rd Pocahontas AR** (CARMLS 26032438 Sold 28 Oct 2026); Keshena WI Legend Lake (POA); Neshkoro WI Sold; Glidden WI Closed; Clifton Morrison Creek Pending; Grover NC Cleveland County RV ban; Westfield NC 1.00 acre; LandHabit Pottawatomie Sold; Lakeland GA (utilities not in); Meadview AZ (confirm utilities before reopening); Jefferson SD Sold; Riverton WY 8 Mile Rd Sold; **all Texas** (incl. Thornton TX); **all Alaska**; 5924 Adako Rd Lenoir NC (RA-20 10-acre RV rule); 1126 Rector Corner Marshall NC Sold; 7 Asher Dr Hardy AR Closed; 11150 NW 78th Chiefland FL Sold; **1034 Gadsden Way Spencer TN** (sewer/septic none); Gepp AR Serenity Ct Pending; Kyles Ford TN (power at road, septic needed); **1330 River Rd Clarkson KY MLS 1720104** (adjacent 2.24 ac, electric at road, no septic); 5 Peachers Ln Indian Mound (perc/permit, power at road); 195 Crisp Ln Decatur TN (no campers).

## House + RV option (~$300k ceiling, raised 10 Nov 2026)

**Second viable shape**, same lot locks, plus a **site-built house/cabin**. Cash **~$300k**. RV hookups are a plus, not a must. **Mobile / manufactured homes are out.** **Basement is a nice-to-have**, not a must. Vacant land is not dropped for lacking a house — preferred ~$100k; stretch vacant under ~$300k still counts.

    70|| Address | MLS | Status this check | Primary URL |
| --- | --- | --- | --- |
| 660 Barber Rd, Sims AR | CARMLS 26035658 | Active $79k · 2022 tiny home (not MH) + RV hookup, amp TBD | https://searcy.remaxarkansas.com/realestate/details/133959721/660-barber-road-sims-ar-71969 |
| 1640 County Road 203, Alton MO | SMRMLS 60325363 | **Pending 16 Nov** · CB $89.5k foreclosure ranch — *out* | https://www.coldwellbanker.com/mo/alton/1640-county-road-203/lid-P00800000HByR4QfFsuAY3EYPlw6f8hVr2bnrrmq |
| 16471 Hwy 20, Casper WY | 20263876 | Active $240k · 1-bed + multi-RV (CB 5 Nov) | https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/ |
| 8907 Hwy 218 Byp, Paris TN | 136895 | Active $209.9k · shop + 50-amp RV + septic tank (not a house) | https://www.thfre.com/property/136895/ |
| 592 Morgan Co Hwy, Harriman TN | 1353824 | **Pending 3 Nov** $160k · shop-bath + dual 50-amp | https://www.innovatelistings.com/property/tnknox-20260824190342080801000000/ |
| 519 Carmichael Rd, Valley Head AL | 21927111 | **Contingent 1 Oct — keep in results** · house + full RV | https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989 |

## Slack
    80|
SaylorFamily `#propertysearch` (`C0CJ447LJG6`). Locked 16 Nov 2026. Post finds (and no-new-match lines) here, not `#b2houselistings`. First snapshot: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848118356639
Live-pull test 16 Nov: https://saylorfamily-group.slack.com/archives/C0CJ447LJG6/p1794848380530519

## Price alerts (Slack `#propertysearch`)

- **706 Topside Dr, Spencer TN 38585** — ping if asking price falls **below $119,000**. Baseline locked **8 Oct 2026**. MLS 243934 / RealTracs 3184193. Also ping Pending, Contingent, Sold, or Expired. Do not ping if it stays Active at $119k. **16 Nov midday: still Active $119k — no ping.**

## After each refresh

    90|Update this file’s **Last live check**, `intake.md`, `conversation.md`, `canvases/land-utilities-100k.canvas.tsx`, and `canvases/house-rv-250k.canvas.tsx`.

**Dropped this pull must have listing links.** Every Place cell is a clickable primary MLS/broker URL, not plain text. Grouped regions get a representative listing link. Do this on every **refresh**, including new drops that pull.


### Turn 152 (Function)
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
... 44 lines not shown ...

### Turn 153 (Function)
[tool_response]
{"tool":"slack_send_message","description":"Sends a message to a Slack channel or user. To DM a user, use their user_id as channel_id. If the user wants to send a message to themselves, the current logged in user's user_id is U0CHPU7KQ87. Return the message link to the user. Message uses standard markdown (**bold**, _italic_, `code`, ~~strikethrough~~, >blockquotes, lists, links, code blocks, tables, headers). Limited to 5000 chars per text element. Tables use standard Markdown syntax with `|` as column delimiters. Do NOT escape the structural `|` characters that form the table borders and column separators. Only escape `|` as `\\|` when a literal pipe character appears inside a cell value. Code blocks can include a language specifier (e.g. ```python, ```js, ```bash) for syntax highlighting and copy functionality. Do not include sensitive info in link query params. Cannot post to externally shared (Slack Connect) channels. Thread replies: set thread_ts to parent message timestamp, reply_broadcast=true to also post to channel. Link previews: when your message contains links from apps installed in the workspace (e.g. GitHub, Jira, Figma), set unfurl_app_links=true to enable rich link previews for those URLs. Use slack_search_channels to find channel IDs, slack_search_users to find user IDs. If user has not reviewed the message, use slack_send_message_draft instead.","inputSchema":{"type":"object","properties":{"channel_id":{"type":"string","description":"Search all channels"},"message":{"type":"string","description":"Add a message"},"thread_ts":{"type":"string","description":"Provide another message's ts value to make this message a reply"},"reply_broadcast":{"type":"boolean","description":"Also send to conversation"},"draft_id":{"type":"string","description":"ID of the draft to delete after sending"},"unfurl_app_links":{"type":"boolean","description":"Set to true to enable link previews from installed apps (e.g. GitHub, Jira) in the message"}},"required":["channel_id","message"]}}

### Turn 154 (Function)
[tool_response]
{"tool":"WebFetch","description":"Fetch content from a specified URL and return its contents in a readable markdown format. Use this tool when you need to retrieve and analyze web content.","inputSchema":{"type":"object","properties":{"url":{"type":"string","description":"The URL to fetch. The content will be converted to a readable markdown format."},"requestSmartModeApproval":{"type":"boolean","description":"Set to true when immediately retrying the exact same fetch after Auto-review blocks it and you decide the user should approve it through the native approval card."},"smartModeBlockReason":{"type":"string","description":"Provide the exact block reason returned by Auto-review in the prior rejection. Required when requestSmartModeApproval is true so the approval card shows the original classifier reason without re-running the classifier."}},"required":["url"]}}

### Turn 155 (Assistant)
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\house-on-the-lot-watch.md
[tool_request: Read]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- offset: 108
- limit: 40

### Turn 156 (Function)
[tool_response]
# House already on the lot

Chat: land hunt, this thread. Say **refresh** to re-hit this board only. Do not refresh vacant land or the older house+RV board unless Brooks asks. Re-fetch primary pages the same day before recommending.

Last live check: **17 Nov 2026, 11:20 PM ET**. Clock tightened the same night. Not posted to Slack.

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
| 10801 SW Bluff Rd, St. Joseph MO | Heartland 2643782 | Active **$189,900** · Showcase updated 17 Nov 2026, 10:04 PM | 1912 farmhouse · 817 sq ft · **unfinished basement** · 2.45 ac · septic · heat pump · no HOA on the MLS fields. Just south of St. Joseph on US-59. That metro is about 120,000. Kansas City is past 30 minutes. RV zoning not on the page. Open house Sat 21 Nov, 11–1. | https://showcase.realestatedigital.com/property-details/10801-sw-bluff-rd-saint-joseph-mo-64504-290000542375?l=439802598 |

## Dropped this pull

    30|First-board houses, now off because the town is not a 100,000-person metro inside 30 minutes:

| Address | Why | Primary URL |
| --- | --- | --- |
| 4420 Co Rd 36, Winfield AL | Partial basement, but Winfield is not a 100,000-person metro. Birmingham is past 30 minutes. | https://www.jasonwill.com/homes/4420-Co-Rd-36/Winfield/AL/35594/171849163/ |
| 519 Carmichael Rd, Valley Head AL | Fort Payne is too small. Chattanooga is past 30 minutes. | https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989 |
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

## This pass
    60|
The new clock emptied the first board. Inside a 100,000-person metro, most basement houses that opened were under 1 acre. St. Joseph is the page that cleared acres, septic, power, no HOA, and a basement.


### Turn 157 (Function)
[tool_response]
... 107 lines not shown ...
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
   140|- Brick exterior wanted, not required
- At least **1.5 baths**

Locked in round 1 (18 Nov 2026):

- **$250,000 is house construction only.** Land, well, septic, and driveway are separate money.
- Household is **Brooks and spouse**. No full-time third resident.
- Bedrooms: **master + 1 spare** only.
... 62 lines not shown ...

### Turn 158 (Assistant)
Watchlist first, then a same-day new-listing scan. House-on-the-lot gets a refresh too because you asked for both.
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.coldwellbanker.com/mo/gainesville/291-county-road-804/lid-P00800000HAZ8V6q7QHF8KqL0t3iEU4nT3BZdC5p"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.remax.com/ky/clarkson/home-details/1330-river-rd-clarkson-ky-42726/6962879031275081773/M00000290/1720108"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://rivers.realty/mo-real-estate/silva/0-wayne-213-mls-26061620"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.soldbyfarley.com/property/243934/"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.thfre.com/property/3309049/"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.remax.com/tn/maryville/home-details/819-jama-way-maryville-tn-37803/15510944931356376420/M00000582/1333587"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://showcase.realestatedigital.com/property-details/10801-sw-bluff-rd-saint-joseph-mo-64504-290000542375?l=439802598"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://searcy.remaxarkansas.com/realestate/details/133959721/660-barber-road-sims-ar-71969"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://usdaproperties.com/property/ks/67005/8973832683/"}
- namespace: cursor
- toolName: WebFetch

### Turn 159 (Function)
[tool_response]
# Content from https://www.coldwellbanker.com/mo/gainesville/291-county-road-804/lid-P00800000HAZ8V6q7QHF8KqL0t3iEU4nT3BZdC5p

Page image: https://images-listings.coldwellbanker.com/MO_GSBOR/60/32/28/73/_P/60322873_P00.jpg?width=1000

291 County Road 804, Gainesville, MO 65655 - MLS# 60322873 - Coldwell Banker

 Local Realty Service Provided By: Coldwell Banker Show-Me Properties

See 12 photos

291 County Road 804, 

Gainesville, MO 65655

# $40,000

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

November 23, 2026, 04:00 PM

MLS#

60322873

Source:

MO GSBOR

# About This Land

291 County Road 804

**Ozarks Getaway with Pond and Utilities in Place**Located approximately 5 minutes from Gainesville, Missouri, this 3.33-acre property features a private pond, established utilities, and a cleared pad suitable for an RV, camper, or mobile home. With a combination of wooded and open ground, this unrestricted acreage offers opportunities for a recreational retreat, future homesite, or full-time country living in the Missouri Ozarks.The property is primarily wooded, providing privacy, natural shade, and a peaceful rural setting. Open areas offer usable space for gardening, outdoor activities, or future improvements. A pond adds to the property's recreational appeal and provides a scenic feature surrounded by mature trees.A level, cleared pad is already in place, offering a convenient location for an RV, camper, or mobile home. Existing utilities include electricity, a septic system, and a private well installed less than two years ago. These improvements provide infrastructure for buyers interested in establishing a weekend getaway or permanent residence.With no reported property restrictions, buyers have flexibility to explore additional uses, subject to applicable regulations and permit requirements.Located just minutes from Gainesville in Ozark County, Missouri, the property offers convenient access to shopping, schools, and local services. Bull Shoals Lake is less than 20 minutes away, providing opportunities for boating, fishing, and other water recreation.Whether you're searching for Missouri Ozarks acreage with utilities, an RV-ready property, or a future homesite near Bull Shoals Lake, this 3.33-acre tract offers a pond, wooded privacy, established electric, septic, and well service, and convenient access to town.

# Land Facts

Description/Design:

Land

Lot Size (Acres)

3.33

MLS #:

Last Updated:

November 23, 2026, 04:00 PM

Added:

6 month(s) ago

# Finances & Disclosures

Finances

Price:

$40,000

### Turn 160 (Function)
[tool_response]
# Content from https://www.remax.com/ky/clarkson/home-details/1330-river-rd-clarkson-ky-42726/6962879031275081773/M00000290/1720108

Page image: https://photos.prod.cirrussystem.net/949/52bd8dbb16dedaa3754032380f236ded/2344490348.jpeg?d=600x400

# 42726 Homes For Sale & Real Estate

see previous thumbnail image see next thumbnail image

New Listing

Virtual Tour

$49,900

### LOT 8-25 SECLUDED ACRES LN LEITCHFIELD, KY 42754

N/A

N/A

0.64 SQ FT

Listing Broker: Red Edge Realty

MLS® #: 1735004

$225,000

### 9 MEADOWVIEW ESTATES RD CLARKSON, KY 42726

3

2

1,512 SQ FT

Listing Broker: Schuler Bauer Real Estate Services Era Powered- Elizabethtown

MLS® #: HK2604721

$26,900

### 0-8 RANCHERO RD CLARKSON, KY 42726

2.43 SQ FT

Listing Broker: Greater Nolin Lake Realty Group

$25,700

### 0-11 RANCHERO RD CLARKSON, KY 42726

N/A

N/A

2.06 SQ FT

Listing Broker: Greater Nolin Lake Realty Group

$25,700

### 0-15 RANCHERO RD CLARKSON, KY 42726

N/A

N/A

2.05 SQ FT

Listing Broker: Greater Nolin Lake Realty Group

$29,900

### 0-17 RANCHERO RD CLARKSON, KY 42726

N/A

3.1 SQ FT

Listing Broker: Greater Nolin Lake Realty Group

$23,500

### 0-1 RANCHERO RD CLARKSON, KY 42726

0.92 SQ FT

Listing Broker: Greater Nolin Lake Realty Group

$23,500

### 0-7 RANCHERO RD CLARKSON, KY 42726

Listing Broker: Greater Nolin Lake Realty Group

$25,700

### 0-13 RANCHERO RD CLARKSON, KY 42726

2.04 SQ FT

Listing Broker: Greater Nolin Lake Realty Group

$32,900

### 0-16 RANCHERO RD CLARKSON, KY 42726

3.42 SQ FT

Listing Broker: Greater Nolin Lake Realty Group

$17,900

### 0-19 RANCHERO RD CLARKSON, KY 42726

1.14 SQ FT

Listing Broker: Greater Nolin Lake Realty Group

$20,900

### 0-5 RANCHERO RD CLARKSON, KY 42726

Listing Broker: Greater Nolin Lake Realty Group

$17,900

### 0-6 RANCHERO RD CLARKSON, KY 42726

N/A

N/A

1.09 SQ FT

Listing Broker: Greater Nolin Lake Realty Group

$26,900

### 0-12 RANCHERO RD CLARKSON, KY 42726

N/A

N/A

2.13 SQ FT

Listing Broker: Greater Nolin Lake Realty Group

$25,700

### 0-14 RANCHERO RD CLARKSON, KY 42726

2.04 SQ FT

Listing Broker: Greater Nolin Lake Realty Group

$23,500

### 0-18 RANCHERO RD CLARKSON, KY 42726

1.6 SQ FT

Listing Broker: Greater Nolin Lake Realty Group

$23,500

### 0-2 RANCHERO RD CLARKSON, KY 42726

0.98 SQ FT

Listing Broker: Greater Nolin Lake Realty Group

$25,000

### 515 TED LOGSDON ROAD CLARKSON, KY 42726

2.87 SQ FT

Listing Broker: Remax Executive Group Inc

$23,500

### 0-4 RANCHERO RD CLARKSON, KY 42726

1.74 SQ FT

Listing Broker: Greater Nolin Lake Realty Group

$199,000

### 590 RIDGECREST DR CLARKSON, KY 42726

3

2

960 SQ FT

Listing Broker: Greater Nolin Lake Realty Group

$30,000

### 169 CHETT LN CLARKSON, KY 42726

0.53 SQ FT

Listing Broker: Welcome Home Realty Group

$249,900

### 503 STASEL ST CLARKSON, KY 42726

6

2

1,818 SQ FT

Listing Broker: Nexthome Wilson Real Estate Services

see previous thumbnail image see next thumbnail image

$250,000

### 228 VIVIENNE TRACE CLARKSON, KY 42726

N/A

N/A

1.37 SQ FT

Listing Broker: Homepage Realty

Pending

$279,000

### 3965 BROAD FORD RD CLARKSON, KY 42726

3

3

1,408 SQ FT

Listing Broker: Coldwell Banker Legacy Group

Updated 3:54pm UTC- 8/27/2026

Updated 4:00pm UTC- 8/27/2026

### Turn 161 (Function)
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

MLS 26061620 Status Active DOM 61 days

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

 Ellie Reed 

Direct: 314-200-5386 (3142005386)

Office

2605 Bellevue Avenue Maplewood, MO 63143 

314-200-5386 (3142005386)

Listed by Poplar Bluff Realty Inc, Libby Clark

Listing Last updated 11/23/2026 7:17 PM CST. Some properties which appear for sale on this web site may subsequently have sold or may no longer be available. Walk Score map and data provided by Walk Score. Google map provided by Google. Bing map provided by Microsoft Corporation.

#### Address

2605 Bellevue Avenue, Maplewood, MO 63143

#### Phone

Office: 314-200-5386

info@rivers.realty

### Turn 162 (Function)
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

### Turn 163 (Function)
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

119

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

### Turn 164 (Function)
[tool_response]
# Content from https://www.remax.com/tn/maryville/home-details/819-jama-way-maryville-tn-37803/15510944931356376420/M00000582/1333587

Page image: https://photos.prod.cirrussystem.net/773/9ddc90ab30062acbdceb6b453a217965/1373195463.jpeg?d=600x400

819 Jama Way, Maryville, TN 37803 For Sale | REMAX

$154,900

# 819 Jama Way, Maryville, TN 37803

5.00 acres

 zone

Status: Active

Listing Broker: Selling Tennessee Real Estate

## Property description for 819 Jama Way, Maryville, TN 37803

OWNER/AGENT Private 5-Acre Retreat with pond and Just Minutes from Downtown Maryville. BUILD, bring your TINY HOME, CAMPER or MANUFACYTURED HOME and discover the rare freedom of 5 UNRESTRICTED ACRES tucked away in a peaceful, ultra-private setting yet only 10 minutes from desirable downtown Maryville and 15 minutes from the airport. This property perfectly blends SECLUSION with CONVENIENCE. TWO serene PONDS anchor the land, creating a TRANQUIL backdrop ideal for a personal retreat, homestead, or income-producing setup. With driveway, existing septic, utility water, and electricity on site, the heavy lifting is done. All you need to bring is your vision! (See VIRTUALLY STAGED PHOTOS to help you see what COULD BE!!!) *****Keep in mind that this is STRICTLY VACANT LAND being sold and the virtually placed Cabins are to help with your vision!!!***** There is a great VIEW from the top of the RIDGE should you decide to go up high and build on the top! Or just place a swing up there Property being sold AS-IS. One HOME SITE is ready to build (previously had a manufactured home on this site), while a second site features a concrete pad and a nice place to build a TINY HOME into the bank offering a great VIEW of the second POND or flexibility for a guest home, CAMPER, MOBILE HOME, or a PRIVATE GET-AWAY with proper county approvals. Whether you're dreaming of a minimalist lifestyle, multi-home setup, or PEACEFUL escape from the city, this LAND welcomes it all with NO RESTRICTIONS, NO HOA, NO LIMITS (except County Zoning of course). The PONDS are EXCELLENT for attracting in local WILDLIFE. Enjoy the true NATURE of the GREAT SMOKY MOUNTAINS from the COMFORT of your own HOME. If you dream of a PEACEFUL ESCAPE that provides 100% PRIVACY and NOT remote from civilization, this could be your dream come true! This acreage is part of an 11 tract subdivision and sits to the rear being a quarter mile off the paved road!!!! ONLY 7 lots have homes on them (at last count) so it is a QUIET environment. The private road giving access is gravel and it is up to the property owners to work out maintenance of the road, There is NO recorded maintenance agreement that we are aware of. There is a leak somewhere in the water line but not sure where exactly it is. Property is sold as is. The restrictions have expired and no property owners in the subdivision attempted to renew at expiration. The weather head on the existing service pole is/was damaged by a fallen tree. The city water is turned off at the meter. The line has a leak that needs to be located and repaired. The septic tank has to pumped in order to be inspected by the local inspector. The seller left it full to show that the tank has no leaks. Buyer must hire a septic pumping service, next request the inspection in order to obtain any building permits. However if the buyer wishes to place a camper they only need to hook up. Property being sold as is.

### QUICK OVERVIEW

- 248 days on website
- 5 acres lot

### HOA FEATURES

Association Fee

0

### BUILDING AND CONSTRUCTION

Property Sub Type

Land

Property Type

Land

### EXTERIOR AND LOT

Lot Features

- Rolling Slope
- Private
- Wooded
- Level
- Steep Slope

Lot Size Acres

5

Lot Size Square Feet

217758

Lot Size Units

Acres

Parking Features

- Driveway
- Rv Access/parking

Waterfront Features

Pond

### AREA AND SCHOOLS

City

Maryville

County Or Parish

Blount County - 28

Subdivision Name

Woodridge

### FINANCIAL INFO

Tax Annual Amount

$221

Price per square foot and days on website are not provided values and are calculated by REMAX.

Listing Agent Regina Garner

Listing Office Selling Tennessee Real Estate, 8656801634

Updated Thursday, August 27, 2026 at 3:54:47 PM

Natural hazards vary by location and can change over time. The following provides a summary of potential impacts to this area, ZIP Code 37803, over the next 30 years.

Flood - Medium Risk - About 13% of buildings in this area have flood risk over the next 30 years.

Fire - Lower Risk - About 8 days in 2050 will have significant risk for fire spread, compared to 4 around 1990. Over 90% of buildings in this area have significant chance of wildfire.

Heat - Higher Risk - Around 1990, about 7 days per year reached above 93°F in this area. In 2050, about 47 days per year are projected to reach above 93°F.

Precipitation - Higher Risk - Around 1990, total annual rainfall was about 51", and about 39% of rain fell in downpours with over 1.0" in 2 days in this area. The projection for 2050 is about 55" of rain per year, with about 44% during these downpours.

Drought - Lower Risk - The percentage of available water supply used by humans determines water stress. In this area, the water stress around 2015 was about 1.0%. The projected water stress in 2050 is about 0.9%.

### PROPERTY HISTORY FOR 819 JAMA WAY

date source details price 03/23/2011 Public Record Sold $65,000 03/23/2011 Public Record Sold $65,000

## Comparable listings to 819 Jama Way, Maryville, TN 37803

Listing Broker: Mountain Home Realty

$169,900

### 4166 CHILHOWEE TRL MARYVILLE, TN 37803

N/A

0

10.18 SQ FT

Listing Broker: Town & Country - Realtors of East Tn, Inc.

Updated

$129,900

### POPLAR GROVE RD MARYVILLE, TN 37804

N/A

0

0 SQ FT

Listing Broker: Realty Executives Associates

MLS® #: 1340351

$150,000

### 5696 ABRAMS VIEW WAY TALLASSEE, TN 37878

N/A

0

2.03 SQ FT

Listing Broker: Realty Executives Associates

MLS® #: 1221005

$150,000

### 7018 E LAMAR ALEXANDER PKWY TOWNSEND, TN 37882

0.49 SQ FT

Listing Broker: Blevins Grp, Realty Executives

MLS® #: 1322765

$130,000

### 1008 BLAIR LOOP WALLAND, TN 37886

2.13 SQ FT

Listing Broker: The Real Estate Firm, Inc.

MLS® #: 1332181

$135,000

### DEEP SPRING LN SEVIERVILLE, TN 37862

5.43 SQ FT

Listing Broker: Keller Williams

MLS® #: 1324219

$129,000

### 110 7TH ST MARYVILLE, TN 37804

10.06 SQ FT

Listing Broker: Century 21 Legacy

MLS® #: 1326699

$125,000

### 4705 EMERT WILLIAMS RD MARYVILLE, TN 37803

5.47 SQ FT

Listing Broker: Realty Executives Associates

MLS® #: 1331899

$135,000

### 94 STATE HIGHWAY 73 TOWNSEND, TN 37882

0.04 SQ FT

Listing Broker: Realty Executives Associates

MLS® #: 1335861

$170,000

### 3406 LANYARD LN LOUISVILLE, TN 37777

Listing Broker: Exp Realty, Llc

MLS® #: 1341956

$139,900

### LOT 21&22 WALDEN COVE WAY SEVIERVILLE, TN 37862

3.12 SQ FT

MLS® #: 1338243

$133,000

### LOT75 803 SOPHIE DRIVE GREENBACK, TN 37742

2.21 SQ FT

Listing Broker: Realty Executives Associates

MLS® #: 1233520

$130,000

### LOT90 1122 SOPHIE DRIVE GREENBACK, TN 37742

0.83 SQ FT

Listing Broker: Realty Executives Associates

MLS® #: 1253528

$149,900

### 4801 MINT RD MARYVILLE, TN 37803

1.1 SQ FT

Listing Broker: Realty Executives Associates

2 SQ FT

Listing Broker: Epique Realty

$149,900

### 8450 STATE HIGHWAY 73 TOWNSEND, TN 37882

0.01 SQ FT

Listing Broker: Southern Homes & Farms, Llc

$169,000

### 6637 AVENS LANE TALLASSEE, TN 37878

N/A

N/A

5.66 SQ FT

Listing Broker: Realty Executives Associates

$175,000

### 2861 INDIGO LN SEVIERVILLE, TN 37862

N/A

0

0.77 SQ FT

Listing Broker: Remax First

About the Zip Code 37803 Neighborhood

People who prefer a slower-paced environment will enjoy Zip Code 37803. Zip Code 37803 is especially quiet overall, as there isn't a lot of street noise or city clamor.

Quiet

Virtually no sources of noise nearby

Car friendly

Exceptional access to freeways and/or major arteries, with almost no chance of parking problems

Groceries

Few or no groceries within a short drive

Restaurants

Some restaurants within a short drive

Pedestrian friendly

Very few or no pedestrian-oriented shops within walking distance. Meeting daily needs on foot is almost never practical or pleasant

Quiet

Virtually no sources of noise nearby

Car friendly

Exceptional access to freeways and/or major arteries, with almost no chance of parking problems

Groceries

Few or no groceries within a short drive

Restaurants

Some restaurants within a short drive

Pedestrian friendly

Very few or no pedestrian-oriented shops within walking distance. Meeting daily needs on foot is almost never practical or pleasant

### Turn 165 (Function)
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

### Turn 166 (Function)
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

### Turn 167 (Function)
[tool_response]
# Content from https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989

Page image: https://content.mediastg.net/dyna_images/mls/10334/50059.jpgx?h=1000&d=2026-11-20T10:51:06.8500000

# 519 CARMICHAEL ROAD VALLEY HEAD, AL 35989

Single Family · 2 Beds · 1 Full Bath · 1,169 Sq. ft. | 2.00 Acres

$200,000 Sold 

Sold on 11/20/2026

## 519 CARMICHAEL ROAD Overview

Visits:
: 163

Peaceful 2-Acre Property with RV Hookup, Workshop & Updated Home! This home offers 2 bedrooms plus a flexible bonus room usable as a third bedroom, office, or living space, along with 1 full bathroom. Thoughtfully updated with a new roof, HVAC, 30x30 carport, full 2 acres fenced and gated, 10x20 outbuilding and much more! The carport with an attached building great for hobbies, equipment, or workshop use. This property also offers a full RV hookup with septic, water, electric, and separate internet service—perfect for RV living, guests, or income potential. Plenty of room for animals, gardening, homesteading, or simply enjoying peaceful country living. Come camp in nature every day!

## 519 CARMICHAEL ROAD Facts & Features

- Type Single Family
- Sq. ft. 1,169
- Price/Sq.ft.$171
- Lot 2.00 Acres

## Details

### General

#### Association/HOA

- Association: false

#### School Information

- Elementary School: VALLEY HEAD ELEMENTARY
- Middle Or Junior School: VALLEY HEAD
- High School: VALLEY HEAD HIGH

#### Listing Information

- Concessions: Unknown
- Concessions Amount: 7000

#### Building Information

- Year Built: 1940

#### Location/Region

- County Or Parish: DEKALB
- MLS Area Minor: VALLEY HEAD
- Subdivision Name: METES AND BOUNDS

#### Community/Development

- Community Features: Gated

#### General Information

- Listing Terms: Cash,Conventional,FHA,VA Loan
- Parcel Number: 10-04-19-0-001-037.000
- Property Sub Type: Single Family Residence
- Property Type: Residential

### Interior

#### Beds/Baths

- Bathrooms Full: 1
- Bathrooms Total: 1
- Bedrooms Total: 2

#### General Information

- Appliances: Dishwasher,Dryer,Electric Water Heater,Microwave,Oven,Refrigerator,Washer
- Cooling: Central Air
- Foundation Details: See Remarks
- Heating: Central
- Living Area: 1169.00
- Living Area Source: Realtor Measured
- Main Level Bedrooms: 2
- Rooms Total: 8

### Exterior

#### Parking Information

- Parking Features: Carport,Detached Carport,Driveway,Gravel

#### Lot Information

- Lot Features: Cleared
- Lot Size Acres: 2.0
- Road Surface Type: Gravel

#### Waterfront/View

- Waterfront: false

#### Building Exterior/Construction

- Architectural Style: Ranch
- Construction Materials: Vinyl Siding
- Patio And Porch Features: Covered,Porch

#### General Information

- Fencing: Other
- Other Structures: Outbuilding
- Pool Private: false
- Sewer: Septic Tank

## 519 CARMICHAEL ROAD Neighborhood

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

## 519 CARMICHAEL ROAD Market Data

### Based on the last 30 days in this zip code

$364,633 Average List Price

$158 Average Price per Square Foot

4 Properties Sold

116 Average Days on Market

21 Properties for Sale

Calculations provided by Reliance Network

## 519 CARMICHAEL ROAD History

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 11/20/2026 Source: Valley MLS | Status Change | Sold | |
| 11/12/2026 Source: Valley MLS | Added to Database | August 21, 2026 | |
| 11/12/2026 Source: Valley MLS | Price Reduction | $215,000 -4.4% | |
| 11/12/2026 Source: Valley MLS | Price Reduction | $195,000 -9.3% | |
| 11/12/2026 Source: Valley MLS | Added to Database | February 02, 2025 | |
| 11/12/2026 Source: Valley MLS | Status Change | Pending | |
| 11/12/2026 Source: Valley MLS | Status Change | Contingent | |
| 11/12/2026 Source: Valley MLS | Status Change | Sold | |
| 11/12/2026 Source: Valley MLS | Status Change | Contingent | |

### Turn 168 (Function)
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

### Turn 169 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.deselmsrealestate.com/homes/658-Corvin-Road-NE/Cleveland/TN/37323/178209443/"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.remax-midstates.com/realestate/details/118083678/910-mc-7097-flippin-ar-72634"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.soldbyfarley.com/property/245594/"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.nmhousesearch.com/listing/1113491-108-alamillo-road-san-acacia-nm-87831/"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://canaanrealtyny.com/ny/springwater/8804-becker-road/"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.coldwellbanker.com/mo/joplin/21-central-ave/lid-P00800000HJVik1hA6n4BiCFDq8L1xDpwj4qNUoD"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.remax-midstates.com/realestate/details/78516189/8097-w-farm-road-124-springfield-mo-65802"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.thfre.com/property/136895/"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find a listing-page URL and 23 Nov status for Clarkson KY MLS 1720108.","search_term":"1330 River Rd Clarkson KY 1720108 Active 2026"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Scan new vacant lots with septic and electric under $100k nationwide except AK/TX.","search_term":"vacant land septic installed electric acreage under $100000 Active no HOA November 2026"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Scan new site-built houses on 1+ acre with septic under $300k near a 100k metro.","search_term":"site built house 2 acres septic no HOA under $300000 Active 2026 St Joseph Springfield Knoxville"}
- namespace: cursor
- toolName: WebSearch

### Turn 170 (Function)
[tool_response]
Error fetching URL https://www.deselmsrealestate.com/homes/658-Corvin-Road-NE/Cleveland/TN/37323/178209443/: Error fetching URL, status code: 500 Internal Server Error

### Turn 171 (Function)
[tool_response]
Error fetching URL https://www.remax-midstates.com/realestate/details/118083678/910-mc-7097-flippin-ar-72634: Error fetching URL, status code: 404 Not Found

### Turn 172 (Function)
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

### Turn 173 (Function)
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
| Days on Market | 19 |
| RE / Bank Owned | No |

## Listing Details

| Office | EXP Realty LLC |
| --- | --- |

 Associate Broker / Realtor® 

 Office: (505)883-9400 (+(505)883-9400) Cell: (505)717-6939 

Direct: 505-207-7626 Office: 505-883-9400

### Turn 174 (Function)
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

### Turn 175 (Function)
[tool_response]
# Content from https://www.coldwellbanker.com/mo/joplin/21-central-ave/lid-P00800000HJVik1hA6n4BiCFDq8L1xDpwj4qNUoD

Page image: https://images-listings.coldwellbanker.com/MO_GSBOR/60/33/71/26/_P/60337126_P00.jpg?width=1000

21 M/L Central Avenue, Joplin, MO 64801 - MLS# 60337126 - Coldwell Banker

 Local Realty Service Provided By: Coldwell Banker Harris McHaney & Faucette

See 7 photos

21 M/L Central Avenue, 

Joplin, MO 64801

# $195,000

Bed

Bath

Sq Ft

# 21.00

Acres (Lot)

# Land

Active

Listed by

Haven House

Venture Group Real Estate Team

Venture Group Real Estate

417-621-1883

Last updated:

November 23, 2026, 04:00 PM

MLS#

60337126

Source:

MO GSBOR

# About This Land

21 M/L Central Avenue

Offering 15,000 towards any connection fees, closing costs, new septic etcA rare opportunity to own 21+/- acres while remaining conveniently positioned near Joplin, Webb City, and Carl Junction! This fully fenced property offers a unique combination of open space, privacy, and accessibility to surrounding communities, shopping, dining, employment centers, and everyday amenities. Electric and septic are already on site, providing valuable existing infrastructure for future plans. The acreage offers flexibility for a potential homesite, recreational use, or simply enjoying additional space. Wild turkey and deer are frequently seen throughout the property, adding to its natural Southwest Missouri setting. Whether you're looking for acreage to build, land for recreation, or an investment in a centrally located tract, this 21+/- acre property offers an opportunity that's increasingly difficult to find this close to Joplin-area conveniences..

# Land Facts

Description/Design:

Land

Lot Size (Acres)

21.00

MLS #:

Last Updated:

November 23, 2026, 04:00 PM

Added:

a month ago

# Finances & Disclosures

Finances

Price:

$195,000

### Turn 176 (Function)
[tool_response]
# Content from https://www.remax-midstates.com/realestate/details/78516189/8097-w-farm-road-124-springfield-mo-65802

Page image: https://content.mediastg.net/dyna_images/mls/10558/429651.jpgx?h=1000&d=2026-10-16T15:57:20.2630000

8097 W Farm Road 124 | MLS #60336536 | RE/MAX Kansas-Missouri

$239,000

- 3 bd
- 2 ba
- 1,280 sqft
- 13.21 acres

8097 W Farm Road 124 Springfield, MO 65802

Single Family

Active 

13.21 Acres Ready to Build, Minutes from Springfield. Picture your morning coffee on the porch as the mist lifts off the meadow, and evenings watching the sunset paint the sky over your own open acreage. This 13.21-acre tract is about 40% wooded and 60% open, with rolling space for pasture, gardens, or livestock, and a tree line that wraps the property in quiet privacy. Here the night sky is full of stars, yet you're less than 10 minutes from Springfield and just 6 minutes from the airport. The hard work is already done. The driveway is in, city water is connected, and the septic system is installed. Electric service runs underground, so nothing interrupts your views from sunrise to sundown. A metal outbuilding of approximately 55' x 24' includes a 2-car garage and 3 carport stalls, with plenty of space for vehicles, equipment, a workshop, or storage. The property also includes a mobile home on a pier and tie-down foundation. No value has been assigned to it and it is being sold as-is but it's a practical place to stay or store belongings while you build. Land this close to town, with utilities already in place, doesn't come along often. Come walk the property at golden hour and see it for yourself.

- Property Type

Residential
- Lot

13.21 acres

### General

#### Association/HOA

- Association: No
- Home Owners/Condo Owners Association: None

#### School Information

- Elementary School: WD Central
- Middle Or Junior School: Willard
- High School: Willard

#### Listing Information

- Foreclosure/Short Sale: No
- List Price/Fin SqFt: $186.72
- Will Sell: Cash: Yes
- Will Sell: Conventional: Yes

#### Building Information

- New Construction: No
- Year Built: 1992

#### Location/Region

- County Or Parish: Greene
- Subdivision Name: Greene-Not in List

#### Building Exterior/Construction

- Architecture: 1 Story: Yes

#### Tax Information

- Inside City Limits: No
- RE Tax Provided By: Assessor Records
- Tax Annual Amount: $716.83

#### General Information

- Historical District: No
- Parcel Number: 1409300029
- Propane Tank: No
- Property Sub Type: Mobile Home
- Property Type: Residential
- Vacation Rental: No

### Interior

#### Building Information

- Basement: No

#### Parking Information

- # Detached Carport Spaces: 3.0
- # Detached Garage Spaces: 2.0
- Garage: Yes

#### Beds/Baths

- Bathrooms Full: 2
- Bathrooms Half: 0
- Bathrooms Total: 2
- Bedrooms Total: 3

#### Building Interior

- Building Area Total: 1280.0
- Shop Building Features: Concrete Floor: Yes
- Shop Building Features: Shop Building: Yes

#### General Information

- Appliances: Free-Standing Electric Range
- Cooling Source: Electric: Yes
- Fireplace: No
- Heating Source: Electric: Yes
- Living Area: 1280.0
- Rooms Total: 0
- Stories: 1

### Exterior

#### Lot Information

- Lot Features: Wooded/Cleared Combo,Secluded,Acreage,Level
- Lot Size Acres: 13.21
- Lot Size Area: 13.21
- Lot Size Square Feet: 575427.6
- Lot Size Units: Acres
- Water Source: City Water

#### Waterfront/View

- View: Panoramic
- Water Body Name: None
- Waterfront View: None
- Waterfront: No

#### Building Exterior/Construction

- Foundation: Piers: Yes
- Foundation: Tie Downs: Yes

#### General Information

- Fencing: Barbed: 3 Wire
- Lake/River/Creek: None
- Road Frontage Type: County Road
- Sewer: Septic Tank

### Life at 8097 W Farm Road 124

### Schools

Willard Central Elementary

- Grades: PK-04
- Public

Willard Intermediate North

- Grades: 05-06
- Public

Willard Middle

- Grades: 07-08
- Public

Willard High

- Grades: 09-12
- Public

School data courtesy of LiveBy, Inc.

Ratings are based on a scale of 1-5, with 5 being the highest rating and 1 being the lowest rating. The schools displayed on this website are for informational purposes only and may not represent a complete or up-to-date list. School assignments are subject to change and should be verified directly with the local school district. Please contact the appropriate school district to confirm school zoning and enrollment eligibility for this property.

## History

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 10/16/2026 Source: Southern Missouri MLS | Added to Database | October 16, 2026 | |
| 10/16/2026 Source: Southern Missouri MLS | Added to Database | October 16, 2026 | |

### Turn 177 (Function)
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

PENDING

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

### Turn 178 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [1330 RIVER RD, CLARKSON, KY 42726 | REMAX](https://www.remax.com/ky/clarkson/home-details/1330-river-rd-clarkson-ky-42726/6962879031275081773/M00000290/1720108)
2. [1330 River Rd, Clarkson, KY 42726 | MLS# 1720108 | bluegrassteam](https://bluegrassteam.com/property/94-1720108-1330-River-Rd-Clarkson-KY-42726/)
3. [1330 River Rd, Clarkson, KY 42726 - MLS# 1720104 - Coldwell Banker](https://www.coldwellbanker.com/ky/clarkson/1330-river-rd/lid-P00800000HCLyHO8YVAzXRqOQ6Y4zkRNSYb3Wq3J)
4. [1330 River Rd, Clarkson, KY 42726 | MLS# 1720104 | Redfin](https://www.redfin.com/KY/Clarkson/1330-River-Rd-42726/home/97366924)
5. [Clarkson Real Estate Listings - Page 7](https://www.cbmcmahan.com/real-estate/city/clarkson/startpage_7/)

Synthesis:
Yes. MLS 1720108 for 1330 River Rd, Clarkson, KY 42726 is listed as active: a 1.33-acre residential land lot with a pond, mature trees, and existing water, electric, and septic utilities. The listing price is $40,000 and was listed June 11, 2026. [1][2]

Highlights:
<result id="1">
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

### AREA AND SCHOOLS

City

Clarkson

County Or Parish

Grayson

Subdivision Name

None

Price per square foot and days on website are not provided values and are calculated by REMAX.

Listing Agent Ashlie Pearce

Listing Office Realty Advanced, 5026906697

Updated Friday, June 26, 2026 at 7:59:19 PM</content>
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

...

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

...

## Ken Garcia

®Realtor

Price$40,000 MLS# 1720108 List Date 06/11/2026 Property Type Land Phone(859) 494-5521</content>
</result>

<result id="3">
<title>1330 River Rd, Clarkson, KY 42726 - MLS# 1720104 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/ky/clarkson/1330-river-rd/lid-P00800000HCLyHO8YVAzXRqOQ6Y4zkRNSYb3Wq3J</url>
<content>1330 River Rd, 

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

KY MSMLS</content>
</result>

<result id="4">
<title>1330 River Rd, Clarkson, KY 42726 | MLS# 1720104 | Redfin</title>
<url>https://www.redfin.com/KY/Clarkson/1330-River-Rd-42726/home/97366924</url>
<content>1330 River Rd, Clarkson, KY 42726 | MLS# 1720104 | Redfin

For sale

$38,000

Land

2.24

acres (lot)

# 1330 River Rd, Clarkson, KY 42726

...

Vacant land Property Type

2.24 acres Lot Size

$16,964 Price/Acres

Listed by Ashlie Pearce • Realty Advanced 

Listing updated: Aug 7, 2026 at 06:13am

Redfin checked: a minute ago

...

## Sale and tax history for 1330 River Rd

Date Event Price

Metro Search MLS #1720104

Aug 7, 2026 Price Changed $38,000

Jun 10, 2026 Listed $43,000

Metro Search MLS #1720108

Aug 7, 2026 Price Changed $40,000

Jun 10, 2026 Listed $45,000

Public Remarks 

This beautiful 1.33-acre property featuring a small pond, mature trees, and established water, electric, and septic utilities, this lot is ready for your dream home, weekend retreat, or investment opportunity.

...

FSBO.com #1

Jun 23, 2026 Price Changed $45,000</content>
</result>

<result id="5">
<title>Clarkson Real Estate Listings - Page 7</title>
<url>https://www.cbmcmahan.com/real-estate/city/clarkson/startpage_7/</url>
<content>MLS #: 1720109 Realty Advanced

$ 45,000

1.33 acre lot$33,835/Acre Active

1330 River Rd, Clarkson, KY 42726

MLS #: 1720108 Realty Advanced

$ 43,000

2.24 acre lot$19,196/Acre Active

1330 River Rd, Clarkson, KY 42726

MLS #: 1720104 Realty Advanced</content>
</result>
---


### Turn 179 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [16077 Philpott Rd, Alton, VA 24520 — USDA Eligible](https://usdaproperties.com/property/va/24520/5949204708/)
2. [669 Capon Woods Resort Rd #lot 19, HIGH VIEW Property Listing: MLS® #WVHS2008310](https://www.dchomesforsale.com/listing/wvhs2008310-669-capon-woods-resort-rd-lot-19-high-view-wv-26808/)
3. [Unrestricted Arkansas Land Near Little Red River With New Septic, Well, Electricity | Whitetail Properties](https://www.whitetailproperties.com/hunting-land/arkansas/white/unrestricted-arkansas-land-near-little-red-river-with-new-septic-well-electricity)
4. [16845 Ethel Rd, Jacksonville, FL 32218 | MLS #2159815](https://www.compass.com/homedetails/16845-Ethel-Rd-Jacksonville-FL-32218/CRDOM_pid/)
5. [95033 Hendricks Rd, Fernandina Beach, FL 32034 - MLS B26085862 - Coldwell Banker](https://www.coldwellbankerhomes.com/fl/fernandina-beach/95033-hendricks-rd/pid_74166138/)

Synthesis:
Best matches: 16077 Philpott Rd, Alton, VA—6.78 acres, $59,900, active, no HOA, with well, septic, and electric [1]. 669 Capon Woods Resort Rd Lot 19, High View, WV—3 acres, $74,900, active, with well, septic, and electric [2]. 327 Carole St, Judsonia, AR—0.918 acres, $17,500, no HOA, new septic, well, and electricity [3]. 16845 Ethel Rd, Jacksonville, FL—2.75 acres, $100,000, active, no HOA, septic and electric [4].

Highlights:
<result id="1">
<title>16077 Philpott Rd, Alton, VA 24520 — USDA Eligible</title>
<url>https://usdaproperties.com/property/va/24520/5949204708/</url>
<content># 16077 Philpott Rd

Alton, VA 24520

 

$59,900

16077 Philpott Rd, Alton, VA

✓ USDA Eligible$0 down payment may be available

📅 Listed 2026-08-12

## Why USDA?

- $0 down payment
- Competitive interest rates
- Low & no-PMI programs
- Flexible credit options

## About This Property

6.78 acres in Halifax County. No restrictions. No HOA. Nobody watching, nobody writing you letters. This isn't raw land. Well's in. Septic's in, rated for a 3-bedroom. Electric service is installed. Three natural springs on the property. That's roughly $50K of infrastructure you don't have to build from scratch. Minutes from Virginia International Raceway. Build a shop, work on projects, park trailers, host weekends. The county stays out of your way. Mix of cleared space and mature woods. The current mobile home comes off the property before closing. You start with a clean slate. Drop a mobile home, build a cabin, build a real house, or just keep it as a weekend getaway near VIR. Your call, not somebody's covenant. Halifax County still lets you breathe. Land with the heavy lifting already done rarely comes up at this price per acre.

## Price analysis

Asking price$59,900 ▼ $17,917 23.0% below the average estimate Avg. estimated value$77,817

...

## Property Details

Type
: Land
Lot size
: 6.78 acre lot
Annual tax
: $170
ZIP code
: 24520

Features

### Land Info

- Lot Dimensions Source: Acres
- Lot Size Acres: 6.78
- Lot Size Square Feet: 295337

### Other Property Info

- Source Listing Status: Active
- County: Halifax
- Source Property Type: Land
- Area: Halifax
- Source Neighborhood: Halifax
- Property Subtype: Unimproved Land

### Utilities

- Cable Available
- Septic System
- Underground Electric
- Well Exists

...

Price history 3 events

| Date | Event | Price |
| --- | --- | --- |
| 2026-04-20 | Listed | $79,900 |
| 2026-03-26 | Listing removed | $0 |
| 2025-08-15 | Listed | $79,900 |</content>
</result>

<result id="2">
<title>669 Capon Woods Resort Rd #lot 19, HIGH VIEW Property Listing: MLS® #WVHS2008310</title>
<url>https://www.dchomesforsale.com/listing/wvhs2008310-669-capon-woods-resort-rd-lot-19-high-view-wv-26808/</url>
<content># 669 Capon Woods Resort Rd #lot 19, HIGH VIEW, WV

 $74,900 

 3.00 

 Acres 

## About 669 Capon Woods Resort Rd #lot 19

Looking for an affordable piece of property with privacy and utilities already in place? This 3-acre wooded property offers plenty of potential! Located on a quiet dead-end street, the property is mostly level, private, and completely wooded, providing a peaceful setting for a future home, weekend getaway, recreational retreat, or investment. A major bonus—Well, septic and electric are already on the property, giving you a great head start on making this property your own. There is currently a camper and mobile home on the property. Both are presently uninhabitable and would require significant repairs/renovations if a buyer chooses to restore them. The property is being sold strictly AS-IS, and buyers should perform their own due diligence regarding the condition and potential use of the existing structures. The seller plans to clean up and remove the remaining miscellaneous items/debris from the property prior to settlement. ???? 3 Mostly Level Acres ???? Completely Wooded & Private ⚡ Electric Already on Property ???? Septic Already in Place ???? Well Installed ???? Quiet Dead-End Street ???? Existing Camper & Mobile Home — Fixer-Upper Potential or Remove and Start Fresh ✨ Property to Be Cleaned Up ???? Being Sold AS-IS ???? Offered at ONLY $74,900! Whether you're looking for a place to build, a private getaway, an investment opportunity, or a property you can improve and make your own, this one offers plenty of possibilities at an affordable price!

## Features of 669 Capon Woods Resort Rd #lot 19 

| MLS® # | WVHS2008310 |
| --- | --- |
| Price | $74,900 |
| Bathrooms | 0.00 |
| Acres | 3.00 |
| Type | Land |
| Sub-Type | Land |
| Status | Active |

## Community Information 

| Address | 669 Capon Woods Resort Rd #lot 19 |
| --- | --- |
| Subdivision | CAPON WOODS RESORT |
| City | HIGH VIEW |
| County | HAMPSHIRE-WV |
| State | WV |
| Zip Code | 26808 |

...

## Additional Information 

| Date Listed | September 21st, 2026 |
| --- | --- |
| Days on Market | 124 |
| Foreclosure | No |
| Short Sale | No |
| RE / Bank Owned | No |</content>
</result>

<result id="3">
<title>Unrestricted Arkansas Land Near Little Red River With New Septic, Well, Electricity | Whitetail Properties</title>
<url>https://www.whitetailproperties.com/hunting-land/arkansas/white/unrestricted-arkansas-land-near-little-red-river-with-new-septic-well-electricity</url>
<content>For Sale $17,500 · 0.918± Acres 

# Unrestricted Arkansas Land Near Little Red River With New Septic, Well, Electricity

 327 Carole St. Judsonia, AR 72081

...

### Description

Looking for unrestricted Arkansas land for sale with utilities already in place and no HOA restrictions? This attractive corner lot located just west of Judsonia, Arkansas, near the scenic Little Red River, offers an excellent opportunity to build your forever home, weekend getaway, or country retreat without the added limitations of a homeowners' association.

One of the property's biggest advantages is its existing infrastructure. A new septic system, private well, and electricity are already on site, providing a significant head start for future improvements. Rural water is also available nearby, offering an additional utility option for the next owner.

The property features a desirable corner location with road frontage on two sides, providing convenient access and flexibility when planning a homesite. The land is wooded, offering natural privacy and an attractive country setting, but has recently undergone underbrush clearing, making it easier to explore the property and envision future improvements.

With its buildable terrain, unrestricted use, and no HOA, this tract offers numerous possibilities. Build a custom home, place a manufactured or mobile home, create a barndominium, or establish a peaceful weekend retreat. The combination of mature trees, cleared understory, and existing utilities makes this an appealing option for buyers looking for an affordable rural homesite.

...

With no HOA, a new septic system, a private well, on-site

...

### Address 

327 Carole St.

Judsonia, AR 72081

White County

### Approximate Distances 

 9 mi Judsonia 9 mi Riverside Park 10 mi Searcy 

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

<result id="4">
<title>16845 Ethel Rd, Jacksonville, FL 32218 | MLS #2159815</title>
<url>https://www.compass.com/homedetails/16845-Ethel-Rd-Jacksonville-FL-32218/CRDOM_pid/</url>
<content>16845 Ethel Rd, Jacksonville, FL 32218 | MLS #2159815

1/1

Active

$100,000

Est: $566/mo Get pre-approved

119,790 Lot Size 2.75 Acres

# 16845 Ethel Rd, Jacksonville, FL 32218

View listing location on map

home_work Land Property Type

resize 2.75 acres Lot Size

## Description

Cleared and level lot ready for your new build. Property includes existing septic system and electric service already in place, offering a head start on development. Shared water access adds convenience and reduces upfront utility setup costs. Spacious, open layout provides flexibility for a home, mobile home, or investment structure. Quiet area with easy access to major roadways, yet tucked away for privacy. A prepared lot like this is hard to find; bring your plans and make it yours. Cleared and level lot ready for your new build.

...

59 days on Market

- Listed by: ELISABETH A BOBECK 904.210.6399 Liz.Bobeck@FloridaNetworkRealty.com • BERKSHIRE HATHAWAY HOMESERVICES FLORIDA NETWORK REALTY

Last updated: 08/29/2026 10:13 AM • Source: NEFMLS, MLS#: 2159815

...

### Property Details

- MLS Type: Land / Unimproved Land
- County: Duval County
- Senior Community YN: No
- Waterfront YN: No
- Subdivision Name: Ogilvie

...

Taxes and HOA Information

- Parcel Number: 0196320250
- Association Fee: $.00

- Association YN: No
- Tax Annual Amount: $378.39
- General Property Information: CDD Fee YN: No
- General Property Information: Association YN: No

Lot Information

- Lot Features: Agricultural, Cleared
- Lot Size Acres: 2.75

- Lot Size Area: 2.75
- Lot Size Units: Acres
- Lot Size Square Feet: 119790.0

Property and Assessments

- Current Use: Agricultural
- MLS Approval Status: Yes

- Property Classification: Land
- General Property Information: Lot Size Acres: 2.75
- General Property Information: List Price/Acre: 36363.64
- Lot Features: Agricultural: Yes
- Lot Features: Cleared: Yes

Utilities

- Sewer: Septic Tank
- Water Source: Private

- Sewer: Septic Tank: Yes
- Utilities: Electricity Connected: Yes
- Utilities: Water Connected: Yes
- Water Source: Private: Yes

...

| Aug 12, 2026 | Listed (Active) NEFMLS #2159815 | $100,000 | — |</content>
</result>

<result id="5">
<title>95033 Hendricks Rd, Fernandina Beach, FL 32034 - MLS B26085862 - Coldwell Banker</title>
<url>https://www.coldwellbankerhomes.com/fl/fernandina-beach/95033-hendricks-rd/pid_74166138/</url>
<content># 95033 Hendricks Rd Fernandina Beach, FL 32034

View All Photos

 $99,000 -$6,000 (-5.71%) Price Reduced 

- For Sale
- Active
- Vacant Land
- 1 Acres
- Updated 3 days ago

Investor Special This lot is 1 ACRE property is high and dry and has septic, well and electricity already in no HOA, and plenty of privacy. Conveniently located near Amelia Island beaches, shopping, dining, and historic downtown Fernandina Beach.

### General

- Price: $99,000
- Taxes: $681 (2025)
- Status: Active
- Type: Vacant Land
- Source: Regional
- MLS ID: B26085862
- Updated: 10/14/2026
- Added to Site: 7 day(s) ago

### Location

- County: Nassau
- Subdivision: OAK HILL ESTATES 

### Community

- Community Name: 5940 - Other Florida County

### Utilities

- Sewer: Public Sewer
- Water: Public
- Utility Description: Other

### Structural Information

- Current Bldg. Use: Manufactured Home

### Lot Features

- Lot Size (Acres): 1
- Lot Size (Sq. Ft.): 43,560
- Lot Features: 1-2 Acres
- Development Status: Other
- Zoning: OR

### Financial Considerations

- For Sale: Yes
- Assessment Amount: $210,122
- Tax Amount: $681.2
- Tax Year: 2025
- Terms: Cash

...

## Price & Sales History for 95033 Hendricks Rd Get Price Alerts and Save Property 

Date Details Price Change Source

10/14/2026 Price Reduced $99,000 -5.71% MLS

10/12/2026 Price Reduced $105,000 -4.55% MLS

10/08/2026 Listed $110,000 — MLS

Disclaimer: Historical sales information is derived from public records provided by the county offices. Information is not guaranteed and should be independently verified.</content>
</result>
---


### Turn 180 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [10801 SW Bluff Road, St Joseph, MO 64504 | MLS #2643782 | ReeceNichols Real Estate](https://www.reecenichols.com/realestate/details/79929759/10801-sw-bluff-road-saint-joseph-mo-64504)
2. [4719 Pleasant Ave, St Joseph, MO 64503 | MLS# HMS2649762 | Urban Cool Homes](https://urbancoolhomes.com/home/4719-pleasant-ave-st-joseph-mo-64503-60fb3ea2)
3. [Under $200K Springfield Real Estate](https://www.barnesgrouptn.com/springfield-homes-for-sale/under-200000/)
4. [10801 Sw Bluff Road, St Joseph Property Listing: MLS® #2643782](https://www.pprgmo.com/listing/2643782-10801-sw-bluff-road-st-joseph-mo-64504/)
5. [8400 SE King Hill Rd, Saint Joseph, MO 64504 — USDA Eligible](https://usdaproperties.com/property/mo/64504/7342428923/)

Synthesis:
Best match: 10801 SW Bluff Rd, St. Joseph—active, 2.45 acres, septic, no HOA, $200,000 (previously listed at $189,900) [1]. Also 4719 Pleasant Ave, St. Joseph—4.02 acres, septic, no HOA, $250,000, but it is active under contract [2]. No qualifying active built-home result appears for Springfield or Knoxville; the Springfield hits are land/build lots [3].

Highlights:
<result id="1">
<title>10801 SW Bluff Road, St Joseph, MO 64504 | MLS #2643782 | ReeceNichols Real Estate</title>
<url>https://www.reecenichols.com/realestate/details/79929759/10801-sw-bluff-road-saint-joseph-mo-64504</url>
<content># 10801 SW Bluff Road St Joseph, MO 64504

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

#### Association/HOA

- Association: No

#### School Information

- School District: Dekalb-Rushville
- Elementary School: Rushville
- High School: Dekalb-Rushville

#### Building Information

- Year Built: 1912

#### Location/Region

- County Or Parish: Buchanan
- MLS Area Major: 1122 - Buchanan Co NE-N=Co Line;S=I-36;E=Co Line;
- Subdivision Name: None

#### General Information

- Listing Terms: Cash,Conventional
- Ownership: Private
- Parcel Number: 12-5.0-22-000-000-020.000
- Property Sub Type: Single Family Residence
- Property Type: Residential
- Senior Community: No
- Special Listing Conditions: As Is

#### Parking Information

- Garage: No

#### Beds/Baths

- Bathrooms Full: 1
- Bathrooms Half: 0
- Bathrooms Total: 1
- Bedrooms Total: 2

#### Building Interior

- Above Grade Finished Area: 817
- Below Grade Finished Area: 0

#### General Information

...

- Flooring: Laminate
- Heating: Heat Pump
- Living Area: 817

...

#### Parking Information

- Parking Features: Other

#### Lot Information

- Lot Features: Acreage
- Lot Size Area: 2.45
- Lot Size Square Feet: 106722
- Lot Size Units: Acres
- Water Source: Rural

#### Building Exterior/Construction

- Architectural Style: Other
- Construction Materials: Frame
- Roof: Metal

#### General Information

- Sewer: Septic Tank

...

## 10801 SW Bluff Road History

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 9/25/2026 Source: Greater Heartland Region MLS | Status Change | Active | |
| 9/23/2026 Source: Greater Heartland Region MLS | Added to Database | September 23, 2026 | |</content>
</result>

<result id="2">
<title>4719 Pleasant Ave, St Joseph, MO 64503 | MLS# HMS2649762 | Urban Cool Homes</title>
<url>https://urbancoolhomes.com/home/4719-pleasant-ave-st-joseph-mo-64503-60fb3ea2</url>
<content># 4719 Pleasant Ave St Joseph, MO 64503 

 $250,000 

 ACTIVE UNDER CONTRACT 

Beds

3

Baths

1

Sqft

1,056

Acres 4.02 

Year 1912 

Days on Site 18 Days 

Property Type Residential 

Sub Type Single Family Residence 

Per Square Foot $237 

Date Listed Oct 30, 2026 

## Description of 4719 Pleasant Ave, St Joseph, MO 64503

 Listing details for 4719 Pleasant Ave, St Joseph, MO 64503 : Wow! What a view! This 3 bedroom ranch sits on approximately 4.02 acres. Beautiful rolling acreage, treed, and a good chance of seeing wildlife. Kitchen includes stainless appliances. Washer and dryer stay as an added convenience. 2 car detached garage, enclosed back porch and a large deck. Acreage is in the city limits but off the beaten track! Country feel in the city! 

Listing Updated : 11-14-2026 at 8:33 PM CST

...

Fencing None

Water Source Public

Sewer Septic Tank

Additional Features

Road Surface Type Paved

Taxes, HOA & Financing

Annual Property Tax $813.00

HOA Fee Includes None</content>
</result>

<result id="3">
<title>Under $200K Springfield Real Estate</title>
<url>https://www.barnesgrouptn.com/springfield-homes-for-sale/under-200000/</url>
<content>## Browse All Springfield TN Under $200K Properties for Sale

$129,577 2818354 MLS ⋅ ACTIVE Status ⋅ 1.73 Acres ⋅ 37172 Zip Code Beautiful building lot in Cul De Sac that backs up to creek in beautiful Glover Hills Subdivision - convenient location to Springfield and I24 - water tap on property ,Natural Gas available -Great Basement Lot !!! Come build the home of your dreams ! Raised garden beds can remain! 2007 Tammy Dr, Springfield

...

$125,000 2810734 MLS ⋅ ACTIVE Status ⋅ 2.11 Acres ⋅ 37172 Zip Code What a beautiful lot that allows flexibility to build closer to the road or further back so you can choose what your lawn will be~comes complete with amazing sunsets and some of the most beautiful farmland as your surrounding views~not far from the Kentucky state line, you could enjoy the tax free grocery shopping or some great antique shopping just across the line~City of Springfield has so much to offer with an inviting downtown area, retail shopping, YMCA, many churches and more~ CITY WATER tap has already been purchased and property previously has a SEPTIC PERMIT for a 3 bedroom septic~ADJACENT LOT ALSO AVAILBALE FOR PURCHASE~please don't hesitate to ask any question you might have and builder references and lenders are available as well. 7 Minnis, Springfield

$125,000 2810733 MLS ⋅ ACTIVE Status ⋅ 1.85 Acres ⋅ 37172 Zip Code What a beautiful lot that allows flexibility to build closer to the road or further back so you can choose what your lawn will be~comes complete with amazing sunsets and some of the most beautiful farmland as your surrounding views~not far from the Kentucky state line, you could enjoy the tax free grocery shopping or some great antique shopping just across the line~City of Springfield has so much to offer with an inviting downtown area, retail shopping, YMCA, many churches and more~ CITY WATER tap has already been purchased and property previously has a SEPTIC PERMIT for a 3 bedroom septic~ADJACENT LOT ALSO AVAILBALE FOR PURCHASE~please don't hesitate to ask any question you might have and builder references and lenders are available as well. 8 Minnis, Springfield

...

$220,000 3 Beds ⋅ 2 Baths ⋅ 2205808 MLS ⋅ CLOSED Status ⋅ 2 Acres ⋅ 37172 Zip Code Charming older home with large master suite & sunroom on 2 acres. Attached 2 car garage with full bath & separate laundry hookups & a room above. Two out buildings. Previous owner was turning garage into living space but current owner did not need the space - Home has potential for additional space - bonus room, in-law suite etc. 5970 S Lamont Rd, Springfield

$70,000 2089685 MLS ⋅ CLOSED Status ⋅ 2.98 Acres ⋅ 37172 Zip Code Build it.........Beautiful 2.98 Acres No Backyard Neighbors !!!! Land runs beside and behind 4365 ....Modular home property is not part of survey . Water line ,Septic tank with fill lines and Curtain drain already on property 4365 WOODROW WILSON RD, Springfield</content>
</result>

<result id="4">
<title>10801 Sw Bluff Road, St Joseph Property Listing: MLS® #2643782</title>
<url>https://www.pprgmo.com/listing/2643782-10801-sw-bluff-road-st-joseph-mo-64504/</url>
<content># 10801 Sw Bluff Road, St Joseph, MO

 $189,900 

 2 

 Beds 

 1 

 Bath 

 817 

 Square feet 

## About 10801 Sw Bluff Road

Motivated Seller!! Perfect starter farmhouse or downgrade with country space! Come see this charming farm home sitting on over 2 acres just outside of St. Joseph. This 2 bed, 1 bath home has been renovated inside and out. Bonus finished attic space, storage room in basement, and appliances stay, making this move in ready! Windows, doors, flooring, cabinets, roof, insulation, and siding all 10 years old or less!! Plenty of space outdoors to entertain, garden, or simply relax. The barn/shed provide areas for animals if you're interested in having your very own farm, can be used as ample storage space or project areas! Don't miss this opportunity to create your own oasis!! Schedule a showing today!

## Open House

| Sat, Nov 14th, 2026 @ 1pm - 3pm |

...

## Features of 10801 Sw Bluff Road 

| MLS® # | 2643782 |
| --- | --- |
| Price | $189,900 |
| Bedrooms | 2 |
| Bathrooms | 1.00 |
| Full Baths | 1 |
| Square Footage | 817 |
| Year Built | 1912 |
| Type | Residential |
| Sub-Type | Single Family Residence |
| Style | Other |
| Status | Active |

## Community Information 

| Address | 10801 Sw Bluff Road |
| --- | --- |
| Area | 1122 - Buchanan Co NE-N=Co Line;S=I-36;E=Co Line; |
| Subdivision | None |
| City | St Joseph |
| County | Buchanan |
| State | MO |
| Zip Code | 64504 |

...

| Date Listed | September 23rd, 2026 |</content>
</result>

<result id="5">
<title>8400 SE King Hill Rd, Saint Joseph, MO 64504 — USDA Eligible</title>
<url>https://usdaproperties.com/property/mo/64504/7342428923/</url>
<content># 8400 SE King Hill Rd

Saint Joseph, MO 64504

 

$99,900

8400 SE King Hill Rd, Saint Joseph, MO

✓ USDA Eligible$0 down payment may be available

📅 Listed 2026-10-18

## Why USDA?

...

- Competitive interest rates
- Low & no-PMI programs
- Flexible credit options

2 Bedrooms 1 Bathrooms 896 Sq Ft

## About This Property

COUNTRY CHARM WITH ENDLESS POTENTIAL! Looking for your own little slice of paradise? This charming 2-bedroom, 1 bath bungalow sits on 1.66 acres MOL just outside of town, offering the perfect combination of country living and convenient access to town amenities. With a little vision and TLC, this fixer-upper could be transformed into the cozy country retreat you've been dreaming of. The property also features a detached garage, providing additional storage or workspace. Whether you are looking for an investment, project or a place to call your own, this property is full of possibilities! Bring your ideas, roll up your sleeves and turn this diamond in the rough into your very own slice of paradise! ***PROPERTY IS BEING SOLD AS-IS

...

## Property Details

Type
: Single Family
Lot size
: 1.66 acre lot
Price / sq ft
: $111
Garage
: 1-car
Annual tax
: $696
ZIP code
: 64504

...

### Land Info

- Lot Description: Level
- Lot Size Acres: 1.66
- Lot Size Square Feet: 72310

### Garage and Parking

- Garage Spaces: 1
- Garage Description: Detached
- Parking Features: Detached

### Homeowners Association

- Association: No
- Calculated Total Monthly Association Fees: 0

### Other Property Info

- Coming Soon Date: 10/17
- Annual Tax Amount: 696
- Source Listing Status: Active
- County: Buchanan

...

### Building and Construction

- Total Square Feet Living: 896
- Year Built: 1930
- Above Grade Finished Area: 896
- BelowGradeFinishedArea: 0
- Construction Materials: Frame
- Direction Faces: East
- Floor Plan: Bungalow
- Property Age: 96

...

- Total Area Sqft: 896
- Year Built Details: 76-100 Years</content>
</result>
---


### Turn 181 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm Flippin AR 910 MC 7097 status after the RE/MAX URL 404.","search_term":"910 MC 7097 Flippin AR 72634 Active 2026 septic"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm Casper WY house listing status.","search_term":"16471 Highway 20 Casper WY 20263876 Active 2026"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm Dover Standing Rock dual RV listing status.","search_term":"234 Lower Standing Rock Rd Dover TN 3521011 Active"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm Bybee Rhodes Rd listing status.","search_term":"1020 Rhodes Rd Bybee TN 1331237 Active 2026"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://usdaproperties.com/property/mo/64504/7342428923/"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://usdaproperties.com/property/va/24520/5949204708/"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find a listing-only URL for Jacksonville Ethel Rd septic lot.","search_term":"16845 Ethel Rd Jacksonville FL 2159815 Berkshire Hathaway Active"}
- namespace: cursor
- toolName: WebSearch

### Turn 182 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [910 Mc 7097 | MLS #1348447 | RE/MAX Arkansas](https://cherylshook.remaxarkansas.com/realestate/details/118083678/910-mc-7097-flippin-ar-72634)
2. [910  Mc 7097 , Flippin, AR | MLS# 1348447 - Northstar Realty NWA](https://northstarrealtynwa.com/ar-real-estate/flippin/910-mc-7097-mls-1348447)
3. [910 Mc 7097 Flippin, AR 72634 | MLS 1348447](https://www.district3.com/property-search/detail/122/1348447/910-mc-7097-flippin-ar-72634/)
4. [910 Mc 7097 Flippin, AR 72634](https://tomsrealestatestore.com/listings/910-mc-7097-flippin-ar-72634)
5. [910  Mc 7097 , Flippin, AR | MLS# 1348447 | G4 Real Estate](https://guiding4realestate.com/ar-real-estate/flippin/910-mc-7097-mls-1348447)

Synthesis:
Yes. The active 2026 listing for 910 Mc 7097, Flippin, AR 72634 states that an onsite septic system is already in place, along with 200-amp electric service at the cleared building site. [1][2]

Highlights:
<result id="1">
<title>910 Mc 7097 | MLS #1348447 | RE/MAX Arkansas</title>
<url>https://cherylshook.remaxarkansas.com/realestate/details/118083678/910-mc-7097-flippin-ar-72634</url>
<content>910 Mc 7097 | MLS #1348447 | RE/MAX Arkansas

Listing provided courtesy of United Country Cozort Realty Inc. MLS# 1348447 Contact Information: [email protected]

$119,900

- 6.00 acres

910 Mc 7097 Flippin, AR 72634

Vacant Land

Active 

- 155 days on site
- 90 views

White River Retreat For Sale Enjoy the best of the Arkansas Ozarks on this nearly 7-acre retreat in Marion County, just one mile from the world-famous White River. Accessed by a well-maintained gravel road with a new driveway, this property is ready for immediate use. A dedicated RV pad includes 110/30/50-amp electric service, rural water, and sewer, making it easy to start enjoying the property right away. Additional improvements include two frost-free hydrants, private trails through the woods, and a large cleared building site with onsite septic and 200-amp electric service already in place. Fenced on two sides, this property offers privacy and seclusion while remaining only five minutes from Cotter, Walmart, restaurants, and other conveniences. Whether you're searching for a weekend camping retreat, a fishing getaway near the White River, or a future cabin or home site, this turn-key property is ready for your vision.

- Property Type

Land
- Lot

6.00 acres

- Association Fee 2 Frequency: Monthly

...

- Postal City:

...

#### General Information

- Disclosures: Sellers Disclosure Not Available
- Listing Terms: Conventional,Other,See Remarks
- Parcel Number: 526-00002-003
- Possible Use: Residential,Unimproved
- Property Sub Type: Land
- Property Type: Land

...

- Lot Size Acres: 6.0

...

#### General Information

- Electric On Property: true
- Fencing: None
- Road Frontage Type: Public Road
- Sewer: Public Sewer,Septic Tank
- Utilities: Natural Gas Not Available,Electricity Available

...

## History

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 6/17/2026 Source: Northwest Arkansas MLS | Price Reduction | $119,900 -7.7% | |
| 5/27/2026 Source: Northwest Arkansas MLS | Added to Database | May 27, 2026 | |

 Data based on information obtained from Northwest Arkansas Board of REALTORS® MLS for the period 2026 through 10/29/2026 04:26 PM PST. IDX information is provided exclusively for consumers’ personal, non-commercial use, that it may not be used for any purpose other than to identify prospective properties consumers may be interested in purchasing, and that the data is deemed reliable but is not guaranteed accurate by Northwest Arkansas Board of REALTORS® MLS.</content>
</result>

<result id="2">
<title>910  Mc 7097 , Flippin, AR | MLS# 1348447 - Northstar Realty NWA</title>
<url>https://northstarrealtynwa.com/ar-real-estate/flippin/910-mc-7097-mls-1348447</url>
<content>## Lot/Land for Sale: 910 Mc 7097, Flippin, AR 72634 

mls #1348447 $119,900

$119,900

 910 Mc 7097, Flippin, AR 72634 

mls #1348447 $119,900

Virtual Tour Floor Plans

Price:

$119,900 $10,000 - 06/17/2026

Type Lot/Land Lot Size 6.00 acres

City Flippin County Marion School District Flippin Subdivision Stafford Acres

MLS 1348447 Status Active DOM 165 days

Nearly 7 acres in Marion County, Arkansas, less than a mile from access to the famous White River. This private and peaceful property offers an ideal setup for camping, recreation, investment, or building your Ozarks getaway. Conveniently located near Highway 62 and only a quarter mile down a well-maintained gravel road, the property is just minutes from Cotter, Big Spring Park, and only five minutes from Walmart. Improvements already onsite include city water, septic, and 200 amp electric service. The RV pad features sewer, water, and 110/30/50 amp hookups, perfect for RVs or campers. Additional features include two frost-free hydrants, a brand-new driveway, trails throughout the property, fencing on two sides, and a large cleared private area with a prepared pad ready for your future home, cabin, or shop.

View Virtual Tour at tour.nwarealtors.org

## Lot & Building Features

Sewer Septic Tank, Public Sewer

## Price History of 910 Mc 7097, Flippin, AR

| Date | Name | Price | Difference |
| --- | --- | --- | --- |
| 06/17/2026 | Price Adjustment | $119,900 | 7.70% |
| 05/22/2026 | Listing Price | $129,900 | N/A |

...

Listed by United Country Cozort Realty Inc., Norman Cozort

...

Listing Last updated 11/08/2026 10:02 AM CST. Some properties which appear for sale on this web site may subsequently have sold or may no longer be available.</content>
</result>

<result id="3">
<title>910 Mc 7097 Flippin, AR 72634 | MLS 1348447</title>
<url>https://www.district3.com/property-search/detail/122/1348447/910-mc-7097-flippin-ar-72634/</url>
<content>910 Mc 7097 Flippin, AR 72634 | MLS 1348447

 910 Mc 7097 Flippin, AR 72634

...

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

### Property Features 

 Lot Size 6 Acres 

 Lot Features City Lot, MobileHomeAllowed, Rolling Slope, Rural Lot, Subdivision, Wooded 

 Topography Rolling 

 Vegetation Wooded 

 Pasture Area 0.5 

 Wooded Area 5.5 

 Utilities Natural Gas Not Available, Electricity Available 

 Sewer Public Sewer, Septic Tank 

 Road Frontage Public Road 

 Road Surface Gravel 

 Zoning Residential

...

### Tax and Financial Info 

 Tax Annual Amount $33,477 Terms Conventional Disclosures Sellers Disclosure Not Available

...

## Price Change History

| Date | Old Price | New Price | Percent Change |
| --- | --- | --- | --- |
| 6/17/2026 | $129,900 | $119,900 | -7.7% |</content>
</result>

<result id="4">
<title>910 Mc 7097 Flippin, AR 72634</title>
<url>https://tomsrealestatestore.com/listings/910-mc-7097-flippin-ar-72634</url>
<content>910 Mc 7097 Flippin, AR 72634

...

## $119,900

| Active

# 910 Mc 7097

## Flippin, AR 72634

 151 

Days on Market

 1348447 

MLS#

 Land 

Structure

 Residential 

Zone

White River Retreat For Sale Enjoy the best of the Arkansas Ozarks on this nearly 7-acre retreat in Marion County, just one mile from the world-famous White River. Accessed by a well-maintained gravel road with a new driveway, this property is ready for immediate use. A dedicated RV pad includes 110/30/50-amp electric service, rural water, and sewer, making it easy to start enjoying the property right away. Additional improvements include two frost-free hydrants, private trails through the woods, and a large cleared building site with onsite septic and 200-amp electric service already in place. Fenced on two sides, this property offers privacy and seclusion while remaining only five minutes from Cotter, Walmart, restaurants, and other conveniences. Whether you're searching for a weekend camping retreat, a fishing getaway near the White River, or a future cabin or home site, this turn-key property is ready for your vision.

#### Property Details

Lot Features

City Lot, Mobile Home Allowed, None, Rolling Slope, Rural Lot, Subdivision, Wooded

Lot Description

City Lot, Mobile Home Allowed, None, Rolling Slope, Rural Lot, Subdivision, Wooded

Acres

0.0

Lot Size (sqft)

6.0

Property Type

Purchase

Property Subtype Additional

Land

Sewer Information

Public Sewer, Septic Tank

Utility Features

Natural Gas Not Available, Electricity Available

Subdivision

Stafford Acres

School District

Flippin

County

Marion

Region

Flippin

Original List Price

$129,900

Days on Market (Cumulative)

151

Taxes Annual

$33,477

MLS #

1348447

Property Subtype

Land

Parcel Number

526-00002-003

MLS #

1348447

Date Listed

May 22, 2026

Address

910 Mc 7097

##### Legal

Notice: This listing is provided by Arkansas One MLS (AOMLS). The information contained in this listings has not been verified by us or the MLS and should be verified by the parties interested.

Last Updated: Oct 21, 2026 7:04 AM. Source: AOMLS

Listing Broker: United Country Cozort Realty Inc.; Norman Cozort; ucmarketing03@gmail.com</content>
</result>

<result id="5">
<title>910  Mc 7097 , Flippin, AR | MLS# 1348447 | G4 Real Estate</title>
<url>https://guiding4realestate.com/ar-real-estate/flippin/910-mc-7097-mls-1348447</url>
<content>## Lot/Land for Sale: 910 Mc 7097, Flippin, AR 72634 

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

View Virtual Tour at tour.nwarealtors.org

## Lot & Building Features

Sewer Septic Tank, Public Sewer

## Price History of 910 Mc 7097, Flippin, AR

| Date | Name | Price | Difference |
| --- | --- | --- | --- |
| 06/17/2026 | Price Adjustment | $119,900 | 7.70% |
| 05/22/2026 | Listing Price | $129,900 | N/A |</content>
</result>
---


### Turn 183 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [16471 US HWY 20-26 Hwy, Casper, WY 82604 - MLS# 20263876 - Coldwell Banker](https://www.coldwellbanker.com/wy/casper/16471-us-hwy-2026-hwy/lid-P00800000HF9BTCsjuqpfRTIYYfKkCqcgzLrnLC7)
2. [16471 US HWY 20-26 Hwy, Casper, 82604](https://www.forefrontrealtors.com/property/20263876/)
3. [16471 Highway 20, Casper, WY 82604 | MLS #20263876](https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/)
4. [16471 Us Highway 20 Hwy #26, Casper, WY 82604 | MLS #20263876 | Zillow](https://www.zillow.com/homedetails/16471-Us-Highway-20-Hwy-26-Casper-WY-82604/464318203_zpid/)
5. [16471 Us Hwy 20-26, Casper, WY 82604 | MLS 20263876 | Listing Information | Berkshire Hathaway HomeServices Preferred Real Estate Group | Berkshire Hathaway HomeServices Preferred Real Estate Group](https://global.bhhs.com/homes-for-sale/16471-Us-Hwy-20-26-Casper-WY-82604-436791482)

Synthesis:
Yes. 16471 US Highway 20-26, Casper, WY 82604 (MLS 20263876) is active and listed at $240,000. It is a 40-acre rural property with RV hook-ups, water/septic systems, a shooting range, and storage/workshop facilities. [1][2]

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

...

Foundation

...

Interior Features

Home Protection, Walk In Closets

Lot Size

1,742,400</content>
</result>

<result id="3">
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

...

Taxes and HOA Information

- Tax Tract Number: 2025
- Taxes: 298

- HOA: No

...

Lot Information

- Lot Dimensions: 1742400
- # of Acres: 40.0

- Lot Size SQ FT Range: 15001 PLUS SQ FT

...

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

For completeness, we often displays two records for one sale: the MLS record and the public record.</content>
</result>

<result id="4">
<title>16471 Us Highway 20 Hwy #26, Casper, WY 82604 | MLS #20263876 | Zillow</title>
<url>https://www.zillow.com/homedetails/16471-Us-Highway-20-Hwy-26-Casper-WY-82604/464318203_zpid/</url>
<content># 16471 Us Highway 20 Hwy #26, Casper, WY 82604

1 beds

0 baths

-- sqft

Est.:

$1,574/mo

Single Family Residence Built in ---- 40 Acres Lot $--
...
Property taxes

$170
- Home insurance

$105
- HOA fees

$0</content>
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

Welcome to this exceptional 40-acre, fully fenced property offering unmatched privacy and functionality. Only 12 miles out of town! This land is already set up with 200 amp power, electricity, a water holding tank, a pressure water system, and a septic system featuring three sewer hook-ups - an ideal setup for multiple RVs or future building opportunities. Additional power convenience includes a 50-amp RV hook-up along with three 30-amp hook-ups. Enjoy your own private 300-yard shooting range, surrounded by open space, and newly growing trees adding future shade and beauty across the acreage. An automatic gated entrance provides secure access, while the on-site garage/shed and workshop deliver great storage and workspace options. A sprinkler system is also installed for added convenience. Whether you're looking for a recreational retreat, a place to build your dream home, or a well-equipped off-grid setup, this property offers endless opportunity and turnkey amenities rarely found in a rural acreage this size.

...

#### Property Details 

 MLS# 20263876 Property Type Single Family, Cottage Bedrooms 1 County Natrona 

 Lot Size 40 Acres 

 Construction Wood Siding Sewer Holding Tank, Septic Tank 

 Development NO SUBDIVISION

...

: No Garage.

...

: Barn, Shed(s).

 Financial Considerations 

 Tax Amount $298</content>
</result>
---


### Turn 184 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [234 Lower Standing Rock Rd, Dover, TN, 37058 | Capstone Realty](https://www.choosecapstone.com/lots-land/rlt/3521011/234-lower-standing-rock-rd-dover-tn-37058)
2. [234 Lower Standing Rock Road, Dover, TN 37058 | BoldPorch.com](https://boldporch.com/tn/land-for-sale/dover/234-lower-standing-rock-road)
3. [234 Lower Standing Rock Rd, Dover, TN, 37058 | Capstone Realty](https://www.choosecapstone.com/website/RLT/3521011)
4. [234 Lower Standing Rock Rd, Dover, TN 37058 - MLS# 3521011 - Coldwell Banker](https://www.coldwellbanker.com/tn/dover/234-lower-standing-rock-rd/lid-P00800000HGAuRtCOTvYKbVMbZUDIEj7mtbA6hvu)
5. [234 Lower Standing Rock Rd, Dover, TN 37058, MLS# RTC3521011 - tnmtr](https://www.realty.com/land-listings/1073953756/234-Lower-Standing-Rock-Rd-Dover-TN-37058)

Synthesis:
Yes. 234 Lower Standing Rock Rd, Dover, TN 37058 (MLS RTC3521011) is active and listed at $235,000 for 13.3 acres of residential-zoned land. [1][2][3]

Highlights:
<result id="1">
<title>234 Lower Standing Rock Rd, Dover, TN, 37058 | Capstone Realty</title>
<url>https://www.choosecapstone.com/lots-land/rlt/3521011/234-lower-standing-rock-rd-dover-tn-37058</url>
<content># 234 lower standing rock rd, dover, TN 37058 Sold on 

- $235,000
- 0 Bed Beds
- 0 Bath Baths
- Sqft Sqft
- Type lots/land
- Active
- MLS# 3521011

- Open House
- New Listing
- Price Reduced$10,000
- Virtual Tour
- Active

...

Forget the headache of starting from scratch—the costly utility work has already ... All Utilities On-Site: Power is already on the lot, along with a pre-existing well and a septic system.

...

### General

- Property Type: Lots/Land
- Status: Active
- MLS#: 3521011
- List Price: $235,000
- List Date: 08/23/2026
- County: Stewart County, TN
- Subdivision: n/a
- Lot Description: Hilly, Level, Sloped, Wooded
- Directions: Start: Head south from the main traffic light in Dover on US-79 S / Dover Road. Turn Left: Turn left onto TN-232 S. Turn Right: Continue on TN-232 S for about 2.1 miles, then take a right turn onto Lower Standing Rock Road. 234 will be on the right.</content>
</result>

<result id="2">
<title>234 Lower Standing Rock Road, Dover, TN 37058 | BoldPorch.com</title>
<url>https://boldporch.com/tn/land-for-sale/dover/234-lower-standing-rock-road</url>
<content>## Want to walk the land?

For Sale↓ 4%

1 / 68

$235,000

$17,670 / acre · 78 days on market

# 234 Lower Standing Rock Road

Dover, TN 37058

13.3

Acres

Residential Zoning

Zoning

Hilly, Level, Slo…

Terrain

For Sale↓ 4% Price Reduced

# 234 Lower Standing Rock Road

Dover, TN 37058

13.3 Acres Zoned Residential Zoning Hilly, Level, Sloped, Wooded

$235,000

$17,670 / acre · 78 days on market

All 68 photos

Typically replies within 15 minutes

$235,000

## Land highlights

Price Reduced 4% From $245,000 13.3-Acre Lot In Dover Zoned Residential Zoning Zoning Hilly, Level, Sloped, Wooded Terrain County Road Road frontage

...

All Utilities On-Site: Power is already on the lot, along with a pre-existing well and a septic system.

...

Listing Provided By: Dennis Jolley, Mossy Oak Properties, Tennessee Land & Farm, LLC · 6158798282 · Source: Realtracs · MLS#: RTC3521011

...

### Price history

Source: Realtracs

1. Aug 23, 2026

Listed for sale

$245,000
2. Nov 4, 2026

Price cut

Current

$235,000

−$10,000 · −4.1%

Recently price reduced since listing — 78 days on market.

...

Listed on BoldPorch since Aug 23, 2026. Listing information last updated Nov 4, 2026.

Listings provided by

Realtracs</content>
</result>

<result id="3">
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

-1 More Schedule

- Price Reduced$10,000

## Property Description

 The Ultimate Sportsman’s Retreat & Ready-to-Build Canvas in Dover, TN! Whether you are looking for an outstanding hunting camp, a weekend RV getaway, or a fully prepped site to build your dream home, this property at 234 Lower Standing Rock Road checks every single box. Nestled in the heart of Stewart County, this land offers the perfect blend of rugged outdoors and modern convenience latterly second from Kentucky Lake! The property is 13.3 Property Highlights & Amenities This lot is fully equipped and ready for immediate use. Forget the headache of starting from scratch—the costly utility work has already been done for you! All Utilities On-Site: Power is already on the lot, along with a pre-existing well and a septic system. High-Speed Fiber Internet: Work remotely or stream your favorite shows straight from the woods. Two RV Hookups: Bring the campers! Perfect for hosting friends, setting up a hunting basecamp, or living comfortably while you build or renovate. Existing Garage: Plenty of room to store your boat, ATVs, and outdoor gear securely. 10x20 Building: Features an unfinished interior, offering a blank slate to create a bunkhouse, workshop, or customized storage shed. Outstanding Hunting: The property itself boasts phenomenal hunting right out your back door, teeming with local wildlife.

...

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

<result id="4">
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

MLS#

Source:

NASHVILLE

# About This Land

234 Lower Standing Rock Rd

The Ultimate Sportsman’s Retreat & Ready-to-Build Canvas in Dover, TN! Whether you are looking for an outstanding hunting camp, a weekend RV getaway, or a fully prepped site to build your dream home, this property at 234 Lower Standing Rock Road checks every single box. Nestled in the heart of Stewart County, this land offers the perfect blend of rugged outdoors and modern convenience latterly second from Kentucky Lake! The property is 13.3 Property Highlights & Amenities This lot is fully equipped and ready for immediate use. Forget the headache of starting from scratch—the costly utility work has already been done for you! All Utilities On-Site: Power is already on the lot, along with a pre-existing well and a septic system. High-Speed Fiber Internet: Work remotely or stream your favorite shows straight from the woods. Two RV Hookups: Bring the campers! Perfect for hosting friends, setting up a hunting basecamp, or living comfortably while you build or renovate. Existing Garage: Plenty of room to store your boat, ATVs, and outdoor gear securely. 10x20 Building: Features an unfinished interior, offering a blank slate to create a bunkhouse, workshop, or customized storage shed. Outstanding Hunting: The property itself boasts phenomenal hunting right out your back door, teeming with local wildlife. Unmatched Proximity to World-Class Recreation If you love the water and the outdoors, you couldn't ask for a better location. You are perfectly positioned to take advantage of Tennessee's best recreational hotspots: Kentucky Lake & Lake Barkley: Located just over a mile away, providing endless opportunities for world-class fishing, boating, and watersports. The town of Dover itself sits directly on the waters of Lake Barkley. Land Between the Lakes: The southern entrance to this massive national recreation area is only about 6 miles away, offering incredible hiking, horseback riding, wildlife viewing, and OHV trails. Explore Kentucky Lake and Paris Landing State Park.

# Land Facts

Description/Design:

Land

Lot Size (Acres)

13.30

MLS #:

Last Updated:

August 28, 2026, 04:46 PM

Added:

6 day(s) ago

Price:

$245,000</content>
</result>

<result id="5">
<title>234 Lower Standing Rock Rd, Dover, TN 37058, MLS# RTC3521011 - tnmtr</title>
<url>https://www.realty.com/land-listings/1073953756/234-Lower-Standing-Rock-Rd-Dover-TN-37058</url>
<content>234 Lower Standing Rock Rd, Dover, TN 37058, MLS# RTC3521011 - tnmtr

 See all 68 photos StreetView 

 Active 

 

$235,000

# 234 Lower Standing Rock RD, Dover, TN 37058 

The Ultimate Sportsmans Retreat & Ready-to-Build Canvas in Dover, TN! Whether you are looking for an outstanding hunting camp, a weekend RV getaway, or a fully prepped site to build your dream home, this property at 234 Lower Standing Rock Road checks every single box. Nestled in the heart of Stewart County, this land offers the perfect blend of rugged outdoors and modern convenience latterly second from Kentucky Lake! The property is 13.3 Property Highlights & Amenities This lot is fully equipped and ready for immediate use. Forget the headache of starting from scratchthe costly utility work has already been done for you! All Utilities On-Site: Power is already on the lot, along with a pre-existing well and a septic system. High-Speed Fiber Internet: Work remotely or stream your favorite shows straight from the woods. Two RV Hookups: Bring the campers! Perfect for hosting friends, setting up a hunting basecamp, or living comfortably while you build or renovate. Existing Garage: Plenty of room to store your boat, ATVs, and outdoor gear securely. 10x20 Building: Features an unfinished interior, offering a blank slate to create a bunkhouse, workshop, or customized storage shed. Outstanding Hunting: The property itself boasts phenomenal hunting right out your back door, teeming with local wildlife. Unmatched Proximity to World-Class Recreation If you love the water and the outdoors, you couldn't ask for a better location. You are perfectly positioned to take advantage of Tennessee's best recreational hotspots: Kentucky Lake & Lake Barkley: Located just over a mile away, providing endless opportunities for world-class fishing, boating, and watersports. The town of Dover itself sits directly on the waters of Lake Barkley. Land Between the Lakes: The southern entrance to this massive national recreation area is only about 6 miles away, offering incredible hiking, horseback riding, wildlife viewing, and OHV trails. Explore Kentucky Lake and Paris Landing State Park.

 Listing By: Christopher (Chris) Dowdy - Mossy Oak Properties Clarksville, TN Land & Farm 

- MLS# RTC3521011
- Date Listed 08/23/2026 
- Days on Realty 50 Days 
- Bedrooms - 
- Bathrooms
- Lot Size 13.3 acres (579,348 sq. ft) 
- Subdivision n/a 
- County Stewart County, TN 

## Exterior / Lot Features

- Roof -
- Lot Size Acres 13.30 
- Lot Size SQFT 579,348.00 
- Lot Features Hilly, Level, Sloped, Wooded 

### Directions

Start: Head south from the main traffic light in Dover on US-79 S / Dover Road. Turn Left: Turn left onto TN-232 S. Turn Right: Continue on TN-232 S for about 2.1 miles, then take a right turn onto Lower Standing Rock Road. 234 will be on the right.

## Financial Considerations

- Tax Amount $520
- Terms Cash, Conventional, FHA, VA Loan

...

234 Lower Standing Rock Rd has been listed on Realty.com since Sun August 23, 2026</content>
</result>
---


### Turn 185 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [1020 Rhodes Rd, Bybee, TN 37713 - MLS# 1331237 - Coldwell Banker](https://www.coldwellbanker.com/tn/bybee/1020-rhodes-rd/lid-P00800000H3xbksxZa9NMB43PXwdUKl6HKeQRfs7)
2. [1020 Rhodes Rd, Bybee Property Listing: MLS® #1331237](https://www.youngmarketinggroup.com/listing/1331237-1020-rhodes-rd-bybee-tn-37713/)
3. [1020 Rhodes Rd, Bybee, TN 37713 | MLS #1331237](https://www.compass.com/homedetails/1020-Rhodes-Rd-Bybee-TN-37713/TKGWU_pid/)
4. [Just Listed 1020 Rhodes Rd, Bybee, 37713, 1331237](https://www.lovetoliveinknoxville.com/property-search/detail/145/1331237/1020-rhodes-rd-bybee-tn-37713/)
5. [1020 Rhodes Rd, Bybee, TN 37713, MLS# 1331237 - tnknox](https://www.realty.com/land-listings/1056640952/1020-Rhodes-Rd-Bybee-TN-37713)

Synthesis:
Yes. 1020 Rhodes Rd, Bybee, TN 37713 (MLS #1331237) is active as of November 2026, listed at $145,000 for 5.39 acres of land with well, septic, water softener, 50-amp power, and a storage building. [1][2]

Highlights:
<result id="1">
<title>1020 Rhodes Rd, Bybee, TN 37713 - MLS# 1331237 - Coldwell Banker</title>
<url>https://www.coldwellbanker.com/tn/bybee/1020-rhodes-rd/lid-P00800000H3xbksxZa9NMB43PXwdUKl6HKeQRfs7</url>
<content>1020 Rhodes Rd, Bybee, TN 37713 - MLS# 1331237 - Coldwell Banker

 Local Realty Service Provided By: Coldwell Banker Bisceglia Realty and Auction Co.

See 12 photos

1020 Rhodes Rd, 

Bybee, TN 37713

# $145,000

Bed

Bath

Sq Ft

# 5.39

Acres (Lot)

# Land

Active

Listed by

Barbara Sell

Twin Lakes Realty & Auction

865-397-3540

Last updated:

November 22, 2026, 03:38 PM

MLS#

1331237

Source:

TN KAAR

# About This Land

1020 Rhodes Rd

5.39 unrestricted acres. Ideal spot to get away from the hustle & bustle - to enjoy the country air and laid-back lifestyle! This property will take your RV, camper, singlewide or tiny house! Close to several cities and attractions and interstates. Land improvements include well, septic, water softener system, 50 amp power and storage building. Flat areas are located at the base of the property and at the upper portion of the property. Land only with improvements is being sold at 145,000. Seller is offering the sale of a 42.5 ft 2023 Coachman Chapparal RV with a retail value of $85,000 to be sold with the land at a discount price of 215,000 for both land and RV. Privacy abounds with this property but still close to Newport and Morristown and I-81. Great recreational property!</content>
</result>

<result id="2">
<title>1020 Rhodes Rd, Bybee Property Listing: MLS® #1331237</title>
<url>https://www.youngmarketinggroup.com/listing/1331237-1020-rhodes-rd-bybee-tn-37713/</url>
<content>Ideal spot to get away from the hustle & bustle - to enjoy the country air and laid-back lifestyle! This property will take your RV, camper, singlewide or tiny house! Close to several cities and attractions and interstates. Land improvements include well, septic, water softener system, 50 amp power and storage building. Flat areas are located at the base of the property and at the upper portion of the property. Land only with improvements is being sold at 145,000. Seller is offering the sale of a 42.5 ft 2023 Coachman Chapparal RV with a retail value of $85,000 to be sold with the land at a discount price of 215,000 for both land and RV. Privacy abounds with this property but still close to Newport and Morristown and I-81. Great recreational property!

## Features of 1020 Rhodes Rd 

| MLS® # | 1331237 |
| --- | --- |
| Price | $145,000 |
| Acres | 5.39 |
| Status | Active |</content>
</result>

<result id="3">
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

### Property Details

- Taxes: $211 / year
- MLS Type: Lots & Acreage
- County: Cocke County
- Zoning Description: Other, Zoned Residential

...

Location and General Information

- City: Bybee
- County Or Parish: Cocke County - 39

- Directions: FR Dandridge, 1-40N, I-81N to Exit 12, Rt 160 Enka Hwy follow 160 to L onto Airport Rd, R onto Knob Creek Rd. L onto Rhodes Rd (Gravel). Property on R see sign.
- Latitude: 36.092314
- Longitude: -83.114364

...

- Postal Code: 37713

...

- Possession: At Closing

...

## Property History for 1020 Rhodes Road

| Date | Event & Source | Price | Appreciation |
| --- | --- | --- | --- |
| Aug 20, 2026 | Price Change KAARMLS #1331237 | $145,000 | — |
| Jun 24, 2026 | Price Change KAARMLS #1331237 | $147,500 | — |
| Mar 24, 2026 | Price Change KAARMLS #1331237 | $150,000 | — |
| Mar 3, 2026 | Listed (Active) KAARMLS #1331237 | $155,000 | — |

...

| Date | Event & Source | Price |
| --- | --- | --- |
| 08/20/2026 | Price Change KAARMLS #1331237 | $145,000 |
| 06/24/2026 | Price Change KAARMLS #1331237 | $147,500 |
| 03/24/2026 | Price Change KAARMLS #1331237 | $150,000 |
| 03/03/2026 | Listed (Active) KAARMLS #1331237 | $155,000 |</content>
</result>

<result id="4">
<title>Just Listed 1020 Rhodes Rd, Bybee, 37713, 1331237</title>
<url>https://www.lovetoliveinknoxville.com/property-search/detail/145/1331237/1020-rhodes-rd-bybee-tn-37713/</url>
<content>Just Listed 1020 Rhodes Rd, Bybee, 37713, 1331237

...

FOR SALE: 1020 Rhodes Rd Bybee TN 37713 | 1331237 |$145,000| Call Christine (865) 205-8789 for a TOUR!

 Active 

 $145,000 -6.5% 

# 1020 Rhodes Rd Bybee, TN 37713 

 Mobile Home Property Type 

 5.39 Acres 

 Cocke County 

#### Listing Office

 Office Twin Lakes Realty & Auction

 5.39 unrestricted acres. Ideal spot to get away from the hustle & bustle - to enjoy the country air and laid-back lifestyle! This property will take your RV, camper, singlewide or tiny house! Close to several cities and attractions and interstates. Land improvements include well, septic, water softener system, 50 amp power and storage building. Flat areas are located at the base of the property and at the upper portion of the property. Land only with improvements is being sold at 145,000. Seller is offering the sale of a 42.5 ft 2023 Coachman Chapparal RV with a retail value of $85,000 to be sold with the land at a discount price of 215,000 for both land and RV. Privacy abounds with this property but still close to Newport and Morristown and I-81. Great recreational property! 

 MLS # 1331237 Monthly HOA N/A On Site 266 Days Last Updated 11/9/2026

...

## Property Details

### Community Information 

 Address 1020 Rhodes Rd, Bybee, TN 37713 Area Cocke County - 39 County Cocke City Bybee Zip Code 37713 Neighborhood Cocke County - 39 

### Property Features 

 Lot Size 234,788 Sq. Ft. / 5.39 Acres 

 Lot Dimensions 341x448x226xx471x346 

 Lot Features Private, Rolling, Wooded, Rolling Slope, Level 

 View Country Setting, Mountain View, Wooded 

 Improvements Driveway, Septic Installed, Utilities on Site, RV Parking 

 Topography Level, Partially Cleared, Rolling 

 Road Frontage County Road, Gravel 

 Directions FR Dandridge, 1-40N, I-81N to Exit 12, Rt 160 Enka Hwy follow 160 to L onto Airport Rd, R onto Knob Creek Rd. L onto Rhodes Rd (Gravel). Property on R see sign. 

### Tax and Financial Info 

 Tax Annual Amount $210.56 Listing Terms Cash, Conventional, FHA, New Loan New Financing Cash, Conventional, FHA, New Loan, USDA Loan 

## Price Change History

| Date | Old Price | New Price | Percent Change |
| --- | --- | --- | --- |
| 3/24/2026 | $155,000 | $150,000 | -3.2% |
| 6/24/2026 | $150,000 | $147,500 | -1.7% |
| 8/20/2026 | $147,500 | $145,000 | -1.7% |

...

Listing Information Last Updated 11/9/2026</content>
</result>

<result id="5">
<title>1020 Rhodes Rd, Bybee, TN 37713, MLS# 1331237 - tnknox</title>
<url>https://www.realty.com/land-listings/1056640952/1020-Rhodes-Rd-Bybee-TN-37713</url>
<content>1020 Rhodes Rd, Bybee, TN 37713, MLS# 1331237 - tnknox

 See all 12 photos StreetView 

 Active 

 

$145,000

# 1020 Rhodes RD, Bybee, TN 37713 

5.39 unrestricted acres. Ideal spot to get away from the hustle & bustle - to enjoy the country air and laid-back lifestyle! This property will take your RV, camper, singlewide or tiny house! Close to several cities and attractions and interstates. Land improvements include well, septic, water softener system, 50 amp power and storage building. Flat areas are located at the base of the property and at the upper portion of the property. Land only with improvements is being sold at 145,000. Seller is offering the sale of a 42.5 ft 2023 Coachman Chapparal RV with a retail value of $85,000 to be sold with the land at a discount price of 215,000 for both land and RV. Privacy abounds with this property but still close to Newport and Morristown and I-81. Great recreational property!

 Listing By: Barbara Sell - Twin Lakes Realty & Auction 

- MLS# 1331237
- Date Listed 03/03/2026 
- Days on Realty 259 Days 
- Bedrooms - 
- Bathrooms
- Lot Size 5.39 acres (234,788 sq. ft) 
- County Cocke County - 39

...

### Directions

FR Dandridge, 1-40N, I-81N to Exit 12, Rt 160 Enka Hwy follow 160 to L onto Airport Rd, R onto Knob Creek Rd. L onto Rhodes Rd (Gravel). Property on R see sign.

...

## Property Change History

 20 Aug 2026 

 Property description updated with new details 

View Changes

#### Previous Description:

 5.39 unrestricted acres located in Bybee, TN. Land improvements include well, septic, water softener system, 50 amp power and storage building. Flat areas are located at the base of the property and at the upper portion of the property. Land only with improvements is being sold at 147,500. Seller is offering the sale of a 42.5 ft 2023 Coachman Chapparal RV with a retail value of $85,000 to be sold with the land at a discount price of 217,500 for both land and RV. Privacy abounds with this property but still close to Newport and Morristown and I-81.

...

#### Updated Description: 

 5.39 unrestricted acres. ... Land only with improvements is being sold at 145,000.

...

20 Aug 2026 

 List Price decreased from $147,500 to $145,000 

 24 Jun 2026 

 Property Lot Features updated 

 Rolling Slope, Private, Wooded → Private, Rolling, Wooded, Rolling Slope 

 24 Jun 2026 

 List Price decreased from $150,000 to $147,500 

 24 Jun 2026

...

This content last refreshed on 2026-11-17 09:23:58. Some properties which appear for sale on this web site may subsequently have sold or may no longer be available.</content>
</result>
---


### Turn 186 (Function)
[tool_response]
# Content from https://usdaproperties.com/property/mo/64504/7342428923/

Page image: https://ap.rdcpix.com/00dd716c7d270eb789a25e2163dcdcbbl-m544580080x.jpg

8400 SE King Hill Rd, Saint Joseph, MO 64504 — USDA Eligible

# 8400 SE King Hill Rd

Saint Joseph, MO 64504

 

$99,900

8400 SE King Hill Rd, Saint Joseph, MO

✓ USDA Eligible$0 down payment may be available

📅 Listed 2026-10-18

## Why USDA?

- $0 down payment
- Competitive interest rates
- Low & no-PMI programs
- Flexible credit options

2 Bedrooms 1 Bathrooms 896 Sq Ft

## About This Property

COUNTRY CHARM WITH ENDLESS POTENTIAL! Looking for your own little slice of paradise? This charming 2-bedroom, 1 bath bungalow sits on 1.66 acres MOL just outside of town, offering the perfect combination of country living and convenient access to town amenities. With a little vision and TLC, this fixer-upper could be transformed into the cozy country retreat you've been dreaming of. The property also features a detached garage, providing additional storage or workspace. Whether you are looking for an investment, project or a place to call your own, this property is full of possibilities! Bring your ideas, roll up your sleeves and turn this diamond in the rough into your very own slice of paradise! ***PROPERTY IS BEING SOLD AS-IS

## Price analysis

Asking price$99,900 ▼ $57,396 36.5% below the average estimate Avg. estimated value$157,296

| Source | Estimate | Range | As of |
| --- | --- | --- | --- |
| Cotality™ | $155,200 | $136,400–$174,100 | 2026-10-05 |
| Collateral Analytics | $218,000 | $124,300–$311,700 | 2026-10-14 |
| Quantarium | $98,687 | $69,080–$128,293 | 2026-10-21 |

### Projected value over the next 12 months · Cotality™

2026-11 2027-10

Monthly forecast 12 months

| Month | Est. value |
| --- | --- |
| 2026-11 | $156,776 |
| 2026-12 | $156,659 |
| 2027-01 | $155,120 |
| 2027-02 | $154,367 |
| 2027-03 | $156,242 |
| 2027-04 | $158,169 |
| 2027-05 | $158,127 |
| 2027-06 | $158,693 |
| 2027-07 | $159,275 |
| 2027-08 | $158,141 |
| 2027-09 | $156,681 |
| 2027-10 | $157,662 |

Automated value estimates from third-party providers — not appraisals, and often less reliable for rural homes with few comparable sales. For informational purposes only.

## Property Details

Type
: Single Family
Lot size
: 1.66 acre lot
Price / sq ft
: $111
Garage
: 1-car
Annual tax
: $696
ZIP code
: 64504

Features

### Bedrooms

- Bedrooms: 2
- Bedroom 1 Level: Main
- Bedroom 2 Level: Main

### Other Rooms

- Total Rooms: 3
- Basement Features: Unfinished
- Basement Description: Unfinished

### Bathrooms

- Total Bathrooms: 1.00
- Full Bathrooms: 1
- Bathroom 1 Level: Main

### Heating and Cooling

- Cooling Features: Electric
- Heating Features: Forced Air
- Heating: Yes

### Land Info

- Lot Description: Level
- Lot Size Acres: 1.66
- Lot Size Square Feet: 72310

### Garage and Parking

- Garage Spaces: 1
- Garage Description: Detached
- Parking Features: Detached

### Homeowners Association

- Association: No
- Calculated Total Monthly Association Fees: 0

### Other Property Info

- Coming Soon Date: 10/17
- Annual Tax Amount: 696
- Source Listing Status: Active
- County: Buchanan
- Directions: KING HILL ROAD TO SE KING HILL ROAD-FOLLOW TO PROPERTY ON THE WEST SIDE OF THE ROAD.
- Ownership: Estate/Trust
- Source Property Type: Residential
- Area: 1131 - Buchanan Co SW-N=I-36;S=Co Line;E=I-29;W=M
- Source Neighborhood: 1131 - Buchanan Co SW-N=I-36;S=Co Line;E=I-29;W=M
- Parcel Number: 11-3.0-07-000-000-040.000
- Property Subtype: Single Family Residence

### Building and Construction

- Total Square Feet Living: 896
- Year Built: 1930
- Above Grade Finished Area: 896
- BelowGradeFinishedArea: 0
- Construction Materials: Frame
- Direction Faces: East
- Floor Plan: Bungalow
- Property Age: 96
- Roof: Composition
- Total Above Grade Sqft Area: 896
- Total Area Sqft: 896
- Year Built Details: 76-100 Years

### Utilities

- Water Source: City/Public - Verify

Nearby schools 4

- Assigned Hosea Elementary School · elementary · Grades K-5 · public · 1.6 mi · GreatSchools 5/10 · 422 students
- Assigned Benton High School · high · Grades 9-12 · public · 2.1 mi · GreatSchools 4/10 · 682 students
- Assigned Spring Garden Middle School · middle · Grades 6-8 · public · 2.6 mi · GreatSchools 5/10 · 404 students
- St James School · elementary, middle · Grades K-8 · private · 2.1 mi · GreatSchools parents 5/5 · 99 students

Assigned marks the school this home is zoned to attend. GreatSchools overall ratings run 1–10 (higher is better); where no overall rating is published, a GreatSchools parent rating (1–5) is shown instead. Schools with neither — often private schools — are listed without one.

Tax history 13 years

| Year | Assessment | Annual tax |
| --- | --- | --- |
| 2025 | $11,050 | $696 |
| 2024 | $11,050 | $668 |
| 2023 | $10,590 | $608 |
| 2022 | $10,460 | $605 |
| 2021 | $10,460 | $608 |
| 2020 | $10,460 | $605 |
| 2019 | $10,460 | $594 |
| 2018 | $10,460 | $531 |
| 2017 | $10,460 | $487 |
| 2016 | $10,460 | $485 |
| 2015 | $10,460 | $472 |
| 2014 | $10,460 | $541 |
| 2008 | $10,460 | $527 |

Price history 1 event

| Date | Event | Price |
| --- | --- | --- |
| 2026-10-18 | Listed | $99,900 |

Listed by TAMMY O'MEARA-CHAMBERS Top Property Realty, LLC

Request a tour or ask a question — a local agent will reach out.

8400 SE King Hill Rd, Saint Joseph, MO

### Turn 187 (Function)
[tool_response]
# Content from https://usdaproperties.com/property/va/24520/5949204708/

Page image: https://ap.rdcpix.com/1c4c963a8a2e02c9b1ca3d1536197104l-m887687502x.jpg

16077 Philpott Rd, Alton, VA 24520 — USDA Eligible

# 16077 Philpott Rd

Alton, VA 24520

 

$59,900

16077 Philpott Rd, Alton, VA

✓ USDA Eligible$0 down payment may be available

📅 Listed 2026-08-12

## Why USDA?

- $0 down payment
- Competitive interest rates
- Low & no-PMI programs
- Flexible credit options

## About This Property

6.78 acres in Halifax County. No restrictions. No HOA. Nobody watching, nobody writing you letters. This isn't raw land. Well's in. Septic's in, rated for a 3-bedroom. Electric service is installed. Three natural springs on the property. That's roughly $50K of infrastructure you don't have to build from scratch. Minutes from Virginia International Raceway. Build a shop, work on projects, park trailers, host weekends. The county stays out of your way. Mix of cleared space and mature woods. The current mobile home comes off the property before closing. You start with a clean slate. Drop a mobile home, build a cabin, build a real house, or just keep it as a weekend getaway near VIR. Your call, not somebody's covenant. Halifax County still lets you breathe. Land with the heavy lifting already done rarely comes up at this price per acre.

## Price analysis

Asking price$59,900 ▼ $17,917 23.0% below the average estimate Avg. estimated value$77,817

| Source | Estimate | Range | As of |
| --- | --- | --- | --- |
| Collateral Analytics | $79,000 | $64,000–$94,000 | 2026-05-15 |
| Cotality | $74,900 | $52,400–$97,400 | 2026-05-05 |
| Quantarium | $79,551 | $66,822–$92,279 | 2026-06-03 |

### Projected value over the next 8 months · Quantarium

2026-11 2027-06

Monthly forecast 8 months

| Month | Est. value |
| --- | --- |
| 2026-11 | $79,133 |
| 2026-12 | $79,034 |
| 2027-01 | $78,752 |
| 2027-02 | $79,098 |
| 2027-03 | $79,414 |
| 2027-04 | $79,820 |
| 2027-05 | $80,071 |
| 2027-06 | $80,293 |

Automated value estimates from third-party providers — not appraisals, and often less reliable for rural homes with few comparable sales. For informational purposes only.

## Property Details

Type
: Land
Lot size
: 6.78 acre lot
Annual tax
: $170
ZIP code
: 24520

Features

### Land Info

- Lot Dimensions Source: Acres
- Lot Size Acres: 6.78
- Lot Size Square Feet: 295337

### Other Property Info

- Source Listing Status: Active
- County: Halifax
- Source Property Type: Land
- Area: Halifax
- Source Neighborhood: Halifax
- Property Subtype: Unimproved Land

### Utilities

- Cable Available
- Septic System
- Underground Electric
- Well Exists

### Building and Construction

- Property Age: 0

Nearby schools 3

- Assigned Cluster Springs Elementary School · elementary · Grades K-5 · public · 12.1 mi · GreatSchools 7/10 · 547 students
- Assigned Halifax County Middle School · middle · Grades 6-8 · public · 15.3 mi · GreatSchools 4/10 · 925 students
- Assigned Halifax County High School · high · Grades 9-12 · public · 16 mi · GreatSchools 3/10 · 1,397 students

Assigned marks the school this home is zoned to attend. GreatSchools overall ratings run 1–10 (higher is better); where no overall rating is published, a GreatSchools parent rating (1–5) is shown instead. Schools with neither — often private schools — are listed without one.

Tax history 18 years

| Year | Assessment | Annual tax |
| --- | --- | --- |
| 2025 | $34,029 | $170 |
| 2023 | $34,079 | $170 |
| 2022 | $34,279 | $171 |
| 2021 | $35,729 | $178 |
| 2020 | $35,729 | $178 |
| 2019 | $35,749 | $178 |
| 2018 | $35,749 | $171 |
| 2017 | $35,749 | $171 |
| 2016 | $35,749 | $171 |
| 2015 | $35,749 | $171 |
| 2014 | $35,749 | $164 |
| 2013 | $34,249 | $154 |
| 2012 | $28,092 | $126 |
| 2011 | $30,899 | $132 |
| 2010 | $30,899 | $132 |
| 2009 | $28,092 | $123 |
| 2008 | $28,092 | $123 |
| 2006 | | $88 |

Price history 3 events

| Date | Event | Price |
| --- | --- | --- |
| 2026-04-20 | Listed | $79,900 |
| 2026-03-26 | Listing removed | $0 |
| 2025-08-15 | Listed | $79,900 |

Listed by Adam M. Stinespring Keller Williams Lynchburg

Request a tour or ask a question — a local agent will reach out.

16077 Philpott Rd, Alton, VA

✓ USDA Eligible$0 down payment may be available

📅 Listed 2026-08-12

### Turn 188 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [16845 Ethel Road, Jacksonville, FL 32218 - MLS 2159815 - Berkshire Hathaway HomeServices](https://www.bhhs.com/florida-network-realty-fl303/fl/16845-ethel-road-jacksonville-32218/pid-437399214)
2. [16845 ETHEL Road, Jacksonville, FL 32218 | MLS #2159815 | Berkshire Hathaway HomeServices Florida Network Realty](https://jhatin.floridanetworkrealty.com/realestate/details/100761052/16845-ethel-road-jacksonville-fl-32218)
3. [16845 Ethel Road, Jacksonville, FL 32218 | MLS # 2159815](https://www.floridaunitedrealtygroup.com/real-estate/16845-ethel-road-jacksonville-fl-32218/2159815/201758346)
4. [16845 ETHEL Road, Jacksonville, FL 32218 | MLS #2159815 | Zillow](https://www.zillow.com/homedetails/16845-Ethel-Rd-Jacksonville-FL-32218/44432981_zpid/)
5. [16845 Ethel Rd, Jacksonville, FL 32218 | MLS #2159815](https://www.compass.com/homedetails/16845-Ethel-Rd-Jacksonville-FL-32218/CRDOM_pid/)

Synthesis:
16845 Ethel Road, Jacksonville, FL 32218 (MLS 2159815) is an active $100,000 listing for 2.75 acres of cleared, unimproved land in the Ogilvie subdivision. It has existing septic and electric service, shared/private water access, and is zoned agricultural. The listing flags that dirt was added to wetlands, so verify wetland status and any required approvals during due diligence. [1][2][3]

Highlights:
<result id="1">
<title>16845 Ethel Road, Jacksonville, FL 32218 - MLS 2159815 - Berkshire Hathaway HomeServices</title>
<url>https://www.bhhs.com/florida-network-realty-fl303/fl/16845-ethel-road-jacksonville-32218/pid-437399214</url>
<content>16845 Ethel Road, Jacksonville, FL 32218 - MLS 2159815 - Berkshire Hathaway HomeServices

# 16845 Ethel Road Jacksonville, FL 32218 

 119,790 Sq. Ft., 2.75 acres lot size / Land 

{{listPriceUS ? listPriceUS : listPriceNoSuffix}}

{{listPriceUS ? listPriceUS : listPriceNoSuffix}}

$100,000 USD | 16845 Ethel | 0 bed | 0 

 1 TOTAL PHOTOS 

 Cleared and level lot ready for your new build. Property includes existing septic system and electric service already in place, offering a head start on development. Shared water access adds convenience and reduces upfront utility setup costs. Spacious, open layout provides flexibility for a home, mobile home, or investment structure. Quiet area with easy access to major roadways, yet tucked away for privacy. A prepared lot like this is hard to find; bring your plans and make it yours. It has been discovered that some dirt was added to the wetlands, Buyer to verify this during the due diligence period. 

 

## Liz Bobeck 

Sales Associate

 [email protected] Direct: (904) 210-6399 ((904)%20210-6399) 

## property details 

 Type Land 

 Status Active 

 County Duval 

 Lot Size 119,790 Sq. Ft., 2.8 acres 

 Listing Id 2159815 

 Listing Courtesy Of 

 Liz Bobeck - BERKSHIRE HATHAWAY HOMESERVICES FLORIDA NETWORK REALTY +1 (904) 388-5005 

 List Office Phone +1 (904) 388-5005 

 Subdivision Ogilvie 

##### Utility & Building Info

 Below Grade Finished Area 0 

 Price Per Sq Meter $0 

 Building Area Total 0 Sq. Ft. 

 Architectural Style Other 

## Price History

| date | event | price | source |
| --- | --- | --- | --- |
| 08/31/2026 08/31/2026 | Active | $100,000 | NEFMLS Northeast Florida (RealMLS) |
| 08/14/2026 08/14/2026 | Pending | $100,000 | NEFMLS Northeast Florida (RealMLS) |
| 08/12/2026 08/12/2026 | Active | $100,000 | NEFMLS Northeast Florida (RealMLS) |

 Berkshire Hathaway HomeServices Florida Network Realty, 4190 Belfort Rd. Ste. 475, Jacksonville, FL, 32216, (904) 296-6400 , [email protected]</content>
</result>

<result id="2">
<title>16845 ETHEL Road, Jacksonville, FL 32218 | MLS #2159815 | Berkshire Hathaway HomeServices Florida Network Realty</title>
<url>https://jhatin.floridanetworkrealty.com/realestate/details/100761052/16845-ethel-road-jacksonville-fl-32218</url>
<content># 16845 ETHEL Road Jacksonville, FL 32218

Vacant Land · 2.75 Acres

$100,000 Active 

- Joe Hatin, Vice President of Commercial Division
- Corporate Headquarters & Relocation Services
- Cell 904-669-5099
- Client Ratings:

## 16845 ETHEL Road Overview

Time on Site:
: 55 days
Visits:
: 278

Cleared and level lot ready for your new build. Property includes existing septic system and electric service already in place, offering a head start on development. Shared water access adds convenience and reduces upfront utility setup costs. Spacious, open layout provides flexibility for a home, mobile home, or investment structure. Quiet area with easy access to major roadways, yet tucked away for privacy. A prepared lot like this is hard to find; bring your plans and make it yours.

## 16845 ETHEL Road Facts & Features

- Type Vacant Land
- Lot 2.75 Acres

#### Association/HOA

- Association: No

#### Business Information

- Current Use: Agricultural

#### Location/Region

- Country: US
- County Or Parish: Duval
- MLS Area Major: 091-Garden City/Airport
- MLS Area Minor: 091-Garden City/Airport
- Subdivision Name: Ogilvie

#### Tax Information

- Tax Annual Amount: 378.39
- Tax Year: 2025

#### General Information

- Listing Terms: Cash,Conventional
- Parcel Number: 0196320250
- Property Sub Type: Unimproved Land
- Property Type: Land
- Senior Community: No

#### Beds/Baths

- Bathrooms Total: 0

#### Lot Information

- Lot Features: Agricultural,Cleared
- Lot Size Acres: 2.75
- Lot Size Area: 2.75
- Lot Size Square Feet: 119790.0
- Lot Size Units: Acres
- Road Surface Type: Asphalt
- Water Source: Private

#### Waterfront/View

- Waterfront: No

#### General Information

- Pool Private: No
- Sewer: Septic Tank
- Utilities: Electricity Connected,Water Connected

...

## 16845 ETHEL Road History

| Date | Event | Value | Agent |
| --- | --- | --- | --- |
| 8/29/2026 Source: North East Florida MLS | Status Change | Active | Liz Bobeck Listing Agent |
| 8/14/2026 Source: North East Florida MLS | Status Change | Active Under Contract | Liz Bobeck Listing Agent |
| 8/12/2026 Source: North East Florida MLS | Added to Database | August 12, 2026 | Liz Bobeck Listing Agent |</content>
</result>

<result id="3">
<title>16845 Ethel Road, Jacksonville, FL 32218 | MLS # 2159815</title>
<url>https://www.floridaunitedrealtygroup.com/real-estate/16845-ethel-road-jacksonville-fl-32218/2159815/201758346</url>
<content>16845 Ethel Road, Jacksonville, FL 32218 | MLS # 2159815

# 16845 ETHEL Road Jacksonville, FL 32218 

#### $100,000 

 Est. Mortgage --/mo 

 22 Days on Market 

Cleared and level lot ready for your new build. Property includes existing septic system and electric service already in place, offering a head start on development. Shared water access adds convenience and reduces upfront utility setup costs. Spacious, open layout provides flexibility for a home, mobile home, or investment structure. Quiet area with easy access to major roadways, yet tucked away for privacy. A prepared lot like this is hard to find; bring your plans and make it yours. It has been discovered that some dirt was added to the wetlands, Buyer to verify this during the due diligence period.

...

| Listing Id: | 2159815 |
| --- | --- |
| List Price: | $100,000 |
| Property Type: | Land |
| Property Sub Type: | Unimproved Land |
| Status: | Active |
| Tax Annual Amount: | $378 |
| Lot Size Square Feet: | 119,790.0 |
| Lot Size Acres: | 2.75 |
| Waterfront?: | No |
| City: | Jacksonville |
| County Or Parish: | Duval |
| Subdivision Name: | Ogilvie |
| Postal Code: | 32218 |
| List Agent Full Name: | ELISABETH A BOBECK |
| Lot Size Units: | Acres |
| State Or Province: | FL |
| Lot Features: | Agricultural, Cleared, Wetlands |
| Listing Terms: | Cash, Conventional |
| Utilities: | Electricity Connected, Water Connected |
| Sewer: | Septic Tank |
| Listing Contract Date: | 2026-08-12 |
| Lot Size Area: | 2.75 |
| Parcel Number: | 0196320250 |
| Possession: | Close Of Escrow |
| Current Use: | Agricultural |
| Documents Change Timestamp: | 2026-10-22T17:46:47Z |
| Directions: | Take Lem Turner Road to West on Right on Lannie Road. Turn Left on Ethel Road. Lot is on the Right. |
| MLS Area Major: | 091-Garden City/Airport |
| Road Surface Type: | Asphalt |
| MLS Area Minor: | 091-Garden City/Airport |
| Water Source: | Private |
| Zoning Description: | Agricultural |
| Tax Year: | 2025 |
| General Property Information Cdd Fee Yn: | No |
| General Property Information List Price Acre: | $36,363.64 |
| Approval Status: | Yes |
| General Property Information Pool Private Yn2: | No |
| General Property Information Water Body Access Yn2: | No |

 Listing Courtesy of: BERKSHIRE HATHAWAY HOMESERVICES FLORIDA NETWORK REALTY Listing Agent: ELISABETH A BOBECK 904-210-6399</content>
</result>

<result id="4">
<title>16845 ETHEL Road, Jacksonville, FL 32218 | MLS #2159815 | Zillow</title>
<url>https://www.zillow.com/homedetails/16845-Ethel-Rd-Jacksonville-FL-32218/44432981_zpid/</url>
<content>16845 ETHEL Road, Jacksonville, FL 32218 | MLS #2159815 | Zillow

Active

# 16845 ETHEL Road, Jacksonville, FL 32218

-- beds

0 baths

2.75 Acres

Unimproved Land Built in ---- 2.75 Acres Lot $109,100 Zestimate ® $--/sqft $-- HOA

## What's special</content>
</result>

<result id="5">
<title>16845 Ethel Rd, Jacksonville, FL 32218 | MLS #2159815</title>
<url>https://www.compass.com/homedetails/16845-Ethel-Rd-Jacksonville-FL-32218/CRDOM_pid/</url>
<content>16845 Ethel Rd, Jacksonville, FL 32218 | MLS #2159815

1/1

Active

$100,000

Est: $566/mo Get pre-approved

119,790 Lot Size 2.75 Acres

# 16845 Ethel Rd, Jacksonville, FL 32218

View listing location on map

home_work Land Property Type

resize 2.75 acres Lot Size

## Description

Cleared and level lot ready for your new build. Property includes existing septic system and electric service already in place, offering a head start on development. Shared water access adds convenience and reduces upfront utility setup costs. Spacious, open layout provides flexibility for a home, mobile home, or investment structure. Quiet area with easy access to major roadways, yet tucked away for privacy. A prepared lot like this is hard to find; bring your plans and make it yours.

...

59 days on Market

- Listed by: ELISABETH A BOBECK 904.210.6399 Liz.Bobeck@FloridaNetworkRealty.com • BERKSHIRE HATHAWAY HOMESERVICES FLORIDA NETWORK REALTY

Last updated: 08/29/2026 10:13 AM • Source: NEFMLS, MLS#: 2159815

## Location

Listing Courtesy of BERKSHIRE HATHAWAY HOMESERVICES FLORIDA NETWORK REALTY

...

### Property Details

- MLS Type: Land / Unimproved Land
- County: Duval County
- Senior Community YN: No
- Waterfront YN: No
- Subdivision Name: Ogilvie

### Building Information

- Lot Size: 2.75 AC

...

- Country: US
- Directions: Take Lem Turner Road to West on Right on Lannie Road. Turn Left on Ethel Road. Lot is on the Right.

- MLS Area Major: 091-Garden City/Airport
- City: Jacksonville
- State: FL
- Postal Code: 32218
- County: Duval
- Latitude: 30.548909
- Longitude: -81.7293

...

Taxes and HOA Information

- Parcel Number: 0196320250
- Association Fee: $.00

- Association YN: No
- Tax Annual Amount: $378.39

...

Lot Information

- Lot Features: Agricultural, Cleared
- Lot Size Acres: 2.75

- Lot Size Area: 2.75
- Lot Size Units: Acres
- Lot Size Square Feet: 119790.0

Property and Assessments

- Current Use: Agricultural
- MLS Approval Status: Yes

...

Utilities

- Sewer: Septic Tank
- Water Source: Private

- Sewer: Septic Tank: Yes
- Utilities: Electricity Connected: Yes
- Utilities: Water Connected: Yes
- Water Source: Private: Yes

...

## Property History for 16845 Ethel Road

| Date | Event & Source | Price | Appreciation |
| --- | --- | --- | --- |
| Aug 12, 2026 | Listed (Active) NEFMLS #2159815 | $100,000 | — |
| Jan 17, 2008 | Expired NEFMLS #280171 | $150,000 | — |
| Jan 18, 2006 | Listed (Active) NEFMLS #280171 | $150,000 | — |</content>
</result>
---


### Turn 189 (Assistant)
[tool_request: Grep]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases
- pattern: \$55,000|Valley Head|Paris TN|Gainesville|Cheapest|Live refresh
- glob: *.canvas.tsx
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-on-the-lot.canvas.tsx
- limit: 80

### Turn 190 (Function)
[tool_response]
<workspace_result workspace_path="C:\Users\Arch Valor\Desktop\find-brooks-a-new-job">
C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\topside-build-cost.canvas.tsx
  146:          basement on a 2,000 sq ft footprint runs about $55,000–$95,000

C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-on-the-lot.canvas.tsx
  88:                519 Carmichael Rd, Valley Head AL

C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\mo-major-city-land.canvas.tsx
  23:          to Gainesville and Silva, which stay on the nationwide board but are
  98:                291 CR 804, Gainesville
  100:              "$55,000",
  101:              "Gainesville ~5 min; Mountain Home AR ~39 min. Springfield ~2 hr",

C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
  25:          Live refresh 16 Nov 2026, midday ET. Vacant preferred ~$100k. Hunt
  39:        <Stat value="$40k" label="Cheapest (Clarkson KY septic-in)" />
  47:        relisted. Under-cap Actives: Gainesville MO $55k, Clarkson KY $40k
  135:              <Link href="https://www.compass.com/homedetails/291-County-Road-804-Gainesville-MO-65655/2DZT13_pid/">
  136:                291 CR 804, Gainesville
  139:              "$55,000",
  142:              "Gainesville ~5 min; Mountain Home AR ~39 min",
  281:              Gainesville MO $55k: still Active. 3.33 acres, well, septic or
  487:          Gainesville (Riley Collins, 417-712-1924) and Clarkson MLS 1720108

C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
  90:              <Link href="https://www.compass.com/homedetails/291-County-Road-804-Gainesville-MO-65655/2DZT13_pid/">
  91:                291 CR 804, Gainesville MO
  93:              "$55,000",
  278:                519 Carmichael Rd, Valley Head AL
  302:                8907 Hwy 218 Byp, Paris TN
  317:        and Withdrawn stay in Dropped. Valley Head is the current Contingent
  426:          Vacant: Gainesville (Riley Collins, 417-712-1924) and Clarkson
  430:          still Active. Valley Head stays on the board while Contingent. Alton
  435:          Harriman went Pending 3 Nov. Paris TN at $209.9k is the remaining

C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\rv-casita-property-search.canvas.tsx
  287:      <CollapsibleSection title="Live refresh protocol" defaultOpen>

C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\us-cruise-cheapest-season.canvas.tsx
  37:export default function UsCruiseCheapestSeason() {
  43:        <H1>Cheapest US cruise season</H1>
  53:        <Stat value="September" label="Cheapest month to sail" tone="success" />
  54:        <Stat value="Sep–mid Nov" label="Cheapest stretch overall" />
  107:          headers={["Region (US departures)", "Cheapest sail window", "Avoid if price is the goal", "Trade-off"]}
</workspace_result>

### Turn 191 (Function)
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
    20|          Live pull 17 Nov 2026, about 11:20 PM ET. A site-built house or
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
          Source: Showcase listing, Heartland MLS 2643782, updated 17 Nov
          2026 at 10:04 PM. Open house Saturday 21 Nov, 11:00 AM–1:00 PM.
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

### Turn 192 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: Last live check: **17 Nov 2026, evening ET** (TN then MO nearer-major-city passes). Hunt ceiling **~$300k**. Vacant preferred **~$100k**. RV pedestal not required. Slack test posted to `#propertysearch`.
- new_string: Last live check: **23 Nov 2026, evening ET**. Hunt ceiling **~$300k**. Vacant preferred **~$100k**. RV pedestal not required. Slack `#propertysearch`.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: | 291 County Road 804, Gainesville MO | SMRMLS 60322873 | Under | Active $55k (CB 8 Nov) | https://www.compass.com/homedetails/291-County-Road-804-Gainesville-MO-65655/2DZT13_pid/ |
| 1330 River Rd, Clarkson KY (1.33 ac septic-in) | Metro Search 1720108 | Under | Active $40k (16 Nov; bluegrassteam 404) | https://www.remax.com/ky/clarkson/home-details/1330-river-rd-clarkson-ky-42726/6962879031275081773/M00000290/1720108 |
- new_string: | 291 County Road 804, Gainesville MO | SMRMLS 60322873 | Under | Active **$40k** (CB 23 Nov 4:00 PM; was $55k) | https://www.coldwellbanker.com/mo/gainesville/291-county-road-804/lid-P00800000HAZ8V6q7QHF8KqL0t3iEU4nT3BZdC5p |
| 1330 River Rd, Clarkson KY (1.33 ac septic-in) | Metro Search 1720108 | Under | Active $40k | https://bluegrassteam.com/property/94-1720108-1330-River-Rd-Clarkson-KY-42726/ |
| 16077 Philpott Rd, Alton VA | Halifax | Under | Active $59.9k · 6.78 ac · well + septic + underground electric; MH off before close | https://usdaproperties.com/property/va/24520/5949204708/ |
| 16845 Ethel Rd, Jacksonville FL | NEFMLS 2159815 | Under | Active $100k · 2.75 ac · septic + electric connected; wetlands dirt to verify | https://jhatin.floridanetworkrealty.com/realestate/details/100761052/16845-ethel-road-jacksonville-fl-32218 |
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: | 910 MC 7097, Flippin AR | 1348447 | Stretch | Active $119.9k · 50-amp RV pad + septic | https://www.remax-midstates.com/realestate/details/118083678/910-mc-7097-flippin-ar-72634 |
- new_string: | 910 MC 7097, Flippin AR | 1348447 | Stretch | Active $119.9k · 50-amp RV pad + septic | https://cherylshook.remaxarkansas.com/realestate/details/118083678/910-mc-7097-flippin-ar-72634 |
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: | 8907 Hwy 218 Byp, Paris TN | 136895 | Active $209.9k · shop + 50-amp RV + septic tank (not a house) | https://www.thfre.com/property/136895/ |
| 592 Morgan Co Hwy, Harriman TN | 1353824 | **Pending 3 Nov** $160k · shop-bath + dual 50-amp | https://www.innovatelistings.com/property/tnknox-20260824190342080801000000/ |
| 519 Carmichael Rd, Valley Head AL | 21927111 | **Contingent 1 Oct — keep in results** · house + full RV | https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989 |
- new_string: | 8907 Hwy 218 Byp, Paris TN | 136895 | **Pending 23 Nov** · shop + 50-amp RV — *out* | https://www.thfre.com/property/136895/ |
| 592 Morgan Co Hwy, Harriman TN | 1353824 | **Pending 3 Nov** $160k · shop-bath + dual 50-amp | https://www.innovatelistings.com/property/tnknox-20260824190342080801000000/ |
| 519 Carmichael Rd, Valley Head AL | 21927111 | **Sold 20 Nov 2026** $200k — *out* | https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989 |
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md
- old_string: - **706 Topside Dr, Spencer TN 38585** — ping if asking price falls **below $119,000**. Baseline locked **8 Oct 2026**. MLS 243934 / RealTracs 3184193. Also ping Pending, Contingent, Sold, or Expired. Do not ping if it stays Active at $119k. **16 Nov midday: still Active $119k — no ping.**
- new_string: - **706 Topside Dr, Spencer TN 38585** — ping if asking price falls **below $119,000**. Baseline locked **8 Oct 2026**. MLS 243934 / RealTracs 3184193. Also ping Pending, Contingent, Sold, or Expired. Do not ping if it stays Active at $119k. **23 Nov evening: still Active $119k — no ping.**
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\house-on-the-lot-watch.md
- old_string: Last live check: **17 Nov 2026, 11:20 PM ET**. Clock tightened the same night. Not posted to Slack.
- new_string: Last live check: **23 Nov 2026, evening ET**. Slack `#propertysearch`.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\house-on-the-lot-watch.md
- old_string: | 10801 SW Bluff Rd, St. Joseph MO | Heartland 2643782 | Active **$189,900** · Showcase updated 17 Nov 2026, 10:04 PM | 1912 farmhouse · 817 sq ft · **unfinished basement** · 2.45 ac · septic · heat pump · no HOA on the MLS fields. Just south of St. Joseph on US-59. That metro is about 120,000. Kansas City is past 30 minutes. RV zoning not on the page. Open house Sat 21 Nov, 11–1. | https://showcase.realestatedigital.com/property-details/10801-sw-bluff-rd-saint-joseph-mo-64504-290000542375?l=439802598 |
- new_string: | 10801 SW Bluff Rd, St. Joseph MO | Heartland 2643782 | Active **$189,900** · Showcase updated 23 Nov 2026, 7:15 PM | 1912 farmhouse · 817 sq ft · **unfinished basement** · 2.45 ac · septic · heat pump · no HOA. St. Joseph metro ~120,000. RV zoning not on the page. | https://showcase.realestatedigital.com/property-details/10801-sw-bluff-rd-saint-joseph-mo-64504-290000542375?l=439802598 |
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\house-on-the-lot-watch.md
- old_string: | 519 Carmichael Rd, Valley Head AL | Fort Payne is too small. Chattanooga is past 30 minutes. | https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989 |
- new_string: | 519 Carmichael Rd, Valley Head AL | **Sold 20 Nov 2026** $200k. Clock was already out (Fort Payne too small). | https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989 |
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\house-on-the-lot-watch.md
- old_string: | 0 Ruby Ridge Dr, Talking Rock GA | Basement. Atlanta is past 30 minutes. | http://www.upchurchrealty.com/for-sale/0-ruby-ridge-drive-talking-rock-ga-30175/id_1348921 |
- new_string: | 0 Ruby Ridge Dr, Talking Rock GA | Basement. Atlanta is past 30 minutes. | http://www.upchurchrealty.com/for-sale/0-ruby-ridge-drive-talking-rock-ga-30175/id_1348921 |
| 8400 SE King Hill Rd, St. Joseph MO | 1930 bungalow $99.9k, 1.66 ac, unfinished basement, no HOA. St. Joseph clock would pass. Wastewater not on the USDA page (water “verify”). Do not treat as septic-in until the listing confirms tank or city sewer. | https://usdaproperties.com/property/mo/64504/7342428923/ |
| 4719 Pleasant Ave, St. Joseph MO | 4.02 ac ranch, septic. **Active under contract** 14 Nov — out. | https://urbancoolhomes.com/home/4719-pleasant-ave-st-joseph-mo-64503-60fb3ea2 |

### Turn 193 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 194 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 195 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 196 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 197 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\land-utilities-watch.md has been updated.

### Turn 198 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\house-on-the-lot-watch.md has been updated.

### Turn 199 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\house-on-the-lot-watch.md has been updated.

### Turn 200 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\house-on-the-lot-watch.md has been updated.

### Turn 201 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\house-on-the-lot-watch.md has been updated.

### Turn 202 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:           Live refresh 16 Nov 2026, midday ET. Vacant preferred ~$100k. Hunt
- new_string:           Live refresh 23 Nov 2026, evening ET. Vacant preferred ~$100k. Hunt
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:         <Stat value="$40k" label="Cheapest (Clarkson KY septic-in)" />
- new_string:         <Stat value="$40k" label="Cheapest (Gainesville MO + Clarkson KY)" />
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:         relisted. Under-cap Actives: Gainesville MO $55k, Clarkson KY $40k
- new_string:         relisted. Under-cap Actives: Gainesville MO $40k (cut 23 Nov), Clarkson KY $40k
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:               <Link href="https://www.compass.com/homedetails/291-County-Road-804-Gainesville-MO-65655/2DZT13_pid/">
                291 CR 804, Gainesville
              </Link>,
              "MO tax",
              "$55,000",
- new_string:               <Link href="https://www.coldwellbanker.com/mo/gainesville/291-county-road-804/lid-P00800000HAZ8V6q7QHF8KqL0t3iEU4nT3BZdC5p">
                291 CR 804, Gainesville
              </Link>,
              "MO tax",
              "$40,000",
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx
- old_string:               "Still Active (CB 8 Nov). Best remaining under-cap with an RV pad.",
- new_string:               "Price cut 23 Nov from $55k. Best remaining under-cap with an RV pad.",
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:               <Link href="https://www.compass.com/homedetails/291-County-Road-804-Gainesville-MO-65655/2DZT13_pid/">
                291 CR 804, Gainesville MO
              </Link>,
              "$55,000",
- new_string:               <Link href="https://www.coldwellbanker.com/mo/gainesville/291-county-road-804/lid-P00800000HAZ8V6q7QHF8KqL0t3iEU4nT3BZdC5p">
                291 CR 804, Gainesville MO
              </Link>,
              "$40,000",
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- offset: 20
- limit: 20
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- offset: 265
- limit: 90

### Turn 203 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 204 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 205 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 206 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 207 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\land-utilities-100k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 208 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 209 (Function)
[tool_response]
... 19 lines not shown ...
    20|        <Text tone="secondary">
          Two viable shapes, same other locks: Active or Contingent, more than 1 acre,
          city/utility electric on the lot, septic in, no HOA, ~30 min of a
          town, US except Alaska and Texas. An RV pedestal is a plus, not a
          must. Vacant land with no house is a full option (~$100k preferred).
          Site-built house or cabin is the other.
          Hunt ceiling ~$300k. Mobile and manufactured homes are out. Basement
          is a plus, not a must. Live pull 16 Nov 2026, midday ET.
          Map: all US states except Alaska and Texas, equal weight.
        </Text>
    30|      </Stack>

      <Grid columns={4} gap={12}>
        <Stat value="2" label="Viable shapes: vacant or house" />
        <Stat value="7" label="Vacant under $100k (incl. Contingent)" />
        <Stat value="3" label="House in results (incl. Contingent)" />
        <Stat value="0" label="House Actives with a basement" />
      </Grid>

      <Callout tone="warning" title="$300k spends almost the cash-house pool">
... 407 lines not shown ...

### Turn 210 (Function)
[tool_response]
... 264 lines not shown ...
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
              <Link href="https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989">
                519 Carmichael Rd, Valley Head AL
              </Link>,
   280|              "$195,000",
              "2",
              "1940 2BR/1BA house",
              "None (crawl)",
              "Full RV hookup (septic + water + electric)",
              "Contingent 1 Oct 2026 (Valley MLS). Keep in results. Fort Payne ~15 min. No HOA.",
            ],
            [
              "3",
              <Link href="https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/">
   290|                16471 Hwy 20, Casper WY
              </Link>,
              "$240,000",
              "40",
              "1-bed wood-sided cottage",
              "None",
              "50-amp + three 30-amp + 3 septic dumps",
              "Still Active (CB 5 Nov). Single-family, not manufactured.",
            ],
            [
   300|              "4",
              <Link href="https://www.thfre.com/property/136895/">
                8907 Hwy 218 Byp, Paris TN
              </Link>,
              "$209,900",
              "5.01",
              "30x50 shop, bath rough-in",
              "None",
              "50-amp RV + own septic connection",
              "New this pull. Not a house. Septic tank in. Unrestricted. Minutes from Paris.",
   310|            ],
          ]}
        />
      </Stack>

      <Callout tone="neutral" title="Contingent stays in results">
        Contingent is on the board every refresh. Pending, Sold, Expired,
        and Withdrawn stay in Dropped. Valley Head is the current Contingent
        hit.
      </Callout>
   320|
      <Stack gap={8}>
        <H2>Dropped this pull</H2>
        <Table
          headers={["Place", "Looked like", "Why it is out"]}
          rowTone={[
            "danger",
            "danger",
            "danger",
            "danger",
   330|            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
          ]}
          rows={[
            [
   340|              <Link href="https://www.coldwellbanker.com/mo/alton/1640-county-road-203/lid-P00800000HByR4QfFsuAY3EYPlw6f8hVr2bnrrmq">
                1640 CR 203, Alton MO
              </Link>,
              "Foreclosure ranch $89.5k, 5 ac, well + septic",
              "Coldwell Pending 16 Nov 2026. RE/MAX still stale-Active $99k.",
            ],
            [
              <Link href="https://www.teamalandsandy.com/real-estate/tbd-n-highway-80-st-david-az-85630/22610602/195172650">
                TBD N Hwy 80, St. David AZ
              </Link>,
   350|              "$91k, 9.01 ac, septic + electric + well",
              "CC&Rs / deed restrictions marked yes. Out until docs clearly allow live-in RV + guest RV + STR.",
            ],
            [
              <Link href="https://www.coldwellbanker.com/az/golden-valley/3224-s-amythest-rd/lid-P00800000HFZascU0d2ZvhlYA5gYz5zrjdby6nfi">
... 92 lines not shown ...

### Turn 211 (Assistant)
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:           is a plus, not a must. Live pull 16 Nov 2026, midday ET.
- new_string:           is a plus, not a must. Live pull 23 Nov 2026, evening ET.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:         <Stat value="3" label="House in results (incl. Contingent)" />
- new_string:         <Stat value="2" label="House in results (Sims + Casper)" />
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:             [
              "2",
              <Link href="https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989">
                519 Carmichael Rd, Valley Head AL
              </Link>,
              "$195,000",
              "2",
              "1940 2BR/1BA house",
              "None (crawl)",
              "Full RV hookup (septic + water + electric)",
              "Contingent 1 Oct 2026 (Valley MLS). Keep in results. Fort Payne ~15 min. No HOA.",
            ],
            [
              "3",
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
              "4",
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
- new_string:             [
              "2",
              <Link href="https://www.coldwellbanker.com/wy/casper/16471-us-hwy-2026-hwy/lid-P00800000HF9BTCsjuqpfRTIYYfKkCqcgzLrnLC7">
                16471 Hwy 20, Casper WY
              </Link>,
              "$240,000",
              "40",
              "1-bed wood-sided cottage",
              "None",
              "50-amp + three 30-amp + 3 septic dumps",
              "Still Active (CB 5 Nov). Single-family, not manufactured.",
            ],
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:         and Withdrawn stay in Dropped. Valley Head is the current Contingent
        hit.
- new_string:         and Withdrawn stay in Dropped. No Contingent house on this board
        after Valley Head sold 20 Nov.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx
- old_string:             "danger",
          ]}
          rows={[
            [
              <Link href="https://www.coldwellbanker.com/mo/alton/1640-county-road-203/lid-P00800000HByR4QfFsuAY3EYPlw6f8hVr2bnrrmq">
- new_string:             "danger",
            "danger",
            "danger",
          ]}
          rows={[
            [
              <Link href="https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989">
                519 Carmichael Rd, Valley Head AL
              </Link>,
              "1940 house + full RV, 2 ac, $195k Contingent",
              "Sold 20 Nov 2026 for $200k.",
            ],
            [
              <Link href="https://www.thfre.com/property/136895/">
                8907 Hwy 218 Byp, Paris TN
              </Link>,
              "Shop + 50-amp RV + septic, $209.9k",
              "Pending 23 Nov. Not a house.",
            ],
            [
              <Link href="https://www.coldwellbanker.com/mo/alton/1640-county-road-203/lid-P00800000HByR4QfFsuAY3EYPlw6f8hVr2bnrrmq">
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-on-the-lot.canvas.tsx
- old_string:           Live pull 17 Nov 2026, about 11:20 PM ET. A site-built house or
- new_string:           Live pull 23 Nov 2026, evening ET. A site-built house or
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-on-the-lot.canvas.tsx
- old_string:           Source: Showcase listing, Heartland MLS 2643782, updated 17 Nov
          2026 at 10:04 PM. Open house Saturday 21 Nov, 11:00 AM–1:00 PM.
- new_string:           Source: Showcase listing, Heartland MLS 2643782, updated 23 Nov
          2026 at 7:15 PM. Still Active $189,900.
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md
- old_string: **17 Nov 2026 MO nearer-major-city pass:**
- new_string: **23 Nov 2026 refresh (house + land):** Gainesville MO 291 CR 804 cut to **$40k** (CB). Valley Head AL **Sold 20 Nov**. Paris TN shop **Pending**. Spencer still $119k. St. Joseph 10801 SW Bluff still Active $189.9k. New vacant: [Philpott Rd, Alton VA](https://usdaproperties.com/property/va/24520/5949204708/) $59.9k; [Ethel Rd, Jacksonville FL](https://jhatin.floridanetworkrealty.com/realestate/details/100761052/16845-ethel-road-jacksonville-fl-32218) $100k (wetlands flag). Slack `#propertysearch`.

**17 Nov 2026 MO nearer-major-city pass:**
[tool_request: StrReplace]
- path: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\intake.md
- old_string: Last updated: 2026-11-17 (TN + MO nearer-major-city land passes)
- new_string: Last updated: 2026-11-23 (house + land refresh)

### Turn 212 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 213 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 214 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 215 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 216 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-rv-250k.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 217 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-on-the-lot.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 218 (Function)
[tool_response]
The file C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases\house-on-the-lot.canvas.tsx has been updated.

Canvas TypeScript check: no errors.

### Turn 219 (Function)
[tool_response]
The file C:\Users\Arch Valor\Desktop\find-brooks-a-new-job\conversation.md has been updated.

### Turn 220 (Function)
[tool_response]
Error: The string to replace was not found in the file (even after relaxing whitespace). Found a possible fuzzy match, did you mean:
Round numbers. No account numbers, logins, or statements stored here.

Last updated: 2026-11-18 (new-home design interview opened; listing locks unchanged)

## Replacement target
