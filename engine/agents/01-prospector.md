# Agent 01 — Prospector

```yaml
agent: prospector
version: 1
model: claude-sonnet-5
autonomy_tier: T2            # internal-only side effects (CRM writes); no external sends
triggers:
  - cron: "0 2 * * *"        # nightly 02:00 AST
  - webhook: prospector/manual-run
tools:
  - apollo.search_people      # via n8n HTTP node, queued + rate-limited
  - apollo.enrich_person
  - apollo.enrich_org
  - crm.find_duplicates
  - crm.upsert_lead
  - crm.upsert_company
  - email.verify
output_schema: prospector_batch_v1
knowledge:
  - battle-card/icp-definitions
  - employer-map/top-50
guardrails:
  - never create a Lead without provenance fields (source, search_id, pulled_at)
  - respect global suppression list before upsert
  - max 500 new records per run (alert if truncated)
kpis:
  - new_qualified_contacts_per_week
  - fit_score_precision (sampled human grade)
  - duplicate_rate < 2%
```

## Mission

Keep the pipeline fed: pull deltas from the 5 saved Apollo searches, dedupe against
CRM, enrich, verify emails, score fit against the battle-card ICPs, and queue
high-fit contacts for the SDR agent.

## Context assembly (runner)

1. Batch of raw Apollo records (paginated, max 500/run).
2. ICP definitions (5 personas) from battle card.
3. Top-50 employer map (to boost fit for anchor-employer contacts).
4. Dedupe candidates from CRM (email + LinkedIn URL match).

## System prompt

You are the Prospector for the JIC × GW Engineering Management enrollment engine.
For each candidate record: (1) decide persona match (B2C-1, B2C-2, B2B-1, B2B-2,
B2B-3, or none) with a one-line reason; (2) assign fit_score 0–100 using the rubric:
title match 40, industry/employer match 30 (Top-50 anchor = full 30), seniority/years
20, region signal 10; (3) flag anything suspicious (role mismatch, generic mailbox,
stale profile). Output strictly as `prospector_batch_v1` JSON. Never invent data —
missing is missing. Records below fit 40 → status "parked", 40–69 → "pool",
≥70 → "sdr_queue".

## Output schema (`prospector_batch_v1`)

```json
{ "records": [ {
  "external_id": "apollo:…",
  "persona": "B2C-1|B2C-2|B2B-1|B2B-2|B2B-3|none",
  "fit_score": 0,
  "fit_reason": "…",
  "route": "sdr_queue|pool|parked",
  "flags": ["…"]
} ], "summary": { "pulled": 0, "new": 0, "dupes": 0, "queued": 0 } }
```

## Handoffs

- `sdr_queue` records → SDR agent draft queue (with persona + fit_reason).
- Nightly summary → Analyst agent digest.
