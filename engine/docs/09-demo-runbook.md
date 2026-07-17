# Monday Demo Runbook — July 20, 2026

Two audiences, two decks, one narrative: *the assets are built; now we give them
hands and a voice.*

## Logistics checklist (Sunday night)

- [ ] Laptop charged; decks tested offline (`engine/presentations/*.html` — no internet needed).
- [ ] Browser zoom 100%, bookmarks bar hidden, notifications off (presenter machine).
- [ ] Open in tabs, in order: ① internal deck ② JIC deck ③ live site `index.html`
      ④ `dashboard.html` ⑤ `sprints.html`.
- [ ] Test the AR/EN toggle on the JIC deck once.
- [ ] Backup: decks exported to PDF (`P` key → print → save as PDF) on a USB stick + phone.
- [ ] If projector aspect is 4:3, use browser fullscreen (`F`) — decks scale.

## Session A — Siyadatech internal (30–40 min)

Deck: `presentations/siyadatech-internal.html`

| Min | Beat | Cue |
|---|---|---|
| 0–3 | Where we are: 12/12 sprints shipped | Slide 2–3; flash the live site tab |
| 3–8 | The gap: assets ≠ labor; leads decay | Slides 4–5 (decay stat) |
| 8–16 | Engine architecture: Apollo + agents + mailboxes | Slides 6–10 |
| 16–20 | Governance: autonomy tiers, HITL, kill switches | Slides 11–12 |
| 20–26 | Numbers: world + KSA data, unit economics, capacity math | Slides 13–15 |
| 26–32 | 90-day plan, owners, budget envelope | Slides 16–17 |
| 32–38 | Risks + what we show JIC + productization upside | Slides 18–20 |
| 38–40 | Decisions needed today | Final slide — get explicit yes/no per ask |

**Decisions to force internally:** budget envelope, domain purchase today, Apollo tier,
who owns ops (0.5 FTE), who reviews Arabic transcripts, go/no-go on showing JIC the
full engine vs. phased reveal.

## Session B — JIC (45 min + Q&A)

Deck: `presentations/jic-partner.html`

| Min | Beat | Cue |
|---|---|---|
| 0–5 | The opportunity: Vision 2030 needs engineering *leaders* | Slides 2–3 (KSA data) |
| 5–10 | What JIC holds + what's already built | Slides 4–5; **switch to live site** — tour index → sprints → dashboard (60s each) |
| 10–15 | The problem every program has: slow follow-up kills demand | Slides 6–7 (5-minute stat) |
| 15–25 | The Engine: intelligence → agents → channels; meet the digital admissions team | Slides 8–12 |
| 25–30 | **Wow moment:** "Eng. Ahmed" journey — then tap AR/EN toggle and re-show a slide in Arabic | Slides 13–14 |
| 30–35 | Employer fast-lane: Top-50 → MOU → sponsored seats | Slide 15 |
| 35–40 | KPIs we commit to + privacy/PDPL + 90-day timeline | Slides 16–18 |
| 40–45 | What we need from JIC + the vision close | Slides 19–20 |

**Asks from JIC (slide 19):** approve engine phase · admissions liaison named ·
WhatsApp business number · program-facts sign-off · weekly 30-min review slot.

## Live-demo cues (both sessions)

1. **Site tour** (2 min): index hero counters → sprint grid → dashboard alerts table.
2. **Inbox triage walkthrough** (2 min, storyboard on slides): incoming Arabic reply
   with objection #7 ("هل الشهادة معترف بها؟") → agent classification → drafted answer
   grounded in the playbook → one-click approve → CRM Activity row. (If asked "is this
   live?" — honest answer: this is the exact wiring we switch on in Phase 2, weeks 3–4.)
3. **Falling back:** if anything technical hiccups, every screen exists as a slide —
   keep talking, never debug on stage.

## Q&A prep (both rooms)

| Likely question | Answer anchor |
|---|---|
| "Is AI answering students risky?" | Autonomy tiers: draft-only → approved → audited; hard escalation list; JIC reviews weekly (Slide: governance) |
| "Is this compliant?" | PDPL-first design; consent at capture; in-Kingdom hosting; 72h breach workflow (`08-compliance-pdpl.md`) |
| "What does it cost?" | ≈ SAR 1.5–4.5K/mo incremental — 3–9% of ad budget; capacity of several SDRs |
| "Is the online degree recognized?" | Use the current Ministry position from the data pack — present the verified wording, employer-acceptance data, and the sponsorship framing; never overclaim |
| "When do we see results?" | Speed-to-lead live in week 3; first sponsorship conversations by week 6; full engine by day 90 |
| "What if it writes something wrong?" | Kill switches, sampling, single fact source, and it drafts — humans approve until proven (95% gate) |
