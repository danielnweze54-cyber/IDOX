import { demoGuardrailPolicy as policy, formatGnot } from "@/lib/demo-data";

export default function GuardrailsView() {
  const spendingPercentage = Math.min(
    100,
    (policy.dailySpent / policy.dailySpendLimit) * 100
  );

  return (
    <div className="guardrails-workspace">
      <div className="vault-demo-notice">
        <span className="status-dot" />
        DEMO DATA · Sample agent policy settings
      </div>

      <section className="panel guardrail-status-panel">
        <div>
          <p className="panel-label">AGENT OPERATING STATUS</p>
          <h2>{policy.paused ? "Agent paused" : "Agent operational"}</h2>
          <p>
            {policy.paused
              ? "Agent actions are currently disabled by policy."
              : "The agent is permitted to operate within the configured limits."}
          </p>
        </div>
        <span className={`guardrail-status ${policy.paused ? "paused" : "active"}`}>
          {policy.paused ? "PAUSED" : "ACTIVE"}
        </span>
      </section>

      <div className="guardrails-summary">
        <article className="stat-card">
          <div className="stat-top">
            <span>Maximum single payout</span>
            <span>◈</span>
          </div>
          <strong>{formatGnot(policy.maxSinglePayout)} <em>GNOT</em></strong>
          <small>Per transaction limit</small>
        </article>

        <article className="stat-card">
          <div className="stat-top">
            <span>Daily spending limit</span>
            <span>◎</span>
          </div>
          <strong>{formatGnot(policy.dailySpendLimit)} <em>GNOT</em></strong>
          <small>Maximum daily budget</small>
        </article>

        <article className="stat-card">
          <div className="stat-top">
            <span>Cooldown period</span>
            <span>◷</span>
          </div>
          <strong>{policy.cooldownBlocks} <em>blocks</em></strong>
          <small>Required between restricted actions</small>
        </article>
      </div>

      <section className="panel spending-panel">
        <div className="panel-heading">
          <div>
            <h2>Daily spending monitor</h2>
            <p>Sample spending against the configured daily limit.</p>
          </div>
          <span className="demo-count">{spendingPercentage.toFixed(0)}% USED</span>
        </div>

        <div className="spending-amounts">
          <div>
            <small>Spent today</small>
            <strong>{formatGnot(policy.dailySpent)} GNOT</strong>
          </div>
          <div>
            <small>Remaining budget</small>
            <strong>
              {formatGnot(Math.max(0, policy.dailySpendLimit - policy.dailySpent))} GNOT
            </strong>
          </div>
        </div>

        <div className="spending-track">
          <span style={{ width: `${spendingPercentage}%` }} />
        </div>

        <p className="spending-caption">
          {formatGnot(policy.dailySpent)} of {formatGnot(policy.dailySpendLimit)} GNOT used
        </p>
      </section>

      <section className="panel policy-panel">
        <div className="panel-heading">
          <div>
            <h2>Policy configuration</h2>
            <p>Rules enforced by the IDOX agent policy.</p>
          </div>
        </div>

        <div className="policy-row">
          <div>
            <strong>Credential matching</strong>
            <p>Builders must hold the required credential.</p>
          </div>
          <span className={`policy-value ${policy.requireBadgeMatch ? "enabled" : "disabled"}`}>
            {policy.requireBadgeMatch ? "REQUIRED" : "OPTIONAL"}
          </span>
        </div>

        <div className="policy-row">
          <div>
            <strong>Maximum payout</strong>
            <p>Upper limit for a single agent payment.</p>
          </div>
          <strong>{formatGnot(policy.maxSinglePayout)} GNOT</strong>
        </div>

        <div className="policy-row">
          <div>
            <strong>Cooldown</strong>
            <p>Minimum block interval between restricted actions.</p>
          </div>
          <strong>{policy.cooldownBlocks} blocks</strong>
        </div>
      </section>

      <section className="panel policy-addresses">
        <h2>Policy authorities</h2>
        <div>
          <small>Administrator</small>
          <strong>{policy.adminAddr}</strong>
        </div>
        <div>
          <small>Authorized agent</small>
          <strong>{policy.agentAddr}</strong>
        </div>
      </section>
    </div>
  );
}
