# Apollo.io Integration Spec

Apollo is the **intelligence layer**: a B2B database (claimed 270M+ contacts / 70M+
companies — verify current figures in `05-data-pack.md`), an enrichment API, and a
sequencing tool. We use it as a *data faucet and signal source*. The CRM remains the
system of record; sending happens through **our** warmed mailboxes so we own
deliverability and history.

## What we use Apollo for

| Capability | Use in the engine | Notes |
|---|---|---|
| People Search | Build ICP lists: Saudi engineers 28–45, senior/lead titles, at the Top-50 anchor employers + adjacent firms | Saved searches per region (Central 23, Eastern 12, NW 5, South 6, Western 3 anchors) |
| Company Search + Technographics | Expand beyond the Top-50: PIF portfolio, giga-project contractors, engineering consultancies | Feed new companies into CRM `Company` entity |
| Contact & Company Enrichment API | Enrich every inbound lead (form/WhatsApp) with title, company, LinkedIn, seniority | Called from n8n `speed-to-lead` workflow |
| Buying-intent / job-change signals | Trigger plays: lead changed job → congratulation touch; employer posts EM roles → B2B sponsorship pitch | Poll via API where plan allows |
| Email verification | Verify before send; protect bounce rate < 2% | Hard gate in outbound workflow |
| Sequences (optional) | Fallback/simple drips only | Primary sending stays in n8n + our mailboxes for control + PDPL audit |

## ICP search definitions (initial set)

1. **B2C-1 Stuck Senior Engineer** — titles: Senior/Lead/Principal Engineer; 6–15 yrs;
   KSA; industries: construction, energy, utilities, manufacturing, transport.
2. **B2C-2 Rising PM** — titles: Project Engineer/Project Manager; PMP keywords; KSA.
3. **B2B-1 HR/L&D decision-makers** — titles: CHRO, HR Director, L&D Manager, Talent
   Development; at Top-50 anchors.
4. **B2B-2 Engineering executives** — titles: VP Engineering, Technical Director,
   Chief Engineer; at Top-50 anchors (sponsor champions).
5. **B2B-3 Giga-project delivery orgs** — companies: NEOM, Red Sea Global, Qiddiya,
   Diriyah, ROSHN + their tier-1 contractors; titles as in B2B-1/2.

Store each as a **saved search** in Apollo; the Prospector agent pulls deltas nightly.

## Data flow

```
Apollo saved search ──(nightly, n8n cron)──► Prospector agent
  → dedupe vs CRM (email, LinkedIn URL)
  → enrich + verify email
  → fit-score (0–100) vs battle-card ICP
  → write to CRM: Lead (B2C) or Company+Contact (B2B), source="apollo",
    consent_status="legitimate_interest_b2b" | "pending"
  → queue high-fit (≥70) into SDR agent's draft queue
```

## API integration points (n8n HTTP nodes)

| Endpoint | Purpose | Workflow |
|---|---|---|
| `POST /v1/mixed_people/search` | Pull saved-search results (paginated) | `n8n-apollo-prospect-sync` |
| `POST /v1/people/match` | Enrich one person (email → full profile) | `n8n-speed-to-lead` |
| `POST /v1/organizations/enrich` | Company firmographics | `n8n-apollo-prospect-sync` |
| `POST /v1/emailer_campaigns/...` | (Optional) manage sequences | not used in v1 |

- Auth: `X-Api-Key` header from n8n credentials store. Never hardcode.
- Rate limits vary by plan — centralize all Apollo calls in one n8n workflow with a
  queue + backoff so we never parallel-hammer the API.
- Log every pull as an Activity row (`type=apollo_sync`) for audit.

## Plan & cost assumptions (verify at purchase)

- 2–3 seats, annual billing. Budget envelope **USD 100–350/month** depending on tier
  and export credit needs. Choose the plan by **export credits + API access**, not seats.
- Export credits are the real constraint: ~2,000–4,000 net-new enriched contacts/month
  is more than enough for KSA engineering ICPs at our send capacity (~150/day).

## PDPL notes (details in `08-compliance-pdpl.md`)

- B2B outreach to work contacts under legitimate-interest basis, with clear identity,
  purpose, and one-step opt-out in every message; suppression list honored engine-wide.
- Apollo data stays in CRM fields we control; no sync of KSA-resident personal data
  back into Apollo beyond suppression/dedupe needs.
- Record provenance (`source=apollo`, pull date, search ID) on every record.
