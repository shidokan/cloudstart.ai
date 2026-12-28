"use client";

import { useState } from "react";
import Link from "next/link";

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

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
          <Link href="/#contact" className="nav-cta-desktop-wrap">
            <button className="nav-cta">Get Started</button>
          </Link>
          <button
            className="nav-hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? "\u2715" : "\u2630"}
          </button>
        </div>
        {menuOpen && (
          <div className="nav-mobile">
            <Link href="/services" onClick={() => setMenuOpen(false)}>Services</Link>
            <Link href="/case-studies" onClick={() => setMenuOpen(false)}>Case Studies</Link>
            <Link href="/#estimator" onClick={() => setMenuOpen(false)}>Estimator</Link>
            <Link href="/about" onClick={() => setMenuOpen(false)}>About</Link>
            <Link href="/#contact" onClick={() => setMenuOpen(false)}>
              <button className="nav-cta" style={{ width: "100%", marginTop: 8 }}>Get Started</button>
            </Link>
          </div>
        )}
      </nav>
    </>
  );
}
