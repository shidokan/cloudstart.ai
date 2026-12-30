"use client";

import { useState, useCallback } from "react";

const services = [
  { name: "Cloud Architecture Assessment", low: 48, high: 96 },
  { name: "AWS Landing Zone / Control Tower", low: 144, high: 240 },
  { name: "RAG Platform Build", low: 144, high: 240 },
  { name: "Agentic AI System", low: 192, high: 288 },
  { name: "AI Demand Forecasting", low: 144, high: 240 },
  { name: "OT/IT Isolation Design", low: 96, high: 163 },
  { name: "AWS Innovation Sandbox", low: 120, high: 192 },
  { name: "CI/CD Pipeline Engineering", low: 72, high: 144 },
  { name: "FinOps Assessment", low: 48, high: 96 },
  { name: "MAP Assessment (AWS-funded)", low: 96, high: 163 },
  { name: "Web Application / Dashboard", low: 96, high: 192 },
  { name: "Design System / Component Library", low: 72, high: 144 },
];

type Scope = "lean" | "typical" | "extended";

export default function Estimator() {
  const [active, setActive] = useState<boolean[]>(
    services.map((_, i) => i === 2)
  );
  const [scope, setScope] = useState<Scope>("typical");

  const toggle = useCallback((i: number) => {
    setActive((prev) => {
      const next = [...prev];
      next[i] = !next[i];
      return next;
    });
  }, []);

  // Calculate
  let totalLow = 0,
    totalHigh = 0,
    count = 0;
  active.forEach((on, i) => {
    if (on) {
      totalLow += services[i].low;
      totalHigh += services[i].high;
      count++;
    }
  });

  let hl: number, hh: number;
  if (scope === "lean") {
    hl = totalLow;
    hh = totalLow;
  } else if (scope === "extended") {
    hl = totalHigh;
    hh = totalHigh;
  } else {
    hl = Math.round(totalLow * 0.7 + totalHigh * 0.3);
    hh = Math.round(totalLow * 0.3 + totalHigh * 0.7);
  }

  const wl = Math.max(1, Math.ceil(hl / 32));
  const wh = Math.ceil(hh / 32);
  const hoursText =
    totalLow === 0 ? "0 h" : hl === hh ? `${hl} h` : `${hl}-${hh} h`;
  const weeksText =
    totalLow === 0
      ? "-"
      : wl === wh
        ? `${wl} weeks`
        : `${wl}-${wh} weeks`;

  return (
    <section className="section est-section" id="estimator">
      <div className="section-inner">
        <div className="section-head">
          <div>
            <div className="section-label">Scope Your Project</div>
            <div className="section-title">Interactive estimator</div>
          </div>
        </div>
        <div className="est-wrap">
          <div className="est-left">
            <h4>Select Services</h4>
            {services.map((svc, i) => (
              <div className="est-toggle" key={i}>
                <span>
                  {svc.name}{" "}
                  <span className="hours">
                    {svc.low}-{svc.high} h
                  </span>
                </span>
                <div
                  className={`tsw${active[i] ? " on" : ""}`}
                  onClick={() => toggle(i)}
                />
              </div>
            ))}
          </div>
          <div className="est-right">
            <h4>Engagement Estimate</h4>
            <div className="est-tabs">
              {(["lean", "typical", "extended"] as Scope[]).map((s) => (
                <button
                  key={s}
                  className={`est-tab${scope === s ? " active" : ""}`}
                  onClick={() => setScope(s)}
                >
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </button>
              ))}
            </div>
            <div className="est-row">
              <span className="label">Estimated hours</span>
              <span className="value">{hoursText}</span>
            </div>
            <div className="est-row">
              <span className="label">Estimated duration</span>
              <span className="value">{weeksText}</span>
            </div>
            <div className="est-row">
              <span className="label">Services selected</span>
              <span className="value">{count}</span>
            </div>
            <div
              style={{
                marginTop: 16,
                padding: 14,
                background: "rgba(43,163,156,0.08)",
                borderRadius: 8,
                fontSize: 12,
                color: "var(--teal)",
                lineHeight: 1.6,
                fontFamily: "var(--font-dm-mono), 'DM Mono', monospace",
              }}
            >
              Formal estimates with deliverables, pricing, and terms are
              prepared by an architect after a brief scoping conversation.
            </div>
            <button className="btn-orange">
              Request Detailed Estimate &rarr;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
