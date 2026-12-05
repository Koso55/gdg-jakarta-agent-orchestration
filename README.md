# One Developer. One Month. A Thousand Deliveries.

Building an agent orchestration workflow with Google Antigravity and Herdr to deliver 100 issues in a day

This is the starter for the GDG Jakarta workshop. We’ll fix the code behind a registration dashboard using Antigravity with Gemini and Herdr.

The project starts with bugs: **3 tests pass and 8 fail**. The app shows 0 remaining seats and 0 attendees. After the fixes, it should show **4 remaining seats**, **2 attendees**, and pass all 11 tests.

## Start here

Install Node.js 22+, Git, GitHub CLI, Herdr TUI, and Antigravity CLI. Sign in to GitHub with your own account and test a Gemini prompt before the event. No npm install is needed.

Open [the codelab](https://gdg-jakarta-agents-raihan.web.app/codelab.html#step-1), or the included codelab.html. Use its setup prompt to ask your AI agent to fork this repo, clone the fork into a fresh folder, and copy the three issue briefs into issues assigned to you. Forking the code does not copy the issues.

The agent records your repository and copied issue URLs in workshop.json and prints the absolute working-folder path. Use that clone for the lab, even if you downloaded the ZIP or first cloned this source repository. Your GitHub issue numbers may differ from the source examples.

## Open the app

```bash
npm run web
```

Open the URL printed in the terminal, normally http://localhost:4173. Leave this terminal running while you use Herdr in another tab. If port 4173 is busy, use `PORT=4174 npm run web` and open the new URL.

The page reads `src/summary.js`. Refresh after integration to see your changes. The online preview always shows the unfinished starter; your edits appear in the local app.

## Source issue briefs

| GitHub issue | Allowed file |
| --- | --- |
| [#1: Count confirmed seats](https://github.com/RaihanParl/gdg-jakarta-agent-orchestration/issues/1) | `src/capacity.js` |
| [#2: Count unique confirmed emails](https://github.com/RaihanParl/gdg-jakarta-agent-orchestration/issues/2) | `src/attendees.js` |
| [#3: Combine both results](https://github.com/RaihanParl/gdg-jakarta-agent-orchestration/issues/3) | `src/summary.js` |

These links identify the source briefs. Select your capacity and attendee issue copies from workshop.json. The orchestrator checks dependencies and assigns one issue per worker in separate worktrees. After you review the commits, approve your mapped summary issue for integration. The core lab keeps code changes local; no PR or deployment is required. Do not modify the source repository’s issues.

Run `npm test` for the full suite, or `npm run test:capacity`, `npm run test:attendees`, and `npm run test:summary` for each task. `npm run demo` prints the summary as JSON.

## Skills

The active workshop skill is in [`.agents/skills/herdr-orchestration/`](.agents/skills/herdr-orchestration/). It includes `SKILL.md`, `agents/openai.yaml`, `scripts/notify-worker-stops.py`, and the notifier tests. The codelab also installs the Herdr skill from your CLI with `herdr --skill`.

The speaker’s general orchestration instructions and paired Herdr caller helper are in [skills/](skills/README.md). The native-event notifier requires Codex on Linux; the Antigravity lab uses direct READY/BLOCKED messages and does not start it.

The workshop takes one hour: 15 minutes of slides, 40 minutes of practice, and 5 minutes of questions. English materials, Indonesian delivery.

Speaker: **Raihan Parlaungan**, Senior Software Engineer at Indivara. 9+ years in engineering, since 2017. Socials: @raihan_parl. [GitHub](https://github.com/RaihanParl).
