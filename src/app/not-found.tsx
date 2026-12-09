import type { Metadata } from "next";
import Link from "./components/PageLink";
export const metadata: Metadata = {
  title: "A loose end",
  robots: { index: false, follow: false },
};
export default function NotFound() {
  return (
    <main id="main" className="not-found wrap">
      <p className="eyebrow">404 · A loose end</p>
      <h1>
        This piece
        <br />
        doesn’t fit.
      </h1>
      <p>
        I couldn’t find that page. There’s plenty of working material back in
        the portfolio.
      </p>
      <Link className="button button-dark" href="/#work">
        Back to the work <span aria-hidden="true">+</span>
      </Link>
    </main>
  );
}
