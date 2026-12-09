"use client";

import Image from "next/image";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import styles from "./ImageInspector.module.css";

interface ImageInspectorProps {
  originalSrc: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}

type ImageScale = "fit" | "detail" | "actual";

/** Keeps the original artifact close to its case study, loading it on demand. */
export default function ImageInspector({
  originalSrc,
  src,
  width,
  height,
  alt,
  caption,
  priority = false,
  sizes = "(max-width: 760px) 100vw, 90vw",
  className,
}: ImageInspectorProps) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const originalImage = useRef<HTMLImageElement>(null);
  const [open, setOpen] = useState(false);
  const [scale, setScale] = useState<ImageScale>("fit");
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!open) return;
    const element = dialog.current;
    if (!element) return;
    const previousOverflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
      if (element.open) element.close();
    };
  }, [open]);

  useLayoutEffect(() => {
    const element = viewport.current;
    const image = originalImage.current;
    if (!loaded || !element || !image) return;

    const positionImage = () => {
      image.style.width =
        scale === "detail"
          ? `${Math.min(image.naturalWidth, Math.max(element.clientWidth * 2, 1200))}px`
          : "";
      element.scrollTo({
        top:
          scale === "fit"
            ? 0
            : Math.max(0, (element.scrollHeight - element.clientHeight) / 2),
        left:
          scale === "fit"
            ? 0
            : Math.max(0, (element.scrollWidth - element.clientWidth) / 2),
        behavior: "instant",
      });
    };
    positionImage();
    // Keep the detail crop useful when a phone changes orientation.
    const observer = new ResizeObserver(positionImage);
    observer.observe(element);
    return () => observer.disconnect();
  }, [scale, loaded]);

  const close = () => {
    dialog.current?.close();
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  };

  const changeScale = (next: ImageScale) => {
    setScale(next);
    if (next === "fit") {
      viewport.current?.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  };

  const preview = (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      priority={priority}
      quality={95}
    />
  );

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className={`${styles.trigger}${className ? ` ${className}` : ""}`}
        aria-label={`Inspect image: ${alt}`}
        aria-haspopup="dialog"
        aria-controls={id}
        onClick={() => {
          setScale("fit");
          setLoaded(false);
          setFailed(false);
          setOpen(true);
        }}
      >
        {preview}
        <span className={styles.affordance} aria-hidden="true">
          Inspect <span>↗</span>
        </span>
      </button>
      <dialog
        ref={dialog}
        id={id}
        className={styles.dialog}
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-caption`}
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        {open && (
          <div className={styles.panel}>
            <div className={styles.toolbar}>
              <h2 id={`${id}-title`}>A closer look.</h2>
              <div className={styles.actions}>
                <div
                  className={styles.scale}
                  role="group"
                  aria-label="Image scale"
                >
                  <button
                    type="button"
                    aria-pressed={scale === "fit"}
                    onClick={() => changeScale("fit")}
                  >
                    Fit
                  </button>
                  <button
                    type="button"
                    aria-pressed={scale === "detail"}
                    onClick={() => changeScale("detail")}
                  >
                    Detail
                  </button>
                  <button
                    type="button"
                    aria-label="Actual size (1:1)"
                    aria-pressed={scale === "actual"}
                    onClick={() => changeScale("actual")}
                  >
                    1:1
                  </button>
                </div>
                <button
                  type="button"
                  className={styles.close}
                  onClick={close}
                  autoFocus
                >
                  Close <span aria-hidden="true">×</span>
                </button>
              </div>
            </div>
            <div
              ref={viewport}
              className={`${styles.viewport}${scale !== "fit" ? ` ${styles.zoomed}` : ""}`}
              tabIndex={0}
              role="region"
              aria-label={
                scale === "fit"
                  ? "Image preview"
                  : `${scale === "detail" ? "Image detail" : "Full-size image"}. Scroll to explore.`
              }
            >
              {!loaded && !failed && (
                <p className={styles.status} role="status">
                  Loading the original artifact…
                </p>
              )}
              {failed ? (
                <p className={styles.status} role="status">
                  The image could not be loaded.{" "}
                  <a href={originalSrc} target="_blank" rel="noreferrer">
                    Open the original file ↗
                  </a>
                </p>
              ) : (
                // The original stays unoptimized so actual-size inspection preserves every pixel.
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  ref={originalImage}
                  src={originalSrc}
                  alt={alt}
                  className={`${styles.original}${loaded ? ` ${styles.loaded}` : ""}`}
                  decoding="async"
                  onLoad={() => setLoaded(true)}
                  onError={() => setFailed(true)}
                />
              )}
            </div>
            <div className={styles.caption}>
              <p id={`${id}-caption`}>{caption}</p>
              <span>
                {scale === "fit"
                  ? "Original artifact · fit to view"
                  : scale === "detail"
                    ? "Detail view · scroll to explore"
                    : "Original pixels · scroll to explore"}
              </span>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
