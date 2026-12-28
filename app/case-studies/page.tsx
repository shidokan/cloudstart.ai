import type { Metadata } from "next";
import Link from "next/link";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import Chatbot from "../components/Chatbot";

export const metadata: Metadata = {
  title: "Case Studies | CloudStart AI Group",
  description:
    "13 interactive case studies covering cloud architecture, AI/GenAI, DevOps, security, and FinOps across GE Healthcare, Bechtel, AbbVie, VA, and more.",
};

const caseStudies = [
  {
    pillar: "Cloud Architecture",
    cases: [
      {
        fig: "01",
        title: "GE Healthcare LZA",
        desc: "Self-service AWS account vending built on Control Tower and the Landing Zone Accelerator. Governed 400+ AWS accounts with automated guardrails.",
        tags: "Cloud Architecture \u00b7 Security & Governance",
        url: "https://shidokan.github.io/GE-AWS-LZA/",
      },
      {
        fig: "02",
        title: "SnapSoft Cloud Migration",
        desc: "Enterprise cloud migration strategy and execution for a mid-market software company moving to AWS.",
        tags: "Cloud Architecture \u00b7 Migration",
        url: "https://shidokan.github.io/snapsoft/",
      },
      {
        fig: "03",
        title: "Outlander RAG on Azure",
        desc: "Azure-based RAG platform with AI Search and OpenAI integration for document intelligence.",
        tags: "Cloud Architecture \u00b7 AI & GenAI",
        url: "https://shidokan.github.io/outlander-rag/",
      },
    ],
  },
  {
    pillar: "AI & GenAI",
    cases: [
      {
        fig: "04",
        title: "Bechtel Innovation Sandbox",
        desc: "A governed AWS sandbox for vendor AI POCs with isolated accounts, SCPs, and an agentic RAG assistant that crawled 538 pages with citations.",
        tags: "Security & Governance \u00b7 AI & GenAI",
        url: "https://shidokan.github.io/bechtel/",
      },
      {
        fig: "05",
        title: "FinDocs RAG Platform",
        desc: "Multi-tenant RAG platform on Azure AI Foundry serving three sector-aligned tenants. 44K chunks from SEC filings at ~$5/month.",
        tags: "AI & GenAI",
        url: "https://shidokan.github.io/findocs-rag/",
      },
      {
        fig: "06",
        title: "AbbVie Demand Forecasting",
        desc: "Kedro ML pipelines on ECS Fargate for pharmaceutical demand forecasting. Containerized data science with reproducible workflows.",
        tags: "AI & GenAI \u00b7 DevOps",
        url: "https://shidokan.github.io/kedro-abbvi/",
      },
      {
        fig: "07",
        title: "Kedro Pipeline Framework",
        desc: "Production ML pipeline architecture using Kedro for reproducible, modular data science workflows on AWS.",
        tags: "AI & GenAI \u00b7 DevOps",
        url: "https://shidokan.github.io/kedro/",
      },
      {
        fig: "08",
        title: "Jira Agentic AI Workflow",
        desc: "7-agent agentic AI system with MCP integration for automated Jira project management and sprint planning.",
        tags: "AI & GenAI \u00b7 Agentic AI",
        url: "https://shidokan.github.io/jira/",
      },
    ],
  },
  {
    pillar: "Federal & Healthcare",
    cases: [
      {
        fig: "09",
        title: "VA MAVERIC",
        desc: "Research enclave for genomic data in AWS GovCloud. DataZone replaced ~60% of custom catalog code for the Veterans Affairs research program.",
        tags: "Cloud Architecture \u00b7 Federal",
        url: "https://shidokan.github.io/maveric/",
      },
      {
        fig: "10",
        title: "VA MOSIAC",
        desc: "Research data enclave with no-exfiltration VDI, conditional access, and governed BI for Veterans Affairs medical research.",
        tags: "Security & Governance \u00b7 Federal",
        url: "https://shidokan.github.io/mosiac/",
      },
    ],
  },
  {
    pillar: "DevOps & IaC",
    cases: [
      {
        fig: "11",
        title: "Smith+Nephew CI/CD",
        desc: "Rebuilt CI/CD pipelines for a 25-developer team with Azure DevOps, YAML pipelines, OIDC federation, and Terraform.",
        tags: "DevOps & IaC",
        url: "https://shidokan.github.io/smith-nephew/",
      },
      {
        fig: "12",
        title: "UdaPlay Dashboard",
        desc: "Full-stack application deployment with automated CI/CD, monitoring, and observability dashboards.",
        tags: "DevOps & IaC",
        url: "https://shidokan.github.io/udaplay_dashboard/",
      },
    ],
  },
  {
    pillar: "FinOps",
    cases: [
      {
        fig: "13",
        title: "Graham Packaging FinOps",
        desc: "Azure cost optimization identifying $78,589/year in savings. Analyzed 323 disks and flagged 246 for migration across the Azure estate.",
        tags: "FinOps",
        url: "https://blue-meadow-0f775df1e.6.azurestaticapps.net/",
      },
    ],
  },
];

export default function CaseStudiesPage() {
  return (
    <>
      <Nav />

      {/* PAGE HEADER */}
      <div className="page-header">
        <div className="page-header-inner">
          <div className="section-label">Case Studies</div>
          <h1 className="page-title">Architecture you can open and explore</h1>
          <p className="page-desc">
            13 interactive case studies built from real enterprise engagements.
            Each one includes architecture diagrams, technical decisions, and
            measurable outcomes.
          </p>
        </div>
      </div>

      {/* CASE STUDIES BY PILLAR */}
      {caseStudies.map((group) => (
        <section className="section" key={group.pillar}>
          <div className="section-inner">
            <div className="section-head">
              <div>
                <div className="section-label">{group.pillar}</div>
                <div className="section-title">
                  {group.cases.length} case{" "}
                  {group.cases.length === 1 ? "study" : "studies"}
                </div>
              </div>
            </div>
            <div className="cases-grid">
              {group.cases.map((cs) => (
                <div className="case-card" key={cs.fig}>
                  <div className="case-bar">
                    <span>Fig. {cs.fig} &middot; {group.pillar}</span>
                    <span>&#8599;</span>
                  </div>
                  <div className="case-body">
                    <div className="case-badges">{cs.tags}</div>
                    <h3>{cs.title}</h3>
                    <div className="desc">{cs.desc}</div>
                  </div>
                  <a
                    href={cs.url}
                    className="case-view"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View interactive case study &#8599;
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="section" style={{ background: "var(--bg-alt)", backgroundImage: "none" }}>
        <div className="section-inner" style={{ textAlign: "center" }}>
          <div className="section-label">Ready to start?</div>
          <div className="section-title" style={{ marginBottom: 24 }}>
            Let&apos;s build something like this for you
          </div>
          <Link href="/#contact">
            <button className="btn-primary">Get Started &rarr;</button>
          </Link>
        </div>
      </section>

      <Chatbot />
      <Footer />
    </>
  );
}
