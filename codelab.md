author: GDG Jakarta Workshop
summary: Coordinate Antigravity agents with Herdr and a reusable orchestration skill
id: one-developer-many-agents
categories: ai, developer-tools
status: Draft
environments: Web

# One Developer. One Month. A Thousand Deliveries.

Building an agent orchestration workflow with Google Antigravity and Herdr to deliver 100 issues in a day

## What you’ll build
Duration: 0:00

Use two Antigravity workers to fix the registration counts in this app. Start with the GitHub issues: give each worker one issue, then review the fixes before integration.

<div class="before-after">
<figure><a href="codelab-assets/09-dashboard-before-detail.png" target="_blank" rel="noopener"><img src="codelab-assets/09-dashboard-before-detail.png" alt="Before the fixes: the dashboard shows 0 seats left and 0 attendees"></a><figcaption><strong>Before</strong><span>0 seats left · 0 attendees</span></figcaption></figure>
<figure><a href="codelab-assets/10-dashboard-after-detail.png" target="_blank" rel="noopener"><img src="codelab-assets/10-dashboard-after-detail.png" alt="After the fixes: the dashboard shows 4 seats left and 2 attendees"></a><figcaption><strong>After</strong><span>4 seats left · 2 attendees</span></figcaption></figure>
</div>

### Start with the issues

| Issue | Expected result | Dependency |
| --- | --- | --- |
| [#1: Remaining seats](https://github.com/RaihanParl/gdg-jakarta-agent-orchestration/issues/1) | Count confirmed seats correctly | Ready |
| [#2: Unique attendees](https://github.com/RaihanParl/gdg-jakarta-agent-orchestration/issues/2) | Count each confirmed email once | Ready |
| [#3: Event summary](https://github.com/RaihanParl/gdg-jakarta-agent-orchestration/issues/3) | Show both reviewed results in the app | Waits for #1 and #2 |

These links are the source examples. During setup, your AI agent forks the code and creates your own issue copies. The lab uses the URLs in your `workshop.json`, not the source issue numbers.

### Who does what

<div class="agent-map" role="img" aria-label="You select GitHub issues and instruct the orchestrator. The orchestrator assigns exactly one issue to each coding worker. Workers report back to the orchestrator, which brings results to you for review and approval.">
<div class="map-node map-user"><strong>You</strong><span>Choose your two worker issues</span><span>Review and approve</span></div>
<div class="map-exchange" aria-hidden="true"><span class="to-next">Instructions</span><span class="to-prev">Results</span></div>
<div class="map-node"><strong>Orchestrator</strong><span>Checks dependencies</span><span>Assigns one issue per worker</span></div>
<div class="map-exchange" aria-hidden="true"><span class="to-next">One issue each</span><span class="to-prev">Tested fixes</span></div>
<div class="map-workers"><div class="map-node"><strong>Worker 01 · Capacity issue</strong><span>Counts booked seats</span></div><div class="map-node"><strong>Worker 02 · Attendee issue</strong><span>Counts unique emails</span></div></div>
</div>

You command the orchestrator, called the **coordinator** in the prompts. Workers report back to it. You review their fixes before approving the summary issue.

After integration, refresh the app and run the tests. The numbers should match the screenshot and all 11 tests should pass.

You’ll practise three things:

- Assign one issue to each worker.
- Pass information from one agent to another.
- Review each fix against its issue’s acceptance criteria.

Next: set up the tools and get the starter project. The session has 15 minutes of slides, 40 minutes of practice, and 5 minutes of questions. English guide, Indonesian delivery.

## Setup
Duration: 0:00

Install these before the event:

- Node.js 22 or newer, Git, and the [GitHub CLI](https://cli.github.com/). Sign in with your own GitHub account using `gh auth login`.
- [Herdr TUI](https://herdr.dev/tui/docs/install/).
- [Antigravity CLI](https://antigravity.google/docs/getting-started?tab=cli). Sign in, select a Gemini model, and try a prompt. The desktop app alone won’t work for this lab.

You’ll need internet access and quota for three agent sessions. These commands use macOS or Linux shell syntax; Windows attendees should use a prepared WSL setup. If you get stuck during setup, pair with someone whose tools are ready.

### Ask your agent to prepare your fork

Do this before the event. Forking copies the code; ask your agent to create your own copies of the issues too.

Open your AI coding agent in a fresh folder. Give it this prompt:

```text
Prepare my personal GDG workshop repo. Setup only; do not solve the bugs.
Source: https://github.com/RaihanParl/gdg-jakarta-agent-orchestration

Use gh to check my signed-in GitHub username. If gh is not installed or
signed in, tell me what to complete and wait. Never print tokens.
Fork the source into my personal account. Reuse my existing fork if present.
Verify its owner is my signed-in username and its parent is the source.
Do not write to RaihanParl's repository. Enable Issues on my fork if needed.
Clone my fork into a fresh starter directory. Keep upstream read-only,
origin pointing to my fork, and use a fresh branch from upstream/main.
Set gh's default repo to my fork. Still pass --repo OWNER/FORK explicitly
for every issue command; gh can otherwise select the upstream repository.

Copy the three briefs in issues/ into three issues in my fork. Preserve
acceptance criteria, allowed files and tests. Reuse matching open copies
instead of creating duplicates. Keep a source-issue link in each body.
The summary issue depends on my copied capacity and attendee issues;
use their new URLs, not the source issue numbers.
Assign the three copies to my signed-in account.

Write workshop.json with repository (OWNER/FORK), owner (my username),
and issues.capacity, issues.attendees, issues.summary. Each entry contains
url (my copied issue), sourceUrl (the source issue), and path (local brief).
Update the Your issue line in each local brief to my copied issue URL;
keep its Source issue link unchanged.
Verify all three issue URLs belong to my fork and are assigned to me.
Do not assume the new issue numbers are 1, 2 and 3.
Do not push code, close issues, start workers, or change source/tests.
Show my fork URL, all three copied issue URLs, the absolute clone path,
and a ready-to-copy cd command for that path. Stop when setup is ready.
```

Open a terminal in the clone path your agent prints. Use **that clone** for the rest of the workshop. If you downloaded the ZIP, keep it as the guide and reference files; work in the fresh clone, not the extracted `starter` folder.

Check the result with your agent: your GitHub name appears in the fork URL and in all three issue URLs, and `workshop.json` records the same links. Your issue numbers may differ from the source examples.

Check the tools from the project folder:

```bash
node --version
git --version
gh auth status --hostname github.com
herdr --version
agy --help
```

Check that Git has your author details:

```bash
git var GIT_AUTHOR_IDENT && git var GIT_COMMITTER_IDENT
```

If that fails, set your own `user.name` and `user.email` in this repository and try again.

Install the Herdr skill that matches your installed version:

```bash
mkdir -p .agents/skills/herdr &&
herdr --skill > .agents/skills/herdr/SKILL.md &&
test -s .agents/skills/herdr/SKILL.md
```

The workshop’s `herdr-orchestration` skill is already included. Herdr’s skill explains the commands; the workshop skill explains how to divide and review the work.

Check that `agy` can answer a Gemini prompt, then exit that test session. Fix any setup errors before continuing. No `npm install` is needed.

## The app we’re fixing
Duration: 3:00

Open `fixtures/event.js`. There are 10 seats and four bookings:

| Booking | Seats | Status |
| --- | --- | --- |
| Ayu | 2 | Confirmed |
| Ayu again, with different email formatting | 1 | Confirmed |
| Budi | 3 | Confirmed |
| Cancelled booking | 2 | Cancelled |

The confirmed bookings use **6 seats**, leaving **4**. Ayu’s two bookings count as one unique attendee, so there are **2 attendees**.

Open the three issues in your fork, using `workshop.json`. The file names below identify their roles; their GitHub issue numbers may differ:

| Issue | Owner | Allowed file |
| --- | --- | --- |
| Capacity · `issues/01-capacity.md` | Capacity worker | `src/capacity.js` |
| Attendees · `issues/02-attendees.md` | Attendee worker | `src/attendees.js` |
| Summary · `issues/03-summary.md` | Coordinator, after your review and approval | `src/summary.js` |

The issue defines the problem and acceptance criteria. The allowed file is a boundary for that issue. The capacity and attendee issues are independent; the summary issue waits for both reviewed commits. In this small lab the coordinator also owns your summary issue. It does not give a worker a second issue.

The frontend is provided. It reads these functions, so the numbers on screen change when the code is fixed.

You’ll type shell commands in a normal terminal and paste the supplied prompts into the Antigravity coordinator. A **pane** is one terminal area in Herdr. A **worktree** is a separate checkout for a worker. **READY** is the worker’s message with its commit ID and test result.

## Run the app
Duration: 5:00

First, save the starting point in Git:

```bash
git switch -c workshop/local &&
git add workshop.json issues .agents/skills/herdr/SKILL.md &&
git commit -m "Prepare personal issues and Herdr skill for workshop" &&
git tag workshop-start &&
test "$(git rev-parse workshop-start)" = "$(git rev-parse HEAD)" &&
git cat-file -e workshop-start:.agents/skills/herdr/SKILL.md &&
git cat-file -e workshop-start:workshop.json
```

Stop if this fails. The `workshop-start` tag must point to the current commit and include `workshop.json`, your updated issue briefs, and the installed Herdr skill. If that tag already exists, start with a fresh project copy instead of replacing it.

Run the tests:

```bash
npm test
```

Expect **3 passing and 8 failing**. We’ll fix those failures during the lab.

<figure class="lesson-figure"><a href="codelab-assets/01-baseline.png" target="_blank" rel="noopener" aria-label="Enlarge Starting test output"><img src="codelab-assets/01-baseline.png" alt="Starting test output" loading="lazy"></a><figcaption>The starter has 3 passing tests and 8 failing tests. Click to enlarge.</figcaption></figure>

In a second terminal tab, enter the same project folder and start the app:

```bash
npm run web
```

Open the URL printed in the terminal, normally **http://localhost:4173**. You should see **0 remaining seats** and **0 attendees**. Leave this terminal running.

If port 4173 is busy, stop the previous workshop server or run:

```bash
PORT=4174 npm run web
```

Open the new printed URL and use that browser tab for the rest of the lab.

<figure class="lesson-figure"><a href="codelab-assets/07-frontend-before.png" target="_blank" rel="noopener" aria-label="Enlarge the unfinished registration dashboard"><img src="codelab-assets/07-frontend-before.png" alt="Registration dashboard before fixes: 0 remaining seats, 0 unique attendees, amber warning and four booking records" loading="lazy"></a><figcaption>The app before the fixes: 0 remaining seats and 0 attendees. Click to enlarge.</figcaption></figure>

Back in your first terminal tab, start Herdr:

```bash
herdr
```

If it opens an existing session, use a fresh shell pane and enter your workshop project folder there. Check:

```bash
pwd
printenv HERDR_ENV
herdr --help
herdr agent start --help
```

The folder should be your workshop project, and `HERDR_ENV` should be `1`. Start Antigravity in that pane:

```bash
agy
```

Choose a Gemini model available to your account. Read any permission prompts before answering.

<figure class="lesson-figure"><a href="codelab-assets/00-antigravity-input.png" target="_blank" rel="noopener" aria-label="Enlarge the Antigravity input screenshot"><img src="codelab-assets/00-antigravity-input.png" alt="Actual Antigravity CLI screen with a Gemini model selected and an empty greater-than input prompt between horizontal lines" loading="lazy"></a><figcaption>Paste the workshop prompts at the > input. Use a normal terminal for shell commands. Click to enlarge.</figcaption></figure>

Keep the dashboard and this guide open. You now have one terminal running the app and another running Herdr. You’ll open a third terminal for the review commands later.

## Ask for a plan
Duration: 4:00

Paste into the Antigravity coordinator:

```text
Use the herdr-orchestration skill in plan-only mode.
Read workshop.json. Verify its repository is my personal fork and each
issue URL belongs to that fork. I selected the capacity and attendee
issues from that mapping. Read AGENTS.md and their local briefs.
Plan one worker per issue with its actual URL, acceptance criteria,
allowed file, branch/worktree, and required test evidence.
The mapped summary issue waits for my review and approval.
Do not use the source issues or assume my copied issue numbers.
Do not start agents or edit files yet.
```

The coordinator should use the capacity and attendee URLs from your mapping, with one worker for each. Your summary issue waits until you have reviewed and approved both fixes.

| Issue | Allowed file | Test |
| --- | --- | --- |
| Capacity | `src/capacity.js` | `npm run test:capacity` |
| Attendees | `src/attendees.js` | `npm run test:attendees` |
| Summary, later | `src/summary.js` | `npm run test:summary` |

Check that each worker owns one issue, that its acceptance criteria match the issue, and that the summary issue is waiting. If the coordinator invents tasks, gives both workers the same issue or file, or starts the summary early, ask it to correct the plan.

## Read the skill
Duration: 5:00

Open `.agents/skills/herdr-orchestration/SKILL.md` in your editor. Find the rules that tell the coordinator to:

- Check that the first worker can reply before starting the second.
- Assign exactly one issue to each worker, with its own branch and worktree.
- Receive READY or BLOCKED messages directly from workers.
- Wait for your review before combining changes.

Paste into the Antigravity coordinator:

```text
Explain which instructions come from the official herdr skill and
which come from herdr-orchestration. Show an issue-based assignment and
a READY handoff containing the same issue URL. Keep this plan-only.
```

<figure class="lesson-figure"><a href="codelab-assets/02-skill.png" target="_blank" rel="noopener" aria-label="Enlarge Orchestration skill excerpt"><img src="codelab-assets/02-skill.png" alt="Orchestration skill excerpt" loading="lazy"></a><figcaption>The skill file contains the coordinator’s working rules. Click to enlarge.</figcaption></figure>

If the agent can’t find the skill, ask it to read the file at that path. Also check `.agents/skills/herdr/SKILL.md` exists and is not empty.

## Start the workers
Duration: 8:00

Paste into the Antigravity coordinator:

```text
Execute the plan using herdr-orchestration and the official herdr skill.
Verify this coordinator pane and workspace as the worker push target.
Create two isolated worktrees from workshop-start:
../gdg-capacity on workshop/capacity and
../gdg-attendees on workshop/attendees.
Create sibling worker panes here, preserving my focus, with each
worker in its own worktree. Use Antigravity CLI and Gemini.
Bootstrap the first worker and require a pushed identity/cwd/route
receipt before launching the second. Keep the team allowlist current.
Then brief both independent workers without waiting for either result.
Use the actual issue URLs in workshop.json. Capacity owns only the
capacity issue (issues/01-capacity.md); attendees owns only the attendee
issue (issues/02-attendees.md). Do not use the source repository issues.
Each brief must include its issue URL, acceptance criteria, allowed file,
branch/worktree, targeted test, and verified return address.
Each may commit only its assigned source file after the targeted suite passes.
Include the issue URL and local issue path in every READY or BLOCKED.
Do not give either worker another issue or let it expand the scope.
Workers must push READY or BLOCKED directly to this verified pane.
Yield when workers have the work. No polling, agent wait, --wait,
watchers, extra helpers, remote pushes, or GitHub writes.
On both READY handoffs, inspect the exact commits and test evidence,
then pause for my review. Do not integrate or implement the summary issue yet.
```

Antigravity may ask whether you trust a worker’s folder. Check that it is the workshop worktree before approving it.

The first worker sends a short message confirming its pane, folder, branch, and reply address:

<figure class="lesson-figure"><a href="codelab-assets/03-bootstrap.png" target="_blank" rel="noopener" aria-label="Enlarge First worker bootstrap receipt"><img src="codelab-assets/03-bootstrap.png" alt="First worker bootstrap receipt" loading="lazy"></a><figcaption>The first worker confirms where it is and how to reply. Click to enlarge.</figcaption></figure>

The coordinator then assigns both fixes. When each worker finishes, it sends READY with a commit ID and its test result:

<figure class="lesson-figure"><a href="codelab-assets/04-ready.png" target="_blank" rel="noopener" aria-label="Enlarge Two READY handoffs from the real rehearsal"><img src="codelab-assets/04-ready.png" alt="Two READY handoffs from the real rehearsal" loading="lazy"></a><figcaption>The earlier rehearsal used local issue paths in READY messages. In this version, each READY must also include the matching GitHub issue URL. Your commit IDs will be different. Click to enlarge.</figcaption></figure>

Each worker should pass **4 tests** in its own worktree. The original project still has 3 passing and 8 failing tests, and the dashboard still shows 0/0. We haven’t combined the fixes yet.

The coordinator should wait for the workers to send messages. If a worker reports a problem, inspect that problem. Don’t add a status-checking loop or keep prompting it for updates.

## Compare the answers
Duration: 5:00

Ask the coordinator to pass a question between the workers:

Paste into the Antigravity coordinator:

```text
Relay a contract question to the capacity worker: should the repeated
Ayu email reduce the reserved-seat total? Ask for the fixture's reserved
seats and remaining seats, with a reason based on the issue contract.
Then pass that result to the attendee worker and ask it to explain why
the same fixture has a different unique-attendee count.
Ask each worker to push its answer to this verified coordinator pane.
Summarize those handoffs. Keep code unchanged and do not poll.
```

<figure class="lesson-figure"><a href="codelab-assets/05-relay.png" target="_blank" rel="noopener" aria-label="Enlarge Actual cross-worker contract answers"><img src="codelab-assets/05-relay.png" alt="Actual cross-worker contract answers" loading="lazy"></a><figcaption>The workers explain why 6 booked seats belong to 2 attendees. Click to enlarge.</figcaption></figure>

You should hear **6 seats booked**, **4 seats left**, and **2 unique attendees**. Ayu’s second booking uses another seat without adding another unique email.

Check which information the coordinator passed to the attendee worker. This is how two separate agent conversations share the part of the task they need.

## Review and combine the fixes
Duration: 7:00

Open a third normal terminal tab in your original project folder. Leave the app server and Antigravity running.

Start with the capacity worker. Copy its commit ID from its READY message so you have it ready. Read the changes:

```bash
git --no-pager -C ../gdg-capacity show --stat HEAD
git --no-pager -C ../gdg-capacity show HEAD -- src/capacity.js
```

Run this command on its own. When asked, paste that capacity commit ID:

```bash
npm run verify:handoff -- --worktree ../gdg-capacity --file src/capacity.js
```

Now copy the attendee worker’s commit ID from its READY message and read its changes:

```bash
git --no-pager -C ../gdg-attendees show --stat HEAD
git --no-pager -C ../gdg-attendees show HEAD -- src/attendees.js
```

Run its verifier separately, then paste the attendee commit ID when asked:

```bash
npm run verify:handoff -- --worktree ../gdg-attendees --file src/attendees.js
```

Use your own worker IDs, not the ones in screenshots. If verification fails, stop and ask the worker for a correction and a fresh READY message.

Match each READY message to its assigned GitHub issue and acceptance criteria. Check that each worker changed only its assigned file. Cancelled bookings should have no effect, the input should stay unchanged, and seat counting should include all confirmed bookings.

Once you accept both fixes:

Paste into the Antigravity coordinator:

```text
I reviewed the commits for my capacity and attendee issues against their
acceptance criteria and targeted tests.
Verify their heads still match the reviewed READY handoffs, then
cherry-pick those two commits into this coordinator checkout.
I approve integration for my summary issue in workshop.json now.
Read its local brief, issues/03-summary.md.
You own this integration issue; only edit src/summary.js.
Reuse both helpers through imports, without duplicating their algorithms.
Run summary tests, the complete suite, and the demo.
Report actual outputs and remaining concerns. Leave the summary
uncommitted for my final review. Preserve worktrees. No remote writes.
```

After combining the worker commits, only the three summary tests should still fail. Once the summary is implemented, all 11 should pass.

Run your own checks in the review terminal:

```bash
npm test
npm run demo
git diff --stat workshop-start
git diff -- src/summary.js
```

Expect **11 passing tests** and this output:

```json
{
  "eventId": "gdg-jakarta",
  "remaining": 4,
  "attendeeCount": 2
}
```

<figure class="lesson-figure"><a href="codelab-assets/06-final.png" target="_blank" rel="noopener" aria-label="Enlarge Final independent test and demo output"><img src="codelab-assets/06-final.png" alt="Final independent test and demo output" loading="lazy"></a><figcaption>All 11 tests pass after integration. Click to enlarge.</figcaption></figure>

Now return to the dashboard tab you opened earlier and click **Refresh current code**. You should see **4 remaining seats**, **2 attendees**, and four available seat blocks.

<figure class="lesson-figure"><a href="codelab-assets/08-frontend-after.png" target="_blank" rel="noopener" aria-label="Enlarge the completed registration dashboard"><img src="codelab-assets/08-frontend-after.png" alt="Registration dashboard after integration: 4 remaining seats, 2 unique attendees, green fixture status and four available seat blocks" loading="lazy"></a><figcaption>The app after the fixes: 4 remaining seats and 2 attendees. Click to enlarge.</figcaption></figure>

If the numbers are still wrong, check that the server is running from your original project folder and that the changes were saved. Don’t change the frontend to force the expected numbers.

Read `src/summary.js`: it should import both helpers. The diff from `workshop-start` should contain three source files. The worker fixes are committed; the summary stays uncommitted for your review. Keep the worktrees. You can commit the summary when you’re happy with it. The core lab ends with local changes for your review. Your own issues can be updated later; leave the source repository’s issues untouched. Do not close an issue just because a worker sent READY.

## Change one rule
Duration: 3:00

Add one rule to `.agents/skills/herdr-orchestration/SKILL.md` that would help in your own project. For example: “Include the command used to reproduce the bug in every READY message.”

Ask the coordinator how that changes its next assignment. You don’t need to start another worker.

For the discussion: which task could run on its own, what information had to move between agents, and what did you check before accepting the code?

<details class="optional"><summary>More: the full skill bundle</summary>

The active workshop folder, `.agents/skills/herdr-orchestration/`, includes `SKILL.md`, `agents/openai.yaml`, the native-event stop notifier in `scripts/`, and its tests. The speaker’s general orchestration instructions are in `skills/herdr-orchestration/`. The paired `skills/herdr/` folder includes the caller-context helper and its tests.

Those production helpers are Linux/Codex-specific. They aren’t started in this Antigravity lab. See `skills/README.md` before using them elsewhere.

</details>

<details class="optional"><summary>About the screenshots</summary>

The Antigravity input image comes from a real Herdr pane, with account details hidden. The message and test images are formatted excerpts from the recorded rehearsal; long paths are shortened. The skill image shows the actual file. The dashboard images were captured against the starter and the reference implementation. Your pane and commit IDs will differ.

</details>

### Links

- [Antigravity setup](https://antigravity.google/docs/getting-started?tab=cli)
- [Antigravity skills](https://antigravity.google/docs/skills)
- [Herdr documentation](https://herdr.dev/tui/docs/)
