"use client";
import Image from "next/image";
import Link from "./PageLink";
import { useState } from "react";
import { usePathname } from "next/navigation";
import BrandSpark from "./BrandSpark";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header
        className="site-header wrap"
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            setOpen(false);
            document.querySelector<HTMLButtonElement>(".menu-toggle")?.focus();
          }
        }}
      >
        <Link
          className="brand"
          href="/"
          aria-label="Dillon Marinez home"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/brand/wordmark.svg"
            alt="Dillon Marinez"
            width={210}
            height={40}
            priority
          />
        </Link>
        <span className="header-note">
          Independent thinking.
          <br />
          Connected systems.
        </span>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
          <span aria-hidden="true">{open ? "−" : "+"}</span>
        </button>
        <nav
          id="main-navigation"
          className={`main-nav ${open ? "is-open" : ""}`}
          aria-label="Main navigation"
        >
          <Link
            href="/#work"
            onClick={() => setOpen(false)}
            aria-current={pathname.startsWith("/work") ? "page" : undefined}
          >
            Work
          </Link>
          <Link href="/#about" onClick={() => setOpen(false)}>
            About
          </Link>
          <a
            href="/Dillon_Marinez_Resume_2026.pdf"
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
          >
            Résumé
          </a>
          <a
            className="nav-contact"
            href="#contact"
            onClick={() => setOpen(false)}
          >
            Let’s talk
            <span className="contact-mark" aria-hidden="true">
              <BrandSpark />
            </span>
          </a>
        </nav>
      </header>
    </>
  );
}
