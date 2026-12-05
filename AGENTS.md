# GDG workshop project

Read your assigned issue before editing. This project uses Node.js 22+ with no package dependencies. Inputs follow the fixture schema: capacity and seats are nonnegative integers, email and status are strings. Only confirmed registrations reserve seats or identify attendees. Do not add unrelated validation.

The participant chooses their own copied issues. During setup, their AI agent forks the source repository and creates issue copies in that fork. Setup is explicitly allowed to enable Issues, create or reuse those copies, assign them to the participant, and write workshop.json plus updated local briefs. Every GitHub write must explicitly target the verified participant-owned fork, never RaihanParl/gdg-jakarta-agent-orchestration.

For the coding lab, read workshop.json first. Its repository must be the participant’s fork, and every mapped issue URL must belong to it. The mapping, not source issue numbers, defines capacity, attendees, and summary. If it is missing or points upstream, stop for setup. The orchestrator reads each issue’s acceptance criteria and assigns exactly one issue per worker: capacity to the capacity worker, attendees to the attendee worker. The coordinator owns summary only after participant review and approval. Source issue numbers 1/2/3 are examples, not participant IDs.

Each coding worker uses its own Git worktree and branch. Edit only the assigned source file. Read access to issues, tests, and fixtures is allowed. Keep tests, fixtures, package scripts, and instructions unchanged. Report a dependency when work needs another file.

The coordinator verifies team addresses, supplies a push return address, and relays contract decisions. Workers push a bootstrap receipt, actionable BLOCKED, READY, REVIEW/FIX, or COMPLETE using a direct Herdr prompt to the verified coordinator pane, without --wait. No status loops, heartbeat chatter, lifecycle watchers, or polling for messages.

Do not start more agents unless explicitly assigned the coordinator role. Workers may stage and commit only their assigned source file on their own branch after the targeted test passes. Return the GitHub issue URL, local issue path, commit SHA, and actual test evidence. Do not switch the coordinator's branch, reset, stash, rebase, push, merge, or close issues. The coordinator cherry-picks reviewed commits only after the participant requests integration.

Run your issue's targeted suite. Other suites intentionally fail before integration. Preserve worktrees at the end. Do not inspect facilitator solutions outside this project.

For this lab, each worker keeps exactly one unpublished commit directly on workshop-start. After a requested review fix, amend only that owned commit, rerun the targeted suite, and push a new READY SHA. After READY, leave files unchanged until a coordinator instruction. The coordinator/participant runs `npm run verify:handoff -- --worktree <worker-root> --file <assigned-source> --head <READY-SHA>` before accepting that commit. This verifies the linked repository, expected branch, complete diff, clean worktree, single base parent, reported head, and targeted tests.

The provided web/ UI and scripts/serve-web.js are read-only workshop infrastructure. They import the real summary module; do not change them to force expected output. The participant starts npm run web in a separate terminal and refreshes http://localhost:4173 after integration.
