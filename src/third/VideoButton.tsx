"use client";

import { useLayoutEffect, useRef, useState } from "react";
import styles from "./Landing.module.css";

/** The video only loads once a visitor asks for it. */
export function VideoButton({ video, label, empty, close }: { video: string; label: string; empty: string; close: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  // Next.js keeps the page a visitor leaves. An open window there would block the page they go to.
  useLayoutEffect(() => {
    const box = dialog.current;
    return () => box?.close();
  }, []);

  return (
    <>
      <button
        type="button"
        className="button outline"
        onClick={() => {
          setOpen(true);
          dialog.current?.showModal();
        }}
      >
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M4 2l10 6-10 6z" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        {label}
      </button>
      {/* Clicking beside the video closes it too. */}
      <dialog
        ref={dialog}
        className={styles.video}
        aria-label={label}
        onClose={() => setOpen(false)}
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
      >
        <div>
          {open && (video ? <video src={video} controls autoPlay playsInline /> : <p>{empty}</p>)}
          <button type="button" className="button outline" onClick={() => dialog.current?.close()}>
            {close}
          </button>
        </div>
      </dialog>
    </>
  );
}
