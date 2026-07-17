# Compliance Guardrails — PDPL, SAMA, Deliverability

The engine is designed compliance-first: checks run *before* generation and *before*
send, in n8n — not as prompt suggestions.

## PDPL (Saudi Personal Data Protection Law)

Roles: **JIC = controller**, **Siyadatech = processor** (data-processing addendum in
Phase 0; MOU Sprint 9 already carries data clauses).

| Obligation | Engine implementation |
|---|---|
| Lawful basis | B2C: consent captured at every intake (form checkbox, WhatsApp opt-in message, eligibility check consent step) with timestamp + wording version stored on the Lead. B2B: legitimate interest for work-contact outreach — identity, purpose, and opt-out in every message; assessment documented. |
| Purpose limitation | Data used only for program admission/marketing as stated at capture; no resale, no cross-program reuse without fresh consent. |
| Data minimization | Agents' model context uses a field allowlist (name, role, company, region, language, thread). National ID, documents, financials never enter model context. |
| Data subject rights | "stop"/"توقف" honored across all channels < 15 min (automated suppression). Access/deletion requests: CRM workflow, 30-day SLA, logged. |
| Breach notification | 72-hour notification workflow (n8n alert → DPO checklist) — already specced in Sprint 7/9. |
| Cross-border transfer | Core stores (CRM, analytics, WAHA) self-hosted in-Kingdom or approved region. Transfers to processors (LLM API, Apollo, mailbox provider) minimized per above, covered by processing terms; documented in the transfer register. |
| Records of processing | Every agent action = Activity row (who/what/when/basis); Apollo provenance stamped on records; monthly log review. |

## SAMA-aligned security posture

(Inherited from stack: self-hosted, TLS 1.3, encrypted at rest, audit trail.)

- Secrets only in n8n credentials vault; no keys in repo (see `config/*.example.*`).
- Per-agent least privilege: agents act only through whitelisted n8n actions.
- Kill switches: per-agent pause + global `ENGINE_PAUSE`.
- Quarterly access review; mailbox 2FA mandatory.

## Email regulations & platform rules

- Google/Yahoo bulk-sender rules (Feb 2024): SPF+DKIM+DMARC, one-click unsubscribe,
  complaint rate < 0.3% — implemented as hard gates (`03-mailbox-infrastructure.md`).
- Every outreach message: true sender identity, physical/institutional identification,
  working opt-out, no misleading subject lines.
- WhatsApp: official business profile, template pre-approval where Cloud API is used,
  opt-in recorded before proactive messaging; conversation-initiated replies within
  the service window.

## AI-specific guardrails

| Risk | Control |
|---|---|
| Hallucinated program/legal facts | Single versioned `program-facts` file is the only permitted fact source; agents must decline outside it; sampled audits weekly |
| Advice creep (visa/legal/financial) | Hard escalation list — always human |
| Impersonation concerns | Agents sign as "JIC Admissions Team" advisors; on direct question, disclose AI assistance honestly per JIC-approved wording |
| Prompt injection from inbound content | Inbound text wrapped as quoted data; links/attachments stripped from model context; structured-output whitelist limits what any reply can trigger |
| Bias/tone failures in Arabic | T1 human review until proven; register guide (formal MSA, no dialect assumptions); native-speaker sampling |
| Model/vendor failure | Agents are prompt+policy files in-repo; model swappable; n8n queues buffer outages; nothing user-facing fails silently — fallback is "a human advisor will reply shortly" + ops alert |

## Audit artifacts (kept current in repo / CRM)

1. Consent wording versions + timestamps (CRM).
2. Suppression list (global, all channels).
3. Legitimate-interest assessment (B2B outreach).
4. Transfer register (Apollo, LLM, mailbox provider).
5. Weekly sampled transcripts + review outcomes.
6. Autonomy-tier change log (who promoted which agent, when, on what evidence).
