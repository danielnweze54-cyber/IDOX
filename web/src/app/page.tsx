"use client";

import { useState } from "react";
import VaultsView from "@/components/VaultsView";
import MilestonesView from "@/components/MilestonesView";
import CredentialsView from "@/components/CredentialsView";
import GuardrailsView from "@/components/GuardrailsView";
import DeFiPoolsView from "@/components/DeFiPoolsView";
import AuditLogView from "@/components/AuditLogView";
import RoomsView from "@/components/RoomsView";


const sections = [
  { name: "Overview", icon: "⌂" },
  { name: "Rooms", icon: "◉" },
  { name: "Vaults", icon: "▣" },
  { name: "Milestones", icon: "◷" },
  { name: "Credentials", icon: "◇" },
  { name: "Guardrails", icon: "⬡" },
  { name: "DeFi Pools", icon: "⇄" },
  { name: "Audit Log", icon: "≡" },
];

const roles = ["Sponsor", "Contractor", "Admin"];

export default function Home() {
  const [activeSection, setActiveSection] = useState("Overview");
  const [activeRole, setActiveRole] = useState("Sponsor");

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#">
          <span className="brand-mark">I</span>
          <span>
            <strong>IDOX</strong>
            <small>AGENT ECONOMY</small>
          </span>
        </a>

        <div className="network-status">
          <span className="status-dot" />
          Gno Onyx Testnet
        </div>

        <p className="nav-label">WORKSPACE</p>

        <nav className="navigation">
          {sections.map((section) => (
            <button
              key={section.name}
              className={`nav-item ${
                activeSection === section.name ? "active" : ""
              }`}
              onClick={() => setActiveSection(section.name)}
            >
              <span className="nav-icon">{section.icon}</span>
              {section.name}
              {section.name === "Audit Log" && (
                <span className="nav-count">3</span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <span className="help-icon">?</span>
            <strong>Need help?</strong>
            <p>Learn how IDOX protects the agent economy.</p>
            <button onClick={() => setActiveSection("Overview")}>
              Explore portal →
            </button>
          </div>
          <div className="sidebar-footer">
            <span className="status-dot" />
            <span>Powered by Gno</span>
            <span className="version">v1.0</span>
          </div>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="breadcrumb">
            <span>Workspace</span>
            <span className="breadcrumb-divider">/</span>
            <strong>{activeSection}</strong>
          </div>

          <div className="topbar-actions">
            <span className="network-pill">
              <span className="status-dot" />
              Onyx Testnet
            </span>
            <button
              className="connect-button"
              onClick={() =>
                alert("Adena wallet integration is coming in the next step.")
              }
            >
              <span>↗</span> Connect wallet
            </button>
          </div>
        </header>

        <div className="content">
          <div className="welcome-row">
            <div>
              <p className="eyebrow">GNOLAND · AGENT ECONOMY PORTAL</p>
              <h1>{activeSection === "Overview" ? "Good morning." : activeSection}</h1>
              <p className="page-description">
                {activeSection === "Overview"
                  ? "Your workspace for trusted projects, escrow and agent finance."
                  : `Manage and monitor your ${activeSection.toLowerCase()} on Gno.`}
              </p>
            </div>
            <div className="date-label">DECEMBER 2026</div>
          </div>

          <section className="role-panel">
            <div>
              <p className="panel-label">YOUR WORKSPACE ROLE</p>
              <p className="role-description">
                Choose a view to explore the portal.
              </p>
            </div>
            <div className="role-switcher">
              {roles.map((role) => (
                <button
                  key={role}
                  onClick={() => setActiveRole(role)}
                  className={activeRole === role ? "selected" : ""}
                >
                  {role}
                </button>
              ))}
            </div>
          </section>

          {activeSection === "Overview" ? (
            <>
              <div className="section-heading">
                <div>
                  <h2>Platform overview</h2>
                  <p>A snapshot of your IDOX workspace.</p>
                </div>
                <span className="live-label">
                  <span className="status-dot" /> LIVE WORKSPACE
                </span>
              </div>

              <div className="stats-grid">
                <article className="stat-card">
                  <div className="stat-top">
                    <span>Total vaults</span>
                    <span className="stat-icon">▣</span>
                  </div>
                  <strong>—</strong>
                  <small>Awaiting network data</small>
                </article>

                <article className="stat-card">
                  <div className="stat-top">
                    <span>Escrow balance</span>
                    <span className="stat-icon">◈</span>
                  </div>
                  <strong>— <em>GNOT</em></strong>
                  <small>On-chain balance</small>
                </article>

                <article className="stat-card">
                  <div className="stat-top">
                    <span>Credentials</span>
                    <span className="stat-icon">◇</span>
                  </div>
                  <strong>—</strong>
                  <small>Issued builder badges</small>
                </article>

                <article className="stat-card">
                  <div className="stat-top">
                    <span>Audit records</span>
                    <span className="stat-icon">≡</span>
                  </div>
                  <strong>—</strong>
                  <small>Recorded on Gno</small>
                </article>
              </div>

              <div className="dashboard-grid">
                <section className="panel activity-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Workspace activity</h2>
                      <p>Important updates across your portal.</p>
                    </div>
                    <button onClick={() => setActiveSection("Audit Log")}>
                      View audit log →
                    </button>
                  </div>

                  <div className="empty-state">
                    <span className="empty-icon">⌁</span>
                    <strong>Waiting for network data</strong>
                    <p>
                      Vaults, milestones and audit activity will appear here
                      when the Gno API is connected.
                    </p>
                  </div>
                </section>

                <section className="panel quick-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Quick access</h2>
                      <p>Go straight to a workspace.</p>
                    </div>
                  </div>

                  {["Vaults", "Credentials", "Guardrails", "DeFi Pools"].map(
                    (name) => (
                      <button
                        className="quick-link"
                        key={name}
                        onClick={() => setActiveSection(name)}
                      >
                        <span>{name}</span>
                        <span>→</span>
                      </button>
                    )
                  )}
                </section>
              </div>
            </>
          ) : activeSection === "Rooms" ? (
            <RoomsView />
          ) : activeSection === "Vaults" ? (
            <VaultsView />
          ) : activeSection === "Milestones" ? (
            <MilestonesView />
          ) : activeSection === "Credentials" ? (
            <CredentialsView />
          ) : activeSection === "Guardrails" ? (
            <GuardrailsView />
          ) : activeSection === "DeFi Pools" ? (
            <DeFiPoolsView />
          ) : activeSection === "Audit Log" ? (
            <AuditLogView />
          ) : (
            <section className="panel section-placeholder">
              <span className="empty-icon">◇</span>
              <h2>{activeSection}</h2>
              <p>
                This workspace is being built. Its data and actions will be
                connected to the IDOX Gno API.
              </p>
              <button
                className="back-button"
                onClick={() => setActiveSection("Overview")}
              >
                ← Back to overview
              </button>
            </section>
          )}

          <footer className="page-footer">
            <span>IDOX · Trust infrastructure for the agent economy</span>
            <span>Built on Gno</span>
          </footer>
        </div>
      </section>
    </main>
  );
}
