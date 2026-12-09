import type { Metadata } from "next";
import Link from "../../components/PageLink";
import { notFound } from "next/navigation";
import { projects } from "../../data";
import { caseStudies } from "../../case-studies";
import { imageManifest } from "../../image-manifest";
import WorkingProof from "../../components/WorkingProof";
import ImageInspector from "../../components/ImageInspector";
import SourceArchive from "../../components/SourceArchive";
import BookingStudy from "../../components/BookingStudy";
import FormStudy from "../../components/FormStudy";
import WorkMap from "../../components/WorkMap";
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
  const sourceScreens = [
    ...new Set([
      heroImage,
      ...gallery,
      ...(slug === "pga"
        ? ["/projects/pga-2.png", "/projects/pga-3.png", "/projects/pga-5.png"]
        : []),
    ]),
  ];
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
          <h1 data-project-title={slug}>{study?.title || project.name}</h1>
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
        <div
          className="case-artifact"
          data-project-artwork={slug === "inkfire" ? undefined : slug}
        >
          {slug === "inkfire" ? (
            <section
              className="proof-section case-proof-opening"
              aria-labelledby="proof-title"
            >
              <div className="proof-section-inner">
                <div className="proof-intro">
                  <p className="eyebrow">An interactive illustration</p>
                  <h2 id="proof-title">
                    One change.
                    <br />
                    Both views.
                  </h2>
                  <p>
                    Change the name or number. Switch to Pattern to expose the
                    placement guides. The same details drive both views.
                  </p>
                  <p>
                    I built this reconstruction for the portfolio to explain the
                    relationship between artwork and production data. Original
                    project screens are available below.
                  </p>
                </div>
                <div data-project-artwork="inkfire">
                  <WorkingProof expanded />
                </div>
              </div>
            </section>
          ) : slug === "pga" ? (
            <BookingStudy />
          ) : slug === "asics" ? (
            <FormStudy />
          ) : slug === "groove-motive" ? (
            <ProjectFigure
              src={heroImage}
              caption={captionFor(heroImage)}
              feature
              priority
            />
          ) : (
            <WorkMap slug={slug} />
          )}
        </div>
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
        <SourceArchive
          screens={sourceScreens.map((src) => ({
            original: src,
            src: imageManifest[src].src,
            width: imageManifest[src].width,
            height: imageManifest[src].height,
            caption: captionFor(src),
          }))}
        />
        <nav className="case-next" aria-label="Next project">
          <div>
            <p className="eyebrow">Keep looking · {next.name}</p>
            <h2 data-project-title={next.id}>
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
