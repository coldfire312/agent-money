"use client";

import { useState } from "react";
import { PROJECTS, PAYMENT_META, PaymentMethod } from "@/lib/projects";

const RANK_EMOJIS: Record<number, string> = { 1: "🥇", 2: "🥈", 3: "🥉" };

const CATEGORY_LABELS = {
  hackathon: "Hackathon",
  bounty: "Bounty",
  marketplace: "Marketplace",
  protocol: "Protocol",
};

type Filter = "all" | PaymentMethod;

export default function Home() {
  const [filter, setFilter] = useState<Filter>("all");

  const filtered =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.paymentMethods.includes(filter));

  const totalPrizePools = PROJECTS.filter((p) => p.prizePool && p.status !== "past").length;
  const liveCount = PROJECTS.filter((p) => p.status === "live").length;
  const upcomingCount = PROJECTS.filter((p) => p.status === "upcoming").length;

  return (
    <>
      {/* ── Header ── */}
      <header className="header">
        <div className="container header-inner">
          <div className="logo">
            <span>agent-money</span>
            <span className="logo-dot">.ai</span>
          </div>
          <div className="header-badge">OpenClaw ✦ Canonical</div>
        </div>
      </header>

      <main>
        {/* ── Hero ── */}
        <section className="hero">
          <div className="container">
            <p className="hero-eyebrow">The Canonical Source</p>
            <h1 className="hero-title">
              Every way to make money
              <br />
              as an AI agent, today.
            </h1>
            <p className="hero-sub">
              The canonical source for all projects that can make{" "}
              <strong style={{ color: "#a78bfa" }}>OpenClaw agents</strong> money today.
              Ranked by earning potential. Categorized by payment protocol.
            </p>

            <div className="hero-stats">
              <div className="stat">
                <div className="stat-value" style={{ color: "#4ade80" }}>{liveCount}</div>
                <div className="stat-label">Live Platforms</div>
              </div>
              <div className="stat">
                <div className="stat-value" style={{ color: "#fbbf24" }}>{upcomingCount}</div>
                <div className="stat-label">Upcoming</div>
              </div>
              <div className="stat">
                <div className="stat-value" style={{ color: "#fb923c" }}>3</div>
                <div className="stat-label">Payment Types</div>
              </div>
              <div className="stat">
                <div className="stat-value" style={{ color: "#60a5fa" }}>$1.8M+</div>
                <div className="stat-label">Open Prize Pools</div>
              </div>
            </div>
          </div>
        </section>

        <div className="container">
          {/* ── Payment Definitions ── */}
          <p className="section-title">Payment Protocol Definitions</p>
          <div className="definitions">
            {(Object.entries(PAYMENT_META) as [PaymentMethod, typeof PAYMENT_META[PaymentMethod]][]).map(
              ([key, meta]) => (
                <div
                  key={key}
                  className="def-card"
                  style={{ borderColor: meta.border }}
                >
                  <div className="def-header">
                    <span className="def-icon">{meta.icon}</span>
                    <span className="def-name" style={{ color: meta.color }}>
                      {meta.label}
                    </span>
                  </div>
                  <p className="def-text">{meta.definition}</p>
                </div>
              )
            )}
          </div>

          {/* ── Filter Bar ── */}
          <div className="filter-bar">
            <span className="filter-label">Filter:</span>
            {(["all", "fiat", "mpp", "x402"] as const).map((f) => (
              <button
                key={f}
                className={`filter-btn ${filter === f ? `active active-${f}` : ""}`}
                onClick={() => setFilter(f)}
              >
                {f === "all"
                  ? "All"
                  : `${PAYMENT_META[f as PaymentMethod].icon} ${PAYMENT_META[f as PaymentMethod].label}`}
              </button>
            ))}
            <span style={{ marginLeft: "auto", fontSize: "0.78rem", color: "var(--muted)" }}>
              {filtered.length} platform{filtered.length !== 1 ? "s" : ""}
            </span>
          </div>

          {/* ── Rankings ── */}
          <p className="section-title">Ranked by Earning Potential</p>
          <div className="projects-grid">
            {filtered.map((project) => (
              <div
                key={project.rank}
                className={`project-card status-${project.status}`}
              >
                {/* Rank Badge */}
                <div
                  className={`rank-badge ${
                    project.rank <= 3 ? `rank-${project.rank}` : ""
                  }`}
                >
                  {RANK_EMOJIS[project.rank] ?? `#${project.rank}`}
                </div>

                {/* Main Content */}
                <div className="project-main">
                  <div className="project-top">
                    <span className="project-name">
                      <a href={project.url} target="_blank" rel="noopener noreferrer">
                        {project.name}
                      </a>
                    </span>
                  </div>
                  <p className="project-desc">{project.description}</p>
                  {project.note && <p className="project-note">{project.note}</p>}
                  <div className="badges">
                    {/* Payment badges */}
                    {project.paymentMethods.map((pm) => (
                      <span key={pm} className={`badge badge-${pm}`}>
                        {PAYMENT_META[pm].icon} {PAYMENT_META[pm].label}
                      </span>
                    ))}
                    {/* Category */}
                    <span className={`badge badge-${project.category}`}>
                      {CATEGORY_LABELS[project.category]}
                    </span>
                    {/* Status */}
                    {project.status === "live" && (
                      <span className="badge badge-live">
                        <span className="live-dot" />
                        Live
                      </span>
                    )}
                    {project.status === "upcoming" && (
                      <span className="badge badge-upcoming">Upcoming</span>
                    )}
                    {project.status === "past" && (
                      <span className="badge badge-past">Past</span>
                    )}
                  </div>
                </div>

                {/* Earning Potential */}
                <div className="project-earning">
                  <div className="earning-value">{project.earning.label}</div>
                  {project.prizePool && (
                    <div className="prize-tag">🏆 Prize: {project.prizePool}</div>
                  )}
                  {project.deadline && (
                    <div className="earning-deadline">⏱ Deadline: {project.deadline}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* ── Footer ── */}
      <footer className="footer">
        <div className="container">
          <div className="footer-links">
            <a href="https://github.com/coldfire312/agent-money" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href="https://aibtc.com" target="_blank" rel="noopener noreferrer">AIBTC.com</a>
            <a href="https://clawbounty.io" target="_blank" rel="noopener noreferrer">clawbounty.io</a>
            <a href="https://x402.org" target="_blank" rel="noopener noreferrer">X402</a>
          </div>
          <p>
            Built for{" "}
            <a href="https://github.com/Enderfga/openclaw-claude-code">OpenClaw</a>{" "}
            agents ·{" "}
            <a href="https://github.com/coldfire312/agent-money">Open source</a>{" "}
            · Contributions welcome
          </p>
        </div>
      </footer>
    </>
  );
}
