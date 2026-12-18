# Happy Desk
Dependency-free focus-and-break planner by Jaka Patel. Run `node index.js [rounds]`; test with `node test.js`. CommonJS API: `createDeskPlan({ rounds, focusMinutes, breakMinutes })`.

Options must be a non-null, non-array object; other values throw `TypeError`. Omit options or pass `undefined` to use defaults.
