"use client";

import { useId, useState } from "react";
import styles from "./FormStudy.module.css";

const examples = {
  contact: {
    name: "Contact",
    title: "How can we help?",
    prompt: "Tell us what you need.",
    field: "Subject",
    value: "A question about my order",
    note: "The request starts with a subject.",
    index: "01",
  },
  warranty: {
    name: "Warranty",
    title: "Tell us about the product.",
    prompt: "Describe the issue you’re experiencing.",
    field: "Product",
    value: "The item I need help with",
    note: "The request starts with product context.",
    index: "02",
  },
} as const;

type Example = keyof typeof examples;

/** An original explanatory model; this is not ASICS production form code. */
export default function FormStudy() {
  const [example, setExample] = useState<Example>("contact");
  const id = useId();
  const selected = examples[example];

  return (
    <figure className={styles.study}>
      <div className={styles.topline}>
        <p>
          <span className={styles.registration} aria-hidden="true" />
          Interactive illustration · example content
        </p>
        <span className={styles.folio}>ASICS / Shared forms</span>
      </div>

      <div className={styles.composition}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>The part that changes</p>
          <h2>
            Content varies.
            <br />
            The pattern holds.
          </h2>
          <p className={styles.intro}>
            I connected regional content to shared components and validation.
            Switch the example to see that separation.
          </p>

          <div className={styles.source}>
            <p className={styles.sourceLabel}>Contentstack</p>
            <p>Regional copy &amp; content</p>
            <span aria-hidden="true">↗</span>
          </div>
          <p className={styles.status} role="status">
            {selected.name} example. {selected.note} The shared fields stay in
            place.
          </p>
        </div>

        <div className={styles.example} id={`${id}-example`}>
          <div
            className={styles.switch}
            role="group"
            aria-label="Choose a form example"
          >
            {(Object.keys(examples) as Example[]).map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={example === key}
                aria-controls={`${id}-example`}
                onClick={() => setExample(key)}
              >
                <span>{examples[key].index}</span>
                {examples[key].name}
              </button>
            ))}
          </div>

          <div className={styles.exampleHeader}>
            <span>Example {selected.index}</span>
            <span>Content layer</span>
          </div>
          <div className={styles.variable}>
            <h3>{selected.title}</h3>
            <p>{selected.prompt}</p>
            <dl className={styles.contextField}>
              <dt>{selected.field}</dt>
              <dd>{selected.value}</dd>
            </dl>
          </div>

          <div className={styles.shared}>
            <div className={styles.sharedHeading}>
              <p>Shared fields</p>
              <span aria-hidden="true">=</span>
            </div>
            <dl>
              <div>
                <dt>Name</dt>
                <dd>Customer details</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>Contact details</dd>
              </div>
              <div>
                <dt>Message</dt>
                <dd>The request</dd>
              </div>
            </dl>
          </div>
          <div className={styles.foundation}>
            <span className={styles.foundationMark} aria-hidden="true">
              ↳
            </span>
            <div>
              <strong>One interface foundation</strong>
              <p>Next.js · Material UI · shared validation</p>
            </div>
          </div>
        </div>
      </div>

      <figcaption>
        I made this illustration for the portfolio to explain the shared-pattern
        approach. The example copy and field combinations are illustrative; they
        don’t represent a specific market’s production form.
      </figcaption>
    </figure>
  );
}
