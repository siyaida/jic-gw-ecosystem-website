# Mailbox & Deliverability Infrastructure

The agents' arms. Outbound never touches the primary `jic.edu.sa` domain — reputation
isolation is rule #1.

## Domain strategy

| Domain | Purpose | Notes |
|---|---|---|
| `jic.edu.sa` | **Protected.** Transactional + admissions replies only (welcome emails, application updates) | Never used for cold outreach |
| `jic-gw.com` (buy) | Primary outreach domain — B2C sequences | Redirects to landing page |
| `jicgw-programs.com` (buy) | Secondary outreach — B2B/sponsorship sequences | Redirect likewise |
| `jic-engineering.com` (buy, reserve) | Warm spare — rotated in when needed | Warm from day 1, idle-capable |

Each outreach domain: 2–3 mailboxes (e.g. `sara@`, `admissions@`, `programs@`), real
human sender identities with photos and signatures (named team members of JIC
admissions — with their consent — or clearly-identified program advisors).

## Authentication (non-negotiable, day 1)

- **SPF, DKIM, DMARC** on every sending domain. DMARC starts `p=none` with reports,
  moves to `p=quarantine` after 2 clean weeks.
- **Custom tracking domain** per outreach domain (no shared open/click trackers).
- **One-click unsubscribe headers** (`List-Unsubscribe`, `List-Unsubscribe-Post`) on
  every bulk-pattern message.
- Reason: Google/Yahoo bulk-sender rules (in force since Feb 2024) require exactly
  this triad + spam complaint rate below ~0.3% — see `05-data-pack.md`. Falling foul
  of it silently kills the whole program.

## Warmup protocol

| Week | Daily sends per mailbox | Mix |
|---|---|---|
| 1 | 5–10 | Warmup network + internal threads, replies enabled |
| 2 | 10–20 | + first real sends to highest-fit, verified contacts |
| 3 | 20–35 | Normal sequences, monitor bounce/complaints daily |
| 4+ | 35–50 cap | Steady state. **Never exceed 50 cold/day/mailbox** |

Capacity math: 3 domains × 2–3 mailboxes × ≤50/day ≈ **150–400 personalized
sends/day** at steady state — more than enough to work the Top-50 accounts and B2C
lists without volume risk. Scale by adding domains, not by raising caps.

## Live health gates (automated in n8n)

| Metric | Threshold | Action (automatic) |
|---|---|---|
| Bounce rate (rolling 7d) | > 2% | Pause mailbox, re-verify list |
| Spam complaint rate | > 0.1% (buffer under the 0.3% limit) | Pause domain, alert ops |
| Reply rate | < 1% after 200 sends | Pause sequence, flag copy for Content agent review |
| Blacklist check (weekly) | Listed | Rotate to spare domain, open remediation |
| Warmup tool inbox placement | < 85% | Slow ramp, investigate |

## Mailbox ⇄ agent wiring

```
[IMAP poll every 2 min, all mailboxes]
   → n8n: thread-match to CRM Lead/Contact
   → Inbox Triage agent (classify + draft)
   → T1: approval console → SMTP send from same identity
   → CRM Activity + PostHog event + KPI rollup
```

- Sending identity consistency: replies always come from the identity that sent the
  first touch; Reply-To chains preserved.
- Out-of-hours inbound (email) still gets triaged instantly; sends respect a send
  window (Sun–Thu 08:00–18:00 AST for first touches; replies to inbound can go
  anytime — answering fast at night is a feature, not spam).
- Every mailbox has an emergency human fallback: ops gets a digest of anything
  unhandled > 30 min.

## Tooling & cost envelope

| Item | Choice | Est. cost |
|---|---|---|
| Mailboxes | Google Workspace (or Zoho as budget alt) | $6–12/user/mo × 6–9 boxes |
| Domains | 3 × .com | ~$36/yr |
| Warmup + placement testing | Any reputable warmup service, or peer-network warmup | $0–100/mo |
| Verification | Apollo verify + a secondary verifier for borderline | usage-based, minor |
| WhatsApp | WAHA self-hosted on existing VPS (official Cloud API as upgrade path) | ~$0 incremental / usage-based later |

Total incremental channel cost: **≈ USD 100–250/month** — rounding error next to the
SAR 48K/month ad budget, and it *owns* the highest-converting channel (direct
conversation).
