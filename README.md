# Idox

**AI-Guarded Multi-Vertical Credit, DeFi-Lite Pooled Lending & Verifiable Credential Protocol on Gno.land**

**ELi5:** On the internet, people usually hide behind fake names—but in the real world, nobody lends you money or hires you for a big job unless you prove who you are. With Idox ("I dox"), you voluntarily verify your real licenses and track record on-chain, and a rule-locked smart vault pays you out step-by-step as an AI checks your work—without giving the AI or any middleman power to break the rules.

---

## Why It's Called "Idox"

In real-world commerce and credit, anonymity breaks trust—you have to put your identity, licenses, and track record on the line to get paid. **Idox** turns voluntary, verifiable on-chain credentials into the key that unlocks automated, AI-audited milestone payouts, while keeping sensitive personal documents gated off-chain rather than dumped in plaintext on a public ledger.

---

## The Problem

Managing staged project draws—whether a DAO security bounty, AI agent treasury, construction rehab, equipment fleet, or trade PO—requires verifying two things: **Proof of Work** and **Proof of Qualification**. Giving an autonomous AI agent an unrestricted wallet risks hallucinations, prompt injection, or treasury drains. Idox replaces discretionary gatekeeping with deterministic on-chain guardrails, verifiable credentials, and transparent credit rules.

---
## Deployments

- **Onyx Testnet (`onyx-1`):** `gno.land/r/g1stjpk272rj9nfsca8q7yzeesp7nfv0ysz08mne/idox` ([Explorer](https://onyx.testnets.gno.land/r/g1stjpk272rj9nfsca8q7yzeesp7nfv0ysz08mne/idox)) · Token realms `idox_token_v2` & `cov_token_v3` live
- **Mainnet (`gnoland-1`):** Staged and ready for launch with `deploy_mainnet.sh` & `seed_mainnet.sh`

## Architecture

```text
+-----------------------------------------------------------------------------+
|                    Gno.land Realms (Gno 0.9 / gnowork)                      |
|  [idox + defi_lite.gno]    [idox_creds / idox_pools]   [Render() & APIs]    |
|  - ProjectVault & draws    - Soulbound GRC721 creds    - /, :defi, :audits  |
|  - DeFi-Lite multi-LP      - Senior/Junior tranches    - :json/* endpoints  |
|  - GuardrailPolicy         - Change orders & PCV       - :agent/pending     |
+--------------------------------------+--------------------------------------+
                                       ^
          abci_query (:agent/pending,  |  gnokey / Adena /vm.m_call
          :json/*)                     |  (AIAuditAndRelease, DeFi pools)
                                       v
+-----------------------------------------------------------------------------+
|                        Off-Chain Go & Web Stack                             |
|  [idox-agent]  Hardened multimodal LLM auditor (5MB cap, idempotency, 30s)  |
|  [idox-mcp]    Zero-key stdio MCP server (read-only + unsigned tx builder)  |
|  [x402/]       Zero-key native GNOT HTTP 402 gateway (gnolang/x402, onyx-1) |
|  [PORTAL_API]  Next.js + Adena Wallet integration spec (:json/* + MsgCall)  |
+-----------------------------------------------------------------------------+
```

---
## What's Built & Tested

- **Core Escrow + Deterministic Guardrails (`realm/`):** Multi-tranche `ProjectVault` escrows with `MaxSinglePayout`, rolling 24h `DailySpendLimit`, `CooldownBlocks`, `RequireBadgeMatch`, Gno 0.9 `Banker` isolation, and a `Paused` kill-switch.
- **DeFi-Lite Pooled Credit & Bounties (`realm/defi_lite.gno`):** Permissionless multi-LP credit and bounty pools (`CreateDeFiPool`, `FundDeFiPool`, `RepayDeFiPool`, `ClaimDeFiYield`) supporting categories (`DAO_BOUNTY`, `AI_TREASURY`, `DEFI_CREDIT`), exact pro-rata yield claims, double-claim protection, and live `:defi` / `:json/defi` routes (`8/8` realm tests passing).
- **Frontend JSON API (`realm/json_routes.gno` & `PORTAL_API.md`):** Deterministic `:json/policy`, `:json/vaults`, `:json/vault/{id}`, `:json/builder/{addr}`, `:json/audits`, and `:json/defi` routes plus Adena Wallet `/vm.m_call` schemas for Next.js portals.
- **Hardened Go AI Auditor (`agent/`):** Polls `:agent/pending`, mirrors guardrails locally, enforces a 5 MB IPFS cap, applies `(vaultID, milestoneID, proofHash)` idempotency with exponential backoff, sanitizes audit notes, and enforces 30s `gnokey` timeouts (`4/4` Go tests passing).
- **Zero-Trust MCP Server (`mcp/`):** Key-less Go `stdio` JSON-RPC 2.0 server (`idox-mcp`) exposing read-only realm queries and unsigned `SubmitProof` transaction staging for Gnosh.ai, Claude, or Cursor.
- **Native GNOT `x402` Gateway (`x402/`):** Zero-key HTTP 402 v2 dossier gateway built on `gnolang/x402` (`exact` scheme, `100000ugnot` on `gno:onyx-1` via `https://facilitator.onyx.testnets.gno.land`) for selective off-chain PII disclosure—keeping settlement single-chain on Gno.land.

---
## Dual-Token Architecture (`$COV` & `$IDOX`)

- **`$COV` (7,000,000 Hard Cap, `BTC / 3`):** Governance & underwriting asset minted via an asymptotic decaying issuance curve (`QuoteBurnCov`) on verified AtomOne `$ATONE -> $PHOTON` burns, streaming `2/3` pro-rata to `$IDOX` holders and `1/3` to the burn initiator.
- **`$IDOX` (100,000,000 Fixed Cap, Deflationary via `Burn`):** Multi-vertical credit fuel—operators bond `$IDOX` (`ApplyIdoxOperatorBond`) to lower cash retainage from **10% -> 2%**, and borrowers burn `$IDOX` (`ApplyIdoxFeeRebate`) for fee discounts. Allocation: `25%` Operator Rewards · `20%` GnoSwap LP · `20%` GovDAO Treasury · `15%` Team Vesting/Milestones · `10%` Community Airdrop · `10%` Growth & Security Reserve.

## Security Model & Candid Trade-Offs

- **Enforced Deterministically Today:** On-chain spend caps, rolling 24h limits, cooldowns, credential gates, banker isolation (`IsUserCall()`), emergency pause, fail-closed multimodal auditing, and zero-key `mcp/` & `x402/` gateways.
- **Honest Risks & Open Questions:**
  1. **Cold-Start & Doxxing Friction:** Real-world operators may hesitate to link credentials on-chain, and RWA lenders still require off-chain legal liens and recourse alongside on-chain badges.
  2. **Off-Chain Reality Trust:** Multimodal LLMs and oracles still inspect off-chain media/IPFS data; staged photos and subjective workmanship disputes require strong inspection tiers and dispute timelocks.
  3. **Liquidity & Compliance:** Real yield depends on genuine origination volume and low defaults, and commingled RWA debt carries jurisdictional compliance constraints beyond code.

---
## Repository Layout & Roadmap

### Monorepo (`ehartman85/IDOX`)
- **`realm/`** — Core `idox` escrow, deterministic guardrails, DeFi-Lite pools (`defi_lite.gno`), and `:json/*` API
- **`agent/`** — Hardened Go multimodal AI auditor daemon (`idox-agent`)
- **`mcp/`** — Zero-trust Go stdio MCP server (`idox-mcp`)
- **`x402/`** — Zero-key native GNOT HTTP 402 v2 dossier gateway (`gnolang/x402` on `gno:onyx-1`)
- **`PORTAL_API.md`** — Next.js + Adena Wallet integration specification
- **`creds/`**, **`pools/`**, **`appraisal/`**, **`tokens/`** — v2 Soulbound GRC721 credentials, tranched credit facilities, asset histories, and `100M IDOX` / `7M COV` realms

### Product-Tier Roadmap
- **v1 + DeFi-Lite *(Shipped on Onyx, Staged for Mainnet)*:** Milestone escrows, DeFi-Lite pooled credit/bounties, `:json/*` API, hardened `idox-agent`, `idox-mcp`, and native GNOT `x402` gateway.
- **v2 *(Active Build)*:** Multi-domain Soulbound `idox_creds`, Senior/Junior tranched `idox_pools` with 10%–15% contingency sleeves & change orders, `idox_appraisal`, `RejectMilestone`, 24h dispute timelock, and Next.js + Adena portals.
- **v3 *(Ecosystem & Grants)*:** Reusable pure guardrail package (`p/.../idoxguard`), GovDAO hooks, AtomOne burn-oracle tooling, and full `$IDOX` / `$COV` flywheel.

---
## Quick Start

```bash
# 1. Run local Gno chain & web UI ([http://127.0.0.1:8888/r/edwin/idox](http://127.0.0.1:8888/r/edwin/idox) & :defi)
cd ~/projects/idox && gnodev

# 2. Run realm (8/8) and Go auditor (4/4) test suites
(cd ~/projects/idox && gno test -v .)
(cd ~/projects/idox-agent && go test -v ./...)

# 3. Smoke-test zero-key idox-mcp & native GNOT x402 gateway (Onyx)
(cd ~/projects/idox-mcp && go build -o idox-mcp .)
(cd ~/projects/idox-x402-gateway && go build -o idox-x402-gateway . && ./idox-x402-gateway)
```

## Build Note

Portions of the code, test scaffolding, and documentation were drafted and iterated with AI assistance and reviewed, tested, and verified by the author.
