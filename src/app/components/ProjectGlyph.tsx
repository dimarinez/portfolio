import styles from "./ProjectGlyph.module.css";

/** Editorial diagrams for the work index, not recovered client interfaces. */
export default function ProjectGlyph({
  kind,
}: {
  kind: "inkfire" | "booking" | "forms";
}) {
  if (kind === "booking") {
    return (
      <div className={styles.booking}>
        <span className={styles.overline}>A connected appointment</span>
        <ol>
          {[
            "Choose a service",
            "Find a time",
            "Review the details",
            "Booking confirmed",
          ].map((step, i) => (
            <li key={step}>
              <span>0{i + 1}</span>
              <span>{step}</span>
              <span aria-hidden="true">{i === 3 ? "↗" : "↓"}</span>
            </li>
          ))}
        </ol>
        <span className={styles.foot}>Storefront / React / Scheduling</span>
      </div>
    );
  }
  if (kind === "forms") {
    return (
      <div className={styles.forms}>
        <span className={styles.overline}>Content changes. Patterns stay.</span>
        <div className={styles.variants}>
          <span>Contact</span>
          <span>Warranty</span>
        </div>
        <div className={styles.connector} aria-hidden="true" />
        <div className={styles.shared}>
          <span>01</span>
          <span>Shared interface</span>
          <span aria-hidden="true">+</span>
        </div>
        <div className={styles.shared}>
          <span>02</span>
          <span>Shared validation</span>
          <span aria-hidden="true">+</span>
        </div>
        <span className={styles.foot}>One foundation. Regional content.</span>
      </div>
    );
  }
  return (
    <div className={styles.inkfire}>
      <div className={styles.masthead}>
        <span className={styles.overline}>
          From player details to production
        </span>
        <span>Illustrative study / 01</span>
      </div>
      <div className={styles.assembly}>
        <div className={styles.data}>
          <span className={styles.overline}>Personalization</span>
          <strong>MARINEZ</strong>
          <span className={styles.number}>08</span>
          <span className={styles.size}>Name / Number / Placement</span>
        </div>
        <svg
          className={styles.jersey}
          viewBox="150 30 300 410"
          role="img"
          aria-label="Illustrative jersey personalized for Marinez, number 08"
        >
          <path
            d="M205 67L249 49Q275 77 300 77Q325 77 351 49L395 67Q383 139 422 180L403 405H197L178 180Q217 139 205 67Z"
            fill="var(--ink)"
          />
          <path
            d="M197 325H403M195 341H405M193 357H407"
            stroke="var(--acid)"
            strokeWidth="6"
          />
          <text
            x="300"
            y="160"
            textAnchor="middle"
            fill="var(--paper)"
            fontSize="25"
            letterSpacing="2"
          >
            MARINEZ
          </text>
          <text
            x="300"
            y="286"
            textAnchor="middle"
            fill="var(--acid)"
            fontSize="120"
            letterSpacing="-8"
          >
            08
          </text>
          <path
            d="M165 175H435M300 35V425"
            stroke="var(--orange)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <path
            d="M156 40H174M165 31V49M426 418H444M435 409V427"
            stroke="var(--ink)"
          />
        </svg>
        <div className={styles.outputs}>
          <span className={styles.overline}>Production previews</span>
          <div>
            <span>SVG</span>
            <span aria-hidden="true">↗</span>
          </div>
          <div>
            <span>PDF</span>
            <span aria-hidden="true">↗</span>
          </div>
          <p>
            The artwork and its data,
            <br />
            kept together.
          </p>
        </div>
      </div>
    </div>
  );
}
