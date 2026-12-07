# Review 3 — Build A/B — Group Business

**Due:** Monday, December 7, 2026, 11:30 a.m. ET  
**Project:** Campus Tutor Connect · **Stage:** Clickable demo prototype built with AI assistance, not a functioning tutor-booking service

## Try both versions

- **[Build A — Search-first](/build/a)**: select a subject, compare sample tutor cards, pick a sample time and save a pending demo request.
- **[Build B — Guided shortlist](/build/b)**: select a subject and study goal, review a *rule-ordered illustrative shortlist*, pick a tutor/time and save a pending demo request.

Both versions use one shared Vue component, the same fictional dataset and JavaScript `localStorage` storage. They have separate customer starting flows, but share the selection, request, receipt and history functionality. **All tutors, schedules, qualifications and requests are fictional.** No real booking, payments, accounts, messaging, AI matching or tutor confirmations exist.

## Booking workflows at a glance

| Step | A — Search-first | B — Guided shortlist |
| --- | --- | --- |
| 1 | Choose subject | Choose subject and learning goal |
| 2 | ↓ Compare matching tutors | ↓ Explore rule-ordered shortlist |
| 3 | ↓ Select tutor and time | ↓ Select tutor and time |
| 4 | ↓ Create pending request | ↓ Create pending request |
| 5 | ↓ Reload and find reference | ↓ Reload and find reference |

::: tip Design choice
A minimizes steps; B adds guidance. Both share the same fictional data and browser storage.
:::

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
| Outside-team feedback | A real participant tries both builds and explains the pending status | **One classmate reports trying A and seeing a demo request persist after refresh; B and status understanding were not reported** |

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

**Result: 9/9 per version (18/18 total).** Device details, clear-storage test, completion times and complete outside-team task results were not supplied. David also identified inconsistent sidebar navigation and requested that both prototypes retain the shared project menu; AI-assisted fixes were committed in [A](https://github.com/davidjimen2008-spec/is117-group-business/commit/f92bebeab18bd196e0d1ddaa4efb7bb37aa0967c) and [B](https://github.com/davidjimen2008-spec/is117-group-business/commit/0463ce361665ece90a473aa48c5a62f0e7275ee3). His reported navigation checks passed in both versions.

## Comparison and selected starting version

| Criterion | A — Search-first | B — Guided shortlist |
| --- | --- | --- |
| Start | Subject → all tutors matching that subject | Subject + goal → illustrative ordered shortlist |
| Transparency | Comparisons are visible without algorithmic ranking | Rule order may be unclear; marked as illustrative |
| Scope | Narrow direct filter | Extra selection and sample ordering rule |
| Reused code | Same tutor data, selection, requests, history | Same tutor data, selection, requests, history |

**David's preferred launch choice: A (confirmed December 6).** I preferred Version A because its search-first approach allows students to find tutors directly without completing additional steps. Both versions passed my functionality tests, but Version A provides a simpler and more straightforward experience. This is David's personal preference; Mishal's external documentation review also preferred A for students who know their subject; this is not a hands-on test. Shakti's agreement is not recorded here.

## Division of work and disclosure

| Member | GitHub | Verified / proposed contribution |
| --- | --- | --- |
| David Jimenez | [@davidjimen2008-spec](https://github.com/davidjimen2008-spec) | Team-reported: contributed about half of the “creating evidence” portion, shaped the layout, chose the website vibe and dynamic feel, selected A, and reported the 18 browser checks above. Connected-account AI assistance wrote and committed the initial A/B prototype and documentation; **do not infer manual coding ownership from the commit author.** |
| Shakti Anandkumar | [@Shakti2008](https://github.com/Shakti2008) | Repository evidence: [committed distinct research](https://github.com/davidjimen2008-spec/is117-group-business/commit/2387c89) and documented AI-assisted review/citation correction. Team-reported: revised color contrast. **No Build A/B behavior implementation or independent prototype test is claimed.** |

**AI use:** ChatGPT created a shared Vue component, two Markdown-based VitePress routes, documentation and navigation as a starting point. A team member must inspect the source, run the browser checks, report shortcomings and approve the final build before marking it reviewed. Do not misrepresent automated generation as manual coding.

## Outside-team test & feedback record — initial report

The report was supplied by David; the classmate's identity and test date were not provided. See the [reported feedback and response in issue #3](https://github.com/davidjimen2008-spec/is117-group-business/issues/3#issuecomment-7453896800).

| Evidence | Actual report |
| --- | --- |
| Build A | The classmate tried A and reported that a demo request remained after refresh. The exact steps and reference were not supplied. |
| Build B | Not reported; no result is claimed. |
| Requested/Pending comprehension | Not reported; no result is claimed. |
| Version preference | Not reported. |
| Improvement feedback | The classmate wanted the background to feel more interesting, with subtle but important visuals. |
| Team response | **Fix:** add restrained layered color accents to the shared prototype hero, preserving its existing palette. Implemented in `docs/.vitepress/theme/components/TutorFlow.vue`. |
| Same-classmate retest | Not yet performed. Request a retest after this change is published; record the actual date and outcome before marking Improve complete. |

David also reported Tab/Enter and phone checks passing in both builds; outside-team keyboard/mobile results and device details were not supplied.

### Existing research feedback carried forward

- [Issue #1](https://github.com/davidjimen2008-spec/is117-group-business/issues/1): distinction between pending requests and confirmed bookings. **Applied in the demo status and wording**; earlier AI-assisted documentation retry was not a hands-on product test.
- [Issue #2](https://github.com/davidjimen2008-spec/is117-group-business/issues/2): integrate Shakti's research and correct the broken IVCC reference. Completed at the research stage; unrelated to a hands-on A/B preference test.

## Repository, setup and next check

- [Source repository](https://github.com/davidjimen2008-spec/is117-group-business)
- [Shared A/B component](https://github.com/davidjimen2008-spec/is117-group-business/blob/main/docs/.vitepress/theme/components/TutorFlow.vue)
- [Review 2 plan](/plan/)
- [Research](/research/) · [Team research contribution record](/review/)

This is VitePress with a shared Vue component. Local setup: `npm install`, `npm run docs:dev` to preview; `npm run docs:build` to check compilation. GitHub Actions deploys to GitHub Pages on `main`; the latest checked deployment succeeded on December 6, 2026. David's reported browser checks are above; the outside-team report and retest status are tracked in [issue #3](https://github.com/davidjimen2008-spec/is117-group-business/issues/3).

::: details External documentation review — December 7
Mishal Khurshid reviewed eight pages with AI assistance and understood the two flows and pending status. Booking controls, browser storage and mobile responsiveness were not independently verified. [Issue #7](https://github.com/davidjimen2008-spec/is117-group-business/issues/7).
:::

**For Canvas:** Submit one direct link to this **Build A/B** record. Only one teammate submits.

## Additional design refinement — December 6

David supplied the layout and overall visual direction; Shakti's reported contribution included revising color contrast. AI-assisted styling changes introducing muted blue, slate and lavender tones in dark mode were committed via David's account ([commit](https://github.com/davidjimen2008-spec/is117-group-business/commit/3f6cf7bd9f5c77a9c18772c5dfa9bc44e2e638e7)). The record does not attribute each code edit to a person; live visual verification of the final color adjustment remains pending.

**Sitewide visual polish — December 6:** In response to David's direction that the pages felt too plain, the shared theme now adds a slow ambient gradient, gentle page/card/hero motion, stronger heading and link styling, and a custom tutor-card illustration on the home page. Motion is disabled for visitors who prefer reduced motion. The existing palette and page navigation remain intact; local browser previews covered Home, Research and Build A.
