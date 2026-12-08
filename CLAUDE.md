@AGENTS.md

## Claude Code

- Two project skills do the main work; use them instead of improvising:
  - **rewrite-site-js** (`.claude/skills/rewrite-site-js/`): rebuilding the site's
    scripts as React, one at a time, with `inventory.md` as the plan and the record.
  - **check-against-original** (`.claude/skills/check-against-original/`): running
    and reading `npm run check` and `npm run check:motion`.
- Keep a task list with one task per inventory row you're working on, and update
  the inventory's Status column as you finish each.
- The site's scripts in `.livery-build/handoff/original/` can be long: search them
  (Grep for a class, a selector, `gsap.`, `ScrollTrigger`, `addEventListener`)
  and read the parts that matter, rather than reading whole files.
- Start the dev server in the background (`npm run dev`, port 3764) and leave it
  running; the checks take a minute or more, so run them in the background too
  and read `.check/` when they finish.
- After a check fails, open the `-diff.png` images and the recordings before changing code.
- Edit files with the edit tool, not shell one-liners: regexes and template
  strings lose their backslashes in shell edits.
