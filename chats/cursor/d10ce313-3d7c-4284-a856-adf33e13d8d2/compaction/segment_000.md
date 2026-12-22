# HISTORICAL -- DO NOT EDIT
# Record of compaction segment 000 (detail=verbose) from this same task.
# Use read_file or grep to look up details, but do not modify.

## Segment metadata
- Index: 000
- Turn count: 239
- Timestamp: 2026-10-24T18:56:45Z

## Turn statistics

- Turns: 239 (Assistant=93, Function=136, Human=9, System=1)
- Tools used: CallDynamicTool (119), GetDynamicTools (15), Glob (1), Read (1)
- Unique target files (2): C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\c41c2d06-8f41-40a9-b2d8-efd8cffc4448.txt, C:\Users\Arch Valor\Desktop\find-brooks-a-new-job
- Tool errors: 2
- Verbose-render size estimate: 728,378 B
- Last assistant response excerpt: "tonight.  I checked sushi, Thai, Korean, hibachi, and pho rooms in Chattanooga, Hixson, Fort Oglethorpe, and nearby towns, plus tonight’s local music calendars. Places that are open, including Zaya 1943, Totto, Sushi Nabe, Sweet Basil, and Rice Boxx, are serving dinner. None of them lists live music"


## Summary (curated by compaction step)

Summary:
1. Primary Request and Intent: Brooks (user; role “Something else”; prefers researching, planning, and completing tasks) is using the “find brooks a new job” workspace, but this entire chat is a live-music search, not a job search. Constraints that evolved and still apply:

- Original request (Fri Oct 9, 2026, ~11:51 AM ET): Identify live music near Chattanooga tonight. For each act provide a location link, type of music, and a Spotify or YouTube link.
- Then: “show only live music at bar restaurants” — drop theaters, concert halls, and dedicated venues. Include restaurants, pubs, breweries, beer gardens, and dinner-and-drinks listening rooms (The Woodshop qualifies because it serves BBQ, cocktails, and bar seating; ticketed seated shows still count). Exclude Soldiers &amp; Sailors Memorial Auditorium, Walker Theatre, Barking Legs Theater, Songbirds (concert club), The Signal/Parlour (concert/DJ), Barrelhouse Ballroom (ballroom, not a restaurant).
- Then: “are you searching facebook, too? if not, how do we get facebook set up so you can search through events there as well?” Then “yes do that” (open Facebook so he can log in). Then “logged in try again.”
- Setup constraints: Do not ask for or type his password. He logs in himself in the Cursor browser. Do not recommend a Facebook developer/Graph API app — Meta removed public event search in 2018. Meta Content Library is researcher-only. No Facebook MCP exists in this session.
- Sat Oct 17, 2026, 5:03 PM: “find live music tonight, same parameters” — bar/restaurant only, location + genre + listen link, and check Facebook if possible.
- Sat Oct 24, 2026, 2:53 PM: “find live music tonight at asian bar or resturant in and around chattanooga.”
- Sat Oct 24, 2026, 2:55 PM (CURRENT, unanswered): “check mexican resturants” — same night (Saturday Oct 24, 2026), same area (Chattanooga and nearby), live music only, at Mexican bars/restaurants. Location link, music type, and Spotify/YouTube still expected when a real show exists. Be honest if none is billed. Do not invent listen links or treat hibachi/chef shows as live music. Karaoke only if it is actually at a Mexican place and confirmed for tonight.

Workspace rules (job agent) say read conversation.md and intake.md before advising and update them when he shares new facts. This chat has not been job advice; those files were not updated. Notes live locally at C:\Users\Arch Valor\Desktop\find-brooks-a-new-job (not a git remote). Do not create a git repo unless he asks. Prefer redacted round numbers; never request account numbers, SSNs, logins, or full financial documents. User name is Brooks. A Facebook comment box once showed “Comment as Brooks Saylor”; do not volunteer the last name.

2. Key Technical Concepts:
- Date context: Fri Oct 9, 2026; Sat Oct 17, 2026; Sat Oct 24, 2026 (America/New_York, UTC-4). “Tonight” always means the date of the user message.
- Search stack: cursor WebSearch and WebFetch; cursor-ide-browser (browser_tabs, browser_navigate, browser_lock/unlock, browser_snapshot, browser_click, browser_fill, browser_type, browser_press_key, browser_scroll, browser_cdp Runtime.evaluate, browser_take_screenshot, browser_mouse_click_xy). Lock before interacting; unlock when done. Set position “active” when he must see the browser to log in.
- Facebook Events: logged-in search URL pattern https://www.facebook.com/events/search/?q=... and date filter JSON base64. “Today” filter worked on the Discover page (My location already Chattanooga — Doobie Brothers, Camp Jordan, Ringgold showed). Keyword search without a successful location filter returns national results. Location combobox suggestions appear only if typed slowly (browser_type slowly), not via browser_fill. Clicking the “Chattanooga, Tennessee” option often did not apply (URL unchanged). Discover “Today” feed misses many bar gigs. Venue Facebook pages and venue websites are more reliable.
- Walker Theatre (upstairs, ~851 seats) and Soldiers &amp; Sailors Memorial Auditorium (main hall, ~3,866) share 399 McCallie Ave. Both can have shows the same night.
- Songbirds official event address used: 206 W Main St. Songkick “Old Location” label was ignored in favor of the venue page.
- Bar vs venue judgment used consistently: Puckett’s, Woodshop (dinner/BBQ/bar), WanderLinger (restaurant/bar/brewery inside Choo Choo), Cherry Street Tavern (pub), Gate 11 Distillery (bar), The Boneyard (bar &amp; grill), Hi-Fi Clyde’s (restaurant/bar). Excluded: Memorial Auditorium, Walker, Barking Legs, Songbirds, The Signal, Barrelhouse, Pennington’s Books, The Caverns (Pelham).
- Asian search conclusion (Oct 24): no billed band/DJ/karaoke at an Asian restaurant/bar. Hibachi chef shows are not live music. Karaoke that night was at non-Asian bars. Lim Dynasty Asia Cafe (live music/karaoke marketing) is in Alcoa, TN (~2 hours away), and a tonight show was not confirmed. Do not recommend it as local.
- Do not present unverified Spotify artist IDs. Prefer links whose page content was actually read. Spotify “Something went wrong” fetches do not confirm an ID. Search-synthesis YouTube IDs that are not in result snippets must not be used (e.g. a claimed Hairitage video and a claimed Cajun Getaway video were discarded).

3. Files and Code Sections:
No project source files were edited. Workspace markdown exists but was not updated this chat: conversation.md, intake.md, land-utilities-watch.md, rv-casita-watch.md, README.md under C:\Users\Arch Valor\Desktop\find-brooks-a-new-job.

WebFetch dumps (read-only, not project files):
- C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\6dfdc9b2-7a4f-44cf-b67d-e6fcd2faa0c0.txt — The Signal calendar (Babylon Rave Oct 9; Cannons Oct 14, not Oct 9).
- e1721328-4dec-40fa-89ef-d71b17f100fd.txt and c41c2d06-8f41-40a9-b2d8-efd8cffc4448.txt and later woodshop fetches — Woodshop: concerts, cocktails, BBQ. Forever Bluegrass Fridays 8 PM (band often unnamed). The Family Fri Oct 9 doors 5 / show 6. DVL Revue Sat Oct 17 doors 5 / show 6. The Fox &amp; The Flame Sat Oct 24 doors 5 / show 6 (folk/Americana; not Mexican/Asian).
- ecc35897-33ad-4773-9544-7bf0ff56f5ab.txt and later Puckett’s music calendar dumps — Puckett’s 2 W Aquarium Way. Jason Lyles Duo Fri Oct 9 7:30–9 free. Richard Daigle Sat Oct 17 7:30–9 free. Fiddle Sisters Sat Oct 24 7:30–9 free (bluegrass; not Mexican).
- 44d87bdf-afec-4814-aba6-a8afb354a8b2.txt — Memorial Auditorium / Walker history.
- 96d5c314-7a39-452d-92d3-7734031319b0.txt — Nik Parr YouTube live transcript.
- Oct 24 fetches also saved Puckett’s, Woodshop, Exa places, Baselocal restaurants, Franklin TN events, ChattTonight, Stoner Hive — none established a Mexican or Asian music booking for Oct 24.

4. Errors and Fixes:
- Facebook Music &amp; Audio category click went worldwide instead of local. Fix: use Discover “My location” plus Today, or search query “live music Chattanooga,” then set Today. Location widget still often failed to stick.
- browser_fill on Facebook search/location did not submit or trigger suggestions. Fix: navigate directly to search URL, or browser_type slowly.
- Enter on the events combobox did not submit. Direct URL navigation worked.
- Clicking “Chattanooga, Tennessee” option (ref click and CDP .click()) did not change the URL. ArrowDown+Enter also failed. browser_mouse_click_xy failed because it needed a fresh screenshot. Location filter was abandoned; venue pages and Discover-with-Today were used instead.
- Element ref e34 stale after navigation (“Element not found”). Fix: fresh snapshot.
- Spotify artist fetches for guessed Celtic Thunder and Jason Lyles IDs returned “Something went wrong.” Those IDs were not used. Jason Lyles listen links: https://www.jasonlylesmusic.com/music and https://open.spotify.com/search/Jason%20Lyles
- livnoelle.com/shows returned 404. Cherry Street “Liv Noelle Oct 17” came only from Bandsintown and was presented with that caveat.
- Cherry Street Facebook page posts did not appear in innerText until scroll + screenshot. Latest post at that time (Oct 9 session) was Thursday, not Friday — the web snippet “5h / Cody Landress-Gibson album release” matched a September 11 Pulse article, not a confirmed Oct 9 show. It was not recommended.
- Hi-Fi Clyde’s Facebook latest post (when checked) was an Oct 4 market promo, not the Oct 9 band. The Oct 9 Stacey Blanton listing came from https://www.hificlydeschattanooga.com/live-music (doors 8 PM, $10, 21+). Their later schedule snippet did not list Oct 17.
- Facebook Discover “Today” on Oct 9 only surfaced Doobie Brothers, Rainbow Rave at The Signal, makers markets, Ringgold events, Ruby Falls, CaveFest — not the bar gigs. Bar shows came from venue sites.
- 100 Sushi &amp; Hibachi locations were listed closed Saturday Oct 24 (open Sunday). Not recommended.

5. Problem Solving:
Confirmed shows already delivered (do not re-list as current unless asked):

Friday Oct 9, 2026 — bar/restaurant only:
- The Family, 6 PM (doors 5), Woodshop, 5500 Saint Elmo Ave. ’70s folk-rock / Muscle Shoals soul. Spotify https://open.spotify.com/artist/2Tt3YBem4k37Cy2LS6HOfr YouTube Dylan LeBlanc “Coyote” (member solo) https://www.youtube.com/watch?v=10Dh9ozywV8 Tickets https://kickassconcerts.ticketspice.com/thefamily10926 and https://thewoodshoplisteningroom.com/
- Jason Lyles Duo, 7:30–9 PM, no cover, Puckett’s, 2 W Aquarium Way. Power-pop/alt/Americana. https://www.puckettsrestaurant.com/chattanooga/music https://www.jasonlylesmusic.com/music
- Dawn Loves Nash &amp; Jess Goggans, 9 PM–midnight, WanderLinger, 55 Station St (inside Choo Choo). Janis Joplin &amp; Jimi Hendrix covers. Event https://www.wanderlinger.com/events-1 Spotify Dawn Loves Nash https://open.spotify.com/artist/6vxg1QINGpjHtQ76lUh98f Jess https://www.jessgoggansband.com/ Janis https://open.spotify.com/artist/4NgfOZCL9Ml67xzM0xzIvC Facebook later listed Swayyvo &amp; Friends and “Alive at Wanderlinger” as the NEXT night, not Dawn. Website was used for Oct 9.
- Also mentioned from Hi-Fi site, not Facebook: Stacey Blanton Band, doors 8 PM, $10, 21+, 122 W Main St. Spotify track “Damn Cancer” https://open.spotify.com/track/1DkUkeHrcuIlHqdoX6sNNl Page https://www.facebook.com/ClydesOnMain

Friday Oct 9 excluded as not bar/restaurant: Doobie Brothers 8 PM Memorial Auditorium (classic rock; Spotify https://open.spotify.com/artist/39T6qqI0jDtSWWioX8eGJz YouTube Listen to the Music https://www.youtube.com/watch?v=nbVE-1rHyVY Live Nation https://www.livenation.com/event/G5viZ_61K656t/the-doobie-brothers-walk-this-road-tour). Celtic Thunder 8 PM (doors 7) Walker Theatre upstairs same building (Irish theatrical; YouTube Ireland’s Call https://www.youtube.com/watch?v=zh3CVFbAIcM Live Nation https://www.livenation.com/event/G5viZ_k11vEMB/an-evening-with-celtic-thunder-2026-celebrate-your-favorite-songs). Nik Parr &amp; the Selfless Lovers 7 PM Songbirds 206 W Main (roots rock/soul; Spotify https://open.spotify.com/artist/2Y5eQJAOfddFJoxRXzMrnc YouTube live https://www.youtube.com/watch?v=aiomqL4K4W4 event https://venue.songbirds.org/event/nikparr/). The Silent Light 7:30 Faust / 9:30 A Page of Madness, Barking Legs 1307 Dodds Ave (live metal film scores; Spotify https://open.spotify.com/artist/0wJmMqLKMzwC1hy9OxNC5M). Hairitage at Creature Comforts Beer Garden (dubstep; Spotify https://open.spotify.com/artist/6Cqy862jSCV7qdNrCDqvNK) was Songkick-only and not on the brewery page — left off the bar list. Babylon Rave 9 PM The Parlour at The Signal, 21 Choo Choo Ave, 18+, DJ/Pride, not a band.

Saturday Oct 17 bar/restaurant list delivered:
- DVL Revue (Darryl Van Leer) 6 PM doors 5, Woodshop. Motown/soul/classic-rock covers. No verified personal stream. https://thewoodshoplisteningroom.com/
- Weedeater + Zeke + Royal Thunder + Yes Ma’am, 6–11:30 PM, The Boneyard, 26 Station St. Sludge + fast punk. Tickets https://www.eventbrite.com/e/weedeater-zeke-live-at-the-boneyard-101726-tickets-1993639090186 and https://www.boneyardbar.com/calender/weedeater-zeke-101726 Spotify Weedeater https://open.spotify.com/artist/40uWyieMnDCdIlba6Pr7xL YouTube live “God Luck and Good Speed” https://www.youtube.com/watch?v=XNzzb9fK6cA
- Richard Daigle 7:30–9, no cover, Puckett’s. Cajun Americana. https://www.puckettsrestaurant.com/chattanooga/music/richard-daigle-101726 Bandcamp https://richarddaigle.bandcamp.com/album/cajun-people
- Jonathan Wimpee 7:30–10, Gate 11 Distillery, 1400 Market St. Rock/blues/funk/country/jazz guitar. No solo stream found. Event URL on gate11distillery.com (long slug emerald-butler-…).
- Liv Noelle 9 PM Cherry Street Tavern, 719 Cherry St. Blues/rock. Bandsintown only: https://www.bandsintown.com/v/10211642-cherry-street-tavern Official site 404. Caveat given.
- Excluded that night: Lucero at Barrelhouse, STS9 at The Caverns, Slow Blink at Pennington’s.

Saturday Oct 24 Asian request — ANSWERED, no match:
- No billed live music at an Asian bar/restaurant in Chattanooga, Hixson, Fort Oglethorpe, or nearby.
- Open Asian dining without music: Zaya 1943 Korean Steakhouse, 300 Cherokee Blvd Ste 125, dinner Tue–Sun 5–10 PM (tableside grill, not a band), https://www.zayakorean.com/ Totto, Sushi Nabe (110 River St), Sweet Basil, Rice Boxx (3600 Hixson Pike, Japanese/Chinese/Thai, Sat until 10, no music), Hokkaido (4762 Hwy 58, Fri–Sat until 9:30, no music). 100 Sushi locations appeared closed Saturday.
- Bar Watson / Great Scotland Yard, 6925 Shallowford Rd Ste 202, is a nightclub (formerly Palms/Coconut Room) sometimes described as having hibachi nights and Fri/Sat karaoke in Scotland Yard. A specific Oct 16 Facebook-style post advertised Friday karaoke at 9 PM and a DJ, doors 6. It is NOT an Asian restaurant; do not recommend it as one. Standing “karaoke Saturday” was not a confirmed Oct 24 Asian booking.
- Lim Dynasty / Asia Cafe, 1123 Franck St, Alcoa, TN 37701, markets live music and karaoke but is ~2 hours away and tonight was not confirmed. Hours daily 11–9:30.
- Karaoke that night at non-Asian Sing It or Wing It, 410 Market St, from 2 PM (ChattTonight). Not the user’s ask.
- Other Oct 24 non-Asian music (do not substitute unless he asks): Fiddle Sisters 7:30–9 Puckett’s (bluegrass; fiddlesisters.com). The Fox &amp; The Flame 6 PM doors 5 Woodshop (folk/Americana, Caleb Lange, album Who I Was). Pickin’ in the Park free bluegrass Miller Park/Plaza 10 AM–9 PM (IBMA; evening sets include Possum Creek Pickers, Shakin’ the Calico, Blake Worthington String Band, Blue Cumberland, New Grass Express, Randy Steele &amp; High Cold Wind). IBMA Bluegrass Live at The Signal Sat doors 7 show 7:30 (concert venue). Chattanooga Music Guide “what’s on Saturday” page looks like a stale generic template (William Tyler at Cherry Street, etc.) and was NOT treated as Oct 24’s bill when it conflicted with dated venue calendars.

Facebook session: User logged in during the Oct 9 session. Browser viewId then was 1b70f9. On Oct 17 the Facebook tab was gone; a new tab was opened (viewId c3eb86) and appeared logged in (profile button, no login form). Today filter for Oct 17 encoded date 2026-10-17 but results were national, not Chattanooga bars. On Oct 24 Facebook was not reopened; Asian search was web-only. Last browser tab seen Oct 17 before Facebook was a USGS topo map export, unrelated. Unlock was called after Facebook work. Do not type credentials. If Facebook is needed again, check tabs; if logged out, open Events visibly and let him log in.

6. All User Messages:
- “Identify live music near chattanooga tonight. Provide link to location, type of music and spotify you tube link to the music”
- “show only live music at bar resturants”
- “are you searching facebook, too? if not, how do we get facebook set up so you can search through events there as well?”
- “yes do that”
- “logged in try again”
- “find live music tonight, same parameters”
- “find live music tonight at asian bar or resturant in and around chattanooga”
- “check mexican resturants”

7. Pending Tasks:
The latest request is unfinished: find live music tonight (Saturday, October 24, 2026) at Mexican restaurants or bars in and around Chattanooga. Same deliverable when a real show exists: venue/location link, type of music, Spotify or YouTube. If none is billed, say so plainly and do not pad with unrelated American bar shows (Puckett’s Fiddle Sisters, Woodshop, Miller Park bluegrass) unless a one-line note is needed that those are not Mexican. Do not treat generic Saturday music-guide templates as fact. Do not invent streaming links.

8. Current Work:
Immediately before this summary, the Asian-restaurant search for Saturday Oct 24 had just been answered: no live music at an Asian bar or restaurant was found. The user then said “check mexican resturants.” No Mexican-restaurant search has been run yet. No files were edited. Facebook was not open for the Oct 24 turn. Relevant nearby geography already used: Chattanooga, Hixson, Fort Oglethorpe, Dalton, Cleveland, Collegedale, Ooltewah, Ringgold. Known non-Mexican Oct 24 music (for exclusion): Fiddle Sisters at Puckett’s 7:30–9; Fox &amp; The Flame at Woodshop 6 PM; Pickin’ in the Park Miller Park until 9 PM; IBMA at The Signal 7:30.

9. Optional Next Step:
Search for live music, mariachi, banda, norteño, DJ, or karaoke tonight at Mexican restaurants and bars in and around Chattanooga (and nearby towns already in scope), then answer with only confirmed Mexican venues. The user’s latest message is exactly: “check mexican resturants” following “find live music tonight at asian bar or resturant in and around chattanooga.” Start with web search for Saturday October 24, 2026 Mexican restaurant live music / mariachi / karaoke in Chattanooga, Hixson, Fort Oglethorpe, Dalton, and Cleveland. If Facebook is still logged in, a Today-filtered events search can be tried, but venue sites beat the unfiltered Facebook keyword search. If nothing is billed, say that directly.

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

NEVER coin acronyms, shorthand, or technical-sounding labels of your own. ALWAYS use terminology _already established_ in the conversation or provided context; otherwise describe the concept in plain language. Established, well-known technical vocabulary is fine.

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
- Current agent's store: C:\Users\Arch Valor\AppData\Local\Cursor\AgentStores\cursor_agent_stores\d10ce313-3d7c-4284-a856-adf33e13d8d2\files
- User's personal store: C:\Users\Arch Valor\AppData\Local\Cursor\AgentStores\cursor_agent_stores\u408910229\files
Use normal file tools with these absolute paths to read or write store contents. When the user says "my user store" or "my personal store," use C:\Users\Arch Valor\AppData\Local\Cursor\AgentStores\cursor_agent_stores\u408910229\files. Only use stores listed here; omitted stores are unavailable.

Today's date: Saturday Oct 17, 2026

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
- inherit (default; required unless the user explicitly requested another model)
- claude-fable-5-1-thinking-high
- claude-opus-5-5-medium
- claude-sonnet-5-5-high
- composer-2.5-fast
- cursor-grok-4.6-high
- gemini-4-argon-medium
- gpt-5.6-sol-medium
- grok-4.7-high-fast
- muse-wonder-1.0-high

If the user isn't asking for a specific version, prefer the latest version of the model family. As an example, if the user just says "gpt" or "claude", use the latest available version of GPT or Claude.

IMPORTANT: If the user requests a model that is NOT in the list above, do NOT substitute a different model or guess. Instead, skip launching the subagent with that model and tell the user which model was unavailable and which models are available.

When speaking to the USER about which model you selected for a subagent, do NOT use the kebab-case model names unless the user requested the model using that format. Ue the same naming scheme the user used to discuss the model when they requested it.
</available_subagent_models>

<agent_skills>
When users ask you to perform tasks, check if any of the available skills below can help complete the task more effectively. Skills provide specialized capabilities and domain knowledge. To use a skill, read the skill file at the provided absolute path using the Read tool, then follow the instructions within. When a skill is relevant, read and follow it IMMEDIATELY as your first action. NEVER just announce or mention a skill without actually reading and following it. Only use skills listed below.


<available_skills description="Skills the agent can use. Use the Read tool with the provided absolute path to fetch full contents.">
<agent_skill fullPath="C:\Users\Arch Valor\.cursor\skills-cursor\automate\SKILL.md">Use this skill to create Cursor Automations.</agent_skill>

<agent_skill fullPath="C:\Users\Arch Valor\.cursor\skills-cursor\autopilot\SKILL.md">Keep a PR merge-ready by triaging comments, resolving clear conflicts, and fixing CI in a loop.</agent_skill>

<agent_skill fullPath="C:\Users\Arch Valor\.cursor\skills-cursor\canvas\SKILL.md">A Cursor Canvas is a live React app that the user can open beside the chat. You MUST use a canvas when the agent produces a standalone analytical artifact — quantitative analyses, billing investigations, security audits, architecture reviews, data-heavy content, timelines, charts, tables, interactive explorations, repeatable tools, or any response that benefits from visual layout. Especially prefer a canvas when presenting results from MCP tools (Datadog, Databricks, Linear, Sentry, Slack, etc.) where the data is the deliverable — render it in a rich canvas rather than dumping it into a markdown table or code block. If you catch yourself about to write a markdown table, stop and use a canvas instead. You MUST also read this skill whenever you create, edit, or debug any .canvas.tsx file.</agent_skill>

<agent_skill fullPath="C:\Users\Arch Valor\.cursor\skills-cursor\create-hook\SKILL.md">Create Cursor hooks. Use when you want to create a hook, write hooks.json, add hook scripts, or automate behavior around agent events.</agent_skill>

<agent_skill fullPath="C:\Users\Arch Valor\.cursor\skills-cursor\create-rule\SKILL.md">Create Cursor rules for persistent AI guidance. Use when you want to create a rule, add coding standards, set up project conventions, configure file-specific patterns, create RULE.md files, or asks about .cursor/rules/ or AGENTS.md.</agent_skill>

<agent_skill fullPath="C:\Users\Arch Valor\.cursor\skills-cursor\create-skill\SKILL.md">Create Cursor Agent Skills. Use when authoring a new skill or asking about SKILL.md structure.</agent_skill>

<agent_skill fullPath="C:\Users\Arch Valor\.cursor\skills-cursor\loop\SKILL.md">Run a prompt or skill in this session on a recurring or variable interval (e.g. /loop 5m /foo).</agent_skill>

<agent_skill fullPath="C:\Users\Arch Valor\.cursor\skills-cursor\new-repo\SKILL.md">Create a Cursor-hosted repo for the current project and push it. Use when a project has no git remote yet and the user asks to create a repo on Cursor, push the project to Cursor, or set up a Cursor-hosted remote; installs and signs in the origin CLI when needed.</agent_skill>

<agent_skill fullPath="C:\Users\Arch Valor\.cursor\skills-cursor\origin\SKILL.md">Install, sign in, update, or repair the origin CLI for repos hosted on Cursor (origin.cursor.com). Use when the CLI is missing or outdated, git push/pull fails to authenticate against origin.cursor.com, or the user asks to set up, clone, or configure Cursor-hosted repos.</agent_skill>

<agent_skill fullPath="C:\Users\Arch Valor\.cursor\skills-cursor\review-bugbot\SKILL.md">Review code changes with Bugbot subagent.</agent_skill>

<agent_skill fullPath="C:\Users\Arch Valor\.cursor\skills-cursor\review-security\SKILL.md">Review code changes with Security Review subagent.</agent_skill>

<agent_skill fullPath="C:\Users\Arch Valor\.cursor\skills-cursor\sdk\SKILL.md">Guide users building apps, scripts, CI pipelines, or automations on top of the Cursor SDK - TypeScript (`@cursor/sdk`) or Python (`cursor-sdk` / `cursor_sdk`). Use when the user mentions integrating, installing, or writing code against the Cursor SDK; says `Agent.create`, `Agent.prompt`, `Agent.resume`, `agent.send`, `run.stream`, `run.messages`, `CursorAgentError`, `@cursor/sdk`, `cursor-sdk`, or `cursor_sdk`; asks to run Cursor agents programmatically from a script, CI/CD pipeline, GitHub Action, backend service, or other code outside the Cursor IDE; wants to pick between local and cloud runtime, configure MCP servers for an SDK agent, or handle streaming, cancellation, or errors; or is wiring Cursor into an automation, bot, or REST `/v1/agents` migration. Use eagerly rather than answering from memory; the SDK surface evolves and this skill is the source of truth for the external packages.</agent_skill>

<agent_skill fullPath="C:\Users\Arch Valor\.cursor\skills-cursor\share\SKILL.md">Save, back up, or share the current project on Cursor — creates a repo (a saved, versioned copy that isn't public) even for users who have never used git, handling all setup automatically. Use when the user asks to save, back up, publish, or share their project on Cursor, or how to not lose it.</agent_skill>

<agent_skill fullPath="C:\Users\Arch Valor\.cursor\skills-cursor\split-to-prs\SKILL.md">Split current work into small reviewable PRs. Use when the user asks to split a chat, set of changes, branch, or PR.</agent_skill>

<agent_skill fullPath="C:\Users\Arch Valor\.cursor\skills-cursor\statusline\SKILL.md">Configure a custom status line in the CLI. Use when the user mentions status line, statusline, statusLine, CLI status bar, prompt footer customization, or wants to add session context above the prompt.</agent_skill>

<agent_skill fullPath="C:\Users\Arch Valor\.cursor\skills-cursor\update-cursor-settings\SKILL.md">Modify Cursor/VSCode user settings in settings.json. Use when you want to change editor settings, preferences, configuration, themes, font size, tab size, format on save, auto save, keybindings, or any settings.json values.</agent_skill>

<agent_skill fullPath="C:\Users\Arch Valor\.cursor\skills-cursor\visualize\SKILL.md">Use /visualize for creating compact charts, diagrams, or other visuals inline as part of the conversation itself. It chooses among Markdown tables, Mermaid, inline HTML, and other supported in-transcript forms. Use Canvas for durable artifacts outside the transcript that users may revisit, refine, or share.</agent_skill>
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
3. `{"pattern":"<regex>"}`: searches namespace and tool names.
4. `{"namespace":"<id>","pattern":"<regex>"}`: searches tools within one namespace.
5. No arguments: returns the full catalog.

Pattern-search and catalog results shorten long descriptions, marked by a trailing "... [truncated]"; namespace and single-tool lookups always return the complete description.

Always inspect a tool's schema before invoking it with `CallDynamicTool`.

If the available dynamic tools do not fully support what the user asked you to do, complete the work you can with the current tool set. In your work summary, include what you were unable to do and why. Do not use browser automation to work around missing tools unless the user explicitly asks you to use the browser.


Available dynamic tool namespaces:

<dynamic_tool_namespaces>
<namespace name="cursor-app-control" tools="move_agent_to_root, move_agent_to_cloned_root, create_repo, rename_chat, cursor_dialog, open_resource, open_automation, install_plugin" namespaceUseInstructions="Controls the Cursor application itself (workspace root, repositories, opening resources, automations, and local task drafts, user rules, chat title). See each tool description for usage." source="mcp" />
<namespace name="cursor-ide-browser" tools="browser_navigate, browser_snapshot, browser_click, browser_mouse_click_xy, browser_type, browser_fill, browser_select_option, browser_press_key, browser_scroll, browser_drag, browser_get_bounding_box, browser_highlight, browser_tabs, browser_cdp, browser_take_screenshot, browser_lock" namespaceUseInstructions="The cursor-ide-browser MCP server provides a Cursor-owned browser tab plus a raw Chrome DevTools Protocol command tool.

CORE WORKFLOW:
1. Start by understanding the user's goal and what success looks like on the page.
2. Use browser_tabs with action "list" to inspect open tabs and URLs before acting.
3. Use browser_navigate to create or navigate the target tab. Omit the position parameter for background automation so focus is preserved.
4. Use browser_lock before longer automation on an existing tab, then browser_lock with action "unlock" when finished.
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
1. browser_lock requires an existing browser tab - you CANNOT call browser_lock with action: "lock" before browser_navigate
2. Correct order: browser_navigate -> browser_lock({ action: "lock" }) -> (interactions) -> browser_lock({ action: "unlock" })
3. If a browser tab already exists (check with browser_tabs list), call browser_lock with action: "lock" FIRST before any interactions
4. Only call browser_lock with action: "unlock" when completely done with ALL browser operations for this turn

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
<namespace name="cursor-origin" tools="get_repository, list_repositories, list_namespaces, create_repository, get_file_contents, get_git_tree, grep_contents, list_branches, list_commits, commit_read, compare_commits, sync_mirror, list_pull_requests, pull_request_read, create_pull_request, update_pull_request, update_pull_request_base, merge_pull_request, create_pull_request_review, update_pull_request_review, dismiss_pull_request_review, create_pull_request_comment, create_pull_request_inline_comment, reply_pull_request_review_thread, update_pull_request_review_thread, update_pull_request_comment, update_pull_request_labels, create_label, request_pull_request_reviewers, remove_pull_request_reviewers, checks_read" namespaceUseInstructions="Cursor Origin (origin.cursor.com) is a git host. These tools only see repositories hosted on Origin, addressed by their Origin namespace (owner) and repository name. A repository that only mirrors to Origin still counts as Origin-hosted. Repositories on GitHub or any other host are not visible here, so do not pass a GitHub owner or repository name; call list_namespaces to find the owners the caller can use." source="mcp" />
<namespace name="user-slack" tools="slack_send_message, slack_schedule_message, slack_add_reaction, slack_create_conversation, slack_create_list, slack_update_list, slack_add_list_record, slack_update_list_record, slack_create_canvas, slack_update_canvas, slack_search_public, slack_search_public_and_private, slack_search_channels, slack_search_users, slack_read_channel, slack_read_thread, slack_read_canvas, slack_read_user_profile, slack_list_channel_members, slack_read_file, slack_read_list, slack_list_user_channels, slack_send_message_draft, slack_search_emojis, slack_get_reactions, slack_get_file_upload_url, slack_complete_file_upload" source="mcp" />
<namespace name="cursor" tools="AwaitShell, ConnectScm, CreateGoal, Delete, EditNotebook, FetchMcpResource, GenerateImage, ReadLints, SearchConversations, SetActiveBranch, SwitchMode, Task, TodoWrite, UpdateGoal, WebFetch, WebSearch" namespaceUseInstructions="Native Cursor tools for this session. These are highly recommended and useful tools that you should use when the right situation arises. Don't be afraid to look at one if it seems relevant, even if you don't end up using it. You MUST read the tool schemas before calling them.

Here are some crucial instructions:
- AwaitShell: Use to sleep and check shell progress. Never sleep using shell.
- ConnectScm: When user is blocked on connecting to GitHub.
- SwitchMode: Switch between modes: Agent and Plan. Proactively consider switching modes for relevant requests.
- Task: Spawn local and cloud subagents natively.
- TodoWrite: Use this tool to manage complex multi-step tasks." source="cursor" />
</dynamic_tool_namespaces>


If an MCP-backed namespace requires authentication, call `mcp_auth` through `CallDynamicTool` for that namespace, then inspect it again and retry if appropriate. Do not authenticate namespaces preemptively or repeatedly.
</dynamic_tools>

### Turn 2 (Human)
<timestamp>Friday, Oct 9, 2026, 11:51 AM (UTC-4)</timestamp>
<user_query>
Identify live music near chattanooga tonight. Provide link to location, type of music and spotify you tube link to the music
</user_query>

### Turn 3 (Assistant)
I'll look up live music in Chattanooga for tonight, Friday, October 9, and pull venue links plus a Spotify or YouTube sample for each act.
[tool_request: GetDynamicTools]
- namespace: cursor
- toolName: WebSearch
[tool_request: Glob]
- glob_pattern: *.md
- target_directory: C:\Users\Arch Valor\Desktop\find-brooks-a-new-job

### Turn 4 (Function)
[tool_response]
{"tool":"WebSearch","description":"Search web for real-time info on any topic; use for up-to-date facts not in training data, like current events or tech updates. Results include snippets and URLs.","inputSchema":{"type":"object","properties":{"search_term":{"type":"string","description":"The search term to look up on the web. Be specific and include relevant keywords for better results. For technical queries, include version numbers or dates if relevant."},"explanation":{"type":"string","description":"One sentence explanation as to why this tool is being used, and how it contributes to the goal."}},"required":["search_term"]}}

### Turn 5 (Function)
[tool_response]
Result of search in 'C:\Users\Arch Valor\Desktop\find-brooks-a-new-job' (total 5 files):
- ../.\conversation.md
- ../.\land-utilities-watch.md
- ../.\intake.md
- ../.\rv-casita-watch.md
- ../.\README.md


### Turn 6 (Assistant)
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"search_term":"live music Chattanooga tonight October 9 2026","explanation":"Find live music events in Chattanooga for tonight, Friday October 9 2026."}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"search_term":"Chattanooga concerts Friday October 9 2026 venue schedule","explanation":"Find Friday night concert listings and venues near Chattanooga."}
[tool_request: CallDynamicTool]
- namespace: cursor
- toolName: WebSearch
- arguments: {"search_term":"Chattanooga live music calendar October 2026","explanation":"Find local venue calendars listing October 2026 live music."}

### Turn 7 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Jason Lyles Duo | Fri, Oct 9, 2026 | Chattanooga, Tennessee](https://www.bridge.live/event/4eecd796-ea54-495f-b945-13b092ba9b33)
2. [TheFamily10.9.26](https://kickassconcerts.ticketspice.com/thefamily10926)
3. [The Silent Light presents Live Metal Scoring to Silent Films · ChattTonight](https://chatttonight.com/show/0d2bb1e3-7bee-48f9-aa47-40fb91f0558a)
4. [Boot Scootin Boogie Nights · ChattTonight](https://chatttonight.com/show/8b4556b3-57fe-445b-880c-682981a10431)
5. [Nik Parr and The Selfless Lovers](https://nightout.com/events/v/nik-parr-and-the-selfless-lovers-songbirds-chattanooga-2026-10-09/tickets)

Synthesis:
Tonight, Oct. 9, Chattanooga has several live-music options: Jason Lyles Duo at Puckett’s, 7:30–9 PM [1]; The Family at 5500 Saint Elmo Ave., doors 5 PM/show 6 PM [2]; The Silent Light’s live metal scoring at Barking Legs Theater, 7:30–10:30 PM [3]; Boot Scootin Boogie Nights at Barrelhouse Ballroom, 8–9 PM [4]; and Nik Parr and The Selfless Lovers at Songbirds, 7 PM [5]. The Doobie Brothers are also listed at Soldiers and Sailors Memorial Auditorium around 7–8 PM [6][7].

Highlights:
<result id="1">
<title>Jason Lyles Duo | Fri, Oct 9, 2026 | Chattanooga, Tennessee</title>
<url>https://www.bridge.live/event/4eecd796-ea54-495f-b945-13b092ba9b33</url>
<content>Jason Lyles Duo | Fri, Oct 9, 2026 | Chattanooga, Tennessee

Tonight · Fri, Oct 9 · 7:30 PM EDT

# 🌟 Jason Lyles Duo

Live @ Puckett’s Chattanooga · Main Stage

Puckett's Restaurant - Downtown Chattanooga, West Aquarium Way, Chattanooga, TN, USA

## Lineup

Jason Lyles Duo

Duo · Americana, Rock

Tonight

Free entry

Fri, Oct 9, 2026 · 7:30 PM – 9:00 PM EDT

### Puckett’s Chattanooga

Puckett's Restaurant - Downtown Chattanooga, West Aquarium Way, Chattanooga, TN, USA

Puckett’s has built a name on hosting live, local music and serving Southern staples in a laid-back and down-home atmosphere.</content>
</result>

<result id="2">
<title>TheFamily10.9.26</title>
<url>https://kickassconcerts.ticketspice.com/thefamily10926</url>
<content>TheFamily10.9.26

The Family brings together four acclaimed musicians from the legendary Muscle Shoals music scene—internationally celebrated singer-songwriter Dylan LeBlanc, hit songwriter James LeBlanc, Nashville Star winner Angela Hacker, and acclaimed songwriter and The Voice artist Bay Simpson. Bound by both blood and music, the family formed the band during the pandemic, finding healing, redemption, and renewed connection through songwriting after years of successful solo careers. Recorded at the iconic FAME Studios, their music blends the rich harmony and warmth of '70s folk-rock with the soul and authenticity that have made Muscle Shoals famous, creating a powerful sound rooted in family, second chances, and timeless American songwriting.

A night not to be missed at the best sounding little music venue in Chattanooga!

WHERE: 5500 SAINT ELMO AVE, Chattanooga, TN 37409

WHEN: FRIDAY October 9th, 2026

WHAT TIME: Doors 5PM. Show 6PM

Come early for Dinner & Drink Specials at The Woodshop Listening Room</content>
</result>

<result id="3">
<title>The Silent Light presents Live Metal Scoring to Silent Films · ChattTonight</title>
<url>https://chatttonight.com/show/0d2bb1e3-7bee-48f9-aa47-40fb91f0558a</url>
<content>The Silent Light presents Live Metal Scoring to Silent Films · ChattTonight

# The Silent Light presents Live Metal Scoring to Silent Films

Friday, October 9, 2026 · 7:30 PM – 10:30 PM

at Barking Legs Theater · 1307 Dodds Ave, Chattanooga, TN 37404

$16.80 – $27.30 Live music

Full show details are on the ticket site — grab tickets below for the latest info.

Lineup details haven't been posted yet.</content>
</result>

<result id="4">
<title>Boot Scootin Boogie Nights · ChattTonight</title>
<url>https://chatttonight.com/show/8b4556b3-57fe-445b-880c-682981a10431</url>
<content>Boot Scootin Boogie Nights · ChattTonight

# Boot Scootin Boogie Nights

Friday, October 9, 2026 · 8:00 PM – 9:00 PM

at Barrelhouse Ballroom · 1501 Long St., Chattanooga, TN 37408

$20 – $25 Live music

Full show details are on the ticket site — grab tickets below for the latest info.

Lineup

Lineup details haven't been posted yet.</content>
</result>

<result id="5">
<title>Nik Parr and The Selfless Lovers</title>
<url>https://nightout.com/events/v/nik-parr-and-the-selfless-lovers-songbirds-chattanooga-2026-10-09/tickets</url>
<content># Nik Parr and The Selfless Lovers

Friday, October 9, 2026
...
07:00 PM
...
Nik Parr and The Selfless Lovers are bringing their blend of R&B and high-energy rock and roll to Songbirds. Nik Parr is known for his dynamic piano work and soulful vocals, backed by The Selfless Lovers' tight rhythm section and brass. This show promises a lively evening focused on their unique take on vintage sounds, often drawing comparisons to artists who blend classic rock with soul and blues. Catch Nik Parr and The Selfless Lovers on Friday, October 9, 2026, at Songbirds in Chattanooga. This intimate venue is well-suited for a band that thrives on close audience connection, offering a chance to experience their full sound up close. It's a good fit for anyone looking for a night out with strong musicianship and a danceable groove.

## Event Details
...
Friday, October 9, 2026

07:00 PM
...
Songbirds, Chattanooga, TN
...
Event overview: Lineup: Nik Parr, The Selfless Lovers; Venue: Songbirds; City: Chattanooga, TN. When and where: Date: Friday, October 9, 2026; Start time: 07:00 PM local, CT (Central Time); Address: Chattanooga, TN. Ticket and seating guide: Cheapest seats right now: General Admission at $43.75 all-in per ticket; Listings on sale: 2 verified listings.
...
Chattanooga, TN

### When and where
...
Friday, October 9, 2026
...
07:00 PM local, CT (Central Time)
...
Chattanooga, TN
...
General Admission at $43.75 all-in per ticket</content>
</result>
---


### Turn 8 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [TheFamily10.9.26](https://kickassconcerts.ticketspice.com/thefamily10926)
2. [Nik Parr & the Selfless Lovers at venue.songbirds.org, Chattanooga | Friday, October 9, 2026 | VenuNite](https://venunite.com/events/nik-parr-the-selfless-lovers-22)
3. [An Evening With Celtic Thunder 2026: Celebrate Your Favorite Songs · Fri, Oct 9 · showmeshows](https://showmeshows.com/chattanooga/events/celtic-thunder-at-walker-theatre-2026-10-09-ZSpPq2)
4. [Boot Scootin Boogie Nights · ChattTonight](https://chatttonight.com/show/8b4556b3-57fe-445b-880c-682981a10431)
5. [The Doobie Brothers, Soldiers and Sailors Memorial Auditorium, Oct 9, 2026 Tickets, Chattanooga, TN](https://www.jambase.com/show/the-doobie-brothers-soldiers-and-sailors-memorial-auditorium-20261009)

Synthesis:
Friday, October 9, 2026 Chattanooga concerts: The Family at The Woodshop Listening Room, 5500 Saint Elmo Ave., doors 5 PM, show 6 PM [1]. Nik Parr & the Selfless Lovers at Songbirds, 206 W. Main St., doors 6 PM, show 7 PM [2]. Celtic Thunder at Walker Theatre, 399 McCallie Ave., doors 7 PM, show 8 PM [3]. Boot Scootin Boogie Nights at Barrelhouse Ballroom, 1501 Long St., 8–9 PM [4]. The Doobie Brothers at Soldiers & Sailors Memorial Auditorium, 399 McCallie Ave., 8 PM [5].

Highlights:
<result id="1">
<title>TheFamily10.9.26</title>
<url>https://kickassconcerts.ticketspice.com/thefamily10926</url>
<content>TheFamily10.9.26
...
A night not to be missed at the best sounding little music venue in Chattanooga!

WHERE: 5500 SAINT ELMO AVE, Chattanooga, TN 37409

WHEN: FRIDAY October 9th, 2026

WHAT TIME: Doors 5PM. Show 6PM

Come early for Dinner & Drink Specials at The Woodshop Listening Room</content>
</result>

<result id="2">
<title>Nik Parr & the Selfless Lovers at venue.songbirds.org, Chattanooga | Friday, October 9, 2026 | VenuNite</title>
<url>https://venunite.com/events/nik-parr-the-selfless-lovers-22</url>
<content>Nik Parr & the Selfless Lovers at venue.songbirds.org, Chattanooga | Friday, October 9, 2026 | VenuNite
...
Friday, October 9, 2026 · 7:00 PM EDT · venue.songbirds.org · Chattanooga, TN
...
Buy Tickets: https://eventim.us/nikparr26 Nik Parr & the Selfless Lovers Live in Chattanooga | Songbirds Doors at 6:00 PM Show at 7:00 PM Standing with Limited Seating Nik Parr & The Selfless Lovers are a high-energy, piano-driven roots rock band hailing from Austin, Texas. Imagine the raw passion of Bruce Springsteen colliding with the electrifying showmanship of Jerry Lee Lewis—New Orleans late-night revelry infused with Southern soul and a Texas Gulf Coast groove. And if that’s not enough, Nik Parr takes it to the next level, playing saxophone and piano at the same time—you’ve got to see it to believe it. Known for their dynamic live performances, Nik Parr & The Selfless Lovers have shared the stage with some of the biggest names in roots music, including Marc Broussard, Rebirth Brass Band, Big Bad Voodoo Daddy, Black Joe Lewis, The Soul Rebels, Dumpstaphunk, The Heavy Heavy, Shinyribs, The Damn Quails, Eddie 9 Volt, Two Tons of Steel. With a relentless touring schedule of over 150 shows per year across the country, the band continues to build a dedicated following. Nik’s upcoming EP, American Lover Boy, produced by Low Cut Connie, is set for release in Spring 2026. Stay tuned—big things are coming. For more, find Nik Parr ... Selfless Lovers ... nikparr ... nikparrmusic ... eQJAOfddFJoxRXzMrnc?si=IUVlq43jS1qIwVM ... q_fQNA&nd=1&dlsi ... 0f023d0ca73a484 ... us/nikparr ... allowed unless otherwise noted ... medical or infant needs ... All bags are subject to inspection. Concerts are 18+, and we ID everyone at ... door. Ages 17 & under are allowed IF accompanied by a parent/guardian. All ticket sales final unless the
...
: Friday, October 9, 2026
...
: 7:00 PM EDT
...
venue.songbirds.org

Chattanooga</content>
</result>

<result id="3">
<title>An Evening With Celtic Thunder 2026: Celebrate Your Favorite Songs · Fri, Oct 9 · showmeshows</title>
<url>https://showmeshows.com/chattanooga/events/celtic-thunder-at-walker-theatre-2026-10-09-ZSpPq2</url>
<content>An Evening With Celtic Thunder 2026: Celebrate Your Favorite Songs · Fri, Oct 9 · showmeshows

# Celtic Thunder at Walker Theatre

Friday, October 9, 2026 at 8:00 PM

Doors 7:00pm· Celtic

## Artist

### Celtic Thunder

Celtic Thunder is an Irish singing group and stage show known for its eclectic, theatrical style show. The group is backed by the Celtic Thunder Band on their concert tours, and their live shows are known for the use of dramatic set pieces, visual effects, and highly choreographed staging.

### Walker Theatre

Map: 399 McCallie Ave· Downtown

Website ↗·(423) 757-5580 (4237575580)</content>
</result>

<result id="4">
<title>Boot Scootin Boogie Nights · ChattTonight</title>
<url>https://chatttonight.com/show/8b4556b3-57fe-445b-880c-682981a10431</url>
<content>Boot Scootin Boogie Nights · ChattTonight

# Boot Scootin Boogie Nights

Friday, October 9, 2026 · 8:00 PM – 9:00 PM

at Barrelhouse Ballroom · 1501 Long St., Chattanooga, TN 37408

$20 – $25 Live music

Full show details are on the ticket site — grab tickets below for the latest info.

Lineup

Lineup details haven't been posted yet.</content>
</result>

<result id="5">
<title>The Doobie Brothers, Soldiers and Sailors Memorial Auditorium, Oct 9, 2026 Tickets, Chattanooga, TN</title>
<url>https://www.jambase.com/show/the-doobie-brothers-soldiers-and-sailors-memorial-auditorium-20261009</url>
<content>The Doobie Brothers, Soldiers and Sailors Memorial Auditorium, Oct 9, 2026 Tickets, Chattanooga, TN

 Fri, Oct 9, 2026 at Soldiers and Sailors Memorial Auditorium, Chattanooga, TN 

- 8:00 pm
- From $64.30

- $64.30 to $648.40

 Find Tickets
- - Resale Tickets

 Tap for Prices
- - Resale Tickets

 Tap for Prices
- - Resale Tickets

 Tap for Prices
- - Resale Tickets

 Tap for Prices

## Lineup

 Tap the to get new show alerts.

- 

#### The Doobie Brothers

11 upcoming dates

 Click to register or log in.

## About the Show The Doobie Brothers Chattanooga At-a-Glance 

| Date & Time | Oct 9, 2026 8:00 pm |
| --- | --- |
| Venue | Soldiers and Sailors Memorial Auditorium 399 McCallie Avenue Chattanooga, TN 37402 United States Map & Directions |
| Artist | The Doobie Brothers |

## About the Show The Doobie Brothers Chattanooga At-a-Glance</content>
</result>
---


### Turn 9 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [October 2026 Concert Calendar](https://www.jazznearyou.com/chattanooga/live-calendar?searchmonth=10&searchyear=2026)
2. [Chattanooga Events October 2026](https://www.tickethold.com/calendar/chattanooga/october/)
3. [Chattanooga in 2026 | Concerts, Festivals, Tickets & Tour Dates – Songkick](https://www.songkick.com/metro-areas/7178-us-chattanooga/2026)
4. [3 Sisters, IBMA, Fireside and Campfire concerts headline a busy fall music calendar | Chattanooga Times Free Press](https://www.timesfreepress.com/news/2026/aug/02/music-festivals/)
5. [Events - Chattanooga Music Scene](https://www.chattanoogamusicscene.com/events/)

Synthesis:
Chattanooga’s October 2026 live-music calendar includes Scott Bradlee’s Postmodern Jukebox (Oct. 7), Trombone Shorty & Orleans Avenue (Oct. 8), The Doobie Brothers and Celtic Thunder (Oct. 9), All Them Witches and Blake Whiten (Oct. 10), Cannons (Oct. 14), Weedeater (Oct. 17), Joshua Ray Walker (Oct. 18), and Billy Strings (Oct. 20–21). [1][2][3] The IBMA Bluegrass Music Awards run Oct. 20–24, with performances at several downtown venues. [4][3] Free events include Chattanooga Bluegrass and Jazz Fest on Oct. 25. [5]

Highlights:
<result id="1">
<title>October 2026 Concert Calendar</title>
<url>https://www.jazznearyou.com/chattanooga/live-calendar?searchmonth=10&searchyear=2026</url>
<content># October 2026 Concert Calendar

Oct 7 Wed

##### Scott Bradlee's Postmodern Jukebox: The Future is...

Robert Kirk Walker Theatre
Chattanooga, TN
...
Oct 8 Thu

##### Trombone Shorty & Orleans Avenue

Robert Kirk Walker Theatre
Chattanooga, TN
...
schema.org
...
"organizer
...
"Jazznearyou",
...
url": "https://www.jazznearyou.com/"
...
"eventAttendanceMode": "https ... org/OfflineEventAttendanceMode",
...
": {
    "@type": "MusicVenue",
    "name": " Robert Kirk Walker Theatre",
...
"@type": "Postal
...
"addressLocality
...
"postal
...
"streetAddress":
...
Bradlee's Postmodern Jukebox
...
"offers": {
    "@type": " ... ",
    "url": "https://www.jazznearyou.com",
    " ... ",
    "priceCurrency": "USD",
    "availability": "https://schema.org/InStock",
    "validFrom": "2026-10-07"
  }
...
{
  "@context": "https://schema.org",
  "@type": "MusicEvent",
  "description": "Trombone Shorty & Orleans Avenue",
  "image": "https://s3.amazonaws.com/allaboutjazz/photos/profile/musician/21bb6a24002280b1b8781b76a8133fb3.jpg",
  "startDate": "2026-10-08",
  "endDate": "2026-10-08",
  
  "eventStatus": "https://schema.org/EventScheduled",
  "performer": {
    "@type": "PerformingGroup",
    "name": " Robert Kirk Walker Theatre"
  },
  "organizer": {
    "@type": "Organization",
    "name": "Jazznearyou",
    "url": "https://www.jazznearyou.com/"
  },
  "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
  "location": {
    "@type": "MusicVenue",
    "name": " Robert Kirk Walker Theatre",
    "address": {
    "@type": "PostalAddress",
    "addressLocality": "-",
    "addressRegion": "-",
    "postalCode": "-",
    "streetAddress": "-"
  }

  },
  "name": "Trombone Shorty & Orleans Avenue",
  "offers": {
    "@type": "Offer",
    "url": "https://www.jazznearyou.com",
    "price": "0",
    "priceCurrency": "USD",
    "availability": "https://schema.org/InStock",
    "validFrom": "2026-10-08"
  }
}</content>
</result>

<result id="2">
<title>Chattanooga Events October 2026</title>
<url>https://www.tickethold.com/calendar/chattanooga/october/</url>
<content>, TN 

 Oct 09 Fri. 8:00pm 

 Celtic Thunder Robert Kirk Walker Theatre · Chattanooga, TN 

 Oct 09 Fri. 9:00pm 

 Rainbow Rave The Signal - TN · Chattanooga, TN 

 Oct 10 Sat. 1:00pm 

 Chattanooga Mocs vs. Samford Bulldogs Davenport Field At Finley Stadium · Chattanooga, TN 

 Oct 10 Sat. 8:00pm 

 All Them Witches The Signal - TN · Chattanooga, TN 

 Oct 10 Sat. 8:00pm 

 Blake Whiten The Barrelhouse Ballroom · Chattanooga, TN 

 Oct 11 Sun. 7:30pm 

 The Phil Collins Story Robert Kirk Walker Theatre · Chattanooga, TN 

 Oct 11 Sun. 8:00pm 

 Pigeons Playing Ping Pong The Barrelhouse Ballroom · Chattanooga, TN 

 Oct 14 Wed. 8:00pm 

 Cannons The Signal - TN · Chattanooga, TN 

 Oct 16 Fri. 8:00pm 

 Fool House: The Ultimate 90s Dance Party The Signal - TN · Chattanooga, TN 

 Oct 16 Fri. 9:00pm 

 El Desmadre The Barrelhouse Ballroom · Chattanooga, TN 

 Oct 17 Sat. 6:00pm 

 Weedeater The Boneyard · Chattanooga, TN 

 Oct 17 Sat. 8:00pm 

 Lucero - Band The Barrelhouse Ballroom · Chattanooga, TN 

 Oct 17 Sat. 9:15pm 

 Lookout Comedy Festival: Alex Kumin The Comedy Catch · Chattanooga, TN 

 Oct 18 Sun. 7:00pm 

 Joshua Ray Walker Songbirds - TN · Chattanooga, TN 

 Oct 20 Tue. 7:30pm 

 Billy Strings Tivoli Theatre - Chattanooga · Chattanooga, TN 

 Oct 21 Wed. 7:30pm 

 Billy Strings Tivoli Theatre - Chattanooga · Chattanooga, TN 

 Oct 22 Thu. 7:00pm 

 Jeremy Alder The Comedy Catch · Chattanooga, TN 

 Oct 22 Thu. 7:30pm 

 IBMA Bluegrass Music Awards Show Soldiers & Sailors Memorial Auditorium · Chattanooga, TN 

 Oct 22 Thu. 8:00pm 

 Ratboys The Parlour at The Signal - TN · Chattanooga, TN 

 Oct 24 Sat. 7:00pm 

 Matt McCusker Robert Kirk Walker Theatre · Chattanooga, TN 

 Oct 24 Sat. 7:00pm 

 Leanne Morgan McKenzie Arena · Chattanooga, TN 

 Oct 27 Tue. 7:00pm 

 Nurse Blake Robert Kirk Walker Theatre · Chattanooga, TN 

 Oct 30 Fri. 9:00pm 

 Gravediggers Ball The Barrelhouse Ballroom · Chattanooga, TN 

 Oct 31 Sat. 1:00pm</content>
</result>

<result id="3">
<title>Chattanooga in 2026 | Concerts, Festivals, Tickets & Tour Dates – Songkick</title>
<url>https://www.songkick.com/metro-areas/7178-us-chattanooga/2026</url>
<content># Concerts in Chattanooga in 2026
...
Currently there are 131 upcoming events.

## 131 upcoming concerts

- Friday 09 October 2026
- 

 Doobie Brothers 

 Soldiers & Sailors Memorial Auditorium, Chattanooga, TN, US 
- 

 Hairitage 

 Creature Comforts Beer Garden, Chattanooga, TN, US 
- 

 Nik Parr & the Selfless Lovers 

 Songbirds - Old Location, Chattanooga, TN, US 
- Friday 09 October 2026 – Friday 09 October 2026
- 

 An Evening With Celtic Thunder 2026 Celtic Thunder 

 The Walker Theatre, Chattanooga, TN, US 
- Saturday 10 October 2026
- 

 All Them Witches 

 The Signal - Concert Hall, Chattanooga, TN, US 
- 

 Blake Whiten 

 The Barrelhouse Ballroom, Chattanooga, TN, US 
- 

 Mary Kate Farmer and Macartney Reinhardt 

 Songbirds - Old Location, Chattanooga, TN, US 
- 

 Austin Royale 

 The Boneyard, Chattanooga, TN, US 
- Saturday 10 October 2026 – Sunday 11 October 2026
...
Pigeons Playing Ping Pong 

 The Barrelhouse Ballroom, Chattanooga, TN, US
...
Southern Adventist ... Wind Symphony 

 Southern Adventist University, Collegedale, TN, US 
- 

 Los Rehenes and Tropical del Bravo 

 Cabana's Night Club & Event Center, Chattanooga, TN, US 
- Sunday 11 October 2026 – Monday 12 October 2026
...
CaveFest - Sunday - with ... ia, and more 2026 Peter Rowan ... Sam Grisman Project
...
Wednesday 14 October 2026
...
Chattanooga, TN
...
Chattanooga, TN, US 
- Friday 16 October ... 026
...
STS9
...
Pelham, TN, US
...
Kyle Kimbrell
...
Chattanooga, TN
...
Old Location, Chattanooga, TN, US 
- Saturday 17 October 2026
...
Chattanooga, TN,
...
21 October 2026
...
Billy Strings 

 Tivoli Theatre ... Chattanooga, TN, US
...
Chattanooga, TN
...
Chattanooga, TN,
...
Thursday 22 October ... 026</content>
</result>

<result id="4">
<title>3 Sisters, IBMA, Fireside and Campfire concerts headline a busy fall music calendar | Chattanooga Times Free Press</title>
<url>https://www.timesfreepress.com/news/2026/aug/02/music-festivals/</url>
<content># 3 Sisters, IBMA, Fireside and Campfire concerts headline a busy fall music calendar

 August 2, 2026 by Bob Gary
...
The Chattanooga area's fall music season starts on a high note in September, with the Campfire Concert Series at Reflection Riding. That series will be followed in October by the 3 Sisters Festival at Ross' Landing, the City of Chattanooga's Fireside Concert Series at Greenway Farms and the International Bluegrass Music Association's return to Chattanooga Oct. 20-24.

Here's a ... at some of what'
...
The 3 Sisters Festival is free to attend and is set to run from 5:30 p.m. to 10:30 p.m. Oct. 2 and from noon to 10:30 p.m. Oct. 3.
...
Even so, IBMA is making changes for its 2026 return. For one, the festival is moving from September to Oct. 20-24. Dewey says that more of this year's performances will be indoors, at venues including the Chattanooga Convention Center, Barrelhouse Ballroom, The Signal, Songbirds, Hi-Fi Clyde's and Feed Table & Tavern.
...
The City of Chattanooga's popular fall Fireside Concerts Series is set for Thursdays in October. As in past years, the venue is the Sniteman Cabin at Greenway Farms in Hixson. Each night's performance is scheduled to begin at 7 p.m., and attendees are invited to bring their own chairs, blankets and food.
...
Campfire Concerts

The Campfire Concert Series is back at Reflection Riding, with performances schedule Sept. 4, Sept. 18, Oct. 16, Oct. 30 and Nov. 13.</content>
</result>

<result id="5">
<title>Events - Chattanooga Music Scene</title>
<url>https://www.chattanoogamusicscene.com/events/</url>
<content>.26

 Saxsquatch performs with Dvbby Doo at The Barrelhouse Ballroom in Chattanooga on September 27, 2026 at 8 p.m. Find event and ticket information. 

 Country artist Carter Faith performs at Barrelhouse Ballroom in Chattanooga on October 1, 2026 at 7:30 p.m. Find event and ticket details. 

 October 4, 2026 7:30 pm - 9:30 pm Walker Theatre 

 The Brook & The Bluff - The Werewolf Tour 

 October 5, 2026 - October 6, 2026 

 Room: The ParlourBold and outspoken Chicago rapper CupcakKe has achieved viral success and critical acclaim with her brazen, unapologetically explicit songs and videos that channeled [...] 

 October 7, 2026 8:00 pm - 10:00 pm Walker Theatre 

 October 8, 2026 8:00 pm - 11:00 pm The Signal 

 October 9, 2026 9:00 pm - 11:59 pm The Signal 

 Everything Glows radiates a strong sense of camaraderie between the band, who bear witness to one another through travails and triumphs and highs and lows [...] 

 Step into the ultimate 90’s throwback extravaganza - Fool House isn’t just a band, it’s a nationwide nostalgic takeover! Prepare to go back in time [...] 

 October 22, 2026 7:30 pm - 9:30 pm Memorial Auditorium 

 October 22, 2026 - October 23, 2026 11:00 pm - 2:00 am The Signal 

 October 23, 2026 - October 25, 2026 10:00 pm - 1:30 am The Signal 

 October 24, 2026 7:00 pm - 9:00 pm Walker Theatre 

 Chattanooga Bluegrass 

 25 Oct 

 Chattanooga Bluegrass brings free live music to First Horizon Pavilion on October 25, 2026, from 11 a.m. to 4 p.m. Find schedule and event details. 

 Chattanooga Jazz Fest brings a free day of live jazz to the Chattanooga Choo Choo on October 25, 2026, from 11 a.m. to 7 p.m. Find schedule updates. 

 October 30, 2026 9:00 pm - 11:00 pm Walker Theatre 

 October 31, 2026 12:00 am - 2:59 am The Signal 

 Events on September 27, 2026 

 Events on October 21, 2026 

 20 Oct 

 Events on October 22, 2026 

 20 Oct 

 Events on October 23, 2026 

 Events on October 30, 2026 

 Events on October 31, 2026</content>
</result>
---


### Turn 10 (Assistant)
Several shows are listed for tonight. I’m checking the venue pages and pulling a listen link for each act.
[tool_request: GetDynamicTools]
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm Doobie Brothers show details and official venue page.","search_term":"Doobie Brothers Chattanooga October 9 2026 official tickets Memorial Auditorium"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm Celtic Thunder vs Doobie Brothers same night at Walker Theatre.","search_term":"Celtic Thunder Walker Theatre Chattanooga October 9 2026"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find Hairitage, Everything Glows, and other Friday night local shows.","search_term":"Hairitage Creature Comforts Chattanooga October 9 2026 Everything Glows Signal"}
- namespace: cursor
- toolName: WebSearch

### Turn 11 (Function)
[tool_response]
{"tool":"WebFetch","description":"Fetch content from a specified URL and return its contents in a readable markdown format. Use this tool when you need to retrieve and analyze web content.","inputSchema":{"type":"object","properties":{"url":{"type":"string","description":"The URL to fetch. The content will be converted to a readable markdown format."},"requestSmartModeApproval":{"type":"boolean","description":"Set to true when immediately retrying the exact same fetch after Auto-review blocks it and you decide the user should approve it through the native approval card."},"smartModeBlockReason":{"type":"string","description":"Provide the exact block reason returned by Auto-review in the prior rejection. Required when requestSmartModeApproval is true so the approval card shows the original classifier reason without re-running the classifier."}},"required":["url"]}}

### Turn 12 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [The Doobie Brothers: Walk This Road Tour at Soldiers and Sailors Memorial Auditorium on Fri, Oct 9, 2026, 8:00 PM - Live Nation](https://www.livenation.com/event/G5viZ_61K656t/the-doobie-brothers-walk-this-road-tour)
2. [Doobie Brothers Chattanooga Tickets, Soldiers & Sailors Memorial Auditorium, 09 Oct 2026 – Songkick](https://www.songkick.com/concerts/43119351-doobie-brothers-at-soldiers-and-sailors-memorial-auditorium)
3. [The Doobie Brothers Chattanooga Tickets - Soldiers & Sailors Memorial Auditorium, Oct 9 | TickPick](https://www.tickpick.com/buy-the-doobie-brothers-tickets-soldiers-sailors-memorial-auditorium-10-9-26-8pm/7825731/)
4. [The Doobie Brothers, Soldiers and Sailors Memorial Auditorium, Oct 9, 2026 Tickets, Chattanooga, TN](https://www.jambase.com/show/the-doobie-brothers-soldiers-and-sailors-memorial-auditorium-20261009)

Synthesis:
Yes. The Doobie Brothers’ Walk This Road Tour is scheduled for Friday, October 9, 2026, at Soldiers and Sailors Memorial Auditorium in Chattanooga, TN, at 8:00 PM. Official ticket listings are available through Ticketmaster and Live Nation. [1][2]

Highlights:
<result id="1">
<title>The Doobie Brothers: Walk This Road Tour at Soldiers and Sailors Memorial Auditorium on Fri, Oct 9, 2026, 8:00 PM - Live Nation</title>
<url>https://www.livenation.com/event/G5viZ_61K656t/the-doobie-brothers-walk-this-road-tour</url>
<content>## Lineup

- The Doobie Brothers

Fri, Oct 9 ▪︎ 8 PM

# The Doobie Brothers: Walk This Road Tour

Soldiers and Sailors Memorial Auditorium

Chattanooga, TN</content>
</result>

<result id="2">
<title>Doobie Brothers Chattanooga Tickets, Soldiers & Sailors Memorial Auditorium, 09 Oct 2026 – Songkick</title>
<url>https://www.songkick.com/concerts/43119351-doobie-brothers-at-soldiers-and-sailors-memorial-auditorium</url>
<content># Doobie Brothers 

 Friday 09 October 2026 Soldiers & Sailors Memorial Auditorium, Chattanooga, TN, US 

Venue

On sale for 6 months

 Event is in 1 day 

## Line-up

- 

Headliner

Doobie Brothers Last time in Chattanooga: First time!

 

## Venue

 Soldiers & Sailors Memorial Auditorium 

 399 McCallie Ave., 37402, Chattanooga, TN, US 

## Additional details

 Doors open: 20:00 

Concert in your area for Rock, Folk & Blues, Indie & Alt, and Country.</content>
</result>

<result id="3">
<title>The Doobie Brothers Chattanooga Tickets - Soldiers & Sailors Memorial Auditorium, Oct 9 | TickPick</title>
<url>https://www.tickpick.com/buy-the-doobie-brothers-tickets-soldiers-sailors-memorial-auditorium-10-9-26-8pm/7825731/</url>
<content>The Doobie Brothers Chattanooga Tickets - Soldiers & Sailors Memorial Auditorium, Oct 9 | TickPick

# The Doobie Brothers - Friday, October 9, 2026 8:00 PM at Soldiers & Sailors Memorial Auditorium, Chattanooga, TN

Experience the magic of live music with The Doobie Brothers at Soldiers & Sailors Memorial Auditorium on Friday, October 9, 2026! Get your tickets for this incredible concert and enjoy an unforgettable musical performance.

Friday, October 9, 2026 8:00 PM

## Soldiers & Sailors Memorial Auditorium

399 Mccallie Avenue, Chattanooga, TN

The Doobie Brothers

### The Doobie Brothers at Soldiers & Sailors Memorial Auditorium

Buy The Doobie Brothers tickets to their concert on Friday, October 9, 2026 to catch them in action at Soldiers & Sailors Memorial Auditorium in Chattanooga. The Doobie Brothers concerts are known to be incredible, and you can get cheap Concerts tickets without any hidden fees and at the guaranteed best prices on TickPick. Concerts at Soldiers & Sailors Memorial Auditorium are electric, with the venue providing excellent acoustics so you can hear all of The Doobie Brothers's songs the way fans should.

### The Doobie Brothers at Soldiers & Sailors Memorial Auditorium Prices

Prices for The Doobie Brothers tickets at Soldiers & Sailors Memorial Auditorium on Friday, October 9, 2026 start at $90. You'll find the cheapest The Doobie Brothers tickets on TickPick, and you can Track and Freeze Prices on our mobile app to buy at the best time and even find great deals on last-minute The Doobie Brothers tickets. You can also check out our interactive Soldiers & Sailors Memorial Auditorium seating chart to help find the perfect seat for you and your crew. You can always buy The Doobie Brothers tickets with confidence on TickPick, where we ensure every Concerts ticket you purchase is backed by our 100% BuyerTrust guarantee.

The Doobie Brothers

Fri Oct 9 at 8:00PM • Soldiers & Sailors Memorial Auditorium</content>
</result>

<result id="4">
<title>The Doobie Brothers, Soldiers and Sailors Memorial Auditorium, Oct 9, 2026 Tickets, Chattanooga, TN</title>
<url>https://www.jambase.com/show/the-doobie-brothers-soldiers-and-sailors-memorial-auditorium-20261009</url>
<content>The Doobie Brothers, Soldiers and Sailors Memorial Auditorium, Oct 9, 2026 Tickets, Chattanooga, TN

 Fri, Oct 9, 2026 at Soldiers and Sailors Memorial Auditorium, Chattanooga, TN 

- 8:00 pm
- From $64.30

- $64.30 to $648.40

 Find Tickets
- - Resale Tickets

 Tap for Prices
- - Resale Tickets

 Tap for Prices
- - Resale Tickets

 Tap for Prices
- - Resale Tickets

 Tap for Prices

## Lineup

 Tap the to get new show alerts.

- 

#### The Doobie Brothers

11 upcoming dates

 Click to register or log in.

## About the Show The Doobie Brothers Chattanooga At-a-Glance 

| Date & Time | Oct 9, 2026 8:00 pm |
| --- | --- |
| Venue | Soldiers and Sailors Memorial Auditorium 399 McCallie Avenue Chattanooga, TN 37402 United States Map & Directions |
| Artist | The Doobie Brothers |

## About the Show The Doobie Brothers Chattanooga At-a-Glance</content>
</result>
---


### Turn 13 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [An Evening With Celtic Thunder 2026: Celebrate Your Favorite Songs at The Walker Theatre, Chattanooga, (Oct 9, 2026) – Extra Chill Events](https://events.extrachill.com/events/an-evening-with-celtic-thunder-2026-celebrate-your-favorite-songs)
2. [An Evening With Celtic Thunder 2026: Celebrate Your Favorite Songs · Fri, Oct 9 · showmeshows](https://showmeshows.com/chattanooga/events/celtic-thunder-at-walker-theatre-2026-10-09-ZSpPq2)
3. [The Walker Theatre - Chattanooga, TN | Tickets, 2026 Event Schedule, Seating Chart](https://www.ticketmaster.com/the-walker-theatre-tickets-chattanooga/venue/222568)
4. [An Evening With Celtic Thunder 2026: Celebrate Your Favorite Songs at The Walker Theatre on Fri, Oct 9, 2026, 8:00 PM - Live Nation](https://www.livenation.com/event/G5viZ_k11vEMB/an-evening-with-celtic-thunder-2026-celebrate-your-favorite-songs)
5. [Celtic Thunder Chattanooga tickets - Walker Theatre - TN - 10/09/2026 | Vivid Seats](https://www.vividseats.com/celtic-thunder-tickets-chattanooga-walker-theatre---tn-10-9-2026/production/6756615)

Synthesis:
Celtic Thunder performs “An Evening With Celtic Thunder 2026: Celebrate Your Favorite Songs” at The Walker Theatre, 399 McCallie Ave., Chattanooga, on Friday, October 9, 2026, at 8:00 PM; doors are listed for 7:00 PM. [1][2] Tickets are available through Ticketmaster and Live Nation. [3][4] Current secondary-market listings range from about $56 to $116.25, with an average near $92–$93. [5][6][7]

Highlights:
<result id="1">
<title>An Evening With Celtic Thunder 2026: Celebrate Your Favorite Songs at The Walker Theatre, Chattanooga, (Oct 9, 2026) – Extra Chill Events</title>
<url>https://events.extrachill.com/events/an-evening-with-celtic-thunder-2026-celebrate-your-favorite-songs</url>
<content>An Evening With Celtic Thunder 2026: Celebrate Your Favorite Songs at The Walker Theatre, Chattanooga, (Oct 9, 2026) – Extra Chill Events

# An Evening With Celtic Thunder 2026: Celebrate Your Favorite Songs 

An Evening With Celtic Thunder 2026 brings Celtic Thunder to Chattanooga for an evening of the group’s favorite songs at The Walker Theatre.

The event is scheduled for October 9, 2026, at 8:00 PM. Venue security screening and prohibited-item policies apply; contact the box office for accessibility information.

 October 9, 2026 8:00 pm 

 📍 The Walker Theatre 399 McCallie Avenue, Chattanooga, TN, 37402 Phone: (317) 236-2099 

### Venue Location

 The Walker Theatre 399 McCallie Avenue, Chattanooga, TN, 37402 View venue on OpenStreetMap 

## About The Walker Theatre

The Walker Theatre is located in Chattanooga, TN.

Recent shows at The Walker Theatre include Trombone Shorty & Orleans Avenue (October 8, 2026) and Little Big Town – For The Art Of It Tour (October 8, 2026).</content>
</result>

<result id="2">
<title>An Evening With Celtic Thunder 2026: Celebrate Your Favorite Songs · Fri, Oct 9 · showmeshows</title>
<url>https://showmeshows.com/chattanooga/events/celtic-thunder-at-walker-theatre-2026-10-09-ZSpPq2</url>
<content>An Evening With Celtic Thunder 2026: Celebrate Your Favorite Songs · Fri, Oct 9 · showmeshows

# Celtic Thunder at Walker Theatre

Friday, October 9, 2026 at 8:00 PM

Doors 7:00pm· Celtic

## Artist

### Celtic Thunder

Celtic Thunder is an Irish singing group and stage show known for its eclectic, theatrical style show. The group is backed by the Celtic Thunder Band on their concert tours, and their live shows are known for the use of dramatic set pieces, visual effects, and highly choreographed staging.

### Walker Theatre

Map: 399 McCallie Ave· Downtown

Website ↗·(423) 757-5580 (4237575580)</content>
</result>

<result id="3">
<title>The Walker Theatre - Chattanooga, TN | Tickets, 2026 Event Schedule, Seating Chart</title>
<url>https://www.ticketmaster.com/the-walker-theatre-tickets-chattanooga/venue/222568</url>
<content>October 9, 2026

Friday 08:00 PMOpen additional information for An Evening With Celtic Thunder 2026: Celebrate Your Favorite Songs, 10/9/26, 8:00 PMAn Evening With Celtic Thunder 2026: Celebrate Your Favorite Songs

Find TicketsAn Evening With Celtic Thunder 2026: Celebrate Your Favorite Songs, 10/9/26, 8:00 PM
...
BerensNurse Blake ... & Brad Sherwood ... ig NotaroOz</content>
</result>

<result id="4">
<title>An Evening With Celtic Thunder 2026: Celebrate Your Favorite Songs at The Walker Theatre on Fri, Oct 9, 2026, 8:00 PM - Live Nation</title>
<url>https://www.livenation.com/event/G5viZ_k11vEMB/an-evening-with-celtic-thunder-2026-celebrate-your-favorite-songs</url>
<content>## Lineup

- Celtic Thunder

Fri, Oct 9 ▪︎ 8 PM

# An Evening With Celtic Thunder 2026: Celebrate Your Favorite Songs

The Walker Theatre

Chattanooga, TN</content>
</result>

<result id="5">
<title>Celtic Thunder Chattanooga tickets - Walker Theatre - TN - 10/09/2026 | Vivid Seats</title>
<url>https://www.vividseats.com/celtic-thunder-tickets-chattanooga-walker-theatre---tn-10-9-2026/production/6756615</url>
<content>Celtic Thunder Chattanooga tickets - Walker Theatre - TN - 10/09/2026 | Vivid Seats
...
## Is Celtic Thunder Coming to Chattanooga in 2026?

 Yes! Celtic Thunder Chattanooga (TN) tickets are available now for the 2026 Celtic Thunder tour. 

## Are Celtic Thunder Chattanooga Tickets Sold Out?

 Even for sold out shows, Vivid Seats usually has tickets. Browse Celtic Thunder Walker Theatre - TN tickets on this page
...
On Celtic Thunder tours, there are usually numerous options for fans to check out Celtic Thunder in person, whether for the Celtic Thunder Walker Theatre - TN show in Chattanooga on Oct 9 or in nearby tour stops. If you can’t make the Celtic Thunder Chattanooga concert, check our Celtic Thunder page for a full list of tour stops.

## Celtic Thunder Chattanooga Setlist - Oct 9 

The setlist for the Celtic Thunder Chattanooga concert at Walker Theatre - TN should feature some of the most memorable songs from Celtic Thunder mixed in with some more recent work. The Celtic Thunder Chattanooga setlist may be slightly different than the list of songs performed at other Celtic Thunder shows.</content>
</result>
---


### Turn 14 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Chattanooga - Creature Comforts](https://creaturecomforts.co/chattanooga/)
2. [Babylon Rave – Fri, Oct 9 · Chattanooga](https://venunite.com/events/babylon-rave)
3. [Upcoming Calendar — The Signal](https://www.thesignaltn.com/tickets)

Synthesis:
Hairitage is scheduled to play Creature Comforts Beer Garden in Chattanooga on Friday, October 9, 2026, at 8:00 PM. [1][2] Creature Comforts is in the Foundries District at Foundry Plaza. [3] The Signal’s October 9 event is Babylon Rave, not Hairitage; Cannons’ Everything Glows Tour is at The Signal on October 14. [4][5]

Highlights:
<result id="1">
<title>Chattanooga - Creature Comforts</title>
<url>https://creaturecomforts.co/chattanooga/</url>
<content>Chattanooga - Creature Comforts
...
Located in Chattanooga’s historic Foundries District, the Creature Comforts Beer Garden opened in April 2026 in tandem with the new 8,000 seat home of the Chattanooga Lookouts, Erlanger Park.

The revitalization of Foundries District represents a new western gateway to the city, being situated between the Tennessee River and the Chattanooga Riverwalk greenway, with expansive views of Lookout Mountain.
...
28 ... free and plentiful on ... , the same lot will be available for parking ... an $8 ... . We’re located directly
...
Creature Comforts is a proud sponsor of the Creature Concert Series, which takes place within Erlanger park 5-6:30pm on Saturdays throughout the season.
...
Foundry Plaza Chattanooga, TN, 37408
...
### Chattanooga, TN

Foundry Plaza Chattanooga, TN, 37408</content>
</result>

<result id="2">
<title>Babylon Rave – Fri, Oct 9 · Chattanooga</title>
<url>https://venunite.com/events/babylon-rave</url>
<content>Babylon Rave – Fri, Oct 9 · Chattanooga

# Babylon Rave

Friday, October 9, 2026 · 9:00 PM EDT · The Parlour at The Signal · Chattanooga, TN

Reminders arrive the day before, with our daily picks. Unsubscribe any time.

VenuNite aggregates event details from Ticketmaster. Dates, times, prices, age rules, accessibility, and ticket availability can change. Check the linked source before buying tickets or making plans.

Last updated Friday, October 2, 2026 Report incorrect info

## About this event

Get ready to kick off Pride season with an electrifying NYE-style countdown celebration unlike anything else in Chattanooga. Lose yourself in the music, lights, and energy as we count down to Pride together---then find yourself on the dance floor surrounded by community, joy, and unapologetic self-expression. Dance late, celebrate loudly, and help us welcome Pride with an unforgettable night of color, connection, and rave-inspired excitement. -- Ticket prices include all fees and taxes. Tickets purchased at the box office have reduced fees. The Box Office at The Signal is open every Friday from 10am-4pm. Address: 21 Choo Choo Ave, Chattanooga, TN 37402 -- PLEASE NOTE - The Signal is a cashless venue. Only credit or debit cards are accepted at the bars, box office or guest services. PLEASE RIDESHARE - Parking is limited around the venue. We strongly recommend using rideshare apps like Uber or Lyft for transportation to and from the venue. There is a designated rideshare pick up / drop off location near the entrance for your convenience.

## Date & Time

Date
: Friday, October 9, 2026
Time
: 9:00 PM EDT

## Venue

The Parlour at The Signal

21 Choo Choo Avenue, Chattanooga, TN, 37402</content>
</result>

<result id="3">
<title>Upcoming Calendar — The Signal</title>
<url>https://www.thesignaltn.com/tickets</url>
<content>Oct 9

# Babylon Rave hosted by Chattanooga Pride

- Friday, October 9, 2026
- 9:00 PM 11:59 PM 
- The Parlour at The Signal (map)
- Google Calendar ICS

Doors: 8:30pm

Get ready to kick off Pride season with an electrifying NYE-style countdown celebration unlike anything else in Chattanooga. Lose yourself in the music, lights, and energy as we count down to Pride together.

This event is 18+ only.

 

Oct 10
...
# Cannons: The Everything Glows Tour

- Wednesday, October 14, 2026
- 8:00 PM 11:00 PM 
- The Signal (map)
- Google Calendar ICS

Doors: 6:30pm

Everything Glows radiates a strong sense of camaraderie between the band, who bear witness to one another through travails and triumphs and highs and lows of the past few years…Everything Glows is Cannons, cutting itself free.

 

Oct 22</content>
</result>
---

Title: Upcoming Calendar — The Signal
URL: https://www.thesignaltn.com/tickets
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\6dfdc9b2-7a4f-44cf-b67d-e6fcd2faa0c0.txt
Size: 20.7 KB, 828 lines
Use shell / grep / read_file on this path to inspect the page; no follow-up fetch is needed.
---


### Turn 15 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Get official Spotify and YouTube links for tonight's headline acts.","search_term":"Doobie Brothers Spotify artist YouTube China Grove official Celtic Thunder Spotify Nik Parr Selfless Lovers Spotify"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm local Friday shows at Songbirds, Puckett's, Creature Comforts, and Barking Legs.","search_term":"Songbirds Chattanooga October 9 2026 Nik Parr Jason Lyles Puckett's Hairitage Creature Comforts"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm The Family show at Woodshop and The Silent Light at Barking Legs are still on for tonight.","search_term":"The Family Woodshop Listening Room Chattanooga October 9 Dylan LeBlanc Silent Light Barking Legs"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.songkick.com/metro-areas/7178-us-chattanooga"}
- namespace: cursor
- toolName: WebFetch

### Turn 16 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [The Doobie Brothers | Spotify](https://open.spotify.com/artist/39T6qqI0jDtSWWioX8eGJz)
2. [Nik Parr & The Selfless Lovers | Spotify](https://open.spotify.com/artist/2Y5eQJAOfddFJoxRXzMrnc)
3. [Kindred Spirits - song and lyrics by Celtic Thunder, Emmet Cahill | Spotify](https://open.spotify.com/track/2pLBx1yACV9bliXUxaxwME)

Synthesis:
Yes. The Doobie Brothers have an official Spotify artist page and “China Grove” is listed in their catalog [1][2]. Nik Parr & The Selfless Lovers also have an official Spotify artist page [3]. Celtic Thunder appears on Spotify through tracks such as “Kindred Spirits” [4], but the results do not provide a direct Celtic Thunder artist-page link.

Highlights:
<result id="1">
<title>The Doobie Brothers | Spotify</title>
<url>https://open.spotify.com/artist/39T6qqI0jDtSWWioX8eGJz</url>
<content>The Doobie Brothers | Spotify

# The Doobie Brothers
...
by The Doobie Brothers
...
5 Play China Grove by The Doobie Brothers
...
2,129,269
...
For over five decades, The Doobie Brothers have been known for delivering mind-blowing, roots based, harmony-laden, guitar-driven rock and roll – all of which recently culminated in an induction into the 2020 Rock & Roll Hall of Fame. Boasting one of the most loyal fan bases in music, selling more than 48 million albums, and winning four GRAMMY? Awards, The Doobie Brothers continue to write and record new material and tour the world. Their No. 1 singles “Black Water” and “What a Fool Believes," both gold, lead a catalog of indelible songs that include: “Listen to the Music,” “China Grove,” “Jesus Is Just Alright,” “Rockin’ Down the Highway,” “Long Train Runnin’,” “Take Me In Your Arms,” "Takin’ it to the Streets,” “Minute by Minute,” “You Belong to Me,” “The Doctor” and more. In all, the Doobies have tallied up five top 10 singles and 16 top 40 hits. Beginning with their multi-million-selling sophomore collection Toulouse Street, the Doobies have 3 multi-platinum, 7 platinum, and 14 Gold albums. Best of the Doobies has sold more than 12 million copies – a rare “diamond record.” In 2021, the band kicked off their 50th anniversary tour which reunited Tom Johnston, Michael McDonald, Pat Simmons, and John McFee for 49 stops before concluding in 2022. In 2025 The Doobie Brothers were inducted into the Songwriters Hall of Fame. The new studio album WALK THIS ROAD featuring Johnston, McDonald, Simmons and McFee is out now.
...
Play The Doobie Brothers: Summer Playlist Essentials

The Doobie Brothers: Summer
...
The Doobie Brothers' best playlist for a summer road trip. Enjoy their greatest classics and modern hits. Listen to the Music, Takin' It to the Streets, China Grove, Black Water, and more!”</content>
</result>

<result id="2">
<title>Nik Parr & The Selfless Lovers | Spotify</title>
<url>https://open.spotify.com/artist/2Y5eQJAOfddFJoxRXzMrnc</url>
<content>Nik Parr & The Selfless Lovers | Spotify
...
# Nik Parr & The Selfless Lovers

4,319 monthly listeners
...
Nik Parr & The Selfless Lovers Radio
...
Born and raised in the Gulf Coast town of Corpus Christi, Nik Parr is bringing a new energy to an old tradition, Texas Rock n' Roll. Self taught on piano, Nik never read sheet music, and instead, was drawn to the larger than life stage presence of greats like Little Richard, Jerry Lee Lewis, Dr. John, and Ray Charles. Nik's dad, also a self-taught piano player, showed Nik how to use his ear to "hear out," notes and introduced him to his love for rock n' roll; bands like The Rolling Stones, ZZ Top, The Grateful Dead. At age 17, Nik moved to Austin and cut his teeth in the local music scene, bringing his saxophone (and fake ID) out to blues clubs on the East Side. There, Nik played with many of the local legends and fell in love with soul, funk, r&b and blues. By day, Nik was barely passing business school, and by night he was learning the ropes of being a pro sax player. Fast forward to 2018, Nik quit his day job and went full in on his band "Nik Parr & The Selfless Lovers.'' For years, he handled his bookings, pretending to be his own agent, and worked odd jobs to make ends meet. By 2021, Nik had built his band to a touring success with over 150 live shows per year. As of 2024, Nik has shared the stage with many of the major acts in roots music: Marc Broussard, Black Joe Lewis, The Suffers, Rebirth Brass Band, The Soul Rebels, GA 20, Big Sam's Funky Nation, Chapel Hart. He is currently finishing his EP "American Lover Boy," produced by Low Cut Connie.
...
Nik Parr & The ... Nikolaus Parr -</content>
</result>

<result id="3">
<title>Kindred Spirits - song and lyrics by Celtic Thunder, Emmet Cahill | Spotify</title>
<url>https://open.spotify.com/track/2pLBx1yACV9bliXUxaxwME</url>
<content>Kindred Spirits - song and lyrics by Celtic Thunder, Emmet Cahill | Spotify
...
# Kindred Spirits

Celtic Thunder

• Inspirational•2017•3:49•418,615

Artist

Celtic Thunder
...
Emmet Cahill
...
## Emmet Cahill
...
## Fans also like
...
Paul Byrom</content>
</result>
---


### Turn 17 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Nik Parr & the Selfless Lovers - Songbirds Venue](https://venue.songbirds.org/event/nikparr/)
2. [Nik Parr & The Selfless Lovers Chattanooga Tickets, Songbirds Oct 09, 2026 | Bandsintown](https://www.bandsintown.com/e/1039451482-nik-parr-and-the-selfless-lovers-at-songbirds)
3. [Jason Lyles Duo | Fri, Oct 9, 2026 | Chattanooga, Tennessee](https://www.bridge.live/event/4eecd796-ea54-495f-b945-13b092ba9b33)
4. [TheFamily10.9.26](https://kickassconcerts.ticketspice.com/thefamily10926)
5. [Celtic Thunder Tickets, Live at The Walker Theatre, Chattanooga on Oct 09, 2026 | Consequence Live](https://concerts.consequence.net/events/celtic-thunder-at-the-walker-theatre-on-2026-10-09-20-00)

Synthesis:
On Friday, October 9, 2026, Chattanooga has Nik Parr & The Selfless Lovers at Songbirds, 206 W. Main St., 7:00 PM [1][2]. Jason Lyles Duo is at Puckett’s Chattanooga, 7:30–9:00 PM [3]. Other listed events include The Family at The Woodshop Listening Room, 6:00 PM, and Celtic Thunder at Walker Theatre, 8:00 PM [4][5]. No results confirm events at Hairitage or Creature Comforts.

Highlights:
<result id="1">
<title>Nik Parr & the Selfless Lovers - Songbirds Venue</title>
<url>https://venue.songbirds.org/event/nikparr/</url>
<content>Nik Parr & the Selfless Lovers - Songbirds Venue

# Nik Parr & the Selfless Lovers

October 9 @ 7:00 pm

Nik Parr & the Selfless Lovers Live in Chattanooga | Songbirds
...
Nik Parr & The Selfless Lovers are a high-energy, piano-driven roots rock band hailing from Austin, Texas. Imagine the raw passion of Bruce Springsteen colliding with the electrifying showmanship of Jerry Lee Lewis—New Orleans late-night revelry infused with Southern soul and a Texas Gulf Coast groove. And if that’s not enough, Nik Parr takes it to the next level, playing saxophone and piano at the same time—you’ve got to see it to believe it. Known for their dynamic live performances, Nik Parr & The Selfless Lovers have shared the stage with some of the biggest names in roots music, including Marc Broussard, Rebirth Brass Band, Big Bad Voodoo Daddy, Black Joe Lewis, The Soul Rebels, Dumpstaphunk, The Heavy Heavy, Shinyribs, The Damn Quails, Eddie 9 Volt, Two Tons of Steel. With a relentless touring schedule of over 150 shows per year across the country, the band continues to build a dedicated following. Nik’s upcoming EP, American Lover Boy, produced by Low Cut Connie, is set for release in Spring 2026. Stay tuned—big things are coming. For more, find Nik Parr & The Selfless Lovers on Spotify.
...
## Details 

- Date: October 9 
- Time:

 7:00 pm 
- Event Category: Concerts
- Event Tags: bar with live music, Chattanooga concerts, Chattanooga live music, Chattanooga nightlife, downtown Chattanooga, live music, live music Tennessee, piano, rock music, rock&roll music, things to do Chattanooga, upcoming concert
- Website: https://eventim.us/nikparr26 

## Organizer

- Songbirds
- Phone 4235312473 
- Email info@songbirdsfoundation.org 
- View Organizer Website 

## Venue 

- Songbirds
- 206 W Main Street Chattanooga, TN 37408 United States + Google Map</content>
</result>

<result id="2">
<title>Nik Parr & The Selfless Lovers Chattanooga Tickets, Songbirds Oct 09, 2026 | Bandsintown</title>
<url>https://www.bandsintown.com/e/1039451482-nik-parr-and-the-selfless-lovers-at-songbirds</url>
<content>Nik Parr & The Selfless Lovers Chattanooga Tickets, Songbirds Oct 09, 2026 | Bandsintown

# Nik Parr & The Selfless Lovers 

Songbirds

Chattanooga, TN

## Fri, Oct 9, 2026

7:00 PM

## What fans are saying

meebeegeebee

Nik Parr & The Selfless Lovers

Genres: Rock, Rock And Roll, Southern Rock, Soul, Retro Soul, Indie Rock

Band Members: Nik Parr- Lead vocals

Hometown: Austin, Texas

## About the venue

Songbirds

206 W Main St, Chattanooga, TN

Follow Get directions</content>
</result>

<result id="3">
<title>Jason Lyles Duo | Fri, Oct 9, 2026 | Chattanooga, Tennessee</title>
<url>https://www.bridge.live/event/4eecd796-ea54-495f-b945-13b092ba9b33</url>
<content>Jason Lyles Duo | Fri, Oct 9, 2026 | Chattanooga, Tennessee

Tonight · Fri, Oct 9 · 7:30 PM EDT

# 🌟 Jason Lyles Duo

Live @ Puckett’s Chattanooga · Main Stage

Puckett's Restaurant - Downtown Chattanooga, West Aquarium Way, Chattanooga, TN, USA

## Lineup

Jason Lyles Duo

Duo · Americana, Rock

Tonight

Free entry

Fri, Oct 9, 2026 · 7:30 PM – 9:00 PM EDT

### Puckett’s Chattanooga

Puckett's Restaurant - Downtown Chattanooga, West Aquarium Way, Chattanooga, TN, USA

Puckett’s has built a name on hosting live, local music and serving Southern staples in a laid-back and down-home atmosphere.</content>
</result>

<result id="4">
<title>TheFamily10.9.26</title>
<url>https://kickassconcerts.ticketspice.com/thefamily10926</url>
<content>TheFamily10.9.26

The Family brings together four acclaimed musicians from the legendary Muscle Shoals music scene—internationally celebrated singer-songwriter Dylan LeBlanc, hit songwriter James LeBlanc, Nashville Star winner Angela Hacker, and acclaimed songwriter and The Voice artist Bay Simpson. Bound by both blood and music, the family formed the band during the pandemic, finding healing, redemption, and renewed connection through songwriting after years of successful solo careers. Recorded at the iconic FAME Studios, their music blends the rich harmony and warmth of '70s folk-rock with the soul and authenticity that have made Muscle Shoals famous, creating a powerful sound rooted in family, second chances, and timeless American songwriting.

A night not to be missed at the best sounding little music venue in Chattanooga!

WHERE: 5500 SAINT ELMO AVE, Chattanooga, TN 37409

WHEN: FRIDAY October 9th, 2026

WHAT TIME: Doors 5PM. Show 6PM</content>
</result>

<result id="5">
<title>Celtic Thunder Tickets, Live at The Walker Theatre, Chattanooga on Oct 09, 2026 | Consequence Live</title>
<url>https://concerts.consequence.net/events/celtic-thunder-at-the-walker-theatre-on-2026-10-09-20-00</url>
<content>Celtic Thunder Tickets, Live at The Walker Theatre, Chattanooga on Oct 09, 2026 | Consequence Live

## Oct 09, 2026

#### 08:00 PM (America/New_York) 

#### Chattanooga, Tennessee 

## Ticket ON SALE

## Venue Details

The Walker Theatre

 399 McCallie Avenue Chattanooga, Tennessee 37402 USA 

Please Note</content>
</result>
---


### Turn 18 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [The Woodshop Listening Room](https://thewoodshoplisteningroom.com/)
2. [The Family · The Woodshop · Fri, Oct 9 · showmeshows](https://showmeshows.com/chattanooga/events/the-family-at-the-woodshop-2026-10-09-5he0rh)
3. [The Silent Light presents Live Metal Scoring to Silent Films · ChattTonight](https://chatttonight.com/show/0d2bb1e3-7bee-48f9-aa47-40fb91f0558a)
4. [TheFamily10.9.26](https://kickassconcerts.ticketspice.com/thefamily10926)
5. [ABOUT — The Woodshop Listening Room](https://thewoodshoplisteningroom.com/about)

Synthesis:
On Friday, October 9, 2026, The Family—featuring Dylan LeBlanc, James LeBlanc, Angela Hacker, and Bay Simpson—plays The Woodshop Listening Room in St. Elmo, Chattanooga, at 6:00 PM; doors open at 5:00 PM. [1][2] Separately, The Silent Light presents live metal scoring to silent films at Barking Legs Theater, 1307 Dodds Ave, from 7:30–10:30 PM. [3]

Highlights:
<result id="1">
<title>The Woodshop Listening Room</title>
<url>https://thewoodshoplisteningroom.com/</url>
<content># FRIDAY OCTOBER 9TH, 2026

 

The Family brings together four acclaimed musicians from the legendary Muscle Shoals music scene—internationally celebrated singer-songwriter Dylan LeBlanc, hit songwriter James LeBlanc, Nashville Star winner Angela Hacker, and acclaimed songwriter and The Voice artist Bay Simpson. Bound by both blood and music, the family formed the band during the pandemic, finding healing, redemption, and renewed connection through songwriting after years of successful solo careers. Recorded at the iconic FAME Studios, their music blends the rich harmony and warmth of '70s folk-rock with the soul and authenticity that have made Muscle Shoals famous, creating a powerful sound rooted in family, second chances, and timeless American songwriting.

A night not to be missed at the best sounding little music venue in Chattanooga!

WHERE: 5500 SAINT ELMO AVE, Chattanooga, TN 37409

WHEN: FRIDAY October 9th, 2026

WHAT TIME: Doors 5PM. Show 6PM

Come early for Dinner & Drink Specials at The Woodshop Listening Room</content>
</result>

<result id="2">
<title>The Family · The Woodshop · Fri, Oct 9 · showmeshows</title>
<url>https://showmeshows.com/chattanooga/events/the-family-at-the-woodshop-2026-10-09-5he0rh</url>
<content>The Family · The Woodshop · Fri, Oct 9 · showmeshows

# The Family at The Woodshop

Friday, October 9, 2026 at 6:00 PM

Doors 5:00pm· Funk

The Family brings together four acclaimed musicians from the legendary Muscle Shoals music scene—internationally celebrated singer-songwriter Dylan LeBlanc, hit songwriter James LeBlanc, Nashville Star winner Angela Hacker, and acclaimed songwriter and The Voice artist Bay Simpson. Bound by both blood and music, the… Read more Show less

The Family brings together four acclaimed musicians from the legendary Muscle Shoals music scene—internationally celebrated singer-songwriter Dylan LeBlanc, hit songwriter James LeBlanc, Nashville Star winner Angela Hacker, and acclaimed songwriter and The Voice artist Bay Simpson. Bound by both blood and music, the family formed the band during the pandemic, finding healing, redemption, and renewed connection through songwriting after years of successful solo careers. Recorded at the iconic FAME Studios, their music blends the rich harmony and warmth of '70s folk-rock with the soul and authen
...
The Family can refer ... 6 different artists: an American R&B band, a British country/folk/blues band, a psychedelic blues/country/tropicalia band, and an 2 different Australian bands a punk grunge type band, a lo ... fi electronica group, and an ... 's garage rock ... sunshine pop outfit ... The Family that were ... label Paisley Park ... members of The Time (J ... , Jerome Benton and St. Paul Peterson), Eric Leeds (brother of Prince's tour manager Alan Leeds) and Susannah Melvoin, the twin sister of Wendy Melvoin, ... s guitarist in ... band The Revolution and ... ). The band ... 993 ... 2 full length cd albums in ... 1990s entitled "Bleeding in" and "Hatemail" ... ) A mid 1960's garage band ... sunshine pop group who released the Scott McKenzie- ... "San Francisco Waits" as a 45 in
...
### The Woodshop

Map: 5500 St Elmo Ave· St. Elmo</content>
</result>

<result id="3">
<title>The Silent Light presents Live Metal Scoring to Silent Films · ChattTonight</title>
<url>https://chatttonight.com/show/0d2bb1e3-7bee-48f9-aa47-40fb91f0558a</url>
<content>The Silent Light presents Live Metal Scoring to Silent Films · ChattTonight

# The Silent Light presents Live Metal Scoring to Silent Films

Friday, October 9, 2026 · 7:30 PM – 10:30 PM

at Barking Legs Theater · 1307 Dodds Ave, Chattanooga, TN 37404

$16.80 – $27.30 Live music

Full show details are on the ticket site — grab tickets below for the latest info.

Lineup details haven't been posted yet.</content>
</result>

<result id="4">
<title>TheFamily10.9.26</title>
<url>https://kickassconcerts.ticketspice.com/thefamily10926</url>
<content>The Family brings together four acclaimed musicians from the legendary Muscle Shoals music scene—internationally celebrated singer-songwriter Dylan LeBlanc, hit songwriter James LeBlanc, Nashville Star winner Angela Hacker, and acclaimed songwriter and The Voice artist Bay Simpson. Bound by both blood and music, the family formed the band during the pandemic, finding healing, redemption, and renewed connection through songwriting after years of successful solo careers. Recorded at the iconic FAME Studios, their music blends the rich harmony and warmth of '70s folk-rock with the soul and authenticity that have made Muscle Shoals famous, creating a powerful sound rooted in family, second chances, and timeless American songwriting.

A night not to be missed at the best sounding little music venue in Chattanooga!

WHERE: 5500 SAINT ELMO AVE, Chattanooga, TN 37409

WHEN: FRIDAY October 9th, 2026

WHAT TIME: Doors 5PM. Show 6PM

Come early for Dinner & Drink Specials at The Woodshop Listening Room</content>
</result>

<result id="5">
<title>ABOUT — The Woodshop Listening Room</title>
<url>https://thewoodshoplisteningroom.com/about</url>
<content>ABOUT — The Woodshop Listening Room
...
The Woodshop Listening Room is an intimate ticketed concert venue and dinner-and-a-show room in St. Elmo, Chattanooga, operated by Jhett Black and Callie Sioux. With great sound, close-up performances, BBQ, cocktails, and weekly roots programming, The Woodshop is built around a full night out— come for dinner, settle in for the show, and experience live music the way it’s meant to be: up close and personal.
...
On the southernmost end of Chattanooga, in the historic neighborhood of St Elmo. Address: 5500 St. Elmo Avenue, Chattanooga, TN 37409
...
Doors open at 5pm, tickets start at $15, and music starts at 6pm! Tuesday Bluesday is hosted by award winning songwriter, bluesman and owner of The Woodshop, Jhett Black. Every Tuesday new touring, national, and local blues and roots artists are featured. This show is also recorded live for WUTC 88.1 monthly blues program. Enjoyment of the show encouraged!
...
Doors open at 8pm, tickets start at $15 (or you can reserve a table), music starts at 8:30pm! Scenic City soul night is hosted by Bryant Bass-Hitter with featured singers and performers each week. 
- Q: I WANT TO RENT THE WOODSHOP FOR AN EVENT. IS THAT POSSIBLE?
...
For our ticketed concerts yes, you do. For our weekly shows (Tuesday Bluesday, Thursday Night Soul, Forever Bluegrass Friday) you are welcome to enjoy a beer or dinner out in the beer garden without paying a cover till 8pm (in the event a second show begins at 8pm - in that case you will have to purchase a ticket). Otherwise, yes, buying a ticket is necessary to enjoy the music we bring in from regional to national and international professional musicians!
...
thewoodsh ... woodshopchatt ... anything new or</content>
</result>
---

Title: The Woodshop Listening Room
URL: https://thewoodshoplisteningroom.com/
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\e1721328-4dec-40fa-89ef-d71b17f100fd.txt
Size: 26.4 KB, 411 lines
Use shell / grep / read_file on this path to inspect the page; no follow-up fetch is needed.
---


### Turn 19 (Function)
[tool_response]
# Content from https://www.songkick.com/metro-areas/7178-us-chattanooga

# Concerts in Chattanooga

Find tickets to all live music, concerts, tour dates and festivals in and around Chattanooga.

Currently there are 154 upcoming events.

## 154 upcoming concerts

- Friday 09 October 2026
- 

 Doobie Brothers 

 Soldiers & Sailors Memorial Auditorium, Chattanooga, TN, US 
- 

 Hairitage 

 Creature Comforts Beer Garden, Chattanooga, TN, US 
- 

 Nik Parr & the Selfless Lovers 

 Songbirds - Old Location, Chattanooga, TN, US 
- Friday 09 October 2026 – Friday 09 October 2026
- 

 An Evening With Celtic Thunder 2026 Celtic Thunder 

 The Walker Theatre, Chattanooga, TN, US 
- Saturday 10 October 2026
- 

 All Them Witches 

 The Signal - Concert Hall, Chattanooga, TN, US 
- 

 Blake Whiten 

 The Barrelhouse Ballroom, Chattanooga, TN, US 
- 

 Mary Kate Farmer and Macartney Reinhardt 

 Songbirds - Old Location, Chattanooga, TN, US 
- 

 Austin Royale 

 The Boneyard, Chattanooga, TN, US 
- Saturday 10 October 2026 – Sunday 11 October 2026
- 

 CaveFest at The Caverns 2026 Gillian Welch 

 The Caverns, Pelham, TN, US 
- 

 CaveFest - 2 Day Pass - with Gillian Welch & David Rawlings, Peter Rowan & Sam Grisman Project, and more 2026 Rising Appalachia, Peter Rowan, Gillian Welch and David Rawlings, Keller & The Keels, and Sam Grisman Project 

 The Caverns, Pelham, TN, US 
- 

 CaveFest - Saturday - with Peter Rowan & Same Grisman Project and more 2026 Peter Rowan and Sam Grisman Project 

 The Caverns, Pelham, TN, US 
- Sunday 11 October 2026
- 

 Pigeons Playing Ping Pong 

 The Barrelhouse Ballroom, Chattanooga, TN, US 
- 

 Southern Adventist University Wind Symphony 

 Southern Adventist University, Collegedale, TN, US 
- 

 Los Rehenes and Tropical del Bravo 

 Cabana's Night Club & Event Center, Chattanooga, TN, US 
- Sunday 11 October 2026 – Monday 12 October 2026
- 

 CaveFest - Sunday - with Gillian Welch and David Rawlings, Rising Appalachia, and more 2026 Peter Rowan and Sam Grisman Project 

 The Caverns, Pelham, TN, US 
- Tuesday 13 October 2026
- 

 Parcels 

 The Caverns, Pelham, TN, US 
- Wednesday 14 October 2026
- 

 CANNONS and Caroline Kingsbury 

 The Signal, Chattanooga, TN, US 
- 

 Evan McMillian Cat Campbell 

 The Reading Room, Chattanooga, TN, US 
- Friday 16 October 2026
- 

 STS9 

 The Caverns, Pelham, TN, US 
- 

 Kyle Kimbrell The Constellations 

 Cherry Street Tavern, Chattanooga, TN, US 
- 

 Banshees Cheyenne Medders 

 Songbirds Guitar Museum - Old Location, Chattanooga, TN, US 
- Saturday 17 October 2026
- 

 Lucero Joelton Mayfield 

 The Barrelhouse Ballroom, Chattanooga, TN, US 
- 

 STS9 

 The Caverns, Pelham, TN, US 
- 

 Slow Blink 

 Pennington's Books, Chattanooga, TN, US 
- Sunday 18 October 2026
- 

 Rodrigo y Gabriela 

 The Caverns, Pelham, TN, US 
- 

 Joshua Ray Walker 

 Songbirds - Old Location, Chattanooga, TN, US 
- Tuesday 20 October 2026
- 

 Billy Strings 

 Tivoli Theatre, Chattanooga, TN, US 
- Wednesday 21 October 2026
- 

 Billy Strings 

 Tivoli Theatre, Chattanooga, TN, US 
- 

 Chris Bernstorf, Visitor Pass, and Kevin Schlereth 

 Noah's House, Chattanooga, TN, US 
- 

 Trish Imbrogno 

 Chattanooga Convention Center, Chattanooga, TN, US 
- 

 Algernon Cadwallader 

 JJ's Bohemia, Chattanooga, TN, US 
- Thursday 22 October 2026
- 

 Rend Collective and Crowder 

 Abba's House, Hixson, TN, US 
- 

 Ratboys 

 The Signal, Chattanooga, TN, US 
- 

 Trish Imbrogno 

 Chattanooga Convention Center, Chattanooga, TN, US 
- Friday 23 October 2026
- 

 Rubik's Groove 

 Songbirds Guitar Museum - Old Location, Chattanooga, TN, US 
- 

 Trish Imbrogno 

 Chattanooga Convention Center, Chattanooga, TN, US 
- Friday 23 October 2026 – Saturday 24 October 2026
- 

 IBMA Live 2026 Leftover Salmon and Jason Carter 

 Barrellhouse Ballroom, Chattanooga, TN, US 
- Saturday 24 October 2026
- 

 Matt McCusker 

 The Walker Theatre, Chattanooga, TN, US 
- 

 The Fox & The Flame 

 The Woodshop, Chattanooga, TN, US 
- Sunday 25 October 2026
- 

 JOHNNYSWIM 

 The Caverns, Pelham, TN, US 
- Tuesday 27 October 2026
- 

 Nurse Blake 

 The Walker Theatre, Chattanooga, TN, US 
- Thursday 29 October 2026
- 

 Akira Yamaoka 

 The Caverns, Pelham, TN, US 
- 

 The Local Honeys Hunter Blalock 

 Songbirds - Old Location, Chattanooga, TN, US 
- Friday 30 October 2026
- 

 Hippie Sabotage 

 The Caverns, Pelham, TN, US 
- 

 Hippie Sabotage 

 The Caverns, Pelham, TN, US 
- 

 The Floating Men 

 Songbirds - Old Location, Chattanooga, TN, US 
- Saturday 31 October 2026
- 

 Hippie Sabotage 

 The Caverns, Pelham, TN, US 
- 

 The Funeral Portrait 

 The Signal - Concert Hall, Chattanooga, TN, US 
- 

 The Floating Men 

 Songbirds - Old Location, Chattanooga, TN, US 
- Saturday 31 October 2026 – Sunday 01 November 2026
- 

 WICKED BEATS FESTIVAL 2026 Exoplanet and Tropnetic 

 Chattanooga Bud Dispensary, Chattanooga, TN, US

### Turn 20 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find YouTube videos for the acts playing Chattanooga tonight.","search_term":"Doobie Brothers Listen to the Music official YouTube Celtic Thunder YouTube Dylan LeBlanc Spotify The Family Muscle Shoals"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find listen links for Jason Lyles, Hairitage, and The Silent Light.","search_term":"Jason Lyles Spotify YouTube Chattanooga Hairitage band Spotify The Silent Light metal Chattanooga"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.livenation.com/event/G5viZ_61K656t/the-doobie-brothers-walk-this-road-tour"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm whether Walker Theatre and Memorial Auditorium are the same room tonight.","search_term":"Soldiers and Sailors Memorial Auditorium vs Walker Theatre Chattanooga same venue 399 McCallie"}
- namespace: cursor
- toolName: WebSearch

### Turn 21 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [The Doobie Brothers - Listen To The Music (Official Audio)](https://www.youtube.com/watch?v=nbVE-1rHyVY)
2. [The Doobie Brothers - Listen To The Music (Live in Isolation)](https://www.youtube.com/watch?v=etGV7D3hYoY)
3. [The Doobie Brothers - Listen To The Music (Reprise) [Live From The Beacon Theater]](https://www.youtube.com/watch?v=2rtwH-MlyeE)
4. [The Family | Spotify](https://open.spotify.com/artist/2Tt3YBem4k37Cy2LS6HOfr)
5. [North Shore Artists - The Family](https://north-shore-artists.com/the-family)

Synthesis:
The Doobie Brothers’ official “Listen to the Music” audio is available on YouTube, released April 5, 2025; it is from Toulouse Street (1972). [1] The official channel also has a 2020 “Live in Isolation” version and a 2018 Beacon Theater live reprise. [2][3] Dylan LeBlanc’s The Family is a Muscle Shoals-based Americana/soul/indie-rock group featuring Dylan, James LeBlanc, Angela Hacker, and Bay Simpson; its debut album is Delusions of Grandeur. [4][5]

Highlights:
<result id="1">
<title>The Doobie Brothers - Listen To The Music (Official Audio)</title>
<url>https://www.youtube.com/watch?v=nbVE-1rHyVY</url>
<content>Official audio for The Doobie Brothers - "Listen To The Music" from 'Toulouse Street' (1972)

Listen to The Doobie Brothers’ latest release here https://doobies.lnk.to/WTR

Subscribe to The Doobie Brothers channel https://lnk.to/SubscribetoDoobieBrothers

Watch all of The Doobie Brothers’ official videos here https://lnk.to/DoobieBrothersOfficialVideos
Listen to more The Doobie Brothers here https://lnk.to/DoobieBrothersStreamingAY

Stay In Touch with The Doobie Brothers…
🎶 Website https://thedoobiebrothers.com/
🎤 Tour dates https://thedoobiebrothers.com/events
🎸 Facebook https://www.facebook.com/thedoobiebrothers
🔈 Twitter https://twitter.com/TheDoobieBros
🎹 Instagram https://www.instagram.com/doobiebrothersofficial
📷 Flickr https://www.flickr.com/photos/doobiebrothersofficial

*******************

Welcome to the official YouTube channel for The Doobie Brothers featuring official videos for iconic hits like “Black Water,” “What a Fool Believes," “Listen to the Music,” “China Grove,” “Jesus Is Just Alright,” “Rockin’ Down the Highway,” “Long Train Runnin’,” “Take Me In Your Arms,” "Takin’ it to the Streets,” “Minute by Minute,” “You Belong to Me,” “The Doctor” and the platinum-certified album ‘Toulouse Street.’

The Doobie Brothers have been delivering mind-blowing, roots-based, harmony-laden, guitar-driven rock and roll for more than four decades, selling more than 48 million albums and winning four GRAMMY Awards. Boasting one of the most loyal fan bases in music, The Doobie Brothers continue to write and record new material and tour the world. The Doobies have tallied up five top 10 singles, 16 top 40 hits, and 3 multi-platinum, 7 platinum, and 14 Gold albums.

Subscribe to the channel and ring the bell to stay updated with The Doobie Brothers.</content>
</result>

<result id="2">
<title>The Doobie Brothers - Listen To The Music (Live in Isolation)</title>
<url>https://www.youtube.com/watch?v=etGV7D3hYoY</url>
<content># The Doobie Brothers - Listen To The Music (Live in Isolation)

- Channel: The Doobie Brothers
- Length: 04:34
- Views: 1.5M
- Likes: 43.2K
- Published: 2020-06-10T13:57:43-07:00
- Category: Music
- Keywords: The Doobie Brothers, Doobie Brothers, Doobie Brothers music, Doobie Brothers music videos, Doobie Brothers videos, Doobie Brothers songs, Doobie Brothers playlist, Doobie Brothers greatest hits, Doobie Brothers lyrics, Doobie Brothers live, Doobie Brothers best songs, Doobie Brothers exitos, Musica de Doobie Brothers, doobies, listen to the music, listen to the music live, doobie brothers listen to the music, listen to the music doobie brothers
- Language: en
...
The Doobie Brothers come together virtually to perform “Listen To The Music.” Original song from 'Toulouse Street' (1972)
...
Watch all of The Doobie Brothers’ official videos here https ... lnk.to/DoobieBrothersOfficialVideos
...
Welcome to the official YouTube channel for The Doobie Brothers featuring official videos for iconic hits like “Black Water,” “What a Fool Believes," “Listen to the Music,” “China Grove,” “Jesus Is Just Alright,” “Rockin’ Down the Highway,” “Long Train Runnin’,” “Take Me In Your Arms,” "Takin’ it to the Streets,” “Minute by Minute,” “You Belong to Me,” “The Doctor” and the platinum-certified album ‘Toulouse Street.’
...
hi everybody I'm Tom Johnson at the Doobie Brothers I'm here with Pat Simmons I'm here with John McPhee and I'm here with John Cowan we're all in our houses I hope you guys are all doing well in this ... and the COBIT ... and get it ... with us that ... be great and ... we're going to do listen to the music so join in [Music ... there's ... way to make ... direct your attention to feeding America ... like to get your support anything ... really great these are good people they ... now so once again feeding america org thank you</content>
</result>

<result id="3">
<title>The Doobie Brothers - Listen To The Music (Reprise) [Live From The Beacon Theater]</title>
<url>https://www.youtube.com/watch?v=2rtwH-MlyeE</url>
<content># The Doobie Brothers - Listen To The Music (Reprise) [Live From The Beacon Theater]

- Channel: The Doobie Brothers
- Length: 05:10
- Views: 13.2M
- Likes: 86.2K
- Published: 2020-11-13T09:00:00-08:00
- Category: Music
- Keywords: The Doobie Brothers, Doobie Brothers, Doobie Brothers music, Doobie Brothers videos, Doobie Brothers songs, Doobie Brothers playlist, Doobie Brothers greatest hits, Doobie Brothers live, Musica de Doobie Brothers, doobies, listen to the music, listen to the music doobie brothers, listen to the music live, doobie brothers live from the beacon theater, doobie brothers live 2018, the doobie brothers live in new york, doobie brothers listen to the music, listen to the music reprise
...
Official live video of The Doobie Brothers performing “Listen To The Music (Reprise),” from their LIVE FROM THE BEACON THEATER show in November 2018. For the first time ever, we're releasing "Live From The Beacon Theatre" digitally, featuring performances of both “Toulouse Street” and “The Captain and Me” in their entirety. Join us on Facebook for the premiere on Thursday, November 19 at 5pm PT/8pm ET.

Subscribe to The Doobie Brothers channel https://lnk.to/SubscribetoDoobieBrothers

Watch all of The Doobie Brothers’ official videos here https://lnk.to/DoobieBrothersOfficialVideos
Listen to more The Doobie Brothers here https://lnk.to/DoobieBrothersStreamingAY
...
Welcome to the official YouTube channel for The Doobie Brothers featuring official videos for iconic hits like “Black Water,” “What a Fool Believes," “Listen to the Music,” “China Grove,” “Jesus Is Just Alright,” “Rockin’ Down the Highway,” “Long Train Runnin’,” “Take Me In Your Arms,” "Takin’ it to the Streets,” “Minute by Minute,” “You Belong to Me,” “The Doctor” and the platinum-certified album ‘Toulouse Street.’</content>
</result>

<result id="4">
<title>The Family | Spotify</title>
<url>https://open.spotify.com/artist/2Tt3YBem4k37Cy2LS6HOfr</url>
<content>The Family | Spotify

Skip to main content
...
main navigation

# The Family

7,619 monthly listeners
...
The Family — Dylan LeBlanc, James LeBlanc, Angela Hacker, and Bay Simpson. A Muscle Shoals–based group blending Americana, soul, and indie rock, rooted in the tradition of FAME Recording Studios. Featuring a touring artist, a hit songwriter, a Nashville Star winner, and a current contestant on The Voice, the band brings a seasoned, lived-in sound to every recording. Debut release Delusions of Grandeur, released on independent label Big Black Cow Records.

This Is Dylan LeBlanc</content>
</result>

<result id="5">
<title>North Shore Artists - The Family</title>
<url>https://north-shore-artists.com/the-family</url>
<content>North Shore Artists - The Family

 

#### A multi-generational Southern roots project featuring members of one of Alabama’s deepest musical lineages

The Family brings together multiple generations of acclaimed Muscle Shoals songwriters and performers for a show that evolves from intimate storytelling into a full-band Southern roots performance. With esteemed industry veterans James LeBlanc, Angela Hacker, and Dylan LeBlanc at its core, the project offers both instant credibility and a compelling live arc. In addition, final band member Bay Simpson’s current success on NBC’s ‘The Voice’ only serves to further their reach and to continue to connect with new audiences. With an all-star lineup of musicians and singers and the ability to scale the backing band as needed, The Family is perfect for just about any type of high-quality live performance. 

## Photos

 

 

 

## PreSS

> “ Their debut album, Delusions of Grandeur, carries the emotional weight of the Shoals lineage while bringing a modern Americana and indie rock perspective into the present. It doesn’t sound like a band trying to recreate the past. It sounds like musicians who understand where they come from and allow those influences to speak naturally. For vinyl listeners, this is the kind of record that rewards slowing down. It has texture. It has space. It feels like an album designed for the experience of listening.” 

— Vinylvibes.ca 

> “ In an era dominated by algorithm-friendly singles, Delusions of Grandeur feels refreshingly human. If this debut is any indication, The Family isn’t just an interesting side project for Dylan LeBlanc—it’s one of the most promising new Americana bands to emerge this year.” - Chip Frazier 

— Twangville</content>
</result>
---


### Turn 22 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [BAND EPK | jasonlylesmusic](https://www.jasonlylesmusic.com/band)
2. [Jason Lyles: Modern Poetry Meets Rock — Indiefferential](https://indiefferential.com/jason-lyles-modern-poetry-meets-rock/)
3. [19tcrcuyzxqanx3bfzfqa1](https://open.spotify.com/artist/19TcRcuyzXQAnx3bFzFQa1)
4. [Jason Lyles draws inspiration from the science fiction works of author Stephen Baxter in his newest release, “The Light” - // MELODIC Magazine](https://www.melodicmag.com/news/jason-lyles-draws-inspiration-from-the-science-fiction-works-of-author-stephen-baxter-in-his-newest-release-the-light/)

Synthesis:
Jason Lyles is a Chattanooga indie-rock/Americana artist, available on Spotify and with a YouTube channel. His “The Light” is an uplifting alt-rock/hard-rock single, not a metal track. [1][2][3][4][5][6] The Silent Light is a separate Chattanooga act performing live metal scoring for silent films at Barking Legs Theater on October 9, 2026. [7]

Highlights:
<result id="1">
<title>BAND EPK | jasonlylesmusic</title>
<url>https://www.jasonlylesmusic.com/band</url>
<content>BAND EPK | jasonlylesmusic

## MAILING LIST

Stay up to date on releases, videos, and more!

Thanks for submitting!

###### // Origin: Chattanooga, TN // Genres: Indie rock, Indie pop, Powerpop, Folk rock/Americana 

#### "A guitarist and talented songwriter of Americana folk and pop music, Lyles is as comfortable as a solo artist as he is performing with an ensemble. Resting comfortably somewhere between the wiry pop classicism of The Cars and the twangy rock thump of Jason Isbell, the positive music of Jason Lyles rambles around its influences, creating a bridge between the aesthetics of pop, folk and rock." - Carla Pritchard, The Pulse Magazine

Jason Lyles and the Legitimizers are Chattanooga's positive energy go-to. Their unique style is an indie pop rock fusion of powerpop, Americana, and alternative featuring Jason's songwriting brought to life with guitar, violin, bass, drums, and vocal layers. They have performed at Chattanooga's Nightfall concert series, Songbirds, Barrelhouse Ballroom, HiFi Clyde's as well as various venues in Tennessee, North Carolina, and Kentucky. The band has shared the stage with such acts as Yam Haus, Dawson Hollow, Oweda, Sarah and the Safe Word, The Ruen Brothers, Sam Johnston, El Rocko, and Call Me Spinster. Jason Lyles and the Legitimizers are available to perform duo, trio, as well as 5 to 6 piece band.

Jason Lyles and the Legitimizers are ready to provide a distinct musical experience at festivals, clubs, special events and other venues.

Upcoming Shows:

07/26 - Puckett's

 Chattanooga, TN 8pm

08/15 - Off the Rails Fest (Headliner)

 Dalton, GA 8:30pm

​ 08/22 - Puckett's

 Chattanooga, TN 8pm

​ 11/22 - Birrthday Bash/Album Release

 Wanderlinger Brewing

 Chattanooga, TN Details TBA</content>
</result>

<result id="2">
<title>Jason Lyles: Modern Poetry Meets Rock — Indiefferential</title>
<url>https://indiefferential.com/jason-lyles-modern-poetry-meets-rock/</url>
<content>"Deflated ... "The Light (Acou
...
Jason Lyles is a critically acclaimed indie rock artist hailing from Chattanooga, TN known for his compelling blend of storytelling, melodic prowess, and visionary lyricism. Drawing inspiration from the rich tapestry of science fiction along with life experiences on the ground, Lyles crafts music that resonates with audiences on a profound level.

L yles’ music is now available on Spotify, Apple Music, and additional streaming services with vinyl and CDs available on jasonlylesmusic.com/store. Lyles performs throughout the southeast and midwest both solo acoustic and with his band, Jason Lyles and the Legitimizers.</content>
</result>

<result id="3">
<title>19tcrcuyzxqanx3bfzfqa1</title>
<url>https://open.spotify.com/artist/19TcRcuyzXQAnx3bFzFQa1</url>
<content>‹     äWÛrÛ8ýŽ^wx§(1ky+q|‘J–Ç²u}IáÒ¤ ƒ €®[[µÿ°¸_² e;vïfUÍÃúA&èÓ§»îæÉ/oÎîg¿[ óÓ“ê×")Õi€ …›"ù`ëä`=J8Ú+}©†Å‘ÈªÝ ‹2Ùip-==ÉA#‹,¼Ýi¬tj·îé‰fšÃé]Yh–î¬ÿó_Ö°õ›ÁyâVO8–Þi0RpÅö`X…Á6 –Þ•`Vr”[Š¬a-$¤ÆBëR½sÝ¢á¨ƒB…CŠÜ5ÿÝZA¹)ZW aàà8B¼Ð©@Ü7­úñÖdÕŸDíNÓ·¬þ¬ã¥¡O@Žy«@ëàW6ü¾bëNcjÞÛgE^"Í0‡†e´4“™îy'yV(7N®lÊBê»6ŒêE‡‚1výò«ÅÓ q[Ä¡ãÿjåhËòUþ$xí]i~ D¿tðp®upÎMAå>k¶uí!d+Ž¤ÝŠI¤ØGa“Dq¶Â(HRÔnÇM?;›"MÍñ@&gÌSÊªg÷qÈB©B²Œ‰N‰Bìòb¥ŽAôºÅ3U?Œ pÒŽSâ¥I„’ÔC' ... .ÕQ÷¾ºfc$ ... 2gÁöÚá0lF4òÒV ... M¿ÕJ ... n"h{íäOgk(8µ½„DM" ... Bƒ¤åCÄ´Z±—â ... ìb ... ÷Å}d÷ … ... “{2 ... ê>i ... vY7 ... Ç½$‰bì,•©¡Æ ... $š­Á ... –¼$S ... ãÔýÌàÅ£ƒ0NB ... _Ÿ- ... ä+;È, ... ‚¯áe<¿ûÀ¾ ... 83©ÕÅÃë4ý,,*™]šT›„ ... V•¾Î&;2ÛcÂQÄøÎÎÙö©ü, lË#{ÌŽEÍìUifcæ…BŒ í÷óg!K¶3Ôh3)‘c¦¥Æ=* ?V³ m fj“N“cü|³ø ... ª^Vh£P˜TEìe`Àú…åÕÄ„þë?ž”"’•ÚR’|v}³Ù8YQdj¯Ÿq{d)™ª¼û›AAvâ~z6î¿½¯þú›ÍPˆ³ž|D\²Ñ%^¶/&ŸzaRy¹ÆŒ ¤F±Q÷ÉÚþ«F HVøÚá*%‡U =#ýË67CCýQ÷yùÃ ÿ3´Ún·p*`÷9BOœ_‡ê-ä¥r3;ILÍÜHc ... ®—Îþ(¤4#–Ì@3‘ÙõUWŽ˜Y 7é ... Ü zz‚ º³GJÕÑ¦lýôV­ØT¢ÌÖEYišµgbŒÖ¿¹yVˆ”eOùÐ°Õ¦* & ... §°ë-ÈÕ‡›ÙÄçÝeÁh0fÓðƒšM9'<Ù<ñp8l’ËëŸõôlÚ“óé-»a½ñh×U ... |»žj ... × –ÂÁ`Í^³Î13ë¢çá³n<Ï/ ... Fæ}ÈájxŽ¦=> ‡%¢j¯¢W]–ÞmšnI>Öh:ÖÝe™Ï&ÛýÜÈgA²3rÃ«Òiöæ³›öó¼·4Ø‹þdÍ–™|$›kæ5÷ Ö¿ÿ°ì|¾, ... &]ÿú®âË÷·“æ ®q8Þ ... cn|ô ... ?à>ÐÑý</content>
</result>

<result id="4">
<title>Jason Lyles draws inspiration from the science fiction works of author Stephen Baxter in his newest release, “The Light” - // MELODIC Magazine</title>
<url>https://www.melodicmag.com/news/jason-lyles-draws-inspiration-from-the-science-fiction-works-of-author-stephen-baxter-in-his-newest-release-the-light/</url>
<content>Jason Lyles draws inspiration from the science fiction works of author Stephen Baxter in his newest release, “The Light” - // MELODIC Magazine

# Jason Lyles draws inspiration from the science fiction works of author Stephen Baxter in his newest release, “The Light”

By Victoria Goodwin

February 16, 2024

Chattanooga native Jason Lyles‘ draws inspiration from the science fiction works of author Stephen Baxter in his newest release, “The Light.” The track weaves together a narrative about a pilot in a dystopian future who defies his fascist training, altering the course of history for humanity. While a perfect energetic and uplifting alt-rock track, the track gives listeners a sneak peak of what’s to come on Lyles’ upcoming album.

“ This track is some of my best work, and the one with which I’ve had the most creative freedom,” says Lyles.

The accompanying 2D stop-motion music video, animated by Jason Lyles himself and featuring paper designs by Michael Salter, brings futuristic characters and locales to life. Epic space battles at the center of the galaxy unfold, adding a visual layer to the already immersive experience.

Lyles expresses gratitude to his co-collaborators, including Gabe Lane on lead guitar, Stephanie Brooks contributing overdubs and orchestrating the string section, Spencer Lyman on keys, and Andrew Preavett handling drums, production, and mixing. Mastering by Brandon Allshouse of Steelhouse Mastering ensures a polished finish to the track.

The single is now available on major streaming platforms, with vinyl and CDs offered on Jason’s website.

Written By

https://melodicmag.com</content>
</result>
---


### Turn 23 (Function)
[tool_response]
# Content from https://www.livenation.com/event/G5viZ_61K656t/the-doobie-brothers-walk-this-road-tour

## Lineup

- The Doobie Brothers

Fri, Oct 9 ▪︎ 8 PM

# The Doobie Brothers: Walk This Road Tour

Soldiers and Sailors Memorial Auditorium

Chattanooga, TN

### Turn 24 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Walker Theater - Chattanooga Music Guide](https://chattanoogamusicguide.com/walker-theater/)
2. [Soldiers and Sailors Memorial Auditorium](https://en.wikipedia.org/wiki/Soldiers_and_Sailors_Memorial_Auditorium)
3. [Soldiers and Sailors Memorial Auditorium - Wikipedia](http://wikipedia.org/wiki/Soldiers_and_Sailors_Memorial_Auditorium)
4. [John Shearer: Touring Memorial Auditorium And Looking At Its History On Its 100th Birthday  - Chattanoogan.com](https://www.chattanoogan.com/2024/2/23/483221/John-Shearer-Touring-Memorial.aspx)
5. [The Walker Theatre Inside Soldiers And Sailors Memorial Auditorium To Host Open House - Chattanoogan.com](https://www.chattanoogan.com/2017/11/30/359379/The-Walker-Theatre-Inside-Soldiers-And.aspx)

Synthesis:
Yes. Walker Theatre is inside the Soldiers and Sailors Memorial Auditorium at 399 McCallie Avenue, Chattanooga. It is the upper-level, smaller venue (about 850 seats), while the main Memorial Auditorium is the lower-level venue (about 3,866 seats). [1][2][3]

Highlights:
<result id="1">
<title>Walker Theater - Chattanooga Music Guide</title>
<url>https://chattanoogamusicguide.com/walker-theater/</url>
<content>Walker Theater - Chattanooga Music Guide

# Walker Theater

by

Staff

399 McCallie AvenueChattanooga, TN 37403(423) 757-5580

All ages unless notedSnacks, beer, wine, cocktails

## Live music

The Walker Theater is located on the second floor of the Memorial Auditorium building. It reopened in 2017 after extensive renovations and now offers pew style seating for 850. The sound is fantastic and the site lines are unobstructed.

The Walker Theater primarily books regional and national touring bands and comedians. Local acts are booked on occasion.

## Artists who have played here

Jack White, Mac Demarco, Jeff Tweedy, The Mountain Goats, Punch Brothers, Mt Joy, Weird Al Yankovic, Indigo Girls, Lyle Lovett

## Parking

There are five paid parking lots beside and across from the Memorial Auditorium. There is ample street parking within easy walking distance. (Parking meters stop at 6:00pm) Using U.T.C. parking lots after hours is generally allowed, but avoid any lots that are reserved 24/7.

## Walkable destinations

Universal Joint

JMac’s Wine Bar

Attack of the Tatsu

Memorial Auditorium

## Maps

Walker Theater

#### What’s going on Wednesday?

#### What’s going on Friday?

#### What’s going on Thursday?</content>
</result>

<result id="2">
<title>Soldiers and Sailors Memorial Auditorium</title>
<url>https://en.wikipedia.org/wiki/Soldiers_and_Sailors_Memorial_Auditorium</url>
<content>| Soldiers and Sailors Memorial Auditorium | |
| --- | --- |
| U.S. National Register of Historic Places | |
| | |
| Location | McCallie Ave. Chattanooga, Tennessee |
| Coordinates | 35°02′53″N 85°18′20″W﻿ / ﻿ 35.04795°N 85.30566°W |
| Architect | Reuben H. Hunt [1] |
| Architectural style | Classical Revival |
| MPS | Reuben H. Hunt Buildings in Hamilton County TR |
| NRHP reference No. | 80003823 |
| Added to NRHP | September 15, 1980 |
...
Inside the Walker Theater

The Soldiers and Sailors Memorial Auditorium is a historic performance hall in Chattanooga, Tennessee, United States. Built between 1922 and 1924 by John Parks (John Parks Company, General Contractors) at a cost of $700,000 and designed by noted architect R. H. Hunt, who also designed Chattanooga's lavish Tivoli Theatre, the theater honors area veterans of World War I.

The building, located at 399 McCallie Avenue is about halfway between downtown and the UT Chattanooga campus. It occupies half of the city block bounded by McCallie Avenue, Lindsay Street, Oak Street and Georgia Avenue.

The building contains two theaters; the lower one (Memorial Auditorium) seats 3,866 and the upper one (The Walker Theatre) seats 851. There is also a small trade show convention hall in the basement that measures 9,600 square feet (890 m 2).</content>
</result>

<result id="3">
<title>Soldiers and Sailors Memorial Auditorium - Wikipedia</title>
<url>http://wikipedia.org/wiki/Soldiers_and_Sailors_Memorial_Auditorium</url>
<content>The Soldiers and Sailors Memorial Auditorium is a historic performance hall in Chattanooga, Tennessee, United States. Built between 1922 and 1924 by John Parks (John Parks Company, General Contractors) at a cost of $700,000 and designed by noted architect R. H. Hunt, who also designed Chattanooga's lavish Tivoli Theatre, the theater honors area veterans of World War I.

The building, located at 399 McCallie Avenue is about halfway between downtown and the UT Chattanooga campus. It occupies half of the city block bounded by McCallie Avenue, Lindsay Street, Oak Street and Georgia Avenue.

The building contains two theaters; the lower one (Memorial Auditorium) seats 3,866 and the upper one (The Walker Theatre) seats 851. There is also a small trade show convention hall in the basement that measures 9,600 square feet (890 m2).</content>
</result>

<result id="4">
<title>John Shearer: Touring Memorial Auditorium And Looking At Its History On Its 100th Birthday  - Chattanoogan.com</title>
<url>https://www.chattanoogan.com/2024/2/23/483221/John-Shearer-Touring-Memorial.aspx</url>
<content>##### Walker Theatre
...
Exactly 100 years ago this week, the Soldiers and Sailors Memorial Auditorium opened in Chattanooga.
...
Although a number of sites were considered, including one on Broad Street, some land belonging to James Caldwell on McCallie Avenue was selected.
...
And in 2015, the auditorium and Tivoli became part of the Tivoli Theatre Foundation. Mr. Wilkinson said some additional work of recent years included greatly remodeling the corner hallway concession stands and taking out some seats in the back to create a better sound barrier between the upstairs Walker Theatre and the main auditorium hall.

As those on the Tivoli Foundation’s email list know, a number of shows are being booked these days for Memorial Auditorium and the Walker Theatre, with the Tivoli currently closed for renovation and expansion work. Mr. Wilkinson said they are able to book plenty of shows, in part with the resources of Live Nation, and also give reduced rental rates to local events like the Chattanooga Symphony, Chattanooga Ballet, local graduations, etc.
...
Other interesting sights included the less-than-1,000-seat Walker Theatre and its pew-style individual seating and how it seems to defy logic with how it fits into the upper front part of the auditorium building in a way that does not seem plausible when viewed from outside. It also has some interesting small dressing rooms next door now for other uses.
...
For me, I recall seeing Johnny Cash, “Holiday on Ice,” and the Harlem Globetrotters at separate times about 1970 when I was only about 10. And I saw Foreigner, the late Harry Chapin and the Atlanta Rhythm Section when I was out of high school or in college during that peak age to attend concerts. And I remember seeing Leon Russell in what is now the Walker Theatre while the Tivoli was being renovated in the late 1980s, and I later saw Peter, Paul and Mary in the main hall as part of the reopening of the auditorium in 1991.</content>
</result>

<result id="5">
<title>The Walker Theatre Inside Soldiers And Sailors Memorial Auditorium To Host Open House - Chattanoogan.com</title>
<url>https://www.chattanoogan.com/2017/11/30/359379/The-Walker-Theatre-Inside-Soldiers-And.aspx</url>
<content>The Walker Theatre Inside Soldiers And Sailors Memorial Auditorium To Host Open House - Chattanoogan.com
...
# The Walker Theatre Inside Soldiers And Sailors Memorial Auditorium To Host Open House
...
The Walker Theatre inside the Soldiers and Sailors Memorial Auditorium is celebrating its re-launch by opening its doors to the public for an open house and celebration on Thursday, Dec. 7, from 5:30-7:30 p.m. “The Walker is a wonderful theatre and the Tivoli Theatre Foundation is proud to have invested significantly in its future,” said Nick Wilkinson with the Tivoli Theatre Foundation.

“In order to let the community experience these improvements, and because many Chattanoogans are still curious about the Walker, we are thrilled to open the doors for a special evening and re-acquaint the community with this unique, intimate venue. Please come by the venue, enjoy discounted drinks and refreshments, tour the space, and help us recognize some of the team who helped us re-launch this important Chattanooga asset!” The Tivoli Theatre Foundation has recently invested over $300,000 in improvements to the Walker Theatre, including a new state-of-the-art sound system; new lighting rigs and spotlights; updated pit seating; as well as an updated concessions and lobby area, in an effort to deliver a world-class concert and entertainment experience.
...
To learn more about the upcoming shows at the Walker Theatre, visit Tivolichattanooga.com for a complete lineup of upcoming shows and events. To learn more about the Walker Theatre open house or to RSVP that you can attend, visit tivolichattanooga.com/open-house.</content>
</result>
---

Title: John Shearer: Touring Memorial Auditorium And Looking At Its History On Its 100th Birthday  - Chattanoogan.com
URL: https://www.chattanoogan.com/2024/2/23/483221/John-Shearer-Touring-Memorial.aspx
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\44d87bdf-afec-4814-aba6-a8afb354a8b2.txt
Size: 19.6 KB, 200 lines
Use shell / grep / read_file on this path to inspect the page; no follow-up fetch is needed.
---


### Turn 25 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Get Spotify and YouTube pages for Celtic Thunder, The Family, Nik Parr, and Jason Lyles.","search_term":"Celtic Thunder official YouTube \"It's a Long Way to Tipperary\" OR Ireland Spotify artist Nik Parr YouTube Jason Lyles The Light YouTube"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Verify Hairitage is actually playing Creature Comforts tonight and find their music.","search_term":"\"Hairitage\" Chattanooga October 9 OR \"Creature Comforts\" concert 2026"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find a listen link for The Silent Light and confirm Barking Legs show.","search_term":"\"The Silent Light\" Chattanooga metal Barking Legs YouTube OR Spotify October 9"}
- namespace: cursor
- toolName: WebSearch

### Turn 26 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [It's a Long Way to Tipperary](https://www.youtube.com/watch?v=gs5IH76mwCM)
2. [It's a Long Way To Tipperary / Pack Up Your Troubles In Your Old Kit Bag - Robert Mandell](https://www.youtube.com/watch?v=FsynSgeo_Uo)
3. [It's A Long Way To Tipperary - song and lyrics by John McCormack | Spotify](https://open.spotify.com/track/0jpSE2ixZXSQ97t5nECL2C)
4. [John McCormack - It's A Long Way To Tipperary](https://www.youtube.com/watch?v=XVM-tFAdADg)
5. [The D-Day Darlings - Pack Up Your Troubles / It's a Long Way to Tipperary (Official Audio)](https://www.youtube.com/watch?v=_xHncYtj4_A)

Synthesis:
The results do not identify an official Celtic Thunder YouTube video, a Nik Parr YouTube presence, or a Jason Lyles “The Light” video. They do confirm “It’s a Long Way to Tipperary” recordings by Nathan Lay [1], Robert Mandell [2], John McCormack [3][4], and an official D-Day Darlings audio version [5]. Celtic Thunder is referenced only through Emmet Cahill’s 2017 Ireland album, not a YouTube result [6].

Highlights:
<result id="1">
<title>It's a Long Way to Tipperary</title>
<url>https://www.youtube.com/watch?v=gs5IH76mwCM</url>
<content># It's a Long Way to Tipperary

- Channel: Nathan Lay - Topic
- Length: 03:01
- Views: 6.4M
- Likes: 45.8K
- Published: 2017-03-02T05:03:09-08:00
- Category: Music
- Keywords: Nathan Lay, Remembrance, It's a Long Way to Tipperary

## Description

Provided to YouTube by Sony Music Entertainment

It's a Long Way to Tipperary · Nathan Lay

Remembrance

℗ 2017 Sony Music Entertainment Australia Pty Ltd.

Released on: 2017-10-03

Associated Performer: Nathan Lay
Lyricist, Composer: Jack Judge
Composer, Lyricist: Henry Williams
Producer: James Kempster

Auto-generated by YouTube.</content>
</result>

<result id="2">
<title>It's a Long Way To Tipperary / Pack Up Your Troubles In Your Old Kit Bag - Robert Mandell</title>
<url>https://www.youtube.com/watch?v=FsynSgeo_Uo</url>
<content># It's a Long Way To Tipperary / Pack Up Your Troubles In Your Old Kit Bag - Robert Mandell

- Channel: Ardee Music
- Length: 03:17
- Views: 10.2M
- Likes: 66.0K
- Published: 2013-10-31T10:10:35-07:00
- Category: Music
- Keywords: Pack Up Your Troubles In Your Old Kit-Bag (Composition), It's A Long Way To Tipperary (Composition), medley, World War I (Event), first world war, war music, first world war music, robert mandell, Armistice Day (Event), Remembrance Day (Holiday), Dixieland (Musical Genre), early jazz, vocal standards, Ireland, tipperary, first world war songs, world war one songs, great songs from the great war, in your old kit bag
- Language: en

## Description

60 Track Album and 20 Track Highlights Album Available.

## Transcript

[Music] [Music] he [Music] it's a long way to Temporary it's a long way to go it's a long way to dip to the sest girl I know good to Pi [Music] awell it's a long long way to but my heart right there [Music] K and smile smile smile you Lucifer your smile voice the of up and n [Music] [Applause] [Music] up Tres in your own and smile smile smile while lucier your Bo thear what's the use of wor never was [Music] wor in your own kid back and smile smile smile</content>
</result>

<result id="3">
<title>It's A Long Way To Tipperary - song and lyrics by John McCormack | Spotify</title>
<url>https://open.spotify.com/track/0jpSE2ixZXSQ97t5nECL2C</url>
<content>It's A Long Way To Tipperary - song and lyrics by John McCormack | Spotify
...
# It's A Long Way To Tipperary

• The Music of World War I•2011•3:17•2,978,789
...
## John McCormack
...
It's a Long Way to Tipperary

2,978,789

3:17
...
It's A Long Way To Tipperary
...
From the album

The Music of World War I

November 25, 2011</content>
</result>

<result id="4">
<title>John McCormack - It's A Long Way To Tipperary</title>
<url>https://www.youtube.com/watch?v=XVM-tFAdADg</url>
<content>up to Mighty London came an Irish man one day as the streets are paved with gold sure every one was G singing songs of padil friend and square till pad got excited then he shouted to them there is the long way to Temporary it's a long way to go it's a long way to Temporary to the sweetest [Music] girl goodby pil fwell s it's a long long way to TI but my heart right there [Applause] [Music] the Long Way [Music] [Applause] [Music] temporary it's a long long my [Music] heart wrote a letter to his Irish Malo say should you not receive it right and let me know if I make mistakes in spelling M dear said he remember it's the 10 that don't the on me it's a long way it's a long way to go it's a long way to to the [Music] Sweet By [Music] p s it's long long way to Temporary but my heart right there to the [Music] it's a long long way to my heart [Music]</content>
</result>

<result id="5">
<title>The D-Day Darlings - Pack Up Your Troubles / It's a Long Way to Tipperary (Official Audio)</title>
<url>https://www.youtube.com/watch?v=_xHncYtj4_A</url>
<content># The D-Day Darlings - Pack Up Your Troubles / It's a Long Way to Tipperary (Official Audio)

- Channel: TheDDayDarlingsVEVO
- Length: 02:50
- Views: 326.1K
- Likes: 2.7K
- Published: 2019-11-08T00:00:05-08:00
- Category: Music
- Keywords: the d-day darlings, pack up your troubles, the d-day darlings pack up your troubles, the d-day darlings pack up your troubles live, the d-day darlings live, the d-day darlings remix, the d-day darlings official video, official video, the d-day darlings pack up your troubles lyrics, the d-day darlings album, the d-day darlings full album, the d-day darlings pack up your troubles full album, the d-day darlings full, the, d-day, darlings, audio

## Description

The D-Day Darlings - Pack Up Your Troubles/Tipperary (Official Audio)
Debut Album 'I'll Remember You' OUT NOW - http://smarturl.it/DDD_IRYP

Follow The D-Day Darlings
Website - http://ddaydarlings.co.uk/
Facebook - https://www.facebook.com/TheDDayDarlings/
Instagram - https://www.instagram.com/theddaydarlings/
Twitter - https://twitter.com/TheDDayDarlings

#TheDDayDarlings #PackUpYourTroubles #TheDDayDarlingsOfficial #TheDDayDarlingsPackUpYourTroubles #PackUpYourTroublesOfficialVideo #WellMeetAgain #BritainsGotTalet #WarSongs #IllRememberYouFullAlbum #TheDDayDarlingsEssentials #TheDDayDarlingsLyrics #BestOfTheDDayDarlings #PackUpYourTroubles #TherellBeBlueBirdsOverTheWhiteCliffsOfDover #BGT

Lyrics
Pack up your troubles in your old kit bag
And smile, smile, smile.
Don't let your joy and laughter hear the snag
Smile boys, that's the style
What's the use of worrying
It never was worth while
So, pack up your troubles in your old kit bag
And smile, smile, smile.

Pack up your troubles in your old kit bag
And smile, smile, smile.
Just pucker up and whistle 

What's the use of worrying
It never was worth while
So, pack up your troubles in your old kit bag
And smile, smile, smile.</content>
</result>
---


### Turn 27 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [FHS Self-Guided Walking Tour #3](https://tchester.org/znet/fallbrook/history/society/activities/walking3.html)

Synthesis:
Hairitage is scheduled to perform at Creature Comforts/Beer Garden in Chattanooga on October 9, 2026, at 8:00 PM. The event is also listed as “Secret Set Society x Creature Comforts.” [1][2][3]

Highlights:
<result id="1">
<title>FHS Self-Guided Walking Tour #3</title>
<url>https://tchester.org/znet/fallbrook/history/society/activities/walking3.html</url>
<content>Cross Beech and head down toward the lower level shops of Heritage Square. Rudy's Barber Shop, Country Grooming and Hairitage Family Salon are located in a wooden cottage which was built during the Second World War as apartments for workers at the Naval Weapons Station. In remodeling for commercial use, each has been given a distinctive facade. There is a gate to the left, which takes you to a professional office through a small courtyard. If the gate is not open, follow the wooden sidewalk in front of the shops down the stairs to the alley. Go around the end of the building to narrow stairs at the rear. Go up the stairs into an inner garden and follow the path through the garden or the wooden walkway past offices and arrive at the raised deck. From there, climb the stairs to the cafe and shops which front on Main Street.

While you are in front of the Wayside, look across the street at Richardson's Drive-in- This "space-age" style building was the first drive-in restaurant in Fallbrook. With its pitched roof, it is reminiscent of streamline moderne. The tube lights and sign date back to 1954 when it was built. Also across the street, to the left of Richardsons are two warehouse type buildings which have been transformed with Victorian western fronts. Details on Fallbrook Florist building include bracketed ornamental cornices and decorative pendants framing the doors and windows. The adjacent pet store, Creature Comforts, served as Fallbrook's post office for almost twenty years. Its roof still has the flagpole, and once sported a life-size horse beside it to advertise the business. The board-and-batten facade here has squared columns, a roofline cornice, and decorated overhang.</content>
</result>
---


### Turn 28 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [The Silent Light | Spotify](https://open.spotify.com/artist/0wJmMqLKMzwC1hy9OxNC5M)
2. [The Silent Light](https://www.silentlightmusic.com/)
3. [The Silent Light presents Silent Film Showings with Live Metal Scoring Tickets | Barking Legs Theater](https://www.simpletix.com/e/the-silent-light-presents-silent-film-show-tickets-294071)
4. [The Silent Light presents Live Metal Scoring to Silent Films — Barking Legs](https://www.barkinglegs.org/ourevents/silent-light-presents-live-metal-scoring-to-silent-films)
5. [The Silent Light Presents Live Metal Scoring to Silent Films - NoogaFinder](https://noogafinder.com/events/the-silent-light-live-metal-scoring-silent-films-2026)

Synthesis:
The Silent Light is a live film-scoring project that pairs classic silent films with original black-metal, doom-metal, and electronic soundtracks. [1][2] In Chattanooga, it performs today, October 9, 2026, at Barking Legs Theater, 1307 Dodds Ave: Faust at 7:30 PM and A Page of Madness at 9:30 PM. [3][4] Tickets are available through SimpleTix; individual showings and a discounted double-feature option are offered. [3][5]

Highlights:
<result id="1">
<title>The Silent Light | Spotify</title>
<url>https://open.spotify.com/artist/0wJmMqLKMzwC1hy9OxNC5M</url>
<content>The Silent Light | Spotify

Skip to main content

PremiumSupportDownload

Sign upLog in

Resize main navigation

# The Silent Light

73 monthly listeners

Follow

## Popular

1

6,263

4:14

2

You Can Hear the Cry of the Planet

3:36

3

4:44

4

3:29

5

Chasing the Black Caped Man

4:56

See more

Popular releasesAlbums

Journey Through the Ancient Forest

Latest Release • Album

Final Fantasy VII: Retro Synth Collection

2022 • Album

2024 • Album

## About

73 monthly listeners

The Silent Light is a live film scoring project that performs original heavy metal soundtracks to classic silent films. Founded in 2015 by composer and director Michael Formanski, the group reimagines iconic works like Metropolis, Faust, and A Page of Madness through immersive live performances that blend black metal, doom, and ambient soundscapes. The result is a visceral, cinematic experience that brings new intensity and emotional weight to century-old visuals.

🌌Voices of the Lifestream

By Terranosaurus

Artist

Artist

Artist

Artist

Nathan Allen Pinard

Artist

Angel Of Peace

Artist

Artist

Artist

Artist

Artist

---</content>
</result>

<result id="2">
<title>The Silent Light</title>
<url>https://www.silentlightmusic.com/</url>
<content>The Silent Light

## The Silent Light brings classic silent films to life with powerful live metal scores.

Founded in 2015 by Michael Formanski, The Silent Light is a musical endeavor that breathes new life into classic silent films through the power of live heavy metal. Formanski, composer and film director, crafts each score drawing from the dark and intense realms of black metal, doom metal, and original fantasy soundtracks with influences such as The Body, Sunn O))), Emperor, Summoning, and Nobuo Uematsu. Accompanying Formanski is Matt Hardy, the steadfast drummer who has been a key member for the past several years, along with a rotating ensemble of skilled musicians who contribute to the project's ever-evolving sound.

 The Silent Light’s performances transform silent films like Metropolis, Faust, and Nosferatu into contemporary masterpieces with their haunting and powerful metal scores. They continue to push the boundaries of what silent film scoring can be, inviting audiences to experience the classics in a way they never have before.

## FAUST - MEPHISTO DESCENDS</content>
</result>

<result id="3">
<title>The Silent Light presents Silent Film Showings with Live Metal Scoring Tickets | Barking Legs Theater</title>
<url>https://www.simpletix.com/e/the-silent-light-presents-silent-film-show-tickets-294071</url>
<content>The Silent Light presents Silent Film Showings with Live Metal Scoring Tickets | Barking Legs Theater
...
Silent Light presents Silent Film
...
- October 9, 2026 
- Barking Legs Theater

1307 Dodds Avenue Chattanooga, Tennessee 37404

 Ticket Price $16.80-$27.30 Buy Tickets 

About The Silent Light

Founded in 2015 by Michael Formanski, The Silent Light is a musical endeavor that breathes new life into classic silent films through the power of heavy metal. Formanski, composer and film director, crafts each score drawing from the dark and intense realms of black metal, doom metal, and original fantasy soundtracks with influences such as The Body, Sunn O))), Emperor, Summoning, and Nobuo Uematsu.
...
Barking Legs Theater will have two showings of Silent Light's performances. At 7:30 pm will be the showing of Faust. At 9:30 pm there will be a showing of A Page of Madness. Each show is sold separately, or you can purchase a Double Feature ticket for a discounted price.
...
Experience Kinugasa’s lost 1926 silent horror masterpiece A Page of Madness like never before, reimagined with a blisterin g live metal and electronic score by The Silent Light. This cinematic ritual of chaos and sound will be performed one night only live at the Barking Legs Theater at 9:30PM on October 9th, 2026.
...
On October 9th, step into the dark world of F.W. Murnau’s Faust (1926), accompanied by a haunting live metal score performed by The Silent Light. Murnau’s legendary tale of temptation, damnation, and the supernatural is transformed into an overwhelming collision of silent cinema and crushing sound. One night only at the Barking Legs Theater, beginning at 7:30PM.
...
Oct 9, 2026 7:30 PM-10:30 PM

##### Venue Details

Barking Legs Theater

1307 Dodds Avenue Chattanooga, Tennessee 37404</content>
</result>

<result id="4">
<title>The Silent Light presents Live Metal Scoring to Silent Films — Barking Legs</title>
<url>https://www.barkinglegs.org/ourevents/silent-light-presents-live-metal-scoring-to-silent-films</url>
<content>The Silent Light presents Live Metal Scoring to Silent Films — Barking Legs

# The Silent Light presents Live Metal Scoring to Silent Films

- Friday, October 9, 2026
- 7:30 PM 10:30 PM 

- Barking Legs Theater 1307 Dodds Avenue Chattanooga, TN, 37404 United States(map)

 

### The Silent Light Presents Films with Live Metal Score

Barking Legs Theater will have two showings of Silent Light's performances. At 7:30 pm will be the showing of Faust. At 9:30 pm there will be a showing of A Page of Madness. Each show is sold separately, or you can purchase a Double Feature ticket for a discounted price.
...
Founded in 2015 by Michael Formanski, The Silent Light is a musical endeavor that breathes new life into classic silent films through the power of heavy metal. Formanski, composer and film director, crafts each score drawing from the dark and intense realms of black metal, doom metal, and original fantasy soundtracks with influences such as The Body, Sunn O))), Emperor, Summoning, and Nobuo Uematsu.
...
On October 9th, step into the dark world of F.W. Murnau’s Faust (1926), accompanied by a haunting live metal score performed by The Silent Light. Murnau’s legendary tale of temptation, damnation, and the supernatural is transformed into an overwhelming collision of silent cinema and crushing sound. One night only at the Barking Legs Theater, beginning at 7:30PM.
...
Experience Kinugasa’s lost 1926 silent horror masterpiece A Page of Madness like never before, reimagined with a blistering live metal and electronic score by The Silent Light. This cinematic ritual of chaos and sound will be performed one night only live at the Barking Legs Theater at 9:30PM on October 9th, 2026.
...
1307 Dodds Ave Chattanooga, TN 423-624-LEGS info@barkinglegs.org</content>
</result>

<result id="5">
<title>The Silent Light Presents Live Metal Scoring to Silent Films - NoogaFinder</title>
<url>https://noogafinder.com/events/the-silent-light-live-metal-scoring-silent-films-2026</url>
<content>The Silent Light Presents Live Metal Scoring to Silent Films - NoogaFinder

# The Silent Light Presents Live Metal Scoring to Silent Films

Oct 9, 2026 7:30 PM Barking Legs Theater

The Silent Light, founded in 2015 by composer and film director Michael Formanski, performs live heavy metal scores to classic silent films. On October 9 at Barking Legs Theater there are two showings: F.W. Murnau's Faust (1926) at 7:30 PM and A Page of Madness at 9:30 PM.

Each show is sold separately, or buyers can get a discounted Double Feature ticket. Tickets are sold through SimpleTix. The theater is at 1307 Dodds Avenue.

See the official Barking Legs event page for tickets and details.

Event info via Barking Legs Theater (official site)

### Event Details

Oct 9, 2026

Happening today!

7:30 PM

Barking Legs Theater

1307 Dodds Avenue, Chattanooga, TN 37404

Get Directions More Info</content>
</result>
---


### Turn 29 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find Spotify artist pages and YouTube videos that match tonight's acts.","search_term":"\"open.spotify.com/artist\" \"Celtic Thunder\" OR \"Nik Parr\" OR \"Jason Lyles\" OR \"The Silent Light\" OR Hairitage"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find YouTube performance videos for Nik Parr, Jason Lyles, The Family, and The Silent Light.","search_term":"\"Nik Parr\" \"Selfless Lovers\" youtube.com/watch Jason Lyles \"The Light\" youtube The Family \"Delusions\" youtube Silent Light youtube"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm the Hairitage Creature Comforts listing is a real concert tonight.","search_term":"site:songkick.com Hairitage Creature Comforts Chattanooga October 9"}
- namespace: cursor
- toolName: WebSearch

### Turn 30 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Nik Parr & The Selfless Lovers | Spotify](https://open.spotify.com/artist/2Y5eQJAOfddFJoxRXzMrnc)
2. [Hairitage | Spotify](https://open.spotify.com/artist/6Cqy862jSCV7qdNrCDqvNK)
3. [Ryan Kelly | Spotify](https://open.spotify.com/artist/1XT4oKvpIudLTG7FmCkUyA)
4. [The Silent Light | Spotify](https://open.spotify.com/artist/0wJmMqLKMzwC1hy9OxNC5M)
5. [The Celtic Tenors | Spotify](https://open.spotify.com/artist/7LYH76DVYhh2SaruA7YnQ5)

Synthesis:
The results identify Nik Parr & The Selfless Lovers, Hairitage, The Silent Light, and Celtic-related artists, but do not show a Spotify artist page for “Celtic Thunder” or “Jason Lyles.” Celtic Thunder is referenced through Ryan Kelly’s artist profile and related albums, while The Celtic Tenors and Celtic Christmas Thunder are separate Spotify artists. [1][2][3][4][5][6]

Highlights:
<result id="1">
<title>Nik Parr & The Selfless Lovers | Spotify</title>
<url>https://open.spotify.com/artist/2Y5eQJAOfddFJoxRXzMrnc</url>
<content>Nik Parr & The Selfless Lovers | Spotify
...
# Nik Parr & The Selfless Lovers
...
Nik Parr & The Selfless Lovers Radio
...
Born and raised in the Gulf Coast town of Corpus Christi, Nik Parr is bringing a new energy to an old tradition, Texas Rock n' Roll. Self taught on piano, Nik never read sheet music, and instead, was drawn to the larger than life stage presence of greats like Little Richard, Jerry Lee Lewis, Dr. John, and Ray Charles. Nik's dad, also a self-taught piano player, showed Nik how to use his ear to "hear out," notes and introduced him to his love for rock n' roll; bands like The Rolling Stones, ZZ Top, The Grateful Dead. At age 17, Nik moved to Austin and cut his teeth in the local music scene, bringing his saxophone (and fake ID) out to blues clubs on the East Side. There, Nik played with many of the local legends and fell in love with soul, funk, r&b and blues. By day, Nik was barely passing business school, and by night he was learning the ropes of being a pro sax player. Fast forward to 2018, Nik quit his day job and went full in on his band "Nik Parr & The Selfless Lovers.'' For years, he handled his bookings, pretending to be his own agent, and worked odd jobs to make ends meet. By 2021, Nik had built his band to a touring success with over 150 live shows per year. As of 2024, Nik has shared the stage with many of the major acts in roots music: Marc Broussard, Black Joe Lewis, The Suffers, Rebirth Brass Band, The Soul Rebels, GA 20, Big Sam's Funky Nation, Chapel Hart. He is currently finishing his EP "American Lover Boy," produced by Low Cut Connie.

Nik Parr + The Selfless Lovers
...
Nik Parr & The Selfless Lovers · Nikolaus Parr - Collaborations</content>
</result>

<result id="2">
<title>Hairitage | Spotify</title>
<url>https://open.spotify.com/artist/6Cqy862jSCV7qdNrCDqvNK</url>
<content>Hairitage | Spotify
...
# Hairitage

382,378 monthly listeners
...
## Artist pick

Posted By Hairitage
...
This Is Hairitage
...
Hairitage has established himself as one of the most recognizable spectacles in dubstep. Since his breakout single "The Movement," Hairitage has consistently delivered massive tracks in collaboration with esteemed labels such as Kannibalen Records, Monstercat, Dim Mak, Subsidia Records, Never Say Die Records, and more. He solidified his place in the scene with the chart-topping “40 Cal” on Never Say Die Records, which has racked up over 2.3 million Spotify streams since 2019. What sets Hairitage apart is his refreshing blend of hip-hop and bass, resulting in intense yet colorful compositions that have captivated audiences. His collab with Shaquille O'Neal (DJ Diesel) on "BANG YOUR HEAD" became a festival anthem in just a month, grabbing over 1 million streams on Spotify - and counting. Hairitage boasts a dedicated fanbase of 450K monthly listeners and millions of streams worldwide on tracks like “Cheatcode” and “Hustle.” He’s also known for viral remixes, including Gorillaz’s “Feel Good Inc” and “Paul’s Dream” from the Dune Soundtrack. Hairitage isn’t just a studio wiz - he’s a captivating live performer. He’s rocked renowned festivals such as Lost lands, Bass Canyon, Lollapalooza, and Electric Daisy Carnival. His talent has also caught the eye of major artists such as Excision, Black Tiger Sex Machine, and Kai Wachi who he’s toured with nationwide.
...
This Is Hairitage

This is Hairitage. The essential tracks, all in one playlist.
...
This Is Hairitage

This is Hairitage. The essential tracks, all in one playlist.</content>
</result>

<result id="3">
<title>Ryan Kelly | Spotify</title>
<url>https://open.spotify.com/artist/1XT4oKvpIudLTG7FmCkUyA</url>
<content>Ryan Kelly | Spotify

Skip to main content

PremiumSupportDownload

Sign upLog in

Resize main navigation

# Ryan Kelly

1,757 monthly listeners

Follow

## Popular

1

The Village That They Call "The Moy"

141,858

4:04

2

97,085

3:42

3

61,560

3:55

4

Love - Live Remix

3,293

3:25

5

From the Very Front Row

7,380

4:04

See more

Popular releasesAlbumsSingles and EPs

2010 • Album

2013 • Album

Honegger: King David, H 37

2016 • Album

2024 • Single

Don't I Know You Mr.?

2017 • Album

The Anthem of Perspective

2017 • Album

2010 • Single

This Is Ryan Kelly

This is Ryan Kelly. The essential tracks, all in one playlist.

With Celtic Thunder, Celtic Brothers, Arthur Honegger and more

## About

1,757 monthly listeners

Born on November 6, 1978 in Northern Ireland, multi-instrumentalist and songwriter/vocalist Ryan Kelly, best known as a member of internationally renowned Irish singing group Celtic Thunder, issued his debut solo album, In Time, in 2010. In 2013 Kelly released Acoustically Irish, a collaborative effort with Celtic Thunder bandmate Neil Byrne, as well as a second solo album, Life. ~ James Christopher Monger, Rovi

Celtic Thunder — The Very Best of Celtic Thunder

By clairerogan23

This Is Celtic Thunder

This is Celtic Thunder. The essential tracks, all in one playlist.

By T&J Rand

Celtic Thunder – The Very Best of Celtic Thunder

By Dan

Celtic thunder all albums

By Sue

This Is Ryan Kelly

This is Ryan Kelly. The essential tracks, all in one playlist.

By Johnny McCusker

By Patri Friedman

By Elisabeth Widenqvist

Celtic Thunder – In order

Does not include Christmas music

Artist

Artist

Artist

Artist

Artist

Artist

Artist

Artist

Artist

Artist

2011 • Album

2012 • Album

2008 • Album

2009 • Album

2016 • Album

2010 • Album

2013 • Album

Very Best Of Celtic Thunder

2015 • Compilation

X: Ten Year Celebration

2018 • Album

2017 • Album

---</content>
</result>

<result id="4">
<title>The Silent Light | Spotify</title>
<url>https://open.spotify.com/artist/0wJmMqLKMzwC1hy9OxNC5M</url>
<content>The Silent Light | Spotify

Skip to main content

PremiumSupportDownload

Sign upLog in

Resize main navigation

# The Silent Light

73 monthly listeners

Follow

## Popular

1

6,263

4:14

2

You Can Hear the Cry of the Planet

3:36

3

4:44

4

3:29

5

Chasing the Black Caped Man

4:56

See more

Popular releasesAlbums

Journey Through the Ancient Forest

Latest Release • Album

Final Fantasy VII: Retro Synth Collection

2022 • Album

2024 • Album

## About

73 monthly listeners

The Silent Light is a live film scoring project that performs original heavy metal soundtracks to classic silent films. Founded in 2015 by composer and director Michael Formanski, the group reimagines iconic works like Metropolis, Faust, and A Page of Madness through immersive live performances that blend black metal, doom, and ambient soundscapes. The result is a visceral, cinematic experience that brings new intensity and emotional weight to century-old visuals.

🌌Voices of the Lifestream

By Terranosaurus

Artist

Artist

Artist

Artist

Nathan Allen Pinard

Artist

Angel Of Peace

Artist

Artist

Artist

Artist

Artist

---</content>
</result>

<result id="5">
<title>The Celtic Tenors | Spotify</title>
<url>https://open.spotify.com/artist/7LYH76DVYhh2SaruA7YnQ5</url>
<content>The Celtic Tenors | Spotify
...
# The Celtic Tenors

72,638 monthly listeners
...
The Celtic Tenors
...
This Is The Celtic Tenors
...
For over twenty-five years, The Celtic Tenors have enchanted audiences across the globe with their rich harmonies, captivating wit, and heartfelt love for Ireland. Throughout their journey, The Celtic Tenors have topped the charts in the USA, Canada, Australia, Germany, and Ireland, selling over a million albums and travelling nearly as many miles as they continue their worldwide tours.
...
Celtic Tenors
...
where you are</content>
</result>
---


### Turn 31 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Nik Parr](http://www.nikparr.com/)
2. [about — Nik Parr](http://www.nikparr.com/about)
3. [Nik Parr The Selfless Lovers LIVE at Asheville Music Hall 2-22-2026](https://www.youtube.com/watch?v=aiomqL4K4W4)
4. [11.21.25 | Nik Parr  & The Selfless Lovers — Dan Electro's](https://danelectros.com/videos/v/coming-112125-nik-parr-the-selfless-lovers)

Synthesis:
Nik Parr & The Selfless Lovers is an Austin, Texas piano-driven roots-rock band; their official site describes their high-energy style and touring schedule. [1][2] A full live performance is available on YouTube: “Nik Parr The Selfless Lovers LIVE at Asheville Music Hall,” published February 23, 2026. [3] The results do not identify videos by Jason Lyles, The Light, The Family Delusions, or Silent Light.

Highlights:
<result id="1">
<title>Nik Parr</title>
<url>http://www.nikparr.com/</url>
<content>Nik Parr

 

# Nik Parr & The Selfless Lovers

Piano-driven, Texas rock n’ roll revival. Your new favorite band.</content>
</result>

<result id="2">
<title>about — Nik Parr</title>
<url>http://www.nikparr.com/about</url>
<content>about — Nik Parr

 

 

 

 

Nik Parr & The Selfless Lovers are a high-energy, piano-driven roots rock band hailing from Austin, Texas. Imagine the raw passion of Bruce Springsteen colliding with the electrifying showmanship of Jerry Lee Lewis—New Orleans late-night revelry infused with Southern rock soul and a Texas Gulf Coast groove. And if that’s not enough, Nik Parr takes it to the next level, playing saxophone and piano at the same time—you’ve got to see it to believe it. Check out the videos on Instagram.

Known for their dynamic live performances, Nik Parr & The Selfless Lovers have shared the stage with some of the biggest names in roots music, including Marc Broussard, Rebirth Brass Band, Big Bad Voodoo Daddy, Black Joe Lewis, The Soul Rebels, Dumpstaphunk, The Heavy Heavy, Shinyribs, The Damn Quails, and Mike Zito. With a relentless touring schedule of over 150 shows per year across the country, the band continues to build a dedicated following.

Nik’s upcoming EP, American Lover Boy, produced by Low Cut Connie, is set for release in summer 2025. Stay tuned—big things are coming.

> View this profile on Instagram
> 
> Nik Parr (@ nikparrmusic) • Instagram photos and videos

1911 David Street,

Austin, TX, 78705,

United States

361-904-3068 nik.parr@utexas.edu</content>
</result>

<result id="3">
<title>Nik Parr The Selfless Lovers LIVE at Asheville Music Hall 2-22-2026</title>
<url>https://www.youtube.com/watch?v=aiomqL4K4W4</url>
<content>. You got it. Heat. Heat. If I ever make it out of life, if I ever make it out of life, I try to run, try to survive. Look, if I make it out, if I ever make it out ... life, if I ever make it out alive, I try to run, try to survive. Look, if I make it out, make it out alive. Make it out alive. Make it out alive. Make it out alive. Make it out alive. Make it out alive. Make it out alive. Make it out alive. Heat. Heat. Heat. Heat. Heat. Heat. Well, I was driving through ... night and the streets are on fire. Pass a barn down cars and telephone wires. Well, my hands are shaking under the lightning sky. I'm going over the edge. Got no tears left to cry. Let's go. Hey, what's up everybody? How's it going ... How's it going? Y'all can ... y'all ... in. Yeah, let's go. Why not? I just came into town yesterday and I'm looking at the people in ... different ways. Looking at the faces, looking back at me, looking at the ... . And it's ... moving. The ... outside and the ... moving. It's ... way of turn. ... it wrong. ... that you could spend the time. You could sit at home waiting for the line. You could spend a little money. You could blow it away. You could live for ... night or take ... Selfless Lovers ... 'd make up [ ... stage to get people dancing. ... . I want to feel your ... lift me up ... the things I would never ... , what' ... up everybody? All ... of this world. It feels like a high school dance floor. Like everybody's ... I don' ... know. Guess ... ? It's Sunday in ... . It's snowing and you got ... . We're going to dance. Here's what I ... . I want everybody to come on in ... m going to cry on stage and ... 's going to be weird for everybody. Y'all come on in. We're going to get ... boogie woogie going ... Y'all ... re going to see ... . Asheville, how are y'all doing</content>
</result>

<result id="4">
<title>11.21.25 | Nik Parr  & The Selfless Lovers — Dan Electro's</title>
<url>https://danelectros.com/videos/v/coming-112125-nik-parr-the-selfless-lovers</url>
<content>11.21.25 | Nik Parr & The Selfless Lovers — Dan Electro's

## 11.21.25 | Nik Parr & The Selfless Lovers 

Nik Parr & The Selfless Lovers are a high-energy, piano-driven roots rock band hailing from Austin, Texas. Imagine the raw passion of Bruce Springsteen colliding with the electrifying showmanship of Jerry Lee Lewis—New Orleans late-night revelry infused with Southern soul and a Texas Gulf Coast groove. And if that’s not enough, Nik Parr takes it to the next level, playing saxophone and piano at the same time—you’ve got to see it to believe it.

Known for their dynamic live performances, Nik Parr & The Selfless Lovers have shared the stage with some of the biggest names in roots music, including Marc Broussard, Rebirth Brass Band, Big Bad Voodoo Daddy, Black Joe Lewis, The Soul Rebels, Dumpstaphunk, The Heavy Heavy, Shinyribs, The Damn Quails, Eddie 9 Volt, Two Tons of Steel. With a relentless touring schedule of over 150 shows per year across the country, the band continues to build a dedicated following.

Nik’s upcoming EP, American Lover Boy, produced by Low Cut Connie, is set for release in summer 2025. Stay tuned—big things are coming. For more, find Nik Parr & The Selfless Lovers on Spotify.</content>
</result>
---

Title: Nik Parr The Selfless Lovers LIVE at Asheville Music Hall 2-22-2026
URL: https://www.youtube.com/watch?v=aiomqL4K4W4
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\96d5c314-7a39-452d-92d3-7734031319b0.txt
Size: 42.4 KB, 1 lines
Use shell / grep / read_file on this path to inspect the page; no follow-up fetch is needed.
---


### Turn 32 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Hairitage Tickets, Tour Dates & Concerts 2027 & 2026 – Songkick](https://www.songkick.com/artists/9275689-hairitage)
2. [Chattanooga Concerts, Festivals, Tickets & Tour Dates 2026 & 2027 – Songkick](https://www.songkick.com/metro-areas/7178-us-chattanooga)
3. [Hairitage Full Tour Schedule 2026 & 2027, Tour Dates & Concerts – Songkick](https://www.songkick.com/artists/9275689-hairitage/calendar)
4. [Doobie Brothers Chattanooga Tickets, Soldiers & Sailors Memorial Auditorium, 09 Oct 2026 – Songkick](https://www.songkick.com/concerts/43119351-doobie-brothers-at-soldiers-and-sailors-memorial-auditorium)
5. [Hairitage Denver Tickets, Cervantes' Masterpiece Ballroom, 24 Oct 2026 – Songkick](https://www.songkick.com/concerts/43334876-hairitage-at-cervantes-masterpiece-ballroom)

Synthesis:
Yes. Hairitage is scheduled to play at Creature Comforts Beer Garden in Chattanooga, Tennessee, on Friday, October 9, 2026. [1][2]

Highlights:
<result id="1">
<title>Hairitage Tickets, Tour Dates & Concerts 2027 & 2026 – Songkick</title>
<url>https://www.songkick.com/artists/9275689-hairitage</url>
<content># Hairitage 

 On tour 8 upcoming events 

6,456 fans get concert alerts for this artist.

1. Fri 09 Oct 

Chattanooga, TN, US

Creature Comforts Beer Garden

 Interested 
2. Sat 24 Oct 

Denver, CO, US

Cervantes' Masterpiece Ballroom

 Interested 
3. Fri 13 Nov 

Philadelphia, PA, US

The Ave Live

 Interested 
4. Sat 14 Nov 

Weston, FL, US

Sacred Meadows

 Interested 
5. Sat 28 Nov 

Atlanta, GA, US

Believe Music Hall

 Interested 
6. Sat 19 Dec 

Brooklyn, NY, US

Brooklyn Monarch

 Interested 
7. 30-31 Dec 

Orlando, FL, US

Eternal NYE

 Interested 
8. Fri 01 Jan 2027 

Buffalo, NY, US

Town Ballroom

 Interested 

1. Sat 03 Oct 

Calgary, AB, Canada

Palace Theatre
2. Fri 02 Oct 

Edmonton, AB, Canada

Temple Ballroom
3. 01-03 Oct 

Ozark, AR, US

Wakaan Festival

 Show all past events 250 

-</content>
</result>

<result id="2">
<title>Chattanooga Concerts, Festivals, Tickets & Tour Dates 2026 & 2027 – Songkick</title>
<url>https://www.songkick.com/metro-areas/7178-us-chattanooga</url>
<content>- Friday 09 October 2026
- 

 Doobie Brothers 

 Soldiers & Sailors Memorial Auditorium, Chattanooga, TN, US 
- 

 Hairitage 

 Creature Comforts Beer Garden, Chattanooga, TN, US 
- 

 Nik Parr & the Selfless Lovers 

 Songbirds - Old Location, Chattanooga, TN, US 
- Friday 09 October 2026 – Friday 09 October 2026
-
...
Evening With Celtic Thunder ... 026 Celtic Thunder</content>
</result>

<result id="3">
<title>Hairitage Full Tour Schedule 2026 & 2027, Tour Dates & Concerts – Songkick</title>
<url>https://www.songkick.com/artists/9275689-hairitage/calendar</url>
<content># Hairitage tour dates 2026

Hairitage is currently touring across 2 countries and has 10 upcoming concerts.

Their next tour date is at Unknown venue in Milwaukee, after that they'll be at Mulberry Mountain Lodging and Events in Ozark.

 See all your opportunities to see them live below!

 

## Upcoming concerts (10) See nearest concert 

1. Sat 26 Sep 

Milwaukee, WI, US

Unknown venue

 Interested 
2. 01-03 Oct 

Ozark, AR, US

Wakaan Festival

 Interested 
3. Fri 02 Oct 

Edmonton, AB, Canada

Temple Ballroom

 Interested 
4. Sat 03 Oct 

Calgary, AB, Canada

Palace Theatre

 Interested 
5. Sat 24 Oct 

Denver, CO, US

Cervantes' Masterpiece Ballroom

 Interested 
6. Fri 13 Nov 

Philadelphia, PA, US

The Ave Live

 Interested 
7. Sat 14 Nov 

Weston, FL, US

Sacred Meadows

 Interested 
8. Sat 28 Nov 

Atlanta, GA, US

Believe Music Hall

 Interested 
9. Sat 19 Dec 

Brooklyn, NY, US

Brooklyn Monarch

 Interested 
10. 30-31 Dec 

Orlando, FL, US

Eternal NYE

 Interested 

## Past concerts

1. 18-20 Sep 

Outdoor

Thornville, OH, US

Lost Lands

 13 RSVPs 
2. Wed 16 Sep 

Outdoor

Thornville, OH, US

Legend Valley
3. Sat 12 Sep 

Columbus, OH, US

Skully's Music Diner</content>
</result>

<result id="4">
<title>Doobie Brothers Chattanooga Tickets, Soldiers & Sailors Memorial Auditorium, 09 Oct 2026 – Songkick</title>
<url>https://www.songkick.com/concerts/43119351-doobie-brothers-at-soldiers-and-sailors-memorial-auditorium</url>
<content># Doobie Brothers 

 Friday 09 October 2026 Soldiers & Sailors Memorial Auditorium, Chattanooga, TN, US 

Venue

On sale for 6 months

 Event is in 1 day 

## Line-up

- 

Headliner

Doobie Brothers Last time in Chattanooga: First time!

 

## Venue

 Soldiers & Sailors Memorial Auditorium 

 399 McCallie Ave., 37402, Chattanooga, TN, US 

## Additional details

 Doors open: 20:00 

Concert in your area for Rock, Folk & Blues, Indie & Alt, and Country.</content>
</result>

<result id="5">
<title>Hairitage Denver Tickets, Cervantes' Masterpiece Ballroom, 24 Oct 2026 – Songkick</title>
<url>https://www.songkick.com/concerts/43334876-hairitage-at-cervantes-masterpiece-ballroom</url>
<content># Hairitage 

 with Neotek 

 Saturday 24 October 2026 Cervantes' Masterpiece Ballroom, Denver, CO, US 

Line-up

Venue

 

On sale for 1 week

 Event is in 2 months 

## Line-up

- 

Headliner

Hairitage Last time in Denver: 8 months ago

 
- 

 Neotek 5 upcoming events 

 

## Venue

 Cervantes' Masterpiece Ballroom 

 2637 Welton Street, 80205, Denver, CO, US 

## Additional details

 Doors open: 20:30 

## Photos (10)

-</content>
</result>
---


### Turn 33 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Get a YouTube video and Spotify artist page for Celtic Thunder.","search_term":"Celtic Thunder \"Ireland's Call\" OR \"Heartland\" official youtube.com/watch open.spotify.com/artist Celtic Thunder"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Get YouTube links for Jason Lyles, The Family, The Silent Light, and Hairitage.","search_term":"Jason Lyles \"The Light\" youtube.com/watch \"The Family\" \"Delusions of Grandeur\" Dylan LeBlanc youtube Hairitage \"40 Cal\" official youtube Silent Light \"Cry of the Planet\" youtube"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.songkick.com/artists/9275689-hairitage"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Get Puckett's Chattanooga street address and Creature Comforts map location.","search_term":"Puckett's Grocery Chattanooga address Aquarium Way Creature Comforts Beer Garden Foundry Plaza address"}
- namespace: cursor
- toolName: WebSearch

### Turn 34 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Celtic Thunder - YouTube](https://www.youtube.com/@celticthunderireland)
2. [CELTIC THUNDER X -  'IRELANDS CALL'](https://www.youtube.com/watch?v=zh3CVFbAIcM)
3. [Celtic Thunder - Ireland's Call (Live From Dublin / 2007) - video Dailymotion](https://www.dailymotion.com/video/x8lvb0l)
4. [‎Ireland's Call (Live From Dublin / 2017) - Music Video by Celtic Thunder - Apple Music](https://music.apple.com/us/music-video/irelands-call-live-from-dublin-2017/1636260240)
5. [‎Ireland's Call (Live From Ontario / 2009) - Music Video by Celtic Thunder - Apple Music](https://music.apple.com/us/music-video/irelands-call-live-from-ontario-2009/1667686907)

Synthesis:
Celtic Thunder’s official YouTube channel is available at youtube.com/@celticthunderireland [1]. For “Ireland’s Call,” the official 2020 Celtic Thunder X performance is on YouTube [2]; other official live versions exist from Dublin (2007 and 2017) and Ontario (2009) [3][4][5]. “Heartland” is officially available on Celtic Thunder’s YouTube channel [6]. The artist’s Spotify profile is open.spotify.com/artist/0DZ5n0r1P0ZjKbjPdbN4wr [6].

Highlights:
<result id="1">
<title>Celtic Thunder - YouTube</title>
<url>https://www.youtube.com/@celticthunderireland</url>
<content>Celtic Thunder - YouTube

About Press Copyright Contact us Creators Advertise Developers Terms Privacy Policy & Safety How YouTube works Test new features

Celtic Thunder - YouTube
[](https://www.youtube.com/)[](https://www.youtube.com/)
[About](https://www.youtube.com/about/)[Press](https://www.youtube.com/about/press/)[Copyright](https://www.youtube.com/about/copyright/)[Contact us](https://www.youtube.com/t/contact_us/)[Creators](https://www.youtube.com/creators/)[Advertise](https://www.youtube.com/ads/)[Developers](https://developers.google.com/youtube)[Terms](https://www.youtube.com/t/terms)[Privacy](https://www.youtube.com/t/privacy)[Policy &amp; Safety](https://www.youtube.com/about/policies/)[How YouTube works](https://www.youtube.com/howyoutubeworks?utm_campaign=ytgen&utm_source=ythp&utm_medium=LeftNav&utm_content=txt&u=https://www.youtube.com/howyoutubeworks?utm_source=ythp&utm_medium=LeftNav&utm_campaign=ytgen)[Test new features](https://www.youtube.com/new)
&copy; 2026 Google LLC</content>
</result>

<result id="2">
<title>CELTIC THUNDER X -  'IRELANDS CALL'</title>
<url>https://www.youtube.com/watch?v=zh3CVFbAIcM</url>
<content># CELTIC THUNDER X - 'IRELANDS CALL'

- Channel: Celtic Thunder
- Length: 03:06
- Views: 2.3M
- Published: 2020-05-01T12:06:26-07:00
- Category: Music
- Keywords: CELTIC THUNDER, CELTIC THUNDER X, CELTIC, PBS, IRELAND, TOURING, IRISH

## Description

CELTIC THUNDER X, a brand new show to celebrate 10 Years of Celtic Thunder with a fantastic mix of both traditional and contemporary Irish Songs, Classic Hits, Love Songs, Nostalgic Songs and Fun Retro Songs from the soundtracks of viewers lives. With 27 new songs producer Sharon Browne has bought back the magic that turned Celtic Thunder into a household name in 2008. 

CELTIC THUNDER X featuring Damian McGinty, Michael O’Dwyer, Emmet Cahill, Ryan Kelly & Neil Byrne, is the all new show for March 2018. They have outdone themselves with this dynamic new show. 

Damian is as endearing as ever to audiences with his performances of “Galway Girl”, “Bye Bye Baby” & L O V E. Michael’s character develops with “The Voice”, “A Thousand Years” and “Without You” and Emmet’s “Crow on the Cradle”, “Phil the Fluter’s Ball” and “On the Street Where you live” will charm viewers. Ryan’s bad boy character is intact with “I Useta Lover”, “Much too Old” and “Devil went down to Georgia” while Neil’s rendition of “Streets of London” brings viewers nostalgia. 

The costumes and the sets used in Celtic Thunder only enhance the ensemble numbers. Big Show Songs such as the opener “Sons of Light” and “Castle on the Hill”, along with fun Irish Songs like “Toora Loora Lay”, Right, All Right” mix with beautiful harmonious songs “May the Road Rise to Meet You” and “Rise Again”. Along with the nostalgic fun of “I’m a Believer” Celtic Thunder singing together is always a crowd pleaser.</content>
</result>

<result id="3">
<title>Celtic Thunder - Ireland's Call (Live From Dublin / 2007) - video Dailymotion</title>
<url>https://www.dailymotion.com/video/x8lvb0l</url>
<content>Celtic Thunder - Ireland's Call (Live From Dublin / 2007) - video Dailymotion
...
# Celtic Thunder - Ireland's Call (Live From Dublin / 2007)
...
CELTIC THUNDER - IRELAND'S CALL (LIVE FROM DUBLIN / 2007) (Ireland's Call) Composer Lyricist: Phil Coulter Film Director: Julia Knowles Producer: Sharon Browne© 2008 Green Hill Productions
...
Celtic Thunder - Heartland (Lyric Video / Live From Dublin / 2007)</content>
</result>

<result id="4">
<title>‎Ireland's Call (Live From Dublin / 2017) - Music Video by Celtic Thunder - Apple Music</title>
<url>https://music.apple.com/us/music-video/irelands-call-live-from-dublin-2017/1636260240</url>
<content>‎Ireland's Call (Live From Dublin / 2017) - Music Video by Celtic Thunder - Apple Music

Ireland's Call (Live From Dublin / 2017)
Celtic Thunder
WORLD · 2022
## More By Celtic Thunder
*</content>
</result>

<result id="5">
<title>‎Ireland's Call (Live From Ontario / 2009) - Music Video by Celtic Thunder - Apple Music</title>
<url>https://music.apple.com/us/music-video/irelands-call-live-from-ontario-2009/1667686907</url>
<content>‎Ireland's Call (Live From Ontario / 2009) - Music Video by Celtic Thunder - Apple Music

Ireland's Call (Live From Ontario / 2009)
Celtic Thunder
WORLD · 2010
## More By Celtic Thunder
*</content>
</result>
---


### Turn 35 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Jason Lyles – The Light – Cheers to the Vikings](https://cheerstothevikings.com/2024/03/03/jason-lyles-the-light/)
2. [The Light by JASON LYLES: Review | Illustrate Magazine](https://illustratemagazine.com/the-light-by-jason-lyles-review/)
3. [Play The Light (Acoustic) by Jason Lyles on Amazon Music Unlimited](https://music.amazon.co.uk/albums/B0CYFLJMX3)
4. [The Family - Delusions of Grandeur | Big Black Cow Records](https://bigblackcowrecords.com/product/the-family-delusions-of-grandeur/)
5. [Dylan LeBlanc - Coyote (Official FAME Studios Session)](https://www.youtube.com/watch?v=10Dh9ozywV8)

Synthesis:
Jason Lyles’ “The Light” is a 2024 single, described as indie/alt rock with a space-opera theme; an acoustic version was released April 12, 2024. [1][2][3] The Family’s “Delusions of Grandeur” is listed as out now on Big Black Cow Records, with a May 3, 2026 publication date. [4] Dylan LeBlanc has an official YouTube channel and an official FAME Studios session for “Coyote.” [5][6] No results verify YouTube videos for “Hairitage,” “40 Cal,” “Silent Light,” or “Cry of the Planet.”

Highlights:
<result id="1">
<title>Jason Lyles – The Light – Cheers to the Vikings</title>
<url>https://cheerstothevikings.com/2024/03/03/jason-lyles-the-light/</url>
<content>Jason Lyles – The Light – Cheers to the Vikings

# Jason Lyles – The Light
...
A new single “The Light” by Jason Lyles has entered our radar, and it is definitely a song that will grab your attention. The track demonstrates perfect production, lively spirit and strong vocal performance of the artist which are the characteristics that make this tune stand out as one of his best. We got stuck on replay with this song and we really want to hear what you guys think about it.

Polished production and infectious ... instantly get you hooked from ... start. Sonically, ... sounds. “The Light” gives a fresh look at alternative ... lyrics that are well- ... . This song tells a ... ahead who break free ... ’s past. This ... world is experienced by audiences ... this way and adds depth to music.
...
We’re sailing in our ships of green We’re going home after all we’ve seen A war of twenty thousand years We’ve faced the nightmare We’ve face our fears The light, see it shine Rewind tonight Fly through space and time The curvature of the universe we ride Information streaming down Through the ages though none profound Against all odds I’ve survived this hell I’m going back now to face myself The light, see it shine Rewind tonight Fly through space and time The curvature of the universe we ride Break the chain But what remains Uncertain The light, see it shine Rewind tonight Fly through space and time The curvature of the universe we ride The light, see it shine Rewind tonight Fly through space and time The curvature of the universe we ride
...
Hailing from Chattanooga, Tennessee, Jason is starting a positive music revolution. He plays a unique style of indie rock combining powerpop, folk rock, alt rock, indie pop, and Americana. His latest single The Light channels classic alt rock energy and feels like REM, Tonic, and the Black Crowes with a string section. The lyrics tell a space opera story inspired by author Stephen Baxter.</content>
</result>

<result id="2">
<title>The Light by JASON LYLES: Review | Illustrate Magazine</title>
<url>https://illustratemagazine.com/the-light-by-jason-lyles-review/</url>
<content>The Light by JASON LYLES: Review | Illustrate Magazine

# The Light by JASON LYLES: Review

 February 16, 2024 

701

Jason Lyles’s latest single, “The Light,” bursts onto the scene with an invigorating blend of 80’s jangle-pop and mid-90s alternative rock. This dynamic and catchy anthem captivates from the first chord. It turns out to be a hard rock smasher, filled with atmospheric air that expands with each resonating note, drawing you into its vibrant sonic landscape.

At the forefront of “The Light” are Lyles’s thick and deep vocals, which range with emotion and passion. They infuse the song with a humane softness that resonates with you. Against the backdrop of drifting and curving guitar tunes, the track is dynamic, keeping audiences on their toes and engaged from start to finish. The thumping drums drive the rhythm forward, compelling head nods as you are swept up in the message of the song.

“The Light” is only the first single from Lyles’s upcoming album. It shows how fiction helps us reinvigorate ourselves when faced with hardships—often better than self-help books too! Inspired by author Stephen Baxter, the track transports you into a futuristic narrative of a pilot about to change a fascist rule and bring forth a revolution. With the illustration of a space station arena near a galactic black hole, the song visually inspires. Speaking of visual inspiration, Lyles animated a visually stunning stop-motion music video for “The Light.” The video, designed by professional artist Michael Salter, brings the futuristic space world to life.

With Jason Lyles’ music now available on Spotify, Apple Music, and other major platforms, “The Light” shows us the boundless possibilities of musical expression.

Review By: Naomi Joan</content>
</result>

<result id="3">
<title>Play The Light (Acoustic) by Jason Lyles on Amazon Music Unlimited</title>
<url>https://music.amazon.co.uk/albums/B0CYFLJMX3</url>
<content>Play The Light (Acoustic) by Jason Lyles on Amazon Music Unlimited

# The Light (Acoustic)

Jason Lyles

3 SONGS • 12 MINUTES • APR 12 2024

The Light (Acoustic)

1

The Light (Acoustic)

03:54

The Light

2

The Light

03:54

Deflated

3

Deflated

04:53</content>
</result>

<result id="4">
<title>The Family - Delusions of Grandeur | Big Black Cow Records</title>
<url>https://bigblackcowrecords.com/product/the-family-delusions-of-grandeur/</url>
<content>The Family - Delusions of Grandeur | Big Black Cow Records

# The Family – Delusions of Grandeur
...
The Family – Delusions of Grandeur (Yellow with Black and White Swirl) (OUT NOW)

The Family, like all families, has been through a lot in our time. We have battled the demons of addiction, depression, doubt, anxiety, fear, and anger and come out the other side. We have also reveled in the joys of faith, hope, love, music, laughter, camaraderie, and fellowship. We’re a tight-knit unit. We are best friends.
...
toiled away ... do it for ... do it for the
...
And so, we bring you this record that we call “Delusions of Grandeur.”

Conceived with the help of FAME Studios president and our great champion, longtime friend, and brother from another mother, Rodney Hall. Brought to fruition by our great friend and record producer, musician, and songwriter extraordinaire, Brad Crisler. He is also our brother.

This record will be released on the newly formed Big Black Cow Records, founded by our son-in-law/brother-in-law Jesse “Chunk” Walker and our granddaughter/niece Scarlett Walker.
...
Sincerely, James, Angela, Dylan, and Bay
...
Side A 1 The end 2 history of things to come 3 wicked kind 4 everybody loves you now

Side B 1 the dealer 2 ill take it 3 pick your poison 4 find the cost of freedom 5 hammer</content>
</result>

<result id="5">
<title>Dylan LeBlanc - Coyote (Official FAME Studios Session)</title>
<url>https://www.youtube.com/watch?v=10Dh9ozywV8</url>
<content># Dylan LeBlanc - Coyote (Official FAME Studios Session)

- Channel: DylanLeBlancVEVO
- Length: 04:05
- Views: 71.2K
- Likes: 1.3K
- Published: 2023-11-13T05:00:01-08:00
- Category: Music
- Keywords: Dylan, LeBlanc, Coyote, (Official, FAME, Studios, Session), ATO, Records, Singer/Songwriter

## Description

New album ‘Coyote’ out now! Listen/Buy: https://atorecords-ffm.com/coyote
 
Filmed at the legendary FAME Studios
 
FOLLOW DYLAN
IG: https://www.instagram.com/dylanleblanc_official 
FB: https://www.facebook.com/dylanleblancmusic
Spotify: https://shorturl.at/owDEV
 

http://vevo.ly/23A81U</content>
</result>
---


### Turn 36 (Function)
[tool_response]
# Content from https://www.songkick.com/artists/9275689-hairitage



# Hairitage 

 On tour 

6,457 fans get concert alerts for this artist.

1. Fri 09 Oct 

Chattanooga, TN, US

Creature Comforts Beer Garden

 Interested 
2. Sat 24 Oct 

Denver, CO, US

Cervantes' Masterpiece Ballroom

 Interested 
3. Fri 13 Nov 

Philadelphia, PA, US

The Ave Live

 Interested 
4. Sat 14 Nov 

Weston, FL, US

Sacred Meadows

 Interested 
5. Sat 28 Nov 

Atlanta, GA, US

Believe Music Hall

 Interested 
6. Sat 19 Dec 

Brooklyn, NY, US

Brooklyn Monarch

 Interested 
7. 30-31 Dec 

Orlando, FL, US

Eternal NYE

 Interested 
8. Fri 01 Jan 2027 

Buffalo, NY, US

Town Ballroom

 Interested 

1. Sat 03 Oct 

Calgary, AB, Canada

Palace Theatre
2. Fri 02 Oct 

Edmonton, AB, Canada

Temple Ballroom
3. 01-03 Oct 

Ozark, AR, US

Wakaan Festival

 Show all past events 250 

- 

 

 



### Turn 37 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Contact — Puckett's Restaurant](https://www.puckettsrestaurant.com/contact)
2. [Visit Us — Puckett's Restaurant](https://www.puckettsrestaurant.com/visit)
3. [Chattanooga - Creature Comforts](https://creaturecomforts.co/chattanooga/)
4. [Puckett's Restaurant – Chattanooga, TN | Menu, Hours & Live Music — Puckett's Restaurant](https://www.puckettsrestaurant.com/chattanooga)
5. [Puckett's in Chattanooga, TN United States - Apple Maps](https://maps.apple.com/place?place-id=IFE0EE07CD683CEE6)

Synthesis:
Puckett’s Grocery & Restaurant in Chattanooga is at 2 W Aquarium Way, Suite 110, Chattanooga, TN 37402. [1][2] Creature Comforts Beer Garden is at Foundry Plaza, Chattanooga, TN 37408. [3]

Highlights:
<result id="1">
<title>Contact — Puckett's Restaurant</title>
<url>https://www.puckettsrestaurant.com/contact</url>
<content>Contact — Puckett's Restaurant

## Locations

- Puckett’s Chattanooga

Address: 2 W Aquarium Way Suite 110 Chattanooga, TN 37402

Phone: (423) 708-8505

Hours: Sun.-Thurs. 7am-9pm Fri. & Sat. 7am-10pm

Menu and More Info >>

Order Online >>
- Puckett’s Columbia

Address: 15 Public Sq. Columbia, TN 38401

Phone: (931) 490-4550

Hours: Sun.-Thurs. 7am-9pm Fri. & Sat. 7am-10pm

Menu and More Info >>

Order Online >>
- Puckett’s Franklin

Address: 120 4th Ave. S. Franklin, TN 37064

Phone: (615) 794-5527

Hours: Sun.-Thurs. 7am-9pm Fri. & Sat. 7am-10pm

Menu and More Info >>

Order Online >>
- Puckett’s Murfreesboro

Address: 114 N. Church St. Murfreesboro, TN 37130

Phone: t(629) 201-6916

Hours: Sun.-Thurs. 7am-9pm Fri. & Sat. 7am-10pm

Menu and More Info >>

Order Online >>
- Puckett’s Nashville

Address: 500 Church St. Nashville, TN 37219

Phone: (615) 770-2772

Hours: Sun.-Thurs. 7am-10pm Fri. & Sat. 7am-11pm

Menu and More Info >>

Order Online >>
- Puckett’s Pigeon Forge

Address: 2480 Parkway Pigeon Forge, TN 37863

Phone: (865) 285-0155

Hours: Sun.-Thurs. 11am-9pm Fri. & Sat. 11am-10pm

Menu and More Info >>

Order Online >></content>
</result>

<result id="2">
<title>Visit Us — Puckett's Restaurant</title>
<url>https://www.puckettsrestaurant.com/visit</url>
<content>Visit Us — Puckett's Restaurant

# Visit PuckeTt’s

Sun.-Thurs. 7am-9pm Fri. & Sat. 7am-10pm

120 4th Ave. S. Franklin, TN 37064 (615) 794-5527 (6157945527)

Sun.-Thurs. 7am-10pm Fri. & Sat. 7am-11pm

500 Church St. Nashville, TN 37219 (615) 770-2772 (6157702772)

## Columbia, TN

## Chattanooga, TN

Sun.-Thurs. 7am-9pm Fri. & Sat. 7am-10pm

15 Public Sq. Columbia, TN 38401 (931) 490-4550 (9314904550)

Sun.-Thurs. 7am-9pm Fri. & Sat. 7am-10pm

2 W Aquarium Way, Suite 110 Chattanooga, TN 37402 (423) 708-8505 (4237088505)

## Murfreesboro, TN

## Pigeon Forge, TN

Sun.-Thurs. 7am-9pm Fri. & Sat. 7am-10pm

114 N. Church St. Murfreesboro, TN 37130 (629) 201-6916 (6292016916)

Sun.-Thurs. 11am-9pm Fri. & Sat. 11am-10pm

2480 Parkway Pigeon Forge, TN 37863 (865) 285-0155 (8652850155)

## Nashville, TN</content>
</result>

<result id="3">
<title>Chattanooga - Creature Comforts</title>
<url>https://creaturecomforts.co/chattanooga/</url>
<content>Chattanooga - Creature Comforts
...
Located in Chattanooga’s historic Foundries District, the Creature Comforts Beer Garden opened in April 2026 in tandem with the new 8,000 seat home of the Chattanooga Lookouts, Erlanger Park.
...
Foundry Plaza Chattanooga, TN, 37408
...
### Chattanooga, TN

Foundry Plaza Chattanooga, TN, 37408</content>
</result>

<result id="4">
<title>Puckett's Restaurant – Chattanooga, TN | Menu, Hours & Live Music — Puckett's Restaurant</title>
<url>https://www.puckettsrestaurant.com/chattanooga</url>
<content>Puckett's Restaurant – Chattanooga, TN | Menu, Hours & Live Music — Puckett's Restaurant

# Puckett’s chattanooga

Address 2 W Aquarium Way Chattanooga, TN 37402

Hours Sun - Thurs 7am-9pm Fri & Sat 7am-10pm

Phone (423) 708-8505 (4237088505)

In 2014, Andy announced the opening of Puckett’s in Chattanooga’s vibrant Riverfront District, just steps from the Tennessee Aquarium. With deep family ties and a strong sense of community, River City was the perfect choice for Puckett’s first expansion beyond Middle Tennessee. After nearly a year of renovating the space and working closely with River City Co.—Chattanooga’s nonprofit economic development organization—the team brought the vision to life. Today, Puckett’s Chattanooga is the second-largest location out of all our Puckett’s restaurants, offering a spacious setting in one of the city’s most iconic neighborhoods.

### private dining for groups up to 70 Learn more >>

 

 

 

 

# Reservations

## Feed 4 - 6 With PucketT’s To-Go Packs

DRINK SPECIALS $2 off all draft & bottle beers $7 A. Marshall Family Wines $2 off all other wines & Puckett’s Cocktails

HAPPY HOUR BAR BITES $8

Fried Pickles 

Fried Green Beans 

Puckett’s Smoked Sliders two brisket and two pulled pork

½ Dozen Cherrywood-Smoked Wings Your choice of dry, BBQ, hot, medium, mild or hot honey</content>
</result>

<result id="5">
<title>Puckett's in Chattanooga, TN United States - Apple Maps</title>
<url>https://maps.apple.com/place?place-id=IFE0EE07CD683CEE6</url>
<content>Puckett's in Chattanooga, TN United States - Apple Maps

# Puckett's

Southern Cuisine · Tennessee Aquarium

Call (+14237088505)

HOURS

Open

YELP (547)

3.8

ACCEPTS

COST $$$$

Yelp

Yelp

Yelp

Yelp

Yelp

Yelp

Yelp

Yelp

Yelp

## Ratings & Reviews

3.8 (547)

Atmosphere - located next to the Aquarium, the restaurant has a comfortable, country feel. The place is pretty small (15 or so four tops), so an early arrival time would be best. Service - our server

Greg E. last week

Who doesn't love a good BBQ? Puckett's is right next to the Aquarium so it was perfect for us. We arrived at noon and people were seated but there were plenty of empty tables, but they told us we woul

Definitely not impressed by the venue or the food. It's right near several tourist locations so it seems they count on volume rather than quality. We will not return.

Mara B. last week

## Good to Know

Accepts Apple Pay

Accepts Contactless Payments

Takeout

Delivery

Wheelchair Accessible

Good for Kids

Pets Welcome

### Hours

7:00 AM – 9:00 PM

Open

### Hours

### Happy Hour

### Happy Hour

### Website

puckettsrestaurant.com

### Phone

+1 (423) 708-8505 (+14237088505)

### Address

2 W Aquarium Way Chattanooga, TN 37402 United States</content>
</result>
---


### Turn 38 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"url":"https://open.spotify.com/artist/0DZ5n0r1P0ZjKbjPdbN4wr"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://open.spotify.com/artist/19TcRcuyzXQAnx3bFzFQa1"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find official YouTube videos for Hairitage and The Silent Light.","search_term":"Hairitage \"The Movement\" OR \"BANG YOUR HEAD\" site:youtube.com/watch The Silent Light site:youtube.com/watch"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find a direct streaming link on Jason Lyles' site.","search_term":"site:jasonlylesmusic.com spotify OR youtube \"The Light\""}
- namespace: cursor
- toolName: WebSearch

### Turn 39 (Function)
[tool_response]
# Content from https://open.spotify.com/artist/0DZ5n0r1P0ZjKbjPdbN4wr

# Something went wrong

Try reloading the page.

Reload page

### Turn 40 (Function)
[tool_response]
# Content from https://open.spotify.com/artist/19TcRcuyzXQAnx3bFzFQa1

# Something went wrong

Try reloading the page.

Reload page

### Turn 41 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [5 Ways To Style Bangs | ft. Margo&Me | Luxy Hair - YouTube](https://www.youtube.com/watch/tH4ZqvgFk9g)
2. [How to Cut  Side Sweeping Bangs to Wear to Either Side - Double Side Fringe - YouTube](https://www.youtube.com/watch/WYlaTHbGuzI)
3. [Dispatch - Elias - Silent Steeples - YouTube](https://www.youtube.com/watch/?v=ljVR3Bodxmw)
4. [Far East Movement-Like A G6(Country Version) - YouTube](https://www.youtube.com/watch/LjZVzAgYaN8?cbrd=1&ucbcb=1)
5. [The Story of Headgear - YouTube](https://www.youtube.com/watch/C250OOIvViA)

Synthesis:
No relevant result was found for “Hairitage The Movement BANG YOUR HEAD The Silent Light.” The returned videos are unrelated bang-styling and music videos, not a match for that title or artist. [1][2][3][4][5]

Highlights:
<result id="1">
<title>5 Ways To Style Bangs | ft. Margo&Me | Luxy Hair - YouTube</title>
<url>https://www.youtube.com/watch/tH4ZqvgFk9g</url>
<content>5 Ways To Style Bangs | ft. Margo&Me | Luxy Hair - YouTube

5 Ways To Style Bangs | ft. Margo&amp;Me | Luxy Hair - YouTube
[](/)[](/)
[About](https://www.youtube.com/about/)[Press](https://www.youtube.com/about/press/)[Copyright](https://www.youtube.com/about/copyright/)[Contact us](/t/contact_us/)[Creators](https://www.youtube.com/creators/)[Advertise](https://www.youtube.com/ads/)[Developers](https://developers.google.com/youtube)[Terms](/t/terms)[Privacy](/t/privacy)[Policy & Safety](https://www.youtube.com/about/policies/)[How YouTube works](https://www.youtube.com/howyoutubeworks?utm_campaign=ytgen&utm_source=ythp&utm_medium=LeftNav&utm_content=txt&u=https://www.youtube.com/howyoutubeworks?utm_source=ythp&utm_medium=LeftNav&utm_campaign=ytgen)[Test new features](/new)[NFL Sunday Ticket](https://tv.youtube.com/learn/nflsundayticket)
&copy; 2026 Google LLC</content>
</result>

<result id="2">
<title>How to Cut  Side Sweeping Bangs to Wear to Either Side - Double Side Fringe - YouTube</title>
<url>https://www.youtube.com/watch/WYlaTHbGuzI</url>
<content>How to Cut Side Sweeping Bangs to Wear to Either Side - Double Side Fringe - YouTube

How to Cut Side Sweeping Bangs to Wear to Either Side - Double Side Fringe - YouTube
[](/)[](/)
[About](https://www.youtube.com/about/)[Press](https://www.youtube.com/about/press/)[Copyright](https://www.youtube.com/about/copyright/)[Contact us](/t/contact_us/)[Creators](https://www.youtube.com/creators/)[Advertise](https://www.youtube.com/ads/)[Developers](https://developers.google.com/youtube)[Terms](/t/terms)[Privacy](/t/privacy)[Policy & Safety](https://www.youtube.com/about/policies/)[How YouTube works](https://www.youtube.com/howyoutubeworks?utm_campaign=ytgen&utm_source=ythp&utm_medium=LeftNav&utm_content=txt&u=https://www.youtube.com/howyoutubeworks?utm_source=ythp&utm_medium=LeftNav&utm_campaign=ytgen)[Test new features](/new)[NFL Sunday Ticket](https://tv.youtube.com/learn/nflsundayticket)
&copy; 2026 Google LLC</content>
</result>

<result id="3">
<title>Dispatch - Elias - Silent Steeples - YouTube</title>
<url>https://www.youtube.com/watch/?v=ljVR3Bodxmw</url>
<content>Dispatch - Elias - Silent Steeples - YouTube

Dispatch - Elias - Silent Steeples - YouTube
[](/)[](/)
[About](https://www.youtube.com/about/)[Press](https://www.youtube.com/about/press/)[Copyright](https://www.youtube.com/about/copyright/)[Contact us](/t/contact_us/)[Creators](https://www.youtube.com/creators/)[Advertise](https://www.youtube.com/ads/)[Developers](https://developers.google.com/youtube)[Terms](/t/terms)[Privacy](/t/privacy)[Policy & Safety](https://www.youtube.com/about/policies/)[How YouTube works](https://www.youtube.com/howyoutubeworks?utm_campaign=ytgen&utm_source=ythp&utm_medium=LeftNav&utm_content=txt&u=https://www.youtube.com/howyoutubeworks?utm_source=ythp&utm_medium=LeftNav&utm_campaign=ytgen)[Test new features](/new)[NFL Sunday Ticket](https://tv.youtube.com/learn/nflsundayticket)
&copy; 2026 Google LLC</content>
</result>

<result id="4">
<title>Far East Movement-Like A G6(Country Version) - YouTube</title>
<url>https://www.youtube.com/watch/LjZVzAgYaN8?cbrd=1&ucbcb=1</url>
<content>Far East Movement-Like A G6(Country Version) - YouTube

Far East Movement-Like A G6(Country Version) - YouTube
[](/)[](/)
[About](https://www.youtube.com/about/)[Press](https://www.youtube.com/about/press/)[Copyright](https://www.youtube.com/about/copyright/)[Contact us](/t/contact_us/)[Creators](https://www.youtube.com/creators/)[Advertise](https://www.youtube.com/ads/)[Developers](https://developers.google.com/youtube)[Terms](/t/terms)[Privacy](/t/privacy)[Policy & Safety](https://www.youtube.com/about/policies/)[How YouTube works](https://www.youtube.com/howyoutubeworks?utm_campaign=ytgen&utm_source=ythp&utm_medium=LeftNav&utm_content=txt&u=https://www.youtube.com/howyoutubeworks?utm_source=ythp&utm_medium=LeftNav&utm_campaign=ytgen)[Test new features](/new)[NFL Sunday Ticket](https://tv.youtube.com/learn/nflsundayticket)
&copy; 2026 Google LLC</content>
</result>

<result id="5">
<title>The Story of Headgear - YouTube</title>
<url>https://www.youtube.com/watch/C250OOIvViA</url>
<content>The Story of Headgear - YouTube

The Story of Headgear - YouTube
[](/)[](/)
[About](https://www.youtube.com/about/)[Press](https://www.youtube.com/about/press/)[Copyright](https://www.youtube.com/about/copyright/)[Contact us](/t/contact_us/)[Creators](https://www.youtube.com/creators/)[Advertise](https://www.youtube.com/ads/)[Developers](https://developers.google.com/youtube)[Terms](/t/terms)[Privacy](/t/privacy)[Policy & Safety](https://www.youtube.com/about/policies/)[How YouTube works](https://www.youtube.com/howyoutubeworks?utm_campaign=ytgen&utm_source=ythp&utm_medium=LeftNav&utm_content=txt&u=https://www.youtube.com/howyoutubeworks?utm_source=ythp&utm_medium=LeftNav&utm_campaign=ytgen)[Test new features](/new)[NFL Sunday Ticket](https://tv.youtube.com/learn/nflsundayticket)
&copy; 2026 Google LLC</content>
</result>
---


### Turn 42 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [VIDEO | jasonlylesmusic](https://www.jasonlylesmusic.com/video)
2. [MUSIC | jasonlylesmusic](https://www.jasonlylesmusic.com/music)
3. [Music | United States | Jasonlylesmusic.com](https://www.jasonlylesmusic.com/)
4. [EPK | jasonlylesmusic](https://www.jasonlylesmusic.com/about)
5. [BAND EPK | jasonlylesmusic](https://www.jasonlylesmusic.com/band)

Synthesis:
I couldn’t verify a Spotify or YouTube link for a song titled “The Light” from these results. The available results are Jason Lyles music pages, including releases and videos, but none identify “The Light.” [1][2][3]

Highlights:
<result id="1">
<title>VIDEO | jasonlylesmusic</title>
<url>https://www.jasonlylesmusic.com/video</url>
<content>VIDEO | jasonlylesmusic

## MAILING LIST

Stay up to date on releases, videos, and more!

Thanks for submitting!

### Lyric Videos</content>
</result>

<result id="2">
<title>MUSIC | jasonlylesmusic</title>
<url>https://www.jasonlylesmusic.com/music</url>
<content>MUSIC | jasonlylesmusic

## MAILING LIST

Stay up to date on releases, videos, and more!

##### WUTC SCENIC ROOTS 11/11/20</content>
</result>

<result id="3">
<title>Music | United States | Jasonlylesmusic.com</title>
<url>https://www.jasonlylesmusic.com/</url>
<content>Music | United States | Jasonlylesmusic.com

## MAILING LIST

Stay up to date on releases, videos, and more!

Thanks for submitting!

### News

The new album drops November 19th!

🚨 PRESAVE NOW🚨

She's a Drag is out now! 

S uspensions of Disbelief Album Release Micro Tour announcing soon!

She's a Drag is coming Sept. 17! PRESAVE THE SONG and join us for 

the Release Party at Yellow Racket Records on Sept. 17 at 6:30.

You can now PREORDER THE NEW ALBUM ON VINYL exclusively 

through Yellow Racket Records. Dropping 11-15!

New single "On Fire' is OUT NOW!​​​​​​​​​​​​​​​​​

​​ Upcoming Shows:​​

07/09 - FEED Co.

 Chattanooga, TN 6:30pm

07/10 - Puckett's^

 Chattanooga, TN 7:30pm

07/11 - Hard Rock Cafe^

 Pigeon Forge, TN 8pm

07/12 - Wanderlinger^

 Chattanooga, TN 2-4pm

07/17 - Dalton Brewing Co.

 Dalton, GA 7pm

07/31 - Ugly Dog Pub

 Cashiers, NC 7pm

08/01 - Whiteside Brewing

 Cashiers, NC 6pm 

*FULL BAND SHOW

^DUO SHOW

##### Watch the latest music video:</content>
</result>

<result id="4">
<title>EPK | jasonlylesmusic</title>
<url>https://www.jasonlylesmusic.com/about</url>
<content>EPK | jasonlylesmusic

## MAILING LIST

Stay up to date on releases, videos, and more!

## EPK
...
Chattanooga, TN
...
echo, or the ... alternative rock spliced with 80’s jangle-pop, he has a unique ... graft musical histories together in a ... that doesn’t feel forced or disconnected. And he ... and around Chattanooga, Tennessee, developing a ... to operate within the band format while also working on material which grew from his own experiences and struggles.
...
Lyles' debut Shades of Grey found him straddling the line between loosely woven roots rock and alternative rock arrangements with an uncommon ease. His follow up EP, Ethereal, was a further blending and blurring of borders and sounds. Subsequently joining together with bassist Jeff Caldwell and drummer Jeff Bridges, they released Jason Lyles and the Sonic Avatars, bringing a more muscular rock sound to his work – recalling the emphatic and inescapably memorable roar of bands like Cheap Trick and Badfinger. After its release, Lyles settled back into an acoustic atmosphere, sharing The Undersea Acoustic Spree in early 2019 and bringing its collection of guitar, cello, and mandolin to venues across the Southeast.

It wasn’t long after The Undersea Acoustic Spree release that Lyles began to look at ways of digging deeper into the hazy landscapes of his past work ... in those experiences but free of any redundant methods. His pop, rock, and folk instincts saw an opportunity to redefine themselves, developing a catchy thump and twang on which to hang his wistful lamentations on ... , joy, and our desperate search for both. The resulting batch of ... came to be called Chameleana, a title indicative ... the songs’ ability to traverse genres and adapt themselves to any given situation.
...
early cow- ... True Believers and
...
Contact askjasonl@gmail.com for booking.</content>
</result>

<result id="5">
<title>BAND EPK | jasonlylesmusic</title>
<url>https://www.jasonlylesmusic.com/band</url>
<content>BAND EPK | jasonlylesmusic

## MAILING LIST

Stay up to date on releases, videos, and more!

Thanks for submitting!

###### // Origin: Chattanooga, TN // Genres: Indie rock, Indie pop, Powerpop, Folk rock/Americana 

#### "A guitarist and talented songwriter of Americana folk and pop music, Lyles is as comfortable as a solo artist as he is performing with an ensemble. Resting comfortably somewhere between the wiry pop classicism of The Cars and the twangy rock thump of Jason Isbell, the positive music of Jason Lyles rambles around its influences, creating a bridge between the aesthetics of pop, folk and rock." - Carla Pritchard, The Pulse Magazine

Jason Lyles and the Legitimizers are Chattanooga's positive energy go-to. Their unique style is an indie pop rock fusion of powerpop, Americana, and alternative featuring Jason's songwriting brought to life with guitar, violin, bass, drums, and vocal layers. They have performed at Chattanooga's Nightfall concert series, Songbirds, Barrelhouse Ballroom, HiFi Clyde's as well as various venues in Tennessee, North Carolina, and Kentucky. The band has shared the stage with such acts as Yam Haus, Dawson Hollow, Oweda, Sarah and the Safe Word, The Ruen Brothers, Sam Johnston, El Rocko, and Call Me Spinster. Jason Lyles and the Legitimizers are available to perform duo, trio, as well as 5 to 6 piece band.

Jason Lyles and the Legitimizers are ready to provide a distinct musical experience at festivals, clubs, special events and other venues.

Upcoming Shows:

07/26 - Puckett's

 Chattanooga, TN 8pm

08/15 - Off the Rails Fest (Headliner)

 Dalton, GA 8:30pm

​ 08/22 - Puckett's

 Chattanooga, TN 8pm

​ 11/22 - Birrthday Bash/Album Release

 Wanderlinger Brewing

 Chattanooga, TN Details TBA</content>
</result>
---


### Turn 43 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.jasonlylesmusic.com/video"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find a YouTube video for the dubstep artist Hairitage playing Chattanooga tonight.","search_term":"\"Hairitage\" \"youtube.com/watch\" dubstep OR \"40 Cal\" OR \"The Movement\" Kannibalen"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find a YouTube video of The Silent Light metal scores.","search_term":"\"The Silent Light\" Formanski youtube Faust OR Metropolis score"}
- namespace: cursor
- toolName: WebSearch

### Turn 44 (Function)
[tool_response]
# Content from https://www.jasonlylesmusic.com/video

VIDEO | jasonlylesmusic

## MAILING LIST

Stay up to date on releases, videos, and more!

Thanks for submitting!

### Lyric Videos

### Turn 45 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [- YouTube](https://www.youtube.com/watch?v=tobP72U9UH8)
2. [BTSM Brings The Movie Experience II To 1st Bank Center - Party Guru Productions](https://www.party-guru.com/btsm-brings-the-movie-experience-ii-to-1st-bank-center/)
3. [1STBANKCENTER Archives - Party Guru Productions](https://www.party-guru.com/tag/1stbankcenter/)
4. [Hairitage @ The Crater - Lost Lands 2025 - Complete DJ Set Tracklist Analysis | set79](https://set79.com/tracklist/soundcloud.com/hairitage/hairitage-the-crater-lost-lands-2025)

Synthesis:
Yes. Hairitage has a YouTube track “40 Cal” with Rico Act, and a separate “The Movement” video is also listed. [1][2] Hairitage is associated with Kannibalen Records through Black Tiger Sex Machine, whose label includes artists such as Kai Wachi, Apashe, and Dabin. [3][4]

Highlights:
<result id="1">
<title>- YouTube</title>
<url>https://www.youtube.com/watch?v=tobP72U9UH8</url>
<content>- YouTube

- YouTube
[](https://www.youtube.com/)[](https://www.youtube.com/)
[About](https://www.youtube.com/about/)[Press](https://www.youtube.com/about/press/)[Copyright](https://www.youtube.com/about/copyright/)[Contact us](https://www.youtube.com/t/contact_us/)[Creators](https://www.youtube.com/creators/)[Advertise](https://www.youtube.com/ads/)[Developers](https://developers.google.com/youtube)[Terms](https://www.youtube.com/t/terms)[Privacy](https://www.youtube.com/t/privacy)[Policy & Safety](https://www.youtube.com/about/policies/)[How YouTube works](https://www.youtube.com/howyoutubeworks?utm_campaign=ytgen&utm_source=ythp&utm_medium=LeftNav&utm_content=txt&u=https://www.youtube.com/howyoutubeworks?utm_source=ythp&utm_medium=LeftNav&utm_campaign=ytgen)[Test new features](https://www.youtube.com/new)
&copy; 2026 Google LLC</content>
</result>

<result id="2">
<title>BTSM Brings The Movie Experience II To 1st Bank Center - Party Guru Productions</title>
<url>https://www.party-guru.com/btsm-brings-the-movie-experience-ii-to-1st-bank-center/</url>
<content>Canadian trio Black Tiger Sex Machine, better known as BTSM has been on the forefront of the dubstep electronic music scene for quite a while now. Additionally, BTSM own the label Kannibalen Record s, which has signed top artists such as Kai Wachi, Apashe, Dabin and more. 

One year ago, BTSM had their movie experience I show at Red Rocks Amphitheatre. Following after, on May 7th, 2022, BTSM brought “The Movie Experience Live Show Chapter II” to 1STBANK center in Broomfield, Colorado. Alongside Black Tiger Sex Machine was Hairitage b2b SWARM, Reaper, Jessica Audiffred, and Lucii.
...
Doors opened at 7pm, and attendees were ready to get food, drinks, and merchandise. Kicking off the night first was Hairitage b2b SWARM. The two brought major heat in their b2b playing dubstep and other genres that set the tone for the evening. By this time, the floor was starting to fill up.
...
Attendees were seen inching closer for the perfect view as Black Tiger Sex Machine started their unique intro. Starting off, BTSM played a small clip that led attendees to yelling in excitement. They played a mixture of dubstep, house, and other genres that got the crowd hyped. Major songs BTSM played from their newest album “ Once Upon A Time In Cyberworld“ were “ Cheatcode“ with Hairitage and Hyro The Hero, “ Deathstalker“ featuring Yookie, “ Slee pwalker“ with Ryan Perdz, and “ Utopia“ featuring YMIR. Also, Black Tiger Sex Machine played part of G Jones “ In Your Head ” single and other remixes of top electronic dance music artists.
...
Black Tiger Sex Machine, Hairitage b2b SWARM, Reaper, Jessica Audiffred, and Lucii brought their all with pounding basslines, heavy dubstep and other genres, creating the perfect night for everyone. Party Guru Productions can’t wait to see where each of these artists go next and hope to see them back in the bass capital soon. Follow BTSM‘s socials down below to keep updated with their music and tour.</content>
</result>

<result id="3">
<title>1STBANKCENTER Archives - Party Guru Productions</title>
<url>https://www.party-guru.com/tag/1stbankcenter/</url>
<content>Canadian trio Black Tiger Sex Machine, better known as BTSM has been on the forefront of the dubstep electronic music scene for quite a while now. Additionally, BTSM own the label Kannibalen Record s, which has signed top artists such as Kai Wachi, Apashe, Dabin and more. 

One year ago, BTSM had their movie experience I show at Red Rocks Amphitheatre. Following after, on May 7th, 2022, BTSM brought “The Movie Experience Live Show Chapter II” to 1STBANK center in Broomfield, Colorado. Alongside Black Tiger Sex Machine was Hairitage b2b SWARM, Reaper, Jessica Audiffred, and Lucii.
...
Doors opened at 7pm, and attendees were ready to get food, drinks, and merchandise. Kicking off the night first was Hairitage b2b SWARM. The two brought major heat in their b2b playing dubstep and other genres that set the tone for the evening. By this time, the floor was starting to fill up.
...
Attendees were seen inching closer for the perfect view as Black Tiger Sex Machine started their unique intro. Starting off, BTSM played a small clip that led attendees to yelling in excitement. They played a mixture of dubstep, house, and other genres that got the crowd hyped. Major songs BTSM played from their newest album “ Once Upon A Time In Cyberworld“ were “ Cheatcode“ with Hairitage and Hyro The Hero, “ Deathstalker“ featuring Yookie, “ Slee pwalker“ with Ryan Perdz, and “ Utopia“ featuring YMIR. Also, Black Tiger Sex Machine played part of G Jones “ In Your Head ” single and other remixes of top electronic dance music artists.
...
Black Tiger Sex Machine, Hairitage b2b SWARM, Reaper, Jessica Audiffred, and Lucii brought their all with pounding basslines, heavy dubstep and other genres, creating the perfect night for everyone. Party Guru Productions can’t wait to see where each of these artists go next and hope to see them back in the bass capital soon. Follow BTSM‘s socials down below to keep updated with their music and tour.</content>
</result>

<result id="4">
<title>Hairitage @ The Crater - Lost Lands 2025 - Complete DJ Set Tracklist Analysis | set79</title>
<url>https://set79.com/tracklist/soundcloud.com/hairitage/hairitage-the-crater-lost-lands-2025</url>
<content>| 4 | ♥ | Scary Monsters and Nice Sprites - Skrillex Copy track name to clipboard | ▶ 00:09:12 | + |
| --- | --- | --- | --- | --- |
| 5 | ♥ | 40 Cal - Hairitage & Rico act Copy track name to clipboard | ▶ 00:10:00 | + |
| 6 | ♥ | Brainwaves - Space Wizard & Hairitage Copy track name to clipboard | ▶ 00:11:24 | + |
| 7 | ♥ | Hypnosis - Excision & Hairitage Copy track name to clipboard | ▶ 00:12:24 | + |
| 8 |</content>
</result>
---


### Turn 46 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [The Silent Light](https://www.silentlightmusic.com/)
2. [The Silent Light | Spotify](https://open.spotify.com/artist/0wJmMqLKMzwC1hy9OxNC5M)
3. [The Silent Light Presents: Fritz Lang’s Metropolis — Lost in New Haven](https://www.lostinnewhaven.org/events/silentlightmetropolis)
4. [The Silent Light presents: Faust with live metal score — Lost in New Haven](https://www.lostinnewhaven.org/events/the-silent-light-presents-faust-with-live-metal-score)
5. [The Silent Light | Experimental Media and Performing Arts Center (EMPAC)](https://empac.rpi.edu/program/people/artists/silent-light)

Synthesis:
Yes. The Silent Light, founded by Michael Formanski, performs original live heavy-metal scores for silent films including Faust and Metropolis. [1][2] The results confirm live-score screenings of both films, including Metropolis in 2025 and Faust in 2025. [3][4] No YouTube video or official YouTube channel is identified in these results.

Highlights:
<result id="1">
<title>The Silent Light</title>
<url>https://www.silentlightmusic.com/</url>
<content>The Silent Light

## The Silent Light brings classic silent films to life with powerful live metal scores.

Founded in 2015 by Michael Formanski, The Silent Light is a musical endeavor that breathes new life into classic silent films through the power of live heavy metal. Formanski, composer and film director, crafts each score drawing from the dark and intense realms of black metal, doom metal, and original fantasy soundtracks with influences such as The Body, Sunn O))), Emperor, Summoning, and Nobuo Uematsu. Accompanying Formanski is Matt Hardy, the steadfast drummer who has been a key member for the past several years, along with a rotating ensemble of skilled musicians who contribute to the project's ever-evolving sound.

 The Silent Light’s performances transform silent films like Metropolis, Faust, and Nosferatu into contemporary masterpieces with their haunting and powerful metal scores. They continue to push the boundaries of what silent film scoring can be, inviting audiences to experience the classics in a way they never have before.

## FAUST - MEPHISTO DESCENDS</content>
</result>

<result id="2">
<title>The Silent Light | Spotify</title>
<url>https://open.spotify.com/artist/0wJmMqLKMzwC1hy9OxNC5M</url>
<content>The Silent Light | Spotify

Skip to main content

PremiumSupportDownload

Sign upLog in

Resize main navigation

# The Silent Light

73 monthly listeners

Follow

## Popular

1

6,263

4:14

2

You Can Hear the Cry of the Planet

3:36

3

4:44

4

3:29

5

Chasing the Black Caped Man

4:56

See more

Popular releasesAlbums

Journey Through the Ancient Forest

Latest Release • Album

Final Fantasy VII: Retro Synth Collection

2022 • Album

2024 • Album

## About

73 monthly listeners

The Silent Light is a live film scoring project that performs original heavy metal soundtracks to classic silent films. Founded in 2015 by composer and director Michael Formanski, the group reimagines iconic works like Metropolis, Faust, and A Page of Madness through immersive live performances that blend black metal, doom, and ambient soundscapes. The result is a visceral, cinematic experience that brings new intensity and emotional weight to century-old visuals.

🌌Voices of the Lifestream

By Terranosaurus

Artist

Artist

Artist

Artist

Nathan Allen Pinard

Artist

Angel Of Peace

Artist

Artist

Artist

Artist

Artist

---</content>
</result>

<result id="3">
<title>The Silent Light Presents: Fritz Lang’s Metropolis — Lost in New Haven</title>
<url>https://www.lostinnewhaven.org/events/silentlightmetropolis</url>
<content>The Silent Light Presents: Fritz Lang’s Metropolis — Lost in New Haven

# The Silent Light Presents: Fritz Lang’s Metropolis

- Saturday, September 20, 2025
- 5:00 PM 10:00 PM 

- Lost in New Haven 80 Hamilton Street New Haven CT 06511 United States(map)

 

Event:

Experience Fritz Lang's 1927 science fiction masterpiece Metropolis like never before, reimagined with a blistering live metal score by The Silent Light. This cinematic ritual of chaos and sound will be performed one night only live at Lost in New Haven on September 20th, 2025. Tickets include a pass to the museum as well as the screening.

Band Bio:

The Silent Light is a live film scoring project that performs original heavy metal soundtracks to classic silent films. Founded by composer and director Michael Formanski, the group reimagines iconic works like Metropolis, Faust, and A Page of Madness through immersive live performances that blend black metal, doom, and ambient soundscapes. The result is a visceral, cinematic experience that brings new intensity and emotional weight to century-old visuals.

Performances feature a powerful ensemble typically including guitar, drums, and synthesizers playing in sync with the film. Longtime musical collaborator Joe Dahlmeyer drives the group’s rhythm on drums, shaping the dynamic turns and channeling the ritual energy of each score. The Silent Light has built a growing following among fans of experimental film, underground metal, and dark fantasy, and their shows consistently draw passionate, attentive audiences. 

#### Location

80 Hamilton Street, New Haven, CT 06511

#### Contact

admin@lostinnewhaven.org (203) 507-2436</content>
</result>

<result id="4">
<title>The Silent Light presents: Faust with live metal score — Lost in New Haven</title>
<url>https://www.lostinnewhaven.org/events/the-silent-light-presents-faust-with-live-metal-score</url>
<content>The Silent Light presents: Faust with live metal score — Lost in New Haven

# The Silent Light presents: Faust with live metal score
...
> On September 12th, step into the dark world of F.W. Murnau’s Faust (1926), accompanied by a haunting live metal score performed by The Silent Light. Murnau’s legendary tale of temptation, damnation, and the supernatural is transformed into an overwhelming collision of silent cinema and crushing sound. One night only, starting at 6PM at Lost In New Haven.
...
The Historic Anchor Bar will be open with snacks and drinks available for purchase. If you have any questions before your visit, please contact us at 203-507-2436 or admin@lostinnewhaven.org.

 About The Silent Light Founded in 2015 by Michael Formanski, The Silent Light is a musical endeavor that breathes new life into classic silent films through the power of heavy metal. Formanski, composer and film director, crafts each score drawing from the dark and intense realms of black metal, doom metal, and original fantasy soundtracks with influences such as The Body, Sunn O))), Emperor, Summoning, and Nobuo Uematsu. The Silent Light’s performances transform silent films like Metropolis, Faust, and Nosferatu into contemporary masterpieces with their haunting and powerful metal scores. They continue to push the boundaries of what silent film scoring can be, inviting audiences to experience the classics in a way they never have before. 

 Michael Formanski Michael Formanski is a Los Angeles based composer, filmmaker, and multidisciplinary artist whose work spans music, cinema, visual art, and live performance. He holds an MFA in Film Directing from CalArts and has a background in architecture and visual arts. His work explores the relationship between sound and image, often drawing from experimental film, metal, and unconventional approaches to cinematic storytelling.
...
the film follows</content>
</result>

<result id="5">
<title>The Silent Light | Experimental Media and Performing Arts Center (EMPAC)</title>
<url>https://empac.rpi.edu/program/people/artists/silent-light</url>
<content>The Silent Light | Experimental Media and Performing Arts Center (EMPAC)

# The Silent Light 

The Silent Light is a musical endeavor founded by Michael Formanski in 2015 that breathes new life into classic silent films through the power of live heavy metal. Composer and film director Formanski crafts each score, drawing from the dark and intense realms of black metal, doom metal, and original fantasy soundtracks with influences such as The Body, Sunn O))), Emperor, Summoning, and Nobuo Uematsu. Accompanying Formanski is Matt Hardy, the steadfast drummer who has been a key member for the past several years, along with a rotating ensemble of skilled musicians who contribute to the project's ever-evolving sound.

## Events and Residencies

 Saturday / September 5, 2026 at 7:00 pm 

Image

 

 Screening 

 A Page of Madness 

The Silent Light 

 September 2–5, 2026 

 

 Festival 

 50 8th Street in Troy, NY 12180 TICKETS TICKETS | 518.276.3921 (1-518-276-3921) DIRECTIONS | HOURS</content>
</result>
---


### Turn 47 (Assistant)
Tonight, Friday, October 9, these are the live shows listed in Chattanooga. Two of them are in the same building on McCallie Avenue, in different rooms.

**The Family — 6:00 PM (doors 5:00 PM)**  
’70s folk-rock and Muscle Shoals soul. Dylan LeBlanc, James LeBlanc, Angela Hacker, and Bay Simpson.  
[The Woodshop Listening Room, 5500 Saint Elmo Ave](https://www.google.com/maps/search/?api=1&query=5500+Saint+Elmo+Ave+Chattanooga+TN+37409) · [show page](https://thewoodshoplisteningroom.com/)  
[Spotify: The Family](https://open.spotify.com/artist/2Tt3YBem4k37Cy2LS6HOfr) · [YouTube: Dylan LeBlanc, “Coyote” (FAME Studios; his solo work, same circle)](https://www.youtube.com/watch?v=10Dh9ozywV8)

**Nik Parr & the Selfless Lovers — 7:00 PM (doors 6:00 PM)**  
Piano-driven Texas roots rock, soul, and boogie.  
[Songbirds, 206 W Main St](https://www.google.com/maps/search/?api=1&query=206+W+Main+St+Chattanooga+TN+37408) · [show page](https://venue.songbirds.org/event/nikparr/)  
[Spotify](https://open.spotify.com/artist/2Y5eQJAOfddFJoxRXzMrnc) · [YouTube: live at Asheville Music Hall](https://www.youtube.com/watch?v=aiomqL4K4W4)

**Jason Lyles Duo — 7:30–9:00 PM, free**  
Local indie rock and Americana.  
[Puckett’s, 2 W Aquarium Way](https://www.google.com/maps/search/?api=1&query=2+W+Aquarium+Way+Chattanooga+TN+37402) · [listing](https://www.bridge.live/event/4eecd796-ea54-495f-b945-13b092ba9b33)  
[His music page](https://www.jasonlylesmusic.com/music) · [Spotify search](https://open.spotify.com/search/Jason%20Lyles)

**The Silent Light — 7:30 PM Faust, 9:30 PM A Page of Madness**  
Live black metal and doom scores to silent films.  
[Barking Legs Theater, 1307 Dodds Ave](https://www.google.com/maps/search/?api=1&query=1307+Dodds+Ave+Chattanooga+TN+37404) · [show page](https://www.barkinglegs.org/ourevents/silent-light-presents-live-metal-scoring-to-silent-films)  
[Spotify](https://open.spotify.com/artist/0wJmMqLKMzwC1hy9OxNC5M)

**The Doobie Brothers — 8:00 PM**  
Classic harmony rock. Walk This Road Tour, main hall.  
[Soldiers and Sailors Memorial Auditorium, 399 McCallie Ave](https://www.google.com/maps/search/?api=1&query=399+McCallie+Ave+Chattanooga+TN+37402) · [tickets](https://www.livenation.com/event/G5viZ_61K656t/the-doobie-brothers-walk-this-road-tour)  
[Spotify](https://open.spotify.com/artist/39T6qqI0jDtSWWioX8eGJz) · [YouTube: “Listen to the Music”](https://www.youtube.com/watch?v=nbVE-1rHyVY)

**Celtic Thunder — 8:00 PM (doors 7:00 PM)**  
Irish vocal group with a full band, theatrical staging. Upstairs Walker Theatre, same building as the Doobies.  
[Walker Theatre, 399 McCallie Ave](https://www.google.com/maps/search/?api=1&query=Walker+Theatre+399+McCallie+Ave+Chattanooga+TN) · [tickets](https://www.livenation.com/event/G5viZ_k11vEMB/an-evening-with-celtic-thunder-2026-celebrate-your-favorite-songs)  
[YouTube: “Ireland’s Call”](https://www.youtube.com/watch?v=zh3CVFbAIcM) · [Spotify search](https://open.spotify.com/search/Celtic%20Thunder)

**Hairitage — tonight, start time not posted**  
Dubstep and bass. Songkick lists this at Creature Comforts; the brewery page itself did not show the set when I checked, so confirm before you go.  
[Creature Comforts Beer Garden, Foundry Plaza](https://www.google.com/maps/search/?api=1&query=Creature+Comforts+Beer+Garden+Foundry+Plaza+Chattanooga+TN+37408) · [Songkick](https://www.songkick.com/artists/9275689-hairitage)  
[Spotify](https://open.spotify.com/artist/6Cqy862jSCV7qdNrCDqvNK)

The Parlour at The Signal also has **Babylon Rave** at 9:00 PM (Chattanooga Pride dance night, 18+), which is a DJ party rather than a billed band.

### Turn 48 (Human)
<timestamp>Friday, Oct 9, 2026, 3:45 PM (UTC-4)</timestamp>
<user_query>
show only live music at bar resturants
</user_query>

### Turn 49 (Assistant)
I’ll narrow this to tonight’s shows at bars and restaurants, and drop the theaters and concert halls.
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find Friday night live music specifically at Chattanooga bars and restaurants, not theaters.","search_term":"Chattanooga bar restaurant live music Friday October 9 2026 Puckett's Woodshop"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Check local venue calendars for tonight's restaurant and bar gigs.","search_term":"Chattanooga tonight live music tavern brewery restaurant October 9 2026"}
- namespace: cursor
- toolName: WebSearch

### Turn 50 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Chattanooga Music Calendar — Puckett's Restaurant](https://www.puckettsrestaurant.com/chattanooga/music)
2. [Jason Lyles Duo | Fri, Oct 9, 2026 | Chattanooga, Tennessee](https://www.bridge.live/event/4eecd796-ea54-495f-b945-13b092ba9b33)
3. [The Woodshop Listening Room](https://thewoodshoplisteningroom.com/)
4. [TheFamily10.9.26](https://kickassconcerts.ticketspice.com/thefamily10926)
5. [The Silent Light presents Live Metal Scoring to Silent Films · ChattTonight](https://chatttonight.com/show/0d2bb1e3-7bee-48f9-aa47-40fb91f0558a)

Synthesis:
On Friday, October 9, 2026, Puckett’s Restaurant in downtown Chattanooga hosts Jason Lyles Duo from 7:30–9:00 PM at 2 West Aquarium Way; no cover, tips appreciated. [1][2] The Woodshop Listening Room in St. Elmo hosts The Family, with doors at 5 PM and music at 6 PM at 5500 St. Elmo Ave. [3][4] Other Friday options include Nik Parr and The Selfless Lovers at Songbirds at 7 PM, and The Silent Light’s live metal scoring at Barking Legs Theater, 7:30–10:30 PM. [5][6]

Highlights:
<result id="1">
<title>Chattanooga Music Calendar — Puckett's Restaurant</title>
<url>https://www.puckettsrestaurant.com/chattanooga/music</url>
<content>Chattanooga Music Calendar — Puckett's Restaurant
...
Oct 9

# Jason Lyles Duo

- Friday, October 9, 2026
- 7:30 PM 9:00 PM 
- 2 West Aquarium Way Chattanooga, TN, 37402 United States(map)
- Google Calendar ICS

 

# Jason Lyles Duo- 10.9.26

Jason Lyles is a Chattanooga, TN singer-songwriter who delivers an upbeat, caffeine-charged blend of powerpop, alternative, Americana and roots rock styles. His shows feature strong vocals and rhythmic acoustic guitar, crafty songwriting, and a knack for breaking out your favorite 80s pop or 90s alt rock cover. 

Jason has always been interested in what lies between genres – in that gray area where sounds tangle together and kick free of any sense of restriction or confinement. Whether it’s the sharp twang of an acoustic guitar blended with the emphatic thrust of some euphoric power-pop echo, or the tumbling movements of mid-90’s alternative rock spliced with 80’s jangle-pop, he has a unique ability to graft musical histories together in a way that doesn’t feel forced or disconnected.

His latest album Chameleana is a record of blurred edges and compounded influences, of memories doused in twilight and the slight shiver of a cool evening breeze. Pop theatrics exist comfortably alongside more subdued folk wanderings and burly rock movements. 

jasonlylesmusic.com

Show at 7:30 pm, no cover, tips for the artist appreciated, BOOK ONLINE or call 423-708-8505 for show and dinner reservations.

We don’t want y’all to miss out on the music, so when booking your online reservation for a show, please be sure to select the correct date for the show you are wanting to attend. The default setting is to automatically select today’s date. Thanks for spending your evening with us!</content>
</result>

<result id="2">
<title>Jason Lyles Duo | Fri, Oct 9, 2026 | Chattanooga, Tennessee</title>
<url>https://www.bridge.live/event/4eecd796-ea54-495f-b945-13b092ba9b33</url>
<content>Jason Lyles Duo | Fri, Oct 9, 2026 | Chattanooga, Tennessee

Tonight · Fri, Oct 9 · 7:30 PM EDT

# 🌟 Jason Lyles Duo

Live @ Puckett’s Chattanooga · Main Stage

Puckett's Restaurant - Downtown Chattanooga, West Aquarium Way, Chattanooga, TN, USA

## Lineup

Jason Lyles Duo

Duo · Americana, Rock

Tonight

Free entry

Fri, Oct 9, 2026 · 7:30 PM – 9:00 PM EDT

### Puckett’s Chattanooga

Puckett's Restaurant - Downtown Chattanooga, West Aquarium Way, Chattanooga, TN, USA

Puckett’s has built a name on hosting live, local music and serving Southern staples in a laid-back and down-home atmosphere.</content>
</result>

<result id="3">
<title>The Woodshop Listening Room</title>
<url>https://thewoodshoplisteningroom.com/</url>
<content>IDAY 8PM

 Forever Bluegrass Fridays Every Friday night in St. Elmo, the Woodshop Listening Room comes alive with Forever Bluegrass, a Chattanooga tradition curated by Cindy Pinion and the Pinion family. Rooted in the legacy of Boxcar Pinion’s festival and carried forward with heart, Forever Bluegrass gathers some of the region’s finest pickers and singers for a night of driving banjo, soulful fiddle, and harmony-rich storytelling. Different bands each week. Seating is limited, and these nights fill fast — so don’t wait. We are a full time music venue and there can be occasional shows early on Fridays from 6pm - 8pm - separate tickets apply. Consult the calendar below.
...
# FRIDAY OCTOBER 9TH, 2026

 

The Family brings together four acclaimed musicians from the legendary Muscle Shoals music scene—internationally celebrated singer-songwriter Dylan LeBlanc, hit songwriter James LeBlanc, Nashville Star winner Angela Hacker, and acclaimed songwriter and The Voice artist Bay Simpson. Bound by both blood and music, the family formed the band during the pandemic, finding healing, redemption, and renewed connection through songwriting after years of successful solo careers. Recorded at the iconic FAME Studios, their music blends the rich harmony and warmth of '70s folk-rock with the soul and authenticity that have made Muscle Shoals famous, creating a powerful sound rooted in family, second chances, and timeless American songwriting.

A night not to be missed at the best sounding little music venue in Chattanooga!

WHERE: 5500 SAINT ELMO AVE, Chattanooga, TN 37409

WHEN: FRIDAY October 9th, 2026

WHAT TIME: Doors 5PM. Show 6PM

Come early for Dinner & Drink Specials at The Woodshop Listening Room</content>
</result>

<result id="4">
<title>TheFamily10.9.26</title>
<url>https://kickassconcerts.ticketspice.com/thefamily10926</url>
<content>the legendary Muscle ... als music scene ... internationally celebrated singer ... songwriter Dylan Le ... and The Voice artist ... both blood and ... formed the band during ... pandemic, finding healing, redemption, and renewed connection through ... after years of successful solo careers. Recorded at the iconic FAME Studios, their music blends the rich harmony and warmth of '70s folk-rock with the soul and authenticity that have made Muscle Shoals famous, creating
...
A night not to be missed at the best sounding little music venue in Chattanooga!

WHERE: 5500 SAINT ELMO AVE, Chattanooga, TN 37409

WHEN: FRIDAY October 9th, 2026

WHAT TIME: Doors 5PM. Show 6PM

Come early for Dinner & Drink Specials at The Woodshop Listening Room
...
Serve Seating ... Reserve your seat for an intimate concert ... 18 ... by an Adult ... 0 + $ ... 73 fee) ... 1 2 3 4
...
| Reserved Seating AT BAR (Sold Out) Reserve your seat for an intimate concert experience AT THE BAR. MUST BE 21+. This tickets admits 1 person to the event. Party must arrive no later than show time or seats will be forfeit No Refunds / Rain or Shine ID Required All Ages Under 18 Must be accompanied by an Adult 21+ must provide Valid ID upon entry to order at the Bar | $31.81($28.00 + $3.81 fee) Sold Out |
...
2.68 ... 58.00 ... .68 ... Sold Out |
| Reserved Cocktail Table (Seats 4) - Includes 4 Tickets (Sold Out) Reserved hightop table with ... stools seats 4 ... just behind cafe Tables. Includes admission for 4 guests and reserved seating at one cafe table near ... stage. Do not purchase additional general admission tickets for these 4 seats. No Refunds. Rain or Shine. Includes ticket for 4 people ... bring Valid ID Under 18 Must be accompanied by an Adult You or a member of your party MUST BE PRESENT AT SHOWTIME OR SEATS WILL BE FORFEIT | $103.84($98.00 + $5.84 fee) Sold Out |</content>
</result>

<result id="5">
<title>The Silent Light presents Live Metal Scoring to Silent Films · ChattTonight</title>
<url>https://chatttonight.com/show/0d2bb1e3-7bee-48f9-aa47-40fb91f0558a</url>
<content>The Silent Light presents Live Metal Scoring to Silent Films · ChattTonight

# The Silent Light presents Live Metal Scoring to Silent Films

Friday, October 9, 2026 · 7:30 PM – 10:30 PM

at Barking Legs Theater · 1307 Dodds Ave, Chattanooga, TN 37404

$16.80 – $27.30 Live music

Full show details are on the ticket site — grab tickets below for the latest info.

Lineup details haven't been posted yet.</content>
</result>
---

Title: Chattanooga Music Calendar — Puckett's Restaurant
URL: https://www.puckettsrestaurant.com/chattanooga/music
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\ecc35897-33ad-4773-9544-7bf0ff56f5ab.txt
Size: 75.6 KB, 1149 lines
Use shell / grep / read_file on this path to inspect the page; no follow-up fetch is needed.
---

Title: The Woodshop Listening Room
URL: https://thewoodshoplisteningroom.com/
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\c41c2d06-8f41-40a9-b2d8-efd8cffc4448.txt
Size: 26.4 KB, 411 lines
Use shell / grep / read_file on this path to inspect the page; no follow-up fetch is needed.
---


### Turn 51 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Check out what's happening — WanderLinger Brewing Company](https://www.wanderlinger.com/events-1)
2. [Jason Lyles Duo | Fri, Oct 9, 2026 | Chattanooga, Tennessee](https://www.bridge.live/event/4eecd796-ea54-495f-b945-13b092ba9b33)
3. [Texas Roots Rockers Nik Parr & The Selfless Lovers Headline Songbirds This Friday - The Pulse » Chattanooga's Arts & Entertainment Voice](https://www.chattanoogapulse.com/arts_entertainment/music-news/roots-rockers-nik-parr-the-selfless-lovers-headline-songbird/)
4. [TheFamily10.9.26](https://kickassconcerts.ticketspice.com/thefamily10926)
5. [Nik Parr and The Selfless Lovers](https://nightout.com/events/v/nik-parr-and-the-selfless-lovers-songbirds-chattanooga-2026-10-09/tickets)

Synthesis:
Tonight, Oct. 9, Wanderlinger Brewing Company has live music from 9 PM–midnight: Dawn Loves Nash & Jess Goggans play Janis Joplin and Jimi Hendrix covers. It’s a downtown restaurant, bar, and brewery at 55 Station St. [1] For a restaurant with live music, Puckett’s has Jason Lyles Duo at 7:30 PM. [2] Songbirds hosts Nik Parr & The Selfless Lovers at 7 PM, though the venue listing is dated September 9. [3]

Highlights:
<result id="1">
<title>Check out what's happening — WanderLinger Brewing Company</title>
<url>https://www.wanderlinger.com/events-1</url>
<content>Events at Wanderlinger

 Dawn loves Nash & Jess Goggans 9PM-12AM A Night of Janis Joplin & Jimi Covers Join us for an unforgettable evening of live music featuring Dawn Loves Nash & Jess Goggans, performing an exciting collection of songs celebrating two legendary artists: Janis Joplin and Jimi Hendrix. Experience the soulful vocals, electrifying guitar, and unmistakable energy of two icons who helped define a generation of rock and blues. October 9th Live music from 9 PM–12 AM Come enjoy an evening filled with classic songs, incredible musicianship, and the timeless sounds of Janis Joplin and Jimi Hendrix & more! 

 SWAYYVO & FRIENDS Join us October 10th for an evening of sexy, smooth, funky
...
55 Station Street, Chattanooga TN 37408

(inside the Chattanooga Choo Choo)

Wanderlinger Brewing Company

55 Station Street,

Chattanooga, TN, 37408,

United States

423-269-7979 events@wanderlinger.com

Hours Mon 4pm - 10pm Tue 4pm - 10pm Wed 3pm-11pm Thu 3pm-11pm Fri 12pm-12am Sat 12pm-12am Sun 12pm-10pm

### LOCATION

DOWNTOWN CHATTANOOGA RESTAURANT, BAR & BREWERY

55 STATION STREET, CHATTANOOGA TN 37408

 INSIDE CHATTANOOGA CHOO CHOO

423-269-7979

### HOURS

Mon: 4pm-10pm Tue: 4pm-10pm Wed:3pm-11pm Thu: 3pm-11pm Fri: 12pm-12:00am Sat: 12pm-12:00am Sun: 12pm-10pm</content>
</result>

<result id="2">
<title>Jason Lyles Duo | Fri, Oct 9, 2026 | Chattanooga, Tennessee</title>
<url>https://www.bridge.live/event/4eecd796-ea54-495f-b945-13b092ba9b33</url>
<content>Jason Lyles Duo | Fri, Oct 9, 2026 | Chattanooga, Tennessee

Tonight · Fri, Oct 9 · 7:30 PM EDT

# 🌟 Jason Lyles Duo

Live @ Puckett’s Chattanooga · Main Stage

Puckett's Restaurant - Downtown Chattanooga, West Aquarium Way, Chattanooga, TN, USA

## Lineup

Jason Lyles Duo

Duo · Americana, Rock

Tonight

Free entry

Fri, Oct 9, 2026 · 7:30 PM – 9:00 PM EDT

### Puckett’s Chattanooga

Puckett's Restaurant - Downtown Chattanooga, West Aquarium Way, Chattanooga, TN, USA

Puckett’s has built a name on hosting live, local music and serving Southern staples in a laid-back and down-home atmosphere.</content>
</result>

<result id="3">
<title>Texas Roots Rockers Nik Parr & The Selfless Lovers Headline Songbirds This Friday - The Pulse » Chattanooga's Arts & Entertainment Voice</title>
<url>https://www.chattanoogapulse.com/arts_entertainment/music-news/roots-rockers-nik-parr-the-selfless-lovers-headline-songbird/</url>
<content># Texas Roots Rockers Nik Parr & The Selfless Lovers Headline Songbirds This Friday - The Pulse » Chattanooga's Arts & Entertainment Voice

Author: Victoria Sauer
Published: 2026-10-06T10:38:09Z
Source: chattanoogapulse.com
Language: en

## Story

Texas Roots Rockers Nik Parr & The Selfless Lovers Headline Songbirds This Friday - The Pulse » Chattanooga's Arts & Entertainment Voice

# Texas Roots Rockers Nik Parr & The Selfless Lovers Headline Songbirds This Friday

by Victoria Sauer 

October 6, 2026

5:40 AM

Nik Parr & The Selfless Lovers are a high-energy, piano-driven roots rock band hailing from Austin, Texas.

Imagine the raw passion of Bruce Springsteen colliding with the electrifying showmanship of Jerry Lee Lewis—New Orleans late-night revelry infused with Southern soul and a Texas Gulf Coast groove.

And if that’s not enough, Nik Parr takes it to the next level, playing saxophone and piano at the same time—you’ve got to see it to believe it.

Known for their dynamic live performances, Nik Parr & The Selfless Lovers have shared the stage with some of the biggest names in roots music, including Marc Broussard, Rebirth Brass Band, Big Bad Voodoo Daddy, Black Joe Lewis, The Soul Rebels, Dumpstaphunk, The Heavy Heavy, Shinyribs, The Damn Quails, Eddie 9 Volt, Two Tons of Steel.

With a relentless touring schedule of over 150 shows per year across the country, the band continues to build a dedicated following.

Nik’s upcoming EP, American Lover Boy, produced by Low Cut Connie, is set for release in Spring 2026. Stay tuned—big things are coming.

For more, find Nik Parr & The Selfless Lovers on Spotify or visit www.nikparr.com. 

Nik Parr & The Selfless Lovers

- Friday, September 9
- Songbirds, 206 W Main Street, Chattanooga
- Doors at 6:00 PM, Show at 7:00 PM
- Tickets: https://eventim.us/nikparr26

October 6, 2026</content>
</result>

<result id="4">
<title>TheFamily10.9.26</title>
<url>https://kickassconcerts.ticketspice.com/thefamily10926</url>
<content>TheFamily10.9.26

The Family brings together four acclaimed musicians from the legendary Muscle Shoals music scene—internationally celebrated singer-songwriter Dylan LeBlanc, hit songwriter James LeBlanc, Nashville Star winner Angela Hacker, and acclaimed songwriter and The Voice artist Bay Simpson. Bound by both blood and music, the family formed the band during the pandemic, finding healing, redemption, and renewed connection through songwriting after years of successful solo careers. Recorded at the iconic FAME Studios, their music blends the rich harmony and warmth of '70s folk-rock with the soul and authenticity that have made Muscle Shoals famous, creating a powerful sound rooted in family, second chances, and timeless American songwriting.

A night not to be missed at the best sounding little music venue in Chattanooga!

WHERE: 5500 SAINT ELMO AVE, Chattanooga, TN 37409

WHEN: FRIDAY October 9th, 2026

WHAT TIME: Doors 5PM. Show 6PM

Come early for Dinner & Drink Specials at The Woodshop Listening Room
...
| FRONT ROW Reserved Cafe Table (Seats 2) - Includes 2 Tickets (Sold Out) Reserved Table that Seats 2 near stage. Includes admission for 2 guests and reserved seating at one cafe table ... stage. Do not purchase additional general admission tickets for these 2 seats. No Refunds. Rain or Shine. Includes ticket for 2 people. Must bring Valid ID Under 18 Must be accompanied by an Adult You or a member of your party MUST BE PRESENT AT SHOWTIME OR SEATS WILL BE FORFEIT ADA accessible please make request in notes | $62.68($58.00 + $4.68 fee) Sold Out |
| Reserved Cocktail Table (Seats 4) - Includes 4 ... (Sold Out) Reserved hightop table with bar stools seats 4. ... Tables. Includes ... for 4 ... stage. Do not ... 4 seats. No Refunds. Rain or Shine. Includes ticket for 4 ... 8 Must be accompanied by an Adult You or a member ... your party MUST BE PRESENT AT SHOWTIME OR SEATS WILL BE FORFEIT | $103.84($98.00 + $5.84 ... ) Sold Out |</content>
</result>

<result id="5">
<title>Nik Parr and The Selfless Lovers</title>
<url>https://nightout.com/events/v/nik-parr-and-the-selfless-lovers-songbirds-chattanooga-2026-10-09/tickets</url>
<content># Nik Parr and The Selfless Lovers

Friday, October 9, 2026
...
07:00 PM
...
Nik Parr and The Selfless Lovers are bringing their blend of R&B and high-energy rock and roll to Songbirds. Nik Parr is known for his dynamic piano work and soulful vocals, backed by The Selfless Lovers' tight rhythm section and brass. This show promises a lively evening focused on their unique take on vintage sounds, often drawing comparisons to artists who blend classic rock with soul and blues. Catch Nik Parr and The Selfless Lovers on Friday, October 9, 2026, at Songbirds in Chattanooga. This intimate venue is well-suited for a band that thrives on close audience connection, offering a chance to experience their full sound up close. It's a good fit for anyone looking for a night out with strong musicianship and a danceable groove.

## Event Details
...
Friday, October 9, 2026

07:00 PM
...
Songbirds, Chattanooga, TN
...
Event overview: Lineup: Nik Parr, The Selfless Lovers; Venue: Songbirds; City: Chattanooga, TN. When and where: Date: Friday, October 9, 2026; Start time: 07:00 PM local, CT (Central Time); Address: Chattanooga, TN. Ticket and seating guide: Cheapest seats right now: General Admission at $43.75 all-in per ticket; Listings on sale: 2 verified listings.
...
Chattanooga, TN

### When and where
...
Friday, October 9, 2026
...
07:00 PM local, CT (Central Time)
...
Chattanooga, TN
...
General Admission at $43.75 all-in per ticket
...
[Songbirds
...
### When is Nik Parr and The Selfless Lovers playing in Chattanooga, TN?
...
### Where is Songbirds located in Chattanooga, TN?
...
### What else ... happening in Chattanooga, TN around Friday, October 9, 2026</content>
</result>
---


### Turn 52 (Assistant)
[tool_request: Read]
- path: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\c41c2d06-8f41-40a9-b2d8-efd8cffc4448.txt
- limit: 120
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find Spotify or YouTube for the Wanderlinger cover show and confirm the venue is a restaurant-bar.","search_term":"Dawn Loves Nash Jess Goggans Spotify YouTube Janis Joplin Wanderlinger"}
- namespace: cursor
- toolName: WebSearch

### Turn 53 (Function)
[tool_response]
The Woodshop Listening Room

# SHOWS 

 

 

## The Best-Sounding little music venue in east tennessee
    10|
“A large time in a small space!”

## CONCERTS - CRAFT COCKTAILS - BBQ - BREWS

5500 SAINT ELMO AVENUE - CHATTANOOGA, TN

We host a lot of music & entertainment. You can check out this page here for frequently asked questions about parking, tickets, our menu and more! FAQS Page Here

## Every Tuesday 6pm
    20|
 Jhett Black’s Tuesday Bluesday A live audience broadcast celebrating the best in Blues, Rock ‘N‘ Roll, and American Roots Music. Hosted by internationally touring and awarded bluesman Jhett Black accompanied by The Big River Blues band. Each week is unique and improvisational featuring new special guests from near and far. A truly dynamic concert experience. Tune in to WUTC 88.1 at 10pm EST Tuesdays to listen or stream at https://www.wutc.org/show/tuesday-bluesday 

## Every THURSDAY 8PM

 Soul night Settle into your Thursday night groove with Scenic City Soul Night, a weekly series at The Woodshop led by Chattanooga’s own Bryant “Bass Hitter” Russell and his band, Bass Hitter & The Prophets. Inspired by ’70s Motown, jazz, and smooth soul, this funky, rotating ensemble features guest vocalists each week and delivers a sensual, cozy soundtrack perfect for unwinding or date night. Expect elevated cocktails, soul food, and deep-pocket grooves in an intimate listening-room setting. Reserve A Table or Seat 

## EVERY FRIDAY 8PM

 Forever Bluegrass Fridays Every Friday night in St. Elmo, the Woodshop Listening Room comes alive with Forever Bluegrass, a Chattanooga tradition curated by Cindy Pinion and the Pinion family. Rooted in the legacy of Boxcar Pinion’s festival and carried forward with heart, Forever Bluegrass gathers some of the region’s finest pickers and singers for a night of driving banjo, soulful fiddle, and harmony-rich storytelling. Different bands each week. Seating is limited, and these nights fill fast — so don’t wait. We are a full time music venue and there can be occasional shows early on Fridays from 6pm - 8pm - separate tickets apply. Consult the calendar below. 
    30|
## The 3rd Wednesday of Every Month

 Every 3rd Wednesday Get in The Pocket with Chattanooga’s own Zowie Boyd. A full-band experience featuring rotating musicians, singers and poets. This is the groove of Chattanooga, built around collaboration, improvisation and connection, with every month bringing something new to the room. Reserve your table for dinner and a show, settle in with a cocktail, and experience it all inside the best-sounding little music venue in Chattanooga. The 3rd Wednesday of every month. Reserve your seat and get your tickets ahead of time. 

# FRIDAY OCTOBER 9TH, 2026

 

The Family brings together four acclaimed musicians from the legendary Muscle Shoals music scene—internationally celebrated singer-songwriter Dylan LeBlanc, hit songwriter James LeBlanc, Nashville Star winner Angela Hacker, and acclaimed songwriter and The Voice artist Bay Simpson. Bound by both blood and music, the family formed the band during the pandemic, finding healing, redemption, and renewed connection through songwriting after years of successful solo careers. Recorded at the iconic FAME Studios, their music blends the rich harmony and warmth of '70s folk-rock with the soul and authenticity that have made Muscle Shoals famous, creating a powerful sound rooted in family, second chances, and timeless American songwriting.
    40|
A night not to be missed at the best sounding little music venue in Chattanooga!

WHERE: 5500 SAINT ELMO AVE, Chattanooga, TN 37409

WHEN: FRIDAY October 9th, 2026

WHAT TIME: Doors 5PM. Show 6PM

Come early for Dinner & Drink Specials at The Woodshop Listening Room
    50|
# THURSDAY OCTOBER 15TH, 2026

 

Hailing from Wyoming’s Bighorn Mountains, The Two Tracks blend bluegrass, Americana, folk-rock, and jam-minded musicianship into an energetic sound built on four-part harmonies, thoughtful songwriting, and adventurous live arrangements. Led by husband-and-wife Dave and Julie Huebner, the band’s distinctive sound is driven by Dave’s cello, weaving classical chops with bold bluegrass riffs, rock melodies, and plenty of room to stretch out. Their new album, Seasons Unknown, was produced by Grammy-nominated Will Kimbrough and features everything from harmony-rich folk-rock to the driving bluegrass anthem “Building Walls.” The Two Tracks have toured across the U.S. and abroad, appearing at AmericanaFest, Kate Wolf Music Festival, and more, and sharing bills with The Brothers Comatose, John McEuen, Orville Peck, and The Marshall Tucker Band. For Chattanooga fans of bluegrass, Americana, and bands that know how to open things up live, The Two Tracks are one to catch.

A night not to be missed at the best sounding little music venue in Chattanooga!

WHERE: 5500 SAINT ELMO AVE, Chattanooga, TN 37409
    60|
WHEN: THURSDAY October 15th, 2026

WHAT TIME: Doors 5PM. Show 6PM

Come early for Dinner & Drink Specials at The Woodshop Listening Room

# Saturday october 17th, 2026

 
    70|
Featuring international entertainer Darryl Van Leer, The DVL Revue delivers a high-energy, Las Vegas-style live show packed with timeless hits and unforgettable entertainment. Known for dynamic performances the band specializes in crowd-pleasing tributes to Motown, soul, classic rock, and pop legends including The Temptations, Elton John, Ray Charles, Lionel Richie, The Doobie Brothers, and Little Richard. The DVL Revue brings powerhouse vocals, exceptional musicianship, and nonstop energy to every stage. Every DVL show sells out and we party down at The Woodshop with great musicians and performers. Come enjoy a great night of music, food, and cocktails.

A night not to be missed at the best sounding little music venue in Chattanooga!

WHERE: 5500 SAINT ELMO AVE, Chattanooga, TN 37409

WHEN: SATURDAY October 17th, 2026

WHAT TIME: Doors 5PM. Show 6PM
    80|
Come for the show and for dinner. BBQ with a reputation. Proper cocktails. Curated concert experience.

# Saturday October 24th, 2026

 

The Fox & The Flame is the musical project of Chattanooga singer-songwriter Caleb Lange. A nomad for most of his life, Caleb’s music has been shaped by the places he’s traveled, the people he’s met, and the stories gathered along the way. Blending folk, Americana, and cinematic textures, his songs explore love, loss, transformation, and the strange beauty of being human.

"Who I Was" is the new album from The Fox & The Flame, a delicious folk album with rock, world, and orchestral influences that owners of The Woodshop (Jhett Black & Callie Sioux) haven't stopped listening to. This will be a great show for fans of Eddie Vedder (solo record), and Glen Hansard.
    90|
Grab a ticket & a vinyl below.

A night not to be missed at the best sounding little music venue in Chattanooga!

WHERE: 5500 SAINT ELMO AVE, Chattanooga, TN 37409

WHEN: SATURDAY October 24th, 2026

WHAT TIME: Doors 5PM. Show 6PM
   100|
Come for the show and for dinner. BBQ with a reputation. Proper cocktails. Curated concert experience.

# FRIDAY OCTOBER 30TH, 2026

 

Delivering their own brand of Americana, the duo blends elements of classic country, bluegrass, folk, and a touch of soul, creating a stripped-down sound shaped by the music that has influenced their lives. Telling stories they’ve heard over time, stories they’ve lived through, and stories they’ve simply imagined, Magic Birds continues to put their heart and soul into the music they create.

For this special dinner performance, they’ll once again be joined by Jeremy Sharp on bass and Alex Keiss on electric guitar. They’ll perform songs from their first two albums while also offering a glimpse of what’s to come as they continue work on their highly anticipated third album.
   110|
Come hungry, settle in, and enjoy an evening of great food and live music with Magic Birds!

A night not to be missed at the best sounding little music venue in Chattanooga!

WHERE: 5500 SAINT ELMO AVE, Chattanooga, TN 37409

WHEN: FRIDAY October 30th, 2026

WHAT TIME: Doors 5PM. Show 6PM
   120|
... 291 lines not shown ...

### Turn 54 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Dawn Loves Nash | Spotify](https://open.spotify.com/artist/6vxg1QINGpjHtQ76lUh98f)
2. [Dawn Loves Nash – and Nash Loves Dawn elevating through music](https://dawnlovesnash.com/)
3. [HOME | Jess Goggans Band](https://www.jessgoggansband.com/)
4. [Janis Joplin | Spotify](https://open.spotify.com/artist/4NgfOZCL9Ml67xzM0xzIvC)

Synthesis:
Dawn Loves Nash is a Nashville husband-and-wife duo playing uplifting soul, island, and Americana music; their Spotify artist page lists 78 monthly listeners. [1][2] Jess Goggans is a Southern rock/soul singer described as a “love child of Janis Joplin and Joe Cocker.” [3] A YouTube result shows Jess Goggans Band performing Janis Joplin material. [4] No result identifies a connection between Dawn Loves Nash and Jess Goggans, or mentions “Wanderlinger.”

Highlights:
<result id="1">
<title>Dawn Loves Nash | Spotify</title>
<url>https://open.spotify.com/artist/6vxg1QINGpjHtQ76lUh98f</url>
<content>Dawn Loves Nash | Spotify

Skip to main content

PremiumSupportDownload

Sign upLog in

Resize main navigation

# Dawn Loves Nash

78 monthly listeners

Follow

## Popular

1

Now Now Now

2,423

3:04

2

Stay with Me

4,157

3:30

3

Right Where We Belong

1,596

2:40

4

Jesus and Johnny Cash

1,997

3:47

Popular releasesSingles and EPs

Now Now Now

2023 • Single

Right Where We Belong

2023 • Single

Jesus and Johnny Cash

2022 • Single

Stay with Me

2022 • Single

View all upcoming concerts (1)

### Duluth

- Aug22Dawn Loves Nash, Emily Kate BoydSat 8:00 PMRed Clay

## About

78 monthly listeners

What Not Magic

By Taylor Mirror 🪞

Leah Van King

Artist

Artist

Artist

Artist

Artist

Artist

Artist

Artist

Artist

Artist

---</content>
</result>

<result id="2">
<title>Dawn Loves Nash – and Nash Loves Dawn elevating through music</title>
<url>https://dawnlovesnash.com/</url>
<content>Loves Nash – and Nash Loves ... Skip to content
...
Dawn Loves Nash is a musical experience crafted for those who give love and need love in equal measure. With a sound as uplifting as a warm embrace, they fuse happy soul, island vibes, and heart-centered Americana to create more than music…they create a container for healing. It’s for the givers, the healers, and anyone who needs a spark of joy. They’ve brought their signature good vibes to stages like Love Burn and Wildflower Music Fest, spreading connection and resonance wherever they go.
...
Americana that meets ... exactly where you ... NEW, unique ... unmistakably refreshing— ... melting into each ... that can’ ... be manufactured. ... and the ones still ... . The givers. The seekers. The ones who
...
A husband-and-wife duo, Dawn and Nash have been writing their love story in song for 19 years. Not just documenting life, but transforming it—turning beauty, heartbreak, healing, and hope into soundscapes that uplift the human spirit.
...
—“Stay With ... “Jesus and Johnny Cash,” “Now Now Now,” “Right Where We Belong,” and their latest release “The Sea”—aren’t just tracks; they’re love letters. Each one an ... . Each one an invitation to feel more ... , to remember more fully.
...
’ve carried this energy to ... and Wildflower
...
Between 2012 and 2015, they refined their sound alongside legendary producer Ron Haffkine (Dr. Hook & The Medicine Show, Shel Silverstein) and Shane Keister (Stax Records, Elvis Presley, Johnny Cash, Kenny Rogers). Not to become something else, but to become more of who they already were. Influenced by storytellers and soul-shapers like Sting, Paul Simon, Eric Clapton, John Denver, Eva Cassidy, Patsy Cline, Django, and Triumph, they didn’t copy, they translated. They built a sound that feels like sunlight on water. Familiar, but entirely their own.</content>
</result>

<result id="3">
<title>HOME | Jess Goggans Band</title>
<url>https://www.jessgoggansband.com/</url>
<content>HOME | Jess Goggans Band

## MUSIC

###### NEWS: New Album Coming Soon! "Healing & Dealing" on tour Fall 2025!

###### Tough - Jess Goggans Band

###### Shootin Straight - Jess Goggans Band NPR Tiny Desk Contest Submission 2021

###### Pretty Blanket

## ABOUT JESS GOGGANS

##### "Jess could have been the love child of Janis Joplin and Joe Cocker. Her all-in performance will take your breath away!"

- The Train Depot Concerts

Homegrown and raised in the Northeast corner of Alabama, singer/songwriter Jess Goggans puts her entire soul into her music and every ounce of her heart into every single performance. Recognized for her sultry Southern Grit, soulful melodies and high-energy stage presence, it is said that you can literally feel her voice moving through you. Jess' music defies genre; it's been referred to as "get down music," with influences of funk, rock and blues. She is accompanied by some of the finest musicians in the Southeast.

## LIVE

## CONTACT

BOOKING | JGoggans.jgb@gmail.com</content>
</result>

<result id="4">
<title>Janis Joplin | Spotify</title>
<url>https://open.spotify.com/artist/4NgfOZCL9Ml67xzM0xzIvC</url>
<content>Janis Joplin | Spotify
...
& the Holding Company, ... left the group in ... late '60s for ... and uneven (though ... own, are ... y, electr ... , and much of her subsequent personal difficulties and unhappiness have been attributed to her inability to fit in with the expectations of the conservative community. She'd been singing blues and ... music since her teens, playing on occasion with future Jefferson Airplane guitarist Jorma Kaukonen in ... '60s. There are a few live pre- Big Brother recordings (not issued until after her death), reflecting the inspiration of early blues singers like Bessie Smith, that demonstrate she was well on her way to developing a personal style before hooking up with the band. She had already been to California before moving there permanently in 1966, when she joined the struggling ... Holding Company. Although their ... Joplin -- who initially didn't even sing lead on all of the material -- was primarily responsible ... lifting them out of the ranks of the ordinary ... She made them a hit at the 1967 Monterey Pop Festival, where her stunning ... "Ball and Chain" (perhaps her very best performance) was ... . After a debut on the Mainstream label, Big Brother signed a management deal with Albert Grossman and ... to Columbia. Their second album, Cheap Thrills, topped the charts in 1968, but Joplin left ... band shortly afterward, enticed ... the prospects of stardom ... . Joplin's first ... , I Got Dem Ol' Kozmic Blues Again Mama!, was ... mic Blues Band, a unit that included horns and ... played with her in ... Brother (guitar ... ). Although it was a ... , it wasn ... ; the new group, though ... , purvey ... Tilt Boogie Band, for ... handle blues, soul ... ," "Get It While You ... and Bobby McGee</content>
</result>
---


### Turn 55 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Get a YouTube video for Jess Goggans, who is playing the Wanderlinger cover set tonight.","search_term":"Jess Goggans Band YouTube \"Shootin Straight\" OR Janis Joplin live"}
- namespace: cursor
- toolName: WebSearch

### Turn 56 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [HOME | Jess Goggans Band](https://www.jessgoggansband.com/)
2. [Shootin' Straight](https://en.wikipedia.org/wiki/Shootin%27_Straight)
3. [Shootin' Straight](http://danhicks.net/shootinstraight.htm)
4. [Dan Hicks & the Acoustic Warr... Tracks & Reviews | AllMusic](https://www.allmusic.com/album/shootin-straight-mw0000625499)

Synthesis:
Yes. Jess Goggans Band has a YouTube video titled “Jess Goggans Band Plays Janis Joplin @ Songbirds,” which appears to be the live performance you’re looking for. [1] The band’s official site also promotes a “Shootin Straight” NPR Tiny Desk submission from 2021, but the results do not identify a separate Jess Goggans live “Shootin Straight” video. [2]

Highlights:
<result id="1">
<title>HOME | Jess Goggans Band</title>
<url>https://www.jessgoggansband.com/</url>
<content>HOME | Jess Goggans Band

## MUSIC

###### NEWS: New Album Coming Soon! "Healing & Dealing" on tour Fall 2025!

###### Tough - Jess Goggans Band

###### Shootin Straight - Jess Goggans Band NPR Tiny Desk Contest Submission 2021

###### Pretty Blanket

## ABOUT JESS GOGGANS

##### "Jess could have been the love child of Janis Joplin and Joe Cocker. Her all-in performance will take your breath away!"

- The Train Depot Concerts

Homegrown and raised in the Northeast corner of Alabama, singer/songwriter Jess Goggans puts her entire soul into her music and every ounce of her heart into every single performance. Recognized for her sultry Southern Grit, soulful melodies and high-energy stage presence, it is said that you can literally feel her voice moving through you. Jess' music defies genre; it's been referred to as "get down music," with influences of funk, rock and blues. She is accompanied by some of the finest musicians in the Southeast.

## LIVE

## CONTACT

BOOKING | JGoggans.jgb@gmail.com</content>
</result>

<result id="2">
<title>Shootin' Straight</title>
<url>https://en.wikipedia.org/wiki/Shootin%27_Straight</url>
<content>Shootin' Straight

| Shootin' Straight | |
| --- | --- |
| | |
| Live album by Dan Hicks | |
| Released | 1994 |
| Venue | McCabe's Guitar Shop, Santa Monica, California |
| Label | On the Spot [1] |
| Producer | Joel Moss |
| Dan Hicks chronology | |
| It Happened One Bite (1978) Shootin' Straight (1994) Return to Hicksville (1997) | |

Shootin' Straight is a live album by the American musician Dan Hicks, released in 1994. [2] [3] Hicks was backed by the Acoustic Warriors. [4] It was Hicks's first major album since 1978. [5] 

## Production

Produced by Joel Moss, the album was recorded over two nights at McCabe's Guitar Shop, in Santa Monica, California. [6] [7] [8] Hicks had been playing McCabe's for more than 12 years. [9] Shootin' Straight is made up of previously unrecorded songs. [7]
...
| No. | Title | Length |
| --- | --- | --- |
| 1. | "Up! Up! Up!" | 4:01 |
| 2. | "Shootin' Straight" | 5:07 |
| 3. | "Hell, I'd Go!" | 2:26 |
| 4. | "Bottoms Up!" | 3:57 |
| 5. | "Texas Kinda Attitude" | 3:29 |
| 6. | "Willie" | 4:15 |
| 7. | "Savin' My Lovin'" | 4:56 |
| 8. | "13-D" | 3:37 |
| 9. | "Barstool Boogie" | 3:30 |
| 10. | "A Magician" | 3:32 |
| 11. | "Who Are You?" | 4:07 |
| 12. | "Level with Me Laurie" | 4:05 |
| 13. | "The Rounder" | 3:49 |
| 14. | "$100,000" | 3:13 |</content>
</result>

<result id="3">
<title>Shootin' Straight</title>
<url>http://danhicks.net/shootinstraight.htm</url>
<content>Shootin' Straight

Shootin' Straight 1994

"Shootin' Straight" captures a live performance of Dan and The Acoustic Warriors at McCabe's Guitar Shop in Santa Monica, California. Released in 1994 by Private Music, this wonderful CD is now out of print, but it can still occasionally be found on eBay and through used-music dealers.

Although there was a flurry of promotion upon the album's release, with a CNN appearance by Dan, and a tour with full band, it seems that Private Music chose to promote their other artists, like Dan's labelmate Yanni, instead.

The band is spot-on and tight. The late Jim Boggio's accordion adds a musette feel to many of the tunes, and Hot Club of San Francisco alumnus Paul Robinson plays tasty Django-flavored licks.

"Up! Up! Up!" was briefly featured in the 1990 Gene Hackman film "Class Action" (Dan and a hybrid group of Hot Licks and Acoustic Warriors portray a bar band, and are featured near the beginning of the film).

"Hell, I'd Go" has recently been reprised on 2000's 'Beatin' The Heat". Several of the tunes are in Dan's current repertoire, but the bitter folk noir of "Level With Me Laurie", and the resigned longing of "A Magician", are also preserved here, just in case they never again make it to the set list.

Personnel Dan Hicks – Vocals & Rhythm Guitar Paul Robinson  Lead Guitar Jim Boggio  Jazz Accordion & Piano Alex Baum  String Bass Stevie Blacke  Lead Mandolin & Fiddle Bob Scott  Drums ("after-the-fact 'sweetening'")

The Tunes Up! Up! Up! Shootin' Straight Hell, I'd go! Bottoms Up! Texas Kinda Attitude Willie Savin' My Lovin' 13-D Barstool Boogie A Magician Who Are You? Level With Me Laurie The Rounder $100,000</content>
</result>

<result id="4">
<title>Dan Hicks & the Acoustic Warr... Tracks & Reviews | AllMusic</title>
<url>https://www.allmusic.com/album/shootin-straight-mw0000625499</url>
<content>Dan Hicks & the Acoustic Warr... Tracks & Reviews | AllMusic

 

# Shootin' Straight Dan Hicks & the Acoustic Warriors 

Release Date

1994
...
01:40

Genre

 Pop/Rock 

Styles

 Country-Rock, Rock & Roll 

Recording Date

1994
...
### Shootin' Straight Review by Alex Henderson 

In an ideal world, Dan Hicks would be headlining huge sports arenas. But in the real world, someone that hard to categorize is a marketing person's nightmare. Is he Western swing, country-rock, folk, or rock & roll? Hicks is a variety of things. But his followers love him just the way he is; those are the people who will savor Shootin' Straight, which was recorded live at McCabe's Guitar Shop in Los Angeles in 1994. Backed by his Acoustic Warriors band, the singer/songwriter is totally uncompromising during his inspired set. Hicks is as humorous and eccentric as ever, and his McCabe's appearance is extremely difficult to categorize. The material owes a lot to pre-bebop jazz, but it also owes a lot to country, rock, folk, and blues. From a marketing standpoint, that's extremely frustrating -- from the standpoint of Hicks' small but enthusiastic group of followers, that's what makes him special. If you're the sort of eclectic, adventurous listener who holds Django Reinhardt, Bob Wills, Hank Snow, Jerry Lee Lewis, and Pete Seeger in equally high regard, you can't help but admire the adventurous spirit that Hicks brings to McCabe's. Although excellent, Shootin' Straight isn't Hicks' most essential release. But it's an album that his confirmed fans will find to be consistently rewarding.
...
1

 Intro 

 Dan Hicks & the Acoustic Warriors feat: Dan Hicks 

 01:14 

2

 Up! Up! Up! 

 Dan Hicks & the Acoustic Warriors feat: Dan Hicks 

 04:08 

3

 Shootin' Straight Dan Hicks 

 05:33 

4

 Hell I'd Go Dan Hicks 

 03:02 

5

 Bottoms Up! Dan Hicks 

 05:04 

6

 Texas Kinda Attitude 

 04:14 

7

 Willie 

 04:19 

8

 Savin' My Lovin' 

 05:4
...
4:0</content>
</result>
---


### Turn 57 (Assistant)
These are the bar and restaurant shows tonight. Theaters and concert halls are left off.

**The Family — 6:00 PM, doors 5:00 PM**  
’70s folk-rock and Muscle Shoals soul. Seated dinner-and-drinks room with BBQ and a bar. Ticketed.  
[The Woodshop Listening Room, 5500 Saint Elmo Ave](https://www.google.com/maps/search/?api=1&query=5500+Saint+Elmo+Ave+Chattanooga+TN+37409) · [show page](https://thewoodshoplisteningroom.com/)  
[Spotify: The Family](https://open.spotify.com/artist/2Tt3YBem4k37Cy2LS6HOfr) · [YouTube: Dylan LeBlanc, “Coyote”](https://www.youtube.com/watch?v=10Dh9ozywV8)

**Jason Lyles Duo — 7:30–9:00 PM, no cover**  
Power-pop, alternative, and Americana, plus ’80s and ’90s covers. Dinner reservations are open.  
[Puckett’s, 2 W Aquarium Way](https://www.google.com/maps/search/?api=1&query=2+W+Aquarium+Way+Chattanooga+TN+37402) · [music calendar](https://www.puckettsrestaurant.com/chattanooga/music)  
[His music page](https://www.jasonlylesmusic.com/music) · [Spotify search](https://open.spotify.com/search/Jason%20Lyles)

**Dawn Loves Nash and Jess Goggans — 9:00 PM–midnight**  
Janis Joplin and Jimi Hendrix covers. Restaurant, bar, and brewery inside the Chattanooga Choo Choo.  
[WanderLinger, 55 Station St](https://www.google.com/maps/search/?api=1&query=55+Station+Street+Chattanooga+TN+37408) · [event page](https://www.wanderlinger.com/events-1)  
[Spotify: Dawn Loves Nash](https://open.spotify.com/artist/6vxg1QINGpjHtQ76lUh98f) · [Jess Goggans](https://www.jessgoggansband.com/) · [Janis Joplin on Spotify](https://open.spotify.com/artist/4NgfOZCL9Ml67xzM0xzIvC)

### Turn 58 (Human)
<timestamp>Friday, Oct 9, 2026, 3:48 PM (UTC-4)</timestamp>
<user_query>
are you searching facebook, too? if not, how do we get facebook set up so you can search through events there as well?
</user_query>

### Turn 59 (Assistant)
I didn’t search Facebook. I’ll check what this session can connect to, then tell you the practical way to add Facebook events.
[tool_request: GetDynamicTools]
- pattern: facebook|meta|browser
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm whether Facebook still offers a public events search that an app or browser can use.","search_term":"Facebook Graph API search events deprecated 2026 how to search public events"}
- namespace: cursor
- toolName: WebSearch

### Turn 60 (Function)
[tool_response]
{"mode":"search","pattern":"facebook|meta|browser","matches":[{"namespace":"cursor-ide-browser","description":"The cursor-ide-browser MCP server provides a Cursor-owned browser tab plus a raw Chrome DevTools Protocol command tool. CORE WORKFLOW: 1. Start by understanding the user's goal and what... [truncated]","namespaceStatus":"ready"},{"namespace":"cursor-ide-browser","tool":"browser_cdp","description":"Send a Chrome DevTools Protocol command to the target browser tab. Do not use CDP Input.* methods; use dedicated browser tools for clicks, text input, key presses, scrolling, and drag-a... [truncated]"},{"namespace":"cursor-ide-browser","tool":"browser_click","description":"Click an element by ref from browser_snapshot. Use this instead of CDP Input.* methods."},{"namespace":"cursor-ide-browser","tool":"browser_drag","description":"Drag an element by ref to another ref or viewport coordinates."},{"namespace":"cursor-ide-browser","tool":"browser_fill","description":"Set the value of an input, textarea, or contenteditable element by ref."},{"namespace":"cursor-ide-browser","tool":"browser_get_bounding_box","description":"Get the viewport bounding box for an element ref."},{"namespace":"cursor-ide-browser","tool":"browser_highlight","description":"Highlight an element by ref in the browser page for visual grounding."},{"namespace":"cursor-ide-browser","tool":"browser_lock","description":"Lock or unlock the browser to control whether the user can interact while you work. Set action to \"lock\" or \"unlock\". When locked, the user can still click \"Take Control\" to unlock if needed."},{"namespace":"cursor-ide-browser","tool":"browser_mouse_click_xy","description":"Click at viewport coordinates. Prefer browser_click with refs when possible."},{"namespace":"cursor-ide-browser","tool":"browser_navigate","description":"Navigate to a URL. By default reuses an existing tab; set newTab: true to open in a new tab."},{"namespace":"cursor-ide-browser","tool":"browser_press_key","description":"Press a key in the browser page using DOM keyboard events."},{"namespace":"cursor-ide-browser","tool":"browser_scroll","description":"Scroll the page, a scrollable container, or an element into view. Use this instead of CDP Input.* wheel events."},{"namespace":"cursor-ide-browser","tool":"browser_select_option","description":"Select one or more options in a select element by ref."},{"namespace":"cursor-ide-browser","tool":"browser_snapshot","description":"Capture accessibility snapshot of the current page, this is better than screenshot"},{"namespace":"cursor-ide-browser","tool":"browser_tabs","description":"List, create, close, or select a browser tab"},{"namespace":"cursor-ide-browser","tool":"browser_take_screenshot","description":"Take a screenshot of the current page. You can't perform actions based on the screenshot, use browser_snapshot for actions."},{"namespace":"cursor-ide-browser","tool":"browser_type","description":"Type text into an input, textarea, or contenteditable element by ref."}]}

### Turn 61 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Is there a way to access facebook events using graphapi](https://stackoverflow.com/questions/58943994/is-there-a-way-to-access-facebook-events-using-graphapi)
2. [How can I query public facebook events using graph API? [updated search]](https://stackoverflow.com/questions/34200863/how-can-i-query-public-facebook-events-using-graph-api-updated-search)
3. [The Facebook Events API Is Gone. What to Use in 2026](https://alfalfa.cz/facebook-events-api.html)
4. [Facebook events - Meta Content Library and API](https://developers.facebook.com/docs/content-library-and-api/content-library-api/guides/fb-events/)
5. [Meta Content Library and API](https://developers.facebook.com/docs/content-library-and-api/)

Synthesis:
No. Facebook’s Graph API `/search?type=event` was deprecated in 2018 and cannot search public events by keyword, city, or location. [1][2] You can only read events for Pages or Groups you administer with appropriate permissions. [3]

For public-event research, use Meta Content Library API’s `facebook/events/preview` endpoint with `q` for keyword search; it is available only in Meta’s Secure Research Environment or an approved third-party cleanroom. [4][5][6]

Example: `client$get(path="facebook/events/preview", params=list("q"="concert"))` [4]

Highlights:
<result id="1">
<title>Is there a way to access facebook events using graphapi</title>
<url>https://stackoverflow.com/questions/58943994/is-there-a-way-to-access-facebook-events-using-graphapi</url>
<content>Has something changed in Facebooks api. It looks as though I can no longer access events using the query string:**'/search?q=Poetry&type=event'**as a graph request.
...
> > It looks as though I can no longer access events using the query string: '/search?q=Poetry&type=event' as a graph request.
> Yes, that is the case.
https://developers.facebook.com/docs/graph-api/changelog/breaking-changes#search-4-4
> **> Search API
**
> > You can no longer use the /search endpoint with the following object types:
> > * > event
> * > group
> * > page
> * > user
> > Also mentioned in the accompanying blog post,https://developers.facebook.com/blog/post/2018/04/04/facebook-api-platform-product-changes/
> **> Search API
**
> > Deprecated:
> > * > Support for finding pages, groups, events, users using search.
> > Share</content>
</result>

<result id="2">
<title>How can I query public facebook events using graph API? [updated search]</title>
<url>https://stackoverflow.com/questions/34200863/how-can-i-query-public-facebook-events-using-graph-api-updated-search</url>
<content># How can I query public facebook events using graph API? [updated search]

Tags: javascript, facebook, facebook-graph-api, events

- Score: 0
- Views: 228
- Answers: 1
- Asked by: user5661230
- Asked: 2015-12-10
- Site: stackoverflow

## Question

I have a question about Fb Graph API and performing search queries.
I'm working on a app that request events and this worked fine using the following query :
search?q=[value]&type=event

But this recently stopped working, probably due to the changes facebook made to the search bar. I tried to find a solution but didn't make any progress. I can query it in facebook : 
https://www.facebook.com/search/events/?q=

So if anybody knows the answer on how to do this in the graph api thank you in advance.

## Answers

### Answer by user5661230 (score: 0)

This might be due to a current bug

subscribe for more information
https://developers.facebook.com/bugs/1651850528365772/

[UPDATE !]
this bug has already been assigned
https://developers.facebook.com/bugs/916199865137566</content>
</result>

<result id="3">
<title>The Facebook Events API Is Gone. What to Use in 2026</title>
<url>https://alfalfa.cz/facebook-events-api.html</url>
<content>Developers keep arriving at Meta's documentation expecting to search public events by keyword and city, the way you could years ago. That capability was withdrawn. This page explains exactly what remains, and what to do if you need event data anyway.
...
The event object still exists, and you can still read events in one narrow situation: those belonging to a page or group you administer, with a token that carries the right permissions and an app that has passed review. That covers a venue reading back its own calendar. It does not cover anything else.
...
- Public event search. Querying events by keyword, city or coordinates is not available to third-party apps. This is the endpoint most tutorials still describe, and it is the reason those tutorials end in an error.
- Reading arbitrary pages' events. Without administering the page, you have no route to its calendar.
- Attendee data. Guest lists are gone for third parties, for good reasons.
...
Everything you are trying to reach through the API is on the public event page already: title, date and time, venue with coordinates, description, ticket link, organizer and the response counts. A scraper reads those pages the way a visitor who is not signed in sees them and hands them back as records.
...
- Keyword and city search. The thing the API took away. Give it `comedy`, `Prague`, or both.
- Any page's events. Point it at a venue's upcoming or past events without owning the page.

It behaves like an API in the ways that matter. You call it over HTTP, results land in a dataset you can read as JSON or CSV, and it plugs into schedules, webhooks, Make, Zapier and n8n. There is no app review, no token from Meta and no page ownership.
...
It reads only what Facebook shows to anyone without an account. A US court held in Meta v. Bright Data that Meta's terms do not bar scraping public data while logged out, and Meta dropped the remainder of that case. Using a logged-in account is a different matter, which is why this</content>
</result>

<result id="4">
<title>Facebook events - Meta Content Library and API</title>
<url>https://developers.facebook.com/docs/content-library-and-api/content-library-api/guides/fb-events/</url>
<content>You can perform Facebook event searches by calling the Meta Content Library API client `get()` method with the `facebook/events/preview` path. This document describes the parameters, and shows how to perform basic queries by using the method.
...
| Parameter | Type | Description |
| --- | --- | --- |
| `Q` Optional | String | Keyword(s) to search for. Searches event `name` and `description` fields. See Advanced search guidelines for information about how multiple keyword searches with Boolean operators are handled. |
| `FIELDS` Optional | List | A comma-separated list of event fields you want included in search results. See Data dictionary for descriptions of all available fields. |
| `EVENT_IDS` Optional | List | A comma-separated list of Meta Content Library event IDs as strings. Limits the query to events in the list. Maximum of 250 IDs. |
...
conducted in versions earlier than ... 0 had responses ... order by default. To achieve that same order,
...
### Search for events by keyword

To search for public events that contain specific keywords, use the `get()` method with the `q` parameter. See Advanced search guidelines for information about how multiple keyword searches are handled.
...
You can keep calling `query_next_page()` and `has_next_page()` to get the next page of 10 results, until all the search results have been returned. See Search guide for other display and storage options.
...
### Search for events by event ID

You can search for Facebook events using specific event IDs obtained from previous event searches.

To get data on specific Facebook events that contain specific keywords or phrases, use the `get()` method with `q` parameter (specifying the keywords or phrases) and the `event_ids` parameter (specifying the list of event IDs you want included). If you omit the `q` argument, all events in the list of IDs are included, not just those with a specific keyword or phrase.</content>
</result>

<result id="5">
<title>Meta Content Library and API</title>
<url>https://developers.facebook.com/docs/content-library-and-api/</url>
<content>- Content Library API: an API for querying and analyzing Meta's full public content archive. The API supports data analysis in Python and R in Meta's Secure Research Environment, a secure digital cleanroom. Secure Research Environment runs a modified version of Jupyter within an Amazon WorkSpaces Secure Browser instance. The API can also be used in an approved third-party cleanroom. Each third-party cleanroom environment has its own user interface, the documentation of which is outside the scope of Meta Content Library and API documentation. Learn more about Content Library API.
...
Searching all public posts across Facebook or Instagram is easy with comprehensive sorting and filtering options. Post results can be filtered by language, view count, media type, content producer and more. Search results can be shown in card view or table view.
...
### Endpoints and data fields

With eight dedicated endpoints, Content Library API searches over 100 data fields. For Instagram this includes accounts, posts and comments. For Facebook this includes Pages, posts, Marketplace listings, comments, profiles, groups and events.

### Search indexing and results

The API has powerful search capabilities and can return up to 100,000 results per query.
...
In addition to synchronous search, you can submit asynchronous queries in Content Library API. This means a search can run in the background while you submit other queries or work on other tasks.</content>
</result>
---


### Turn 62 (Assistant)
[tool_request: GetDynamicTools]
- namespace: cursor-ide-browser
- toolName: browser_navigate

### Turn 63 (Function)
[tool_response]
{"tool":"browser_navigate","description":"Navigate to a URL. By default reuses an existing tab; set newTab: true to open in a new tab.","inputSchema":{"type":"object","properties":{"url":{"type":"string","description":"The URL to navigate to"},"viewId":{"type":"string","description":"Target browser tab ID. If omitted, uses the last interacted tab."},"position":{"type":"string","enum":["active","side"],"description":"Only set when the user explicitly asks to reveal, show, focus, or open the browser visibly. Set to \"active\" for visible/revealed browser UI, or \"side\" if the user mentions \"side\", \"beside\", \"side panel\", or \"side by side\". Omit this parameter for background automation so focus is preserved."},"take_screenshot_afterwards":{"type":"boolean","description":"When true, takes a screenshot after navigation completes. Defaults to false."},"newTab":{"type":"boolean","description":"When true, creates a new tab before navigating instead of reusing an existing tab. Defaults to false."}},"required":["url"]}}

### Turn 64 (Assistant)
No. The earlier lists came from venue sites, Songkick, and ticket pages. Facebook was not searched, and a lot of bar gigs are posted only there.

There is no Facebook connection in this chat, and adding a Facebook developer app will not fix that. Meta shut down public event search in 2018. An app can read events only for a Page you run. It cannot search Chattanooga bars.

The way that works is the browser in this chat:

1. I open Facebook Events.
2. You log in yourself in that window. Do not paste your password here.
3. While that login lasts, I can search events the same way you would: city, tonight, live music, then open each event for the venue, time, and music.

Say the word and I will open Facebook so you can log in. After that, ask me to check Facebook along with the venue sites.

### Turn 65 (Human)
<timestamp>Friday, Oct 9, 2026, 3:49 PM (UTC-4)</timestamp>
<user_query>
yes do that
</user_query>

### Turn 66 (Assistant)
I’ll open Facebook Events in the browser so you can log in there. Don’t put your password in this chat.
[tool_request: CallDynamicTool]
- namespace: cursor-ide-browser
- toolName: browser_navigate
- arguments: {"url":"https://www.facebook.com/events/","position":"active","newTab":true}
- mcpDetails: {"description":"Open Facebook Events so Brooks can log in"}

### Turn 67 (Function)
[tool_response]
### Action: snapshot
- Total refs: 59
- Interactive refs: 54
- Browser View ID: 1b70f9

### Page state
- Page URL: https://www.facebook.com/events/
- Page Title: Events Near Me | Facebook
- Page Snapshot:
```yaml
- role: document
  name: Events Near Me | Facebook
  ref: root
  children:
    - role: button
      name: Back to previous page
      ref: e0
    - role: button
      name: Facebook
      ref: e1
    - role: link
      name: Log In
      ref: e2
    - role: link
      name: Events
      ref: e3
    - role: link
      name: Today
      ref: e4
    - role: link
      name: This week
      ref: e5
    - role: link
      name: Next week
      ref: e6
    - role: link
      name: Los Angeles
      ref: e7
    - role: link
      name: San Francisco
      ref: e8
    - role: link
      name: Sydney
      ref: e9
    - role: link
      name: Seattle
      ref: e10
    - role: link
      name: Paris
      ref: e11
    - role: link
      name: "Tue, Oct 20 at 3:00 AM EDT Virgin river lunching Online 1 going"
      ref: e12
    - role: link
      name: Virgin river lunching
      ref: e13
    - role: button
      name: Share this event
      ref: e14
    - role: link
      name: "Tue, Oct 20 at 7:30 PM EDT LLL Atlanta-Emory Breastfeeding Support Meeting - Third Tuesday of month Online 2 going"
      ref: e15
    - role: link
      name: LLL Atlanta-Emory Breastfeeding Support Meeting - Third Tuesday of month
      ref: e16
    - role: button
      name: Share this event
      ref: e17
      nth: 1
    - role: link
      name: "Sat, Oct 10 at 6:30 AM EDT Masterclass Saturdays Online 1 going"
      ref: e18
    - role: link
      name: Masterclass Saturdays
      ref: e19
    - role: button
      name: Share this event
      ref: e20
      nth: 2
    - role: link
      name: "Sun, Oct 11 at 8:00 AM EDT Sunday Morning Gospel Time and ROCK With RICKY! Online 1 going"
      ref: e21
    - role: link
      name: Sunday Morning Gospel Time and ROCK With RICKY!
      ref: e22
    - role: button
      name: Share this event
      ref: e23
      nth: 3
    - role: link
      name: "Sat, Oct 10 at 1:00 PM EDT Connect Founding Edition Online · Free 7 interested · 5 going"
      ref: e24
    - role: link
      name: Connect Founding Edition
      ref: e25
    - role: button
      name: Share this event
      ref: e26
      nth: 4
    - role: link
      name: "Sat, Oct 10 at 10:00 AM EDT Dream Home Saturday-YOUR NEXT STEP TOWARD HOMEOWNERSHIP! Online · Free 1 going"
      ref: e27
    - role: link
      name: Dream Home Saturday-YOUR NEXT STEP TOWARD HOMEOWNERSHIP!
      ref: e28
    - role: button
      name: Share this event
      ref: e29
      nth: 5
    - role: link
      name: "Sun, Oct 11 at 5:00 PM EDT Sunday Big Conversation with UWP Roseau South Candidate Martha Augustus Online 1 going"
      ref: e30
    - role: link
      name: Sunday Big Conversation with UWP Roseau South Candidate Martha Augustus
      ref: e31
    - role: button
      name: Share this event
      ref: e32
      nth: 6
    - role: link
      name: "Sun, Oct 11 at 10:30 AM EDT GFHBC Sunday Morning Service Online 1 going"
      ref: e33
    - role: link
      name: GFHBC Sunday Morning Service
      ref: e34
    - role: button
      name: Share this event
      ref: e35
      nth: 7
    - role: link
      name: "Sun, Nov 1 at 2:00 PM EST Tiny Taste Explorers Online 1 going"
      ref: e36
    - role: link
      name: Tiny Taste Explorers
      ref: e37
    - role: button
      name: Share this event
      ref: e38
      nth: 8
    - role: link
      name: "Sun, Oct 18 at 2:00 PM EDT Breastfeeding Basics Class Online 1 going"
      ref: e39
    - role: link
      name: Breastfeeding Basics Class
      ref: e40
    - role: button
      name: Share this event
      ref: e41
      nth: 9
    - role: link
      name: "Thu, Nov 5 at 5:00 PM EST Southeastern Master Herpetologist Program - Winter 2026 Online 2 interested · 1 going"
      ref: e42
    - role: link
      name: Southeastern Master Herpetologist Program - Winter 2026
      ref: e43
    - role: button
      name: Share this event
      ref: e44
      nth: 10
    - role: link
      name: "Tue, Nov 3 at 7:30 PM EST LLL Atlanta-Emory Breastfeeding Cafe - First Tuesday Online 1 interested · 1 going"
      ref: e45
    - role: link
      name: LLL Atlanta-Emory Breastfeeding Cafe - First Tuesday
      ref: e46
    - role: button
      name: Share this event
      ref: e47
      nth: 11
    - role: button
      name: Close
      ref: e48
    - role: textbox
      name: Email or phone number
      ref: e49
      states: [active, focused]
    - role: textbox
      name: Password
      ref: e50
    - role: button
      name: Log in to Facebook
      ref: e51
    - role: link
      name: Forgot password?
      ref: e52
    - role: button
      name: Create new account
      ref: e53
    - role: heading
      name: Events
      ref: e54
      level: 1
    - role: main
      name: Event Dashboard
      ref: e55
    - role: heading
      name: Discover events
      ref: e56
      level: 1
      name: Email or phone number
      ref: e57
      name: Password
      ref: e58
```
{"type":"metadata","viewId":"1b70f9","title":"Events Near Me | Facebook","url":"https://www.facebook.com/events/","locked":false}

### Turn 68 (Assistant)
Facebook Events is open in the browser, and the login form is on the screen.

Log in there yourself. Do not send your password in this chat. When you are in, tell me and I will search tonight’s bar and restaurant music in Chattanooga.

### Turn 69 (Human)
<timestamp>Friday, Oct 9, 2026, 3:52 PM (UTC-4)</timestamp>
<user_query>
logged in try again
</user_query>

### Turn 70 (Assistant)
You’re logged in. I’ll search Facebook Events for live music at Chattanooga bars and restaurants tonight.
[tool_request: GetDynamicTools]
- namespace: cursor-ide-browser
- toolName: browser_tabs
[tool_request: GetDynamicTools]
- namespace: cursor-ide-browser
- toolName: browser_lock
[tool_request: GetDynamicTools]
- namespace: cursor-ide-browser
- toolName: browser_snapshot

### Turn 71 (Function)
[tool_response]
{"tool":"browser_tabs","description":"List, create, close, or select a browser tab","inputSchema":{"type":"object","properties":{"action":{"type":"string","enum":["list","new","close","select"],"description":"Operation to perform"},"index":{"type":"number","description":"Tab index. Required for \"select\". Optional for \"close\" (defaults to current tab)."},"position":{"type":"string","enum":["active","side"],"description":"Only set for action \"new\" when the user explicitly asks to reveal, show, focus, or open the browser visibly. Set to \"active\" for visible/revealed browser UI, or \"side\" if the user mentions \"side\", \"beside\", \"side panel\", or \"side by side\". Omit this parameter for background automation so focus is preserved."}},"required":["action"]}}

### Turn 72 (Function)
[tool_response]
{"tool":"browser_lock","description":"Lock or unlock the browser to control whether the user can interact while you work. Set action to \"lock\" or \"unlock\". When locked, the user can still click \"Take Control\" to unlock if needed.","inputSchema":{"type":"object","properties":{"action":{"type":"string","enum":["lock","unlock"],"description":"Whether to lock or unlock the browser for user interaction."},"viewId":{"type":"string","description":"Target browser tab ID. If omitted, uses the last interacted tab."}},"required":["action"]}}

### Turn 73 (Function)
[tool_response]
{"tool":"browser_snapshot","description":"Capture accessibility snapshot of the current page, this is better than screenshot","inputSchema":{"type":"object","properties":{"viewId":{"type":"string","description":"Target browser tab ID. If omitted, uses the last interacted tab."},"interactive":{"type":"boolean","description":"When true, only include interactive elements in the snapshot. Defaults to false."},"maxDepth":{"type":"number","description":"Maximum depth for snapshot output. Defaults to 20."},"compact":{"type":"boolean","description":"When true, outputs a more compact snapshot format. Defaults to false."},"selector":{"type":"string","description":"Optional CSS selector to scope the snapshot to a subtree."},"includeDiff":{"type":"boolean","description":"When true, include a diff vs the previous snapshot for this tab. Defaults to false."},"take_screenshot_afterwards":{"type":"boolean","description":"When true, takes a screenshot after snapshot completes. Defaults to false."}},"required":[]}}

### Turn 74 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"action":"list"}
- mcpDetails: {"description":"See which Facebook tab is open"}
- namespace: cursor-ide-browser
- toolName: browser_tabs

### Turn 75 (Function)
[tool_response]
Open tabs:
[0] "Sign in" - https://authenticator.cursor.sh/?client_id=client_01GS6W3C96KW4WRS6Z93JCE2RJ&redirect_uri=https%3A%2F%2Fcursor.com%2Fapi%2Fauth%2Fcallback&state=%257B%2522nonce%2522%253A%25226f605284-97a7-42d0-8d57-a5a2e5f3016e%2522%257D&authorization_session_id=01M4E1022DVRVWDR0SN9KDTPCJ (viewId: stable-browser-session/40b294fa01b88c4b69899d2e51451493)
[1] "(4) Events | Facebook" - https://www.facebook.com/events/ (viewId: 1b70f9)
[2] "Sign in - Google Accounts" - https://accounts.google.com/v3/signin/identifier?opparams=%253F&dsh=S-399782936%3A1791575421393920&client_id=15057814354-80cg059cn49j6kmhhkjam4b00on1gb2n.apps.googleusercontent.com&login_hint=bsaylo%40gmail.com&o2v=1&redirect_uri=https%3A%2F%2Fwww.facebook.com%2Foauth2%2Fredirect%2F&response_type=code&scope=openid+email&service=lso&state=ARdEkm5yIRzqWtm_NinEpjIfz8-6daZcCaUdExzFRHwV4S4Vpo0l7kjmKD8HFZnq2aV1KU-VZoLeiJejpwNFKRf-nmUk4YbFubWHnrEl7Z_KIHzWqAsZ07PcT_a_uzUiRQHmSxe164jNVLxeXtEacj6SBLtyH8Y540zxeEEBhFtEtmFzIzK5kXgndaUwbhFaHmm-w0C3gPEW8n1kFCNQ-JWut4-csHNvR_W6sDPYkjBKqsg1Fy6X0_ftuxOcpddCt2eB7DLpA6fXsj5btIn7dtLucwXDjZRXMbImK52sfqCDy8dnkZmsAky74NtI6geQvdL1d1yZs2gvC3huG5jMKSuR&flowName=GeneralOAuthLite&continue=https%3A%2F%2Faccounts.google.com%2Fsignin%2Foauth%2Flegacy%2Fconsent%3Fauthuser%3Dunknown%26part%3DAJi8hAOb4sr4w_pI3nJySQzxF_sZSackKc-DCTDC-QUzWXm21Vr1uVqNfR1xwDPjLlckhIlWtP067tA60u97kMMtMnFC8TY6FxvBVXkyy8I74HQknbPf6SkNzV91Rql82rN_Z7TBZHPpFp9PhfibqOGUs-sD1So_qzA0zoiWPbHQOPdhub14EJFH1zzNoravh64G6jl0WoiMQnkrI7xGcA6UHiXCAqCVuV8fhOEKcE3BHqiONTAkTpGy3RugfwumkbHfEME60CNPov0WGVxyYl5IVsbzO1pcQOQ1McTrXySOT5F8I6XeSqIhYM3AJU2qdgV2dXQO7miMhFKDxtR5sQv237uAdsoa3_7B-qaoWcCguXV8Bn9nWmLNqnM2HOJQ58KmPBjY2gRYwxvcKZvDjccR3Nrkh7n5mwLDehk3htsEaqbLUbfG3T4AA0sGqrK5ON6um8c5wvq3k78BkMD7Vhn91xdAxsbzYw%26flowName%3DGeneralOAuthFlow%26as%3DS-399782936%253A1791575421393920%26client_id%3D15057814354-80cg059cn49j6kmhhkjam4b00on1gb2n.apps.googleusercontent.com%23&app_domain=https%3A%2F%2Fwww.facebook.com&rart=ANgoxcfdQOjucfkWjCTklcw3WCcj9Ux_PsgqrvLOYik0znvxAD7Oiy6wZhMPfcvhZUfO1YRl65MzEpCMZ238WAKZg_2SwhNqkobqNeQ_rnY3Cd4uW_4d75g (viewId: glass-browser-3ed325de-bc52-4450-bfde-6555394fa1ed)

### Turn 76 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"action":"lock","viewId":"1b70f9"}
- mcpDetails: {"description":"Lock the Facebook Events tab for searching"}
- namespace: cursor-ide-browser
- toolName: browser_lock

### Turn 77 (Function)
[tool_response]
Browser locked.
{"type":"metadata","viewId":"1b70f9","locked":true}

### Turn 78 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"viewId":"1b70f9","interactive":true}
- mcpDetails: {"description":"See the logged-in Facebook Events page"}
- namespace: cursor-ide-browser
- toolName: browser_snapshot

### Turn 79 (Function)
[tool_response]
### Action: snapshot
- Total refs: 60
- Interactive refs: 60
- Filter: interactive only
- Browser View ID: 1b70f9

### Page state
- Page URL: https://www.facebook.com/events/
- Page Title: (4) Events | Facebook
- Page Snapshot:
```yaml
- role: document
  name: (4) Events | Facebook
  ref: root
  children:
    - role: link
      name: Facebook
      ref: e0
    - role: combobox
      name: Search Facebook
      ref: e1
      placeholder: Search Facebook
      states: [collapsed]
    - role: button
      name: Facebook menu
      ref: e2
      states: [collapsed]
    - role: button
      name: Messenger
      ref: e3
      states: [collapsed]
    - role: button
      name: Notifications, 4 unread
      ref: e4
      states: [collapsed]
    - role: button
      name: Your profile
      ref: e5
      states: [collapsed]
    - role: textbox
      name: Search events
      ref: e6
      placeholder: Search events
    - role: link
      name: Discover events
      ref: e7
      states: [current]
    - role: link
      name: Your events, Collapse button
      ref: e8
      states: [collapsed]
    - role: link
      name: Notifications
      ref: e9
    - role: link
      name: Create new event
      ref: e10
    - role: link
      name: Classics
      ref: e11
    - role: link
      name: Comedy
      ref: e12
    - role: link
      name: Crafts
      ref: e13
    - role: link
      name: Dance
      ref: e14
    - role: link
      name: Drinks
      ref: e15
    - role: link
      name: Fitness & Workouts
      ref: e16
    - role: link
      name: Foods
      ref: e17
    - role: link
      name: Games
      ref: e18
    - role: link
      name: Gardening
      ref: e19
    - role: link
      name: Health & Medical
      ref: e20
    - role: link
      name: Healthy Living & Self-Care
      ref: e21
    - role: link
      name: Home & Garden
      ref: e22
    - role: link
      name: Music & Audio
      ref: e23
    - role: link
      name: Parties
      ref: e24
    - role: link
      name: Professional Networking
      ref: e25
    - role: link
      name: Religions
      ref: e26
    - role: link
      name: Shopping
      ref: e27
    - role: link
      name: Social Issues
      ref: e28
    - role: link
      name: Sports
      ref: e29
    - role: link
      name: Theater
      ref: e30
    - role: link
      name: TV & Movies
      ref: e31
    - role: link
      name: Visual Arts
      ref: e32
    - role: button
      name: My location
      ref: e33
      states: [collapsed]
    - role: button
      name: Any date
      ref: e34
      states: [collapsed]
    - role: tab
      name: Top
      ref: e35
      states: [selected]
    - role: tab
      name: Friends
      ref: e36
    - role: tab
      name: Following
      ref: e37
    - role: button
      name: More
      ref: e38
      states: [collapsed, released]
    - role: link
      name: "Today at 8 PM The Doobie Brothers: Walk This Road Tour Tivoli Theatre • Walker Theatre • Memorial Auditorium 2.5K interested · 153 going Interested"
      ref: e39
    - role: button
      name: More options for this event
      ref: e40
      states: [collapsed]
    - role: link
      name: "The Doobie Brothers: Walk This Road Tour"
      ref: e41
    - role: button
      name: Interested
      ref: e42
    - role: button
      name: Share this event
      ref: e43
    - role: link
      name: Sat, Oct 10 - Oct 11 The Candy Corn Cauldron®Fall Market Camp Jordan Arena 5K interested · 221 going Interested
      ref: e44
    - role: button
      name: More options for this event
      ref: e45
      nth: 1
      states: [collapsed]
    - role: link
      name: The Candy Corn Cauldron®Fall Market
      ref: e46
    - role: button
      name: Interested
      ref: e47
      nth: 1
    - role: button
      name: Share this event
      ref: e48
      nth: 1
    - role: link
      name: Fri, Oct 9 - Oct 11 The Makers Retreat The Colonnade 321 interested · 8 going Interested
      ref: e49
    - role: button
      name: More options for this event
      ref: e50
      nth: 2
      states: [collapsed]
    - role: link
      name: The Makers Retreat
      ref: e51
    - role: button
      name: Interested
      ref: e52
      nth: 2
    - role: button
      name: Share this event
      ref: e53
      nth: 2
    - role: link
      name: Sun, Oct 25 at 12 PM Ringgold Pumpkin Fest 264 Catoosa Cir, Ringgold, GA 30736-8019, United States 16K interested · 441 going Interested
      ref: e54
    - role: button
      name: More options for this event
      ref: e55
      nth: 3
      states: [collapsed]
    - role: link
      name: Ringgold Pumpkin Fest
      ref: e56
    - role: button
      name: Interested
      ref: e57
      nth: 3
    - role: button
      name: Share this event
      ref: e58
      nth: 3
    - role: button
      name: New message
      ref: e59
```
{"type":"metadata","viewId":"1b70f9","title":"(4) Events | Facebook","url":"https://www.facebook.com/events/","locked":true}

### Turn 80 (Assistant)
[tool_request: GetDynamicTools]
- namespace: cursor-ide-browser
- toolName: browser_click
[tool_request: GetDynamicTools]
- namespace: cursor-ide-browser
- toolName: browser_fill

### Turn 81 (Function)
[tool_response]
{"tool":"browser_click","description":"Click an element by ref from browser_snapshot. Use this instead of CDP Input.* methods.","inputSchema":{"type":"object","properties":{"ref":{"type":"string","description":"Element ref from browser_snapshot."},"element":{"type":"string","description":"Human-readable description of the element."},"offsetX":{"type":"number","description":"Optional x offset from the element center."},"offsetY":{"type":"number","description":"Optional y offset from the element center."},"doubleClick":{"type":"boolean","description":"When true, double-click the element."},"button":{"type":"string","enum":["left","right","middle"],"description":"Mouse button. Defaults to left."},"modifiers":{"type":"array","items":{"type":"string","enum":["Control","Shift","Alt","Meta","ControlOrMeta"]},"description":"Optional modifier keys."},"holdDurationMs":{"type":"number","description":"Optional mouse hold duration before release."},"viewId":{"type":"string","description":"Target browser tab ID. If omitted, uses the last interacted tab."},"take_screenshot_afterwards":{"type":"boolean","description":"When true, takes a screenshot after the click completes. Defaults to false."}},"required":["ref"]}}

### Turn 82 (Function)
[tool_response]
{"tool":"browser_fill","description":"Set the value of an input, textarea, or contenteditable element by ref.","inputSchema":{"type":"object","properties":{"ref":{"type":"string","description":"Element ref from browser_snapshot."},"value":{"type":"string","description":"Value to set."},"element":{"type":"string","description":"Human-readable description of the element."},"viewId":{"type":"string","description":"Target browser tab ID. If omitted, uses the last interacted tab."},"take_screenshot_afterwards":{"type":"boolean","description":"When true, takes a screenshot after filling completes. Defaults to false."}},"required":["ref","value"]}}

### Turn 83 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"element":"Music & Audio category","ref":"e23","viewId":"1b70f9"}
- mcpDetails: {"description":"Filter Facebook events to music"}
- namespace: cursor-ide-browser
- toolName: browser_click

### Turn 84 (Function)
[tool_response]
### Action: click
- Click type: single-click
- Button: left
- Scroll attempts: 2
- Scrolled 1 nested container(s)
- Browser View ID: 1b70f9

### Page state
- Page URL: https://www.facebook.com/events/search/?q=Music%20%26%20Audio&sde=Abq6hpNmijm8kReC4KYmmDP0NuT4IxNliFRnd3vuRZUj8uh4BsVIK3dVq186DripYNQbuwiy5LR0V3y0W_iqLV_W&filters=eyJmaWx0ZXJfZXZlbnRzX2NhdGVnb3J5OjAiOiJ7XCJuYW1lXCI6XCJmaWx0ZXJfZXZlbnRzX2NhdGVnb3J5XCIsXCJhcmdzXCI6XCIxMDE1NTk5NDkyNDQzMDcyN1wifSJ9
- Page Title: (4) Events | Facebook
- Page Snapshot:
```yaml
- role: document
  name: (4) Events | Facebook
  ref: root
  children:
    - role: link
      name: Facebook
      ref: e0
    - role: combobox
      name: Search Facebook
      ref: e1
      placeholder: Search Facebook
      states: [collapsed]
    - role: button
      name: Facebook menu
      ref: e2
      states: [collapsed]
    - role: button
      name: Messenger
      ref: e3
      states: [collapsed]
    - role: button
      name: Notifications, 4 unread
      ref: e4
      states: [collapsed]
    - role: button
      name: Your profile
      ref: e5
      states: [collapsed]
    - role: textbox
      name: Search events
      ref: e6
      placeholder: Search events
    - role: link
      name: Discover events
      ref: e7
      states: [current]
    - role: link
      name: Your events, Collapse button
      ref: e8
      states: [collapsed]
    - role: link
      name: Notifications
      ref: e9
    - role: link
      name: Create new event
      ref: e10
    - role: link
      name: Classics
      ref: e11
    - role: link
      name: Comedy
      ref: e12
    - role: link
      name: Crafts
      ref: e13
    - role: link
      name: Dance
      ref: e14
    - role: link
      name: Drinks
      ref: e15
    - role: link
      name: Fitness & Workouts
      ref: e16
    - role: link
      name: Foods
      ref: e17
    - role: link
      name: Games
      ref: e18
    - role: link
      name: Gardening
      ref: e19
    - role: link
      name: Health & Medical
      ref: e20
    - role: link
      name: Healthy Living & Self-Care
      ref: e21
    - role: link
      name: Home & Garden
      ref: e22
    - role: link
      name: Music & Audio
      ref: e23
      states: [active, focused]
    - role: link
      name: Parties
      ref: e24
    - role: link
      name: Professional Networking
      ref: e25
    - role: link
      name: Religions
      ref: e26
    - role: link
      name: Shopping
      ref: e27
    - role: link
      name: Social Issues
      ref: e28
    - role: link
      name: Sports
      ref: e29
    - role: link
      name: Theater
      ref: e30
    - role: link
      name: TV & Movies
      ref: e31
    - role: link
      name: Visual Arts
      ref: e32
    - role: button
      name: My location
      ref: e33
      states: [collapsed]
    - role: button
      name: Any date
      ref: e34
      states: [collapsed]
    - role: tab
      name: Top
      ref: e35
      states: [selected]
    - role: tab
      name: Friends
      ref: e36
    - role: tab
      name: Following
      ref: e37
    - role: button
      name: More
      ref: e38
      states: [collapsed, released]
    - role: link
      name: "Today at 8 PM The Doobie Brothers: Walk This Road Tour Tivoli Theatre • Walker Theatre • Memorial Auditorium 2.5K interested · 153 going Interested"
      ref: e39
    - role: button
      name: More options for this event
      ref: e40
      states: [collapsed]
    - role: link
      name: "The Doobie Brothers: Walk This Road Tour"
      ref: e41
    - role: button
      name: Interested
      ref: e42
    - role: button
      name: Share this event
      ref: e43
    - role: link
      name: Sat, Oct 10 - Oct 11 The Candy Corn Cauldron®Fall Market Camp Jordan Arena 5K interested · 221 going Interested
      ref: e44
    - role: button
      name: More options for this event
      ref: e45
      nth: 1
      states: [collapsed]
    - role: link
      name: The Candy Corn Cauldron®Fall Market
      ref: e46
    - role: button
      name: Interested
      ref: e47
      nth: 1
    - role: button
      name: Share this event
      ref: e48
      nth: 1
    - role: link
      name: Fri, Oct 9 - Oct 11 The Makers Retreat The Colonnade 321 interested · 8 going Interested
      ref: e49
    - role: button
      name: More options for this event
      ref: e50
      nth: 2
      states: [collapsed]
    - role: link
      name: The Makers Retreat
      ref: e51
    - role: button
      name: Interested
      ref: e52
      nth: 2
    - role: button
      name: Share this event
      ref: e53
      nth: 2
    - role: link
      name: Sun, Oct 25 at 12 PM Ringgold Pumpkin Fest 264 Catoosa Cir, Ringgold, GA 30736-8019, United States 16K interested · 441 going Interested
      ref: e54
    - role: button
      name: More options for this event
      ref: e55
      nth: 3
      states: [collapsed]
    - role: link
      name: Ringgold Pumpkin Fest
      ref: e56
    - role: button
      name: Interested
      ref: e57
      nth: 3
    - role: button
      name: Share this event
      ref: e58
      nth: 3
    - role: button
      name: New message
      ref: e59
    - role: navigation
      name: Facebook
      ref: e60
    - role: navigation
      name: Account Controls and Settings
      ref: e61
    - role: navigation
      name: Event Dashboard
      ref: e62
    - role: heading
      name: Events
      ref: e63
      level: 1
    - role: main
      name: Event Dashboard
      ref: e64
    - role: heading
      name: Discover events
      ref: e65
      level: 2
    - role: heading
      name: Notifications
      ref: e66
      level: 1
    - role: heading
      name: New
      ref: e67
      level: 2
    - role: heading
      name: Earlier
      ref: e68
      level: 2
```
{"type":"metadata","viewId":"1b70f9","title":"(4) Events | Facebook","url":"https://www.facebook.com/events/search/?q=Music%20%26%20Audio&sde=Abq6hpNmijm8kReC4KYmmDP0NuT4IxNliFRnd3vuRZUj8uh4BsVIK3dVq186DripYNQbuwiy5LR0V3y0W_iqLV_W&filters=eyJmaWx0ZXJfZXZlbnRzX2NhdGVnb3J5OjAiOiJ7XCJuYW1lXCI6XCJmaWx0ZXJfZXZlbnRzX2NhdGVnb3J5XCIsXCJhcmdzXCI6XCIxMDE1NTk5NDkyNDQzMDcyN1wifSJ9","locked":true}

### Turn 85 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"element":"Any date filter","ref":"e34","viewId":"1b70f9"}
- mcpDetails: {"description":"Open the Facebook events date filter"}
- namespace: cursor-ide-browser
- toolName: browser_click

### Turn 86 (Function)
[tool_response]
Error: Element not found: e34. Take a snapshot to get updated refs.

Recovery action: browser_snapshot to see current element positions

### Turn 87 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"interactive":true,"viewId":"1b70f9"}
- mcpDetails: {"description":"Refresh the Facebook events page after the music filter"}
- namespace: cursor-ide-browser
- toolName: browser_snapshot

### Turn 88 (Function)
[tool_response]
### Action: snapshot
- Total refs: 49
- Interactive refs: 49
- Filter: interactive only
- Browser View ID: 1b70f9

### Page state
- Page URL: https://www.facebook.com/events/search/?q=Music%20%26%20Audio&sde=Abq6hpNmijm8kReC4KYmmDP0NuT4IxNliFRnd3vuRZUj8uh4BsVIK3dVq186DripYNQbuwiy5LR0V3y0W_iqLV_W&filters=eyJmaWx0ZXJfZXZlbnRzX2NhdGVnb3J5OjAiOiJ7XCJuYW1lXCI6XCJmaWx0ZXJfZXZlbnRzX2NhdGVnb3J5XCIsXCJhcmdzXCI6XCIxMDE1NTk5NDkyNDQzMDcyN1wifSJ9
- Page Title: (4) Events | Facebook
- Page Snapshot:
```yaml
- role: document
  name: (4) Events | Facebook
  ref: root
  children:
    - role: link
      name: Facebook
      ref: e0
    - role: combobox
      name: Search Facebook
      ref: e1
      placeholder: Search Facebook
      states: [collapsed]
    - role: button
      name: Facebook menu
      ref: e2
      states: [collapsed]
    - role: button
      name: Messenger
      ref: e3
      states: [collapsed]
    - role: button
      name: Notifications, 4 unread
      ref: e4
      states: [collapsed]
    - role: button
      name: Your profile
      ref: e5
      states: [collapsed]
    - role: link
      name: Events
      ref: e69
    - role: combobox
      name: Search events
      ref: e70
      value: Music & Audio
      placeholder: Search events
      states: [collapsed]
    - role: link
      name: This is Livin Fest 2026
      ref: e71
    - role: button
      name: Interested
      ref: e72
    - role: button
      name: Share this event
      ref: e73
    - role: button
      name: More
      ref: e74
      states: [collapsed]
    - role: link
      name: PÉTER BENCE
      ref: e75
    - role: button
      name: Interested
      ref: e76
      nth: 1
    - role: button
      name: Share this event
      ref: e77
      nth: 1
    - role: button
      name: More
      ref: e78
      nth: 1
      states: [collapsed]
    - role: link
      name: "BLACK WONDERWORLD 1:0"
      ref: e79
    - role: button
      name: Interested
      ref: e80
      nth: 2
    - role: button
      name: Share this event
      ref: e81
      nth: 2
    - role: button
      name: More
      ref: e82
      nth: 2
      states: [collapsed]
    - role: link
      name: Florent Pagny • Zénith, Amiens
      ref: e83
    - role: button
      name: Interested
      ref: e84
      nth: 3
    - role: button
      name: Share this event
      ref: e85
      nth: 3
    - role: button
      name: More
      ref: e86
      nth: 3
      states: [collapsed]
    - role: link
      name: Good Things Festival 2026 // Melbourne // Friday December 4 // Official Facebook Event
      ref: e87
    - role: button
      name: Interested
      ref: e88
      nth: 4
    - role: button
      name: Share this event
      ref: e89
      nth: 4
    - role: button
      name: More
      ref: e90
      nth: 4
      states: [collapsed]
    - role: link
      name: Good Things Festival 2026 // Brisbane // Sunday December 6 // Official Facebook Event
      ref: e91
    - role: button
      name: Interested
      ref: e92
      nth: 5
    - role: button
      name: Share this event
      ref: e93
      nth: 5
    - role: button
      name: More
      ref: e94
      nth: 5
      states: [collapsed]
    - role: link
      name: Celine Dion 2026 - Paris la Défense Arena
      ref: e95
    - role: button
      name: Interested
      ref: e96
      nth: 6
    - role: button
      name: Share this event
      ref: e97
      nth: 6
    - role: button
      name: More
      ref: e98
      nth: 6
      states: [collapsed]
    - role: link
      name: Hilary Duff | Perth
      ref: e99
    - role: button
      name: Interested
      ref: e100
      nth: 7
    - role: button
      name: Share this event
      ref: e101
      nth: 7
    - role: button
      name: More
      ref: e102
      nth: 7
      states: [collapsed]
    - role: link
      name: Hilary Duff | Melbourne
      ref: e103
    - role: button
      name: Interested
      ref: e104
      nth: 8
    - role: button
      name: Share this event
      ref: e105
      nth: 8
    - role: button
      name: More
      ref: e106
      nth: 8
      states: [collapsed]
    - role: link
      name: Alison Moyet - Songs of Yazoo, the minutes and Other
      ref: e107
    - role: button
      name: Interested
      ref: e108
      nth: 9
    - role: button
      name: Share this event
      ref: e109
      nth: 9
    - role: button
      name: More
      ref: e110
      nth: 9
      states: [collapsed]
    - role: button
      name: New message
      ref: e59
```
{"type":"metadata","viewId":"1b70f9","title":"(4) Events | Facebook","url":"https://www.facebook.com/events/search/?q=Music%20%26%20Audio&sde=Abq6hpNmijm8kReC4KYmmDP0NuT4IxNliFRnd3vuRZUj8uh4BsVIK3dVq186DripYNQbuwiy5LR0V3y0W_iqLV_W&filters=eyJmaWx0ZXJfZXZlbnRzX2NhdGVnb3J5OjAiOiJ7XCJuYW1lXCI6XCJmaWx0ZXJfZXZlbnRzX2NhdGVnb3J5XCIsXCJhcmdzXCI6XCIxMDE1NTk5NDkyNDQzMDcyN1wifSJ9","locked":true}

### Turn 89 (Assistant)
[tool_request: GetDynamicTools]
- namespace: cursor-ide-browser
- toolName: browser_press_key

### Turn 90 (Function)
[tool_response]
{"tool":"browser_press_key","description":"Press a key in the browser page using DOM keyboard events.","inputSchema":{"type":"object","properties":{"key":{"type":"string","description":"Key to press, for example Enter, Escape, Tab, ArrowDown, or a single character."},"viewId":{"type":"string","description":"Target browser tab ID. If omitted, uses the last interacted tab."},"take_screenshot_afterwards":{"type":"boolean","description":"When true, takes a screenshot after the key press completes. Defaults to false."}},"required":["key"]}}

### Turn 91 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"element":"Search events box","ref":"e70","value":"live music Chattanooga","viewId":"1b70f9"}
- mcpDetails: {"description":"Search Facebook events for Chattanooga live music"}
- namespace: cursor-ide-browser
- toolName: browser_fill

### Turn 92 (Function)
[tool_response]
### Action: fill
- Filled with value: "live music Chattanooga"
- Browser View ID: 1b70f9

### Page state
- Page URL: https://www.facebook.com/events/search/?q=Music%20%26%20Audio&sde=Abq6hpNmijm8kReC4KYmmDP0NuT4IxNliFRnd3vuRZUj8uh4BsVIK3dVq186DripYNQbuwiy5LR0V3y0W_iqLV_W&filters=eyJmaWx0ZXJfZXZlbnRzX2NhdGVnb3J5OjAiOiJ7XCJuYW1lXCI6XCJmaWx0ZXJfZXZlbnRzX2NhdGVnb3J5XCIsXCJhcmdzXCI6XCIxMDE1NTk5NDkyNDQzMDcyN1wifSJ9
- Page Title: (4) Events | Facebook
- Page Snapshot:
```yaml
- role: document
  name: (4) Events | Facebook
  ref: root
  children:
    - role: link
      name: Facebook
      ref: e0
    - role: combobox
      name: Search Facebook
      ref: e1
      placeholder: Search Facebook
      states: [collapsed]
    - role: button
      name: Facebook menu
      ref: e2
      states: [collapsed]
    - role: button
      name: Messenger
      ref: e3
      states: [collapsed]
    - role: button
      name: Notifications, 4 unread
      ref: e4
      states: [collapsed]
    - role: button
      name: Your profile
      ref: e5
      states: [collapsed]
    - role: link
      name: Events
      ref: e69
    - role: combobox
      name: Search events
      ref: e70
      value: live music Chattanooga
      placeholder: Search events
      states: [active, focused, expanded]
    - role: link
      name: This is Livin Fest 2026
      ref: e71
    - role: button
      name: Interested
      ref: e72
    - role: button
      name: Share this event
      ref: e73
    - role: button
      name: More
      ref: e74
      states: [collapsed]
    - role: link
      name: PÉTER BENCE
      ref: e75
    - role: button
      name: Interested
      ref: e76
      nth: 1
    - role: button
      name: Share this event
      ref: e77
      nth: 1
    - role: button
      name: More
      ref: e78
      nth: 1
      states: [collapsed]
    - role: link
      name: "BLACK WONDERWORLD 1:0"
      ref: e79
    - role: button
      name: Interested
      ref: e80
      nth: 2
    - role: button
      name: Share this event
      ref: e81
      nth: 2
    - role: button
      name: More
      ref: e82
      nth: 2
      states: [collapsed]
    - role: link
      name: Florent Pagny • Zénith, Amiens
      ref: e83
    - role: button
      name: Interested
      ref: e84
      nth: 3
    - role: button
      name: Share this event
      ref: e85
      nth: 3
    - role: button
      name: More
      ref: e86
      nth: 3
      states: [collapsed]
    - role: link
      name: Good Things Festival 2026 // Melbourne // Friday December 4 // Official Facebook Event
      ref: e87
    - role: button
      name: Interested
      ref: e88
      nth: 4
    - role: button
      name: Share this event
      ref: e89
      nth: 4
    - role: button
      name: More
      ref: e90
      nth: 4
      states: [collapsed]
    - role: link
      name: Good Things Festival 2026 // Brisbane // Sunday December 6 // Official Facebook Event
      ref: e91
    - role: button
      name: Interested
      ref: e92
      nth: 5
    - role: button
      name: Share this event
      ref: e93
      nth: 5
    - role: button
      name: More
      ref: e94
      nth: 5
      states: [collapsed]
    - role: link
      name: Celine Dion 2026 - Paris la Défense Arena
      ref: e95
    - role: button
      name: Interested
      ref: e96
      nth: 6
    - role: button
      name: Share this event
      ref: e97
      nth: 6
    - role: button
      name: More
      ref: e98
      nth: 6
      states: [collapsed]
    - role: link
      name: Hilary Duff | Perth
      ref: e99
    - role: button
      name: Interested
      ref: e100
      nth: 7
    - role: button
      name: Share this event
      ref: e101
      nth: 7
    - role: button
      name: More
      ref: e102
      nth: 7
      states: [collapsed]
    - role: link
      name: Hilary Duff | Melbourne
      ref: e103
    - role: button
      name: Interested
      ref: e104
      nth: 8
    - role: button
      name: Share this event
      ref: e105
      nth: 8
    - role: button
      name: More
      ref: e106
      nth: 8
      states: [collapsed]
    - role: link
      name: Alison Moyet - Songs of Yazoo, the minutes and Other
      ref: e107
    - role: button
      name: Interested
      ref: e108
      nth: 9
    - role: button
      name: Share this event
      ref: e109
      nth: 9
    - role: button
      name: More
      ref: e110
      nth: 9
      states: [collapsed]
    - role: button
      name: New message
      ref: e59
    - role: navigation
      name: Facebook
      ref: e111
    - role: navigation
      name: Account Controls and Settings
      ref: e112
    - role: navigation
      name: Events
      ref: e113
    - role: heading
      name: Search Results
      ref: e114
      level: 1
    - role: main
      name: Search results
      ref: e115
    - role: heading
      name: Notifications
      ref: e116
      level: 1
    - role: heading
      name: New
      ref: e117
      level: 2
    - role: heading
      name: Earlier
      ref: e118
      level: 2
```
{"type":"metadata","viewId":"1b70f9","title":"(4) Events | Facebook","url":"https://www.facebook.com/events/search/?q=Music%20%26%20Audio&sde=Abq6hpNmijm8kReC4KYmmDP0NuT4IxNliFRnd3vuRZUj8uh4BsVIK3dVq186DripYNQbuwiy5LR0V3y0W_iqLV_W&filters=eyJmaWx0ZXJfZXZlbnRzX2NhdGVnb3J5OjAiOiJ7XCJuYW1lXCI6XCJmaWx0ZXJfZXZlbnRzX2NhdGVnb3J5XCIsXCJhcmdzXCI6XCIxMDE1NTk5NDkyNDQzMDcyN1wifSJ9","locked":true}

### Turn 93 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"key":"Enter","viewId":"1b70f9"}
- mcpDetails: {"description":"Submit the Chattanooga live music search"}
- namespace: cursor-ide-browser
- toolName: browser_press_key

### Turn 94 (Function)
[tool_response]
Successfully pressed key: Enter (code: Enter)
{"type":"metadata","viewId":"1b70f9"}

### Turn 95 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"compact":true,"interactive":false,"viewId":"1b70f9"}
- mcpDetails: {"description":"Read Chattanooga live music search results"}
- namespace: cursor-ide-browser
- toolName: browser_snapshot

### Turn 96 (Function)
[tool_response]
### Action: snapshot
- Total refs: 57
- Interactive refs: 49
- Filter: compact mode
- Browser View ID: 1b70f9

### Page state
- Page URL: https://www.facebook.com/events/search/?q=Music%20%26%20Audio&sde=Abq6hpNmijm8kReC4KYmmDP0NuT4IxNliFRnd3vuRZUj8uh4BsVIK3dVq186DripYNQbuwiy5LR0V3y0W_iqLV_W&filters=eyJmaWx0ZXJfZXZlbnRzX2NhdGVnb3J5OjAiOiJ7XCJuYW1lXCI6XCJmaWx0ZXJfZXZlbnRzX2NhdGVnb3J5XCIsXCJhcmdzXCI6XCIxMDE1NTk5NDkyNDQzMDcyN1wifSJ9
- Page Title: (4) Events | Facebook
- Page Snapshot:
```yaml
- role: document
  name: (4) Events | Facebook
  ref: root
  children:
    - role: link
      name: Facebook
      ref: e0
    - role: combobox
      name: Search Facebook
      ref: e1
      placeholder: Search Facebook
      states: [collapsed]
    - role: button
      name: Facebook menu
      ref: e2
      states: [collapsed]
    - role: button
      name: Messenger
      ref: e3
      states: [collapsed]
    - role: button
      name: Notifications, 4 unread
      ref: e4
      states: [collapsed]
    - role: button
      name: Your profile
      ref: e5
      states: [collapsed]
    - role: link
      name: Events
      ref: e69
    - role: combobox
      name: Search events
      ref: e70
      value: live music Chattanooga
      placeholder: Search events
      states: [active, focused, expanded]
    - role: link
      name: This is Livin Fest 2026
      ref: e71
    - role: button
      name: Interested
      ref: e72
    - role: button
      name: Share this event
      ref: e73
    - role: button
      name: More
      ref: e74
      states: [collapsed]
    - role: link
      name: PÉTER BENCE
      ref: e75
    - role: button
      name: Interested
      ref: e76
      nth: 1
    - role: button
      name: Share this event
      ref: e77
      nth: 1
    - role: button
      name: More
      ref: e78
      nth: 1
      states: [collapsed]
    - role: link
      name: "BLACK WONDERWORLD 1:0"
      ref: e79
    - role: button
      name: Interested
      ref: e80
      nth: 2
    - role: button
      name: Share this event
      ref: e81
      nth: 2
    - role: button
      name: More
      ref: e82
      nth: 2
      states: [collapsed]
    - role: link
      name: Florent Pagny • Zénith, Amiens
      ref: e83
    - role: button
      name: Interested
      ref: e84
      nth: 3
    - role: button
      name: Share this event
      ref: e85
      nth: 3
    - role: button
      name: More
      ref: e86
      nth: 3
      states: [collapsed]
    - role: link
      name: Good Things Festival 2026 // Melbourne // Friday December 4 // Official Facebook Event
      ref: e87
    - role: button
      name: Interested
      ref: e88
      nth: 4
    - role: button
      name: Share this event
      ref: e89
      nth: 4
    - role: button
      name: More
      ref: e90
      nth: 4
      states: [collapsed]
    - role: link
      name: Good Things Festival 2026 // Brisbane // Sunday December 6 // Official Facebook Event
      ref: e91
    - role: button
      name: Interested
      ref: e92
      nth: 5
    - role: button
      name: Share this event
      ref: e93
      nth: 5
    - role: button
      name: More
      ref: e94
      nth: 5
      states: [collapsed]
    - role: link
      name: Celine Dion 2026 - Paris la Défense Arena
      ref: e95
    - role: button
      name: Interested
      ref: e96
      nth: 6
    - role: button
      name: Share this event
      ref: e97
      nth: 6
    - role: button
      name: More
      ref: e98
      nth: 6
      states: [collapsed]
    - role: link
      name: Hilary Duff | Perth
      ref: e99
    - role: button
      name: Interested
      ref: e100
      nth: 7
    - role: button
      name: Share this event
      ref: e101
      nth: 7
    - role: button
      name: More
      ref: e102
      nth: 7
      states: [collapsed]
    - role: link
      name: Hilary Duff | Melbourne
      ref: e103
    - role: button
      name: Interested
      ref: e104
      nth: 8
    - role: button
      name: Share this event
      ref: e105
      nth: 8
    - role: button
      name: More
      ref: e106
      nth: 8
      states: [collapsed]
    - role: link
      name: Alison Moyet - Songs of Yazoo, the minutes and Other
      ref: e107
    - role: button
      name: Interested
      ref: e108
      nth: 9
    - role: button
      name: Share this event
      ref: e109
      nth: 9
    - role: button
      name: More
      ref: e110
      nth: 9
      states: [collapsed]
    - role: button
      name: New message
      ref: e59
    - role: navigation
      name: Facebook
      ref: e111
    - role: navigation
      name: Account Controls and Settings
      ref: e112
    - role: navigation
      name: Events
      ref: e113
    - role: heading
      name: Search Results
      ref: e114
      level: 1
    - role: main
      name: Search results
      ref: e115
    - role: heading
      name: Notifications
      ref: e116
      level: 1
    - role: heading
      name: New
      ref: e117
      level: 2
    - role: heading
      name: Earlier
      ref: e118
      level: 2
```
{"type":"metadata","viewId":"1b70f9","title":"(4) Events | Facebook","url":"https://www.facebook.com/events/search/?q=Music%20%26%20Audio&sde=Abq6hpNmijm8kReC4KYmmDP0NuT4IxNliFRnd3vuRZUj8uh4BsVIK3dVq186DripYNQbuwiy5LR0V3y0W_iqLV_W&filters=eyJmaWx0ZXJfZXZlbnRzX2NhdGVnb3J5OjAiOiJ7XCJuYW1lXCI6XCJmaWx0ZXJfZXZlbnRzX2NhdGVnb3J5XCIsXCJhcmdzXCI6XCIxMDE1NTk5NDkyNDQzMDcyN1wifSJ9","locked":true}

### Turn 97 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.facebook.com/events/search/?q=live%20music%20Chattanooga","viewId":"1b70f9"}
- mcpDetails: {"description":"Open a Chattanooga live music events search"}
- namespace: cursor-ide-browser
- toolName: browser_navigate

### Turn 98 (Function)
[tool_response]
### Action: snapshot
- Total refs: 44
- Interactive refs: 36
- Browser View ID: 1b70f9

### Page state
- Page URL: https://www.facebook.com/events/search/?q=live%20music%20Chattanooga
- Page Title: (3) Events | Facebook
- Page Snapshot:
```yaml
- role: document
  name: (3) Events | Facebook
  ref: root
  children:
    - role: link
      name: Facebook
      ref: e0
    - role: combobox
      name: Search Facebook
      ref: e1
      placeholder: Search Facebook
      states: [collapsed]
    - role: button
      name: Facebook menu
      ref: e2
      states: [collapsed]
    - role: button
      name: Messenger
      ref: e3
      states: [collapsed]
    - role: button
      name: Notifications, 3 unread
      ref: e4
      states: [collapsed]
    - role: button
      name: Your profile
      ref: e5
      states: [collapsed]
    - role: link
      name: Events
      ref: e6
    - role: combobox
      name: Search events
      ref: e7
      value: live music Chattanooga
      placeholder: Search events
      states: [collapsed]
    - role: combobox
      name: Location
      ref: e8
      placeholder: Location
      states: [collapsed]
    - role: button
      name: Dates
      ref: e9
      states: [collapsed]
    - role: button
      name: Categories
      ref: e10
      states: [collapsed]
    - role: link
      name: Magic Birds Live at The Woodshop
      ref: e11
    - role: button
      name: Interested
      ref: e12
    - role: button
      name: Share this event
      ref: e13
    - role: button
      name: More
      ref: e14
      states: [collapsed]
    - role: link
      name: Thomas Cassell & Tim Stafford Live at The Woodshop
      ref: e15
    - role: button
      name: Interested
      ref: e16
      nth: 1
    - role: button
      name: Share this event
      ref: e17
      nth: 1
    - role: button
      name: More
      ref: e18
      nth: 1
      states: [collapsed]
    - role: link
      name: IBMA Bluegrass Live!®
      ref: e19
    - role: button
      name: Interested
      ref: e20
      nth: 2
    - role: button
      name: Share this event
      ref: e21
      nth: 2
    - role: button
      name: More
      ref: e22
      nth: 2
      states: [collapsed]
    - role: link
      name: "Dizgo: Innerstate Album Release Party at Asheville Music Hall | 10/9"
      ref: e23
    - role: button
      name: Interested
      ref: e24
      nth: 3
    - role: button
      name: Share this event
      ref: e25
      nth: 3
    - role: button
      name: More
      ref: e26
      nth: 3
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e27
    - role: button
      name: Interested
      ref: e28
      nth: 4
    - role: button
      name: Share this event
      ref: e29
      nth: 4
    - role: button
      name: More
      ref: e30
      nth: 4
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e31
      nth: 1
    - role: button
      name: Interested
      ref: e32
      nth: 5
    - role: button
      name: Share this event
      ref: e33
      nth: 5
    - role: button
      name: More
      ref: e34
      nth: 5
      states: [collapsed]
    - role: button
      name: New message
      ref: e35
    - role: navigation
      name: Facebook
      ref: e36
    - role: navigation
      name: Account Controls and Settings
      ref: e37
    - role: navigation
      name: Events
      ref: e38
    - role: heading
      name: Search Results
      ref: e39
      level: 1
    - role: main
      name: Search results
      ref: e40
    - role: heading
      name: Notifications
      ref: e41
      level: 1
    - role: heading
      name: New
      ref: e42
      level: 2
    - role: heading
      name: Earlier
      ref: e43
      level: 2
```
{"type":"metadata","viewId":"1b70f9","title":"(3) Events | Facebook","url":"https://www.facebook.com/events/search/?q=live%20music%20Chattanooga","locked":true}

### Turn 99 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"element":"Dates filter","ref":"e9","viewId":"1b70f9"}
- mcpDetails: {"description":"Open the date filter on Facebook events"}
- namespace: cursor-ide-browser
- toolName: browser_click

### Turn 100 (Function)
[tool_response]
### Action: click
- Click type: single-click
- Button: left
- Browser View ID: 1b70f9

### Page state
- Page URL: https://www.facebook.com/events/search/?q=live%20music%20Chattanooga
- Page Title: (3) Events | Facebook
- Page Snapshot:
```yaml
- role: document
  name: (3) Events | Facebook
  ref: root
  children:
    - role: link
      name: Facebook
      ref: e0
    - role: combobox
      name: Search Facebook
      ref: e1
      placeholder: Search Facebook
      states: [collapsed]
    - role: button
      name: Facebook menu
      ref: e2
      states: [collapsed]
    - role: button
      name: Messenger
      ref: e3
      states: [collapsed]
    - role: button
      name: Notifications, 3 unread
      ref: e4
      states: [collapsed]
    - role: button
      name: Your profile
      ref: e5
      states: [collapsed]
    - role: link
      name: Events
      ref: e6
    - role: combobox
      name: Search events
      ref: e7
      value: live music Chattanooga
      placeholder: Search events
      states: [collapsed]
    - role: combobox
      name: Location
      ref: e8
      placeholder: Location
      states: [collapsed]
    - role: button
      name: Dates Reset
      ref: e9
      states: [active, focused, expanded]
    - role: button
      name: Reset
      ref: e44
    - role: checkbox
      name: Today
      ref: e45
    - role: checkbox
      name: Today
      ref: e46
      nth: 1
    - role: checkbox
      name: Tomorrow
      ref: e47
    - role: checkbox
      name: Tomorrow
      ref: e48
      nth: 1
    - role: checkbox
      name: This week
      ref: e49
    - role: checkbox
      name: This week
      ref: e50
      nth: 1
    - role: checkbox
      name: This weekend
      ref: e51
    - role: checkbox
      name: This weekend
      ref: e52
      nth: 1
    - role: checkbox
      name: Next week
      ref: e53
    - role: checkbox
      name: Next week
      ref: e54
      nth: 1
    - role: checkbox
      name: Next weekend
      ref: e55
    - role: checkbox
      name: Next weekend
      ref: e56
      nth: 1
    - role: checkbox
      name: In the next month
      ref: e57
    - role: checkbox
      name: In the next month
      ref: e58
      nth: 1
    - role: checkbox
      name: Choose Date
      ref: e59
    - role: checkbox
      name: Choose Date
      ref: e60
      nth: 1
    - role: button
      name: Categories
      ref: e10
      states: [collapsed]
    - role: link
      name: Magic Birds Live at The Woodshop
      ref: e11
    - role: button
      name: Interested
      ref: e12
    - role: button
      name: Share this event
      ref: e13
    - role: button
      name: More
      ref: e14
      states: [collapsed]
    - role: link
      name: Thomas Cassell & Tim Stafford Live at The Woodshop
      ref: e15
    - role: button
      name: Interested
      ref: e16
      nth: 1
    - role: button
      name: Share this event
      ref: e17
      nth: 1
    - role: button
      name: More
      ref: e18
      nth: 1
      states: [collapsed]
    - role: link
      name: IBMA Bluegrass Live!®
      ref: e19
    - role: button
      name: Interested
      ref: e20
      nth: 2
    - role: button
      name: Share this event
      ref: e21
      nth: 2
    - role: button
      name: More
      ref: e22
      nth: 2
      states: [collapsed]
    - role: link
      name: "Dizgo: Innerstate Album Release Party at Asheville Music Hall | 10/9"
      ref: e23
    - role: button
      name: Interested
      ref: e24
      nth: 3
    - role: button
      name: Share this event
      ref: e25
      nth: 3
    - role: button
      name: More
      ref: e26
      nth: 3
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e27
    - role: button
      name: Interested
      ref: e28
      nth: 4
    - role: button
      name: Share this event
      ref: e29
      nth: 4
    - role: button
      name: More
      ref: e30
      nth: 4
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e31
      nth: 1
    - role: button
      name: Interested
      ref: e32
      nth: 5
    - role: button
      name: Share this event
      ref: e33
      nth: 5
    - role: button
      name: More
      ref: e34
      nth: 5
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e61
      nth: 2
    - role: button
      name: Interested
      ref: e62
      nth: 6
    - role: button
      name: Share this event
      ref: e63
      nth: 6
    - role: button
      name: More
      ref: e64
      nth: 6
      states: [collapsed]
    - role: link
      name: "LIVE MUSIC: Dalton Dailey & Will Finley-Smith"
      ref: e65
    - role: button
      name: Interested
      ref: e66
      nth: 7
    - role: button
      name: Share this event
      ref: e67
      nth: 7
    - role: button
      name: More
      ref: e68
      nth: 7
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e69
      nth: 3
    - role: button
      name: Interested
      ref: e70
      nth: 8
    - role: button
      name: Share this event
      ref: e71
      nth: 8
    - role: button
      name: More
      ref: e72
      nth: 8
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e73
      nth: 4
    - role: button
      name: Interested
      ref: e74
      nth: 9
    - role: button
      name: Share this event
      ref: e75
      nth: 9
    - role: button
      name: More
      ref: e76
      nth: 9
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e77
      nth: 5
    - role: button
      name: Interested
      ref: e78
      nth: 10
    - role: button
      name: Share this event
      ref: e79
      nth: 10
    - role: button
      name: More
      ref: e80
      nth: 10
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e81
      nth: 6
    - role: button
      name: Interested
      ref: e82
      nth: 11
    - role: button
      name: Share this event
      ref: e83
      nth: 11
    - role: button
      name: More
      ref: e84
      nth: 11
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e85
      nth: 7
    - role: button
      name: Interested
      ref: e86
      nth: 12
    - role: button
      name: Share this event
      ref: e87
      nth: 12
    - role: button
      name: More
      ref: e88
      nth: 12
      states: [collapsed]
    - role: link
      name: Sonic Live In Concert
      ref: e89
    - role: button
      name: Interested
      ref: e90
      nth: 13
    - role: button
      name: Share this event
      ref: e91
      nth: 13
    - role: button
      name: More
      ref: e92
      nth: 13
      states: [collapsed]
    - role: button
      name: New message
      ref: e35
    - role: navigation
      name: Facebook
      ref: e36
    - role: navigation
      name: Account Controls and Settings
      ref: e37
    - role: navigation
      name: Events
      ref: e38
    - role: heading
      name: Search Results
      ref: e39
      level: 1
    - role: main
      name: Search results
      ref: e40
    - role: heading
      name: Notifications
      ref: e41
      level: 1
    - role: heading
      name: New
      ref: e42
      level: 2
    - role: heading
      name: Earlier
      ref: e43
      level: 2
```
{"type":"metadata","viewId":"1b70f9","title":"(3) Events | Facebook","url":"https://www.facebook.com/events/search/?q=live%20music%20Chattanooga","locked":true}

### Turn 101 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"element":"Today date checkbox","ref":"e45","viewId":"1b70f9"}
- mcpDetails: {"description":"Limit Facebook events to today"}
- namespace: cursor-ide-browser
- toolName: browser_click

### Turn 102 (Function)
[tool_response]
### Action: click
- Click type: single-click
- Button: left
- Browser View ID: 1b70f9

### Page state
- Page URL: https://www.facebook.com/events/search?q=live%20music%20Chattanooga&filters=eyJmaWx0ZXJfZXZlbnRzX2RhdGVfcmFuZ2U6MCI6IntcIm5hbWVcIjpcImZpbHRlcl9ldmVudHNfZGF0ZVwiLFwiYXJnc1wiOlwiMjAyNi0xMC0wOVwifSJ9
- Page Title: (3) Events | Facebook
- Page Snapshot:
```yaml
- role: document
  name: (3) Events | Facebook
  ref: root
  children:
    - role: link
      name: Facebook
      ref: e0
    - role: combobox
      name: Search Facebook
      ref: e1
      placeholder: Search Facebook
      states: [collapsed]
    - role: button
      name: Facebook menu
      ref: e2
      states: [collapsed]
    - role: button
      name: Messenger
      ref: e3
      states: [collapsed]
    - role: button
      name: Notifications, 3 unread
      ref: e4
      states: [collapsed]
    - role: button
      name: Your profile
      ref: e5
      states: [collapsed]
    - role: link
      name: Events
      ref: e6
    - role: combobox
      name: Search events
      ref: e7
      value: live music Chattanooga
      placeholder: Search events
      states: [collapsed]
    - role: combobox
      name: Location
      ref: e8
      placeholder: Location
      states: [collapsed]
    - role: button
      name: Dates Reset
      ref: e9
      states: [expanded]
    - role: button
      name: Reset
      ref: e44
    - role: checkbox
      name: Today
      ref: e45
      states: [active, focused, checked]
    - role: checkbox
      name: Today
      ref: e46
      nth: 1
      states: [checked]
    - role: checkbox
      name: Tomorrow
      ref: e47
    - role: checkbox
      name: Tomorrow
      ref: e48
      nth: 1
    - role: checkbox
      name: This week
      ref: e49
    - role: checkbox
      name: This week
      ref: e50
      nth: 1
    - role: checkbox
      name: This weekend
      ref: e51
    - role: checkbox
      name: This weekend
      ref: e52
      nth: 1
    - role: checkbox
      name: Next week
      ref: e53
    - role: checkbox
      name: Next week
      ref: e54
      nth: 1
    - role: checkbox
      name: Next weekend
      ref: e55
    - role: checkbox
      name: Next weekend
      ref: e56
      nth: 1
    - role: checkbox
      name: In the next month
      ref: e57
    - role: checkbox
      name: In the next month
      ref: e58
      nth: 1
    - role: checkbox
      name: Choose Date
      ref: e59
    - role: checkbox
      name: Choose Date
      ref: e60
      nth: 1
    - role: button
      name: Categories
      ref: e10
      states: [collapsed]
    - role: button
      name: New message
      ref: e35
    - role: navigation
      name: Facebook
      ref: e36
    - role: navigation
      name: Account Controls and Settings
      ref: e37
    - role: navigation
      name: Events
      ref: e38
    - role: heading
      name: Search Results
      ref: e39
      level: 1
    - role: main
      name: Search results
      ref: e40
    - role: heading
      name: Notifications
      ref: e41
      level: 1
    - role: heading
      name: New
      ref: e42
      level: 2
    - role: heading
      name: Earlier
      ref: e43
      level: 2
```
{"type":"metadata","viewId":"1b70f9","title":"(3) Events | Facebook","url":"https://www.facebook.com/events/search?q=live%20music%20Chattanooga&filters=eyJmaWx0ZXJfZXZlbnRzX2RhdGVfcmFuZ2U6MCI6IntcIm5hbWVcIjpcImZpbHRlcl9ldmVudHNfZGF0ZVwiLFwiYXJnc1wiOlwiMjAyNi0xMC0wOVwifSJ9","locked":true}

### Turn 103 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"key":"Escape","viewId":"1b70f9"}
- mcpDetails: {"description":"Close the date menu to see tonight's results"}
- namespace: cursor-ide-browser
- toolName: browser_press_key

### Turn 104 (Function)
[tool_response]
Successfully pressed key: Escape (code: Escape)
{"type":"metadata","viewId":"1b70f9"}

### Turn 105 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"take_screenshot_afterwards":true,"viewId":"1b70f9"}
- mcpDetails: {"description":"Read tonight's Chattanooga live music results"}
- namespace: cursor-ide-browser
- toolName: browser_snapshot

### Turn 106 (Function)
[tool_response]
### Action: snapshot
- Total refs: 93
- Interactive refs: 85
- Browser View ID: 1b70f9

### Page state
- Page URL: https://www.facebook.com/events/search?q=live%20music%20Chattanooga&filters=eyJmaWx0ZXJfZXZlbnRzX2RhdGVfcmFuZ2U6MCI6IntcIm5hbWVcIjpcImZpbHRlcl9ldmVudHNfZGF0ZVwiLFwiYXJnc1wiOlwiMjAyNi0xMC0wOVwifSJ9
- Page Title: (3) Events | Facebook
- Page Snapshot:
```yaml
- role: document
  name: (3) Events | Facebook
  ref: root
  children:
    - role: link
      name: Facebook
      ref: e0
    - role: combobox
      name: Search Facebook
      ref: e1
      placeholder: Search Facebook
      states: [collapsed]
    - role: button
      name: Facebook menu
      ref: e2
      states: [collapsed]
    - role: button
      name: Messenger
      ref: e3
      states: [collapsed]
    - role: button
      name: Notifications, 3 unread
      ref: e4
      states: [collapsed]
    - role: button
      name: Your profile
      ref: e5
      states: [collapsed]
    - role: link
      name: Events
      ref: e6
    - role: combobox
      name: Search events
      ref: e7
      value: live music Chattanooga
      placeholder: Search events
      states: [collapsed]
    - role: combobox
      name: Location
      ref: e8
      placeholder: Location
      states: [collapsed]
    - role: button
      name: Dates Reset
      ref: e9
      states: [expanded]
    - role: button
      name: Reset
      ref: e44
    - role: checkbox
      name: Today
      ref: e45
      states: [checked]
    - role: checkbox
      name: Today
      ref: e46
      nth: 1
      states: [checked]
    - role: checkbox
      name: Tomorrow
      ref: e47
    - role: checkbox
      name: Tomorrow
      ref: e48
      nth: 1
    - role: checkbox
      name: This week
      ref: e49
    - role: checkbox
      name: This week
      ref: e50
      nth: 1
    - role: checkbox
      name: This weekend
      ref: e51
    - role: checkbox
      name: This weekend
      ref: e52
      nth: 1
    - role: checkbox
      name: Next week
      ref: e53
    - role: checkbox
      name: Next week
      ref: e54
      nth: 1
    - role: checkbox
      name: Next weekend
      ref: e55
    - role: checkbox
      name: Next weekend
      ref: e56
      nth: 1
    - role: checkbox
      name: In the next month
      ref: e57
    - role: checkbox
      name: In the next month
      ref: e58
      nth: 1
    - role: checkbox
      name: Choose Date
      ref: e59
    - role: checkbox
      name: Choose Date
      ref: e60
      nth: 1
    - role: button
      name: Categories
      ref: e10
      states: [collapsed]
    - role: link
      name: "Dizgo: Innerstate Album Release Party at Asheville Music Hall | 10/9"
      ref: e61
      states: [active, focused]
    - role: button
      name: Interested
      ref: e62
    - role: button
      name: Share this event
      ref: e63
    - role: button
      name: More
      ref: e64
      states: [collapsed]
    - role: link
      name: Live Music at Rally Point Grille
      ref: e65
    - role: button
      name: Interested
      ref: e66
      nth: 1
    - role: button
      name: Share this event
      ref: e67
      nth: 1
    - role: button
      name: More
      ref: e68
      nth: 1
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e69
    - role: button
      name: Interested
      ref: e70
      nth: 2
    - role: button
      name: Share this event
      ref: e71
      nth: 2
    - role: button
      name: More
      ref: e72
      nth: 2
      states: [collapsed]
    - role: link
      name: The Dennis Lee Band Opens Live at the Gatlinburg Craftsmen's Fair
      ref: e73
    - role: button
      name: Interested
      ref: e74
      nth: 3
    - role: button
      name: Share this event
      ref: e75
      nth: 3
    - role: button
      name: More
      ref: e76
      nth: 3
      states: [collapsed]
    - role: link
      name: Fish Fry Fridays | Caribbean Seafood, Live Music & Outdoor Vibes
      ref: e77
    - role: button
      name: Interested
      ref: e78
      nth: 4
    - role: button
      name: Share this event
      ref: e79
      nth: 4
    - role: button
      name: More
      ref: e80
      nth: 4
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e81
      nth: 1
    - role: button
      name: Interested
      ref: e82
      nth: 5
    - role: button
      name: Share this event
      ref: e83
      nth: 5
    - role: button
      name: More
      ref: e84
      nth: 5
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e85
      nth: 2
    - role: button
      name: Interested
      ref: e86
      nth: 6
    - role: button
      name: Share this event
      ref: e87
      nth: 6
    - role: button
      name: More
      ref: e88
      nth: 6
      states: [collapsed]
    - role: link
      name: Live Music On The Rocks
      ref: e89
    - role: button
      name: Interested
      ref: e90
      nth: 7
    - role: button
      name: Share this event
      ref: e91
      nth: 7
    - role: button
      name: More
      ref: e92
      nth: 7
      states: [collapsed]
    - role: link
      name: Live Music at The Mill - Cody King
      ref: e93
    - role: button
      name: Interested
      ref: e94
      nth: 8
    - role: button
      name: Share this event
      ref: e95
      nth: 8
    - role: button
      name: More
      ref: e96
      nth: 8
      states: [collapsed]
    - role: link
      name: Nathan Parris Live @ MMH
      ref: e97
    - role: button
      name: Interested
      ref: e98
      nth: 9
    - role: button
      name: Share this event
      ref: e99
      nth: 9
    - role: button
      name: More
      ref: e100
      nth: 9
      states: [collapsed]
    - role: link
      name: Crab Legs and Live Music
      ref: e101
    - role: button
      name: Interested
      ref: e102
      nth: 10
    - role: button
      name: Share this event
      ref: e103
      nth: 10
    - role: button
      name: More
      ref: e104
      nth: 10
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e105
      nth: 3
    - role: button
      name: Interested
      ref: e106
      nth: 11
    - role: button
      name: Share this event
      ref: e107
      nth: 11
    - role: button
      name: More
      ref: e108
      nth: 11
      states: [collapsed]
    - role: link
      name: Southern Vantage LIVE at Marina Station
      ref: e109
    - role: button
      name: Interested
      ref: e110
      nth: 12
    - role: button
      name: Share this event
      ref: e111
      nth: 12
    - role: button
      name: More
      ref: e112
      nth: 12
      states: [collapsed]
    - role: link
      name: "Roadhand Roundup: LIVE ORIGINAL COUNTRY MUSIC - 3 Band Bill"
      ref: e113
    - role: button
      name: Interested
      ref: e114
      nth: 13
    - role: button
      name: Share this event
      ref: e115
      nth: 13
    - role: button
      name: More
      ref: e116
      nth: 13
      states: [collapsed]
    - role: button
      name: New message
      ref: e35
    - role: navigation
      name: Facebook
      ref: e36
    - role: navigation
      name: Account Controls and Settings
      ref: e37
    - role: navigation
      name: Events
      ref: e38
    - role: heading
      name: Search Results
      ref: e39
      level: 1
    - role: main
      name: Search results
      ref: e40
    - role: heading
      name: Notifications
      ref: e41
      level: 1
    - role: heading
      name: New
      ref: e42
      level: 2
    - role: heading
      name: Earlier
      ref: e43
      level: 2
```
{"type":"metadata","viewId":"1b70f9","title":"(3) Events | Facebook","url":"https://www.facebook.com/events/search?q=live%20music%20Chattanooga&filters=eyJmaWx0ZXJfZXZlbnRzX2RhdGVfcmFuZ2U6MCI6IntcIm5hbWVcIjpcImZpbHRlcl9ldmVudHNfZGF0ZVwiLFwiYXJnc1wiOlwiMjAyNi0xMC0wOVwifSJ9","locked":true}

### Turn 107 (Assistant)
[tool_request: GetDynamicTools]
- namespace: cursor-ide-browser
- toolName: browser_cdp
[tool_request: GetDynamicTools]
- namespace: cursor-ide-browser
- toolName: browser_scroll

### Turn 108 (Function)
[tool_response]
{"tool":"browser_cdp","description":"Send a Chrome DevTools Protocol command to the target browser tab. Do not use CDP Input.* methods; use dedicated browser tools for clicks, text input, key presses, scrolling, and drag-and-drop. Browser-wide, storage, cookie, permission, download, target-management, and system-level commands are denied.","inputSchema":{"type":"object","properties":{"method":{"type":"string","description":"CDP method name, for example Runtime.evaluate, DOM.getDocument, Profiler.start, or Performance.getMetrics."},"params":{"type":"object","description":"CDP params object. Omit or pass {} when the command takes no params."},"viewId":{"type":"string","description":"Target browser tab ID. If omitted, uses the last interacted tab."},"take_screenshot_afterwards":{"type":"boolean","description":"When true, takes a screenshot after the CDP command completes. Defaults to false."}},"required":["method"]}}

### Turn 109 (Function)
[tool_response]
{"tool":"browser_scroll","description":"Scroll the page, a scrollable container, or an element into view. Use this instead of CDP Input.* wheel events.","inputSchema":{"type":"object","properties":{"ref":{"type":"string","description":"Optional element ref from browser_snapshot."},"direction":{"type":"string","enum":["up","down","left","right"],"description":"Scroll direction."},"amount":{"type":"number","description":"Scroll amount in pixels. Defaults to 300."},"deltaX":{"type":"number","description":"Explicit horizontal scroll delta."},"deltaY":{"type":"number","description":"Explicit vertical scroll delta."},"scrollIntoView":{"type":"boolean","description":"When true, scroll the ref into view."},"viewId":{"type":"string","description":"Target browser tab ID. If omitted, uses the last interacted tab."},"take_screenshot_afterwards":{"type":"boolean","description":"When true, takes a screenshot after scrolling completes. Defaults to false."}},"required":[]}}

### Turn 110 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"method":"Runtime.evaluate","params":{"expression":"(() => {\n  const links = [...document.querySelectorAll('a[href*=\"/events/\"]')];\n  const out = [];\n  const seen = new Set();\n  for (const a of links) {\n    const href = a.href.split('?')[0];\n    if (seen.has(href)) continue;\n    const text = (a.innerText || '').replace(/\\s+/g, ' ').trim();\n    if (!text || text.length < 3) continue;\n    seen.add(href);\n    out.push({text: text.slice(0, 300), href});\n  }\n  return out.slice(0, 40);\n})()","returnByValue":true},"viewId":"1b70f9"}
- mcpDetails: {"description":"Extract event titles and links from the Facebook results"}
- namespace: cursor-ide-browser
- toolName: browser_cdp
[tool_request: CallDynamicTool]
- arguments: {"element":"Location filter","ref":"e8","viewId":"1b70f9"}
- mcpDetails: {"description":"Open the location filter to set Chattanooga"}
- namespace: cursor-ide-browser
- toolName: browser_click

### Turn 111 (Function)
[tool_response]
{
  "result": {
    "type": "object",
    "value": [
      {
        "href": "https://www.facebook.com/events/",
        "text": "Events"
      },
      {
        "href": "https://www.facebook.com/events/2070373730540921/",
        "text": "Today at 10 PM Dizgo: Innerstate Album Release Party at Asheville Music Hall | 10/9 31 Patton Avenue Asheville, NC 28801-3314 Interested Share Ryan is interested"
      },
      {
        "href": "https://www.facebook.com/events/1229586185420468/",
        "text": "Fri, Oct 9 at 6 PM and 12 more Live Music at Rally Point Grille 96 Craig St. Suite 107, 30540 Interested Share 85 interested · 1 going"
      },
      {
        "href": "https://www.facebook.com/events/982602977803915/",
        "text": "Fri, Oct 9 at 8 PM EDT and 1 more Live Music 1500 S Main, St. Charles, MO, United States, Missouri 63303 Interested Share 288 interested · 1 going"
      },
      {
        "href": "https://www.facebook.com/events/991132186935271/",
        "text": "Happening now The Dennis Lee Band Opens Live at the Gatlinburg Craftsmen's Fair Gatlinburg Convention Center, 234 Airport Road, Gatlinburg, TN, United States, Tennessee 37738 Interested Share 23 interested · 1 going"
      },
      {
        "href": "https://www.facebook.com/events/1354720652851027/",
        "text": "Happening now Fish Fry Fridays | Caribbean Seafood, Live Music & Outdoor Vibes 962 murphy ave Sw, Atlanta, GA, United States, Georgia 30310 Interested Share 189 interested · 1 going"
      },
      {
        "href": "https://www.facebook.com/events/901969082446189/",
        "text": "Sun, Nov 15 at 3 PM Live Music 1850 Heritage Walk, 30004 Interested Share 5 interested · 1 going"
      },
      {
        "href": "https://www.facebook.com/events/4597850797113830/",
        "text": "Sat, Oct 10 at 6 PM and 11 more Live Music 169 S. Church St., Canton, GA, United States, Georgia 30114 Interested Share 112 interested · 1 going"
      },
      {
        "href": "https://www.facebook.com/events/1327609652878914/",
        "text": "Today at 6 PM Live Music On The Rocks 418 Old SR 46, Nashville, IN, United States, Indiana 47448 Interested Share 81 interested · 10 going"
      },
      {
        "href": "https://www.facebook.com/events/1249785837038060/",
        "text": "Today at 5 PM Live Music at The Mill - Cody King 3672 Newport Rd, Blue Ridge, GA Interested Share 6 interested · 1 going"
      },
      {
        "href": "https://www.facebook.com/events/1473935321070570/",
        "text": "Today at 6 PM Nathan Parris Live @ MMH 3300 East 1st Street, Blue Ridge, GA Interested Share 10 interested · 2 going"
      },
      {
        "href": "https://www.facebook.com/events/3058819427641593/",
        "text": "Thu, Oct 15 at 4 PM and 33 more Crab Legs and Live Music 9716 Hecksher Dr, Jacksonville, FL Interested Share 635 interested · 1 going"
      },
      {
        "href": "https://www.facebook.com/events/1515704750555699/",
        "text": "Today at 6 PM Live Music 5474 North State Route 48, Lebanon, OH, United States, Ohio 45036 Interested Share 61 interested · 2 going"
      },
      {
        "href": "https://www.facebook.com/events/1520170756535963/",
        "text": "Today at 7 PM Southern Vantage LIVE at Marina Station 3399 US Hwy 76 W, Hiawassee, GA, United States, Georgia 30546 Interested Share 5 interested · 1 going"
      },
      {
        "href": "https://www.facebook.com/events/1640589183882741/",
        "text": "Wed, Nov 4 at 8 PM and 1 more Roadhand Roundup: LIVE ORIGINAL COUNTRY MUSIC - 3 Band Bill 529 Interested Share 80 interested · 1 going"
      },
      {
        "href": "https://www.facebook.com/events/birthdays/",
        "text": "UnreadIt's Katarina Carraway's birthday today. Help her celebrate!7h"
      }
    ]
  }
}
{"type":"metadata","viewId":"1b70f9"}

### Turn 112 (Function)
[tool_response]
### Action: click
- Click type: single-click
- Button: left
- Browser View ID: 1b70f9

### Page state
- Page URL: https://www.facebook.com/events/search?q=live%20music%20Chattanooga&filters=eyJmaWx0ZXJfZXZlbnRzX2RhdGVfcmFuZ2U6MCI6IntcIm5hbWVcIjpcImZpbHRlcl9ldmVudHNfZGF0ZVwiLFwiYXJnc1wiOlwiMjAyNi0xMC0wOVwifSJ9
- Page Title: (3) Events | Facebook
- Page Snapshot:
```yaml
- role: document
  name: (3) Events | Facebook
  ref: root
  children:
    - role: link
      name: Facebook
      ref: e0
    - role: combobox
      name: Search Facebook
      ref: e1
      placeholder: Search Facebook
      states: [collapsed]
    - role: button
      name: Facebook menu
      ref: e2
      states: [collapsed]
    - role: button
      name: Messenger
      ref: e3
      states: [collapsed]
    - role: button
      name: Notifications, 3 unread
      ref: e4
      states: [collapsed]
    - role: button
      name: Your profile
      ref: e5
      states: [collapsed]
    - role: link
      name: Events
      ref: e6
    - role: combobox
      name: Search events
      ref: e7
      value: live music Chattanooga
      placeholder: Search events
      states: [collapsed]
    - role: combobox
      name: Location
      ref: e8
      placeholder: Location
      states: [active, focused, expanded]
    - role: button
      name: Dates Reset
      ref: e9
      states: [expanded]
    - role: button
      name: Reset
      ref: e44
    - role: checkbox
      name: Today
      ref: e45
      states: [checked]
    - role: checkbox
      name: Today
      ref: e46
      nth: 1
      states: [checked]
    - role: checkbox
      name: Tomorrow
      ref: e47
    - role: checkbox
      name: Tomorrow
      ref: e48
      nth: 1
    - role: checkbox
      name: This week
      ref: e49
    - role: checkbox
      name: This week
      ref: e50
      nth: 1
    - role: checkbox
      name: This weekend
      ref: e51
    - role: checkbox
      name: This weekend
      ref: e52
      nth: 1
    - role: checkbox
      name: Next week
      ref: e53
    - role: checkbox
      name: Next week
      ref: e54
      nth: 1
    - role: checkbox
      name: Next weekend
      ref: e55
    - role: checkbox
      name: Next weekend
      ref: e56
      nth: 1
    - role: checkbox
      name: In the next month
      ref: e57
    - role: checkbox
      name: In the next month
      ref: e58
      nth: 1
    - role: checkbox
      name: Choose Date
      ref: e59
    - role: checkbox
      name: Choose Date
      ref: e60
      nth: 1
    - role: button
      name: Categories
      ref: e10
      states: [collapsed]
    - role: link
      name: "Dizgo: Innerstate Album Release Party at Asheville Music Hall | 10/9"
      ref: e61
    - role: button
      name: Interested
      ref: e62
    - role: button
      name: Share this event
      ref: e63
    - role: button
      name: More
      ref: e64
      states: [collapsed]
    - role: link
      name: Live Music at Rally Point Grille
      ref: e65
    - role: button
      name: Interested
      ref: e66
      nth: 1
    - role: button
      name: Share this event
      ref: e67
      nth: 1
    - role: button
      name: More
      ref: e68
      nth: 1
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e69
    - role: button
      name: Interested
      ref: e70
      nth: 2
    - role: button
      name: Share this event
      ref: e71
      nth: 2
    - role: button
      name: More
      ref: e72
      nth: 2
      states: [collapsed]
    - role: link
      name: The Dennis Lee Band Opens Live at the Gatlinburg Craftsmen's Fair
      ref: e73
    - role: button
      name: Interested
      ref: e74
      nth: 3
    - role: button
      name: Share this event
      ref: e75
      nth: 3
    - role: button
      name: More
      ref: e76
      nth: 3
      states: [collapsed]
    - role: link
      name: Fish Fry Fridays | Caribbean Seafood, Live Music & Outdoor Vibes
      ref: e77
    - role: button
      name: Interested
      ref: e78
      nth: 4
    - role: button
      name: Share this event
      ref: e79
      nth: 4
    - role: button
      name: More
      ref: e80
      nth: 4
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e81
      nth: 1
    - role: button
      name: Interested
      ref: e82
      nth: 5
    - role: button
      name: Share this event
      ref: e83
      nth: 5
    - role: button
      name: More
      ref: e84
      nth: 5
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e85
      nth: 2
    - role: button
      name: Interested
      ref: e86
      nth: 6
    - role: button
      name: Share this event
      ref: e87
      nth: 6
    - role: button
      name: More
      ref: e88
      nth: 6
      states: [collapsed]
    - role: link
      name: Live Music On The Rocks
      ref: e89
    - role: button
      name: Interested
      ref: e90
      nth: 7
    - role: button
      name: Share this event
      ref: e91
      nth: 7
    - role: button
      name: More
      ref: e92
      nth: 7
      states: [collapsed]
    - role: link
      name: Live Music at The Mill - Cody King
      ref: e93
    - role: button
      name: Interested
      ref: e94
      nth: 8
    - role: button
      name: Share this event
      ref: e95
      nth: 8
    - role: button
      name: More
      ref: e96
      nth: 8
      states: [collapsed]
    - role: link
      name: Nathan Parris Live @ MMH
      ref: e97
    - role: button
      name: Interested
      ref: e98
      nth: 9
    - role: button
      name: Share this event
      ref: e99
      nth: 9
    - role: button
      name: More
      ref: e100
      nth: 9
      states: [collapsed]
    - role: link
      name: Crab Legs and Live Music
      ref: e101
    - role: button
      name: Interested
      ref: e102
      nth: 10
    - role: button
      name: Share this event
      ref: e103
      nth: 10
    - role: button
      name: More
      ref: e104
      nth: 10
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e105
      nth: 3
    - role: button
      name: Interested
      ref: e106
      nth: 11
    - role: button
      name: Share this event
      ref: e107
      nth: 11
    - role: button
      name: More
      ref: e108
      nth: 11
      states: [collapsed]
    - role: link
      name: Southern Vantage LIVE at Marina Station
      ref: e109
    - role: button
      name: Interested
      ref: e110
      nth: 12
    - role: button
      name: Share this event
      ref: e111
      nth: 12
    - role: button
      name: More
      ref: e112
      nth: 12
      states: [collapsed]
    - role: link
      name: "Roadhand Roundup: LIVE ORIGINAL COUNTRY MUSIC - 3 Band Bill"
      ref: e113
    - role: button
      name: Interested
      ref: e114
      nth: 13
    - role: button
      name: Share this event
      ref: e115
      nth: 13
    - role: button
      name: More
      ref: e116
      nth: 13
      states: [collapsed]
    - role: listbox
      name: 3 suggested searches
      ref: e117
    - role: option
      name: Anywhere
      ref: e118
    - role: option
      name: Charlotte, North Carolina
      ref: e119
    - role: option
      name: Westminster, Maryland
      ref: e120
    - role: button
      name: New message
      ref: e35
    - role: navigation
      name: Facebook
      ref: e36
    - role: navigation
      name: Account Controls and Settings
      ref: e37
    - role: navigation
      name: Events
      ref: e38
    - role: heading
      name: Search Results
      ref: e39
      level: 1
    - role: main
      name: Search results
      ref: e40
    - role: heading
      name: Notifications
      ref: e41
      level: 1
    - role: heading
      name: New
      ref: e42
      level: 2
    - role: heading
      name: Earlier
      ref: e43
      level: 2
```
{"type":"metadata","viewId":"1b70f9","title":"(3) Events | Facebook","url":"https://www.facebook.com/events/search?q=live%20music%20Chattanooga&filters=eyJmaWx0ZXJfZXZlbnRzX2RhdGVfcmFuZ2U6MCI6IntcIm5hbWVcIjpcImZpbHRlcl9ldmVudHNfZGF0ZVwiLFwiYXJnc1wiOlwiMjAyNi0xMC0wOVwifSJ9","locked":true}

### Turn 113 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"element":"Location filter","ref":"e8","value":"Chattanooga, Tennessee","viewId":"1b70f9"}
- mcpDetails: {"description":"Type Chattanooga into the location filter"}
- namespace: cursor-ide-browser
- toolName: browser_fill

### Turn 114 (Function)
[tool_response]
### Action: fill
- Filled with value: "Chattanooga, Tennessee"
- Browser View ID: 1b70f9

### Page state
- Page URL: https://www.facebook.com/events/search?q=live%20music%20Chattanooga&filters=eyJmaWx0ZXJfZXZlbnRzX2RhdGVfcmFuZ2U6MCI6IntcIm5hbWVcIjpcImZpbHRlcl9ldmVudHNfZGF0ZVwiLFwiYXJnc1wiOlwiMjAyNi0xMC0wOVwifSJ9
- Page Title: (3) Events | Facebook
- Page Snapshot:
```yaml
- role: document
  name: (3) Events | Facebook
  ref: root
  children:
    - role: link
      name: Facebook
      ref: e0
    - role: combobox
      name: Search Facebook
      ref: e1
      placeholder: Search Facebook
      states: [collapsed]
    - role: button
      name: Facebook menu
      ref: e2
      states: [collapsed]
    - role: button
      name: Messenger
      ref: e3
      states: [collapsed]
    - role: button
      name: Notifications, 3 unread
      ref: e4
      states: [collapsed]
    - role: button
      name: Your profile
      ref: e5
      states: [collapsed]
    - role: link
      name: Events
      ref: e6
    - role: combobox
      name: Search events
      ref: e7
      value: live music Chattanooga
      placeholder: Search events
      states: [collapsed]
    - role: combobox
      name: Location
      ref: e8
      value: Chattanooga, Tennessee
      placeholder: Location
      states: [active, focused, expanded]
    - role: button
      name: Dates Reset
      ref: e9
      states: [expanded]
    - role: button
      name: Reset
      ref: e44
    - role: checkbox
      name: Today
      ref: e45
      states: [checked]
    - role: checkbox
      name: Today
      ref: e46
      nth: 1
      states: [checked]
    - role: checkbox
      name: Tomorrow
      ref: e47
    - role: checkbox
      name: Tomorrow
      ref: e48
      nth: 1
    - role: checkbox
      name: This week
      ref: e49
    - role: checkbox
      name: This week
      ref: e50
      nth: 1
    - role: checkbox
      name: This weekend
      ref: e51
    - role: checkbox
      name: This weekend
      ref: e52
      nth: 1
    - role: checkbox
      name: Next week
      ref: e53
    - role: checkbox
      name: Next week
      ref: e54
      nth: 1
    - role: checkbox
      name: Next weekend
      ref: e55
    - role: checkbox
      name: Next weekend
      ref: e56
      nth: 1
    - role: checkbox
      name: In the next month
      ref: e57
    - role: checkbox
      name: In the next month
      ref: e58
      nth: 1
    - role: checkbox
      name: Choose Date
      ref: e59
    - role: checkbox
      name: Choose Date
      ref: e60
      nth: 1
    - role: button
      name: Categories
      ref: e10
      states: [collapsed]
    - role: link
      name: "Dizgo: Innerstate Album Release Party at Asheville Music Hall | 10/9"
      ref: e61
    - role: button
      name: Interested
      ref: e62
    - role: button
      name: Share this event
      ref: e63
    - role: button
      name: More
      ref: e64
      states: [collapsed]
    - role: link
      name: Live Music at Rally Point Grille
      ref: e65
    - role: button
      name: Interested
      ref: e66
      nth: 1
    - role: button
      name: Share this event
      ref: e67
      nth: 1
    - role: button
      name: More
      ref: e68
      nth: 1
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e69
    - role: button
      name: Interested
      ref: e70
      nth: 2
    - role: button
      name: Share this event
      ref: e71
      nth: 2
    - role: button
      name: More
      ref: e72
      nth: 2
      states: [collapsed]
    - role: link
      name: The Dennis Lee Band Opens Live at the Gatlinburg Craftsmen's Fair
      ref: e73
    - role: button
      name: Interested
      ref: e74
      nth: 3
    - role: button
      name: Share this event
      ref: e75
      nth: 3
    - role: button
      name: More
      ref: e76
      nth: 3
      states: [collapsed]
    - role: link
      name: Fish Fry Fridays | Caribbean Seafood, Live Music & Outdoor Vibes
      ref: e77
    - role: button
      name: Interested
      ref: e78
      nth: 4
    - role: button
      name: Share this event
      ref: e79
      nth: 4
    - role: button
      name: More
      ref: e80
      nth: 4
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e81
      nth: 1
    - role: button
      name: Interested
      ref: e82
      nth: 5
    - role: button
      name: Share this event
      ref: e83
      nth: 5
    - role: button
      name: More
      ref: e84
      nth: 5
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e85
      nth: 2
    - role: button
      name: Interested
      ref: e86
      nth: 6
    - role: button
      name: Share this event
      ref: e87
      nth: 6
    - role: button
      name: More
      ref: e88
      nth: 6
      states: [collapsed]
    - role: link
      name: Live Music On The Rocks
      ref: e89
    - role: button
      name: Interested
      ref: e90
      nth: 7
    - role: button
      name: Share this event
      ref: e91
      nth: 7
    - role: button
      name: More
      ref: e92
      nth: 7
      states: [collapsed]
    - role: link
      name: Live Music at The Mill - Cody King
      ref: e93
    - role: button
      name: Interested
      ref: e94
      nth: 8
    - role: button
      name: Share this event
      ref: e95
      nth: 8
    - role: button
      name: More
      ref: e96
      nth: 8
      states: [collapsed]
    - role: link
      name: Nathan Parris Live @ MMH
      ref: e97
    - role: button
      name: Interested
      ref: e98
      nth: 9
    - role: button
      name: Share this event
      ref: e99
      nth: 9
    - role: button
      name: More
      ref: e100
      nth: 9
      states: [collapsed]
    - role: link
      name: Crab Legs and Live Music
      ref: e101
    - role: button
      name: Interested
      ref: e102
      nth: 10
    - role: button
      name: Share this event
      ref: e103
      nth: 10
    - role: button
      name: More
      ref: e104
      nth: 10
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e105
      nth: 3
    - role: button
      name: Interested
      ref: e106
      nth: 11
    - role: button
      name: Share this event
      ref: e107
      nth: 11
    - role: button
      name: More
      ref: e108
      nth: 11
      states: [collapsed]
    - role: link
      name: Southern Vantage LIVE at Marina Station
      ref: e109
    - role: button
      name: Interested
      ref: e110
      nth: 12
    - role: button
      name: Share this event
      ref: e111
      nth: 12
    - role: button
      name: More
      ref: e112
      nth: 12
      states: [collapsed]
    - role: link
      name: "Roadhand Roundup: LIVE ORIGINAL COUNTRY MUSIC - 3 Band Bill"
      ref: e113
    - role: button
      name: Interested
      ref: e114
      nth: 13
    - role: button
      name: Share this event
      ref: e115
      nth: 13
    - role: button
      name: More
      ref: e116
      nth: 13
      states: [collapsed]
    - role: listbox
      name: 3 suggested searches
      ref: e117
    - role: option
      name: Anywhere
      ref: e118
    - role: option
      name: Charlotte, North Carolina
      ref: e119
    - role: option
      name: Westminster, Maryland
      ref: e120
    - role: button
      name: New message
      ref: e35
    - role: navigation
      name: Facebook
      ref: e36
    - role: navigation
      name: Account Controls and Settings
      ref: e37
    - role: navigation
      name: Events
      ref: e38
    - role: heading
      name: Search Results
      ref: e39
      level: 1
    - role: main
      name: Search results
      ref: e40
    - role: heading
      name: Notifications
      ref: e41
      level: 1
    - role: heading
      name: New
      ref: e42
      level: 2
    - role: heading
      name: Earlier
      ref: e43
      level: 2
```
{"type":"metadata","viewId":"1b70f9","title":"(3) Events | Facebook","url":"https://www.facebook.com/events/search?q=live%20music%20Chattanooga&filters=eyJmaWx0ZXJfZXZlbnRzX2RhdGVfcmFuZ2U6MCI6IntcIm5hbWVcIjpcImZpbHRlcl9ldmVudHNfZGF0ZVwiLFwiYXJnc1wiOlwiMjAyNi0xMC0wOVwifSJ9","locked":true}

### Turn 115 (Assistant)
[tool_request: GetDynamicTools]
- namespace: cursor-ide-browser
- toolName: browser_type

### Turn 116 (Function)
[tool_response]
{"tool":"browser_type","description":"Type text into an input, textarea, or contenteditable element by ref.","inputSchema":{"type":"object","properties":{"ref":{"type":"string","description":"Element ref from browser_snapshot."},"text":{"type":"string","description":"Text to type."},"element":{"type":"string","description":"Human-readable description of the element."},"clear":{"type":"boolean","description":"When true, clear existing text first."},"submit":{"type":"boolean","description":"When true, press Enter after typing."},"slowly":{"type":"boolean","description":"When true, type character by character."},"viewId":{"type":"string","description":"Target browser tab ID. If omitted, uses the last interacted tab."},"take_screenshot_afterwards":{"type":"boolean","description":"When true, takes a screenshot after typing completes. Defaults to false."}},"required":["ref","text"]}}

### Turn 117 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"clear":true,"element":"Location filter","ref":"e8","slowly":true,"text":"Chattanooga","viewId":"1b70f9"}
- mcpDetails: {"description":"Type Chattanooga so location suggestions appear"}
- namespace: cursor-ide-browser
- toolName: browser_type

### Turn 118 (Function)
[tool_response]
### Action: type
- Characters typed: 11
- Typing mode: slow (character-by-character)
- Cleared existing content: yes
- Browser View ID: 1b70f9

### Page state
- Page URL: https://www.facebook.com/events/search?q=live%20music%20Chattanooga&filters=eyJmaWx0ZXJfZXZlbnRzX2RhdGVfcmFuZ2U6MCI6IntcIm5hbWVcIjpcImZpbHRlcl9ldmVudHNfZGF0ZVwiLFwiYXJnc1wiOlwiMjAyNi0xMC0wOVwifSJ9
- Page Title: (3) Events | Facebook
- Page Snapshot:
```yaml
- role: document
  name: (3) Events | Facebook
  ref: root
  children:
    - role: link
      name: Facebook
      ref: e0
    - role: combobox
      name: Search Facebook
      ref: e1
      placeholder: Search Facebook
      states: [collapsed]
    - role: button
      name: Facebook menu
      ref: e2
      states: [collapsed]
    - role: button
      name: Messenger
      ref: e3
      states: [collapsed]
    - role: button
      name: Notifications, 3 unread
      ref: e4
      states: [collapsed]
    - role: button
      name: Your profile
      ref: e5
      states: [collapsed]
    - role: link
      name: Events
      ref: e6
    - role: combobox
      name: Search events
      ref: e7
      value: live music Chattanooga
      placeholder: Search events
      states: [collapsed]
    - role: combobox
      name: Location
      ref: e8
      value: Chattanooga
      placeholder: Location
      states: [active, focused, expanded]
    - role: button
      name: Dates Reset
      ref: e9
      states: [expanded]
    - role: button
      name: Reset
      ref: e44
    - role: checkbox
      name: Today
      ref: e45
      states: [checked]
    - role: checkbox
      name: Today
      ref: e46
      nth: 1
      states: [checked]
    - role: checkbox
      name: Tomorrow
      ref: e47
    - role: checkbox
      name: Tomorrow
      ref: e48
      nth: 1
    - role: checkbox
      name: This week
      ref: e49
    - role: checkbox
      name: This week
      ref: e50
      nth: 1
    - role: checkbox
      name: This weekend
      ref: e51
    - role: checkbox
      name: This weekend
      ref: e52
      nth: 1
    - role: checkbox
      name: Next week
      ref: e53
    - role: checkbox
      name: Next week
      ref: e54
      nth: 1
    - role: checkbox
      name: Next weekend
      ref: e55
    - role: checkbox
      name: Next weekend
      ref: e56
      nth: 1
    - role: checkbox
      name: In the next month
      ref: e57
    - role: checkbox
      name: In the next month
      ref: e58
      nth: 1
    - role: checkbox
      name: Choose Date
      ref: e59
    - role: checkbox
      name: Choose Date
      ref: e60
      nth: 1
    - role: button
      name: Categories
      ref: e10
      states: [collapsed]
    - role: link
      name: "Dizgo: Innerstate Album Release Party at Asheville Music Hall | 10/9"
      ref: e61
    - role: button
      name: Interested
      ref: e62
    - role: button
      name: Share this event
      ref: e63
    - role: button
      name: More
      ref: e64
      states: [collapsed]
    - role: link
      name: Live Music at Rally Point Grille
      ref: e65
    - role: button
      name: Interested
      ref: e66
      nth: 1
    - role: button
      name: Share this event
      ref: e67
      nth: 1
    - role: button
      name: More
      ref: e68
      nth: 1
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e69
    - role: button
      name: Interested
      ref: e70
      nth: 2
    - role: button
      name: Share this event
      ref: e71
      nth: 2
    - role: button
      name: More
      ref: e72
      nth: 2
      states: [collapsed]
    - role: link
      name: The Dennis Lee Band Opens Live at the Gatlinburg Craftsmen's Fair
      ref: e73
    - role: button
      name: Interested
      ref: e74
      nth: 3
    - role: button
      name: Share this event
      ref: e75
      nth: 3
    - role: button
      name: More
      ref: e76
      nth: 3
      states: [collapsed]
    - role: link
      name: Fish Fry Fridays | Caribbean Seafood, Live Music & Outdoor Vibes
      ref: e77
    - role: button
      name: Interested
      ref: e78
      nth: 4
    - role: button
      name: Share this event
      ref: e79
      nth: 4
    - role: button
      name: More
      ref: e80
      nth: 4
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e81
      nth: 1
    - role: button
      name: Interested
      ref: e82
      nth: 5
    - role: button
      name: Share this event
      ref: e83
      nth: 5
    - role: button
      name: More
      ref: e84
      nth: 5
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e85
      nth: 2
    - role: button
      name: Interested
      ref: e86
      nth: 6
    - role: button
      name: Share this event
      ref: e87
      nth: 6
    - role: button
      name: More
      ref: e88
      nth: 6
      states: [collapsed]
    - role: link
      name: Live Music On The Rocks
      ref: e89
    - role: button
      name: Interested
      ref: e90
      nth: 7
    - role: button
      name: Share this event
      ref: e91
      nth: 7
    - role: button
      name: More
      ref: e92
      nth: 7
      states: [collapsed]
    - role: link
      name: Live Music at The Mill - Cody King
      ref: e93
    - role: button
      name: Interested
      ref: e94
      nth: 8
    - role: button
      name: Share this event
      ref: e95
      nth: 8
    - role: button
      name: More
      ref: e96
      nth: 8
      states: [collapsed]
    - role: link
      name: Nathan Parris Live @ MMH
      ref: e97
    - role: button
      name: Interested
      ref: e98
      nth: 9
    - role: button
      name: Share this event
      ref: e99
      nth: 9
    - role: button
      name: More
      ref: e100
      nth: 9
      states: [collapsed]
    - role: link
      name: Crab Legs and Live Music
      ref: e101
    - role: button
      name: Interested
      ref: e102
      nth: 10
    - role: button
      name: Share this event
      ref: e103
      nth: 10
    - role: button
      name: More
      ref: e104
      nth: 10
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e105
      nth: 3
    - role: button
      name: Interested
      ref: e106
      nth: 11
    - role: button
      name: Share this event
      ref: e107
      nth: 11
    - role: button
      name: More
      ref: e108
      nth: 11
      states: [collapsed]
    - role: link
      name: Southern Vantage LIVE at Marina Station
      ref: e109
    - role: button
      name: Interested
      ref: e110
      nth: 12
    - role: button
      name: Share this event
      ref: e111
      nth: 12
    - role: button
      name: More
      ref: e112
      nth: 12
      states: [collapsed]
    - role: link
      name: "Roadhand Roundup: LIVE ORIGINAL COUNTRY MUSIC - 3 Band Bill"
      ref: e113
    - role: button
      name: Interested
      ref: e114
      nth: 13
    - role: button
      name: Share this event
      ref: e115
      nth: 13
    - role: button
      name: More
      ref: e116
      nth: 13
      states: [collapsed]
    - role: listbox
      name: 3 suggested searches
      ref: e117
      states: [busy]
    - role: option
      name: Chattanooga, Tennessee
      ref: e118
    - role: option
      name: Chattanooga, Oklahoma
      ref: e119
    - role: option
      name: Chattanooga Valley, Georgia
      ref: e120
    - role: button
      name: New message
      ref: e35
    - role: navigation
      name: Facebook
      ref: e36
    - role: navigation
      name: Account Controls and Settings
      ref: e37
    - role: navigation
      name: Events
      ref: e38
    - role: heading
      name: Search Results
      ref: e39
      level: 1
    - role: main
      name: Search results
      ref: e40
    - role: heading
      name: Notifications
      ref: e41
      level: 1
    - role: heading
      name: New
      ref: e42
      level: 2
    - role: heading
      name: Earlier
      ref: e43
      level: 2
```
{"type":"metadata","viewId":"1b70f9","title":"(3) Events | Facebook","url":"https://www.facebook.com/events/search?q=live%20music%20Chattanooga&filters=eyJmaWx0ZXJfZXZlbnRzX2RhdGVfcmFuZ2U6MCI6IntcIm5hbWVcIjpcImZpbHRlcl9ldmVudHNfZGF0ZVwiLFwiYXJnc1wiOlwiMjAyNi0xMC0wOVwifSJ9","locked":true}

### Turn 119 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"element":"Chattanooga, Tennessee location option","ref":"e118","viewId":"1b70f9"}
- mcpDetails: {"description":"Set the events search to Chattanooga, Tennessee"}
- namespace: cursor-ide-browser
- toolName: browser_click

### Turn 120 (Function)
[tool_response]
### Action: click
- Click type: single-click
- Button: left
- Browser View ID: 1b70f9

### Page state
- Page URL: https://www.facebook.com/events/search?q=live%20music%20Chattanooga&filters=eyJmaWx0ZXJfZXZlbnRzX2RhdGVfcmFuZ2U6MCI6IntcIm5hbWVcIjpcImZpbHRlcl9ldmVudHNfZGF0ZVwiLFwiYXJnc1wiOlwiMjAyNi0xMC0wOVwifSJ9
- Page Title: (3) Events | Facebook
- Page Snapshot:
```yaml
- role: document
  name: (3) Events | Facebook
  ref: root
  children:
    - role: link
      name: Facebook
      ref: e0
    - role: combobox
      name: Search Facebook
      ref: e1
      placeholder: Search Facebook
      states: [collapsed]
    - role: button
      name: Facebook menu
      ref: e2
      states: [collapsed]
    - role: button
      name: Messenger
      ref: e3
      states: [collapsed]
    - role: button
      name: Notifications, 3 unread
      ref: e4
      states: [collapsed]
    - role: button
      name: Your profile
      ref: e5
      states: [collapsed]
    - role: link
      name: Events
      ref: e6
    - role: combobox
      name: Search events
      ref: e7
      value: live music Chattanooga
      placeholder: Search events
      states: [collapsed]
    - role: combobox
      name: Location
      ref: e8
      value: Chattanooga
      placeholder: Location
      states: [expanded]
    - role: button
      name: Dates Reset
      ref: e9
      states: [expanded]
    - role: button
      name: Reset
      ref: e44
    - role: checkbox
      name: Today
      ref: e45
      states: [checked]
    - role: checkbox
      name: Today
      ref: e46
      nth: 1
      states: [checked]
    - role: checkbox
      name: Tomorrow
      ref: e47
    - role: checkbox
      name: Tomorrow
      ref: e48
      nth: 1
    - role: checkbox
      name: This week
      ref: e49
    - role: checkbox
      name: This week
      ref: e50
      nth: 1
    - role: checkbox
      name: This weekend
      ref: e51
    - role: checkbox
      name: This weekend
      ref: e52
      nth: 1
    - role: checkbox
      name: Next week
      ref: e53
    - role: checkbox
      name: Next week
      ref: e54
      nth: 1
    - role: checkbox
      name: Next weekend
      ref: e55
    - role: checkbox
      name: Next weekend
      ref: e56
      nth: 1
    - role: checkbox
      name: In the next month
      ref: e57
    - role: checkbox
      name: In the next month
      ref: e58
      nth: 1
    - role: checkbox
      name: Choose Date
      ref: e59
    - role: checkbox
      name: Choose Date
      ref: e60
      nth: 1
    - role: button
      name: Categories
      ref: e10
      states: [collapsed]
    - role: link
      name: "Dizgo: Innerstate Album Release Party at Asheville Music Hall | 10/9"
      ref: e61
    - role: button
      name: Interested
      ref: e62
    - role: button
      name: Share this event
      ref: e63
    - role: button
      name: More
      ref: e64
      states: [collapsed]
    - role: link
      name: Live Music at Rally Point Grille
      ref: e65
    - role: button
      name: Interested
      ref: e66
      nth: 1
    - role: button
      name: Share this event
      ref: e67
      nth: 1
    - role: button
      name: More
      ref: e68
      nth: 1
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e69
    - role: button
      name: Interested
      ref: e70
      nth: 2
    - role: button
      name: Share this event
      ref: e71
      nth: 2
    - role: button
      name: More
      ref: e72
      nth: 2
      states: [collapsed]
    - role: link
      name: The Dennis Lee Band Opens Live at the Gatlinburg Craftsmen's Fair
      ref: e73
    - role: button
      name: Interested
      ref: e74
      nth: 3
    - role: button
      name: Share this event
      ref: e75
      nth: 3
    - role: button
      name: More
      ref: e76
      nth: 3
      states: [collapsed]
    - role: link
      name: Fish Fry Fridays | Caribbean Seafood, Live Music & Outdoor Vibes
      ref: e77
    - role: button
      name: Interested
      ref: e78
      nth: 4
    - role: button
      name: Share this event
      ref: e79
      nth: 4
    - role: button
      name: More
      ref: e80
      nth: 4
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e81
      nth: 1
    - role: button
      name: Interested
      ref: e82
      nth: 5
    - role: button
      name: Share this event
      ref: e83
      nth: 5
    - role: button
      name: More
      ref: e84
      nth: 5
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e85
      nth: 2
    - role: button
      name: Interested
      ref: e86
      nth: 6
    - role: button
      name: Share this event
      ref: e87
      nth: 6
    - role: button
      name: More
      ref: e88
      nth: 6
      states: [collapsed]
    - role: link
      name: Live Music On The Rocks
      ref: e89
    - role: button
      name: Interested
      ref: e90
      nth: 7
    - role: button
      name: Share this event
      ref: e91
      nth: 7
    - role: button
      name: More
      ref: e92
      nth: 7
      states: [collapsed]
    - role: link
      name: Live Music at The Mill - Cody King
      ref: e93
    - role: button
      name: Interested
      ref: e94
      nth: 8
    - role: button
      name: Share this event
      ref: e95
      nth: 8
    - role: button
      name: More
      ref: e96
      nth: 8
      states: [collapsed]
    - role: link
      name: Nathan Parris Live @ MMH
      ref: e97
    - role: button
      name: Interested
      ref: e98
      nth: 9
    - role: button
      name: Share this event
      ref: e99
      nth: 9
    - role: button
      name: More
      ref: e100
      nth: 9
      states: [collapsed]
    - role: link
      name: Crab Legs and Live Music
      ref: e101
    - role: button
      name: Interested
      ref: e102
      nth: 10
    - role: button
      name: Share this event
      ref: e103
      nth: 10
    - role: button
      name: More
      ref: e104
      nth: 10
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e105
      nth: 3
    - role: button
      name: Interested
      ref: e106
      nth: 11
    - role: button
      name: Share this event
      ref: e107
      nth: 11
    - role: button
      name: More
      ref: e108
      nth: 11
      states: [collapsed]
    - role: link
      name: Southern Vantage LIVE at Marina Station
      ref: e109
    - role: button
      name: Interested
      ref: e110
      nth: 12
    - role: button
      name: Share this event
      ref: e111
      nth: 12
    - role: button
      name: More
      ref: e112
      nth: 12
      states: [collapsed]
    - role: link
      name: "Roadhand Roundup: LIVE ORIGINAL COUNTRY MUSIC - 3 Band Bill"
      ref: e113
    - role: button
      name: Interested
      ref: e114
      nth: 13
    - role: button
      name: Share this event
      ref: e115
      nth: 13
    - role: button
      name: More
      ref: e116
      nth: 13
      states: [collapsed]
    - role: listbox
      name: 3 suggested searches
      ref: e117
    - role: option
      name: Chattanooga, Tennessee
      ref: e118
    - role: option
      name: Chattanooga, Oklahoma
      ref: e119
    - role: option
      name: Chattanooga Valley, Georgia
      ref: e120
    - role: button
      name: New message
      ref: e35
    - role: navigation
      name: Facebook
      ref: e36
    - role: navigation
      name: Account Controls and Settings
      ref: e37
    - role: navigation
      name: Events
      ref: e38
    - role: heading
      name: Search Results
      ref: e39
      level: 1
    - role: main
      name: Search results
      ref: e40
    - role: heading
      name: Notifications
      ref: e41
      level: 1
    - role: heading
      name: New
      ref: e42
      level: 2
    - role: heading
      name: Earlier
      ref: e43
      level: 2
```
{"type":"metadata","viewId":"1b70f9","title":"(3) Events | Facebook","url":"https://www.facebook.com/events/search?q=live%20music%20Chattanooga&filters=eyJmaWx0ZXJfZXZlbnRzX2RhdGVfcmFuZ2U6MCI6IntcIm5hbWVcIjpcImZpbHRlcl9ldmVudHNfZGF0ZVwiLFwiYXJnc1wiOlwiMjAyNi0xMC0wOVwifSJ9","locked":true}

### Turn 121 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"method":"Runtime.evaluate","params":{"expression":"(() => {\n  const opts = [...document.querySelectorAll('[role=\"option\"]')];\n  const t = opts.find(o => (o.innerText||'').includes('Chattanooga, Tennessee'));\n  if (!t) return {ok:false, count: opts.length, texts: opts.map(o => o.innerText)};\n  t.click();\n  return {ok:true, text: t.innerText};\n})()","returnByValue":true},"viewId":"1b70f9"}
- mcpDetails: {"description":"Select Chattanooga, Tennessee in the location list"}
- namespace: cursor-ide-browser
- toolName: browser_cdp

### Turn 122 (Function)
[tool_response]
{
  "result": {
    "type": "object",
    "value": {
      "ok": true,
      "text": "Chattanooga, Tennessee"
    }
  }
}
{"type":"metadata","viewId":"1b70f9"}

### Turn 123 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"method":"Runtime.evaluate","params":{"expression":"(() => {\n  const links = [...document.querySelectorAll('a[href*=\"/events/\"]')];\n  const out = [];\n  const seen = new Set();\n  for (const a of links) {\n    const href = a.href.split('?')[0];\n    if (!/\\/events\\/\\d+/.test(href)) continue;\n    if (seen.has(href)) continue;\n    seen.add(href);\n    const text = (a.innerText || '').replace(/\\s+/g, ' ').trim();\n    out.push({text: text.slice(0, 400), href});\n  }\n  return {url: location.href, count: out.length, out};\n})()","returnByValue":true},"viewId":"1b70f9"}
- mcpDetails: {"description":"Read events after setting the city to Chattanooga"}
- namespace: cursor-ide-browser
- toolName: browser_cdp

### Turn 124 (Function)
[tool_response]
{
  "result": {
    "type": "object",
    "value": {
      "count": 14,
      "out": [
        {
          "href": "https://www.facebook.com/events/2070373730540921/",
          "text": "Today at 10 PM Dizgo: Innerstate Album Release Party at Asheville Music Hall | 10/9 31 Patton Avenue Asheville, NC 28801-3314 Interested Share Ryan is interested"
        },
        {
          "href": "https://www.facebook.com/events/1229586185420468/",
          "text": "Fri, Oct 9 at 6 PM and 12 more Live Music at Rally Point Grille 96 Craig St. Suite 107, 30540 Interested Share 85 interested · 1 going"
        },
        {
          "href": "https://www.facebook.com/events/982602977803915/",
          "text": "Fri, Oct 9 at 8 PM EDT and 1 more Live Music 1500 S Main, St. Charles, MO, United States, Missouri 63303 Interested Share 288 interested · 1 going"
        },
        {
          "href": "https://www.facebook.com/events/991132186935271/",
          "text": "Happening now The Dennis Lee Band Opens Live at the Gatlinburg Craftsmen's Fair Gatlinburg Convention Center, 234 Airport Road, Gatlinburg, TN, United States, Tennessee 37738 Interested Share 23 interested · 1 going"
        },
        {
          "href": "https://www.facebook.com/events/1354720652851027/",
          "text": "Happening now Fish Fry Fridays | Caribbean Seafood, Live Music & Outdoor Vibes 962 murphy ave Sw, Atlanta, GA, United States, Georgia 30310 Interested Share 189 interested · 1 going"
        },
        {
          "href": "https://www.facebook.com/events/901969082446189/",
          "text": "Sun, Nov 15 at 3 PM Live Music 1850 Heritage Walk, 30004 Interested Share 5 interested · 1 going"
        },
        {
          "href": "https://www.facebook.com/events/4597850797113830/",
          "text": "Sat, Oct 10 at 6 PM and 11 more Live Music 169 S. Church St., Canton, GA, United States, Georgia 30114 Interested Share 112 interested · 1 going"
        },
        {
          "href": "https://www.facebook.com/events/1327609652878914/",
          "text": "Today at 6 PM Live Music On The Rocks 418 Old SR 46, Nashville, IN, United States, Indiana 47448 Interested Share 81 interested · 10 going"
        },
        {
          "href": "https://www.facebook.com/events/1249785837038060/",
          "text": "Today at 5 PM Live Music at The Mill - Cody King 3672 Newport Rd, Blue Ridge, GA Interested Share 6 interested · 1 going"
        },
        {
          "href": "https://www.facebook.com/events/1473935321070570/",
          "text": "Today at 6 PM Nathan Parris Live @ MMH 3300 East 1st Street, Blue Ridge, GA Interested Share 10 interested · 2 going"
        },
        {
          "href": "https://www.facebook.com/events/3058819427641593/",
          "text": "Thu, Oct 15 at 4 PM and 33 more Crab Legs and Live Music 9716 Hecksher Dr, Jacksonville, FL Interested Share 635 interested · 1 going"
        },
        {
          "href": "https://www.facebook.com/events/1515704750555699/",
          "text": "Today at 6 PM Live Music 5474 North State Route 48, Lebanon, OH, United States, Ohio 45036 Interested Share 61 interested · 2 going"
        },
        {
          "href": "https://www.facebook.com/events/1520170756535963/",
          "text": "Today at 7 PM Southern Vantage LIVE at Marina Station 3399 US Hwy 76 W, Hiawassee, GA, United States, Georgia 30546 Interested Share 5 interested · 1 going"
        },
        {
          "href": "https://www.facebook.com/events/1640589183882741/",
          "text": "Wed, Nov 4 at 8 PM and 1 more Roadhand Roundup: LIVE ORIGINAL COUNTRY MUSIC - 3 Band Bill 529 Interested Share 80 interested · 1 going"
        }
      ],
      "url": "https://www.facebook.com/events/search?q=live%20music%20Chattanooga&filters=eyJmaWx0ZXJfZXZlbnRzX2RhdGVfcmFuZ2U6MCI6IntcIm5hbWVcIjpcImZpbHRlcl9ldmVudHNfZGF0ZVwiLFwiYXJnc1wiOlwiMjAyNi0xMC0wOVwifSJ9"
    }
  }
}
{"type":"metadata","viewId":"1b70f9"}

### Turn 125 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.facebook.com/events/","viewId":"1b70f9"}
- mcpDetails: {"description":"Return to local Facebook events for Chattanooga"}
- namespace: cursor-ide-browser
- toolName: browser_navigate

### Turn 126 (Function)
[tool_response]
### Action: snapshot
- Total refs: 67
- Interactive refs: 59
- Browser View ID: 1b70f9

### Page state
- Page URL: https://www.facebook.com/events/
- Page Title: (3) Events | Facebook
- Page Snapshot:
```yaml
- role: document
  name: (3) Events | Facebook
  ref: root
  children:
    - role: link
      name: Facebook
      ref: e0
    - role: combobox
      name: Search Facebook
      ref: e1
      placeholder: Search Facebook
      states: [collapsed]
    - role: button
      name: Facebook menu
      ref: e2
      states: [collapsed]
    - role: button
      name: Messenger
      ref: e3
      states: [collapsed]
    - role: button
      name: Notifications, 3 unread
      ref: e4
      states: [collapsed]
    - role: button
      name: Your profile
      ref: e5
      states: [collapsed]
    - role: textbox
      name: Search events
      ref: e6
      placeholder: Search events
    - role: link
      name: Discover events
      ref: e7
      states: [current]
    - role: link
      name: Your events, Collapse button
      ref: e8
      states: [collapsed]
    - role: link
      name: Notifications
      ref: e9
    - role: link
      name: Create new event
      ref: e10
    - role: link
      name: Classics
      ref: e11
    - role: link
      name: Comedy
      ref: e12
    - role: link
      name: Crafts
      ref: e13
    - role: link
      name: Dance
      ref: e14
    - role: link
      name: Drinks
      ref: e15
    - role: link
      name: Fitness & Workouts
      ref: e16
    - role: link
      name: Foods
      ref: e17
    - role: link
      name: Games
      ref: e18
    - role: link
      name: Gardening
      ref: e19
    - role: link
      name: Health & Medical
      ref: e20
    - role: link
      name: Healthy Living & Self-Care
      ref: e21
    - role: link
      name: Home & Garden
      ref: e22
    - role: link
      name: Music & Audio
      ref: e23
    - role: link
      name: Parties
      ref: e24
    - role: link
      name: Professional Networking
      ref: e25
    - role: link
      name: Religions
      ref: e26
    - role: link
      name: Shopping
      ref: e27
    - role: link
      name: Social Issues
      ref: e28
    - role: link
      name: Sports
      ref: e29
    - role: link
      name: Theater
      ref: e30
    - role: link
      name: TV & Movies
      ref: e31
    - role: link
      name: Visual Arts
      ref: e32
    - role: button
      name: My location
      ref: e33
      states: [collapsed]
    - role: button
      name: Any date
      ref: e34
      states: [collapsed]
    - role: button
      name: More
      ref: e35
      states: [collapsed, released]
    - role: tab
      name: Top
      ref: e36
      states: [selected]
    - role: tab
      name: Friends
      ref: e37
    - role: tab
      name: Following
      ref: e38
    - role: link
      name: "Today at 8 PM The Doobie Brothers: Walk This Road Tour Tivoli Theatre • Walker Theatre • Memorial Auditorium 2.5K interested · 153 going Interested"
      ref: e39
    - role: button
      name: More options for this event
      ref: e40
      states: [collapsed]
    - role: link
      name: "The Doobie Brothers: Walk This Road Tour"
      ref: e41
    - role: button
      name: Interested
      ref: e42
    - role: button
      name: Share this event
      ref: e43
    - role: link
      name: Sat, Oct 10 - Oct 11 The Candy Corn Cauldron®Fall Market Camp Jordan Arena 5K interested · 221 going Interested
      ref: e44
    - role: button
      name: More options for this event
      ref: e45
      nth: 1
      states: [collapsed]
    - role: link
      name: The Candy Corn Cauldron®Fall Market
      ref: e46
    - role: button
      name: Interested
      ref: e47
      nth: 1
    - role: button
      name: Share this event
      ref: e48
      nth: 1
    - role: link
      name: Fri, Oct 9 - Oct 11 The Makers Retreat The Colonnade 320 interested · 9 going Interested
      ref: e49
    - role: button
      name: More options for this event
      ref: e50
      nth: 2
      states: [collapsed]
    - role: link
      name: The Makers Retreat
      ref: e51
    - role: button
      name: Interested
      ref: e52
      nth: 2
    - role: button
      name: Share this event
      ref: e53
      nth: 2
    - role: link
      name: Sun, Oct 25 at 12 PM Ringgold Pumpkin Fest 264 Catoosa Cir, Ringgold, GA 30736-8019, United States 16K interested · 441 going Interested
      ref: e54
    - role: button
      name: More options for this event
      ref: e55
      nth: 3
      states: [collapsed]
    - role: link
      name: Ringgold Pumpkin Fest
      ref: e56
    - role: button
      name: Interested
      ref: e57
      nth: 3
    - role: button
      name: Share this event
      ref: e58
      nth: 3
    - role: navigation
      name: Facebook
      ref: e59
    - role: navigation
      name: Account Controls and Settings
      ref: e60
    - role: navigation
      name: Event Dashboard
      ref: e61
    - role: heading
      name: Events
      ref: e62
      level: 1
    - role: main
      name: Event Dashboard
      ref: e63
    - role: heading
      name: Discover events
      ref: e64
      level: 2
    - role: heading
      name: Notifications
      ref: e65
      level: 1
    - role: heading
      name: New
      ref: e66
      level: 2
```
{"type":"metadata","viewId":"1b70f9","title":"(3) Events | Facebook","url":"https://www.facebook.com/events/","locked":true}

### Turn 127 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"element":"Any date filter","ref":"e34","viewId":"1b70f9"}
- mcpDetails: {"description":"Open the date filter on local events"}
- namespace: cursor-ide-browser
- toolName: browser_click

### Turn 128 (Function)
[tool_response]
### Action: click
- Click type: single-click
- Button: left
- Scroll attempts: 2
- Scrolled 1 nested container(s)
- Browser View ID: 1b70f9

### Page state
- Page URL: https://www.facebook.com/events/
- Page Title: (3) Events | Facebook
- Page Snapshot:
```yaml
- role: document
  name: (3) Events | Facebook
  ref: root
  children:
    - role: link
      name: Facebook
      ref: e0
    - role: combobox
      name: Search Facebook
      ref: e1
      placeholder: Search Facebook
      states: [collapsed]
    - role: button
      name: Facebook menu
      ref: e2
      states: [collapsed]
    - role: button
      name: Messenger
      ref: e3
      states: [collapsed]
    - role: button
      name: Notifications, 3 unread
      ref: e4
      states: [collapsed]
    - role: button
      name: Your profile
      ref: e5
      states: [collapsed]
    - role: textbox
      name: Search events
      ref: e6
      placeholder: Search events
    - role: link
      name: Discover events
      ref: e7
      states: [current]
    - role: link
      name: Your events, Collapse button
      ref: e8
      states: [collapsed]
    - role: link
      name: Notifications
      ref: e9
    - role: link
      name: Create new event
      ref: e10
    - role: link
      name: Classics
      ref: e11
    - role: link
      name: Comedy
      ref: e12
    - role: link
      name: Crafts
      ref: e13
    - role: link
      name: Dance
      ref: e14
    - role: link
      name: Drinks
      ref: e15
    - role: link
      name: Fitness & Workouts
      ref: e16
    - role: link
      name: Foods
      ref: e17
    - role: link
      name: Games
      ref: e18
    - role: link
      name: Gardening
      ref: e19
    - role: link
      name: Health & Medical
      ref: e20
    - role: link
      name: Healthy Living & Self-Care
      ref: e21
    - role: link
      name: Home & Garden
      ref: e22
    - role: link
      name: Music & Audio
      ref: e23
    - role: link
      name: Parties
      ref: e24
    - role: link
      name: Professional Networking
      ref: e25
    - role: link
      name: Religions
      ref: e26
    - role: link
      name: Shopping
      ref: e27
    - role: link
      name: Social Issues
      ref: e28
    - role: link
      name: Sports
      ref: e29
    - role: link
      name: Theater
      ref: e30
    - role: link
      name: TV & Movies
      ref: e31
    - role: link
      name: Visual Arts
      ref: e32
    - role: button
      name: My location
      ref: e33
      states: [collapsed]
    - role: button
      name: Any date
      ref: e34
      states: [expanded]
    - role: tab
      name: Top
      ref: e36
      states: [selected]
    - role: tab
      name: Friends
      ref: e37
    - role: tab
      name: Following
      ref: e38
    - role: button
      name: More
      ref: e67
      states: [collapsed, released]
    - role: link
      name: "Today at 8 PM The Doobie Brothers: Walk This Road Tour Tivoli Theatre • Walker Theatre • Memorial Auditorium 2.5K interested · 153 going Interested"
      ref: e39
    - role: button
      name: More options for this event
      ref: e40
      states: [collapsed]
    - role: link
      name: "The Doobie Brothers: Walk This Road Tour"
      ref: e41
    - role: button
      name: Interested
      ref: e42
    - role: button
      name: Share this event
      ref: e43
    - role: link
      name: Sat, Oct 10 - Oct 11 The Candy Corn Cauldron®Fall Market Camp Jordan Arena 5K interested · 221 going Interested
      ref: e44
    - role: button
      name: More options for this event
      ref: e45
      nth: 1
      states: [collapsed]
    - role: link
      name: The Candy Corn Cauldron®Fall Market
      ref: e46
    - role: button
      name: Interested
      ref: e47
      nth: 1
    - role: button
      name: Share this event
      ref: e48
      nth: 1
    - role: link
      name: Fri, Oct 9 - Oct 11 The Makers Retreat The Colonnade 320 interested · 9 going Interested
      ref: e49
    - role: button
      name: More options for this event
      ref: e50
      nth: 2
      states: [collapsed]
    - role: link
      name: The Makers Retreat
      ref: e51
    - role: button
      name: Interested
      ref: e52
      nth: 2
    - role: button
      name: Share this event
      ref: e53
      nth: 2
    - role: link
      name: Sun, Oct 25 at 12 PM Ringgold Pumpkin Fest 264 Catoosa Cir, Ringgold, GA 30736-8019, United States 16K interested · 441 going Interested
      ref: e54
    - role: button
      name: More options for this event
      ref: e55
      nth: 3
      states: [collapsed]
    - role: link
      name: Ringgold Pumpkin Fest
      ref: e56
    - role: button
      name: Interested
      ref: e57
      nth: 3
    - role: button
      name: Share this event
      ref: e58
      nth: 3
    - role: button
      name: New message
      ref: e68
    - role: navigation
      name: Facebook
      ref: e59
    - role: navigation
      name: Account Controls and Settings
      ref: e60
    - role: navigation
      name: Event Dashboard
      ref: e61
    - role: heading
      name: Events
      ref: e62
      level: 1
    - role: main
      name: Event Dashboard
      ref: e63
    - role: heading
      name: Discover events
      ref: e64
      level: 2
    - role: heading
      name: Notifications
      ref: e65
      level: 1
    - role: heading
      name: New
      ref: e66
      level: 2
    - role: heading
      name: Earlier
      ref: e69
      level: 2
```
{"type":"metadata","viewId":"1b70f9","title":"(3) Events | Facebook","url":"https://www.facebook.com/events/","locked":true}

### Turn 129 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"method":"Runtime.evaluate","params":{"expression":"(() => {\n  const nodes = [...document.querySelectorAll('div,span,label')];\n  const hits = nodes.filter(n => n.childElementCount === 0 && /^Today$/.test((n.innerText||'').trim())).slice(0, 8).map(n => ({tag:n.tagName, role:n.getAttribute('role'), text:n.innerText}));\n  const clickable = [...document.querySelectorAll('[role=\"menuitemcheckbox\"],[role=\"checkbox\"],[role=\"menuitem\"],label')].filter(n => /Today/.test(n.innerText||'')).slice(0,5).map(n => ({role:n.getAttribute('role'), text:(n.innerText||'').slice(0,40)}));\n  return {hits, clickable};\n})()","returnByValue":true},"viewId":"1b70f9"}
- mcpDetails: {"description":"Find the Today option in the date menu"}
- namespace: cursor-ide-browser
- toolName: browser_cdp

### Turn 130 (Function)
[tool_response]
{
  "result": {
    "type": "object",
    "value": {
      "clickable": [
        {
          "role": null,
          "text": "Today"
        }
      ],
      "hits": [
        {
          "role": null,
          "tag": "SPAN",
          "text": "Today"
        }
      ]
    }
  }
}
{"type":"metadata","viewId":"1b70f9"}

### Turn 131 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"method":"Runtime.evaluate","params":{"expression":"(() => {\n  const span = [...document.querySelectorAll('span')].find(n => n.childElementCount===0 && n.innerText.trim()==='Today');\n  if (!span) return {ok:false};\n  let el = span;\n  for (let i=0;i<6 && el;i++) {\n    el = el.parentElement;\n    if (!el) break;\n    const role = el.getAttribute('role');\n    if (role === 'menuitem' || role === 'button' || role === 'checkbox' || el.tagName==='LABEL' || el.getAttribute('tabindex')==='0') {\n      el.click();\n      return {ok:true, role, tag: el.tagName};\n    }\n  }\n  span.click();\n  return {ok:true, clicked:'span'};\n})()","returnByValue":true},"viewId":"1b70f9"}
- mcpDetails: {"description":"Choose Today on the local events date filter"}
- namespace: cursor-ide-browser
- toolName: browser_cdp

### Turn 132 (Function)
[tool_response]
{
  "result": {
    "type": "object",
    "value": {
      "clicked": "span",
      "ok": true
    }
  }
}
{"type":"metadata","viewId":"1b70f9"}

### Turn 133 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"method":"Runtime.evaluate","params":{"expression":"(() => {\n  const links = [...document.querySelectorAll('a[href*=\"/events/\"]')];\n  const out = [];\n  const seen = new Set();\n  for (const a of links) {\n    const href = a.href.split('?')[0];\n    if (!/\\/events\\/\\d+/.test(href)) continue;\n    if (seen.has(href)) continue;\n    seen.add(href);\n    const text = (a.innerText || '').replace(/\\s+/g, ' ').trim();\n    if (text) out.push({text: text.slice(0, 350), href});\n  }\n  const dateBtn = [...document.querySelectorAll('[role=\"button\"]')].map(b => (b.innerText||'').trim()).filter(t => /date|Today|Any/i.test(t)).slice(0,6);\n  return {url: location.href, dateBtn, count: out.length, out};\n})()","returnByValue":true},"viewId":"1b70f9"}
- mcpDetails: {"description":"Collect local events after choosing Today"}
- namespace: cursor-ide-browser
- toolName: browser_cdp

### Turn 134 (Function)
[tool_response]
{
  "result": {
    "type": "object",
    "value": {
      "count": 3,
      "dateBtn": [
        "Today"
      ],
      "out": [
        {
          "href": "https://www.facebook.com/events/1488809236253857/",
          "text": "Today at 8 PM The Doobie Brothers: Walk This Road Tour Tivoli Theatre • Walker Theatre • Memorial Auditorium 2.5K interested · 153 going Interested"
        },
        {
          "href": "https://www.facebook.com/events/1046120291190221/",
          "text": "Today at 9 PM Rainbow Rave - 18+ The Signal 199 interested · 9 going Interested"
        },
        {
          "href": "https://www.facebook.com/events/2367488620392399/",
          "text": "Fri, Oct 9 - Oct 11 The Makers Retreat The Colonnade 320 interested · 9 going Interested"
        }
      ],
      "url": "https://www.facebook.com/events/?date_filter_option=TODAY&discover_tab=CUSTOM&end_date=2026-10-09T04%3A00%3A00.000Z&start_date=2026-10-09T04%3A00%3A00.000Z"
    }
  }
}
{"type":"metadata","viewId":"1b70f9"}

### Turn 135 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"method":"Runtime.evaluate","params":{"expression":"(() => {\n  const scrollers = [...document.querySelectorAll('div')].filter(d => d.scrollHeight > d.clientHeight + 200 && d.clientHeight > 300);\n  scrollers.sort((a,b) => b.scrollHeight - a.scrollHeight);\n  const s = scrollers[0];\n  if (s) s.scrollTop = s.scrollHeight;\n  window.scrollTo(0, document.body.scrollHeight);\n  return {scrolled: !!s, top: s && s.scrollTop, height: s && s.scrollHeight, client: s && s.clientHeight};\n})()","returnByValue":true},"viewId":"1b70f9"}
- mcpDetails: {"description":"Scroll the events list to load more of tonight"}
- namespace: cursor-ide-browser
- toolName: browser_cdp

### Turn 136 (Function)
[tool_response]
{
  "result": {
    "type": "object",
    "value": {
      "client": 1159,
      "height": 1750,
      "scrolled": true,
      "top": 0
    }
  }
}
{"type":"metadata","viewId":"1b70f9"}

### Turn 137 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"amount":1200,"direction":"down","viewId":"1b70f9"}
- mcpDetails: {"description":"Scroll down the Facebook events feed"}
- namespace: cursor-ide-browser
- toolName: browser_scroll

### Turn 138 (Function)
[tool_response]
### Action: scroll
- Attempted to scroll page, but no scroll occurred (may be at edge)
- Warning: Page may have reached scroll boundary
{"type":"metadata","viewId":"1b70f9"}

### Turn 139 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"method":"Runtime.evaluate","params":{"expression":"(() => {\n  const all = [...document.querySelectorAll('*')];\n  const scrollers = [];\n  for (const d of all) {\n    if (d.scrollHeight > d.clientHeight + 80 && d.clientHeight > 100) {\n      scrollers.push({tag:d.tagName, role:d.getAttribute('role'), h:d.scrollHeight, c:d.clientHeight, cls:(d.className||'').toString().slice(0,40)});\n    }\n  }\n  return scrollers.slice(0, 15);\n})()","returnByValue":true},"viewId":"1b70f9"}
- mcpDetails: {"description":"Find which part of the Facebook page actually scrolls"}
- namespace: cursor-ide-browser
- toolName: browser_cdp

### Turn 140 (Function)
[tool_response]
{
  "result": {
    "type": "object",
    "value": [
      {
        "c": 576,
        "cls": "_9dls __fb-light-mode",
        "h": 4775,
        "role": null,
        "tag": "HTML"
      },
      {
        "c": 4184,
        "cls": "_6s5d _71pn system-fonts--body segoe",
        "h": 4775,
        "role": null,
        "tag": "BODY"
      },
      {
        "c": 4184,
        "cls": "",
        "h": 4775,
        "role": null,
        "tag": "DIV"
      },
      {
        "c": 4184,
        "cls": "",
        "h": 4775,
        "role": null,
        "tag": "DIV"
      },
      {
        "c": 4184,
        "cls": "",
        "h": 4775,
        "role": null,
        "tag": "DIV"
      },
      {
        "c": 4184,
        "cls": "x9f619 x1n2onr6 x1ja2u2z",
        "h": 4775,
        "role": null,
        "tag": "DIV"
      },
      {
        "c": 4184,
        "cls": "x9f619 x1n2onr6 x1ja2u2z",
        "h": 4775,
        "role": null,
        "tag": "DIV"
      },
      {
        "c": 4184,
        "cls": "x78zum5 xdt5ytf x1n2onr6 x1ja2u2z",
        "h": 4775,
        "role": null,
        "tag": "DIV"
      },
      {
        "c": 4184,
        "cls": "x78zum5 xdt5ytf x1n2onr6 xpvvgw5 xxzkxad",
        "h": 4719,
        "role": null,
        "tag": "DIV"
      },
      {
        "c": 434,
        "cls": "xb57i2i x1q594ok x5lxg6s x78zum5 xdt5ytf",
        "h": 1413,
        "role": null,
        "tag": "DIV"
      }
    ]
  }
}
{"type":"metadata","viewId":"1b70f9"}

### Turn 141 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"method":"Runtime.evaluate","params":{"expression":"(() => {\n  const el = document.scrollingElement || document.documentElement;\n  el.scrollTop = 2500;\n  const side = document.querySelector('div.xb57i2i');\n  if (side) side.scrollTop = side.scrollHeight;\n  return {top: el.scrollTop, max: el.scrollHeight};\n})()","returnByValue":true},"viewId":"1b70f9"}
- mcpDetails: {"description":"Scroll the Facebook document to load more events"}
- namespace: cursor-ide-browser
- toolName: browser_cdp

### Turn 142 (Function)
[tool_response]
{
  "result": {
    "type": "object",
    "value": {
      "max": 4775,
      "top": 2500
    }
  }
}
{"type":"metadata","viewId":"1b70f9"}

### Turn 143 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"method":"Runtime.evaluate","params":{"expression":"(() => {\n  const el = document.scrollingElement || document.documentElement;\n  el.scrollTop = el.scrollHeight;\n  const links = [...document.querySelectorAll('a[href*=\"/events/\"]')];\n  const out = [];\n  const seen = new Set();\n  for (const a of links) {\n    const href = a.href.split('?')[0];\n    if (!/\\/events\\/\\d+/.test(href)) continue;\n    if (seen.has(href)) continue;\n    seen.add(href);\n    const text = (a.innerText || '').replace(/\\s+/g, ' ').trim();\n    if (text) out.push(text.slice(0, 400));\n  }\n  return {count: out.length, height: el.scrollHeight, out};\n})()","returnByValue":true},"viewId":"1b70f9"}
- mcpDetails: {"description":"Collect all of today's local events after scrolling"}
- namespace: cursor-ide-browser
- toolName: browser_cdp

### Turn 144 (Function)
[tool_response]
{
  "result": {
    "type": "object",
    "value": {
      "count": 11,
      "height": 4775,
      "out": [
        "Today at 8 PM The Doobie Brothers: Walk This Road Tour Tivoli Theatre • Walker Theatre • Memorial Auditorium 2.5K interested · 153 going Interested",
        "Today at 9 PM Rainbow Rave - 18+ The Signal 199 interested · 9 going Interested",
        "Fri, Oct 9 - Oct 11 The Makers Retreat The Colonnade 320 interested · 9 going Interested",
        "Fri, Oct 9 - Oct 11 The Makers Retreat Crafting Weekend Ringgold Ga 30736 156 interested · 8 going Interested",
        "Today at 6 PM State Line FRIDAY LIGHTS Series 4976 Keith Rd, Ringgold, GA 81 interested · 2 going Interested",
        "Today at 8 PM The Doobie Brothers - Chattanooga Tivoli Theatre • Walker Theatre • Memorial Auditorium 150 interested · 14 going Interested",
        "Fri, Oct 9 - Oct 11 Maker’s Retreat 2026 Embroidery Class The Colonnade 32 interested · 1 going Interested",
        "Today at 6:30 PM Magic: The Gathering – Commander Night! 4079 Cloud Springs Rd, Ringgold, GA, United States, Georgia 30736 1 going Interested",
        "Today at 9:30 PM Ruby Falls Lantern Tour 1720 S. Scenic Highway, Chattanooga, TN, United States, Tennessee 37409 18 interested · 1 going Interested",
        "Today at 7 PM Hope Beyond 124 Kittle St., Ringgold, GA, United States, Georgia 30736 1 going Interested",
        "Fri, Oct 9 at 6 PM EDT CaveFest 2026 555 Charlie Roberts Road, Pelham, TN, United States, Tennessee 76 interested · 47 going Interested"
      ]
    }
  }
}
{"type":"metadata","viewId":"1b70f9"}

### Turn 145 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.facebook.com/search/events/?q=Chattanooga%20bar%20live%20music","viewId":"1b70f9"}
- mcpDetails: {"description":"Search Facebook events for Chattanooga bar live music"}
- namespace: cursor-ide-browser
- toolName: browser_navigate

### Turn 146 (Function)
[tool_response]
### Action: snapshot
- Total refs: 41
- Interactive refs: 32
- Browser View ID: 1b70f9

### Page state
- Page URL: https://www.facebook.com/search/events/?q=Chattanooga%20bar%20live%20music
- Page Title: (3) Chattanooga bar live music - Search Results | Facebook
- Page Snapshot:
```yaml
- role: document
  name: (3) Chattanooga bar live music - Search Results | Facebook
  ref: root
  children:
    - role: link
      name: Facebook
      ref: e0
    - role: combobox
      name: Search Facebook
      ref: e1
      value: Chattanooga bar live music
      placeholder: Search Facebook
      states: [collapsed]
    - role: button
      name: Facebook menu
      ref: e2
      states: [collapsed]
    - role: button
      name: Messenger
      ref: e3
      states: [collapsed]
    - role: button
      name: Notifications, 3 unread
      ref: e4
      states: [collapsed]
    - role: button
      name: Your profile
      ref: e5
      states: [collapsed]
    - role: link
      name: All
      ref: e6
    - role: link
      name: People
      ref: e7
    - role: link
      name: Reels results
      ref: e8
    - role: link
      name: Marketplace results
      ref: e9
    - role: link
      name: Pages
      ref: e10
    - role: link
      name: Groups results
      ref: e11
    - role: link
      name: Events
      ref: e12
      states: [current]
    - role: combobox
      name: "Filter by Dates: Anytime"
      ref: e13
      states: [collapsed]
    - role: combobox
      name: Location
      ref: e14
      placeholder: Location
      states: [collapsed]
    - role: combobox
      name: "Filter by Categories: Any category"
      ref: e15
      states: [collapsed]
    - role: switch
      name: Popular with friends
      ref: e16
      value: on
      states: [readonly]
    - role: link
      name: Profile photo of IBMA Bluegrass Live!®
      ref: e17
    - role: button
      name: Interested, IBMA Bluegrass Live!®
      ref: e18
    - role: link
      name: Profile photo of Magic Birds Live at The Woodshop
      ref: e19
    - role: button
      name: Interested, Magic Birds Live at The Woodshop
      ref: e20
    - role: link
      name: "Profile photo of LIVE MUSIC: The Johnnys"
      ref: e21
    - role: button
      name: "Interested, LIVE MUSIC: The Johnnys"
      ref: e22
    - role: link
      name: Profile photo of Gotcha Covered Featuring Grace Brown Live Music at Luvwoo Bar(FREE)
      ref: e23
    - role: button
      name: Interested, Gotcha Covered Featuring Grace Brown Live Music at Luvwoo Bar(FREE)
      ref: e24
    - role: link
      name: Profile photo of Live Music at Beaufort Bar!
      ref: e25
    - role: button
      name: Interested, Live Music at Beaufort Bar!
      ref: e26
    - role: link
      name: Profile photo of LIVE @ THE COVE Bar and Grill (Caryville, TN)
      ref: e27
    - role: button
      name: Interested, LIVE @ THE COVE Bar and Grill (Caryville, TN)
      ref: e28
    - role: link
      name: Profile photo of Live Music at LandShark Bar & Grill
      ref: e29
    - role: button
      name: Interested, Live Music at LandShark Bar & Grill
      ref: e30
    - role: button
      name: New message
      ref: e31
    - role: navigation
      name: Facebook
      ref: e32
    - role: navigation
      name: Account Controls and Settings
      ref: e33
    - role: region
      name: Result filters
      ref: e34
    - role: heading
      name: Search results for Chattanooga bar live music
      ref: e35
      level: 1
    - role: heading
      name: Filters
      ref: e36
      level: 2
    - role: main
      name: Search results
      ref: e37
    - role: heading
      name: Notifications
      ref: e38
      level: 1
    - role: heading
      name: New
      ref: e39
      level: 2
    - role: heading
      name: Earlier
      ref: e40
      level: 2
```
{"type":"metadata","viewId":"1b70f9","title":"(3) Chattanooga bar live music - Search Results | Facebook","url":"https://www.facebook.com/search/events/?q=Chattanooga%20bar%20live%20music","locked":true}

### Turn 147 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"method":"Runtime.evaluate","params":{"expression":"(() => {\n  const articles = [...document.querySelectorAll('[role=\"article\"], div[data-visualcompletion]')];\n  const links = [...document.querySelectorAll('a[href*=\"/events/\"]')];\n  const out = [];\n  const seen = new Set();\n  for (const a of links) {\n    const href = a.href.split('?')[0];\n    if (!/\\/events\\/\\d+/.test(href) || seen.has(href)) continue;\n    seen.add(href);\n    let card = a;\n    for (let i=0;i<8 && card.parentElement;i++) card = card.parentElement;\n    const text = (a.closest('div')?.innerText || a.innerText || '').replace(/\\s+/g,' ').trim();\n    out.push({href, text: text.slice(0,500)});\n  }\n  return out;\n})()","returnByValue":true},"viewId":"1b70f9"}
- mcpDetails: {"description":"Read dates and venues from the bar music search"}
- namespace: cursor-ide-browser
- toolName: browser_cdp

### Turn 148 (Function)
[tool_response]
{
  "result": {
    "type": "object",
    "value": [
      {
        "href": "https://www.facebook.com/events/2476532776200905/",
        "text": ""
      },
      {
        "href": "https://www.facebook.com/events/1732638704690676/",
        "text": ""
      },
      {
        "href": "https://www.facebook.com/events/2313966822461516/",
        "text": ""
      },
      {
        "href": "https://www.facebook.com/events/1896431804403943/",
        "text": ""
      },
      {
        "href": "https://www.facebook.com/events/909614361456753/",
        "text": ""
      },
      {
        "href": "https://www.facebook.com/events/1980104039588086/",
        "text": ""
      },
      {
        "href": "https://www.facebook.com/events/961561416644641/",
        "text": ""
      },
      {
        "href": "https://www.facebook.com/events/1138489475483973/",
        "text": ""
      },
      {
        "href": "https://www.facebook.com/events/1381036900804660/",
        "text": ""
      },
      {
        "href": "https://www.facebook.com/events/828402719899753/",
        "text": ""
      },
      {
        "href": "https://www.facebook.com/events/1614596650045864/",
        "text": ""
      },
      {
        "href": "https://www.facebook.com/events/991578743973157/",
        "text": ""
      },
      {
        "href": "https://www.facebook.com/events/1628933585692797/",
        "text": ""
      },
      {
        "href": "https://www.facebook.com/events/1393783786094371/",
        "text": ""
      },
      {
        "href": "https://www.facebook.com/events/2362838844252315/",
        "text": ""
      }
    ]
  }
}
{"type":"metadata","viewId":"1b70f9"}

### Turn 149 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"method":"Runtime.evaluate","params":{"expression":"(() => {\n  const main = document.querySelector('[role=\"main\"]');\n  const text = main ? main.innerText.replace(/\\n{2,}/g,'\\n').slice(0, 6000) : document.body.innerText.slice(0,4000);\n  return text;\n})()","returnByValue":true},"viewId":"1b70f9"}
- mcpDetails: {"description":"Read the visible Facebook search result text"}
- namespace: cursor-ide-browser
- toolName: browser_cdp

### Turn 150 (Function)
[tool_response]
{
  "result": {
    "type": "string",
    "value": "FRI, OCT 23 - OCT 24\nIBMA Bluegrass Live!®\n333 people interested · Downtown Chattanooga, TN in Chattanooga, Tennessee\nInterested\nFRI, OCT 30 AT 5 PM\nMagic Birds Live at The Woodshop\n20 people interested · 5500 St Elmo Ave, Chattanooga, TN, United States, Tennessee 37409\nInterested\nSAT, OCT 10 AT 7:30 PM EDT\nLIVE MUSIC: The Johnnys\n19 people interested · 10250 Corporate Park Dr, Loudon, TN, United States, Tennessee 37774\nInterested\nFRI, OCT 23 AT 8 PM EDT AND 1 MORE\nGotcha Covered Featuring Grace Brown Live Music at Luvwoo Bar(FREE)\n14 people interested · Luvwoo Bar\nInterested\nFRI, OCT 9 AT 8:30 PM AND 10 MORE\nLive Music at Beaufort Bar!\n82 people interested · 410 Live Oak St, Beaufort, NC\nInterested\nWED, NOV 11 AT 6 PM\nLIVE @ THE COVE Bar and Grill (Caryville, TN)\n2 people going · The Cove Bar & Grill\nInterested\nFRI, OCT 9 AT 5 PM AND 10 MORE\nLive Music at LandShark Bar & Grill\n83 people interested · 715 1st Street North, Jacksonville Beach, FL, United States, Florida 32250\nInterested\nSAT, OCT 24 AT 9:30 PM\nSteel Caravan Band at Miciah’s Bar & Live Music!!\n5 people going · 229 Medical Park Rd; Suite 120, Mooresville, NC\nInterested\nTOMORROW AT 6:30 PM\nLIVE MUSIC WITH HARRY LESTER @ VINTAGE WINE BAR\n1 person going · 202 Main Street, Dallas, GA, United States, Georgia 30132\nInterested\nSUN, OCT 25 AT 7 AM\n7 Bridges Marathon 2026\n159 people interested · 400 River Street, Chattanooga, TN, United States, Tennessee 37405\nInterested\nSAT, OCT 31 AT 9:30 PM\nCostume Contest at Miciah’s Bar & Live Music\n2 people going · 229 Medical Park Rd; Suite 120, Mooresville, NC\nInterested\nTHU, OCT 22 AT 9:30 PM\nKaraoke Thursdays at Miciahs Bar & Live Music\n2 people going · 229 Medical Park Rd; Suite 120, Mooresville, NC\nInterested\nTHU, OCT 15 AT 9:30 PM\nKaraoke Thursdays at Miciahs Bar & Live Music\n2 people going · 229 Medical Park Rd; Suite 120, Mooresville, NC\nInterested\nSAT, OCT 10 AT 8:30 PM AND 11 MORE\nLive Music at Beaufort Bar\n76 people interested · 410 Live Oak St, Beaufort, NC\nInterested\nTHU, OCT 29 AT 9:30 PM\nKaraoke Thursdays at Miciahs Bar & Live Music\n2 people going · 229 Medical Park Rd; Suite 120, Mooresville, NC\nInterested"
  }
}
{"type":"metadata","viewId":"1b70f9"}

### Turn 151 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"clear":true,"element":"Location filter on search results","ref":"e14","slowly":true,"text":"Chattanooga","viewId":"1b70f9"}
- mcpDetails: {"description":"Set the Facebook search location to Chattanooga"}
- namespace: cursor-ide-browser
- toolName: browser_type

### Turn 152 (Function)
[tool_response]
### Action: type
- Characters typed: 11
- Typing mode: slow (character-by-character)
- Cleared existing content: yes
- Browser View ID: 1b70f9

### Page state
- Page URL: https://www.facebook.com/search/events/?q=Chattanooga%20bar%20live%20music
- Page Title: (3) Chattanooga bar live music - Search Results | Facebook
- Page Snapshot:
```yaml
- role: document
  name: (3) Chattanooga bar live music - Search Results | Facebook
  ref: root
  children:
    - role: link
      name: Facebook
      ref: e0
    - role: combobox
      name: Search Facebook
      ref: e1
      value: Chattanooga bar live music
      placeholder: Search Facebook
      states: [collapsed]
    - role: button
      name: Facebook menu
      ref: e2
      states: [collapsed]
    - role: button
      name: Messenger
      ref: e3
      states: [collapsed]
    - role: button
      name: Notifications, 3 unread
      ref: e4
      states: [collapsed]
    - role: button
      name: Your profile
      ref: e5
      states: [collapsed]
    - role: link
      name: All
      ref: e6
    - role: link
      name: People
      ref: e7
    - role: link
      name: Reels results
      ref: e8
    - role: link
      name: Marketplace results
      ref: e9
    - role: link
      name: Pages
      ref: e10
    - role: link
      name: Groups results
      ref: e11
    - role: link
      name: Events
      ref: e12
      states: [current]
    - role: combobox
      name: "Filter by Dates: Anytime"
      ref: e13
      states: [collapsed]
    - role: combobox
      name: Location
      ref: e14
      value: Chattanooga
      placeholder: Location
      states: [active, focused, expanded]
    - role: combobox
      name: "Filter by Categories: Any category"
      ref: e15
      states: [collapsed]
    - role: switch
      name: Popular with friends
      ref: e16
      value: on
      states: [readonly]
    - role: link
      name: Profile photo of IBMA Bluegrass Live!®
      ref: e17
    - role: button
      name: Interested, IBMA Bluegrass Live!®
      ref: e18
    - role: link
      name: Profile photo of Magic Birds Live at The Woodshop
      ref: e19
    - role: button
      name: Interested, Magic Birds Live at The Woodshop
      ref: e20
    - role: link
      name: "Profile photo of LIVE MUSIC: The Johnnys"
      ref: e21
    - role: button
      name: "Interested, LIVE MUSIC: The Johnnys"
      ref: e22
    - role: link
      name: Profile photo of Gotcha Covered Featuring Grace Brown Live Music at Luvwoo Bar(FREE)
      ref: e23
    - role: button
      name: Interested, Gotcha Covered Featuring Grace Brown Live Music at Luvwoo Bar(FREE)
      ref: e24
    - role: link
      name: Profile photo of Live Music at Beaufort Bar!
      ref: e25
    - role: button
      name: Interested, Live Music at Beaufort Bar!
      ref: e26
    - role: link
      name: Profile photo of LIVE @ THE COVE Bar and Grill (Caryville, TN)
      ref: e27
    - role: button
      name: Interested, LIVE @ THE COVE Bar and Grill (Caryville, TN)
      ref: e28
    - role: link
      name: Profile photo of Live Music at LandShark Bar & Grill
      ref: e29
    - role: button
      name: Interested, Live Music at LandShark Bar & Grill
      ref: e30
    - role: link
      name: Profile photo of Steel Caravan Band at Miciah’s Bar & Live Music!!
      ref: e41
    - role: button
      name: Interested, Steel Caravan Band at Miciah’s Bar & Live Music!!
      ref: e42
    - role: link
      name: Profile photo of LIVE MUSIC WITH HARRY LESTER @ VINTAGE WINE BAR
      ref: e43
    - role: button
      name: Interested, LIVE MUSIC WITH HARRY LESTER @ VINTAGE WINE BAR
      ref: e44
    - role: link
      name: Profile photo of 7 Bridges Marathon 2026
      ref: e45
    - role: button
      name: Interested, 7 Bridges Marathon 2026
      ref: e46
    - role: link
      name: Profile photo of Costume Contest at Miciah’s Bar & Live Music
      ref: e47
    - role: button
      name: Interested, Costume Contest at Miciah’s Bar & Live Music
      ref: e48
    - role: link
      name: Profile photo of Karaoke Thursdays at Miciahs Bar & Live Music
      ref: e49
    - role: button
      name: Interested, Karaoke Thursdays at Miciahs Bar & Live Music
      ref: e50
    - role: link
      name: Profile photo of Karaoke Thursdays at Miciahs Bar & Live Music
      ref: e51
      nth: 1
    - role: button
      name: Interested, Karaoke Thursdays at Miciahs Bar & Live Music
      ref: e52
      nth: 1
    - role: link
      name: Profile photo of Live Music at Beaufort Bar
      ref: e53
    - role: button
      name: Interested, Live Music at Beaufort Bar
      ref: e54
    - role: link
      name: Profile photo of Karaoke Thursdays at Miciahs Bar & Live Music
      ref: e55
      nth: 2
    - role: button
      name: Interested, Karaoke Thursdays at Miciahs Bar & Live Music
      ref: e56
      nth: 2
    - role: listbox
      name: 3 suggested searches
      ref: e57
      states: [busy]
    - role: option
      name: Chattanooga, Tennessee
      ref: e58
    - role: option
      name: Chattanooga, Oklahoma
      ref: e59
    - role: option
      name: Chattanooga Valley, Georgia
      ref: e60
    - role: button
      name: New message
      ref: e31
    - role: navigation
      name: Facebook
      ref: e32
    - role: navigation
      name: Account Controls and Settings
      ref: e33
    - role: region
      name: Result filters
      ref: e34
    - role: heading
      name: Search results for Chattanooga bar live music
      ref: e35
      level: 1
    - role: heading
      name: Filters
      ref: e36
      level: 2
    - role: main
      name: Search results
      ref: e37
    - role: heading
      name: Notifications
      ref: e38
      level: 1
    - role: heading
      name: New
      ref: e39
      level: 2
    - role: heading
      name: Earlier
      ref: e40
      level: 2
```
{"type":"metadata","viewId":"1b70f9","title":"(3) Chattanooga bar live music - Search Results | Facebook","url":"https://www.facebook.com/search/events/?q=Chattanooga%20bar%20live%20music","locked":true}

### Turn 153 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"element":"Chattanooga, Tennessee","ref":"e58","viewId":"1b70f9"}
- mcpDetails: {"description":"Choose Chattanooga, Tennessee as the search location"}
- namespace: cursor-ide-browser
- toolName: browser_click

### Turn 154 (Function)
[tool_response]
### Action: click
- Click type: single-click
- Button: left
- Browser View ID: 1b70f9

### Page state
- Page URL: https://www.facebook.com/search/events/?q=Chattanooga%20bar%20live%20music
- Page Title: (3) Chattanooga bar live music - Search Results | Facebook
- Page Snapshot:
```yaml
- role: document
  name: (3) Chattanooga bar live music - Search Results | Facebook
  ref: root
  children:
    - role: link
      name: Facebook
      ref: e0
    - role: combobox
      name: Search Facebook
      ref: e1
      value: Chattanooga bar live music
      placeholder: Search Facebook
      states: [collapsed]
    - role: button
      name: Facebook menu
      ref: e2
      states: [collapsed]
    - role: button
      name: Messenger
      ref: e3
      states: [collapsed]
    - role: button
      name: Notifications, 3 unread
      ref: e4
      states: [collapsed]
    - role: button
      name: Your profile
      ref: e5
      states: [collapsed]
    - role: link
      name: All
      ref: e6
    - role: link
      name: People
      ref: e7
    - role: link
      name: Reels results
      ref: e8
    - role: link
      name: Marketplace results
      ref: e9
    - role: link
      name: Pages
      ref: e10
    - role: link
      name: Groups results
      ref: e11
    - role: link
      name: Events
      ref: e12
      states: [current]
    - role: combobox
      name: "Filter by Dates: Anytime"
      ref: e13
      states: [collapsed]
    - role: combobox
      name: Location
      ref: e14
      value: Chattanooga
      placeholder: Location
      states: [expanded]
    - role: combobox
      name: "Filter by Categories: Any category"
      ref: e15
      states: [collapsed]
    - role: switch
      name: Popular with friends
      ref: e16
      value: on
      states: [readonly]
    - role: link
      name: Profile photo of IBMA Bluegrass Live!®
      ref: e17
    - role: button
      name: Interested, IBMA Bluegrass Live!®
      ref: e18
    - role: link
      name: Profile photo of Magic Birds Live at The Woodshop
      ref: e19
    - role: button
      name: Interested, Magic Birds Live at The Woodshop
      ref: e20
    - role: link
      name: "Profile photo of LIVE MUSIC: The Johnnys"
      ref: e21
    - role: button
      name: "Interested, LIVE MUSIC: The Johnnys"
      ref: e22
    - role: link
      name: Profile photo of Gotcha Covered Featuring Grace Brown Live Music at Luvwoo Bar(FREE)
      ref: e23
    - role: button
      name: Interested, Gotcha Covered Featuring Grace Brown Live Music at Luvwoo Bar(FREE)
      ref: e24
    - role: link
      name: Profile photo of Live Music at Beaufort Bar!
      ref: e25
    - role: button
      name: Interested, Live Music at Beaufort Bar!
      ref: e26
    - role: link
      name: Profile photo of LIVE @ THE COVE Bar and Grill (Caryville, TN)
      ref: e27
    - role: button
      name: Interested, LIVE @ THE COVE Bar and Grill (Caryville, TN)
      ref: e28
    - role: link
      name: Profile photo of Live Music at LandShark Bar & Grill
      ref: e29
    - role: button
      name: Interested, Live Music at LandShark Bar & Grill
      ref: e30
    - role: link
      name: Profile photo of Steel Caravan Band at Miciah’s Bar & Live Music!!
      ref: e41
    - role: button
      name: Interested, Steel Caravan Band at Miciah’s Bar & Live Music!!
      ref: e42
    - role: link
      name: Profile photo of LIVE MUSIC WITH HARRY LESTER @ VINTAGE WINE BAR
      ref: e43
    - role: button
      name: Interested, LIVE MUSIC WITH HARRY LESTER @ VINTAGE WINE BAR
      ref: e44
    - role: link
      name: Profile photo of 7 Bridges Marathon 2026
      ref: e45
    - role: button
      name: Interested, 7 Bridges Marathon 2026
      ref: e46
    - role: link
      name: Profile photo of Costume Contest at Miciah’s Bar & Live Music
      ref: e47
    - role: button
      name: Interested, Costume Contest at Miciah’s Bar & Live Music
      ref: e48
    - role: link
      name: Profile photo of Karaoke Thursdays at Miciahs Bar & Live Music
      ref: e49
    - role: button
      name: Interested, Karaoke Thursdays at Miciahs Bar & Live Music
      ref: e50
    - role: link
      name: Profile photo of Karaoke Thursdays at Miciahs Bar & Live Music
      ref: e51
      nth: 1
    - role: button
      name: Interested, Karaoke Thursdays at Miciahs Bar & Live Music
      ref: e52
      nth: 1
    - role: link
      name: Profile photo of Live Music at Beaufort Bar
      ref: e53
    - role: button
      name: Interested, Live Music at Beaufort Bar
      ref: e54
    - role: link
      name: Profile photo of Karaoke Thursdays at Miciahs Bar & Live Music
      ref: e55
      nth: 2
    - role: button
      name: Interested, Karaoke Thursdays at Miciahs Bar & Live Music
      ref: e56
      nth: 2
    - role: listbox
      name: 3 suggested searches
      ref: e57
    - role: option
      name: Chattanooga, Tennessee
      ref: e58
    - role: option
      name: Chattanooga, Oklahoma
      ref: e59
    - role: option
      name: Chattanooga Valley, Georgia
      ref: e60
    - role: button
      name: New message
      ref: e31
    - role: navigation
      name: Facebook
      ref: e32
    - role: navigation
      name: Account Controls and Settings
      ref: e33
    - role: region
      name: Result filters
      ref: e34
    - role: heading
      name: Search results for Chattanooga bar live music
      ref: e35
      level: 1
    - role: heading
      name: Filters
      ref: e36
      level: 2
    - role: main
      name: Search results
      ref: e37
    - role: heading
      name: Notifications
      ref: e38
      level: 1
    - role: heading
      name: New
      ref: e39
      level: 2
    - role: heading
      name: Earlier
      ref: e40
      level: 2
```
{"type":"metadata","viewId":"1b70f9","title":"(3) Chattanooga bar live music - Search Results | Facebook","url":"https://www.facebook.com/search/events/?q=Chattanooga%20bar%20live%20music","locked":true}

### Turn 155 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"key":"ArrowDown","viewId":"1b70f9"}
- mcpDetails: {"description":"Highlight Chattanooga in the location list"}
- namespace: cursor-ide-browser
- toolName: browser_press_key

### Turn 156 (Function)
[tool_response]
Successfully pressed key: ArrowDown (code: ArrowDown)
{"type":"metadata","viewId":"1b70f9"}

### Turn 157 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"key":"Enter","viewId":"1b70f9"}
- mcpDetails: {"description":"Confirm Chattanooga as the location"}
- namespace: cursor-ide-browser
- toolName: browser_press_key

### Turn 158 (Function)
[tool_response]
Successfully pressed key: Enter (code: Enter)
{"type":"metadata","viewId":"1b70f9"}

### Turn 159 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"method":"Runtime.evaluate","params":{"expression":"(() => {\n  const main = document.querySelector('[role=\"main\"]');\n  return {url: location.href, text: main ? main.innerText.replace(/\\n{2,}/g,'\\n').slice(0,3500) : ''};\n})()","returnByValue":true},"viewId":"1b70f9"}
- mcpDetails: {"description":"See whether the Chattanooga location filter applied"}
- namespace: cursor-ide-browser
- toolName: browser_cdp

### Turn 160 (Function)
[tool_response]
{
  "result": {
    "type": "object",
    "value": {
      "text": "FRI, OCT 23 - OCT 24\nIBMA Bluegrass Live!®\n333 people interested · Downtown Chattanooga, TN in Chattanooga, Tennessee\nInterested\nFRI, OCT 30 AT 5 PM\nMagic Birds Live at The Woodshop\n20 people interested · 5500 St Elmo Ave, Chattanooga, TN, United States, Tennessee 37409\nInterested\nSAT, OCT 10 AT 7:30 PM EDT\nLIVE MUSIC: The Johnnys\n19 people interested · 10250 Corporate Park Dr, Loudon, TN, United States, Tennessee 37774\nInterested\nFRI, OCT 23 AT 8 PM EDT AND 1 MORE\nGotcha Covered Featuring Grace Brown Live Music at Luvwoo Bar(FREE)\n14 people interested · Luvwoo Bar\nInterested\nFRI, OCT 9 AT 8:30 PM AND 10 MORE\nLive Music at Beaufort Bar!\n82 people interested · 410 Live Oak St, Beaufort, NC\nInterested\nWED, NOV 11 AT 6 PM\nLIVE @ THE COVE Bar and Grill (Caryville, TN)\n2 people going · The Cove Bar & Grill\nInterested\nFRI, OCT 9 AT 5 PM AND 10 MORE\nLive Music at LandShark Bar & Grill\n83 people interested · 715 1st Street North, Jacksonville Beach, FL, United States, Florida 32250\nInterested\nSAT, OCT 24 AT 9:30 PM\nSteel Caravan Band at Miciah’s Bar & Live Music!!\n5 people going · 229 Medical Park Rd; Suite 120, Mooresville, NC\nInterested\nTOMORROW AT 6:30 PM\nLIVE MUSIC WITH HARRY LESTER @ VINTAGE WINE BAR\n1 person going · 202 Main Street, Dallas, GA, United States, Georgia 30132\nInterested\nSUN, OCT 25 AT 7 AM\n7 Bridges Marathon 2026\n159 people interested · 400 River Street, Chattanooga, TN, United States, Tennessee 37405\nInterested\nSAT, OCT 31 AT 9:30 PM\nCostume Contest at Miciah’s Bar & Live Music\n2 people going · 229 Medical Park Rd; Suite 120, Mooresville, NC\nInterested\nTHU, OCT 22 AT 9:30 PM\nKaraoke Thursdays at Miciahs Bar & Live Music\n2 people going · 229 Medical Park Rd; Suite 120, Mooresville, NC\nInterested\nTHU, OCT 15 AT 9:30 PM\nKaraoke Thursdays at Miciahs Bar & Live Music\n2 people going · 229 Medical Park Rd; Suite 120, Mooresville, NC\nInterested\nSAT, OCT 10 AT 8:30 PM AND 11 MORE\nLive Music at Beaufort Bar\n76 people interested · 410 Live Oak St, Beaufort, NC\nInterested\nTHU, OCT 29 AT 9:30 PM\nKaraoke Thursdays at Miciahs Bar & Live Music\n2 people going · 229 Medical Park Rd; Suite 120, Mooresville, NC\nInterested",
      "url": "https://www.facebook.com/search/events/?q=Chattanooga%20bar%20live%20music"
    }
  }
}
{"type":"metadata","viewId":"1b70f9"}

### Turn 161 (Assistant)
[tool_request: GetDynamicTools]
- namespace: cursor-ide-browser
- toolName: browser_mouse_click_xy
[tool_request: CallDynamicTool]
- arguments: {"method":"Runtime.evaluate","params":{"expression":"(() => {\n  const opt = [...document.querySelectorAll('[role=\"option\"]')].find(o => (o.innerText||'').includes('Chattanooga, Tennessee'));\n  if (!opt) return {ok:false};\n  const r = opt.getBoundingClientRect();\n  return {ok:true, x:r.x, y:r.y, w:r.width, h:r.height, text:opt.innerText};\n})()","returnByValue":true},"viewId":"1b70f9"}
- mcpDetails: {"description":"Get the screen position of the Chattanooga option"}
- namespace: cursor-ide-browser
- toolName: browser_cdp

### Turn 162 (Function)
[tool_response]
{"tool":"browser_mouse_click_xy","description":"Click at viewport coordinates. Prefer browser_click with refs when possible.","inputSchema":{"type":"object","properties":{"x":{"type":"number","description":"Viewport x coordinate."},"y":{"type":"number","description":"Viewport y coordinate."},"button":{"type":"string","enum":["left","right","middle"],"description":"Mouse button. Defaults to left."},"viewId":{"type":"string","description":"Target browser tab ID. If omitted, uses the last interacted tab."},"take_screenshot_afterwards":{"type":"boolean","description":"When true, takes a screenshot after the click completes. Defaults to false."}},"required":["x","y"]}}

### Turn 163 (Function)
[tool_response]
{
  "result": {
    "type": "object",
    "value": {
      "h": 56,
      "ok": true,
      "text": "Chattanooga, Tennessee",
      "w": 278,
      "x": 66,
      "y": 254
    }
  }
}
{"type":"metadata","viewId":"1b70f9"}

### Turn 164 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"viewId":"1b70f9","x":205,"y":282}
- mcpDetails: {"description":"Click the Chattanooga, Tennessee location option"}
- namespace: cursor-ide-browser
- toolName: browser_mouse_click_xy

### Turn 165 (Function)
[tool_response]
### Action: click at position (failed)
Error: browser_mouse_click_xy needs a fresh screenshot. The page changed since the last one.

Suggestion: Take a new screenshot for this tab, then retry with coordinates from it.
- Browser View ID: 1b70f9

### Page state
- Page URL: https://www.facebook.com/search/events/?q=Chattanooga%20bar%20live%20music
- Page Title: (3) Chattanooga bar live music - Search Results | Facebook
- Page Snapshot:
```yaml
- role: document
  name: (3) Chattanooga bar live music - Search Results | Facebook
  ref: root
  children:
    - role: link
      name: Facebook
      ref: e0
    - role: combobox
      name: Search Facebook
      ref: e1
      value: Chattanooga bar live music
      placeholder: Search Facebook
      states: [collapsed]
    - role: button
      name: Facebook menu
      ref: e2
      states: [collapsed]
    - role: button
      name: Messenger
      ref: e3
      states: [collapsed]
    - role: button
      name: Notifications, 3 unread
      ref: e4
      states: [collapsed]
    - role: button
      name: Your profile
      ref: e5
      states: [collapsed]
    - role: link
      name: All
      ref: e6
    - role: link
      name: People
      ref: e7
    - role: link
      name: Reels results
      ref: e8
    - role: link
      name: Marketplace results
      ref: e9
    - role: link
      name: Pages
      ref: e10
    - role: link
      name: Groups results
      ref: e11
    - role: link
      name: Events
      ref: e12
      states: [current]
    - role: combobox
      name: "Filter by Dates: Anytime"
      ref: e13
      states: [collapsed]
    - role: combobox
      name: Location
      ref: e14
      value: Chattanooga
      placeholder: Location
      states: [expanded]
    - role: combobox
      name: "Filter by Categories: Any category"
      ref: e15
      states: [collapsed]
    - role: switch
      name: Popular with friends
      ref: e16
      value: on
      states: [readonly]
    - role: link
      name: Profile photo of IBMA Bluegrass Live!®
      ref: e17
    - role: button
      name: Interested, IBMA Bluegrass Live!®
      ref: e18
    - role: link
      name: Profile photo of Magic Birds Live at The Woodshop
      ref: e19
    - role: button
      name: Interested, Magic Birds Live at The Woodshop
      ref: e20
    - role: link
      name: "Profile photo of LIVE MUSIC: The Johnnys"
      ref: e21
    - role: button
      name: "Interested, LIVE MUSIC: The Johnnys"
      ref: e22
    - role: link
      name: Profile photo of Gotcha Covered Featuring Grace Brown Live Music at Luvwoo Bar(FREE)
      ref: e23
    - role: button
      name: Interested, Gotcha Covered Featuring Grace Brown Live Music at Luvwoo Bar(FREE)
      ref: e24
    - role: link
      name: Profile photo of Live Music at Beaufort Bar!
      ref: e25
    - role: button
      name: Interested, Live Music at Beaufort Bar!
      ref: e26
    - role: link
      name: Profile photo of LIVE @ THE COVE Bar and Grill (Caryville, TN)
      ref: e27
    - role: button
      name: Interested, LIVE @ THE COVE Bar and Grill (Caryville, TN)
      ref: e28
    - role: link
      name: Profile photo of Live Music at LandShark Bar & Grill
      ref: e29
    - role: button
      name: Interested, Live Music at LandShark Bar & Grill
      ref: e30
    - role: link
      name: Profile photo of Steel Caravan Band at Miciah’s Bar & Live Music!!
      ref: e41
    - role: button
      name: Interested, Steel Caravan Band at Miciah’s Bar & Live Music!!
      ref: e42
    - role: link
      name: Profile photo of LIVE MUSIC WITH HARRY LESTER @ VINTAGE WINE BAR
      ref: e43
    - role: button
      name: Interested, LIVE MUSIC WITH HARRY LESTER @ VINTAGE WINE BAR
      ref: e44
    - role: link
      name: Profile photo of 7 Bridges Marathon 2026
      ref: e45
    - role: button
      name: Interested, 7 Bridges Marathon 2026
      ref: e46
    - role: link
      name: Profile photo of Costume Contest at Miciah’s Bar & Live Music
      ref: e47
    - role: button
      name: Interested, Costume Contest at Miciah’s Bar & Live Music
      ref: e48
    - role: link
      name: Profile photo of Karaoke Thursdays at Miciahs Bar & Live Music
      ref: e49
    - role: button
      name: Interested, Karaoke Thursdays at Miciahs Bar & Live Music
      ref: e50
    - role: link
      name: Profile photo of Karaoke Thursdays at Miciahs Bar & Live Music
      ref: e51
      nth: 1
    - role: button
      name: Interested, Karaoke Thursdays at Miciahs Bar & Live Music
      ref: e52
      nth: 1
    - role: link
      name: Profile photo of Live Music at Beaufort Bar
      ref: e53
    - role: button
      name: Interested, Live Music at Beaufort Bar
      ref: e54
    - role: link
      name: Profile photo of Karaoke Thursdays at Miciahs Bar & Live Music
      ref: e55
      nth: 2
    - role: button
      name: Interested, Karaoke Thursdays at Miciahs Bar & Live Music
      ref: e56
      nth: 2
    - role: listbox
      name: 3 suggested searches
      ref: e57
    - role: option
      name: Chattanooga, Tennessee
      ref: e58
    - role: option
      name: Chattanooga, Oklahoma
      ref: e59
    - role: option
      name: Chattanooga Valley, Georgia
      ref: e60
    - role: button
      name: New message
      ref: e31
    - role: navigation
      name: Facebook
      ref: e32
    - role: navigation
      name: Account Controls and Settings
      ref: e33
    - role: region
      name: Result filters
      ref: e34
    - role: heading
      name: Search results for Chattanooga bar live music
      ref: e35
      level: 1
    - role: heading
      name: Filters
      ref: e36
      level: 2
    - role: main
      name: Search results
      ref: e37
    - role: heading
      name: Notifications
      ref: e38
      level: 1
    - role: heading
      name: New
      ref: e39
      level: 2
    - role: heading
      name: Earlier
      ref: e40
      level: 2
```
{"type":"metadata","viewId":"1b70f9","title":"(3) Chattanooga bar live music - Search Results | Facebook","url":"https://www.facebook.com/search/events/?q=Chattanooga%20bar%20live%20music","locked":true}

### Turn 166 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find Facebook pages for Chattanooga bars that post live music so I can open their event lists.","search_term":"site:facebook.com Chattanooga live music Friday Puckett's OR Wanderlinger OR Woodshop OR Oddstory OR \"Feed Co\" OR \"Hi-Fi\" OR \"Naked River\""}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.facebook.com/search/events/?q=Jason%20Lyles%20Puckett","viewId":"1b70f9"}
- mcpDetails: {"description":"Search Facebook for the Puckett's Jason Lyles show"}
- namespace: cursor-ide-browser
- toolName: browser_navigate

### Turn 167 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Friday October 9, 2026

Get ready... - 89 North Music Venue | Facebook](https://www.facebook.com/89northmusic/posts/friday-october-9-2026get-ready-for-an-unforgettable-night-of-music-as-lovesong-b/1527208019450191/)
2. [The Signal | Chattanooga TN | Facebook](https://www.facebook.com/thesignaltn/)
3. [Wanderlinger Brewing Company has... - Chattanooga Choo Choo](https://www.facebook.com/ChattanoogaChooChoo/posts/wanderlinger-brewing-company-has-been-busy-since-their-grand-re-opening-and-we-l/1140066728166914/)
4. [Chattanooga’s Things To Do | hey y’all, i’m in town for the weekend and looking for a club/bar to go to | Facebook](https://www.facebook.com/groups/248826877143102/posts/823720406320410/)
5. [Cherry Street Tavern | Chattanooga TN | Facebook](https://www.facebook.com/cherrystreettavernchattanooga/)

Synthesis:
For Friday, October 9, 2026, 89 North has Lovesong’s two-set New Wave show with DJ Andre; doors open at 7 p.m. [1] The Signal is also a live-music option on Choo Choo Avenue, though the result does not list a Friday lineup. [2] Wanderlinger is at the Choo Choo and supports music/art programming, but no Friday event is shown. [3]

Highlights:
<result id="1">
<title>Friday October 9, 2026

Get ready... - 89 North Music Venue | Facebook</title>
<url>https://www.facebook.com/89northmusic/posts/friday-october-9-2026get-ready-for-an-unforgettable-night-of-music-as-lovesong-b/1527208019450191/</url>
<content>Friday October 9, 2026 Get ready... - 89 North Music Venue | Facebook

## 89 North Music Venue's Post

### 89 North Music Venue

1d · 

Friday October 9, 2026

Get ready for an unforgettable night of music as Lovesong brings their expanded, two-set, deep-dive New Wave concert experience to the iconic 89 North! 

This is not a show to be missed - we're talking a full night of lighting up the stage with the sweet sounds of New Wave, sharing the joy of live music together with you, and making unforgettable memories that will last a lifetime! 

 DJ Andre will be spinning WLIR/WDRE Classics all night long, taking you on a sonic journey through the best of the 80s and beyond! 

So mark your calendars, gather your friends, and get ready to dance the night away with us! 

It's going to be a night to remember! 

Doors 7pm

#89North #Patchogue #LongIsland #LiveMusic #Lovesong #NewWaveResurrected #NewWave #DareToBeDifferent #PartyOutOfBounds #DjAndre #WLIR #WDRE #LongIslandNewWave #NewWaveMusic</content>
</result>

<result id="2">
<title>The Signal | Chattanooga TN | Facebook</title>
<url>https://www.facebook.com/thesignaltn/</url>
<content>## Intro
 
Concerts & Events in Chattanooga 🚂
Located on Choo Choo Ave.

**Page** · Performance & Event Venue

MARATHON LIVE INC
is responsible for this Page

21 Choo Choo Ave., Chattanooga, TN, United States, Tennessee

+1 423-498-4700

info@thesignaltn.com

thesignaltn

thesignaltn

thesignaltn.com

## Photos
 
See all photos

## **The Signal**
4h · Shared with Public
🖤 One week until the saddest party around! 🖤
G…
See more

*
...
Meredith Whitney
I have extra tickets</content>
</result>

<result id="3">
<title>Wanderlinger Brewing Company has... - Chattanooga Choo Choo</title>
<url>https://www.facebook.com/ChattanoogaChooChoo/posts/wanderlinger-brewing-company-has-been-busy-since-their-grand-re-opening-and-we-l/1140066728166914/</url>
<content>Wanderlinger Brewing Company has... - Chattanooga Choo Choo
**
Facebook

Log In

## Chattanooga Choo Choo's post

### **Chattanooga Choo Choo**
July 1 at 6:22 AM·Shared with Public
Wanderlinger Brewing Company has been busy since their grand re-opening and we love to see it. Please join us in welcoming them to The Choo Choo and give them a follow to stay up to date on all of the programming they are bringing to the block!
We are so excited to have another local business on site that supports music and art with fantastic beer and food to share!
🍻🚂🎸🐻🥪

All reactions:
8
**
Like
**
Comment</content>
</result>

<result id="4">
<title>Chattanooga’s Things To Do | hey y’all, i’m in town for the weekend and looking for a club/bar to go to | Facebook</title>
<url>https://www.facebook.com/groups/248826877143102/posts/823720406320410/</url>
<content>Chattanooga’s Things To Do | hey y’all, i’m in town for the weekend and looking for a club/bar to go to | Facebook

Join

What are some 18+ clubs or bars in Chattanooga?

30 comments

2 shares

I think your options are Alan Golds, Reagan’s, and Cabanas but not sure if 18+. Not “club” vibes but still has dancing as others mentioned maybe HiFi Clyde’s. As far as just normal bars there are sooo many but not sure on age! Few I dislike honestly. E… 

- 2y

There are so many. Cherry street tavern. The woodshop at Elmo and many more. Lots bars in Chattanooga. Most with live music on weekends

- 2y

The Dark Roast Chattanooga has some hardcore shows this weekend if you're into that. both shows are 18+ Saturday and Sunday

- 2y</content>
</result>

<result id="5">
<title>Cherry Street Tavern | Chattanooga TN | Facebook</title>
<url>https://www.facebook.com/cherrystreettavernchattanooga/</url>
<content>Cherry Street Tavern | Chattanooga TN | Facebook
Facebook

Log In

Log In
Forgot Account?

# Cherry Street Tavern 
**6.7K** followers • **192** following
Posts
About
Reels
Photos
More

Posts

About

Reels

Photos

Cherry Street Tavern

## Intro
 
Downtown tavern specializing in great food, drinks and entertainment.

**Page** · Pub

719 Cherry Street, Chattanooga, TN, United States, Tennessee

(423) 541-8108

infocherrystreettavern@gmail.com

linktr.ee/Cherrystreettavern

Price Range · $$

98% recommend (41 reviews)

## Photos
 
See all photos

## **Cherry Street Tavern**
5h · Shared with Public
Friday!! Cody Landress-Gibson CODY L-G Album Release ‘Music To Get By On’. With special guests Cody Bolden making his debut and house fav Dalton Mills !! 9pm!!

May be an image of guitar and text

All reactions:
1
**
Like
**
Comment
**

See more from Cherry Street Tavern | Chattanooga TN
See more from Cherry Street Tavern | Chattanooga TN
Email or phone number
Password
Log In
Forgot</content>
</result>
---


### Turn 168 (Function)
[tool_response]
### Action: snapshot
- Total refs: 29
- Interactive refs: 20
- Browser View ID: 1b70f9

### Page state
- Page URL: https://www.facebook.com/search/events/?q=Jason%20Lyles%20Puckett
- Page Title: (3) Jason Lyles Puckett - Search Results | Facebook
- Page Snapshot:
```yaml
- role: document
  name: (3) Jason Lyles Puckett - Search Results | Facebook
  ref: root
  children:
    - role: link
      name: Facebook
      ref: e0
    - role: combobox
      name: Search Facebook
      ref: e1
      value: Jason Lyles Puckett
      placeholder: Search Facebook
      states: [collapsed]
    - role: button
      name: Facebook menu
      ref: e2
      states: [collapsed]
    - role: button
      name: Messenger
      ref: e3
      states: [collapsed]
    - role: button
      name: Notifications, 3 unread
      ref: e4
      states: [collapsed]
    - role: button
      name: Your profile
      ref: e5
      states: [collapsed]
    - role: link
      name: All
      ref: e6
    - role: link
      name: People
      ref: e7
    - role: link
      name: Reels results
      ref: e8
    - role: link
      name: Marketplace results
      ref: e9
    - role: link
      name: Pages
      ref: e10
    - role: link
      name: Groups results
      ref: e11
    - role: link
      name: Events
      ref: e12
      states: [current]
    - role: combobox
      name: "Filter by Dates: Anytime"
      ref: e13
      states: [collapsed]
    - role: combobox
      name: Location
      ref: e14
      placeholder: Location
      states: [collapsed]
    - role: combobox
      name: "Filter by Categories: Any category"
      ref: e15
      states: [collapsed]
    - role: switch
      name: Popular with friends
      ref: e16
      value: on
      states: [readonly]
    - role: link
      name: Profile photo of Thursday Tunes with Jason Lyles
      ref: e17
    - role: button
      name: Interested, Thursday Tunes with Jason Lyles
      ref: e18
    - role: button
      name: New message
      ref: e19
    - role: navigation
      name: Facebook
      ref: e20
    - role: navigation
      name: Account Controls and Settings
      ref: e21
    - role: region
      name: Result filters
      ref: e22
    - role: heading
      name: Search results for Jason Lyles Puckett
      ref: e23
      level: 1
    - role: heading
      name: Filters
      ref: e24
      level: 2
    - role: main
      name: Search results
      ref: e25
    - role: heading
      name: Notifications
      ref: e26
      level: 1
    - role: heading
      name: New
      ref: e27
      level: 2
    - role: heading
      name: Earlier
      ref: e28
      level: 2
```
{"type":"metadata","viewId":"1b70f9","title":"(3) Jason Lyles Puckett - Search Results | Facebook","url":"https://www.facebook.com/search/events/?q=Jason%20Lyles%20Puckett","locked":true}

### Turn 169 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.facebook.com/cherrystreettavernchattanooga/","viewId":"1b70f9"}
- mcpDetails: {"description":"Open Cherry Street Tavern to confirm tonight's band"}
- namespace: cursor-ide-browser
- toolName: browser_navigate
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find other Chattanooga bar Facebook posts advertising live music tonight.","search_term":"\"Friday\" Chattanooga (tavern OR brewery OR grille OR bar) (\"live music\" OR \"tonight\" OR \"9pm\" OR \"8pm\") 2026 facebook"}
- namespace: cursor
- toolName: WebSearch

### Turn 170 (Function)
[tool_response]
### Action: snapshot
- Total refs: 35
- Interactive refs: 27
- Browser View ID: 1b70f9

### Page state
- Page URL: https://www.facebook.com/cherrystreettavernchattanooga/
- Page Title: (3) Facebook
- Page Snapshot:
```yaml
- role: document
  name: (3) Facebook
  ref: root
  children:
    - role: link
      name: Facebook
      ref: e0
    - role: combobox
      name: Search Facebook
      ref: e1
      placeholder: Search Facebook
      states: [collapsed]
    - role: button
      name: Facebook menu
      ref: e2
      states: [collapsed]
    - role: button
      name: Messenger
      ref: e3
      states: [collapsed]
    - role: button
      name: Notifications, 3 unread
      ref: e4
      states: [collapsed]
    - role: button
      name: Your profile
      ref: e5
      states: [collapsed]
    - role: link
      name: View profile cover photo
      ref: e6
    - role: button
      name: Cherry Street Tavern
      ref: e7
      states: [collapsed]
    - role: button
      name: Cherry Street Tavern
      ref: e8
      nth: 1
    - role: link
      name: 6.8K followers
      ref: e9
    - role: link
      name: 192 following
      ref: e10
    - role: button
      name: Message
      ref: e11
    - role: button
      name: Follow
      ref: e12
    - role: button
      name: Search Cherry Street Tavern's profile
      ref: e13
    - role: button
      name: Pub
      ref: e14
    - role: tab
      name: All
      ref: e15
      states: [selected]
    - role: tab
      name: About
      ref: e16
    - role: tab
      name: Reels
      ref: e17
    - role: tab
      name: Photos
      ref: e18
    - role: tab
      name: Followers
      ref: e19
    - role: tab
      name: More profile sections
      ref: e20
      states: [collapsed]
    - role: button
      name: Profile settings see more options
      ref: e21
      states: [collapsed]
    - role: button
      name: 98% recommend (41 reviews)
      ref: e22
    - role: link
      name: 719 Cherry Street, Chattanooga, TN, United States, 37402
      ref: e23
    - role: link
      name: linktr.ee
      ref: e24
    - role: button
      name: Filters
      ref: e25
    - role: button
      name: New message
      ref: e26
    - role: navigation
      name: Facebook
      ref: e27
    - role: navigation
      name: Account Controls and Settings
      ref: e28
    - role: heading
      name: Details
      ref: e29
      level: 2
    - role: heading
      name: Links
      ref: e30
      level: 2
    - role: heading
      name: Posts
      ref: e31
      level: 2
    - role: heading
      name: Notifications
      ref: e32
      level: 1
    - role: heading
      name: New
      ref: e33
      level: 2
    - role: heading
      name: Earlier
      ref: e34
      level: 2
```
{"type":"metadata","viewId":"1b70f9","title":"(3) Facebook","url":"https://www.facebook.com/cherrystreettavernchattanooga/","locked":true}

### Turn 171 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Live Music Schedule — Hi-Fi Clyde's Chattanooga](https://www.hificlydeschattanooga.com/live-music)
2. [The Woodshop Listening Room](https://thewoodshoplisteningroom.com/)
3. [Whiskey Cowgirl | Chattanooga Bar & Restaurant](https://whiskeycowgirltn.com/)
4. [THE BONEYARD – Choo choo](https://choochoo.com/the-boneyard/)
5. [Cody Landress-Gibson Hosts Album Release Show At The Cherry Street Tavern - The Pulse » Chattanooga's Arts & Entertainment Voice](https://www.chattanoogapulse.com/arts_entertainment/music-news/cody-landress-gibson-hosts-album-release-show-at-cherry-stre/)

Synthesis:
Tonight, Friday, October 9, 2026, Hi-Fi Clyde’s has the Stacey Blanton Band at 122 W. Main St.; doors are 8 PM, with a $10 cover and 21+ policy. [1] The Woodshop Listening Room has Forever Bluegrass Fridays at 8 PM, but its listed October 9 event is a separate 6 PM show. [2] Whiskey Cowgirl has DJs on Fridays, not live music. [3]

Highlights:
<result id="1">
<title>Live Music Schedule — Hi-Fi Clyde's Chattanooga</title>
<url>https://www.hificlydeschattanooga.com/live-music</url>
<content>Live Music Schedule — Hi-Fi Clyde's Chattanooga

 

## Stacey Blanton Band

### Friday, October 9

Doors: 8:00PM | 21+ | Cover: $10

### Friday, October 16

Doors: 8:00PM | 21+ | Cover: $10

### Friday, October 23

Doors: 8:00PM | 21+ | Cover: $10

## Tucker Underwood Band

### Friday, October 30

Doors: 8:00PM | 21+ | Cover: $10

### Saturday, October 31

Doors: 8:00PM | 21+ | Cover: $10

### Friday, November 6

Doors: 8:00PM | 21+ | Cover: $10

### Friday, November 13

Doors: 8:00PM | 21+ | Cover: $10

### Friday, November 20

Doors: 8:00PM | 21+ | Cover: $10

### Wednesday, November 25

Doors: 8:00PM | 21+ | Cover: $10

### Friday, November 27

$10 Cover | 8:00PM Doors | 21+

### Saturday, January 30

Doors: 8:00PM | 21+ | Cover: $10

### Where We Are

122 W Main Street

Chattanooga, TN 37408

423.362.8335

### Our Hours

KITCHEN

Sunday - Thursday 11am-10pm

Friday + Saturday 11am-10pm

BAR 

Sunday - Thursday Bar open until 11pm

Friday + Saturday Bar open until 1am</content>
</result>

<result id="2">
<title>The Woodshop Listening Room</title>
<url>https://thewoodshoplisteningroom.com/</url>
<content>## CONCERTS - CRAFT COCKTAILS - BBQ - BREWS

5500 SAINT ELMO AVENUE - CHATTANOOGA, TN
...
## Every THURSDAY 8PM

 Soul night Settle into your Thursday night groove with Scenic City Soul Night, a weekly series at The Woodshop led by Chattanooga’s own Bryant “Bass Hitter” Russell and his band, Bass Hitter & The Prophets. Inspired by ’70s Motown, jazz, and smooth soul, this funky, rotating ensemble features guest vocalists each week and delivers a sensual, cozy soundtrack perfect for unwinding or date night. Expect elevated cocktails, soul food, and deep-pocket grooves in an intimate listening-room setting. Reserve A Table or Seat 

## EVERY FRIDAY 8PM

 Forever Bluegrass Fridays Every Friday night in St. Elmo, the Woodshop Listening Room comes alive with Forever Bluegrass, a Chattanooga tradition curated by Cindy Pinion and the Pinion family. Rooted in the legacy of Boxcar Pinion’s festival and carried forward with heart, Forever Bluegrass gathers some of the region’s finest pickers and singers for a night of driving banjo, soulful fiddle, and harmony-rich storytelling. Different bands each week. Seating is limited, and these nights fill fast — so don’t wait. We are a full time music venue and there can be occasional shows early on Fridays from 6pm - 8pm - separate tickets apply. Consult the calendar below.
...
WHERE: 5500 SAINT ELMO AVE, Chattanooga, TN 37409

WHEN: FRIDAY October 9th, 2026

WHAT TIME: Doors 5PM. Show 6PM

Come early for Dinner & Drink Specials at The Woodshop Listening Room
...
show and for ... a reputation. Proper cocktails. Curated concert experience.
...
Show 6
...
shop Listening Room
...
WHERE: 5500 SAINT ELMO AVE, Chattanooga, ... 37409

WHEN: THURSDAY November 12th, 2026

WHAT TIME: Doors 5PM. Show 6PM - this is before Scenic City Soul at 8pm (requires separate ticket)

Come early for Dinner & Drink Specials at The Woodshop Listening Room
...
, 20
...
Come for the show and ... . Curated concert experience.</content>
</result>

<result id="3">
<title>Whiskey Cowgirl | Chattanooga Bar & Restaurant</title>
<url>https://whiskeycowgirltn.com/</url>
<content>Whiskey Cowgirl | Chattanooga Bar & Restaurant
...
Of course Chattanooga’s finest cattle folk are at Whiskey Cowgirl, where the neon glows, the twang flows, and the good times are 21+ Friday and Saturday after 7PM. We’re a piece of neon-lit paradise right here in Chattanooga. Born from a love for all things western and a passion for pouring good drinks, Whiskey Cowgirl is your go-to spot for a great night out. Our stage is set for live music to get your boots tappin’ with featured country artists every Saturday and DJs on Thursday & Fridays.
...
## Live Music & Line Dances

Are you ready to kick the dust up? At Whiskey Cowgirl, we’ve got the live tunes that’ll keep your boots stompin’. And mark your calendars for the main events – DJs every Thursday & Friday and country artists Saturday at 10PM, our stage welcomes featured country artists ready to turn the joint into a full-blown honky-tonk party. Round up your crew, snag a cold one, and let the country rhythms carry you away.
...
1819 Broad St, Ste 111, Chattanooga, TN 37408
...
All Ages Welcome Sunday – Wednesday 11:00 AM – 12:00 AM All Ages Welcome Thursday – Saturday 11:00 AM – 7:00 PM 18+ Only Thursdays 7:00 PM to 2:00 AM 21+ Only Friday & Saturday 7:00 PM – 2:00 AM Monday Closed</content>
</result>

<result id="4">
<title>THE BONEYARD – Choo choo</title>
<url>https://choochoo.com/the-boneyard/</url>
<content>THE BONEYARD – Choo choo

# THE BONEYARD

# THE BONEYARD

# THE BONEYARD

# THE BONEYARD

## LIVE MUSIC. LOCAL VIBES. GOOD TIMES ALL AROUND

THE BONEYARD is a DIY Bar & Grill / Live Music Venue that serves great cocktails, cold beer & wine and delicious bar food til late. Great for large parties with ample patio space, an art-installation esque barcade, and regular live music. THE BONEYARD loves you and welcomes everyone. Follow their instagram @boneyard.bar for live music calendar and updates!

## contact

423.713.5000

## LOCATION

26 Station Street Chattanooga, TN 37408

## HOURS

- Monday
- Tuesday
- Wednesday
- Thursday
- Friday
- Saturday
- Sunday

- 5pm-1am
- Closed
- 5pm-1am
- 5pm-1am
- 5pm-2am
- 5pm-2am
- 5pm-1am

- Monday
- Tuesday
- Wednesday
- Thursday
- Friday
- Saturday
- Sunday

- 5pm-1am
- Closed
- 5pm-1am
- 5pm-1am
- 5pm-2am
- 5pm-2am
- 5pm-1am

## MORE ABOUT US

## HAPPENINGS

Leave FOMO behind and check out the upcoming events at the Choo Choo.

## GATHER

Come together to laugh, rock out or simply recharge.

## GETTING HERE

You’ll use Interstate 24 if you’re coming from the west or Interstate 75 (I-75) if you’re approaching from the north or south. The Choo Choo is located on Main Street in the Southside district of Chattanooga.</content>
</result>

<result id="5">
<title>Cody Landress-Gibson Hosts Album Release Show At The Cherry Street Tavern - The Pulse » Chattanooga's Arts & Entertainment Voice</title>
<url>https://www.chattanoogapulse.com/arts_entertainment/music-news/cody-landress-gibson-hosts-album-release-show-at-cherry-stre/</url>
<content>Cody Landress-Gibson Hosts Album Release Show At The Cherry Street Tavern - The Pulse » Chattanooga's Arts & Entertainment Voice
...
Self-described as a Piedmont Appalachian Noise Maker, Chattanooga local Americana and alt-country singer-songwriter, Cody Landress-Gibson, is set to release his new album, Music to Get By On, with a special album release show at Cherry Street Tavern this Friday, September 11th, featuring special guests Cody Bolden & The Roadhands and Dalton Mills.
...
Cody Landress-Gibson Album Release Show.

- Friday, September 11.
- Cherry Street Tavern. 719 Cherry St, Chattanooga
- 9 p.m. $10.
- facebook.com/cherrystreettavernchattanooga</content>
</result>
---

Title: The Woodshop Listening Room
URL: https://thewoodshoplisteningroom.com/
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\02b3891f-d047-4edb-b894-48017a931162.txt
Size: 26.4 KB, 411 lines
Use shell / grep / read_file on this path to inspect the page; no follow-up fetch is needed.
---


### Turn 172 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"method":"Runtime.evaluate","params":{"expression":"(() => {\n  const main = document.body.innerText;\n  const i = main.indexOf('Posts');\n  return main.slice(i, i+2500);\n})()","returnByValue":true},"viewId":"1b70f9"}
- mcpDetails: {"description":"Read Cherry Street Tavern's latest posts"}
- namespace: cursor-ide-browser
- toolName: browser_cdp
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Get Spotify or YouTube for Stacey Blanton Band and Cody Landress-Gibson.","search_term":"Stacey Blanton Band Spotify Cody Landress-Gibson Spotify YouTube Music To Get By On"}
- namespace: cursor
- toolName: WebSearch

### Turn 173 (Function)
[tool_response]
{
  "result": {
    "type": "string",
    "value": "Posts\nFilters"
  }
}
{"type":"metadata","viewId":"1b70f9"}

### Turn 174 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Music To Get By On, Cody Landress-Gibson - Qobuz](https://www.qobuz.com/fr-fr/album/music-to-get-by-on-cody-landress-gibson/vrvii3zpfe8f8)
2. [Cody Landress-Gibson Hosts Album Release Show At The Cherry Street Tavern - The Pulse » Chattanooga's Arts & Entertainment Voice](https://www.chattanoogapulse.com/arts_entertainment/music-news/cody-landress-gibson-hosts-album-release-show-at-cherry-stre/)
3. [music | Stacey Blanton](https://www.staceyblanton.com/music)
4. [Damn Cancer - song and lyrics by Stacey Blanton | Spotify](https://open.spotify.com/track/1DkUkeHrcuIlHqdoX6sNNl)
5. [Cody Landress-Gibson | About](https://www.codylandressgibson.com/about)

Synthesis:
Cody Landress-Gibson’s album Music To Get By On was released September 11, 2026 on Coyote Yelp Records; it has nine tracks and runs 31:57. [1][2] The provided results do not show Spotify or YouTube links for the album. Stacey Blanton’s official site says her original music streams on all music platforms, and Spotify lists her track “Damn Cancer.” [3][4]

Highlights:
<result id="1">
<title>Music To Get By On, Cody Landress-Gibson - Qobuz</title>
<url>https://www.qobuz.com/fr-fr/album/music-to-get-by-on-cody-landress-gibson/vrvii3zpfe8f8</url>
<content>Music To Get By On, Cody Landress-Gibson - Qobuz

# Music To Get By On par Cody Landress-Gibson 

- Paru le 11/09/2026 chez Coyote Yelp Records
- Artistes principaux : Cody Landress-Gibson
- Genre : Country

Disponible en

 24-Bit/48 kHz Stereo 

Music To Get By On

Cody Landress-Gibson
...
At Least Tomorrow 

Cody Landress-Gibson, MainArtist, Lyricist, Composer, Guitar (acoustic), Bass, Vocal, Producer - Josh Driver, Guitar (any type) - John Benjamin Davis, Fiddle - Brent Bill, Keyboard - Haley Hamblen, Background Vocals
...
Cody Landress-Gibson, MainArtist, Bass ... ist, Composer, ... - John Benjamin Davis, ... Vocals, Fiddle - Brent Bill, Keyboard - Scott Keil, Drums - Josh Driver, ... ) - Haley Hamblen, Background Vocals
...
Cody Land ... -Gibson, MainArtist, Producer ... John Benjamin Davis
...
Cody Landress ... Gibson, MainArtist, Producer, Guitar ... len, FeaturedArtist, ... als - Scott Keil, Percussion instrument - Josh Driver, Guitar ... - John Benjamin Davis, Fiddle, ... - Brent Bill
...
Cody Land ... Gibson, MainArtist ... - Josh Driver, ... - John Benjamin Davis, ... Vocals - Brent Bill ... Haley Hamblen
...
Cody Land ... ) - John Benjamin Davis, F ... - Brent Bill, Keyboard - Haley Hamblen, Background Vocals
...
Cody Land ... -Gibson, MainArtist, Lyricist, ... , Producer, Guitar (acoustic), Bass, ... - John Benjamin Davis, ... Vocals, ... iddle - Scott Keil, Drums - Josh Driver, Guitar (any type) - Brent Bill, Keyboard - Haley Hamblen, Background Vocals
...
Cody Landress ... , MainArtist ... John Benjamin Davis ... - Brent Bill, ... Scott Keil
...
## À propos

- 1 disque(s) - 9 piste(s)
- Durée totale : 00:31:57

 Artistes principaux : Cody Landress-Gibson 

Compositeur : Cody Landress-Gibson 

Label : Coyote Yelp Records 

Genre : Blues/Country/Folk Country 

 24-Bit/48 kHz Stereo</content>
</result>

<result id="2">
<title>Cody Landress-Gibson Hosts Album Release Show At The Cherry Street Tavern - The Pulse » Chattanooga's Arts & Entertainment Voice</title>
<url>https://www.chattanoogapulse.com/arts_entertainment/music-news/cody-landress-gibson-hosts-album-release-show-at-cherry-stre/</url>
<content>Self-described as a Piedmont Appalachian Noise Maker, Chattanooga local Americana and alt-country singer-songwriter, Cody Landress-Gibson, is set to release his new album, Music to Get By On, with a special album release show at Cherry Street Tavern this Friday, September 11th, featuring special guests Cody Bolden & The Roadhands and Dalton Mills.
...
His latest album, Music to Get By On, showcases his songwriting prowess and his ability to create an Americana soundscape that is unique to him, full of beautiful instrumentation, including what sounds like lap steel guitar, tender acoustic fingerpicking with delicate pull-offs and hammer-ons that create a warm, fireside vibe.

The nine song record is being released on Coyote Yelp Records on September 11th, and it is an impressive outing for Landress-Gibson, showcasing his evolution since his first EP, Beginner’s Luck, released in 2018. Tracks like “At Least Tomorrow," are quite beautiful, like a warm cup of coffee gazing out at the sunrise in the morning, and are an example of one of the more tender Americana love songs on the record.
...
“After this release we have some shows coming up for the remainder of the year in and out of town. I’m still dabbling in my metal band and other projects I have going on. I’m hashing out a few runs next year for this solo project as well. I’ve been writing songs to get together a batch for another record, but I’m not forcing it to happen at a certain time. I’m letting the songs come at their own pace, but another record will be in the future. If I had to guess, maybe 2028. I’m hoping to get out on the road and write more in this next chapter.”
...
.
- Cherry Street Tavern. 719 Cherry St, Chattanooga
- ... .
- ... cherrystreettavernchattanooga</content>
</result>

<result id="3">
<title>music | Stacey Blanton</title>
<url>https://www.staceyblanton.com/music</url>
<content>music | Stacey Blanton

### Original Music Now Streaming On All Music Streaming Platforms</content>
</result>

<result id="4">
<title>Damn Cancer - song and lyrics by Stacey Blanton | Spotify</title>
<url>https://open.spotify.com/track/1DkUkeHrcuIlHqdoX6sNNl</url>
<content>Damn Cancer - song and lyrics by Stacey Blanton | Spotify

Skip
...
# Damn Cancer

Stacey Blanton

• Damn Cancer•2026•4:12•4,402

Artist

Stacey Blanton
...
Popular Tracks by

## Stacey Blanton
...
2026 • Single
...
From the single
...
© 20</content>
</result>

<result id="5">
<title>Cody Landress-Gibson | About</title>
<url>https://www.codylandressgibson.com/about</url>
<content>## Piedmont Appalachian Noise Maker in the Scenic City.

About Cody Landress-Gibson 

Cody Landress-Gibson is a Chattanooga, Tennessee-based singer-songwriter whose music lives at the intersection of Appalachian roots music and the punk-rock DIY ethos that has shaped nearly two decades of his life as a musician. 

Raised in the Piedmont of the Appalachian Mountains, Landress-Gibson began writing and releasing music at 16 while playing in a punk band in North Georgia. Over the years, he has performed throughout the Southeast in projects spanning punk rock, string band music, and American roots traditions, eventually finding his way back to the storytelling and sounds that have long surrounded him. 

Drawing from alt-country, old-time, folk, Americana and punk, Landress-Gibson writes unvarnished songs about living, loving and getting by in Appalachia. His music pairs the storytelling traditions of roots music with the independence, urgency and lack of pretense of his punk-rock beginnings. 

His forthcoming album, Music To Get By On, is his second independent release.

"Like many artists with punk rock roots and singer-songwriter aspirations, Cody Landress-Gibson cites Texas songwriters Townes Van Zandt and Guy Clark as influences. Hints of the former’s visceral worldview and the latter’s storytelling gift flavor Landress-Gibson’s new four-song EP Beginner’s Luck." - Stomp and Stammer</content>
</result>
---


### Turn 175 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"take_screenshot_afterwards":true,"viewId":"1b70f9"}
- mcpDetails: {"description":"See Cherry Street Tavern's Friday post"}
- namespace: cursor-ide-browser
- toolName: browser_snapshot

### Turn 176 (Function)
[tool_response]
### Action: snapshot
- Total refs: 29
- Interactive refs: 21
- Browser View ID: 1b70f9

### Page state
- Page URL: https://www.facebook.com/cherrystreettavernchattanooga/
- Page Title: (3) Facebook
- Page Snapshot:
```yaml
- role: document
  name: (3) Facebook
  ref: root
  children:
    - role: link
      name: Facebook
      ref: e0
    - role: combobox
      name: Search Facebook
      ref: e1
      placeholder: Search Facebook
      states: [collapsed]
    - role: button
      name: Facebook menu
      ref: e2
      states: [collapsed]
    - role: button
      name: Messenger
      ref: e3
      states: [collapsed]
    - role: button
      name: Notifications, 3 unread
      ref: e4
      states: [collapsed]
    - role: button
      name: Your profile
      ref: e5
      states: [collapsed]
    - role: link
      name: View profile cover photo
      ref: e6
    - role: button
      name: Cherry Street Tavern
      ref: e7
      states: [collapsed]
    - role: button
      name: Cherry Street Tavern
      ref: e8
      nth: 1
    - role: link
      name: 6.8K followers
      ref: e9
    - role: link
      name: 192 following
      ref: e10
    - role: button
      name: Message
      ref: e11
    - role: button
      name: Follow
      ref: e12
    - role: button
      name: Search Cherry Street Tavern's profile
      ref: e13
    - role: button
      name: Pub
      ref: e14
    - role: button
      name: Profile settings see more options
      ref: e21
      states: [collapsed]
    - role: button
      name: 98% recommend (41 reviews)
      ref: e22
    - role: link
      name: 719 Cherry Street, Chattanooga, TN, United States, 37402
      ref: e23
    - role: link
      name: linktr.ee
      ref: e24
    - role: button
      name: Filters
      ref: e25
    - role: button
      name: New message
      ref: e26
    - role: navigation
      name: Facebook
      ref: e27
    - role: navigation
      name: Account Controls and Settings
      ref: e28
    - role: heading
      name: Details
      ref: e29
      level: 2
    - role: heading
      name: Links
      ref: e30
      level: 2
    - role: heading
      name: Posts
      ref: e31
      level: 2
    - role: heading
      name: Notifications
      ref: e32
      level: 1
    - role: heading
      name: New
      ref: e33
      level: 2
    - role: heading
      name: Earlier
      ref: e34
      level: 2
```
{"type":"metadata","viewId":"1b70f9","title":"(3) Facebook","url":"https://www.facebook.com/cherrystreettavernchattanooga/","locked":true}

### Turn 177 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"method":"Runtime.evaluate","params":{"expression":"(() => { const el = document.scrollingElement || document.documentElement; el.scrollTop = 1400; return el.scrollTop; })()","returnByValue":true},"viewId":"1b70f9"}
- mcpDetails: {"description":"Scroll down to Cherry Street Tavern posts"}
- namespace: cursor-ide-browser
- toolName: browser_cdp

### Turn 178 (Function)
[tool_response]
{
  "result": {
    "description": "1400",
    "type": "number",
    "value": 1400
  }
}
{"type":"metadata","viewId":"1b70f9"}

### Turn 179 (Assistant)
[tool_request: GetDynamicTools]
- namespace: cursor-ide-browser
- toolName: browser_take_screenshot

### Turn 180 (Function)
[tool_response]
{"tool":"browser_take_screenshot","description":"Take a screenshot of the current page. You can't perform actions based on the screenshot, use browser_snapshot for actions.","inputSchema":{"type":"object","properties":{"type":{"type":"string","description":"Image format for the screenshot. Default is png."},"filename":{"type":"string","description":"File name to save the screenshot to. Defaults to page-{timestamp}.{png|jpeg} if not specified."},"element":{"type":"string","description":"Description of the element, if taking a screenshot of an element"},"ref":{"type":"string","description":"CSS selector for the element, if taking a screenshot of an element"},"fullPage":{"type":"boolean","description":"When true, takes a screenshot of the full scrollable page, instead of the currently visible viewport. Cannot be used with element screenshots."},"viewId":{"type":"string","description":"Target browser tab ID. If omitted, uses the last interacted tab."}},"required":[]}}

### Turn 181 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"viewId":"1b70f9"}
- mcpDetails: {"description":"See the tavern posts after scrolling"}
- namespace: cursor-ide-browser
- toolName: browser_take_screenshot

### Turn 182 (Function)
[tool_response]
Screenshot captured successfully
Filename: page-2026-10-09T19-57-35-908Z.png
Saved to: c:\Users\ARCHVA~2\AppData\Local\Temp\cursor\screenshots\page-2026-10-09T19-57-35-908Z.png
{"type":"metadata","viewId":"1b70f9"}

### Turn 183 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.facebook.com/search/pages/?q=Hi-Fi%20Clyde%27s%20Chattanooga","viewId":"1b70f9"}
- mcpDetails: {"description":"Find the Hi-Fi Clyde's Facebook page"}
- namespace: cursor-ide-browser
- toolName: browser_navigate

### Turn 184 (Function)
[tool_response]
### Action: snapshot
- Total refs: 27
- Interactive refs: 17
- Browser View ID: 1b70f9

### Page state
- Page URL: https://www.facebook.com/search/pages/?q=Hi-Fi%20Clyde%27s%20Chattanooga
- Page Title: (4) Hi-Fi Clyde's Chattanooga - Search Results | Facebook
- Page Snapshot:
```yaml
- role: document
  name: (4) Hi-Fi Clyde's Chattanooga - Search Results | Facebook
  ref: root
  children:
    - role: link
      name: Facebook
      ref: e0
    - role: combobox
      name: Search Facebook
      ref: e1
      value: Hi-Fi Clyde's Chattanooga
      placeholder: Search Facebook
      states: [collapsed]
    - role: button
      name: Facebook menu
      ref: e2
      states: [collapsed]
    - role: button
      name: Messenger, 1 unread
      ref: e3
      states: [collapsed]
    - role: button
      name: Notifications, 3 unread
      ref: e4
      states: [collapsed]
    - role: button
      name: Your profile
      ref: e5
      states: [collapsed]
    - role: link
      name: All
      ref: e6
    - role: link
      name: People
      ref: e7
    - role: link
      name: Reels results
      ref: e8
    - role: link
      name: Marketplace results
      ref: e9
    - role: link
      name: Pages
      ref: e10
      states: [current]
    - role: combobox
      name: Location
      ref: e11
      placeholder: Location
      states: [collapsed]
    - role: combobox
      name: "Filter by Category: Any category"
      ref: e12
      states: [collapsed]
    - role: link
      name: Groups results
      ref: e13
    - role: link
      name: Events
      ref: e14
    - role: link
      name: Profile photo of HiFi Clyde's  Chattanooga
      ref: e15
    - role: button
      name: Follow
      ref: e16
    - role: navigation
      name: Facebook
      ref: e17
    - role: navigation
      name: Account Controls and Settings
      ref: e18
    - role: region
      name: Result filters
      ref: e19
    - role: heading
      name: Search results for Hi-Fi Clyde's Chattanooga
      ref: e20
      level: 1
    - role: heading
      name: Filters
      ref: e21
      level: 2
    - role: main
      name: Search results
      ref: e22
    - role: heading
      name: Chats
      ref: e23
      level: 1
    - role: heading
      name: Chat history is missing
      ref: e24
      level: 2
    - role: heading
      name: Notifications
      ref: e25
      level: 1
    - role: heading
      name: New
      ref: e26
      level: 2
```
{"type":"metadata","viewId":"1b70f9","title":"(4) Hi-Fi Clyde's Chattanooga - Search Results | Facebook","url":"https://www.facebook.com/search/pages/?q=Hi-Fi%20Clyde%27s%20Chattanooga","locked":true}

### Turn 185 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"element":"HiFi Clyde's Chattanooga page","ref":"e15","viewId":"1b70f9"}
- mcpDetails: {"description":"Open the HiFi Clyde's Facebook page"}
- namespace: cursor-ide-browser
- toolName: browser_click

### Turn 186 (Function)
[tool_response]
### Action: click
- Click type: single-click
- Button: left
- Browser View ID: 1b70f9

### Page state
- Page URL: https://www.facebook.com/ClydesOnMain
- Page Title: (3) Hi-Fi Clyde's Chattanooga - Search Results | Facebook
- Page Snapshot:
```yaml
- role: document
  name: (3) Hi-Fi Clyde's Chattanooga - Search Results | Facebook
  ref: root
  children:
    - role: link
      name: Facebook
      ref: e0
    - role: combobox
      name: Search Facebook
      ref: e1
      value: Hi-Fi Clyde's Chattanooga
      placeholder: Search Facebook
      states: [collapsed]
    - role: button
      name: Facebook menu
      ref: e2
      states: [collapsed]
    - role: button
      name: Messenger
      ref: e3
      states: [collapsed]
    - role: button
      name: Notifications, 3 unread
      ref: e4
      states: [collapsed]
    - role: button
      name: Your profile
      ref: e5
      states: [collapsed]
    - role: link
      name: All
      ref: e6
    - role: link
      name: People
      ref: e7
    - role: link
      name: Reels results
      ref: e8
    - role: link
      name: Marketplace results
      ref: e9
    - role: link
      name: Pages
      ref: e10
      states: [current]
    - role: combobox
      name: Location
      ref: e11
      placeholder: Location
      states: [collapsed]
    - role: combobox
      name: "Filter by Category: Any category"
      ref: e12
      states: [collapsed]
    - role: link
      name: Groups results
      ref: e13
    - role: link
      name: Events
      ref: e14
    - role: link
      name: Profile photo of HiFi Clyde's  Chattanooga
      ref: e15
      states: [active, focused]
    - role: button
      name: Follow
      ref: e16
    - role: button
      name: New message
      ref: e27
    - role: navigation
      name: Facebook
      ref: e17
    - role: navigation
      name: Account Controls and Settings
      ref: e18
    - role: region
      name: Result filters
      ref: e19
    - role: heading
      name: Search results for Hi-Fi Clyde's Chattanooga
      ref: e20
      level: 1
    - role: heading
      name: Filters
      ref: e21
      level: 2
    - role: main
      name: Search results
      ref: e22
    - role: heading
      name: Notifications
      ref: e25
      level: 1
    - role: heading
      name: New
      ref: e26
      level: 2
    - role: heading
      name: Earlier
      ref: e28
      level: 2
```
{"type":"metadata","viewId":"1b70f9","title":"(3) Hi-Fi Clyde's Chattanooga - Search Results | Facebook","url":"https://www.facebook.com/ClydesOnMain","locked":true}

### Turn 187 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.facebook.com/ClydesOnMain","viewId":"1b70f9"}
- mcpDetails: {"description":"Open Hi-Fi Clyde's page for tonight's music post"}
- namespace: cursor-ide-browser
- toolName: browser_navigate

### Turn 188 (Function)
[tool_response]
### Action: snapshot
- Total refs: 54
- Interactive refs: 45
- Browser View ID: 1b70f9

### Page state
- Page URL: https://www.facebook.com/ClydesOnMain
- Page Title: (4) Facebook
- Page Snapshot:
```yaml
- role: document
  name: (4) Facebook
  ref: root
  children:
    - role: link
      name: Facebook
      ref: e0
    - role: combobox
      name: Search Facebook
      ref: e1
      placeholder: Search Facebook
      states: [collapsed]
    - role: button
      name: Facebook menu
      ref: e2
      states: [collapsed]
    - role: button
      name: Messenger, 1 unread
      ref: e3
      states: [collapsed]
    - role: button
      name: Notifications, 3 unread
      ref: e4
      states: [collapsed]
    - role: button
      name: Your profile
      ref: e5
      states: [collapsed]
    - role: link
      name: View profile cover photo
      ref: e6
    - role: link
      name: HiFi Clyde's  Chattanooga
      ref: e7
      states: [collapsed]
    - role: button
      name: HiFi Clyde's Chattanooga
      ref: e8
    - role: link
      name: 17K followers
      ref: e9
    - role: link
      name: 32 following
      ref: e10
    - role: button
      name: Message
      ref: e11
    - role: button
      name: Follow
      ref: e12
    - role: button
      name: Search HiFi Clyde's  Chattanooga's profile
      ref: e13
    - role: button
      name: Restaurant
      ref: e14
    - role: tab
      name: All
      ref: e15
      states: [selected]
    - role: tab
      name: About
      ref: e16
    - role: tab
      name: Reels
      ref: e17
    - role: tab
      name: Photos
      ref: e18
    - role: tab
      name: Followers
      ref: e19
    - role: tab
      name: More profile sections
      ref: e20
      states: [collapsed]
    - role: button
      name: Profile settings see more options
      ref: e21
      states: [collapsed]
    - role: button
      name: 96% recommend (2,358 reviews)
      ref: e22
    - role: button
      name: Open now
      ref: e23
    - role: link
      name: 122 W Main St, Chattanooga, TN, United States, 37408
      ref: e24
    - role: link
      name: hificlydeschattanooga.com
      ref: e25
    - role: button
      name: Filters
      ref: e26
    - role: link
      name: HiFi Clyde's  Chattanooga
      ref: e27
      nth: 1
    - role: link
      name: HiFi Clyde's Chattanooga
      ref: e28
    - role: link
      name: "d ͏ r ͏ o ͏ n ͏ p ͏ s ͏ S ͏ o ͏ t ͏ e ͏ t ͏ 2 ͏ 3 ͏ c ͏ : ͏ 7 ͏ i ͏ ͏ l ͏ 3 ͏ r ͏ i ͏ 6 ͏ 0 ͏ t ͏ P ͏ a ͏ O ͏ g ͏ o ͏ 0 ͏ ͏ 1 ͏ f ͏ 2 ͏ e ͏ 7 ͏ 4 ͏ M ͏ 1 ͏ 4 ͏ t ͏ f ͏ 1 ͏ f ͏ 2 ͏ 1 ͏ 0 ͏ g ͏ ͏ g ͏ 2"
      ref: e29
    - role: button
      name: Actions for this post by HiFi Clyde's  Chattanooga
      ref: e30
      states: [collapsed]
    - role: button
      name: See more
      ref: e31
    - role: link
      name: May be an image of text
      ref: e32
    - role: link
      name: May be an image of food
      ref: e33
    - role: button
      name: Like
      ref: e34
    - role: button
      name: React
      ref: e35
    - role: button
      name: Leave a comment
      ref: e36
    - role: button
      name: Share
      ref: e37
    - role: button
      name: Switch to a different profile or Page
      ref: e38
    - role: textbox
      name: Comment as Brooks Saylor
      ref: e39
    - role: button
      name: Comment with an avatar sticker
      ref: e40
      states: [collapsed]
    - role: button
      name: Insert an emoji
      ref: e41
      states: [collapsed]
    - role: button
      name: Attach a photo or video
      ref: e42
    - role: button
      name: Comment with a GIF
      ref: e43
      states: [collapsed]
    - role: button
      name: Comment with a sticker
      ref: e44
      states: [collapsed]
    - role: navigation
      name: Facebook
      ref: e45
    - role: navigation
      name: Account Controls and Settings
      ref: e46
    - role: heading
      name: Details
      ref: e47
      level: 2
    - role: heading
      name: Links
      ref: e48
      level: 2
    - role: heading
      name: Posts
      ref: e49
      level: 2
    - role: heading
      name: HiFi Clyde's Chattanooga
      ref: e50
      level: 2
    - role: heading
      name: Notifications
      ref: e51
      level: 2
    - role: heading
      name: Chats
      ref: e52
      level: 1
    - role: heading
      name: Chat history is missing
      ref: e53
      level: 2
```
{"type":"metadata","viewId":"1b70f9","title":"(4) Facebook","url":"https://www.facebook.com/ClydesOnMain","locked":true}

### Turn 189 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"method":"Runtime.evaluate","params":{"expression":"(() => {\n  const t = document.body.innerText;\n  const i = t.indexOf('Posts');\n  return t.slice(i, i+1800);\n})()","returnByValue":true},"viewId":"1b70f9"}
- mcpDetails: {"description":"Read Hi-Fi Clyde's latest Facebook post"}
- namespace: cursor-ide-browser
- toolName: browser_cdp

### Turn 190 (Function)
[tool_response]
{
  "result": {
    "type": "string",
    "value": "Posts\nFilters\nFacebook\nFacebook\nFacebook\nFacebook\nFacebook\nFacebook\nFacebook\nFacebook\nFacebook\nFacebook\nFacebook\nFacebook\nFacebook\nFacebook\nFacebook\nFacebook\nFacebook\nFacebook\nFacebook\nFacebook\nFacebook\nFacebook\nFacebook\nFacebook\nFacebook\nFacebook\nFacebook\nFacebook\nFacebook\nFacebook\nFacebook\nFacebook\nFacebook\nHiFi Clyde's Chattanooga\nd͏\nr͏\no͏\nn͏\np͏\ns͏\nS͏\no͏\nt͏\ne͏\nt͏\n2͏\n3͏\nc͏\n:͏\n7͏\ni͏\n ͏\nl͏\n3͏\nr͏\ni͏\n6͏\n0͏\nt͏\nP͏\na͏\nO͏\ng͏\no͏\n0͏\n ͏\n1͏\nf͏\n2͏\ne͏\n7͏\n4͏\nM͏\n1͏\n4͏\nt͏\nf͏\n1͏\nf͏\n2͏\n1͏\n0͏\ng͏\n ͏\ng͏\n2͏\nh͏\nu͏\n ͏\n6͏\nl͏\nb͏\na͏\n8͏\n \n·\nHiFi Clyde’s is bringing the heat to Chattanooga Market! Join us Sunday, October 4, for Scenic City Wings, where we’ll be serving up our wings alongside some of Chattan… See more\n1\n\n\n\n\nComment as Brooks Saylor\nFacebook\nFacebook\nFacebook\nFacebook\nFacebook\nFacebook\nFacebook\nFacebook\nFacebook\nFacebook\nFacebook"
  }
}
{"type":"metadata","viewId":"1b70f9"}

### Turn 191 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"url":"https://www.facebook.com/search/events/?q=Wanderlinger%20October%209","viewId":"1b70f9"}
- mcpDetails: {"description":"Search Facebook events for Wanderlinger tonight"}
- namespace: cursor-ide-browser
- toolName: browser_navigate

### Turn 192 (Function)
[tool_response]
### Action: snapshot
- Total refs: 39
- Interactive refs: 30
- Browser View ID: 1b70f9

### Page state
- Page URL: https://www.facebook.com/search/events/?q=Wanderlinger%20October%209
- Page Title: (3) Wanderlinger October 9 - Search Results | Facebook
- Page Snapshot:
```yaml
- role: document
  name: (3) Wanderlinger October 9 - Search Results | Facebook
  ref: root
  children:
    - role: link
      name: Facebook
      ref: e0
    - role: combobox
      name: Search Facebook
      ref: e1
      value: Wanderlinger October 9
      placeholder: Search Facebook
      states: [collapsed]
    - role: button
      name: Facebook menu
      ref: e2
      states: [collapsed]
    - role: button
      name: Messenger
      ref: e3
      states: [collapsed]
    - role: button
      name: Notifications, 3 unread
      ref: e4
      states: [collapsed]
    - role: button
      name: Your profile
      ref: e5
      states: [collapsed]
    - role: link
      name: All
      ref: e6
    - role: link
      name: People
      ref: e7
    - role: link
      name: Reels results
      ref: e8
    - role: link
      name: Marketplace results
      ref: e9
    - role: link
      name: Pages
      ref: e10
    - role: link
      name: Groups results
      ref: e11
    - role: link
      name: Events
      ref: e12
      states: [current]
    - role: combobox
      name: "Filter by Dates: Anytime"
      ref: e13
      states: [collapsed]
    - role: combobox
      name: Location
      ref: e14
      placeholder: Location
      states: [collapsed]
    - role: combobox
      name: "Filter by Categories: Any category"
      ref: e15
      states: [collapsed]
    - role: switch
      name: Popular with friends
      ref: e16
      value: on
      states: [readonly]
    - role: link
      name: Profile photo of Alive at Wanderlinger 9pm
      ref: e17
    - role: button
      name: Interested, Alive at Wanderlinger 9pm
      ref: e18
    - role: link
      name: Profile photo of Swayyvo & Friends
      ref: e19
    - role: button
      name: Interested, Swayyvo & Friends
      ref: e20
    - role: link
      name: Profile photo of Year of October (duo set) live at WanderLinger Brewing Co
      ref: e21
    - role: button
      name: Interested, Year of October (duo set) live at WanderLinger Brewing Co
      ref: e22
    - role: link
      name: Profile photo of Heather Cape at Wanderlinger!
      ref: e23
    - role: button
      name: Interested, Heather Cape at Wanderlinger!
      ref: e24
    - role: link
      name: Profile photo of Medicine Place Stuck In A Dream Tour at Wanderlinger Brewing
      ref: e25
    - role: button
      name: Interested, Medicine Place Stuck In A Dream Tour at Wanderlinger Brewing
      ref: e26
    - role: link
      name: Profile photo of Mardi Gras at WanderLinger
      ref: e27
    - role: button
      name: Interested, Mardi Gras at WanderLinger
      ref: e28
    - role: button
      name: New message
      ref: e29
    - role: navigation
      name: Facebook
      ref: e30
    - role: navigation
      name: Account Controls and Settings
      ref: e31
    - role: region
      name: Result filters
      ref: e32
    - role: heading
      name: Search results for Wanderlinger October 9
      ref: e33
      level: 1
    - role: heading
      name: Filters
      ref: e34
      level: 2
    - role: main
      name: Search results
      ref: e35
    - role: heading
      name: Notifications
      ref: e36
      level: 1
    - role: heading
      name: New
      ref: e37
      level: 2
    - role: heading
      name: Earlier
      ref: e38
      level: 2
```
{"type":"metadata","viewId":"1b70f9","title":"(3) Wanderlinger October 9 - Search Results | Facebook","url":"https://www.facebook.com/search/events/?q=Wanderlinger%20October%209","locked":true}

### Turn 193 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"method":"Runtime.evaluate","params":{"expression":"document.querySelector('[role=\"main\"]').innerText.replace(/\\n{2,}/g,'\\n').slice(0,2500)","returnByValue":true},"viewId":"1b70f9"}
- mcpDetails: {"description":"Read Wanderlinger event dates from Facebook"}
- namespace: cursor-ide-browser
- toolName: browser_cdp

### Turn 194 (Function)
[tool_response]
{
  "result": {
    "type": "string",
    "value": "TOMORROW AT 8:45 PM\nAlive at Wanderlinger 9pm\n10 people interested · Wanderlinger Brewing Company in Chattanooga, Tennessee\nInterested\nTOMORROW AT 9 PM\nSwayyvo & Friends\n1 person going · 55 Station Street, Chattanooga, TN, United States, Tennessee 37408\nInterested\nFRI, OCT 30 AT 5 PM\nYear of October (duo set) live at WanderLinger Brewing Co\n3 people going · Wanderlinger Brewing Company in Chattanooga, Tennessee\nInterested\nSUN, OCT 18 AT 4 PM\nHeather Cape at Wanderlinger!\n2 people going · Wanderlinger Brewing Company in Chattanooga, Tennessee\nInterested\nFRI, FEB 12, 2027 AT 9 PM\nMedicine Place Stuck In A Dream Tour at Wanderlinger Brewing\n2 people going · Wanderlinger Brewing Company in Chattanooga, Tennessee\nInterested\nSAT, FEB 6, 2027 AT 2 PM\nMardi Gras at WanderLinger\n288 people interested · 1400 Market St, Chattanooga, TN\nInterested\nTHU, OCT 22 AT 5 PM\nChattanooga Irish Session at Wanderlinger\n1 person going · 55 Station St, Chattanooga, TN 37408-2818, United States\nInterested\nTHU, NOV 12 AT 5 PM\nChattanooga Irish Session at Wanderlinger\n1 person going · 55 Station St, Chattanooga, TN 37408-2818, United States\nInterested\nSUN, SEP 6\nThe WanderLinger Loop Biker Festival\n141 people interested · Station Street in Chattanooga, Tennessee\nInterested\nFRI, SEP 25\nYear of October (duo set) live at WanderLinger Brewing Co\n3 people went · Wanderlinger Brewing Company in Chattanooga, Tennessee\nInterested\nSAT, AUG 22\nThree Star Revival Live from Wanderlinger\n15 people interested · Wanderlinger Brewing Company in Chattanooga, Tennessee\nInterested\nSAT, AUG 22\nThe Chris Harper Power Hour at Wanderlinger Brewing Company\n1 person went · Wanderlinger Brewing Company in Chattanooga, Tennessee\nInterested\nSAT, AUG 1\nRed Pawn RAWKS Wanderlinger Sat Aug 1st!\n46 people interested · Wanderlinger Brewing Company in Chattanooga, Tennessee\nInterested\nTHU, OCT 8\nChattanooga Irish Session at Wanderlinger\n10 people interested · 55 Station St, Chattanooga, TN 37408-2818, United States\nInterested"
  }
}
{"type":"metadata","viewId":"1b70f9"}

### Turn 195 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"action":"unlock","viewId":"1b70f9"}
- mcpDetails: {"description":"Unlock the browser after the Facebook search"}
- namespace: cursor-ide-browser
- toolName: browser_lock

### Turn 196 (Function)
[tool_response]
Browser unlocked.
{"type":"metadata","viewId":"1b70f9","locked":false}

### Turn 197 (Assistant)
Facebook is logged in, and I searched it. It did not add a new bar or restaurant show for tonight.

The local Events list for today was mostly the Doobie Brothers, a rave at The Signal, and things that are not bar music. A search for Chattanooga bar live music also missed tonight. The next Chattanooga bar shows Facebook actually dated were later: Magic Birds at The Woodshop on October 30, and Swayyvo & Friends plus Alive at WanderLinger tomorrow night.

These three are still the bar and restaurant shows for tonight. They come from the venues’ own pages, not from a Facebook event.

**The Family — 6:00 PM, doors 5:00 PM**  
’70s folk-rock and Muscle Shoals soul. Dinner, BBQ, and a bar. Ticketed.  
[The Woodshop, 5500 Saint Elmo Ave](https://www.google.com/maps/search/?api=1&query=5500+Saint+Elmo+Ave+Chattanooga+TN+37409)  
[Spotify: The Family](https://open.spotify.com/artist/2Tt3YBem4k37Cy2LS6HOfr)

**Jason Lyles Duo — 7:30–9:00 PM, no cover**  
Power-pop, alternative, and Americana.  
[Puckett’s, 2 W Aquarium Way](https://www.google.com/maps/search/?api=1&query=2+W+Aquarium+Way+Chattanooga+TN+37402)  
[His music page](https://www.jasonlylesmusic.com/music)

**Dawn Loves Nash and Jess Goggans — 9:00 PM–midnight**  
Janis Joplin and Jimi Hendrix covers. Restaurant and brewery inside the Choo Choo.  
[WanderLinger, 55 Station St](https://www.google.com/maps/search/?api=1&query=55+Station+Street+Chattanooga+TN+37408)  
[Spotify: Dawn Loves Nash](https://open.spotify.com/artist/6vxg1QINGpjHtQ76lUh98f) · [Janis Joplin](https://open.spotify.com/artist/4NgfOZCL9Ml67xzM0xzIvC)

One more restaurant showed up on its own site while I was checking Facebook pages. Hi-Fi Clyde’s Facebook page did not post it.

**Stacey Blanton Band — doors 8:00 PM, $10, 21+**  
[Hi-Fi Clyde’s, 122 W Main St](https://www.google.com/maps/search/?api=1&query=122+W+Main+St+Chattanooga+TN+37408) · [schedule](https://www.hificlydeschattanooga.com/live-music)  
[Spotify: “Damn Cancer”](https://open.spotify.com/track/1DkUkeHrcuIlHqdoX6sNNl)

### Turn 198 (Human)
<timestamp>Saturday, Oct 17, 2026, 5:03 PM (UTC-4)</timestamp>
<user_query>
find live music tonight, same parameters
</user_query>

### Turn 199 (Assistant)
Tonight is Saturday, October 17. I’ll look for live music at Chattanooga bars and restaurants, with a place link and something to listen to for each act.
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find Saturday night live music at Chattanooga bars and restaurants on October 17, 2026.","search_term":"Chattanooga live music Saturday October 17 2026 bar restaurant Puckett's Woodshop"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Check venue calendars for Saturday October 17 bar and restaurant shows.","search_term":"Hi-Fi Clyde's Cherry Street Tavern Wanderlinger Puckett's live music October 17 2026"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"action":"list"}
- mcpDetails: {"description":"See if the Facebook browser tab is still open"}
- namespace: cursor-ide-browser
- toolName: browser_tabs

### Turn 200 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Chattanooga Music Calendar — Puckett's Restaurant](https://www.puckettsrestaurant.com/chattanooga/music)
2. [Richard Daigle — Puckett's Restaurant](https://www.puckettsrestaurant.com/chattanooga/music/richard-daigle-101726)
3. [The DVL Revue · The Woodshop · Sat, Oct 17 · showmeshows](https://showmeshows.com/chattanooga/events/the-dvl-revue-at-the-woodshop-2026-10-17-getUPb)
4. [The Woodshop Listening Room](https://thewoodshoplisteningroom.com/)
5. [Jonathan Wimpee  — Gate 11 Distillery](https://www.gate11distillery.com/events/emerald-butler-6xgs9-lercp-48rrm-rtac7-zkze4-2wj8j-tjc99-3zzy7-pxpsj-j53rz-wrc4s-jrlrg)

Synthesis:
For Saturday, October 17, 2026, Puckett’s Chattanooga has Richard Daigle from 7:30–9:00 PM at 2 W. Aquarium Way; no cover, with dinner reservations available. [1][2] The Woodshop has The DVL Revue: doors 5 PM, show 6 PM, with BBQ and cocktails. [3][4] Other options include Jonathan Wimpee at Gate 11 Distillery, 7:30–10 PM, and Weedeater with Zeke at The Boneyard, 6 PM–11:30 PM. [5][6]

Highlights:
<result id="1">
<title>Chattanooga Music Calendar — Puckett's Restaurant</title>
<url>https://www.puckettsrestaurant.com/chattanooga/music</url>
<content>Chattanooga Music Calendar — Puckett's Restaurant

 

Oct 17

# Richard Daigle

- Saturday, October 17, 2026
- 7:30 PM 9:00 PM 
- 2 West Aquarium Way Chattanooga, TN, 37402 United States(map)
- Google Calendar ICS

 

# Richard Daigle- 10.17.26

Richard Daigle is a New Orleans born, full-blooded Cajun singer-songwriter with original songs inspired by his one time dinner companion and interview subject John Prine. Daigle’s song “Cajun People” made semi finalist in the prestigious ISC (International Songwriting Competition), and other of his songs made the finals of Seniors Got Talent contest and twice in the Chattanooga finals of TN Songwriter week. Reviewing Daigle’s song “I Still Say We,” Hyperhub Magazine's said the song “is a reflection on the complicated interplay between love, identity and endurance. Richard Daigle has crafted something genuine, and in today’s world of overly policies sound, that honesty is what resonates most.” Reviewing “Cajun People,” BlueRhymez said the song “serves as both a love letter and anthem for the community that raised Daigle…the song pays homage to the vibrant culture and warm hospitality of Louisiana while showcasing his own heartfelt songwriting talent.” Reviewer Robert Silverstein of Roots Music Report said Daigle “is reminiscent of some Arlo Guthrie, some Bob Dylan and of course, the late great John Prine.” Daigle has three albums out, “Average Joe, “Cajun People” and “Gentle Man,” and is currently working on a fourth album with his Chattanooga-based producer Butch Ross.

richarddaigle.com

Show at 7:30 pm, no cover, tips for the artist appreciated, BOOK ONLINE or call 423-708-8505 for show and dinner reservations.

We don’t want y’all to miss out on the music, so when booking your online reservation for a show, please be sure to select the correct date for the show you are wanting to attend. The default setting is to automatically select today’s date. Thanks for spending your evening with us!</content>
</result>

<result id="2">
<title>Richard Daigle — Puckett's Restaurant</title>
<url>https://www.puckettsrestaurant.com/chattanooga/music/richard-daigle-101726</url>
<content>Richard Daigle — Puckett's Restaurant

# Richard Daigle

- Saturday, October 17, 2026
- 7:30 PM 9:00 PM 

- 2 West Aquarium Way Chattanooga, TN, 37402 United States(map)

 

# Richard Daigle- 10.17.26

Richard Daigle is a New Orleans born, full-blooded Cajun singer-songwriter with original songs inspired by his one time dinner companion and interview subject John Prine. Daigle’s song “Cajun People” made semi finalist in the prestigious ISC (International Songwriting Competition), and other of his songs made the finals of Seniors Got Talent contest and twice in the Chattanooga finals of TN Songwriter week. Reviewing Daigle’s song “I Still Say We,” Hyperhub Magazine's said the song “is a reflection on the complicated interplay between love, identity and endurance. Richard Daigle has crafted something genuine, and in today’s world of overly policies sound, that honesty is what resonates most.” Reviewing “Cajun People,” BlueRhymez said the song “serves as both a love letter and anthem for the community that raised Daigle…the song pays homage to the vibrant culture and warm hospitality of Louisiana while showcasing his own heartfelt songwriting talent.” Reviewer Robert Silverstein of Roots Music Report said Daigle “is reminiscent of some Arlo Guthrie, some Bob Dylan and of course, the late great John Prine.” Daigle has three albums out, “Average Joe, “Cajun People” and “Gentle Man,” and is currently working on a fourth album with his Chattanooga-based producer Butch Ross.

richarddaigle.com

Show at 7:30 pm, no cover, tips for the artist appreciated, BOOK ONLINE or call 423-708-8505 for show and dinner reservations.

We don’t want y’all to miss out on the music, so when booking your online reservation for a show, please be sure to select the correct date for the show you are wanting to attend. The default setting is to automatically select today’s date. Thanks for spending your evening with us!</content>
</result>

<result id="3">
<title>The DVL Revue · The Woodshop · Sat, Oct 17 · showmeshows</title>
<url>https://showmeshows.com/chattanooga/events/the-dvl-revue-at-the-woodshop-2026-10-17-getUPb</url>
<content>The DVL Revue · The Woodshop · Sat, Oct 17 · showmeshows

# The DVL Revue at The Woodshop

Saturday, October 17, 2026 at 6:00 PM

Doors 5:00pm· Soul

Featuring international entertainer Darryl Van Leer, The DVL Revue delivers a high-energy, Las Vegas-style live show packed with timeless hits and unforgettable entertainment. Known for dynamic performances the band specializes in crowd-pleasing tributes to Motown, soul, classic rock, and pop legends including The… Read more Show less

Featuring international entertainer Darryl Van Leer, The DVL Revue delivers a high-energy, Las Vegas-style live show packed with timeless hits and unforgettable entertainment. Known for dynamic performances the band specializes in crowd-pleasing tributes to Motown, soul, classic rock, and pop legends including The Temptations, Elton John, Ray Charles, Lionel Richie, The Doobie Brothers, and Little Richard. The DVL Revue brings powerhouse vocals, exceptional musicianship, and nonstop energy to every stage. Every DVL show sells out and we party down at The Woodshop with great musicians and perfo

## Tickets

kickassconcerts.ticketspice.com · Official

## Artist

D

### The Woodshop

Map: 5500 St Elmo Ave· St. Elmo

Website ↗·(423) 803-6165 (4238036165)</content>
</result>

<result id="4">
<title>The Woodshop Listening Room</title>
<url>https://thewoodshoplisteningroom.com/</url>
<content>The Woodshop Listening Room

...

# SHOWS 

 

 

 

 

## The Best-Sounding little music venue in east tennessee

“A large time in a small space!”

## CONCERTS - CRAFT COCKTAILS - BBQ - BREWS

5500 SAINT ELMO AVENUE - CHATTANOOGA, TN

We host a lot of music & entertainment. You can check out this page here for frequently asked questions about parking, tickets, our menu and more! FAQS Page Here

...

Every

...

Come early for Dinner & Drink Specials at The Woodshop Listening Room

...

# Saturday october 17th, 2026

 

 

Featuring international entertainer Darryl Van Leer, The DVL Revue delivers a high-energy, Las Vegas-style live show packed with timeless hits and unforgettable entertainment. Known for dynamic performances the band specializes in crowd-pleasing tributes to Motown, soul, classic rock, and pop legends including The Temptations, Elton John, Ray Charles, Lionel Richie, The Doobie Brothers, and Little Richard. The DVL Revue brings powerhouse vocals, exceptional musicianship, and nonstop energy to every stage. Every DVL show sells out and we party down at The Woodshop with great musicians and performers. Come enjoy a great night of music, food, and cocktails.

A night not to be missed at the best sounding little music venue in Chattanooga!

WHERE: 5500 SAINT ELMO AVE, Chattanooga, TN 37409

WHEN: SATURDAY October 17th, 2026

WHAT TIME: Doors 5PM. Show 6PM

Come for the show and for dinner. BBQ with a reputation. Proper cocktails. Curated concert experience.</content>
</result>

<result id="5">
<title>Jonathan Wimpee  — Gate 11 Distillery</title>
<url>https://www.gate11distillery.com/events/emerald-butler-6xgs9-lercp-48rrm-rtac7-zkze4-2wj8j-tjc99-3zzy7-pxpsj-j53rz-wrc4s-jrlrg</url>
<content>Jonathan Wimpee — Gate 11 Distillery

# Jonathan Wimpee 

- Saturday, October 17, 2026
- 7:30 PM 10:00 PM 

- Gate 11 Distillery 1400 Market Street Chattanooga, TN, 37408 United States(map)

Jonathan Wimpee is one of the areas most talented and prolific guitar players. A musical chameleon, Wimpee is equally at home playing rock, blues, jazz, country, folk, funk, reggae, even dusty old Irish tunes when called upon. For a player primarily know as a guitar slinger, he has an incredibly soulful vocal delivery as well. 

#### Contact

1400 Market St., STE 108 Chattanooga, TN 37402

bill@gate11distillery.com (info@gate11distillery.com) (423) 762-4763 (+14238254283) 

#### Hours

Mon - Tues 1–11 Wed 1–10 Thu 1–11 Fri–Sat 11–11 Sun 12–7</content>
</result>
---

Title: Chattanooga Music Calendar — Puckett's Restaurant
URL: https://www.puckettsrestaurant.com/chattanooga/music
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\ae26fec3-cac6-4030-9e13-9736dcda0b8e.txt
Size: 76.0 KB, 1147 lines
Use shell / grep / read_file on this path to inspect the page; no follow-up fetch is needed.
---

Title: The Woodshop Listening Room
URL: https://thewoodshoplisteningroom.com/
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\dc023455-d680-47b0-9070-6b07c917d957.txt
Size: 32.5 KB, 553 lines
Use shell / grep / read_file on this path to inspect the page; no follow-up fetch is needed.
---


### Turn 201 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Live Music Schedule — Hi-Fi Clyde's Chattanooga](https://www.hificlydeschattanooga.com/live-music)
2. [Cherry Street Tavern Tickets & 2026 Concert Schedule - Chattanooga, TN | Bandsintown](https://www.bandsintown.com/v/10211642-cherry-street-tavern)
3. [Richard Daigle — Puckett's Restaurant](https://www.puckettsrestaurant.com/chattanooga/music/richard-daigle-101726)
4. [What's going on Saturday? - Chattanooga Music Guide](https://chattanoogamusicguide.com/whats-going-on-saturday/)
5. [What's going on Friday?](https://chattanoogamusicguide.com/whats-going-on-friday/)

Synthesis:
For Saturday, October 17, 2026: Hi-Fi Clyde’s has no listed show in the available schedule. Cherry Street Tavern has Liv Noelle Music at 9:00 PM. Puckett’s has Richard Daigle from 7:30–9:00 PM, no cover with tips appreciated. [1][2][3]

Highlights:
<result id="1">
<title>Live Music Schedule — Hi-Fi Clyde's Chattanooga</title>
<url>https://www.hificlydeschattanooga.com/live-music</url>
<content>Live Music Schedule — Hi-Fi Clyde's Chattanooga

 

 

### Friday, October 23

Doors: 8:00PM | 21+ | Cover: $10

## Tucker Underwood Band

### Friday, October 30

Doors: 8:00PM | 21+ | Cover: $10

### Saturday, October 31

Doors: 8:00PM | 21+ | Cover: $10

### Friday, November 6

Doors: 8:00PM | 21+ | Cover: $10

### Friday, November 13

Doors: 8:00PM | 21+ | Cover: $10

## Zech Dallas Band

...

### Friday ... November ... 0

...

8 ... 0PM ... 1 ... Cover ... $ ... 0

### Wednesday,

...

8 ... 0 ... | 21+ ... Cover: $10

### Friday, ... 7

...

Cover ... 0PM Doors | ... 1+

### Saturday, January 30

Doors: 8:00PM | ... 21+ | Cover: $10

...

### Where We Are

122 W Main Street

Chattanooga, TN 37408

423.362.8335

KITCHEN

Sunday - Thursday 11am-10pm

Friday + Saturday 11am-10pm

BAR 

Sunday - Thursday Bar open until 11pm

Friday + Saturday Bar open until 1am</content>
</result>

<result id="2">
<title>Cherry Street Tavern Tickets & 2026 Concert Schedule - Chattanooga, TN | Bandsintown</title>
<url>https://www.bandsintown.com/v/10211642-cherry-street-tavern</url>
<content>Cherry Street Tavern Tickets & 2026 Concert Schedule - Chattanooga, TN | Bandsintown

# Cherry Street Tavern

Chattanooga, TN• 943 Followers• 7 Upcoming concerts

## Upcoming Concerts

OCT 16 FRI

The Constellations 9:00 PM

OCT 17 SAT

Liv Noelle Music 9:00 PM

OCT 22 THU

Lew Card 6:00 PM

OCT 29 THU

Lew Card 6:00 PM

NOV 06 FRI

JM Stevens 8:00 PM

NOV 21 SAT

Randy Steele on Banjo 8:30 PM

NOV 22 SUN

Maddie Medley 9:00 PM

...

## Frequently Asked Questions About Cherry Street Tavern

What’s the best way to get to Cherry Street Tavern?-

Whether you're coming from out of town or just a short drive away, Cherry Street Tavern is located at 719 Cherry St in Chattanooga, TN. For directions and parking info, call them at 1-423-541-8108. Make sure to check out other concerts and live events happening in Chattanooga, TN on Bandsintown.</content>
</result>

<result id="3">
<title>Richard Daigle — Puckett's Restaurant</title>
<url>https://www.puckettsrestaurant.com/chattanooga/music/richard-daigle-101726</url>
<content>Richard Daigle — Puckett's Restaurant

# Richard Daigle

- Saturday, October 17, 2026
- 7:30 PM 9:00 PM 

- 2 West Aquarium Way Chattanooga, TN, 37402 United States(map)

 

# Richard Daigle- 10.17.26

Richard Daigle is a New Orleans born, full-blooded Cajun singer-songwriter with original songs inspired by his one time dinner companion and interview subject John Prine. Daigle’s song “Cajun People” made semi finalist in the prestigious ISC (International Songwriting Competition), and other of his songs made the finals of Seniors Got Talent contest and twice in the Chattanooga finals of TN Songwriter week. Reviewing Daigle’s song “I Still Say We,” Hyperhub Magazine's said the song “is a reflection on the complicated interplay between love, identity and endurance. Richard Daigle has crafted something genuine, and in today’s world of overly policies sound, that honesty is what resonates most.” Reviewing “Cajun People,” BlueRhymez said the song “serves as both a love letter and anthem for the community that raised Daigle…the song pays homage to the vibrant culture and warm hospitality of Louisiana while showcasing his own heartfelt songwriting talent.” Reviewer Robert Silverstein of Roots Music Report said Daigle “is reminiscent of some Arlo Guthrie, some Bob Dylan and of course, the late great John Prine.” Daigle has three albums out, “Average Joe, “Cajun People” and “Gentle Man,” and is currently working on a fourth album with his Chattanooga-based producer Butch Ross.

richarddaigle.com

Show at 7:30 pm, no cover, tips for the artist appreciated, BOOK ONLINE or call 423-708-8505 for show and dinner reservations.

We don’t want y’all to miss out on the music, so when booking your online reservation for a show, please be sure to select the correct date for the show you are wanting to attend. The default setting is to automatically select today’s date. Thanks for spending your evening with us!</content>
</result>

<result id="4">
<title>What's going on Saturday? - Chattanooga Music Guide</title>
<url>https://chattanoogamusicguide.com/whats-going-on-saturday/</url>
<content># What’s going on Saturday?

by

Staff

## Tonight in Chattanooga

 William Tyler, Ringo, Luke Schneider @ Cherry Street Tavern

 Jacob Evans, Zowie Boyd @ The Woodshop

 Snake and the Rabbit @ Oddstory

 The Cutts, Jettison, Zan Teddy, Nor & Sav @ JJ’s Bohemia

 Transport, Repulsion, Yeah Toast @ Redbud

 Red Pawn, Speakeasy @ Songbirds

 Sloppy Street Tacos @ HiFi Clyde’s

 Jimmy G @ Gate 11 Distillery

 Lori Mast & High Gravity @ Puckett’s</content>
</result>

<result id="5">
<title>What's going on Friday?</title>
<url>https://chattanoogamusicguide.com/whats-going-on-friday/</url>
<content>What's going on Friday?

# What’s going on Friday?

by

Staff

## Tonight in Chattanooga

 Lost Bayou Ramblers, Lew Card @ Nightfall

 Lew Card, Magic Birds @ Cherry St. Tavern

 SLRP, Merlin The Cat, Pinch Hitter @ JJ’s Bohemia

 Goddess Anomaly, Dvbby Doo, Lux, Serapher @ Dragon’s Roast

 Beat Up, Shidded, Seventh Day Combatants, Repulsion @ Mad Knight

 Christie Lenee, Kyran Daniel @ Songbirds

 Forever Bluegrass Friday @ The Woodshop

 Eddie Beavers @ Gate 11 Distillery

 The Essentials, Black Jack Saddle @ Barrelhouse Ballroom

 Zech Dallas Band @ Puckett’s

 Bearly Dead @ HiFi Clyde’s</content>
</result>
---


### Turn 202 (Function)
[tool_response]
Open tabs:
[0] "export (1600×1200)" - https://basemap.nationalmap.gov/arcgis/rest/services/USGSTopo/MapServer/export?bbox=-85.176,34.948,-85.152,34.964&bboxSR=4326&imageSR=3857&size=1600,1200&format=png&f=image (viewId: glass-browser-3ed325de-bc52-4450-bfde-6555394fa1ed)

### Turn 203 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm more Saturday bar shows and get listen links for the named acts.","search_term":"Richard Daigle Spotify Cajun People Liv Noelle Spotify Jonathan Wimpee YouTube Darryl Van Leer DVL Revue"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find other Chattanooga bar and brewery music billed for Saturday October 17.","search_term":"Weedeater Boneyard October 17 2026 Whiskey Cowgirl Saturday Wanderlinger Oddstory live music"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"newTab":true,"position":"active","url":"https://www.facebook.com/events/search/?q=live%20music%20Chattanooga"}
- mcpDetails: {"description":"Open Facebook events search for Chattanooga live music"}
- namespace: cursor-ide-browser
- toolName: browser_navigate

### Turn 204 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [RICHARD DAIGLE RELEASES NEW SINGLE "CAJUN PEOPLE," CELEBRATING THE SPIRIT OF HIS HERITAGE](https://www.pressparty.com/pg/newsdesk/PRolivia/view/429351/)
2. [Cajun People | Richard Daigle](https://richarddaigle.bandcamp.com/album/cajun-people)
3. [Richard Daigle music](https://richarddaigle.com/music)
4. [Richard Daigle's from the bayou to the dancefloor on new release "Cajun Getaway" - Kindline Magazine](https://kindlinemagazine.com/richard-daigles-from-the-bayou-to-the-dancefloor-on-new-release-cajun-getaway/)
5. [Balado Regard sur la santé publique](https://www.inspq.qc.ca/balado-regard)

Synthesis:
Richard Daigle’s “Cajun People” is available on major streaming platforms, including Spotify, and is also listed on his Bandcamp album page. The track was released as a single in November 2024 and features Cajun accordion by Chris Stafford. [1][2] The album was released May 22, 2024 and includes “Cajun People,” “Cajun Getaway,” “Lake Verret,” and other tracks. [2] No results identify Liv Noelle, Jonathan Wimpee, Darryl Van Leer, or a “DVL Revue.”

Highlights:
<result id="1">
<title>RICHARD DAIGLE RELEASES NEW SINGLE "CAJUN PEOPLE," CELEBRATING THE SPIRIT OF HIS HERITAGE</title>
<url>https://www.pressparty.com/pg/newsdesk/PRolivia/view/429351/</url>
<content># RICHARD DAIGLE RELEASES NEW SINGLE "CAJUN PEOPLE," CELEBRATING THE SPIRIT OF HIS HERITAGE

# OFFICIAL PRESS RELEASE

---

NEWS PROVIDED BY Olivia Long PR

---

CHATTANOOGA, TN – [November 25] – Americana singer-songwriter Richard Daigle announces the release of his newest single, Cajun People, a heartfelt tribute to the vibrant culture and resilient spirit of his Louisiana roots. This toe-tapping, accordion-infused track invites listeners to a lively party by the bayou, complete with good food, good music, and the unbreakable joie de vivre of</content>
</result>

<result id="2">
<title>Cajun People | Richard Daigle</title>
<url>https://richarddaigle.bandcamp.com/album/cajun-people</url>
<content>Cajun People | Richard Daigle

### by Richard Daigle 

| 1. | Cajun People 03:50 | lyrics | buy track |
| --- | --- | --- | --- |
| VERSE Cajun people got bayou water in their blood. They know life gets messy but they don’t mind the mud. I can’t get good gumbo here in Tennessee. It’s just hot sauce mixed with rice and meat. Gimme that Cajun cooking, gimme the real thing CHORUS I can see the Holy Trinity in the bottom of a big black pot. Cook the rice, put the beer on ice, and count all the blessings you got. Laissez les bons temps rouler, life is better that way. Cajun people, diggy diggy li, we gotta go, diggy diggy lo, Cajun people. VERSE Cajun people are the friendliest you’ll ever know. They always got room for you at the fais dodo. Planted in Louisana with roots deep in France, Living to love and loving to dance, Life is just a two-step of choices and chance. CHORUS I can see the Holy Trinity in the bottom of a big black pot. Cook the rice, put the beer on ice, and count all the blessings you got. Laissez les bons temps rouler, life is better that way. Cajun people, diggy diggy li, we gotta go, diggy diggy lo, Cajun people. BRIDGE Get in a pirogue and row, row, row. Run out of crawfish just call Boudreaux. Nobody worries about tomorrow. CHORUS I can see the Holy Trinity in the bottom of a big black pot. Cook the rice, put the beer on ice, and count all the blessings you got. Laissez les bons temps rouler, life is better that way. Cajun people, diggy diggy li, we gotta go, diggy diggy lo, Cajun people. | | | |
| 2. | Cajun Gertaway (feat. Lon Eldridge) 04:06 | lyrics | buy track |
| VERSE I’m going to Louisiana, gonna leave today The top is down on my Chevrolet, Hey pretty mama, you can ride shotgun. We’ll go thru Alabama and the Mississippi rain, Then roll across Lake Pontchartrain, Down on the bayou we’re gonna have big fun. CHORUS New strings on my guitar, new hope in my heart. Let’s leave the past behind, before we change our mind. Cold beer and crawfish etouffee, it’s a Cajun getaway. VERSE The sun goes down, the moon get higher, Down on the levee there’s a big bonfire, Me sha, it’s gonna make you smile. When the rooster crows, wake up, girl, We’ll ride down to the end of the world, We’ll know we’re there when we hit Grand Isle CHORUS New strings on my guitar, new hope in my heart. Let’s leave the past behind, before we change our mind, Cold beer and crawfish etouffee, it’s a Cajun getaway. VERSE I’m going to Louisiana, gonna leave today, The top is down on my Chevrolet, Hey pretty mama, you can ride shotgun, yea, yea We’ll go thru Alabama and the Mississippi rain Then roll across Lake Pontchartrain, Down on the bayou we’re gonna have big fun Down on the bayou we’re gonna have big fun, yea, yea, yea Down on the bayou we’re gonna have big fun. | | | |
| 3. | Lake Verret 04:00 | lyrics | buy track |
| VERSE 600 miles away is a Cajun hideaway, You can drive there in a day from the outskirts of Atlanta. And see the eagles fly and hear the heron’s cry, Life won’t pass you by in Pierre Part Louisiana. No phone or TV set, blue crabs in the net, Socks are off, feet are wet, as soon as I arrive. His camp is here to stay but Cousin Jerry’s gone away, He’s found a better way, a better paradise. CHORUS On the calm waters of Lake Verret is a chair on a pier where I want to sit. Under the moss hanging from the cypress trees, guarding the secrets of two centuries. All of my troubles I will forget, on the calm waters of Lake Verret. On the calm waters of Lake Verret. VERSE Later on while I’m here I’ll get crawfish and a beer. Now it is so clear, these waters restore my soul. The vision of a man may not see the bigger plan, How it all began in those waters, deep down below CHORUS On the calm waters of Lake Verret is a chair on a pier where I want to sit. Under the moss hanging from the cypress trees, guarding the secrets of two centuries. All of my troubles I will forget, on the calm waters of Lake Verret. On the calm waters of Lake V</content>
</result>

<result id="3">
<title>Richard Daigle music</title>
<url>https://richarddaigle.com/music</url>
<content>Daigle music

CAJUN PEOPLE

Check out this great video

A getaway to south Louisiana is a great getaway!

#### This song, "Big Freight Train," is from my new album "Cajun People."

From my album, "Cajun People."

#### First Day

"First Day," from my album</content>
</result>

<result id="4">
<title>Richard Daigle's from the bayou to the dancefloor on new release "Cajun Getaway" - Kindline Magazine</title>
<url>https://kindlinemagazine.com/richard-daigles-from-the-bayou-to-the-dancefloor-on-new-release-cajun-getaway/</url>
<content>,” is a fun musical getaway that sounds more like an invitation than a song. The release is inspired by the festive spirit of Louisiana’s Cajun and ... traditions, and it immediately puts listeners in a place where music, movement, and collective joy</content>
</result>

<result id="5">
<title>Balado Regard sur la santé publique</title>
<url>https://www.inspq.qc.ca/balado-regard</url>
<content># Balado Regard sur la santé publique

Regard sur la santé publique est une série de baladodiffusion développée et présentée par l’INSPQ. Elle ouvre une perspective différente sur ses travaux et leur impact sur la santé publique, tout en levant le voile sur les scientifiques qui les produisent. L’objectif est de mieux faire comprendre son rôle en surveillance, protection, prévention et promotion de la santé et de rendre ses multiples expertises accessibles à un plus large public.

## Format

Chaque épisode d’une vingtaine de minutes met en scène l’animateur Richard Daigle et une experte ou un expert de l’INSPQ. Dans un échange convivial, ils traitent d’une thématique de santé publique et tentent de répondre aux interrogations et préoccupations que peut avoir la population. Le contenu est divisé en différents segments, le dernier portant sur l’expérience individuelle des spécialistes en entrevue.

Les capsules sont hébergées sur la chaîne YouTube de l’INSPQ, de même que sur les plateformes d’écoute de baladodiffusion BaladoQuébec, Spotify, Apple Podcast et SoundCloud.

## Générique

**Animation **: Richard Daigle
**Réalisation **: Guillaume Gravel-Pilote
**Coordination **: Sybille Jussome

Abonnez-vous à la chaîne YouTube de l’INSPQ pour ne rien manquer !</content>
</result>
---


### Turn 205 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [WEEDEATER + ZEKE 10.17.26 — Boneyard](https://www.boneyardbar.com/calender/weedeater-zeke-101726)
2. [WEEDEATER + ZEKE LIVE AT THE BONEYARD 10.17.26 Tickets, Saturday, October 17  •  6 PM - 11:30 PM | Eventbrite](https://www.eventbrite.com/e/weedeater-zeke-live-at-the-boneyard-101726-tickets-1993639090186)
3. [weedeater — Tone Deaf Touring](http://tonedeaftouring.com/weedeater)
4. [Weedeater Announce 2026 U.S. Fall Tour | Season of Mist](https://www.season-of-mist.com/news/weedeater-2026-07-10/)
5. [Chattanooga Concerts, Festivals, Tickets & Tour Dates 2026 & 2027 – Songkick](https://www.songkick.com/metro-areas/7178-us-chattanooga/october-2026)

Synthesis:
On Saturday, October 17, 2026, The Boneyard in Chattanooga hosts Weedeater with Zeke, plus openers Royal Thunder and Yes Ma’am, from 6:00 PM (doors/event listing) through about 11:30–12:00 PM. [1][2][3][4] Other Chattanooga live music that night includes Lucero at The Barrelhouse Ballroom at 8 PM, STS9 at The Caverns, Slow Blink at Pennington’s Books, Jonathan Wimpee at Gate 11 Distillery at 7:30 PM, and Richard Daigle at Puckett’s at 7:30 PM. [5][6][7]

Highlights:
<result id="1">
<title>WEEDEATER + ZEKE 10.17.26 — Boneyard</title>
<url>https://www.boneyardbar.com/calender/weedeater-zeke-101726</url>
<content>WEEDEATER + ZEKE 10.17.26 — Boneyard

# WEEDEATER + ZEKE 10.17.26

- Saturday, October 17, 2026
- 6:00 PM 11:59 PM 

- The Boneyard 26 Station Street Chattanooga, TN, 37408 United States(map)

 

 

423-713-5000 (+14237135000)</content>
</result>

<result id="2">
<title>WEEDEATER + ZEKE LIVE AT THE BONEYARD 10.17.26 Tickets, Saturday, October 17  •  6 PM - 11:30 PM | Eventbrite</title>
<url>https://www.eventbrite.com/e/weedeater-zeke-live-at-the-boneyard-101726-tickets-1993639090186</url>
<content>WEEDEATER + ZEKE LIVE AT THE BONEYARD 10.17.26 Tickets, Saturday, October 17 • 6 PM - 11:30 PM | Eventbrite

# WEEDEATER + ZEKE LIVE AT THE BONEYARD 10.17.26

By THE BONEYARD

The Boneyard Chattanooga, TN Saturday, October 17 • 6 PM - 11:30 PM

Overview

THE BONEYARD IS SO STOKED TO WELCOME BACK ~ WEEDEATER ~ TO ROCK THE YARD!!! WITH SUPPORT BY ZEKE + OPENERS ROYAL THUNDER & YES MA'AM

Highlights

- 5 hours 30 minutes
- In person

Refund Policy

No refunds

Highlights

- 5 hours 30 minutes
- In person

### The Boneyard

26 Station Street

Chattanooga, TN 37408

Show map</content>
</result>

<result id="3">
<title>weedeater — Tone Deaf Touring</title>
<url>http://tonedeaftouring.com/weedeater</url>
<content>weedeater — Tone Deaf Touring

...

9.17 LEXINGTON KY @ GREEN LANTERN % TICKETS

9.18 ST LOUIS MO @ GOLDEN RECORD # TICKETS

9.19 DAVENPORT IA @ CAPITOL THEATRE $ TICKETS

9.20 GRAND RAPIDS MI @ THE INTERSECTION $ TICKETS

9.22 MEMPHIS TN @ SATELLITE MUSIC HALL $ TICKETS

9.23 AUSTIN TX @ FAR OUT LOUNGE # TICKETS

9.24 EL PASO TX @ LOWBROW PALACE # TICKETS

9.25 TUCSON AZ @ 191 TOOLE # TICKETS

9.26 JACUMBA SPRINGS CA @ JACUMBA HOTEL X TICKETS

9.28 SAN DIEGO CA @ CASBAH # TICKETS

9.29 COSTA MESA CA @ WAYFARER # TICKETS

9.30 FRESNO CA @ MARlO’S # TICKETS

10.01 SAN JOSE CA @ THE RITZ # TICKETS

10.02 SACRAMENTO CA @ COLONIAL THEATRE * TICKETS

10.04 SEATTLE WA @ EL CORAZON * TICKETS

10.05 BOISE ID @ SHRINE BALLROOM * TICKETS

10.07 COLORADO SPRINGS CO @ BLACK SHEEP * TICKETS

10.08 LAWRENCE KS @ THE BOTTLENECK * TICKETS

10.09 MINNEAPOLIS MN @ ZHORA DARLING * TICKETS

10.10 CHICAGO IL @ WC SOCIAL CLUB * TICKETS

10.11 YOUNGSTOWN OH @ WESTSIDE BOWL^ TICKETS

10.13 ROCHESTER NY @ MONTAGE MUSIC HALL* TICKETS

10.14 READING PA @ REVERB * TICKETS

10.15 WASHINGTON DC @ BLACK CAT * TICKETS

10.16 CHARLOTTESVILLE VA @ THE SOUTHERN * TICKETS

10.17 CHATTANOOGA TN @ THE BONEYARD * TICKETS

10.18 SAVANNAH GA @ DISTRICT LIVE * TICKETS

12.20Wilmington NC @ Brooklyn Arts Center w/ ASG and Valient Thorr TICKETS

% = W/ ROYAL THUNDER 

$ = SUPPORTING GWAR

# = W/ ROYAL THUNDER, YES MA’AM

* = W/ ZEKE, ROYAL THUNDER, YES MA’AM

X = WEEDEATER ONLY

^ = WEEDEATER ONLY - EMISSIIONS FROM THE MONOLITH</content>
</result>

<result id="4">
<title>Weedeater Announce 2026 U.S. Fall Tour | Season of Mist</title>
<url>https://www.season-of-mist.com/news/weedeater-2026-07-10/</url>
<content># Weedeater Announce 2026 U.S. Fall Tour

Posted on July 10, 2026

After lighting up the ol’ dusty trail with Conan and Telekinetic Yeti, Weedeater are re-upping with a fresh supply of U.S. tour dates. This fall, the Cape Fear Legends will smoke stages from coast to coast with their buds in Zeke, Royal Thunder and Yes Ma’am.

To pour more Evan Williams onto the fire, along the way, for three special dates, the Weed metal trio will join forces with the mighty GWAR before headlining Day 4 of Emissions from the Monolith.

Get tickets at tonedeaftouring.com/weedeater

Weedeater 2026 U.S. Fall Tour Dates

with Zeke, Royal Thunder & Yes Ma’am + dates supporting GWAR

September 17 – Lexington, KY @ Green Lantern %

September 18 – St. Louis, MO @ Golden Record #

September 19 – Davenport, IA @ Capitol Theatre $

September 20 – Grand Rapids, MI @ The Intersection $

September 22 – Memphis, TN @ Satellite Music $

September 23 – Austin, TX @ Far Out Lounge #

September 24 – El Paso, TX @ Lowbrow Palace #

September 25 – Tuscon, AZ @ 191 Toole #

September 26 – Jacumba Springs, CA @ Jacumba Hotel #

September 28 – San Diego, CA @ Casbah #

September 29 – Costa Mesa, CA @ Wayfarer #

September 30 – Fresno, CA @ Mario’s #

October 1 – San Jose CA @ The Ritz*

October 2 – Sacramento, CA @ Colonial Theatre *

October 4 – Seattle, WA @ El Corazon *

October 5 – Boise, ID @ Shrine Ballroom *

October 7 – Colorado Springs, CO @ Black Sheep *

October 8 – Lawrence, KS @ The Bottleneck *

October 10 – Chicago, IL @ WC Social Club *

October 11 – Youngstown, OH @ Westside Bowl ^

October 13 – Rochester, NY @ Montage Music Hall *

October 14 – Reading, PA @ Reverb *

October 15 – Washington, DC @ Black Cat *

October 17 – Chattanooga, TN @ The Boneyard *

% with Royal Thunder

$ supporting GWAR

# with Royal Thunder & Yes Ma’am

* with Zeke, Royal Thunder & Yes Ma’am

^ Weedeater only at Emissions from the Monolith</content>
</result>

<result id="5">
<title>Chattanooga Concerts, Festivals, Tickets & Tour Dates 2026 & 2027 – Songkick</title>
<url>https://www.songkick.com/metro-areas/7178-us-chattanooga/october-2026</url>
<content>Museum - Old Location, Chattanooga, TN, US 
- Saturday 17 October 2026
- 

 Lucero Joelton Mayfield 

 The Barrelhouse Ballroom, Chattanooga, TN, US 
- 

 STS9 

 The Caverns, Pelham, TN, US 
- 

 Slow Blink 

 Pennington's Books, Chattanooga, TN, US 
-</content>
</result>
---


### Turn 206 (Function)
[tool_response]
### Action: snapshot
- Total refs: 44
- Interactive refs: 39
- Browser View ID: c3eb86

### Page state
- Page URL: https://www.facebook.com/events/search/?q=live%20music%20Chattanooga
- Page Title: Events | Facebook
- Page Snapshot:
```yaml
- role: document
  name: Events | Facebook
  ref: root
  children:
    - role: link
      name: Facebook
      ref: e0
    - role: combobox
      name: Search Facebook
      ref: e1
      placeholder: Search Facebook
      states: [collapsed]
    - role: button
      name: Facebook menu
      ref: e2
      states: [collapsed]
    - role: button
      name: Messenger
      ref: e3
      states: [collapsed]
    - role: button
      name: Notifications
      ref: e4
      states: [collapsed]
    - role: button
      name: Your profile
      ref: e5
      states: [collapsed]
    - role: link
      name: Events
      ref: e6
    - role: combobox
      name: Search events
      ref: e7
      value: live music Chattanooga
      placeholder: Search events
      states: [collapsed]
    - role: combobox
      name: Location
      ref: e8
      placeholder: Location
      states: [collapsed]
    - role: button
      name: Dates
      ref: e9
      states: [collapsed]
    - role: button
      name: Categories
      ref: e10
      states: [collapsed]
    - role: link
      name: Mary McGuinness Live at The Woodshop
      ref: e11
    - role: button
      name: Interested
      ref: e12
    - role: button
      name: Share this event
      ref: e13
    - role: button
      name: More
      ref: e14
      states: [collapsed]
    - role: link
      name: Magic Birds Live at The Woodshop
      ref: e15
    - role: button
      name: Interested
      ref: e16
      nth: 1
    - role: button
      name: Share this event
      ref: e17
      nth: 1
    - role: button
      name: More
      ref: e18
      nth: 1
      states: [collapsed]
    - role: link
      name: Brother and The Hayes Live at the Woodshop
      ref: e19
    - role: button
      name: Interested
      ref: e20
      nth: 2
    - role: button
      name: Share this event
      ref: e21
      nth: 2
    - role: button
      name: More
      ref: e22
      nth: 2
      states: [collapsed]
    - role: link
      name: IBMA Bluegrass Live!®
      ref: e23
    - role: button
      name: Interested
      ref: e24
      nth: 3
    - role: button
      name: Share this event
      ref: e25
      nth: 3
    - role: button
      name: More
      ref: e26
      nth: 3
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e27
    - role: button
      name: Interested
      ref: e28
      nth: 4
    - role: button
      name: Share this event
      ref: e29
      nth: 4
    - role: button
      name: More
      ref: e30
      nth: 4
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e31
      nth: 1
    - role: button
      name: Interested
      ref: e32
      nth: 5
    - role: button
      name: Share this event
      ref: e33
      nth: 5
    - role: button
      name: More
      ref: e34
      nth: 5
      states: [collapsed]
    - role: link
      name: Thomas Cassell & Tim Stafford Live at The Woodshop
      ref: e35
    - role: button
      name: Interested
      ref: e36
      nth: 6
    - role: button
      name: Share this event
      ref: e37
      nth: 6
    - role: button
      name: More
      ref: e38
      nth: 6
      states: [collapsed]
    - role: navigation
      name: Facebook
      ref: e39
    - role: navigation
      name: Account Controls and Settings
      ref: e40
    - role: navigation
      name: Events
      ref: e41
    - role: heading
      name: Search Results
      ref: e42
      level: 1
    - role: main
      name: Search results
      ref: e43
```
{"type":"metadata","viewId":"c3eb86","title":"Events | Facebook","url":"https://www.facebook.com/events/search/?q=live%20music%20Chattanooga","locked":false}

### Turn 207 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"action":"lock","viewId":"c3eb86"}
- mcpDetails: {"description":"Lock Facebook so I can filter events to tonight"}
- namespace: cursor-ide-browser
- toolName: browser_lock
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Get Spotify or YouTube pages for tonight's bar acts.","search_term":"\"open.spotify.com\" \"Richard Daigle\" OR \"Liv Noelle\" OR \"Jonathan Wimpee\" OR Weedeater artist OR \"Darryl Van Leer\""}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Confirm Liv Noelle at Cherry Street Tavern is tonight and find more bar gigs.","search_term":"\"Liv Noelle\" Cherry Street October 17 2026 Whiskey Cowgirl Saturday October 17 artist"}
- namespace: cursor
- toolName: WebSearch

### Turn 208 (Function)
[tool_response]
Browser locked.
{"type":"metadata","viewId":"c3eb86","locked":true}

### Turn 209 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Weedeater (news, biography, albums, line-up, tour dates) | Official Season of Mist band](https://www.season-of-mist.com/bands/weedeater/)
2. [Weedeater - Encyclopaedia Metallum: The Metal Archives](https://www.metal-archives.com/band/view/id/14104)
3. [Reverse Ferret](https://www.reverseferret.rocks/)
4. [Choose a language](https://open.spotify.com/artist/40uWyieMnDCdIlba6Pr7xL?dlsi=c54c082364704a69&nd=1)
5. [...And Justice for Y'all - Album by Weedeater | Spotify](https://open.spotify.com/album/26pJpTljFSq9jmTA45brFZ)

Synthesis:
Weedeater is a Wilmington, North Carolina stoner/sludge metal band. Its current lineup is Dave “Dixie” Collins (vocals/bass), Dave “Shep” Shepherd (guitar/vocals), and Ramzi Ateyeh (drums). [1][2] The supplied results do not identify Richard Daigle, Liv Noelle, or Darryl Van Leer as Weedeater members; Jonathan Wimpee is listed with Chattanooga band Reverse Ferret. [3]

Highlights:
<result id="1">
<title>Weedeater (news, biography, albums, line-up, tour dates) | Official Season of Mist band</title>
<url>https://www.season-of-mist.com/bands/weedeater/</url>
<content>Weedeater (news, biography, albums, line-up, tour dates) | Official Season of Mist band

# Weedeater

Stoner Sludge - United States

Those infamous sludge outlaws WEEDEATER finally return with their long-awaited fifth full-length ‘Goliathan’. Their new album marks the crossroads where true Southern rock and metal meet raw humour, old religion, as well as weed and whiskey. ‘Goliathan’ embodies the band’s trademark shuffle and swagger at their fullest. Syrupy slow riffs are buoyed by canyon-deep bass and some of the hardest-hitting drumming since Keith Moon. Full-on bruisers such as “Cain Enabler”, “Claw of the Sloth”, and the aptly-named “Bully” demonstrate that ‘Goliathan’ is delivering a vintage WEEDEATER and the soon-to-be gold standard of Southern sludge metal. At its founding, the band rose like a doobie phoenix out of the ashes of BUZZOV•EN. When the cult sludge act called it a day, bass player Dave “Dixie” Collins teamed up with guitarist Dave “Shep” Shepherd and founded WEEDEATER in the harbor town of Wilmington about the year 1998. Their crushing and massive first full-length ‘…and Justice for Y’all’ (2001) created an immediate buzz, while critics were struggling to put a tag on their sound. Nearly everybody agreed that stoner rock, doom, sludge and some crusty elements were part of the mix, which the band simply calls “weed metal”. The debut was produced by renowned engineer Billy Anderson (EYEHATEGOD, NEUROSIS) as well as sophomore album ‘Sixteen Tons’ (2002). WEEDEATER went out to perform live with CORROSION OF CONFORMITY and ALABAMA THUNDERPUSSY among others. After some detours of Dixie Dave, who played shortly with BONGZILLA and SOURVEIN, third album ‘God Luck and Good Speed’ hit the world in 2007 and shifted the band’s focus slightly towards the stoner side. The latest full-length ‘Jason… the Dragon’ got delayed when vocalist Dixie Dave lost a toe due to an incident with his favourite shotgun. When the sludge driven album finally came out in 2011, shows in the US and Europe cemented the band’s reputation as a fierce live entity. After signing to Season of Mist, WEEDEATER reissued their full back-catalogue on their new label. Yet the Bible Belt state of North Carolina, USA remains a fertile ground for hemp and stoner rock. ‘Goliathan’ makes the South smoke again. Lean back and let this monster record blow your mind!

### Line-up:

- Dixie Dave : Bass, vocals
- Shep : Guitar, vocals
- Ramzi Ateyeh : Drums

...

founders We ... the ... a ... sl ... their ... in Zeke ... Thunder ... Ma’ ... . ... pour more Evan Williams ... their ... , the Cape Fear, North ... band ... their ... . ... will ... through ... Minnesota, Charlottesville ... , ... .</content>
</result>

<result id="2">
<title>Weedeater - Encyclopaedia Metallum: The Metal Archives</title>
<url>https://www.metal-archives.com/band/view/id/14104</url>
<content># Weedeater

Country of origin:
: United States
Location:
: Wilmington, North Carolina
Status:
: Active
Formed in:
: 1995

Genre:
: Doom/Sludge/Stoner Metal
Themes:
: Marijuana, Drugs, Life, Struggles
Current label:
: Season of Mist

Years active:
: 1995-present 

Contact: info@tonedeaftouring.com Weedeater calls their music "Weed Metal." Pictured from left to right: Dave Shepherd, Dave Collins, Travis Owen. Compilation appearances: - "Truck Drivin' Man" on Absence of Sanity:Rat Town Records Comp. II (Rat Town Records, 2001) - "God Luck and Good Speed" on Let There Be Doom (Southern Lord Recordings, 2002) - "For Evan's Sake" on MeteorCity's 2004 Sampler ... 

- Complete lineup
- Current lineup
- Past members
- Live musicians

| Current | |
| --- | --- |
| "Dixie" Dave Collins | Bass, Vocals (1995-present) |
| See also: Buzzov•en, ex- Cuda, ex- Hail!Hornet, Barstul, ex- Bongzilla, ex- Sourvein, ex-After Forever | |
| Dave "Shep" Shepherd | Guitars (1995-present) |
| See also: Barstul | |
| Past | |
| Keith Kirkum | Drums (1998-2013) |
| Travis "T-Boogie" Owen | Drums (2014-2017) |
| See also: ex- Artimus Pyledriver, ex- Whores., ex- Zoroaster (live), ex-Miller's Tale, ex-Red River Revival | |
| Current (Live) | |
| Ramzi Ateyeh | Drums (2018-present) |
| See also: Buzzov•en, Sourvein, ex- Betrayer, ex- Sunbëarer, ex-Cwic, ex-Doublewide, ex-Notch, ex-S.O.L. (Shit Out of Luck), ex-Stink Bomb | |
| Past (Live) | |
| Travis "T-Boogie" Owen | Drums (2013-2014) |
| See also: ex- Artimus Pyledriver, ex- Whores., ex- Zoroaster (live), ex-Miller's Tale, ex-Red River Revival | |
| Carlos Denogean | Drums (2017, 2018) |
| (R.I.P. 2018) See also: ex- Beard of Antlers, ex- Walpyrgus, ex- ASG (live), ex- Salvación, ex- Volture, ex-Murder Earth | |</content>
</result>

<result id="3">
<title>Reverse Ferret</title>
<url>https://www.reverseferret.rocks/</url>
<content># Reverse Ferret is getting its act together

Reverse Ferret is a Chattanooga band that plays rock, reggae, blues and ballads; mostly covers. We play music that we ourselves really like, and we hope you like it, too. Move to the Groove.

Listen while you scroll. Press Play.

https://www.reverseferret.rocks/wp-content/uploads/2021/02/ReverseFerret-Discovery-08-TheOneILove1.mp3

We are getting the band back together. Jonathan Wimpee, the exceptional jam guitarist and vocalist is joining the line-up.

Reverse Ferret in 2021 from left to right, Paul Porceddu, Mike Salter, Lilly Waters, Christian Craan, Jonathan Wimpee, and John Standridge

Lilly Waters — vocals and tambourine

Jonathan Wimpee — guitars and vocals

Christian Craan — bass

Mike Salter — drums and vocals

Paul Porceddu — violins

John Standridge — keyboards</content>
</result>

<result id="4">
<title>Choose a language</title>
<url>https://open.spotify.com/artist/40uWyieMnDCdIlba6Pr7xL?dlsi=c54c082364704a69&nd=1</url>
<content>Weedeater | Spotify

Resize main navigation

Verified Artist

# Weedeater

70,046 monthly listeners

Follow

## Popular

1

Wizard Fight

4,723,569

2:18

2

God Luck and Good Speed

2,594,139

4:25

3

Jason… the Dragon

1,118,596

5:58

4

Alone

1,701,516

2:14

5

Bully

648,784

1:47

See more

## Popular releases

God Luck and Good Speed

2007 • Album

Jason... The Dragon

2011 • Album

Goliathan

2015 • Album

...And Justice for Y'all

2013 • Album

Sixteen Tons

2003 • Album

The Best of Weedeater

2018 • Album

Bully

2015 • Single

Claw of the Sloth

2015 • Single

...

## Featuring Weedeater

This Is Weedeater

This is Weedeater. The essential tracks, all in one playlist.

Weedeater Radio

...

With Bongzilla, Bongripper, Cough and more

...

## About

70,046 monthly listeners

Weedeater was born the mid-'90s, in Wilmington, NC, originally taking shape as a side project of vocalist/bassist "Dixie" Dave Collins, who was otherwise engaged with sludge metal cult favorites Buzzov*en at the time. However, upon that band's official demise in 1998, Collins was free to concentrate his efforts on Weedeater, which released two sludgecore albums to kick off the new millennium: 2001's And Justice for Y'All and 2002's Sixteen Tons, both produced by stoner specialist Billy Anderson. Collins later decided to tour briefly as bass player for Bongzilla and also found time to lend his four strings to Wilmington neighbors, Sourvein, but continued to work with Weedeater guitarist Shep and drummer Keko, touring relentlessly over the years, with the likes of C.O.C. and Alabama Thunderpussy. Busy as he was, Collins and co. finally got around to recording their third long-player, God Luck and Good Speed, which was release through Southern Lord in 2007. ~ Eduardo Rivadavia, Rovi</content>
</result>

<result id="5">
<title>...And Justice for Y'all - Album by Weedeater | Spotify</title>
<url>https://open.spotify.com/album/26pJpTljFSq9jmTA45brFZ</url>
<content>...And Justice for Y'all - Album by Weedeater | Spotify

...And Justice for Y'all - Album by Weedeater | Spotify</content>
</result>
---


### Turn 210 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Liv Noelle | FranklinTN.com](https://franklintn.com/events/liv-noelle)
2. [Events in Franklin, TN — Festivals, Concerts, Live Music & More | FranklinTN.com](https://franklintn.com/events)
3. [Shows](https://livnoelle.com/shows)

Synthesis:
Liv Noelle is listed at Cherry Street Tavern in Chattanooga, but the provided results do not show an October 17, 2026 date or a “Whiskey Cowgirl” artist. The Franklin listings instead show Liv Noelle at Gray’s on Main on July 24 and other Franklin dates, not October 17. [1][2][3][4]

Highlights:
<result id="1">
<title>Liv Noelle | FranklinTN.com</title>
<url>https://franklintn.com/events/liv-noelle</url>
<content>Liv Noelle | FranklinTN.com

# Liv Noelle

July 24, 2026 8:30 PM – 11:30 PM

Gray’s on Main· 332 Main Street, Franklin, Tennessee, 37064

Free

Event Website

Experience a live blues and rock performance by the trio Liv Noelle at Gray’s on Main in Franklin, Tennessee.

## Event Details

Date

July 24, 2026

Time

8:30 PM – 11:30 PM

Venue

Gray’s on Main

Cost

Free</content>
</result>

<result id="2">
<title>Events in Franklin, TN — Festivals, Concerts, Live Music & More | FranklinTN.com</title>
<url>https://franklintn.com/events</url>
<content>###

...

July ... 0

...

Music

...

Music

...

### Roger Morrison

July 18, 2026· 11:00 AM Gray’s on Main Free

Music

### Running Down Petty + Liv Noelle

July 18, 2026· 6:00 PM Kimbros Pickin' Parlor

Music

...

July

...

Arts & Culture

### Joseph and the Amazing Technicolor Dreamcoat

July 24, 2026· 7:00 PM Franklin Special School District Performing Arts Center

Music

### Liv Noelle

July 24, 2026· 8:30 PM Gray’s on Main Free

Arts & Culture

...

### Power Geo + Liv Noell + Shane Zen

September 12, 2026· 6:00 PM Kimbros Pickin' Parlor

Music

...

### Avery Brown

October 15, 2026· 5:00 PM Gray’s on Main Free

Entertainment

...

### Brandon ... Adams ... Ashley Sofia

October 15, 2026· 7:00 PM Mockingbird Theater $15.00

Entertainment

### Brandon Lee Adams with Ashley Sofia at The Mockingbird Theater

October 15, 2026· 7:00 PM Mockingbird Theater $15.00

Music

### Scott Ivey

October 15, 2026· 8:30 PM Gray’s on Main Free

Music

### The Franklin Theatre Songwriters Series: Black River Entertainment Presents Doug Johnson, Josh Kerr, and Dan Wilson

October 15, 2026· 7:30 PM The Franklin Theatre $50.00

Music

### Brother Theresa

October 16, 2026· 8:30 PM Gray’s on Main Free

Music

### Katie Bates & Andrew Leahey

October 16, 2026· 5:00 PM Gray’s on Main Free

Music

### Michael Rix Solo

October 16, 2026· 7:00 PM Gray’s on Main Free

Music

### Alison Brown

October 17, 2026· 7:00 PM The Franklin Theatre $50.00

### Brooke Spencer

October 17, 2026· 11:00 AM Gray’s on Main Free

Entertainment

### FEAR FEST! Wallace & Gromit: The Curse of the Were-Rabbit (2005)

October 17, 2026· 11:00 AM The Franklin Theatre

### Jake Burman & Company

October 17, 2026· 8:30 PM Gray’s on Main Free

Music

### Jami Grooms

October 17, 2026· 2:00 PM Gray’s on Main Free

### Miles Damaso Group

October 17, 2026· 5:00 PM Gray’s on Main Free

### Alpha conversations

...

Gray

...

October 1 ... , 20 ... 6· ... : ... 0 PM ... ’ ... on Main Free

...

1 ... Main

...

### ... Cary

October 1 ... , ... 2026· ... 5:0 ... PM Gray ... s on Main Free

...

1</content>
</result>

<result id="3">
<title>Shows</title>
<url>https://livnoelle.com/shows</url>
<content>Shows</content>
</result>
---

Title: Events in Franklin, TN — Festivals, Concerts, Live Music & More | FranklinTN.com
URL: https://franklintn.com/events
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\0f9ff490-16fb-4875-a139-3fb3651bdcc8.txt
Size: 61.3 KB, 3541 lines
Use shell / grep / read_file on this path to inspect the page; no follow-up fetch is needed.
---


### Turn 211 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"element":"Dates filter","ref":"e9","viewId":"c3eb86"}
- mcpDetails: {"description":"Open the Facebook date filter"}
- namespace: cursor-ide-browser
- toolName: browser_click
[tool_request: CallDynamicTool]
- arguments: {"url":"https://livnoelle.com/shows"}
- mcpDetails: {"description":"Check Liv Noelle's official show list for tonight"}
- namespace: cursor
- toolName: WebFetch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find a YouTube or Spotify link for Richard Daigle, Liv Noelle, Zeke, and Darryl Van Leer.","search_term":"Richard Daigle Cajun People youtube.com/watch Liv Noelle spotify Zeke band spotify artist Darryl Van Leer youtube"}
- namespace: cursor
- toolName: WebSearch

### Turn 212 (Function)
[tool_response]
### Action: click
- Click type: single-click
- Button: left
- Browser View ID: c3eb86

### Page state
- Page URL: https://www.facebook.com/events/search/?q=live%20music%20Chattanooga
- Page Title: Events | Facebook
- Page Snapshot:
```yaml
- role: document
  name: Events | Facebook
  ref: root
  children:
    - role: link
      name: Facebook
      ref: e0
    - role: combobox
      name: Search Facebook
      ref: e1
      placeholder: Search Facebook
      states: [collapsed]
    - role: button
      name: Facebook menu
      ref: e2
      states: [collapsed]
    - role: button
      name: Messenger
      ref: e3
      states: [collapsed]
    - role: button
      name: Notifications
      ref: e4
      states: [collapsed]
    - role: button
      name: Your profile
      ref: e5
      states: [collapsed]
    - role: link
      name: Events
      ref: e6
    - role: combobox
      name: Search events
      ref: e7
      value: live music Chattanooga
      placeholder: Search events
      states: [collapsed]
    - role: combobox
      name: Location
      ref: e8
      placeholder: Location
      states: [collapsed]
    - role: button
      name: Dates Reset
      ref: e9
      states: [active, focused, expanded]
    - role: button
      name: Reset
      ref: e81
    - role: checkbox
      name: Today
      ref: e82
    - role: checkbox
      name: Today
      ref: e83
      nth: 1
    - role: checkbox
      name: Tomorrow
      ref: e84
    - role: checkbox
      name: Tomorrow
      ref: e85
      nth: 1
    - role: checkbox
      name: This week
      ref: e86
    - role: checkbox
      name: This week
      ref: e87
      nth: 1
    - role: checkbox
      name: This weekend
      ref: e88
    - role: checkbox
      name: This weekend
      ref: e89
      nth: 1
    - role: checkbox
      name: Next week
      ref: e90
    - role: checkbox
      name: Next week
      ref: e91
      nth: 1
    - role: checkbox
      name: Next weekend
      ref: e92
    - role: checkbox
      name: Next weekend
      ref: e93
      nth: 1
    - role: checkbox
      name: In the next month
      ref: e94
    - role: checkbox
      name: In the next month
      ref: e95
      nth: 1
    - role: checkbox
      name: Choose Date
      ref: e96
    - role: checkbox
      name: Choose Date
      ref: e97
      nth: 1
    - role: button
      name: Categories
      ref: e10
      states: [collapsed]
    - role: link
      name: Mary McGuinness Live at The Woodshop
      ref: e11
    - role: button
      name: Interested
      ref: e12
    - role: button
      name: Share this event
      ref: e13
    - role: button
      name: More
      ref: e14
      states: [collapsed]
    - role: link
      name: Magic Birds Live at The Woodshop
      ref: e15
    - role: button
      name: Interested
      ref: e16
      nth: 1
    - role: button
      name: Share this event
      ref: e17
      nth: 1
    - role: button
      name: More
      ref: e18
      nth: 1
      states: [collapsed]
    - role: link
      name: Brother and The Hayes Live at the Woodshop
      ref: e19
    - role: button
      name: Interested
      ref: e20
      nth: 2
    - role: button
      name: Share this event
      ref: e21
      nth: 2
    - role: button
      name: More
      ref: e22
      nth: 2
      states: [collapsed]
    - role: link
      name: IBMA Bluegrass Live!®
      ref: e23
    - role: button
      name: Interested
      ref: e24
      nth: 3
    - role: button
      name: Share this event
      ref: e25
      nth: 3
    - role: button
      name: More
      ref: e26
      nth: 3
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e27
    - role: button
      name: Interested
      ref: e28
      nth: 4
    - role: button
      name: Share this event
      ref: e29
      nth: 4
    - role: button
      name: More
      ref: e30
      nth: 4
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e31
      nth: 1
    - role: button
      name: Interested
      ref: e32
      nth: 5
    - role: button
      name: Share this event
      ref: e33
      nth: 5
    - role: button
      name: More
      ref: e34
      nth: 5
      states: [collapsed]
    - role: link
      name: Thomas Cassell & Tim Stafford Live at The Woodshop
      ref: e35
    - role: button
      name: Interested
      ref: e36
      nth: 6
    - role: button
      name: Share this event
      ref: e37
      nth: 6
    - role: button
      name: More
      ref: e38
      nth: 6
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e44
      nth: 2
    - role: button
      name: Interested
      ref: e45
      nth: 7
    - role: button
      name: Share this event
      ref: e46
      nth: 7
    - role: button
      name: More
      ref: e47
      nth: 7
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e48
      nth: 3
    - role: button
      name: Interested
      ref: e49
      nth: 8
    - role: button
      name: Share this event
      ref: e50
      nth: 8
    - role: button
      name: More
      ref: e51
      nth: 8
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e52
      nth: 4
    - role: button
      name: Interested
      ref: e53
      nth: 9
    - role: button
      name: Share this event
      ref: e54
      nth: 9
    - role: button
      name: More
      ref: e55
      nth: 9
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e56
      nth: 5
    - role: button
      name: Interested
      ref: e57
      nth: 10
    - role: button
      name: Share this event
      ref: e58
      nth: 10
    - role: button
      name: More
      ref: e59
      nth: 10
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e60
      nth: 6
    - role: button
      name: Interested
      ref: e61
      nth: 11
    - role: button
      name: Share this event
      ref: e62
      nth: 11
    - role: button
      name: More
      ref: e63
      nth: 11
      states: [collapsed]
    - role: link
      name: Live Music at Rally Point Grille
      ref: e64
    - role: button
      name: Interested
      ref: e65
      nth: 12
    - role: button
      name: Share this event
      ref: e66
      nth: 12
    - role: button
      name: More
      ref: e67
      nth: 12
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e68
      nth: 7
    - role: button
      name: Interested
      ref: e69
      nth: 13
    - role: button
      name: Share this event
      ref: e70
      nth: 13
    - role: button
      name: More
      ref: e71
      nth: 13
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e72
      nth: 8
    - role: button
      name: Interested
      ref: e73
      nth: 14
    - role: button
      name: Share this event
      ref: e74
      nth: 14
    - role: button
      name: More
      ref: e75
      nth: 14
      states: [collapsed]
    - role: link
      name: Live Music
      ref: e76
      nth: 9
    - role: button
      name: Interested
      ref: e77
      nth: 15
    - role: button
      name: Share this event
      ref: e78
      nth: 15
    - role: button
      name: More
      ref: e79
      nth: 15
      states: [collapsed]
    - role: button
      name: New message
      ref: e80
    - role: navigation
      name: Facebook
      ref: e39
    - role: navigation
      name: Account Controls and Settings
      ref: e40
    - role: navigation
      name: Events
      ref: e41
    - role: heading
      name: Search Results
      ref: e42
      level: 1
    - role: main
      name: Search results
      ref: e43
```
{"type":"metadata","viewId":"c3eb86","title":"Events | Facebook","url":"https://www.facebook.com/events/search/?q=live%20music%20Chattanooga","locked":true}

### Turn 213 (Function)
[tool_response]
Error fetching URL https://livnoelle.com/shows: Error fetching URL, status code: 404 Not Found

### Turn 214 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Cajun People | Richard Daigle](https://richarddaigle.bandcamp.com/album/cajun-people)
2. [Richard Daigle music](https://richarddaigle.com/music)
3. [Richard Daigle's from the bayou to the dancefloor on new release "Cajun Getaway" - Kindline Magazine](https://kindlinemagazine.com/richard-daigles-from-the-bayou-to-the-dancefloor-on-new-release-cajun-getaway/)

Synthesis:
Richard Daigle’s “Cajun People” is available on Spotify and Bandcamp; the album was released May 22, 2024. [1][2] His official site links to a video for the song, but the provided results do not include a YouTube watch URL. [3] “Cajun Getaway” has a YouTube video at youtube.com/watch?v=0qfnpfTD8Ts. [4] No results identify Liv Noelle, Zeke, or Darryl Van Leer in connection with this song.

Highlights:
<result id="1">
<title>Cajun People | Richard Daigle</title>
<url>https://richarddaigle.bandcamp.com/album/cajun-people</url>
<content>Cajun People | Richard Daigle

### by Richard Daigle 

| 1. | Cajun People 03:50 | lyrics | buy track |
| --- | --- | --- | --- |
| VERSE Cajun people got bayou water in their blood. They know life gets messy but they don’t mind the mud. I can’t get good gumbo here in Tennessee. It’s just hot sauce mixed with rice and meat. Gimme that Cajun cooking, gimme the real thing CHORUS I can see the Holy Trinity in the bottom of a big black pot. Cook the rice, put the beer on ice, and count all the blessings you got. Laissez les bons temps rouler, life is better that way. Cajun people, diggy diggy li, we gotta go, diggy diggy lo, Cajun people. VERSE Cajun people are the friendliest you’ll ever know. They always got room for you at the fais dodo. Planted in Louisana with roots deep in France, Living to love and loving to dance, Life is just a two-step of choices and chance. CHORUS I can see the Holy Trinity in the bottom of a big black pot. Cook the rice, put the beer on ice, and count all the blessings you got. Laissez les bons temps rouler, life is better that way. Cajun people, diggy diggy li, we gotta go, diggy diggy lo, Cajun people. BRIDGE Get in a pirogue and row, row, row. Run out of crawfish just call Boudreaux. Nobody worries about tomorrow. CHORUS I can see the Holy Trinity in the bottom of a big black pot. Cook the rice, put the beer on ice, and count all the blessings you got. Laissez les bons temps rouler, life is better that way. Cajun people, diggy diggy li, we gotta go, diggy diggy lo, Cajun people. | | | |
| 2. | Cajun Gertaway (feat. Lon Eldridge) 04:06 | lyrics | buy track |
| VERSE I’m going to Louisiana, gonna leave today The top is down on my Chevrolet, Hey pretty mama, you can ride shotgun. We’ll go thru Alabama and the Mississippi rain, Then roll across Lake Pontchartrain, Down on the bayou we’re gonna have big fun. CHORUS New strings on my guitar, new hope in my heart. Let’s leave the past behind, before we change our mind. Cold beer and crawfish etouffee, it’s a Cajun getaway. VERSE The sun goes down, the moon get higher, Down on the levee there’s a big bonfire, Me sha, it’s gonna make you smile. When the rooster crows, wake up, girl, We’ll ride down to the end of the world, We’ll know we’re there when we hit Grand Isle CHORUS New strings on my guitar, new hope in my heart. Let’s leave the past behind, before we change our mind, Cold beer and crawfish etouffee, it’s a Cajun getaway. VERSE I’m going to Louisiana, gonna leave today, The top is down on my Chevrolet, Hey pretty mama, you can ride shotgun, yea, yea We’ll go thru Alabama and the Mississippi rain Then roll across Lake Pontchartrain, Down on the bayou we’re gonna have big fun Down on the bayou we’re gonna have big fun, yea, yea, yea Down on the bayou we’re gonna have big fun. | | | |
| 3. | Lake Verret 04:00 | lyrics | buy track |
| VERSE 600 miles away is a Cajun hideaway, You can drive there in a day from the outskirts of Atlanta. And see the eagles fly and hear the heron’s cry, Life won’t pass you by in Pierre Part Louisiana. No phone or TV set, blue crabs in the net, Socks are off, feet are wet, as soon as I arrive. His camp is here to stay but Cousin Jerry’s gone away, He’s found a better way, a better paradise. CHORUS On the calm waters of Lake Verret is a chair on a pier where I want to sit. Under the moss hanging from the cypress trees, guarding the secrets of two centuries. All of my troubles I will forget, on the calm waters of Lake Verret. On the calm waters of Lake Verret. VERSE Later on while I’m here I’ll get crawfish and a beer. Now it is so clear, these waters restore my soul. The vision of a man may not see the bigger plan, How it all began in those waters, deep down below CHORUS On the calm waters of Lake Verret is a chair on a pier where I want to sit. Under the moss hanging from the cypress trees, guarding the secrets of two centuries. All of my troubles I will forget, on the calm waters of Lake Verret. On the calm waters of Lake V</content>
</result>

<result id="2">
<title>Richard Daigle music</title>
<url>https://richarddaigle.com/music</url>
<content>Daigle music

CAJUN PEOPLE

Check out this great video

A getaway to south Louisiana is a great getaway!

#### This song, "Big Freight Train," is from my new album "Cajun People."

From my album, "Cajun People."

#### First Day

"First Day," from my album</content>
</result>

<result id="3">
<title>Richard Daigle's from the bayou to the dancefloor on new release "Cajun Getaway" - Kindline Magazine</title>
<url>https://kindlinemagazine.com/richard-daigles-from-the-bayou-to-the-dancefloor-on-new-release-cajun-getaway/</url>
<content>Daigle’s new single, “Cajun Getaway,” is a fun musical getaway that sounds more like an invitation than a song. The release is inspired by the festive spirit of Louisiana’s Cajun and ... place where music, movement, and collective joy are all around. It</content>
</result>
---


### Turn 215 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"element":"Today checkbox","ref":"e82","viewId":"c3eb86"}
- mcpDetails: {"description":"Filter Facebook events to tonight"}
- namespace: cursor-ide-browser
- toolName: browser_click
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find official YouTube videos for Weedeater, Zeke, and Darryl Van Leer.","search_term":"Weedeater \"God Luck and Good Speed\" official youtube.com/watch Zeke \"Death Alley\" youtube Darryl Van Leer youtube"}
- namespace: cursor
- toolName: WebSearch

### Turn 216 (Function)
[tool_response]
### Action: click
- Click type: single-click
- Button: left
- Browser View ID: c3eb86

### Page state
- Page URL: https://www.facebook.com/events/search?q=live%20music%20Chattanooga&filters=eyJmaWx0ZXJfZXZlbnRzX2RhdGVfcmFuZ2U6MCI6IntcIm5hbWVcIjpcImZpbHRlcl9ldmVudHNfZGF0ZVwiLFwiYXJnc1wiOlwiMjAyNi0xMC0xN1wifSJ9
- Page Title: Events | Facebook
- Page Snapshot:
```yaml
- role: document
  name: Events | Facebook
  ref: root
  children:
    - role: link
      name: Facebook
      ref: e0
    - role: combobox
      name: Search Facebook
      ref: e1
      placeholder: Search Facebook
      states: [collapsed]
    - role: button
      name: Facebook menu
      ref: e2
      states: [collapsed]
    - role: button
      name: Messenger
      ref: e3
      states: [collapsed]
    - role: button
      name: Notifications
      ref: e4
      states: [collapsed]
    - role: button
      name: Your profile
      ref: e5
      states: [collapsed]
    - role: link
      name: Events
      ref: e6
    - role: combobox
      name: Search events
      ref: e7
      value: live music Chattanooga
      placeholder: Search events
      states: [collapsed]
    - role: combobox
      name: Location
      ref: e8
      placeholder: Location
      states: [collapsed]
    - role: button
      name: Dates Reset
      ref: e9
      states: [expanded]
    - role: button
      name: Reset
      ref: e81
    - role: checkbox
      name: Today
      ref: e82
      states: [checked]
    - role: checkbox
      name: Today
      ref: e83
      nth: 1
      states: [checked]
    - role: checkbox
      name: Tomorrow
      ref: e84
    - role: checkbox
      name: Tomorrow
      ref: e85
      nth: 1
    - role: checkbox
      name: This week
      ref: e86
    - role: checkbox
      name: This week
      ref: e87
      nth: 1
    - role: checkbox
      name: This weekend
      ref: e88
    - role: checkbox
      name: This weekend
      ref: e89
      nth: 1
    - role: checkbox
      name: Next week
      ref: e90
    - role: checkbox
      name: Next week
      ref: e91
      nth: 1
    - role: checkbox
      name: Next weekend
      ref: e92
    - role: checkbox
      name: Next weekend
      ref: e93
      nth: 1
    - role: checkbox
      name: In the next month
      ref: e94
    - role: checkbox
      name: In the next month
      ref: e95
      nth: 1
    - role: checkbox
      name: Choose Date
      ref: e96
    - role: checkbox
      name: Choose Date
      ref: e97
      nth: 1
    - role: button
      name: Categories
      ref: e10
      states: [collapsed]
    - role: button
      name: New message
      ref: e80
    - role: navigation
      name: Facebook
      ref: e39
    - role: navigation
      name: Account Controls and Settings
      ref: e40
    - role: navigation
      name: Events
      ref: e41
    - role: heading
      name: Search Results
      ref: e42
      level: 1
    - role: main
      name: Search results
      ref: e43
```
{"type":"metadata","viewId":"c3eb86","title":"Events | Facebook","url":"https://www.facebook.com/events/search?q=live%20music%20Chattanooga&filters=eyJmaWx0ZXJfZXZlbnRzX2RhdGVfcmFuZ2U6MCI6IntcIm5hbWVcIjpcImZpbHRlcl9ldmVudHNfZGF0ZVwiLFwiYXJnc1wiOlwiMjAyNi0xMC0xN1wifSJ9","locked":true}

### Turn 217 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Weedeater - 'God Luck and Good Speed' - Kung Fu Necktie in Philadelphia - 2014](https://www.youtube.com/watch?v=XNzzb9fK6cA)
2. [](https://www.youtube.com/watch?v=JedWNTjvgK0)
3. [Jul 27, 2018: "Van Nationals" / Weedeater / zeke at Jasper County Fair Rensselaer, Indiana, United States | Concert Archives](https://www.concertarchives.org/concerts/van-nationals)
4. [Stoner HiVe: Roadburn](https://stonerhive.blogspot.com/search/label/Roadburn)
5. [WEEDEATER | Duck Club Presents](https://theduckclub.com/show/weedeater/)

Synthesis:
Yes. Weedeater’s “God Luck and Good Speed” is available on YouTube, including a 2014 Philadelphia live performance: https://www.youtube.com/watch?v=XNzzb9fK6cA [1] Another full-album-style upload is https://www.youtube.com/watch?v=JedWNTjvgK0 [2] Zeke’s “Death Alley” is listed in their 2018 setlist, but no official YouTube video appears in these results. [3] Death Alley’s live material is documented from Roadburn, but no official YouTube link is provided. [4] No Darryl Van Leer YouTube result appears.

Highlights:
<result id="1">
<title>Weedeater - 'God Luck and Good Speed' - Kung Fu Necktie in Philadelphia - 2014</title>
<url>https://www.youtube.com/watch?v=XNzzb9fK6cA</url>
<content># Weedeater - 'God Luck and Good Speed' - Kung Fu Necktie in Philadelphia - 2014

- Channel: Spiffydigs
- Length: 04:05
- Views: 848.9K
- Keywords: Weedeater, God Luck and Good Speed, Kung Fu Necktie, Philadelphia
- Language: en

## Description

Weedeater http://www.weedmetal.com/ performs 'God Luck and Good Speed' at Kung Fu Necktie http://www.kungfunecktie.com/ in Philadelphia. Listen to Weedeater for free at http://weedeater.bandcamp.com/music and remember to support the band by liking on facebook https://www.facebook.com/weedmetal and purchasing the music.

## Transcript

he [Music] w [Applause] [Music] [Music] down [Music] see smile [Music] time good luck and good Spain [Music] I [Music] voice [Music] is not good [Music] oh [Music]</content>
</result>

<result id="2">
<title></title>
<url>https://www.youtube.com/watch?v=JedWNTjvgK0</url>
<content>Weedeater - God Luck and Good Speed - YouTube

About Press Copyright Contact us Creators Advertise Developers Terms Privacy Policy & Safety How YouTube works Test new features NFL Sunday Ticket</content>
</result>

<result id="3">
<title>Jul 27, 2018: "Van Nationals" / Weedeater / zeke at Jasper County Fair Rensselaer, Indiana, United States | Concert Archives</title>
<url>https://www.concertarchives.org/concerts/van-nationals</url>
<content># "Van Nationals" / Weedeater / zeke
**
** Van Nationals
**Jul 27, 2018
(8 years ago)
** Jasper County Fair 
**Rensselaer, Indiana, United States
**
+ Add To Archive
 
** Edit Concert
## Band Line-up (3)
 
"Van Nationals"
 
Weedeater
 
zeke
## Concert Details
**Date:**
Friday, July 27, 2018
**Venue:**
Jasper County Fair
**Location:**
Rensselaer, Indiana, United States
nextstay
CC
SettingsOffArabicChineseEnglishFrenchGermanHindiPortugueseSpanish
Font ColorwhiteFont Opacity100%Font Size100%Font FamilyArialText ShadownoneBackground ColorblackBackground Opacity50%Window ColorblackWindow Opacity0%
WhiteBlackRedGreenBlueYellowMagentaCyan
100%75%50%25%
200%175%150%125%100%75%50%
ArialGeorgiaGaramondCourier NewTahomaTimes New RomanTrebuchet MSVerdana
NoneRaisedDepressedUniformDrop Shadow
WhiteBlackRedGreenBlueYellowMagentaCyan
100%75%50%25%0%
WhiteBlackRedGreenBlueYellowMagentaCyan
100%75%50%25%0%
Video Muted
## Band Genres
|****Classic Rock**|1 band|
|### Classic Rock:
* "Van Nationals"|
|****Doom Metal**|1 band|
|### Doom Metal:
* Weedeater|
|****Drone**|1 band|
|### Drone:
* Weedeater|
|****Drone Metal**|1 band|
|### Drone Metal:
* Weedeater|
|****Ebm**|1 band|
|### Ebm:
* "Van Nationals"|
|****Electro-Industrial**|1 band|
|### Electro-Industrial:
* "Van Nationals"|
|****Experimental Hip Hop**|1 band|
|### Experimental Hip Hop:
* zeke|
|****Futurepop**|1 band|
|### Futurepop:
* "Van Nationals"|
|****Glam Metal**|1 band|
|### Glam Metal:
* "Van Nationals"|
|****Hard Rock**|1 band|
|### Hard Rock:
* "Van Nationals"|
|****Hardcore Punk**|1 band|
|### Hardcore Punk:
* zeke|
|****Punk**|1 band|
|### Punk:
* zeke|
|****Punk Rock**|1 band|
|### Punk Rock:
* zeke|
|****Rock**|1 band|
|### Rock:
* "Van Nationals"|
|****Skate Punk**|1 band|
|### Skate Punk:
* zeke|
|****Sludge Metal**|1 band|
|### Sludge Metal:
* Weedeater|
|****Speed Metal**|1 band|
|### Speed Metal:
* zeke|
|****Stoner Metal**|1 band|
|### Stoner Metal:
* Weedeater|
|****Stoner Rock**|1 band|
|### Stoner Rock:
* Weedeater|
|****Hardcore**|1 band|
|### Hardcore:
* zeke|
** Show more genres
Loading setlist...
**
Loading setlist...
**
## Setlists
**Weedeater setlist:**
Play YouTube Playlist
Play Spotify Playlist
An exact setlist wasn't found. Here is their closest one (from 07/19/2018), which may be similar:
1. God Luck and Good Speed
2. Wizard Fight
3. For Evans Sake
4. $20 Peanut
5. Jason... The Dragon
6. Cain Enabler
7. Monkey Junction
8. Time Served
9. Buzz
10. Gimme Back My Bullets
11. Weed Monkey
View & edit this setlist on Setlist.fm **
**zeke setlist:**
Play YouTube Playlist
Play Spotify Playlist
An exact setlist wasn't found. Here is their closest one (from 07/25/2018), which may be similar:
1. All the Way
2. Chiva Knievel
3. Two Lane Blacktop
4. Slut
5. Raped
6. Twisted
7. Fuck All Night
8. Flat Track
9. Runnin' Shine
10. Kill Myself 2 Day
11. Holley 750
12. T-500
13. Mainline
14. Galaxie 500
15. County Jail
16. Working Man
17. Dogfight
18. Overkill
19. Mystery Train
20. God of GSXR
21. Shout It Out Loud
22. 302 Cubic Inch V8 Powered Blues
23. Death Alley
24. I Don't Give a Fuck
25. Wang Dang Sweet Poontang
26. Zeke You
27. Lawson
28. Mountain Man
29. Arkansas Man
30. Chinatown
31. The River
32. Eyes of Satan
View & edit this setlist on Setlist.fm **
**Setlist not available for:**
"Van Nationals"
## Videos
** Upload Video
Private
Other options: Embed Video URL
*No videos have been uploaded*
## Photos
** Upload Photos
Private
*No photos have been uploaded*
## ** View Edit History
## Comments & Reviews:
Post Comment
###
‹
›
×
×
####
**Previous
Next**
×
###### Buy tickets to "Van Nationals" / Weedeater / zeke:
**Ticket information not available.**
**
Close
×
#### Just a second...
Before you can , **you need to add it to your archive**.
+ Add To Archive
Cancel
×
#### Crop Cover Photo</content>
</result>

<result id="4">
<title>Stoner HiVe: Roadburn</title>
<url>https://stonerhive.blogspot.com/search/label/Roadburn</url>
<content>Red Eyed Hyena – Tried & True 

We end this Quick Fire Friday with a an absolute bang! Formed in 2015, Red Eyed Hyena is a stoner band with blues and doom influences from Ivano-Frankivsk in Ukraine, and it’s damn good. The four know how to lay down a steady groove and will surely have you nodding along, and slowing down whenever the guitar flourishes deserve the spotlight, and you will listen breathlessly. You will soon feel like a cowboy (once on a bulldozer), riding around the prairie (or through a little frontier town) and watching the endless horizon slowly pass by. A cactus, and another cactus, a roadrunner, a hyena and a Weedeater cover? Sweet! Well, God Luck and Good Speed to Red Eyed Hyena! 

 Bandcamp Facebook Instagram

...

## dinsdag 24 januari 2017

### Death Alley – Live at Roadburn 

 Death Alley – Live at Roadburn

 Suburban Records/Teepee Records – 2017

 Rock, Psych, Stoner, Doom, 

 Rated: *****

 This live album contains two things we love. Death Alley and Roadburn. A live recording from their impressive 2016 show on that infamous festival in Tilburg, Netherlands. Where they were joined by Ron van Herpen (Astrosoniq, ex- The Devil’s Blood, currently of ZooN) and Jevin de Groot (ex- Mühr) to deliver a moving and awesome performance. And those four tracks have now been saved for eternity. Having more ex members of The Devil’s Blood on stage ofcourse summoned the spirit of Selim Lemouchi. Which was punctuated by the It’s On track, penned by Lemouchi. And before I start stealing Walter’s words, let me just focus on the recording in hand and on ears. They jump right in with the It’s On track and have it breath life and room into this Death Alley incarnation. Which originally sounds much more concise, speedy and to the point. This time however we are treated to spacious, wild and jam like renditions of the four tracks. Which ends with the amazing twenty-two minutes long Supernatural Predator. Overwhelming, emotional waves of pure musical bliss. It is twenty-two minutes of excellent momentum and high energy, straight and direct from the great magnet. They did not just channel the spirt of Lemouchi, they channeled the spirits of all the music Gods. And this live is recording will rank among the top five of live recordings ever done and is meant for them… The fallen ones. The Gods of yore…</content>
</result>

<result id="5">
<title>WEEDEATER | Duck Club Presents</title>
<url>https://theduckclub.com/show/weedeater/</url>
<content># WEEDEATER

 w/ Zeke, Royal Thunder, Yes Ma’am 

Shrine Social Club [Ballroom]

Monday, October 5th, 2026

Doors: 7pm

Show: 7:30pm

All Ages

Weedeater was born the mid-’90s, in Wilmington, NC, originally taking shape as a side project of vocalist/bassist “Dixie” Dave Collins, who was otherwise engaged with sludge metal cult favorites at the time. However, upon that band’s official demise in 1998, Collins was free to concentrate his efforts on Weedeater, which released two sludgecore albums to kick off the new millennium: 2001’s And Justice for Y’All and 2002’s Sixteen Tons, both produced by stoner specialist Billy Anderson. Collins later decided to tour briefly as bass player for and also found time to lend his four strings to Wilmington neighbors, , but continued to work with Weedeater guitarist Shep and drummer Keko, touring relentlessly over the years, with the likes of C.O.C. and . Busy as he was, Collins and co. finally got around to recording their third long-player, God Luck and Good Speed, which was release through Southern Lord in 2007. ~ Eduardo Rivadavia, Rovi

## Zeke

Zeke is an American Hardcore Punk Band Known for their relentless live shows since 1992. known for their extremely fast, high energetic guitar sound, “Ride With Zeke” has quickly become the mantra for the people who have accepted the invitation brought by on Heckler Magazine when they said, “Welcome the new monsters of rock.” And believe me, they are monsters. Ever since their very first gig at the Rock City in Seattle in 1992, people have had no choice but to pay attention. Their records will assault you, and their live show will batter you. Zeke are often considered the godfathers of speedrock due to their aggressive fusion of punk rock, hardcore, and rock ‘n’ roll, played at blistering speeds. Zeke set a new standard for fast, no-frills rock music. Their sound features relentless, driving guitar riffs, ferocious drumming, and snarling vocals—all hallmarks of speedrock. Albums like Flat Tracker and Death Alley exemplify their breakneck pace, with songs often clocking in at under two minutes. Their influences range from Motörhead and the Ramones to hardcore punk bands like Black Flag, but Zeke took this foundation and cranked the intensity to 11. Their reputation was further cemented by their wild live shows, where they played with chaotic energy and almost dangerous precision.</content>
</result>
---

Title: Stoner HiVe: Roadburn
URL: https://stonerhive.blogspot.com/search/label/Roadburn
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\9aad244b-4179-4c65-bc33-15b34aea040c.txt
Size: 28.6 KB, 277 lines
Use shell / grep / read_file on this path to inspect the page; no follow-up fetch is needed.
---


### Turn 218 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"method":"Runtime.evaluate","params":{"expression":"(() => { const m = document.querySelector('[role=\"main\"]'); return m ? m.innerText.replace(/\\n{2,}/g,'\\n').slice(0,4000) : 'none'; })()","returnByValue":true},"viewId":"c3eb86"}
- mcpDetails: {"description":"Read tonight's Facebook live music results"}
- namespace: cursor-ide-browser
- toolName: browser_cdp

### Turn 219 (Function)
[tool_response]
{
  "result": {
    "type": "string",
    "value": "Happening now\nLive Music at SweetWater!\n195 Ottley Drive NE, Atlanta, GA, United States, Georgia 30324\nInterested\nShare\n9 interested · 2 going\nSat, Oct 17 at 6 PM\nLive Music\n1850 Heritage Walk, 30004\nInterested\nShare\n14 interested · 1 going\nHappening now\nBrew Music Bingo\nThe Brew & Cue\nInterested\nShare\n141 interested · 1 going\nToday at 6 PM\nLive Music\n5474 North State Route 48, Lebanon, OH, United States, Ohio 45036\nInterested\nShare\n62 interested · 2 going\nSat, Oct 17 at 6 PM and 10 more\nLive Music\n169 S. Church St., Canton, GA, United States, Georgia 30114\nInterested\nShare\n117 interested · 1 going\nSun, Nov 15 at 3 PM\nLive Music\n1850 Heritage Walk, 30004\nInterested\nShare\n6 interested · 1 going\nToday at 7:30 PM\nLive music\nHolyoke, MA\nInterested\nShare\n7 interested · 1 going\nHappening now\nLive Music\n111 S Daytona Avenue, Flagler Beach, FL, United States, Florida 32136\nInterested\nShare\n112 interested · 1 going\nThu, Oct 22 at 6 PM and 1 more\nLive Music on the Green at the King of Prussia Town Center 2026\n155 Village Drive , King of Prussia, PA, United States, Pennsylvania 19406\nInterested\nShare\n1K interested · 1 going\nHappening now\nFree Live Music\n1020 Princess St, Wilmington, NC, United States, North Carolina 28401\nInterested\nShare\n217 interested · 1 going\nHappening now\nLive Music with Amanda Henke 🍷🎵🎶\n5773 Conner Rd., Flowery Branch, GA\nInterested\nShare\n3 interested · 1 going\nToday at 7 PM\nLIVE MUSIC with The McGuires\n58 Stewart St, Franklin, NC\nInterested\nShare\n11 interested · 4 going\nHappening now\nDecades on the Orchard- LIVE MUSIC\nWinterset Cidery\nInterested\nShare\n671 interested · 69 going\nToday at 7 PM\nLIVE MUSIC - MIKE JEREL SATURDAY @ 7 PM\nThe Goetchius House\nInterested\nShare\n62 interested · 4 going"
  }
}
{"type":"metadata","viewId":"c3eb86"}

### Turn 220 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"action":"unlock","viewId":"c3eb86"}
- mcpDetails: {"description":"Unlock the browser after checking Facebook"}
- namespace: cursor-ide-browser
- toolName: browser_lock

### Turn 221 (Function)
[tool_response]
Browser unlocked.
{"type":"metadata","viewId":"c3eb86","locked":false}

### Turn 222 (Assistant)
Tonight, Saturday, October 17, these are the bar and restaurant shows. Facebook was checked and did not add any Chattanooga bar gigs for tonight, so these come from the venues’ own calendars.

**The DVL Revue — 6:00 PM, doors 5:00 PM**  
Motown, soul, and classic-rock covers: Temptations, Ray Charles, Elton John, Little Richard. Dinner, BBQ, and cocktails. Ticketed.  
[The Woodshop, 5500 Saint Elmo Ave](https://www.google.com/maps/search/?api=1&query=5500+Saint+Elmo+Ave+Chattanooga+TN+37409) · [show page](https://thewoodshoplisteningroom.com/)

**Weedeater, with Zeke, Royal Thunder, and Yes Ma’am — 6:00–11:30 PM**  
Sludge metal, plus fast punk from Zeke. Bar and grill, ticketed.  
[The Boneyard, 26 Station St](https://www.google.com/maps/search/?api=1&query=26+Station+Street+Chattanooga+TN+37408) · [tickets](https://www.eventbrite.com/e/weedeater-zeke-live-at-the-boneyard-101726-tickets-1993639090186)  
[Spotify: Weedeater](https://open.spotify.com/artist/40uWyieMnDCdIlba6Pr7xL) · [YouTube: “God Luck and Good Speed” live](https://www.youtube.com/watch?v=XNzzb9fK6cA)

**Richard Daigle — 7:30–9:00 PM, no cover**  
Cajun Americana, in the John Prine vein. Dinner reservations are open.  
[Puckett’s, 2 W Aquarium Way](https://www.google.com/maps/search/?api=1&query=2+W+Aquarium+Way+Chattanooga+TN+37402) · [listing](https://www.puckettsrestaurant.com/chattanooga/music/richard-daigle-101726)  
[Bandcamp: Cajun People](https://richarddaigle.bandcamp.com/album/cajun-people)

**Jonathan Wimpee — 7:30–10:00 PM**  
Guitar set that moves through rock, blues, funk, country, and jazz. Distillery bar.  
[Gate 11 Distillery, 1400 Market St](https://www.google.com/maps/search/?api=1&query=1400+Market+Street+Chattanooga+TN+37408) · [listing](https://www.gate11distillery.com/events/emerald-butler-6xgs9-lercp-48rrm-rtac7-zkze4-2wj8j-tjc99-3zzy7-pxpsj-j53rz-wrc4s-jrlrg)

**Liv Noelle — 9:00 PM**  
Blues and rock trio. Pub. Bandsintown lists this; her own site did not, so call the tavern if you are counting on it.  
[Cherry Street Tavern, 719 Cherry St](https://www.google.com/maps/search/?api=1&query=719+Cherry+Street+Chattanooga+TN+37402) · [listing](https://www.bandsintown.com/v/10211642-cherry-street-tavern)

### Turn 223 (Human)
<timestamp>Saturday, Oct 24, 2026, 2:53 PM (UTC-4)</timestamp>
<user_query>
find live music tonight at asian bar or resturant in and around chattanooga
</user_query>

### Turn 224 (Assistant)
Tonight is Saturday, October 24. I’ll look for live music at Asian bars and restaurants in and around Chattanooga.
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find live music tonight at Asian restaurants and bars near Chattanooga.","search_term":"Chattanooga Asian restaurant bar live music Saturday October 24 2026"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Search karaoke and live music nights at Chattanooga sushi, Thai, Korean, and Chinese spots.","search_term":"Chattanooga sushi Thai Korean karaoke live music tonight Saturday"}
- namespace: cursor
- toolName: WebSearch

### Turn 225 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Chattanooga Music Calendar — Puckett's Restaurant](https://www.puckettsrestaurant.com/chattanooga/music)
2. [Live Music · ChattTonight](https://chatttonight.app/recurring/f8e1726d-e77c-4095-adfa-b10c11fdd504)
3. [The Woodshop Listening Room](https://thewoodshoplisteningroom.com/)
4. [Pickin' in the Park - World of Bluegrass](https://worldofbluegrass.org/pickin-in-the-park/)
5. [IBMA Bluegrass Live! - Chattanooga Music Scene](https://www.chattanoogamusicscene.com/events/ibma-bluegrass-live/)

Synthesis:
No Asian restaurant/bar with live music is listed for Saturday, October 24, 2026. The confirmed live-music options are Puckett’s Restaurant with Fiddle Sisters at 7:30–9:00 PM [1][2], The Woodshop Listening Room with The Fox & The Flame, doors 5 PM/show 6 PM [3], and free outdoor bluegrass at Miller Park from 10 AM–9 PM [4].

Highlights:
<result id="1">
<title>Chattanooga Music Calendar — Puckett's Restaurant</title>
<url>https://www.puckettsrestaurant.com/chattanooga/music</url>
<content>Chattanooga Music Calendar — Puckett's Restaurant

 

Oct 24

# Fiddle Sisters

- Saturday, October 24, 2026
- 7:30 PM 9:00 PM 
- 2 West Aquarium Way Chattanooga, TN, 37402 United States(map)
- Google Calendar ICS

 

# Fiddle Sisters- 10.24.26

Based in Nashville, the Fiddle Sisters—16-year-old Summer and 13-year-old Kadence—are a powerhouse of young musical talent, captivating audiences with their energetic fiddle playing, tight Western swing harmonies, and infectious love of bluegrass. Trained in both classical and fiddle styles, the sisters are often joined by their 7-year-old sister Violet and their musical parents, creating a unique family sound rooted in harmony, heart, and a love of sharing music with others.

Their talent and dedication have earned numerous championship titles and top honors across the country. Summer is the 2026 Southeast Junior Fiddle Champion, 2026 Alabama State Champion Apprentice Fiddler, Smithville Beginning Musician Champion, and a two-time West Tennessee Champion Fiddler.

Kadence is the 2024 and 2025 Junior Junior Champion at the Twin Lakes National Fiddlers Championship, 2025 and 2026 Kentucky State Junior Junior Fiddle Champion, two-time Youth Champion at the Southeast Fiddle Championship, 2026 Bluegrass on the Harpeth Champion, 2026 Smithville Jamboree Junior Fiddle Champion, and 2026 Grand Champion at the Old Time Fiddlers National Championship in Granville.

At just seven years old, Violet is already following in her sisters’ footsteps, earning 1st Place Small Fry Fiddle at the Twin Lakes National Fiddlers Championship.

Together, Summer and Kadence made history as the first sibling pair to win top honors at the National Championship for Country Musician Beginners in Smithville. They have also claimed 1st and 2nd place in the Smithville Junior Fiddle category, 1st and 2nd place in the West Tennessee Championship 11–18 Fiddlers Contest, and top honors at the Uncle Jimmy Thompson National Championship.

From coast to coast, the Fiddle Sisters have performed at venues including the world-famous Station Inn, Ryman Auditorium’s Pickin’ on the Plaza, and the Sutton Ole Time Music Hour. They headlined the 2024 Loma Linda University Children’s Hospital Foundation Gala in California, helping raise more than $1 million for pediatric care, and have shared the stage with Grammy-winning fiddler Michael Cleveland for a special benefit concert.

Whether on a festival stage, in a packed theater, or at a community gathering, the Fiddle Sisters bring exceptional musicianship, family harmony, and a genuine joy in sharing music with others.

www.FiddleSisters.com

Show at 7:30 pm, no cover, tips for the artist appreciated, BOOK ONLINE or call 423-708-8505 for show and dinner reservations.

We don’t want y’all to miss out on the music, so when booking your online reservation for a show, please be sure to select the correct date for the show you are wanting to attend. The default setting is to automatically select today’s date. Thanks for spending your evening with us!</content>
</result>

<result id="2">
<title>Live Music · ChattTonight</title>
<url>https://chatttonight.app/recurring/f8e1726d-e77c-4095-adfa-b10c11fdd504</url>
<content>Live Music · ChattTonight

# Live Music

Every Saturday · 7:30 PM – 9:00 PM

Next up: Saturday, October 24, 2026

at Puckett's Grocery & Restaurant · 2 W Aquarium Way, Chattanooga TN 37402

Artists vary — check venue calendar; no cover, tips appreciated.</content>
</result>

<result id="3">
<title>The Woodshop Listening Room</title>
<url>https://thewoodshoplisteningroom.com/</url>
<content>SHOWS

...

## The Best-Sounding little music venue in east tennessee

“A large time in a small space!”

## CONCERTS - CRAFT COCKTAILS - BBQ - BREWS

5500 SAINT ELMO AVENUE - CHATTANOOGA, TN

We host a lot of music & entertainment. You can check out this page here for frequently asked questions about parking, tickets, our menu and more! FAQS Page Here

...

## Every Tuesday 6pm

 Jhett Black’s Tuesday Bluesday A live audience broadcast celebrating the best in Blues, Rock ‘N‘ Roll, and American Roots Music. Hosted by internationally touring and awarded bluesman Jhett Black accompanied by The Big River Blues band. Each week is unique and improvisational featuring new special guests from near and far. A truly dynamic concert experience. Tune in to WUTC 88.1 at 10pm EST Tuesdays to listen or stream at https://www.wutc.org/show/tuesday-bluesday

...

Every 3 ... Get in The Pocket with Chattanooga’s own Zowie Boyd. A full-band experience featuring rotating ... , ... and ... . This is the groove of ... , built around collaboration, improvisation and ... , with every month bringing something ... to the room. Reserve your table for dinner and a ... , settle in with a cocktail, and ... it ... inside the best-sounding little ... venue ... Chattanooga. The ... rd Wednesday of every ... . Reserve your seat and get your tickets ahead of time

...

# Saturday October 24th, 2026

 

 

The Fox & The Flame is the musical project of Chattanooga singer-songwriter Caleb Lange. A nomad for most of his life, Caleb’s music has been shaped by the places he’s traveled, the people he’s met, and the stories gathered along the way. Blending folk, Americana, and cinematic textures, his songs explore love, loss, transformation, and the strange beauty of being human.

"Who I Was" is the new album from The Fox & The Flame, a delicious folk album with rock, world, and orchestral influences that owners of The Woodshop (Jhett Black & Callie Sioux) haven't stopped listening to. This will be a great show for fans of Eddie Vedder (solo record), and Glen Hansard.

Grab a ticket & a vinyl below.

A night not to be missed at the best sounding little music venue in Chattanooga!

WHERE: 5500 SAINT ELMO AVE, Chattanooga, TN 37409

WHEN: SATURDAY October 24th, 2026

WHAT TIME: Doors 5PM. Show 6PM

Come for the show and for dinner. BBQ with a reputation. Proper cocktails. Curated concert experience.</content>
</result>

<result id="4">
<title>Pickin' in the Park - World of Bluegrass</title>
<url>https://worldofbluegrass.org/pickin-in-the-park/</url>
<content>## Pickin' in the Park

# October 24, 2026

Miller Park & Miller Plaza

Pickin’ in the Park is a free, outdoor component of 2026 IBMA Bluegrass Live!®, taking place October 24 in Miller Park in downtown Chattanooga, Tennessee. Formerly known as Streetfest, this event continues the tradition of offering accessible, community-focused bluegrass programming in an open park setting.

Starting at 10 AM and running until 9 PM, there will be plenty of music to enjoy all day long, featuring college bands, Kids on Bluegrass, and talented local Chattanooga musicians. Plus, enjoy a special performance by the Chattanooga Ballet.

In addition to live music, attendees can explore arts and crafts vendors and a variety of food options. The park setting provides ample space for audiences to gather, relax, and enjoy performances throughout the day.

Pickin’ in the Park is free and open to the public, with no tickets or entry requirements.

...

Schedule

...

the ... full ... in’ in the Park schedule.

 Miller Park Miller Plaza Waterhouse Pavilion 

Kids on Bluegrass presented by Sound Biscuit Productions & Local Chattanooga Bands Bobby Stone Foundation Stage presented by the City of Chattanooga and Hamilton County | Miller Park 

| 10:10AM-10:30AM | Kids on Bluegrass Band |
| --- | --- |
| 10:45AM-11:05AM | Kids on Bluegrass Band |
| 11:20AM-11:40AM | Kids on Bluegrass Band |
| 11:55AM-12:15PM | Kids on Bluegrass Band |
| 12:30PM-12:50PM | Kids on Bluegrass Band |
| 1:05PM-1:25PM | Kids on Bluegrass Band |
| 1:40PM-2PM | Kids on Bluegrass Band |
| 2:15PM-2:35PM | Kids on Bluegrass Band |
| 2:50PM-3:10PM | Kids on Bluegrass Band |
| 3:10PM-3:40PM | BREAK FOR CHATTANOOGA BALLET PERFORMANCE AT WATERHOUSE PAVILION |
| 3:40PM-4PM | IBMA Youth Academy Finale |
| 4:15PM-4:45PM | IBMA Youth Academy Finale |
| 5PM-5:30PM | Possum Creek Pickers |
| 5:40PM-6:10PM | Shakin’ the Calico |
| 6:20PM-6:50PM | Blake Worthington String Band |
| 7PM-7:30PM | Blue Cumberland |
| 7:40PM-8:10PM | New Grass Express |
| 8:20PM-9PM | Randy Steele & High Cold Wind |

...

Bluegrass College Band Showcase IBMA Foundation Stage | Miller Plaza

| 10AM-10:30AM | Welcome & Banjo Raffle Drawing |
| --- | --- |
| 10:40AM-11:10AM | Sullivan Sisters Bluegrass |
| 11:20AM-11:50AM | Virginia Tech Bluegrass |
| 12PM-12:30PM | Lotsa Lonesome Bluegrass Band (UNC Asheville) |
| 12:40PM-1:10PM | JMU String Band |
| 1:20PM-1:50PM | Rusty Rooster String Band (University of North Georgia) |
| 2PM-2:30PM | UT Appalachian Strings |
| 2:40PM-3:10PM | Pellissippi State Community College Bluegrass Band |
| 3:10PM-3:40PM | BREAK FOR CHATTANOOGA BALLET PERFORMANCE AT WATERHOUSE PAVILION |
| 3:40PM-4:10PM | Berklee College of Music Bluegrass Ensemble |
| 4:20PM-4:50PM | Colorado College Bluegrass Ensemble |
| 5PM-5:30PM | Tigertown Roots (Clemson University) |
| 5:40PM-6:10PM | OCTC Capital Bluegrass Band |
| 6:20PM-6:50PM | Bethel Renaissance Bluegrass Band |
| 7PM-7:30PM | Denison University Bluegrass Ensemble |
| 7:40PM-8:10PM | ETSU Bluegrass Pride band |
| 8:20PM-8:50PM | Mountain Music Ambassadors (Morehead State University) |

...

The Chattanooga Ballet is bringing a special bluegrass performance to Waterhouse Pavilion from 3:10–3:40 PM on Saturday, October 24. High Lonesome pairs the artistry of ballet with the sounds and storytelling of bluegrass, featuring live music from Randy Steele & High Cold Wind.</content>
</result>

<result id="5">
<title>IBMA Bluegrass Live! - Chattanooga Music Scene</title>
<url>https://www.chattanoogamusicscene.com/events/ibma-bluegrass-live/</url>
<content>IBMA Bluegrass Live! - Chattanooga Music Scene

### When

 October 23, 2026 

 7:00 pm - 9:00 pm 

### Where

 The Signal 21 Choo Choo Avenue, Chattanooga, TN, 37402 

 Map Unavailable 

Fri. 10/23 – Doors @ 6:30pm | Show @ 7pm

Sat. 10/24 – Doors @ 7pm | Show @ 7:30pm

PLEASE RIDESHARE – Parking is limited around the venue. We strongly recommend using rideshare apps like Uber or Lyft for transportation to and from the venue. There is a designated rideshare pick up / drop off location near the entrance for your convenience.</content>
</result>
---

Title: Chattanooga Music Calendar — Puckett's Restaurant
URL: https://www.puckettsrestaurant.com/chattanooga/music
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\8be8adf4-7dfc-4744-85b5-67722ddcbeca.txt
Size: 72.6 KB, 1080 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---

Title: The Woodshop Listening Room
URL: https://thewoodshoplisteningroom.com/
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\37960d03-6cf4-4b24-ad5f-04559f20ef58.txt
Size: 31.0 KB, 531 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---


### Turn 226 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Karaoke Night · ChattTonight](https://chatttonight.app/recurring/86f09cc4-8fd2-452e-9b88-8ec04cd94703)
2. [Best Bar in Chattanooga | Sing it or Wing it](https://singitorwingitchattanooga.com/)
3. [What's going on Saturday? - Chattanooga Music Guide](https://chattanoogamusicguide.com/whats-going-on-saturday/)
4. [Chattanooga sushi Thai Korean karaoke live music tonight Saturday - Exa Places](https://exa.ai/library/places?q=0f3643db110fd8d2)
5. [Chattanooga Music Calendar — Puckett's Restaurant](https://www.puckettsrestaurant.com/chattanooga/music)

Synthesis:
Tonight Saturday, Oct. 24: for karaoke, go to Sing It or Wing It, 410 Market St.; karaoke starts at 2 PM and it’s open until 2 AM. [1][2] For live music, Cherry Street Tavern has William Tyler, Ringo, and Luke Schneider; it’s open 5 PM–2 AM. [3] For food, Sushi Nabe is open noon–9 PM, Han-Mi noon–9 PM, and Sweet Basil until 10 PM. [4]

Highlights:
<result id="1">
<title>Karaoke Night · ChattTonight</title>
<url>https://chatttonight.app/recurring/86f09cc4-8fd2-452e-9b88-8ec04cd94703</url>
<content>Karaoke Night · ChattTonight

# Karaoke Night

Every Saturday · 2:00 PM

Next up: Saturday, October 24, 2026

at Sing It or Wing It · 410 Market St., Chattanooga, TN 37402

$1 off All Draft Beer. Grab a pint of Natty Light for only $1. Karaoke with the best DJ in town. 02:00 PM - 02:00 AM</content>
</result>

<result id="2">
<title>Best Bar in Chattanooga | Sing it or Wing it</title>
<url>https://singitorwingitchattanooga.com/</url>
<content>## Exclusive Events Tailored for You

From intimate gatherings to grand events, our private party packages offer a range of options to suit your specific needs and budget. Exclusive private celebrations for you and your guests.

# We Are

Sing it or wing it is located in the heart of downtown Chattanooga. Since June 2010, we have been singing karaoke, smoking & grilling wings, and meeting incredible singers from all over the world! Some of our talented singers are signing record deals and streaming their own music. Stop by and see us at 410 market street. Sing a song, eat some wings, have some drinks and come join the party! 

- # Karaoke Nights

Events now open for lunch Tuesday- Friday 11:00 am Karaoke at 2:00
- # Smoked And Grill Wings

Our Menu
- # Large Beer Selection

parties
- # Alcohol Fish Bowls

Our Drinks

...

# Location

Sing it or Wing it

410 Market Street ste 100

Chattanooga, TN

37402

# Hours

Tuesday 11:00- 12:00 am

Wednesday 11:00- 12:00 am

Thursday 11:00- 1:00 am

Friday 11:00- 2:00 am

Saturday 2:00-2:00 am

Sunday 2:00- 12:00 am

Closed on Christmas Day

Open for New Year's Eve

# Contact us

Call us at (423)-757-9464 (+14237579464)

Write us at gbluvlife@comcast.net</content>
</result>

<result id="3">
<title>What's going on Saturday? - Chattanooga Music Guide</title>
<url>https://chattanoogamusicguide.com/whats-going-on-saturday/</url>
<content>What's going on Saturday? - Chattanooga Music Guide

# What’s going on Saturday?

by

Staff

## Tonight in Chattanooga

 William Tyler, Ringo, Luke Schneider @ Cherry Street Tavern

 Jacob Evans, Zowie Boyd @ The Woodshop

 Snake and the Rabbit @ Oddstory

 The Cutts, Jettison, Zan Teddy, Nor & Sav @ JJ’s Bohemia

 Transport, Repulsion, Yeah Toast @ Redbud

 Red Pawn, Speakeasy @ Songbirds

 Sloppy Street Tacos @ HiFi Clyde’s

 Jimmy G @ Gate 11 Distillery

 Lori Mast & High Gravity @ Puckett’s</content>
</result>

<result id="4">
<title>Chattanooga sushi Thai Korean karaoke live music tonight Saturday - Exa Places</title>
<url>https://exa.ai/library/places?q=0f3643db110fd8d2</url>
<content># Chattanooga sushi Thai Korean karaoke live music tonight Saturday - Exa Places

Ten places are listed here for “Chattanooga sushi Thai Korean karaoke live music tonight Saturday” in and around Chattanooga, Tennessee. The listed places are Alex's Thai Food & Noodle Bistro (rated 4.2), Sweet Basil Thai Cuisine (rated 4.5), Backstage Bar (rated 4.6), The Brew & Cue (rated 4.2), Tremont Tavern (rated 4.7), Sushi Nabe (rated 4.3), Han-Mi (rated 4.7), Osaka Sushi & Steakhouse (Chattanooga) (rated 4.6), Cherry Street Tavern (rated 4.7) and Kai Bistro (rated 4.7).

...

## Alex's Thai Food & Noodle Bistro

Alex's Thai Food & Noodle Bistro is a thai restaurant and noodle restaurant at 26 E Main St #114, Chattanooga. Thai classics, creative sushi rolls & cocktails served in a yellow, art-lined space with a full bar. It is rated 4.2 from 898 ratings. Open Monday–Thursday 11 AM–3 PM,5–9 PM; Friday–Saturday 11 AM–3 PM,5–10 PM; and Sunday 11 AM–3 PM,5–9 PM.

### Details

- Categories: Thai Restaurant, Noodle Restaurant, Restaurant
- Address: 26 E Main St #114, Chattanooga, Tennessee 37408, US (35.03578, -85.30684)
- Phone: +14238030999
- Rating: 4.2 stars (898 ratings)
- URLs: website http://www.alexthaifoodnoodlesbistro.blizzfull.com/, facebook https://www.facebook.com/AlexThaiFood (1,300 followers)

### Hours

- Monday–Thursday: 11 AM–3 PM,5–9 PM
- Friday–Saturday: 11 AM–3 PM,5–10 PM
- Sunday: 11 AM–3 PM,5–9 PM

### Busiest times

- Monday: peaks around 12pm, usually a little busy, typical wait None
- Tuesday: peaks around 12pm, usually a little busy, typical wait None
- Wednesday: peaks around 12pm, usually a little busy, typical wait None
- Thursday: peaks around 12pm, usually a little busy, typical wait None
- Friday: peaks around 7pm, usually as busy as it gets, typical wait None
- Saturday: peaks around 7pm, usually as busy as it gets, typical wait Up to 15 min
- Sunday: peaks around 7pm, usually a little busy, typical wait None

...

## Sushi Nabe

Sushi Nabe is a sushi restaurant at 110 River St, Chattanooga. Creative sushi & classic Japanese eats served in a casual family-run eatery with patio seating. It is rated 4.3 from 1,022 ratings. Open Wednesday–Friday 11:30 AM–2 PM,5–9 PM; and Saturday–Sunday 12–9 PM; closed Monday–Tuesday.

### Details

- Categories: Sushi Restaurant
- Tags: Dogs allowed
- Address: 110 River St, Chattanooga, Tennessee 37405, US (35.06185, -85.30818)
- Phone: +14236340171
- Rating: 4.3 stars (1022 ratings)
- URLs: website https://www.sushinaberestaurant.com/, facebook https://www.facebook.com/SushiNabe (3,400 followers)

### Hours

- Monday–Tuesday: Closed
- Wednesday–Friday: 11:30 AM–2 PM,5–9 PM
- Saturday–Sunday: 12–9 PM

### Busiest times

- Wednesday: peaks around 7pm, usually as busy as it gets, typical wait None
- Thursday: peaks around 7pm, usually a little busy, typical wait None
- Friday: peaks around 7pm, usually as busy as it gets, typical wait None
- Saturday: peaks around 6pm, usually as busy as it gets, typical wait Up to 15 min
- Sunday: peaks around 5pm, usually a little busy, typical wait None

...

## Han-Mi

Han-Mi is a korean restaurant and asian restaurant at 3103 Broad St, Chattanooga. Relaxed, down-to-earth restaurant with outdoor seats preparing traditional Korean specialties. It is rated 4.7 from 1,197 ratings. Open Monday–Friday 11 AM–9 PM, Saturday 12–9 PM and Sunday 12–8 PM.

### Details

- Categories: Korean Restaurant, Asian Restaurant, Restaurant
- Address: 3103 Broad St, Chattanooga, Tennessee 37408, US (35.02082, -85.32076)
- Phone: +14235417273
- Rating: 4.7 stars (1197 ratings)
- URLs: website https://www.hanmichatt.com/, facebook https://www.facebook.com/HanMiChattanooga

### Hours

- Monday–Friday: 11 AM–9 PM
- Saturday: 12–9 PM
- Sunday: 12–8 PM

### Busiest times

- Tuesday: peaks around 6pm, usually a little busy, typical wait None
- Wednesday: peaks around 7pm, usually a little busy, typical wait None
- Thursday: peaks around 6pm, usually a little busy, typical wa</content>
</result>

<result id="5">
<title>Chattanooga Music Calendar — Puckett's Restaurant</title>
<url>https://www.puckettsrestaurant.com/chattanooga/music</url>
<content>fans “give you a reason to want to hit the ‘like’ button.”
...
their desire to “speak to average folks using soulful music as a means to connect on a personal level, especially to working class families</content>
</result>
---

Title: Chattanooga sushi Thai Korean karaoke live music tonight Saturday - Exa Places
URL: https://exa.ai/library/places?q=0f3643db110fd8d2
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\3a2d8760-36b8-4ff1-8c0c-9fe816647fc7.txt
Size: 41.1 KB, 395 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---

Title: Chattanooga Music Calendar — Puckett's Restaurant
URL: https://www.puckettsrestaurant.com/chattanooga/music
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\2965d00b-fe07-42ce-937e-53eae6b74611.txt
Size: 72.6 KB, 1080 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---


### Turn 227 (Assistant)
General calendars don’t show an Asian room yet. I’m checking sushi, Thai, Korean, and karaoke spots in town and just outside it.
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find karaoke or live music at Chattanooga-area Asian restaurants tonight.","search_term":"Chattanooga \"karaoke\" (sushi OR Thai OR Korean OR hibachi OR pho OR \"Asian\") Saturday"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Look for live music or karaoke at specific Asian restaurants around Chattanooga.","search_term":"\"live music\" OR karaoke (\"Sushi Nabe\" OR \"Han-Mi\" OR \"Sweet Basil\" OR \"Alex Thai\" OR \"Kai Bistro\" OR Totto OR Ichiban OR Koi) Chattanooga"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Check nearby cities for an Asian bar with music tonight.","search_term":"Dalton OR Cleveland OR Hixson OR \"Fort Oglethorpe\" Asian restaurant karaoke live music October 24 2026"}
- namespace: cursor
- toolName: WebSearch

### Turn 228 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Bar Watson, Chattanooga - Menu, Reviews (124), Photos (24) - Restaurantji](https://www.restaurantji.com/tn/chattanooga/bar-watson-/)
2. [Lim Dynasty Asia Cafe & Xpress | Best Asian Fusion Restaurant in Tennessee | Asian Fusion Restaurant near me](https://asiacafe.org/)
3. [Best Restaurants in Chattanooga — 70 Checked Spots](https://baselocal.com/tn/chattanooga/best/restaurants/)
4. [TOP 10 BEST Korean Restaurant in Chattanooga, TN - (2026 Guide) - Yelp](https://www.yelp.com/search?find_desc=Korean+Restaurant&find_loc=Chattanooga%2C+TN)
5. [TOP 10 BEST Hot Pot in Chattanooga, TN - Updated 2026 - Yelp](https://www.yelp.com/search?find_desc=Hot+Pot&find_loc=Chattanooga%2C+TN)

Synthesis:
For a Saturday night combining karaoke and Asian food, Bar Watson is the clearest match: it has karaoke, DJ nights, and hibachi service, with Saturday hours 6 PM–3 AM. [1] For a full Asian-cuisine venue with karaoke, Lim Dynasty Asia Cafe offers live music, karaoke nights, hibachi, sushi, Thai, Vietnamese, and pho; its Alcoa location is open Saturdays 11 AM–9:30 PM. [2] For sushi, hibachi, and Korean food without karaoke, Totto Sushi & Grill and Zaya 1943 Korean Steakhouse are solid options. [3][4]

Highlights:
<result id="1">
<title>Bar Watson, Chattanooga - Menu, Reviews (124), Photos (24) - Restaurantji</title>
<url>https://www.restaurantji.com/tn/chattanooga/bar-watson-/</url>
<content># Bar Watson

$$ • Bars

 Hours: 6925 Shallowford Rd Suite 202, Chattanooga (423) 499-5055 

## About Bar Watson

 Bar Watson offers a lively atmosphere with great staff, new pool tables, and exciting karaoke nights with DJ Danz. The decor is stylish and cozy, blending modern and vintage elements, creating an elegant yet welcoming environment. Visitors appreciate the signature cocktails, which are expertly crafted and delicious, and the service is friendly and knowledgeable. The music is always on point, and the crowd includes both locals and tourists, making it a good place for socializing. The space offers a diverse range of activities, including pool, darts, karaoke, live DJs, and dancing, providing plenty of entertainment options. Hibachi night is a popular addition, with many finding the hibachi experience more enjoyable than traditional Japanese restaurants. The atmosphere is calming and relaxing during weekdays, with events and entertainment happening regularly. On weekends, a cover charge is in place but is comparable to nearby nightclubs, and the security team ensures everyone has a safe and enjoyable time. The new owner has made efforts to focus on customer needs, constantly seeking new ways to make visits memorable. Overall, Bar Watson is a great spot to unwind, dance, and enjoy a good night out.

...

## Hours

| Monday | 6PM - 1:30AM |
| --- | --- |
| Tuesday | 4PM - 12AM |
| Wednesday | 4PM - 1AM |
| Thursday | 4PM - 2AM |
| Friday | 6PM - 3AM |
| Saturday | 6PM - 3AM |
| Sunday | 6PM - 1AM |

## Location & Contact

6925 Shallowford Rd Suite 202, Chattanooga, TN 37421 (423) 499-5055 Order Online Suggest an Edit 

take-out delivery</content>
</result>

<result id="2">
<title>Lim Dynasty Asia Cafe & Xpress | Best Asian Fusion Restaurant in Tennessee | Asian Fusion Restaurant near me</title>
<url>https://asiacafe.org/</url>
<content>## Welcome To Lim Dynasty Asia Cafe!

Lim Dynasty Asia Cafe hosts a variety of both taditional and exotic fares from various regions of Asia. With more than 200 items to choose from, Chinese, Japanese, Hibachi, Thai, Vietnamese, Indian, Malaysian, or Sushi we deliver the freshest ingredients from our kitchens to you. Pickup and Delivery are available from all sites.

## Asia Cafe

Welcome to Asia Cafe, where we pride ourselves on providing a complete and unforgettable dining experience. Our full-service offering caters to all your desires with a diverse range of entertainment and delectable cuisine. As you step inside, immerse yourself in the enchanting melodies of live music and the thrill of karaoke nights. Our hibachi tables offer a mesmerizing culinary show, expertly prepared by our skilled chefs right before your eyes. To complement your dining journey, our full-service bar serves up a delightful array of beverages. Savor the artistry and freshness at our sushi bar, where every roll is a work of edible art. If you're looking to host a special occasion, our private event rooms are designed to ensure a seamless and memorable gathering. At Asia Cafe, we promise to deliver an extraordinary experience that leaves you coming back for more.

...

## Frequently Asked Questions

What are you known for?

We are known for Asian Food, Philadelphia Roll, Kung Pao Chicken, Tempura, Fish, Unagi Nigiri, Mongolian Beef, Hibachi Steak, Salmon, Matcha, Panang Curry, Beef Rendang, Roti Canai, Wontons, Singapore Noodles, Sesame Chicken, Volcano Roll, Curry, Orange Chicken, Satay, Thai Food, Hibachi, Cha Gio, Milk Tea, Fried Rice, Vegetarian Food, Dynamite Roll, Vegan Food, Tako, Gyoza, Sashimi, Cheesecake, Malaysian Food, Noodles, Laksa, Bubble Tea, Bak Kut Teh, Pad Thai, Char Kway Teow, Hot and Sour Soup, Penang Curry, Spider Roll, Miso, Shrimp Tempura Roll, Nasi Goreng, Sake, Soba, Chicken Wings, Bun Cha, Tuna Roll, Chop Suey, General Tso Tofu, Matcha Latte, Hibachi Vegetables, Latte, Goi Cuon, Calamari, Dragon Roll, Sweet and Sour Chicken, Chicken Fingers, Egg Drop Soup, Hibachi Shrimp, Tuna, Fries, Drunken Noodles, Coffee, Bagels, Thai, Cucumber Roll, Rendang, Nigiri, Poke, Miso Soup, Thai Tea, Soba Noodles, Hibachi Chicken, Spicy Salmon Roll, Tilapia, Teas, Vegetable Roll, Tea, Alaska Roll, Green Curry, French Fries, Egg Rolls, Rice Noodles, Salmon Roll, Edamame, Wings, Spicy Tuna Roll, Avocado Roll, Wonton Soup, Mee Goreng, Vietnamese Food, Lobster, Chili, Seaweed Salad, Soup, Bun Bo Hue, Seafood, Unagi, Noodle Restaurant, Pho, Thai Fried Rice, Shrimp, Donuts, Rainbow Roll, Dessert, Tom Yum Soup, Bento Box, Chinese Food, Crab Rangoon, Sushi, Bar Food, Salads, Tofu, Teriyaki, Japanese Food, California Roll, Spring Rolls, Vegetable Stir Fry, Red Curry, Chef Salad, Crab, Lo Mein, and Com Tam</content>
</result>

<result id="3">
<title>Best Restaurants in Chattanooga — 70 Checked Spots</title>
<url>https://baselocal.com/tn/chattanooga/best/restaurants/</url>
<content>Super Pho and Grill (opens in a new tab) 7003 Lee Hwy #1731 Super Pho and Grill is all about comforting Vietnamese classics: steaming bowls of phở loaded the way you like it (tái, gà, or the works),… Read more

Super Pho and Grill is all about comforting Vietnamese classics: steaming bowls of phở loaded the way you like it (tái, gà, or the works), fresh shrimp and pork spring rolls, plus vermicelli and rice plates to keep things light. Cap it with a fruit smoothie and call it a weeknight win.

From the Cleveland newsletter, October 23, 2026

Visit website (opens in a new tab) Copy link

...

100 Ramen, Hibachi & Sushi Bar (opens in a new tab) 2090 Hamilton Pl Blvd #110 When you want a cozy night in or an easy lunch, 100 Ramen & Hibachi & Sushi Bar nails the trifecta with rich ramen, sizzling hibachi, and… Read more

When you want a cozy night in or an easy lunch, 100 Ramen & Hibachi & Sushi Bar nails the trifecta with rich ramen, sizzling hibachi, and tidy sushi rolls, all available for delivery or takeout, so you can get legit Japanese comfort without crossing town.

From the Chattanooga newsletter, October 3, 2026

Visit website (opens in a new tab) Copy link

...

less

Osaka Sushi & Steakhouse (Chattanooga) (opens in a new tab) 531 Signal Mountain Rd #129 Craving a midweek upgrade? Osaka Sushi & Steakhouse (Chattanooga) nails the hibachi comfort hits, from chicken to filet with veggies and… Read more

Craving a midweek upgrade? Osaka Sushi & Steakhouse (Chattanooga) nails the hibachi comfort hits, from chicken to filet with veggies and fried rice, and backs it up with legit sushi like the Dragon and Rainbow rolls. Bring friends, leave happy, maybe argue over the last Volcano bite.

From the Chattanooga newsletter, August 15, 2026

Visit website (opens in a new tab) Copy link

...

Sing It or Wing It (opens in a new tab) 410 Market St Because sometimes your week needs a little stage time, Sing It or Wing It delivers lively karaoke, smoked and grilled wings, and shareable… Read more

Because sometimes your week needs a little stage time, Sing It or Wing It delivers lively karaoke, smoked and grilled wings, and shareable fish bowls under one rowdy roof. Grab your crew, claim the mic, and let hometown talent set the vibe while you crush saucy greatness.

From the Chattanooga newsletter, August 14, 2026

Visit website (opens in a new tab) Copy link

...

Sake Roll & Grill (opens in a new tab) 5621 Brainerd Rd When you want fresh rolls and flame-kissed hibachi without going far, Sake Roll & Grill delivers with meticulously crafted sushi and the… Read more

When you want fresh rolls and flame-kissed hibachi without going far, Sake Roll & Grill delivers with meticulously crafted sushi and the interactive fun of hibachi. Bring your appetite, a friend, and maybe a craving for sake, then make a night of it.

From the Dalton newsletter, August 22, 2026</content>
</result>

<result id="4">
<title>TOP 10 BEST Korean Restaurant in Chattanooga, TN - (2026 Guide) - Yelp</title>
<url>https://www.yelp.com/search?find_desc=Korean+Restaurant&find_loc=Chattanooga%2C+TN</url>
<content># Top 10 Best Korean Restaurant Near Chattanooga, Tennessee (Updated 2026)

LongHorn Steakhouse

3.7

(30 reviews)

Barbeque Steakhouses

View Website

Golden Corral Buffet & Grill

3.4

(40 reviews)

Buffets

American

$$

Logan’s Roadhouse

American

Steakhouses

## All "korean restaurant" results near me in Chattanooga, Tennessee - September 2026

- Previous

Next

### 1. Han-Mi

4.5 (230 reviews)

Chattanooga$$ Open until 9:00 PM

"Delicious food with generous portions. I had the bibimbap and my friend had the stir fry tofu." more

Korean

Asian Fusion
- Previous

Next

### 2. Seoul Restaurant

3.5 (103 reviews)

Chattanooga$$ Open until 9:00 PM

"I had dolsot bibimbap, which was pretty standard but absolutely fantastic." more

Korean

Vietnamese
- Previous

Next

### 3. Zaya 1943 Korean Steakhouse

4.6 (240 reviews)

Chattanooga Closed until 5:00 PM tomorrow

"Zaya Korean steakhouse has instantly become a favorite. The Bulgogi bibimbap was the best I have..." more

Steakhouses

Korean

Cocktail Bars
- Previous

Next

### 4. On The Rice

4.7 (21 reviews)

Chattanooga Closed until 11:00 AM tomorrow

- On their website: bibimbap

"The beef Bulgogi was VERY good as well as the dumplings. My girlfriend has hibachi shrimp and while..." more

Korean

Asian Fusion

Order
- Previous

Next

### 5. Kai Bistro

4.3 (79 reviews)

Chattanooga Open until 9:00 PM

"Very tasty!! I ordered the bibimbap rice bowl. Loved it!! The staff was attentive and the owner/chef..." more

Asian Fusion

Korean

Salad

Order
- Previous

...

### 8. Bopcha

4.3 (4 reviews)

Chattanooga Closed until Sunday

"Bopcha has always be a great experience and I always try to order for there if I see them at an event. I always try get their beef and chicken hibachi..." more

Food Trucks

Korean
- Previous

Next

...

### 9. Chao's Mongolian Grill

4.4 (123 reviews)

Chattanooga$$ Closed until 11:00 AM tomorrow

"The prices are a tad high, but the portions are really big. Don't forget to ask for kimchi, as well..." more

Mongolian

Barbeque

Gluten-Free
- Previous

Next

### 10. Totto Sushi & Grill

4.1 (339 reviews)

Chattanooga$$ Open until 10:00 PM

Locally owned & operated

Grab-and-go

"Sushi is fresh tasting and bulgogi is incredible! We love their vegetables also." more

Sushi Bars

Japanese

Seafood

...

"This is one of my go to restaurants. I the bimibap as my usual their house sauce is one of my favorites. One thing I like to get to share is there chicken the fried chicken is uh-maze-ing and there is a lot of it. You can try it with different sauces that best fit your taste. They're</content>
</result>

<result id="5">
<title>TOP 10 BEST Hot Pot in Chattanooga, TN - Updated 2026 - Yelp</title>
<url>https://www.yelp.com/search?find_desc=Hot+Pot&find_loc=Chattanooga%2C+TN</url>
<content>*
Sweet Basil Thai Cuisine
### 4. Sweet Basil Thai Cuisine
4.0 (190 reviews)
Chattanooga$$Open until 9:30 PM
"I had the Tom Yum hot pot. Both were so satisfying. The Atmosphere was serene." more

Thai

Sushi Bars

Noodles</content>
</result>
---

Title: Best Restaurants in Chattanooga — 70 Checked Spots
URL: https://baselocal.com/tn/chattanooga/best/restaurants/
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\de063c35-379c-4f91-beb9-660407c3e0bf.txt
Size: 37.0 KB, 687 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---


### Turn 229 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [ChattTonight | What to do in Chattanooga tonight](https://chatttonight.app/)
2. [Japanese Restaurant | Sushi Nabe | Chattanooga, TN](https://www.sushinaberestaurant.com/)
3. [What's Nearby TM](https://cars.superpages.com/chattanooga-tn/sushi-bars)
4. [Kai Bistro | asian food in chattanooga | 625 E Main St, Chattanooga, TN, USA](https://www.kaibistrochatt.com/)
5. [Totto Sushi & Grill | Japanese Cuisine | Chattanooga, TN](https://www.tottonooga.com/)

Synthesis:
For live music, try Elsie’s Daughter (Tuesday), Back Stage Bar (Thursday/Friday), Puckett’s (Friday), or The Woodshop (Friday bluegrass). [1] For karaoke, Sing It or Wing It hosts it Monday, Wednesday, and Friday; Shady’s Corner has Monday karaoke. [1] Sushi Nabe is a Japanese restaurant at 110 River St. [2] Sweet Basil is Thai cuisine at 5845 Brainerd Rd. [3] Alex Thai Food & Noodle Bistro is at 26 E Main St. [3] Kai Bistro is Asian fusion at 625 E Main St. [4] Totto Sushi & Grill is at 330 Frazier Ave. [5]

Highlights:
<result id="1">
<title>ChattTonight | What to do in Chattanooga tonight</title>
<url>https://chatttonight.app/</url>
<content>ChattTonight | What to do in Chattanooga tonight

...

’

...

picks first ... then the ... when you want to dig in.

...

, October ... 4, 2026

...

shows · 5 weekly nights tonight

### Karaoke Night

2:00 PM

Sing It or Wing It · Downtown

$1 off All Draft Beer. Grab a pint of Natty Light for only $1. Karaoke with the best DJ in town. 02:00 PM - 02:00 AM

Weekly night

...

## Weekly lineup

Trivia, karaoke, open mics, live music and weekly staples across the metro. Tap a night for details — save it or set a reminder in your calendar.

...

-

...

- Share Sunday Brunch Live Music Save Sunday Brunch Live Music

Sunday Brunch Live Music

10:00 AM

Elsie's Daughter · Southside

Sun, Oct 25 · starts 10:00 AM

Every Sunday

Live music during Sunday brunch.

Live music Dining

...

- Share Open Mic Night Save Open Mic Night

Open Mic Night

7:00 PM

Cherry Street Tavern · Downtown

Mon, Oct 26 · starts 7:00 PM

Every Monday

Musicians, poets, performers; sign-up 6pm, performances from 7pm, 3 songs/15 min.

Free Live music

...

Rem

...

- Share Monday Blues Jam Save Monday Blues Jam

Monday Blues Jam

7:30 PM

Gate 11 Distillery · Southside

Mon, Oct 26 · starts 7:30 PM

Every Monday

Weekly blues jam; rotating hosts; sit-ins welcome.

Free Live music

Remind me
- Share Trivia Night Save Trivia Night

Trivia Night

8:00 PM

Tremont Tavern · North Shore

Mon, Oct 26 · starts 8:00 PM

Every Monday

Hosted by Alex.

Free Trivia

Remind me
- Share Karaoke Night Save Karaoke Night

Karaoke Night

8:00 PM

Shady's Corner · Southside

Mon, Oct 26 · starts 8:00 PM

Every Monday

Monday karaoke on the covered patio with host Cam.

Free Karaoke 21+

Remind me

...

ind me
- Share Live Music Save Live Music

Live Music

7:00 PM

Elsie's Daughter · Southside

Tue, Oct 27 · starts 7:00 PM

Every Tuesday

Weekly live music; artists vary.

Live music

Remind me

...

- Share Live Music: Danimal & Friends Save Live Music: Danimal & Friends

Live Music: Danimal & Friends

8:00 PM

Back Stage Bar · Southside

Wed, Oct 28 · starts 8:00 PM

Every Wednesday

Free Live music

...

Remind me
- Share Gong Show Karaoke Save Gong Show Karaoke

Gong Show Karaoke

8:00 PM

Sing It or Wing It · Downtown

Wed, Oct 28 · starts 8:00 PM

Every Wednesday

It's Wing Wednesday! Get 10 of our famous Smoked and Grilled Jumbo Wings for only $10. We also have $5 Double Wells and $6 Fish Bowls. Karaoke all night long! 04:00 PM - 12:00 AM

Free Karaoke

Remind me

...

- Share Live Music Save Live Music

Live Music

7:00 PM

Elsie's Daughter · Southside

Thu, Oct 29 · starts 7:00 PM

Every Thursday

Weekly live music; artists vary.

Live music

...

Rem

...

- Share Live Music: Joey Winslett Save Live Music: Joey Winslett

Live Music: Joey Winslett

8:00 PM

Back Stage Bar · Southside

Thu, Oct 29 · starts 8:00 PM

Every Thursday

Free Live music

Remind me
- Share Karaoke Night Save Karaoke Night

Karaoke Night

8:00 PM

Sing It or Wing It · Downtown

Thu, Oct 29 · starts 8:00 PM

Every Thursday

Our Happy Hour specials begin at 4:00 with $2 Longnecks and 1/2 priced Seltzers. Our weekly Jam Exam Trivia and Karaoke contest begins at 7:00. Win bar and cash prizes. Come join the party 04:00 PM - 

Free Karaoke

Remind me

...

### Friday

...

- Share Live Music Save Live Music

Live Music

7:30 PM

Puckett's Grocery & Restaurant · Downtown

Fri, Oct 30 · starts 7:30 PM

Every Friday

Artists vary — check venue calendar; no cover, tips appreciated.

Free Live music

Remind me
- Share Forever Bluegrass Save Forever Bluegrass

Forever Bluegrass

8:00 PM

The Woodshop Listening Room · St. Elmo

Fri, Oct 30 · starts 8:00 PM

Every Friday

Live music

Remind me
- Share Karaoke Night Save Karaoke Night

Karaoke Night

8:00 PM

Sing It or Wing It · Downtown

Fri, Oct 30 · starts 8:00 PM

Every Friday

$2 TALL Boys $4 Well Shots $4 Fireball Shots Best Karaoke Party in town. 04:00 PM - 02:00 AM Parties Catering Jobs

Free Karaoke

Remind me

...

DJ ... DJ Night

...

:00 PM

..</content>
</result>

<result id="2">
<title>Japanese Restaurant | Sushi Nabe | Chattanooga, TN</title>
<url>https://www.sushinaberestaurant.com/</url>
<content>Japanese Restaurant | Sushi Nabe | Chattanooga,

...

(423) 634-0171

...

(423) 634-0171

# Japanese Restaurant in Chattanooga, TN

Delicious Seafood, Beef, and Chicken Dishes!

Specialty Sushi Rolls and Bowls

Delivery, Dine-In, and Carry-Out Options

Reservations Are Available

(423) 634-0171

 Hours: 

## The First Original Japanese Restaurant in Chattanooga, TN

Sushi Nabe, a family-owned Japanese restaurant, has been serving Chattanooga, TN and the surrounding area since 1994. Located in Coolidge Park, we are proud to be the first original Japanese restaurant in Chattanooga, TN. Our menu, brimming with authentic Japanese cuisine, is a testament to our commitment to quality and tradition. 

We specialize in sushi, offering a variety of sushi bowls, sashimi, and rolls. We also offer a variety of entrees, lunch options, salads, soups, noodles, and more. Whether you plan to join us for dine-in or prefer to carry-out, you're sure to love what you order from Sushi Nabe. Visit our restaurant today!

...

### Why Choose Sushi Nabe?

With over 40 years of experience, our chefs meticulously craft each dish using locally sourced ingredients, ensuring a delicious and authentic dining experience. Our family-owned restaurant also offers catering services, allowing you to enjoy our delectable dishes at your events. We are a dog-friendly establishment, welcoming your furry friends to join you on our patio. To place a reservation or order for carry-out, call Sushi Nabe at (423) 634-0171 today.

...

Fresh Daily

...

C ... Services

...

### ... and

...

Experience the authentic taste of ... with our ... and ... . Prepared by experienced chefs, every bite is a culinary delight.

...

#### Contact Us

(423) 634-0171

#### Business Hours

Mon - Tue

Wed - Fri

Sat - Sun</content>
</result>

<result id="3">
<title>What's Nearby TM</title>
<url>https://cars.superpages.com/chattanooga-tn/sushi-bars</url>
<content>## 3. Totto Sushi & Grill

423-508-8898Call Now Visit Website

Directions

330 Frazier Ave Ste 124, Chattanooga, TN 37405

CLOSED NOW:11:30 am - 10:00 pm

From Business: Totto is brand new Sushi Bar in Grill in the heart of Downtown Chattanooga! We are located in the old Quiznos building on the lovely North Shore. Our restaurant is small and…

13 Years

in Business

...

,…

...

## 5. Sushi Nabe of Kyoto

423-634-0171Call Now Visit Website

Directions

110 River St, Chattanooga, TN 37405

CLOSED NOW:5:00 pm - 9:30 pm

## 6. Sweet Basil Thai Cuisine

423-485-8836Call Now Visit Website

Directions

5.0

5.0

5845 Brainerd Rd, Chattanooga, TN 37411

CLOSED NOW:11:00 am - 3:00 pm, 5:00 pm - 10:00 pm

"We have been eating at Sweet Basil over 10 years and love the food there. Never had to wait long to get a table. They greet us with a smile every time and treat you like…"

24 Years

in Business

Order Online

...

## 10. Alex Thai Food & Sushi Bistro

423-803-0999Call Now Visit Website

Directions

26 E Main St, Chattanooga, TN 37408

CLOSED NOW:5:00 pm - 9:00 pm

Order Online

...

## 19. Sushi Nabe

423-634-0171Call Now Visit Website

Directions

110 River St, Chattanooga, TN 37405

CLOSED NOW:11:30 am - 9:30 pm

From Business: Sushi Nabe serves sushi, sashimi, poke bowls, entrees, and desserts to customers in Chattanooga, TN and the surrounding area.

44 Years

in Business

...

## 24. Raw dance club and live music

423-756-1919Call Now

Directions

409 Market St, Chattanooga, TN 37402

CLOSED NOW:4:00 pm - 3:00 am

22 Years

in Business

## 25. Ichiban Japanese Steak House

423-892-0404Call Now Visit Website

Directions

5.0

5.0

5621 Brainerd Rd, Chattanooga, TN 37411

CLOSED NOW:11:30 am - 10:00 pm

"The best Japanese restaurant in Chattanooga. The food and the service are excellent."</content>
</result>

<result id="4">
<title>Kai Bistro | asian food in chattanooga | 625 E Main St, Chattanooga, TN, USA</title>
<url>https://www.kaibistrochatt.com/</url>
<content>Kai Bistro | asian food in chattanooga | 625 E Main St, Chattanooga, TN, USA

# Welcome

Located on Main Street in Chattanooga, Kai Bistro is an Asian fusion restaurant where the locals go to dine, drink, and socialize. Our menu features unique dishes assembled from the freshest ingredients, sure to bring bold and inspiring flavor into your life.

Mon - Thurs: 11am - 3pm & 5pm - 9pm

Fri - Sat: 11am - 3pm & 5pm - 10pm

Sun: 11am - 3pm

625 E Main St

Chattanooga, TN 37408</content>
</result>

<result id="5">
<title>Totto Sushi & Grill | Japanese Cuisine | Chattanooga, TN</title>
<url>https://www.tottonooga.com/</url>
<content>Totto Sushi & Grill | Japanese Cuisine | Chattanooga, TN 

Open for Dine in and 

Curb Side Pick-Up

Call 423.508.8898

 

 

 

Where the Locals Eat Sushi!

Locally Owned & Operated Since 2012 

Home of the Lunchtime All-You-Can Eat Sushi & Hot Bar

 

### Visit Us for Delicious Japanese Food and the Best Sushi in Town

Totto Sushi & Grill has proudly served the Chattanooga Northshore community for over 12 years as a family-owned mom-and-pop restaurant. We offer an extensive menu with 15+ signature sushi rolls, fresh sashimi, succulent nigiri, sizzling hibachi, and flavorful bento boxes, all made with the finest ingredients. 

Looking to experience Totto at your next event? Our sushi chefs will come to your wedding, corporate event, or family gathering to roll fresh sushi on-site, creating a unique and unforgettable experience for your guests. Learn more at www.thekalsgroup.com.

...

yourself ... including</content>
</result>
---

Title: ChattTonight | What to do in Chattanooga tonight
URL: https://chatttonight.app/
Content: Full page text written to file: C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-tools\816b3ca2-4ec0-47f3-9113-8b16fb59961e.txt
Size: 28.8 KB, 2258 lines
Read or grep this path to inspect the page; no follow-up fetch is needed.
---


### Turn 230 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Asian Restaurants in Fort Oglethorpe - Menu, Reviews, Photos](https://www.sluurpy.us/fort-oglethorpe/restaurants/asian)
2. [THE 10  BEST Restaurants in Fort Oglethorpe](https://www.tripadvisor.com/Restaurants-g60770-Fort_Oglethorpe_Georgia.html)
3. [Oriental restaurant in Fort Oglethorpe, GA | 15 Listings & Reviews](https://localitybiz.com/georgia/oriental-restaurant-in-fort-oglethorpe)
4. [Soho Hibachi Menu - Fort Oglethorpe, GA](https://www.roostcafeandbistro.com/soho-hibachi-30742/)
5. [Top 17 Karaoke Bands for Hire in Fort Oglethorpe, GA<!-- --> - The Bash](https://www.thebash.com/search/karaoke-band-fort-oglethorpe-ga)

Synthesis:
For Oct. 24, 2026, Fort Oglethorpe has strong Asian options: Soho Hibachi (Japanese/hibachi), Thai Garden (Thai), Ming Moon (Chinese), Kobe Hibachi Sushi, Mango Sushi Bar & Grill, and Seasons Hibachi. [1][2][3] Soho is open Saturdays until 10 PM. [4] No result confirms a local karaoke venue or live-music event in Fort Oglethorpe, Dalton, Cleveland, or Hixson that night; karaoke listings are for hire, not scheduled venues. [5]

Highlights:
<result id="1">
<title>Asian Restaurants in Fort Oglethorpe - Menu, Reviews, Photos</title>
<url>https://www.sluurpy.us/fort-oglethorpe/restaurants/asian</url>
<content>Asian Restaurants in Fort Oglethorpe - Menu, Reviews, Photos

# Asian Restaurants in Fort Oglethorpe 

 Discover 4 asian restaurants with browsable menus, verified reviews and prices. Complete guide updated October 2026. 

 ★ 87 /100 

### Soho Hibachi

 Japanese Asian 

 $ 💬 957 reviews 

 📍 1022 Battlefield Pkwy 

 ★ 83 /100 

### Thai Garden

 Asian Thai 

 $ 💬 471 reviews 

 📍 685 Battlefield Pkwy 

🍴 ★ 79 /100 View → 

### Ming Moon Chinese Restaurant

 Chinese Asian 

 $ 💬 646 reviews 

 📍 2467 Lafayette Rd 

 ★ 72 /100 

### Kobe Hibachi Sushi

 Japanese Sushi Asian 

 $$ - $$$ 💬 1641 reviews 

 📍 2603 Battlefield Pkwy</content>
</result>

<result id="2">
<title>THE 10  BEST Restaurants in Fort Oglethorpe</title>
<url>https://www.tripadvisor.com/Restaurants-g60770-Fort_Oglethorpe_Georgia.html</url>
<content>THE 10 BEST Restaurants in Fort Oglethorpe (Updated July 2025)

Skip to main content

United States

Georgia (GA)

Fort Oglethorpe

Fort Oglethorpe Restaurants

# THE 10 BEST Restaurants in Fort Oglethorpe

## Restaurants in Fort Oglethorpe

Top restaurants in Fort Oglethorpe

Restaurants ranked according to page views, reviews and individual attributes such as price range, cuisine and location, as well as aggregated Tripadvisor data comparing user interactions with all the other restaurant pages for this locale.

Map

### Establishment type

Restaurants

Quick Bites

Bakeries

Dessert

Show more

### Meal type

Breakfast

Lunch

Dinner

### Cuisines

American

Fast Food

Pizza

Mexican

Show all

### Dishes

Chicken dishes

Burger

Steak Frites

Salad

Show all

### Price

Cheap Eats

Mid-range

###

...

Show more

55 results

Sort:

Featured

Restaurants ranked according to page views, reviews and individual attributes such as price range, cuisine and location, as well as aggregated Tripadvisor data comparing user interactions with all the other restaurant pages for this locale.

1. Soho Hibachi

(59 reviews)

Japanese, Asian$

Open now

It didn't feel cramped at all. My wife always gets the hibachi veggies and rice...

The Best Hibachi!

2. Park Place Restaurant

(121 reviews)

American$$ - $$$

Closes in 0 min

Park Place was recommended by locals so we went. We were seated right away and...

Good southern food

3. Thai Garden

(40 reviews)

Asian, Thai$

Open now

Excellent and very fresh Thai food (and some Chinese dishes too).

Love this place great food great prices...

...

10. Ming Moon Chinese Restaurant

(18 reviews)

Chinese, Asian$

Open now

Menu

The food is delicious and you get enough for leftovers. Good deal from good...

Crab Rangoon and Egg-Drop Soup</content>
</result>

<result id="3">
<title>Oriental restaurant in Fort Oglethorpe, GA | 15 Listings & Reviews</title>
<url>https://localitybiz.com/georgia/oriental-restaurant-in-fort-oglethorpe</url>
<content>Oriental restaurant in Fort Oglethorpe, GA | 15 Listings & Reviews

# Oriental restaurant in Fort Oglethorpe, Georgia

Browse oriental restaurant in Fort Oglethorpe, Georgia. Use this directory to compare ratings, reviews, photos, opening hours, addresses and contact details. 15 results in Fort Oglethorpe, Georgia. Average rating 4.1/5 based on 20,349 reviews & ratings.

## Directory overview 

- 15 Total businesses
- 4.1 Average rating
- 100% With reviews
- 100% With photos
- 2 Highly rated
- 14 Open on weekends

...

2. 2

 

### Ming Moon | Chinese Restaurant

 ★★★★☆ 4.4 (609 Reviews) Well rated Closed 

 Restaurant 

 “This little hole in the wall Chinese food restaurant always has hot, fresh, & good food with generous portions. Rates are reasonable. Very small dining area, but most people pick up take out orders anyways. They are always busy, yet they keep up w/the fast pace. This is one restaurant where the food is still reasonably priced. Portions are large enough to share or have leftovers for later. The leftovers or take out carries well if you commute. Staff is always friendly and welcoming.” 

 📍 Address: 2467 Lafayette Rd, Fort Oglethorpe, GA 30742, United States 

 📞 Phone: +1 (706) 858-0558 (+17068580558) 

 🌐 Website: mingmoon.com 

 Details

...

4. 4

 

### Thai Garden

 ★★★★☆ 4.6 (502 Reviews) Top rated Open 

 Restaurant 

 “Most delicious Asian meals in the Fort O/Chattanooga area. They have authentic Thai plates and more delicious versions of the generic plates that you would find at Chinese restaurants. Prices are affordable and portions are generous. The wait can be a little longer if they're very busy, but that's just because the food is cooked fresh (and you can taste the difference). This is my go to place. Trust and believe you won't regret giving them a try.” 

 📍 Address: Battlefield Pkwy, Fort Oglethorpe, GA 30742, United States 

 📞 Phone: +1 (706) 866-7025 (+17068667025) 

 Details 
5. 5

...

### Applebee's Grill + Bar

 ★★★★☆ 4.1 (2,121 Reviews) Well rated Open 

 Bar, Pub Food Establishment Restaurant 

 “I swear, this location is spot on every single time. The location in Dalton makes my burgers extremely salty. The ones from this location are perfect. Additionally, I chose the walk in pickup for an online order and as I parked outside, the young lady (Alissa S), made the executive decision to bring my food. This was very – very helpful because I was on a call I did not forsee and could not walk in promptly.” 

 📍 Address: 2219 Battlefield Pkwy, Fort Oglethorpe, GA 30742, United States 

 📞 Phone: +1 (706) 858-6654</content>
</result>

<result id="4">
<title>Soho Hibachi Menu - Fort Oglethorpe, GA</title>
<url>https://www.roostcafeandbistro.com/soho-hibachi-30742/</url>
<content>Soho Hibachi Menu - Fort Oglethorpe, GA

# Soho Hibachi Menu – Fort Oglethorpe, GA

April 1, 2026

Type : Japanese restaurant

Location : Fort Oglethorpe, GA

 Based on 819 reviews, the restaurant has received a rating of 4.4 stars. Price $

✔️ Dine-in ✔️ Takeout ✔️ No delivery

Address: 1022 Battlefield Pkwy, Fort Oglethorpe, GA 30742

Phone: (706) 858-7766

Website: 

## Hours

| Sunday | 11:30 AM–9 PM |
| --- | --- |
| Monday (Labor Day) | 11 AM–9:30 PM Hours might differ |
| Tuesday | Closed |
| Wednesday | 11 AM–9:30 PM |
| Thursday | 11 AM–9:30 PM |
| Friday | 11 AM–10 PM |
| Saturday | 11 AM–10 PM |

## Menu

| Appetizers | |
| --- | --- |
| Harumaki (Spring Roll) Japanese style vegetable roll. | $1.50 |
| Edamame Soy bean. | $2.95 |
| Soup and Salad | |
| Miso Soup | $1.50 |
| Clear Soup | $1.50 |
| Noodle and Rice | |
| Fried Rice | $6.50 |
| Special Noodle Soup | $6.50 |
| Habachi Lunch | |
| Vegetable Choose a rice: white rice, fried rice, brown rice, noodle. Choose a style: soup +$0.50, salad +$0.50. | $6.25 |
| Tofu Choose a rice: white rice, fried rice, brown rice, noodle. Choose a style: soup +$0.50, salad +$0.50. | $7.25 |
| Habachi Dinner | |
| Vegetable Choose a rice: white rice, fried rice, brown rice, noodle. Choose a style: soup +$0.50, salad +$0.50. | $8.45 |
| Tofu Choose a rice: white rice, fried rice, brown rice, noodle. Choose a style: soup +$0.50, salad +$0.50. | $9.45 |</content>
</result>

<result id="5">
<title>Top 17 Karaoke Bands for Hire in Fort Oglethorpe, GA<!-- --> - The Bash</title>
<url>https://www.thebash.com/search/karaoke-band-fort-oglethorpe-ga</url>
<content>Top 17 Karaoke Bands for Hire in Fort Oglethorpe, GA - The Bash

# Best Karaoke Bands in Fort Oglethorpe, GA

Looking to book a band that knows how to have fun? A Karaoke Band might be just the answer! Start here and see what bands are available in the Fort Oglethorpe, GA area. Here at The Bash, we like to simplify your search for event entertainment.

## Top Karaoke Bands near Fort Oglethorpe, GA (17 results)

How do we sort search results?

### Brittany Bloom & Live Band

Accepts Online Payments

R&B Band & Karaoke Band from Atlanta, GA (85 miles from Fort Oglethorpe, GA)

Looking to add some soulful tunes to your event in Atlanta, GA? Look no further than Brittany Bloom & Live Band. This talented ensemble specializes in R&B, Motown, Top 40, Pop, and wedding music, bringing an electrifying...

$300 per event

### Award-Winning Blast Band® DJ & Live Band Karaoke!

11 reviews

18 verified bookings

Karaoke Band from Duluth, GA (91 miles from Fort Oglethorpe, GA)

Have The Best Special Event Ever With The Award-Winning Blast Band! Call Rick Today At 678.480.8743 For An Event Quote… And A Gift Just For Reaching Out! Every Special Event We Do Is Customized So Let Us Know About Yo...

$3,500 per event

### Jamie Pelfrey and Silverado

36 reviews

60 verified bookings

Country Band & Karaoke Band from Atlanta, GA (96 miles from Fort Oglethorpe, GA)

THEY'RE BACK!!! 2009 Rising Star Award Winner! Jamie Pelfrey and Silverado are The Bash's Country Music and Party Band "Power House!" Their vocals and musicianship are second to none. For 6 years they were the #1 Nationa...

$1,000 per event

### The MudKatz

4 reviews

8 verified bookings

Cover Band & Karaoke Band from Birmingham, AL (139 miles from Fort Oglethorpe, GA)

The MudKatz provide the perfect blend of your favorite music, incorporating professional musicianship and stage presence into a dynamic and engaging performance. Your guests will undoubtedly find our music familiar and e...

$500 per hour

...

### THE JUKEBOX HEROES

1 review

3 verified bookings

Cover Band & Karaoke Band from Indianapolis, IN (336 miles from Fort Oglethorpe, GA)

The #1 Cover Band in America in 2023 & 2024 w 70+ hrs of material and over 18 years of doing Live Band Karaoke, we provide the best in live entertainment in your area. Call us directly to craft your favorite memories!

$4,000 per event

...

### Blues Brothers Tribute - The Soul Men

4 reviews

5 verified bookings

Blues Band & Karaoke Band from Cleveland, OH (488 miles from Fort Oglethorpe, GA)

Do you want Jake and Elwood to "Crash" your next party? The Soul Men are available for any event large or small. We are able to work with all types of budgets. From a two person act to prerecorded track music up to a...

### Fresh Rain

2 reviews

7 verified bookings

Top 40 Band & Karaoke Band from Saint Louis, MO (380 miles from Fort Oglethorpe, GA)

Fresh Rain does Top 40, Pop, Rock, Country, R & B, Motown & classics at corporate functions, weddings, private parties and restaurants. We have singers & musicians for all occasions. We know how to accommodate & custom...

...

## You're viewing Fort Oglethorpe, GA Karaoke Bands

Please note these Karaoke Bands will also travel to Rossville, Rock Spring, Flintstone, Ringgold, Chattanooga, Graysville, Lookout Mountain, Chickamauga, Lupton City, Wildwood, Red Bank, Whiteside, Collegedale, Apison, Tunnel Hill, Ooltewah, Hixson, Walden, Signal Mountain, Guild, Trenton, Mc Donald, Varnell, Rocky Face, Rising Fawn, Harrison, Cohutta, La Fayette, Dalton, Jasper</content>
</result>
---


### Turn 231 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"explanation":"See whether Bar Watson is an Asian bar and if karaoke or hibachi is on tonight.","search_term":"Bar Watson Chattanooga hibachi karaoke Saturday October 24 2026 Shallowford"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Find the city for Lim Dynasty Asia Cafe and any Chattanooga-area Asian karaoke room.","search_term":"Lim Dynasty Asia Cafe Alcoa address karaoke tonight noraebang Chattanooga"}
- namespace: cursor
- toolName: WebSearch
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Check Zaya Korean steakhouse and other Asian bars for a Saturday music night.","search_term":"\"Zaya\" Chattanooga Korean live music OR karaoke OR DJ Saturday"}
- namespace: cursor
- toolName: WebSearch

### Turn 232 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Bar Watson - Updated November 2025](https://www.checkle.com/biz/bar-watson-chattanooga)
2. [Bar Watson, 6925 Shallowford Road STE. 202, Chattanooga, TN (2026)](https://www.bars10.com/US/Chattanooga/116531463544572/Bar-Watson)
3. [Bar Watson, Chattanooga - Menu, Reviews (124), Photos (24) - Restaurantji](https://www.restaurantji.com/tn/chattanooga/bar-watson-/)
4. [Bar Watson](https://barwatsonchattanooga.com/)
5. [Bar Watson](https://site-srks58i4r.godaddysites.com/)

Synthesis:
Bar Watson is at 6925 Shallowford Rd., Suite 202, Chattanooga. On Saturday, October 24, 2026, it is open 6 PM–3 AM; karaoke is scheduled for The Great Scotland Yard on Saturdays, while Bar Watson’s regular karaoke nights are Wednesdays and Thursdays. [1][2] The results do not confirm a hibachi event that specific date; they only indicate hibachi is a recurring offering. [3]

Highlights:
<result id="1">
<title>Bar Watson - Updated November 2025</title>
<url>https://www.checkle.com/biz/bar-watson-chattanooga</url>
<content>4.3 (175+ Reviews)

· Night club, Bar, Japanese steakhouse

...

0

...

1

...

## Photos

## Location & Hours

Bar Watson & The Great Scotland Yard offer a double dose of fun under one roof. Divided into two distinct spaces, guests can enjoy a casual fun atmosphere at Bar Watson during the week and a lively nightclub experience on the weekend. The Great Scotland Yard has pool tables and dart boards to add to the entertainment options. Both areas feature extensive bar selections, delicious food menus, and 3 bars. Karaoke nights are Wednesday and Thursday in Bar Watson and Friday and Saturday in The Great Scotland Yard. The Great Scotland Yard also offers Free Poker with No Limit Poker on Thursdays games at 6:30 & 9:30. Free parking & Close to I-75. Non-smoking • 21+ Welcome .

6925 Shallowford Rd Suite 202

Chattanooga, TN 37421

Call (+1 423-499-5055)

Website

6925 Shallowford Rd Suite 202

Chattanooga, TN 37421

Monday

Closed

Tuesday

Wednesday

Thursday

Friday

Saturday

Sunday

...

## Happy Hours & Specials

Know a great happy hour or special for this location?

6925 Shallowford Rd Suite 202, Chattanooga, TN 37421</content>
</result>

<result id="2">
<title>Bar Watson, 6925 Shallowford Road STE. 202, Chattanooga, TN (2026)</title>
<url>https://www.bars10.com/US/Chattanooga/116531463544572/Bar-Watson</url>
<content>Bar Watson, 6925 Shallowford Road STE. 202, Chattanooga, TN (2026)

# Bar Watson

 Bar & NightClub in Chattanooga TN. Instagram: barwatsonchatt, Snap: barwatson_chatt We hope you enjoy the changes! (1) 

Palms at Hamilton and The Coconut Room have been closed, renovated, and reopened as Bar Watson and The Great Scotland Yard.

##### 10/16/2026 

 IT'S FRIDAY NIGHT AT BAR WATSON, BABY! 🔥 The work week is OVER, the drinks are COLD, and we're about to make some questionable decisions with some pretty damn good people! 😂🥃 🎧 LIVE DJ bringing the heat all night! 🎤 KARAOKE AT 9 PM — Whether you can sing or just have the confidence of someone who THINKS they can… we support your delusions! 😂🎶 🔥🥃 NEW FIREBALL VANILLA IS ON DECK! A little cinnamon, a little vanilla, and a whole lot of here we go again! 😈 🍻 Cold drinks 🎶 Good music 💃 Bad dance moves 😂 Even better company! 🚪 Doors open at 6 PM! 📍 BAR WATSON 6925 Shallowford Rd, Suite 202 Chattanooga, TN Grab your crew, leave the drama at home, and come make some memories you might need your friends to explain tomorrow! 🤣🔥 

##### 10/13/2026 

##### 10/08/2026 

 🎃🔥 OCTOBER IS GETTING SPOOKY, SEXY & A LITTLE INAPPROPRIATE AT BAR WATSON! 🔥🎃 👻 ADULT BINGO: HALLOWEEN EDITION! 👻 Who says Halloween is just for kids?! 😂 We've got balls, booze, costumes, prizes, and a whole lot of questionable behavior coming your way! 🕷️ THREE WEDNESDAYS OF HALLOWEEN FUN! 🎃 October 14th 💀 October 21st 👻 October 28th 🎤 Hosted by Callie! ⏰ Games at 8 PM & 10 PM 🎟️ FREE TO PLAY! 🧙‍♀️ DRESS UP & GET REWARDED! Come dressed in your Halloween costume and receive: 🎃 ONE EXTRA FREE SPACE on your bingo card! 🎟️ 5 FREE RAFFLE ENTRIES for your chance to WIN FREE TICKETS to our upcoming 🔥 FIFTY SHADES LIVE MALE REVUE — FEBRUARY 18TH! 🔥🥵 That's right, ladies! Dress up for Halloween, play with some balls, and you might just win tickets to watch some men take their clothes off! 😂💋 👠 Sexy costumes, scary costumes, ridiculous costumes — WE WANT TO SEE THEM ALL! 🍹 Cold drinks! 🎃 Halloween vibes! 🎁 Prizes and giveaways! 😂 Absolutely no guarantee of appropriate behavior! 📍 BAR WATSON 6925 Shallowford Rd., Suite 202 Chattanooga, TN 💀 COME FOR THE BINGO. STAY FOR THE BAD DECISIONS. 

## Address

 6925 Shallowford Road STE. 202 Chattanooga, TN 37421 

## Opening Hours

| Tuesday | 4pm - 12am |
| --- | --- |
| Wednesday | 4pm - 1am |
| Thursday | 4pm - 2am |
| Friday | 4pm - 3am |
| Saturday | 6pm - 3am |

## Telephone

 +14234995055 

## Website

 http://barwatsonchattanooga.com/, http://site-srks58i4r.godaddysites.com/</content>
</result>

<result id="3">
<title>Bar Watson, Chattanooga - Menu, Reviews (124), Photos (24) - Restaurantji</title>
<url>https://www.restaurantji.com/tn/chattanooga/bar-watson-/</url>
<content>- Menu,

...

# Bar Watson

$$ • Bars

 Hours: 6925 Shallowford Rd Suite 202, Chattanooga (423) 499-5055 

## About Bar Watson

 Bar Watson offers a lively atmosphere with great staff, new pool tables, and exciting karaoke nights with DJ Danz. The decor is stylish and cozy, blending modern and vintage elements, creating an elegant yet welcoming environment. Visitors appreciate the signature cocktails, which are expertly crafted and delicious, and the service is friendly and knowledgeable. The music is always on point, and the crowd includes both locals and tourists, making it a good place for socializing. The space offers a diverse range of activities, including pool, darts, karaoke, live DJs, and dancing, providing plenty of entertainment options. Hibachi night is a popular addition, with many finding the hibachi experience more enjoyable than traditional Japanese restaurants. The atmosphere is calming and relaxing during weekdays, with events and entertainment happening regularly. On weekends, a cover charge is in place but is comparable to nearby nightclubs, and the security team ensures everyone has a safe and enjoyable time. The new owner has made efforts to focus on customer needs, constantly seeking new ways to make visits memorable. Overall, Bar Watson is a great spot to unwind, dance, and enjoy a good night out.

...

January 2025 

 I have a deep appreciation for Bar Watson. We consistently have an exceptional time when we visit. The space is well-designed and offers a diverse range of activities, including pool, darts, karaoke, live DJs, and dancing. Hibachi night is a valuable addition, and we find the hibachi experience here to be more enjoyable than at traditional Japanese restaurants. There is always an exciting event taking place. I highly recommend Bar Watson.

...

If you’re looking for a great place to unwind during the week, Bar Watson is the place to be. On Wednesdays and Thursdays, Bar Watson offers karaoke, pool, darts, poker and a great food selection while in a calming, relaxing atmosphere. When you’re ready to unwind from the hectic work week and want to jump start your weekend, Bar Watson is it. There’s a cover charge on the weekends but it’s comparable to surrounding nightclubs. The security team in place makes sure everyone... read full review

...

##

...

## Hours

| Monday | 6PM - 1:30AM |
| --- | --- |
| Tuesday | 4PM - 12AM |
| Wednesday | 4PM - 1AM |
| Thursday | 4PM - 2AM |
| Friday | 6PM - 3AM |
| Saturday | 6PM - 3AM |
| Sunday | 6PM - 1AM |

## Location & Contact

6925 Shallowford Rd Suite 202, Chattanooga, TN 37421 (423) 499-5055 Order Online Suggest an Edit 

take-out delivery</content>
</result>

<result id="4">
<title>Bar Watson</title>
<url>https://barwatsonchattanooga.com/</url>
<content>Bar Watson

Unforgettable Nights Await You Unforgettable Nights Await You Unforgettable Nights Await You</content>
</result>

<result id="5">
<title>Bar Watson</title>
<url>https://site-srks58i4r.godaddysites.com/</url>
<content># Dine & Enjoy at Bar Watson

Dine & Enjoy at Bar Watson Dine & Enjoy at Bar Watson Dine & Enjoy at Bar Watson

Experience vibrant nightlife and delicious cuisine

#### Experience the Best Nightlife

Bar Watson offers a vibrant atmosphere with live DJs, karaoke nights, and exciting events every week. Enjoy our extensive drink menu and dance the night away in our spacious dance floor.

...

6925 Shallowford Road suite 202, Chattanooga, TN, USA

423-4995055 (4234995055)

#### Hours

Open today

04:00 pm – 02:00 am

#### Contact Us</content>
</result>
---


### Turn 233 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Asia Cafe Xpress - Alcoa in Alcoa, TN United States - Apple Maps](https://maps.apple.com/place?place-id=I178F7EC0F9A09C04)
2. [Asia Cafe Xpress - Alcoa, Alcoa - Menu, Reviews (76), Photos (26) - Restaurantji](https://www.restaurantji.com/tn/alcoa/asia-cafe-xpress-alcoa-/)
3. [Sing It or Wing It | Timberroot](https://timberroot.com/chattanooga/guide/sing-it-or-wing-it/)
4. [Lim Dynasty Asia Cafe & Xpress | Best Asian Fusion Restaurant in Alcoa, TN | Asian Fusion Restaurant near me](https://asiacafe.org/alcoa)
5. [Lim Dynasty Asia Cafe & Xpress | Best Asian Fusion Restaurant in Tennessee | Asian Fusion Restaurant near me](https://asiacafe.org/)

Synthesis:
Lim Dynasty Asia Cafe & Xpress is at 1123 Franck St, Alcoa, TN 37701; phone (865) 980-8015. It is open daily 11:00 AM–9:30 PM. [1][2] The Alcoa listing does not show a karaoke schedule or noraebang service. For karaoke tonight, Sing It or Wing It in Chattanooga is open today (Saturday) 2:00 PM–2:00 AM at 410 Market St. [3]

Highlights:
<result id="1">
<title>Asia Cafe Xpress - Alcoa in Alcoa, TN United States - Apple Maps</title>
<url>https://maps.apple.com/place?place-id=I178F7EC0F9A09C04</url>
<content>Asia Cafe Xpress - Alcoa in Alcoa, TN United States - Apple Maps

...

Asian Fusion Cuisine · Alcoa, TN

HOURS

Open

...

### Hours

Every Day

11:00 AM – 9:30 PM

Open

### Delivery Service

Every Day

11:00 AM – 9:30 PM

### Take-Out

Every Day

11:00 AM – 9:30 PM

### Website

asiacafe.org

### Phone

+1 (865) 980-8015 (+18659808015)

### Address

1123 Franck St Alcoa, TN 37701 United States</content>
</result>

<result id="2">
<title>Asia Cafe Xpress - Alcoa, Alcoa - Menu, Reviews (76), Photos (26) - Restaurantji</title>
<url>https://www.restaurantji.com/tn/alcoa/asia-cafe-xpress-alcoa-/</url>
<content># Asia Cafe Xpress - Alcoa

$ • Asian, Asian Fusion, Pan Asian

 Hours today· 

- 1123 Franck Street, Alcoa
- (865) 980-8015

...

## Hours

| Monday | 11AM - 9:30PM |
| --- | --- |
| Tuesday | 11AM - 9:30PM |
| Wednesday | 11AM - 9:30PM |
| Thursday | 11AM - 9:30PM |
| Friday | 11AM - 9:30PM |
| Saturday | 11AM - 9:30PM |
| Sunday | 11AM - 9:30PM |

## Location & Contact

- 1123 Franck Street, Alcoa, TN 37701
- (865) 980-8015
- Website
- Order Online
- Suggest an Edit

delivery take-out</content>
</result>

<result id="3">
<title>Sing It or Wing It | Timberroot</title>
<url>https://timberroot.com/chattanooga/guide/sing-it-or-wing-it/</url>
<content>Sing It or Wing It | Timberroot

# Sing It or Wing It

All ages, 21+ after 9pm – Downtown Chattanooga’s only dedicated karaoke bar, you can belt your heart out 7 days a week while enjoying delicious chicken wings and fishbowl cocktails. $5 Cover charge on the weekends.

410 Market St, Chattanooga, TN 37402

 (+14237579464)(423) 757-9464

 Sing It or Wing It

Mon: CLOSED Tue: 6:00 PM – 2:00 AM Wed: 4:00 PM – 12:00 AM Thu: 4:00 PM – 1:00 AM Fri: 4:00 PM – 2:00 AM Sat: 2:00 PM – 2:00 AM

## Contact us

 [contact_form] 

 ((423) 251-5287)(423) 251-5287

 5515 Alford Hill Dr Chattanooga, TN 37419</content>
</result>

<result id="4">
<title>Lim Dynasty Asia Cafe & Xpress | Best Asian Fusion Restaurant in Alcoa, TN | Asian Fusion Restaurant near me</title>
<url>https://asiacafe.org/alcoa</url>
<content>## Welcome To Lim Dynasty Asia Cafe!

Lim Dynasty Asia Cafe hosts a variety of both taditional and exotic fares from various regions of Asia. With more than 200 items to choose from, Chinese, Japanese, Hibachi, Thai, Vietnamese, Indian, Malaysian, or Sushi we deliver the freshest ingredients from our kitchens to you. Pickup and Delivery are available from all sites.

...

## Asia Cafe

Welcome to Asia Cafe, where we pride ourselves on providing a complete and unforgettable dining experience. Our full-service offering caters to all your desires with a diverse range of entertainment and delectable cuisine. As you step inside, immerse yourself in the enchanting melodies of live music and the thrill of karaoke nights. Our hibachi tables offer a mesmerizing culinary show, expertly prepared by our skilled chefs right before your eyes. To complement your dining journey, our full-service bar serves up a delightful array of beverages. Savor the artistry and freshness at our sushi bar, where every roll is a work of edible art. If you're looking to host a special occasion, our private event rooms are designed to ensure a seamless and memorable gathering. At Asia Cafe, we promise to deliver an extraordinary experience that leaves you coming back for more.

...

What areas do you serve?

We serve the following areas: Alcoa, Armona, Duncan, Bungalow, Maryville, West Maryville, Meadowbrook, Old Glory, Mount Tabor, Farrport, Eagleton Village, Mentor, Edgewood Acres, Smoky View Estates, Highland Acres, Carlton, Chandler, Mimosa Heights, Alnwick, and Middle Settlement.

...

## Our locations

AlcoaBristolCedar BluffCallahan Drive

Lim Dynasty Asia Cafe & XpressAlcoa, TN

- Address 1123 Franck StAlcoa, TN 37923
- Contact Call (865) 980-8015 (+18659808015) Email Alcoa@ACX.Rest

Get directions

---

Loading today's hours...See hours

Order online

- Sunday11:00 AM - 9:30 PM
- Monday11:00 AM - 9:30 PM
- Tuesday11:00 AM - 9:30 PM
- Wednesday11:00 AM - 9:30 PM
- Thursday11:00 AM - 9:30 PM
- Friday11:00 AM - 9:30 PM
- Saturday11:00 AM - 9:30 PM

Loading today's hours...See infoHide hours

Order online

Order online

...

":" ... ":[" ... and</content>
</result>

<result id="5">
<title>Lim Dynasty Asia Cafe & Xpress | Best Asian Fusion Restaurant in Tennessee | Asian Fusion Restaurant near me</title>
<url>https://asiacafe.org/</url>
<content>hosts ... variety of both ... aditional ... of Asia. With more than ... 0 ... to choose ... Chinese, ... , ... Indian ... Malaysian ... Sushi ... deliver ... ingredients

...

## Asia Cafe

Welcome to Asia Cafe, where we pride ourselves on providing a complete and unforgettable dining experience. Our full-service offering caters to all your desires with a diverse range of entertainment and delectable cuisine. As you step inside, immerse yourself in the enchanting melodies of live music and the thrill of karaoke nights. Our hibachi tables offer a mesmerizing culinary show, expertly prepared by our skilled chefs right before your eyes. To complement your dining journey, our full-service bar serves up a delightful array of beverages. Savor the artistry and freshness at our sushi bar, where every roll is a work of edible art. If you're looking to host a special occasion, our private event rooms are designed to ensure a seamless and memorable gathering. At Asia Cafe, we promise to deliver an extraordinary experience that leaves you coming back for more.

...

What areas do you serve?

We serve the following areas: Knoxville, Gulfwood, Crestwood Hills, Sevenoaks, Wedgewood Hills, Idlewood Acres, Ashley Oaks, Hidden Valley, Alcoa, Echo Valley, Powell, Armona, Duncan, Glenwood, Bungalow, Belmont West, Gulf Park, Trails West, Berkshire Wood, and Powell Heights.

...

## Our locations

AlcoaBristolCedar BluffCallahan Drive

Lim Dynasty Asia Cafe & XpressAlcoa, TN

- Address 1123 Franck StAlcoa, TN 37923
- Contact Call (865) 980-8015 (+18659808015) Email Alcoa@ACX.Rest

Get directions

---

Loading today's hours...See hours

Order online

- Sunday11:00 AM - 9:30 PM
- Monday11:00 AM - 9:30 PM
- Tuesday11:00 AM - 9:30 PM
- Wednesday11:00 AM - 9:30 PM
- Thursday11:00 AM - 9:30 PM
- Friday11:00 AM - 9:30 PM
- Saturday11:00 AM - 9:30 PM

Loading today's hours...See infoHide hours

Order online

...

Order online</content>
</result>
---


### Turn 234 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Korean Restaurants Chattanooga | Zaya 1943 Korean Steakhouse](https://www.zayakorean.com/)
2. [Frequently Asked Questions | Zaya 1943 Korean Steakhouse](https://www.zayakorean.com/faq)
3. [Cooking Up the Perfect Guys' Trip](http://www.chattanoogadj.com/index-98.html)
4. [Zaya 1943 Korean Steakhouse](https://exa.ai/library/place/fhqwr1kzlx5)
5. [About Zaya 1943 Korean Steakhouse | Chattanooga, TN Korean Food](https://www.zayakorean.com/about)

Synthesis:
Zaya 1943 Korean Steakhouse is a modern Korean steakhouse with tableside grilling, not a karaoke or DJ venue. It is open Saturday 11:30 AM–2:30 PM and 5–10 PM; reservations are recommended Saturday nights. [1][2] For Saturday live music, Chattanooga’s Riverfront Nights is a free Saturday-night concert series, though it is described as late summer. [3]

Highlights:
<result id="1">
<title>Korean Restaurants Chattanooga | Zaya 1943 Korean Steakhouse</title>
<url>https://www.zayakorean.com/</url>
<content>Korean Restaurants Chattanooga | Zaya 1943 Korean Steakhouse 

 

 TAKE A VIRTUAL TOUR 

Zaya 1943, a fusion of a 

Fine-Dining Steakhouse 

with Korean Barbeque Elements

Voted Chattanooga's Best of the Best Dining Experience 2024

HOURS: 

Lunch: FRI/SAT/SUN 11:30AM-2:30PM

Dinner: TUE-SUN 5-10PM 

300 CHEROKEE BLVD, STE 125 

CHATTANOOGA TN 37405

PHONE: 423-643-9292

...

#### a modern korean steakhouse experience

Voted Chattanooga's Best of the Best Dining Experience 2024, Finalist in 2025

HOURS: 

Lunch: FRI/SAT/SUN 11:30AM-2:30PM

Dinner: TUE-SUN 5-10PM

...

### Discover the Best Korean Steakhouse in Chattanooga

Zaya 1943 Korean Steakhouse brings the bold flavors of Korean BBQ to a modern, elevated dining experience. From tableside grilling to premium dry-aged steaks, every visit is crafted to impress. Whether you're planning a night out or celebrating a special occasion, Zaya is known as one of the best restaurants in Chattanooga for a reason.

...

### Why Visit Our Korean Steakhouse?

At Zaya 1943 Korean Steakhouse, we offer a unique dining experience that seamlessly blends the rich traditions of Korean barbecue with the polish of a modern steakhouse. Located in the close to downtown Chattanooga, our restaurant is renowned for its exceptional service, premium cuts of meat, and an ambiance that elevates every meal.

...

### Celebrate Your Next Event at Zaya in Our Private Event Space

Looking for a unique venue to host your special occasion? Zaya 1943 Korean Steakhouse offers an exceptional event space that combines elegance with a distinctive dining experience. As one of the top Korean restaurants in Chattanooga, TN, our private event area is designed to make your celebration unforgettable.

...

300 Cherokee Blvd, Ste. 125

Chattanooga, TN 37405

www.zayakorean.com

Phone:

423-643-9292

Hours:

Lunch: FRI/SAT/SUN 11:30AM-2:30PM

Dinner: TUE-SUN 5:00PM-10:00PM</content>
</result>

<result id="2">
<title>Frequently Asked Questions | Zaya 1943 Korean Steakhouse</title>
<url>https://www.zayakorean.com/faq</url>
<content>- ### What should I expect in the Zaya dining experience?

Zaya is a modern Korean steakhouse, not a DIY Korean BBQ. You relax while our servers cook at your table on a smokeless grill, pace each course, and guide you through sauces, banchan, and cuts.

...

Is Zaya Korean Steakhouse a traditional Korean BBQ restaurant?

Zaya 1943 is a modern Korean steakhouse. 

Instead of a DIY grill or an all-you-can-eat format, our team handles the cooking at your table on a smokeless grill and paces the meal like a premium steakhouse.

...

We do not offer traditional takeout. For at-home dining, order Zaya through Dinner Delivered during our dinner hours. Availability, delivery radius, and fees are set by Dinner Delivered, and a few grill-focused items may be unavailable for travel. Planning a larger order or event? Kals Events and Catering can arrange drop-off or full-service options..
- ### Do I need reservations?

Reservations are not required but are strongly recommended on Friday and Saturday nights or on major holidays.

Discover the vibrant fusion of Korean flavors 

and the art of steak at its finest

...

What are you waiting for? 

Come join us for a memorable dining adventure today! 

300 Cherokee Blvd, Ste. 125

Chattanooga, TN</content>
</result>

<result id="3">
<title>Cooking Up the Perfect Guys' Trip</title>
<url>http://www.chattanoogadj.com/index-98.html</url>
<content>The recipe for the perfect guys' trip is a simple concoction of live music, outdoor activity and beer. Wait…make that lots of beer. Fortunately, Chattanooga has all of these ingredients and more. Here’s what you need to whip up a great guys-only getaway.

...

## Ingredients for the Perfect Guys' Trip in Chattanooga

> 2-3 nights accommodations 1 - 2 days of outdoor adventure 1 day of beer-swilling fun 1 night of live music

...

#### Music

Options range from the local music scene at bars Hi-Fi Clydes to all-out festivals and concerts such as Moon River and free music festivals (yes, free!) including Nightfall and Riverfront Nights. Nightfall takes place every Friday from May to September at Miller Plaza. Usually attracting a couple thousand spectators, the yearly event attracts everyone from the downtown professional to the Harley enthusiast, and offers bands spanning from funk to rock to country. Riverfront Nights is a late summer concert series, offering free music on Saturday nights. Billed as “edu-tainment,” it also highlights local vendors who practice sustainable development and promote healthy lifestyles. Finally, there’s The Signal – one of Chattanooga’s newest concert venues – which attracts such A-list acts like Moon Taxi and Lord Huron.

...

#### Lunch/Dinner

- Main Street Meats 
- Goodfellas
- Chattanooga Smoke House
- The Tap House and Empyreal Brewing
- Whiskey Thief
- Zaya
- Cherry Street Tavern
- Clever Alehouse
- Tremont Tavern
- Pickle Barrel</content>
</result>

<result id="4">
<title>Zaya 1943 Korean Steakhouse</title>
<url>https://exa.ai/library/place/fhqwr1kzlx5</url>
<content># Zaya 1943 Korean Steakhouse

Zaya 1943 Korean Steakhouse is a korean restaurant in Chattanooga, TN, United States.

## Location

- **Address:** 300 Cherokee Blvd. Ste 125, Chattanooga, TN 37405, United States
- **Area:** Chattanooga, Tennessee, United States
- **Coordinates:** 35.064045, -85.311913

## Details

- **Status:** Open
- **Categories:** Korean Restaurant
- **Rating:** 4.8 out of 5 from 1,607 reviews

## Opening hours

| Day | Hours |
| --- | --- |
| Monday | Closed |
| Tuesday | 5–10 PM |
| Wednesday | 5–10 PM |
| Thursday | 5–10 PM |
| Friday | 11:30 AM–2:30 PM |
| Saturday | 11:30 AM–2:30 PM |
| Sunday | 11:30 AM–2:30 PM |

...

## Popular times

| Day | Hour | Busyness | Wait |
| --- | --- | --- | --- |
| Tuesday | 5 PM | 36% — Usually not too busy | None |
| Tuesday | 6 PM | 53% — Usually a little busy | Usually none |
| Tuesday | 7 PM | 61% — Usually a little busy | None |
| Tuesday | 8 PM | 54% — Usually a little busy | None |
| Tuesday | 9 PM | 36% — Usually not too busy | None |
| Wednesday | 5 PM | 34% — Usually not too busy | None |
| Wednesday | 6 PM | 56% — Usually a little busy | None |
| Wednesday | 7 PM | 64% — Usually a little busy | None |
| Wednesday | 8 PM | 60% — Usually a little busy | None |
| Wednesday | 9 PM | 38% — Usually not too busy | None |
| Thursday | 5 PM | 28% — Usually not too busy | None |
| Thursday | 6 PM | 43% — Usually not too busy | None |
| Thursday | 7 PM | 47% — Usually not too busy | None |
| Thursday | 8 PM | 46% — Usually not too busy | None |
| Thursday | 9 PM | 33% — Usually not too busy | None |
| Friday | 11 AM | 52% — Usually a little busy | None |
| Friday | 12 PM | 65% — Usually a little busy | None |
| Friday | 1 PM | 62% — Usually a little busy | None |
| Friday | 2 PM | 38% — Usually not too busy | None |
| Friday | 5 PM | 54% — Usually a little busy | None |
| Friday | 6 PM | 73% — Usually a little busy | None |
| Friday | 7 PM | 77% — Usually a little busy | None |
| Friday | 8 PM | 67% — Usually a little busy | None |
| Friday | 9 PM | 45% — Usually not too busy | None |
| Saturday | 11 AM | 49% — Usually not too busy | None |
| Saturday | 12 PM | 64% — Usually a little busy | None |
| Saturday | 1 PM | 57% — Usually a little busy | None |
| Saturday | 2 PM | 43% — Usually not too busy | None |
| Saturday | 5 PM | 64% — Usually a little busy | None |
| Saturday | 6 PM | 93% — Usually as busy as it gets | Up to 15 min |
| Saturday | 7 PM | 100% — Usually as busy as it gets | Up to 15 min |
| Saturday | 8 PM | 82% — Usually as busy as it gets | None |
| Saturday | 9 PM | 54% — Usually a little busy | None |
| Sunday | 11 AM | 41% — Usually not too busy | None |
| Sunday | 12 PM | 62% — Usually a little busy | None |
| Sunday | 1 PM | 63% — Usually a little busy | None |
| Sunday | 2 PM | 46% — Usually not too busy | None |
| Sunday | 5 PM | 56% — Usually a little busy | None |
| Sunday | 6 PM | 64% — Usually not too busy | Up to 15 min |
| Sunday | 7 PM | 65% — Usually not too busy | Up to 15 min |
| Sunday | 8 PM | 51% — Usually a little busy | None |
| Sunday | 9 PM | 34% — Usually not too busy | None |

...

> First time trying this establishment and although I was excited to finally get to Zaya, I was a bit displeased. Upon arrival (with no reservation) we were seated at the bar. McKinley was our bartender and she was on point until things got super busy for her. The beast feast was good! Jalapeño poppers were the best thing going. We ordered the spicy pork but couldn’t bite apart the cabbage. We ask for</content>
</result>

<result id="5">
<title>About Zaya 1943 Korean Steakhouse | Chattanooga, TN Korean Food</title>
<url>https://www.zayakorean.com/about</url>
<content>About Zaya 1943 Korean Steakhouse | Chattanooga, TN Korean Food 

#### 300 Cherokee Boulevard, Ste 125

#### Chattanooga, TN 37405

At Zaya 1943 Korean Steakhouse, we believe a meal should feel like an experience, not just a reservation. As a modern Korean steakhouse in Chattanooga, we bring people together around the table with premium cuts, attentive service, and tableside cooking that turns every dinner into something memorable.

Zaya is not a traditional Korean BBQ restaurant. You do not cook your own meal here. Instead, our team grills each cut for you at the table, guiding the pace of the meal and making sure every bite is served at its best. From in-house dry-aged steak and A5 Miyazaki Wagyu to marinated short rib galbi, seafood, and seasonal banchan, our menu is built around quality, flavor, and the kind of hospitality that makes guests want to stay a little longer.

On the weekends, lunch brings a different side of Zaya to the table. Guests join us for favorites like our award-winning Best Burger in Chattanooga and our bulgogi dosirak, alongside other lunch offerings that deliver the same quality and care Zaya is known for at dinner.

Whether you are joining us for lunch, date night, a birthday, an anniversary, or your first Korean steakhouse experience, Zaya is about sharing great food in a setting that feels warm, polished, and full of life. It is the spirit of Korean dining, reimagined through the lens of a modern steakhouse, right here in Chattanoo ga.

...

### About Us

### Specialties

BUSINESS HOURS

Lunch: Fri/Sat/Sun : 11:30 am - 2:30 pm

Dinner: Tue - Sun : 5:00 pm - 10:00 pm

...

What are you waiting for? 

300 Cherokee Blvd, Ste. 125

Chattanooga, TN 37405

www.zayakorean.com

Phone:

423-643-9292

Hours:

Lunch: FRI/SAT/SUN 11:30AM-2:30PM</content>
</result>
---


### Turn 235 (Assistant)
[tool_request: CallDynamicTool]
- arguments: {"explanation":"Last check for a Korean karaoke room or a billed musician at a Chattanooga Asian restaurant tonight.","search_term":"\"Chattanooga\" (noraebang OR \"karaoke bar\" OR \"live music\") (Korean OR Japanese OR Thai OR sushi OR hibachi) October"}
- namespace: cursor
- toolName: WebSearch

### Turn 236 (Function)
[tool_response]
Title: Web search results
Content: Links:
1. [Rice Boxx | Online Order | Asian Cuisine | Chattanooga](https://riceboxxtn.com/)
2. [Rumors, Chattanooga - Menu, Reviews (119), Photos (27) - Restaurantji](https://www.restaurantji.com/tn/chattanooga/rumors-/)
3. [100 Sushi & Hibachi](https://taste100.com/)
4. [Hokkaido | Online Order | Hibachi & Sushi | Chattanooga](https://hokkaidotn.com/)
5. [Karaoke Night · ChattTonight](https://chatttonight.app/recurring/892aab37-83e7-4453-b945-7c2a348085d8)

Synthesis:
For a combined Korean/Japanese/Thai food and karaoke experience, Rice Boxx is the closest match: Japanese grill, sushi, Chinese and Thai cuisine, with daily happy hour; it is at 3600 Hixson Pike and open Tuesday–Thursday 11–9:30, Friday 11–10:30, Saturday 11–10, Sunday 11–9:30. [1] For live music and karaoke, Rumors has karaoke and live music at 3884 Hixson Pike. [2] For hibachi/sushi, 100 Sushi & Hibachi and Hokkaido are options, but neither is listed as a karaoke bar. [3][4]

Highlights:
<result id="1">
<title>Rice Boxx | Online Order | Asian Cuisine | Chattanooga</title>
<url>https://riceboxxtn.com/</url>
<content>Rice Boxx | Online Order | Asian Cuisine | Chattanooga

### 423-305-0855 (+1-423-305-0855) 423-305-0206 (+1-423-305-0206)

### 423-305-0855 (+1-423-305-0855) 423-305-0206 (+1-423-305-0206)

### 423-305-0855 (+1-423-305-0855) 423-305-0206 (+1-423-305-0206)

## Welcome to rice boxx

 Japanese Grill & Sushi | Chinese | Thai A Fusion of The Freshest Asian Cuisine Dine in | Take out | Catering | Parties 

Discover the flavor infusion of the best Chattanooga Chinese, Japanese, Sushi & Thai Cuisine...

 Happy Hours All Liquor, Wine, Beer & Hot Sake 1/2 OFF Everyday from 4pm-6pm (Dine in Only & Except Holidays) 

- Business Hours
- Monday Closed
- Tues- Thurs: 11am - 9:30pm
- Fri : 11am - 10:30pm
- Sat : 11am - 10pm
- Sun: 11am - 9:30pm

### 3600 Hixson Pike Suite 104, Chattanooga, TN 37415

...

In order to facilitate the ordering process, the option to set a time to pick up your order is currently disabled. Orders will be prepared in the order they are received and typically take 15-20 minutes. In rush hours, they can take 30-45 minutes. You will receive an email when your order is ready.</content>
</result>

<result id="2">
<title>Rumors, Chattanooga - Menu, Reviews (119), Photos (27) - Restaurantji</title>
<url>https://www.restaurantji.com/tn/chattanooga/rumors-/</url>
<content>Rumors, Chattanooga - Menu, Reviews (119), Photos (27) - Restaurantji

# Rumors

$$ • Bar & Grill, Dive Bar

 Hours today· 

- 3884 Hixson Pike, Chattanooga
- (423) 870-3003

## About Rumors

 Rumors is a popular hangout spot in Chattanooga, known for its friendly atmosphere and diverse offerings. The bartenders are praised for their excellent service, and the regulars are described as kind and entertaining. The restaurant features live music, karaoke, and pool tables, creating a lively and enjoyable experience. While the prices for hard liquor may be a bit high, there are more affordable options available. Customers feel safe and comfortable, making Rumors a reliable choice for a night out.

...

## Rumors Reviews

 4.3 

119 ratings

5

71%

4

11%

3

5%

1

13%

Food

Atmosphere

Service

 Everyone up there is great. Love me some Gabbs (Gabby)! Chris does great on karaoke and cooks some great food, Danielle is quick with drinks and humor, Kelly is great for conversation, Holly is the bomb and I enjoy laughing with her, and the clientele is very friendly. 

 September 2026

...

Very relaxed atmosphere. Good hometown people

...

## Hours

| Monday | 12PM - 3AM |
| --- | --- |
| Tuesday | 12PM - 3AM |
| Wednesday | 12PM - 3AM |
| Thursday | 12PM - 3AM |
| Friday | 12PM - 3AM |
| Saturday | 10AM - 3AM |
| Sunday | 10AM - 3AM |

## Location & Contact

- 3884 Hixson Pike, Chattanooga, TN 37415
- (423) 870-3003
- Suggest an Edit</content>
</result>

<result id="3">
<title>100 Sushi & Hibachi</title>
<url>https://taste100.com/</url>
<content>100 Sushi & Hibachi

# 100 Hibachi & Sushi

## Featuring

Dine-in

Takeout

Catering

### 2090 Hamilton Place Boulevard Suite 110

(423) 760-4389 (+14237604389)

2090 Hamilton Place Boulevard , 110, Chattanooga, TN 37421

Closed • Opens Sunday at 11AM

### 5513 Hwy 153 Suite 117

(423) 713-0100 (+14237130100)

5513 Hwy 153 Suite 117, Hixson, TN 37343

Closed • Opens Sunday at 11AM

### 9469 Bradmore Lane Suite 105

(423) 521-6600 (+14235216600)

9469 Bradmore Lane, Suite 105, Ooltewah, TN 37363

Closed • Opens Sunday at 11AM</content>
</result>

<result id="4">
<title>Hokkaido | Online Order | Hibachi & Sushi | Chattanooga</title>
<url>https://hokkaidotn.com/</url>
<content>Hokkaido | Online Order | Hibachi & Sushi | Chattanooga

### Welcome to Hokkaido

Hokkaido located at 4762 Highway 58 #144,Chattanooga,TN 37416. If you have any comment or suggestion, or want to get more specific information about us, feel free to contact us at TEL 423-508-8155 (+1-423-508-8155) or browse our website, we will be delight to hear from you any time! 

### Business Hours

 Tues.-Thur. 11am-9pm Fri.-Sat. 11am-9:30pm Sunday 11:30am-8:30pm Monday Closed

 

## Enjoy The Delicious 

We welcome any suggestions you may offer in order that we may better serve you.

### Our Location

4762 Highway 58 #144,Chattanooga,TN 37416

 We open at 3:00 PM on Black Friday.</content>
</result>

<result id="5">
<title>Karaoke Night · ChattTonight</title>
<url>https://chatttonight.app/recurring/892aab37-83e7-4453-b945-7c2a348085d8</url>
<content>Karaoke Night · ChattTonight

# Karaoke Night

Every Thursday · 8:00 PM

Next up: Thursday, October 22, 2026

at Sing It or Wing It · 410 Market St., Chattanooga, TN 37402

Our Happy Hour specials begin at 4:00 with $2 Longnecks and 1/2 priced Seltzers. Our weekly Jam Exam Trivia and Karaoke contest begins at 7:00. Win bar and cash prizes. Come join the party 04:00 PM -</content>
</result>
---


### Turn 237 (Assistant)
I did not find a billed band, DJ, or karaoke night at an Asian bar or restaurant in or around Chattanooga tonight.

I checked sushi, Thai, Korean, hibachi, and pho rooms in Chattanooga, Hixson, Fort Oglethorpe, and nearby towns, plus tonight’s local music calendars. Places that are open, including Zaya 1943, Totto, Sushi Nabe, Sweet Basil, and Rice Boxx, are serving dinner. None of them lists live music for Saturday, October 24.

The only performance at an Asian table tonight is the hibachi cook at a steakhouse, which is a cooking show, not a band. Karaoke tonight is at regular bars, not Asian ones.

### Turn 238 (Human)
<timestamp>Saturday, Oct 24, 2026, 2:55 PM (UTC-4)</timestamp>
<user_query>
check mexican resturants
</user_query>
