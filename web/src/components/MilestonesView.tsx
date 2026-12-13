"use client";

import { useState } from "react";
import { demoMilestones, demoVaults, formatGnot } from "@/lib/demo-data";

const filters = ["All", "Pending", "Submitted", "Approved"];

export default function MilestonesView() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredMilestones = demoMilestones.filter((milestone) => {
    if (activeFilter === "All") return true;
    return milestone.status.toLowerCase() === activeFilter.toLowerCase();
  });

  const approvedCount = demoMilestones.filter(
    (milestone) => milestone.status === "APPROVED"
  ).length;

  const pendingCount = demoMilestones.filter(
    (milestone) => milestone.status === "PENDING"
  ).length;

  return (
    <div className="milestones-workspace">
      <div className="vault-demo-notice">
        <span className="status-dot" />
        DEMO DATA · Sample milestone records
      </div>

      <div className="milestones-summary">
        <article className="stat-card">
          <div className="stat-top">
            <span>Total milestones</span>
            <span>◷</span>
          </div>
          <strong>{demoMilestones.length}</strong>
          <small>Across demo vaults</small>
        </article>

        <article className="stat-card">
          <div className="stat-top">
            <span>Approved</span>
            <span>✓</span>
          </div>
          <strong>{approvedCount}</strong>
          <small>Completed approvals</small>
        </article>

        <article className="stat-card">
          <div className="stat-top">
            <span>Pending</span>
            <span>◷</span>
          </div>
          <strong>{pendingCount}</strong>
          <small>Awaiting submission or review</small>
        </article>
      </div>

      <section className="panel milestones-panel">
        <div className="panel-heading">
          <div>
            <h2>Project milestones</h2>
            <p>Track deliverables, credentials and escrow allocations.</p>
          </div>
          <span className="demo-count">{demoMilestones.length} RECORDS</span>
        </div>

        <div className="milestone-filters">
          {filters.map((filter) => (
            <button
              key={filter}
              className={activeFilter === filter ? "selected" : ""}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="milestone-list">
          {filteredMilestones.length === 0 ? (
            <div className="milestone-empty">
              <span>◷</span>
              <strong>No {activeFilter.toLowerCase()} milestones</strong>
              <p>There are no sample milestones in this category yet.</p>
            </div>
          ) : (
            filteredMilestones.map((milestone, index) => {
              const vault = demoVaults.find(
                (item) => item.id === milestone.vaultId
              );

              return (
                <article className="milestone-card" key={`${milestone.vaultId}-${milestone.id}`}>
                  <div className="milestone-card-top">
                    <div className="milestone-number">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <div className="milestone-main">
                      <h3>{milestone.title}</h3>
                      <p>{vault?.title ?? `Vault #${milestone.vaultId}`}</p>
                    </div>

                    <span className={`milestone-status ${milestone.status.toLowerCase()}`}>
                      {milestone.status}
                    </span>
                  </div>

                  <div className="milestone-meta">
                    <div>
                      <small>Allocation</small>
                      <strong>{formatGnot(milestone.allocation)} GNOT</strong>
                    </div>

                    <div>
                      <small>Required credential</small>
                      <strong>{milestone.requiredBadge.replaceAll("_", " ")}</strong>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}
