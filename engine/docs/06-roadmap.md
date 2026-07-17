# 90-Day Roadmap — JiC Engine

Assumes green light Monday, July 20, 2026. Owners: SD = Siyadatech delivery,
JIC = JIC admissions/leadership, JOINT = both.

## Phase 0 — Decision week (Jul 20–24)

| # | Item | Owner | Gate |
|---|---|---|---|
| 0.1 | Approve engine phase + budget envelope | JIC | **GO/NO-GO** |
| 0.2 | Purchase outreach domains (3), Apollo seats, mailbox accounts | SD | |
| 0.3 | Nominate JIC admissions liaison + WhatsApp business number | JIC | |
| 0.4 | Sign data-processing addendum (PDPL roles: JIC controller, SD processor) | JOINT | |

## Phase 1 — Foundations (Weeks 1–2, Jul 27 – Aug 7)

| # | Item | Owner |
|---|---|---|
| 1.1 | DNS: SPF/DKIM/DMARC + tracking domains; warmup starts (all mailboxes) | SD |
| 1.2 | Apollo workspace: 5 saved ICP searches, suppression sync, API keys in n8n vault | SD |
| 1.3 | `agent-runner` n8n sub-workflow + review console (approve/edit/reject) | SD |
| 1.4 | Eligibility Check + ROI Calculator on landing page | SD |
| 1.5 | WhatsApp concierge sandbox (WAHA) on test number; playbook loading (25 objections, program facts) | SD |
| 1.6 | Program-facts file signed off (single source of truth for agents) | JIC |

**Exit gate:** warmup healthy, review console demo passed, program facts frozen v1.

## Phase 2 — Agents live at T1 (Weeks 3–4, Aug 10 – Aug 21)

| # | Item | Owner |
|---|---|---|
| 2.1 | Inbox Triage agent live (T1) on admissions@ + outreach mailboxes | SD |
| 2.2 | WhatsApp Concierge live (T1) on official number; JIC liaison in approval loop | JOINT |
| 2.3 | Speed-to-lead workflow: every form/WhatsApp lead → enriched + first response < 5 min | SD |
| 2.4 | Prospector nightly sync live; first 500 fit-scored contacts in CRM | SD |
| 2.5 | SDR agent drafting on 1 domain (B2C list, 20/day ramp) | SD |
| 2.6 | Weekly 30-min JIC review ritual starts (approvals stats, transcripts sampling) | JOINT |

**Exit gate:** 95%+ approval rate on 50 consecutive drafts → promote Concierge FAQ
intents to T2.

## Phase 3 — Scale outbound + B2B motion (Weeks 5–8, Aug 24 – Sep 18)

| # | Item | Owner |
|---|---|---|
| 3.1 | All 3 domains at steady state (~150 sends/day); LinkedIn touches added | SD |
| 3.2 | B2B sponsorship sequences to Top-50 (HR + engineering execs); MOU fast-lane w/ Documenso | JOINT |
| 3.3 | Nurture agent replaces static day-1/3/7/14/21 sequence | SD |
| 3.4 | Qualifier agent: MQL→SQL scoring + pre-call briefs to counselors | SD |
| 3.5 | Info-session machine: first monthly bilingual webinar off Sprint-8 script | JOINT |
| 3.6 | Smart application v1 (CV autofill + WhatsApp docs) | SD |

**Exit gate:** ≥ 10 sponsorship conversations open; consult no-show rate < 20%.

## Phase 4 — Full engine + Cohort-1 close (Weeks 9–13, Sep 21 – Oct 23)

| # | Item | Owner |
|---|---|---|
| 4.1 | Analyst agent: daily digest + weekly board one-pager | SD |
| 4.2 | Content agent: ad variant refresh loop from live performance | SD |
| 4.3 | Referral/ambassador links + sponsor letter generator | SD |
| 4.4 | Autonomy promotions per gate table (`02-agent-architecture.md`) | JOINT |
| 4.5 | Enrollment sprint: melt-prevention nurture for admitted students | JOINT |
| 4.6 | Cohort-1 retro + engine v2 backlog | JOINT |

## Standing rhythms

- **Daily** (async): Analyst digest to ops channel — pipeline, SLAs, mailbox health.
- **Weekly** (30 min, JOINT): approvals review, transcript sampling, KPI vs target.
- **Monthly**: deliverability audit, PDPL log review, autonomy-tier review.

## Budget envelope (incremental, monthly)

| Line | Est. |
|---|---|
| Apollo (2–3 seats + credits) | USD 100–350 |
| Mailboxes + domains + warmup | USD 100–250 |
| LLM API (agents, at projected volumes) | USD 150–500 |
| VPS bump (WAHA, agents, queues) | USD 40–80 |
| **Total** | **≈ USD 400–1,200/mo (≈ SAR 1.5–4.5K)** — ~3–9% of the SAR 48K/mo ad budget |

Detailed unit economics: `07-kpi-framework.md`.
