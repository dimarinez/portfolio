import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../../data";
import { caseStudies } from "../../case-studies";
import { imageManifest } from "../../image-manifest";
import WorkingProof from "../../components/WorkingProof";
import ImageInspector from "../../components/ImageInspector";
import { projectPresentation } from "../../project-presentation";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.id }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((project) => project.id === slug);
  if (!project) return { title: "Project not found", robots: { index: false } };
  const study = caseStudies[slug];
  const title = `${project.name} — ${study?.title || "Selected work"}`;
  const description = study?.premise || project.overview;
  return {
    title,
    description,
    alternates: { canonical: `/work/${slug}` },
    openGraph: {
      title,
      description,
      url: `/work/${slug}`,
      images: [
        {
          url: `/brand/projects/${slug}.png`,
          width: 1200,
          height: 630,
          alt: `${project.name} — ${study?.title || "Selected work"} by Dillon Marinez`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`/brand/projects/${slug}.png`],
    },
  };
}

function ProjectFigure({
  src,
  caption,
  feature = false,
  priority = false,
  paired = false,
}: {
  src: string;
  caption: string;
  feature?: boolean;
  priority?: boolean;
  paired?: boolean;
}) {
  const image = imageManifest[src];
  return (
    <figure className={`case-image ${feature ? "case-image-feature" : ""}`}>
      <ImageInspector
        originalSrc={src}
        src={image?.src || src}
        alt={caption}
        caption={caption}
        width={image?.width || 1600}
        height={image?.height || 1000}
        priority={priority}
        sizes={paired ? "(max-width: 760px) 90vw, 45vw" : "90vw"}
      />
      <figcaption>
        <p>{caption}</p>
      </figcaption>
    </figure>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((project) => project.id === slug);
  if (!project) notFound();
  const study = caseStudies[slug];
  const presentation = projectPresentation[slug];
  const heroImage = presentation?.hero || project.galleryImages[0];
  const gallery =
    presentation?.gallery ||
    project.galleryImages.filter((src) => src !== heroImage);
  const paired = presentation?.layout === "paired";
  const next = projects.find(
    (p) => p.id === (presentation?.next || "inkfire"),
  )!;
  const captionFor = (src: string) =>
    study?.captions[src] ||
    `${project.name} — ${src.includes("screenshots") ? "storefront overview" : "interface detail"}. ${project.credit}`;
  return (
    <main id="main" className={`case-page case-${slug}`}>
      <div className="wrap">
        <header className="case-header">
          <div className="case-breadcrumb">
            <Link href="/#work">All selected work</Link>
            <span>
              {project.category === "Flagship / Enterprise"
                ? "Product + engineering"
                : "Independent practice"}
            </span>
          </div>
          <p className="eyebrow">{project.name}</p>
          <h1>{study?.title || project.name}</h1>
          <div className="case-intro">
            <p className="case-premise">{study?.premise || project.overview}</p>
            <div className="case-role">
              <span className="eyebrow">My role</span>
              <p>{project.role}</p>
              <p>{project.context}</p>
            </div>
          </div>
          <p className="case-credit">
            {project.credit}
            {["pga", "asics", "disney"].includes(slug)
              ? " Dates reflect my time with Capgemini."
              : ""}
          </p>
        </header>
        <ProjectFigure
          src={heroImage}
          caption={captionFor(heroImage)}
          feature
          priority
        />
        <dl className="case-meta case-facts">
          <div>
            <dt>Project</dt>
            <dd>{project.name}</dd>
          </div>
          <div>
            <dt>With</dt>
            <dd>{project.context}</dd>
          </div>
          <div>
            <dt>Built with</dt>
            <dd>{project.stack.join(", ")}</dd>
          </div>
          <div>
            <dt>Period</dt>
            <dd>{project.year}</dd>
          </div>
        </dl>
        <section className="case-story" aria-labelledby="problem-title">
          <p className="eyebrow">The work in context</p>
          <div>
            <h2 id="problem-title">{study?.shortTitle || project.overview}</h2>
            <p>{study?.problem || project.outcome}</p>
            <ul className="contributions" aria-label="My contributions">
              {project.contributions.map((contribution) => (
                <li key={contribution}>{contribution}</li>
              ))}
            </ul>
          </div>
        </section>
        {study && (
          <section
            className="case-story case-decision"
            aria-labelledby="decision-title"
          >
            <p className="eyebrow decision-label">
              <span className="registration" aria-hidden="true" /> My approach
            </p>
            <div>
              <h2 id="decision-title">{study.decisionTitle}</h2>
              <p>{study.decision}</p>
            </div>
          </section>
        )}
        {slug === "inkfire" && (
          <section className="proof-section" aria-labelledby="proof-title">
            <div className="proof-section-inner">
              <div className="proof-intro">
                <p className="eyebrow">A working illustration</p>
                <h2 id="proof-title">
                  The design changes.
                  <br />
                  The connection stays.
                </h2>
                <p>
                  Change the name or number. Switch to Pattern to expose the
                  placement guides. The same details drive both views.
                </p>
                <p>
                  I built this small reconstruction for the portfolio to make
                  that relationship tangible. The product screenshots above and
                  below show the actual Inkfire workspace.
                </p>
              </div>
              <WorkingProof expanded />
            </div>
          </section>
        )}
        {slug === "pga" && (
          <div className="flow-strip" aria-label="Booking sequence">
            {[
              { src: "/projects/pga-2.png", name: "Choose a service" },
              { src: "/projects/pga-3.png", name: "Find a date" },
              { src: "/projects/pga-5.png", name: "Appointment confirmed" },
            ].map((step) => (
              <div key={step.src} className="flow-step">
                <h3>{step.name}</h3>
                <ImageInspector
                  originalSrc={step.src}
                  caption={captionFor(step.src)}
                  src={
                    step.src.endsWith("pga-5.png")
                      ? "/images/pga-confirm.webp"
                      : imageManifest[step.src].src
                  }
                  alt={captionFor(step.src)}
                  width={
                    step.src.endsWith("pga-5.png")
                      ? 1000
                      : imageManifest[step.src].width
                  }
                  height={
                    step.src.endsWith("pga-5.png")
                      ? 876
                      : imageManifest[step.src].height
                  }
                  className={
                    step.src.endsWith("pga-5.png")
                      ? "confirmation-crop"
                      : undefined
                  }
                  sizes="(max-width: 760px) 90vw, 30vw"
                />
              </div>
            ))}
          </div>
        )}
        {slug === "asics" && (
          <div
            className="case-system-diagram"
            aria-label="Form system responsibilities"
          >
            <div>
              <h3>Content</h3>
              <p>Regional copy and content, managed in Contentstack.</p>
            </div>
            <div>
              <h3>Interface</h3>
              <p>
                Reusable form components built with Next.js and Material UI.
              </p>
            </div>
            <div>
              <h3>Behavior</h3>
              <p>
                Shared validation and interaction patterns across the forms.
              </p>
            </div>
          </div>
        )}
        <div className={`case-gallery ${paired ? "case-gallery-two" : ""}`}>
          {gallery.map((src) => (
            <ProjectFigure
              src={src}
              key={src}
              caption={captionFor(src)}
              paired={paired}
            />
          ))}
        </div>
        <section
          className="case-story case-result"
          aria-labelledby="outcome-title"
        >
          <p className="eyebrow">What changed</p>
          <div>
            <h2 id="outcome-title">
              {presentation?.outcome || "What the work made possible."}
            </h2>
            <p>{study?.result || project.outcome}</p>
            {project.url && (
              <a
                className="text-link"
                href={project.url}
                target="_blank"
                rel="noreferrer"
              >
                Visit the live project <span aria-hidden="true">+</span>
              </a>
            )}
          </div>
        </section>
        <nav className="case-next" aria-label="Next project">
          <div>
            <p className="eyebrow">Keep looking · {next.name}</p>
            <h2>
              <Link href={`/work/${next.id}`}>
                {caseStudies[next.id]?.title}
              </Link>
            </h2>
          </div>
          <Link className="button button-dark" href={`/work/${next.id}`}>
            Explore project <span aria-hidden="true">+</span>
          </Link>
        </nav>
      </div>
    </main>
  );
}
