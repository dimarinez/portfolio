import type { ReactNode } from "react";
import styles from "./WorkMap.module.css";

type WorkMapSlug =
  "ugg" | "prana" | "disney" | "there-is-a-light" | "sackcloth";

const captions: Record<WorkMapSlug, string> = {
  ugg: "I developed reusable SFRA features across the Deckers portfolio and turned product requirements into technical plans and acceptance criteria for the delivery team.",
  prana:
    "I worked on both the shopping experience and the tools used to publish and test it, while contributing to the Columbia Sportswear migration to SFRA.",
  disney:
    "I built reusable storefront components and led the Apple Pay integration, validating payment requests and responses with Postman.",
  "there-is-a-light":
    "I modeled these four content types in Payload CMS and connected them to the Next.js site, alongside application, video-submission, and donation workflows.",
  sackcloth:
    "I built a custom Shopify theme with Liquid and JavaScript, using reusable publishing sections to bring product shopping, editorial content, and the brand’s mission into one storefront.",
};

function Registration() {
  return <span className={styles.registration} aria-hidden="true" />;
}

function BoardHeader({
  index,
  label,
  children,
}: {
  index: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <header className={styles.boardHeader}>
      <p className={styles.technical}>
        <Registration /> {index} / {label}
      </p>
      {children}
    </header>
  );
}

function DeckersMap() {
  return (
    <>
      <BoardHeader index="02" label="Deckers / Shared commerce">
        <h2>
          One foundation.
          <br />
          Room for each brand.
        </h2>
      </BoardHeader>
      <div className={styles.deckersDiagram}>
        <p className={styles.technical}>
          Features across the Deckers portfolio
        </p>
        <ol className={styles.featureColumns}>
          <li>
            <span className={styles.ordinal}>01</span>
            <h3>
              StoreConnect
              <br /> pickup
            </h3>
          </li>
          <li>
            <span className={styles.ordinal}>02</span>
            <h3>
              Back-in-stock
              <br /> notifications
            </h3>
          </li>
          <li>
            <span className={styles.ordinal}>03</span>
            <h3>
              TerraCycle
              <br /> features
            </h3>
          </li>
        </ol>
        <div className={styles.platform}>
          <strong>SFRA</strong>
          <p>
            Shared platform.
            <br />
            Reusable implementation.
          </p>
          <span className={styles.platformMark} aria-hidden="true">
            ↗
          </span>
        </div>
        <div className={styles.delivery}>
          <p className={styles.technical}>Making the work clear</p>
          <ol>
            <li>Product requirements</li>
            <li>Technical plans</li>
            <li>Acceptance criteria</li>
          </ol>
        </div>
      </div>
    </>
  );
}

function PranaMap() {
  return (
    <>
      <BoardHeader index="04" label="prAna / Commerce + publishing">
        <h2>
          Two sides of
          <br />
          the storefront.
        </h2>
      </BoardHeader>
      <div className={styles.pranaSpread}>
        <section
          className={styles.shopperSide}
          aria-label="Customer-facing work"
        >
          <p className={styles.technical}>01 / Customer experience</p>
          <h3>
            For the
            <br />
            shopper.
          </h3>
          <ul>
            <li>Shopping tools</li>
            <li>Fit guides</li>
            <li>Editorial experiences</li>
          </ul>
          <span className={styles.spreadGlyph} aria-hidden="true">
            ↗
          </span>
        </section>
        <section
          className={styles.publisherSide}
          aria-label="Publishing and testing work"
        >
          <p className={styles.technical}>02 / Publishing + testing</p>
          <h3>
            For the people
            <br />
            behind the page.
          </h3>
          <ul>
            <li>PHP + AEM publishing tools</li>
            <li>Content updates</li>
            <li>Optimizely experiments</li>
          </ul>
          <span className={styles.spreadGlyph} aria-hidden="true">
            ↗
          </span>
        </section>
      </div>
      <div className={styles.pranaFoundation}>
        <span className={styles.foundationSymbol} aria-hidden="true">
          ↳
        </span>
        <p>
          <strong>A shared commerce foundation</strong>
          <span>Contributed to the Columbia Sportswear migration to SFRA.</span>
        </p>
      </div>
    </>
  );
}

function DisneyMap() {
  return (
    <>
      <BoardHeader index="05" label="Disney / Storefront + payment">
        <h2>
          The screen.
          <br />
          The connection behind it.
        </h2>
      </BoardHeader>
      <div className={styles.disneyPlate}>
        <section
          className={styles.interfaceTrack}
          aria-label="Storefront responsibilities"
        >
          <p className={styles.technical}>
            <span className={styles.ordinal}>01</span> / Storefront
          </p>
          <h3>
            A shared
            <br />
            interface language.
          </h3>
          <div className={styles.componentBars} aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <p>
            Reusable SFRA components.
            <br />
            Shared frontend standards.
          </p>
        </section>
        <section
          className={styles.paymentTrack}
          aria-label="Payment integration responsibilities"
        >
          <p className={styles.technical}>
            <span className={styles.ordinal}>02</span> / Integration
          </p>
          <div className={styles.paymentTitle}>
            <h3>Apple Pay</h3>
            <span>SFRA checkout</span>
          </div>
          <div className={styles.exchange}>
            <span>
              Payment
              <br />
              <strong>requests</strong>
            </span>
            <svg viewBox="0 0 120 66" fill="none" aria-hidden="true">
              <path d="M2 21h112m-17-16 17 16-17 16M118 45H6m17-16L6 45l17 16" />
            </svg>
            <span>
              Payment
              <br />
              <strong>responses</strong>
            </span>
          </div>
          <div className={styles.validation}>
            <Registration />
            <p>
              Validated with <strong>Postman</strong>
            </p>
          </div>
        </section>
      </div>
    </>
  );
}

function FoundationMap() {
  return (
    <>
      <BoardHeader index="08" label="There Is A Light / Content + workflows">
        <h2>
          A structure for
          <br />
          the stories to come.
        </h2>
      </BoardHeader>
      <div className={styles.contentSystem}>
        <section
          className={styles.contentIndex}
          aria-label="Content types modeled in Payload CMS"
        >
          <p className={styles.technical}>Payload CMS / Content models</p>
          <ol>
            {["Programs", "Reports", "Profiles", "Testimonials"].map(
              (name, index) => (
                <li key={name}>
                  <span className={styles.ordinal}>0{index + 1}</span>
                  <h3>{name}</h3>
                  <span className={styles.indexTick} aria-hidden="true" />
                </li>
              ),
            )}
          </ol>
        </section>
        <div className={styles.publicSite}>
          <p className={styles.technical}>Connected to</p>
          <span className={styles.siteArrow} aria-hidden="true">
            ↗
          </span>
          <h3>
            The
            <br /> public
            <br /> site.
          </h3>
          <p className={styles.siteStack}>Built with Next.js</p>
        </div>
      </div>
      <div className={styles.workflowBand}>
        <p className={styles.technical}>Publishing + grant workflows</p>
        <ul>
          <li>Applications</li>
          <li>Video submissions</li>
          <li>Donations</li>
        </ul>
      </div>
    </>
  );
}

function SackclothMap() {
  return (
    <>
      <BoardHeader index="09" label="Sackcloth & Ashes / Custom Shopify theme">
        <h2>
          The product.
          <br />
          The story around it.
        </h2>
      </BoardHeader>
      <div className={styles.sectionComposition}>
        <p className={styles.sectionRail}>
          <span>Reusable</span>
          <span>publishing sections</span>
        </p>
        <div className={styles.editorialSheets}>
          <div className={`${styles.editorialSheet} ${styles.productSheet}`}>
            <span className={styles.ordinal}>01</span>
            <h3>Product.</h3>
            <p>The shopping experience</p>
            <span className={styles.sheetCorner} aria-hidden="true" />
          </div>
          <div className={`${styles.editorialSheet} ${styles.storySheet}`}>
            <span className={styles.ordinal}>02</span>
            <h3>Story.</h3>
            <p>Room for editorial content</p>
            <span className={styles.sheetCorner} aria-hidden="true" />
          </div>
          <div className={`${styles.editorialSheet} ${styles.missionSheet}`}>
            <span className={styles.ordinal}>03</span>
            <h3>Mission.</h3>
            <p>The local-impact message</p>
            <span className={styles.sheetCorner} aria-hidden="true" />
          </div>
        </div>
      </div>
      <div className={styles.themeFoundation}>
        <span>One custom theme</span>
        <strong>Shopify / Liquid + JavaScript</strong>
      </div>
    </>
  );
}

const diagrams: Record<WorkMapSlug, () => ReactNode> = {
  ugg: DeckersMap,
  prana: PranaMap,
  disney: DisneyMap,
  "there-is-a-light": FoundationMap,
  sackcloth: SackclothMap,
};

/** Editorial illustrations of verified contributions, not client architecture. */
export default function WorkMap({
  slug,
  compact = false,
}: {
  slug: string;
  compact?: boolean;
}) {
  if (!Object.hasOwn(diagrams, slug)) return null;
  const mapSlug = slug as WorkMapSlug;
  const Diagram = diagrams[mapSlug];
  const captionId = `${slug}-work-map-caption${compact ? "-compact" : ""}`;

  return (
    <div
      className={`${styles.workMap} ${styles[mapSlug]} ${compact ? styles.compact : ""}`}
    >
      <p className={styles.illustrationLabel}>
        <Registration />
        Illustration of my contribution
      </p>
      <figure className={styles.board} aria-describedby={captionId}>
        <Diagram />
      </figure>
      <p className={styles.caption} id={captionId}>
        {captions[mapSlug]}
      </p>
    </div>
  );
}
