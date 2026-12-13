"use client";

import { demoBuilder, demoCredentials, formatGnot } from "@/lib/demo-data";

export default function CredentialsView() {
  const verifiedCount = demoCredentials.filter(
    (credential) => credential.status === "VERIFIED"
  ).length;

  return (
    <div className="credentials-workspace">
      <div className="vault-demo-notice">
        <span className="status-dot" />
        DEMO DATA · Sample builder credentials
      </div>

      <section className="panel builder-profile">
        <div className="builder-avatar">B</div>

        <div className="builder-identity">
          <p className="panel-label">BUILDER PROFILE</p>
          <h2>{demoBuilder.handle}</h2>
          <p>{demoBuilder.address}</p>
          <span className="builder-network">Gno Onyx Testnet · Demo profile</span>
        </div>

        <div className="reputation-score">
          <strong>{demoBuilder.reputationScore}</strong>
          <span>REPUTATION</span>
          <div className="reputation-track">
            <span style={{ width: `${demoBuilder.reputationScore}%` }} />
          </div>
        </div>
      </section>

      <div className="credentials-summary">
        <article className="stat-card">
          <div className="stat-top">
            <span>Completed tasks</span>
            <span>✓</span>
          </div>
          <strong>{demoBuilder.completedTasks}</strong>
          <small>Sample completed tasks</small>
        </article>

        <article className="stat-card">
          <div className="stat-top">
            <span>Total earned</span>
            <span>◈</span>
          </div>
          <strong>{formatGnot(demoBuilder.totalEarned)} <em>GNOT</em></strong>
          <small>Sample earnings</small>
        </article>

        <article className="stat-card">
          <div className="stat-top">
            <span>Verified credentials</span>
            <span>◇</span>
          </div>
          <strong>{verifiedCount}</strong>
          <small>Sample verified badges</small>
        </article>
      </div>

      <section className="panel credentials-panel">
        <div className="panel-heading">
          <div>
            <h2>Builder credentials</h2>
            <p>Credentials associated with this builder profile.</p>
          </div>
          <span className="demo-count">{demoCredentials.length} RECORDS</span>
        </div>

        <div className="credential-list">
          {demoCredentials.map((credential) => (
            <article className="credential-card" key={credential.id}>
              <div className="credential-icon">◇</div>

              <div className="credential-info">
                <h3>{credential.name}</h3>
                <p>Issued by {credential.issuer}</p>
                {credential.issuedBlock > 0 && (
                  <small>Block #{credential.issuedBlock}</small>
                )}
              </div>

              <span className={`credential-status ${credential.status.toLowerCase()}`}>
                {credential.status}
              </span>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
