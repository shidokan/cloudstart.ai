"use client";

import { useState } from "react";

export default function ContactForm() {
  const [service, setService] = useState("");

  const showSub = (val: string) => {
    setService(val);
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-inner">
        <div className="contact-left">
          <div className="section-label">03 / Get Started</div>
          <h2>Tell us about your project</h2>
          <p>
            Share a few details and we&apos;ll reply with follow-up questions and
            next steps.
          </p>
          <ol className="contact-steps">
            <li>
              Tell us what you&apos;re trying to build, migrate, or improve.
            </li>
            <li>We follow up with a few scoping questions.</li>
            <li>
              You receive an estimate with deliverables and terms, reviewed by an
              architect.
            </li>
          </ol>
        </div>
        <div className="form-card">
          <div className="form-head">
            <span>Get Started &middot; Inquiry Form</span>
            <span>cloudstart.ai/contact</span>
          </div>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Name</label>
              <input className="form-input" placeholder="Your name" />
            </div>
            <div className="form-group">
              <label className="form-label">Company</label>
              <input className="form-input" placeholder="Company name" />
            </div>
            <div className="form-group">
              <label className="form-label">Work Email</label>
              <input className="form-input" placeholder="name@company.com" />
            </div>
            <div className="form-group">
              <label className="form-label">Service Interest</label>
              <select
                className="form-input"
                value={service}
                onChange={(e) => showSub(e.target.value)}
              >
                <option value="">Select a service</option>
                <option value="cloud">Cloud Architecture</option>
                <option value="ai">AI &amp; GenAI</option>
                <option value="devops">DevOps &amp; IaC</option>
                <option value="security">Security &amp; Governance</option>
                <option value="finops">FinOps</option>
                <option value="digital">Digital Experience &amp; UI</option>
              </select>
            </div>
            {service === "cloud" && (
              <div className="form-group">
                <label className="form-label">Cloud Sub-Service</label>
                <select className="form-input">
                  <option>Select...</option>
                  <option>Cloud Architecture Assessment</option>
                  <option>AWS Landing Zone / Control Tower</option>
                  <option>Application Migration</option>
                  <option>MAP Assessment (AWS-funded)</option>
                </select>
              </div>
            )}
            {service === "ai" && (
              <div className="form-group">
                <label className="form-label">AI Sub-Service</label>
                <select className="form-input">
                  <option>Select...</option>
                  <option>RAG Platform Build</option>
                  <option>Agentic AI System</option>
                  <option>AI Demand Forecasting</option>
                </select>
              </div>
            )}
            {service === "devops" && (
              <div className="form-group">
                <label className="form-label">DevOps Sub-Service</label>
                <select className="form-input">
                  <option>Select...</option>
                  <option>CI/CD Pipeline Engineering</option>
                  <option>Infrastructure as Code</option>
                </select>
              </div>
            )}
            {service === "security" && (
              <div className="form-group">
                <label className="form-label">Security Sub-Service</label>
                <select className="form-input">
                  <option>Select...</option>
                  <option>OT/IT Isolation Design</option>
                  <option>AWS Innovation Sandbox</option>
                  <option>Account Governance &amp; SCPs</option>
                </select>
              </div>
            )}
            {service === "finops" && (
              <div className="form-group">
                <label className="form-label">FinOps Sub-Service</label>
                <select className="form-input">
                  <option>Select...</option>
                  <option>FinOps Assessment</option>
                  <option>Right-Sizing &amp; Savings Roadmap</option>
                </select>
              </div>
            )}
            {service === "digital" && (
              <div className="form-group">
                <label className="form-label">Digital Experience Sub-Service</label>
                <select className="form-input">
                  <option>Select...</option>
                  <option>Web Application / Dashboard</option>
                  <option>Internal Tool / Admin Portal</option>
                  <option>Client-Facing Portal</option>
                  <option>Design System / Component Library</option>
                  <option>Landing Page / Marketing Site</option>
                </select>
              </div>
            )}
            <div className="form-group full">
              <label className="form-label">Cloud Platform</label>
              <select className="form-input">
                <option>Select...</option>
                <option>AWS</option>
                <option>Azure</option>
                <option>Both</option>
                <option>Not sure</option>
              </select>
            </div>
            <div className="form-group full">
              <label className="form-label">Message</label>
              <textarea
                className="form-input"
                placeholder="Briefly describe your project, current platform, and timeline."
              />
            </div>
            <div className="form-group full">
              <label className="form-label">Attachments (optional)</label>
              <div className="file-upload">
                <input type="file" multiple />
                <div className="file-upload-label">
                  <strong>Click to upload</strong> or drag files here
                </div>
                <div className="file-upload-hint">
                  Architecture diagrams, RFPs, requirements docs, screenshots
                  &middot; Max 25MB
                </div>
              </div>
            </div>
          </div>
          <div className="form-footer">
            <p>We&apos;ll reply with follow-up questions and next steps.</p>
            <button className="btn-orange" style={{ width: "auto" }}>
              Get Started &rarr;
            </button>
          </div>
          <div className="form-ai-disclosure">
            <strong>AI-Powered Intake</strong> &mdash; Your inquiry is processed by a CloudStart AI agent
            that handles intake, follow-up emails, scoping questions, and drafts
            your SOW and cost proposal. A principal architect reviews every
            deliverable before it reaches you. In the future, an AI agent may
            also call you for clarification or additional details.
          </div>
        </div>
      </div>
    </section>
  );
}
