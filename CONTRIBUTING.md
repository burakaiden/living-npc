# Contributing

For a bug report, include your browser, the time and weather you selected, what you expected, and what happened. Use a minimal fictional schedule and remove private project data.

For code changes, keep the editor usable offline without a build step. Run `node test.js` and `node --check editor.js`. Include a regression test for changes to the scheduling rules.

Before submitting UI changes, open index.html and check these cases:

- At 15:30 switch from Clear to Rain and back. The active activity should change without altering the saved schedule.
- Add an NPC, then add an activity at 09:00. A second activity at 09:00 should be rejected.
- Export the project, change an activity, then import the backup. Check both NPCs and verify that the previous activity is restored.
