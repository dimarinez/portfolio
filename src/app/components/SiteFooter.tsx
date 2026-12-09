import Image from "next/image";
import Link from "./PageLink";
import BrandSpark from "./BrandSpark";
export default function SiteFooter() {
  return (
    <footer id="contact" className="contact-section">
      <div className="wrap">
        <div className="contact-intro">
          <p className="eyebrow">Have something in mind?</p>
          <p>
            A product, a team, a difficult problem.
            <br />
            I’d like to hear about it.
          </p>
        </div>
        <a className="contact-title" href="mailto:dillonmarinez@gmail.com">
          Let’s make
          <br />
          <span>it work.</span>
          <span className="contact-spark" aria-hidden="true">
            <BrandSpark />
          </span>
        </a>
        <div className="contact-links">
          <a href="mailto:dillonmarinez@gmail.com">dillonmarinez@gmail.com</a>
          <div>
            <a
              href="https://www.linkedin.com/in/dillon-marinez-9810b6114/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/dimarinez/"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a href="/Dillon_Marinez_Resume_2026.pdf" download>
              Download résumé
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <Link href="/" aria-label="Dillon Marinez home">
            <Image
              src="/brand/wordmark.svg"
              alt="Dillon Marinez"
              width={190}
              height={36}
            />
          </Link>
          <span>Thought through. Built by hand.</span>
          <span>© {new Date().getFullYear()} Dillon Marinez</span>
        </div>
      </div>
    </footer>
  );
}
