# Autonomous Agent Architecture

Eight agents, one shared memory (CRM), one orchestrator (n8n), one governance model
(autonomy tiers with human-in-the-loop). Each agent is defined as a versioned spec in
`engine/agents/` — mission, triggers, tools, system prompt, guardrails, KPIs.

## Runtime shape

- **Orchestrator:** n8n. Cron and webhook triggers invoke agents; agents return
  structured JSON; n8n executes the side effects (send, CRM write, alert). Agents never
  hold credentials — n8n does.
- **Model:** Claude via API (default `claude-sonnet-5` for volume work; escalate hard
  cases to a stronger model). One n8n sub-workflow `agent-runner` wraps: load agent spec
  → assemble context → call model → validate JSON output → route.
- **Knowledge:** the 12-sprint assets are the agents' brain: battle card (ICPs, value
  props), objection playbook (25 counters), 120 templates (style/tone bank), employer
  map (accounts), program facts. Stored as versioned markdown the runner injects
  per-task (no fine-tuning needed).
- **Mailbox access:** IMAP/SMTP (or Gmail API) per sending identity — see
  `03-mailbox-infrastructure.md`. Inbox polling every 2 min; sends rate-limited per
  mailbox per day.
- **WhatsApp:** WAHA (self-hosted WhatsApp API) or WhatsApp Cloud API for the official
  business number.
- **Audit:** every agent action = one CRM Activity row + one PostHog event
  (`agent_action` with agent, action, tier, latency, tokens).

## The roster

| # | Agent | Mission (one line) | Cadence | Start tier |
|---|---|---|---|---|
| 1 | **Prospector** | Pull Apollo deltas, dedupe, enrich, fit-score, feed the pipeline | Nightly | T2 (no external sends) |
| 2 | **SDR / Outreach** | Draft hyper-personalized bilingual first-touches and follow-ups from templates + employer intel | Continuous queue | T1 |
| 3 | **Inbox Triage** | Read every reply, classify, draft answer from objection playbook, book or escalate | Every 2 min | T1 |
| 4 | **WhatsApp Concierge** | 24/7 bilingual advisor: FAQs, eligibility pre-check, booking, document collection | Real-time | T1 → T2 fast |
| 5 | **Nurture** | Behavior-triggered nurture (replaces static day-1/3/7/14/21), content per persona/region | Hourly | T1 |
| 6 | **Qualifier** | Score engagement, promote MQL→SQL, write pre-call briefs for human counselors | On event + nightly | T2 (internal only) |
| 7 | **Analyst** | Daily digest, KPI anomalies, weekly leadership report, funnel diagnostics | Daily 07:00 AST | T2 (internal only) |
| 8 | **Content / Localization** | Ad + nurture variants, AR/EN parity checks, lead-magnet refresh drafts | Weekly batch | T0 |

## Autonomy tiers (the governance core)

| Tier | Meaning | Gate to advance |
|---|---|---|
| **T0 — Draft-only** | Output goes to a human queue; nothing leaves the system | n/a (default for new agents/playbooks) |
| **T1 — Approve-to-send** | Human one-click approves/edits in the review console; agent sends after approval | 50 consecutive approvals with < 10% edit rate |
| **T2 — Auto within playbook** | Agent acts autonomously for whitelisted intents; 10% random sample audited weekly | 2 weeks at T1 ≥ 95% approval, zero policy violations |
| **T3 — Auto with expansion** | Agent may combine playbooks (e.g. triage + book + nurture hand-off) | Leadership sign-off only; never for pricing/legal |

**Hard escalation rules (always to human, any tier):** legal/visa questions, complaints,
media/press, pricing negotiation beyond published options, MOU terms, anything the
objection playbook doesn't cover, detected distress or anger, any Arabic dialect the
agent flags as uncertain.

**Kill switches:** per-agent pause flag in n8n; global `ENGINE_PAUSE` env checked by
every workflow before external side effects.

## Review console (HITL)

v1 is pragmatic: a Twenty/EspoCRM saved view ("Agent Drafts — Pending") + a Telegram or
WhatsApp approval group where n8n posts draft + context + Approve/Edit/Reject buttons
(n8n wait-on-webhook). Target reviewer SLA: 15 min during work hours. Approval
decisions are logged and become the agent's few-shot improvement data.

## Memory & context assembly (per task)

1. Lead/Company record (CRM) — all fields incl. consent, language, region, history.
2. Last 10 Activities (both directions) — the conversation thread.
3. Relevant knowledge slices — matched objections, matching template category, employer
   card for their company, program facts.
4. Live facts — seats remaining, next info-session date, application deadline.
5. Policy — the agent's guardrails + current tier + suppression checks.

The runner refuses to call the model if consent/suppression checks fail — compliance is
enforced *before* generation, not by the prompt.

## Failure modes & mitigations

| Risk | Mitigation |
|---|---|
| Hallucinated program facts | Facts injected from one versioned `program-facts` file; agent instructed to cite only injected facts; sampled audits |
| Wrong-language or wrong-register reply | Language detector pre-step; Arabic output reviewed at T1 until proven; register guide in prompt (formal, respectful, no slang) |
| Duplicate/over-messaging | Per-lead frequency caps enforced in n8n (max 1 outbound/48h/channel, max 6 touches/sequence); global suppression list |
| Deliverability damage | Per-mailbox daily caps, bounce/complaint monitors auto-pause the mailbox (see `03`) |
| Prompt injection via inbound email | Inbound content is data, never instructions: runner wraps it in a quoted block, strips links/attachments from model context, and agents can only act through whitelisted structured outputs |
| PII leakage to model | Field-level allowlist; national IDs/documents never enter model context |

## Build order (maps to roadmap)

1. `agent-runner` sub-workflow + review console (week 1–2)
2. Inbox Triage + WhatsApp Concierge at T1 (week 2–3) — *highest visible value*
3. Prospector + SDR at T1 on one warmed domain (week 3–4)
4. Nurture + Qualifier (month 2)
5. Analyst + Content (month 2–3)
