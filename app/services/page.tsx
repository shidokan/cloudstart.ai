import type { Metadata } from "next";
import Link from "next/link";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import Chatbot from "../components/Chatbot";

export const metadata: Metadata = {
  title: "Services | CloudStart AI Group",
  description:
    "Enterprise cloud architecture, AI & GenAI, DevOps & IaC, security & governance, and FinOps services from CloudStart AI Group.",
};

const services = [
  {
    num: "01",
    icon: "\u2601",
    title: "Cloud Architecture",
    tagline: "Design, build, and govern enterprise cloud environments on AWS and Azure.",
    description:
      "We design and implement production-grade cloud environments from the ground up. Our approach starts with a well-architected landing zone and extends through account governance, application migration, and workload optimization.",
    capabilities: [
      "AWS Landing Zones with Control Tower + Landing Zone Accelerator (LZA)",
      "Multi-account architecture with OU strategy and SCPs",
      "Account vending and self-service provisioning",
      "Application migration planning and execution (600+ apps migrated)",
      "AWS MAP Assessment (AWS-funded migration evaluations)",
      "Azure landing zones and subscription management",
      "Hybrid and multi-cloud architecture design",
    ],
    caseStudies: [
      { title: "GE Healthcare LZA", url: "https://shidokan.github.io/GE-AWS-LZA/" },
      { title: "SnapSoft Cloud Migration", url: "https://shidokan.github.io/snapsoft/" },
    ],
  },
  {
    num: "02",
    icon: "\u2699",
    title: "AI & GenAI",
    tagline: "Production AI systems — RAG platforms, agentic workflows, and ML pipelines.",
    description:
      "We build AI systems that run in production, not POCs that sit on a shelf. From retrieval-augmented generation to multi-agent orchestration and demand forecasting, every system is built for reliability, observability, and cost efficiency.",
    capabilities: [
      "RAG platforms on AWS Bedrock and Azure AI Foundry",
      "Agentic AI systems with MCP integration",
      "Knowledge base design and document ingestion pipelines",
      "AI demand forecasting with Kedro ML pipelines",
      "LLM evaluation and guardrails (Bedrock Guardrails, custom eval)",
      "Chatbot and conversational AI deployment",
      "AI sandbox environments for vendor POC evaluation",
    ],
    caseStudies: [
      { title: "Bechtel Innovation Sandbox", url: "https://shidokan.github.io/bechtel/" },
      { title: "FinDocs RAG Platform", url: "https://shidokan.github.io/findocs-rag/" },
      { title: "AbbVie Demand Forecasting", url: "https://shidokan.github.io/kedro-abbvi/" },
      { title: "Jira Agentic AI Workflow", url: "https://shidokan.github.io/jira/" },
    ],
  },
  {
    num: "03",
    icon: "</\u200B>",
    title: "DevOps & IaC",
    tagline: "CI/CD pipelines, infrastructure as code, and delivery automation.",
    description:
      "We modernize how teams ship software. That means CI/CD pipelines that developers trust, infrastructure defined in code, and observability that catches problems before users do.",
    capabilities: [
      "CI/CD pipeline design and implementation (GitHub Actions, Azure DevOps)",
      "Infrastructure as Code with Terraform, CDK, and CloudFormation",
      "OIDC federation for secure, keyless deployments",
      "Container orchestration (ECS Fargate, EKS, AKS)",
      "Observability and monitoring (CloudWatch, Datadog, Grafana)",
      "GitOps workflows and branch strategy design",
      "Developer experience and inner-loop optimization",
    ],
    caseStudies: [
      { title: "Smith+Nephew CI/CD", url: "https://shidokan.github.io/smith-nephew/" },
      { title: "UdaPlay Dashboard", url: "https://shidokan.github.io/udaplay_dashboard/" },
    ],
  },
  {
    num: "04",
    icon: "\u2739",
    title: "Security & Governance",
    tagline: "Account guardrails, isolation design, and governed cloud environments.",
    description:
      "Security isn't a layer we add at the end — it's how we build from the start. We design governed environments with the right guardrails, isolation boundaries, and audit trails for enterprise and federal workloads.",
    capabilities: [
      "AWS account governance with SCPs and permission boundaries",
      "OT/IT isolation design (Purdue model for industrial environments)",
      "Governed AI sandbox environments with vendor isolation",
      "Identity and access management (IAM, SSO, SAML federation)",
      "Logging and audit architecture (CloudTrail, Security Hub, GuardDuty)",
      "Compliance mapping (FedRAMP, HIPAA, SOC 2)",
      "No-exfiltration enclave design for sensitive research data",
    ],
    caseStudies: [
      { title: "Bechtel Innovation Sandbox", url: "https://shidokan.github.io/bechtel/" },
      { title: "VA MAVERIC", url: "https://shidokan.github.io/maveric/" },
      { title: "VA MOSIAC", url: "https://shidokan.github.io/mosiac/" },
    ],
  },
  {
    num: "05",
    icon: "\u25F4",
    title: "FinOps",
    tagline: "Cloud cost visibility, optimization, and savings roadmaps.",
    description:
      "Cloud spending grows fast without governance. We assess your current spend, identify waste, build a savings roadmap, and put the processes in place to keep costs optimized over time.",
    capabilities: [
      "Cloud cost assessment and baseline analysis",
      "Right-sizing compute, storage, and database resources",
      "Reserved Instance and Savings Plan optimization",
      "Storage tier analysis and migration (Premium → Standard SSD)",
      "Orphaned resource identification and cleanup",
      "FinOps culture and team enablement",
      "Cost allocation tagging strategy and enforcement",
    ],
    caseStudies: [
      { title: "Graham Packaging FinOps", url: "https://blue-meadow-0f775df1e.6.azurestaticapps.net/" },
    ],
  },
  {
    num: "06",
    icon: "\u25A8",
    title: "Digital Experience & UI",
    tagline: "Custom web applications, dashboards, and portals built on modern frameworks.",
    description:
      "We design and build the front-end experiences that sit on top of cloud and AI infrastructure. From internal dashboards to client-facing portals, every application is production-grade, responsive, and built with the same architectural rigor as the backend.",
    capabilities: [
      "Custom web applications (Next.js, React, TypeScript)",
      "Internal tools and admin portals",
      "Client-facing self-service portals",
      "Interactive data dashboards and visualizations",
      "Design systems and component libraries",
      "Landing pages and marketing sites",
      "Responsive design and mobile optimization",
    ],
    caseStudies: [
      { title: "CloudStart.ai Website", url: "https://www.cloudstart.ai" },
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <Nav />

      {/* PAGE HEADER */}
      <div className="page-header">
        <div className="page-header-inner">
          <div className="section-label">Services</div>
          <h1 className="page-title">Six ways we help enterprise teams</h1>
          <p className="page-desc">
            From cloud architecture to AI platforms, we build production-grade
            systems across the full stack. Every engagement includes an architect,
            a clear scope, and deliverables you own.
          </p>
        </div>
      </div>

      {/* SERVICE SECTIONS */}
      {services.map((svc, i) => (
        <section
          className="section"
          key={svc.num}
          id={`svc-${svc.num}`}
          style={
            i % 2 === 1
              ? { background: "var(--bg-alt)", backgroundImage: "none" }
              : {}
          }
        >
          <div className="section-inner">
            <div className="svc-detail-head">
              <div className="svc-detail-num">{svc.num}</div>
              <div>
                <div className="section-label">{svc.title}</div>
                <div className="section-title">{svc.tagline}</div>
              </div>
            </div>
            <div className="svc-detail-grid">
              <div>
                <p className="svc-detail-desc">{svc.description}</p>
                <h4 className="svc-detail-cap-title">Capabilities</h4>
                <ul className="svc-detail-caps">
                  {svc.capabilities.map((cap, j) => (
                    <li key={j}>{cap}</li>
                  ))}
                </ul>
              </div>
              <div className="svc-detail-cases">
                <h4 className="svc-detail-cap-title">Related Case Studies</h4>
                {svc.caseStudies.map((cs, j) => (
                  <a
                    key={j}
                    href={cs.url}
                    className="svc-case-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{cs.title}</span>
                    <span>&#8599;</span>
                  </a>
                ))}
                <Link href="/#estimator" className="svc-est-link">
                  Estimate this service &rarr;
                </Link>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section
        className="section"
        style={{ background: "var(--navy)", backgroundImage: "none" }}
      >
        <div className="section-inner" style={{ textAlign: "center" }}>
          <div
            className="section-label"
            style={{ color: "var(--orange)" }}
          >
            Ready to start?
          </div>
          <div
            className="section-title"
            style={{ color: "var(--white)", marginBottom: 24 }}
          >
            Tell us about your project
          </div>
          <p
            style={{
              color: "#6B82A0",
              fontSize: 15,
              marginBottom: 28,
              lineHeight: 1.7,
            }}
          >
            Share a few details and an architect will follow up with scoping
            questions and a detailed estimate.
          </p>
          <Link href="/#contact">
            <button className="btn-orange" style={{ width: "auto" }}>
              Get Started &rarr;
            </button>
          </Link>
        </div>
      </section>

      <Chatbot />
      <Footer />
    </>
  );
}
