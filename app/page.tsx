import Estimator from "./components/Estimator";
import ContactForm from "./components/ContactForm";
import Chatbot from "./components/Chatbot";

const caseStudies = [
  {
    fig: "01",
    type: "Architecture",
    badges: "Cloud Architecture \u00b7 Security & Governance",
    title: "GE Healthcare LZA",
    desc: "Self-service AWS account vending built on Control Tower and the Landing Zone Accelerator.",
    diagram: "\u25A2\u25A2\u25A2",
    url: "https://shidokan.github.io/ge-healthcare-lza/",
  },
  {
    fig: "02",
    type: "Platform",
    badges: "Security & Governance \u00b7 AI & GenAI",
    title: "Bechtel Innovation Sandbox",
    desc: "A governed AWS sandbox for vendor AI with isolated accounts and an agentic RAG assistant.",
    diagram: "\u2739\u2699",
    url: "https://shidokan.github.io/bechtel-innovation-sandbox/",
  },
  {
    fig: "03",
    type: "Architecture",
    badges: "AI & GenAI",
    title: "FinDocs RAG Platform",
    desc: "A multi-tenant RAG platform deployed end-to-end on Azure, serving three sector-aligned tenants.",
    diagram: "\u2699\u2601",
    url: "https://shidokan.github.io/findocs-rag/",
  },
];

const serviceCards = [
  {
    num: "01",
    icon: "\u2601",
    title: "Cloud Architecture",
    desc: "Landing zones, account vending, and application migration on AWS and Azure.",
  },
  {
    num: "02",
    icon: "\u2699",
    title: "AI & GenAI",
    desc: "RAG platforms, agentic AI systems, and demand forecasting built for production.",
  },
  {
    num: "03",
    icon: "</\u200B>",
    title: "DevOps & IaC",
    desc: "CI/CD pipelines, infrastructure as code, and observability for delivery teams.",
  },
  {
    num: "04",
    icon: "\u2739",
    title: "Security & Governance",
    desc: "Governed AWS sandboxes, account guardrails, and OT/IT isolation design.",
  },
  {
    num: "05",
    icon: "\u25F4",
    title: "FinOps",
    desc: "Cloud cost assessments, right-sizing, and savings roadmaps.",
  },
];

const archLayers = [
  {
    label: "Landing Zone",
    phase: "Foundation",
    boxes: ["Control Tower", "LZA config", "OU / SCPs"],
  },
  {
    label: "Workload Accounts",
    phase: "Build",
    boxes: ["Applications", "Data platform", "CI/CD \u00b7 IaC", "Migration waves"],
  },
  {
    label: "AI & GenAI",
    phase: "Automate",
    boxes: ["RAG platforms", "Agentic systems", "Forecasting", "Evaluation"],
  },
  {
    label: "Security & Governance",
    phase: "Govern",
    boxes: ["Identity", "Logging", "Guardrails", "FinOps"],
  },
];

const clients = [
  "U.S. Dept of Veterans Affairs",
  "GE HealthCare",
  "AbbVie",
  "Bechtel",
  "GSA",
  "McDonald\u2019s",
  "SYSCO",
  "Honeywell",
];

export default function Home() {
  return (
    <>
      {/* TOP BAR */}
      <div className="topbar">
        <span>Cloud &amp; AI Architecture &middot; AWS &middot; Azure</span>
        <span>CloudStart AI Group &middot; cloudstart.ai</span>
      </div>

      {/* NAV */}
      <nav>
        <div className="nav-inner">
          <div className="logo">
            CloudStart <span>AI Group</span>
          </div>
          <div className="nav-mid">cloudstart.ai</div>
          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#cases">Case Studies</a>
            <a href="#estimator">Estimator</a>
            <a href="#contact">Contact</a>
          </div>
          <button className="nav-cta">Get Started</button>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div>
          <div className="hero-label">
            <span className="dot" /> Cloud &amp; AI Architecture &middot; AWS
            &amp; Azure
          </div>
          <h1>
            Enterprise Cloud &amp; AI.
            <br />
            <em>Engineered to Run.</em>
          </h1>
          <p className="hero-sub">
            A cloud computing and AI technology services firm with 21+ years of
            enterprise architecture experience across Fortune 500, federal,
            healthcare, and financial sectors.
          </p>
          <div className="hero-btns">
            <a href="#contact">
              <button className="btn-primary">Get Started &rarr;</button>
            </a>
            <a href="#cases">
              <button className="btn-outline">View case studies</button>
            </a>
          </div>
        </div>

        {/* ARCHITECTURE DIAGRAM */}
        <div className="arch-diagram">
          <div className="arch-head">
            <span>Enterprise Landing Zone &middot; AWS / Azure</span>
            <span>cloudstart.ai</span>
          </div>
          <div className="arch-layers">
            {archLayers.map((layer, i) => (
              <div key={i}>
                {i > 0 && <div className="arch-arrow">&darr;</div>}
                <div className="arch-section">
                  <div className="arch-section-label">
                    <span>{layer.label}</span>
                    <span className="hl">{layer.phase}</span>
                  </div>
                  <div className="arch-boxes">
                    {layer.boxes.map((box, j) => (
                      <div className="arch-box" key={j}>
                        {box}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STAT BAND + SERVICE STRIP */}
      <div className="stats-block">
        <section className="stats">
          <div className="stats-inner">
            <div className="stats-label">
              Track
              <br />
              Record
            </div>
            <div className="stat">
              <span className="stat-num">
                <span className="white">21</span>
                <span className="accent">+</span>
              </span>
              <span className="stat-label">Years</span>
            </div>
            <div className="stat">
              <span className="stat-num">
                <span className="white">600</span>
                <span className="accent">+</span>
              </span>
              <span className="stat-label">Apps Migrated</span>
            </div>
            <div className="stat">
              <span className="stat-num">
                <span className="white">400</span>
                <span className="accent">+</span>
              </span>
              <span className="stat-label">AWS Accounts Governed</span>
            </div>
            <div className="stat">
              <span className="stat-num">
                <span className="white">7</span>
              </span>
              <span className="stat-label">Federal Agencies</span>
            </div>
          </div>
        </section>
        <div className="svc-strip">
          <div className="strip-inner">
            <div className="strip-dot" />
            {[
              "Landing Zones",
              "RAG Platforms",
              "Agentic AI",
              "CI/CD & IaC",
              "Governance",
              "FinOps",
            ].map((s) => (
              <span className="strip-item" key={s}>
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* SERVICES */}
      <section className="section" id="services">
        <div className="section-inner">
          <div className="section-head">
            <div>
              <div className="section-label">01 / Services</div>
              <div className="section-title">
                Five ways we help enterprise teams
              </div>
            </div>
            <a href="#" className="section-link">
              All Services &rarr;
            </a>
          </div>
          <div className="services-grid">
            {serviceCards.map((svc) => (
              <div className="svc-card" key={svc.num}>
                <div className="svc-top">
                  <span>Pillar</span>
                  <span className="num">{svc.num}</span>
                </div>
                <div className="svc-icon">{svc.icon}</div>
                <h3>{svc.title}</h3>
                <p>{svc.desc}</p>
                <a className="svc-link">Explore &rarr;</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CASE STUDIES */}
      <section className="section cases-section" id="cases">
        <div className="section-inner">
          <div className="section-head">
            <div>
              <div className="section-label">02 / Case Studies</div>
              <div className="section-title">
                Architecture you can open and explore
              </div>
            </div>
            <a href="#" className="section-link">
              All 13 Case Studies &rarr;
            </a>
          </div>
          <div className="cases-grid">
            {caseStudies.map((cs) => (
              <div className="case-card" key={cs.fig}>
                <div className="case-thumb">
                  <span className="tl">
                    Fig. {cs.fig} &middot; {cs.type}
                  </span>
                  <span className="tr">&#8599;</span>
                  <div className="diagram">{cs.diagram}</div>
                </div>
                <div className="case-body">
                  <div className="case-badges">{cs.badges}</div>
                  <h3>{cs.title}</h3>
                  <div className="desc">{cs.desc}</div>
                </div>
                <a
                  href={cs.url}
                  className="case-view"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View live case study &#8599;
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOGOS */}
      <section className="logos">
        <div className="logos-inner">
          <div className="logos-label">
            Clients &amp; Engagements &middot; Where NDA Allows
          </div>
          <div className="logos-row">
            {clients.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ESTIMATOR */}
      <Estimator />

      {/* CONTACT */}
      <ContactForm />

      {/* CHATBOT */}
      <Chatbot />

      {/* FOOTER */}
      <footer>
        <div className="footer-inner">
          <div className="footer-logo">
            CloudStart <span>AI Group</span>
          </div>
          <div className="footer-links">
            Cloud architecture &middot; AI &amp; GenAI &middot; DevOps &amp; IaC
            &middot; Security &amp; Governance &middot; FinOps
          </div>
          <div className="footer-domain">cloudstart.ai</div>
        </div>
      </footer>
    </>
  );
}
