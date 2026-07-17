# JiC Engine — Overview

**One sentence:** The JiC Engine turns the static 12-sprint ecosystem into a living,
24/7, bilingual enrollment machine by adding an intelligence layer (Apollo), a labor
layer (autonomous AI agents connected to real mailboxes and WhatsApp), and a governance
layer (human-in-the-loop autonomy tiers) on top of the CRM, n8n, and analytics already built.

## Why now

The 12 sprints produced world-class *assets*: battle card, 50-employer map, 25-objection
playbook, 120 templates, landing page, CRM schema, 3 n8n workflows, webinar script, MOU,
lead magnet, ad briefs, KPI dashboards. What they don't produce on their own is *labor*:

- Nobody sends 200 personalized first-touches a day.
- Nobody answers a WhatsApp question at 11pm on a Thursday.
- Nobody triages every reply within five minutes, in Arabic and English.
- Nobody re-scores 1,000 leads nightly and reprioritizes the pipeline.

Leads decay in minutes, not days. The engine supplies that labor as software.

## The five layers

| # | Layer | Components | Role |
|---|---|---|---|
| 1 | **Intelligence** | Apollo.io (people/company search, enrichment, signals) + Top-50 employer map | Know exactly who to talk to — every engineering leader and HR decision-maker in the Kingdom |
| 2 | **Labor (Agents)** | 8 autonomous agents (Prospector, SDR, Inbox Triage, WhatsApp Concierge, Nurture, Qualifier, Analyst, Content) | Do the outreach, replies, follow-ups, scoring, and reporting — 24/7, AR/EN |
| 3 | **Channels** | Warmed mailboxes (SMTP/IMAP or Gmail API), WhatsApp Business (WAHA), LinkedIn, Cal.com | Where conversations actually happen |
| 4 | **Memory** | EspoCRM / Twenty (Lead 27 fields, Company 13, Activity 12, KPI 8) + Postgres | Single source of truth; every agent reads/writes here |
| 5 | **Senses** | Plausible, PostHog, Metabase, n8n alerts | Measure everything; alert on anomalies; feed the Analyst agent |

```
Apollo ──► Prospector ──► CRM ◄──────────────┐
                           │                  │
                           ▼                  │
                    SDR / Outreach ──► Mailboxes / LinkedIn
                           │                  │ (replies)
                           ▼                  ▼
    WhatsApp ◄──── Concierge          Inbox Triage ──► Objection Playbook (25)
        │                  │                  │
        └──────────► Nurture & Qualifier ◄────┘
                           │
                           ▼
                 Cal.com booking → human counselor → application → enrollment
                           │
                       Analyst ──► daily digest / Metabase / alerts
```

## Design principles

1. **Human-in-the-loop by default.** Agents start in draft-only mode; autonomy is earned
   per agent, per playbook, with sampled review (see `02-agent-architecture.md`).
2. **Speed-to-lead under 5 minutes** on every channel — the single highest-leverage
   conversion factor in outbound (see `05-data-pack.md`).
3. **Bilingual-native.** Every agent reasons and writes in Arabic and English; channel
   and language chosen per lead preference.
4. **PDPL-first.** Consent recorded at capture, opt-outs honored across all channels
   within minutes, data self-hosted, audit trail on every agent action.
5. **Zero lock-in, same as the rest of the stack.** Apollo is a data faucet, not a
   system of record — everything lands in our CRM. Agents are prompt + policy files in
   this repo; swap the model, keep the behavior.
6. **Everything measured.** Every agent action is an Activity row and a PostHog event;
   the Analyst agent reports daily.

## What "done" looks like (90 days)

- 50 anchor employers each with a mapped, contacted decision-maker and a live MOU conversation.
- Every inbound lead receives a personalized bilingual response in < 5 minutes, 24/7.
- 3 warmed domains sending ~150 personalized first-touches/day inside deliverability limits.
- WhatsApp concierge resolving 80% of FAQs without human involvement, booking consultations directly.
- A weekly one-page Analyst report: pipeline, CAC, forecast vs. Cohort-1 target.

Full specs: `01`–`08` in this folder. Monday demo script: `09-demo-runbook.md`.
