"use client";

import { useId, useLayoutEffect, useRef, useState } from "react";
import styles from "./WorkingProof.module.css";

type View = "garment" | "pattern";

const jersey =
  "M205 67 L249 49 Q275 77 300 77 Q325 77 351 49 L395 67 Q383 139 422 180 L403 405 L197 405 L178 180 Q217 139 205 67 Z";
const nameSegments =
  typeof Intl.Segmenter === "function"
    ? new Intl.Segmenter(undefined, { granularity: "grapheme" })
    : null;

function personalizeName(value: string) {
  const uppercase = value.toUpperCase();
  const segments = nameSegments
    ? Array.from(nameSegments.segment(uppercase), ({ segment }) => segment)
    : Array.from(uppercase);
  return segments.slice(0, 14).join("");
}

/** A portfolio study of template-driven personalization, not Inkfire production code. */
export default function WorkingProof({
  expanded = false,
}: {
  expanded?: boolean;
}) {
  const [name, setName] = useState("MARINEZ");
  const [number, setNumber] = useState("08");
  const [view, setView] = useState<View>("garment");
  const [saved, setSaved] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);
  const nameRef = useRef<SVGTextElement>(null);
  const id = useId().replace(/:/g, "");
  const displayName = name.trim() || "YOUR NAME";
  const displayNumber = number || "00";

  useLayoutEffect(() => {
    const lettering = nameRef.current;
    if (!lettering) return;
    // Measure the actual fallback glyphs, including non-Latin names and emoji.
    // Only compress when needed; short names retain their natural letterforms.
    lettering.removeAttribute("textLength");
    lettering.removeAttribute("transform");
    const naturalWidth = lettering.getComputedTextLength();
    if (naturalWidth > 160) {
      // A geometric transform also works in standalone SVG renderers that ignore
      // textLength/lengthAdjust. Scale around the placement's centerline.
      const horizontalScale = (160 / naturalWidth).toFixed(6);
      lettering.setAttribute(
        "transform",
        `translate(300 0) scale(${horizontalScale} 1) translate(-300 0)`,
      );
    }
  }, [displayName]);

  function saveProof() {
    const svg = svgRef.current;
    if (!svg) return;
    const clone = svg.cloneNode(true) as SVGSVGElement;
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    clone.setAttribute("width", "1200");
    clone.setAttribute("height", "920");
    // Make the downloaded, editable SVG independent of the portfolio stylesheet.
    clone.removeAttribute("class");
    clone
      .querySelectorAll("[class]")
      .forEach((element) => element.removeAttribute("class"));
    clone
      .querySelector("[data-garment]")
      ?.setAttribute(
        "transform",
        view === "garment"
          ? "rotate(-8 300 230) translate(-6 4)"
          : "translate(0 0)",
      );
    clone
      .querySelector("[data-guides]")
      ?.setAttribute("opacity", view === "pattern" ? "1" : "0");
    clone
      .querySelector("[data-guide-labels]")
      ?.setAttribute("opacity", view === "pattern" ? "1" : "0");
    const backdrop = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "rect",
    );
    backdrop.setAttribute("width", "600");
    backdrop.setAttribute("height", "460");
    backdrop.setAttribute("fill", view === "pattern" ? "#e3e6dd" : "#d9f275");
    clone.prepend(backdrop);
    const blob = new Blob(
      [
        "<!-- Dillon Marinez / Inkfire illustrative reconstruction. Not production artwork. -->\n",
        new XMLSerializer().serializeToString(clone),
      ],
      { type: "image/svg+xml;charset=utf-8" },
    );
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    const filename =
      displayName
        .normalize("NFKD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || "personalized";
    link.download = `dillon-marinez-${filename}-${displayNumber}-study.svg`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setSaved(true);
  }

  return (
    <section
      className={`${styles.proof} ${expanded ? styles.expanded : ""}`}
      aria-label="Interactive Inkfire personalization study"
    >
      <div className={styles.topline}>
        <span className={styles.studyLabel}>
          <span className={styles.registration} aria-hidden="true" /> Live
          working proof
        </span>
        <div
          className={styles.viewSwitch}
          role="group"
          aria-label="Artwork view"
        >
          <button
            type="button"
            aria-pressed={view === "garment"}
            onClick={() => {
              setView("garment");
              setSaved(false);
            }}
          >
            Garment
          </button>
          <button
            type="button"
            aria-pressed={view === "pattern"}
            onClick={() => {
              setView("pattern");
              setSaved(false);
            }}
          >
            Pattern
          </button>
        </div>
      </div>

      <div
        className={`${styles.stage} ${view === "pattern" ? styles.pattern : ""}`}
      >
        <div className={styles.stageNote} aria-hidden="true">
          <span>INKFIRE</span>
          <span>
            {view === "pattern" ? "PLACEMENT / DATA" : "ARTWORK / LIVE"}
          </span>
        </div>
        <svg
          ref={svgRef}
          className={styles.artwork}
          viewBox="0 0 600 460"
          role="img"
          aria-label={`${displayName}, number ${displayNumber}. ${view === "pattern" ? "Pattern with placement guides." : "Personalized basketball jersey."}`}
        >
          <title>Inkfire — illustrative reconstruction</title>
          <defs>
            <clipPath id={`jersey-${id}`}>
              <path d={jersey} />
            </clipPath>
          </defs>
          <g fill="none" stroke="#20211e" strokeWidth="1" opacity=".28">
            <path d="M24 38h20m-10-10v20M556 38h20m-10-10v20M24 430h20m-10-10v20M556 430h20m-10-10v20" />
          </g>
          <g className={styles.garment} data-garment="true">
            <path d={jersey} fill="#20211e" stroke="#20211e" strokeWidth="2" />
            <g clipPath={`url(#jersey-${id})`}>
              <path d="M176 301L241 405H205L164 338Z" fill="#f1f2ec" />
              <path d="M164 272L249 405H263L164 252Z" fill="#fa4b2b" />
              <path d="M425 301L360 405H397L438 338Z" fill="#f1f2ec" />
              <path d="M437 272L352 405H338L437 252Z" fill="#fa4b2b" />
              <path
                d="M208 70Q221 139 187 179M392 70Q379 139 413 179"
                stroke="#d9f275"
                strokeWidth="5"
                fill="none"
              />
              <path
                d="M249 49Q275 77 300 77Q325 77 351 49"
                stroke="#d9f275"
                strokeWidth="12"
                fill="none"
              />
              <path
                d="M249 49Q275 77 300 77Q325 77 351 49"
                stroke="#20211e"
                strokeWidth="4"
                fill="none"
              />
              <path
                d="M195 395H405"
                stroke="#f1f2ec"
                strokeOpacity=".35"
                fill="none"
              />
              <text
                ref={nameRef}
                x="300"
                y="151"
                fill="#f1f2ec"
                textAnchor="middle"
                fontFamily="Helvetica, Arial, sans-serif"
                fontSize="25"
                fontWeight="700"
                letterSpacing="3"
              >
                {displayName}
              </text>
              <text
                x="295"
                y="290"
                fill="#d9f275"
                textAnchor="middle"
                fontFamily="Arial, Helvetica, sans-serif"
                fontSize="150"
                fontWeight="900"
                letterSpacing="-11"
              >
                {displayNumber}
              </text>
              <path d="M284 345h32m-32 5h20" stroke="#d9f275" strokeWidth="2" />
              <text
                x="300"
                y="370"
                fill="#f1f2ec"
                textAnchor="middle"
                fontFamily="monospace"
                fontSize="8"
                letterSpacing="1.5"
              >
                WORKING PROOF
              </text>
            </g>
            <g
              className={styles.guides}
              data-guides="true"
              fill="none"
              stroke="#fa4b2b"
              strokeWidth="1"
            >
              <path
                d="M300 23V433M153 167H447M160 310H440"
                strokeDasharray="4 5"
              />
              <rect x="217" y="117" width="166" height="45" />
              <rect x="212" y="174" width="176" height="136" />
              <path d="M217 117h-61M212 310h-56M388 174h55M403 405h40M438 174v231m-4-231h8m-8 231h8M164 117v193m-4-193h8m-8 193h8" />
              <circle cx="300" cy="242" r="5" />
              <path d="M290 242h20M300 232v20" />
            </g>
          </g>
          <g
            className={styles.guideLabels}
            data-guide-labels="true"
            fill="#20211e"
            fontFamily="monospace"
            fontSize="10"
            letterSpacing="1"
          >
            <text x="88" y="114">
              NAME
            </text>
            <text x="88" y="127">
              BOUNDARY
            </text>
            <text x="451" y="284">
              PRINT
            </text>
            <text x="451" y="297">
              AREA
            </text>
            <text x="306" y="440">
              CENTERLINE
            </text>
          </g>
        </svg>
        <div className={styles.stageCaption}>
          <span>
            {view === "pattern"
              ? "Same data. Under the surface."
              : "One name. Every placement."}
          </span>
          <span className={styles.materialCode} aria-hidden="true">
            {view === "pattern" ? "PATTERN VIEW" : "FRONT VIEW"}
          </span>
        </div>
      </div>

      <div className={styles.controls}>
        <div className={styles.field}>
          <label htmlFor={`name-${id}`}>Player name</label>
          <input
            id={`name-${id}`}
            type="text"
            value={name}
            aria-label="Player name, fourteen characters maximum"
            autoComplete="off"
            spellCheck={false}
            onChange={(event) => {
              setName(personalizeName(event.target.value));
              setSaved(false);
            }}
          />
        </div>
        <div className={`${styles.field} ${styles.numberField}`}>
          <label htmlFor={`number-${id}`}>Number</label>
          <input
            id={`number-${id}`}
            type="text"
            inputMode="numeric"
            value={number}
            maxLength={2}
            autoComplete="off"
            aria-label="Player number, two digits maximum"
            onChange={(event) => {
              setNumber(event.target.value.replace(/[^0-9]/g, "").slice(0, 2));
              setSaved(false);
            }}
          />
        </div>
        <button type="button" className={styles.save} onClick={saveProof}>
          {saved ? "Saved" : "Save SVG"}
          <span aria-hidden="true">{saved ? "✓" : "+"}</span>
        </button>
      </div>
      <div className={styles.bottomline}>
        <p>Illustrative reconstruction · Inkfire</p>
        <p role="status" className={styles.status}>
          {saved
            ? "Your editable study is saved."
            : view === "pattern"
              ? "A template gives changing data a place."
              : "Change a name. The artwork follows."}
        </p>
      </div>
    </section>
  );
}
