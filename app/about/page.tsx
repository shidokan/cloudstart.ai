import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import Chatbot from "../components/Chatbot";

export const metadata: Metadata = {
  title: "About | CloudStart AI Group",
  description:
    "CloudStart AI Group is a cloud computing and AI technology services firm with 21+ years of enterprise architecture experience. Founded by John Carlo Cueva.",
};

const timeline = [
  {
    year: "1995",
    title: "Founded Cyberworks Media Group",
    desc: "Started in technology services, building the foundation for two decades of enterprise work.",
  },
  {
    year: "2000s",
    title: "Enterprise Cloud & Federal",
    desc: "Deep engagements with federal agencies including the VA, GSA, and SAIC. Built secure, governed cloud environments for sensitive workloads.",
  },
  {
    year: "2010s",
    title: "Fortune 500 Cloud Architecture",
    desc: "Led cloud migrations and architecture for GE Healthcare, McDonald\u2019s, Honeywell, SYSCO, and others. Migrated 600+ applications and governed 400+ AWS accounts.",
  },
  {
    year: "2020s",
    title: "AI & GenAI",
    desc: "Built production RAG platforms, agentic AI systems, and ML pipelines for Bechtel, AbbVie, and financial services. Combined cloud architecture with AI to deliver end-to-end solutions.",
  },
  {
    year: "2026",
    title: "CloudStart AI Group",
    desc: "Rebranded to reflect the convergence of cloud architecture and AI. Launched cloudstart.ai with a full service catalog, interactive case studies, and AI-powered client engagement.",
  },
];

const certifications = [
  "AWS Solutions Architect",
  "AWS DevOps Engineer",
  "Azure Solutions Architect",
  "Azure DevOps Engineer",
  "Terraform Associate",
  "AWS Cloud Practitioner",
];

const platforms = [
  "AWS (Control Tower, LZA, Bedrock, ECS, Lambda, CDK)",
  "Azure (AI Foundry, DevOps, Landing Zones, FinOps)",
  "Terraform, CloudFormation, CDK",
  "GitHub Actions, Azure DevOps",
  "Kedro, LangChain, LlamaIndex",
  "Docker, ECS Fargate, EKS",
];

export default function AboutPage() {
  return (
    <>
      <Nav />

      {/* PAGE HEADER */}
      <div className="page-header">
        <div className="page-header-inner">
          <div className="section-label">About</div>
          <h1 className="page-title">
            21+ years of building what enterprises run on
          </h1>
          <p className="page-desc">
            CloudStart AI Group is a cloud computing and AI technology services
            firm. We design, build, and govern the infrastructure and AI systems
            that Fortune 500 companies, federal agencies, and healthcare
            organizations depend on.
          </p>
        </div>
      </div>

      {/* FOUNDER */}
      <section className="section">
        <div className="section-inner">
          <div className="about-founder-grid">
            <div>
              <div className="about-name-row">
                <Image
                  src="/jcueva-headshot.png"
                  alt="John Carlo Cueva - Founder & Principal Architect"
                  width={120}
                  height={210}
                  className="about-photo"
                  priority
                />
                <div>
                  <div className="section-label">Founder & Principal Architect</div>
                  <h2 className="about-name">John Carlo Cueva</h2>
                </div>
              </div>
              <p className="about-bio">
                Principal AWS/Azure/AI Architect with 21+ years of enterprise
                architecture experience. Background spans federal work (SAIC/VA),
                consulting (Trianz, Capgemini, CDW, 2nd Watch), and founding
                Cyberworks Media Group in 1995.
              </p>
              <p className="about-bio">
                Deep expertise in AWS and Azure cloud architecture, having
                migrated 600+ applications and 10,000+ VMs across clients
                including GE Healthcare, Plymouth Rock Assurance, and MUFG.
                BS in Aeronautical Engineering from the University of Illinois
                at Urbana-Champaign.
              </p>
              <a
                href="https://www.linkedin.com/in/shidokan/"
                target="_blank"
                rel="noopener noreferrer"
                className="about-linkedin"
              >
                LinkedIn Profile &#8599;
              </a>
              <div className="about-stats-row">
                <div className="about-stat">
                  <span className="about-stat-num">600+</span>
                  <span className="about-stat-label">Apps Migrated</span>
                </div>
                <div className="about-stat">
                  <span className="about-stat-num">10K+</span>
                  <span className="about-stat-label">VMs Migrated</span>
                </div>
                <div className="about-stat">
                  <span className="about-stat-num">400+</span>
                  <span className="about-stat-label">AWS Accounts</span>
                </div>
                <div className="about-stat">
                  <span className="about-stat-num">7</span>
                  <span className="about-stat-label">Federal Agencies</span>
                </div>
              </div>
            </div>
            <div className="about-certs-panel">
              <h4 className="svc-detail-cap-title">Certifications</h4>
              {certifications.map((cert, i) => (
                <div className="about-cert-row" key={i}>
                  {cert}
                </div>
              ))}
              <h4 className="svc-detail-cap-title" style={{ marginTop: 24 }}>
                Platforms & Tools
              </h4>
              {platforms.map((p, i) => (
                <div className="about-cert-row" key={i}>
                  {p}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section
        className="section"
        style={{ background: "var(--bg-alt)", backgroundImage: "none" }}
      >
        <div className="section-inner">
          <div className="section-head">
            <div>
              <div className="section-label">Timeline</div>
              <div className="section-title">How we got here</div>
            </div>
          </div>
          <div className="about-timeline">
            {timeline.map((item, i) => (
              <div className="about-tl-item" key={i}>
                <div className="about-tl-year">{item.year}</div>
                <div className="about-tl-content">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="section">
        <div className="section-inner">
          <div className="section-head">
            <div>
              <div className="section-label">Our Approach</div>
              <div className="section-title">How we work</div>
            </div>
          </div>
          <div className="about-approach-grid">
            <div className="about-approach-card">
              <div className="about-approach-num">01</div>
              <h3>Architect-led</h3>
              <p>
                Every engagement is led by a principal architect, not handed off
                to junior resources. You get direct access to 21+ years of
                experience.
              </p>
            </div>
            <div className="about-approach-card">
              <div className="about-approach-num">02</div>
              <h3>Production-grade</h3>
              <p>
                We build systems that run in production, not POCs that sit on a
                shelf. Every deliverable is designed for reliability,
                observability, and cost efficiency.
              </p>
            </div>
            <div className="about-approach-card">
              <div className="about-approach-num">03</div>
              <h3>You own everything</h3>
              <p>
                All code, infrastructure, and documentation transfer to you at
                completion. No vendor lock-in, no proprietary frameworks, no
                ongoing dependencies.
              </p>
            </div>
            <div className="about-approach-card">
              <div className="about-approach-num">04</div>
              <h3>Transparent pricing</h3>
              <p>
                Fixed-scope estimates with deliverables and terms upfront. 30/30/40
                milestone billing. No surprises.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CLIENTS */}
      <section className="logos">
        <div className="logos-inner">
          <div className="logos-label">
            Clients &amp; Engagements &middot; Where NDA Allows
          </div>
          <div className="logos-row">
            {[
              "U.S. Dept of Veterans Affairs",
              "GE HealthCare",
              "AbbVie",
              "Bechtel",
              "GSA",
              "McDonald\u2019s",
              "SYSCO",
              "Honeywell",
              "Plymouth Rock",
              "MUFG",
              "Smith+Nephew",
              "Graham Packaging",
            ].map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="section"
        style={{ background: "var(--navy)", backgroundImage: "none" }}
      >
        <div className="section-inner" style={{ textAlign: "center" }}>
          <div className="section-label" style={{ color: "var(--orange)" }}>
            Work with us
          </div>
          <div
            className="section-title"
            style={{ color: "var(--white)", marginBottom: 24 }}
          >
            Ready to get started?
          </div>
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <Link href="/#contact">
              <button className="btn-orange" style={{ width: "auto" }}>
                Get Started &rarr;
              </button>
            </Link>
            <Link href="/case-studies">
              <button
                className="btn-outline"
                style={{ borderColor: "#253B55", color: "#6B82A0" }}
              >
                View Case Studies
              </button>
            </Link>
          </div>
        </div>
      </section>

      <Chatbot />
      <Footer />
    </>
  );
}
