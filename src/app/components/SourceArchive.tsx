"use client";

import { useId, useState } from "react";
import ImageInspector from "./ImageInspector";
import styles from "./SourceArchive.module.css";

interface SourceScreen {
  original: string;
  src: string;
  width: number;
  height: number;
  caption: string;
}

/** Supporting evidence loads only when the visitor chooses to open it. */
export default function SourceArchive({
  screens,
}: {
  screens: SourceScreen[];
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <section
      className={styles.archive}
      aria-label="Supporting project material"
    >
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
      >
        <span>
          <span className={styles.eyebrow}>Supporting material</span>
          <span className={styles.title}>Original screens</span>
        </span>
        <span className={styles.action}>
          {open ? "Close" : `View ${screens.length} screens`}
          <span aria-hidden="true">{open ? "−" : "+"}</span>
        </span>
      </button>
      <div id={id} hidden={!open}>
        {open && (
          <div className={styles.screens}>
            <p className={styles.note}>
              Captures from the project, kept here for context. Select a screen
              to inspect the original at full resolution.
            </p>
            {screens.map((screen) => (
              <figure key={screen.original}>
                <ImageInspector
                  originalSrc={screen.original}
                  src={screen.src}
                  width={screen.width}
                  height={screen.height}
                  alt={screen.caption}
                  caption={screen.caption}
                  sizes="(max-width: 760px) 90vw, 85vw"
                />
                <figcaption>{screen.caption}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
      <noscript>
        <ul>
          {screens.map((screen, index) => (
            <li key={screen.original}>
              <a href={screen.original}>Original screen {index + 1}</a>
            </li>
          ))}
        </ul>
      </noscript>
    </section>
  );
}
