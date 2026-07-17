# Agent Specs

One file per agent. Each spec is the *source of truth* the `agent-runner` n8n
sub-workflow loads at invocation time: identity → context assembly → system prompt →
structured output schema → guardrails → KPIs.

| File | Agent | Tier at launch |
|---|---|---|
| `01-prospector.md` | Prospector — Apollo → CRM pipeline feeder | T2 (no external sends) |
| `02-sdr-outreach.md` | SDR / Outreach — personalized first-touches & follow-ups | T1 |
| `03-inbox-triage.md` | Inbox Triage — classify + draft replies from playbook | T1 |
| `04-whatsapp-concierge.md` | WhatsApp Concierge — 24/7 bilingual advisor | T1 → T2 |
| `05-nurture.md` | Nurture — behavior-triggered sequences | T1 |
| `06-qualifier.md` | Qualifier — scoring, MQL→SQL, pre-call briefs | T2 (internal) |
| `07-analyst.md` | Analyst — digests, anomalies, weekly report | T2 (internal) |
| `08-content.md` | Content / Localization — variants + AR/EN parity | T0 |

## Spec format

```yaml
agent: <id>
version: 1
model: claude-sonnet-5          # per-call override allowed
autonomy_tier: T0|T1|T2|T3
triggers: [...]                  # n8n cron/webhook events
tools: [...]                     # whitelisted n8n actions only
knowledge: [...]                 # injected markdown slices
output_schema: <json-schema id>
guardrails: [...]
kpis: [...]
```

The **system prompt** section of each file is passed verbatim; the **context assembly**
section tells the runner what to inject. Autonomy tiers and escalation rules:
`../docs/02-agent-architecture.md`. Compliance gates run *before* the model is called:
`../docs/08-compliance-pdpl.md`.
