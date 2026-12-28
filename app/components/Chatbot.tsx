"use client";

import { useState, useRef } from "react";

interface Message {
  role: "bot" | "user";
  text: string;
}

const responses: Record<string, string> = {
  cloud:
    "Our Cloud Architecture practice covers AWS Landing Zones with Control Tower + LZA, multi-account governance (we've managed 400+ accounts at GE Healthcare), application migration, and MAP assessments. We've migrated 600+ applications across Fortune 500 and federal clients. Want me to tell you about a specific case study?",
  rag:
    "We've built multiple RAG platforms including FinDocs (44K chunks from SEC filings on Azure AI Foundry at ~$5/month) and the Bechtel agentic RAG assistant (538 pages crawled with citations). We build on both AWS Bedrock and Azure AI Foundry. What's your use case?",
  ai:
    "Our AI & GenAI practice includes RAG platforms, agentic AI systems (like our 7-agent Jira workflow with MCP integration), and demand forecasting (Kedro ML pipelines on ECS Fargate for AbbVie). We build production-grade AI, not POCs. What are you looking to build?",
  devops:
    "We modernize CI/CD pipelines and infrastructure as code. At Smith+Nephew we rebuilt pipelines for a 25-developer team with Azure DevOps, YAML, OIDC federation, and Terraform. We work with GitHub Actions and Azure DevOps.",
  security:
    "Our Security & Governance work includes the Bechtel Innovation Sandbox (isolated vendor AI accounts with SCPs), OT/IT isolation design (Purdue model for a natural gas operator), and account guardrails across 400+ AWS accounts at GE Healthcare.",
  finops:
    "At Graham Packaging we identified $78,589/year in savings by analyzing 323 Azure disks and flagging 246 for migration. Our FinOps assessments cover right-sizing, storage optimization, reserved instances, and savings roadmaps.",
  va:
    "The VA was one of our most important clients. We worked on MAVERIC (a research enclave for genomic data in AWS GovCloud, where DataZone replaced ~60% of custom catalog code) and MOSIAC (a research data enclave with no-exfiltration VDI, conditional access, and governed BI).",
  experience:
    "CloudStart AI Group brings 21+ years of enterprise architecture experience. We've migrated 600+ applications, governed 400+ AWS accounts, and worked across 7 federal agencies. Our clients include GE Healthcare, Bechtel, AbbVie, the VA, GSA, McDonald's, Sysco, and Honeywell. What specific experience are you looking for?",
  pricing:
    "We'd be happy to scope your project. Use our interactive estimator on the page to get a ballpark on hours and duration, then click \"Request Detailed Estimate\" and an architect will prepare a formal estimate with deliverables, pricing, and terms.",
};

function getResponse(msg: string): string {
  const lower = msg.toLowerCase();
  if (
    lower.includes("cloud") ||
    lower.includes("landing") ||
    lower.includes("migration") ||
    lower.includes("control tower")
  )
    return responses.cloud;
  if (lower.includes("rag")) return responses.rag;
  if (
    lower.includes("ai") ||
    lower.includes("agent") ||
    lower.includes("genai") ||
    lower.includes("forecast")
  )
    return responses.ai;
  if (
    lower.includes("devops") ||
    lower.includes("cicd") ||
    lower.includes("ci/cd") ||
    lower.includes("pipeline") ||
    lower.includes("terraform")
  )
    return responses.devops;
  if (
    lower.includes("security") ||
    lower.includes("sandbox") ||
    lower.includes("governance") ||
    lower.includes("ot") ||
    lower.includes("purdue")
  )
    return responses.security;
  if (
    lower.includes("finops") ||
    lower.includes("cost") ||
    lower.includes("savings") ||
    lower.includes("right-siz")
  )
    return responses.finops;
  if (
    lower.includes("va") ||
    lower.includes("veteran") ||
    lower.includes("maveric") ||
    lower.includes("mosiac")
  )
    return responses.va;
  if (
    lower.includes("experience") ||
    lower.includes("years") ||
    lower.includes("background")
  )
    return responses.experience;
  if (
    lower.includes("price") ||
    lower.includes("cost") ||
    lower.includes("estimate") ||
    lower.includes("rate")
  )
    return responses.pricing;
  return "I'd be happy to help! I can tell you about our cloud architecture, AI/GenAI, DevOps, security, or FinOps services. I also have detailed knowledge of all 13 case studies including GE Healthcare, Bechtel, FinDocs RAG, AbbVie, and VA projects. What interests you?";
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      text: "Hi! I'm the CloudStart AI assistant. I can answer questions about our cloud architecture, AI/GenAI, DevOps, security, and FinOps services. I have detailed knowledge of all 13 case studies and our team's experience.\n\nWhat would you like to know?",
    },
  ]);
  const [input, setInput] = useState("");
  const messagesRef = useRef<HTMLDivElement>(null);

  const send = () => {
    const msg = input.trim();
    if (!msg) return;
    const userMsg: Message = { role: "user", text: msg };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTimeout(() => {
      if (messagesRef.current)
        messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }, 50);

    setTimeout(() => {
      const botMsg: Message = { role: "bot", text: getResponse(msg) };
      setMessages((prev) => [...prev, botMsg]);
      setTimeout(() => {
        if (messagesRef.current)
          messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
      }, 50);
    }, 800);
  };

  return (
    <>
      <button
        className="chat-fab"
        onClick={() => setOpen(!open)}
        aria-label="Open chat"
      >
        &#128172;
        {!open && <div className="badge" />}
      </button>
      <div className={`chat-panel${open ? " open" : ""}`}>
        <div className="chat-header">
          <div className="chat-header-left">
            <div className="chat-avatar">CS</div>
            <div className="chat-header-info">
              <h4>CloudStart AI Assistant</h4>
              <p>Powered by Amazon Bedrock</p>
            </div>
          </div>
          <button className="chat-close" onClick={() => setOpen(false)}>
            &times;
          </button>
        </div>
        <div className="chat-messages" ref={messagesRef}>
          {messages.map((m, i) => (
            <div key={i} className={`chat-msg ${m.role}`}>
              {m.role === "bot" && (
                <div className="msg-label">CloudStart AI</div>
              )}
              {m.text}
            </div>
          ))}
        </div>
        <div className="chat-input-wrap">
          <input
            className="chat-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Ask about our services, case studies, experience..."
          />
          <button className="chat-send" onClick={send}>
            Send
          </button>
        </div>
        <div className="chat-powered">
          Powered by Amazon Bedrock &middot; RAG Knowledge Base
        </div>
      </div>
    </>
  );
}
