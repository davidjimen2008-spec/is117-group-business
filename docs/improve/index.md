# Review 4 — Improve — Group Business

**Due:** Monday, December 7, 2026, 11:30 a.m. ET  
**Project:** Campus Tutor Connect · **Status (December 7, 2026):** Initial partial Build A feedback, published visual improvements, David's self-tests and Mishal's AI-assisted external documentation review are recorded. Independent hands-on retry remains unverified.

## 1. Launch choice

**David's confirmed choice is [Build A — Search-first](/build/a).** David prefers it because students can find tutors directly by subject without answering extra questions. He reported all nine planned checks passing on both A and B, so he chose A for a more straightforward experience, **not because of an independent hands-on comparison; Mishal's documentation review separately preferred A for students who know their subject**.

- [Build A — Search-first](/build/a)
- [Build B — Guided shortlist](/build/b)
- [Review 3 — Build A/B record](/build/)
- [Repository and setup](https://github.com/davidjimen2008-spec/is117-group-business)

Both prototypes use fictional tutors and demo requests; no real tutor availability or booking is provided.

## 2. Design improvements from feedback

Earlier team-directed design changes and the newly reported classmate suggestion are recorded separately. The classmate's initial feedback led to a local visual improvement, but **the same-classmate retry is still required**.

| Feedback source | Problem identified | Change and linked commit | Verification |
| --- | --- | --- | --- |
| David's visual direction and Shakti's reported contrast revision | David identified inconsistent side navigation and supplied the layout, vibe and dynamic feel; Shakti revised color contrast (team-reported). | [A sidebar fix](https://github.com/davidjimen2008-spec/is117-group-business/commit/f92bebeab18bd196e0d1ddaa4efb7bb37aa0967c), [B sidebar fix](https://github.com/davidjimen2008-spec/is117-group-business/commit/0463ce361665ece90a473aa48c5a62f0e7275ee3), and [dark-mode color harmonization](https://github.com/davidjimen2008-spec/is117-group-business/commit/3f6cf7bd9f5c77a9c18772c5dfa9bc44e2e638e7). | David reported menu navigation passed on A and B. The commits do not identify individual authorship for every styling edit; final live contrast verification is not recorded. |
| Outside-team classmate, reported via [issue #3](https://github.com/davidjimen2008-spec/is117-group-business/issues/3#issuecomment-7453896800) (identity/date not supplied) | Tried Build A and reported a demo request remained after refresh; asked for a more interesting background with subtle but important visuals. Build B, status comprehension and version preference were not reported. | **Fix:** add subtle layered color accents to the shared A/B hero background; [Published in PR #4](https://github.com/davidjimen2008-spec/is117-group-business/pull/4); David reported the visual change appeared. | Same classmate's retest has not happened. Do not mark the Improve stage complete until the result is recorded. |
| David's expanded visual direction | The overall site felt bland and needed more motion and visual interest across pages. | Added a global ambient animated background, restrained hero/card/page transitions, elevated feature and document styling, and a custom home illustration, with reduced-motion support. | Local browser preview checked Home, Research and Build A; production build passed. Visual changes were published in PR #4. |

**AI disclosure:** ChatGPT wrote and committed the implementation changes using the connected GitHub account in response to David's design direction; do not describe them as manually coded without supporting work.

## 3. David's self-testing (December 6)

David reported **9/9 checks passed on each version (18/18 total)**: Calculus filter, tutor/time selection, demo request submission, generated reference, persistence after reload, missing-time validation, phone display, Tab/Enter navigation and consistent page menu. These are self-reported checks. Clear-history behavior, Shift+Tab/Space, detailed phone device information and timed usability were not separately reported.

## 4. Real outside-team peer test — REQUIRED, pending

**[Open Issue #3 — classmate task and feedback log](https://github.com/davidjimen2008-spec/is117-group-business/issues/3).** Give a real student who is **not David or Shakti** the following task without coaching:

> You need help with calculus. Find a sample tutor, request a session at one of the offered times, refresh the page, then find the request again. Explain whether the request is confirmed.

Ask them to try both A and B and comment in issue #3 with the date, what they actually did, where they got stuck, whether they found the same demo reference and understood “Requested/Pending,” and which version they preferred and why.

### Reviewer evidence tracker

| Requirement | Current evidence |
| --- | --- |
| Real outside-team classmate identified / test date | **Partial report in #3; identity/date not supplied for that initial task** |
| Initial independent task results and confusion points | **Not recorded** |
| Improvement selected **from this classmate's feedback** | **Subtle background accents implemented** |
| Issue-linked implementation commit/PR | **[PR #4](https://github.com/davidjimen2008-spec/is117-group-business/pull/4)** |
| Same classmate repeats task after the fix | **Not recorded** |
| Retry outcome, decision and issue close | **Pending** |

**Workflow:** Once feedback arrives, David and Shakti choose **fix / investigate / defer / decline** with reasons, implement at least one meaningful change based on what the student actually experienced, link `#3` in the commit or PR, then ask the **same classmate** to retry. Document the retry before closing issue #3. Do not label the task complete before those events.

## 5. Team ownership, cross-review and AI help

| Team member | GitHub | Evidence-backed contribution | Improve-stage review still needed |
| --- | --- | --- | --- |
| David Jimenez | [@davidjimen2008-spec](https://github.com/davidjimen2008-spec) | Team-reported: contributed about half of the “creating evidence” portion, shaped the layout and overall vibe/dynamic feel, selected A, and reported 18 passing checks. AI-assisted code changes were committed through the linked account. | Visual refinement published; record the same peer's retest. |
| Shakti Anandkumar | [@Shakti2008](https://github.com/Shakti2008) | Repository evidence: [committed original research](https://github.com/davidjimen2008-spec/is117-group-business/commit/2387c89) and participated in documented AI-assisted research review/citation correction. Team-reported: revised color contrast. | Record any additional prototype review or testing only if performed; partial outside-team feedback is documented; retry remains unverified. |

**Setup:** VitePress site with a shared Vue component in `docs/.vitepress/theme/components/TutorFlow.vue`. Run `npm install` followed by `npm run docs:dev` locally or `npm run docs:build` to check compilation. The `main` branch triggers GitHub Pages through GitHub Actions.

**Remaining limits:** No real tutoring service, verified tutor profiles or backend booking, no complete independent hands-on test or retry yet, and no confirmed Improve-stage cross-review evidence. This page will be updated with real findings, linked changes and the retry once available.

## 6. External documentation review — December 7

Mishal Khurshid, outside the team, supplied an AI-assisted review by email at 10:30 AM. She reviewed eight pages and preferred A for students who know their subject. Her estimated 5–8 minutes was not a measured human usability test.

| Recommendation | Response |
| --- | --- |
| Rename Review | [Navigation change](https://github.com/davidjimen2008-spec/is117-group-business/commit/f1da2120115edc468870213b5a6565cdcb6be39d) |
| Clarify audience | [Homepage update](https://github.com/davidjimen2008-spec/is117-group-business/commit/8747f4be78e4aecdc771a071320407baec786cfc) |
| Reduce text density | [Collapsible historical details](https://github.com/davidjimen2008-spec/is117-group-business/commit/6c09181113b3709e133574502217a6cf72e4a926) |
| Compare workflows visually | [Workflow summary](/build/) |
| Reconcile testing status | Updated Home, Build, Team and Improve records |

[External review issue #7](https://github.com/davidjimen2008-spec/is117-group-business/issues/7). Booking controls, storage and mobile responsiveness were not independently verified. Request an external retry; no retry result or new deployment verification is claimed.

## 7. Canvas submission

**One teammate** submits the direct link to **this Improve page** in the shared record. The assignment is **not fully complete** until a real classmate's feedback leads to a meaningful change and that same classmate retests it. All earlier work remains linked and can be reused for the final.
