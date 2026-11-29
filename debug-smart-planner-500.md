# Debug Session: smart-planner-500
- **Status**: [OPEN]
- **progress_status**: awaiting_post_deploy_verification
- **Issue**: Smart Planner shows an internal server error on its hosted page; review and verify each planner option.
- **Evidence Source**: HTTP Debug Server and hosted-browser network panel
- **Evidence Directory**: C:\Users\real\AppData\Local\Temp\studia-debug-smart-planner-500
- **Debug Server**: http://127.0.0.1:7777/event
- **Log File**: C:\Users\real\AppData\Local\Temp\studia-debug-smart-planner-500\trae-debug-log-smart-planner-500.ndjson
- **Scope limitation**: The error was reproduced after signing in as Alejandro. Request bodies are intentionally not captured; the underlying backend/SQL error code is not present in browser evidence.

## Reproduction Steps
1. Open the hosted Smart Planner at `/planificador` as Alejandro.
2. Confirm subjects, pending/completed lists, goals and recommendations load successfully.
3. Observe the generic internal-server-error alert after `POST /api/tasks` returns 500.
4. Verify remaining read-only tabs without confirming production writes or deletes.

## Hypotheses & Verification
| ID | Hypothesis | Likelihood | Effort | Expected Signal |
|----|------------|------------|--------|-----------------|
| A | Initial task-list request returns a backend 500 due to a query/schema failure. | High | Low | **REJECTED**; Alejandro's subjects, pending tasks, completed tasks, goals and recommendations returned 200 (lines 15-19). |
| B | Hosted MySQL schema/migration is missing or incompatible with task writes. | High | Medium | **REJECTED as the primary cause**; Render reports `ER_TRUNCATED_WRONG_VALUE`, and the checked-in schema uses `DATETIME` for `due_date`. |
| C | Authentication or student ownership context is missing/invalid. | Medium | Low | **REJECTED**; Alejandro logged in successfully and all initial authenticated reads returned 200 (lines 15-19); task create returns 500 rather than 401/403 (line 20). |
| D | One or more option-specific read endpoints (goals, calendar, recommendations) fail independently. | Medium | Medium | **REJECTED for tested reads**; goals, calendar, recommendations returned 200. Empty goals/recommendations matched the account's empty state (lines 16-19 and 10-11). |
| E | Task creation fails because the due date is sent in a format MySQL rejects; date/time conversion also shifts due dates between local form inputs, task cards, and calendar days. | Medium | Medium | **CONFIRMED**; Render reports `ER_TRUNCATED_WRONG_VALUE`. The frontend sent an ISO timestamp ending in `Z` to a MySQL `DATETIME`; the payload now omits the timezone suffix while retaining UTC. Separate local display defect remains fixed by the existing local-format helpers. |

## Log Evidence
- The screenshot and authenticated browser session both show Alejandro's generic error alert after the failed save request.
- Lines 4-7: authenticated Ana session loaded subjects, pending/completed tasks, goals and recommendations successfully.
- Line 10: calendar query for November returned 200. Line 11: calendar query for December returned 200.
- Line 8: create modal default was `2026-11-30T03:44` and scheduled date `2026-11-29` while local time was Nov 28 21:45 in `America/Mexico_City`.
- Line 9: a task rendered as due Dec 3 at 20:12 but its edit field showed Dec 4 at 02:12.
- Browser DOM inspection placed that same due task in calendar cell Dec 4, one day later than the locally rendered task date.
- Line 12: source-equivalent local date formatter test produced create due `2026-11-29T21:44`, scheduled date `2026-11-28`, edit due `2026-12-03T20:12`, and calendar day `2026-12-03`.
- Lines 15-19: after authenticating as Alejandro, subjects, both task lists, goals and recommendations all returned 200.
- Line 20: `POST /api/tasks` returned 500; this corresponds to the save failure shown in the planner. The request body was not recorded.
- Render Logs screenshot: `[err] POST /api/tasks -> 500 ER_TRUNCATED_WRONG_VALUE`. The create payload's `dueDate` was built with `toISOString()` (including milliseconds and `Z`) while the schema column is `DATETIME`; this is the incompatible value format. Frontend now sends the UTC timestamp without milliseconds or timezone suffix, which is accepted by the existing ISO8601 validator.
- Backend `errorHandler.js` masks unrecognized production error details in the response; Render logs are needed to identify the DB/SQL error code. The task INSERT's column list and parameter count match the checked-in schema, so no SQL fix is justified without the runtime error.
- No further mutation was submitted by the agent. A browser `POST /api/tasks` occurred during the user's reproduction and returned 500; the current database state must be checked read-only before retrying.

## Verification Conclusion
The UTC/local-time display defect and the invalid MySQL datetime payload were corrected locally in `frontend/src/pages/SmartPlanner.jsx`. The frontend build and backend tests must be rerun after the payload change. Production verification still requires deploying this frontend change and safely testing task creation; the failed request may or may not have inserted a row, so check the task list before retrying.

## Final Evidence Gate
- **Evidence Sources**: HTTP log `C:\Users\real\AppData\Local\Temp\studia-debug-smart-planner-500\trae-debug-log-smart-planner-500.ndjson` (lines 4-20); Render log screenshot (`ER_TRUNCATED_WRONG_VALUE`); source payload and `DATETIME` schema; browser network requests and DOM inspection on `/planificador`.
- **progress_status**: awaiting_post_deploy_verification.
- **Hypothesis Conclusions**: A REJECTED; B REJECTED as the primary cause; C REJECTED; D REJECTED for tested reads; E CONFIRMED for the create failure and invalid UTC timestamp format, pending production verification after deployment.
