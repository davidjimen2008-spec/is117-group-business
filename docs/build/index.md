# Review 3 — Build A/B — Group Business

**Due:** Monday, December 7, 2026, 11:30 a.m. ET  
**Project:** Campus Tutor Connect · **Stage:** Clickable demo prototype built with AI assistance, not a functioning tutor-booking service

## Try both versions

- **[Build A — Search-first](/build/a)**: select a subject, compare sample tutor cards, pick a sample time and save a pending demo request.
- **[Build B — Guided shortlist](/build/b)**: select a subject and study goal, review a *rule-ordered illustrative shortlist*, pick a tutor/time and save a pending demo request.

Both versions use one shared Vue component, the same fictional dataset and JavaScript `localStorage` storage. They have separate customer starting flows, but share the selection, request, receipt and history functionality. **All tutors, schedules, qualifications and requests are fictional.** No real booking, payments, accounts, messaging, AI matching or tutor confirmations exist.

## Same user task and acceptance checks

**Task for a student outside our team:** “You need a calculus tutor. Try each version to request a sample session for a time you choose. Reload the page, then find the same reference number and explain whether the session is confirmed.” Give the task without coaching.

| Check from plan | What should happen | Result/evidence |
| --- | --- | --- |
| Select Calculus in A or B | Only fictional Calculus tutor cards appear | **Implementation present; not independently tested** |
| Choose tutor and time | A sample tutor's offered times are selectable | **Implementation present; not independently tested** |
| Submit without a time | Validation warning appears, not a success receipt | **Implementation present; not independently tested** |
| Submit with a selected time | Reference and Requested / Pending receipt shown | **Implementation present; not independently tested** |
| Refresh in same browser | Same reference can be found in My Demo Requests | **Implemented with localStorage; real-browser check pending** |
| Clear sample records | Stored demo requests are cleared | **Implementation present; check pending** |
| Keyboard: Tab, Shift+Tab, Enter, Space | Filters, tutor cards, slots and request usable with visible focus | **Designed for accessibility; hands-on check pending** |
| Phone-size screen | Responsive cards and form usable without sideways scrolling | **Responsive CSS implemented; device check pending** |
| Outside-team student test | A real participant completes same task in both builds | **Not yet completed** |

## Comparison and proposed launch choice

| Criterion | A — Search-first | B — Guided shortlist |
| --- | --- | --- |
| Start | Subject → all tutors matching that subject | Subject + goal → illustrative ordered shortlist |
| Transparency | Comparisons are visible without algorithmic ranking | Rule order may be unclear; marked as illustrative |
| Scope | Narrow direct filter | Extra selection and sample ordering rule |
| Reused code | Same tutor data, selection, requests, history | Same tutor data, selection, requests, history |

**Provisional launch choice: A.** It is more direct, keeps subject filtering visible and minimizes unsupported assumptions about automated matching. This is a **team design rationale, not a tested user preference**. Keep this decision provisional until a real outside-team test is documented.

## Division of work and disclosure

| Member | GitHub | Verified / proposed contribution |
| --- | --- | --- |
| David Jimenez | [@davidjimen2008-spec](https://github.com/davidjimen2008-spec) | Original shared repository/research, team naming and scope approvals. Connected-account AI assistance wrote and committed this initial A/B prototype and documentation; **do not describe the implementation as manually coded by David** without separate evidence. Proposed responsibility: UI design feedback and phone/keyboard tests, review Shakti's functionality. |
| Shakti Anandkumar | [@Shakti2008](https://github.com/Shakti2008) | [Actual earlier research contribution](https://github.com/davidjimen2008-spec/is117-group-business/commit/2387c89), plus documented AI-assisted review and citation correction. Proposed for this milestone: independently review the shared JavaScript behavior, request persistence and demo labels; commit any changes she makes. **No Build A/B implementation contribution is yet attributed to Shakti.** |

**AI use:** ChatGPT created a shared Vue component, two Markdown-based VitePress routes, documentation and navigation as a starting point. A team member must inspect the source, run the browser checks, report shortcomings and approve the final build before marking it reviewed. Do not misrepresent automated generation as manual coding.

## Outside-team test & feedback record (complete only after a real test)

- **Tester / date:** Not recorded yet
- **Build A: steps taken, success/failure, completion time:** Not tested
- **Build B: steps taken, success/failure, completion time:** Not tested
- **After reload: same reference found?** Not tested
- **Did tester understand Pending does not mean Confirmed?** Not tested
- **Which did tester prefer and why?** Awaiting actual answer
- **Keyboard and mobile checks / device:** Not recorded
- **Feedback decision (fix, investigate, defer, decline), owner, issue, commit, reviewer retry:** To be recorded if feedback warrants a change

### Existing research feedback carried forward

- [Issue #1](https://github.com/davidjimen2008-spec/is117-group-business/issues/1): distinction between pending requests and confirmed bookings. **Applied in the demo status and wording**; earlier AI-assisted documentation retry was not a hands-on product test.
- [Issue #2](https://github.com/davidjimen2008-spec/is117-group-business/issues/2): integrate Shakti's research and correct the broken IVCC reference. Completed at the research stage; unrelated to a hands-on A/B preference test.

## Repository, setup and next check

- [Source repository](https://github.com/davidjimen2008-spec/is117-group-business)
- [Shared A/B component](https://github.com/davidjimen2008-spec/is117-group-business/blob/main/docs/.vitepress/theme/components/TutorFlow.vue)
- [Review 2 plan](/plan/)
- [Research](/research/) · [Team research contribution record](/review/)

This is VitePress with a shared Vue component. Local setup: `npm install`, `npm run docs:dev` to preview; `npm run docs:build` to check the site build. GitHub Actions deploys to GitHub Pages on `main`. The published A/B paths must be tested in a browser before claiming a successful deployment or full acceptance checks.

**For Canvas:** Submit one direct link to this **Build A/B** record once both versions deploy and the team records the real student test. Only one teammate submits.
