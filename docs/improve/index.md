# Review 4 — Improve — Group Business

**Due:** Monday, December 7, 2026, 11:30 a.m. ET  
**Project:** Campus Tutor Connect · **Status:** Improvement history documented; outside-team feedback, resulting change and reviewer retry **not yet completed**.

## 1. Launch choice

**David's confirmed choice is [Build A — Search-first](/build/a).** David prefers it because students can find tutors directly by subject without answering extra questions. He reported all nine planned checks passing on both A and B, so he chose A for a more straightforward experience, **not because an independent student preferred A**.

- [Build A — Search-first](/build/a)
- [Build B — Guided shortlist](/build/b)
- [Review 3 — Build A/B record](/build/)
- [Repository and setup](https://github.com/davidjimen2008-spec/is117-group-business)

Both prototypes use fictional tutors and demo requests; no real tutor availability or booking is provided.

## 2. Improvements already made from David's own feedback

These changes document genuine design evaluation but **do not fulfill the assignment's requirement for an outside-classmate feedback → change → same-classmate retry**.

| Feedback source | Problem identified | Change and linked commit | Verification |
| --- | --- | --- | --- |
| David's visual comparison | A and B did not retain the same left sidebar as the Build A/B record, making page-to-page navigation inconsistent. | [A sidebar fix](https://github.com/davidjimen2008-spec/is117-group-business/commit/f92bebeab18bd196e0d1ddaa4efb7bb37aa0967c) and [B sidebar fix](https://github.com/davidjimen2008-spec/is117-group-business/commit/0463ce361665ece90a473aa48c5a62f0e7275ee3). | David subsequently reported menu navigation passed on A and B. |
| David's visual review | Harsh light-to-dark contrast between the hero and page background. | [Harmonized dark-mode colors in shared A/B component](https://github.com/davidjimen2008-spec/is117-group-business/commit/3f6cf7bd9f5c77a9c18772c5dfa9bc44e2e638e7), introducing muted blue, slate and lavender. | Change committed; David has not yet reported checking the final deployed color adjustment. |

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
| Real outside-team classmate identified / test date | **Not recorded** |
| Initial independent task results and confusion points | **Not recorded** |
| Improvement selected **from this classmate's feedback** | **Not yet possible** |
| Issue-linked implementation commit/PR | **Pending classmate feedback** |
| Same classmate repeats task after the fix | **Not recorded** |
| Retry outcome, decision and issue close | **Pending** |

**Workflow:** Once feedback arrives, David and Shakti choose **fix / investigate / defer / decline** with reasons, implement at least one meaningful change based on what the student actually experienced, link `#3` in the commit or PR, then ask the **same classmate** to retry. Document the retry before closing issue #3. Do not label the task complete before those events.

## 5. Team ownership, cross-review and AI help

| Team member | GitHub | Evidence-backed contribution | Improve-stage review still needed |
| --- | --- | --- | --- |
| David Jimenez | [@davidjimen2008-spec](https://github.com/davidjimen2008-spec) | Selected A; identified sidebar inconsistency and color-contrast issue; requested design fixes; reported 18 passing checks. AI-assisted code changes were committed through the linked account. | Confirm final color check, review Shakti's actual work, record a response to classmate feedback and recheck the change. |
| Shakti Anandkumar | [@Shakti2008](https://github.com/Shakti2008) | [Committed original research](https://github.com/davidjimen2008-spec/is117-group-business/commit/2387c89) and participated in AI-assisted earlier research review/citation correction. | Review the new prototype and David's checks; record any code/design/testing improvements she personally performs. No Improve-stage work is claimed yet. |

**Setup:** VitePress site with a shared Vue component in `docs/.vitepress/theme/components/TutorFlow.vue`. Run `npm install` followed by `npm run docs:dev` locally or `npm run docs:build` to check compilation. The `main` branch triggers GitHub Pages through GitHub Actions.

**Remaining limits:** No real tutoring service, verified tutor profiles or backend booking, no outside-team test or retry yet, and no confirmed Improve-stage cross-review evidence. This page will be updated with real findings, linked changes and the retry once available.

## 6. Canvas submission

**One teammate** submits the direct link to **this Improve page** in the shared record. The assignment is **not fully complete** until a real classmate's feedback leads to a meaningful change and that same classmate retests it. All earlier work remains linked and can be reused for the final.
