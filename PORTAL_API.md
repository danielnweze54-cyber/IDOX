# Idox Frontend Portal & Adena Wallet Integration Spec

Deterministic read endpoints (`:json/...`) and Adena wallet `MsgCall` schemas for the Idox realm.

## 1. Network Endpoints

| Environment | Chain ID | RPC Endpoint | Realm Package Path |
| :--- | :--- | :--- | :--- |
| **Onyx Testnet** | `onyx-1` | `https://rpc.onyx.testnets.gno.land:443` | `gno.land/r/g1stjpk272rj9nfsca8q7yzeesp7nfv0ysz08mne/idox` |
| **Mainnet** | `gnoland-1` | `https://rpc.gno.land:443` | `gno.land/r/g1stjpk272rj9nfsca8q7yzeesp7nfv0ysz08mne/idox` |

## 2. Read-Only JSON Endpoints (`abci_query` -> `vm/qrender`)

Query `vm/qrender` with base64-encoded `<REALM_PKG_PATH>:<ROUTE>`:

~~~ts
export async function queryIdoxJSON<T>(rpcUrl: string, pkgPath: string, route: string): Promise<T> {
  const res = await fetch(rpcUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      jsonrpc: "2.0", id: 1, method: "abci_query",
      params: { path: "vm/qrender", data: btoa(`${pkgPath}:${route}`) },
    }),
  });
  const json = await res.json();
  const raw = json?.result?.response?.ResponseBase?.Data;
  if (!raw) throw new Error("Empty ABCI response");
  return JSON.parse(atob(raw)) as T;
}
~~~

### Available JSON Routes (amounts in `ugnot`, `1 GNOT = 1,000,000 ugnot`)

| Route | Example `data` | Key Fields Returned |
| :--- | :--- | :--- |
| `json/policy` | `<pkg>:json/policy` | `adminAddr`, `agentAddr`, `maxSinglePayout`, `dailySpendLimit`, `dailySpent`, `cooldownBlocks`, `requireBadgeMatch`, `paused` |
| `json/vaults` | `<pkg>:json/vaults` | `vaults[]`: `id`, `title`, `sponsor`, `contractor`, `totalEscrowed`, `releasedAmount`, `milestoneCount`, `approvedCount` |
| `json/vault/{id}` | `<pkg>:json/vault/1` | Vault fields + `milestones[]`: `id`, `title`, `requiredBadge`, `hasRequiredBadge`, `allocation`, `status`, `proofHash`, `auditNote` |
| `json/builder/{addr}` | `<pkg>:json/builder/g1...` | `address`, `handle`, `completedTasks`, `totalEarned`, `reputationScore`, `badges[]` |
| `json/audits` | `<pkg>:json/audits` | `audits[]`: `blockHeight`, `projectID`, `milestoneID`, `action`, `reason` |

## 3. Write Transactions (Adena `window.adena.DoContract` / `/vm.m_call`)

### A. Sponsor Portal: `CreateVaultCSV`
- **send:** Exact sum of `allocationsCSV` in `ugnot` (e.g. `"70000000ugnot"`)
- **args:** `[title, contractorAddr, titlesCSV, badgesCSV, allocationsCSV]`

~~~ts
await window.adena.DoContract({
  messages: [{
    type: "/vm.m_call",
    value: {
      caller: sponsorAddr, send: "70000000ugnot", pkg_path: REALM_PKG_PATH, func: "CreateVaultCSV",
      args: ["Alachua Rehab", contractorAddr, "Framing|Electrical", "gc_license|electrical_master", "30000000|40000000"],
    },
  }],
  gasFee: 1000000, gasWanted: 10000000, memo: "Create Idox vault",
});
~~~

### B. Contractor Portal: `SubmitProof`
- **Caller:** Assigned `v.Contractor` (`send: ""`)
- **args:** `[projectID, milestoneID, proofHash]` (e.g. `["1", "0", "ipfs://Qm..."]`)

### C. Admin Portal: `IssueBadge`
- **Caller:** `adminAddr` only (`send: ""`)
- **args:** `[builderAddr, handle, badgeID, badgeName]`

### D. Admin Portal: `SetGuardrailPolicy`
- **Caller:** `adminAddr` only (`send: ""`)
- **args:** `[agentAddr, maxSingleUgnot, dailyLimitUgnot, cooldownBlocks, requireBadgeBool, pausedBool]`

---

## 4. DeFi-Lite Pooled Credit & Yield Endpoints

### Read-Only Route (`abci_query` -> `vm/qrender`)
- **Route:** `json/defi` (human Markdown view: `:defi`)
- **Schema:** `{"pools":[{"id":1,"title":"...","category":"DAO_BOUNTY","borrower":"g1...","targetUgnot":5000000,"fundedUgnot":3000000,"yieldBps":800,"repaidUgnot":0,"repaid":false}]}`

### Write Transactions (`window.adena.DoContract` / `/vm.m_call`)
- **`CreateDeFiPool`** (`send: ""`): `args: [title, category, targetUgnot, yieldBps]`
  - Example: `["DAO Audit Sprint Credit", "DAO_BOUNTY", "5000000", "800"]` (`yieldBps`: 0–5000, e.g. `800` = 8%)
- **`FundDeFiPool`** (`send: "<amount>ugnot"`): `args: [poolID, amountUgnot]`
  - Must attach `send` matching `amountUgnot` (e.g. `send: "1000000ugnot"`, `args: ["1", "1000000"]`)
- **`RepayDeFiPool`** (`send: "<due>ugnot"`): `args: [poolID, amountUgnot]`
  - `due = fundedUgnot + (fundedUgnot * yieldBps) / 10000`
- **`ClaimDeFiYield`** (`send: ""`): `args: [poolID]`
  - Callable once `repaid === true`; sends exact pro-rata principal + yield to the LP wallet.
