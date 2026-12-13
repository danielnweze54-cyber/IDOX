import { demoDeFiPools, formatGnot } from "@/lib/demo-data";

const categoryLabels: Record<string, string> = {
  AI_TREASURY: "AI Treasury",
  DAO_BOUNTY: "DAO Bounty",
  DEFI_CREDIT: "DeFi Credit",
};

export default function DeFiPoolsView() {
  const totalPools = demoDeFiPools.length;
  const totalFunded = demoDeFiPools.reduce(
    (sum, pool) => sum + pool.fundedUgnot,
    0
  );
  const repaidPools = demoDeFiPools.filter((pool) => pool.repaid).length;

  return (
    <div className="defi-workspace">
      <div className="vault-demo-notice">
        <span className="status-dot" />
        DEMO DATA · Sample DeFi pool records
      </div>

      <div className="defi-summary">
        <article className="stat-card">
          <div className="stat-top">
            <span>Total pools</span>
            <span>⇄</span>
          </div>
          <strong>{totalPools}</strong>
          <small>Sample pool records</small>
        </article>

        <article className="stat-card">
          <div className="stat-top">
            <span>Total funded</span>
            <span>◈</span>
          </div>
          <strong>{formatGnot(totalFunded)} <em>GNOT</em></strong>
          <small>Across sample pools</small>
        </article>

        <article className="stat-card">
          <div className="stat-top">
            <span>Repaid pools</span>
            <span>✓</span>
          </div>
          <strong>{repaidPools}</strong>
          <small>Sample completed repayments</small>
        </article>
      </div>

      <section className="panel defi-pools-panel">
        <div className="panel-heading">
          <div>
            <h2>DeFi lending pools</h2>
            <p>Explore funding targets, yields and repayment progress.</p>
          </div>
          <span className="demo-count">{totalPools} RECORDS</span>
        </div>

        <div className="defi-pool-list">
          {demoDeFiPools.map((pool) => {
            const fundingPercentage = Math.min(
              100,
              (pool.fundedUgnot / pool.targetUgnot) * 100
            );

            const expectedRepayment =
              pool.fundedUgnot +
              (pool.fundedUgnot * pool.yieldBps) / 10000;

            return (
              <article className="defi-pool-card" key={pool.id}>
                <div className="defi-pool-top">
                  <div>
                    <span className="defi-category">
                      {categoryLabels[pool.category] ?? pool.category}
                    </span>
                    <h3>{pool.title}</h3>
                    <p>Pool #{pool.id} · {pool.borrower}</p>
                  </div>

                  <span className={`defi-status ${pool.repaid ? "repaid" : "active"}`}>
                    {pool.repaid ? "REPAID" : "ACTIVE"}
                  </span>
                </div>

                <div className="defi-pool-stats">
                  <div>
                    <small>Funding target</small>
                    <strong>{formatGnot(pool.targetUgnot)} GNOT</strong>
                  </div>
                  <div>
                    <small>Funded</small>
                    <strong>{formatGnot(pool.fundedUgnot)} GNOT</strong>
                  </div>
                  <div>
                    <small>Expected yield</small>
                    <strong>{(pool.yieldBps / 100).toFixed(2)}%</strong>
                  </div>
                  <div>
                    <small>Expected repayment</small>
                    <strong>{formatGnot(expectedRepayment)} GNOT</strong>
                  </div>
                </div>

                <div className="defi-progress-track">
                  <span style={{ width: `${fundingPercentage}%` }} />
                </div>

                <div className="defi-progress-caption">
                  <span>{fundingPercentage.toFixed(0)}% funded</span>
                  <span>
                    {formatGnot(pool.targetUgnot - pool.fundedUgnot)} GNOT remaining
                  </span>
                </div>

                {pool.repaid && (
                  <div className="defi-repayment-note">
                    Repaid: {formatGnot(pool.repaidUgnot)} GNOT
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
