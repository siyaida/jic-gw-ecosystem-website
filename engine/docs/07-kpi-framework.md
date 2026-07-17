# KPI Framework & Unit Economics

One number rules: **paid enrollments in Cohort 1.** Everything below ladders to it.
Dashboards: Plausible (traffic) · PostHog (funnels) · Metabase (CRM SQL) · n8n (alerts)
— all specified in Sprint 12; the engine adds agent-layer KPIs.

## Funnel model (Cohort-1 working targets)

| Stage | Definition | Target rate | Volume target |
|---|---|---|---|
| Visitors | Unique landing-page visitors | — | 20,000 |
| Leads | Form / WhatsApp / eligibility-check captures | 8–12% of visitors | ~2,000 |
| MQL | Fit ≥ 50 + engaged (score ≥ 20) | 40% of leads | ~800 |
| SQL | Consultation booked | 30% of MQL | ~240 |
| Consult held | Show rate | 80% of SQL | ~190 |
| Applications | Submitted | 40% of consults | ~75 |
| **Enrollments** | Paid, Cohort 1 | 60% of applications | **~45** |

Plus B2B: **50 anchor accounts → ≥ 10 open MOU conversations → 3–5 signed sponsors →
10–20 sponsored seats** (sponsored seats convert at far higher rates and lower CAC).

## Engine KPIs (the new layer)

| KPI | Target | Why it matters |
|---|---|---|
| Speed-to-lead (any channel, 24/7) | **< 5 min median, < 15 min p95** | Single biggest conversion lever (data pack: 21x qualification decay) |
| WhatsApp first-response time | < 60 s | Channel expectation is instant |
| % inbound resolved without human | > 70% by day 60 | Capacity + cost |
| Draft approval rate (T1 agents) | > 95% | Gate for autonomy promotion |
| Sampled-audit pass rate (T2) | > 98% | Safety of autonomy |
| Cold email deliverability | > 97% delivered, < 2% bounce, < 0.1% complaints | Engine survival |
| Cold email reply rate | ≥ 5% (personalized, verified lists) | vs ~1–3% industry baseline |
| Sequence → consult conversion | ≥ 2% of contacted | Outbound ROI |
| Touches per enrollment | tracked (expect 8–15) | Validates multi-channel nurture |
| Agent cost per enrollment | < SAR 150 | Engine efficiency (LLM+tools spend / enrollments) |

## Unit economics

Definitions (Metabase views already specced in Sprint 12):

- **CAC** = (ad spend + engine opex + attributable labor) / enrollments. **Target < SAR 10,000.**
- **LTV** = GW tuition margin share + JIC onboarding/services fees per enrolled student
  (model per signed JIC–GW commercial terms). **Target LTV:CAC > 3.**
- **Payback**: within Cohort 1 (fees collected before next marketing cycle).

Illustrative math (verify against actual commercial terms):
- Ads: SAR 48K/mo × 4 months ≈ SAR 192K
- Engine opex: ≈ SAR 3K/mo × 4 ≈ SAR 12K
- 45 enrollments → blended CAC ≈ SAR 4.5K — comfortably under the SAR 10K ceiling,
  and sponsored B2B seats pull it lower.

**Capacity math (why agents change the economics):** a human SDR does ~60–80 quality
touches/day, 5 days/week, one language, office hours. The agent layer sustains
~150–400 personalized sends/day + unlimited inbound triage + instant WhatsApp,
7 days/week, both languages, at ~SAR 3K/mo total — and every conversation is logged,
scored, and auditable.

## Alert rules (n8n → Slack/WhatsApp ops)

Inherited from Sprint 12 (enrollment-rate drop, lead-volume drop, CAC breach,
milestones, stalled leads, low engagement) plus engine-specific:

| Alert | Condition | Severity |
|---|---|---|
| SLA breach | Speed-to-lead p95 > 15 min for 2h | High |
| Mailbox health | Bounce > 2% or complaints > 0.1% | Critical (auto-pause) |
| Approval backlog | > 20 drafts pending > 30 min | Medium |
| Agent anomaly | Same intent escalated 5× in a day (playbook gap) | Medium |
| Token burn | Daily LLM spend > 2× 7-day average | Medium |

## Reporting cadence

- **Daily 07:00 AST** — Analyst agent digest: yesterday's funnel, SLAs, mailbox
  health, anomalies, top 3 conversations to read.
- **Weekly** — one-pager to JIC leadership: pipeline vs Cohort-1 target, wins,
  risks, decisions needed.
- **Monthly** — unit-economics review: CAC/LTV, channel attribution, budget shifts.
