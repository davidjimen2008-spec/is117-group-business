# Review 4 — Improve — Group Business

**Due:** Monday, December 7, 2026, 11:30 a.m. ET  
**Project:** Campus Tutor Connect · **Status (December 6, 2026):** One classmate's initial Build A feedback is recorded and a local visual improvement is implemented; Build B feedback and the same-classmate retest remain pending.

## 1. Launch choice

**David's confirmed choice is [Build A — Search-first](/build/a).** David prefers it because students can find tutors directly by subject without answering extra questions. He reported all nine planned checks passing on both A and B, so he chose A for a more straightforward experience, **not because an independent student preferred A**.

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
| Outside-team classmate, reported via [issue #3](https://github.com/davidjimen2008-spec/is117-group-business/issues/3#issuecomment-7453896800) (identity/date not supplied) | Tried Build A and reported a demo request remained after refresh; asked for a more interesting background with subtle but important visuals. Build B, status comprehension and version preference were not reported. | **Fix:** add subtle layered color accents to the shared A/B hero background; change is in the local working copy and awaits publish/retest. | Same classmate's retest has not happened. Do not mark the Improve stage complete until the result is recorded. |
| David's expanded visual direction | The overall site felt bland and needed more motion and visual interest across pages. | Added a global ambient animated background, restrained hero/card/page transitions, elevated feature and document styling, and a custom home illustration, with reduced-motion support. | Local browser preview checked Home, Research and Build A; production build passed. Changes are not published yet. |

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
| David Jimenez | [@davidjimen2008-spec](https://github.com/davidjimen2008-spec) | Team-reported: contributed about half of the “creating evidence” portion, shaped the layout and overall vibe/dynamic feel, selected A, and reported 18 passing checks. AI-assisted code changes were committed through the linked account. | Publish the feedback-driven visual refinement and record the same peer's retest. |
| Shakti Anandkumar | [@Shakti2008](https://github.com/Shakti2008) | Repository evidence: [committed original research](https://github.com/davidjimen2008-spec/is117-group-business/commit/2387c89) and participated in documented AI-assisted research review/citation correction. Team-reported: revised color contrast. | Record any additional prototype review or testing only if performed; the outside-team feedback and retry are not yet documented. |

**Setup:** VitePress site with a shared Vue component in `docs/.vitepress/theme/components/TutorFlow.vue`. Run `npm install` followed by `npm run docs:dev` locally or `npm run docs:build` to check compilation. The `main` branch triggers GitHub Pages through GitHub Actions.

**Remaining limits:** No real tutoring service, verified tutor profiles or backend booking, no outside-team test or retry yet, and no confirmed Improve-stage cross-review evidence. This page will be updated with real findings, linked changes and the retry once available.

## 6. Canvas submission

**One teammate** submits the direct link to **this Improve page** in the shared record. The assignment is **not fully complete** until a real classmate's feedback leads to a meaningful change and that same classmate retests it. All earlier work remains linked and can be reused for the final.
