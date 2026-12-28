import Link from "next/link";

export default function Nav() {
  return (
    <>
      <div className="topbar">
        <span>Cloud &amp; AI Architecture &middot; AWS &middot; Azure</span>
        <span>CloudStart AI Group &middot; cloudstart.ai</span>
      </div>
      <nav>
        <div className="nav-inner">
          <Link href="/" className="logo">
            CloudStart <span>AI Group</span>
          </Link>
          <div className="nav-mid">cloudstart.ai</div>
          <div className="nav-links">
            <Link href="/services">Services</Link>
            <Link href="/case-studies">Case Studies</Link>
            <Link href="/#estimator">Estimator</Link>
            <Link href="/about">About</Link>
            <Link href="/#contact">Contact</Link>
          </div>
          <Link href="/#contact">
            <button className="nav-cta">Get Started</button>
          </Link>
        </div>
      </nav>
    </>
  );
}
