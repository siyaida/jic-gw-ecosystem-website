# n8n Workflow Skeletons

Importable JSON skeletons for the engine's five core workflows. They follow the same
conventions as the three Sprint-7 workflows (webhook → transform → CRM → channels →
KPI) and are **deliberately credential-free**: every external call is an HTTP Request
node with a named credential placeholder — create credentials in n8n's vault, never
in these files.

| File | Workflow | Trigger |
|---|---|---|
| `n8n-01-apollo-prospect-sync.json` | Nightly Apollo saved-search pull → Prospector agent → CRM upsert → SDR queue | Cron 02:00 AST |
| `n8n-02-speed-to-lead.json` | Any new lead (form/WhatsApp/eligibility) → enrich (Apollo) → instant first response < 5 min → CRM | Webhook |
| `n8n-03-inbox-agent.json` | IMAP poll → thread-match → Inbox Triage agent → approval console → SMTP reply → CRM | IMAP / 2 min |
| `n8n-04-whatsapp-concierge.json` | WAHA webhook → Concierge agent → reply / book / handoff → CRM | Webhook (real-time) |
| `n8n-05-kpi-digest.json` | Daily metrics rollup → Analyst agent → ops digest + Metabase push | Cron 07:00 AST |

## Shared conventions

- **`agent-runner` sub-workflow** (build first): input `{agent_id, context, task}` →
  loads spec from `engine/agents/*.md` → calls the LLM API → validates output against
  the agent's JSON schema → returns structured result or `validation_error`.
  All five workflows call it via the Execute Workflow node named `AGENT RUNNER`.
- **Compliance gate** node precedes every external send: consent + suppression +
  frequency-cap + `ENGINE_PAUSE` check. It is a Function node here; implement as a
  reusable sub-workflow.
- **Audit tail** on every path: CRM Activity write + PostHog `agent_action` event.
- Credentials referenced by name: `apollo-api`, `espocrm-api`, `smtp-outreach-1`,
  `imap-outreach-1`, `waha-api`, `calcom-api`, `metabase-api`, `llm-api`,
  `posthog-api`. Create them in n8n before activating.
- Import: n8n → Workflows → Import from File. Wire credentials, set `ENGINE_PAUSE=false`
  env, activate in the order 01 → 05 during phased rollout (see `../docs/06-roadmap.md`).
