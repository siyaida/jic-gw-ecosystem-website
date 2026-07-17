# JiC Engine — Autonomous Enrollment Infrastructure

> Apollo intelligence + autonomous AI agents + connected mailboxes + the 12-sprint ecosystem
> = a 24/7 bilingual enrollment engine for the JIC × GW M.S. Engineering Management program.

This folder contains the Monday presentation materials and every implementation
artifact needed to build the engine after approval.

## Contents

| Path | What it is |
|---|---|
| `index.html` | Hub page linking both decks and all docs (open this first) |
| `presentations/siyadatech-internal.html` | **Deck 1 — INTERNAL (Siyadatech)**: build plan, architecture, costs, risks, owners, asks |
| `presentations/jic-partner.html` | **Deck 2 — JIC (client-facing)**: vision, engine, candidate journey, KPIs, bilingual EN/AR |
| `docs/00-engine-overview.md` | One-pager: what the engine is, the five layers |
| `docs/01-apollo-integration.md` | Apollo.io integration spec — searches, enrichment, sequences, API, sync to CRM |
| `docs/02-agent-architecture.md` | Autonomous agent architecture — orchestration, autonomy tiers, HITL, memory |
| `docs/03-mailbox-infrastructure.md` | Domains, mailboxes, warmup, SPF/DKIM/DMARC, deliverability rules |
| `docs/04-frictionless-journey.md` | Ideation: the frictionless ecosystem — every touchpoint that removes friction |
| `docs/05-data-pack.md` | World + KSA data backing the decks, with sources and verification status |
| `docs/06-roadmap.md` | 90-day build roadmap with phases, owners, and gates |
| `docs/07-kpi-framework.md` | KPI tree, funnel targets, unit economics (CAC / LTV / capacity math) |
| `docs/08-compliance-pdpl.md` | PDPL / SAMA / deliverability compliance guardrails |
| `docs/09-demo-runbook.md` | Minute-by-minute runbook for the Monday presentation |
| `agents/` | One spec per agent (mission, tools, prompts, guardrails, KPIs) — 8 agents |
| `workflows/` | Importable n8n workflow skeletons (JSON) wiring Apollo ⇄ agents ⇄ CRM ⇄ channels |
| `config/` | Example configs: Apollo, mailboxes, agent autonomy policies |
| `data/` | Machine-readable stat packs used by the decks (`ksa-market.json`, `world-benchmarks.json`) |

## How to present Monday

1. Open `engine/index.html` in a browser (or open each deck directly).
2. Decks are self-contained single files — they work offline, no CDN needed.
3. Navigation: `→ / ← / Space` to move, `Home/End` to jump, `F` for fullscreen, `P` to print (each slide = one PDF page).
4. The JIC deck has the same **AR/EN toggle** as the site (top-right) — switching to Arabic mid-presentation is the wow moment.
5. Follow `docs/09-demo-runbook.md` for the talk track and live-demo cues.

## ⚠️ Deployment note

`netlify.toml` publishes the **repo root**, so everything in `engine/` becomes publicly
reachable once deployed (e.g. `/engine/presentations/siyadatech-internal.html`).
The internal deck contains cost and vendor detail. Before sharing the deployed site URL
with JIC, either move `presentations/siyadatech-internal.html` out of the repo or add
password protection / exclude the path. The JIC deck and docs are safe to expose.

## Status

- [x] Repo assets audited (12 sprints, stack, dashboards)
- [x] Engine architecture specified
- [x] Presentations built (internal + JIC, bilingual)
- [ ] JIC approval of engine phase (Monday)
- [ ] Domains purchased + mailboxes provisioned (Phase 1)
- [ ] Apollo workspace live (Phase 1)
- [ ] Agents in draft-only mode (Phase 2)

— Siyadatech · prepared for the Monday briefing, July 20, 2026
