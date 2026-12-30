import Link from "next/link";

export default function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <Link href="/" className="footer-logo">
          CloudStart <span>AI Group</span>
        </Link>
        <div className="footer-links">
          Cloud architecture &middot; AI &amp; GenAI &middot; DevOps &amp; IaC
          &middot; Security &amp; Governance &middot; FinOps &middot; Digital
          Experience
        </div>
        <div className="footer-domain">cloudstart.ai</div>
      </div>
    </footer>
  );
}
