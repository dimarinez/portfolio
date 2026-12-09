import Image from "next/image";
import Link from "next/link";
import WorkingProof from "./components/WorkingProof";
import { projects, experience } from "./data";

export default function Home() {
  return (
    <main id="main">
      <section className="hero wrap" aria-labelledby="intro-title">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="registration" aria-hidden="true" /> Senior
            full-stack engineer
          </p>
          <h1 id="intro-title">
            Dillon
            <br />
            <span>
              Marinez<span className="name-period">.</span>
            </span>
          </h1>
          <div className="hero-intro">
            <h2>
              The work.
              <br />
              And the workings.
            </h2>
            <p>
              I build the interfaces people use and the systems that make them
              work. 10+ years across commerce, integrations, and shared design
              systems.
            </p>
            <Link className="button button-dark" href="/work/inkfire">
              Explore Inkfire{" "}
              <span className="button-mark" aria-hidden="true">
                +
              </span>
            </Link>
          </div>
          <span className="hero-location">
            Based in California. Built for the real world.
          </span>
        </div>
        <div className="hero-proof">
          <WorkingProof />
        </div>
      </section>
      <section
        id="work"
        className="work-section wrap"
        aria-labelledby="work-title"
      >
        <div className="section-heading">
          <h2 id="work-title">Selected work</h2>
          <p>A few things I’ve helped make work.</p>
        </div>
        <article className="feature-project">
          <div className="feature-heading">
            <div>
              <p className="eyebrow">Inkfire · REN Athletics</p>
              <h3>
                <Link href="/work/inkfire">
                  From roster
                  <br />
                  to ready.
                </Link>
              </h3>
            </div>
            <div className="feature-description">
              <p>
                A production workspace that connects garment artwork,
                personalization, and print-ready output. I led the full-stack
                build.
              </p>
              <Link className="text-link" href="/work/inkfire">
                Inside the project <span aria-hidden="true">+</span>
              </Link>
            </div>
          </div>
          <Link
            href="/work/inkfire"
            className="feature-image"
            aria-label="Explore Inkfire: from roster to ready"
          >
            <Image
              src="/images/inkfire.webp"
              alt="Inkfire’s garment personalization workspace, showing editable jersey artwork beside roster and production controls"
              width={1800}
              height={1125}
              sizes="(max-width: 700px) 100vw, 92vw"
            />
          </Link>
          <div className="project-footnote">
            <span>React / TypeScript / Django / PostgreSQL</span>
            <span>Actual product · Local test data</span>
          </div>
        </article>
        <div className="project-pair">
          <article className="project-card booking-card">
            <Link
              className="project-visual"
              href="/work/pga"
              aria-label="Explore PGA TOUR Superstore: three systems, one appointment"
            >
              <span className="visual-label">
                A lesson.
                <br />A time.
                <br />A place.
              </span>
              <div className="booking-window">
                <Image
                  src="/images/pga-review.webp"
                  alt="PGA TOUR Superstore appointment review with service, store, date, time, and instructor together"
                  width={1000}
                  height={1457}
                  sizes="(max-width: 700px) 90vw, 50vw"
                />
              </div>
              <span className="visual-footer">
                Storefront / React / Scheduling
              </span>
            </Link>
            <div className="project-caption">
              <div>
                <p className="eyebrow">PGA TOUR Superstore</p>
                <h3>
                  <Link href="/work/pga">
                    Three systems.
                    <br />
                    One appointment.
                  </Link>
                </h3>
              </div>
              <span className="project-type">Commerce + integration</span>
            </div>
            <p className="project-summary">
              I led the React booking experience connecting the storefront to
              the scheduling service.
            </p>
          </article>
          <article className="project-card groove-card">
            <Link
              className="project-visual"
              href="/work/groove-motive"
              aria-label="Explore Groove Motive Records: a catalogue you can enter"
            >
              <Image
                src="/images/groove.webp"
                alt="Groove Motive Records’ immersive listening gallery and music-led visual identity"
                fill
                sizes="(max-width: 700px) 90vw, 42vw"
              />
              <span className="groove-sticker">
                Sound
                <br />
                has a place.
              </span>
            </Link>
            <div className="project-caption">
              <div>
                <p className="eyebrow">Groove Motive Records</p>
                <h3>
                  <Link href="/work/groove-motive">
                    A catalogue
                    <br />
                    you can enter.
                  </Link>
                </h3>
              </div>
              <span className="project-type">Design + development</span>
            </div>
            <p className="project-summary">
              I designed and built a record label’s site, including a WebGL
              listening room.
            </p>
          </article>
        </div>
        <article className="system-project">
          <div className="system-copy">
            <p className="eyebrow">ASICS · Shared interface patterns</p>
            <h3>
              <Link href="/work/asics">
                Regional content.
                <br />
                Common ground.
              </Link>
            </h3>
            <p>
              I built reusable forms that connect regional content to consistent
              interface and validation patterns.
            </p>
            <Link className="text-link" href="/work/asics">
              Explore the form system <span aria-hidden="true">+</span>
            </Link>
          </div>
          <Link
            href="/work/asics"
            className="system-art"
            aria-label="Explore the ASICS form system"
          >
            <span className="system-tag">
              Contact / Warranty / Regional content
            </span>
            <Image
              src="/images/asics.webp"
              alt="ASICS contact form with shared field and validation patterns"
              width={1800}
              height={841}
              sizes="(max-width: 700px) 90vw, 55vw"
            />
          </Link>
        </article>
        <details className="work-archive">
          <summary>
            <span>More from the archive</span>
            <span className="archive-plus" aria-hidden="true">
              +
            </span>
          </summary>
          {projects
            .filter(
              (p) =>
                !["inkfire", "pga", "groove-motive", "asics"].includes(p.id),
            )
            .map((p) => (
              <Link className="archive-row" key={p.id} href={`/work/${p.id}`}>
                <span>{p.name}</span>
                <span>{p.role}</span>
                <span>{p.year}</span>
              </Link>
            ))}
        </details>
      </section>
      <section
        id="about"
        className="about-section"
        aria-labelledby="about-title"
      >
        <div className="wrap about-grid">
          <div>
            <p className="eyebrow">A little context</p>
            <h2 id="about-title">
              I like the part
              <br />
              where it all
              <br />
              <em>comes together.</em>
            </h2>
            <div className="about-monogram" aria-hidden="true">
              <Image src="/brand/mark.svg" alt="" width={108} height={96} />
            </div>
          </div>
          <div className="about-copy">
            <p className="large-copy">
              The interface is where a whole system becomes someone’s
              experience. That’s the part I care about.
            </p>
            <p>
              I’m a senior full-stack engineer with more than a decade of
              experience. I’ve led commerce teams, connected storefronts to
              external services, and built tools for people doing detailed,
              demanding work.
            </p>
            <p>
              I move between design and engineering: working through the
              interaction, shaping reusable components, and following the data
              far enough to understand what the screen needs to get right.
            </p>
            <p>
              I value a clear explanation as much as a clean implementation. The
              best solution is one the next person can understand and keep
              building on.
            </p>
            <a
              className="text-link"
              href="/Dillon_Marinez_Resume_2026.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Read my résumé <span aria-hidden="true">+</span>
            </a>
          </div>
          <div className="experience-table">
            <p className="eyebrow">Where I’ve worked</p>
            {experience.map((item) => (
              <div className="experience-row" key={item.company}>
                <span>{item.company}</span>
                <span>{item.role}</span>
                <span>{item.years.replace("NOW", "Now")}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
