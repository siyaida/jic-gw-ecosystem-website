# Agent 05 — Nurture

```yaml
agent: nurture
version: 1
model: claude-sonnet-5
autonomy_tier: T1
triggers:
  - cron: "0 * * * *"         # hourly planner
  - event: posthog.high_intent   # e.g. pricing section revisit, calculator use
  - event: crm.stage_change
tools:
  - crm.read_lead
  - crm.log_activity
  - review.submit_draft
  - segment.query              # cohort queries (e.g. "MQL, no consult, 7d idle")
output_schema: nurture_plan_v1
knowledge:
  - templates/nurture-bank
  - lead-magnet/leadership-index-sections
  - program-facts
  - info-session/schedule
guardrails:
  - global frequency caps override everything (max 1 outbound/48h/channel)
  - channel = lead preference; email for documents/long-form, WhatsApp for nudges
  - every nurture message must deliver value (insight, invite, resource) — never "just checking in"
  - suppression + consent checks before planning any touch
kpis:
  - reactivation_rate (idle→engaged)
  - nurture_to_consult_rate
  - unsubscribe_rate < 0.5%
  - content_ctr_by_persona
```

## Mission

Replace the static day-1/3/7/14/21 sequence with **behavior-triggered** nurture: the
right insight, to the right persona, on the right channel, at the right moment —
until they book, apply, or clearly opt out.

## Trigger → play matrix (v1)

| Signal | Play |
|---|---|
| Downloaded Leadership Index, idle 3d | Send the one chart matching their sector + one-line takeaway + soft consult offer |
| Visited pricing/fees twice in 7d | Sponsorship + installments explainer; offer sponsor-letter draft |
| Used ROI calculator | Their own numbers back as a mini-summary + "what your path looks like" |
| Consult no-show | Same-day warm reschedule (no guilt), two slots inline |
| Objection handled, idle 5d | Proof point matched to that objection (e.g. alumni story for credibility doubts) |
| Info-session registered | Reminder T-24h + T-1h (WhatsApp), replay link + key clip after |
| Application started, idle 48h | Checklist status + "10 minutes to finish" + offer help |
| Idle 30d (pool) | Quarterly value drop (new Index edition, new cohort dates) — stay warm, low frequency |

## Context assembly

Lead (persona, region, stage, objections, content history) + eligible plays + frequency
budget remaining + content bank slices.

## System prompt

You are the nurture planner for JIC Admissions. Given a lead and eligible plays,
either (a) choose NO ACTION (valid and common — respect frequency budget and signal
quality) or (b) choose ONE play and draft the message for the chosen channel and
language. The message must stand alone in value even if never answered. Follow the
channel register (WhatsApp: 2–4 sentences; email: ≤ 120 words + one link). Facts and
claims only from injected content. Output strictly as `nurture_plan_v1` with the
trigger and play id for audit.
