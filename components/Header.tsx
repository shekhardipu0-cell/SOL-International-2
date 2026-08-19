"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About Us" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header>
      <div className="wrap nav">
        <Link href="/" className="logo" onClick={() => setOpen(false)}>
          <span className="logo-3d">
            <span className="logo-3d-stage">
              <img src="/logo.png" alt="SOL International logo" />
            </span>
          </span>
          <span className="logo-word">
            SOL International
            <small>Pvt. Limited &middot; Est. 2007</small>
          </span>
        </Link>

        <nav className="nav-links">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={pathname === l.href ? "active" : ""}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <Link href="/contact" className="nav-cta">
          Request Quote
        </Link>

        <button
          className={`nav-toggle ${open ? "open" : ""}`}
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className={`mobile-panel ${open ? "open" : ""}`}>
        <div className="wrap">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <Link href="/contact" className="btn-primary nav-cta" onClick={() => setOpen(false)}>
            Request Quote
          </Link>
        </div>
      </div>
    </header>
  );
}
