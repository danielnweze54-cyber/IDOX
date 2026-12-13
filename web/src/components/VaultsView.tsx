"use client";

import { useState } from "react";
import { demoVaults, formatGnot } from "@/lib/demo-data";

export default function VaultsView() {
  const [selectedId, setSelectedId] = useState(demoVaults[0].id);

  const selectedVault = demoVaults.find(
    (vault) => vault.id === selectedId
  );

  return (
    <div className="vaults-workspace">
      <div className="vault-demo-notice">
        <span className="status-dot" />
        DEMO DATA · Sample records for interface preview
      </div>

      <div className="vaults-summary">
        <article className="stat-card">
          <div className="stat-top"><span>Total vaults</span><span>▣</span></div>
          <strong>{demoVaults.length}</strong>
          <small>Sample vault records</small>
        </article>

        <article className="stat-card">
          <div className="stat-top"><span>Total escrowed</span><span>◈</span></div>
          <strong>115 <em>GNOT</em></strong>
          <small>Across demo vaults</small>
        </article>

        <article className="stat-card">
          <div className="stat-top"><span>Approved milestones</span><span>✓</span></div>
          <strong>1</strong>
          <small>Sample approvals</small>
        </article>
      </div>

      <section className="panel vault-list-panel">
        <div className="panel-heading">
          <div>
            <h2>Escrow vaults</h2>
            <p>Projects and funds secured through IDOX.</p>
          </div>
          <span className="demo-count">{demoVaults.length} DEMO RECORDS</span>
        </div>

        <div className="vault-list">
          {demoVaults.map((vault) => {
            const progress = Math.round(
              (vault.releasedAmount / vault.totalEscrowed) * 100
            );

            return (
              <button
                key={vault.id}
                className={`vault-card ${selectedId === vault.id ? "vault-selected" : ""}`}
                onClick={() => setSelectedId(vault.id)}
              >
                <div className="vault-card-top">
                  <div>
                    <strong>{vault.title}</strong>
                    <small>Vault #{vault.id} · {vault.contractor}</small>
                  </div>
                  <span className={`vault-status ${vault.status.toLowerCase()}`}>
                    {vault.status}
                  </span>
                </div>

                <div className="vault-amount-row">
                  <div>
                    <small>Total escrow</small>
                    <strong>{formatGnot(vault.totalEscrowed)} GNOT</strong>
                  </div>
                  <div>
                    <small>Released</small>
                    <strong>{formatGnot(vault.releasedAmount)} GNOT</strong>
                  </div>
                </div>

                <div className="vault-progress-track">
                  <span style={{ width: `${progress}%` }} />
                </div>

                <div className="vault-card-bottom">
                  <span>{progress}% released</span>
                  <span>{vault.approvedCount}/{vault.milestoneCount} milestones approved</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {selectedVault && (
        <section className="panel vault-detail-panel">
          <div className="panel-heading">
            <div>
              <p className="panel-label">SELECTED VAULT</p>
              <h2>{selectedVault.title}</h2>
              <p>Vault #{selectedVault.id}</p>
            </div>
            <span className={`vault-status ${selectedVault.status.toLowerCase()}`}>
              {selectedVault.status}
            </span>
          </div>

          <div className="vault-detail-grid">
            <div>
              <small>Sponsor</small>
              <strong>{selectedVault.sponsor}</strong>
            </div>
            <div>
              <small>Contractor</small>
              <strong>{selectedVault.contractor}</strong>
            </div>
            <div>
              <small>Total escrow</small>
              <strong>{formatGnot(selectedVault.totalEscrowed)} GNOT</strong>
            </div>
            <div>
              <small>Remaining escrow</small>
              <strong>
                {formatGnot(
                  selectedVault.totalEscrowed - selectedVault.releasedAmount
                )} GNOT
              </strong>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
