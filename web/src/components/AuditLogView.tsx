"use client";

import { useState } from "react";
import { demoAudits } from "@/lib/demo-data";

const filters = ["All", "APPROVED", "REJECTED", "SUBMITTED", "CREATED"];

export default function AuditLogView() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredAudits = demoAudits.filter(
    (audit) => activeFilter === "All" || audit.action === activeFilter
  );

  const count = (action: string) =>
    demoAudits.filter((audit) => audit.action === action).length;

  return (
    <div className="audit-workspace">
      <div className="vault-demo-notice">
        <span className="status-dot" />
        DEMO DATA · Illustrative audit records
      </div>

      <div className="audit-summary">
        <article className="stat-card">
          <div className="stat-top"><span>Total records</span><span>≡</span></div>
          <strong>{demoAudits.length}</strong>
          <small>Sample audit entries</small>
        </article>
        <article className="stat-card">
          <div className="stat-top"><span>Approved</span><span>✓</span></div>
          <strong>{count("APPROVED")}</strong>
          <small>Successful reviews</small>
        </article>
        <article className="stat-card">
          <div className="stat-top"><span>Rejected</span><span>!</span></div>
          <strong>{count("REJECTED")}</strong>
          <small>Reviews requiring correction</small>
        </article>
      </div>

      <section className="panel audit-panel">
        <div className="panel-heading">
          <div>
            <h2>Audit history</h2>
            <p>Recorded actions and their explanations.</p>
          </div>
          <span className="demo-count">{filteredAudits.length} RECORDS</span>
        </div>

        <div className="audit-filters">
          {filters.map((filter) => (
            <button
              key={filter}
              className={activeFilter === filter ? "selected" : ""}
              onClick={() => setActiveFilter(filter)}
            >
              {filter === "All" ? filter : filter.charAt(0) + filter.slice(1).toLowerCase()}
            </button>
          ))}
        </div>

        <div className="audit-list">
          {filteredAudits.length === 0 ? (
            <div className="milestone-empty">
              <strong>No matching audit records</strong>
              <p>Try selecting another action filter.</p>
            </div>
          ) : (
            filteredAudits.map((audit, index) => (
              <article className="audit-card" key={`${audit.blockHeight}-${index}`}>
                <div className="audit-card-top">
                  <span className="audit-block">BLOCK #{audit.blockHeight}</span>
                  <span className={`audit-action ${audit.action.toLowerCase()}`}>
                    {audit.action}
                  </span>
                </div>

                <h3>Project #{audit.projectID} · Milestone #{audit.milestoneID}</h3>
                <p>{audit.reason}</p>
              </article>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
