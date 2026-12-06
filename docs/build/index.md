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
| Select Calculus in A or B | Only fictional Calculus tutor cards appear | **David: passed A and B; outside-team test pending** |
| Choose tutor and time | A sample tutor's offered times are selectable | **David: passed A and B; outside-team test pending** |
| Submit without a time | Validation warning appears, not a success receipt | **David: passed A and B; outside-team test pending** |
| Submit with a selected time | Reference and Requested / Pending receipt shown | **David: passed A and B; outside-team test pending** |
| Refresh in same browser | Same reference can be found in My Demo Requests | **David: passed A and B after refresh** |
| Clear sample records | Stored demo requests are cleared | **Implementation present; check pending** |
| Keyboard: Tab, Shift+Tab, Enter, Space | Filters, tutor cards, slots and request usable with visible focus | **David: Tab and Enter passed A and B; other keys not reported** |
| Phone-size screen | Responsive cards and form usable without sideways scrolling | **David: phone check passed A and B; device unspecified** |
| Outside-team student test | A real participant completes same task in both builds | **Not yet completed** |

## David's hands-on verification — December 6, 2026

David reported the following personal browser checks. These are self-reported results, not an independent outside-team test.

| Check | Build A | Build B |
| --- | --- | --- |
| Calculus filter | Passed | Passed |
| Tutor and time selection | Passed | Passed |
| Create demo request | Passed | Passed |
| Reference appears | Passed | Passed |
| Same reference after refresh | Passed | Passed |
| Missing-time validation | Passed | Passed |
| Phone usability | Passed | Passed |
| Tab and Enter navigation | Passed | Passed |
| Shared navigation menu | Passed | Passed |

**Result: 9/9 per version (18/18 total).** Device details, clear-storage test, completion times and outside-team feedback were not supplied. David also identified inconsistent sidebar navigation and requested that both prototypes retain the shared project menu; AI-assisted fixes were committed in [A](https://github.com/davidjimen2008-spec/is117-group-business/commit/f92bebeab18bd196e0d1ddaa4efb7bb37aa0967c) and [B](https://github.com/davidjimen2008-spec/is117-group-business/commit/0463ce361665ece90a473aa48c5a62f0e7275ee3). His reported navigation checks passed in both versions.

## Comparison and proposed launch choice

| Criterion | A — Search-first | B — Guided shortlist |
| --- | --- | --- |
| Start | Subject → all tutors matching that subject | Subject + goal → illustrative ordered shortlist |
| Transparency | Comparisons are visible without algorithmic ranking | Rule order may be unclear; marked as illustrative |
| Scope | Narrow direct filter | Extra selection and sample ordering rule |
| Reused code | Same tutor data, selection, requests, history | Same tutor data, selection, requests, history |

**David's preferred launch choice: A (confirmed December 6).** I preferred Version A because its search-first approach allows students to find tutors directly without completing additional steps. Both versions passed my functionality tests, but Version A provides a simpler and more straightforward experience. This is David's personal preference; outside-team feedback and Shakti's agreement remain pending.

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
- **Keyboard and mobile checks / device:** David reported Tab/Enter and phone checks passed in both; outside-team results and device details pending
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

## Additional design refinement — December 6

David identified harsh contrast between the light hero banners and dark page backgrounds and requested complementary colors across both versions. AI-assisted styling changes introduced muted blue, slate and lavender tones in dark mode ([commit](https://github.com/davidjimen2008-spec/is117-group-business/commit/3f6cf7bd9f5c77a9c18772c5dfa9bc44e2e638e7)). Live visual verification remains pending.
