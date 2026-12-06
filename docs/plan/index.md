# Review 2 — Plan — Group Business

**Course:** IS117-005 · **Deadline:** December 7, 2026, 11:30 a.m. ET  
**Project:** Campus Tutor Connect (also called TutorConnect)  
**Team:** David Jimenez — [@davidjimen2008-spec](https://github.com/davidjimen2008-spec); Shakti Anandkumar — [@Shakti2008](https://github.com/Shakti2008)  
**Stage:** Plan for a future clickable prototype; **no functioning tutoring-booking application is claimed**.

## 1. Customer, task, and visible result

**Primary customer hypothesis:** A time-constrained college student who needs tutoring in a subject such as calculus and wants a way to ask for a session. This is a hypothetical persona informed by our [research](/research/), **not an interviewed student**.

**One customer task:** Find a tutor for a particular subject and submit a request for an available time.

**Done screen for both versions:** An accessible summary showing the sample tutor, subject, chosen time, a demo reference ID, and **Requested / Pending** status. The student must not see “Confirmed” unless tutor acceptance actually occurs; this prototype will not implement acceptance.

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

**Proposed assignments — to be agreed by both teammates before calling them completed:**

| Task | Owner | Different reviewer |
| --- | --- | --- |
| A layout: search, tutor cards and visual consistency | David | Shakti |
| A/B behavior: filters, shortlist, request status and localStorage | Shakti | David |
| Mobile, keyboard, sample data privacy and acceptance checklist | David (lead check) | Shakti |
| Research claims, clarity of tutor fields, and comparison write-up | Shakti (lead check) | David |

Both teammates contribute design feedback, code review and testing; these assignments specify distinct ownership and review, not an assertion of already completed work. Record commits, issue links, actual tests and any changes in the [review record](/review/).

## 5. Peer feedback and decision process

**Existing research feedback:** [Issue #1](https://github.com/davidjimen2008-spec/is117-group-business/issues/1) challenged the assumption that time-pressed students would prefer a pending request rather than instant booking. **Decision:** keep pending requests for a small first prototype, visibly distinguish pending from accepted, and **defer** instant booking. [Issue #2](https://github.com/davidjimen2008-spec/is117-group-business/issues/2) integrated Shakti's separate research and corrected an IVCC citation. Both issues have documented AI-assisted source/documentation follow-ups; **neither is a real hands-on prototype test**.

**Real peer task-back check — pending:** Ask a classmate, without explaining the design, “What will the student do here, and what will they see after submitting?” Then ask which approach they expect to be clearer for help needed tomorrow and why. Record the peer's actual words/date, decide **fix / investigate / defer / decline**, identify an owner and link the issue/commit. If a change is made, invite the reviewer to retry before closing the issue. Do not invent feedback.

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

**Next milestone:** Agree ownership with Shakti, ask one real peer to explain the customer task, log the response, and build/test both clickable paths. The current documentation site is not a working request prototype; no completed peer task-back, phone test, keyboard test or performance result is claimed.

**Canvas submission:** One teammate should submit the direct **Plan** link from this shared project record; the other teammate should avoid a duplicate group submission.
