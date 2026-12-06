# Review 2 — Plan — Group Business

**Course:** IS117-005 · **Deadline:** December 7, 2026, 11:30 a.m. ET  
**Project:** Campus Tutor Connect (also called TutorConnect)  
**Team:** David Jimenez — [@davidjimen2008-spec](https://github.com/davidjimen2008-spec); Shakti Anandkumar — [@Shakti2008](https://github.com/Shakti2008)  
**Stage:** Plan completed as two clickable demo prototypes. No functioning tutoring or real booking service is claimed.

## 1. Customer, task, and visible result

**Primary customer hypothesis:** A time-constrained college student who needs tutoring in a subject such as calculus and wants a way to ask for a session. This is a hypothetical persona informed by our [research](/research/), **not an interviewed student**.

**One customer task:** Find a tutor for a particular subject and submit a request for an available time.

**Done screen for both versions:** An accessible summary showing the sample tutor, subject, chosen time, a demo reference ID, and **Requested / Pending** status. The prototype does not implement tutor acceptance and must not imply a real confirmation.

## 2. Two approaches for the same task

| | A — Search-first (proposed preferred build) | B — Guided shortlist (comparison) |
| --- | --- | --- |
| Steps | Select subject → filter mock tutors → open card → choose time → request | Select subject and help need → view a recommended **sample** shortlist → choose tutor/time → request |
| Strength | Clear control, credentials and availability visible | May help uncertain first-time visitors make fewer comparisons |
| Tradeoff | More choices may slow a busy student | Recommendation criteria could be unclear or seem authoritative |
| Small build tools | HTML/VitePress pages, CSS responsive cards, JavaScript filter, mock tutor dataset, localStorage demo request | Same mock dataset/components, JavaScript rule-based shortlist **labeled as a demo**, shared request form |
| Decision | Build A first as a manageable scope, and compare with B in a simple prototype | Test before choosing whether to invest in guided matching |

**Constraints:** No tutor accounts, payment, real availability, messaging, staff matching, or automatic booking. We will use entirely fictional tutor profiles and time slots. We will not claim that either approach is preferred by real students until tested.

## 3. User stories with steps and acceptance checks

1. **As a student, I want to find help in my subject so I can focus on relevant tutors.** Steps: open A, choose Calculus, view available sample cards. **Expected:** every visible card is tagged Calculus; resetting the filter restores the list. For B, selecting Calculus should produce a clearly labeled illustrative shortlist.
2. **As a student, I want to compare qualifications and times so I can make an informed choice.** Steps: open two sample tutor details and inspect their subjects, bios and offered slots. **Expected:** the student can distinguish tutors and choose a slot; all qualifications and schedules are labeled sample data.
3. **As a student, I want to send one tutoring request so I know the next step.** Steps: choose a tutor/slot and submit a valid demo request. **Expected:** a receipt shows tutor, subject, slot, a reference ID and **Requested / Pending**; it does not say booked or confirmed.
4. **As a student, I want to recover my demo request after refreshing so I do not lose it.** Steps: submit the request, note its reference, reload and open **My Demo Requests**. **Expected:** the same reference and details appear from browser storage; a clear-data button removes them.
5. **As a keyboard or phone user, I want to finish the same request without a mouse or desktop.** Steps: navigate using Tab, Enter and Space; repeat on a narrow phone-width screen. **Expected:** all actions remain reachable, focus is visible, labels are understandable and content does not require horizontal scrolling.

**JavaScript storage plan:** Store a small object in `localStorage` with demo reference, mock tutor ID, subject, sample slot, `status: "pending"` and a local creation timestamp. On reload, read and render that object. Validate selection and guard against missing or corrupted storage. No names, emails, student IDs, real course records, payment information or sensitive notes are collected.

## 4. Work division and cross-review

**Actual contributions and cross-review:**

| Task | Owner | Different reviewer |
| --- | --- | --- |
| Overall visual direction and layout | David (team-reported: chose the website vibe and dynamic feel; contributed about half of the “creating evidence” work) | Shakti's reported contrast revision |
| Research document and source contribution | Shakti (repository evidence: committed a distinct research document) | David's documented integration decisions |
| Prototype implementation and documentation | AI-assisted changes were committed via David's account; do not infer manual coding ownership from the commit author alone | Team review still to be recorded |
| Build A/B browser checks | David reports 9/9 checks per version; detailed results are in the [Build record](/build/) | Independent classmate test is still requested in [issue #3](https://github.com/davidjimen2008-spec/is117-group-business/issues/3) |

These contribution details distinguish David's supplied team facts from commit-level evidence. No Shakti Build A/B implementation or independent prototype test is claimed.

## 5. Peer feedback and decision process

**Existing research feedback:** [Issue #1](https://github.com/davidjimen2008-spec/is117-group-business/issues/1) challenged the assumption that time-pressed students would prefer a pending request rather than instant booking. **Decision:** keep pending requests for a small first prototype, visibly distinguish pending from accepted, and **defer** instant booking. [Issue #2](https://github.com/davidjimen2008-spec/is117-group-business/issues/2) integrated Shakti's separate research and corrected an IVCC citation. Both issues have documented AI-assisted source/documentation follow-ups; **neither is a real hands-on prototype test**.

**Outside-team peer response — partial:** David reports that one classmate tried Build A and saw a demo request remain after refresh. She requested a more interesting background with subtle but important visuals; the team chose **fix** and added subtle color accents to the shared hero. The date, Build B outcome, understanding of Requested/Pending, and version preference were not supplied. The same classmate's retest is still pending; see [issue #3 and its feedback comment](https://github.com/davidjimen2008-spec/is117-group-business/issues/3#issuecomment-7453896800).

## 6. AI use, usability, privacy, and measurement

**AI process:** Use AI for one decision at a time: first identify gaps in research; then critique the pending-versus-confirmed wording; then review the two flow outlines; then request small isolated code suggestions **after** the team approves the plan. Read the result, compare it with sources, reject invented evidence, revise unclear language, and test any code ourselves. Earlier documentation and research were AI-assisted, as disclosed in the repository.

**Keyboard check (planned):** Use Tab/Shift+Tab, Enter and Space to complete filtering, selection, request and reload; check logical tab order, focus indicators and labels.  
**Phone check (planned):** Test a narrow viewport and an actual phone if available, ensuring readable cards, accessible form actions and no horizontal overflow.  
**Privacy:** Clearly mark “demo only”; use synthetic records and localStorage on the current device; allow clearing the record; do not collect personal information or promise secure server-side storage.  
**Measurement:** Record how many seconds a volunteer needs to go from the homepage to the **pending demo receipt** in A and B. Proposed tool: a phone stopwatch and a simple comparison table. This is a **measurement plan**, not a completed experiment.

## 7. Deliverable and evidence

- [Research and audience assumptions](/research/)
- [Prior decisions and checks](/research/decisions)
- [Real existing team contribution/review record](/review/)
- [Shakti's committed research](https://github.com/davidjimen2008-spec/is117-group-business/commit/2387c89)
- [Repository](https://github.com/davidjimen2008-spec/is117-group-business)

**Remaining milestone:** Ask the same outside-team peer to retest after the visual change is published and record actual results for both A and B, including whether the pending status is clear. David's self-reported browser checks are documented in the [Build record](/build/); they do not replace the independent peer test.

**Canvas submission:** One teammate should submit the direct **Plan** link from this shared project record; the other teammate should avoid a duplicate group submission.
