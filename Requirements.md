Requirements
1. Load both endpoints concurrently. fetchProjects() and fetchInitialLogs() must start at the same time, not one
after the other. 
2. The page should be ready in about 500 ms, not 800 ms.
3. Three UI states. Show a loading message while both requests are in flight. 
On success, show the full UI. 
If either request throws, show an error message and a Retry button that reruns the load.
4. Add-log form. Fields: task (text), hours (number), project (select), and date (date input). Show inline validation
errors — no alert():
5. Task must not be blank or whitespace-only.
6. Hours must be a positive number.
7. Log list. Render each log with task, project, hours, and date.
8. Project filter. Build an "All" button plus one button per project, sourced from fetchProjects(). Clicking a button
shows only that project's logs. Use one click listener on a container element with event delegation — not one
listener per button.
9. Summary. Show total logged hours and the count of currently visible logs, recalculated on every change.
Compute total hours with reduce.
10. Delete. Each log has a delete button. Use event delegation on the log list container — one listener, not one per
button.
11. Persist user-added logs. Logs added through the form must survive a page refresh. Implement saveLogs(logs)
and loadLogs() in storage.js using localStorage. loadLogs() must not crash on missing or corrupt data — wrap
JSON.parse in a try/catch and return an empty array on failure. On load, display user-added logs above the
initial seed data.


Constraints: const and let only — no var. No innerHTML +=. No external libraries. No CSS work needed —
plain markup is fine.

Deliverable
A Git repo with your four files, plus a short NOTES.md answering:
How did you make the two requests run at the same time? Paste a comment showing what the sequential version would look like and explain why it is slower.
Why is event delegation a better fit for the project filter buttons than adding a listener to each one?

What is being assessed
Concurrency, loading and error states, form validation, array methods, event delegation, Intl formatting, localStorage, code structure.