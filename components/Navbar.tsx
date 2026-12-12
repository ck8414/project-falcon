"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import GcxScope from "./ui/GcxScope";

// Main navigation, ported from mock-up v3 (Dec 2026): adds the
// "RCM Transformation as a Service" and "Leadership" dropdowns.
// Section links point at "/#section" so they also work from the service pages.
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDd, setOpenDd] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const onClick = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest(".has-dropdown")) setOpenDd(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenDd(null);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const close = () => {
    setMenuOpen(false);
    setOpenDd(null);
  };
  const toggleDd = (id: string) => (e: React.MouseEvent) => {
    e.stopPropagation();
    setOpenDd((cur) => (cur === id ? null : id));
  };

  return (
    <GcxScope>
      <nav
        id="navbar"
        ref={navRef}
        aria-label="Main navigation"
        className={menuOpen ? "menu-open" : undefined}
        style={{
          boxShadow: scrolled ? "0 4px 32px rgba(0,0,0,0.5)" : "0 2px 24px rgba(13,26,58,0.4)",
          borderBottomColor: scrolled ? "rgba(196,151,60,0.4)" : "rgba(196,151,60,0.25)",
        }}
      >
        <div className="nav-inner">
          <Link className="logo-mark" href="/" aria-label="G&C Capital Holdings — home" onClick={close}>
            <svg className="logo-diamond" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <rect x="22" y="2" width="28" height="28" rx="2" transform="rotate(45 22 2)" fill="#142254" stroke="#C4973C" strokeWidth="1.5" />
              <rect x="22" y="7" width="20" height="20" rx="1" transform="rotate(45 22 7)" fill="none" stroke="#C4973C" strokeWidth="0.75" opacity="0.5" />
              <text x="22" y="27" textAnchor="middle" fontFamily="Playfair Display, Georgia, serif" fontSize="11" fontWeight="800" fill="#C4973C">GC</text>
            </svg>
            <span className="logo-text-wrap">
              <span className="logo-name">G<span>&amp;</span>C CAPITAL</span>
              <span className="logo-sub">Holdings LLC</span>
            </span>
          </Link>
          <button className="nav-toggle" type="button" aria-expanded={menuOpen} aria-controls="nav-menu" onClick={() => setMenuOpen((o) => !o)}>
            <span></span><span></span><span></span><span className="sr-only">Menu</span>
          </button>
          <div className="nav-menu" id="nav-menu">
            <ul className="nav-links">
              <li><Link href="/#about" onClick={close}>About</Link></li>
              <li><Link href="/#rcm-opportunity" onClick={close}>The RCM Opportunity</Link></li>
              <li className={`has-dropdown${openDd === "rcm" ? " open" : ""}`}>
                <button className="dropdown-toggle" type="button" aria-expanded={openDd === "rcm"} aria-controls="dd-rcm" onClick={toggleDd("rcm")}>
                  RCM Transformation as a Service{" "}
                  <svg className="chev" viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M1.5 3.5L5 7l3.5-3.5" strokeWidth="1.5" /></svg>
                </button>
                <div className="dropdown-panel" id="dd-rcm">
                  <div className="dd-head">
                    <div>
                      <div className="dd-kicker">◆ RCM Transformation as a Service</div>
                      <p>Measurable revenue cycle improvement, built on the systems you already run.</p>
                    </div>
                    <Link className="dd-overview" href="/#rcm-services" onClick={close}>Services overview →</Link>
                  </div>
                  <div className="dd-cards">
                    <Link className="dd-card" href="/healthcare-providers" onClick={close}>
                      <span className="dd-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 21V8.5l8-5 8 5V21" /><path d="M9.5 21v-4.5h5V21" /><path d="M12 8v5M9.5 10.5h5" /><path d="M2.5 21h19" /></svg></span>
                      <strong>Healthcare Providers</strong>
                      <small>Hospitals, health systems &amp; physician groups — cash predictability, denials, underpayments.</small>
                      <span className="dd-go">Explore →</span>
                    </Link>
                    <Link className="dd-card" href="/rcm-companies" onClick={close}>
                      <span className="dd-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l9 4.5-9 4.5-9-4.5z" /><path d="M3 12l9 4.5 9-4.5" /><path d="M3 16.5L12 21l9-4.5" /></svg></span>
                      <strong>RCM Companies</strong>
                      <small>Billing &amp; RCM service firms — modernize delivery, adopt AI, improve account margins.</small>
                      <span className="dd-go">Explore →</span>
                    </Link>
                  </div>
                </div>
              </li>
              <li><Link href="/#our-edge" onClick={close}>Our Edge</Link></li>
              <li><Link href="/#insights" onClick={close}>Insights</Link></li>
              <li className={`has-dropdown${openDd === "team" ? " open" : ""}`}>
                <button className="dropdown-toggle" type="button" aria-expanded={openDd === "team"} aria-controls="dd-team" onClick={toggleDd("team")}>
                  Leadership{" "}
                  <svg className="chev" viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M1.5 3.5L5 7l3.5-3.5" strokeWidth="1.5" /></svg>
                </button>
                <div className="dropdown-panel sm" id="dd-team">
                  <Link className="dd-link" href="/#leadership" onClick={close}><span className="dl-dia">◆</span><span><strong>Leadership Team</strong><small>The operators and investors running G&amp;C</small></span></Link>
                  <Link className="dd-link" href="/#board" onClick={close}><span className="dl-dia">◆</span><span><strong>Board &amp; Advisors</strong><small>Governance, capital and RCM industry leadership</small></span></Link>
                </div>
              </li>
            </ul>
            <Link href="#contact" className="nav-cta" onClick={close}>Connect With Us</Link>
          </div>
        </div>
      </nav>
    </GcxScope>
  );
}
